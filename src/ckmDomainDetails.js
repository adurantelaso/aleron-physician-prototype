// Presentation of the existing metabolic v3.0 and kidney v4.0 specifications.
// These rule factors are inspectable assumptions, not new calibrated risk outputs.
import { provenanceText } from './provenance.js?v=provenance-1';
import { shortDay } from './dates.js?v=dates-1';
import { historyInputSource } from './intakeHistory.js?v=intake-1';
import { resultText, unitText } from './clinicalValueFormat.js?v=physician-ai-care-plan-v1';
const esc = value => String(value ?? '').replace(/[—–]/g, '-').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rawValue = v => v && typeof v === 'object' ? v.value : v;
const finite = v => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : null;
const fmt = n => Number(n.toFixed(2));
// A date as the chart's tables say it; one the record wrote some other way is left as written.
const day = value => shortDay(value, { withYear: true }) || String(value ?? '');
const SOURCES = {
  diabetes: ['ADA 2026: diagnosis', 'https://doi.org/10.2337/dc26-S002'],
  kdigo: ['KDIGO 2024', 'https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf'],
  qdiabetes: ['QDiabetes-2018', 'https://www.bmj.com/content/359/bmj.j5019'],
};
const link = ([title, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`;
function packet(model) { return model.raw?.patient_packet ?? {}; }
function recorded(model, path) { return path.split('.').reduce((v, k) => v?.[k], packet(model)); }
const MEASUREMENT_ALIASES = {
  fasting_glucose: ['glucose'], albumin: ['serum_albumin'], bicarbonate: ['carbon_dioxide', 'co2'],
  phosphate: ['phosphorus'], hba1c: ['a1c'], fasting_insulin: ['insulin_fasting'],
};
const FACT_MEASUREMENTS = {
  vo2max: ['vo2max_ml_kg_min', 'mL/kg/min'], waist_cm: ['waist_cm', 'cm'],
  blood_pressure: ['bp', 'mmHg'], bmi: ['bmi', 'kg/m2'],
};
const unitKey = unit => String(unit ?? '').replace(/[µμ]/g, 'u').replace(/²/g, '2');
function measurement(model, keys, units) {
  const accepted = keys.flatMap(key => [key, ...(MEASUREMENT_ALIASES[key] ?? [])]);
  const all = Object.values(packet(model).measurements ?? {}).flatMap(group => Object.entries(group ?? {}).map(([key,m]) =>
    m && typeof m === 'object' ? {key, ...m} : {key, value:m}));
  const rawKeys = new Set(all.map(m => m.key));
  all.push(...(model.patientData?.measurements ?? []).filter(m => !rawKeys.has(m.key)));
  for (const key of keys) {
    const mapping = FACT_MEASUREMENTS[key];
    if (mapping && rawValue(recorded(model, `facts.${mapping[0]}`)) != null) {
      const source = recorded(model, `facts.${mapping[0]}`);
      all.push({key, ...(typeof source === 'object' ? source : {value:source}), units:mapping[1], provenance:source?.provenance ?? 'Recorded profile facts'});
    }
  }
  const found = all.find(m => accepted.includes(m?.key) && rawValue(m) != null && (!units || unitKey(m.units ?? m.unit) === unitKey(units)));
  if (found) return found;
  if (keys.includes('blood_pressure')) {
    const systolic = measurement(model, ['systolic_bp'], 'mmHg');
    if (systolic) return {...systolic, units:'mmHg (systolic)'};
  }
  return null;
}
function inputValue(model, path, units) {
  const value = recorded(model, path);
  if (rawValue(value) != null) return value;
  if (path.startsWith('measurements.')) return measurement(model, [path.split('.').at(-1)], units);
  if (path === 'demographics.height_m') {
    const cm = recorded(model, 'demographics.height_cm');
    return cm != null ? {value:rawValue(cm), units:'cm'} : measurement(model, ['height_cm'], 'cm');
  }
  if (path === 'demographics.weight_kg') return measurement(model, ['weight_kg'], 'kg');
  if (path === 'facts.smoking_qdiabetes' && rawValue(recorded(model, 'facts.current_smoker')) === false && rawValue(recorded(model, 'facts.ever_smoker')) === false) return 'Non';
  return null;
}
function numeric(model, keys, units) { const value=finite(measurement(model, keys, units)?.value); return value !== null && value >= 0 ? value : null; }
function display(m) {
  if (rawValue(m) === null || rawValue(m) === undefined || rawValue(m) === '') return 'Not recorded';
  // A unit that only names the kind of value ("boolean", "category") is not said.
  const v = rawValue(m), units = ['boolean', 'category'].includes(m?.units) ? '' : m?.units;
  return `${typeof v === 'boolean' ? v ? 'Yes' : 'No' : typeof v === 'number' ? (resultText(v, m?.key) !== String(v) ? resultText(v, m?.key) : fmt(v)) : esc(v)}${units ? `${units === '%' ? '' : ' '}${esc(unitText(units))}` : ''}`;
}
function reference(m, fallback) {
  const r = m?.reference_range ?? m?.reference;
  if (typeof r === 'string') return r;
  if (r && typeof r === 'object') return r.display ?? r.text ?? (r.low != null && r.high != null ? `${r.low}-${r.high} ${r.units ?? m.units ?? ''}` : fallback);
  return fallback;
}
const INPUTS = {
  metabolic: [
    ['Age','demographics.age','years',''],['Sex at birth','demographics.sex_at_birth','',''],
    ['Ethnicity','demographics.ethnicity_qdiabetes','',''],['Townsend score','demographics.townsend_score','',''],
    ['Height','demographics.height_m','m',''],['Weight','demographics.weight_kg','kg',''],
    ['Smoking category','facts.smoking_qdiabetes','',''],['First-degree diabetes history','facts.family_history_diabetes','',''],
    ['Treated hypertension','facts.blood_pressure_medication','',''],['CVD history','facts.cvd_history','',''],
    ['Corticosteroids','facts.corticosteroids','',''],['Statin use','facts.statin','',''],
    ['Atypical antipsychotics','facts.atypical_antipsychotics','',''],['Learning disability','facts.learning_disability','',''],
    ['Serious mental illness','facts.serious_mental_illness','',''],['Gestational diabetes','facts.gestational_diabetes','',''],['PCOS','facts.pcos','',''],
    ['HbA1c','measurements.labs.hba1c','%','<5.7%'],['Fasting glucose','measurements.labs.fasting_glucose','mg/dL','70-99 mg/dL'],
  ],
  kidney: [
    ['Age','demographics.age','years',''],['Sex at birth','demographics.sex_at_birth','',''],
    ['eGFR','measurements.labs.egfr','mL/min/1.73m²','≥90 mL/min/1.73m²'],['UACR','measurements.labs.uacr','mg/g','<30 mg/g'],
    ['BMI','measurements.vitals.bmi','kg/m2','18.5 to <25 kg/m2'],['Diabetes','facts.diabetes','',''],
    ['HbA1c','measurements.labs.hba1c','%','<5.7% without diabetes'],['CVD history','facts.cvd_history','',''],
    ['Treated hypertension','facts.blood_pressure_medication','',''],['Smoking history','facts.ever_smoker','',''],
    ['Calcium','measurements.labs.calcium','mg/dL','Use laboratory range'],['Phosphate','measurements.labs.phosphate','mg/dL','Use laboratory range'],
    ['Bicarbonate','measurements.labs.bicarbonate','mmol/L','Use laboratory range'],['Albumin','measurements.labs.albumin','g/dL','Use laboratory range'],
  ],
};
// Where an input came from, as the chart says it: the intake for history the patient
// reported, and otherwise the source the record keeps beside the value.
export function inputSource(model, path, value) {
  const reported = historyInputSource(packet(model), path)
    ?? (path === 'facts.smoking_qdiabetes' ? historyInputSource(packet(model), 'facts.ever_smoker') : null);
  if (reported) return reported;
  return rawValue(value) == null ? '' : provenanceText(value?.provenance ?? value?.source);
}
export function ckmInputs(model, domain, part = 'all') {
  const heading = `<div class="rs-model-baseline"><div class="rs-model-heading"><div class="rs-model-identity"><h3>Baseline risk</h3><span class="rs-model-separator" aria-hidden="true">|</span><small>${domain === 'metabolic' ? 'QDiabetes / metabolic assessment' : 'CKD-PC / KFRE'}</small></div><button type="button" class="rs-model-inputs-toggle amd-button" data-variant="secondary" data-size="compact" data-rs-model-inputs-toggle aria-expanded="false" aria-controls="rs-${domain}-inputs">Details</button></div></div>`;
  if (part === 'heading') return heading;
  const rows = (model.risk ?? []).filter(r => r.domain === domain);
  const emitted = rows.find(r => Object.keys(r.input_provenance?.fields ?? {}).length);
  const definitions = INPUTS[domain];
  const hasDiabetes = rawValue(packet(model).facts?.diabetes) === true;
  const male = rawValue(recorded(model, 'demographics.sex_at_birth')) === 'male';
  const stageA = domain === 'kidney' && rows.some(r => r.target_id === 'INCIDENT_CKD_EGFR_BELOW_60' && (r.state ?? r.calculation_state) === 'calculated');
  const body = definitions.map(([label,path,units,ref]) => {
    const value = inputValue(model,path,units);
    const m = value && typeof value === 'object' ? value : {value,units};
    const notApplicable = male && ['Gestational diabetes','PCOS'].includes(label);
    const notRequired = stageA && ['Calcium','Phosphate','Bicarbonate','Albumin'].includes(label) && rawValue(value) == null;
    return `<tr><th scope="row">${label}</th><td>${notApplicable ? 'Not applicable' : notRequired ? 'Not required for CKD-PC' : display(m)}</td><td class="rs-input-reference">${esc(reference(m, label === 'HbA1c' && hasDiabetes ? '<7% usual adult target; individualize' : ref))}</td><td class="rs-input-source">${notApplicable || notRequired ? '' : esc(inputSource(model, path, value))}</td></tr>`;
  }).join('');
  const missing = [...new Set(rows.flatMap(r => r.missing_inputs ?? []))];
  const reason = rows.find(r => r.unavailable_reason || r.blocked_reason);
  const details = `<div class="rs-model-inputs-panel" id="rs-${domain}-inputs" hidden><table aria-label="${domain} model inputs"><thead><tr><th>Input</th><th>Value</th><th>Reference</th><th>Source</th></tr></thead><tbody>${body}</tbody></table><p>${emitted ? `Model: ${esc(emitted.model_id)}${emitted.model_variant ? ` · variant ${esc(emitted.model_variant)}` : ''}. ` : 'Execution inputs unavailable. '}${missing.length ? `Missing inputs at last calculation: ${esc(missing.join(', '))}. ` : ''}${reason ? esc(reason.unavailable_reason ?? reason.blocked_reason) : ''}</p><p>${domain === 'metabolic' ? 'QDiabetes predicts incident type 2 diabetes over 10 years. Established diabetes uses the severity assessment. Model C uses HbA1c. Model B uses fasting glucose.' : 'CKD-PC predicts incident CKD over 5 years. KFRE predicts kidney failure requiring replacement therapy over 2 and 5 years and is validated for CKD G3-G5. CKD requires persistent abnormalities or other established evidence, not a single abnormal result.'} ${link(SOURCES[domain === 'metabolic' ? 'qdiabetes' : 'kdigo'])}</p>${emitted ? `<details><summary>Execution inputs</summary><table><tbody>${Object.entries(emitted.input_provenance.fields).map(([key,path])=>`<tr><th>${esc(key.replaceAll('_',' '))}</th><td>${male && ['gestational_diabetes','pcos'].includes(key) ? 'Not applicable' : display(inputValue(model,path)) === 'Not recorded' && !missing.includes(key) ? 'Not required for this calculation' : display(inputValue(model,path))}</td></tr>`).join('')}</tbody></table></details>` : ''}</div>`;
  return part === 'details' ? details : heading + details;
}
function rule(id,label,value,ref,factor,rules,basis,source) { return {id,label,value,ref,factor,rules,basis,source}; }
function rulesFor(model,domain) {
  const n=(keys,units)=>numeric(model,keys,units);
  const d=rawValue(packet(model).facts?.diabetes);
  const homa=n(['homa_ir'],'index'), waist=n(['waist_cm'],'cm');
  const height=n(['height_cm'],'cm') ?? (finite(rawValue(packet(model).demographics?.height_m)) == null ? null : Number(rawValue(packet(model).demographics.height_m))*100);
  const whtr=waist !== null && height > 0 ? waist/height : null;
  const fib=n(['fib4','fib_4'],'index'), pct=n(['crf_percentile'],'percentile');
  const a1c=n(['hba1c'],'%');
  const directFitness = /CPET|cardiopulmonary/i.test(String(measurement(model,['vo2max'],'mL/kg/min')?.provenance ?? ''));
  if(domain==='metabolic') return [
    rule('insulin','Insulin resistance',measurement(model,['homa_ir'],'index'), 'HOMA-IR ≤2.5 index',homa===null?null:homa>4?1.6:homa>2.5?1.3:1,[['≤2.5 index','1.00×'],['>2.5 to 4.0 index','1.30×'],['>4.0 index','1.60×']], 'Use one insulin-resistance signal. Fasting-insulin and TyG fallbacks require their full paired inputs; missing HOMA-IR is not normal. Exact cutoffs and factors are specification assumptions.','36181637'),
    rule('adiposity','Central adiposity',whtr===null?(waist===null?null:{value:waist,units:'cm waist; height not recorded'}):{value:fmt(whtr),units:'ratio'},'Waist / height ≤0.50 ratio',whtr===null?null:whtr>0.5?1.25:1,[['Waist / height >0.50 ratio','1.25×'],['Weight gain ≥5% over 12 months','1.30×'],['Sustained intentional weight loss ≥5%','0.70×']], 'Waist and height must use matching units. The displayed factor uses the available waist-to-height snapshot only; a weight-trajectory factor requires dated observations and intent. These factors are model choices.','22106927'),
    rule('hepatic','Hepatic risk',measurement(model,['fib4','fib_4'],'index') ?? ([n(['ast'],'U/L'),n(['alt'],'U/L'),n(['platelets'],'Thousand/uL'),finite(rawValue(recorded(model,'demographics.age')))].every(v=>v!==null) ? {value:'Not calculated'} : null),'FIB-4 <1.30 index',fib===null?null:fib>2.67?1.5:fib>=1.3?1.25:1,[['<1.30 index','1.00×'],['1.30-2.67 index','1.25×'],['>2.67 index','1.50×']], 'FIB-4 supports fibrosis triage. The numerical diabetes-risk weights are specification assumptions, not published incident-diabetes hazard ratios. Age affects clinical interpretation.','36727674'),
    rule('family','Family history',recorded(model,'facts.family_history_diabetes'),'Count, relationship and onset age',null,[['≥2 first-degree relatives or onset <45 years','1.30×'],['First-degree onset <35 years','1.40×']], 'A yes/no family-history field is already part of QDiabetes. The additional factor requires relationship, count and onset age; do not score the same yes/no answer twice.','29158232'),
    rule('fitness','VO₂ max',measurement(model,['vo2max'],'mL/kg/min'),'Age- and sex-specific percentile',pct===null||!directFitness?null:pct<20?1.4:pct<50?1.1:pct<75?1:pct<97.7?0.8:0.65,[['CPET <20th percentile','1.40×'],['20th-49th percentile','1.10×'],['50th-74th percentile','1.00×'],['75th to <97.7th percentile','0.80×'],['≥97.7th percentile','0.65×']], 'A factor is shown only for a recorded direct-test percentile, using the CPET bands from metabolic v3.0. The bands are internal assumptions. Wearable percentile cutoffs differ and require a recent rolling median; the cardiovascular fitness coefficient is not reused.','18461008'),
  ];
  const egfr=n(['egfr'],'mL/min/1.73m²'), cyst=n(['egfr_cystatin','egfr_cystatin_c'],'mL/min/1.73m²');
  const diff=egfr>0&&cyst!==null?100*(cyst-egfr)/egfr:null;
  const bp=measurement(model,['blood_pressure'],'mmHg');
  return [
    rule('filtration','Cystatin C discordance',diff===null?null:{value:fmt(diff),units:'%'},'Cystatin-C vs creatinine eGFR',diff===null?null:diff<=-30?1.3:diff>10?0.85:1,[['Cystatin-C eGFR ≥30% lower','1.30×'],['Cystatin-C eGFR >10% higher','0.85×'],['Between those thresholds','1.00×']], 'Requires paired eGFR estimates and the creatinine-only baseline. Do not add this factor to a baseline already using combined creatinine/cystatin-C eGFR. Discordance does not by itself establish tubular damage.','41202182'),
    rule('albuminuria','Albuminuria trajectory',measurement(model,['uacr'],'mg/g'),'≥2 readings, ≥3 months apart',null,[['Rise ≥50% in 6-12 months; latest ≥20 mg/g','1.40×'],['Fall ≥30%; latest <30 mg/g','0.80×']], 'A single UACR value cannot establish trajectory. Persistent albuminuria is also a diagnostic and staging signal. The 1.40× weight is model-assigned.','30635225'),
    rule('bp','Blood pressure control',bp,'<130/80 mmHg treatment context',null,[['≥160/100 mmHg','1.70×'],['≥140/90 mmHg or >30% systolic readings ≥140 mmHg','1.40×'],['Controlled on medication <130/80 mmHg','1.10×'],['No hypertension; consistently <120/80 mmHg','0.90×']], 'The snapshot is shown here, but a control or consistency factor requires treatment status and a documented measurement series. Exact factors are internal model rungs, supported directionally by observational evidence.','7494564'),
    rule('glycemia','Glycemia / insulin resistance',measurement(model,['hba1c'],'%'), d===true?'Individualized diabetes target':'HbA1c <5.7%',d===false&&homa!==null&&a1c!==null&&a1c<5.7?(homa>3?1.2:1):null,[['Diabetes: HbA1c >9%','1.50× (1.25× if already weighted in baseline)'],['Diabetes: HbA1c 7-9%','1.20× (1.10× if already weighted in baseline)'],['No diabetes: HOMA-IR >3.0 index','1.20×'],['Fasting glucose 100-125 mg/dL and BMI >30 kg/m2','1.20×']], 'Use one applicable glycemic rung. Baseline model inputs must be checked before applying another glycemic factor. These factors are internal model assumptions.','38148129'),
    rule('exposures','Nephrotoxin exposure',{value:'Not assessed'},'Medication, frequency and duration',null,[['Lithium','1.40×'],['NSAIDs ≥4 days/week for ≥3 months','1.30×'],['Prior aminoglycoside or cisplatin','1.20×'],['Daily PPI >1 year','1.10×']], 'Use the highest applicable exposure, not a product of medication factors. An empty or unreviewed medication list does not establish absence. Medication changes require physician assessment.','38490803'),
  ];
}
export function ckmModifiers(model,domain) {
  const rules=rulesFor(model,domain);
  const established = domain === 'metabolic' && rawValue(packet(model).facts?.diabetes) === true;
  const factor=r=>established?'Not applicable':r.factor===null?'Not assessed':`${r.factor.toFixed(2)}×`;
  const info=r=>`<button type="button" class="rs-multiplier-info amd-button" data-variant="tertiary" data-size="compact" data-shape="icon" commandfor="ckm-${domain}-${r.id}" command="show-modal" aria-label="${esc(r.label)} calculation and evidence"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 7.3v4M8 4.8v.1"/></svg></button>`;
  const rows=rules.map(r=>`<tr><th scope="row">${r.label}</th><td>${display(r.value)}</td><td>${esc(r.ref)}</td><td><span class="rs-multiplier-inline"><span>${factor(r)}</span>${info(r)}</span></td></tr>`).join('');
  const dialogs=rules.map(r=>`<dialog id="ckm-${domain}-${r.id}" class="rs-multiplier-dialog" aria-labelledby="ckm-${domain}-${r.id}-title" closedby="any"><header><h2 id="ckm-${domain}-${r.id}-title">${r.label}</h2><button class="amd-button" data-variant="tertiary" commandfor="ckm-${domain}-${r.id}" command="close" autofocus>Close</button></header><section class="rs-multiplier-calculation"><h3>Current assessment</h3><p>${display(r.value)} · ${factor(r)}</p><p>${esc(r.basis)}</p></section><section class="rs-multiplier-rules"><h3>Specification rules</h3><table><thead><tr><th>Condition</th><th>Factor</th></tr></thead><tbody>${r.rules.map(([a,b])=>`<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></section><footer><p>Source: <a href="https://pubmed.ncbi.nlm.nih.gov/${r.source}/" target="_blank" rel="noopener noreferrer">Published evidence</a>. Exact modifier weights and combination rules are internal modeling assumptions.</p></footer></dialog>`).join('');
  return `<section class="panel rs-modifiers ckm-modifiers" aria-label="${domain} risk modifiers"><div class="panel-head"><h3>${established?'Metabolic assessment':'Risk modifiers'}</h3></div><div class="rs-modifiers-scroll" role="region" aria-label="${domain} modifier table" tabindex="0"><table class="rs-modifiers-table"><thead><tr><th>Modifier</th><th>Value</th><th>Reference</th><th>Model factor</th></tr></thead><tbody>${rows}</tbody></table></div><details class="ckm-method"><summary>${established?'Established diabetes · severity assessment':`Combination and coverage · ${rules.filter(r=>r.factor!==null).length} of ${rules.length} factors assessed`}</summary><p>${established?'Incident-diabetes factors are not applied after diabetes is established. Cardiovascular and kidney outcomes have separate estimates.':domain==='metabolic'?'The specification adds non-fitness log factors to baseline log-odds, caps their combined factor at 3.00×, then applies fitness.':'The specification multiplies five factors with a combined 3.00× cap.'} The baseline probabilities remain the emitted model results. No modified probability is presented while required modifier assessments are incomplete. Missing is not equivalent to a 1.00× factor.</p></details>${dialogs}</section>`;
}
function familyHistory(model) {
  const rows = packet(model).family_history;
  if(typeof rows === 'string') return rows;
  if(!Array.isArray(rows)||!rows.length) return 'Not recorded';
  return rows.map(r => typeof r === 'string' ? r : [r.relationship, r.condition ?? r.diagnosis, r.onset_age != null ? `onset ${r.onset_age} years` : ''].filter(Boolean).join(': ')).join('; ');
}
export function ckmContext(model,domain) {
  const defs=domain==='metabolic'?[
    ['HbA1c',['hba1c'],'%','<5.7%'],['Fasting glucose',['fasting_glucose'],'mg/dL','70-99 mg/dL'],['Fasting insulin',['fasting_insulin'],'µIU/mL','Laboratory-specific'],['Triglycerides',['triglycerides'],'mg/dL','<150 mg/dL'],['ALT',['alt'],'U/L','Laboratory-specific'],['AST',['ast'],'U/L','Laboratory-specific'],['Platelets',['platelets'],'Thousand/uL','Laboratory-specific'],
  ]:[
    ['Creatinine',['creatinine'],'mg/dL','Laboratory-specific'],['eGFR',['egfr'],'mL/min/1.73m²','≥90 mL/min/1.73m²'],['UACR',['uacr'],'mg/g','<30 mg/g'],['Cystatin C',['cystatin_c'],'mg/L','Laboratory-specific'],['Potassium',['potassium'],'mmol/L','Laboratory-specific'],['Bicarbonate / total CO₂',['bicarbonate','carbon_dioxide'],'mmol/L','Laboratory-specific'],['Urine blood',['urine_occult_blood'],null,'Negative'],
  ];
  const rows=defs.map(([label,keys,units,ref])=>{
    const m=measurement(model,keys,units), history=Array.isArray(m?.history)?m.history:[];
    return `<tr><th scope="row"><details><summary>${label}</summary><div class="ckm-context-detail"><p>${esc(provenanceText(m?.provenance ?? m?.source) || 'No source recorded')}${m?.observed_at?` · ${esc(day(m.observed_at))}`:''}</p>${history.length?`<table><thead><tr><th>Date</th><th>Value</th></tr></thead><tbody>${history.map(h=>`<tr><td>${esc(day(h.local_date??h.observed_at??h.date)||'Not recorded')}</td><td>${display(h)}</td></tr>`).join('')}</tbody></table>`:'<p>No dated series available.</p>'}</div></details></th><td>${display(m)}</td><td>${esc(reference(m,ref))}</td></tr>`;
  }).join('');
  return `<section class="panel rs-model ckm-context" aria-label="${domain} context"><div class="panel-head"><h3>Context</h3></div><div class="rs-modifiers-scroll"><table class="rs-modifiers-table"><thead><tr><th>Measure</th><th>Value</th><th>Reference</th></tr></thead><tbody>${rows}</tbody></table></div><details class="ckm-method"><summary>${domain==='kidney'?'Kidney assessment and family history':'Glycemic assessment and family history'}</summary><p>${domain==='kidney'?'Persistent eGFR <60 mL/min/1.73m² or UACR ≥30 mg/g for at least 3 months can establish CKD; other markers of kidney damage also matter. A single eGFR in the 60-89 mL/min/1.73m² range alone does not diagnose CKD.':'HbA1c 5.7-6.4% or fasting glucose 100-125 mg/dL identifies a prediabetes range. HbA1c ≥6.5% or fasting glucose ≥126 mg/dL requires appropriate confirmation unless unequivocal symptomatic hyperglycemia is present.'} ${link(SOURCES[domain==='kidney'?'kdigo':'diabetes'])}</p><p>Family history: ${esc(familyHistory(model))}</p></details></section>`;
}

const STUDY_IDENTITIES = {
  tirzepatide_obesity_prediabetes_t2dm_prevention: ['SURMOUNT-1 · Tirzepatide', '39536238', '176 weeks', 'Obesity and prediabetes; incident type 2 diabetes'],
  liraglutide_3mg_diabetes_prevention: ['SCALE · Liraglutide', '28237263', '160 weeks', 'Overweight or obesity and prediabetes; incident type 2 diabetes'],
  pioglitazone_igt_prevention: ['ACT NOW · Pioglitazone', '21428766', 'Median 2.4 years', 'Impaired glucose tolerance; incident type 2 diabetes'],
  dpp_lifestyle: ['DPP · Lifestyle', '11832527', 'Mean 2.8 years', 'High diabetes risk with elevated fasting and post-load glucose; incident type 2 diabetes'],
  metformin_prevention: ['DPP · Metformin', '11832527', 'Mean 2.8 years', 'High diabetes risk with elevated fasting and post-load glucose; incident type 2 diabetes'],
  orlistat_t2dm_prevention: ['XENDOS · Orlistat', '14693982', '4 years', 'Obesity with normal or impaired glucose tolerance; incident type 2 diabetes'],
  acarbose_t2dm_prevention: ['STOP-NIDDM · Acarbose', '12086760', 'Mean 3.3 years', 'Impaired glucose tolerance; incident type 2 diabetes'],
  teplizumab_t1d_delay: ['TN-10 · Teplizumab', '31180194', 'Median 745 days', 'High-risk relatives with stage 2 type 1 diabetes; progression to clinical type 1 diabetes'],
  gdm_treatment_perinatal: ['ACHOIS · GDM treatment', '15951574', 'Pregnancy through birth', 'Gestational diabetes; serious perinatal complications'],
  multifactorial_intensive_t2dm: ['Steno-2 · Multifactorial treatment', '27531506', '21.2-year follow-up', 'Type 2 diabetes and microalbuminuria; all-cause mortality'],
  act_sglt2i_ckd: ['SMART-C · SGLT2 inhibitors', '36351458', 'Pooled randomized trials; follow-up varies', 'Diabetes, CKD or heart failure trial populations; kidney disease progression'],
  act_finerenone: ['FIDELITY · Finerenone', '35023547', 'Median 3 years', 'Type 2 diabetes and CKD; kidney failure, sustained ≥57% eGFR decrease or renal death'],
  act_glp1_ckd: ['FLOW · Semaglutide', '38785209', 'Median 3.4 years', 'Type 2 diabetes and CKD; major kidney events or cardiovascular death'],
  antihypertensive_rx: ['SPRINT CKD subgroup · Blood pressure', '28642330', 'Median 3.3 years', 'CKD without diabetes; all-cause mortality'],
  act_statin_ezetimibe_ckd: ['SHARP · Simvastatin / ezetimibe', '21663949', 'Median 4.9 years', 'CKD including dialysis; major atherosclerotic events'],
};
export function ckmStudyAction(action) {
  const s=STUDY_IDENTITIES[action.slug];
  if(!s)return action;
  return {...action,name:s[0],sourceTitle:s[0],sourceUrl:`https://pubmed.ncbi.nlm.nih.gov/${s[1]}/`,sourceLocator:'Primary publication',followUp:s[2],population:s[3].split('; ')[0],endpoint:s[3].split('; ').slice(1).join('; '),gradingLabel:'Applicability',gradingNote:'Source effects are study comparisons. Patient eligibility, endpoint and follow-up must match before assigning an absolute treatment benefit.'};
}
