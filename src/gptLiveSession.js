// The patient's voice over GPT Live. One WebRTC connection carries the physician's
// microphone up and the patient's voice down, and both sides' words arrive as text on a
// data channel beside the audio. The local voice service opens the session, so the API
// key never reaches the browser.
//
// The session has the same shape as the other voice sessions in this app: it is started
// with `startMicrophone`, told things with `sendText`, muted with `setMicrophoneEnabled`
// and closed with `stop`, and it reports through `onTranscript` and `onState`.

import { SERVICE_ORIGIN } from './serviceOrigin.js?v=link-1';

export const GPT_LIVE_ENDPOINT = `${SERVICE_ORIGIN}/v1/openai/live/session`;
// A speaker's line is finished once nothing more has been heard from them for this long.
export const LINE_QUIET_MS = 1200;
// Something this short said while the other person is talking is a listening sound, such
// as "mm-hm" or "right", and does not break their sentence in two.
export const LISTENING_WORDS = 2;
// How long the far end may be silent before it stops counting as speaking.
export const SPEAKING_HOLD_MS = 400;
const ICE_WAIT_MS = 5000;
const START_WAIT_MS = 25000;
const CLOSE_DRAIN_MS = 1500;
const METER_EVERY_MS = 80;
// Distance from the midpoint of an 8-bit sample at which the far end counts as audible.
const AUDIBLE_LEVEL = 6;
// The provider takes appended text in pieces of under 500 tokens; bytes are an upper bound.
const APPEND_BYTES = 480;

const ROLE_BY_EVENT = {
  'session.input_transcript.delta': 'physician',
  'session.output_transcript.delta': 'assistant'
};

function chunksOf(text, limit = APPEND_BYTES) {
  const encoder = new TextEncoder();
  const chunks = [];
  let chunk = '';
  for (const character of String(text ?? '')) {
    if (chunk && encoder.encode(chunk + character).length > limit) {
      chunks.push(chunk);
      chunk = '';
    }
    chunk += character;
  }
  if (chunk) chunks.push(chunk);
  return chunks;
}

export function createGptLiveSession({
  instructions,
  voice = 'cedar',
  endpoint = GPT_LIVE_ENDPOINT,
  onTranscript = () => {},
  onState = () => {},
  fetchImpl = globalThis.fetch?.bind(globalThis),
  mediaDevices = globalThis.navigator?.mediaDevices,
  RTCPeerConnectionImpl = globalThis.RTCPeerConnection,
  AudioImpl = globalThis.Audio,
  AudioContextImpl = globalThis.AudioContext ?? globalThis.webkitAudioContext,
  now = () => Date.now(),
  setTimer = globalThis.setTimeout?.bind(globalThis),
  clearTimer = globalThis.clearTimeout?.bind(globalThis),
  setRepeating = globalThis.setInterval?.bind(globalThis),
  clearRepeating = globalThis.clearInterval?.bind(globalThis),
  newId = () => globalThis.crypto?.randomUUID?.() ?? `event-${Math.random().toString(36).slice(2)}`
} = {}) {
  let stream = null;
  let peer = null;
  let channel = null;
  let audio = null;
  let context = null;
  let meter = null;
  let startTimer = null;
  let started = false;
  let stopped = false;
  let speaking = false;
  let lastSoundAt = 0;
  let lineCount = 0;
  let settleStart = null;
  // The line each speaker is in the middle of, and each speaker's latest line, open or not.
  const open = { physician: null, assistant: null };
  const latest = { physician: null, assistant: null };
  const words = (text) => text.trim().split(/\s+/).filter(Boolean).length;

  const state = (phase) => { if (!stopped) onState({ phase }); };

  function send(event) {
    if (stopped || channel?.readyState !== 'open') return false;
    channel.send(JSON.stringify(event));
    return true;
  }

  function finish(role) {
    const line = open[role];
    if (!line) return;
    if (line.timer) clearTimer?.(line.timer);
    open[role] = null;
    if (line.text.trim()) onTranscript({ role, itemId: line.id, text: line.text.trim(), final: true, startMs: line.startMs });
  }

  // Words arrive a few at a time, each stamped with where it falls in the call. A speaker
  // keeps adding to one line until the other person has said something in between, and a
  // listening sound does not count as something.
  function hear(role, event) {
    const delta = typeof event.delta === 'string' ? event.delta : '';
    if (!delta) return;
    const between = latest[role === 'physician' ? 'assistant' : 'physician'];
    const at = Number.isFinite(event.start_ms) ? event.start_ms : Number.isFinite(event.end_ms) ? event.end_ms : null;
    let line = open[role];
    if (line && at !== null && line.startMs !== null && between && between.startMs !== null
      && between.startMs > line.startMs && between.startMs <= at && words(between.text) > LISTENING_WORDS) {
      finish(role);
      line = null;
    }
    if (!line) {
      lineCount += 1;
      line = open[role] = latest[role] = { id: `live-${lineCount}`, text: '', startMs: at, timer: null };
    }
    line.text += delta;
    if (line.text.trim()) onTranscript({ role, itemId: line.id, text: line.text.trim(), final: false, startMs: line.startMs });
    if (line.timer) clearTimer?.(line.timer);
    line.timer = setTimer?.(() => finish(role), LINE_QUIET_MS) ?? null;
  }

  // The words run ahead of the sound, so whether the patient is speaking is read from
  // the sound itself.
  function listenForSound(remote) {
    if (!context || !setRepeating || meter) return;
    let analyser;
    try {
      analyser = context.createAnalyser();
      analyser.fftSize = 512;
      context.createMediaStreamSource(remote).connect(analyser);
    } catch {
      return;
    }
    const samples = new Uint8Array(analyser.fftSize);
    meter = setRepeating(() => {
      analyser.getByteTimeDomainData(samples);
      if (samples.some((sample) => Math.abs(sample - 128) > AUDIBLE_LEVEL)) lastSoundAt = now();
      const audible = now() - lastSoundAt < SPEAKING_HOLD_MS;
      if (audible === speaking) return;
      speaking = audible;
      state(speaking ? 'speaking' : 'listening');
    }, METER_EVERY_MS);
  }

  function receive(event) {
    if (stopped) return;
    const role = ROLE_BY_EVENT[event.type];
    if (role) {
      hear(role, event);
      return;
    }
    if (event.type === 'session.started') {
      started = true;
      if (startTimer) clearTimer?.(startTimer);
      startTimer = null;
      settleStart?.resolve();
      settleStart = null;
      state('listening');
      return;
    }
    if (event.type === 'error' || event.type === 'session.command.failed') {
      // Text appended after a turn has moved on is refused, and that is not a fault.
      if (event.error?.code === 'context_injection_incomplete') return;
      if (!started) failStart(new Error(event.error?.message ?? 'The voice session could not start.'));
      return;
    }
    if (event.type === 'session.closed') disconnected();
  }

  function failStart(error) {
    if (!settleStart) return;
    const { reject } = settleStart;
    settleStart = null;
    if (startTimer) clearTimer?.(startTimer);
    startTimer = null;
    reject(error);
  }

  function disconnected() {
    if (stopped) return;
    if (!started) {
      failStart(new Error('The voice session ended before it started.'));
      return;
    }
    state('disconnected');
  }

  function release() {
    if (meter) clearRepeating?.(meter);
    meter = null;
    if (startTimer) clearTimer?.(startTimer);
    startTimer = null;
    for (const role of ['physician', 'assistant']) {
      if (open[role]?.timer) clearTimer?.(open[role].timer);
      open[role] = null;
    }
    for (const track of stream?.getTracks?.() ?? []) track.stop();
    stream = null;
    if (audio) {
      try { audio.pause?.(); } catch {}
      audio.srcObject = null;
      audio = null;
    }
    try { void context?.close?.()?.catch?.(() => {}); } catch {}
    context = null;
  }

  async function startMicrophone() {
    if (stopped) throw new Error('The voice session was closed.');
    if (!fetchImpl || !RTCPeerConnectionImpl || !mediaDevices?.getUserMedia) {
      throw new Error('This browser cannot open a voice session.');
    }
    try {
      const captured = await mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      if (stopped) {
        for (const track of captured.getTracks()) track.stop();
        throw new Error('The voice session was closed.');
      }
      stream = captured;
      if (AudioContextImpl) {
        try {
          context = new AudioContextImpl();
          void context.resume?.()?.catch?.(() => {});
        } catch {
          context = null;
        }
      }
      peer = new RTCPeerConnectionImpl();
      if (AudioImpl) {
        audio = new AudioImpl();
        audio.autoplay = true;
      }
      peer.ontrack = ({ streams }) => {
        if (stopped || !streams?.[0]) return;
        if (audio) {
          audio.srcObject = streams[0];
          void audio.play?.()?.catch?.(() => {});
        }
        listenForSound(streams[0]);
      };
      peer.onconnectionstatechange = () => {
        if (peer?.connectionState === 'failed') disconnected();
      };
      for (const track of stream.getTracks()) peer.addTrack(track, stream);
      channel = peer.createDataChannel('oai-events');
      channel.onmessage = ({ data }) => {
        let event;
        try { event = JSON.parse(data); } catch { return; }
        receive(event);
      };
      channel.onclose = () => disconnected();

      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);
      if (peer.iceGatheringState !== 'complete') {
        await new Promise((resolve) => {
          let timer = null;
          const done = () => {
            if (peer?.iceGatheringState !== 'complete') return;
            if (timer) clearTimer?.(timer);
            peer.removeEventListener?.('icegatheringstatechange', done);
            resolve();
          };
          timer = setTimer?.(() => {
            peer?.removeEventListener?.('icegatheringstatechange', done);
            resolve();
          }, ICE_WAIT_MS) ?? null;
          peer.addEventListener?.('icegatheringstatechange', done);
        });
      }
      if (stopped) throw new Error('The voice session was closed.');

      const response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sdp: peer.localDescription.sdp, instructions, voice })
      });
      const answer = await response.json().catch(() => ({}));
      if (!response.ok || typeof answer.sdp !== 'string') throw new Error(answer.error ?? 'The voice service did not return a connection.');
      if (stopped) throw new Error('The voice session was closed.');

      // Connected means the far end has said it is ready, not that the offer was taken.
      const ready = new Promise((resolve, reject) => { settleStart = { resolve, reject }; });
      startTimer = setTimer?.(() => failStart(new Error('The voice session did not start.')), START_WAIT_MS) ?? null;
      await peer.setRemoteDescription({ type: 'answer', sdp: answer.sdp });
      await ready;
    } catch (error) {
      // The caller learns why from the rejection itself, such as a refused microphone.
      await stop();
      throw error;
    }
  }

  // Something the patient is told rather than something said aloud to them, such as that
  // the call has connected. The model acts on it at once, in its own words.
  async function sendText(text) {
    const said = String(text ?? '').trim();
    if (!said) return false;
    let sent = false;
    for (const content of chunksOf(said)) {
      sent = send({ type: 'session.commentary.append', event_id: newId(), delegation_id: null, content }) || sent;
    }
    return sent;
  }

  function setMicrophoneEnabled(enabled) {
    for (const track of stream?.getAudioTracks?.() ?? []) track.enabled = Boolean(enabled);
  }

  async function stop() {
    if (stopped) return;
    for (const role of ['physician', 'assistant']) finish(role);
    const closing = channel;
    const closingPeer = peer;
    if (closing?.readyState === 'open') {
      try { closing.send(JSON.stringify({ type: 'session.close' })); } catch {}
    }
    stopped = true;
    failStart(new Error('The voice session was closed.'));
    channel = null;
    peer = null;
    release();
    // The last events are allowed to drain before the connection is cut.
    const cut = () => {
      try { closing?.close?.(); } catch {}
      try { closingPeer?.close?.(); } catch {}
    };
    if (closing?.readyState === 'open' && setTimer) setTimer(cut, CLOSE_DRAIN_MS);
    else cut();
  }

  return { startMicrophone, sendText, setMicrophoneEnabled, stop };
}
