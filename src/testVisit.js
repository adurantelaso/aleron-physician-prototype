// The test visit: a 15-minute video visit with Aleron's team that the physician books in
// account setup, right after her hours, and holds from her calendar like a visit with a
// patient. It is kept in the browser under its own key until a scheduling system holds it:
// its date and time, its length, when it was booked, when it was moved and from where, and
// when it was held.
//
// It joins her schedule where the schedule is read (workspaceData.js), as a visit with no
// patient: `team: true`, `patient_id: null`. Every screen that expects a patient keeps it
// out; the calendar, the landing page and the visit sheet name it "Aleron’s team".
import { openDays } from './availability.js?v=availability-2';
import { clockTime, shortDay, toDate } from './dates.js?v=dates-1';

export const TEST_VISIT_KEY = 'aleron.physician.test-visit';
export const TEST_VISIT_ID = 'test-visit';
export const TEST_VISIT_TYPE = 'Test visit';
export const TEST_VISIT_WHO = 'Aleron’s team';
export const TEST_VISIT_MINUTES = 15;
// The picker is a month at a time: this month and the next.
export const TEST_VISIT_MONTHS = 2;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const CLOCK_TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

function defaultStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

const moment = (value) => {
  if (value === null || value === undefined || value === '') return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

// What is kept, whatever was kept: a whole booking or null.
export function normalizeTestVisit(raw) {
  if (!raw || typeof raw !== 'object' || !ISO_DATE.test(String(raw.date)) || !CLOCK_TIME.test(String(raw.time))) return null;
  const movedFrom = raw.moved_from && ISO_DATE.test(String(raw.moved_from.date)) && CLOCK_TIME.test(String(raw.moved_from.time))
    ? { date: raw.moved_from.date, time: raw.moved_from.time }
    : null;
  return {
    date: raw.date,
    time: raw.time,
    duration_min: TEST_VISIT_MINUTES,
    booked_at: moment(raw.booked_at),
    moved_at: movedFrom ? moment(raw.moved_at) : null,
    moved_from: movedFrom,
    held_at: moment(raw.held_at)
  };
}

export function readTestVisit(storage = defaultStorage()) {
  try {
    const kept = storage?.getItem?.(TEST_VISIT_KEY);
    return kept ? normalizeTestVisit(JSON.parse(kept)) : null;
  } catch {
    return null;
  }
}

function writeTestVisit(storage, booking) {
  try {
    storage?.setItem?.(TEST_VISIT_KEY, JSON.stringify(booking));
  } catch {
    return null;
  }
  return booking;
}

// Booking it, from the account page: a new booking, or a new time for one not yet held.
export function bookTestVisit(storage = defaultStorage(), { date, time }, now = new Date()) {
  const booking = normalizeTestVisit({ date, time, booked_at: now });
  return booking ? writeTestVisit(storage, booking) : null;
}

// Moving it, from its sheet on the calendar: the new time, and where it was.
export function moveTestVisit(storage = defaultStorage(), { date, time }, now = new Date()) {
  const current = readTestVisit(storage);
  if (!current || current.held_at) return null;
  const booking = normalizeTestVisit({ ...current, date, time, moved_at: now, moved_from: { date: current.date, time: current.time } });
  return booking ? writeTestVisit(storage, booking) : null;
}

export function cancelTestVisit(storage = defaultStorage()) {
  try {
    storage?.removeItem?.(TEST_VISIT_KEY);
  } catch {}
}

// Ending the visit once it was under way records when it was held.
export function holdTestVisit(storage = defaultStorage(), now = new Date()) {
  const current = readTestVisit(storage);
  if (!current || current.held_at) return current;
  return writeTestVisit(storage, { ...current, held_at: moment(now) });
}

// Where it stands, as visitState says it for a patient's visit: completed once held,
// otherwise scheduled until its time is over and not started after that.
function testVisitStatus(booking, now) {
  if (booking.held_at) return 'completed';
  const [year, month, day] = booking.date.split('-').map(Number);
  const [hour, minute] = booking.time.split(':').map(Number);
  const end = new Date(year, month - 1, day, hour, minute).getTime() + booking.duration_min * 60000;
  return new Date(now).getTime() >= end ? 'not_started' : 'scheduled';
}

// The booking as a visit on her schedule: no patient, no chart review, no chart.
export function testVisitAsVisit(booking, now = new Date()) {
  const kept = normalizeTestVisit(booking);
  if (!kept) return null;
  return {
    visit_id: TEST_VISIT_ID,
    patient_id: null,
    team: true,
    who: TEST_VISIT_WHO,
    date: kept.date,
    time: kept.time,
    duration_min: kept.duration_min,
    review_min: 0,
    visit_type: TEST_VISIT_TYPE,
    modality: 'video',
    status: testVisitStatus(kept, now),
    join_url: null,
    open_tab: null,
    open_view: null,
    ...(kept.held_at ? { held_at: kept.held_at } : {}),
    ...(kept.moved_from ? { change: { kind: 'moved', from_date: kept.moved_from.date, from_time: kept.moved_from.time, told_at: kept.moved_at, told_by: [] } } : {})
  };
}

export function isTestVisit(visit) {
  return Boolean(visit?.team) && visit.visit_id === TEST_VISIT_ID;
}

// The visits on her schedule with the test visit as it is booked now, in place of any copy
// read earlier: what the hours editor in account setup is given when it opens, so time off
// over a visit, the test visit among them, is pointed out.
export function scheduleWithTestVisit(visits, booking, now = new Date()) {
  const teamVisit = booking ? testVisitAsVisit(booking, now) : null;
  return [...(Array.isArray(visits) ? visits : []).filter((visit) => !isTestVisit(visit)), ...(teamVisit ? [teamVisit] : [])];
}

// The days the picker offers: from today to the end of next month, each day with an open
// 15-minute start, with every such start, from her hours, her time off and her other visits
// with their chart review. Today's begin at the next quarter hour from now.
export function testVisitDays({ availability, timeOff = [], visits = [], now }) {
  if (!now?.date || !ISO_DATE.test(now.date)) return [];
  const [year, month, day] = now.date.split('-').map(Number);
  const horizon = Math.round((Date.UTC(year, month - 1 + TEST_VISIT_MONTHS, 1) - Date.UTC(year, month - 1, day)) / 86400000);
  return openDays({
    from: now.date,
    count: horizon,
    horizon,
    availability,
    timeOff,
    visits: (Array.isArray(visits) ? visits : []).filter((visit) => !isTestVisit(visit)),
    duration: TEST_VISIT_MINUTES,
    review: 0,
    now
  });
}

// The date and clock time in a time zone, as the schedule states them: { date, time }.
export function zonedNow(now = new Date(), zone = null) {
  try {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
      timeZone: zone || undefined, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(now).map((part) => [part.type, part.value]));
    return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
  } catch {
    const pad = (value) => String(value).padStart(2, '0');
    return { date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`, time: `${pad(now.getHours())}:${pad(now.getMinutes())}` };
  }
}

const LONG_DAY = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const SHORT_DAY = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

// "Tuesday, November 17 at 9:00 AM"
export function testVisitWhen(booking) {
  const date = toDate(booking?.date);
  return date ? `${LONG_DAY.format(date)} at ${clockTime(booking.time)}` : '';
}

// "Tue, Nov 17 at 9:00 AM", or once held "Held Nov 17".
export function testVisitLine(booking, now = new Date()) {
  if (!booking) return '';
  if (booking.held_at) return testVisitHeldWords(booking, now);
  const date = toDate(booking.date);
  return date ? `${SHORT_DAY.format(date)} at ${clockTime(booking.time)}` : '';
}

export function testVisitHeldWords(booking, now = new Date()) {
  return booking?.held_at ? `Held ${shortDay(booking.held_at, { now })}` : '';
}

// The voice that plays Aleron's team in the visit: its persona, kept beside the patients'
// voices (fixtures/patient_voices.json, under "team"), or null.
const VOICES_URL = new URL('../fixtures/patient_voices.json', import.meta.url);
export async function loadTeamVoice(fetcher = globalThis.fetch) {
  try {
    const response = await fetcher(VOICES_URL, { cache: 'no-cache' });
    if (!response.ok) return null;
    const team = (await response.json())?.team;
    return team && typeof team === 'object' && Array.isArray(team.instructions) && team.instructions.every((line) => typeof line === 'string') ? team : null;
  } catch {
    return null;
  }
}
