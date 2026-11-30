import { assertFixtureBundle, loadFixtureBundle, selectFixtureBundle } from './fixtureLoader.js?v=intake-1';
import { PHYSICIAN_RUNTIME_CONFIG } from './runtimeConfig.js?v=physician-ai-care-plan-v9';
import { createPhysicianAIBackendClient } from './aiColleagueBackend.js?v=physician-ai-care-plan-v9';

let fixtureCache;
let backendCache;
let physicianAIClientCache;

function isLoopbackHostname(hostname) {
  const normalized = String(hostname ?? '').toLowerCase().replace(/^\[|\]$/g, '');
  return normalized === 'localhost' || normalized === '127.0.0.1' || normalized === '::1';
}

function normalizedHTTPURL(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    return url;
  } catch {
    return null;
  }
}

function backendBaseURL() {
  if (typeof window === 'undefined') return null;
  const pageURL = new URL(window.location.href);
  if (pageURL.searchParams.get('fixture') === '1') return null;

  const runtimeURL = normalizedHTTPURL(PHYSICIAN_RUNTIME_CONFIG.apiBaseUrl);
  if (!runtimeURL) throw new Error('Physician runtime API URL must use http or https.');

  const overrideValue = pageURL.searchParams.get('apiBase');
  if (!overrideValue || !isLoopbackHostname(pageURL.hostname)) return runtimeURL.href;
  const overrideURL = normalizedHTTPURL(overrideValue);
  return overrideURL && isLoopbackHostname(overrideURL.hostname) ? overrideURL.href : runtimeURL.href;
}

async function getJSON(baseURL, path) {
  const url = new URL(path, baseURL.endsWith('/') ? baseURL : `${baseURL}/`);
  const response = await fetch(url, {
    headers: {
      'x-request-id': `physician-app-${Date.now()}`
    }
  });
  if (!response.ok) {
    const error = new Error(`Backend request failed for ${path}: ${response.status}`);
    error.status = response.status;
    error.path = path;
    throw error;
  }
  return response.json();
}

export function getPhysicianAIBackendClient() {
  const baseURL = backendBaseURL();
  if (!baseURL) throw new Error('Physician AI backend client is unavailable in explicit fixture mode.');
  if (!physicianAIClientCache || physicianAIClientCache.baseURL !== baseURL) {
    physicianAIClientCache = { baseURL, client: createPhysicianAIBackendClient({ baseURL }) };
  }
  return physicianAIClientCache.client;
}

async function loadBackendBundle(baseURL, patientId = null) {
  const cacheKey = `${baseURL}|${patientId ?? 'active'}`;
  if (backendCache?.cacheKey === cacheKey) return backendCache.bundle;

  const query = patientId ? `?patient_id=${encodeURIComponent(patientId)}` : '';
  const bundle = await getJSON(baseURL, `physician/cases/active${query}`);
  if (bundle?.case !== null && bundle?.case?.schema_version !== 'physician_case.v1') {
    throw new Error(`Backend physician case must use physician_case.v1; received ${bundle?.case?.schema_version ?? 'missing schema_version'}.`);
  }
  if (!Array.isArray(bundle.queue)) throw new Error('Backend physician case bundle must include a queue array.');
  backendCache = { cacheKey, baseURL, bundle };
  return bundle;
}

export async function getPhysicianFixture(patientId = null) {
  if (!fixtureCache) {
    fixtureCache = await loadFixtureBundle();
    fixtureCache.source = 'fixture';
    assertFixtureBundle(fixtureCache);
  }
  return selectFixtureBundle(fixtureCache, patientId);
}

export async function getPhysicianBundle(patientId = null) {
  const baseURL = backendBaseURL();
  if (baseURL) return loadBackendBundle(baseURL, patientId);
  return getPhysicianFixture(patientId);
}

export async function getActiveCase(patientId = null) {
  const bundle = await getPhysicianBundle(patientId);
  return bundle.case;
}

const OVERRIDE_TAXONOMY = {
  approve: { label: 'Approve as written', reasons: ['clinical_judgment_confirmed', 'evidence_reviewed'] },
  defer: { label: 'Defer', reasons: ['timing', 'prerequisite_pending', 'patient_preference', 'monitoring_first'] },
  reject: { label: 'Reject', reasons: ['contraindication', 'not_indicated', 'duplicate', 'patient_preference'] },
  modify: { label: 'Modify', reasons: ['dose_or_frequency', 'safety', 'patient_context', 'clarification'] },
  add_problem: { label: 'Add problem', reasons: ['new_clinical_problem', 'documentation_correction'] },
  add_order: { label: 'Add order intent', reasons: ['diagnostic_clarification', 'monitoring', 'treatment_support'] }
};

export function getOverrideTaxonomy() {
  return OVERRIDE_TAXONOMY;
}
