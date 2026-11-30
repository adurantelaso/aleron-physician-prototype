// A physician's own settings for Kara: the voice she speaks in, the model that answers and
// how long it thinks first, her manner, anything the physician wants to add in their own
// words, and how a summary of a patient should be laid out. They belong to the physician, not to a patient, so they
// hold on the dashboard and in every chart.
//
// The settings are kept on this device. The local service owns what each one means to the
// model: this module keeps the choices, shows the sheet, and hands the service the ones it
// needs. An edit is kept as it is made; there is nothing to save.

import { SERVICE_ORIGIN } from './serviceOrigin.js?v=link-1';

export const KARA_SETTINGS_KEY = 'aleron.physician.kara-settings.v1';
export const KARA_OPTIONS_ENDPOINT = `${SERVICE_ORIGIN}/v1/kara/options`;
export const KARA_SPEECH_ENDPOINT = `${SERVICE_ORIGIN}/v1/xai/speech`;
export const KARA_ABOUT_LIMIT = 600;
export const KARA_SUMMARY_LIMIT = 1200;
export const KARA_SAMPLE_LINE = 'I have the chart open. Ask me anything about this patient.';

// What the sheet offers before the service has answered, and what it falls back to. The
// service's own list replaces these when it arrives; a model is only ever offered from the
// service, which knows what its key can reach.
export const KARA_BASE_OPTIONS = Object.freeze({
  voices: [{ id: 'ara', name: 'Ara' }, { id: 'eve', name: 'Eve' }],
  voice: 'ara',
  efforts: [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }, { id: 'high', name: 'High' }],
  effort: 'high',
  manners: [{ id: 'direct', name: 'Direct' }, { id: 'warm', name: 'Warm' }, { id: 'thorough', name: 'Thorough' }],
  manner: 'direct',
  models: [],
  model: ''
});

function choices(list) {
  return (Array.isArray(list) ? list : [])
    .filter((item) => item && typeof item.id === 'string' && item.id && typeof item.name === 'string' && item.name)
    .map((item) => ({ id: item.id, name: item.name }));
}

// The service's answer, kept only where it is well formed.
export function karaOptions(input) {
  const voices = choices(input?.voices);
  const efforts = choices(input?.efforts);
  const manners = choices(input?.manners);
  const models = choices(input?.models);
  const among = (list, id, fallback) => (list.some((item) => item.id === id) ? id : fallback);
  const use = {
    voices: voices.length ? voices : KARA_BASE_OPTIONS.voices,
    efforts: efforts.length ? efforts : KARA_BASE_OPTIONS.efforts,
    manners: manners.length ? manners : KARA_BASE_OPTIONS.manners,
    models
  };
  return {
    ...use,
    voice: among(use.voices, input?.voice, among(use.voices, KARA_BASE_OPTIONS.voice, use.voices[0].id)),
    effort: among(use.efforts, input?.effort, among(use.efforts, KARA_BASE_OPTIONS.effort, use.efforts[0].id)),
    manner: among(use.manners, input?.manner, among(use.manners, KARA_BASE_OPTIONS.manner, use.manners[0].id)),
    model: among(models, input?.model, models[0]?.id ?? '')
  };
}

function words(value, limit) {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').slice(0, limit);
}

// The physician's choices, whatever was stored. An empty voice, model, thinking level or
// manner means the service's own default, so a physician who never opens the sheet follows
// it.
export function karaSettings(input) {
  const pick = (value) => (typeof value === 'string' && value.length <= 80 ? value : '');
  return {
    voice: pick(input?.voice),
    model: pick(input?.model),
    effort: pick(input?.effort),
    manner: pick(input?.manner),
    about: words(input?.about, KARA_ABOUT_LIMIT),
    summary: words(input?.summary, KARA_SUMMARY_LIMIT)
  };
}

export function readKaraSettings(storage) {
  try {
    return karaSettings(JSON.parse(storage?.getItem(KARA_SETTINGS_KEY) ?? 'null'));
  } catch {
    return karaSettings(null);
  }
}

// Kept as it is edited. Settings that say nothing leave nothing behind.
export function writeKaraSettings(storage, settings) {
  const kept = karaSettings(settings);
  try {
    if (Object.values(kept).some(Boolean)) storage?.setItem(KARA_SETTINGS_KEY, JSON.stringify(kept));
    else storage?.removeItem(KARA_SETTINGS_KEY);
  } catch {}
  return kept;
}

// What is in force: the physician's choice where it is still on offer, else the default.
export function karaChoice(settings, options, name) {
  const list = options?.[`${name}s`] ?? [];
  const chosen = settings?.[name];
  return list.some((item) => item.id === chosen) ? chosen : options?.[name] ?? '';
}

// What the service is told when it opens a conversation or answers on the dashboard.
export function karaPreferences(settings, options) {
  const kept = karaSettings(settings);
  return {
    model: karaChoice(kept, options, 'model'),
    effort: karaChoice(kept, options, 'effort'),
    manner: karaChoice(kept, options, 'manner'),
    about: kept.about.trim(),
    summary: kept.summary.trim()
  };
}

export async function loadKaraOptions({ endpoint = KARA_OPTIONS_ENDPOINT, fetchImpl = globalThis.fetch?.bind(globalThis) } = {}) {
  if (!fetchImpl) throw new Error('This browser cannot reach Kara.');
  const response = await fetchImpl(endpoint, { method: 'GET' });
  if (!response.ok) throw new Error(`Kara's service answered ${response.status}.`);
  return karaOptions(await response.json());
}

// The way in: a small gear beside her name. Drawn on the set's grid to the set's stroke.
const GEAR = '<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true" data-icon="settings"><path d="M10.29 5.62 10.44 3.14 13.56 3.14 13.71 5.62 15.3 6.28 17.16 4.63 19.37 6.84 17.72 8.7 18.38 10.29 20.86 10.44 20.86 13.56 18.38 13.71 17.72 15.3 19.37 17.16 17.16 19.37 15.3 17.72 13.71 18.38 13.56 20.86 10.44 20.86 10.29 18.38 8.7 17.72 6.84 19.37 4.63 17.16 6.28 15.3 5.62 13.71 3.14 13.56 3.14 10.44 5.62 10.29 6.28 8.7 4.63 6.84 6.84 4.63 8.7 6.28z"/><circle cx="12" cy="12" r="2.6"/></svg>';

export function karaSettingsButtonHTML() {
  return `<button type="button" class="kara-settings-open amd-button" data-variant="tertiary" data-size="compact" data-shape="icon" data-kara-settings aria-label="Kara AI settings" title="Settings" aria-haspopup="dialog">${GEAR}</button>`;
}

// One choice among a few: its name, then the segmented control, then anything that sits
// beside the control on its line.
function group(label, name, list, chosen, esc, beside = '') {
  return `<div class="metric-setting"><span class="metric-setting-label" id="kara-set-${name}">${label}</span><div class="kara-settings-line"><div class="amd-segmented metric-choices" role="group" aria-labelledby="kara-set-${name}">${list
    .map((item) => `<button type="button" data-kara-set="${name}" data-value="${esc(item.id)}" aria-pressed="${item.id === chosen}">${esc(item.name)}</button>`)
    .join('')}</div>${beside}</div></div>`;
}

// The sheet. Voice, then the model and how long it thinks, then manner, then the two things
// only the physician can say. `sample` is 'loading' or 'playing' while the chosen voice is
// being heard. The model is a choice only when the service offers more than one, and the
// thinking level belongs to the model, so it shows when there is a model at all.
export function karaSettingsView(settings, options, { esc, sample = 'idle' } = {}) {
  const kept = karaSettings(settings);
  const voice = karaChoice(kept, options, 'voice');
  const hear = sample === 'idle'
    ? '<button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-kara-voice-sample>Listen</button>'
    : `<button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-kara-voice-sample disabled>${sample === 'loading' ? 'Loading' : 'Playing'}</button>`;
  const model = options.models.length > 1 ? group('Model', 'model', options.models, karaChoice(kept, options, 'model'), esc) : '';
  const effort = options.models.length ? group('Thinking', 'effort', options.efforts, karaChoice(kept, options, 'effort'), esc) : '';
  return `<div class="ws-sheet-scrim" data-kara-settings-close>
    <section class="ws-sheet kara-settings" role="dialog" aria-modal="true" aria-labelledby="kara-settings-title" tabindex="-1">
      <header class="kara-settings-head"><h2 id="kara-settings-title">Kara AI settings</h2><button type="button" class="ws-sheet-close amd-button" data-variant="tertiary" data-size="compact" data-shape="icon" data-kara-settings-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>
      ${group('Voice', 'voice', options.voices, voice, esc, hear)}
      ${model}
      ${effort}
      ${group('Personality', 'manner', options.manners, karaChoice(kept, options, 'manner'), esc)}
      <label class="metric-setting"><span class="metric-setting-label">In your own words</span><textarea class="amd-input" data-kara-set-text="about" rows="3" maxlength="${KARA_ABOUT_LIMIT}" placeholder="How you like to work, and anything Kara should keep in mind.">${esc(kept.about)}</textarea></label>
      <label class="metric-setting"><span class="metric-setting-label">Patient summaries</span><textarea class="amd-input" data-kara-set-text="summary" rows="5" maxlength="${KARA_SUMMARY_LIMIT}" placeholder="How a summary of a patient should be laid out. For example: one line on who the patient is, then active problems, medications, recent results with their dates, and what is still open.">${esc(kept.summary)}</textarea></label>
    </section>
  </div>`;
}
