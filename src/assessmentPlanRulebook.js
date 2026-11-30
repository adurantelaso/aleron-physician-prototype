// The app's reading of the Assessment & Plan rule book
// (data/methods/assessment-plan-rulebook.v1.json): which version of the book is in force, and
// which of its records stands behind a line of the page.
//
// The rules themselves are still evaluated by the rule code (problemRules.js,
// geneticFindings.js, screeningSchedule.js). `npm run rulebook` fails when that code and the
// book disagree, so the version named here is the version of the rules that drew the page.
// The versions are written by tools/assessment_plan_rulebook.mjs; nothing here is set by hand.
import { RECORD_VERSIONS, RULEBOOK } from './assessmentPlanRulebookVersions.js?v=rulebook-1';

export { RULEBOOK };

const held = (id) => Object.hasOwn(RECORD_VERSIONS, id);
const FROM_THE_RULES = /^(rule|gene|screen|q):/;

// The book record behind a key of the page: a row's id, an action's key or a question's id.
// The record of that name, or else the nearest record the line belongs to: a screen's step is
// its screen; an action or a question the book does not hold on its own is its rule; a gene
// the book does not curate is the genetic-finding rule; the question a reported symptom raises
// is the one record for an unexplained symptom.
// `undefined`: the line is hers, not the rules' (a problem or an order she added).
// `null`: the rules made the line and the book holds no record for it.
export function rulebookRecordOf(key) {
  const id = String(key ?? '');
  if (!FROM_THE_RULES.test(id)) return undefined;
  const parts = id.split(':');
  for (let length = parts.length; length >= 2; length -= 1) {
    const name = parts.slice(0, length).join(':');
    if (held(name)) return name;
  }
  if (parts[0] === 'q') {
    if (parts[1] === 'symptom' && held('q:symptom:unexplained')) return 'q:symptom:unexplained';
    return rulebookRecordOf(parts.slice(1).join(':')) ?? null;
  }
  if (parts[0] === 'gene' && held('rule:genetic-finding')) return 'rule:genetic-finding';
  return null;
}

// What a kept line of the plan carries: the book in force, the record behind the line and
// that record's version. Null for a line that is hers.
export function rulebookStamp(key) {
  const record = rulebookRecordOf(key);
  if (record === undefined) return null;
  return { book: RULEBOOK.version, record, version: record ? RECORD_VERSIONS[record] : null };
}

// What a confirmed band carries: the book it was confirmed under, by version and fingerprint.
export const bookStamp = () => ({ book: RULEBOOK.version, content_hash: RULEBOOK.content_hash });
