import { esc } from './html.js?v=html-1';
import { panelHead } from './panels.js?v=panels-1';
import { screeningSchedule, screeningStatus } from './screeningSchedule.js?v=amd-1';

// The patient's screening schedule (screeningSchedule.js), the one the chart's Plan reads
// too: what each screen is, how often it comes round and why. When it was last done is read
// from the patient's record, so the schedule never says anything the rest of the chart does
// not. Cadence and basis labels stand in for the governed screening schedule.

const STATUS_META = {
  overdue: { label: 'Overdue', cls: 'hazard' },
  unrecorded: { label: 'Not on Record', cls: 'forward' },
  due: { label: 'Due Soon', cls: 'forward' },
  upcoming: { label: 'Upcoming', cls: 'forward' },
  completed: { label: 'Completed', cls: 'baseline' },
};

const STATUS_ORDER = ['overdue', 'unrecorded', 'due', 'upcoming', 'completed'];
const statusOf = (item, today) => screeningStatus(item, today);

function fmtDate(value, missing = 'Not recorded') {
  if (!value) return missing;
  const d = new Date(`${value}T00:00:00`);
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

// The schedule as the chart's tables are drawn: a table whose rows are grouped under
// section rows, one for each status, most urgent first.
function listView(items, today) {
  const groups = STATUS_ORDER
    .map((status) => ({
      status,
      rows: items.filter((item) => statusOf(item, today) === status),
    }))
    .filter((group) => group.rows.length);
  const bodies = groups.map((group) => `<tbody aria-label="${esc(STATUS_META[group.status].label)}"><tr class="patient-lab-section"><th colspan="5" scope="rowgroup">${esc(STATUS_META[group.status].label)}</th></tr>${group.rows.map((item) => `<tr>
      <td class="patient-lab-name">${esc(item.name)}</td>
      <td class="sc-basis">${esc(item.basis)}</td>
      <td class="sc-cad">${esc(item.cadence)}</td>
      <td class="sc-date">${esc(fmtDate(item.lastDone))}</td>
      <td class="sc-date sc-next-${STATUS_META[group.status].cls}">${esc(group.status === 'unrecorded' ? '' : fmtDate(item.nextDue, 'None'))}</td>
    </tr>`).join('')}</tbody>`).join('');
  return `<div class="patient-lab-table-scroll"><table class="patient-lab-table screening-table" aria-label="Screening schedule"><colgroup><col class="sc-col-name"><col><col><col class="sc-col-date"><col class="sc-col-date"></colgroup><thead><tr><th scope="col">Screening</th><th scope="col">Basis</th><th scope="col">Cadence</th><th scope="col">Last</th><th scope="col">Next due</th></tr></thead>${bodies}</table></div>`;
}

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

function timelineView(items, today, year) {
  const isCurrentYear = year === today.getFullYear();
  const nowFrac = isCurrentYear
    ? (today - new Date(year, 0, 1)) / (new Date(year + 1, 0, 1) - new Date(year, 0, 1))
    : null;
  const rows = items.map((item) => {
    const status = statusOf(item, today);
    const meta = STATUS_META[status];
    let marker = '';
    let markerDate = null;
    if (item.nextDue && new Date(item.nextDue).getFullYear() === year) {
      const frac = (new Date(item.nextDue) - new Date(year, 0, 1)) / (new Date(year + 1, 0, 1) - new Date(year, 0, 1));
      marker = `<span class="sc-dot sc-dot-${meta.cls}" style="left:${(frac * 100).toFixed(2)}%"></span>`;
      markerDate = item.nextDue;
    } else if (status === 'overdue' && isCurrentYear && nowFrac !== null) {
      marker = `<span class="sc-dot sc-dot-hazard" style="left:${(nowFrac * 100).toFixed(2)}%"></span>`;
      markerDate = item.nextDue;
    } else if (status === 'completed' && item.lastDone && new Date(item.lastDone).getFullYear() === year) {
      const frac = (new Date(item.lastDone) - new Date(year, 0, 1)) / (new Date(year + 1, 0, 1) - new Date(year, 0, 1));
      marker = `<span class="sc-dot sc-dot-baseline" style="left:${(frac * 100).toFixed(2)}%"></span>`;
      markerDate = item.lastDone;
    }
    return `
      <div class="sc-tl-row">
        <div class="sc-tl-name">${esc(item.name)}</div>
        <div class="sc-tl-track">${marker}</div>
        <div class="sc-tl-date">${markerDate ? esc(fmtDate(markerDate)) : ''}</div>
      </div>`;
  }).join('');
  const nowLine = nowFrac !== null
    ? `<span class="sc-now" style="left:${(nowFrac * 100).toFixed(2)}%"></span>`
    : '';
  return `
      <div class="sc-tl" role="region" aria-label="Screening timeline">
        <div class="sc-tl-grid">
        <div class="sc-tl-head">
          <div class="sc-tl-name"></div>
          <div class="sc-tl-track sc-tl-months">${MONTHS.map((m, i) => `<span style="left:${((i / 12) * 100).toFixed(2)}%">${m}</span>`).join('')}${nowLine}</div>
          <div class="sc-tl-date"></div>
        </div>
        ${rows}
        </div>
      </div>
      <p class="rs-axis-note">Overdue items pin to today. Completed one-time screens mark their completion year.</p>`;
}

// The timeline's year, chosen from the panel's head.
function yearFlip(year) {
  return `<span class="sc-year-flip"><button type="button" class="amd-button" data-variant="secondary" data-size="compact" data-shape="icon" data-sc-year="-1" aria-label="Previous year">‹</button><strong>${year}</strong><button type="button" class="amd-button" data-variant="secondary" data-size="compact" data-shape="icon" data-sc-year="1" aria-label="Next year">›</button></span>`;
}

function screeningControls(mode) {
  return `<div class="sc-mode amd-tabs" role="tablist" aria-label="Screening view">
    <button type="button" data-sc-mode="list" class="${mode === 'list' ? 'on' : ''}" role="tab" aria-selected="${mode === 'list'}">List</button>
    <button type="button" data-sc-mode="timeline" class="${mode === 'timeline' ? 'on' : ''}" role="tab" aria-selected="${mode === 'timeline'}">Timeline</button>
  </div>`;
}

function screeningState(state, items) {
  const today = new Date();
  const year = state.screeningYear ?? today.getFullYear();
  const mode = state.screeningMode ?? 'list';
  const body = mode === 'timeline' ? timelineView(items, today, year) : listView(items, today);
  return { body, mode, year };
}

// The patient's screening schedule, or a plain empty state for a patient with none on file.
// `done` is the day the record shows each screen was last done, by the screen's id; `age`
// sets a grade that changes with age.
export function screeningPanel(state, { patientCode = '', done = {}, age = null } = {}) {
  const items = screeningSchedule(patientCode, { done, age });
  if (!items.length) {
    return `<section class="instrument-panel patient-data-panel patient-data-panel-table screening-screen" data-patient-data-screening aria-label="Screening schedule">${panelHead('Screening schedule')}<div class="empty-state">No screening on record.</div></section>`;
  }
  const { body, mode, year } = screeningState(state, items);
  const control = `<span class="sc-head-controls">${mode === 'timeline' ? yearFlip(year) : ''}${screeningControls(mode)}</span>`;
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table screening-screen" data-patient-data-screening aria-label="Screening schedule">${panelHead('Screening schedule', { control })}<div class="screening-body">${body}</div></section>`;
}
