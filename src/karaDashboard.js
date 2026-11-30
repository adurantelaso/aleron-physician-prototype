// Kara on the physician's dashboard. The landing page is hers: the brief, the day's
// research, and a line to ask her about any of it. She answers from the record this module
// builds and from nothing else. The local voice service holds the key and calls the model.
//
// A dashboard conversation stays on the dashboard: it lasts the day and is not filed in
// any patient's chart. The chart has its own Kara, who speaks about that patient.

import { SERVICE_ORIGIN } from './serviceOrigin.js?v=link-1';

export const KARA_ASK_ENDPOINT = `${SERVICE_ORIGIN}/v1/kara/ask`;
export const KARA_UNAVAILABLE = 'I could not answer just now. Try again in a moment.';

// As many findings as the page shows, so she can speak about each one a physician sees.
export const KARA_RESEARCH_SHOWN = 4;

// What Kara may draw on: the date and time, the visits on the calendar, what is waiting
// on the physician, the patients on the panel, and the new research the page shows, each
// as its headline and summary. Patients outside the panel are left out, and the physician
// is never named.
export function buildDashboardRecord(preview, queue = []) {
  if (!preview) return null;
  const names = new Map((queue ?? []).map((task) => [task.patient_id, String(task.display_name ?? task.patient_id)]));
  const onPanel = (item) => names.has(item.patient_id);
  return {
    today: preview.asOf,
    time_now: preview.asOfTime,
    visits: (preview.visits ?? []).filter(onPanel).map((visit) => ({
      patient: names.get(visit.patient_id),
      date: visit.date,
      time: visit.time,
      minutes: visit.duration_min,
      type: visit.visit_type,
      held: visit.modality,
      status: visit.status
    })),
    waiting_on_physician: (preview.inbox ?? []).filter(onPanel).map((item) => ({
      patient: names.get(item.patient_id),
      item: item.summary,
      received: item.received
    })),
    panel: (queue ?? []).map((task) => ({
      patient: String(task.display_name ?? task.patient_id),
      review: task.lifecycle_state ?? null,
      release: task.release_state ?? null
    })),
    new_research: (preview.research ?? []).slice(0, KARA_RESEARCH_SHOWN).map((item) => ({
      headline: item.headline,
      summary: item.detail || null,
      source: item.source,
      published: item.date
    }))
  };
}

// The day Kara prepared early in the morning: her sentences about the day, kept beside a
// signature of the plan she wrote them from, and the new research she chose. The local
// service prepares it (tooling/karaMorning.mjs); the page asks for it once it has the day.
export const KARA_MORNING_ENDPOINT = `${SERVICE_ORIGIN}/v1/kara/morning`;
const MORNING_WAIT_MS = 4000;
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

// A short fixed-length name for a text, the same in the browser and in the service.
function textSignature(text) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

// The plan the day's sentences speak of: the day, each visit on the panel by its id, date,
// time and type and whether it is cancelled, and the id of everything waiting on the
// physician. A visit whose time is set only when the schedule is read (`unfixed`) is known
// by its id and type alone, until she moves it: the time she gave it is part of the plan.
// Where a visit stands otherwise (begun, held, passed) is not part of the plan.
export function dayPlanSignature(preview, queue = [], { unfixed = [] } = {}) {
  if (!preview) return null;
  const onPanel = new Set((queue ?? []).map((task) => task.patient_id));
  const loose = new Set(Array.isArray(unfixed) ? unfixed : []);
  const visits = (preview.visits ?? [])
    .filter((visit) => onPanel.has(visit.patient_id))
    .map((visit) => {
      const fixed = !loose.has(visit.visit_id) || visit.change?.kind === 'moved';
      return [String(visit.visit_id), fixed ? visit.date : '', fixed ? visit.time : '', visit.visit_type, visit.status === 'cancelled' ? 1 : 0];
    })
    .sort((a, b) => a[0].localeCompare(b[0]));
  const waiting = (preview.inbox ?? []).filter((item) => onPanel.has(item.patient_id)).map((item) => String(item.item_id)).sort();
  return textSignature(JSON.stringify({ day: preview.asOf, visits, waiting }));
}

function morningResearch(value) {
  return (Array.isArray(value) ? value : [])
    .filter((item) => item && typeof item.headline === 'string' && item.headline.trim() && typeof item.source === 'string' && ISO_DAY.test(String(item.date)) && /^https:\/\//.test(String(item.url)))
    .slice(0, KARA_RESEARCH_SHOWN)
    .map((item) => ({ headline: item.headline.trim(), detail: typeof item.detail === 'string' ? item.detail.trim() : '', source: item.source, date: item.date, url: item.url }));
}

// What the service holds for today, or null when it is not running or holds nothing usable.
// The physician's time zone goes along, so the next morning is prepared at 5:00 in it.
export async function fetchKaraMorning({ zone = null, endpoint = KARA_MORNING_ENDPOINT, fetchImpl = globalThis.fetch?.bind(globalThis), waitMs = MORNING_WAIT_MS } = {}) {
  if (!fetchImpl) return null;
  try {
    const url = zone ? `${endpoint}?zone=${encodeURIComponent(zone)}` : endpoint;
    const signal = typeof AbortSignal?.timeout === 'function' ? AbortSignal.timeout(waitMs) : undefined;
    const response = await fetchImpl(url, { cache: 'no-store', ...(signal ? { signal } : {}) });
    if (!response?.ok) return null;
    const body = await response.json();
    if (!body || typeof body !== 'object' || !ISO_DAY.test(String(body.date))) return null;
    return {
      date: body.date,
      signature: typeof body.signature === 'string' ? body.signature : null,
      unfixed: (Array.isArray(body.unfixed) ? body.unfixed : []).filter((id) => typeof id === 'string'),
      brief: typeof body.brief === 'string' && body.brief.trim() ? body.brief.trim() : null,
      research: morningResearch(body.research)
    };
  } catch {
    return null;
  }
}

// The day's sentences kept with the app's files (fixtures/kara_morning.json): written once
// for the day as the workspace file states it, so nothing is asked of the service for them.
const MORNING_ON_FILE_URL = new URL('../fixtures/kara_morning.json', import.meta.url);

export async function loadMorningOnFile({ fetchImpl = globalThis.fetch?.bind(globalThis) } = {}) {
  if (!fetchImpl) return null;
  try {
    const response = await fetchImpl(MORNING_ON_FILE_URL, { cache: 'no-cache' });
    if (!response?.ok) return null;
    const file = await response.json();
    return file && typeof file === 'object' && typeof file.brief === 'string' && file.brief.trim() ? file : null;
  } catch {
    return null;
  }
}

// The sentences on file as a prepared day: they belong to the day as written (the workspace
// file read with none of her changes), so a moved or cancelled visit, or something new
// waiting on her, sets them aside as it does sentences the service prepared. The research
// stays the workspace file's own.
export function morningOnFile(file, written, queue = []) {
  const brief = typeof file?.brief === 'string' ? file.brief.trim() : '';
  if (!brief || !written) return null;
  return { date: written.asOf, signature: dayPlanSignature(written, queue), unfixed: [], brief, research: [] };
}

// Kara's sentences, only while the plan she wrote them from is still the day's plan.
export function morningBrief(preview, queue, morning) {
  if (!preview || !morning?.brief || !morning.signature || morning.date !== preview.asOf) return null;
  return dayPlanSignature(preview, queue, { unfixed: morning.unfixed }) === morning.signature ? morning.brief : null;
}

// The day with the research Kara prepared in place of the file's, when she prepared any. A
// changed plan does not make research out of date.
export function withMorningResearch(preview, morning) {
  if (!preview || !morning?.research?.length) return preview;
  return { ...preview, research: morning.research };
}

// Asks Kara one question. Earlier turns go along so a follow-up makes sense; a turn that
// failed is not sent back to her as something she said. The physician's settings for her
// go along too.
export async function askDashboardKara({ question, record, earlier = [], preferences = null, signal = undefined, endpoint = KARA_ASK_ENDPOINT, fetchImpl = globalThis.fetch?.bind(globalThis) } = {}) {
  const asked = String(question ?? '').trim();
  if (!asked) throw new Error('A question is required.');
  if (!record) throw new Error('The dashboard record is required.');
  if (!fetchImpl) throw new Error('This browser cannot reach Kara.');
  const response = await fetchImpl(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Stop on the line ends the wait.
    signal,
    body: JSON.stringify({
      question: asked,
      record,
      earlier: earlier.filter((turn) => !turn.failed).map((turn) => ({ role: turn.role, text: turn.text })),
      // What the physician has set for Kara: her manner, and anything in their own words.
      ...(preferences ? { preferences } : {})
    })
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || typeof body.answer !== 'string' || !body.answer.trim()) throw new Error(body.error ?? 'Kara did not answer.');
  return body.answer.trim();
}

// Kara spoken with on the dashboard: the same record and the same limits as the typed line,
// said aloud. The physician's settings for her (manner, their own words) follow the record.
export function spokenDashboardInstructions(record, settings = '') {
  return [
    'You are Kara, the AI for Aleron MD, talking aloud with a physician who is looking at their own dashboard.',
    'Sound like a calm, experienced physician colleague: measured, direct and conversational. No announcer voice and no enthusiasm for its own sake.',
    'Answer only from the record that follows: the date and time now, the visits on the calendar, what is waiting on the physician, the patients on the panel, and the new research shown on the page.',
    'If the record does not hold the answer, say plainly that the dashboard does not show it. When the question is about one patient, add that the answer would be in that patient\'s chart. Never guess, never invent a value, and give no clinical advice that was not asked for.',
    'When asked about new research, say what was found in plain words, using only what the record holds about it, without mentioning a record, a headline or a summary. If asked for more, say that the source linked on the page has it. Do not apply a finding to a patient.',
    'Speak in one to three short sentences unless asked for more. Say times the way people say them aloud. Every clinical value carries its unit.',
    'Do not end an answer with an offer to help further or a question, unless the answer depends on one. If the physician says stop, stop. If they say got it or okay, answer in a word or two.',
    'Do not address the physician by name.',
    `Record:\n${JSON.stringify(record)}`,
    settings
  ].filter(Boolean).join('\n\n');
}

// Names Kara is likely to hear on this dashboard, so they are written down as said.
export function dashboardKeyterms(record) {
  const names = new Set(['Aleron', 'Kara']);
  for (const item of record?.panel ?? []) if (item.patient) names.add(item.patient);
  return [...names].slice(0, 40);
}
