// Physician workspace data.
// The workspace level (Home, Inbox, Calendar) has no governed source yet. In fixture
// mode it reads one workspace file; with a backend it stays absent, so the workspace
// shows only what the queue itself supports.
//
// The file stands in for the scheduling and inbox feeds. It states days relative to
// today and this module resolves them against the clock, so the screens always show
// the current date. Where a visit stands is decided in one place, visitState, here in the
// data layer and never in a view: by its encounter once one is on record, otherwise by the
// clock, unless the feed says it was cancelled.
//
// A visit the physician moves or cancels herself is kept on this device beside the record
// of the visits she has held (visitChange, below), and applied here, where the schedule is
// read, so every screen and Kara read the one schedule. The fixture's visits are each day's
// own (a daily visit is a new visit every day), so a change belongs to the day it was made
// and is dropped when the day turns.
//
// The test visit with Aleron's team that she booked in account setup (testVisit.js) joins
// the schedule here too, as a visit with no patient, so the calendar shows it and the
// screens that expect a patient can keep it out by its `team` mark.
//
// A visit may instead be stated in minutes after the moment this browser first read the
// schedule (`starts_in_min`), so a visit is soon to begin. It keeps the calendar's one rule,
// that nothing on her day sits on anything else (placeAfterRead). That moment and where the
// visit was put are kept for the browser session, so a reload keeps the visit where it was;
// once every visit stated that way has ended, the next read starts from the moment it is made.
// Signing in starts it again (login.html lets the kept moment go), so the moment is the one
// she came in at. The whole of the fixture's day is stated that way: the first visit's chart
// review begins as she signs in, and the visits after it are stated from the next quarter
// hour (`rounded_to_min`), so they stand at round times and nothing on the day is behind her.
import { readTestVisit, testVisitAsVisit } from './testVisit.js?v=test-visit-2';
import { accountStore } from './account/accountState.js?v=account-7';

const WORKSPACE_PREVIEW_URL = new URL('../fixtures/physician_workspace_preview.json', import.meta.url);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const CLOCK_TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const ANCHOR_KEY = 'aleron.physician.schedule-read-at';
const PLACED_KEY = 'aleron.physician.schedule-placed';
const DAY_MINUTES = 24 * 60;
const VISIT_CHANGES_KEY = 'aleron.physician.visit-changes';
// How the patient is told of a change to a visit.
export const VISIT_CHANGE_TOLD_BY = Object.freeze(['message', 'email']);

// How every screen names where a visit stands: the calendar, its sheet, the home brief and
// the chart's encounters. A visit whose time has passed with no encounter is flagged, and so
// is one she marked a no-show.
export const VISIT_STATUS_LABELS = Object.freeze({
  scheduled: 'Scheduled',
  in_progress: 'In progress',
  completed: 'Completed',
  not_started: 'Not started',
  no_show: 'No-show',
  cancelled: 'Cancelled'
});
export const FLAGGED_VISIT_STATUSES = Object.freeze(['not_started', 'no_show']);
// Aleron holds every visit by video, joined at the physician's dashboard; a visit the feed
// gives no known way of holding is by video.
export const VISIT_MODALITIES = ['video'];
// Each kind of visit has a usual length and a block of chart review held before it, so
// nothing can be booked against its start. A visit the feed gives a length or a review
// time keeps its own.
// An introductory call is the first time a new member and the physician meet, before any
// result is back: thirty minutes to get to know each other, with fifteen to prepare.
export const VISIT_TYPE_DEFAULTS = {
  'Introductory call': { duration_min: 30, review_min: 15 },
  'Initial visit': { duration_min: 60, review_min: 30 },
  'Follow-up visit': { duration_min: 30, review_min: 10 }
};

function visitDefaults(type) {
  return Object.hasOwn(VISIT_TYPE_DEFAULTS, type) ? VISIT_TYPE_DEFAULTS[type] : null;
}

function visitLength(visit, type) {
  const own = Number(visit.duration_min);
  return own > 0 ? own : visitDefaults(type)?.duration_min ?? 0;
}

function reviewLength(visit, type) {
  const own = visit.review_min;
  return Number.isInteger(own) && own >= 0 ? own : visitDefaults(type)?.review_min ?? 0;
}

let workspaceFile = null;

function text(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function pad(value) {
  return String(value).padStart(2, '0');
}

function localDate(now) {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function localTime(now) {
  return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function shiftDate(iso, days) {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

// The week on screen holds today: its Monday, at a weekend too, so today's visits are on
// the first page the calendar opens.
function weekStartFor(today) {
  const [year, month, day] = today.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return shiftDate(today, weekday === 0 ? -6 : 1 - weekday);
}

// A visit stated in minutes from the moment the schedule was read, as a date and a clock
// time, at the start of the minute after it. With `grid` the minutes are counted from the
// next clock time on that grid (15: the next quarter hour) at or after the moment.
function startAfter(anchor, minutes, grid = null) {
  const from = new Date(anchor.getTime());
  if (from.getSeconds() || from.getMilliseconds()) from.setMinutes(from.getMinutes() + 1, 0, 0);
  if (grid) from.setMinutes(Math.ceil(from.getMinutes() / grid) * grid, 0, 0);
  const at = new Date(from.getTime() + minutes * 60000);
  return { date: localDate(at), time: localTime(at) };
}

function relativeGrid(visit) {
  return [5, 10, 15, 30, 60].includes(visit?.rounded_to_min) ? visit.rounded_to_min : null;
}

function relativeMinutes(visit) {
  return Number.isInteger(visit?.starts_in_min) && visit.starts_in_min >= 0 && visit.starts_in_min <= 24 * 60 ? visit.starts_in_min : null;
}

// A visit that comes every day (the test schedule) is a new visit each day, so what was held
// yesterday is history and today's is still to hold.
function visitIdOf(visit, date) {
  return visit.daily === true ? `${visit.visit_id}-${date}` : visit.visit_id;
}

function minutesOfClock(clock) {
  const [hour, minute] = String(clock).split(':').map(Number);
  return hour * 60 + minute;
}

function clockOfMinutes(minutes) {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

function wallMoment(date, clock) {
  const [year, month, day] = String(date).split('-').map(Number);
  const [hour, minute] = String(clock).split(':').map(Number);
  return new Date(year, month - 1, day, hour, minute).getTime();
}

// The first start, from `from` (minutes into the day), at which a visit of `length` minutes
// with `review` minutes of chart review before it overlaps nothing in `busy`. Each try steps
// past what is in the way, so it ends within one try per busy span. Null when it would run
// past midnight.
function firstClear(from, length, review, busy) {
  let start = from;
  for (let tries = 0; tries <= busy.length; tries += 1) {
    const clash = busy.filter((span) => span.from < start + length && start - review < span.to);
    if (!clash.length) return start + length <= DAY_MINUTES ? start : null;
    start = Math.max(...clash.map((span) => span.to)) + review;
  }
  return null;
}

// The calendar's one rule: nothing on her day sits on anything else, a visit's chart review
// counted as part of it. A visit booked or moved keeps it (openTimes, availability.js). A
// visit stated from the moment the schedule was read keeps it too: it takes the first time
// from that moment at which it and its review are clear of every other visit and review that
// day (a moved visit at its new time, the test visit with Aleron's team, never a cancelled
// visit). Where it was put when that moment was kept stays (`placed`, by visit), so a visit
// cancelled or moved afterwards never moves it. With no room before midnight it keeps the
// first time.
function placeAfterRead(entries, teamVisit, placed) {
  const span = (date, clock, length, review) => ({ date, from: minutesOfClock(clock) - review, to: minutesOfClock(clock) + length });
  const holds = (entry) => entry.change?.kind !== 'cancelled' && entry.visit.status !== 'cancelled';
  const moved = (entry) => entry.change?.kind === 'moved';
  const busy = entries
    .filter((entry) => holds(entry) && (!entry.relative || moved(entry)))
    .map((entry) => (moved(entry) ? span(entry.change.date, entry.change.time, entry.duration, entry.review) : span(entry.fileDate, entry.fileClock, entry.duration, entry.review)));
  if (teamVisit) busy.push(span(teamVisit.date, teamVisit.time, Number(teamVisit.duration_min) || 0, Number(teamVisit.review_min) || 0));
  for (const entry of entries.filter((item) => item.relative)) {
    const own = placed?.[entry.visitId];
    if (own?.date === entry.fileDate && CLOCK_TIME.test(String(own.time))) entry.fileClock = own.time;
    else {
      const start = firstClear(minutesOfClock(entry.fileClock), entry.duration, entry.review, busy.filter((item) => item.date === entry.fileDate));
      if (start !== null) entry.fileClock = clockOfMinutes(start);
    }
    if (holds(entry) && !moved(entry)) busy.push(span(entry.fileDate, entry.fileClock, entry.duration, entry.review));
  }
}

// A record carries either a calendar date or a whole number of days from today.
function resolveDate(date, offset, today) {
  if (ISO_DATE.test(String(date))) return date;
  return Number.isInteger(offset) ? shiftDate(today, offset) : null;
}

// Where a visit stands. Cancelled when the feed says so, a no-show when she marked it one.
// Once it has an encounter, the encounter says: in progress while it is, completed once it
// ended. With none, it is scheduled until its time is over, and not started after that: a
// visit is never in progress or completed by the clock alone.
export function visitState(visit, encounter = null, now = new Date()) {
  if (visit?.status === 'cancelled') return 'cancelled';
  if (visit?.status === 'no_show') return 'no_show';
  if (encounter) return encounter.status === 'in_progress' ? 'in_progress' : 'completed';
  const [year, month, day] = String(visit?.date ?? '').split('-').map(Number);
  const [hour, minute] = String(visit?.time ?? '').split(':').map(Number);
  const start = new Date(year, month - 1, day, hour, minute);
  if (Number.isNaN(start.getTime())) return 'scheduled';
  const end = start.getTime() + (Number(visit.duration_min) || 0) * 60000;
  return new Date(now).getTime() >= end ? 'not_started' : 'scheduled';
}

// The physician the workspace belongs to. Without a family name there is no one to
// greet, so the workspace falls back to its plain headings.
function normalizePhysician(raw) {
  const familyName = text(raw?.family_name);
  if (!familyName) return null;
  return { givenName: text(raw.given_name), familyName, credential: text(raw.credential), title: text(raw.title) };
}

// A patient's picture, where the practice holds one: a file among the app's own assets.
const PORTRAIT_PATH = /^\.\/assets\/patients\/[a-z0-9-]+\.(?:jpe?g|png|webp)$/;
function normalizePortraits(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  return Object.fromEntries(Object.entries(raw).filter(([, path]) => PORTRAIT_PATH.test(String(path))));
}

// `placed` is where the visits stated from the read moment were put when it was kept
// (schedulePlacement); without it they are placed now.
export function normalizeWorkspacePreview(raw, now = new Date(), { readAt = now, changes = null, testVisit = null, placed = null } = {}) {
  if (!raw || raw.prototype_state !== 'synthetic_preview') return null;
  const today = localDate(now);
  const time = localTime(now);
  const list = (value) => (Array.isArray(value) ? value.filter((item) => item && typeof item.patient_id === 'string') : []);
  const changed = changes && typeof changes === 'object' ? changes : {};
  const entries = list(raw.visits)
    .map((visit) => {
      const after = relativeMinutes(visit);
      const relative = after === null ? null : startAfter(readAt, after, relativeGrid(visit));
      const fileDate = relative?.date ?? resolveDate(visit.date, visit.day_offset, today);
      const fileClock = relative?.time ?? visit.time;
      if (!fileDate || !CLOCK_TIME.test(String(fileClock))) return null;
      const type = String(visit.visit_type ?? 'Visit');
      const visitId = visitIdOf(visit, fileDate);
      const change = Object.hasOwn(changed, visitId) ? changed[visitId] : null;
      return { visit, type, visitId, change, relative: Boolean(relative), fileDate, fileClock, duration: visitLength(visit, type), review: reviewLength(visit, type) };
    })
    .filter(Boolean);
  const teamVisit = testVisit ? testVisitAsVisit(testVisit, now) : null;
  placeAfterRead(entries, teamVisit, placed);
  const visits = entries.map(({ visit, type, visitId, change, fileDate, fileClock, duration, review }) => {
    // What the physician changed: a moved visit is at its new time only; a cancelled one
    // keeps its time and is cancelled.
    const moved = change?.kind === 'moved';
    const date = moved ? change.date : fileDate;
    const clock = moved ? change.time : fileClock;
    const status = change?.kind === 'cancelled' ? 'cancelled' : change?.kind === 'no_show' ? 'no_show' : visit.status;
    return {
      visit_id: visitId,
      patient_id: visit.patient_id,
      date,
      time: clock,
      duration_min: duration,
      review_min: review,
      visit_type: type,
      modality: VISIT_MODALITIES.includes(visit.modality) ? visit.modality : 'video',
      status: visitState({ status, date, time: clock, duration_min: duration }, null, now),
      join_url: /^https:\/\//.test(String(visit.join_url)) ? visit.join_url : null,
      open_tab: visit.open_tab ?? null,
      open_view: visit.open_view ?? null,
      ...(change ? { change: { kind: change.kind, from_date: fileDate, from_time: fileClock, note: change.note, told_at: change.told_at, told_by: change.told_by } } : {}),
      // A no-show: when Aleron's team was told, to follow up with the patient.
      ...(change?.kind === 'no_show' ? { no_show: { team_told_at: change.told_at } } : {})
    };
  });
  if (teamVisit) visits.push(teamVisit);
  // An inbox item is one thing waiting on the physician: what it is and since when.
  const inbox = list(raw.inbox)
    .map((item) => {
      const received = resolveDate(item.received, Number.isInteger(item.received_days_ago) ? -item.received_days_ago : null, today);
      if (!received || typeof item.summary !== 'string') return null;
      // The kind says what the item is, such as a draft plan or a question; it may be absent.
      const kind = typeof item.kind === 'string' && /^[a-z_]+$/.test(item.kind) ? item.kind : null;
      return { item_id: item.item_id, patient_id: item.patient_id, kind, summary: item.summary, received, open_tab: item.open_tab ?? null, open_view: item.open_view ?? null };
    })
    .filter(Boolean);
  // New research: what was found, where it is reported and when. An item without a
  // source to open is dropped.
  const research = (Array.isArray(raw.research) ? raw.research : [])
    .filter((item) => item && typeof item.headline === 'string' && typeof item.source === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(String(item.date)) && /^https:\/\//.test(String(item.url)))
    .map((item) => ({ headline: item.headline, detail: typeof item.detail === 'string' ? item.detail : '', source: item.source, date: item.date, url: item.url }))
    .sort((a, b) => b.date.localeCompare(a.date));
  return {
    asOf: today,
    asOfTime: time,
    weekStart: weekStartFor(today),
    physician: normalizePhysician(raw.physician),
    portraits: normalizePortraits(raw.portraits),
    pharmacies: normalizePharmacies(raw.pharmacies),
    pharmacyDirectory: normalizePharmacyDirectory(raw.pharmacy_directory),
    patientContacts: normalizePatientContacts(raw.patient_contacts),
    visitNotes: normalizeVisitNotes(raw.visit_notes),
    notesOnFile: normalizeNotesOnFile(raw.notes_on_file, today),
    ordersOnFile: normalizeOrdersOnFile(raw.orders_on_file, today),
    visits,
    inbox,
    research
  };
}

// Each patient's pharmacy on file, by patient: its name, address and phone, where a
// prescription signed in a visit is sent. A name alone is kept as a name.
function normalizePharmacy(value) {
  const line = (item, max) => (typeof item === 'string' && item.trim() && item.length <= max && !/[\r\n<>]/.test(item) ? item.trim() : null);
  if (typeof value === 'string') return line(value, 120) ? { name: line(value, 120), address: null, phone: null } : null;
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const name = line(value.name, 120);
  return name ? { name, address: line(value.address, 160), phone: line(value.phone, 40) } : null;
}

function normalizePharmacies(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value)
    .filter(([patientId]) => /^[a-z0-9-]+$/.test(patientId))
    .map(([patientId, pharmacy]) => [patientId, normalizePharmacy(pharmacy)])
    .filter(([, pharmacy]) => pharmacy));
}

// Each patient's home address and mobile number, by patient, where a test mailed to the
// patient ships. Both are needed; a patient with only one has neither here.
function normalizePatientContacts(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const line = (item, max) => (typeof item === 'string' && item.trim() && item.length <= max && !/[\r\n<>]/.test(item) ? item.trim() : null);
  return Object.fromEntries(Object.entries(value)
    .filter(([patientId, contact]) => /^[a-z0-9-]+$/.test(patientId) && contact && typeof contact === 'object' && !Array.isArray(contact))
    .map(([patientId, contact]) => [patientId, { address: line(contact.address, 160), mobile: line(contact.mobile, 40), ...(/^(?:19|20)\d\d-\d\d-\d\d$/.test(String(contact.born ?? '')) ? { born: contact.born } : {}) }])
    .filter(([, contact]) => contact.address && contact.mobile));
}

// The pharmacies a prescription can be sent to instead of the one on file. In production
// this is the prescribing network's directory, searched by name or place.
function normalizePharmacyDirectory(value) {
  const seen = new Set();
  return (Array.isArray(value) ? value : []).map(normalizePharmacy)
    .filter((pharmacy) => pharmacy && !seen.has(pharmacy.name) && seen.add(pharmacy.name))
    .slice(0, 40);
}

// The notes on file for visits held before this schedule: each a visit's note, signed or
// still a draft, by visit.
function normalizeVisitNotes(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  // Note text is plain and escaped where it is drawn, so a variant such as c.1775G>A survives.
  const line = (item) => (typeof item === 'string' && item.length <= 2000 ? item.trim() : '');
  return Object.fromEntries(Object.entries(value)
    .filter(([visitId, note]) => /^[a-z0-9-]+$/.test(visitId) && note && typeof note === 'object' && note.sections && typeof note.sections === 'object')
    .map(([visitId, note]) => [visitId, {
      status: note.status === 'signed' ? 'signed' : 'draft',
      signed_after_min: Number.isInteger(note.signed_after_min) ? note.signed_after_min : null,
      sections: Object.fromEntries(['subjective', 'objective', 'assessment', 'plan'].map((key) => [key, line(note.sections[key])]))
    }]));
}

// Notes the record system holds from before the schedule, by patient: each with the visit
// it was written for, or the kind of note it is, dated relative to today.
function normalizeNotesOnFile(value, today) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const line = (item, max = 2000) => (typeof item === 'string' && item.length <= max ? item.trim() : '');
  const id = (item) => (typeof item === 'string' && /^[a-z0-9-]+$/.test(item) ? item : null);
  return Object.fromEntries(Object.entries(value)
    .filter(([patientId, entries]) => /^[a-z0-9-]+$/.test(patientId) && Array.isArray(entries))
    .map(([patientId, entries]) => [patientId, entries.map((entry) => {
      const date = resolveDate(entry?.date, Number.isInteger(entry?.day_offset) ? entry.day_offset : null, today);
      const time = /^\d{2}:\d{2}$/.test(String(entry?.time)) ? entry.time : null;
      if (!id(entry?.note_id) || !date || !time || !entry.sections || typeof entry.sections !== 'object') return null;
      const visit = Boolean(line(entry.visit_type, 60));
      if (visit && !id(entry.encounter_id)) return null;
      return {
        note_id: entry.note_id, encounter_id: visit ? entry.encounter_id : null, date, time,
        duration_min: Number.isInteger(entry.duration_min) ? entry.duration_min : null,
        visit_type: visit ? line(entry.visit_type, 60) : null, modality: visit ? line(entry.modality, 20) || null : null,
        note_type: visit ? null : line(entry.note_type, 60), status: entry.status === 'signed' ? 'signed' : 'draft',
        signed_after_min: Number.isInteger(entry.signed_after_min) ? entry.signed_after_min : null,
        sections: Object.fromEntries(['subjective', 'objective', 'assessment', 'plan'].map((key) => [key, line(entry.sections[key])]))
      };
    }).filter(Boolean)]));
}

// Tests and referrals the record system holds, by patient: what was ordered and where it
// went, the diagnosis code it was ordered for, the visit or note that placed it (or neither, for tests ordered when the patient
// joined), where it stands and since when, and the note that read its result. Dated
// relative to today.
function normalizeOrdersOnFile(value, today) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const line = (item, max = 160) => (typeof item === 'string' && item.trim() && item.length <= max && !/[\r\n<>]/.test(item) ? item.trim() : null);
  const id = (item) => (typeof item === 'string' && /^[a-z0-9:-]+$/.test(item) ? item : null);
  const clockOf = (item) => (/^\d{2}:\d{2}$/.test(String(item)) ? item : null);
  return Object.fromEntries(Object.entries(value)
    .filter(([patientId, entries]) => /^[a-z0-9-]+$/.test(patientId) && Array.isArray(entries))
    .map(([patientId, entries]) => [patientId, entries.map((entry) => {
      const date = resolveDate(entry?.date, Number.isInteger(entry?.day_offset) ? entry.day_offset : null, today);
      const time = clockOf(entry?.time);
      if (!id(entry?.order_id) || !date || !time || !line(entry.what) || !line(entry.kind, 40)) return null;
      const statusDate = resolveDate(entry.status_date, Number.isInteger(entry.status_day_offset) ? entry.status_day_offset : null, today);
      const collectionDate = resolveDate(entry.collection_date, Number.isInteger(entry.collection_day_offset) ? entry.collection_day_offset : null, today);
      const kitDate = resolveDate(entry.kit_delivered_date, Number.isInteger(entry.kit_delivered_day_offset) ? entry.kit_delivered_day_offset : null, today);
      return {
        order_id: entry.order_id, kind: line(entry.kind, 40), what: line(entry.what), sent_to: line(entry.sent_to, 80),
        diagnosis: /^[A-Z]\d{2}(\.[0-9A-Z]{1,4})?$/.test(String(entry.diagnosis)) ? entry.diagnosis : null,
        date, time, encounter_id: id(entry.encounter_id), note_id: id(entry.note_id),
        status: line(entry.status, 40), status_date: statusDate, status_time: clockOf(entry.status_time),
        result_note_id: id(entry.result_note_id),
        // A test ordered when the patient joined is the practice's standing order.
        ...(entry.standing === true ? { standing: true } : {}),
        ...(line(entry.message, 240) ? { message: line(entry.message, 240) } : {}),
        // The collection the patient booked, when the kit reached them, and their consent.
        ...(collectionDate && clockOf(entry.collection_time) ? { collection_date: collectionDate, collection_time: entry.collection_time, collection_site: line(entry.collection_site, 80) } : {}),
        ...(kitDate ? { kit_delivered_date: kitDate } : {}),
        ...(['given', 'not_given'].includes(entry.consent) ? { consent: entry.consent } : {})
      };
    }).filter(Boolean)]));
}

// The moment this browser first read the schedule, kept for the session with where the
// visits stated from it were put (placeAfterRead), read with what she has changed and booked
// (`changes`, `testVisit`). A kept moment gives way to `now` once every visit put from it has
// ended. A moment kept before visits were put clear of the rest has them put now.
export function scheduleReadAt(raw, now = new Date(), storage = globalThis.sessionStorage, { changes = null, testVisit = null } = {}) {
  const relative = (Array.isArray(raw?.visits) ? raw.visits : []).filter((visit) => relativeMinutes(visit) !== null);
  let kept = null;
  try {
    const value = Number(storage?.getItem(ANCHOR_KEY));
    if (Number.isFinite(value) && value > 0) kept = new Date(value);
  } catch {}
  if (kept && kept.getTime() <= now.getTime()) {
    if (!relative.length) return kept;
    const placed = schedulePlacement(kept, storage) ?? placeFrom(raw, kept, now, { changes, testVisit });
    const ended = Object.values(placed).every((place) => now.getTime() >= wallMoment(place.date, place.time) + place.minutes * 60000);
    if (!ended) {
      keepPlacement(storage, kept, placed);
      return kept;
    }
  }
  try {
    storage?.setItem(ANCHOR_KEY, String(now.getTime()));
  } catch {}
  if (relative.length) keepPlacement(storage, now, placeFrom(raw, now, now, { changes, testVisit }));
  return now;
}

// Where the visits stated from `anchor` go on the day as it stands at `now`, by visit: the
// day, the time and the length.
function placeFrom(raw, anchor, now, { changes = null, testVisit = null } = {}) {
  const ids = new Set((Array.isArray(raw?.visits) ? raw.visits : [])
    .filter((visit) => relativeMinutes(visit) !== null)
    .map((visit) => visitIdOf(visit, startAfter(anchor, relativeMinutes(visit), relativeGrid(visit)).date)));
  const read = normalizeWorkspacePreview(raw, now, { readAt: anchor, changes, testVisit });
  return Object.fromEntries((read?.visits ?? [])
    .filter((visit) => ids.has(visit.visit_id))
    .map((visit) => [visit.visit_id, { date: visit.change?.from_date ?? visit.date, time: visit.change?.from_time ?? visit.time, minutes: visit.duration_min }]));
}

function keepPlacement(storage, anchor, placed) {
  try {
    storage?.setItem(PLACED_KEY, JSON.stringify({ at: anchor.getTime(), visits: placed }));
  } catch {}
}

// Where the visits stated from the kept moment `anchor` were put, or null when nothing was
// kept for that moment.
export function schedulePlacement(anchor, storage = globalThis.sessionStorage) {
  try {
    const value = JSON.parse(storage?.getItem(PLACED_KEY) ?? 'null');
    if (!value || value.at !== anchor?.getTime?.() || !value.visits || typeof value.visits !== 'object' || Array.isArray(value.visits)) return null;
    return Object.fromEntries(Object.entries(value.visits).filter(([, place]) => ISO_DATE.test(String(place?.date)) && CLOCK_TIME.test(String(place?.time)) && Number(place?.minutes) > 0));
  } catch {
    return null;
  }
}

// A change the physician made to a visit: moved to a new date and time, or cancelled, with
// an optional note to the patient, and when and how the patient was told; or marked a
// no-show, and when Aleron's team was told so that they follow up with the patient. One
// record per visit, keyed by the visit's id as the schedule gives it.
function normalizeVisitChange(raw) {
  if (!raw || typeof raw !== 'object' || !ISO_DATE.test(String(raw.made_on))) return null;
  if (!['moved', 'cancelled', 'no_show'].includes(raw.kind)) return null;
  if (raw.kind === 'moved' && (!ISO_DATE.test(String(raw.date)) || !CLOCK_TIME.test(String(raw.time)))) return null;
  const told = new Date(raw.told_at);
  if (Number.isNaN(told.getTime())) return null;
  const note = typeof raw.note === 'string' ? raw.note.replace(/\s+/g, ' ').trim().slice(0, 200) : '';
  return {
    kind: raw.kind,
    ...(raw.kind === 'moved' ? { date: raw.date, time: raw.time } : {}),
    note,
    told_at: told.toISOString(),
    told_by: raw.kind === 'no_show' ? [] : VISIT_CHANGE_TOLD_BY.filter((way) => (Array.isArray(raw.told_by) ? raw.told_by : VISIT_CHANGE_TOLD_BY).includes(way)),
    made_on: raw.made_on
  };
}

function readChangeFile(storage) {
  try {
    const kept = JSON.parse(storage?.getItem?.(VISIT_CHANGES_KEY) ?? 'null');
    return kept && typeof kept === 'object' && !Array.isArray(kept) ? kept : {};
  } catch {
    return {};
  }
}

// The changes made today, by visit. A change made on an earlier day is dropped.
export function readVisitChanges(storage, today = localDate(new Date())) {
  return Object.fromEntries(Object.entries(readChangeFile(storage))
    .filter(([visitId]) => /^[A-Za-z0-9:._-]{1,120}$/.test(visitId))
    .map(([visitId, change]) => [visitId, normalizeVisitChange(change)])
    .filter(([, change]) => change && change.made_on === today));
}

// Keeps one change and tells the patient: the moment they are told is kept with it. Returns
// the change as kept, or null when it could not be.
export function recordVisitChange(storage, visitId, change = {}, now = new Date()) {
  if (!/^[A-Za-z0-9:._-]{1,120}$/.test(String(visitId))) return null;
  const today = localDate(now);
  const kept = normalizeVisitChange({ ...change, told_at: now.toISOString(), told_by: VISIT_CHANGE_TOLD_BY, made_on: today });
  if (!kept) return null;
  const changes = { ...readVisitChanges(storage, today), [visitId]: kept };
  try {
    storage?.setItem?.(VISIT_CHANGES_KEY, JSON.stringify(changes));
  } catch {
    return null;
  }
  return kept;
}

// Takes back a change made today, as Undo does for a no-show marked by a slip. Returns
// whether one was taken back.
export function clearVisitChange(storage, visitId, now = new Date()) {
  const changes = readVisitChanges(storage, localDate(now));
  if (!Object.hasOwn(changes, visitId)) return false;
  delete changes[visitId];
  try {
    storage?.setItem?.(VISIT_CHANGES_KEY, JSON.stringify(changes));
  } catch {
    return false;
  }
  return true;
}

// The tab's own storage while it holds a setup, otherwise the shared one (accountState.js).
function changeStorage() {
  return accountStore();
}

// Lets go of what this device kept of the day: the visits she moved, cancelled or marked a
// no-show, and the moment the schedule was read with where its visits were put, so the next
// read states the day from the moment it is made.
export function forgetDay({ storage = changeStorage(), session = globalThis.sessionStorage } = {}) {
  try {
    storage?.removeItem?.(VISIT_CHANGES_KEY);
  } catch {}
  try {
    session?.removeItem?.(ANCHOR_KEY);
    session?.removeItem?.(PLACED_KEY);
  } catch {}
}

let readAt = null;
let placed = null;

export async function loadWorkspacePreview(now = new Date(), { storage = changeStorage() } = {}) {
  try {
    const response = await fetch(WORKSPACE_PREVIEW_URL, { cache: 'no-cache' });
    if (!response?.ok) return null;
    workspaceFile = await response.json();
    const changes = readVisitChanges(storage, localDate(now));
    const testVisit = readTestVisit(storage);
    readAt = scheduleReadAt(workspaceFile, now, undefined, { changes, testVisit });
    placed = schedulePlacement(readAt);
    return normalizeWorkspacePreview(workspaceFile, now, { readAt, placed, changes, testVisit });
  } catch {
    return null;
  }
}

// The day as the file states it, read at the same moment as the day on screen and with none
// of the changes she has made: the plan Kara's sentences on file were written from.
export function workspaceAsWritten(now = new Date(), { storage = changeStorage() } = {}) {
  return workspaceFile ? normalizeWorkspacePreview(workspaceFile, now, { readAt: readAt ?? now, placed, testVisit: readTestVisit(storage) }) : null;
}

// Reads the day again against the clock and the changes she has made, without another fetch.
export function refreshWorkspacePreview(now = new Date(), { storage = changeStorage() } = {}) {
  return workspaceFile ? normalizeWorkspacePreview(workspaceFile, now, { readAt: readAt ?? now, placed, changes: readVisitChanges(storage, localDate(now)), testVisit: readTestVisit(storage) }) : null;
}
