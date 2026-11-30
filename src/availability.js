// A physician's availability: the time zone she works in, for each day of the week whether
// she sees patients and between which hours, and the time she has blocked off, from an hour
// to several weeks. The availability editor (availabilityEditor.js) changes all three, on the
// Calendar's Availability tab and in account setup; the schedule shades the hours outside
// them, and a visit is only moved into a time they leave open. Each is kept beside the
// others in the browser until a scheduling system holds them.

export const AVAILABILITY_DAYS = [
  ['mon', 'Monday'],
  ['tue', 'Tuesday'],
  ['wed', 'Wednesday'],
  ['thu', 'Thursday'],
  ['fri', 'Friday'],
  ['sat', 'Saturday'],
  ['sun', 'Sunday']
];
const DAY_KEYS = AVAILABILITY_DAYS.map(([key]) => key);
// getUTCDay order: Sunday first.
const KEY_BY_WEEKDAY = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const CLOCK = /^([01]\d|2[0-3]):([0-5]\d)$/;
const STORAGE_KEY = 'aleron.physician.availability';
// When one end of a day's hours is moved past the other, the other end follows at this
// distance, so a day never has hours that end before they start.
const SHORTEST_DAY_MIN = 60;

const WORKDAY = Object.freeze({ on: true, start: '08:30', end: '17:00' });
const DAY_OFF = Object.freeze({ on: false, start: '09:00', end: '12:00' });

export function defaultAvailability() {
  return Object.fromEntries(DAY_KEYS.map((key) => [key, { ...(key === 'sat' || key === 'sun' ? DAY_OFF : WORKDAY) }]));
}

export function minutesOfDay(time) {
  const match = CLOCK.exec(String(time));
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

function clockOf(minutes) {
  const bounded = Math.min(23 * 60 + 59, Math.max(0, Math.round(minutes)));
  return `${String(Math.floor(bounded / 60)).padStart(2, '0')}:${String(bounded % 60).padStart(2, '0')}`;
}

function normalizeDay(raw, fallback) {
  const start = minutesOfDay(raw?.start);
  const end = minutesOfDay(raw?.end);
  const hours = start !== null && end !== null && start < end ? { start: raw.start, end: raw.end } : { start: fallback.start, end: fallback.end };
  return { on: typeof raw?.on === 'boolean' ? raw.on : fallback.on, ...hours };
}

// Whatever comes in, every day comes out with a yes or no and hours that run forward.
export function normalizeAvailability(raw) {
  const fallback = defaultAvailability();
  return Object.fromEntries(DAY_KEYS.map((key) => [key, normalizeDay(raw?.[key], fallback[key])]));
}

// One change to one day. Moving the start past the end, or the end before the start,
// carries the other end along.
export function setDayAvailability(availability, day, change = {}) {
  if (!DAY_KEYS.includes(day)) return availability;
  const current = normalizeAvailability(availability);
  const next = { ...current[day] };
  if (typeof change.on === 'boolean') next.on = change.on;
  const start = minutesOfDay(change.start);
  const end = minutesOfDay(change.end);
  if (start !== null) {
    next.start = clockOf(start);
    if (start >= minutesOfDay(next.end)) next.end = clockOf(start + SHORTEST_DAY_MIN);
    if (minutesOfDay(next.start) >= minutesOfDay(next.end)) next.start = clockOf(minutesOfDay(next.end) - SHORTEST_DAY_MIN);
  }
  if (end !== null) {
    next.end = clockOf(end);
    if (end <= minutesOfDay(next.start)) next.start = clockOf(end - SHORTEST_DAY_MIN);
    if (minutesOfDay(next.start) >= minutesOfDay(next.end)) next.end = clockOf(minutesOfDay(next.start) + SHORTEST_DAY_MIN);
  }
  return { ...current, [day]: next };
}

export function availabilityKeyForDate(iso) {
  const [year, month, day] = String(iso).split('-').map(Number);
  return KEY_BY_WEEKDAY[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
}

export function dayAvailability(availability, iso) {
  return normalizeAvailability(availability)[availabilityKeyForDate(iso)];
}

// The stretches of a day, in minutes from midnight, that fall outside her hours within
// the part of the day a grid shows.
export function unavailableRanges(day, fromMinute, toMinute) {
  if (!day?.on) return fromMinute < toMinute ? [[fromMinute, toMinute]] : [];
  const start = minutesOfDay(day.start);
  const end = minutesOfDay(day.end);
  return [
    [fromMinute, Math.min(start, toMinute)],
    [Math.max(end, fromMinute), toMinute]
  ].filter(([from, to]) => from < to);
}

export function readStoredAvailability(storage) {
  try {
    const stored = storage?.getItem?.(STORAGE_KEY);
    return stored ? normalizeAvailability(JSON.parse(stored)) : null;
  } catch {
    return null;
  }
}

export function writeStoredAvailability(storage, availability) {
  try {
    storage?.setItem?.(STORAGE_KEY, JSON.stringify(normalizeAvailability(availability)));
  } catch {}
}

// Time zone. The schedule's clock times are the physician's own; the zone says where that
// is. It starts from the browser's zone when that is one of these, else Central.
export const TIME_ZONES = Object.freeze([
  ['America/New_York', 'Eastern'],
  ['America/Chicago', 'Central'],
  ['America/Denver', 'Mountain'],
  ['America/Phoenix', 'Arizona'],
  ['America/Los_Angeles', 'Pacific'],
  ['America/Anchorage', 'Alaska'],
  ['Pacific/Honolulu', 'Hawaii']
]);
export const DEFAULT_TIME_ZONE = 'America/Chicago';
const TIME_ZONE_KEY = 'aleron.physician.time-zone';

export function normalizeTimeZone(zone) {
  return TIME_ZONES.some(([id]) => id === zone) ? zone : null;
}

export function timeZoneName(zone) {
  return TIME_ZONES.find(([id]) => id === zone)?.[1] ?? null;
}

export function browserTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone ?? null;
  } catch {
    return null;
  }
}

export function readStoredTimeZone(storage) {
  try {
    return normalizeTimeZone(storage?.getItem?.(TIME_ZONE_KEY));
  } catch {
    return null;
  }
}

export function writeStoredTimeZone(storage, zone) {
  const kept = normalizeTimeZone(zone);
  if (!kept) return;
  try {
    storage?.setItem?.(TIME_ZONE_KEY, kept);
  } catch {}
}

// The zone she works in: the one she chose, else the browser's when it is listed, else Central.
export function physicianTimeZone(storage = globalThis.localStorage, browser = browserTimeZone()) {
  return readStoredTimeZone(storage) ?? normalizeTimeZone(browser) ?? DEFAULT_TIME_ZONE;
}

// Time off: from a first day to a last day, all day or from a time on the first day until a
// time on the last, with an optional short reason. Dates are calendar dates as she chose them.
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
const TIME_OFF_KEY = 'aleron.physician.time-off';
const TIME_OFF_REASON_MAX = 60;
const DAY_MINUTES = 24 * 60;

function validDay(value) {
  if (!ISO_DAY.test(String(value))) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function reasonOf(value) {
  return typeof value === 'string' ? value.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, TIME_OFF_REASON_MAX) : '';
}

// Where it begins and ends, as a sortable moment ("2026-11-23T13:00").
function startOf(entry) {
  return `${entry.from}T${entry.all_day ? '00:00' : entry.start}`;
}

function endOf(entry) {
  return `${entry.to}T${entry.all_day ? '24:00' : entry.end}`;
}

// One entry from what was entered, or why it cannot be kept.
export function timeOffEntry(draft = {}, id = null) {
  const from = draft.from;
  const to = draft.to || draft.from;
  const allDay = draft.all_day ?? draft.allDay ?? true;
  if (!validDay(from) || !validDay(to)) return { problem: 'Choose the days.' };
  const entry = {
    id: typeof id === 'string' && /^[a-z0-9-]{1,40}$/.test(id) ? id : newTimeOffId(),
    from,
    to,
    all_day: allDay !== false,
    start: allDay === false ? draft.start : null,
    end: allDay === false ? draft.end : null,
    reason: reasonOf(draft.reason)
  };
  if (!entry.all_day && (minutesOfDay(entry.start) === null || minutesOfDay(entry.end) === null)) return { problem: 'Choose the times.' };
  if (endOf(entry) <= startOf(entry)) return { problem: 'Time off must end after it begins.' };
  return { entry };
}

let idCount = 0;
function newTimeOffId() {
  idCount += 1;
  return `off-${Date.now().toString(36)}-${idCount.toString(36)}`;
}

// Whatever comes in, what goes out is a list of whole entries, soonest first.
export function normalizeTimeOff(raw) {
  const seen = new Set();
  return (Array.isArray(raw) ? raw : [])
    .map((item) => (item && typeof item === 'object' ? timeOffEntry(item, item.id).entry : null))
    .filter((entry) => entry && !seen.has(entry.id) && seen.add(entry.id))
    .sort((a, b) => startOf(a).localeCompare(startOf(b)) || endOf(a).localeCompare(endOf(b)));
}

export function addTimeOff(list, draft) {
  const { entry, problem } = timeOffEntry(draft);
  if (!entry) return { list: normalizeTimeOff(list), problem };
  return { list: normalizeTimeOff([...normalizeTimeOff(list), entry]), entry };
}

export function removeTimeOff(list, id) {
  return normalizeTimeOff(list).filter((entry) => entry.id !== id);
}

// What is still to come or under way: past time off drops off the list.
export function comingTimeOff(list, today) {
  return normalizeTimeOff(list).filter((entry) => entry.to >= today);
}

// The stretches of one day, in minutes from midnight, that fall in time off, each with its
// reason.
export function timeOffRanges(list, iso) {
  return normalizeTimeOff(list)
    .filter((entry) => entry.from <= iso && iso <= entry.to)
    .map((entry) => {
      const from = entry.all_day || iso !== entry.from ? 0 : minutesOfDay(entry.start);
      const to = entry.all_day || iso !== entry.to ? DAY_MINUTES : minutesOfDay(entry.end);
      return { from, to, reason: entry.reason };
    })
    .filter((range) => range.from < range.to);
}

// Whether a whole day is taken by time off.
export function wholeDayOff(list, iso) {
  const ranges = mergeRanges(timeOffRanges(list, iso).map(({ from, to }) => [from, to]));
  return ranges.some(([from, to]) => from <= 0 && to >= DAY_MINUTES);
}

// Overlapping stretches joined into one, in order.
export function mergeRanges(ranges) {
  const sorted = ranges.filter(([from, to]) => from < to).map(([from, to]) => [from, to]).sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const range of sorted) {
    const last = merged.at(-1);
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push(range);
  }
  return merged;
}

export function readStoredTimeOff(storage) {
  try {
    const stored = storage?.getItem?.(TIME_OFF_KEY);
    return stored ? normalizeTimeOff(JSON.parse(stored)) : [];
  } catch {
    return [];
  }
}

export function writeStoredTimeOff(storage, list) {
  try {
    storage?.setItem?.(TIME_OFF_KEY, JSON.stringify(normalizeTimeOff(list)));
  } catch {}
}

// A visit that is not over and falls, in whole or in part, inside time off.
const VISIT_NOT_OVER = ['scheduled', 'in_progress'];
function visitMinutes(visit) {
  const start = minutesOfDay(visit?.time);
  return start === null ? null : [start, start + (Number(visit.duration_min) || 0)];
}

export function visitsInTimeOff(list, visits = []) {
  return (Array.isArray(visits) ? visits : []).filter((visit) => {
    if (!VISIT_NOT_OVER.includes(visit?.status ?? 'scheduled')) return false;
    const span = visitMinutes(visit);
    if (!span) return false;
    return timeOffRanges(list, visit.date).some((range) => span[0] < range.to && span[1] > range.from);
  });
}

// The open times on one day for a visit of a given length with its chart review before it:
// inside her hours, outside her time off, clear of every other visit and its review, and, on
// today, after now. Times are laid end to end from the start of her day, each the visit's
// length with its review, and step past whatever is in the way.
const OPEN_TIME_GRAIN = 15;
export function openTimes({ availability, timeOff = [], visits = [], date, duration, review = 0, exclude = null, now = null } = {}) {
  const day = dayAvailability(availability, date);
  const length = Math.max(0, Number(duration) || 0);
  const before = Math.max(0, Number(review) || 0);
  if (!day.on || !length || !validDay(date)) return [];
  const begin = minutesOfDay(day.start);
  const finish = minutesOfDay(day.end);
  const busy = mergeRanges([
    ...timeOffRanges(timeOff, date).map(({ from, to }) => [from, to]),
    ...(Array.isArray(visits) ? visits : [])
      .filter((visit) => visit?.date === date && visit.status !== 'cancelled' && !(exclude && visit.visit_id === exclude))
      .map((visit) => {
        const span = visitMinutes(visit);
        return span ? [span[0] - (Number(visit.review_min) || 0), span[1]] : null;
      })
      .filter(Boolean)
  ]);
  const grain = (minutes) => Math.ceil(minutes / OPEN_TIME_GRAIN) * OPEN_TIME_GRAIN;
  let cursor = begin;
  if (now?.date === date) cursor = Math.max(cursor, grain(minutesOfDay(now.time) + 1) - before);
  else if (now?.date && date < now.date) return [];
  cursor = Math.max(begin, cursor);
  const times = [];
  while (cursor + before + length <= finish) {
    const block = [cursor, cursor + before + length];
    const clash = busy.find(([from, to]) => block[0] < to && block[1] > from);
    if (clash) {
      cursor = grain(clash[1]);
      continue;
    }
    times.push(clockOf(cursor + before));
    cursor = block[1];
  }
  return times;
}

// The next days she is available with an open time for the visit, soonest first, from today.
export function openDays({ from, count = 14, horizon = 120, ...options } = {}) {
  if (!validDay(from)) return [];
  const days = [];
  const [year, month, day] = from.split('-').map(Number);
  for (let offset = 0; offset < horizon && days.length < count; offset += 1) {
    const date = new Date(Date.UTC(year, month - 1, day + offset)).toISOString().slice(0, 10);
    const times = openTimes({ ...options, date });
    if (times.length) days.push({ date, times });
  }
  return days;
}
