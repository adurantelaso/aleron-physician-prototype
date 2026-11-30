// The line to ask Kara, on the dashboard and in a chart, and what it turns into while the
// physician is talking with her.
//
// One round button sits at the end of the line and does what the line calls for: Talk
// while it is empty, Send once something is typed, Stop while Kara is answering. Return
// sends. There is no second button for the microphone: talking with Kara is what an empty
// line offers, and typing turns the same button into Send.
//
// Talk turns the line itself into the voice bar, in the same place and at the same size:
// a wave that moves with the physician's voice and while Kara speaks, what is happening in
// a word, Mute and End. What is said lands in the conversation above as it is said, with
// what was typed, and End gives the line back.

const glyph = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;

// The wave drawn small: the same five bars the voice bar moves while she listens.
const TALK_GLYPH = glyph('<path d="M4 10.5v3M8 8v8M12 5v14M16 8v8M20 10.5v3"/>');
const SEND_GLYPH = glyph('<path d="M12 19V5M6.5 10.5 12 5l5.5 5.5"/>');
const STOP_GLYPH = glyph('<rect x="7" y="7" width="10" height="10" rx="1.5" class="is-filled"/>');

export const COMPOSER_ACTIONS = Object.freeze({
  talk: Object.freeze({ label: 'Talk with Kara', glyph: TALK_GLYPH }),
  send: Object.freeze({ label: 'Send', glyph: SEND_GLYPH }),
  stop: Object.freeze({ label: 'Stop', glyph: STOP_GLYPH })
});

// What the button does now. Talk only where Kara can be spoken with; elsewhere an empty
// line leaves Send waiting for words.
export function composerAction({ text = '', answering = false, canTalk = false } = {}) {
  if (answering) return 'stop';
  if (String(text).trim()) return 'send';
  return canTalk ? 'talk' : 'send';
}

export function composerButtonHTML(action, { text = '' } = {}) {
  const { label, glyph: drawn } = COMPOSER_ACTIONS[action] ?? COMPOSER_ACTIONS.send;
  const idle = action === 'send' && !String(text).trim();
  return `<button type="button" class="kara-ask-button amd-button" data-variant="primary" data-shape="icon" data-kara-ask-button data-action="${action}" aria-label="${label}" title="${label}"${idle ? ' disabled' : ''}>${drawn}</button>`;
}

// The button redrawn in place as the physician types, so the field keeps its focus.
export function paintComposerButton(button, action, { text = '' } = {}) {
  if (!button) return;
  const { label, glyph: drawn } = COMPOSER_ACTIONS[action] ?? COMPOSER_ACTIONS.send;
  if (button.dataset.action !== action) {
    button.dataset.action = action;
    button.innerHTML = drawn;
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
  }
  button.disabled = action === 'send' && !String(text).trim();
}

export const VOICE_LIVE = Object.freeze(['connecting', 'listening', 'thinking', 'speaking']);

export function voiceLive(voice) {
  return VOICE_LIVE.includes(voice?.phase);
}

const VOICE_WORDS = Object.freeze({
  connecting: 'Connecting',
  listening: 'Listening',
  thinking: 'Thinking',
  speaking: 'Speaking'
});

export function voiceWord(voice) {
  if (voice?.muted && voice.phase !== 'speaking' && voice.phase !== 'connecting') return 'Muted';
  return VOICE_WORDS[voice?.phase] ?? '';
}

// The voice bar. It takes the line's place; its own class sets nothing the line's does not.
export function voiceBarHTML(voice, { lineClass = '' } = {}) {
  const muted = Boolean(voice?.muted);
  return `<div class="${lineClass ? `${lineClass} ` : ''}kara-voice" data-kara-voice-bar data-phase="${voice?.phase ?? 'connecting'}"${muted ? ' data-muted' : ''} role="group" aria-label="Talking with Kara">
      <span class="kara-wave" data-kara-wave aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
      <p class="kara-voice-state" role="status" aria-live="polite">${voiceWord(voice)}</p>
      <button type="button" class="amd-button" data-variant="secondary" data-kara-voice-mute aria-pressed="${muted}"${voice?.phase === 'connecting' ? ' disabled' : ''}>${muted ? 'Unmute' : 'Mute'}</button>
      <button type="button" class="amd-button" data-variant="primary" data-kara-voice-end>End</button>
    </div>`;
}

// What went wrong the last time, said once under the line until the physician acts again.
export function composerProblemHTML(problem, esc) {
  return problem ? `<p class="error-line" role="alert">${esc(problem)}</p>` : '';
}

// Why a talk could not start, in the physician's terms.
export function voiceProblem(error) {
  const name = String(error?.name ?? '');
  if (name === 'NotAllowedError' || name === 'SecurityError') return 'The microphone is blocked for this page. Allow it in the browser to talk with Kara.';
  if (name === 'NotFoundError') return 'No microphone was found.';
  return 'Kara could not be reached. Try again in a moment.';
}
