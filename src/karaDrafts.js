// Kara's drafts on the chart's Assessment & Plan (Jason, Nov 21: "we need to clearly indicate
// what has been written by and drafted by AI, and pretty much anything that's been drafted that
// is critical needs to be either accepted or edited"). The drafts are written once and kept with
// the app's files (fixtures/kara_drafts.json), so nothing is asked of Kara's service for them.
// Each enters the chart's record as an item drafted by a language model (planRecord.js,
// addPlanItem) only when the page is drawn, and is kept there once the physician accepts, edits
// or dismisses it. With the drafts off, the page is drawn as if none had been written, and any
// she already decided are left out of the page and of what Kara is sent.
import { addPlanItem, planItemsOf } from './planRecord.js?v=amd-2';

// One constant turns the drafts off.
export const KARA_DRAFTS_ON = true;

const DRAFTS_URL = new URL('../fixtures/kara_drafts.json', import.meta.url);

export async function loadKaraDrafts({ fetchImpl = globalThis.fetch?.bind(globalThis) } = {}) {
  if (!fetchImpl) return null;
  try {
    const response = await fetchImpl(DRAFTS_URL, { cache: 'no-cache' });
    if (!response?.ok) return null;
    const file = await response.json();
    return file && typeof file === 'object' && file.drafts && typeof file.drafts === 'object' ? file : null;
  } catch {
    return null;
  }
}

// A patient's drafts as the file holds them, each with its band, its kind, the group and rows it
// attaches to and its words; anything malformed is left out.
export function draftsFor(file, patientId) {
  const list = file?.drafts?.[patientId];
  if (!Array.isArray(list)) return [];
  return list.filter((item) => item && typeof item.id === 'string' && typeof item.text === 'string' && item.text.trim() && ['assessment', 'questions'].includes(item.band))
    .map((item) => ({ id: item.id, band: item.band, kind: item.kind ?? 'note', group: item.group ?? null, rows: Array.isArray(item.rows) ? item.rows.filter((row) => typeof row === 'string') : [], sources: (item.rests_on ?? []).filter(value => typeof value === 'string'), text: item.text.trim(), written: file.written ?? null }));
}

// The record as the page reads it: with the drafts on, every draft not yet in the record is
// added as a language model's proposed item (with its written moment); with them off, the
// language model's items are left out.
export function withKaraDrafts(record, drafts, { on = KARA_DRAFTS_ON } = {}) {
  if (!record) return record;
  if (!on) {
    const items = Array.isArray(record.plan_items) ? record.plan_items.filter((item) => item?.origin !== 'ai') : record.plan_items;
    return items === record.plan_items ? record : { ...record, plan_items: items };
  }
  const kept = new Set(planItemsOf(record).map((item) => item.item_id));
  let next = record;
  for (const draft of drafts ?? []) {
    if (kept.has(draft.id)) continue;
    const at = Date.parse(draft.written ?? '') || 0;
    next = addPlanItem(next, { id: draft.id, band: draft.band, kind: draft.kind, text: draft.text, origin: 'ai', attaches: { group: draft.group, rows: draft.rows } }, { now: at });
  }
  // Project citations even for decisions saved before citations were displayed.
  const citations = new Map((drafts ?? []).map(draft => [draft.id, draft.sources]));
  return { ...next, plan_items: (next.plan_items ?? []).map(item => citations.has(item.item_id) ? { ...item, sources: citations.get(item.item_id) } : item) };
}
