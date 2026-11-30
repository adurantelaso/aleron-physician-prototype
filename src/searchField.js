// One search field, used wherever an order names something from a long list: the
// medication, what is ordered and the diagnosis. A text box with its list directly under
// it, in the form's flow, so the list is never cut by the panel it sits in. Before she
// types, the list holds the common choices; as she types, the matches from the whole list,
// the common ones first.
//
// What she typed, whether the list is open and which row is highlighted are kept with the
// order's draft (`draft.search[field]`), so any redraw of the form draws the field as it
// was. While she types only the list is changed (patchSearchField); the box she types in is
// never redrawn under her.

const MAX_ROWS = 50;

// The words of a name or of what was typed: lower case, punctuation as a space.
export function searchWords(value) {
  return String(value ?? '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
}

// The entries a query finds. Every typed word must begin a word of the entry's name, its
// code or one of its other names. Before anything is typed, the common entries, in their
// order. Matches list the common ones first, then those whose name begins with what was
// typed, then the rest, each in the list's own order; at most 50.
//   entries  [{ value, name, code?, also?, common? }]
export function searchMatches(entries, query, { limit = MAX_ROWS } = {}) {
  const typed = searchWords(query);
  if (!typed.length) return entries.filter((entry) => entry.common);
  const ranked = [];
  entries.forEach((entry, index) => {
    const nameWords = searchWords(entry.name);
    const words = [...nameWords, ...searchWords(entry.code), ...(entry.also ?? []).flatMap(searchWords)];
    if (!typed.every((word) => words.some((candidate) => candidate.startsWith(word)))) return;
    const leads = typed.every((word, at) => nameWords[at]?.startsWith(word));
    ranked.push({ entry, index, rank: entry.common ? 0 : leads ? 1 : 2 });
  });
  return ranked.sort((a, b) => a.rank - b.rank || a.index - b.index).slice(0, limit).map((item) => item.entry);
}

// The field's state as a draft keeps it: what she typed (null while the box shows the
// choice), whether the list is open and the highlighted row.
export function searchState(draft, field) {
  return draft?.search?.[field] ?? null;
}

// The keys the field takes, as far as they are pure. Down and Up open the list or move
// through its rows, Enter chooses the highlighted row, Escape closes the list and keeps what
// was chosen, Tab closes it and leaves. Returns the next state, the row chosen (or -1) and
// whether the key is the field's, so the page does nothing else with it.
export function searchKey(state, key, count) {
  const open = Boolean(state?.open);
  const active = Number.isInteger(state?.active) ? state.active : -1;
  const next = (changes) => ({ ...state, ...changes });
  if (key === 'ArrowDown') return { state: open ? next({ active: Math.min(active + 1, count - 1) }) : next({ open: true, active: count ? 0 : -1 }), choose: -1, handled: true };
  if (key === 'ArrowUp') return { state: open ? next({ active: Math.max(active - 1, 0) }) : next({ open: true, active: count ? count - 1 : -1 }), choose: -1, handled: true };
  if (key === 'Enter') return { state: next({ open: false }), choose: open && active >= 0 && active < count ? active : -1, handled: true };
  if (key === 'Escape') return { state: next({ open: false, text: null }), choose: -1, handled: open };
  if (key === 'Tab') return { state: next({ open: false }), choose: -1, handled: false };
  return { state, choose: -1, handled: false };
}

const words = (text) => String(text ?? '');

// The field. `rows` are the list's rows for what is typed: { value, name, code?, second?,
// group? }, a group heading drawn before the first row of each group. `shown` is what the box
// shows once something is chosen (nothing on a field that takes several).
//   field   the name the chosen value is read by; the box is `${field}_search`
//   attrs   attributes the box carries for the page (data-order-item and the like)
export function searchFieldHTML({ field, label, prompt, chosen = '', shown = '', state = null, rows = [], typedRows = true, open: openByDefault = false, scope = 'form', attrs = '', esc, after = '' }) {
  const id = `${scope}-${field.replace(/_/g, '-')}`;
  const text = state?.text ?? shown;
  const open = state ? Boolean(state.open) : openByDefault;
  const active = open && rows.length ? Math.min(Math.max(Number.isInteger(state?.active) ? state.active : 0, 0), rows.length - 1) : -1;
  let group = null;
  const list = rows.map((row, index) => {
    const head = row.group && row.group !== group ? `<li class="search-group" role="presentation">${esc(row.group)}</li>` : '';
    group = row.group ?? group;
    const name = row.code ? `<span class="search-code">${esc(row.code)}</span> ${esc(row.name)}` : esc(row.name);
    return `${head}<li class="search-row" role="option" id="${esc(`${id}-row-${index}`)}" data-search-pick="${esc(row.value)}" aria-selected="${index === active}"><span>${name}</span>${row.second ? `<small>${esc(row.second)}</small>` : ''}</li>`;
  }).join('');
  const body = list || (typedRows ? '<li class="search-empty" role="presentation">No match</li>' : '');
  return `<div class="rx-field search-field" data-search="${esc(field)}"><span id="${esc(`${id}-label`)}">${esc(label)}</span><input type="hidden" name="${esc(field)}" value="${esc(chosen)}"><input class="amd-input" type="text" name="${esc(`${field}_search`)}" role="combobox" aria-autocomplete="list" aria-labelledby="${esc(`${id}-label`)}" aria-controls="${esc(`${id}-list`)}" aria-expanded="${open}"${active >= 0 ? ` aria-activedescendant="${esc(`${id}-row-${active}`)}"` : ''} data-search-input="${esc(field)}" data-active="${active}"${state?.text != null ? ' data-typed' : ''} autocomplete="off" spellcheck="false" placeholder="${esc(prompt)}" value="${esc(words(text))}"${attrs ? ` ${attrs}` : ''}><ul class="search-list" role="listbox" id="${esc(`${id}-list`)}" aria-labelledby="${esc(`${id}-label`)}"${open ? '' : ' hidden'}>${open ? body : ''}</ul>${after}</div>`;
}

// What the form's search boxes hold now, for the draft: by field, what she typed (null when
// the box shows the choice), whether the list is open and the highlighted row. Nothing when
// the form has no search box to read.
export function readSearch(form, draft) {
  const boxes = typeof form?.querySelectorAll === 'function' ? [...form.querySelectorAll('[data-search-input]')] : [];
  if (!boxes.length) return draft?.search ?? null;
  const search = { ...(draft?.search ?? {}) };
  for (const box of boxes) {
    search[box.dataset.searchInput] = {
      text: box.hasAttribute('data-typed') ? box.value : null,
      open: box.getAttribute('aria-expanded') === 'true',
      active: Number(box.dataset.active ?? -1)
    };
  }
  return search;
}

// Whether she has emptied the field: what was chosen is no longer chosen.
export function searchCleared(form, field) {
  const box = form?.querySelector?.(`[name="${field}_search"]`);
  return Boolean(box && box.hasAttribute?.('data-typed') && !String(box.value ?? '').trim());
}

// ---- In the page ----

// What an event in a form means for its search field, with the box's state already moved:
//   { field, kind: 'list' }           the list changes; redraw only the list
//   { field, kind: 'choose', value }  a row is chosen; the form reads it and is redrawn
//   { field, kind: 'clear' }          the box was emptied; what was chosen is cleared
// Null for an event that is not the field's.
export function searchFieldEvent(event) {
  const target = event.target;
  const box = target?.closest?.('[data-search-input]');
  const row = target?.closest?.('[data-search-pick]');
  if (event.type === 'mousedown' && target?.closest?.('.search-list')) {
    // The box keeps the focus while a row is pressed or the list is scrolled.
    event.preventDefault();
    return null;
  }
  if (event.type === 'click' && row) {
    const holder = row.closest('[data-search]');
    const field = holder?.dataset.search;
    if (!field) return null;
    return pick(holder, field, row.dataset.searchPick);
  }
  if (!box) return null;
  const field = box.dataset.searchInput;
  const holder = box.closest('[data-search]');
  if (event.type === 'click') {
    if (box.getAttribute('aria-expanded') === 'true') return null;
    setBox(box, { open: true, active: 0 });
    return { field, kind: 'list' };
  }
  if (event.type === 'input') {
    box.setAttribute('data-typed', '');
    setBox(box, { open: true, active: 0 });
    if (!box.value.trim() && holder?.querySelector('input[type="hidden"]')?.value) {
      holder.querySelector('input[type="hidden"]').value = '';
      return { field, kind: 'clear' };
    }
    return { field, kind: 'list' };
  }
  if (event.type === 'keydown') {
    const rows = [...(holder?.querySelectorAll('[data-search-pick]') ?? [])];
    const state = { open: box.getAttribute('aria-expanded') === 'true', active: Number(box.dataset.active ?? -1) };
    const { state: next, choose, handled } = searchKey(state, event.key, rows.length);
    if (handled) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (choose >= 0) return pick(holder, field, rows[choose].dataset.searchPick);
    if (next === state || (next.open === state.open && next.active === state.active)) return null;
    if ((event.key === 'Escape' || event.key === 'Tab') && holder?.querySelector('input[type="hidden"]')?.value) box.removeAttribute('data-typed');
    setBox(box, next);
    return { field, kind: 'list' };
  }
  return null;
}

// Leaving the field closes its list. A field that holds a choice shows it again; one that
// holds none keeps what was typed. Called once focus has settled, so a redraw that puts the
// focus back in the same field is not taken for leaving it.
export function searchFieldLeft(event, done) {
  const box = event.target?.closest?.('[data-search-input]');
  if (!box) return;
  const field = box.dataset.searchInput;
  const doc = box.ownerDocument;
  (doc?.defaultView ?? globalThis).setTimeout(() => {
    const now = doc?.activeElement;
    if (now?.matches?.(`[name="${field}_search"]`) || !box.isConnected) return;
    const chosen = Boolean(box.closest('[data-search]')?.querySelector('input[type="hidden"]')?.value);
    if (box.getAttribute('aria-expanded') !== 'true' && !(chosen && box.hasAttribute('data-typed'))) return;
    if (chosen) box.removeAttribute('data-typed');
    setBox(box, { open: false });
    done({ field, kind: 'list' });
  }, 0);
}

function pick(holder, field, value) {
  const hidden = holder.querySelector('input[type="hidden"]');
  const box = holder.querySelector('[data-search-input]');
  if (hidden) hidden.value = value;
  if (box) {
    box.removeAttribute('data-typed');
    setBox(box, { open: false });
  }
  return { field, kind: 'choose', value };
}

function setBox(box, { open, active }) {
  if (open != null) box.setAttribute('aria-expanded', String(Boolean(open)));
  if (active != null) box.dataset.active = String(active);
}

// Brings the field in the form up to the freshly drawn markup without touching the box she
// types in: its list, its state and, when she is not in it, what it shows.
export function patchSearchField(form, field, html) {
  const holder = form?.querySelector?.(`[data-search="${field}"]`);
  if (!holder) return;
  const doc = holder.ownerDocument;
  const scratch = doc.createElement('template');
  scratch.innerHTML = html;
  const fresh = scratch.content.querySelector(`[data-search="${field}"]`);
  if (!fresh) return;
  const box = holder.querySelector('[data-search-input]');
  const freshBox = fresh.querySelector('[data-search-input]');
  for (const name of ['aria-expanded', 'aria-activedescendant', 'data-active', 'data-typed']) {
    if (freshBox.hasAttribute(name)) box.setAttribute(name, freshBox.getAttribute(name));
    else box.removeAttribute(name);
  }
  if ((doc.activeElement !== box || !box.hasAttribute('data-typed')) && box.value !== freshBox.value) box.value = freshBox.value;
  const list = holder.querySelector('.search-list');
  const freshList = fresh.querySelector('.search-list');
  list.innerHTML = freshList.innerHTML;
  list.hidden = freshList.hidden;
  showActiveRow(holder);
}

// Keep the focused visit search and its results together inside the order editor.
export function showActiveRow(holder) {
  const list = holder?.querySelector?.('.search-list');
  const row = list?.querySelector('[aria-selected="true"]');
  if (!list || list.hidden) return;
  const fields = holder.closest?.('.visit-order-fields');
  if (fields && holder.contains(holder.ownerDocument.activeElement)) {
    const pane = fields.getBoundingClientRect();
    const start = holder.getBoundingClientRect().top - pane.top;
    const end = list.getBoundingClientRect().bottom - pane.bottom;
    if (start < -1 || end > 1) {
      const inset = parseFloat(fields.ownerDocument.defaultView.getComputedStyle(fields).scrollPaddingTop) || 0;
      fields.scrollTop += start - inset;
    }
  }
  if (!row) return;
  const top = row.offsetTop - list.offsetTop;
  if (top < list.scrollTop) list.scrollTop = top;
  else if (top + row.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = top + row.offsetHeight - list.clientHeight;
}

// Where a search box has the focus before a redraw, and putting it back after: the same
// box, the same caret, the highlighted row in view.
export function searchFocus(doc) {
  const box = doc?.activeElement;
  if (!box?.matches?.('[data-search-input]')) return null;
  return { name: box.name, inVisit: Boolean(box.closest('.visit-dock')), start: box.selectionStart, end: box.selectionEnd };
}

export function restoreSearchFocus(root, kept) {
  if (!kept || !root) return;
  const box = root.querySelector?.(`[name="${kept.name}"]`);
  if (!box || box.ownerDocument?.activeElement === box) return;
  box.focus({ preventScroll: true });
  try {
    box.setSelectionRange(kept.start ?? box.value.length, kept.end ?? box.value.length);
  } catch {}
  showActiveRow(box.closest('[data-search]'));
}
