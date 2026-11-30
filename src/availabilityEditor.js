// The availability editor: her time zone, her weekly hours, and her time off, in that order.
// One editor serves the Calendar's Availability tab and account setup, so it holds nothing of
// the app's own state: it reads and writes the browser storage it is given (availability.js
// says where each part is kept), renders into the element it is given, binds its own events
// there, and keeps what is being typed into the row that adds time off across its redraws.
// A setting takes effect as its control is used; nothing waits on a Save button. After each
// save it calls onChange(), so a host can read the new hours.
//
// Time off is a list from the start: the blocks she has added, each with Remove, and under
// them a "+ Add time off" line, drawn as the chart's "+ New" lines are (sideRail.js). The line
// opens the row that adds one; Add puts the block in the list and closes the row, and the
// line is there for the next. Cancel closes the row and drops what was typed in it.
//
//   mountAvailabilityEditor(host, { storage, today, visits, onChange, draft })
//     -> { refresh(options), draft(), addTyped() }
//
// `today` is the physician's calendar date ("2026-11-16"); `visits` is the schedule as the
// host holds it, used only to say when time off falls over a visit that is not over.
// refresh() reads storage again and redraws when anything changed; it may be given a new
// `today` or `visits`. draft() is the row as it stands, open or not and what is typed in it,
// for a host that takes the editor down to give back as `draft` when it mounts it again.
// addTyped() keeps a block typed but not added: it adds it and says { added }, or shows what
// is wrong with it beside the row and says { problem }; with nothing typed it closes the row
// and says {}.

import { esc } from './html.js?v=html-1';
import { railNewHTML } from './sideRail.js?v=amd-1';
import {
  AVAILABILITY_DAYS,
  TIME_ZONES,
  addTimeOff,
  comingTimeOff,
  dayAvailability,
  defaultAvailability,
  physicianTimeZone,
  readStoredAvailability,
  readStoredTimeOff,
  removeTimeOff,
  setDayAvailability,
  visitsInTimeOff,
  writeStoredAvailability,
  writeStoredTimeOff,
  writeStoredTimeZone
} from './availability.js?v=availability-2';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const NUMBER_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const BLANK_DRAFT = Object.freeze({ open: false, from: '', to: '', allDay: true, start: '09:00', end: '17:00', reason: '', typed: Object.freeze({}) });
// Time off for part of a day starts from her own hours that day, or these on a day she has none.
const FALLBACK_HOURS = Object.freeze({ start: '09:00', end: '17:00' });

// The From and To times offered for part of a day: her weekly hours on the first day chosen
// (today until one is), or 9:00 AM to 5:00 PM on a day she has no hours.
export function timeOffDefaultTimes(availability, date) {
  const hours = date ? dayAvailability(availability, date) : null;
  return hours?.on ? { start: hours.start, end: hours.end } : { ...FALLBACK_HOURS };
}

// The draft with its times from her hours, keeping any time she has typed herself.
function withHourTimes(draft, availability, date) {
  const hours = timeOffDefaultTimes(availability, date);
  return { ...draft, start: draft.typed?.start ? draft.start : hours.start, end: draft.typed?.end ? draft.end : hours.end };
}

function localToday() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function clock(time) {
  const [hour, minute] = String(time).split(':').map(Number);
  return `${hour % 12 === 0 ? 12 : hour % 12}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`;
}

// "Mon, Nov 23", with the year when it is not this one.
function dayLabel(iso, today) {
  const [year, month, day] = iso.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return `${WEEKDAYS[weekday]}, ${MONTHS[month - 1]} ${day}${String(today).slice(0, 4) === String(year) ? '' : `, ${year}`}`;
}

// When time off runs, as a line of the list says it.
export function timeOffWhen(entry, today) {
  const from = dayLabel(entry.from, today);
  const to = dayLabel(entry.to, today);
  if (entry.all_day) return entry.from === entry.to ? from : `${from} to ${to}`;
  if (entry.from === entry.to) return `${from}, ${clock(entry.start)} to ${clock(entry.end)}`;
  return `${from}, ${clock(entry.start)} to ${to}, ${clock(entry.end)}`;
}

function clashLine(count) {
  if (!count) return '';
  const many = count === 1 ? 'One visit falls' : `${NUMBER_WORDS[count] ?? count} visits fall`;
  return `${many} in your time off. ${count === 1 ? 'It' : 'They'} can be moved or cancelled from your schedule.`;
}

// Whether the open row holds a block she has started: a day, a reason or a time of her own.
// Unticking All day alone is not a block.
export function draftTyped(draft) {
  return Boolean(draft?.open && (draft.from || draft.to || String(draft.reason ?? '').trim() || draft.typed?.start || draft.typed?.end));
}

// A row given back by a host, as the editor keeps one.
function restoredDraft(saved) {
  if (!saved || typeof saved !== 'object') return { ...BLANK_DRAFT };
  const text = (value, fallback) => (typeof value === 'string' ? value : fallback);
  return {
    open: saved.open === true,
    from: text(saved.from, ''),
    to: text(saved.to, ''),
    allDay: saved.allDay !== false,
    start: text(saved.start, BLANK_DRAFT.start),
    end: text(saved.end, BLANK_DRAFT.end),
    reason: text(saved.reason, ''),
    typed: { start: saved.typed?.start === true, end: saved.typed?.end === true }
  };
}

let editorCount = 0;

// The editor's markup for what is stored and what is being typed. Exported for tests.
export function availabilityEditorHTML({ zone, availability, timeOff, today, visits = [], draft = BLANK_DRAFT, problem = '', uid = 'avail' }) {
  const zoneId = `${uid}-zone`;
  const zoneField = `<div class="ws-avail-zone"><label for="${zoneId}">Time zone</label><span class="amd-select-wrap"><select class="amd-select" id="${zoneId}" data-availability-zone>${TIME_ZONES.map(([id, name]) => `<option value="${esc(id)}"${id === zone ? ' selected' : ''}>${esc(name)}</option>`).join('')}</select></span></div>`;
  const rows = AVAILABILITY_DAYS.map(([key, label]) => {
    const day = availability[key];
    const hours = day.on
      ? `<span class="ws-avail-hours"><input class="amd-input" type="time" step="900" value="${esc(day.start)}" data-availability-start="${key}" aria-label="${label} from"><span>to</span><input class="amd-input" type="time" step="900" value="${esc(day.end)}" data-availability-end="${key}" aria-label="${label} until"></span>`
      : '<span class="ws-avail-none">Unavailable</span>';
    return `<div class="ws-avail-row${day.on ? '' : ' is-off'}"><label class="ws-avail-day"><input class="amd-checkbox" type="checkbox" data-availability-day="${key}"${day.on ? ' checked' : ''}>${label}</label>${hours}</div>`;
  });
  const coming = comingTimeOff(timeOff, today);
  const list = coming.length
    ? `<ul class="ws-away-list">${coming.map((entry) => {
      const when = timeOffWhen(entry, today);
      return `<li><span class="ws-away-when">${esc(when)}</span>${entry.reason ? `<span class="ws-away-why">${esc(entry.reason)}</span>` : ''}<button type="button" class="ws-away-remove amd-button" data-variant="tertiary" data-time-off-remove="${esc(entry.id)}" aria-label="${esc(`Remove time off, ${when}`)}">Remove</button></li>`;
    }).join('')}</ul>`
    : '';
  const clash = clashLine(visitsInTimeOff(coming, visits).length);
  const time = (field, label, value) => (draft.allDay ? '' : `<input class="amd-input" type="time" step="900" value="${esc(value)}" data-time-off-field="${field}" aria-label="${label}">`);
  // Closed, the row is the one line that opens it; open, it is the block being added, with
  // Cancel and Add, and what is wrong with it under them.
  const add = draft.open
    ? `<div class="ws-away-add" role="group" aria-label="Add time off">
      <div class="ws-away-when-fields">
        <label class="ws-away-field"><span>From</span><span class="ws-away-inputs"><input class="amd-input" type="date" value="${esc(draft.from)}" min="${esc(today)}" data-time-off-field="from" aria-label="First day">${time('start', 'From time', draft.start)}</span></label>
        <label class="ws-away-field"><span>To</span><span class="ws-away-inputs"><input class="amd-input" type="date" value="${esc(draft.to)}" min="${esc(draft.from || today)}" data-time-off-field="to" aria-label="Last day">${time('end', 'Until time', draft.end)}</span></label>
        <label class="ws-away-allday"><input class="amd-checkbox" type="checkbox" data-time-off-field="allDay"${draft.allDay ? ' checked' : ''}>All day</label>
      </div>
      <div class="ws-away-reason-line">
        <label class="ws-away-field ws-away-reason"><span>Reason (optional)</span><input class="amd-input" type="text" maxlength="60" value="${esc(draft.reason)}" data-time-off-field="reason" autocomplete="off"></label>
        <button type="button" class="amd-button" data-variant="tertiary" data-time-off-cancel>Cancel</button>
        <button type="button" class="amd-button" data-variant="secondary" data-time-off-add>Add</button>
      </div>
      ${problem ? `<p class="ws-away-problem" role="alert">${esc(problem)}</p>` : ''}
    </div>`
    : railNewHTML('Add time off', 'data-time-off-open', esc);
  return `<div class="ws-avail-editor">
    ${zoneField}
    <section class="ws-avail-part" aria-labelledby="${uid}-hours">
      <div class="ws-avail" role="group" aria-labelledby="${uid}-hours"><h2 class="ws-avail-head" id="${uid}-hours">Weekly hours</h2>${rows.join('')}</div>
    </section>
    <section class="ws-avail-part" aria-labelledby="${uid}-away">
      <h2 id="${uid}-away">Time off</h2>
      ${list}
      ${clash ? `<p class="ws-away-clash">${esc(clash)}</p>` : ''}
      ${add}
    </section>
  </div>`;
}

export function mountAvailabilityEditor(host, { storage = globalThis.localStorage, today, visits = [], onChange, draft: given = null } = {}) {
  editorCount += 1;
  const uid = `avail-${editorCount}`;
  let day = today || localToday();
  let schedule = Array.isArray(visits) ? visits : [];
  let draft = restoredDraft(given);
  let problem = '';
  let drawn = '';

  const stored = () => ({
    zone: physicianTimeZone(storage),
    availability: readStoredAvailability(storage) ?? defaultAvailability(),
    timeOff: readStoredTimeOff(storage)
  });

  // Redraws only when something changed, and puts the focus back on the control in use.
  function draw() {
    const html = availabilityEditorHTML({ ...stored(), today: day, visits: schedule, draft, problem, uid });
    if (html === drawn) return;
    const focused = host.ownerDocument?.activeElement;
    const inside = focused && host.contains?.(focused) ? focusKey(focused) : null;
    const selection = inside && typeof focused.selectionStart === 'number' ? [focused.selectionStart, focused.selectionEnd] : null;
    host.innerHTML = html;
    drawn = html;
    if (!inside) return;
    const again = host.querySelector?.(inside);
    again?.focus?.({ preventScroll: true });
    if (selection) {
      try { again?.setSelectionRange?.(...selection); } catch {}
    }
  }

  function saved() {
    problem = '';
    draw();
    try { onChange?.(); } catch {}
  }

  function onInput(event) {
    const input = event.target;
    const field = input?.dataset?.timeOffField;
    if (!field || field === 'allDay') return;
    draft = { ...draft, [field]: input.value, ...(field === 'start' || field === 'end' ? { typed: { ...draft.typed, [field]: true } } : {}) };
    // The last day follows the first until it is chosen on its own.
    if (field === 'from' && (!draft.to || draft.to < draft.from)) draft.to = draft.from;
    // Part of a day follows her hours on the first day, until she types a time of her own.
    if (field === 'from' && !draft.allDay) {
      draft = withHourTimes(draft, stored().availability, draft.from || day);
      for (const key of ['start', 'end']) {
        const box = host.querySelector?.(`[data-time-off-field="${key}"]`);
        if (box && box.value !== draft[key]) box.value = draft[key];
      }
    }
    // The page already shows what was typed, so a refresh has nothing to redraw.
    drawn = availabilityEditorHTML({ ...stored(), today: day, visits: schedule, draft, problem, uid });
    // What is typed is kept without a redraw, so a click on Add as a field loses focus lands.
    if (field === 'from') {
      const last = host.querySelector?.('[data-time-off-field="to"]');
      if (last) {
        last.min = draft.from || day;
        if (last.value !== draft.to) last.value = draft.to;
      }
    }
  }

  function onChangeEvent(event) {
    const input = event.target;
    const data = input?.dataset ?? {};
    if (data.availabilityZone !== undefined) {
      writeStoredTimeZone(storage, input.value);
      return saved();
    }
    const dayKey = data.availabilityDay ?? data.availabilityStart ?? data.availabilityEnd;
    if (dayKey) {
      const change = data.availabilityDay ? { on: input.checked } : data.availabilityStart ? { start: input.value } : { end: input.value };
      writeStoredAvailability(storage, setDayAvailability(stored().availability, dayKey, change));
      return saved();
    }
    if (data.timeOffField === 'allDay') {
      draft = { ...draft, allDay: input.checked };
      if (!draft.allDay) draft = withHourTimes(draft, stored().availability, draft.from || day);
      problem = '';
      return draw();
    }
    if (data.timeOffField) onInput(event);
  }

  // The field to put right: the first day while there is none, else the time it ends.
  function focusProblem() {
    const field = !draft.from ? 'from' : draft.allDay ? 'to' : 'end';
    host.querySelector?.(`[data-time-off-field="${field}"]`)?.focus?.();
  }

  // The block in the open row goes in the list, and the row closes; or the row says what
  // is wrong with it and stays as it is.
  function addDraft() {
    const result = addTimeOff(stored().timeOff, draft);
    if (!result.entry) {
      problem = result.problem;
      draw();
      focusProblem();
      return { problem };
    }
    writeStoredTimeOff(storage, result.list);
    draft = { ...BLANK_DRAFT };
    saved();
    host.querySelector?.('[data-time-off-open]')?.focus?.();
    return { added: result.entry };
  }

  function onClick(event) {
    const button = event.target?.closest?.('[data-time-off-add], [data-time-off-remove], [data-time-off-open], [data-time-off-cancel]');
    if (!button || !host.contains?.(button)) return;
    const data = button.dataset ?? {};
    if (data.timeOffRemove !== undefined) {
      writeStoredTimeOff(storage, removeTimeOff(stored().timeOff, data.timeOffRemove));
      saved();
      (host.querySelector?.('[data-time-off-remove]') ?? host.querySelector?.('[data-time-off-open]') ?? host.querySelector?.('[data-time-off-field="from"]'))?.focus?.();
      return;
    }
    if (data.timeOffOpen !== undefined) {
      draft = { ...BLANK_DRAFT, open: true };
      problem = '';
      draw();
      host.querySelector?.('[data-time-off-field="from"]')?.focus?.();
      return;
    }
    if (data.timeOffCancel !== undefined) {
      draft = { ...BLANK_DRAFT };
      problem = '';
      draw();
      host.querySelector?.('[data-time-off-open]')?.focus?.();
      return;
    }
    addDraft();
  }

  host.addEventListener?.('input', onInput);
  host.addEventListener?.('change', onChangeEvent);
  host.addEventListener?.('click', onClick);
  draw();

  return {
    refresh(options = {}) {
      if (options.today) day = options.today;
      if (Array.isArray(options.visits)) schedule = options.visits;
      draw();
    },
    draft() {
      return { ...draft, typed: { ...draft.typed } };
    },
    addTyped() {
      if (draftTyped(draft)) return addDraft();
      if (draft.open) {
        draft = { ...BLANK_DRAFT };
        problem = '';
        draw();
      }
      return {};
    }
  };
}

// A selector that finds the same control after a redraw.
function focusKey(element) {
  const data = element.dataset ?? {};
  for (const [key, attribute] of [
    ['availabilityZone', 'data-availability-zone'],
    ['availabilityDay', 'data-availability-day'],
    ['availabilityStart', 'data-availability-start'],
    ['availabilityEnd', 'data-availability-end'],
    ['timeOffField', 'data-time-off-field'],
    ['timeOffRemove', 'data-time-off-remove']
  ]) {
    if (data[key] !== undefined) return data[key] ? `[${attribute}="${data[key]}"]` : `[${attribute}]`;
  }
  if (data.timeOffAdd !== undefined) return '[data-time-off-add]';
  if (data.timeOffCancel !== undefined) return '[data-time-off-cancel]';
  if (data.timeOffOpen !== undefined) return '[data-time-off-open]';
  return null;
}
