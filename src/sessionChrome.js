// Session chrome for the physician app: the lock page and the account control
// in the rail. Everything here is pure:
// markup builders and small logic, with no DOM access at import time. main.js owns the
// wiring and dashboardApp.js places the markup.

export const IDLE_LOCK_MINUTES = 15;
export const SESSION_STORAGE_KEY = 'aleron.physician.session';
export const ACTIVITY_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchstart'];

export function physicianDisplayName(physician) {
  if (!physician) return '';
  const name = [physician.givenName, physician.familyName].filter(Boolean).join(' ');
  return physician.credential ? `${name}, ${physician.credential}` : name;
}

export function physicianInitials(physician) {
  if (!physician) return '';
  return [physician.givenName, physician.familyName]
    .map((part) => String(part ?? '').trim().charAt(0))
    .join('')
    .toUpperCase();
}

// The chart's rail can be drawn in to its icons, for a small screen. The choice is kept
// on this device, so the rail comes back the way the physician left it.
export const RAIL_STORAGE_KEY = 'aleron.physician.rail';

// The patients she opened lately, newest first, kept on this device so the rail lists them
// again on her return.
export const RECENT_STORAGE_KEY = 'aleron.physician.recent';
export function readRecentPatients(storage) {
  try {
    const list = JSON.parse(storage?.getItem?.(RECENT_STORAGE_KEY) ?? '[]');
    return Array.isArray(list) ? list.filter((id) => typeof id === 'string' && id).slice(0, 8) : [];
  } catch {
    return [];
  }
}
export function rememberRecentPatient(list, patientId, storage) {
  const next = [patientId, ...(list ?? []).filter((id) => id !== patientId)].slice(0, 8);
  try {
    storage?.setItem?.(RECENT_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Without storage the list lasts for the page.
  }
  return next;
}

export function readRailCollapsed(storage) {
  try {
    return storage?.getItem?.(RAIL_STORAGE_KEY) === 'min';
  } catch {
    return false;
  }
}

export function writeRailCollapsed(storage, collapsed) {
  try {
    if (collapsed) storage?.setItem?.(RAIL_STORAGE_KEY, 'min');
    else storage?.removeItem?.(RAIL_STORAGE_KEY);
  } catch {
    // Without storage the choice lasts for the page.
  }
}

export function railToggleLabel(collapsed) {
  return collapsed ? 'Expand the side rail' : 'Collapse the side rail';
}

// The word on the row that draws the rail in or out.
export function railToggleName(collapsed) {
  return collapsed ? 'Expand' : 'Collapse';
}

// The keys that draw the rail in and out from anywhere: Command-\ on a Mac, Control-\ elsewhere.
export const RAIL_KEYS = 'Meta+Backslash Control+Backslash';

export function railShortcutLabel(platform = '') {
  return /mac|iphone|ipad/i.test(String(platform)) ? '⌘\\' : 'Ctrl+\\';
}

// The rail's head: the logo, which goes Home from anywhere, and at its end the control that draws the rail in and out, an
// icon button where the eye starts. Drawn in, the logo is put away and the control is the
// rail's first mark, so it is in the same place to open the rail again. It says what it will
// do, whether the rail is open, and its keys (its tooltip, main.js).
export function railToggleHTML(collapsed) {
  return `<button type="button" class="rail-toggle" data-rail-toggle data-rail-tip="${railToggleName(collapsed)}" aria-keyshortcuts="${RAIL_KEYS}" aria-expanded="${collapsed ? 'false' : 'true'}" aria-label="${railToggleLabel(collapsed)}"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M9.5 5v14"/></svg></button>`;
}

export function sidebarHeadHTML(collapsed) {
  return `<div class="rail-head"><button type="button" class="rail-home" data-workspace-section="home" aria-label="Home"><img class="rail-logo" src="./assets/images/aleron-md-logo.png" alt="Aleron MD" /></button>${railToggleHTML(collapsed)}</div>`;
}

// A person's initials, for the drawn-in rail: the first letter of the first and last names.
export function nameInitials(name) {
  const parts = String(name ?? '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '';
  return (parts.length === 1 ? [parts[0]] : [parts[0], parts.at(-1)]).map((part) => part.charAt(0)).join('').toUpperCase();
}

// Stored values are 'active' or 'locked'; anything else (or no storage) is signed out.
export function readStoredSession(storage) {
  try {
    const value = storage?.getItem?.(SESSION_STORAGE_KEY);
    return value === 'active' || value === 'locked' ? value : 'signed_out';
  } catch {
    return 'signed_out';
  }
}

export function writeStoredSession(storage, session) {
  try {
    if (session === 'active' || session === 'locked') storage?.setItem?.(SESSION_STORAGE_KEY, session);
    else storage?.removeItem?.(SESSION_STORAGE_KEY);
  } catch {
    // Storage can be unavailable (private mode, blocked); the session still works in memory.
  }
}

// The lock page asks for the password only.
export function lockFormReady({ password = '' } = {}) {
  return String(password).length > 0;
}

// The lock page. It carries the look of the login page (login.html), which signed-out
// sessions go to, and nothing about any patient.
export function sessionGateHTML(state, { esc }) {
  const physician = state.workspacePreview?.physician ?? null;
  const idle = state.lockReason === 'idle' ? `<br />Locked after ${IDLE_LOCK_MINUTES} minutes without activity.` : '';
  return `<main class="session-gate" data-session-gate="locked">
  <div class="brand"><img src="./assets/images/aleron-md-logo.png" alt="Aleron MD" /></div>
  <section class="session-panel" aria-labelledby="session-title">
    <h1 id="session-title">Locked.</h1>
    <p class="session-lede">${esc(physicianDisplayName(physician))}${idle}</p>
    <form data-session-form novalidate>
      <label>Password<input class="amd-input" type="password" name="password" autocomplete="current-password" placeholder="Password" /></label>
      <button type="submit" class="session-submit" data-session-submit aria-disabled="true">Unlock</button>
    </form>
    <button type="button" class="session-text-button" data-session-action="sign-out">Sign out</button>
    <p class="session-status" data-session-status aria-live="polite"></p>
  </section>
</main>`;
}

// place 'foot' is the foot of a chart's rail, where the physician is the person using
// the chart. place 'person' is the slot under the logo in the workspace rail, where she
// is the person the view is about: her name and title sit where a chart shows the
// patient's, and the name opens the same menu.
// Her account, first in her name's menu: a plain link to the account page, carrying the
// address the app was opened with. sessionChrome.css gives it the menu's look.

function currentSearch() {
  try {
    return globalThis.location?.search ?? '';
  } catch {
    return '';
  }
}

export function accountMenuLinkHTML({ esc, search = currentSearch() } = {}) {
  return `<a role="menuitem" class="rail-account-link" href="${esc(`./account.html${search}`)}">Account</a>`;
}

export function accountControlHTML(physician, { esc, place = 'foot', search = currentSearch() }) {
  if (!physician) return '';
  const title = physician.title ? `<small>${esc(physician.title)}</small>` : '';
  if (place === 'person') {
    return `<div class="rail-account rail-person" data-account>
  <button type="button" class="rail-account-button" data-account-toggle aria-haspopup="menu" aria-expanded="false">
    <span class="avatar" aria-hidden="true">${esc(physicianInitials(physician))}</span>
    <span class="case-context-copy"><strong>${esc(physicianDisplayName(physician))}</strong>${title}</span>
    <svg class="rail-person-caret" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
  </button>
  <div class="rail-account-menu" role="menu" data-account-menu hidden>
    ${accountMenuLinkHTML({ esc, search })}
    <button type="button" role="menuitem" data-session-action="lock">Lock</button>
    <button type="button" role="menuitem" data-session-action="sign-out">Sign out</button>
  </div>
</div>`;
  }
  return `<div class="rail-account" data-account>
  <button type="button" class="rail-account-button" data-account-toggle data-rail-tip="${esc(physicianDisplayName(physician))}" aria-haspopup="menu" aria-expanded="false">
    <span class="avatar" aria-hidden="true">${esc(physicianInitials(physician))}</span>
    <span class="rail-account-copy"><strong>${esc(physicianDisplayName(physician))}</strong>${title}</span>
    <svg class="rail-person-caret" viewBox="0 0 16 16" aria-hidden="true"><path d="m5 6 3-3 3 3M5 10l3 3 3-3"/></svg>
  </button>
  <div class="rail-account-menu" role="menu" data-account-menu hidden>
    ${accountMenuLinkHTML({ esc, search })}
    <button type="button" role="menuitem" data-session-action="lock">Lock</button>
    <button type="button" role="menuitem" data-session-action="sign-out">Sign out</button>
  </div>
</div>`;
}

// Locks the session after `minutes` without activity. start() arms it and listens for
// activity on `target`, touch() postpones it, stop() cancels it and stops listening.
export function createIdleLock({ minutes = IDLE_LOCK_MINUTES, onIdle, target = null, setTimer = setTimeout, clearTimer = clearTimeout } = {}) {
  const delay = minutes * 60 * 1000;
  let timer = null;
  let running = false;
  const disarm = () => {
    if (timer !== null) clearTimer(timer);
    timer = null;
  };
  const fire = () => {
    timer = null;
    if (!running) return;
    controller.stop();
    onIdle?.();
  };
  const arm = () => {
    disarm();
    timer = setTimer(fire, delay);
    timer?.unref?.();
  };
  const onActivity = () => {
    if (running) arm();
  };
  const listen = (on) => {
    for (const type of ACTIVITY_EVENTS) {
      try {
        if (on) target?.addEventListener?.(type, onActivity, { capture: true, passive: true });
        else target?.removeEventListener?.(type, onActivity, { capture: true });
      } catch {
        // A target without event support simply does not extend the session.
      }
    }
  };
  const controller = {
    start() {
      if (!running) {
        running = true;
        listen(true);
      }
      arm();
    },
    stop() {
      if (running) listen(false);
      running = false;
      disarm();
    },
    touch() {
      onActivity();
    },
    get running() {
      return running;
    }
  };
  return controller;
}
