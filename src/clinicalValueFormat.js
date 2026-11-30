const INTEGER_UNITS = new Set([
  'bpm',
  'count',
  'min/day',
  'ms',
  'percentile',
  'steps',
  'years',
]);

const ONE_DECIMAL_UNITS = new Set([
  '%',
  'events/hr',
  'h',
  'hr',
  'hours',
  'ml/kg/min',
]);

const NUMERIC_PATTERN = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i;

function isNonFiniteNumericInput(value) {
  if (typeof value === 'number') return !Number.isFinite(value);
  if (typeof value !== 'string') return false;
  const text = value.trim();
  if (/^[-+]?(?:infinity|nan)$/i.test(text)) return true;
  return NUMERIC_PATTERN.test(text) && !Number.isFinite(Number(text));
}

function numericValue(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (!NUMERIC_PATTERN.test(text)) return null;
  const parsed = Number(text);
  return Number.isFinite(parsed) ? parsed : null;
}

function maximumFractionDigits(units) {
  const normalized = String(units ?? '').trim().toLowerCase();
  if (INTEGER_UNITS.has(normalized)) return 0;
  if (ONE_DECIMAL_UNITS.has(normalized)) return 1;
  if (normalized === 'qaly' || normalized === 'qalys') return 2;
  return 2;
}

/**
 * Format a clinical number for physician-facing display without changing its source value.
 * Precision is unit-aware; units remain the caller's responsibility.
 */
export function formatClinicalNumber(value, units = '') {
  if (value === null || value === undefined || value === '') return value;
  if (isNonFiniteNumericInput(value)) return 'Missing';
  const numeric = numericValue(value);
  if (numeric === null) return String(value);
  const formatter = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: maximumFractionDigits(units),
    minimumFractionDigits: 0,
    useGrouping: true,
  });
  const parts = formatter.formatToParts(numeric);
  const roundsToZero = !parts.some((part) =>
    (part.type === 'integer' || part.type === 'fraction') && /[1-9]/.test(part.value)
  );
  return formatter.format(roundsToZero ? 0 : numeric);
}

// Results keep the precision the lab reported (03-results.md, 07-writing.md). The record holds
// numbers, so a result reported as 6.0% is stored as 6; each test's reported decimals are named
// here by its key, and a stored value with more decimals than its test keeps them. A test not
// named prints as it is stored.
const RESULT_DECIMALS = Object.freeze({
  hba1c: 1, free_t4: 1, free_t3: 1, albumin: 1, serum_albumin: 1, globulin: 1, albumin_globulin_ratio: 1,
  chol_hdl_ratio: 1, calcium: 1, potassium: 1, phosphate: 1, total_protein: 1, total_bilirubin: 1,
  hscrp: 1, homa_ir: 1, fasting_insulin: 1, folate: 1, psa: 1, urine_ph: 1,
  wbc: 1, hemoglobin: 1, hematocrit: 1, mch: 1, mchc: 1, mcv: 1, mpv: 1, rdw: 1,
  creatinine: 2, rbc: 2, urine_specific_gravity: 3
});

export function resultText(value, key) {
  const numeric = numericValue(value);
  if (numeric === null) return String(value);
  const own = (String(numeric).split('.')[1] ?? '').length;
  const digits = Math.max(RESULT_DECIMALS[String(key ?? '').toLowerCase()] ?? 0, own);
  // Numbers of 1,000 or more take commas (07-writing.md).
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: true }).format(numeric);
}

// A unit as the standard writes it: the square in eGFR's and BMI's units is a superscript
// (mL/min/1.73m², kg/m²), wherever the record wrote it as "m2".
export function unitText(units) {
  return String(units ?? '').replace(/\b1\.73\s?m2\b/g, '1.73m²').replace(/\bkg\/m2\b/g, 'kg/m²');
}
