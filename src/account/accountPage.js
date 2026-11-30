// The account page (account.html): her account setup, which opens the dashboard once it is
// finished and cannot be put off, and later the same items to review or change. The views
// are in accountViews.js: the chart's side column with every item, beside the open one. This
// module holds what is on screen, binds the events after each render, and mounts the parts
// that run on their own: the availability editor (availabilityEditor.js). The test visit is
// booked here from the open times her hours leave beside the visits already on her schedule
// (testVisit.js).
import { loadClinicianAccount } from './clinicianAccount.js?v=account-2';
import {
  ACCOUNT_ITEMS, ACCOUNT_ITEM_KEYS, accountPhase, accountStore, completeItem, itemAfterConfirm, correctionsFor, finishSetup, openingItem, readAccount, readSetting, recordCorrection, saveSetting
} from './accountState.js?v=account-7';
import {
  INTRODUCTION_WORD_LIMIT, introCountWords, memberCardHTML, notificationSettings, pageHTML, profileShown, professionalRows, shiftMonthKey, testVisitMonth, wordCount
} from './accountViews.js?v=amd-2';
import { defaultAvailability, physicianTimeZone, readStoredAvailability, readStoredTimeOff, timeZoneName } from '../availability.js?v=availability-2';
import { loadWorkspacePreview } from '../workspaceData.js?v=video-3';
import { bookTestVisit, readTestVisit, scheduleWithTestVisit, testVisitDays, zonedNow } from '../testVisit.js?v=test-visit-2';
import { readStoredSession, writeStoredSession } from '../sessionChrome.js?v=amd-1';

const root = document.getElementById('account');
// The tab's own storage while it holds a setup, otherwise the shared one (accountState.js).
const storage = accountStore();
// A photograph is kept no larger than this on its longer side.
const PHOTO_EDGE = 640;
const TITLES = Object.fromEntries(ACCOUNT_ITEMS);

let account = null;
// The visits already on her schedule, which the test visit must keep clear of.
let scheduled = [];
let ui = freshUi(null);
let mounted = null;
// The row that adds time off as she left it, open or not and what is typed in it, kept while
// the page is open so another item and back again loses nothing.
let timeOffDraft = null;

function freshUi(open) {
  return { open, correcting: null, status: '', policy: null, testPick: null, testMonth: null, testChanging: false };
}

// The address this page was opened with, carried on every link, without the invitation.
function query(extra = {}) {
  const params = new URLSearchParams(window.location.search);
  params.delete('invite');
  for (const [key, value] of Object.entries(extra)) params.set(key, value);
  const text = params.toString();
  return text ? `?${text}` : '';
}

const ITEM_HASH = /^#([A-Za-z]+)$/;
function itemFromHash() {
  return ITEM_HASH.exec(window.location.hash)?.[1] ?? null;
}

function context() {
  const now = new Date();
  // The calendar reads this browser's clock, so the picker does too and the two agree.
  const here = zonedNow(now);
  const days = ui.open === 'testVisit'
    ? testVisitDays({ availability: readStoredAvailability(storage) ?? defaultAvailability(), timeOff: readStoredTimeOff(storage), visits: scheduled, now: here })
    : [];
  return { account, record: readAccount(storage), now, ui, testVisit: readTestVisit(storage), testVisitDays: days, today: here.date, zone: timeZoneName(physicianTimeZone(storage)) ?? '' };
}

// Booking the test visit completes its item, so setup can finish, and stays on the item to
// confirm it: the day and time, where it is held from, Change time and Continue.
function bookTestVisitPicked() {
  const pick = ui.testPick;
  if (!pick?.date || !pick?.time || !bookTestVisit(storage, pick)) return;
  completeItem(storage, 'testVisit', { date: pick.date, time: pick.time });
  ui = freshUi('testVisit');
  render();
  root.querySelector('[data-test-change]')?.focus();
}

function unmount() {
  const draft = mounted?.draft?.();
  if (draft) timeOffDraft = draft;
  mounted?.stop?.();
  mounted = null;
}

// The column scrolls on its own when it is taller than the window: the open row is kept in
// sight, so where she is shows on every item.
function keepOpenRowInView() {
  const column = root.querySelector('.account-layout > .side-rail');
  const row = column?.querySelector('.side-rail-item.on');
  if (!column || !row) return;
  const box = column.getBoundingClientRect();
  const at = row.getBoundingClientRect();
  if (!at.height || column.scrollHeight <= column.clientHeight) return;
  const foot = parseFloat(getComputedStyle(column).paddingBottom) || 0;
  const bottom = Math.min(box.bottom, window.innerHeight) - foot;
  if (at.bottom > bottom) column.scrollTop += at.bottom - bottom;
  else if (at.top < box.top) column.scrollTop -= box.top - at.top;
}

function render() {
  unmount();
  root.innerHTML = pageHTML(context());
  bind();
  if (ui.open === 'availability') mountAvailability();
  keepOpenRowInView();
  document.title = `${TITLES[ui.open] ?? 'Account'} · Aleron MD`;
}

function openItem(key) {
  if (!ACCOUNT_ITEM_KEYS.includes(key)) return;
  history.pushState(null, '', `${window.location.pathname}${window.location.search}#${key}`);
  ui = freshUi(key);
  render();
  window.scrollTo(0, 0);
}

// The last item still to do is confirmed: setup is finished and her day opens, the dashboard
// with the page's own address.
function openDashboard() {
  unmount();
  finishSetup(storage);
  window.location.href = `./${query()}`;
}

function setStatus(message) {
  ui.status = message;
  const line = root.querySelector('[data-account-status]');
  if (line) line.textContent = message;
}

// What she typed over Aleron's entries, against what was there before: each change is a
// correction sent to Aleron to verify.
function sendCorrections(key) {
  const before = new Map();
  if (key === 'professional') for (const [field, , value] of professionalRows(account)) before.set(field, value);
  if (key === 'licenses') {
    for (const license of account.licenses) {
      before.set(`${license.state}.number`, license.number);
      before.set(`${license.state}.expires`, license.expires ?? '');
    }
  }
  const earlier = new Map(correctionsFor(readAccount(storage), key).map((entry) => [entry.field, entry.to]));
  root.querySelectorAll('[data-correct-field]').forEach((input) => {
    const field = input.dataset.correctField;
    const value = input.value.trim();
    const shown = earlier.get(field) ?? before.get(field) ?? '';
    if (value !== shown) recordCorrection(storage, { item: key, field, from: before.get(field) ?? '', to: value });
  });
}

function confirmItem(key) {
  if (key === 'profile') {
    const { intro } = profileShown(account, readAccount(storage));
    const words = wordCount(intro);
    if (!words) return setStatus('Write a short introduction first.');
    if (words > INTRODUCTION_WORD_LIMIT) return setStatus(`Keep your introduction to ${INTRODUCTION_WORD_LIMIT} words.`);
  }
  // Time off typed but not added is added first; if it cannot be, the row says why and the
  // item is not confirmed.
  if (key === 'availability' && mounted?.addTyped?.().problem) return;
  if ((key === 'professional' || key === 'licenses') && ui.correcting === key) sendCorrections(key);
  if (key === 'notifications') saveSetting(storage, 'notifications', notificationSettings(readAccount(storage)));
  completeItem(storage, key);
  carryOn();
}

// During setup, finishing an item opens the next one still to do, in list order, and once
// none remains, the dashboard. On an established account the item stays open, showing what
// was kept.
function carryOn() {
  const record = readAccount(storage);
  if (record?.startedAt && !record.finishedAt && accountPhase(record) === 'established') return openDashboard();
  if (accountPhase(record) === 'established') {
    ui = freshUi(ui.open);
    return render();
  }
  const next = itemAfterConfirm(record);
  if (next) openItem(next);
  else openDashboard();
}

// A photograph from her computer, shown at once, and kept small enough to store.
function readPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, PHOTO_EDGE / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(image.naturalWidth * scale);
      canvas.height = Math.round(image.naturalHeight * scale);
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.86));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('That file is not a photograph this browser can read.'));
    };
    image.src = url;
  });
}

// Aleron's photograph of her is kept on this machine only (assets/team, outside Git). Where it
// cannot be loaded, the card shows her initials, as it does with no photograph.
function imageLoads(src) {
  if (!src) return Promise.resolve(false);
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;
  });
}

function profileNow() {
  return readSetting(readAccount(storage), 'profile', {}) ?? {};
}

function redrawCard() {
  const profile = profileShown(account, readAccount(storage));
  const card = root.querySelector('[data-member-card]');
  if (card) card.innerHTML = memberCardHTML(account, profile);
  const count = root.querySelector('[data-intro-count]');
  if (count) count.textContent = introCountWords(profile.intro ?? '');
}

function bindProfile() {
  const input = root.querySelector('[data-photo-input]');
  root.querySelector('[data-photo-choose]')?.addEventListener('click', () => input?.click());
  input?.addEventListener('change', async () => {
    const file = input.files?.[0];
    if (!file) return;
    try {
      const photo = await readPhoto(file);
      saveSetting(storage, 'profile', { ...profileNow(), photo });
      render();
    } catch (error) {
      setStatus(error.message);
    }
  });
  root.querySelector('[data-photo-remove]')?.addEventListener('click', () => {
    saveSetting(storage, 'profile', { ...profileNow(), photo: '' });
    render();
  });
  root.querySelector('[data-intro]')?.addEventListener('input', (event) => {
    saveSetting(storage, 'profile', { ...profileNow(), intro: event.target.value });
    if (ui.status) setStatus('');
    redrawCard();
  });
}

function bindNotifications() {
  const save = (change) => {
    const settings = notificationSettings(readAccount(storage));
    change(settings);
    saveSetting(storage, 'notifications', settings);
  };
  root.querySelectorAll('[data-notify-topic]').forEach((box) => box.addEventListener('change', () => save((settings) => {
    settings.topics[box.dataset.notifyTopic][box.dataset.notifyChannel] = box.checked;
  })));
  root.querySelectorAll('[data-quiet]').forEach((field) => field.addEventListener('change', () => {
    if (!/^\d{2}:\d{2}$/.test(field.value)) return;
    save((settings) => { settings[field.dataset.quiet] = field.value; });
  }));
}

async function mountAvailability() {
  const host = root.querySelector('[data-availability-host]');
  if (!host) return;
  try {
    const { mountAvailabilityEditor } = await import('../availabilityEditor.js?v=amd-1');
    if (!host.isConnected) return;
    const editor = mountAvailabilityEditor(host, { storage, today: account.today, visits: scheduleWithTestVisit(scheduled, readTestVisit(storage)), draft: timeOffDraft });
    mounted = { stop: () => editor?.stop?.(), draft: () => editor.draft(), addTyped: () => editor.addTyped() };
  } catch {
    host.innerHTML = '<p class="account-problem">Your hours could not be opened. Reload the page to try again.</p>';
  }
}

function bind() {
  root.querySelector('[data-account-sign-out]')?.addEventListener('click', () => {
    unmount();
    writeStoredSession(window.sessionStorage, 'signed_out');
    window.location.href = `./login.html${query()}`;
  });
  root.querySelector('[data-account-dashboard]')?.addEventListener('click', () => {
    unmount();
    window.location.href = `./${query()}`;
  });
  root.querySelectorAll('[data-account-open]').forEach((row) => row.addEventListener('click', () => openItem(row.dataset.accountOpen)));
  // On a narrow window the column is a select of the same items.
  root.querySelector('[data-account-select]')?.addEventListener('change', (event) => openItem(event.target.value));
  root.querySelector('[data-account-next]')?.addEventListener('click', carryOn);
  root.querySelectorAll('[data-account-confirm]').forEach((button) => button.addEventListener('click', () => confirmItem(button.dataset.accountConfirm)));
  root.querySelectorAll('[data-account-correct]').forEach((button) => button.addEventListener('click', () => {
    ui.correcting = button.dataset.accountCorrect;
    render();
    root.querySelector('[data-correct-field]')?.focus();
  }));
  root.querySelectorAll('[data-policy-toggle]').forEach((button) => button.addEventListener('click', () => {
    ui.policy = ui.policy === button.dataset.policyToggle ? null : button.dataset.policyToggle;
    render();
  }));
  root.querySelectorAll('[data-test-day]').forEach((button) => button.addEventListener('click', () => {
    ui.testPick = { date: button.dataset.testDay, time: null };
    render();
    root.querySelector(`[data-test-day="${button.dataset.testDay}"]`)?.focus();
  }));
  // A time belongs to the day whose times are showing.
  root.querySelectorAll('[data-test-time]').forEach((button) => button.addEventListener('click', () => {
    ui.testPick = { date: button.closest('[data-test-times]')?.dataset.testTimes ?? null, time: button.dataset.testTime };
    render();
    root.querySelector(`[data-test-time="${button.dataset.testTime}"]`)?.focus();
  }));
  // Stepping a month shows it; the day chosen, and its times, stay as they were.
  root.querySelectorAll('[data-test-month]').forEach((button) => button.addEventListener('click', () => {
    const { testVisitDays: days, today } = context();
    const shown = testVisitMonth(days, ui.testPick ?? {}, today, ui.testMonth);
    ui.testMonth = shiftMonthKey(shown, button.dataset.testMonth === 'next' ? 1 : -1);
    render();
    const step = root.querySelector(`[data-test-month="${button.dataset.testMonth}"]`);
    (step && !step.disabled ? step : root.querySelector('[data-test-month]:not(:disabled)'))?.focus();
  }));
  root.querySelector('[data-test-book]')?.addEventListener('click', bookTestVisitPicked);
  // Changing the time opens the picker on the day booked.
  root.querySelector('[data-test-change]')?.addEventListener('click', () => {
    ui.testChanging = true;
    ui.testPick = { date: readTestVisit(storage)?.date ?? null, time: null };
    render();
    root.querySelector('[data-test-day][aria-pressed="true"]')?.focus();
  });
  if (ui.open === 'profile') bindProfile();
  if (ui.open === 'notifications') bindNotifications();
}

async function boot() {
  if (readStoredSession(window.sessionStorage) !== 'active') {
    window.location.replace(`./login.html${query()}`);
    return;
  }
  try {
    account = await loadClinicianAccount();
    if (!(await imageLoads(account.profile.photo))) account = { ...account, profile: { ...account.profile, photo: '' } };
  } catch {
    root.innerHTML = '<div class="account-column"><p class="account-problem">Your account could not be opened. Reload the page to try again.</p></div>';
    return;
  }
  try {
    scheduled = (await loadWorkspacePreview())?.visits ?? [];
  } catch {
    scheduled = [];
  }
  // A setup with every item done that was never marked finished is finished now.
  finishSetup(storage);
  // An item named in the address opens, unless it is not one of hers; otherwise the page
  // opens on the first item still to do (openingItem).
  const named = () => {
    const key = itemFromHash();
    return ACCOUNT_ITEM_KEYS.includes(key) ? key : openingItem(readAccount(storage));
  };
  ui = freshUi(named());
  render();
  window.addEventListener('popstate', () => {
    ui = freshUi(named());
    render();
  });
  window.addEventListener('pagehide', unmount);
}

boot();
