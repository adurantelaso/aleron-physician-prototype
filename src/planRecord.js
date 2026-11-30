// What the physician decides on the chart's Plan, kept in the chart's record the way its
// orders are kept (encounterRecord.js): in the same record, on this device, cleared by the same
// reset. One record per row under `plan_rows`: the row's rule, its state, her edits (name,
// diagnosis, goal or test), its place in its list and its history. A row Aleron proposes and
// she has not touched has no record: it is read from the rules each time the chart is drawn
// (problemRules.js), so it always prints the latest values.
//
// A row's life: proposed, then accepted (by Accept, by changing it, by moving it, or by an
// order placed from one of its steps); an accepted problem can be deferred with a reason,
// declined by the patient, or resolved; a proposed row can be dismissed with a reason; a
// possible problem, once its test's result is on record, is confirmed (it becomes a problem)
// or ruled out. A row set aside is restored to where it was. Her plan going in for a visit
// (`plans`) is another thing. Kara is given the Plan as the page shows it (planForKara in
// dashboardApp.js), with her decisions in each row's history.
import { ORIGINS, SYMPTOM_STATUSES, againstGoal, assessmentPlanRules, currentRow, dayOfFinding, drafted, followingAction, orderKey, reportedSymptomStatus, sentenceClaims } from './problemRules.js?v=amd-2';
import { orderDue, orderFulfilment } from './ordering.js?v=amd-1';
import { orderStatus } from './geneticFindings.js?v=amd-2';
import { assessmentRiskSources, assessmentRisks } from './assessmentRiskRules.js?v=amd-2';
import { shortDay } from './dates.js?v=dates-1';
import { recordSignal, supportingInventory } from './assessmentInventory.js?v=amd-2';
import { scheduleProposal, planRows } from './planSequence.js?v=plan-1';
import { referenceName } from './patientPlanPractice.js?v=plan-1';
import { symptomWorkups } from './planLead.js?v=plan-1';
import { RULEBOOK, bookStamp, rulebookStamp } from './assessmentPlanRulebook.js?v=rulebook-1';

export const PLAN_STATES = Object.freeze(['proposed', 'accepted', 'deferred', 'declined', 'dismissed', 'resolved', 'ruled_out']);
const SET_ASIDE = ['dismissed', 'resolved', 'ruled_out'];
const array = (value) => (Array.isArray(value) ? value : []);
const clone = (value) => JSON.parse(JSON.stringify(value));
const text = (value) => (typeof value === 'string' ? value.trim() : '');
const stamp = (now) => new Date(now).toISOString();

// The rows she has decided on, each as it was kept. Anything else under the name is not one.
export function planRowsOf(record) {
  return array(record?.plan_rows).filter((row) => row && typeof row.row_id === 'string' && row.row_id && PLAN_STATES.includes(row.state));
}

// The visit an action was taken in, when one was open beside the chart: its encounter and day.
const visitOf = (visit) => (visit && typeof visit.encounter_id === 'string' && visit.encounter_id ? { encounter_id: visit.encounter_id, at: visit.at ?? null } : null);

// Something she did, as the history keeps it: what, when, by whom, and the version of the rule
// book the page was drawn from when she did it (`book`).
function entry(what, { now, by, visit }, extra = {}) {
  const kept = { what, at: stamp(now), by: text(by) || null, book: RULEBOOK.version, ...extra };
  const during = visitOf(visit);
  if (during) kept.visit = during;
  return kept;
}

// The kept record of a row as it is now, or a new one from the row Aleron proposed. A dismissed
// row that has come back (planBoxes) is proposed again from the moment she acts on it.
function keptOf(record, row) {
  const found = planRowsOf(record).find((item) => item.row_id === row.id);
  if (found) {
    const kept = clone(found);
    if (kept.state === 'dismissed' && row.state === 'proposed' && row.basis?.at) {
      kept.state = 'proposed';
      kept.history.push({ what: 'returned', at: `${row.basis.at}T00:00:01`, basis: { kind: row.basis.kind, at: row.basis.at } });
      delete kept.prior;
      delete kept.settled_at;
      delete kept.basis_at;
    }
    return kept;
  }
  return {
    row_id: row.id,
    rule_id: row.rule ?? null,
    kind: row.kind,
    state: 'proposed',
    proposed: row.basis ? { kind: row.basis.kind, at: row.basis.at } : null,
    history: []
  };
}

// The rule book behind a kept line (principle 2 of the book): `rulebook` is { book, record,
// version }, the book in force, the record behind the line and that record's version. It is
// set when the line is first kept and again each time she acts on it; a line only carried
// along (a row that takes a new place because another moved) keeps the stamp it had. A line
// that is hers, with no rule behind it, carries none.
function stamped(kept, before, key) {
  if (before && JSON.stringify(array(kept.history)) === JSON.stringify(array(before.history))) return kept;
  const mark = rulebookStamp(key);
  if (mark) kept.rulebook = mark;
  else delete kept.rulebook;
  return kept;
}

function withRow(input, kept) {
  const record = clone(input);
  const before = planRowsOf(record).find((item) => item.row_id === kept.row_id);
  const rows = planRowsOf(record).filter((item) => item.row_id !== kept.row_id);
  record.plan_rows = [...rows, stamped(kept, before, kept.row_id)];
  return record;
}

const accept = (kept, how) => {
  if (kept.state !== 'proposed') return kept;
  kept.state = 'accepted';
  kept.history.push(entry('accepted', how, how.problemReview ? { scope: 'problem' } : {}));
  return kept;
};

// Her decision on a row, kept: `action` is accept, change, move, dismiss, defer, decline,
// resolve, restore, confirm or rule_out; `row` is the row as the Plan shows it; `how` says
// when, by whom and in which visit. Throws, with words for the form, when the decision is
// not one the row's state allows or lacks what it needs.
export function decidePlanRow(input, row, action, how, details = {}) {
  if (!row?.id) throw new Error('That row is not on the plan.');
  const kept = keptOf(input, row);
  const reason = text(details.reason);
  const settle = (state, extra = {}) => {
    kept.prior = kept.state;
    kept.state = state;
    kept.settled_at = stamp(how.now);
    kept.history.push(entry(state === 'ruled_out' ? 'ruled_out' : state, how, extra));
  };
  switch (action) {
    case 'accept':
      if (kept.state !== 'proposed') throw new Error('Only a proposed row is accepted.');
      accept(kept, how);
      break;
    case 'change': {
      const changes = [];
      if (details.diagnosis?.code && details.diagnosis.code !== (kept.diagnosis?.code ?? row.diagnosis)) {
        kept.diagnosis = { code: details.diagnosis.code, label: details.diagnosis.label };
        kept.name = details.diagnosis.label;
        changes.push(['name', kept.name]);
      }
      const field = row.kind === 'possible' ? 'test' : 'goal';
      const value = text(details[field]);
      if (details[field] !== undefined && value !== text(kept[field] ?? row[field])) {
        if (!value) throw new Error(field === 'test' ? 'Say the test.' : 'Say the goal.');
        kept[field] = value;
        changes.push([field, value]);
      }
      if (!changes.length) throw new Error('Nothing has changed.');
      accept(kept, how);
      for (const [what, said] of changes) kept.history.push(entry(what, how, { value: said }));
      break;
    }
    case 'dismiss':
      if (kept.state !== 'proposed' && row.kind !== 'screening') throw new Error('Only a proposed row is dismissed.');
      if (!reason) throw new Error('Say why, in a line.');
      kept.basis_at = row.basis?.at ?? null;
      settle('dismissed', { reason });
      break;
    case 'defer':
      if (kept.state !== 'accepted' && row.kind !== 'screening') throw new Error('Only an accepted row is deferred.');
      if (!reason) throw new Error('Say why, in a line.');
      settle('deferred', { reason });
      delete kept.settled_at;
      break;
    case 'decline':
      if (kept.state !== 'accepted') throw new Error('Only an accepted row is declined.');
      settle('declined');
      delete kept.settled_at;
      break;
    case 'resolve':
      if ((kept.state !== 'accepted' || row.kind !== 'problem') && row.kind !== 'screening') throw new Error('Only an accepted problem is resolved.');
      settle('resolved');
      break;
    case 'confirm':
      if (kept.state !== 'accepted' || row.kind !== 'possible') throw new Error('Only an accepted possible problem is confirmed.');
      kept.kind = 'problem';
      if (!kept.name && row.confirmedName) kept.name = row.confirmedName;
      if (!kept.diagnosis && row.confirmedDiagnosis) kept.diagnosis = { code: row.confirmedDiagnosis, label: '' };
      kept.history.push(entry('confirmed', how));
      break;
    case 'rule_out':
      if (kept.state !== 'accepted' || row.kind !== 'possible') throw new Error('Only an accepted possible problem is ruled out.');
      settle('ruled_out');
      break;
    case 'restore': {
      if (!['dismissed', 'resolved', 'ruled_out', 'deferred', 'declined'].includes(kept.state)) throw new Error('Only a row set aside is restored.');
      kept.state = kept.state === 'dismissed' ? 'proposed' : 'accepted';
      delete kept.prior;
      delete kept.settled_at;
      delete kept.basis_at;
      kept.history.push(entry('restored', how));
      break;
    }
    default:
      throw new Error('That is not a decision on a row.');
  }
  return withRow(input, kept);
}

// A row moved up or down its list, by one place. Every row of the list takes the place it has
// now, so the rest keep theirs; a proposed row that is moved is accepted as moved. Moves on
// one day are said once, as the places moved in all.
export function movePlanRow(input, list, rowId, direction, how) {
  const at = list.findIndex((row) => row.id === rowId);
  const to = at + (direction === 'up' ? -1 : 1);
  if (at < 0 || to < 0 || to >= list.length) throw new Error('It cannot move that way.');
  const order = list.map((row) => row.id);
  [order[at], order[to]] = [order[to], order[at]];
  let record = clone(input);
  order.forEach((id, index) => {
    const row = list.find((item) => item.id === id);
    const kept = keptOf(record, row);
    kept.rank = index + 1;
    if (id === rowId) {
      accept(kept, how);
      const step = direction === 'up' ? 1 : -1;
      const last = kept.history.at(-1);
      const sameDay = last?.what === 'moved' && last.by === (text(how.by) || null) && new Date(last.at).toDateString() === new Date(how.now).toDateString() && (last.visit?.encounter_id ?? null) === (visitOf(how.visit)?.encounter_id ?? null);
      if (sameDay) {
        last.places += step;
        last.at = stamp(how.now);
        if (last.places === 0) kept.history.pop();
      } else kept.history.push(entry('moved', how, { places: step }));
    }
    record = withRow(record, kept);
  });
  return record;
}

// A problem she adds herself: a diagnosis and a goal, hers and accepted from the start, at
// the foot of the problems.
export function addPlanProblem(input, { diagnosis, goal }, how, place) {
  if (!diagnosis?.code) throw new Error('Choose the diagnosis.');
  const said = text(goal);
  if (!said) throw new Error('Say the goal.');
  const id = `added:${diagnosis.code}:${new Date(how.now).getTime().toString(36)}`;
  const kept = { row_id: id, rule_id: null, kind: 'problem', state: 'accepted', name: diagnosis.label, diagnosis: { code: diagnosis.code, label: diagnosis.label }, goal: said, rank: place, history: [entry('added', how)] };
  return withRow(input, kept);
}

// The diagnosis she coded on an order, added to the Assessment as her problem with one click
// (stage K1): hers and accepted from the start, its goal hers to set later. The Plan offers it
// where an order's diagnosis is no problem on the page; nothing adds it on its own. `from` is
// the order it was coded on, for its history.
export function addDiagnosisToAssessment(input, diagnosis, how, place, from = '') {
  if (!diagnosis?.code) throw new Error('That order carries no diagnosis.');
  if (planRowsOf(input).some((row) => String(row.row_id).startsWith('added:') && row.diagnosis?.code === diagnosis.code && !SET_ASIDE.includes(row.state))) throw new Error('It is on the Assessment.');
  const id = `added:${diagnosis.code}:${new Date(how.now).getTime().toString(36)}`;
  const label = text(diagnosis.label) || diagnosis.code;
  const kept = { row_id: id, rule_id: null, kind: 'problem', state: 'accepted', name: label, diagnosis: { code: diagnosis.code, label }, goal: '', rank: place, history: [entry('added', how, text(from) ? { from: text(from) } : {})] };
  return withRow(input, kept);
}

// Rows Aleron proposed that an order placed from one of their steps accepts. `orders` are the
// orders just signed; a row already decided on is left as it is.
export function acceptByOrders(input, rows, orders, how) {
  let record = input;
  for (const row of rows ?? []) {
    if (row.state !== 'proposed' || !['problem', 'possible'].includes(row.kind)) continue;
    const order = (orders ?? []).find((candidate) => candidate && (row.steps ?? []).some((step) => step.placed?.(candidate)));
    if (!order) continue;
    const kept = keptOf(record, row);
    if (kept.state !== 'proposed') continue;
    accept(kept, { ...how, now: order.ordered_at ?? how.now, visit: order.encounter_id ? { encounter_id: order.encounter_id, at: how.visit?.at ?? order.ordered_at } : how.visit });
    record = withRow(record, kept);
  }
  return record;
}

// ---- The Plan as she reads it ----

const BASIS_WORDS = { results: 'results', readings: 'readings', intake: 'intake', recording: 'recording' };
const lower = (value) => String(value ?? '').replace(/^\p{Lu}(?=\p{Ll})/u, (letter) => letter.toLowerCase());

// When an action happened, as its line ends: the visit it was taken in, or its day.
function when(at, visit, record, dayOf) {
  if (visit?.encounter_id) {
    const encounter = array(record?.encounters).find((item) => item.encounter_id === visit.encounter_id);
    const day = dayOf(encounter?.started_at ?? visit.at ?? at);
    if (day) return ` in the visit of ${day}`;
  }
  const day = dayOf(at);
  return day ? `, ${day}` : '';
}

const ORDER_WORDS = {
  Prescription: (order) => `${[order.medication, order.strength].filter(Boolean).join(' ') || 'A prescription'} prescribed`,
  Referral: (order) => `Referred to ${lower(order.what)}`,
  'Records request': (order) => (order.what ? `${order.what} requested` : 'Records requested')
};
const orderLine = (order) => (ORDER_WORDS[order.kind] ?? ((item) => `${item.what} ordered`))(order);

const HISTORY_WORDS = {
  returned: (item, his, dayOf) => `Proposed again by Aleron from ${his} ${BASIS_WORDS[item.basis?.kind] ?? 'results'} of ${dayOf(item.basis?.at)}`,
  accepted: (item) => `Accepted by ${item.by ?? 'the physician'}`,
  added: (item) => `Added by ${item.by ?? 'the physician'}${item.from ? ` from the diagnosis on ${item.from}` : ''}`,
  name: (item) => `Name changed to ${item.value}`,
  goal: (item) => `Goal changed to ${item.value}`,
  test: (item) => `Test changed to ${item.value}`,
  moved: (item) => `Moved ${item.places > 0 ? 'up' : 'down'}${Math.abs(item.places) > 1 ? ` ${Math.abs(item.places)} places` : ''}`,
  dismissed: (item) => `Dismissed: ${item.reason}`,
  deferred: (item) => `Deferred: ${item.reason}`,
  declined: () => 'Declined by the patient',
  resolved: () => 'Resolved',
  restored: () => 'Restored',
  confirmed: () => 'Confirmed',
  ruled_out: () => 'Ruled out'
};

// A row's history, oldest first, in plain lines: how it came onto the plan, what she decided,
// and the orders placed from its steps (read from the orders, never kept twice).
function historyLines(row, kept, record, ctx, returned) {
  const his = /^m/i.test(String(ctx.patient?.sex ?? '')) ? 'his' : /^f|^w/i.test(String(ctx.patient?.sex ?? '')) ? 'her' : 'their';
  const now = ctx.now ?? new Date();
  const dayOf = (value) => shortDay(value, { now });
  const lines = [];
  const basis = kept?.proposed ?? (row.basis ? { kind: row.basis.kind, at: row.basis.at } : null);
  if (row.rule && !String(row.id).startsWith('screen:') && basis?.at) {
    lines.push({ at: `${basis.at}T00:00:00`, order: 0, text: `Proposed by Aleron from ${his} ${BASIS_WORDS[basis.kind] ?? 'results'} of ${dayOf(basis.at)}` });
  } else if (row.origin === 'ai' && !String(row.id).startsWith('screen:') && basis?.at) {
    lines.push({ at: `${basis.at}T00:00:00`, order: 0, text: `Drafted by Kara from ${his} record on ${dayOf(basis.at)}` });
  }
  for (const item of array(kept?.history)) {
    const words = HISTORY_WORDS[item.what];
    if (words) lines.push({ at: item.at, order: 1, text: item.what === 'returned' ? words(item, his, dayOf) : `${words(item, his)}${when(item.at, item.visit, record, dayOf)}` });
  }
  if (returned && row.basis?.at) lines.push({ at: `${row.basis.at}T00:00:01`, order: 2, text: `Proposed again by Aleron from ${his} ${BASIS_WORDS[row.basis.kind] ?? 'results'} of ${dayOf(row.basis.at)}` });
  const steps = row.steps ?? [];
  for (const order of array(record?.orders)) {
    if (!order || order.standing || !steps.some((step) => step.placed?.(order))) continue;
    const visit = order.encounter_id ? { encounter_id: order.encounter_id, at: order.ordered_at } : null;
    lines.push({ at: order.ordered_at, order: 1, text: `${orderLine(order)}${when(order.ordered_at, visit, record, dayOf)}` });
    if (order.cancelled?.at) lines.push({ at: order.cancelled.at, order: 1, text: `${orderLine(order).replace(/ (prescribed|ordered|requested)$/, '')} cancelled${when(order.cancelled.at, null, record, dayOf)}`.replace(/^Referred to (.*) cancelled/, 'Referral to $1 cancelled') });
  }
  return lines
    .map((line, index) => ({ ...line, index }))
    .sort((a, b) => (a.order === 0 ? -1 : b.order === 0 ? 1 : String(a.at ?? '').localeCompare(String(b.at ?? '')) || a.index - b.index))
    .map((line) => line.text);
}

// Where a row stands, in the status tones: proposed rows carry Accept instead.
function statusOf(row, state, ctx) {
  if (state === 'proposed') return { accept: true };
  if (state === 'deferred') return { label: 'Deferred', tone: 'open' };
  if (state === 'declined') return { label: 'Declined', tone: 'open' };
  if (state === 'dismissed') return { label: 'Dismissed', tone: 'open' };
  if (state === 'resolved') return { label: 'Resolved', tone: 'done' };
  if (state === 'ruled_out') return { label: 'Ruled out', tone: 'done' };
  if (row.kind === 'possible') {
    const test = (row.steps ?? []).find((step) => step.test) ?? row.steps?.[0];
    return test?.state?.kind === 'order' ? { label: test.state.label, tone: test.state.tone } : { label: 'Test due', tone: 'due' };
  }
  const standing = againstGoal(row.measure, row.goal);
  if (standing === 'above') return { label: 'Above goal', tone: 'due' };
  if (standing === 'at') return { label: 'At goal', tone: 'done' };
  return { label: 'Active', tone: 'open' };
}

// Whether a possible problem's test has a result she can act on: its order has come back, or
// its test is one she takes at the visit, or a newer value of what it rests on is on record.
function resultOnRecord(row, kept, record) {
  const test = (row.steps ?? []).find((step) => step.test);
  if (!test) return false;
  if (!test.order) return true;
  const back = array(record?.orders).some((order) => order && !order.cancelled && !order.standing && test.placed?.(order) && !orderFulfilment(order).open);
  return back || Boolean(kept?.proposed?.at && row.basis?.at && row.basis.at > kept.proposed.at);
}

const ACTIONS = {
  proposed: (row) => ['change', 'dismiss'],
  accepted: (row, kept, record) => (row.kind === 'possible'
    ? ['change', ...(resultOnRecord(row, kept, record) ? ['confirm', 'rule_out'] : []), 'defer', 'decline']
    : ['change', 'defer', 'decline', 'resolve']),
  deferred: () => ['change', 'restore'],
  declined: () => ['change', 'restore'],
  dismissed: () => ['restore'],
  resolved: () => ['restore'],
  ruled_out: () => ['restore']
};

// A row's place in its list: hers where she has moved rows, Aleron's order otherwise. A row
// that arrives later takes Aleron's place for it among her rows.
function ordered(rows) {
  const key = (row) => (row.rule ? orderKey(row) * 100 + (row.ruleIndex ?? 0) : Number.MAX_SAFE_INTEGER);
  const ranked = rows.filter((row) => Number.isFinite(row.rank)).sort((a, b) => a.rank - b.rank);
  const unranked = rows.filter((row) => !Number.isFinite(row.rank)).sort((a, b) => key(a) - key(b));
  const list = [...ranked];
  for (const row of unranked) {
    const at = list.findIndex((other) => key(other) > key(row));
    if (at < 0) list.push(row);
    else list.splice(at, 0, row);
  }
  return list;
}

// The Plan's four lists: problems, possible problems, screens due, and rows resolved, ruled
// out or dismissed. Each row is the rule's latest reading of the record with her decisions on
// it: its state, status, history and the actions its state allows.
export function planBoxes(proposals, record, ctx) {
  const byId = new Map((proposals ?? []).map((row) => [row.id, row]));
  const keptRows = planRowsOf(record);
  const rows = [];
  for (const kept of keptRows) {
    let row = byId.get(kept.row_id);
    if (!row && kept.rule_id && !String(kept.row_id).startsWith('screen:')) row = currentRow(kept.rule_id, ctx);
    if (row && row.id !== kept.row_id) row = null;
    if (!row) row = { id: kept.row_id, rule: kept.rule_id, kind: kept.kind, name: kept.name ?? '', findings: [], steps: [], sentences: [] };
    byId.delete(kept.row_id);
    // A dismissed row comes back when a finding it rests on is newer and meets the rule again.
    const returned = kept.state === 'dismissed' && proposals.some((item) => item.id === kept.row_id) && row.basis?.at && kept.basis_at && row.basis.at > kept.basis_at;
    const state = returned ? 'proposed' : kept.state;
    const kind = kept.kind ?? row.kind;
    const confirmed = kind === 'problem' && row.kind === 'possible';
    rows.push({
      ...row,
      kind,
      state,
      name: kept.name || (confirmed ? row.confirmedName : '') || row.name,
      diagnosis: kept.diagnosis?.code ?? (confirmed ? row.confirmedDiagnosis : null) ?? row.diagnosis,
      goal: kept.goal ?? row.goal ?? (confirmed ? '' : undefined),
      test: kept.test ?? row.test,
      rank: kept.rank,
      settledAt: kept.settled_at ?? null,
      history: historyLines(row, kept, record, ctx, returned),
      kept
    });
  }
  for (const row of byId.values()) rows.push({ ...row, state: 'proposed', history: historyLines(row, null, record, ctx, false), kept: null });
  const shown = rows.map((row) => ({
    ...row,
    status: row.kind === 'screening' ? screeningStatusOf(row) : statusOf(row, row.state, ctx),
    actions: row.kind === 'screening' ? [] : (ACTIONS[row.state]?.(row, row.kept, record) ?? [])
  }));
  const open = (kind) => ordered(shown.filter((row) => row.kind === kind && !SET_ASIDE.includes(row.state)));
  const problems = open('problem');
  const possible = open('possible');
  const withPlaces = (list) => list.map((row, index) => ({ ...row, canUp: index > 0 && row.state !== 'dismissed', canDown: index < list.length - 1 }));
  return {
    problems: withPlaces(problems),
    possible: withPlaces(possible),
    screening: shown.filter((row) => row.kind === 'screening' && row.state !== 'dismissed'),
    settled: shown.filter((row) => SET_ASIDE.includes(row.state)).sort((a, b) => String(a.settledAt ?? '').localeCompare(String(b.settledAt ?? '')))
  };
}

// A screen's status: the order placed for one of its steps, newest first, or Due.
function screeningStatusOf(row) {
  if (row.state === 'resolved') return { label: 'Done', tone: 'done' };
  const placed = (row.steps ?? []).filter((step) => step.state?.kind === 'order');
  if (placed.length) return { label: placed.at(-1).state.label, tone: placed.at(-1).state.tone };
  return { label: 'Due', tone: 'due' };
}

// A row's findings date as the Plan prints it: the day. A value over a window carries the
// window's last day, plainly, since the value names its window ("Home 30-day average").
export function findingDate(item, now = new Date()) {
  if (!item?.at) return '';
  return dayOfFinding(item.at, now);
}

// ==== Assessment & Plan: what she decides on the home page (Jason, Nov 21) ====
//
// Kept in the same record, beside `plan_rows`:
//   plan_bands      { assessment, plan }: each { confirmed_at, by, visit, rulebook, snapshot,
//                   history }. Confirm is one action for the band; a later reading that differs
//                   from the snapshot reopens the band and says what changed. `rulebook` is the
//                   rule book it was confirmed under: { book, content_hash }.
//   plan_actions    one per action she has moved: { action_key, row_id, state (now, later,
//                   changed, not_doing), reason, words, substitute, waits_on, history }. An
//                   action she has not touched has no record and shows Aleron's proposal.
//   plan_questions  one per open question she has acted on: { question_id, way, alternative,
//                   words, reason, answer, history }.
//   plan_items      items drafted outside the rules, by a language model (`origin: 'ai'`) or
//                   by her, each { item_id, band, kind, text, origin, state, history }. A band's
//                   Confirm never confirms an `ai` item: each is accepted, edited or dismissed
//                   by its own action.
// A row, an action and a question also keep the rule book record behind them (`rulebook`, see
// `stamped`), and every entry of a history keeps the book in force when she acted (`book`).
// Every item the page shows carries its authorship: `origin`, and `state` (proposed, confirmed
// or edited) with by whom and when; its history keeps who drafted it.

// `option`: an action the rules mark as an option, not chosen (stage J2b): it carries no
// proposal, and stays an option until she chooses Now, Later, Changed or Not doing.
export const PRACTICE_STATES = Object.freeze(['now', 'later', 'changed', 'not_doing', 'option']);
export const PRACTICE_REASONS = Object.freeze([
  { id: 'patient_choice', label: "Patient's choice" },
  { id: 'cost', label: 'Cost' },
  { id: 'access', label: 'Access' },
  { id: 'too_much', label: 'Too much at once' },
  { id: 'clinical_judgment', label: 'Clinical judgment' },
  { id: 'other', label: 'Other' }
]);
export const PLAN_BANDS = Object.freeze(['assessment', 'plan']);
const ITEM_STATES = ['proposed', 'confirmed', 'edited', 'dismissed'];
const reasonLabel = (id) => PRACTICE_REASONS.find((item) => item.id === id)?.label ?? '';

const listOf = (record, key, idKey) => array(record?.[key]).filter((item) => item && typeof item[idKey] === 'string' && item[idKey]);
export const planActionsOf = (record) => listOf(record, 'plan_actions', 'action_key').filter((item) => PRACTICE_STATES.includes(item.state));
export const planQuestionsOf = (record) => listOf(record, 'plan_questions', 'question_id');
export const planItemsOf = (record) => listOf(record, 'plan_items', 'item_id').filter((item) => ORIGINS.includes(item.origin) && ITEM_STATES.includes(item.state));
export function planBandsOf(record) {
  const bands = record?.plan_bands && typeof record.plan_bands === 'object' ? record.plan_bands : {};
  return Object.fromEntries(PLAN_BANDS.map((band) => [band, bands[band] && typeof bands[band].confirmed_at === 'string' ? bands[band] : null]));
}

// Actions and questions come from the rules and are stamped as rows are (`stamped`); the items
// of `plan_items` are drafted outside the rules and never are.
const FROM_THE_BOOK = ['plan_actions', 'plan_questions'];
function replaced(input, key, idKey, kept) {
  const record = clone(input);
  const before = array(record[key]).find((item) => item?.[idKey] === kept[idKey]);
  record[key] = [...array(record[key]).filter((item) => item?.[idKey] !== kept[idKey]), FROM_THE_BOOK.includes(key) ? stamped(kept, before, kept[idKey]) : kept];
  return record;
}

const symptomReviewKind = 'symptom-review';

// Review is kept alongside the other local plan decisions. The patient report stays in Symptomatology.
export function reviewPlanSymptom(input, symptom, action, details, how) {
  if (!symptom?.id) throw new Error('That symptom is no longer on the page.');
  let change;
  switch (action) {
    case 'accept':
      change = { accepted: true };
      break;
    case 'edit':
      if (!text(details.label)) throw new Error('Enter the symptom.');
      change = {
        label: text(details.label),
        duration: text(details.duration),
        pattern: text(details.pattern),
        ...(details.status !== undefined ? { status: text(details.status) } : {}),
        ...(details.problemId !== undefined ? { problemId: text(details.problemId) || null } : {})
      };
      break;
    case 'status':
      if (details.status !== '' && !SYMPTOM_STATUSES.includes(details.status)) throw new Error('Choose a status.');
      change = { status: details.status };
      break;
    case 'link':
      change = { problemId: text(details.problemId) || null };
      break;
    case 'remove':
    case 'restore':
      change = { removed: action === 'remove' };
      break;
    default:
      throw new Error('Choose a review action.');
  }
  const prior = planItemsOf(input).find((item) => item.kind === symptomReviewKind && item.item_id === symptom.id);
  return replaced(input, 'plan_items', 'item_id', {
    item_id: symptom.id, band: 'assessment', kind: symptomReviewKind, text: symptom.originalLabel,
    origin: 'physician', state: 'confirmed', review: { ...prior?.review, ...change },
    history: [...array(prior?.history), entry(action, how, { value: change })]
  });
}

function reviewedSymptoms(reports, items) {
  const reviews = new Map(items.filter((item) => item.kind === symptomReviewKind).map((item) => [item.item_id, item.review]));
  const seen = new Map();
  return array(reports).filter((report) => text(report?.label)).map((report) => {
    const key = report.reportId == null ? `label:${report.label.trim().toLowerCase().replace(/\s+/g, ' ')}` : `id:${report.reportId}`;
    const count = (seen.get(key) ?? 0) + 1;
    seen.set(key, count);
    const id = `reported-symptom:${encodeURIComponent(key)}:${count}`;
    return { ...report, status: reportedSymptomStatus(report.status), originalLabel: report.label, id, ...reviews.get(id) };
  });
}

// The reason a choice other than the ideal carries: one of the short list, with her words
// for Other.
function reasonOf(details) {
  const reason = text(details.reason);
  if (!PRACTICE_REASONS.some((item) => item.id === reason)) throw new Error('Choose a reason.');
  const words = text(details.words);
  if (reason === 'other' && !words) throw new Error('Say why, in a line.');
  return { reason, words };
}

// Her in-practice decision on an action: Now (as ideal), Later (with what it waits on),
// Changed to a substitute (one of the action's listed alternatives, or her words), or Not
// doing. Anything but Now carries a reason. `action` is the action as the page shows it.
export function decidePlanAction(input, action, decision, how) {
  if (!action?.key) throw new Error('That action is not on the plan.');
  const state = text(decision?.state);
  const option = action.proposal?.choice === 'option';
  if (!PRACTICE_STATES.includes(state) || (state === 'option' && !option)) throw new Error('Choose Now, Later, Changed or Not doing.');
  const kept = clone(planActionsOf(input).find((item) => item.action_key === action.key) ?? { action_key: action.key, row_id: action.rowId ?? null, history: [] });
  const chosen = { state, reason: null, words: null, substitute: null, waits_on: null };
  // Confirming what Aleron proposed ("Later, waits on X") needs no reason, nor leaving an option
  // an option, nor choosing Later for an option where the rules say what it waits on and she
  // keeps it; any other choice than Now, as ideal, carries one.
  const waitsOn = text(decision.waitsOn) || action.proposal?.waitsOn || (option ? action.waitsOnIfLater : '') || '';
  const rulesWait = option && state === 'later' && Boolean(action.waitsOnIfLater) && waitsOn === action.waitsOnIfLater;
  const asProposed = (state === action.proposal?.choice || rulesWait) && state !== 'changed' && !text(decision.reason);
  if (state !== 'now' && !asProposed) Object.assign(chosen, reasonOf(decision));
  if (state === 'later') chosen.waits_on = waitsOn || null;
  if (state === 'changed') {
    const id = text(decision.substitute?.alternative);
    const words = text(decision.substitute?.words);
    const listedChoice = id ? (action.alternatives ?? []).find((item) => item.id === id) : null;
    if (id && !listedChoice) throw new Error('That is not one of its alternatives.');
    if (!listedChoice && !words) throw new Error('Say what is done instead.');
    chosen.substitute = listedChoice ? { alternative: listedChoice.id, text: listedChoice.text } : { alternative: null, text: words };
  }
  const from = kept.state ?? action.practice?.choice ?? action.proposal?.choice ?? null;
  Object.assign(kept, chosen);
  kept.history.push(entry('practice', how, { ...chosen, from }));
  return replaced(input, 'plan_actions', 'action_key', kept);
}

// Approval keeps the practical proposal as shown. Editing its timing is a separate decision.
const approvalTarget = (action) => {
  const { practice, ideal } = action;
  return JSON.stringify([ideal.text, practice.choice, practice.phase, practice.waitsOn, practice.sharedQuestion ? practice.order : action.order]);
};

export function approvePlanAction(input, action, how) {
  if (!action?.key || ['option', 'not_doing'].includes(action.practice.choice)) throw new Error('Choose a practical step first.');
  const kept = clone(planActionsOf(input).find((item) => item.action_key === action.key) ?? { action_key: action.key, row_id: action.rowId ?? null, state: action.practice.choice, history: [] });
  kept.history.push(entry('approved', how, { target: approvalTarget(action) }));
  return replaced(input, 'plan_actions', 'action_key', kept);
}

function actionApproval(action, kept) {
  const last = array(kept?.history).at(-1);
  if (last?.what === 'approved' && last.target === approvalTarget(action)) return true;
  if (action.practice.sharedQuestion) return ['confirmed', 'edited'].includes(action.practice.sharedQuestion.practice.state);
  return last?.what === 'practice' && ['confirmed', 'edited'].includes(action.practice.state);
}

// Her choice of how an open question is answered: the in-practice way Aleron proposed, the
// best answer, one of its listed alternatives, or her own words. Anything but what Aleron
// proposed, or the best answer itself, carries a reason.
export function choosePlanQuestion(input, question, choice, how) {
  if (!question?.id) throw new Error('That question is not on the page.');
  const way = text(choice?.way);
  if (!['proposed', 'best', 'alternative', 'other'].includes(way)) throw new Error('Choose how it is answered.');
  const kept = clone(planQuestionsOf(input).find((item) => item.question_id === question.id) ?? { question_id: question.id, history: [] });
  const chosen = { way, alternative: null, words: null, reason: null, reason_words: null };
  if (way === 'alternative') {
    const found = (question.alternatives ?? []).find((item) => item.id === text(choice.alternative));
    if (!found) throw new Error('That is not one of its alternatives.');
    chosen.alternative = found.id;
  }
  if (way === 'other') {
    chosen.words = text(choice.words);
    if (!chosen.words) throw new Error('Say how it is answered.');
  }
  if (way === 'alternative' || way === 'other') {
    const { reason, words } = reasonOf(choice);
    chosen.reason = reason;
    chosen.reason_words = words || null;
  }
  Object.assign(kept, chosen);
  kept.history.push(entry('chosen', how, chosen));
  return replaced(input, 'plan_questions', 'question_id', kept);
}

// The answer to a question taken at the visit (allergies, a history), in her words.
export function answerPlanQuestion(input, question, words, how) {
  if (!question?.id) throw new Error('That question is not on the page.');
  const said = text(words);
  if (!said) throw new Error('Say the answer.');
  const kept = clone(planQuestionsOf(input).find((item) => item.question_id === question.id) ?? { question_id: question.id, way: 'proposed', history: [] });
  const during = visitOf(how.visit);
  kept.answer = { words: said, at: stamp(how.now), by: text(how.by) || null, ...(during ? { visit: during } : {}) };
  kept.history.push(entry('answered', how, { words: said }));
  return replaced(input, 'plan_questions', 'question_id', kept);
}

export function notePlanQuestion(input, question, words, how) {
  if (!question?.id) throw new Error('That question is not on the page.');
  const said = text(words);
  if (!said) throw new Error('Write the note.');
  const kept = clone(planQuestionsOf(input).find((item) => item.question_id === question.id) ?? { question_id: question.id, history: [] });
  kept.note = { words: said, by: text(how?.by) || null, at: stamp(how?.now), visit: visitOf(how?.visit) };
  kept.history.push(entry('noted', how, { words: said }));
  return replaced(input, 'plan_questions', 'question_id', kept);
}

export function dismissPlanQuestion(input, question, how) {
  if (!question?.id) throw new Error('That question is not on the page.');
  const kept = clone(planQuestionsOf(input).find((item) => item.question_id === question.id) ?? { question_id: question.id, history: [] });
  kept.dismissed = true;
  kept.history.push(entry('dismissed', how));
  return replaced(input, 'plan_questions', 'question_id', kept);
}

// One Confirm for a band: hers, dated, with the band as she confirmed it, so a later reading
// that differs reopens it. `view` is the page as assessmentPlan reads it.
export function confirmPlanBand(input, band, view, how) {
  if (!PLAN_BANDS.includes(band)) throw new Error('That is not a band of the page.');
  if (!view || view.waiting) throw new Error('There is nothing to confirm yet.');
  const record = clone(input);
  const bands = record.plan_bands && typeof record.plan_bands === 'object' ? record.plan_bands : {};
  const before = bands[band] ?? null;
  const kept = { confirmed_at: stamp(how.now), by: text(how.by) || null, rulebook: bookStamp(), snapshot: bandSnapshot(band, view), history: [...array(before?.history), entry('confirmed', how)] };
  const during = visitOf(how.visit);
  if (during) kept.visit = during;
  record.plan_bands = { ...bands, [band]: kept };
  return record;
}

// An item drafted outside the rules: by a language model (`ai`) or by her (`physician`). The
// record keeps it with its origin; nothing in the rules emits `ai`.
export function addPlanItem(input, item, how) {
  const origin = text(item?.origin);
  if (!ORIGINS.includes(origin) || !['ai', 'physician'].includes(origin)) throw new Error('An added item is drafted by a language model or by the physician.');
  if (!PLAN_BANDS.includes(item.band) && item.band !== 'questions') throw new Error('That is not a band of the page.');
  const said = text(item.text);
  if (!said) throw new Error('Say the item.');
  const id = text(item.id) || `${origin}:${item.band}:${new Date(how.now).getTime().toString(36)}`;
  // What it attaches to on the page: a group of the Assessment and the rows it names.
  const attaches = item.attaches && typeof item.attaches === 'object' ? { group: text(item.attaches.group) || null, rows: array(item.attaches.rows).filter((row) => typeof row === 'string') } : null;
  const kept = { item_id: id, band: item.band, kind: text(item.kind) || 'note', text: said, origin, state: origin === 'physician' ? 'confirmed' : 'proposed', ...(attaches ? { attaches } : {}), history: [{ what: 'drafted', origin, at: stamp(how.now), by: origin === 'physician' ? text(how.by) || null : null }] };
  return replaced(input, 'plan_items', 'item_id', kept);
}

// Her action on one drafted item: accept it as written, edit it (her words replace the draft,
// which the history keeps), or dismiss it.
export function decidePlanItem(input, itemId, action, how, details = {}) {
  const found = planItemsOf(input).find((item) => item.item_id === itemId);
  if (!found) throw new Error('That item is not on the page.');
  const kept = clone(found);
  if (action === 'accept') {
    kept.state = 'confirmed';
    kept.history.push(entry('accepted', how));
  } else if (action === 'edit') {
    const said = text(details.text);
    if (!said) throw new Error('Say the item.');
    kept.drafted_text = kept.drafted_text ?? kept.text;
    kept.text = said;
    kept.state = 'edited';
    kept.history.push(entry('edited', how, { value: said }));
  } else if (action === 'dismiss') {
    kept.state = 'dismissed';
    kept.history.push(entry('dismissed', how, text(details.reason) ? { reason: text(details.reason) } : {}));
  } else throw new Error('That is not a decision on an item.');
  return replaced(input, 'plan_items', 'item_id', kept);
}

// ---- The page as she reads it ----

// What a band holds, as lines she confirms: an id that stays put and the words it shows. What
// she added herself is hers from the start and never waits on a Confirm (stage K1): a problem
// she added is not a line, nor is an order she placed outside the Plan's steps.
const hersFromTheStart = (problem) => String(problem.rowId).startsWith('added:');
function bandSnapshot(band, view) {
  if (band === 'assessment') {
    return [
      ...view.assessment.groups.flatMap((group) => [
        ...(group.link ? [{ id: `link:${group.id}`, text: [group.link.words, ...group.link.findings.map((item) => item.text)].join(' · ') }] : []),
        ...group.problems.filter((problem) => !hersFromTheStart(problem)).map((problem) => ({ id: `problem:${problem.rowId}`, text: [problem.name.text, problem.face?.text ?? '', problem.goal?.text ?? ''].filter(Boolean).join(' · ') })),
        ...(group.atStake?.reads ?? []).map((read) => ({ id: `read:${group.id}:${read.id}`, text: `${read.outcome}, ${read.model}${read.horizon ? ` ${read.horizon}` : ''}: ${read.value}` }))
      ]),
      ...Object.entries(view.assessment.inventory ?? {}).flatMap(([key, value]) => Array.isArray(value)
        ? value.map((item, index) => ({ id: `inventory:${key}:${index}`, text: [item.name || item.label, item.text, item.dose || item.detail, item.schedule, item.since ? `since ${item.since}` : '', item.status].filter(Boolean).join(' · ') }))
        : [{ id: `inventory:${key}`, text: value }]),
      ...(view.assessment.riskSources ?? []).flatMap((group) => group.atStake.reads.map((read) => ({ id: `risk:${group.id}:${read.id}`, text: [read.outcome, read.model, read.horizon, read.applies ? read.value : read.reason, read.omits, read.source, read.caution].filter(Boolean).join(' · ') }))),
      ...view.assessment.accounting.items.filter((item) => !item.accountedBy).map((item) => ({ id: `flag:${item.key}`, text: `${item.label} ${item.result}` })),
      ...(view.assessment.symptoms?.items ?? []).filter((item) => !item.accountedBy).map((item) => ({ id: `symptom:${item.label}`, text: `Reported, not yet explained: ${item.label}` })),
      ...(view.assessment.estimates?.items ?? []).map((read) => ({ id: `estimate:${read.id}`, text: `${read.outcome}, ${read.model}${read.horizon ? ` ${read.horizon}` : ''}: ${read.value}` }))
    ];
  }
  const rows = new Map(view.plan.sequence.map(r => [r.key,r]));
  return [
    ...view.plan.actions.map(a => {
      const r = rows.get(a.key), p = a.practice, q = p.sharedQuestion;
      // Confirm the actual decision and its starts, not an ordinal, a display
      // label, or whether the same start was printed in a cell or a heading.
      const start = r.block === r.phase ? r.trigger : r.block.slice(r.phase.length+1);
      return { id:`action:${a.key}`, text:`${a.ideal.text} · ${practiceWords(p)}`, meaningV1:[
        a.ideal.text, a.ideal.detail, a.ideal.specific?.text, a.ideal.interval, a.ideal.strength, a.ideal.grade,
        p.choice, r.phase, start, p.waitsOn, [...new Set(p.refs)].sort(), a.follows?.key, a.follows?.waitsOn,
        q ? p.order : a.order, p.way, p.text, p.substitute?.text, p.reason, p.reasonWords || p.words,
        p.rationale, p.ordered, p.executionState?.kind, p.executionState?.label, q?.answered, q?.answer?.words, r.askKind, ...(a.ideal.counseling ? [a.ideal.counseling] : [])
      ] };
    }),
    ...view.plan.screening.map(r => ({ id:`screen:${r.id}`, text:[r.name,r.interval].filter(Boolean).join(' · '),
      meaningV1:[r.name, r.interval, r.steps.map(s => [s.key,s.state?.kind,s.state?.label])] }))
  ];
}

// R6 stored only id and words. Match exact authored text, or the known R6 to
// R7 changes in a *generated* practice cell. Never discard arbitrary numbers,
// waits, patient statements, timing prefixes or references to unknown names.
function legacyPlanMatch(sequence, screening) {
  const titles = new Map(), generated = new Map(), screens = new Map(screening.map(r=>[`screen:${r.id}`,r.name]));
  for (const r of sequence) {
    for (const title of new Set([r.name,referenceName(r)])) titles.set(title,!titles.has(title) || titles.get(title) === r.key ? r.key : null);
    if (r.action?.practice.sequenceText) generated.set(`action:${r.key}`, {prefix:`${r.action.ideal.text} · `, previousInline:r.previousInlinePractice});
  }
  const literal = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const names = [...titles].filter(([,key])=>key).map(([title])=>literal(title));
  const numbered = names.length ? new RegExp(`\\bstep \\d+ \\((${names.join('|')})\\)`, 'g') : null;
  const normalize = s => {
    const words = s.replace(/(^|\. )Asked at the visit\.(?= |$)/g, '$1Ask at this visit.')
      .replace(/(^|\. )The practice requests the records\.(?= |$)/g, '$1Request the records.')
      .replace(/(^|\. )(?:He names|She names|They name) the pharmacy; the list is requested for (him|her|them)\.(?= |$)/g, '$1Ask $2 to name the pharmacy at this visit; request the list for $2.');
    return numbered ? words.replace(numbered, (_,name)=>`step [${titles.get(name)}]`) : words;
  };
  return (old, line) => {
    if (old.text === line.text || screens.has(line.id) && screens.get(line.id) === old.text) return true;
    const {prefix,previousInline} = generated.get(line.id) ?? {};
    return Boolean(prefix && old.text?.startsWith(prefix) && line.text.startsWith(prefix) &&
      [line.text.slice(prefix.length),previousInline].some(s => s && normalize(old.text.slice(prefix.length)) === normalize(s)));
  };
}

// A band's confirmation as it stands: confirmed by her and when, or reopened by a reading that
// differs from what she confirmed, with what changed.
function bandState(kept, lines, legacyMatch = (a,b) => a.text === b.text) {
  if (!kept) return { confirmed: false, reopened: false, changes: [], by: null, at: null, confirmedIds: new Set() };
  const before = new Map(array(kept.snapshot).map(line => [line.id,line]));
  const now = new Map(lines.map(line => [line.id,line]));
  const changes = [], confirmedIds = new Set();
  for (const [id,line] of now) {
    const old = before.get(id);
    if (!old) changes.push(`New: ${line.text}`);
    else if (old.meaningV1 ? meaningKey(old.meaningV1) === meaningKey(line.meaningV1) : legacyMatch(old,line)) confirmedIds.add(id);
    else changes.push(old.text === line.text ? `Updated plan details: ${line.text}` : `${line.text} (was ${old.text})`);
  }
  for (const [id,line] of before) if (!now.has(id)) changes.push(`No longer: ${line.text}`);
  return { confirmed: !changes.length, reopened: changes.length > 0, changes, by: kept.by, at: kept.confirmed_at, confirmedIds };
}

// JSON persistence may reorder object keys (e.g. the catalog order fields).
const meaningKey = value => JSON.stringify(value, (_, v) => v && typeof v === 'object' && !Array.isArray(v)
  ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])) : v);

// An item's authorship after her decisions: a rule's, a model's, the reference's, the
// catalog's or the record's item is confirmed by her band's Confirm when the band still holds
// it as she confirmed it; hers is hers; a language model's is confirmed only by its own action.
const CONFIRMABLE = new Set(['rule', 'model', 'reference', 'catalog', 'record']);
function authored(item, { band, id, edited = null, confirmed = null }) {
  const trail = [{ what: 'drafted', origin: item.origin }];
  // Hers from the start: what she wrote is hers, with no Confirm to wait for.
  if (item.origin === 'physician' && !edited) return { ...item, state: 'confirmed', trail };
  if (edited) return { ...item, origin: 'physician', state: 'edited', by: edited.by ?? null, at: edited.at ?? null, drafted: item.origin, trail: [...trail, { what: 'edited', by: edited.by ?? null, at: edited.at ?? null }] };
  if (confirmed) return { ...item, state: 'confirmed', by: confirmed.by ?? null, at: confirmed.at ?? null, trail: [...trail, { what: 'confirmed', by: confirmed.by ?? null, at: confirmed.at ?? null }] };
  if (band?.confirmedIds?.has(id) && CONFIRMABLE.has(item.origin)) return { ...item, state: 'confirmed', by: band.by, at: band.at, trail: [...trail, { what: 'confirmed', by: band.by, at: band.at }] };
  return { ...item, trail };
}

const lastEntry = (kept, what) => array(kept?.history).filter((item) => item.what === what).at(-1) ?? null;

export function practiceWords(practice) {
  // Match the page's sentence casing, including the article A and protected Zone labels.
  const lowerFirst = (value) => String(value ?? '').replace(/^(?!Zone \d)\p{Lu}\p{Ll}*(?=[\s,;:.'’-]|$)/u, (word) => word.toLowerCase());
  if (!practice) return '';
  if (practice.sequenceText) return practice.sequenceText;
  if (practice.sharedQuestion && practice.choice !== 'not_doing') {
    const question = practice.sharedQuestion;
    const status = question.answered ? `Answered: ${question.answer?.words || 'on record'}` : `${practice.executionState?.label || (practice.choice === 'option' ? `Later, waits on ${lowerFirst(practice.waitsOn)}` : 'Now')}: ${practice.text}`;
    return [status, practice.reason ? practice.reasonWords || practice.reason : '', practice.rationale].filter(Boolean).map(line => line.replace(/\.$/, '')).join('. ');
  }
  const lines = [];
  if (practice.choice === 'now') lines.push('Now, as ideal');
  if (practice.choice === 'later') lines.push(`Later${practice.waitsOn ? `, waits on ${lowerFirst(practice.waitsOn)}` : ', start condition not recorded'}`);
  if (practice.choice === 'option') lines.push(`Later, option not chosen; waits on ${lowerFirst(practice.waitsOn || 'a decision with the patient at the visit')}`);
  if (practice.choice === 'changed') lines.push(`Changed to ${lowerFirst(practice.substitute?.text ?? '')}`);
  if (practice.choice === 'not_doing') lines.push('Not doing');
  const reason = practice.reason === 'other' ? practice.words : reasonLabel(practice.reason);
  if (practice.reason && reason) lines.push(`Reason: ${lowerFirst(reason)}`);
  return [...lines, practice.rationale, practice.visitAsk].filter(Boolean).map((line) => line.replace(/\.$/, '')).join('. ');
}
const lowerFirst = (value) => String(value ?? '').replace(/^\p{Lu}(?=\p{Ll})/u, (letter) => letter.toLowerCase());
// Who proposed an item, in the words its history opens with: a rule's is Aleron's; a language
// model's is drafted by AI (Jason, Nov 21: "clearly indicate what has been written by and
// drafted by AI"), marked in words only (Nov 23).
const proposedBy = (origin) => (origin === 'ai' ? 'Drafted by Kara' : 'Proposed by Aleron');

// Where an action stands in practice, in this order: the order placed from it (she signed
// it); her own decision; what she decided on its row before this page (an accepted row's
// actions as proposed, a deferred row's Later with her reason, a declined row's Not doing at
// the patient's choice); Aleron's proposal.
function practiceOf(action, row, keptDecision) {
  const proposal = action.proposal;
  if (array(keptDecision?.history).some((item) => item.what === 'approved') && !keptDecision.history.some((item) => item.what === 'practice')) keptDecision = null;
  // "Leave as an option" holds only while the action is one: a step that follows another's start
  // is asked for once she chooses that step (stage J2c), and then Aleron's proposal stands.
  // "Later, waits on <question>" holds only while the question is open: once it is answered the
  // step stops waiting, and Aleron's proposal stands again for her to decide (stage K1).
  const stale = keptDecision?.state === 'later' && !keptDecision.reason && (action.resolvedPrerequisites ?? []).some((question) => text(keptDecision.waits_on) === question.ask);
  const kept = (keptDecision?.state === 'option' && proposal.choice !== 'option') || stale ? null : keptDecision;
  if (action.stepState?.kind === 'order') {
    return authored({ choice: 'now', waitsOn: '', reason: null, words: null, substitute: null, origin: proposal.origin, ordered: action.stepState.label }, { confirmed: { by: null, at: null } });
  }
  if (kept) {
    const last = kept.history.at(-1);
    const same = kept.state === proposal.choice && !kept.substitute && !kept.reason;
    const decided = { choice: kept.state, waitsOn: kept.waits_on ?? '', reason: kept.reason, words: kept.words, substitute: kept.substitute, origin: proposal.origin };
    return same ? authored(decided, { confirmed: { by: last?.by, at: last?.at } }) : authored(decided, { edited: { by: last?.by, at: last?.at } });
  }
  const rowState = row?.state;
  if (rowState === 'deferred') {
    const last = lastEntry(row.kept, 'deferred');
    return authored({ choice: 'later', waitsOn: '', reason: 'other', words: last?.reason ?? '', substitute: null, origin: proposal.origin, carried: 'deferred' }, { edited: { by: last?.by, at: last?.at } });
  }
  if (rowState === 'declined') {
    const last = lastEntry(row.kept, 'declined');
    return authored({ choice: 'not_doing', waitsOn: '', reason: 'patient_choice', words: null, substitute: null, origin: proposal.origin, carried: 'declined' }, { edited: { by: last?.by, at: last?.at } });
  }
  const last = rowState === 'accepted' ? lastEntry(row.kept, 'accepted') : null;
  if (rowState === 'accepted' && last?.scope !== 'problem') {
    return authored({ choice: proposal.choice, waitsOn: proposal.waitsOn, reason: null, words: null, substitute: null, origin: proposal.origin, carried: 'accepted' }, { confirmed: { by: last?.by, at: last?.at } });
  }
  return { choice: proposal.choice, waitsOn: proposal.waitsOn, reason: null, words: null, substitute: null, origin: proposal.origin, state: 'proposed', by: null, at: null, carried: null, trail: [{ what: 'drafted', origin: proposal.origin }] };
}

// Sequence only untouched proposals. Signed orders and her decisions are never rewritten.
export function sequencePlanActions(actions, assessment = {}, concern = '', recordContext = {}) {
  // The display ranking below also reserves places for work-ups. Only the
  // existing immediate treatment/referral decisions bypass the visit tiers.
  // The old lipid result informs the target; it does not gate the statin.
  const cannotWait = new Set(['gene:BRCA2:urology', 'gene:LDLR:statin']);
  const priority = new Map(['gene:BRCA2:urology', 'rule:tobacco-use:counsel', 'gene:LDLR:statin', 'gene:LDLR:untreated-ldl', 'rule:elevated-lipoprotein-a:calcium'].map((key, index) => [key, index]));
  const problemRank = new Map((assessment.groups ?? []).flatMap(g => g.problems).map((p, index) => [p.rowId, index]));
  const workups = symptomWorkups(actions, assessment, concern, recordContext);
  // A plan on file's step keeps its author's place, after anything that cannot wait.
  const rank = a => Number.isFinite(a.place) ? 10 + a.place : a.key === 'gene:LDLR:lipid-response' && a.practice.choice === 'now' ? priority.get('gene:LDLR:statin') + 0.5
    : priority.get(a.key) ?? (workups.has(a.key) ? 5 : a.key === 'rule:chronic-kidney-disease:nephrology' ? 6
    : a.key === 'rule:prediabetes:lifestyle' && a.order?.kind === 'Referral' ? 200
    : 10 + (problemRank.get(a.ideal.problemRowId ?? a.rowId) ?? 99));
  const context = { exertion: assessment.symptoms?.items?.some(s => s.label === 'Reduced exercise tolerance' && !s.accountedBy), quitSupport: actions.some(a => a.key === 'rule:tobacco-use:counsel' && a.practice.choice === 'now') };
  const ranked = [...actions].sort((a,b) => rank(a) - rank(b));
  const byKey = new Map(actions.flatMap(a => [[a.key,a], ...(a.questionId ? [[a.questionId,a]] : [])]));
  const ordered = [], seen = new Set();
  // Pull real prerequisites alongside their urgent step before offering symptom work.
  // In-room prerequisites with no action of their own are inserted by planRows.
  const place = a => {
    if (!a || seen.has(a)) return;
    seen.add(a);
    for (const key of scheduleProposal(a, context).refs ?? []) place(byKey.get(key));
    ordered.push(a);
  };
  ranked.filter(a => rank(a) <= 5).forEach(place);
  for (const a of ranked) if (!seen.has(a)) ordered.push(a);
  const referral = a => (a.practice.sharedQuestion ? a.practice.order : a.order)?.kind === 'Referral';
  const fixed = a => a.practice.state !== 'proposed' || a.practice.ordered || a.practice.executionState?.kind === 'order' || a.practice.sharedQuestion?.answered;
  const fixedVisit = a => fixed(a) && ['now','changed'].includes(a.practice.choice);
  let nowCount = actions.filter(a => a.personal && fixedVisit(a)).length;
  let referrals = actions.filter(a => referral(a) && fixedVisit(a)).length;
  // Reserve the counseling appointment when scheduling the first action on *its*
  // finding, before allocating lower-priority referrals. Family testing is not personal counseling.
  const reviews = new Map(actions.filter(a => a.rowId?.startsWith('gene:') && a.key === `${a.rowId}:counseling` && referral(a) && !fixed(a) && a.practice.choice === 'now').map(a => [a.rowId,a]));
  const reserved = new Set();
  const reserve = id => { if (!reserved.has(id) && referrals < 3) { reserved.add(id); referrals++; } };
  for (const a of actions) if (reviews.has(a.rowId) && fixedVisit(a)) reserve(a.rowId);
  const schedules = new Map();
  for (const action of ordered) {
    if (reviews.get(action.rowId) === action) continue;
    const needsSlot = reviews.has(action.rowId) && !reserved.has(action.rowId);
    const slots = Number(referral(action)) + Number(needsSlot);
    const fullReferrals = slots > 0 && referrals + slots > 3;
    const schedule = scheduleProposal(action, { ...context, fullReferrals, fullPersonal: action.personal && nowCount >= 2 });
    schedules.set(action, schedule);
    if (schedule.phase === 'visit' && !fixed(action)) {
      if (action.personal) nowCount++;
      if (referral(action)) referrals++;
      if (needsSlot) reserve(action.rowId);
    }
  }
  const activePhases = ['visit','follow','later'];
  for (const [id, review] of reviews) {
    const others = ordered.filter(a => a.rowId === id && a !== review);
    const first = activePhases.map(phase => others.find(a => schedules.get(a)?.phase === phase)).find(Boolean);
    const next = schedules.get(first);
    const full = referrals >= 3 && !reserved.has(id);
    const schedule = scheduleProposal(review, { ...context, fullReferrals: full });
    if (next && (next.phase !== 'visit' || !full)) {
      schedule.phase = next.phase;
      schedule.condition = next.condition || first.practice.waitsOn || (next.phase === 'follow' ? 'The follow-up visit' : '');
      schedule.refs = next.refs ?? [];
      schedule.sameStartAs = first.key;

    }
    if (schedule.phase === 'visit' && !reserved.has(id)) reserve(id);
    schedules.set(review,schedule);
  }
  return ordered.map((action) => {
    const proposal = { ...action.proposal };
    const practice = { ...action.practice, symptomWorkup: workups.get(action.key) ?? [] };
    const untouched = !fixed(action);
    const schedule = schedules.get(action);
    if (schedule.sameStartAs) practice.sameStartAs = schedule.sameStartAs;
    practice.phase = schedule.phase;
    practice.cannotWait = cannotWait.has(action.key);
    if (untouched && ['follow','later'].includes(schedule.phase) && practice.choice === 'now') {
      proposal.choice = practice.choice = 'later';
      proposal.waitsOn = practice.waitsOn = schedule.condition;
    }

    const rationale = action.recordReason || proposal.rationale || '';
    proposal.rationale = rationale;
    // A recorded decision remains hers; record facts are context, not a guessed reason for it.
    practice.rationale = untouched ? rationale : action.recordReason || '';
    if (practice.choice === 'option') practice.waitsOn ||= proposal.waitsOn;
    practice.refs = schedule.refs ?? [];
    practice.personalStart = schedule.personalStart;
    const history = [...action.history];
    if (untouched && history.length && !action.waitedFor) history[0] = `${proposedBy(action.proposal?.origin)}: ${practiceWords(practice)}`;
    return { ...action, proposal, practice, history };
  }).sort((a,b) => ({now:0,changed:0,later:1,option:2,not_doing:3}[a.practice.choice] - {now:0,changed:0,later:1,option:2,not_doing:3}[b.practice.choice]));
}

// An action's history, oldest first. One that waited on an open question says it was proposed
// waiting on it, and when the answer came (hers, by whom and when, or the record's) it says it
// stopped waiting and what Aleron proposes since (stage K1). `answer` is her answer, if hers.
function actionHistory(action, kept, practice, record, ctx, answer = null) {
  const now = ctx.now ?? new Date();
  const dayOf = (value) => shortDay(value, { now });
  const waited = action.waitedFor ?? null;
  const option = action.proposal.choice === 'option';
  const first = waited && !option ? { choice: 'later', waitsOn: waited.ask } : action.proposal;
  const by = proposedBy(action.proposal?.origin);
  const lines = [first.choice === 'option' ? `Listed by ${action.proposal?.origin === 'ai' ? 'AI' : 'Aleron'} as an option, hers to choose` : `${by}: ${practiceWords(first)}`];
  if (practice.carried === 'accepted') lines.push(option ? 'Its problem accepted; this action still an option' : 'Its problem accepted, with this action as proposed');
  const stopped = waited
    ? [`Stopped waiting on ${lowerFirst(waited.ask)}: answered ${answer ? `by ${answer.by ?? 'the physician'}${when(answer.at, answer.visit, record, dayOf)}` : 'on the record'}`, ...(option ? [] : [`${by}: ${practiceWords(action.proposal)}`])]
    : [];
  let told = !waited;
  for (const item of array(kept?.history)) {
    if (!told && answer?.at && String(item.at ?? '') > String(answer.at)) {
      lines.push(...stopped);
      told = true;
    }
    const said = item.what === 'approved' ? 'Approved' : item.state === 'option' ? 'Left as an option' : practiceWords({ choice: item.state, waitsOn: item.waits_on, reason: item.reason, words: item.words, substitute: item.substitute });
    lines.push(`${said}${item.by ? `, by ${item.by}` : ''}${when(item.at, item.visit, record, dayOf)}`);
  }
  if (!told) lines.push(...stopped);
  if (practice.ordered) lines.push(practice.ordered);
  return lines;
}

const WAYS = { proposed: 'As Aleron proposed', best: 'The best answer', alternative: 'An alternative', other: 'Her own way' };
function questionPractice(question, kept) {
  const proposal = question.proposal;
  if (!kept?.way || kept.way === 'proposed') {
    const last = lastEntry(kept, 'chosen');
    const base = { way: proposal.way, text: proposal.text, order: proposal.order ?? null, stepKey: proposal.stepKey ?? null, reason: proposal.reason ?? null, origin: proposal.origin, same: proposal.same, state: 'proposed', by: null, at: null };
    return last ? authored(base, { confirmed: { by: last.by, at: last.at } }) : authored(base, {});
  }
  const last = lastEntry(kept, 'chosen');
  const chosen = kept.way === 'best'
    ? { way: 'best', text: question.best.text, order: question.best.order ?? null, stepKey: question.best.stepKey ?? null }
    : kept.way === 'alternative'
      ? (() => { const found = question.alternatives.find((item) => item.id === kept.alternative); return { way: 'alternative', text: found?.text ?? '', order: found?.order ?? null, stepKey: null, orderState: found?.orderState ?? null }; })()
      : { way: 'other', text: kept.words, order: null, stepKey: null };
  const base = { ...chosen, reason: kept.reason ?? null, reasonWords: kept.reason_words ?? null, origin: proposal.origin, same: chosen.way === 'best' };
  return kept.way === proposal.way ? authored(base, { confirmed: { by: last?.by, at: last?.at } }) : authored(base, { edited: { by: last?.by, at: last?.at } });
}

function questionHistory(question, kept, record, ctx) {
  const now = ctx.now ?? new Date();
  const dayOf = (value) => shortDay(value, { now });
  const lines = [`${proposedBy(question.proposal.origin)}: ${question.proposal.text}${question.proposal.reason ? `. ${question.proposal.reason}` : ''}`];
  for (const item of array(kept?.history)) {
    if (item.what === 'chosen') lines.push(`${WAYS[item.way] ?? 'Chosen'}${item.reason ? `: ${item.reason === 'other' ? item.reason_words : reasonLabel(item.reason)}` : ''}${item.by ? `, by ${item.by}` : ''}${when(item.at, item.visit, record, dayOf)}`);
    if (item.what === 'answered') lines.push(`Answered: ${item.words}${item.by ? `, by ${item.by}` : ''}${when(item.at, item.visit, record, dayOf)}`);
  }
  return lines;
}

// A problem as the Assessment prints it: its name, the finding its goal is judged on against
// the goal, its status word once she has acted on it, To confirm for a possible problem, and
// its sentences with their kind of claim; each with its authorship.
function problemOf(row, group, bands) {
  const accepted = lastEntry(row.kept, 'accepted') ?? lastEntry(row.kept, 'added');
  const nameEdit = lastEntry(row.kept, 'name');
  const goalEdit = lastEntry(row.kept, 'goal') ?? lastEntry(row.kept, 'test');
  const moved = lastEntry(row.kept, 'moved');
  // A language model's problem (a plan on file) is its own author's until she accepts it.
  const ruleOrigin = row.origin ?? (row.rule || String(row.id).startsWith('gene:') ? 'rule' : 'physician');
  const id = `problem:${row.id}`;
  const confirmedByHer = row.state !== 'proposed' && accepted ? { by: accepted.by, at: accepted.at } : null;
  const band = bands.assessment;
  const item = (value, origin, edit) => authored({ text: value ?? '', ...drafted(origin, { rule: row.rule ?? null, citedSource: row.source ?? '' }) }, { band, id, edited: edit ? { by: edit.by, at: edit.at } : null, confirmed: !edit && origin !== 'physician' ? confirmedByHer : null });
  return {
    rowId: row.id,
    kind: row.kind,
    state: row.state,
    reviewEdited: Boolean(nameEdit || goalEdit),
    // A possible problem is To confirm by its test; a problem whose degree rests on one reading
    // (rule:hypertension-above-goal) is To confirm in that respect, by what would confirm it.
    toConfirm: row.kind === 'possible' || Boolean(row.toConfirm?.by),
    test: row.kind === 'possible' ? row.test ?? '' : row.toConfirm?.by ?? '',
    toConfirmWhat: row.kind === 'possible' ? '' : row.toConfirm?.what ?? '',
    ifConfirmed: (group.link?.ifConfirmed ?? []).some((join) => join.rowId === row.id),
    name: item(row.name, ruleOrigin, ruleOrigin === 'physician' ? null : nameEdit),
    goal: row.kind === 'possible' ? null : item(row.goal ?? '', ruleOrigin, ruleOrigin === 'physician' ? null : goalEdit),
    // `at` is the item's authorship moment; the finding's own day is `findingAt`.
    face: row.face ? authored({ text: row.face.text, findingAt: row.face.at ?? null, ...drafted('record', { at: row.face.at }) }, { band, id, confirmed: confirmedByHer }) : null,
    status: row.state === 'proposed' ? null : row.status ?? null,
    rank: authored({ value: Number.isFinite(row.rank) ? row.rank : null, ...drafted(moved ? 'physician' : 'rule') }, { band, id, edited: moved ? { by: moved.by, at: moved.at } : null }),
    sentences: (row.origin === 'ai' ? (row.sentences ?? []).map((words) => ({ text: words, claim: 'inference', flagged: true, ...drafted('ai') })) : sentenceClaims(row)).map((sentence) => authored(sentence, { band, id, confirmed: confirmedByHer })),
    // The words under the name open the result they print (J3): a rule that judges its goal on a
    // value other than its first source names it (problemRules.js, faceKey).
    findingLink: row.face ? { tab: 'patient-data', key: row.faceKey ?? (row.cites ?? [])[0]?.id ?? null } : null,
    actions: row.actions ?? [],
    history: row.history ?? []
  };
}

// The home page as data, from the rules and her decisions: the Assessment (groups of
// problems, their links, what is at stake, the flagged results accounted for, the band's
// confirmation), the Open questions (and those answered), the Plan (each action's ideal and
// what is done in practice, the counts, the band's confirmation), the screens due, and any
// drafted items. `flagged` is Patient Data's Flagged results (dashboardApp.js).
export function assessmentPlan(boxes, record, ctx, flagged) {
  const rows = [...(boxes?.problems ?? []), ...(boxes?.possible ?? [])];
  // The questions she answered in her words: the steps that waited on them stop waiting (K1).
  const keptQuestions = new Map(planQuestionsOf(record).map((item) => [item.question_id, item]));
  const answers = new Map([...keptQuestions].filter(([, item]) => text(item.answer?.words)).map(([id, item]) => [id, item.answer]));
  const items = planItemsOf(record);
  const symptoms = reviewedSymptoms(ctx.symptoms, items);
  const removedSymptoms = symptoms.filter((item) => item.removed);
  // The page's reading: a plan on file a language model inferred from the record, where one is
  // kept for this member (inferredPlan.js; Jason, Nov 25), or the rules'.
  const read = ctx.inferred?.rules ?? assessmentPlanRules;
  const rules = read(rows, { ...ctx, symptoms: symptoms.filter((item) => !item.removed), patientHistory: record?.patient_history ?? [] }, flagged, { answered: [...answers.keys()] });
  const drafts = (band) => items.filter((item) => item.band === band && item.kind !== symptomReviewKind).map((item) => ({ id: item.item_id, kind: item.kind, text: item.text, sources: item.sources ?? [], origin: item.origin, state: item.state, drafted: item.drafted_text ?? null, attaches: item.attaches ?? null, history: item.history }));
  if (rules.waiting) return { waiting: true, assessment: null, questions: [], answered: [], plan: null, screening: boxes?.screening ?? [], drafts: { assessment: drafts('assessment'), questions: drafts('questions'), plan: drafts('plan') } };
  const keptBands = planBandsOf(record);
  const byRow = new Map(rows.map((row) => [row.id, row]));

  // The Assessment, read once without her band to take its lines, then with it.
  const build = (bands) => {
    const groups = rules.groups.map((group) => ({
      id: group.id,
      kind: group.kind,
      tier: group.tier,
      link: group.link ? authored(group.link, { band: bands.assessment, id: `link:${group.id}` }) : null,
      atStake: group.atStake ? {
        ...authored(group.atStake, { band: bands.assessment, id: `read:${group.id}:${group.atStake.reads[0]?.id}` }),
        figure: group.atStake.figure ? authored(group.atStake.figure, { band: bands.assessment, id: `link:${group.id}` }) : null,
        reads: group.atStake.reads.map((read) => authored(read, { band: bands.assessment, id: `read:${group.id}:${read.id}` }))
      } : null,
      problems: group.rows.map((row) => problemOf(row, group, bands))
    }));
    // A member with no problem on record: what the app's models grade above their lowest grade.
    const estimates = rules.estimates ? { graded: rules.estimates.graded, items: rules.estimates.estimates.map((read) => authored(read, { band: bands.assessment, id: `estimate:${read.id}` })) } : null;
    const activeDrafts = items.filter((item) => item.state !== 'dismissed');
    const inventory = supportingInventory(ctx, rows, JSON.stringify({ groups: rules.groups, actions: rules.actions, questions: rules.questions, drafts: activeDrafts }), rules.groups, JSON.stringify(activeDrafts), rules.accounting.items);
    // Presentation-only lookup, excluded from serialized records and confirmation snapshots.
    Object.defineProperty(inventory, 'signal', {value: recordSignal(ctx, flagged)});
    // A plan on file names its own critical risks and what drives each; the rules add theirs.
    const riskSources = (rules.riskSources ? rules.riskSources(groups) : assessmentRiskSources(groups, ctx)).map((group) => ({ ...group, atStake: { ...group.atStake, reads: group.atStake.reads.map((read) => authored(read, { band: bands.assessment, id: `risk:${group.id}:${read.id}` })) } }));
    const risks = assessmentRisks({ groups, riskSources });
    const priority = p => { const i = risks.findIndex(r => r.drivers.some(driver => driver.rowId === p.rowId)); return i < 0 ? Infinity : i; };
    // A plan on file keeps the order its author put first what matters most in.
    if (!rules.inferred) {
      for (const group of groups) group.problems.sort((a,b) => priority(a) - priority(b));
      // If the same outcome leads two groups, put the independent modifiable exposure first.
      const tobacco = group => group.problems.some(p => p.rowId === 'rule:tobacco-use');
      groups.sort((a,b) => priority(a.problems[0]) - priority(b.problems[0]) || Number(tobacco(b)) - Number(tobacco(a)));
    }
    const related = new Map(groups.flatMap((group) => group.problems.map((problem) => [problem.rowId, { problem, groupId: group.id }])));
    const linkedSymptoms = rules.symptoms.items.map((item) => {
      if (item.problemId === undefined) return item;
      const link = related.get(item.problemId);
      return { ...item, notYetExplained: !item.accountedBy, accountedBy: link ? { kind: 'problem', rowId: item.problemId, problem: link.problem.name.text, groupId: link.groupId, as: 'Supporting symptom', claim: 'definition', ...drafted('physician') } : null };
    });
    const allAccounted = linkedSymptoms.every((item) => item.accountedBy);
    const symptoms = { items: linkedSymptoms, allAccounted, line: allAccounted && linkedSymptoms.length ? 'Every reported symptom is accounted for above.' : '', removed: removedSymptoms };
    return { groups, riskSources, accounting: rules.accounting, symptoms, estimates, inventory, resultsAt: ctx.resultsAt ?? null };
  };
  const draft = build({ assessment: null });
  const assessmentState = bandState(keptBands.assessment, bandSnapshot('assessment', { assessment: draft }));
  const built = build({ assessment: assessmentState });
  const pendingProblems = built.groups.flatMap((group) => group.problems).filter((problem) => problem.name.state === 'proposed').length;
  // Keep previously reviewed snapshots in the record without rendering them as suggestions.
  const assessmentDrafts = drafts('assessment').filter((item) => item.kind !== 'summary');
  const assessment = { ...built, confirmation: { ...confirmationOf(assessmentState, pendingProblems), confirmed: assessmentState.confirmed || (!assessmentState.reopened && pendingProblems === 0), fresh: pendingProblems, pending: !assessmentState.confirmed && (assessmentState.reopened || pendingProblems > 0) }, drafts: assessmentDrafts };

  // Open questions: answered ones leave the band, their history kept.
  const shownQuestions = rules.questions.map((question) => {
    const kept = keptQuestions.get(question.id) ?? null;
    const answered = question.answeredByRecord || Boolean(kept?.answer);
    return { ...question, dismissed: Boolean(kept?.dismissed), note: kept?.note ?? null, practice: questionPractice(question, kept), answered, answer: kept?.answer ?? null, history: questionHistory(question, kept, record, ctx) };
  });

  // The Plan: each action's ideal and what is done in practice. A step that follows another's
  // start (the kidney recheck after an ACE inhibitor or ARB) is read after the step it follows,
  // whose practice decides its strength and proposal (followingAction, stage J2c).
  const keptActions = new Map(planActionsOf(record).map((item) => [item.action_key, item]));
  const withPractice = (action) => {
    const kept = keptActions.get(action.key) ?? null;
    const practice = practiceOf(action, byRow.get(action.rowId), kept);
    if (action.questionId) {
      const question = shownQuestions.find((item) => item.id === action.questionId);
      const chosen = question.practice;
      const fromStep = chosen.stepKey && (chosen.way === question.proposal.way || chosen.stepKey === question.proposal.stepKey);
      const executionState = fromStep ? question.stepState : chosen.orderState;

      // No second editable action decision: this is a projection of Open questions.
      const removal = practice.choice === 'not_doing' && !question.answered && executionState?.kind !== 'order';
      const shared = { ...chosen, choice: 'now', waitsOn: '', ...(removal ? practice : {}), sharedQuestion: question, executionState, rationale: action.recordReason };
      const history = kept ? [...question.history, ...actionHistory(action, kept, shared, record, ctx).slice(1)] : question.history;
      return { ...action, practice: shared, history };
    }
    return { ...action, practice, history: actionHistory(action, kept, practice, record, ctx, action.waitedFor ? answers.get(action.waitedFor.id) ?? null : null) };
  };
  const leaders = rules.actions.map((action) => (action.follows ? action : withPractice(action)));
  const byKey = new Map(leaders.map((action) => [action.key, action]));
  const unsequenced = leaders.map((action) => (action.follows ? withPractice(followingAction(action, byKey.get(action.follows.key))) : action));
  // Bone density belongs beside vitamin D in Ideal. Keep its existing conditional
  // screening rule and order signature, with one execution control on this row only.
  const bone = (boxes?.screening ?? []).find((row) => row.id === 'screen:bone');
  if (bone) {
    const step = bone.steps[0];
    const vitamin = unsequenced.find((action) => action.rowId === 'rule:low-vitamin-d');
    const menopauseAnswer = answers.get('q:rule:iron-deficiency-without-anemia');
    const ideal = { text: bone.name, problem: vitamin?.ideal.problem ?? 'Screening', rowId: bone.id, groupId: vitamin?.ideal.groupId ?? null, detail: bone.sentences.join(' '), strength: 'recommended', grade: 'B, conditional on menopausal status', source: step.source, ...drafted('rule', { rule: bone.rule, citedSource: step.source }) };
    const askHere = shownQuestions.some(q => !q.answered && q.id === 'q:rule:iron-deficiency-without-anemia' && q.best.atVisit);
    const action = { key: step.key, rowId: bone.id, ideal, alternatives: [], personal: false, recordReason: askHere ? 'Order only if the visit history establishes menopause.' : menopauseAnswer ? `Answer recorded: ${menopauseAnswer.words}` : bone.sub || 'Osteoporosis in the family', order: step.order, stepState: step.state, proposal: { choice: askHere ? 'now' : 'later', waitsOn: askHere ? '' : menopauseAnswer ? 'Physician review of the recorded menopausal status' : 'Confirmation of menopause at the visit', ...drafted('rule', { citedSource: step.source }) } };
    const at = vitamin ? unsequenced.indexOf(vitamin) + 1 : unsequenced.length;
    unsequenced.splice(at, 0, withPractice(action));
  }
  const moved = new Set(['screen:bone']);
  const exposure = assessment.groups.flatMap(g => g.problems).find(p => p.rowId === 'rule:tobacco-use');
  for (const row of boxes?.screening ?? []) {
    if (!exposure || !['screen:lung', 'screen:aaa'].includes(row.id)) continue;
    const step = row.steps[0];
    const origin = drafted('rule', { rule: row.rule, citedSource: step.source });
    const ideal = { ...origin, text: row.name, interval: row.interval, problem: exposure.name.text, problemRowId: exposure.rowId, rowId: row.id, detail: step.text, strength: 'recommended', grade: 'B', source: step.source };
    unsequenced.push(withPractice({ key: step.key, rowId: row.id, ideal, alternatives: [], recordReason: `${row.interval}; smoking history.`, order: step.order, stepState: step.state, proposal: { choice: 'now', waitsOn: '', ...origin } }));
    moved.add(row.id);
  }
  const staged = sequencePlanActions(unsequenced, assessment, ctx.concern, { sex: ctx.patient?.sex, questionDrafts: drafts('questions') });
  // An untouched diary option is covered by the first visit's diary-based counseling.
  // Retain its source and scope in that step; never discard a physician's recorded choice.
  const lifestyle = staged.find(a=>a.key==='rule:prediabetes:lifestyle' && a.practice.phase==='visit' && /food diary|unsweetened coffee/i.test(a.recordReason));
  const diary = lifestyle && staged.find(a=>a.key==='rule:prediabetes:diary' && a.practice.choice==='option' && !keptActions.has(a.key));
  if (diary) {
    const { text, detail, grade, source, strength } = diary.ideal;
    lifestyle.ideal = { ...lifestyle.ideal, counseling: { key: diary.key, text, detail, grade, source, strength } };
  }
  const actionsDraft = staged.filter(a=>a!==diary);
  const added = addedOrders(record, { rows, screening: boxes?.screening ?? [], questions: rules.questions, groups: assessment.groups, byRow, recheck: rules.recheck });
  const layout = planRows(actionsDraft, added, assessment.groups, shownQuestions, ctx.patient?.sex);
  const screening = (boxes?.screening ?? []).filter(row => !moved.has(row.id)).map((row) => ({ ...row, ...drafted(row.origin ?? 'rule', { rule: row.rule, citedSource: row.steps?.[0]?.source ?? '' }) }));
  const planState = bandState(keptBands.plan, bandSnapshot('plan', { plan: { actions: actionsDraft, screening, sequence:layout } }),
    keptBands.plan ? legacyPlanMatch(layout,screening) : undefined);
  // The band's Confirm covers each action as it was shown, its ideal and its practice as proposed
  // (the snapshot holds both), so a practice she has not changed is hers once the band is.
  const actions = actionsDraft.map((action) => ({ ...action, approved: actionApproval(action, keptActions.get(action.key)), ideal: authored(action.ideal, { band: planState, id: `action:${action.key}` }), practice: !action.questionId && action.practice.state === 'proposed' ? { ...authored(action.practice, { band: planState, id: `action:${action.key}` }), trail: action.practice.trail } : action.practice, alternatives: action.alternatives.map((choice) => authored(choice, { band: planState, id: `action:${action.key}` })) }));
  const byAction = new Map(actions.map(a => [a.key,a]));
  // Keep the guideline list before practical scheduling and consolidation.
  const ideal = unsequenced.map(({ key, ideal, proposal, stepState }) => ({
    key, ...(byAction.get(key)?.ideal ?? ideal), timing: proposal.choice, waitsOn: proposal.waitsOn,
    stepState: byAction.get(key)?.stepState ?? stepState, action: byAction.get(key) ?? null
  }));
  const sequence = layout.map(r => r.action ? { ...r, action: byAction.get(r.key) } : r);
  for (const r of sequence) if (r.action?.practice.sequenceText && !r.action.waitedFor && r.action.history.length) r.action.history[0] = `${proposedBy(r.action.proposal?.origin)}: ${r.action.practice.sequenceText}`;
  // Ideal counts what a guideline asks for; options are counted apart, and one she chose is
  // counted where she put it. An order she added is done now, and is also counted as added.
  const counts = { ideal: actions.filter(action => action.practice.choice !== 'option').length, now: 0, later: 0, changed: 0, not_doing: 0, option: 0, added: added.length };
  for (const action of actions) counts[action.practice.choice] += 1;
  counts.optionRows = actions.length - counts.ideal;
  counts.numberedIdeal = sequence.filter(r=>r.phase!=='option').length;
  counts.phases = Object.fromEntries(['visit','follow','later','not_doing'].map(phase => [phase, sequence.filter(r => r.phase === phase).length]));
  counts.groups = [...new Set(sequence.map(r => r.block))].map(key => {
    const rows = sequence.filter(r => r.block === key);
    return {key, phase:rows[0].phase, label:rows[0].groupLabel, count:rows.length};
  });
  counts.visitQuestions = sequence.filter(r => r.question).length;
  const screeningRows = screening.map(row => authored(row, { band:planState, id:`screen:${row.id}` }));
  return {
    waiting: false,
    assessment,
    questions: shownQuestions.filter((question) => !question.answered && !question.dismissed),
    answered: shownQuestions.filter((question) => question.answered),
    plan: {
      ideal, actions: sequence.filter(r => r.action).map(r => r.action), sequence,
      preferences: ctx.planPreferences ?? [],
      added,
      counts,
      headline: planHeadline(counts),
      recheck: rules.recheck ?? null,
      confirmation: (() => {
        const pendingVisit = sequence.filter((r) => r.phase === 'visit' && ((r.action && !r.action.approved && r.action.stepState?.kind !== 'order') || (r.question && !r.question.answered && !r.question.dismissed))).length;
        const base = confirmationOf(planState, actions.filter((a) => a.ideal.state === 'proposed').length + screeningRows.filter((r) => r.state === 'proposed').length, planState.reopened);
        return { ...base, confirmed: planState.confirmed || (!planState.reopened && pendingVisit === 0), pending: !planState.confirmed && (planState.reopened || pendingVisit > 0) };
      })(),
      screening: screeningRows,
      // What a plan on file considered and did not offer now, by name only.
      considered: rules.considered ?? [],
      drafts: drafts('plan')
    },
    drafts: { questions: drafts('questions') },
    // Whether a language model wrote the page (a plan on file), and when.
    inferred: rules.inferred ? rules.written ?? {} : null
  };
}

// A band's confirmation, with what it holds proposed: `fresh`, its rows that arrived or changed
// since she confirmed it; `pending`, whether its Confirm is offered (never confirmed, or
// something in it is new since). The band's head and the visit's wrap-up read the same
// `pending` (stage K1).
const confirmationOf = (state, fresh = 0, reviewChange = false) => {
  const proposed = state.at ? fresh : 0;
  return { confirmed: state.confirmed, reopened: state.reopened, changes: state.changes, by: state.by, at: state.at, fresh: proposed, pending: !state.confirmed && (!state.at || proposed > 0 || reviewChange) };
};

// What the Assessment & Plan leaves to finish a visit: proposed problems still to review,
// the Plan if pending confirmation, and the Plan's steps marked Now that carry an order not yet
// placed, each with the verb of the button that opens its form. Advice carries no order and
// never counts; Kara's drafts are hers to decide one by one, never by a band's Confirm, and are
// not counted. Before any result there is nothing to finish.
export function planToFinish(page) {
  if (!page || page.waiting) return { bands: [], steps: [] };
  return {
    bands: PLAN_BANDS.filter((band) => page[band]?.confirmation?.pending),
    steps: (page.plan?.actions ?? []).filter((action) => !action.questionId && action.approved && action.practice.choice === 'now' && action.stepState?.kind === 'button').map((action) => ({ key: action.key, text: action.ideal.text, problem: action.ideal.problem, verb: action.stepState.verb }))
  };
}

// The problem an order's diagnosis belongs to: the same code, or a code and a narrower one
// under it (E78.01 and E78.011), never through a category of three characters (R06 is not
// R06.83).
function sameDiagnosis(a, b) {
  const [x, y] = [text(a).toUpperCase(), text(b).toUpperCase()];
  if (!x || !y) return false;
  if (x === y) return true;
  const [short, long] = x.length < y.length ? [x, y] : [y, x];
  return short.length >= 5 && long.startsWith(short);
}
// "Dr. Reyes", from the signer an order names ("Anna Reyes, MD").
function doctorOf(signer) {
  const name = text(String(signer ?? '').replace(/,.*$/, '')).split(/\s+/).filter(Boolean).at(-1);
  return name ? `Dr. ${name}` : '';
}

// Her orders the Plan has no row for (stage K1): every order for the patient that is not
// standing (placed under the practice's protocol at joining), not cancelled, not the recheck
// the Plan already prints, and not claimed by a step of a row on the page (a problem, a
// possible problem, a screen) or by an open question's alternative. Each sits under the
// problem whose diagnosis it carries when that is a problem on the page, otherwise it is not
// tied to one; a diagnosis that is no problem on the page is offered once, on the first row
// that carries it, to add to the Assessment. Plain: hers from the start.
function addedOrders(record, { rows, screening, questions, groups, byRow, recheck }) {
  // Standalone questions show orders as evidence. The Plan still lists those signed orders.
  const claims = [...rows, ...screening].flatMap((row) => row.steps ?? [])
    .concat((questions ?? []).filter((question) => !question.chooseEvidence).flatMap((question) => question.alternatives ?? []))
    .filter((item) => typeof item.placed === 'function');
  const problems = groups.flatMap((group, groupIndex) => group.problems.map((problem, index) => ({ rowId: problem.rowId, name: problem.name.text, groupId: group.id, place: groupIndex * 1000 + index, code: byRow.get(problem.rowId)?.diagnosis ?? null })));
  const offered = new Set();
  return array(record?.orders)
    .filter((order) => order?.order_id && !order.standing && !order.cancelled && order.order_id !== recheck?.state?.orderId && !claims.some((step) => step.placed(order)))
    .map((order) => {
      const code = text(order.diagnosis?.code);
      return { order, code, problem: code ? problems.find((item) => sameDiagnosis(item.code, code)) ?? null : null };
    })
    .sort((a, b) => (a.problem?.place ?? Infinity) - (b.problem?.place ?? Infinity) || String(a.order.ordered_at ?? '').localeCompare(String(b.order.ordered_at ?? '')))
    .map(({ order, code, problem }) => {
      const offer = Boolean(code) && !problem && !offered.has(code);
      if (offer) offered.add(code);
      return {
        key: `order:${order.order_id}`,
        orderId: order.order_id,
        kind: order.kind,
        what: order.what || order.kind,
        due: orderDue(order),
        diagnosis: code ? { code, label: text(order.diagnosis?.label) } : null,
        problem: problem ? { rowId: problem.rowId, name: problem.name, groupId: problem.groupId } : null,
        offer,
        addedBy: doctorOf(order.ordered_by),
        status: orderStatus(order),
        origin: 'physician',
        state: 'confirmed',
        by: text(order.ordered_by) || null,
        at: order.ordered_at ?? null
      };
    });
}

// The Plan's head, counting both prongs, the same on the page and for Kara: "Ideal 4 · In
// practice: 3 now, 1 later · 4 options". A changed action is done now, as its substitute, and
// is also counted as changed; an order she added is done now and also counted as added ("· 2
// added", stage K1). A count of none is not said.
export function planHeadline(counts) {
  const options = counts.optionRows ?? counts.option;
  const now = (counts.now ?? 0) + (counts.changed ?? 0) + (counts.added ?? 0);
  const practice = counts.groups ? counts.groups.filter(g => g.phase !== 'option').map(g => `${g.count} ${g.label.charAt(0).toLowerCase()}${g.label.slice(1)}`) : [[now, 'now'], [counts.later, 'later'], [counts.not_doing, 'not doing']].filter(([n]) => n).map(([n, words]) => `${n} ${words}`);
  return [
    counts.ideal ? `Ideal ${counts.ideal}${counts.visitQuestions ? ` + ${counts.visitQuestions} visit question${counts.visitQuestions === 1 ? '' : 's'}` : ''}` : '',
    practice.length ? `In practice: ${practice.join(', ')}` : '',
    counts.changed ? `${counts.changed} changed` : '',
    counts.added ? `${counts.added} added` : '',
    options ? `${options} ${options === 1 ? 'option' : 'options'}` : ''
  ].filter(Boolean).join(' · ');
}

// The page as Kara is given it (`record.plan`, wired by stage J2): every item with its origin
// and its state, so she can tell what the physician confirmed from what is proposed. The
// physician is not named to Kara: `by` is left out.
export function assessmentPlanAsData(view) {
  if (!view || view.waiting) return view ? { waiting: true } : null;
  const who = (item) => (item ? { origin: item.origin, state: item.state } : null);
  return {
    ...(view.inferred ? { draftedByAI: true } : {}),
    assessment: {
      confirmed: view.assessment.confirmation.confirmed,
      reopened: view.assessment.confirmation.changes,
      criticalRisks: assessmentRisks(view.assessment).map((risk) => ({
        id: risk.id, outcome: risk.outcome, proposed: risk.proposed,
        limitations: risk.limitations, modelInputs: risk.inputs,
        drivers: risk.drivers.map((problem) => ({ name: problem.name.text, ifConfirmed: problem.kind === 'possible' })),
        reads: risk.reads.map((read) => ({ id: read.id, model: read.model, horizon: read.horizon, value: read.applies ? read.value : null, applies: read.applies, reasons: read.reasons, omissions: read.omissions, cautions: read.cautions, source: read.source, ...who(read) })),
        references: risk.references.map((item) => ({ outcome: item.outcome, text: item.text, source: item.source, ...who(item) }))
      })),
      supportingEvidence: view.assessment.inventory ?? {},
      groups: view.assessment.groups.map((group) => ({
        link: group.link ? { words: group.link.words, detail: group.link.detail ?? '', findings: group.link.findings.map((item) => item.text), claim: group.link.claim, source: group.link.source, ifConfirmed: group.link.ifConfirmed, ...who(group.link) } : null,
        atStake: group.atStake ? { outcome: group.atStake.outcome, figure: group.atStake.figure ? { text: group.atStake.figure.text, source: group.atStake.figure.source, ...who(group.atStake.figure) } : null, reads: group.atStake.reads.map((read) => ({ outcome: read.outcome, model: read.model, horizon: read.horizon, value: read.applies ? read.value : null, applies: read.applies, reason: read.reason ?? '', omits: read.omits, ...who(read) })) } : null,
        problems: group.problems.map((problem) => ({ name: problem.name.text, nameAuthor: who(problem.name), goal: problem.goal?.text ?? '', goalAuthor: who(problem.goal), finding: problem.face?.text ?? '', toConfirm: problem.toConfirm, ifConfirmed: problem.ifConfirmed, status: problem.status?.label ?? 'Proposed', sentences: problem.sentences.map((sentence) => ({ text: sentence.text, claim: sentence.claim, ...who(sentence) })) }))
      })),
      flagged: view.assessment.accounting.items.map((item) => ({ result: `${item.label} ${item.result}`, flag: item.flag, accountedBy: item.accountedBy ? { kind: item.accountedBy.kind, problem: item.accountedBy.problem ?? '', reason: item.accountedBy.reason ?? item.accountedBy.via ?? '' } : null })),
      // Every symptom the patient reported: evidence of a problem by a rule, or not yet explained.
      reported: (view.assessment.symptoms?.items ?? []).map((item) => ({ symptom: item.label, duration: item.duration, pattern: item.pattern, source: item.source, accountedBy: item.accountedBy ? { problem: item.accountedBy.problem, as: item.accountedBy.as, source: item.accountedBy.citedSource ?? '' } : null, ...((item.notYetExplained ?? !item.accountedBy) ? { notYetExplained: true } : {}) })),
      ...(view.assessment.estimates ? { noProblems: true, estimates: view.assessment.estimates.items.map((read) => ({ outcome: read.outcome, model: read.model, horizon: read.horizon, value: read.value, grade: read.grade, gradedBy: read.gradedBy, caution: read.caution, ...who(read) })) } : {}),
      drafts: view.assessment.drafts.map(({ history: _history, ...item }) => item)
    },
    questions: view.questions.map((question) => ({ id: question.id, ask: question.ask, decides: question.decides.text, rule: question.rule, source: question.citedSource, ...(question.reports ? { reports: question.reports } : {}), best: { text: question.best.text, source: question.best.source, ...who(question.best) }, inPractice: { text: question.practice.text, reason: question.practice.reason ?? '', reasonWords: question.practice.reasonWords ?? '', way: question.practice.way, ...who(question.practice) }, ...who(question) })),
    // Each answer with who gave it (hers, in her words, or the record's) and when (stage K1).
    answered: view.answered.map((question) => ({ ask: question.ask, answer: question.answer?.words ?? '', origin: question.answer ? 'physician' : 'record', at: question.answer?.at ?? null })),
    questionDrafts: (view.drafts?.questions ?? []).map(({ history: _history, ...item }) => item),
    plan: {
      confirmed: view.plan.confirmation.confirmed,
      headline: view.plan.headline,
      preferences: view.plan.preferences ?? [],
      actions: view.plan.actions.map((action) => ({ key: action.key, questionId: action.questionId ?? null, ideal: action.ideal.text, problem: action.ideal.problem, strength: action.ideal.strength, grade: action.ideal.grade ?? '', source: action.ideal.source, ...(action.ideal.specific ? { fromTheRecord: action.ideal.specific.text } : {}), ...(action.ideal.then ? { then: action.ideal.then } : {}), idealAuthor: who(action.ideal), inPractice: practiceWords(action.practice), timing: action.practice.choice, waitsOn: action.practice.waitsOn ?? '', rationale: action.practice.rationale ?? '', execution: (action.practice.executionState ?? action.stepState)?.label ?? (action.practice.executionState ?? action.stepState)?.kind ?? null, practiceAuthor: who(action.practice), alternatives: action.alternatives.map((choice) => ({ text: choice.text, basis: choice.basis, ...who(choice) })) })),
      // The orders she added herself (stage K1), each under its problem or none, and hers.
      added: (view.plan.added ?? []).map((row) => ({ order: row.what, kind: row.kind, ...(row.due ? { due: row.due } : {}), diagnosis: row.diagnosis ? `${row.diagnosis.code} ${row.diagnosis.label}`.trim() : '', problem: row.problem?.name ?? null, status: row.status.label, ...who(row) })),
      ...(view.plan.recheck ? { nextRecheck: `${view.plan.recheck.what}, ${view.plan.recheck.due}` } : {}),
      screening: view.plan.screening.map((row) => ({ name: row.name, ...who(row) })),
      ...(view.plan.considered?.length ? { consideredNotOffered: view.plan.considered.map((item) => ({ name: item.text, ...who(item) })) } : {}),
      drafts: view.plan.drafts.map(({ history: _history, ...item }) => item)
    }
  };
}
