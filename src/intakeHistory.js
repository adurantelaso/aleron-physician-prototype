// What the patient told Kara before the first visit, read from the record's intake
// (structured_intake.sections.background). Each answer is written once there. The chart's
// medicines, allergies and history are read from it, and every history input a risk model
// was given names the answer it rests on. A question with no answer on record stays
// unanswered wherever it is read: it is never taken as "none" or as "no".
import { shortDay } from './dates.js?v=dates-1';

export function intakeBackground(packet) {
  const data = packet?.structured_intake?.sections?.background?.data;
  if (!data || typeof data.answers !== 'object' || !data.answers) return null;
  const day = shortDay(data.completed_at, { withYear: true });
  return { completedAt: data.completed_at ?? null, source: day ? `Intake, ${day}` : 'Intake', answers: data.answers };
}

// Who the member is and what they want, in their own words (structured_intake.sections.goals).
// At joining, after the six background questions, Kara asks four about the person: what brings
// them and what they want, what worries them, how they like to work with their physician, and
// their life. Each answer is kept word for word and dated the day they joined; nothing is
// summarized or inferred, and an answer says only what the member knew then (Jason, Nov 25,
// after Dr. Mizani: the chart starts from the chief complaint). What the physician learns
// later is recorded beside it.
export const PERSON_QUESTIONS = Object.freeze(['goals', 'concerns', 'preferences', 'background']);
export function intakePerson(packet) {
  const data = packet?.structured_intake?.sections?.goals?.data;
  if (!data || typeof data.answers !== 'object' || !data.answers) return null;
  const day = shortDay(data.completed_at, { withYear: true });
  const said = (key) => {
    const answer = data.answers[key];
    return answer && answer.answered === true && typeof answer.said === 'string' && answer.said.trim() ? answer.said.trim() : null;
  };
  return { source: day ? `Intake, ${day}` : 'Intake', answers: Object.fromEntries(PERSON_QUESTIONS.map((key) => [key, said(key)])) };
}

// One answer, when the patient gave it; null when the record holds none.
export function intakeAnswer(background, key) {
  const answer = background?.answers?.[key];
  return answer && answer.answered === true ? answer : null;
}

// What an answer listed, each item in the words the chart uses.
export function intakeItems(background, key) {
  return (intakeAnswer(background, key)?.items ?? []).map((item) => {
    if (typeof item === 'string') return item;
    return [item.label ?? item.name ?? item.condition, item.relation].filter(Boolean).join(', ');
  });
}

// The supplements the patient named when asked what they take regularly; empty when none
// were named or the question has no answer.
export function intakeSupplements(background) {
  return (intakeAnswer(background, 'medicines')?.supplements ?? []).filter((name) => typeof name === 'string' && name.trim());
}

// Tobacco and nicotine as the chart says it; null when the question has no answer.
export function tobaccoText(background) {
  const answer = intakeAnswer(background, 'tobacco');
  if (!answer) return null;
  if (answer.status === 'never') return 'Never';
  const amount = Number.isFinite(answer.cigarettes_per_day) ? `${answer.cigarettes_per_day} cigarettes a day` : '';
  const span = Number.isFinite(answer.years) ? `for ${answer.years} years` : '';
  const said = [amount, span].filter(Boolean).join(' ');
  if (answer.status === 'current') return said ? `Smokes ${said}` : 'Smokes';
  const stopped = Number.isFinite(answer.quit_years) ? `, stopped ${answer.quit_years} years ago` : '';
  return said ? `Smoked ${said}${stopped}` : `In the past${stopped}`;
}

// The questions the patient answered, each with what they said, in the order they were asked:
// their own words where the record kept them, and otherwise what was reported. A question
// with no answer is left out.
const LABELS = { medicines: 'Medicines and supplements', allergies: 'Medicine allergies', conditions: 'Conditions', surgery: 'Surgery', family: 'Family', tobacco: 'Tobacco and nicotine' };
export function intakeReported(background) {
  if (!background) return [];
  return Object.keys(LABELS).filter((key) => intakeAnswer(background, key)).map((key) => {
    const answer = intakeAnswer(background, key);
    const items = intakeItems(background, key).map((item) => (key === 'medicines' ? `${item}, name and dose not given` : item));
    // The medicines question asks about supplements too: the ones named are part of the answer.
    const supplements = key === 'medicines' ? intakeSupplements(background) : [];
    const listed = key === 'medicines' && supplements.length ? [items.length ? items.join('; ') : 'No medicines', `supplements: ${supplements.join(', ')}`] : items;
    const reported = key === 'tobacco' ? tobaccoText(background) : listed.join('; ') || (key === 'allergies' || key === 'family' ? 'None known' : 'None');
    return { key, label: LABELS[key], asked: answer.asked ?? null, said: answer.said ?? null, reported };
  });
}

// Where a model's history input came from: the intake, when the input names an answer the
// patient gave. Null for an input no answer stands behind.
export function historyInputSource(packet, path) {
  const key = String(path ?? '').replace(/^facts\./, '');
  const fact = packet?.facts?.[key];
  const background = intakeBackground(packet);
  return fact && typeof fact === 'object' && fact.intake && intakeAnswer(background, fact.intake) ? background.source : null;
}
