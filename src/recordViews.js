// What visits leave in the chart, in three sections, one for each kind of thing:
//
//   - Encounters: each visit held with this patient, when and how long, and what was said
//     in it, the transcript;
//   - Notes: the document each encounter is written up in. A note is a draft until it is
//     signed, and a draft is changed as it is typed: there is no Save;
//   - Orders: each prescription, test and referral, where it stands, the encounter or note
//     that placed it, and for a test the note that read its result.
//
// After a visit the encounter owns the draft summary and its release into Patient Chat.
// Each section is the chart's side column (sideRail.js) beside the open item, as Kara AI's
// topics are beside her conversation. The column groups by month, newest first, and Notes
// leads with the notes still to sign; each row is a title, and under it its day and where
// it stands. The open item is a document on the page's ground: a head with its title, its
// kind or state and its one action; labelled rows; then what was said, and what it is linked
// to, each under a small heading. Each link opens that item in its own section, so from any
// one of them the physician reaches the others. An order whose note is not signed says so,
// as documentation the order still lacks.
import { NOTE_SECTIONS, NOTE_TYPES, noteAttestation, noteText, SUMMARY_SECTIONS, summaryParts, draftNoteForOrders, encounterParts, encounterWrapUp, encountersToFinish, ordersForNote, summaryLogs, logKind, patientOrderText, ordersWithoutNote, resultFindings, encounterTitle as titleOf, noteTitle, notesOf, orderDocumentation, ordersOf, pharmacyOf, unsignedNotes } from './encounterRecord.js?v=amd-1';
import { prescriptionFormView, supplyLine } from './prescribing.js?v=amd-1';
import { NEW_ORDER_KINDS, catalogOf, holdable, kindWord, orderDue, orderFormView, orderFulfilment, orderHeading, placeWord } from './ordering.js?v=amd-1';
import { VISIT_STATUS_LABELS } from './workspaceData.js?v=workspace-20';
import { clockTime, longDay, shortDay as shortDayOf, toDate } from './dates.js?v=dates-1';
import { resultText, unitText } from './clinicalValueFormat.js?v=physician-ai-care-plan-v1';
import { SCRIBE_DRAFT_LABEL, newOrderControl, transcriptLinesHTML } from './visitView.js?v=amd-3';
import { sectionIcon } from './sectionIcons.js?v=icons-1';
import { HANDOFF_ROLES } from './handoff.js?v=handoff-2';
import { emptyPageHTML, factsHTML, identityHTML, labelledFieldHTML, objectsHTML, recordPageHTML, statusHTML, sectionHTML, textHTML } from './recordPage.js?v=page-7';
import { railGroupHTML, railHeadHTML, railLayoutHTML, railListHTML, railNewHTML, railRowHTML, railSelectHTML } from './sideRail.js?v=amd-1';

export const RECORD_TABS = Object.freeze(['encounters', 'notes', 'orders']);

// Who wrote it (Jason, Nov 21): the scribe's draft is a language model's, and wherever it
// shows (the visit's panel, the wrap-up, the note itself) it carries the AI draft field and its
// label (visitView.js), every time, until she signs it. Signed, it is plain.
export { SCRIBE_DRAFT_LABEL };
// A note the scribe drafted is its draft until she signs it: her signature is the acceptance,
// so what she types into it before then does not make it plain.
export const scribeDraft = (note) => Boolean(note) && note.status !== 'signed' && note.origin === 'scribe';
// The after-visit summary the scribe drafted is its draft until she sends it, for the same
// reason: sending is the acceptance.
export const scribeSummary = (note, encounter = null) => Boolean(note?.summary) && !note.summary.released_at
  && Boolean(String(note.summary.text ?? '').trim())
  && (note.summary.edited === false || Boolean(String(encounter?.scribe_draft?.summary ?? '').trim()));
// The AI draft field (styles.css, .ai-draft): what a language model wrote, under its label,
// on the warm field with a dashed gold edge.
const draftLabelHTML = (esc) => `<p class="ai-draft-label">${esc(SCRIBE_DRAFT_LABEL)}</p>`;

// Dates and times are said as every screen says them (dates.js).
const when = toDate;
const shortDay = (value) => shortDayOf(value);

// An encounter is named one way everywhere: see encounterTitle in encounterRecord.js.
const encounterTitle = (encounter) => titleOf(encounter.visit_type, encounter.modality);

export function encounterWhen(encounter) {
  const start = when(encounter.started_at);
  if (!start) return '';
  const end = when(encounter.ended_at);
  const minutes = end ? Math.max(1, Math.round((end - start) / 60000)) : null;
  return `${longDay(start)}, ${clockTime(start)}${end ? ` to ${clockTime(end)} · ${minutes} min` : ''}`;
}

export function encounterStatus(encounter) {
  return encounter.status === 'in_progress' ? { key: 'live', label: VISIT_STATUS_LABELS.in_progress } : { key: 'ended', label: 'Ended' };
}

// Who signed and when, said one way for a note and for each addendum:
// "Anna Reyes, MD, November 13, 2026 at 4:30 PM".
export function signatureStamp(signedBy, signedAt) {
  const at = when(signedAt);
  return [signedBy, at ? `${longDay(at)} at ${clockTime(at)}` : ''].filter(Boolean).join(', ');
}

// How a signed note came to be, in one sentence where the record can tell: drafted by the
// scribe and reviewed and signed by her, or written and signed by her. A note whose record
// cannot tell says who signed it and when, as an addendum does.
export function signedLine(note) {
  const how = { scribe: 'Reviewed and signed', physician: 'Written and signed' }[note?.origin];
  if (!how) return signatureStamp(note?.signed_by, note?.signed_at);
  const at = when(note.signed_at);
  const sentence = `${how}${note.signed_by ? ` by ${note.signed_by}` : ''}${at ? `, ${longDay(at)} at ${clockTime(at)}` : ''}.`;
  return note.origin === 'scribe' ? `Drafted by the ambient scribe from the visit. ${sentence}` : sentence;
}

export function noteStatus(note) {
  if (!note) return { key: 'none', label: 'No note' };
  if (note.status === 'signed') return { key: 'signed', label: `Signed ${shortDay(note.signed_at)}` };
  return { key: 'draft', label: 'Draft' };
}

// Where a record stands, as one of the status form's three tones (recordPage.js), said once
// for every place a status shows: the identity band, the objects and the list columns' rows.
// Gold (due) needs her: a draft note, a result back that she has not reviewed and no note has read. Slate (open) is
// under way: an encounter in progress, an order sent, booked, on hold or cancelled. Ink
// (done) is finished: a signed note, an ended encounter, an order fulfilled, a result read.
export function recordTone(kind, item) {
  if (kind === 'note') return item?.status === 'signed' ? 'done' : 'due';
  if (kind === 'encounter') return item?.status === 'in_progress' ? 'open' : 'done';
  if (kind === 'order') {
    if (item?.cancelled || item?.hold) return 'open';
    if (item?.kind !== 'Prescription' && item?.status === 'Resulted' && !item?.result_note_id && !item?.reviewed_at) return 'due';
    return orderFulfilment(item).open ? 'open' : 'done';
  }
  return 'open';
}

// An order whose note is not signed lacks its documentation, and says which: its note is a
// draft, or it was placed in no note.
const DOCUMENTATION_WORDS = { draft: 'Note draft', none: 'No note' };
export function documentationLine(record, order) {
  // The practice's standing order was placed in no note and needs none.
  if (order?.standing) return '';
  return DOCUMENTATION_WORDS[orderDocumentation(record, order)] ?? '';
}
// How a standing order says who placed it: the practice, when the patient joined.
export const STANDING_ORDER = 'Standing order at joining';

// The open item is a record page (recordPage.js). Its identity band carries its one action,
// and a second, quiet one where the record has one.
const headButton = (label, attribute, esc, primary = false) => `<button type="button" class="rec-head-control amd-button" data-variant="${primary ? 'primary' : 'secondary'}" data-size="compact" ${attribute}>${esc(label)}</button>`;

// What a record is linked to, as the context column's Linked section: each an object
// (recordPage.js) that opens it in its own section.
// `more` is what follows the objects: the control that links another item, where there is one.
const linkedHTML = (items, esc, more = '') => sectionHTML({ title: 'Linked', body: `${objectsHTML(items, esc)}${more}` }, esc);

// One object for each kind of item, named by how it is linked: an encounter by its title and
// day and whether it is in progress, a note by its title and whether it is signed, an order
// by what it is and where it stands.
const encounterTie = (link, encounter) => encounter && {
  link, tab: 'encounters', id: encounter.encounter_id,
  name: `${encounterTitle(encounter)}, ${shortDay(encounter.started_at)}`, status: { tone: recordTone('encounter', encounter), label: encounterStatus(encounter).label }
};
const noteTie = (link, note, encounter) => note && {
  link, tab: 'notes', id: note.note_id,
  name: noteTitle(note, encounter), status: { tone: recordTone('note', note), label: noteStatus(note).label }
};
const orderTie = (link, order) => ({ link, tab: 'orders', id: order.order_id, name: order.what, status: { tone: recordTone('order', order), label: orderFulfilment(order).label } });
// A test's result is read in a note; a referral, or an order not yet back, is followed
// through in one.
const followed = (order) => order.kind === 'Referral' || order.status !== 'Resulted';
const resultTie = (order) => orderTie(followed(order) ? 'Followed here' : 'Result', order);
// One value within a result, as the Labs list says it: the value and its unit, and the day
// it was collected. It opens the result's order.
const findingWords = (finding) => `${finding.label} ${finding.value}${finding.units ? ` ${finding.units}` : ''}`;
const findingTie = (order, finding) => ({ link: 'Finding', tab: 'orders', id: order.order_id, name: findingWords(finding), note: shortDay(finding.observed_at) });
// The findings a note links within one result, each with its value from the record; one the
// record no longer holds is not shown.
const linkedFindings = (note, order, labs) => {
  const values = resultFindings(order, labs);
  return (note.findings ?? []).filter((finding) => finding.order_id === order.order_id)
    .map((finding) => values.find((value) => value.key === finding.key)).filter(Boolean);
};

const MONTH = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });

// The column's groups, the same in each section: by month, newest first, unless a section
// leads with a group of its own (notes still to sign).
function byMonth(items, moment) {
  const groups = [];
  for (const item of items) {
    const label = when(moment(item)) ? MONTH.format(when(moment(item))) : 'Undated';
    if (groups.at(-1)?.label !== label) groups.push({ label, items: [] });
    groups.at(-1).items.push(item);
  }
  return groups;
}

// What the select that stands in for the column on a narrow chart is called, for each section.
const ITEM_WORDS = { encounters: 'Encounter', notes: 'Note', orders: 'Order' };

// A section: the column (its headline, the narrow chart's select, the way to make one, and
// the rows in their groups) beside the open item. `row` says how an item is listed: its id,
// title, day, and where it stands (a part flagged is owed). The select lists `selectGroups`,
// which is every item even where the column shows one kind.
function recordSection({ name, title, groups = [], selectGroups = groups, row, openId = null, create = '', filter = '', lead = '', page }, esc) {
  const rows = (items) => items.map((item) => {
    const shown = row(item);
    return railRowHTML({ attrs: `data-record-item="${esc(shown.id)}"`, title: shown.title, line: [shown.day, ...shown.state], on: shown.id === openId }, esc);
  });
  const listed = groups.filter((group) => group.items.length);
  const list = listed.length ? railListHTML(title, listed.map((group) => railGroupHTML({ label: group.label, rows: rows(group.items) }, esc)).join(''), esc) : '';
  const options = selectGroups.map((group) => ({ label: group.label, options: group.items.map((item) => {
    const shown = row(item);
    return { value: shown.id, text: `${shown.title}, ${shown.day}`, on: shown.id === openId };
  }) }));
  const select = railSelectHTML({ label: ITEM_WORDS[name], attrs: 'data-record-select', groups: options, lead }, esc);
  return railLayoutHTML({ className: `record-screen ${name}-screen`, head: railHeadHTML({ title, select }, esc), create, filter, list, page: `<div class="side-rail-page">${page}</div>` });
}

// An empty section says what it will hold, where its open item would be.
const emptyDoc = emptyPageHTML;

export function summaryLogsHTML(logs, esc) {
  return logs?.length ? `<section class="patient-chat-logs" aria-label="Logs to keep"><h4>Logs to keep</h4>${logs.map((item) => `<p><strong>${esc(`${logKind(item.kind)?.label ?? 'Log'}, for ${item.days} days`)}</strong><span>${esc(item.instructions)}</span></p>`).join('')}</section>` : '';
}

// The summary as the patient reads it: each part under its name, in the patient's order, and
// a part with nothing in it left out. `inline` is the same document inside one paragraph, for
// a message's bubble.
export function summaryDocHTML(value, esc, { inline = false } = {}) {
  const parts = summaryParts(value);
  const kept = SUMMARY_SECTIONS.filter(([key]) => parts[key]);
  if (inline) return `<p class="summary-doc">${kept.map(([key, name]) => `<strong>${esc(name)}</strong>\n${esc(parts[key])}`).join('\n\n')}</p>`;
  return `<div class="summary-doc">${kept.map(([key, name]) => `<section><h4>${esc(name)}</h4>${textHTML(parts[key], esc)}</section>`).join('')}</div>`;
}

function encounterSummaryHTML(note, orders, logs, patientName, esc, encounter = null) {
  const first = firstNameOf(patientName);
  const summary = note.summary;
  if (summary?.released_at) {
    return `<section class="rec-summary" aria-label="After-visit summary"><p class="rec-signed-line">${esc(`Sent to ${first} · ${signatureStamp(summary.released_by, summary.released_at)}`)}</p>${summaryDocHTML(summary.text, esc)}${summaryLogsHTML(logs, esc)}</section>`;
  }
  const words = note.summary?.text ?? '';
  const candidates = orders.filter((order) => patientOrderText(order));
  const rows = candidates.map((order) => {
    const text = patientOrderText(order);
    const included = words.includes(text);
    return `<li>${textHTML(text, esc)}<button type="button" class="rec-head-control amd-button" data-variant="secondary" data-size="compact" data-summary-order="${esc(order.order_id)}" aria-label="${esc(`Include ${order.what} in summary`)}"${included ? ' disabled' : ''}>${included ? 'Included' : 'Include'}</button></li>`;
  }).join('');
  const missingAny = candidates.some((order) => !words.includes(patientOrderText(order)));
  const includeAll = candidates.length > 1 && missingAny ? `<button type="button" class="rec-head-control amd-button" data-variant="secondary" data-size="compact" data-summary-include-all>Include all</button>` : '';
  const orderList = rows ? `<section class="rec-sec" aria-label="Visit orders"><div class="rec-sec-head"><h3>Visit orders</h3>${includeAll}</div><ul class="summary-orders">${rows}</ul></section>` : '';
  // The scribe's summary is its draft, in the AI draft field under its label, until she sends
  // it (Jason, Nov 21); a summary she wrote herself is a plain draft.
  // The summary is written part by part, in the order the patient reads it. A part with
  // nothing in it says what it holds, and is left out of what is sent.
  const parts = summaryParts(words);
  const field = SUMMARY_SECTIONS.map(([key, name, holds]) => labelledFieldHTML(name, `<textarea class="amd-input rec-field" data-summary-part="${key}" rows="1" placeholder="${esc(holds)}">${esc(parts[key])}</textarea>`, esc)).join('');
  const draft = scribeSummary(note, encounter)
    ? `<div class="summary-draft ai-draft">${draftLabelHTML(esc)}${field}</div>`
    : `<div class="summary-draft"><p class="rec-signed-line">Draft</p>${field}</div>`;
  return `<section class="rec-summary" data-note-summary-of="${esc(note.note_id)}" aria-label="After-visit summary">
    ${draft}
    ${summaryLogsHTML(logs, esc)}${orderList}<div class="note-addendum-actions"><button type="button" class="amd-button" data-variant="primary" data-summary-release${words.trim() ? '' : ' disabled'}>${esc(`Send to ${first}`)}</button></div></section>`;
}

// ---- What a visit leaves to finish (stage K1; reworked Dec 7) ----
//
// After a visit, what must be done comes first, and the rest is offered (Dec 7, from a
// physician of the practice's answers on what must be done before the next patient, and what they hand off; laid
// out as tiles, the user's choice of three looks). Two parts, in plain words:
//   Required before seeing your next patient: a tile for each thing that applies, side by side, done in any
//                      order: Orders (the steps planned at this visit with no order yet, listed
//                      under the tiles, each with the button that opens its form; signing an
//                      order asks for its diagnosis), Follow-up (booked, or not needed with her
//                      reason), After-visit summary (sent), Visit note (signed). A tile says what
//                      it is, where it stands and its one action; the first still to do with a
//                      button carries the primary one. The head stays the same once all is done.
//   Suggested          one line each, from the visit: the Assessment & Plan drafted from it to
//                      review, and the tasks for the team (handoff.js), each sent on its own or
//                      all at once, or dismissed. She can write a task the orders do not show.
// `loop` is { encounterId, followUp, plan: { bands, steps } or null before any result, form,
// handoff } (dashboardApp.js builds it from the record and the Assessment & Plan).
const loopFor = (loop, encounter) => (loop && encounter && loop.encounterId === encounter.encounter_id ? loop : null);
const followUpOpen = (loop) => Boolean(loop?.followUp && !loop.followUp.booked && !loop.followUp.notNeeded);

// How many of the things before the next patient a visit holds pending, beyond its documents.
export function loopPending(loop, encounter) {
  const own = loopFor(loop, encounter);
  if (!own) return 0;
  return Number(followUpOpen(own)) + Number(Boolean(own.plan?.steps.length));
}

// What finishing the visit asks, as rows: { key, group ('now' or 'later'), title, fact, done,
// action, more }. `orders` are the visit's orders, for the count the Orders row gives.
function wrapStepsOf(encounter, note, patientName, esc, own, orders = []) {
  const steps = [];
  const { summaryPending } = encounterWrapUp(encounter, note);
  if (own) {
    const planned = own.plan?.steps ?? [];
    const placed = orders.filter((order) => !order.cancelled).length;
    const more = planned.length
      ? `<div class="wrap-sub"><p class="wrap-sub-head">Planned at this visit, not yet ordered</p><ul class="wrap-step-list">${planned.map((step) => `<li><span class="wrap-step">${esc(step.text)}</span>${headButton(step.verb, `data-wrap-step="${esc(step.key)}" data-wrap-visit="${esc(own.encounterId)}" aria-label="${esc(`${step.verb}: ${step.text}`)}"`, esc)}</li>`).join('')}</ul></div>`
      : '';
    steps.push({
      key: 'orders', title: 'Orders', done: !planned.length, more,
      fact: planned.length ? `${planned.length} planned, not yet ordered` : placed ? `${placed} placed` : 'Nothing left to order',
      action: ''
    });
  }
  const follow = own?.followUp;
  if (follow) {
    const step = { key: 'follow-up', title: 'Follow-up' };
    if (follow.booked) {
      const due = orderDue(follow.order);
      Object.assign(step, { done: true, fact: [orderFulfilment(follow.order).label, due ? due.replace(/^Due/, 'due') : ''].filter(Boolean).join(', '), action: headButton('View', `data-wrap-order="${esc(follow.order.order_id)}"`, esc) });
    } else if (follow.notNeeded) {
      Object.assign(step, { done: true, fact: `Not needed: ${follow.notNeeded.reason}`, action: '' });
    } else if (own.form?.kind === 'follow-up') {
      const problem = own.form.problem ? `<p class="error-line" role="alert">${esc(own.form.problem)}</p>` : '';
      Object.assign(step, { done: false, fact: 'None booked', action: '', more: `<form class="rx-form history-form wrap-form" data-follow-up-form="${esc(own.encounterId)}"><label class="rx-field"><span>Why it is not needed</span><input class="amd-input" name="reason" type="text" maxlength="160" autocomplete="off" value="${esc(own.form.reason ?? '')}"></label>${problem}<div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-follow-up-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary">Save</button></div></form>` });
    } else {
      Object.assign(step, { done: false, fact: 'None booked', action: `${headButton('Book', `data-wrap-follow-up="${esc(own.encounterId)}"`, esc)}<button type="button" class="rec-head-control amd-button" data-variant="tertiary" data-size="compact" data-wrap-not-needed="${esc(own.encounterId)}">Not needed</button>` });
    }
    steps.push(step);
  }
  const sent = Boolean(note?.summary?.released_at);
  const hasWords = Boolean(note?.summary?.text?.trim());
  if (sent || hasWords || summaryPending) {
    steps.push({
      key: 'summary', title: 'After-visit summary', done: sent,
      fact: sent ? `Sent to ${firstNameOf(patientName)}` : scribeSummary(note, encounter) ? SCRIBE_DRAFT_LABEL : hasWords ? 'Draft' : 'Not written',
      action: headButton(sent ? 'View' : hasWords ? 'Review and send' : 'Write', `data-wrap-summary="${esc(encounter.encounter_id)}"${note ? '' : ` data-start-summary="${esc(encounter.encounter_id)}"`}`, esc)
    });
  }
  // What the scribe drafted says so in words until she signs or sends it (Jason, Nov 21).
  const signed = Boolean(note) && note.status !== 'draft';
  const fromVisit = scribeDraft(note);
  steps.push({
    key: 'note', title: 'Visit note', done: signed,
    // The scribe writes it from the transcript into the SOAP parts as the visit goes (visitCall.js);
    // the tile says so, so she knows what she is signing came from what was said.
    fact: !note ? 'Not drafted' : signed ? 'Signed' : fromVisit ? 'SOAP drafted from the transcript' : 'Draft',
    action: !note ? headButton('Draft note', `data-note-write="${esc(encounter.encounter_id)}"`, esc)
      : headButton(signed ? 'View' : fromVisit ? 'Review and sign' : 'Continue', `data-wrap-note="${esc(note.note_id)}"`, esc)
  });
  return steps;
}

// Where the visit stands, in a line, for its page's head and its row in Encounters.
function wrapStanding(steps) {
  const left = steps.filter((step) => !step.done);
  return { left, done: steps.length - left.length, ready: !left.length };
}

const CHECK_MARK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
const DISMISS_MARK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>';

// A tile: its name (with a tick once done), where it stands, and its action at the foot. The
// first tile still to do with a button carries the primary one, so one thing always leads.
function wrapTileHTML(step, esc, lead = false) {
  const state = step.done ? 'done' : 'open';
  const action = lead ? step.action.replace('data-variant="secondary"', 'data-variant="primary"') : step.action;
  return `<li class="wrap-tile is-${state}" data-checklist-step="${esc(step.key)}" data-state="${state}">
      <strong class="wrap-tile-name">${step.done ? CHECK_MARK : ''}<span class="pw-visually-hidden">${esc(step.done ? 'Done:' : 'To do:')}</span>${esc(step.title)}</strong>
      <span class="wrap-fact">${esc(step.fact)}</span>
      ${action ? `<span class="wrap-actions">${action}</span>` : ''}
    </li>`;
}

// The suggestions, all of them, each a line that keeps its place once she acts on it: the
// Assessment & Plan drafted from the visit (Review, then Approved), then the team's tasks. A task
// still open has its Send ("Send to MA" says whom it is for) and a quiet opt-out; a task sent says
// so, to whom and when; one she opted out of says that, its words set back. Send all takes the
// tasks still open. Under them, a task she writes, which joins the list as sent.
const OPTED_OUT_MARK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 8h7"/></svg>';
function suggestionStatusHTML(item, esc) {
  if (item.state === 'sent') {
    const when = item.sent?.sent_at ? `, ${clockTime(item.sent.sent_at)}` : '';
    return `<span class="suggest-status is-sent">${CHECK_MARK}${esc(`Sent to ${item.role}${when}`)}</span>`;
  }
  if (item.state === 'approved') return `<span class="suggest-status is-sent">${CHECK_MARK}${esc('Approved')}</span>`;
  return `<span class="suggest-status is-opted-out">${OPTED_OUT_MARK}${esc('Opted out')}</span>`;
}
function suggestionRowHTML(item, actions, esc) {
  const tail = item.state === 'open' ? `<span class="suggest-actions">${actions}</span>` : suggestionStatusHTML(item, esc);
  return `<li class="suggest-row is-${esc(item.state)}" data-suggestion="${esc(item.key)}" data-suggestion-state="${esc(item.state)}"><span class="suggest-text">${esc(item.text)}</span>${tail}</li>`;
}
function suggestionsHTML(own, esc) {
  if (!own) return '';
  const rows = [];
  // The Assessment & Plan: to review while Kara's draft stands, approved once she has; not
  // listed before there is a plan to review.
  if (own.plan) {
    const pending = own.plan.bands.length > 0;
    const item = { key: 'assessment-plan', text: 'Review the Assessment & Plan drafted from the visit', state: pending ? 'open' : 'approved' };
    rows.push(suggestionRowHTML(item, pending ? headButton('Review', `data-wrap-band="${esc(own.plan.bands[0])}"`, esc) : '', esc));
  }
  const handoff = own.handoff ?? { items: [], suggested: [], sent: [], draft: null };
  for (const item of handoff.items ?? []) {
    rows.push(suggestionRowHTML(item, `${headButton(`Send to ${item.role}`, `data-handoff-send="${esc(item.key)}" data-handoff-visit="${esc(own.encounterId)}"`, esc)}<button type="button" class="suggest-dismiss" data-handoff-dismiss="${esc(item.key)}" data-handoff-visit="${esc(own.encounterId)}" aria-label="${esc(`Opt out: ${item.text}`)}" title="Opt out">${DISMISS_MARK}</button>`, esc));
  }
  const all = handoff.suggested.length > 1
    ? `<div class="suggest-all">${headButton(`Send all ${handoff.suggested.length} to your team`, `data-handoff-send-all="${esc(own.encounterId)}"`, esc)}</div>` : '';
  const list = rows.length ? `<ul class="suggest-list">${rows.join('')}</ul>${all}` : '<p class="suggest-none">Nothing more to suggest from this visit.</p>';
  return `<section class="wrap-group wrap-suggest" aria-labelledby="wrap-suggest-title"><div class="wrap-group-head"><h3 id="wrap-suggest-title">Suggested</h3></div>${list}</section>`;
}

// A task the suggestions do not show, in a small section of its own (Dec 7): what to do and who
// does it, each a labelled field from the AleronMD design system (Input, Select), then Send.
function handoffWriteHTML(own, esc) {
  if (!own) return '';
  const draft = own.handoff?.draft;
  const id = `handoff-${own.encounterId}`;
  const roles = HANDOFF_ROLES.map((name) => `<option value="${esc(name)}"${(draft?.role ?? 'MA') === name ? ' selected' : ''}>${esc(name)}</option>`).join('');
  const problem = draft?.problem ? `<p class="error-line" id="${esc(id)}-problem" role="alert">${esc(draft.problem)}</p>` : '';
  const invalid = draft?.problem ? ` aria-invalid="true" aria-describedby="${esc(id)}-problem"` : '';
  // Folded until she opens it (Dec 8); it stays open while she writes, across redraws.
  return `<details class="wrap-group wrap-write" data-handoff-write="${esc(own.encounterId)}"${draft?.open || draft?.problem ? ' open' : ''}><summary class="wrap-write-summary"><h3 id="wrap-write-title">Write a task for your team</h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>
    <form class="handoff-add" data-handoff-add="${esc(own.encounterId)}">
      <div class="amd-field handoff-add-task"><label class="amd-field__label" for="${esc(id)}-task">Task</label><input class="amd-input" id="${esc(id)}-task" name="task" placeholder="Collect records from the last cardiologist" value="${esc(draft?.text ?? '')}" autocomplete="off"${invalid}></div>
      <div class="amd-field handoff-add-role"><label class="amd-field__label" for="${esc(id)}-role">Who does it</label><span class="amd-select-wrap"><select class="amd-select" id="${esc(id)}-role" name="role">${roles}</select></span></div>
      <button type="submit" class="amd-button" data-variant="secondary">Send</button>${problem}
    </form></details>`;
}

function wrapUpHTML(encounter, note, patientName, esc, loop, orders = []) {
  const own = loopFor(loop, encounter);
  const steps = wrapStepsOf(encounter, note, patientName, esc, own, orders);
  const { left, done, ready } = wrapStanding(steps);
  const lead = steps.find((step) => !step.done && step.action);
  // The head never changes once all is done (Dec 7): the tiles show each is finished.
  const head = `<div class="wrap-group-head"><h3>Required before seeing your next patient</h3><p role="status">${esc(`${done} of ${steps.length} done`)}</p></div>`;
  const extras = steps.map((step) => step.more ?? '').join('');
  return `<section class="rec-sec visit-wrap wrap-checklist${ready ? ' is-complete' : ''}" aria-label="Finish the visit">
    <section class="wrap-group">${head}<ul class="wrap-tiles">${steps.map((step) => wrapTileHTML(step, esc, step === lead)).join('')}</ul>${extras ? `<div class="wrap-extras">${extras}</div>` : ''}</section>
    ${suggestionsHTML(own, esc)}${handoffWriteHTML(own, esc)}</section>`;
}

// Beside an ended visit, always (Nov 25; laid out Nov 30): a column named for what it holds, under
// a head with a divider (the design system's PanelHeader), then the visit's orders and the
// results it read, each under a heading of the same kind. An order says what it is, where it
// went and when it is due, and where it stands, and opens over the visit in the drawer; a
// cancelled one is set back. The transcript has its own page in the visit (Dec 7), beside Kara;
// with Kara open beside the chart, this column steps aside for her (styles.css).
const companionHead = (id, title, count = 0) => `<div class="companion-sec-head"><h3 id="${id}">${title}</h3>${count ? `<span class="companion-count">${count}</span>` : ''}</div>`;
const visitMinutes = (encounter) => {
  const from = Date.parse(encounter?.started_at ?? ''), to = Date.parse(encounter?.ended_at ?? '');
  return Number.isFinite(from) && Number.isFinite(to) && to >= from ? Math.max(1, Math.round((to - from) / 60000)) : null;
};
// New order is here at any time (Dec 8): a button, which lists the kinds of order under it (a
// native menu did not open for her), and a kind chosen opens its form in the drawer over the
// visit. What she signs is this visit's order, listed here, whether or not its note is signed.
const PLUS_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
function visitCompanionHTML({ orders, results, encounterId = null }, esc) {
  const listed = orders.map((order) => {
    const line = [kindWord(order) || 'Order', order.sent_to ? `${placeWord(order.kind)} ${order.sent_to}` : '', orderDue(order)].filter(Boolean).join(' · ');
    return `<li${order.cancelled ? ' class="is-cancelled"' : ''}><button type="button" class="companion-order" data-wrap-order="${esc(order.order_id)}"><span class="companion-order-tile">${sectionIcon('orders', 'companion-order-icon')}</span><span class="companion-order-name">${esc(order.what)}</span><span class="companion-order-line">${esc(line)}</span>${statusHTML({ tone: recordTone('order', order), label: orderFulfilment(order).label }, esc)}</button></li>`;
  }).join('');
  const orderList = listed ? `<ul class="companion-orders">${listed}</ul>` : '<p class="empty-state">No orders yet.</p>';
  // A result opens over the visit, in the drawer, as an order does; the drawer goes on to Orders.
  const resultRows = results.map((order) => {
    const tie = resultTie(order);
    return `<li><button type="button" class="rec-obj" data-wrap-order="${esc(order.order_id)}"><span class="rec-obj-tile">${sectionIcon('orders', 'rec-obj-icon')}</span><span class="rec-obj-name">${esc(tie.name)}</span><span class="rec-obj-line">${esc(tie.link)} · ${statusHTML(tie.status, esc)}</span><svg class="rec-obj-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg></button></li>`;
  }).join('');
  const resultList = results.length
    ? `<section class="companion-sec" aria-labelledby="companion-results-title">${companionHead('companion-results-title', 'Results', results.length)}<ul class="rec-objs">${resultRows}</ul></section>`
    : '';
  return `<aside class="visit-companion" aria-labelledby="companion-title"${encounterId ? ` data-companion-visit="${esc(encounterId)}"` : ''}>
    <header class="amd-panel-head companion-head"><h2 class="amd-panel-head__title" id="companion-title">From this visit</h2></header>
    <div class="companion-body">
      <section class="companion-sec" aria-labelledby="companion-orders-title"><div class="companion-sec-head companion-orders-head"><h3 id="companion-orders-title">Orders</h3>${orders.length ? `<span class="companion-count">${orders.length}</span>` : ''}${encounterId ? `<button type="button" class="amd-button companion-new-order" data-variant="secondary" data-size="compact" data-companion-new-order aria-haspopup="menu" aria-expanded="false" aria-controls="companion-order-kinds">${PLUS_ICON}New order</button><div class="companion-order-kinds" id="companion-order-kinds" role="menu" aria-label="Kind of order" hidden>${NEW_ORDER_KINDS.map((kind) => `<button type="button" role="menuitem" data-companion-order-kind="${esc(kind)}">${esc(kind)}</button>`).join('')}</div>` : ''}</div>${orderList}</section>
      ${resultList}
    </div>
  </aside>`;
}

// An ended visit has two views (Dec 7): Wrap-up, what finishes it, and Transcript, what was said,
// on a page of its own so that Kara can sit beside it. Kara is given every visit's transcript;
// this page tells her which one is open (data-visit-transcript, read by main.js), and Ask Kara
// on a line puts it on her line, quoted. With Kara closed, the page offers to open her.
function visitViewTabsHTML(encounter, view, lines, esc) {
  const tab = (key, label, extra = '') => `<button type="button" role="tab" data-visit-view="${key}" data-visit-encounter="${esc(encounter.encounter_id)}" aria-selected="${view === key}"${view === key ? ' class="on"' : ''}>${label}${extra}</button>`;
  return `<nav class="model-pane-nav amd-tabs visit-view-tabs" role="tablist" aria-label="This visit">${tab('wrap', 'Wrap-up')}${tab('transcript', 'Transcript', lines ? `<span class="companion-count">${lines}</span>` : '')}</nav>`;
}
// The transcript in a card (Dec 7, "very bland"): its head names who took part, each by their
// picture or initials, with how many lines they said, and how long the visit ran; then the
// lines, each under its speaker's face, the physician's on a quiet tint so the turns read.
const initialsOf = (name) => {
  const parts = String(name ?? '').replace(/^Dr\.?\s+/i, '').replace(/,.*$/, '').trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? [parts[0], parts.at(-1)] : parts).map((part) => part[0]).join('').toUpperCase() || '?';
};
export function transcriptFaces({ patientName = '', portrait = null, signer = '', clinicianLabel = '' }, esc) {
  return {
    patient: portrait ? `<img src="${esc(portrait)}" alt="" />` : esc(initialsOf(patientName)),
    clinician: esc(initialsOf(signer || clinicianLabel))
  };
}
function transcriptHeadHTML({ lines = [], patientName = '', signer = '', clinicianLabel = '', minutes = null, faces }, esc) {
  const count = (speaker) => lines.filter((line) => (speaker === 'clinician') === (line.speaker === 'clinician')).length;
  const person = (face, kind, name, role, n) => `<span class="transcript-person is-${kind}"><span class="visit-face" aria-hidden="true">${face}</span><span class="transcript-person-text"><strong>${esc(name)}</strong><small>${esc(`${role} · ${n} ${n === 1 ? 'line' : 'lines'}`)}</small></span></span>`;
  const length = Number.isFinite(minutes) ? `<span class="transcript-length">${esc(`${minutes} min`)}</span>` : '';
  return `<header class="transcript-head"><div class="transcript-people">${person(faces.patient, 'patient', patientName || 'Patient', 'Patient', count('patient'))}${person(faces.clinician, 'clinician', signer || clinicianLabel || 'Physician', 'Physician', count('clinician'))}</div>${length}</header>`;
}
function visitTranscriptHTML(encounter, { plan, transcriptBody, lines, minutes, karaBeside, patientName, head = '' }, esc) {
  const said = [lines ? `${lines} ${lines === 1 ? 'line' : 'lines'}` : 'Nothing said', Number.isFinite(minutes) ? `${minutes} min` : ''].filter(Boolean).join(' · ');
  const named = `${encounterTitle(encounter)} on ${longDay(encounter.started_at)}`;
  // With Kara beside it, her panel says what she has in view; closed, the page offers her.
  const kara = karaBeside
    ? ''
    : `<div class="visit-transcript-kara"><p>Talk it through with Kara AI: she has this transcript.</p><button type="button" class="amd-button" data-variant="secondary" data-size="compact" data-kara-open-transcript>Ask Kara AI</button></div>`;
  // The tab names it and counts its lines, and the head says how long the visit ran.
  return `<section class="rec-sec visit-transcript" aria-label="${esc(`Transcript, ${said}`)}" data-visit-transcript="${esc(`${named} (encounter ${encounter.encounter_id})`)}" data-visit-transcript-label="${esc(`Transcript · ${encounterTitle(encounter)}, ${shortDay(encounter.started_at)}`)}">
    ${lines ? kara : ''}${plan}${lines ? `<div class="transcript-card">${head}${transcriptBody}</div>` : transcriptBody}</section>`;
}

export function encounterHTML(parts, { esc, clinicianLabel = 'Clinician', patientName = '', problem = '', encounterPane = null, logs = [], summaryOrders = [], loop = null, visitView = 'wrap', karaBeside = false, portrait = null, signer = '' } = {}) {
  const { encounter, transcript, orders, note } = parts;
  const identity = identityHTML({
    icon: 'encounters',
    title: encounterTitle(encounter),
    status: { tone: recordTone('encounter', encounter), label: encounterStatus(encounter).label },
    line: [patientName, encounterWhen(encounter)]
  }, esc);
  // The plan the physician wrote going in, as she wrote it, once it has words. It is not
  // written here.
  const plan = parts.plan?.trim() ? sectionHTML({ title: 'Plan going in', body: textHTML(parts.plan, esc) }, esc) : '';
  // A visit held before the scribe kept transcripts has none, and says nothing about it.
  const faces = encounter.status === 'completed' ? transcriptFaces({ patientName, portrait, signer, clinicianLabel }, esc) : null;
  const transcriptBody = transcript?.lines?.length
    ? transcriptLinesHTML(transcript.lines, { esc, clinicianLabel, patientName, ask: encounter.status === 'completed', faces })
    : encounter.transcript_id ? `<p class="empty-state">${esc(encounter.status === 'in_progress' ? 'The transcript is kept here as the visit goes.' : 'Nothing was said.')}</p>` : '';
  let body = plan + sectionHTML({ title: 'Transcript', body: transcriptBody }, esc);
  const ended = encounter.status === 'completed';
  if (ended) {
    // An ended visit: the checklist that finishes it, or its transcript, with its orders beside
    // it (visitCompanionHTML). The summary is the checklist's last step, opened in the drawer.
    // A visit the scribe did not hear keeps no transcript, and has no Transcript view.
    const lines = transcript?.lines?.length ?? 0;
    const heard = Boolean(transcriptBody || plan);
    const showing = heard && visitView === 'transcript' ? 'transcript' : 'wrap';
    const main = showing === 'transcript'
      ? visitTranscriptHTML(encounter, { plan, transcriptBody, lines, minutes: visitMinutes(encounter), karaBeside, patientName,
        head: lines ? transcriptHeadHTML({ lines: transcript.lines, patientName, signer, clinicianLabel, minutes: visitMinutes(encounter), faces }, esc) : '' }, esc)
      : wrapUpHTML(encounter, note, patientName, esc, loop, orders);
    return recordPageHTML({
      label: `${encounterTitle(encounter)}, ${encounterWhen(encounter)}`,
      identity,
      problem,
      className: `encounter-wrap-page${showing === 'transcript' ? ' is-transcript' : ''}`,
      body: (heard ? visitViewTabsHTML(encounter, showing, lines, esc) : '') + main + visitCompanionHTML({ orders, results: parts.results, encounterId: encounter.encounter_id }, esc)
    }, esc);
  }
  return recordPageHTML({
    label: `${encounterTitle(encounter)}, ${encounterWhen(encounter)}`,
    identity,
    problem,
    body,
    context: linkedHTML([noteTie('Note', note, encounter), ...orders.map((order) => orderTie('Order', order)), ...parts.results.map(resultTie)], esc)
  }, esc);
}

// The patient as a note's summary names them: by first name, or, with no name known, as the
// patient.
const firstNameOf = (name) => String(name ?? '').trim().split(/\s+/)[0] || 'the patient';

// The note links to its encounter's summary after the visit ends.
function summaryTie(note, encounter, patientName) {
  if (!encounter || encounter.status === 'in_progress') return null;
  const sent = when(note.summary?.released_at);
  return { link: `For ${firstNameOf(patientName)}`, tab: 'encounters', id: encounter.encounter_id, pane: 'summary', name: 'After-visit summary',
    status: sent ? { tone: 'done', label: `Sent ${shortDay(sent)}` } : { tone: 'open', label: String(note.summary?.text ?? '').trim() ? 'Draft' : 'Not written' } };
}

const stampWords = (value) => (when(value) ? `${longDay(value)}, ${clockTime(value)}` : '');
// What kind a note is, for the list's filter: a visit's note, or the kind written outside one.
export function noteKind(parts) {
  return parts.encounter ? 'visit' : parts.note.note_type || NOTE_TYPES[0];
}
const KIND_WORDS = { visit: 'Visit notes', 'Progress note': 'Progress notes', 'Result note': 'Result notes', 'Care coordination note': 'Care coordination notes' };

// When a note belongs in time: its visit's start, or when it was written.
const noteMoment = (parts) => parts.encounter?.started_at ?? parts.note.created_at;

// A note as it reads: its lines as written, a line that names a part of the note (Subjective,
// Objective, Assessment, Plan) set as that part's heading.
const PART_HEADING = new RegExp(`^\\s*#*\\s*(${NOTE_SECTIONS.map(([, label]) => label).join('|')})\\s*(?::\\s*(.*))?$`, 'i');
// The note as it is written (Nov 30): one field, a line to a row, a row that is only a part's
// name (Subjective, Objective, Assessment, Plan) set in the heavier weight. main.js keeps the
// rows marked as she types, and reads the text back a row to a line.
export const isNotePartLine = (line) => { const named = PART_HEADING.exec(line); return Boolean(named) && !named[2]?.trim(); };
export function noteLinesHTML(value, esc) {
  return String(value ?? '').split('\n').map((line) => `<div class="note-line${isNotePartLine(line) ? ' is-part' : ''}">${line ? esc(line) : '<br>'}</div>`).join('');
}

function noteDocHTML(value, esc) {
  return `<div class="note-doc-text">${String(value).split('\n').map((line) => {
    const named = PART_HEADING.exec(line);
    if (!named) return `<span class="note-line">${esc(line)}</span>`;
    return `<strong class="note-part">${esc(named[1])}</strong>${named[2]?.trim() ? `<span class="note-line">${esc(named[2])}</span>` : ''}`;
  }).join('')}</div>`;
}

export function noteHTML(parts, { esc, problem = '', addendum = null, patientName = '', labs = [], signer = '', attested = null } = {}) {
  const { note, encounter, orders, results = [], toRead = [], toLink = [] } = parts;
  const signed = note.status === 'signed';
  const title = noteTitle(note, encounter);
  const sub = encounter ? encounterWhen(encounter) : stampWords(note.created_at);
  const writing = signed && addendum?.noteId === note.note_id;
  // A signed note is amended from the identity band. A draft is signed at its foot, under the
  // attestation (Nov 30): the statement she agrees to, ticked, opens Sign note, and what she
  // ticked is kept word for word with her signature.
  const action = !signed
    ? ''
    : writing ? '' : headButton('Add addendum', `data-addendum-start="${esc(note.note_id)}"`, esc);
  const ticked = attested === note.note_id;
  const attestation = signed
    ? (note.attestation ? sectionHTML({ title: 'Attestation', body: `<p class="note-attested">${esc(note.attestation)}</p><small class="rec-signed-line">${esc(`Signed ${signatureStamp(note.signed_by, note.signed_at)}`)}</small>` }, esc) : '')
    : `<section class="note-attest" aria-label="Attestation"><label class="note-attest-check"><input class="amd-checkbox" type="checkbox" data-note-attest="${esc(note.note_id)}"${ticked ? ' checked' : ''}><span><strong>Attestation</strong><span data-note-attest-text>${esc(noteAttestation(note, { signer, patientName, encounter }))}</span></span></label><div class="note-attest-actions"><small class="note-attest-hint" data-note-attest-hint${ticked ? ' hidden' : ''}>Tick the attestation to sign.</small><button type="button" class="amd-button" data-variant="primary" data-note-sign="${esc(note.note_id)}"${ticked ? '' : ' disabled'}>Sign note</button></div></section>`;
  // Whose note it is, when, and for a signed note who signed it and when: in one sentence
  // where the record can tell how it was written, or, as an addendum says it, "Signed" and
  // who and when.
  const stamp = signed ? signedLine(note) : '';
  const signedWords = stamp && !['scribe', 'physician'].includes(note.origin) ? `Signed ${stamp}` : stamp;
  const identity = identityHTML({
    icon: 'notes',
    title,
    status: scribeDraft(note) ? null : { tone: recordTone('note', note), label: signed ? 'Signed' : 'Draft' },
    line: [patientName, sub, signedWords],
    actions: action
  }, esc);
  // A note written outside a visit says what kind it is, chosen while it is a draft, first.
  const kind = !encounter && !signed
    ? labelledFieldHTML('Kind', `<span class="amd-select-wrap"><select class="amd-select rec-field is-natural" data-note-type="${esc(note.note_id)}" aria-label="Kind of note">${NOTE_TYPES.map((type) => `<option${type === note.note_type ? ' selected' : ''}>${esc(type)}</option>`).join('')}</select></span>`, esc)
    : '';
  // A note is one text (encounterRecord.js, noteText): a draft is written in one field, laid out
  // as its four parts under their names with what was drafted filled in; a signed note is read
  // as it was written, each part's name in the heavier weight, then what was added after.
  const sections = signed
    ? [`<section class="rec-sec note-doc" aria-label="Note">${noteDocHTML(noteText(note, { blankParts: false }) || 'Not recorded.', esc)}</section>`]
    : [`<section class="rec-sec note-write"><div id="vr-note-text" class="amd-input rec-field note-text-field" data-note-text contenteditable="true" role="textbox" aria-multiline="true" aria-label="Note" spellcheck="true">${noteLinesHTML(noteText(note), esc)}</div></section>`];
  // The scribe's draft (Jason, Nov 21) is written by a language model: until she signs it, it
  // sits in the AI draft field under "Draft from the visit". Her signature is the acceptance;
  // signed, it is plain.
  const draft = scribeDraft(note) ? `<div class="ai-draft note-draft">${draftLabelHTML(esc)}${sections.join('')}</div>` : sections.join('');
  const addenda = (note.addenda ?? []).map((item) => sectionHTML({ title: 'Addendum', body: `${textHTML(item.text, esc)}<small class="rec-signed-line">${esc(`Signed ${signatureStamp(item.signed_by, item.signed_at)}`)}</small>` }, esc));
  const writer = writing
    ? sectionHTML({ title: 'Addendum', body: `${addendum.orderId ? textHTML(`Order to link: ${addendum.orderName}`, esc) : ''}<textarea id="note-addendum" class="amd-input rec-field" data-addendum-text rows="3" aria-label="Addendum">${esc(addendum.text ?? '')}</textarea><div class="note-addendum-actions"><button type="button" class="amd-button" data-variant="tertiary" data-addendum-cancel>Cancel</button><button type="button" class="amd-button" data-variant="primary" data-addendum-sign>Sign addendum</button></div>` }, esc)
    : '';
  // A draft names the results it reads: each one back and not yet read, to tick. Signing the
  // note reads the ones ticked.
  const reading = new Set(results.map((order) => order.order_id));
  // A result ticked can name one value within it, a finding, chosen from the values it holds;
  // each one linked is listed under it, to unlink.
  const findingsIn = (order) => {
    const values = resultFindings(order, labs);
    if (!reading.has(order.order_id) || !values.length) return '';
    const linked = linkedFindings(note, order, labs);
    const open = values.filter((value) => !linked.some((item) => item.key === value.key));
    const rows = linked.map((finding) => `<li><span>${esc(findingWords(finding))}</span><small>${esc(shortDay(finding.observed_at))}</small><button type="button" class="rec-head-control amd-button" data-variant="secondary" data-size="compact" data-finding-unlink="${esc(finding.key)}" data-finding-order="${esc(order.order_id)}" aria-label="${esc(`Unlink ${finding.label}`)}">Unlink</button></li>`).join('');
    const choose = open.length ? `<span class="amd-select-wrap"><select class="amd-select rec-field is-natural" data-note-finding="${esc(order.order_id)}" aria-label="${esc(`Link a finding in ${order.what}`)}"><option value="" selected disabled>Link a finding</option>${open.map((value) => `<option value="${esc(value.key)}">${esc(findingWords(value))}</option>`).join('')}</select></span>` : '';
    return `<div class="rec-findings">${rows ? `<ul>${rows}</ul>` : ''}${choose}</div>`;
  };
  const selected = toRead.filter((order) => reading.has(order.order_id));
  const available = toRead.filter((order) => !reading.has(order.order_id));
  const selectedRows = selected.map((order) => `<li><label><input class="amd-checkbox" type="checkbox" data-note-read="${esc(order.order_id)}" checked><span>${esc(order.what)}</span><small>${esc(orderFulfilment(order, { dated: true }).label)}</small></label>${findingsIn(order)}</li>`).join('');
  const addResult = available.length ? `<span class="amd-select-wrap"><select class="amd-select rec-field is-natural rec-link-add" data-note-add-result aria-label="Add a reviewed result"><option value="" selected disabled>Add a result</option>${available.map((order) => `<option value="${esc(order.order_id)}">${esc(`${order.what}, ${shortDay(order.status_at)}`)}</option>`).join('')}</select></span>` : '';
  const reads = toRead.length ? sectionHTML({ title: 'Results reviewed', body: `${selectedRows ? `<ul class="rec-reads">${selectedRows}</ul>` : ''}${addResult}` }, esc) : '';
  // Linked lists the results tied to the note. What a draft only names is under Results read,
  // and joins Linked once the note is signed.
  // A draft can take in an order no note documents, chosen from those there are, and each
  // order in it can be taken out. A signed note's links are part of what was signed.
  const linkMore = !signed && toLink.length
    ? `<span class="amd-select-wrap"><select class="amd-select rec-field is-natural rec-link-add" data-note-link aria-label="Link an order"><option value="" selected disabled>Link an order</option>${toLink.map((order) => `<option value="${esc(order.order_id)}">${esc(`${order.what}, ${shortDay(order.ordered_at)}`)}</option>`).join('')}</select></span>`
    : '';
  const links = linkedHTML([encounterTie('Encounter', encounter), ...orders.map((order) => (signed ? orderTie('Order', order) : { ...orderTie('Order', order), remove: { attrs: `data-order-unlink="${esc(order.order_id)}"`, label: `Unlink ${order.what} from this note` } })), ...results.filter((order) => order.result_note_id === note.note_id).flatMap((order) => [resultTie(order), ...linkedFindings(note, order, labs).map((finding) => findingTie(order, finding))]), summaryTie(note, encounter, patientName)], esc, linkMore);
  // The page is the note: what she writes or reads, and what is attached to it. Its handlers
  // find the page by .note-page, and inside it the note by .vr-note and data-note, which hold
  // the body and the context together, as they find the summary by .rec-summary.
  return recordPageHTML({
    label: `${title}${sub ? `, ${sub}` : ''}`,
    identity,
    problem,
    body: `${kind}${draft}${signed ? attestation : ''}${addenda.join('')}${writer}${signed ? '' : attestation}`,
    context: `${reads}${links}`,
    className: `note-page${signed ? ' is-signed' : ''}`,
    colsClassName: 'vr-note',
    colsAttrs: `data-note="${esc(note.note_id)}"`
  }, esc);
}

// What an order is linked to: the encounter it was placed in, if any; the note it was placed
// in, or that it was placed in none; and the note that read its result or followed it.
function orderTies({ order, encounter, note, noteEncounter, result, resultEncounter }) {
  const placedNote = note && noteTie(note.encounter_id && note.encounter_id !== order.encounter_id ? 'Documented in' : 'Placed in', note, noteEncounter ?? (note.encounter_id === encounter?.encounter_id ? encounter : null));
  const resultNote = result && noteTie(followed(order) ? 'Followed in' : 'Result read in', result, resultEncounter);
  return [encounterTie('Encounter', encounter), placedNote, resultNote];
}

// What the identity band of an order says under its name: whose order it is, what kind, the
// day it was ordered, and who ordered it (the practice, for a standing order).
const orderLine = (order, patientName) => [patientName, kindWord(order), `Ordered ${longDay(order.ordered_at)}`, order.standing ? STANDING_ORDER : order.ordered_by ?? ''];
const orderStatus = (order) => ({ tone: recordTone('order', order), label: orderFulfilment(order, { dated: true }).label });

// What came back, on the order it came back on. A lab's values are the ones the chart's one
// record of clinical values holds for it; a genetic test's finding is the chart's genetic
// result, said as Genetics says it. Nothing here states a value of its own.
function resultsHTML(order, { labs = [], genetics = null }, esc) {
  if (order.status !== 'Resulted' || order.cancelled) return '';
  // Who marked it reviewed, and when, once she has.
  const reviewed = ['Reviewed', order.reviewed_at ? signatureStamp(order.reviewed_by, order.reviewed_at) : ''];
  if (order.kind === 'Lab') {
    const values = resultFindings(order, labs);
    if (!values.length) return '';
    const collected = [...new Set(values.map((value) => shortDay(value.observed_at)))];
    const rows = values.map((value) => `<tr><td>${esc(value.label)}</td><td>${esc(resultText(value.value, value.key))}</td><td>${esc(unitText(value.units))}</td><td class="patient-lab-flag-cell">${value.flag ? `<span class="patient-lab-flag">${esc(value.flag)}</span>` : ''}</td></tr>`).join('');
    const facts = factsHTML([['Collected', collected.length === 1 ? longDay(values[0].observed_at) : ''], reviewed], esc);
    return sectionHTML({ title: 'Results', body: `${facts}<table class="patient-lab-table rec-table rec-results"><thead><tr><th scope="col">Analyte</th><th scope="col">Result</th><th scope="col">Unit</th><th scope="col">Flag</th></tr></thead><tbody>${rows}</tbody></table>` }, esc);
  }
  if (order.kind === 'Genetic test' && genetics && genetics.panel === order.what) {
    const negative = genetics.result === 'negative';
    return sectionHTML({ title: 'Results', body: factsHTML(negative
      ? [['Finding', 'No variants found'], ['Genes tested', genetics.genes_tested ? String(genetics.genes_tested) : ''], reviewed]
      : [
        ['Finding', [genetics.classification, genetics.gene].filter(Boolean).join(' variant in ')],
        ['Variant', [genetics.coding_variant, genetics.protein_variant].filter(Boolean).join(' · ')],
        ['Zygosity', genetics.zygosity ?? ''],
        ['Associated condition', genetics.associated_condition ?? ''],
        reviewed
      ], esc) }, esc);
  }
  return '';
}

// A test or referral: what it is and where it stands, what came back, then what whoever
// fulfils it was told, what the patient has done about it, and beside it what placed it and
// the note that read its result.
function testHTML(parts, { esc, changing = null, problem = '', patientName = '', labs = [], genetics = null, drafts = [] }) {
  const { order } = parts;
  const booked = when(order.collection_at);
  const change = order.cancelled ?? order.hold ?? null;
  // What whoever fulfils it was told, in the form's order.
  const told = factsHTML([
    [placeWord(order.kind), order.sent_to ?? ''],
    ...(Array.isArray(order.details) ? order.details.map((detail) => [detail.label, detail.value ?? '']) : []),
    ['Due', order.due_at ? longDay(order.due_at) : ''],
    ['Diagnosis', order.diagnosis?.code ? `${order.diagnosis.code} ${order.diagnosis.label}` : ''],
    [catalogOf(order.kind)?.message ?? 'Instructions', order.message ?? '']
  ], esc);
  // What the patient has done about it (the collection they booked, the kit that reached
  // them, whether they have consented to the test) and who held or cancelled it, and why.
  const progress = factsHTML([
    // A follow-up is asked for by a day; the patient books the time, and until they have the
    // page says whose move it is.
    ['Booking', order.kind === 'Follow-up visit' && order.status === 'To be booked' && !order.cancelled ? `${firstNameOf(patientName).replace(/^t/, 'T')} books the time${order.due_at ? `, by ${longDay(order.due_at)}` : ''}` : ''],
    ['Collection', booked ? `Booked ${longDay(booked)} at ${clockTime(booked)}${order.collection_site ? `, ${order.collection_site}` : ''}` : ''],
    ['Kit', order.kit_delivered_at ? `Delivered ${longDay(order.kit_delivered_at)}` : ''],
    ['Consent', order.consent === 'given' ? 'Given' : order.consent === 'not_given' ? 'Not on record' : ''],
    [order.cancelled ? 'Cancelled by' : 'Held by', change?.by ?? ''],
    ['Reason', change?.reason ?? '']
  ], esc);
  const open = orderFulfilment(order).open;
  const writing = changing?.orderId === order.order_id ? changing : null;
  // The band's controls. A result back is marked reviewed from here with one click, and can
  // be read in a result note opened with it. An order still open can be held, released or
  // cancelled.
  const control = order.status === 'Resulted' && !order.result_note_id && !order.cancelled
    ? `${order.reviewed_at ? '' : headButton('Mark reviewed', `data-result-reviewed="${esc(order.order_id)}"`, esc, true)}${headButton('Write result note', `data-result-note="${esc(order.order_id)}"`, esc)}`
    : open && !writing
      ? (holdable(order)
        ? `<span class="amd-select-wrap rec-head-control order-change-select"><select class="amd-select is-natural" data-order-change="${esc(order.order_id)}" aria-label="Change order"><option value="" selected disabled>Change</option>${order.hold ? '<option value="release">Release hold</option>' : '<option value="hold">Put on hold</option>'}<option value="cancel">Cancel order</option></select></span>`
        : headButton('Cancel order', `data-order-change="${esc(order.order_id)}" value="cancel"`, esc))
      : '';
  // Holding or cancelling asks why, in the order's own page, under what it is and where it
  // stands.
  const form = writing ? `<form class="rx-form order-change-form" data-order-change-form="${esc(order.order_id)}" novalidate>
      <label class="rx-field"><span>${writing.action === 'cancel' ? 'Reason for cancelling' : 'Reason for the hold'}</span><input class="amd-input" name="reason" type="text" autocomplete="off" value="${esc(writing.reason ?? '')}"></label>
      ${writing.problem ? `<p class="error-line" role="alert">${esc(writing.problem)}</p>` : ''}
      <div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-order-change-cancel>${writing.action === 'cancel' ? 'Keep order' : 'Cancel'}</button><button type="submit" class="amd-button" data-variant="${writing.action === 'cancel' ? 'hazard' : 'primary'}">${writing.action === 'cancel' ? 'Cancel order' : 'Put on hold'}</button></div>
    </form>` : '';
  return recordPageHTML({
    label: order.what,
    identity: identityHTML({ icon: 'orders', title: order.what, status: orderStatus(order), line: orderLine(order, patientName), actions: control }, esc),
    problem,
    body: `${resultsHTML(order, { labs, genetics }, esc)}${sectionHTML({ title: 'Order', body: told }, esc)}${sectionHTML({ title: 'Progress', body: progress }, esc)}${form}`,
    context: linkedHTML(orderTies(parts), esc, addToNoteHTML(parts, drafts, esc))
  }, esc);
}

// An order no note documents can be put into one from its own page: a draft there is, or a
// new note, or a separately signed addendum to a prior visit.
function addToNoteHTML({ order, note }, drafts, esc) {
  if (note || order.standing || order.cancelled) return '';
  const choices = drafts.map(({ note: target, encounter }) => {
    const signed = target.status === 'signed';
    const title = `${noteTitle(target, encounter)}, ${shortDay(encounter?.started_at ?? target.created_at)}`;
    return `<option value="${esc(signed ? `addendum:${target.note_id}` : target.note_id)}">${esc(signed ? `${title} (addendum)` : title)}</option>`;
  }).join('');
  return `<span class="amd-select-wrap"><select class="amd-select rec-field is-natural rec-link-add" data-order-link="${esc(order.order_id)}" aria-label="Add to a note"><option value="" selected disabled>Add to a note</option>${choices}<option value="new">New note</option></select></span>`;
}

// A prescription with no pharmacy, said one way in the list and on its page.
const NO_PHARMACY = 'Kept for the patient to collect';

export function orderHTML(parts, { esc, changing = null, problem = '', patientName = '', labs = [], genetics = null, drafts = [] } = {}) {
  if (parts.order.kind !== 'Prescription') return testHTML(parts, { esc, changing, problem, patientName, labs, genetics, drafts });
  const { order } = parts;
  const pharmacy = pharmacyOf(order.pharmacy);
  const facts = factsHTML([
    ['Directions', order.directions],
    ['Supply', supplyLine(order)],
    ['Diagnosis', order.diagnosis?.code ? `${order.diagnosis.code} ${order.diagnosis.label}` : ''],
    // Its name, address and number on their own lines.
    ['Pharmacy', pharmacy ? [pharmacy.name, pharmacy.address, pharmacy.phone].filter(Boolean).join('\n') : NO_PHARMACY, { wide: true }]
  ], esc);
  return recordPageHTML({
    label: order.what,
    identity: identityHTML({ icon: 'orders', title: order.what, status: orderStatus(order), line: orderLine({ ...order, standing: false }, patientName) }, esc),
    body: sectionHTML({ title: 'Prescription', body: facts }, esc),
    context: linkedHTML(orderTies(parts), esc, addToNoteHTML(parts, drafts, esc))
  }, esc);
}

// Count each encounter once, including the newest held visit if only chart work remains.
export function unfinishedEncounters(record, loop = null) {
  const pending = new Set(encountersToFinish(record));
  return (record?.encounters ?? []).filter((encounter) => pending.has(encounter) || loopPending(loop, encounter) > 0);
}

// ---- A section's overview and its items' pages (Nov 30) ----
//
// Encounters, Notes and Orders each open on an overview: the section's head (its name, what it
// holds, and its one action, New note or New order), a search that narrows the rows as she types
// (main.js), any filter of its own, then its rows in groups, each group under a heading with its
// count, each row a bordered list's row (when, what, where it stands, the arrow) that opens the
// item. An item opens on a page of its own, full width, under a trail back to the overview, with
// its place among the others and the way to the one before and after.
const SEARCH_MARK = '<svg class="panel-search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
function overviewHeadHTML({ section, title, lede, action = '' }, esc) {
  return `<header class="screen-head enc-head record-head"><div><h1 id="${section}-title" tabindex="-1">${esc(title)}</h1>${lede ? `<p>${esc(lede)}</p>` : ''}</div>${action ? `<div class="record-actions">${action}</div>` : ''}</header>`;
}
function overviewToolsHTML({ section, noun, filter = '' }, esc) {
  return `<div class="panel-tools record-tools"><label class="panel-search">${SEARCH_MARK}<input type="search" class="amd-input record-search" data-record-search="${section}" placeholder="${esc(`Search ${noun}`)}" aria-label="${esc(`Search ${noun}`)}" autocomplete="off" /></label>${filter}</div>`;
}
function overviewRowHTML({ section, id, start, title, facts = '', stateHTML = '', search = '' }, esc) {
  const day = start ? shortDay(start) : '';
  const clock = when(start) ? clockTime(start) : '';
  return `<li data-search="${esc(String(search).toLowerCase())}"><button type="button" class="enc-row" data-record-go="${section}" data-record-item="${esc(id)}"><span class="enc-when"><strong>${esc(day)}</strong>${clock ? `<small>${esc(clock)}</small>` : ''}</span><span class="enc-what"><strong>${esc(title)}</strong>${facts ? `<small>${esc(facts)}</small>` : ''}</span><span class="enc-state">${stateHTML}</span>${ROW_MARK}</button></li>`;
}
function overviewGroupHTML({ id, title, rows }, esc) {
  return rows.length ? `<section class="enc-group" aria-labelledby="${id}" data-record-group><div class="companion-sec-head"><h2 id="${id}">${esc(title)}</h2><span class="companion-count">${rows.length}</span></div><ul class="enc-list">${rows.join('')}</ul></section>` : '';
}
function overviewHTML({ section, title, lede, action = '', tools = true, noun, filter = '', groups, empty }, esc) {
  const body = groups.join('');
  return `<section class="record-overview enc-overview" data-record-overview-of="${section}" aria-labelledby="${section}-title">${overviewHeadHTML({ section, title, lede, action }, esc)}${body && tools ? overviewToolsHTML({ section, noun, filter }, esc) : ''}${body || `<p class="empty-state">${esc(empty)}</p>`}${body ? '<p class="empty-state" data-record-search-empty hidden>Nothing matches.</p>' : ''}</section>`;
}
// An item's page: `items` in time order, each { id, label }; `noun` names one ("visit").
function detailHTML({ section, title, items, chosenId, noun, page }, esc) {
  const at = items.findIndex((item) => item.id === chosenId);
  const chosen = items[at];
  const step = (item, words, mark) => item
    ? `<button type="button" class="enc-step" data-record-go="${section}" data-record-item="${esc(item.id)}" aria-label="${esc(`${words}: ${item.label}`)}">${mark}</button>`
    : `<button type="button" class="enc-step" disabled aria-label="${esc(words)}">${mark}</button>`;
  const Noun = noun[0].toUpperCase() + noun.slice(1);
  const steps = at >= 0 && items.length > 1 ? `<div class="enc-steps">${step(items[at - 1], `Earlier ${noun}`, PREV_MARK)}<span>${esc(`${Noun} ${at + 1} of ${items.length}`)}</span>${step(items[at + 1], `Later ${noun}`, NEXT_MARK)}</div>` : '';
  const trail = `<nav class="enc-trail" aria-label="${esc(title)}"><ol><li><button type="button" class="enc-trail-back" data-record-overview="${section}">${BACK_MARK}${esc(title)}</button></li><li aria-current="page">${esc(chosen?.label ?? '')}</li></ol>${steps}</nav>`;
  return `<section class="record-detail enc-detail" data-record-detail="${esc(chosenId ?? '')}">${trail}<div class="enc-page">${page}</div></section>`;
}

// Encounters (Nov 30): an overview of every visit with this patient, and each visit on a page
// of its own, full width, under a trail back to the overview with the visits either side.
// `upcoming` is the patient's visits still to come (nextVisit.js, upcomingVisits).
export function encountersView(record, { esc, selected = null, clinicianLabel = 'Clinician', patientName = '', problem = '', encounterPane = null, loop = null, visitView = null, karaBeside = false, portrait = null, signer = '', upcoming = [] } = {}) {
  const items = [...(record?.encounters ?? [])].sort((a, b) => String(a.started_at ?? '').localeCompare(String(b.started_at ?? '')));
  const chosen = items.find((encounter) => encounter.encounter_id === selected);
  if (!chosen) return encountersOverviewHTML(record, items, { esc, patientName, loop, upcoming });
  const parts = encounterParts(record, chosen.encounter_id);
  return detailHTML({
    section: 'encounters', title: 'Encounters', noun: 'visit', chosenId: chosen.encounter_id,
    items: items.map((encounter) => ({ id: encounter.encounter_id, label: `${encounterTitle(encounter)}, ${shortDay(encounter.started_at)}` })),
    page: encounterHTML(parts, {
      esc, clinicianLabel, patientName, problem, encounterPane, loop, karaBeside, portrait, signer,
      visitView: visitView?.encounterId === chosen.encounter_id ? visitView.view : 'wrap',
      logs: summaryLogs(record, chosen.encounter_id, parts.note),
      summaryOrders: ordersForNote(record, parts.note)
    })
  }, esc);
}

const BACK_MARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5.5L8.5 12l6.5 6.5"/></svg>';
const PREV_MARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5.5L8.5 12l6.5 6.5"/></svg>';
const NEXT_MARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>';
const ROW_MARK = '<svg class="enc-row-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>';
const longClock = (value) => (when(value) ? clockTime(value) : '');

// The overview, by what each visit asks of her: those still to finish first (each with how far
// its checklist has come and the step now open), then those to come, then those done, newest
// first. Each row opens its visit. A visit to come can be joined from its row.
function encountersOverviewHTML(record, items, { esc, patientName, loop, upcoming }) {
  const newestFirst = [...items].reverse();
  const finishing = [];
  const past = [];
  for (const encounter of newestFirst) {
    const parts = encounterParts(record, encounter.encounter_id);
    const orders = parts?.orders?.length ?? 0;
    const length = visitMinutes(encounter);
    const facts = [length ? `${length} min` : '', orders ? `${orders} ${orders === 1 ? 'order' : 'orders'}` : ''].filter(Boolean).join(' · ');
    const search = [encounterTitle(encounter), shortDay(encounter.started_at), ...(parts?.orders ?? []).map((order) => order.what)].join(' ');
    const row = (stateHTML) => overviewRowHTML({ section: 'encounters', id: encounter.encounter_id, start: encounter.started_at, title: encounterTitle(encounter), facts, stateHTML, search }, esc);
    if (encounter.status === 'in_progress') { finishing.push(row(statusHTML({ tone: 'open', label: 'In progress' }, esc))); continue; }
    const steps = wrapStepsOf(encounter, parts?.note ?? null, patientName, esc, loopFor(loop, encounter), parts?.orders ?? []);
    const { left, done, ready } = wrapStanding(steps);
    if (!ready) {
      const bar = `<span class="enc-bar" aria-hidden="true">${steps.map((one) => `<span${one.done ? ' class="is-done"' : ''}></span>`).join('')}</span>`;
      finishing.push(row(`<span class="enc-progress">${bar}<span>${esc(`${done} of ${steps.length} done`)}</span></span><small>${esc(`Next: ${left[0].title}`)}</small>`));
    } else {
      past.push(row(`<small>${esc([parts?.note ? (parts.note.status === 'signed' ? 'Note signed' : 'Note draft') : 'No note', parts?.note?.summary?.released_at ? 'Summary sent' : ''].filter(Boolean).join(' · '))}</small>`));
    }
  }
  const upcomingRows = upcoming.map((visit, index) => {
    const start = visit.start;
    const title = titleOf(visit.visit_type, visit.modality);
    return `<li data-search="${esc(`${title} ${shortDay(start)} upcoming`.toLowerCase())}" class="enc-row is-static"><span class="enc-when"><strong>${esc(shortDay(start))}</strong><small>${esc(clockTime(start))}</small></span><span class="enc-what"><strong>${esc(title)}</strong>${visit.duration_min ? `<small>${esc(`${visit.duration_min} min`)}</small>` : ''}</span><span class="enc-state">${index === 0 ? `<button type="button" class="amd-button" data-variant="secondary" data-size="compact" data-join-visit="${esc(visit.visit_id)}">Join visit</button>` : '<small>Scheduled</small>'}</span></li>`;
  });
  const total = items.length;
  const lede = total ? `${total} ${total === 1 ? 'visit' : 'visits'} held${upcoming.length ? `, ${upcoming.length} to come` : ''}` : upcoming.length ? `${upcoming.length} to come` : '';
  return overviewHTML({
    section: 'encounters', title: 'Encounters', lede, noun: 'visits',
    groups: [
      overviewGroupHTML({ id: 'enc-finishing', title: 'Needs finishing', rows: finishing }, esc),
      overviewGroupHTML({ id: 'enc-upcoming', title: 'Upcoming', rows: upcomingRows }, esc),
      overviewGroupHTML({ id: 'enc-past', title: 'Past visits', rows: past }, esc)
    ],
    empty: 'Each visit you hold with this patient is kept here, with its transcript.'
  }, esc);
}

// Notes over time. The column is always there: notes still to sign first, then the signed
// ones by month, newest first. Each row names the note as it is named everywhere, and under
// it its day and whether it is signed. With more than one kind of note, the column can show
// one kind.
export function notesView(record, { esc, selected = null, problem = '', kind = 'all', addendum = null, patientName = '', labs = [], signer = '', attested = null } = {}) {
  const all = notesOf(record);
  const inTime = [...all].sort((a, b) => String(noteMoment(a) ?? '').localeCompare(String(noteMoment(b) ?? '')));
  const chosen = all.find((parts) => parts.note.note_id === selected);
  if (chosen) {
    return detailHTML({
      section: 'notes', title: 'Notes', noun: 'note', chosenId: chosen.note.note_id,
      items: inTime.map((parts) => ({ id: parts.note.note_id, label: `${noteTitle(parts.note, parts.encounter)}, ${shortDay(noteMoment(parts))}` })),
      page: noteHTML(chosen, { esc, problem, addendum, patientName, labs, signer, attested })
    }, esc);
  }
  // The overview: those to sign first (the notes the inbox lists), then the rest, newest first.
  // With more than one kind of note, a filter chooses which to show.
  const kinds = [...new Set(all.map(noteKind))];
  const showing = kind !== 'all' && kinds.includes(kind) ? kind : 'all';
  const shown = [...inTime].reverse().filter((parts) => showing === 'all' || noteKind(parts) === showing);
  const waiting = new Set(unsignedNotes(record).map((parts) => parts.note.note_id));
  const row = (parts) => {
    const { note, encounter } = parts;
    const signed = note.status === 'signed';
    const facts = [encounter ? 'Visit note' : note.note_type, (parts.orders?.length ?? 0) ? `${parts.orders.length} ${parts.orders.length === 1 ? 'order' : 'orders'}` : ''].filter(Boolean).join(' · ');
    const label = signed ? `Signed ${shortDay(note.signed_at)}` : scribeDraft(note) ? SCRIBE_DRAFT_LABEL : 'Draft';
    const search = [noteTitle(note, encounter), facts, label, noteText(note, { blankParts: false })].join(' ').slice(0, 4000);
    return overviewRowHTML({ section: 'notes', id: note.note_id, start: noteMoment(parts), title: noteTitle(note, encounter), facts, stateHTML: statusHTML({ tone: recordTone('note', note), label }, esc), search }, esc);
  };
  const filter = kinds.length > 1
    ? `<div class="amd-segmented panel-filter" role="group" aria-label="Show">${[['all', 'All', all.length], ...kinds.map((key) => [key, KIND_WORDS[key] ?? key, all.filter((parts) => noteKind(parts) === key).length])].map(([key, label, n]) => `<button type="button" data-note-kind="${esc(key)}" aria-pressed="${key === showing}" class="${key === showing ? 'on' : ''}">${esc(label)}<span class="companion-count">${n}</span></button>`).join('')}</div>`
    : '';
  const toSign = all.filter((parts) => waiting.has(parts.note.note_id)).length;
  return overviewHTML({
    section: 'notes', title: 'Notes', noun: 'notes', filter,
    lede: all.length ? `${all.length} ${all.length === 1 ? 'note' : 'notes'}${toSign ? `, ${toSign} to sign` : ''}` : '',
    action: `<button type="button" class="amd-button" data-variant="primary" data-size="compact" data-note-new>New note</button>`,
    groups: [
      overviewGroupHTML({ id: 'notes-to-sign', title: 'To sign', rows: shown.filter((parts) => waiting.has(parts.note.note_id)).map(row) }, esc),
      overviewGroupHTML({ id: 'notes-rest', title: 'All notes', rows: shown.filter((parts) => !waiting.has(parts.note.note_id)).map(row) }, esc)
    ],
    empty: 'A note opens with each encounter. New note writes one outside a visit.'
  }, esc);
}

// The note an order placed from the chart will be documented in, as its form says it.
export function documentedLine(record) {
  const note = draftNoteForOrders(record);
  if (!note) return '';
  const encounter = note.encounter_id ? (record?.encounters ?? []).find((candidate) => candidate.encounter_id === note.encounter_id) ?? null : null;
  return `Documented in the ${noteTitle(note, encounter)}, ${shortDay(encounter?.started_at ?? note.created_at)} (draft).`;
}

// What an order being written is called, in its head and in the narrow chart's select.
const newOrderTitle = (writing) => (writing.kind === 'Prescription' ? 'New prescription' : orderHeading(writing.kind));

// An order being written in the chart, outside a visit: the form the visit's panel uses, in
// the place of the open order.
export function newOrderFormHTML(record, writing, { esc, pharmacies = {}, allergies = null, home = null, conflictingSupplement = null }) {
  const documented = documentedLine(record);
  return writing.kind === 'Prescription'
    ? prescriptionFormView(writing.draft, { esc, problem: writing.problem ?? '', onFile: pharmacies.onFile ?? null, choices: pharmacies.choices ?? [], heading: false, documented, scope: 'chart', allergies, conflictingSupplement })
    : orderFormView(writing.draft, { esc, problem: writing.problem ?? '', heading: false, documented, scope: 'chart', home });
}

// It is a record page: the identity band names the form, with no status, and the form is its
// body. Its handlers find it by .rec-new-order.
function newOrderHTML(record, writing, { esc, pharmacies = {}, allergies = null, home = null }) {
  const form = newOrderFormHTML(record, writing, { esc, pharmacies, allergies, home });
  const title = newOrderTitle(writing);
  return recordPageHTML({ label: title, identity: identityHTML({ icon: 'orders', title }, esc), body: form, className: 'rec-new-order' }, esc);
}

export function ordersView(record, { esc, selected = null, writing = null, changing = null, problem = '', pharmacies = {}, allergies = null, home = null, patientName = '', labs = [], genetics = null } = {}) {
  const items = ordersOf(record);
  const inTime = [...items].sort((a, b) => String(a.order.ordered_at ?? '').localeCompare(String(b.order.ordered_at ?? '')));
  const listed = inTime.map(({ order }) => ({ id: order.order_id, label: `${order.what}, ${shortDay(order.ordered_at)}` }));
  // New order opens its form on a page of its own, under the trail back to the overview.
  const newOrder = newOrderControl(esc, 'chart');
  if (writing) {
    return detailHTML({ section: 'orders', title: 'Orders', noun: 'order', chosenId: '__new', items: [{ id: '__new', label: newOrderTitle(writing) }], page: newOrderHTML(record, writing, { esc, pharmacies, allergies, home }) }, esc);
  }
  const chosen = items.find((parts) => parts.order.order_id === selected);
  if (chosen) {
    return detailHTML({
      section: 'orders', title: 'Orders', noun: 'order', chosenId: chosen.order.order_id, items: listed,
      page: orderHTML(chosen, { esc, changing, problem, patientName, labs, genetics, drafts: notesOf(record).filter(({ note, encounter }) => encounter?.status !== 'in_progress' && (note.status === 'draft' || (note.status === 'signed' && encounter))) })
    }, esc);
  }
  // The overview: results waiting to be read first, then orders still open, then those closed,
  // newest first. Each row says where it stands and, in gold, documentation it lacks.
  const row = ({ order }) => {
    const facts = [kindWord(order) || 'Order', order.sent_to ? `${placeWord(order.kind)} ${order.sent_to}` : '', orderDue(order)].filter(Boolean).join(' · ');
    const lacks = documentationLine(record, order);
    const search = [order.what, facts, orderFulfilment(order).label, order.diagnosis?.code, order.diagnosis?.label].filter(Boolean).join(' ');
    return overviewRowHTML({ section: 'orders', id: order.order_id, start: order.ordered_at, title: order.what, facts, stateHTML: `${statusHTML({ tone: recordTone('order', order), label: orderFulfilment(order).label }, esc)}${lacks ? `<small class="is-lacking">${esc(lacks)}</small>` : ''}`, search }, esc);
  };
  const newest = [...inTime].reverse();
  const closed = (order) => Boolean(order.cancelled) || recordTone('order', order) === 'done';
  const review = newest.filter(({ order }) => !order.cancelled && recordTone('order', order) === 'due');
  const open = newest.filter(({ order }) => !closed(order) && recordTone('order', order) !== 'due');
  const done = newest.filter(({ order }) => closed(order));
  return overviewHTML({
    section: 'orders', title: 'Orders', noun: 'orders',
    lede: items.length ? `${items.length} ${items.length === 1 ? 'order' : 'orders'}${review.length ? `, ${review.length} to review` : ''}` : '',
    action: newOrder,
    groups: [
      overviewGroupHTML({ id: 'orders-review', title: 'Needs your review', rows: review.map(row) }, esc),
      overviewGroupHTML({ id: 'orders-open', title: 'Open', rows: open.map(row) }, esc),
      overviewGroupHTML({ id: 'orders-closed', title: 'Closed', rows: done.map(row) }, esc)
    ],
    empty: 'Prescriptions, tests and referrals you order are kept here, each with the note that documents it.'
  }, esc);
}

// The section for a tab, or null for one that is not a record section.
// A side drawer over a visit's wrap-up (stage K1): what a wrap-up row's action opens, beside the
// encounter rather than in place of it, so finishing a visit is done from one screen. It holds
// the page that row is about, as that page is drawn in the chart: the Assessment & Plan (drawn
// by dashboardApp.js and handed in), an order being written, the visit's note, its after-visit
// summary, or a booked order. Closing it, or finishing what it holds, returns to the wrap-up.
// The mark for a control that opens in a new window: a box with an arrow leaving it.
const NEW_WINDOW_ICON = '<svg class="open-window-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>';
const DRAWER_CLOSE = '<button type="button" class="amd-button amd-panel-head__close wrap-drawer-close" data-variant="tertiary" data-wrap-drawer-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
const DRAWER_LABELS = { plan: 'Assessment & Plan', order: 'New order', note: 'Visit note', summary: 'After-visit summary', 'view-order': 'Order' };
export function wrapDrawerHTML(record, drawer, { esc, planHTML = '', writing = null, problem = '', addendum = null, patientName = '', labs = [], signer = '', attested = null, genetics = null, pharmacies = {}, allergies = null, home = null, approveBands = [], changing = null } = {}) {
  if (!drawer) return '';
  let body = '';
  let label = DRAWER_LABELS[drawer.kind] ?? 'Wrap-up';
  let headAction = '';
  if (drawer.kind === 'plan') {
    body = `<div class="wrap-drawer-plan">${planHTML}</div>`;
  } else if (drawer.kind === 'order' && writing) {
    label = newOrderTitle(writing);
    body = newOrderHTML(record, writing, { esc, pharmacies, allergies, home });
  } else if (drawer.kind === 'note') {
    const parts = notesOf(record).find(({ note }) => note.note_id === drawer.id);
    if (parts) body = noteHTML(parts, { esc, problem, addendum, patientName, labs, signer, attested });
  } else if (drawer.kind === 'summary') {
    const parts = encounterParts(record, drawer.id);
    if (parts?.note) {
      const identity = identityHTML({ icon: 'notes', title: 'After-visit summary', line: [patientName, encounterTitle(parts.encounter)] }, esc);
      const summary = `<div class="rec-sec">${encounterSummaryHTML(parts.note, ordersForNote(record, parts.note), summaryLogs(record, drawer.id, parts.note), patientName, esc, parts.encounter)}</div>`;
      body = recordPageHTML({ label, identity, problem, body: summary }, esc);
    }
  } else if (drawer.kind === 'view-order') {
    const parts = ordersOf(record).find(({ order }) => order.order_id === drawer.id);
    if (parts) {
      body = orderHTML(parts, { esc, changing, problem, patientName, labs, genetics });
      // A result is named as one; from either, the order opens in full in the chart's Orders.
      label = followed(parts.order) ? 'Order' : 'Result';
      headAction = `<button type="button" class="amd-button open-window" data-variant="tertiary" data-size="compact" data-order-window="${esc(parts.order.order_id)}">Open in Orders<span class="pw-visually-hidden"> (opens in a new window)</span>${NEW_WINDOW_ICON}</button>`;
    }
  }
  if (!body) return '';
  // The checklist's first step is finished here: her approval of the Assessment & Plan as it
  // stands (each band still to confirm), from the foot of the drawer whatever she has scrolled to.
  // Kara's drafts are never covered by it; each stays a draft until she accepts it.
  const foot = drawer.kind === 'plan' && approveBands.length
    ? `<footer class="wrap-drawer-foot"><p>Kara's drafts stay drafts until you accept them.</p><button type="button" class="amd-button" data-variant="primary" data-wrap-approve="${esc(approveBands.join(' '))}">Approve Assessment &amp; Plan</button></footer>`
    : '';
  return `<div class="wrap-drawer-scrim" data-wrap-drawer-close></div>
  <aside class="wrap-drawer${drawer.entering ? ' is-entering' : ''}" role="dialog" aria-modal="true" aria-labelledby="wrap-drawer-title" data-wrap-drawer="${esc(drawer.kind)}">
    <header class="amd-panel-head wrap-drawer-head"><h2 class="amd-panel-head__title" id="wrap-drawer-title">${esc(label)}</h2>${headAction ? `<div class="amd-panel-head__actions">${headAction}${DRAWER_CLOSE}</div>` : DRAWER_CLOSE}</header>
    <div class="wrap-drawer-body">${body}</div>${foot}
  </aside>`;
}

export function recordView(tab, record, options) {
  if (tab === 'encounters') return encountersView(record, options);
  if (tab === 'notes') return notesView(record, options);
  if (tab === 'orders') return ordersView(record, options);
  return null;
}
