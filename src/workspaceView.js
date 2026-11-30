// Physician workspace: the level above a single chart.
// Prototype. Panel is the patient list, fed by the review queue. Kara AI, Inbox and
// Calendar render only when the workspace file is present (fixture mode); every
// patient-specific string comes from that file or the queue, never from markup.
// The screens carry no prototype label: they read as the product would.

import { dayAvailability, mergeRanges, minutesOfDay, normalizeAvailability, normalizeTimeOff, openDays, timeOffRanges, unavailableRanges, wholeDayOff } from './availability.js?v=availability-2';
import { karaSettingsButtonHTML } from './karaSettings.js?v=amd-1';
import { composerAction, composerButtonHTML, composerProblemHTML, voiceBarHTML, voiceLive } from './karaComposer.js?v=amd-1';
import { clockTime, shortDay, toDate } from './dates.js?v=dates-1';
import { encounterTitle } from './encounterRecord.js?v=amd-1';
import { waitingView } from './nextVisit.js?v=amd-1';
import { FLAGGED_VISIT_STATUSES, VISIT_STATUS_LABELS } from './workspaceData.js?v=workspace-20';
import { panelHead } from './panels.js?v=panels-1';
import { sectionIcon } from './sectionIcons.js?v=icons-1';

// Rail icons alias the codified set (design system P1); proposed, not ratified:
// Inbox uses Chat, Calendar uses Appointments, Panel uses the patient figure.
// The landing section is Kara's and carries her mark, as her tab does in a chart. Its id
// stays "home": it is where a physician lands.
// The set has no back glyph either. Drawn to the same stroke.
const CALENDAR_TABS = [['schedule', 'Schedule'], ['availability', 'Availability']];
// Libraries (Nov 20) holds the references she reads across patients, under a book.
const BACK_GLYPH = '<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true" data-icon="back"><path d="M14.5 6 8.5 12l6 6"/></svg>';

export const WORKSPACE_SECTIONS = [
  ['home', 'Kara AI', 'aleron-ai'],
  ['inbox', 'Inbox', 'inbox'],
  ['calendar', 'Calendar', 'journal'],
  ['panel', 'Panel', 'panel'],
  ['libraries', 'Libraries', 'libraries']
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
// Where a visit stands is decided in the data layer (visitState in workspaceData.js); the
// view only names it, with the one set of words every screen uses. A visit held or
// cancelled is over, and so is one she marked a no-show; one whose time passed with no
// encounter has had its time too.
const VISIT_OVER = ['completed', 'cancelled', 'no_show'];
const VISIT_PAST = [...VISIT_OVER, 'not_started'];
// How the brief says a visit is held.
const VISIT_HOW = { video: 'video' };
// What the inbox feed says an item is, and how the brief names it: one, then several.
const WAITING_KINDS = {
  draft_plan: ['a draft plan', 'draft plans'],
  lab_result: ['lab results', 'lab results'],
  genetics_result: ['a genetics result', 'genetics results'],
  question: ['a question', 'questions'],
  visit_summary: ['a visit summary', 'visit summaries'],
  unsigned_note: ['a note to sign', 'notes to sign'],
  result: ['a result to read', 'results to read']
};
const HOME_RESEARCH_LIMIT = 4;
const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
// A day with no patients looks this many days ahead for the next that has them.
const AHEAD_DAYS = 7;

function dateParts(iso) {
  const [year, month, day] = String(iso).split('-').map(Number);
  return { year, month, day, weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay() };
}

function addDays(iso, count) {
  const { year, month, day } = dateParts(iso);
  return new Date(Date.UTC(year, month - 1, day + count)).toISOString().slice(0, 10);
}

function longDate(iso) {
  const { month, day, weekday } = dateParts(iso);
  return `${WEEKDAYS[weekday]}, ${MONTHS[month - 1]} ${day}`;
}

// A day as a list says it: "Nov 14", as every screen says a short day. A date label says
// the date, never "Today".
function shortDate(iso, asOf) {
  return shortDay(iso, { now: toDate(asOf) ?? new Date() });
}

function daysBetween(earlier, later) {
  const from = dateParts(earlier);
  const to = dateParts(later);
  return Math.round((Date.UTC(to.year, to.month - 1, to.day) - Date.UTC(from.year, from.month - 1, from.day)) / 86400000);
}

// How long a patient has waited: a count of days, or "Less than a day". A wait is a length,
// not a date, so it never says "Today".
function waitLabel(received, asOf) {
  const days = daysBetween(received, asOf);
  return days <= 0 ? 'Less than a day' : countLabel(days, 'day');
}

// A schedule's clock time ("16:30") as every screen says a time: "4:30 PM".
function clock(time) {
  const [hour, minute] = String(time).split(':').map(Number);
  return clockTime(`${hour}:${String(minute).padStart(2, '0')}`);
}

function endTime(visit) {
  const [hour, minute] = String(visit.time).split(':').map(Number);
  const total = hour * 60 + minute + (visit.duration_min || 0);
  return `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function countLabel(count, singular, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}

// A count as it is said in a sentence: words up to twelve, figures beyond.
function countWord(count) {
  return NUMBER_WORDS[count] ?? String(count);
}

function capitalize(words) {
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function listPhrase(parts) {
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}` : parts.join('');
}

function patientNames(state) {
  return new Map((state.queue ?? []).map((task) => [task.patient_id, String(task.display_name ?? task.patient_id)]));
}

function known(items, names) {
  return items.filter((item) => names.has(item.patient_id));
}

// The visits on her schedule: each patient's on the panel, and the test visit with Aleron's
// team (testVisit.js), which has no patient and is named by who it is with.
function onSchedule(visits, names) {
  return visits.filter((visit) => visit.team || names.has(visit.patient_id));
}

function whoOf(visit, names) {
  return visit.team ? visit.who : names.get(visit.patient_id);
}

function byTime(a, b) {
  return `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`);
}

export function availableWorkspaceSections(preview) {
  return preview ? WORKSPACE_SECTIONS.map(([id]) => id) : ['panel'];
}

export function resolveWorkspaceSection(requested, preview) {
  const available = availableWorkspaceSections(preview);
  return available.includes(requested) ? requested : available[0];
}


const SEARCH_GLYPH = '<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>';

// The dashboard rail's search: a field under the logo that finds a patient on her panel by
// name. As she types, the patients whose names match are listed under it, each with their next
// visit and what is waiting; choosing one opens their chart (data-open-patient, wired where
// every such control is). Every patient is in the list from the start and the typing only shows
// or hides them (main.js, attachRailSearch), so nothing is fetched. Drawn in, it is its glyph,
// which opens the rail and puts her in the field.
export function railSearchHTML(state, { esc }) {
  const preview = state.workspacePreview ?? null;
  const names = patientNames(state);
  const initials = (name) => { const parts = String(name).trim().split(/\s+/).filter(Boolean); return (parts.length > 1 ? [parts[0], parts.at(-1)] : parts).map((part) => part[0]).join('').toUpperCase(); };
  const waitingFor = (patientId) => (preview ? preview.inbox.filter((item) => item.patient_id === patientId).length : 0);
  const options = [...names.entries()].map(([patientId, name], index) => {
    const summary = workspacePatientSummary(preview, patientId);
    const next = summary && summary.nextVisit !== 'Not scheduled' ? `Next visit ${summary.nextVisit}` : 'No visit scheduled';
    const waiting = waitingFor(patientId);
    const line = preview ? `${next} · ${waiting ? `${countLabel(waiting, 'item')} waiting` : 'Nothing waiting'}` : '';
    return `<button type="button" role="option" id="rail-search-option-${index}" aria-selected="false" class="rail-switcher-option rail-search-option" data-open-patient="${esc(patientId)}" data-search-name="${esc(name.toLowerCase())}" tabindex="-1" hidden><span class="rail-switcher-mark" aria-hidden="true">${esc(initials(name))}</span><span class="rail-switcher-copy"><strong>${esc(name)}</strong>${line ? `<small>${esc(line)}</small>` : ''}</span></button>`;
  }).join('');
  return `<div class="rail-search" data-rail-search>
  <label class="rail-search-field">${SEARCH_GLYPH}<input type="search" class="amd-input rail-search-input" data-rail-search-input role="combobox" aria-expanded="false" aria-controls="rail-search-results" aria-autocomplete="list" aria-label="Search patients" placeholder="Search patients" autocomplete="off" spellcheck="false" /></label>
  <button type="button" class="rail-search-button" data-rail-search-open data-rail-tip="Search patients" aria-label="Search patients">${SEARCH_GLYPH}</button>
  <div class="rail-search-results" id="rail-search-results" data-theme="day" role="listbox" aria-label="Patients" data-rail-search-results hidden>${options}<p class="rail-search-empty" data-rail-search-empty hidden>No patient on your panel matches.</p></div>
</div>`;
}

// A visit is ahead when it is scheduled and its start has not come.
function ahead(visit, preview) {
  return visit.status === 'scheduled' && `${visit.date}T${visit.time}` > `${preview.asOf}T${preview.asOfTime ?? '00:00'}`;
}

// A visit still counts as the patient's next one while it is under way or its time is running:
// the Panel must not say "Not scheduled" of a visit the alert says has started.
function aheadOrUnderWay(visit, preview) {
  if (visit.status === 'in_progress' || ahead(visit, preview)) return true;
  if (visit.status !== 'scheduled' || visit.date !== preview.asOf) return false;
  const [hours, minutes] = String(visit.time).split(':').map(Number);
  const [nowHours, nowMinutes] = String(preview.asOfTime ?? '00:00').split(':').map(Number);
  return hours * 60 + minutes + (Number(visit.duration_min) || 0) > nowHours * 60 + nowMinutes;
}

export function workspacePatientSummary(preview, patientId) {
  if (!preview) return null;
  const next = preview.visits
    .filter((visit) => visit.patient_id === patientId && aheadOrUnderWay(visit, preview))
    .sort(byTime)[0];
  const waiting = preview.inbox.filter((item) => item.patient_id === patientId).length;
  return {
    // A date label says the date, never "Today": "Nov 19, 10:30 AM", as a brief names its visit.
    nextVisit: next ? `${shortDay(next.date, { now: toDate(preview.asOf) ?? new Date() })}, ${clock(next.time)}` : 'Not scheduled',
    waiting: waiting ? countLabel(waiting, 'item') : 'Nothing',
    // The Panel's row (Nov 30): the visit's day, its time and what it is, apart; the count waiting.
    next: next ? { today: next.date === preview.asOf, day: shortDay(next.date, { now: toDate(preview.asOf) ?? new Date() }), time: clock(next.time), title: encounterTitle(next.visit_type, next.modality) } : null,
    waitingCount: waiting
  };
}

// The inbox has one idea: which patients are waiting on the physician, and for how
// long. Each patient appears once, with everything waiting listed oldest first.
function waitingByPatient(preview, names) {
  const byPatient = new Map();
  for (const item of known(preview.inbox, names)) {
    if (!byPatient.has(item.patient_id)) byPatient.set(item.patient_id, []);
    byPatient.get(item.patient_id).push(item);
  }
  return [...byPatient.entries()]
    .map(([patientId, items]) => {
      const sorted = [...items].sort((a, b) => a.received.localeCompare(b.received));
      return { patientId, name: names.get(patientId), items: sorted, since: sorted[0].received };
    })
    .sort((a, b) => a.since.localeCompare(b.since) || a.name.localeCompare(b.name));
}

function greeting(preview) {
  if (!preview.physician) return 'Kara AI';
  const hour = preview.asOfTime ? Number(preview.asOfTime.slice(0, 2)) : null;
  const salutation = hour === null ? 'Welcome' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  return `${salutation}, Dr. ${preview.physician.familyName}`;
}

function openAttributes(item, esc) {
  return `${item.kind === 'visit_summary' ? 'data-open-pane="summary" ' : ''}data-open-patient="${esc(item.patient_id)}"${item.open_tab ? ` data-open-tab="${esc(item.open_tab)}"` : ''}${item.open_view ? ` data-open-view="${esc(item.open_view)}"` : ''}`;
}

function screenHead(title, line, esc) {
  return `<header class="screen-head"><div><h1>${esc(title)}</h1>${line ? `<p>${esc(line)}</p>` : ''}</div></header>`;
}

// What a visit is, named as an encounter is everywhere, and how long.
function visitDetail(visit) {
  return `${encounterTitle(visit.visit_type, visit.modality)} · ${visit.duration_min} min`;
}

// The moment the schedule was read, for what the clock decides on first drawing; the
// ticking clock (main.js) keeps it current after that.
function previewNow(preview) {
  const at = new Date(`${preview.asOf}T${preview.asOfTime ?? '00:00'}`);
  return Number.isNaN(at.getTime()) ? new Date() : at;
}

// A visit can be gone into until it is over. A video visit is joined: with a link from
// the scheduling feed the control opens that room and the chart; without one the visit
// runs in the app, beside the chart, with its time, orders and note.
function canJoin(visit) {
  return !VISIT_OVER.includes(visit.status);
}

// Under the way to join, the quiet way to check her camera and microphone first. It lines
// up as the quiet row below it does (.ws-sheet-change): its words on the Join button's edge.
function checkControl(visit, esc) {
  return `<button type="button" class="ws-visit-check amd-button" data-variant="tertiary" data-size="compact" data-check-visit="${esc(visit.visit_id)}">${VISIT_GLYPHS.check}Check camera and microphone</button>`;
}

// A visit for today whose time passed without its being joined can be marked a no-show in
// one step. While its time runs the patient is shown as waiting, so it is not offered then:
// the sheet never says the patient is waiting and offers a no-show at once.
export const MARK_NO_SHOW = 'Mark as no-show';
function noShowControl(visit, preview, esc) {
  if (visit.team || visit.status !== 'not_started' || visit.date !== preview.asOf) return '';
  return `<button type="button" class="amd-button" data-variant="tertiary" data-visit-noshow="${esc(visit.visit_id)}">${MARK_NO_SHOW}</button>`;
}

// A no-show marked by a slip is taken back here.
function undoControl(visit, esc) {
  return visit.status === 'no_show' && visit.change?.kind === 'no_show'
    ? `<div class="ws-sheet-change"><button type="button" class="amd-button" data-variant="tertiary" data-visit-noshow-undo="${esc(visit.visit_id)}">Undo</button></div>`
    : '';
}

// A visit can be moved or cancelled until it is under way or over.
function canChange(visit) {
  return Boolean(visit.visit_id) && ['scheduled', 'not_started'].includes(visit.status);
}

const TOLD_BY_WORDS = { message: 'message', email: 'email' };

// What became of a visit she moved or cancelled, and that the patient was told. Said
// plainly once it is done; afterwards the sheet says where it was and when they were told.
// For the test visit it is Aleron's team who was told, by Aleron's own scheduling.
function changeSentence(visit, firstName, { done = false } = {}) {
  const change = visit.change;
  if (!change) return '';
  // A no-show: Aleron's team was told, to follow up with the patient.
  if (change.kind === 'no_show') {
    const told = clockTime(change.told_at);
    return `Aleron’s team was notified${told ? ` at ${told}` : ''} to follow up.`;
  }
  const how = listPhrase((change.told_by ?? []).map((way) => TOLD_BY_WORDS[way]).filter(Boolean)) || 'message';
  const by = visit.team ? '' : ` by ${how}`;
  const who = visit.team ? visit.who : firstName;
  if (done) {
    const what = change.kind === 'moved' ? `Moved to ${weekdayDate(visit.date)}, ${clock(visit.time)}.` : 'Cancelled.';
    return `${what} ${who} was told${by}.`;
  }
  const told = clockTime(change.told_at);
  const was = change.kind === 'moved' ? `Moved from ${weekdayDate(change.from_date)}, ${clock(change.from_time)}. ` : '';
  return `${was}${who} was told${by}${told ? ` at ${told}` : ''}.`;
}

// Moving a visit: a day among the next she is available, then an open time on it, from her
// hours, her time off and her other visits with their chart review.
function rescheduleBody(state, preview, visit, esc) {
  const days = openDays({
    from: preview.asOf,
    availability: normalizeAvailability(state.availability),
    timeOff: normalizeTimeOff(state.timeOff),
    visits: preview.visits,
    duration: visit.duration_min,
    review: visit.review_min,
    exclude: visit.visit_id,
    now: { date: preview.asOf, time: preview.asOfTime ?? '00:00' }
  });
  const pick = state.visitMove ?? {};
  const day = days.find((entry) => entry.date === pick.date) ?? null;
  const time = day?.times.includes(pick.time) ? pick.time : null;
  if (!days.length) {
    return `<p class="ws-sheet-ask">There is no open time in your hours for this visit.</p>
      <div class="ws-sheet-actions"><button type="button" class="amd-button" data-variant="tertiary" data-visit-sheet-back>Back</button></div>`;
  }
  const dayButtons = days.map((entry) => {
    const { month, day: date, weekday } = dateParts(entry.date);
    const label = entry.date === preview.asOf ? 'Today' : WEEKDAYS[weekday].slice(0, 3);
    return `<button type="button" data-visit-move-day="${entry.date}" aria-pressed="${entry.date === day?.date}" aria-label="${esc(entry.date === preview.asOf ? `Today, ${weekdayDate(entry.date)}` : weekdayDate(entry.date))}"><span>${label}</span><strong>${esc(`${MONTHS[month - 1].slice(0, 3)} ${date}`)}</strong></button>`;
  });
  const times = day
    ? `<div class="ws-move-part"><h3 id="ws-move-time">Time</h3><div class="ws-move-times" role="group" aria-labelledby="ws-move-time">${day.times.map((entry) => `<button type="button" data-visit-move-time="${entry}" aria-pressed="${entry === time}">${esc(clock(entry))}</button>`).join('')}</div></div>`
    : '';
  return `<div class="ws-sheet-move">
      <div class="ws-move-part"><h3 id="ws-move-day">Day</h3><div class="ws-move-days" role="group" aria-labelledby="ws-move-day">${dayButtons.join('')}</div></div>
      ${times}
    </div>
    <div class="ws-sheet-actions"><button type="button" class="amd-button" data-variant="primary" data-visit-move${time ? '' : ' disabled'}>Move visit</button><button type="button" class="amd-button" data-variant="tertiary" data-visit-sheet-back>Back</button></div>`;
}

// Cancelling a visit asks once more, by the visit's own type and patient, with room for a
// line to the patient.
function cancelBody(state, visit, name, esc) {
  // The test visit has no patient to write to: it asks once and no more.
  if (visit.team) {
    return `<div class="ws-sheet-cancel"><p class="ws-sheet-ask">${esc(`Cancel this ${visit.visit_type.toLowerCase()} with ${visit.who}?`)}</p></div>
    <div class="ws-sheet-actions"><button type="button" class="amd-button" data-variant="hazard" data-visit-cancel-confirm>Cancel visit</button><button type="button" class="amd-button" data-variant="tertiary" data-visit-keep>Keep visit</button></div>`;
  }
  const first = name.split(' ')[0];
  return `<div class="ws-sheet-cancel">
      <p class="ws-sheet-ask">${esc(`Cancel this ${visit.visit_type.toLowerCase()} with ${name}?`)}</p>
      <label class="ws-sheet-note"><span>${esc(`Note to ${first} (optional)`)}</span><input class="amd-input" type="text" maxlength="200" autocomplete="off" value="${esc(state.visitCancelNote ?? '')}" data-visit-cancel-note></label>
    </div>
    <div class="ws-sheet-actions"><button type="button" class="amd-button" data-variant="hazard" data-visit-cancel-confirm>Cancel visit</button><button type="button" class="amd-button" data-variant="tertiary" data-visit-keep>Keep visit</button></div>`;
}

const VISIT_GLYPHS = {
  day: '<svg class="ws-visit-glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>',
  time: '<svg class="ws-visit-glyph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/></svg>',
  video: '<svg class="ws-visit-glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6.5" width="12" height="11" rx="2.5"/><path d="m15.5 10.5 5-3v9l-5-3"/></svg>',
  check: '<svg class="ws-visit-glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5v3"/></svg>'
};

// A visit opened from the calendar. It reads in the order she needs it: who the visit is with
// and what kind it is (the title); whether they are waiting now (the one live signal, gold);
// when it is and where it stands; then what to do, the way in first and widest, the chart beside it, the
// camera check under them, and moving or cancelling it, quietly, under a hairline.
function visitSheet(state, preview, names, esc) {
  const visit = preview?.visits.find((candidate) => candidate.visit_id && candidate.visit_id === state.visitSheet);
  if (!visit) return '';
  const name = whoOf(visit, names);
  const first = String(name ?? '').split(' ')[0];
  const parts = String(name ?? '').trim().split(/\s+/).filter(Boolean);
  const initials = (parts.length > 1 ? [parts[0], parts.at(-1)] : parts).map((part) => part[0]).join('').toUpperCase();
  const mode = ['reschedule', 'cancel', 'done'].includes(state.visitSheetMode) ? state.visitSheetMode : null;
  const status = VISIT_STATUS_LABELS[visit.status] ?? '';
  const flagged = FLAGGED_VISIT_STATUSES.includes(visit.status);
  // "Wednesday, November 25" and "6:45 PM to 7:45 PM": a date label says the date, never "Today".
  const facts = `<ul class="ws-visit-facts">
      <li>${VISIT_GLYPHS.day}<span>${esc(longDate(visit.date))}</span></li>
      <li>${VISIT_GLYPHS.time}<span>${esc(`${clock(visit.time)} to ${clock(endTime(visit))}`)}<span class="ws-visit-quiet">${esc(` · ${visit.duration_min} min`)}</span></span></li>
      <li>${VISIT_GLYPHS.video}<span>By video<span class="ws-visit-quiet"> · </span><span class="ws-visit-status${flagged ? ' is-flag' : ''}">${esc(status)}</span></span></li>
    </ul>`;
  const told = visit.change ? `<p class="ws-visit-note">${esc(changeSentence(visit, visit.team ? name : first))}</p>` : '';
  const quiet = (controls) => (controls ? `<div class="ws-sheet-change">${controls}</div>` : '');
  let body;
  if (mode === 'done' && visit.change) {
    body = `<p class="ws-sheet-done" role="status">${esc(changeSentence(visit, first, { done: true }))}</p>`;
  } else if (mode === 'reschedule' && canChange(visit)) {
    body = rescheduleBody(state, preview, visit, esc);
  } else if (mode === 'cancel' && canChange(visit)) {
    body = cancelBody(state, visit, name, esc);
  } else if (visit.team) {
    // The test visit with Aleron's team: joined like a video visit with a patient, with no
    // chart to open and nothing waiting.
    const join = canJoin(visit) ? `<button type="button" class="ws-sheet-join amd-button" data-variant="primary" data-join-visit="${esc(visit.visit_id)}">Join</button>` : '';
    const change = canChange(visit)
      ? '<button type="button" class="amd-button" data-variant="tertiary" data-size="compact" data-visit-reschedule>Reschedule</button><button type="button" class="amd-button" data-variant="tertiary" data-size="compact" data-visit-cancel>Cancel visit</button>'
      : '';
    body = `${told}
      ${join || change ? `<div class="ws-visit-foot">${join ? `<div class="ws-sheet-actions">${join}</div>${checkControl(visit, esc)}` : ''}${quiet(change)}</div>` : ''}`;
  } else {
    // A visit that ended early, its note unsigned and its time not passed, is rejoined in the
    // same encounter (main.js marks it `rejoin`).
    const join = visit.rejoin && !visit.join_url
      ? `<button type="button" class="ws-sheet-join amd-button" data-variant="primary" data-join-visit="${esc(visit.visit_id)}">Rejoin visit</button>`
      : !canJoin(visit) ? '' : visit.join_url
      ? `<a class="ws-sheet-join amd-button" data-variant="primary" href="${esc(visit.join_url)}" target="_blank" rel="noopener" ${openAttributes(visit, esc)}>Join video visit</a>`
      : `<button type="button" class="ws-sheet-join amd-button" data-variant="primary" data-join-visit="${esc(visit.visit_id)}">Join video visit</button>`;
    // Without a way in, the chart is the thing to do, so it takes the fill.
    const openChart = `<button type="button" class="amd-button" data-variant="${join ? 'secondary' : 'primary'}" ${openAttributes(visit, esc)}>Open chart</button>`;
    const change = canChange(visit)
      ? `<button type="button" class="amd-button" data-variant="tertiary" data-size="compact" data-visit-reschedule>Reschedule</button><button type="button" class="amd-button" data-variant="tertiary" data-size="compact" data-visit-cancel>Cancel visit</button>${noShowControl(visit, preview, esc)}`
      : '';
    const undo = canChange(visit) ? '' : undoControl(visit, esc);
    body = `${told}
      <div class="ws-visit-foot">
        <div class="ws-sheet-actions">${join}${openChart}</div>
        ${join && !visit.join_url && !visit.rejoin ? checkControl(visit, esc) : ''}
        ${quiet(change)}${undo}
      </div>`;
  }
  const title = visit.team ? visit.visit_type : name;
  const kind = visit.team ? `With ${name}` : encounterTitle(visit.visit_type, visit.modality);
  const live = !mode && canJoin(visit) && !visit.rejoin ? waitingView(visit, name, previewNow(preview), { esc, className: 'ws-sheet-told ws-visit-live' }) : '';
  return `<div class="ws-sheet-scrim" data-visit-sheet-close>
    <section class="ws-sheet ws-visit" role="dialog" aria-modal="true" aria-labelledby="ws-sheet-title">
      <header class="ws-visit-head">
        <span class="ws-visit-avatar" aria-hidden="true">${esc(initials)}</span>
        <div class="ws-visit-who"><h2 id="ws-sheet-title">${esc(title)}</h2><p>${esc(kind)}</p></div>
        <button type="button" class="ws-sheet-close amd-button" data-variant="tertiary" data-size="compact" data-shape="icon" data-visit-sheet-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </header>
      ${live}
      ${facts}
      ${body}
    </section>
  </div>`;
}

// The Inbox (Nov 30): a card to each patient waiting. Its head is the patient (portrait or
// initials, name, how many things wait and since when) with the wait as a status, gold once it
// passes two weeks; it opens the chart. Under it, each thing waiting is a row (its mark, what it
// is, its kind and the day it came in) that opens it where it is kept.
const WAITING_WORDS = { draft_plan: 'Draft plan', lab_result: 'Lab result', genetics_result: 'Genetics result', question: 'Question', visit_summary: 'Visit summary', unsigned_note: 'Note to sign', result: 'Result' };
const WAITING_ICONS = { draft_plan: 'notes', lab_result: 'orders', genetics_result: 'orders', question: 'patient-chat', visit_summary: 'encounters', unsigned_note: 'notes', result: 'orders' };
const LONG_WAIT_DAYS = 14;
const ROW_ARROW = '<svg class="ws-inbox-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>';
function waitingRow(entry, preview, esc) {
  const days = daysBetween(entry.since, preview.asOf);
  const portrait = preview.portraits?.[entry.patientId];
  const parts = String(entry.name).trim().split(/\s+/).filter(Boolean);
  const initials = (parts.length > 1 ? [parts[0], parts.at(-1)] : parts).map((part) => part[0]).join('').toUpperCase();
  const mark = `<span class="ws-inbox-mark" aria-hidden="true">${portrait ? `<img src="${esc(portrait)}" alt="" />` : esc(initials)}</span>`;
  const count = entry.items.length;
  const items = entry.items.map((item) => {
    const kind = WAITING_WORDS[item.kind] ?? 'Waiting';
    const what = String(item.summary).replace(/\s+resulted\.?$/i, '');
    return `<li><button type="button" class="ws-inbox-item" ${openAttributes(item, esc)}><span class="ws-inbox-tile">${sectionIcon(WAITING_ICONS[item.kind] ?? 'notes', 'ws-inbox-icon')}</span><span class="ws-inbox-what">${esc(what)}</span><span class="ws-inbox-line">${esc(`${kind} · ${shortDate(item.received, preview.asOf)}`)}</span>${ROW_ARROW}</button></li>`;
  }).join('');
  return `<li class="ws-inbox-card">
    <button type="button" class="ws-inbox-patient" ${openAttributes(entry.items[0], esc)}>${mark}<span class="ws-inbox-who"><strong>${esc(entry.name)}</strong><small>${esc(`${count} ${count === 1 ? 'thing' : 'things'} waiting · since ${shortDate(entry.since, preview.asOf)}`)}</small></span><span class="rec-status is-${days >= LONG_WAIT_DAYS ? 'due' : 'open'} ws-inbox-wait">${esc(`Waiting ${waitLabel(entry.since, preview.asOf).toLowerCase()}`)}</span></button>
    <ul class="ws-inbox-items">${items}</ul>
  </li>`;
}

// The page opens on a brief. The Calendar and the Inbox are one step away on the rail, so
// it does not list what they hold: it says where the day stands in a few sentences. Each sentence
// restates the schedule or the inbox and concludes nothing. It is read, not clicked: the rail
// is one step from everything it names.

// What is waiting for one patient, named by kind, oldest first. A kind the view does not
// know leaves a count.
function waitingThings(items, esc) {
  if (!items.length) return '';
  if (items.some((item) => !WAITING_KINDS[item.kind])) {
    return esc(`${countWord(items.length)} ${items.length === 1 ? 'item' : 'items'}`);
  }
  const kinds = new Map();
  for (const item of items) kinds.set(item.kind, [...(kinds.get(item.kind) ?? []), item]);
  return listPhrase([...kinds].map(([kind, group]) => {
    const [one, several] = WAITING_KINDS[kind];
    return esc(group.length === 1 || one === several ? one : `${countWord(group.length)} ${several}`);
  }));
}

// A time of day in a sentence, held together so it never breaks across two lines.
function briefTime(time) {
  return clock(time).replace(' ', '\u00a0');
}

// The day: the visit in progress (only while its encounter is), the one that comes next with
// what is waiting for that patient, and how many follow. Before anything has begun the day
// is stated whole.
function dayBrief(visits, preview, names, esc) {
  if (!visits.length) return 'You have no visits today.';
  const coming = visits.filter((visit) => ahead(visit, preview));
  const current = visits.find((visit) => visit.status === 'in_progress');
  // A visit whose time has come and that has not begun: it is the one to join now.
  const due = current ? null : visits.find((visit) => visit.status === 'scheduled' && !ahead(visit, preview));
  const next = coming[0];
  if (!current && !due && !next) {
    const missed = visits.filter((visit) => visit.status === 'not_started').length;
    if (!missed) return 'Your visits for today are complete.';
    if (visits.length === 1) return "Today's visit was not started.";
    if (missed === visits.length) return `None of today's ${countWord(visits.length)} visits were started.`;
    return `${capitalize(countWord(missed))} of today's ${countWord(visits.length)} visits ${missed === 1 ? 'was' : 'were'} not started.`;
  }
  const patient = (visit) => esc(whoOf(visit, names));
  const calendar = (label) => esc(label);
  const whole = coming.length === visits.length && visits.length > 1;
  const sentences = [];
  if (whole) sentences.push(`You have ${calendar(`${countWord(visits.length)} visits`)} today.`);
  if (current) sentences.push(`You are in a visit with ${patient(current)} until ${briefTime(endTime(current))}.`);
  // An introductory call is named for what it is: it is prepared for and held differently.
  // So is the test visit with Aleron's team.
  const introductory = (visit) => visit.visit_type === 'Introductory call';
  const named = (visit) => (visit.team ? 'test visit' : introductory(visit) ? 'introductory call' : '');
  if (due) {
    const how = VISIT_HOW[due.modality];
    const kind = named(due) || (how ? `${how} visit` : 'visit');
    sentences.push(`Your ${kind} with ${patient(due)} began at ${briefTime(due.time)}.`);
  }
  if (next) {
    const how = VISIT_HOW[next.modality];
    const when = `${how ? `by ${how} ` : ''}at ${briefTime(next.time)}`;
    const things = waitingThings(preview.inbox.filter((item) => item.patient_id === next.patient_id).sort((a, b) => a.received.localeCompare(b.received)), esc);
    const has = things ? `has ${things} waiting on you` : '';
    const article = (visit) => (named(visit) ? `${named(visit) === 'test visit' ? 'a' : 'an'} ${named(visit)}` : '');
    if (current || due) sentences.push(`${patient(next)} is next${named(next) ? `, for ${article(next)}` : ''} ${when}${has ? ` and ${has}` : ''}.`);
    else sentences.push(`${whole ? 'The first is' : 'Your next visit is'} ${named(next) ? `${article(next)} ` : ''}${when} with ${patient(next)}${has ? `, who ${has}` : ''}.`);
    const more = coming.length - 1;
    if (!whole && more) sentences.push(`${calendar(`${capitalize(countWord(more))} more ${more === 1 ? 'visit' : 'visits'}`)} ${more === 1 ? 'follows' : 'follow'}.`);
  }
  // Plain sentences only: a visit is joined from the Calendar or from the alert as it starts.
  return sentences.join(' ');
}

// On a day with no visit with a patient (the test visit with Aleron's team is not one), one
// sentence says what the next day in the coming week that has them holds: how many visits,
// and the first, named by its type of visit as the day's own sentences name it. A cancelled
// visit is not counted. With none in the coming week it says nothing.
function aheadBrief(visits, preview, names, esc) {
  for (let offset = 1; offset <= AHEAD_DAYS; offset += 1) {
    const date = addDays(preview.asOf, offset);
    const day = visits.filter((visit) => !visit.team && visit.date === date && visit.status !== 'cancelled').sort(byTime);
    if (!day.length) continue;
    const first = day[0];
    const type = encounterTitle(first.visit_type, first.modality).toLowerCase();
    const visit = `${/^[aeiou]/.test(type) ? 'an' : 'a'} ${esc(type)} at ${briefTime(first.time)} with ${esc(whoOf(first, names))}`;
    const when = offset === 1 ? 'Tomorrow' : `On ${WEEKDAYS[dateParts(date).weekday]}`;
    return day.length === 1
      ? `${when} you have one visit, ${visit}.`
      : `${when} you have ${countWord(day.length)} visits, the first ${visit}.`;
  }
  return '';
}

// Who is waiting: how many patients, and who has waited longest.
function waitingBrief(waiting, preview, esc) {
  if (!waiting.length) return 'Nothing is waiting on you.';
  const person = (entry) => esc(entry.name);
  const days = daysBetween(waiting[0].since, preview.asOf);
  const wait = days > 0 ? `${countWord(days)} ${days === 1 ? 'day' : 'days'}` : '';
  if (waiting.length === 1) return wait ? `${person(waiting[0])} has been waiting on you for ${wait}.` : `${person(waiting[0])} is waiting on you.`;
  const count = `${esc(`${capitalize(countWord(waiting.length))} patients`)} are waiting on you.`;
  if (!wait) return count;
  const longest = waiting.filter((entry) => entry.since === waiting[0].since);
  if (longest.length === 1) return `${count} ${person(longest[0])} has waited longest, ${wait}.`;
  if (longest.length === 2 && waiting.length > 2) return `${count} ${person(longest[0])} and ${person(longest[1])} have waited longest, ${wait}.`;
  return `${count} The longest wait is ${wait}.`;
}

// How much new research the page lists under the heads-up, said once in it. Nothing listed,
// nothing said.
function researchBrief(preview) {
  const count = (preview.research ?? []).slice(0, HOME_RESEARCH_LIMIT).length;
  if (!count) return '';
  return count === 1 ? 'There is one new piece of research.' : `There are ${countWord(count)} new pieces of research.`;
}

// New research follows the brief: what was found and in whom, where it is reported and
// when. Each item opens its source.
function researchSection(preview, esc) {
  const items = (preview.research ?? []).slice(0, HOME_RESEARCH_LIMIT);
  if (!items.length) return '';
  return `<section class="home-research" aria-labelledby="home-research-title">
      <h2 id="home-research-title">New research</h2>
      <ul>${items.map((item) => `<li><a href="${esc(item.url)}" target="_blank" rel="noopener"><strong>${esc(item.headline)}</strong>${item.detail ? `<span>${esc(item.detail)}</span>` : ''}<small>${esc(`${item.source} · ${shortDate(item.date, preview.asOf)}`)}</small></a></li>`).join('')}</ul>
    </section>`;
}

// The page is Kara's, as her tab is in a chart. Her picture is shown once, beside the
// headline, and nothing under it repeats her name: there is one other party here. The
// line to ask her stays at the foot of the window, where it sits in a chart, and what was
// asked and answered gathers above it, the physician's words in a bubble on the right and
// hers plain. What is said aloud joins the same conversation as it is said. The
// conversation belongs to the dashboard and lasts the day. The line and its one button are
// in karaComposer.js.
const KARA_ASK_LABEL = 'Ask Kara about your day or your panel';

function karaThread(state, esc) {
  const turns = Array.isArray(state.karaThread) ? state.karaThread : [];
  const live = (state.karaVoice?.live ?? []).filter((entry) => String(entry.text ?? '').trim());
  if (!turns.length && !live.length && !state.karaPending) return '';
  const turn = (who, body, extra = '', attributes = '') => `<article class="home-turn is-${who}${extra}"${attributes} aria-label="${who === 'kara' ? 'Kara AI' : 'You'}">${body}</article>`;
  const said = turns.map((entry) => turn(entry.role === 'kara' ? 'kara' : 'physician', `<p>${esc(entry.text)}</p>`));
  for (const entry of live) said.push(turn(entry.role === 'kara' ? 'kara' : 'physician', `<p>${esc(entry.text)}</p>`, '', ` data-kara-live="${esc(entry.key)}"`));
  if (state.karaPending) said.push(turn('kara', '<p aria-label="Kara is answering"><span class="ai-working-dots" aria-hidden="true"><span></span><span></span><span></span></span></p>', ' is-pending'));
  return `<div class="home-thread" aria-live="polite">${said.join('')}</div>`;
}

function karaAsk(state, esc) {
  // The dock is the strip of page ground the box rides on at the foot of the window.
  if (voiceLive(state.karaVoice)) return `<div class="home-ask-dock">${voiceBarHTML(state.karaVoice, { lineClass: 'home-ask' })}</div>`;
  const draft = state.karaDraft ?? '';
  const action = composerAction({ text: draft, answering: state.karaPending, canTalk: state.karaCanTalk });
  const waiting = state.karaPending ? ' disabled' : '';
  return `<div class="home-ask-dock"><form class="home-ask" data-kara-ask>
      <input class="amd-input" type="text" name="question" data-kara-question value="${esc(draft)}" placeholder="${KARA_ASK_LABEL}" aria-label="${KARA_ASK_LABEL}" autocomplete="off" maxlength="2000"${waiting}>
      ${composerButtonHTML(action, { text: draft })}
    </form>${composerProblemHTML(state.karaProblem, esc)}</div>`;
}

// The heads-up: how many visits today and the first (or the one under way and the next), how
// many patients are waiting, how much new research. It is assembled here from the schedule,
// the inbox and the research list, so its counts and times are the ones the rail, the
// Calendar and the list show at this moment; sentences written earlier in the day
// (state.karaMorningBrief) are not printed. A cancelled visit is not part of the day.
function homeView(state, preview, names, esc) {
  const scheduled = onSchedule(preview.visits, names);
  const visits = scheduled.filter((visit) => visit.date === preview.asOf && visit.status !== 'cancelled').sort(byTime);
  const ahead = visits.some((visit) => !visit.team) ? '' : aheadBrief(scheduled, preview, names, esc);
  const research = researchBrief(preview);
  return `<section class="screen-frame ws-screen home" data-workspace-view="home">
    <header class="home-hero">
      <img class="ai-persona-avatar" src="assets/images/kara-persona.jpg" alt="Kara AI" width="64" height="64" decoding="async">
      <div>
        <p class="home-date">${esc(longDate(preview.asOf))}</p>
        <h1 class="home-greeting">${esc(greeting(preview))}</h1>
      </div>
      ${karaSettingsButtonHTML()}
    </header>
    <div class="home-kara-says">
      <div class="home-brief">
        <p>${dayBrief(visits, preview, names, esc)}${ahead ? ` ${ahead}` : ''}</p>
        <p>${waitingBrief(waitingByPatient(preview, names), preview, esc)}${research ? ` ${research}` : ''}</p>
      </div>
      ${researchSection(preview, esc)}
      ${karaThread(state, esc)}
    </div>
    ${karaAsk(state, esc)}
  </section>`;
}

function inboxView(state, preview, names, esc) {
  const waiting = waitingByPatient(preview, names);
  const line = waiting.length ? `${countLabel(waiting.length, 'patient')} waiting on you. Longest wait first.` : 'Nothing is waiting on you.';
  return `<section class="screen-frame ws-screen" data-workspace-view="inbox">
    ${screenHead('Inbox', line, esc)}
    ${waiting.length ? `<ul class="ws-inbox">${waiting.map((entry) => waitingRow(entry, preview, esc)).join('')}</ul>` : ''}
  </section>`;
}

// Calendar: her visits by day, week or month. Day and week are a time grid, in the format of
// the clinician prototype's calendar: a visit sits at its start time and is as tall as it is
// long, and the grid shows the working day and stretches to hold any visit outside it. Month
// is the month's days, Monday to Sunday, each listing its visits.
const CALENDAR_FIRST_HOUR = 8;
const CALENDAR_LAST_HOUR = 18;
// A shorter visit is still drawn this many minutes tall, so its two lines fit: who and
// when, then the type of visit.
const CALENDAR_SHORTEST_BLOCK = 30;
// A block shorter than this is drawn with tighter lines, so both still fit.
const CALENDAR_ROOMY_FROM = 45;
// From this length a chart review block has room for its words.
const CALENDAR_REVIEW_WORDS_FROM = 20;
// A day in the month lists this many visits, then how many more.
const CALENDAR_MONTH_VISITS = 3;
export const CALENDAR_VIEWS = [['day', 'Day'], ['week', 'Week'], ['month', 'Month']];
const FORWARD_GLYPH = '<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true" data-icon="forward"><path d="M9.5 6l6 6-6 6"/></svg>';
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

function minutesOf(time) {
  const [hour, minute] = String(time).split(':').map(Number);
  return hour * 60 + minute;
}

function clockAt(minutes) {
  return clock(`${Math.floor(minutes / 60)}:${minutes % 60}`);
}

// The chart review held before a visit begins.
function reviewStart(visit) {
  return Math.max(0, minutesOf(visit.time) - (visit.review_min || 0));
}

function hourLabel(hour) {
  return `${hour % 12 === 0 ? 12 : hour % 12} ${hour % 24 >= 12 ? 'PM' : 'AM'}`;
}

function weekRange(weekStart, weekEnd = addDays(weekStart, 4)) {
  const from = dateParts(weekStart);
  const to = dateParts(weekEnd);
  const month = (parts) => MONTHS[parts.month - 1].slice(0, 3);
  return `${month(from)} ${from.day}-${from.month === to.month ? '' : `${month(to)} `}${to.day}, ${to.year}`;
}

// "Thursday, Nov 19", as a moved visit's new time is said.
function weekdayDate(iso) {
  const { month, day, weekday } = dateParts(iso);
  return `${WEEKDAYS[weekday]}, ${MONTHS[month - 1].slice(0, 3)} ${day}`;
}

function mondayOf(iso) {
  return addDays(iso, -((dateParts(iso).weekday + 6) % 7));
}

function firstOfMonth(iso) {
  return `${String(iso).slice(0, 7)}-01`;
}

function shiftMonth(iso, count) {
  const { year, month } = dateParts(iso);
  return new Date(Date.UTC(year, month - 1 + count, 1)).toISOString().slice(0, 10);
}

function calendarViewOf(state) {
  return CALENDAR_VIEWS.some(([id]) => id === state.calendarView) ? state.calendarView : 'week';
}

// The day the calendar is on: the one she stepped to, or today.
function calendarAnchor(state, preview) {
  return ISO_DAY.test(String(state.calendarDate ?? '')) ? state.calendarDate : preview.asOf;
}

// Where a step of the stepper lands: a day, a week or a month on, or back to today.
export function calendarStep(view, anchor, step, today) {
  if (step === 'today' || !ISO_DAY.test(String(anchor ?? ''))) return today;
  const sign = step === 'prev' ? -1 : 1;
  if (view === 'day') return addDays(anchor, sign);
  if (view === 'month') return shiftMonth(firstOfMonth(anchor), sign);
  return addDays(mondayOf(anchor), sign * 7);
}

// Her weekly hours and time off are the availability editor's (availabilityEditor.js). The
// view leaves the place it is mounted in, after each render.
function availabilityView(tabs, esc) {
  return `<section class="screen-frame ws-screen ws-screen-wide" data-workspace-view="calendar">
    <header class="screen-head ws-cal-head"><div><h1>Calendar</h1><p>${esc('When you see patients, and when you are away.')}</p></div></header>
    ${tabs}
    <div class="ws-avail-host" data-availability-editor></div>
  </section>`;
}

// The hours of a day that are not hers to book: outside her availability or in her time
// off, joined into one stretch where they meet.
function closedRanges(availability, timeOff, date, from, to) {
  return mergeRanges([
    ...unavailableRanges(dayAvailability(availability, date), from, to),
    ...timeOffRanges(timeOff, date).map((range) => [Math.max(range.from, from), Math.min(range.to, to)])
  ]);
}

// Time off carries its reason, or "Time off", once a day.
function awayWords(timeOff, date) {
  const ranges = timeOffRanges(timeOff, date);
  if (!ranges.length) return null;
  return { from: ranges[0].from, words: ranges.find((range) => range.reason)?.reason || 'Time off' };
}

// One visit as a block on the time grid. Every block names the type of visit in full, on
// a second line under the time and the patient, so an introductory call reads apart from
// an initial visit at a glance. On the day's single column one line has room for it and
// the status too.
function visitBlock(visit, name, gridStart, esc, { wide = false, next = false, openAttributes: open, portrait = null }) {
  const type = encounterTitle(visit.visit_type, visit.modality);
  const bare = encounterTitle(visit.visit_type, null);
  const status = VISIT_STATUS_LABELS[visit.status] ?? visit.status;
  const label = `${clock(visit.time)}, ${name}, ${visitDetail(visit)}, ${status}`;
  const time = `<span class="ws-cal-time">${esc(clock(visit.time))}</span>`;
  const brief = !wide && visit.duration_min < CALENDAR_ROOMY_FROM ? ' is-brief' : '';
  // On a short block of the week grid, two lines high and a column wide, how the visit is
  // held ("by video") is its own span, so the block can leave it out rather than cut the
  // type off.
  const how = brief && type.startsWith(bare) && type !== bare ? `<span class="ws-cal-how">${esc(type.slice(bare.length))}</span>` : '';
  const kind = `<span class="ws-cal-kind">${how ? `${esc(bare)}${how}` : esc(type)}</span>`;
  // The patient's portrait (Nov 30), or initials, beside the name where the block has room.
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  const mark = brief ? '' : `<span class="ws-cal-mark" aria-hidden="true">${portrait ? `<img src="${esc(portrait)}" alt="" />` : esc((parts.length > 1 ? [parts[0], parts.at(-1)] : parts).map((part) => part[0]).join('').toUpperCase())}</span>`;
  const body = wide
    ? `${mark}<span class="ws-cal-line">${time}<strong>${esc(name)}</strong>${kind}<span class="ws-cal-state${FLAGGED_VISIT_STATUSES.includes(visit.status) ? ' is-flag' : ''}">${esc(status)}</span></span>`
    : `${mark}<span class="ws-cal-line">${time}<strong>${esc(name)}</strong></span>${kind}`;
  return `<button type="button" class="ws-cal-visit${brief} is-${esc(visit.status.replace('_', '-'))}${next ? ' is-next' : ''}" style="--at:${minutesOf(visit.time) - gridStart};--for:${Math.max(visit.duration_min, CALENDAR_SHORTEST_BLOCK)}" aria-label="${esc(label)}"${brief ? ` title="${esc(label)}"` : ''} ${visit.visit_id ? `data-visit="${esc(visit.visit_id)}"` : open}>${body}</button>`;
}

// Day and week: the time grid, a column a day.
function timeGrid(days, { availability, timeOff, scheduled, preview, names, esc, wide }) {
  const visits = scheduled.filter((visit) => days.includes(visit.date)).sort(byTime);
  // The grid runs 8 AM to 6 PM and stretches to hold her hours and every visit, with the
  // chart review held before it.
  const open = days.map((date) => dayAvailability(availability, date)).filter((day) => day.on);
  const firstHour = Math.min(CALENDAR_FIRST_HOUR, ...visits.map((visit) => Math.floor(reviewStart(visit) / 60)), ...open.map((day) => Math.floor(minutesOfDay(day.start) / 60)));
  const lastHour = Math.max(CALENDAR_LAST_HOUR, ...visits.map((visit) => Math.ceil((minutesOf(visit.time) + visit.duration_min) / 60)), ...open.map((day) => Math.ceil(minutesOfDay(day.end) / 60)));
  const hours = Array.from({ length: lastHour - firstHour }, (_, index) => firstHour + index);
  const gridStart = firstHour * 60;
  const gridEnd = lastHour * 60;
  const nowAt = preview.asOfTime ? minutesOf(preview.asOfTime) : null;
  const nowOnGrid = nowAt !== null && nowAt >= gridStart && nowAt <= gridEnd;
  // The next visit (components/CalendarVisit, is-next): today's first scheduled visit that has
  // not begun, while none is in progress. It waits on her, so its rule takes status-attention.
  const live = visits.some((visit) => visit.date === preview.asOf && visit.status === 'in_progress');
  const next = live || nowAt === null ? null : visits.find((visit) => visit.date === preview.asOf && visit.status === 'scheduled' && minutesOf(visit.time) >= nowAt) ?? null;

  const heads = days.map((date) => {
    const { day, weekday } = dateParts(date);
    const today = date === preview.asOf;
    return `<div class="ws-cal-day${today ? ' on' : ''}"${today ? ' aria-current="date"' : ''}><span>${WEEKDAYS[weekday].slice(0, 3)}</span> <strong>${day}</strong></div>`;
  });
  const columns = days.map((date) => {
    const today = date === preview.asOf;
    // The chart review held before a visit: reserved time, not something to open. It sits
    // just before its visit, on the grid and in the reading order.
    const review = (visit) => {
      if (!(visit.review_min > 0)) return '';
      const start = reviewStart(visit);
      const length = minutesOf(visit.time) - start;
      const label = `Chart review, ${clockAt(start)} to ${clock(visit.time)}, before ${names.get(visit.patient_id)}`;
      const words = length >= CALENDAR_REVIEW_WORDS_FROM ? '<span>Chart review</span>' : '';
      // Too short to hold its words, it names itself on hover.
      const title = words ? '' : ` title="${esc(label)}"`;
      return `<div class="ws-cal-review${VISIT_PAST.includes(visit.status) ? ' is-over' : ''}" style="--at:${start - gridStart};--for:${length}" role="img" aria-label="${esc(label)}"${title}>${words}</div>`;
    };
    const blocks = visits.filter((visit) => visit.date === date).map((visit) => `${review(visit)}${visitBlock(visit, whoOf(visit, names), gridStart, esc, { wide, next: visit === next, openAttributes: openAttributes(visit, esc), portrait: preview?.portraits?.[visit.patient_id] ?? null })}`);
    const now = today && nowOnGrid ? `<i class="ws-cal-now" style="--at:${nowAt - gridStart}" role="separator" aria-label="Now, ${esc(clock(preview.asOfTime))}"></i>` : '';
    // The hours outside her availability, and her time off, are shaded behind the day's visits.
    const off = closedRanges(availability, timeOff, date, gridStart, gridEnd)
      .map(([from, to]) => `<i class="ws-cal-off" style="--at:${from - gridStart};--for:${to - from}" aria-hidden="true"></i>`);
    const away = awayWords(timeOff, date);
    const awayAt = away ? Math.min(Math.max(away.from, gridStart), gridEnd - 30) - gridStart : 0;
    const awayLabel = away ? `<span class="ws-cal-away" style="--at:${awayAt}">${esc(away.words)}</span>` : '';
    return `<div class="ws-cal-col${today ? ' is-today' : ''}" role="group" aria-label="${esc(longDate(date))}">${off.join('')}${awayLabel}${blocks.join('')}${now}</div>`;
  });
  return `<div class="ws-cal${wide ? ' is-day' : ''}" style="--hours:${hours.length}${days.length === 5 ? '' : `;--days:${days.length}`}">
      <div class="ws-cal-days"><span></span>${heads.join('')}</div>
      <div class="ws-cal-grid"><div class="ws-cal-hours" aria-hidden="true">${hours.map((hour, index) => `<span style="--at:${index * 60}">${hourLabel(hour)}</span>`).join('')}</div>${columns.join('')}</div>
    </div>`;
}

// Month: Monday to Sunday, each day listing its visits by patient (the time in each one's
// title, so a name is never cut), in time order,
// a few and then how many more. A day she is not available, or is away, is quieter, and
// choosing a day opens it.
function monthGrid(anchor, { availability, timeOff, scheduled, preview, names, esc }) {
  const first = firstOfMonth(anchor);
  const month = dateParts(first).month;
  const last = addDays(shiftMonth(first, 1), -1);
  const start = mondayOf(first);
  const end = addDays(mondayOf(last), 6);
  const dates = Array.from({ length: daysBetween(start, end) + 1 }, (_, index) => addDays(start, index));
  const heads = WEEKDAYS.slice(1).concat(WEEKDAYS[0]).map((day) => `<span>${day.slice(0, 3)}</span>`);
  const cells = dates.map((date) => {
    const parts = dateParts(date);
    const visits = scheduled.filter((visit) => visit.date === date).sort(byTime);
    const away = awayWords(timeOff, date);
    const quiet = !dayAvailability(availability, date).on || wholeDayOff(timeOff, date);
    const today = date === preview.asOf;
    const shown = visits.slice(0, CALENDAR_MONTH_VISITS).map((visit) => `<li class="ws-month-visit${visit.status === 'cancelled' ? ' is-cancelled' : ''}" title="${esc(`${clock(visit.time)}, ${whoOf(visit, names)}`)}"><span class="ws-month-time">${esc(clock(visit.time))}</span><span class="ws-month-name">${esc(whoOf(visit, names))}</span></li>`);
    const more = visits.length - CALENDAR_MONTH_VISITS;
    if (more > 0) shown.push(`<li class="ws-month-more">${esc(`${more} more`)}</li>`);
    const booked = visits.filter((visit) => visit.status !== 'cancelled').length;
    const label = [longDate(date), booked ? countLabel(booked, 'visit') : 'No visits', away?.words].filter(Boolean).join(', ');
    const classes = ['ws-month-day', parts.month === month ? '' : 'is-outside', quiet ? 'is-quiet' : '', today ? 'on' : ''].filter(Boolean).join(' ');
    return `<button type="button" class="${classes}" data-calendar-day="${date}" aria-label="${esc(label)}"${today ? ' aria-current="date"' : ''}><strong class="ws-month-date">${parts.day}</strong>${away ? `<span class="ws-month-away">${esc(away.words)}</span>` : ''}${shown.length ? `<ul>${shown.join('')}</ul>` : ''}</button>`;
  });
  return `<div class="ws-month" style="--weeks:${dates.length / 7}">
      <div class="ws-month-heads" aria-hidden="true">${heads.join('')}</div>
      <div class="ws-month-grid">${cells.join('')}</div>
    </div>`;
}

function calendarView(state, preview, names, esc) {
  const availability = normalizeAvailability(state.availability);
  const timeOff = normalizeTimeOff(state.timeOff);
  const tab = state.calendarTab === 'availability' ? 'availability' : 'schedule';
  const tabs = `<nav class="model-pane-nav ws-cal-tabs amd-tabs" role="tablist" aria-label="Calendar views">${CALENDAR_TABS.map(([id, label]) => `<button type="button" role="tab" data-calendar-tab="${id}" class="${tab === id ? 'on' : ''}" aria-selected="${tab === id ? 'true' : 'false'}">${label}</button>`).join('')}</nav>`;
  if (tab === 'availability') return availabilityView(tabs, esc);

  const view = calendarViewOf(state);
  const anchor = calendarAnchor(state, preview);
  const scheduled = onSchedule(preview.visits, names);
  const context = { availability, timeOff, scheduled, preview, names, esc };
  let days;
  let range;
  let grid;
  if (view === 'month') {
    const first = firstOfMonth(anchor);
    days = Array.from({ length: daysBetween(first, addDays(shiftMonth(first, 1), -1)) + 1 }, (_, index) => addDays(first, index));
    range = `${MONTHS[dateParts(first).month - 1]} ${dateParts(first).year}`;
    grid = monthGrid(anchor, context);
  } else if (view === 'day') {
    days = [anchor];
    const { year, month, day, weekday } = dateParts(anchor);
    range = `${WEEKDAYS[weekday].slice(0, 3)}, ${MONTHS[month - 1].slice(0, 3)} ${day}, ${year}`;
    grid = timeGrid(days, { ...context, wide: true });
  } else {
    const weekStart = mondayOf(anchor);
    // Monday to Friday always; a weekend day when it is today, she is available on it or has
    // a visit.
    days = [0, 1, 2, 3, 4, 5, 6]
      .map((offset) => addDays(weekStart, offset))
      .filter((date, offset) => offset < 5 || date === preview.asOf || dayAvailability(availability, date).on || scheduled.some((visit) => visit.date === date));
    range = weekRange(weekStart, days.at(-1));
    grid = timeGrid(days, context);
  }
  // A cancelled visit stays on the calendar but is not counted.
  const booked = scheduled.filter((visit) => days.includes(visit.date) && visit.status !== 'cancelled');
  const holdsToday = view === 'week' ? mondayOf(anchor) === mondayOf(preview.asOf) : view === 'month' ? firstOfMonth(anchor) === firstOfMonth(preview.asOf) : anchor === preview.asOf;
  const todays = booked.filter((visit) => visit.date === preview.asOf).length;
  const line = holdsToday && days.includes(preview.asOf)
    ? (todays ? `${countLabel(todays, 'visit')} today.` : 'No visits today.')
    : (booked.length ? `${countLabel(booked.length, 'visit')}.` : 'No visits scheduled.');
  const unit = view === 'day' ? 'day' : view;
  const choices = `<div class="amd-segmented metric-choices ws-cal-views" role="group" aria-label="Calendar span">${CALENDAR_VIEWS.map(([id, label]) => `<button type="button" data-calendar-view="${id}" aria-pressed="${id === view}">${label}</button>`).join('')}</div>`;
  const stepper = `<div class="ws-cal-nav">${choices}<button type="button" class="ws-cal-step amd-button" data-variant="tertiary" data-shape="icon" data-calendar-step="prev" aria-label="Previous ${unit}">${BACK_GLYPH}</button><strong class="ws-cal-range">${esc(range)}</strong><button type="button" class="ws-cal-step amd-button" data-variant="tertiary" data-shape="icon" data-calendar-step="next" aria-label="Next ${unit}">${FORWARD_GLYPH}</button><button type="button" class="ws-cal-this amd-button" data-variant="tertiary" data-calendar-step="today"${holdsToday ? ' disabled' : ''}>Today</button></div>`;
  return `<section class="screen-frame ws-screen ws-screen-wide" data-workspace-view="calendar">
    <header class="screen-head ws-cal-head"><div><h1>Calendar</h1><p>${esc(line)}</p></div>${stepper}</header>
    ${tabs}
    ${grid}
  </section>`;
}

// Libraries: the references she keeps at the dashboard's level, not in a chart. One for now,
// the genetic reference for the 163 genes of the panel every member takes, embedded as tall
// as the page allows and opened where she left it (main.js keeps its place). The page carries
// its section's name as every dashboard page does (02-structure, Page header).
function librariesView(state, esc) {
  const kept = String(state.geneticReferencePlace?.search ?? '');
  const place = kept.startsWith('?') && /(?:^\?|&)embed=1(?:&|$)/.test(kept) ? kept : '?embed=1';
  return `<section class="ws-libraries" data-workspace-view="libraries" aria-labelledby="ws-libraries-title">
    <header class="screen-head"><div><h1 id="ws-libraries-title">Libraries</h1></div></header>
    <section class="instrument-panel genetics-reference" aria-label="Genetic reference">${panelHead('Genetic reference', { qualifier: 'Invitae Comprehensive Genetic Risk Panel' })}<iframe src="./genetic-reference/${esc(place)}" title="Genetic reference" data-genetic-reference="libraries"></iframe></section>
  </section>`;
}

// The app's rail: one rail on every page, so the way to anywhere is always where it was. Top to
// bottom: the head (sidebarHeadHTML: the logo, which goes Home, and the control that draws the
// rail in and out); the patient search; the workspace's sections with what waits in each; the
// patients she has opened lately, the one whose chart is open marked as where she is; and at the
// foot the visit, now or next (footHTML), and her account (railPersonHTML). A chart's own
// sections are not here: they are the chart's tabs, under its banner (dashboardApp.js).
const RECENT_LIMIT = 4;
export function appRailHTML(state, { esc, icon, active = null, currentPatient = null, currentName = '', sidebarHeadHTML = '', railPersonHTML = '', footHTML = '', slot = '' }) {
  const preview = state.workspacePreview ?? null;
  const available = availableWorkspaceSections(preview);
  const names = patientNames(state);
  if (currentPatient && !names.has(currentPatient)) names.set(currentPatient, String(currentName || currentPatient));
  const waitingCount = preview ? waitingByPatient(preview, names).length : 0;
  const visitsToday = preview ? onSchedule(preview.visits, names).filter((visit) => visit.date === preview.asOf && visit.status !== 'cancelled').length : 0;
  // The rail counts what each section holds today: patients waiting, and visits.
  const counts = {
    inbox: [waitingCount, `${countLabel(waitingCount, 'patient')} waiting`],
    calendar: [visitsToday, `${countLabel(visitsToday, 'visit')} today`]
  };
  const on = (id) => !currentPatient && active === id;
  const navItem = ([id, label, glyph]) => {
    const count = counts[id]?.[0] ? `<span class="nav-count" aria-label="${esc(counts[id][1])}">${counts[id][0]}</span>` : '';
    return `<button type="button" class="nav-item${on(id) ? ' on' : ''}" data-workspace-section="${id}"${on(id) ? ' aria-current="page"' : ''}>${icon(glyph)}${label}${count}</button>`;
  };
  const sections = WORKSPACE_SECTIONS.filter(([id]) => available.includes(id));
  const nav = sections.length > (currentPatient ? 0 : 1)
    ? `<nav aria-label="Workspace sections">${sections.map(navItem).join('')}</nav>`
    : '';
  // Recent patients: the charts she opened lately, newest first, the open one kept in the list.
  const recentIds = [...new Set([...(currentPatient ? [currentPatient] : []), ...(state.recentPatients ?? [])])].filter((id) => names.has(id)).slice(0, RECENT_LIMIT);
  const initials = (name) => { const parts = String(name).trim().split(/\s+/).filter(Boolean); return (parts.length > 1 ? [parts[0], parts.at(-1)] : parts).map((part) => part[0]).join('').toUpperCase(); };
  const recentRow = (id) => {
    const name = names.get(id);
    const portrait = preview?.portraits?.[id];
    const here = id === currentPatient;
    const mark = `<span class="rail-patient-mark" aria-hidden="true">${portrait ? `<img src="${esc(portrait)}" alt="" />` : esc(initials(name))}</span>`;
    return `<button type="button" class="nav-item rail-patient${here ? ' on' : ''}" data-open-patient="${esc(id)}"${here ? ' aria-current="page"' : ''}>${mark}${esc(name)}</button>`;
  };
  const recent = recentIds.length
    ? `<div class="rail-recent" role="group" aria-labelledby="rail-recent-label"><p class="rail-group-label" id="rail-recent-label">Recent patients</p>${recentIds.map(recentRow).join('')}</div>`
    : '';
  const search = preview ? railSearchHTML(state, { esc }) : (currentPatient ? '' : '<div class="rail-switcher"><button type="button" class="patient-directory-link" data-close-patient-directory>Current chart</button></div>');
  const kind = currentPatient ? 'chart-rail' : 'patient-directory-sidebar workspace-rail';
  const alert = nav || currentPatient ? `<div class="rail-alert" role="group" aria-label="Visit now" data-rail-visit-slot="${esc(slot)}"></div>` : '';
  return `<aside data-theme="night" class="sidebar ${kind}${railPersonHTML ? ' has-account' : ''}" aria-label="Physician workspace">${sidebarHeadHTML}${search}<div class="rail-body"><div class="sidebar-navigation">${nav}${recent}</div></div><div class="rail-foot">${alert}${footHTML}${railPersonHTML}</div></aside>`;
}

export function workspaceShellHTML(state, { esc, icon, panelHTML, railPersonHTML = '', sidebarHeadHTML = '' }) {
  const preview = state.workspacePreview ?? null;
  const active = resolveWorkspaceSection(state.workspaceSection, preview);
  const names = patientNames(state);
  const views = {
    home: () => homeView(state, preview, names, esc),
    inbox: () => inboxView(state, preview, names, esc),
    calendar: () => calendarView(state, preview, names, esc),
    panel: () => panelHTML,
    libraries: () => librariesView(state, esc)
  };
  return `<main class="dashboard-shell patient-directory-shell${state.railClosed ? ' rail-min' : ''}">
      ${appRailHTML(state, { esc, icon, active, sidebarHeadHTML, railPersonHTML })}
      <section class="main-pane">${views[active]()}</section>
      ${visitSheet(state, preview, names, esc)}
    </main>`;
}
