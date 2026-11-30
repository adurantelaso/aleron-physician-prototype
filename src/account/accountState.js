// The physician's account, as far as setting it up goes: which items are done and when,
// and what she chose in each. It is kept under ACCOUNT_STORAGE_KEY in the storage
// accountStore() names, and read and written only through this module.
//
// With nothing stored, the account is established: every item is done and signing in
// opens the dashboard. The invitation link starts setup. From then until every item is
// done, signing in opens the account page instead. Confirming the last item still to do
// finishes setup and opens the dashboard: the account is established again.
//
// Setting the account up and using the established account are separate journeys, each
// tried from its own start. A setup belongs to the tab that opened the invitation: it is
// kept in that tab's sessionStorage, with everything it puts on her calendar (her hours,
// time zone, time off, the test visit and any visit she moves). Every other tab, and every
// tab opened later, holds the established account, kept in localStorage with its own
// calendar. Aleron's home page, where an established physician signs in, ends a setup
// begun in its tab (leaveSetup).

export const ACCOUNT_STORAGE_KEY = 'aleron.physician.account';
const RECORD_VERSION = 1;

// Every item, in the order the account page lists them. A record kept from before an item
// was taken out (Prescribing, the video check, the first look) still reads: what it says of
// that item is ignored, as every list here is made from these keys.
export const ACCOUNT_ITEMS = Object.freeze([
  ['signIn', 'Sign-in'],
  ['terms', 'Aleron’s terms'],
  ['professional', 'Professional details'],
  ['licenses', 'Licenses'],
  ['signature', 'Signature'],
  ['profile', 'How members see you'],
  ['availability', 'Hours and time off'],
  ['testVisit', 'Test visit'],
  ['notifications', 'How you are told']
]);
export const ACCOUNT_ITEM_KEYS = Object.freeze(ACCOUNT_ITEMS.map(([key]) => key));

const stamp = (now) => new Date(now instanceof Date ? now.getTime() : now).toISOString();

function tabStorage() {
  try {
    return globalThis.sessionStorage ?? null;
  } catch {
    return null;
  }
}

function sharedStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

// What a setup puts on her calendar, kept beside its record: her hours, time zone and time
// off (availability.js) and the test visit (testVisit.js).
const SETUP_CALENDAR_KEYS = Object.freeze(['aleron.physician.availability', 'aleron.physician.time-zone', 'aleron.physician.time-off', 'aleron.physician.test-visit']);
// The visits she has moved or cancelled from the calendar (workspaceData.js).
const VISIT_CHANGES_KEY = 'aleron.physician.visit-changes';

// Where this tab's account and calendar are kept: the tab's own storage while it holds a
// setup begun from the invitation (a record with startedAt), otherwise the shared storage.
// An established record, made the first time she changes a setting, has no startedAt.
export function accountStore({ tab = tabStorage(), shared = sharedStorage() } = {}) {
  if (readAccount(tab)?.startedAt) return tab;
  retireSharedSetup(shared);
  return shared;
}

// A setup was once kept in the shared storage. One still there goes, with what it put on
// the calendar, so the established account opens on the calendar Aleron prepared. The
// visits she has moved stay.
function retireSharedSetup(shared) {
  if (!readAccount(shared)?.startedAt) return;
  try {
    for (const key of [ACCOUNT_STORAGE_KEY, ...SETUP_CALENDAR_KEYS]) shared.removeItem(key);
  } catch {
    // Nothing to clear.
  }
}

// A setup begun in this tab ends, with everything it put on her calendar.
export function leaveSetup(storage = tabStorage()) {
  try {
    for (const key of [ACCOUNT_STORAGE_KEY, ...SETUP_CALENDAR_KEYS, VISIT_CHANGES_KEY]) storage?.removeItem?.(key);
  } catch {
    // Nothing to end.
  }
}

const defaultStorage = () => accountStore();

// The stored record, or null when there is none (an established account). A record that
// cannot be read counts as none, so a broken entry never locks her out of the dashboard.
export function readAccount(storage = defaultStorage()) {
  try {
    const raw = storage?.getItem?.(ACCOUNT_STORAGE_KEY);
    if (!raw) return null;
    const record = JSON.parse(raw);
    if (!record || record.version !== RECORD_VERSION || typeof record.items !== 'object' || record.items === null) return null;
    return record;
  } catch {
    return null;
  }
}

function writeAccount(storage, record) {
  try {
    storage?.setItem?.(ACCOUNT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Without storage the change lasts for the page.
  }
  return record;
}

// Where the account stands: 'setup' while any item is still to do, otherwise 'established'
// (no record; a finished setup; or a record with every item done that was never marked
// finished, which is read as finished, so nothing stands between it and the dashboard).
export function accountPhase(record) {
  return record && !record.finishedAt && remainingItems(record).length ? 'setup' : 'established';
}

export function itemDone(record, key) {
  if (!record || record.finishedAt) return true;
  return Boolean(record.items?.[key]?.doneAt);
}

export function itemDoneAt(record, key) {
  return record?.items?.[key]?.doneAt ?? null;
}

export function remainingItems(record) {
  if (!record || record.finishedAt) return [];
  return ACCOUNT_ITEM_KEYS.filter((key) => !record.items?.[key]?.doneAt);
}

export function nextItem(record) {
  return remainingItems(record)[0] ?? null;
}

// What opens after an item is finished during setup: the next item still to do in list
// order, or null once none is (setup is then finished and the dashboard opens). An
// established account has no next item: the item stays open.
export function itemAfterConfirm(record) {
  if (!record || record.finishedAt) return null;
  return nextItem(record);
}

// The item the account page opens on: during setup, the first still to do; on an
// established account, the first in the list.
export function openingItem(record) {
  return accountPhase(record) === 'setup' ? nextItem(record) : ACCOUNT_ITEM_KEYS[0];
}

// Where signing in lands: the account page while setup is unfinished, otherwise the
// dashboard. A page name, to which the caller adds its own query string.
export function signInLanding(record) {
  return accountPhase(record) === 'setup' ? './account.html' : './';
}

const freshRecord = (token, now) => ({ version: RECORD_VERSION, invitation: token, startedAt: stamp(now), finishedAt: null, items: {}, corrections: [], settings: {} });

// The invitation link starts setup in its tab. The same link reloaded keeps the setup it started.
export function startSetup(storage = tabStorage(), { token = '', now = Date.now() } = {}) {
  const current = readAccount(storage);
  if (current && !current.finishedAt && current.invitation === token) return current;
  return writeAccount(storage, freshRecord(token, now));
}

// Setup from the top in this tab, whatever was done before: the record, the calendar it
// set and the visits moved since. A link that works once belongs to the live service; here
// the invitation is opened again and again, and each time starts over.
export function restartSetup(storage = tabStorage(), { token = '', now = Date.now() } = {}) {
  leaveSetup(storage);
  return writeAccount(storage, freshRecord(token, now));
}

// The invitation is spent once her sign-in exists.
export function invitationUsed(record, token) {
  if (!record || !token || record.invitation !== token) return false;
  return Boolean(record.finishedAt || record.items?.signIn?.doneAt);
}

// One change to the stored record. An established account with no record gets one the
// first time she changes something on the account page, already finished, so it stays
// established.
export function updateAccount(storage, change, now = Date.now()) {
  const current = readAccount(storage) ?? { version: RECORD_VERSION, invitation: null, startedAt: null, finishedAt: stamp(now), items: {}, corrections: [], settings: {} };
  const next = change(structuredClone(current)) ?? current;
  return writeAccount(storage, next);
}

export function completeItem(storage, key, detail = {}, now = Date.now()) {
  if (!ACCOUNT_ITEM_KEYS.includes(key)) throw new Error(`Unknown account item: ${key}`);
  return updateAccount(storage, (record) => {
    record.items[key] = { ...(record.items[key] ?? {}), ...detail, doneAt: record.items[key]?.doneAt ?? stamp(now) };
    return record;
  });
}

// A setting kept as it is made, whether or not its item is done yet.
export function saveSetting(storage, name, value) {
  return updateAccount(storage, (record) => {
    record.settings = { ...(record.settings ?? {}), [name]: value };
    return record;
  });
}

export function readSetting(record, name, fallback = null) {
  return record?.settings?.[name] ?? fallback;
}

// A correction to what Aleron entered: recorded, and sent to Aleron to verify. The item
// is done either way.
export function recordCorrection(storage, { item, field, from, to }, now = Date.now()) {
  return updateAccount(storage, (record) => {
    record.corrections = [...(record.corrections ?? []).filter((entry) => !(entry.item === item && entry.field === field)), { item, field, from, to, at: stamp(now), sentTo: 'Aleron' }];
    return record;
  });
}

export function correctionsFor(record, item) {
  return (record?.corrections ?? []).filter((entry) => entry.item === item);
}

// The last item still to do is confirmed: setup is finished and the account established.
export function finishSetup(storage, now = Date.now()) {
  const current = readAccount(storage);
  if (!current || current.finishedAt || remainingItems(current).length) return current;
  return updateAccount(storage, (record) => {
    record.finishedAt = stamp(now);
    return record;
  }, now);
}
