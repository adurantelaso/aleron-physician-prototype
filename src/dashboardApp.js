import {
  coherentPhysicianCasePatientId,
  currentReceiptBackedReleasePackageIsValid,
  displayValue,
  physicianReleasePackageFamily,
  releasePackageTransitionIsMonotonic,
  releasePreviewAliasesAreConsistent
} from './dashboardAdapter.js?v=physician-ai-care-plan-v9';
import { formatTrendLine } from './wearableSummary.js?v=dead-code-1';
import { formatClinicalNumber, resultText, unitText } from './clinicalValueFormat.js?v=physician-ai-care-plan-v1';
import { baselineResults, riskSpaceView } from './riskSpaceView.js?v=amd-1';
import { screeningPanel } from './screeningView.js?v=amd-1';
import { screeningSchedule, screeningsDoneByOrders } from './screeningSchedule.js?v=amd-1';
import { orderFor, proposedRows, stepOrder } from './problemRules.js?v=amd-2';
import { assessmentPlan, assessmentPlanAsData, planBoxes, planToFinish } from './planRecord.js?v=amd-2';
import { wantsFromRecording } from './planView.js?v=amd-1';
import { sweetenedCoffee } from './foodDiary.js';
import { assessmentPlanPageHTML } from './assessmentPlanView.js?v=amd-2';
import { draftsFor, withKaraDrafts } from './karaDrafts.js?v=amd-2';
import { inferredPlan, planOnFile } from './inferredPlan.js?v=amd-2';
import { planInput } from './planInput.js?v=amd-1';
import { latestBloodPressure, officeBloodPressure, metricHistoryMarkup, observationReferenceSpec, vitalsReferenceMarkup, referenceMethodMarkup, trailingMean } from './metricHistory.js?v=amd-1';
import { QUEST_ELITE_HEALTH_PROFILE } from './questElitePanel.js?v=quest-elite-panel-v1';
import { workspacePatientSummary, workspaceShellHTML } from './workspaceView.js?v=amd-1';
import { statusHTML } from './recordPage.js?v=page-7';
import { accountControlHTML, physicianDisplayName, sidebarHeadHTML } from './sessionChrome.js?v=amd-1';
import { RECORD_TABS, newOrderFormHTML, recordView, summaryDocHTML, summaryLogsHTML, unfinishedEncounters, wrapDrawerHTML } from './recordViews.js?v=amd-2';
import { SECTION_ICON_PATHS } from './sectionIcons.js?v=icons-1';
import { prescriptionLine } from './prescribing.js?v=amd-1';
import { orderFulfilment } from './ordering.js?v=amd-1';
import { esc } from './html.js?v=html-1';
import { counted, panelHead } from './panels.js?v=panels-1';
import { railGroupHTML, railHeadHTML, railLayoutHTML, railListHTML, railRowHTML, railSelectHTML } from './sideRail.js?v=amd-1';
import { questReference } from './questReferenceRanges.js?v=ranges-1';
import { clockTime, isToday, longDay, shortDay } from './dates.js?v=dates-1';
import { unsignedNotes, encounterTitle, followUpOf, historyOf, latestHeldVisit, noteTitle, stoppedSupplements, visitSummaries } from './encounterRecord.js?v=amd-1';
import { nextEncounter, upcomingVisits, visitStart, visitWhen } from './nextVisit.js?v=amd-1';
import { provenanceText } from './provenance.js?v=provenance-1';
import { intakeAnswer, intakeItems, intakeSupplements, tobaccoText } from './intakeHistory.js?v=intake-1';
import { geneticCard, geneticCardHTML, geneticStepOrder as geneticStepOrderFor } from './geneticFindings.js?v=amd-2';

// Vitality is out of scope for V1 (Jason, 2026-07-24). The tab is removed from
// navigation so the surface is unreachable; vitalityView() and its adapter path
// remain in place, unrouted, so the section can be restored by re-adding the label.
// The chart reads bottom up: Patient Data, Risk Modeling, then Assessment & Plan. The
// record (Orders, Encounters, Notes) sits under a line, and the chats under another
// (Jason, Nov 25, after Dr. Mizani's history-and-physical order).
const CHART_TABS = [
  ['patient-data', 'Patient Data'],
  ['risk', 'Risk Modeling'],
  ['plan', 'Assessment & Plan'],
  ['orders', 'Orders'],
  ['encounters', 'Encounters'],
  ['notes', 'Notes']
];
// The chart's audit trail is reached from the patient's name in the rail, not the rail itself.
const ACTIVITY_TAB = 'journal';

// Patient Data reads in the order of a history and physical (Jason, Nov 25, after Dr.
// Mizani): what the member cares about, his story, his history, medicines and allergies,
// vitals, then results. Flagged results is no longer a section: each table keeps its Flag
// column and Assessment & Plan accounts for every flagged result.
const PATIENT_DATA_VIEWS = [
  ['person', 'Goals & Background'],
  ['symptomatology', 'Symptomatology'],
  ['history', 'History'],
  ['medications-allergies', 'Medications & Allergies'],
  ['wearables', 'Wearables & Vitals'],
  ['labs', 'Labs'],
  ['genetics', 'Genetics'],
  ['screening', 'Screening']
];
export const FIRST_PATIENT_DATA_VIEW = PATIENT_DATA_VIEWS[0][0];
// Snapshot leads the sections while a visit with this patient is under way (Dec 1).
export const SNAPSHOT_VIEW = 'snapshot';
const patientDataViews = (state) => (state.visitLiveForPatient ? [[SNAPSHOT_VIEW, 'Snapshot'], ...PATIENT_DATA_VIEWS] : PATIENT_DATA_VIEWS);

export { esc, icon };

export function renderFatalError(app, title, errorMessage) {
  app.innerHTML = `<main class="login-shell"><section class="login-card"><h1>${esc(title)}</h1><p class="error-line">${esc(errorMessage)}</p></section></main>`;
}

function stateText(value) {
  return String(value ?? 'unknown').replaceAll('_', ' ');
}

/** Soft-humanize snake_case event names for Activity (keep clinical tokens readable). */
function humanizeEventName(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return 'Not recorded';
  if (!raw.includes('_') && /[A-Z]/.test(raw)) return raw;
  return raw
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bAi\b/g, 'AI')
    .replace(/\bId\b/g, 'ID')
    .replace(/\bCkd\b/g, 'CKD')
    .replace(/\bKfre\b/g, 'KFRE');
}

function empty(message) {
  return `<div class="empty-state">${esc(message)}</div>`;
}

const KARA_MARK = '<span class="nav-icon kara-mark" aria-hidden="true"></span>';
const CHEVRON_BACK = '<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true" data-icon="back"><path d="M14.5 6 8.5 12l6 6"/></svg>';

function icon(name) {
  // Kara's tab carries her picture, small, so it reads apart from Patient Chat. Drawn by the
  // stylesheet: the chart's markup carries no image element outside its own views.
  if (name === 'aleron-ai') return KARA_MARK;
  const paths = {
    // The Plan: a checklist, as drawn (plan-door/draw-plan.mjs).
    plan: '<path d="M10 6.5h10M10 12h10M10 17.5h10"/><path d="M3.8 6.6l1.4 1.4 2.6-2.8M3.8 12.1l1.4 1.4 2.6-2.8M3.8 17.6l1.4 1.4 2.6-2.8"/>',
    'patient-data': '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',
    risk: '<path d="M12 3.5l7 3v5.3c0 4.1-2.8 7.8-7 8.7-4.2-.9-7-4.6-7-8.7V6.5l7-3Z"/><path d="M8.5 13.2l2.2-2.2 2.1 2.1 2.8-3.8"/>',
    screening: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20"/><path d="M8.5 11h5M11 8.5v5"/>',
    vitality: '<path d="M3 18l6-6 4 4 8-8"/><path d="M17 8h4v4"/>',
    ...SECTION_ICON_PATHS,
    journal: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M8 3.5v4M16 3.5v4M4 10h16"/>',
    // Inbox and Panel have their own marks, copied from the standard's icon set
    // (design/physician-workspace/project/assets/Icons/inbox.svg and panel.svg): the Inbox
    // borrowed Patient Chat's bubble and the Panel borrowed Patient Data's person.
    inbox: '<path d="M3.5 13.5 6 6.2A1.8 1.8 0 0 1 7.7 5h8.6A1.8 1.8 0 0 1 18 6.2l2.5 7.3"/><path d="M3.5 13.5V18a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5v-4.5h-5l-1.5 2.5h-4l-1.5-2.5z"/>',
    panel: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M15.5 5.2a3.5 3.5 0 0 1 0 6.6"/><path d="M17.5 14.3c2.4.6 4 2.7 4 5.7"/>',
    // Libraries: an open book, drawn to the same stroke (Nov 20).
    libraries: '<path d="M3.5 5.5c2.8-1.2 5.8-1.1 8.5.9v13c-2.7-2-5.7-2.1-8.5-.9z"/><path d="M20.5 5.5c-2.8-1.2-5.8-1.1-8.5.9v13c2.7-2 5.7-2.1 8.5-.9z"/>',
    'patient-chat': '<path d="M5 6.5h14a2 2 0 0 1 2 2v6.2a2 2 0 0 1-2 2H10.5L6 20v-3.3H5a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z"/>'
  };
  return `<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;
}

const LAB_DISPLAY_METADATA = Object.freeze({
  hba1c: { reference: '<5.7', models: 'PREVENT (optional) · FINDRISC · CKD phenotype · Metabolic phenotype' },
  fasting_glucose: { reference: '70-99', models: 'FINDRISC · CVD phenotype · CKD phenotype · Metabolic phenotype' },
  homa_ir: { reference: 'Models: >2.5 metabolic · >3.0 cardiovascular', flagAgainst: '≤2.5', models: 'CVD phenotype · CKD phenotype · Metabolic phenotype' },
  total_cholesterol: { reference: '<200', models: 'PREVENT · CAIDE' },
  hdl: { reference: '≥40 (male)', referenceBySex: { female: '≥50 (female)', male: '≥40 (male)' }, models: 'PREVENT' },
  apob: { reference: 'Target <90 primary prevention · risk enhancer ≥120', flagAgainst: '<90', models: 'CVD phenotype' },
  lpa: { reference: '<75', models: 'CVD phenotype' },
  // LDL-C and triglycerides against the usual laboratory references; hs-CRP against the risk
  // enhancer Modeling names. None says what a model uses, so "Used by" is left to the record.
  ldl_c: { reference: '<100' },
  triglycerides: { reference: '<150' },
  hscrp: { reference: 'Risk enhancer ≥2', flagAgainst: '<2' },
  egfr: { reference: '≥90', models: 'PREVENT · CKD-PC / KFRE' },
  uacr: { reference: '<30', models: 'PREVENT · CKD-PC / KFRE' },
  hba1c_mmol_mol: { reference: '<39', models: 'QDiabetes (planned)' },
});

const OBSERVATION_DISPLAY_METADATA = Object.freeze({
  blood_pressure: { reference: '<130/80', models: 'PREVENT · CKD phenotype · CAIDE' },
  systolic_bp: { reference: '<120', models: 'PREVENT · CKD phenotype · CAIDE' },
  resting_hr: { reference: '60-100', models: 'CKD context · Vitality context' },
  sleep_duration: { reference: '≥7 h/night', models: 'Vitality context' },
  sleep_efficiency: { reference: 'Personal baseline', models: 'Vitality context' },
  overnight_spo2_nadir: { reference: 'Clinical context required', models: 'Not directly modeled' },
  overnight_spo2_mean: { reference: 'Clinical context required', models: 'Not directly modeled' },
  overnight_odi: { reference: '<5 conventional', models: 'Not directly modeled' },
  hrv_rmssd: { reference: 'Personal baseline', models: 'Vitality context' },
  hrv_sdnn: { reference: 'Personal baseline', models: 'Vitality context' },
  steps: { reference: 'Personal goal', models: 'Vitality context' },
  active_minutes: { reference: '≥150 min/week', models: 'CAIDE · Vitality context' },
  vo2max: { reference: 'Age/sex benchmark', models: 'CVD phenotype · Metabolic phenotype · Vitality context' },
  crf_percentile: { reference: '≥50th percentile', models: 'CVD phenotype · Metabolic phenotype · CAIDE' },
});

// Whose result it is, for a reference that depends on sex or age. A bare sex is still taken.
const labWho = (who) => (who && typeof who === 'object' ? who : { sex: who, age: null });
const whoOf = (model) => ({ sex: model?.patient?.sex ?? null, age: typeof model?.patient?.age === 'object' ? model.patient.age?.value : model?.patient?.age ?? null });

function labReferenceRange(row, who = null) {
  const { sex, age } = labWho(who);
  const emitted = row.reference_range ?? row.referenceRange ?? row.normal_range ?? row.reference;
  if (typeof emitted === 'string' || typeof emitted === 'number') return String(emitted);
  if (emitted && typeof emitted === 'object') {
    const display = emitted.display ?? emitted.label ?? emitted.text;
    if (display != null) return String(display);
    const low = emitted.low ?? emitted.min;
    const high = emitted.high ?? emitted.max;
    if (low != null && high != null) return `${low}-${high}`;
    if (low != null) return `≥${low}`;
    if (high != null) return `<${high}`;
  }
  const metadata = LAB_DISPLAY_METADATA[String(row.key ?? '').toLowerCase()];
  const bySex = /^f|^w/i.test(String(sex ?? '')) ? 'female' : /^m/i.test(String(sex ?? '')) ? 'male' : null;
  // A clinical target the chart names comes first; then the range the laboratory prints.
  return metadata?.referenceBySex?.[bySex] ?? metadata?.reference ?? (questReference(row.key, sex, age) || 'Not recorded');
}

function observationReferenceRange(row) {
  const emitted = row.reference_range ?? row.referenceRange ?? row.normal_range ?? row.reference;
  if (typeof emitted === 'string' || typeof emitted === 'number') return String(emitted);
  return OBSERVATION_DISPLAY_METADATA[String(row.key ?? '').toLowerCase()]?.reference ?? 'Not recorded';
}

function observationModelReferences(row) {
  if (row.model_references) return row.model_references;
  return OBSERVATION_DISPLAY_METADATA[String(row.key ?? '').toLowerCase()]?.models ?? 'Not referenced';
}

// Wearables & Vitals core set (Jason, 2026-10-06). These rows repeat another row or add minimal decision value;
// their values stay in the record and in model inputs.
const OMITTED_OBSERVATION_ROWS = new Set(['sleep_efficiency', 'overnight_spo2_mean']);
const BLOOD_PRESSURE_COMPONENT_KEYS = new Set(['systolic_bp', 'systolic_blood_pressure', 'diastolic_bp', 'diastolic_blood_pressure']);

function omittedObservationRow(key, groupKeys) {
  if (OMITTED_OBSERVATION_ROWS.has(key)) return true;
  if (BLOOD_PRESSURE_COMPONENT_KEYS.has(key)) return groupKeys.has('blood_pressure');
  return key === 'crf_percentile' && groupKeys.has('vo2max');
}

function bloodPressureSetting(row) {
  if (row.key !== 'blood_pressure' && !BLOOD_PRESSURE_COMPONENT_KEYS.has(row.key)) return '';
  const text = `${row.label ?? ''} ${provenanceText(row.provenance) ?? ''}`;
  return /office|clinic/i.test(text) ? 'office' : /home/i.test(text) ? 'home' : '';
}

function ordinalPercentile(value) {
  const suffix = { one: 'st', two: 'nd', few: 'rd', other: 'th' }[new Intl.PluralRules('en-US', { type: 'ordinal' }).select(Number(value))];
  return `${value}${suffix} percentile`;
}

function trendText(value) {
  return String(value ?? '')
    .replace(/\s*Prior sample comparison was not emitted\.?/i, '')
    .replace(/\s*No multi-day series yet\.?/i, '')
    .trim();
}

function sparklineSvg(values) {
  const nums = (values || []).map(Number).filter((n) => Number.isFinite(n));
  if (nums.length < 2) return '';
  const w = 88;
  const h = 22;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const span = max - min || 1;
  const pts = nums.map((v, i) => {
    const x = (i / (nums.length - 1)) * w;
    const y = h - ((v - min) / span) * (h - 2) - 1;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  return `<svg class="wearable-spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="${pts}"/></svg>`;
}

function temporalValue(value, unit = '') {
  if (value == null || !Number.isFinite(Number(value))) return 'Not recorded';
  const formatted = formatClinicalNumber(Number(value), unit);
  return `${formatted}${unit ? (unit === '%' ? unit : ` ${unit}`) : ''}`;
}

function signedTemporalValue(value, unit = '') {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 'Not recorded';
  const sign = numeric > 0 ? '+' : numeric < 0 ? '−' : '';
  return `${sign}${temporalValue(Math.abs(numeric), unit)}`;
}

// A record's date, read on its own: "Nov 13, 2026".
function temporalDate(value) {
  return shortDay(value, { withYear: true }) || String(value ?? 'Not recorded');
}

function temporalPointDate(point) {
  return point?.local_date
    ?? point?.effective_at
    ?? point?.observed_at
    ?? point?.collected_at
    ?? point?.measured_at
    ?? point?.recorded_at
    ?? point?.date;
}

function temporalSeries(row) {
  const windowSeries = row.window_summary?.series_tail;
  const explicitSeries = [row.temporal_series, row.history, row.observations, row.series]
    .find((candidate) => Array.isArray(candidate));
  const source = Array.isArray(windowSeries) ? windowSeries : (explicitSeries ?? []);
  const fromWindow = Array.isArray(windowSeries);
  const rawPoints = [...source];
  if (!fromWindow) rawPoints.push(row);

  const points = rawPoints.map((point) => {
    const dateValue = temporalPointDate(point);
    const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(String(dateValue ?? '')) ? `${dateValue}T12:00:00Z` : dateValue);
    const value = Number(point?.value);
    if (Number.isNaN(date.getTime()) || !Number.isFinite(value)) return null;
    return {
      local_date: date.toISOString().slice(0, 10),
      time: date.getTime(),
      value,
      unit: String(point?.units ?? point?.unit ?? row.units ?? '').trim(),
      method: String(point?.method ?? point?.assay_method ?? row.method ?? row.assay_method ?? '').trim(),
      specimen: String(point?.specimen ?? point?.specimen_type ?? row.specimen ?? row.specimen_type ?? '').trim(),
    };
  }).filter(Boolean);

  const incompatibility = [
    { field: 'unit', label: 'Units differ across observations.' },
    { field: 'method', label: 'Measurement methods differ across observations.' },
    { field: 'specimen', label: 'Specimen types differ across observations.' },
  ].find(({ field }) => {
    const values = points.map((point) => point[field].toLowerCase());
    const populated = values.filter(Boolean);
    return new Set(populated).size > 1 || (populated.length > 0 && populated.length !== values.length);
  });
  if (incompatibility) return { points: [], state: 'not_comparable', reason: incompatibility.label };

  const byDate = new Map();
  points.sort((a, b) => a.time - b.time).forEach((point) => byDate.set(point.local_date, point));
  const comparable = [...byDate.values()];
  return comparable.length >= 2
    ? { points: comparable, state: 'ready', reason: '' }
    : { points: comparable, state: 'single', reason: 'No prior comparable result in this record.' };
}

function temporalRowState(row, { kind = 'vital' } = {}) {
  if (kind !== 'wearable') {
    const series = temporalSeries(row);
    if (series.state === 'not_comparable') return { headline: 'Not comparable', detail: series.reason };
    if (series.points.length < 2) return { headline: 'Single observation', detail: series.reason };
    const latest = series.points.at(-1);
    const prior = series.points.at(-2);
    const difference = latest.value - prior.value;
    return {
      headline: Math.abs(difference) < 0.0001
        ? 'Unchanged since prior result'
        : `Latest ${signedTemporalValue(difference, row.units)} from prior result`,
      detail: `Prior ${temporalValue(prior.value, row.units)} · ${temporalDate(prior.local_date)}.`,
    };
  }
  const window = row.window_summary;
  if (!window) {
    return {
      headline: row.trend_state === 'building_baseline' ? 'Baseline forming' : 'Single observation',
      detail: trendText(row.trend_line) || 'No comparable history in this record.',
    };
  }
  if (!window.density_met) {
    return {
      headline: 'Baseline forming',
      detail: `${window.n_days_present ?? 0}/${window.n_days_required ?? 0} days available for the ${window.window ?? 'selected'} window.`,
    };
  }

  const latest = Number(row.value);
  const recent = Number(window.value);
  const difference = latest - recent;
  const comparable = Number.isFinite(latest) && Number.isFinite(recent);
  const headline = !comparable
    ? `${window.window ?? 'Recent'} mean ${temporalValue(window.value, row.units)}`
    : Math.abs(difference) < 0.0001
      ? `Latest matches ${window.window ?? 'recent'} mean`
      : `Latest ${signedTemporalValue(difference, row.units)} from ${window.window ?? 'recent'} mean`;

  if (window.baseline_value == null || window.delta_pct == null) {
    return {
      headline,
      detail: `${window.window ?? 'Recent'} mean ${temporalValue(window.value, row.units)} · Personal baseline is still forming.`,
    };
  }
  const deltaPct = Number(window.delta_pct);
  const direction = Math.abs(deltaPct) < 3 ? 'stable' : deltaPct > 0 ? 'increased' : 'decreased';
  return {
    headline,
    detail: `Recent mean ${direction} · ${temporalValue(window.value, row.units)} vs ${temporalValue(window.baseline_value, row.units)} baseline (${signedTemporalValue(deltaPct, '%')}).`,
  };
}

function temporalTrendChart(row, { kind = 'vital' } = {}) {
  const points = temporalSeries(row).points;
  if (points.length < 2) return '';
  const width = 760;
  const height = 228;
  const frame = { left: 52, right: 18, top: 24, bottom: 36 };
  const baseline = kind === 'wearable' ? Number(row.window_summary?.baseline_value) : Number.NaN;
  const yValues = points.map((point) => point.value);
  if (Number.isFinite(baseline)) yValues.push(baseline);
  const rawMin = Math.min(...yValues);
  const rawMax = Math.max(...yValues);
  const padding = Math.max((rawMax - rawMin) * 0.12, Math.abs(rawMax || 1) * 0.02, 0.5);
  const yMin = rawMin - padding;
  const yMax = rawMax + padding;
  const firstTime = points[0].time;
  const lastTime = points.at(-1).time;
  const timeSpan = lastTime - firstTime || 1;
  const x = (time) => frame.left + ((time - firstTime) / timeSpan) * (width - frame.left - frame.right);
  const y = (value) => frame.top + ((yMax - value) / (yMax - yMin || 1)) * (height - frame.top - frame.bottom);

  const segments = [];
  let segment = [];
  points.forEach((point, index) => {
    if (kind === 'wearable' && index > 0 && point.time - points[index - 1].time > 1.5 * 24 * 60 * 60 * 1000) {
      if (segment.length) segments.push(segment);
      segment = [];
    }
    segment.push(point);
  });
  if (segment.length) segments.push(segment);
  const lines = segments.map((series) => `<polyline class="temporal-series-line" points="${series.map((point) => `${x(point.time).toFixed(1)},${y(point.value).toFixed(1)}`).join(' ')}"/>`).join('');
  const dots = points.map((point, index) => `<circle class="temporal-series-point${index === points.length - 1 ? ' temporal-series-point-latest' : ''}" cx="${x(point.time).toFixed(1)}" cy="${y(point.value).toFixed(1)}" r="${index === points.length - 1 ? 4 : 2.5}"><title>${esc(`${temporalDate(point.local_date)}: ${temporalValue(point.value, row.units)}`)}</title></circle>`).join('');
  const baselineLabelY = Number.isFinite(baseline) ? Math.max(y(baseline) - 23, 5) : 0;
  const baselineLine = Number.isFinite(baseline)
    ? `<line class="temporal-baseline-line" x1="${frame.left}" x2="${width - frame.right}" y1="${y(baseline).toFixed(1)}" y2="${y(baseline).toFixed(1)}"/>`
    : '';
  const baselineLabel = Number.isFinite(baseline)
    ? `<rect class="temporal-chart-label-bg" x="${width - frame.right - 176}" y="${baselineLabelY.toFixed(1)}" width="176" height="18"/><text class="temporal-chart-label temporal-chart-baseline-label" x="${width - frame.right - 8}" y="${(baselineLabelY + 12).toFixed(1)}">Personal baseline ${esc(temporalValue(baseline, row.units))}</text>`
    : '';
  const title = `${row.label ?? row.key}${kind === 'wearable' ? ' daily' : ''} observations from ${temporalDate(points[0].local_date)} through ${temporalDate(points.at(-1).local_date)}`;
  const caption = kind === 'wearable'
    ? 'Daily observations use their actual dates. Missing days are left as gaps. The dashed line is the emitted personal baseline.'
    : 'Comparable observations use their actual dates. Lines connect recorded results only; no smoothing or interpolation is applied.';
  return `<figure class="temporal-history-figure">
    <svg class="temporal-history-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
      <title>${esc(title)}</title>
      <line class="temporal-chart-axis" x1="${frame.left}" x2="${frame.left}" y1="${frame.top}" y2="${height - frame.bottom}"/>
      <line class="temporal-chart-axis" x1="${frame.left}" x2="${width - frame.right}" y1="${height - frame.bottom}" y2="${height - frame.bottom}"/>
      <text class="temporal-chart-label" x="${frame.left - 8}" y="${frame.top + 4}" text-anchor="end">${esc(temporalValue(yMax, row.units))}</text>
      <text class="temporal-chart-label" x="${frame.left - 8}" y="${height - frame.bottom + 4}" text-anchor="end">${esc(temporalValue(yMin, row.units))}</text>
      ${baselineLine}${lines}${dots}${baselineLabel}
      <text class="temporal-chart-label" x="${frame.left}" y="${height - 10}">${esc(temporalDate(points[0].local_date))}</text>
      <text class="temporal-chart-label" x="${width - frame.right}" y="${height - 10}" text-anchor="end">${esc(temporalDate(points.at(-1).local_date))}</text>
    </svg>
    <figcaption>${esc(caption)}</figcaption>
  </figure>`;
}

function temporalHistoryId(group, row, index) {
  const raw = `${group.id}-${row.key ?? row.label ?? index}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `temporal-history-${raw}-${index}`;
}

// The arrow that opens a row's history sits in front of its name, so every arrow in a table
// stands in one column whatever the name's length.
function temporalHistoryControl(row, panelId, description = 'history', qualifyHrv = false) {
  const label = row.label ?? row.key;
  const hrv = qualifyHrv && /^HRV \((RMSSD|SDNN)\)$/.exec(label);
  const name = hrv ? `HRV<span class="observation-inline-qualifier"> (${hrv[1]})</span>` : esc(label);
  return `<span class="patient-measure-with-history"><span class="temporal-history-control"><input class="temporal-history-toggle" type="checkbox" id="${esc(`${panelId}-toggle`)}" aria-controls="${esc(panelId)}" aria-label="${esc(`${label} ${description}`)}"><label class="temporal-history-trigger" data-temporal-history-trigger="${esc(panelId)}" for="${esc(`${panelId}-toggle`)}" title="${esc(`View ${label} ${description}`)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></label></span><span>${name}</span></span>`;
}

function temporalHistoryDetail(row, { panelId, kind = 'vital', patient = {} } = {}) {
  const points = temporalSeries(row).points;
  const window = row.window_summary;
  if (points.filter(point => Number.isFinite(point.value)).length < 2) return '';
  if (kind === 'wearable') return metricHistoryMarkup(row, points, panelId, patient);
  const latestSeriesPoint = points.at(-1);
  const latestScalar = Number(row.value);
  const lineageMismatch = kind === 'wearable' && Number.isFinite(latestScalar) && Math.abs(latestScalar - latestSeriesPoint.value) > 0.0001
    ? `<p class="temporal-lineage-note"><strong>Lineage check.</strong> The latest scalar (${esc(temporalValue(latestScalar, row.units))}) and latest daily observation (${esc(temporalValue(latestSeriesPoint.value, row.units))}) are separate emitted values. Their aggregation relationship is not supplied.</p>`
    : '';
  const recentRows = points.slice(-7).reverse().map((point) => `<tr><td>${esc(temporalDate(point.local_date))}</td><td>${esc(temporalValue(point.value, row.units))}</td></tr>`).join('');
  const stats = kind === 'wearable'
    ? `<div><dt>${esc(window.window ?? 'Selected')} mean</dt><dd>${esc(temporalValue(window.value, row.units))}</dd></div>
        <div><dt>Personal baseline</dt><dd>${esc(temporalValue(window.baseline_value, row.units))}</dd></div>
        <div><dt>Change from baseline</dt><dd>${esc(signedTemporalValue(window.delta_pct, '%'))}</dd></div>
        <div><dt>Coverage</dt><dd>${esc(`${window.n_days_present ?? 0} days · minimum ${window.n_days_required ?? 0}`)}</dd></div>`
    : `<div><dt>Previous result</dt><dd>${esc(temporalValue(points.at(-2).value, row.units))}</dd></div>
        <div><dt>Change from previous</dt><dd>${esc(signedTemporalValue(latestSeriesPoint.value - points.at(-2).value, row.units))}</dd></div>
        <div><dt>Observations</dt><dd>${esc(String(points.length))}</dd></div>`;
  const observationLabel = kind === 'wearable' ? 'Daily observation' : 'Observation';
  return `<section class="temporal-history-panel" id="${esc(panelId)}" data-temporal-history-panel="${esc(panelId)}" aria-label="${esc(`${row.label ?? row.key} history`)}">
    <div class="temporal-history-body">
      <header><div><span class="section-label">${esc(`${points.length} ${kind === 'wearable' ? 'daily' : 'comparable'} observations · through ${temporalDate(window?.as_of_date ?? points.at(-1).local_date)}`)}</span><h3>${esc(row.label ?? row.key)}</h3></div><div><strong>${esc(temporalValue(kind === 'wearable' ? row.value : latestSeriesPoint.value, row.units))}</strong><small>${kind === 'wearable' ? 'Latest recorded snapshot' : 'Latest comparable result'}</small></div></header>
      <dl class="temporal-history-stats">${stats}</dl>
      ${lineageMismatch}
      ${temporalTrendChart(row, { kind })}
      <details class="temporal-observation-history"><summary>Recent observations</summary><table><thead><tr><th scope="col">Date</th><th scope="col">${observationLabel}</th></tr></thead><tbody>${recentRows}</tbody></table></details>
    </div>
  </section>`;
}

function measuredValue(row) {
  const display = String(displayValue(row.value, row.units, row.state ?? row.status));
  const unit = String(row.units ?? '');
  const numeric = (typeof row.value === 'number' && Number.isFinite(row.value))
    || (typeof row.value === 'string' && row.value.trim() !== '' && Number.isFinite(Number(row.value)));
  if (!numeric || !unit) return { html: esc(display), state: true };

  const suffix = unit === '%' || unit === '％' ? unit : ` ${unit}`;
  if (!display.endsWith(suffix)) return { html: esc(display), state: true };
  const value = display.slice(0, -suffix.length);
  const separator = suffix.slice(0, suffix.length - unit.length);
  return {
    html: `<span class="measure-value">${esc(value)}</span>${esc(separator)}<span class="measure-unit">${esc(unit)}</span>`,
    state: false,
  };
}

function dataRows(rows, { wearables = false, includeSource = true } = {}) {
  return rows.map((row) => {
    const measure = measuredValue(row);
    const measureClass = `measure${measure.state ? ' measure-state' : ''}`;
    if (!wearables) {
      return `
    <div class="data-row" role="row">
      <div class="data-name" role="rowheader"><strong>${esc(row.label ?? row.key)}</strong></div>
      <div class="${measureClass}">${measure.html}</div>
      <div class="provenance" data-patient-source role="cell">${esc(provenanceText(row.provenance) || 'Not recorded')}</div>
    </div>`;
    }
    const state = row.trend_state || 'snapshot_only';
    const visibleTrend = trendText(row.trend_line);
    const trend = visibleTrend ? `<small class="trend-line trend-${esc(state)}">${esc(visibleTrend)}</small>` : '';
    const spark = sparklineSvg(row.sparkline);
    return `
    <div class="data-row wearable-row" data-trend-state="${esc(state)}" role="row">
      <div class="data-name" role="rowheader"><strong>${esc(row.label ?? row.key)}</strong></div>
      <div class="wearable-measure">
        ${spark}
        <div class="${measureClass}">${measure.html}</div>
      </div>
      <div class="data-context" role="cell">${trend || '<small class="trend-line">Single snapshot</small>'}</div>
      ${includeSource ? `<div class="provenance" data-patient-source role="cell">${esc(provenanceText(row.provenance) || 'Not recorded')}</div>` : ''}
    </div>`;
  }).join('');
}

function contextItem(value) {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return String(value ?? '');
  if (value.gene) return [value.gene, value.variant ?? value.genotype, value.classification, value.zygosity].filter(Boolean).join(' · ');
  if (value.condition || value.relation) {
    const onset = value.onset_age == null ? null : `onset ${value.onset_age}`;
    return [value.condition, value.relation, onset].filter(Boolean).join(' · ');
  }
  return value.label ?? value.title ?? value.name ?? value.value ?? JSON.stringify(value);
}

function contextRows(model, { includeGenetics = false } = {}) {
  const rows = [];
  if (model.patientData.familyHistory.length) rows.push({ label: 'Family history', value: model.patientData.familyHistory.map(contextItem).join('; '), provenance: 'patient packet' });
  if (model.patientData.symptoms.length) rows.push({ label: 'Symptoms', value: model.patientData.symptoms.map(contextItem).join('; '), provenance: 'patient packet' });
  if (includeGenetics && model.patientData.genetics?.length) rows.push({ label: 'Genetics', value: model.patientData.genetics.map(contextItem).join('; '), provenance: 'patient packet' });
  return rows;
}

function patientDataGroup(model, group, { context = false, includeGenetics = false, wearables = false } = {}) {
  const rows = context ? [...group.measurements, ...contextRows(model, { includeGenetics })] : group.measurements;
  if (!rows.length) return '';
  return `<section class="data-group" role="rowgroup" data-clinical-group="${esc(group.id)}"><div class="data-group-entry"><h2>${esc(group.label)}</h2></div><div class="data-rows">${dataRows(rows, { wearables })}</div></section>`;
}

function patientDataGroups(model, groupIds, { includeUncategorized = false, includeGenetics = false, groupLabels = {} } = {}) {
  const wearableLayout = groupIds.length === 1 && groupIds[0] === 'wearables';
  const groups = model.patientData.groups
    .filter((group) => groupIds.includes(group.id))
    .map((group) => patientDataGroup(model, { ...group, label: groupLabels[group.id] ?? group.label }, { context: group.id === 'context', includeGenetics, wearables: wearableLayout }))
    .join('');
  const uncategorized = model.patientData.uncategorized.length
    ? `<section class="data-group" role="rowgroup" data-clinical-group="uncategorized"><div class="data-group-entry"><h2>Other / Uncategorized</h2></div><div class="data-rows">${dataRows(model.patientData.uncategorized)}</div></section>`
    : '';
  const body = groups + (includeUncategorized ? uncategorized : '');
  if (!body) return '';
  const header = wearableLayout
    ? '<div class="patient-record-head" role="row"><span role="columnheader">Measure</span><span role="columnheader">Result</span><span role="columnheader">Trend</span><span role="columnheader">Source</span></div>'
    : '<div class="patient-record-head" role="row"><span role="columnheader">Measure</span><span role="columnheader">Result</span><span role="columnheader">Source</span></div>';
  return `<div class="clinical-groups patient-record-table ${wearableLayout ? 'patient-record-table-wearables patient-record-table-with-source' : ''}" role="table">${header}${body}</div>`;
}

// Whether a result is outside its reference: 'High', 'Low' or nothing. Only a reference the
// chart holds as a plain bound or range is read, so a value with no reference on record is
// never flagged.
export function labFlag(row, who = null) {
  if (row?.value == null || row.value === '' || row.state === 'not_collected') return '';
  const reference = LAB_DISPLAY_METADATA[String(row.key ?? '').toLowerCase()]?.flagAgainst ?? labReferenceRange(row, who);
  const value = Number(row.value);
  // A result in words (urinalysis: "Negative", "Clear") against a reference in words: it is
  // abnormal when it is not the reference's word.
  if (!Number.isFinite(value)) {
    const said = String(row.value).trim().toLowerCase();
    return reference !== 'Not recorded' && !/\d/.test(reference) && !/\d/.test(said) && said !== reference.trim().toLowerCase() ? 'Abnormal' : '';
  }
  const range = /^\s*(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)/.exec(reference);
  if (range) return value < Number(range[1]) ? 'Low' : value > Number(range[2]) ? 'High' : '';
  const bound = /^\s*(<|≤|>|≥)\s*(\d+(?:\.\d+)?)/.exec(reference);
  if (!bound) return '';
  const limit = Number(bound[2]);
  if (bound[1] === '<') return value >= limit ? 'High' : '';
  if (bound[1] === '≤') return value > limit ? 'High' : '';
  if (bound[1] === '>') return value <= limit ? 'Low' : '';
  return value < limit ? 'Low' : '';
}

function labResultValue(row) {
  if (row.state === 'not_collected') return 'Not collected';
  const numeric = (typeof row.value === 'number' && Number.isFinite(row.value))
    || (typeof row.value === 'string' && row.value.trim() !== '' && Number.isFinite(Number(row.value)));
  return numeric ? resultText(row.value, row.key) : displayValue(row.value, '', row.state ?? row.status);
}

function patientMeasurementDate(row, { wearable = false } = {}) {
  if (row?.synthetic_assumption === true && row?.date_label === 'Demo assumption') return 'Not recorded';
  if (row?.date_label) return String(row.date_label);
  const raw = row?.observed_at ?? row?.collected_at ?? row?.measured_at ?? row?.recorded_at;
  if (!raw) return 'Not recorded';
  // A value over a window carries the window's last day, plainly, like every other date.
  return temporalDate(raw);
}

const OBSERVATION_LABELS = { blood_pressure: 'Blood pressure', overnight_spo2_nadir: 'Overnight SpO₂ minimum', overnight_spo2_mean: 'Overnight SpO₂ average', vo2max: 'VO₂ max', crf_percentile: 'Cardiorespiratory fitness' };

// The rows a group of observations shows, each named as the table names it, with VO2 max
// carrying the fitness percentile beside it.
function observationRows(group, vitalsReview = false) {
  const groupKeys = new Set(group.measurements.map((row) => row.key));
  const fitnessPercentile = groupKeys.has('vo2max') ? group.measurements.find((row) => row.key === 'crf_percentile' && row.value != null && Number.isFinite(Number(row.value))) : null;
  return group.measurements.filter((row) => row.display_in_observation_table === true || !omittedObservationRow(row.key, groupKeys)).map((original) => {
    let row = { ...original, label: original.display_in_observation_table === true ? original.label : OBSERVATION_LABELS[original.key] ?? original.label, units: original.key === 'steps' ? 'steps' : original.units };
    if (vitalsReview && ['hrv_rmssd', 'hrv_sdnn'].includes(row.key)) row.label = `HRV (${row.key === 'hrv_sdnn' ? 'SDNN' : 'RMSSD'})`;
    if (row.key === 'vo2max' && fitnessPercentile) {
      const models = [...new Set([observationModelReferences(row), observationModelReferences(fitnessPercentile)].flatMap((text) => text.split(' · ')))].join(' · ');
      row = { ...row, reference: observationReferenceRange(fitnessPercentile), fitness_percentile: Number(fitnessPercentile.value), model_references: models };
    }
    return { original, row };
  });
}

// One observation as its row reads: its result, the day it was measured, and what qualifies
// it (where blood pressure was taken, asleep, the fitness percentile).
function observationReading(row, original, { wearable = false, vitalsReview = false } = {}) {
  const setting = bloodPressureSetting(original);
  // "asleep" appears only when the data says resting heart rate was measured during sleep.
  const historyPoints = row.preview_history?.points ?? row.preview_history?.year?.[row.key]?.points ?? temporalSeries(row).points;
  const restingHr = ['resting_hr', 'overnight_resting_hr'].includes(row.key);
  const restingPoints = restingHr ? historyPoints : [];
  const sleepAverage = restingHr && (row.key === 'overnight_resting_hr' || row.preview_history?.definition === 'sleep_average') && restingPoints.length > 0;
  const latestPoint = sleepAverage ? restingPoints.at(-1)
    : vitalsReview && row.key === 'active_minutes' ? historyPoints.findLast(point => Number.isFinite(point.value)) : null;
  let result = latestPoint ? displayValue(latestPoint.value, row.units) : displayValue(row.value, row.units, row.state ?? row.status);
  if (row.key === 'crf_percentile' && row.value != null && String(row.value).trim() !== '' && Number.isFinite(Number(row.value))) {
    result = ordinalPercentile(row.value);
  }
  const measuredDate = latestPoint ? patientMeasurementDate({ observed_at: latestPoint.local_date }) : patientMeasurementDate(row, { wearable });
  const qualifiers = [setting, sleepAverage || row.measurement_setting === 'asleep' ? 'asleep' : null, row.fitness_percentile == null ? null : ordinalPercentile(row.fitness_percentile)].filter(Boolean).join(' · ');
  return { setting, historyPoints, sleepAverage, result, measuredDate, qualifiers };
}

// A reading against a plain numeric reference: a bound ("<120", "≥40") or a range ("70-99").
// Anything else, or a reading that is not one number, carries no mark.
export function plainReferenceFlag(value, reference) {
  const reading = typeof value === 'number' ? value : /^-?\d+(?:\.\d+)?$/.test(String(value ?? '').trim()) ? Number(value) : NaN;
  if (!Number.isFinite(reading)) return '';
  const text = String(reference ?? '').trim();
  const bound = /^(<|≤|<=|>|≥|>=)\s*(\d+(?:\.\d+)?)(?![\d/])/.exec(text);
  if (bound) {
    const limit = Number(bound[2]);
    if (bound[1] === '<') return reading >= limit ? 'High' : '';
    if (bound[1] === '≤' || bound[1] === '<=') return reading > limit ? 'High' : '';
    if (bound[1] === '>') return reading <= limit ? 'Low' : '';
    return reading < limit ? 'Low' : '';
  }
  const range = /^(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)(?![\d/])/.exec(text);
  if (range) return reading < Number(range[1]) ? 'Low' : reading > Number(range[2]) ? 'High' : '';
  return '';
}

function vitalsMeasurementSource(row) {
  const history = row.preview_history;
  const yearSource = history?.year?.[row.key]?.source;
  const source = provenanceText(yearSource || row.provenance);
  return source.replace(/ (?:nightly|sleep) (?:RMSSD|SDNN)$/i, '');
}

function observationComparison(row, { historyPoints, sleepAverage }, patient, vitalsReview, referenceBasis = 'personal') {
  // Each reference names its kind literally and opens its source or calculation.
  // Where the reference is a limit it also carries the word that marks the row (metricHistory.js).
  const age = typeof patient.age === 'object' ? patient.age?.value : patient.age;
  const referenceSpec = row.context_reference ?? observationReferenceSpec(row.key, { unit: row.units, points: historyPoints, age, sex: patient.sex, sleepAverage, percentile: row.fitness_percentile, device: provenanceText(row.provenance), referenceBasis });
  const rawReference = observationReferenceRange(row);
  const reference = ({ 'Personal baseline': 'Not recorded', 'Personal goal': 'Not recorded', 'Age/sex benchmark': 'Not recorded' })[rawReference] ?? rawReference;
  const numericReference = /[0-9]/.test(String(reference));
  const referenceHasUnit = String(reference).toLowerCase().includes(String(row.units || '').toLowerCase()) || /\b(?:min|h)\/(?:week|night)\b|percentile/i.test(String(reference));
  const referenceDisplay = numericReference && row.units && !referenceHasUnit
    ? String(reference).replace(/(\d+(?:\.\d+)?(?:\/\d+)?(?:-\d+(?:\.\d+)?)?)/, `$1 ${row.units}`)
    : reference;
  // The row's mark: the reference's own word where it is a limit; for a plain numeric
  // reference (a bound or a range the record gives), the reading against it.
  const flag = referenceSpec ? referenceSpec.flag ?? '' : plainReferenceFlag(row.value, reference);
  const flagBasis = referenceSpec?.flag ? referenceSpec.flagBasis ?? '' : '';
  const readingNote = vitalsReview ? referenceSpec?.activitySummary ?? flagBasis : flagBasis;
  const referenceMarkup = referenceSpec ? referenceMethodMarkup(referenceSpec, vitalsReview) : numericReference ? `<span>${esc(referenceDisplay)}</span>` : '';
  return { age, referenceSpec, numericReference, reference, referenceMarkup, flag, flagBasis, readingNote };
}

// A row's key as a link from Assessment & Plan names it (main.js, findingPlace): lower case,
// words joined by underscores. The row a link opened is marked as the open item is (styles.css,
// .is-target) and brought into view.
const rowKeyOf = (key) => String(key ?? '').toLowerCase().replace(/-/g, '_');
const targetRowOf = (state) => (state?.apTarget?.kind === 'row' ? state.apTarget.key : '');

function patientObservationGroup(group, { wearable = false, patient = {}, singleLine = false, showTrend = true, referenceBasis = 'personal', vitalsReview = false, target = '' } = {}) {
  if (!group?.measurements?.length) return '';
  const kind = wearable ? 'wearable' : 'vital';
  const rows = observationRows(group, vitalsReview).map(({ original, row }, index) => {
    const temporalState = temporalRowState(row, { kind });
    const panelId = temporalHistoryId(group, row, index);
    // Preview history opens the chart even when the packet holds a single reading.
    const detail = row.preview_history
      ? metricHistoryMarkup(row, temporalSeries(row).points, panelId, patient)
      : temporalHistoryDetail(row, { panelId, kind, patient });
    const { historyPoints, sleepAverage, result, measuredDate, qualifiers } = observationReading(row, original, { wearable, vitalsReview });
    const { age, referenceSpec, numericReference, reference, referenceMarkup, flag, flagBasis, readingNote } = observationComparison(row, { historyPoints, sleepAverage }, patient, vitalsReview, referenceBasis);
    const measure = temporalHistoryControl(row, panelId, detail ? 'history' : 'context', vitalsReview);
    // "High", "Low" and "Abnormal" (outside the reference) mark the row and take the hazard
    // colour, as Labs marks them; "Above usual" and "Below usual" stay gold, since leaving one's
    // own range is a change and is not called high or low. The number stays ink either way.
    // The mark has its own column, Flag, and holds only the word. Where it rests on an average,
    // that average is printed under the latest reading, and the reading stays in ink
    // (is-reading): one night's 7.8 h is not itself out of range.
    const hazard = flag === 'High' || flag === 'Low' || flag === 'Abnormal';
    const single = temporalState.headline === 'Single observation';
    const redundantDetail = ['Single snapshot.', 'Latest sample only.', 'No prior comparable result in this record.'].includes(temporalState.detail);
    const source = provenanceText(row.provenance) || 'Not recorded';
    const rowSource = vitalsReview ? vitalsMeasurementSource(row) || 'Not recorded' : '';
    const sourceCell = vitalsReview
      ? `<td class="patient-observation-source" data-vitals-row-source="${esc(rowSource)}">${esc(rowSource)}</td>` : '';
    const measurementDate = !detail && measuredDate !== 'Not recorded'
      ? `<div><dt>Measurement date</dt><dd>${esc(measuredDate)}</dd></div>` : '';
    const context = vitalsReview
      ? (measurementDate ? `<dl class="observation-metadata">${measurementDate}</dl>` : '')
      : `<dl class="observation-metadata">${singleLine ? `<div><dt>Latest observation</dt><dd>${esc(result)} · ${esc(measuredDate)}${qualifiers ? ` · ${esc(qualifiers)}` : ''}</dd></div>${redundantDetail ? '' : `<div><dt>Observation detail</dt><dd>${esc(temporalState.detail)}</dd></div>`}` : ''}<div><dt>Source</dt><dd>${esc(source)}</dd></div>${referenceSpec || numericReference ? '' : `<div><dt>Reference</dt><dd>${esc(reference)}</dd></div>`}<div><dt>Used by</dt><dd>${esc(observationModelReferences(row))}</dd></div></dl>`;
    const evidence = vitalsReview && referenceSpec ? `<div class="vitals-reference-details">${vitalsReferenceMarkup(row.key, referenceSpec, age)}</div>` : '';
    const expanded = detail
      ? detail.replace('</section>', `${evidence}${context}</section>`)
      : `<section class="temporal-history-panel metric-context-expansion" id="${esc(panelId)}" data-temporal-history-panel="${esc(panelId)}" aria-label="${esc(row.label ?? row.key)} context">${evidence}${context}</section>`;
    const marked = target && rowKeyOf(row.key) === target;
    return `<tr class="patient-temporal-row${hazard ? ' is-flagged' : ''}${marked ? ' is-target' : ''}" data-row-key="${esc(rowKeyOf(row.key))}" data-temporal-state="${esc(row.trend_state || 'snapshot_only')}">
      <td class="patient-lab-name">${measure}</td>
      <td class="patient-lab-result"><span class="observation-latest-value${flagBasis ? ' is-reading' : ''}">${esc(result)}</span>${singleLine && qualifiers ? `<span class="observation-inline-qualifier"> · ${esc(qualifiers)}</span>` : ''}${readingNote ? ` <span class="observation-flag-basis">${esc(readingNote)}</span> ` : ''}<small class="observation-latest-date"${singleLine ? ' hidden' : ''}>${esc(measuredDate)}${qualifiers ? ` · ${esc(qualifiers)}` : ''}</small></td>
      <td class="patient-lab-flag-cell">${flag ? `<span class="patient-lab-flag${hazard ? '' : ' is-advisory'}">${esc(flag)}</span>` : ''}</td>
      <td class="patient-observation-context"${showTrend ? '' : ' hidden'}><strong${single ? ' class="observation-single"' : ''}>${esc(single ? 'One reading' : singleLine ? temporalState.headline.replace('average', 'avg') : temporalState.headline)}</strong>${singleLine ? `<small hidden>${esc(temporalState.detail)}</small>` : redundantDetail ? '' : `<small>${esc(temporalState.detail)}</small>`}</td>
      <td class="patient-observation-reference">${referenceMarkup}</td>${sourceCell}
    </tr><tr class="temporal-history-row"><td colspan="${4 + Number(showTrend) + Number(vitalsReview)}">${expanded}</td></tr>`;
  }).join('');
  return `<tbody data-clinical-group="${esc(group.id)}">${rows}</tbody>`;
}

// The groups the observation tables read: the wearables with time below 90% SpO2 among them,
// wherever the packet filed it.
function observationSourceGroups(model) {
  const ungroupedOxygen = (model.patientData?.uncategorized ?? []).filter(row => row.key === 'overnight_spo2_t90');
  return (model.patientData?.groups ?? []).map(group => group.id === 'wearables'
    ? { ...group, measurements: [...group.measurements, ...ungroupedOxygen] }
    : group);
}

function patientObservationGroups(model, { measurementKeys = null, measureHeading = 'Measure', singleLine = false, showTrend = true, referenceBasis = 'personal', vitalsReview = false } = {}) {
  const sourceGroups = observationSourceGroups(model);
  if (measurementKeys?.includes('respiratory_rate') && !sourceGroups.some(group => group.measurements?.some(row => row.key === 'respiratory_rate'))) {
    sourceGroups.push({ id: 'wearables', measurements: [{ key: 'respiratory_rate', label: 'Respiratory rate', value: 'Not recorded', units: 'breaths/min' }] });
  }
  if (measurementKeys?.includes('overnight_spo2_t90') && !sourceGroups.some(group => group.measurements?.some(row => row.key === 'overnight_spo2_t90'))) {
    sourceGroups.push({ id: 'wearables', measurements: [{ key: 'overnight_spo2_t90', label: 'Time below 90% SpO₂ (T90)', value: 'Not recorded', units: '% of sleep' }] });
  }
  const selectedGroups = measurementKeys
    ? [{ id: 'wearables', measurements: sourceGroups.flatMap(group => group.measurements ?? []).filter(row => measurementKeys.includes(row.key)).sort((a, b) => measurementKeys.indexOf(a.key) - measurementKeys.indexOf(b.key)) }]
    : sourceGroups;
  const groups = selectedGroups
    .filter((group) => ['blood-pressure-sleep', 'wearables'].includes(group.id))
    .map((group) => measurementKeys
      ? { ...group, measurements: group.measurements.filter((row) => measurementKeys.includes(row.key)) }
      : group)
    .map((group) => patientObservationGroup(
      { ...group, label: group.id === 'blood-pressure-sleep' ? 'Vitals' : group.label },
      { wearable: group.id === 'wearables', patient: model.patient, singleLine, showTrend, referenceBasis, vitalsReview, target: targetRowOf(model.state) },
    ))
    .join('');
  if (!groups) return '';
  return `<div class="patient-lab-table-scroll"><table class="patient-lab-table patient-observation-table observation-four-columns${singleLine ? ' observation-single-line' : ''}"${vitalsReview ? ' data-vitals-review' : ''}${referenceBasis === 'population' ? ' data-reference-basis="population"' : ''}>
    <colgroup><col class="patient-observation-col-measure"><col class="patient-observation-col-result"><col class="patient-observation-col-flag">${showTrend ? '<col class="patient-observation-col-context">' : ''}<col class="patient-observation-col-reference">${vitalsReview ? '<col class="patient-observation-col-source">' : ''}</colgroup>
    <thead><tr><th scope="col">${esc(measureHeading)}</th><th scope="col" class="patient-lab-result-head">Latest</th><th scope="col">Flag</th>${showTrend ? '<th scope="col">Trend</th>' : ''}<th scope="col">Reference</th>${vitalsReview ? '<th scope="col">Source</th>' : ''}</tr></thead>
    ${groups}
  </table></div>`;
}

// What the patient reported, as Symptomatology lists it: the recording's labels, or the
// record's symptoms where it has none; the recording's own words are not one. The Assessment's
// foot accounts for each of them (problemRules.js, symptomAccounting).
export function reportedSymptoms(model) {
  const source = model.patientData?.symptomatology ?? model.patientData?.clinicalContext?.symptomatology ?? {};
  const transcript = source.transcript ?? source.member_narrative ?? null;
  const labels = Array.isArray(source.labels) && source.labels.length ? source.labels : (model.patientData?.symptoms ?? []);
  return labels.filter((label) => typeof label !== 'string' || label !== transcript).map((label) => (label && typeof label === 'object' ? label : { label: contextItem(label) }));
}

function symptomatologyPanel(model) {
  const source = model.patientData.symptomatology ?? model.patientData.clinicalContext?.symptomatology ?? {};
  const recordingUrl = source.recording_url ?? source.audio_url ?? null;
  const transcript = source.transcript ?? source.member_narrative ?? null;
  const prompt = source.prompt ?? null;
  const capturedAt = source.recorded_at ?? source.captured_at ?? null;
  // A date label on the chart says the date, with its year, and the time: never "Today".
  const capturedDay = shortDay(capturedAt, { withYear: true });
  const capturedAtDisplay = capturedDay ? [capturedDay, /T\d/.test(String(capturedAt)) ? clockTime(capturedAt) : ''].filter(Boolean).join(' ') : capturedAt;
  const durationSeconds = source.duration_seconds == null ? NaN : Number(source.duration_seconds);
  const duration = Number.isFinite(durationSeconds) && durationSeconds >= 0
    ? `${Math.floor(durationSeconds / 60)}:${String(Math.floor(durationSeconds % 60)).padStart(2, '0')}`
    : null;
  const recording = recordingUrl
    ? `<audio controls preload="metadata" src="${esc(recordingUrl)}">Audio playback is unavailable.</audio>`
    : '';
  const rows = reportedSymptoms(model).map((structured) => {
    const timing = [structured.duration, structured.pattern].filter(Boolean).join(' · ') || 'Not recorded';
    return `<tr>
      <td class="patient-lab-name">${esc(structured.label ?? structured.name ?? 'Symptom')}</td>
      <td>${esc(structured.status ?? 'Patient reported')}</td>
      <td>${esc(structured.severity ?? 'Not graded')}</td>
      <td>${esc(timing)}</td>
      <td class="patient-lab-source">${esc(structured.source ?? 'Onboarding')}</td>
    </tr>`;
  }).join('');
  const labelTable = rows
    ? `<div class="patient-lab-table-scroll"><table class="patient-lab-table symptom-label-table"><thead><tr><th scope="col">Symptom</th><th scope="col">Status</th><th scope="col">Severity</th><th scope="col">Duration / pattern</th><th scope="col">Source</th></tr></thead><tbody>${rows}</tbody></table></div>`
    : empty(transcript ? 'No symptoms reported.' : 'No structured symptom labels are available.');
  const said = [capturedAtDisplay, duration].filter(Boolean).join(' · ');
  const box = (title, body, qualifier = '') => `<section class="instrument-panel patient-data-panel patient-data-panel-table">${panelHead(title, { qualifier })}${body}</section>`;
  const intakeQuestion = prompt ? `<div><h4>Onboarding question</h4><blockquote>${esc(prompt)}</blockquote></div>` : '';
  const words = transcript ? `<div><h4>Patient response</h4><blockquote>${esc(transcript)}</blockquote></div>` : '';
  const account = words || intakeQuestion
    ? `<details class="temporal-observation-history symptom-transcript"${!recording ? ' open' : ''}><summary>${transcript ? 'Transcript' : 'Onboarding question'}</summary>${intakeQuestion}${words}</details>` : '';
  const body = recording || account ? `<div class="symptom-said">${recording}${account}</div>` : empty('No patient recording is attached to this record.');
  // His own account leads, as a history of present illness does; the symptoms drawn from it follow.
  return box('Patient recording', body, said) + box('Symptoms', labelTable);
}

// The tests of one kind that are ordered and not back, as the page that will show their
// result says them: what was ordered and when, where it stands, and what the patient has
// done about it (the collection they booked, the kit that reached them, their consent).
function pendingTests(model, kind) {
  return (model.state?.visitRecord?.orders ?? [])
    .filter((order) => order.kind === kind && orderFulfilment(order).open)
    .sort((a, b) => String(a.ordered_at).localeCompare(String(b.ordered_at)));
}
function pendingTestLine(order) {
  const booked = order.collection_at ? new Date(order.collection_at) : null;
  const status = orderFulfilment(order).label;
  return `${order.what}: ${[
    `ordered ${shortDay(order.ordered_at, { withYear: true })}`,
    `${status[0].toLowerCase()}${status.slice(1)}`,
    booked && !order.hold ? `collection booked ${shortDay(booked)} at ${clockTime(booked)}` : '',
    order.kit_delivered_at ? `kit delivered ${shortDay(order.kit_delivered_at)}` : '',
    order.consent === 'not_given' ? 'consent not on record' : ''
  ].filter(Boolean).join(', ')}.`;
}
const pendingTestsHTML = (orders, lead) => `<div class="empty-state pending-tests"><p>${esc(lead)}</p>${orders.map((order) => `<p>${esc(pendingTestLine(order))}</p>`).join('')}</div>`;

// What a cell says when the record holds nothing for it: nothing. "Not recorded" on most rows
// of a long table is noise, and an empty cell says the same.
const saidOrEmpty = (value) => (value === 'Not recorded' || value === 'Not directly modeled' ? '' : value);

// When every result on the Labs table was collected on one day from one source, the panel's
// head says so once and the table carries no Collected or Source column. A result worked out
// from the others ("Derived") is of that collection and says so beside its name.
function labCollection(groups) {
  const rows = groups.flatMap((group) => group.measurements).filter((row) => row.state !== 'not_collected');
  const dates = new Set(rows.map((row) => patientMeasurementDate(row)));
  const sources = new Set(rows.map((row) => provenanceText(row.provenance)).filter((source) => source !== 'Derived'));
  const [date] = dates;
  const [source] = sources;
  if (!rows.length || dates.size !== 1 || sources.size !== 1 || !source || date === 'Not recorded') return null;
  return { date, source };
}

// A Labs row's mark: "High", "Low" or "Abnormal" against its reference, or nothing. A result
// out of range flags its row, and its word carries the hazard colour; the number beside it
// stays ink (styles.css, .patient-lab-flag).
function patientLabGroup(group, { showTrend = false, sex = null, once = false, flaggedOnly = false, target = '' } = {}) {
  if (!group?.measurements?.length) return '';
  const columns = (showTrend ? 6 : 5) + (once ? 0 : 2);
  // The row a link from Assessment & Plan opened is shown, its group open, whatever the switch.
  const marked = (row) => Boolean(target) && rowKeyOf(row.key) === target;
  const holdsTarget = group.measurements.some(marked);
  const shown = group.measurements.filter((row) => !flaggedOnly || labFlag(row, sex) || marked(row));
  const rows = shown.map((row) => {
    const index = group.measurements.indexOf(row);
    const series = temporalSeries(row);
    const temporalState = temporalRowState(row, { kind: 'lab' });
    const panelId = temporalHistoryId(group, row, index);
    const detail = temporalHistoryDetail(row, { panelId, kind: 'lab' });
    const measure = detail ? temporalHistoryControl(row, panelId) : esc(row.label ?? row.key);
    const trend = series.state === 'ready'
      ? `<strong>${esc(temporalState.headline)}</strong><small>${esc(temporalState.detail)}</small>`
      : series.state === 'not_comparable'
        ? `<strong>${esc(temporalState.headline)}</strong><small>${esc(temporalState.detail)}</small>`
        : row.state === 'not_collected' ? '' : `<span>${esc('One reading')}</span>`;
    const source = provenanceText(row.provenance);
    const flag = labFlag(row, sex);
    return `<tr class="patient-temporal-row${flag ? ' is-flagged' : ''}${marked(row) ? ' is-target' : ''}" data-row-key="${esc(rowKeyOf(row.key))}">
      <td class="patient-lab-name">${measure}${once && source === 'Derived' ? '<span class="observation-inline-qualifier"> · Derived</span>' : ''}</td>
      <td class="patient-lab-result">${esc(labResultValue(row))}</td>
      <td class="patient-lab-unit">${esc(unitText(row.units))}</td>
      <td class="patient-lab-flag-cell">${flag ? `<span class="patient-lab-flag">${esc(flag)}</span>` : ''}</td>
      ${once ? '' : `<td class="patient-date-cell">${esc(row.state === 'not_collected' ? 'Not collected' : saidOrEmpty(patientMeasurementDate(row)))}</td>`}
      <td class="patient-lab-reference">${esc(saidOrEmpty(labReferenceRange(row, sex)))}</td>
      ${showTrend ? `<td class="patient-observation-context">${trend}</td>` : ''}
      ${once ? '' : `<td class="patient-lab-source">${esc(source)}</td>`}
    </tr>${detail ? `<tr class="temporal-history-row"><td colspan="${columns}">${detail}</td></tr>` : ''}`;
  }).join('');
  // Each group opens with its own section row, as the record lists' months do. The row is
  // also the group's switch (the trend switch's mechanism: a checkbox and one CSS rule), and
  // says how many results the group holds and how many are flagged, so a closed group still
  // tells her whether to open it. All groups in the unfiltered list start
  // closed, so the panel reads as a short list of its groups. With Flagged only on, a group
  // with nothing flagged is not drawn, the rest show only their flagged rows, open, and the
  // section row says only what is flagged.
  const collected = group.measurements.filter((row) => row.state !== 'not_collected');
  const flagged = collected.map((row) => labFlag(row, sex)).filter(Boolean);
  if (flaggedOnly && !flagged.length && !holdsTarget) return '';
  const flagWords = [...new Set(flagged)].map((flag) => `${flagged.filter((each) => each === flag).length} ${flag.toLowerCase()}`).join(', ');
  const count = flaggedOnly ? '' : collected.length ? `${collected.length} ${collected.length === 1 ? 'result' : 'results'}` : 'Not collected';
  return `<tbody data-clinical-group="${esc(group.id)}"><tr class="patient-lab-section"><th colspan="${columns}" scope="rowgroup"><label class="patient-lab-group"><input class="patient-lab-group-toggle" type="checkbox" aria-label="${esc(`Show ${group.label}`)}"${flaggedOnly || holdsTarget ? ' checked' : ''}><span class="patient-lab-group-name">${esc(group.label)}</span><span class="patient-lab-group-count">${esc(count)}${flagWords ? `<span class="patient-lab-group-flagged">${esc(flagWords)}</span>` : ''}</span><svg class="patient-lab-group-mark" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></label></th></tr>${rows}</tbody>`;
}

// How many results on the Labs table are flagged.
function labFlagCount(model) {
  const rows = labGroupsOnChart(model).flatMap((group) => group.measurements);
  return rows.filter((row) => labFlag(row, whoOf(model))).length;
}

// The Labs panel's one control: show only what is flagged. It is a switch, kept in the app's
// state so a redraw keeps it, with the number of flagged results beside its name; with
// nothing flagged there is nothing to narrow to, and no switch.
function labFlaggedOnlySwitch(flaggedCount, on) {
  if (!flaggedCount) return '';
  return `<label class="lab-flagged-only"><input type="checkbox" role="switch" data-lab-flagged-only${on ? ' checked' : ''}><span>Flagged only</span><span class="lab-flagged-only-count">${esc(String(flaggedCount))}</span><i class="lab-flagged-only-track" aria-hidden="true"></i></label>`;
}

// The laboratory results the record holds, wherever the packet filed them.
const LAB_GROUP_IDS = ['metabolic', 'lipids-inflammation', 'renal', 'neuro-biomarkers', 'cancer-screening'];
function labResultsOnRecord(model) {
  return model.patientData.groups
    .filter((group) => LAB_GROUP_IDS.includes(group.id))
    .flatMap((group) => group.measurements)
    .concat((model.patientData.uncategorized ?? []).filter(row => row.key !== 'overnight_spo2_t90'));
}
// Whether any is on record.
const hasLabResults = (model) => labResultsOnRecord(model).some((row) => row.value != null && row.value !== '' && row.state !== 'not_collected');

// The Labs table's groups: the Quest Elite panels, each analyte under the panel's own name,
// then whatever else the record holds.
function labGroupsOnChart(model) {
  const emitted = labResultsOnRecord(model);
  const emittedByKey = new Map(emitted.map((row) => [String(row.key ?? '').toLowerCase(), row]));
  const matchedKeys = new Set();
  const questGroups = QUEST_ELITE_HEALTH_PROFILE.panels.map((panel) => ({
    id: panel.id,
    label: panel.label,
    measurements: panel.analytes.map((analyte) => {
      const importedAliases = { cholesterol_hdl_ratio: ['chol_hdl_ratio'], non_hdl_cholesterol: ['non_hdl_c'] };
      const keys = [analyte.key, ...analyte.aliases, ...(importedAliases[analyte.key] ?? [])].map((key) => key.toLowerCase());
      const matchedKey = keys.find((key) => emittedByKey.has(key));
      if (matchedKey) {
        matchedKeys.add(matchedKey);
        return { ...emittedByKey.get(matchedKey), label: analyte.label };
      }
      return {
        key: analyte.key,
        label: analyte.label,
        value: null,
        units: analyte.units,
        state: 'not_collected',
        provenance: QUEST_ELITE_HEALTH_PROFILE.product,
        models: 'Not directly modeled',
      };
    }),
  }));
  const additional = emitted.filter((row) => !matchedKeys.has(String(row.key ?? '').toLowerCase()));
  return additional.length
    ? [...questGroups, { id: 'additional-results', label: 'Additional Patient Results', measurements: additional }]
    : questGroups;
}

function patientLabGroups(model) {
  const flaggedOnly = Boolean(model.state?.labFlaggedOnly) && labFlagCount(model) > 0;
  const allGroups = labGroupsOnChart(model);
  const showTrend = allGroups.some((group) => group.measurements.some((row) => temporalSeries(row).state !== 'single'));
  const once = Boolean(labCollection(allGroups));
  const bodies = allGroups.map((group) => patientLabGroup(group, { showTrend, sex: whoOf(model), once, flaggedOnly, target: targetRowOf(model.state) })).join('');
  if (!bodies) return '';
  return `<div class="patient-lab-table-scroll"><table class="patient-lab-table patient-lab-model-table${showTrend ? ' has-temporal-data' : ''}${once ? ' one-collection' : ''}${flaggedOnly ? ' is-flagged-only' : ''}">
    <colgroup><col class="patient-lab-col-analyte"><col class="patient-lab-col-result"><col class="patient-lab-col-unit"><col class="patient-lab-col-flag">${once ? '' : '<col class="patient-lab-col-date">'}<col class="patient-lab-col-reference">${showTrend ? '<col class="patient-lab-col-trend">' : ''}${once ? '' : '<col class="patient-lab-col-source">'}</colgroup>
    <thead><tr><th scope="col">Analyte</th><th scope="col" class="patient-lab-result-head">Result</th><th scope="col">Unit</th><th scope="col">Flag</th>${once ? '' : '<th scope="col">Collected</th>'}<th scope="col">Reference</th>${showTrend ? '<th scope="col">Trend</th>' : ''}${once ? '' : '<th scope="col">Source</th>'}</tr></thead>
    ${bodies}
  </table></div>`;
}

function patientIdentity(model) {
  return `<div class="patient-line"><strong>${esc(model.patient.name)}</strong>${model.patient.code && model.patient.code !== 'Code missing' ? `<span>${esc(model.patient.code)}</span>` : ''}<span>${esc(displayValue(model.patient.age, 'years'))}</span><span>${esc(model.patient.sex ?? 'Not recorded')}</span>${model.patient.phenotype ? `<span>${esc(model.patient.phenotype)}</span>` : ''}</div>`;
}

// The genetic result the chart holds for this patient: the stand-in report in the fixture,
// read only for the patient it names.
function patientGeneticResult(model, state) {
  const preview = state?.activeCase?.genetics_preview;
  return state?.source === 'fixture' && preview?.synthetic === true && preview?.used_by_models === false && preview.patient_id === model.patient.id ? preview : null;
}

// The patient at the head of the chart's rail: the name, and under it who they are.

// What a genetics card reads from the chart (geneticFindings.js): the panel's result, who the
// patient is, each result as the Labs table prints it with its flag, the facts on record,
// the supplements the patient logs and the orders.
function geneticContext(model) {
  const state = model.state ?? {};
  const who = whoOf(model);
  const rows = new Map(labResultsOnRecord(model).filter(recorded).map((row) => [String(row.key ?? '').toLowerCase(), row]));
  const facts = model.raw?.patient_packet?.facts ?? state.activeCase?.patient_packet?.facts ?? {};
  const fact = (key) => (typeof facts[key]?.value === 'boolean' ? facts[key].value : null);
  return {
    result: patientGeneticResult(model, state),
    sex: who.sex,
    age: who.age,
    lab(key) {
      const row = rows.get(key);
      const value = Number(row?.value);
      if (!row || !Number.isFinite(value)) return null;
      const at = row.observed_at ?? row.collected_at ?? row.measured_at ?? row.recorded_at ?? null;
      return { value, unit: row.units ?? '', text: withUnit(labResultValue(row), row.units ?? ''), at, day: patientMeasurementDate(row), flag: labFlag(row, who) };
    },
    facts: { known_ascvd: fact('known_ascvd'), statin: fact('statin') },
    supplements: (memberLogs(model)?.supplements?.items ?? []).filter((item) => item?.name).map((item) => ({ name: item.name, since: item.since ?? '' })),
    orders: state.visitRecord?.orders ?? [],
    now: new Date()
  };
}

// The order a genetics card's step starts, filled in from the step, for main.js to open in
// the visit's orders or the chart's (geneticFindings.js).
export function geneticStepOrder(model, state, key) {
  return geneticStepOrderFor(geneticContext({ ...model, state }), key);
}

// ---- The Plan (Jason, Nov 20): the chart's front door ----

const DAY_MS = 24 * 60 * 60 * 1000;
// A record's moment as the day it was where the physician is (dates.js reads a calendar day
// the same way).
const isoOf = (value) => {
  const text = String(value ?? '');
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const at = new Date(text);
  if (Number.isNaN(at.getTime())) return '';
  return `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;
};

// A vital or wearable for the Plan's rules, as its table prints it: the value and its words,
// the day (the last day of its window, for a window), its flag, the number the flag is judged
// on (the 7-day average the reference reads, where there is one), where it was taken, the
// fitness percentile beside VO2 max, and a week's active minutes where five days are on record.
function planReading(row, original, reading, flag) {
  const points = (reading.historyPoints ?? []).filter((point) => Number.isFinite(point?.value));
  const last = points.at(-1);
  const week = last ? trailingMean(points, last.local_date, 7) : null;
  const judged = week ? week.value : last ? last.value : Number(row.value);
  const days = last ? points.filter((point) => Date.parse(`${point.local_date}T00:00:00Z`) > Date.parse(`${last.local_date}T00:00:00Z`) - 7 * DAY_MS) : [];
  return {
    key: row.key,
    value: row.value,
    text: reading.result,
    at: isoOf(original.observed_at ?? original.measured_at ?? original.recorded_at ?? original.collected_at),
    through: original.date_basis === 'window_end',
    flag,
    judged,
    setting: reading.setting,
    provenance: provenanceText(original.provenance) ?? '',
    percentile: row.fitness_percentile ?? null,
    points,
    series: reading.historyPoints ?? [],
    weekTotal: days.length >= 5 ? days.reduce((sum, point) => sum + point.value, 0) : null
  };
}

function planReadings(model) {
  const readings = new Map();
  for (const group of observationSourceGroups(model)) {
    if (!['blood-pressure-sleep', 'wearables'].includes(group.id)) continue;
    for (const { original, row } of observationRows(group)) {
      if (!recorded(original) || readings.has(row.key)) continue;
      const reading = observationReading(row, original, { wearable: group.id === 'wearables' });
      const { flag } = observationComparison(row, reading, model.patient, false);
      readings.set(row.key, planReading(row, original, reading, flag));
    }
  }
  // What the tables leave out (sleep efficiency beside the hours, BMI with the body), read
  // from the record as it is, with no flag of the chart's.
  for (const group of model.patientData?.groups ?? []) {
    for (const row of group.measurements ?? []) {
      if (!recorded(row) || readings.has(row.key)) continue;
      readings.set(row.key, planReading(row, row, observationReading(row, row, { wearable: group.id === 'wearables' }), ''));
    }
  }
  return readings;
}

// The 30-day home average the vitals table flags (metricHistory.js reads it the same way):
// the home readings of the last 30 days to the latest, at least 3.
function homeBloodPressure(reading) {
  const home = (reading?.series ?? []).filter((point) => Number.isFinite(point?.systolic) && Number.isFinite(point?.diastolic));
  const end = home.at(-1)?.local_date;
  if (!end) return null;
  const [systolic, diastolic] = ['systolic', 'diastolic'].map((part) => trailingMean(home.map((point) => ({ ...point, value: point[part] })), end, 30, 3));
  return systolic && diastolic ? { systolic: Math.round(systolic.value), diastolic: Math.round(diastolic.value), readings: systolic.readings, through: end } : null;
}

// The patient's height in metres, as the record gives it (demographics), with its day.
function heightOf(facts, model) {
  const recorded = model.raw?.patient_packet?.demographics?.height_m ?? model.state?.activeCase?.patient_packet?.demographics?.height_m;
  const value = Number(recorded && typeof recorded === 'object' ? recorded.value : recorded);
  return Number.isFinite(value) && value > 0 ? { value, at: isoOf(recorded?.observed_at) } : null;
}

// The patient's ethnicity as the record codes it for the risk models (QDiabetes, PLCO): ADA's
// lower BMI for a diabetes prevention program reads it (problemRules.js, stage J2c).
function ethnicityOf(model) {
  const demographics = model.raw?.patient_packet?.demographics ?? model.state?.activeCase?.patient_packet?.demographics ?? {};
  const said = (key) => {
    const value = demographics[key] && typeof demographics[key] === 'object' ? demographics[key].value : demographics[key];
    return typeof value === 'string' && value ? value : null;
  };
  return { qdiabetes: said('ethnicity_qdiabetes'), plco: said('race_ethnicity_plco') };
}

// What the Plan's rules read from the chart (problemRules.js): every value as the chart prints
// it, from the functions that draw it, at the moment the chart is drawn.
export function planContext(model, now = new Date()) {
  const state = model.state ?? {};
  const who = whoOf(model);
  const labs = new Map(labResultsOnRecord(model).filter(recorded).map((row) => [String(row.key ?? '').toLowerCase(), row]));
  const readings = planReadings(model);
  const facts = model.raw?.patient_packet?.facts ?? state.activeCase?.patient_packet?.facts ?? {};
  const fact = (key) => {
    const value = facts[key] && typeof facts[key] === 'object' ? facts[key].value : facts[key];
    return typeof value === 'boolean' ? value : null;
  };
  const intake = model.patientData?.intake ?? null;
  const logs = memberLogs(model);
  const diary = (logs?.food_diary?.days ?? []).map((item) => item?.date).filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(String(date ?? ''))).sort();
  const symptoms = model.patientData?.symptomatology ?? model.patientData?.clinicalContext?.symptomatology ?? null;
  const risks = baselineResults(model, { includeInputs: true });
  const withState = { ...model, state };
  return {
    patient: { id: model.patient.id, firstName: firstNameOf(model), sex: who.sex, age: who.age, code: model.patient.code, ethnicity: ethnicityOf(model) },
    lab(key) {
      const row = labs.get(key);
      const value = Number(row?.value);
      if (!row || !Number.isFinite(value)) return null;
      return { key, value, unit: row.units ?? '', text: withUnit(labResultValue(row), row.units ?? ''), at: isoOf(row.observed_at ?? row.collected_at ?? row.measured_at ?? row.recorded_at), flag: labFlag(row, who) };
    },
    reading: (key) => readings.get(key) ?? null,
    // Supporting evidence uses the same current chart sources as Patient Data, including
    // physician-recorded history and prescriptions, never the patient voice scenarios.
    inventoryRecord: {
      medicines: [
        ...prescribedMedications(state.visitRecord).map((item) => ({ name: item.name, detail: item.details, status: item.status, source: item.source })),
        ...recordedHistory(withState, 'medicines').items.map((item) => ({ name: item.what, detail: item.detail, source: recordedBy(item) })),
        ...(model.patientData.medications ?? []).map((item) => typeof item === 'string' ? { name: item } : ({ name: recordField(item, ['name', 'medication_name', 'generic_name', 'label'], ''), dose: [recordField(item, ['dose', 'strength']), recordField(item, ['dose_unit', 'units', 'unit'])].filter(Boolean).join(' '), schedule: recordField(item, ['frequency', 'schedule', 'instructions']), since: recordField(item, ['since', 'started_at']), kind: item.kind, status: item.active === false ? 'Inactive' : item.status, source: provenanceText(item.source ?? 'Patient record') })),
        ...(model.patientData.medicationTherapySignals ?? []).filter((item) => item.active).map((item) => ({ name: item.label, kind: item.key, source: 'Patient record' }))
      ],
      medicineEmpty: nothingListed(withState, 'medicines', 'No medicines', { recorded: model.patientData.medicationHistoryRecorded, reported: 'No current medicines reported.', unrecorded: 'Medicines not on record.' }),
      supplements: [
        ...recordedHistory(withState, 'supplements').items.map((item) => ({ name: item.what, detail: item.detail, since: item.onset, source: recordedBy(item) })),
        ...(logs?.supplements?.items ?? []).filter((item) => item?.name).map((item) => ({ ...item, source: 'Reported in the member app' })),
        ...intakeSupplements(intake).filter((name) => !(logs?.supplements?.items ?? []).some((logged) => String(logged.name).toLowerCase() === name.toLowerCase())).map((name) => ({ name, source: intake?.source || 'Reported at intake' }))
      ],
      supplementEmpty: nothingListed(withState, 'supplements', 'No supplements', { asked: 'medicines', named: 'No supplements named at intake.', recorded: false, reported: '', unrecorded: 'Supplements not on record.' }),
      history: [
        { label: 'Allergies', text: allergyRecord(withState, state.visitRecord).items.map((item) => `${item.allergen}: ${item.reaction || 'reaction not on record'}`).join('; ') || allergyRecord(withState, state.visitRecord).words, view: 'medications-allergies' },
        ...['conditions', 'surgery'].map((key) => ({ label: key === 'conditions' ? 'Conditions' : 'Surgery', text: [intakeItems(intake, key).length ? `${intakeItems(intake, key).join('; ')} (intake)` : '', ...recordedHistory(withState, key).items.map((item) => [item.what, item.detail, recordedBy(item)].filter(Boolean).join(', '))].filter(Boolean).join('; ') || (recordedHistory(withState, key).none ? 'None recorded' : intakeAnswer(intake, key) ? 'None reported at intake' : 'Not on record'), view: 'history' })),
        { label: 'Tobacco', text: tobaccoText(intake) ? `${tobaccoText(intake)} (intake)` : 'Not on record', view: 'history' },
        ...(model.patientData.familyHistory ?? []).map((item) => ({ label: 'Family history', text: typeof item === 'string' ? item : [item.condition, item.relation || 'relative not on record', item.onset_age != null ? `onset ${item.onset_age} years` : 'age at onset not on record', item.source && provenanceText(item.source)].filter(Boolean).join('; '), view: 'history' })),
        ...recordedHistory(withState, 'family').items.map((item) => ({ label: 'Family history', text: [item.what, item.detail, item.onset].filter(Boolean).join('; '), view: 'history' })),
        ...(!(model.patientData.familyHistory ?? []).length && !recordedHistory(withState, 'family').items.length ? [{ label: 'Family history', text: nothingListed(withState, 'family', 'None known', { recorded: model.patientData.familyHistoryRecorded, reported: 'No family history reported.', unrecorded: 'Family history not on record.' }), view: 'history' }] : [])
      ],
      labs: [...labs].map(([key, row]) => ({ key, source: provenanceText(row.provenance), reference: labReferenceRange(row, who), flag: labFlag(row, who), label: row.label ?? row.name ?? key, text: withUnit(labResultValue(row), row.units ?? ''), at: isoOf(row.observed_at ?? row.collected_at ?? row.measured_at ?? row.recorded_at) }))
    },
    homeBp: homeBloodPressure(readings.get('blood_pressure')),
    // Plan sequencing reads only physician-recorded goals and preferences, never voice scripts.
    planPreferences: ['goals', 'concerns', 'preferences'].flatMap((kind) => recordedHistory(withState, kind).items.map((entry) => ({ kind, text: entry.what }))),
    concern: wantsFromRecording(symptoms?.transcript),
    // Heart failure for KDIGO 2024's SGLT2 inhibitor (stage J2c).
    facts: Object.fromEntries(['statin', 'blood_pressure_medication', 'known_ascvd', 'established_ckd', 'current_smoker', 'diabetes', 'known_heart_failure'].map((key) => [key, fact(key)])),
    intake: intake ? { completedAt: intake.completedAt ?? null, tobacco: intakeAnswer(intake, 'tobacco'), family: (intakeAnswer(intake, 'family')?.items ?? []).filter((item) => item && typeof item === 'object'), medicines: (intakeAnswer(intake, 'medicines')?.items ?? []).filter((item) => item && typeof item === 'object'), allergiesAnswered: Boolean(intakeAnswer(intake, 'allergies')) } : null,
    // Height as the record holds it, for the waist-to-height ratio the metabolic staging reads.
    height: heightOf(facts, model),
    supplements: (logs?.supplements?.items ?? []).filter((item) => item?.name).map((item) => ({ name: item.name, since: item.since ?? '', dose: item.dose ?? '', schedule: item.schedule ?? '' })),
    foodDiary: diary.length ? { from: diary[0], to: diary.at(-1), days: logs.food_diary.days, example: logs.food_diary.days.flatMap(day => day.entries ?? []).find(entry => sweetenedCoffee(entry.text))?.text ?? '' } : null,
    recording: symptoms && (symptoms.transcript || symptoms.labels?.length) ? { at: symptoms.recorded_at ?? symptoms.captured_at ?? null, transcript: symptoms.transcript ?? '', labels: Array.isArray(symptoms.labels) ? symptoms.labels : [] } : null,
    // What the patient reported, as Symptomatology lists it, each with how long where it says.
    symptoms: reportedSymptoms(model).map((item) => ({ reportId: item.symptom_id ?? item.id, label: String(item.label ?? item.name ?? ''), duration: item.duration ?? '', pattern: item.pattern ?? '', status: item.status ?? '', source: item.source || 'Patient Data: Symptoms' })),
    // The newest day a result the rules read was taken (a laboratory result, a vital or a
    // wearable, the last day of its window): the day the plan is proposed from where no problem
    // names its own findings' days.
    resultsAt: [...[...labs.values()].map((row) => isoOf(row.observed_at ?? row.collected_at ?? row.measured_at ?? row.recorded_at)), ...[...readings.values()].map((reading) => reading.at)].filter(Boolean).sort().at(-1) ?? null,
    risk(id) {
      const found = risks.find((item) => item.id === id);
      if (!found) return null;
      const value = Number.parseFloat(String(found.value));
      return { text: found.value, value: Number.isFinite(value) ? value : null, inputs: found.inputs };
    },
    genetic: geneticCard(geneticContext(withState)),
    geneticResult: patientGeneticResult(model, state),
    schedule: screeningSchedule(model.patient.code, { done: screeningDone(model, state), age: patientAgeOf(model) }),
    hasResults: hasLabResults(model),
    orders: state.visitRecord?.orders ?? [],
    now
  };
}

// The plan on file for this member, inferred by a language model from the record (Jason,
// Nov 25: "update our logic around assessment and plan to be inference based as opposed to
// rules based so that it can cover a much wider range of patient scenarios"), with the record's
// facts it names, as the chart's tables print them (planInput.js); null where none is kept, or
// before any result, and the rules propose the page.
function inferredFor(model, state, ctx) {
  const entry = planOnFile(state?.assessmentPlans, state?.activePatientId ?? model.patient?.id);
  if (!entry || !ctx.hasResults) return null;
  const withState = { ...model, state };
  const { facts } = planInput(withState, ctx, flaggedResults(model), vitalsTable(withState));
  return inferredPlan(entry, facts, ctx);
}

// The Plan's lists as she reads them now: what Aleron proposes (a plan on file, or the rules'),
// with her decisions on it.
export function planLists(model, state, now = new Date()) {
  const ctx = planContext({ ...model, state }, now);
  const inferred = inferredFor(model, state, ctx);
  if (inferred) ctx.inferred = inferred;
  return { ctx, boxes: planBoxes(inferred ? inferred.rows : proposedRows(ctx), state.visitRecord, ctx) };
}

// The chart's home page, Assessment & Plan (Jason, Nov 21), as data: the rules' groups, open
// questions and actions with her decisions on each band, Patient Data's Flagged results
// accounted for, and Kara's drafts (karaDrafts.js; none with the drafts off). The record the
// page reads holds the drafts not yet decided as a language model's proposed items.
// Kara's drafts were written against the rules' rows; where a plan on file writes the page they
// attach to nothing on it, so none is added (any she already decided stays in the record).
export function pageRecord(state) {
  const onFile = planOnFile(state.assessmentPlans, state.activePatientId);
  return withKaraDrafts(state.visitRecord ?? null, onFile ? [] : draftsFor(state.karaDrafts, state.activePatientId));
}
// The visit's Snapshot (Nov 30): what she may want at a glance while she talks, read from the chart
// as its pages read it, and nothing she has to act on: why the patient came, in their own words;
// the problems on the Assessment & Plan; medicines; allergies (in the hazard ink when there are
// any); and results flagged out of range, each with its value and unit. Open the full chart
// takes her to every page of it, the visit carrying on in a small player.
export function visitSnapshotHTML(model, state) {
  const { goal, concern, meds, allergies, problems, flagged } = snapshotFacts(model, state, { flaggedMax: 8 });
  const section = (title, body) => `<section class="visit-snap-sec"><h4>${esc(title)}</h4>${body}</section>`;
  const list = (items) => `<ul class="visit-snap-list">${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;
  const words = (said) => `<blockquote class="visit-snap-quote">“${esc(unquoted(said))}”</blockquote>`;
  return [
    goal ? section('In their words', `${words(goal)}${concern ? words(concern) : ''}`) : '',
    problems.length ? section('Problems', list(problems)) : '',
    section('Medications', meds.length ? list(meds) : '<p class="visit-snap-none">None</p>'),
    section('Allergies', allergies.state === 'listed'
      ? `<p class="visit-snap-allergy">${esc(allergies.items.map((item) => item.allergen).join(', '))}</p>`
      : `<p class="visit-snap-none">${allergies.state === 'none' ? 'No known drug allergies' : 'Not on record'}</p>`),
    flagged.length ? section('Flagged results', `<ul class="visit-snap-labs">${flagged.map(({ row, flag }) => `<li><span>${esc(row.label ?? row.key)}</span><span class="visit-snap-value">${esc(`${row.value}${row.units ? ` ${row.units}` : ''}`)}</span><span class="visit-snap-flag">${esc(flag)}</span></li>`).join('')}</ul>`) : '',
    '<button type="button" class="amd-button visit-snap-chart" data-variant="secondary" data-visit-chart>Open the full chart</button>'
  ].join('');
}

const unquoted = (said) => String(said).replace(/^["“]|["”]$/g, '');

// What the Snapshot holds, read from the chart as its pages read it: the patient's goal and
// concern from intake, medicines (on file, recorded, and prescribed in a visit), allergies, the
// problems on the Assessment & Plan, and results flagged out of range.
function snapshotFacts(model, state, { flaggedMax = Infinity } = {}) {
  const withState = { ...model, state };
  const person = model.patientData?.person ?? null;
  const goal = person?.answers?.goals ?? recordedHistory(withState, 'goals').items[0]?.what ?? '';
  const concern = person?.answers?.concerns ?? '';
  const meds = medicineNames(model, state);
  const allergies = allergyRecord(model, state.visitRecord);
  let problems = [];
  try {
    const { ctx, page } = assessmentPlanOf(model, state);
    if (ctx.hasResults) problems = (page?.assessment?.groups ?? []).flatMap((group) => group.problems).map((problem) => problem.name?.text).filter(Boolean);
  } catch {}
  const flagged = labResultsOnRecord(model)
    .map((row) => ({ row, flag: labFlag(row, model.patient.sex) }))
    .filter(({ flag }) => flag)
    .slice(0, flaggedMax);
  return { goal, concern, meds, allergies, problems, flagged };
}

// The medicines the patient takes: on file, recorded in the chart, and prescribed in a visit.
function medicineNames(model, state) {
  const withState = { ...model, state };
  const rxNames = prescribedMedications(state.visitRecord).map((m) => String(m.name ?? '').replace(/\s+(tablet|capsule|solution|patch)s?$/i, '').trim());
  const recMeds = recordedHistory(withState, 'medicines').items.map((m) => m.what);
  const fileMeds = (model.patientData?.medications ?? []).filter((m) => m?.active !== false).map((m) => (typeof m === 'string' ? m : recordField(m, ['name', 'medication_name', 'generic_name', 'label'], ''))).filter(Boolean);
  return [...new Set([...rxNames, ...recMeds, ...fileMeds].filter(Boolean))];
}

// Snapshot in the chart (Dec 1): while a visit with this patient is under way, Patient Data
// opens on it, first in its column, so what she glances at mid-call sits in the chart and the
// panel beside it holds the visit and its orders. Open sections, not boxes: each under its
// heading, its rows on hairlines. Flagged results stand beside the problems, medicines and
// allergies; the patient's own words at intake run under them, side by side.
function snapshotPanel(model, state) {
  const { goal, concern, meds, allergies, problems, flagged } = snapshotFacts(model, state);
  const section = (name, title, body, count = 0) => `<section class="snapshot-sec snapshot-${name}" aria-labelledby="snapshot-${name}-title"><h2 class="snapshot-h" id="snapshot-${name}-title">${esc(title)}${count ? ` <span class="snapshot-count">${count}</span>` : ''}</h2>${body}</section>`;
  const none = (words) => `<p class="snapshot-none">${esc(words)}</p>`;
  const results = flagged.length
    ? `<ul class="snapshot-rows snapshot-results-list">${flagged.map(({ row, flag }) => `<li><span class="snapshot-name">${esc(row.label ?? row.key)}</span><span class="snapshot-value">${esc(`${row.value}${row.units ? ` ${row.units}` : ''}`)}</span><span class="snapshot-flag">${esc(flag)}</span></li>`).join('')}</ul>`
    : none('No results out of range.');
  const problemRows = problems.length
    ? `<ul class="snapshot-rows">${problems.map((problem) => `<li>${esc(problem)}</li>`).join('')}</ul>`
    : none('No problems on the Assessment & Plan yet.');
  const allergyWords = allergies.state === 'listed' ? allergies.items.map((item) => item.allergen).join(', ') : allergies.state === 'none' ? 'No known drug allergies' : 'Not on record';
  const facts = `<dl class="snapshot-facts"><div><dt>Medications</dt><dd>${meds.length ? meds.map((med) => `<span>${esc(med)}</span>`).join('') : '<span class="is-none">None</span>'}</dd></div><div class="is-allergies${allergies.state === 'listed' ? ' is-listed' : allergies.state === 'none' ? '' : ' is-unknown'}"><dt>Allergies</dt><dd><span>${esc(allergyWords)}</span></dd></div></dl>`;
  const said = [['Goal', goal], ['Concern', concern]].filter(([, words]) => words);
  const words = said.length
    ? `<div class="snapshot-quotes">${said.map(([label, words]) => `<figure class="snapshot-quote"><figcaption>${esc(label)}</figcaption><blockquote>“${esc(unquoted(words))}”</blockquote></figure>`).join('')}</div>`
    : none('Nothing recorded at intake.');
  return `<div class="snapshot-page">${section('results', 'Flagged results', results, flagged.length)}<div class="snapshot-side">${section('problems', 'Problems', problemRows, problems.length)}${section('facts', 'Medications and allergies', facts)}</div>${section('words', 'In their words', words)}</div>`;
}

export function assessmentPlanOf(model, state, now = new Date()) {
  const record = pageRecord(state);
  const { ctx, boxes } = planLists(model, { ...state, visitRecord: record }, now);
  return { ctx, boxes, record, page: assessmentPlan(boxes, record, ctx, flaggedResults(model)) };
}

// The page as Kara is given it (Jason, Nov 21; `record.plan`): the groups, links, what is at
// stake, the open questions, both prongs of the plan and her decisions, each item with who
// wrote it (`origin`) and whether she has made it hers (`state`), from the same rules and the
// same record as the page, so the page and Kara cannot differ. The physician is never named.
export function planForKara(model, state, now = new Date()) {
  const { ctx, page } = assessmentPlanOf(model, state, now);
  return ctx.hasResults ? assessmentPlanAsData(page) : null;
}

// What the chart leaves to finish its newest visit held here (stage K1), for that visit's
// wrap-up and the rail's count: the Assessment & Plan bands to confirm and the Plan's steps
// marked Now with no order (none before any result), and the visit's follow-up. Null with no
// such visit ended, or while one is under way. `form` is the follow-up's reason being written.
export function visitLoopOf(model, state, now = new Date()) {
  const visit = latestHeldVisit(state.visitRecord);
  if (!visit) return null;
  const { ctx, page } = assessmentPlanOf(model, state, now);
  const form = state.wrapForm?.encounterId === visit.encounter_id ? state.wrapForm : null;
  return { encounterId: visit.encounter_id, followUp: followUpOf(state.visitRecord, visit), plan: ctx.hasResults && !page.waiting ? planToFinish(page) : null, form };
}

// The order a step on the Plan opens, filled in from the step, for main.js to open in the
// visit's orders or the chart's: a genetic finding's steps are its card's (geneticFindings.js).
export function planStepOrder(model, state, key, now = new Date()) {
  const [scope, ...rest] = String(key ?? '').split(':');
  if (scope === 'gene') {
    const fromCard = geneticStepOrder(model, state, rest.join(':'));
    if (fromCard) return fromCard;
  }
  const { boxes } = planLists(model, state, now);
  const rows = [...boxes.problems, ...boxes.possible, ...boxes.screening];
  for (const row of rows) {
    const step = (row.steps ?? []).find((candidate) => candidate.key === key || `${row.id}:${candidate.id}` === key);
    if (step) return stepOrder(row, step);
  }
  return null;
}

// The order a question's In practice choice opens when it is not one of the rules' steps (an
// alternative the catalog orders), filled in from its row, for main.js to open as a step's.
export function planQuestionOrder(model, state, questionId, now = new Date(), optionId = null) {
  const { boxes, page } = assessmentPlanOf(model, state, now);
  const question = page.questions?.find((item) => item.id === questionId);
  if (!question) return null;
  const optionAvailable = question.chooseEvidence && !question.alternatives.some((item) => item.orderState?.kind === 'order');
  const order = optionId
    ? optionAvailable ? question.alternatives.find((item) => item.id === optionId)?.order : null
    : question.practice?.order;
  if (!order) return null;
  const row = [...boxes.problems, ...boxes.possible].find((item) => item.id === question.rowId) ?? { id: question.rowId, name: question.ask };
  return orderFor(row, order);
}

// The chart's home page, Assessment & Plan, as of `now` (assessmentPlanView.js).
export function planPage(model, state, now = new Date()) {
  const { ctx, boxes, page: data } = assessmentPlanOf(model, state, now);
  const whose = /^m/i.test(String(ctx.patient.sex ?? '')) ? 'His' : /^f|^w/i.test(String(ctx.patient.sex ?? '')) ? 'Her' : 'Their';
  const rows = new Map([...boxes.problems, ...boxes.possible, ...boxes.screening, ...boxes.settled].map((row) => [row.id, row]));
  const ryr = activeSupplementNames(model, state?.visitRecord).find((name) => /red yeast rice/i.test(name)) ?? null;
  const inlineOrder = state?.chartOrder?.plan?.inlineRowKey ? {
    rowKey: state.chartOrder.plan.inlineRowKey,
    html: newOrderFormHTML(state.visitRecord, state.chartOrder, {
      esc,
      pharmacies: { onFile: state.workspacePreview?.pharmacies?.[model.patient.id] ?? null, choices: state.workspacePreview?.pharmacyDirectory ?? [] },
      allergies: allergyRecord(model, state.visitRecord),
      home: state.workspacePreview?.patientContacts?.[model.patient.id] ?? null,
      conflictingSupplement: ryr
    })
  } : null;
  const page = assessmentPlanPageHTML({
    page: data,
    rows,
    settled: boxes.settled ?? [],
    whose,
    open: new Set(state.planOpen ?? []),
    form: state.planForm ?? null,
    apForm: state.apForm ?? null,
    inlineOrder,
    planView: state.apPlanView,
    narrow: state.apNarrow === true,
    compact: state.apCompact === true,
    assessmentOpen: state.apAssessmentOpen === true,
    now
  });
  return `<section class="screen-frame plan-screen">${page}</section>`;
}

// Genetics: one card per finding on the panel's result (geneticFindings.js), then any other
// genetic finding the record holds, plainly. With no result, the box says what is ordered
// and waiting, or that nothing is recorded. The genetic reference itself is a library on the
// dashboard; a card's foot opens its gene there in a window of its own.
function geneticsPanel(model) {
  const card = geneticCardHTML(geneticCard(geneticContext(model)));
  const target = targetRowOf(model.state);
  const rows = model.patientData.genetics.map((finding) => `<tr data-row-key="${esc(rowKeyOf(finding.gene))}"${target && rowKeyOf(finding.gene) === target ? ' class="is-target"' : ''}>
    <td class="patient-genetics-gene">${esc(finding.gene ?? finding.label ?? 'Genetic finding')}</td>
    <td>${esc(finding.variant ?? finding.genotype ?? 'Finding recorded')}</td>
    <td>${esc([finding.classification, finding.zygosity].filter(Boolean).join(' · ') || 'Not classified')}</td>
    <td class="patient-lab-source">${esc(provenanceText(finding.source ?? 'Patient record'))}</td>
  </tr>`).join('');
  const table = rows ? `<div class="patient-lab-table-scroll"><table class="patient-lab-table patient-genetics-table"><colgroup><col><col><col><col></colgroup><thead><tr><th scope="col">Gene</th><th scope="col">Finding</th><th scope="col">Classification</th><th scope="col">Source</th></tr></thead><tbody><tr class="patient-lab-section"><th colspan="4" scope="rowgroup">Genetic Findings</th></tr>${rows}</tbody></table></div>` : '';
  if (card) return `${card}${table ? `<section class="instrument-panel patient-data-panel patient-data-panel-table">${table}</section>` : ''}`;
  const body = table || (() => {
    const pending = pendingTests(model, 'Genetic test');
    return pending.length ? pendingTestsHTML(pending, 'No result yet.') : empty('No genetic findings recorded.');
  })();
  // With no finding on record the box still says what it holds, as every other box does.
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table">${table ? '' : panelHead('Genetic findings')}${body}</section>`;
}

function recordField(value, keys, fallback = null) {
  if (typeof value === 'string') return fallback;
  for (const key of keys) {
    if (value?.[key] != null && String(value[key]).trim()) return String(value[key]);
  }
  return fallback;
}

// What the physician prescribed in a visit, as the medication list reads it. Its status says
// when it was prescribed; its source is the note it was placed in, named as that note is
// named everywhere, without saying the date again.
function prescribedMedications(record) {
  return (record?.orders ?? []).filter((item) => item.kind === 'Prescription').map((item) => {
    const encounter = (record.encounters ?? []).find((candidate) => candidate.encounter_id === item.encounter_id);
    const note = (record.notes ?? []).find((candidate) => candidate.note_id === (item.note_id ?? encounter?.note_id));
    const signed = longDay(item.ordered_at);
    return {
      name: prescriptionLine(item),
      details: item.directions,
      status: signed ? `Prescribed ${signed}` : 'Prescribed',
      source: note ? noteTitle(note, encounter) : 'Visit'
    };
  });
}

// What the physician recorded of one kind of history (encounterRecord.js), as the lists read
// it: the things recorded, and whether she recorded that there is none.
function recordedHistory(model, kind) {
  const entries = historyOf(model.state?.visitRecord, kind);
  const none = entries.find((item) => item.none) ?? null;
  return { items: entries.filter((item) => !item.none), none };
}
// Who recorded an entry, and the day, as a row's status and source say them.
const recordedOn = (entry) => `Recorded ${shortDay(entry.recorded_at, { withYear: true })}`;
const recordedBy = (entry) => entry.recorded_by ?? 'Physician';

// What a list reads when it is empty. What the physician recorded comes first: that there is
// none, with its day. Then the intake: an answer of none is said as the patient's, with its
// day, and a question with no answer is said to have none.
// A kind the intake asks inside another question (supplements, inside "medicines and
// supplements") names that question as `asked`; an answer that named only the other kind
// (medicines, no supplement) says so in `named`, and is never read as none.
function nothingListed(model, key, none, { recorded, reported, unrecorded, asked = key, named = '' }) {
  const noted = recordedHistory(model, key).none;
  if (noted) return `${none}, recorded ${shortDay(noted.recorded_at, { withYear: true })}.`;
  const intake = model.patientData.intake;
  if (!intake) return recorded ? reported : unrecorded;
  if (!intakeAnswer(intake, asked)) return 'No answer at intake.';
  if (named && intakeItems(intake, asked).length) return named;
  return `${none}, reported at ${intake.source.replace(/^Intake, /, 'intake, ')}.`;
}

// The allergies as Medications & Allergies records them, for the prescription form: each
// allergen with its reaction, or what the record says when none are listed (none known, or
// no answer at intake).
export function allergyRecord(model, visitRecord) {
  const withRecord = { ...model, state: { ...(model.state ?? {}), visitRecord } };
  const items = [
    ...recordedHistory(withRecord, 'allergies').items.map((entry) => ({ allergen: entry.what, reaction: entry.detail || '' })),
    ...(model.patientData?.allergies ?? []).map((allergy) => ({
      allergen: typeof allergy === 'string' ? allergy : recordField(allergy, ['allergen', 'substance', 'name', 'label'], ''),
      reaction: recordField(allergy, ['reaction', 'reaction_type'], '')
    }))
  ].filter((item) => item.allergen);
  if (items.length) return { state: 'listed', items, words: '' };
  const words = nothingListed(withRecord, 'allergies', 'No known allergies', { recorded: model.patientData?.allergyHistoryRecorded, reported: 'No known allergies.', unrecorded: 'Allergies not recorded.' });
  if (words === 'No answer at intake.') return { state: 'unanswered', items: [], words: 'Allergies were not answered at intake.' };
  if (words === 'Allergies not recorded.') return { state: 'unanswered', items: [], words };
  return { state: 'none', items: [], words };
}

// The one control a history panel carries: Add, which opens the panel's form in place.
const HISTORY_FORMS = {
  medicines: { add: 'Add medicine', fields: [['what', 'Medicine'], ['detail', 'Dose and schedule']] },
  supplements: { add: 'Add supplement', fields: [['what', 'Supplement'], ['detail', 'Dose and schedule']] },
  allergies: { add: 'Add allergy', fields: [['what', 'Allergen'], ['detail', 'Reaction']] },
  medical: { add: 'Add history', kinds: [['conditions', 'Condition'], ['surgery', 'Operation']], fields: [['what', 'What'], ['detail', 'When']] },
  family: { add: 'Add family history', fields: [['what', 'Condition'], ['detail', 'Relative'], ['onset', 'Age at onset']] },
  // Who the patient is and what they want: nothing here is ever recorded as "none".
  person: { add: 'Add entry', none: false, kinds: [['goals', 'Goal'], ['concerns', 'Concern'], ['preferences', 'Preference'], ['background', 'Background']], fields: [['what', 'What']] }
};
function historyControl(model, panel) {
  if (!model.state?.visitRecord) return '';
  // While the panel's form is open its Add is out of sight and out of reach, and keeps its
  // place, so the head and what is under it do not move.
  if (model.state?.historyForm?.panel === panel) return `<button type="button" class="rec-head-control is-held amd-button" data-variant="secondary" data-size="compact" disabled aria-hidden="true" tabindex="-1">${esc(HISTORY_FORMS[panel].add)}</button>`;
  return `<button type="button" class="rec-head-control amd-button" data-variant="secondary" data-size="compact" data-history-add="${panel}">${esc(HISTORY_FORMS[panel].add)}</button>`;
}
// The form, in the panel it adds to: what to record, or that there is none.
function historyForm(model, panel) {
  const open = model.state?.historyForm;
  if (open?.panel !== panel) return '';
  const form = HISTORY_FORMS[panel];
  const kind = form.kinds
    ? `<label class="rx-field"><span>Kind</span><span class="amd-select-wrap"><select class="amd-select" name="kind">${form.kinds.map(([value, label]) => `<option value="${value}">${esc(label)}</option>`).join('')}</select></span></label>`
    : '';
  const fields = form.fields.map(([name, label]) => `<label class="rx-field"><span>${esc(label)}</span><input class="amd-input" name="${name}" type="text" autocomplete="off"></label>`).join('');
  return `<form class="rx-form history-form" data-history-form="${panel}" novalidate>
    <div class="history-fields">${kind}${fields}</div>
    ${open.problem ? `<p class="error-line" role="alert">${esc(open.problem)}</p>` : ''}
    <div class="rx-actions">${form.none === false ? '' : '<button type="button" class="amd-button" data-variant="secondary" data-history-none>Record none</button>'}<button type="button" class="amd-button" data-variant="tertiary" data-history-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary">Record</button></div>
  </form>`;
}

// What the patient keeps in the member app, on file beside the case record (member_logs):
// the supplements they take and the logs they keep. Read only for the patient it is on.
function memberLogs(model) {
  const activeCase = model.state?.activeCase;
  const logs = activeCase?.member_logs;
  const id = activeCase?.patient_packet?.patient_id ?? activeCase?.patient_id;
  return logs && typeof logs === 'object' && id === model.patient.id ? logs : null;
}
const firstNameOf = (model) => String(model.patient?.name ?? '').trim().split(/\s+/)[0] || 'the patient';
// A month the record holds as "2026-04", as the chart says it: "Apr 2026".
const MONTH = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' });
const monthOf = (value) => {
  const month = /^(\d{4})-(\d{2})/.exec(String(value ?? ''));
  return month ? MONTH.format(new Date(Number(month[1]), Number(month[2]) - 1, 1)) : '';
};

// Supplements: what the physician recorded, then what the patient logs in the member app,
// each saying where it came from. The intake asks one question, medicines and supplements;
// where the patient answered none to it and logs supplements now, the panel says what the
// intake answer was, once, and nothing more.
export function activeSupplementNames(model, visitRecord = model?.state?.visitRecord) {
  const withRecord = { ...model, state: { ...(model?.state ?? {}), activeCase: model?.state?.activeCase ?? model?.raw, visitRecord } };
  const stopped = stoppedSupplements(visitRecord);
  const noted = recordedHistory(withRecord, 'supplements').items
    .filter((entry) => !entry.stopped && !stopped.has(String(entry.what ?? '').toLowerCase()))
    .map((entry) => entry.what);
  const logged = (memberLogs(withRecord)?.supplements?.items ?? [])
    .filter((item) => item?.name && !stopped.has(String(item.name).toLowerCase()))
    .map((item) => item.name);
  const intake = logged.length ? [] : intakeSupplements(model?.patientData?.intake)
    .filter((name) => name && !stopped.has(String(name).toLowerCase()));
  return [...new Set([...noted, ...logged, ...intake].filter(Boolean))];
}

function supplementsPanel(model) {
  const first = firstNameOf(model);
  const stopped = stoppedSupplements(model.state?.visitRecord);
  const noted = recordedHistory(model, 'supplements').items.filter((entry) => !entry.stopped).map((entry) => {
    const halt = stopped.get(String(entry.what ?? '').toLowerCase());
    return {
      name: entry.what,
      dose: entry.detail || 'Dose not recorded',
      since: '',
      stopped: Boolean(halt),
      source: halt ? `Stopped ${shortDay(halt.recorded_at, { withYear: true })}` : `${recordedBy(entry)}, ${shortDay(entry.recorded_at, { withYear: true })}`
    };
  });
  // A supplement the patient named at intake says so, so the chart shows how it is known.
  const intakeSource = model.patientData.intake?.source ?? '';
  const reportedAtIntake = new Set(intakeSupplements(model.patientData.intake).map((name) => name.toLowerCase()));
  const logged = (memberLogs(model)?.supplements?.items ?? []).filter((item) => item?.name).map((item) => {
    const halt = stopped.get(String(item.name).toLowerCase());
    return {
      name: item.name,
      dose: [item.dose, item.schedule].filter(Boolean).join(' · ') || 'Dose not given',
      since: monthOf(item.since),
      stopped: Boolean(halt),
      source: halt ? `Stopped ${shortDay(halt.recorded_at, { withYear: true })}` : reportedAtIntake.has(String(item.name).toLowerCase()) ? `${intakeSource}; logged in the member app` : `Logged by ${first} in the member app`
    };
  });
  const listed = [...noted, ...logged];
  const interactive = Boolean(model.state?.sessionChrome && model.state?.visitRecord);
  const rows = listed.map((item) => {
    // Stop is the row's control, in a last column of its own, never inside the Source sentence.
    const stopBtn = interactive && !item.stopped ? `<button type="button" class="ap-link" data-stop-supplement="${esc(item.name)}" aria-label="${esc(`Stop ${item.name}`)}">Stop</button>` : '';
    return `<tr>
    <td class="patient-lab-name">${esc(item.name)}</td>
    <td>${esc(item.dose)}</td>
    <td>${esc(item.since)}</td>
    <td class="patient-lab-source">${esc(item.source)}</td>${interactive ? `
    <td class="patient-lab-act">${stopBtn}</td>` : ''}
  </tr>`;
  }).join('');
  const body = rows
    ? `<div class="patient-lab-table-scroll"><table class="patient-lab-table"><thead><tr><th scope="col">Supplement</th><th scope="col">Dose / schedule</th><th scope="col">Taken since</th><th scope="col">Source</th>${interactive ? '<th scope="col" class="patient-lab-act"><span class="pw-visually-hidden">Actions</span></th>' : ''}</tr></thead><tbody>${rows}</tbody></table></div>`
    : empty(nothingListed(model, 'supplements', 'None', { asked: 'medicines', named: 'None named at intake.', recorded: false, reported: '', unrecorded: 'Supplements not recorded.' }));
  const intake = model.patientData.intake;
  const answeredNone = logged.length && intakeAnswer(intake, 'medicines') && !intakeItems(intake, 'medicines').length && !intakeSupplements(intake).length;
  const intakeLine = answeredNone ? `<p class="rs-axis-note">${esc(`${first} answered "None" to medicines and supplements at intake on ${shortDay(intake.completedAt, { withYear: true })}.`)}</p>` : '';
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table" aria-label="Supplements">${panelHead('Supplements', { qualifier: listed.length ? counted(listed.length, 'supplement', 'supplements') : '', control: historyControl(model, 'supplements') })}${body}${intakeLine}${historyForm(model, 'supplements')}</section>`;
}

function medicationPanel(model) {
  const intake = model.patientData.intake;
  const prescribed = prescribedMedications(model.state?.visitRecord);
  const medications = (model.patientData.medications ?? []).map((medication) => {
    const name = typeof medication === 'string'
      ? medication
      : recordField(medication, ['name', 'medication_name', 'generic_name', 'label'], 'Not recorded');
    const dose = recordField(medication, ['dose', 'strength']);
    const doseUnit = recordField(medication, ['dose_unit', 'units', 'unit']);
    const details = [dose && doseUnit ? `${dose} ${doseUnit}` : dose, recordField(medication, ['route']), recordField(medication, ['frequency', 'schedule', 'instructions'])].filter(Boolean).join(' · ');
    return {
      name,
      details: details || (intake ? 'Name and dose not given' : 'Not recorded'),
      status: recordField(medication, ['status'], medication?.active === false ? 'Inactive' : intake ? 'Reported by patient' : 'Current medication reported'),
      source: recordField(medication, ['provenance', 'source'], 'Patient record'),
    };
  });
  // A kind of medicine the patient reported taking, where the record holds no name or dose
  // for it. A kind the patient does not take is not a medication and is not listed.
  const therapySignals = (model.patientData.medicationTherapySignals ?? []).filter((signal) => signal.active).map((signal) => ({
    name: signal.label,
    details: 'Name and dose not recorded',
    status: 'Reported by patient',
    source: 'Patient record',
  }));
  // A medicine the patient named to the physician, as she recorded it.
  const noted = recordedHistory(model, 'medicines').items.map((entry) => ({ name: entry.what, details: entry.detail || 'Dose not recorded', status: recordedOn(entry), source: recordedBy(entry) }));
  const listed = [...prescribed, ...noted, ...medications, ...therapySignals];
  const medicationRows = listed.map((item) => `<tr>
    <td class="patient-lab-name">${esc(item.name)}</td>
    <td>${esc(item.details)}</td>
    <td>${esc(item.status)}</td>
    <td class="patient-lab-source">${esc(provenanceText(item.source))}</td>
  </tr>`).join('');
  const medicationBody = medicationRows
    ? `<div class="patient-lab-table-scroll"><table class="patient-lab-table"><thead><tr><th scope="col">Medication / therapy</th><th scope="col">Dose / schedule</th><th scope="col">Status</th><th scope="col">Source</th></tr></thead><tbody>${medicationRows}</tbody></table></div>`
    : empty(nothingListed(model, 'medicines', 'None', { recorded: model.patientData.medicationHistoryRecorded, reported: 'No current medications were reported.', unrecorded: 'Medications not recorded.' }));

  const allergies = [
    ...recordedHistory(model, 'allergies').items.map((entry) => [entry.what, entry.detail || 'Not recorded', recordedOn(entry), recordedBy(entry)]),
    ...(model.patientData.allergies ?? []).map((allergy) => [
      typeof allergy === 'string' ? allergy : recordField(allergy, ['allergen', 'substance', 'name', 'label'], 'Not recorded'),
      recordField(allergy, ['reaction', 'reaction_type'], 'Not recorded'),
      recordField(allergy, ['severity', 'status'], 'Not recorded'),
      recordField(allergy, ['provenance', 'source'], 'Patient record')
    ])
  ];
  const allergyRows = allergies.map(([allergen, reaction, status, source]) => `<tr>
    <td class="patient-lab-name">${esc(allergen)}</td>
    <td>${esc(reaction)}</td>
    <td>${esc(status)}</td>
    <td class="patient-lab-source">${esc(source)}</td>
  </tr>`).join('');
  const allergyBody = allergyRows
    ? `<div class="patient-lab-table-scroll"><table class="patient-lab-table"><thead><tr><th scope="col">Allergen</th><th scope="col">Reaction</th><th scope="col">Severity / status</th><th scope="col">Source</th></tr></thead><tbody>${allergyRows}</tbody></table></div>`
    : empty(nothingListed(model, 'allergies', 'None known', { recorded: model.patientData.allergyHistoryRecorded, reported: 'No allergies were reported.', unrecorded: 'Allergies not recorded.' }));

  return `<section class="instrument-panel patient-data-panel patient-data-panel-table" aria-label="Medications">${panelHead('Medications', { qualifier: listed.length ? counted(listed.length, 'item', 'items') : '', control: historyControl(model, 'medicines') })}${medicationBody}${historyForm(model, 'medicines')}</section>
    ${supplementsPanel(model)}
    <section class="instrument-panel patient-data-panel patient-data-panel-table" aria-label="Allergies">${panelHead('Allergies', { qualifier: allergies.length ? counted(allergies.length, 'allergy', 'allergies') : '', control: historyControl(model, 'allergies') })}${allergyBody}${historyForm(model, 'allergies')}</section>`;
}

// What the patient reported about themselves: conditions, surgery and tobacco. Each row says
// what was reported and where it came from: the intake, or the physician who recorded it at
// a visit. A question the intake left open, and no one has answered since, says so.
function medicalHistoryPanel(model) {
  const intake = model.patientData.intake;
  const head = panelHead('Medical history', { control: historyControl(model, 'medical') });
  const target = targetRowOf(model.state);
  const row = (label, reported, source, key = '') => `<tr${key ? ` data-row-key="${esc(key)}"${key === target ? ' class="is-target"' : ''}` : ''}><td class="patient-lab-name">${esc(label)}</td><td>${esc(reported)}</td><td class="patient-lab-source">${esc(source)}</td></tr>`;
  const rows = [['conditions', 'Conditions'], ['surgery', 'Surgery']].flatMap(([key, label]) => {
    const noted = recordedHistory(model, key);
    const added = noted.items.map((entry) => row(label, [entry.what, entry.detail].filter(Boolean).join(', '), `${recordedBy(entry)}, ${shortDay(entry.recorded_at, { withYear: true })}`));
    const answered = intake && intakeAnswer(intake, key);
    const listed = answered ? intakeItems(intake, key).join('; ') : '';
    if (noted.none) return [row(label, 'None', `${recordedBy(noted.none)}, ${shortDay(noted.none.recorded_at, { withYear: true })}`)];
    if (listed) return [row(label, listed, intake.source), ...added];
    if (added.length) return added;
    if (answered) return [row(label, 'None', intake.source)];
    return intake ? [row(label, 'No answer at intake', '')] : [];
  });
  if (intake) rows.push(row('Tobacco and nicotine', tobaccoText(intake) ?? 'No answer at intake', tobaccoText(intake) == null ? '' : intake.source, 'tobacco'));
  const body = rows.length
    ? `<div class="patient-lab-table-scroll"><table class="patient-lab-table patient-history-table"><colgroup><col><col><col></colgroup><thead><tr><th scope="col">History</th><th scope="col">Reported</th><th scope="col">Source</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`
    : empty('No intake on record.');
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table" aria-label="Medical history">${head}${body}${historyForm(model, 'medical')}</section>`;
}

function historyPanel(model) {
  return `${medicalHistoryPanel(model)}${familyHistoryPanel(model)}`;
}

function familyHistoryPanel(model) {
  const intake = model.patientData.intake;
  const noted = recordedHistory(model, 'family').items.map((entry) => `<tr><td class="patient-lab-name">${esc(entry.what)}</td><td>${esc(entry.detail || 'Not given')}</td><td>${esc(entry.onset || 'Not given')}</td><td class="patient-lab-source">${esc(`${recordedBy(entry)}, ${shortDay(entry.recorded_at, { withYear: true })}`)}</td></tr>`);
  const reported = (model.patientData.familyHistory ?? []).map((history) => {
    const text = typeof history === 'string' ? history : null;
    const condition = text
      ? text.replace(/\s+in\s+(?:a\s+)?first-degree relative\s*$/i, '')
      : recordField(history, ['condition', 'diagnosis', 'label'], 'Not recorded');
    const relation = text && /first-degree relative/i.test(text)
      ? 'First-degree relative'
      : recordField(history, ['relation', 'relationship'], intake ? 'Not given' : 'Not recorded');
    const onset = history && typeof history === 'object' && history.onset_age != null ? `${history.onset_age} years` : intake ? 'Not given' : 'Not recorded';
    const source = recordField(history, ['provenance', 'source'], 'Patient record');
    return `<tr><td class="patient-lab-name">${esc(condition)}</td><td>${esc(stateText(relation))}</td><td>${esc(onset)}</td><td class="patient-lab-source">${esc(provenanceText(source))}</td></tr>`;
  });
  const rows = [...reported, ...noted];
  const body = rows.length
    ? `<div class="patient-lab-table-scroll"><table class="patient-lab-table"><thead><tr><th scope="col">Condition</th><th scope="col">Relative</th><th scope="col">Age at onset</th><th scope="col">Source</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`
    : empty(nothingListed(model, 'family', 'None known', { recorded: model.patientData.familyHistoryRecorded, reported: 'No family history was reported.', unrecorded: 'Family history not recorded.' }));
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table" aria-label="Family history">${panelHead('Family history', { qualifier: rows.length ? counted(rows.length, 'condition', 'conditions') : '', control: historyControl(model, 'family') })}${body}${historyForm(model, 'family')}</section>`;
}

// Who the patient is and what they want: what they want from their care, what worries them,
// how they like to work with the practice, and their life. Each group opens with what the
// member said when they joined, word for word and in quotation marks, as a chief complaint is
// written (intakeHistory.js, intakePerson); what the physician learns by talking follows it.
const PERSON_GROUPS = [['goals', 'Goals'], ['concerns', 'Concerns'], ['preferences', 'Preferences'], ['background', 'Background']];
// Each group's mark: a target for goals, a warning ring for concerns, a speech bubble for how the
// patient wants to be spoken to, a person for who they are.
const PERSON_MARKS = {
  goals: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  concerns: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5"/><path d="M12 16.2v.3"/>',
  preferences: '<path d="M5 6.5h14a2 2 0 0 1 2 2v6.2a2 2 0 0 1-2 2H10.5L6 20v-3.3H5a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z"/>',
  background: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.8 3.5-6 7-6s6.2 2.2 7 6"/>'
};
const markSVG = (paths, className) => `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;

// What the patient said at intake, and what has been recorded since, by group.
function personGroups(model) {
  const person = model.patientData?.person ?? null;
  return PERSON_GROUPS.map(([kind, label]) => {
    const said = person?.answers?.[kind] ?? null;
    const asked = person ? [{ what: said ? `\u201c${said}\u201d` : 'No answer at intake', source: person.source, answered: Boolean(said) }] : [];
    const recorded = recordedHistory(model, kind).items.map((entry) => ({ what: entry.what, source: `${recordedBy(entry)}, ${shortDay(entry.recorded_at, { withYear: true })}`, answered: true }));
    return { kind, label, entries: [...asked, ...recorded] };
  }).filter((group) => group.entries.length);
}
const personCount = (groups) => groups.reduce((total, group) => total + group.entries.filter((entry) => entry.answered).length, 0);

// Goals and background (Dec 1): each group under its mark and name, each entry in the patient's
// words on a rule, with where it came from under it, rather than a table of two columns.
function personPanel(model) {
  const groups = personGroups(model);
  const count = personCount(groups);
  const entry = (item) => `<li class="person-entry${item.answered ? '' : ' is-unanswered'}"><p class="person-said">${esc(item.what)}</p><p class="person-source">${esc(item.source)}</p></li>`;
  const body = groups.length
    ? `<div class="person-groups">${groups.map((group) => `<section class="person-group" aria-labelledby="person-${group.kind}"><h3 class="person-group-h" id="person-${group.kind}">${markSVG(PERSON_MARKS[group.kind] ?? '', 'person-mark')}${esc(group.label)}</h3><ul class="person-entries">${group.entries.map(entry).join('')}</ul></section>`).join('')}</div>`
    : empty('No goals, concerns, preferences or background recorded.');
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table person-panel" aria-label="Goals and background">${panelHead('Goals and background', { qualifier: count ? counted(count, 'entry', 'entries') : '', control: historyControl(model, 'person') })}${body}${historyForm(model, 'person')}</section>`;
}

// The two source tables share a result-row layout and column widths.
// Where the Assessment accounts for a flagged result (Jason, Nov 21): the problem it is
// evidence of, or the link it shows, each a way back to that row on Assessment & Plan; or not
// a problem now; or read by no rule.
// A flagged reading as Flagged results lists it, as data, or null when it is not flagged.
function outOfRangeWearableData(row, original, wearable, patient) {
  const reading = observationReading(row, original, { wearable, vitalsReview: true });
  const { flag, referenceMarkup, readingNote } = observationComparison(row, reading, patient, true);
  if (!flag) return null;
  let result = reading.result, qualifier = reading.qualifiers, source = vitalsMeasurementSource(row);
  let at = isoOf(original.observed_at ?? original.measured_at ?? original.recorded_at ?? original.collected_at);
  const points = reading.historyPoints;
  if (row.key === 'blood_pressure' && points.some(point => Number.isFinite(point.systolic) && Number.isFinite(point.diastolic))) {
    const latest = latestBloodPressure(points, officeBloodPressure(row));
    result = withUnit(`${latest.systolic}/${latest.diastolic}`, row.units);
    at = latest.local_date;
    qualifier = latest.setting;
    if (latest.setting === 'home' && row.preview_history?.source) source = row.preview_history.source.replace(/^own home cuff(?:,.*)?$/i, 'Home cuff');
  } else if (row.preview_history || (wearable && points.length >= 2)) {
    const latest = points.findLast(point => Number.isFinite(point.value));
    if (latest) { result = temporalValue(latest.value, row.units); at = latest.local_date; }
  }
  return { key: row.key, label: row.label ?? row.key, result, at, qualifier, basis: readingNote, flag, reference: referenceMarkup, source };
}

// Patient Data's Flagged results as data: each lab result outside its reference and each
// reading flagged, as its table prints it, with the key the chart files it under. The
// Assessment accounts for every one of them (problemRules.js, flaggedAccounting).
export function flaggedResults(model) {
  const groups = labGroupsOnChart(model);
  const collection = labCollection(groups);
  const sex = whoOf(model);
  const labs = groups.flatMap(group => group.measurements).flatMap(row => {
    const flag = labFlag(row, sex);
    if (!flag) return [];
    const date = patientMeasurementDate(row);
    return [{ kind: 'lab', key: String(row.key ?? '').toLowerCase(), label: row.label ?? row.key, result: withUnit(labResultValue(row), row.units), flag,
      reference: esc(saidOrEmpty(labReferenceRange(row, sex))), source: provenanceText(row.provenance), date: !collection && date !== 'Not recorded' ? date : '' }];
  });
  const observationGroups = observationSourceGroups(model).filter(group => ['blood-pressure-sleep', 'wearables'].includes(group.id));
  const readings = observationGroups.flatMap(group => observationRows(group, true).map(({ row, original }) =>
    outOfRangeWearableData(row, original, group.id === 'wearables', model.patient))).filter(Boolean).map((item) => ({ kind: 'reading', ...item }));
  return { labs, readings, hasObservations: observationGroups.some(group => group.measurements.some(recorded)) };
}

// Wearables & Vitals as data: each row as the table prints it (patientObservationGroup, with
// vitalsReview), its value with its unit, what qualifies it, the window or basis printed under
// it, its flag, reference and source, and the day. A model's Assessment & Plan names these
// readings by key, so the page prints them as the table does (planInput.js; Jason, Nov 25: the
// plan is inferred from the record, and the plan and the chart must not disagree).
export function vitalsTable(model) {
  return observationSourceGroups(model).filter((group) => ['blood-pressure-sleep', 'wearables'].includes(group.id)).flatMap((group) => {
    const wearable = group.id === 'wearables';
    return observationRows(group, true).filter(({ original }) => recorded(original)).map(({ original, row }) => {
      const reading = observationReading(row, original, { wearable, vitalsReview: true });
      const { flag, referenceMarkup, readingNote } = observationComparison(row, reading, model.patient, true);
      return { kind: wearable ? 'wearable' : 'vital', key: row.key, label: row.label ?? row.key, result: reading.result, units: row.units ?? '', qualifier: reading.qualifiers, basis: readingNote, flag, reference: referenceMarkup, source: vitalsMeasurementSource(row) || 'Not recorded', date: reading.measuredDate === 'Not recorded' ? '' : reading.measuredDate, at: reading.measuredDate === 'Not recorded' ? '' : isoOf(reading.measuredDate) };
    });
  }).filter((row) => row.result !== 'Not recorded');
}

function patientDataPanel(model, selectedView) {
  if (selectedView === 'legacy-summary') {
    const groups = patientDataGroups(model, model.patientData.groups.map((group) => group.id), { includeUncategorized: true, includeGenetics: true });
    return `<section class="instrument-panel patient-data-panel">${patientIdentity(model)}${groups || empty('No recorded data.')}</section>`;
  }
  if (selectedView === 'wearables') {
    const observations = patientObservationGroups(model, { singleLine: true, showTrend: false, vitalsReview: true });
    return `<section class="instrument-panel patient-data-panel patient-data-panel-table">${observations || empty('No wearable or vital data recorded.')}</section>`;
  }
  if (selectedView === 'snapshot') return snapshotPanel(model, model.state ?? {});
  if (selectedView === 'medications-allergies') return medicationPanel(model);
  if (selectedView === 'history') return historyPanel(model);
  if (selectedView === 'person') return personPanel(model);
  if (selectedView === 'symptomatology') return symptomatologyPanel(model);
  if (selectedView === 'genetics') return geneticsPanel(model);
  if (selectedView === 'labs') {
    const pending = pendingTests(model, 'Lab');
    // With no result on record the page says what is ordered and waiting, in place of a
    // row for every analyte reading "Not collected".
    const body = !hasLabResults(model)
      ? (pending.length ? pendingTestsHTML(pending, 'No results yet.') : empty('No lab results recorded.'))
      : patientLabGroups(model) || empty('No lab results recorded.');
    // One collection is said once, here: the panel is named for its laboratory, so the day
    // is all that is left to say.
    const collection = hasLabResults(model) ? labCollection(labGroupsOnChart(model)) : null;
    const collected = collection ? ` · Collected ${collection.date}${QUEST_ELITE_HEALTH_PROFILE.product.includes(collection.source) ? '' : ` · ${collection.source}`}` : '';
    const control = hasLabResults(model) ? labFlaggedOnlySwitch(labFlagCount(model), Boolean(model.state?.labFlaggedOnly)) : '';
    return `<section class="instrument-panel patient-data-panel patient-data-panel-table" aria-label="Labs">${panelHead(QUEST_ELITE_HEALTH_PROFILE.product, { qualifier: `${QUEST_ELITE_HEALTH_PROFILE.indicatorCount} indicators · ${QUEST_ELITE_HEALTH_PROFILE.specimen}${collected}`, control })}
      <div class="clinical-groups">${body}</div>
    </section>`;
  }
  if (selectedView === 'screening') {
    const measurements = patientDataGroups(model, ['cancer-screening']);
    return `${measurements ? `<section class="instrument-panel patient-data-panel patient-data-panel-table">${panelHead('Screening results')}${measurements}</section>` : ''}${screeningPanel(model.state ?? {}, { patientCode: model.patient.code, done: screeningDone(model, model.state), age: patientAgeOf(model) })}`;
  }
  const groups = patientDataGroups(model, ['blood-pressure-sleep', 'body', 'fitness', 'context']);
  return `<section class="instrument-panel patient-data-panel">${patientIdentity(model)}${groups || empty('No clinical context recorded.')}</section>`;
}

// Each Patient Data section's mark in its column (Dec 1), drawn as the chart's other marks are:
// one stroke on a 24 grid.
const PATIENT_DATA_MARKS = {
  snapshot: '<path d="M5 4.5h14v15H5z"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>',
  person: PERSON_MARKS.goals,
  symptomatology: PERSON_MARKS.preferences,
  history: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v3h3"/><path d="M12 8.5V12l2.5 1.5"/>',
  'medications-allergies': '<path d="M8.5 3.5h7v3h-7z"/><path d="M7 6.5h10v14H7z"/><path d="M10 13.5h4M12 11.5v4"/>',
  wearables: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  labs: '<path d="M9.5 3.5h5"/><path d="M10.5 3.5v6L5 19a1.3 1.3 0 0 0 1.1 2h11.8a1.3 1.3 0 0 0 1.1-2l-5.5-9.5v-6"/><path d="M7.5 15h9"/>',
  genetics: '<path d="M7.5 3.5c0 5 9 5 9 8.5s-9 3.5-9 8.5"/><path d="M16.5 3.5c0 5-9 5-9 8.5s9 3.5 9 8.5"/><path d="M9.5 7h5M9.5 17h5"/>',
  screening: '<path d="M12 3.5l7 2.5v5.5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>'
};

// What a section's row says at its end (Dec 1): how many entries Goals & Background holds, how
// many medicines are taken, and how many lab results are flagged, in the hazard ink. A section
// with nothing to count says nothing.
function patientDataCounts(model, state) {
  const counts = {};
  const tally = (n, words = '') => `<span class="side-rail-count${words ? ' is-flagged' : ''}">${n}${words ? ` ${words}` : ''}</span>`;
  try { const n = personCount(personGroups(model)); if (n) counts.person = tally(n); } catch {}
  try { const n = medicineNames(model, state).length; if (n) counts['medications-allergies'] = tally(n); } catch {}
  try { const n = hasLabResults(model) ? labFlagCount(model) : 0; if (n) counts.labs = tally(n, 'flagged'); } catch {}
  return counts;
}

// Patient Data's sections are a column beside the open one, as Notes, Orders and Kara
// AI list what they hold (sideRail.js): one unnamed group of titles, the open one marked as
// those columns mark theirs, and on a chart too narrow for the column, a select of the same
// sections beside the headline.
function patientDataView(model, state) {
  const views = patientDataViews(state);
  const requestedView = state.activeTab === 'screening' ? 'screening' : state.selectedPatientDataView;
  const selectedView = views.some(([id]) => id === requestedView) ? requestedView : FIRST_PATIENT_DATA_VIEW;
  const panelView = state.activeTab !== 'screening' && state.selectedPatientDataView == null ? 'legacy-summary' : selectedView;
  const counts = patientDataCounts({ ...model, state }, state);
  const rows = views.map(([id, label]) => railRowHTML({ attrs: `data-patient-data-view="${id}"`, title: label, on: selectedView === id, mark: markSVG(PATIENT_DATA_MARKS[id] ?? '', 'side-rail-icon'), count: counts[id] ?? '' }, esc));
  const list = railListHTML('Patient data sections', railGroupHTML({ label: 'Sections', heading: false, rows }, esc), esc);
  const select = railSelectHTML({ label: 'Patient data section', attrs: 'data-patient-data-select', groups: [{ label: 'Sections', heading: false, options: views.map(([id, label]) => ({ value: id, text: label, on: selectedView === id })) }] }, esc);
  const panel = patientDataPanel({ ...model, state }, panelView);
  return railLayoutHTML({
    className: 'patient-data-screen',
    head: railHeadHTML({ title: 'Patient Data', select }, esc),
    list,
    page: `<div class="side-rail-page"><div class="patient-data-page" data-patient-data-panel="${esc(selectedView)}">${panel}</div></div>`
  });
}

// The rows of Modeling's metabolic context, each with its reference and where it comes from.
function metabolicContextRows(model) {
  const sourceRows = model.patientData?.measurements ?? [];
  const male = /^m/i.test(String(model.patient.sex ?? ''));
  const female = /^f|^w/i.test(String(model.patient.sex ?? ''));
  const waistReference = male ? '<102 cm' : female ? '<88 cm' : 'Sex-specific reference';
  const definitions = [
    ['hba1c', 'HbA1c', '%', '<5.7%', 'NIDDK, Diabetes Tests & Diagnosis; niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis'],
    ['fasting_glucose', 'Fasting glucose', 'mg/dL', '70–99 mg/dL', 'NIDDK, Diabetes Tests & Diagnosis; niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis'],
    ['waist_cm', 'Waist circumference', 'cm', waistReference, 'NHLBI, ATP III waist thresholds; nhlbi.nih.gov/sites/default/files/publications/01-3305.pdf'],
    ['triglycerides', 'Triglycerides', 'mg/dL', '<150 mg/dL', 'NHLBI, Metabolic Syndrome: Diagnosis; nhlbi.nih.gov/health/metabolic-syndrome/diagnosis'],
  ];
  return definitions.map(([key, label, units, reference, source]) => {
    const recorded = sourceRows.find(row => row.key === key);
    return { ...(recorded ?? { value: 'Not recorded' }), key, label, units,
      context_reference: { label: 'Reference', value: reference, title: `${label} reference`, items: [['Reference', reference], ['Source', source]], note: key === 'waist_cm' ? 'General US sex-specific waist threshold; appropriate cutoffs can be lower for some ethnic populations. This is context, not an additional risk multiplier.' : 'Clinical context only. This display does not add a risk multiplier or change a diagnosis.' },
    };
  });
}

function metabolicContext(model) {
  const measurements = metabolicContextRows(model);
  return `<div class="patient-lab-table-scroll"><table class="patient-lab-table patient-observation-table observation-four-columns observation-single-line"><thead><tr><th scope="col">Measure</th><th scope="col">Latest</th><th scope="col">Reference</th></tr></thead>${patientObservationGroup({ id: 'context-metabolic', measurements }, { patient: model.patient, singleLine: true, showTrend: false })}</table></div>`;
}

// How a study's source is said beside it, when the record names one. A stand-in record is
// not labelled as one on screen.
const sourceLabel = (record) => (record?.provenance_label && record.provenance_label !== 'synthetic' ? record.provenance_label : '');
// Where a study came from, in the record's words, when they describe a source.
const studySource = (record) => (typeof record?.source === 'string' && !/synthetic|\bdemo\b/i.test(record.source) ? record.source : '');

// The coronary calcium score the chart holds for this patient, read only for the patient
// the study names.
function patientCalciumScore(model, state) {
  const preview = state?.activeCase?.imaging_preview;
  return state?.source === 'fixture' && preview?.synthetic === true && preview?.used_by_models === false && preview.patient_id === model.patient.id && Number.isFinite(preview.cac?.total_score) && preview.cac.total_score >= 0 ? preview.cac : null;
}

// The day the record shows each screen was last done, by the screen's id: the day of the
// result or reading itself, so the schedule and the rest of the chart cannot disagree. A
// screen done by an order placed for it is done the day its result came back.
export function screeningDone(model, state) {
  const rows = model.patientData?.measurements ?? [];
  const lastOf = (keys) => rows
    .filter((row) => keys.includes(row.key) && row.value != null)
    .map((row) => String(row.observed_at ?? row.collected_at ?? row.measured_at ?? row.recorded_at ?? '').slice(0, 10))
    .filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day))
    .sort()
    .at(-1) ?? null;
  return {
    ...screeningsDoneByOrders(state?.visitRecord?.orders ?? []),
    lipid: lastOf(['total_cholesterol', 'ldl', 'ldl_c', 'hdl', 'hdl_c', 'triglycerides']),
    hba1c: lastOf(['hba1c', 'a1c']),
    bp: lastOf(['blood_pressure', 'systolic_bp']),
  };
}

// The patient's age in years, as the rail says it; null when the record has none.
function patientAgeOf(model) {
  const age = typeof model.patient.age === 'object' ? model.patient.age?.value : model.patient.age;
  return Number.isFinite(Number(age)) && age !== null && age !== '' ? Number(age) : null;
}

// A calcium score as Imaging gives it: its score with its unit, and the day of the study.
const calciumScoreText = (record) => displayValue(record.total_score, 'Agatston units');
const calciumScoreDate = (record) => record.reported_date ?? patientMeasurementDate({ observed_at: record.study_date });
const IMAGING_STUDIES = [
  { key: 'cac', label: 'Coronary calcium (CAC)', fields: ['Agatston score', 'Percentile', 'Study date'] },
  { key: 'ccta', label: 'Coronary CT angiography', fields: ['CAD-RADS', 'Maximum stenosis', 'Plaque burden', 'Study date'] },
];

function imagingContext(model, state) {
  const cac = patientCalciumScore(model, state);
  const studies = IMAGING_STUDIES;
  const rows = studies.map(study => {
    const panelId = `context-imaging-${study.key}`;
    const record = study.key === 'cac' ? cac : null;
    const date = record ? calciumScoreDate(record) : 'Not recorded';
    const score = record ? calciumScoreText(record) : 'Not recorded';
    const values = record ? { 'Agatston score': score, Percentile: 'Not calculated', 'Study date': date } : {};
    const details = study.fields.map(field => `<div><dt>${field}</dt><dd>${esc(values[field] ?? 'Not recorded')}</dd></div>`).join('');
    const vessels = record ? Object.entries(record.vessels ?? {}).map(([vessel, value]) => `<div><dt>${esc(vessel)}</dt><dd>${esc(displayValue(value, 'Agatston units'))}</dd></div>`).join('') : '';
    return `<tr class="patient-temporal-row"><td class="patient-lab-name">${temporalHistoryControl(record ? { ...study, label: [study.label, sourceLabel(record)].filter(Boolean).join(' · ') } : study, panelId, 'details')}</td><td><span class="observation-latest-value">${esc(score)}</span></td><td>${esc(date)}</td></tr><tr class="temporal-history-row"><td colspan="3"><section id="${panelId}" class="temporal-history-panel metric-context-expansion" aria-label="${study.label} details"><dl class="observation-metadata">${details}${vessels}${record && !studySource(record) ? '' : `<div><dt>Source</dt><dd>${esc(record ? studySource(record) : 'No imaging report in the current record')}</dd></div>`}</dl></section></td></tr>`;
  }).join('');
  return `<div class="patient-lab-table-scroll"><table class="patient-lab-table patient-observation-table observation-four-columns observation-single-line"><thead><tr><th scope="col">Study</th><th scope="col">Result</th><th scope="col">Study date</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

// A genetic result as Modeling names it: the gene and its variant, or the panel and that it
// found nothing.
const geneticResultLabel = (record) => (record.result === 'negative' ? `${record.panel} · no variants found` : [`${record.gene} ${record.protein_variant || record.coding_variant}`, sourceLabel(record)].filter(Boolean).join(' · '));

function geneticsContext(model, state) {
  const record = patientGeneticResult(model, state);
  const negative = record?.result === 'negative';
  const label = record ? geneticResultLabel(record) : 'Genetic panel';
  const panelId = 'context-genetics-result';
  const fields = negative ? [['Panel', record.panel], ['Genes tested', String(record.genes_tested ?? '')], ['Result', 'No variants found'], ['Report date', patientMeasurementDate({ observed_at: record.report_date })], ['Source', studySource(record)]].filter(([, value]) => value) : record ? [['Panel', record.panel], ['Transcript', record.transcript], ['Variant', record.coding_variant], ['Protein', record.protein_variant], ['Classification', record.classification], ['Zygosity', record.zygosity], ['Associated condition', record.associated_condition], ['Report date', patientMeasurementDate({ observed_at: record.report_date })], ['Source', studySource(record)]].filter(([, value]) => value) : [['Source', 'No genetic report in the current record']];
  const details = fields.map(([key, value]) => `<div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`).join('');
  const summary = record?.summary ? `<div class="span-all"><dt>Significance</dt><dd>${esc(record.summary)}</dd></div>` : '';
  const expression = [['Penetrance', record?.penetrance], ['Severity', record?.severity]].filter(([, value]) => value).map(([label, value]) => `<div class="span-all"><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join('');
  const sources = record?.gene === 'LDLR' ? '<div><dt>References</dt><dd><a href="https://www.labcorp.com/tests/899634/invitae-familial-hypercholesterolemia-panel" target="_blank" rel="noopener noreferrer">Invitae panel</a> · <a href="https://www.ncbi.nlm.nih.gov/clinvar/RCV000587007/" target="_blank" rel="noopener noreferrer">ClinVar variant</a> · <a href="https://www.ncbi.nlm.nih.gov/books/NBK174884/" target="_blank" rel="noopener noreferrer">GeneReviews</a></dd></div>' : '';
  return `<div class="patient-lab-table-scroll"><table class="patient-lab-table patient-observation-table observation-four-columns observation-single-line"><thead><tr><th scope="col">Variant</th><th scope="col">Classification</th><th scope="col">Zygosity</th></tr></thead><tbody><tr class="patient-temporal-row"><td class="patient-lab-name">${temporalHistoryControl({ key: 'genetics', label }, panelId, 'details')}</td><td>${esc(record?.classification ?? 'Not recorded')}</td><td>${esc(negative ? 'Not applicable' : record?.zygosity ?? 'Not recorded')}</td></tr><tr class="temporal-history-row"><td colspan="3"><section id="${panelId}" class="temporal-history-panel metric-context-expansion" aria-label="Genetic result details"><dl class="observation-metadata">${summary}${expression}${details}${sources}</dl></section></td></tr></tbody></table></div>`;
}

function modelsView(model, state) {
  const selected = ['metabolic', 'imaging', 'genetics'].includes(state.selectedContextGroup) ? state.selectedContextGroup : 'wearable';
  const wearable = patientObservationGroups(model, { measurementKeys: ['resting_hr', 'overnight_resting_hr', 'hrv_rmssd', 'hrv_sdnn', 'hrv', 'overnight_spo2_mean', 'overnight_odi', 'overnight_spo2_t90', 'overnight_spo2_nadir', 'respiratory_rate'], measureHeading: 'Measure', singleLine: true, showTrend: false, referenceBasis: 'population' });
  return riskSpaceView(model, state, {
    genetics: patientGeneticResult(model, state),
    context: `<div class="context-subgroups">${panelHead('Context', { control: `<nav class="rs-segmented context-group-nav amd-tabs" role="tablist" aria-label="Context groups">${[['metabolic', 'Metabolic'], ['wearable', 'Vitals'], ['imaging', 'Imaging'], ['genetics', 'Genetics']].map(([key, label]) => `<button type="button" role="tab" id="context-tab-${key}" data-context-group="${key}" aria-controls="context-panel-${key}" aria-selected="${selected === key}" tabindex="${selected === key ? 0 : -1}"${selected === key ? ' class="on"' : ''}>${label}</button>`).join('')}</nav>` })}<section id="context-panel-metabolic" role="tabpanel" aria-labelledby="context-tab-metabolic"${selected === 'metabolic' ? '' : ' hidden'}>${metabolicContext(model)}</section><section id="context-panel-wearable" role="tabpanel" aria-labelledby="context-tab-wearable"${selected === 'wearable' ? '' : ' hidden'}>${wearable}</section><section id="context-panel-imaging" role="tabpanel" aria-labelledby="context-tab-imaging"${selected === 'imaging' ? '' : ' hidden'}>${imagingContext(model, state)}</section><section id="context-panel-genetics" role="tabpanel" aria-labelledby="context-tab-genetics"${selected === 'genetics' ? '' : ' hidden'}>${geneticsContext(model, state)}</section></div>`,
  });
}

function vitalityRange(row) {
  const range = row.chart_range ?? row.range ?? row.axis_range;
  const min = Number(range?.min);
  const max = Number(range?.max);
  return Number.isFinite(min) && Number.isFinite(max) && max > min ? { min, max } : null;
}

function vitalityChart(row) {
  const range = vitalityRange(row);
  const value = Number(row.value);
  if (!range || !Number.isFinite(value)) return '';
  const yFor = (input) => 82 - ((Number(input) - range.min) / (range.max - range.min)) * 60;
  const y = yFor(value);
  const bands = Array.isArray(row.bands) ? row.bands : [];
  const bandGeometry = bands.map((band) => {
    const min = Number(band.min);
    const max = Number(band.max);
    if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) return '';
    const top = yFor(max);
    const height = yFor(min) - top;
    return `<rect class="chart-reference" x="8" y="${top}" width="264" height="${height}"><title>${esc(band.label ?? `${band.min} to ${band.max}`)}</title></rect>`;
  }).join('');
  const bandLabels = bands.map((band) => band.label).filter(Boolean).map((label) => `<span>${esc(label)}</span>`).join('');
  return `<div class="vitality-figure"><svg class="vitality-chart" viewBox="0 0 280 108" role="img" aria-label="${esc(row.label)} value with reference range">
    <line class="chart-grid" x1="8" y1="82" x2="272" y2="82"/><line class="chart-grid" x1="8" y1="22" x2="272" y2="22"/>
    ${bandGeometry}<path class="chart-line" d="M12 ${y} H218"/><circle class="chart-dot" cx="218" cy="${y}" r="5"/>
    <text class="chart-label" x="8" y="100">${esc(displayValue(range.min, row.units))}</text><text class="chart-label chart-label-end" x="272" y="100">${esc(displayValue(range.max, row.units))}</text><text class="chart-value" x="226" y="${y - 8}">${esc(displayValue(row.value, row.units))}</text>
  </svg>${bandLabels ? `<div class="chart-band-labels">${bandLabels}</div>` : ''}</div>`;
}

const DEVICE_INSTRUMENT_ORDER = [
  ['resting_hr', 'Resting heart rate (RHR)', 'bpm'],
  ['hrv_rmssd', 'HRV (rMSSD)', 'ms'],
  ['hrv_sdnn', 'HRV (SDNN)', 'ms'],
  ['sleep_duration', 'Sleep duration', 'h'],
  ['steps', 'Steps', 'count'],
  ['active_minutes', 'Active minutes', 'min']
];

const DEVICE_CONTEXT_ROLE = {
  resting_hr: 'Corroborator only. Illness and stress context; not a Vitality endpoint.',
  hrv_rmssd: 'Corroborator only. Read as a 7-day or longer within-person trend; felt report wins on conflict.',
  hrv_sdnn: 'Corroborator only. Read as a 7-day or longer within-person trend; felt report wins on conflict.',
  sleep_duration: 'Dial read. Sleep-duration context; not a separate Vitality score.',
  steps: 'Movement context only. Not a patient-reported outcome or causal attribution.',
  active_minutes: 'Movement context only. Not a patient-reported outcome or causal attribution.',
  vo2max: 'Fitness context only. Not a Vitality endpoint or composite input.'
};

const FELT_OUTCOME_FIELDS = [
  ['energy', 'Energy'],
  ['mood', 'Mood'],
  ['body', 'Body'],
  ['mind', 'Mind'],
  ['meaning', 'Meaning']
];

function feltOutcomeChart(label, value) {
  const y = 84 - (Number(value) / 10) * 60;
  return `<div class="vitality-single-figure" data-vitality-outcome-chart data-vitality-single-point>
    <svg viewBox="0 0 320 116" role="img" aria-label="${esc(label)} ${esc(value)} of 10 at intake">
      <line class="chart-grid" x1="36" y1="24" x2="304" y2="24"/>
      <line class="chart-grid" x1="36" y1="54" x2="304" y2="54"/>
      <line class="chart-grid" x1="36" y1="84" x2="304" y2="84"/>
      <text class="chart-label" x="8" y="28">10</text><text class="chart-label" x="14" y="58">5</text><text class="chart-label" x="14" y="88">0</text>
      <line class="vitality-intake-guide" x1="222" y1="18" x2="222" y2="90"/>
      <circle class="chart-dot" cx="222" cy="${y}" r="5"/>
      <text class="chart-value" x="232" y="${Math.max(18, y - 8)}">${esc(displayValue(value, '0-10 self-report'))}</text>
      <text class="chart-label" x="222" y="108" text-anchor="middle">Intake</text>
    </svg>
    <small>Intake baseline · no prior observations</small>
  </div>`;
}

function deviceInstrumentLines(model) {
  const summary = model.patientData?.wearableSummary;
  if (!summary?.windows) return [];
  const lines = [];
  for (const [metric, label, unit] of DEVICE_INSTRUMENT_ORDER) {
    const entry = summary.windows[metric];
    if (!entry) continue;
    const densityMet = entry.density_met === true
      || entry['7d']?.density_met === true
      || entry['30d']?.density_met === true;
    if (!densityMet) continue;
    const window = entry['7d']?.density_met ? entry['7d'] : (entry['30d'] || entry['7d']);
    const formatted = formatTrendLine(window, unit);
    lines.push({ metric, label, unit, text: formatted.text, state: formatted.state, window, summary });
  }
  return lines;
}

function instrumentTemporalChart(line) {
  const points = (Array.isArray(line.window?.series_tail) ? line.window.series_tail : [])
    .flatMap((point) => {
      const rawValue = point?.value;
      if (rawValue == null || (typeof rawValue === 'string' && !rawValue.trim())) return [];
      return [{ date: String(point?.local_date ?? ''), value: Number(rawValue) }];
    })
    .filter((point) => /^\d{4}-\d{2}-\d{2}$/.test(point.date) && Number.isFinite(point.value))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (points.length < 2) return '<div class="vitality-series-missing">No repeated observations.</div>';
  const baseline = line.window?.baseline_value == null ? Number.NaN : Number(line.window.baseline_value);
  const values = points.map((point) => point.value);
  if (Number.isFinite(baseline)) values.push(baseline);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const pad = max === min ? Math.max(Math.abs(max) * 0.05, 1) : (max - min) * 0.12;
  min -= pad;
  max += pad;
  const xFor = (index) => 48 + (index / Math.max(1, points.length - 1)) * 376;
  const yFor = (input) => 112 - ((input - min) / (max - min)) * 88;
  const path = points.map((point, index) => `${index ? 'L' : 'M'} ${xFor(index).toFixed(1)} ${yFor(point.value).toFixed(1)}`).join(' ');
  const latest = points.at(-1);
  const baselineLine = Number.isFinite(baseline)
    ? `<line class="vitality-series-baseline" x1="48" y1="${yFor(baseline)}" x2="424" y2="${yFor(baseline)}"/><text class="chart-label" x="56" y="${yFor(baseline) - 7}">Personal baseline ${esc(displayValue(baseline, line.unit))}</text>`
    : '';
  const midpoint = (min + max) / 2;
  return `<svg class="vitality-series-chart" data-vitality-instrument-chart viewBox="0 0 460 154" role="img" aria-label="${esc(line.label)} emitted series from ${esc(points[0].date)} to ${esc(latest.date)}">
    <line class="chart-grid" x1="48" y1="24" x2="424" y2="24"/><line class="chart-grid" x1="48" y1="68" x2="424" y2="68"/><line class="chart-grid" x1="48" y1="112" x2="424" y2="112"/>
    <text class="chart-label" x="4" y="28">${esc(displayValue(max, line.unit))}</text><text class="chart-label" x="4" y="72">${esc(displayValue(midpoint, line.unit))}</text><text class="chart-label" x="4" y="116">${esc(displayValue(min, line.unit))}</text>
    ${baselineLine}<path class="vitality-series-line" d="${path}"/><circle class="vitality-series-latest" cx="${xFor(points.length - 1)}" cy="${yFor(latest.value)}" r="5"/>
    <text class="chart-label" x="48" y="144">${esc(points[0].date)}</text><text class="chart-label chart-label-end" x="424" y="144">${esc(latest.date)}</text>
  </svg>`;
}

/** Subordinate device context. It never determines or completes protocol state. */
function deviceInstrumentsPanel(model, state, note = 'Device instruments corroborate recovery and sleep; they do not replace patient-reported outcomes or determine protocol state.') {
  const lines = deviceInstrumentLines(model);
  if (!lines.length) return '';
  const preferred = lines.find((line) => line.metric === 'hrv_rmssd')
    ?? lines.find((line) => line.metric === 'hrv_sdnn')
    ?? lines[0];
  const selected = lines.find((line) => line.metric === state.selectedVitalityInstrumentId) ?? preferred;
  const hrv = lines.find((line) => line.metric === 'hrv_rmssd') ?? lines.find((line) => line.metric === 'hrv_sdnn');
  const recoveryContext = hrv ? `<section class="vitality-recovery-context" data-vitality-recovery-context>
    <div><span class="section-label">Recovery context</span><h3>${esc(hrv.label)}</h3></div>
    <div><strong>${esc(hrv.text)}</strong><small>Within-person context only · not a score</small></div>
  </section>` : '';
  const selectors = lines.map((line) => `<button type="button" class="vitality-instrument-choice ${selected.metric === line.metric ? 'selected' : ''}" data-vitality-instrument="${esc(line.metric)}" id="vitality-instrument-${esc(line.metric)}" role="radio" aria-checked="${selected.metric === line.metric}" aria-controls="vitality-instrument-detail">
    <span>${esc(line.label)}</span><strong>${esc(displayValue(line.window?.value, line.unit))}</strong><small>${esc(line.window?.window ?? 'Window unavailable')} mean</small>
  </button>`).join('');
  const coverage = `${esc(selected.window?.n_days_present ?? 'Unavailable')} days present · ${esc(selected.window?.n_days_required ?? 'Unavailable')} required`;
  const source = selected.summary?.source ? String(selected.summary.source) : 'Unavailable';
  const lineage = selected.summary?.device_lineage ? String(selected.summary.device_lineage) : 'Unavailable';
  const baseline = selected.window?.baseline_value != null && Number.isFinite(Number(selected.window.baseline_value))
    ? displayValue(selected.window.baseline_value, selected.unit)
    : 'Unavailable';
  return `
    <section class="instrument-panel device-instruments-panel" data-device-instruments>
      <div class="panel-head">
        <div><span class="section-label">Objective context</span><h2>Device instruments and dial reads</h2></div>
        <span>Emitted 7d / 30d windows · not a score</span>
      </div>
      <div class="device-instruments-body">
        <p class="wearable-instrument-note">${esc(note)}</p>
        ${recoveryContext}
        <div class="vitality-instrument-grid" role="radiogroup" aria-label="Device context instruments">${selectors}</div>
        <article class="vitality-instrument-detail" id="vitality-instrument-detail" role="region" aria-live="polite" aria-labelledby="vitality-instrument-${esc(selected.metric)}" data-vitality-instrument-detail="${esc(selected.metric)}">
          <header><div><span class="section-label">Selected instrument</span><h3>${esc(selected.label)}</h3></div><strong>${esc(selected.text)}</strong></header>
          <p class="vitality-instrument-role">${esc(DEVICE_CONTEXT_ROLE[selected.metric] ?? 'Device context only. Not a Vitality endpoint.')}</p>
          ${instrumentTemporalChart(selected)}
          <dl class="vitality-instrument-provenance">
            <div><dt>Window coverage</dt><dd>${coverage}</dd></div>
            <div><dt>Personal baseline</dt><dd>${esc(baseline)}</dd></div>
            <div><dt>As of</dt><dd>${esc(selected.window?.as_of_date ?? selected.summary?.as_of ?? 'Unavailable')}</dd></div>
            <div><dt>Source</dt><dd>${esc(source)}</dd></div>
            <div><dt>Device lineage</dt><dd>${esc(lineage)}</dd></div>
          </dl>
        </article>
      </div>
    </section>`;
}

function vitalityView(model, state) {
  const records = Array.isArray(model.vitality) ? model.vitality : [];
  if (!records.length) {
    return `<header class="screen-head"><div><h1>Vitality</h1></div></header>${empty('Vitality unavailable.')}`;
  }
  const protocolRows = records.filter((row) => row.output_kind === 'protocol_state_not_score');
  const measuredRows = records.filter((row) => row.output_kind !== 'protocol_state_not_score');
  const feltOutcomes = protocolRows.flatMap((row) => FELT_OUTCOME_FIELDS.flatMap(([key, label]) => {
    const value = row.felt_state?.[key];
    if (typeof value !== 'number' || !Number.isFinite(value)) return [];
    const chart = value >= 0 && value <= 10
      ? feltOutcomeChart(label, value)
      : `<p class="vitality-missing"><strong>Out-of-contract value:</strong> ${esc(value)} 0-10 self-report. Expected 0-10 self-report; not plotted.</p>`;
    return [`<article class="vitality-card vitality-outcome-card" data-vitality-felt-outcome="${esc(key)}"><div class="vitality-head"><div><span class="section-label">${label}</span></div><div><strong>${esc(displayValue(value, '0-10 self-report'))}</strong><small class="vitality-unit">0-10 self-report</small></div></div>${chart}</article>`];
  })).join('');
  const protocol = protocolRows.map((row) => {
    const missing = Array.isArray(row.missing_inputs) ? row.missing_inputs : [];
    const state = row.value ?? row.state;
    const modelStatus = row.model_status && stateText(row.model_status) !== stateText(state)
      ? `<small>Method status: ${esc(stateText(row.model_status))}</small>`
      : '';
    const calls = [
      row.terminal_state ? `<div><dt>Terminal state</dt><dd>${esc(stateText(row.terminal_state))}</dd></div>` : '',
      row.dominant_lever ? `<div><dt>Dominant lever</dt><dd>${esc(stateText(row.dominant_lever))}</dd></div>` : ''
    ].filter(Boolean).join('');
    const provenance = [
      row.model_version ? `Method ${row.model_version}` : '',
      row.source ? `Source ${row.source}` : ''
    ].filter(Boolean).join(' · ');
    const boundaries = [
      row.clinical_use ? `Clinical use ${stateText(row.clinical_use)}` : '',
      row.nonclinical === true ? 'Research use' : ''
    ].filter(Boolean).join(' · ');
    return `<section class="vitality-protocol" data-vitality-protocol>
      <div class="vitality-protocol-head"><div><span class="section-label">Protocol state</span><h2>${esc(row.label ?? row.id)}</h2></div><div><strong>${esc(stateText(state))}</strong>${modelStatus}</div></div>
      <p class="vitality-protocol-boundary">Protocol state, not a composite score.${boundaries ? ` ${esc(boundaries)}.` : ''}</p>
      ${row.model_note ? `<p>${esc(row.model_note)}</p>` : ''}
      ${missing.length ? `<div class="vitality-requirements"><h3>Inputs still required</h3><ul>${missing.map((item) => `<li>${esc(stateText(item))}</li>`).join('')}</ul></div>` : ''}
      ${calls ? `<dl class="vitality-protocol-meta">${calls}</dl>` : ''}
      ${provenance ? `<small>${esc(provenance)}</small>` : ''}
    </section>`;
  }).join('');
  const genericOutcomes = measuredRows.map((row) => {
    const missing = Array.isArray(row.missing_inputs) && row.missing_inputs.length
      ? `<p class="vitality-missing"><strong>Inputs still required:</strong> ${row.missing_inputs.map((item) => esc(stateText(item))).join(', ')}</p>`
      : '';
    const note = row.model_note ? `<p class="vitality-note">${esc(row.model_note)}</p>` : '';
    const version = row.model_version ? `<small>Method ${esc(row.model_version)}</small>` : '';
    return `<article class="vitality-card"><div class="vitality-head"><div><span class="section-label">${esc(row.label ?? row.id)}</span><strong>${esc(displayValue(row.value, row.units, row.state))}</strong>${row.units ? `<small class="vitality-unit">${esc(String(row.units).replaceAll('_',' '))}</small>` : ''}</div><span>${esc(stateText(row.state ?? 'measured'))}</span></div>${vitalityChart(row)}${note}${missing}${version}</article>`;
  }).join('');
  const outcomes = `${feltOutcomes}${genericOutcomes}`;
  const outcomesSection = outcomes
    ? `<section class="vitality-outcomes" data-vitality-outcomes><h2>Patient-reported outcomes</h2><div class="vitality-grid">${outcomes}</div></section>`
    : '';
  const blockedBaseline = protocolRows.some((row) => (Array.isArray(row.missing_inputs) && row.missing_inputs.length) || !row.felt_state);
  const instrumentNote = blockedBaseline
    ? 'Patient-reported inputs remain required. Device instruments corroborate recovery and sleep; they do not complete the Vitality protocol.'
    : 'Device instruments corroborate recovery and sleep; they do not replace patient-reported outcomes or determine protocol state.';
  const instruments = deviceInstrumentsPanel(model, state, instrumentNote);
  return `<header class="screen-head"><div><h1>Vitality</h1><p>Felt outcomes are the ground truth. Protocol state and device context remain separate. No composite score.</p></div></header><div data-vitality-reference-stack>${protocol}${outcomesSection}${instruments}</div>`;
}

function casePatientId(caseBundle) {
  return coherentPhysicianCasePatientId(caseBundle) ?? '';
}

function releaseRenderContext(model, state) {
  const activeFamily = physicianReleasePackageFamily(state.activeCase);
  const rawFamily = physicianReleasePackageFamily(model.raw);
  const modelPackage = model.workflow?.releasePackage ?? null;
  const localPackage = state.releasePackage ?? null;
  const baselinePackages = [activeFamily.releasePackage, rawFamily.releasePackage, modelPackage].filter(Boolean);
  const rawFamiliesAreCoherent = activeFamily.coherent && rawFamily.coherent;
  const baselinePackagesAreExactDuplicates = baselinePackages.every((value) => (
    releasePreviewAliasesAreConsistent(state.activeCase, value)
    && releasePreviewAliasesAreConsistent(model.raw, value)
    && releasePackageTransitionIsMonotonic(baselinePackages[0], value)
    && releasePackageTransitionIsMonotonic(value, baselinePackages[0])
  ));
  const localPackageIsCoherent = !localPackage || (
    releasePreviewAliasesAreConsistent(state.activeCase, localPackage)
    && releasePreviewAliasesAreConsistent(model.raw, localPackage)
    && (!baselinePackages.length || releasePackageTransitionIsMonotonic(baselinePackages[0], localPackage))
  );
  const releasePackage = localPackage ?? baselinePackages[0] ?? null;
  const patientIds = [
    state.activePatientId,
    casePatientId(state.activeCase),
    model.patient?.id,
    casePatientId(model.raw),
    releasePackage?.patient_id
  ].map((value) => typeof value === 'string' ? value.trim() : '');
  const identitiesAgree = patientIds.every(Boolean) && new Set(patientIds).size === 1;
  const packageIsCoherentAndCurrent = rawFamiliesAreCoherent
    && baselinePackagesAreExactDuplicates
    && localPackageIsCoherent
    && identitiesAgree
    && releasePreviewAliasesAreConsistent(state.activeCase, releasePackage)
    && releasePreviewAliasesAreConsistent(model.raw, releasePackage);
  const released = packageIsCoherentAndCurrent
    && currentReceiptBackedReleasePackageIsValid(state.activeCase, releasePackage)
    && currentReceiptBackedReleasePackageIsValid(model.raw, releasePackage);
  return { releasePackage, packageIsCoherentAndCurrent, released };
}

function isCaseReleased(model, state) {
  return releaseRenderContext(model, state).released;
}


function journalActor(event) {
  const actor = event?.actor;
  if (typeof actor === 'string' && actor.trim()) return actor;
  if (actor && typeof actor === 'object') {
    return actor.actor_id ?? actor.id ?? actor.role ?? event.actor_id ?? event.actor_type ?? 'Not recorded';
  }
  return event?.actor_id ?? event?.actor_type ?? 'Not recorded';
}

function journalRole(event) {
  if (typeof event?.role === 'string' && event.role.trim()) return event.role;
  const actor = event?.actor;
  if (actor && typeof actor === 'object' && actor.role) return actor.role;
  return event?.actor_type ?? 'Not recorded';
}

// When an event happened, in the physician's own time, with its year, as an audit trail
// is read: "Jul 27, 2026 1:05 PM".
function journalTimestamp(value) {
  const day = shortDay(value, { withYear: true });
  return day ? `${day} ${clockTime(value)}` : String(value ?? 'Not recorded');
}

function normalizeJournalLabel(value) {
  return typeof value === 'string'
    ? value.trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ')
    : '';
}

const JOURNAL_NONTERMINAL_EVENTS = new Set([
  'patient packet validated',
  'engine run completed',
  'physician review pending',
  'analysis completed',
  'review completed',
  'evidence validation completed',
  'review started',
  'audit recorded'
]);

const JOURNAL_NONTERMINAL_STATES = new Set([
  'results received',
  'patient packet ready',
  'engine run queued',
  'engine run complete',
  'physician review pending',
  'physician reviewing',
  'analysis completed',
  'review completed',
  'evidence validation completed',
  'authorized not released',
  'pending',
  'reviewing'
]);

function journalLabelsAreKnownNonterminal(eventName, before, after) {
  return JOURNAL_NONTERMINAL_EVENTS.has(normalizeJournalLabel(eventName))
    && JOURNAL_NONTERMINAL_STATES.has(normalizeJournalLabel(before))
    && JOURNAL_NONTERMINAL_STATES.has(normalizeJournalLabel(after));
}

function journalView(model, state) {
  const integrity = model.workflow.auditIntegrity;
  const integrityErrors = Array.isArray(integrity?.errors) ? integrity.errors : [];
  const terminalChronologyIsVerified = isCaseReleased(model, state);
  const renderedRows = model.journal.map((event) => {
    const timestamp = event.timestamp ?? event.timestamp_utc ?? event.created_at;
    const before = event.previous_state ?? event.state_before;
    const after = event.next_state ?? event.state_after;
    const eventId = event.event_id ?? event.id;
    const eventName = event.event_name ?? event.event_type ?? event.event;
    const labelsCanRender = terminalChronologyIsVerified || journalLabelsAreKnownNonterminal(eventName, before, after);
    const valid = timestamp && before && after && eventId && before !== 'unknown' && after !== 'unknown';
    const title = labelsCanRender
      ? `<h2>${esc(humanizeEventName(eventName))}</h2>`
      : '<h2>Activity labels withheld pending current verification</h2>';
    const chronology = labelsCanRender
      ? `<p class="journal-row">${esc(stateText(before))} → ${esc(stateText(after))}</p>`
      : '<p class="journal-row">Raw chronology labels are not shown without current receipt authority.</p>';
    const metadata = `<details class="journal-meta journal-row"><summary>Audit details</summary><small>${esc(journalActor(event))} · ${esc(journalRole(event))} · ${esc(eventId ?? 'Not recorded')}</small></details>`;
    const lead = `<div class="journal-entry-entry">${!valid ? '<span class="journal-hazard-tile">Audit integrity error</span>' : ''}${timestamp ? `<span>${esc(journalTimestamp(timestamp))}</span>` : ''}${title}</div>`;
    const rows = `<div class="journal-entry-rows">${chronology}${!valid ? '<p class="journal-row journal-row-error">Required chronology fields are missing.</p>' : ''}${metadata}</div>`;
    return `<article class="journal-entry${valid ? '' : ' journal-entry-error'}"><div class="journal-marker"><div class="timeline-node"></div></div><div class="journal-entry-content">${lead}${rows}</div></article>`;
  });
  const recentLimit = 18;
  const recentRows = renderedRows.slice(-recentLimit).reverse().join('');
  const olderRows = renderedRows.slice(0, -recentLimit).reverse().join('');
  const olderCount = Math.max(0, renderedRows.length - recentLimit);
  const olderDisclosure = olderCount
    ? `<details class="journal-archive"><summary><span>Earlier events</span><small>${olderCount} events</small></summary><section class="journal-list journal-archive-list">${olderRows}</section></details>`
    : '';
  const errorSummary = integrityErrors.length
    ? `${integrityErrors.length} validation failures require review.`
    : 'Audit integrity failed without validation details.';
  const errorDisclosure = integrityErrors.length
    ? `<details><summary>Review validation details</summary><ul>${integrityErrors.map((error) => `<li>${esc(error)}</li>`).join('')}</ul></details>`
    : '';
  const banner = integrity?.status === 'pass' ? '' : `<section class="audit-integrity boundary-banner signal-hazard"><h2>Audit integrity error</h2><p>${esc(errorSummary)}</p>${errorDisclosure}</section>`;
  const emptyJournal = '<div class="empty-state">No activity recorded.</div>';
  return `<section class="screen-frame stable-screen journal-screen"><header class="screen-head"><div><h1>Activity</h1><p>Audit trail, most recent first.</p></div></header><div class="screen-body journal-body">${banner}<section class="journal-list">${recentRows || emptyJournal}</section>${olderDisclosure}</div></section>`;
}

// The conversation on file, by patient. Every chart opens at a first visit, before the
// physician and the patient have written to each other, so the one message on file is the
// question the Inbox says is waiting (fixtures/physician_workspace_preview.json, inbox-005).
const CHAT_ON_FILE = {};

function patientChatView(model, state) {
  const patientName = model.patient.name ?? 'Patient';
  const firstName = String(patientName).trim().split(/\s+/)[0] || 'Patient';
  const patientAvatar = state.activePatientId === 'ethan-park' ? 'assets/images/ethan-park-persona.png' : '';
  const addedMessages = state.patientChatMessages?.[state.activePatientId] ?? [];
  // Only released summaries enter the patient conversation.
  const summaries = visitSummaries(state.visitRecord?.patient_id === state.activePatientId ? state.visitRecord : null);
  const visitWords = (encounter) => `${encounterTitle(encounter.visit_type, encounter.modality)}, ${longDay(encounter.started_at)}`;
  const sentSummaries = summaries.filter(({ note }) => note.summary?.released_at).map(({ note, encounter, logs }) => ({
    direction: 'outbound', sender: 'You', time: `${shortDay(note.summary.released_at)}, ${clockTime(note.summary.released_at)}`, status: 'Sent',
    kind: `After-visit summary · ${visitWords(encounter)}`, body: note.summary.text, bodyHTML: summaryDocHTML(note.summary.text, esc, { inline: true }), after: summaryLogsHTML(logs, esc)
  }));
  const messages = [...(CHAT_ON_FILE[state.activePatientId]?.(patientName) ?? []), ...sentSummaries, ...addedMessages];
  const messageMarkup = messages.map((message) => {
    const inbound = message.direction === 'inbound';
    const pending = inbound && message.time === 'Typing';
    const avatar = inbound && patientAvatar
      ? `<img class="patient-chat-avatar" src="${patientAvatar}" alt="" width="64" height="64" decoding="async">`
      : '';
    const body = pending
      ? `<div class="patient-chat-typing" role="status" aria-label="${esc(patientName)} is typing"><span></span><span></span><span></span></div>`
      : message.bodyHTML ?? `<p>${esc(message.body)}</p>`;
    return `<article class="patient-chat-message ${esc(message.direction)}${avatar ? ' has-avatar' : ''}">
      ${avatar}<div class="patient-chat-message-body"><header><strong>${esc(message.sender)}</strong><span>${esc(message.time)}${message.status ? ` · ${esc(message.status)}` : ''}</span></header>${message.kind ? `<p class="patient-chat-kind">${esc(message.kind)}</p>` : ''}${body}${message.after ?? ''}</div>
    </article>`;
  }).join('');
  return `<section class="patient-chat-workspace" aria-label="Conversation with ${esc(patientName)}">
      <main class="patient-chat-conversation">
        <div class="patient-chat-thread" role="log" aria-live="polite" aria-label="Messages">${messages.length ? `<div class="patient-chat-day">Today</div>${messageMarkup}` : '<div class="empty-state">No messages yet.</div>'}</div>
        <form class="patient-chat-composer" data-patient-chat-composer>
          <div><textarea id="patient-chat-message" name="message" rows="3" aria-label="Message ${esc(firstName)}" placeholder="Message ${esc(firstName)}"></textarea><button type="submit" class="amd-button" data-variant="primary" data-shape="icon" aria-label="Send message" title="Send message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6.5 10.5 12 5l5.5 5.5"/></svg></button></div>
        </form>
      </main>
    </section>`;
}

// A tab's frame: its heading, then its body. The heading is built apart from the body, so a
// dialog's own header inside the body is never taken for the page's.
function stableSurface(head, body, screenClass, bodyClass) {
  return `<section class="screen-frame stable-screen ${screenClass}">${head}<div class="screen-body ${bodyClass}">${body}</div></section>`;
}

const screenHead = (title) => `<header class="screen-head"><div><h1>${esc(title)}</h1></div></header>`;

// The way back to Assessment & Plan from a page one of its links opened (a finding in Patient
// Data, a model in Risk Modeling, an order in Orders), to where she was.
const AP_RETURN_TABS = ['patient-data', 'risk', 'orders'];
function activeView(model, state, loop = null) {
  const view = activeViewOf(model, state, loop);
  if (!state.apReturn || !AP_RETURN_TABS.includes(state.activeTab)) return view;
  return `<div class="ap-return-frame"><div class="ap-return"><button type="button" class="amd-button" data-variant="tertiary" data-size="compact" data-ap-back><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m10 4-4 4 4 4"/></svg>Back to Assessment &amp; Plan</button></div>${view}</div>`;
}
function activeViewOf(model, state, loop = null) {
  if (state.activeTab === 'plan') return planPage(model, state);
  // Risk Modeling lists its models in the chart's side column, as Patient Data lists its sections.
  if (state.activeTab === 'risk') return modelsView(model, state);
  if (state.activeTab === 'patient-chat') return stableSurface(screenHead('Patient Chat'), patientChatView(model, state), 'patient-chat-screen', 'patient-chat-body');
  // 'vitality' is deliberately unrouted for V1; a stale persisted tab value falls
  // through to patient data rather than rendering an unreachable surface.
  if (state.activeTab === 'journal') return journalView(model, state);
  if (RECORD_TABS.includes(state.activeTab) && state.workspacePreview) {
    const recordOptions = { esc, selected: state.recordSelection?.[state.activeTab] ?? null, encounterPane: state.encounterPane, clinicianLabel: state.clinicianLabel, patientName: model.patient.name, labs: labResultsOnRecord(model).map((row) => ({ ...row, flag: labFlag(row, model.patient.sex) })), genetics: patientGeneticResult(model, state), problem: state.visitRecordProblem, kind: state.noteKind ?? 'all', loop, transcriptOpen: state.transcriptOpen === true, upcoming: state.workspacePreview ? upcomingVisits(state.workspacePreview, model.patient.id, new Date(), new Set((state.visitRecord?.encounters ?? []).map((encounter) => encounter.encounter_id))).map((visit) => ({ ...visit, start: visitStart(visit) })) : [], addendum: state.addendum ?? null, signer: physicianDisplayName(state.workspacePreview?.physician) || '', attested: state.noteAttested ?? null, writing: state.chartOrder ?? null, changing: state.orderChange ?? null, allergies: state.chartOrder?.kind === 'Prescription' ? allergyRecord(model, state.visitRecord) : null, home: state.workspacePreview?.patientContacts?.[state.activePatientId] ?? null, pharmacies: { onFile: state.workspacePreview?.pharmacies?.[state.activePatientId] ?? null, choices: state.workspacePreview?.pharmacyDirectory ?? [] } };
    const page = recordView(state.activeTab, state.visitRecord, recordOptions);
    // A wrap-up row's action opens in a drawer over the encounter (recordViews.js, wrapDrawerHTML).
    const drawer = state.activeTab === 'encounters' && state.wrapDrawer
      ? wrapDrawerHTML(state.visitRecord, state.wrapDrawer, { ...recordOptions, writing: state.chartOrder ?? null, planHTML: state.wrapDrawer.kind === 'plan' ? planPage(model, state) : '', approveBands: loop?.plan?.bands ?? [], allergies: state.chartOrder?.kind === 'Prescription' ? allergyRecord(model, state.visitRecord) : null })
      : '';
    return page + drawer;
  }
  // The chart has no page of Kara's (Jason, Nov 21): she opens beside the page that is open.
  // A tab kept from before that names her opens the chart's home.
  if (state.activeTab === 'aleron-ai') return planPage(model, state);
  return patientDataView(model, state);
}

export function queueOptionLabel(task) {
  const name = String(task?.display_name ?? '').trim();
  const patientId = String(task?.patient_id ?? '').trim();
  const shortId = patientId ? patientId.replace(/^member_/, '').slice(0, 8) : '';
  const lifecycle = ({
    analysis_pending: 'Analysis pending',
    analysis_stale: 'Analysis stale',
    physician_review_pending: 'Review pending',
    physician_review_started: 'Review started'
  })[String(task?.lifecycle_state ?? '').trim()] ?? '';
  const when = String(task?.last_event_at ?? '').trim();
  const day = when ? when.slice(0, 10) : '';
  const base = name || patientId || 'Unknown patient';
  // Email-only display names collide when the same address has multiple member rows.
  const parts = [base];
  if (shortId) parts.push(shortId);
  if (lifecycle) parts.push(lifecycle);
  if (day) parts.push(day);
  return parts.join(' · ');
}

function patientInitials(name) {
  const raw = String(name ?? '').trim();
  if (!raw) return '--';
  if (raw.includes('@')) {
    const local = raw.split('@')[0] || raw;
    return local.slice(0, 2).toUpperCase();
  }
  return raw.split(/\s+/).filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || '--';
}

// The Panel (Nov 30): every patient, in a table in a bordered card. Its head counts them, with how
// many wait on her and how many she sees today; a search and a filter (All, Waiting on you, Visit
// today) narrow the rows in place (main.js). A row reads across: the patient (portrait or
// initials, name, city and phone), the next visit (the day, "Today" in the heavier weight, over
// the time and what it is), what waits on her as a status (gold while anything does), and when
// the chart last moved. The whole row opens the chart.
const PANEL_SEARCH_ICON = '<svg class="panel-search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
const PANEL_ROW_ARROW = '<svg class="panel-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>';
function patientDirectoryView(state, model) {
  const tasks = state.queue?.length
    ? state.queue
    : [{ patient_id: state.activePatientId, display_name: model.patient.name }];
  const preview = state.workspacePreview ?? null;
  let waitingPatients = 0;
  let todayPatients = 0;
  const rows = tasks.map((task) => {
    const summary = workspacePatientSummary(preview, task.patient_id);
    const name = String(task.display_name ?? task.patient_id ?? 'Unknown patient');
    const updated = activityWhen(state.lastActivity?.[task.patient_id] ?? task.last_event_at);
    const portrait = preview?.portraits?.[task.patient_id] ?? null;
    const contact = preview?.patientContacts?.[task.patient_id] ?? null;
    const city = /,\s*([^,]+),\s*([A-Z]{2})\b/.exec(String(contact?.address ?? ''));
    const line = [city ? `${city[1]}, ${city[2]}` : '', contact?.mobile ?? ''].filter(Boolean).join(' · ');
    const waiting = summary?.waitingCount ?? 0;
    const today = Boolean(summary?.next?.today);
    if (waiting) waitingPatients += 1;
    if (today) todayPatients += 1;
    const visitCell = summary
      ? `<td class="panel-visit">${summary.next ? `<strong${today ? ' class="is-today"' : ''}>${esc(today ? `Today, ${summary.next.time}` : `${summary.next.day}, ${summary.next.time}`)}</strong><small>${esc(summary.next.title)}</small>` : '<span class="panel-none">Not scheduled</span>'}</td><td class="panel-waiting">${waiting ? statusHTML({ tone: 'due', label: `${waiting} waiting` }, esc) : '<span class="panel-none">Nothing</span>'}</td>`
      : '';
    return `<tr class="patient-directory-row" data-panel-waiting="${waiting ? 1 : 0}" data-panel-today="${today ? 1 : 0}">
      <td><span class="patient-directory-identity"><span class="panel-avatar" aria-hidden="true">${portrait ? `<img src="${esc(portrait)}" alt="" />` : esc(patientInitials(name))}</span><span class="panel-who"><button type="button" class="panel-open" data-open-patient="${esc(task.patient_id)}">${esc(name)}</button>${line ? `<small>${esc(line)}</small>` : ''}</span></span></td>
      ${visitCell}
      <td class="panel-activity">${esc(updated)}</td><td class="panel-go-cell">${PANEL_ROW_ARROW}</td>
    </tr>`;
  }).join('');
  const head = `<tr><th scope="col">Patient</th>${preview ? '<th scope="col">Next visit</th><th scope="col">Waiting on you</th>' : ''}<th scope="col">Last activity</th><th scope="col"><span class="pw-visually-hidden">Open</span></th></tr>`;
  const table = rows
    ? `<table class="panel-table patient-directory-table"><thead>${head}</thead><tbody>${rows}</tbody></table><p class="panel-empty empty-state" data-panel-empty hidden>No patient matches.</p>`
    : empty('No patient cases are available.');
  const count = `${tasks.length} ${tasks.length === 1 ? 'patient' : 'patients'}`;
  const lede = preview ? `${count} · ${waitingPatients} waiting on you · ${todayPatients} ${todayPatients === 1 ? 'visit' : 'visits'} today` : `${count}.`;
  const filter = state.panelFilter ?? 'all';
  const filters = preview
    ? `<div class="amd-segmented panel-filter" role="group" aria-label="Show">${[['all', 'All', tasks.length], ['waiting', 'Waiting on you', waitingPatients], ['today', 'Visit today', todayPatients]].map(([key, label, n]) => `<button type="button" data-panel-filter="${key}" aria-pressed="${filter === key}" class="${filter === key ? 'on' : ''}">${label}<span class="companion-count">${n}</span></button>`).join('')}</div>`
    : '';
  return `<section class="screen-frame patient-directory-screen">
    <header class="screen-head"><div><h1>Panel</h1><p>${esc(lede)}</p></div></header>
    <div class="panel-tools"><label class="panel-search">${PANEL_SEARCH_ICON}<input type="search" class="amd-input patient-directory-search" data-patient-search placeholder="Search patients" aria-label="Search patients" autocomplete="off" /></label>${filters}</div>
    <section class="patient-directory-panel" aria-label="Patients">${table}</section>
  </section>`;
}

// When a patient's chart last moved, worded as the Panel's next visit is: the date, never
// "Today", with the time when it was today ("Nov 19, 4:30 PM"), otherwise the date alone.
function activityWhen(value, now = new Date()) {
  if (!shortDay(value, { now })) return 'No recent activity';
  return isToday(value, now) ? `${shortDay(value, { now })}, ${clockTime(value)}` : shortDay(value, { now });
}

export function renderEmptyStaging(app) {
  app.innerHTML = `<main class="login-shell"><section class="login-card empty-staging-card"><div class="brand">aleron<span>MD</span></div><span class="section-label">STAGING · NONCLINICAL</span><h1>No patient cases yet.</h1><p>Complete mobile onboarding to create the first staging case. It will appear here automatically when its packet and analysis are ready for physician review.</p><button type="button" class="amd-button" data-variant="primary" data-refresh-empty>Refresh cases</button></section></main>`;
}

// A height in metres as feet and inches, to the nearest inch: 1.78 m is "5 ft 10 in".
export function feetAndInches(metres) {
  const inches = Math.round((Number(metres) * 100) / 2.54);
  return `${Math.floor(inches / 12)} ft ${inches % 12} in`;
}

// The patient's BMI on the rail, from the record, with its unit; nothing when it is unknown.
function bmiValue(model) {
  const row = (model.patientData?.measurements ?? []).find((item) => item.key === 'bmi');
  const value = Number(row?.value);
  return row && row.value !== null && row.value !== '' && Number.isFinite(value) ? `${value.toFixed(1)} kg/m²` : '';
}

function railBmi(model) {
  const value = bmiValue(model);
  return value ? `BMI ${value}` : '';
}

// A value and its unit, as the chart writes the two together: "6.0%", "142 mg/dL".
const withUnit = (value, unit) => `${value}${unit ? (unit === '%' ? unit : ` ${unitText(unit)}`) : ''}`;
const recorded = (row) => row?.value != null && row.value !== '' && row.state !== 'not_collected';

// Every measured value the chart shows a patient, each as it is printed: what it is, its value
// with its unit, and the day beside it (empty where the chart gives none). `kind` and `key`
// say where it is: the Labs table, the vitals and wearables, Modeling's context, the rail.
// The chart's genetics and imaging read the fixture's stand-in reports, as `state` says.
export function chartReadings(model, state = {}) {
  const readings = [];
  if (hasLabResults(model)) {
    for (const group of labGroupsOnChart(model)) {
      for (const row of group.measurements.filter(recorded)) {
        readings.push({ kind: 'lab', key: row.key, label: row.label ?? row.key, value: withUnit(labResultValue(row), row.units ?? ''), date: patientMeasurementDate(row) });
      }
    }
  }
  const observed = (group, kind, keys = null) => {
    for (const { original, row } of observationRows(group, kind === 'wearable')) {
      if (!recorded(original) || (keys && !keys.includes(row.key))) continue;
      const reading = observationReading(row, original, { wearable: group.id === 'wearables', vitalsReview: kind === 'wearable' });
      if (reading.result === 'Not recorded') continue;
      readings.push({ kind, key: row.key, setting: reading.setting, label: row.label ?? row.key, value: `${reading.result}${reading.qualifiers ? ` · ${reading.qualifiers}` : ''}`, date: reading.measuredDate });
    }
  };
  for (const group of observationSourceGroups(model)) {
    if (group.id === 'blood-pressure-sleep') observed(group, 'vital');
    if (group.id === 'wearables') observed(group, 'wearable');
  }
  const bmi = bmiValue(model);
  if (bmi) readings.push({ kind: 'vital', key: 'bmi', label: 'BMI', value: bmi, date: '' });
  observed({ id: 'context-metabolic', measurements: metabolicContextRows(model) }, 'vital', ['waist_cm']);
  const genetic = patientGeneticResult(model, state);
  if (genetic) readings.push({ kind: 'genetic', key: genetic.result === 'negative' ? 'panel' : String(genetic.gene ?? 'result'), label: geneticResultLabel(genetic), value: genetic.classification ?? 'Not recorded', date: patientMeasurementDate({ observed_at: genetic.report_date }) });
  const calcium = patientCalciumScore(model, state);
  if (calcium) readings.push({ kind: 'imaging', key: 'cac', label: [IMAGING_STUDIES[0].label, sourceLabel(calcium)].filter(Boolean).join(' · '), value: calciumScoreText(calcium), date: calciumScoreDate(calcium) });
  return readings;
}

// The account control renders only when main.js turns the session chrome on (a signed-in
// physician in a real browser). Without it the markup is exactly what it was before.
function accountControl(state, place = 'foot') {
  const physician = state.sessionChrome ? state.workspacePreview?.physician : null;
  return physician ? accountControlHTML(physician, { esc, place }) : '';
}

export function renderDashboard(app, state, model) {
  const patientAge = typeof model.patient.age === 'object' ? model.patient.age?.value : model.patient.age;
  const patientSex = String(model.patient.sex ?? '').trim();
  const compactDemographics = patientAge == null
    ? stateText(patientSex).replace(/^./, (character) => character.toUpperCase())
    : `${patientAge}${patientSex ? patientSex.charAt(0).toUpperCase() : ''}`;
  // Who the patient is, under the name, each on a short line the narrow rail never cuts: age
  // and sex with the city they live in, the date of birth, height and weight, and the
  // BMI with its unit. Where they live and when they were born come from the patient details
  // kept with the schedule; a line the record cannot fill is left out.
  const details = state.workspacePreview?.patientContacts?.[model.patient.id] ?? null;
  const place = /, ([^,]+), ([A-Z]{2}) \d{5}$/.exec(details?.address ?? '');
  const born = details?.born ? shortDay(details.born, { withYear: true }) : '';
  const body = model.raw?.patient_packet?.demographics ?? {};
  const height = Number(body.height_m?.value);
  const weight = Number(body.weight_kg?.value);
  const bmi = railBmi(model);
  // The first line says who: age and sex, and where they live. Under it each fact is a label
  // and its value in two columns, so the labels line up and so do the values; height and
  // weight as a physician in the United States reads them, feet and inches and pounds, worked
  // out from the metres and kilograms on record.
  const lead = [compactDemographics, place ? `${place[1]}, ${place[2]}` : ''].filter(Boolean).join(' · ');
  // Height, weight and BMI are measures: a short window leaves them to Patient Data so the
  // whole rail fits (styles.css, Short), and keeps who the patient is and when they were born.
  const withState = { ...model, state };
  const rxNames = prescribedMedications(state.visitRecord).map((m) => String(m.name ?? '').replace(/\s+(tablet|capsule|solution|patch)s?$/i, '').trim());
  const recMeds = recordedHistory(withState, 'medicines').items.map((m) => m.what);
  const fileMeds = (model.patientData?.medications ?? []).filter((m) => m?.active !== false).map((m) => (typeof m === 'string' ? m : recordField(m, ['name', 'medication_name', 'generic_name', 'label'], ''))).filter(Boolean);
  // Meds names medicines only, as the Medications panel lists them; supplements have their own
  // panel. Each fact is one line: the one name when it fits, else the count (fitRailFacts).
  const allMeds = [...new Set([...rxNames, ...recMeds, ...fileMeds].filter(Boolean))];
  const oneLine = (names, one, many) => (names.length === 0 ? null : names.length === 1 ? [names[0], `1 ${one}`] : [`${names.length} ${many}`, '']);
  const meds = oneLine(allMeds, 'medicine', 'medicines') ?? ['None', ''];
  const allergyInfo = allergyRecord(model, state.visitRecord);
  const allergies = allergyInfo.state === 'listed'
    ? oneLine(allergyInfo.items.map((a) => a.allergen), 'allergy', 'allergies')
    : [allergyInfo.state === 'none' ? 'NKDA' : 'Not on record', ''];
  const showClinicalRail = Boolean(state.workspacePreview);
  // The same rows on every chart, so the sections start at one height: a fact the record does
  // not hold says so.
  const NONE = 'Not on record';
  const facts = [
    ['DOB', born || NONE, '', false],
    ['Ht', Number.isFinite(height) && height > 0 ? feetAndInches(height) : NONE, ' is-measure', false],
    ['Wt', Number.isFinite(weight) && weight > 0 ? `${Math.round(weight * 2.20462)} lb` : NONE, ' is-measure', false],
    ['BMI', bmi ? String(bmi).replace(/^BMI\s+/, '') : NONE, ' is-measure', false],
    showClinicalRail ? ['Meds', meds, ' is-measure is-clinical', true] : null,
    showClinicalRail ? ['Allergies', allergies, ` is-clinical${allergyInfo.state === 'unanswered' ? ' is-advisory' : ''}`, true] : null
  ].filter(Boolean);
  const renderFactValue = (value, kind, linkable) => {
    const [words, fallback] = Array.isArray(value) ? value : [value, ''];
    const fit = fallback ? ` data-rail-fit="${esc(fallback)}"` : '';
    return linkable && state.sessionChrome
      ? `<span class="patient-context-value${kind}"${fit}><button type="button" class="rail-fact-link" data-patient-data-go="medications-allergies">${esc(words)}</button></span>`
      : `<span class="patient-context-value${kind}"${fit}>${esc(words)}</span>`;
  };
  const patientContextMarkup = `${lead ? `<span class="patient-context-lead">${esc(lead)}</span>` : ''}${facts.length ? `<span class="patient-context-facts">${facts.map(([label, value, kind, linkable]) => `<span class="patient-context-label${kind}">${label}</span>${renderFactValue(value, kind, linkable)}`).join('')}</span>` : ''}`;
  // Without the workspace schedule, Activity replaces the schedule-dependent destinations.
  const tabs = state.workspacePreview
    ? CHART_TABS
    : [...CHART_TABS.filter(([id]) => !RECORD_TABS.includes(id)), [ACTIVITY_TAB, 'Activity']];
  const loop = state.workspacePreview && !state.patientDirectoryOpen ? visitLoopOf(model, state) : null;
  const counts = state.workspacePreview && !state.patientDirectoryOpen ? {
    notes: unsignedNotes(state.visitRecord).length,
    encounters: unfinishedEncounters(state.visitRecord, loop).length
  } : {};
  const item = ([id, label]) => {
    const count = counts[id];
    const unit = id === 'notes' ? 'unsigned note' : 'unfinished encounter';
    const badge = count ? `<span class="nav-count" aria-label="${count} ${unit}${count === 1 ? '' : 's'}">${count}</span>` : '';
    return `<button data-tab="${id}" type="button" class="nav-item ${state.activeTab === id ? 'on' : ''}"${state.activeTab === id ? ' aria-current="page"' : ''}>${icon(id)}${esc(label)}${badge}</button>`;
  };
  // The working chart, then the record under its own line (Activity stands in for the record
  // without the workspace schedule).
  const isRecord = ([id]) => RECORD_TABS.includes(id) || id === ACTIVITY_TAB;
  const recordItems = tabs.filter(isRecord).map(item).join('');
  const nav = `${tabs.filter((tab) => !isRecord(tab)).map(item).join('')}${recordItems ? `<div class="rail-record" role="group" aria-label="Record">${recordItems}</div>` : ''}`;
  // Patient Chat opens its page. Kara AI Chat is switched on beside the page that is open, so
  // her row never takes the open section's mark: a switch at its end says on or off (Jason, Nov 23).
  const karaOpen = state.karaPlace === 'beside';
  const upcoming = state.workspacePreview && !state.visitDirectoryOpen && !state.patientDirectoryOpen && !state.visitLiveForPatient ? nextEncounter(state.workspacePreview, model.patient.id) : null;
  // The next visit is one row under its own line, built as the rows above it are: the
  // calendar's mark, "Join visit", and the start time at the row's end (the day, when it is
  // not today). Drawn in it is its mark; a window too short for it leaves it out (styles.css).
  const upcomingStart = upcoming ? visitStart(upcoming) : null;
  const upcomingTime = upcomingStart ? (isToday(upcomingStart) ? clockTime(upcomingStart) : shortDay(upcomingStart)) : '';
  const upcomingHTML = upcoming ? `<div class="rail-visit" role="group" aria-label="Upcoming visit"><button type="button" class="nav-item rail-visit-join" data-join-visit="${esc(upcoming.visit_id)}" aria-label="${esc(`Join visit, ${encounterTitle(upcoming.visit_type, upcoming.modality)}, ${visitWhen(upcoming, new Date())}`)}">${icon('journal')}Join visit${upcomingTime ? `<span class="rail-visit-time">${esc(upcomingTime)}</span>` : ''}</button></div>` : '';
  const chat = `<div class="rail-chat" role="group" aria-label="Chats">
    ${item(['patient-chat', 'Patient Chat'])}
    <button type="button" class="nav-item rail-kara-toggle" data-kara-toggle role="switch" aria-checked="${karaOpen}"${state.aiWorkspace ? '' : ' disabled'}>${KARA_MARK}Kara AI Chat<span class="rail-switch" aria-hidden="true"></span></button>
  </div>`;
  const account = accountControl(state);
  if (state.patientDirectoryOpen) {
    app.innerHTML = workspaceShellHTML(state, { esc, icon, panelHTML: patientDirectoryView(state, model), railPersonHTML: accountControl(state), sidebarHeadHTML: sidebarHeadHTML(Boolean(state.railCollapsed)) });
    return;
  }
  // The chart's banner, across the top of every chart page: who the patient is (portrait,
  // name, and a line of age and sex, birth date, city and phone), the measures a physician
  // checks first, the medications, and known allergies at the end, where the eye lands last
  // before acting. Allergies listed are in the hazard ink; none on record says so in the
  // advisory ink. Medications and allergies open their section. It stays at the top while
  // the page scrolls (rail.css, .chart-banner), so the patient is always named.
  const parts = String(model.patient.name ?? '').trim().split(/\s+/).filter(Boolean);
  const initials = (parts.length > 1 ? [parts[0], parts.at(-1)] : parts).map((part) => part[0]).join('').toUpperCase();
  const portrait = state.workspacePreview?.portraits?.[model.patient.id] ?? null;
  const line = [compactDemographics, born ? `Born ${born}` : '', place ? `${place[1]}, ${place[2]}` : '', details?.mobile ?? ''].filter(Boolean);
  const bodyFacts = [Number.isFinite(height) && height > 0 ? feetAndInches(height) : '', Number.isFinite(weight) && weight > 0 ? `${Math.round(weight * 2.20462)} lb` : ''].filter(Boolean).join(' · ');
  const medsWords = allMeds.length === 0 ? 'None' : allMeds.length === 1 ? allMeds[0] : `${allMeds.length} medicines`;
  const allergyWords = allergyInfo.state === 'listed' ? allergyInfo.items.map((item) => item.allergen).join(', ') : allergyInfo.state === 'none' ? 'NKDA' : 'Not on record';
  const allergyTone = allergyInfo.state === 'listed' ? 'is-listed' : allergyInfo.state === 'none' ? 'is-none' : 'is-unknown';
  const goTo = (words, full) => `<button type="button" class="chart-banner-link" data-patient-data-go="medications-allergies"${full && full !== words ? ` title="${esc(full)}"` : ''}>${esc(words)}</button>`;
  const fact = (kind, label, value) => `<div class="chart-banner-fact ${kind}"><dt>${esc(label)}</dt><dd>${value}</dd></div>`;
  const banner = `<header class="chart-banner" aria-label="${esc(`Patient: ${model.patient.name}`)}">
      <span class="chart-banner-avatar" aria-hidden="true">${portrait ? `<img src="${esc(portrait)}" alt="" />` : esc(initials)}</span>
      <div class="chart-banner-who"><p class="chart-banner-name">${esc(model.patient.name)}</p>${line.length ? `<p class="chart-banner-line">${line.map((part) => `<span>${esc(part)}</span>`).join('')}</p>` : ''}</div>
      <dl class="chart-banner-facts">${[
        bodyFacts ? fact('is-body', 'Height · Weight', esc(bodyFacts)) : '',
        bmi ? fact('is-body', 'BMI', esc(String(bmi).replace(/^BMI\s+/, ''))) : '',
        fact('is-meds', 'Medications', goTo(medsWords, allMeds.join(', '))),
        fact(`is-allergies ${allergyTone}`, 'Known allergies', goTo(allergyWords, allergyWords))
      ].join('')}</dl>
    </header>`;
  // The chart's own rail: its head (the logo goes Home), then All patients, the way back to the
  // panel and the workspace's rail in one click, kept at the top where the eye starts; then the
  // chart's sections in groups (the working chart, the record, the chats with Kara's switch); and
  // at the foot the visit, now or next, and her account. The patient is named by the banner,
  // which stays at the top of every chart page while it scrolls.
  const backHTML = `<div class="rail-back-row"><button type="button" class="nav-item rail-back" data-workspace-section="panel" aria-label="All patients">${CHEVRON_BACK}All patients</button></div>`;
  const rail = `<aside data-theme="night" class="sidebar chart-rail${account ? ' has-account' : ''}" aria-label="Chart">${sidebarHeadHTML(Boolean(state.railCollapsed))}${backHTML}<div class="rail-body"><div class="sidebar-navigation"><nav aria-label="Chart sections">${nav}</nav>${chat}</div></div><div class="rail-foot"><div class="rail-alert" role="group" aria-label="Visit now" data-rail-visit-slot="${esc(model.patient.id)}"></div>${upcomingHTML}${account}</div></aside>`;
  app.innerHTML = `<main class="dashboard-shell${(state.railClosed ?? state.railCollapsed) ? ' rail-min' : ''}">
    ${rail}
    <section class="main-pane"><div class="chart-head">${banner}</div>${activeView(model, state, loop)}</section>
  </main>`;
  fitRailFacts(app);
}

// A rail fact is one line: a name too long for its column gives way to its count ("1
// medicine"). Measured where the rail is open; drawn in, it is measured when it opens (main.js).
export function fitRailFacts(root) {
  for (const value of root?.querySelectorAll?.('.chart-rail [data-rail-fit]') ?? []) {
    if (!value.clientWidth || value.scrollWidth <= value.clientWidth) continue;
    (value.querySelector('button') ?? value).textContent = value.getAttribute('data-rail-fit');
  }
}
