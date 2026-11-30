// The chart's Plan (Jason, Nov 20): what Aleron proposes for a patient, written by rule from
// the record. A rule reads what every member has at joining (the Quest Elite panel, the
// Invitae panel, wearable data, the intake and the recording, the member's logs) and writes a
// row only when a named threshold from a named source is met. Each rule says the kind of row
// it writes (a problem, a possible problem with the test that settles it, or a screening),
// its tier (urgent, an obligation, an option), the record keys it reads, its threshold and
// source, the row's words, and its steps: each with its detail line, its source and the order
// it opens, or no button. A step whose source the stage F brief, the patient profiles and the
// app's own references do not give has an empty source here, never an invented one.
// Each rule also names the finding its row is judged on (`judgedOn`; the row's `face` is that
// finding, which the Plan prints on the row's face), marks a step that waits for a later time
// or result (`later`), and a line under the name that says what the face already says
// (`subOnFace: false`, shown only when the row is opened).
//
// Kara writes nothing here. Nothing here places an order: a step's order is a draft for the
// physician to review and sign (stepOrder). A row is a proposal until she accepts it; what she
// decides is kept with the chart's record (planRecord.js), never here.
//
// The context a rule reads, assembled by the chart (planContext in dashboardApp.js):
//   patient      { id, firstName, sex, age, code }
//   lab(key)     a result as the Labs table prints it: { value, unit, text, at, flag }, or null
//   reading(key) a vital or wearable as its table prints it: { value, text, at, through, flag,
//                judged, setting, provenance, percentile }, or null. `judged` is the number its
//                flag is judged on (a 7-day average where the app reads one)
//   homeBp       the 30-day home blood pressure average the vitals table flags:
//                { systolic, diastolic, readings, through }, or null
//   facts        what the record says of the patient: { statin, blood_pressure_medication,
//                known_ascvd, established_ckd, current_smoker, diabetes }, each true, false or
//                null where it says nothing
//   intake       { completedAt, tobacco, family: [{ condition, relation }], medicines: [{ kind,
//                label }] }, or null when the intake is not on record
//   supplements  what the patient logs taking: [{ name, since: '2026-04' }]
//   foodDiary    the days of the patient's food diary: { from, to }, or null
//   recording    the patient's recording: { at, transcript, labels: [{ label, duration }] }, or null
//   risk(id)     a baseline risk the app computes (riskSpaceView.js): { text, value }, or null
//   genetic      the genetics card for the panel's result (geneticFindings.js), and
//   geneticResult the result it is drawn from
//   schedule     the patient's screening schedule (screeningSchedule.js), each screen dated by
//                the record
//   hasResults   whether any laboratory result is on record
//   orders       the chart's orders
//   now          the moment the chart is drawn
import { HIGH_INTENSITY_STATINS, orderStatus, stepState } from './geneticFindings.js?v=amd-2';
import { screeningDue } from './screeningSchedule.js?v=amd-1';
import { DIAGNOSES, prescriptionDraft } from './prescribing.js?v=amd-1';
import { catalogOf, detailsOf, orderDraft, orderDue, orderFulfilment, placesFor } from './ordering.js?v=amd-1';
import { RISK_DOMAIN_TIERS } from './riskDomainTiers.js?v=physician-ai-colleague-v1';
import { fitnessNorm, stepPlateau } from './metricHistory.js?v=amd-1';
import { counselingPatterns } from './foodDiary.js';
import { shortDay } from './dates.js?v=dates-1';

// ---- Order and words ----

// The order rows take: urgent first, then obligations, then options; within a tier, by the
// part of the body or the habit they concern. Her moves override it for her patient.
export const TIERS = Object.freeze(['urgent', 'obligation', 'option']);
export const DOMAINS = Object.freeze(['genetics', 'kidney', 'blood pressure', 'lipids', 'tobacco', 'glucose', 'iron', 'thyroid', 'bone', 'fitness', 'sleep', 'body size']);
export const orderKey = (row) => TIERS.indexOf(row.tier) * 100 + DOMAINS.indexOf(row.domain);

const WORDS = { male: { he: 'he', his: 'his', him: 'him' }, female: { he: 'she', his: 'her', him: 'her' } };
const pronouns = (ctx) => WORDS[/^m/i.test(String(ctx.patient?.sex ?? '')) ? 'male' : /^f|^w/i.test(String(ctx.patient?.sex ?? '')) ? 'female' : ''] ?? { he: 'they', his: 'their', him: 'them' };
const capital = (text) => String(text ?? '').replace(/^\p{Ll}/u, (letter) => letter.toUpperCase());
const LONG_MONTH = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
const monthOf = (value) => {
  const month = /^(\d{4})-(\d{2})/.exec(String(value ?? ''));
  return month ? LONG_MONTH.format(new Date(Number(month[1]), Number(month[2]) - 1, 1)) : '';
};
// A name the record capitalizes, as a sentence says it: "Red yeast rice", "red yeast rice".
const inSentence = (name) => (/^[A-Z][a-z]+(\s|$)/.test(name) ? `${name[0].toLowerCase()}${name.slice(1)}` : name);
const listed = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);
const isoDay = (value) => {
  const text = String(value ?? '');
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const at = new Date(text);
  if (Number.isNaN(at.getTime())) return '';
  const two = (n) => String(n).padStart(2, '0');
  return `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())}`;
};
const newest = (...days) => days.map(isoDay).filter(Boolean).sort().at(-1) ?? '';
// A day as a sentence says it ("Nov 7, 2026") and as a finding's date says it ("Nov 7", with
// the year when it is not this year's).
export const dayInSentence = (value) => shortDay(value, { withYear: true });
export const dayOfFinding = (value, now = new Date()) => shortDay(value, { now });
// A result without the unit that is no unit ("4.3 index"): HOMA-IR is a number.
const bare = (result) => (/ (index|ratio)$/.test(result?.text ?? '') ? String(result.value) : result?.text ?? '');
// What a number says in a sentence: 6, 6.5, 5,400.
const number = (value) => Number(value).toLocaleString('en-US', { maximumFractionDigits: 1 });
const diagnosisOf = (code) => {
  const found = DIAGNOSES.find((item) => item.code === code);
  return found ? { code: found.code, label: found.label } : null;
};
const finding = (text, at, { through = false } = {}) => ({ text, at: isoDay(at), through });
const cite = (id, value) => ({ id, value });

// What a supplement the patient logs acts on, in the patient profiles' words: red yeast rice
// acts like a statin; berberine is taken for blood sugar.
const ACTS_ON = { lipids: /red yeast rice/i, glucose: /berberine/i };
function takenFor(ctx, domain) {
  const item = (ctx.supplements ?? []).find((supplement) => supplement?.active !== false && !/inactive|stopped|discontinued/i.test(supplement?.status || '') && ACTS_ON[domain]?.test(String(supplement?.name ?? '')));
  return item ? { name: inSentence(String(item.name)), since: monthOf(item.since), sinceMonth: String(item.since ?? ''), dose: String(item.dose ?? ''), schedule: String(item.schedule ?? '') } : null;
}
// A supplement as the log records it, for a sentence: "red yeast rice 1,200 mg once a day with
// dinner, since April 2026".
const takenWords = (taken) => [[taken.name, taken.dose, inSentence(taken.schedule)].filter(Boolean).join(' '), taken.since ? `since ${taken.since}` : ''].filter(Boolean).join(', ');
const onLine = (taken) => (taken ? `On ${taken.name}${taken.since ? ` since ${taken.since}` : ''}` : '');

// Name exposure at collection, not a drug added after the specimen was drawn.
function startedAtCollection(since, drawn) {
  if (!drawn || !since) return false;
  return /^\d{4}-\d{2}$/.test(since) ? since < drawn.slice(0,7) : /^\d{4}-\d{2}-\d{2}/.test(since) && since.slice(0,10) <= drawn;
}
function lipidExposure(ctx, lab) {
  const drawn = isoDay(lab?.at);
  const beforeDraw = since => startedAtCollection(since,drawn);
  const supplement = takenFor(ctx, 'lipids');
  const meds = (ctx.inventoryRecord?.medicines ?? []).filter(item => /statin|ezetimibe/i.test(`${item.kind} ${item.name}`) && item.status !== 'Inactive');
  const active = meds.filter(item => item.since ? beforeDraw(item.since) : beforeDraw(ctx.intake?.completedAt) && ctx.intake.medicines?.some(m => m.kind === item.kind && (!m.name || m.name === item.name)));
  const onStatin = active.some(item => /statin/i.test(`${item.kind} ${item.name}`));
  const therapies = active.map(item => `${inSentence(item.name || item.kind)}${item.source ? ` (${item.source})` : ''}`);
  if (beforeDraw(supplement?.sinceMonth)) therapies.push(`${supplement.name} (supplement log)`);
  const conflict = !onStatin && drawn && meds.some(item => /statin/i.test(`${item.kind} ${item.name}`) && /^\d{4}-\d{2}(?:-\d{2})?$/.test(item.since) && item.since > drawn.slice(0, item.since.length));
  return { onStatin, text: (therapies.length ? ` on ${therapies.join(' and ')}` : '') + (conflict ? '; statin use at collection not established' : '') };
}

function centralAdiposity(ctx) {
  const waist = ctx.reading?.('waist_cm');
  const height = ctx.height?.value;
  if (!(waist?.value > 0 && height > 0)) return null;
  const ratio = waist.value / (height * 100);
  return ratio > 0.5 ? { waist, ratio, text: `Waist ${waist.text}, ${ratio.toFixed(ratio < 0.505 ? 3 : 2)} of height` } : null;
}

// The goal a row's status compares the latest value with: the first number after "below" in
// the goal's words, and a second for a blood pressure ("Below 130/80 mmHg"). A goal with no
// number has no comparison, and its row reads Active.
export function goalNumbers(goal) {
  const found = /below\s+(\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?/i.exec(String(goal ?? ''));
  return found ? [Number(found[1]), found[2] ? Number(found[2]) : null] : null;
}
// Where the latest value stands against the goal: at goal, above it, or no comparison.
export function againstGoal(measure, goal) {
  const limit = goalNumbers(goal);
  if (!measure || !limit) return null;
  const values = Array.isArray(measure.value) ? measure.value : [measure.value, null];
  const compared = values.map((value, index) => (Number.isFinite(value) && Number.isFinite(limit[index]) ? value < limit[index] : null)).filter((at) => at !== null);
  if (!compared.length) return null;
  return compared.every(Boolean) ? 'at' : 'above';
}

// ---- The rules ----

const pathogenic = (classification) => /^(likely )?pathogenic$/i.test(String(classification ?? '').trim());
const ldlTreating = /vastatin\b/i;
const prescribed = (pattern) => (order) => order?.kind === 'Prescription' && pattern.test(String(order.medication ?? order.what ?? ''));
const ordered = (kind, pattern, also = () => true) => (order) => order?.kind === kind && pattern.test(String(order.what ?? '')) && also(order);
// The labs a genetic finding's row prints beside the variant.
const GENE_LABS = { LDLR: ['ldl_c', 'apob'], BRCA2: ['psa'] };
// The finding a genetic row is judged on, the one its face prints: LDL-C against the LDLR goal,
// PSA for BRCA2 (its goal is a PSA every year, and the raised PSA is what makes it urgent).
// Any other gene shows its variant.
const GENE_FACE = { LDLR: 'ldl_c', BRCA2: 'psa' };
// A curated card whose first step refers the patient on for a raised result makes the finding
// urgent (Samuel Reed's BRCA2 with his PSA: refer to urology with the variant in hand).
const URGENT_FIRST = new Set(['urology']);
const pair = (ctx, first, second, words) => {
  const a = ctx.lab(first);
  const b = ctx.lab(second);
  const said = [a && `${words[0]} ${a.text}`, b && `${words[1]} ${b.text}`].filter(Boolean).join(', ');
  return said ? finding(said, newest(a?.at, b?.at)) : null;
};

// ---- How strongly each step's source asks for it (stage J2c, Nov 21) ----
//
// Every step carries `strength`, its source and its `grade`, from the source that reaches the
// patient the step fires for (the research table of Nov 21, checked against each guideline's
// text): `recommended` where the source asks for it ("recommend", "should", an imperative,
// Class or COR 1, KDIGO level 1, USPSTF A or B, AASM Standard or STRONG), `suggested` for a
// weak recommendation in favor, and `option` for an open choice or where no source favors it
// for this patient. A KDIGO practice point whose wording is directive counts as recommended
// where the patient meets its stated circumstances (the integrator, Nov 21). Where the source's
// recommendation turns on the record, the rule reads it; each branch names its grade. The
// row's tier orders the page and decides nothing here. The Medical Director has reviewed none.
const asked = (grade) => ({ strength: 'recommended', grade });
const suggested = (grade) => ({ strength: 'suggested', grade });
const offered = (grade) => ({ strength: 'option', grade });
// KDIGO 2024, section 3.7: an SGLT2 inhibitor is recommended (1A) with type 2 diabetes
// (Recommendation 3.7.1), or with UACR 200 mg/g or more or heart failure (3.7.2), each from eGFR
// 20 mL/min/1.73m², where the section starts it (Practice Point 3.7.1 speaks of continuing below
// 20); suggested (2B) at eGFR 20 to 45 with UACR below 200 mg/g without either (3.7.3); and no
// recommendation reaches any other record. The record's diabetes is taken as type 2.
export function sglt2Strength({ egfr, uacr, diabetes, heartFailure }) {
  if (!Number.isFinite(egfr)) return offered('None: no eGFR on record');
  if (egfr >= 20 && diabetes === true) return asked('1A, Recommendation 3.7.1');
  if (egfr >= 20 && (uacr >= 200 || heartFailure === true)) return asked('1A, Recommendation 3.7.2');
  if (egfr >= 20 && egfr <= 45 && Number.isFinite(uacr) && uacr < 200) return suggested('2B, Recommendation 3.7.3');
  return offered('None: no KDIGO 2024 recommendation reaches this eGFR and UACR');
}
// KDIGO 2024, section 3.6, for G1 to G4: an ACE inhibitor or ARB is recommended (1B) for
// albuminuria A3 without diabetes (Recommendation 3.6.1) and A2 or A3 with diabetes (3.6.3),
// suggested (2C) for A2 without diabetes (3.6.2). The step is written only with albuminuria.
export function raasStrength({ egfr, uacr, diabetes }) {
  if (Number.isFinite(egfr) && egfr < 15) return offered('None: Recommendations 3.6.1 to 3.6.3 reach G1 to G4');
  if (diabetes === true && uacr >= 30) return asked('1B, Recommendation 3.6.3');
  if (uacr > 300) return asked('1B, Recommendation 3.6.1');
  const a2WithoutDiabetes = Number.isFinite(egfr) && uacr >= 30 && uacr <= 300 && diabetes === false;
  return (a2WithoutDiabetes ? suggested : offered)('2C, Recommendation 3.6.2');
}
// KDIGO 2024 Practice Point 5.1.1 refers to kidney care in the circumstances of its Figure 48.
// Two of them the rules read from the record: a 5-year risk of kidney failure above the 3% to
// 5% range (KFRE, as Risk Modeling grades it from the same practice point: "Above referral
// range"), and eGFR below 30 mL/min/1.73m². Within the range the figure leaves the threshold to
// the practice. The figure's other circumstances need a repeated finding or a value no rule
// reads (albuminuria with hematuria, ACR above 700 mg/g found consistently, a sustained fall in
// eGFR, refractory hypertension, potassium, the cause).
export function nephrologyStrength(ctx, egfr) {
  const kfre = ctx.risk?.('kfre-kidney-failure-5y') ?? null;
  const tier = kfre ? tierOf('kfre-kidney-failure-5y', kfre.value) : null;
  if (tier?.label === 'Above referral range') return asked(`Practice Point 5.1.1, Figure 48: 5-year kidney failure risk ${kfre.text}, above the 3% to 5% range`);
  if (Number.isFinite(egfr) && egfr < 30) return asked('Practice Point 5.1.1, Figure 48: eGFR below 30 mL/min/1.73m²');
  if (tier?.label === 'Within referral range') return offered(`Practice Point 5.1.1: 5-year kidney failure risk ${kfre.text}, within the 3% to 5% range Figure 48 leaves to the practice`);
  return offered('Practice Point 5.1.1: no Figure 48 circumstance the rules read');
}
// The medicines' names and doses from the pharmacy: KDIGO 2024 Practice Point 4.3.1, a thorough
// medicine review, where chronic kidney disease is on record; no graded source otherwise.
const medicineReview = (ctx) => (ctx.facts?.established_ckd === true
  ? { source: 'KDIGO 2024', ...asked('Practice Point 4.3.1') }
  : { source: '', ...offered('None: no graded source outside chronic kidney disease') });
// ADA 2026 Recommendation 3.3 (A, "refer"): a diabetes prevention program for adults with
// overweight or obesity at high risk, BMI 25 kg/m² or more, 23 kg/m² or more where the record
// gives an Asian ethnicity (its QDiabetes or PLCO category). Without a BMI on record the
// recommendation is not shown to reach the patient.
const ASIAN = { qdiabetes: /^(Indian|Pakistani|Bangladeshi|OtherAsian|Chinese)$/, plco: /^asian$/i };
export function preventionProgramStrength(ctx) {
  const bmi = Number(ctx.reading?.('bmi')?.value);
  if (!Number.isFinite(bmi)) return offered('None for this record: no BMI on record');
  const ethnicity = ctx.patient?.ethnicity ?? {};
  const floor = ASIAN.qdiabetes.test(String(ethnicity.qdiabetes ?? '')) || ASIAN.plco.test(String(ethnicity.plco ?? '')) ? 23 : 25;
  return bmi >= floor ? asked('A, Recommendation 3.3') : offered(`None for this record: Recommendation 3.3 reaches BMI ${floor} kg/m² or more`);
}

export const RULES = Object.freeze([
  {
    id: 'genetic-finding',
    kind: 'problem',
    tier: 'obligation, or urgent when the first step refers on a raised result',
    domain: 'genetics',
    keys: ['genetic result', 'ldl_c', 'apob', 'psa'],
    threshold: 'A pathogenic or likely pathogenic variant whose curated guideline steps apply',
    source: 'The genetic reference (stage E genetics card)',
    judgedOn: 'LDL-C for LDLR (its goal), PSA for BRCA2; the variant for any other gene',
    meets: (values) => pathogenic(values.genetic),
    build(ctx) {
      const card = ctx.genetic;
      const result = ctx.geneticResult;
      if (!card?.gene || !card.diagnosis || !card.steps?.length || !pathogenic(result?.classification)) return null;
      const labs = (GENE_LABS[card.gene] ?? []).map((key) => ctx.lab(key)).filter(Boolean);
      const labLine = labs.length ? finding(labs.map((lab) => `${LAB_NAMES[lab.key] ?? lab.key} ${lab.text}`).join(', '), newest(...labs.map((lab) => lab.at))) : null;
      const variant = [result.gene, result.protein_variant].filter(Boolean).join(' ');
      const goalMeasure = card.gene === 'LDLR' ? ctx.lab('ldl_c') : null;
      const variantLine = finding(`${variant}, ${String(result.classification).toLowerCase()}`, result.report_date);
      const judged = GENE_FACE[card.gene] ? ctx.lab(GENE_FACE[card.gene]) : null;
      // A 10-year estimate that leaves the variant out does not settle treatment for it.
      const prevent = card.gene === 'LDLR' ? ctx.risk('prevent-ascvd-10y') : null;
      const { his } = pronouns(ctx);
      return {
        id: `gene:${card.gene}`,
        tier: URGENT_FIRST.has(card.steps[0]?.id) ? 'urgent' : 'obligation',
        // LDLR's curated finding establishes FH, not coronary disease. Other panels
        // establish a variant, not the associated disease named in the report.
        name: card.gene === 'LDLR' ? card.title : `${card.gene} ${String(result.classification).toLowerCase()} variant${card.gene === 'BRCA2' ? '' : `: risk of ${card.title}`}`,
        sub: card.gene === 'LDLR' ? onLine(takenFor(ctx, 'lipids')) : '',
        findings: [variantLine, labLine].filter(Boolean),
        face: judged ? finding(`${LAB_NAMES[judged.key] ?? judged.key} ${judged.text}${judged.key === 'ldl_c' ? lipidExposure(ctx, judged).text : ''}`, judged.at) : variantLine,
        // What the face's words open (J3): the lab its goal is judged on, or the variant.
        faceKey: judged ? `lab:${judged.key}` : `genetic:${String(card.gene).toLowerCase()}`,
        goal: [card.steps[0]?.id === 'urology' && 'Urology evaluation now', card.goal, card.gene === 'BRCA2' && 'variant is not a cancer diagnosis'].filter(Boolean).join('; '),
        diagnosis: card.diagnosis,
        sentences: [...card.sentences, prevent ? `${capital(his)} 10-year PREVENT ASCVD estimate of ${prevent.text} does not count the ${card.gene} variant, so it should not settle treatment.` : ''].filter(Boolean),
        steps: card.steps.flatMap((step) => [
          { ...step, key: `gene:${card.gene}:${step.id}` },
          ...(card.gene === 'BRCA2' && step.id === 'family' && step.sourceKey === 'maleBrca' ? [{
            id: 'counseling', key: 'gene:BRCA2:counseling', text: 'Refer for personal genetic counseling', source: step.source, ...asked('Cancer genetics: confirm the variant'),
            order: { kind: 'Referral', item: 'Genetic counseling', diagnosis: 'Z71.83', message: 'Review the personal BRCA2 result and hereditary cancer risk.' },
            placed: ordered('Referral', /^Genetic counseling/i, order => /personal BRCA2/i.test(order.message ?? ''))
          }] : []),
          // The remote genetics card omits examinations. Ideal must not: the existing
          // BRCA2 men's reference lists annual clinical breast examination from age 35.
          // Keep this a non-order proposal, not a catalog item or a remote examination.
          ...(card.gene === 'BRCA2' && step === card.steps[0] && /^m/i.test(String(ctx.patient?.sex ?? '')) && Number.isFinite(Number(ctx.patient?.age)) && Number(ctx.patient.age) >= 35 ? [{
            id: 'breast-exam', key: 'gene:BRCA2:breast-exam',
            text: 'Clinical breast examination every year from age 35 years',
            detail: 'NCCN 1.2027, as summarized by FORCE in the BRCA2 reference. eviQ 656 makes no clinical chest examination recommendation.',
            source: 'NCCN 1.2027 (FORCE summary)', sourceKey: 'brca2Force',
            ...asked('Not verified in the text')
          }] : []),
          ...(card.gene === 'LDLR' && step.id === 'statin' ? [{
            id: 'lipid-response', key: 'gene:LDLR:lipid-response', text: 'Lipid panel and ApoB to check the statin response',
            source: step.source, ...asked('LDLR reference: recheck LDL-C after a treatment change'),
            detail: 'Recheck LDL-C after starting the statin. The catalog includes ApoB with the lipid panel. Agree the collection date when prescribing.',
            later: true, waitsOn: 'The start of the statin', follows: { step: 'statin', waitsOn: 'The start of the statin' },
            order: { kind: 'Lab', item: 'Lipid panel and ApoB', when: '6w' }, placed: ordered('Lab', /lipid panel and apob/i)
          }] : [])
        ]),
        measure: goalMeasure ? { value: goalMeasure.value, at: goalMeasure.at } : null,
        basis: { kind: 'results', at: newest(result.report_date, ...labs.map((lab) => lab.at)) },
        cites: [cite(`genetic:${String(card.gene).toLowerCase()}`, result.classification), ...labs.map((lab) => cite(`lab:${lab.key}`, lab.value))],
        values: { genetic: result.classification }
      };
    }
  },
  {
    id: 'chronic-kidney-disease',
    kind: 'problem',
    tier: 'obligation',
    domain: 'kidney',
    keys: ['egfr', 'creatinine', 'uacr', 'potassium', 'facts.established_ckd'],
    threshold: 'eGFR below 60 mL/min/1.73m² or UACR 30 mg/g or more, with chronic kidney disease on record',
    source: 'KDIGO 2024',
    judgedOn: 'eGFR, with creatinine',
    meets: (values) => values.established_ckd === true && ((values.egfr ?? 99) < 60 || (values.uacr ?? 0) >= 30),
    build(ctx) {
      const egfr = ctx.lab('egfr');
      const uacr = ctx.lab('uacr');
      const creatinine = ctx.lab('creatinine');
      if (!egfr && !uacr) return null;
      const values = { egfr: egfr?.value ?? null, uacr: uacr?.value ?? null, established_ckd: ctx.facts?.established_ckd ?? null };
      const { he, his } = pronouns(ctx);
      const g = !egfr ? '' : egfr.value >= 90 ? 'G1' : egfr.value >= 60 ? 'G2' : egfr.value >= 45 ? 'G3a' : egfr.value >= 30 ? 'G3b' : egfr.value >= 15 ? 'G4' : 'G5';
      const a = !uacr ? '' : uacr.value < 30 ? 'A1' : uacr.value <= 300 ? 'A2' : 'A3';
      const stage = [g, a].filter(Boolean).join(' ');
      const code = { G1: 'N18.1', G2: 'N18.2', G3a: 'N18.31', G3b: 'N18.32', G4: 'N18.4', G5: 'N18.5' }[g] ?? 'N18.9';
      const albuminuria = a === 'A2' || a === 'A3';
      const findings = [
        egfr && finding(`eGFR ${egfr.text}${creatinine ? `, creatinine ${creatinine.text}` : ''}`, newest(egfr.at, creatinine?.at)),
        uacr && finding(`UACR ${uacr.text}`, uacr.at)
      ].filter(Boolean);
      const reason = `Chronic kidney disease ${stage}: ${[egfr && `eGFR ${egfr.text}`, uacr && `UACR ${uacr.text}`].filter(Boolean).join(', ')} on ${dayInSentence(newest(egfr?.at, uacr?.at))}.`;
      // What KDIGO 2024 recommends turns on the record (stage J2c): eGFR, UACR, diabetes and heart
      // failure for the SGLT2 inhibitor; albuminuria and diabetes for the ACE inhibitor or ARB; a
      // circumstance of Figure 48 for the referral.
      const read = { egfr: egfr?.value ?? null, uacr: uacr?.value ?? null, diabetes: ctx.facts?.diabetes ?? null, heartFailure: ctx.facts?.known_heart_failure ?? null };
      return {
        id: 'rule:chronic-kidney-disease',
        name: `Chronic kidney disease ${stage}`,
        findings,
        goal: 'Slow the decline',
        diagnosis: code,
        sentences: [`${[egfr && `eGFR ${egfr.text}`, uacr && `UACR ${uacr.text}`].filter(Boolean).join(' with ')} on ${dayInSentence(newest(egfr?.at, uacr?.at))} is ${stage}, with chronic kidney disease on record (KDIGO 2024).`],
        steps: [
          { id: 'sglt2', text: 'Start an SGLT2 inhibitor', source: 'KDIGO 2024', ...sglt2Strength(read), order: { kind: 'Prescription', suggested: [{ id: 'dapagliflozin', strength: '10 mg' }, { id: 'empagliflozin', strength: '10 mg' }] }, placed: prescribed(/gliflozin/i) },
          albuminuria && { id: 'raas', text: `An ACE inhibitor or ARB at full dose, for ${his} albuminuria`, source: 'KDIGO 2024', ...raasStrength(read), order: { kind: 'Prescription', suggested: [{ id: 'lisinopril', note: 'ACE inhibitor' }, { id: 'losartan', note: 'ARB' }] }, placed: prescribed(/pril\b|sartan\b/i) },
          // Practice Point 3.6.2 checks blood pressure, creatinine and potassium 2 to 4 weeks after
          // an ACE inhibitor or ARB starts: an option while that step is one, asked for once she
          // chooses it, waiting on its start (followingAction).
          { id: 'recheck', text: 'Potassium and eGFR 2 to 4 weeks after a change', source: 'KDIGO 2024', ...offered('Practice Point 3.6.2'), ...(albuminuria ? { follows: { step: 'raas', waitsOn: 'The start of the ACE inhibitor or ARB' } } : {}), order: { kind: 'Lab', item: 'Renal function panel, UACR', when: '2w' }, placed: ordered('Lab', /renal function panel/i) },
          { id: 'nephrology', text: 'Refer to nephrology', source: 'KDIGO 2024', ...nephrologyStrength(ctx, read.egfr), order: { kind: 'Referral', item: 'Nephrology', message: reason }, placed: ordered('Referral', /^Nephrology/i) }
        ].filter(Boolean),
        measure: null,
        basis: { kind: 'results', at: newest(egfr?.at, uacr?.at, creatinine?.at) },
        cites: [egfr && cite('lab:egfr', egfr.value), uacr && cite('lab:uacr', uacr.value), cite('fact:established_ckd', values.established_ckd)].filter(Boolean),
        values
      };
    }
  },
  {
    id: 'hypertension-untreated',
    kind: 'problem',
    tier: 'obligation',
    domain: 'blood pressure',
    keys: ['blood_pressure (home readings)', 'blood_pressure (office)', 'facts.blood_pressure_medication'],
    threshold: 'A home 30-day average of 130/80 mmHg or more, on no blood pressure medicine',
    source: 'AHA/ACC 2025',
    judgedOn: 'The home 30-day average blood pressure',
    meets: (values) => values.blood_pressure_medication !== true && Array.isArray(values.home_bp_30d) && (values.home_bp_30d[0] >= 130 || values.home_bp_30d[1] >= 80),
    build(ctx) {
      const home = ctx.homeBp;
      if (!home || ctx.facts?.blood_pressure_medication === true) return null;
      const { his } = pronouns(ctx);
      const values = { home_bp_30d: [home.systolic, home.diastolic], blood_pressure_medication: ctx.facts?.blood_pressure_medication ?? null };
      const stage2 = home.systolic >= 140 || home.diastolic >= 90;
      const office = ctx.reading('blood_pressure');
      const officeLine = office && office.setting === 'office'
        ? finding(`Office ${office.text}${/reported at joining/i.test(office.provenance ?? '') ? ', reported at joining' : ''}`, office.at)
        : null;
      const risk = ctx.risk('prevent-total-cvd-10y');
      const medicineNow = stage2 || (risk && risk.value >= 7.5);
      const treated = (ctx.orders ?? []).some((order) => order?.kind === 'Prescription' && !order.cancelled && order.diagnosis?.code === 'I10');
      const average = `${home.systolic}/${home.diastolic} mmHg`;
      return {
        id: 'rule:hypertension-untreated',
        name: `Hypertension, stage ${stage2 ? 2 : 1}`,
        sub: treated ? '' : 'Not treated',
        // A value over a window is dated one way everywhere: the window's last day, plainly.
        findings: [finding(`Home 30-day average ${average}`, home.through, { through: true }), officeLine].filter(Boolean),
        goal: 'Below 130/80 mmHg',
        diagnosis: 'I10',
        sentences: [
          `${capital(his)} home 30-day average of ${average}, through ${dayInSentence(home.through)}, is 130/80 mmHg or more, which confirms it (AHA/ACC 2025).`,
          'Below 130/80 mmHg is the 2025 goal once hypertension is confirmed.'
        ],
        steps: [{ id: 'confirm-home', text: 'Confirm blood pressure against the 30-day home average', source: 'AHA/ACC 2025', ...asked('Out-of-office confirmation'), detail: `Home average ${average}.` }, ...(medicineNow
          ? [{ id: 'medicine', text: 'Start a medicine with lifestyle', detail: stage2 ? `${capital(his)} home average is 140/90 mmHg or more, stage 2.` : `${capital(his)} 10-year PREVENT total cardiovascular risk is ${risk.text}, at or above the 7.5% at which the 2025 guideline starts a medicine at stage 1.`, source: 'AHA/ACC 2025', ...asked('COR 1'), order: { kind: 'Prescription' }, placed: (order) => order?.kind === 'Prescription' && order.diagnosis?.code === 'I10' }]
          : [
            { id: 'lifestyle', text: 'Lifestyle for 3 to 6 months', detail: `Less sodium, the DASH diet, more activity, less alcohol.${risk ? ` ${capital(his)} 10-year PREVENT total cardiovascular risk is ${risk.text}, under the 7.5% at which the 2025 guideline starts a medicine at stage 1.` : ''}`, source: 'AHA/ACC 2025', ...asked('COR 1, B-R') },
            { id: 'recheck', text: 'Recheck at 3 to 6 months; start a medicine if 130/80 mmHg or more', source: 'AHA/ACC 2025', ...asked('COR 1, B-R'), later: true, waitsOn: '3 to 6 months of lifestyle' }
          ])],
        measure: { value: [home.systolic, home.diastolic], at: home.through },
        basis: { kind: 'readings', at: newest(home.through, officeLine?.at) },
        cites: [cite('home-bp-30d', values.home_bp_30d), cite('fact:blood_pressure_medication', values.blood_pressure_medication), ...(office ? [cite('vital:office-blood-pressure', office.text)] : [])],
        values
      };
    }
  },
  {
    id: 'hypertension-above-goal',
    kind: 'problem',
    tier: 'obligation',
    domain: 'blood pressure',
    keys: ['blood_pressure (home readings)', 'systolic_bp (home)', 'facts.blood_pressure_medication', 'intake: medicines'],
    threshold: 'On blood pressure medicine, with the home 30-day average or the latest home reading 130/80 mmHg or more',
    source: 'AHA/ACC 2025',
    judgedOn: 'The home 30-day average blood pressure, or the latest home systolic',
    meets: (values) => values.blood_pressure_medication === true && Array.isArray(values.home_bp) && (values.home_bp[0] >= 130 || (values.home_bp[1] ?? 0) >= 80),
    build(ctx) {
      if (ctx.facts?.blood_pressure_medication !== true) return null;
      const { he, his } = pronouns(ctx);
      const average = ctx.homeBp;
      const systolic = ctx.reading('systolic_bp');
      const latest = average
        ? { value: [average.systolic, average.diastolic], text: `Home 30-day average ${average.systolic}/${average.diastolic} mmHg`, at: average.through, through: true }
        : systolic && systolic.setting === 'home' ? { value: [systolic.value, null], text: `Home systolic ${systolic.text}`, at: systolic.at, through: false } : null;
      if (!latest) return null;
      const values = { home_bp: latest.value, blood_pressure_medication: true };
      const above = latest.value[0] >= 130 || (latest.value[1] ?? 0) >= 80;
      const medicines = (ctx.intake?.medicines ?? []).filter((item) => item?.kind === 'blood_pressure_medication');
      const named = medicines.some((item) => item?.name);
      const count = medicines.length === 1 ? 'one medicine' : medicines.length > 1 ? `${medicines.length} medicines` : 'a medicine';
      // One home reading on one day: the guideline reads blood pressure from an average of two
      // or more readings on two or more occasions, so "above goal" waits on readings at home
      // (stage J2's check, Nov 21; the Medical Director has not reviewed it).
      const once = !latest.through && (systolic?.points ?? []).filter((point) => Number.isFinite(point?.value)).length < 2;
      const confirmBy = 'Readings at home on two or more days';
      return {
        id: 'rule:hypertension-above-goal',
        name: above && !once ? 'Hypertension, above goal' : 'Hypertension',
        sub: named ? '' : `On ${count}; ${medicines.length > 1 ? 'their names are' : 'its name is'} not on record`,
        ...(once && above ? { toConfirm: { what: 'Above goal', by: confirmBy, source: 'AHA/ACC 2025' } } : {}),
        findings: [finding(once ? `${latest.text}, one reading` : latest.text, latest.at, { through: latest.through })],
        goal: 'Below 130/80 mmHg',
        diagnosis: 'I10',
        sentences: [
          once && above
            ? `${capital(his)} home systolic of ${latest.text.replace(/^Home systolic /, '')} on ${dayInSentence(latest.at)} is one reading, above the 130/80 mmHg goal; the guideline reads blood pressure from two or more readings on two or more occasions (AHA/ACC 2025).`
            : `${capital(his)} ${latest.through ? 'home 30-day average' : 'home systolic'} of ${latest.text.replace(/^Home (30-day average|systolic) /, '')}${latest.through ? ', through' : ' on'} ${dayInSentence(latest.at)}${latest.through ? ',' : ''} is ${above ? 'above' : 'below'} the 130/80 mmHg goal (AHA/ACC 2025).`,
          named ? '' : `${capital(he)} takes ${count} for blood pressure; ${medicines.length > 1 ? 'their names and doses are' : 'its name and dose are'} not on record.`
        ].filter(Boolean),
        steps: [
          !named && { id: 'find', text: `Find what ${he} takes`, detail: `${capital(his)} pharmacy has the names and doses`, ...medicineReview(ctx), order: { kind: 'Records request', message: `Names and doses of the medicines ${he} takes.` }, placed: (order) => order?.kind === 'Records request' && /medicines/i.test(String(order.message ?? '')) },
          once && above && { id: 'home-readings', text: confirmBy, source: 'AHA/ACC 2025', ...asked('COR 1'), test: true },
          { id: 'raise', text: 'Raise or add a medicine to reach the goal', source: 'AHA/ACC 2025', ...asked('COR 1, goal below 130/80 mmHg'), ...(once && above ? { later: true, waitsOn: confirmBy } : {}), order: { kind: 'Prescription' }, placed: (order) => order?.kind === 'Prescription' && order.diagnosis?.code === 'I10' }
        ].filter(Boolean),
        measure: { value: latest.value, at: latest.at },
        basis: { kind: 'readings', at: isoDay(latest.at) },
        cites: [average ? cite('home-bp-30d', latest.value) : cite('vital:home-systolic-bp', systolic.value), cite('fact:blood_pressure_medication', true)],
        values
      };
    }
  },
  {
    id: 'ldl-above-goal-on-statin',
    kind: 'problem',
    tier: 'obligation',
    domain: 'lipids',
    keys: ['ldl_c', 'apob', 'egfr', 'facts.statin', 'facts.known_ascvd'],
    threshold: 'On a statin at high risk (chronic kidney disease G3) or very high risk (ASCVD, or eGFR below 30), with LDL-C at or above the goal for it (70 or 55 mg/dL)',
    source: 'ESC/EAS 2019',
    judgedOn: 'LDL-C',
    meets: (values) => values.statin === true && Number.isFinite(values.goal) && values.ldl_c >= values.goal,
    build(ctx) {
      if (ctx.facts?.statin !== true || ctx.genetic?.gene === 'LDLR') return null;
      const ldl = ctx.lab('ldl_c');
      const egfr = ctx.lab('egfr');
      if (!ldl) return null;
      const veryHigh = ctx.facts?.known_ascvd === true || (egfr && egfr.value < 30);
      const high = veryHigh || (egfr && egfr.value < 60);
      if (!high) return null;
      const { he, his } = pronouns(ctx);
      const goal = veryHigh ? 55 : 70;
      const values = { statin: true, ldl_c: ldl.value, goal };
      const why = ctx.facts?.known_ascvd === true ? 'ASCVD makes the risk very high' : veryHigh ? 'An eGFR below 30 mL/min/1.73m² makes the risk very high' : 'Chronic kidney disease G3 makes the risk high';
      const statins = (ctx.intake?.medicines ?? []).filter((item) => item?.kind === 'statin');
      const exposure = lipidExposure(ctx, ldl);
      return {
        id: 'rule:ldl-above-goal-on-statin',
        name: `LDL-C ${ldl.value >= goal ? 'above' : 'at'} goal${exposure.onStatin ? ' on a statin' : ''}`,
        findings: [pair(ctx, 'ldl_c', 'apob', ['LDL-C', 'ApoB'])].filter(Boolean),
        face: finding(`LDL-C ${ldl.text}${exposure.text}`, ldl.at),
        goal: `LDL-C below ${goal} mg/dL`,
        diagnosis: 'E78.5',
        sentences: [
          `${why}, for which the LDL-C goal is below ${goal} mg/dL (ESC/EAS 2019).`,
          statins.length && !statins.some((item) => item?.name) ? `${capital(he)} takes a statin; its name and dose are not on record.` : ''
        ].filter(Boolean),
        steps: [
          // ESC/EAS 2019, the row's own source for its goal (stage J2c; the classes from the
          // research table, not read in the guideline's text here).
          { id: 'statin', text: 'High-intensity statin', source: 'ESC/EAS 2019', ...asked('Class I, Level A'), order: { kind: 'Prescription', suggested: HIGH_INTENSITY_STATINS.map((choice) => ({ ...choice })) }, placed: prescribed(ldlTreating) },
          { id: 'ezetimibe', text: 'Add ezetimibe if still above goal', source: 'ESC/EAS 2019', ...asked('Class I, Level B'), later: true, waitsOn: 'LDL-C rechecked on the statin', placed: prescribed(/ezetimibe/i) }
        ],
        measure: { value: ldl.value, at: ldl.at },
        basis: { kind: 'results', at: newest(ldl.at, ctx.lab('apob')?.at, egfr?.at) },
        cites: [cite('lab:ldl_c', ldl.value), egfr && cite('lab:egfr', egfr.value), cite('fact:statin', true)].filter(Boolean),
        values
      };
    }
  },
  {
    id: 'tobacco-use',
    kind: 'problem',
    tier: 'obligation',
    domain: 'tobacco',
    keys: ['intake: tobacco'],
    threshold: 'Smokes now, as the intake says',
    source: 'USPSTF 2021',
    judgedOn: 'Pack-years',
    meets: (values) => values.tobacco === 'current',
    build(ctx) {
      const tobacco = ctx.intake?.tobacco;
      if (tobacco?.status !== 'current') return null;
      const { he } = pronouns(ctx);
      const perDay = Number(tobacco.cigarettes_per_day);
      const years = Number(tobacco.years);
      const packs = Number.isFinite(perDay) ? perDay / 20 : null;
      const amount = packs === 1 ? 'A pack a day' : packs ? `${number(packs)} packs a day` : 'Smokes';
      const span = Number.isFinite(years) ? ` for ${years} years` : '';
      const packYears = packs && Number.isFinite(years) ? packs * years : null;
      return {
        id: 'rule:tobacco-use',
        name: 'Tobacco use',
        sub: `${amount}${span}`,
        // The pack-years beside it say the same: the line shows when the row is opened.
        subOnFace: false,
        findings: [finding(['Current smoker', Number.isFinite(perDay) && perDay > 0 && `${perDay} cigarettes/day`, packYears && `${number(packYears)} pack-years`].filter(Boolean).join(', '), ctx.intake.completedAt)],
        goal: 'Stop smoking',
        diagnosis: 'F17.210',
        sentences: [`At intake on ${dayInSentence(ctx.intake.completedAt)} ${he} reported ${Number.isFinite(perDay) ? `${perDay} cigarettes a day` : 'smoking'}${span}.`],
        steps: [{ id: 'counsel', text: 'Start smoking cessation counseling', source: 'USPSTF 2021', ...asked('A') }, { id: 'varenicline', text: 'varenicline with counseling', source: 'USPSTF 2021', ...asked('A'), order:{ kind: 'Prescription', suggested: [{ id: 'varenicline', strength: '0.5 mg', note: 'First week' }, { id: 'varenicline', strength: '1 mg', note: 'From the second week' }] }, placed: prescribed(/varenicline/i) }],
        measure: null,
        basis: { kind: 'intake', at: isoDay(ctx.intake.completedAt) },
        cites: [cite('intake:tobacco', 'current')],
        values: { tobacco: 'current' }
      };
    }
  },
  {
    id: 'prediabetes',
    kind: 'problem',
    tier: 'option',
    domain: 'glucose',
    keys: ['hba1c', 'fasting_glucose', 'homa_ir', 'facts.diabetes', 'supplements', 'food diary', 'bmi'],
    threshold: 'HbA1c 5.7 to 6.4% or fasting glucose 100 to 125 mg/dL, with no diabetes on record',
    source: 'ADA 2026',
    judgedOn: 'HbA1c (fasting glucose without one)',
    meets: (values) => values.diabetes !== true && ((values.hba1c >= 5.7 && values.hba1c < 6.5) || (values.fasting_glucose >= 100 && values.fasting_glucose < 126)),
    build(ctx) {
      const a1c = ctx.lab('hba1c');
      const glucose = ctx.lab('fasting_glucose');
      if ((!a1c && !glucose) || ctx.facts?.diabetes === true) return null;
      if ((a1c?.value ?? 0) >= 6.5 || (glucose?.value ?? 0) >= 126) return null;
      const homa = ctx.lab('homa_ir');
      const { he, his } = pronouns(ctx);
      const values = { hba1c: a1c?.value ?? null, fasting_glucose: glucose?.value ?? null, diabetes: ctx.facts?.diabetes ?? null };
      const taken = takenFor(ctx, 'glucose');
      const exposed = lab => lab && startedAtCollection(taken?.sinceMonth, isoDay(lab.at));
      const takenThen = exposed(a1c || glucose);
      const exposure = taken ? ` on ${taken.name} (supplement log)` : '';
      const alsoGlucose = a1c && !takenThen && exposed(glucose);
      // Metformin is considered when one of its markers is met (ADA 2026, section 3): fasting
      // glucose 110 mg/dL or more, HbA1c 6.0% or more, BMI 35 kg/m2 or more.
      const bmi = ctx.reading('bmi');
      const markers = [
        glucose && glucose.value >= 110 && `${his} fasting glucose is 110 mg/dL or more`,
        a1c && a1c.value >= 6 && `${his} HbA1c 6.0% or more`,
        bmi && bmi.value >= 35 && `${his} BMI 35 kg/m2 or more`
      ].filter(Boolean);
      const diary = ctx.foodDiary;
      const results = [a1c && `HbA1c ${a1c.text}`, glucose && `fasting glucose ${glucose.text}`].filter(Boolean);
      return {
        id: 'rule:prediabetes',
        name: 'Prediabetes',
        sub: onLine(taken),
        findings: [
          finding(capital(results.join(', ')), newest(a1c?.at, glucose?.at)),
          homa?.flag === 'High' ? finding(`HOMA-IR ${bare(homa)}`, homa.at) : null
        ].filter(Boolean),
        face: finding(`${results[0]}${takenThen ? exposure : ''}${alsoGlucose ? `; fasting glucose ${glucose.text}${exposure}` : ''}`, a1c?.at ?? glucose.at),
        goal: 'HbA1c below 5.7%, weight down 7%',
        diagnosis: 'R73.03',
        sentences: [
          `${capital(listed(results))} on ${dayInSentence(newest(a1c?.at, glucose?.at))} ${results.length > 1 ? 'are' : 'is'} in the prediabetes range, HbA1c 5.7 to 6.4% and fasting glucose 100 to 125 mg/dL (ADA 2026).`,
          takenThen || alsoGlucose ? `${results.length === 1 ? 'It was' : exposed(a1c) && exposed(glucose) ? 'Both were' : exposed(a1c) ? 'HbA1c was' : 'Fasting glucose was'} drawn while ${he} took ${taken.name}.` : ''
        ].filter(Boolean),
        steps: [
          { id: 'lifestyle', text: 'Intensive lifestyle program', detail: '7% weight loss and 150 minutes of activity a week', source: 'ADA 2026', ...preventionProgramStrength(ctx), order: { kind: 'Referral', item: 'Registered dietitian', message: `Prediabetes: ${listed(results)} on ${dayInSentence(newest(a1c?.at, glucose?.at))}. An intensive lifestyle program: 7% weight loss and 150 minutes of activity a week.` }, placed: ordered('Referral', /^Registered dietitian/i) },
          // ADA 2026 covers the drinks and the alcohol (section 5, Recommendations 5.25 and 5.18, B);
          // no source names meal timing, which comes from the food diary. An option (the
          // integrator, Nov 21).
          diary && { id: 'diary', text: 'Talk through meal timing, sweetened drinks and evening alcohol', detail: `The meal timing comes from ${his} food diary, ${diaryDays(diary)}. ADA 2026 covers the sweetened drinks and alcohol.`, source: 'ADA 2026', ...offered('B for sweetened drinks and alcohol, Recommendations 5.25 and 5.18; none for meal timing') },
          markers.length && { id: 'metformin', text: 'Consider metformin', detail: capital(listed(markers)), source: 'ADA 2026', ...offered('A, "should be considered", Recommendation 3.7'), order: { kind: 'Prescription', suggested: [{ id: 'metformin' }] }, placed: prescribed(/metformin/i) }
        ].filter(Boolean),
        measure: a1c ? { value: a1c.value, at: a1c.at } : null,
        basis: { kind: 'results', at: newest(a1c?.at, glucose?.at, homa?.at) },
        cites: [a1c && cite('lab:hba1c', a1c.value), glucose && cite('lab:fasting_glucose', glucose.value), homa?.flag === 'High' && cite('lab:homa_ir', homa.value)].filter(Boolean),
        values
      };
    }
  },
  {
    id: 'low-cardiorespiratory-fitness',
    kind: 'problem',
    tier: 'option',
    domain: 'fitness',
    keys: ['vo2max', 'crf_percentile', 'steps', 'active_minutes'],
    threshold: 'VO₂ max below the median for age and sex (FRIEND registry, as the app references it)',
    source: 'FRIEND registry (Kaminsky, 2022)',
    judgedOn: 'VO₂ max',
    meets: (values) => Number.isFinite(values.vo2max) && Number.isFinite(values.median) && values.vo2max < values.median,
    build(ctx) {
      const vo2 = ctx.reading('vo2max');
      const norm = fitnessNorm(ctx.patient?.age, ctx.patient?.sex);
      if (!vo2 || !norm || !Number.isFinite(Number(vo2.value))) return null;
      const { his } = pronouns(ctx);
      const values = { vo2max: Number(vo2.value), median: norm.median };
      // Steps a day join it when the activity guideline is not met: below the app's step band
      // for age (Paluch, 2022), with no week of active minutes on record that meets 150.
      const steps = ctx.reading('steps');
      const band = stepPlateau(ctx.patient?.age);
      const active = ctx.reading('active_minutes');
      const stepsLine = steps && band && Number(steps.judged ?? steps.value) < band.low && !(active?.weekTotal >= 150)
        ? finding(`${number(steps.value)} steps a day`, steps.at, { through: steps.through })
        : null;
      const percentile = Number.isFinite(Number(vo2.percentile)) ? `, ${ordinal(vo2.percentile)} percentile` : '';
      const group = /^f|^w/i.test(String(ctx.patient?.sex ?? '')) ? 'women' : 'men';
      return {
        id: 'rule:low-cardiorespiratory-fitness',
        name: 'Low cardiorespiratory fitness',
        findings: [finding(`VO₂ max ${vo2.text}${percentile}`, vo2.at), stepsLine].filter(Boolean),
        goal: 'Zone 2 and strength training',
        diagnosis: null,
        sentences: [`VO₂ max ${vo2.text} on ${dayInSentence(vo2.at)} is below the ${number(norm.median.toFixed(1))} mL/kg/min median for ${group} ${his === 'their' ? 'of this age' : `${his} age`} (FRIEND registry).`],
        steps: [{ id: 'training', text: 'Zone 2 three times a week, strength twice', source: 'Physical Activity Guidelines 2018', ...asked('Not graded, "should"') }],
        measure: null,
        basis: { kind: 'readings', at: newest(vo2.at, stepsLine?.at) },
        cites: [cite('wearable:vo2max', Number(vo2.value)), ...(stepsLine ? [cite('wearable:steps', Number(steps.value))] : [])],
        values
      };
    }
  },
  {
    id: 'suspected-sleep-apnea',
    kind: 'possible',
    tier: 'obligation',
    domain: 'sleep',
    keys: ['overnight_odi', 'overnight_spo2_nadir', 'recording labels', 'tsh', 'testosterone_total', 'ferritin', 'vitamin_b12'],
    threshold: 'A desaturation index of 5 events/hr or more on the 7-day average the app flags',
    source: 'AASM 2017',
    judgedOn: 'The desaturation index',
    meets: (values) => values.overnight_odi >= 5,
    build(ctx) {
      const odi = ctx.reading('overnight_odi');
      if (!odi || odi.flag !== 'High') return null;
      const nadir = ctx.reading('overnight_spo2_nadir');
      const { his } = pronouns(ctx);
      const labels = ctx.recording?.labels ?? [];
      const label = (pattern) => labels.find((item) => pattern.test(String(item?.label ?? '')));
      const apneas = label(/apnea|breathing pause/i);
      const snoring = label(/snor/i);
      const fatigue = label(/fatigue/i);
      const unrefreshed = label(/non-restorative|unrefresh/i);
      // The other causes of fatigue the panel checks, in range.
      const others = [['tsh', 'TSH'], /^m/i.test(String(ctx.patient?.sex ?? '')) ? ['testosterone_total', 'testosterone'] : null, ['ferritin', 'ferritin'], ['vitamin_b12', 'B12']]
        .filter(Boolean).map(([key, name]) => ({ name, lab: ctx.lab(key) })).filter((item) => item.lab && !item.lab.flag);
      const reasons = [
        snoring && /loud/i.test(snoring.label) && 'Loud snoring',
        apneas && 'Breathing pauses seen by someone else',
        unrefreshed && 'Unrefreshing sleep',
        (ctx.homeBp && (ctx.homeBp.systolic >= 130 || ctx.homeBp.diastolic >= 80)) && 'High blood pressure'
      ].filter(Boolean);
      const sentences = [
        fatigue ? `${capital(String(fatigue.duration ?? '').toLowerCase() || 'A time')} of fatigue${unrefreshed ? ' with unrefreshing sleep' : ''}.` : '',
        others.length ? `${capital(listed(others.map((item) => item.name)))} ${others.length > 1 ? 'are' : 'is'} in range (${listed(others.map((item) => item.lab.text))} on ${dayInSentence(newest(...others.map((item) => item.lab.at)))}).` : ''
      ].filter(Boolean);
      return {
        id: 'rule:suspected-sleep-apnea',
        name: 'Suspected obstructive sleep apnea',
        confirmedName: 'Obstructive sleep apnea',
        confirmedDiagnosis: 'G47.33',
        sub: (apneas ?? snoring)?.label ?? '',
        findings: [finding(`Desaturation index ${odi.text}`, odi.at), nadir && finding(`Overnight SpO₂ minimum ${nadir.text}`, nadir.at)].filter(Boolean),
        test: 'Home sleep apnea test',
        diagnosis: snoring ? 'R06.83' : 'G47.30',
        sentences,
        steps: [{ id: 'hsat', text: 'Home sleep apnea test', source: 'AASM 2017', ...asked('STRONG'), test: true, order: { kind: 'Diagnostic test', item: 'Home sleep apnea test', details: { reasons } }, placed: ordered('Diagnostic test', /home sleep apnea/i) }],
        measure: null,
        basis: { kind: 'readings', at: newest(odi.at, nadir?.at) },
        cites: [cite('judged:overnight_odi', odi.judged), cite('wearable:overnight_odi', Number(odi.value)), ...(nadir ? [cite('wearable:overnight_spo2_nadir', Number(nadir.value))] : [])],
        values: { overnight_odi: odi.judged }
      };
    }
  },
  {
    id: 'elevated-lipoprotein-a',
    kind: 'problem',
    tier: 'option',
    domain: 'lipids',
    keys: ['lpa', 'ldl_c', 'apob', 'facts.statin', 'intake: family', 'PREVENT ASCVD 10-year'],
    threshold: 'Lp(a) 125 nmol/L (50 mg/dL) or more, on no statin and with no familial hypercholesterolemia on record',
    source: 'ACC/AHA 2026',
    judgedOn: 'Lp(a)',
    meets: (values) => values.statin !== true && values.lpa >= values.limit,
    build(ctx) {
      const lpa = ctx.lab('lpa');
      if (!lpa || ctx.facts?.statin === true || ctx.genetic?.gene === 'LDLR') return null;
      const limit = /mg\/dL/i.test(lpa.unit ?? '') ? { value: 50, text: '50 mg/dL' } : { value: 125, text: '125 nmol/L' };
      if (lpa.value < limit.value) return null;
      const { his } = pronouns(ctx);
      const premature = (ctx.intake?.family ?? []).find((item) => /premature cardiovascular/i.test(String(item?.condition ?? '')));
      const risk = ctx.risk('prevent-ascvd-10y');
      return {
        id: 'rule:elevated-lipoprotein-a',
        name: 'Elevated lipoprotein(a)',
        sub: premature ? `${capital(String(premature.condition).toLowerCase())}${premature.relation ? ` in a ${String(premature.relation).toLowerCase()}` : ''}` : '',
        findings: [finding(`Lp(a) ${lpa.text}`, lpa.at), pair(ctx, 'ldl_c', 'apob', ['LDL-C', 'ApoB'])].filter(Boolean),
        goal: 'Clarify coronary risk before choosing lipid treatment',
        diagnosis: 'E78.41',
        sentences: [
          `Lp(a) of ${limit.text} or more adds risk (ACC/AHA 2026).`,
          risk ? `${capital(his)} 10-year PREVENT ASCVD risk of ${risk.text} leaves out Lp(a) ${lpa.text}${premature ? ` and ${his} family history` : ''}.` : ''
        ].filter(Boolean),
        // ACC/AHA 2026 section 4.2.3.6 asks for a calcium score at intermediate and select
        // borderline risk (COR 1, B-R); below that it is an option (stage J2c, research table).
        steps: [{ id: 'calcium', text: 'Coronary artery calcium score', source: 'ACC/AHA 2026', ...offered('COR 1, B-R at intermediate and select borderline risk only'), order:{ kind: 'Imaging', item: 'Coronary artery calcium score (CT)', vendor: `Lp(a) ${lpa.text} on ${dayInSentence(lpa.at)}${premature ? `; ${String(premature.condition).toLowerCase()} in a ${String(premature.relation ?? 'relative').toLowerCase()}` : ''}. The score decides the statin.` }, placed: ordered('Imaging', /calcium score/i) }],
        measure: null,
        basis: { kind: 'results', at: newest(lpa.at, ctx.lab('ldl_c')?.at) },
        cites: [cite('lab:lpa', lpa.value), cite('fact:statin', ctx.facts?.statin ?? null)],
        values: { lpa: lpa.value, limit: limit.value, statin: ctx.facts?.statin ?? null }
      };
    }
  },
  {
    id: 'iron-deficiency-without-anemia',
    kind: 'problem',
    tier: 'option',
    domain: 'iron',
    keys: ['ferritin', 'hemoglobin'],
    threshold: 'Ferritin below 45 ng/mL with hemoglobin in range',
    source: 'BSG 2021',
    judgedOn: 'Ferritin',
    meets: (values) => values.ferritin < 45 && values.hemoglobin_flag !== 'Low',
    build(ctx) {
      const ferritin = ctx.lab('ferritin');
      const hemoglobin = ctx.lab('hemoglobin');
      if (!ferritin || ferritin.value >= 45 || hemoglobin?.flag === 'Low') return null;
      const { he, his } = pronouns(ctx);
      const woman = /^f|^w/i.test(String(ctx.patient?.sex ?? ''));
      const results = `ferritin ${ferritin.text}${hemoglobin ? `, hemoglobin ${hemoglobin.text}` : ''} on ${dayInSentence(newest(ferritin.at, hemoglobin?.at))}`;
      return {
        id: 'rule:iron-deficiency-without-anemia',
        name: 'Iron deficiency without anemia',
        findings: [finding(`Ferritin ${ferritin.text}`, ferritin.at), hemoglobin && finding(`Hemoglobin ${hemoglobin.text}`, hemoglobin.at)].filter(Boolean),
        goal: 'Find the cause',
        diagnosis: 'E61.1',
        sentences: [
          `Ferritin ${ferritin.text} on ${dayInSentence(ferritin.at)} is below 45 ng/mL${hemoglobin ? `, with ${his} hemoglobin of ${hemoglobin.text} in range` : ''} (BSG 2021).`,
          woman ? `${capital(his)} menstrual status and any bleeding are not on record.` : `Any bleeding is not on record.`
        ],
        steps: [
          // BSG 2021: its strong statements on serology and endoscopy are for anaemia; without it
          // they are options (stage J2c, research table).
          { id: 'history', text: woman ? 'Menstrual and bleeding history' : 'Bleeding history', source: 'BSG 2021', ...asked('Strong, statement 6') },
          { id: 'celiac', text: 'Celiac serology', source: 'BSG 2021', ...offered('Strong for anaemia only, statement 8; none without anaemia'), order: { kind: 'Lab', item: 'Celiac serology (tTG-IgA, total IgA)' }, placed: ordered('Lab', /celiac/i) },
          { id: 'iron', text: 'Oral iron on alternate days', source: 'BSG 2021', ...offered('Ungraded text without anaemia'), order: { kind: 'Prescription', suggested: [{ id: 'ferrous-sulfate', note: 'Alternate days' }] }, placed: prescribed(/ferrous/i) },
          { id: 'endoscopy', text: woman ? `Upper and lower endoscopy if ${he} is postmenopausal` : 'Upper and lower endoscopy', source: 'BSG 2021', ...offered('Weak, statement 22'), order: { kind: 'Referral', item: 'Gastroenterology', message: `Iron deficiency without anemia: ${results}. Upper and lower endoscopy.` }, placed: ordered('Referral', /^Gastroenterology/i, (order) => /endoscop/i.test(String(order.message ?? ''))) }
        ],
        measure: null,
        basis: { kind: 'results', at: newest(ferritin.at, hemoglobin?.at) },
        cites: [cite('lab:ferritin', ferritin.value), ...(hemoglobin ? [cite('lab:hemoglobin', hemoglobin.value)] : [])],
        values: { ferritin: ferritin.value, hemoglobin_flag: hemoglobin?.flag ?? '' }
      };
    }
  },
  {
    id: 'possible-subclinical-hypothyroidism',
    kind: 'possible',
    tier: 'option',
    domain: 'thyroid',
    keys: ['tsh', 'free_t4'],
    threshold: 'TSH above its range with free T4 in range, measured once',
    source: 'ETA 2013',
    judgedOn: 'TSH with free T4',
    meets: (values) => values.tsh_flag === 'High' && values.free_t4_flag === '',
    build(ctx) {
      const tsh = ctx.lab('tsh');
      const t4 = ctx.lab('free_t4');
      if (!tsh || tsh.flag !== 'High' || !t4 || t4.flag) return null;
      return {
        id: 'rule:possible-subclinical-hypothyroidism',
        name: 'Possible subclinical hypothyroidism',
        confirmedName: 'Subclinical hypothyroidism',
        confirmedDiagnosis: 'E03.9',
        findings: [finding(`TSH ${tsh.text}, free T4 ${t4.text}`, newest(tsh.at, t4.at))],
        test: 'Repeat TSH with free T4',
        diagnosis: 'R94.6',
        sentences: [`TSH ${tsh.text} is above its range with free T4 ${t4.text} in range, measured once on ${dayInSentence(tsh.at)}.`, 'A repeat confirms it before any treatment (ETA 2013).'],
        steps: [{ id: 'repeat', text: 'Repeat TSH with free T4 in 2 to 3 months', source: 'ETA 2013', ...asked('2S, Recommendation 2'), test: true, order: { kind: 'Lab', item: 'TSH and free T4' }, placed: ordered('Lab', /\bTSH\b/) }],
        measure: null,
        basis: { kind: 'results', at: newest(tsh.at, t4.at) },
        cites: [cite('lab:tsh', tsh.value), cite('lab:free_t4', t4.value)],
        values: { tsh_flag: tsh.flag, free_t4_flag: t4.flag ?? '' }
      };
    }
  },
  {
    id: 'low-vitamin-d',
    kind: 'problem',
    tier: 'option',
    domain: 'bone',
    keys: ['vitamin_d_25_oh', 'intake: family'],
    threshold: '25-hydroxy vitamin D below 30 ng/mL with osteoporosis in the family',
    source: 'BHOF 2022',
    judgedOn: 'Vitamin D',
    meets: (values) => values.vitamin_d < 30 && values.family_osteoporosis === true,
    build(ctx) {
      const vitaminD = ctx.lab('vitamin_d_25_oh');
      const family = (ctx.intake?.family ?? []).some((item) => /osteoporosis/i.test(String(item?.condition ?? '')));
      if (!vitaminD || vitaminD.value >= 30 || !family) return null;
      const { his } = pronouns(ctx);
      return {
        id: 'rule:low-vitamin-d',
        name: 'Low vitamin D',
        sub: `Osteoporosis in ${his} family`,
        findings: [finding(`Vitamin D ${vitaminD.text}`, vitaminD.at)],
        goal: 'Replace vitamin D',
        diagnosis: 'E55.9',
        sentences: [`Vitamin D ${vitaminD.text} on ${dayInSentence(vitaminD.at)} is below 30 ng/mL, with osteoporosis in ${his} family (BHOF 2022).`],
        steps: [{ id: 'vitamin-d3', text: 'Vitamin D3 daily', source: 'BHOF 2022', ...asked('Not graded'), order: { kind: 'Prescription', suggested: [{ id: 'cholecalciferol', note: 'Vitamin D3' }] }, placed: prescribed(/cholecalciferol|ergocalciferol|vitamin d/i) }],
        measure: null,
        basis: { kind: 'results', at: isoDay(vitaminD.at) },
        cites: [cite('lab:vitamin_d_25_oh', vitaminD.value), cite('intake:family_osteoporosis', true)],
        values: { vitamin_d: vitaminD.value, family_osteoporosis: true }
      };
    }
  },
  {
    id: 'central-adiposity', kind: 'problem', domain: 'body size', tier: 'option',
    source: 'Metabolic v3.0 (central adiposity)', keys: ['waist_cm', 'height_m', 'bmi'],
    threshold: 'Waist above half of height', judgedOn: 'Waist to height', meets: values => values.ratio > 0.5,
    build(ctx) {
      const result = centralAdiposity(ctx);
      const bmi = ctx.reading('bmi');
      // Promote an abnormal body-size measurement, not every metabolic staging modifier.
      // BMI reference 18.5 to <25 kg/m²: ckmDomainDetails.js, baseline vitals.
      if (!result || !(bmi?.value >= 25 || /high|above/i.test(result.waist.flag))) return null;
      const face = finding(`${result.text}${bmi ? `; BMI ${bmi.text}` : ''}`, result.waist.at);
      const cites = [cite('record:waist_cm', result.waist.value), cite('demographic:height_m', ctx.height.value)];
      if (bmi) cites.push(cite('record:bmi', bmi.value));
      return { id: 'rule:central-adiposity', name: 'Central adiposity', faceKey: 'reading:waist_cm', findings: [face], goal: '', diagnosis: null, steps: [], sentences: ['Waist above half of height meets the metabolic staging threshold.'], measure: null, basis: { kind: 'readings', at: face.at }, cites, values: { ratio: result.ratio } };
    }
  },
  {
    id: 'short-broken-sleep',
    kind: 'possible',
    tier: 'option',
    domain: 'sleep',
    keys: ['sleep_duration', 'sleep_efficiency', 'overnight_odi'],
    threshold: 'Sleep under 7 h a night on the latest reading and on the average the app flags, with no raised desaturation index',
    source: 'AASM and SRS 2015',
    judgedOn: 'Sleep a night',
    meets: (values) => values.sleep_duration < 7 && values.sleep_latest < 7 && values.odi_flag !== 'High',
    build(ctx) {
      const sleep = ctx.reading('sleep_duration');
      const odi = ctx.reading('overnight_odi');
      // Short on the latest night as well as on the average the chart flags: one short week
      // under a full latest night is not proposed.
      if (!sleep || sleep.flag !== 'Low' || !(Number(sleep.value) < 7) || odi?.flag === 'High') return null;
      const efficiency = ctx.reading('sleep_efficiency');
      const { his } = pronouns(ctx);
      return {
        id: 'rule:short-broken-sleep',
        name: 'Short, broken sleep',
        findings: [finding(`Sleep ${sleep.text} a night`, sleep.at, { through: sleep.through }), efficiency && finding(`Sleep efficiency ${efficiency.text}`, efficiency.at)].filter(Boolean),
        test: 'Sleep history at the visit',
        diagnosis: null,
        sentences: [
          `Sleep ${sleep.text} a night is under the 7 h adults need (AASM and SRS 2015).`,
          odi ? `${capital(his)} desaturation index is ${odi.text}.` : ''
        ].filter(Boolean),
        // AASM 2008 (Schutte-Rodin, chronic insomnia): a sleep history with medical, substance and
        // psychiatric history is how insomnia is evaluated (Standard). The row's own source gives
        // only the 7 hours (stage J2c, research table).
        steps: [{ id: 'history', text: 'Sleep history at the visit', source: 'AASM 2008', ...asked('Standard'), test: true }],
        measure: null,
        basis: { kind: 'readings', at: newest(sleep.at, efficiency?.at) },
        cites: [cite('judged:sleep_duration', sleep.judged), ...(efficiency ? [cite('record:sleep_efficiency', Number(efficiency.value))] : [])],
        values: { sleep_duration: sleep.judged, sleep_latest: Number(sleep.value), odi_flag: odi?.flag ?? '' }
      };
    }
  }
]);

const LAB_NAMES = { ldl_c: 'LDL-C', apob: 'ApoB', psa: 'PSA' };
const ORDINAL = new Intl.PluralRules('en-US', { type: 'ordinal' });
function ordinal(value) {
  const n = Number(value);
  const suffix = { one: 'st', two: 'nd', few: 'rd', other: 'th' }[ORDINAL.select(n)];
  return `${n}${suffix}`;
}
function diaryDays(diary) {
  const from = new Date(`${diary.from}T00:00:00`);
  const to = new Date(`${diary.to}T00:00:00`);
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return '';
  const sameMonth = from.getMonth() === to.getMonth() && from.getFullYear() === to.getFullYear();
  return sameMonth ? `${dayOfFinding(diary.from)} to ${to.getDate()}` : `${dayOfFinding(diary.from)} to ${dayOfFinding(diary.to)}`;
}

// ---- The rows Aleron proposes ----

// The one finding a row's face prints (the rule's `judgedOn`): the one its goal is judged on, or
// the one that best says why the row is there. A rule that names none prints its first finding.
const faceOf = (built) => built.face ?? built.findings?.[0] ?? null;

// A screen due as the Plan lists it: the schedule's words, the day the record shows it last
// done, and its steps, each read from the record as a genetics card's steps are.
function screeningRow(item, ctx) {
  const { his } = pronouns(ctx);
  const grade = /^USPSTF ([A-D])$/.exec(String(item.basis ?? ''))?.[1];
  const sentence = item.postmenopausal
    ? `Recommended by ${item.source}${grade ? `, grade ${grade}` : ''}, after menopause. ${capital(his)} menopausal status is not on record.`
    : `Recommended by ${item.source}${grade ? `, grade ${grade}` : ''}.`;
  return {
    id: `screen:${item.id}`,
    rule: `screening:${item.id}`,
    kind: 'screening',
    tier: 'option',
    domain: '',
    name: item.name,
    sub: item.postmenopausal ? 'Menopause not on record' : '',
    findings: [],
    onRecord: item.lastDone,
    interval: item.cadence,
    diagnosis: item.diagnosis ?? null,
    sentences: item.source ? [sentence] : [],
    steps: (item.steps ?? []).map((step) => ({ ...step, source: item.source ?? '', key: `screen:${item.id}:${step.id}` })),
    measure: null,
    basis: null,
    cites: [cite(`schedule:${item.id}`, item.lastDone ?? null)],
    values: {}
  };
}

// What Aleron proposes for the patient now: the rows every rule writes from the record, each
// with its steps read from the record, in the Plan's order, and the screens due. A chart with
// no result on record has no rows: the plan is proposed from the baseline results.
export function proposedRows(ctx) {
  if (!ctx?.hasResults) return [];
  const rows = [];
  RULES.forEach((rule, index) => {
    const built = rule.build(ctx);
    if (!built || !rule.meets(built.values ?? {})) return;
    rows.push({ rule: rule.id, kind: rule.kind, tier: built.tier ?? rule.tier, domain: rule.domain, ruleIndex: index, source: rule.source, sub: '', ...built, face: faceOf(built) });
  });
  const rules = rows.map((row) => ({ ...row, steps: withStates(row, ctx) }))
    .sort((a, b) => orderKey(a) - orderKey(b) || a.ruleIndex - b.ruleIndex);
  const screens = (ctx.schedule ?? []).filter((item) => screeningDue(item, ctx.now ?? new Date())).map((item) => {
    const row = screeningRow(item, ctx);
    return { ...row, steps: withStates(row, ctx) };
  });
  return [...rules, ...screens];
}

// A rule's row as the record shows it now, whether or not its threshold is met: what an
// accepted row prints once its findings move on. Null where the record no longer holds what
// the row reads.
export function currentRow(ruleId, ctx) {
  const index = RULES.findIndex((rule) => rule.id === ruleId);
  const rule = RULES[index];
  if (!rule) return null;
  const built = rule.build(ctx);
  if (!built) return null;
  return { rule: rule.id, kind: rule.kind, tier: built.tier ?? rule.tier, domain: rule.domain, ruleIndex: index, source: rule.source, sub: '', ...built, face: faceOf(built), steps: withStates(built, ctx), meets: rule.meets(built.values ?? {}) };
}

// A row's steps, each named by its row and its own id (the key its button carries) and read
// from the record: done, the order placed for it, or the button that starts it.
function withStates(row, ctx) {
  return (row.steps ?? []).map((step) => {
    const keyed = { ...step, key: step.key ?? `${row.id}:${step.id}` };
    return keyed.state ? keyed : { ...keyed, state: stepState(keyed, ctx) };
  });
}

// ---- The order a step opens ----

// A new item's details as they start, with what the step fills in (the reasons for a home
// sleep apnea test): each choice at its usual one, the record's own lines left to the form.
function startingDetails(kind, item, filled = {}) {
  return Object.fromEntries(detailsOf(kind, item).map((detail) => [detail.key,
    detail.type === 'choice' ? detail.chosen
      : detail.type === 'boxes' ? (filled[detail.key] ?? []).filter((option) => detail.options.includes(option))
        : detail.type === 'confirm' ? false
          : detail.from === 'home' ? '' : detail.value]));
}

// The order a step's button opens: the existing new-order form of its kind, filled in from the
// step (what, the diagnosis, the reason) and left for her to review and sign. A prescription
// lists the step's choices first. Null for a step that opens no order or has one placed.
export function stepOrder(row, step) {
  if (!step?.order || step.state?.kind !== 'button') return null;
  return orderFor(row, step.order);
}

// The new-order form an order named by a rule opens (a step's, or an open question's best
// answer or in-practice choice): filled in from it and left for her to review and sign.
export function orderFor(row, order) {
  if (!order?.kind) return null;
  const { kind, item, suggested, message, vendor, when, details } = order;
  const diagnosis = diagnosisOf(order.diagnosis ?? row?.diagnosis);
  if (kind === 'Prescription') return { kind, draft: { ...prescriptionDraft(''), diagnosis, ...(suggested ? { suggested: suggested.map((choice) => ({ ...choice })) } : {}) } };
  const entry = catalogOf(kind);
  const draft = orderDraft(kind);
  if (item) draft.items = [item];
  draft.sent_to = kind === 'Referral' ? item ?? '' : entry?.from || !item ? '' : placesFor(kind, item)[0] ?? '';
  draft.diagnosis = entry?.diagnosis === false ? null : diagnosis;
  if (when && entry?.timed) draft.when = when;
  if (entry?.separateInstructions) draft.vendor_instructions = vendor ?? '';
  else draft.message = message ?? '';
  if (details && item && detailsOf(kind, item).length) draft.details = startingDetails(kind, item, details);
  return { kind, draft };
}

// ==== Assessment & Plan (Jason, Nov 21) ====
//
// The chart's home page in three bands: the Assessment (the problems, which are linked, what
// is at stake), the Open questions (what, if known, would change treatment) and the Plan (the
// ideal action and what is done in practice). Everything here is read from the rows above and
// the record; nothing is invented. A link comes only from the library below, each with its
// source; a figure at stake only from the app's own model output for this patient or the
// genetic reference as the genetics card uses it; a question only where a rule names the
// unknown that decides a step; an alternative only where the step's cited source names one or
// Aleron's order catalog holds it. What she decides is kept in the record (planRecord.js).
//
// Authorship (Jason, Nov 21: "clearly indicate what has been written and drafted by AI"):
// every item carries `origin` (record, rule, model, reference, catalog, physician, or ai, a
// language-model draft that nothing here emits) and starts `proposed`; the record moves it to
// confirmed or edited. Every link and sentence carries its `claim`: `definition` (a named
// condition or classification its cited source defines) or `inference` (a statement about
// cause in this patient, emitted only where flagged with its source).

export const ORIGINS = Object.freeze(['record', 'rule', 'model', 'reference', 'catalog', 'physician', 'ai']);
export const CLAIMS = Object.freeze(['definition', 'inference']);
// Who drafted an item, as it starts: proposed, by no one yet.
export const drafted = (origin, extra = {}) => ({ origin, ...extra, state: 'proposed', by: null, at: null });

// ---- What is at stake: the app's own model output ----

// Each model the Assessment reads, by its id in Risk Modeling (riskSpaceView.js, baselineResults),
// with the outcome in plain words and its horizon. The value is read for the patient, never typed.
export const RISK_READS = Object.freeze({
  'prevent-ascvd-10y': { outcome: 'Heart attack or stroke', model: 'PREVENT ASCVD', horizon: '10 years', domain: 'cardiovascular' },
  'prevent-ascvd-30y': { outcome: 'Heart attack or stroke', model: 'PREVENT ASCVD', horizon: '30 years', domain: 'cardiovascular' },
  'prevent-total-cvd-10y': { outcome: 'Heart attack, stroke or heart failure', model: 'PREVENT Total CVD', horizon: '10 years', domain: 'cardiovascular' },
  'prevent-hf-10y': { outcome: 'Heart failure', model: 'PREVENT Heart failure', horizon: '10 years', domain: 'cardiovascular' },
  'qdiabetes-10y': { outcome: 'Type 2 diabetes', model: 'QDiabetes-2018', horizon: '10 years', domain: 'metabolic' },
  'kfre-kidney-failure-5y': { outcome: 'Kidney failure', model: 'KFRE', horizon: '5 years', domain: 'kidney' },
  'plcom2012-lung-6y': { outcome: 'Lung cancer', model: 'PLCOm2012', horizon: '6 years', domain: 'cancer' },
  'pbcg-high-grade': { outcome: 'High-grade prostate cancer on biopsy', model: 'PBCG', horizon: null, domain: 'cancer' }
});
// The tiers Risk Modeling already grades a read by (riskDomainTiers.js), for the read each
// domain's tiers are defined on.
const TIERED = { 'prevent-ascvd-10y': 'cardiovascular', 'qdiabetes-10y': 'metabolic', 'kfre-kidney-failure-5y': 'kidney' };
function tierOf(id, value) {
  const domain = RISK_DOMAIN_TIERS[TIERED[id]];
  if (!domain?.tiers || !Number.isFinite(value)) return null;
  const fraction = value / 100;
  const found = domain.tiers.find((tier) => (tier.gte === undefined || fraction >= tier.gte) && (tier.lt === undefined || fraction < tier.lt));
  return found ? { label: found.label, source: domain.source } : null;
}
// Where the model does not apply to this patient, by the rule's own words: the genetic
// finding's rule says a 10-year PREVENT estimate leaves out an LDLR variant and should not
// settle treatment (the profile's "Wait on the ten-year risk ... which does not count the
// variant" is the scenario's test of it). The words print; the number does not.
function applicability(id, ctx) {
  if (/^prevent-/.test(id) && ctx.genetic?.gene === 'LDLR' && pathogenic(ctx.geneticResult?.classification)) {
    const reason = 'PREVENT does not count the LDLR variant, so it should not settle treatment.';
    return { applies: true, reason, estimateLimit: reason, reasonSource: 'genetic-finding rule (problemRules.js)' };
  }
  return { applies: true };
}
export function riskRead(ctx, id, { omits = '' } = {}) {
  const meta = RISK_READS[id];
  const found = meta ? ctx.risk?.(id) : null;
  if (!found) return null;
  return {
    id, ...meta, value: found.text, number: found.value, tier: tierOf(id, found.value),
    ...applicability(id, ctx),
    executionInputs: found.inputs ?? [],
    inputTherapy: (() => {
      const used = key => found.inputs?.some(i => i.key === key);
      if (used('total_cholesterol')) {
        const exposure = lipidExposure(ctx, ctx.lab?.('total_cholesterol')).text;
        if (exposure.startsWith(' on ')) return `Cholesterol measured${exposure}.`;
      }
      if (used('hba1c')) {
        const lab = ctx.lab?.('hba1c'), taken = takenFor(ctx, 'glucose');
        if (startedAtCollection(taken?.sinceMonth,isoDay(lab?.at))) return `HbA1c measured on ${taken.name} (supplement log).`;
      }
      return '';
    })(),
    omits,
    link: { tab: 'modeling', domain: meta.domain },
    ...drafted('model', { model: meta.model, horizon: meta.horizon })
  };
}

// ---- What is at stake for a member with no problem on record (stage J2b) ----

// The estimates the app grades, each by its domain's tiers in Risk Modeling (riskDomainTiers.js),
// with the tiers' source as a short name. The dementia model is left out: its tiers are a
// product placeholder whose own source says they are not clinically validated.
const GRADED_READS = Object.freeze([
  { id: 'prevent-ascvd-10y', gradedBy: 'ACC/AHA 2019' },
  { id: 'qdiabetes-10y', gradedBy: 'NHS Health Check 2017' },
  { id: 'kfre-kidney-failure-5y', gradedBy: 'KDIGO 2024' }
]);
// Beside a graded 10-year PREVENT ASCVD estimate, its 30-year figure. The app grades it not at
// all, and it carries the engine's own caution: the baseline equations are the published
// simplified approximation of the full PREVENT models (engine/models/prevent_baseline,
// README, claim boundary).
const BESIDE = { 'prevent-ascvd-10y': { id: 'prevent-ascvd-30y', caution: 'approximated from simplified PREVENT equations', cautionSource: 'engine/models/prevent_baseline/README.md, claim boundary' } };

// Each estimate the app grades above its lowest grade, as "Estimate: ..." with its model,
// horizon and grade, and the app's own caution where it carries one; never a typed figure.
// `graded` counts the graded estimates on record, so the page can say that every one of them
// is at its lowest grade.
export function memberEstimates(ctx) {
  const estimates = [];
  let graded = 0;
  for (const { id, gradedBy } of GRADED_READS) {
    const read = riskRead(ctx, id);
    if (!read?.tier) continue;
    graded += 1;
    const tiers = RISK_DOMAIN_TIERS[TIERED[id]]?.tiers ?? [];
    if (!read.applies || tiers.findIndex((tier) => tier.label === read.tier.label) < 1) continue;
    estimates.push({ ...read, grade: read.tier.label, gradedBy, caution: '' });
    const beside = BESIDE[id] ? riskRead(ctx, BESIDE[id].id) : null;
    if (beside?.applies) estimates.push({ ...beside, grade: '', gradedBy: '', caution: BESIDE[id].caution, cautionSource: BESIDE[id].cautionSource });
  }
  return { estimates, graded };
}

// The next recheck the record holds: the earliest open order for later (a test, a study, a
// kit or a follow-up visit) whose day has not passed, with its status to open it in Orders.
export function nextRecheck(ctx) {
  const now = new Date(ctx.now ?? Date.now()).getTime();
  const due = (ctx.orders ?? [])
    .filter((order) => order && !order.cancelled && !order.standing && order.due_at && new Date(order.due_at).getTime() > now && orderFulfilment(order).open)
    .sort((a, b) => String(a.due_at).localeCompare(String(b.due_at)));
  const order = due[0];
  return order ? { what: order.what ?? order.kind, kind: order.kind, due: orderDue(order), state: orderStatus(order) } : null;
}

// ---- Links: the library ----

const GENE_OUTCOMES = {
  // genetics card readouts (geneticFindings.js): LDLR, "Coronary odds vs a non-carrier" (Khera,
  // JACC 2016, genes/ldlr.js); BRCA2, "Prostate cancer vs a non-carrier" (Momozawa, JAMA
  // Oncology 2022, genes/brca2.js). Each with the model Risk Modeling holds for the outcome.
  LDLR: { outcome: 'Coronary artery disease', domain: 'cardiovascular', reads: ['prevent-ascvd-10y'], file: 'genetic-reference/genes/ldlr.js' },
  BRCA2: { outcome: 'Prostate cancer', domain: 'cancer', reads: ['pbcg-high-grade'], omits: { 'pbcg-high-grade': 'the BRCA2 variant and any examination' }, file: 'genetic-reference/genes/brca2.js' }
};
// The cardiovascular, kidney and metabolic staging as the app models it: the metabolic v3.0
// and kidney v4.0 modifiers (ckmDomainDetails.js) and the cardiovascular enhancers
// (riskSpaceView.js). A problem of one of these domains joins the others when the record shows
// one of the staging's own drivers. The words name the classification and its findings, not a
// cause.
const CKM_DOMAINS = new Set(['kidney', 'blood pressure', 'glucose', 'fitness', 'body size']);
const CKM_RULES = new Set(['ldl-above-goal-on-statin']);
const CKM_SOURCE = "The app's cardiovascular, kidney and metabolic staging: metabolic v3.0 and kidney v4.0 modifiers (ckmDomainDetails.js), cardiovascular enhancers (riskSpaceView.js)";
export const LINKS = Object.freeze([
  { id: 'single-gene', claim: 'definition', words: 'A single-gene condition with its related findings', source: 'The genetic reference (genes/<gene>.js) as the genetics card uses it' },
  { id: 'ckm', claim: 'definition', words: 'Cardiovascular, kidney and metabolic', source: CKM_SOURCE },
  { id: 'if-confirmed', claim: 'definition', words: 'A suspected problem joins a group if confirmed', source: 'By the suspected problem: see SUSPECTED_JOINS' }
]);
// A suspected problem that joins a group once confirmed, with what the source says of it. The
// join is said as "<name>, if confirmed" and nothing more: a relation between the problems is
// printed only where the cited source states one (stage J2b). The home sleep apnea test's
// order lists high blood pressure among the reasons for the test (AASM 2017); it states no
// relation between sleep apnea and the group, so `words` is empty.
const SUSPECTED_JOINS = {
  'suspected-sleep-apnea': {
    group: 'ckm',
    needs: (rows) => rows.some((row) => row.domain === 'blood pressure'),
    words: '',
    claim: 'definition',
    source: 'AASM 2017, as the home sleep apnea test order lists its reasons, high blood pressure among them (ordering.js)'
  }
};

function ckmDrivers(ctx, members) {
  const drivers = [];
  const homa = ctx.lab('homa_ir');
  if (homa && homa.value > 2.5) {
    drivers.push({ id: 'insulin', words: 'insulin resistance', findings: [{ key: 'homa_ir', text: `HOMA-IR ${bare(homa)}`, at: isoDay(homa.at) }], evidence: ['homa_ir', 'fasting_insulin', 'triglycerides'], source: 'Metabolic v3.0, insulin resistance: HOMA-IR above 2.5 index (ckmDomainDetails.js)' });
  }
  const adiposity = centralAdiposity(ctx);
  if (adiposity) {
    drivers.push({ id: 'adiposity', words: 'waist above half of height', findings: [{ key: 'waist_cm', text: adiposity.text, at: isoDay(adiposity.waist.at) }], evidence: ['waist_cm', 'bmi'], source: 'Metabolic v3.0, central adiposity: waist to height above 0.50 (ckmDomainDetails.js)' });
  }
  const kidney = members.find((row) => row.domain === 'kidney');
  if (kidney) {
    const egfr = ctx.lab('egfr');
    const uacr = ctx.lab('uacr');
    drivers.unshift({ id: 'kidney', words: 'chronic kidney disease', findings: [egfr && { key: 'egfr', text: `eGFR ${egfr.text}`, at: isoDay(egfr.at) }, uacr && { key: 'uacr', text: `UACR ${uacr.text}`, at: isoDay(uacr.at) }].filter(Boolean), evidence: ['egfr', 'creatinine', 'uacr'], source: 'KDIGO 2024, by the chronic kidney disease rule' });
  }
  return drivers;
}

const rowOrder = (row) => (row.rule ? orderKey(row) * 100 + (row.ruleIndex ?? 0) : Number.MAX_SAFE_INTEGER);
const ruleIdOf = (row) => (String(row.id).startsWith('gene:') ? 'genetic-finding' : row.rule ?? null);

// What a group stakes, as data: the outcome, any figure the reference gives, and the reads.
function geneStake(gene, ctx) {
  const meta = GENE_OUTCOMES[gene];
  if (!meta) return null;
  const readout = (ctx.genetic?.readouts ?? []).find((item) => /vs a non-carrier/i.test(item.label));
  const [where, cited] = String(readout?.line ?? '').split(' · ');
  const atSame = /^At the same/i.test(where ?? '') ? ` ${where[0].toLowerCase()}${where.slice(1)}` : '';
  return {
    outcome: meta.outcome,
    figure: readout ? { text: `${readout.value} a non-carrier's odds${atSame}`, source: cited || where, ...drafted('reference', { file: meta.file }) } : null,
    reads: meta.reads.map((id) => riskRead(ctx, id, { omits: meta.omits?.[id] ?? '' })).filter(Boolean),
    link: { tab: 'modeling', domain: meta.domain },
    ...drafted('reference', { file: meta.file })
  };
}
export const CKM_READS = { 'blood pressure': ['prevent-ascvd-10y'], lipids: ['prevent-ascvd-10y'], fitness: ['prevent-ascvd-10y'], kidney: ['prevent-hf-10y', 'kfre-kidney-failure-5y'], glucose: ['qdiabetes-10y'] };
const READ_ORDER = ['prevent-ascvd-10y', 'prevent-hf-10y', 'kfre-kidney-failure-5y', 'qdiabetes-10y'];
function ckmStake(members, ctx) {
  const ids = [...new Set(members.flatMap((row) => CKM_READS[row.domain] ?? []))].sort((a, b) => READ_ORDER.indexOf(a) - READ_ORDER.indexOf(b));
  const reads = ids.map((id) => riskRead(ctx, id)).filter(Boolean);
  if (!reads.length) return null;
  return { outcome: listed([...new Set(reads.map((read) => read.outcome))]), figure: null, reads, link: { tab: 'modeling', domain: reads[0].domain }, ...drafted('model') };
}
// A problem standing alone stakes what its own rule's model reads, where the app has one.
const ALONE_READS = {
  'tobacco-use': () => [['plcom2012-lung-6y', '']],
  'elevated-lipoprotein-a': (ctx) => [['prevent-ascvd-10y', (ctx.intake?.family ?? []).some((item) => /premature cardiovascular/i.test(String(item?.condition ?? ''))) ? 'Lp(a) and the family history' : 'Lp(a)']]
};
function aloneStake(row, ctx) {
  const reads = (ALONE_READS[row.rule]?.(ctx) ?? []).map(([id, omits]) => riskRead(ctx, id, { omits })).filter(Boolean);
  if (!reads.length) return null;
  return { outcome: listed(reads.map((read) => read.outcome)), figure: null, reads, link: { tab: 'modeling', domain: reads[0].domain }, ...drafted('model') };
}

// The Assessment's groups, from the open rows (problems and possible problems, her decisions
// applied by planBoxes): each problem in one group; linked problems together, with the link
// and its findings; each group with what is at stake; ordered by the rules' tiers.
export function assessmentGroups(rows, ctx) {
  const open = (rows ?? []).filter((row) => ['problem', 'possible'].includes(row.kind));
  const groups = [];
  const placed = new Set();
  for (const row of open.filter((item) => String(item.id).startsWith('gene:'))) {
    const gene = row.id.slice(5);
    const labs = (GENE_LABS[gene] ?? []).map((key) => ctx.lab(key)).filter(Boolean);
    const result = ctx.geneticResult;
    groups.push({
      id: `group:gene:${gene}`,
      kind: 'gene',
      rows: [row],
      link: {
        id: 'single-gene',
        words: `Inherited: ${gene} variant`,
        findings: [
          { key: `genetic:${gene.toLowerCase()}`, text: [result?.gene, result?.protein_variant].filter(Boolean).join(' '), at: isoDay(result?.report_date) },
          ...labs.map((lab) => ({ key: lab.key, text: `${LAB_NAMES[lab.key] ?? lab.key} ${lab.text}`, at: isoDay(lab.at) }))
        ],
        evidence: [...(GENE_LABS[gene] ?? [])],
        claim: 'definition',
        source: `The genetic reference, genes/${gene.toLowerCase()}.js`,
        ifConfirmed: [],
        ...drafted('rule', { rule: 'single-gene', citedSource: `genes/${gene.toLowerCase()}.js` })
      },
      atStake: geneStake(gene, ctx)
    });
    placed.add(row.id);
  }
  const members = open.filter((row) => !placed.has(row.id) && row.kind === 'problem' && (CKM_DOMAINS.has(row.domain) || CKM_RULES.has(row.rule)));
  const drivers = ckmDrivers(ctx, members);
  if (drivers.length && members.length >= 2 && members.some((row) => row.domain !== 'fitness')) {
    const joining = open.filter((row) => row.kind === 'possible' && !placed.has(row.id) && SUSPECTED_JOINS[row.rule]?.group === 'ckm' && SUSPECTED_JOINS[row.rule].needs(members));
    groups.push({
      id: 'group:ckm',
      kind: 'ckm',
      rows: [...members, ...joining],
      link: {
        id: 'ckm',
        words: 'Cardiovascular, kidney and metabolic',
        detail: capital(listed(drivers.map((driver) => driver.words))),
        findings: drivers.flatMap((driver) => driver.findings),
        evidence: drivers.flatMap((driver) => [...driver.evidence, ...driver.findings.map((item) => item.key)]),
        drivers: drivers.map(({ id, words, source }) => ({ id, words, source })),
        claim: 'definition',
        source: CKM_SOURCE,
        ifConfirmed: joining.map((row) => ({ rowId: row.id, words: SUSPECTED_JOINS[row.rule].words, claim: SUSPECTED_JOINS[row.rule].claim, source: SUSPECTED_JOINS[row.rule].source })),
        ...drafted('rule', { rule: 'ckm', citedSource: CKM_SOURCE })
      },
      atStake: ckmStake(members, ctx)
    });
    for (const row of [...members, ...joining]) placed.add(row.id);
  }
  for (const row of open.filter((item) => !placed.has(item.id))) {
    const inherited = row.rule === 'elevated-lipoprotein-a' && ctx.genetic?.lpaNotTested;
    const link = inherited ? { words: 'Inherited Lp(a) risk despite the negative panel.', findings: [], ifConfirmed: [], claim: 'definition', source: 'Genetic report', ...drafted('rule', { citedSource: 'Genetic report' }) } : null;
    groups.push({ id: `group:${row.id}`, kind: 'alone', rows: [row], link, atStake: aloneStake(row, ctx) });
  }
  const tierOfGroup = (group) => Math.min(...group.rows.map((row) => (TIERS.includes(row.tier) ? TIERS.indexOf(row.tier) : TIERS.length)));
  const firstOf = (group) => Math.min(...group.rows.map(rowOrder));
  return groups
    .map((group) => ({ ...group, tier: TIERS[tierOfGroup(group)] ?? 'option', rows: [...group.rows].sort((a, b) => (a.kind === 'possible') - (b.kind === 'possible') || rowOrder(a) - rowOrder(b)) }))
    .sort((a, b) => tierOfGroup(a) - tierOfGroup(b) || firstOf(a) - firstOf(b));
}

// ---- The kind of each sentence a row prints ----

// The rows' explanatory sentences, each with its kind of claim. A sentence that reads a cause
// into this patient is an inference; it is flagged with the rule's source so the Medical
// Director can check that the source states it. Sentences that repeat the record are the
// record's.
const INFERENCE = /\bpoints? to\b|\bexplains?\b|\braises?\b|\bcontributes? to\b|\bcaus/i;
const RECORDED = /^(At intake|Both were drawn|It was drawn|\S+ takes |About .* of fatigue|A time of fatigue|\d|.* is not on record\.|.* are not on record\.)/;
export function sentenceClaims(row) {
  return (row.sentences ?? []).map((text) => {
    const inference = INFERENCE.test(text);
    const recorded = !inference && (RECORDED.test(text) || / not on record\.$/.test(text) || /of fatigue/.test(text));
    return { text, claim: inference ? 'inference' : 'definition', flagged: inference, ...drafted(recorded ? 'record' : 'rule', { rule: row.rule ?? ruleIdOf(row), citedSource: row.source ?? '' }) };
  });
}

// ---- Open questions: each rule's decisive unknowns ----

const stepOf = (row, id) => (row.steps ?? []).find((step) => step.id === id) ?? null;
const keyOf = (row, id) => stepOf(row, id)?.key ?? `${row.id}:${id}`;
const unnamedMedicines = (ctx) => (ctx.intake?.medicines ?? []).filter((item) => item && !item.name);

// Each rule's unknowns: what is missing or uncertain, what it decides, the best answer by the
// cited source, the step that answers it, and the steps that wait for it.
// A recorded coronary relative and onset, or an explicit answer about premature CAD,
// resolves the history prompt. Unrelated or undated family entries do not.
function coronaryFamilyHistory(ctx) {
  const coronary = /coronary|\bCAD\b|heart attack|myocardial infarction|premature cardiovascular/i;
  return [...(ctx.intake?.family || []), ...(ctx.patientHistory || []).filter(h => h.kind === 'family')].some(h => {
    const condition = typeof h === 'string' ? h : [h.condition || h.what, h.detail].filter(Boolean).join(' ');
    return h.none === true || coronary.test(condition) && (/premature/i.test(condition) || (h.relation || h.detail) && (h.onset_age != null || h.onset));
  });
}

function coronaryImagingQuestion() {
  const ask = 'What coronary plaque is present?';
  const impact = 'Refines coronary risk and guides prevention intensity or further evaluation';
  return {
    id: 'q:gene:LDLR:coronary-imaging',
    decisionChanging: { ask, impact },
    chooseEvidence: true,
    ask,
    detail: 'Review exertional symptoms before choosing a study. Lipid treatment for familial hypercholesterolemia can proceed while imaging is considered.',
    decides: { text: impact, claim: 'definition', source: 'ACC/AHA 2026 dyslipidemia guideline' },
    best: { text: 'Calcium scan for risk refinement or CT angiography if symptoms warrant it', order: null, source: 'ACC/AHA 2026 dyslipidemia and AHA/ACC 2021 chest pain guidelines' },
    alternatives: [
      { id: 'calcium', text: 'Calcium scan', indication: 'For risk refinement', source: 'ACC/AHA 2026 dyslipidemia guideline', order: { kind: 'Imaging', item: 'Coronary artery calcium score (CT)', vendor: 'Quantify calcified coronary plaque to refine risk in familial hypercholesterolemia.' }, placed: ordered('Imaging', /calcium score|\bCAC\b/i) },
      { id: 'angiogram', text: 'CT angiogram', indication: 'If symptoms warrant evaluating for narrowing', source: 'AHA/ACC 2021 chest pain guideline', order: { kind: 'Imaging', item: 'Coronary CT angiography', vendor: 'Evaluate coronary plaque and stenosis if clinically indicated after symptom review.' }, placed: ordered('Imaging', /coronary CT angiogra|\bCCTA\b/i) }
    ],
    decidesKeys: [], waits: []
  };
}

const UNKNOWNS = {
  'tobacco-use': row => {
    const step = stepOf(row, 'counsel');
    return step ? [{ id: 'q:rule:tobacco-use:history', ask: 'Any prior quit attempts, and what helped?', decides: { text: 'How to tailor quit support', source: step.source, claim: 'definition' }, best: { text: 'Smoking cessation history at the visit', order: null, atVisit: true, source: step.source }, decidesKeys: [step.key], waits: [] }] : [];
  },
  'short-broken-sleep': row => {
    const step = stepOf(row, 'history');
    return step ? [{ id: 'q:rule:short-broken-sleep', ask: 'What interrupts sleep?', decides: { text: 'Whether to evaluate another cause of short sleep', source: step.source, claim: 'definition' }, best: { text: step.text, stepKey: step.key, order: null, atVisit: true, source: step.source }, decidesKeys: [], waits: [] }] : [];
  },
  'genetic-finding': (row, ctx) => {
    const step = stepOf(row, 'untreated-ldl');
    const family = row.id === 'gene:LDLR' && !coronaryFamilyHistory(ctx) ? [{id:'q:gene:LDLR:premature-cad', ask:'Family history of premature coronary disease', decides:{text:'Refines coronary risk and identifies relatives to assess',source:'Proposed by Aleron',claim:'definition'}, best:{text:'Ask which relatives had coronary disease and their age at diagnosis',atVisit:true,source:'Proposed by Aleron'}, decidesKeys:[], waits:[]}] : [];
    const imaging = row.id === 'gene:LDLR' && ctx.facts?.known_ascvd !== true ? [coronaryImagingQuestion()] : [];
    if (!step || step.done || !step.order) return [...imaging, ...family];
    const { his } = pronouns(ctx);
    const said = typeof step.order.message === 'string' ? step.order.message.replace(/, when .*$/, '').replace(/\.$/, '') : 'Earlier lipid panels';
    return [{
      id: 'q:gene:LDLR:untreated-ldl',
      decisionChanging: { ask: `${capital(his)} untreated LDL-C before red yeast rice`, impact: 'Sets the 50% LDL-C reduction target for statin therapy' },
      startContext: step.order.kind === 'Records request' && /before [A-Za-z]+ \d{4}/.test(said) ? step.order.message.match(/, (when .+?)\.?$/)?.[1] : '',
      ask: `${capital(his)} untreated LDL-C`,
      detail: step.detail ?? '',
      decides: { text: 'Sets the 50% reduction the statin aims for', claim: 'definition', source: 'ACC/AHA 2026, the statin step on the genetics card' },
      best: { text: said, order: step.order, stepKey: step.key, source: step.source },
      decidesKeys: [keyOf(row, 'statin')],
      waits: []
    }, ...imaging, ...family];
  },
  'prediabetes': row => /on berberine\b/i.test(row.face?.text || '') ? [{id:'q:rule:prediabetes:untreated-glucose', ask:'Pre-berberine fasting glucose or HbA1c', decides:{text:'Clarifies untreated glycemia before choosing medication',source:'Proposed by Aleron',claim:'definition'}, best:{text:'Ask for results from before berberine was started',atVisit:true,source:'Proposed by Aleron'},decidesKeys:[],waits:[]}] : [],
  'suspected-sleep-apnea': (row, ctx) => {
    const step = stepOf(row, 'hsat');
    if (!step) return [];
    const { he } = pronouns(ctx);
    return [{
      id: 'q:rule:suspected-sleep-apnea',
      decisionChanging: { ask: 'Is obstructive sleep apnea present, and how severe is it?', impact: 'Determines diagnosis and guides treatment by severity' },
      ask: `Whether ${he} has sleep apnea`,
      decides: { text: 'Whether sleep apnea is treated', claim: 'definition', source: 'AASM 2017' },
      // AASM 2017: polysomnography or a home test for an uncomplicated adult; a negative or
      // inconclusive home test is followed by polysomnography, the standard the home test is
      // read against. The catalog orders no in-lab study (ordering.js), so the in-practice
      // proposal is the catalog's home test, for that reason alone.
      best: { text: 'In-laboratory polysomnography', order: null, stepKey: null, source: 'AASM 2017' },
      catalogInstead: { text: step.text, order: step.order, stepKey: step.key, reason: 'In-laboratory testing unavailable for direct order.' },
      // The referral it opens is this question's, wherever it was placed from (stage K1).
      alternatives: [{ id: 'sleep-medicine', text: 'Refer to sleep medicine', order: { kind: 'Referral', item: 'Sleep medicine', message: 'Suspected obstructive sleep apnea: in-laboratory polysomnography.' }, placed: ordered('Referral', /^Sleep medicine/i), basis: 'catalog', source: "Aleron's order catalog (ordering.js)" }],
      decidesKeys: [],
      waits: []
    }];
  },
  'possible-subclinical-hypothyroidism': (row, ctx) => {
    const step = stepOf(row, 'repeat');
    if (!step) return [];
    const { his } = pronouns(ctx);
    return [{
      id: 'q:rule:possible-subclinical-hypothyroidism',
      decisionChanging: { ask: 'Does TSH remain elevated on repeat testing?', impact: 'Whether persistent thyroid dysfunction warrants treatment or monitoring' },
      ask: `Whether ${his} TSH stays high`,
      decides: { text: 'A repeat confirms it before any treatment', claim: 'definition', source: 'ETA 2013' },
      best: { text: step.text, order: step.order, stepKey: step.key, source: step.source },
      decidesKeys: [],
      waits: []
    }];
  },
  'elevated-lipoprotein-a': (row, ctx) => {
    const step = stepOf(row, 'calcium');
    if (!step) return [];
    const { he } = pronouns(ctx);
    return [{
      id: 'q:rule:elevated-lipoprotein-a',
      decisionChanging: { ask: 'Would coronary calcium change the decision to start a statin?', impact: 'Reclassifies coronary risk to guide lipid treatment' },
      ask: `Whether ${he} has calcium in the coronary arteries`,
      // The rule's goal, "Decide the statin by calcium score", and the profile's "The scan
      // decides whether she starts a statin". The step itself has no source of its own.
      decides: { text: `Whether ${he} starts a statin`, claim: 'definition', source: 'The Lp(a) rule\'s goal; PATIENT_PROFILES.md' },
      best: { text: 'Coronary artery calcium score', order: step.order, stepKey: step.key, source: step.source || 'PATIENT_PROFILES.md' },
      decidesKeys: [],
      waits: []
    }];
  },
  'iron-deficiency-without-anemia': (row, ctx) => {
    const step = stepOf(row, 'history');
    if (!step) return [];
    const { he } = pronouns(ctx);
    const woman = /^f|^w/i.test(String(ctx.patient?.sex ?? ''));
    return [{
      id: 'q:rule:iron-deficiency-without-anemia',
      decisionChanging: { ask: woman ? 'Is she postmenopausal, and has there been any bleeding?' : 'Has there been any bleeding?' },
      ask: woman ? `Whether ${he} is past menopause, and any bleeding` : 'Any bleeding',
      decides: { text: woman ? `Whether upper and lower endoscopy is done now${ctx.schedule?.some(s => s.id === 'bone' && s.postmenopausal && screeningDue(s, ctx.now ?? new Date())) ? ' and whether to order a bone density scan' : ''}` : 'Where the work-up looks first', claim: 'definition', source: 'BSG 2021' },
      best: { text: step.text, order: null, stepKey: step.key, atVisit: true, source: step.source },
      decidesKeys: [keyOf(row, 'endoscopy')],
      // "Upper and lower endoscopy if she is postmenopausal": the step waits on the answer.
      waits: woman ? [keyOf(row, 'endoscopy')] : []
    }];
  },
  'hypertension-above-goal': (row, ctx) => {
    const step = stepOf(row, 'home-readings');
    return [...medicineNames(row, ctx), ...(step ? [{ id: 'q:record:home-pressure', decisionChanging: { ask: 'Does average home blood pressure remain above goal?' }, ask: 'Whether home blood pressure remains above goal', decides: { text: 'Whether to intensify blood pressure treatment', claim: 'definition', source: step.source }, best: { text: step.text, order: null, stepKey: step.key, source: step.source }, decidesKeys: [keyOf(row, 'raise')], waits: [keyOf(row, 'raise')] }] : [])];
  },
  'ldl-above-goal-on-statin': (row, ctx) => medicineNames(row, ctx)
};
// The names and doses of the medicines the patient takes, when the intake has none: what to
// raise or add, and whether a blood pressure medicine is an ACE inhibitor or ARB at full dose
// (AHA/ACC 2025; KDIGO 2024; the profile: "Find out what he takes").
function medicineNames(row, ctx) {
  if (!unnamedMedicines(ctx).length) return [];
  const { he, his } = pronouns(ctx);
  return [{
    id: 'q:record:medicine-names',
    decisionChanging: { ask: `What ${he} takes, by name and dose`, impact: 'Unlocks safe ACE inhibitor or ARB start, statin intensification and blood pressure titration' },
    ask: `What ${he} takes, by name and dose`,
    decides: { text: 'Which medicine is raised or added', claim: 'definition', source: 'AHA/ACC 2025; KDIGO 2024' },
    // The records request is the step that answers it: KDIGO 2024 Practice Point 4.3.1 where
    // chronic kidney disease is on record (stage J2c), the profile otherwise.
    best: { text: `Names and doses from ${his} pharmacy`, order: { kind: 'Records request', message: `Names and doses of the medicines ${he} takes.` }, stepKey: 'rule:hypertension-above-goal:find', source: medicineReview(ctx).source || 'PATIENT_PROFILES.md' },
    decidesKeys: ['rule:hypertension-above-goal:raise', 'rule:chronic-kidney-disease:raas', 'rule:ldl-above-goal-on-statin:statin'],
    waits: ['rule:hypertension-above-goal:raise', 'rule:chronic-kidney-disease:raas', 'rule:ldl-above-goal-on-statin:statin']
  }];
}
// An intake question with no answer, before a new prescription (the profile: "Ask about
// allergies ... before prescribing").
function allergyQuestion(rows, ctx) {
  if (!ctx.intake) return [];
  const prescribingRows = rows.filter((row) => (row.steps ?? []).some((step) => step.order?.kind === 'Prescription' && step.state?.kind === 'button'));
  const prescribing = prescribingRows.flatMap((row) => row.steps.filter((step) => step.order?.kind === 'Prescription' && step.state?.kind === 'button'));
  if (!prescribing.length) return [];
  // As urgent as the most urgent row it holds a prescription back for.
  const tier = TIERS[Math.min(...prescribingRows.map((row) => TIERS.indexOf(row.tier)).filter((index) => index >= 0))] ?? 'option';
  const { his } = pronouns(ctx);
  return [{
    id: 'q:record:allergies',
    decisionChanging: { ask: `${capital(his)} medicine allergies`, impact: 'Required before starting any new prescription' },
    ask: `${capital(his)} medicine allergies`,
    detail: 'No answer at intake.',
    decides: { text: 'Needed before any new prescription', claim: 'definition', source: 'PATIENT_PROFILES.md' },
    best: { text: 'Ask at the visit', order: null, stepKey: null, atVisit: true, source: 'PATIENT_PROFILES.md' },
    decidesKeys: prescribing.map((step) => step.key),
    waits: prescribing.map((step) => step.key),
    tier
  }, ...(ctx.inventoryRecord?.history?.some((item) => item.label === 'Surgery' && item.text === 'Not on record') ? [{
    id: 'q:record:surgery',
    ask: `${capital(his)} surgery history`,
    detail: 'Not on record.',
    decides: { text: 'Complete the history before choosing treatment', claim: 'definition', source: 'PATIENT_PROFILES.md' },
    best: { text: 'Ask at the visit', order: null, stepKey: null, atVisit: true, source: 'PATIENT_PROFILES.md' },
    decidesKeys: [], waits: [], tier
  }] : [])].filter((question) => question.id !== 'q:record:allergies' || ctx.intake.allergiesAnswered === false);
}

// The one place Aleron proposes the in-practice way (Jason, Nov 21): by rule only "Now, as
// ideal" or "Later, waits on X"; for a question, the best answer itself. The one exception:
// when Aleron's order catalog cannot order the ideal at all, the catalog's item, with that
// fact as the reason. No rule pre-selects a substitute, Not doing, or a reason.
// An option carries no proposal (stage J2b, the integrator, Nov 21): it is hers to choose, and
// its practice reads `option` until she chooses Now, Later, Changed or Not doing.
export function proposeInPractice(item, { waitsOn = '' } = {}) {
  if (item.type === 'question') {
    if (item.catalogInstead && !item.best.order) {
      return { way: 'catalog', text: item.catalogInstead.text, order: item.catalogInstead.order, stepKey: item.catalogInstead.stepKey, reason: item.catalogInstead.reason, same: false, ...drafted('catalog', { citedSource: "Aleron's order catalog (ordering.js)" }) };
    }
    return { way: 'best', text: item.best.text, order: item.best.order, stepKey: item.best.stepKey, same: true, ...drafted('rule', { citedSource: item.best.source }) };
  }
  if (item.ideal?.strength === 'option') return { choice: 'option', timing: 'later', waitsOn: waitsOn || item.step?.waitsOn || item.step?.follows?.waitsOn || 'A decision with the patient at the visit', ...drafted('rule', { citedSource: item.ideal.source }) };
  const later = item.step?.later === true || Boolean(waitsOn);
  // `choice` is what is done in practice; `state` is the item's authorship (proposed).
  return { choice: later ? 'later' : 'now', waitsOn: later ? (waitsOn || item.step?.waitsOn || '') : '', ...drafted('rule', { citedSource: item.ideal.source }) };
}

// A reported symptom is a question, not a diagnosis or an inferred cause. This is
// Aleron's visit-history rule (Assessment & Plan round 1, Q4), not a guideline claim.
const SYMPTOM_QUESTION_SOURCE = 'Proposed by Aleron';
const symptomKey = (label) => String(label ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
export function unexplainedSymptomQuestions(symptoms, rows, questions = []) {
  const accounting = symptomAccounting(symptoms, [{ id: 'listed', rows }]);
  // Coverage must be declared, never guessed from a diagnosis or a draft's prose.
  const covered = new Set(questions.flatMap((question) => question.symptomLabels ?? []).map(symptomKey));
  const bySymptom = new Map();
  for (const symptom of accounting.items) {
    const key = symptomKey(symptom.label);
    if (!key || symptom.accountedBy || covered.has(key)) continue;
    const questionKey = symptomKey(symptom.originalLabel ?? symptom.label);
    const evidence = { label: symptom.label.trim(), duration: symptom.duration, pattern: symptom.pattern, source: symptom.source };
    if (bySymptom.has(questionKey)) {
      const reports = bySymptom.get(questionKey).reports;
      if (!reports.some((report) => JSON.stringify(report) === JSON.stringify(evidence))) reports.push(evidence);
      continue;
    }
    bySymptom.set(questionKey, {
      id: `q:symptom:${encodeURIComponent(questionKey)}`,
      ask: `What accompanies the reported ${lowerFirst(evidence.label)}?`,
      detail: 'Reported, not yet explained by a listed problem.',
      symptomLabels: [evidence.label],
      reports: [evidence],
      decides: { text: key === 'reduced exercise tolerance' ? 'Whether to evaluate exertional symptoms before prescribing training' : 'Whether further evaluation is needed before choosing treatment', claim: 'definition', source: SYMPTOM_QUESTION_SOURCE },
      best: { text: key === 'reduced exercise tolerance' ? `Ask about ${evidence.duration ? '' : 'onset, '}workload and any change in symptoms` : key==='fatigue' ? `Ask about ${evidence.duration ? '' : 'onset, '}daytime sleepiness, exertion and recovery with rest` : key==='concentration difficulty' ? `Ask ${evidence.duration ? 'when attention lapses' : 'about onset and when attention lapses'} and whether work or daily tasks are affected` : `Ask about ${evidence.duration ? '' : 'onset, '}triggers and associated symptoms`, order: null, stepKey: null, atVisit: true, source: SYMPTOM_QUESTION_SOURCE },
      decidesKeys: [], waits: [], tier: 'option', rowId: null,
      rule: 'unexplained-reported-symptom', order: bySymptom.size
    });
  }
  for (const question of bySymptom.values()) {
    if (question.reports.some(report => report.duration)) question.best.text = question.best.text.replace('onset, ', '');
  }
  return [...bySymptom.values()];
}

const QUESTION_TIER = (question, row) => TIERS.indexOf(question.tier ?? row?.tier ?? 'option');
export function openQuestions(rows, ctx) {
  const open = (rows ?? []).filter((row) => ['problem', 'possible'].includes(row.kind));
  const seen = new Set();
  const list = [];
  for (const row of open) {
    for (const question of UNKNOWNS[ruleIdOf(row)]?.(row, ctx) ?? []) {
      if (seen.has(question.id)) continue;
      seen.add(question.id);
      list.push({ ...question, rowId: row.id, rule: ruleIdOf(row), tier: question.tier ?? row.tier, order: rowOrder(row) });
    }
  }
  for (const question of allergyQuestion(open, ctx)) list.push({ ...question, rowId: null, rule: null, order: -1 });
  list.push(...unexplainedSymptomQuestions(ctx.symptoms, open, list));
  const keyed = new Map(open.flatMap((row) => (row.steps ?? []).map((step) => [step.key, step])));
  return list
    .map((question) => {
      const answeringKey = question.catalogInstead?.stepKey ?? question.best.stepKey;
      const step = answeringKey ? keyed.get(answeringKey) ?? null : null;
      const typed = { ...question, type: 'question' };
      return {
        ...typed,
        ask: question.ask,
        decides: { ...question.decides, ...drafted('rule', { citedSource: question.decides.source }) },
        best: { ...question.best, ...drafted('rule', { citedSource: question.best.source }) },
        // An alternative that orders something says where its order stands once placed (K1).
        alternatives: (question.alternatives ?? []).map((choice) => ({ ...choice, ...drafted(choice.basis === 'catalog' ? 'catalog' : 'rule', { citedSource: choice.source }), ...(choice.placed ? { orderState: stepState({ order: choice.order, placed: choice.placed }, ctx) } : {}) })),
        proposal: proposeInPractice(typed),
        stepState: step?.state ?? null,
        answeredByRecord: questionAnswered(question, step, ctx),
        ...drafted(question.rule ? 'rule' : 'record', { rule: question.rule, citedSource: question.decides.source })
      };
    })
    .sort((a, b) => QUESTION_TIER(a) - QUESTION_TIER(b) || b.decidesKeys.length - a.decidesKeys.length || a.order - b.order);
}
// Whether the record answers a question: its step is done, or the order placed for it has
// come back; the allergy question once the intake has an answer.
function questionAnswered(question, step, ctx) {
  if (question.id === 'q:record:allergies') return ctx.intake?.allergiesAnswered === true || (ctx.patientHistory ?? []).some((item) => item.kind === 'allergies' && (item.none || String(item.what ?? '').trim()));
  if (question.id === 'q:record:surgery') return (ctx.patientHistory ?? []).some((item) => item.kind === 'surgery' && (item.none || String(item.what ?? '').trim()));
  if (step?.done) return true;
  if (!step?.placed) return false;
  return (ctx.orders ?? []).some((order) => order && !order.cancelled && !order.standing && step.placed(order) && !orderFulfilment(order).open);
}

// ---- The Plan: every action the rules ask for ----

// Where the cited source names another way to do a step. Nothing else is an alternative.
const ALTERNATIVES = {
  // USPSTF 2021: behavioral counseling with any FDA-approved pharmacotherapy (nicotine
  // replacement, bupropion SR, varenicline). Neither is in the prescription list, so neither
  // opens an order.
  'tobacco-use:varenicline': [
    { id: 'nicotine-replacement', text: 'Nicotine replacement with counseling', basis: 'source', source: 'USPSTF 2021', order: null },
    { id: 'bupropion', text: 'bupropion SR with counseling', basis: 'source', source: 'USPSTF 2021', order: null }
  ]
};
const OPTION_WORDS = /^(Consider|Discuss|Check eligibility)\b/;
// Whether the guideline asks for, suggests or offers an action: the step's strength, from its
// source. Never promote an unsourced step. Absent an explicit suggestion in favor, keep the
// existing guard for open-ended offers. The problem's tier controls order, not strength.
export function strengthOf(step) {
  if (!step?.source) return 'option';
  if (step.strength === 'suggested') return 'suggested';
  if (OPTION_WORDS.test(String(step.text ?? ''))) return 'option';
  return step.strength === 'recommended' ? 'recommended' : 'option';
}

// A step that follows another step's start (the kidney recheck after an ACE inhibitor or ARB,
// KDIGO 2024 Practice Point 3.6.2), once her decision on the step it follows is known: an
// option while that step is one, or not done; asked for once she chooses it (Now, Later or a
// substitute) or a guideline asks for it, proposed Later until it starts and Now once its order
// is placed (stage J2c, the integrator, Nov 21). `leader` is the step it follows as the page
// shows it, with its practice.
export function followingAction(action, leader) {
  if (!action?.follows || !leader || !['now', 'later', 'changed'].includes(leader.practice?.choice)) return action;
  const started = leader.stepState?.kind === 'order';
  const ideal = { ...action.ideal, strength: 'recommended' };
  const waitsOn = action.waitsFor ? action.waitsOnIfLater : started ? '' : action.follows.waitsOn;
  return { ...action, ideal, proposal: proposeInPractice({ type: 'action', ideal, step: {} }, { waitsOn }) };
}

// What the record makes specific about an action, printed on its row with the ideal (stage
// J2b, the integrator, Nov 21). Each is one the patient profiles' "What a prevention physician
// should do" asks for and the record holds; every value is read from the record, never typed.
//   statin (LDLR)     "Ask what he takes, and count the red yeast rice when choosing the statin"
//                     (PATIENT_PROFILES.md); the supplement log and the intake name it
//   metformin         "counts the supplements when she reads his LDL-C and glucose" (the same,
//                     on his log); the log names berberine, taken before the glucose was drawn
//   pancreatic (BRCA2) "decide on pancreatic surveillance ... he also smokes"; the intake
//   potassium recheck "recheck potassium", triggered by its value; the laboratory result
const SPECIFIC = {
  'genetic-finding:statin': (row, ctx) => {
    if (row.id !== 'gene:LDLR') return null;
    const taken = takenFor(ctx, 'lipids');
    if (!taken) return null;
    const { he } = pronouns(ctx);
    return { text: `${capital(he)} takes ${takenWords(taken)}; it counts when choosing the statin.`, source: 'Supplement log and intake; PATIENT_PROFILES.md' };
  },
  'prediabetes:metformin': (row, ctx) => {
    const taken = takenFor(ctx, 'glucose');
    const a1c = ctx.lab('hba1c');
    const glucose = ctx.lab('fasting_glucose');
    if (!taken || ![a1c, glucose].filter(Boolean).length || ![a1c,glucose].filter(Boolean).every(lab=>startedAtCollection(taken.sinceMonth,isoDay(lab.at)))) return null;
    const { he, his } = pronouns(ctx);
    const results = listed([a1c && 'HbA1c', glucose && 'fasting glucose'].filter(Boolean));
    return { text: `${capital(he)} takes ${takenWords(taken)}; ${his} ${results} ${a1c && glucose ? 'were' : 'was'} drawn while ${he} took it.`, source: 'Supplement log; laboratory results' };
  },
  'genetic-finding:pancreatic': (row, ctx) => {
    const tobacco = ctx.intake?.tobacco;
    if (row.id !== 'gene:BRCA2' || tobacco?.status !== 'current') return null;
    const { he } = pronouns(ctx);
    const perDay = Number(tobacco.cigarettes_per_day);
    const years = Number(tobacco.years);
    if (!Number.isFinite(perDay)) return null;
    return { text: `${capital(he)} smokes, ${perDay} cigarettes a day${Number.isFinite(years) ? ` for ${years} years` : ''}.`, source: 'Intake' };
  },
  'chronic-kidney-disease:recheck': (row, ctx) => {
    const potassium = ctx.lab('potassium');
    const egfr = ctx.lab('egfr');
    if (!potassium) return null;
    return { text: `Potassium ${potassium.text}${egfr ? `, eGFR ${egfr.text}` : ''}, on ${dayInSentence(newest(potassium.at, egfr?.at))}.`, source: 'Laboratory results' };
  }
};

// `answered`: the ids of the questions she has answered in her words (planRecord.js). A step
// waits only on a question still open; one whose question is answered, by her or by the record,
// stops waiting and says which (`waitedFor`, stage K1).
export function planActions(rows, ctx, groups, questions, { answered = new Set() } = {}) {
  const open = (rows ?? []).filter((row) => ['problem', 'possible'].includes(row.kind));
  const groupOf = new Map((groups ?? []).flatMap((group) => group.rows.map((row) => [row.id, group.id])));
  const answering = new Set((questions ?? []).flatMap((question) => [question.best.stepKey, question.catalogInstead?.stepKey].filter(Boolean)));
  const waiting = new Map();
  const waited = new Map();
  // Reconcile existing therapy before selecting a change; then check every other prerequisite.
  const prerequisiteRank = q => q.id === 'q:record:medicine-names' ? 0 : q.best.atVisit ? 2 : 1;
  const prerequisites = [...(questions ?? [])].sort((a, b) => prerequisiteRank(a) - prerequisiteRank(b));
  for (const question of prerequisites) {
    const into = question.answeredByRecord || answered.has(question.id) ? waited : waiting;
    for (const key of question.waits ?? []) if (!into.has(key)) into.set(key, question);
  }
  const actions = [];
  for (const row of open) {
    for (const step of row.steps ?? []) {
      if (step.done) continue;
      // A diagnostic step still belongs in Ideal. Open questions remains its only
      // decision and execution surface; Plan reads that same choice, never a second one.
      const answersQuestion = answering.has(step.key)
        ? questions.find((item) => item.best.stepKey === step.key || item.catalogInstead?.stepKey === step.key)
        : null;
      const rule = ruleIdOf(row);
      const specific = SPECIFIC[`${rule}:${step.id}`]?.(row, ctx) ?? null;
      const ideal = { text: step.text, detail: step.detail ?? '', problem: row.name, rowId: row.id, groupId: groupOf.get(row.id) ?? null, strength: strengthOf(step), grade: step.grade ?? '', source: step.source ?? '', ...(specific ? { specific } : {}), ...drafted('rule', { rule, citedSource: step.source ?? '' }) };
      const alternatives = (ALTERNATIVES[`${rule}:${step.id}`] ?? []).map((choice) => ({ ...choice, ...drafted(choice.basis === 'catalog' ? 'catalog' : 'rule', { citedSource: choice.source }) }));
      const question = waiting.get(step.key);
      const personal = ['training', 'home-readings', 'counsel', 'vitamin-d3'].includes(step.id) || (step.id === 'lifestyle' && !step.order) || (row.id === 'gene:LDLR' && step.id === 'statin');
      const activity = step.id === 'training' ? ctx.reading?.('steps') : null;
      const patterns = step.id==='lifestyle' && rule==='prediabetes' && counselingPatterns(ctx.foodDiary);
      const recordReason = step.id === 'confirm-home' ? row.findings[0].text
        : step.id === 'counsel' ? `Ask whether quitting was tried and what helped; ${row.face?.text || row.findings[0].text} (intake).`
        : step.id === 'counseling' ? `Review the ${ctx.geneticResult.classification.toLowerCase()} ${ctx.geneticResult.gene} result.`
        : step.id === 'home-readings' ? row.findings[0].text
        : rule === 'iron-deficiency-without-anemia' && step.id === 'celiac' ? 'If the bleeding history does not explain the iron deficiency, discuss testing.'
        : rule === 'iron-deficiency-without-anemia' && step.id === 'iron' ? 'Discuss replacement if symptoms are attributed to iron deficiency.'
        : step.id === 'metformin' ? `Discuss if medication is preferred; ${lowerFirst(step.detail)}.`
        : step.id === 'lifestyle' && rule === 'hypertension-untreated' ? 'Start with less sodium (DASH diet).'
        : patterns ? `Address food diary patterns: ${patterns}.`
        : answersQuestion ? answersQuestion.decides.text
        : row.id === 'gene:BRCA2' && step.id === 'pancreatic' ? 'Ask the high-risk program about surveillance eligibility.'
        : row.id === 'gene:BRCA2' && step.id === 'prostate-mri' ? 'Discuss imaging with urology after referral.'
        : row.id === 'gene:BRCA2' && step.id === 'mammography' ? 'Discuss surveillance at the breast examination.'
        : specific ? specific.text
        : step.id === 'diary' ? step.detail
        : activity?.text ? `Try a short walk; latest activity: ${activity.text} a day.`
        : step.id === 'lifestyle' && rule === 'prediabetes' && ctx.foodDiary ? `Food diary, ${diaryDays(ctx.foodDiary)}${ctx.foodDiary.example ? `: ${ctx.foodDiary.example}` : '.'}`
        : rule === 'genetic-finding' && ['family', 'mammography'].includes(step.id) ? `${ctx.geneticResult.gene} variant: ${ctx.geneticResult.classification}.`
        : rule === 'genetic-finding' && step.id === 'breast-exam' ? 'Arrange an in-person examination for the BRCA2 variant.'
        : step.id === 'lipid-response' ? 'Check the response to the new statin; agree the collection date when prescribing.'
        : row.sub || row.face?.text || (row.findings ?? []).map((finding) => finding.text).filter(Boolean).join('; ') || `${row.name} is on the assessment.`;
      const item = { type: 'action', key: step.key, rowId: row.id, rule, step, ideal, alternatives, personal, recordReason, order: step.order ?? null, stepState: step.state ?? null, tier: row.tier, sortKey: rowOrder(row) };
      if (answersQuestion) {
        item.questionId = answersQuestion.id;
        ideal.text = answersQuestion.best.text;
      }
      // The step it follows, by key, and what it waits on while that has not started.
      if (step.follows) item.follows = { key: keyOf(row, step.follows.step), waitsOn: step.follows.waitsOn };
      item.visitPrerequisite = question?.best.atVisit ? question.ask : '';
      item.proposal = proposeInPractice(item, { waitsOn: question && (!item.visitPrerequisite || ideal.strength === 'option') ? question.ask : '' });
      // What it waits on if she chooses Later: the question it waits on, its rule's own wait, or
      // the start of the step it follows.
      item.waitsOnIfLater = question ? question.ask : step.waitsOn ?? step.follows?.waitsOn ?? '';
      if (question) item.waitsFor = question.id;
      item.needsQuestions = prerequisites.filter(q => q.waits?.includes(step.key) && !q.answeredByRecord && !answered.has(q.id)).map(q => q.id);
      if (waited.has(step.key)) {
        item.resolvedPrerequisites = prerequisites.filter((candidate) => candidate.waits?.includes(step.key) && (candidate.answeredByRecord || answered.has(candidate.id))).map(({ id, ask, answeredByRecord }) => ({ id, ask, byRecord: Boolean(answeredByRecord) }));
        item.waitedFor = item.resolvedPrerequisites[0];
      }
      actions.push(item);
    }
  }
  const groupIndex = new Map((groups ?? []).map((group, index) => [group.id, index]));
  return actions
    .map((action, index) => ({ ...action, index }))
    .sort((a, b) => (groupIndex.get(a.ideal.groupId) ?? 99) - (groupIndex.get(b.ideal.groupId) ?? 99) || a.sortKey - b.sortKey || a.index - b.index)
    .map(({ step: _step, index: _index, sortKey: _sortKey, ...action }) => action);
}

// ---- The Assessment's foot: every flagged result accounted for ----

// The keys a row's record cites, as Patient Data files them.
const CITE_KEYS = { 'home-bp-30d': 'blood_pressure', 'vital:office-blood-pressure': 'blood_pressure', 'vital:home-systolic-bp': 'systolic_bp' };
function evidenceKeys(row) {
  const keys = new Set();
  for (const item of row.cites ?? []) {
    const id = String(item.id ?? '');
    if (CITE_KEYS[id]) keys.add(CITE_KEYS[id]);
    const plain = /^(lab|wearable|judged|record|vital):([a-z0-9_]+)$/.exec(id);
    if (plain) keys.add(plain[2]);
  }
  // A genetic finding rests on its own gene's labs; any other row on the keys its rule reads.
  if (String(row.id).startsWith('gene:')) for (const key of GENE_LABS[row.id.slice(5)] ?? []) keys.add(key);
  else for (const key of RULES.find((item) => item.id === row.rule)?.keys ?? []) if (/^[a-z0-9_]+$/.test(key)) keys.add(key);
  return keys;
}
// The same result in other units, and values worked out from the same lipid panel
// (PATIENT_PROFILES.md, "A value worked out from others must equal what they give").
const SAME_RESULT = { hba1c_mmol_mol: ['hba1c', 'The same HbA1c, in IFCC units'], non_hdl_c: ['ldl_c', 'The same lipid panel as the LDL-C'], chol_hdl_ratio: ['ldl_c', 'The same lipid panel as the LDL-C'], total_cholesterol: ['ldl_c', 'The same lipid panel as the LDL-C'] };
// A flagged result no listed problem rests on, with the source's reason it is not one now.
const NOT_A_PROBLEM = {
  hscrp: { reason: 'A risk enhancer at 2 mg/L or more on more than one occasion; measured once.', source: 'ACC/AHA 2026 Table 13, as the cardiovascular model cites it (riskSpaceView.js)' }
};
const RULE_TITLES = { 'low-vitamin-d': 'Low vitamin D', 'short-broken-sleep': 'Short, broken sleep', 'elevated-lipoprotein-a': 'Elevated lipoprotein(a)', 'iron-deficiency-without-anemia': 'Iron deficiency without anemia', 'possible-subclinical-hypothyroidism': 'Possible subclinical hypothyroidism', 'prediabetes': 'Prediabetes', 'chronic-kidney-disease': 'Chronic kidney disease', 'low-cardiorespiratory-fitness': 'Low cardiorespiratory fitness', 'suspected-sleep-apnea': 'Suspected obstructive sleep apnea' };
const lowerFirst = (text) => String(text ?? '').replace(/^\p{Lu}(?=\p{Ll})/u, (letter) => letter.toLowerCase());

// Each flagged result in Patient Data, with what accounts for it: a problem it is evidence of,
// a link it shows, or the rule that reads it and is not met, with that rule's threshold and
// source. A result nothing accounts for is named with no reason; the foot's line "Every
// flagged result is accounted for above." prints only when there is none.
export function flaggedAccounting(flagged, groups, ctx) {
  const rows = (groups ?? []).flatMap((group) => group.rows.map((row) => ({ row, group })));
  const byKey = new Map();
  for (const { row, group } of rows) for (const key of evidenceKeys(row)) if (!byKey.has(key)) byKey.set(key, { row, group });
  const linkKeys = new Map();
  for (const group of groups ?? []) for (const key of group.link?.evidence ?? []) if (!linkKeys.has(key)) linkKeys.set(key, group);
  const { his } = pronouns(ctx);
  const accountFor = (item) => {
    const key = String(item.key ?? '').toLowerCase();
    const evidence = byKey.get(key);
    if (evidence) return { kind: 'problem', rowId: evidence.row.id, problem: evidence.row.name, groupId: evidence.group.id, ...drafted('rule', { rule: ruleIdOf(evidence.row) }) };
    // Flagged renal labs are supporting findings of an active CKD problem, not new diagnoses.
    if (item.kind === 'lab' && ((key === 'bun' && item.flag === 'High') || (key === 'urine_protein' && item.flag === 'Abnormal'))) {
      const ckd = rows.find(({ row }) => row.id === 'rule:chronic-kidney-disease');
      if (ckd) return { kind: 'problem', rowId: ckd.row.id, problem: ckd.row.name, groupId: ckd.group.id, via: 'Renal finding for review with CKD', ...drafted('rule', { rule: ruleIdOf(ckd.row) }) };
    }
    const same = SAME_RESULT[key];
    if (same && byKey.get(same[0])) {
      const { row, group } = byKey.get(same[0]);
      return { kind: 'problem', rowId: row.id, problem: row.name, groupId: group.id, via: same[1], ...drafted('record', { citedSource: 'PATIENT_PROFILES.md' }) };
    }
    const link = linkKeys.get(key);
    if (link) return { kind: 'link', groupId: link.id, words: link.link.words, ...drafted('rule', { rule: link.link.id, citedSource: link.link.source }) };
    // The line names the flag before the reason, so the reason does not say it again.
    if (/usual/i.test(String(item.flag ?? ''))) {
      return { kind: 'not-a-problem', reason: `Outside ${his} own usual range, inside the reference.`, claim: 'definition', ...drafted('rule', { citedSource: 'The chart\'s flags: Above and Below usual mark a change from the patient\'s own range (dashboardApp.js)' }) };
    }
    if (NOT_A_PROBLEM[key]) return { kind: 'not-a-problem', reason: NOT_A_PROBLEM[key].reason, claim: 'definition', ...drafted('rule', { citedSource: NOT_A_PROBLEM[key].source }) };
    const rule = RULES.find((candidate) => candidate.keys.includes(key) && RULE_TITLES[candidate.id]);
    if (rule) return { kind: 'not-a-problem', rule: rule.id, reason: `The rule for ${lowerFirst(RULE_TITLES[rule.id])} asks for ${lowerFirst(rule.threshold)} (${rule.source}).`, claim: 'definition', ...drafted('rule', { rule: rule.id, citedSource: rule.source }) };
    return null;
  };
  const items = [...(flagged?.labs ?? []), ...(flagged?.readings ?? [])].map((item) => ({ key: item.key, kind: item.kind, label: item.label, result: item.result, at: item.at, flag: item.flag, accountedBy: accountFor(item) }));
  const allAccounted = items.every((item) => item.accountedBy);
  return { items, allAccounted, line: allAccounted && items.length ? 'Every flagged result is accounted for above.' : '' };
}

// ---- The Assessment's foot, its second line: every reported symptom accounted for (J2b) ----

// What a rule declares a reported symptom to be evidence of, with its source. Nothing else
// claims a symptom: one no rule declares is named "Reported, not yet explained", with how long,
// and no cause is stated from a rule (a draft from Kara may offer one, marked as hers).
const TEST_REASONS = 'AASM 2017, as the home sleep apnea test lists its reasons (ordering.js)';
const REPORTED_AS = {
  // The reasons for the home sleep apnea test the rule already reads from the recording.
  'suspected-sleep-apnea': [
    { pattern: /apnea|breathing pause/i, as: 'Breathing pauses seen by someone else', source: TEST_REASONS },
    { pattern: /\bloud snor/i, as: 'Loud snoring', source: TEST_REASONS },
    { pattern: /gasp|chok/i, as: 'Gasping or choking at night', source: TEST_REASONS },
    { pattern: /sleepy|sleepiness/i, as: 'Sleepy during the day', source: TEST_REASONS },
    { pattern: /non-restorative|unrefresh/i, as: 'Unrefreshing sleep', source: TEST_REASONS }
  ],
  // The complaint the row is named for, which its sleep history at the visit confirms or not.
  'short-broken-sleep': [
    { pattern: /fragmented sleep|broken sleep|short sleep/i, as: 'Short, broken sleep', source: 'The complaint the row names; to confirm by a sleep history at the visit' }
  ]
};
const DURATION_UNSAID = /^(not (given|recorded)|unknown)?$/i;
export const SYMPTOM_STATUSES = Object.freeze(['Ongoing', 'Improving', 'Worsening', 'Resolved']);

export function reportedSymptomStatus(value) {
  const status = symptomKey(value);
  return status === 'active' ? 'Ongoing' : SYMPTOM_STATUSES.find((option) => option.toLowerCase() === status) ?? '';
}

export function symptomAccounting(symptoms, groups) {
  const rows = (groups ?? []).flatMap((group) => group.rows.map((row) => ({ row, group })));
  const items = (symptoms ?? []).filter((symptom) => symptom?.label).map((symptom) => {
    let accountedBy = null;
    for (const { row, group } of rows) {
      const found = (REPORTED_AS[ruleIdOf(row)] ?? []).find((item) => item.pattern.test(String(symptom.label)));
      if (!found) continue;
      accountedBy = { kind: 'problem', rowId: row.id, problem: row.name, groupId: group.id, as: found.as, claim: 'definition', ...drafted('rule', { rule: ruleIdOf(row), citedSource: found.source }) };
      break;
    }
    const duration = DURATION_UNSAID.test(String(symptom.duration ?? '').trim()) ? '' : String(symptom.duration).trim();
    return { ...symptom, label: String(symptom.label), duration, pattern: symptom.pattern ?? '', source: symptom.source ?? '', accountedBy };
  });
  const allAccounted = items.every((item) => item.accountedBy);
  return { items, allAccounted, line: allAccounted && items.length ? 'Every reported symptom is accounted for above.' : '' };
}

// The rules' whole reading of the page, before her decisions on its bands: the groups, the
// open questions, the actions, the flagged results and reported symptoms accounted for, and,
// for a member with no problem on record, the estimates the app grades above their lowest grade.
// `answered`: the ids of the questions she has answered in her words, so the steps that waited
// on them stop waiting (stage K1).
export function assessmentPlanRules(rows, ctx, flagged, { answered = [] } = {}) {
  if (!ctx?.hasResults) return { waiting: true, groups: [], questions: [], actions: [], accounting: { items: [], allAccounted: true, line: '' }, symptoms: { items: [], allAccounted: true, line: '' }, estimates: null };
  const groups = assessmentGroups(rows, ctx);
  const questions = openQuestions(rows, ctx);
  const actions = planActions(rows, ctx, groups, questions, { answered: new Set(answered) });
  return { waiting: false, groups, questions, actions, accounting: flaggedAccounting(flagged, groups, ctx), symptoms: symptomAccounting(ctx.symptoms, groups), estimates: groups.length ? null : memberEstimates(ctx), recheck: groups.length ? null : nextRecheck(ctx) };
}
