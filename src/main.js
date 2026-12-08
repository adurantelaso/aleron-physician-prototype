/*
Design brief: This screen is for a physician moving between the day's work (Kara AI, Inbox, Calendar, Panel) and a patient's chart. The one thing it must answer first is what needs the physician now: who is waiting, which visit is next, and what in the open chart is unsigned. Shape groups each record in a panel with a shaded head, color marks only what is flagged or live, weight puts names and values before detail, and position keeps the rail fixed with the open section beside it.
*/
import {
  getActiveCase,
  getPhysicianBundle,
  getPhysicianAIBackendClient
} from './apiClient.js?v=physician-ai-care-plan-v10';
import { adaptBackendThreadWorkspace } from './aiColleagueBackend.js?v=physician-ai-care-plan-v9';
import {
  adaptPhysicianCase,
  artifactBindsCurrentLineage,
  releasePreviewAliasesAreConsistent
} from './dashboardAdapter.js?v=physician-ai-care-plan-v10';
import { dismissSuggestion, handoffOf, handoffSuggestions, handoffTask, openSuggestions, sendHandoff } from './handoff.js?v=handoff-2';
import { FIRST_PATIENT_DATA_VIEW, SNAPSHOT_VIEW, icon, visitSnapshotHTML, activeSupplementNames, allergyRecord, assessmentPlanOf, esc, fitRailFacts, geneticStepOrder, planForKara, planLists, planQuestionOrder, planStepOrder, renderDashboard, renderEmptyStaging, renderFatalError } from './dashboardApp.js?v=amd-6';
import { acceptByOrders, addDiagnosisToAssessment, addPlanProblem, answerPlanQuestion, approvePlanAction, choosePlanQuestion, confirmPlanBand, decidePlanAction, decidePlanItem, decidePlanRow, dismissPlanQuestion, movePlanRow, notePlanQuestion, reviewPlanSymptom } from './planRecord.js?v=amd-2';
import { loadKaraDrafts } from './karaDrafts.js?v=amd-2';
import { loadAssessmentPlans } from './inferredPlan.js?v=amd-2';
import { planDiagnosisFieldHTML } from './planView.js?v=amd-1';
import { karaPanelView } from './aiColleagueView.js?v=amd-3';
import {
  alertVisit,
  clockView,
  holdVisitAlertRoom,
  patientWaiting,
  waitingWords,
  sendVisitRecord,
  visitAlertView,
  visitClock as visitCountdown,
  visitEnd,
  railVisitAlertView,
  railVisitStatus
} from './nextVisit.js?v=amd-1';
import { visitRecordOnFile } from './recordOnFile.js?v=amd-1';
import {
  applyKaraTurn,
  applyProviderMessage,
  applyVoiceTurn,
  createWorkspaceRepository,
  resumeAIWorkspace,
  selectThread,
  setThreadPendingTurn,
  setThreadPinned,
  sendFixtureMessage,
  startNewThread,
  packetHash
} from './aiColleague.js?v=physician-ai-care-plan-v15';
import {
  buildCodexProviderRequest,
  codexModeFromLocation,
  createCodexSubscriptionProvider
} from './aiColleagueProvider.js?v=cleanup-a6';
import { buildSyntheticVoiceInstructions, createXaiConversationSession } from './xaiVoiceProvider.js?v=xai-unified-v9';
import { clearVisitChange, forgetDay, loadWorkspacePreview, recordVisitChange, refreshWorkspacePreview, visitState, workspaceAsWritten } from './workspaceData.js?v=workspace-20';
import { KARA_UNAVAILABLE, askDashboardKara, buildDashboardRecord, dashboardKeyterms, fetchKaraMorning, loadMorningOnFile, morningBrief, morningOnFile, spokenDashboardInstructions, withMorningResearch } from './karaDashboard.js?v=kara-7';
import { composerAction, paintComposerButton, voiceProblem } from './karaComposer.js?v=amd-1';
import { CALENDAR_VIEWS, calendarStep, resolveWorkspaceSection } from './workspaceView.js?v=amd-1';
import {
  KARA_CHART_CUT_SHORT,
  KARA_CHART_UNAVAILABLE,
  KARA_CHART_WORKING,
  buildChartRecord,
  chartEarlier,
  chartIdentifiers,
  chartNote,
  createChartKara
} from './karaChart.js?v=kara-chart-4';
import {
  KARA_BASE_OPTIONS,
  KARA_SAMPLE_LINE,
  KARA_SPEECH_ENDPOINT,
  karaChoice,
  karaOptions,
  karaPreferences,
  karaSettingsView,
  loadKaraOptions,
  readKaraSettings,
  writeKaraSettings
} from './karaSettings.js?v=amd-1';
import { onThisMachine, publishedCopy } from './serviceOrigin.js?v=link-1';
import { createPreparedKara, preparedDashboardAnswer } from './karaPrepared.js?v=prepared-2';
// What a manner or a physician's own words mean to the model is the service's to say. The
// spoken conversation is opened from this page, so it reads the same words from there.
import { karaPreferences as servicePreferences, preferenceInstructions } from '../tooling/karaPreferences.mjs?v=kara-settings-2';
import { buildTeamPersona, createVisitCall, formatElapsed, loadPatientVoice, micLevelMeter, teamVoice } from './visitCall.js?v=amd-1';
import { TEST_VISIT_WHO, cancelTestVisit, holdTestVisit, loadTeamVoice, moveTestVisit } from './testVisit.js?v=test-visit-2';
import { intakeBackground, intakeItems } from './intakeHistory.js?v=intake-1';
import {
  beginEncounter,
  canRejoin,
  rejoinPoint,
  resumeEncounter,
  editNote,
  editNoteText,
  noteText,
  editSummaryPart,
  summaryParts,
  summaryText,
  includeSummaryOrder,
  includeAllSummaryOrders,
  prefillVisitSummary,
  stopSupplement,
  visitSummaries,
  releaseSummary,
  linkFinding,
  encounterParts,
  encounterWrapUp,
  encounterTitle,
  endEncounter,
  readRecord,
  recordForKara,
  saveScribeDraft,
  saveTranscript,
  signNote,
  signPrescription,
  startNote,
  noteToSignSummary,
  blankDraft,
  readResultIn,
  recordHistory,
  resultsToRead,
  reviewResult,
  linkOrder,
  unsignedNotes,
  addAddendum,
  newNote,
  ordersOf,
  setNoteType,
  signOrders,
  holdOrder,
  releaseOrder,
  cancelOrder,
  markFollowUpNotNeeded,
  draftNoteForOrders,
  lastActivity,
  writeRecord,
  clearRecords
} from './encounterRecord.js?v=amd-1';
import { DIAGNOSES, prescriptionDraft, readDiagnosis, readPrescriptionForm } from './prescribing.js?v=amd-1';
import { defaultAvailability, physicianTimeZone, readStoredAvailability, readStoredTimeOff } from './availability.js?v=availability-2';
import { mountAvailabilityEditor } from './availabilityEditor.js?v=amd-1';
import { SCRIBE_DRAFT_LABEL, VISIT_DOCK_SKELETON, VISIT_PANE_SKELETON, VISIT_RECORD_TABS, applyVisitDock, recordTabOf, visitDockRegions, visitPanelWide } from './visitView.js?v=amd-3';
import { orderDraft, readOrderForm, withoutOrderItem } from './ordering.js?v=amd-1';
import { isNotePartLine, newOrderFormHTML, noteLinesHTML } from './recordViews.js?v=amd-6';
import { patchSearchField, readSearch, restoreSearchFocus, searchFieldEvent, searchFieldLeft, searchFocus } from './searchField.js?v=amd-1';
import { createScriptedSession, loadMockVisit, scriptedScribe, voiceServiceAnswers } from './mockVisit.js?v=mock-1';
import {
  IDLE_LOCK_MINUTES,
  createIdleLock,
  lockFormReady,
  physicianDisplayName,
  railShortcutLabel,
  railToggleLabel,
  railToggleName,
  readRailCollapsed,
  readRecentPatients,
  rememberRecentPatient,
  readStoredSession,
  sessionGateHTML,
  writeRailCollapsed,
  writeStoredSession
} from './sessionChrome.js?v=amd-1';
import { accountPhase, accountStore, readAccount } from './account/accountState.js?v=account-7';
import { SPLIT_STEP, panelLimits, panelWidth, readSideShare, shareOf, sharePercent, splitShown, writeSideShare } from './sideSplit.js?v=split-3';

const app = document.querySelector('#app');
// A workspace row may open a chart on a specific tab; anything else falls back to Patient Data.
const WORKSPACE_OPEN_TABS = ['plan', 'patient-data', 'risk', 'patient-chat', 'aleron-ai', 'encounters', 'notes', 'orders', 'journal'];
const WORKSPACE_OPEN_VIEWS = ['wearables', 'history', 'symptomatology', 'genetics', 'labs', 'screening'];
const RECORD_SECTIONS = ['encounters', 'notes', 'orders'];
const state = {
  activePatientId: null,
  activeCase: null,
  patientDirectoryOpen: false,
  workspaceSection: null,
  // The calendar: day, week or month, the day it is on (null for today), and its tab.
  calendarView: 'week',
  calendarDate: null,
  visitSheet: null,
  // What the visit sheet is doing: null, 'reschedule', 'cancel', or 'done' once a change is
  // made; the day and time chosen to move the visit to; the note to the patient on cancelling.
  visitSheetMode: null,
  visitMove: null,
  visitCancelNote: '',
  calendarTab: 'schedule',
  // Kara on the dashboard: what was asked and answered today, the question being typed,
  // and whether she is answering.
  karaThread: [],
  karaDraft: '',
  karaPending: false,
  // Talking with Kara on the dashboard: what the voice is doing, whether the physician has
  // muted, and what has been said but is not finished yet.
  karaVoice: { phase: 'idle', muted: false, live: [] },
  karaCanTalk: false,
  // Why the last talk or question could not go through, shown once under the line.
  karaProblem: null,
  // The physician's own settings for Kara, read from this device at start, what the
  // service offers for them, and whether the chosen voice is being heard.
  karaSettings: null,
  karaOptions: karaOptions(KARA_BASE_OPTIONS),
  karaSample: 'idle',
  // Whether the chart's rail is drawn in to its icons. Read from this device at start.
  railCollapsed: false,
  availability: null,
  timeOff: null,
  workspacePreview: null,
  // The day Kara prepared this morning, as the local service holds it, or null.
  karaMorning: null,
  // Her sentences for the day kept with the app's files, or null. With them the service is
  // not asked for the morning.
  morningOnFile: null,
  // Session: 'active', 'locked' or 'signed_out'.
  session: 'active',
  lockReason: null,
  activeTab: 'patient-data',
  patientChatMessages: {},
  patientChatPending: {},
  selectedPatientDataView: FIRST_PATIENT_DATA_VIEW,
  // Whether Labs shows only its flagged results.
  labFlaggedOnly: false,
  screeningMode: 'list',
  screeningYear: null,
  selectedRiskId: null,
  selectedRiskDomain: null,
  selectedRiskEndpoint: 'total-cvd',
  selectedBaselineModel: 'prevent',
  selectedContextGroup: 'wearable',
  selectedRiskHorizon: 10,
  selectedRiskBasis: 'base',
  selectedRiskLens: 'relative',
  selectedVitalityInstrumentId: null,
  queue: [],
  source: 'backend',
  // The release package on the case, read by Activity.
  releasePackage: null,
  aiWorkspace: null,
  // An answer from Kara's agent that did not come: the topic it belongs to and what to say.
  aiKaraError: null,
  // The item open in each of Encounters, Notes and Orders, and what went wrong there, if anything.
  recordSelection: {},
  encounterPane: null,
  // Which view of an ended visit is open (Dec 7): { encounterId, view: 'wrap' | 'transcript' }.
  // Another visit opens on its Wrap-up.
  visitView: null,
  // Kara opened by a visit's Transcript tab closes again on its Wrap-up (Dec 7). Folded beside
  // the chart, her panel is a strip at the window's edge; as she last left it, in this browser.
  karaByTranscript: false,
  karaCollapsed: (() => { try { return globalThis.localStorage?.getItem('aleron.physician.kara-collapsed.v1') === '1'; } catch { return false; } })(),
  noteKind: 'all',
  addendum: null,
  // The history form open in Patient Data, if any: which panel it adds to, and what went wrong.
  historyForm: null,
  // The Plan: the rows she has opened, and the form open on it, if any (a change, a reason to
  // dismiss or defer, a problem to add): { kind, rowId, field, draft, problem }.
  planOpen: [],
  planForm: null,
  // Assessment & Plan (stage J2): the form open on an action, a question or a draft from Kara
  // ({ kind, id, draft, problem }); the narrow page beside Kara or a visit, with its Assessment
  // folded unless she opened it; the flagged results' reasons shown; where she was when a link
  // took her to another page (the way back), and the row that link names there.
  apForm: null,
  apNarrow: false,
  // Under 860px the page's tables take their narrow form, the Assessment still open (J3).
  apCompact: false,
  apAssessmentOpen: false,
  apPlanView: 'practice',
  apReturn: null,
  apTarget: null,
  // Kara's drafts kept with the app's files (fixtures/kara_drafts.json).
  karaDrafts: null,
  // The Assessment & Plan a language model inferred for each member, kept with the app's files
  // (fixtures/assessment_plans.json; inferredPlan.js).
  assessmentPlans: null,
  // The order being written in the chart's Orders, outside a visit: { kind, draft, problem }.
  chartOrder: null,
  // An order being put on hold or cancelled: which, and the reason as it is typed.
  orderChange: null,
  visitRecordProblem: '',
  aiVoice: {
    phase: 'idle',
    muted: false,
    detail: null,
    error: null,
    turns: [],
    threadId: null
  }
};
const AI_PROGRESS_COPY = Object.freeze({
  message: {
    starting: 'I’m preparing the current patient context.',
    request_sent: 'I’m reasoning through the patient record now.'
  },
  shared: {
    request_prepared: 'The patient context and request are ready.',
    response_received: 'The model response is back.',
    response_decoded: 'I’m organizing the structured clinical response.',
    response_validated: 'I’m checking the response and its source lineage.',
    applying: 'I’m adding the result to the physician workspace.'
  }
});

function aiProgressLabel(operation, event) {
  return AI_PROGRESS_COPY[operation]?.[event]
    ?? AI_PROGRESS_COPY.shared[event]
    ?? 'I’m reasoning over the available clinical context.';
}

function selectedTask() {
  return state.queue.find((task) => task.patient_id === state.activePatientId) ?? null;
}

function releasePackageIsCurrent(caseBundle, releasePackage) {
  if (!releasePackage || typeof releasePackage !== 'object') return false;
  const patientId = caseBundle?.patient_packet?.patient_id ?? caseBundle?.patient_id;
  return releasePackage.patient_id === patientId
    && artifactBindsCurrentLineage(caseBundle, releasePackage)
    && releasePreviewAliasesAreConsistent(caseBundle, releasePackage);
}

function aiCodexMode() {
  if (typeof window === 'undefined') return false;
  return codexModeFromLocation(window.location);
}

function aiFixtureMode() {
  if (typeof window === 'undefined') return false;
  const params = new URL(window.location.href).searchParams;
  return params.get('fixture') === '1' && !aiCodexMode();
}

function aiBackendMode() {
  return !aiFixtureMode() && !aiCodexMode();
}

function xaiVoiceAvailable() {
  if (typeof window === 'undefined') return false;
  const url = new URL(window.location.href);
  const syntheticPatient = state.activeCase?.patient_packet?.structured_intake?.sections?.symptomatology?.data?.synthetic === true;
  // A published copy reaches the service through its host (tooling/cloudflare/worker.js).
  return (onThisMachine(url.hostname) || publishedCopy(url.hostname)) && url.searchParams.get('fixture') === '1' && state.source === 'fixture' && syntheticPatient;
}

// Whether Kara's agent answers typed questions in this chart: the app running on this
// machine, or reached over this machine's private link, against its fixture patients, all
// of them (Jason, 2026-11-13: "Yes, all three"). The spoken conversation keeps its own,
// narrower rule above.
function karaChartAvailable() {
  if (typeof window === 'undefined') return false;
  const url = new URL(window.location.href);
  // A published copy reaches the service through its host; where none stands behind it, a
  // typed question gets her line that she could not answer.
  return (onThisMachine(url.hostname) || publishedCopy(url.hostname)) && url.searchParams.get('fixture') === '1' && state.source === 'fixture';
}

let aiVoiceSession = null;
let aiVoiceMicrophoneActive = false;

function voiceTurnKey(turn) {
  return `${turn.role}:${turn.itemId}`;
}

function patchLiveVoiceTurn(turn) {
  const key = voiceTurnKey(turn);
  const target = [...karaRoot().querySelectorAll('[data-ai-voice-turn]')]
    .find((candidate) => candidate.dataset.aiVoiceTurn === key);
  const text = target?.querySelector('[data-ai-voice-text]');
  if (!text) return false;
  text.textContent = turn.text;
  return true;
}

function applyVoiceTranscript(turn) {
  const next = { ...turn, updatedAt: new Date().toISOString() };
  const key = voiceTurnKey(next);
  if (next.control === 'cancel') {
    state.aiVoice = {
      ...state.aiVoice,
      turns: state.aiVoice.turns.filter((candidate) => voiceTurnKey(candidate) !== key)
    };
    render();
    return;
  }
  const existing = state.aiVoice.turns.some((candidate) => voiceTurnKey(candidate) === key);
  const turns = existing
    ? state.aiVoice.turns.map((candidate) => voiceTurnKey(candidate) === key ? next : candidate)
    : [...state.aiVoice.turns, next];
  if (next.final) {
    if (next.deferPersistence) {
      state.aiVoice = { ...state.aiVoice, turns, error: null };
      if (existing && patchLiveVoiceTurn(next)) return;
      render();
      revealAILatestTurn();
      return;
    }
    state.aiVoice = {
      ...state.aiVoice,
      turns: turns.filter((candidate) => voiceTurnKey(candidate) !== key),
      error: null
    };
    persistAIWorkspace(applyVoiceTurn(state.aiWorkspace, next), {
      preservePending: next.role === 'physician' && state.aiWorkspace?.providerPending === true
    });
    return;
  }
  state.aiVoice = { ...state.aiVoice, turns, error: null };
  if (existing && patchLiveVoiceTurn(next)) return;
  render();
  revealAILatestTurn();
}

async function stopAIVoice({ clear = false } = {}) {
  const session = aiVoiceSession;
  aiVoiceMicrophoneActive = false;
  if (session) {
    if (clear) {
      aiVoiceSession = null;
      await session.stop();
    } else {
      await session.stopMicrophone();
    }
  }
  state.aiVoice = {
    ...state.aiVoice,
    phase: 'idle',
    muted: false,
    detail: null,
    error: null,
    turns: [],
    threadId: clear ? null : state.aiVoice.threadId
  };
  render();
}

// A physician's message and Kara's answer join the open topic. Nothing is drafted from them.
function applyAIMessage(message, response) {
  persistAIWorkspace(applyProviderMessage(state.aiWorkspace, message, response));
}

function xaiThreadContext() {
  return (activeAIThread()?.messages ?? []).map((message) => ({ role: message.role, content: message.content }));
}

async function ensureXaiConversationSession() {
  if (!xaiVoiceAvailable()) throw new Error('xAI conversation is available only for the approved local synthetic case.');
  if (aiVoiceSession) return aiVoiceSession;
  const threadId = state.aiWorkspace?.activeThreadId ?? null;
  state.aiVoice = {
    phase: aiVoiceMicrophoneActive ? 'connecting' : 'idle',
    detail: null,
    error: null,
    turns: state.aiVoice.threadId === threadId ? state.aiVoice.turns : [],
    threadId
  };
  render();
  const session = createXaiConversationSession({
    caseBundle: state.activeCase,
    permittedSourceRefs: state.aiWorkspace?.contextSourceRefs ?? [],
    // She speaks in the voice the physician chose, and in the manner they set.
    voice: karaChoice(state.karaSettings, state.karaOptions, 'voice'),
    instructions: spokenKaraInstructions(),
    threadContext: xaiThreadContext(),
    onState: ({ phase, detail }) => {
      if (aiVoiceSession !== session && phase !== 'error') return;
      const displayPhase = !aiVoiceMicrophoneActive && !['error', 'disconnected', 'idle'].includes(phase)
        ? 'idle'
        : phase;
      state.aiVoice = {
        ...state.aiVoice,
        phase: displayPhase,
        detail,
        // Said in the physician's terms under the line, once the bar has given way.
        error: ['error', 'disconnected'].includes(displayPhase) ? 'The conversation dropped. Talk again to pick it back up.' : null
      };
      if (phase === 'idle') {
        aiVoiceSession = null;
        aiVoiceMicrophoneActive = false;
      }
      if (['disconnected', 'error'].includes(phase)) {
        aiVoiceSession = null;
        queueMicrotask(() => session.stop().catch(() => {}));
      }
      render();
    },
    onTranscript: applyVoiceTranscript,
    // The voice bar's wave moves with the physician's voice.
    onLevel: (level) => {
      const wave = karaRoot().querySelector('.ai-composer [data-kara-wave]');
      if (wave) wave.style.setProperty('--level', state.aiVoice.muted ? '0' : level.toFixed(2));
    }
  });
  aiVoiceSession = session;
  await session.connect();
  return session;
}

async function startAIVoice() {
  aiVoiceMicrophoneActive = true;
  try {
    const session = await ensureXaiConversationSession();
    await session.startMicrophone();
  } catch (error) {
    aiVoiceMicrophoneActive = false;
    throw error;
  }
}

function aiRepository() {
  if (typeof window === 'undefined' || !window.localStorage) throw new Error('Kara AI F1 persistence requires browser localStorage.');
  return createWorkspaceRepository(window.localStorage);
}

function createAIProviderSessionId() {
  const value = globalThis.crypto?.randomUUID?.()
    ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `session-${value.replace(/[^A-Za-z0-9_-]/g, '')}`;
}

const aiProviderSessionId = createAIProviderSessionId();
let aiCodexProvider = null;
const aiLocalDraftEdits = new Map();

function codexProvider() {
  aiCodexProvider ??= createCodexSubscriptionProvider({ sessionId: aiProviderSessionId });
  return aiCodexProvider;
}

function setAIProviderProgress(event, operation = 'message') {
  if (!state.aiWorkspace?.providerPending) return;
  const label = aiProgressLabel(operation, event);
  const previous = state.aiWorkspace.providerProgress;
  if (previous?.event === event && previous?.operation === operation) return;
  state.aiWorkspace = {
    ...state.aiWorkspace,
    providerProgress: {
      event,
      operation,
      label,
      history: [...(previous?.history ?? []), { event, operation, label }].slice(-12)
    }
  };
  render();
  revealAIWorkingResponse();
}

async function sendCodexProviderRequest(request) {
  return codexProvider().send(request, {
    onProgress: ({ event, operation }) => setAIProviderProgress(event, operation)
  });
}

async function initializeAIWorkspace(caseBundle) {
  if (aiBackendMode()) {
    const patientId = caseBundle?.patient_packet?.patient_id ?? caseBundle?.patient_id;
    if (!patientId) throw new Error('Backend physician AI workspace requires the selected patient ID.');
    const client = getPhysicianAIBackendClient();
    const listed = await client.listThreads(patientId);
    if (listed.patient_id !== patientId || !Array.isArray(listed.threads)) throw new Error('Backend physician AI thread list does not match the selected patient.');
    let threads = listed.threads;
    let selectedId = threads[0]?.thread_id ?? null;
    if (!selectedId) {
      const created = await client.createThread(patientId, 'New conversation');
      if (!created.thread) throw new Error('Backend physician AI thread creation returned no aggregate.');
      selectedId = created.thread.thread_id;
      threads = [created.thread];
    }
    const loaded = await client.getThread(patientId, selectedId);
    if (!loaded.thread) throw new Error('Backend physician AI thread load returned no aggregate.');
    threads = [loaded.thread, ...threads.filter((thread) => thread.thread_id !== selectedId)];
    return adaptBackendThreadWorkspace(caseBundle, threads, selectedId, { localDraftEdits: aiLocalDraftEdits });
  }
  const codexMode = aiCodexMode();
  const workspace = resumeAIWorkspace(caseBundle, aiRepository(), {
    fixtureMode: aiFixtureMode(),
    providerAvailable: codexMode,
    providerMode: codexMode ? 'codex_subscription' : null
  });
  aiRepository().save(workspace);
  return workspace;
}

function persistAIWorkspace(workspace, options = {}) {
  const pending = options.preservePending ? {
    providerPending: state.aiWorkspace?.providerPending ?? false,
    providerPendingQuestion: state.aiWorkspace?.providerPendingQuestion ?? null,
    providerProgress: state.aiWorkspace?.providerProgress ?? null,
    providerError: state.aiWorkspace?.providerError ?? null
  } : {
    providerPending: false,
    providerPendingQuestion: null,
    providerProgress: null,
    providerError: null
  };
  state.aiWorkspace = {
    ...workspace,
    ...pending
  };
  if (!aiBackendMode()) aiRepository().save(state.aiWorkspace);
  render();
  if (!options.quiet) revealAILatestTurn();
}

function focusAI(selector) {
  queueMicrotask(() => {
    const target = karaRoot().querySelector(selector);
    if (typeof target?.focus === 'function') target.focus();
  });
}

// Opens one of the patient's Kara AI topics from its list.
async function openAITopic(threadId) {
  state.aiKaraError = null;
  if (aiVoiceSession) await stopAIVoice({ clear: true });
  if (!aiBackendMode()) {
    persistAIWorkspace(selectThread(state.aiWorkspace, threadId));
    focusAIThread(threadId);
    return;
  }
  setAIProviderPending();
  const result = await getPhysicianAIBackendClient().getThread(state.activePatientId, threadId);
  if (!result.thread) throw new Error('Backend physician AI thread load returned no aggregate.');
  adoptBackendAIThread(result.thread);
  focusAIThread(result.thread.thread_id);
}

function focusAIThread(threadId) {
  queueMicrotask(() => {
    const target = karaRoot().querySelector('[data-ai-current-thread]');
    if (typeof target?.focus === 'function') target.focus({ preventScroll: true });
  });
}

function revealAIWorkingResponse() {
  queueMicrotask(() => {
    karaRoot().querySelector('.ai-message.assistant.ai-message-pending')
      ?.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
  });
}

// In its tab the conversation scrolls with the page. Away from it, it scrolls on its own.
function revealAILatestTurn() {
  queueMicrotask(() => {
    if (karaOut() && karaDock) {
      const said = karaDock.querySelector('[data-ai-scroll]');
      if (said) said.scrollTop = said.scrollHeight;
      return;
    }
    document.querySelector('#ai-conversation-panel')
      ?.scrollIntoView?.({ block: 'end', behavior: 'auto' });
  });
}

function adoptBackendAIThread(thread) {
  const prior = state.aiWorkspace;
  const threads = [thread, ...(prior?.threads ?? [])
    .filter((candidate) => candidate.threadId !== thread.thread_id)
    .map((candidate) => candidate.backendAggregate)
    .filter(Boolean)];
  state.aiWorkspace = {
    ...adaptBackendThreadWorkspace(state.activeCase, threads, thread.thread_id, {
      localDraftEdits: aiLocalDraftEdits,
      selectedClaimId: prior?.selectedClaimId,
      adoptionPendingClaimId: prior?.adoptionPendingClaimId
    })
  };
  render();
  revealAILatestTurn();
}

function setAIProviderPending(question = null, operation = 'message') {
  if (state.aiWorkspace?.providerPending) throw new Error('One Codex request is already in flight for this local session.');
  const label = aiProgressLabel(operation, 'starting');
  state.aiWorkspace = {
    ...state.aiWorkspace,
    providerPending: true,
    providerPendingQuestion: String(question ?? '').trim() || null,
    providerProgress: {
      event: 'starting',
      operation,
      label,
      history: [{ event: 'starting', operation, label }]
    },
    providerError: null
  };
  render();
  revealAIWorkingResponse();
}

function failAI(error) {
  const message = error?.message ?? 'AI operation failed. No fallback answer was generated.';
  state.aiWorkspace = {
    ...state.aiWorkspace,
    providerPending: false,
    providerPendingQuestion: null,
    providerProgress: null,
    providerError: message
  };
  render();
}

function activeAIThread() {
  return state.aiWorkspace?.threads?.find((thread) => thread.threadId === state.aiWorkspace.activeThreadId) ?? null;
}

// Kara's agent, typed to from a chart. Each topic has a session of its own at the local
// service, which keeps the conversation and the whole chart record; the page sends what
// was typed and shows her answer as it is written. A topic can be answering while the
// physician reads another, so the turns in flight are kept by topic.
const karaTurns = new Map();
let karaChartClient = null;

// The copy published as files has no service behind it, so there Kara answers from what is
// prepared for the demonstration (karaPrepared.js). ?kara=prepared shows the same here.
function karaPrepared() {
  if (typeof location === 'undefined') return false;
  return publishedCopy(location.hostname) || new URL(location.href).searchParams.get('kara') === 'prepared';
}

function chartKara() {
  karaChartClient ??= karaPrepared() ? createPreparedKara() : createChartKara();
  return karaChartClient;
}

function karaTurnKey(patientId, packetHash, threadId) {
  return `${patientId}|${packetHash}|${threadId}`;
}

function karaTurnFor(threadId = state.aiWorkspace?.activeThreadId) {
  const workspace = state.aiWorkspace;
  if (!workspace || !threadId) return null;
  return karaTurns.get(karaTurnKey(workspace.patientId, workspace.packetHash, threadId)) ?? null;
}

function karaSessionId(patientId, threadId) {
  return `kara.${aiProviderSessionId}.${patientId}.${threadId}`.replace(/[^A-Za-z0-9_.:-]/g, '-').slice(0, 200);
}

// What the physician has open beside the conversation, in the chart's own words. In her
// own tab there is nothing beside her to name.
function chartOpenBesideKara() {
  if (!karaOut() || state.patientDirectoryOpen || typeof document === 'undefined') return null;
  const tab = document.querySelector('.dashboard-shell:not(.patient-directory-shell) .sidebar nav .nav-item.on')?.textContent?.trim();
  if (!tab) return null;
  const view = state.activeTab === 'patient-data'
    ? document.querySelector('.side-rail-item.on [data-patient-data-view]')?.textContent?.trim()
    : '';
  // A visit's transcript page names the visit, so that Kara reads the transcript she means.
  const transcript = state.activeTab === 'encounters' ? document.querySelector('[data-visit-transcript]')?.dataset.visitTranscript : '';
  if (transcript) return `the ${tab} tab, the transcript of the ${transcript},`;
  return view ? `the ${tab} tab, ${view},` : `the ${tab} tab`;
}

function karaTurnShown(live) {
  return state.aiWorkspace?.patientId === live.patientId
    && state.aiWorkspace?.packetHash === live.packetHash;
}

// Runs a change that redraws the conversation without losing what the physician has begun
// to write on the line.
function keepingAIPrompt(change) {
  const before = karaRoot().querySelector('#ai-prompt');
  const begun = before ? {
    value: before.value,
    focused: before.ownerDocument?.activeElement === before,
    start: before.selectionStart,
    end: before.selectionEnd
  } : null;
  change();
  const prompt = karaRoot().querySelector('#ai-prompt');
  if (!prompt || !begun?.value || prompt.value) return;
  prompt.value = begun.value;
  fitAIPrompt(prompt);
  if (begun.focused && !prompt.disabled) {
    prompt.focus({ preventScroll: true });
    prompt.setSelectionRange?.(begun.start, begun.end);
  }
}

// Writes what has arrived into the answer already on the page, so nothing else is redrawn
// while she writes. The page follows her words only while its foot is in view.
function patchLiveKara(live) {
  if (!karaTurnShown(live) || state.aiWorkspace.activeThreadId !== live.threadId) return;
  const root = karaRoot();
  const reply = root.querySelector('[data-ai-live-reply]');
  if (!reply) return;
  const said = karaOut() && karaDock ? karaDock.querySelector('[data-ai-scroll]') : null;
  const page = typeof document !== 'undefined' ? document.documentElement : null;
  const atFoot = said
    ? said.scrollHeight - said.scrollTop - said.clientHeight < 80
    : Boolean(page) && typeof window.innerHeight === 'number' && page.scrollHeight - window.scrollY - window.innerHeight < 80;
  const text = reply.querySelector('[data-ai-live-text]');
  const status = reply.querySelector('[data-ai-live-status]');
  const label = reply.querySelector('[data-ai-live-label]');
  const doing = live.step || (live.text.trim() ? '' : KARA_CHART_WORKING);
  if (text) {
    text.textContent = live.text;
    text.hidden = !live.text;
  }
  if (label) label.textContent = doing;
  if (status) status.hidden = !doing;
  if (!atFoot) return;
  if (said) said.scrollTop = said.scrollHeight;
  else if (typeof window.scrollTo === 'function' && page) window.scrollTo(0, page.scrollHeight);
}

function rememberKaraTurn(live) {
  if (!karaTurnShown(live) || aiBackendMode()) return;
  try {
    const next = setThreadPendingTurn(state.aiWorkspace, live.threadId, { session: live.session, turn: live.turnId });
    state.aiWorkspace = { ...state.aiWorkspace, threads: next.threads, activeThread: next.activeThread };
    aiRepository().save(state.aiWorkspace);
  } catch {}
}

function onKaraFrame(live, frame) {
  if (frame.type === 'turn') {
    live.turnId = frame.turn;
    rememberKaraTurn(live);
  } else if (frame.type === 'reply') {
    live.text += String(frame.text ?? '');
    patchLiveKara(live);
  } else if (frame.type === 'step') {
    live.step = String(frame.label ?? '');
    patchLiveKara(live);
  } else if (frame.type === 'step.done') {
    live.step = null;
    patchLiveKara(live);
  }
}

// The end of a turn. What Kara said joins its topic, in this chart or, when the physician
// has moved to another patient, in the conversation kept for the one she was asked about.
// A turn the physician stopped keeps what she had said and says nothing more.
function settleKaraTurn(live, done) {
  karaTurns.delete(live.key);
  const said = String(done?.text ?? '').trim();
  const failed = done?.status === 'error';
  const turn = said ? {
    role: 'assistant',
    text: said,
    threadId: live.threadId,
    sources: done?.sources,
    model: done?.model,
    stopped: done?.status === 'interrupted'
  } : null;
  if (!karaTurnShown(live)) {
    try {
      const stored = aiRepository().load(live.patientId, live.packetHash);
      if (stored) aiRepository().save(turn ? applyKaraTurn(stored, turn) : setThreadPendingTurn(stored, live.threadId, null));
    } catch {}
    return;
  }
  keepingAIPrompt(() => {
    state.aiKaraError = failed
      ? { patientId: live.patientId, threadId: live.threadId, text: said ? KARA_CHART_CUT_SHORT : KARA_CHART_UNAVAILABLE }
      : null;
    const next = turn
      ? applyKaraTurn(state.aiWorkspace, turn)
      : setThreadPendingTurn(state.aiWorkspace, live.threadId, null);
    persistAIWorkspace(next, { quiet: true });
  });
}

async function sendChartKaraMessage(message) {
  const workspace = state.aiWorkspace;
  const thread = activeAIThread();
  if (!workspace || !thread) throw new Error('Kara AI needs an open topic.');
  if (karaTurnFor(thread.threadId)) return;
  const record = buildChartRecord(state.activeCase, encounterRecordForKara());
  const identifiers = chartIdentifiers(state.activeCase);
  const earlier = chartEarlier(thread.messages);
  const note = chartNote({ open: chartOpenBesideKara() });
  const live = {
    key: karaTurnKey(workspace.patientId, workspace.packetHash, thread.threadId),
    patientId: workspace.patientId,
    packetHash: workspace.packetHash,
    threadId: thread.threadId,
    session: karaSessionId(workspace.patientId, thread.threadId),
    turnId: null,
    text: '',
    step: null
  };
  karaTurns.set(live.key, live);
  state.aiKaraError = null;
  try {
    persistAIWorkspace(applyKaraTurn(workspace, { role: 'physician', text: message, note }));
  } catch (error) {
    karaTurns.delete(live.key);
    throw error;
  }
  let done;
  try {
    done = await chartKara().ask({
      session: live.session,
      record,
      identifiers,
      earlier,
      preferences: karaPreferences(state.karaSettings, state.karaOptions),
      text: message,
      note,
      onFrame: (frame) => onKaraFrame(live, frame)
    });
  } catch {
    done = { status: 'error', text: live.text };
  }
  settleKaraTurn(live, done);
}

// A page reloaded while Kara was answering picks the answer up from the service, which
// carried on without it. An answer the service no longer holds is said to have been lost.
const KARA_RESUME_WINDOW_MS = 10 * 60 * 1000;

function resumeKaraTurns() {
  const workspace = state.aiWorkspace;
  if (!workspace || aiBackendMode() || !karaChartAvailable()) return;
  for (const thread of workspace.threads ?? []) {
    const pending = thread.pendingTurn;
    if (!pending?.session || !pending?.turn) continue;
    const key = karaTurnKey(workspace.patientId, workspace.packetHash, thread.threadId);
    if (karaTurns.has(key)) continue;
    const live = {
      key,
      patientId: workspace.patientId,
      packetHash: workspace.packetHash,
      threadId: thread.threadId,
      session: pending.session,
      turnId: pending.turn,
      text: '',
      step: null
    };
    const recent = Date.now() - new Date(pending.started_at ?? 0).getTime() < KARA_RESUME_WINDOW_MS;
    if (!recent) {
      // Too long ago to still be held: the note is dropped and nothing is redrawn.
      try {
        const next = setThreadPendingTurn(state.aiWorkspace, thread.threadId, null);
        state.aiWorkspace = { ...state.aiWorkspace, threads: next.threads, activeThread: next.activeThread };
        aiRepository().save(state.aiWorkspace);
      } catch {}
      continue;
    }
    karaTurns.set(key, live);
    chartKara().follow({ session: live.session, turn: live.turnId, onFrame: (frame) => onKaraFrame(live, frame) })
      .then((done) => settleKaraTurn(live, done))
      .catch(() => settleKaraTurn(live, { status: 'error', text: live.text }));
  }
}

async function stopKaraTurn() {
  const live = karaTurnFor();
  if (live) await chartKara().stop(live.session);
}

// Where this device keeps each patient's visit record (encounterRecord.js), and the Plan's
// decisions with it.
function recordStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage ?? null : null;
  } catch {
    return null;
  }
}

// What this device keeps of a patient's visits, told to Kara's service about two seconds after
// the record was last kept. Only where her service is reached at all. A service that is not
// running changes nothing.
const RECORD_TELL_MS = 2000;
const recordTells = new Map();

function tellService(patientId) {
  if (!patientId || aiBackendMode() || !karaChartAvailable() || typeof setTimeout !== 'function') return;
  clearTimeout(recordTells.get(patientId));
  const timer = setTimeout(() => {
    recordTells.delete(patientId);
    void sendVisitRecord({ patientId, record: readRecord(recordStorage(), patientId) });
  }, RECORD_TELL_MS);
  timer.unref?.();
  recordTells.set(patientId, timer);
}


async function sendAIMessage(message) {
  if (aiFixtureMode()) {
    // On this machine's fixture patients, Kara's agent answers.
    if (karaChartAvailable()) {
      await sendChartKaraMessage(message);
      return;
    }
    persistAIWorkspace(sendFixtureMessage(state.aiWorkspace, state.activeCase, message));
    return;
  }
  if (aiBackendMode()) {
    const thread = activeAIThread();
    if (!thread) throw new Error('Backend physician AI message requires an active patient thread.');
    setAIProviderPending(message);
    const result = await getPhysicianAIBackendClient().sendMessage(state.activePatientId, thread.threadId, message, state.aiWorkspace.packetHash);
    if (!result.thread) throw new Error('Backend physician AI message returned no aggregate.');
    adoptBackendAIThread(result.thread);
    return;
  }
  if (xaiVoiceAvailable()) {
    const session = await ensureXaiConversationSession();
    const itemId = `text-input-${Date.now()}`;
    persistAIWorkspace(applyVoiceTurn(state.aiWorkspace, {
      role: 'physician',
      itemId,
      text: message,
      final: true
    }));
    setAIProviderPending(null, 'message');
    await session.sendText(message, itemId, { emitPhysicianTranscript: false });
    return;
  }
  setAIProviderPending(message, 'message');
  const response = await sendCodexProviderRequest(buildCodexProviderRequest({
    workspace: state.aiWorkspace,
    operation: 'message',
    question: message,
    sessionId: aiProviderSessionId
  }));
  setAIProviderProgress('applying', 'message');
  applyAIMessage(message, response);
}

async function sendPatientChatMessage(message) {
  const patientId = state.activePatientId;
  if (!patientId) return;
  const current = state.patientChatMessages[patientId] ?? [];
  const outbound = { direction: 'outbound', sender: 'You', time: 'Just now', body: message, status: 'Sent' };
  if (!aiCodexMode()) {
    state.patientChatMessages = { ...state.patientChatMessages, [patientId]: [...current, outbound] };
    render();
    return;
  }
  if (state.patientChatPending[patientId]) return;
  const patientName = state.activeCase?.patient_packet?.display_name ?? 'Patient';
  const pendingId = `patient-chat-reply-${Date.now()}`;
  const pendingReply = { id: pendingId, direction: 'inbound', sender: patientName, time: 'Typing', body: '…' };
  state.patientChatPending = { ...state.patientChatPending, [patientId]: true };
  state.patientChatMessages = { ...state.patientChatMessages, [patientId]: [...current, outbound, pendingReply] };
  render();
  try {
    const threadContext = current
      .filter((turn) => ['inbound', 'outbound'].includes(turn.direction) && turn.sender !== 'Simulation')
      .slice(-20)
      .map((turn) => ({ role: turn.direction === 'outbound' ? 'physician' : 'assistant', content: turn.body }));
    const workspace = {
      ...state.aiWorkspace,
      activeThreadId: `patient-chat-${patientId}`,
      activeThread: { messages: [] }
    };
    const response = await codexProvider().send(buildCodexProviderRequest({
      workspace,
      operation: 'message',
      question: message,
      conversationMode: 'patient_simulation',
      threadContext,
      sessionId: aiProviderSessionId
    }));
    const latest = state.patientChatMessages[patientId] ?? [];
    state.patientChatMessages = {
      ...state.patientChatMessages,
      [patientId]: latest.map((turn) => turn.id === pendingId
        ? { direction: 'inbound', sender: patientName, time: 'Now', body: response.answer }
        : turn)
    };
  } catch {
    const latest = state.patientChatMessages[patientId] ?? [];
    state.patientChatMessages = {
      ...state.patientChatMessages,
      [patientId]: latest.map((turn) => turn.id === pendingId
        ? { direction: 'inbound', sender: 'Simulation', time: 'Now', body: 'The simulated patient reply is unavailable right now. Your message was not sent to a real patient.' }
        : turn)
    };
  } finally {
    state.patientChatPending = { ...state.patientChatPending, [patientId]: false };
    render();
    document.querySelector('#patient-chat-message')?.focus();
  }
}

async function adoptCase(caseBundle) {
  const patientId = caseBundle?.patient_packet?.patient_id ?? caseBundle?.patient_id;
  const switchingPatient = Boolean(state.activePatientId && patientId && state.activePatientId !== patientId);
  const aiWorkspace = await initializeAIWorkspace(caseBundle);
  const switchingPacket = Boolean(state.aiWorkspace?.packetHash && state.aiWorkspace.packetHash !== aiWorkspace.packetHash);
  const switchingContext = switchingPatient || switchingPacket;
  if (switchingContext && aiVoiceSession) await stopAIVoice({ clear: true });
  const releasePackage = caseBundle?.release_preview ?? caseBundle?.release_package ?? null;
  state.activeCase = caseBundle;
  state.releasePackage = releasePackageIsCurrent(caseBundle, releasePackage) ? releasePackage : null;
  if (patientId) state.activePatientId = patientId;
  state.aiWorkspace = aiWorkspace;
  resumeKaraTurns();
}

async function loadCase(patientId) {
  const caseBundle = await getActiveCase(patientId);
  await adoptCase(caseBundle);
}

// Opens a patient's chart from any row. Reopening the chart that is
// already open resumes it where the physician left it; a destination tab or view that is
// not one of the known ones is ignored.
async function openPatient(patientId, requestedTab = null, requestedView = null, pane = null) {
  state.visitSheet = null;
  // Each chart keeps its place for the session: leaving one for another, she comes back to the
  // tab and the Patient Data section she left it on, not to the chart's first page.
  if (state.activePatientId && state.activeCase && state.activePatientId !== patientId) {
    state.chartPlaces = { ...(state.chartPlaces ?? {}), [state.activePatientId]: { tab: state.activeTab, view: state.selectedPatientDataView } };
  }
  const place = state.chartPlaces?.[patientId] ?? null;
  // A chart has no page of Kara's (Jason, Nov 21): a row that names her opens the chart where
  // it opens, with her beside it.
  const withKara = requestedTab === 'aleron-ai';
  const openTab = !withKara && WORKSPACE_OPEN_TABS.includes(requestedTab) ? requestedTab : null;
  const openView = WORKSPACE_OPEN_VIEWS.includes(requestedView) ? requestedView : null;
  // A row that opens Encounters, Notes or Orders may name the item to open there.
  state.encounterPane = openTab === 'encounters' ? pane : null;
  if (openTab === 'notes' && requestedView) state.noteKind = 'all';
  const openItem = RECORD_SECTIONS.includes(openTab) && /^[A-Za-z0-9:._-]{1,120}$/.test(String(requestedView ?? '')) ? requestedView : null;
  // Reopening the chart that is already open resumes it where the physician left it.
  // A row that names a destination moves to that tab; nothing else is reset. With a
  // backend the case is still re-read, so the resumed chart is current. Without one
  // there is nothing newer to read, and a re-read would drop this session's work.
  const resuming = patientId === state.activePatientId && Boolean(state.activeCase);
  const reread = !resuming || state.source === 'backend';
  if (reread) render();
  try {
    if (reread) await loadCase(patientId);
    state.patientDirectoryOpen = false;
    state.recentPatients = rememberRecentPatient(state.recentPatients, patientId, railStorage());
    if (resuming) {
      if (openTab) {
        state.activeTab = openTab;
        if (openTab === 'patient-data' && openView) state.selectedPatientDataView = openView;
        if (openItem) state.recordSelection = { ...state.recordSelection, [openTab]: openItem };
      }
      render();
      if (withKara && state.karaPlace !== 'beside') openKaraBeside();
      return;
    }
    state.activeTab = openTab ?? place?.tab ?? chartFirstTab();
    state.recordSelection = openItem ? { [openTab]: openItem } : {};
    state.noteKind = 'all';
    state.addendum = null;
    state.historyForm = null;
    state.planOpen = [];
    state.planForm = null;
    state.apForm = null;
    state.apAssessmentOpen = false;
    state.apPlanView = 'practice';
    state.apReturn = null;
    state.apTarget = null;
    state.chartOrder = null;
    state.orderChange = null;
    state.wrapDrawer = null;
    state.visitRecordProblem = '';
    state.selectedPatientDataView = state.activeTab === 'patient-data' && openView ? openView : (!openTab && place?.view) || FIRST_PATIENT_DATA_VIEW;
    state.selectedRiskId = null;
    state.selectedRiskDomain = null;
    state.selectedRiskEndpoint = 'total-cvd';
    state.selectedBaselineModel = 'prevent';
    state.selectedContextGroup = 'wearable';
    state.selectedRiskHorizon = 10;
    state.selectedRiskBasis = 'base';
    state.selectedRiskLens = 'relative';
    state.selectedVitalityInstrumentId = null;
    render();
    if (withKara && state.karaPlace !== 'beside') openKaraBeside();
  } catch {
    // The chart stays where it was.
    render();
  }
}

// The line to write on is one row that grows with what is typed, up to the height its
// styles allow.
function fitAIPrompt(prompt) {
  if (!prompt?.style) return;
  prompt.style.height = 'auto';
  prompt.style.height = `${prompt.scrollHeight}px`;
  // It scrolls only once it has reached its full height.
  prompt.style.overflowY = prompt.scrollHeight > prompt.clientHeight + 1 ? 'auto' : 'hidden';
}

async function startAITopic() {
  try {
    state.aiKaraError = null;
    if (aiVoiceSession) await stopAIVoice({ clear: true });
    if (!aiBackendMode()) {
      const nextWorkspace = startNewThread(state.aiWorkspace);
      state.aiWorkspace = {
        ...nextWorkspace,
        providerPending: false,
        providerPendingQuestion: null,
        providerProgress: null,
        providerError: null
      };
      render();
      focusAI('#ai-prompt');
      return;
    }
    if ((activeAIThread()?.messages ?? []).length === 0) {
      focusAI('#ai-prompt');
      return;
    }
    setAIProviderPending();
    const result = await getPhysicianAIBackendClient().createThread(state.activePatientId, 'New conversation');
    if (!result.thread) throw new Error('Backend physician AI thread creation returned no aggregate.');
    adoptBackendAIThread(result.thread);
    focusAI('#ai-prompt');
  } catch (error) {
    failAI(error);
  }
}

// Kara's listeners, attached wherever her conversation sits: the page while it is in its
// tab, or its panel while it is beside the chart or in a window of its own.
function attachAIListeners(root) {
  root.querySelector('[data-ai-new-thread]')?.addEventListener('click', () => { void startAITopic(); });

  // Away from the tab, the panel's head changes the topic or starts another.
  root.querySelector('[data-ai-topic-select]')?.addEventListener('change', async (event) => {
    try {
      const threadId = event.currentTarget.value;
      if (threadId) await openAITopic(threadId);
      else await startAITopic();
    } catch (error) {
      failAI(error);
    }
  });

  const prompt = root.querySelector('#ai-prompt');
  prompt?.addEventListener('input', () => fitAIPrompt(prompt));

  // Copying one of her answers says so on the control itself, for a moment.
  root.querySelectorAll('[data-ai-copy]').forEach((button) => button.addEventListener('click', async () => {
    const text = button.closest('.ai-message')?.querySelector('p')?.textContent ?? '';
    try {
      await button.ownerDocument.defaultView.navigator.clipboard.writeText(text);
      button.setAttribute('aria-label', 'Copied');
      button.title = 'Copied';
      setTimeout(() => {
        button.setAttribute('aria-label', 'Copy this answer');
        button.title = 'Copy';
      }, 2000);
    } catch {
      button.title = 'Copying is not allowed here';
    }
  }));

  root.querySelectorAll('[data-ai-thread]').forEach((button) => button.addEventListener('click', async () => {
    try {
      await openAITopic(button.dataset.aiThread);
    } catch (error) {
      failAI(error);
    }
  }));


  // Pinning takes effect at once and is kept with the conversation. The page stays where
  // it is: nothing was said, so nothing is brought into view. Focus returns to the pin
  // of the same topic, wherever its row now sits.
  root.querySelectorAll('[data-ai-pin-thread]').forEach((button) => button.addEventListener('click', () => {
    try {
      const threadId = button.dataset.aiPinThread;
      const next = setThreadPinned(state.aiWorkspace, threadId, button.getAttribute('aria-pressed') !== 'true');
      state.aiWorkspace = { ...state.aiWorkspace, threads: next.threads, activeThread: next.activeThread };
      if (!aiBackendMode()) aiRepository().save(state.aiWorkspace);
      render();
      queueMicrotask(() => {
        const pin = [...root.querySelectorAll('[data-ai-pin-thread]')].find((candidate) => candidate.dataset.aiPinThread === threadId);
        pin?.focus?.({ preventScroll: true });
      });
    } catch (error) {
      failAI(error);
    }
  }));

  root.querySelectorAll('[data-ai-starter]').forEach((button) => button.addEventListener('click', () => {
    const prompt = root.querySelector('#ai-prompt');
    if (!prompt) return;
    prompt.value = button.dataset.aiQuestion ?? '';
    fitAIPrompt(prompt);
    prompt.focus();
  }));

  root.querySelector('form[data-ai-composer]')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      const rawMessage = String(new FormData(event.target).get('message') ?? '').trim();
      if (!rawMessage) throw new Error('Message text is required.');
      // While Kara is answering in this topic, what is written waits on the line.
      if (karaTurnFor()) return;
      // What was sent leaves the line, so a panel that is not redrawn does not keep it.
      const written = root.querySelector('#ai-prompt');
      if (written) {
        written.value = '';
        fitAIPrompt(written);
      }
      await sendAIMessage(rawMessage);
    } catch (error) {
      failAI(error);
    }
  });

  // The line's one button: Stop while she answers, Talk on an empty line where she can be
  // spoken with, Send otherwise. It follows what is typed.
  const askButton = root.querySelector('form[data-ai-composer] [data-kara-ask-button]');
  const chartAction = () => askButton?.dataset.action === 'stop'
    ? 'stop'
    : composerAction({ text: root.querySelector('#ai-prompt')?.value ?? '', canTalk: Boolean(askButton) && xaiVoiceAvailable() && state.aiWorkspace?.providerPending !== true });
  root.querySelector('#ai-prompt')?.addEventListener('input', (event) => {
    if (askButton?.dataset.action !== 'stop') paintComposerButton(askButton, chartAction(), { text: event.target.value });
  });
  askButton?.addEventListener('click', async () => {
    const action = chartAction();
    if (action === 'stop') return void stopKaraTurn();
    if (action === 'send') return root.querySelector('form[data-ai-composer]')?.requestSubmit();
    try {
      await startAIVoice();
    } catch (error) {
      await aiVoiceSession?.stop?.().catch?.(() => {});
      aiVoiceSession = null;
      aiVoiceMicrophoneActive = false;
      state.aiVoice = { ...state.aiVoice, phase: 'error', muted: false, error: voiceProblem(error), detail: null };
      render();
    }
  });
  root.querySelector('.ai-composer [data-kara-voice-mute]')?.addEventListener('click', () => {
    const muted = !state.aiVoice.muted;
    aiVoiceSession?.setMicrophoneEnabled?.(!muted);
    state.aiVoice = { ...state.aiVoice, muted };
    render();
  });
  root.querySelector('.ai-composer [data-kara-voice-end]')?.addEventListener('click', async () => {
    await stopAIVoice({ clear: true });
    karaRoot().querySelector('#ai-prompt')?.focus?.();
  });

  root.querySelector('#ai-prompt')?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    event.currentTarget.closest('form[data-ai-composer]')?.requestSubmit();
  });
}

// ---- The Plan's decisions (planRecord.js) ----

// The Plan's lists for the open chart as she sees them now (dashboardApp.js), and one row of them.
const PLAN_LISTS = ['problems', 'possible', 'screening', 'settled'];
function planNow() {
  return planLists(adaptPhysicianCase(state.activeCase), { ...state, visitRecord: visitRecordOf(state.activePatientId) });
}
function planRowById(rowId, boxes = planNow().boxes) {
  return PLAN_LISTS.flatMap((list) => boxes[list] ?? []).find((row) => row.id === rowId) ?? null;
}

// The visit open beside this chart, if any: what she decides on the Plan while it is open is
// tagged with it ("in the visit of Nov 20"), as its orders are that visit's.
function planVisit() {
  return visitCall && visitDock && visitEncounter?.patientId === state.activePatientId
    ? { encounter_id: visitEncounter.encounterId, at: new Date().toISOString() }
    : null;
}

// When a decision is taken, by whom and in which visit.
const planHow = () => ({ now: Date.now(), by: clinicianLabel(), visit: planVisit() });

// Her decisions are kept in the chart's record on this device, as its orders are. Kara's
// service is not told: what it is sent leaves them out (withoutPlans), so nothing it reads has
// changed. An order placed from a step is told as any order is.
function storePlanDecision(record) {
  return writeRecord(recordStorage(), record);
}

const planQuoted = (value) => String(value ?? '').replace(/["\\]/g, '\\$&');
const planRowElement = (rowId) => document.querySelector(`[data-plan-row="${planQuoted(rowId)}"]`);

// Where a row is before a decision: its list and the row after it there (or before it, for
// the last), so the focus can stay where she is if the row leaves the list.
function planPlaceOf(rowId) {
  const box = planRowElement(rowId)?.closest('[data-plan-box], .ap-assessment');
  if (!box) return null;
  const ids = [...box.querySelectorAll(box.matches('.ap-assessment') ? 'tr[data-plan-row]' : '[data-plan-row]')].map((row) => row.dataset.planRow);
  const at = ids.indexOf(rowId);
  return { box: box.dataset.planBox ?? 'assessment', next: ids[at + 1] ?? ids[at - 1] ?? null };
}

// A row that leaves its list once a decision is kept (dismissed, resolved, ruled out,
// confirmed or restored) arrives closed in its new one.
function closeIfMoved(rowId, before) {
  if (!before || !state.planOpen.includes(rowId)) return;
  const { boxes } = planNow();
  const rows = before.box === 'assessment' ? [...boxes.problems, ...boxes.possible] : boxes[before.box] ?? [];
  if (!rows.some((row) => row.id === rowId)) state.planOpen = state.planOpen.filter((id) => id !== rowId);
}

// After a decision is drawn: a row that stays in its list keeps the focus on its disclosure;
// for a row that left its list, the focus stays where she was, on the row that took its place
// (or on the row in its new place when its old list has no other).
function settlePlanFocus(rowId, before) {
  const row = planRowElement(rowId);
  const box = row?.closest('[data-plan-box], .ap-assessment');
  const moved = Boolean(before && (!box || (box.dataset.planBox ?? 'assessment') !== before.box));
  const next = moved && before.next ? planRowElement(before.next) : null;
  const target = (next ?? row)?.querySelector('[data-plan-open]') ?? document.querySelector('[data-plan-add]');
  target?.focus?.({ preventScroll: Boolean(next) });
}

// A decision taken at once (Accept, Declined by the patient, Resolve, Restore, Confirm, Rule
// out), kept in the chart's record so a reload keeps it. One that cannot be kept says why in
// the row.
function decidePlan(rowId, action) {
  const before = planPlaceOf(rowId);
  try {
    storePlanDecision(decidePlanRow(visitRecordOf(state.activePatientId), planRowById(rowId), action, { ...planHow(), problemReview: action === 'accept' }));
    state.planForm = null;
    closeIfMoved(rowId, before);
  } catch (error) {
    state.planForm = { kind: 'error', rowId, problem: error.message };
  }
  render();
  settlePlanFocus(rowId, state.planForm ? null : before);
}

// Move up or down: one place in its list; the focus stays on the button she pressed, or on
// the other one at the end of the list.
function movePlan(rowId, direction) {
  const { boxes } = planNow();
  const list = [boxes.problems, boxes.possible].find((rows) => rows.some((row) => row.id === rowId));
  if (!list) return;
  try {
    storePlanDecision(movePlanRow(visitRecordOf(state.activePatientId), list, rowId, direction, planHow()));
    state.planForm = null;
  } catch (error) {
    state.planForm = { kind: 'error', rowId, problem: error.message };
  }
  render();
  const button = (kind) => document.querySelector(`[data-plan-action="${kind}"][data-plan-row-id="${planQuoted(rowId)}"]`);
  (button(direction) ?? button(direction === 'up' ? 'down' : 'up'))?.focus?.();
}

// Change, Dismiss, Defer and Add problem open their form in place, as History's Add does. A
// change starts from the row as it is: its diagnosis and its goal (or test).
function openPlanForm(kind, rowId, symptom = null) {
  const row = rowId ? planRowById(rowId) : null;
  if (rowId && !row) return;
  const field = row?.kind === 'possible' ? 'test' : 'goal';
  const listed = row?.diagnosis ? DIAGNOSES.find((item) => item.code === row.diagnosis) : null;
  const draft = kind === 'change' ? { diagnosis: row.diagnosis ? { code: row.diagnosis, label: listed?.label ?? row.name } : null, [field]: row[field] ?? '' } : {};
  if (symptom) draft.search = { diagnosis: { text: symptom.label, open: true, active: -1 } };
  state.planForm = { kind, rowId, field: kind === 'add' ? 'goal' : field, draft, problem: '', symptomId: symptom?.id };
  render();
  focusField(document.querySelector('[data-plan-form]'), kind === 'dismiss' || kind === 'defer' ? 'reason' : 'diagnosis_search');
}

// Cancel: the form closes and the focus goes back to the button that opened it.
function closePlanForm() {
  const form = state.planForm;
  state.planForm = null;
  render();
  const opener = form?.symptomId ? document.querySelector(symptomReviewControl(form.symptomId)) : form?.kind === 'add'
    ? document.querySelector('[data-plan-add]')
    : planRowElement(form?.rowId)?.querySelector('[data-plan-review]')
      ?? document.querySelector(`[data-plan-action="${planQuoted(form?.kind)}"][data-plan-row-id="${planQuoted(form?.rowId)}"]`);
  opener?.focus?.({ preventScroll: true });
}

// What a form on the Plan holds now: the diagnosis searched, the goal or test, the reason.
function readPlanForm(form, draft = {}) {
  const next = { ...draft };
  if (form.querySelector('[data-search="diagnosis"]')) {
    next.search = readSearch(form, draft);
    next.diagnosis = readDiagnosis(form, draft);
  }
  for (const name of ['goal', 'test', 'reason']) {
    const input = form.querySelector(`[name="${name}"]`);
    if (input) next[name] = input.value;
  }
  return next;
}

// Save, Dismiss, Defer or Add: kept in the chart's record. A change keeps the diagnosis she
// leaves as it is; a problem she adds goes to the foot of the problems.
function submitPlanForm(formElement) {
  const form = state.planForm;
  if (!form) return;
  const draft = readPlanForm(formElement, form.draft);
  const before = form.rowId ? planPlaceOf(form.rowId) : null;
  let added = null;
  try {
    const record = visitRecordOf(state.activePatientId);
    const how = planHow();
    if (form.kind === 'add') {
      const next = addPlanProblem(record, { diagnosis: draft.diagnosis, goal: draft.goal }, how, planNow().boxes.problems.length + 1);
      added = next.plan_rows.at(-1)?.row_id ?? null;
      const symptom = form.symptomId ? apSymptom(apNow().page, form.symptomId) : null;
      storePlanDecision(symptom ? reviewPlanSymptom(next, symptom, 'link', { problemId: added }, how) : next);
    } else {
      const details = form.kind === 'change' ? { diagnosis: draft.diagnosis ?? undefined, [form.field]: draft[form.field] ?? '' } : { reason: draft.reason ?? '' };
      storePlanDecision(decidePlanRow(record, planRowById(form.rowId), form.kind, { ...how, problemReview: form.kind === 'change' }, details));
      closeIfMoved(form.rowId, before);
    }
    state.planForm = null;
  } catch (error) {
    state.planForm = { ...form, draft, problem: error.message };
    render();
    focusField(document.querySelector('[data-plan-form]'), form.kind === 'dismiss' || form.kind === 'defer' ? 'reason' : !draft.diagnosis ? 'diagnosis_search' : form.field);
    return;
  }
  render();
  if (added) planRowElement(added)?.querySelector('[data-plan-open]')?.focus?.();
  else settlePlanFocus(form.rowId, before);
}

// A step's button on the Plan: the order the step starts, filled in from the step, opens for
// her to review and sign, as a genetics card's step does (the click places nothing): in the
// visit's Orders when this patient's visit is under way, in the chart's Orders otherwise.
// Signing it accepts the row if it is still proposed; in the chart's Orders, Cancel or signing
// brings her back to the Plan.
// `back`: where Sign and Cancel return to when it is not the Plan, as from a visit's wrap-up
// ({ kind: 'wrap', encounterId }, stage K1).
function conflictingRedYeastRice() {
  if (!state.activeCase) return null;
  return activeSupplementNames(adaptPhysicianCase(state.activeCase), visitRecordOf(state.activePatientId)).find((name) => /red yeast rice/i.test(name)) ?? null;
}
function activeProblemGoals() {
  if (!state.activeCase) return [];
  const { page } = apNow();
  return (page?.assessment?.groups ?? []).flatMap((g) => g.problems).map((p) => p.goal?.text).filter(Boolean);
}

function openPlanStep(key, { questionId = null, optionId = null, back = null } = {}) {
  if (!back && state.activeTab === 'encounters' && state.wrapDrawer?.kind === 'plan') back = { kind: 'wrap', encounterId: state.recordSelection?.encounters ?? null };
  const model = adaptPhysicianCase(state.activeCase);
  const viewState = { ...state, visitRecord: visitRecordOf(state.activePatientId) };
  const order = questionId ? planQuestionOrder(model, viewState, questionId, new Date(), optionId) : planStepOrder(model, viewState, key);
  if (!order) return;
  keepPlanPlace();
  const { boxes } = planLists(model, viewState);
  const row = PLAN_LISTS.flatMap((list) => boxes[list] ?? []).find((item) => (item.steps ?? []).some((step) => step.key === key)) ?? null;
  const pharmacy = state.workspacePreview?.pharmacies?.[state.activePatientId] ?? null;
  const ryr = order.kind === 'Prescription' ? conflictingRedYeastRice() : null;
  const draft = order.kind === 'Prescription'
    ? { ...order.draft, pharmacy, ...(ryr ? { stop_supplement_hint: ryr, stop_supplement: true } : {}) }
    : { ...order.draft };
  if (order.kind === 'Records request') {
    const { page } = apNow();
    const linkedQ = (page?.questions ?? []).find((q) => q.id === questionId || q.best?.stepKey === key);
    if (linkedQ?.note?.words && !String(draft.message ?? '').includes(linkedQ.note.words)) {
      draft.message = [draft.message, `Patient note: ${linkedQ.note.words}`].filter(Boolean).join(' ');
    }
  }
  if (!back && state.activeTab === 'plan') {
    const inlineRowKey = questionId ? `question:${questionId}` : String(key ?? '').startsWith('screen:') ? row?.id ?? key : `action:${key}`;
    state.chartOrder = { kind: order.kind, problem: '', draft, plan: { rowId: row?.id ?? null, step: key, question: questionId, optionId, inlineRowKey } };
    state.orderChange = null;
    state.apForm = null;
    render();
    restorePlanPlace();
    document.querySelector('.rec-new-order :is([data-search-input], select, input:not([type="hidden"]))')?.focus?.({ preventScroll: true });
    return;
  }
  if (visitCall && visitDock && visitEncounter?.patientId === state.activePatientId) {
    planStepRow = row ? { patientId: state.activePatientId, row } : null;
    openVisitStepOrder(order);
    return;
  }
  state.chartOrder = { kind: order.kind, problem: '', draft, plan: { rowId: row?.id ?? null, step: key, question: questionId, optionId, ...(back ? { back } : {}) } };
  state.orderChange = null;
  if (back?.kind === 'wrap') return openWrapDrawer({ kind: 'order' });
  state.activeTab = 'orders';
  render();
  document.querySelector('.rec-new-order :is([data-search-input], select, input:not([type="hidden"]))')?.focus?.();
}

// Back on the Plan from an order a step opened, the row open and the focus on its step (or on
// the row, once the step's order is placed).
function backToPlan(plan) {
  state.activeTab = 'plan';
  state.apReturn = null;
  render();
  restorePlanPlace();
  const option = plan.optionId ? `[data-ap-question-option="${planQuoted(plan.optionId)}"]` : '';
  const step = plan.question
    ? document.querySelector(`[data-ap-question-order="${planQuoted(plan.question)}"]${option}`) ?? planRowElement(`question:${plan.question}`)?.querySelector('[data-plan-open]')
    : document.querySelector(`[data-plan-step="${planQuoted(plan.step)}"]`) ?? planRowElement(`action:${plan.step}`)?.querySelector('[data-plan-open]');
  (step ?? planRowElement(plan.rowId)?.querySelector('[data-plan-open]'))?.focus?.({ preventScroll: true });
  (step ?? planRowElement(plan.rowId))?.scrollIntoView?.({ block: 'nearest' });
}

// ---- A visit's wrap-up, and what the chart leaves to finish it (stage K1) ----

// An order a step opened goes back where it was opened from: the Plan, or a visit's wrap-up.
function backFromStepOrder(plan) {
  if (plan?.back?.kind === 'wrap') backToWrap(plan.back);
  else backToPlan(plan);
}

// Back on the visit's wrap-up, the focus on its first action: what is left, in its order.
function backToWrap(back) {
  // An order she signed from the checklist after approving the Assessment & Plan is hers: it
  // carries out a step of the Plan, which the Plan reads as a change, so her approval is kept
  // with the order in it rather than sending her back to step 1.
  if (state.wrapDrawer?.kind === 'order' && state.wrapDrawer.planApproved) keepPlanApproval();
  state.wrapDrawer = null;
  state.activeTab = 'encounters';
  state.recordSelection = { ...state.recordSelection, encounters: back.encounterId };
  state.encounterPane = 'wrap';
  state.noteKind = 'all';
  state.wrapForm = null;
  render();
  focusChecklist();
}

// A wrap-up row's action opens in a drawer over the encounter (recordViews.js, wrapDrawerHTML):
// the Assessment & Plan at its band, an order's form, the visit's note, its summary, or a booked
// order. The encounter stays where it is underneath; closing the drawer returns to its row.
let wrapDrawerReturn = null;
const WRAP_RETURN_ATTRS = ['data-wrap-band', 'data-wrap-follow-up', 'data-wrap-step', 'data-wrap-note', 'data-note-write', 'data-wrap-summary', 'data-wrap-order'];
function openWrapDrawer(drawer) {
  // What opened it, found anew when it closes (the page is drawn again in between).
  const opener = document.activeElement;
  const attr = WRAP_RETURN_ATTRS.find((name) => opener?.hasAttribute?.(name));
  const where = opener?.closest?.('.visit-companion') ? '.visit-companion' : opener?.closest?.('.visit-wrap') ? '.visit-wrap' : null;
  if (attr && where) wrapDrawerReturn = `${where} [${attr}="${planQuoted(opener.getAttribute(attr))}"]`;
  // A step finished in the drawer closes it and moves on (settleWrapUp); one opened to look at a
  // step already done stays open until she closes it.
  const step = WRAP_DRAWER_STEPS[drawer.kind];
  const stepDone = (key) => document.querySelector(`[data-checklist-step="${key}"]`)?.dataset.state === 'done';
  drawer = { ...drawer, done: step ? stepDone(step) : true, ...(drawer.kind === 'order' ? { planApproved: stepDone('plan') } : {}) };
  state.activeTab = 'encounters';
  // It slides in this once; redraws while it stays open draw it in place (recordViews.js). A
  // redraw during the slide picks the slide up where it was (renderPage), so it plays once.
  state.wrapDrawer = { ...drawer, entering: true, openedAt: performance.now() };
  drawer = state.wrapDrawer;
  if (drawer.kind === 'plan') {
    state.apReturn = null;
    state.apTarget = null;
    if (drawer.band === 'assessment') state.apAssessmentOpen = true;
    if (drawer.band === 'plan') state.apPlanView = 'practice';
  }
  render();
  setTimeout(() => {
    drawer.entering = false;
    if (state.wrapDrawer === drawer) document.querySelector('.wrap-drawer')?.classList.remove('is-entering');
  }, WRAP_DRAWER_SLIDE_MS);
  queueMicrotask(() => {
    const body = document.querySelector('.wrap-drawer-body');
    if (!body) return;
    const band = drawer.kind === 'plan' ? body.querySelector(`[data-ap-band="${planQuoted(drawer.band)}"]`) : null;
    if (band) band.scrollIntoView?.({ block: 'start' });
    const first = drawer.kind === 'order'
      ? body.querySelector('.rec-new-order :is([data-search-input], select, input:not([type="hidden"]))')
      : drawer.kind === 'note' ? body.querySelector('.vr-note :is([data-note-text], textarea)')
        : drawer.kind === 'summary' ? body.querySelector('[data-summary-part]') : null;
    (first ?? document.querySelector('.wrap-drawer-close'))?.focus?.({ preventScroll: true });
  });
}
function closeWrapDrawer({ next = false } = {}) {
  if (!state.wrapDrawer) return;
  // An order begun from the drawer is set aside with it.
  if (state.wrapDrawer.kind === 'order') state.chartOrder = null;
  state.wrapDrawer = null;
  render();
  // Back on what opened it; a step finished there, on the step now open.
  const back = !next && wrapDrawerReturn ? document.querySelector(wrapDrawerReturn) : null;
  wrapDrawerReturn = null;
  if (back) back.focus?.({ preventScroll: true });
  else focusChecklist();
}
// The checklist's step for each drawer: finishing it there finishes the step.
const WRAP_DRAWER_STEPS = { plan: 'plan', note: 'note', summary: 'summary' };
// The focus on the checklist's open step, at its action; with every step done, on the first.
function focusChecklist() {
  const list = document.querySelector('.wrap-checklist');
  if (!list) return;
  const current = list.querySelector('[data-state="open"]');
  const target = current?.querySelector('.amd-button[data-variant="primary"]') ?? current?.querySelector('button') ?? list.querySelector('button');
  current?.scrollIntoView?.({ block: 'nearest' });
  target?.focus?.({ preventScroll: true });
}
// After each redraw of an ended visit: a step finished in its drawer closes the drawer, the
// checklist moving to the next step; and the summary asked for by name (a tie, a row of the
// workspace) opens in the drawer, the visit having no section of its own for it now.
function settleWrapUp() {
  if (state.activeTab !== 'encounters') return;
  if (state.encounterPane === 'summary' && !state.wrapDrawer) {
    state.encounterPane = null;
    const encounterId = state.recordSelection?.encounters;
    const button = document.querySelector(`[data-wrap-summary="${planQuoted(encounterId ?? '')}"]`);
    if (encounterId && document.querySelector('.wrap-checklist')) queueMicrotask(() => openSummaryDrawer(encounterId, button?.dataset.startSummary));
    return;
  }
  const drawer = state.wrapDrawer;
  const step = drawer && !drawer.done ? WRAP_DRAWER_STEPS[drawer.kind] : null;
  // The Assessment & Plan is a suggestion, not a row: it is done once its Review has gone.
  const finished = step === 'plan' ? !document.querySelector('.wrap-suggest [data-wrap-band]') : document.querySelector(`[data-checklist-step="${step}"]`)?.dataset.state === 'done';
  if (!step || !finished) return;
  queueMicrotask(() => {
    if (state.wrapDrawer === drawer) closeWrapDrawer({ next: true });
  });
}
function keepPlanApproval() {
  try {
    const { record, page } = apNow();
    const bands = ['assessment', 'plan'].filter((band) => page?.[band]?.confirmation?.pending);
    if (bands.length && !page.waiting) storePlanDecision(bands.reduce((kept, band) => confirmPlanBand(kept, band, page, planHow()), record));
  } catch {}
}
// The note's field (recordViews.js, noteLinesHTML): a row to a line. Its text is read a row to a
// line; words typed straight into the field, outside a row, are gathered into one with the caret
// kept where it was; and each row that is only a part's name is marked, so it reads in the
// heavier weight as she types.
function noteFieldText(field) {
  const lines = [];
  let loose = null;
  for (const node of field.childNodes ?? []) {
    if (node.nodeType === 3) { loose = (loose ?? '') + node.textContent; continue; }
    if (node.nodeName === 'BR') { lines.push(loose ?? ''); loose = null; continue; }
    if (loose !== null) { lines.push(loose); loose = null; }
    lines.push(String(node.textContent ?? '').replace(/\n$/, ''));
  }
  if (loose !== null) lines.push(loose);
  return lines.join('\n');
}
function markNoteLines(field) {
  const selection = document.getSelection?.();
  for (const node of [...(field.childNodes ?? [])]) {
    if (node.nodeType !== 3) continue;
    const caret = selection?.anchorNode === node ? selection.anchorOffset : null;
    const row = document.createElement('div');
    row.className = 'note-line';
    node.replaceWith(row);
    row.append(node);
    if (caret !== null) selection.collapse(node, caret);
  }
  for (const row of field.children ?? []) {
    if (!row.classList.contains('note-line')) row.classList.add('note-line');
    row.classList.toggle('is-part', isNotePartLine(row.textContent ?? ''));
  }
}
// How long the drawer's slide lasts, at most (styles.css, wrap-drawer-in at --dur-base).
const WRAP_DRAWER_SLIDE_MS = 500;
const wrapDrawerKey = (drawer) => [drawer.kind, drawer.id ?? '', drawer.band ?? ''].join('|');
function openSummaryDrawer(encounterId, startSummary = '') {
  try {
    if (startSummary) keepVisitRecord(startNote(visitRecordOf(state.activePatientId), startSummary).record);
    const rec = visitRecordOf(state.activePatientId);
    const note = rec?.notes?.find((candidate) => candidate.encounter_id === encounterId);
    if (note && !note.summary?.released_at) keepVisitRecord(prefillVisitSummary(rec, note.note_id, { goals: activeProblemGoals() }, Date.now()));
  } catch (error) {
    state.visitRecordProblem = error.message;
  }
  openWrapDrawer({ kind: 'summary', id: encounterId });
}

// "Assessment & Plan to confirm" opens the page at that band, opened beside Kara or a visit,
// the focus on its Confirm; "page" opens it at its top.
function openPlanBand(band) {
  if (state.activeTab === 'encounters') return openWrapDrawer({ kind: 'plan', band });
  state.activeTab = 'plan';
  state.apReturn = null;
  state.apTarget = null;
  state.chartOrder = null;
  state.orderChange = null;
  if (band === 'assessment') state.apAssessmentOpen = true;
  if (band === 'plan') state.apPlanView = 'practice';
  render();
  // After the page is fitted to its width (fitAssessmentPlan, which may draw it again).
  queueMicrotask(() => {
    if (band === 'assessment' && state.apNarrow && !state.apAssessmentOpen) {
      state.apAssessmentOpen = true;
      render();
    }
    const section = document.querySelector(`[data-ap-band="${planQuoted(band)}"]`);
    if (!section) {
      document.querySelector('.main-pane')?.scrollTo?.({ top: 0 });
      window.scrollTo?.(0, 0);
      return;
    }
    section.scrollIntoView?.({ block: 'start' });
    section.setAttribute('tabindex', '-1');
    section.focus?.({ preventScroll: true });
  });
}

// "No follow-up booked": Book follow-up opens the follow-up visit's form in the chart's Orders;
// Sign or Cancel comes back to the wrap-up.
function openFollowUpForm(encounterId) {
  state.chartOrder = { kind: 'Follow-up visit', problem: '', draft: { ...orderDraft('Follow-up visit'), when: '6w' }, plan: { rowId: null, step: null, question: null, back: { kind: 'wrap', encounterId } } };
  state.orderChange = null;
  state.wrapForm = null;
  openWrapDrawer({ kind: 'order' });
}

// ---- Assessment & Plan (stage J2): her decisions on the bands, the actions, the questions and
// Kara's drafts, kept in the chart's record (planRecord.js); and the links out and back ----

// The page as she reads it now, from the chart's record with Kara's drafts in it.
function apNow() {
  const model = adaptPhysicianCase(state.activeCase);
  return assessmentPlanOf(model, { ...state, visitRecord: visitRecordOf(state.activePatientId) });
}

// Where she is on the page: kept before a decision redraws it or a link leaves it, and given
// back after.
let planPlace = null;
// The chart scrolls as a page at most sizes and inside its pane at others: both are kept.
function keepPlanPlace() {
  planPlace = { top: document.querySelector('.main-pane')?.scrollTop ?? 0, page: window.scrollY ?? 0 };
  return planPlace;
}
function restorePlanPlace(place = planPlace) {
  if (!place) return;
  const pane = document.querySelector('.main-pane');
  if (pane) pane.scrollTop = place.top;
  window.scrollTo?.(0, place.page ?? 0);
}

// A decision kept, the page drawn again where she was, the focus on `focus` (a selector) or on
// the row's disclosure; one that cannot be kept says why in its form.
function apDecide(make, { focus = null, form = null, close = null } = {}) {
  const place = keepPlanPlace();
  try {
    storePlanDecision(make(apNow()));
    state.apForm = null;
    // A row whose choice was saved closes again; the focus returns to its disclosure.
    if (close) state.planOpen = state.planOpen.filter((id) => id !== close);
  } catch (error) {
    if (form) state.apForm = { ...form, problem: error.message };
    else state.apForm = { kind: 'error', problem: error.message };
  }
  render();
  restorePlanPlace(place);
  if (focus) document.querySelector(focus)?.focus?.({ preventScroll: true });
}

// The band's Confirm: hers, dated; Kara's drafts are never covered by it.
function confirmApBand(band) {
  apDecide(({ record, page }) => confirmPlanBand(record, band, page, planHow()));
  // The focus stays on the band, now confirmed, whose head says so.
  const section = document.querySelector(`[data-ap-band="${band}"]`);
  section?.setAttribute?.('tabindex', '-1');
  section?.focus?.({ preventScroll: true });
}

const apAction = (page, key) => page.plan?.actions?.find((action) => action.key === key) ?? null;
const apQuestion = (page, id) => [...(page.questions ?? []), ...(page.answered ?? [])].find((question) => question.id === id) ?? null;
const apSymptom = (page, id, removed = false) => page.assessment?.symptoms?.[removed ? 'removed' : 'items']?.find((item) => item.id === id);
const symptomReviewControl = (id) => `[data-ap-symptom-review="${planQuoted(id)}"]`;

function closeSymptomReview(id) {
  const place = keepPlanPlace();
  state.apForm = null;
  render();
  restorePlanPlace(place);
  document.querySelector(symptomReviewControl(id))?.focus?.({ preventScroll: true });
}

function openSymptomReview(id, action) {
  const symptom = apSymptom(apNow().page, id);
  if (!symptom) return;
  if (action === 'accept') {
    saveSymptomReview({ kind: 'symptom', id, action: 'accept', draft: {} });
    return;
  }
  if (action === 'add') {
    state.apForm = null;
    openPlanForm('add', null, symptom);
    return;
  }
  const place = keepPlanPlace();
  state.apForm = { kind: 'symptom', id, action, draft: {}, problem: '' };
  render();
  restorePlanPlace(place);
  document.querySelector('[data-ap-symptom-form] :is(input, select, [data-ap-symptom-cancel])')?.focus?.();
}

function saveSymptomReview(form) {
  const { id, action, draft } = form;
  const place = keepPlanPlace();
  try {
    const { page } = apNow();
    const symptom = apSymptom(page, id, action === 'restore');
    if (action === 'link' && draft.problemId && !page.assessment.groups.some((group) => group.problems.some((problem) => problem.rowId === draft.problemId))) {
      throw new Error('Choose a problem on the assessment.');
    }
    storePlanDecision(reviewPlanSymptom(visitRecordOf(state.activePatientId), symptom, action, draft, planHow()));
    state.apForm = null;
  } catch (error) {
    state.apForm = { ...form, showRemoved: action === 'restore', problem: error.message };
  }
  render();
  restorePlanPlace(place);
  const focus = state.apForm ? '[data-ap-band="symptoms"] [role="alert"]' : action === 'remove' ? '.ap-symptom-archive summary' : symptomReviewControl(id);
  const target = document.querySelector(focus) ?? document.querySelector('[data-ap-band="symptoms"]');
  if (target?.matches('section,[role="alert"]')) target.tabIndex = -1;
  target?.focus?.({ preventScroll: true });
}

// Opens the row of an action or a question with its form; Cancel closes the form.
function openApForm(kind, id, rowKey, mode = null) {
  state.apForm = { kind, id, rowKey, mode, draft: {}, problem: '' };
  if (rowKey && !state.planOpen.includes(rowKey)) state.planOpen = [...state.planOpen, rowKey];
  const place = keepPlanPlace();
  render();
  restorePlanPlace(place);
  const field = mode === 'remove' ? '[data-ap-practice-form] select[name="reason"]' : kind === 'answer' ? '[data-ap-answer-form] input[name="words"]' : kind === 'note' ? '[data-ap-note-form] input[name="words"]' : '[data-ap-practice-form] input[name="state"]:checked, [data-ap-question-form] input[name="way"]:checked, [data-ap-draft-form] textarea';
  document.querySelector(field)?.focus?.({ preventScroll: true });
}
// The disclosure of an action's or a question's row.
const apRowOpener = (rowKey) => `[data-plan-row="${planQuoted(rowKey)}"] [data-plan-open]`;

// Cancel: an action's or a question's form closes with its row (the choice it shows is the one
// kept); the answer's form gives way to the question's; a draft's edit closes on the draft.
function closeApForm(button = null) {
  const form = state.apForm;
  state.apForm = null;
  const practiceKey = button?.closest?.('[data-ap-practice-form]')?.dataset.apPracticeForm ?? (form?.kind === 'practice' ? form.id : null);
  const questionId = button?.closest?.('[data-ap-question-form]')?.dataset.apQuestionForm ?? button?.closest?.('[data-ap-note-form]')?.dataset.apNoteForm ?? (['question', 'note'].includes(form?.kind) ? form.id : null);
  const rowKey = practiceKey ? `action:${practiceKey}` : questionId ? form?.rowKey ?? `question:${questionId}` : null;
  if (rowKey) state.planOpen = state.planOpen.filter((id) => id !== rowKey);
  const place = keepPlanPlace();
  render();
  restorePlanPlace(place);
  const opener = rowKey ? apRowOpener(rowKey) : form?.kind === 'answer' ? `[data-ap-answer="${planQuoted(form.id)}"]` : form?.kind === 'draft' ? `[data-ap-draft-edit="${planQuoted(form.id)}"]` : null;
  if (opener) document.querySelector(opener)?.focus?.({ preventScroll: true });
}

function submitPracticeForm(formElement) {
  const key = formElement.dataset.apPracticeForm;
  const data = new FormData(formElement);
  const value = (name) => String(data.get(name) ?? '').trim();
  const draft = { state: value('state'), alternative: value('alternative'), substitute: value('substitute'), waitsOn: value('waitsOn'), reason: value('reason'), words: value('words') };
  const form = { ...state.apForm, kind: 'practice', id: key, draft };
  const focus = draft.state === 'not_doing' ? '[data-ap-plan-disclosure="plan-list:practice:not_doing"] summary' : apRowOpener(`action:${key}`);
  apDecide(({ record, page }) => decidePlanAction(record, apAction(page, key), { state: draft.state, reason: draft.reason, words: draft.words, waitsOn: draft.waitsOn, substitute: { alternative: draft.alternative || null, words: draft.substitute } }, planHow()), { focus, form, close: `action:${key}` });
}

function submitQuestionForm(formElement) {
  const id = formElement.dataset.apQuestionForm;
  const data = new FormData(formElement);
  const value = (name) => String(data.get(name) ?? '').trim();
  const picked = value('way');
  const [way, alternative] = picked.startsWith('alternative:') ? ['alternative', picked.slice('alternative:'.length)] : [picked, ''];
  const draft = { way, alternative, words: value('words'), reason: value('reason'), reasonWords: value('reasonWords') };
  const rowKey = state.apForm?.kind === 'question' && state.apForm.id === id ? state.apForm.rowKey ?? `question:${id}` : `question:${id}`;
  const form = { kind: 'question', id, rowKey, draft };
  // The record keeps one line of her words: what is done instead for "In your words", else the
  // reason's words for Other.
  const words = way === 'other' ? draft.words : draft.reasonWords;
  apDecide(({ record, page }) => {
    const how = planHow();
    const chosen = choosePlanQuestion(record, apQuestion(page, id), { way, alternative, words, reason: draft.reason }, how);
    const action = rowKey.startsWith('action:') ? apAction(page, rowKey.slice(7)) : null;
    return action?.practice.choice === 'not_doing' ? decidePlanAction(chosen, action, { state: 'now' }, how) : chosen;
  }, { focus: apRowOpener(rowKey), form, close: rowKey });
}

function submitAnswerForm(formElement) {
  const id = formElement.dataset.apAnswerForm;
  const words = String(new FormData(formElement).get('words') ?? '').trim();
  const rowKey = state.apForm?.rowKey ?? `question:${id}`;
  apDecide(({ record, page }) => answerPlanQuestion(record, apQuestion(page, id), words, planHow()), { form: { kind: 'answer', id, rowKey, draft: { words } }, close: rowKey });
  if (state.apForm) {
    document.querySelector('[data-ap-answer-form] input')?.focus?.({ preventScroll: true });
    return;
  }
  const band = rowKey.startsWith('question:') ? 'questions' : 'plan';
  const focus = document.querySelector(apRowOpener(rowKey)) ?? document.querySelector(`[data-ap-band="${band}"] .panel-head h3`);
  if (focus?.tagName === 'H3') focus.tabIndex = -1;
  focus?.focus?.({ preventScroll: true });
}

function submitQuestionNoteForm(formElement) {
  const id = formElement.dataset.apNoteForm;
  const words = String(new FormData(formElement).get('words') ?? '').trim();
  const rowKey = state.apForm?.rowKey ?? `question:${id}`;
  apDecide(({ record, page }) => notePlanQuestion(record, apQuestion(page, id), words, planHow()), { form: { kind: 'note', id, rowKey, draft: { words } }, close: rowKey });
  if (state.apForm) {
    document.querySelector('[data-ap-note-form] input')?.focus?.({ preventScroll: true });
  }
}

// Kara's drafts: Accept makes one hers as written; Edit opens her words and Save makes them
// hers; Dismiss takes it off the page and keeps its history.
function decideDraft(id, action, details = {}) {
  const form = action === 'edit' ? { kind: 'draft', id, draft: { words: details.text } } : null;
  apDecide(({ record }) => decidePlanItem(record, id, action, planHow(), details), { focus: action === 'dismiss' ? null : `[data-ap-draft="${planQuoted(id)}"]`, form });
}

// The links out: a finding to its result in Patient Data, an estimate to its model in Risk
// Modeling, an order's status to the order in Orders. Each page then offers the way back.
// A finding opens the view it is read in with its row marked and in view (Jason, Nov 21): a lab
// in Labs, its panel open; a reading in Wearables & Vitals; a variant in Genetics; what the
// patient reported at joining in History.
const FINDING_VIEWS = [[/^(genetic|gene):/, 'genetics'], [/^lab:|^[a-z0-9_]+$/, 'labs'], [/^intake:/, 'history'], [/^symptom:/, 'symptomatology'], [/^screening:/, 'screening'], [/^(home-bp|vital:|wearable:|judged:|record:|reading:)/, 'wearables']];
// A reading the rules name by how they read it, and the row Wearables & Vitals shows it on.
const FINDING_ROWS = Object.freeze({ home_bp_30d: 'blood_pressure', home_systolic_bp: 'systolic_bp' });
function findingPlace(key) {
  const view = FINDING_VIEWS.find(([pattern]) => pattern.test(key))?.[1] ?? 'labs';
  const row = String(key ?? '').replace(/^[a-z]+:/, '').toLowerCase().replace(/-/g, '_');
  return { view, row: FINDING_ROWS[row] ?? row };
}
function leaveFor(tab, apply, button) {
  keepPlanPlace();
  const link = [...(button?.attributes ?? [])].find((attribute) => /^data-ap-(finding|model|order|flag|symptom)$/.test(attribute.name));
  state.apReturn = { place: planPlace, focus: link ? `${link.name}="${planQuoted(link.value)}"` : null };
  state.apForm = null;
  apply();
  state.activeTab = tab;
  render();
  // The row she came for is brought into view; otherwise the page opens at its top. The way
  // back stays at the top of the page as it scrolls (styles.css, .ap-return).
  const target = document.querySelector('.is-target');
  if (target) target.scrollIntoView?.({ block: 'center' });
  else {
    document.querySelector('.main-pane')?.scrollTo?.({ top: 0 });
    window.scrollTo?.(0, 0);
  }
  document.querySelector('[data-ap-back]')?.focus?.({ preventScroll: true });
}
function backFromLink() {
  const back = state.apReturn;
  state.apReturn = null;
  state.apTarget = null;
  state.activeTab = 'plan';
  render();
  if (back?.focus?.startsWith('data-ap-symptom=')) {
    const report = document.querySelector(`[${back.focus}]`);
    const archive = report?.closest('details');
    if (archive) archive.open = true;
  }
  restorePlanPlace(back?.place ?? null);
  if (back?.focus) document.querySelector(`[${back.focus}]`)?.focus?.({ preventScroll: true });
}

// From Flagged results, back to the problem a result is evidence of (or the group whose link it
// shows), opened, with the focus on it.
function toPlanRow(rowId, groupId) {
  state.apReturn = null;
  state.apTarget = null;
  state.activeTab = 'plan';
  if (rowId && !state.planOpen.includes(rowId)) state.planOpen = [...state.planOpen, rowId];
  if (rowId?.startsWith('action:')) state.apPlanView = 'practice';
  if (state.apNarrow && !rowId?.startsWith('action:')) state.apAssessmentOpen = true;
  render();
  const row = rowId ? planRowElement(rowId) : document.querySelector(`[data-ap-group="${planQuoted(groupId)}"] [data-plan-row]`);
  row?.scrollIntoView?.({ block: 'center' });
  row?.querySelector('[data-plan-open]')?.focus?.({ preventScroll: true });
}

function attachAssessmentPlanListeners() {
  const on = (selector, handler) => document.querySelectorAll(selector).forEach((element) => element.addEventListener('click', (event) => handler(element, event)));
  on('[data-ap-plan-view]', (button) => {
    const view = button.dataset.apPlanView;
    if (state.apPlanView === view) return;
    const place = keepPlanPlace();
    state.apPlanView = view;
    render();
    restorePlanPlace(place);
    document.querySelector(`[data-ap-plan-view="${planQuoted(view)}"]`)?.focus?.({ preventScroll: true });
  });
  for (const disclosure of document.querySelectorAll('[data-ap-plan-disclosure]')) {
    disclosure.addEventListener('toggle', () => {
      if (!disclosure.isConnected) return;
      const id = disclosure.dataset.apPlanDisclosure;
      const open = new Set(state.planOpen);
      if (disclosure.open) open.add(id);
      else open.delete(id);
      state.planOpen = [...open];
    });
  }
  for (const form of document.querySelectorAll('[data-ap-band="plan"] :is([data-ap-practice-form], [data-ap-answer-form], [data-ap-question-form])')) {
    form.addEventListener('input', () => {
      const { apPracticeForm, apAnswerForm, apQuestionForm } = form.dataset;
      const kind = apPracticeForm ? 'practice' : apQuestionForm ? 'question' : 'answer';
      const id = apPracticeForm ?? apQuestionForm ?? apAnswerForm;
      const rowKey = apPracticeForm ? `action:${id}` : state.apForm?.rowKey;
      const mode = state.apForm?.id === id ? state.apForm.mode : null;
      const draft = Object.fromEntries(new FormData(form));
      if (draft.way?.startsWith('alternative:')) [draft.way, draft.alternative] = draft.way.split(':', 2);
      state.apForm = { kind, id, rowKey, mode, draft };
    });
  }
  on('[data-ap-confirm]', (button) => {
    if (button.dataset.apConfirm === 'plan') confirmApBand('plan');
  });
  on('[data-ap-practical-action]', (button) => {
    const { apPracticalAction: verb, apPracticalKey: key } = button.dataset;
    if (verb === 'approve') {
      apDecide(({ record, page }) => approvePlanAction(record, apAction(page, key), planHow()), { focus: `[data-ap-action-review="${planQuoted(key)}"]` });
      return;
    }
    const action = apAction(apNow().page, key);
    if (!action) return;
    if (verb === 'edit' && action.questionId) openApForm('question', action.questionId, `action:${key}`);
    else openApForm('practice', key, `action:${key}`, verb === 'remove' ? 'remove' : null);
  });
  on('[data-ap-answer]', (button) => openApForm('answer', button.dataset.apAnswer, button.dataset.apAnswerRow ?? `question:${button.dataset.apAnswer}`));
  on('[data-ap-question-note]', (button) => openApForm('note', button.dataset.apQuestionNote, button.dataset.apQuestionRow ?? `question:${button.dataset.apQuestionNote}`));
  on('[data-ap-question-edit]', (button) => openApForm('question', button.dataset.apQuestionEdit, button.dataset.apQuestionRow ?? `question:${button.dataset.apQuestionEdit}`));
  on('[data-ap-question-dismiss]', (button) => {
    const qid = button.dataset.apQuestionDismiss;
    apDecide(({ record, page }) => dismissPlanQuestion(record, page.questions?.find((q) => q.id === qid), planHow()));
  });
  // A diagnosis she coded on an order that is no problem on the page, added to the Assessment as
  // hers with one click (stage K1); the focus stays on the order's row, now under its problem.
  on('[data-ap-add-diagnosis]', (button) => {
    const code = button.dataset.apAddDiagnosis;
    let key = null;
    apDecide(({ record, boxes, page }) => {
      const row = page.plan?.added?.find((item) => item.offer && item.diagnosis?.code === code) ?? null;
      key = row?.key ?? null;
      return addDiagnosisToAssessment(record, row?.diagnosis, planHow(), (boxes?.problems?.length ?? 0) + 1, row?.what ?? '');
    });
    if (key) document.querySelector(`[data-plan-row="${planQuoted(key)}"] [data-ap-order]`)?.focus?.({ preventScroll: true });
  });
  on('[data-ap-form-cancel], [data-ap-draft-cancel]', (button) => closeApForm(button));
  on('[data-ap-question-order]', (button) => openPlanStep(null, { questionId: button.dataset.apQuestionOrder, optionId: button.dataset.apQuestionOption }));
  on('[data-ap-draft-accept]', (button) => decideDraft(button.dataset.apDraftAccept, 'accept'));
  on('[data-ap-draft-dismiss]', (button) => decideDraft(button.dataset.apDraftDismiss, 'dismiss'));
  on('[data-ap-draft-edit]', (button) => openApForm('draft', button.dataset.apDraftEdit, null));
  on('[data-ap-unfold]', () => {
    state.apAssessmentOpen = !state.apAssessmentOpen;
    const place = keepPlanPlace();
    render();
    restorePlanPlace(place);
    document.querySelector('[data-ap-unfold]')?.focus?.({ preventScroll: true });
  });
  on('[data-ap-finding]', (button) => {
    const { view, row } = findingPlace(button.dataset.apFinding);
    leaveFor('patient-data', () => {
      state.selectedPatientDataView = view;
      state.apTarget = { kind: 'row', key: row };
    }, button);
  });
  // A flagged result opens where it lives, its row marked: a lab in Labs, a reading in
  // Wearables & Vitals (Flagged results is no longer a section, Jason, Nov 25).
  on('[data-ap-flag]', (button) => {
    const { view, row } = findingPlace(`${button.dataset.apFlagKind === 'lab' ? 'lab' : 'reading'}:${button.dataset.apFlag}`);
    leaveFor('patient-data', () => {
      state.selectedPatientDataView = view;
      state.apTarget = { kind: 'row', key: row };
    }, button);
  });
  // Every reported symptom can open the patient's original account.
  on('[data-ap-symptom]', (button) => leaveFor('patient-data', () => { state.selectedPatientDataView = 'symptomatology'; }, button));
  on('[data-ap-symptom-action]', (button) => openSymptomReview(button.dataset.apSymptomId, button.dataset.apSymptomAction));
  on('[data-ap-symptom-cancel]', () => closeSymptomReview(state.apForm?.id));
  on('[data-ap-symptom-restore]', (button) => saveSymptomReview({ kind: 'symptom', id: button.dataset.apSymptomRestore, action: 'restore', draft: {} }));
  on('[data-ap-model]', (button) => leaveFor('risk', () => {
    state.selectedRiskDomain = button.dataset.apModel || null;
    state.selectedRiskId = null;
  }, button));
  on('[data-ap-order]', (button) => leaveFor('orders', () => {
    state.recordSelection = { ...state.recordSelection, orders: button.dataset.apOrder };
    state.chartOrder = null;
    state.orderChange = null;
  }, button));
  on('[data-ap-back]', () => backFromLink());
  on('[data-ap-back-row]', (button) => toPlanRow(button.dataset.apBackRow, null));
  on('[data-ap-back-group]', (button) => toPlanRow(null, button.dataset.apBackGroup));
  const submit = (selector, handler) => document.querySelectorAll(selector).forEach((form) => form.addEventListener('submit', (event) => { event.preventDefault(); handler(form); }));
  submit('[data-ap-symptom-form]', (form) => saveSymptomReview({ ...state.apForm, draft: Object.fromEntries(new FormData(form)) }));
  submit('[data-ap-practice-form]', submitPracticeForm);
  submit('[data-ap-question-form]', submitQuestionForm);
  submit('[data-ap-answer-form]', submitAnswerForm);
  submit('[data-ap-note-form]', submitQuestionNoteForm);
  submit('[data-ap-draft-form]', (form) => decideDraft(form.dataset.apDraftForm, 'edit', { text: String(new FormData(form).get('words') ?? '') }));
}

// The row whose step opened the order just signed in the visit's panel, accepted by it if it
// was still proposed: the order, and so the acceptance, are that visit's.
function acceptedInVisit(record, orders) {
  const opened = planStepRow;
  planStepRow = null;
  if (!opened?.row || opened.patientId !== record?.patient_id) return record;
  return acceptByOrders(record, [opened.row], orders, { now: Date.now(), by: clinicianLabel(), visit: visitEncounter ? { encounter_id: visitEncounter.encounterId, at: new Date().toISOString() } : null });
}

function attachPlanListeners() {
  attachAssessmentPlanListeners();
  document.querySelectorAll('[data-plan-accept]').forEach((button) => button.addEventListener('click', () => decidePlan(button.dataset.planAccept, 'accept')));
  document.querySelectorAll('[data-plan-action]').forEach((button) => button.addEventListener('click', () => {
    const { planAction: action, planRowId: rowId } = button.dataset;
    if (['change', 'dismiss', 'defer'].includes(action)) openPlanForm(action, rowId);
    else if (action === 'up' || action === 'down') movePlan(rowId, action);
    else decidePlan(rowId, action);
  }));
  document.querySelector('[data-plan-add]')?.addEventListener('click', () => openPlanForm('add', null));
  document.querySelectorAll('[data-plan-step]').forEach((button) => button.addEventListener('click', () => openPlanStep(button.dataset.planStep)));
  const form = document.querySelector('[data-plan-form]');
  if (!form || !state.planForm) return;
  // The diagnosis search: typing changes only its list; a choice redraws the form.
  const searched = (action) => {
    if (!action || !state.planForm || document.querySelector('[data-plan-form]') !== form) return;
    state.planForm = { ...state.planForm, draft: readPlanForm(form, state.planForm.draft), ...(action.kind === 'list' ? {} : { problem: '' }) };
    if (action.kind === 'list') {
      patchSearchField(form, action.field, planDiagnosisFieldHTML(state.planForm));
      return;
    }
    render();
    focusField(document.querySelector('[data-plan-form]'), `${action.field}_search`);
  };
  for (const type of ['input', 'keydown', 'mousedown', 'click']) form.addEventListener(type, (event) => searched(searchFieldEvent(event)));
  form.addEventListener('focusout', (event) => searchFieldLeft(event, searched));
  form.addEventListener('input', (event) => {
    if (state.planForm && !event.target?.matches?.('[data-search-input]')) state.planForm = { ...state.planForm, draft: readPlanForm(form, state.planForm.draft) };
  });
  form.querySelector('[data-plan-cancel]')?.addEventListener('click', closePlanForm);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitPlanForm(form);
  });
}

function attachListeners() {
  document.querySelectorAll('[data-rs-baseline-model]').forEach(button => button.addEventListener('click', () => {
    state.selectedBaselineModel = button.dataset.rsBaselineModel;
    render();
    document.querySelector(`[data-rs-baseline-model="${state.selectedBaselineModel}"]`)?.focus({ preventScroll: true });
  }));
  document.querySelectorAll('[data-rs-model-inputs-toggle]').forEach((button) => button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;
    const expanded = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(expanded));
    panel.hidden = !expanded;
  }));

  document.querySelectorAll('[data-sc-mode]').forEach((button) => button.addEventListener('click', () => {
    state.screeningMode = button.dataset.scMode;
    render();
  }));

  document.querySelectorAll('[data-sc-year]').forEach((button) => button.addEventListener('click', () => {
    const current = state.screeningYear ?? new Date().getFullYear();
    state.screeningYear = current + Number(button.dataset.scYear);
    render();
  }));

  document.querySelectorAll('[data-tab]').forEach((button) => button.addEventListener('click', () => {
    state.activeTab = button.dataset.tab;
    state.wrapDrawer = null;
    // Encounters, Notes and Orders open on their overview; an item opens from its row.
    if (['encounters', 'notes', 'orders'].includes(button.dataset.tab)) {
      state.encounterPane = null;
      state.recordSelection = { ...state.recordSelection, [button.dataset.tab]: null };
      if (button.dataset.tab === 'orders') { state.chartOrder = null; state.orderChange = null; }
    }
    if (button.querySelector('.nav-count')) {
      state.recordSelection = { ...state.recordSelection, [state.activeTab]: null };
      if (state.activeTab === 'notes') state.noteKind = 'all';
    }
    render();
  }));

  // Kara AI on a chart's rail opens her beside the page that is open, and closes her.
  document.querySelector('[data-kara-toggle]')?.addEventListener('click', toggleKara);

  document.querySelector('form[data-patient-chat-composer]')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = String(new FormData(event.target).get('message') ?? '').trim();
    if (!message || !state.activePatientId) return;
    await sendPatientChatMessage(message);
  });

  // Patient Data: a row in its column opens that section, as the same section chosen in the
  // select that stands in for the column on a narrow chart does.
  const openPatientDataView = (view) => {
    state.selectedPatientDataView = view;
    state.activeTab = 'patient-data';
    render();
  };
  document.querySelectorAll('[data-patient-data-view]').forEach((button) => button.addEventListener('click', () => openPatientDataView(button.dataset.patientDataView)));
  document.querySelector('[data-patient-data-select]')?.addEventListener('change', (event) => {
    if (event.target.value) openPatientDataView(event.target.value);
  });
  document.querySelector('[data-lab-flagged-only]')?.addEventListener('change', (event) => {
    state.labFlaggedOnly = Boolean(event.target.checked);
    render();
    document.querySelector('[data-lab-flagged-only]')?.focus();
  });

  // With the conversation beside the chart, its panel carries its own listeners.
  if (state.karaPlace !== 'beside') attachAIListeners(document);

  // Encounters, notes and orders: a row in a section's column opens that item, as the same
  // item chosen in the select that stands in for the column on a narrow chart does; a tie
  // opens the item it names in its own section. A note is changed as it is typed and signed
  // with one press.
  const openRecordItem = (tab, itemId, pane = null) => {
    // Going on from a drawer to the record itself (Open in Orders, a link in it) closes the drawer.
    if (tab !== 'encounters' || itemId !== state.recordSelection?.encounters) state.wrapDrawer = null;
    state.encounterPane = tab === 'encounters' ? pane : null;
    if (tab === 'notes' && state.activeTab !== 'notes') state.noteKind = 'all';
    state.recordSelection = { ...state.recordSelection, [tab]: itemId };
    state.visitRecordProblem = '';
    state.chartOrder = null;
    state.orderChange = null;
    state.activeTab = tab;
    render();
  };
  document.querySelectorAll('[data-record-item]').forEach((button) => button.addEventListener('click', () => {
    openRecordItem(button.dataset.recordGo || state.activeTab, button.dataset.recordItem, button.dataset.recordPane);
  }));
  document.querySelector('[data-record-select]')?.addEventListener('change', (event) => {
    if (!event.currentTarget.value) return;
    // The select lists every note, whatever kind the column was showing, so a note chosen
    // there is shown among all of them.
    if (state.activeTab === 'notes') state.noteKind = 'all';
    openRecordItem(state.activeTab, event.currentTarget.value);
  });
  document.querySelectorAll('[data-encounter-pane]').forEach((button) => button.addEventListener('click', () => {
    state.encounterPane = button.dataset.encounterPane;
    if (state.encounterPane === 'summary' && button.dataset.startSummary) {
      try { keepVisitRecord(startNote(visitRecordOf(state.activePatientId), button.dataset.startSummary).record); }
      catch (error) { state.visitRecordProblem = error.message; state.encounterPane = 'wrap'; }
    }
    if (state.encounterPane === 'summary') {
      const rec = visitRecordOf(state.activePatientId);
      const encId = state.recordSelection?.encounters ?? rec?.encounters?.at(-1)?.encounter_id;
      const note = rec?.notes?.find((n) => n.encounter_id === encId);
      if (note) keepVisitRecord(prefillVisitSummary(rec, note.note_id, { goals: activeProblemGoals() }, Date.now()));
    }
    render();
    if (state.encounterPane === 'summary' && document.querySelector('[data-summary-part]')) {
      document.querySelector('[data-summary-part]').focus();
      return;
    }
    document.querySelector(`[data-encounter-pane="${state.encounterPane}"]`)?.focus();
  }));
  // What the chart leaves to finish a visit, on its wrap-up (stage K1): each opens where it is
  // done; the forms it opens come back to the wrap-up. Not needed takes her reason in a line.
  document.querySelectorAll('[data-wrap-band]').forEach((button) => button.addEventListener('click', () => openPlanBand(button.dataset.wrapBand)));
  document.querySelectorAll('[data-wrap-note]').forEach((button) => button.addEventListener('click', () => openWrapDrawer({ kind: 'note', id: button.dataset.wrapNote })));
  document.querySelectorAll('[data-wrap-order]').forEach((button) => button.addEventListener('click', () => openWrapDrawer({ kind: 'view-order', id: button.dataset.wrapOrder })));
  document.querySelectorAll('[data-wrap-summary]').forEach((button) => button.addEventListener('click', () => openSummaryDrawer(button.dataset.wrapSummary, button.dataset.startSummary)));
  // An ended visit's two views, Wrap-up and Transcript (Dec 7). The tab keeps the focus.
  // On Transcript, Kara takes the place of "From this visit" (Dec 7): she opens beside it, as
  // she was last left, open or folded; back on Wrap-up, a Kara the tab opened closes again.
  document.querySelectorAll('[data-visit-view]').forEach((button) => button.addEventListener('click', () => {
    state.visitView = { encounterId: button.dataset.visitEncounter, view: button.dataset.visitView };
    if (button.dataset.visitView === 'transcript' && !karaOut() && state.aiWorkspace) {
      state.karaByTranscript = true;
      openKaraBeside({ focus: false });
    } else if (button.dataset.visitView === 'wrap' && state.karaByTranscript && state.karaPlace === 'beside') {
      retireKaraDock();
    }
    render();
    document.querySelector(`[data-visit-view="${button.dataset.visitView}"]`)?.focus?.({ preventScroll: true });
  }));
  // From the transcript to Kara: Ask Kara AI opens her beside it; Ask Kara on a line opens her
  // if she is closed and puts the line on hers, quoted, with the caret after it for the question.
  document.querySelector('[data-kara-open-transcript]')?.addEventListener('click', () => { if (!karaOut()) openKaraBeside(); });
  document.querySelectorAll('[data-kara-quote]').forEach((button) => button.addEventListener('click', () => quoteToKara(button.dataset.karaQuote)));
  // Open in Orders, from a drawer: the order in full, in the chart's Orders, in a window of its own
  // (the chart linked by `patient_id`, `open_section` and `open_item`), the visit left as it is
  // here. A window refused (a blocker) opens it here instead.
  document.querySelector('[data-order-window]')?.addEventListener('click', (event) => {
    const orderId = event.currentTarget.dataset.orderWindow;
    const url = new URL(window.location.href);
    url.search = '';
    if (new URLSearchParams(window.location.search).get('fixture') === '1') url.searchParams.set('fixture', '1');
    url.searchParams.set('patient_id', state.activePatientId);
    url.searchParams.set('open_section', 'orders');
    url.searchParams.set('open_item', orderId);
    url.hash = '';
    const opened = window.open(url.href, '_blank');
    if (opened) return;
    state.wrapDrawer = null;
    state.recordSelection = { ...state.recordSelection, orders: orderId };
    state.activeTab = 'orders';
    render();
  });
  // The trail over an item (a visit, a note, an order, an order being written) goes back to its
  // section's overview, the focus on the item's row.
  document.querySelector('[data-record-overview]')?.addEventListener('click', (event) => {
    const tab = event.currentTarget.dataset.recordOverview;
    const left = state.recordSelection?.[tab];
    state.wrapDrawer = null;
    state.encounterPane = null;
    state.addendum = null;
    if (tab === 'orders') { state.chartOrder = null; state.orderChange = null; }
    state.recordSelection = { ...state.recordSelection, [tab]: null };
    state.visitRecordProblem = '';
    render();
    (document.querySelector(`.enc-row[data-record-item="${planQuoted(left ?? '')}"]`) ?? document.querySelector(`#${tab}-title`))?.focus?.({ preventScroll: false });
  });
  // An overview's search narrows its rows as she types: a group with none left goes, and nothing
  // matching says so.
  document.querySelector('[data-record-search]')?.addEventListener('input', (event) => {
    const words = String(event.currentTarget.value ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    const overview = event.currentTarget.closest('.record-overview');
    let shown = 0;
    overview?.querySelectorAll('[data-record-group]').forEach((group) => {
      let kept = 0;
      group.querySelectorAll('.enc-list > li').forEach((row) => {
        const hay = `${row.dataset.search ?? ''} ${row.textContent.toLowerCase()}`;
        const match = words.every((word) => hay.includes(word));
        row.hidden = !match;
        if (match) kept += 1;
      });
      group.hidden = kept === 0;
      shown += kept;
    });
    const none = overview?.querySelector('[data-record-search-empty]');
    if (none) none.hidden = shown > 0;
  });
  // Approve, at the foot of the Assessment & Plan's drawer: each band still to confirm, at once.
  document.querySelector('[data-wrap-approve]')?.addEventListener('click', (event) => {
    const bands = event.currentTarget.dataset.wrapApprove.split(' ').filter(Boolean);
    apDecide(({ record, page }) => bands.reduce((kept, band) => confirmPlanBand(kept, band, page, planHow()), record));
  });
  document.querySelectorAll('[data-wrap-drawer-close]').forEach((element) => element.addEventListener('click', (event) => {
    if (element.classList.contains('wrap-drawer-scrim') && event.target !== element) return;
    closeWrapDrawer();
  }));
  document.querySelectorAll('[data-wrap-follow-up]').forEach((button) => button.addEventListener('click', () => openFollowUpForm(button.dataset.wrapFollowUp)));
  document.querySelectorAll('[data-wrap-step]').forEach((button) => button.addEventListener('click', () => openPlanStep(button.dataset.wrapStep, { back: { kind: 'wrap', encounterId: button.dataset.wrapVisit } })));
  document.querySelectorAll('[data-wrap-not-needed]').forEach((button) => button.addEventListener('click', () => {
    state.wrapForm = { kind: 'follow-up', encounterId: button.dataset.wrapNotNeeded, reason: '', problem: '' };
    render();
    document.querySelector('[data-follow-up-form] input')?.focus?.();
  }));
  const followUpForm = document.querySelector('[data-follow-up-form]');
  followUpForm?.querySelector('input')?.addEventListener('input', (event) => {
    if (state.wrapForm) state.wrapForm = { ...state.wrapForm, reason: event.currentTarget.value };
  });
  followUpForm?.querySelector('[data-follow-up-cancel]')?.addEventListener('click', () => {
    const encounterId = state.wrapForm?.encounterId ?? followUpForm.dataset.followUpForm;
    state.wrapForm = null;
    render();
    document.querySelector(`[data-wrap-not-needed="${planQuoted(encounterId)}"]`)?.focus?.();
  });
  followUpForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const encounterId = followUpForm.dataset.followUpForm;
    const reason = String(new FormData(followUpForm).get('reason') ?? '');
    try {
      keepVisitRecord(markFollowUpNotNeeded(visitRecordOf(state.activePatientId), encounterId, reason, Date.now(), noteSigner()));
      state.wrapForm = null;
    } catch (error) {
      state.wrapForm = { kind: 'follow-up', encounterId, reason, problem: error.message };
    }
    render();
    if (state.wrapForm) document.querySelector('[data-follow-up-form] input')?.focus?.(); else focusChecklist();
  });
  // Suggested after a visit (handoff.js): send a task to the team, or all of them, opt out of one,
  // or write one; each is kept with the visit at once, and its row says what she did.
  const handoffDraftFor = (encounterId) => (state.handoffDraft?.encounterId === encounterId ? state.handoffDraft : { encounterId, text: '', role: 'MA', problem: '' });
  const openHandoff = (encounterId) => {
    const record = visitRecordOf(state.activePatientId);
    const encounter = record.encounters?.find((item) => item.encounter_id === encounterId);
    if (!encounter) return null;
    return { record, suggested: openSuggestions(handoffSuggestions(record, encounter, adaptPhysicianCase(state.activeCase)?.patient?.name ?? ''), handoffOf(encounter)) };
  };
  const focusSuggestions = () => {
    const group = document.querySelector('.wrap-suggest');
    (group?.querySelector('[data-handoff-send]') ?? group?.querySelector('button, summary'))?.focus?.();
  };
  const sendTasks = (encounterId, pick) => {
    const open = openHandoff(encounterId);
    const tasks = open?.suggested.filter(pick) ?? [];
    if (!tasks.length) return;
    keepVisitRecord(sendHandoff(open.record, encounterId, tasks, Date.now(), noteSigner()));
    render();
    focusSuggestions();
  };
  document.querySelectorAll('[data-handoff-send]').forEach((button) => button.addEventListener('click', () => sendTasks(button.dataset.handoffVisit, (task) => task.key === button.dataset.handoffSend)));
  document.querySelector('[data-handoff-send-all]')?.addEventListener('click', (event) => sendTasks(event.currentTarget.dataset.handoffSendAll, () => true));
  document.querySelectorAll('[data-handoff-dismiss]').forEach((button) => button.addEventListener('click', () => {
    keepVisitRecord(dismissSuggestion(visitRecordOf(state.activePatientId), button.dataset.handoffVisit, button.dataset.handoffDismiss));
    render();
    focusSuggestions();
  }));
  // Write a task folds (Dec 8): whether it is open is kept with the draft, so a redraw keeps it.
  document.querySelector('[data-handoff-write]')?.addEventListener('toggle', (event) => {
    const write = event.currentTarget;
    state.handoffDraft = { ...handoffDraftFor(write.dataset.handoffWrite), open: write.open };
    if (write.open) write.querySelector('[data-handoff-add] input')?.focus?.();
  });
  const handoffForm = document.querySelector('[data-handoff-add]');
  handoffForm?.addEventListener('input', () => {
    const data = new FormData(handoffForm);
    state.handoffDraft = { ...handoffDraftFor(handoffForm.dataset.handoffAdd), text: String(data.get('task') ?? ''), role: String(data.get('role') ?? 'MA'), open: true };
  });
  handoffForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const encounterId = handoffForm.dataset.handoffAdd;
    const data = new FormData(handoffForm);
    const draft = handoffDraftFor(encounterId);
    const role = String(data.get('role') ?? 'MA');
    try {
      const task = handoffTask(String(data.get('task') ?? ''), role);
      keepVisitRecord(sendHandoff(visitRecordOf(state.activePatientId), encounterId, [task], Date.now(), noteSigner()));
      state.handoffDraft = { ...draft, text: '', role, problem: '' };
      render();
      document.querySelector('.wrap-suggest .suggest-row.is-sent:last-child')?.scrollIntoView?.({ block: 'nearest' });
      document.querySelector('[data-handoff-add] input')?.focus?.();
    } catch (error) {
      state.handoffDraft = { ...draft, text: String(data.get('task') ?? ''), role, problem: error.message };
      render();
      document.querySelector('[data-handoff-add] input')?.focus?.();
    }
  });
  document.querySelector('[data-summary-include-all]')?.addEventListener('click', (event) => {
    const noteId = event.currentTarget.closest('[data-note-summary-of]')?.dataset.noteSummaryOf;
    if (!noteId) return;
    try {
      keepVisitRecord(includeAllSummaryOrders(visitRecordOf(state.activePatientId), noteId));
      state.visitRecordProblem = '';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
  });
  document.querySelectorAll('[data-stop-supplement]').forEach((button) => button.addEventListener('click', () => {
    keepVisitRecord(stopSupplement(visitRecordOf(state.activePatientId), button.dataset.stopSupplement, Date.now(), noteSigner()));
    render();
  }));
  document.querySelectorAll('[data-patient-data-go]').forEach((button) => button.addEventListener('click', () => {
    state.activeTab = 'patient-data';
    state.selectedPatientDataView = button.dataset.patientDataGo;
    render();
  }));
  document.querySelectorAll('[data-summary-order]').forEach((button) => button.addEventListener('click', () => {
    const noteId = button.closest('[data-note-summary-of]').dataset.noteSummaryOf;
    try {
      keepVisitRecord(includeSummaryOrder(visitRecordOf(state.activePatientId), noteId, button.dataset.summaryOrder));
      state.visitRecordProblem = '';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
    document.querySelector('[data-summary-release]')?.focus();
  }));
  document.querySelectorAll('[data-note-text]').forEach((field) => {
    // Plain text only: a paste comes in as its words, and no shortcut sets a style.
    field.addEventListener('paste', (event) => {
      event.preventDefault();
      document.execCommand?.('insertText', false, event.clipboardData?.getData('text/plain') ?? '');
    });
    field.addEventListener('drop', (event) => event.preventDefault());
    field.addEventListener('keydown', (event) => {
      if ((event.metaKey || event.ctrlKey) && ['b', 'i', 'u'].includes(event.key.toLowerCase())) event.preventDefault();
    });
  });
  document.querySelectorAll('[data-note-text]').forEach((field) => field.addEventListener('input', () => {
    const noteId = field.closest('[data-note]')?.dataset.note;
    markNoteLines(field);
    try {
      keepVisitRecord(editNoteText(visitRecordOf(state.activePatientId), noteId, noteFieldText(field)));
    } catch (error) {
      state.visitRecordProblem = error.message;
      render();
    }
  }));
  // The note's summary for the patient is changed as it is typed, as the note is, and
  // released with one press; released, it is read and not changed.
  document.querySelectorAll('[data-summary-part]').forEach((field) => field.addEventListener('input', (event) => {
    const noteId = event.currentTarget.closest('[data-note-summary-of]')?.dataset.noteSummaryOf;
    try {
      keepVisitRecord(editSummaryPart(visitRecordOf(state.activePatientId), noteId, field.dataset.summaryPart, field.value));
      const editor = field.closest('[data-note-summary-of]');
      const written = summaryDraftOf(editor);
      const release = editor.querySelector('[data-summary-release]');
      if (release) release.disabled = !written;
      // A summary the scribe drafted keeps its label until she sends it (recordViews.js).
      const line = editor.querySelector('.summary-draft .rec-signed-line');
      if (line) line.textContent = 'Draft';
      updateIncludedOrders(editor, written);
    } catch (error) {
      state.visitRecordProblem = error.message;
      render();
    }
  }));
  document.querySelectorAll('[data-summary-release]').forEach((button) => button.addEventListener('click', (event) => {
    const noteId = event.currentTarget.closest('[data-note-summary-of]')?.dataset.noteSummaryOf;
    try {
      const reviewed = summaryDraftOf(button.closest('[data-note-summary-of]'));
      keepVisitRecord(releaseSummary(visitRecordOf(state.activePatientId), noteId, Date.now(), noteSigner(), reviewed));
      state.encounterPane = 'wrap';
      state.visitRecordProblem = '';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
  }));
  // The Plan: a row she opens stays open while she works on the chart, and closes when she
  // closes it or opens another chart.
  document.querySelectorAll('[data-plan-open]').forEach((toggle) => toggle.addEventListener('change', () => {
    const open = new Set(state.planOpen);
    if (toggle.checked) open.add(toggle.dataset.planOpen);
    else open.delete(toggle.dataset.planOpen);
    state.planOpen = [...open];
    // Closing a row closes the form open in it.
    if (!toggle.checked && state.planForm?.rowId === toggle.dataset.planOpen) state.planForm = null;
    const apRow = state.apForm?.rowKey ?? (state.apForm && ['practice', 'question', 'answer'].includes(state.apForm.kind) ? `${state.apForm.kind === 'practice' ? 'action' : 'question'}:${state.apForm.id}` : null);
    if (!toggle.checked && apRow === toggle.dataset.planOpen) state.apForm = null;
    // An opened row draws what its face leaves out (planView.js), so the page is drawn again,
    // where she was reading, with the focus back on the row's disclosure.
    const rowId = toggle.dataset.planOpen;
    const place = keepPlanPlace();
    render();
    restorePlanPlace(place);
    planRowElement(rowId)?.querySelector('[data-plan-open]')?.focus?.({ preventScroll: true });
  }));
  // Her decisions on the Plan: Accept in a proposed row's Status; in an opened row, the
  // actions its state allows and its steps' buttons; Add problem at the foot of the problems.
  attachPlanListeners();
  // History the patient tells the physician is recorded where the chart shows it: Add opens
  // the panel's form, Record keeps one thing, and Record none keeps that there is none.
  document.querySelectorAll('[data-history-add]').forEach((button) => button.addEventListener('click', () => {
    state.historyForm = { panel: button.dataset.historyAdd, problem: '' };
    render();
    queueMicrotask(() => document.querySelector('[data-history-form] select, [data-history-form] input')?.focus?.());
  }));
  document.querySelector('[data-history-cancel]')?.addEventListener('click', () => {
    state.historyForm = null;
    render();
  });
  const historyForm = document.querySelector('[data-history-form]');
  const keepHistory = (none) => {
    const value = (name) => historyForm.querySelector(`[name="${name}"]`)?.value ?? '';
    const kind = value('kind') || historyForm.dataset.historyForm;
    try {
      // "None" cannot stand beside what the patient listed at intake.
      if (none && intakeItems(intakeBackground(state.activeCase?.patient_packet), kind).length) throw new Error('The intake lists some. Record what has changed instead.');
      if (none && kind === 'supplements' && (state.activeCase?.member_logs?.supplements?.items ?? []).length) throw new Error('The member app lists some. Record what has changed instead.');
      keepVisitRecord(recordHistory(visitRecordOf(state.activePatientId), { kind, none, what: value('what'), detail: value('detail'), onset: value('onset') }, Date.now(), noteSigner()));
      state.historyForm = null;
    } catch (error) {
      state.historyForm = { ...state.historyForm, problem: error.message };
    }
    render();
  };
  historyForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    keepHistory(false);
  });
  document.querySelector('[data-history-none]')?.addEventListener('click', () => keepHistory(true));
  // A draft names the results it reads; signing it reads them.
  document.querySelector('[data-note-add-result]')?.addEventListener('change', (event) => {
    const select = event.currentTarget;
    if (!select.value) return;
    try {
      keepVisitRecord(readResultIn(visitRecordOf(state.activePatientId), select.closest('[data-note]').dataset.note, select.value, true));
      state.visitRecordProblem = '';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
    document.querySelector('[data-note-add-result], [data-note-read]')?.focus();
  });
  document.querySelectorAll('[data-note-read]').forEach((box) => box.addEventListener('change', () => {
    const noteId = box.closest('[data-note]')?.dataset.note;
    try {
      keepVisitRecord(readResultIn(visitRecordOf(state.activePatientId), noteId, box.dataset.noteRead, box.checked));
      state.visitRecordProblem = '';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
  }));
  // A result named can link one value within it to the note, and each linked unlinked.
  const findingChanged = (orderId, key, link) => {
    const noteId = document.querySelector('.vr-note')?.dataset.note;
    try {
      keepVisitRecord(linkFinding(visitRecordOf(state.activePatientId), noteId, orderId, key, link));
      state.visitRecordProblem = '';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
  };
  document.querySelectorAll('[data-note-finding]').forEach((select) => select.addEventListener('change', () => {
    if (select.value) findingChanged(select.dataset.noteFinding, select.value, true);
  }));
  document.querySelectorAll('[data-finding-unlink]').forEach((button) => button.addEventListener('click', () => {
    findingChanged(button.dataset.findingOrder, button.dataset.findingUnlink, false);
  }));
  // Links on a draft note: an order in it is taken out, and an order no note documents is
  // put in, from the note's Linked. From an order's own page it is put into a draft, or
  // into a new note.
  const relink = (change) => {
    try {
      keepVisitRecord(change(visitRecordOf(state.activePatientId)));
      state.visitRecordProblem = '';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
  };
  document.querySelectorAll('[data-order-unlink]').forEach((button) => button.addEventListener('click', () => {
    relink((record) => linkOrder(record, button.dataset.orderUnlink, null, false));
  }));
  document.querySelector('[data-note-link]')?.addEventListener('change', (event) => {
    const noteId = event.currentTarget.closest('[data-note]')?.dataset.note;
    if (event.currentTarget.value && noteId) relink((record) => linkOrder(record, event.currentTarget.value, noteId));
  });
  document.querySelector('[data-order-link]')?.addEventListener('change', (event) => {
    const { value, dataset } = event.currentTarget;
    if (!value) return;
    if (value.startsWith('addendum:')) {
      const noteId = value.slice('addendum:'.length);
      const order = visitRecordOf(state.activePatientId).orders.find((item) => item.order_id === dataset.orderLink);
      if (!order) return;
      state.addendum = { noteId, orderId: order.order_id, orderName: order.what, text: `Order: ${order.what}.` };
      state.noteKind = 'all';
      openRecordItem('notes', noteId);
      document.querySelector('[data-addendum-text]')?.focus();
      return;
    }
    relink((record) => {
      if (value !== 'new') return linkOrder(record, dataset.orderLink, value);
      const opened = newNote(record, Date.now());
      return linkOrder(opened.record, dataset.orderLink, opened.note.note_id);
    });
  });
  // A result is marked reviewed from its order with one click; it stops waiting on her.
  document.querySelector('[data-result-reviewed]')?.addEventListener('click', (event) => {
    try {
      keepVisitRecord(reviewResult(visitRecordOf(state.activePatientId), event.currentTarget.dataset.resultReviewed, noteSigner()));
      state.visitRecordProblem = '';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
  });
  // A result is read from its order: in a result note opened with that result named.
  document.querySelector('[data-result-note]')?.addEventListener('click', (event) => {
    try {
      const current = visitRecordOf(state.activePatientId);
      const blank = current.notes.find(blankDraft);
      const opened = blank ? { record: setNoteType(current, blank.note_id, 'Result note'), note: blank } : newNote(current, Date.now(), 'Result note');
      keepVisitRecord(readResultIn(opened.record, opened.note.note_id, event.currentTarget.dataset.resultNote, true));
      state.recordSelection = { ...state.recordSelection, notes: opened.note.note_id };
      state.encounterPane = null;
      state.noteKind = 'all';
      state.visitRecordProblem = '';
      state.activeTab = 'notes';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
    queueMicrotask(() => document.querySelector('.vr-note :is([data-note-text], textarea)')?.focus?.());
  });
  // The attestation (Nov 30): ticking it opens Sign note in place, without a redraw, so the
  // drawer it sits in stays put; the tick is kept for the note through any redraw.
  document.querySelector('[data-note-attest]')?.addEventListener('change', (event) => {
    const box = event.currentTarget;
    state.noteAttested = box.checked ? box.dataset.noteAttest : null;
    const block = box.closest('.note-attest');
    const sign = block?.querySelector('[data-note-sign]');
    if (sign) sign.disabled = !box.checked;
    const hint = block?.querySelector('[data-note-attest-hint]');
    if (hint) hint.hidden = box.checked;
  });
  document.querySelector('[data-note-sign]')?.addEventListener('click', (event) => {
    try {
      const noteId = event.currentTarget.dataset.noteSign;
      if (state.noteAttested !== noteId) throw new Error('Tick the attestation to sign the note.');
      // What is signed is the statement as she read it.
      const attestation = event.currentTarget.closest('.note-attest')?.querySelector('[data-note-attest-text]')?.textContent ?? '';
      const record = keepVisitRecord(signNote(visitRecordOf(state.activePatientId), noteId, Date.now(), noteSigner(), attestation));
      state.noteAttested = null;
      const visit = visitSummaries(record).find(({ note }) => note.note_id === noteId);
      if (visit && (visit.encounter.held_here || visit.note.summary)) {
        openRecordItem('encounters', visit.encounter.encounter_id, 'wrap');
        if (!state.wrapDrawer) focusChecklist();
        return;
      }
      state.visitRecordProblem = '';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
  });
  // Notes: which kinds are listed; and an addendum to a signed note, written under it and
  // signed on its own. What is typed is kept as it is typed, so a redraw keeps it.
  document.querySelectorAll('[data-note-kind]').forEach((button) => button.addEventListener('click', () => {
    state.noteKind = button.dataset.noteKind;
    render();
    document.querySelector(`[data-note-kind="${planQuoted(state.noteKind)}"]`)?.focus?.();
  }));
  document.querySelector('[data-addendum-start]')?.addEventListener('click', (event) => {
    state.addendum = { noteId: event.currentTarget.dataset.addendumStart, text: '' };
    state.visitRecordProblem = '';
    render();
    queueMicrotask(() => document.querySelector('[data-addendum-text]')?.focus?.());
  });
  document.querySelector('[data-addendum-text]')?.addEventListener('input', (event) => {
    if (state.addendum) state.addendum = { ...state.addendum, text: event.currentTarget.value };
  });
  document.querySelector('[data-addendum-cancel]')?.addEventListener('click', () => {
    state.addendum = null;
    state.visitRecordProblem = '';
    render();
  });
  document.querySelector('[data-addendum-sign]')?.addEventListener('click', () => {
    try {
      const { noteId, text, orderId } = state.addendum;
      const record = keepVisitRecord(addAddendum(visitRecordOf(state.activePatientId), noteId, text, Date.now(), noteSigner(), orderId));
      const pending = orderId && visitSummaries(record).find(({ note }) => note.note_id === noteId && !note.summary?.released_at);
      state.addendum = null;
      state.visitRecordProblem = '';
      if (pending) {
        openRecordItem('encounters', pending.encounter.encounter_id, 'summary');
        document.querySelector('[data-summary-part]')?.focus();
        return;
      }
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
  });
  // An order of a visit under way that changes in the chart changes in the visit's panel.
  const tellVisitOfOrders = () => {
    if (visitEncounter?.patientId !== state.activePatientId) return;
    visitCall?.ordersChanged?.();
    drawVisitDock();
  };
  // An open order is changed from its own page: released at once, or held or cancelled with
  // a reason written in the order's panel.
  const orderChangeControl = document.querySelector('[data-order-change]');
  orderChangeControl?.addEventListener(orderChangeControl.tagName === 'SELECT' ? 'change' : 'click', (event) => {
    const orderId = event.currentTarget.dataset.orderChange;
    const action = event.currentTarget.value;
    state.visitRecordProblem = '';
    if (action === 'release') {
      try {
        keepVisitRecord(releaseOrder(visitRecordOf(state.activePatientId), orderId));
        tellVisitOfOrders();
      } catch (error) {
        state.visitRecordProblem = error.message;
      }
      render();
      return;
    }
    state.chartOrder = null;
    state.orderChange = { orderId, action, reason: '', problem: '' };
    render();
    queueMicrotask(() => document.querySelector('[data-order-change-form] input')?.focus?.());
  });
  const orderChangeForm = document.querySelector('[data-order-change-form]');
  orderChangeForm?.querySelector('input')?.addEventListener('input', (event) => {
    if (state.orderChange) state.orderChange = { ...state.orderChange, reason: event.currentTarget.value };
  });
  orderChangeForm?.querySelector('[data-order-change-cancel]')?.addEventListener('click', () => {
    state.orderChange = null;
    render();
  });
  orderChangeForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const change = state.orderChange;
    if (!change) return;
    try {
      const act = change.action === 'cancel' ? cancelOrder : holdOrder;
      keepVisitRecord(act(visitRecordOf(state.activePatientId), change.orderId, change.reason, Date.now(), noteSigner()));
      state.orderChange = null;
      tellVisitOfOrders();
    } catch (error) {
      state.orderChange = { ...change, problem: error.message };
    }
    render();
  });
  // An order is placed from the chart's Orders as it is in a visit: New order opens the kinds
  // of order in place, and a kind opens its form in the place of the open order. It is
  // documented in the note being written, when there is one.
  const chartPharmacies = () => ({ onFile: state.workspacePreview?.pharmacies?.[state.activePatientId] ?? null, choices: state.workspacePreview?.pharmacyDirectory ?? [] });
  document.querySelectorAll('[data-order-new-select="chart"]').forEach((select) => select.addEventListener('change', () => {
    const kind = select.value;
    if (!kind) return;
    state.chartOrder = { kind, problem: '', draft: kind === 'Prescription' ? prescriptionDraft('', { pharmacy: chartPharmacies().onFile }) : orderDraft(kind) };
    render();
    queueMicrotask(() => document.querySelector('.rec-new-order :is([data-search-input], select, input:not([type="hidden"]))')?.focus?.());
  }));
  // A guideline step's button on a genetics card opens the order the step starts, filled in
  // from the step, for her to review and sign: the click places nothing. With a visit under
  // way for this patient it opens in the visit's orders, so the order is that visit's and
  // goes in its note; otherwise it opens in the chart's Orders, as New order does there.
  document.querySelectorAll('[data-genetic-step]').forEach((button) => button.addEventListener('click', () => {
    const order = geneticStepOrder(adaptPhysicianCase(state.activeCase), { ...state, visitRecord: visitRecordOf(state.activePatientId) }, button.dataset.geneticStep);
    if (!order) return;
    if (visitCall && visitDock && visitEncounter?.patientId === state.activePatientId) {
      openVisitStepOrder(order);
      return;
    }
    const draft = order.kind === 'Prescription' ? { ...order.draft, pharmacy: chartPharmacies().onFile } : order.draft;
    state.chartOrder = { kind: order.kind, problem: '', draft };
    state.orderChange = null;
    state.activeTab = 'orders';
    render();
    queueMicrotask(() => document.querySelector('.rec-new-order :is([data-search-input], select, input:not([type="hidden"]))')?.focus?.());
  }));
  const chartOrderForm = document.querySelector('.rec-new-order form');
  if (chartOrderForm && state.chartOrder) {
    const prescription = state.chartOrder.kind === 'Prescription';
    const read = (changed = null) => (prescription
      ? readPrescriptionForm(chartOrderForm, state.chartOrder.draft, changed, chartPharmacies())
      : readOrderForm(chartOrderForm, state.chartOrder.draft, { home: state.workspacePreview?.patientContacts?.[state.activePatientId] ?? null }));
    const redraw = (name) => {
      render();
      queueMicrotask(() => focusField(document.querySelector('.rec-new-order'), name));
    };
    // A search field: typing changes only its list; a choice is read as a choice is from a
    // short list, and redraws the form.
    const searched = (action) => {
      if (!action || !state.chartOrder) return;
      if (action.kind === 'list') {
        state.chartOrder = { ...state.chartOrder, draft: read() };
        patchSearchField(chartOrderForm, action.field, newOrderFormHTML(visitRecordOf(state.activePatientId), state.chartOrder, { esc, pharmacies: chartPharmacies(), allergies: state.activeCase ? allergyRecord(adaptPhysicianCase(state.activeCase), visitRecordOf(state.activePatientId)) : null, home: state.workspacePreview?.patientContacts?.[state.activePatientId] ?? null, conflictingSupplement: conflictingRedYeastRice() }));
        return;
      }
      state.chartOrder = { ...state.chartOrder, draft: read(action.field), problem: '' };
      redraw(`${action.field}_search`);
    };
    for (const type of ['input', 'keydown', 'mousedown', 'click']) chartOrderForm.addEventListener(type, (event) => searched(searchFieldEvent(event)));
    chartOrderForm.addEventListener('focusout', (event) => searchFieldLeft(event, (action) => {
      if (document.querySelector('.rec-new-order form') === chartOrderForm) searched(action);
    }));
    chartOrderForm.addEventListener('input', (event) => {
      if (event.target.tagName !== 'SELECT') state.chartOrder = { ...state.chartOrder, draft: read() };
    });
    chartOrderForm.addEventListener('change', (event) => {
      if (event.target.tagName !== 'SELECT') return;
      state.chartOrder = { ...state.chartOrder, draft: read(event.target.name) };
      redraw(event.target.name);
    });
    chartOrderForm.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.matches('[data-order-cancel], [data-rx-cancel]')) {
        const plan = state.chartOrder?.plan ?? null;
        const place = plan?.inlineRowKey ? keepPlanPlace() : null;
        state.chartOrder = null;
        if (plan?.inlineRowKey) {
          render();
          restorePlanPlace(place);
        } else if (plan) backFromStepOrder(plan);
        else render();
      } else if (button.matches('[data-order-remove]')) {
        state.chartOrder = { ...state.chartOrder, draft: withoutOrderItem(read(), button.dataset.orderRemove) };
        redraw('item');
      }
    });
    chartOrderForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const draft = read();
      const place = state.chartOrder?.plan?.inlineRowKey ? keepPlanPlace() : null;
      const current = visitRecordOf(state.activePatientId);
      const liveVisitId = visitCall && visitDock && visitEncounter?.patientId === state.activePatientId ? visitEncounter.encounterId : null;
      const plan = state.chartOrder.plan ?? null;
      // Placed beside an ended visit, it is that visit's order.
      const visitId = liveVisitId ?? plan?.visit ?? null;
      const placedIn = { ...draft, note_id: visitId ? null : draftNoteForOrders(current)?.note_id ?? null };
      try {
        const signed = prescription
          ? signPrescription(current, visitId, placedIn, Date.now(), noteSigner())
          : signOrders(current, visitId, placedIn, Date.now(), noteSigner());
        const row = plan?.rowId ? planRowById(plan.rowId) : null;
        let nextRecord = row ? acceptByOrders(signed.record, [row], signed.orders ?? [signed.order], planHow()) : signed.record;
        const ryr = conflictingRedYeastRice();
        if (prescription && ryr && draft.stop_supplement !== false) {
          nextRecord = stopSupplement(nextRecord, ryr, Date.now(), noteSigner());
        }
        const draftNote = draftNoteForOrders(nextRecord);
        if (draftNote) {
          nextRecord = prefillVisitSummary(nextRecord, draftNote.note_id, { goals: activeProblemGoals() }, Date.now());
        }
        keepVisitRecord(nextRecord);
        state.recordSelection = { ...state.recordSelection, orders: (signed.order ?? signed.orders[0]).order_id };
        state.chartOrder = null;
        if (liveVisitId) visitCall?.ordersChanged?.();
        if (plan?.inlineRowKey) {
          render();
          restorePlanPlace(place);
          return;
        }
        // An order that goes in the note of a visit under way is one of that visit's orders.
        if (visitEncounter?.patientId === state.activePatientId) {
          visitCall?.ordersChanged?.();
          drawVisitDock();
        }
      } catch (error) {
        state.chartOrder = { ...state.chartOrder, draft, problem: error.message };
      }
      if (plan && !state.chartOrder) backFromStepOrder(plan);
      else render();
    });
  }
  document.querySelector('[data-note-new]')?.addEventListener('click', () => {
    // A new note not yet written in is the one New note opens again, so none is left empty.
    const current = visitRecordOf(state.activePatientId);
    const blank = current.notes.find(blankDraft);
    const { record, note } = blank ? { record: current, note: blank } : newNote(current);
    keepVisitRecord(record);
    state.recordSelection = { ...state.recordSelection, notes: note.note_id };
    state.encounterPane = null;
    state.noteKind = 'all';
    state.visitRecordProblem = '';
    render();
    queueMicrotask(() => document.querySelector('.vr-note :is([data-note-text], textarea)')?.focus?.());
  });
  document.querySelector('[data-note-type]')?.addEventListener('change', (event) => {
    try {
      keepVisitRecord(setNoteType(visitRecordOf(state.activePatientId), event.currentTarget.dataset.noteType, event.currentTarget.value));
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
  });
  document.querySelectorAll('[data-note-write]').forEach((button) => button.addEventListener('click', () => {
    try {
      const { record, note } = startNote(visitRecordOf(state.activePatientId), button.dataset.noteWrite);
      keepVisitRecord(record);
      state.recordSelection = { ...state.recordSelection, notes: note.note_id };
      state.noteKind = 'all';
      state.visitRecordProblem = '';
      if (button.closest('.visit-wrap')) return openWrapDrawer({ kind: 'note', id: note.note_id });
      state.encounterPane = null;
      state.activeTab = 'notes';
    } catch (error) {
      state.visitRecordProblem = error.message;
    }
    render();
    queueMicrotask(() => document.querySelector('.vr-note :is([data-note-text], textarea)')?.focus?.());
  }));

  const riskDomainButtons = [...document.querySelectorAll('[data-rs-domain]')];
  const selectRiskDomain = (button, restoreFocus = false) => {
    state.selectedRiskDomain = button.dataset.rsDomain;
    state.selectedRiskId = button.dataset.riskDomain;
    render();
    if (restoreFocus) document.querySelector(`[data-rs-domain="${state.selectedRiskDomain}"]`)?.focus();
  };
  // On a chart too narrow for the column, the select that stands in for it opens the same model.
  document.querySelector('[data-rs-domain-select]')?.addEventListener('change', (event) => {
    const button = riskDomainButtons.find((candidate) => candidate.dataset.rsDomain === event.target.value);
    if (button) selectRiskDomain(button);
  });
  riskDomainButtons.forEach((button, index) => {
    button.addEventListener('click', () => selectRiskDomain(button));
    button.addEventListener('keydown', (event) => {
      const last = riskDomainButtons.length - 1;
      const nextIndex = event.key === 'Home' ? 0
        : event.key === 'End' ? last
          : ['ArrowRight', 'ArrowDown'].includes(event.key) ? (index + 1) % riskDomainButtons.length
            : ['ArrowLeft', 'ArrowUp'].includes(event.key) ? (index - 1 + riskDomainButtons.length) % riskDomainButtons.length
              : null;
      if (nextIndex == null) return;
      event.preventDefault();
      selectRiskDomain(riskDomainButtons[nextIndex], true);
    });
  });

  const contextButtons = [...document.querySelectorAll('[data-context-group]')];
  const selectContextGroup = (button, focus = false) => {
    state.selectedContextGroup = button.dataset.contextGroup;
    contextButtons.forEach(tab => {
      const selected = tab === button;
      tab.setAttribute('aria-selected', String(selected));
      // The mark moves with the selection, so only the open group is underlined.
      tab.classList.toggle('on', selected);
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    });
    if (focus) button.focus({ preventScroll: true });
  };
  contextButtons.forEach((button, index) => {
    button.addEventListener('click', () => selectContextGroup(button));
    button.addEventListener('keydown', event => {
      const last = contextButtons.length - 1;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? last
        : event.key === 'ArrowRight' ? (index + 1) % contextButtons.length
          : event.key === 'ArrowLeft' ? (index - 1 + contextButtons.length) % contextButtons.length : null;
      if (next === null) return;
      event.preventDefault();
      selectContextGroup(contextButtons[next], true);
    });
  });

  const endpointButtons = [...document.querySelectorAll('[data-rs-endpoint-tab]')];
  const selectRiskEndpoint = (button, focus = false) => {
    state.selectedRiskEndpoint = button.dataset.rsEndpointTab;
    endpointButtons.forEach((tab) => {
      const selected = tab === button;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    });
    document.querySelectorAll('.rs-hovercard.on').forEach((card) => card.classList.remove('on'));
    if (focus) button.focus({ preventScroll: true });
  };
  endpointButtons.forEach((button, index) => {
    button.addEventListener('click', () => selectRiskEndpoint(button));
    button.addEventListener('keydown', (event) => {
      const last = endpointButtons.length - 1;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? last
        : event.key === 'ArrowRight' ? (index + 1) % endpointButtons.length
          : event.key === 'ArrowLeft' ? (index - 1 + endpointButtons.length) % endpointButtons.length : null;
      if (next === null) return;
      event.preventDefault();
      selectRiskEndpoint(endpointButtons[next], true);
    });
  });

  document.querySelectorAll('[data-rs-horizon]').forEach((button) => button.addEventListener('click', () => {
    state.selectedRiskHorizon = Number(button.dataset.rsHorizon) === 30 ? 30 : 10;
    render();
    document.querySelector(`[data-rs-horizon="${state.selectedRiskHorizon}"]`)?.focus({ preventScroll: true });
  }));

  document.querySelectorAll('[data-rs-view]').forEach((button) => button.addEventListener('click', () => {
    state.selectedRiskLens = button.dataset.rsLens;
    state.selectedRiskBasis = button.dataset.rsBasis === 'modified' ? 'modified' : 'base';
    const selectedView = button.dataset.rsView;
    render();
    document.querySelector(`[data-rs-view="${selectedView}"]`)?.focus({ preventScroll: true });
  }));

  const focusRiskTherapy = (slug) => {
    document.querySelectorAll('[data-rs-hover-trigger].is-focused').forEach((item) => item.classList.remove('is-focused'));
    document.querySelectorAll('[data-rs-therapy].is-focused').forEach((item) => item.classList.remove('is-focused'));
    document.querySelector(`[data-rs-hover-trigger="${slug}"]`)?.classList.add('is-focused');
    document.querySelector(`[data-rs-therapy="${slug}"]`)?.classList.add('is-focused');
  };

  document.querySelectorAll('[data-rs-hover-trigger]').forEach((mark) => {
    const slug = mark.dataset.rsHoverTrigger;
    const openTherapy = () => {
      const therapy = document.querySelector(`[data-rs-therapy="${slug}"]`);
      if (!therapy) return;
      focusRiskTherapy(slug);
      therapy.open = true;
      mark.setAttribute('aria-expanded', 'true');
      therapy.querySelector('summary')?.focus();
    };
    const hoverOn = () => {
      document.querySelectorAll('.rs-hovercard.on').forEach((card) => card.classList.remove('on'));
      document.querySelector(`[data-rs-hover="${slug}"]`)?.classList.add('on');
    };
    const hoverOff = () => {
      document.querySelector(`[data-rs-hover="${slug}"]`)?.classList.remove('on');
    };
    mark.addEventListener('click', openTherapy);
    mark.addEventListener('mouseenter', hoverOn);
    mark.addEventListener('mouseleave', hoverOff);
    mark.addEventListener('focus', hoverOn);
    mark.addEventListener('blur', hoverOff);
    mark.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openTherapy();
      }
    });
  });

  document.querySelectorAll('[data-rs-therapy]').forEach((therapy) => {
    const slug = therapy.dataset.rsTherapy;
    const mark = document.querySelector(`[data-rs-hover-trigger="${slug}"]`);
    therapy.querySelector('summary')?.addEventListener('click', () => focusRiskTherapy(slug));
    therapy.addEventListener('toggle', () => mark?.setAttribute('aria-expanded', String(therapy.open)));
  });


  const vitalityInstrumentButtons = [...document.querySelectorAll('[data-vitality-instrument]')];
  const selectVitalityInstrument = (button) => {
    state.selectedVitalityInstrumentId = button.dataset.vitalityInstrument;
    render();
    document.querySelector(`[data-vitality-instrument="${state.selectedVitalityInstrumentId}"]`)?.focus();
  };
  vitalityInstrumentButtons.forEach((button, index) => {
    button.addEventListener('click', () => selectVitalityInstrument(button));
    button.addEventListener('keydown', (event) => {
      const last = vitalityInstrumentButtons.length - 1;
      const nextIndex = event.key === 'Home' ? 0
        : event.key === 'End' ? last
          : ['ArrowRight', 'ArrowDown'].includes(event.key) ? (index + 1) % vitalityInstrumentButtons.length
            : ['ArrowLeft', 'ArrowUp'].includes(event.key) ? (index - 1 + vitalityInstrumentButtons.length) % vitalityInstrumentButtons.length
              : null;
      if (nextIndex == null) return;
      event.preventDefault();
      selectVitalityInstrument(vitalityInstrumentButtons[nextIndex]);
    });
  });

  document.querySelectorAll('[data-patient-directory]').forEach((control) => control.addEventListener('click', () => {
    state.patientDirectoryOpen = true;
    render();
  }));

  // A section of the workspace, chosen from any page (a chart included), opens it: the rail is
  // the same everywhere, so leaving a chart is one click on where to go.
  document.querySelectorAll('[data-workspace-section]').forEach((button) => button.addEventListener('click', () => {
    state.workspaceSection = button.dataset.workspaceSection;
    state.patientDirectoryOpen = true;
    render();
  }));

  // A visit on the calendar opens its sheet.
  document.querySelectorAll('[data-visit]').forEach((button) => button.addEventListener('click', () => {
    state.visitSheet = button.dataset.visit;
    resetVisitSheet();
    render();
    document.querySelector('.ws-sheet-join, .ws-sheet-actions button')?.focus?.();
  }));
  document.querySelectorAll('[data-visit-sheet-close]').forEach((element) => element.addEventListener('click', (event) => {
    if (element.classList.contains('ws-sheet-scrim') && event.target !== element) return;
    closeVisitSheet();
  }));
  document.querySelectorAll('[data-join-visit]').forEach((button) => button.addEventListener('click', () => {
    void joinVisit(button.dataset.joinVisit);
  }));
  document.querySelectorAll('[data-check-visit]').forEach((button) => button.addEventListener('click', () => {
    void joinVisit(button.dataset.checkVisit, { check: true });
  }));
  document.querySelector('[data-rail-toggle]')?.addEventListener('click', toggleRail);
  attachRailSearch();
  attachRailOnce();
  nameRailIcons();
  // Kara on Home. The question is kept as it is typed, so a redraw does not lose it.
  // The line's one button follows what is typed: Talk while it is empty, Send once it is not.
  document.querySelector('[data-kara-question]')?.addEventListener('input', (event) => {
    state.karaDraft = event.target.value;
    paintComposerButton(document.querySelector('form[data-kara-ask] [data-kara-ask-button]'), dashboardComposerAction(), { text: state.karaDraft });
  });
  // Return sends what is typed; on an empty line it does nothing.
  document.querySelector('form[data-kara-ask]')?.addEventListener('submit', (event) => {
    event.preventDefault();
    void askKara();
  });
  // The dashboard's line and voice bar only: a chart's Kara has her own (attachAIListeners).
  document.querySelector('form[data-kara-ask] [data-kara-ask-button]')?.addEventListener('click', () => {
    const action = dashboardComposerAction();
    if (action === 'stop') return stopAskingKara();
    if (action === 'talk') return void startDashboardVoice();
    void askKara();
  });
  document.querySelector('.home-ask [data-kara-voice-mute]')?.addEventListener('click', muteDashboardVoice);
  document.querySelector('.home-ask [data-kara-voice-end]')?.addEventListener('click', () => endDashboardVoice());
  document.querySelectorAll('[data-calendar-tab]').forEach((button) => button.addEventListener('click', () => {
    state.calendarTab = button.dataset.calendarTab === 'availability' ? 'availability' : 'schedule';
    render();
    document.querySelector(`[data-calendar-tab="${state.calendarTab}"]`)?.focus?.();
  }));
  // Her hours and time off are the availability editor's: it binds its own controls and is
  // put back after each render (mountAvailabilityHost).
  // The calendar shows a day, a week or a month, and steps by what it shows; Today returns.
  document.querySelectorAll('[data-calendar-view]').forEach((button) => button.addEventListener('click', () => {
    const view = button.dataset.calendarView;
    if (!CALENDAR_VIEWS.some(([id]) => id === view)) return;
    state.calendarView = view;
    render();
    document.querySelector(`[data-calendar-view="${view}"]`)?.focus?.();
  }));
  document.querySelectorAll('[data-calendar-step]').forEach((button) => button.addEventListener('click', () => {
    const step = button.dataset.calendarStep;
    const today = state.workspacePreview?.asOf ?? null;
    const next = calendarStep(state.calendarView, state.calendarDate ?? today, step, today);
    state.calendarDate = next === today ? null : next;
    render();
    const again = document.querySelector(`[data-calendar-step="${step}"]`);
    (again && !again.disabled ? again : document.querySelector('[data-calendar-step="next"]'))?.focus?.();
  }));
  // A day chosen in the month opens in Day view.
  document.querySelectorAll('[data-calendar-day]').forEach((button) => button.addEventListener('click', () => {
    state.calendarView = 'day';
    state.calendarDate = button.dataset.calendarDay === state.workspacePreview?.asOf ? null : button.dataset.calendarDay;
    render();
    document.querySelector('[data-calendar-view="day"]')?.focus?.();
  }));
  attachVisitChangeListeners();

  // The Panel narrows in place: the search's words and the filter together; nothing matching says so.
  const narrowPanel = () => {
    const query = String(document.querySelector('[data-patient-search]')?.value ?? '').trim().toLowerCase();
    const filter = state.panelFilter ?? 'all';
    let shown = 0;
    document.querySelectorAll('.patient-directory-row').forEach((row) => {
      const kept = (!query || row.textContent.toLowerCase().includes(query))
        && (filter === 'all' || (filter === 'waiting' && row.dataset.panelWaiting === '1') || (filter === 'today' && row.dataset.panelToday === '1'));
      row.hidden = !kept;
      if (kept) shown += 1;
    });
    const none = document.querySelector('[data-panel-empty]');
    if (none) none.hidden = shown > 0;
  };
  document.querySelector('[data-patient-search]')?.addEventListener('input', narrowPanel);
  document.querySelectorAll('[data-panel-filter]').forEach((button) => button.addEventListener('click', () => {
    state.panelFilter = button.dataset.panelFilter;
    document.querySelectorAll('[data-panel-filter]').forEach((other) => {
      const on = other === button;
      other.setAttribute('aria-pressed', String(on));
      other.classList.toggle('on', on);
    });
    narrowPanel();
  }));
  if (document.querySelector('[data-panel-filter]')) narrowPanel();

  document.querySelector('[data-close-patient-directory]')?.addEventListener('click', () => {
    state.patientDirectoryOpen = false;
    render();
  });

  document.querySelectorAll('[data-open-patient]').forEach((button) => button.addEventListener('click', () => (
    openPatient(button.dataset.openPatient, button.dataset.openTab, button.dataset.openView, button.dataset.openPane)
  )));
}

const DOCUMENT_TITLE = 'Aleron MD · Physician Dashboard';

// The browser tab carries the number of patients waiting, as an inbox does.
function syncDocumentTitle() {
  if (typeof document === 'undefined' || !state.workspacePreview) return;
  const queued = new Set((state.queue ?? []).map((task) => task.patient_id));
  const waiting = new Set(schedule().inbox.map((item) => item.patient_id).filter((id) => queued.has(id))).size;
  document.title = state.session === 'active' && waiting ? `(${waiting}) ${DOCUMENT_TITLE}` : DOCUMENT_TITLE;
}

// The workspace follows the clock. Once a minute the day is read again, so the date,
// the greeting, each visit's status and the current-time line stay true.
function startWorkspaceClock() {
  if (!state.workspacePreview || typeof setInterval !== 'function') return;
  const timer = setInterval(() => {
    const day = state.workspacePreview.asOf;
    state.workspacePreview = refreshWorkspacePreview() ?? state.workspacePreview;
    // A new day opens on the greeting: the day before's conversation is not carried over.
    if (state.workspacePreview.asOf !== day && !state.karaPending) state.karaThread = [];
    if (!state.morningOnFile && (state.karaMorning?.date !== state.workspacePreview.asOf || !state.karaMorning?.brief)) loadKaraMorning();
    if (!state.patientDirectoryOpen || state.session !== 'active') return;
    // Libraries holds the genetic reference, which a redraw would load again and scroll back
    // to the top of: it is redrawn for a new day only.
    if (state.workspaceSection === 'libraries' && state.workspacePreview.asOf === day) return;
    const asking = document.activeElement?.matches?.('[data-kara-question]');
    render();
    if (asking) focusKaraQuestion();
  }, 60000);
  timer.unref?.();
}

// The day Kara prepared before the physician started: her sentences and the new research,
// from the local service. Asked for once the day is read and again while today's is still
// missing, at most every fifteen minutes. Without the service the page keeps its own.
const MORNING_RETRY_MS = 15 * 60 * 1000;
let morningAskedAt = 0;
let morningAsking = false;

async function loadKaraMorning() {
  if (state.morningOnFile || !state.workspacePreview || !karaChartAvailable() || morningAsking || Date.now() - morningAskedAt < MORNING_RETRY_MS) return;
  morningAsking = true;
  morningAskedAt = Date.now();
  let zone = null;
  try {
    zone = physicianTimeZone(availabilityStore());
  } catch {}
  const prepared = await fetchKaraMorning({ zone });
  morningAsking = false;
  if (!prepared) return;
  state.karaMorning = prepared;
  if (onKaraPage()) render();
}

// The prepared day the landing page reads: what the service prepared, or the sentences on
// file. Those belong to the day as it starts: the workspace file with none of her changes,
// and each chart's record with nothing kept on this device, so what waits on her is what the
// charts hold before she has read or signed anything. Worked out once for a date.
let morningKept = null;
function karaMorningNow() {
  if (!state.morningOnFile) return state.karaMorning;
  const written = workspaceAsWritten();
  if (!written) return null;
  if (morningKept?.date !== written.asOf) {
    const signer = physicianDisplayName(written.physician);
    const untouched = (patientId) => visitRecordOnFile({ preview: written, patientId, now: Date.now(), signer });
    morningKept = morningOnFile(state.morningOnFile, schedule(written, untouched), state.queue);
  }
  return morningKept;
}

// The day as the landing page and its Kara read it: the research Kara prepared, when there is any.
function dayForKara() {
  return withMorningResearch(schedule(), state.karaMorning);
}

// Session chrome: lock (manual and idle), sign out and the account menu. It is on only for a signed-in physician on record (fixture mode with the
// workspace file) in a real browser. Otherwise nothing here renders, listens or runs, and
// the session stays 'active'.
let idleLock = null;
let sessionChromeInstalled = false;

function sessionChromeActive() {
  return Boolean(state.workspacePreview?.physician)
    && typeof document !== 'undefined'
    && typeof document.addEventListener === 'function';
}

function sessionStore() {
  try {
    return typeof window !== 'undefined' ? window.sessionStorage ?? null : null;
  } catch {
    return null;
  }
}

function landOnHome() {
  state.patientDirectoryOpen = true;
  state.workspaceSection = 'home';
}

// Signed out, the journey starts at the login page. It signs her in and returns here
// with the same address, so a deep link still opens its chart.
function goToLogin() {
  app.innerHTML = '';
  window.location.replace(`./login.html${window.location.search}`);
}

// A locked or signed-out session must not leave a voice call running behind the page.
function endVoiceForSession() {
  if (aiVoiceSession) void stopAIVoice({ clear: true });
  closeVisit();
}

function unlockSession() {
  state.session = 'active';
  state.lockReason = null;
  writeStoredSession(sessionStore(), 'active');
  idleLock?.start();
  render();
}

function lockSession(reason) {
  if (state.session !== 'active') return;
  state.session = 'locked';
  state.lockReason = reason === 'idle' ? 'idle' : 'manual';
  writeStoredSession(sessionStore(), 'locked');
  idleLock?.stop();
  endVoiceForSession();
  closeKaraSettings();
  render();
}

function signOut() {
  closeKaraSettings();
  state.session = 'signed_out';
  state.lockReason = null;
  writeStoredSession(sessionStore(), null);
  idleLock?.stop();
  endVoiceForSession();
  goToLogin();
}

// Installed once at boot, never per render.
function installSessionChrome() {
  if (sessionChromeInstalled || !sessionChromeActive()) return;
  sessionChromeInstalled = true;
  idleLock = createIdleLock({
    minutes: IDLE_LOCK_MINUTES,
    // A visit under way is the physician at work, however long her hands are off the keys.
    onIdle: () => {
      if (visitUnderWay()) idleLock.start();
      else lockSession('idle');
    },
    target: document
  });
  if (state.session === 'active') idleLock.start();
  document.addEventListener('keydown', (event) => {
    if (state.session !== 'active') return;
    if (event.key === 'Escape' && accountMenuOpen()) {
      setAccountMenu(false);
      document.querySelector('[data-account-toggle]')?.focus?.();
    } else if (event.key === 'Escape' && state.visitSheet) {
      closeVisitSheet();
    } else if (event.key === 'Escape' && state.wrapDrawer && !event.defaultPrevented) {
      closeWrapDrawer();
    }
  });
  document.addEventListener('click', (event) => {
    if (!accountMenuOpen()) return;
    if (event.target?.closest?.('[data-account]')) return;
    setAccountMenu(false);
  });
}

function accountMenuOpen() {
  const menu = document.querySelector('[data-account-menu]');
  return Boolean(menu && !menu.hidden);
}

function setAccountMenu(open) {
  const menu = document.querySelector('[data-account-menu]');
  const toggle = document.querySelector('[data-account-toggle]');
  if (!menu || !toggle) return;
  if (open) placeAccountMenu(menu, toggle);
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
}

// The menu floats over the page beside the rail (sessionChrome.css, .rail-account-menu), so
// the rail can scroll on its own without cutting it: it opens under her name at the top of
// the dashboard's rail and above it at the foot of a chart's, from her name's left edge and
// at least its width. It follows her name while the rail scrolls; resizing the window closes it.
function placeAccountMenu(menu, toggle) {
  const box = toggle.getBoundingClientRect();
  const under = Boolean(menu.closest('.rail-person'));
  menu.style.setProperty('--menu-left', `${Math.round(box.left)}px`);
  menu.style.setProperty('--menu-width', `${Math.round(box.width)}px`);
  menu.style.setProperty('--menu-top', under ? `${Math.round(box.bottom + 8)}px` : 'auto');
  menu.style.setProperty('--menu-bottom', under ? 'auto' : `${Math.round(window.innerHeight - box.top + 4)}px`);
  if (menu.dataset.placed) return;
  menu.dataset.placed = 'true';
  const rail = toggle.closest('.sidebar');
  const follow = () => {
    if (!menu.isConnected || menu.hidden) { rail?.removeEventListener('scroll', follow); delete menu.dataset.placed; return; }
    placeAccountMenu(menu, toggle);
  };
  rail?.addEventListener('scroll', follow, { passive: true });
  window.addEventListener('resize', () => { if (accountMenuOpen()) setAccountMenu(false); }, { once: true });
}

// Per render: the account control at the foot of the rail.
function attachSessionChromeListeners() {
  if (!sessionChromeActive()) return;
  const toggle = document.querySelector('[data-account-toggle]');
  toggle?.addEventListener('click', () => {
    const open = !accountMenuOpen();
    setAccountMenu(open);
    if (open) document.querySelector('[data-account-menu] [role="menuitem"]')?.focus?.();
  });
  document.querySelectorAll('[data-account-menu] [data-session-action]').forEach((item) => item.addEventListener('click', () => {
    setAccountMenu(false);
    if (item.dataset.sessionAction === 'lock') lockSession('manual');
    else if (item.dataset.sessionAction === 'sign-out') signOut();
  }));
}

// The lock page. What is typed is read only to decide readiness and is never kept,
// stored, logged or sent.
function attachSessionGateListeners() {
  const form = document.querySelector('form[data-session-form]');
  const submit = document.querySelector('[data-session-submit]');
  const status = document.querySelector('[data-session-status]');
  if (!form) return;
  const password = () => form.querySelector('input[name="password"]')?.value ?? '';
  const syncReady = () => {
    const ready = lockFormReady({ password: password() });
    submit?.classList?.toggle('is-ready', ready);
    submit?.setAttribute('aria-disabled', ready ? 'false' : 'true');
    if (ready && status) {
      status.textContent = '';
      status.classList?.remove('is-error');
    }
    return ready;
  };
  form.addEventListener('input', syncReady);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!syncReady()) {
      if (status) {
        status.textContent = 'Enter your password.';
        status.classList?.add('is-error');
      }
      return;
    }
    unlockSession();
  });
  document.querySelector('[data-session-gate] [data-session-action="sign-out"]')?.addEventListener('click', () => signOut());
  form.querySelector('input')?.focus?.();
}

// Availability: the physician's weekly hours. They are hers across sessions, so they are
// kept in the browser until a scheduling system holds them: with the established account in
// the shared storage, or in the tab while it holds a setup (accountState.js accountStore),
// with the account record, time off, the test visit and the visits she moves.
function availabilityStore() {
  try {
    return typeof window !== 'undefined' ? accountStore({ tab: window.sessionStorage, shared: window.localStorage }) : null;
  } catch {
    return null;
  }
}

function physicianAvailability() {
  state.availability ??= readStoredAvailability(availabilityStore()) ?? defaultAvailability();
  return state.availability;
}

function physicianTimeOff() {
  state.timeOff ??= readStoredTimeOff(availabilityStore());
  return state.timeOff;
}

// The availability editor on the Calendar's Availability tab. Like the visit's panel, it is
// one element that outlives every redraw: it is put back into its place after each render,
// so what is being typed in it, and the focus, survive the minute's redraw. It saves as each
// control is used; the schedule then reads the new hours and time off.
let availabilityHost = null;
let availabilityEditor = null;

// A redraw of the app takes the editor out of the page for a moment, and with it the focus:
// where it was is noted before the redraw and given back after.
let availabilityFocus = null;

function noteAvailabilityFocus() {
  const active = availabilityHost?.isConnected ? document.activeElement : null;
  availabilityFocus = active && active !== availabilityHost && availabilityHost.contains(active)
    ? { element: active, selection: typeof active.selectionStart === 'number' ? [active.selectionStart, active.selectionEnd] : null }
    : null;
}

function mountAvailabilityHost() {
  const slot = document.querySelector?.('[data-availability-editor]');
  if (!slot) return;
  const visits = schedule()?.visits ?? [];
  const today = state.workspacePreview?.asOf;
  if (!availabilityHost) {
    availabilityHost = document.createElement('div');
    availabilityHost.className = 'ws-avail-host';
    availabilityEditor = mountAvailabilityEditor(availabilityHost, {
      storage: availabilityStore(),
      today,
      visits,
      onChange: () => {
        state.availability = readStoredAvailability(availabilityStore()) ?? defaultAvailability();
        state.timeOff = readStoredTimeOff(availabilityStore());
        availabilityEditor?.refresh({ visits: schedule()?.visits ?? [] });
      }
    });
  }
  availabilityEditor.refresh({ today, visits });
  slot.replaceWith(availabilityHost);
  const kept = availabilityFocus;
  availabilityFocus = null;
  if (kept && availabilityHost.contains(kept.element)) {
    kept.element.focus?.({ preventScroll: true });
    if (kept.selection) {
      try { kept.element.setSelectionRange?.(...kept.selection); } catch {}
    }
  }
}

// Moving or cancelling a visit from its sheet. The change is kept with the schedule
// (workspaceData.js), the patient is told, and the schedule is read again, so the calendar,
// the rail, the landing page, the Inbox and Kara all read the same day.
function resetVisitSheet() {
  state.visitSheetMode = null;
  state.visitMove = null;
  state.visitCancelNote = '';
}

function sheetVisit() {
  return schedule()?.visits.find((visit) => visit.visit_id && visit.visit_id === state.visitSheet) ?? null;
}

function changeVisit(change) {
  const visit = sheetVisit();
  if (!visit || !['scheduled', 'not_started'].includes(visit.status) || visitUnderWay()) return;
  // The test visit is its own booking (testVisit.js): moved in place, or cancelled and gone,
  // so the account page's Test visit offers a time again.
  if (visit.team) {
    if (change.kind === 'cancelled') {
      cancelTestVisit(availabilityStore());
      state.workspacePreview = refreshWorkspacePreview() ?? state.workspacePreview;
      closeVisitSheet();
      return;
    }
    if (!moveTestVisit(availabilityStore(), change)) return;
  } else if (!recordVisitChange(availabilityStore(), visit.visit_id, change)) return;
  state.workspacePreview = refreshWorkspacePreview() ?? state.workspacePreview;
  state.visitSheetMode = 'done';
  state.visitMove = null;
  state.visitCancelNote = '';
  render();
  document.querySelector('.ws-sheet-close')?.focus?.();
}

// A no-show is marked in one step, and Aleron's team is told so that they follow up with the
// patient; it is kept with the visit's other changes. Undo takes it back. The sheet stays
// open on the visit, so what it now says is read where it was done.
function markNoShow(visitId) {
  const visit = sheetVisit();
  if (!visit || visit.visit_id !== visitId || visit.team || visit.status !== 'not_started' || visitUnderWay()) return;
  if (!recordVisitChange(availabilityStore(), visitId, { kind: 'no_show' })) return;
  state.workspacePreview = refreshWorkspacePreview() ?? state.workspacePreview;
  render();
  document.querySelector('[data-visit-noshow-undo]')?.focus?.();
}

function undoNoShow(visitId) {
  if (!clearVisitChange(availabilityStore(), visitId)) return;
  state.workspacePreview = refreshWorkspacePreview() ?? state.workspacePreview;
  render();
  document.querySelector('.ws-sheet-join, .ws-sheet-actions button')?.focus?.();
}

function attachVisitChangeListeners() {
  const focusAfter = (selector) => document.querySelector(selector)?.focus?.();
  document.querySelector('[data-visit-noshow]')?.addEventListener('click', (event) => markNoShow(event.currentTarget.dataset.visitNoshow));
  document.querySelector('[data-visit-noshow-undo]')?.addEventListener('click', (event) => undoNoShow(event.currentTarget.dataset.visitNoshowUndo));
  document.querySelector('[data-visit-reschedule]')?.addEventListener('click', () => {
    state.visitSheetMode = 'reschedule';
    state.visitMove = null;
    render();
    focusAfter('[data-visit-move-day]');
  });
  document.querySelector('[data-visit-cancel]')?.addEventListener('click', () => {
    state.visitSheetMode = 'cancel';
    render();
    focusAfter('[data-visit-cancel-note]');
  });
  document.querySelectorAll('[data-visit-sheet-back], [data-visit-keep]').forEach((button) => button.addEventListener('click', () => {
    resetVisitSheet();
    render();
    focusAfter('.ws-sheet-join, .ws-sheet-actions button');
  }));
  document.querySelectorAll('[data-visit-move-day]').forEach((button) => button.addEventListener('click', () => {
    state.visitMove = { date: button.dataset.visitMoveDay, time: null };
    render();
    focusAfter(`[data-visit-move-day="${button.dataset.visitMoveDay}"]`);
  }));
  document.querySelectorAll('[data-visit-move-time]').forEach((button) => button.addEventListener('click', () => {
    state.visitMove = { ...(state.visitMove ?? {}), time: button.dataset.visitMoveTime };
    render();
    focusAfter(`[data-visit-move-time="${button.dataset.visitMoveTime}"]`);
  }));
  document.querySelector('[data-visit-move]')?.addEventListener('click', () => {
    const pick = state.visitMove;
    if (pick?.date && pick?.time) changeVisit({ kind: 'moved', date: pick.date, time: pick.time });
  });
  document.querySelector('[data-visit-cancel-note]')?.addEventListener('input', (event) => {
    state.visitCancelNote = event.target.value;
  });
  document.querySelector('[data-visit-cancel-confirm]')?.addEventListener('click', () => {
    changeVisit({ kind: 'cancelled', note: state.visitCancelNote });
  });
}

// Video visit. A visit opened on the calendar shows its sheet; joining it opens the
// patient's chart with the call docked beside it. The call and its panel outlive every
// redraw of the app: the panel is one element, put back into the shell after each render,
// and it redraws itself as the call changes without redrawing the chart.
let visitCall = null;
let visitDock = null;
// The visit's encounter, for the record it leaves, and the prescription being written in
// its panel, if any.
let visitEncounter = null;
let visitRx = null;
// The test, study or referral being written in the visit's panel.
let visitOrder = null;
// The Plan row whose step opened the order being written in the visit's panel, if one did:
// { patientId, row }. Signing that order accepts the row.
let planStepRow = null;
// The test visit with Aleron's team, while it is the visit in the panel: its title.
let visitTest = null;
let visitClock = null;
// The microphone level shown while she checks her camera and microphone: { stream, stop }.
let visitMeter = null;
// End visit was pressed once: the panel asks before the call ends.
let visitEndAsk = false;
// The record's tab she has open, Transcript or Orders, and the encounter it was chosen in. It
// is left alone when the visit closes, so rejoining the same encounter keeps it.
let visitRecordTab = 'transcript';
// On the stage (Nov 30): whether the panel at its right is open, whether she has gone to the chart
// (the visit in a small player over it), and the Snapshot, read from the chart as it is drawn.
let visitPanelOpen = false;
let visitChartOpen = false;
let visitSnapshot = '';
let visitRecordFor = null;
// Watches the panel's width beside the chart: at VISIT_WIDE_FROM and wider it is marked
// .visit-wide and laid out as the visit's own window is (styles.css). In its own window it is
// never marked, since the window's own rules lay it out.
let visitWidth = null;

function markVisitWide() {
  if (!visitDock?.classList) return;
  if (visitDock.classList.contains?.('is-stage') || visitPane) {
    visitDock.classList.remove('visit-wide');
    return;
  }
  const width = visitWindow ? 0 : visitDock.getBoundingClientRect?.().width ?? 0;
  visitDock.classList.toggle('visit-wide', visitPanelWide(width));
}

function watchVisitWidth() {
  visitWidth?.disconnect();
  visitWidth = typeof ResizeObserver === 'function' && visitDock ? new ResizeObserver(() => markVisitWide()) : null;
  visitWidth?.observe(visitDock);
}
// The visit's own window, while it is popped out of the chart, and the marker the chart
// keeps in its corner meanwhile.
let visitWindow = null;
let openingVisitWindow = null;
let visitWindowTimer = null;
let visitWindowProblem = '';
let visitAway = null;
// Split (Nov 30): the call and its transcript, in the visit's own window, while Snapshot and
// Orders stay in the panel beside the chart. Joining a visit opens the window by itself.
let visitPane = null;
const visitSplit = () => Boolean(visitWindow && visitPane);
// What the call's controls look for may be in either window.
const visitFind = (selector) => visitPane?.querySelector?.(selector) ?? visitDock?.querySelector?.(selector) ?? null;
// The call's window opens at 70% of the screen's width and height, centred on it (Nov 30);
// the chart's window stays behind it.
const VISIT_WINDOW_SHARE = 0.7;
function visitWindowFeatures(screen = window.screen) {
  const room = { left: screen?.availLeft ?? 0, top: screen?.availTop ?? 0, width: screen?.availWidth || 1440, height: screen?.availHeight || 900 };
  const width = Math.round(room.width * VISIT_WINDOW_SHARE);
  const height = Math.round(room.height * VISIT_WINDOW_SHARE);
  return `popup,left=${room.left + Math.round((room.width - width) / 2)},top=${room.top + Math.round((room.height - height) / 2)},width=${width},height=${height}`;
}
// `?voice=grok` opens visits with the earlier Grok voice instead of GPT Live.
const VISIT_VOICE = /[?&]voice=grok(&|$)/.test(typeof window === 'undefined' ? '' : window.location?.search ?? '') ? 'grok' : 'live';

function visitUnderWay() {
  return ['connecting', 'live'].includes(visitCall?.snapshot().phase);
}

function closeVisitSheet() {
  const opener = state.visitSheet;
  state.visitSheet = null;
  resetVisitSheet();
  render();
  if (opener) document.querySelector(`[data-visit="${opener}"]`)?.focus?.();
}

function clinicianLabel() {
  const physician = state.workspacePreview?.physician ?? null;
  return physician ? `Dr. ${physician.familyName}` : 'Clinician';
}

// The pharmacy on file for the visit's patient, and the others a prescription can go to.
function visitPharmacies() {
  return { onFile: visitEncounter?.onFile ?? null, choices: state.workspacePreview?.pharmacyDirectory ?? [] };
}

// The visit's patient's allergies, for the prescription form beside the call: read from the
// chart while a prescription is written, and kept for when the chart shows someone else.
let visitAllergies = null;
function visitAllergyRecord() {
  if (!visitRx || !visitEncounter) return null;
  const patientId = visitEncounter.patientId;
  if (state.activePatientId === patientId && state.activeCase) {
    const record = visitRecordOf(patientId);
    const history = JSON.stringify(record?.patient_history ?? []);
    if (visitAllergies?.patientId !== patientId || visitAllergies.case !== state.activeCase || visitAllergies.history !== history) {
      visitAllergies = { patientId, case: state.activeCase, history, allergies: allergyRecord(adaptPhysicianCase(state.activeCase), record) };
    }
  }
  return visitAllergies?.patientId === patientId ? visitAllergies.allergies : null;
}

// The visit's patient's home address and mobile number, for a test mailed to them.
const visitHome = () => (visitEncounter ? state.workspacePreview?.patientContacts?.[visitEncounter.patientId] ?? null : null);

function visitDockOptions(call) {
  const physician = state.workspacePreview?.physician ?? null;
  const parts = visitEncounter ? encounterParts(visitRecordOf(visitEncounter.patientId), visitEncounter.encounterId) : null;
  return {
    esc,
    elapsed: call.startedAt ? (Date.now() - call.startedAt) / 1000 : 0,
    clinicianLabel: clinicianLabel(),
    clinicianInitials: physician ? `${physician.givenName?.[0] ?? ''}${physician.familyName[0]}` : '',
    poppedOut: Boolean(visitWindow),
    windowOpening: Boolean(openingVisitWindow),
    windowProblem: visitWindowProblem,
    title: visitEncounter?.title ?? visitTest?.title ?? '',
    planned: visitEncounter?.planned ?? visitTest?.planned ?? null,
    orders: parts?.orders ?? [],
    rx: visitRx,
    order: visitOrder,
    pharmacies: visitPharmacies(),
    allergies: visitAllergyRecord(),
    home: visitHome(),
    endAsk: visitEndAsk && call.phase === 'live',
    rejoin: call.phase === 'ended' && visitRejoinable(),
    recordTab: visitSplit() ? 'orders' : !visitStaged(call) && visitRecordTab === 'snapshot' ? 'transcript' : visitRecordTab,
    snapshot: visitSnapshot,
    panelOpen: !visitStaged(call) || visitPanelOpen,
    mini: visitStaged(call) && visitChartOpen,
    split: visitSplit(),
    staged: visitStaged(call),
    place: visitSplit() ? 'side' : ''
  };
}

// The visit takes the stage while it is set up, connecting or live in this window (Nov 30): the
// patient's picture fills the work area beside the rail, with the panel at its right. Gone to the
// chart, it is a small player over the chart. In its own window, or once it has ended, the panel
// is laid out as before.
// Since the call opens in its own window (Nov 30), the stage is off: a call in this window
// (its window closed, or a browser that blocks it) is the compact panel beside the chart,
// with Snapshot, Transcript and Orders. VISIT_STAGE brings the stage back.
const VISIT_STAGE = false;
function visitStaged(call) {
  return VISIT_STAGE && Boolean(visitDock) && !visitWindow && call?.phase !== 'ended';
}
function applyVisitStage(call) {
  const staged = visitStaged(call);
  visitDock?.classList?.toggle('is-stage', staged);
  visitDock?.classList?.toggle('is-split', visitSplit());
  visitDock?.classList?.toggle('is-mini', staged && visitChartOpen);
  const shell = document.querySelector?.('.dashboard-shell');
  shell?.classList?.toggle('visit-staged', staged);
  shell?.classList?.toggle('visit-mini', staged && visitChartOpen);
}
function readVisitSnapshot() {
  try {
    if (!visitEncounter || !state.activeCase || state.activePatientId !== visitEncounter.patientId) return;
    visitSnapshot = visitSnapshotHTML(adaptPhysicianCase(state.activeCase), { ...state, visitRecord: visitRecordOf(state.activePatientId) });
  } catch {}
}

// A tab of the record chosen. The transcript, shown again, opens at its newest line, so it
// keeps following the conversation.
function chooseVisitTab(tab, { focus = false } = {}) {
  visitRecordTab = recordTabOf(tab);
  visitPanelOpen = true;
  drawVisitDock();
  if (visitRecordTab === 'transcript') {
    const transcript = visitFind('[data-visit-region="transcript"]');
    if (transcript) transcript.scrollTop = transcript.scrollHeight;
  }
  if (focus) visitDock?.querySelector(`[data-visit-tab="${visitRecordTab}"]`)?.focus?.();
}

// The tabs take the arrow keys as the chart's tabs do: Left and Right move between them,
// Home and End go to the first and the last.
function onVisitDockKey(event) {
  const tab = event.target?.closest?.('[data-visit-tab]');
  if (!tab || !visitCall) return;
  // The tabs shown: Snapshot is the stage's alone (VISIT_RECORD_TABS lists every one).
  const shown = [...(tab.parentElement?.querySelectorAll?.('[data-visit-tab]') ?? [])].map((button) => button.dataset.visitTab).filter((id) => VISIT_RECORD_TABS.includes(id));
  const at = shown.indexOf(tab.dataset.visitTab);
  const next = event.key === 'ArrowRight' ? (at + 1) % shown.length
    : event.key === 'ArrowLeft' ? (at - 1 + shown.length) % shown.length
      : event.key === 'Home' ? 0
        : event.key === 'End' ? shown.length - 1 : null;
  if (next == null) return;
  event.preventDefault();
  chooseVisitTab(shown[next], { focus: true });
}

// An ended visit can be joined again, in the same encounter, while its note is not signed
// and its time has not passed (canRejoin, encounterRecord.js).
function visitRejoinable(now = new Date()) {
  if (!visitEncounter?.date) return false;
  const end = visitEnd({ date: visitEncounter.date, time: visitEncounter.planned?.time, duration_min: visitEncounter.planned?.minutes });
  return Boolean(end && end > now) && canRejoin(visitRecordOf(visitEncounter.patientId), visitEncounter.encounterId);
}

function rejoinVisit() {
  const visitId = visitEncounter?.encounterId;
  if (!visitId || !visitRejoinable()) return;
  closeVisit();
  void joinVisit(visitId);
}

function drawVisitDock() {
  if (!visitCall || !visitDock) return;
  const call = visitCall.snapshot();
  if (call.phase !== 'live') visitEndAsk = false;
  // A window the physician closed has already handed the visit back; this catches the
  // case where it went away without saying so.
  if (visitWindow?.closed) dockVisit();
  applyVisitStage(call);
  const options = visitDockOptions(call);
  const elapsed = options.elapsed;
  applyVisitDock(visitDock, call, options);
  if (visitPane) applyVisitDock(visitPane, call, { ...options, recordTab: 'transcript', panelOpen: true, place: 'window' });
  if (visitAway) {
    const label = visitAwayLabel(call, elapsed);
    const show = visitAway.querySelector('[data-show-visit]');
    if (show.textContent !== label) show.textContent = label;
  }
  const self = visitFind('[data-visit-self]');
  if (self && self.srcObject !== (call.camera ?? null)) {
    self.srcObject = call.camera ?? null;
    self.play?.()?.catch?.(() => {});
  }
  visitDock.toggleAttribute('data-camera', Boolean(call.camera));
  visitPane?.toggleAttribute('data-camera', Boolean(call.camera));
  // While she checks, the bar under her picture moves with her voice.
  const listening = call.phase === 'checking' ? call.microphone ?? null : null;
  if (visitMeter?.stream !== listening) {
    visitMeter?.stop();
    visitMeter = listening ? { stream: listening, stop: micLevelMeter(listening, { onLevel: showVisitLevel }) } : null;
  }
}

function showVisitLevel(level) {
  for (const panel of [visitDock, visitPane]) panel?.style?.setProperty('--visit-level', level.toFixed(2));
  const meter = visitFind('[data-visit-level]');
  const now = String(Math.round(level * 10) * 10);
  if (meter && meter.getAttribute('aria-valuenow') !== now) meter.setAttribute('aria-valuenow', now);
}

// Where the transcript stands: following the conversation, or where she scrolled back to.
// Each redraw of the chart puts the panel back in the page, and a moved element loses its
// scroll, so where it stood is kept as she scrolls and put back once the panel is in place.
let visitTranscriptAt = { following: true, top: 0 };
function watchVisitTranscript(dock, { keep = false } = {}) {
  if (!keep) visitTranscriptAt = { following: true, top: 0 };
  dock.addEventListener('scroll', (event) => {
    const said = event.target;
    if (!said?.matches?.('[data-visit-region="transcript"]') || !said.isConnected || !said.clientHeight) return;
    visitTranscriptAt = { following: said.scrollHeight - said.scrollTop - said.clientHeight < 48, top: said.scrollTop };
  }, true);
}
function restoreVisitTranscript() {
  const said = visitFind('[data-visit-region="transcript"]');
  if (said) said.scrollTop = visitTranscriptAt.following ? said.scrollHeight : visitTranscriptAt.top;
}

function mountVisitDock() {
  const shell = document.querySelector?.('.dashboard-shell');
  if (!visitCall || !visitDock || !shell) return;
  // While the call is in its own window, Snapshot and Orders stay beside the chart.
  shell.classList.add('has-visit');
  shell.append(visitDock);
  readVisitSnapshot();
  markVisitWide();
  drawVisitDock();
  restoreVisitTranscript();
  visitFind('[data-visit-self]')?.play?.()?.catch?.(() => {});
  mountSideDivider();
}

function visitAwayLabel(call, elapsed) {
  const clock = call.phase === 'live' ? ` · ${formatElapsed(elapsed)}` : '';
  return `Visit with ${call.patientName}${clock}`;
}

// Lift the visit into a window of its own. The panel is the same element, moved, so the
// call, the camera and the transcript carry on untouched.
function popOutVisit() {
  if (!visitCall || !visitDock || visitWindow || openingVisitWindow) return;
  visitWindowProblem = '';
  const url = new URL('./visit-window.html', document.baseURI);
  if (new URLSearchParams(window.location.search).get('fixture') === '1') url.searchParams.set('fixture', '1');
  const opened = window.open(url.href, '_blank', visitWindowFeatures());
  if (opened) {
    openingVisitWindow = opened;
    window.addEventListener('message', receiveVisitWindow);
    visitWindowTimer = window.setTimeout(() => {
      clearOpeningVisitWindow(true);
      visitWindowProblem = 'The new window could not connect. Your visit is still here.';
      drawVisitDock();
    }, 8000);
  } else {
    visitWindowProblem = 'Allow pop-ups for this dashboard to open the visit in a new window.';
  }
  drawVisitDock();
}

function clearOpeningVisitWindow(closeWindow) {
  if (!openingVisitWindow) return;
  const opened = openingVisitWindow;
  openingVisitWindow = null;
  window.clearTimeout(visitWindowTimer);
  visitWindowTimer = null;
  window.removeEventListener('message', receiveVisitWindow);
  if (closeWindow) opened.close();
}

function receiveVisitWindow(event) {
  const opened = openingVisitWindow;
  if (!opened || event.source !== opened || event.origin !== window.location.origin || event.data !== 'aleron-visit-window-ready') return;
  let page;
  try { page = opened.document; } catch { return; }
  const waiting = page?.querySelector('[data-visit-window-status]');
  if (!waiting || !visitDock || !visitCall) return;
  const call = visitCall.snapshot();
  page.title = `${call.patientName} · ${visitEncounter?.title || call.visitType}`;
  page.documentElement.className = document.documentElement.className;
  for (const sheet of document.querySelectorAll('link[rel="stylesheet"]')) {
    if (![...page.styleSheets].some((loaded) => loaded.href === sheet.href)) page.head.append(sheet.cloneNode(true));
  }
  // The call (the picture, its controls, the scribe's line) and the transcript move into the
  // window under a head of their own; Snapshot and Orders stay in the panel beside the chart.
  // A visit without a record (the test visit with Aleron's team) moves whole, as before.
  clearOpeningVisitWindow(false);
  visitWindow = opened;
  if (visitTest) {
    waiting.replaceWith(visitDock);
  } else {
    visitPane = page.createElement('aside');
    visitPane.className = 'visit-dock visit-pane';
    visitPane.innerHTML = VISIT_PANE_SKELETON;
    listenToVisitPanel(visitPane);
    watchVisitTranscript(visitPane, { keep: true });
    visitPane.insertBefore(visitDock.querySelector('.visit-call'), visitPane.querySelector('.visit-record'));
    visitPane.querySelector('.visit-record').append(visitDock.querySelector('.visit-part-transcript'));
    waiting.replaceWith(visitPane);
  }
  markVisitWide();
  restoreVisitTranscript();
  opened.addEventListener('pagehide', () => {
    if (visitWindow === opened) dockVisit();
  }, { once: true });
  if (visitTest) {
    visitAway = document.createElement('div');
    visitAway.className = 'visit-away';
    visitAway.innerHTML = '<button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-show-visit></button><button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-return-visit></button>';
    visitAway.querySelector('[data-show-visit]').addEventListener('click', () => visitWindow?.focus());
    const bringBack = visitAway.querySelector('[data-return-visit]');
    bringBack.textContent = 'Return to dashboard';
    bringBack.addEventListener('click', dockVisit);
    document.body.append(visitAway);
    document.querySelector('.dashboard-shell')?.classList.remove('has-visit');
  } else {
    mountVisitDock();
  }
  drawVisitDock();
  visitFind('[data-visit-self]')?.play?.()?.catch?.(() => {});
  mountSideDivider();
}

// The call's parts, put back in the panel where they came from: the call after the head,
// the transcript between Snapshot and Orders.
function takeBackVisitPane() {
  const pane = visitPane;
  visitPane = null;
  if (!pane || !visitDock) return;
  const call = pane.querySelector('.visit-call');
  if (call) visitDock.querySelector('.visit-head')?.after(call);
  const transcript = pane.querySelector('.visit-part-transcript');
  if (transcript) visitDock.querySelector('.visit-part-orders')?.before(transcript);
  pane.remove();
}

function dockVisit() {
  const opened = visitWindow;
  if (!opened) return;
  visitWindow = null;
  visitAway?.remove();
  visitAway = null;
  takeBackVisitPane();
  mountVisitDock();
  try { opened.close(); } catch {}
}

// The summary as its fields hold it now: the parts as the one text the record keeps.
function summaryDraftOf(editor) {
  return summaryText(Object.fromEntries([...editor.querySelectorAll('[data-summary-part]')].map((field) => [field.dataset.summaryPart, field.value])));
}

function updateIncludedOrders(editor, value) {
  editor.querySelectorAll('[data-summary-order]').forEach((button) => {
    const included = value.includes(button.closest('li').querySelector('.rec-text').textContent);
    button.disabled = included;
    button.textContent = included ? 'Included' : 'Include';
  });
}

function closeVisit() {
  clearOpeningVisitWindow(true);
  visitWindowProblem = '';
  if (visitClock) window.clearInterval(visitClock);
  visitClock = null;
  visitMeter?.stop();
  visitMeter = null;
  visitEndAsk = false;
  visitWidth?.disconnect();
  visitWidth = null;
  void visitCall?.end();
  const opened = visitWindow;
  visitWindow = null;
  visitAway?.remove();
  visitAway = null;
  visitPane?.remove();
  visitPane = null;
  visitDock?.remove();
  try { opened?.close(); } catch {}
  // Ended from the call's window, the chart's window comes forward with the wrap-up.
  if (opened) try { window.focus(); } catch {}
  document.querySelector?.('.dashboard-shell')?.classList.remove('has-visit');
  visitCall = null;
  visitDock = null;
  visitEncounter = null;
  visitRx = null;
  visitOrder = null;
  planStepRow = null;
  visitTest = null;
  visitPanelOpen = false;
  visitChartOpen = false;
  visitSnapshot = '';
  document.querySelector?.('.dashboard-shell')?.classList.remove('visit-staged', 'visit-mini');
  mountSideDivider();
  restoreRailAfterVisit();
  // The Snapshot leaves Patient Data with the visit: the chart open on it goes to the first section.
  if (state.selectedPatientDataView === SNAPSHOT_VIEW) {
    state.selectedPatientDataView = FIRST_PATIENT_DATA_VIEW;
    if (document.querySelector?.('[data-patient-data-panel="snapshot"]')) render();
  }
}

// What a visit leaves in the chart, kept on this device one record per patient: the
// encounter, its transcript, the orders signed in it and its note, with the record system's
// history (recordOnFile.js). See encounterRecord.js for how they relate.
function visitRecordOf(patientId) {
  const preview = state.workspacePreview;
  return visitRecordOnFile({ preview, kept: readRecord(recordStorage(), patientId), patientId, now: Date.now(), signer: physicianDisplayName(preview?.physician) });
}

// Who signs what is signed here: the physician signed in.
function noteSigner() {
  return physicianDisplayName(state.workspacePreview?.physician) || null;
}

function keepVisitRecord(record) {
  const kept = writeRecord(recordStorage(), record);
  tellService(record?.patient_id);
  return kept;
}

// The schedule as it stands: a visit the physician has held and ended is over, whatever
// the clock says, so nothing offers to join it or counts down to it again. The inbox comes
// from each chart's record: every note left to sign (not one of a visit still in
// progress), saying the orders whose documentation it is and the results it read, and
// every result back that no note has read.
function schedule(preview = state.workspacePreview, recordOf = visitRecordOf) {
  if (!preview) return preview;
  const records = new Map();
  const recordFor = (patientId) => {
    if (!records.has(patientId)) records.set(patientId, recordOf(patientId));
    return records.get(patientId);
  };
  // The test visit with Aleron's team has no chart: it stands as its booking says.
  const patients = [...new Set([...preview.visits.filter((visit) => !visit.team).map((visit) => visit.patient_id), ...(state.queue ?? []).map((task) => task.patient_id)])];
  const unsigned = patients.flatMap((patientId) => [
    ...unsignedNotes(recordFor(patientId), Date.now()).map((parts) => ({
      item_id: `note:${parts.note.note_id}`,
      patient_id: patientId,
      kind: 'unsigned_note',
      summary: noteToSignSummary(parts),
      received: localDay(parts.encounter?.ended_at ?? parts.note.created_at),
      open_tab: 'notes',
      open_view: parts.note.note_id
    })),
    ...visitSummaries(recordFor(patientId)).filter(({ note, encounter }) =>
      encounterWrapUp(encounter, note).summaryPending).map(({ note, encounter }) => ({
      item_id: `summary:${note.note_id}`, patient_id: patientId, kind: 'visit_summary',
      summary: 'After-visit summary to send', received: localDay(encounter.ended_at),
      open_tab: 'encounters', open_view: encounter.encounter_id
    })),
    ...resultsToRead(recordFor(patientId)).map((order) => ({
      item_id: `result:${order.order_id}`,
      patient_id: patientId,
      kind: 'result',
      summary: `${order.what} resulted`,
      received: localDay(order.status_at),
      open_tab: 'orders',
      open_view: order.order_id
    }))
  ]).filter((item) => item.received);
  // Where each visit stands, from its encounter when it has one (see visitState).
  const now = new Date();
  // The test visit keeps no encounter: while its call is under way it is in progress.
  const testUnderWay = visitCall?.snapshot().kind === 'test' && visitUnderWay();
  const status = (visit) => (visit.team ? (testUnderWay ? 'in_progress' : visit.status) : visitState(visit, recordFor(visit.patient_id).encounters.find((encounter) => encounter.encounter_id === visit.visit_id) ?? null, now));
  if (!unsigned.length && preview.visits.every((visit) => status(visit) === visit.status)) return preview;
  return {
    ...preview,
    visits: preview.visits.map((visit) => {
      const stands = status(visit);
      // A visit ended early whose note is not signed can be rejoined while its time lasts.
      const rejoin = !visit.team && stands === 'completed' && visitEnd(visit) > now && canRejoin(recordFor(visit.patient_id), visit.visit_id);
      return stands === visit.status && !rejoin ? visit : { ...visit, status: stands, ...(rejoin ? { rejoin: true } : {}) };
    }),
    inbox: [...preview.inbox, ...unsigned]
  };
}

function localDay(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

// What Kara's typed conversation in the chart is given of what was done here: the encounters,
// notes, orders, history and plans going in, and the chart's Plan as the page shows it.
function encounterRecordForKara() {
  if (!state.activePatientId || !state.activeCase) return null;
  const record = visitRecordOf(state.activePatientId);
  const plan = planForKara(adaptPhysicianCase(state.activeCase), { ...state, visitRecord: record });
  return recordForKara(record, { plans: true, plan });
}

// Keeps the visit's record as the call goes: the encounter once it connects, the
// transcript as lines are finished, the scribe's drafts, and the end. It holds its own
// encounter, so a draft that arrives after the panel is closed is still kept.
function keepVisit(call, held) {
  let record = null;
  const load = () => (record ??= visitRecordOf(held.patientId));
  try {
    if (!held.begun) {
      if (call.phase !== 'live') return;
      // A visit rejoined carries on in its own encounter, in progress again.
      if (held.resume) record = resumeEncounter(load(), held.visit.visit_id, Date.now());
      record = beginEncounter(load(), held.visit, call.startedAt ?? Date.now(), { scribed: call.scribe !== false });
      held.begun = true;
      // A visit whose encounter already ended is not reopened, and this call writes nothing
      // over what it left.
      held.closed = record.encounters.find((encounter) => encounter.encounter_id === held.visit.visit_id)?.status !== 'in_progress';
    }
    if (held.closed) return;
    const scribed = call.scribe !== false;
    const finished = call.lines.filter((line) => line.final).length;
    if (scribed && finished !== held.lines) {
      record = saveTranscript(load(), held.visit.visit_id, call.lines);
      held.lines = finished;
    }
    if (call.note && call.note.draft !== held.draft) {
      record = saveScribeDraft(load(), held.visit.visit_id, call.note.sections, Date.now(), { summary: call.note.summary });
      held.draft = call.note.draft;
    }
    if (call.phase === 'ended' && !held.ended) {
      const talked = call.startedAt && call.endedAt ? (call.endedAt - call.startedAt) / 1000 : null;
      record = endEncounter(scribed ? saveTranscript(load(), held.visit.visit_id, call.lines) : load(), held.visit.visit_id, call.endedAt ?? Date.now(), { talked });
      held.ended = true;
    }
  } catch {}
  if (!record) return;
  keepVisitRecord(record);
  if (state.patientDirectoryOpen || state.activePatientId !== held.patientId || !['encounters', 'notes', 'orders'].includes(state.activeTab)) return;
  // The chart shows the visit's record as it is kept. While the physician is in the note or
  // its summary, nothing is redrawn under them: a later draft from the scribe fills a note,
  // or a summary, they have not changed, field by field, in place.
  const writing = document.activeElement?.closest?.('.vr-note, .rec-summary');
  if (!writing) {
    render();
    return;
  }
  const page = writing;
  const note = encounterParts(record, held.visit.visit_id)?.note;
  if (!note || (page.dataset.note ?? page.dataset.noteSummaryOf) !== note.note_id) return;
  if (!note.edited && note.status === 'draft') {
    const field = page.querySelector('[data-note-text]');
    if (field && noteFieldText(field) !== noteText(note)) field.innerHTML = noteLinesHTML(noteText(note), esc);
  }
  const summary = page.querySelector('[data-summary-part]');
  if (summary && !note.summary?.edited && !note.summary?.released_at && summaryDraftOf(page) !== summaryText(summaryParts(note.summary?.text))) {
    const parts = summaryParts(note.summary?.text);
    for (const field of page.querySelectorAll('[data-summary-part]')) field.value = parts[field.dataset.summaryPart] ?? '';
    const line = page.querySelector('.summary-draft .rec-signed-line');
    if (line) line.textContent = summaryDraftOf(page) ? SCRIBE_DRAFT_LABEL : 'Draft';
    updateIncludedOrders(page, summaryDraftOf(page));
  }
  const release = page.querySelector('[data-summary-release]');
  if (summary && release) release.disabled = !summaryDraftOf(page);
}

// New order in the visit's panel: a kind chosen under "+ New order" opens its form in the
// panel's Orders, as a kind chosen in the chart's Orders opens it in the place of the open
// order.
function openVisitOrder(kind) {
  planStepRow = null;
  visitRx = kind === 'Prescription' ? { draft: prescriptionDraft('', { pharmacy: visitEncounter?.pharmacy ?? null }), problem: '' } : null;
  visitOrder = kind === 'Prescription' ? null : { draft: orderDraft(kind), problem: '' };
  // An order started anywhere in the visit is written in the Orders tab, which then shows.
  visitRecordTab = 'orders';
  visitPanelOpen = true;
  drawVisitDock();
  visitDock.querySelector(kind === 'Prescription' ? '[data-rx-medication]' : '[data-order-item]')?.focus?.();
}

// A genetics card's step, with this patient's visit under way: the step's order, filled in
// (geneticFindings.js), opens in the visit's Orders tab as New order's would, and a
// prescription goes to the pharmacy the visit holds.
function openVisitStepOrder({ kind, draft }) {
  visitRx = kind === 'Prescription' ? { draft: { ...draft, pharmacy: draft.pharmacy ?? visitEncounter?.pharmacy ?? null }, problem: '' } : null;
  visitOrder = kind === 'Prescription' ? null : { draft, problem: '' };
  visitRecordTab = 'orders';
  drawVisitDock();
  visitDock.querySelector(kind === 'Prescription' ? '[data-rx-medication]' : '[data-order-item]')?.focus?.();
}

// The way back to New order once an order is signed: its line, closed.
const focusVisitNewOrder = () => visitDock?.querySelector('.visit-orders .side-rail-new')?.focus?.();

// The prescription being written in the visit's panel. Typing changes it without redrawing
// the form; a new medication or strength redraws it with that one's usual directions.
function onVisitDockInput(event) {
  if (event.target?.matches?.('[data-search-input]')) return;
  // New order (Dec 1): the kind chosen in its select opens that order's form.
  if (event.target?.matches?.('[data-order-new-select]')) {
    if (event.type === 'change' && event.target.value) openVisitOrder(event.target.value);
    return;
  }
  const orderForm = event.target?.closest?.('[data-order-form]');
  if (orderForm) {
    if (!visitOrder || !visitCall) return;
    const choice = event.target.tagName === 'SELECT';
    if (choice && event.type !== 'change') return;
    visitOrder = { ...visitOrder, draft: readOrderForm(orderForm, visitOrder.draft, { home: visitHome() }) };
    // A choice redraws the form, since it can change what the form offers; typing does not.
    if (choice) {
      const name = event.target.name;
      drawVisitDock();
      visitDock.querySelector(`[name="${name}"]`)?.focus?.();
      return;
    }
    const orders = visitDock.querySelector('[data-visit-region="orders"]');
    if (orders) orders.__visitHTML = visitDockRegions(visitCall.snapshot(), visitDockOptions(visitCall.snapshot())).orders;
    return;
  }
  const form = event.target?.closest?.('[data-rx-form]');
  if (!form || !visitRx || !visitCall) return;
  if (event.type === 'input' && event.target.tagName === 'SELECT') return;
  const name = event.target.name;
  const redraw = event.type === 'change' && (name === 'medication_id' || name === 'strength' || name === 'pharmacy');
  visitRx = { ...visitRx, draft: readPrescriptionForm(form, visitRx.draft, event.type === 'change' ? name : null, visitPharmacies()) };
  if (redraw) {
    drawVisitDock();
    visitDock.querySelector(`[name="${name}"]`)?.focus?.();
    return;
  }
  const orders = visitDock.querySelector('[data-visit-region="orders"]');
  if (orders) orders.__visitHTML = visitDockRegions(visitCall.snapshot(), visitDockOptions(visitCall.snapshot())).orders;
}

// A search field in the visit's panel: typing changes only its list, and the region's
// record of what it drew is brought up to date so the next redraw leaves it alone; a choice
// is read as a choice from a short list is, and redraws the form.
function onVisitDockSearch(event) {
  visitSearched(searchFieldEvent(event), event.target?.closest?.('form'));
}

function visitSearched(action, form) {
  if (!action || !form || !visitCall) return;
  const isOrder = form.matches('[data-order-form]');
  if (isOrder ? !visitOrder : !visitRx) return;
  const changed = action.kind === 'list' ? null : action.field;
  if (isOrder) visitOrder = { ...visitOrder, draft: readOrderForm(form, visitOrder.draft, { home: visitHome() }), problem: changed ? '' : visitOrder.problem };
  else visitRx = { ...visitRx, draft: readPrescriptionForm(form, visitRx.draft, changed, visitPharmacies()), problem: changed ? '' : visitRx.problem };
  if (changed) {
    drawVisitDock();
    focusField(visitDock, `${action.field}_search`);
    return;
  }
  const html = visitDockRegions(visitCall.snapshot(), visitDockOptions(visitCall.snapshot())).orders;
  patchSearchField(form, action.field, html);
  const orders = visitDock.querySelector('[data-visit-region="orders"]');
  if (orders) orders.__visitHTML = html;
}

// The field a redraw hands the focus back to; a search box with its caret at the end.
function focusField(root, name) {
  const field = root?.querySelector?.(`[name="${name}"]`);
  if (!field) return;
  field.focus?.({ preventScroll: true });
  if (field.matches?.('[data-search-input]')) {
    try {
      field.setSelectionRange(field.value.length, field.value.length);
    } catch {}
  }
}

function onVisitDockSubmit(event) {
  const orderForm = event.target?.closest?.('[data-order-form]');
  if (orderForm) {
    event.preventDefault();
    if (!visitOrder || !visitEncounter) return;
    const draft = readOrderForm(orderForm, visitOrder.draft, { home: visitHome() });
    try {
      const { record, orders } = signOrders(visitRecordOf(visitEncounter.patientId), visitEncounter.encounterId, draft, Date.now(), noteSigner());
      keepVisitRecord(acceptedInVisit(record, orders));
      visitCall?.ordersChanged?.();
      visitOrder = null;
      drawVisitDock();
      if (!state.patientDirectoryOpen && state.activePatientId === visitEncounter.patientId) render();
      focusVisitNewOrder();
    } catch (error) {
      visitOrder = { draft, problem: error.message };
      drawVisitDock();
    }
    return;
  }
  const form = event.target?.closest?.('[data-rx-form]');
  if (!form) return;
  event.preventDefault();
  if (!visitRx || !visitEncounter) return;
  const draft = readPrescriptionForm(form, visitRx.draft, null, visitPharmacies());
  try {
    const { record, order } = signPrescription(visitRecordOf(visitEncounter.patientId), visitEncounter.encounterId, draft, Date.now(), noteSigner());
    keepVisitRecord(acceptedInVisit(record, [order]));
    visitCall?.ordersChanged?.();
    if (draft.pharmacy) visitEncounter.pharmacy = draft.pharmacy;
    visitRx = null;
    drawVisitDock();
    if (!state.patientDirectoryOpen && state.activePatientId === visitEncounter.patientId) render();
    focusVisitNewOrder();
  } catch (error) {
    visitRx = { draft, problem: error.message };
    drawVisitDock();
  }
}

// After the visit, its note, opened when the encounter began, in the chart's Notes. The
// panel closes; the encounter, its transcript and its orders are kept.
async function writeVisitNote() {
  if (!visitEncounter) return;
  const { patientId, encounterId } = visitEncounter;
  let note;
  try {
    const started = startNote(visitRecordOf(patientId), encounterId);
    keepVisitRecord(started.record);
    note = started.note;
  } catch {
    return;
  }
  closeVisit();
  state.recordSelection = { ...state.recordSelection, notes: note.note_id };
  state.visitRecordProblem = '';
  if (state.activePatientId !== patientId || state.patientDirectoryOpen) {
    await openPatient(patientId, 'notes', note.note_id);
    state.recordSelection = { notes: note.note_id };
  } else {
    state.activeTab = 'notes';
    state.noteKind = 'all';
  }
  state.encounterPane = null;
  render();
  queueMicrotask(() => document.querySelector('.vr-note :is([data-note-text], textarea)')?.focus?.());
}

// The visit's window does not outlive the page that owns the call.
if (typeof window !== 'undefined') window.addEventListener?.('pagehide', () => {
  clearOpeningVisitWindow(true);
  try { visitWindow?.close(); } catch {}
});

// The countdown and the alert, so reading before a visit does not run into it. Every
// second each visit clock on screen is redrawn in place. As a visit comes within its
// alert's minutes, and again as it starts, an alert reaches the physician wherever they
// are in the app, until they dismiss it or go into the visit. It is not shown while a
// visit is under way or the session is locked.
let visitAlertBox = null;
let visitAlertShown = '';
let visitTicker = null;
const alertsDismissed = new Map();

function patientNameFor(patientId) {
  const task = (state.queue ?? []).find((candidate) => candidate.patient_id === patientId);
  return String(task?.display_name ?? 'Patient');
}

function removeVisitAlert() {
  visitAlertBox?.remove();
  visitAlertBox = null;
  visitAlertShown = '';
  if (typeof document !== 'undefined') holdVisitAlertRoom(document.documentElement, { shown: false });
}

function drawVisitAlert(now = new Date(), preview = schedule()) {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function' || !document.body) return;
  const quiet = !preview || (sessionChromeActive() && state.session !== 'active') || visitUnderWay() || visitCall?.snapshot().phase === 'checking';
  const visit = quiet ? null : alertVisit(preview, now, alertsDismissed);
  // Where the page has a rail, the visit is a row in it, not a strip across the top (Jason,
  // Nov 25). The strip stays for a page without a rail.
  const slots = [...document.querySelectorAll('[data-rail-visit-slot]')];
  if (slots.length) {
    removeVisitAlert();
    for (const slot of slots) drawRailVisit(slot, visit, now);
    return;
  }
  if (!visit) {
    removeVisitAlert();
    return;
  }
  // Redrawn only when it is about another visit or another moment of it, so a control
  // in it keeps its focus while the countdown runs.
  const shown = `${visit.visit_id}:${visitCountdown(visit, now).phase}:${patientWaiting(visit, now)}`;
  if (shown !== visitAlertShown || !visitAlertBox?.isConnected) {
    if (!visitAlertBox) {
      visitAlertBox = document.createElement('div');
      visitAlertBox.className = 'visit-alert-place';
      visitAlertBox.addEventListener('click', onVisitAlertClick);
    }
    visitAlertBox.innerHTML = visitAlertView({ visit, patientName: visit.team ? visit.who : patientNameFor(visit.patient_id), now }, { esc });
    visitAlertShown = shown;
    if (!visitAlertBox.isConnected) document.body.append(visitAlertBox);
  }
  // The page keeps room for the strip the alert sits in, measured each time it is checked so a
  // late font or a new line of type is followed. Setting the same height again changes nothing.
  holdVisitAlertRoom(document.documentElement, { shown: true, height: visitAlertBox.offsetHeight });
}

// The rail's row: rebuilt only when it is about another visit or another moment of it, its
// status rewritten in place each second. In the patient's own chart it stands in for the
// chart's own Join visit row (styles.css).
function drawRailVisit(slot, visit, now) {
  const here = Boolean(visit) && slot.dataset.railVisitSlot === visit.patient_id;
  const shown = visit ? `${visit.visit_id}:${visitCountdown(visit, now).phase}:${patientWaiting(visit, now)}:${here}` : '';
  if (slot.dataset.shown !== shown) {
    slot.innerHTML = visit ? railVisitAlertView({ visit, patientName: visit.team ? visit.who : patientNameFor(visit.patient_id), here, now, iconHTML: icon('journal') }, { esc }) : '';
    slot.dataset.shown = shown;
    slot.classList.toggle('is-shown', Boolean(visit));
  }
  const status = slot.querySelector('[data-rail-alert-status]');
  const words = visit ? railVisitStatus(visit, now) : '';
  if (status && status.textContent !== words) status.textContent = words;
}

// New order beside an ended visit, at any time (Dec 8): a button whose dropdown lists the kinds
// of order, and a kind chosen opens its form in the drawer over the visit; what she signs there
// is that visit's order. Listened to once, on the document, so it answers however the page was
// last drawn. (A native menu was tried first and did not open for her.)
function openCompanionOrder(kind, encounterId) {
  if (!kind || !encounterId) return;
  const pharmacy = state.workspacePreview?.pharmacies?.[state.activePatientId] ?? null;
  state.chartOrder = { kind, problem: '', draft: kind === 'Prescription' ? prescriptionDraft('', { pharmacy }) : orderDraft(kind), plan: { rowId: null, step: null, question: null, visit: encounterId, back: { kind: 'wrap', encounterId } } };
  state.orderChange = null;
  openWrapDrawer({ kind: 'order' });
  queueMicrotask(() => document.querySelector('.wrap-drawer .rec-new-order :is([data-search-input], select, input:not([type="hidden"]))')?.focus?.());
}
function showOrderKinds(button, open) {
  const list = document.getElementById(button.getAttribute('aria-controls'));
  if (!list) return;
  list.hidden = !open;
  button.setAttribute('aria-expanded', String(open));
  if (open) list.querySelector('button')?.focus?.();
}
function closeOrderKinds({ focus = false } = {}) {
  const toggle = document.querySelector('[data-companion-new-order][aria-expanded="true"]');
  if (!toggle) return;
  showOrderKinds(toggle, false);
  if (focus) toggle.focus();
}
if (typeof document !== 'undefined') {
  document.addEventListener?.('click', (event) => {
    const toggle = event.target?.closest?.('[data-companion-new-order]');
    if (toggle) {
      showOrderKinds(toggle, toggle.getAttribute('aria-expanded') !== 'true');
      return;
    }
    const kind = event.target?.closest?.('[data-companion-order-kind]');
    // A click anywhere else closes the dropdown, as a picked kind does.
    closeOrderKinds();
    if (kind) openCompanionOrder(kind.dataset.companionOrderKind, kind.closest('[data-companion-visit]')?.dataset.companionVisit ?? null);
  });
  document.addEventListener?.('keydown', (event) => {
    const menu = event.target?.closest?.('.companion-order-kinds');
    if (!menu) return;
    if (event.key === 'Escape') {
      closeOrderKinds({ focus: true });
      return;
    }
    const items = [...menu.querySelectorAll('[role="menuitem"]')];
    const at = items.indexOf(event.target);
    const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    items[(next + items.length) % items.length]?.focus();
  });
}

if (typeof document !== 'undefined') document.addEventListener?.('click', async (event) => {
  const button = event.target?.closest?.('[data-rail-visit-slot] [data-enc-alert-join]');
  if (!button) return;
  await joinVisit(button.dataset.encAlertJoin);
  drawVisitAlert();
});

async function onVisitAlertClick(event) {
  const button = event.target?.closest?.('button');
  if (!button) return;
  if (button.dataset.encAlertClose) {
    const visit = state.workspacePreview?.visits.find((candidate) => candidate.visit_id === button.dataset.encAlertClose);
    if (visit) alertsDismissed.set(visit.visit_id, visitCountdown(visit).phase);
    drawVisitAlert();
  } else if (button.dataset.encAlertJoin) {
    removeVisitAlert();
    await joinVisit(button.dataset.encAlertJoin);
    drawVisitAlert();
  }
}

// Each line that says a patient is waiting (patientWaiting) is shown or hidden in place
// with the clock, from the schedule as it stands, so it appears the moment they are.
function tickVisitClocks() {
  const now = new Date();
  const preview = schedule();
  const visits = new Map((state.workspacePreview?.visits ?? []).map((visit) => [visit.visit_id, visit]));
  const standing = new Map((preview?.visits ?? []).map((visit) => [visit.visit_id, visit]));
  const pages = [document, karaWindow?.document, visitWindow?.document].filter(Boolean);
  for (const page of pages) {
    for (const element of page.querySelectorAll('[data-enc-clock]')) {
      const visit = visits.get(element.dataset.encClock);
      const html = visit ? clockView(visit, now, { esc }) : '';
      if (element.outerHTML !== html) {
        if (html) element.outerHTML = html;
        else element.remove();
      }
    }
    for (const element of page.querySelectorAll('[data-enc-waiting]')) {
      const words = patientWaiting(standing.get(element.dataset.encWaiting), now) ? waitingWords(element.dataset.encWho ?? '') : '';
      if (element.textContent !== words) element.textContent = words;
      if (element.hidden !== !words) element.hidden = !words;
    }
  }
  drawVisitAlert(now, preview);
}

function startVisitTicker() {
  if (visitTicker || !state.workspacePreview || typeof setInterval !== 'function') return;
  visitTicker = setInterval(tickVisitClocks, 1000);
  visitTicker.unref?.();
}

// Kara's conversation can leave its tab, so the physician reads the chart while they
// talk: beside the chart, where it stays as they move through it, or in a window of its
// own for a second screen. As with the visit it is one element, moved between the two,
// and it sits outside the app's redraw, so what is half typed, where it is scrolled and
// where the cursor is all hold while the chart changes behind it. The conversation is in
// one place at a time: 'tab' (the default), 'beside' or 'window'.
let karaDock = null;
let karaWindow = null;
let karaDockDrawn = '';
const KARA_WINDOW_FEATURES = 'popup,width=560,height=820';
// A research source's window: wide enough to read a journal page, beside the app.
const RESEARCH_WINDOW_FEATURES = 'popup,width=1100,height=820';

// Every chart opens at the top of the rail, on Patient Data and its first section, for every
// patient, wherever Kara is (Jason, Nov 25: "Let's start at the top"; before, Assessment &
// Plan, Nov 20 and 21). The chart reads bottom up, from the member to the plan.
function chartFirstTab() {
  return 'patient-data';
}

// Where Kara is in a chart (Jason, Nov 21): the chart has no page of hers. She is closed
// ('tab', the name kept from when she had a page), beside the page that is open ('beside'), or
// in a window of her own ('window').
function karaOut() {
  return state.karaPlace === 'beside' || state.karaPlace === 'window';
}

// Kara AI on the rail: pressed, her panel opens beside the page that is open; pressed again,
// she closes. From her own window, the press brings her back beside the page.
function toggleKara() {
  if (state.karaPlace === 'window') {
    returnKara('beside');
    return;
  }
  if (state.karaPlace === 'beside') {
    closeKara();
    return;
  }
  openKaraBeside();
}

// Closing her: the panel goes, and with it what was on her line; the conversation stays with
// the chart, as it is, for the next time she opens. The focus stays on the rail's Kara AI.
function closeKara() {
  retireKaraDock();
  render();
  document.querySelector('[data-kara-toggle]')?.focus?.({ preventScroll: true });
}

// Where Kara's conversation is drawn just now: its panel while it is out, else the page.
function karaRoot() {
  return karaOut() && karaDock ? karaDock : document;
}

function retireKaraDock() {
  const opened = karaWindow;
  karaWindow = null;
  karaDock?.remove();
  karaDock = null;
  karaDockDrawn = '';
  state.karaPlace = 'tab';
  state.karaByTranscript = false;
  try { opened?.close(); } catch {}
}

function onKaraDockClick(event) {
  const button = event.target?.closest?.('button');
  if (!button) return;
  if (button.matches('[data-kara-popout]')) {
    if (karaWindow) returnKara('beside');
    else popOutKara();
  } else if (button.matches('[data-kara-close]')) {
    closeKara();
  } else if (button.matches('[data-kara-collapse]')) {
    foldKara(true);
  } else if (button.matches('[data-kara-expand]')) {
    foldKara(false);
  }
}

// The panel that holds the conversation beside the page, made once and kept while she is out.
function karaDockElement() {
  if (!karaDock) {
    karaDock = document.createElement('section');
    karaDock.className = 'kara-dock';
    karaDock.setAttribute('aria-label', 'Kara AI');
    karaDock.addEventListener('click', onKaraDockClick);
  }
  return karaDock;
}

// A line of a visit's transcript, quoted on Kara's line, with a line left under it for the
// question. What was already on her line stays, under the quote.
function quoteToKara(quote) {
  if (!quote || !state.aiWorkspace) return;
  if (!karaOut()) openKaraBeside();
  if (state.karaCollapsed && state.karaPlace === 'beside') foldKara(false);
  queueMicrotask(() => {
    const prompt = karaRoot().querySelector('#ai-prompt');
    if (!prompt || prompt.disabled) return;
    const begun = prompt.value.trim();
    prompt.value = `${quote}\n${begun ? `${begun}` : ''}`;
    fitAIPrompt(prompt);
    prompt.focus();
    const end = prompt.value.length;
    prompt.setSelectionRange?.(end, end);
    prompt.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

// Opens her beside the page that is open, on the conversation she last had with this chart,
// with the caret on her line.
function openKaraBeside({ focus = true } = {}) {
  if (!state.aiWorkspace) return;
  document.body.append(karaDockElement());
  state.karaPlace = 'beside';
  if (state.activeTab === 'aleron-ai') state.activeTab = chartFirstTab();
  render();
  revealAILatestTurn();
  if (focus && !state.karaCollapsed) focusAI('#ai-prompt');
}

// Folds her panel to its strip, or opens it again with the caret on her line.
function foldKara(collapsed) {
  state.karaCollapsed = collapsed;
  try { globalThis.localStorage?.setItem('aleron.physician.kara-collapsed.v1', collapsed ? '1' : '0'); } catch {}
  render();
  if (collapsed) karaDock?.querySelector('[data-kara-expand]')?.focus?.({ preventScroll: true });
  else {
    revealAILatestTurn();
    focusAI('#ai-prompt');
  }
}

// Lifts the panel into a window of its own. A browser that refuses the window leaves the
// conversation beside the chart.
function popOutKara() {
  if (!karaDock || karaWindow) return;
  const opened = window.open('', 'aleron-kara', KARA_WINDOW_FEATURES);
  if (!opened) return;
  const page = opened.document;
  page.open();
  page.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body class="kara-window"></body></html>');
  page.close();
  for (const sheet of document.querySelectorAll('link[rel="stylesheet"]')) {
    const link = page.createElement('link');
    link.rel = 'stylesheet';
    link.href = sheet.href;
    page.head.append(link);
  }
  karaWindow = opened;
  state.karaPlace = 'window';
  page.body.append(karaDock);
  // Closing the window puts the conversation back in its tab.
  opened.addEventListener('pagehide', () => {
    if (karaWindow === opened) returnKara('tab');
  });
  render();
  revealAILatestTurn();
}

// Brings the conversation back beside the page from its window, or closes it ('tab').
function returnKara(place) {
  const opened = karaWindow;
  karaWindow = null;
  if (place === 'beside' && karaDock) {
    state.karaPlace = 'beside';
    document.body.append(karaDock);
  } else {
    karaDock?.remove();
    karaDock = null;
    karaDockDrawn = '';
    state.karaPlace = 'tab';
  }
  try { opened?.close(); } catch {}
  render();
  if (place === 'beside') revealAILatestTurn();
}

// Draws the panel after each redraw of the app. It is left alone when nothing in it has
// changed. It shows nothing while the session is locked, and beside the chart it shows
// only while a chart is open.
function mountKaraDock() {
  if (!karaDock) return;
  // A window that went away without saying so hands the conversation back to its tab.
  if (karaWindow?.closed) {
    karaWindow = null;
    retireKaraDock();
    renderPage();
    return;
  }
  const open = Boolean(state.aiWorkspace) && Boolean(state.activeCase) && !(sessionChromeActive() && state.session !== 'active');
  const inWindow = state.karaPlace === 'window';
  const shell = document.querySelector('.dashboard-shell');
  const shown = open && (inWindow || (Boolean(shell) && !state.patientDirectoryOpen));
  shell?.classList.toggle('has-kara', shown && !inWindow);
  const folded = shown && !inWindow && state.karaCollapsed === true;
  shell?.classList.toggle('kara-collapsed', folded);
  karaDock.classList.toggle('is-collapsed', folded);
  karaDock.hidden = !shown && !inWindow;
  const patientName = state.activeCase?.patient_packet?.display_name ?? '';
  if (inWindow && karaWindow) {
    karaWindow.document.title = shown && patientName ? `Kara AI · ${patientName}` : 'Kara AI';
  }
  const html = shown ? karaPanelView(aiWorkspaceForView(), { ownWindow: inWindow, patientName, context: karaInView(patientName) }) : '';
  if (html === karaDockDrawn) return;
  const before = karaDock.querySelector('#ai-prompt');
  const begun = before ? {
    value: before.value,
    focused: before.ownerDocument.activeElement === before,
    start: before.selectionStart,
    end: before.selectionEnd
  } : null;
  const top = karaDock.querySelector('[data-ai-scroll]')?.scrollTop ?? 0;
  karaDock.innerHTML = html;
  karaDockDrawn = html;
  if (!shown) return;
  attachAIListeners(karaDock);
  const prompt = karaDock.querySelector('#ai-prompt');
  if (prompt && begun) {
    prompt.value = begun.value;
    fitAIPrompt(prompt);
    if (begun.focused && !prompt.disabled) {
      prompt.focus({ preventScroll: true });
      prompt.setSelectionRange?.(begun.start, begun.end);
    }
  }
  const said = karaDock.querySelector('[data-ai-scroll]');
  if (said) said.scrollTop = top;
}

// Kara's window does not outlive the page that owns the conversation.
if (typeof window !== 'undefined') window.addEventListener?.('pagehide', () => { try { karaWindow?.close(); } catch {} });

function onVisitDockClick(event) {
  const button = event.target?.closest?.('button');
  if (!button || !visitCall) return;
  if (button.matches('[data-visit-popout]')) {
    if (visitWindow) dockVisit();
    else popOutVisit();
  } else if (button.matches('[data-visit-show-window]')) {
    visitWindow?.focus();
  } else if (button.matches('[data-visit-tab]')) {
    chooseVisitTab(button.dataset.visitTab);
  } else if (button.matches('[data-visit-panel-toggle]')) {
    visitPanelOpen = !visitPanelOpen;
    drawVisitDock();
    visitDock.querySelector('[data-visit-panel-toggle]')?.focus?.();
  } else if (button.matches('[data-visit-chart]')) {
    // To the chart: the visit carries on in a small player over it.
    visitChartOpen = true;
    drawVisitDock();
    mountSideDivider();
    document.querySelector('.main-pane')?.focus?.({ preventScroll: true });
    visitFind('[data-visit-back]')?.focus?.();
  } else if (button.matches('[data-visit-back]')) {
    visitChartOpen = false;
    drawVisitDock();
    visitFind('[data-visit-end], [data-visit-join]')?.focus?.();
  } else if (button.matches('[data-visit-mute]')) {
    visitCall.toggleMute();
  } else if (button.matches('[data-visit-share]')) {
    void visitCall.toggleShare();
  } else if (button.matches('[data-visit-end]')) {
    if (visitCall.snapshot().phase === 'connecting') {
      closeVisit();
      return;
    }
    // The first press asks; the way back takes the place the hand is on.
    visitEndAsk = true;
    drawVisitDock();
    visitFind('[data-visit-keep-going]')?.focus?.();
  } else if (button.matches('[data-visit-end-confirm]')) {
    visitEndAsk = false;
    const visit = visitEncounter;
    void visitCall.end();
    if (visit && !visitTest && encounterParts(visitRecordOf(visit.patientId), visit.encounterId)?.encounter.status === 'completed') {
      closeVisit();
      void openPatient(visit.patientId, 'encounters', visit.encounterId);
    }
  } else if (button.matches('[data-visit-keep-going]')) {
    visitEndAsk = false;
    drawVisitDock();
    visitFind('[data-visit-end]')?.focus?.();
  } else if (button.matches('[data-visit-rejoin]')) {
    rejoinVisit();
  } else if (button.matches('[data-visit-retry], [data-visit-join]')) {
    void visitCall.start();
  } else if (button.matches('[data-visit-close]')) {
    closeVisit();
  } else if (button.matches('[data-visit-note]')) {
    void writeVisitNote();
  } else if (button.matches('[data-order-cancel]')) {
    visitOrder = null;
    planStepRow = null;
    drawVisitDock();
  } else if (button.matches('[data-order-remove]')) {
    const form = button.closest('[data-order-form]');
    if (!visitOrder || !form) return;
    visitOrder = { ...visitOrder, draft: withoutOrderItem(readOrderForm(form, visitOrder.draft, { home: visitHome() }), button.dataset.orderRemove) };
    drawVisitDock();
    visitDock.querySelector('[data-order-item]')?.focus?.();
  } else if (button.matches('[data-rx-cancel]')) {
    visitRx = null;
    planStepRow = null;
    drawVisitDock();
  }
}

// The chart's rail, drawn in or out. Nothing is redrawn: the shell changes width and the
// styles show or hide the words, so the page under the physician's hands stays put.
function railStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage ?? null : null;
  } catch {
    return null;
  }
}

// A narrow window (860px wide or less; design/physician-workspace 02-structure, Window sizes)
// draws the rail in to its marks on both levels. A wider one draws the chart's rail in when
// she has (its Collapse, kept on this device).
const NARROW_WINDOW = typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia('(max-width: 860px)') : null;
const narrowWindow = () => Boolean(NARROW_WINDOW?.matches);
const railClosed = () => Boolean(state.railCollapsed || narrowWindow());

// Drawn in, each icon carries its name as a tooltip, the way back's chevron among them; the
// words are still in the page for a screen reader.
function nameRailIcons() {
  // The drawn-in rail's controls are named by the rail's own tooltip (railTips), shown on
  // pointer and keyboard focus alike, so no control carries a native title as well.
  document.querySelectorAll('.dashboard-shell .sidebar :is(.nav-item,.rail-account-button,.rail-switcher-button,.rail-toggle)[title]').forEach((control) => {
    if (!control.matches('[data-enc-alert-join]')) control.removeAttribute('title');
  });
}

// The rail's tooltip: one element on the page, beside the control under the pointer or the
// keyboard's focus. Drawn in, every control on the rail is named by it; open, only the control
// that draws the rail in and out, which says its keys. It is the flight deck's floating card
// (gunmetal, cream), outside the rail so the rail's scrolling never cuts it.
let railTip = null;
function railTipText(control) {
  // A section is named by its words, without the count beside it (the count's own label says
  // what waits); a control with no words on show is named by data-rail-tip or its label.
  const words = [...control.childNodes].filter((node) => !node.classList?.contains('nav-count') && !node.classList?.contains('rail-visit-time')).map((node) => node.textContent).join('').trim();
  const name = control.dataset.railTip || (control.matches('.nav-item') ? words : '') || control.getAttribute('aria-label') || words;
  if (!control.matches('[data-rail-toggle]')) return name;
  return `${name} · ${railShortcutLabel(navigator.userAgentData?.platform || navigator.platform || '')}`;
}
function showRailTip(control) {
  const drawnIn = control.closest('.dashboard-shell')?.classList.contains('rail-min');
  if ((!drawnIn && !control.matches('[data-rail-toggle]')) || accountMenuOpen()) return hideRailTip();
  if (!railTip) {
    railTip = document.createElement('div');
    railTip.className = 'rail-tip';
    railTip.setAttribute('role', 'tooltip');
    railTip.dataset.theme = 'night';
    document.body.append(railTip);
  }
  railTip.textContent = railTipText(control);
  const box = control.getBoundingClientRect();
  railTip.style.setProperty('--tip-left', `${Math.round(box.right + 8)}px`);
  railTip.style.setProperty('--tip-top', `${Math.round(box.top + box.height / 2)}px`);
  railTip.hidden = false;
}
function hideRailTip() {
  if (railTip) railTip.hidden = true;
}

// The dashboard rail's patient search (workspaceView.js, railSearchHTML). Every patient is in
// its list from the start; what she types shows the ones whose names match, a word at a time.
// What is typed, and her place in the field, are kept across a redraw of the page.
let railSearch = { query: '', focused: false };
function railSearchParts() {
  return { input: document.querySelector('[data-rail-search-input]'), results: document.querySelector('[data-rail-search-results]') };
}
function setRailSearchOpen(open) {
  const { input, results } = railSearchParts();
  if (!input || !results) return;
  if (open) {
    hideRailTip();
    const box = input.getBoundingClientRect();
    results.style.setProperty('--menu-left', `${Math.round(box.left)}px`);
    results.style.setProperty('--menu-top', `${Math.round(box.bottom + 6)}px`);
    results.style.setProperty('--menu-width', `${Math.round(box.width)}px`);
  }
  results.hidden = !open;
  input.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (!open) markRailSearchOption(null);
}
function markRailSearchOption(option) {
  const { input, results } = railSearchParts();
  if (!input || !results) return;
  results.querySelectorAll('[role="option"]').forEach((each) => each.setAttribute('aria-selected', each === option ? 'true' : 'false'));
  if (option) {
    input.setAttribute('aria-activedescendant', option.id);
    option.scrollIntoView?.({ block: 'nearest' });
  } else {
    input.removeAttribute('aria-activedescendant');
  }
}
function filterRailSearch() {
  const { input, results } = railSearchParts();
  if (!input || !results) return;
  const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const options = [...results.querySelectorAll('[role="option"]')];
  for (const option of options) {
    const parts = String(option.dataset.searchName ?? '').split(/\s+/);
    option.hidden = !words.length || !words.every((word) => parts.some((part) => part.startsWith(word)));
  }
  const shown = options.filter((option) => !option.hidden);
  results.querySelector('[data-rail-search-empty]').hidden = shown.length > 0;
  setRailSearchOpen(words.length > 0);
  markRailSearchOption(shown[0] ?? null);
}
function resetRailSearch() {
  railSearch = { query: '', focused: false };
  setRailSearchOpen(false);
}
function attachRailSearch() {
  const { input, results } = railSearchParts();
  if (!input || !results) return;
  input.value = railSearch.query;
  input.addEventListener('input', () => {
    railSearch.query = input.value;
    filterRailSearch();
  });
  input.addEventListener('focus', () => {
    railSearch.focused = true;
    if (input.value.trim()) filterRailSearch();
  });
  // A redraw takes the field out of the page; she is still in it when it comes back.
  input.addEventListener('blur', () => window.setTimeout(() => {
    if (!input.isConnected) return;
    railSearch.focused = document.activeElement === input;
    if (!railSearch.focused) setRailSearchOpen(false);
  }, 0));
  input.addEventListener('keydown', (event) => {
    const shown = [...results.querySelectorAll('[role="option"]:not([hidden])')];
    const at = shown.findIndex((option) => option.getAttribute('aria-selected') === 'true');
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.hidden && input.value.trim()) filterRailSearch();
      if (!shown.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      markRailSearchOption(shown[(at + step + shown.length) % shown.length]);
    } else if (event.key === 'Enter') {
      const chosen = shown[at] ?? shown[0];
      if (!chosen || results.hidden) return;
      event.preventDefault();
      resetRailSearch();
      chosen.click();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      if (!results.hidden) setRailSearchOpen(false);
      else { input.value = ''; railSearch.query = ''; }
    }
  });
  // Choosing with the pointer keeps her in the field until the chart opens.
  results.addEventListener('pointerdown', (event) => event.preventDefault());
  results.addEventListener('click', (event) => {
    if (event.target.closest('[role="option"]')) resetRailSearch();
  }, true);
  // Drawn in, the search is its glyph: it opens the rail and puts her in the field. On a narrow
  // window, where the rail stays drawn in, it opens the Panel and its search instead.
  document.querySelector('[data-rail-search-open]')?.addEventListener('click', () => {
    if (narrowWindow()) {
      state.workspaceSection = 'panel';
      render();
      document.querySelector('[data-patient-search]')?.focus?.();
      return;
    }
    if (state.railCollapsed) toggleRail();
    railSearchParts().input?.focus();
  });
  if (railSearch.focused) {
    input.focus();
    input.setSelectionRange?.(input.value.length, input.value.length);
    if (input.value.trim()) filterRailSearch();
  }
}

// Once: the rail's keys (Command-\ or Control-\ draws it in and out from anywhere, as its
// tooltip says), its tooltip, and closing the switcher by a click outside it or a resize.
let railWired = false;
function attachRailOnce() {
  if (railWired || typeof document.addEventListener !== 'function') return;
  railWired = true;
  document.addEventListener('keydown', (event) => {
    if (event.key !== '\\' || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
    const handle = document.querySelector('.dashboard-shell [data-rail-toggle]');
    if (!handle || !handle.offsetParent) return;
    event.preventDefault();
    toggleRail();
  });
  document.addEventListener('pointerover', (event) => {
    const control = event.target?.closest?.('.dashboard-shell .sidebar :is([data-rail-tip],.nav-item)');
    if (control) showRailTip(control);
    else hideRailTip();
  });
  document.addEventListener('focusin', (event) => {
    const control = event.target?.closest?.('.dashboard-shell .sidebar :is([data-rail-tip],.nav-item)');
    if (control && control.matches(':focus-visible')) showRailTip(control);
    else hideRailTip();
  });
  document.addEventListener('focusout', hideRailTip);
  document.addEventListener('scroll', hideRailTip, true);
  document.addEventListener('pointerdown', () => hideRailTip());
  window.addEventListener?.('resize', () => {
    hideRailTip();
    setRailSearchOpen(false);
  });
}

// The divider between the chart and the panel beside it, the visit's or Kara's
// (sideSplit.js; styles.css, .side-divider). It is one element of the page, outside the
// shell and outside both panels, so a redraw of either leaves it, and a drag in progress,
// alone. It shows where one panel is beside the chart on a window wider than the split's
// threshold; with both beside, each keeps its narrow width and there is nothing to drag.
// What Kara has in view beside the chart, as her panel says it under its head: a visit's
// transcript when its page is open, else the patient's chart.
function karaInView(patientName) {
  if (typeof document === 'undefined') return '';
  const transcript = state.activeTab === 'encounters' ? document.querySelector('[data-visit-transcript-label]')?.dataset.visitTranscriptLabel : '';
  if (transcript) return transcript;
  return patientName ? `${patientName}'s chart` : '';
}

// Her split is kept as a share of the room beside the rail, one for both panels.
let sideDivider = null;
let sideDrag = null;
let sideShare = readSideShare(railStorage());

function besidePanel() {
  const shell = document.querySelector?.('.dashboard-shell');
  if (!shell) return null;
  const visit = shell.classList.contains('has-visit') && Boolean(visitDock) && visitDock.ownerDocument === document && !visitDock.classList?.contains?.('is-stage');
  // Folded to its strip, Kara's panel has no split to drag.
  const kara = shell.classList.contains('has-kara') && !shell.classList.contains('kara-collapsed') && Boolean(karaDock);
  if (visit === kara) return null;
  return visit ? visitDock : karaDock;
}

function sideMeasure() {
  const rail = document.querySelector('.dashboard-shell > .sidebar')?.getBoundingClientRect?.().width ?? 0;
  // The visit's panel is Orders alone while its call is in its own window: narrow by default.
  return { viewport: window.innerWidth, rail, narrow: visitSplit() && besidePanel() === visitDock };
}

function applySideShare() {
  const root = document.documentElement;
  if (!root) return;
  if (sideShare == null) {
    root.removeAttribute('data-side-share');
    root.style.removeProperty('--side-share');
  } else {
    root.setAttribute('data-side-share', '');
    root.style.setProperty('--side-share', String(sideShare));
  }
}

function setSideShare(share, { keep = true } = {}) {
  sideShare = share;
  applySideShare();
  drawSideDivider();
  if (keep) writeSideShare(railStorage(), share);
}

function sideDividerElement() {
  if (sideDivider) return sideDivider;
  sideDivider = document.createElement('div');
  sideDivider.className = 'side-divider';
  sideDivider.setAttribute('role', 'separator');
  sideDivider.setAttribute('aria-orientation', 'vertical');
  sideDivider.setAttribute('aria-label', 'Resize the chart and the panel');
  sideDivider.tabIndex = 0;
  sideDivider.addEventListener('pointerdown', onSideDividerDown);
  sideDivider.addEventListener('pointermove', onSideDividerMove);
  sideDivider.addEventListener('pointerup', endSideDrag);
  sideDivider.addEventListener('pointercancel', endSideDrag);
  sideDivider.addEventListener('lostpointercapture', endSideDrag);
  sideDivider.addEventListener('dblclick', () => setSideShare(null));
  sideDivider.addEventListener('keydown', onSideDividerKey);
  return sideDivider;
}

// Put the divider in place after anything that may have moved a panel in or out.
function mountSideDivider() {
  if (typeof document === 'undefined' || !document.body) return;
  applySideShare();
  const shown = Boolean(besidePanel()) && splitShown(window.innerWidth);
  if (!shown) {
    if (sideDrag) endSideDrag();
    sideDivider?.remove();
    return;
  }
  const divider = sideDividerElement();
  if (!divider.isConnected) document.body.append(divider);
  drawSideDivider();
}

// The separator says the panel's share of the room beside the rail, and the share's limits.
function drawSideDivider() {
  if (!sideDivider?.isConnected) return;
  const measure = sideMeasure();
  const { min, max } = panelLimits(measure);
  const now = String(sharePercent({ ...measure, width: panelWidth({ ...measure, share: sideShare }) }));
  if (sideDivider.getAttribute('aria-valuenow') !== now) sideDivider.setAttribute('aria-valuenow', now);
  sideDivider.setAttribute('aria-valuemin', String(sharePercent({ ...measure, width: min })));
  sideDivider.setAttribute('aria-valuemax', String(sharePercent({ ...measure, width: max })));
}

function onSideDividerDown(event) {
  if (event.button !== 0 || !sideDivider) return;
  event.preventDefault();
  const measure = sideMeasure();
  const edge = document.documentElement.clientWidth - panelWidth({ ...measure, share: sideShare });
  // Where on the divider she took hold, so the line does not jump to the pointer.
  sideDrag = { pointerId: event.pointerId, offset: edge - event.clientX };
  try { sideDivider.setPointerCapture(event.pointerId); } catch {}
  sideDivider.classList.add('is-held');
  document.documentElement.classList.add('is-splitting');
  sideDivider.focus({ preventScroll: true });
}

function onSideDividerMove(event) {
  if (!sideDrag || event.pointerId !== sideDrag.pointerId) return;
  const measure = sideMeasure();
  const width = document.documentElement.clientWidth - (event.clientX + sideDrag.offset);
  const share = shareOf({ ...measure, width });
  if (share != null && share !== sideShare) setSideShare(share, { keep: false });
}

function endSideDrag() {
  if (!sideDrag) return;
  const { pointerId } = sideDrag;
  sideDrag = null;
  try { if (sideDivider?.hasPointerCapture?.(pointerId)) sideDivider.releasePointerCapture(pointerId); } catch {}
  sideDivider?.classList.remove('is-held');
  document.documentElement.classList.remove('is-splitting');
  writeSideShare(railStorage(), sideShare);
}

// Left gives the panel more of the room, Right gives it back to the chart.
function onSideDividerKey(event) {
  const step = event.key === 'ArrowLeft' ? SPLIT_STEP : event.key === 'ArrowRight' ? -SPLIT_STEP : 0;
  if (!step) return;
  event.preventDefault();
  const measure = sideMeasure();
  const share = shareOf({ ...measure, width: panelWidth({ ...measure, share: sideShare }) + step });
  if (share != null) setSideShare(share);
}

if (typeof window !== 'undefined') window.addEventListener?.('resize', () => mountSideDivider());

// While the rail's edge moves, the shell says so, and the styles keep the rail's words on
// one line and covered at the edge. It stops saying so when the edge comes to rest.
let railAtRest = null;
function markRailMoving(shell) {
  railAtRest?.();
  if (!shell?.classList || typeof shell.addEventListener !== 'function') return;
  const onEnd = (event) => {
    if (event.target === shell && event.propertyName === 'grid-template-columns') atRest();
  };
  const timer = window.setTimeout(() => atRest(), 600);
  function atRest() {
    window.clearTimeout(timer);
    shell.removeEventListener('transitionend', onEnd);
    shell.classList.remove('rail-moving');
    if (railAtRest === atRest) railAtRest = null;
    // The divider's share is said again once the rail has its new width, and a rail fact
    // first drawn while the rail was in is fitted to its line.
    drawSideDivider();
    fitRailFacts(document);
  }
  railAtRest = atRest;
  shell.classList.add('rail-moving');
  shell.addEventListener('transitionend', onEnd);
}

// Her own toggle (the head's control, Command-\\): what she chooses is kept on the device, and
// a rail the visit drew in stays as she now leaves it when the visit closes.
function toggleRail() {
  railOpenAfterVisit = false;
  setRailCollapsed(!state.railCollapsed, { keep: true });
}

// Joining a visit draws the rail in, so the chart and the visit's panel share the room; the
// visit's panel closing opens it again, if it was open before and she has not set it since.
// Neither is kept on the device: her own choice is.
let railOpenAfterVisit = false;
function collapseRailForVisit() {
  if (state.railCollapsed || narrowWindow()) return;
  railOpenAfterVisit = true;
  setRailCollapsed(true);
}
function restoreRailAfterVisit() {
  if (!railOpenAfterVisit) return;
  railOpenAfterVisit = false;
  if (state.railCollapsed) setRailCollapsed(false);
}

function setRailCollapsed(collapsed, { keep = false } = {}) {
  state.railCollapsed = collapsed;
  if (keep) writeRailCollapsed(railStorage(), state.railCollapsed);
  const shell = document.querySelector('.dashboard-shell');
  markRailMoving(shell);
  shell?.classList.toggle('rail-min', railClosed());
  const handle = document.querySelector('[data-rail-toggle]');
  handle?.setAttribute('aria-expanded', state.railCollapsed ? 'false' : 'true');
  handle?.setAttribute('aria-label', railToggleLabel(state.railCollapsed));
  if (handle) handle.dataset.railTip = railToggleName(state.railCollapsed);
  hideRailTip();
  nameRailIcons();
}

// Kara's settings. A gear beside her name, in a chart and on the dashboard, opens one sheet:
// her voice, her model, her manner, anything in the physician's own words, and how a summary
// of a patient should be laid out. The sheet sits outside the page, so a redraw of the page
// leaves what is being typed alone. A choice is kept on this device as it is made and holds
// from the next thing Kara is asked, in any chart and on the dashboard; there is nothing to
// save and closing the sheet any way keeps it.
let karaSettingsRoot = null;
let karaSampleAudio = null;

function spokenKaraInstructions() {
  const block = preferenceInstructions(servicePreferences(karaPreferences(state.karaSettings, state.karaOptions)), { summary: false });
  const base = buildSyntheticVoiceInstructions(state.activeCase, state.aiWorkspace?.contextSourceRefs ?? []);
  return block ? `${base}\n\n${block}` : base;
}

function drawKaraSettings() {
  if (!karaSettingsRoot) return;
  const sheet = karaSettingsRoot.querySelector('.kara-settings');
  const at = document.activeElement;
  const held = at && karaSettingsRoot.contains(at)
    ? { text: at.dataset?.karaSetText ?? null, set: at.dataset?.karaSet ?? null, value: at.dataset?.value ?? null, start: at.selectionStart, end: at.selectionEnd }
    : null;
  const top = sheet?.scrollTop ?? 0;
  karaSettingsRoot.innerHTML = karaSettingsView(state.karaSettings, state.karaOptions, { esc, sample: state.karaSample });
  const drawn = karaSettingsRoot.querySelector('.kara-settings');
  if (!drawn) return;
  drawn.scrollTop = top;
  const again = held?.text
    ? drawn.querySelector(`[data-kara-set-text="${held.text}"]`)
    : held?.set
      ? [...drawn.querySelectorAll(`[data-kara-set="${held.set}"]`)].find((button) => button.dataset.value === held.value)
      : null;
  (again ?? drawn).focus?.({ preventScroll: true });
  if (again && held.text) again.setSelectionRange?.(held.start, held.end);
}

function stopKaraSample() {
  karaSampleAudio?.pause?.();
  karaSampleAudio = null;
  if (state.karaSample === 'idle') return;
  state.karaSample = 'idle';
  drawKaraSettings();
}

// Speaks one line in the chosen voice, so a voice is chosen by ear.
async function hearKaraVoice() {
  if (state.karaSample !== 'idle') return;
  const voice = karaChoice(state.karaSettings, state.karaOptions, 'voice');
  state.karaSample = 'loading';
  drawKaraSettings();
  try {
    const response = await fetch(KARA_SPEECH_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: KARA_SAMPLE_LINE, voice_id: voice, speed: 1 })
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok || !body.audio) throw new Error('The voice could not be played.');
    // The sheet was closed, or another voice chosen, while the line was being made.
    if (!karaSettingsRoot || state.karaSample !== 'loading' || voice !== karaChoice(state.karaSettings, state.karaOptions, 'voice')) return;
    const audio = new Audio(`data:${body.content_type || 'audio/mpeg'};base64,${body.audio}`);
    karaSampleAudio = audio;
    const done = () => {
      if (karaSampleAudio === audio) stopKaraSample();
    };
    audio.addEventListener('ended', done);
    audio.addEventListener('error', done);
    state.karaSample = 'playing';
    drawKaraSettings();
    await audio.play();
  } catch {
    stopKaraSample();
  }
}

function setKaraSetting(name, value) {
  if (!['voice', 'model', 'effort', 'manner', 'about', 'summary'].includes(name)) return;
  state.karaSettings = writeKaraSettings(railStorage(), { ...state.karaSettings, [name]: value });
}

function openKaraSettings() {
  if (karaSettingsRoot || state.session !== 'active') return;
  karaSettingsRoot = document.createElement('div');
  karaSettingsRoot.className = 'kara-settings-root';
  karaSettingsRoot.addEventListener('click', (event) => {
    const target = event.target;
    if (target?.classList?.contains('ws-sheet-scrim') || target?.closest?.('button[data-kara-settings-close]')) return closeKaraSettings();
    const choice = target?.closest?.('[data-kara-set]');
    if (choice) {
      if (choice.dataset.karaSet === 'voice') stopKaraSample();
      setKaraSetting(choice.dataset.karaSet, choice.dataset.value);
      return drawKaraSettings();
    }
    if (target?.closest?.('[data-kara-voice-sample]')) void hearKaraVoice();
  });
  // Her own words are kept as they are typed and the sheet is not redrawn under them.
  karaSettingsRoot.addEventListener('input', (event) => {
    const name = event.target?.dataset?.karaSetText;
    if (name) setKaraSetting(name, event.target.value);
  });
  document.body.append(karaSettingsRoot);
  drawKaraSettings();
  // What the service offers may have changed since the app started.
  loadKaraOptions().then((options) => {
    state.karaOptions = options;
    drawKaraSettings();
  }).catch(() => {});
}

function closeKaraSettings() {
  if (!karaSettingsRoot) return;
  karaSampleAudio?.pause?.();
  karaSampleAudio = null;
  state.karaSample = 'idle';
  karaSettingsRoot.remove();
  karaSettingsRoot = null;
  document.querySelector('[data-kara-settings]')?.focus?.({ preventScroll: true });
}

function installKaraSettings() {
  if (typeof document?.addEventListener !== 'function') return;
  document.addEventListener('click', (event) => {
    if (event.target?.closest?.('[data-kara-settings]')) openKaraSettings();
  });
  // A research source opens in a window of its own, so the dashboard stays where it is. A
  // modified click, or a browser that refuses the window, leaves the link to open as a tab.
  document.addEventListener('click', (event) => {
    const link = event.target?.closest?.('.home-research a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const opened = window.open(link.href, 'aleron-research', RESEARCH_WINDOW_FEATURES);
    if (!opened) return;
    try { opened.opener = null; } catch { /* a window that will not be changed keeps its own */ }
    opened.focus?.();
    event.preventDefault();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && karaSettingsRoot) closeKaraSettings();
  });
  loadKaraOptions().then((options) => {
    state.karaOptions = options;
  }).catch(() => {});
}

// Kara on the dashboard. The question goes to her with the dashboard's record and what was
// said before; her answer joins the conversation above the line to ask. It lasts the day.
function showLatestKaraTurn() {
  const root = document.documentElement;
  if (typeof window.scrollTo === 'function' && root) window.scrollTo(0, root.scrollHeight);
}

function focusKaraQuestion() {
  const field = document.querySelector('[data-kara-question]');
  if (!field) return;
  field.focus();
  field.setSelectionRange?.(field.value.length, field.value.length);
}

let karaAskStop = null;

function dashboardComposerAction() {
  return composerAction({ text: state.karaDraft, answering: state.karaPending, canTalk: state.karaCanTalk });
}

// On the published copy the day's answer is prepared from the same record (karaPrepared.js),
// after the moment a live answer would take.
async function preparedDay(question, record, signal) {
  await new Promise((resolve) => setTimeout(resolve, 900));
  if (signal?.aborted) throw new Error('Stopped.');
  return preparedDashboardAnswer(question, record);
}

async function askKara() {
  const question = state.karaDraft.trim();
  const record = buildDashboardRecord(dayForKara(), state.queue);
  if (!question || state.karaPending || !record) return;
  const earlier = state.karaThread;
  state.karaThread = [...earlier, { role: 'physician', text: question }];
  state.karaDraft = '';
  state.karaPending = true;
  state.karaProblem = null;
  const asking = typeof AbortController === 'function' ? new AbortController() : null;
  karaAskStop = asking;
  render();
  showLatestKaraTurn();
  let turn;
  try {
    turn = { role: 'kara', text: karaPrepared()
      ? await preparedDay(question, record, asking?.signal)
      : await askDashboardKara({ question, record, earlier, preferences: karaPreferences(state.karaSettings, state.karaOptions), signal: asking?.signal }) };
  } catch {
    turn = asking?.signal.aborted ? null : { role: 'kara', text: KARA_UNAVAILABLE, failed: true };
  }
  // Stopped, and another question may already be under way.
  if (karaAskStop !== asking) return;
  karaAskStop = null;
  if (turn) state.karaThread = [...state.karaThread, turn];
  state.karaPending = false;
  if (!onKaraPage()) return;
  render();
  showLatestKaraTurn();
  focusKaraQuestion();
}

// Stop: the question stays in the conversation, unanswered, and the line is free again.
function stopAskingKara() {
  const asking = karaAskStop;
  karaAskStop = null;
  asking?.abort();
  state.karaPending = false;
  render();
  focusKaraQuestion();
}

// Talking with Kara on the dashboard. She hears the physician and answers aloud in the voice
// they chose for her, from the same record the typed line sends, and with what was already
// said today, typed or spoken. Her words and theirs join the conversation as they are said.
let dashboardVoice = null;

function onKaraPage() {
  return state.patientDirectoryOpen && state.session === 'active' && resolveWorkspaceSection(state.workspaceSection, state.workspacePreview) === 'home';
}

// Where the typed line works, talking does too, given a browser that can take a microphone.
function dashboardVoiceAvailable() {
  if (typeof window === 'undefined' || !karaChartAvailable()) return false;
  return Boolean((window.AudioContext ?? window.webkitAudioContext) && window.navigator?.mediaDevices?.getUserMedia && window.WebSocket);
}

function drawDashboardVoice() {
  if (onKaraPage()) render();
}

async function startDashboardVoice() {
  if (dashboardVoice || state.karaPending || !dashboardVoiceAvailable()) return;
  const record = buildDashboardRecord(dayForKara(), state.queue);
  if (!record) return;
  const settings = preferenceInstructions(servicePreferences(karaPreferences(state.karaSettings, state.karaOptions)), { summary: false });
  state.karaProblem = null;
  state.karaVoice = { phase: 'connecting', muted: false, live: [] };
  const session = createXaiConversationSession({
    caseBundle: null,
    instructions: spokenDashboardInstructions(record, settings),
    // The record and nothing else, as on the typed line: no search.
    tools: [],
    keyterms: dashboardKeyterms(record),
    voice: karaChoice(state.karaSettings, state.karaOptions, 'voice'),
    threadContext: state.karaThread.filter((turn) => !turn.failed).map((turn) => ({ role: turn.role === 'kara' ? 'assistant' : 'physician', content: turn.text })),
    onState: ({ phase }) => {
      if (dashboardVoice !== session) return;
      if (phase === 'error' || phase === 'disconnected') return endDashboardVoice({ problem: 'The conversation dropped. Talk again to pick it back up.' });
      if (phase === 'idle') return;
      const shown = phase === 'ready' ? 'listening' : phase;
      if (shown === state.karaVoice.phase) return;
      state.karaVoice = { ...state.karaVoice, phase: shown };
      drawDashboardVoice();
    },
    onTranscript: takeDashboardVoiceTurn,
    onLevel: paintDashboardVoiceLevel
  });
  dashboardVoice = session;
  drawDashboardVoice();
  try {
    await session.startMicrophone();
  } catch (error) {
    if (dashboardVoice === session) endDashboardVoice({ problem: voiceProblem(error) });
  }
}

// What was said, as it is said. A turn joins the conversation once it and every turn before
// it are finished, so what the physician said stays ahead of Kara's answer to it.
function takeDashboardVoiceTurn(turn) {
  const key = `${turn.role}:${turn.itemId}`;
  // A turn already in the conversation can be finished a second time, by the fuller
  // transcription that follows what was heard live: its words are corrected where they are.
  const placed = state.karaThread.findIndex((entry) => entry.key === key);
  if (placed >= 0) {
    const text = String(turn.text ?? '').trim();
    if (turn.control === 'cancel' || !text || text === state.karaThread[placed].text) return;
    state.karaThread = state.karaThread.map((entry, index) => index === placed ? { ...entry, text } : entry);
    if (onKaraPage()) render();
    return;
  }
  let live = state.karaVoice.live.filter((entry) => turn.control !== 'cancel' || entry.key !== key);
  if (turn.control !== 'cancel') {
    const role = turn.role === 'assistant' ? 'kara' : 'physician';
    const entry = { key, role, text: String(turn.text ?? ''), final: Boolean(turn.final) };
    live = live.some((candidate) => candidate.key === key)
      ? live.map((candidate) => candidate.key === key ? entry : candidate)
      : [...live, entry];
  }
  const said = [];
  while (live.length && live[0].final) said.push(live.shift());
  const kept = said.filter((entry) => entry.text.trim()).map(({ key: spoken, role, text }) => ({ key: spoken, role, text: text.trim() }));
  state.karaVoice = { ...state.karaVoice, live };
  if (kept.length) state.karaThread = [...state.karaThread, ...kept];
  if (!onKaraPage()) return;
  // A turn already on the page has its words changed where they are.
  const shown = !kept.length && turn.control !== 'cancel'
    ? [...document.querySelectorAll('[data-kara-live]')].find((node) => node.dataset.karaLive === key)?.querySelector('p')
    : null;
  if (shown) shown.textContent = String(turn.text ?? '');
  else render();
  showLatestKaraTurn();
}

function paintDashboardVoiceLevel(level) {
  const wave = document.querySelector('.home-ask [data-kara-wave]');
  if (wave) wave.style.setProperty('--level', state.karaVoice.muted ? '0' : level.toFixed(2));
}

function muteDashboardVoice() {
  if (!dashboardVoice) return;
  const muted = !state.karaVoice.muted;
  dashboardVoice.setMicrophoneEnabled(!muted);
  state.karaVoice = { ...state.karaVoice, muted };
  drawDashboardVoice();
}

// End: the microphone closes, what was said stays in the conversation, and the line is back.
function endDashboardVoice({ problem = null, quiet = false } = {}) {
  const session = dashboardVoice;
  dashboardVoice = null;
  const said = state.karaVoice.live.filter((entry) => entry.text.trim()).map(({ key, role, text }) => ({ key, role, text: text.trim() }));
  if (said.length) state.karaThread = [...state.karaThread, ...said];
  state.karaVoice = { phase: 'idle', muted: false, live: [] };
  state.karaProblem = problem;
  session?.stop().catch(() => {});
  if (quiet || !onKaraPage()) return;
  render();
  focusKaraQuestion();
}

// The test visit with Aleron's team is held as a patient's video visit is, in the same
// panel with her camera and microphone, on the dashboard rather than in a chart. A member
// of the team is played by the live voice that plays a patient, from her persona
// (fixtures/patient_voices.json, "team"). Nothing listens and nothing is written to a chart;
// ending it once it was under way records the booking as held.
const UNREACHABLE_SESSION = () => ({ startMicrophone: async () => { throw new Error('The visit could not connect.'); }, stop: async () => {} });

async function joinTestVisit(visit, { check = false } = {}) {
  state.visitSheet = null;
  resetVisitSheet();
  const team = await loadTeamVoice();
  if (visitUnderWay()) return;
  closeVisit();
  visitDock = document.createElement('aside');
  visitDock.className = 'visit-dock';
  visitDock.innerHTML = VISIT_DOCK_SKELETON;
  watchVisitWidth();
  watchVisitTranscript(visitDock);
  visitDock.addEventListener('click', onVisitDockClick);
  visitTest = { title: encounterTitle(visit.visit_type, visit.modality), planned: { time: visit.time, minutes: visit.duration_min } };
  let held = false;
  const onChange = (call) => {
    if (call.phase === 'ended' && call.startedAt && !held) {
      held = true;
      holdTestVisit(availabilityStore(), new Date(call.endedAt ?? Date.now()));
      state.workspacePreview = refreshWorkspacePreview() ?? state.workspacePreview;
      render();
    }
    drawVisitDock();
  };
  visitCall = createVisitCall({
    caseBundle: null,
    visit,
    patientName: TEST_VISIT_WHO,
    voiceProvider: VISIT_VOICE,
    persona: buildTeamPersona(team),
    voice: teamVoice(team, VISIT_VOICE),
    scribe: false,
    kind: 'test',
    // Without its persona the visit fails as one that cannot reach the other side does.
    ...(team ? {} : { createSession: UNREACHABLE_SESSION }),
    onChange
  });
  visitClock = window.setInterval(drawVisitDock, 1000);
  collapseRailForVisit();
  render();
  if (check) void visitCall.check();
  else void visitCall.start();
}

// Whether a visit is met in a mock call: ?mock=1 always, ?mock=0 never, and otherwise when the
// voice service does not answer. Only a patient with a script (fixtures/mock_visits.json) can be.
async function mockScriptFor(patientId) {
  const asked = new URL(window.location.href).searchParams.get('mock');
  if (asked === '0') return null;
  const script = await loadMockVisit(patientId);
  if (!script) return null;
  if (asked === '1') return script;
  return (await voiceServiceAnswers()) ? null : script;
}


// The panel beside the chart and the call's own window answer the same hands.
function listenToVisitPanel(panel) {
  panel.addEventListener('click', onVisitDockClick);
  panel.addEventListener('input', onVisitDockInput);
  panel.addEventListener('change', onVisitDockInput);
  panel.addEventListener('submit', onVisitDockSubmit);
  panel.addEventListener('keydown', onVisitDockKey);
  for (const type of ['input', 'keydown', 'mousedown', 'click']) panel.addEventListener(type, onVisitDockSearch);
  panel.addEventListener('focusout', (event) => searchFieldLeft(event, (action) => visitSearched(action, event.target?.closest?.('form'))));
}

// Joining is one step. `check` opens the same panel on her own camera and microphone first,
// with the way to join in it.
async function joinVisit(visitId, { check = false } = {}) {
  const visit = state.workspacePreview?.visits.find((candidate) => candidate.visit_id === visitId);
  if (!visit || visitUnderWay()) return;
  if (visit.team) return joinTestVisit(visit, { check });
  await openPatient(visit.patient_id, visit.open_tab, visit.open_view);
  if (state.activePatientId !== visit.patient_id || !state.activeCase || state.patientDirectoryOpen) return;
  // What the patient's voice knows beyond the chart, where a test visit has it.
  const patientVoice = visit.modality === 'video' ? await loadPatientVoice(visit.patient_id) : null;
  if (state.activePatientId !== visit.patient_id || !state.activeCase || state.patientDirectoryOpen || visitUnderWay()) return;
  closeVisit();
  visitDock = document.createElement('aside');
  visitDock.className = 'visit-dock';
  visitDock.innerHTML = VISIT_DOCK_SKELETON;
  watchVisitWidth();
  watchVisitTranscript(visitDock);
  listenToVisitPanel(visitDock);
  // A visit opens on its transcript; rejoined, it keeps the tab she had open.
  if (visitRecordFor !== visit.visit_id) {
    visitRecordTab = 'transcript';
    visitRecordFor = visit.visit_id;
  }
  const onFile = state.workspacePreview?.pharmacies?.[visit.patient_id] ?? null;
  // The visit's window says when it is booked and how long it is planned to run.
  visitEncounter = { patientId: visit.patient_id, encounterId: visit.visit_id, date: visit.date, title: encounterTitle(visit.visit_type, visit.modality), planned: { time: visit.time, minutes: visit.duration_min }, onFile, pharmacy: onFile };
  visitRx = null;
  visitOrder = null;
  planStepRow = null;
  // A visit that ended and can be rejoined carries on in the same encounter, from where it was.
  const kept = visitRecordOf(visit.patient_id);
  const resume = canRejoin(kept, visit.visit_id);
  const held = { patientId: visit.patient_id, visit, begun: false, lines: -1, draft: 0, ended: false, resume };
  const onChange = (call) => {
    keepVisit(call, held);
    drawVisitDock();
  };
  // Every visit is a video visit, joined here with the scribe listening. Without the voice
  // service (or with ?mock=1), a test patient with a script is met in a mock call: the script
  // speaks both sides and the scribe answers with its note (mockVisit.js). ?mock=0 never mocks.
  const mockScript = await mockScriptFor(visit.patient_id);
  if (state.activePatientId !== visit.patient_id || visitUnderWay()) return;
  visitCall = createVisitCall({
    caseBundle: state.activeCase,
    visit: patientVoice ? { ...visit, patient_voice: patientVoice } : visit,
    patientName: state.activeCase.patient_packet?.display_name ?? 'Patient',
    patientPortrait: state.workspacePreview?.portraits?.[visit.patient_id] ?? null,
    voiceProvider: VISIT_VOICE,
    visitOrders: () => ordersOf(visitRecordOf(visit.patient_id)).map((parts) => parts.order).filter((order) => order.encounter_id === visit.visit_id),
    earlier: resume ? rejoinPoint(kept, visit.visit_id) : null,
    ...(mockScript ? { mock: true, createSession: createScriptedSession(mockScript), fetchImpl: scriptedScribe(mockScript), mediaDevices: null } : {}),
    onChange
  });
  visitClock = window.setInterval(drawVisitDock, 1000);
  collapseRailForVisit();
  // The chart opens on the Snapshot, first in Patient Data while the visit is under way (Dec 1).
  // Drawing the chart mounts the panel beside it.
  state.activeTab = 'patient-data';
  state.selectedPatientDataView = SNAPSHOT_VIEW;
  render();
  // The call opens in its own window by itself (Nov 30), still within the press that joined.
  // A browser that blocks it keeps the call here and says how to allow it.
  popOutVisit();
  if (check) void visitCall.check();
  else void visitCall.start();
}

// How the rail moves between the workspace and a chart. `?rail=` picks one of the
// candidates while they are being compared.

function aiWorkspaceForView() {
  if (!state.aiWorkspace) return null;
  const live = karaTurnFor();
  const failed = state.aiKaraError?.patientId === state.aiWorkspace.patientId ? state.aiKaraError : null;
  return {
    ...state.aiWorkspace,
    voiceSession: { ...state.aiVoice, available: xaiVoiceAvailable() },
    karaTurn: live ? { threadId: live.threadId, text: live.text, step: live.step } : null,
    karaError: failed ? { threadId: failed.threadId, text: failed.text } : null
  };
}

// The genetic reference on the dashboard's Libraries keeps its place (gene, view, sex,
// search) in its own address. Any redraw, and a visit to another section or a chart and
// back, draws it anew, so it is drawn at the place the physician left it.
function keepGeneticReferencePlace() {
  const frame = typeof document === 'undefined' ? null : document.querySelector('iframe[data-genetic-reference]');
  if (!frame) return;
  try {
    const search = frame.contentWindow?.location?.search;
    if (search) state.geneticReferencePlace = { search };
  } catch {}
}

function render() {
  state.karaCanTalk = dashboardVoiceAvailable();
  // Talking with Kara on the dashboard belongs to her page: leaving it ends the talk.
  if (dashboardVoice && !onKaraPage()) endDashboardVoice({ quiet: true });
  keepGeneticReferencePlace();
  renderPage();
  mountKaraDock();
  mountSideDivider();
  drawVisitAlert();
  // Assessment & Plan is fitted once the page has its width: with Kara or a visit beside it.
  fitAssessmentPlan();
  openCalendarOnItsDay();
}

// The calendar's day and week open on the first visit or the current time, whichever is
// earlier (06-visits.md), never on the empty hours at the top of a grid stretched to hold an
// early visit. Once each time a day or week is opened, and only when that moment is below the
// first screen; later redraws (the clock, a count) leave her scrolling alone.
let calendarOpenedOn = null;
function openCalendarOnItsDay() {
  const grid = document.querySelector('.ws-cal-grid');
  if (!grid) { calendarOpenedOn = null; return; }
  const opened = `${state.calendarView}|${state.calendarDate ?? ''}`;
  if (opened === calendarOpenedOn) return;
  calendarOpenedOn = opened;
  const at = (element) => Number.parseFloat(element.style.getPropertyValue('--at'));
  const today = [...grid.parentElement.querySelectorAll('.ws-cal-days .ws-cal-day')].findIndex((day) => day.classList.contains('on'));
  const columns = [...grid.querySelectorAll('.ws-cal-col')];
  const shown = today >= 0 ? [columns[today]] : columns;
  const moments = [
    ...shown.flatMap((column) => [...column.querySelectorAll('.ws-cal-review, .ws-cal-visit')]).map(at),
    ...[...grid.querySelectorAll('.ws-cal-now')].map(at)
  ].filter(Number.isFinite);
  if (!moments.length) return;
  const hours = Number.parseFloat(grid.parentElement.style.getPropertyValue('--hours')) || 1;
  const box = grid.getBoundingClientRect();
  const top = box.top + (Math.min(...moments) / 60) * (box.height / hours);
  // Already on the first screen with an hour under it: nothing moves.
  if (top + box.height / hours <= window.innerHeight) return;
  const heads = grid.parentElement.querySelector('.ws-cal-days')?.getBoundingClientRect().height ?? 0;
  // Under the days that stay in view, with a group's space above the moment (gap-group, 24px).
  window.scrollTo({ top: Math.max(0, window.scrollY + top - heads - 24), behavior: 'auto' });
}

function renderPage() {
  // A search box she is typing in, in the chart's form or the visit's, keeps her there.
  const searching = searchFocus(visitDock?.ownerDocument?.activeElement?.matches?.('[data-search-input]') ? visitDock.ownerDocument : document);
  // An open drawer keeps its place through a redraw: what it shows is drawn again, scrolled as it was.
  const drawerBody = state.wrapDrawer ? document.querySelector('.wrap-drawer-body') : null;
  const drawerKept = drawerBody ? { key: wrapDrawerKey(state.wrapDrawer), top: drawerBody.scrollTop } : null;
  drawPage();
  if (state.wrapDrawer?.entering) {
    const sliding = document.querySelector('.wrap-drawer.is-entering');
    if (sliding) sliding.style.animationDelay = `-${Math.round(performance.now() - state.wrapDrawer.openedAt)}ms`;
  }
  if (drawerKept && state.wrapDrawer && wrapDrawerKey(state.wrapDrawer) === drawerKept.key) {
    const body = document.querySelector('.wrap-drawer-body');
    if (body) body.scrollTop = drawerKept.top;
  }
  if (searching) restoreSearchFocus(searching.inVisit ? visitDock : document.querySelector('.rec-new-order, [data-plan-form]'), searching);
  // An ended visit's checklist moves on once a step is finished in its drawer.
  settleWrapUp();
}

function drawPage() {
  noteAvailabilityFocus();
  syncDocumentTitle();
  if (sessionChromeActive() && state.session === 'signed_out') {
    goToLogin();
    return;
  }
  if (sessionChromeActive() && state.session === 'locked') {
    app.innerHTML = sessionGateHTML(state, { esc });
    attachSessionGateListeners();
    return;
  }
  if (!state.activeCase) {
    renderEmptyStaging(app);
    document.querySelector('[data-refresh-empty]')?.addEventListener('click', () => window.location?.reload?.());
    return;
  }
  try {
    const model = adaptPhysicianCase(state.activeCase);
    state.selectedTask = selectedTask();
    const viewState = {
      ...state,
      availability: physicianAvailability(),
      timeOff: physicianTimeOff(),
      sessionChrome: sessionChromeActive(),
      aiWorkspace: aiWorkspaceForView(),
      workspacePreview: dayForKara(),
      karaMorningBrief: state.workspacePreview ? morningBrief(schedule(), state.queue, karaMorningNow()) : null,
      visitRecord: state.activePatientId ? visitRecordOf(state.activePatientId) : null,
      lastActivity: state.patientDirectoryOpen && state.workspacePreview
        ? Object.fromEntries((state.queue ?? []).map((task) => [task.patient_id, lastActivity(visitRecordOf(task.patient_id))]))
        : null,
      clinicianLabel: clinicianLabel(),
      railClosed: railClosed(),
      narrowWindow: narrowWindow()
    };
    viewState.visitLiveForPatient = Boolean(visitCall && visitDock && visitEncounter?.patientId === state.activePatientId);
    // The rail does not animate: the open section's field moves at once, and moving between
    // the dashboard and a chart swaps the rail without a turn (Jason, Nov 25: "if the
    // animation part of this is causing a problem, let's just get rid of it"). The field had
    // slid across the other groups once the rail was grouped.
    renderDashboard(app, viewState, model);
    attachListeners();
    attachSessionChromeListeners();
    mountVisitDock();
    mountAvailabilityHost();
  } catch (error) {
    renderFatalError(app, 'Case unavailable.', error.message);
  }
}

// The narrow rule (spec, "Sizes"): beside Kara or a visit the chart column is about 708 to 720
// px, too narrow for the bands' columns side by side. There the page opens at the Plan band,
// with the Assessment folded to one line a group, and a plan row says In practice first with
// the ideal under it (assessmentPlanView.js). Measured on the page as drawn, again when the page
// changes width (a panel opening beside the chart, its divider moving, the window).
const AP_NARROW_BELOW = 760;
// From 760 to 860px (her window at 125% with nothing beside the chart is 760px) the page stays
// as it is wide, the Assessment open and the page at its top, but its tables take the narrow
// form: two columns, what is at stake under what links a group, a plan row's ideal under its
// practice. Four columns there leave words alone on lines (J3, measured at 1024 by 440).
const AP_COMPACT_BELOW = 860;
function fitAssessmentPlan() {
  const page = document.querySelector?.('.ap-page');
  if (!page) return;
  watchPlanWidth(page);
  const width = page.getBoundingClientRect().width;
  const narrow = width < AP_NARROW_BELOW;
  const compact = width < AP_COMPACT_BELOW;
  if (narrow === (state.apNarrow === true) && compact === (state.apCompact === true)) return;
  const folds = narrow !== (state.apNarrow === true);
  state.apNarrow = narrow;
  state.apCompact = compact;
  if (folds && narrow) state.apAssessmentOpen = false;
  queueMicrotask(() => {
    // The redraw puts the rail back as it was: a control on it she just pressed (Kara AI
    // opening or closing her panel changes the page's width) keeps the focus.
    const kept = document.activeElement?.closest?.('.sidebar') && document.activeElement.matches?.('[data-kara-toggle], [data-tab]')
      ? (document.activeElement.dataset.tab ? `.sidebar [data-tab="${document.activeElement.dataset.tab}"]` : '.sidebar [data-kara-toggle]') : null;
    render();
    if (kept) document.querySelector(kept)?.focus?.({ preventScroll: true });
    // Narrow, the page opens at the Plan band.
    if (narrow) document.querySelector('[data-ap-band="plan"]')?.scrollIntoView?.({ block: 'start' });
  });
}
let planWidthWatch = null;
let planWidthSeen = new WeakMap();
function watchPlanWidth(page) {
  if (typeof ResizeObserver !== 'function' || planWidthSeen.has(page)) return;
  planWidthWatch?.disconnect?.();
  planWidthSeen = new WeakMap([[page, true]]);
  let width = page.getBoundingClientRect().width;
  planWidthWatch = new ResizeObserver(() => {
    const now = page.getBoundingClientRect().width;
    if (Math.abs(now - width) < 1) return;
    width = now;
    queuePlanFit();
  });
  planWidthWatch.observe(page);
}
let planFitQueued = false;
function queuePlanFit() {
  if (planFitQueued) return;
  planFitQueued = true;
  (window.requestAnimationFrame ?? setTimeout)(() => {
    planFitQueued = false;
    fitAssessmentPlan();
  });
}
if (typeof window !== 'undefined') window.addEventListener?.('resize', queuePlanFit);

// A chart opened at one of its records (Open in Orders): the section and the item, checked.
function requestedRecordItem() {
  if (typeof window === 'undefined') return null;
  const params = new URL(window.location.href).searchParams;
  const tab = params.get('open_section');
  const id = params.get('open_item')?.trim();
  return ['encounters', 'notes', 'orders'].includes(tab) && /^[A-Za-z0-9:._-]{1,120}$/.test(id ?? '') ? { tab, id } : null;
}
function requestedPatientId() {
  if (typeof window === 'undefined') return null;
  const value = new URL(window.location.href).searchParams.get('patient_id')?.trim();
  return value || null;
}

// The dashboard stays closed until account setup is finished: during setup every load
// goes to the account page. No record is an established account, and only the tab that
// opened the invitation holds a setup (accountState.js).
function setupHoldsDashboard() {
  try {
    return accountPhase(readAccount(availabilityStore())) === 'setup';
  } catch {
    return false;
  }
}

// A clean slate: the encounters, notes and orders this device kept, her conversations with
// Kara in each chart, and what it kept of the day are let go, so every chart stands as the
// record system holds it and the day is stated from the next sign-in. It happens once on each
// device for the slate named here, and again whenever the page is opened with `fresh` in its
// address, which then leaves the address. Her hours and her settings stay.
const SLATE_KEY = 'aleron.physician.slate';
const SLATE = '2026-11-18';
// Where aiColleague.js keeps a chart's conversations with Kara, by patient.
const KARA_KEPT_PREFIX = 'aleron.physician-ai.v1:';
function clearKaraKept(storage) {
  const keys = [];
  for (let index = 0; index < (storage?.length ?? 0); index += 1) {
    const key = storage.key(index);
    if (typeof key === 'string' && key.startsWith(KARA_KEPT_PREFIX)) keys.push(key);
  }
  keys.forEach((key) => storage.removeItem(key));
  // What the encounter brief, which the app no longer has, kept of its topics.
  storage.removeItem('aleron.physician.brief-topics.v1');
}
function startClean() {
  if (typeof window === 'undefined') return;
  const kept = recordStorage();
  let asked = false;
  try {
    const address = new URL(window.location.href);
    asked = address.searchParams.has('fresh');
    if (asked) {
      address.searchParams.delete('fresh');
      window.history?.replaceState?.(null, '', `${address.pathname}${address.search}${address.hash}`);
    }
  } catch {}
  try {
    if (!kept || (!asked && kept.getItem(SLATE_KEY) === SLATE)) return;
    clearRecords(kept);
    clearKaraKept(kept);
    forgetDay();
    kept.setItem(SLATE_KEY, SLATE);
  } catch {}
}

async function boot() {
  if (setupHoldsDashboard()) {
    window.location.replace(`./account.html${window.location.search}`);
    return;
  }
  startClean();
  try {
    const deepLinkPatientId = requestedPatientId();
    const bundle = await getPhysicianBundle(deepLinkPatientId);
    state.queue = bundle.queue ?? [];
    state.source = bundle.source ?? 'backend';
    [state.workspacePreview, state.morningOnFile, state.karaDrafts, state.assessmentPlans] = state.source === 'fixture' ? await Promise.all([loadWorkspacePreview(), loadMorningOnFile(), loadKaraDrafts(), loadAssessmentPlans()]) : [null, null, null, null];
    state.railCollapsed = readRailCollapsed(railStorage());
    state.recentPatients = readRecentPatients(railStorage());
    // Crossing the narrow line draws the rail in or out again.
    NARROW_WINDOW?.addEventListener?.('change', () => render());
    state.karaSettings = readKaraSettings(railStorage());
    installKaraSettings();
    if (sessionChromeActive()) {
      state.session = readStoredSession(sessionStore());
      if (state.session === 'signed_out') {
        goToLogin();
        return;
      }
    }
    startWorkspaceClock();
    startVisitTicker();
    loadKaraMorning();
    state.apiBaseUrl = (await import('./runtimeConfig.js')).PHYSICIAN_RUNTIME_CONFIG.apiBaseUrl;
    await adoptCase(bundle.case);
    state.activePatientId = deepLinkPatientId
      ?? bundle.case?.patient_packet?.patient_id
      ?? bundle.case?.patient_id
      ?? state.queue[0]?.patient_id
      ?? null;
    if (deepLinkPatientId && state.activePatientId !== deepLinkPatientId) {
      await loadCase(deepLinkPatientId);
    }
    if (deepLinkPatientId) state.activeTab = chartFirstTab();
    const linkedItem = deepLinkPatientId ? requestedRecordItem() : null;
    if (linkedItem) {
      state.activeTab = linkedItem.tab;
      state.recordSelection = { ...state.recordSelection, [linkedItem.tab]: linkedItem.id };
    }
    if (sessionChromeActive()) {
      // Without a deep link she lands on Home, after sign in and on reload alike.
      if (!deepLinkPatientId) {
        landOnHome();
        // The case read at the start counts as the open chart, so opening that patient's
        // chart from Home resumes it. It resumes where any chart opens: on the Plan.
        state.activeTab = chartFirstTab();
      }
      installSessionChrome();
    }
    render();
  } catch (error) {
    const accessFailure = state.source !== 'fixture' && /401|403|authorization|session/i.test(error.message);
    renderFatalError(
      app,
      accessFailure ? 'Direct staging access unavailable.' : 'Dashboard unavailable.',
      error.message,
    );
  }
}

boot();
