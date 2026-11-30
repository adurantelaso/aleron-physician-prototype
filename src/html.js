// Text set into the page's markup, said one way on every screen: escaped for HTML, and with
// an em or en dash written as a hyphen, since the product writes no em dashes.
export function esc(value) {
  return String(value ?? '')
    .replace(/[—–]/g, '-')
    .replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
}
