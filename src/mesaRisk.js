import { namedStudy, projectEffect } from './cardiovascularProjection.js';

// McClelland et al., JACC 2015, Table 2. Absolute, uncentered coefficients.
export const MESA_SOURCE = 'https://doi.org/10.1016/j.jacc.2015.08.035';
export const MESA_TARGET = 'MESA_CHD_FIRST_EVENT';
export const MESA_FIELDS = [
  ['age', 'Age', 'years', '45–85 years'],
  ['sex', 'Sex', ['male', 'female'], 'Model category'],
  ['ethnicity', 'Race / ethnicity', ['white', 'chinese', 'black', 'hispanic'], 'Published model categories'],
  ['cac', 'Coronary calcium', 'Agatston units', '0 Agatston units'],
  ['diabetes', 'Diabetes', 'boolean', 'No'],
  ['smoker', 'Current smoking', 'boolean', 'No'],
  ['familyHistory', 'Heart attack in a first-degree relative', 'boolean', 'No'],
  ['cholesterol', 'Total cholesterol', 'mg/dL', '<200 mg/dL'],
  ['hdl', 'HDL cholesterol', 'mg/dL', '≥40 mg/dL men; ≥50 mg/dL women'],
  ['sbp', 'Systolic blood pressure', 'mmHg', '<120 mmHg'],
  ['lipidMedication', 'Lipid-lowering medication', 'boolean', 'Treatment status'],
  ['bpMedication', 'Blood pressure medication', 'boolean', 'Treatment status'],
  ['knownCvd', 'Established cardiovascular disease', 'boolean', 'No: primary prevention model'],
];
const numeric = value => value === null || value === undefined || value === '' ? null : Number(value);
const valueOf = value => value && typeof value === 'object' ? value.value : value;
export function mesaInputs(model, overrides = {}) {
  const packet = model.raw?.patient_packet ?? {};
  const facts = packet.facts ?? {}, dem = packet.demographics ?? {};
  const fact = key => valueOf(facts[key]);
  const measurement = (...keys) => {
    const row = model.patientData?.measurements?.find(x => keys.includes(x.key));
    if (!row) return null;
    const n = numeric(row.value), unit = String(row.units ?? '');
    return unit === 'mmol/L' && keys.some(k => /cholesterol|hdl/.test(k)) ? n * 38.67 : n;
  };
  const race = String(valueOf(dem.race_ethnicity) ?? valueOf(dem.race_ethnicity_plco) ?? valueOf(dem.ethnicity_qdiabetes) ?? '').toLowerCase();
  const ethnicity = ({white: 'white', whitenotstated: 'white', chinese: 'chinese', 'chinese american': 'chinese', black: 'black', 'african american': 'black', hispanic: 'hispanic'})[race] ?? null;
  const cvdFlags = ['known_ascvd', 'known_heart_failure', 'cvd_history'].map(fact);
  return { age: model.patient?.age, sex: model.patient?.sex?.toLowerCase(), ethnicity,
    cac: numeric(model.raw?.imaging_preview?.cac?.total_score ?? measurement('cac', 'cac_score')),
    diabetes: fact('diabetes'), smoker: fact('current_smoker'), familyHistory: fact('family_history_heart_attack'),
    cholesterol: measurement('total_cholesterol'), hdl: measurement('hdl', 'hdl_c'), sbp: measurement('systolic_bp'),
    lipidMedication: fact('lipid_lowering_medication') ?? fact('statin'), bpMedication: fact('blood_pressure_medication'),
    knownCvd: cvdFlags.includes(true) ? true : cvdFlags.includes(false) ? false : null,
    ...overrides };
}
export function calculateMesa(inputs) {
  const missing = [], invalid = [];
  for (const [key, label, type] of MESA_FIELDS) {
    const v = inputs[key];
    if (v === null || v === undefined || v === '') { if (key !== 'cac') missing.push(label); continue; }
    if (type === 'boolean' ? typeof v !== 'boolean' : Array.isArray(type) ? !type.includes(v) : !Number.isFinite(numeric(v))) invalid.push(label);
  }
  const ranges = { age: [45, 85], cac: [0, Infinity], cholesterol: [1, Infinity], hdl: [1, Infinity], sbp: [1, Infinity] };
  for (const [key, [lo, hi]] of Object.entries(ranges)) {
    const v = numeric(inputs[key]);
    if (v !== null && (v < lo || v > hi)) invalid.push(MESA_FIELDS.find(x => x[0] === key)[1]);
  }
  const reason = inputs.knownCvd === true ? 'MESA estimates first coronary events in people without established cardiovascular disease.'
    : invalid.length ? `Check: ${[...new Set(invalid)].join(', ')}.`
    : missing.length ? `Complete inputs: ${missing.join(', ')}.` : null;
  if (reason) return { probability: null, withoutCac: null, withCac: null, reason, inputs };
  const risk = withCac => {
    const b = withCac ? [.0172,.4079,.3892,.3717,.0043,-.0114,.1206,.0066,.2278,.3239] : [.0455,.7496,.5168,.4732,.0053,-.014,.2473,.0085,.3381,.4522];
    const x = [inputs.age, inputs.sex === 'male' ? 1 : 0, +inputs.diabetes, +inputs.smoker, inputs.cholesterol, inputs.hdl, +inputs.lipidMedication, inputs.sbp, +inputs.bpMedication, +inputs.familyHistory];
    const race = withCac ? {white: 0, chinese: -.3475, black: .0353, hispanic: -.0222} : {white: 0, chinese: -.5055, black: -.2111, hispanic: -.19};
    const score = x.reduce((sum, v, i) => sum + v * b[i], 0) + race[inputs.ethnicity] + (withCac ? .2743 * Math.log1p(numeric(inputs.cac)) : 0);
    return -Math.expm1(Math.log(withCac ? .99833 : .99963) * Math.exp(score));
  };
  const withoutCac = risk(false), withCac = numeric(inputs.cac) === null ? null : risk(true);
  return { probability: withCac ?? withoutCac, withoutCac, withCac, reason: null, inputs };
}
export function mesaChartModel(model, result, basis, factor) {
  const p = result.probability;
  const probability = basis === 'modified' ? p !== null && factor !== null ? Math.min(1, p * factor) : null : p;
  return { ...model, baselineModel: 'mesa', chartRiskBasis: basis,
    chartRiskUnavailable: result.reason ?? (probability === null ? 'Complete the risk modifiers before calculating modified risk.' : null),
    risk: [{ target_id: MESA_TARGET, horizon_years: 10, probability }],
    actionMap: { ...model.actionMap, riskArrCoordinates: [] } };
}
export function mesaStudyLane(lane, model) {
  const p = model.risk[0]?.probability;
  const fit = p > 0 && p < 1 ? { event: () => -Math.log1p(-p) / 10, death: () => 0, step: 1 / 12 } : null;
  return { ...lane, label: 'Coronary heart disease', actions: lane.actions.map(action => {
    const source = namedStudy(action);
    if (!fit || !source.kind) return { ...source, patientEstimateUnavailable: model.chartRiskUnavailable ?? 'A valid MESA baseline is required.', mesaProjection: true };
    const scenarios = ['sustained', 'waning', 'stopped'].map(duration => ({ ...projectEffect(fit, action.estimate, source.kind, source.years, 10, duration), duration }));
    const ranges = [];
    for (const anchor of source.anchors ?? [source.years]) for (const e of [action.lower, action.estimate, action.upper]) for (const duration of ['sustained', 'waning', 'stopped']) {
      const result = projectEffect(fit, e, source.kind, anchor, 10, duration);
      if (result) ranges.push(result.arr);
    }
    const central = scenarios[0], lower = Math.min(...ranges), upper = Math.max(...ranges);
    const coordinate = arr => ({ arr, nnt: arr > 0 ? Math.ceil(1 / arr) : null });
    return { ...source, mesaProjection: true, sourceEffect: source, measure: 'RRR', projectionLabel: 'CHD',
      estimate: central.arr / p * 100, lower: lower / p * 100, upper: upper / p * 100,
      projection: { ...central, scenarios, lower, upper }, confidence: 'VERY_LOW', projectionConfidence: 'VERY_LOW',
      gradingNote: 'Source trial effects are transported to MESA coronary heart disease, a different endpoint. Patient benefit is an exploratory 10-year projection.',
      projectionCoordinate: { coordinate_status: 'materialized', assigned_target_id: MESA_TARGET,
        baseline: { probability: p, horizon_years: 10, risk_basis: model.chartRiskBasis },
        patient_coordinate: coordinate(central.arr), interval_scenarios: [coordinate(lower), coordinate(central.arr), coordinate(upper)], matrix_confidence: 'VERY_LOW' } };
  }) };
}
