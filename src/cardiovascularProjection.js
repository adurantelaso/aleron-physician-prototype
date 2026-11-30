import { ALL_CAUSE_QX, MORTALITY_SOURCE } from './cardiovascularMortality.js';

// Exploratory reconstruction, not a fitted/validated lifetime treatment model.
// Numerical method follows engine/experiments/prevent_competing_risk_spike.py.
// NICE PMG36 4.6.20-25 motivates sensitivity analysis; it does not endorse these
// particular assumptions. Source effects and the generated census stay intact.
export const PROJECTION_METHOD_URL = 'https://www.nice.org.uk/process/pmg36/chapter/economic-evaluation-2/';
export const CV_STUDIES = {
  ascvd_pcsk9_inhibitor: {
    name: 'Silverman 2016 · PCSK9', kind: 'risk', years: 1.2,
    sourceTitle: 'Silverman et al. · JAMA 2016 · meta-analysis',
    sourceUrl: 'https://doi.org/10.1001/jama.2016.13985',
    sourceLocator: 'Table and Figure 3; PCSK9 subgroup', followUp: 'Mean follow-up 1.2 years',
    endpoint: 'Major vascular events: cardiovascular death, MI/ACS, revascularization or stroke, with trial-specific definitions',
    population: 'Two PCSK9 trials, 6,806 participants; mixed trial populations and background lipid therapy',
    durationNote: 'The 1.2-year mean is an approximation to a common risk-ratio anchor, not a published fixed-time risk.',
  },
  ascvd_mediterranean_diet: {
    name: 'PREDIMED 2018 · Olive-oil diet', kind: 'hazard', years: 4.8,
    sourceTitle: 'Estruch et al. · NEJM 2018 · corrected PREDIMED report',
    sourceUrl: 'https://doi.org/10.1056/NEJMoa1800389',
    sourceLocator: 'Primary endpoint, adjusted intention-to-treat analysis', followUp: 'Median follow-up 4.8 years',
    endpoint: 'Myocardial infarction, stroke or cardiovascular death',
    population: '7,447 adults at high cardiovascular risk without cardiovascular disease; Mediterranean diet plus extra-virgin olive oil versus reduced-fat advice',
  },
  ascvd_ezetimibe: {
    name: 'Silverman 2016 · Nonstatin LDL', kind: 'risk', years: 5.9,
    sourceTitle: 'Silverman et al. · JAMA 2016 · meta-analysis',
    sourceUrl: 'https://doi.org/10.1001/jama.2016.13985',
    sourceLocator: 'Table and Figure 2B; established nonstatin subgroup', followUp: 'Category mean follow-up 4.4 to 9.7 years',
    endpoint: 'Major vascular events: cardiovascular death, MI/ACS, revascularization or stroke, with trial-specific definitions',
    population: 'Eight trials of diet, bile-acid sequestrants, ileal bypass and ezetimibe; primary and secondary prevention',
    durationNote: 'A 5.9-year modeling anchor approximates the participant-weighted category means. No single pooled fixed-time risk was published. Anchor sensitivity spans 4.4 to 9.7 years.',
    anchors: [4.4, 5.9, 9.7],
  },
  ascvd_statin_high_intensity: {
    name: 'CTT 2010 · Statins', kind: 'rate', years: 5,
    sourceTitle: 'Cholesterol Treatment Trialists’ Collaboration · Lancet 2010',
    sourceUrl: 'https://doi.org/10.1016/S0140-6736(10)61350-5',
    sourceLocator: '26-trial analysis per 1 mmol/L LDL-C reduction', followUp: 'Median follow-up 4.8 and 5.1 years by trial type',
    endpoint: 'Major vascular events: major coronary events, coronary revascularization or stroke',
    population: 'About 170,000 participants; statin versus control and more versus less intensive statin',
    durationNote: 'The published rate ratio is used as an approximate event-hazard multiplier. Five years is a representative duration for sensitivity analysis.',
  },
  ascvd_bp_lowering: {
    name: 'HOPE-3 2016 · Blood pressure', kind: 'hazard', years: 5.6,
    sourceTitle: 'Lonn et al. · NEJM 2016 · HOPE-3 blood-pressure comparison',
    sourceUrl: 'https://doi.org/10.1056/NEJMoa1600175',
    sourceLocator: 'First coprimary endpoint', followUp: 'Median follow-up 5.6 years',
    endpoint: 'Cardiovascular death, nonfatal myocardial infarction or nonfatal stroke',
    population: '12,705 intermediate-risk adults without cardiovascular disease',
  },
  hf_prevention_statin_meta: {
    name: 'Preiss 2015 · Statins and HF', kind: 'risk', years: 4.3,
  },
  hf_prevention_hope3_rosuvastatin: {
    name: 'HOPE-3 2016 · Rosuvastatin and HF', kind: 'hazard', years: 5.6,
  },
};

export function namedStudy(action) {
  const slug = action.slug.replace(/^total_cvd__/, '');
  return { ...action, ...CV_STUDIES[slug] };
}

const number = (v) => v === null || v === undefined || v === '' ? NaN : Number(v);
const fitCache = new Map();
const resultCache = new Map();
function remember(cache, key, value) {
  if (cache.size > 256) cache.clear();
  cache.set(key, value);
  return value;
}

// Exact competing-event increments within each integration step. Alive and
// event-free survival exits into mutually exclusive target and death states.
export function cumulativeIncidence(event, death, horizon, multiplier = () => 1, step = 1 / 12) {
  let survival = 1, incidence = 0, deaths = 0;
  for (let t = 0; t < horizon - 1e-10; t += step) {
    const dt = Math.min(step, horizon - t), mid = t + dt / 2;
    const e = event(mid) * multiplier(mid), d = death(mid), sum = e + d;
    if (![e, d].every((v) => Number.isFinite(v) && v >= 0)) throw new Error('Invalid event/death hazard');
    const exits = survival * -Math.expm1(-sum * dt);
    if (sum > 0) { incidence += exits * e / sum; deaths += exits * d / sum; }
    survival *= Math.exp(-sum * dt);
  }
  return { incidence, deaths, survival };
}

function solve(target, calculate) {
  let lo = 0, hi = 0.1;
  while (calculate(hi) < target && hi < 65536) hi *= 2;
  if (calculate(lo) > target + 1e-8 || calculate(hi) < target - 1e-8) return null;
  for (let i = 0; i < 48; i++) {
    const mid = (lo + hi) / 2;
    if (calculate(mid) < target) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

export function fitBaseline({ p10, p30, age, sex, family = 'constant', deathScale = 0.75, step = 1 / 12 }) {
  const q = ALL_CAUSE_QX[sex];
  if (![p10, p30, age].every(Number.isFinite) || p10 <= 0 || p30 < p10 || p30 >= 1
    || !q || !Number.isInteger(age) || age < 30 || age + 29 > 89) return null;
  const key = JSON.stringify([p10, p30, age, sex, family, deathScale, step]);
  if (fitCache.has(key)) return fitCache.get(key);
  const death = (t) => -Math.log1p(-q[age + Math.floor(t + 1e-9) - MORTALITY_SOURCE.firstAge]) * deathScale;
  const shape = (t) => {
    const phase = t < 10 ? t / 10 : (t - 10) / 20;
    return family === 'constant' ? 1 : Math.exp((family === 'front' ? -1 : 1) * Math.log(8) * phase);
  };
  const scales = [0, 0];
  const event = (t) => scales[t < 10 ? 0 : 1] * shape(t);
  for (const [index, target, years] of [[0, p10, 10], [1, p30, 30]]) {
    const scale = solve(target, (s) => { scales[index] = s; return cumulativeIncidence(event, death, years, undefined, step).incidence; });
    if (scale === null) return remember(fitCache, key, null);
    scales[index] = scale;
  }
  return remember(fitCache, key, { event, death, scales, step });
}

export function projectEffect(fit, effect, kind, anchor, horizon, duration = 'sustained') {
  if (!fit || !Number.isFinite(effect) || effect <= 0) return null;
  const riskAt = (h, multiplier) => cumulativeIncidence(fit.event, fit.death, h, multiplier, fit.step).incidence;
  // A cumulative RR is not an HR. Calibrate a constant event-hazard multiplier
  // to reproduce that RR at the named anchor in THIS baseline scenario. This
  // is transport/calibration, not a reconstruction of trial participants.
  const hr = kind === 'risk'
    ? solve(riskAt(anchor) * effect, (h) => riskAt(anchor, () => h)) : effect;
  if (hr === null || hr <= 0) return null;
  const multiplier = (t) => {
    if (duration === 'sustained' || t <= anchor) return hr;
    const weight = duration === 'stopped' ? 0 : Math.max(0, 1 - (t - anchor) / 5);
    return Math.exp(Math.log(hr) * weight);
  };
  const baseline = riskAt(horizon), treated = riskAt(horizon, multiplier);
  return { baseline, treated, arr: baseline - treated, hr };
}

export function projectStudy(action, model, targetId, horizon) {
  const study = namedStudy(action);
  const row = (years) => model.risk?.find((r) => r.target_id === targetId && number(r.horizon_years) === years);
  const params = { p10: number(row(10)?.probability), p30: number(row(30)?.probability),
    age: number(model.patient?.age), sex: String(model.patient?.sex ?? '').toLowerCase() };
  const key = JSON.stringify([params, action.slug, action.estimate, action.lower, action.upper, horizon]);
  if (resultCache.has(key)) return resultCache.get(key);
  const fit = fitBaseline(params);
  if (!fit || !study.kind || ![10, 30].includes(horizon)) return null;
  const central = projectEffect(fit, action.estimate, study.kind, study.years, horizon);
  if (!central) return null;
  const scenarios = ['sustained', 'waning', 'stopped'].map((duration) => ({
    ...projectEffect(fit, action.estimate, study.kind, study.years, horizon, duration), duration,
  }));
  const ranges = [];
  for (const family of ['constant', 'front', 'back']) for (const deathScale of [0.5, 0.75, 1]) {
    const alternative = fitBaseline({ ...params, family, deathScale });
    if (!alternative) return null; // Never silently drop a failed sensitivity scenario.
    for (const anchor of study.anchors ?? [study.years]) for (const effect of [action.lower, action.estimate, action.upper]) {
      for (const duration of ['sustained', 'waning', 'stopped']) {
        const result = projectEffect(alternative, effect, study.kind, anchor, horizon, duration);
        if (!result) return null;
        ranges.push(result.arr);
      }
    }
  }
  return remember(resultCache, key, { ...central, scenarios, lower: Math.min(...ranges), upper: Math.max(...ranges) });
}

export function projectedStudyLane(lane, model, horizon, targetId, displayTargetId = targetId) {
  const displayRisk = number(model.risk?.find((r) => r.target_id === displayTargetId && number(r.horizon_years) === horizon)?.probability);
  return { ...lane, actions: lane.actions.map((action) => {
    const source = namedStudy(action);
    const p = model.chartRiskUnavailable ? null : projectStudy(action, model, targetId, horizon);
    if (!p || !(displayRisk > 0 && displayRisk < 1)) return { ...source,
      patientEstimateUnavailable: model.chartRiskUnavailable ?? 'Projection requires valid 10- and 30-year risks, age 30-60 years, and sex-specific mortality data. Saturated or infeasible risks cannot be reconstructed.',
    };
    const coordinate = (arr, scenario) => ({ scenario, arr, nnt: arr > 0 ? Math.ceil(1 / arr) : null });
    const confidence = horizon === 30 ? 'VERY_LOW' : action.confidence;
    return { ...source, sourceEffect: source, measure: 'RRR', projection: p,
      projectionLabel: displayTargetId.includes('TOTAL') ? 'Total CVD' : displayTargetId.includes('HF_') ? 'HF' : 'ASCVD',
      estimate: p.arr / displayRisk * 100, lower: p.lower / displayRisk * 100, upper: p.upper / displayRisk * 100,
      confidence, projectionConfidence: confidence,
      projectionCoordinate: {
        coordinate_status: 'materialized', assigned_target_id: displayTargetId,
        baseline: { probability: displayRisk, horizon_years: horizon, risk_basis: model.chartRiskBasis ?? 'base' },
        patient_coordinate: coordinate(p.arr, 'sustained'),
        interval_scenarios: [coordinate(p.lower, 'scenario minimum'), coordinate(p.arr, 'sustained'), coordinate(p.upper, 'scenario maximum')],
        matrix_confidence: confidence,
      },
    };
  }) };
}
