// The head every panel carries, drawn one way across the chart: a shaded band naming the
// panel, a quieter qualifier after a rule ("Prescription", "4 encounters", "Draft"), and
// the panel's one control at its end. Encounters, Notes and Orders, Patient Data's tables,
// Modeling's context and the visit's panel all use it.
import { esc } from './html.js?v=html-1';

export function panelHead(title, { qualifier = '', control = '', className = '' } = {}) {
  const said = qualifier ? `<span class="rs-model-separator" aria-hidden="true">|</span><small>${esc(qualifier)}</small>` : '';
  return `<div class="panel-head rec-head${className ? ` ${className}` : ''}"><div class="rs-model-identity rec-identity"><h3>${esc(title)}</h3>${said}</div>${control}</div>`;
}

// A count as a panel's qualifier says it: "1 encounter", "4 encounters".
export const counted = (n, one, many) => `${n} ${n === 1 ? one : many}`;
