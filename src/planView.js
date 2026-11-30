// What the chart's home page shares with the Plan it replaced (stage J2, Nov 21): the top (the
// next visit and what the patient wants, in their own words), a row's disclosure, the forms a
// problem opens (Change, Dismiss, Defer, Add) and the actions its state allows. The page itself
// is assessmentPlanView.js. Nothing here decides anything.
import { esc } from './html.js?v=html-1';
import { diagnosisFieldHTML } from './prescribing.js?v=amd-1';

// A value and its unit are not split across lines, nor a number from the word it counts.
const NBSP = ' ';
export const keepTogether = (text) => String(text ?? '').replace(/(\d) (?=[A-Za-zµ%(])/g, `$1${NBSP}`);
export const say = (text) => esc(keepTogether(text));
// A name, a goal or a step never ends on a line of one word: its last two words do not part
// (three words or more; not where the word before them breaks at a hyphen, as "(low-dose CT)").
export const keepTail = (text) => {
  const words = String(text ?? '').trim().split(/ +/);
  if (words.length < 3 || words.at(-2).includes('-')) return String(text ?? '');
  return String(text ?? '').replace(/ ([^ ]+ *)$/, `${NBSP}$1`);
};
export const sayTail = (text) => esc(keepTail(keepTogether(text)));
export const slug = (id) => String(id ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const ACTION_WORDS = { change: 'Change', dismiss: 'Dismiss', defer: 'Defer', decline: 'Declined by the patient', resolve: 'Resolve', restore: 'Restore', confirm: 'Confirm', rule_out: 'Rule out', up: 'Move up', down: 'Move down' };

// What the patient said they want, in their own words: the sentences of their recording that
// say so, the first run of them. None when the recording says no such thing.
export function wantsFromRecording(transcript) {
  const sentences = String(transcript ?? '').match(/[^.!?]+[.!?]+/g)?.map((sentence) => sentence.trim()) ?? [];
  const wants = sentences.map((sentence, index) => ({ sentence, index })).filter(({ sentence }) => /\b(I want|want help|I[’']d like|I would like)\b/i.test(sentence));
  if (!wants.length) return '';
  const run = [wants[0]];
  for (const item of wants.slice(1)) if (item.index === run.at(-1).index + 1) run.push(item);
  return run.map((item) => item.sentence).join(' ');
}

// The top: the next visit, and what the patient wants in their own words, with the recording.
export function topHTML({ visit, wants, firstName, whose, assessment = false }) {
  const parts = [];
  const timeWords = s => String(s || '').replace(/\b12:00 AM\b/g,'midnight').replace(/\b12:00 PM\b/g,'noon');
  const join = assessment ? ' · ' : '';
  if (visit) parts.push(`<div class="plan-fact"><dt>Next visit</dt><dd><span class="plan-visit-name">${esc(visit.name)}</span>${visit.clock ? join + (assessment ? timeWords(visit.clock) : visit.clock) : ''}${join}<span class="plan-visit-when">${esc(assessment ? timeWords(visit.when) : visit.when)}</span></dd></div>`);
  if (wants?.words) parts.push(`<div class="plan-fact"><dt>${esc(`What ${firstName} wants`)}</dt><dd><q class="plan-wants">${esc(wants.words)}</q> <span class="plan-said">${esc(`${whose} recording, ${wants.day}`)}</span></dd></div>`);
  return parts.length ? `<dl class="plan-top${parts.length > 1 ? '' : ' is-single'}">${parts.join('')}</dl>` : '';
}

// The diagnosis field of a form on the Plan, drawn alone so the page can bring its list up to
// date while she types (searchField.js).
const formScope = (form) => `plan-${slug(form.kind)}-${slug(form.rowId ?? 'new')}`;
export function planDiagnosisFieldHTML(form) {
  return diagnosisFieldHTML(form?.draft ?? {}, { esc, scope: formScope(form ?? {}) });
}

// The forms a row opens in place, as the chart's History opens its add forms: the change
// (a diagnosis searched from the list, and the goal or the test), and the one line a dismissal
// or a deferral needs. A decision that could not be kept says why above the row's actions.
export function formHTML(form, row) {
  if (!form || (row && form.rowId !== row.id)) return '';
  const problem = form.problem ? `<p class="error-line" role="alert">${esc(form.problem)}</p>` : '';
  if (form.kind === 'error') return `${problem}${row ? actionsHTML(row) : ''}`;
  const actions = (submit) => `<div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-plan-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary">${esc(submit)}</button></div>`;
  const scope = formScope(form);
  if (form.kind === 'dismiss' || form.kind === 'defer') {
    return `<form class="rx-form history-form plan-form" data-plan-form="${esc(form.kind)}" data-plan-row-id="${esc(form.rowId)}"><div class="history-fields"><label class="rx-field"><span>Why</span><input class="amd-input" name="reason" type="text" maxlength="160" autocomplete="off" value="${esc(form.draft?.reason ?? '')}"></label></div>${problem}${actions(form.kind === 'dismiss' ? 'Remove' : 'Defer')}</form>`;
  }
  const field = form.field ?? 'goal';
  const label = field === 'test' ? 'Test' : 'Goal';
  return `<form class="rx-form history-form plan-form" data-plan-form="${esc(form.kind)}"${form.rowId ? ` data-plan-row-id="${esc(form.rowId)}"` : ''} data-plan-column="${esc(field)}"><div class="history-fields">${diagnosisFieldHTML(form.draft ?? {}, { esc, scope })}<label class="rx-field"><span>${label}</span><input class="amd-input" name="${esc(field)}" type="text" maxlength="160" autocomplete="off" value="${esc(form.draft?.[field] ?? '')}"></label></div>${problem}${actions(form.kind === 'add' ? 'Add' : 'Save')}</form>`;
}

export function actionsHTML(row) {
  const kinds = [...(row.actions ?? []), ...(row.canUp ? ['up'] : []), ...(row.canDown ? ['down'] : [])];
  if (!kinds.length) return '';
  return `<div class="plan-actions">${kinds.map((kind) => `<button type="button" class="amd-button" data-variant="tertiary" data-size="compact" data-plan-action="${esc(kind)}" data-plan-row-id="${esc(row.id)}">${esc(ACTION_WORDS[kind])}</button>`).join('')}</div>`;
}
