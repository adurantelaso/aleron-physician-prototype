// Visit scheduling is a proposal, not a new indication or a change of strength.
import { patientPractice, isBloodRow, eligibleAsk, routineVisitOrder, stepReference } from './patientPlanPractice.js?v=plan-1';
export { stepReference };
// Rowgroup titles are UI copy. Keep the underlying numbered prerequisite for snapshots,
// exports and consistency checks rather than parsing a shortened heading as a dependency.
// Group heads are in sentence case, as every head on the page is ("After this visit").
export function phaseHeading(key, label) {
  if (key.endsWith(':rule:hypertension-above-goal:find')) return 'When pharmacy list arrives';
  if (label === 'At the follow-up visit') return 'At follow-up visit';
  // Keep clinical names and authored waits intact inside a referenced step.
  const [prefix, ...rest] = label.split(' (');
  return [prefix.replace(/^[a-z]/, c => c.toUpperCase()), ...rest].join(' (');
}
export const phaseNames = { visit: 'At this visit', follow: 'After this visit', later: 'Later', not_doing: 'Not doing', option: 'Options' };
const phaseOrder = Object.keys(phaseNames);
const followUp = new Set(['gene:LDLR:family', 'gene:BRCA2:family', 'gene:BRCA2:breast-exam', 'gene:BRCA2:counseling', 'rule:hypertension-untreated:lifestyle', 'screen:aaa:ultrasound', 'rule:possible-subclinical-hypothyroidism:repeat']);
const clinicalLinks = {
  'rule:hypertension-untreated:recheck': ['rule:hypertension-untreated:lifestyle'],
  'rule:ldl-above-goal-on-statin:ezetimibe': ['rule:ldl-above-goal-on-statin:statin'],
  'rule:iron-deficiency-without-anemia:celiac': ['rule:iron-deficiency-without-anemia:history'],
  'screen:bone:dexa': ['rule:iron-deficiency-without-anemia:history'],
  'gene:BRCA2:prostate-mri': ['gene:BRCA2:urology'], 'gene:BRCA2:mammography': ['gene:BRCA2:breast-exam']
};
export const stepName = a => a.ideal.text.replace(/^\p{Ll}/u, c => c.toUpperCase());

export function scheduleProposal(a, { fullReferrals, fullPersonal, exertion, quitSupport }) {
  const { practice: p, key } = a;
  let phase = ({ now: 'visit', changed: 'visit', later: 'later', not_doing: 'not_doing', option: 'option' })[p.choice];
  if (p.ordered || p.executionState?.kind === 'order' || p.sharedQuestion?.answered) return { phase };
  if (p.state !== 'proposed') return { phase, refs: a.needsQuestions ?? [] };
  const waits = (a.needsQuestions ?? []).filter(id => id !== 'q:record:allergies');
  // A plan on file's step its author sends for straight after this visit starts there.
  const follow = p.choice === 'now' && (a.afterVisit === true || followUp.has(key) || fullReferrals || fullPersonal || (key === 'rule:prediabetes:lifestyle' && !/^Address food diary patterns:/.test(a.recordReason)) || (key.endsWith(':training') && (exertion || quitSupport)));
  if (follow || p.choice === 'later' && waits.length) phase = 'follow';
  if (key === 'gene:LDLR:lipid-response' && p.choice === 'later') phase = 'follow';
  const monitoring = key === 'rule:hypertension-above-goal:home-readings' && p.choice === 'now';
  if (monitoring) phase = 'follow';
  const condition = monitoring ? 'This visit' : a.afterVisit === true && follow ? '' : follow ? exertion && key.endsWith(':training') ? 'Review of reduced exercise tolerance' : 'The follow-up visit' : p.waitsOn;
  const personalStart = key === 'rule:prediabetes:lifestyle' && /^Address food diary patterns:/.test(a.recordReason) ? 'address the documented food diary patterns' : key.endsWith(':training') && /short walk/.test(a.recordReason) ? 'try a short walk' : key === 'rule:tobacco-use:counsel' ? 'work on stopping tobacco' : '';
  return { phase, condition, personalStart, refs: [...(a.needsQuestions ?? []), ...(a.follows ? [a.follows.key] : []), ...(clinicalLinks[key] ?? [])] };
}

// Lay out once, including physician-added orders and in-room safety checks. All
// references, the head and both table widths use the same final row numbers.
export function planRows(actions, added, groups, questions, sex) {
  const rows = actions.map(action => ({ action, key: action.key, name: stepName(action), phase: action.practice.phase, rowId: action.rowId, groupId: action.ideal.groupId }));
  const rank = id => groups.findIndex(g => g.id === id);
  for (const item of added) {
    const row = { added: item, key: item.key, name: item.what, phase: 'visit', rowId: item.problem?.rowId, groupId: item.problem?.groupId };
    const visit = rows.filter(r => r.phase === 'visit');
    let index = visit.length;
    if (item.problem) {
      const last = visit.findLast(r => r.rowId === row.rowId) || visit.findLast(r => r.groupId === row.groupId);
      const next = visit.find(r => rank(r.groupId) > rank(row.groupId));
      index = last ? rows.indexOf(last) + 1 : next ? rows.indexOf(next) : index;
    }
    rows.splice(index, 0, row);
  }
  const byKey = new Map(rows.flatMap(r => [[r.key,r], ...(r.action?.questionId ? [[r.action.questionId,r]] : [])]));
  // Counseling owns the prior-attempt/readiness discussion. Never insert another
  // numbered ask when that discussion has a row, or re-open a completed answer.
  const quitQuestion = 'q:rule:tobacco-use:history';
  const rx = byKey.get('rule:tobacco-use:varenicline'), counseling = byKey.get('rule:tobacco-use:counsel');
  if (rx?.action.practice.state === 'proposed' && !rx.action.practice.ordered && questions.some(q => q.id === quitQuestion && !q.answered)) {
    if (counseling && !['not_doing', 'option'].includes(counseling.phase)) byKey.set(quitQuestion,counseling);
    rx.action.practice.refs = [...new Set([...(rx.action.practice.refs ?? []), quitQuestion])];
  }
  for (const q of questions.filter(q => q.best.atVisit && !q.answered && !byKey.has(q.id))) {
    const index = rows.findIndex(r => r.action?.practice.refs?.includes(q.id));
    if (index < 0) continue;
    const row = { question: q, key: q.id, name: q.ask, phase: 'visit' };
    rows.splice(index,0,row); byKey.set(q.id,row);
  }
  // Deferring a prerequisite defers its unfinished dependent too. Keep the physician's
  // recorded choice intact; the schedule is the earliest phase the work can happen.
  for (let pass = 0; pass < rows.length; pass++) {
    let moved = false;
    for (const r of rows) for (const key of r.action?.practice.refs ?? []) {
      const other = byKey.get(key);
      if (!other || phaseOrder.indexOf(other.phase) > phaseOrder.indexOf('later') || phaseOrder.indexOf(other.phase) <= phaseOrder.indexOf(r.phase)) continue;
      r.phase = r.action.practice.phase = other.phase;
      moved = true;
    }
    if (!moved) break;
  }
  rows.sort((a,b) => phaseOrder.indexOf(a.phase) - phaseOrder.indexOf(b.phase));
  // Stable topological order within each phase (including when she adds an order).
  const sorted = [];
  for (const phase of phaseOrder) {
    const pending = rows.filter(r => r.phase === phase);
    while (pending.length) {
      const i = pending.findIndex(r => !(r.action?.practice.refs ?? []).some(k => pending.includes(byKey.get(k))));
      if (i < 0) throw new Error('Cyclic plan prerequisites');
      sorted.push(pending.splice(i,1)[0]);
    }
  }
  const refsOf = row => [...new Set((row.action?.practice.refs ?? []).map(k => byKey.get(k)).filter(r => r && !['option','not_doing'].includes(r.phase)))];
  // Classify the actual numbered visit, including its in-room safety checks.
  // Walk prerequisites backwards: an urgent step brings its prerequisites to
  // the front, and no order needed by a visit step can be moved out of the room.
  const visit = sorted.filter(r => r.phase === 'visit');
  const urgent = new Set(visit.filter(r => r.action?.practice.cannotWait));
  for (const r of [...visit].reverse()) if (urgent.has(r)) for (const dep of refsOf(r)) urgent.add(dep);
  visit.sort((a,b) => Number(urgent.has(b))-Number(urgent.has(a)));
  const asksAtVisit = new Set(visit.filter(r => eligibleAsk(r, questions)).slice(0, 3));
  const tier = new Map(visit.map(r => [r, urgent.has(r) ? 0 : routineVisitOrder(r, asksAtVisit.has(r)) ? 2 : 1]));
  for (const r of [...visit].reverse()) for (const dep of refsOf(r)) {
    if (dep.phase !== 'visit') continue;
    tier.set(dep, Math.min(tier.get(dep),tier.get(r)));
  }
  for (const r of visit) if (visit.length > 6 && tier.get(r) === 2) {
    // Move the proposed execution, not the catalog choice, permission or button.
    r.afterVisitOrder = true;
    r.phase = r.action.practice.phase = 'follow';
  }
  // Coupled genetic counseling reserves a referral slot upstream, not an urgent
  // start. Stage secondary referrals before asking a patient to do more than six
  // things today. Never move an explicit choice or a prerequisite of visit work.
  const secondary = visit.filter(r => r.phase === 'visit' && r.action?.order?.kind === 'Referral' &&
    r.action.practice.state === 'proposed' && !r.action.practice.ordered && !['order','done'].includes(r.action.stepState?.kind) &&
    !urgent.has(r) && !asksAtVisit.has(r) && !visit.some(other => other.phase === 'visit' && refsOf(other).includes(r)))
    .sort((a,b) => Number(Boolean(b.action.practice.sameStartAs))-Number(Boolean(a.action.practice.sameStartAs)));
  for (const r of secondary.slice(0, Math.max(0, visit.filter(r => r.phase === 'visit').length - 6))) {
    r.phase = r.action.practice.phase = 'follow'; r.afterVisitOrder = true;
  }
  sorted.sort((a,b) => phaseOrder.indexOf(a.phase) - phaseOrder.indexOf(b.phase) || (a.phase === 'visit' ? tier.get(a) - tier.get(b) : 0));
  // Start with the latest prerequisite's phase and expected start. Below, the
  // actual groups distinguish a request from its result and enforce every gate.
  const rankStart = r => phaseOrder.indexOf(r.phase) * 3 + (r.action?.practice.waitsOn === 'The follow-up visit' ? 2 : Number(!r.question && !r.action?.practice.sharedQuestion?.best?.atVisit));
  for (const row of sorted) {
    if (!['follow','later'].includes(row.phase)) continue;
    const p = row.action.practice;
    const last = refsOf(row).sort((a,b) => rankStart(a)-rankStart(b) || Number(a.action?.order?.kind === 'Records request' || a.action?.practice.order?.kind === 'Records request') - Number(b.action?.order?.kind === 'Records request' || b.action?.practice.order?.kind === 'Records request')).at(-1);
    row.trigger = p.waitsOn === 'The follow-up visit' && (!last || last.phase === 'visit') ? 'follow-up'
      : p.waitsOn === 'Review of reduced exercise tolerance' ? 'exertion' : last?.key ?? (p.waitsOn ? `time:${p.waitsOn}` : null);
  }
  for (const r of sorted) if (r.action?.practice.sameStartAs) r.trigger = byKey.get(r.action.practice.sameStartAs)?.trigger;
  const blocks = new Map();
  for (const r of sorted) {
    const shared = r.trigger && sorted.some(other => other !== r && other.phase === r.phase && other.trigger === r.trigger);
    // Follow-up is a named visit even for one row. Other unique starts stay
    // in their broad phase with the prerequisite stated in the cell.
    const start = shared || r.trigger === 'follow-up' ? r.trigger : null;
    const key = start ? `${r.phase}:${start}` : r.phase;
    if (!blocks.has(key)) blocks.set(key,{key, phase:r.phase, start, singleFollowUp:start === 'follow-up' && !shared, rows:[]});
    r.block = key;
  }
  // Keep the headings in expected-start order. Move only a dependent, not an
  // entire block of unrelated work. A result's request and its arrival are
  // different gates: never put a prescription before its named result group.
  const startRank = b => b.phase === 'visit' ? 0 : b.start === 'follow-up' ? 2 : b.start && byKey.has(b.start) ? 3
    : ({follow:1,later:4,not_doing:5,option:6})[b.phase];
  const expected = [...blocks.values()].sort((a,b) => startRank(a)-startRank(b) || sorted.indexOf(byKey.get(a.start))-sorted.indexOf(byKey.get(b.start)));
  const position = new Map(expected.map((b,i) => [b.key,i]));
  for (const r of sorted) {
    let i = position.get(r.block);
    for (const dep of refsOf(r)) {
      i = Math.max(i, position.get(dep.block));
      const arrival = position.get(`${r.phase}:${dep.key}`);
      if (arrival !== undefined) i = Math.max(i, arrival);
    }
    const block = expected[i];
    r.block = block.key;
    r.phase = block.phase;
    if (r.action) r.action.practice.phase = r.phase;
    block.rows.push(r);
  }
  const ordered = expected.filter(b => b.rows.length);
  const sequence = ordered.flatMap(b => b.rows);
  sequence.forEach((r,i) => { r.number = i+1; });
  let asks = 0, pillAccessAsked = false;
  for (const b of ordered) {
    const label = !b.start ? phaseNames[b.phase] : b.start === 'follow-up' ? 'At the follow-up visit' : b.start === 'exertion' ? 'After reviewing reduced exercise tolerance'
      : b.start.startsWith('time:') ? b.start.slice(5) : `When ${stepReference(byKey.get(b.start))} is in`;
    let blood = null;
    for (const row of b.rows) {
      row.groupLabel = label;
      const refs = refsOf(row).filter(r => r.number < row.number && r.key !== b.start);
      const names = refs.map(stepReference).concat(questions.filter(q => !q.answered && row.action?.practice.refs.includes(q.id) && !byKey.has(q.id)).map(q=>q.ask));
      const grouped = Boolean(b.start && b.start === row.trigger);
      const commonCollection = !names.length && (b.phase === 'visit' || grouped);
      const context = {refs,names,grouped,trigger:row.trigger,blood:commonCollection ? blood : null,sex,questions,pillAccessAsked,askAvailable:asks<3};
      let {text,askKind} = patientPractice(row,context);
      // An optional blood test is not ordered. Offer to combine collections only if
      // another proposed draw exists and both tests can keep their clinical timing.
      if (b.phase === 'option' && isBloodRow(row)) {
        const priorDraw = sequence.slice(0, row.number - 1).findLast(r => r.phase !== 'option' && isBloodRow(r));
        if (priorDraw) text += ` If due together, bundle with ${(priorDraw.action.practice.sharedQuestion ? priorDraw.action.practice.order : priorDraw.action.order).item}.`;
      }
      if (grouped && b.singleFollowUp) {
        // Move only the named visit to the heading. Keep all other conditions
        // verbatim, including a start guard that has no numbered plan row.
        const inline = patientPractice(row,{...context,grouped:false,blood:null}).text;
        if (inline.startsWith('At the follow-up visit.')) {
          row.previousInlinePractice = inline;
          text = inline.slice('At the follow-up visit.'.length).trimStart() || text;
        }
      }
      if (text && row.action) row.action.practice.sequenceText = text;
      if (row.question) row.practiceText = text;
      if (askKind === 'medicine') pillAccessAsked = true;
      if (askKind) { row.askKind = askKind; asks++; }
      if (isBloodRow(row) && !blood && commonCollection) blood = row;
    }
  }
  return sequence;
}
