// Assessment & Plan only. The chart's shared panel and button styles remain unchanged.
import { esc } from './html.js?v=html-1';
import { panelHead } from './panels.js?v=panels-1';

export const chevron = '<span class="ap-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>';
// Adapt the A&P native button's activation to main.js's existing checked/change
// contract. That handler owns open rows, form dismissal and focus restoration.
globalThis.document?.addEventListener?.('click', e => {
  const button = e.target.closest?.('.ap-page button.ap-disclose[data-plan-open]');
  if (!button) return;
  button.checked = button.getAttribute('aria-expanded') !== 'true';
  button.dispatchEvent(new Event('change'));
});
export function assessmentHeading(title, purpose, { control = '', counts = '' } = {}) {
  const head = panelHead(title, { qualifier: purpose, control });
  const countLine = counts ? `<p class="ap-band-note"><span class="ap-counts">${esc(counts)}</span></p>` : '';
  return { head, standalone: head + countLine };
}

// The app routes chart destinations by data attributes, not URLs. Keep its native
// keyboard activation and expose the navigation as a link without changing the URL.
export const navLink = (attrs, contents, classes = 'ap-link') => `<button type="button" role="link" class="${classes}" ${attrs}>${contents}</button>`;
export const flagWord = word => ['High', 'Low', 'Abnormal'].includes(word)
  ? `<span class="pw-flag is-hazard">${esc(word)}</span>`
  : ['Above usual', 'Below usual'].includes(word) ? `<span class="pw-flag is-advisory">${esc(word)}</span>` : esc(word);
