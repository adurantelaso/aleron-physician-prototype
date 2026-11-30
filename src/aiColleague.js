const STORAGE_PREFIX = 'aleron.physician-ai.v1:';
const FIXTURE_SOURCE_LINE = 'Illustrative fixture response, not model generated.';
const MATERIAL_CLAIM_TYPES = new Set(['pattern', 'hypothesis', 'interpretation', 'proposed_focus']);
const DRAFT_TYPES = new Set(['note_section', 'recommendation', 'problem_proposal', 'order_intent']);

export function requiresCrossDomainMaterialThought(question) {
  const text = String(question ?? '').trim();
  return /cross[- ]domain/i.test(text)
    || (/integrat/i.test(text) && /risk domains?/i.test(text));
}

function array(value) {
  return Array.isArray(value) ? value : [];
}

function assertClosed(value, allowed, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some((key) => !allowed.includes(key))) throw new Error(`${label} contains an unknown field.`);
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function activeThread(workspace) {
  return workspace.threads.find((thread) => thread.threadId === workspace.activeThreadId) ?? workspace.threads[0] ?? null;
}

function threadHasContent(thread) {
  return array(thread?.messages).length > 0
    || array(thread?.claims).length > 0
    || array(thread?.consultations).length > 0
    || array(thread?.drafts).length > 0;
}

function attachActiveThread(workspace) {
  const copy = { ...workspace };
  copy.activeThread = activeThread(copy);
  const claims = array(copy.activeThread?.claims);
  if (!claims.some((claim) => claim.claim_id === copy.selectedClaimId)) {
    copy.selectedClaimId = null;
  }
  if (!claims.some((claim) => claim.claim_id === copy.adoptionPendingClaimId && claim.state === 'working')) {
    copy.adoptionPendingClaimId = null;
  }
  return copy;
}

function patientId(caseBundle) {
  return caseBundle?.patient_packet?.patient_id ?? caseBundle?.patient_id ?? null;
}

// The packet a case was read from, which Kara's work on the chart is tied to.
export function packetHash(caseBundle) {
  return caseBundle?.patient_packet?.packet_hash
    ?? caseBundle?.engine_run?.patient_packet_hash
    ?? caseBundle?.analytical_run?.patient_packet_hash
    ?? caseBundle?.action_map_state?.patient_packet_hash
    ?? 'Not emitted';
}

function measurement(caseBundle, key) {
  const groups = caseBundle?.patient_packet?.measurements ?? {};
  for (const group of Object.values(groups)) {
    if (group && typeof group === 'object' && !Array.isArray(group) && group[key]?.key === key) return group[key];
  }
  return null;
}

function sourceRefs(caseBundle) {
  const refs = new Set(['patient_packet.age', 'patient_packet.sex']);
  const packet = caseBundle?.patient_packet ?? {};
  array(packet.symptoms).forEach((_, index) => refs.add(`patient_packet.symptoms[${index}]`));
  array(packet.family_history).forEach((_, index) => refs.add(`patient_packet.family_history[${index}]`));
  const measurements = packet.measurements ?? {};
  for (const [groupKey, group] of Object.entries(measurements)) {
    if (!group || typeof group !== 'object' || Array.isArray(group)) continue;
    for (const [key, row] of Object.entries(group)) {
      if (row && typeof row === 'object' && !Array.isArray(row) && 'value' in row) refs.add(`patient_packet.measurements.${groupKey}.${key}`);
    }
  }
  array(packet.diagnostic_results).forEach((result, resultIndex) => {
    array(result?.observations).forEach((_, observationIndex) => {
      refs.add(`patient_packet.diagnostic_results[${resultIndex}].observations[${observationIndex}]`);
    });
  });
  array(caseBundle?.action_map_state?.risk_outputs).forEach((row, index) => {
    if (row && typeof row.target_id === 'string' && typeof row.endpoint === 'string'
      && Number.isFinite(row.horizon_years) && Number.isFinite(row.probability)
      && typeof row.model_id === 'string' && typeof row.model_version === 'string'
      && typeof row.output_id === 'string'
      && (typeof row.projection_state === 'string'
        || row.registry_execution_provenance?.canonical_registry_execution === true)) {
      refs.add(`action_map_state.risk_outputs[${index}]`);
    }
  });
  return [...refs];
}

function contextStatus(caseBundle) {
  const packet = caseBundle?.patient_packet ?? {};
  const measurements = packet.measurements ?? {};
  const domains = [];
  if (array(packet.symptoms).length) domains.push('Symptoms');
  if (measurements.wearables && Object.keys(measurements.wearables).length) domains.push('Wearables');
  if (Object.keys(measurements).some((key) => key !== 'wearables')) domains.push('Clinical measurements');
  if (array(caseBundle?.action_map_state?.risk_outputs).length || array(caseBundle?.risk_outputs).length) domains.push('Risk outputs');
  if (caseBundle?.clinical_plan) domains.push('Clinical plan');
  const wearableAsOf = measurements?.wearables?.summary?.as_of;
  return {
    snapshot: packet.snapshot_date ?? wearableAsOf ?? packet.updated_at ?? 'Not emitted',
    domains,
    missingCount: array(packet.missing_data).length
  };
}

function nextId(prefix, workspace) {
  workspace.sequence = Number(workspace.sequence ?? 0) + 1;
  return `${prefix}-${workspace.patientId}-${workspace.sequence}`;
}

function replaceThread(workspace, thread) {
  workspace.threads = workspace.threads.map((candidate) => candidate.threadId === thread.threadId ? thread : candidate);
  workspace.activeThreadId = thread.threadId;
  return attachActiveThread(workspace);
}

function confidenceBand(estimate) {
  if (estimate >= 90) return 'very_high';
  if (estimate >= 70) return 'high';
  if (estimate >= 40) return 'moderate';
  return 'low';
}

function fact(row, sourceRef) {
  return {
    label: row?.label ?? row?.key ?? 'Patient fact',
    value: row?.value ?? 'Not emitted',
    units: row?.units ?? null,
    source_ref: sourceRef,
    provenance: row?.provenance ?? 'Not emitted'
  };
}

function fixtureClaim(workspace, caseBundle, thread) {
  const symptoms = array(caseBundle?.patient_packet?.symptoms);
  const fatigueIndex = symptoms.findIndex((value) => /fatigue/i.test(String(value)));
  const oxygen = measurement(caseBundle, 'overnight_spo2_nadir');
  const sleepDuration = measurement(caseBundle, 'sleep_duration');
  const vo2 = measurement(caseBundle, 'vo2max') ?? measurement(caseBundle, 'vo2_max');
  const support = [];
  const refs = [];
  if (fatigueIndex >= 0) {
    const sourceRef = `patient_packet.symptoms[${fatigueIndex}]`;
    support.push({ label: 'Reported symptom', value: symptoms[fatigueIndex], units: null, source_ref: sourceRef, provenance: 'Patient packet' });
    refs.push(sourceRef);
  }
  if (oxygen) {
    const sourceRef = 'patient_packet.measurements.wearables.overnight_spo2_nadir';
    support.push(fact(oxygen, sourceRef));
    refs.push(sourceRef);
  }
  if (!support.length) return null;
  const alternatives = vo2
    ? [`Reduced fitness reserve remains a competing explanation; ${vo2.label ?? 'VO₂ max'} is ${vo2.value} ${vo2.units ?? ''}.`.trim()]
    : ['Reduced fitness reserve cannot be assessed from the emitted packet.'];
  const contradictions = sleepDuration
    ? [`Sleep duration is emitted as ${sleepDuration.value} ${sleepDuration.units ?? ''}; duration alone does not establish sleep-disordered breathing.`.trim()]
    : ['Sleep duration is Not emitted.'];
  const claim = {
    claim_id: nextId('claim', workspace),
    thread_id: thread.threadId,
    patient_id: workspace.patientId,
    claim_type: 'hypothesis',
    statement: 'Sleep-disordered breathing could contribute to the reported fatigue, but the available wearable signal is not diagnostic.',
    confidence: {
      estimate_pct: 65,
      calibration_status: 'uncalibrated',
      band: confidenceBand(65),
      basis: 'Reported fatigue and an emitted overnight oxygen nadir support a sleep hypothesis.',
      main_uncertainty: 'A diagnostic sleep study and complete symptom timing are not emitted.'
    },
    supporting_patient_facts: support,
    contradictory_patient_facts: contradictions,
    alternative_explanations: alternatives,
    missing_information: ['Diagnostic sleep study: Not emitted', 'Complete symptom timeline: Not emitted', 'Medication timeline: Not emitted'],
    confidence_raisers: ['A diagnostic study showing sleep-disordered breathing with temporal fit to fatigue.'],
    confidence_lowerers: ['A normal diagnostic study or a better-supported competing explanation for fatigue.'],
    patient_source_refs: refs,
    evidence_refs: [],
    state: 'working',
    created_by: {
      agent_role: 'physician_colleague',
      model: 'illustrative-fixture-no-model',
      prompt_version: 'physician-colleague.v1'
    }
  };
  validateMaterialClaim(claim, workspace.contextSourceRefs);
  return claim;
}

export function createInitialAIWorkspace(caseBundle, options = {}) {
  const id = patientId(caseBundle);
  if (!id) throw new Error('AI workspace requires a patient reference.');
  const threadId = `thread-${id}-1`;
  const workspace = {
    schemaVersion: 'aleron.physician-ai-workspace.v1',
    patientId: id,
    patientDisplayName: caseBundle?.patient_packet?.display_name ?? id,
    packetHash: packetHash(caseBundle),
    packetVersion: caseBundle?.patient_packet?.packet_version ?? caseBundle?.patient_packet?.schema_version ?? 'physician_case.v1',
    fixtureMode: options.fixtureMode === true,
    providerAvailable: options.providerAvailable === true,
    providerMode: options.providerMode ?? null,
    fixtureId: options.fixtureId ?? 'physician_synthetic_case',
    contextStatus: contextStatus(caseBundle),
    contextSourceRefs: sourceRefs(caseBundle),
    activeThreadId: threadId,
    selectedClaimId: null,
    adoptionPendingClaimId: null,
    sequence: 1,
    threads: [{
      threadId,
      patientId: id,
      title: 'New conversation',
      lastActivity: options.now ?? new Date().toISOString(),
      contextPacketHash: packetHash(caseBundle),
      messages: [],
      claims: [],
      consultations: [],
      drafts: []
    }]
  };
  return attachActiveThread(workspace);
}

export function createWorkspaceRepository(storage) {
  if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
    throw new Error('AI workspace repository requires a storage adapter.');
  }
  const key = (id, hash) => {
    if (!id || !hash) throw new Error('AI workspace storage requires patient and packet identity.');
    return `${STORAGE_PREFIX}${encodeURIComponent(id)}:${encodeURIComponent(hash)}`;
  };
  return {
    load(id, hash) {
      const raw = storage.getItem(key(id, hash));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed.patientId !== id || parsed.packetHash !== hash) throw new Error('Stored AI workspace patient or packet boundary mismatch.');
      return attachActiveThread(parsed);
    },
    save(workspace) {
      if (!workspace?.patientId) throw new Error('Cannot persist an AI workspace without a patient reference.');
      const persisted = clone(workspace);
      delete persisted.activeThread;
      storage.setItem(key(workspace.patientId, workspace.packetHash), JSON.stringify(persisted));
      return workspace;
    },
    remove(id, hash) {
      storage.removeItem(key(id, hash));
    }
  };
}

export function resumeAIWorkspace(caseBundle, repository, options = {}) {
  const seed = createInitialAIWorkspace(caseBundle, options);
  const stored = repository?.load(seed.patientId, seed.packetHash);
  if (!stored) return seed;
  if (stored.packetHash !== seed.packetHash) return seed;
  const threads = array(stored.threads).filter(threadHasContent);
  if (!threads.length) return seed;
  const activeThreadId = threads.some((thread) => thread.threadId === stored.activeThreadId)
    ? stored.activeThreadId
    : threads[0].threadId;
  return attachActiveThread({
    ...stored,
    patientDisplayName: seed.patientDisplayName,
    packetHash: seed.packetHash,
    packetVersion: seed.packetVersion,
    fixtureMode: seed.fixtureMode,
    providerAvailable: seed.providerAvailable,
    providerMode: seed.providerMode,
    fixtureId: seed.fixtureId,
    contextStatus: seed.contextStatus,
    contextSourceRefs: seed.contextSourceRefs,
    activeThreadId,
    threads: threads.map((thread) => ({ ...thread, contextPacketHash: seed.packetHash }))
  });
}

// A new topic is named by the physician's first question, unless it is given a name.
export function startNewThread(inputWorkspace, options = {}) {
  const workspace = clone(inputWorkspace);
  const empty = activeThread(workspace);
  if (!threadHasContent(empty)) {
    if (options.title && empty) empty.title = options.title;
    return attachActiveThread(workspace);
  }
  const threadId = nextId('thread', workspace);
  const now = options.now ?? new Date().toISOString();
  workspace.threads.unshift({
    threadId,
    patientId: workspace.patientId,
    title: options.title || 'New conversation',
    lastActivity: now,
    contextPacketHash: workspace.packetHash,
    messages: [],
    claims: [],
    consultations: [],
    drafts: []
  });
  workspace.activeThreadId = threadId;
  return attachActiveThread(workspace);
}

export function applyVoiceTurn(inputWorkspace, inputTurn) {
  const role = inputTurn?.role;
  const itemId = String(inputTurn?.itemId ?? '').trim();
  const content = String(inputTurn?.text ?? '').trim();
  if (inputTurn?.final !== true) throw new Error('Only finalized voice turns can be persisted.');
  if (!['physician', 'assistant'].includes(role)) throw new Error('Voice turn role must be physician or assistant.');
  if (!itemId || !content) throw new Error('Voice turn requires an item ID and transcript.');

  const workspace = clone(inputWorkspace);
  const thread = activeThread(workspace);
  if (!thread || thread.patientId !== workspace.patientId) throw new Error('Active AI thread does not match the selected patient.');
  if (array(thread.messages).some((message) => message.voice_item_id === itemId && message.role === role)) {
    return attachActiveThread(workspace);
  }

  const createdAt = inputTurn.updatedAt ?? new Date().toISOString();
  const message = {
    message_id: nextId('message', workspace),
    role,
    content,
    context_packet_hash: workspace.packetHash,
    voice_item_id: itemId,
    created_at: createdAt
  };
  if (role === 'assistant') {
    Object.assign(message, {
      responseMode: 'xai_realtime',
      sourceLine: 'xAI Voice · synthetic case',
      model: 'grok-voice-latest',
      provider: 'xai_realtime',
      prompt_version: 'aleron-xai-voice.v2'
    });
  }
  thread.messages.push(message);
  if (role === 'physician' && thread.title === 'New conversation') {
    thread.title = content.length > 54 ? `${content.slice(0, 51)}...` : content;
  }
  thread.lastActivity = createdAt;
  return replaceThread(workspace, thread);
}

function karaSources(value) {
  const seen = new Set();
  return array(value).flatMap((source) => {
    const url = String(source?.url ?? '').trim();
    if (!/^https?:\/\//i.test(url) || seen.has(url)) return [];
    seen.add(url);
    return [{ title: String(source?.title ?? '').trim() || url, url }];
  }).slice(0, 8);
}

// A typed turn with Kara's agent joins its topic: the physician's message when it is sent,
// and her answer when she has finished it. The topic is named, because an answer can
// arrive after the physician has opened another one. The line that rode on the message is
// kept with it, so the conversation can be given back to the agent exactly as it was.
export function applyKaraTurn(inputWorkspace, inputTurn, options = {}) {
  const role = inputTurn?.role;
  const content = String(inputTurn?.text ?? '').trim();
  if (!['physician', 'assistant'].includes(role)) throw new Error('A Kara turn is the physician\'s or hers.');
  if (!content) throw new Error('A Kara turn needs what was said.');
  const workspace = clone(inputWorkspace);
  const activeThreadId = workspace.activeThreadId;
  const thread = inputTurn.threadId
    ? workspace.threads.find((candidate) => candidate.threadId === inputTurn.threadId)
    : activeThread(workspace);
  if (!thread || thread.patientId !== workspace.patientId) throw new Error('Active AI thread does not match the selected patient.');
  const createdAt = options.now ?? new Date().toISOString();
  const message = {
    message_id: nextId('message', workspace),
    role,
    content,
    context_packet_hash: workspace.packetHash,
    created_at: createdAt
  };
  if (role === 'physician') {
    const note = String(inputTurn.note ?? '').trim();
    if (note) message.note = note;
    if (thread.title === 'New conversation') thread.title = content.length > 54 ? `${content.slice(0, 51)}...` : content;
  } else {
    const sources = karaSources(inputTurn.sources);
    Object.assign(message, {
      responseMode: 'kara_chart',
      // Her answers carry no line naming a model.
      sourceLine: '',
      provider: 'kara_chart',
      prompt_version: 'kara-chart.v1',
      ...(inputTurn.model ? { model: String(inputTurn.model) } : {}),
      ...(sources.length ? { sources } : {}),
      ...(inputTurn.stopped === true ? { stopped: true } : {})
    });
  }
  thread.messages.push(message);
  thread.lastActivity = createdAt;
  delete thread.pendingTurn;
  const next = replaceThread(workspace, thread);
  // The topic the physician has open stays open.
  if (inputTurn.threadId && activeThreadId && activeThreadId !== thread.threadId) {
    next.activeThreadId = activeThreadId;
    return attachActiveThread(next);
  }
  return next;
}

// Notes on a topic that Kara is answering in it, and which turn, so a page that is
// reloaded mid-answer can pick the answer up. `pending` of null clears the note.
export function setThreadPendingTurn(inputWorkspace, threadId, pending) {
  const workspace = clone(inputWorkspace);
  const thread = workspace.threads.find((candidate) => candidate.threadId === threadId);
  if (!thread || thread.patientId !== workspace.patientId) throw new Error('AI thread does not belong to the selected patient.');
  if (pending?.session && pending?.turn) {
    thread.pendingTurn = { session: String(pending.session), turn: String(pending.turn), started_at: pending.started_at ?? new Date().toISOString() };
  } else {
    delete thread.pendingTurn;
  }
  return attachActiveThread(workspace);
}

export function selectThread(inputWorkspace, threadId) {
  const workspace = clone(inputWorkspace);
  const thread = workspace.threads.find((candidate) => candidate.threadId === threadId);
  if (!thread || thread.patientId !== workspace.patientId) throw new Error('AI thread does not belong to the selected patient.');
  workspace.activeThreadId = threadId;
  return attachActiveThread(workspace);
}

// A topic the physician keeps at the head of this patient's list. Pinning changes where a
// conversation is listed and nothing else: its activity time stays as it was. A
// conversation with nothing in it is not kept, so it cannot be pinned.
export function setThreadPinned(inputWorkspace, threadId, pinned) {
  const workspace = clone(inputWorkspace);
  const thread = workspace.threads.find((candidate) => candidate.threadId === threadId);
  if (!thread || thread.patientId !== workspace.patientId) throw new Error('AI thread does not belong to the selected patient.');
  if (pinned && !threadHasContent(thread)) throw new Error('An empty conversation cannot be pinned.');
  if (pinned) thread.pinned = true;
  else delete thread.pinned;
  return attachActiveThread(workspace);
}

export function validateMaterialClaim(claim, permittedSourceRefs) {
  if (!claim || typeof claim !== 'object') throw new Error('Material claim is required.');
  const required = ['claim_id', 'thread_id', 'patient_id', 'claim_type', 'statement', 'state', 'created_by'];
  for (const field of required) if (!claim[field]) throw new Error(`Material claim requires ${field}.`);
  if (!MATERIAL_CLAIM_TYPES.has(claim.claim_type)) throw new Error('Material claim type must be pattern, hypothesis, interpretation, or proposed_focus.');
  const confidence = claim.confidence ?? {};
  for (const field of ['estimate_pct', 'calibration_status', 'band', 'basis', 'main_uncertainty']) {
    if (confidence[field] === undefined || confidence[field] === null || confidence[field] === '') throw new Error(`Material claim confidence requires ${field}.`);
  }
  if (!Number.isFinite(confidence.estimate_pct) || confidence.estimate_pct < 0 || confidence.estimate_pct > 100) throw new Error('Material claim confidence estimate must be between 0 and 100.');
  if (confidence.calibration_status !== 'uncalibrated') throw new Error('V1 confidence must remain explicitly uncalibrated.');
  const allowed = new Set(array(permittedSourceRefs));
  if (!array(claim.patient_source_refs).length) throw new Error('Material claim requires patient source references.');
  for (const ref of claim.patient_source_refs) if (!allowed.has(ref)) throw new Error(`Material claim source reference does not resolve: ${ref}`);
  if (claim.claim_type === 'hypothesis' && !array(claim.alternative_explanations).length) throw new Error('Hypotheses require an alternative explanation or explicit no-alternative statement.');
  return true;
}

export function sendFixtureMessage(inputWorkspace, caseBundle, text, options = {}) {
  const question = String(text ?? '').trim();
  if (!question) throw new Error('Message text is required.');
  const workspace = clone(inputWorkspace);
  if (!workspace.fixtureMode) throw new Error('No AI model provider is configured for this workspace.');
  const thread = activeThread(workspace);
  if (!thread || thread.patientId !== workspace.patientId) throw new Error('Active AI thread does not match the selected patient.');
  const now = options.now ?? new Date().toISOString();
  thread.messages.push({
    message_id: nextId('message', workspace),
    role: 'physician',
    content: question,
    context_packet_hash: workspace.packetHash,
    created_at: now
  });
  const claim = fixtureClaim(workspace, caseBundle, thread);
  const content = claim
    ? `${claim.statement} The strongest current limitation is that the packet does not contain a diagnostic sleep study or a complete symptom timeline.`
    : 'No material cross-cutting pattern identified from the currently emitted fixture data.';
  thread.messages.push({
    message_id: nextId('message', workspace),
    role: 'assistant',
    content,
    responseMode: 'illustrative_fixture',
    sourceLine: FIXTURE_SOURCE_LINE,
    model: 'illustrative-fixture-no-model',
    prompt_version: 'physician-colleague.v1',
    context_packet_hash: workspace.packetHash,
    claim_ids: claim ? [claim.claim_id] : [],
    created_at: now
  });
  if (claim) thread.claims.push(claim);
  thread.title = question.length > 54 ? `${question.slice(0, 51)}...` : question;
  thread.lastActivity = now;
  return replaceThread(workspace, thread);
}

function validateProviderResponse(response, operation, workspace) {
  if (!response || typeof response !== 'object') throw new Error('Codex provider response is required.');
  if (response.operation !== operation) throw new Error('Codex provider operation does not match the requested workspace mutation.');
  if (response.model !== 'gpt-5.6-sol' || response.provider !== 'codex_subscription') {
    throw new Error('Codex provider model lineage is invalid.');
  }
  if (response.synthetic_case !== true) throw new Error('Codex provider response is not marked as a synthetic case.');
  if (response.packet_hash !== workspace.packetHash) throw new Error('Codex provider packet hash does not match the active patient context.');
  if (response.fallback_generated !== false) throw new Error('Codex provider fallback state is invalid.');
  return true;
}

function validateProviderClaim(claim, workspace, thread) {
  if (claim.thread_id !== thread.threadId || claim.patient_id !== workspace.patientId) {
    throw new Error('Codex provider claim does not belong to the active patient thread.');
  }
  if (claim.packet_hash !== workspace.packetHash) throw new Error('Codex provider claim packet hash is invalid.');
  if (claim.model !== 'gpt-5.6-sol' || claim.provider !== 'codex_subscription') {
    throw new Error('Codex provider claim lineage is invalid.');
  }
  if (claim.state !== 'working' || claim.status !== 'working') {
    throw new Error('Codex provider claims must enter the ledger as working claims.');
  }
  validateMaterialClaim(claim, workspace.contextSourceRefs);
}

export function applyProviderMessage(inputWorkspace, text, response) {
  const question = String(text ?? '').trim();
  if (!question) throw new Error('Message text is required.');
  const workspace = clone(inputWorkspace);
  validateProviderResponse(response, 'message', workspace);
  const thread = activeThread(workspace);
  if (!thread || thread.patientId !== workspace.patientId) throw new Error('Active AI thread does not match the selected patient.');
  const claims = array(response.claims);
  const requiresCrossDomainThought = requiresCrossDomainMaterialThought(question);
  if (requiresCrossDomainThought && claims.length === 0) {
    throw new Error('Codex cross-domain response requires a nonempty material thought.');
  }
  for (const claim of claims) {
    validateProviderClaim(claim, workspace, thread);
    if (requiresCrossDomainThought && new Set(array(claim.patient_source_refs)).size < 2) {
      throw new Error('Codex cross-domain thought requires at least two patient-bound source references.');
    }
    if (thread.claims.some((candidate) => candidate.claim_id === claim.claim_id)) {
      throw new Error('Codex provider returned a duplicate claim ID.');
    }
  }
  thread.messages.push({
    message_id: nextId('message', workspace),
    role: 'physician',
    content: question,
    context_packet_hash: workspace.packetHash,
    created_at: response.created_at
  });
  thread.messages.push({
    message_id: nextId('message', workspace),
    role: 'assistant',
    content: response.answer,
    responseMode: 'codex_subscription',
    sourceLine: response.source_line,
    model: response.model,
    provider: response.provider,
    prompt_version: response.prompt_version,
    context_packet_hash: workspace.packetHash,
    claim_ids: claims.map((claim) => claim.claim_id),
    created_at: response.created_at
  });
  thread.claims.push(...claims);
  thread.title = question.length > 54 ? `${question.slice(0, 51)}...` : question;
  thread.lastActivity = response.created_at;
  return replaceThread(workspace, thread);
}

export function applyProviderDraft(inputWorkspace, response) {
  const workspace = clone(inputWorkspace);
  validateProviderResponse(response, 'draft', workspace);
  const thread = activeThread(workspace);
  const draft = response.draft ? clone(response.draft) : null;
  if (!draft || array(response.claims).length) throw new Error('Codex draft response shape is invalid.');
  assertClosed(draft, ['draft_id', 'draft_type', 'patient_reference', 'source_thread_id', 'source_message_id', 'adopted_claim_ids', 'patient_context_packet_hash', 'model', 'provider', 'prompt_version', 'evidence_refs', 'physician_edit_state', 'execution_state', 'chart_write_performed', 'can_execute', 'can_sign', 'can_send', 'can_transmit', 'can_commit', 'created_at', 'disclosure', 'content', 'preserved_uncertainties'], 'Codex draft');
  if (!DRAFT_TYPES.has(draft.draft_type)) throw new Error(`Unsupported draft type: ${draft.draft_type}`);
  if (draft.patient_reference !== workspace.patientId || draft.source_thread_id !== thread?.threadId) {
    throw new Error('Codex draft does not belong to the active patient thread.');
  }
  if (draft.patient_context_packet_hash !== workspace.packetHash) throw new Error('Codex draft packet hash is invalid.');
  if (draft.model !== 'gpt-5.6-sol' || draft.provider !== 'codex_subscription') throw new Error('Codex draft lineage is invalid.');
  if (draft.execution_state !== 'nonexecuting' || draft.chart_write_performed !== false || !['can_execute', 'can_sign', 'can_send', 'can_transmit', 'can_commit'].every((key) => draft[key] === false)) {
    throw new Error('Codex draft violated the nonexecution boundary.');
  }
  const adoptedIds = new Set(thread.claims.filter((claim) => claim.state === 'adopted').map((claim) => claim.claim_id));
  if (!array(draft.adopted_claim_ids).length || draft.adopted_claim_ids.some((id) => !adoptedIds.has(id))) {
    throw new Error('Codex draft requires explicitly adopted claims.');
  }
  draft.source_message_id ??= [...thread.messages].reverse()
    .find((message) => array(message.claim_ids).some((id) => draft.adopted_claim_ids.includes(id)))
    ?.message_id ?? null;
  if (!draft.source_message_id) throw new Error('Codex draft source message could not be resolved.');
  thread.drafts.push(draft);
  thread.lastActivity = draft.created_at;
  return replaceThread(workspace, thread);
}

export function adoptClaim(inputWorkspace, claimId, options = {}) {
  const workspace = clone(inputWorkspace);
  const thread = activeThread(workspace);
  const claim = thread?.claims.find((candidate) => candidate.claim_id === claimId);
  if (!claim) throw new Error('Adoption requires a current material claim.');
  if (claim.state === 'dismissed') throw new Error('A dismissed claim cannot be adopted.');
  if (workspace.adoptionPendingClaimId !== claimId || options.confirmedStatement !== claim.statement) {
    throw new Error('Adoption requires confirmation of the exact claim statement.');
  }
  claim.state = 'adopted';
  claim.adopted_at = options.now ?? new Date().toISOString();
  thread.lastActivity = claim.adopted_at;
  workspace.adoptionPendingClaimId = null;
  return replaceThread(workspace, thread);
}

export function createDraft(inputWorkspace, claimId, draftType, options = {}) {
  if (!DRAFT_TYPES.has(draftType)) throw new Error(`Unsupported draft type: ${draftType}`);
  const workspace = clone(inputWorkspace);
  const thread = activeThread(workspace);
  const claim = thread?.claims.find((candidate) => candidate.claim_id === claimId);
  if (!claim || claim.state !== 'adopted') throw new Error('Drafting requires an explicitly adopted conclusion.');
  const createdAt = options.now ?? new Date().toISOString();
  const draft = {
    draft_id: nextId('draft', workspace),
    draft_type: draftType,
    patient_reference: workspace.patientId,
    source_thread_id: thread.threadId,
    source_message_id: thread.messages.findLast?.((message) => array(message.claim_ids).includes(claimId))?.message_id ?? null,
    adopted_claim_ids: [claimId],
    patient_context_packet_hash: workspace.packetHash,
    model: 'illustrative-fixture-no-model',
    prompt_version: 'draft-writer.v1',
    evidence_refs: claim.evidence_refs,
    physician_edit_state: 'unedited',
    execution_state: 'nonexecuting',
    chart_write_performed: false,
    can_execute: false,
    can_sign: false,
    can_send: false,
    can_transmit: false,
    can_commit: false,
    disclosure: 'Illustrative fixture response, not model generated',
    created_at: createdAt,
    content: draftType === 'note_section'
      ? `Fatigue may be partly related to sleep-disordered breathing. Available wearable data are suggestive but not diagnostic; formal sleep testing and a complete symptom timeline are not emitted.`
      : `Evaluate the adopted sleep-related fatigue hypothesis with physician review. This draft cannot execute, transmit, sign, send, or commit.`
  };
  thread.drafts.push(draft);
  thread.lastActivity = createdAt;
  return { workspace: replaceThread(workspace, thread), draft };
}

export function updateDraftContent(inputWorkspace, draftId, content, options = {}) {
  const nextContent = String(content ?? '').trim();
  if (!nextContent) throw new Error('Draft content is required.');
  const workspace = clone(inputWorkspace);
  const thread = activeThread(workspace);
  const draft = thread?.drafts.find((candidate) => candidate.draft_id === draftId);
  if (!draft) throw new Error('Draft does not belong to the active patient thread.');
  if (draft.execution_state !== 'nonexecuting' || draft.chart_write_performed !== false) {
    throw new Error('Only a nonexecuting, non-chart-writing draft can be edited.');
  }
  draft.content = nextContent;
  draft.physician_edit_state = 'edited';
  draft.edited_at = options.now ?? new Date().toISOString();
  thread.lastActivity = draft.edited_at;
  return replaceThread(workspace, thread);
}

export { FIXTURE_SOURCE_LINE };
