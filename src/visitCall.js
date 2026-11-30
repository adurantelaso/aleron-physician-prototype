// Video visit: the call a physician joins from the schedule, and the scribe that listens.
//
// Design brief: This surface is for a physician in a video visit who is also reading the
// chart. The one thing it must answer first is whether the visit is connected and the
// scribe is listening. It must never read as a second chart: it carries the call, the
// words said and the note drafted from them, and nothing else.
//
// The patient on the other end is a speech-to-speech model given the patient's record:
// GPT Live unless the visit is opened with the earlier Grok voice. The scribe is a second
// model that reads the finished transcript lines and drafts the note, with the orders signed
// in the visit and the chart's results beside them so the note can name what was spoken
// about as a physician charts it. Neither is told the physician's name.

import { buildSyntheticVoiceSnapshot, createXaiConversationSession } from './xaiVoiceProvider.js?v=xai-unified-v9';
import { createGptLiveSession } from './gptLiveSession.js?v=live-4';
import { SERVICE_ORIGIN } from './serviceOrigin.js?v=link-1';
import { intakeBackground, intakeReported } from './intakeHistory.js?v=intake-1';
import { longDay } from './dates.js?v=dates-1';
import { orderInstructions, orderWhenWords } from './ordering.js?v=amd-1';

// Which model speaks for the patient, and the voice each one uses for a man or a woman.
export const VISIT_VOICES = {
  live: { open: createGptLiveSession, man: 'cedar', woman: 'marin' },
  grok: { open: createXaiConversationSession, man: 'rex', woman: 'ara' }
};
export const DEFAULT_VISIT_VOICE = 'live';

const SCRIBE_ENDPOINT = `${SERVICE_ORIGIN}/v1/scribe/note`;
// What the patient model is told when the call connects, so that it speaks first the way
// a patient waiting in a video room does. It is never shown.
export const VISIT_CONNECTED_CUE = '(The video visit has just connected and your doctor has joined.)';
// The scribe redrafts once the conversation has been quiet this long after new lines.
export const SCRIBE_QUIET_MS = 6000;
// A draft that fails is tried again, this many times in a row at most.
export const SCRIBE_TRIES = 3;
// The camera and the microphone, asked for as the call asks for them: the camera here, the
// microphone as the live voice opens it (gptLiveSession.js).
export const CAMERA_CONSTRAINTS = Object.freeze({ video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' } });
export const MICROPHONE_CONSTRAINTS = Object.freeze({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });

// What the camera and microphone check says when the browser gives her one of them or
// neither: which one, in plain words. A device that is not there is said to be missing.
export function deviceProblem({ camera = null, microphone = null } = {}) {
  const missing = (error) => error?.name === 'NotFoundError' || error?.name === 'OverconstrainedError';
  const refused = [camera && !missing(camera) ? 'camera' : '', microphone && !missing(microphone) ? 'microphone' : ''].filter(Boolean);
  const absent = [camera && missing(camera) ? 'camera' : '', microphone && missing(microphone) ? 'microphone' : ''].filter(Boolean);
  return [
    refused.length ? `The browser did not allow the ${refused.join(' and the ')}.` : '',
    absent.length ? `No ${absent.join(' or ')} was found.` : ''
  ].filter(Boolean).join(' ');
}

// How loud the microphone is, from 0 to 1, as she speaks: read from the stream on every
// frame and handed to `onLevel`. Returns the way to stop it.
export function micLevelMeter(stream, {
  AudioContextImpl = globalThis.AudioContext ?? globalThis.webkitAudioContext,
  frame = globalThis.requestAnimationFrame?.bind(globalThis),
  cancel = globalThis.cancelAnimationFrame?.bind(globalThis),
  onLevel = () => {}
} = {}) {
  if (!stream || !AudioContextImpl || !frame) return () => {};
  let context = null;
  let ticket = null;
  try {
    context = new AudioContextImpl();
    const analyser = context.createAnalyser();
    analyser.fftSize = 512;
    context.createMediaStreamSource(stream).connect(analyser);
    const samples = new Float32Array(analyser.fftSize);
    const read = () => {
      analyser.getFloatTimeDomainData(samples);
      let sum = 0;
      for (const sample of samples) sum += sample * sample;
      // Speech sits well under full scale, so the level is lifted to read across the bar.
      onLevel(Math.min(1, Math.sqrt(sum / samples.length) * 4));
      ticket = frame(read);
    };
    void context.resume?.();
    ticket = frame(read);
  } catch {
    try { context?.close?.(); } catch {}
    return () => {};
  }
  return () => {
    if (ticket !== null) cancel?.(ticket);
    ticket = null;
    onLevel(0);
    try { context?.close?.(); } catch {}
  };
}

function intakeInOwnWords(caseBundle) {
  const transcript = caseBundle?.patient_packet?.structured_intake?.sections?.symptomatology?.data?.transcript;
  return typeof transcript === 'string' && transcript.trim() ? transcript.trim() : null;
}

// What the patient answered when they joined, question by question, so that they say the
// same in the visit as they told the intake.
function answeredAtIntake(caseBundle) {
  return intakeReported(intakeBackground(caseBundle?.patient_packet)).map(({ asked, said, reported }) => ({ asked, you_answered: said ?? reported }));
}

// What a patient could know about themselves: who they are, how they feel, their family,
// and the numbers their own devices and results have shown them.
export function patientRecordForPersona(caseBundle) {
  const snapshot = buildSyntheticVoiceSnapshot(caseBundle);
  return {
    name: snapshot.patient.name,
    age: snapshot.patient.age,
    sex: snapshot.patient.sex,
    symptoms: snapshot.symptoms,
    family_history: snapshot.family_history,
    in_your_own_words_at_intake: intakeInOwnWords(caseBundle),
    questions_you_answered_at_intake: answeredAtIntake(caseBundle),
    readings_you_have_seen: { vitals: snapshot.vitals, wearables: snapshot.wearables },
    lab_results_on_file: snapshot.labs,
    plan_discussed_so_far: snapshot.current_plan
  };
}

export function patientVoice(caseBundle, provider = DEFAULT_VISIT_VOICE) {
  const voices = VISIT_VOICES[provider] ?? VISIT_VOICES[DEFAULT_VISIT_VOICE];
  const sex = String(buildSyntheticVoiceSnapshot(caseBundle).patient.sex ?? '').toLowerCase();
  return sex.startsWith('f') || sex.startsWith('w') ? voices.woman : voices.man;
}

// What the patient of a test visit knows about herself beyond her chart
// (fixtures/patient_voices.json), or null. It goes to the patient's voice and nowhere else:
// the chart, Kara and the scribe never see it, so the physician learns it only by asking.
const PATIENT_VOICES_URL = new URL('../fixtures/patient_voices.json', import.meta.url);
export async function loadPatientVoice(patientId, fetcher = globalThis.fetch) {
  try {
    const response = await fetcher(PATIENT_VOICES_URL, { cache: 'no-cache' });
    if (!response.ok) return null;
    const voice = (await response.json())?.voices?.[patientId];
    return voice && typeof voice === 'object' && !Array.isArray(voice) ? voice : null;
  } catch {
    return null;
  }
}

// The part of the day where the patient is, so a greeting at seven in the evening is not
// "Morning".
export function partOfDay(now = new Date()) {
  const hour = now.getHours();
  return hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
}

export function buildPatientPersona(caseBundle, visit = {}, now = new Date()) {
  const voice = visit.patient_voice && typeof visit.patient_voice === 'object' ? visit.patient_voice : null;
  // How this patient carries themself is said to the voice outright, as an instruction; the
  // rest of what they know is their life, in the record.
  const { first_meeting: firstMeeting = false, manner: ownManner = '', ...about } = voice ?? {};
  const manner = typeof ownManner === 'string' ? ownManner.trim() : '';
  const record = { ...patientRecordForPersona(caseBundle), ...(voice ? { about_you: about } : {}) };
  const first = String(record.name ?? '').trim().split(/\s+/)[0] || 'the patient';
  const kind = String(visit.visit_type ?? 'visit').toLowerCase();
  // A first meeting: the two have never spoken, and no result is back to talk about.
  const meeting = firstMeeting
    ? ['This is the first time you and this doctor meet. You joined Aleron MD a few days ago and booked this short call to get to know the doctor who will look after you. No test result is back yet, so there are no results to ask about. You do not yet know whether you trust this doctor.']
    : [];
  const life = voice
    ? ['The part of your record called about_you is your life as you know it. The doctor has not seen any of it. Say what is in it only when it comes up or when you are asked, a little at a time, in your own words, and never recite it. What it says about your health is the truth: give those answers if asked, and add nothing to them.']
    : [];
  return [
    `You are ${record.name}, a patient on a video ${kind} with ${firstMeeting ? 'your new physician' : 'your own physician'} at Aleron MD, a preventive medicine practice. You are at home, on your laptop, and it is ${partOfDay(now)} there. Stay ${first} for the whole conversation.`,
    'You are the patient, never the clinician and never an assistant. Do not offer help, do not summarize, do not explain medicine, and do not give advice. If asked something a patient would not know, say you are not sure.',
    ...meeting,
    'Call your doctor "Doctor" or "Doc". You have not been given their name, so never address them by one.',
    `Speak the way a real person does on a video call with ${firstMeeting ? 'a doctor they are meeting for the first time' : 'a doctor they trust'}: plain words, short turns of one to three sentences, no lists and no medical jargon. ${manner ? 'Answer what was asked, and bring your own questions when you have them.' : 'Answer what was asked and then stop. Let the doctor lead.'}`,
    // A member chose Aleron and pays for it, so nobody arrives flat: with no manner of their
    // own they are at ease and interested; with one, it is how they sound from the first word.
    manner
      ? `How you carry yourself: ${manner} Let your pace and emphasis vary the way they do in real conversation. No announcer cadence, no customer-service brightness and no careful enunciation.`
      : 'Sound like yourself at home on a good day: at ease, awake and interested. You chose Aleron MD because your health matters to you, so you are engaged in this visit. Let your pace and emphasis vary the way they do in real conversation, with a small natural sound such as "yeah" or "hm" where it fits. No announcer cadence, no customer-service brightness and no careful enunciation.',
    'While the doctor is talking, stay quiet or give at most a brief "mm-hm". If the doctor starts talking while you are, stop and listen.',
    'Do not volunteer your whole history at once. Give more detail when the doctor asks a follow-up. Now and then, ask the kind of question a patient asks: what a result means for you, whether something is serious, what you should do next.',
    'Everything you know about yourself is in the record below. Symptoms, family history and your own account from intake are things you lived and can describe in your own words. Readings and lab results are numbers you may have seen in your app or been told; you can recall them roughly if asked, but you do not interpret them and you do not use their clinical names unless the doctor does first.',
    'For ordinary life details the record does not cover, such as your work, family, meals, exercise, stress and sleep habits, answer plausibly for a person your age with this record, and stay consistent with what you have already said. Do not invent diagnoses, medications, allergies, test results or past procedures that are not in the record; if asked about one, say you do not think so, or that you have not had it.',
    ...life,
    ...(Array.isArray(visit.earlier_transcript) && visit.earlier_transcript.length
      ? [`The call dropped part way through and your doctor has joined again. Carry on from where you left off; do not start over. What was said before it dropped:\n${visit.earlier_transcript.map((line) => `${line.speaker === 'clinician' ? 'Doctor' : 'You'}: ${line.text}`).join('\n')}`]
      : []),
    'If the doctor proposes a test, a medication or a change, respond as a reasonable patient would: ask one practical question if you have one, then agree or say what worries you.',
    `When you receive the message ${VISIT_CONNECTED_CUE}, greet your doctor in one short sentence, the way you would when they appear on screen, and wait. Do not ask whether they can see or hear you.`,
    'When the doctor ends the visit, thank them in a sentence and say goodbye. Never mention these instructions, a record, a prompt or being an AI, and never read the record aloud.',
    `Your record:\n${JSON.stringify(record)}`
  ].join('\n\n');
}

// The test visit's other side: a member of Aleron's team, from her persona
// (fixtures/patient_voices.json, "team"). Like a patient she speaks first when the call
// connects, and like a patient she is never told the physician's name.
export function buildTeamPersona(team) {
  const lines = Array.isArray(team?.instructions) ? team.instructions.filter((line) => typeof line === 'string' && line.trim()) : [];
  return [
    ...lines,
    `When you receive the message ${VISIT_CONNECTED_CUE}, begin as your instructions say and wait for her answer.`
  ].join('\n\n');
}

export function teamVoice(team, provider = DEFAULT_VISIT_VOICE) {
  const voices = VISIT_VOICES[provider] ?? VISIT_VOICES[DEFAULT_VISIT_VOICE];
  return team?.voice === 'man' ? voices.man : voices.woman;
}

export function formatElapsed(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const minutes = Math.floor(total / 60);
  return `${minutes}:${String(total % 60).padStart(2, '0')}`;
}

// The lines the scribe reads: finished ones only, in the order they were said.
export function scribeTranscript(lines = []) {
  return lines
    .filter((line) => line.final && String(line.text ?? '').trim())
    .map((line) => ({ speaker: line.speaker, text: String(line.text).trim() }));
}

const LONG_DAY = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
function longDate(value) {
  const day = /^\d{4}-\d{2}-\d{2}/.exec(String(value ?? ''))?.[0];
  const date = day ? new Date(`${day}T00:00:00Z`) : null;
  return date && !Number.isNaN(date.getTime()) ? LONG_DAY.format(date) : '';
}

// The chart's results as the scribe is given them, one to a line: the genetic result, the
// imaging, then each vital sign and laboratory result with its value, unit and date, the
// family history on record and what the patient reported at intake. The scribe may use them
// only to name what was spoken about.
export function scribeContext(caseBundle) {
  const packet = caseBundle?.patient_packet ?? {};
  const lines = [];
  const genetics = caseBundle?.genetics_preview;
  if (genetics?.gene && genetics.classification) {
    const variant = [genetics.gene, genetics.coding_variant, genetics.protein_variant].filter(Boolean).join(' ');
    const day = longDate(genetics.report_date);
    lines.push(`Genetic result: ${variant}, ${[genetics.classification, genetics.zygosity].filter(Boolean).join(', ')}${genetics.associated_condition ? `; ${genetics.associated_condition}` : ''}${day ? ` (${day})` : ''}`);
  } else if (genetics?.panel && genetics.result) {
    const day = longDate(genetics.report_date);
    lines.push(`Genetic result: ${genetics.panel}, ${genetics.result}${day ? ` (${day})` : ''}`);
  }
  const calcium = caseBundle?.imaging_preview?.cac;
  if (Number.isFinite(calcium?.total_score)) {
    const day = longDate(calcium.study_date);
    lines.push(`Coronary artery calcium score: ${calcium.total_score} ${calcium.units ?? 'Agatston units'}${day ? ` (${day})` : ''}`);
  }
  for (const group of ['vitals', 'labs']) {
    for (const row of Object.values(packet.measurements?.[group] ?? {})) {
      if (!row || typeof row !== 'object' || row.value === null || row.value === undefined || row.value === '') continue;
      const day = longDate(row.observed_at);
      lines.push(`${row.label ?? row.key}: ${row.value}${row.units ? ` ${row.units}` : ''}${day ? ` (${day})` : ''}`);
    }
  }
  const family = (Array.isArray(packet.family_history) ? packet.family_history : [])
    .map((item) => (typeof item === 'string' ? item : item?.condition)).filter(Boolean);
  if (family.length) lines.push(`Family history on record: ${family.join('; ')}`);
  const background = intakeBackground(packet);
  const day = longDate(background?.completedAt);
  for (const { label, reported } of intakeReported(background)) lines.push(`Reported at intake, ${label.toLowerCase()}: ${reported}${day ? ` (${day})` : ''}`);
  return lines;
}

// When an order for later is wanted, as the scribe is told it: in the physician's own
// words ("in 2 weeks"), so the note does not turn a wish into a calendar date. A follow-up
// is asked for and not yet booked, and says so. An order that kept only its day says that.
function orderTiming(order) {
  const asked = orderWhenWords(order);
  const day = order?.due_at ? longDay(order.due_at) : '';
  if (order?.kind === 'Follow-up visit') return asked || day ? `Wanted ${asked || `by ${day}`}; not yet booked.` : '';
  return asked ? `To be done ${asked}.` : day ? `Due ${day}.` : '';
}

// The orders signed in the visit as the scribe is given them, one to a line, oldest first.
export function scribeOrders(orders = []) {
  return [...orders]
    .sort((a, b) => String(a?.ordered_at ?? '').localeCompare(String(b?.ordered_at ?? '')))
    .map((order) => {
      const what = String(order?.what ?? '').trim().replace(/\.+$/, '');
      if (!what) return '';
      const place = typeof order.pharmacy === 'string' ? order.pharmacy : order.pharmacy?.name ?? order.sent_to ?? '';
      const diagnosis = order.diagnosis?.label ? `${order.diagnosis.code ? `${order.diagnosis.code} ` : ''}${order.diagnosis.label}` : '';
      return [
        `${order.kind ?? 'Order'}: ${what}.`,
        order.directions ? String(order.directions).trim() : '',
        diagnosis ? `For ${diagnosis}.` : '',
        place ? `${order.kind === 'Records request' ? 'Requested from' : 'Sent to'} ${place}.` : '',
        orderTiming(order),
        ...orderInstructions(order).map(({ label, value }) => `${label}: ${value}`),
        order.message ? `${String(order.message).trim().replace(/\.+$/, '')}.` : ''
      ].filter(Boolean).join(' ');
    })
    .filter(Boolean);
}

// One visit, from joining to the drafted note. `onChange` is called with a fresh snapshot
// whenever something a screen would show has changed.
//
// The test visit with Aleron's team runs the same call with its own persona and voice, no
// scribe (`scribe: false`: no transcript kept, no note drafted) and `kind: 'test'`, so the
// panel shows no orders.
export function createVisitCall({
  caseBundle,
  visit = {},
  patientName = 'Patient',
  patientPortrait = null,
  voiceProvider = DEFAULT_VISIT_VOICE,
  // The other side's instructions and voice, when it is not the visit's patient.
  persona = null,
  voice = null,
  scribe = true,
  kind = 'patient',
  // A mock call (mockVisit.js): a scripted visit, said so wherever the visit is shown.
  mock = false,
  scribeEndpoint = SCRIBE_ENDPOINT,
  // The orders signed in this visit so far, as the chart keeps them.
  visitOrders = () => [],
  // A visit rejoined in the same encounter carries on from here: what was said, how long the
  // call ran in seconds, and the scribe's draft so far (encounterRecord.js, rejoinPoint).
  earlier = null,
  createSession = null,
  fetchImpl = globalThis.fetch?.bind(globalThis),
  mediaDevices = globalThis.navigator?.mediaDevices,
  now = () => Date.now(),
  setTimer = globalThis.setTimeout?.bind(globalThis),
  clearTimer = globalThis.clearTimeout?.bind(globalThis),
  onChange = () => {}
} = {}) {
  const call = {
    visitId: visit.visit_id ?? null,
    patientId: visit.patient_id ?? null,
    patientName,
    patientPortrait,
    kind: kind === 'test' ? 'test' : 'patient',
    ...(mock ? { mock: true } : {}),
    ...(scribe === false ? { scribe: false } : {}),
    visitType: visit.visit_type ?? 'Visit',
    visitModality: visit.modality ?? 'video',
    visitDate: longDate(visit.date),
    phase: 'idle', // idle, checking, connecting, live, ended, failed
    error: null,
    startedAt: null,
    endedAt: null,
    muted: false,
    // Whether she is sharing her screen, and what the browser said when it would not.
    sharing: false,
    shareProblem: null,
    patientSpeaking: false,
    lines: [],
    note: null,
    noteState: 'idle', // idle, drafting, ready, failed
    notedThrough: 0
  };
  // Rejoined: the transcript carries on after what was said, the clock after the time
  // already talked, and the scribe drafts again only once something new is said or signed,
  // then from the whole conversation.
  const before = Array.isArray(earlier?.lines) ? earlier.lines.filter((line) => String(line?.text ?? '').trim()) : [];
  const carried = Math.max(0, Math.round(Number(earlier?.seconds) || 0));
  call.lines = before.map((line, index) => ({ id: `earlier:${index}`, speaker: line.speaker === 'clinician' ? 'clinician' : 'patient', text: String(line.text).trim(), final: true, at: Number.isFinite(line.at) ? line.at : 0 }));
  call.notedThrough = scribeTranscript(call.lines).length;
  if (earlier?.draft && typeof earlier.draft === 'object') {
    call.note = { sections: { ...earlier.draft }, summary: typeof earlier.summary === 'string' ? earlier.summary : '', through: call.notedThrough, draft: 0 };
    call.noteState = 'ready';
  }
  if (before.length) call.rejoined = true;
  const provider = VISIT_VOICES[voiceProvider] ? voiceProvider : DEFAULT_VISIT_VOICE;
  const openSession = createSession ?? VISIT_VOICES[provider].open;
  // Where in the call each line was said, when the voice reports it.
  const saidAt = new Map();
  let session = null;
  let camera = null;
  // The microphone opened to check it before joining; the call opens its own.
  let microphone = null;
  // Her shared screen. It stays on her side: nothing of it goes to the voice that plays the
  // patient or to the scribe.
  let screen = null;
  let scribeTimer = null;
  let scribeInFlight = null;
  // What the last draft was made from, how many drafts there have been, and how many in a
  // row have failed.
  let notedOrders = '';
  let drafts = 0;
  let failures = 0;
  const context = scribeContext(caseBundle);
  const packet = caseBundle?.patient_packet ?? {};
  const patient = {
    name: patientName,
    ...(Number.isInteger(packet.age?.value ?? packet.age) ? { age: packet.age?.value ?? packet.age } : {}),
    ...(typeof packet.sex === 'string' ? { sex: packet.sex } : {})
  };
  const signedOrders = () => {
    try {
      return scribeOrders(visitOrders() ?? []);
    } catch {
      return [];
    }
  };
  if (before.length) notedOrders = signedOrders().join('\n');

  const snapshot = () => ({ ...call, lines: call.lines.map((line) => ({ ...line })), camera, microphone });
  const changed = () => onChange(snapshot());
  const secondsIn = () => (call.startedAt ? Math.max(0, Math.round((now() - call.startedAt) / 1000)) : 0);
  const finishedLines = () => call.lines.filter((line) => line.final).length;

  function hear({ role, itemId, text, final, control, startMs }) {
    if (control || call.phase === 'ended') return;
    const said = String(text ?? '').trim();
    if (!said || said === VISIT_CONNECTED_CUE) return;
    const speaker = role === 'physician' ? 'clinician' : 'patient';
    const id = `${speaker}:${itemId}`;
    const line = call.lines.find((candidate) => candidate.id === id);
    if (line) {
      line.text = said;
      line.final = line.final || Boolean(final);
    } else {
      // A line goes where it was said. The words of a question can arrive after the
      // answer to it has begun.
      const timed = Number.isFinite(startMs);
      let index = call.lines.length;
      // A rejoined call's own times start after the time already talked.
      const saidMs = timed ? startMs + carried * 1000 : null;
      if (timed) {
        saidAt.set(id, saidMs);
        while (index > 0 && saidAt.get(call.lines[index - 1].id) > saidMs) index -= 1;
      }
      call.lines.splice(index, 0, { id, speaker, text: said, final: Boolean(final), at: timed ? Math.floor(saidMs / 1000) : secondsIn() });
    }
    if (final) scheduleScribe();
    changed();
  }

  function scheduleScribe() {
    if (!setTimer || call.phase !== 'live' || call.scribe === false) return;
    if (scribeTimer) clearTimer?.(scribeTimer);
    scribeTimer = setTimer(() => {
      scribeTimer = null;
      void draftNote();
    }, SCRIBE_QUIET_MS);
  }

  // Drafts the note from everything said and signed so far. Nothing is asked for when
  // neither has changed since the last draft. A draft that fails is tried again once the
  // conversation is next quiet, a few times at most, and again when the next line is said.
  // `final` asks for the note of record, once the visit has ended: the whole note, drafted
  // again even when nothing has been said since the last draft. `again` drafts once more as
  // the drafts during the visit are made, whether or not anything has changed.
  async function draftNote({ final = false, again = false } = {}) {
    if (scribeInFlight) return scribeInFlight;
    const transcript = scribeTranscript(call.lines);
    const through = transcript.length;
    const orders = signedOrders();
    const ordersKey = orders.join('\n');
    const unchanged = through === call.notedThrough && ordersKey === notedOrders;
    // A visit joined again and ended with nothing new said or signed has its note already.
    const whole = final && (drafts > 0 || !unchanged);
    if (call.scribe === false || !through || (!whole && !again && unchanged) || !fetchImpl) return call.note;
    call.noteState = 'drafting';
    changed();
    scribeInFlight = (async () => {
      try {
        const response = await fetchImpl(scribeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            transcript,
            patient,
            visit: { type: call.visitType, modality: call.visitModality, date: call.visitDate },
            orders,
            context,
            ...(whole ? { final: true } : {})
          })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.sections) throw new Error(result.error ?? 'The note could not be drafted.');
        drafts += 1;
        // The summary for the patient comes back with the note, from the same request.
        call.note = { sections: result.sections, summary: typeof result.summary === 'string' ? result.summary : '', through, draft: drafts };
        call.notedThrough = through;
        notedOrders = ordersKey;
        call.noteState = 'ready';
        failures = 0;
      } catch (error) {
        call.noteState = 'failed';
        failures += 1;
      } finally {
        scribeInFlight = null;
        changed();
      }
      if (call.noteState === 'failed' && failures < SCRIBE_TRIES) scheduleScribe();
      return call.note;
    })();
    return scribeInFlight;
  }

  // An order signed in the visit belongs in the note's plan, so the note is drafted again.
  function ordersChanged() {
    if (call.phase === 'live') scheduleScribe();
  }

  async function openCamera() {
    // The camera opened by the check carries on into the call.
    if (camera) {
      changed();
      return;
    }
    if (!mediaDevices?.getUserMedia) return;
    try {
      camera = await mediaDevices.getUserMedia(CAMERA_CONSTRAINTS);
      if (call.phase === 'ended') closeCamera();
      else changed();
    } catch {
      camera = null;
    }
  }

  function closeCamera() {
    for (const track of camera?.getTracks?.() ?? []) track.stop();
    camera = null;
  }

  function closeMicrophone() {
    for (const track of microphone?.getTracks?.() ?? []) track.stop();
    microphone = null;
  }

  // Before joining: her own picture and her microphone, asked for as the call asks for them.
  // What the browser does not give is said in plain words, and she can join all the same.
  async function check() {
    if (!['idle', 'failed'].includes(call.phase)) return;
    call.phase = 'checking';
    call.error = null;
    changed();
    const ask = async (constraints) => {
      if (!mediaDevices?.getUserMedia) return { error: { name: 'NotAllowedError' } };
      try {
        return { stream: await mediaDevices.getUserMedia(constraints) };
      } catch (error) {
        return { error };
      }
    };
    const [video, audio] = await Promise.all([ask(CAMERA_CONSTRAINTS), ask(MICROPHONE_CONSTRAINTS)]);
    if (call.phase !== 'checking') {
      for (const got of [video, audio]) for (const track of got.stream?.getTracks?.() ?? []) track.stop();
      return;
    }
    camera = video.stream ?? null;
    microphone = audio.stream ?? null;
    call.error = deviceProblem({ camera: video.error ?? null, microphone: audio.error ?? null }) || null;
    changed();
  }

  async function start() {
    if (call.phase === 'connecting' || call.phase === 'live') return;
    // The microphone the check opened is let go: the call asks for its own.
    closeMicrophone();
    call.phase = 'connecting';
    call.error = null;
    changed();
    const mine = openSession({
      caseBundle,
      instructions: persona ?? buildPatientPersona(caseBundle, before.length ? { ...visit, earlier_transcript: scribeTranscript(call.lines.filter((line) => line.id.startsWith('earlier:'))) } : visit),
      tools: [],
      keyterms: (persona ? ['Aleron'] : ['Aleron', call.patientName.split(/\s+/)[0]]).filter(Boolean),
      voice: voice ?? patientVoice(caseBundle, provider),
      speed: 1,
      onTranscript: hear,
      onState: ({ phase }) => {
        if (session !== mine || call.phase === 'ended' || call.phase === 'failed') return;
        if (phase === 'error' || phase === 'disconnected') {
          if (call.phase === 'connecting') {
            void fail(mine);
          } else if (call.phase === 'live') {
            call.error = 'The visit lost its connection.';
            call.patientSpeaking = false;
            changed();
          }
          return;
        }
        const speaking = phase === 'speaking';
        if (speaking !== call.patientSpeaking) {
          call.patientSpeaking = speaking;
          changed();
        }
      }
    });
    session = mine;
    try {
      await mine.startMicrophone();
      if (session !== mine || call.phase !== 'connecting') return;
      call.phase = 'live';
      call.startedAt = now() - carried * 1000;
      changed();
      void openCamera();
      mine.sendText(VISIT_CONNECTED_CUE, `connected-${call.startedAt}`, { emitPhysicianTranscript: false })?.catch?.(() => {});
    } catch (error) {
      await fail(mine, error);
    }
  }

  // A visit that never connected says why in the physician's terms: the microphone was
  // refused, or the other end could not be reached.
  async function fail(mine, error = null) {
    if (session !== mine || call.phase !== 'connecting') return;
    const refused = error?.name === 'NotAllowedError' || /denied|not allowed|permission/i.test(String(error?.message ?? ''));
    call.phase = 'failed';
    call.error = refused ? 'Allow the microphone to join the visit.' : 'The visit could not connect.';
    session = null;
    changed();
    try { await mine?.stop?.(); } catch {}
  }

  function stopSharing() {
    const shared = screen;
    screen = null;
    for (const track of shared?.getTracks?.() ?? []) track.stop();
    if (!call.sharing) return;
    call.sharing = false;
    changed();
  }

  // Sharing her screen during the visit, and stopping it: from the control, from the
  // browser's own stop, or by ending the visit. A browser that will not share says so and
  // the visit carries on.
  async function toggleShare() {
    if (call.phase !== 'live') return;
    if (call.sharing || screen) {
      stopSharing();
      return;
    }
    call.shareProblem = null;
    if (!mediaDevices?.getDisplayMedia) {
      call.shareProblem = 'This browser cannot share your screen.';
      changed();
      return;
    }
    try {
      const shared = await mediaDevices.getDisplayMedia({ video: true, audio: false });
      if (call.phase !== 'live') {
        for (const track of shared?.getTracks?.() ?? []) track.stop();
        return;
      }
      screen = shared;
      for (const track of shared?.getVideoTracks?.() ?? shared?.getTracks?.() ?? []) {
        track.addEventListener?.('ended', () => { if (screen === shared) stopSharing(); });
      }
      call.sharing = true;
    } catch (error) {
      const refused = error?.name === 'NotAllowedError' || error?.name === 'AbortError';
      call.shareProblem = refused ? 'Your screen was not shared.' : 'This browser cannot share your screen.';
    }
    changed();
  }

  function toggleMute() {
    if (call.phase !== 'live') return;
    call.muted = !call.muted;
    session?.setMicrophoneEnabled?.(!call.muted);
    changed();
  }

  // Ending the visit closes the call, then asks the scribe for the note one last time
  // over everything that was said and signed.
  async function end() {
    if (call.phase === 'ended' || call.phase === 'idle') return call.note;
    // A check that is closed before joining leaves nothing open and nothing on record.
    if (call.phase === 'checking') {
      closeCamera();
      closeMicrophone();
      call.phase = 'idle';
      call.error = null;
      changed();
      return call.note;
    }
    const wasLive = call.phase === 'live';
    call.phase = 'ended';
    call.endedAt = now();
    call.patientSpeaking = false;
    if (scribeTimer) clearTimer?.(scribeTimer);
    scribeTimer = null;
    for (const line of call.lines) line.final = true;
    closeCamera();
    stopSharing();
    changed();
    try { await session?.stop?.(); } catch {}
    session = null;
    if (!wasLive || call.scribe === false) return call.note;
    if (scribeInFlight) await scribeInFlight;
    // The last draft is the one the note starts from, so a failure is tried again at once.
    failures = 0;
    // The note of record is asked for once. If it cannot be had, the note is the draft as
    // the visit's drafts are made, brought up to the visit's end and tried a few times.
    await draftNote({ final: true });
    while (call.noteState === 'failed' && failures < SCRIBE_TRIES) await draftNote({ again: true });
    return call.note;
  }

  return { snapshot, check, start, toggleMute, toggleShare, end, draftNote, ordersChanged };
}
