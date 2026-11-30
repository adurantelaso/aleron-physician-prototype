// Creating the sign-in (join.html): what a new password must be, the mobile number a code is
// texted to, and the authenticator key, made in the browser. The key is shown once and not
// stored; the number is kept with the sign-in, in the tab that holds the setup.
export const PASSWORD_MIN = 12;
const BASE32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

const defaultRandom = (count) => {
  const bytes = new Uint8Array(count);
  globalThis.crypto.getRandomValues(bytes);
  return bytes;
};

// What is wrong with a new password and its confirmation, or '' when nothing is.
export function passwordProblem(password, confirmation) {
  if (!password) return 'Choose a password.';
  if (password.length < PASSWORD_MIN) return `Use at least ${PASSWORD_MIN} characters.`;
  if (!confirmation) return 'Enter the password again to confirm it.';
  if (password !== confirmation) return 'The two passwords are not the same.';
  return '';
}

// Characters drawn evenly from the alphabet: a byte past the last whole run of the
// alphabet is drawn again rather than folded back, so no character comes up more often.
function pick(alphabet, count, random) {
  const ceiling = Math.floor(256 / alphabet.length) * alphabet.length;
  let out = '';
  while (out.length < count) {
    for (const byte of random(count)) {
      if (byte < ceiling && out.length < count) out += alphabet[byte % alphabet.length];
    }
  }
  return out;
}

// The key she types into an authenticator app, in groups of four.
export function makeAuthenticatorKey(random = defaultRandom) {
  return pick(BASE32, 16, random).match(/.{4}/g).join(' ');
}


// Her mobile number as ten US digits, however it was typed: (312) 555-0142, 312.555.0142 or
// +1 312 555 0142. An area code or exchange cannot begin with 0 or 1. Null for anything else.
export const PHONE_PROBLEM = 'Enter a 10-digit US mobile number.';
export function usPhoneDigits(value) {
  const typed = String(value ?? '').trim();
  if (!/^[\d\s().+-]+$/.test(typed)) return null;
  let digits = typed.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) digits = digits.slice(1);
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(digits) ? digits : null;
}

// The number as the login page shows the one on file: "(•••) •••-••42".
export function maskPhone(value) {
  const digits = usPhoneDigits(value);
  return digits ? `(•••) •••-••${digits.slice(-2)}` : '';
}
