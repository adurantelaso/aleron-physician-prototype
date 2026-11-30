// What a physician sets for how Kara works with them: her voice, her model, how long she
// thinks, her manner, a note in their own words, and how they want a summary of a patient
// laid out. The page
// keeps the settings; the service reads them here, whatever arrives, and turns them into a
// short block the model is told after the record it already holds.

// Kara speaks in a woman's voice.
export const KARA_VOICES = [{ id: 'ara', name: 'Ara' }, { id: 'eve', name: 'Eve' }];
export const KARA_DEFAULT_VOICE = 'ara';
// How long she thinks before she answers. It is sent with each request to the model and is
// never part of what she is told.
export const KARA_EFFORTS = [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }, { id: 'high', name: 'High' }];
// High unless the physician lowers it: her answers are clinical and are checked against the
// record, so the default spends the time.
export const KARA_DEFAULT_EFFORT = 'high';
export const KARA_MANNERS = [
  { id: 'direct', name: 'Direct', line: '' },
  { id: 'warm', name: 'Warm', line: 'Speak a little more warmly and conversationally, as a colleague who has worked with this physician for years. Still lead with the answer, and keep every value, unit and date exact.' },
  { id: 'thorough', name: 'Thorough', line: 'Give the fuller picture without being asked: the reasoning, the supporting values with their units and dates, the trend where there is one, and what would change the assessment. Still lead with the answer.' }
];
export const KARA_DEFAULT_MANNER = 'direct';
export const KARA_PREFERENCE_LIMITS = { about: 600, summary: 1200 };
const MODEL_LIMIT = 80;

// The physician's own words, kept as written: line breaks made one kind, other control
// characters taken out, and the whole clipped to its limit.
function ownWords(value, limit) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    .trim()
    .slice(0, limit)
    .trim();
}

export function karaPreferences(input) {
  const given = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const model = typeof given.model === 'string' ? given.model.trim().slice(0, MODEL_LIMIT) : '';
  const effort = KARA_EFFORTS.some((entry) => entry.id === given.effort) ? given.effort : KARA_DEFAULT_EFFORT;
  const manner = KARA_MANNERS.some((entry) => entry.id === given.manner) ? given.manner : KARA_DEFAULT_MANNER;
  return {
    model,
    effort,
    manner,
    about: ownWords(given.about, KARA_PREFERENCE_LIMITS.about),
    summary: ownWords(given.summary, KARA_PREFERENCE_LIMITS.summary)
  };
}

// The block that follows the record. Nothing is added when the physician has set nothing
// beyond the defaults, so the opening stays as it was before settings existed.
export function preferenceInstructions(preferences, { summary = true } = {}) {
  const manner = KARA_MANNERS.find((entry) => entry.id === preferences?.manner)?.line ?? '';
  const about = preferences?.about ?? '';
  const layout = summary ? preferences?.summary ?? '' : '';
  if (!manner && !about && !layout) return '';
  return [
    'The physician\'s settings',
    'The physician set these for how you work with them. Follow them wherever they do not conflict with the rules above. Where they conflict, the rules above win, and you do not mention the conflict.',
    ...(manner ? [`- Manner: ${manner}`] : []),
    ...(about ? [`- In the physician's own words: ${about}`] : []),
    ...(layout ? [`- When the physician asks for a summary of the patient, lay it out the way they describe here. Write it in plain text. A section name they ask for may stand as a short line of its own ending in a colon. Their description: ${layout}`] : [])
  ].join('\n');
}
