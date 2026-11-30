// What a language model is given to write a member's Assessment & Plan, and what the page
// prints for each fact it names. Jason ruled on Nov 25, 2026 that Assessment & Plan is written
// by inference, not by hand-built rules: "update our logic around assessment and plan to be
// inference based as opposed to rules based so that it can cover a much wider range of
// patient scenarios". The model is given the member's whole record as JSON, each fact with an
// id, and names facts by id; the page then prints each fact's label, value, date and flag
// from `facts`, so a value on the page is the one the chart holds.
//
// The record is read only from what the chart itself draws: the plan context the rules read
// (planContext in dashboardApp.js), Patient Data's flagged results as their tables print them
// (flaggedResults), the Wearables & Vitals table as it prints each reading (vitalsTable), the
// patient's data and the risk engine's results as Risk Modeling prints them (riskSpaceView.js,
// baselineResults). Nothing here reads a rule's output, so the record
// is the same whether or not the rules run. The id scheme is the one the Nov 24 model study
// used (lab:<key>, reading:<key>, wearable:<key>, gene:<GENE> or genetics:result,
// intake:<key>, family:<n>, medicine:<slug>, supplement:<slug>, symptom:<slug>,
// symptom:recording, log:food-diary, log:home-blood-pressure, risk:<slug>-<h>y).
//
// The record never names the member or the clinic: the member's name becomes "the member" and
// Aleron "the clinic". A field that says a value is made up for the prototype is said as the
// chart says it, or left out. `facts` is the page's, so it keeps the chart's own words.
//
// It runs in the browser and in Node, so it imports only the app's own modules.
import { intakeReported } from './intakeHistory.js?v=intake-1';
import { QUEST_ELITE_HEALTH_PROFILE } from './questElitePanel.js?v=quest-elite-panel-v1';
import { provenanceText } from './provenance.js?v=provenance-1';
import { unitText } from './clinicalValueFormat.js?v=physician-ai-care-plan-v1';
import { baselineResultRows, baselineResults } from './riskSpaceView.js?v=amd-1';

const text = (value) => (value == null ? '' : String(value));
const slug = (value) => text(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tidy = (object) => Object.fromEntries(Object.entries(object).filter(([, value]) => value != null && value !== '' && !(Array.isArray(value) && !value.length)));
const iso = (value) => (/^\d{4}-\d{2}-\d{2}/.test(text(value)) ? text(value).slice(0, 10) : '');
// The chart's escaped markup, as words: a reference box's value and basis, or an escaped range.
const plain = (markup) => text(markup)
  .replace(/<\/span><span[^>]*>/g, ', ').replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();

// The Labs table names each analyte as the Quest Elite panel does (labGroupsOnChart in
// dashboardApp.js matches a result to its analyte by key and aliases the same way); a result
// outside the panel keeps the record's own name.
const IMPORTED_ALIASES = { cholesterol_hdl_ratio: ['chol_hdl_ratio'], non_hdl_cholesterol: ['non_hdl_c'] };
const PANEL_NAMES = new Map(QUEST_ELITE_HEALTH_PROFILE.panels.flatMap((panel) => panel.analytes.flatMap((analyte) =>
  [analyte.key, ...analyte.aliases, ...(IMPORTED_ALIASES[analyte.key] ?? [])].map((key) => [key.toLowerCase(), analyte.label]))));

const finite = (value) => (value == null || value === '' || !Number.isFinite(Number(value)) ? null : Number(value));

// QDiabetes-2018 codes ethnicity in its own categories; the record says the category in words.
const QDIABETES_ETHNICITY = { WhiteNA: 'White', Indian: 'Indian', Pakistani: 'Pakistani', Bangladeshi: 'Bangladeshi', OtherAsian: 'Other Asian', BlackCaribbean: 'Black Caribbean', BlackAfrican: 'Black African', Chinese: 'Chinese', Other: 'Other' };

// A value as the chart prints it, split into the value and its unit where the unit closes it.
function valueAndUnit(shown, units) {
  const said = text(shown).trim();
  for (const unit of [unitText(units), text(units), units === 'count' ? 'steps' : ''].filter(Boolean)) {
    if (unit === '%' && said.endsWith('%')) return { value: said.slice(0, -1), unit: '%' };
    if (said.endsWith(` ${unit}`)) return { value: said.slice(0, -unit.length - 1), unit };
  }
  return { value: said, unit: '' };
}

// The groups the Labs table reads (LAB_GROUP_IDS in dashboardApp.js); every other group holds
// vitals or wearables.
const LAB_GROUPS = new Set(['metabolic', 'lipids-inflammation', 'renal', 'neuro-biomarkers', 'cancer-screening']);
const PERSON = [['goals', 'Goals'], ['concerns', 'Concerns'], ['preferences', 'Preferences'], ['background', 'Background']];
const BANNED = /\b(synthetic|fixtures?|placeholder|demo)\b/i;

// The record and the page's facts for one patient. `model` is the adapted chart (with
// `state` where the chart has one), `ctx` its planContext, `flagged` its flaggedResults and
// `table` its Wearables & Vitals rows (vitalsTable).
export function planInput(model, ctx, flagged, table) {
  const pd = model.patientData ?? {};
  const facts = {};
  const fact = (id, entry) => { facts[id] = tidy(entry); };
  const measurements = [...(pd.measurements ?? []), ...(pd.groups ?? []).flatMap((group) => (group.measurements ?? []).map((row) => ({ ...row, lane: row.lane ?? (group.id === 'wearables' ? 'wearables' : LAB_GROUPS.has(group.id) ? 'labs' : 'vitals') })))];
  const measured = new Map();
  for (const row of measurements) if (row?.key && !measured.has(String(row.key).toLowerCase())) measured.set(String(row.key).toLowerCase(), row);

  // ---- results: the vitals, the laboratory results, the wearables --------------------------
  // Each vital and wearable is given as the Wearables & Vitals table prints it (vitalsTable in
  // dashboardApp.js): its value and unit, what qualifies it, the window or basis printed under
  // it, its flag and reference, so the plan and the chart cannot disagree. A reading the table
  // leaves out stays in the record as planContext holds it (Jason, 2026-10-06: those rows "stay
  // in the record and in model inputs"), except a row the table prints inside another: the
  // systolic inside blood pressure, the fitness percentile beside VO2 max.
  const flaggedLabs = new Map((flagged?.labs ?? []).map((item) => [item.key, item]));
  const vitals = [];
  const wearables = [];
  const shown = new Map((table ?? []).map((row) => [String(row.key).toLowerCase(), row]));
  for (const row of table ?? []) {
    const key = String(row.key).toLowerCase();
    const prefix = row.kind === 'wearable' ? 'wearable' : 'reading';
    const { value, unit } = valueAndUnit(row.result, row.units);
    const entry = tidy({ id: `${prefix}:${key}`, name: row.label, value, unit, date: row.at, source: row.source, qualifier: row.qualifier, basis: row.basis, reference_range: plain(row.reference), flag: row.flag || 'none' });
    fact(entry.id, { label: row.label, value: row.result, date: row.at, source: row.source, flag: row.flag, qualifier: row.qualifier, basis: row.basis, reference: plain(row.reference), kind: 'reading', key });
    (prefix === 'wearable' ? wearables : vitals).push(entry);
  }
  const insideAnother = (key) => (key === 'systolic_bp' && shown.has('blood_pressure')) || (key === 'crf_percentile' && shown.has('vo2max'));
  for (const key of new Set(measurements.filter((row) => row.lane !== 'labs').map((row) => String(row.key).toLowerCase()))) {
    if (shown.has(key) || insideAnother(key)) continue;
    const held = ctx.reading?.(key) ?? null;
    if (!held) continue;
    const row = measured.get(key) ?? {};
    const prefix = row.lane === 'wearables' ? 'wearable' : 'reading';
    const { value, unit } = valueAndUnit(held.text, row.units);
    const entry = tidy({ id: `${prefix}:${key}`, name: row.label ?? key, value, unit, date: iso(held.at), source: held.provenance, qualifier: held.setting, flag: held.flag || 'none' });
    fact(entry.id, { label: row.label ?? key, value: held.text, date: entry.date, source: held.provenance, flag: held.flag, qualifier: held.setting, kind: 'reading', key });
    (prefix === 'wearable' ? wearables : vitals).push(entry);
  }

  const labs = [];
  const seenLabs = new Set();
  for (const row of ctx.inventoryRecord?.labs ?? []) {
    const key = String(row.key).toLowerCase();
    seenLabs.add(key);
    const shown = flaggedLabs.get(key);
    const name = PANEL_NAMES.get(key) ?? shown?.label ?? row.label ?? key;
    const { value, unit } = valueAndUnit(row.text, measured.get(key)?.units);
    const reference = text(row.reference) === 'Not recorded' ? '' : text(row.reference);
    const flag = shown?.flag ?? (row.flag || 'none');
    // Where the Labs table's name for a result is not the record's own ("Glucose" for a fasting
    // glucose), the model is given both.
    const own = measured.get(key)?.label ?? row.label;
    const entry = tidy({ id: `lab:${key}`, name, also: own && own !== name ? own : '', value, unit, date: iso(row.at), source: row.source, reference_range: reference, flag });
    fact(entry.id, { label: name, value: row.text, date: entry.date, source: row.source, flag: flag === 'none' ? '' : flag, reference, kind: 'lab', key });
    labs.push(entry);
  }
  for (const [key, shown] of flaggedLabs) {
    if (seenLabs.has(key)) continue;
    const { value, unit } = valueAndUnit(shown.result, measured.get(key)?.units);
    const entry = tidy({ id: `lab:${key}`, name: shown.label, value, unit, date: iso(shown.date), source: shown.source, reference_range: plain(shown.reference), flag: shown.flag });
    fact(entry.id, { label: shown.label, value: shown.result, date: entry.date, source: shown.source, flag: shown.flag, reference: plain(shown.reference), kind: 'lab', key });
    labs.push(entry);
  }
  const results = [...vitals, ...labs, ...wearables];

  // ---- genetics: the panel's report, and any other finding the record holds -----------------
  const report = ctx.geneticResult;
  const genetics = [];
  if (report?.gene) {
    const variant = [report.coding_variant, report.protein_variant ? `(${report.protein_variant})` : ''].filter(Boolean).join(' ');
    genetics.push(tidy({ id: `gene:${report.gene}`, panel: report.panel, genes_tested: report.genes_tested, report_date: iso(report.report_date), gene: report.gene, variant, classification: report.classification, zygosity: report.zygosity, associated_condition: report.associated_condition, report_summary: report.summary, penetrance: report.penetrance, severity: report.severity }));
    fact(`gene:${report.gene}`, { label: [report.gene, report.protein_variant].filter(Boolean).join(' '), value: [report.classification, report.zygosity].filter(Boolean).join(', '), date: iso(report.report_date), source: report.panel, kind: 'genetic', key: report.gene });
  } else if (report) {
    genetics.push(tidy({ id: 'genetics:result', panel: report.panel, genes_tested: report.genes_tested, report_date: iso(report.report_date), result: 'No pathogenic or likely pathogenic variant was found.' }));
    fact('genetics:result', { label: report.panel, value: 'No variants found', date: iso(report.report_date), source: report.panel, kind: 'genetic', key: 'panel' });
  }
  for (const finding of pd.genetics ?? []) {
    const gene = text(finding?.gene).trim();
    if (!gene || genetics.some((item) => item.gene === gene)) continue;
    genetics.push(tidy({ id: `gene:${gene}`, gene, variant: finding.variant ?? finding.genotype, classification: finding.classification, zygosity: finding.zygosity, source: provenanceText(finding.source) }));
    fact(`gene:${gene}`, { label: gene, value: [finding.variant ?? finding.genotype, finding.classification].filter(Boolean).join(', '), source: provenanceText(finding.source), kind: 'genetic', key: gene });
  }

  // ---- what the member said: the intake, and the four answers about the person --------------
  const background = pd.intake ?? null;
  const reported = new Map(intakeReported(background).map((item) => [item.key, item]));
  const intake = Object.entries(background?.answers ?? {}).map(([key, answer]) => {
    const said = reported.get(key);
    const { asked, answered, said: words, items, supplements, status, cigarettes_per_day, years, quit_years } = answer ?? {};
    fact(`intake:${key}`, { label: said?.label ?? key, value: said?.reported ?? 'No answer at intake', date: iso(background.completedAt), source: background.source, kind: 'intake', key });
    return tidy({ id: `intake:${key}`, asked, answered: answered === true, said: words, reported: said?.reported ?? (answered === true ? '' : 'No answer at intake'), items, supplements, status, cigarettes_per_day, years, quit_years });
  });
  const person = pd.person ?? null;
  const memberSaid = person ? PERSON.map(([key, about]) => {
    const said = person.answers?.[key] ?? null;
    fact(`intake:${key}`, { label: about, value: said ? `“${said}”` : 'No answer at intake', date: iso(background?.completedAt), source: person.source, kind: 'person', key });
    return said ? { id: `intake:${key}`, about, said } : { id: `intake:${key}`, about, answered: false };
  }) : [];

  const family = (pd.familyHistory ?? []).map((item, index) => {
    const entry = typeof item === 'string'
      ? { id: `family:${index + 1}`, condition: item }
      : tidy({ id: `family:${index + 1}`, condition: item.condition ?? item.diagnosis ?? item.label, relation: item.relation ?? item.relationship, onset_age: item.onset_age, source: provenanceText(item.source ?? item.provenance) });
    fact(entry.id, { label: 'Family history', value: [entry.condition, entry.relation].filter(Boolean).join(', '), source: entry.source, kind: 'family', key: String(index + 1) });
    return entry;
  });
  const historyLine = (label) => (ctx.inventoryRecord?.history ?? []).find((item) => item.label === label)?.text ?? '';

  // ---- medicines, allergies and supplements, as Medications & Allergies lists them -----------
  const listed = (items, prefix) => {
    const seen = new Set();
    return (items ?? []).flatMap((item) => {
      const id = `${prefix}:${slug(item.name)}`;
      if (!item.name || seen.has(id)) return [];
      seen.add(id);
      return [item];
    });
  };
  const medicines = listed(ctx.inventoryRecord?.medicines, 'medicine').map((item) => {
    const id = `medicine:${slug(item.name)}`;
    const dose = [item.dose, item.detail].filter(Boolean).join(', ');
    // A medicine named at intake by its kind ("Statin") was given without its name or dose.
    const detail = !dose && item.kind ? 'Name and dose not given' : '';
    fact(id, { label: item.name, value: [dose || detail, item.schedule].filter(Boolean).join(', '), source: item.source, kind: 'medicine', key: slug(item.name) });
    return tidy({ id, name: item.name, dose, schedule: item.schedule, since: item.since, status: item.status, detail, source: item.source });
  });
  const allergyItems = (pd.allergies ?? []).map((item) => (typeof item === 'string' ? { allergen: item } : tidy({ allergen: item.allergen ?? item.substance ?? item.name ?? item.label, reaction: item.reaction ?? item.reaction_type, severity: item.severity ?? item.status, source: provenanceText(item.provenance ?? item.source) })));
  const supplements = listed(ctx.inventoryRecord?.supplements, 'supplement').map((item) => {
    const id = `supplement:${slug(item.name)}`;
    fact(id, { label: item.name, value: [item.dose, item.schedule].filter(Boolean).join(', '), date: item.since, source: item.source, kind: 'supplement', key: slug(item.name) });
    return tidy({ id, name: item.name, dose: item.dose, schedule: item.schedule, since: item.since, in_the_members_words: item.in_patients_words, detail: item.detail, source: item.source });
  });

  // ---- symptoms: the recording in the member's words, and what Symptomatology lists ---------
  const recording = ctx.recording;
  const symptomatology = pd.symptomatology ?? pd.clinicalContext?.symptomatology ?? {};
  const labels = new Map((recording?.labels ?? []).map((item) => [text(item?.label).toLowerCase(), item]));
  const symptoms = (ctx.symptoms ?? []).filter((item) => item.label).map((item) => {
    const id = `symptom:${slug(item.label)}`;
    const severity = labels.get(item.label.toLowerCase())?.severity;
    fact(id, { label: item.label, value: [item.duration, item.pattern].filter(Boolean).join('; '), date: iso(recording?.at), source: item.source, kind: 'symptom', key: item.reportId ?? slug(item.label) });
    return tidy({ id, symptom: item.label, duration: item.duration, pattern: item.pattern, severity: severity && severity !== 'Not graded' ? severity : '', status: item.status, source: item.source });
  });
  if (recording?.transcript) fact('symptom:recording', { label: 'Recording', value: recording.transcript, date: iso(recording.at), source: 'Patient recording', kind: 'recording', key: 'recording' });

  // ---- logs: the food diary, and every home blood pressure reading --------------------------
  const logs = [];
  if (ctx.foodDiary) {
    logs.push({ id: 'log:food-diary', name: 'Food diary', source: 'Logged by the member in the member app', from: ctx.foodDiary.from, to: ctx.foodDiary.to,
      days: ctx.foodDiary.days.map((day) => ({ date: day.date, entries: (day.entries ?? []).map((entry) => [entry.time, entry.meal ? `${entry.meal}:` : '', entry.text].filter(Boolean).join(' ')) })) });
    fact('log:food-diary', { label: 'Food diary', value: `${ctx.foodDiary.days.length} days logged`, date: ctx.foodDiary.to, source: 'Member app', kind: 'log', key: 'food_diary' });
  }
  const home = (ctx.reading?.('blood_pressure')?.series ?? []).filter((point) => Number.isFinite(point?.systolic) && Number.isFinite(point?.diastolic));
  if (home.length) {
    const history = measured.get('blood_pressure')?.preview_history ?? {};
    const average = ctx.homeBp ? `${ctx.homeBp.systolic}/${ctx.homeBp.diastolic} mmHg, ${ctx.homeBp.readings} readings in the 30 days to ${ctx.homeBp.through}` : '';
    logs.push(tidy({ id: 'log:home-blood-pressure', name: 'Home blood pressure', source: history.source, protocol: history.protocol, unit: 'mmHg', average_30_days: average,
      readings: home.map((point) => `${point.local_date}${point.time_of_day ? ` ${point.time_of_day}` : ''}: ${point.systolic}/${point.diastolic}`) }));
    fact('log:home-blood-pressure', { label: 'Home blood pressure', value: average || `${home.length} readings`, date: home.at(-1).local_date, source: history.source, kind: 'log', key: 'home_blood_pressure' });
  }

  // ---- the risk engine, as Risk Modeling prints each result ---------------------------------
  const page = new Map(baselineResults(model).map((result) => [result.id, result]));
  const resultOf = new Map([...baselineResultRows(model)].map(([id, row]) => [row, page.get(id)]));
  const risk = (model.risk ?? []).filter((row) => row?.calculation_state === 'calculated' && typeof row.probability === 'number').flatMap((row) => {
    const shown = resultOf.get(row);
    if (!shown) return [];
    const id = `risk:${slug(row.label)}${row.horizon_years ? `-${row.horizon_years}y` : ''}`;
    fact(id, { label: shown.label, value: shown.value, source: 'Risk engine', kind: 'risk', key: shown.id, domain: shown.domain });
    return [{ id, name: shown.label, horizon: row.horizon_years ? `${row.horizon_years} years` : '', value: shown.value }];
  }).sort((a, b) => a.id.localeCompare(b.id));

  // ---- the member ---------------------------------------------------------------------------
  const demographics = model.raw?.patient_packet?.demographics ?? model.state?.activeCase?.patient_packet?.demographics ?? {};
  const said = (field) => (field && typeof field === 'object' ? field.value : field);
  const weight = finite(said(demographics.weight_kg));
  const ethnicity = ctx.patient?.ethnicity ?? {};
  const plco = text(ethnicity.plco).trim();
  // A screening the record shows done; the monitoring the results above already show is not
  // said again.
  const screened = (ctx.schedule ?? []).filter((item) => item?.lastDone && !item.monitoring).map((item) => `${item.name}, last done ${iso(item.lastDone) || item.lastDone}`);
  const record = {
    member: tidy({
      age: ctx.patient?.age ?? model.patient?.age,
      sex: ctx.patient?.sex ?? model.patient?.sex,
      ethnicity: plco ? `${plco[0].toUpperCase()}${plco.slice(1)}` : QDIABETES_ETHNICITY[ethnicity.qdiabetes] ?? '',
      height: ctx.height ? `${ctx.height.value} m, reported at joining` : '',
      weight: weight ? `${weight} kg, reported at joining` : '',
      joined: iso(background?.completedAt),
      first_visit: 'not yet held'
    }),
    member_said: memberSaid,
    results,
    genetics,
    intake,
    family_history: family,
    medicines: tidy({ items: medicines, note: medicines.length ? '' : ctx.inventoryRecord?.medicineEmpty ?? '' }),
    allergies: tidy({ items: allergyItems, note: allergyItems.length ? '' : historyLine('Allergies') }),
    supplements,
    symptoms: { ...(recording?.transcript ? { in_the_members_words: tidy({ id: 'symptom:recording', asked: symptomatology.prompt, recorded: iso(recording.at), transcript: recording.transcript }) } : {}), reported: symptoms },
    logs,
    risk_engine: risk,
    screening_on_record: screened.length ? screened : 'No screening results are on record.'
  };
  if (!record.medicines.items) record.medicines.items = [];
  if (!record.allergies.items) record.allergies.items = [];
  return { record: withoutNames(record, model.patient?.name), facts };
}
// The record as a model may read it: the member is "the member", Aleron is "the clinic", and a
// value that says it was made up for the prototype is said as the chart says it, or left out.
export function withoutNames(record, fullName) {
  const name = text(fullName).trim();
  const [first] = name.split(/\s+/);
  const last = name.split(/\s+/).slice(1).join(' ');
  const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const say = (value) => {
    let out = value;
    if (name) out = out.replace(new RegExp(`\\b${escape(name)}\\b`, 'g'), 'the member');
    if (first) out = out.replace(new RegExp(`\\b${escape(first)}\\b`, 'g'), 'the member');
    if (last) out = out.replace(new RegExp(`\\b(?:Mr|Mrs|Ms|Dr)\\.? ${escape(last)}\\b`, 'g'), 'the member');
    return out
      .replace(/\bAleron(?:\s+MD)?['’]s\b/g, "the clinic's")
      .replace(/\bAleron (\w+) model\b/g, "the clinic's $1 model")
      .replace(/\bAleron(?:\s+MD)?\b/g, 'the clinic');
  };
  const walk = (value, key = '') => {
    if (typeof value === 'string') {
      let out = say(value);
      if (BANNED.test(out) && /source|provenance/i.test(key)) out = say(provenanceText(out));
      return BANNED.test(out) ? undefined : out;
    }
    if (Array.isArray(value)) return value.map((item) => walk(item, key)).filter((item) => item !== undefined);
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([field, item]) => [field, walk(item, field)]).filter(([, item]) => item !== undefined));
    }
    return value;
  };
  return walk(record);
}
