// Dates and times, said one way on every screen and in the physician's local time:
//
//   - a long day:  "November 13, 2026";
//   - a short day: "Nov 13", with the year when it is not this year ("Nov 13, 2025"), or
//     always where a record's date is read on its own ("Nov 13, 2026");
//   - a time:      "4:30 PM";
//   - a day and a time, short: "Today 4:30 PM", or "Nov 12 4:30 PM", with no comma.
//
// A calendar day the record holds without a time ("2026-11-13") is that day where the
// physician is, never the day before because of the hour in UTC.
const LONG_DAY = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const SHORT_DAY = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
const SHORT_DAY_YEAR = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const TIME = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });

// A Date from a Date, a timestamp or a calendar day; null for anything else.
export function toDate(value) {
  if (value === null || value === undefined || value === '') return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  const day = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
  const date = day ? new Date(Number(day[1]), Number(day[2]) - 1, Number(day[3])) : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export function longDay(value) {
  const date = toDate(value);
  return date ? LONG_DAY.format(date) : '';
}

export function shortDay(value, { now = new Date(), withYear = false } = {}) {
  const date = toDate(value);
  if (!date) return '';
  return (withYear || date.getFullYear() !== now.getFullYear() ? SHORT_DAY_YEAR : SHORT_DAY).format(date);
}

// A time from a moment, or from a clock time the schedule holds ("16:30").
export function clockTime(value) {
  const clock = /^(\d{1,2}):(\d{2})$/.exec(String(value ?? ''));
  if (clock) return TIME.format(new Date(2000, 0, 1, Number(clock[1]), Number(clock[2])));
  const date = toDate(value);
  return date ? TIME.format(date) : '';
}

export function dayTime(value, now = new Date()) {
  const date = toDate(value);
  if (!date) return '';
  return `${sameDay(date, now) ? 'Today' : shortDay(date, { now })} ${TIME.format(date)}`;
}

export function isToday(value, now = new Date()) {
  const date = toDate(value);
  return Boolean(date) && sameDay(date, now);
}
