// The marks for the chart's record sections (encounters, notes, orders), drawn once: the
// rail names each section with its mark, and an item linked from another page carries the
// mark of the section it opens in.
export const SECTION_ICON_PATHS = Object.freeze({
  encounters: '<circle cx="12" cy="12.5" r="8"/><path d="M12 8v4.5l3 2"/><path d="M10 2.5h4"/>',
  notes: '<path d="M6.5 3.5h7.5l4 4v13h-11.5z"/><path d="M13.5 3.5v4.5h4.5"/><path d="M9.5 12.5h5M9.5 16.5h5"/>',
  orders: '<path d="M10.5 4.5a4.95 4.95 0 0 1 7 7l-6 6a4.95 4.95 0 0 1-7-7z"/><path d="M7.5 7.5l7 7"/>',
  // An item that opens in the conversation with the patient carries the conversation's mark.
  'patient-chat': '<path d="M5 6.5h14a2 2 0 0 1 2 2v6.2a2 2 0 0 1-2 2H10.5L6 20v-3.3H5a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z"/>'
});

export const sectionIcon = (name, className) => `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${SECTION_ICON_PATHS[name] ?? ''}</svg>`;
