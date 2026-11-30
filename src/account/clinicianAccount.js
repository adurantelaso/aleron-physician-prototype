// What Aleron prepared for the physician before inviting her: her name, credential, title,
// specialty and NPI, the address she was invited at, her state licenses and when each was
// verified, and how members see her, her photograph and a draft introduction
// (fixtures/clinician_account.json). The file states its days relative to today,
// as the workspace file does; they are resolved here into calendar days, the physician's
// own local days.
import { longDay, shortDay } from '../dates.js?v=dates-1';
import { normalizeTimeZone, readStoredTimeZone, writeStoredTimeZone } from '../availability.js?v=availability-2';

export const CLINICIAN_ACCOUNT_URL = './fixtures/clinician_account.json';

const pad = (value) => String(value).padStart(2, '0');
const localDate = (now) => `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

function shiftDate(iso, days) {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

const offsetDate = (offset, today) => (Number.isInteger(offset) ? shiftDate(today, offset) : null);
const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : '');

const LICENSE_STATUSES = new Set(['active', 'telehealth', 'pending']);

export function resolveClinicianAccount(raw, now = new Date()) {
  const today = localDate(now);
  const physician = raw?.physician ?? {};
  const verified = raw?.verified_day_offset ?? {};
  return {
    today,
    preparedBy: text(raw?.prepared_by),
    preparedOn: offsetDate(raw?.prepared_day_offset, today),
    physician: {
      givenName: text(physician.given_name),
      familyName: text(physician.family_name),
      credential: text(physician.credential),
      title: text(physician.title),
      specialty: text(physician.specialty),
      npi: text(physician.npi)
    },
    verifiedOn: Object.fromEntries(Object.entries(verified).map(([key, offset]) => [key, offsetDate(offset, today)])),
    timeZone: normalizeTimeZone(text(raw?.time_zone)),
    email: text(raw?.email),
    phoneMasked: text(raw?.phone_masked),
    invitation: {
      token: text(raw?.invitation?.token),
      sentOn: offsetDate(raw?.invitation?.sent_day_offset, today),
      expiresInDays: Number.isInteger(raw?.invitation?.expires_in_days) ? raw.invitation.expires_in_days : 7
    },
    licenses: (Array.isArray(raw?.licenses) ? raw.licenses : [])
      .filter((entry) => text(entry?.state) && LICENSE_STATUSES.has(entry?.status))
      .map((entry) => ({
        state: text(entry.state),
        homeState: entry.home_state === true,
        number: text(entry.number),
        status: entry.status,
        limit: text(entry.limit),
        expires: offsetDate(entry.expires_day_offset, today),
        expected: offsetDate(entry.expected_day_offset, today),
        verifiedOn: offsetDate(entry.verified_day_offset, today)
      })),
    // The photograph is kept on this machine only (assets/team, outside Git); the account
    // page shows her initials where it is not.
    profile: { photo: text(raw?.profile?.photo), intro: text(raw?.profile?.introduction) },
    termsVersion: text(raw?.terms_version),
    established: { provider: text(raw?.established?.provider) || 'password', secondStep: text(raw?.established?.second_step) || 'text' }
  };
}

export async function loadClinicianAccount({ fetchImpl = globalThis.fetch, url = CLINICIAN_ACCOUNT_URL, now = new Date() } = {}) {
  const response = await fetchImpl(url, { cache: 'no-store' });
  if (!response.ok) throw new Error(`The account file could not be read (${response.status}).`);
  return resolveClinicianAccount(await response.json(), now);
}

// "Dr. Reyes", as a letter addresses her.
export function formalName(physician) {
  return physician?.familyName ? `Dr. ${physician.familyName}` : '';
}

// A list in a sentence: "Illinois, California and Minnesota".
export function listPhrase(parts) {
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}` : parts.join('');
}

// A license's status in words: Active; Telehealth registration with its limit; Pending
// with the day it is expected.
export function licenseStatusWords(license, now = new Date()) {
  if (license.status === 'active') return 'Active';
  if (license.status === 'telehealth') return license.limit ? `Telehealth registration, ${license.limit.charAt(0).toLowerCase()}${license.limit.slice(1)}` : 'Telehealth registration';
  return license.expected ? `Pending, expected ${shortDay(license.expected, { now })}` : 'Pending';
}

export function licenseExpiryWords(license, now = new Date()) {
  if (license.status === 'pending') return 'Not yet issued';
  return license.expires ? shortDay(license.expires, { now, withYear: true }) : 'Not on file';
}

// What her licenses mean for booking, in one sentence: members in which states can book
// with her now, which by video only, and which must wait for a license still pending.
export function licenseReach(licenses) {
  const states = (status) => licenses.filter((license) => license.status === status).map((license) => license.state);
  const now = states('active');
  const video = states('telehealth');
  const pending = states('pending');
  const parts = [];
  if (now.length) parts.push(`members in ${listPhrase(now)} can book with you now`);
  if (video.length) parts.push(`members in ${listPhrase(video)} ${now.length ? '' : 'can book with you '}by video only`.replace('  ', ' '));
  if (pending.length) parts.push(`members in ${listPhrase(pending)} once ${pending.length === 1 ? 'that license is' : 'those licenses are'} issued`);
  if (!parts.length) return 'No member can book with you until a license is active.';
  if (!now.length && !video.length) return `No member can book with you yet: ${parts[0].replace(' once ', ' can book once ')}.`;
  const sentence = parts.length > 2 ? `${parts.slice(0, -1).join(', ')}, and ${parts.at(-1)}` : parts.join(', and ');
  return `${sentence.charAt(0).toUpperCase()}${sentence.slice(1)}.`;
}

// Setup starts in the time zone Aleron prepared, unless one is already stored: the Hours
// and time off item, and the calendar after it, then open in her zone rather than the
// browser's.
export function seedTimeZone(storage, account) {
  if (!account?.timeZone || readStoredTimeZone(storage)) return false;
  writeStoredTimeZone(storage, account.timeZone);
  return readStoredTimeZone(storage) === account.timeZone;
}

// The states a member can see her in now: active licenses and telehealth registrations.
export function bookableStates(licenses) {
  return licenses.filter((license) => license.status !== 'pending').map((license) => license.state);
}

export { longDay, shortDay };
