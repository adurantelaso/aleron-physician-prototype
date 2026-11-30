// The one screening schedule (Jason, Nov 20). Patient Data's Screening and the chart's Plan
// (its Screening due) read it, so the two always say the same thing.
//
// A screen is defined once here: what it is, how often it comes round, why (its USPSTF grade,
// for the patient's age where the grade changes with age), the source the Plan names, the
// diagnosis its orders are placed under, and its steps: what carries it out and the order each
// step opens, or none. A test that follows a problem the patient already has is `monitoring`:
// Patient Data lists it; it is not screening, so the Plan's Screening due does not.
//
// Which screens a patient is due is kept on file by patient code: the governed schedule is not
// built yet, and each list follows the patient's profile (fixtures/PATIENT_PROFILES.md and the
// stage F brief). When a screen was last done is never written here: it is read from the record
// (a result the chart holds, or an order placed for one of its steps that has come back), so
// the schedule never says anything the rest of the chart does not.
import { orderFulfilment } from './ordering.js?v=amd-1';

const by = (kind, pattern, also = () => true) => (order) => order?.kind === kind && pattern.test(String(order.what ?? '')) && also(order);

export const SCREENINGS = Object.freeze({
  colorectal: {
    name: 'Colorectal cancer screening',
    cadence: 'FIT every year or colonoscopy every 10 years',
    years: 10,
    basis: (age) => (Number(age) < 50 ? 'USPSTF B' : 'USPSTF A'),
    source: 'USPSTF 2021',
    diagnosis: 'Z12.11',
    steps: [
      { id: 'fit', text: 'FIT every year', years: 1, order: { kind: 'Lab', item: 'Fecal immunochemical test (FIT)' }, placed: by('Lab', /fecal immunochemical|\bFIT\b/i) },
      { id: 'colonoscopy', text: 'Colonoscopy every 10 years', years: 10, order: { kind: 'Referral', item: 'Gastroenterology', message: 'Screening colonoscopy.' }, placed: by('Referral', /^Gastroenterology/i, (order) => /colonoscopy/i.test(String(order.message ?? ''))) }
    ]
  },
  lipid: { name: 'Lipid panel', cadence: 'Annual', years: 1, basis: 'Risk management', monitoring: true },
  hba1c: { name: 'HbA1c', cadence: 'Annual', years: 1, basis: 'Prediabetes phenotype', monitoring: true },
  bp: { name: 'Blood pressure', cadence: 'Annual', years: 1, basis: 'USPSTF A', monitoring: true },
  lung: {
    name: 'Lung cancer screening (low-dose CT)',
    cadence: 'Annual',
    years: 1,
    basis: 'USPSTF B',
    source: 'USPSTF 2021',
    diagnosis: 'Z12.2',
    steps: [{ id: 'ldct', text: 'Low-dose chest CT every year', years: 1, order: { kind: 'Imaging', item: 'Low-dose chest CT, lung cancer screening' }, placed: by('Imaging', /low-dose chest CT/i) }]
  },
  aaa: {
    name: 'Abdominal aortic aneurysm screening',
    cadence: 'Once',
    once: true,
    basis: 'USPSTF B',
    source: 'USPSTF 2019',
    diagnosis: 'Z13.6',
    steps: [{ id: 'ultrasound', text: 'Abdominal ultrasound once', order: { kind: 'Imaging', item: 'Abdominal ultrasound', vendor: 'Abdominal aortic aneurysm screening.' }, placed: by('Imaging', /abdominal (aortic )?ultrasound/i) }]
  },
  breast: {
    name: 'Breast cancer screening (mammogram)',
    cadence: 'Every 2 years',
    years: 2,
    basis: 'USPSTF B',
    source: 'USPSTF 2024',
    diagnosis: 'Z12.31',
    steps: [{ id: 'mammogram', text: 'Screening mammogram every 2 years', years: 2, order: { kind: 'Imaging', item: 'Screening mammogram' }, placed: by('Imaging', /mammogra/i) }]
  },
  // The order lists hold no HPV test. Its step opens the closest order they hold, a referral
  // to obstetrics and gynecology for the test.
  cervical: {
    name: 'Cervical cancer screening (HPV test)',
    cadence: 'Every 5 years',
    years: 5,
    basis: 'USPSTF A',
    source: 'USPSTF 2018',
    diagnosis: 'Z12.4',
    steps: [{ id: 'hpv', text: 'HPV test every 5 years', years: 5, order: { kind: 'Referral', item: 'Obstetrics and gynecology', message: 'Cervical cancer screening: an HPV test.' }, placed: by('Referral', /^Obstetrics and gynecology/i) }]
  },
  // For a woman under 65 the scan is due only after menopause, which no record holds yet.
  bone: {
    name: 'Bone density scan, if postmenopausal',
    cadence: 'Once',
    once: true,
    basis: 'USPSTF B',
    source: 'USPSTF 2025',
    diagnosis: 'Z82.62',
    postmenopausal: true,
    steps: [{ id: 'dexa', text: 'Bone density scan', order: { kind: 'Imaging', item: 'Bone density scan (DEXA)' }, placed: by('Imaging', /bone density/i) }]
  },
  hepc: {
    name: 'Hepatitis C antibody',
    cadence: 'Once',
    once: true,
    basis: 'USPSTF B',
    source: 'USPSTF 2020',
    diagnosis: 'Z11.59',
    steps: [{ id: 'antibody', text: 'Hepatitis C antibody once', order: { kind: 'Lab', item: 'Hepatitis C antibody' }, placed: by('Lab', /hepatitis c/i) }]
  },
  hiv: {
    name: 'HIV screen',
    cadence: 'Once',
    once: true,
    basis: 'USPSTF A',
    source: 'USPSTF 2019',
    diagnosis: 'Z11.4',
    steps: [{ id: 'antibody', text: 'HIV antigen and antibody once', order: { kind: 'Lab', item: 'HIV-1/2 antigen and antibody' }, placed: by('Lab', /\bHIV\b/) }]
  },
  // Asked at the visit: nothing to order.
  phq: {
    name: 'Depression screen (PHQ-2)',
    cadence: 'Annual',
    years: 1,
    basis: 'USPSTF B',
    source: 'USPSTF 2023',
    steps: [{ id: 'visit', text: 'Depression screen at the visit' }]
  }
});

// The screens on file, by patient code, in the order they are read. Ethan Park's lost its
// coronary calcium score on Nov 14: the variant is the reason to treat and no scan is wanted.
const ON_FILE = Object.freeze({
  'AL-47M': ['colorectal', 'lipid', 'hba1c', 'bp', 'hepc', 'hiv', 'phq'],
  'AL-68M-CKD': ['lung', 'aaa', 'colorectal', 'hepc', 'phq'],
  'AL-56F': ['colorectal', 'breast', 'cervical', 'bone', 'hepc', 'hiv', 'phq']
});

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
const DAY = 24 * 60 * 60 * 1000;
const two = (value) => String(value).padStart(2, '0');
// A moment as the calendar day it falls on where the physician is.
const localDay = (value) => {
  const at = new Date(value ?? '');
  return Number.isNaN(at.getTime()) ? '' : `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())}`;
};
const DUE_SOON_DAYS = 90;

// The day each screen was last done by an order placed for one of its steps that has come
// back (resulted, completed or received), and how often that step comes round. A cancelled
// order, or one still open, does not count.
export function screeningsDoneByOrders(orders = []) {
  const done = {};
  for (const [id, item] of Object.entries(SCREENINGS)) {
    for (const step of item.steps ?? []) {
      if (!step.placed) continue;
      for (const order of orders ?? []) {
        if (!order || order.cancelled || !step.placed(order) || orderFulfilment(order).open) continue;
        const day = localDay(order.status_at ?? order.ordered_at);
        if (!ISO_DAY.test(day)) continue;
        if (!done[id] || day > done[id].day) done[id] = { day, years: step.years ?? item.years ?? null };
      }
    }
  }
  return done;
}

// A screen with the day the record shows it was last done and the day it is next due: one
// cadence later (the cadence of the step that did it, where a screen has more than one). A
// screen the record does not show has neither.
function scheduled(id, item, done, age) {
  const given = done?.[id];
  const lastDone = ISO_DAY.test(String(given?.day ?? given)) ? String(given?.day ?? given) : null;
  const years = Number.isInteger(given?.years) ? given.years : item.years;
  const nextDue = lastDone && !item.once && Number.isInteger(years) ? `${Number(lastDone.slice(0, 4)) + years}${lastDone.slice(4)}` : null;
  return { ...item, id, basis: typeof item.basis === 'function' ? item.basis(age) : item.basis, once: item.once === true, monitoring: item.monitoring === true, lastDone, nextDue };
}

// A patient's schedule as it stands: every screen on file, each with when it was last done.
// `done` gives the day by the screen's id (a day, or { day, years }).
export function screeningSchedule(patientCode, { done = {}, age = null } = {}) {
  return (ON_FILE[patientCode] ?? []).map((id) => scheduled(id, SCREENINGS[id], done, age));
}

// Where a screen stands today: not on record, overdue, due within 90 days, upcoming, or done
// once and for all.
export function screeningStatus(item, today = new Date()) {
  if (!item.lastDone) return 'unrecorded';
  if (item.once || !item.nextDue) return 'completed';
  const due = new Date(`${item.nextDue}T00:00:00`);
  if (due < today) return 'overdue';
  if (due - today <= DUE_SOON_DAYS * DAY) return 'due';
  return 'upcoming';
}

// Whether the Plan lists a screen under Screening due: a screen, not monitoring, that is not on
// record, overdue or due within 90 days.
export function screeningDue(item, today = new Date()) {
  return !item.monitoring && ['unrecorded', 'overdue', 'due'].includes(screeningStatus(item, today));
}
