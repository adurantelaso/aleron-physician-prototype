// The column beside the open item of a section, drawn one way wherever a section lists what
// it holds: Kara AI's topics, and a chart's Encounters, Notes and Orders. The account page's
// setup steps are to use it next.
//
// The column runs the height of the pane. The section's headline is at its head, on the line
// every chart headline sits on; under it a "+ New ..." line where the section can make
// something; then the list, in groups, each named when the section names them. A row is a
// title, and under it, where the section has one, a quieter line: when, and where it stands,
// with anything the physician still owes in the advisory colour. The open row is marked by
// ink, weight and the one gold bar (styles.css).
//
// Where the chart is too narrow for the column and a readable page beside it, the column
// gives way to a select of the same rows beside the headline, as Kara's panel names its topic
// beside the chart (styles.css, the chart's container queries). Both are always in the markup;
// the stylesheet shows one.
import { esc as escapeHTML } from './html.js?v=html-1';
import { statusHTML } from './recordPage.js?v=page-7';

// The quieter line under a row's title: its parts joined by a middle dot, a part flagged in
// the advisory colour. A part with a tone is where the row's record stands, in the status
// form every record page uses (recordPage.js).
function lineHTML(parts, esc) {
  return parts
    .filter((part) => part && (typeof part === 'string' ? part : part.text))
    .map((part) => (typeof part === 'string' ? esc(part)
      : part.tone ? statusHTML({ tone: part.tone, label: part.text }, esc)
        : part.flag ? `<span class="side-rail-flag">${esc(part.text)}</span>` : esc(part.text)))
    .join(' · ');
}

// One row. `attrs` says what it opens; `after` is a control that sits on the row (Kara's pin).
// `mark` (an icon's markup) leads the title and `count` (markup, a number or a few words) ends
// the row, as Patient Data's sections carry their counts (Dec 1); rows without them are as before.
export function railRowHTML({ attrs = '', title, line = [], on = false, hint = '', className = '', after = '', mark = '', count = '' }, esc = escapeHTML) {
  const under = lineHTML(line, esc);
  const named = mark || count ? `<span class="side-rail-named">${mark}<span class="side-rail-title">${esc(title)}</span>${count}</span>` : esc(title);
  return `<li class="side-rail-item${on ? ' on' : ''}"><button type="button" class="side-rail-row${className ? ` ${className}` : ''}"${attrs ? ` ${attrs}` : ''}${on ? ' aria-current="page"' : ''}${hint ? ` title="${esc(hint)}"` : ''}>${named}${under ? `<small>${under}</small>` : ''}</button>${after}</li>`;
}

// A group of rows, named over its rows when the section names its groups.
export function railGroupHTML({ label, heading = true, rows = [] }, esc = escapeHTML) {
  if (!rows.length) return '';
  return `<section aria-label="${esc(label)}">${heading ? `<h2>${esc(label)}</h2>` : ''}<ul>${rows.join('')}</ul></section>`;
}

// The list itself, from groups already drawn.
export function railListHTML(label, groups, esc = escapeHTML) {
  return `<nav class="side-rail-list" aria-label="${esc(label)}">${groups}</nav>`;
}

// "+ New ...": one press makes the thing.
export function railNewHTML(label, attrs, esc = escapeHTML) {
  return `<button type="button" class="side-rail-new amd-button" data-variant="tertiary" data-size="compact" ${attrs}>${esc(label)}</button>`;
}

// "+ New ..." where there is a kind to choose first: the kinds open in place under it, each a
// row, and choosing one makes it.
export function railNewMenuHTML(label, choices, esc = escapeHTML) {
  return `<details class="side-rail-menu"><summary class="side-rail-new amd-button" data-variant="tertiary" data-size="compact">${esc(label)}</summary><ul>${choices.map(({ attrs, title }) => `<li class="side-rail-item"><button type="button" class="side-rail-row" ${attrs}>${esc(title)}</button></li>`).join('')}</ul></details>`;
}

// The column's head: the section's headline, with what stands beside it (Kara's picture
// before it, her settings after it), and the select that stands in for the list on a narrow
// chart.
export function railHeadHTML({ title, before = '', after = '', select = '' }, esc = escapeHTML) {
  return `<header class="screen-head side-rail-head"><div>${before}<h1>${esc(title)}</h1>${after}</div>${select}</header>`;
}

// The select that stands in for the list: the same rows, grouped as the list groups them,
// the open one chosen. `lead` is an option that comes first (what is being written, when no
// row is open).
export function railSelectHTML({ label, attrs, groups, lead = '' }, esc = escapeHTML) {
  const option = ({ value, text, on }) => `<option value="${esc(value)}"${on ? ' selected' : ''}>${esc(text)}</option>`;
  const listed = groups.filter((group) => group.options.length).map((group) => (group.heading === false
    ? group.options.map(option).join('')
    : `<optgroup label="${esc(group.label)}">${group.options.map(option).join('')}</optgroup>`)).join('');
  if (!listed && !lead) return '';
  return `<select class="side-rail-select" ${attrs} aria-label="${esc(label)}">${lead}${listed}</select>`;
}

// The section: the column, then the open item beside it.
export function railLayoutHTML({ className = '', head, create = '', filter = '', list = '', page }) {
  return `<section class="side-rail-layout${className ? ` ${className}` : ''}"><div class="side-rail">${head}${create}${filter}${list}</div>${page}</section>`;
}
