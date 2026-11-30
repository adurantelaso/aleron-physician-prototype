// Where a value in the record came from, as the chart says it. The record keeps how each
// value was made; the chart says only what the value is.
export function provenanceText(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return '';
  if (/quest synthetic result/i.test(raw)) return 'Quest';
  if (/wearable synthetic result/i.test(raw)) return 'Wearable';
  if (/derived from synthetic labs/i.test(raw)) return 'Derived';
  if (/demo assumption/i.test(raw)) return 'Assumed, not measured';
  if (/synthetic demo measurement/i.test(raw)) return raw.replace(/synthetic demo measurement/i, 'Patient record');
  if (/synthetic_review_fixture|synthetic review fixture/i.test(raw)) return 'Patient record';
  if (/synthetic_representative_fixture|synthetic representative/i.test(raw)) return 'Patient record';
  if (/patient packet/i.test(raw)) return raw;
  // A stand-in value says what it is, never how it was made: the clause after the
  // semicolon when the record wrote one, and otherwise only that it is on record.
  if (/synthetic|fixture|\bdemo\b/i.test(raw)) {
    const stated = raw.split(';').slice(1).join(';').trim();
    return stated && !/synthetic|fixture|\bdemo\b/i.test(stated) ? `${stated[0].toUpperCase()}${stated.slice(1)}` : 'Patient record';
  }
  return raw.replaceAll('_', ' ');
}
