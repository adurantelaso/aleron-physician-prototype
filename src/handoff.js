// What the care team finishes after a visit (Dec 7). A physician of the practice, asked what must be done after
// every visit and what they hand off: messages to the MA and RN for pre-auth, faxing studies to
// facilities, the dietary referral, setting up evaluations such as CPET, and collecting records
// from other offices, once the patient has signed the release; the MA and the receptionist
// coordinate what follows, and the RN reconciles medications when they changed. What gets
// dropped today: details of orders not passed on, records requested without a signed release.
//
// So the wrap-up drafts the hand-off from what the visit left: each task says what to do and
// for whom, and goes to one role. She unticks what is not needed, adds what the visit's orders
// do not show, and sends them; the sent tasks are kept with the encounter, each with its role.
// Nothing here reaches the team's own queue: in production the sent tasks are written to it.

export const HANDOFF_ROLES = Object.freeze(['MA', 'RN', 'Receptionist']);

const array = (value) => (Array.isArray(value) ? value : []);
const text = (value) => (typeof value === 'string' ? value.trim() : '');
const listed = (items) => (items.length < 3 ? items.join(' and ') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);

// The orders the visit placed, not cancelled, in the order she placed them: in the visit, or in its note.
function visitOrders(record, encounter) {
  const notes = new Set(array(record?.notes).filter((note) => note.encounter_id === encounter.encounter_id).map((note) => note.note_id));
  return array(record?.orders).filter((order) => !order.cancelled
    && (order.encounter_id === encounter.encounter_id || (order.note_id && notes.has(order.note_id))))
    .sort((a, b) => String(a.ordered_at ?? '').localeCompare(String(b.ordered_at ?? '')));
}

// The medicines and supplements that changed at the visit: prescribed, recorded or stopped.
function medicineChanges(record, orders, encounter) {
  const prescribed = orders.filter((order) => order.kind === 'Prescription').map((order) => text(order.what)).filter(Boolean);
  const recorded = array(record?.patient_history)
    .filter((item) => item.encounter_id === encounter.encounter_id && ['medicines', 'supplements'].includes(item.kind) && !item.none && text(item.what))
    .map((item) => (item.stopped ? `${text(item.what)} stopped` : text(item.what)));
  return [...new Set([...prescribed, ...recorded])];
}

// The tasks the visit suggests, in the order the team would take them up. Each is
// { key, text, role }; the key stays the same while the order it comes from stands.
export function handoffSuggestions(record, encounter, patientName = '') {
  if (!encounter) return [];
  const first = text(patientName).split(/\s+/)[0] || 'the patient';
  const orders = visitOrders(record, encounter);
  const tasks = [];
  for (const order of orders) {
    const what = text(order.what);
    const to = text(order.sent_to);
    if (order.kind === 'Imaging' || order.kind === 'Diagnostic test') {
      tasks.push({ key: `order:${order.order_id}`, role: 'MA', text: `Check pre-auth for the ${what}, then fax the order${to ? ` to ${to}` : ''}` });
    } else if (order.kind === 'Genetic test') {
      tasks.push({ key: `order:${order.order_id}`, role: 'MA', text: `Check coverage for the ${what}${to ? ` with ${to}` : ''}` });
    } else if (order.kind === 'Referral') {
      const dietary = /dietitian|nutrition/i.test(what);
      tasks.push({ key: `order:${order.order_id}`, role: 'MA', text: dietary ? 'Send the dietary referral with the visit note' : `Send the ${what} referral with the visit note` });
    } else if (order.kind === 'Records request') {
      tasks.push({ key: `order:${order.order_id}`, role: 'MA', text: `Get ${first}'s signed release of information, then request the ${what.toLowerCase()}${to ? ` from ${to}` : ''}` });
    }
  }
  const changed = medicineChanges(record, orders, encounter);
  if (changed.length) tasks.push({ key: 'medicines', role: 'RN', text: `Reconcile ${first}'s medications after this visit: ${changed.join(', ')}` });
  // What the patient books with the practice's help: the follow-up and the studies to schedule.
  const booked = orders.filter((order) => ['Follow-up visit', 'Imaging', 'Diagnostic test'].includes(order.kind) && !/home sleep/i.test(order.what ?? ''));
  if (booked.length) {
    const names = booked.map((order) => (order.kind === 'Follow-up visit' ? `the follow-up${order.when ? ` in ${whenWords(order.when)}` : ''}` : `the ${text(order.what)}`));
    tasks.push({ key: 'booking', role: 'Receptionist', text: `Help ${first} book ${listed(names)}` });
  }
  return tasks;
}

// How the order form says when ("2w", "3m") in words.
function whenWords(when) {
  const match = /^(\d+)\s*([dwmy])$/i.exec(text(when));
  if (!match) return text(when);
  const unit = { d: 'day', w: 'week', m: 'month', y: 'year' }[match[2].toLowerCase()];
  return `${match[1]} ${unit}${match[1] === '1' ? '' : 's'}`;
}

// The hand-off sent for a visit, or null: { sent_at, sent_by, tasks: [{ task_id, text, role }] }.
export function handoffOf(encounter) {
  const kept = encounter?.handoff;
  return kept?.sent_at ? { ...kept, tasks: array(kept.tasks) } : null;
}

// The tasks she is about to send: the suggestions she kept and the ones she added.
export function handoffTasks(suggested, draft) {
  const off = new Set(array(draft?.off));
  return [...suggested, ...array(draft?.added)].filter((task) => !off.has(task.key));
}

// How a sent hand-off reads in a line: "4 tasks sent: MA 2, RN 1, Receptionist 1".
export function handoffLine(handoff) {
  const tasks = array(handoff?.tasks);
  if (!tasks.length) return 'Nothing to hand off';
  const counts = HANDOFF_ROLES.map((role) => [role, tasks.filter((task) => task.role === role).length]).filter(([, count]) => count);
  return `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'} sent: ${counts.map(([role, count]) => `${role} ${count}`).join(', ')}`;
}

// A task she adds: what to do, in a line, and whose it is.
export function handoffTask(words, role, now = Date.now()) {
  const said = text(words);
  if (!said) throw new Error('Say what needs doing, in a line.');
  if (!HANDOFF_ROLES.includes(role)) throw new Error('Choose who does it.');
  return { key: `added:${Number(now).toString(36)}`, text: said, role };
}

// She sends the hand-off: kept with the encounter, once. An empty list says nothing was needed.
export function sendHandoff(input, encounterId, tasks, now = Date.now(), signer = null) {
  const record = JSON.parse(JSON.stringify(input));
  const encounter = array(record.encounters).find((item) => item.encounter_id === encounterId);
  if (!encounter) throw new Error('That visit is not on record.');
  if (encounter.handoff?.sent_at) throw new Error('This hand-off was already sent.');
  const at = new Date(now).toISOString();
  encounter.handoff = {
    sent_at: at,
    sent_by: text(signer) || null,
    tasks: array(tasks).map((task, index) => ({ task_id: `${encounterId}-task-${index + 1}`, text: text(task.text), role: task.role, from: task.key ?? null }))
  };
  return record;
}
