// The record page: one way to draw every record she reads or writes in a chart (a note, an
// order, an encounter) and Kara's brief for a visit. Each is built from six parts, and each
// part has one form wherever it is used:
//
//   1. the identity band: the section's mark, the record's name, where it stands, one line
//      that says whose it is and when, and its one action (with a second, quiet one where the
//      record has one);
//   2. a section: a heading in ink, and what it holds under it;
//   3. a fact: what she reads and cannot change here, its label over its text;
//   4. a field: what she can change, on the inset ground with no border at rest (the look is
//      the stylesheet's; this module gives it its class and its label above);
//   5. an object: anything that opens another record, a row with the mark of the section it
//      opens in, its name, how it is related and where it stands, and an arrow;
//   6. a status: a dot and a word, in one of three tones.
//
// The page has three regions: the identity band, the body (what she reads or writes) and,
// where the record has anything attached, the context column beside it. The stylesheet puts
// the context beside the body where the record is wide enough and under it where it is not.
// Every function here is pure and returns HTML.
import { esc as escapeHTML } from './html.js?v=html-1';
import { sectionIcon } from './sectionIcons.js?v=icons-1';

// The tones of a status (components/Status). Gold, due: it needs her (a draft note, a result
// back that no note has read, a missing link). Slate, open: under way (sent, booked, in progress,
// on hold, cancelled). Ink, done: finished (signed, ended, resulted and read, released). Ember,
// problem: overdue or not delivered (no record says so yet).
export const STATUS_TONES = Object.freeze(['due', 'open', 'done', 'problem']);

// A status: a dot and a word. Never a filled block, never a button.
export function statusHTML(status, esc = escapeHTML) {
  if (!status?.label) return '';
  const tone = STATUS_TONES.includes(status.tone) ? status.tone : 'open';
  return `<span class="rec-status is-${tone}">${esc(status.label)}</span>`;
}

// The identity band. `icon` is the section's mark (encounters, notes, orders); `status` a
// status ({ tone, label }) or `statusHTML`, drawn where a status sits (Kara's brief puts its
// clock there); `line` the parts of the one line under the name; `actions` the band's
// controls, already drawn.
export function identityHTML({ icon, title, titleId = '', status = null, statusHTML: drawn = '', line = [], actions = '' }, esc = escapeHTML) {
  const said = drawn || statusHTML(status, esc);
  const parts = line.filter(Boolean).map((part) => `<span>${esc(part)}</span>`);
  return `<header class="rec-id"><div class="rec-id-main"><div class="rec-id-name">${icon ? sectionIcon(icon, 'rec-id-icon') : ''}<h2${titleId ? ` id="${esc(titleId)}"` : ''}>${esc(title)}</h2>${said}</div>${parts.length ? `<p class="rec-id-line">${parts.join(' · ')}</p>` : ''}</div>${actions ? `<div class="rec-id-actions">${actions}</div>` : ''}</header>`;
}

// A section: its heading, then what it holds. Named by its heading, by id where the heading
// has one. `className` and `attrs` carry what a handler or a test finds it by.
export function sectionHTML({ title, body, headingId = '', className = '', attrs = '' }, esc = escapeHTML) {
  if (!body) return '';
  const named = headingId ? `aria-labelledby="${esc(headingId)}"` : `aria-label="${esc(title)}"`;
  return `<section class="rec-sec${className ? ` ${className}` : ''}" ${named}${attrs ? ` ${attrs}` : ''}><h3${headingId ? ` id="${esc(headingId)}"` : ''}>${esc(title)}</h3>${body}</section>`;
}

// A value takes the full width where it is long: one that runs over lines, or a statement.
const LONG_VALUE = 60;
const isWide = (value) => /\n/.test(value) || value.length > LONG_VALUE;

// Facts: each a label over its text. A row is [label, value] or [label, value, { wide }]; a
// row with no value is left out. A value with line breaks keeps them (the stylesheet).
export function factsHTML(rows, esc = escapeHTML) {
  const shown = rows.filter((row) => row && String(row[1] ?? '').trim());
  if (!shown.length) return '';
  return `<dl class="rec-facts">${shown.map(([label, value, { wide = null } = {}]) => {
    const said = String(value);
    return `<div${(wide ?? isWide(said)) ? ' class="is-wide"' : ''}><dt>${esc(label)}</dt><dd>${esc(said)}</dd></div>`;
  }).join('')}</dl>`;
}

// A field with its label above it, where the section's heading is not its label. `control`
// is the textarea, input or select already drawn with the field's class.
export function labelledFieldHTML(label, control, esc = escapeHTML) {
  return `<label class="rec-labelled"><span>${esc(label)}</span>${control}</label>`;
}

// Text she reads in the body, as it was written: its line breaks kept.
export function textHTML(value, esc = escapeHTML) {
  return `<p class="rec-text">${esc(value)}</p>`;
}

const ARROW = '<svg class="rec-obj-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>';

// Objects: what this record is linked to. Each item is { tab, id, name, link, status, note }:
// the section it opens in, the item to open, its name, how it is related, where it stands
// ({ tone, label }), and, in place of a status, a plain word (a finding's day). An item with
// no id is missing: named by its status in gold, with nothing to open and no arrow.
export function objectsHTML(items, esc = escapeHTML) {
  const rows = items.filter(Boolean);
  if (!rows.length) return '';
  const row = (item) => {
    const tile = `<span class="rec-obj-tile">${sectionIcon(item.tab, 'rec-obj-icon')}</span>`;
    if (!item.id) {
      return `<div class="rec-obj is-missing">${tile}<span class="rec-obj-name">${statusHTML({ tone: 'due', label: item.name }, esc)}</span><span class="rec-obj-line">${esc(item.link)}</span></div>`;
    }
    const after = item.status ? statusHTML(item.status, esc) : item.note ? esc(item.note) : '';
    return `<button type="button" class="rec-obj"${item.pane ? ` data-record-pane="${esc(item.pane)}"` : ''} data-record-go="${esc(item.tab)}" data-record-item="${esc(item.id)}">${tile}<span class="rec-obj-name">${esc(item.name)}</span><span class="rec-obj-line">${esc(item.link)}${after ? ` · ${after}` : ''}</span>${ARROW}</button>`;
  };
  // An item she can take out of this record carries its control beside it: `remove` is
  // { attrs, label }, the attribute a handler finds it by and what it says to a screen reader.
  const remove = (item) => (item.remove ? `<button type="button" class="rec-head-control rec-obj-remove amd-button" data-variant="secondary" data-size="compact" ${item.remove.attrs} aria-label="${esc(item.remove.label)}">Unlink</button>` : '');
  return `<ul class="rec-objs">${rows.map((item) => `<li${item.remove ? ' class="has-remove"' : ''}>${row(item)}${remove(item)}</li>`).join('')}</ul>`;
}

const problemHTML = (problem, esc) => (problem ? `<p class="error-line" role="alert">${esc(problem)}</p>` : '');

// The page. `body` and `context` are sections already drawn; the context column is left out
// when it holds nothing. `className` and `attrs` carry what a handler finds the page by, and
// `colsClassName` and `colsAttrs` what it finds the body and the context by, together.
export function recordPageHTML({ label, identity, problem = '', body = '', context = '', className = '', attrs = '', colsClassName = '', colsAttrs = '' }, esc = escapeHTML) {
  const aside = context ? `<aside class="rec-context">${context}</aside>` : '';
  const classes = ['rec-page', context ? 'has-context' : '', className].filter(Boolean).join(' ');
  return `<article class="${classes}"${label ? ` aria-label="${esc(label)}"` : ''}${attrs ? ` ${attrs}` : ''}>${identity}${problemHTML(problem, esc)}<div class="rec-cols${colsClassName ? ` ${colsClassName}` : ''}"${colsAttrs ? ` ${colsAttrs}` : ''}><div class="rec-body">${body}</div>${aside}</div></article>`;
}

// A section with nothing open says what it will hold, where its record would be.
export function emptyPageHTML(words, esc = escapeHTML) {
  return `<div class="rec-page"><p class="empty-state">${esc(words)}</p></div>`;
}
