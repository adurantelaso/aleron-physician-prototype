// These are work-up paths the existing rules already built, not indications for a new test.
// A treatment of one possible contributor (e.g. training) is not a test of the symptom.
import { stepReference, boundedReferences } from './patientPlanPractice.js?v=plan-1';
const workupKeys = new Set([
  'rule:suspected-sleep-apnea:hsat', 'rule:short-broken-sleep:history',
  'rule:iron-deficiency-without-anemia:history', 'rule:possible-subclinical-hypothyroidism:repeat'
]);
const clean = s => String(s ?? '').trim().toLowerCase();
const literal = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const mentions = (s, label) => new RegExp(`(?:^|\\W)${literal(label)}(?:$|\\W)`, 'i').test(s);
const list = items => new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(items);
const capital = s => s[0].toUpperCase() + s.slice(1);

function asksAboutContributors(draft, label, rowId) {
  if (draft.kind !== 'question' || !['proposed','confirmed'].includes(draft.state) ||
      !(draft.attaches?.rows?.length > 1 && draft.attaches.rows.includes(rowId))) return false;
  const question = String(draft.text ?? '').split(/[.!?]/, 1)[0];
  return mentions(question, label) && /\b(which|whether|could|might|may)\b/i.test(question) &&
    /\b(behind|contribut\w*|explain\w*|caus\w*|account for)\b/i.test(question) && !/\b(not|unrelated|unlikely)\b/i.test(question);
}

// This input is the excerpt of the recording quoted on the page. A request about
// something else in the same sentence, or a mere symptom mention, isn't a request for help.
function asksAbout(quote, label) {
  const symptom = label === 'fatigue' ? '(?:fatigue|tiredness|low energy)' : literal(label);
  const direct = new RegExp(`\\b(?:I want|I would like|I['’]d like) (?:help with|to discuss|to understand) (?:my |the )?${symptom}\\b`, 'i');
  return direct.test(quote) || label === 'fatigue' && /\bI (?:want|would like) my energy back\b/i.test(quote);
}

export function symptomWorkups(actions, assessment, quote, { questionDrafts = [], sex = '' } = {}) {
  const result = new Map();
  const symptoms = (assessment.symptoms?.items ?? []).filter(s => s.label && !s.accountedBy);
  const problems = (assessment.groups ?? []).flatMap(g => g.problems);
  const [whose, who] = /^m/i.test(sex) ? ['his','he'] : /^f|^w/i.test(sex) ? ['her','she'] : ['their','they'];
  for (const action of actions) {
    if (!workupKeys.has(action.key) || !action.questionId || action.practice.sharedQuestion?.answered || action.practice.way === 'other') continue;
    const problem = problems.find(p => p.rowId === action.rowId);
    if (!problem) continue;
    const seen = new Set();
    for (const s of symptoms) {
      const label = clean(s.label);
      if (!label || seen.has(label)) continue;
      // AASM work-up: the rule itself included the patient's reported fatigue in its
      // sleep problem. A high desaturation index alone does not make this a fatigue row.
      const rule = action.key === 'rule:suspected-sleep-apnea:hsat' && label === 'fatigue' &&
        problem.sentences?.some(line => line.origin === 'record' && /\bof fatigue\b/i.test(line.text));
      // Same tentative question-to-problem join as Linked. Edits may negate the
      // attribution; a dismissed, edited or absent draft can't supply the old link.
      const draft = questionDrafts.find(d => asksAboutContributors(d, label, action.rowId));
      if (!rule && !draft) continue;
      seen.add(label);
      if (!result.has(action.key)) result.set(action.key, []);
      result.get(action.key).push({ label, askedAbout: asksAbout(quote, label), whose, who,
        basis: rule ? 'rule' : draft.origin === 'ai' && draft.state === 'proposed' ? 'draft' : 'possible' });
    }
  }
  return result;
}

// Emit one reference per actual row. If the first step or the patient's first
// change is also a work-up, add its purpose/change there rather than re-listing it.
export function patientPlanLead(page) {
  const rows = page?.plan?.sequence ?? [];
  const first = rows.find(r => !['option','not_doing'].includes(r.phase));
  if (!first) return '';
  const visit = rows.filter(r => r.phase === 'visit');
  const own = visit.find(r => r.action?.practice.personalStart);
  const change = own?.action.practice.personalStart;
  const purpose = facts => {
    const labels = list(facts.map(s => `${s.whose} ${s.label}${s.askedAbout ? `, which ${s.who} asked about` : ''}`));
    return `${labels}${facts.some(s => ['draft','possible'].includes(s.basis)) ? ' (possible contributors, not established)' : ''}`;
  };
  const firstFacts = first.phase === 'visit' ? first.action?.practice.symptomWorkup : null;
  const firstPurpose = firstFacts?.length ? purpose(firstFacts) : '';
  let introduction = `First: ${stepReference(first)}${firstPurpose ? ` for ${firstPurpose}` : ''}`;
  if (own === first) introduction += `; ${change}`;
  const groups = new Map();
  for (const row of visit) {
    if (row === first || !row.action?.practice.symptomWorkup?.length) continue;
    const words = purpose(row.action.practice.symptomWorkup);
    if (!groups.has(words)) groups.set(words, []);
    groups.get(words).push(row);
  }
  const symptomClauses = [];
  let ownNamed = own === first;
  for (const [words, steps] of groups) {
    const includesFirst = words === firstPurpose;
    const all = includesFirst ? [first,...steps] : steps;
    const references = boundedReferences(all.map(r => `${stepReference(r)}${r === own && r !== first && steps.length > 1 ? ` (${change})` : ''}`));
    if ((all.length > 3 ? all.slice(0,2) : all).includes(own)) ownNamed = true;
    const reference = `${list(includesFirst ? references.slice(1) : references)}${own === steps[0] && steps.length === 1 ? `; ${change}` : ''}`;
    if (words === firstPurpose) introduction += `; also ${reference}`;
    else symptomClauses.push(`${symptomClauses.length ? 'for' : 'For'} ${words}: ${reference}`);
  }
  const personal = own && !ownNamed ? `${capital(change)} in ${stepReference(own)}` : '';
  return [introduction, symptomClauses.join('; '), personal].filter(Boolean).map(s => `${s}.`).join(' ');
}
