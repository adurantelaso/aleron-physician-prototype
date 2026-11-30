// The next visit with a patient, and what the app says of it wherever it shows: when it
// starts and ends, its clock (the countdown that becomes a hazard tile in the last minutes),
// the line that says the patient is waiting, the alert that reaches the physician anywhere in
// the app with the way into the visit, and the room the page makes for that alert. Also the
// record of a patient's visits this device keeps, told to Kara's local service.
import { SERVICE_ORIGIN } from './serviceOrigin.js?v=link-1';
import { clockTime } from './dates.js?v=dates-1';
import { encounterTitle, withoutPlans } from './encounterRecord.js?v=amd-1';

export const RECORD_ENDPOINT = `${SERVICE_ORIGIN}/v1/kara/record`;

// The visit's alert reaches the physician this many minutes before it starts.
export const ALERT_MINUTES = 5;
// A visit still to be held, or being held. One whose time passed with no encounter is not.
const OPEN_STATUSES = ['scheduled', 'in_progress'];

function pad(value) {
  return String(value).padStart(2, '0');
}

// When a visit starts and ends, on this machine's clock.
export function visitStart(visit) {
  const [year, month, day] = String(visit?.date ?? '').split('-').map(Number);
  const [hour, minute] = String(visit?.time ?? '').split(':').map(Number);
  const start = new Date(year, month - 1, day, hour, minute);
  return Number.isNaN(start.getTime()) ? null : start;
}

export function visitEnd(visit) {
  const start = visitStart(visit);
  return start ? new Date(start.getTime() + (Number(visit.duration_min) || 0) * 60000) : null;
}

// The patient's next visit: the first one that has not ended, today or later.
export function nextEncounter(preview, patientId, now = new Date()) {
  return (preview?.visits ?? [])
    .filter((visit) => visit.patient_id === patientId && OPEN_STATUSES.includes(visit.status))
    .filter((visit) => visitEnd(visit) && visitEnd(visit) > now)
    .sort((a, b) => visitStart(a) - visitStart(b))[0] ?? null;
}

// The patient's visits still to come, soonest first: every one on the schedule that has not
// ended and has not been held here already (`held`, the encounters on record).
export function upcomingVisits(preview, patientId, now = new Date(), held = new Set()) {
  return (preview?.visits ?? [])
    .filter((visit) => visit.patient_id === patientId && OPEN_STATUSES.includes(visit.status) && !held.has(visit.visit_id))
    .filter((visit) => visitEnd(visit) && visitEnd(visit) > now)
    .sort((a, b) => visitStart(a) - visitStart(b));
}

// What the service is told about the visit.
export function encounterOf(visit) {
  return { visit_type: visit.visit_type, modality: visit.modality, date: visit.date, time: visit.time, minutes: visit.duration_min };
}

// Tells Kara's service what this device keeps of one patient's visits (readRecord in
// encounterRecord.js). Nothing the page needs comes back, so a service that is not running changes nothing:
// whether it was taken is all that is returned.
export async function sendVisitRecord({ patientId, record, endpoint = RECORD_ENDPOINT, fetchImpl = globalThis.fetch?.bind(globalThis) } = {}) {
  if (!fetchImpl || !patientId || !record) return false;
  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ patient_id: patientId, record: withoutPlans(record) })
    });
    return Boolean(response?.ok);
  } catch {
    return false;
  }
}

const DAY = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function minutesWords(minutes) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`;
}

// Where the visit stands against the clock, and how to say it.
//   later: another day. today: later today. soon: within the alert's minutes, counted to
//   the second. started: under way. over: ended.
export function visitClock(visit, now = new Date()) {
  const start = visitStart(visit);
  const end = visitEnd(visit);
  if (!start || !end) return { phase: 'over', label: '', words: '' };
  const seconds = Math.ceil((start.getTime() - now.getTime()) / 1000);
  if (now >= end) return { phase: 'over', label: 'Visit ended', words: 'The visit has ended.' };
  if (seconds <= 0) {
    const since = Math.floor(-seconds / 60);
    const label = since < 1 ? 'Starting now' : `Started ${minutesWords(since)} ago`;
    return { phase: 'started', label, words: label };
  }
  if (seconds <= ALERT_MINUTES * 60) {
    const label = `${Math.floor(seconds / 60)}:${pad(seconds % 60)}`;
    return { phase: 'soon', label, words: `Starts in ${label}` };
  }
  if (sameDay(start, now)) {
    const label = `in ${minutesWords(Math.ceil(seconds / 60))}`;
    return { phase: 'today', label, words: `Starts ${label}` };
  }
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const label = sameDay(start, tomorrow) ? `Tomorrow at ${clockTime(start)}` : `${DAY.format(start)} at ${clockTime(start)}`;
  return { phase: 'later', label, words: label };
}

// The visit's times, with its date when it is another day or when asked for (the Plan's top
// always carries it, as a document does); the alert, minutes before, does not need it.
export function visitWhen(visit, now = new Date(), { dated = false } = {}) {
  const start = visitStart(visit);
  const end = visitEnd(visit);
  if (!start || !end) return '';
  const span = `${clockTime(start)} to ${clockTime(end)}`;
  return sameDay(start, now) && !dated ? span : `${DAY.format(start)}, ${span}`;
}

// The patient is waiting from the alert's minutes before a visit until it is joined,
// marked a no-show or its time has passed: read from the clock and the visit, never kept.
// A visit that has been joined, or that is over, is no longer "scheduled".
export function patientWaiting(visit, now = new Date()) {
  if (visit?.status !== 'scheduled') return false;
  const { phase } = visitClock(visit, now);
  return phase === 'soon' || phase === 'started';
}

// "Ethan Park is waiting", wherever a visit can be joined. The line is always in place,
// empty and hidden while the patient is not waiting, so the clock that ticks every second
// can fill it the moment they are (waitingWords).
export function waitingWords(name) {
  return `${name} is waiting`;
}

export function waitingView(visit, name, now, { esc, className = 'visit-waiting' }) {
  const waiting = patientWaiting(visit, now);
  return `<p class="${esc(className)}" data-enc-waiting="${esc(visit.visit_id)}" data-enc-who="${esc(name)}"${waiting ? `>${esc(waitingWords(name))}` : ' hidden>'}</p>`;
}

// The countdown, wherever it is shown. From the alert's minutes on it is a hazard tile.
export function clockView(visit, now, { esc }) {
  const clock = visitClock(visit, now);
  if (clock.phase === 'over') return '';
  return `<p class="enc-clock is-${clock.phase}" data-enc-clock="${esc(visit.visit_id)}" role="timer" aria-label="${esc(clock.words)}">${esc(clock.label)}</p>`;
}

// The alert that reaches the physician anywhere in the app as a visit is about to start:
// who, what kind of visit, the countdown, and the way into it.
// The alert goes into the visit: every visit is a video visit, and it is joined.
// While the patient is waiting, the alert's first line says so in place of the name alone.
export function visitAlertView({ visit, patientName, now = new Date() }, { esc }) {
  const clock = visitClock(visit, now);
  const who = patientWaiting(visit, now) ? waitingWords(patientName) : patientName;
  const action = `<button type="button" class="visit-alert-go amd-button" data-variant="primary" data-size="compact" data-enc-alert-join="${esc(visit.visit_id)}">Join video visit</button>`;
  return `<section class="visit-alert" role="alert" aria-label="${esc(`${who}, ${encounterTitle(visit.visit_type, visit.modality)}, ${clock.words}`)}">
    ${clockView(visit, now, { esc })}
    <div class="visit-alert-copy"><p class="visit-alert-who">${esc(who)}</p><p>${esc(`${encounterTitle(visit.visit_type, visit.modality)}, ${visitWhen(visit, now)}`)}</p></div>
    ${action}
    <button type="button" class="visit-alert-close amd-button" data-variant="tertiary" data-size="compact" data-shape="icon" data-enc-alert-close="${esc(visit.visit_id)}" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  </section>`;
}

// The visit in the rail (Jason, Nov 25: the alert belongs in the rail where Join visit is,
// concise, standing out a little). From the alert's minutes before a visit until it is joined,
// the rail of every page carries one row that joins it: "Join visit", and at its end the
// countdown, then "Waiting" once the patient is, in the rail's count ink. Outside the
// patient's own chart a second line names them.
export function railVisitStatus(visit, now = new Date()) {
  const clock = visitClock(visit, now);
  return clock.phase === 'started' && patientWaiting(visit, now) ? 'Waiting' : clock.label;
}

export function railVisitAlertView({ visit, patientName, here = false, now = new Date(), iconHTML = '' }, { esc }) {
  const title = encounterTitle(visit.visit_type, visit.modality);
  const clock = visitClock(visit, now);
  const said = `Join visit${here ? '' : ` with ${patientName}`}, ${title}, ${patientWaiting(visit, now) ? `${patientName} is waiting` : clock.words}`;
  return `<button type="button" class="nav-item rail-visit-join is-alert" data-enc-alert-join="${esc(visit.visit_id)}" aria-label="${esc(said)}" title="${esc(`${patientName}, ${title}, ${visitWhen(visit, now)}`)}">${iconHTML}<span class="rail-alert-copy">Join visit${here ? '' : `<small>${esc(patientName)}</small>`}</span><span class="rail-alert-status" data-rail-alert-status>${esc(railVisitStatus(visit, now))}</span></button>`;
}

// While the alert shows, the page makes room for its strip: the root carries
// VISIT_ALERT_ROOM_CLASS and the strip's measured height as VISIT_ALERT_ROOM_PROPERTY, which
// the stylesheet adds above the content area and to whatever sticks to the top of the window.
// Without a height (not laid out yet) the stylesheet's own fallback stands. When the alert
// goes, both go and the content returns.
export const VISIT_ALERT_ROOM_CLASS = 'has-visit-alert';
export const VISIT_ALERT_ROOM_PROPERTY = '--visit-alert-room';

export function holdVisitAlertRoom(root, { shown = false, height = 0 } = {}) {
  if (!root?.classList || !root.style) return;
  const room = Math.ceil(Number(height) || 0);
  if (shown) root.classList.add(VISIT_ALERT_ROOM_CLASS);
  else root.classList.remove(VISIT_ALERT_ROOM_CLASS);
  const value = shown && room > 0 ? `${room}px` : '';
  if (root.style.getPropertyValue?.(VISIT_ALERT_ROOM_PROPERTY) === value) return;
  if (value) root.style.setProperty(VISIT_ALERT_ROOM_PROPERTY, value);
  else root.style.removeProperty(VISIT_ALERT_ROOM_PROPERTY);
}

// Which visit, if any, the alert is about: the physician's earliest visit today that is
// within the alert's minutes or under way, and has not been dismissed in its phase.
export function alertVisit(preview, now = new Date(), dismissed = new Map()) {
  return (preview?.visits ?? [])
    .filter((visit) => OPEN_STATUSES.includes(visit.status))
    .map((visit) => ({ visit, clock: visitClock(visit, now) }))
    .filter(({ clock }) => clock.phase === 'soon' || clock.phase === 'started')
    .filter(({ visit, clock }) => dismissed.get(visit.visit_id) !== (clock.phase === 'soon' ? 'soon' : 'started'))
    .sort((a, b) => visitStart(a.visit) - visitStart(b.visit))[0]?.visit ?? null;
}
