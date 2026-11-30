import { buildWearableSummaryFromPacket, computeWindow, formatTrendLine } from './wearableSummary.js?v=dead-code-1';
import { buildCurrencyOfTruth, resolveRiskSource, pagesUrl } from './canonicalSources.js';
import { formatClinicalNumber, unitText as unitSign } from './clinicalValueFormat.js?v=physician-ai-colleague-v1';
import { normalizeActionSpace } from './actionSpaceModel.js?v=physician-ai-colleague-v1';
import { GRADE_ACTION_LIBRARY, projectGradeTherapeuticItem } from './gradeActionLibrary.js?v=grade-action-library-v1';
import { intakeAnswer, intakeBackground, intakePerson } from './intakeHistory.js?v=intake-1';

function array(value) {
  return Array.isArray(value) ? value : [];
}

function canonicalize(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map((item) => canonicalize(item)).join(',')}]`;
  return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonicalize(value[key])}`).join(',')}}`;
}

// Synchronous SHA-256 over UTF-8 keeps hashes deterministic in browsers and Node.
function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const words = [];
  const bitLength = bytes.length * 8;
  for (const byte of bytes) words.push(byte);
  words.push(0x80);
  while ((words.length % 64) !== 56) words.push(0);
  const high = Math.floor(bitLength / 0x100000000);
  const low = bitLength >>> 0;
  for (let shift = 24; shift >= 0; shift -= 8) words.push((high >>> shift) & 0xff);
  for (let shift = 24; shift >= 0; shift -= 8) words.push((low >>> shift) & 0xff);
  const k = [];
  const isPrime = (n) => { for (let i = 2; i * i <= n; i += 1) if (n % i === 0) return false; return true; };
  const primes = [];
  for (let n = 2; primes.length < 64; n += 1) if (isPrime(n)) primes.push(n);
  for (const prime of primes) k.push((Math.floor((Math.cbrt(prime) % 1) * 0x100000000)) >>> 0);
  const h = primes.slice(0, 8).map((prime) => (Math.floor((Math.sqrt(prime) % 1) * 0x100000000)) >>> 0);
  const rotr = (value, bits) => (value >>> bits) | (value << (32 - bits));
  for (let offset = 0; offset < words.length; offset += 64) {
    const w = new Uint32Array(64);
    for (let i = 0; i < 16; i += 1) {
      const at = offset + i * 4;
      w[i] = ((words[at] << 24) | (words[at + 1] << 16) | (words[at + 2] << 8) | words[at + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i += 1) {
      const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + s1 + ch + k[i] + w[i]) >>> 0;
      const s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (s0 + maj) >>> 0;
      hh = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    [a, b, c, d, e, f, g, hh].forEach((value, index) => { h[index] = (h[index] + value) >>> 0; });
  }
  return h.map((value) => value.toString(16).padStart(8, '0')).join('');
}

// The release preview's identity: a SHA-256 over its content with keys in a fixed order.
function canonicalHash(value) {
  return `sha256:${sha256(canonicalize(value))}`;
}

function factValue(facts, key) {
  const fact = facts?.[key];
  return fact && typeof fact === 'object' && !Array.isArray(fact) ? fact.value : fact;
}

const MEASUREMENT_LABELS = {
  systolic_bp: 'Systolic blood pressure',
  diastolic_bp: 'Diastolic blood pressure',
  blood_pressure: 'Blood pressure',
  systolic_blood_pressure: 'Systolic blood pressure',
  diastolic_blood_pressure: 'Diastolic blood pressure',
  // Wearable / vitality device metrics (schema keys + clinical_key_registry aliases)
  resting_hr: 'Resting heart rate',
  respiratory_rate: 'Respiratory rate',
  resting_heart_rate: 'Resting heart rate',
  rhr: 'Resting heart rate',
  daytime_resting_hr: 'Daytime resting heart rate',
  overnight_resting_hr: 'Overnight resting heart rate',
  overnight_resting_heart_rate: 'Overnight resting heart rate',
  overnight_spo2_nadir: 'Overnight SpO₂ nadir',
  overnight_spo2: 'Overnight SpO₂ nadir',
  spo2_nadir: 'Overnight SpO₂ nadir',
  overnight_spo2_mean: 'Overnight SpO₂ mean',
  spo2_mean: 'Overnight SpO₂ mean',
  overnight_odi: 'Oxygen desaturation index',
  odi: 'Oxygen desaturation index',
  sleep_duration: 'Sleep duration',
  sleep_hours: 'Sleep duration',
  total_sleep_time: 'Sleep duration',
  tst: 'Sleep duration',
  sleep_efficiency: 'Sleep efficiency',
  hrv: 'Heart-rate variability',
  hrv_rmssd: 'HRV (rMSSD)',
  hrv_sdnn: 'HRV (SDNN)',
  rmssd: 'HRV (rMSSD)',
  hba1c: 'HbA1c',
  a1c: 'HbA1c',
  fasting_glucose: 'Fasting glucose',
  fasting_insulin: 'Fasting insulin',
  homa_ir: 'HOMA-IR',
  fib4: 'FIB-4',
  total_cholesterol: 'Total cholesterol',
  ldl: 'LDL-C',
  ldl_c: 'LDL-C',
  hdl: 'HDL-C',
  hdl_c: 'HDL-C',
  triglycerides: 'Triglycerides',
  apob: 'ApoB',
  apo_b: 'ApoB',
  lp_a: 'Lp(a)',
  lpa: 'Lp(a)',
  hscrp: 'hs-CRP',
  hs_crp: 'hs-CRP',
  egfr: 'eGFR (creatinine)',
  egfr_cystatin_c: 'eGFR (cystatin C)',
  uacr: 'UACR',
  uacr_prior: 'Prior UACR',
  creatinine: 'Creatinine',
  cystatin_c: 'Cystatin C',
  height: 'Height',
  height_cm: 'Height',
  weight: 'Weight',
  weight_kg: 'Weight',
  bmi: 'BMI',
  body_fat: 'Body fat',
  body_fat_percent: 'Body fat',
  waist: 'Waist circumference',
  waist_cm: 'Waist circumference',
  waist_to_height_ratio: 'Waist-to-height ratio',
  vo2max: 'VO₂ max',
  vo2_max: 'VO₂ max',
  crf_percentile: 'Cardiorespiratory fitness percentile',
  cardiorespiratory_fitness: 'Cardiorespiratory fitness',
  activity: 'Activity',
  activity_level: 'Activity level',
  steps: 'Steps',
  daily_steps: 'Steps',
  step_count: 'Steps',
  active_minutes: 'Active minutes',
  activity_minutes: 'Active minutes',
  strength: 'Strength',
  ptau217_uln_ratio: 'p-tau217 (×ULN)',
  nfl_percentile: 'NfL percentile',
  psa: 'PSA',
  smoking: 'Smoking status',
  smoking_status: 'Smoking status',
  alcohol: 'Alcohol use',
  alcohol_use: 'Alcohol use',
  genetics: 'Genetics',
  genetic_status: 'Genetics',
  anti_obesity_rx: 'Anti-obesity medication',
  medications: 'Medications',
};

export function humanLabel(key, fallback) {
  const raw = String(key ?? '').trim();
  if (!raw) return fallback ?? 'Measurement';
  if (MEASUREMENT_LABELS[raw]) return MEASUREMENT_LABELS[raw];
  const lower = raw.toLowerCase();
  if (MEASUREMENT_LABELS[lower]) return MEASUREMENT_LABELS[lower];
  // Already humanized sentence / title case without underscores
  if (!raw.includes('_') && /[a-z]/.test(raw) && /[A-Z ]/.test(raw)) return raw;
  return raw
    .replaceAll('_', ' ')
    .replace(/\bptau217\b/i, 'p-tau217')
    .replace(/\bhba1c\b/i, 'HbA1c')
    .replace(/\begfr\b/i, 'eGFR')
    .replace(/\bldl\b/i, 'LDL')
    .replace(/\bhdl\b/i, 'HDL')
    .replace(/\bpsa\b/i, 'PSA')
    .replace(/\bbmi\b/i, 'BMI')
    .replace(/\s+/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase());
}

const PATIENT_DATA_PRESENTATION_GROUPS = [
  // Clinic BP stays here; device sleep/RHR/SpO2/HRV live under Wearables.
  { id: 'blood-pressure-sleep', label: 'Blood Pressure & Sleep', keys: ['blood_pressure', 'systolic_blood_pressure', 'diastolic_blood_pressure', 'systolic_bp', 'diastolic_bp'] },
  {
    id: 'wearables',
    label: 'Wearables',
    // Rows read by system in this order: heart (resting heart rate, HRV), sleep and breathing, then activity and fitness.
    ordered: true,
    keys: [
      'resting_hr',
      'resting_heart_rate',
      'rhr',
      'daytime_resting_hr',
      'overnight_resting_hr',
      'overnight_resting_heart_rate',
      'hrv',
      'hrv_rmssd',
      'hrv_sdnn',
      'rmssd',
      'sleep_duration',
      'sleep_hours',
      'sleep_efficiency',
      'overnight_spo2_nadir',
      'overnight_spo2',
      'spo2_nadir',
      'overnight_spo2_mean',
      'spo2_mean',
      'overnight_odi',
      'odi',
      'respiratory_rate',
      'steps',
      'daily_steps',
      'step_count',
      'active_minutes',
      'activity_minutes',
      'vo2max',
      'vo2_max',
      'crf_percentile',
      'cardiorespiratory_fitness'
    ]
  },
  { id: 'metabolic', label: 'Metabolic', keys: ['hba1c', 'a1c', 'fasting_glucose', 'fasting_insulin', 'homa_ir', 'fib4'] },
  { id: 'lipids-inflammation', label: 'Lipids & Inflammation', keys: ['total_cholesterol', 'ldl', 'ldl_c', 'hdl', 'hdl_c', 'triglycerides', 'apob', 'apo_b', 'lpa', 'lp_a', 'hscrp', 'hs_crp'] },
  { id: 'renal', label: 'Renal', keys: ['egfr', 'egfr_cystatin_c', 'uacr', 'uacr_prior', 'creatinine', 'cystatin_c'] },
  { id: 'body', label: 'Body', keys: ['height', 'height_cm', 'weight', 'weight_kg', 'bmi', 'body_fat', 'body_fat_percent', 'waist', 'waist_cm', 'waist_to_height_ratio'] },
  // Non-device fitness context (device VO2/CRF/steps are under Wearables).
  { id: 'fitness', label: 'Fitness', keys: ['activity', 'activity_level', 'strength'] },
  { id: 'neuro-biomarkers', label: 'Neuro Biomarkers', keys: ['ptau217_uln_ratio', 'nfl_percentile'] },
  { id: 'cancer-screening', label: 'Cancer Screening', keys: ['psa'] },
  { id: 'context', label: 'Context', keys: ['smoking', 'smoking_status', 'alcohol', 'alcohol_use', 'genetics', 'genetic_status', 'anti_obesity_rx', 'medications'] }
];

function presentationGroups(rows) {
  const byKey = new Map(PATIENT_DATA_PRESENTATION_GROUPS.flatMap((group) => group.keys.map((key) => [key, group.id])));
  const grouped = new Map(PATIENT_DATA_PRESENTATION_GROUPS.map((group) => [group.id, []]));
  const uncategorized = [];
  for (const row of rows) {
    const normalizedKey = String(row.key ?? '').trim().toLowerCase();
    const groupId = byKey.get(normalizedKey);
    if (groupId) grouped.get(groupId).push(row);
    else uncategorized.push(row);
  }
  const rank = (keys, row) => keys.indexOf(String(row.key ?? '').trim().toLowerCase());
  return {
    groups: PATIENT_DATA_PRESENTATION_GROUPS.map(({ id, label, keys, ordered }) => ({ id, label, measurements: ordered ? grouped.get(id).toSorted((a, b) => rank(keys, a) - rank(keys, b)) : grouped.get(id) })),
    uncategorized
  };
}

// These top-level fields are derived from, or added after, the exact preview.
// Every other present field is preview content, including unknown future fields.
const RELEASE_PREVIEW_LIFECYCLE_FIELDS = new Set([
  'preview_hash',
  'release_id',
  'release_state',
  'patient_visible',
  'signature_or_authorization_id',
  'authorization_evidence',
  'released_at',
  'release_receipt'
]);

export function canonicalReleasePreviewContent(releasePackage) {
  if (!releasePackage || typeof releasePackage !== 'object' || Array.isArray(releasePackage)) return null;
  return Object.fromEntries(Object.entries(releasePackage)
    .filter(([field]) => !RELEASE_PREVIEW_LIFECYCLE_FIELDS.has(field))
    .map(([field, value]) => [field, structuredClone(value)]));
}

export function canonicalReleasePreviewHash(releasePackage) {
  const content = canonicalReleasePreviewContent(releasePackage);
  return content ? canonicalHash(content) : null;
}

const RELEASE_LINEAGE_FIELDS = Object.freeze([
  'packet_id',
  'packet_hash',
  'source_engine_run_id',
  'source_action_map_state_id',
  'source_plan_id'
]);

function fixturePatientBoundaryIsSafe(boundary) {
  return boundary?.projection === 'patient_safe_only'
    && boundary?.raw_internal_artifacts === false;
}

function clinicalPatientBoundaryIsSafe(boundary) {
  return boundary?.patient_safe === true
    && boundary?.raw_internal_artifacts !== true
    && Array.isArray(boundary?.visible_content)
    && boundary.visible_content.includes('doctor_message')
    && boundary.visible_content.includes('visible_actions');
}

const AUTHORIZATION_EVIDENCE_KEYS = Object.freeze(['authorization_id', 'preview_hash', 'release_id']);
const RELEASE_RECEIPT_KEYS = Object.freeze([
  'schema_version',
  'receipt_kind',
  'transition_kind',
  'patient_id',
  'release_id',
  'preview_hash',
  'authorization_id',
  'released_at'
]);

function hasOwn(value, field) {
  return Object.prototype.hasOwnProperty.call(value, field);
}

function hasExactKeys(value, keys) {
  return value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === keys.length
    && keys.every((key) => hasOwn(value, key));
}

export function coherentPhysicianCasePatientId(caseBundle) {
  if (!caseBundle || typeof caseBundle !== 'object' || Array.isArray(caseBundle)) return null;
  const aliases = [
    [caseBundle?.patient_packet, 'patient_id'],
    [caseBundle, 'patient_id'],
    [caseBundle?.patient, 'patient_id'],
    [caseBundle?.action_map_state?.patient, 'patient_id']
  ];
  const patientIds = [];
  for (const [container, field] of aliases) {
    if (!container || typeof container !== 'object' || Array.isArray(container) || !hasOwn(container, field)) continue;
    const value = container[field];
    if (typeof value !== 'string' || !value.trim()) return null;
    patientIds.push(value.trim());
  }
  return patientIds.length > 0 && new Set(patientIds).size === 1 ? patientIds[0] : null;
}

function parseableTimestamp(value) {
  return typeof value === 'string' && Boolean(value) && !Number.isNaN(Date.parse(value));
}

function authorizationEvidenceMatchesPackage(releasePackage, evidence = releasePackage?.authorization_evidence) {
  if (!hasExactKeys(evidence, AUTHORIZATION_EVIDENCE_KEYS)) return false;
  const previewHash = canonicalReleasePreviewHash(releasePackage);
  const releaseId = derivedReleaseIdentity(releasePackage);
  return typeof releasePackage.signature_or_authorization_id === 'string'
    && Boolean(releasePackage.signature_or_authorization_id)
    && evidence.authorization_id === releasePackage.signature_or_authorization_id
    && evidence.preview_hash === previewHash
    && evidence.release_id === releaseId
    && releasePackage.preview_hash === previewHash
    && releasePackage.release_id === releaseId;
}

export function patientReleaseReceiptIsValid(releasePackage, receipt = releasePackage?.release_receipt) {
  if (!hasExactKeys(receipt, RELEASE_RECEIPT_KEYS)) return false;
  return receipt.schema_version === 'patient_release_receipt.v1'
    && receipt.receipt_kind === 'patient-release'
    && receipt.transition_kind === 'release_to_patient'
    && receipt.patient_id === releasePackage.patient_id
    && receipt.release_id === releasePackage.release_id
    && receipt.preview_hash === releasePackage.preview_hash
    && receipt.authorization_id === releasePackage.signature_or_authorization_id
    && parseableTimestamp(receipt.released_at)
    && receipt.released_at === releasePackage.released_at;
}

export function releaseLifecycleTupleIsCoherent(releasePackage) {
  if (!releasePackage || typeof releasePackage !== 'object' || Array.isArray(releasePackage)) return false;
  const previewHash = canonicalReleasePreviewHash(releasePackage);
  const releaseId = derivedReleaseIdentity(releasePackage);
  if (!previewHash || !releaseId || releasePackage.preview_hash !== previewHash || releasePackage.release_id !== releaseId) return false;

  if (releasePackage.release_state === 'release_package_draft') {
    return releasePackage.patient_visible === false
      && !hasOwn(releasePackage, 'signature_or_authorization_id')
      && !hasOwn(releasePackage, 'authorization_evidence')
      && !hasOwn(releasePackage, 'released_at')
      && !hasOwn(releasePackage, 'release_receipt');
  }
  if (releasePackage.release_state === 'authorized_not_released') {
    return releasePackage.patient_visible === false
      && authorizationEvidenceMatchesPackage(releasePackage)
      && !hasOwn(releasePackage, 'released_at')
      && !hasOwn(releasePackage, 'release_receipt');
  }
  if (releasePackage.release_state === 'released_to_patient') {
    return releasePackage.patient_visible === true
      && authorizationEvidenceMatchesPackage(releasePackage)
      && parseableTimestamp(releasePackage.released_at)
      && patientReleaseReceiptIsValid(releasePackage);
  }
  return false;
}

export function createPatientReleaseReceipt(authorizedPackage, releasedAt) {
  if (authorizedPackage?.release_state !== 'authorized_not_released'
    || !releaseLifecycleTupleIsCoherent(authorizedPackage)
    || !parseableTimestamp(releasedAt)) return null;
  return {
    schema_version: 'patient_release_receipt.v1',
    receipt_kind: 'patient-release',
    transition_kind: 'release_to_patient',
    patient_id: authorizedPackage.patient_id,
    release_id: authorizedPackage.release_id,
    preview_hash: authorizedPackage.preview_hash,
    authorization_id: authorizedPackage.signature_or_authorization_id,
    released_at: releasedAt
  };
}

function releaseLifecycleMetadataIsBounded(releasePackage) {
  if (hasOwn(releasePackage, 'preview_hash')
    && !/^sha256:[a-f0-9]{64}$/.test(releasePackage.preview_hash ?? '')) return false;
  if (hasOwn(releasePackage, 'release_id')
    && (typeof releasePackage.release_id !== 'string' || !releasePackage.release_id)) return false;
  if (hasOwn(releasePackage, 'release_state')
    && !['release_package_draft', 'authorized_not_released', 'released_to_patient'].includes(releasePackage.release_state)) return false;
  if (hasOwn(releasePackage, 'patient_visible')
    && typeof releasePackage.patient_visible !== 'boolean') return false;
  if (hasOwn(releasePackage, 'signature_or_authorization_id')
    && (typeof releasePackage.signature_or_authorization_id !== 'string' || !releasePackage.signature_or_authorization_id)) return false;
  if (hasOwn(releasePackage, 'released_at') && !parseableTimestamp(releasePackage.released_at)) return false;
  if (hasOwn(releasePackage, 'authorization_evidence')
    && !hasExactKeys(releasePackage.authorization_evidence, AUTHORIZATION_EVIDENCE_KEYS)) return false;
  if (hasOwn(releasePackage, 'release_receipt')
    && (!releasePackage.release_receipt || typeof releasePackage.release_receipt !== 'object' || Array.isArray(releasePackage.release_receipt))) return false;
  return releaseLifecycleTupleIsCoherent(releasePackage);
}

export function releasePreviewAliasesAreConsistent(caseBundle, releasePackage) {
  if (!releasePackage || typeof releasePackage !== 'object' || Array.isArray(releasePackage)) return false;
  if (!releaseLifecycleMetadataIsBounded(releasePackage)) return false;
  if (!RELEASE_LINEAGE_FIELDS.every((field) => typeof releasePackage[field] === 'string' && releasePackage[field])) return false;

  if (Object.prototype.hasOwnProperty.call(releasePackage, 'source_lineage')) {
    const nested = releasePackage.source_lineage;
    if (!nested || typeof nested !== 'object' || Array.isArray(nested)) return false;
    if (!RELEASE_LINEAGE_FIELDS.every((field) => (
      typeof nested[field] === 'string'
      && nested[field]
      && nested[field] === releasePackage[field]
    ))) return false;
  }

  if (caseBundle) {
    const patientId = coherentPhysicianCasePatientId(caseBundle);
    if (!patientId || releasePackage.patient_id !== patientId) return false;
    const current = currentArtifactLineage(caseBundle);
    if (!RELEASE_LINEAGE_FIELDS.every((field) => releasePackage[field] === current[field])) return false;
  }

  const hasFixtureBoundary = Object.prototype.hasOwnProperty.call(releasePackage, 'patient_safe_boundary');
  const hasClinicalBoundary = Object.prototype.hasOwnProperty.call(releasePackage, 'clinical_patient_boundary');
  if (!hasFixtureBoundary && !hasClinicalBoundary) return false;
  if (hasFixtureBoundary && !fixturePatientBoundaryIsSafe(releasePackage.patient_safe_boundary)) return false;
  if (hasClinicalBoundary && !clinicalPatientBoundaryIsSafe(releasePackage.clinical_patient_boundary)) return false;
  return true;
}

const RELEASE_PACKAGE_PROJECTION_ALIASES = Object.freeze([
  'workflow',
  'workflow_projection',
  'physician_workflow'
]);

function presentReleasePackageRepresentations(caseBundle) {
  if (!caseBundle || typeof caseBundle !== 'object' || Array.isArray(caseBundle)) return [];
  const representations = [];
  for (const field of ['release_preview', 'release_package']) {
    if (hasOwn(caseBundle, field) && caseBundle[field] != null) representations.push(caseBundle[field]);
  }
  for (const alias of RELEASE_PACKAGE_PROJECTION_ALIASES) {
    const projection = caseBundle[alias];
    if (!projection || typeof projection !== 'object' || Array.isArray(projection)) continue;
    if (hasOwn(projection, 'release_package') && projection.release_package != null) representations.push(projection.release_package);
  }
  return representations;
}

export function physicianReleasePackageFamily(caseBundle) {
  const representations = presentReleasePackageRepresentations(caseBundle);
  if (!representations.length) return { present: false, coherent: true, releasePackage: null };
  if (representations.some((value) => !value || typeof value !== 'object' || Array.isArray(value))) {
    return { present: true, coherent: false, releasePackage: null };
  }
  if (representations.some((value) => !releasePreviewAliasesAreConsistent(caseBundle, value))) {
    return { present: true, coherent: false, releasePackage: null };
  }
  const packageHashes = new Set(representations.map((value) => canonicalHash(value)));
  if (packageHashes.size !== 1) return { present: true, coherent: false, releasePackage: null };
  return { present: true, coherent: true, releasePackage: representations[0] };
}

export function releasePackagesShareImmutableFamily(left, right) {
  if (!releasePreviewAliasesAreConsistent(null, left)
    || !releasePreviewAliasesAreConsistent(null, right)) return false;
  return left.patient_id === right.patient_id
    && left.release_id === right.release_id
    && left.preview_hash === right.preview_hash
    && canonicalHash(canonicalReleasePreviewContent(left)) === canonicalHash(canonicalReleasePreviewContent(right));
}

const RELEASE_LIFECYCLE_RANK = Object.freeze({
  release_package_draft: 0,
  authorized_not_released: 1,
  released_to_patient: 2
});

export function releasePackageTransitionIsMonotonic(previousPackage, nextPackage) {
  if (!releasePackagesShareImmutableFamily(previousPackage, nextPackage)) return false;
  const previousRank = RELEASE_LIFECYCLE_RANK[previousPackage.release_state];
  const nextRank = RELEASE_LIFECYCLE_RANK[nextPackage.release_state];
  if (!Number.isInteger(previousRank) || !Number.isInteger(nextRank)) return false;
  if (nextRank === previousRank) return canonicalHash(previousPackage) === canonicalHash(nextPackage);
  if (nextRank !== previousRank + 1) return false;
  if (previousRank >= 1) {
    return previousPackage.signature_or_authorization_id === nextPackage.signature_or_authorization_id
      && canonicalHash(previousPackage.authorization_evidence) === canonicalHash(nextPackage.authorization_evidence);
  }
  return true;
}

export function currentReceiptBackedReleasePackageIsValid(caseBundle, releasePackage) {
  const patientId = coherentPhysicianCasePatientId(caseBundle);
  return Boolean(patientId)
    && releasePackage?.patient_id === patientId
    && releasePackage?.release_state === 'released_to_patient'
    && releasePackage?.patient_visible === true
    && releasePreviewAliasesAreConsistent(caseBundle, releasePackage);
}

export function derivedReleaseIdentity(releasePackage) {
  const patientId = releasePackage?.patient_id;
  const previewHash = canonicalReleasePreviewHash(releasePackage);
  if (typeof patientId !== 'string' || !patientId || !previewHash) return null;
  return `release:${encodeURIComponent(patientId)}:${previewHash.replace(/^sha256:/, '')}`;
}

export function currentArtifactLineage(caseBundle) {
  const packet = caseBundle?.patient_packet ?? {};
  const run = caseBundle?.engine_run ?? caseBundle?.analytical_run ?? {};
  const actionMap = caseBundle?.action_map_state ?? {};
  const plan = caseBundle?.clinical_plan ?? {};
  return {
    packet_id: packet.packet_id ?? null,
    packet_hash: packet.packet_hash ?? run.patient_packet_hash ?? null,
    source_engine_run_id: run.run_id ?? plan.source_engine_run_id ?? actionMap.source_engine_run_id ?? actionMap.run_id ?? null,
    source_action_map_state_id: actionMap.action_map_state_id ?? plan.source_action_map_state ?? null,
    source_plan_id: plan.plan_id ?? null
  };
}

export function artifactBindsCurrentLineage(caseBundle, artifact) {
  if (!artifact || typeof artifact !== 'object') return false;
  const lineage = currentArtifactLineage(caseBundle);
  const aliases = {
    packet_id: ['packet_id', 'source_packet_id'], packet_hash: ['packet_hash', 'source_packet_hash'],
    source_engine_run_id: ['source_engine_run_id', 'run_id', 'analytical_run_id'],
    source_action_map_state_id: ['source_action_map_state_id', 'source_action_map_id', 'action_map_state_id'],
    source_plan_id: ['source_plan_id', 'plan_id']
  };
  return Object.entries(aliases).every(([key, fields]) => {
    const expected = lineage[key];
    if (!expected) return false;
    return fields.map((field) => artifact[field]).find(Boolean) === expected;
  });
}

/**
 * @param {*} value
 * @param {*} units
 * @param {*} state
 * @param {{ modelNote?: string|null }} [context] optional clinical note for richer blocked labels
 */
export function displayValue(value, units, state, context = {}) {
  const normalized = String(state ?? '').toLowerCase().replaceAll('-', '_').replaceAll(' ', '_');
  if (normalized === 'pending') return 'Pending';
  if (normalized === 'not_measured') return 'Not measured';
  if (normalized === 'insufficient_input' || normalized === 'insufficient_inputs') return 'Insufficient input';
  // KFRE and other blocked calculators emit not_applicable* states — never append units.
  if (normalized.includes('not_applicable') || normalized === 'na_outside_validated_population') {
    return notApplicableLabel(value, context.modelNote ?? context.note);
  }
  if (normalized === 'blocked') return 'Blocked';
  if (typeof value === 'string' && /not applicable/i.test(value)) {
    return notApplicableLabel(value, context.modelNote ?? context.note);
  }
  // Null value with note/state that still signals KFRE outside validated population.
  if ((value === null || value === undefined || value === '') && context.modelNote && /not applicable|outside validated|egfr\s*<\s*60/i.test(String(context.modelNote))) {
    return notApplicableLabel(value, context.modelNote);
  }
  if (value === null || value === undefined || value === '') return 'Not recorded';
  const formattedValue = formatClinicalNumber(value, units);
  if (formattedValue === 'Missing') return 'Not recorded';
  // Protocol states / categorical values should not append unit ranges (e.g. "0-10 score").
  if (typeof value === 'string' && /[a-z_]/i.test(value) && !/^[-+]?\d/.test(value.trim())) {
    return String(value).replaceAll('_', ' ');
  }
  if (units == null || units === '') return String(formattedValue);
  const unitText = unitSign(units);
  // Range-like units belong on a secondary line, not glued to the primary value.
  if (/^\s*\d+\s*[-–to]+\s*\d+/i.test(unitText) || /\b0\s*[-–]\s*10\b/i.test(unitText)) {
    return String(formattedValue);
  }
  if (unitText === '%' || unitText === '％') return `${formattedValue}%`;
  return `${formattedValue} ${unitText}`;
}

/** Honest blocked-calculator label; qualify with eGFR when the model note says so. */
function notApplicableLabel(value, modelNote) {
  if (typeof value === 'string' && /egfr/i.test(value) && /not applicable/i.test(value)) {
    return value.replace(/\s+/g, ' ').trim();
  }
  const note = String(modelNote ?? '');
  if (/egfr\s*<\s*60|egfr\s*≥\s*60|egfr\s*>=\s*60|stages?\s*g3a/i.test(note)) {
    return 'Not applicable (eGFR ≥ 60)';
  }
  return 'Not applicable';
}

/** Prefer the first non-empty array. Empty arrays must not block analytical_run fallbacks. */
function firstNonEmptyArray(...candidates) {
  for (const candidate of candidates) {
    if (Array.isArray(candidate) && candidate.length > 0) return candidate;
  }
  for (const candidate of candidates) {
    if (Array.isArray(candidate)) return candidate;
  }
  return [];
}

function riskRecord(value) {
  const row = value ?? {};
  const state = row.state ?? row.calculation_state ?? null;
  const label = row.label ?? row.name ?? row.id ?? null;
  let modelNote = row.model_note ?? row.route_note ?? null;
  // Surface model family from the label when the note is generic (e.g. PREVENT staging note).
  if (label && modelNote && !String(modelNote).toLowerCase().includes(String(label).split(/[\s/]+/)[0].toLowerCase())) {
    const family = String(label).match(/PREVENT|FINDRISC|KFRE|CAIDE|cancer/i)?.[0];
    if (family && !String(modelNote).toLowerCase().includes(family.toLowerCase())) {
      modelNote = `${family}: ${modelNote}`;
    }
  }
  return {
    ...row,
    label,
    state,
    model_note: modelNote,
    model_version: row.model_version ?? null,
  };
}

function analysisStatusModelVersions(caseBundle, analyticalRun, risk, vitality) {
  const fromStatus = caseBundle?.analysis_status?.model_versions;
  const fromRun = analyticalRun?.model_versions;
  const riskMap = { ...(fromRun?.risk ?? {}), ...(fromStatus?.risk ?? {}) };
  const vitalityMap = { ...(fromRun?.vitality ?? {}), ...(fromStatus?.vitality ?? {}) };
  for (const row of risk) {
    if (row?.id && row?.model_version && !riskMap[row.id]) riskMap[row.id] = row.model_version;
  }
  for (const row of vitality) {
    if (row?.id && row?.model_version && !vitalityMap[row.id]) vitalityMap[row.id] = row.model_version;
  }
  return { risk: riskMap, vitality: vitalityMap };
}

function identity(caseBundle) {
  const packet = caseBundle?.patient_packet ?? {};
  const demographics = packet.demographics ?? {};
  const projection = caseBundle?.patient ?? {};
  const actionPatient = caseBundle?.action_map_state?.patient ?? {};
  return {
    id: packet.patient_id ?? projection.patient_id ?? caseBundle?.patient_id ?? null,
    name: packet.display_name ?? packet.name ?? projection.display_name ?? projection.name ?? actionPatient.display_name ?? 'Patient identity missing',
    code: packet.code ?? projection.code ?? actionPatient.code ?? packet.external_id ?? (String(packet.patient_id ?? '').startsWith('e2e_') ? 'Synthetic staging' : null),
    age: packet.age?.value ?? packet.age ?? demographics.age ?? actionPatient.age ?? null,
    sex: packet.sex ?? demographics.sex_at_birth ?? actionPatient.sex ?? null,
    phenotype: packet.phenotype ?? actionPatient.phenotype ?? null,
    snapshotDate: packet.snapshot_date ?? projection.updated_at ?? null
  };
}

function patientContext(caseBundle) {
  const packet = caseBundle?.patient_packet ?? {};
  const clinicalContext = packet.clinical_context ?? {};
  const sections = packet.structured_intake?.sections ?? {};
  const symptomatology = sections.symptomatology?.data ?? clinicalContext.symptomatology ?? {};
  const symptomNarrative = symptomatology.transcript ?? symptomatology.member_narrative;
  // A copy: the narrative is added for this reading only, and the packet is left as it came.
  const symptoms = [...array(packet.symptoms)];
  if (typeof symptomNarrative === 'string' && symptomNarrative.trim()) symptoms.push(symptomNarrative.trim());
  const genetics = packet.genetics ?? {};
  const geneticFindings = array(genetics.findings).map((finding) => ({
    ...finding,
    source: finding.source ?? genetics.panel ?? 'Patient record'
  }));
  if (genetics.apoe_genotype) {
    geneticFindings.unshift({ gene: 'APOE', genotype: genetics.apoe_genotype, classification: 'reported genotype', source: genetics.panel ?? 'Patient record' });
  }
  const medicationTherapySignals = [
    ['statin', 'Statin therapy'],
    ['blood_pressure_medication', 'Blood pressure medication'],
    ['corticosteroids', 'Systemic corticosteroid therapy'],
    ['atypical_antipsychotics', 'Atypical antipsychotic therapy'],
  ].flatMap(([key, label]) => {
    const value = factValue(packet.facts, key);
    return typeof value === 'boolean' ? [{ key, label, active: value, source: `patient_packet.facts.${key}` }] : [];
  });
  // Where the record holds the intake, the patient's own answers are the history: what was
  // listed, and whether the question was answered at all. A kind of medicine the models were
  // given is not listed beside them, since the same answer is where it came from.
  const intake = intakeBackground(packet);
  const listed = (key, read) => (intakeAnswer(intake, key)?.items ?? []).map((item) => ({ ...read(item), source: intake.source }));
  if (intake) {
    return {
      intake,
      familyHistory: listed('family', (item) => (typeof item === 'string' ? { condition: item } : item)),
      familyHistoryRecorded: Boolean(intakeAnswer(intake, 'family')),
      medications: listed('medicines', (item) => (typeof item === 'string' ? { name: item } : { ...item, name: item.name ?? item.label })),
      medicationHistoryRecorded: Boolean(intakeAnswer(intake, 'medicines')),
      medicationTherapySignals: [],
      allergies: listed('allergies', (item) => (typeof item === 'string' ? { allergen: item } : item)),
      allergyHistoryRecorded: Boolean(intakeAnswer(intake, 'allergies')),
      contraindications: array(clinicalContext.contraindications ?? packet.contraindications),
      symptoms: [...new Set(symptoms)],
      symptomatology,
      person: intakePerson(packet),
      genetics: geneticFindings,
      clinicalContext
    };
  }
  return {
    intake: null,
    familyHistory: array(packet.family_history ?? clinicalContext.family_history),
    familyHistoryRecorded: hasOwn(packet, 'family_history') || hasOwn(clinicalContext, 'family_history'),
    medications: array(clinicalContext.medications ?? packet.medications),
    // Without an intake, an empty list says nobody asked, not that none were reported: only a
    // listed medicine records the history. An intake's answer of none is read above.
    medicationHistoryRecorded: array(clinicalContext.medications ?? packet.medications).length > 0,
    medicationTherapySignals,
    allergies: array(clinicalContext.allergies ?? packet.allergies),
    allergyHistoryRecorded: hasOwn(clinicalContext, 'allergies') || hasOwn(packet, 'allergies'),
    contraindications: array(clinicalContext.contraindications ?? packet.contraindications),
    symptoms: [...new Set(symptoms)],
    symptomatology,
    person: intakePerson(packet),
    genetics: geneticFindings,
    clinicalContext
  };
}

function normalizeMeasurement(row, key, lane) {
  const value = row && typeof row === 'object' && !Array.isArray(row) ? row : { value: row };
  const resolvedKey = value.key ?? value.id ?? value.code ?? key;
  const providedLabel = value.label ?? value.name;
  const looksRaw = !providedLabel || providedLabel === resolvedKey || String(providedLabel).includes('_');
  // Backend packets often use status; UI honesty paths read state.
  const state = value.state ?? value.status ?? value.calculation_state ?? null;
  return {
    ...value,
    key: resolvedKey,
    label: looksRaw ? humanLabel(resolvedKey, providedLabel) : providedLabel,
    value: value.value,
    units: value.units ?? value.unit ?? null,
    provenance: value.provenance ?? value.source ?? null,
    state,
    lane
  };
}

function flattenMeasurementLanes(value) {
  if (Array.isArray(value)) return value.map((row, index) => normalizeMeasurement(row, row?.key ?? String(index), row?.lane ?? 'legacy'));
  if (!value || typeof value !== 'object') return [];
  const rows = [];
  const visit = (node, lane, path = []) => {
    if (Array.isArray(node)) {
      node.forEach((entry, index) => visit(entry, lane, [...path, String(index)]));
      return;
    }
    if (!node || typeof node !== 'object') {
      rows.push(normalizeMeasurement(node, path.at(-1), lane));
      return;
    }
    const isMeasurement = 'value' in node || 'key' in node || 'id' in node || 'code' in node;
    if (isMeasurement) {
      rows.push(normalizeMeasurement(node, path.at(-1), lane));
      return;
    }
    for (const [key, child] of Object.entries(node)) {
      if (['sync', 'series', 'history', 'daily', 'summary'].includes(key)) continue;
      visit(child, lane ?? key, [...path, key]);
    }
  };
  for (const [lane, laneValue] of Object.entries(value)) {
    // History/trend containers are not scalar clinical measurements.
    if (lane === 'sync' || lane === 'series' || lane === 'history' || lane === 'daily' || lane === 'summary') continue;
    visit(laneValue, lane, []);
  }
  return rows;
}

/** Canonical resting-HR family keys for cross-lane dedupe. */
const RESTING_HR_KEYS = new Set([
  'resting_hr',
  'resting_heart_rate',
  'rhr',
  'daytime_resting_hr',
  'overnight_resting_hr',
  'overnight_resting_heart_rate',
]);

function restingHrFamilyKey(key) {
  const normalized = String(key ?? '').trim().toLowerCase();
  if (!RESTING_HR_KEYS.has(normalized)) return null;
  // Collapse aliases to one presentation key so vitals+wearables don't double-render.
  if (normalized === 'overnight_resting_hr' || normalized === 'overnight_resting_heart_rate') {
    return 'overnight_resting_hr';
  }
  if (normalized === 'daytime_resting_hr') return 'daytime_resting_hr';
  return 'resting_hr';
}

/**
 * Prefer wearables.resting_hr over vitals.resting_hr when both lanes emit the same metric.
 * Drop the vitals duplicate when values/sources match, or always prefer wearables for the family key.
 */
function dedupeRestingHrAcrossLanes(rows) {
  const wearablesByFamily = new Map();
  for (const row of rows) {
    if (row.lane !== 'wearables') continue;
    const family = restingHrFamilyKey(row.key);
    if (family) wearablesByFamily.set(family, row);
  }
  if (!wearablesByFamily.size) return rows;

  return rows.filter((row) => {
    if (row.lane === 'wearables') return true;
    const family = restingHrFamilyKey(row.key);
    if (!family) return true;
    const wearable = wearablesByFamily.get(family);
    if (!wearable) return true;
    // Prefer wearables: drop vitals (or other lane) resting_hr when wearables already has it.
    // Explicit path for identical value/source still drops; different values also drop to avoid dual rows.
    return false;
  });
}

function measurements(caseBundle) {
  const packet = caseBundle?.patient_packet ?? {};
  const diagnosticResults = array(caseBundle?.diagnostic_results);
  const observations = diagnosticResults.flatMap((result) => array(result?.observations).map((observation) => ({
    key: observation.code,
    label: observation.name ?? observation.code,
    value: observation.value,
    units: observation.unit,
    provenance: observation.provenance?.source ?? result.vendor,
    state: observation.state,
    observed_at: observation.collected_at ?? observation.observed_at ?? result.received_at ?? null,
    date_basis: observation.collected_at ? 'collected' : 'received'
  })));
  const observationDateByKey = new Map(observations
    .filter((row) => row.key && row.observed_at)
    .map((row) => [String(row.key).toLowerCase(), row.observed_at]));
  const latestLabDate = diagnosticResults
    .flatMap((result) => [
      ...array(result?.observations).map((observation) => observation.collected_at ?? observation.observed_at).filter(Boolean),
      result?.received_at
    ])
    .filter(Boolean)
    .sort()
    .at(-1) ?? null;
  const direct = flattenMeasurementLanes(packet.measurements).map((row) => {
    const emittedDate = row.observed_at ?? row.collected_at ?? row.measured_at ?? row.recorded_at;
    const diagnosticDate = observationDateByKey.get(String(row.key ?? '').toLowerCase());
    const fallbackDate = row.lane === 'labs'
      ? latestLabDate
      : row.lane === 'vitals'
        ? packet.snapshot_date
        : null;
    return {
      ...row,
      observed_at: emittedDate ?? diagnosticDate ?? fallbackDate,
      date_basis: emittedDate
        ? (row.date_basis ?? 'observed')
        : diagnosticDate
          ? 'collected'
          : fallbackDate
            ? (row.lane === 'labs' ? 'panel' : 'recorded')
            : null
    };
  });
  const directKeys = new Set(direct.map((row) => row.key ?? row.label));
  const seen = new Set();
  const rows = [...direct, ...observations.filter((row) => !directKeys.has(row.key ?? row.label))].filter((row) => {
    const key = `${row.lane ?? 'diagnostic'}:${row.key ?? row.label}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return attachWearableTrends(dedupeRestingHrAcrossLanes(rows), packet);
}

const TREND_KEY_ALIASES = {
  resting_hr: ['resting_hr', 'resting_heart_rate', 'rhr'],
  hrv_rmssd: ['hrv_rmssd', 'hrv', 'rmssd'],
  hrv_sdnn: ['hrv_sdnn'],
  sleep_duration: ['sleep_duration', 'sleep_hours'],
  steps: ['steps', 'daily_steps', 'step_count'],
  active_minutes: ['active_minutes', 'activity_minutes'],
  vo2max: ['vo2max', 'vo2_max']
};

function summaryMetricForKey(key) {
  const normalized = String(key ?? '').trim().toLowerCase();
  for (const [metric, aliases] of Object.entries(TREND_KEY_ALIASES)) {
    if (aliases.includes(normalized) || metric === normalized) return metric;
  }
  return null;
}

function attachWearableTrends(rows, packet) {
  const wearables = packet?.measurements?.wearables ?? {};
  const summary = buildWearableSummaryFromPacket(wearables, packet?.snapshot_date);
  const wearableObservedAt = summary?.as_of ?? packet?.snapshot_date ?? null;
  if (!summary?.windows) {
    return rows.map((row) => {
      if (row.lane !== 'wearables') return row;
      return {
        ...row,
        observed_at: row.observed_at ?? wearableObservedAt,
        date_basis: row.date_basis ?? 'observed',
        trend_state: 'snapshot_only',
        trend_line: 'Single snapshot. No multi-day series yet.',
        sparkline: null
      };
    });
  }

  return rows.map((row) => {
    const metric = summaryMetricForKey(row.key);
    if (metric === 'vo2max') {
      return {
        ...row,
        observed_at: row.observed_at ?? wearableObservedAt,
        date_basis: row.date_basis ?? 'observed',
        trend_state: 'snapshot_only',
        trend_line: 'Latest sample only. Prior sample comparison was not emitted.',
        sparkline: null
      };
    }
    if (!metric || !summary.windows[metric]) {
      if (row.lane === 'wearables') {
        return {
          ...row,
          observed_at: row.observed_at ?? wearableObservedAt,
          date_basis: row.date_basis ?? 'observed',
          trend_state: 'snapshot_only',
          trend_line: 'Single snapshot. No multi-day series yet.',
          sparkline: null
        };
      }
      return row;
    }
    const window = summary.windows[metric]['7d'] || summary.windows[metric]['30d'];
    const formatted = formatTrendLine(window, row.units || '');
    const tail = window?.series_tail || [];
    return {
      ...row,
      observed_at: window?.as_of_date ?? row.observed_at ?? wearableObservedAt,
      date_basis: 'window_end',
      trend_state: formatted.state,
      trend_line: formatted.text,
      sparkline: tail.map((p) => p.value),
      window_summary: window,
      wearable_summary_as_of: summary.as_of
    };
  });
}

/**
 * Synthetic design-preview histories live beside the patient packet, never inside it, and no model reads them.
 * Only a case that explicitly carries `wearable_preview_history` gets one; backend cases never do.
 */
function attachWearablePreview(rows, preview) {
  if (preview?.synthetic !== true) return rows;
  return rows.map((row) => {
    if (row.key === 'blood_pressure' && Array.isArray(preview.home_blood_pressure?.points)) return { ...row, preview_history: preview.home_blood_pressure };
    if (row.lane !== 'wearables') return row;
    const metric = summaryMetricForKey(row.key);
    if (['hrv_rmssd', 'hrv_sdnn'].includes(metric) && preview.hrv_year?.[metric]) return { ...row, preview_history: { year: preview.hrv_year } };
    const points = preview.series?.[metric] ?? preview.series?.[row.key];
    const definition = preview.definitions?.[metric] ?? preview.definitions?.[row.key];
    return Array.isArray(points) && points.length > 1 ? { ...row, preview_history: { points, ...(definition ? { definition } : {}) } } : row;
  });
}

// Fixture-only display observations. The original measurements remain available to model consumers.
function wearablePreviewObservations(rows, preview) {
  if (preview?.synthetic !== true) return rows;
  const selectedHrv = preview.hrv_year?.[preview.definitions?.hrv];
  const last = selectedHrv?.points?.findLast(point => Number.isFinite(point.value));
  let displayed = rows;
  if (last && ['hrv_rmssd', 'hrv_sdnn'].includes(selectedHrv.key)) {
    // This preview series has its own measurement, baseline and provenance.
    const window = computeWindow(selectedHrv.points.filter(point => point.eligible !== false), selectedHrv.key, '7d', last.local_date);
    const trend = formatTrendLine(window, selectedHrv.unit);
    displayed = rows.filter(row => row.lane !== 'wearables' || !['hrv_rmssd', 'hrv_sdnn'].includes(summaryMetricForKey(row.key)));
    displayed.push({ key: selectedHrv.key, label: selectedHrv.label, lane: 'wearables',
      value: last.value, units: selectedHrv.unit, provenance: selectedHrv.source,
      preview_history: { year: { [selectedHrv.key]: selectedHrv } },
      observed_at: last.local_date, date_basis: 'observed', window_summary: window,
      trend_state: trend.state, trend_line: trend.text, sparkline: (window?.series_tail ?? []).map(point => point.value) });
  }
  const points = preview.series?.respiratory_rate;
  const reading = points?.length === 1 ? points[0] : null;
  if (!reading || !Number.isFinite(reading.value) || !reading.local_date || !reading.source) return displayed;
  return displayed.map(row => row.lane === 'wearables' && row.key === 'respiratory_rate'
    ? { ...row, value: reading.value, units: reading.unit, observed_at: reading.local_date,
        date_basis: 'observed', provenance: reading.source, measurement_setting: reading.setting }
    : row);
}

function vitalityRecord(value) {
  const row = value ?? {};
  if (row.output_kind !== 'protocol_state_not_score') return row;
  const state = row.calculation_state ?? row.model_status ?? 'insufficient_data';
  return {
    ...row,
    label: row.label ?? 'Vitality improvement method',
    value: state,
    units: null,
    state: row.model_status ?? state,
    model_note: row.model_note ?? (row.score === null
      ? 'Protocol state only. No aggregate vitality score was calculated.'
      : 'Invalid vitality artifact: protocol outputs cannot contain a score.')
  };
}

const TRUST_CRITICAL_RELEASE_FIELDS = [
  ['required_item_dispositions_complete', 'required-item dispositions'],
  ['provenance_complete', 'provenance'],
  ['patient_safe_boundary_emitted', 'patient-safe boundary'],
  ['lineage_complete', 'lineage']
];

function normalizeWorkflow(caseBundle, currentReleasePreview, auditEvents = []) {
  // `workflow` is the deployed patient-api field. The aliases keep older contract
  // fixtures readable without allowing review history to become lifecycle truth.
  const projection = caseBundle.workflow ?? caseBundle.workflow_projection ?? caseBundle.physician_workflow ?? null;
  const releasePackage = currentReleasePreview;
  const nestedRelease = projection?.release ?? {};
  const packageIsCoherentAndCurrent = releasePreviewAliasesAreConsistent(caseBundle, releasePackage);
  const explicitReleased = currentReceiptBackedReleasePackageIsValid(caseBundle, releasePackage);
  const patientVisible = explicitReleased;
  const trustedReleaseState = packageIsCoherentAndCurrent ? releasePackage.release_state : 'release_state_missing';
  const lineageKeys = ['packet_id', 'packet_hash', 'source_engine_run_id', 'source_action_map_state_id', 'source_plan_id'];
  const boundary = releasePackage?.patient_safe_boundary ?? releasePackage?.clinical_patient_boundary ?? null;
  const boundaryComplete = Boolean(
    (boundary?.projection === 'patient_safe_only' && boundary?.raw_internal_artifacts === false)
    || (boundary?.patient_safe === true
      && array(boundary.visible_content).includes('doctor_message')
      && array(boundary.visible_content).includes('visible_actions'))
  );
  const release = {
    ...nestedRelease,
    preview_ready: packageIsCoherentAndCurrent,
    authorization_ready: packageIsCoherentAndCurrent && ['authorized_not_released', 'released_to_patient'].includes(releasePackage.release_state),
    patient_visible: patientVisible,
    released_at: explicitReleased ? releasePackage.released_at : null,
    required_item_dispositions_complete: nestedRelease.required_item_dispositions_complete
      ?? (array(releasePackage?.required_item_dispositions).length > 0),
    provenance_complete: nestedRelease.provenance_complete
      ?? Boolean(releasePackage?.provenance && typeof releasePackage.provenance === 'object'),
    patient_safe_boundary_emitted: nestedRelease.patient_safe_boundary_emitted ?? boundaryComplete,
    lineage_complete: nestedRelease.lineage_complete
      ?? lineageKeys.every((key) => Boolean(releasePackage?.[key] ?? releasePackage?.source_lineage?.[key]))
  };
  const trustBlockers = TRUST_CRITICAL_RELEASE_FIELDS
    .filter(([field]) => release[field] !== true)
    .map(([, label]) => label);
  const lifecycleState = projection?.lifecycle_state ?? projection?.state ?? 'workflow_projection_missing';
  const operationalCopy = explicitReleased
    ? { whyNow: 'The patient-facing plan has been released and requires handoff verification.', next: { label: 'Verify patient receipt', detail: 'Confirm patient visibility and review the immutable audit trail.' } }
    : trustedReleaseState === 'authorized_not_released'
      ? { whyNow: 'The exact preview is authorized but has not been released to the patient.', next: { label: 'Release to patient', detail: 'Complete the final backend release after confirming authorization.' } }
      : release.preview_ready
        ? { whyNow: 'The server-generated patient-facing preview is ready for physician attestation.', next: { label: 'Review and attest to the exact preview', detail: 'Confirm dispositions, provenance, boundary, and lineage before authorization.' } }
        : projection?.review_started
          ? { whyNow: 'Physician review is in progress and release evidence is not yet complete.', next: { label: 'Resolve obligations and generate preview', detail: 'Address required items before requesting the exact release preview.' } }
          : { whyNow: 'Canonical analysis is ready for physician review.', next: { label: 'Start physician review', detail: 'Review patient inputs, risk, vitality, and required plan items.' } };
  const packet = caseBundle.patient_packet ?? {};
  const missing = array(packet.missing_data);
  const snapshot = packet.snapshot_date ?? packet.collected_at ?? packet.updated_at ?? null;
  const source = packet.provenance?.source ?? packet.provenance?.kind ?? packet.source ?? 'Backend patient packet';
  const required = array(caseBundle.clinical_plan?.required_items);
  const priority = required[0] ?? null;
  const auditErrors = [];
  auditEvents.forEach((event, index) => {
    const actor = event?.actor_id ?? event?.actor?.actor_id;
    const from = event?.from_state ?? event?.state_before;
    const to = event?.to_state ?? event?.state_after;
    if (!(event?.timestamp ?? event?.timestamp_utc ?? event?.created_at)) auditErrors.push(`Event ${index + 1} timestamp missing`);
    if (!actor) auditErrors.push(`Event ${index + 1} actor missing`);
    if (!from || !to || from === 'unknown' || to === 'unknown' || from === to) auditErrors.push(`Event ${index + 1} transition invalid`);
  });
  return {
    schemaVersion: projection?.schema_version ?? null,
    emitted: Boolean(projection),
    lifecycleState,
    releaseState: trustedReleaseState,
    patientVisibility: patientVisible ? 'visible' : 'hidden',
    whyNow: projection?.why_now ?? operationalCopy.whyNow,
    highestPriorityIssue: projection?.highest_priority_issue ?? (priority ? {
      label: priority.title ?? priority.label ?? priority.id,
      implication: priority.reason ?? priority.why_it_matters ?? 'Required plan obligation'
    } : null),
    blockers: array(projection?.blockers).length ? array(projection.blockers) : array(caseBundle.readiness?.blockers),
    nextAction: projection?.next_action ?? operationalCopy.next,
    inputSummary: projection?.input_summary ?? {
      completeness: missing.length ? `${missing.length} reported missing input${missing.length === 1 ? '' : 's'}` : 'No missing packet inputs reported',
      recency: snapshot ? `Snapshot ${snapshot}` : 'Snapshot date not emitted',
      provenance: typeof source === 'string' ? source : 'Backend patient packet',
      missingness: missing.length ? missing.map((item) => item.label ?? item.id ?? String(item)).join(' · ') : 'None reported'
    },
    riskSummary: projection?.risk_summary ?? null,
    vitalitySummary: projection?.vitality_summary ?? null,
    release: { ...release, authorizationBlocked: !explicitReleased && trustBlockers.length > 0, trustBlockers, package: releasePackage },
    auditIntegrity: projection?.audit_integrity ?? { status: auditErrors.length ? 'error' : 'pass', errors: auditErrors },
    released: explicitReleased
  };
}

export function adaptPhysicianCase(caseBundle) {
  if (!caseBundle || typeof caseBundle !== 'object') throw new Error('Physician case bundle is missing.');
  if (caseBundle.schema_version !== 'physician_case.v1') {
    throw new Error(`Physician case must use physician_case.v1; received ${caseBundle.schema_version ?? 'missing schema_version'}.`);
  }
  const actionMap = caseBundle.action_map_state ?? {};
  const analyticalRun = caseBundle.analytical_run ?? {};
  const clinicalPlan = caseBundle.clinical_plan ?? {};
  // Prefer non-empty sources: empty [] from a partial action_map must not hide analytical_run outputs.
  const risk = firstNonEmptyArray(
    actionMap.risk_outputs,
    analyticalRun.risk_outputs,
    actionMap.model_outputs?.risk_domains,
    caseBundle.risk_outputs,
  ).map((row) => {
    const record = riskRecord(row);
    const canon = resolveRiskSource(record.id);
    return {
      ...record,
      canonical: canon ? {
        id: canon.id,
        label: canon.label,
        repoPath: canon.repoPath,
        href: pagesUrl(canon),
        role: canon.role
      } : null
    };
  });
  const vitality = firstNonEmptyArray(
    actionMap.vitality_outputs,
    analyticalRun.vitality_outputs,
    actionMap.model_outputs?.vitality?.outcomes,
    caseBundle.vitality_outputs,
  ).map((row) => {
    const record = vitalityRecord(row);
    return {
      ...record,
      canonical: {
        id: 'vitality',
        label: 'Vitality improvement method v1.5',
        repoPath: record.source || 'docs/specs/Risk & Vitality/Vitality/vitality.md',
        href: pagesUrl({ pagesPath: 'engine/system-design/diagrams/aleron-vitality-physician-outcomes.html' }),
        role: 'Within-person protocol; no composite score'
      }
    };
  });
  const modelVersions = analysisStatusModelVersions(caseBundle, analyticalRun, risk, vitality);
  const audit = array(caseBundle.audit_log);
  const releaseFamily = physicianReleasePackageFamily(caseBundle);
  const currentReleasePreview = releaseFamily.coherent ? releaseFamily.releasePackage : null;
  const normalizedWorkflow = normalizeWorkflow(caseBundle, currentReleasePreview, audit);
  const analysisStatus = caseBundle.analysis_status ?? {};
  const analysisState = typeof analysisStatus.status === 'string' && analysisStatus.status ? analysisStatus.status : 'missing';
  const analysisCompleted = analysisState === 'completed';
  const readiness = caseBundle.readiness;
  const readyForReview = analysisCompleted && readiness?.ready_for_review === true;
  const readyForRelease = analysisCompleted && readiness?.ready_for_release === true;
  const readinessBlockers = array(readiness?.blockers);
  const blockerCodes = readiness
    ? (readinessBlockers.length
      ? readinessBlockers
      : !analysisCompleted
        ? [`analysis_${analysisState}`]
        : readyForReview
          ? []
          : ['readiness_not_ready'])
    : ['readiness_missing'];
  const patientMeasurements = attachWearablePreview(measurements(caseBundle), caseBundle?.wearable_preview_history);
  const groupedPatientMeasurements = presentationGroups(wearablePreviewObservations(patientMeasurements, caseBundle?.wearable_preview_history));
  const context = patientContext(caseBundle);
  const upstreamActionLibrary = actionMap.action_selection_trace?.action_library
    ?? actionMap.action_library
    ?? actionMap.library
    ?? { library_id: actionMap.action_library_id, version: actionMap.action_library_version, hash: actionMap.action_library_hash };
  const gradeCandidates = firstNonEmptyArray(
    actionMap.action_selection_trace?.candidates,
    actionMap.candidates,
    actionMap.action_candidates,
    actionMap.candidate_trace,
    actionMap.selection_trace?.candidates,
    clinicalPlan.candidates,
  ).map((item) => projectGradeTherapeuticItem(item));
  return {
    schemaVersion: 'physician_case.v1',
    sourceSchemaVersion: caseBundle.schema_version ?? null,
    patient: identity(caseBundle),
    analysis: {
      status: analysisState,
      analyticalRunId: analysisStatus.analytical_run_id ?? null,
      modelVersions: modelVersions,
      warnings: array(analysisStatus.warnings),
      errors: array(analysisStatus.errors),
      readyForReview,
      readyForRelease,
      blockerCodes
    },
    patientData: {
      summary: normalizedWorkflow.inputSummary,
      measurements: patientMeasurements,
      groups: groupedPatientMeasurements.groups,
      uncategorized: groupedPatientMeasurements.uncategorized,
      wearableSummary: buildWearableSummaryFromPacket(
        caseBundle?.patient_packet?.measurements?.wearables,
        caseBundle?.patient_packet?.snapshot_date
      ),
      instrumentNote: 'Device instruments corroborate recovery and sleep. They are not a vitality score.',
      intake: context.intake,
      familyHistory: context.familyHistory,
      familyHistoryRecorded: context.familyHistoryRecorded,
      medications: context.medications,
      medicationHistoryRecorded: context.medicationHistoryRecorded,
      medicationTherapySignals: context.medicationTherapySignals,
      allergies: context.allergies,
      allergyHistoryRecorded: context.allergyHistoryRecorded,
      contraindications: context.contraindications,
      symptoms: context.symptoms,
      symptomatology: context.symptomatology,
      person: context.person ?? null,
      genetics: context.genetics,
      clinicalContext: context.clinicalContext,
      orders: array(caseBundle.diagnostic_orders ?? caseBundle.patient_packet?.orders),
      missing: array(caseBundle.patient_packet?.missing_data)
    },
    risk,
    vitality,
    actionMap: {
      items: normalizeActionSpace({ action_map_state: actionMap }),
      riskArrCoordinates: array(actionMap.risk_arr_coordinates),
      required: array(actionMap.required_items),
      excluded: array(actionMap.excluded_items),
      warnings: array(actionMap.warnings),
      candidates: gradeCandidates,
      library: {
        library_id: GRADE_ACTION_LIBRARY.libraryId,
        display_name: GRADE_ACTION_LIBRARY.displayName,
        version: GRADE_ACTION_LIBRARY.sourceId,
        hash: `sha256:${GRADE_ACTION_LIBRARY.sourceSha256}`,
        authority_role: GRADE_ACTION_LIBRARY.authorityRole,
      },
      upstreamLibrary: upstreamActionLibrary,
    },
    journal: audit,
    ai: {
      readOnly: true,
      status: 'Case-grounded read-only evidence. New AI actions are unavailable for this release gate.',
      candidates: array(actionMap.ai_candidates ?? actionMap.ai_candidate_funnel)
    },
    workflow: {
      ...normalizedWorkflow,
      releasePackage: normalizedWorkflow.release.package,
      canvasHandoff: caseBundle.canvas_handoff ?? null,
      runAudit: caseBundle.run_audit ?? null,
      monitoringAlerts: array(caseBundle.monitoring_alerts)
    },
    // Currency of truth: live case + governing canonical documents.
    truth: buildCurrencyOfTruth(caseBundle, modelVersions),
    raw: caseBundle
  };
}
