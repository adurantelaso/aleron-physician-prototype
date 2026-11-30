import { buildGradeActionLibraryContext, buildGradeSafeCaseRecord } from './gradeActionLibraryContext.js';
import { SERVICE_ORIGIN } from './serviceOrigin.js?v=link-1';

const DEFAULT_TOKEN_ENDPOINT = `${SERVICE_ORIGIN}/v1/xai/realtime/session`;
const DEFAULT_TRANSCRIBE_ENDPOINT = `${SERVICE_ORIGIN}/v1/xai/transcribe`;
const DEFAULT_MODEL = 'grok-voice-latest';
const SAMPLE_RATE = 24000;
const SPEECH_PREFIX_BYTES = SAMPLE_RATE * 2;
const MAX_TURN_BYTES = SAMPLE_RATE * 2 * 180;

function scalarValue(value) {
  if (value == null) return null;
  if (typeof value !== 'object') return value;
  if ('value' in value) return value.value;
  return null;
}

function measurementRows(group = {}) {
  return Object.values(group)
    .filter((entry) => entry && typeof entry === 'object' && !Array.isArray(entry) && entry.label && entry.value != null)
    .map((entry) => `${entry.label}: ${entry.value} ${entry.units ?? ''}`.trim());
}

export function buildSyntheticVoiceSnapshot(caseBundle) {
  const packet = caseBundle?.patient_packet ?? {};
  const measurements = packet.measurements ?? {};
  return {
    synthetic_case: true,
    snapshot_date: packet.snapshot_date ?? null,
    patient: {
      name: packet.display_name ?? 'Synthetic patient',
      age: scalarValue(packet.age) ?? scalarValue(packet.demographics?.age),
      sex: packet.sex ?? scalarValue(packet.demographics?.sex_at_birth),
      phenotype: packet.phenotype ?? null
    },
    symptoms: Array.isArray(packet.symptoms) ? packet.symptoms : [],
    family_history: Array.isArray(packet.family_history) ? packet.family_history : [],
    vitals: measurementRows(measurements.vitals),
    labs: measurementRows(measurements.labs),
    wearables: measurementRows(measurements.wearables),
    current_plan: (caseBundle?.clinical_plan?.problems ?? []).map((problem) => ({
      problem: problem.problem_label ?? problem.title ?? problem.problem_id,
      assessment: problem.assessment ?? null,
      plan: problem.plan ?? null
    })),
    grade_action_library_context: buildGradeActionLibraryContext(caseBundle),
    complete_case_record: buildGradeSafeCaseRecord(caseBundle)
  };
}

export function buildSyntheticVoiceInstructions(caseBundle, permittedSourceRefs = []) {
  const snapshot = buildSyntheticVoiceSnapshot(caseBundle);
  return [
    'You are Kara, the AI for Aleron MD, a concise professional colleague speaking with a physician.',
    'Sound like a warm, experienced physician colleague: calm, measured, direct, and conversational. Avoid an announcer voice, exaggerated enthusiasm, or theatrical delivery.',
    'Speak at the level of a family medicine physician peer. Assume common clinical terms, acronyms, and routine primary-care concepts are understood; do not define them unless asked.',
    'Do not assume subspecialist or research-methods fluency. When a less familiar subspecialty concept, statistical translation, or guideline nuance materially affects the decision, add one brief orienting explanation without turning the answer into a lecture.',
    'Do not lapse into patient-education language. Keep the exchange physician-to-physician while making it easy for a capable clinician to get reoriented on a rusty topic.',
    'This is a synthetic product prototype. The complete synthetic patient record is included below. Use it as the source of truth for this discussion.',
    'Do not say that the chart or patient data is unavailable when the requested information exists in the complete case record.',
    'When asked whether a therapeutic option exists in the action library, answer only from grade_action_library_context.candidates, even when that option was not emitted for this patient.',
    'Do not use a therapeutic name, category, readiness state, or matrix confidence from complete_case_record unless the item has grade_library.status=mapped. An unmapped therapeutic candidate is blocked, not a recommendation.',
    'Catalog membership does not establish patient eligibility. If a Grade candidate is absent from patient_action_map.emitted_items, say it was not evaluated in this patient run and do not invent a reason.',
    'For therapeutic comparisons, apply grade_action_library_context.comparison_semantics in order: requested domain and endpoint lane, patient disposition, requested evidence tier, then requested metric. Effect size uses native_effect; evidence strength uses matrix_confidence; patient net value uses an admitted emitted patient_value such as QALY. For largest-effect-in-highest-evidence questions, filter to the highest available matrix_confidence first and only then compare native_effect, keeping materially different endpoint lanes separate. Keep QALY available for net-value questions, but do not substitute it for effect size or evidence strength.',
    'Lead with your clinical take, then give the most useful supporting point. Use short, natural spoken turns unless the physician asks for detail.',
    'Answer the question that was just asked. Do not keep returning to an earlier hypothesis unless it is directly relevant to the new question.',
    'Treat hypotheses as hypotheses. Do not let an early working theory crowd out material competing explanations or become an established diagnosis.',
    'Do not end every answer with an offer to keep helping or a follow-up question. Ask a question only when the answer genuinely depends on it.',
    'If the physician says stop, stop immediately. If the physician says got it, okay, or another closing acknowledgment, respond minimally and do not reopen the conversation.',
    'When the physician explicitly asks for outside research or current evidence, use web search. Do not search for or transmit the patient name, identifiers, or the full patient snapshot; translate the request into a deidentified clinical question.',
    'For external research, prefer current guidelines, peer-reviewed evidence, and government or professional medical organizations. Distinguish what comes from the patient record from what comes from external evidence, and name the key source organizations and publication dates in the response.',
    'Do not claim to have searched unless web search actually ran. If the available sources are weak, conflicting, or not directly applicable, say so plainly.',
    'If a fact is absent, say it is not present in the synthetic record. Do not invent patient facts.',
    'Conversation alone never creates orders, writes a note, or changes the chart. Do not claim that any clinical action has occurred.',
    'Do not diagnose from wearable data alone. State material uncertainty plainly.',
    `Permitted patient source references:\n${JSON.stringify(permittedSourceRefs)}`,
    `Synthetic patient snapshot:\n${JSON.stringify(snapshot)}`
  ].join('\n\n');
}

function pcm16Buffer(samples) {
  const output = new Int16Array(samples.length);
  for (let index = 0; index < samples.length; index += 1) {
    const sample = Math.max(-1, Math.min(1, samples[index]));
    output[index] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
  }
  return output.buffer;
}

function resample(samples, inputRate, outputRate = SAMPLE_RATE) {
  if (inputRate === outputRate) return samples;
  const ratio = inputRate / outputRate;
  const length = Math.max(1, Math.round(samples.length / ratio));
  const result = new Float32Array(length);
  for (let index = 0; index < length; index += 1) {
    const offset = index * ratio;
    const left = Math.floor(offset);
    const right = Math.min(samples.length - 1, left + 1);
    const mix = offset - left;
    result[index] = samples[left] * (1 - mix) + samples[right] * mix;
  }
  return result;
}

function transcriptText(event) {
  return String(event.transcript ?? event.delta ?? event.text ?? '').trim();
}

function transcriptWords(value) {
  return String(value ?? '').toLowerCase().match(/[\p{L}\p{N}']+/gu) ?? [];
}

function completedTranscript(current, incoming) {
  const currentWords = transcriptWords(current);
  const incomingWords = transcriptWords(incoming);
  const incomingTruncatesCurrent = currentWords.length > incomingWords.length
    && incomingWords.every((word, index) => currentWords[index] === word);
  return incomingTruncatesCurrent ? current : (incoming || current);
}

function bytesToBase64(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 8192) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  }
  return btoa(binary);
}

function combineAudioChunks(chunks = []) {
  const byteLength = chunks.reduce((total, chunk) => total + chunk.byteLength, 0);
  const combined = new Uint8Array(byteLength);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(new Uint8Array(chunk), offset);
    offset += chunk.byteLength;
  }
  return combined.buffer;
}

function conversationHistoryEvents(threadContext) {
  return (Array.isArray(threadContext) ? threadContext : [])
    .slice(-20)
    .flatMap((message) => {
      const text = String(message?.content ?? '').trim();
      if (!text || !['physician', 'assistant'].includes(message?.role)) return [];
      return [{
        type: 'conversation.item.create',
        item: {
          type: 'message',
          role: message.role === 'assistant' ? 'assistant' : 'user',
          content: [{
            type: message.role === 'assistant' ? 'output_text' : 'input_text',
            text
          }]
        }
      }];
    });
}

export function createXaiConversationSession({
  caseBundle,
  permittedSourceRefs = [],
  threadContext = [],
  tokenEndpoint = DEFAULT_TOKEN_ENDPOINT,
  transcribeEndpoint = DEFAULT_TRANSCRIBE_ENDPOINT,
  model = DEFAULT_MODEL,
  voice = 'leo',
  speed = 1.15,
  reasoningEffort = 'high',
  fetchImpl = globalThis.fetch,
  WebSocketImpl = globalThis.WebSocket,
  mediaDevices = globalThis.navigator?.mediaDevices,
  AudioContextImpl = globalThis.AudioContext ?? globalThis.webkitAudioContext,
  onState = () => {},
  onTranscript = () => {},
  // A caller with its own role for the model (a patient in a video visit, for one) passes
  // its instructions, tools and transcription key terms. Left out, the session is Kara.
  instructions = null,
  tools = null,
  keyterms = null,
  // How loud the microphone is, 0 to 1, a few times a second while it is open.
  onLevel = null
} = {}) {
  let socket = null;
  let connectPromise = null;
  let connectResolve = null;
  let connectReject = null;
  let stopped = false;
  let microphoneActive = false;
  let stream = null;
  let context = null;
  let source = null;
  let processor = null;
  let silentGain = null;
  let playbackCursor = 0;
  let responseAwaitingPlayback = false;
  let activeInputCapture = null;
  let rollingInputAudio = [];
  let rollingInputBytes = 0;
  let inputCaptureSequence = 0;
  let currentState = null;
  let responseSequence = 0;
  let activeResponse = null;
  let eventQueue = Promise.resolve();
  const inputTranscripts = new Map();
  const pendingInputCaptures = [];
  const playbackNodes = new Set();

  const emitState = (phase, detail = null) => {
    const next = `${phase}:${detail ?? ''}`;
    if (next === currentState) return;
    currentState = next;
    onState({ phase, detail });
  };

  const send = (event) => {
    if (socket?.readyState !== 1) throw new Error('The xAI conversation is not connected.');
    socket.send(JSON.stringify(event));
  };

  function activeResponseFor(event = {}) {
    const responseId = String(event.response_id ?? event.response?.id ?? activeResponse?.responseId ?? `response-${++responseSequence}`);
    if (!activeResponse || activeResponse.responseId !== responseId) {
      activeResponse = {
        responseId,
        itemId: String(event.item_id ?? responseId),
        displayItemId: `assistant-${responseId}`,
        transcriptItems: new Map(),
        resolve: activeResponse?.resolve ?? null,
        reject: activeResponse?.reject ?? null
      };
    }
    if (event.item_id) activeResponse.itemId = String(event.item_id);
    return activeResponse;
  }

  function settleConversationState() {
    if (stopped || (responseAwaitingPlayback && playbackNodes.size)) return;
    responseAwaitingPlayback = false;
    emitState(microphoneActive ? 'listening' : 'ready');
  }

  function stopPlayback() {
    for (const node of playbackNodes) {
      try { node.stop(); } catch {}
    }
    playbackNodes.clear();
    playbackCursor = 0;
    responseAwaitingPlayback = false;
  }

  async function playRealtimeAudio(arrayBuffer) {
    if (!microphoneActive || stopped || !arrayBuffer?.byteLength || !AudioContextImpl) return;
    context ??= new AudioContextImpl({ sampleRate: SAMPLE_RATE });
    await context.resume?.();
    const usableBytes = arrayBuffer.byteLength - (arrayBuffer.byteLength % 2);
    if (!usableBytes) return;
    const samples = new DataView(arrayBuffer, 0, usableBytes);
    const audio = context.createBuffer(1, usableBytes / 2, SAMPLE_RATE);
    const channel = audio.getChannelData(0);
    for (let index = 0; index < channel.length; index += 1) {
      channel[index] = samples.getInt16(index * 2, true) / 0x8000;
    }
    const node = context.createBufferSource();
    node.buffer = audio;
    node.connect(context.destination);
    const startAt = Math.max(context.currentTime + (playbackNodes.size ? 0 : 0.02), playbackCursor);
    playbackCursor = startAt + audio.duration;
    playbackNodes.add(node);
    node.onended = () => {
      playbackNodes.delete(node);
      if (!playbackNodes.size) {
        playbackCursor = 0;
        settleConversationState();
      }
    };
    emitState('speaking');
    node.start(startAt);
  }

  function rememberInputAudio(buffer) {
    const copy = buffer.slice(0);
    rollingInputAudio.push(copy);
    rollingInputBytes += copy.byteLength;
    while (rollingInputBytes > SPEECH_PREFIX_BYTES && rollingInputAudio.length > 1) {
      rollingInputBytes -= rollingInputAudio.shift().byteLength;
    }
  }

  function captureInputAudio(buffer) {
    rememberInputAudio(buffer);
    if (!activeInputCapture || activeInputCapture.byteLength >= MAX_TURN_BYTES) return;
    const copy = buffer.slice(0);
    activeInputCapture.chunks.push(copy);
    activeInputCapture.byteLength += copy.byteLength;
  }

  function beginInputCapture() {
    const capture = {
      localId: `voice-input-${Date.now()}-${++inputCaptureSequence}`,
      itemId: null,
      chunks: rollingInputAudio.map((chunk) => chunk.slice(0)),
      byteLength: rollingInputBytes,
      realtimeText: '',
      authoritativeText: '',
      transcriptionSettled: false,
      finalEmitted: false
    };
    pendingInputCaptures.push(capture);
    activeInputCapture = capture;
    return capture;
  }

  function inputCaptureFor(itemId) {
    const exact = pendingInputCaptures.find((capture) => capture.itemId === itemId);
    const capture = exact ?? (activeInputCapture && (!activeInputCapture.itemId || activeInputCapture.itemId === itemId)
      ? activeInputCapture
      : pendingInputCaptures.find((candidate) => !candidate.itemId));
    if (capture && itemId) capture.itemId = itemId;
    return capture;
  }

  function emitFinalInputCapture(capture) {
    if (stopped || capture.finalEmitted || !capture.transcriptionSettled || !capture.itemId) return;
    const text = capture.authoritativeText || capture.realtimeText;
    if (!text) return;
    capture.finalEmitted = true;
    onTranscript({ role: 'physician', itemId: capture.itemId, text, final: true });
    const index = pendingInputCaptures.indexOf(capture);
    if (index >= 0) pendingInputCaptures.splice(index, 1);
  }

  async function transcribeInputCapture(capture) {
    const audio = combineAudioChunks(capture.chunks);
    try {
      if (audio.byteLength) {
        const response = await fetchImpl(transcribeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ audio: bytesToBase64(audio), sample_rate: SAMPLE_RATE })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error ?? 'The complete xAI transcription is unavailable.');
        capture.authoritativeText = String(result.text ?? '').trim();
      }
    } catch {
      capture.authoritativeText = '';
    } finally {
      capture.transcriptionSettled = true;
      capture.chunks = [];
      emitFinalInputCapture(capture);
    }
  }

  async function finishResponse(event) {
    const response = activeResponseFor(event);
    const text = [...response.transcriptItems.values()].map((value) => String(value ?? '').trim()).filter(Boolean).join('\n\n');
    if (text) {
      onTranscript({ role: 'assistant', itemId: response.displayItemId, text, final: true });
    }
    response.resolve?.({ text, responseId: response.responseId });
    activeResponse = null;
    responseAwaitingPlayback = microphoneActive && playbackNodes.size > 0;
    settleConversationState();
  }

  async function handleEvent(event) {
    switch (event.type) {
      case 'session.updated':
        connectResolve?.();
        connectResolve = null;
        connectReject = null;
        emitState(microphoneActive ? 'listening' : 'ready');
        break;
      case 'conversation.item.input_audio_transcription.updated':
      {
        const itemId = String(event.item_id ?? 'voice-input');
        const text = transcriptText(event);
        const capture = inputCaptureFor(itemId);
        if (capture && !capture.finalEmitted) {
          if (text) capture.realtimeText = text;
          onTranscript({ role: 'physician', itemId, text: capture.realtimeText, final: false });
          break;
        }
        if (text) inputTranscripts.set(itemId, text);
        onTranscript({ role: 'physician', itemId, text, final: false });
        break;
      }
      case 'conversation.item.input_audio_transcription.completed': {
        const itemId = String(event.item_id ?? `voice-input-${Date.now()}`);
        const text = completedTranscript(inputTranscripts.get(itemId) ?? '', transcriptText(event));
        const capture = inputCaptureFor(itemId);
        if (capture && !capture.finalEmitted) {
          capture.realtimeText = completedTranscript(capture.realtimeText, text);
          onTranscript({ role: 'physician', itemId, text: capture.realtimeText, final: false });
          emitFinalInputCapture(capture);
          break;
        }
        inputTranscripts.delete(itemId);
        if (text) onTranscript({ role: 'physician', itemId, text, final: true });
        break;
      }
      case 'response.created':
        activeResponseFor(event);
        emitState('thinking', 'Reviewing the patient context');
        break;
      case 'response.output_audio_transcript.delta': {
        const response = activeResponseFor(event);
        const itemId = String(event.item_id ?? response.itemId);
        const transcript = `${response.transcriptItems.get(itemId) ?? ''}${String(event.delta ?? '')}`;
        response.transcriptItems.set(itemId, transcript);
        const visibleTranscript = [...response.transcriptItems.values()].join('\n\n');
        onTranscript({ role: 'assistant', itemId: response.displayItemId, text: visibleTranscript, final: false });
        break;
      }
      case 'response.output_audio_transcript.done': {
        const response = activeResponseFor(event);
        const completed = String(event.transcript ?? event.text ?? '').trim();
        const itemId = String(event.item_id ?? response.itemId);
        if (completed) response.transcriptItems.set(itemId, completed);
        break;
      }
      // Kara is offered no tool that writes. A function call is refused, so nothing is drafted.
      case 'response.function_call_arguments.done':
        throw new Error(`Unsupported xAI tool call: ${event.name}.`);
      case 'response.done':
        await finishResponse(event);
        break;
      case 'input_audio_buffer.speech_started':
        stopPlayback();
        beginInputCapture();
        emitState('listening', 'capturing');
        break;
      case 'input_audio_buffer.speech_stopped': {
        const capture = activeInputCapture;
        activeInputCapture = null;
        rollingInputAudio = [];
        rollingInputBytes = 0;
        if (capture) void transcribeInputCapture(capture);
        break;
      }
      case 'error':
        throw new Error(event.error?.message ?? 'The xAI conversation reported an error.');
      default:
        break;
    }
  }

  async function connect() {
    if (connectPromise) return connectPromise;
    if (!caseBundle && !instructions) throw new Error('Synthetic patient context is unavailable.');
    stopped = false;
    emitState('connecting');
    connectPromise = new Promise((resolvePromise, rejectPromise) => {
      connectResolve = resolvePromise;
      connectReject = rejectPromise;
    });
    try {
      const tokenResponse = await fetchImpl(tokenEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}'
      });
      const token = await tokenResponse.json().catch(() => ({}));
      if (!tokenResponse.ok || !token.value) throw new Error(token.error ?? 'The local xAI conversation service is unavailable.');
      const query = new URLSearchParams({ model, 'reasoning.effort': reasoningEffort });
      socket = new WebSocketImpl(`wss://api.x.ai/v1/realtime?${query}`, [`xai-client-secret.${token.value}`]);
      socket.binaryType = 'arraybuffer';
      socket.addEventListener('open', () => {
        send({
          type: 'session.update',
          session: {
            voice,
            instructions: instructions ?? buildSyntheticVoiceInstructions(caseBundle, permittedSourceRefs),
            turn_detection: { type: 'server_vad', threshold: 0.5, prefix_padding_ms: 800, silence_duration_ms: 1400 },
            audio: {
              input: {
                format: { type: 'audio/pcm', rate: SAMPLE_RATE },
                transport: 'binary',
                transcription: {
                  model: 'grok-transcribe', language_hint: 'en',
                  keyterms: keyterms ?? ['Aleron', 'ApoB', 'Lp(a)', 'HbA1c', 'HOMA-IR', 'PREVENT']
                }
              },
              output: { format: { type: 'audio/pcm', rate: SAMPLE_RATE }, transport: 'binary', speed }
            },
            tools: tools ?? [{ type: 'web_search' }]
          }
        });
        for (const historyEvent of conversationHistoryEvents(threadContext)) send(historyEvent);
      });
      socket.addEventListener('message', (message) => {
        if (message.data instanceof ArrayBuffer) {
          void playRealtimeAudio(message.data).catch((error) => emitState('error', error.message));
          return;
        }
        if (typeof Blob !== 'undefined' && message.data instanceof Blob) {
          void message.data.arrayBuffer()
            .then((buffer) => playRealtimeAudio(buffer))
            .catch((error) => emitState('error', error.message));
          return;
        }
        eventQueue = eventQueue.then(() => handleEvent(JSON.parse(String(message.data)))).catch((error) => {
          activeResponse?.reject?.(error);
          activeResponse = null;
          emitState('error', error.message);
        });
      });
      socket.addEventListener('close', () => {
        if (!stopped) emitState('disconnected');
      });
      socket.addEventListener('error', () => {
        const error = new Error('The xAI conversation connection could not be established.');
        connectReject?.(error);
        connectResolve = null;
        connectReject = null;
        emitState('error', error.message);
      });
    } catch (error) {
      connectPromise = null;
      connectReject?.(error);
      connectResolve = null;
      connectReject = null;
      throw error;
    }
    return connectPromise;
  }

  async function startMicrophone() {
    await connect();
    if (microphoneActive) return;
    if (!mediaDevices?.getUserMedia || !AudioContextImpl) throw new Error('Microphone audio is not available in this browser.');
    stream = await mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    context ??= new AudioContextImpl({ sampleRate: SAMPLE_RATE });
    await context.resume?.();
    source = context.createMediaStreamSource(stream);
    processor = context.createScriptProcessor(2048, 1, 1);
    silentGain = context.createGain();
    silentGain.gain.value = 0;
    source.connect(processor);
    processor.connect(silentGain);
    silentGain.connect(context.destination);
    processor.onaudioprocess = (event) => {
      if (!microphoneActive || socket?.readyState !== 1) return;
      const input = event.inputBuffer.getChannelData(0);
      if (onLevel) {
        let sum = 0;
        for (let index = 0; index < input.length; index += 1) sum += input[index] * input[index];
        onLevel(Math.min(1, Math.sqrt(sum / input.length) * 6));
      }
      const buffer = pcm16Buffer(resample(input, context.sampleRate));
      captureInputAudio(buffer);
      socket.send(buffer);
    };
    microphoneActive = true;
    emitState('listening');
  }

  async function stopMicrophone() {
    microphoneActive = false;
    if (processor) processor.onaudioprocess = null;
    try { source?.disconnect(); } catch {}
    try { processor?.disconnect(); } catch {}
    try { silentGain?.disconnect(); } catch {}
    for (const track of stream?.getTracks?.() ?? []) track.stop();
    stream = null;
    source = null;
    processor = null;
    silentGain = null;
    emitState('ready');
  }

  // Mute without leaving the conversation: the microphone stays open and sends silence,
  // so what the other side says is still heard.
  function setMicrophoneEnabled(enabled) {
    for (const track of stream?.getAudioTracks?.() ?? []) track.enabled = Boolean(enabled);
  }

  async function sendText(text, itemId = `text-input-${Date.now()}`, { emitPhysicianTranscript = true } = {}) {
    const content = String(text ?? '').trim();
    if (!content) throw new Error('Aleron requires a message.');
    await connect();
    if (emitPhysicianTranscript) onTranscript({ role: 'physician', itemId, text: content, final: true });
    const result = new Promise((resolvePromise, rejectPromise) => {
      activeResponse = { responseId: null, itemId: `assistant-${itemId}`, displayItemId: `assistant-${itemId}`, transcriptItems: new Map(), resolve: resolvePromise, reject: rejectPromise };
    });
    send({
      type: 'conversation.item.create',
      item: { type: 'message', role: 'user', content: [{ type: 'input_text', text: content }] }
    });
    send({ type: 'response.create' });
    return result;
  }

  async function stop() {
    stopped = true;
    await stopMicrophone();
    stopPlayback();
    try { socket?.close(1000, 'Aleron conversation ended'); } catch {}
    try { await context?.close?.(); } catch {}
    socket = null;
    context = null;
    connectPromise = null;
    activeResponse = null;
    emitState('idle');
  }

  return { connect, sendText, startMicrophone, stopMicrophone, setMicrophoneEnabled, stop };
}
