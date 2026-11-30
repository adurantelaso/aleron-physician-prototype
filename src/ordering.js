// Ordering a test, a study, a referral, a follow-up or outside records: what each kind of
// order can be, where it can go, where it can stand, and the form that completes one. A
// prescription has its own form, in prescribing.js; everything else a physician orders is
// here. The kinds of order, their statuses and the diagnoses an order is for are defined
// here once, for the record, the chart and the visit alike. The same form is used in a
// visit's panel and in the chart's Orders, so an order can be placed outside a visit.
//
// In production the tests come from the record system's order catalog and the places from
// its directory of labs, imaging centers and specialists. Here the list is what a
// preventive practice orders most, and the places are those the chart already works with,
// plus stand-ins for an imaging center.

import { diagnosisFieldHTML, readDiagnosis } from './prescribing.js?v=amd-1';
import { DIAGNOSTIC_TESTS, IMAGING_STUDIES, LAB_TESTS, SPECIALTIES } from './orderNames.js?v=names-1';
import { readSearch, searchCleared, searchFieldHTML, searchMatches, searchState, searchWords } from './searchField.js?v=amd-1';

const MAILED = 'Mailed to the patient';
const IMAGING = ['Bay Heart and Imaging Center', 'Coastal Radiology'];
// Who fulfils the home sleep apnea test: it mails the device, and its physician reads it.
const SLEEP_LAB = 'Lakeshore Sleep Diagnostics';

// What an order needs said for whoever fulfils it (an item's `details`), each one of:
//   choice   one of a short list, `chosen` unless she changes it
//   boxes    any of a list; `least` of them to sign
//   confirm  one box she must tick to sign, saying `statement`
//   filled   a line the application fills, from the record (`from`) or as written (`value`)
const INSTRUCTION_FIELDS = [
  { key: 'patient_instructions', label: 'Patient instructions' },
  { key: 'vendor_instructions', label: 'Vendor instructions' }
];
const SHIPS_TO = { key: 'ships_to', label: 'Ships to', type: 'filled', from: 'home', missing: 'There is no home address and mobile number on record.' };
const SLEEP_TEST_DETAILS = [
  { key: 'device', label: 'Device', type: 'choice', options: ['Fingertip sensor, disposable', 'Nasal airflow, chest belt and oximeter'], chosen: 'Fingertip sensor, disposable' },
  { key: 'nights', label: 'Nights', type: 'choice', options: ['1 night', '2 nights', '3 nights'], chosen: '2 nights' },
  SHIPS_TO,
  { key: 'reasons', label: 'Reasons for the test', type: 'boxes', options: ['Loud snoring', 'Breathing pauses seen by someone else', 'Gasping or choking at night', 'Sleepy during the day', 'Unrefreshing sleep', 'High blood pressure'], least: 1, missing: 'Tick at least one reason for the test.' },
  // The conditions the American Academy of Sleep Medicine's guideline sends to a study in a
  // sleep laboratory instead.
  { key: 'suitable', label: 'Suitable for a home test', type: 'confirm', statement: 'No significant heart or lung disease, nerve or muscle weakness, long-term opioid use, stroke or severe insomnia', missing: 'Confirm the patient is suitable for a home test.' },
  { key: 'read_by', label: 'Read by', type: 'filled', value: `A board-certified sleep medicine physician at ${SLEEP_LAB}` }
];

// Each kind of order: the word for what is ordered, what can be ordered, and where it goes
// unless the item names its own places. A referral goes to the specialty it names.
//   several   more than one item can go on one form; each is its own order once signed
//   timed     the order can be for later ('required': it must say when)
//   message   what the form calls the words written to whoever receives the order
//   from      the order names, in the physician's words, who holds what is asked for
//   diagnosis false for an order that is not for a diagnosis
export const ORDER_CATALOG = Object.freeze([
  { kind: 'Lab', label: 'Test', several: true, timed: true, places: ['Quest', 'Labcorp'], items: [
    'Lipid panel and ApoB', 'Lipoprotein(a)', 'HbA1c', 'Comprehensive metabolic panel', 'Renal function panel, UACR', 'TSH and free T4', 'High-sensitivity CRP', 'Complete blood count', 'Iron studies and ferritin', 'PSA, total and free',
    'Cystatin C with eGFR', 'Fasting insulin and glucose', 'Urinalysis', 'Thyroid peroxidase antibodies', 'Vitamin D, 25-hydroxy', 'Vitamin B12 and folate', 'Celiac serology (tTG-IgA, total IgA)', 'Fecal immunochemical test (FIT)'
  ] },
  { kind: 'Imaging', label: 'Study', timed: true, places: IMAGING, items: [
    'Coronary artery calcium score (CT)', 'Coronary CT angiography', 'Low-dose chest CT, lung cancer screening', 'Carotid ultrasound', 'Echocardiogram', 'Bone density scan (DEXA)', 'DEXA body composition', 'Abdominal ultrasound', 'Prostate MRI, multiparametric'
  ] },
  { kind: 'Diagnostic test', label: 'Test', timed: true, places: IMAGING, items: [
    '12-lead ECG', 'Exercise stress test', 'Cardiopulmonary exercise test',
    { what: 'Home sleep apnea test', places: [SLEEP_LAB], details: SLEEP_TEST_DETAILS },
    { what: 'Ambulatory heart monitor, 14 days', places: [MAILED], details: [SHIPS_TO] },
    { what: 'Ambulatory blood pressure monitor, 24 hours', places: [MAILED], details: [SHIPS_TO] }
  ] },
  { kind: 'Referral', label: 'Specialty', message: 'Reason for referral', places: [], items: [
    'Cardiology', 'Sleep medicine', 'Endocrinology', 'Nephrology', 'Urology', 'Gastroenterology', 'Genetic counseling', 'Registered dietitian'
  ] },
  { kind: 'Genetic test', label: 'Panel', places: ['Invitae'], items: [
    'Invitae Familial Hypercholesterolemia Panel', 'Invitae Comprehensive Genetic Risk Panel'
  ] },
  { kind: 'Home test kit', label: 'Kit', timed: true, places: ['Tasso'], items: ['Follow-up blood kit'] },
  // A follow-up is asked for by when it should be; the patient books the time. Every visit
  // is a video visit, so the kind is its one item and there is nothing to choose.
  { kind: 'Follow-up visit', label: 'Visit', timed: 'required', message: 'Purpose', diagnosis: false, places: [], items: ['Follow-up visit'] },
  // Records another lab or clinic holds: the practice asks for them on the patient's behalf.
  { kind: 'Records request', label: 'Record', from: 'Requested from', message: 'Details', diagnosis: false, places: [], items: [
    'Genetic test report', 'Laboratory results', 'Imaging report and images', 'Pathology or procedure report', 'Visit notes'
  ] }
].map((entry) => Object.freeze({ separateInstructions: !entry.message, message: 'Instructions', ...entry, items: entry.items.map((item) => (typeof item === 'string' ? { what: item, places: null } : item)) })));

// What each kind's search holds behind its common choices (orderNames.js): every name, with
// its other names. The common choices are among them.
const MORE = { Lab: LAB_TESTS, Imaging: IMAGING_STUDIES, 'Diagnostic test': DIAGNOSTIC_TESTS, Referral: SPECIALTIES };
export function orderNamesOf(kind) {
  return MORE[kind] ?? catalogOf(kind)?.items.map((item) => ({ what: item.what, also: [] })) ?? [];
}

// Every kind of order, prescription first. New order offers each of them.
export const ORDER_KINDS = Object.freeze(['Prescription', ...ORDER_CATALOG.map((entry) => entry.kind)]);
export const NEW_ORDER_KINDS = ORDER_KINDS;

// Where an order of each kind can stand, in the order it gets there. A prescription is
// done once it is signed: sent when it has a pharmacy, otherwise kept for the patient to
// collect. A test is done once resulted, a referral or a follow-up once completed, and a
// request for records once they are received.
export const ORDER_STATUSES = Object.freeze({
  Prescription: Object.freeze(['Signed', 'Sent']),
  Lab: Object.freeze(['Awaiting collection', 'Sample in transit', 'Resulted']),
  'Genetic test': Object.freeze(['Sent', 'Sample in transit', 'Resulted']),
  'Home test kit': Object.freeze(['Sent', 'Sample in transit', 'Resulted']),
  Imaging: Object.freeze(['Sent', 'Scheduled', 'Resulted']),
  'Diagnostic test': Object.freeze(['Sent', 'Scheduled', 'Resulted']),
  Referral: Object.freeze(['Sent', 'Scheduled', 'Completed']),
  'Follow-up visit': Object.freeze(['To be booked', 'Scheduled', 'Completed']),
  'Records request': Object.freeze(['Requested', 'Received'])
});
const DONE_STATUSES = ['Resulted', 'Completed', 'Received'];

// When an order is for: now, or after a time the physician names. The day it falls due is
// counted from the day it is signed.
export const ORDER_WHEN = Object.freeze([
  { key: 'now', label: 'Now' },
  { key: '1w', label: 'In 1 week', days: 7 },
  { key: '2w', label: 'In 2 weeks', days: 14 },
  { key: '3w', label: 'In 3 weeks', days: 21 },
  { key: '4w', label: 'In 4 weeks', days: 28 },
  { key: '6w', label: 'In 6 weeks', days: 42 },
  { key: '3m', label: 'In 3 months', months: 3 },
  { key: '6m', label: 'In 6 months', months: 6 },
  { key: '12m', label: 'In 12 months', months: 12 }
].map((item) => Object.freeze(item)));

// The moment an order signed now falls due; null for one that is for now.
export function dueAt(key, now = Date.now()) {
  const when = ORDER_WHEN.find((item) => item.key === key);
  if (!when || (!when.days && !when.months)) return null;
  const at = new Date(now);
  if (when.days) at.setDate(at.getDate() + when.days);
  if (when.months) at.setMonth(at.getMonth() + when.months);
  return at.toISOString();
}

const hasPharmacy = (value) => Boolean(String(typeof value === 'string' ? value : value?.name ?? '').trim());

// Where an order stands the moment it is signed.
export function initialStatus(kind, order = null) {
  if (kind === 'Prescription') return hasPharmacy(order?.pharmacy) ? 'Sent' : 'Signed';
  return ORDER_STATUSES[kind]?.[0] ?? 'Sent';
}

// A status as an order of its kind can hold it; anything else is where it started.
export function knownStatus(kind, status, order = null) {
  return kind !== 'Prescription' && ORDER_STATUSES[kind]?.includes(status) ? status : initialStatus(kind, order);
}

const SHORT_DAY = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
const SHORT_DAY_YEAR = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const dayOf = (value) => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
};

// Where an order stands, said once for every place that shows it: its status, with the day
// it got there when that is not the day it was ordered (or always, when asked), and whether
// it is still open.
export function orderFulfilment(order, { dated = false } = {}) {
  // A cancelled order is closed; one on hold is still open, and says it is held.
  const changed = order?.cancelled ? ['Cancelled', order.cancelled.at, false] : order?.hold ? ['On hold', order.hold.at, true] : null;
  if (changed) {
    const since = dayOf(changed[1]);
    return { label: since ? `${changed[0]} ${SHORT_DAY.format(since)}` : changed[0], open: changed[2] };
  }
  const status = order?.kind === 'Prescription' ? initialStatus('Prescription', order) : knownStatus(order?.kind, order?.status, order);
  const at = dayOf(order?.status_at) ?? dayOf(order?.ordered_at);
  const ordered = dayOf(order?.ordered_at);
  const moved = at && (!ordered || at.toDateString() !== ordered.toDateString());
  const label = at && (dated || moved) ? `${status} ${SHORT_DAY.format(at)}` : status;
  return { label, open: order?.kind !== 'Prescription' && !DONE_STATUSES.includes(status) };
}

// The day an order for later falls due, as a list says it: "Due Dec 26", with the year
// when it is not the year it was ordered in. Nothing for an order that is for now.
export function orderDue(order) {
  const due = dayOf(order?.due_at);
  if (!due) return '';
  const ordered = dayOf(order?.ordered_at);
  return `Due ${(ordered && ordered.getFullYear() !== due.getFullYear() ? SHORT_DAY_YEAR : SHORT_DAY).format(due)}`;
}

// An order sent somewhere can be put on hold. A follow-up to be booked and a request for
// records have nothing in motion to hold: they are cancelled or left to stand.
export const holdable = (order) => !['Prescription', 'Follow-up visit', 'Records request'].includes(order?.kind);

// When an order for later was asked for, in the physician's words ("in 2 weeks"), for a
// sentence. Nothing for an order that is for now or that does not say.
export function orderWhenWords(order) {
  const when = ORDER_WHEN.find((item) => item.key === order?.when);
  return when && (when.days || when.months) ? when.label.toLowerCase() : '';
}

export function catalogOf(kind) {
  return ORDER_CATALOG.find((entry) => entry.kind === kind) ?? null;
}

// Where an item can go: its own places, or its kind's.
export function placesFor(kind, what) {
  const entry = catalogOf(kind);
  if (!entry) return [];
  return catalogItem(kind, what)?.places ?? entry.places;
}

// A common choice of a kind by its name, with what it carries; none for one from the wider list.
export function catalogItem(kind, what) {
  return catalogOf(kind)?.items.find((item) => item.what === what) ?? null;
}

// The details an item's order needs, in the form's order; none for most.
export function detailsOf(kind, what) {
  return catalogItem(kind, what)?.details ?? [];
}

// What the record fills in: the patient's home address and mobile number.
export function homeLine(home) {
  const address = String(home?.address ?? '').trim();
  const mobile = String(home?.mobile ?? '').trim();
  return address && mobile ? `${address} · Mobile ${mobile}` : '';
}

// A new item's details as they start: each choice at its usual one, nothing ticked, and what
// the application fills.
function startingDetails(details, home) {
  return Object.fromEntries(details.map((detail) => [detail.key,
    detail.type === 'choice' ? detail.chosen
      : detail.type === 'boxes' ? []
        : detail.type === 'confirm' ? false
          : detail.from === 'home' ? homeLine(home) : detail.value]));
}

// What is still missing from the details before the order can be signed.
function detailProblems(details, values = {}) {
  return details.flatMap((detail) => {
    const value = values?.[detail.key];
    if (detail.type === 'choice') return detail.options.includes(value) ? [] : [`Choose the ${detail.label.toLowerCase()}.`];
    if (detail.type === 'boxes') return (Array.isArray(value) ? value.filter((item) => detail.options.includes(item)).length : 0) >= (detail.least ?? 0) ? [] : [detail.missing];
    if (detail.type === 'confirm') return value === true ? [] : [detail.missing];
    if (detail.from === 'home') return String(value ?? '').trim() ? [] : [detail.missing];
    return [];
  });
}

// The details as a signed order keeps them, each a field of its page, in the form's order.
export function signedDetails(kind, what, values = {}, draft = {}) {
  const details = detailsOf(kind, what).map((detail) => {
    const value = values?.[detail.key];
    const said = detail.type === 'boxes' ? detail.options.filter((item) => (value ?? []).includes(item)).join('; ')
      : detail.type === 'confirm' ? (value === true ? detail.statement : '')
        : detail.type === 'filled' && !detail.from ? detail.value
          : String(value ?? '');
    return { key: detail.key, label: detail.label, value: said };
  });
  if (catalogOf(kind)?.separateInstructions) {
    for (const { key, label } of INSTRUCTION_FIELDS) {
      const value = String(draft[key] ?? '').trim();
      if (value) details.push({ key, label, value });
    }
  }
  return details;
}

export function orderInstructions(order) {
  return Array.isArray(order?.details) ? order.details.filter(detail => INSTRUCTION_FIELDS.some(field => field.key === detail?.key)) : [];
}

// The problems with an order's details, for the record to refuse it on.
export function orderDetailProblems(kind, what, values) {
  return detailProblems(detailsOf(kind, what), values);
}

// A kind whose one item is the kind itself has nothing to choose: its form does not ask,
// and a new order of it already holds the item.
function settled(entry) {
  return entry?.items.length === 1 && entry.items[0].what === entry.kind;
}

// What the record calls an order of this kind for this item.
export function orderWhat(kind, item) {
  if (!item) return item;
  if (kind === 'Referral') return `${item} referral`;
  return item;
}

// The kind of an order where it is said beside its name; nothing when the name says it.
export function kindWord(order) {
  return String(order?.what ?? '').startsWith(order?.kind) ? '' : order?.kind ?? '';
}

// What the place an order goes to is called, for its kind.
export function placeWord(kind) {
  if (kind === 'Referral') return 'Referred to';
  return catalogOf(kind)?.from ?? 'Sent to';
}

// A blank order of a kind. A test or a study is for now unless the physician says later; a
// follow-up has to say when.
export function orderDraft(kind) {
  const entry = catalogOf(kind);
  return { kind, items: settled(entry) ? [entry.kind] : [], sent_to: '', when: entry?.timed === true ? 'now' : '', diagnosis: null, message: '' };
}

// The draft with one of its items taken off.
export function withoutOrderItem(draft, what) {
  return { ...draft, items: draft.items.filter((item) => item !== what) };
}

// What still has to be said before an order of this kind can be signed, first thing first.
export function orderProblems(draft) {
  const entry = catalogOf(draft?.kind);
  if (!entry) return ['Choose what kind of order this is.'];
  const problems = [];
  if (!draft.items?.length) problems.push(`Choose a ${entry.label.toLowerCase()}.`);
  if (entry.from && !String(draft.sent_to ?? '').trim()) problems.push('Say who holds the record.');
  else if (entry.places.length && !String(draft.sent_to ?? '').trim()) problems.push('Choose where it goes.');
  if (entry.timed === 'required' && !ORDER_WHEN.some((item) => item.key === draft.when && item.key !== 'now')) problems.push('Choose when.');
  if (entry.diagnosis !== false && !draft.diagnosis?.code) problems.push('Choose the diagnosis it is for.');
  for (const item of draft.items ?? []) problems.push(...detailProblems(detailsOf(draft.kind, item), draft.details));
  return [...new Set(problems)];
}

// A kind whose items are searched: any with more than one to choose from. A kind with one
// item keeps its short choice.
const searched = (entry) => entry.items.length > 1;
const PLURALS = { Study: 'studies', Specialty: 'specialties' };
const plural = (label) => PLURALS[label] ?? `${label.toLowerCase()}s`;

// What is ordered, as a search over the kind's list. A kind that takes several lists what is
// chosen under the field, each with the one word that takes it off again; choosing adds one
// and empties the field for the next.
function itemFieldHTML(draft, entry, { esc, scope }) {
  const state = searchState(draft, 'item');
  const query = state?.text ?? '';
  const first = entry.several ? '' : draft.items[0] ?? '';
  const common = new Set(entry.items.map((item) => item.what));
  const names = new Map(orderNamesOf(entry.kind).map((item) => [item.what, item.also]));
  const candidates = [
    ...entry.items.map((item) => ({ value: item.what, name: item.what, also: names.get(item.what) ?? [], common: true })),
    ...[...names].filter(([what]) => !common.has(what)).map(([what, also]) => ({ value: what, name: what, also }))
  ].filter((item) => !entry.several || !draft.items.includes(item.value));
  const rows = searchMatches(candidates, query).map((item) => ({ value: item.value, name: item.name }));
  const chosen = entry.several && draft.items.length
    ? `<ul class="order-items">${draft.items.map((what) => `<li><span>${esc(what)}</span><button type="button" class="order-item-remove amd-button" data-variant="tertiary" data-size="compact" data-order-remove="${esc(what)}" aria-label="${esc(`Remove ${what}`)}">Remove</button></li>`).join('')}</ul>`
    : '';
  return searchFieldHTML({ field: 'item', label: entry.several ? `${entry.label}s` : entry.label, prompt: `Search ${plural(entry.label)}`, chosen: first, shown: first, state, rows, typedRows: searchWords(query).length > 0, open: !draft.items.length, scope, attrs: 'data-order-item', esc, after: chosen });
}

const HEADINGS = { Lab: 'New lab order', Imaging: 'New imaging order', 'Diagnostic test': 'New diagnostic test', Referral: 'New referral', 'Genetic test': 'New genetic test', 'Home test kit': 'New home test kit', 'Follow-up visit': 'New follow-up visit', 'Records request': 'New records request' };
export const orderHeading = (kind) => HEADINGS[kind] ?? 'New order';

// The form, completed in the visit's panel or in the chart's Orders. Choosing the item
// fills where it goes with its first place; every field stays the physician's to change.
// Signing sends it. `documented` says which note the order will be documented in, where
// the form is not in a visit's panel.
// The fields of an item's details, in their order: two choices side by side as two short
// choices are; a line the application fills, as text with what it carries; boxes, each a row
// she can tick.
// Choices short enough to read in half the form's width, in the visit's narrow panel too.
const SHORT_CHOICE = 20;
const shortChoices = (options) => options.every((option) => String(option).length <= SHORT_CHOICE);

function detailsHTML(details, values = {}, { esc, scope, home }) {
  const filled = (detail) => (detail.from === 'home' ? homeLine(home) : detail.value);
  const fields = details.map((detail) => {
    const id = `${scope}-detail-${detail.key.replace(/_/g, '-')}`;
    const name = `detail:${detail.key}`;
    if (detail.type === 'choice') return { pairs: shortChoices(detail.options), html: `<label class="rx-field"><span>${esc(detail.label)}</span><span class="amd-select-wrap"><select class="amd-select" name="${esc(name)}" data-order-detail>${detail.options.map((option) => `<option value="${esc(option)}"${option === values?.[detail.key] ? ' selected' : ''}>${esc(option)}</option>`).join('')}</select></span></label>` };
    if (detail.type === 'filled') {
      const value = filled(detail);
      // The address and the mobile number each take a line, so a narrow panel never splits the number.
      const lines = value ? value.split(' · ') : ['Not on record'];
      return { html: `<div class="rx-field order-filled"><span>${esc(detail.label)}</span><div>${lines.map((line) => `<p>${esc(line)}</p>`).join('')}</div>${detail.from ? `<input type="hidden" name="${esc(name)}" value="${esc(value)}">` : ''}</div>` };
    }
    const options = detail.type === 'boxes' ? detail.options : [detail.statement];
    const ticked = (option) => (detail.type === 'boxes' ? (values?.[detail.key] ?? []).includes(option) : values?.[detail.key] === true);
    return { html: `<div class="rx-field order-boxes" role="group" aria-labelledby="${esc(`${id}-label`)}"><span id="${esc(`${id}-label`)}">${esc(detail.label)}</span>${options.map((option) => `<label><input class="amd-checkbox" type="checkbox" name="${esc(name)}" value="${esc(detail.type === 'boxes' ? option : 'yes')}"${ticked(option) ? ' checked' : ''} data-order-detail><span>${esc(option)}</span></label>`).join('')}</div>` };
  });
  let html = '';
  for (let at = 0; at < fields.length; at += 1) {
    if (fields[at].pairs && fields[at + 1]?.pairs) {
      html += `<div class="order-pair">${fields[at].html}${fields[at + 1].html}</div>`;
      at += 1;
    } else html += fields[at].html;
  }
  return html;
}

export function orderFormView(draft, { esc, problem = '', documented = '', heading = true, scope = 'form', home = null }) {
  const entry = catalogOf(draft.kind);
  if (!entry) return '';
  const label = entry.label.toLowerCase();
  const option = (value, text, chosen) => `<option value="${esc(value)}"${value === chosen ? ' selected' : ''}>${esc(text)}</option>`;
  const prompt = (text) => `<option value="" selected disabled>${esc(text)}</option>`;
  const first = draft.items[0] ?? '';
  const item = settled(entry) ? ''
    : searched(entry) ? itemFieldHTML(draft, entry, { esc, scope })
      : `<label class="rx-field"><span>${esc(entry.label)}</span><span class="amd-select-wrap"><select class="amd-select" name="item" data-order-item>${first ? '' : prompt(`Choose a ${label}`)}${entry.items.map((candidate) => option(candidate.what, candidate.what, first)).join('')}</select></span></label>`;
  const places = placesFor(draft.kind, first);
  const place = entry.from
    ? `<label class="rx-field"><span>${esc(entry.from)}</span><input class="amd-input" name="sent_to" type="text" autocomplete="off" value="${esc(draft.sent_to)}"></label>`
    : places.length && first
      ? `<label class="rx-field"><span>Sent to</span><span class="amd-select-wrap"><select class="amd-select" name="sent_to" data-order-place>${draft.sent_to ? '' : prompt('Choose where it goes')}${places.map((candidate) => option(candidate, candidate, draft.sent_to)).join('')}</select></span></label>`
      : '';
  const whens = ORDER_WHEN.filter((candidate) => entry.timed !== 'required' || candidate.key !== 'now');
  const when = entry.timed
    ? `<label class="rx-field"><span>When</span><span class="amd-select-wrap"><select class="amd-select" name="when" data-order-when>${whens.some((candidate) => candidate.key === draft.when) ? '' : prompt('Choose when')}${whens.map((candidate) => option(candidate.key, candidate.label, draft.when)).join('')}</select></span></label>`
    : '';
  const diagnosis = entry.diagnosis === false ? ''
    : diagnosisFieldHTML(draft, { esc, scope, attrs: 'data-order-diagnosis' });
  // Two short choices share a row: where it goes and when, or what is ordered and when. A
  // search takes the form's whole width, since its list needs it, and so does a choice
  // whose words would be cut in half the width.
  const pair = (a, b) => `<div class="order-pair">${a}${b}</div>`;
  const pairedFields = place && when && shortChoices(places) ? `${item}${pair(place, when)}`
    : item && !place && when && !searched(entry) ? pair(item, when)
      : `${item}${place}${when}`;
  const instructionField = (key, label, rows) => {
    const labelId = esc(`${scope}-${key}-label`);
    return `<label class="rx-field"><span id="${labelId}">${esc(label)}</span><textarea class="amd-input" name="${key}" rows="${rows}" aria-labelledby="${labelId}">${esc(draft[key] ?? '')}</textarea></label>`;
  };
  const instructions = entry.separateInstructions
    ? `<div class="order-instructions">${INSTRUCTION_FIELDS.map(({ key, label }) => instructionField(key, label, 3)).join('')}</div>`
    : '';
  // An older draft's general instructions keep their original label and recipient ambiguity.
  const message = !entry.separateInstructions || draft.message ? instructionField('message', entry.message, 2) : '';
  const details = !entry.several && first ? detailsHTML(detailsOf(draft.kind, first), draft.details, { esc, scope, home }) : '';
  return `<form class="rx-form order-form" data-order-form novalidate>
    ${scope === 'visit' ? '<div class="visit-order-fields">' : ''}
    ${heading ? `<h3>${esc(orderHeading(draft.kind))}</h3>` : ''}
    ${pairedFields}
    ${details}
    ${diagnosis}
    ${instructions}
    ${message}
    ${documented ? `<p class="rx-meta order-documented">${esc(documented)}</p>` : ''}
    ${scope === 'visit' ? '</div>' : ''}
    ${problem ? `<p class="error-line" role="alert">${esc(problem)}</p>` : ''}
    <div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-order-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary" data-order-sign${draft.items.length ? '' : ' disabled'}>Sign and send</button></div>
  </form>`;
}

// The draft as the form now reads it. A new item brings its first place; on a kind that
// takes several, a chosen item is added to those already there.
function readDetails(form, details, values) {
  const boxes = (name) => (typeof form.querySelectorAll === 'function' ? [...form.querySelectorAll(`[name="${name}"]`)] : null);
  return Object.fromEntries(details.map((detail) => {
    const name = `detail:${detail.key}`;
    const field = form.querySelector(`[name="${name}"]`);
    if (!field) return [detail.key, values?.[detail.key]];
    if (detail.type === 'boxes') return [detail.key, boxes(name)?.filter((box) => box.checked).map((box) => box.value) ?? values?.[detail.key] ?? []];
    if (detail.type === 'confirm') return [detail.key, Boolean(field.checked)];
    if (detail.type === 'filled') return [detail.key, detail.from ? field.value : detail.value];
    return [detail.key, detail.options.includes(field.value) ? field.value : values?.[detail.key]];
  }));
}

// `home` is the patient's home address and mobile number, for a detail the record fills.
export function readOrderForm(form, draft, { home = null } = {}) {
  const entry = catalogOf(draft.kind);
  if (!entry) return draft;
  const value = (name) => form.querySelector(`[name="${name}"]`)?.value ?? '';
  const search = readSearch(form, draft);
  const picked = value('item');
  // Emptying the field of a kind that takes one takes what was chosen off the form.
  const items = !entry.several && searchCleared(form, 'item') ? []
    : !picked || draft.items.includes(picked) ? draft.items : entry.several ? [...draft.items, picked] : [picked];
  const first = items[0] ?? '';
  const places = placesFor(draft.kind, first);
  const chosen = value('sent_to');
  const sentTo = entry.from ? chosen
    : draft.kind === 'Referral' ? first
      : first !== (draft.items[0] ?? '') ? places[0] ?? ''
        : places.includes(chosen) ? chosen : (places.includes(draft.sent_to) ? draft.sent_to : places[0] ?? '');
  const when = ORDER_WHEN.some((candidate) => candidate.key === value('when')) ? value('when') : draft.when;
  const next = { ...draft, items, sent_to: sentTo, when, diagnosis: readDiagnosis(form, draft), message: form.querySelector('[name="message"]') ? value('message') : draft.message ?? '' };
  if (entry.separateInstructions) {
    for (const { key } of INSTRUCTION_FIELDS) {
      next[key] = form.querySelector(`[name="${key}"]`)?.value ?? draft[key] ?? '';
    }
  }
  // An item's details: a new item starts its own; otherwise the form says them.
  const details = entry.several ? [] : detailsOf(draft.kind, first);
  if (details.length) next.details = first !== (draft.items[0] ?? '') || !draft.details ? startingDetails(details, home) : readDetails(form, details, draft.details);
  else delete next.details;
  return search ? { ...next, search } : next;
}
