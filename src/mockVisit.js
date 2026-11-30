// A mock call: a test visit walked end to end without the voice service, a microphone or a
// camera. It stands in for the two outside pieces of a visit (visitCall.js) and nothing else:
// the voice session that plays the patient, which here speaks a script line by line, the
// physician's lines too; and the scribe, which here answers with the note written for that
// script, its plan carrying the orders signed in the visit. The transcript, the visit's
// record, the wrap-up, the note to sign and the orders are the visit's own.
// Scripts live in fixtures/mock_visits.json, one per test patient, written from the chart.

import { SERVICE_ORIGIN } from './serviceOrigin.js?v=link-1';

export const MOCK_VISITS_URL = './fixtures/mock_visits.json';

// Whether the voice service answers, asked once with a short wait.
export async function voiceServiceAnswers(fetcher = globalThis.fetch, waitMs = 1200) {
  const ask = new AbortController();
  const timer = globalThis.setTimeout(() => ask.abort(), waitMs);
  try {
    const response = await fetcher(`${SERVICE_ORIGIN}/v1/kara/options`, { signal: ask.signal, cache: 'no-store' });
    return Boolean(response?.ok);
  } catch {
    return false;
  } finally {
    globalThis.clearTimeout(timer);
  }
}

let scripts = null;
export async function loadMockVisit(patientId, fetcher = globalThis.fetch) {
  try {
    if (!scripts) {
      const response = await fetcher(MOCK_VISITS_URL, { cache: 'no-cache' });
      scripts = response.ok ? (await response.json())?.visits ?? {} : {};
    }
  } catch {
    scripts = {};
  }
  const script = scripts?.[patientId];
  return Array.isArray(script?.lines) && script.lines.length ? script : null;
}

// How long a line takes to say: a beat, then about the pace of speech, within bounds.
export function lineMs(text) {
  return Math.min(6500, 900 + String(text ?? '').length * 38);
}

// The voice session's shape (gptLiveSession.js): startMicrophone connects, onTranscript hears
// each line as it is said (a partial, then the line final), onState says when the patient is
// speaking, and stop ends it. Nothing is asked of the browser.
export function createScriptedSession(script, {
  setTimer = globalThis.setTimeout?.bind(globalThis),
  clearTimer = globalThis.clearTimeout?.bind(globalThis),
  pace = 1
} = {}) {
  return ({ onTranscript = () => {}, onState = () => {} } = {}) => {
    const timers = new Set();
    let stopped = false;
    let clock = 0;
    const later = (ms, fn) => {
      const id = setTimer(() => {
        timers.delete(id);
        if (!stopped) fn();
      }, ms);
      timers.add(id);
    };
    const play = () => {
      script.lines.forEach((line, index) => {
        const text = String(line.text ?? '').trim();
        if (!text) return;
        const role = line.speaker === 'clinician' ? 'physician' : 'patient';
        const startMs = clock;
        const span = lineMs(text) * pace;
        const words = text.split(/\s+/);
        const part = (share) => words.slice(0, Math.max(1, Math.round(words.length * share))).join(' ');
        later(startMs, () => {
          if (role === 'patient') onState({ phase: 'speaking' });
          onTranscript({ role, itemId: `mock-${index}`, text: part(0.4), final: false, startMs });
        });
        later(startMs + span * 0.5, () => onTranscript({ role, itemId: `mock-${index}`, text: part(0.75), final: false, startMs }));
        later(startMs + span, () => {
          onTranscript({ role, itemId: `mock-${index}`, text, final: true, startMs });
          if (role === 'patient') onState({ phase: 'listening' });
        });
        clock = startMs + span + 500 * pace;
      });
    };
    return {
      async startMicrophone() {
        await new Promise((resolve) => setTimer(resolve, 700 * pace));
        if (stopped) throw new Error('The visit was closed.');
        onState({ phase: 'listening' });
        play();
      },
      async sendText() {},
      setMicrophoneEnabled() {},
      async stop() {
        stopped = true;
        for (const id of timers) clearTimer?.(id);
        timers.clear();
        onState({ phase: 'disconnected' });
      }
    };
  };
}

// The scribe's answer (POST /v1/scribe/note): the note written for the script, its plan
// ending with the orders signed in the visit, and the summary for the patient.
export function scriptedScribe(script) {
  return async (_url, options = {}) => {
    let orders = [];
    try {
      orders = JSON.parse(options.body ?? '{}').orders ?? [];
    } catch {}
    const sections = { ...script.note };
    if (orders.length) sections.plan = `${sections.plan ?? ''}\n\nOrders signed in this visit:\n${orders.map((order) => `- ${order}`).join('\n')}`.trim();
    await new Promise((resolve) => globalThis.setTimeout(resolve, 900));
    return { ok: true, status: 200, json: async () => ({ sections, summary: script.summary ?? '' }) };
  };
}
