// Assessment & Plan inferred by a language model (Jason, 2026-11-25: "update our logic around
// assessment and plan to be inference based as opposed to rules based so that it can cover a
// much wider range of patient scenarios").
//
// A model reads the member's whole record (planInput.js) and writes the page once. Its reply is
// kept with the app's files (fixtures/assessment_plans.json; tools/assessment_plan_on_file.mjs
// keeps a reply only when it passes the tool's checks), so the app never asks a model for it.
// Here the reply becomes what the rules would have made: the rows proposedRows returns and the
// reading assessmentPlanRules returns (problemRules.js), so the page, her decisions on it, the
// orders its steps open, the visit's loop and what Kara is told run as they do for the rules.
// With no plan on file for a member, the rules propose the page exactly as before.
//
// Two lines hold throughout. Every value the page prints comes from the record's facts (the
// chart's own tables, planInput.js), never from the model's words: the model names a fact by its
// id and the page prints the fact. And everything the model wrote carries origin `ai` (Jason,
// Nov 21: "clearly indicate what has been written by and drafted by AI"), so it is hers only
// once she accepts or edits it, never by a band's Confirm (planRecord.js, authored).
import { RISK_READS, drafted, riskRead } from './problemRules.js?v=amd-2';
import { stepState } from './geneticFindings.js?v=amd-2';
import { MEDICATIONS, MORE_MEDICATIONS } from './prescribing.js?v=amd-1';
import { ORDER_CATALOG, orderFulfilment } from './ordering.js?v=amd-1';
import { shortDay } from './dates.js?v=dates-1';

const PLANS_URL = new URL('../fixtures/assessment_plans.json', import.meta.url);

// The plans on file, by member, as the file holds them; null where there is no file.
export async function loadAssessmentPlans({ fetchImpl = globalThis.fetch?.bind(globalThis) } = {}) {
  if (!fetchImpl) return null;
  try {
    const response = await fetchImpl(PLANS_URL, { cache: 'no-cache' });
    if (!response?.ok) return null;
    const file = await response.json();
    return file && typeof file === 'object' && !Array.isArray(file) ? file : null;
  } catch {
    return null;
  }
}

const array = (value) => (Array.isArray(value) ? value : []);
const text = (value) => (typeof value === 'string' ? value.trim() : '');

// A member's plan on file, or null where none is kept or it is not in the form the tool keeps.
export function planOnFile(file, patientId) {
  const entry = patientId ? file?.[patientId] : null;
  const plan = entry?.plan;
  if (!plan || typeof plan !== 'object') return null;
  const lists = ['critical_risks', 'groups', 'accounting', 'needed_to_decide', 'plan', 'screening_due', 'considered_not_offered'];
  return lists.every((key) => Array.isArray(plan[key])) ? entry : null;
}

const slug = (value) => text(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const same = (a, b) => text(a).toLowerCase() === text(b).toLowerCase();
const lowerFirst = (value) => String(value ?? '').replace(/^\p{Lu}(?=\p{Ll})/u, (letter) => letter.toLowerCase());
const sentence = (value) => (/[.!?]$/.test(value) ? value : `${value}.`);
const isoDay = (value) => (/^\d{4}-\d{2}-\d{2}/.test(text(value)) ? text(value).slice(0, 10) : '');
const ai = (extra = {}) => drafted('ai', extra);
export const rowIdOf = (name) => `ai:${slug(name)}`;

// ---- What the page prints of a fact ----------------------------------------------------------

// Where a fact opens in Patient Data: a result at its row, a genetic finding at its card, the
// intake in History, a medicine or supplement in Medications & Allergies (main.js, findingPlace).
function placeOf(id, fact) {
  if (/^(lab|reading|wearable|gene|intake):/.test(id) && fact.kind !== 'person') return { key: id };
  if (fact.kind === 'person') return { view: 'person' };
  if (fact.kind === 'family') return { key: 'intake:family' };
  if (['medicine', 'supplement'].includes(fact.kind)) return { view: 'medications-allergies' };
  return {};
}

// A fact as a finding under its problem: what it is and its value as the chart prints them, its
// flag, reference, window and source, and its day. The model's words never stand in for one. A
// day inside a value is said as the chart says days; a month (when a supplement was started)
// is said as one, never as a day.
const MONTH = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
function findingOf(id, fact, now) {
  if (!fact || ['risk', 'recording', 'symptom'].includes(fact.kind)) return null;
  const measured = ['reading', 'lab'].includes(fact.kind);
  const days = (words) => String(words ?? '').replace(/\b\d{4}-\d{2}-\d{2}\b/g, (iso) => shortDay(`${iso}T12:00:00`, { now }));
  const month = /^(\d{4})-(\d{2})$/.exec(text(fact.date));
  const since = month ? `, since ${MONTH.format(new Date(Number(month[1]), Number(month[2]) - 1, 15))}` : '';
  const result = days(measured ? [fact.value, fact.qualifier].filter(Boolean).join(', ') : `${fact.value}${since}`);
  // What the member said at joining is named, and opens Goals & Background where it is quoted.
  const words = fact.kind === 'person' ? `${fact.label} at joining`
    : fact.kind === 'genetic' ? `${fact.label}, ${lowerFirst(fact.value)}`
    : measured || ['supplement', 'medicine'].includes(fact.kind) ? `${fact.label} ${result}`
      : `${fact.label}: ${result}`;
  return {
    text: words, at: isoDay(fact.date), label: fact.label, result, flag: fact.flag ?? '',
    reference: fact.reference ?? '', source: [fact.basis, fact.source].filter(Boolean).join(' · '),
    measured, ...placeOf(id, fact)
  };
}

// ---- The orders a step opens -----------------------------------------------------------------

// A medicine the model names, as the prescription form lists it: a common choice, or one from
// the wider list by its name or another of its names; a name with another in brackets
// ("Cholecalciferol (vitamin D3)") by either.
function medicationNamed(name) {
  const full = text(name).toLowerCase();
  const names = [...new Set([full, full.replace(/\s*\(.*\)\s*$/, ''), /\(([^)]+)\)/.exec(full)?.[1] ?? ''].map(text).filter(Boolean))];
  for (const wanted of names) {
    const found = MEDICATIONS.find((item) => item.name === wanted || item.id === slug(wanted))
      ?? MORE_MEDICATIONS.find((item) => item.name.toLowerCase() === wanted || (item.also ?? []).some((also) => String(also).toLowerCase() === wanted));
    if (found) return found;
  }
  return null;
}

// The catalog's own order for a named item ("Coronary artery calcium score (CT)"), or null.
function catalogOrder(name) {
  for (const entry of ORDER_CATALOG) {
    const item = entry.items.find((candidate) => same(candidate.what, name));
    if (item) return { kind: entry.kind, item: item.what };
  }
  return null;
}

// A step's order as the new-order form starts it (problemRules.js, orderFor): a prescription with
// the medicine and strength the model names as its first choice, with its directions beside it;
// any other order with its catalog item and, where the form has one, its message in the model's
// words for this member. And the test of whether an order on record is this step's.
function stepOrderOf(order, inPractice) {
  if (!order?.kind) return { order: null, placed: null };
  if (order.kind === 'Prescription') {
    const medication = medicationNamed(order.item);
    const strength = medication?.strengths?.includes(text(order.strength)) ? text(order.strength) : null;
    const suggested = medication ? [{ id: medication.id, ...(strength ? { strength } : {}), note: text(order.directions) }] : [];
    const names = [text(order.item).toLowerCase(), medication?.name].filter(Boolean);
    return {
      order: { kind: 'Prescription', item: text(order.item), suggested },
      placed: (placed) => placed?.kind === 'Prescription' && names.some((name) => String(placed.medication ?? placed.what ?? '').toLowerCase().includes(name))
    };
  }
  const item = text(order.item);
  return {
    order: { kind: order.kind, item, message: inPractice },
    placed: (placed) => placed?.kind === order.kind && String(placed.what ?? '').toLowerCase().includes(item.toLowerCase())
  };
}

// A guideline's strength as the page reads it, its first word, and what the model says after it
// ("recommended, Class I"; "suggested; her risk enhancers justify it").
function strengthOf(words) {
  const [, first = 'option', rest = ''] = /^(recommended|suggested|option)\b[\s,;:]*(.*)$/i.exec(text(words)) ?? [];
  return { strength: first.toLowerCase(), grade: rest.trim() };
}

// ---- The rows: what proposedRows returns -----------------------------------------------------

// A plan step on its problem's row: named as the model names it, how it is done for this member,
// its source and strength, when, what it waits on and what follows from it, its alternatives
// (each with the catalog's order where the catalog holds it) and the order it opens.
function stepOf(step, index, rowId, ctx) {
  const id = slug(step.step) || `step-${index + 1}`;
  const inPractice = text(step.in_practice);
  const { order, placed } = stepOrderOf(step.order, inPractice);
  const keyed = {
    id, key: `${rowId}:${id}`, place: index, text: text(step.step), detail: inPractice, kind: text(step.kind),
    source: text(step.source), ...strengthOf(step.strength), when: text(step.when), waitsOn: text(step.waits_on),
    then: text(step.then), alternatives: array(step.alternatives).map(text).filter(Boolean), order, placed
  };
  return { ...keyed, state: stepState(keyed, ctx) };
}

// The rows the model proposes: one for each problem, in its groups' order, with the facts it
// rests on as its findings and its steps from the plan; then the screens it names as due.
export function inferredRows(entry, facts, ctx) {
  const plan = entry.plan;
  const written = isoDay(entry.written_at);
  const problems = plan.groups.flatMap((group) => array(group.problems));
  const rows = problems.map((problem) => {
    const id = rowIdOf(problem.name);
    const findings = array(problem.facts).map((factId) => findingOf(factId, facts[factId], ctx.now)).filter(Boolean);
    // Measured results first, as a chart reads them, each kept in the model's order.
    findings.sort((a, b) => Number(b.measured) - Number(a.measured));
    const toConfirm = same(problem.status, 'to confirm') && text(problem.confirm_by) ? { by: text(problem.confirm_by), what: '' } : null;
    const steps = plan.plan.map((step, index) => ({ step, index })).filter(({ step }) => rowIdOf(step.problem) === id)
      .map(({ step, index }) => stepOf(step, index, id, ctx));
    return {
      id, rule: null, origin: 'ai', kind: 'problem', tier: 'obligation', domain: '', source: '', sub: '',
      name: text(problem.name), goal: text(problem.goal), diagnosis: null,
      findings: findings.map(({ measured: _measured, ...finding }) => finding), face: null, faceKey: null,
      sentences: [text(problem.assessment), toConfirm ? `To confirm: ${lowerFirst(toConfirm.by)}` : ''].filter(Boolean).map(sentence),
      steps, measure: null, basis: written ? { kind: 'record', at: written } : null,
      cites: array(problem.facts).map((factId) => ({ id: factId, value: facts[factId]?.value ?? null })), values: {},
      toConfirm
    };
  });
  const screens = plan.screening_due.filter((item) => text(item?.name)).map((item) => ({
    id: `screen:ai-${slug(item.name)}`, rule: null, origin: 'ai', kind: 'screening', tier: 'option', domain: '',
    name: text(item.name), sub: '', findings: [], onRecord: null, interval: text(item.why), diagnosis: null,
    sentences: [], steps: [], measure: null, basis: null, cites: [], values: {}
  }));
  return [...rows, ...screens];
}

// ---- The reading: what assessmentPlanRules returns ------------------------------------------

// A model's read of a risk engine result, as the Critical risks band prints it: the engine's
// value as Risk Modeling prints it (the fact), the model and horizon it is from, and the
// model's word on whether it applies to this member, as the read's limit where it does not and
// its caution where it does with a reservation.
function readOf(read, outcome, place, facts, ctx) {
  const fact = facts[read.risk_id];
  if (fact?.kind !== 'risk') return null;
  const id = fact.key;
  const found = ctx.risk?.(id) ?? null;
  const [model, horizonWords] = fact.label.includes(', ') ? [fact.label.slice(0, fact.label.lastIndexOf(', ')), fact.label.slice(fact.label.lastIndexOf(', ') + 2)] : [fact.label, ''];
  const years = /(\d+)[- ]years?\b/i.exec(horizonWords)?.[1];
  const base = (RISK_READS[id] ? riskRead(ctx, id) : null) ?? {
    id, model, horizon: years ? `${years} years` : null, domain: fact.domain ?? '', tier: null,
    executionInputs: found?.inputs ?? [], inputTherapy: '', omits: '', link: { tab: 'modeling', domain: fact.domain ?? '' }
  };
  const number = Number.parseFloat(String(fact.value));
  const words = text(read.why_not);
  const applies = read.applies === true;
  return {
    ...base, outcome, place, value: fact.value, number: Number.isFinite(number) ? number : null,
    applies, reason: applies ? '' : words, caution: applies ? words : '', estimateLimit: '', reasonSource: '', inputTherapy: '',
    ...ai({ model: base.model, horizon: base.horizon })
  };
}

// A step answers an open question once it is done, or once the order placed for it has come back.
function answeredByRecord(step, ctx) {
  if (!step) return false;
  if (step.done) return true;
  if (!step.placed) return false;
  return (ctx.orders ?? []).some((order) => order && !order.cancelled && !order.standing && step.placed(order) && !orderFulfilment(order).open);
}

// How a step is done for this member, as its practice line says it: what it waits on, then the
// model's words.
const practiceLine = (step) => [step.waitsOn ? `Waits on ${lowerFirst(step.waitsOn)}` : '', step.detail].filter(Boolean).map(sentence).join(' ');

// The reading of the page from the plan on file and her decisions so far (`rows` are the Plan's
// rows with her decisions, planBoxes): its groups, the critical risks and the problems that
// drive them, the questions, the actions, the flagged results and reported symptoms accounted
// for, and what was considered and not offered. `ctx` is the page's (planRecord.js,
// assessmentPlan), with the reported symptoms as she has reviewed them.
export function inferredReading(entry, facts, rows, ctx) {
  const plan = entry.plan;
  const waiting = !ctx?.hasResults;
  const empty = { items: [], allAccounted: true, line: '' };
  if (waiting) return { waiting: true, inferred: true, groups: [], questions: [], actions: [], accounting: empty, symptoms: empty, estimates: null, recheck: null, considered: [] };
  const open = (rows ?? []).filter((row) => ['problem', 'possible'].includes(row.kind));
  const byId = new Map(open.map((row) => [row.id, row]));

  // Problems, grouped by what links them; a problem she added stands alone.
  const placed = new Set();
  const groups = plan.groups.map((group, index) => {
    const members = array(group.problems).map((problem) => byId.get(rowIdOf(problem.name))).filter(Boolean);
    members.forEach((row) => placed.add(row.id));
    const id = `group:ai-${index + 1}`;
    return members.length ? {
      id, kind: 'linked', tier: 'obligation', rows: members,
      link: { id, words: text(group.link), detail: text(group.claim), claim: 'inference', source: '', findings: [], evidence: [], drivers: [], ifConfirmed: [], ...ai() },
      atStake: null
    } : null;
  }).filter(Boolean);
  for (const row of open) if (!placed.has(row.id)) groups.push({ id: `group:${row.id}`, kind: 'alone', tier: 'obligation', rows: [row], link: null, atStake: null });
  const groupOf = new Map(groups.flatMap((group) => group.rows.map((row) => [row.id, group.id])));
  const problemLink = (name, extra = {}) => {
    const row = byId.get(rowIdOf(name));
    return row ? { kind: 'problem', rowId: row.id, problem: row.name, groupId: groupOf.get(row.id) ?? null, claim: 'inference', ...extra, ...ai() } : null;
  };

  // Open questions: what, once known, would change what is done. Each is answered by a step of
  // the plan, which the Plan lists as the question's own (planRecord.js, questionId).
  const steps = open.flatMap((row) => (row.steps ?? []).map((step) => ({ row, step })));
  const outcomes = new Map(plan.critical_risks.map((risk) => [text(risk.outcome).toLowerCase(), risk]));
  const questions = plan.needed_to_decide.map((question, index) => {
    const found = steps.find(({ step }) => same(step.text, question.best)) ?? null;
    const step = found?.step ?? null;
    const serves = byId.get(rowIdOf(question.serves)) ?? byId.get(rowIdOf(array(outcomes.get(text(question.serves).toLowerCase())?.driven_by)[0]));
    const best = { text: text(question.best), order: step?.order ?? null, stepKey: step?.key ?? null, atVisit: Boolean(step && !step.order && step.when === 'this visit'), source: step?.source ?? '', ...ai({ citedSource: step?.source ?? '' }) };
    const alternatives = (step?.alternatives ?? []).map((name, at) => {
      const order = catalogOrder(name);
      const choice = { id: `${step.id}-alt-${at + 1}`, text: name, basis: 'source', source: '', order, ...ai() };
      return order ? { ...choice, orderState: stepState({ order, placed: stepOrderOf(order, '').placed }, ctx) } : choice;
    });
    return {
      id: `q:ai:${slug(question.ask) || index + 1}`, type: 'question', ask: text(question.ask),
      decisionChanging: { ask: text(question.ask), impact: text(question.decides) }, detail: '',
      decides: { text: text(question.decides), claim: 'inference', ...ai() }, best, alternatives, catalogInstead: null,
      decidesKeys: [], waits: [], rowId: serves?.id ?? found?.row.id ?? null, rule: null, tier: 'obligation', order: index,
      proposal: { way: 'best', text: best.text, order: best.order, stepKey: best.stepKey, same: true, ...ai({ citedSource: best.source }) },
      stepState: step?.state ?? null, answeredByRecord: answeredByRecord(step, ctx), ...ai()
    };
  });

  // The plan: every step not yet done, in the model's order, on its problem. A step that answers
  // an open question is that question's in the Plan; one the model sends for after this visit
  // starts there (planSequence.js, afterVisit); an option stays one until she chooses it.
  const actions = steps.filter(({ step }) => !step.done).sort((a, b) => a.step.place - b.step.place).map(({ row, step }) => {
    const answers = questions.find((question) => question.best.stepKey === step.key) ?? null;
    // How it is done is the step's practice line; its ideal does not say it again.
    const ideal = { text: answers ? answers.best.text : step.text, detail: '', problem: row.name, rowId: row.id, groupId: groupOf.get(row.id) ?? null, strength: step.strength, grade: step.grade, source: step.source, ...(step.then ? { then: step.then } : {}), ...ai({ citedSource: step.source }) };
    const alternatives = step.alternatives.map((name, at) => ({ id: `${step.id}-alt-${at + 1}`, text: name, basis: 'source', source: '', order: catalogOrder(name), ...ai() }));
    const option = step.strength === 'option';
    const proposal = option
      ? { choice: 'option', timing: 'later', waitsOn: step.waitsOn || 'A decision with the patient at the visit', ...ai({ citedSource: step.source }) }
      : { choice: 'now', waitsOn: '', ...ai({ citedSource: step.source }) };
    return {
      type: 'action', key: step.key, rowId: row.id, rule: null, ideal, alternatives, personal: false,
      recordReason: practiceLine(step), inPractice: practiceLine(step), afterVisit: step.when === 'after this visit', place: step.place,
      order: step.order, stepState: step.state, tier: 'obligation', ...(answers ? { questionId: answers.id } : {}),
      visitPrerequisite: '', proposal, waitsOnIfLater: step.waitsOn, needsQuestions: []
    };
  });

  // Every flagged result in the record's facts (the chart's tables), with the problem the model
  // says accounts for it, or none, with the model's reason, for her to review.
  const accounted = new Map(plan.accounting.map((item) => [item.fact, item]));
  const items = Object.entries(facts).filter(([, fact]) => ['reading', 'lab'].includes(fact.kind) && fact.flag).map(([id, fact]) => {
    const said = accounted.get(id);
    return {
      key: fact.key, kind: fact.kind === 'lab' ? 'lab' : 'reading', label: fact.label, result: [fact.value, fact.qualifier].filter(Boolean).join(', '),
      at: fact.date ?? '', flag: fact.flag, source: fact.source ?? '', reference: fact.reference ?? '',
      reason: said && !said.under ? text(said.reason) : '', accountedBy: said?.under ? problemLink(said.under) : null
    };
  });
  const allAccounted = items.every((item) => item.accountedBy);
  const accounting = { items, allAccounted, line: allAccounted && items.length ? 'Every flagged result is accounted for above.' : '' };

  // Every symptom she has kept, with the problem the model says it supports, or its reason.
  const reported = (ctx.symptoms ?? []).filter((symptom) => symptom?.label).map((symptom) => {
    const said = accounted.get(`symptom:${slug(symptom.originalLabel ?? symptom.label)}`);
    const accountedBy = said?.under ? problemLink(said.under, { as: 'Supporting symptom' }) : null;
    return { ...symptom, label: String(symptom.label), duration: text(symptom.duration), pattern: symptom.pattern ?? '', source: symptom.source ?? '', reason: said && !said.under ? text(said.reason) : '', accountedBy };
  });
  const symptomsAccounted = reported.every((item) => item.accountedBy);
  const symptoms = { items: reported, allAccounted: symptomsAccounted, line: symptomsAccounted && reported.length ? 'Every reported symptom is accounted for above.' : '' };

  // The critical risks, each with the problems the model says drive it, from the page's own
  // problems so her edits and removals hold (planRecord.js, assessmentPlan's riskSources).
  const riskSources = (shown) => {
    const problems = shown.flatMap((group) => group.problems);
    return plan.critical_risks.map((risk, index) => ({
      id: `risk:ai-${index + 1}`, kind: 'alone', tier: 'obligation',
      problems: array(risk.driven_by).map((name) => problems.find((problem) => problem.rowId === rowIdOf(name))).filter(Boolean),
      // An outcome with no estimate on record stays, said to have none (assessmentRiskRules.js).
      atStake: { outcome: text(risk.outcome), place: index, reads: array(risk.reads).map((read) => readOf(read, text(risk.outcome), index, facts, ctx)).filter(Boolean), ...ai() }
    }));
  };

  const considered = plan.considered_not_offered.map(text).filter(Boolean).map((name) => ({ text: name, ...ai() }));
  return { waiting: false, inferred: true, written: { model: entry.model ?? null, effort: entry.effort ?? null, at: entry.written_at ?? null }, groups, questions, actions, accounting, symptoms, estimates: null, recheck: null, riskSources, considered };
}

// A plan on file as the page's seam takes it: the rows in place of proposedRows, and the reading
// in place of assessmentPlanRules (planRecord.js, assessmentPlan; dashboardApp.js, planLists).
export function inferredPlan(entry, facts, ctx) {
  return {
    entry,
    rows: inferredRows(entry, facts, ctx),
    rules: (rows, pageCtx) => inferredReading(entry, facts, rows, pageCtx)
  };
}
