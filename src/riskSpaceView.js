import { MESA_SOURCE, MESA_FIELDS, mesaInputs, calculateMesa, mesaChartModel, mesaStudyLane } from './mesaRisk.js';
import { RISK_DOMAINS } from './gradeActionLibrary.js?v=grade-action-library-v1';
import { RISK_DOMAIN_TIERS } from './riskDomainTiers.js?v=physician-ai-colleague-v1';
import { GRADE_ACTION_EVIDENCE } from './gradeActionEvidence.js?v=total-cvd-v1';
import { formatClinicalNumber, resultText, unitText } from './clinicalValueFormat.js';
import { HF_PREVENTION_EVIDENCE } from './hfPreventionEvidence.js';
import { projectedStudyLane, PROJECTION_METHOD_URL } from './cardiovascularProjection.js';
import { MORTALITY_SOURCE } from './cardiovascularMortality.js';
import { ckmInputs, ckmModifiers, ckmContext, ckmStudyAction, inputSource } from './ckmDomainDetails.js?v=amd-1';
import { railGroupHTML, railHeadHTML, railLayoutHTML, railListHTML, railRowHTML, railSelectHTML } from './sideRail.js?v=amd-1';

const esc = (value) => String(value ?? '')
  .replace(/[—–]/g, '-')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const X_L = 70;
const X_R = 700;
const Y_TOP = 20;
const Y_BOT = 250;
const SVG_H = 320;
const CONF_BANDS = ['VERY_LOW', 'LOW', 'MODERATE', 'HIGH'];
const CONF_BAND_LABELS = { VERY_LOW: 'Very low', LOW: 'Low', MODERATE: 'Moderate', HIGH: 'High' };
const CARDIOVASCULAR_ENDPOINTS = [['total-cvd', 'Total CVD'], ['ascvd', 'ASCVD'], ['heart-failure', 'Heart failure']];
const ACTION_SPACE_LENSES = {
  relative: { label: 'Relative benefit', axis: 'Relative benefit (%)' },
  arr: { label: 'Absolute risk reduction', axis: 'Absolute risk reduction (percentage points)' },
  nnt: { label: 'Number needed to treat', axis: 'Number needed to treat' },
};

// benefit% = (1 - HR/RR/adjusted RR) x 100; CI flips to [1-upper, 1-lower].
// RRR records are already percent reductions.
function benefit(action) {
  if (action.measure === 'RRR') {
    return { b: action.estimate, lo: action.lower, hi: action.upper };
  }
  return {
    b: (1 - action.estimate) * 100,
    lo: (1 - action.upper) * 100,
    hi: (1 - action.lower) * 100,
  };
}

function fmtEffect(action) {
  if (action.projection) return `Modeled ${action.projectionLabel} RRR ${Number(action.estimate.toFixed(1))}% [${Number(action.lower.toFixed(1))}, ${Number(action.upper.toFixed(1))}] scenario range`;
  if (action.sourceEffect) return `Modeled ${action.projectionLabel ?? 'Total CVD'} RRR ${Number(action.estimate.toFixed(1))}% [${Number(action.lower.toFixed(1))}, ${Number(action.upper.toFixed(1))}]`;
  const m = action.measure === 'ADJUSTED_RR' ? 'adjusted RR' : action.measure;
  if (action.measure === 'RRR') return `RRR ${action.estimate}% [${action.lower}, ${action.upper}]`;
  return `${m} ${action.estimate} [${action.lower}, ${action.upper}]`;
}

function niceDomain(loB, hiB) {
  const dmin = loB >= 0 ? 0 : Math.floor((loB - 4) / 5) * 5;
  const dmax = Math.ceil((hiB + 4) / 5) * 5;
  const span = dmax - dmin;
  let step = 25;
  for (const candidate of [5, 10, 20, 25]) {
    if (span / candidate <= 6) { step = candidate; break; }
  }
  const ticks = [];
  for (let t = dmin; t <= dmax; t += step) ticks.push(t);
  if (!ticks.includes(0) && dmin < 0 && dmax > 0) ticks.push(0);
  return { dmin, dmax, ticks: ticks.sort((a, b) => a - b) };
}

function actionMetric(model, domain, laneDef, action, view) {
  if (view.lens === 'relative') return { ...benefit(action), coordinate: null };
  const coordinate = patientCoordinateForAction(model, domain, laneDef, action, view.horizon);
  if (coordinate?.coordinate_status !== 'materialized') return null;
  const key = view.lens === 'arr' ? 'arr' : 'nnt';
  const multiplier = view.lens === 'arr' ? 100 : 1;
  const central = asFinite(coordinate.patient_coordinate?.[key]);
  if (central === null) return null;
  const intervalIndeterminate = view.lens === 'nnt'
    && (coordinate.interval_scenarios ?? []).some((scenario) => {
      const arr = asFinite(scenario?.arr);
      return arr === null || arr <= 0 || asFinite(scenario?.nnt) === null;
    });
  const scenarios = (coordinate.interval_scenarios ?? [])
    .map((scenario) => asFinite(scenario?.[key]))
    .filter((value) => value !== null);
  const values = [central, ...scenarios].map((value) => value * multiplier);
  return {
    b: central * multiplier,
    lo: intervalIndeterminate ? central * multiplier : Math.min(...values),
    hi: intervalIndeterminate ? central * multiplier : Math.max(...values),
    coordinate,
    intervalIndeterminate,
  };
}

function laneSvg(model, domain, laneDef, view) {
  if ((view.lens !== 'relative' || model.baselineModel === 'mesa') && model.chartRiskUnavailable) {
    return { svg: '', positions: new Map(), unavailable: model.chartRiskUnavailable };
  }
  const plotted = laneDef.actions
    .map((action) => ({ action, metric: actionMetric(model, domain, laneDef, action, view) }))
    .filter(({ metric }) => metric !== null);
  if (!plotted.length) {
    const horizonCopy = view.horizon === 30
      ? `A ${view.horizon}-year ${ACTION_SPACE_LENSES[view.lens].label.toLowerCase()} translation is not supported by the available treatment-horizon evidence.`
      : `${ACTION_SPACE_LENSES[view.lens].label} is not estimable from the available patient baseline and endpoint evidence.`;
    return { svg: '', positions: new Map(), unavailable: horizonCopy };
  }
  const vals = plotted.map(({ metric }) => metric);
  const loB = Math.min(...vals.map((v) => v.lo));
  const hiB = Math.max(...vals.map((v) => v.hi));
  const { dmin, dmax, ticks } = niceDomain(loB, hiB);
  const yOf = view.lens === 'nnt'
    ? (v) => Y_TOP + ((v - dmin) / (dmax - dmin)) * (Y_BOT - Y_TOP)
    : (v) => Y_BOT - ((v - dmin) / (dmax - dmin)) * (Y_BOT - Y_TOP);
  const bandW = (X_R - X_L) / CONF_BANDS.length;
  const parts = [];
  const lens = ACTION_SPACE_LENSES[view.lens];
  parts.push(`<svg viewBox="0 0 720 ${SVG_H}" role="img" aria-label="${esc(`${domain.title} actions, ${laneDef.label} lane, ${['metabolic', 'kidney'].includes(domain.id) && view.lens === 'relative' ? 'source-study' : `${view.horizon}-year`} ${lens.label.toLowerCase()} view. Y axis: ${lens.axis}, scale ${dmin} to ${dmax}. X axis: ${view.baselineModel === 'mesa' ? 'exploratory projection confidence' : 'ARR V1 matrix confidence bands'}.`)}">`);
  for (let b = 1; b < CONF_BANDS.length; b++) {
    const x = X_L + b * bandW;
    parts.push(`<line class="rs-band" x1="${x.toFixed(1)}" y1="${Y_TOP}" x2="${x.toFixed(1)}" y2="${Y_BOT}"></line>`);
  }
  for (const t of ticks) {
    const cls = t === 0 ? 'rs-zero' : 'rs-grid';
    parts.push(`<line class="${cls}" x1="${X_L}" y1="${yOf(t).toFixed(1)}" x2="${X_R}" y2="${yOf(t).toFixed(1)}"></line>`);
  }
  parts.push(`<line class="rs-axis" x1="${X_L}" y1="${Y_TOP}" x2="${X_L}" y2="${Y_BOT}"></line>`);
  parts.push(`<line class="rs-axis" x1="${X_L}" y1="${Y_BOT}" x2="${X_R}" y2="${Y_BOT}"></line>`);
  for (const t of ticks) {
    parts.push(`<text class="rs-tick rs-tick-y" x="${X_L - 8}" y="${(yOf(t) + 4).toFixed(1)}">${t}</text>`);
  }
  CONF_BANDS.forEach((band, b) => {
    parts.push(`<text class="rs-tick" x="${(X_L + b * bandW + bandW / 2).toFixed(1)}" y="${Y_BOT + 20}">${CONF_BAND_LABELS[band]}</text>`);
  });
  parts.push(`<text class="rs-axis-title" x="${((X_L + X_R) / 2).toFixed(1)}" y="${Y_BOT + 44}">${view.baselineModel === 'mesa' ? 'Projection confidence' : 'ARR translation confidence'}</text>`);
  parts.push(`<text class="rs-axis-title" x="16" y="${((Y_TOP + Y_BOT) / 2).toFixed(1)}" transform="rotate(-90 16 ${((Y_TOP + Y_BOT) / 2).toFixed(1)})">${esc(lens.axis)}</text>`);
  const positions = new Map();
  for (const { action, metric } of plotted) {
    const { b, lo, hi } = metric;
    const rawConfidence = metric.coordinate?.matrix_confidence ?? action.confidence;
    const band = CONF_BANDS.includes(rawConfidence) ? rawConfidence : 'LOW';
    const mates = plotted.filter(({ action: candidate, metric: candidateMetric }) => {
      const confidence = candidateMetric.coordinate?.matrix_confidence ?? candidate.confidence;
      return (CONF_BANDS.includes(confidence) ? confidence : 'LOW') === band;
    });
    const j = mates.findIndex(({ action: candidate }) => candidate === action);
    const cx = X_L + CONF_BANDS.indexOf(band) * bandW + ((j + 1) / (mates.length + 1)) * bandW;
    const cy = yOf(b);
    positions.set(action.slug, { xPct: (cx / 720) * 100, yPct: (cy / SVG_H) * 100 });
    const crosses = view.lens !== 'nnt' && lo < 0 ? ', interval crosses null' : '';
    const indeterminate = metric.intervalIndeterminate
      ? ', ARR interval crosses no benefit; NNT range indeterminate'
      : '';
    const plottedValue = view.lens === 'relative' ? fmtEffect(action)
      : view.lens === 'arr' ? `ARR ${Number(b.toFixed(1))} percentage points`
        : `NNT ${Math.round(b)}`;
    parts.push(`<g class="rs-mark${metric.intervalIndeterminate ? ' rs-mark-indeterminate' : ''}" data-rs-hover-trigger="${esc(action.slug)}" role="button" tabindex="0" aria-expanded="false" aria-controls="rs-therapy-${esc(action.slug)}" aria-label="${esc(`Open ${action.key} ${action.name} details. ${plottedValue}, matrix confidence ${CONF_BAND_LABELS[band].toLowerCase()}${crosses}${indeterminate}`)}">`);
    if (!metric.intervalIndeterminate) {
      parts.push(`<line class="rs-whisker" x1="${cx.toFixed(1)}" y1="${yOf(hi).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${yOf(lo).toFixed(1)}"></line>`);
      parts.push(`<line class="rs-cap" x1="${(cx - 5).toFixed(1)}" y1="${yOf(hi).toFixed(1)}" x2="${(cx + 5).toFixed(1)}" y2="${yOf(hi).toFixed(1)}"></line>`);
      parts.push(`<line class="rs-cap" x1="${(cx - 5).toFixed(1)}" y1="${yOf(lo).toFixed(1)}" x2="${(cx + 5).toFixed(1)}" y2="${yOf(lo).toFixed(1)}"></line>`);
    }
    parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6"></circle>`);
    parts.push('</g>');
  }
  parts.push('</svg>');
  return { svg: parts.join(''), positions, unavailable: null };
}

function actionCardContent(action, coordinate, horizon = 10, confidenceOverride = null) {
  const confidence = String(confidenceOverride ?? coordinate?.matrix_confidence ?? action.confidence ?? '');
  const confLabel = CONF_BAND_LABELS[confidence]
    ?? (confidence.charAt(0) + confidence.slice(1).toLowerCase().replaceAll('_', ' '));
  let arrLine = action.patientEstimateUnavailable ?? `Absolute benefit not estimable at ${horizon} years`;
  if (coordinate?.coordinate_status === 'materialized'
    && asFinite(coordinate.baseline?.horizon_years) === horizon) {
    const arr = asFinite(coordinate.patient_coordinate?.arr);
    const nnt = asFinite(coordinate.patient_coordinate?.nnt);
    if (arr !== null) {
      arrLine = `ARR ${Number((arr * 100).toFixed(1))} percentage points`;
      if (nnt !== null) arrLine += ` · NNT ${Math.round(nnt)}`;
    }
  }
  return { confLabel, arrLine };
}

function hoverCard(action, coordinate, pos, view) {
  const { confLabel, arrLine } = actionCardContent(
    action,
    coordinate,
    view.horizon,
    view.lens === 'relative' ? action.confidence : null,
  );
  const classes = ['rs-hovercard'];
  if (pos.xPct > 62) classes.push('flip-x');
  if (pos.yPct < 34) classes.push('below');
  return `<div class="${classes.join(' ')}" data-rs-hover="${esc(action.slug)}" style="left:${pos.xPct.toFixed(2)}%;top:${pos.yPct.toFixed(2)}%">`
    + `<div class="rs-arr-key">${esc(`${action.key} · ${action.name}`)}</div>`
    + `<div class="rs-hover-effect">${esc(fmtEffect(action))} · ${esc(confLabel)} ${action.patientEstimateUnavailable ? 'source' : 'translation'} confidence</div>`
    + `<div class="rs-hover-arr">${esc(`${arrLine}${view.lens === 'nnt' && nntRangeIsIndeterminate(coordinate) ? ' · NNT range indeterminate' : ''}`)}</div>`
    + '</div>';
}

function nntRangeIsIndeterminate(coordinate) {
  return (coordinate?.interval_scenarios ?? []).some((scenario) => {
    const arr = asFinite(scenario?.arr);
    return arr === null || arr <= 0 || asFinite(scenario?.nnt) === null;
  });
}

function therapyDisclosure(action, coordinate, horizon, lens, methodNote = '') {
  const axisNote = action.projection
    ? 'Exploratory competing-risk reconstruction, not a validated lifetime treatment model. The central estimate assumes sustained treatment effect. Relative reduction, absolute reduction and NNT are derived from the same cumulative-incidence projections.'
    : lens === 'relative'
    ? 'Relative benefit = (1 minus HR or RR) x 100. The estimate comes from intervention evidence and is not extended by changing the baseline-risk horizon.'
    : lens === 'arr'
      ? 'Absolute risk reduction combines the selected-horizon baseline risk with the intervention effect only where endpoint and horizon translation are supported.'
      : 'NNT is the reciprocal of absolute risk reduction. Lower values indicate greater estimated benefit; unavailable translations remain unplotted.';
  const { confLabel, arrLine } = actionCardContent(
    action,
    coordinate,
    horizon,
    lens === 'relative' ? action.confidence : null,
  );
  const estimateLine = `${arrLine}${lens === 'nnt' && nntRangeIsIndeterminate(coordinate)
    ? ' · NNT range indeterminate because the ARR interval crosses no benefit'
    : ''}`;
  return `<details class="rs-therapy" id="rs-therapy-${esc(action.slug)}" data-rs-therapy="${esc(action.slug)}">
    <summary>
      <span class="rs-therapy-identity"><span class="rs-key-code">${esc(action.key)}</span><strong>${esc(action.name)}</strong></span>
      <span class="rs-therapy-effect">${esc(fmtEffect(action))}</span>
      <span class="rs-therapy-confidence">${esc(confLabel)} ${action.patientEstimateUnavailable ? 'source ' : ''}confidence</span>
    </summary>
    <div class="rs-therapy-card">
      <dl>
        <div><dt>Relative effect</dt><dd>${esc(fmtEffect(action))}</dd></div>
        ${action.sourceEffect ? `<div><dt>Source effect</dt><dd>${esc(fmtEffect(action.sourceEffect))}</dd></div>` : ''}
        ${coordinate?.baseline?.risk_basis ? `<div><dt>Risk basis</dt><dd>${coordinate.baseline.risk_basis === 'modified' ? 'Modified' : 'Base'} · ${esc(percent(coordinate.baseline.probability))} at ${horizon} years</dd></div>` : ''}
        <div><dt>Patient estimate</dt><dd>${esc(estimateLine)}</dd></div>
        <div><dt>Method</dt><dd>${esc([axisNote, methodNote, coordinate?.baseline?.risk_basis === 'modified' ? 'Uses the displayed shared-multiplier risk scenario; source treatment effects are unchanged.' : ''].filter(Boolean).join(' '))}</dd></div>
        ${projectionDisclosure(action, coordinate, horizon)}
        <div><dt>Evidence contrast</dt><dd>${esc(action.contrast)}</dd></div>
        ${action.sourceUrl ? `<div><dt>Study</dt><dd><a href="${esc(action.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(action.sourceTitle)}</a> · ${esc(action.sourceLocator)} · ${esc(action.followUp)}</dd></div><div><dt>Study endpoint</dt><dd>${esc(action.endpoint)}</dd></div><div><dt>Study population</dt><dd>${esc(action.population)}</dd></div>` : ''}
        ${action.gradingNote ? `<div><dt>${esc(action.gradingLabel ?? 'Grading')}</dt><dd>${esc(action.gradingNote)}</dd></div>` : ''}
      </dl>
    </div>
  </details>`;
}

function projectionDisclosure(action, coordinate, horizon) {
  if (!action.projection) return '';
  const baseline = coordinate.baseline.probability;
  const rows = action.projection.scenarios.map((s) => {
    const label = { sustained: 'Sustained effect', waning: 'Wanes over 5 years after follow-up', stopped: 'No further hazard effect after follow-up' }[s.duration];
    const nnt = s.arr > 0 ? Math.ceil(1 / s.arr) : 'No benefit';
    return `<tr><th scope="row">${label}</th><td>${percent(baseline - s.arr, 2)}</td><td>${Number((s.arr * 100).toFixed(2))} pp</td><td>${nnt}</td></tr>`;
  }).join('');
  if (action.mesaProjection) return `<div class="rs-view-note"><dt>10-year scenarios</dt><dd class="rs-baselines-scroll"><table class="rs-baseline-table"><thead><tr><th>Assumption</th><th>Treated risk</th><th>Absolute reduction</th><th>NNT</th></tr></thead><tbody>${rows}</tbody></table></dd></div><div><dt>Projection assumptions</dt><dd>A constant coronary-event hazard reproduces the selected MESA 10-year risk. Source hazard ratios act on that hazard; risk ratios are calibrated at study follow-up. No competing-death adjustment or 30-year projection is added. ${esc(action.durationNote ?? '')}</dd></div><div><dt>Range definition</dt><dd>Source interval endpoints and sustained, waning and stopped-effect scenarios. This is not a confidence interval and excludes baseline-estimation and endpoint-transport uncertainty.</dd></div>`;
  return `<div class="rs-view-note"><dt>${horizon}-year scenarios</dt><dd class="rs-baselines-scroll"><table class="rs-baseline-table"><thead><tr><th>Assumption</th><th>Treated risk</th><th>Absolute reduction</th><th>NNT</th></tr></thead><tbody>${rows}</tbody></table></dd></div>
    <div><dt>Projection assumptions</dt><dd>Event hazards are calibrated to both displayed 10- and 30-year baseline risks, with constant hazards within each interval. Competing-death hazards use 0.75 times age- and sex-specific 2021 US all-cause mortality, with 0.50 and 1.00 sensitivity scenarios. This is an assumed proxy, not an identified non-CVD mortality model. Treatment is assumed not to change competing mortality. Source HRs act on event hazards; source risk ratios are calibrated at the stated follow-up anchor; the CTT rate ratio approximates a hazard multiplier. ${esc(action.durationNote ?? '')}</dd></div>
    <div><dt>Range definition</dt><dd>The plotted range combines source interval endpoints with sustained, waning and stopped effects; alternative front- and back-loaded hazard shapes; and mortality scenarios. It is not a 95% confidence interval. It excludes baseline-estimation uncertainty and does not establish population or endpoint transport. Calibration to PREVENT is not external validation. Trial survival-curve fitting and long-term external validation remain outstanding.</dd></div>
    <div><dt>Method references</dt><dd><a href="${PROJECTION_METHOD_URL}" target="_blank" rel="noopener noreferrer">NICE extrapolation guidance</a> · <a href="${MORTALITY_SOURCE.url}" target="_blank" rel="noopener noreferrer">CDC 2021 life tables</a></dd></div>`;
}

function projectionCaption(lane) {
  return lane.actions.some((action) => action.projection)
    ? '<div class="rs-lane-label"><span>Exploratory projection · Sustained effect · Scenario ranges</span></div>' : '';
}

function normalizedActionId(value) {
  return String(value ?? '').trim().toLowerCase().replaceAll('-', '_');
}

function riskArrCoordinates(model) {
  return Array.isArray(model?.actionMap?.riskArrCoordinates)
    ? model.actionMap.riskArrCoordinates
    : [];
}

const BASELINE_BINDINGS = {
  'cardiovascular:ASCVD events': { targetId: 'PREVENT_ASCVD_FIRST_EVENT' },
  'cardiovascular:Total CVD': { targetId: 'PREVENT_TOTAL_CVD_FIRST_EVENT' },
  'cardiovascular:HF prevention': { targetId: 'PREVENT_HF_FIRST_INCIDENT_EVENT' },
  'metabolic:Incident type 2 diabetes': { targetId: 'INCIDENT_T2DM' },
};

function compatibleBaseline(model, domain, lane, horizon = 10) {
  const binding = BASELINE_BINDINGS[`${domain?.id}:${lane?.label}`];
  if (!binding) return null;
  return (model?.risk ?? []).find((row) =>
    row?.target_id === binding.targetId
    && asFinite(row?.horizon_years) === horizon
    && asFinite(row?.probability) !== null
  ) ?? null;
}

function coordinateForAction(model, action) {
  const slug = normalizedActionId(action?.slug);
  return riskArrCoordinates(model).find((coordinate) =>
    normalizedActionId(coordinate?.native_action_id) === slug
  ) ?? null;
}

function derivedPatientCoordinate(model, domain, lane, action, horizon = 10) {
  const baseline = compatibleBaseline(model, domain, lane, horizon);
  const probability = asFinite(baseline?.probability);
  const horizonYears = asFinite(baseline?.horizon_years);
  if (probability === null || probability <= 0) return null;
  const relativeBenefit = benefit(action);
  const scenario = (name, benefitPercent) => {
    const arr = probability * (benefitPercent / 100);
    return { scenario: name, arr, nnt: arr > 0 ? Math.ceil(1 / arr) : null };
  };
  const central = scenario('central', relativeBenefit.b);
  return {
    native_action_id: action.slug,
    assigned_target_id: baseline.target_id,
    coordinate_status: 'materialized',
    baseline: { probability, horizon_years: horizonYears,
      ...(domain.id === 'cardiovascular' ? { risk_basis: model.chartRiskBasis ?? 'base' } : {}) },
    patient_coordinate: { arr: central.arr, nnt: central.nnt },
    interval_scenarios: [
      scenario('conservative', relativeBenefit.lo),
      central,
      scenario('optimistic', relativeBenefit.hi),
    ],
    matrix_confidence: action.projectionConfidence ?? (horizon > 10
      ? ({ HIGH: 'MODERATE', MODERATE: 'LOW', LOW: 'VERY_LOW' }[action.confidence] ?? 'VERY_LOW')
      : action.confidence),
    transport_disclosure: horizon > 10
      ? 'Endpoint, population, and 30-year horizon transport are indirect'
      : 'Endpoint and population transport are indirect',
  };
}

function patientCoordinateForAction(model, domain, lane, action, horizon = 10) {
  if (action.patientEstimateUnavailable) return null;
  if (action.projectionCoordinate) return action.projectionCoordinate;
  const governed = coordinateForAction(model, action);
  if (governed?.coordinate_status === 'materialized'
    && asFinite(governed.baseline?.horizon_years) === horizon) return governed;
  const derived = derivedPatientCoordinate(model, domain, lane, action, horizon);
  if (derived) return derived;
  return governed?.coordinate_status === 'materialized' ? null : governed;
}

function asFinite(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function percent(value, digits = 1) {
  const number = asFinite(value);
  return number === null ? null : `${Number((number * 100).toFixed(digits))}%`;
}

const STATE_LABELS = {
  calculated: null,
  not_applicable: 'Not applicable',
  model_unavailable: 'Model unavailable',
  directional_score_unavailable: 'Directional only',
  blocked_missing_inputs: 'Missing inputs',
  blocked_invalid_inputs: 'Invalid inputs',
};

const DOMAIN_RUNTIME_KEYS = {
  cardiovascular: 'cardiovascular',
  metabolic: 'metabolic',
  kidney: 'kidney',
  neurologic: 'neuro',
  cancer: 'cancer',
};

const PREVENT_INPUT_LABELS = {
  age: 'age',
  sex: 'sex at birth',
  total_cholesterol: 'total cholesterol',
  hdl_cholesterol: 'HDL-C',
  systolic_bp: 'systolic BP',
  bmi: 'BMI',
  egfr: 'eGFR',
  diabetes: 'diabetes',
  current_smoker: 'smoking status',
  blood_pressure_medication: 'BP medication',
  statin: 'statin use',
  known_ascvd: 'known ASCVD',
  known_heart_failure: 'known heart failure',
  uacr: 'UACR',
  hba1c: 'HbA1c',
  fasting_plasma_glucose: 'fasting plasma glucose',
  cvd_history: 'CVD history',
  hypertension_treatment: 'hypertension treatment',
  treated_hypertension: 'treated hypertension',
  ever_smoker: 'smoking history',
  current_smoking: 'smoking status',
  pcos: 'PCOS',
  copd: 'COPD',
  psa: 'PSA',
};

const BASELINE_MODEL_LABELS = {
  cardiovascular: { name: 'PREVENT', context: '2026 guidelines' },
  metabolic: { name: 'QDiabetes / severity vector', context: 'specification 3.0' },
  kidney: { name: 'CKD-PC / KFRE', context: 'specification 4.0' },
  neurologic: { name: 'Aleron dementia model', context: 'pre-production' },
  cancer: { name: 'Site-specific models', context: 'no composite score' },
};

const LANE_APPLICABILITY_TARGETS = {
  'cancer:Breast cancer incidence': [
    'BREAST_CANCER_INCIDENCE_10Y',
    'BREAST_CANCER_INCIDENCE_LIFETIME',
    'BREAST_CANCER_INCIDENCE',
  ],
};

function domainRiskRows(model, domainId) {
  const domainKey = DOMAIN_RUNTIME_KEYS[domainId] ?? domainId;
  return (model?.risk ?? []).filter((row) => row?.domain === domainKey && row?.target_id);
}

function exactDementiaPlaceholder(rows) {
  return rows.find((row) =>
    row.target_id === 'DEMENTIA_INCIDENCE'
    && row.model_id === 'aleron_placeholder_dementia_10y.v1'
    && row.model_class === 'placeholder_preproduction'
    && asFinite(row.horizon_years) === 10
  ) ?? null;
}

function matchingRiskRow(rows, targetIds, horizon) {
  const ids = Array.isArray(targetIds) ? targetIds : [targetIds];
  return rows.find((row) => ids.includes(row.target_id)
    && (horizon === undefined || asFinite(row.horizon_years) === horizon)) ?? null;
}

function rowState(row) {
  return row?.state ?? row?.calculation_state ?? null;
}

function calculatedRiskRows(model, domainId) {
  return domainRiskRows(model, domainId).filter((row) => asFinite(row.probability) !== null);
}

function laneIsApplicable(model, domain, lane) {
  const targetIds = LANE_APPLICABILITY_TARGETS[`${domain.id}:${lane.label}`];
  if (!targetIds) return true;
  const rows = domainRiskRows(model, domain.id).filter((row) => targetIds.includes(row.target_id));
  return rows.length === 0 || !rows.every((row) => rowState(row) === 'not_applicable');
}

function rowResult(row) {
  if (!row) return { text: 'Not calculated', reason: '', cls: 'rs-baseline-unavailable' };
  const probability = asFinite(row.probability);
  const officialDisplayPercent = asFinite(row.official_display_percent);
  if (probability !== null) {
    return {
      text: officialDisplayPercent === null ? percent(probability) : `${officialDisplayPercent}%`,
      reason: '',
      cls: '',
    };
  }
  const state = rowState(row);
  const reason = row.not_applicable_reason ?? row.unavailable_reason ?? row.blocked_reason ?? '';
  return {
    text: STATE_LABELS[state] ?? String(state ?? 'Not calculated').replaceAll('_', ' '),
    reason,
    cls: state === 'not_applicable'
      ? 'rs-baseline-not-applicable'
      : String(state ?? '').startsWith('blocked_') ? 'rs-baseline-blocked' : 'rs-baseline-unavailable',
  };
}

function resultCell(row, { discloseReason = false, colspan = 1 } = {}) {
  const result = rowResult(row);
  const reason = result.reason ? `<span class="rs-state-reason">${esc(result.reason)}</span>` : '';
  const content = reason && discloseReason
    ? `<details class="rs-result-detail"><summary>${esc(result.text)}</summary>${reason}</details>`
    : esc(result.text) + reason;
  return `<td class="rs-baseline-value"${colspan > 1 ? ` colspan="${colspan}"` : ''}>${content}</td>`;
}

function baselineRow(cells, row) {
  const cls = rowResult(row).cls;
  return `<tr${cls ? ` class="${cls}"` : ''}>${cells}${resultCell(row, { discloseReason: true })}</tr>`;
}

function modelIdentity(label) {
  return esc(label);
}

function baselineTable(model, domain) {
  const rows = domainRiskRows(model, domain.id);
  const table = (headers, body) => `<div class="rs-baselines-scroll"><table class="rs-baselines">
      <thead><tr>${headers.map((header) => `<th scope="col"${/^(?:2|5|10|30)-year(?: modified)?$/.test(header) ? ' class="rs-baseline-number-head"' : ''}>${esc(header)}</th>`).join('')}</tr></thead>
      <tbody>${body}</tbody></table></div>`;

  if (domain.id === 'cardiovascular') {
    const definitions = [
      ['Total CVD', 'PREVENT_TOTAL_CVD_FIRST_EVENT'],
      ['ASCVD first event', 'PREVENT_ASCVD_FIRST_EVENT'],
      ['Heart failure first event', 'PREVENT_HF_FIRST_INCIDENT_EVENT'],
    ];
    const { totalFactor } = cardiovascularModifierValues(model);
    const modifiedCell = (row) => {
      const probability = asFinite(row?.probability);
      const value = probability !== null && probability >= 0 && probability <= 1 && totalFactor !== null
        ? percent(Math.min(1, probability * totalFactor)) : 'Not available';
      return `<td class="rs-baseline-value rs-baseline-modified">${esc(value)}</td>`;
    };
    const body = definitions.map(([label, targetId]) => {
      const at10 = matchingRiskRow(rows, targetId, 10);
      const at30 = matchingRiskRow(rows, targetId, 30);
      return `<tr><td>${esc(label)}</td>${resultCell(at10)}${modifiedCell(at10)}${resultCell(at30)}${modifiedCell(at30)}</tr>`;
    }).join('');
    return `<div class="rs-baselines-scroll"><table class="rs-baselines rs-baselines-grouped">
      <colgroup><col><col class="rs-baseline-number-column"><col class="rs-baseline-number-column"><col class="rs-baseline-group-start"><col class="rs-baseline-number-column"></colgroup>
      <thead><tr><th scope="col">Endpoint</th><th scope="col">10-year</th><th scope="col">Modified</th><th scope="col" class="rs-baseline-group-head">30-year</th><th scope="col">Modified</th></tr></thead>
      <tbody>${body}</tbody></table></div>`;
  }

  if (domain.id === 'kidney') {
    const stageA = matchingRiskRow(rows, 'INCIDENT_CKD_EGFR_BELOW_60', 5);
    const stageB2 = matchingRiskRow(rows, 'KIDNEY_FAILURE_KRT_FIRST_EVENT', 2);
    const stageB5 = matchingRiskRow(rows, 'KIDNEY_FAILURE_KRT_FIRST_EVENT', 5);
    const at2 = rowResult(stageB2), at5 = rowResult(stageB5);
    const sameLimitation = at2.reason && at2.reason === at5.reason && at2.text === at5.text && at2.cls === at5.cls;
    const kidneyFailure = sameLimitation
      ? resultCell(stageB2, { discloseReason: true, colspan: 2 })
      : resultCell(stageB2, { discloseReason: true }) + resultCell(stageB5, { discloseReason: true });
    return table(['Stage / model', 'Endpoint', '2-year', '5-year'],
      `<tr${rowResult(stageA).cls ? ` class="${rowResult(stageA).cls}"` : ''}><td>A · CKD-PC</td><td>Incident CKD (eGFR &lt;60 mL/min/1.73m²)</td><td class="rs-baseline-value rs-baseline-na">N/A</td>${resultCell(stageA, { discloseReason: true })}</tr>`
      + `<tr${rowResult(stageB2).cls || rowResult(stageB5).cls ? ` class="${rowResult(stageB2).cls || rowResult(stageB5).cls}"` : ''}><td>B · KFRE</td><td>Kidney failure / KRT</td>${kidneyFailure}</tr>`);
  }

  if (domain.id === 'metabolic') {
    const gate1 = matchingRiskRow(rows, 'INCIDENT_T2DM', 10);
    const gate2 = matchingRiskRow(rows, 'METABOLIC_SEVERITY_VECTOR');
    const variant = gate1?.model_variant ? ` variant ${gate1.model_variant}` : '';
    return table(['Model', 'Endpoint', 'Horizon', 'Result'],
      baselineRow(`<td>QDiabetes-2018${esc(variant)}</td><td>Incident type 2 diabetes</td><td class="rs-baseline-horizon">10 years</td>`, gate1)
      + baselineRow('<td>Severity vector</td><td>Established diabetes severity</td><td class="rs-baseline-horizon">No risk horizon</td>', gate2));
  }

  if (domain.id === 'neurologic') {
    const dementia = exactDementiaPlaceholder(rows);
    return table(['Model / method', 'Endpoint', 'Horizon', 'Result'],
      baselineRow(`<td>${modelIdentity('Aleron dementia model')}</td><td>Dementia incidence</td><td class="rs-baseline-horizon">10 years</td>`, dementia));
  }

  const cancerDefinitions = [
    ['Breast', 'Tyrer–Cuzick / IBIS', 'Incidence', '10 years', ['BREAST_CANCER_INCIDENCE_10Y', 'BREAST_CANCER_INCIDENCE'], 10, false],
    ['Breast', 'Tyrer–Cuzick / IBIS', 'Incidence', 'Lifetime', 'BREAST_CANCER_INCIDENCE_LIFETIME', null, false],
    ['Lung', 'PLCOm2012', 'Incidence', '6 years', 'LUNG_CANCER_INCIDENCE', 6, false],
    ['Colorectal', 'Aleron colorectal model', 'Incidence', '10 years', 'COLORECTAL_CANCER_INCIDENCE', 10, true],
    ['Prostate', 'PBCG', 'No cancer on biopsy', 'Not time-based', 'PROSTATE_NO_CANCER_BIOPSY_DETECTION', null, false],
    ['Prostate', 'PBCG', 'Low-grade cancer on biopsy', 'Not time-based', 'PROSTATE_LOW_GRADE_CANCER_BIOPSY_DETECTION', null, false],
    ['Prostate', 'PBCG', 'High-grade cancer on biopsy', 'Not time-based', 'PROSTATE_HIGH_GRADE_CANCER_BIOPSY_DETECTION', null, false],
  ];
  return table(['Site', 'Model / method', 'Endpoint', 'Horizon', 'Result'], cancerDefinitions.map(
    ([site, method, estimand, horizonLabel, targetId, horizon, placeholder]) => {
      const row = matchingRiskRow(rows, targetId, horizon);
      return baselineRow(`<td>${esc(site)}</td><td>${modelIdentity(method, placeholder)}</td><td>${esc(estimand)}</td><td class="rs-baseline-horizon">${esc(horizonLabel)}</td>`, row);
    }
  ).join(''));
}

// Each result the baseline tables above can give, named by its model, its endpoint and its
// horizon in the tables' own words, with the row each table reads.
const BASELINE_RESULTS = [
  ['prevent-total-cvd-10y', 'cardiovascular', 'PREVENT Total CVD, 10-year', 'PREVENT_TOTAL_CVD_FIRST_EVENT', 10],
  ['prevent-ascvd-10y', 'cardiovascular', 'PREVENT ASCVD first event, 10-year', 'PREVENT_ASCVD_FIRST_EVENT', 10],
  ['prevent-hf-10y', 'cardiovascular', 'PREVENT Heart failure first event, 10-year', 'PREVENT_HF_FIRST_INCIDENT_EVENT', 10],
  ['prevent-total-cvd-30y', 'cardiovascular', 'PREVENT Total CVD, 30-year', 'PREVENT_TOTAL_CVD_FIRST_EVENT', 30],
  ['prevent-ascvd-30y', 'cardiovascular', 'PREVENT ASCVD first event, 30-year', 'PREVENT_ASCVD_FIRST_EVENT', 30],
  ['prevent-hf-30y', 'cardiovascular', 'PREVENT Heart failure first event, 30-year', 'PREVENT_HF_FIRST_INCIDENT_EVENT', 30],
  ['ckd-pc-incident-ckd-5y', 'kidney', 'CKD-PC Incident CKD (eGFR <60 mL/min/1.73m²), 5-year', 'INCIDENT_CKD_EGFR_BELOW_60', 5],
  ['kfre-kidney-failure-2y', 'kidney', 'KFRE Kidney failure / KRT, 2-year', 'KIDNEY_FAILURE_KRT_FIRST_EVENT', 2],
  ['kfre-kidney-failure-5y', 'kidney', 'KFRE Kidney failure / KRT, 5-year', 'KIDNEY_FAILURE_KRT_FIRST_EVENT', 5],
  ['qdiabetes-10y', 'metabolic', 'QDiabetes-2018 Incident type 2 diabetes, 10 years', 'INCIDENT_T2DM', 10],
  ['dementia-10y', 'neurologic', 'Aleron dementia model Dementia incidence, 10 years', null, 10],
  ['tyrer-cuzick-breast-10y', 'cancer', 'Tyrer-Cuzick / IBIS Breast cancer incidence, 10 years', ['BREAST_CANCER_INCIDENCE_10Y', 'BREAST_CANCER_INCIDENCE'], 10],
  ['tyrer-cuzick-breast-lifetime', 'cancer', 'Tyrer-Cuzick / IBIS Breast cancer incidence, Lifetime', 'BREAST_CANCER_INCIDENCE_LIFETIME', null],
  ['plcom2012-lung-6y', 'cancer', 'PLCOm2012 Lung cancer incidence, 6 years', 'LUNG_CANCER_INCIDENCE', 6],
  ['colorectal-10y', 'cancer', 'Aleron colorectal model Colorectal cancer incidence, 10 years', 'COLORECTAL_CANCER_INCIDENCE', 10],
  ['pbcg-no-cancer', 'cancer', 'PBCG Prostate, no cancer on biopsy', 'PROSTATE_NO_CANCER_BIOPSY_DETECTION', null],
  ['pbcg-low-grade', 'cancer', 'PBCG Prostate, low-grade cancer on biopsy', 'PROSTATE_LOW_GRADE_CANCER_BIOPSY_DETECTION', null],
  ['pbcg-high-grade', 'cancer', 'PBCG Prostate, high-grade cancer on biopsy', 'PROSTATE_HIGH_GRADE_CANCER_BIOPSY_DETECTION', null],
];

// The risk engine's row a baseline result is read from.
function baselineResultRow(model, [, domain, , targets, horizon]) {
  const rows = domainRiskRows(model, domain);
  return domain === 'neurologic' ? exactDementiaPlaceholder(rows) : matchingRiskRow(rows, targets, horizon);
}

// The risk engine's row each baseline result is read from, by the result's id: Assessment &
// Plan names a risk result by its engine row and prints it as this table does (planInput.js).
export function baselineResultRows(model) {
  return new Map(BASELINE_RESULTS.flatMap((entry) => {
    const row = baselineResultRow(model, entry);
    return asFinite(row?.probability) === null ? [] : [[entry[0], row]];
  }));
}

// Each risk model's result as Modeling states it in its baseline table: only the results
// calculated, each as the table writes it.
export function baselineResults(model, { includeInputs = false } = {}) {
  return BASELINE_RESULTS.flatMap((entry) => {
    const [id, domain, label] = entry;
    const row = baselineResultRow(model, entry);
    if (asFinite(row?.probability) === null) return [];
    const inputs = includeInputs ? Object.entries(row.input_provenance?.fields ?? {}).map(([key, path]) => ({ key, value: modelInputValue(model, path, key) })).filter(input => input.value !== 'Not recorded') : null;
    return [{ id, domain, label, value: rowResult(row).text, ...(inputs ? { inputs } : {}) }];
  });
}

function modelInputValue(model, path, key) {
  const recorded = String(path).split('.').reduce((value, part) =>
    value && typeof value === 'object' && Object.hasOwn(value, part) ? value[part] : undefined,
  model.raw?.patient_packet);
  const value = recorded && typeof recorded === 'object' ? recorded.value : recorded;
  if (value === null || value === undefined || value === '') return 'Not recorded';
  if (typeof value === 'boolean') return `${value ? 'Yes' : 'No'}`;
  if (typeof value !== 'number' && typeof value !== 'string') return 'Not recorded';
  // A unit that only names the kind of value ("category") is not said.
  const named = recorded?.units ?? recorded?.unit ?? (key === 'age' ? 'years' : '');
  const units = ['boolean', 'category'].includes(named) ? '' : named;
  // A result keeps the precision its lab reported; a percentage takes no space.
  const shown = resultText(value, key);
  return `${shown !== String(value) ? shown : formatClinicalNumber(value, units)}${units ? `${units === '%' ? '' : ' '}${unitText(units)}` : ''}`;
}

// The value an input path names in the record, for reading its source.
function modelInputRecord(model, path) {
  return String(path).split('.').reduce((value, part) =>
    value && typeof value === 'object' && Object.hasOwn(value, part) ? value[part] : undefined,
  model.raw?.patient_packet);
}

function modelInputReference(model, path, key) {
  // Display references only; these never change PREVENT inputs or eligibility.
  const references = {
    total_cholesterol: { reference: '<200', units: 'mg/dL' },
    systolic_bp: { reference: '<120', units: 'mmHg' },
    bmi: { reference: '18.5 to <25', units: 'kg/m²' },
    egfr: { reference: '≥90', units: 'mL/min/1.73m²' },
    uacr: { reference: '<30', units: 'mg/g' },
    hba1c: { reference: '<5.7', units: '%' },
    fasting_plasma_glucose: { reference: '70-99', units: 'mg/dL' },
  };
  const recordedSex = model.raw?.patient_packet?.demographics?.sex_at_birth;
  const sex = recordedSex?.value ?? recordedSex;
  if (sex === 'male' || sex === 'female') {
    references.hdl_cholesterol = { reference: sex === 'male' ? '≥40' : '≥50', units: 'mg/dL' };
  }
  const definition = references[key];
  if (!definition) return '';
  const recorded = String(path).split('.').reduce((value, part) =>
    value && typeof value === 'object' && Object.hasOwn(value, part) ? value[part] : undefined,
  model.raw?.patient_packet);
  const measurement = recorded && typeof recorded === 'object'
    ? { ...recorded, units: recorded.units ?? recorded.unit }
    : recorded == null ? null : { value: recorded };
  return modifierReference(measurement, { ...definition, referenceLabel: 'Reference' })
    .replace(/^Reference: /, '');
}

function baselineModelSelector(selected) {
  return `<div class="amd-segmented rs-segmented rs-baseline-switch" role="group" aria-label="Baseline risk model" style="--segment-count:2;--segment-index:${selected === 'mesa' ? 1 : 0}">${[['prevent', 'PREVENT'], ['mesa', 'MESA']].map(([id, label]) => `<button type="button" data-rs-baseline-model="${id}" aria-pressed="${selected === id}">${label}</button>`).join('')}</div>`;
}

function mesaInputsPanel(result) {
  const names = { white: 'White', chinese: 'Chinese American', black: 'African American', hispanic: 'Hispanic', male: 'Male', female: 'Female' };
  const rows = MESA_FIELDS.map(([key, label, type, reference]) => {
    const value = result.inputs[key];
    const field = value === null || value === undefined || value === '' ? 'Not recorded'
      : type === 'boolean' ? (value ? 'Yes' : 'No')
      : Array.isArray(type) ? (names[value] ?? value)
      : `${value} ${type}`;
    const clinicalReference = ['age', 'sex', 'ethnicity', 'lipidMedication', 'bpMedication'].includes(key) ? '' : key === 'knownCvd' ? 'No' : reference;
    return `<tr><th scope="row">${esc(label)}</th><td>${esc(field)}</td><td class="rs-input-reference">${esc(clinicalReference)}</td></tr>`;
  }).join('');
  return `<div class="rs-baselines-scroll"><table aria-label="MESA model inputs"><thead><tr><th scope="col">Input</th><th scope="col">Value</th><th scope="col">Reference</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function mesaBaselineHeading() {
  return `<div class="rs-model-baseline"><div class="rs-model-heading"><div class="rs-model-identity"><h3>Baseline risk</h3>${baselineModelSelector('mesa')}</div><button type="button" class="rs-model-inputs-toggle amd-button" data-variant="secondary" data-size="compact" data-rs-model-inputs-toggle aria-expanded="false" aria-controls="rs-mesa-inputs">Details</button></div></div>`;
}

function mesaBaselineTable(result, factor) {
  const modified = result.probability === null || factor === null ? null : Math.min(1, result.probability * factor);
  const hasCac = result.inputs.cac !== null && result.inputs.cac !== undefined && result.inputs.cac !== '';
  return `<div class="rs-baselines-scroll"><table class="rs-baselines rs-baselines-grouped rs-mesa-baseline" aria-label="MESA baseline risk"><colgroup><col><col class="rs-baseline-number-column"><col class="rs-baseline-number-column"></colgroup><thead><tr><th>Endpoint</th><th>10-year</th><th>Modified</th></tr></thead><tbody><tr><td>Coronary heart disease <span class="rs-mesa-cac">${hasCac ? 'With CAC' : 'Without CAC'}</span></td><td class="rs-baseline-value">${result.probability === null ? 'Pending' : percent(result.probability)}</td><td class="rs-baseline-value">${modified === null ? 'Pending' : percent(modified)}</td></tr></tbody></table></div>
    ${result.reason ? `<p class="rs-mesa-status">${esc(result.reason)}</p>` : ''}
    <div id="rs-mesa-inputs" class="rs-model-inputs-panel" hidden>
    ${mesaInputsPanel(result)}
    <div class="rs-mesa-method"><dl>
      <div><dt>Source</dt><dd><a href="${MESA_SOURCE}" target="_blank" rel="noopener noreferrer">McClelland 2015 · MESA CHD equation, Table 2</a></dd></div>
      <div><dt>Endpoint</dt><dd>Myocardial infarction, resuscitated cardiac arrest, coronary death, or angina with revascularization. 10-year horizon only.</dd></div>
      <div><dt>Coronary calcium</dt><dd>${result.withCac !== null ? `Included once in the baseline. Without CAC: ${percent(result.withoutCac)} at 10 years.` : hasCac ? 'Included once when the required inputs are complete.' : 'CAC not recorded. The equation without CAC is active.'}</dd></div>
      <div><dt>Eligibility</dt><dd>Ages 45–85 years without established cardiovascular disease. The published equation uses the four listed race and ethnicity categories; other categories cannot be substituted automatically.</dd></div>
      <div><dt>Modified risk</dt><dd>Existing app multiplier applied to MESA, capped at 100%. These exploratory weights are not part of the published MESA equation.</dd></div>
      ${result.inputs.syntheticCompletion ? '<div><dt>Input assumptions</dt><dd>Fields missing from the record use assumed values; recorded patient facts are unchanged.</dd></div>' : ''}
      <div><dt>Calculation</dt><dd>Published rounded coefficients may differ slightly from the online calculator.</dd></div>
    </dl></div></div>`;
}

function baselineHeading(model, domain, detailsOnly = false) {
  if (domain.id === 'metabolic' || domain.id === 'kidney') return ckmInputs(model, domain.id, detailsOnly ? 'details' : 'heading');
  const rows = domainRiskRows(model, domain.id);
  const preferredRow = domain.id === 'cardiovascular'
    ? matchingRiskRow(rows, 'PREVENT_TOTAL_CVD_FIRST_EVENT', 10)
      ?? rows.find((row) => /prevent/i.test(String(row?.model_id ?? row?.label ?? '')))
    : domain.id === 'neurologic' ? exactDementiaPlaceholder(rows) : null;
  const inputKeys = Object.keys(preferredRow?.input_provenance?.fields ?? {});
  const inputs = inputKeys.map((key) => PREVENT_INPUT_LABELS[key] ?? key.replaceAll('_', ' '));
  const label = BASELINE_MODEL_LABELS[domain.id] ?? { name: domain.title, context: 'model' };
  if (domain.id === 'cardiovascular') {
    const fields = preferredRow?.input_provenance?.fields ?? {};
    const rows = inputKeys.map((key) => `<tr><th scope="row">${esc(PREVENT_INPUT_LABELS[key] ?? key.replaceAll('_', ' '))}</th><td>${esc(modelInputValue(model, fields[key], key))}</td><td class="rs-input-reference">${esc(modelInputReference(model, fields[key], key))}</td><td class="rs-input-source">${esc(inputSource(model, fields[key], modelInputRecord(model, fields[key])))}</td></tr>`).join('');
    const heading = `<div class="rs-model-baseline"><div class="rs-model-heading"><div class="rs-model-identity"><h3>Baseline risk</h3>${baselineModelSelector('prevent')}</div><button type="button" class="rs-model-inputs-toggle amd-button" data-variant="secondary" data-size="compact" data-rs-model-inputs-toggle aria-expanded="false" aria-controls="rs-prevent-inputs">Details</button></div></div>`;
    return detailsOnly ? `<div id="rs-prevent-inputs" class="rs-model-inputs-panel" hidden>${rows ? `<table aria-label="PREVENT model inputs"><thead><tr><th scope="col">Input</th><th scope="col">Value</th><th scope="col">Reference</th><th scope="col">Source</th></tr></thead><tbody>${rows}</tbody></table>` : '<p>Inputs unavailable</p>'}<div class="rs-mesa-method"><dl><div><dt>Model</dt><dd>PREVENT estimates first-event risk for Total CVD, ASCVD and heart failure over 10 and 30 years in people without established cardiovascular disease.</dd></div><div><dt>Modified risk</dt><dd>Modified columns use the unrounded baseline and total multiplier for all three endpoints. This is an illustrative shared-multiplier scenario, not calibrated risk estimates.</dd></div></dl></div></div>` : heading;
  }
  const hasInputs = inputs.length > 0;
  const panelId = `rs-${domain.id}-inputs`;
  if (detailsOnly) return hasInputs ? `<div id="${panelId}" class="rs-model-inputs-panel rs-mesa-method" hidden><dl><div><dt>Recorded inputs</dt><dd>${esc(inputs.join(', '))}</dd></div></dl></div>` : '';
  return `<div class="rs-model-baseline"><div class="rs-model-heading"><div class="rs-model-identity"><h3>Baseline risk</h3><span class="rs-model-separator" aria-hidden="true">|</span><small>${esc(label.context)}</small></div>${hasInputs ? `<button type="button" class="rs-model-inputs-toggle amd-button" data-variant="secondary" data-size="compact" data-rs-model-inputs-toggle aria-expanded="false" aria-controls="${panelId}">Details</button>` : ''}</div></div>`;
}

// PREVENT Total CVD is the first of either registered component target: ASCVD first event
// (NONFATAL_MI, CHD_DEATH, FATAL_STROKE, NONFATAL_STROKE) or incident heart failure
// (INCIDENT_HEART_FAILURE). It is not itself a registry target, so each governed action's
// relationship to it is re-derived here from the action's classified components with the same
// endpoint rules (E5, E1, E2, E3, E4) and read off the same frozen matrix (M1 to M12). Study
// quality is a property of the source and is carried over unchanged. Effects are never touched.
const TOTAL_CVD_TARGET = {
  label: 'Total CVD',
  families: ['MI', 'STROKE', 'CHD_DEATH', 'HF'],
  populationState: { HF_STATE: ['NO_PREVALENT_HF'] },
};
const COMPONENT_FAMILY = {
  NONFATAL_MI: 'MI',
  ACUTE_MI: 'MI',
  'OTHER_EXPLICIT_EVENT:MYOCARDIAL_INFARCTION': 'MI',
  FATAL_STROKE: 'STROKE',
  NONFATAL_STROKE: 'STROKE',
  'OTHER_EXPLICIT_EVENT:STROKE': 'STROKE',
  CHD_DEATH: 'CHD_DEATH',
  INCIDENT_HEART_FAILURE: 'HF',
};
const BROADER_DEATH = new Set(['CV_DEATH']);
const COMPONENT_WORDS = {
  CV_DEATH: 'cardiovascular death, broader than coronary death',
  CORONARY_REVASCULARIZATION: 'coronary revascularization',
  OTHER_ACUTE_CORONARY_SYNDROME: 'other acute coronary syndrome',
  HF_HOSPITALIZATION: 'heart-failure hospitalization',
  URGENT_HF_VISIT_WITH_IV_THERAPY: 'urgent heart-failure visit',
  ALL_CAUSE_DEATH: 'all-cause death',
};
const FAMILY_WORDS = { MI: 'myocardial infarction', STROKE: 'stroke', CHD_DEATH: 'coronary death', HF: 'incident heart failure' };
const MATRIX_CELLS = {
  HIGH: { DIRECT: ['M1', 'HIGH'], SUPERSET_PROXY: ['M2', 'MODERATE'], SUBSET_COMPONENT: ['M3', 'LOW'], PARTIAL_OVERLAP: ['M4', 'LOW'] },
  MODERATE: { DIRECT: ['M5', 'MODERATE'], SUPERSET_PROXY: ['M6', 'MODERATE'], SUBSET_COMPONENT: ['M7', 'LOW'], PARTIAL_OVERLAP: ['M8', 'LOW'] },
  LOW: { DIRECT: ['M9', 'LOW'], SUPERSET_PROXY: ['M10', 'LOW'], SUBSET_COMPONENT: ['M11', 'VERY_LOW'], PARTIAL_OVERLAP: ['M12', 'VERY_LOW'] },
};
const RELATIONSHIP_WORDS = {
  DIRECT: 'Direct match',
  SUPERSET_PROXY: 'Superset proxy',
  SUBSET_COMPONENT: 'Subset component',
  PARTIAL_OVERLAP: 'Partial overlap',
  INCOMPATIBLE: 'Incompatible',
};

function componentWords(component) {
  return COMPONENT_WORDS[component] ?? String(component).replace(/^OTHER_EXPLICIT_EVENT:/, '').toLowerCase().replaceAll('_', ' ');
}

// Endpoint rules applied to a composite target, first match in spec order E5, E1, E2, E3, E4.
function compositeRelationship(evidence, target) {
  const components = evidence?.normalizedComponents ?? [];
  const hfState = evidence?.populationState?.HF_STATE ?? [];
  if (hfState.length && !hfState.every((state) => target.populationState.HF_STATE.includes(state))) {
    return { relationship: 'INCOMPATIBLE', rule: 'E5', reason: 'Established heart-failure treatment; the Total CVD heart-failure component is incident heart failure in people without heart failure.' };
  }
  const families = new Set(components.map((component) => COMPONENT_FAMILY[component]).filter(Boolean));
  const broaderDeath = components.some((component) => BROADER_DEATH.has(component));
  const covered = new Set([...families, ...(broaderDeath ? ['CHD_DEATH'] : [])]);
  const overlap = target.families.filter((family) => covered.has(family));
  if (!overlap.length) {
    return { relationship: 'INCOMPATIBLE', rule: 'E5', reason: 'No Total CVD component in the source endpoint.' };
  }
  const missing = target.families.filter((family) => !covered.has(family));
  const extra = components.filter((component) => !COMPONENT_FAMILY[component]);
  const containsAll = missing.length === 0;
  const withinTarget = extra.length === 0;
  const missingWords = missing.map((family) => FAMILY_WORDS[family]).join(', ');
  const extraWords = extra.map(componentWords).join('; ');
  if (containsAll && withinTarget && !broaderDeath) return { relationship: 'DIRECT', rule: 'E1', reason: 'Source components equal the Total CVD components.' };
  if (containsAll) return { relationship: 'SUPERSET_PROXY', rule: 'E2', reason: `Source covers every Total CVD component and adds ${extraWords || 'a broader death component'}.` };
  if (withinTarget) return { relationship: 'SUBSET_COMPONENT', rule: 'E3', reason: `Source omits ${missingWords}.` };
  return { relationship: 'PARTIAL_OVERLAP', rule: 'E4', reason: `Source omits ${missingWords} and adds ${extraWords}.` };
}

function totalCvdGrade(action) {
  const evidence = GRADE_ACTION_EVIDENCE[normalizedActionId(action.slug)];
  if (!evidence) return { admitted: false, reason: 'No classified evidence record for this action.' };
  const { relationship, rule, reason } = compositeRelationship(evidence, TOTAL_CVD_TARGET);
  const quality = evidence.studyQualityFinal;
  const cell = MATRIX_CELLS[quality]?.[relationship];
  if (relationship === 'INCOMPATIBLE' || !cell) {
    return { admitted: false, relationship, rule, reason, quality, confidence: 'NOT_ADMITTED' };
  }
  return { admitted: true, relationship, rule, reason, quality, cellId: cell[0], confidence: cell[1] };
}

export function totalCvdLane(domain) {
  const actions = [];
  const excluded = [];
  for (const lane of domain.lanes) {
    for (const action of lane.actions) {
      const grade = totalCvdGrade(action);
      if (!grade.admitted) {
        excluded.push({ action, reason: `${grade.reason} Rule ${grade.rule ?? 'E0'}: not admitted.` });
        continue;
      }
      actions.push({
        ...action,
        slug: `total_cvd__${action.slug}`,
        confidence: grade.confidence,
        gradingLabel: 'Total CVD grading',
        gradingNote: `${RELATIONSHIP_WORDS[grade.relationship]} (rule ${grade.rule}): ${grade.reason} Study quality ${grade.quality.toLowerCase()}. Matrix cell ${grade.cellId}: ${CONF_BAND_LABELS[grade.confidence].toLowerCase()}.`,
      });
    }
  }
  return { label: TOTAL_CVD_TARGET.label, actions, excluded };
}

// A component-only approximation, not an observed Total CVD effect. Translate all
// source interval endpoints with the same baseline ratio; never change the source record.
export function totalCvdProjection(model, domain, horizon) {
  const lane = totalCvdLane(domain);
  if (model.chartRiskUnavailable) return { ...lane, actions: [], unavailable: model.chartRiskUnavailable };
  const total = asFinite(compatibleBaseline(model, domain, lane, horizon)?.probability);
  const ascvd = asFinite(compatibleBaseline(model, domain, { label: 'ASCVD events' }, horizon)?.probability);
  if (total === null || total <= 0 || total > 1 || ascvd === null || ascvd < 0 || ascvd > total) {
    return { ...lane, actions: [], unavailable: 'A matched ASCVD and Total CVD baseline is required for this projection.' };
  }
  return projectedStudyLane({ ...lane, unavailable: null }, model, horizon,
    'PREVENT_ASCVD_FIRST_EVENT', 'PREVENT_TOTAL_CVD_FIRST_EVENT');
}

// Preserve native HR/RR and translate only a separate display projection.
export function hfPreventionLane(model, domain, horizon) {
  const lane = { label: 'HF prevention' };
  const hfFact = model.raw?.patient_packet?.facts?.known_heart_failure;
  const knownHf = typeof hfFact === 'boolean' ? hfFact : hfFact?.value;
  if (knownHf === true) return { ...lane, actions: [] };
  return projectedStudyLane({ ...lane, actions: HF_PREVENTION_EVIDENCE }, model, horizon, 'PREVENT_HF_FIRST_INCIDENT_EVENT');
}

function totalCvdGroup(model, domain, view) {
  const lane = totalCvdProjection(model, domain, view.horizon);
  const { svg, positions, unavailable } = laneSvg(model, domain, lane, view);
  const cards = lane.actions
    .filter((action) => positions.has(action.slug))
    .map((action) => hoverCard(action, patientCoordinateForAction(model, domain, lane, action, view.horizon), positions.get(action.slug), view))
    .join('');
  const keys = lane.actions
    .map((action) => therapyDisclosure(action, patientCoordinateForAction(model, domain, lane, action, view.horizon), view.horizon, view.lens, 'Total CVD retains a component-only approximation: the projected ASCVD absolute reduction is divided by Total CVD baseline for its relative reduction. No additional reduction in incident heart failure is assumed; this is not a joint ASCVD/HF model.'))
    .join('');
  return `<section class="panel rs-endpoint-group" data-rs-endpoint="total-cvd" ${endpointPanelAttributes('total-cvd', view.endpoint)}>
        <section class="rs-endpoint-section rs-endpoint-space" aria-label="Total CVD action space">
          <div class="rs-lane">
            ${projectionCaption(lane)}
            ${unavailable ? `<div class="rs-lens-unavailable"><strong>Projection unavailable</strong><p>${esc(lane.unavailable ?? unavailable)}</p></div>` : `<div class="rs-plot">${svg}${cards}</div>`}

            <div class="rs-therapy-list rs-baselines-scroll">${keys}</div>
          </div>
        </section>
      </section>`;
}

function modifierReference(measurement, definition) {
  const raw = measurement?.reference_range ?? measurement?.referenceRange ?? measurement?.normal_range ?? measurement?.reference;
  let range = typeof raw === 'string' || typeof raw === 'number' ? String(raw) : null;
  if (raw && typeof raw === 'object') {
    range = raw.display ?? raw.label ?? raw.text;
    if (range == null) {
      const low = raw.low ?? raw.min;
      const high = raw.high ?? raw.max;
      if (low != null && high != null) range = `${low}-${high}`;
      else if (low != null) range = `≥${low}`;
      else if (high != null) range = `<${high}`;
    }
  }
  const units = unitText(raw?.units ?? raw?.unit ?? measurement?.units);
  if (range != null && String(range).trim()) {
    const text = String(range);
    return `Reference: ${text}${units && !text.includes(units) && !/(mg\/dL|nmol\/L)/i.test(text) ? ` ${units}` : ''}`;
  }
  // Same unit-specific references already used by the Patient Data lab view.
  return !measurement || unitText(measurement.units) === unitText(definition.units)
    ? `${definition.referenceLabel}: ${definition.reference} ${definition.units}`
    : 'Not recorded';
}

function modifierStatus(measurement) {
  const raw = measurement?.interpretation ?? measurement?.abnormal_flag ?? measurement?.flag ?? measurement?.status;
  if (typeof raw !== 'string') return '';
  const labels = { H: 'High', L: 'Low', N: 'Normal', high: 'High', low: 'Low', normal: 'Normal', elevated: 'Elevated', borderline: 'Borderline', optimal: 'Optimal', desirable: 'Desirable' };
  return labels[raw] ?? labels[raw.toLowerCase()] ?? '';
}

// Published Table 4 anchors; carrying an anchor to the next one is an app rule.
const LPA_GUIDELINE_BANDS = [
  { minimum: 0, factor: 1, published: '<75 nmol/L (reference)', applied: '0 to <75 nmol/L' },
  { minimum: 75, factor: 1.2, published: '75–124 nmol/L', applied: '75 to <125 nmol/L' },
  { minimum: 125, factor: 1.4, published: '125 nmol/L', applied: '125 to <250 nmol/L' },
  { minimum: 250, factor: 2, published: '250 nmol/L', applied: '250 to <350 nmol/L' },
  { minimum: 350, factor: 3, published: '350 nmol/L', applied: '350 to <430 nmol/L' },
  { minimum: 430, factor: 4, published: '430 nmol/L', applied: '≥430 nmol/L (held at 4.00×)' },
];
const lpaGuidelineBand = value => LPA_GUIDELINE_BANDS.findLast(band => value >= band.minimum);

// Inverse standard-normal CDF, Acklam rational approximation.
// Percentile-to-z conversion and median centering are app assumptions, not Collings coefficients.
function fitnessZScore(percentile) {
  const p = percentile / 100;
  if (!(p > 0 && p < 1)) return null;
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  if (p < 0.02425 || p > 0.97575) {
    const q = Math.sqrt(-2 * Math.log(p < 0.02425 ? p : 1 - p));
    const tail = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5])
      / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    return p < 0.02425 ? tail : -tail;
  }
  const q = p - 0.5;
  const r = q * q;
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q
    / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

// Display the current specification rule; modified-risk transport remains a scenario.
function modifierMultiplier(definition, measurement, measurements, model) {
  const numeric = (row, units) => row && row.value !== null && row.value !== undefined && row.value !== ''
    && row.units === units && Number.isFinite(Number(row.value)) && Number(row.value) >= 0
    ? Number(row.value) : null;
  const find = (keys) => measurements.find((row) => keys.includes(String(row?.key ?? '').toLowerCase()));
  const times = (value) => ({ factor: value, label: `${value.toFixed(2)}×` });
  const unavailable = (label) => ({ factor: null, label });
  if (definition.fitness) {
    const percentile = numeric(find(['crf_percentile']), 'percentile');
    const z = percentile === null ? null : fitnessZScore(percentile);
    return z === null ? unavailable('Not available') : times(Math.pow(0.92, z));
  }
  const value = numeric(measurement, definition.units);
  if (value === null) return unavailable('Not available');
  if (definition.keys.includes('lpa')) return times(lpaGuidelineBand(value).factor);
  if (definition.keys.includes('apob')) {
    if (value <= 130) return times(1);
    const ldl = numeric(find(['ldl', 'ldl_c', 'ldl_cholesterol']), 'mg/dL');
    return ldl === null ? unavailable('LDL-C required') : times(ldl < 130 ? 1.3 : 1);
  }
  if (definition.keys.includes('hscrp')) {
    // The UI preview intentionally omits repeat-testing requirements.
    return times(value >= 5 ? 1.4 : value >= 2 ? 1.25 : 1);
  }
  const rawDiabetes = model.raw?.patient_packet?.facts?.diabetes;
  const diabetes = rawDiabetes && typeof rawDiabetes === 'object' ? rawDiabetes.value : rawDiabetes;
  if (diabetes === true) return unavailable('Not applicable');
  const result = times(value > 3 ? 1.15 : 1);
  return diabetes === false ? result : unavailable(`${result.label} · non-diabetic only`);
}

function cardiovascularModifierValues(model) {
  const measurements = model?.patientData?.measurements ?? [];
  const definitions = [
    { label: 'Lipoprotein(a)', keys: ['lp_a', 'lpa'], units: 'nmol/L', referenceLabel: 'Reference', reference: '<75' },
    { label: 'ApoB', keys: ['apob', 'apo_b'], units: 'mg/dL', referenceLabel: 'Risk enhancer', reference: '≥120' },
    { label: 'hs-CRP', keys: ['hscrp', 'hs_crp'], units: 'mg/L', referenceLabel: 'Risk enhancer', reference: '≥2' },
    { label: 'HOMA-IR', keys: ['homa_ir'], units: 'index', referenceLabel: 'App threshold', reference: '>3.0' },
    { label: 'VO₂ max', keys: ['vo2max', 'vo2_max'], fitness: true, units: 'percentile', referenceLabel: 'Percentile reference', reference: '≥50th' },
  ];
  const multipliers = definitions.map((definition) => modifierMultiplier(definition,
    measurements.find((row) => definition.keys.includes(String(row?.key ?? '').toLowerCase())), measurements, model));
  const labFactors = multipliers.slice(0, 4).map((entry) => entry.factor);
  const labFactor = labFactors.every((factor) => factor !== null)
    ? Math.min(2, labFactors.reduce((product, factor) => product * factor, 1)) : null;
  const labSubtotal = labFactor === null ? 'Not available' : `${labFactor.toFixed(2)}×`;
  const fitnessFactor = multipliers[4].factor;
  const totalMultiplier = labFactor === null || fitnessFactor === null
    ? 'Not available' : `${(labFactor * fitnessFactor).toFixed(2)}×`;
  return { measurements, definitions, multipliers, labSubtotal, totalMultiplier,
    totalFactor: labFactor === null || fitnessFactor === null ? null : labFactor * fitnessFactor };
}

// This is a display scenario using the same capped probabilities as the table.
// Recalculate coordinates from evidence; stored coordinates describe base risk.
function cardiovascularChartModel(model, basis) {
  if (basis !== 'modified') return model;
  const { totalFactor } = cardiovascularModifierValues(model);
  const targets = new Set(['PREVENT_TOTAL_CVD_FIRST_EVENT', 'PREVENT_ASCVD_FIRST_EVENT', 'PREVENT_HF_FIRST_INCIDENT_EVENT']);
  return {
    ...model,
    chartRiskBasis: 'modified',
    chartRiskUnavailable: totalFactor === null ? 'Modified risk is unavailable because one or more modifier values are missing or unsupported.' : null,
    risk: (model.risk ?? []).map((row) => {
      if (!targets.has(row.target_id)) return row;
      const probability = asFinite(row.probability);
      return { ...row, probability: totalFactor !== null && probability !== null && probability >= 0 && probability <= 1
        ? Math.min(1, probability * totalFactor) : null };
    }),
    actionMap: { ...model.actionMap, riskArrCoordinates: [] },
  };
}

function multiplierInfoButton(id, label, value, ariaLabel = `How ${label} is calculated`) {
  return `<span class="rs-multiplier-inline"><span>${esc(value)}</span><button type="button" class="rs-multiplier-info amd-button" data-variant="tertiary" data-size="compact" data-shape="icon" commandfor="rs-multiplier-${id}" command="show-modal" aria-label="${esc(ariaLabel)}"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 7.3v4M8 4.8v.1"/></svg></button></span>`;
}

function multiplierDialog(id, label, current, formula, headings, rows, note, sources = [], sourceNote = 'The exact app weights are not established by these studies.') {
  return `<dialog id="rs-multiplier-${id}" class="rs-multiplier-dialog" aria-labelledby="rs-multiplier-${id}-title" closedby="any">
    <header><h2 id="rs-multiplier-${id}-title">${esc(label)}</h2><button type="button" class="amd-button" data-variant="tertiary" commandfor="rs-multiplier-${id}" command="close" aria-label="Close ${esc(label)} details" autofocus>Close</button></header>
    <section class="rs-multiplier-calculation"><h3>Current calculation</h3><p>${esc(current)}</p><p class="rs-multiplier-formula">${esc(formula)}</p></section>
    <section class="rs-multiplier-rules"><h3>App rule</h3><table><thead><tr>${headings.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr${row.current ? ' class="is-current" aria-current="true"' : ''}>${row.cells.map((cell, i) => `<${i ? 'td' : 'th scope="row"'}>${esc(cell)}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</tbody></table><p>${esc(note)}</p></section>
    <footer><p>Model basis: Aleron CVD v3.6. These are app modeling rules, not validated individual risk multipliers.</p>${sources.length ? `<p>Source: ${sources.map(([title, pmid]) => `<a href="${esc(pmid.startsWith('https://') ? pmid : `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`).join(' · ')}. ${esc(sourceNote)}</p>` : ''}</footer>
  </dialog>`;
}

function cardiovascularMultiplierDialogs(model, values) {
  const { measurements, definitions, multipliers, labSubtotal, totalMultiplier } = values;
  const find = keys => measurements.find(row => keys.includes(String(row?.key ?? '').toLowerCase()));
  const row = (cells, current = false) => ({ cells, current });
  const currentValue = definition => {
    const m = find(definition.keys);
    return m?.value == null ? 'Not measured' : `${m.value} ${m.units ?? ''}`;
  };
  const current = (i, extra = '') => `${currentValue(definitions[i])}${extra} → ${multipliers[i].label}`;
  const lpa = find(definitions[0].keys);
  const lpaValue = lpa?.units === 'nmol/L' && lpa.value != null ? Number(lpa.value) : null;
  const lpaBand = lpaValue !== null && Number.isFinite(lpaValue) && lpaValue >= 0 ? lpaGuidelineBand(lpaValue) : null;
  const lpaRows = LPA_GUIDELINE_BANDS.map(band => row([band.published, `${band.factor.toFixed(2)}×`], band === lpaBand));
  const ldl = find(['ldl', 'ldl_c', 'ldl_cholesterol']);
  const percentile = find(['crf_percentile']);
  const fitnessPercentile = percentile?.units === 'percentile' && percentile.value != null && percentile.value !== '' ? Number(percentile.value) : null;
  const fitnessZ = fitnessPercentile === null ? null : fitnessZScore(fitnessPercentile);
  const fitnessRows = [...new Set([5, 25, 50, 75, 95, 99, ...(fitnessZ === null ? [] : [fitnessPercentile])])]
    .sort((a, b) => a - b)
    .map(p => row([`${p}th percentile`, `${Math.pow(0.92, fitnessZScore(p)).toFixed(2)}×`], p === fitnessPercentile));
  const fitnessFormula = fitnessZ === null ? 'A percentile strictly between 0 and 100 is required.'
    : `z = Φ⁻¹(${fitnessPercentile} / 100) = ${fitnessZ.toFixed(3)}; factor = 0.92 ^ z = ${multipliers[4].label}`;
  const rawDiabetes = model.raw?.patient_packet?.facts?.diabetes;
  const diabetes = rawDiabetes && typeof rawDiabetes === 'object' ? rawDiabetes.value : rawDiabetes;
  const diabetesText = diabetes === true ? 'Yes' : diabetes === false ? 'No' : 'Not recorded';
  const labRows = definitions.slice(0, 4).map((definition, i) => row([definition.label, multipliers[i].label]));
  const labFactors = multipliers.slice(0, 4).map(m => m.factor);
  const product = labFactors.every(f => f !== null) ? labFactors.reduce((a, b) => a * b, 1) : null;
  const productText = product === null ? 'Not available' : `${product.toFixed(4)}×`;
  return [
    multiplierDialog('lpa', 'Lipoprotein(a) multiplier', current(0), lpaBand ? `Applied band: ${lpaBand.applied} → ${lpaBand.factor.toFixed(2)}×` : 'A nonnegative Lp(a) measurement in nmol/L is required.', ['Guideline value', 'Multiplier'], lpaRows, 'Published values are from Table 4 of the 2026 multisociety guideline, relative to a population median of 20 nmol/L. The app uses steps: between higher published anchors it holds the preceding multiplier, and at or above 430 nmol/L it holds 4.00×. These interval and upper-range choices are app assumptions, not a published continuous curve or a biological plateau. The shared 2.00× lab cap still applies.', [['2026 ACC/AHA multisociety guideline · Table 4', 'https://www.jacc.org/doi/10.1016/j.jacc.2025.11.016']], 'The source describes general ASCVD risk estimates that may differ by population. Applying these categories to PREVENT probabilities, other endpoints and 30-year risk remains an app modeling assumption.'),
    multiplierDialog('apob', 'ApoB multiplier', current(1, `; LDL-C ${ldl?.value == null ? 'not recorded' : `${ldl.value} ${ldl.units ?? ''}`}`), '1.30× only when ApoB >130 mg/dL and LDL-C <130 mg/dL; otherwise 1.00×', ['Condition', 'Multiplier'], [row(['ApoB ≤130 mg/dL', '1.00×']), row(['ApoB >130 mg/dL; LDL-C <130 mg/dL', '1.30×']), row(['ApoB >130 mg/dL; LDL-C ≥130 mg/dL', '1.00×']), row(['ApoB >130 mg/dL; LDL-C missing', 'Not available'])], 'Clinical reference: the 2026 guideline identifies ApoB ≥120 mg/dL as a risk enhancer. The 2024 NLA consensus suggests treatment-intensification thresholds of 90, 70 and 60 mg/dL for borderline/intermediate, high and very high risk. These are not multiplier thresholds. The app retains its provisional >130 mg/dL discordance rule; 1.00× does not mean risk is absent or a treatment target is met.', [['2026 ACC/AHA guideline · Table 13', 'https://www.jacc.org/doi/10.1016/j.jacc.2025.11.016'], ['2024 NLA ApoB consensus', 'https://doi.org/10.1016/j.jacl.2024.08.013'], ['Mora 2014 · discordance cohort', '24345402']], 'These sources support ApoB assessment, but do not prescribe this 1.30× rule or establish its incremental effect beyond PREVENT.'),
    multiplierDialog('hscrp', 'hs-CRP multiplier', current(2), 'Use one band; the bands are not multiplied together.', ['hs-CRP', 'Multiplier'], [row(['<2 mg/L', '1.00×']), row(['≥2 to <5 mg/L', '1.25×']), row(['≥5 mg/L', '1.40×'])], 'Clinical reference: the 2026 guideline lists hs-CRP ≥2 mg/L on more than one occasion as a risk enhancer. The multiplier uses the latest single recorded value. The 1.25× and 1.40× weights and the 5 mg/L step are app assumptions.', [['2026 ACC/AHA guideline · Table 13', 'https://www.jacc.org/doi/10.1016/j.jacc.2025.11.016'], ['2025 ACC inflammation statement', 'https://doi.org/10.1016/j.jacc.2025.08.047'], ['ERFC 2010 · association', '20031199']], 'Clinical guidance supports assessing persistent inflammation; it does not provide these numerical PREVENT adjustments.'),
    multiplierDialog('homa', 'HOMA-IR multiplier', current(3, `; diabetes: ${diabetesText}`), 'For a person without diabetes: HOMA-IR >3.0 gives 1.15×; otherwise 1.00×.', ['Condition', 'Multiplier'], [row(['No diabetes; HOMA-IR ≤3.0 index', '1.00×']), row(['No diabetes; HOMA-IR >3.0 index', '1.15×']), row(['Diabetes present', 'Not applicable']), row(['Diabetes status missing', 'Not available'])], 'Clinical reference: the ADA/AACC laboratory guideline does not recommend routine insulin testing for most people at risk of diabetes or CVD. HOMA-IR has no universal clinical cutoff. The 2026 ADA Standards discuss HOMA-IR ≥3.0 in the IRIS trial after stroke or TIA, not as a primary-prevention risk multiplier. This >3.0 cutoff and 1.15× weight remain app assumptions.', [['ADA/AACC 2023 · laboratory guideline', 'https://doi.org/10.2337/dci23-0036'], ['ADA Standards 2026 · prevention', 'https://doi.org/10.2337/dc26-S003'], ['Gast 2012 · association', '23300589']], 'No guideline-prescribed HOMA-IR multiplier for PREVENT was identified. Missing inputs remain unavailable.'),
    multiplierDialog('fitness', 'VO₂ max multiplier', current(4, `; ${percentile?.value == null ? 'percentile not recorded' : `${percentile.value}th percentile`}`), fitnessFormula, ['Fitness percentile', 'Modeled factor'], fitnessRows, 'Primary: Collings 2026, incident ASCVD, 5,448 events. HR 0.92 (95% CI 0.89–0.95) per 1 SD higher age- and sex-standardized fitness, approximately 5.6 mL/kg/min. This broader endpoint and larger event count guide the source choice. Supporting: HUNT 2019, directly measured VO₂ peak, 147 coronary events. Its fuller-adjusted HR was 0.90 (95% CI 0.81–0.99) per 1 MET (3.5 mL/kg/min), compared with the headline 0.85. These estimates use different scales and are not combined. The app converts the recorded percentile to a normal-distribution z score, with the 50th percentile at 1.00×; these are app assumptions. The imported percentile is not independently verified. Exact 0th/100th percentiles and missing values remain unavailable.', [['Collings 2026 · primary ASCVD reference', '41563160'], ['HUNT 2019 · supporting coronary evidence', '30496487'], ['Singh 2025 · mortality evidence', '39271056'], ['Lang 2024 · evidence overview', 'https://doi.org/10.1136/bjsports-2023-107849']], 'This replaces the legacy percentile bands. The source coefficient is a hazard ratio; using the resulting factor in the existing probability-multiplier scenario, including HF/total CVD and 30-year estimates, is an unvalidated app approximation, not a published PREVENT recalibration.'),
    multiplierDialog('labs', 'Lab subtotal', `${multipliers.slice(0, 4).map(m => m.label).join(' × ')} → ${labSubtotal}`, 'min(Lp(a) × ApoB × hs-CRP × HOMA-IR, 2.00)', ['Component', 'Multiplier'], [...labRows, row(['Uncapped product', productText]), row(['Shared cap', '2.00×']), row(['Lab subtotal', labSubtotal], true)], 'The calculation uses unrounded factors. The 2.00× cap is an app assumption, not a guideline-prescribed or empirically validated correction for overlap.', [['2026 ACC/AHA guideline · risk enhancers', 'https://www.jacc.org/doi/10.1016/j.jacc.2025.11.016']], 'The guideline notes that incremental prediction beyond PREVENT remains to be demonstrated for most risk enhancers; it does not specify a combined multiplier or cap.'),
    multiplierDialog('total', 'Total risk multiplier', `${labSubtotal} × ${multipliers[4].label} → ${totalMultiplier}`, 'Capped lab subtotal × fitness multiplier', ['Component', 'Multiplier'], [row(['Lab subtotal', labSubtotal]), row(['VO₂ max', multipliers[4].label]), row(['Total risk multiplier', totalMultiplier], true)], 'The calculation uses unrounded factors. Modified columns multiply each baseline probability by this factor and cap the result at 100%. Combining the lab and fitness weights this way is an app assumption. No validated joint PREVENT adjustment was identified in the reviewed guidance.')
  ].join('');
}

// Aleron CVD v3.6 section 2.7: a familial hypercholesterolemia variant is not a phenotype
// modifier. It reclassifies after the estimate, so it never enters the product above it.
// The genes are the must-do library's familial hypercholesterolemia entry.
const FH_GENES = new Set(['LDLR', 'APOB', 'PCSK9']);

function fhFinding(genetics) {
  const classification = String(genetics?.classification ?? '').trim().toLowerCase();
  return FH_GENES.has(String(genetics?.gene ?? '').trim().toUpperCase())
    && (classification === 'pathogenic' || classification === 'likely pathogenic') ? genetics : null;
}

function reportDate(value) {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(value ?? '')) ? new Date(`${value}T12:00:00`) : null;
  return date && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : null;
}

// The reclassification's words, held once so the panel that heads the model and the record
// behind it cannot disagree.
const FH_DECISION = 'Statin indicated regardless of the 10-year estimate, to lower LDL-C by at least 50%. Offer testing to first-degree relatives.';
const fhUnstratified = (modelName) => `${modelName} does not stratify a carrier.`;

function fhReclassification(model, domain, finding) {
  const ascvd = matchingRiskRow(domainRiskRows(model, 'cardiovascular'), 'PREVENT_ASCVD_FIRST_EVENT', 10);
  const estimate = percent(ascvd?.probability);
  const tier = estimateTier(model, domain);
  const figure = estimate ? `PREVENT-ASCVD ${estimate} at 10 years` : null;
  const variant = [finding.coding_variant, finding.protein_variant && `(${finding.protein_variant})`].filter(Boolean).join(' ');
  const qualifiers = [finding.zygosity, finding.classification].filter(Boolean).map(text => String(text).toLowerCase());
  const reported = reportDate(finding.report_date);
  return {
    figure,
    tier: tier.cls === 'none' ? null : `${tier.label} risk`,
    condition: finding.associated_condition || 'Familial hypercholesterolemia',
    finding: `${finding.gene} ${variant}${qualifiers.length ? `, ${qualifiers.join(', ')}` : ''}`,
    findingLine: [`${finding.gene} ${finding.protein_variant || finding.coding_variant || ''}`.trim(), ...qualifiers].join(' · '),
    effective: reported ? `${reported} · genetic report` : 'Genetic report date not recorded',
  };
}

// Recorded the way the risk method asks: prior state, finding, new state, decision, effective date.
function fhReclassificationDialog(model, domain, finding) {
  const record = fhReclassification(model, domain, finding);
  const before = record.figure
    ? `${record.figure}${record.tier ? `, ${record.tier.toLowerCase()}` : ''}`
    : 'PREVENT-ASCVD not calculated';
  const rows = [
    ['Before', before],
    ['Finding', record.finding],
    ['After', `${record.condition}. ${fhUnstratified('PREVENT')}`],
    ['Decision', FH_DECISION],
    ['Effective', record.effective],
  ].map(cells => ({ cells, current: false }));
  return multiplierDialog('fh', `${finding.gene} variant`, `${before} → ${record.condition.toLowerCase()}`,
    'The variant replaces the estimate as the basis for treatment. It does not multiply it.',
    ['Record', 'Detail'], rows,
    'Why no multiplier: at the same LDL-C, a carrier\'s risk is higher than a noncarrier\'s, because the exposure has been lifelong. At LDL-C of 190 mg/dL or more, carriers had an odds ratio of 22.3 for coronary disease and noncarriers 6.0, both against people under 130 mg/dL without a variant (Khera 2016). At comparable LDL-C, carriers had a hazard ratio of 1.93 for cardiovascular events against people with high LDL-C and no genetic cause (Trinder 2020). Neither gives a factor that applies to a PREVENT probability.',
    [['2026 ACC/AHA guideline', 'https://www.jacc.org/doi/10.1016/j.jacc.2025.11.016'], ['Khera 2016 · risk at the same LDL-C', '27050191'], ['Trinder 2020 · monogenic and polygenic', '32049305']],
    'The guideline does not use PREVENT to stratify a carrier. The studies show why the estimate understates a carrier\'s risk.')
    .replace('class="rs-multiplier-dialog"', 'class="rs-multiplier-dialog rs-record-dialog"')
    .replace('<h3>Current calculation</h3>', '<h3>Current reclassification</h3>')
    .replace('Model basis: Aleron CVD v3.6. These are app modeling rules, not validated individual risk multipliers.', 'Model basis: Aleron CVD v3.6, section 2.7. A confirmed variant routes to reclassification, not to the multiplier.');
}

// A reclassification governs how the whole model is read, so it heads the model rather than
// sitting among the modifiers it does not enter. The estimate is stated as calculated, then
// what governs. `mesa` is the MESA result when MESA is the selected baseline.
function fhReclassificationPanel(model, domain, finding, mesa = null) {
  const record = fhReclassification(model, domain, finding);
  const modelName = mesa ? 'MESA' : 'PREVENT';
  const figure = mesa ? (mesa.probability === null ? null : `MESA CHD ${percent(mesa.probability)} at 10 years`) : record.figure;
  const tier = mesa ? null : record.tier;
  const cell = (label, value, support, cls) => `<div class="rs-reclass-cell ${cls}"><span class="rs-reclass-label">${esc(label)}</span><span class="rs-reclass-value">${esc(value)}</span>${support ? `<span class="rs-reclass-support">${esc(support)}</span>` : ''}</div>`;
  return `<section class="panel rs-reclass" aria-labelledby="rs-reclass-title">
    <div class="panel-head"><h3 id="rs-reclass-title">Reclassification</h3><button type="button" class="rs-model-inputs-toggle rs-reclass-record amd-button" data-variant="secondary" data-size="compact" commandfor="rs-multiplier-fh" command="show-modal" aria-haspopup="dialog">Details</button></div>
    <div class="rs-reclass-body">
      <div class="rs-reclass-pair">${cell('By estimate', figure ?? 'Not calculated', figure ? tier : null, 'rs-reclass-estimate')}<span class="rs-reclass-arrow" aria-hidden="true">→</span>${cell('By genotype', record.condition, record.findingLine, 'rs-reclass-genotype')}</div>
      <div class="rs-reclass-read">
        <p>${esc(`${fhUnstratified(modelName)} The figures below stand as calculated and understate a carrier's risk; the variant, not the estimate, is the basis for treatment.`)}</p>
        <ul class="rs-model-list"><li><span class="k">Decision</span><span class="v">${esc(FH_DECISION)}</span></li><li><span class="k">Effective</span><span class="v">${esc(record.effective)}</span></li></ul>
      </div>
    </div>
    ${fhReclassificationDialog(model, domain, finding)}
  </section>`;
}

function cardiovascularRiskEnhancers(model, domain) {
  if (domain.id !== 'cardiovascular') return '';
  const values = cardiovascularModifierValues(model);
  const { measurements, definitions, multipliers, labSubtotal, totalMultiplier } = values;
  const infoIds = ['lpa', 'apob', 'hscrp', 'homa', 'fitness'];
  const rows = definitions.map((definition, index) => {
    const measurement = measurements.find((row) => definition.keys.includes(String(row?.key ?? '').toLowerCase()));
    const hasValue = measurement?.value !== null && measurement?.value !== undefined && measurement?.value !== '';
    const result = hasValue
      ? `<span class="rs-enhancer-value">${esc(measurement.value)}</span>${measurement.units ? ` <span class="rs-enhancer-unit">${esc(measurement.units)}</span>` : ''}`
      : '<span class="rs-enhancer-missing">Not measured</span>';
    const percentileMeasurement = definition.fitness
      ? measurements.find((row) => String(row?.key ?? '').toLowerCase() === 'crf_percentile') : null;
    const percentile = percentileMeasurement?.value != null && percentileMeasurement.value !== ''
      ? Number(percentileMeasurement.value) : null;
    const ordinal = percentile !== null && Number.isFinite(percentile)
      ? `${percentile}${Number.isInteger(percentile) && !(percentile % 100 >= 11 && percentile % 100 <= 13)
        ? ({1: 'st', 2: 'nd', 3: 'rd'}[percentile % 10] ?? 'th') : 'th'}` : null;
    const supportingValue = ordinal !== null
      ? ` <span class="rs-modifier-support">· ${esc(ordinal)} percentile</span>` : '';
    const referenceMeasurement = definition.fitness ? percentileMeasurement : measurement;
    const status = hasValue ? (measurement?.synthetic_assumption === true ? '' : modifierStatus(measurement)) : '';
    const subtotalRow = definition.fitness
      ? `<tr class="rs-modifier-subtotal"><th scope="row">Lab subtotal</th><td></td><td>Cap: 2.00×</td><td><strong>${multiplierInfoButton('labs', 'lab subtotal', labSubtotal)}</strong></td></tr>` : '';
    return `${subtotalRow}<tr class="${definition.fitness ? 'rs-modifier-primary' : 'rs-modifier-component'}">
      <th scope="row">${esc(definition.label)}</th>
      <td class="rs-modifier-value">${result}${supportingValue}${status ? ` <span class="rs-modifier-status${status === 'High' || status === 'Low' ? ' is-hazard' : ''}">${esc(status)}</span>` : ''}</td>
      <td>${esc(modifierReference(referenceMeasurement, definition))}</td>
      <td>${multiplierInfoButton(infoIds[index], `${definition.label} multiplier`, multipliers[index].label)}</td>
    </tr>`;
  }).join('');
  return `<section class="panel rs-modifiers" aria-label="Risk modifiers">
    <div class="panel-head"><h3>Risk modifiers</h3></div>
    <div class="rs-modifiers-scroll" tabindex="0" role="region" aria-label="Risk modifier table"><table class="rs-modifiers-table" aria-label="Risk modifier values and references"><thead><tr><th scope="col">Modifier</th><th scope="col">Value</th><th scope="col">Reference</th><th scope="col">Risk multiplier</th></tr></thead><tbody>${rows}<tr class="rs-modifier-subtotal rs-modifier-total"><th scope="row">Total risk multiplier</th><td></td><td></td><td><strong>${multiplierInfoButton('total', 'total risk multiplier', totalMultiplier)}</strong></td></tr></tbody></table></div>
    ${model.baselineModel === 'mesa' ? cardiovascularMultiplierDialogs(model, values).replaceAll('Model basis: Aleron CVD v3.6.', 'Model basis: MESA CHD with exploratory Aleron modifiers. CAC is already included in the baseline. These weights have not been validated on top of MESA.') : cardiovascularMultiplierDialogs(model, values)}
  </section>`;

}

const TIER_CLASS = {
  'Low': 'low',
  'Borderline': 'borderline',
  'Intermediate': 'intermediate',
  'High': 'high',
  'Moderate': 'borderline',
  'Elevated': 'intermediate',
  'Below high-risk threshold': 'low',
  'Below referral range': 'low',
  'Within referral range': 'borderline',
  'Above referral range': 'high',
};
const TIER_RANK = {
  'High': 3,
  'Elevated': 2,
  'Moderate': 1,
  'Intermediate': 2,
  'Borderline': 1,
  'Low': 0,
  'Below high-risk threshold': 0,
  'Below referral range': 0,
  'Within referral range': 1,
  'Above referral range': 2,
};

function domainBaselineProbability(model, domain) {
  const entry = RISK_DOMAIN_TIERS[domain.id];
  const targetId = entry?.target_id;
  const horizonYears = entry?.horizon_years;
  const domainKey = DOMAIN_RUNTIME_KEYS[domain.id] ?? domain.id;
  // Tier grades the domain's declared primary endpoint at its declared horizon.
  // Never grades whichever coordinate happens to appear first.
  const row = (model?.risk ?? []).find((candidate) =>
    candidate?.domain === domainKey &&
    candidate?.target_id === targetId &&
    (!entry?.model_id || candidate?.model_id === entry.model_id) &&
    (!entry?.model_class || candidate?.model_class === entry.model_class) &&
    (horizonYears === undefined || asFinite(candidate?.horizon_years) === horizonYears) &&
    asFinite(candidate?.probability) !== null
  );
  return row ? asFinite(row.probability) : null;
}

// Tier labels come only from the governed tier artifact (RISK_DOMAIN_TIERS).
// No table -> "Not graded". No emitted baseline -> "Not emitted".
function estimateTier(model, domain) {
  const entry = RISK_DOMAIN_TIERS[domain.id];
  if (domain.id === 'cancer') {
    const hasSiteResult = domainRiskRows(model, domain.id).some((row) => asFinite(row.probability) !== null);
    return { label: hasSiteResult ? 'Site-specific' : 'Not graded', cls: 'none', probability: null, rank: -1 };
  }

  if (!entry || !entry.tiers) {
    const hasDomainResult = domainRiskRows(model, domain.id).some((row) => asFinite(row.probability) !== null);
    return { label: hasDomainResult ? 'Not graded' : 'Not calculated', cls: 'none', probability: null, rank: -1 };
  }
  const probability = domainBaselineProbability(model, domain);
  // No emitted baseline is a different fact from no governed tier table. Report the
  // more specific one first: nothing to grade beats nothing to grade it with.
  if (probability === null) {
    const hasAlternateResult = calculatedRiskRows(model, domain.id).length > 0;
    return { label: hasAlternateResult ? 'Calculated' : 'Not calculated', cls: 'none', probability: null, rank: -1 };
  }

  const tier = entry.tiers.find((t) =>
    (t.lt === undefined || probability < t.lt) && (t.gte === undefined || probability >= t.gte)
  );
  if (!tier) return { label: 'Not graded', cls: 'none', probability, rank: -1 };
  return { label: tier.label, cls: TIER_CLASS[tier.label] ?? 'none', probability, rank: TIER_RANK[tier.label] ?? -1 };
}

// The domain's tier: the estimate's, unless a familial hypercholesterolemia finding
// reclassifies cardiovascular risk, which then outranks every estimate tier.
const RECLASSIFIED_RANK = Math.max(...Object.values(TIER_RANK)) + 1;
function domainTier(model, domain, genetics = null) {
  const tier = estimateTier(model, domain);
  return domain.id === 'cardiovascular' && fhFinding(genetics)
    ? { label: 'Reclassified', cls: 'none', probability: tier.probability, rank: RECLASSIFIED_RANK } : tier;
}

function actionSpaceControls(view) {
  const horizons = (view.baselineModel === 'mesa' ? [10] : [10, 30]).map((horizon) => `<button type="button" data-rs-horizon="${horizon}" aria-pressed="${view.horizon === horizon}">${horizon} years</button>`).join('');
  const choices = [
    ['relative', 'base', 'Relative'],
    ['arr', 'base', 'Absolute base'], ['arr', 'modified', 'Absolute modified'],
    ['nnt', 'base', 'NNT base'], ['nnt', 'modified', 'NNT modified'],
  ].map(([lens, basis, label]) => `<button type="button" data-rs-view="${lens}-${basis}" data-rs-lens="${lens}" data-rs-basis="${basis}"${lens === 'relative' ? ' aria-label="Relative benefit, base risk"' : ''} aria-pressed="${view.lens === lens && view.basis === basis}">${label}</button>`).join('');
  return `<div class="rs-chart-selects" role="group" aria-label="Chart settings"><div class="rs-chart-setting"><div class="amd-segmented rs-segmented" role="group" aria-label="Time horizon" style="--segment-count:${view.baselineModel === 'mesa' ? 1 : 2};--segment-index:${view.horizon === 30 ? 1 : 0}">${horizons}</div></div><div class="rs-chart-setting"><div class="amd-segmented rs-segmented rs-measure-options" role="group" aria-label="Effect measure and risk basis">${choices}</div></div></div>`;
}

function endpointPanelAttributes(id, selected) {
  return `id="rs-endpoint-panel-${id}" role="tabpanel" aria-labelledby="rs-endpoint-tab-${id}"${id === selected ? '' : ' hidden'}`;
}

export function riskSpaceView(model, state, { context = '', genetics = null } = {}) {
  const selectedDomainId = state.selectedRiskDomain
    ?? RISK_DOMAINS.find((d) => d.modelId === state.selectedRiskId)?.id;
  const triageDomain = [...RISK_DOMAINS].sort((a, b) => {
    const ta = domainTier(model, a, genetics);
    const tb = domainTier(model, b, genetics);
    return (tb.rank - ta.rank) || ((tb.probability ?? -1) - (ta.probability ?? -1));
  })[0];
  const domain = RISK_DOMAINS.find((d) => d.id === selectedDomainId) ?? triageDomain;
  const isMesa = domain.id === 'cardiovascular' && state.selectedBaselineModel === 'mesa';
  const preview = model.raw?.mesa_preview;
  const syntheticInputs = preview?.synthetic === true && preview.patient_id === model.raw?.patient_id ? preview.inputs : {};
  const recordedMesaInputs = isMesa ? mesaInputs(model) : {};
  const missingSyntheticInputs = Object.fromEntries(Object.entries(syntheticInputs ?? {}).filter(([key]) => recordedMesaInputs[key] === null || recordedMesaInputs[key] === undefined || recordedMesaInputs[key] === ''));
  const mesa = isMesa ? calculateMesa(mesaInputs(model, { ...missingSyntheticInputs, syntheticCompletion: Object.keys(missingSyntheticInputs).length > 0, ...state.mesaInputOverrides })) : null;
  const modifierModel = isMesa ? { ...model, baselineModel: 'mesa', raw: { ...model.raw, patient_packet: { ...model.raw?.patient_packet, facts: { ...model.raw?.patient_packet?.facts, diabetes: { value: mesa.inputs.diabetes } } } } } : model;
  const visibleLanes = domain.lanes.filter((lane) => laneIsApplicable(model, domain, lane) && (!isMesa || lane.label === 'ASCVD events'));
  const isCkmDetail = domain.id === 'metabolic' || domain.id === 'kidney';
  const laneTabId = lane => `${domain.id}-${normalizedActionId(lane.label).replace(/[^a-z0-9_]/g, '_')}`;
  const endpointTabs = isMesa ? [['chd', 'Coronary heart disease']] : domain.id !== 'cardiovascular'
    ? visibleLanes.map(lane => [laneTabId(lane), lane.label])
    : CARDIOVASCULAR_ENDPOINTS.filter(([id]) => id === 'total-cvd'
      || visibleLanes.some((lane) => (id === 'ascvd' ? lane.label === 'ASCVD events' : lane.label === 'HF hospitalization or CV death')));
  const view = {
    baselineModel: isMesa ? 'mesa' : 'prevent',
    horizon: isMesa ? 10 : isCkmDetail ? (domain.id === 'kidney' ? 5 : 10) : Number(state.selectedRiskHorizon) === 30 ? 30 : 10,
    lens: domain.id === 'cardiovascular' && Object.hasOwn(ACTION_SPACE_LENSES, state.selectedRiskLens) ? state.selectedRiskLens : 'relative',
    endpoint: endpointTabs.some(([id]) => id === state.selectedRiskEndpoint) ? state.selectedRiskEndpoint : endpointTabs[0]?.[0],
    basis: state.selectedRiskBasis === 'modified' ? 'modified' : 'base',
  };
  if (view.lens === 'relative') view.basis = 'base';
  const chartModel = isMesa ? mesaChartModel(model, mesa, view.basis, cardiovascularModifierValues(modifierModel).totalFactor) : domain.id === 'cardiovascular' ? cardiovascularChartModel(model, view.basis) : model;
  // The models are a column beside the open one, as Patient Data lists its sections
  // (sideRail.js): one row a model, named with its tier for a screen reader, the open one
  // marked as every column marks it, and on a chart too narrow for the column, a select.
  const rows = RISK_DOMAINS.map((d) => {
    const tier = domainTier(model, d, genetics);
    return railRowHTML({ attrs: `id="risk-domain-tab-${esc(d.id)}" data-rs-domain="${esc(d.id)}" data-risk-domain="${esc(d.modelId)}" aria-label="${esc(`${d.title}: ${tier.label}`)}" aria-controls="risk-domain-panel"`, title: d.title, on: d.id === domain.id }, esc);
  });
  const list = railListHTML('Models', railGroupHTML({ label: 'Models', heading: false, rows }, esc), esc);
  const select = railSelectHTML({ label: 'Model', attrs: 'data-rs-domain-select', groups: [{ label: 'Models', heading: false, options: RISK_DOMAINS.map((d) => ({ value: d.id, text: d.title, on: d.id === domain.id })) }] }, esc);

  const domainBaselineTable = isMesa ? mesaBaselineTable(mesa, cardiovascularModifierValues(modifierModel).totalFactor) : baselineTable(model, domain);

  const laneViews = visibleLanes.map((sourceLane) => {
    const isHf = domain.id === 'cardiovascular' && sourceLane.label === 'HF hospitalization or CV death';
    const preparedLane = isCkmDetail ? { ...sourceLane, actions: sourceLane.actions.map(ckmStudyAction) } : sourceLane;
    const laneDef = isMesa ? mesaStudyLane(sourceLane, chartModel) : isHf ? hfPreventionLane(chartModel, domain, view.horizon)
      : domain.id === 'cardiovascular' ? projectedStudyLane(sourceLane, chartModel, view.horizon, 'PREVENT_ASCVD_FIRST_EVENT') : preparedLane;
    const { svg, positions, unavailable } = laneSvg(chartModel, domain, laneDef, view);
    const cards = laneDef.actions
      .filter((action) => positions.has(action.slug))
      .map((action) => hoverCard(
        action,
        patientCoordinateForAction(chartModel, domain, laneDef, action, view.horizon),
        positions.get(action.slug),
        view,
      ))
      .join('');
    const keys = laneDef.actions.map((action) => therapyDisclosure(
        action,
        patientCoordinateForAction(chartModel, domain, laneDef, action, view.horizon),
        view.horizon,
        view.lens,
        isMesa ? 'MESA coronary endpoint. Source study endpoints and populations differ; effects are transported for this scenario.' : isHf ? 'The HF outcomes are transported to PREVENT first-HF risk as a proxy. The two statin comparisons are alternatives, not additive.' : '',
      )).join('');
    return { laneDef, html: `
    <div class="rs-lane">
      <div class="rs-lane-label"><strong>${esc(laneDef.label)}</strong></div>
      ${projectionCaption(laneDef)}
      ${unavailable ? `<div class="rs-lens-unavailable"><strong>${isHf ? 'HF prevention estimate unavailable' : `${view.horizon}-year ${esc(ACTION_SPACE_LENSES[view.lens].label)}`}</strong><p>${esc(chartModel.chartRiskUnavailable ?? (isHf ? 'A valid PREVENT first-heart-failure baseline is required. This prevention view does not apply to established heart failure.' : unavailable))}</p></div>` : `<div class="rs-plot">${svg}${cards}</div>`}
      <div class="rs-therapy-list${domain.id === 'cardiovascular' ? ' rs-baselines-scroll' : ''}">${keys}</div>
    </div>` };
  });
  const trayReason = (reason) => String(reason ?? '')
    .replace(/^Not production ready\s*\((.*)\)\.?$/i, '$1')
    .replace(/^Not production ready:\s*/i, '')
    .replace(/\bnon-ARR\b/gi, 'no ARR translation')
    .replace(/\bpacket incomplete\b/gi, 'required inputs unavailable');
  const tray = domain.tray.length ? `
    <details class="panel rs-tray"><summary class="panel-head">Outside this plot</summary>
      <ul class="rs-model-list">${domain.tray.map(([name, reason, confidence]) => `<li><span class="k">${esc(name)}</span><span class="v">${esc(`${trayReason(reason)}${confidence ? ` Confidence ${confidence.toLowerCase()}.` : ''}`)}</span></li>`).join('')}</ul>
    </details>` : '';

  const cardiovascularGroups = domain.id === 'cardiovascular'
    ? (isMesa ? '' : totalCvdGroup(chartModel, domain, view)) + laneViews.map(({ laneDef, html }) => {
      const isAscvd = laneDef.label === 'ASCVD events';
      const groupId = isMesa ? 'chd' : isAscvd ? 'ascvd' : 'heart-failure';
      const groupTitle = isMesa ? 'Coronary heart disease' : isAscvd ? 'ASCVD' : 'Heart failure';
      const groupedLane = html.replace(`<div class="rs-lane-label"><strong>${esc(laneDef.label)}</strong></div>`, '');
      return `<section class="panel rs-endpoint-group" data-rs-endpoint="${groupId}" ${endpointPanelAttributes(groupId, view.endpoint)}>
        <section class="rs-endpoint-section rs-endpoint-space" aria-label="${groupTitle} action space">
          ${groupedLane}
        </section>
      </section>`;
    }).join('')
    : '';
  const endpointPanels = domain.id === 'cardiovascular' ? cardiovascularGroups : laneViews.map(({ laneDef, html }) => {
    const id = laneTabId(laneDef);
    const lane = html.replace(`<div class="rs-lane-label"><strong>${esc(laneDef.label)}</strong></div>`, '');
    return `<section class="panel rs-endpoint-group" data-rs-endpoint="${id}" ${endpointPanelAttributes(id, view.endpoint)}>
      <section class="rs-endpoint-section rs-endpoint-space" aria-label="${esc(laneDef.label)} action space">${lane}</section>
    </section>`;
  }).join('');
  const tabs = endpointTabs.map(([id, title]) => `<button type="button" id="rs-endpoint-tab-${id}" role="tab" data-rs-endpoint-tab="${id}" aria-controls="rs-endpoint-panel-${id}" aria-selected="${id === view.endpoint}" tabindex="${id === view.endpoint ? '0' : '-1'}">${esc(title)}</button>`).join('');
  const toolbar = domain.id === 'cardiovascular' ? actionSpaceControls(view) : isCkmDetail ? '<span>Study relative effects · Native follow-up periods</span>' : '';
  const domainGroups = tabs ? `<div class="rs-endpoint-workspace"><nav class="rs-folder-tabs amd-tabs" role="tablist" aria-label="${esc(domain.title)} endpoints">${tabs}</nav>${toolbar ? `<div class="rs-chart-toolbar">${toolbar}</div>` : ''}${endpointPanels}</div>` : '';

  const page = `
    <div class="rs-workspace${isCkmDetail ? ' ckm-workspace' : ''}" id="risk-domain-panel" role="region" aria-labelledby="risk-domain-tab-${esc(domain.id)}">
      <section class="rs-main">${domain.id === 'cardiovascular' && fhFinding(genetics) ? `
        ${fhReclassificationPanel(modifierModel, domain, fhFinding(genetics), mesa)}` : ''}
        <section class="panel rs-model"><div class="panel-head rs-baseline-header">${isMesa ? mesaBaselineHeading() : baselineHeading(model, domain)}</div>
          <div class="rs-model-block">
            ${domainBaselineTable}
            ${isMesa ? '' : baselineHeading(model, domain, true)}
          </div>
        </section>
        ${isCkmDetail ? ckmModifiers(model, domain.id) : cardiovascularRiskEnhancers(modifierModel, domain)}
        ${domain.id === 'cardiovascular' && context ? `<section class="panel rs-model rs-context" aria-label="Context">${context}</section>` : ''}
        ${isCkmDetail ? ckmContext(model, domain.id) : ''}
        ${domainGroups}
        ${isMesa ? '' : tray}
      </section>
    </div>`;
  return railLayoutHTML({
    className: 'risk-screen',
    head: railHeadHTML({ title: 'Risk Modeling', select }, esc),
    list,
    page: `<div class="side-rail-page"><div class="risk-page risk-body">${page}</div></div>`
  });
}
