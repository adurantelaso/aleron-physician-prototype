// Kara in a patient's chart: the typed conversation.
//
// She is an agent held by the local service, one session to a topic. The page opens the
// session once with the patient's whole chart record, and after that sends only what the
// physician typed. Her answer comes back as it is written. The service keeps the
// conversation and the key; this module builds the record, speaks to the service and reads
// the frames of a turn.
//
// The record is everything the chart holds for the patient, so she never answers from
// part of it. The physician is never named in it.

import { buildGradeActionLibraryContext, buildGradeSafeCaseRecord } from './gradeActionLibraryContext.js';
import { SERVICE_ORIGIN } from './serviceOrigin.js?v=link-1';

export const KARA_CHART_ENDPOINT = `${SERVICE_ORIGIN}/v1/kara/chart`;
export const KARA_CHART_UNAVAILABLE = 'I could not answer just now. Try again in a moment.';
export const KARA_CHART_CUT_SHORT = 'I was cut off before I finished. Ask again and I will pick it up.';
export const KARA_CHART_WORKING = 'Reading the chart';

function array(value) {
  return Array.isArray(value) ? value : [];
}

// Everything the chart holds for this patient: the whole case record and the action library
// it is read against. The same patient and the same chart always give the same record, word
// for word, so the service can tell when it has changed.
export function buildChartRecord(caseBundle, record = null) {
  if (!caseBundle) return null;
  return {
    patient_record: buildGradeSafeCaseRecord(caseBundle),
    action_library: buildGradeActionLibraryContext(caseBundle),
    // What was done with the patient here: the encounters, notes and orders, tied by ids.
    ...(record && typeof record === 'object' && !Array.isArray(record) ? { record } : {})
  };
}

// What names the patient. A question Kara sends to the evidence search has these taken out.
export function chartIdentifiers(caseBundle) {
  const packet = caseBundle?.patient_packet ?? {};
  return [packet.display_name, packet.code, packet.patient_id ?? caseBundle?.patient_id, packet.packet_id]
    .filter((value) => typeof value === 'string' && value.trim())
    .map((value) => value.trim());
}

// The line that rides on a message: the date and time, and the part of the chart the
// physician has open when the conversation sits beside it. It is kept with the message, so
// the conversation reads the same every time it is sent.
export function chartNote({ now = new Date(), open = null } = {}) {
  const day = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(now);
  const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(now);
  const where = String(open ?? '').replace(/[\[\]\r\n]/g, ' ').replace(/\s+/g, ' ').trim();
  return `[Chart: it is ${day}, ${time}.${where ? ` The physician has ${where} open beside this conversation.` : ''}]`;
}

// A topic's earlier turns, as the service is given them when it opens a session.
export function chartEarlier(messages) {
  return array(messages).flatMap((message) => {
    const text = String(message?.content ?? '').trim();
    if (!text) return [];
    if (message.role === 'physician') return [{ role: 'physician', text, ...(message.note ? { note: message.note } : {}) }];
    if (message.role === 'assistant') return [{ role: 'kara', text, ...(array(message.sources).length ? { sources: message.sources } : {}) }];
    return [];
  });
}

async function* responseFrames(response) {
  const lines = async function* () {
    if (typeof response.body?.getReader !== 'function') {
      yield* String(await response.text()).split('\n');
      return;
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let cut = buffer.indexOf('\n');
      while (cut >= 0) {
        yield buffer.slice(0, cut);
        buffer = buffer.slice(cut + 1);
        cut = buffer.indexOf('\n');
      }
    }
    yield buffer;
  };
  for await (const line of lines()) {
    const text = line.trim();
    if (!text) continue;
    let frame;
    try {
      frame = JSON.parse(text);
    } catch {
      continue;
    }
    if (frame && typeof frame === 'object') yield frame;
  }
}

export function createChartKara({ endpoint = KARA_CHART_ENDPOINT, fetchImpl = globalThis.fetch?.bind(globalThis), retryDelayMs = 600 } = {}) {
  // What the service holds for each session, as far as this page knows: the record it was
  // opened with and how many of the topic's messages it has.
  const opened = new Map();

  function send(path, body) {
    if (!fetchImpl) throw new Error('This browser cannot reach Kara.');
    return fetchImpl(`${endpoint}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body)
    });
  }

  async function failure(response) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(typeof body?.error === 'string' ? body.error : `Kara's service answered ${response.status}.`);
    error.status = response.status;
    return error;
  }

  async function open({ session, recordText, identifiers, earlier, preferences, settingsText }) {
    // The record is sent as the text already built, so what the service keeps is the same
    // text, character for character.
    const head = JSON.stringify({ session, identifiers, earlier, preferences });
    const response = await send('/open', `${head.slice(0, -1)},"record":${recordText}}`);
    if (!response.ok) throw await failure(response);
    const result = await response.json();
    const known = { recordText, settingsText, digest: result.digest, count: earlier.length };
    opened.set(session, known);
    return known;
  }

  // Reads a turn's frames to its end. If the line drops first, it asks for the frames it
  // has not seen: the turn carries on at the service whether or not the page is listening.
  async function read(response, { session, onFrame, turn = null, seq = 0 }) {
    let current = response;
    let turnId = turn;
    let seen = seq;
    for (let attempt = 0; ; attempt += 1) {
      try {
        for await (const frame of responseFrames(current)) {
          if (Number.isInteger(frame.seq)) {
            if (frame.seq <= seen) continue;
            seen = frame.seq;
          }
          if (frame.type === 'turn') turnId = frame.turn;
          onFrame(frame);
          if (frame.type === 'done') return frame;
        }
      } catch {}
      if (!turnId || attempt >= 2) throw new Error('The answer stopped arriving.');
      await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
      current = await send('/follow', { session, turn: turnId, seq: seen });
      if (!current.ok) throw await failure(current);
    }
  }

  // Sends what the physician typed and resolves with the turn's last frame. `earlier` is
  // the topic's messages before this one, and `preferences` is what the physician has set
  // for Kara. The session is opened first when the service does not have it, or has it
  // with another record, another conversation or other settings, so a change to her
  // settings holds from the next message in any topic.
  async function ask({ session, record, identifiers = [], earlier = [], preferences = null, text, note = '', onFrame = () => {} } = {}) {
    if (!record) throw new Error('The chart record is required.');
    const recordText = JSON.stringify(record);
    const settingsText = JSON.stringify(preferences ?? null);
    const opening = { session, recordText, identifiers, earlier, preferences: preferences ?? undefined, settingsText };
    let known = opened.get(session);
    if (!known || known.recordText !== recordText || known.settingsText !== settingsText || known.count !== earlier.length) {
      known = await open(opening);
    }
    let response = await send('/turn', { session, digest: known.digest, text, note });
    if (response.status === 409) {
      known = await open(opening);
      response = await send('/turn', { session, digest: known.digest, text, note });
    }
    if (!response.ok) {
      opened.delete(session);
      throw await failure(response);
    }
    // Whatever happens next, the service now has the physician's message.
    known.count = earlier.length + 1;
    const done = await read(response, { session, onFrame });
    if (done.text) known.count += 1;
    return done;
  }

  // Picks a turn up again, after the page was reloaded while Kara was answering.
  async function follow({ session, turn, seq = 0, onFrame = () => {} } = {}) {
    const response = await send('/follow', { session, turn, seq });
    if (!response.ok) throw await failure(response);
    return read(response, { session, onFrame, turn, seq });
  }

  async function stop(session) {
    try {
      await send('/stop', { session });
    } catch {}
  }

  return { ask, follow, stop };
}
