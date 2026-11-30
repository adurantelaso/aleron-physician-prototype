// The invitation email's words that depend on the account: its one link, the day it was
// sent, the salutation and its foot line. The link carries the invitation's token and the
// address the page was opened with (the app runs with ?fixture=1).
import { formalName } from './clinicianAccount.js?v=account-2';
import { shortDay } from '../dates.js?v=dates-1';

export function invitationLink(account, search = '') {
  const params = new URLSearchParams(String(search ?? ''));
  params.set('invite', account.invitation.token);
  return `./join.html?${params.toString()}`;
}

// The day it was sent, as a message list shows it: "Nov 16". No time of day is held.
export function invitationSentDay(account, now = new Date()) {
  return shortDay(account.invitation.sentOn, { now });
}

// "Dr. Reyes,"
export function invitationSalutation(account) {
  const name = formalName(account.physician);
  return name ? `${name},` : '';
}

const DAY_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

export function invitationFoot(account) {
  const days = account.invitation.expiresInDays;
  return `Sent to ${account.email}. This link works once and expires in ${DAY_WORDS[days] ?? days} ${days === 1 ? 'day' : 'days'}.`;
}
