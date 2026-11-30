// What a visit leaves in the chart, and how its parts relate.
//
// The encounter is the hub. It begins when the physician has joined a visit and the call
// has connected, and everything the visit leaves hangs from it, each kept on its own so
// none depends on another being finished:
//
//   - the note, opened as a draft the moment the encounter begins, since an encounter is
//     documented. The physician may work on it during the visit or after; the scribe's
//     draft fills it until they change it; signing locks it;
//   - the transcript, kept as it is said, whether or not the note is ever signed;
//   - the orders, signed and sent during the visit, each naming its encounter, and through
//     it its note. An order is never held for the note. Every order is kept in one list,
//     whatever its kind: a prescription is an order of the kind 'Prescription', written in
//     a visit; a test or a referral may be placed in a visit or in a note written outside
//     one (a result note that refers the patient on), or on its own (the tests ordered when
//     the patient joined). Once a test's result is back, the note that read it is named too:
//     a draft note names the results it reads, and signing the note makes each one read in it.
//
//   - what the physician recorded of the patient's history: a medicine, an allergy, a
//     condition, an operation or a relative's condition the patient told her of, or that
//     there is none. Each is kept with who recorded it, when, and the visit it was in.
//
// The note shows the orders and transcript it is tied to, and an order shows its note:
// every order names the note it was placed in. An order whose note is not signed lacks its
// documentation. An encounter whose note is not signed after it ends is for the physician
// to finish. Here everything is kept on this device, one record per patient; in
// production each part is written to the record system as it happens.
import { DIAGNOSES, prescriptionLine } from './prescribing.js?v=amd-1';
import { ORDER_KINDS, ORDER_STATUSES, catalogOf, dueAt, holdable, initialStatus, knownStatus, orderDetailProblems, orderFulfilment, orderInstructions, orderProblems, orderWhat, signedDetails } from './ordering.js?v=amd-1';

export { ORDER_KINDS, ORDER_STATUSES };
export const RECORD_PREFIX = 'aleron.physician.visit-record.v1';
export const NOTE_SECTIONS = [
  ['subjective', 'Subjective'],
  ['objective', 'Objective'],
  ['assessment', 'Assessment'],
  ['plan', 'Plan']
];
const MAX_REFILLS = 11;
// What a note written outside a visit is.
export const NOTE_TYPES = ['Progress note', 'Result note', 'Care coordination note'];

const text = (value) => (typeof value === 'string' ? value.trim() : '');

// How a visit is held, in words, and the one way every screen names an encounter: its kind
// and how it was held, unless the kind already says so ("Video visit", not "Video visit by
// video"; "Follow-up visit by video").
export const MODALITY_WORDS = Object.freeze({ video: 'by video' });
export function encounterTitle(visitType, modality) {
  const type = text(visitType) || 'Visit';
  const how = MODALITY_WORDS[modality] ?? '';
  const said = how && type.toLowerCase().includes(how.replace(/^by /, ''));
  return said || !how ? type : `${type} ${how}`;
}

// The one name a note goes by, wherever it is shown: its visit's kind and "note", or, for a
// note written outside a visit, its kind ("Result note").
export function noteTitle(note, encounter = null) {
  if (encounter?.visit_type) return `${encounter.visit_type} note`;
  return note?.note_type || (note?.encounter_id ? 'Visit note' : NOTE_TYPES[0]);
}
const array = (value) => (Array.isArray(value) ? value : []);
const clone = (value) => JSON.parse(JSON.stringify(value));

export function recordKey(patientId) {
  return `${RECORD_PREFIX}:${patientId}`;
}

export function emptyRecord(patientId) {
  return { patient_id: patientId, encounters: [], transcripts: [], orders: [], notes: [] };
}

// A prescription kept on this device before prescriptions were orders, as the order it is.
function prescriptionAsOrder(item) {
  const pharmacy = pharmacyOf(item.pharmacy);
  return {
    order_id: item.prescription_id, patient_id: item.patient_id, kind: 'Prescription', what: prescriptionLine(item),
    encounter_id: item.encounter_id ?? null, note_id: null, ordered_at: item.signed_at ?? null, ordered_by: text(item.signed_by) || null,
    diagnosis: item.diagnosis ?? null, status: initialStatus('Prescription', { pharmacy }), status_at: item.signed_at ?? null, result_note_id: null,
    medication: item.medication, strength: item.strength, form: item.form, route: item.route, directions: item.directions,
    quantity: item.quantity, quantity_unit: item.quantity_unit, days_supply: item.days_supply, refills: item.refills,
    pharmacy, source: item.source === 'heard' ? 'heard' : 'physician'
  };
}

export function readRecord(storage, patientId) {
  try {
    const kept = JSON.parse(storage?.getItem(recordKey(patientId)) ?? 'null');
    if (!kept || kept.patient_id !== patientId) return emptyRecord(patientId);
    const orders = array(kept.orders);
    const moved = array(kept.prescriptions).filter((item) => item?.prescription_id && !orders.some((order) => order.order_id === item.prescription_id)).map(prescriptionAsOrder);
    return {
      patient_id: patientId,
      encounters: array(kept.encounters),
      transcripts: array(kept.transcripts),
      orders: [...moved, ...orders],
      notes: array(kept.notes),
      ...(array(kept.patient_history).length ? { patient_history: kept.patient_history } : {}),
      ...(keptLogRequests(kept.log_requests).length ? { log_requests: keptLogRequests(kept.log_requests) } : {}),
      ...(keptPlans(kept.plans).length ? { plans: keptPlans(kept.plans) } : {}),
      ...(keptPlanRows(kept.plan_rows).length ? { plan_rows: keptPlanRows(kept.plan_rows) } : {}),
      // Her decisions on Assessment & Plan (stage J2): the bands she confirmed, each action's
      // in-practice choice, each question's, and Kara's drafts with what she did with them.
      // planRecord.js reads each one's shape.
      ...(kept.plan_bands && typeof kept.plan_bands === 'object' && !Array.isArray(kept.plan_bands) ? { plan_bands: kept.plan_bands } : {}),
      ...Object.fromEntries(['plan_actions', 'plan_questions', 'plan_items'].filter((key) => array(kept[key]).length).map((key) => [key, array(kept[key]).filter((item) => item && typeof item === 'object')]))
    };
  } catch {
    return emptyRecord(patientId);
  }
}

// The physician's own plan going in for a visit, in her words, kept with the visit it is for
// by the visit's id (an encounter held for the visit has the same id). Nothing in the app
// writes one since the encounter brief left it (Nov 20); a plan already kept on the device is
// still read: on the visit's page and by Kara. Kara's service is told the record without it
// (withoutPlans).
function keptPlans(value) {
  return array(value).filter((plan) => plan && typeof plan.visit_id === 'string' && plan.visit_id && typeof plan.text === 'string' && plan.text.trim());
}

export function visitPlan(record, visitId) {
  return keptPlans(record?.plans).find((plan) => plan.visit_id === visitId)?.text ?? '';
}

// What she has decided on the chart's Plan (planRecord.js): one record a row, kept with the
// chart's orders on this device and cleared with them. Read back whole; planRecord.js reads
// each row's state.
function keptPlanRows(value) {
  return array(value).filter((row) => row && typeof row === 'object' && typeof row.row_id === 'string' && row.row_id);
}

// The record without her plan going in for a visit, as Kara's service is told it
// (sendVisitRecord in nextVisit.js). Her decisions on the chart's Plan (`plan_rows`) stay: Kara
// reads the Plan (recordForKara's `plan`).
export function withoutPlans(record) {
  if (!record || typeof record !== 'object' || !('plans' in record)) return record;
  const { plans: _plans, ...rest } = record;
  return rest;
}

// Lets go of every patient's record kept on this device: its encounters, transcripts, notes,
// orders, history added, plans and decisions on the chart's Plan. What the record system holds (the workspace file) is not
// kept here and stays. Returns how many records went.
export function clearRecords(storage) {
  try {
    const keys = [];
    for (let index = 0; index < (storage?.length ?? 0); index += 1) {
      const key = storage.key(index);
      if (typeof key === 'string' && key.startsWith(`${RECORD_PREFIX}:`)) keys.push(key);
    }
    keys.forEach((key) => storage.removeItem(key));
    return keys.length;
  } catch {
    return 0;
  }
}

export function writeRecord(storage, record) {
  try {
    storage?.setItem(recordKey(record.patient_id), JSON.stringify(record));
  } catch {}
  return record;
}

const stamp = (now) => new Date(now).toISOString();

function findEncounter(record, encounterId) {
  const encounter = record.encounters.find((candidate) => candidate.encounter_id === encounterId);
  if (!encounter) throw new Error('That visit is not on record.');
  return encounter;
}

// Joining a visit opens its encounter. Joining it again while it is in progress carries on
// the same one. An encounter that ended stays ended unless she rejoins it (resumeEncounter).
// A visit the scribe does not hear keeps no transcript.
export function beginEncounter(input, visit, now = Date.now(), { scribed = true } = {}) {
  const record = clone(input);
  const id = text(visit?.visit_id);
  if (!id) throw new Error('A visit is required.');
  const existing = record.encounters.find((candidate) => candidate.encounter_id === id);
  if (existing) return existing.status === 'in_progress' ? openNote(record, id, now) : input;
  record.encounters.unshift({
    encounter_id: id,
    patient_id: record.patient_id,
    visit_type: text(visit.visit_type) || 'Visit',
    modality: text(visit.modality) || null,
    scheduled_date: text(visit.date) || null,
    scheduled_time: text(visit.time) || null,
    scheduled_minutes: Number.isInteger(visit.duration_min) ? visit.duration_min : null,
    started_at: stamp(now),
    ended_at: null,
    status: 'in_progress',
    held_here: true,
    transcript_id: scribed ? `${id}:transcript` : null,
    note_id: null,
    scribe_draft: null
  });
  return openNote(record, id, now);
}

// The encounter's note, opened as a draft from what the scribe has so far, when it has none.
function openNote(record, encounterId, now) {
  const encounter = findEncounter(record, encounterId);
  if (record.notes.some((candidate) => candidate.note_id === encounter.note_id)) return record;
  const draft = encounter.scribe_draft?.sections ?? {};
  const sections = Object.fromEntries(NOTE_SECTIONS.map(([key]) => [key, text(draft[key])]));
  const note = {
    note_id: `${encounterId}:note`,
    encounter_id: encounterId,
    patient_id: record.patient_id,
    transcript_id: encounter.transcript_id,
    sections,
    // How the note began: as the scribe's draft, or empty for the physician to write. A
    // later draft from the scribe fills a note she has not written in, and it is then the
    // scribe's (saveScribeDraft). A note kept before this was recorded says neither.
    origin: drafted(sections) ? 'scribe' : 'physician',
    ...(text(encounter.scribe_draft?.summary) ? { summary: { text: text(encounter.scribe_draft.summary), edited: false } } : {}),
    edited: false,
    status: 'draft',
    created_at: stamp(now),
    updated_at: stamp(now),
    signed_at: null
  };
  record.notes.unshift(note);
  encounter.note_id = note.note_id;
  return record;
}

// `talked` is how long the call ran, in seconds, all its parts together, so a visit rejoined
// carries its clock and its transcript on from there.
export function endEncounter(input, encounterId, now = Date.now(), { talked = null } = {}) {
  const record = clone(input);
  const encounter = findEncounter(record, encounterId);
  encounter.status = 'completed';
  encounter.ended_at = stamp(now);
  if (Number.isFinite(talked) && talked >= 0) encounter.talked_seconds = Math.round(talked);
  return record;
}

// An encounter can be rejoined after the call dropped or ended early: it is the same
// encounter, in progress again, with its transcript, orders and note as they were. One whose
// note is signed is finished and is never reopened.
export function canRejoin(record, encounterId) {
  const encounter = array(record?.encounters).find((candidate) => candidate.encounter_id === encounterId);
  if (!encounter || encounter.status !== 'completed' || !encounter.held_here) return false;
  return findNote(record, encounter.note_id)?.status !== 'signed';
}

export function resumeEncounter(input, encounterId, now = Date.now()) {
  if (!canRejoin(input, encounterId)) return input;
  const record = clone(input);
  const encounter = findEncounter(record, encounterId);
  encounter.status = 'in_progress';
  encounter.ended_at = null;
  encounter.resumed_at = stamp(now);
  return record;
}

// Where a rejoined visit carries on from: what was said, how long the call ran, and the
// scribe's draft so far.
export function rejoinPoint(record, encounterId) {
  const parts = encounterParts(record, encounterId);
  if (!parts) return null;
  const lines = array(parts.transcript?.lines);
  const lastAt = lines.reduce((latest, line) => Math.max(latest, Number(line.at) || 0), -1);
  const talked = Number.isFinite(parts.encounter.talked_seconds) ? parts.encounter.talked_seconds : lastAt + 1;
  return { lines, seconds: Math.max(talked, lastAt + 1, 0), draft: parts.encounter.scribe_draft?.sections ?? null, summary: parts.encounter.scribe_draft?.summary ?? '' };
}

// The transcript as it stands: finished lines only, in the order they were said.
export function saveTranscript(input, encounterId, lines, now = Date.now()) {
  const record = clone(input);
  const encounter = findEncounter(record, encounterId);
  const said = array(lines)
    .filter((line) => line?.final !== false && text(line?.text))
    .map((line) => ({ speaker: line.speaker === 'clinician' ? 'clinician' : 'patient', text: text(line.text), at: Number.isFinite(line.at) ? line.at : 0 }));
  const transcript = { transcript_id: encounter.transcript_id, encounter_id: encounterId, patient_id: record.patient_id, lines: said, updated_at: stamp(now) };
  const index = record.transcripts.findIndex((candidate) => candidate.transcript_id === transcript.transcript_id);
  if (index >= 0) record.transcripts[index] = transcript;
  else record.transcripts.unshift(transcript);
  return record;
}

// The scribe's working draft is kept with the encounter, so a note can start from it after
// the visit's panel is closed. A note not yet edited takes the scribe's later drafts. The
// summary for the patient, drafted in the same request, is kept beside it, and fills the
// note's summary until she writes in it or releases it, whether or not the note is signed.
export function saveScribeDraft(input, encounterId, sections, now = Date.now(), { summary = '' } = {}) {
  const record = clone(input);
  const encounter = findEncounter(record, encounterId);
  const kept = Object.fromEntries(NOTE_SECTIONS.map(([key]) => [key, text(sections?.[key])]));
  encounter.scribe_draft = { sections: kept, summary: text(summary), drafted_at: stamp(now) };
  const note = record.notes.find((candidate) => candidate.note_id === encounter.note_id);
  if (note && note.status === 'draft' && !note.edited) {
    note.sections = { ...kept };
    if (drafted(kept)) note.origin = 'scribe';
    note.updated_at = stamp(now);
  }
  if (note && !note.summary?.edited && !note.summary?.released_at) {
    if (text(summary)) note.summary = { text: text(summary), edited: false };
    else delete note.summary;
  }
  return record;
}

// The after-visit summaries: one for each visit that has ended and has a note, oldest first,
// each with its note, which carries the summary's words and whether the patient has it, and
// the logs asked for in that visit, which the summary lists under its words.
export function visitSummaries(record) {
  return array(record?.encounters)
    .filter((encounter) => encounter.status !== 'in_progress')
    .map((encounter) => {
      const note = visitNote(record, encounter);
      return { encounter, note, logs: summaryLogs(record, encounter.encounter_id, note) };
    })
    .filter((parts) => parts.note)
    .sort((a, b) => String(a.encounter.started_at).localeCompare(String(b.encounter.started_at)));
}

// Previous systems may have signed encounters without a recorded patient summary.
export function encounterWrapUp(encounter, note) {
  const ended = encounter?.status === 'completed';
  const notePending = ended && (!note || note.status === 'draft');
  const summaryPending = ended && Boolean(encounter.held_here || note?.summary) && !note?.summary?.released_at;
  return { notePending, summaryPending, pending: Number(notePending) + Number(summaryPending) };
}

export function encountersToFinish(record) {
  return array(record?.encounters).filter((encounter) =>
    encounterWrapUp(encounter, visitNote(record, encounter)).pending > 0);
}

// ---- What else finishing a visit asks (stage K1) ----

// The visit whose wrap-up carries what the chart as a whole leaves to finish (the Assessment &
// Plan to confirm, the follow-up, the plan's steps without an order): the newest visit held
// here, once it has ended. While a visit is under way, none.
export function latestHeldVisit(record) {
  const newest = array(record?.encounters).filter((encounter) => encounter.held_here)
    .sort((a, b) => String(b.started_at ?? '').localeCompare(String(a.started_at ?? '')))[0] ?? null;
  return newest?.status === 'completed' ? newest : null;
}

// A visit's follow-up: booked when a follow-up visit is ordered for it (in the visit, in its
// note, or after it began) and not cancelled; or marked not needed by her, with her reason;
// otherwise not booked.
export function followUpOf(record, encounter) {
  if (!encounter) return null;
  const note = visitNote(record, encounter);
  const begun = String(encounter.started_at ?? '');
  const order = newestFirst(array(record?.orders).filter((item) => item?.kind === 'Follow-up visit' && !item.cancelled
    && (item.encounter_id === encounter.encounter_id || placedIn(item, note) || (begun && String(item.ordered_at ?? '') >= begun))))[0] ?? null;
  if (order) return { booked: true, order, notNeeded: null };
  const kept = encounter.follow_up;
  if (kept?.needed === false && text(kept.reason)) return { booked: false, order: null, notNeeded: { reason: text(kept.reason), by: kept.by ?? null, at: kept.at ?? null } };
  return { booked: false, order: null, notNeeded: null };
}

// She marks a visit's follow-up not needed, with her reason in a line.
export function markFollowUpNotNeeded(input, encounterId, reason, now = Date.now(), signer = null) {
  const said = text(reason);
  if (!said) throw new Error('Say why, in a line.');
  const record = clone(input);
  const encounter = findEncounter(record, encounterId);
  encounter.follow_up = { needed: false, reason: said, by: text(signer) || null, at: stamp(now) };
  return record;
}

export function summaryLogs(record, encounterId, note) {
  const released = note?.summary?.released_at;
  return logRequestsOf(record, encounterId).filter((item) => !released || item.asked_at <= released);
}

// The summary of a note for the patient. She writes in it as she does in a draft note, with
// no Save, until she releases it; released, it is not changed. It is hers to write whether
// or not the note is signed, and signing the note releases nothing.
function summaryNote(record, noteId) {
  const note = record.notes.find((candidate) => candidate.note_id === noteId);
  if (!note) throw new Error('That note is not on record.');
  if (note.summary?.released_at) throw new Error('A released summary is not changed.');
  return note;
}

export function editSummary(input, noteId, value, now = Date.now()) {
  const record = clone(input);
  const note = summaryNote(record, noteId);
  note.summary = { text: String(value ?? ''), edited: true, updated_at: stamp(now) };
  return record;
}

// The after-visit summary's parts, in the order the patient reads them (Jason, Nov 23: "study
// the structure of an after visit summary... update your after visit summary structure
// accordingly"). Each is [key, name, what it holds]: the name stands over the part in the
// document the patient receives, and what it holds is shown to her in a part with nothing in
// it yet. Where the parts and their limits come from:
// - A short opening, then what to do, then follow-up: the instruction format in ONC's guide
//   to clinical summaries (what you have, what it means, what you need to do, then the plan).
// - Steps, medicines with the reason for each, goals, follow-up and how to reach the practice
//   are what patients said they use (Federman 2017, JAMIA). Medicines are the one part most
//   patients recall (Pavlik 2014, JABFM), so their changes stand apart.
// - Few points, short sentences, lists: AHRQ's health literacy toolkit and CDC plain language.
// - Left out on purpose: problem list, codes, allergies, the full medicine list and vitals.
//   Stale lists and length are the failures patients and clinicians name (Federman 2017).
export const SUMMARY_SECTIONS = [
  ['visit', 'Your visit', 'What was found and what it means, in four sentences or fewer'],
  ['todo', 'Your next steps', 'One step to a line, action first, with how and by when'],
  ['medications', 'Medication changes', 'Started, changed or stopped, each with its dose and what it is for'],
  ['goals', 'Your goals', 'Up to three, each with its number and unit'],
  ['next', 'Your next visit', 'The date, or when to book'],
  ['sooner', 'When to contact us sooner', 'What to watch for, and how to reach Aleron']
];
// A part's name on a line of its own opens it, with or without a colon; words after the colon
// on the same line are its first line.
const summaryHeading = (line) => {
  const said = text(line);
  for (const [key, name] of SUMMARY_SECTIONS) {
    if (said.toLowerCase() === name.toLowerCase()) return { key, rest: '' };
    if (said.toLowerCase().startsWith(`${name.toLowerCase()}:`)) return { key, rest: said.slice(name.length + 1).trim() };
  }
  return null;
};

// A summary is kept as one text, each part under its name on a line of its own. Words under
// no name (a summary written before it had parts) are its first part.
export function summaryParts(value) {
  const held = Object.fromEntries(SUMMARY_SECTIONS.map(([key]) => [key, []]));
  let open = SUMMARY_SECTIONS[0][0];
  for (const line of String(value ?? '').split('\n')) {
    const named = summaryHeading(line);
    if (!named) held[open].push(line);
    else {
      open = named.key;
      if (named.rest) held[open].push(named.rest);
    }
  }
  return Object.fromEntries(SUMMARY_SECTIONS.map(([key]) => [key, held[key].join('\n').trim()]));
}

// The parts as the one text: a part with nothing in it is left out, name and all.
export function summaryText(parts) {
  return SUMMARY_SECTIONS.map(([key, name]) => [name, text(parts?.[key])]).filter(([, words]) => words)
    .map(([name, words]) => `${name}\n${words}`).join('\n\n');
}

export function editSummaryPart(input, noteId, key, value, now = Date.now()) {
  if (!SUMMARY_SECTIONS.some(([part]) => part === key)) throw new Error('That is not a part of the summary.');
  const note = summaryNote(input, noteId);
  return editSummary(input, noteId, summaryText({ ...summaryParts(note.summary?.text), [key]: String(value ?? '') }), now);
}

// Releasing records that the patient has the summary, when and by whom, on the note. Nothing
// is sent from here.
export function releaseSummary(input, noteId, now = Date.now(), signer = null, reviewed = undefined) {
  const record = clone(input);
  const note = summaryNote(record, noteId);
  if (!text(note.summary?.text)) throw new Error('The summary is empty.');
  const whole = (value) => summaryText(summaryParts(value));
  if (reviewed !== undefined && whole(reviewed) !== whole(note.summary.text)) throw new Error('The draft changed. Review the updated summary before sending.');
  note.summary = { ...note.summary, text: text(note.summary.text), released_at: stamp(now), released_by: text(signer) || null };
  return record;
}

// Only instructions addressed to the patient can be copied from a linked order.
export function patientOrderText(order) {
  if (!order || order.cancelled || order.hold || order.standing) return '';
  const instructions = order.kind === 'Prescription' ? order.directions
    : orderInstructions(order).find((detail) => detail.key === 'patient_instructions')?.value;
  return [text(order.what), text(instructions)].filter(Boolean).join('\n');
}

export function includeSummaryOrder(input, noteId, orderId, now = Date.now()) {
  const note = summaryNote(input, noteId);
  const order = ordersForNote(input, note).find((item) => item.order_id === orderId);
  const words = patientOrderText(order);
  if (!words) throw new Error('This order is unavailable for the visit summary.');
  const draft = text(note.summary?.text);
  if (draft.includes(words)) return input;
  // A prescription is a medication change; any other order is a step for the patient.
  const parts = summaryParts(draft);
  const part = order.kind === 'Prescription' ? 'medications' : 'todo';
  return editSummary(input, noteId, summaryText({ ...parts, [part]: [parts[part], words].filter(Boolean).join('\n\n') }), now);
}

export function includeAllSummaryOrders(input, noteId, now = Date.now()) {
  const note = summaryNote(input, noteId);
  let record = input;
  for (const order of ordersForNote(record, note)) {
    if (patientOrderText(order)) record = includeSummaryOrder(record, noteId, order.order_id, now);
  }
  return record;
}

export function stopSupplement(input, name, now = Date.now(), signer = null) {
  const what = text(name);
  if (!what) throw new Error('Name the supplement to stop.');
  const record = clone(input);
  const visit = array(record.encounters).find((candidate) => candidate.status === 'in_progress');
  const kept = array(record.patient_history).filter((item) => !(item.kind === 'supplements' && item.stopped && text(item.what).toLowerCase() === what.toLowerCase()));
  record.patient_history = [...kept, {
    entry_id: `history-stop-${Number(now).toString(36)}`,
    patient_id: record.patient_id,
    kind: 'supplements',
    none: false,
    stopped: true,
    what,
    detail: 'Stopped',
    recorded_at: stamp(now),
    recorded_by: text(signer) || null,
    encounter_id: visit?.encounter_id ?? null
  }];
  return record;
}

export function stoppedSupplements(record) {
  const map = new Map();
  for (const item of array(record?.patient_history)) {
    if (item?.kind === 'supplements' && item.stopped && text(item.what)) {
      map.set(text(item.what).toLowerCase(), item);
    }
  }
  return map;
}

// Fills any empty sections of an unedited, unreleased visit summary from signed orders, stopped
// supplements, booked follow-up and active goals so the physician reviews rather than types from scratch.
export function prefillVisitSummary(input, noteId, { goals = [] } = {}, now = Date.now()) {
  const record = clone(input);
  const note = array(record.notes).find((candidate) => candidate.note_id === noteId);
  if (!note || note.summary?.released_at || note.summary?.edited) return input;
  const encounter = array(record.encounters).find((candidate) => candidate.encounter_id === note.encounter_id) ?? null;
  const draft = text(note.summary?.text);
  const parts = summaryParts(draft);
  const orders = ordersForNote(record, note).filter((order) => !order.cancelled && !order.hold && !order.standing);

  const stopped = array(record.patient_history)
    .filter((item) => item?.kind === 'supplements' && item.stopped && (!encounter || !item.encounter_id || item.encounter_id === encounter.encounter_id))
    .map((item) => `Stop taking ${text(item.what)}.`);
  const medOrders = orders.filter((order) => order.kind === 'Prescription').map(patientOrderText).filter(Boolean);
  const nextOrders = orders.filter((order) => order.kind !== 'Prescription' && order.kind !== 'Follow-up visit').map(patientOrderText).filter(Boolean);

  for (const line of [...stopped, ...medOrders]) {
    if (line && !parts.medications.includes(line)) parts.medications = [parts.medications, line].filter(Boolean).join('\n\n');
  }
  for (const line of nextOrders) {
    if (line && !parts.todo.includes(line)) parts.todo = [parts.todo, line].filter(Boolean).join('\n\n');
  }
  if (!parts.goals && goals.length) {
    parts.goals = goals.slice(0, 3).join('\n');
  }
  if (!parts.next && encounter) {
    const follow = followUpOf(record, encounter);
    if (follow?.booked) {
      const whenWords = follow.due ? `Follow-up video visit due ${shortDay(follow.due, { withYear: true })}` : 'Follow-up video visit ordered';
      parts.next = [whenWords, text(follow.order?.message)].filter(Boolean).join('. ').replace(/\.\.$/, '.');
    }
  }
  if (!parts.sooner && (parts.visit || medOrders.length || nextOrders.length)) {
    parts.sooner = 'Message us in Patient Chat or call right away for chest pain, shortness of breath, severe muscle aches, dizziness, or any urgent symptom.';
  }
  const combined = summaryText(parts);
  if (!combined || combined === draft) return input;
  note.summary = { ...(note.summary ?? {}), text: combined, edited: false, updated_at: stamp(now) };
  return record;
}

// Whether a draft has any words in it.
const drafted = (sections) => NOTE_SECTIONS.some(([key]) => text(sections?.[key]));

// A prescription is complete before it can be signed: the medication and its strength,
// directions, how much and for how long, refills, and the diagnosis it is for.
export function prescriptionProblems(draft) {
  const problems = [];
  if (!text(draft?.medication)) problems.push('Choose a medication.');
  if (!text(draft?.strength)) problems.push('Choose a strength.');
  if (!text(draft?.directions)) problems.push('Write the directions.');
  if (!(Number(draft?.quantity) > 0)) problems.push('Enter a quantity.');
  if (!(Number.isInteger(Number(draft?.days_supply)) && Number(draft?.days_supply) > 0)) problems.push('Enter the days supply.');
  const refills = Number(draft?.refills);
  if (!(Number.isInteger(refills) && refills >= 0 && refills <= MAX_REFILLS)) problems.push(`Refills are 0 to ${MAX_REFILLS}.`);
  if (!text(draft?.diagnosis?.code)) problems.push('Choose the diagnosis it is for.');
  return problems;
}

// The pharmacy a prescription goes to: its name, and its address and phone when known.
export function pharmacyOf(value) {
  if (typeof value === 'string') return text(value) ? { name: text(value), address: null, phone: null } : null;
  if (!value || !text(value.name)) return null;
  return { name: text(value.name), address: text(value.address) || null, phone: text(value.phone) || null };
}

export function pharmacyName(value) {
  return pharmacyOf(value)?.name ?? '';
}

// Signing a prescription during the visit sends it at once. It is an order like any other,
// kept with the patient's orders and medications, and names the visit it was signed in; it
// does not wait for the note. One kept for the patient to collect is signed, not sent.
export function signPrescription(input, encounterId, draft, now = Date.now(), signer = null) {
  const problems = prescriptionProblems(draft);
  if (problems.length) throw new Error(problems[0]);
  const record = clone(input);
  record.orders = array(record.orders);
  const placed = placement(record, encounterId, draft?.note_id);
  const at = stamp(now);
  const pharmacy = pharmacyOf(draft.pharmacy);
  const prescribed = {
    medication: text(draft.medication),
    strength: text(draft.strength),
    form: text(draft.form),
    route: text(draft.route),
    directions: text(draft.directions),
    quantity: Number(draft.quantity),
    quantity_unit: text(draft.quantity_unit),
    days_supply: Number(draft.days_supply),
    refills: Number(draft.refills),
    pharmacy,
    source: draft.source === 'heard' ? 'heard' : 'physician'
  };
  const order = {
    order_id: nextOrderId(record, placed.encounter_id, 'rx'),
    patient_id: record.patient_id,
    kind: 'Prescription',
    what: prescriptionLine(prescribed),
    encounter_id: placed.encounter_id,
    note_id: placed.note_id,
    ordered_at: at,
    ordered_by: text(signer) || null,
    diagnosis: { code: text(draft.diagnosis.code), label: text(draft.diagnosis.label) },
    status: initialStatus('Prescription', prescribed),
    status_at: at,
    result_note_id: null,
    ...prescribed
  };
  record.orders.unshift(order);
  return { record, order };
}

// Where an order is placed. In a visit, it names that visit and its note. Outside one
// (the chart's Orders), it names the draft note it is documented in, with that note's visit
// when it is a visit's note, or nothing. A signed note takes no new order.
function placement(record, encounterId, noteId = null) {
  if (encounterId) return { encounter_id: encounterId, note_id: findEncounter(record, encounterId).note_id ?? null };
  if (!noteId) return { encounter_id: null, note_id: null };
  const note = array(record.notes).find((candidate) => candidate.note_id === noteId);
  if (!note) throw new Error('That note is not on record.');
  if (note.status !== 'draft') throw new Error('A signed note is not changed.');
  return { encounter_id: note.encounter_id ?? null, note_id: note.note_id };
}

// An order's id: numbered within its visit, or within the chart for one placed in none.
function nextOrderId(record, encounterId, tag) {
  const base = `${encounterId ?? record.patient_id}:${tag}-`;
  const taken = new Set(record.orders.map((item) => item.order_id));
  let number = record.orders.filter((item) => String(item.order_id).startsWith(base)).length + 1;
  while (taken.has(`${base}${number}`)) number += 1;
  return `${base}${number}`;
}

// The note an order placed from the chart is documented in: the newest draft that is being
// written (a visit's note, or one the physician has started), or none.
export function draftNoteForOrders(record, now = Date.now()) {
  const written = array(record?.notes).filter((note) => note.status === 'draft' && !blankDraft(note) && !(new Date(note.created_at).getTime() > now));
  return newestFirstBy(written, (note) => note.created_at)[0] ?? null;
}
const newestFirstBy = (items, moment) => [...items].sort((a, b) => String(moment(b) ?? '').localeCompare(String(moment(a) ?? '')));

// A test, study, referral, follow-up or request for records is sent when signed, as a
// prescription is, and stands where its kind starts: a lab waits for its sample to be
// collected, a follow-up to be booked; anything else is sent. Placed in a visit, it names
// that visit and its note; it does not wait for the note to be signed. One for later says
// the day it falls due, counted from now, and any order can carry words for whoever
// receives it.
export function signOrder(input, encounterId, draft, now = Date.now(), signer = null) {
  const kind = text(draft?.kind);
  const what = text(draft?.what);
  const entry = catalogOf(kind);
  const due = dueAt(draft?.when, now);
  const problems = [];
  if (!entry) problems.push('Choose what kind of order this is.');
  if (!what) problems.push('Choose what is ordered.');
  if (entry?.from && !text(draft?.sent_to)) problems.push('Say who holds the record.');
  else if (entry?.places.length && !text(draft?.sent_to)) problems.push('Choose where it goes.');
  if (entry?.timed === 'required' && !due) problems.push('Choose when.');
  if (entry && entry.diagnosis !== false && !text(draft?.diagnosis?.code)) problems.push('Choose the diagnosis it is for.');
  // What whoever fulfils the test needs from the order, where its item names any.
  const item = text(draft?.item) || what;
  if (entry) problems.push(...orderDetailProblems(kind, item, draft?.details));
  if (problems.length) throw new Error(problems[0]);
  const record = clone(input);
  record.orders = array(record.orders);
  const placed = placement(record, encounterId, draft.note_id);
  const at = stamp(now);
  const details = signedDetails(kind, item, draft.details, draft);
  const order = {
    order_id: nextOrderId(record, placed.encounter_id, 'ord'),
    patient_id: record.patient_id,
    kind,
    what,
    sent_to: text(draft.sent_to) || null,
    diagnosis: entry.diagnosis === false || !text(draft.diagnosis?.code) ? null : { code: text(draft.diagnosis.code), label: text(draft.diagnosis.label) },
    due_at: entry.timed ? due : null,
    // How the physician said when ("2w"), kept beside the day it works out to.
    when: entry.timed && due ? text(draft.when) : null,
    message: text(draft.message) || null,
    ...(details.length ? { details } : {}),
    ordered_at: at,
    ordered_by: text(signer) || null,
    encounter_id: placed.encounter_id,
    note_id: placed.note_id,
    status: initialStatus(kind),
    status_at: at,
    result_note_id: null
  };
  record.orders.unshift(order);
  return { record, order };
}

// The order form as it is signed: one order for each item on it, all sharing where they
// go, when, the diagnosis and the words. Nothing is placed unless all of it can be.
export function signOrders(input, encounterId, draft, now = Date.now(), signer = null) {
  const problems = orderProblems(draft);
  if (problems.length) throw new Error(problems[0]);
  let record = input;
  const orders = [];
  for (const item of draft.items) {
    const signed = signOrder(record, encounterId, { ...draft, item, what: orderWhat(draft.kind, item) }, now, signer);
    record = signed.record;
    orders.push(signed.order);
  }
  return { record, orders };
}

// When the chart last moved: the latest visit, note, signature, addendum, order or order
// status in the record, up to now. Null for a record with nothing in it.
export function lastActivity(record, now = Date.now()) {
  const times = [
    ...array(record?.encounters).flatMap((item) => [item.started_at, item.ended_at]),
    ...array(record?.notes).flatMap((item) => [item.created_at, item.signed_at, item.summary?.released_at, ...array(item.addenda).map((addendum) => addendum.signed_at)]),
    ...array(record?.orders).flatMap((item) => [item.ordered_at, item.status_at]),
    ...array(record?.patient_history).map((item) => item.recorded_at),
    ...keptLogRequests(record?.log_requests).map((item) => item.asked_at)
  ].map((value) => (value ? new Date(value).getTime() : NaN)).filter((time) => Number.isFinite(time) && time <= now);
  return times.length ? new Date(Math.max(...times)).toISOString() : null;
}

// The encounter's note: the one opened when it began, or, for an encounter kept before
// notes opened with it, one opened now from the scribe's draft.
export function startNote(input, encounterId, now = Date.now()) {
  const record = openNote(clone(input), encounterId, now);
  const encounter = findEncounter(record, encounterId);
  return { record, note: record.notes.find((candidate) => candidate.note_id === encounter.note_id) };
}

// A note written outside a visit: it has no encounter, so it is tied to nothing until it is.
export function newNote(input, now = Date.now(), noteType = NOTE_TYPES[0]) {
  const record = clone(input);
  const note = {
    note_id: `note-${Number(now).toString(36)}`,
    encounter_id: null,
    patient_id: record.patient_id,
    transcript_id: null,
    note_type: NOTE_TYPES.includes(noteType) ? noteType : NOTE_TYPES[0],
    sections: Object.fromEntries(NOTE_SECTIONS.map(([key]) => [key, ''])),
    origin: 'physician',
    edited: false,
    status: 'draft',
    created_at: stamp(now),
    updated_at: stamp(now),
    signed_at: null
  };
  record.notes.unshift(note);
  return { record, note };
}

export function setNoteType(input, noteId, noteType, now = Date.now()) {
  const record = clone(input);
  const note = record.notes.find((candidate) => candidate.note_id === noteId);
  if (!note) throw new Error('That note is not on record.');
  if (note.status !== 'draft' || note.encounter_id) return record;
  if (!NOTE_TYPES.includes(noteType)) throw new Error('That is not a kind of note.');
  note.note_type = noteType;
  note.updated_at = stamp(now);
  return record;
}

// Visits held before this device kept the record, as the record system has them: each
// past visit on the schedule with a note on file becomes its encounter and note. They
// are added where this device holds none of their own, so a note changed here keeps its
// changes. No transcript was kept for them.
export function historyFromSchedule(visits, visitNotes, patientId, now = Date.now(), signer = null) {
  return array(visits)
    .filter((visit) => visit.patient_id === patientId && visitNotes?.[visit.visit_id])
    .map((visit) => {
      const start = new Date(`${visit.date}T${visit.time}:00`);
      const end = new Date(start.getTime() + (Number.isInteger(visit.duration_min) ? visit.duration_min : 15) * 60000);
      if (Number.isNaN(start.getTime()) || end.getTime() > now) return null;
      const kept = visitNotes[visit.visit_id];
      const signed = kept.status === 'signed';
      const signedAt = new Date(end.getTime() + (Number.isInteger(kept.signed_after_min) ? kept.signed_after_min : 30) * 60000);
      const encounter = {
        encounter_id: visit.visit_id, patient_id: patientId, visit_type: text(visit.visit_type) || 'Visit', modality: text(visit.modality) || null,
        scheduled_date: visit.date, scheduled_time: visit.time, scheduled_minutes: visit.duration_min ?? null,
        started_at: start.toISOString(), ended_at: end.toISOString(), status: 'completed',
        transcript_id: null, note_id: `${visit.visit_id}:note`, scribe_draft: null
      };
      const note = {
        note_id: `${visit.visit_id}:note`, encounter_id: visit.visit_id, patient_id: patientId, transcript_id: null,
        sections: Object.fromEntries(NOTE_SECTIONS.map(([key]) => [key, text(kept.sections?.[key])])),
        edited: false, status: signed ? 'signed' : 'draft', created_at: end.toISOString(),
        updated_at: (signed ? signedAt : end).toISOString(), signed_at: signed ? signedAt.toISOString() : null,
        signed_by: signed ? text(signer) || null : null
      };
      return { encounter, note };
    })
    .filter(Boolean);
}

// Notes the record system holds from before, each with its visit when it had one: a visit's
// note, or a note written outside a visit (a result note, a referral). Dates are resolved
// already; a note from a moment still ahead is not on file.
export function historyFromFile(entries, patientId, signer = null, now = Date.now()) {
  return array(entries).map((entry) => {
    const start = new Date(`${entry.date}T${entry.time}:00`);
    if (Number.isNaN(start.getTime())) return null;
    const visit = Boolean(entry.visit_type);
    const end = new Date(start.getTime() + (visit && Number.isInteger(entry.duration_min) ? entry.duration_min : 0) * 60000);
    if (end.getTime() > now) return null;
    const signed = entry.status === 'signed';
    const signedAt = new Date(end.getTime() + (Number.isInteger(entry.signed_after_min) ? entry.signed_after_min : 30) * 60000);
    const encounter = visit ? {
      encounter_id: entry.encounter_id, patient_id: patientId, visit_type: text(entry.visit_type), modality: text(entry.modality) || null,
      scheduled_date: entry.date, scheduled_time: entry.time, scheduled_minutes: entry.duration_min ?? null,
      started_at: start.toISOString(), ended_at: end.toISOString(), status: 'completed',
      transcript_id: null, note_id: entry.note_id, scribe_draft: null
    } : null;
    const note = {
      note_id: entry.note_id, encounter_id: encounter?.encounter_id ?? null, patient_id: patientId, transcript_id: null,
      ...(visit ? {} : { note_type: NOTE_TYPES.includes(entry.note_type) ? entry.note_type : NOTE_TYPES[0] }),
      sections: Object.fromEntries(NOTE_SECTIONS.map(([key]) => [key, text(entry.sections?.[key])])),
      edited: false, status: signed ? 'signed' : 'draft', created_at: end.toISOString(),
      updated_at: (signed ? signedAt : end).toISOString(), signed_at: signed ? signedAt.toISOString() : null,
      signed_by: signed ? text(signer) || null : null
    };
    return { encounter, note };
  }).filter(Boolean);
}

// Tests and referrals the record system holds, each with what placed it and, once back, the
// note that read the result. Dates are resolved already; an order or a status still ahead
// is not on file, and a result whose note is still ahead is not yet read.
export function ordersFromFile(entries, patientId, signer = null, now = Date.now()) {
  return array(entries).map((entry) => {
    const ordered = new Date(`${entry.date}T${entry.time}:00`);
    if (Number.isNaN(ordered.getTime()) || ordered.getTime() > now) return null;
    const statusAt = entry.status_date ? new Date(`${entry.status_date}T${entry.status_time ?? '12:00'}:00`) : null;
    const reached = statusAt && !Number.isNaN(statusAt.getTime()) && statusAt.getTime() <= now;
    const kind = catalogOf(entry.kind) ? entry.kind : 'Lab';
    const diagnosis = DIAGNOSES.find((item) => item.code === entry.diagnosis) ?? null;
    return {
      order_id: entry.order_id, patient_id: patientId,
      kind,
      what: text(entry.what), sent_to: text(entry.sent_to) || null,
      diagnosis: diagnosis ? { code: diagnosis.code, label: diagnosis.label } : null,
      ordered_at: ordered.toISOString(),
      encounter_id: entry.encounter_id ?? null, note_id: entry.note_id ?? null,
      status: reached ? knownStatus(kind, entry.status) : initialStatus(kind),
      status_at: reached ? statusAt.toISOString() : ordered.toISOString(),
      result_note_id: reached ? entry.result_note_id ?? null : null,
      ...onFileDetail(entry, signer)
    };
  }).filter(Boolean);
}

// What the record system holds about an order beyond the order itself. A standing order was
// placed by the practice when the patient joined, under its protocol, and names no
// physician. A test can carry its instructions, the collection the patient booked, when its
// kit reached the patient, and whether the patient has consented to it.
function onFileDetail(entry, signer) {
  const moment = (date, time) => {
    const at = date ? new Date(`${date}T${time ?? '12:00'}:00`) : null;
    return at && !Number.isNaN(at.getTime()) ? at.toISOString() : null;
  };
  const detail = {};
  if (entry.standing === true) Object.assign(detail, { standing: true, ordered_by: null });
  else detail.ordered_by = text(signer) || null;
  if (text(entry.message)) detail.message = text(entry.message);
  const collection = moment(entry.collection_date, entry.collection_time);
  if (collection) Object.assign(detail, { collection_at: collection, collection_site: text(entry.collection_site) || null });
  const delivered = moment(entry.kit_delivered_date, null);
  if (delivered) detail.kit_delivered_at = delivered;
  if (entry.consent === 'given' || entry.consent === 'not_given') detail.consent = entry.consent;
  return detail;
}

// History is added where this device holds none of it. Where it holds a copy it has not
// changed (not edited, amended, signed or given a summary here), the record system's version replaces it,
// so a correction there reaches this device; what was changed here stays. Orders follow
// the same rule: one changed here is marked edited and keeps its changes.
const untouched = (kept, given) => kept && !kept.edited && !array(kept.addenda).length && !kept.summary && kept.status === given.status;
const orderUntouched = (kept) => kept && !kept.edited;
export function withHistory(input, history = [], orders = []) {
  const record = clone(input);
  record.orders = array(record.orders);
  for (const { encounter, note } of array(history)) {
    if (encounter) {
      const at = record.encounters.findIndex((candidate) => candidate.encounter_id === encounter.encounter_id);
      if (at < 0) record.encounters.push(encounter);
      // A visit held on this device is its own record; a copy from the record system is not.
      else if (!record.encounters[at].held_here && !record.encounters[at].transcript_id) record.encounters[at] = encounter;
    }
    const at = record.notes.findIndex((candidate) => candidate.note_id === note.note_id);
    if (at < 0) record.notes.push(note);
    else if (untouched(record.notes[at], note)) record.notes[at] = note;
  }
  for (const order of array(orders)) {
    const at = record.orders.findIndex((candidate) => candidate.order_id === order.order_id);
    if (at < 0) record.orders.push({ ...order });
    else if (orderUntouched(record.orders[at])) record.orders[at] = { ...order };
  }
  // Every order names the note it was placed in: one placed in a visit is placed in that
  // visit's note, once the record holds it.
  for (const order of record.orders) {
    if (order.note_id || order.unlinked || !order.encounter_id) continue;
    const noteId = record.encounters.find((candidate) => candidate.encounter_id === order.encounter_id)?.note_id;
    if (noteId && record.notes.some((candidate) => candidate.note_id === noteId)) order.note_id = noteId;
  }
  record.encounters.sort((a, b) => String(b.started_at).localeCompare(String(a.started_at)));
  return JSON.stringify(record) === JSON.stringify({ ...input, orders: array(input.orders) }) && Array.isArray(input.orders) ? input : record;
}

// An order that is still open can be put on hold, released again, or cancelled. Each says
// who did it, when and why, and marks the order as changed here so the record system's copy
// does not undo it. A hold stops nothing by itself: it is the physician's instruction to the
// place the order went, which the practice passes on. A prescription is not held here.
function openOrder(record, orderId) {
  const order = array(record.orders).find((candidate) => candidate.order_id === orderId);
  if (!order) throw new Error('That order is not on record.');
  if (order.kind === 'Prescription') throw new Error('A prescription is changed with the pharmacy.');
  if (order.cancelled) throw new Error('That order is cancelled.');
  if (!orderFulfilment(order).open) throw new Error('That order is complete.');
  return order;
}
const changedBy = (reason, now, signer) => ({ at: stamp(now), by: text(signer) || null, reason: text(reason) });

export function holdOrder(input, orderId, reason, now = Date.now(), signer = null) {
  const record = clone(input);
  const order = openOrder(record, orderId);
  if (!holdable(order)) throw new Error('That order has nothing to hold. Cancel it instead.');
  if (order.hold) throw new Error('That order is already on hold.');
  if (!text(reason)) throw new Error('Say why it is on hold.');
  order.hold = changedBy(reason, now, signer);
  order.edited = true;
  return record;
}

export function releaseOrder(input, orderId) {
  const record = clone(input);
  const order = openOrder(record, orderId);
  if (!order.hold) throw new Error('That order is not on hold.');
  delete order.hold;
  order.edited = true;
  return record;
}

export function cancelOrder(input, orderId, reason, now = Date.now(), signer = null) {
  const record = clone(input);
  const order = openOrder(record, orderId);
  if (!text(reason)) throw new Error('Say why it is cancelled.');
  delete order.hold;
  order.cancelled = changedBy(reason, now, signer);
  order.edited = true;
  return record;
}

// What the physician records of the patient's history, by the question it answers. The kinds
// are the intake's own, so what she records sits beside what the patient answered there.
// Supplements are asked with medicines at intake (one question), and recorded on their own.
export const HISTORY_KINDS = Object.freeze(['medicines', 'supplements', 'allergies', 'conditions', 'surgery', 'family']);
// What the physician learns of the person, which no intake question asks: what they want
// from their care, what worries them, how they like to work with the practice, and their
// work, household and other clinicians. Nothing of these kinds is ever recorded as "none".
export const PERSON_KINDS = Object.freeze(['goals', 'concerns', 'preferences', 'background']);

// One thing of one kind, or that there is none of that kind. "None" answers the question,
// so it is not kept beside something of the same kind: recording something replaces it.
export function recordHistory(input, entry, now = Date.now(), signer = null) {
  const record = clone(input);
  const person = PERSON_KINDS.includes(entry?.kind);
  if (!person && !HISTORY_KINDS.includes(entry?.kind)) throw new Error('That is not a kind of history.');
  const none = entry.none === true;
  if (none && person) throw new Error('Say what to record.');
  const what = text(entry.what);
  if (!none && !what) throw new Error('Say what to record.');
  const kept = array(record.patient_history);
  if (none && kept.some((item) => item.kind === entry.kind && !item.none)) throw new Error('Something of that kind is already recorded.');
  const visit = record.encounters.find((candidate) => candidate.status === 'in_progress');
  record.patient_history = [...kept.filter((item) => !(item.kind === entry.kind && item.none)), {
    entry_id: `history-${Number(now).toString(36)}`,
    patient_id: record.patient_id,
    kind: entry.kind,
    none,
    what: none ? '' : what,
    detail: none ? '' : text(entry.detail),
    // A relative's age when the condition began, in the physician's words.
    ...(entry.kind === 'family' && !none && text(entry.onset) ? { onset: text(entry.onset) } : {}),
    recorded_at: stamp(now),
    recorded_by: text(signer) || null,
    encounter_id: visit?.encounter_id ?? null
  }];
  return record;
}

// What is recorded of one kind, oldest first.
export function historyOf(record, kind) {
  return array(record?.patient_history).filter((item) => item.kind === kind).sort((a, b) => String(a.recorded_at).localeCompare(String(b.recorded_at)));
}

// A log the physician asks the patient to keep in the member app: what kind, for how many
// days, and the instructions the patient is sent, in her words (each kind starts from plain
// standard wording she can change). It is kept with who asked, when, and the visit it was
// asked in, if one was in progress. Asking sends nothing from here; the page puts the
// instructions in the conversation with the patient.
export const LOG_KINDS = Object.freeze([
  Object.freeze({ kind: 'food_diary', label: 'Food diary', instructions: 'Write down what you eat and drink at breakfast, lunch and dinner and any snacks, with the time.' }),
  Object.freeze({ kind: 'blood_pressure', label: 'Blood pressure log', instructions: 'Measure your blood pressure each morning and each evening, seated after 5 minutes of rest, and write down each reading with the time.' }),
  Object.freeze({ kind: 'sleep', label: 'Sleep log', instructions: 'Each morning, write down when you went to bed, about when you fell asleep, any times you woke in the night, and when you got up.' }),
  Object.freeze({ kind: 'symptoms', label: 'Symptom diary', instructions: 'Write down each symptom when it happens: what you felt, when it started, how long it lasted, how strong it was and what you were doing.' })
]);
export const LOG_DAYS = Object.freeze([7, 14, 30]);
export const logKind = (kind) => LOG_KINDS.find((item) => item.kind === kind) ?? null;

function keptLogRequests(value) {
  return array(value).filter((item) => item && typeof item.id === 'string' && logKind(item.kind) && LOG_DAYS.includes(item.days) && text(item.instructions));
}

export function askForLog(input, draft, now = Date.now(), signer = null) {
  const kind = logKind(text(draft?.kind));
  if (!kind) throw new Error('Choose what kind of log.');
  const days = Number(draft?.days);
  if (!LOG_DAYS.includes(days)) throw new Error('Choose for how long.');
  const instructions = text(draft?.instructions);
  if (!instructions) throw new Error('Write the instructions.');
  const record = clone(input);
  const visit = array(record.encounters).find((candidate) => candidate.status === 'in_progress');
  const request = {
    id: `log-${Number(now).toString(36)}`,
    patient_id: record.patient_id,
    kind: kind.kind,
    days,
    instructions,
    asked_at: stamp(now),
    asked_by: text(signer) || null,
    encounter_id: visit?.encounter_id ?? null
  };
  record.log_requests = [...keptLogRequests(record.log_requests), request];
  return { record, request };
}

// The logs asked for, oldest first; of one encounter, when one is named.
export function logRequestsOf(record, encounterId = undefined) {
  return keptLogRequests(record?.log_requests)
    .filter((item) => encounterId === undefined || item.encounter_id === encounterId)
    .sort((a, b) => String(a.asked_at).localeCompare(String(b.asked_at)));
}

// A draft note names the results it reads: tests back that no signed note has read yet. The
// physician says which while she writes. Nothing is read until the note is signed.
export function readResultIn(input, noteId, orderId, read = true, now = Date.now()) {
  const record = clone(input);
  const note = record.notes.find((candidate) => candidate.note_id === noteId);
  if (!note) throw new Error('That note is not on record.');
  if (note.status !== 'draft') throw new Error('A signed note is not changed.');
  const order = array(record.orders).find((candidate) => candidate.order_id === orderId);
  if (!order || order.status !== 'Resulted') throw new Error('That result is not back.');
  if (order.result_note_id) throw new Error('That result has been read in another note.');
  const others = array(note.reads).filter((id) => id !== orderId);
  note.reads = read ? [...others, orderId] : others;
  // A result no longer named takes the findings linked from it with it.
  if (!read && array(note.findings).length) {
    note.findings = note.findings.filter((finding) => finding.order_id !== orderId);
    if (!note.findings.length) delete note.findings;
  }
  // Naming a result does not make the note the physician's own text: a visit's note still
  // takes the scribe's later drafts until she writes in it.
  note.updated_at = stamp(now);
  return record;
}

// The values a result holds, as the chart's one record of clinical values has them: for a
// lab back, each lab value on record that was collected from the day it was ordered to the
// day it resulted, in the order the chart lists them. A value worked out from others is not
// part of what the lab sent. Nothing here writes or changes a value.
const localDay = (value) => { const at = new Date(value); return Number.isNaN(at.getTime()) ? '' : wallDay(at); };
export function resultFindings(order, labs = []) {
  if (order?.kind !== 'Lab' || order.status !== 'Resulted') return [];
  const from = localDay(order.ordered_at);
  const to = localDay(order.status_at);
  if (!from || !to) return [];
  return array(labs).filter((row) => row?.key && row.value != null && row.value !== '' && row.state !== 'not_collected'
    && !/derived/i.test(String(row.provenance ?? ''))
    && localDay(row.observed_at) >= from && localDay(row.observed_at) <= to)
    .map((row) => ({ key: String(row.key), label: String(row.label ?? row.key), value: row.value, units: row.units ?? '', observed_at: row.observed_at, ...(row.flag ? { flag: String(row.flag) } : {}) }));
}

// A draft names one value within a result it reads, a finding, to tie what it concludes to
// the value it rests on. The finding is kept by its result and its key only; its value is
// always read from the record of clinical values.
export function linkFinding(input, noteId, orderId, key, link = true, now = Date.now()) {
  const record = clone(input);
  const note = record.notes.find((candidate) => candidate.note_id === noteId);
  if (!note) throw new Error('That note is not on record.');
  if (note.status !== 'draft') throw new Error('A signed note is not changed.');
  const id = text(key);
  if (!id) throw new Error('Choose a finding.');
  if (link && !array(note.reads).includes(orderId)) throw new Error('Name the result before linking a finding in it.');
  const others = array(note.findings).filter((finding) => !(finding.order_id === orderId && finding.key === id));
  note.findings = link ? [...others, { order_id: orderId, key: id }] : others;
  if (!note.findings.length) delete note.findings;
  note.updated_at = stamp(now);
  return record;
}

// A draft with nothing in it yet: no text of the physician's and no result named. New note
// and a result's "Write result note" reopen one of these before starting another.
export function blankDraft(note) {
  return Boolean(note) && !note.encounter_id && note.status === 'draft' && !note.edited && !array(note.reads).length;
}

// A note is written in one place (Nov 30): one text, laid out as a template of its four parts,
// each under its name on a line of its own ("Subjective", then what was written), the scribe's
// draft filled in under each. What she writes is kept as she wrote it (`note.text`), and the
// four parts are read from it by those names, so everything that reads a note's parts (the
// summary, Kara, the record's copy) reads them as before. Words before the first name belong to
// the first part. A name may carry its words on the same line ("Plan: recheck in 8 weeks").
const PART_NAMES = new Map(NOTE_SECTIONS.map(([key, label]) => [label.toLowerCase(), key]));
const PART_LINE = new RegExp(`^\\s*#*\\s*(${NOTE_SECTIONS.map(([, label]) => label).join('|')})\\s*(?::\\s*(.*))?$`, 'i');
export function noteText(note, { blankParts = true } = {}) {
  if (note?.edited && typeof note.text === 'string') return note.text;
  return NOTE_SECTIONS
    .filter(([key]) => blankParts || text(note?.sections?.[key]))
    .map(([key, label]) => `${label}\n${text(note?.sections?.[key])}`)
    .join('\n\n');
}
export function noteSectionsFrom(value) {
  const parts = Object.fromEntries(NOTE_SECTIONS.map(([key]) => [key, []]));
  const before = [];
  let part = null;
  for (const line of String(value ?? '').split('\n')) {
    const named = PART_LINE.exec(line);
    if (named) {
      part = PART_NAMES.get(named[1].toLowerCase());
      if (named[2]?.trim()) parts[part].push(named[2]);
      continue;
    }
    (part ? parts[part] : before).push(line);
  }
  if (before.join('\n').trim()) parts[NOTE_SECTIONS[0][0]].unshift(...before);
  return Object.fromEntries(Object.entries(parts).map(([key, lines]) => [key, lines.join('\n').trim()]));
}
export function editNoteText(input, noteId, value, now = Date.now()) {
  const record = clone(input);
  const note = record.notes.find((candidate) => candidate.note_id === noteId);
  if (!note) throw new Error('That note is not on record.');
  if (note.status !== 'draft') throw new Error('A signed note is not changed.');
  note.text = String(value ?? '');
  note.sections = noteSectionsFrom(note.text);
  note.edited = true;
  note.updated_at = stamp(now);
  return record;
}

export function editNote(input, noteId, section, value, now = Date.now()) {
  if (!NOTE_SECTIONS.some(([key]) => key === section)) throw new Error('That is not a part of the note.');
  const record = clone(input);
  const note = record.notes.find((candidate) => candidate.note_id === noteId);
  if (!note) throw new Error('That note is not on record.');
  if (note.status !== 'draft') throw new Error('A signed note is not changed.');
  note.sections[section] = String(value ?? '');
  delete note.text;
  note.edited = true;
  note.updated_at = stamp(now);
  return record;
}

// A note's attestation (Nov 30): the statement she agrees to as she signs, kept word for word
// with her signature, so the record says what was attested, by whom and when.
export function noteAttestation(note, { signer = '', patientName = '', encounter = null } = {}) {
  const who = text(signer) ? `I, ${text(signer)},` : 'I';
  const scribed = note?.origin === 'scribe';
  const reviewed = scribed
    ? 'I have reviewed this note, including what the AI scribe drafted from the visit\u2019s transcript, and edited it where needed'
    : 'I have reviewed this note';
  if (encounter) {
    const visit = ['this visit', encounter.modality === 'video' ? 'by video' : '', text(patientName) ? `with ${text(patientName)}` : ''].filter(Boolean).join(' ');
    return `${who} attest that I personally conducted ${visit}, that ${reviewed}, and that it accurately reflects the history, findings, assessment and plan of the care I provided.`;
  }
  return `${who} attest that ${reviewed}, and that it is accurate and complete.`;
}

export function signNote(input, noteId, now = Date.now(), signer = null, attestation = null) {
  const record = clone(input);
  const note = record.notes.find((candidate) => candidate.note_id === noteId);
  if (!note) throw new Error('That note is not on record.');
  if (note.status !== 'draft') return record;
  if (!NOTE_SECTIONS.some(([key]) => text(note.sections[key]))) throw new Error('The note is empty.');
  note.sections = Object.fromEntries(NOTE_SECTIONS.map(([key]) => [key, text(note.sections[key])]));
  if (typeof note.text === 'string') note.text = note.text.trim();
  note.status = 'signed';
  note.signed_at = stamp(now);
  note.signed_by = text(signer) || null;
  if (text(attestation)) note.attestation = text(attestation);
  note.updated_at = note.signed_at;
  // Each result the note named is read in it from now on, unless another note read it first.
  // The order is marked changed here, so the record system's copy does not replace the tie.
  for (const order of array(record.orders)) {
    if (!array(note.reads).includes(order.order_id) || order.status !== 'Resulted' || order.result_note_id) continue;
    order.result_note_id = note.note_id;
    order.edited = true;
  }
  delete note.reads;
  return record;
}

// A signed note is not changed. What is added after it is an addendum: dated, signed by
// whoever wrote it, and kept under the note.
export function addAddendum(input, noteId, value, now = Date.now(), signer = null, orderId = null) {
  const record = clone(input);
  const note = record.notes.find((candidate) => candidate.note_id === noteId);
  if (!note) throw new Error('That note is not on record.');
  if (note.status !== 'signed') throw new Error('A draft is changed in place; an addendum is for a signed note.');
  if (!text(value)) throw new Error('The addendum is empty.');
  if (orderId) {
    const order = ordersWithoutNote(record).find((item) => item.order_id === orderId);
    const encounter = record.encounters.find((item) => item.encounter_id === note.encounter_id);
    if (!order || !encounter || encounter.status === 'in_progress') throw new Error('This order cannot be added to that visit.');
    order.note_id = noteId;
    order.edited = true;
    delete order.unlinked;
  }
  note.addenda = [...array(note.addenda), { text: text(value), signed_at: stamp(now), signed_by: text(signer) || null }];
  note.updated_at = stamp(now);
  return record;
}

// What is tied to what. An order is placed in a note, by name or through the encounter the
// note documents, and its result, once back, is read in a note.
const isPrescription = (order) => order.kind === 'Prescription';
const findNote = (record, noteId) => (noteId ? array(record?.notes).find((candidate) => candidate.note_id === noteId) ?? null : null);
const placedIn = (order, note) => Boolean(note) && (order.note_id === note.note_id || (Boolean(note.encounter_id) && !order.note_id && !order.unlinked && order.encounter_id === note.encounter_id));
const newestFirst = (orders) => [...orders].sort((a, b) => String(b.ordered_at).localeCompare(String(a.ordered_at)));
export function ordersForNote(record, note) {
  return newestFirst(array(record?.orders).filter((order) => placedIn(order, note)));
}
// The results a note reads: those tied to it once it is signed, and, while it is a draft,
// those it names that no other note has read.
const readIn = (record, note) => newestFirst(array(record?.orders).filter((item) => item.result_note_id === note.note_id
  || (note.status === 'draft' && !item.result_note_id && array(note.reads).includes(item.order_id))));

function visitNote(record, encounter) {
  return findNote(record, encounter.note_id) ?? array(record?.notes).find((note) => note.encounter_id === encounter.encounter_id) ?? null;
}

// One encounter with what it left: its transcript, its note, the orders placed in it and
// the results its note read.
export function encounterParts(record, encounterId) {
  const encounter = array(record?.encounters).find((candidate) => candidate.encounter_id === encounterId) ?? null;
  if (!encounter) return null;
  const note = visitNote(record, encounter);
  return {
    encounter,
    plan: visitPlan(record, encounterId),
    transcript: array(record?.transcripts).find((candidate) => candidate.transcript_id === encounter.transcript_id) ?? null,
    note,
    orders: newestFirst(array(record?.orders).filter((item) => item.encounter_id === encounterId || placedIn(item, note))),
    results: note ? readIn(record, note) : []
  };
}

// The notes, newest first, each with what it is tied to.
export function notesOf(record) {
  return array(record?.notes)
    .map((note) => noteParts(record, note.note_id))
    .filter(Boolean)
    .sort((a, b) => String(b.encounter?.started_at ?? b.note.created_at).localeCompare(String(a.encounter?.started_at ?? a.note.created_at)));
}

// A note with what it is tied to: its encounter and transcript, the orders placed in it
// (by name, or through its encounter), the orders whose results it read, and, for a draft,
// the results still waiting to be read.
export function noteParts(record, noteId) {
  const note = findNote(record, noteId);
  if (!note) return null;
  const parts = note.encounter_id ? encounterParts(record, note.encounter_id) : null;
  return {
    note,
    encounter: parts?.encounter ?? null,
    transcript: parts?.transcript ?? null,
    orders: ordersForNote(record, note),
    results: readIn(record, note),
    // What a draft could read: every result back that no signed note has read.
    toRead: note.status === 'draft' ? resultsToRead(record) : [],
    // What a draft could take in: every order no note documents.
    toLink: note.status === 'draft' ? ordersWithoutNote(record) : []
  };
}

// Every order, newest first, whatever its kind, each with what it is tied to.
export function ordersOf(record) {
  return newestFirst(array(record?.orders)).map((order) => orderParts(record, order.order_id)).filter(Boolean);
}

// An order with the encounter and note it was placed in, and the note that read its result
// with that note's encounter, when it was a visit's note.
export function orderParts(record, orderId) {
  const order = array(record?.orders).find((candidate) => candidate.order_id === orderId);
  if (!order) return null;
  const encounter = order.encounter_id ? encounterParts(record, order.encounter_id) : null;
  // An order she took out of its note is in none, though it was placed in a visit.
  const note = findNote(record, order.note_id) ?? (order.unlinked ? null : encounter?.note) ?? null;
  const result = findNote(record, order.result_note_id);
  const resultEncounter = result?.encounter_id ? array(record?.encounters).find((candidate) => candidate.encounter_id === result.encounter_id) ?? null : null;
  const noteEncounter = note?.encounter_id && note.encounter_id !== order.encounter_id
    ? record.encounters.find((item) => item.encounter_id === note.encounter_id) : null;
  return { order, encounter: encounter?.encounter ?? null, note, result, resultEncounter, ...(noteEncounter ? { noteEncounter } : {}) };
}

// An order is documented in one note. While that note is a draft she can take the order out
// of it, and she can put an order no note documents into a draft. A signed note is not
// changed. The order is marked changed here, so the record system's copy does not replace
// the tie, and an order taken out of a visit's note stays out of it.
export function linkOrder(input, orderId, noteId, link = true, now = Date.now()) {
  const record = clone(input);
  const order = array(record.orders).find((candidate) => candidate.order_id === orderId);
  if (!order) throw new Error('That order is not on record.');
  const current = orderParts(record, orderId)?.note ?? null;
  if (link) {
    const note = array(record.notes).find((candidate) => candidate.note_id === noteId);
    if (!note) throw new Error('That note is not on record.');
    if (note.status !== 'draft') throw new Error('A signed note is not changed.');
    if (current && current.note_id !== note.note_id) throw new Error('That order is documented in another note.');
    order.note_id = note.note_id;
    delete order.unlinked;
    note.updated_at = stamp(now);
  } else {
    if (!current) return record;
    if (current.status !== 'draft') throw new Error('A signed note is not changed.');
    order.note_id = null;
    order.unlinked = true;
    current.updated_at = stamp(now);
  }
  order.edited = true;
  return record;
}

// The orders no note documents and that need one, newest first. The practice's standing
// order needs none, and a cancelled order is closed.
export function ordersWithoutNote(record) {
  return newestFirst(array(record?.orders).filter((order) => !order.standing && !order.cancelled && !orderParts(record, order.order_id)?.note));
}

// Where an order's documentation stands, from the note it was placed in: 'signed', 'draft',
// or 'none' when it was placed in no note. An order is documented once that note is signed.
export function orderDocumentation(record, order) {
  const note = order ? orderParts(record, order.order_id)?.note ?? null : null;
  if (!note) return 'none';
  return note.status === 'signed' ? 'signed' : 'draft';
}

// The notes waiting on the physician's signature: every draft, except the note of a visit
// still in progress, newest first. Each comes with the orders placed in it, whose
// documentation it is, and the results it read.
export function unsignedNotes(record, now = Date.now()) {
  return notesOf(record).filter(({ note, encounter }) => note.status === 'draft'
    && encounter?.status !== 'in_progress'
    && !(new Date(note.created_at).getTime() > now));
}

// What the inbox says of a note to sign: its name, and the orders and results it carries.
export function noteToSignSummary({ note, encounter, orders, results }) {
  const count = (items, one) => (items.length ? `, ${items.length} ${one}${items.length === 1 ? '' : 's'}` : '');
  return `${noteTitle(note, encounter)} to sign${count(orders, 'order')}${count(results, 'result')}`;
}

// A result she has seen needs no note: she marks it reviewed from its order, and it stops
// waiting on her. A note can still read it afterwards. The order is marked changed here, so
// the record system's copy does not replace the mark.
export function reviewResult(input, orderId, signer = null, now = Date.now()) {
  const record = clone(input);
  const order = array(record.orders).find((candidate) => candidate.order_id === orderId);
  if (!order || order.status !== 'Resulted') throw new Error('That result is not back.');
  if (order.result_note_id) throw new Error('That result has been read in a note.');
  if (order.reviewed_at) return record;
  order.reviewed_at = stamp(now);
  order.reviewed_by = text(signer) || null;
  order.edited = true;
  return record;
}

// Results back that she has not marked reviewed and no note has read, oldest first: each is
// for the physician to read.
export function resultsToRead(record) {
  return array(record?.orders)
    .filter((order) => order.status === 'Resulted' && !order.result_note_id && !order.reviewed_at)
    .sort((a, b) => String(a.status_at).localeCompare(String(b.status_at)));
}

// The record as Kara reads it with the chart: the encounters, notes and orders kept here,
// each with its id and the ids it is tied to (a note's encounter; an order's encounter, the
// note it was placed in and the note that read its result), what was said in each visit,
// each note's text, and what the physician recorded of the patient's history. The physician
// is never named to her, so who signed or recorded is left out. The
// same record always gives the same copy, word for word, so the service can tell when it
// has changed. Null for a record with nothing in it.
// A day (2026-11-17) and a time of day (07:15) as the clock here had them.
const two = (value) => String(value).padStart(2, '0');
const wallDay = (value) => { const at = new Date(value); return `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())}`; };
const wallTime = (value) => { const at = new Date(value); return `${two(at.getHours())}:${two(at.getMinutes())}`; };

// `plans` (Kara's typed conversation in the chart) adds the physician's plans going in. `plan`
// is the chart's Plan as the page shows it (planForKara in dashboardApp.js), given as it is.
export function recordForKara(record, { plans: withPlans = false, plan = null } = {}) {
  const encounters = array(record?.encounters);
  const notes = notesOf(record).map((parts) => parts.note);
  const orders = ordersOf(record).map((parts) => parts.order);
  const history = array(record?.patient_history).map((item) => ({ kind: item.kind, ...(item.none ? { none: true } : { what: item.what, detail: item.detail || null, ...(item.onset ? { onset: item.onset } : {}) }), recorded_at: item.recorded_at, encounter_id: item.encounter_id ?? null }));
  const plans = withPlans ? keptPlans(record?.plans).map((plan) => ({ visit_id: plan.visit_id, plan: plan.text, written_at: plan.updated_at })) : [];
  // The logs she asked the patient to keep, each as the patient was sent it.
  const logs = logRequestsOf(record).map((item) => ({ log_request_id: item.id, kind: logKind(item.kind).label, days: item.days, instructions: item.instructions, asked_at: item.asked_at, encounter_id: item.encounter_id ?? null }));
  if (!encounters.length && !notes.length && !orders.length && !history.length && !plans.length && !logs.length && !plan) return null;
  const said = (encounter) => array(record?.transcripts).find((candidate) => candidate.transcript_id === encounter.transcript_id)?.lines ?? [];
  return {
    encounters: encounters.map((encounter) => ({
      encounter_id: encounter.encounter_id,
      title: encounterTitle(encounter.visit_type, encounter.modality),
      status: encounter.status,
      started_at: encounter.started_at,
      ended_at: encounter.ended_at ?? null,
      note_id: encounter.note_id ?? null,
      transcript: said(encounter).map((line) => `${line.speaker === 'clinician' ? 'Physician' : 'Patient'}: ${line.text}`)
    })),
    notes: notes.map((note) => ({
      note_id: note.note_id,
      encounter_id: note.encounter_id ?? null,
      title: noteTitle(note, encounters.find((encounter) => encounter.encounter_id === note.encounter_id) ?? null),
      status: note.status,
      written_at: note.created_at,
      signed_at: note.signed_at ?? null,
      sections: Object.fromEntries(NOTE_SECTIONS.map(([key]) => [key, text(note.sections?.[key])])),
      addenda: array(note.addenda).map((item) => ({ text: item.text, signed_at: item.signed_at }))
    })),
    orders: orders.map((order) => ({
      order_id: order.order_id,
      kind: order.kind,
      what: order.what,
      encounter_id: order.encounter_id ?? null,
      note_id: order.note_id ?? null,
      result_note_id: order.result_note_id ?? null,
      diagnosis: order.diagnosis?.code ? `${order.diagnosis.code} ${order.diagnosis.label}` : null,
      ordered_at: order.ordered_at,
      // The practice's standing order when the patient joined says so; every other order
      // was placed by the physician, who is never named to her.
      ...(order.standing ? { placed_by: 'standing order at joining' } : {}),
      status: order.status,
      status_at: order.status_at ?? null,
      ...(order.hold ? { on_hold: { since: order.hold.at, reason: order.hold.reason } } : {}),
      ...(order.cancelled ? { cancelled: { at: order.cancelled.at, reason: order.cancelled.reason } } : {}),
      // An appointment is a day and a time of day where the patient is. A timestamp would
      // be read back as UTC.
      ...(order.collection_at ? { collection_booked: { date: wallDay(order.collection_at), time: wallTime(order.collection_at), site: order.collection_site ?? null } } : {}),
      ...(order.kit_delivered_at ? { kit_delivered_at: wallDay(order.kit_delivered_at) } : {}),
      ...(order.consent ? { consent: order.consent === 'given' ? 'given' : 'not on record' } : {}),
      ...(isPrescription(order)
        ? { directions: order.directions, quantity: `${order.quantity} ${order.quantity_unit}`, days_supply: order.days_supply, refills: order.refills, pharmacy: pharmacyName(order.pharmacy) || null }
        : {
          sent_to: order.sent_to ?? null,
          ...(order.due_at ? { due_at: order.due_at } : {}),
          ...(order.message ? { message: order.message } : {}),
          ...Object.fromEntries(orderInstructions(order).map(({ key, value }) => [key, value]))
        })
    })),
    ...(history.length ? { history } : {}),
    ...(logs.length ? { log_requests: logs } : {}),
    ...(plans.length ? { plans } : {}),
    ...(plan ? { plan } : {})
  };
}
