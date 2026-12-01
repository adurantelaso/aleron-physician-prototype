// The split between the chart and a panel beside it (the visit, or Kara). Pure arithmetic,
// the same styles.css does with --side-panel-width: on a window wider than SPLIT_FROM the
// panel is half the room the rail leaves, as long as the chart keeps CHART_KEEP, and never
// narrower than PANEL_MIN. All widths are in CSS pixels.

export const SPLIT_FROM = 1100;
export const PANEL_MIN = 384;
export const CHART_KEEP = 720;

// The room beside the rail: the viewport less the rail.
export function sideSpace({ viewport, rail }) {
  return Math.max(0, Number(viewport) - Number(rail));
}

// The panel's width with nothing chosen: min(half, max(PANEL_MIN, space - CHART_KEEP)). A
// narrow panel (the visit's Orders alone, its call in a window of its own) is PANEL_MIN, so the
// chart, open on the Snapshot, has the room (Dec 1).
export function defaultPanelWidth({ viewport, rail, narrow = false }) {
  const space = sideSpace({ viewport, rail });
  if (narrow) return Math.min(space / 2, PANEL_MIN);
  return Math.min(space / 2, Math.max(PANEL_MIN, space - CHART_KEEP));
}

// Whether the window is wide enough for the split at all; narrower, the visit lies over the
// chart and Kara keeps her narrow panel, as before.
export function splitShown(viewport) {
  return Number(viewport) > SPLIT_FROM;
}

// The divider between the two. Dragged, the panel's width is kept as its share of the room
// beside the rail, so the split holds as the window or the rail changes; the panel keeps at
// least PANEL_MIN and the chart at least CHART_MIN. Arrow keys move it SPLIT_STEP.
export const CHART_MIN = 480;
export const SPLIT_STEP = 24;
export const SIDE_SPLIT_KEY = 'aleron.physician.sideSplit';

export function panelLimits({ viewport, rail }) {
  const space = sideSpace({ viewport, rail });
  return { min: PANEL_MIN, max: Math.max(PANEL_MIN, space - CHART_MIN) };
}

const validShare = (share) => typeof share === 'number' && share > 0 && share < 1;

// The panel's width: the kept share within its limits, or the default with nothing kept.
// Within limits the panel keeps PANEL_MIN first, as CSS clamp() does.
export function panelWidth({ viewport, rail, share = null, narrow = false }) {
  if (!validShare(share)) return defaultPanelWidth({ viewport, rail, narrow });
  const { min, max } = panelLimits({ viewport, rail });
  return Math.max(min, Math.min(sideSpace({ viewport, rail }) * share, max));
}

// The share a width asks for, held within the limits, to four places.
export function shareOf({ viewport, rail, width }) {
  const space = sideSpace({ viewport, rail });
  if (!(space > 0)) return null;
  const { min, max } = panelLimits({ viewport, rail });
  const held = Math.max(min, Math.min(Number(width), max));
  return Math.round((held / space) * 10000) / 10000;
}

// A width as the separator says it: the panel's share of the room beside the rail, in percent.
export function sharePercent({ viewport, rail, width }) {
  const space = sideSpace({ viewport, rail });
  return space > 0 ? Math.round((Number(width) / space) * 100) : 0;
}

// The share kept on this device, for both panels. Storage that is refused or holds something
// else leaves the default.
export function readSideShare(storage) {
  try {
    const kept = storage?.getItem?.(SIDE_SPLIT_KEY);
    const share = kept == null ? null : Number(kept);
    return validShare(share) ? share : null;
  } catch {
    return null;
  }
}

export function writeSideShare(storage, share) {
  try {
    if (validShare(share)) storage?.setItem?.(SIDE_SPLIT_KEY, String(share));
    else storage?.removeItem?.(SIDE_SPLIT_KEY);
  } catch {
    // Without storage the choice lasts for the page.
  }
}
