// Patient reports and other record evidence are shown separately from proposed problems.
import { esc } from './html.js?v=html-1';
import { shortDay } from './dates.js?v=dates-1';
import { diaryPatterns } from './foodDiary.js';
import { say } from './planView.js?v=amd-1';
import { assessmentHeading, flagWord, navLink } from './assessmentViewParts.js?v=plan-1';
import { SYMPTOM_STATUSES } from './problemRules.js?v=amd-2';

// Read-only evidence used at the point of decision on Assessment & Plan.
// Keep the original record, confirmation snapshots and Kara's citations intact.
export const clinicalWords = words => String(words ?? '').replace(/supplement log/gi,'reported supplements')
  .replace(/Reported in the member app/gi,'Patient report').replace(/Patient Data: Symptoms/gi,'Patient intake')
  .replace(/patient profile|the profile's To look into|^profile$/gi,'chart record')
  .replace(/(Total cholesterol \/ HDL-C) ratio/gi,'$1')
  .replace(/(\d(?:\.\d+)?)\s+(?:ratio|index)\b/gi,'$1');
export const sentenceCase = s => {
  const clean = clinicalWords(s);
  return /^hs-/i.test(clean) ? clean : clean.replace(/^\p{Ll}/u, c => c.toUpperCase());
};

export function recordSignal(ctx, flagged = {}) {
  return {patient:ctx.patient ?? null, labs:ctx.inventoryRecord?.labs ?? [], readings:Object.fromEntries(['bmi','overnight_odi','overnight_spo2_nadir','steps','blood_pressure','active_minutes','sleep_efficiency'].map(k=>[k,ctx.reading?.(k)])),
    variant:ctx.geneticResult, negativeLpa:ctx.genetic?.lpaNotTested, family:ctx.intake?.family ?? [], intakeAt:ctx.intake?.completedAt,
    flagged:[...(flagged.labs ?? []), ...(flagged.readings ?? [])]};
}
// Preserve the original lab metadata behind the compact renal findings.
export function renalFindings(problem, flags = [], signal = {}) {
  if (problem.rowId !== 'rule:chronic-kidney-disease') return [];
  const labels = { bun: 'BUN', urine_protein: 'Urine protein' };
  return flags.filter(f=>f.kind === 'lab' && labels[f.key] && f.accountedBy?.rowId === problem.rowId).map(f=>{
    const lab = signal.labs?.find(l=>l.key===f.key);
    return {key:`lab:${f.key}`, label:labels[f.key], result:f.result, flag:f.flag,
      source:lab?.source, reference:lab?.reference, at:f.at || lab?.at};
  });
}
// Each appended finding has its own destination. A secondary analyte never opens the primary lab.
export function supportingFace(problem, inv = {}, signal = {}, actions = [], problemIds = new Set(), flags = []) {
  const id=problem.rowId, extra=[];
  const add=(label,value,key,view) => {const text=`${label} ${clinicalWords(value)}`; if(value && !problem.face?.text?.toLowerCase().includes(text.toLowerCase())) extra.push({text,key,view});};
  const lab=(key,label)=>add(label,signal.labs?.find(l=>l.key===key)?.text,`lab:${key}`);
  const reading=(key,label)=>add(label,signal.readings?.[key]?.text,`reading:${key}`);
  if(id?.startsWith('gene:') && signal.variant?.gene===id.slice(5) && /^(?:likely )?pathogenic$/i.test(signal.variant.classification)) add(signal.variant.gene,signal.variant.protein_variant,`genetic:${id.slice(5).toLowerCase()}`);
  if(id==='rule:chronic-kidney-disease') {
    lab('uacr','UACR'); lab('potassium','potassium');
    extra.push(...renalFindings(problem, flags, signal));
  }
  if(id==='rule:hypertension-above-goal') {
    const names=[...new Set((inv.medicines ?? []).filter(m=>m.kind==='blood_pressure_medication' && !/inactive|discontinued/i.test(m.status ?? '')).map(m=>!m.name || /^blood pressure medicine$/i.test(m.name) ? 'unnamed blood pressure medicine' : m.name))];
    if(names.length) extra.push({text:`on ${names.join(' and ')}`,view:'medications-allergies'});
  }
  if (['gene:LDLR','rule:ldl-above-goal-on-statin','rule:elevated-lipoprotein-a'].includes(id)) {
    lab('apob','ApoB');
    if (id === 'rule:elevated-lipoprotein-a') lab('ldl_c','LDL-C');
    for (const [key,label] of [['hscrp','hs-CRP'],['triglycerides','triglycerides'],['hdl_c','HDL-C'],['non_hdl_c','non-HDL']]) {
      if (signal.labs?.some(l => l.key===key && l.flag) || signal.flagged?.some(f=>f.key===key)) lab(key,label);
    }
  }
  if (['rule:hypertension-untreated','rule:hypertension-above-goal'].includes(id)) {
    const office = signal.readings?.blood_pressure;
    if (office?.setting === 'office' && office.text) extra.push({text:`Office BP ${office.text}${/joining|intake/i.test(office.provenance || '') ? ' at intake' : ''}`,view:'wearables'});
  }
  if(id==='rule:prediabetes') {
    if(!problemIds.has('rule:central-adiposity')) reading('bmi','BMI');
    lab('fasting_glucose','fasting glucose'); lab('homa_ir','HOMA-IR'); lab('fasting_insulin','fasting insulin');
  }
  // Additional flagged or contextual measurements survive subtraction at their decision point.
  const evidence = list(inv.findings);
  const carry = (key,label) => {const f=evidence.find(f=>f.key===key);if(f) extra.push({text:clinicalWords(f.text).replace(/^Total cholesterol \/ HDL-C ratio/i,'Total cholesterol / HDL-C'),key});};
  if (['gene:LDLR','rule:ldl-above-goal-on-statin','rule:elevated-lipoprotein-a'].includes(id)) for (const k of ['lab:total_cholesterol','lab:chol_hdl_ratio']) carry(k);
  if (id==='rule:low-cardiorespiratory-fitness') carry('reading:active_minutes');
  if (id==='rule:short-broken-sleep' && evidence.some(f=>f.rowId===id && /^Sleep efficiency /i.test(f.text))) reading('sleep_efficiency','sleep efficiency');
  if(id==='rule:iron-deficiency-without-anemia') lab('hemoglobin','hemoglobin');
  if(['rule:suspected-sleep-apnea','rule:short-broken-sleep'].includes(id)){reading('overnight_spo2_nadir','overnight SpO₂ minimum');reading('overnight_odi','desaturation index');}
  return extra;
}
export function familyLimit(words, entries) {
  if(!/family history|in the family/i.test(words) || /in the family is not on record/i.test(words)) return words;
  const match=/osteoporosis/i.test(words) ? /osteoporosis/i : /Lp\(a\)|cardiovascular|coronary/i.test(words) ? /cardiovascular|coronary/i : null;
  const lower = s => s.replace(/^\p{Lu}/u, c => c.toLowerCase());
  const facts=(entries ?? []).filter(e=>e.condition && (!match || match.test(e.condition))).filter(e=>e.relation || !words.toLowerCase().includes(e.condition.toLowerCase())).map(e=>[lower(e.condition),e.relation && lower(e.relation), e.onset_age != null && `onset ${e.onset_age} years`].filter(Boolean).join(', '));
  return facts.length ? words.replace(/family history|in the family/i,m=>`${m} (${facts.join('; ')})`) : words;
}
// Only a directly cited, unflagged laboratory result outside the Problems findings can
// ground a band-level draft. Do not classify an absent result or a problem as normal.
export function baselineDraftLab(draft, signal, problems) {
  if (draft.host || draft.state === 'dismissed') return null;
  return signal?.labs?.find(lab => lab.label && lab.text && !lab.flag &&
    !signal.flagged?.some(f => f.kind === 'lab' && f.key === lab.key) &&
    draft.sources?.some(source => source.toLowerCase().startsWith(`${lab.label.toLowerCase()} `) && /^(?:(?:is |was )?(?:inside|within|in) (?:the (?:reference |lab(?:'s)? )?)?range\b|normal baseline\b)/i.test(source.slice(lab.label.length).trim())) &&
    !problems.some(p => p.findingLink?.key === `lab:${lab.key}` || p.face?.text?.toLowerCase().includes(`${lab.label} ${lab.text}`.toLowerCase()))) ?? null;
}
export function draftCitations(draft, signal = {}, now = new Date()) {
  const sources = draft.sources ?? [], labs=signal.labs ?? [];
  const aliases={tsh:/\b(?:tsh|thyroid)\b/i,testosterone_total:/\btestosterone\b/i,ferritin:/\b(?:ferritin|iron stores)\b/i,vitamin_b12:/\bb12\b/i,psa:/\bpsa\b/i};
  const dated = (words, at) => `${words}, ${at ? shortDay(at, {now}) : 'date not on record'}`;
  const result=[];
  for(const source of sources){
    const [claim]=source.split(' (');
    if (/in range|inside .*range|not flagged|normal/i.test(claim)) for(const l of labs) {
      if(!l.flag && (aliases[l.key]?.test(claim) || claim.toLowerCase().includes(l.label.toLowerCase()))) result.push(dated(`${l.label} ${clinicalWords(l.text)}`, l.at));
    }
    const origin = clinicalWords(source.match(/\(([^()]+)\)$/)?.[1] ?? (/intake/i.test(source) ? 'intake' : source));
    result.push(/intake|recording/i.test(origin) ? 'Intake' : /lab/i.test(origin) ? 'Labs' : /wearable/i.test(origin) ? (/overnight oxygen|oximetry|desaturation|SpO₂/i.test(draft.drafted || draft.text || source) ? 'Overnight oximetry' : 'Activity and sleep record') : /chart record/i.test(origin) ? 'Chart' : sentenceCase(origin));
  }
  if (/overnight oxygen/i.test(draft.drafted || draft.text || '') && result.includes('Overnight oximetry')) {
    const min=signal.readings?.overnight_spo2_nadir, odi=signal.readings?.overnight_odi;
    if (min?.text) { for (let i=result.length-1; i>=0; i--) if (result[i]==='Overnight oximetry') result.splice(i,1); }
    if (min?.text) result.push(dated(`Overnight SpO₂ min ${min.text}`, min.at));
    if (odi?.text) result.push(dated(`desaturation ${odi.text.replace(/(?<=\d)\s*\/hr$/, ' events/hr')}`, odi.at));
  }
  return [...new Set(result)].join(' · ');
}

const list = (value) => Array.isArray(value) ? value : [];
const normalized = (value) => String(value ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
const unique = (items, key) => [...new Map(items.map((item) => [key(item), item])).values()];

// Match a measurement, not a bare number: distinct analytes or units are not duplicates.
export const measurementWords = value => normalized(value)
  .replace(/hemoglobin a1c/g, 'hba1c').replace(/apolipoprotein b/g, 'apob')
  .replace(/thyroid-stimulating hormone/g, 'tsh').replace(/vitamin d, 25-hydroxy/g, 'vitamin d')
  .replace(/oxygen desaturation index/g, 'desaturation index').replace(/sleep duration/g, 'sleep')
  .replace(/systolic blood pressure|home systolic/g, 'systolic');


export function supportingInventory(ctx, rows, later = '', groups = [], drafts = '', flags = []) {
  const record = ctx.inventoryRecord ?? {};
  const faces = new Set(rows.map((row) => normalized(row.face?.text)));
  const candidates = [
    ...rows.flatMap((row) => list(row.findings).map((item) => ({ ...item, rowId: row.id }))),
    ...groups.flatMap((group) => list(group.link?.findings).map((item) => ({ ...item, key: ctx.lab?.(item.key) ? `lab:${item.key}` : ctx.reading?.(item.key) ? `reading:${item.key}` : null })))
  ];
  const findings = unique(candidates.filter((item) => !faces.has(normalized(item.text))), (item) => normalized(item.text));
  // Include measured findings used by later bands even when inside the laboratory range.
  // Matching chooses what to show, never assigns a diagnosis or a causal relationship.
  const mentioned = normalized(later);
  const draftTerms = { tsh: /\bthyroid\b/i, testosterone_total: /\btestosterone\b/i, ferritin: /\biron stores\b/i, vitamin_b12: /\bB12\b/i };
  const labs = list(record.labs).filter((item) => item.key === 'psa' || mentioned.includes(normalized(`${item.label} ${item.text}`)) || draftTerms[item.key]?.test(drafts));
  for (const finding of findings) {
    const measured = list(record.labs).find((item) => normalized(finding.text) === normalized(`${item.label} ${Number.parseFloat(item.text)}`));
    if (measured) { finding.text = `${measured.label} ${measured.text}`; finding.key = `lab:${measured.key}`; }
  }
  const shown = normalized([...rows.map((row) => row.face?.text), ...findings.map((item) => item.text)].join(' '));
  for (const item of labs) {
    const words = `${item.label} ${item.text}`;
    if (!shown.includes(normalized(words))) findings.push({ text: words, at: item.at, key: `lab:${item.key}` });
  }
  const steps = ctx.reading?.('steps');
  if (/overnight oxygen/i.test(drafts)) for (const [key, label] of [['overnight_spo2_nadir', 'Overnight SpO₂ minimum'], ['overnight_odi', 'Desaturation index']]) {
    const reading = ctx.reading?.(key);
    if (reading?.text && !shown.includes(normalized(`${label} ${reading.text}`))) findings.push({ text: `${label} ${reading.text}`, at: reading.at, key: `reading:${key}` });
  }
  if (steps?.text && !shown.includes(normalized(steps.text))) findings.push({ text: `Current activity: ${steps.text}`, at: steps.at, key: 'reading:steps' });
  if (ctx.foodDiary?.days?.length) findings.push({ text: `Food diary, ${shortDay(ctx.foodDiary.from)} to ${shortDay(ctx.foodDiary.to)}: ${diaryPatterns(ctx.foodDiary)}.` });
  if (ctx.genetic?.lpaNotTested) findings.push({ text: `${ctx.genetic.sentences[0]} The panel did not test LPA.`, view: 'genetics', at: ctx.geneticResult?.report_date });
  // An evidence key in an internal rule is not visible evidence. Keep the actual
  // result if the row shows only a different measure or unit from the same panel.
  for (const item of flags) {
    if (!item.accountedBy || (item.accountedBy.kind === 'not-a-problem' && item.key !== 'hscrp')) continue;
    const text = `${item.label} ${item.result}`;
    if (!shown.includes(normalized(text)) && !findings.some(f => normalized(f.text).includes(normalized(text)))) {
      const at = item.kind === 'lab' ? ctx.lab?.(item.key)?.at : item.at;
      findings.push({ text, at, key: `${item.kind === 'lab' ? 'lab' : 'reading'}:${item.key}` });
    }
  }
  // A composite result from the same date can already display the full component.
  const distinct = findings.filter((item) => !findings.some((other) => other !== item && other.at === item.at && other.text.length > item.text.length && other.text.split(', ').some((part) => normalized(part) === normalized(item.text))));
  const visible = rows.map(row => measurementWords(row.face?.text));
  const remaining = distinct.flatMap(item => {
    const parts = item.text.split(/, (?=[A-Z][^,]*? \d)/).filter(part => {
      const value = measurementWords(part);
      return !visible.some(shown => shown.includes(value));
    });
    if (!parts.length) return [];
    const text = parts.join(', ');
    visible.push(measurementWords(text));
    const lab = list(record.labs).find(lab => measurementWords(`${lab.label} ${lab.text}`) === measurementWords(text));
    const result = { ...item, text, key: lab ? `lab:${lab.key}` : item.key };
    // Use the recorded value's boundary, not a digit in a test name. This display
    // hint must not enter Kara's JSON or the persisted confirmation comparison.
    if (lab && text.endsWith(` ${lab.text}`)) Object.defineProperty(result, 'recordValue', { value: lab.text });
    return [result];
  });
  return { medicines: list(record.medicines), medicineEmpty: record.medicineEmpty || 'Medicines not on record.', supplements: list(record.supplements ?? ctx.supplements), supplementEmpty: record.supplementEmpty || 'Supplements not on record.', history: list(record.history), findings: remaining };
}

const button = (attrs, text) => navLink(attrs, say(text));
const month = (value, now) => /^\d{4}-\d{2}$/.test(String(value))
  ? new Date(`${value}-15T12:00:00`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  : /^\d{4}-\d{2}-\d{2}/.test(String(value)) ? shortDay(value, { now, withYear: true }) : value;

// Legacy rule faces are prose, not structured results. Recognize complete value/unit
// runs only. Dates, G3b A2, free T4, BRCA2, HGVS alleles and a 30-day window are not
// the patient's result. A new unit from a structured source needs no grammar change.
const quantity = String.raw`[+\-−]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?:/\d+(?:\.\d+)?)?`;
const unit = String.raw`(?:mL/min/1\.73\s?m[²2]|mL/kg/min|kg/m[²2]|(?:[µμumnpdk]?g|[µμumnpk]?mol|[µμumk]?IU|U|mEq|mL)/(?:dL|mL|L|g|mol)|(?:events|breaths|steps|min|h)/(?:hr|day|week|min|night)|cigarettes/day|mmHg|bpm|pack-years?|steps|cigarettes|ratio|index|cm|mm|kg|mg|mcg|µg|mL|ms|h|min|of height)`;
const measurement = new RegExp(String.raw`(?<![\p{L}\p{N}_.])(?:(?<=\b(?:HOMA-IR|[Ww]aist-to-height(?: ratio)?|Total cholesterol \/ HDL-C(?: ratio)?)\s)${quantity}(?![\d.])|${quantity}\s*%|${quantity}\s+${unit}(?![\p{L}\p{N}/])|\d+(?:st|nd|rd|th)\s+percentile\b)`, 'gu');
const textNode = words => String(words ?? '').replace(/[&<>]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;' })[c]);
export const valueHTML = words => `<span class="ap-value amd-value">${textNode(words)}</span>`;

// Do not normalize, round, re-case or insert whitespace: stripping our markup recovers
// the input, including all punctuation and the qualifiers outside the measured runs.
export function measuredHTML(words) {
  const text = String(words ?? '');
  let start = 0, html = '';
  for (const m of text.matchAll(measurement)) {
    html += textNode(text.slice(start, m.index)) + valueHTML(m[0]);
    start = m.index + m[0].length;
  }
  return html + textNode(text.slice(start));
}

const flagHTML = flag => ['Critical high', 'Critical low'].includes(flag)
  ? `<span class="pw-flag is-critical">${esc(flag)}</span>` : flagWord(flag);

function symptomReviewHTML(item) {
  const id = esc(item.id), label = esc(item.label);
  const accept = item.accepted
    ? '<span class="ap-clinical-status">Accepted</span>'
    : `<button type="button" class="ap-link ap-act-primary" data-ap-symptom-action="accept" data-ap-symptom-id="${id}" aria-label="Accept ${label}">Accept</button>`;
  return `<div class="ap-inline-actions" role="group" aria-label="Actions for ${label}">${accept}<button type="button" class="ap-link" data-ap-symptom-review="${id}" data-ap-symptom-action="edit" data-ap-symptom-id="${id}" aria-label="Edit ${label}">Edit</button><button type="button" class="ap-link" data-ap-symptom-action="remove" data-ap-symptom-id="${id}" aria-label="Remove ${label}">Remove</button></div>`;
}

function symptomFormHTML(item, form, problems, colspan = 3) {
  const draft = form.draft;
  const input = (name, label, limit) => `<label class="rx-field"><span>${label}</span><input name="${name}" maxlength="${limit}" value="${esc(draft[name] ?? item[name] ?? '')}"${name === 'label' ? ' required' : ''}></label>`;
  const option = (value, label, chosen) => `<option value="${esc(value)}"${value === chosen ? ' selected' : ''}>${esc(label)}</option>`;
  let fields;
  if (form.action === 'edit') {
    const chosenStatus = draft.status ?? item.status ?? '';
    const chosenProblem = draft.problemId ?? item.accountedBy?.rowId ?? '';
    fields = `<div class="history-fields">${input('label', 'Symptom', 120)}${input('duration', 'Duration', 120)}${input('pattern', 'Pattern', 240)}<label class="rx-field"><span>Status</span><span class="amd-select-wrap"><select class="amd-select" name="status">${option('', 'Not recorded', chosenStatus)}${SYMPTOM_STATUSES.map((status) => option(status, status, chosenStatus)).join('')}</select></span></label>${problems.length ? `<label class="rx-field"><span>Linked problem</span><span class="amd-select-wrap"><select class="amd-select" name="problemId">${option('', 'No linked problem', chosenProblem)}${problems.map((problem) => option(problem.rowId, problem.name.text, chosenProblem)).join('')}</select></span></label>` : ''}</div>`;
  } else if (form.action === 'status') {
    const chosen = draft.status ?? item.status ?? '';
    fields = `<label class="rx-field"><span>Status</span><span class="amd-select-wrap"><select class="amd-select" name="status">${option('', 'Not recorded', chosen)}${SYMPTOM_STATUSES.map((status) => option(status, status, chosen)).join('')}</select></span></label>`;
  } else if (form.action === 'link') {
    const chosen = draft.problemId ?? item.accountedBy?.rowId ?? '';
    fields = `<label class="rx-field"><span>Linked problem</span><span class="amd-select-wrap"><select class="amd-select" name="problemId">${option('', 'No linked problem', chosen)}${problems.map((problem) => option(problem.rowId, problem.name.text, chosen)).join('')}</select></span></label>`;
  } else {
    fields = '<p class="plan-why">Remove this symptom from Assessment &amp; Plan? The original report stays in Symptomatology.</p>';
  }
  const error = form.problem ? `<p class="error-line" role="alert">${esc(form.problem)}</p>` : '';
  return `<tr class="ap-open-row"><td colspan="${colspan}"><form class="rx-form history-form ap-form" data-ap-symptom-form aria-label="Review ${esc(item.label)}">${fields}${error}<div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-ap-form-cancel data-ap-symptom-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary">${form.action === 'remove' ? 'Remove' : 'Save'}</button></div></form></td></tr>`;
}

function symptomRowsData(page) {
  const problems = list(page?.assessment?.groups).flatMap((group) => group.problems);
  const present = new Set(problems.map((problem) => normalized(problem.name.text)));
  const all = list(page?.assessment?.symptoms?.items);
  const removed = list(page?.assessment?.symptoms?.removed);
  const symptoms = all.filter((item) => !present.has(normalized(item.label)) && !(item.accountedBy?.rowId === 'rule:short-broken-sleep' && normalized(item.label) === 'fragmented sleep' && present.has(normalized(item.accountedBy.problem))));
  return { problems, all, removed, symptoms };
}

export function symptomsSubbandHTML(page, form = null) {
  if (!page?.assessment) return '';
  const { problems, all, removed, symptoms } = symptomRowsData(page);
  if (all.length && !symptoms.length && !removed.length) return '';
  const rows = symptoms.map(item => {
    const recorded = [item.duration && say(sentenceCase(item.duration)), item.pattern && say(item.pattern)].filter(Boolean).join(' · ');
    const reportLink = (words) => navLink(`data-ap-symptom="${esc(item.id)}" aria-label="View original report for ${esc(item.label)}"`, words);
    const statusBit = item.status ? ` · <span class="ap-clinical-status">${esc(item.status)}</span>` : '';
    const detail = [!item.duration && missing('Duration not on record'), recorded ? reportLink(recorded) : reportLink('View report')].filter(Boolean).join(' · ') + statusBit;
    const source = item.source ? ` · <span class="ap-source ui-small">${say(sentenceCase(item.source))}</span>` : '';
    const evidence = item.accountedBy?.problem ? `<span class="ap-line">${say(`Supports ${item.accountedBy.problem}`)}</span>` : item.reason ? `<span class="ap-line">${say(item.reason)}</span>` : '';
    const editor = form?.kind === 'symptom' && form.id === item.id ? symptomFormHTML(item, form, problems, 3) : '';
    return `<tr class="ap-row" data-ap-symptom-row><td class="ap-name-cell"><div class="ap-row-name"><span class="ap-empty-slot" aria-hidden="true"></span><span class="plan-name">${say(item.label)}</span></div></td><td>${detail}${source}${evidence}</td><td class="ap-act">${symptomReviewHTML(item)}</td></tr>${editor}`;
  }).join('');
  const archive = removed.length
    ? `<details class="ap-foot ap-symptom-archive"${form?.kind === 'symptom' && form.showRemoved ? ' open' : ''}><summary class="ap-link">Removed symptoms</summary><ul class="ap-list">${removed.map((item) => `<li>${navLink(`data-ap-symptom="${esc(item.id)}"`, say(item.originalLabel))} <button type="button" class="ap-link" data-ap-symptom-restore="${esc(item.id)}" aria-label="Restore ${esc(item.label)}">Restore</button></li>`).join('')}</ul>${form?.showRemoved && form.problem ? `<p class="error-line" role="alert">${esc(form.problem)}</p>` : ''}</details>`
    : '';
  const body = rows
    ? `<div class="patient-lab-table-scroll"><table class="patient-lab-table ap-table ap-symptoms"><colgroup><col class="ap-col-problem"><col><col class="ap-col-act"></colgroup><thead class="pw-visually-hidden"><tr><th scope="col">Symptom</th><th scope="col">Reported details</th><th scope="col">Actions</th></tr></thead><tbody>${rows}</tbody></table></div>`
    : `<div class="ap-none"><p class="ap-missing">${removed.length ? 'No symptoms in the assessment.' : 'No symptoms reported.'}</p></div>`;
  return `<div class="ap-symptoms-subband" data-ap-band="symptoms"><div class="ap-subband-head">Reported symptoms</div>${body}${archive}</div>`;
}

export function symptomsHTML(page, form = null) {
  if (!page?.assessment) return '';
  const inner = symptomsSubbandHTML(page, form);
  if (!inner) return '';
  const heading = assessmentHeading('Reported symptoms', '').head;
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table ap-band" aria-label="Reported symptoms">${heading}${inner.replace('<div class="ap-subband-head">Reported symptoms</div>', '')}</section>`;
}

const missing = words => `<span class="ap-missing">${say(words)}</span>`;
const active = items => list(items).filter(i=>i.active !== false && !/inactive|discontinued|stopped/i.test(i.status || ''));
export const supplementFace = words => clinicalWords(words).replace(/ (\(reported supplements\))/gi, '');

function treatment(item, now) {
  const unnamed = (item.kind === 'statin' && /^statin$/i.test(item.name)) || (item.kind === 'blood_pressure_medication' && /^blood pressure medicine$/i.test(item.name));
  const name = unnamed ? `unnamed ${item.name.toLowerCase()}` : item.name || item.label || 'Name not on record';
  const schedule = item.schedule?.replace(/^Once a day(?: with dinner)?$/i, 'daily').replace(/^Twice a day(?:, with lunch and dinner)?$/i, 'twice daily');
  const date = item.since && month(item.since, now).replace(/^[A-Za-z]+/, m=>m.slice(0,3));
  return [name, item.detail || item.dose, schedule, date && `(${date})`].filter(Boolean).join(' ');
}
export function clinicalContextHTML(page, now) {
  if (!page?.assessment) return '';
  const inv = page.assessment.inventory ?? {}, history = list(inv.history);
  const field = (label, value, view, absent=false) => `<span class="ap-context-fact"><span class="ui-small">${esc(label)}:</span> ${navLink(`data-patient-data-view="${esc(view)}"`, esc(value), `ap-link${absent ? ' ap-missing' : ''}`)}</span>`;
  const raw = history.find(h=>h.label==='Allergies')?.text || 'Not on record';
  const allergy = /not answered|no answer at intake/i.test(raw) ? 'No answer at intake' : /^(?:no known allergies|none known)/i.test(raw) ? 'None known' : raw.replace(/, reported at intake.*$/i, '');
  const labels = [field('Allergies', allergy, 'medications-allergies', ['None known','No answer at intake','Not on record'].includes(allergy))];
  const treatments = [...active(inv.medicines), ...active(inv.supplements)].map(i=>treatment(i,now));
  const none = /^No medicines, reported at intake/i.test(inv.medicineEmpty) && /^No supplements, reported at intake/i.test(inv.supplementEmpty);
  const summary = treatments.join(treatments.every(t=>t.startsWith('unnamed ')) ? ', ' : '; ');
  labels.push(field('Active treatments', summary ? sentenceCase(summary) : none ? 'None reported' : 'Not on record', 'medications-allergies', !summary));
  const family = list(inv.signal?.family).filter(f=>f.condition).map(f=>[f.condition, f.relation && `(${f.relation.toLowerCase()})`, f.onset_age != null && `onset ${f.onset_age} years`].filter(Boolean).join(' '));
  if (family.length) labels.push(field('Family history', family.join('; '), 'history'));
  if (page.questions?.some(q=>q.id==='q:record:surgery') && history.some(h=>h.label==='Surgery' && /^not on record/i.test(h.text))) labels.push(field('Surgery','Not on record','history',true));
  return `<div class="ap-clinical-context" role="group" aria-label="Clinical context">${labels.join(' ')}</div>`;
}
const recordBox = (id,title,qualifier,columns,rows) => rows.length ? `<section class="instrument-panel patient-data-panel patient-data-panel-table ap-band ap-record" aria-label="${esc(title)}" data-ap-inventory="${id}"${id==='findings' ? ' data-ap-record' : ''}>${assessmentHeading(title,qualifier).head}<div class="patient-lab-table-scroll"><table class="patient-lab-table ap-table"><thead><tr>${columns.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div></section>` : '';
// Use the same short date whether the record supplied it separately or in its source label.
function sourceCell(source, date, now) {
  const match = /^(.*?)(?:, | · )([A-Za-z]+ \d{1,2}, \d{4})$/.exec(source ?? '');
  const label = sentenceCase(match ? match[1] : source).replace(/^Member report$/i, 'Patient report').replace(/^Chart record$/i, 'Chart');
  const day = shortDay(date || match?.[2], {now});
  return `<td class="text-secondary">${say([label, day].filter(Boolean).join(' · '))}</td>`;
}
export function flaggedTable(assessment, now) {
  const signal=assessment.inventory?.signal ?? {};
  const data=list(assessment.accounting?.items).filter(i=>!i.accountedBy).map(item=>{
    const src=signal.flagged?.find(f=>f.key===item.key && f.kind===item.kind), lab=item.kind==='lab' && signal.labs?.find(l=>l.key===item.key);
    const at=item.at || lab?.at || signal.readings?.[item.key]?.at;
    // A plan on file's result carries its own source and reference, as the chart's table prints them.
    return {item,date:at ? shortDay(at,{now}) : src?.date,source:item.source || lab?.source || src?.source,ref:item.reference || lab?.reference || src?.reference?.replace(/&lt;/g,'<').replace(/&gt;/g,'>')};
  });
  const dates=new Set(data.map(d=>d.date)), mixed=dates.size>1;
  // Where a plan on file says why a flagged result is not a problem, its reason is under the name.
  const rows=data.map(({item,date,source,ref})=>`<tr class="ap-row"><td>${button(`data-ap-flag="${esc(item.key)}" data-ap-flag-kind="${esc(item.kind)}"`,sentenceCase(item.label))}${item.reason ? `<span class="ap-line">${say(item.reason)}</span>` : ''}</td><td>${valueHTML(clinicalWords(item.result))}</td><td>${flagHTML(item.flag)}</td><td class="ui-text text-secondary">${ref ? say(ref).replace(/(?<=\d)\s*-\s*(?=\d)/g,'–') : missing('Not on record')}</td>${sourceCell(source || 'Not on record', null, now)}${mixed ? `<td>${date ? say(date) : missing('Not on record')}</td>` : ''}</tr>`);
  return recordBox('unaccounted','Other flagged results to review',!mixed && data[0]?.date || '',['Name','Value','Flag','Reference','Source',...(mixed ? ['Date'] : [])],rows);
}
