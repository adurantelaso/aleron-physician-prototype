// The account page's views: functions that return HTML strings, escaped with esc, as the
// dashboard's views are. accountPage.js owns the state, the events and the parts that move
// on their own (the availability editor).
//
// The page is the chart's side column (sideRail.js) beside the open item, as a chart's
// Encounters, Notes and Orders are. During setup the column is headed Account setup, says
// under it how far she is, and lists every item with where it stands; the open item is
// marked as a chart marks its open row, and fills the page beside it as a document: its name
// and where it stands at its head, then what it holds, as a chart's documents hold it
// (labelled rows on the page's ground, a hairline between them, no card), then Confirm or
// Continue. Setup cannot be put off; confirming the last item still to do opens the
// dashboard. After setup, the same page, reached from the menu on her name, is headed
// Account and counts nothing.
import { esc } from '../html.js?v=html-1';
import { shortDay, clockTime, longDay } from '../dates.js?v=dates-1';
import { signatureStamp } from '../recordViews.js?v=amd-2';
import { railGroupHTML, railHeadHTML, railLayoutHTML, railListHTML, railRowHTML, railSelectHTML } from '../sideRail.js?v=amd-1';
import { physicianDisplayName, physicianInitials } from '../sessionChrome.js?v=amd-1';
import { ACCOUNT_ITEMS, accountPhase, correctionsFor, itemDone, itemDoneAt, openingItem, readSetting } from './accountState.js?v=account-7';
import { maskPhone } from './signInSetup.js?v=account-3';
import { bookableStates, licenseExpiryWords, licenseReach, licenseStatusWords, listPhrase } from './clinicianAccount.js?v=account-2';
import { POLICIES, POLICY_VERSION } from './policies.js?v=account-2';
import { testVisitHeldWords, testVisitWhen } from '../testVisit.js?v=test-visit-2';

const TITLES = Object.fromEntries(ACCOUNT_ITEMS);
export const INTRODUCTION_WORD_LIMIT = 60;

// The column's headline.
export const HEADLINES = Object.freeze({
  setup: 'Account setup',
  established: 'Account'
});

// How her code reaches her, said one way: by text, to the number she typed when she chose
// it, or on an account set up before, the number on file.
export function secondStepWords(method, account, phone = '') {
  if (method === 'email') return `Code by email to ${maskEmail(account.email)}`;
  if (method === 'app') return 'Code from an authenticator app';
  return `Code by text message to ${maskPhone(phone) || account.phoneMasked}`;
}

export function maskEmail(value) {
  const [name = '', domain = ''] = String(value ?? '').split('@');
  return domain ? `${name.slice(0, 1)}••••@${domain}` : '';
}

export function wordCount(value) {
  return String(value ?? '').trim().split(/\s+/).filter(Boolean).length;
}

// The details as Aleron entered them, with a correction she sent in place of the original.
export function professionalRows(account) {
  const { physician } = account;
  return [
    ['name', 'Name', [physician.givenName, physician.familyName].filter(Boolean).join(' ')],
    ['credential', 'Credentials', physician.credential],
    ['specialty', 'Specialty', physician.specialty],
    ['npi', 'NPI', physician.npi]
  ];
}

// "Anna Reyes, MD", as the chart prints her (sessionChrome.js).
export function signedName(account) {
  return physicianDisplayName(account.physician);
}

// Up to four states are named; more are counted: "8 states".
const NAMED_STATES_LIMIT = 4;
function statesWords(states) {
  return states.length > NAMED_STATES_LIMIT ? `${states.length} states` : listPhrase(states);
}

function dayWords(iso, now) {
  return iso ? shortDay(iso, { now }) : '';
}

// Where an item stands, in a word or two, and whether that reads as done. The test visit
// says what is true of its booking: Booked until it is held, then Done on the day it was
// held; Not booked once the item is done but she cancelled it from her calendar.
export function itemStanding(key, ctx) {
  if (!itemDone(ctx.record, key)) return { words: 'To do', done: false };
  if (key === 'testVisit') {
    const booking = ctx.testVisit ?? null;
    if (booking?.held_at) return { words: `Done ${dayWords(booking.held_at, ctx.now)}`, done: true };
    if (booking) return { words: 'Booked', done: true };
    if (itemDoneAt(ctx.record, key)) return { words: 'Not booked', done: false };
  }
  const at = itemDoneAt(ctx.record, key);
  return { words: at ? `Done ${dayWords(at, ctx.now)}` : 'Done', done: true };
}

// How far setup is: the items done, of all of them, counted as the rows say them.
export function progressWords(ctx) {
  const done = ACCOUNT_ITEMS.filter(([key]) => itemStanding(key, ctx).done).length;
  return `${done} of ${ACCOUNT_ITEMS.length} done`;
}

// Once the account is set up the page has its way back to the dashboard, worded as the
// chart's is. During setup the dashboard is closed, so there is none.
export function topHTML(account, { established = false } = {}) {
  const back = established ? '<button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-account-dashboard>Back to dashboard</button>' : '';
  return `<header class="account-top">
    <div class="brand">aleron<span>MD</span></div>
    <div class="account-who"><span>${esc(physicianDisplayName(account.physician))}</span>${back}<button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-account-sign-out>Sign out</button></div>
  </header>`;
}

// The column's list: every item, in order, each a row that opens it. During setup each row
// says under its name where the item stands, and what is still to do is in the advisory
// colour, as a chart flags what the physician still owes. An established account's rows are
// its names alone, since every item is done.
export function listHTML(ctx) {
  const phase = accountPhase(ctx.record);
  const label = phase === 'established' ? 'Account' : 'Setup';
  const rows = ACCOUNT_ITEMS.map(([key, title]) => {
    const standing = itemStanding(key, ctx);
    const line = phase === 'established' ? [] : [{ text: standing.words, flag: !standing.done }];
    return railRowHTML({ attrs: `data-account-open="${key}"`, title, line, on: key === ctx.ui?.open }, esc);
  });
  return railListHTML(label, railGroupHTML({ label, heading: false, rows }, esc), esc);
}

// The column's head: the headline, and during setup how far she is, under it. On a narrow
// window the column gives way to a select of the same rows beside the headline (styles.css).
export function headHTML(ctx) {
  const phase = accountPhase(ctx.record);
  const open = ctx.ui?.open ?? null;
  const options = ACCOUNT_ITEMS.map(([key, title]) => ({
    value: key,
    text: phase === 'established' ? title : `${title}, ${itemStanding(key, ctx).words}`,
    on: key === open
  }));
  const select = railSelectHTML({
    label: phase === 'established' ? 'Section' : 'Step',
    attrs: 'data-account-select',
    groups: [{ label: HEADLINES[phase], heading: false, options }]
  }, esc);
  const progress = phase === 'established' ? '' : `<p class="account-progress" data-account-progress>${esc(progressWords(ctx))}</p>`;
  return railHeadHTML({ title: HEADLINES[phase], select: `${select}${progress}` }, esc);
}

// The open item's head, as a chart's document's: its name, then where it stands.
function docHeadHTML(title, standing = '') {
  const said = standing ? `<span class="rs-model-separator" aria-hidden="true">|</span><small>${esc(standing)}</small>` : '';
  return `<header class="rec-doc-head"><div class="rec-doc-title"><h2 id="account-doc-title">${esc(title)}</h2>${said}</div></header>`;
}

// What an item holds sits on the page's ground, as a chart document's parts do: no panel, no
// shaded head, no card. Labelled rows are the chart's (styles.css, .rec-doc .rec-fields): the
// label in its own column on the edge the sentence above starts on, the value beside it, a
// hairline between rows. Rows of several columns (account-rows, account.css) are drawn the
// same way, their column names, where they need them, in the secondary ink and unshaded.
const part = (body, label) => `<section class="account-part"${label ? ` aria-label="${esc(label)}"` : ''}>${body}</section>`;
const fields = (rows) => `<table class="rec-fields"><tbody>${rows.map(([term, value]) => `<tr><th scope="row">${esc(term)}</th><td>${esc(value)}</td></tr>`).join('')}</tbody></table>`;
const rowsTable = ({ cols, head = null, body, className = '' }) => `<div class="account-rows-scroll"><table class="account-rows${className ? ` ${className}` : ''}"><colgroup>${cols.map((name) => (name ? `<col class="${name}">` : '<col>')).join('')}</colgroup>${head ? `<thead><tr>${head}</tr></thead>` : ''}<tbody>${body}</tbody></table></div>`;

// During setup, an item that is done without a Confirm of its own (the sign-in, the terms, a
// test visit held) offers one way on: Continue opens the next item still to do.
export function settingUp(record) {
  return Boolean(record && !record.finishedAt);
}

export function continueHTML(ctx) {
  return settingUp(ctx.record) ? '<div class="account-actions"><button type="button" class="amd-button" data-variant="primary" data-account-next>Continue</button></div>' : '';
}

// Confirm, with Correct something where Aleron's entries can be corrected, and the line
// that says what stands in the way of Confirm beside them.
function actionsHTML(key, ctx, { confirm = true, correct = false } = {}) {
  const correcting = ctx.ui?.correcting === key;
  const buttons = [
    confirm ? `<button type="button" class="amd-button" data-variant="primary" data-account-confirm="${key}">Confirm</button>` : '',
    correct && !correcting ? `<button type="button" class="amd-button" data-variant="secondary" data-account-correct="${key}">Correct something</button>` : ''
  ].filter(Boolean).join('');
  return buttons ? `<div class="account-actions">${buttons}<p class="account-status" data-account-status aria-live="polite">${esc(ctx.ui?.status ?? '')}</p></div>` : '';
}

// How she signs in: a password at the address she was invited at, and her second step.
function signInBody(ctx) {
  const { account, record } = ctx;
  const signIn = record?.items?.signIn ?? {};
  const rows = [
    ['Method', 'Password'],
    ['Address', account.email],
    ['Second step', secondStepWords(signIn.secondStep ?? account.established.secondStep, account, signIn.phone)]
  ];
  return part(fields(rows), 'Sign-in');
}

// The three policies, each with what it covers and a control that opens it to read.
export function policiesHTML(openKey = null) {
  return `<div class="account-policies">${POLICIES.map((policy) => {
    const open = policy.key === openKey;
    return `<section class="account-policy" aria-labelledby="policy-${policy.key}">
      <div class="account-policy-head"><div><h2 id="policy-${policy.key}">${esc(policy.name)}</h2><p>${esc(policy.covers)}</p></div><button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-policy-toggle="${policy.key}" aria-expanded="${open ? 'true' : 'false'}" aria-label="${esc(`${open ? 'Close' : 'Read'} ${policy.name}`)}">${open ? 'Close' : 'Read'}</button></div>
      ${open ? `<div class="account-policy-text">${policy.text.map((sentence) => `<p>${esc(sentence)}</p>`).join('')}</div>` : ''}
    </section>`;
  }).join('')}</div>`;
}

function termsLine(ctx) {
  const terms = ctx.record?.items?.terms;
  if (!terms?.agreedAt) return `Version ${POLICY_VERSION}.`;
  return `Version ${terms.version}, agreed ${longDay(terms.agreedAt)} at ${clockTime(terms.agreedAt)}. A copy was sent to ${terms.copySentTo ?? ctx.account.email}.`;
}

function professionalBody(ctx) {
  const { account, record } = ctx;
  const correcting = ctx.ui?.correcting === 'professional';
  const corrections = new Map(correctionsFor(record, 'professional').map((entry) => [entry.field, entry]));
  const rows = professionalRows(account).map(([key, label, value]) => {
    const corrected = corrections.get(key);
    const shown = corrected?.to ?? value;
    const cell = correcting
      ? `<input class="amd-input" type="text" data-correct-field="${key}" value="${esc(shown)}" aria-label="${esc(label)}" autocomplete="off">`
      : esc(shown);
    const day = dayWords(account.verifiedOn[key], ctx.now);
    const verified = corrected ? 'Sent to Aleron to verify' : day ? `Verified ${day}` : '';
    return `<tr><th scope="row">${esc(label)}</th><td>${cell}</td><td class="rec-cell-state${corrected ? ' is-flag' : ''}">${esc(verified)}</td></tr>`;
  }).join('');
  return part(rowsTable({ cols: ['account-col-term', '', 'account-col-state'], body: rows }), 'Professional details');
}

function licensesBody(ctx) {
  const { account, record } = ctx;
  const correcting = ctx.ui?.correcting === 'licenses';
  const corrections = new Map(correctionsFor(record, 'licenses').map((entry) => [entry.field, entry]));
  const rows = account.licenses.map((license) => {
    const numberKey = `${license.state}.number`;
    const expiresKey = `${license.state}.expires`;
    const number = corrections.get(numberKey)?.to ?? license.number;
    const expires = corrections.get(expiresKey)?.to ?? license.expires;
    const flagged = corrections.has(numberKey) || corrections.has(expiresKey);
    const numberCell = correcting
      ? `<input class="amd-input" type="text" data-correct-field="${esc(numberKey)}" value="${esc(number)}" aria-label="${esc(`${license.state} license number`)}" autocomplete="off">`
      : esc(number || 'Not yet issued');
    const expiresCell = correcting && license.status !== 'pending'
      ? `<input class="amd-input" type="date" data-correct-field="${esc(expiresKey)}" value="${esc(expires ?? '')}" aria-label="${esc(`${license.state} license expires`)}">`
      : esc(licenseExpiryWords({ ...license, expires }, ctx.now));
    const state = `${esc(license.state)}${license.homeState ? '<small class="rec-row-line">Home state</small>' : ''}`;
    const status = flagged ? 'Sent to Aleron to verify' : licenseStatusWords(license, ctx.now);
    return `<tr><td>${state}</td><td>${numberCell}</td><td class="rec-cell-state${flagged || license.status === 'pending' ? ' is-flag' : ''}">${esc(status)}</td><td>${expiresCell}</td></tr>`;
  }).join('');
  const head = '<th scope="col">State</th><th scope="col">License number</th><th scope="col">Status</th><th scope="col">Expires</th>';
  return `${part(rowsTable({ cols: ['account-col-state-name', '', 'account-col-status', 'account-col-expires'], head, body: rows }), 'Licenses')}
    <p class="account-sentence">${esc(licenseReach(account.licenses))}</p>
    <p class="account-sentence">Confirm that this list matches your own records, or correct what does not.</p>`;
}

// Her name as a chart prints it under what she signs: a note's signature with its day and
// time (signatureStamp, as the chart writes it), and an order's.
function signatureBody(ctx) {
  const name = signedName(ctx.account);
  return part(fields([['On a note', `Signed by ${signatureStamp(name, ctx.now)}`], ['On an order', `Ordered by ${name}`]]), 'Signature');
}

// How members see her as it stands: what she changed, else what Aleron prepared (her
// photograph and a draft introduction, clinicianAccount.js). A photograph removed or an
// introduction cleared stays so.
export function profileShown(account, record) {
  const saved = readSetting(record, 'profile', {}) ?? {};
  const prepared = account?.profile ?? {};
  return { photo: saved.photo ?? prepared.photo ?? '', intro: saved.intro ?? prepared.intro ?? '' };
}

// The card a member sees: her photograph or initials, her name with credential, title and
// specialty, the states she can be booked in, and her own introduction.
export function memberCardHTML(account, { photo = '', intro = '' } = {}) {
  const physician = account.physician;
  const name = physicianDisplayName(physician);
  const face = photo
    ? `<img class="account-card-photo" src="${esc(photo)}" alt="${esc(name)}">`
    : `<span class="account-card-initials" aria-hidden="true">${esc(physicianInitials(physician))}</span>`;
  const role = [physician.title, physician.specialty].filter(Boolean).join(' · ');
  const states = bookableStates(account.licenses);
  return `${face}
    <div class="account-card-who"><strong>${esc(name)}</strong>${role ? `<span>${esc(role)}</span>` : ''}${states.length ? `<span>${esc(`Sees members in ${statesWords(states)}`)}</span>` : ''}</div>
    ${String(intro).trim() ? `<p class="account-card-intro">${esc(String(intro).trim())}</p>` : ''}`;
}

export function introCountWords(intro) {
  const count = wordCount(intro);
  return count > INTRODUCTION_WORD_LIMIT ? `${count} words. Keep it to ${INTRODUCTION_WORD_LIMIT}.` : `${count} of ${INTRODUCTION_WORD_LIMIT} words`;
}

function profileBody(ctx) {
  const { photo, intro } = profileShown(ctx.account, ctx.record);
  return `<div class="account-profile">
    <div class="account-profile-fields">
      <div class="account-field"><span class="account-label" id="photo-label">Photograph</span>
        <div class="account-inline"><button type="button" class="amd-button" data-variant="secondary" data-photo-choose aria-describedby="photo-label">${photo ? 'Change photograph' : 'Choose a photograph'}</button>${photo ? '<button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-photo-remove aria-label="Remove photograph">Remove</button>' : ''}</div>
        <input type="file" accept="image/*" data-photo-input hidden>
      </div>
      <div class="account-field"><label class="account-label" for="account-intro">Introduction</label><textarea class="amd-input" id="account-intro" data-intro rows="6" maxlength="800" aria-describedby="account-intro-count">${esc(intro)}</textarea><small id="account-intro-count" data-intro-count>${esc(introCountWords(intro))}</small></div>
    </div>
    <article class="account-member-card" data-member-card aria-label="As a member sees you">${memberCardHTML(ctx.account, { photo, intro })}</article>
  </div>`;
}

// What she is told about, against how. In the app is always on.
export const NOTIFICATION_TOPICS = Object.freeze([
  ['result', 'A new result'],
  ['message', 'A patient’s message'],
  ['visit', 'An upcoming visit'],
  ['license', 'A license issued or due to lapse']
]);
export const NOTIFICATION_CHANNELS = Object.freeze([['app', 'In the app'], ['email', 'Email'], ['text', 'Text message']]);
export const DEFAULT_NOTIFICATIONS = Object.freeze({
  topics: { result: { email: true, text: false }, message: { email: true, text: false }, visit: { email: false, text: true }, license: { email: true, text: false } },
  quietFrom: '21:00',
  quietUntil: '07:00'
});

export function notificationSettings(record) {
  const saved = readSetting(record, 'notifications', null) ?? {};
  const topics = Object.fromEntries(NOTIFICATION_TOPICS.map(([key]) => [key, { ...DEFAULT_NOTIFICATIONS.topics[key], ...(saved.topics?.[key] ?? {}) }]));
  return { topics, quietFrom: saved.quietFrom ?? DEFAULT_NOTIFICATIONS.quietFrom, quietUntil: saved.quietUntil ?? DEFAULT_NOTIFICATIONS.quietUntil };
}

function notificationsBody(ctx) {
  const settings = notificationSettings(ctx.record);
  const head = `<th scope="col">Told about</th>${NOTIFICATION_CHANNELS.map(([, label]) => `<th scope="col" class="account-col-check">${esc(label)}</th>`).join('')}`;
  const rows = NOTIFICATION_TOPICS.map(([topic, label]) => `<tr><td>${esc(label)}</td>${NOTIFICATION_CHANNELS.map(([channel, channelLabel]) => {
    // In the app is not a choice: the cell says so in a word.
    if (channel === 'app') return '<td class="account-col-check account-always">Always</td>';
    const on = Boolean(settings.topics[topic][channel]);
    return `<td class="account-col-check"><label class="account-check"><input class="amd-checkbox" type="checkbox" data-notify-topic="${topic}" data-notify-channel="${channel}"${on ? ' checked' : ''} aria-label="${esc(`${label}, ${channelLabel.toLowerCase()}`)}"></label></td>`;
  }).join('')}</tr>`).join('');
  return `${part(rowsTable({ cols: ['', 'account-col-check', 'account-col-check', 'account-col-check'], head, body: rows, className: 'account-notify' }), 'How you are told')}
    <section class="account-group" aria-labelledby="quiet-title">
      <h2 id="quiet-title">Quiet hours</h2>
      <div class="account-inline ws-avail-hours"><input class="amd-input" type="time" step="900" value="${esc(settings.quietFrom)}" data-quiet="quietFrom" aria-label="Quiet from"><span>to</span><input class="amd-input" type="time" step="900" value="${esc(settings.quietUntil)}" data-quiet="quietUntil" aria-label="Quiet until"></div>
      <p>A critical result reaches you at any hour.</p>
    </section>`;
}

// The test visit, booked as on a booking page: the month's days, Monday to Sunday as the
// calendar's Month is (workspaceView.js), the days with an open 15-minute start marked and
// choosable and the rest quiet, today marked as the calendar marks it; this month, and a step
// to the next. Beside the month, the open starts of the day chosen, in her time zone. It opens
// on the first day with a time, chosen, so there is never an empty step; choosing a time
// lets her book. The open times are testVisitDays' (testVisit.js), from her hours, time off
// and other visits. Booked, it says when, with a way to change it; held, it says so. Before
// her hours are confirmed there is nothing to choose from.
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const BACK_GLYPH = '<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6 8.5 12l6 6"/></svg>';
const FORWARD_GLYPH = '<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>';

function dateParts(iso) {
  const [year, month, day] = String(iso).split('-').map(Number);
  return { year, month, day, weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay() };
}
const isoOf = (year, month, day) => new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10);
// "2026-11" moved by a number of months.
export function shiftMonthKey(key, count) {
  const [year, month] = String(key).split('-').map(Number);
  return isoOf(year, month + count, 1).slice(0, 7);
}
// "Tuesday, November 17"
const dayName = (iso) => {
  const { month, day, weekday } = dateParts(iso);
  return `${WEEKDAY_NAMES[weekday]}, ${MONTH_NAMES[month - 1]} ${day}`;
};

// The month shown: the one she stepped to, else the chosen day's, within this month and next.
export function testVisitMonth(days, pick = {}, today = '', stepped = null) {
  const first = String(today).slice(0, 7);
  const last = shiftMonthKey(first, 1);
  if (stepped === first || stepped === last) return stepped;
  const chosen = days.find((entry) => entry.date === pick?.date) ?? days[0];
  return chosen ? chosen.date.slice(0, 7) : first;
}

export function testVisitPickerHTML(days, pick = {}, today = '', { month: stepped = null, zone = '' } = {}) {
  if (!days.length) return '<p class="account-sentence">There is no open time in your hours for this visit.</p>';
  const day = days.find((entry) => entry.date === pick?.date) ?? days[0];
  const time = day.times.includes(pick?.time) ? pick.time : null;
  const open = new Map(days.map((entry) => [entry.date, entry.times]));
  const month = testVisitMonth(days, pick, today, stepped);
  const [year, monthNumber] = month.split('-').map(Number);
  const length = dateParts(isoOf(year, monthNumber + 1, 0)).day;
  // Monday first: the days before the 1st in its week are left blank.
  const lead = (dateParts(isoOf(year, monthNumber, 1)).weekday + 6) % 7;
  const blanks = Array.from({ length: lead }, () => '<span class="account-cal-blank" aria-hidden="true"></span>');
  const cells = Array.from({ length }, (_, index) => {
    const date = isoOf(year, monthNumber, index + 1);
    const times = open.get(date);
    const now = date === today ? ' aria-current="date"' : '';
    if (!times) return `<span class="account-cal-day"${now}>${index + 1}</span>`;
    const label = `${date === today ? 'Today, ' : ''}${dayName(date)}, ${times.length} open ${times.length === 1 ? 'time' : 'times'}`;
    return `<button type="button" class="account-cal-day" data-test-day="${date}" aria-pressed="${date === day.date}" aria-label="${esc(label)}"${now}>${index + 1}</button>`;
  });
  const first = String(today).slice(0, 7);
  const step = (direction, glyph, label, off) => `<button type="button" class="ws-cal-step amd-button" data-variant="tertiary" data-shape="icon" data-test-month="${direction}" aria-label="${label}"${off ? ' disabled' : ''}>${glyph}</button>`;
  const heads = WEEKDAY_NAMES.slice(1).concat(WEEKDAY_NAMES[0]).map((name) => `<span>${name.slice(0, 3)}</span>`).join('');
  const calendar = `<div class="account-cal">
      <div class="account-cal-head"><h3 id="test-visit-month">${esc(`${MONTH_NAMES[monthNumber - 1]} ${year}`)}</h3><div class="account-cal-steps">${step('prev', BACK_GLYPH, 'Previous month', month === first)}${step('next', FORWARD_GLYPH, 'Next month', month !== first)}</div></div>
      <div class="account-cal-heads" aria-hidden="true">${heads}</div>
      <div class="account-cal-grid" role="group" aria-labelledby="test-visit-month">${blanks.join('')}${cells.join('')}</div>
    </div>`;
  const times = `<div class="account-cal-times-part">
      <h3 id="test-visit-day">${esc(dayName(day.date))}${zone ? `<small>${esc(`${zone} time`)}</small>` : ''}</h3>
      <div class="account-cal-times" role="group" aria-labelledby="test-visit-day" data-test-times="${day.date}">${day.times.map((entry) => `<button type="button" data-test-time="${entry}" aria-pressed="${entry === time}">${esc(clockTime(entry))}</button>`).join('')}</div>
    </div>`;
  return `<div class="account-test-picker">${calendar}${times}</div>
    <div class="account-actions"><button type="button" class="amd-button" data-variant="primary" data-test-book${time ? '' : ' disabled'}>Book test visit</button></div>`;
}

function testVisitBody(ctx) {
  const booking = ctx.testVisit ?? null;
  if (!itemDone(ctx.record, 'availability')) {
    return `<p class="account-sentence">Set your hours first.</p>
      <div class="account-actions"><button type="button" class="amd-button" data-variant="primary" data-account-open="availability">Hours and time off</button></div>`;
  }
  if (booking?.held_at) return `<p class="account-result"><strong>${esc(testVisitHeldWords(booking, ctx.now))}</strong></p>${continueHTML(ctx)}`;
  if (booking && !ctx.ui?.testChanging) {
    const onward = settingUp(ctx.record) ? '<button type="button" class="amd-button" data-variant="primary" data-account-next>Continue</button>' : '';
    return `<p class="account-result"><strong>${esc(testVisitWhen(booking))}</strong></p>
      <p class="account-sentence">It is on your calendar. Join it from there when it is time.</p>
      <div class="account-actions"><button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-test-change>Change time</button>${onward}</div>`;
  }
  return testVisitPickerHTML(ctx.testVisitDays ?? [], ctx.ui?.testPick ?? {}, ctx.today ?? '', { month: ctx.ui?.testMonth ?? null, zone: ctx.zone ?? '' });
}

// The one line under an item's headline, where the item has something to say there.
function itemSentence(key, ctx) {
  if (key === 'terms') return termsLine(ctx);
  if (key === 'professional' || key === 'licenses') return `Entered and verified by ${ctx.account.preparedBy}.`;
  if (key === 'signature') return 'How your name reads on what you sign in a chart.';
  if (key === 'testVisit') return 'A 15-minute video visit with Aleron’s team, held from your calendar like a visit with a patient.';
  return '';
}

// The open item, a document on the page's ground: its name and where it stands, the line it
// has to say, what it holds, and Confirm or Continue. An established account's items say
// nothing of where they stand, since every one is done.
export function itemHTML(key, ctx) {
  const bodies = {
    signIn: () => `${signInBody(ctx)}${continueHTML(ctx)}`,
    terms: () => `${policiesHTML(ctx.ui?.policy ?? null)}${continueHTML(ctx)}`,
    professional: () => `${professionalBody(ctx)}${actionsHTML('professional', ctx, { correct: true })}`,
    licenses: () => `${licensesBody(ctx)}${actionsHTML('licenses', ctx, { correct: true })}`,
    signature: () => `${signatureBody(ctx)}${actionsHTML('signature', ctx)}`,
    profile: () => `${profileBody(ctx)}${actionsHTML('profile', ctx)}`,
    availability: () => `<div class="account-availability" data-availability-host></div>${actionsHTML('availability', ctx)}`,
    testVisit: () => testVisitBody(ctx),
    notifications: () => `${notificationsBody(ctx)}${actionsHTML('notifications', ctx)}`
  };
  if (!bodies[key]) return '';
  const sentence = itemSentence(key, ctx);
  const standing = accountPhase(ctx.record) === 'established' ? '' : itemStanding(key, ctx).words;
  return `<article class="rec-doc account-doc" data-account-view="${key}" aria-labelledby="account-doc-title">
    ${docHeadHTML(TITLES[key], standing)}
    ${sentence ? `<p class="account-sentence">${esc(sentence)}</p>` : ''}
    <div class="account-body">${bodies[key]()}</div>
  </article>`;
}

// The page: her name and Sign out across the top, then the column beside the open item. With
// none named, the item the page opens on (openingItem).
export function pageHTML(ctx) {
  const open = ctx.ui?.open ?? openingItem(ctx.record);
  const shown = { ...ctx, ui: { ...(ctx.ui ?? {}), open } };
  const page = itemHTML(open, shown);
  return `${topHTML(ctx.account, { established: accountPhase(ctx.record) === 'established' })}${railLayoutHTML({ className: 'account-layout', head: headHTML(shown), list: listHTML(shown), page: `<div class="side-rail-page">${page}</div>` })}`;
}
