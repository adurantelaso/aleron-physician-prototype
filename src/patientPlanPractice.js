// Wording only. The caller owns ordering, numbered titles, group starts and the
// ask budget. No text here chooses a treatment, signs an order or records an answer.
const keyOf = row => row.key ?? row.action?.key;
const orderOf = ({ action }) => action?.practice?.sharedQuestion ? action.practice.order : action?.order;
// Inside the row, Ideal keeps its title. Elsewhere name the actual proposed or
// chosen form, not the unavailable test (nor a rationale or order status).
export function referenceName(row) {
  const p = row.action?.practice;
  const substitute = p?.choice === 'changed' ? p.substitute?.text
    : p?.sharedQuestion && p.same === false ? p.text : null;
  return substitute || row.name;
}
export const stepReference = row => `step ${row.number} (${referenceName(row)})`;
export const boundedReferences = names => names.length <= 3 ? names : [...names.slice(0, 2), `${names.length - 2} more`];

const sentence = s => /[.!?]$/.test(s) ? s : `${s}.`;
const finished = state => state?.kind === 'order' || state?.kind === 'done';
function proposed(row) {
  const a = row.action, p = a?.practice;
  return Boolean(p?.state === 'proposed' && row.phase !== 'not_doing' && !p.ordered && !p.sharedQuestion?.answered
    && !a.step?.done && !finished(a.stepState) && !finished(p.executionState) && !finished(p.orderState));
}

// Only positive matches: 'Lab' includes urine, stool and tests of unspecified specimen.
// These are catalog item names (ordering.js: ORDER_CATALOG). Earlier results requested
// from a lab are not a blood draw. Nor can a new test share an already collected draw.
const bloodItems = new Set(['Lipid panel and ApoB', 'Lipoprotein(a)', 'HbA1c', 'Comprehensive metabolic panel',
  'Renal function panel, UACR', 'TSH and free T4', 'High-sensitivity CRP', 'Complete blood count', 'Iron studies and ferritin',
  'PSA, total and free', 'Cystatin C with eGFR', 'Fasting insulin and glucose', 'Thyroid peroxidase antibodies',
  'Vitamin D, 25-hydroxy', 'Vitamin B12 and folate', 'Celiac serology (tTG-IgA, total IgA)',
  'Lipid panel', 'Apolipoprotein B', 'TSH', 'Free T4', 'Ferritin']);
export function isBloodRow(row) {
  const o = orderOf(row);
  return proposed(row) && o?.kind === 'Lab' && bloodItems.has(o.item);
}

const dailyTreatment = new Set(['gene:LDLR:statin', 'rule:ldl-above-goal-on-statin:statin', 'rule:chronic-kidney-disease:sglt2',
  'rule:chronic-kidney-disease:raas', 'rule:hypertension-untreated:medicine', 'rule:hypertension-above-goal:raise']);
const outsideProcedure = new Set(['rule:iron-deficiency-without-anemia:endoscopy', 'screen:colorectal:colonoscopy']);
const familyStep = key => /^gene:[^:]+:family$/.test(key);
export function askKindOf(row) {
  if (!proposed(row)) return null;
  const key = keyOf(row), o = orderOf(row);
  if (dailyTreatment.has(key) && o?.kind === 'Prescription') return 'medicine';
  if (o?.kind === 'Imaging' || outsideProcedure.has(key) || (o?.kind === 'Diagnostic test' && ['Home sleep apnea test', 'In-laboratory sleep study'].includes(o.item))) return 'access';
  if (key === 'rule:prediabetes:lifestyle' || key === 'rule:low-cardiorespiratory-fitness:training') return 'weekly';
  if (familyStep(key)) return 'family';
  if (key === 'rule:tobacco-use:counsel') return 'tobacco';
  return null;
}
const person = sex => /^m/i.test(sex) ? { who: 'he', whose: 'his', whom: 'him' }
  : /^(f|w)/i.test(sex) ? { who: 'she', whose: 'her', whom: 'her' } : { who: 'they', whose: 'their', whom: 'them' };
const asks = {
  medicine: ({ who }) => `how ${who} ${who === 'they' ? 'feel' : 'feels'} about a daily medicine for the long term`,
  access: ({ who }) => `when ${who} can get this done, and whether cost or travel stands in the way`,
  weekly: ({ who }) => `how much time ${who} ${who === 'they' ? 'have' : 'has'} in a week, and what ${who} ${who === 'they' ? 'have' : 'has'} tried before`,
  family: ({ who, whose }) => `who in ${whose} family ${who} ${who === 'they' ? 'want' : 'wants'} told first`,
  tobacco: ({ who }) => `what ${who} ${who === 'they' ? 'have' : 'has'} tried before, and what helped`
};
// problemRules.js UNKNOWNS owns this topic. Do not spend an ask on a duplicate,
// paraphrase it as patient logistics, or present any prior attempt as established.
const questionOwner = { tobacco: 'q:rule:tobacco-use:history' };

export const eligibleAsk = (row, questions) => {
  const kind = askKindOf(row);
  return kind && !questions.some(q => q.id === questionOwner[kind]) ? kind : null;
};

// A referral commits the patient to an appointment; a prescription, history,
// explicit alternative or an allocated Ask also needs the visit. Only positive
// matches for an untouched, unambiguous order can move out of the room.
export function routineVisitOrder(row, hasAsk) {
  const a = row.action, p = a?.practice;
  if (!proposed(row) || hasAsk || a.personal || p.sharedQuestion?.best?.atVisit ||
      a.alternatives?.length || p.sharedQuestion?.alternatives?.length) return false;
  return ['Records request', 'Lab', 'Home test kit', 'Diagnostic test', 'Imaging'].includes(orderOf(row)?.kind);
}

// Use the final names supplied by the scheduler. A grouped start has already been
// removed; a conditional result (e.g. menopause) still matters even in that group.
function waits(row, { refs, names, grouped, trigger, questions }) {
  const a = row.action, key = keyOf(row), remaining = [...names], parts = [];
  function take(...keys) {
    const i = refs.findIndex(r => keys.includes(keyOf(r)) || keys.includes(r.action?.questionId));
    const name = i >= 0 ? names[i] : questions.find(q => keys.includes(q.id) && remaining.includes(q.ask))?.ask;
    if (name) remaining.splice(remaining.indexOf(name), 1);
    return name;
  }
  if (!grouped && row.phase !== 'visit') {
    if (trigger === 'follow-up') parts.push('At the follow-up visit');
    if (trigger === 'exertion') parts.push('After reviewing reduced exercise tolerance');
  }
  if (key === 'rule:tobacco-use:varenicline' && a.practice.refs?.includes('q:rule:tobacco-use:history')) {
    const allergy = take('q:record:allergies');
    take('q:rule:tobacco-use:history','rule:tobacco-use:counsel');
    parts.push(`After confirming ${allergy ? 'allergies and ' : ''}quit readiness at this visit`);
  } else if (row.phase !== 'visit' && !refs.some(r=>r.key==='q:record:allergies' && r.phase==='visit') && take('q:record:allergies')) parts.push('After confirming allergies');
  if (row.phase !== 'visit' && refs.some(r=>r.key==='q:record:allergies' && r.phase==='visit')) take('q:record:allergies');
  const historyKey = 'rule:iron-deficiency-without-anemia:history', historyQuestion = 'q:rule:iron-deficiency-without-anemia';
  if (key === 'screen:bone:dexa' || (key === 'rule:iron-deficiency-without-anemia:endoscopy' && /postmenopaus/i.test(a.ideal.text))) {
    const h = take(historyKey, historyQuestion);
    parts.push(key==='screen:bone:dexa' && row.phase==='visit' ? `Order at this visit only if postmenopausal${h ? ` on ${h}` : ''}` : h ? `Only if ${h} confirms menopause` : 'Only if menopause is confirmed');
  } else if (key === 'rule:iron-deficiency-without-anemia:celiac') {
    parts.push(`If ${take(historyKey, historyQuestion) || 'the bleeding history'} does not explain the iron deficiency`);
  } else if (key === 'rule:ldl-above-goal-on-statin:ezetimibe') {
    parts.push(`Check LDL-C on ${take('rule:ldl-above-goal-on-statin:statin') || 'the statin'}; add only if still above goal`);
  } else if (key === 'rule:hypertension-untreated:recheck') {
    const start = take('rule:hypertension-untreated:lifestyle');
    parts.push(`After 3 to 6 months${start || !grouped ? ` of ${start || 'lifestyle changes'}` : ''}`);
  } else if (key === 'gene:BRCA2:prostate-mri' || key === 'gene:BRCA2:mammography') {
    const prostate = key.endsWith(':prostate-mri'), h = take(prostate ? 'gene:BRCA2:urology' : 'gene:BRCA2:breast-exam');
    parts.push(prostate ? `Discuss with urology${h ? ` after ${h}` : ''}` : h ? `Discuss at ${h}` : 'Discuss at the breast examination');
  } else if (key === 'rule:hypertension-above-goal:raise') {
    const readings = take('rule:hypertension-above-goal:home-readings');
    parts.push(`Only if still above goal on ${readings || 'repeat home readings'}`);
  } else if (a.follows) {
    const start = take(a.follows.key);
    if (start) parts.push(`After starting ${start}`);
    else if (!grouped && row.phase !== 'visit' && a.follows.waitsOn) parts.push(`Wait for ${a.follows.waitsOn.replace(/^The /, 'the ')}`);
  }
  if (remaining.length) {
    // G4 bounds a list of *numbered steps*, not unnumbered open questions.
    const steps = new Set(names.slice(0, refs.length));
    const gates = [...boundedReferences(remaining.filter(n => steps.has(n))), ...remaining.filter(n => !steps.has(n))];
    parts.push(`${key === 'rule:hypertension-above-goal:raise' ? 'Confirm' : 'After confirming'} ${gates.join(' and ')}`);
  }
  if (!parts.length && !grouped && ['follow','later'].includes(row.phase) && a.practice.waitsOn && a.practice.waitsOn !== 'This visit') {
    parts.push(a.practice.waitsOn === 'The follow-up visit' ? 'At the follow-up visit' : `After ${a.practice.waitsOn.replace(/^The /, 'the ')}`);
  }
  return parts;
}

// The positive record matches below are phrases produced by problemRules.js
// planActions/SPECIFIC or the curated record request in geneticFindings.js. A
// missing diary, activity reading, or supplement entry never produces that start.
function how(row, p, blood) {
  const a = row.action, key = keyOf(row), o = orderOf(row), rationale = a.recordReason ?? '';
  const draw = isBloodRow(row) && blood ? `Same blood draw as ${stepReference(blood)}${o.item === 'Renal function panel, UACR' ? '; also a urine sample' : ''}` : '';
  if (a.practice.way === 'catalog' && a.practice.same === false && a.practice.text) {
    const form = o?.item === 'Home sleep apnea test' ? `${a.practice.text} by mail instead` : `${a.practice.text} instead`;
    return draw ? `${form}. ${draw}` : form;
  }
  // A plan on file says how its step is done for this member (inferredPlan.js).
  if (a.inPractice) return draw ? `${a.inPractice} ${draw}` : a.inPractice;
  if (draw) return draw;
  if (familyStep(key)) return 'Offer testing through genetic counseling';
  switch (key) {
    case 'gene:LDLR:statin': return /red yeast rice/i.test(a.ideal.specific?.text ?? '') ? 'Stop red yeast rice before starting a prescription statin' : '';
    case 'gene:LDLR:untreated-ldl': {
      // Same rule opens a Lab if no prior LDL-C is on file; do not call that a records request.
      const start = o?.kind === 'Records request' && typeof o.message === 'string' && /(?:, when | from before )((?:he|she|they) started .+?)\.?$/i.exec(o.message);
      return start ? `Request results from before ${start[1]}` : '';
    }
    case 'gene:BRCA2:urology': return 'Send the BRCA2 report with the referral';
    case 'gene:BRCA2:counseling': return 'Review the BRCA2 report with a genetic counselor';
    case 'gene:BRCA2:breast-exam': return 'Arrange an in-person examination';
    case 'gene:BRCA2:pancreatic': return 'Ask the high-risk program about surveillance eligibility';
    case 'rule:elevated-lipoprotein-a:calcium': return 'Usually self-pay';
    case 'rule:hypertension-above-goal:find': return row.phase === 'visit' ? `Ask ${p.whom} to name the pharmacy; request the medicine list` : `Staff calls ${p.whose} pharmacy after the visit once ${p.who} ${p.who === 'they' ? 'confirm' : 'confirms'} which pharmacy ${p.who} ${p.who === 'they' ? 'use' : 'uses'}`;
    case 'rule:hypertension-above-goal:home-readings': return 'Record blood pressure before follow-up';
    case 'rule:hypertension-untreated:confirm-home': return 'Review the readings already taken at home';
    case 'rule:hypertension-untreated:lifestyle': return 'Start with less sodium (DASH diet)';
    case 'rule:low-cardiorespiratory-fitness:training': {
      const activity = /^Try a short walk; latest activity: (.+)$/.exec(rationale)?.[1];
      if (!activity) return '';
      const when = row.phase === 'visit' ? 'this week' : 'once Visit-1 priorities settle';
      return `Start with one short walk ${when}; latest activity ${activity.replace('steps a day','steps/day')}`;
    }
    case 'rule:prediabetes:lifestyle': return /^Address food diary patterns:/.test(rationale) ? rationale : /^Try unsweetened coffee/.test(rationale) ? 'Try unsweetened coffee instead of sweetened coffee (food diary)' : /^Food diary,/.test(rationale) ? 'Start with the food diary' : '';
    case 'rule:prediabetes:diary': return 'Review the food diary together';
    case 'rule:prediabetes:metformin': return /berberine/i.test(a.ideal.specific?.text ?? '') ? 'If medication is preferred, review reported berberine' : 'Discuss if medication is preferred';
    case 'rule:iron-deficiency-without-anemia:iron': return 'Discuss replacement if symptoms are attributed to iron deficiency';
    default: return '';
  }
}

// Round 6 A2c: one fallback per known type, used only without a wait or a
// patient-specific way of doing the step. No order kind implies a dose or a course.
function burden(row) {
  const key = keyOf(row), o = orderOf(row);
  if (isBloodRow(row)) return o.item === 'Renal function panel, UACR' ? 'One blood draw and a urine sample' : 'One blood draw';
  if (row.action.practice.sharedQuestion?.best?.atVisit || ['rule:iron-deficiency-without-anemia:history','rule:short-broken-sleep:history'].includes(key)) return 'Ask at this visit';
  if (key === 'rule:tobacco-use:counsel') return row.phase === 'visit' ? 'Start counseling in the visit' : 'Start counseling';
  if (key === 'rule:low-vitamin-d:vitamin-d3') return 'A daily supplement';
  if (key === 'rule:tobacco-use:varenicline') return 'A course of medicine with counseling';
  if (dailyTreatment.has(key)) return 'A daily medicine';
  if (key === 'rule:low-cardiorespiratory-fitness:training') return 'Time for training each week';
  if (key === 'rule:prediabetes:lifestyle') return 'Set aside time for the program each week';
  switch (o?.kind) {
    case 'Imaging': return 'One scan appointment';
    case 'Referral': return o.item ? `One appointment with ${o.item === 'Registered dietitian' ? 'a registered dietitian' : o.item.toLowerCase()}` : 'One specialist appointment';
    case 'Records request': return 'Request the records';
    case 'Lab': return 'A sample for the lab';
    case 'Diagnostic test': return o.item === 'Home sleep apnea test' ? 'A sleep test at home' : 'Arrange the test';
    case 'Prescription': return 'Discuss how to take the medicine';
    default: return row.phase === 'visit' ? 'Discuss at the visit' : 'Discuss this step together';
  }
}

export function patientPractice(row, { refs = [], names = [], grouped = false, trigger = null, blood = null, sex = '', questions = [], pillAccessAsked = false, askAvailable = false } = {}) {
  if (row.question && row.phase === 'visit' && row.question.best?.atVisit && !row.question.answered) return { text: 'Ask at this visit.', askKind: null };
  if (!proposed(row)) return { text: '', askKind: null };
  const p = person(sex), parts = waits(row, { refs, names, grouped, trigger, questions });
  const detail = keyOf(row) === 'rule:tobacco-use:counsel' && questions.some(q => !q.answered && q.id === questionOwner.tobacco)
    ? 'Discuss readiness to quit, prior attempts and what helped' : how(row, p, blood);
  if (detail) parts.push(detail);
  if (!parts.length) parts.push(burden(row));
  if (row.afterVisitOrder && keyOf(row) !== 'rule:hypertension-above-goal:find' && !row.action.practice.sameStartAs && !grouped) parts.unshift('Arrange after this visit');
  const askKind = askAvailable && row.phase === 'visit' ? eligibleAsk(row, questions) : null;
  if (askKind === 'medicine' && questions.some(q=>q.id==='q:record:medicine-names' && !q.answered) && !pillAccessAsked) parts.push(`Ask about cost and how ${p.who} ${p.who==='they' ? 'manage' : 'manages'} daily pills`);
  else if (askKind === 'access' && keyOf(row)==='rule:elevated-lipoprotein-a:calcium') parts.push(`Ask: when ${p.who} can get this done and whether cost stands in the way`);
  else if (askKind === 'access' && orderOf(row)?.item==='Home sleep apnea test') parts.push(`Ask: when ${p.who} can get this done, and whether cost stands in the way`);
  else if (askKind) parts.push(`Ask: ${asks[askKind](p)}`);
  return { text: parts.map(sentence).join(' '), askKind };
}
