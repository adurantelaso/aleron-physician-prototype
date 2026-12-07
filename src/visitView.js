// Video visit panel: the call, the words said, and the orders placed while talking. It
// docks beside whatever the physician has open, so the chart stays in reach during the
// visit. The transcript and the orders are two tabs, one shown at a time and each given the
// whole of the record's height; the tab she chose holds through every redraw, a rejoin and
// a move to the visit's own window, and starting an order shows Orders. The note opens as a draft the
// moment the call connects and the scribe fills it in the background; after the visit,
// Draft note in this panel takes the physician to it.
//
// The panel is one long-lived element. It is drawn region by region, and a region is
// only redrawn when its markup has changed, so a line arriving in the transcript never
// disturbs the camera picture or a field the physician is typing in elsewhere.
// The clock is a region of its own for the same reason: it changes every second, and
// nothing a physician might be pressing sits in the region that is redrawn with it.
//
// Lifted into a window of its own, the same panel is laid out for the room it has
// (styles.css, .visit-window): the patient framed near the camera, the controls under the
// picture, and the transcript and the orders in a column a page wide. There the head also
// says when the visit is booked. The clock reads the same in both places: the time gone
// against the time planned.

import { counted, panelHead } from './panels.js?v=panels-1';
import { formatElapsed } from './visitCall.js?v=amd-1';
import { prescriptionFormView, supplyLine } from './prescribing.js?v=amd-1';
import { NEW_ORDER_KINDS, kindWord, orderDue, orderFormView, orderFulfilment, orderHeading } from './ordering.js?v=amd-1';
import { clockTime } from './dates.js?v=dates-1';
import { restoreSearchFocus } from './searchField.js?v=amd-1';

function initials(name) {
  return String(name ?? '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('');
}

function firstName(name) {
  return String(name ?? '').trim().split(/\s+/)[0] || 'Patient';
}

// Who wrote it (Jason, Nov 21): the scribe's draft is a language model's. Wherever it shows
// (this panel, the wrap-up, the note itself) it carries the AI draft field and this label until she
// signs it (recordViews.js).
export const SCRIBE_DRAFT_LABEL = 'Draft from the visit';
const drafted = (note) => Object.values(note?.sections ?? {}).some((value) => String(value ?? '').trim());

// While the visit is live the line says first that the call is being recorded: the scribe
// starts by itself, and the patient agreed to it on joining Aleron. After the visit the line
// says that what it left is in the chart, so closing the panel loses nothing.
function scribeLine(call) {
  if (call.scribe === false) return '';
  if (call.phase === 'live') return `${call.mock ? 'Mock call, scripted' : 'Recording'} · ${call.noteState === 'drafting' ? 'Scribe is drafting the note' : 'Scribe is listening'}`;
  if (call.phase === 'ended') {
    if (call.noteState === 'drafting') return 'Scribe is finishing the draft';
    if (call.noteState === 'failed') return 'The note could not be drafted. The transcript is saved to the chart.';
    return call.lines.length ? 'Saved to the chart' : '';
  }
  return '';
}

// On the stage (Nov 30): the scribe's status, so she can trust it is hearing everything without
// reading the transcript: transcribing, with how many lines it has; quiet for a minute or more,
// said in the attention ink; and the line just said as a caption on the picture.
const QUIET_AFTER = 60;
export function scribeStatus(call, elapsed = 0) {
  if (call.scribe === false || isTest(call)) return null;
  if (call.phase === 'connecting') return { tone: 'is-waiting', words: 'Connecting' };
  if (call.phase !== 'live') return null;
  const heard = call.lines.filter((line) => line.final !== false);
  const last = call.lines.at(-1);
  const lastAt = Number(last?.at ?? 0);
  const lines = `${heard.length} ${heard.length === 1 ? 'line' : 'lines'}`;
  const since = Math.max(0, elapsed - lastAt);
  const mock = call.mock ? 'Mock call · ' : '';
  if (call.muted) return { tone: 'is-quiet', words: `${mock}You are muted · ${lines}` };
  if (elapsed >= QUIET_AFTER && since >= QUIET_AFTER) return { tone: 'is-quiet', words: `${mock}No speech heard for ${Math.floor(since / 60)} min · ${lines}` };
  return { tone: 'is-on', words: `${mock}Transcribing · ${lines}` };
}
function captionHTML(call, { clinicianLabel, esc }) {
  if (call.scribe === false || isTest(call) || call.phase !== 'live' || !call.lines.length) return '';
  const line = call.lines.at(-1);
  const who = line.speaker === 'clinician' ? clinicianLabel : firstName(call.patientName);
  return `<p class="visit-caption-line is-${esc(line.speaker)}${line.final === false ? ' is-partial' : ''}"><b>${esc(who)}</b> ${esc(line.text)}</p>`;
}

// The visit's orders: New order for any kind of order, then everything signed in the visit,
// newest first. While one is being written, its form. The scribe drafts the note only: it
// never offers an order of its own.
// Each part of the panel is headed as every panel is (panels.js), in the dock's compact band;
// in the visit's own window the same heads are plain headings over a hairline. A head that
// says only what its tab says is shown only where the tabs are not (styles.css), so the
// part is named once; an order being written keeps its head, which names the form.
function partHead(title, { control = '', tabNamed = false } = {}) {
  return panelHead(title, { control, className: `visit-part-head${tabNamed ? ' is-tab-named' : ''}` });
}

// The record's two tabs, Transcript and Orders, drawn as the chart's tabs are (Patient Data's
// categories, .model-pane-nav). Orders carries the number of orders signed in the visit once
// there is one, said as the rail says its counts.
export const VISIT_RECORD_TABS = ['snapshot', 'transcript', 'orders'];

// Beside the chart, a panel at least this wide is laid out as the visit's own window is: the
// call beside the record (styles.css, .visit-wide). Narrower, it is one column.
export const VISIT_WIDE_FROM = 640;
export const visitPanelWide = (width) => Number(width) >= VISIT_WIDE_FROM;
export const recordTabOf = (tab) => (['snapshot', 'orders'].includes(tab) ? tab : 'transcript');

// On the visit's stage (Nov 30) the panel at its right starts folded to these tabs, each with its
// mark, and opens at the one chosen; Chart, after them, puts the visit in a small player over the
// chart. The fold closes the panel again.
const TAB_MARKS = {
  snapshot: '<path d="M5 4.5h14v15H5z"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>',
  transcript: '<path d="M5 6.5h14a2 2 0 0 1 2 2v6.2a2 2 0 0 1-2 2H10.5L6 20v-3.3H5a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z"/><path d="M7.5 10.2h9M7.5 13.2h6.2"/>',
  orders: '<path d="M10.5 4.5a4.95 4.95 0 0 1 7 7l-6 6a4.95 4.95 0 0 1-7-7z"/><path d="M8 8l8 8"/>',
  chart: '<path d="M4 5.5h16v13H4z"/><path d="M9 5.5v13"/>',
  fold: '<path d="M9 5.5l6.5 6.5L9 18.5"/>'
};
const tabMark = (name) => `<svg class="visit-tab-mark" viewBox="0 0 24 24" aria-hidden="true">${TAB_MARKS[name]}</svg>`;
// While the call is in its own window (Nov 30) the transcript goes with it, and the panel
// beside the chart is Orders alone, under its own head, with no tabs: the Snapshot is the
// chart's first Patient Data section while the visit is under way (Dec 1). The compact panel
// is Transcript and Orders. Snapshot, Chart and the fold are the stage's alone.
function recordTabsHTML(tab, signed, esc, { panelOpen = true, split = false, stage = false } = {}) {
  if (split) return '';
  const count = signed ? `<span class="nav-count" aria-label="${esc(counted(signed, 'order signed', 'orders signed'))}">${signed}</span>` : '';
  const shown = [...(stage ? [['snapshot', 'Snapshot', '']] : []), ['transcript', 'Transcript', ''], ['orders', 'Orders', count]];
  const tabs = shown.map(([id, label, after]) => {
    const on = panelOpen && tab === id;
    return `<button type="button" role="tab" id="visit-tab-${id}" data-visit-tab="${id}" aria-controls="visit-panel-${id}" aria-selected="${on}" tabindex="${on || (!panelOpen && id === 'snapshot') ? '0' : '-1'}"${on ? ' class="on"' : ''}>${tabMark(id)}<span class="visit-tab-label">${label}</span>${after}</button>`;
  }).join('');
  const chart = `<button type="button" class="visit-chart-tab" data-visit-chart>${tabMark('chart')}<span class="visit-tab-label">Chart</span></button>`;
  const fold = `<button type="button" class="visit-panel-fold" data-visit-panel-toggle aria-expanded="${panelOpen}" aria-label="${panelOpen ? 'Close the panel' : 'Open the panel'}">${tabMark('fold')}</button>`;
  return stage ? `${tabs}${chart}${fold}` : tabs;
}

// New order, for any kind of order, drawn one way in the visit's panel and in the chart's
// Orders (Dec 1): the design system's Select, a native menu in the inset field, reading
// "New order" until a kind is chosen. Choosing one opens its form. `place` says which listens.
export function newOrderControl(esc, place = 'visit') {
  return `<span class="amd-select-wrap new-order-select"><select class="amd-select is-natural" data-order-new-select="${esc(place)}" aria-label="New order"><option value="" selected disabled>New order</option>${NEW_ORDER_KINDS.map((kind) => `<option value="${esc(kind)}">${esc(kind)}</option>`).join('')}</select></span>`;
}

// Each order signed in the visit: what it is, its kind and the diagnosis it is for, and
// where it stands and when it falls due, as it reads in the chart. A prescription also says
// how it is taken and how much was given.
function signedLine(item, esc) {
  const taken = item.kind === 'Prescription' ? `<p>${esc(item.directions)}</p><p class="rx-meta">${esc(supplyLine(item))}</p>` : '';
  const kind = [kindWord(item), item.diagnosis?.code].filter(Boolean).join(' · ');
  return `<li><p class="rx-name">${esc(item.what)}</p>${taken}${kind ? `<p class="rx-meta">${esc(kind)}</p>` : ''}<p class="rx-meta">${esc([item.kind === 'Prescription' ? item.pharmacy?.name : item.kind === 'Referral' ? '' : item.sent_to, orderFulfilment(item).label, orderDue(item)].filter(Boolean).join(' · '))}</p></li>`;
}

function ordersHTML(call, { esc, orders = [], rx = null, order = null, pharmacies = {}, allergies = null, home = null }) {
  // While an order is written the part's head names it, as the chart's Orders does, so the
  // form itself starts at its first field.
  if (rx) return `${partHead('New prescription')}<div class="visit-part-body">${prescriptionFormView(rx.draft, { esc, problem: rx.problem ?? '', onFile: pharmacies.onFile ?? null, choices: pharmacies.choices ?? [], heading: false, scope: 'visit', allergies })}</div>`;
  if (order) return `${partHead(orderHeading(order.draft.kind))}<div class="visit-part-body">${orderFormView(order.draft, { esc, problem: order.problem ?? '', heading: false, scope: 'visit', home })}</div>`;
  const placed = [...orders].sort((a, b) => String(b.ordered_at ?? '').localeCompare(String(a.ordered_at ?? '')));
  const signed = placed.length
    ? `<ul class="rx-list">${placed.map((item) => signedLine(item, esc)).join('')}</ul>`
    : '<p class="empty-state">Orders you sign in this visit are listed here and in the chart.</p>';
  return `${partHead('Orders', { tabNamed: true })}<div class="visit-part-body visit-orders">${newOrderControl(esc)}${signed}</div>`;
}

// A transcript's lines, drawn one way in the visit's panel and in the chart's Encounters:
// who spoke, by first name, and when in the visit. A line still being heard is quieter.
// `ask` (the visit's own transcript page, Dec 7) gives each finished line an Ask Kara that
// quotes it, who said it and when, on Kara's line. `faces` ({ clinician, patient }, markup)
// sets each speaker's picture or initials before their lines.
export function transcriptLinesHTML(lines, { esc, clinicianLabel = 'Clinician', patientName = '', ask = false, faces = null }) {
  const patient = firstName(patientName);
  return `<ol class="visit-lines">${lines.map((line) => {
    const who = line.speaker === 'clinician' ? clinicianLabel : patient;
    const at = formatElapsed(line.at);
    const quote = ask && line.final !== false ? `<button type="button" class="visit-line-ask amd-button" data-variant="tertiary" data-size="compact" data-kara-quote="${esc(`${who} at ${at}: "${line.text}"`)}" aria-label="${esc(`Ask Kara AI about what ${who} said at ${at}`)}">Ask Kara</button>` : '';
    const said = `<span class="visit-who">${esc(who)} <time>${at}</time>${quote}</span><p>${esc(line.text)}</p>`;
    const face = faces ? faces[line.speaker === 'clinician' ? 'clinician' : 'patient'] ?? '' : '';
    return `<li class="visit-line is-${line.speaker}${line.final === false ? ' is-partial' : ''}${faces ? ' has-face' : ''}">${faces ? `<span class="visit-face" aria-hidden="true">${face}</span><div class="visit-line-body">${said}</div>` : said}</li>`;
  }).join('')}</ol>`;
}

function transcriptHTML(call, { clinicianLabel, esc }) {
  if (!call.lines.length) {
    return `<p class="empty-state">${call.phase === 'ended' ? 'Nothing was said.' : 'The transcript appears here as you talk.'}</p>`;
  }
  return transcriptLinesHTML(call.lines, { esc, clinicianLabel, patientName: call.patientName });
}

// The test visit with Aleron's team is the same panel without a record: no transcript, no
// note and no orders, and the other side shown by an initial, never a portrait.
const isTest = (call) => call.kind === 'test';

// The time the visit is booked for, as its sheet on the calendar says it: "12:40 PM to
// 1:40 PM". `planned` is the visit's clock time on the schedule and its length in minutes.
function plannedTime(planned) {
  const clock = /^(\d{1,2}):(\d{2})$/.exec(String(planned?.time ?? ''));
  const minutes = Number(planned?.minutes);
  if (!clock || !(minutes > 0)) return '';
  const start = new Date(2000, 0, 1, Number(clock[1]), Number(clock[2]));
  return `${clockTime(start)} to ${clockTime(new Date(start.getTime() + minutes * 60000))}`;
}

// The markup of each region of the panel, for the call as it stands.
// `endAsk`: End visit was pressed once and the panel asks before it ends the call.
// `rejoin`: an ended visit can be joined again in the same encounter (its note is not signed
// and its time has not passed). `recordTab`: the record's tab she has open, 'transcript' or
// 'orders'.
export function visitDockRegions(call, { esc, elapsed = 0, clinicianLabel = 'Clinician', clinicianInitials = '', poppedOut = false, windowOpening = false, windowProblem = '', title = '', planned = null, orders = [], rx = null, order = null, pharmacies = {}, allergies = null, home = null, endAsk = false, rejoin = false, recordTab = 'transcript', snapshot = '', panelOpen = true, mini = false, split = false, staged = false, place = '' } = {}) {
  const live = call.phase === 'live';
  const ended = call.phase === 'ended';
  // After the visit the scribe's draft is in the chart: the panel says so in the AI draft
  // field under its label, and its button opens the note to review and sign.
  const draftReady = ended && !isTest(call) && call.scribe !== false && call.noteState === 'ready' && drafted(call.note);
  // The clock says how long the visit was planned to run, beside the chart as in its own
  // window, so she sees how much of its time is left wherever it sits. The head says when it
  // is booked in the window alone, where there is room on its one line.
  const minutes = Number(planned?.minutes) > 0 ? Number(planned.minutes) : 0;
  const clockText = ended
    ? `Ended · ${formatElapsed(call.startedAt && call.endedAt ? (call.endedAt - call.startedAt) / 1000 : 0)}`
    : live ? `${formatElapsed(elapsed)}${minutes ? ` of ${minutes} min` : ''}` : '';
  // The visit is named as its encounter is everywhere ("Follow-up visit by video").
  const named = [title || call.visitType, poppedOut ? plannedTime(planned) : ''].filter(Boolean).join(' · ');
  // Beside the chart, with the call in its own window (Dec 1), the head is the end of the chart's
  // banner, which already names the patient: the visit alone, the clock under it.
  const head = split && place === 'side' ? `<small>${esc(named)}</small>` : `<strong>${esc(call.patientName)}</strong><small>${esc(named)}</small>`;
  const clock = clockText ? `<span class="visit-clock"${live ? ' role="timer"' : ''}>${esc(clockText)}</span>` : '';
  // The visit can be lifted into its own window, so the chart has the screen to itself.
  const windowLabel = poppedOut ? (isTest(call) ? 'Return to dashboard' : 'Return to chart')
    : windowOpening ? 'Opening visit window…' : 'Open in a new window';
  // Split (Nov 30), the panel beside the chart brings the call's window forward instead.
  const windowControl = split && place === 'side'
    ? '<button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-visit-show-window>Show call</button>'
    : `<button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-visit-popout${windowOpening ? ' disabled' : ''}>${windowLabel}</button>`;

  let stage = '';
  if (call.phase === 'checking') {
    // Before joining, her own picture fills the stage and a bar under it moves with her
    // voice (main.js sets --visit-level). What the browser did not give is said in place.
    stage = `<div class="visit-video" role="img" aria-label="Your camera">
      <span class="visit-self" aria-hidden="true"><span>${esc(clinicianInitials)}</span><video data-visit-self autoplay muted playsinline></video></span>
      ${call.error ? `<p class="visit-stage-note" role="status">${esc(call.error)}</p>` : ''}
      ${call.microphone ? '<span class="visit-level" role="meter" aria-label="Microphone level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-visit-level><i></i></span>' : ''}
    </div>`;
  } else if (!ended) {
    const note = call.phase === 'connecting'
      ? `Connecting to ${esc(isTest(call) ? call.patientName : firstName(call.patientName))}`
      : call.phase === 'failed'
        ? esc(call.error ?? 'The visit could not connect.')
        : call.error ? esc(call.error) : '';
    const patient = isTest(call)
      ? `<span class="visit-face" aria-hidden="true">${esc(initials(call.patientName).slice(0, 1))}</span>`
      : call.patientPortrait
      ? `<img class="visit-portrait" src="${esc(call.patientPortrait)}" alt="">`
      : `<span class="visit-face" aria-hidden="true">${esc(initials(call.patientName))}</span>`;
    stage = `<div class="visit-video" role="img" aria-label="${esc(`Video visit with ${call.patientName}`)}">
      ${patient}
      ${note ? `<p class="visit-stage-note" role="status">${note}</p>` : `<span class="visit-name">${esc(call.patientName)}</span>`}
      <span class="visit-self" aria-hidden="true"><span>${esc(clinicianInitials)}</span><video data-visit-self autoplay muted playsinline></video></span>
    </div>`;
  }

  const share = `<button type="button" class="amd-button" data-variant="secondary" data-visit-share aria-pressed="${call.sharing ? 'true' : 'false'}">${call.sharing ? 'Stop sharing' : 'Share screen'}</button>`;
  // Ending is two deliberate steps in the same place, as cancelling a visit is in its sheet:
  // End visit turns into a short question, the end first and the way back under the hand
  // that pressed it, so a second press by a slip keeps the visit going.
  // Over the chart, the small player's first control brings the visit back to the stage.
  const back = mini ? '<button type="button" class="amd-button" data-variant="secondary" data-visit-back>Back to visit</button>' : '';
  const controls = back + (call.phase === 'checking'
    ? `<button type="button" class="amd-button" data-variant="tertiary" data-visit-close>Close</button><button type="button" class="amd-button" data-variant="primary" data-visit-join>${isTest(call) ? 'Join' : 'Join video visit'}</button>`
    : live && endAsk
    ? `<p class="visit-end-ask">${esc(`End this visit with ${call.patientName}?`)}</p><button type="button" class="amd-button" data-variant="primary" data-visit-end-confirm>End visit</button><button type="button" class="amd-button" data-variant="tertiary" data-visit-keep-going>Keep going</button>`
    : live
    ? `<button type="button" class="amd-button" data-variant="secondary" data-visit-mute aria-pressed="${call.muted ? 'true' : 'false'}">${call.muted ? 'Unmute' : 'Mute'}</button>${share}<button type="button" class="amd-button" data-variant="primary" data-visit-end>End visit</button>`
    : call.phase === 'connecting'
      ? '<button type="button" class="amd-button" data-variant="tertiary" data-visit-end>Cancel</button>'
      : call.phase === 'failed'
        ? '<button type="button" class="amd-button" data-variant="tertiary" data-visit-close>Close</button><button type="button" class="amd-button" data-variant="primary" data-visit-retry>Try again</button>'
        : isTest(call)
          ? '<button type="button" class="amd-button" data-variant="tertiary" data-visit-close>Close</button>'
          : `<button type="button" class="amd-button" data-variant="tertiary" data-visit-close>Close</button>${rejoin ? '<button type="button" class="amd-button" data-variant="secondary" data-visit-rejoin>Rejoin visit</button>' : ''}<button type="button" class="amd-button" data-variant="primary" data-visit-note>${draftReady ? 'Review note' : 'Draft note'}</button>`);

  const status = draftReady ? '' : scribeLine(call);
  const draft = draftReady ? `<div class="ai-draft visit-draft" role="status"><p class="ai-draft-label">${esc(SCRIBE_DRAFT_LABEL)}</p><p class="visit-draft-line">${esc(String(call.note?.summary ?? '').trim() ? 'Note and summary saved to the chart' : 'Note saved to the chart')}</p></div>` : '';
  // While she shares her screen the panel says so once, under the scribe's line; a share the
  // browser would not make is said there instead.
  const shared = live && call.sharing ? 'You are sharing your screen' : live && call.shareProblem ? call.shareProblem : '';
  const windowNotice = windowProblem ? `<p class="visit-share-line" role="status">${esc(windowProblem)}</p>` : '';
  const scribe = `${windowNotice}${draft}${status ? `<p class="visit-scribe-line${call.noteState === 'drafting' ? ' is-working' : ''}" role="status"><i aria-hidden="true"></i>${esc(status)}</p>` : ''}${shared ? `<p class="visit-share-line" role="status">${esc(shared)}</p>` : ''}`;

  const transcript = transcriptHTML(call, { clinicianLabel, esc });
  const tabs = isTest(call) ? '' : recordTabsHTML(recordTabOf(recordTab), orders.length, esc, { panelOpen, split, stage: staged });
  const said = scribeStatus(call, elapsed);
  const statusHTML = said ? `<p class="visit-status-chip ${said.tone}" role="status"><i aria-hidden="true"></i>${esc(said.words)}</p>` : '';
  return {
    head, clock, window: windowControl, stage, status: statusHTML, caption: captionHTML(call, { clinicianLabel, esc }), controls, scribe, tabs,
    snapshot: isTest(call) ? '' : `${partHead('Snapshot', { tabNamed: true })}<div class="visit-part-body visit-snapshot">${snapshot || '<p class="empty-state">The chart\u2019s essentials show here.</p>'}</div>`,
    transcript, orders: isTest(call) ? '' : ordersHTML(call, { esc, orders, rx, order, pharmacies, allergies, home })
  };
}

// The call (the picture, its controls and the scribe's line) is held together, so the
// visit's own window can frame it as one column; beside the chart it is laid out as before.
// The record is the two tabs over their two parts; the styles show the part whose tab is
// open, and both, without the tabs, where the window sets them side by side.
export const VISIT_DOCK_SKELETON = '<header class="visit-head"><div class="visit-title" data-visit-region="head"></div><div class="visit-head-side"><span data-visit-region="clock"></span><span data-visit-region="window"></span></div></header><div class="visit-call"><div class="visit-stage" data-visit-region="stage"></div><div class="visit-status" data-visit-region="status"></div><div class="visit-caption" data-visit-region="caption"></div><div class="visit-controls" data-visit-region="controls"></div><div class="visit-scribe" data-visit-region="scribe"></div></div><div class="visit-record"><nav class="model-pane-nav visit-tabs amd-tabs" role="tablist" aria-label="Visit record" data-visit-region="tabs"></nav><section class="visit-part visit-part-snapshot" id="visit-panel-snapshot" role="tabpanel" aria-labelledby="visit-tab-snapshot" data-visit-region="snapshot"></section><section class="visit-part visit-part-transcript" id="visit-panel-transcript" role="tabpanel" aria-labelledby="visit-tab-transcript">' + partHead('Transcript', { tabNamed: true }) + '<div class="visit-body" data-visit-region="transcript" tabindex="0"></div></section><section class="visit-part visit-part-orders" id="visit-panel-orders" role="tabpanel" aria-labelledby="visit-tab-orders" data-visit-region="orders"></section></div>';

// The call's own window (Nov 30): the head as the panel's, over the call and the transcript,
// which are moved into it from the panel (main.js, receiveVisitWindow). Orders stays beside
// the chart, and the Snapshot is in the chart.
export const VISIT_PANE_SKELETON = '<header class="visit-head"><div class="visit-title" data-visit-region="head"></div><div class="visit-head-side"><span data-visit-region="clock"></span><span data-visit-region="window"></span></div></header><div class="visit-record"></div>';

// Draw the call into the panel, touching only the regions whose markup changed. Returns
// the names of the regions that were redrawn.
export function applyVisitDock(dock, call, options) {
  const regions = visitDockRegions(call, options);
  const redrawn = [];
  for (const [name, html] of Object.entries(regions)) {
    const element = dock.querySelector(`[data-visit-region="${name}"]`);
    if (!element || element.__visitHTML === html) continue;
    const orderScroll = name === 'orders' ? element.querySelector?.('.visit-order-fields')?.scrollTop : 0;
    const pinned = name === 'transcript' && element.scrollHeight - element.scrollTop - element.clientHeight < 48;
    // A search box she is in keeps her there, with its caret, through a redraw of its region.
    const active = element.ownerDocument?.activeElement;
    const searching = active && element.contains?.(active) && active.matches?.('[data-search-input]') ? { name: active.name, start: active.selectionStart, end: active.selectionEnd } : null;
    element.innerHTML = html;
    element.__visitHTML = html;
    if (pinned) element.scrollTop = element.scrollHeight;
    if (orderScroll) {
      const fields = element.querySelector('.visit-order-fields');
      if (fields) fields.scrollTop = orderScroll;
    }
    restoreSearchFocus(element, searching);
    redrawn.push(name);
  }
  dock.dataset.phase = call.phase;
  dock.dataset.recordTab = recordTabOf(options?.recordTab);
  dock.toggleAttribute?.('data-panel-open', options?.panelOpen !== false);
  dock.toggleAttribute?.('data-speaking', Boolean(call.patientSpeaking));
  dock.toggleAttribute?.('data-muted', Boolean(call.muted));
  // Without a scribe there is no transcript, and the panel shows none.
  dock.toggleAttribute?.('data-unscribed', call.scribe === false);
  dock.toggleAttribute?.('data-test-visit', isTest(call));
  dock.setAttribute?.('aria-label', `Video visit with ${call.patientName}`);
  return redrawn;
}
