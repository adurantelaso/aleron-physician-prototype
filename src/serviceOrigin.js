// Where the page reaches the local service that holds the model keys, and whether the page
// is the app on this machine at all.
//
// On this machine the service is at its own port on the loopback address. The machine can
// also be reached over its private Tailscale link, where the page and the service are
// shared at the same host name, each on its own port, so there the service is at the
// page's host. Nothing else is this machine, and the service refuses any other origin.
//
// For a demonstration the machine can also be opened at one public address, on the gate's
// port, where a gate that asks for the link's key passes both the page and the service
// (tooling/demoGate.mjs). There the service is under /svc at the page's own origin.

const LOOPBACK = ['127.0.0.1', 'localhost'];
const SERVICE_PORT = 4318;
const GATE_PORT = '8443';
const GATE_SERVICE_PREFIX = '/svc';

function privateLink(hostname) {
  return typeof hostname === 'string' && /^[a-z0-9-]+\.[a-z0-9-]+\.ts\.net$/i.test(hostname);
}

// A Cloudflare link to the gate: a name directly under trycloudflare.com.
function gateTunnel(hostname) {
  return typeof hostname === 'string' && /^[a-z0-9-]+\.trycloudflare\.com$/i.test(hostname);
}

// The app on this machine, or this machine reached over its own private link or through a
// Cloudflare link to the gate.
export function onThisMachine(hostname = globalThis.location?.hostname) {
  return LOOPBACK.includes(hostname) || privateLink(hostname) || gateTunnel(hostname);
}

// A copy published as files (tooling/publishCopy.mjs). The page runs on the files on record
// and asks the service under /svc at its own origin, never the visitor's machine. On
// Cloudflare the host passes that path to the service (tooling/cloudflare/worker.js); on a
// host with nothing behind it the path holds nothing and what asks it fails at once.
// It is known by its host (GitHub Pages, Cloudflare Pages) or by the mark the publishing tool
// leaves on the page (tooling/publishCopy.mjs), which holds on any address it is given.
export function publishedCopy(hostname = globalThis.location?.hostname) {
  if (typeof hostname !== 'string' || !hostname) return false;
  if (/^[a-z0-9-]+\.(github\.io|pages\.dev)$/i.test(hostname)) return true;
  return hostname === globalThis.location?.hostname && globalThis.document?.documentElement?.dataset?.copy === 'published';
}

export function serviceOrigin(location = globalThis.location) {
  if (location?.protocol === 'https:' && publishedCopy(location.hostname)) return `https://${location.hostname}${GATE_SERVICE_PREFIX}`;
  // Through a Cloudflare link the gate passes the page and the service at one origin.
  if (location?.protocol === 'https:' && gateTunnel(location.hostname)) return `https://${location.hostname}${GATE_SERVICE_PREFIX}`;
  if (!privateLink(location?.hostname) || location.protocol !== 'https:') return `http://127.0.0.1:${SERVICE_PORT}`;
  return location.port === GATE_PORT
    ? `https://${location.hostname}:${GATE_PORT}${GATE_SERVICE_PREFIX}`
    : `https://${location.hostname}:${SERVICE_PORT}`;
}

export const SERVICE_ORIGIN = serviceOrigin();
