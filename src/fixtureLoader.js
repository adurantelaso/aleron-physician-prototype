const FIXTURE_URL = new URL('../fixtures/physician_synthetic_case.json', import.meta.url);

export async function loadFixtureBundle() {
  // Revalidate every load so an edited fixture is never served from a stale browser cache.
  const response = await fetch(FIXTURE_URL, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Unable to load physician app fixture: ${response.status}`);
  }
  return response.json();
}

// A result in the record carries its date, or how many days before today it came back. The
// second kind follows the orders and notes the workspace keeps relative to today, so a
// result is always dated with the order that produced it. The intake is dated the same way,
// with the day the patient joined.
const RELATIVE_DATES = Object.freeze({ observed_day_offset: 'observed_at', report_day_offset: 'report_date', completed_day_offset: 'completed_at', recorded_day_offset: 'recorded_at' });

const CLOCK_TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

function localDay(now, offset) {
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
  return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
}

// The case with every relative day written as its date. The case it was given is left as
// it came.
export function datedCase(value, now = new Date()) {
  if (Array.isArray(value)) return value.map((item) => datedCase(item, now));
  if (!value || typeof value !== 'object') return value;
  const dated = {};
  for (const [key, item] of Object.entries(value)) {
    const field = RELATIVE_DATES[key];
    if (field && Number.isInteger(item)) {
      // A relative day may come with a time of day ("recorded_time": "20:41").
      const clock = value[key.replace(/_day_offset$/, '_time')];
      if (value[field] == null) dated[field] = CLOCK_TIME.test(String(clock)) ? `${localDay(now, item)}T${clock}:00` : localDay(now, item);
      continue;
    }
    if (key.endsWith('_time') && RELATIVE_DATES[key.replace(/_time$/, '_day_offset')] && Number.isInteger(value[key.replace(/_time$/, '_day_offset')])) continue;
    dated[key] = datedCase(item, now);
  }
  return dated;
}

export function selectFixtureBundle(bundle, patientId = null, now = new Date()) {
  const cases = Array.isArray(bundle?.cases) ? bundle.cases : [bundle?.case].filter(Boolean);
  const emittedCase = patientId
    ? cases.find((candidate) => (candidate?.patient_packet?.patient_id ?? candidate?.patient_id) === patientId)
    : bundle?.case ?? cases[0];
  if (!emittedCase) throw new Error(`Physician fixture case not emitted for patient: ${patientId ?? 'unknown'}`);
  const selectedCase = datedCase(emittedCase, now);
  const selectedPatientId = selectedCase?.patient_packet?.patient_id ?? selectedCase?.patient_id;
  const selected = {
    ...bundle,
    queue: (bundle?.queue ?? []).filter((item) => cases.some((candidate) => (candidate?.patient_packet?.patient_id ?? candidate?.patient_id) === item.patient_id)),
    case: selectedCase,
    selected_patient_id: selectedPatientId
  };
  assertFixtureBundle(selected);
  return selected;
}

export function assertFixtureBundle(bundle) {
  const selectedCase = bundle?.case;
  const missing = [];
  if (!Array.isArray(bundle?.queue)) missing.push('queue');
  if (!selectedCase?.patient_packet) missing.push('patient_packet');
  if (!selectedCase?.action_map_state) missing.push('action_map_state');
  if (!selectedCase?.clinical_plan) missing.push('clinical_plan');
  if (!selectedCase?.run_audit) missing.push('run_audit');
  if (!('release_package' in selectedCase)) missing.push('release_package');
  if (!Array.isArray(selectedCase?.audit_log)) missing.push('audit_log');
  if (selectedCase?.diagnostic_orders && !Array.isArray(selectedCase.diagnostic_orders)) missing.push('diagnostic_orders');
  if (selectedCase?.diagnostic_results && !Array.isArray(selectedCase.diagnostic_results)) missing.push('diagnostic_results');
  if (selectedCase?.monitoring_alerts && !Array.isArray(selectedCase.monitoring_alerts)) missing.push('monitoring_alerts');
  if (missing.length) {
    throw new Error(`Fixture missing required boundary artifact(s): ${missing.join(', ')}`);
  }
  return true;
}
