// The chart's measured facts: every measured value a patient's chart shows, each once, as the
// chart prints it. Kara is given this list for the encounter brief and names the facts that
// matter by their ids; the brief then prints each fact's label, value and date from here, so
// a value in the brief is the one the chart holds (tooling/karaChartAgent.mjs).
//
// Nothing here reads a value its own way. The values, units and dates come from the
// functions that draw them: the Labs table, the vitals and wearables, Modeling's context and
// baseline tables, and the rail (chartReadings in dashboardApp.js, baselineResults in
// riskSpaceView.js), from the case as the chart adapts it (adaptPhysicianCase). A value the
// chart does not show is not a fact.
//
// The page and Kara's local service both build the list from the same case: the page from
// the case it opened, the service from the chart record the page sends (recordFacts), whose
// patient_record is that case. The chart prints no measured value from the visit record
// today, so `visitRecord` is taken and changes nothing.
import { adaptPhysicianCase } from './dashboardAdapter.js?v=physician-ai-care-plan-v9';
import { chartReadings } from './dashboardApp.js?v=amd-2';
import { baselineResults } from './riskSpaceView.js?v=amd-1';

const slug = (value) => String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Where a reading's key is not the name a physician would read in an id.
const KEY_WORDS = { waist_cm: 'waist' };

function factId(reading) {
  const key = slug(KEY_WORDS[reading.key] ?? reading.key);
  return `${reading.kind}:${reading.setting ? `${reading.setting}-` : ''}${key}`;
}

// The facts for a case: `{ id, label, value, date }`, ids stable and unique, in the order the
// chart reads (labs, vitals, wearables, the genetic result, imaging, then the models). A date
// the chart does not give is empty. A case the chart cannot read gives no facts.
export function chartFacts(caseBundle, visitRecord = null) {
  void visitRecord;
  if (!caseBundle || typeof caseBundle !== 'object') return [];
  let model;
  try {
    model = adaptPhysicianCase(caseBundle);
  } catch {
    return [];
  }
  // The genetic result and the calcium score are read as the chart reads them, from the
  // stand-in reports the case holds for the patient they name.
  const state = { source: 'fixture', activeCase: caseBundle };
  const facts = [
    ...chartReadings(model, state).map((reading) => ({ id: factId(reading), label: reading.label, value: reading.value, date: reading.date })),
    ...baselineResults(model).map((result) => ({ id: `model:${result.id}`, label: result.label, value: result.value, date: '' }))
  ];
  const seen = new Set();
  return facts.flatMap((fact) => {
    if (!fact.id || seen.has(fact.id) || !String(fact.value ?? '').trim()) return [];
    seen.add(fact.id);
    const date = String(fact.date ?? '').trim();
    return [Object.freeze({ id: fact.id, label: String(fact.label).trim(), value: String(fact.value).trim(), date: date === 'Not recorded' ? '' : date })];
  });
}

// The facts for a chart record as Kara is given it (buildChartRecord in karaChart.js).
export function recordFacts(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) return [];
  return chartFacts(record.patient_record, record.record ?? null);
}
