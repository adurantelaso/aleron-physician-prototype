import { esc } from './html.js?v=html-1';
import { dayTime } from './dates.js?v=dates-1';
import { karaSettingsButtonHTML } from './karaSettings.js?v=amd-1';
import { COMPOSER_ACTIONS, composerAction, composerButtonHTML, composerProblemHTML, voiceBarHTML } from './karaComposer.js?v=amd-1';
import { railGroupHTML, railHeadHTML, railLayoutHTML, railListHTML, railNewHTML, railRowHTML } from './sideRail.js?v=amd-1';


function array(value) {
  return Array.isArray(value) ? value : [];
}

// When something was said, as every screen says a day and a time: "Today 4:30 PM".
function formatActivity(value) {
  if (!value) return 'No activity';
  return esc(dayTime(value) || value);
}

// The line under an answer names the model that gave it, as provenance. The fixture's own
// line is not shown, and the line never says the case is synthetic.
function shownSourceLine(value) {
  const source = String(value ?? '').trim();
  if (!source || /illustrative fixture|synthetic fixture|illustrative-fixture/i.test(source)) return '';
  return source.replace(/\s*·\s*synthetic cases?\b/gi, '').trim();
}

const COPY_GLYPH = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';

// There is one other party in this conversation, so no turn carries her name or her
// picture: the physician's words sit in a bubble on the right and Kara's run plain, as
// they do in any assistant. Each turn still says whose it is to a screen reader. A turn is
// what was said and nothing more: an answer carries no card of structured thoughts.
function messageView(message) {
  const physician = message.role === 'physician';
  const voiceSource = message.provider === 'xai_realtime' || /^xAI Voice\b/i.test(String(message.sourceLine ?? ''));
  const source = physician || voiceSource ? '' : shownSourceLine(message.sourceLine ?? message.model);
  const sourceLabel = source ? `<small>${esc(source)}</small>` : '';
  // Beneath each of her answers: a way to copy it, and when she said it.
  const said = message.created_at && !Number.isNaN(new Date(message.created_at).getTime())
    ? `<time datetime="${esc(message.created_at)}">${formatActivity(message.created_at)}</time>`
    : '';
  const meta = physician ? '' : `<footer class="ai-message-meta"><button type="button" class="ai-copy" data-ai-copy aria-label="Copy this answer" title="Copy">${COPY_GLYPH}</button>${said}</footer>`;
  return `<article class="ai-message ${physician ? 'physician' : 'assistant'}" aria-label="${physician ? 'You' : 'Kara AI'}">
    <p>${esc(message.content)}</p>
    ${sourceLabel}
    ${physician ? '' : sourcesView(message.sources)}
    ${meta}
  </article>`;
}

// What an answer rests on, when Kara looked published evidence up for it: each source by
// its title, opening in a tab of its own.
function sourcesView(sources) {
  const listed = array(sources).filter((source) => /^https?:\/\//i.test(String(source?.url ?? '')));
  if (!listed.length) return '';
  return `<section class="ai-sources" aria-label="Sources"><h3>Sources</h3><ul>${listed.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title || source.url)}</a></li>`).join('')}</ul></section>`;
}

// Kara's answer while she is writing it. Her words appear as they arrive; until the first
// of them, and while she looks something up, one quiet line says what she is doing.
function liveReplyView(turn) {
  const text = String(turn.text ?? '');
  const doing = String(turn.step ?? '').trim() || (text.trim() ? '' : 'Reading the chart');
  return `<article class="ai-message assistant ai-live-reply" data-ai-live-reply aria-label="Kara AI" aria-busy="true">
    <p data-ai-live-text${text ? '' : ' hidden'}>${esc(text)}</p>
    <div class="ai-working-response" data-ai-live-status role="status"${doing ? '' : ' hidden'}><span class="ai-working-copy" data-ai-live-label>${esc(doing)}</span><span class="ai-working-dots" aria-hidden="true"><span></span><span></span><span></span></span></div>
  </article>`;
}

// An answer that did not come, said where the answer would have been.
function failedReplyView(text) {
  return `<article class="ai-message assistant ai-message-failed" role="alert" aria-label="Kara AI">
    <p>${esc(text)}</p>
  </article>`;
}

function workingView(label, extraClass = '') {
  return `<article class="ai-message assistant ai-message-pending${extraClass}" role="status" aria-live="polite" aria-label="${esc(label)}">
    <div class="ai-working-response">
      <span class="ai-working-copy" aria-hidden="true">${esc(label)}</span>
      <span class="ai-working-dots" aria-hidden="true"><span></span><span></span><span></span></span>
    </div>
  </article>`;
}

function pendingMessageView(question, progress) {
  const status = String(progress?.label ?? 'Reasoning over the available clinical context.').trim();
  const physicianTurn = question ? `<article class="ai-message physician ai-message-pending" aria-label="You">
    <p>${esc(question)}</p>
  </article>` : '';
  return `${physicianTurn}${workingView(status)}`;
}

function voiceMessageView(turn) {
  const assistant = turn.role === 'assistant';
  const live = turn.final !== true;
  const turnKey = `${turn.role}:${turn.itemId}`;
  return `<article class="ai-message ${assistant ? 'assistant' : 'physician'} ai-voice-message${live ? ' is-live' : ''}" data-ai-voice-turn="${esc(turnKey)}" aria-label="${assistant ? 'Kara AI' : 'You'}">
    <p data-ai-voice-text>${esc(turn.text)}</p>
  </article>`;
}

function voiceWorkingView(voiceSession) {
  if (!['connecting', 'thinking'].includes(voiceSession.phase)) return '';
  if (array(voiceSession.turns).some((turn) => turn.role === 'assistant' && String(turn.text ?? '').trim())) return '';
  const label = voiceSession.phase === 'connecting'
    ? 'Joining the conversation'
    : String(voiceSession.detail ?? 'Reviewing the patient context');
  return workingView(label, ' ai-voice-working');
}

function clinicalThreadTitle(thread) {
  const raw = String(thread?.title ?? '').trim();
  const questions = array(thread?.messages).filter((message) => message.role === 'physician').map((message) => String(message.content ?? ''));
  const firstQuestion = questions[0] ?? '';
  // A stored title taken from one of the physician's questions, whole or cut short, gives
  // way to the opening question, so a topic keeps its name as the conversation goes on.
  const stem = raw.replace(/\.{3}$/, '');
  const fromQuestion = Boolean(stem) && questions.some((question) => question === raw || (question.length > stem.length && question.startsWith(stem)));
  const source = !raw || fromQuestion || /^(new conversation|untitled thread)$/i.test(raw) ? firstQuestion : raw;
  if (!source) return 'New conversation';
  const rules = [
    [/initial case review/i, 'Initial preventive review'],
    [/highest-priority clinical issues/i, 'Clinical priorities'],
    [/cross-cutting patterns?|patterns? deserve attention/i, 'Cross-domain risk review'],
    [/fatigue|reported symptoms?/i, 'Fatigue and symptom review'],
    [/overlooking|most likely to miss/i, 'Potential missed drivers'],
    [/medication.*symptom|longitudinal data/i, 'Medication and symptom review'],
    [/cardiometabolic/i, 'Cardiometabolic risk strategy'],
    [/renal|kidney/i, 'Renal trajectory review'],
    [/cancer.*screen/i, 'Cancer screening priorities']
  ];
  const matched = rules.find(([pattern]) => pattern.test(source));
  if (matched) return matched[1];
  const clean = source.replace(/[?.!]+$/g, '').replace(/^review\s+/i, '').trim();
  return clean;
}

function threadHasContent(thread) {
  return array(thread?.messages).length > 0
    || array(thread?.claims).length > 0
    || array(thread?.consultations).length > 0
    || array(thread?.drafts).length > 0;
}

function savedTopics(workspace) {
  return [...array(workspace.threads)]
    .filter(threadHasContent)
    .sort((a, b) => new Date(b.lastActivity ?? 0) - new Date(a.lastActivity ?? 0));
}

const PIN_GLYPH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6l-1 5.5 3 3V14H7v-1.5l3-3L9 4Z"/><path d="M12 14v6"/></svg>';

// The patient's topics, in the chart's side column (sideRail.js): the ones the physician
// pinned, then the rest by last activity. A row is the topic's name on one line, and the
// open row stands for the conversation's title, so the title is not said twice. The pin
// sits on the row it moves and shows when the row is pointed at. A conversation the service
// keeps cannot be pinned from here until the service can keep the pin.
function topicGroups(workspace) {
  const topics = savedTopics(workspace);
  return {
    topics,
    pinned: topics.filter((thread) => thread.pinned === true),
    recent: topics.filter((thread) => thread.pinned !== true)
  };
}

function topicList(workspace) {
  const { topics, pinned, recent } = topicGroups(workspace);
  const canPin = workspace.providerMode !== 'backend';
  const row = (thread) => {
    const selected = thread.threadId === workspace.activeThreadId;
    const isPinned = thread.pinned === true;
    const title = clinicalThreadTitle(thread);
    const label = isPinned ? 'Unpin this topic' : 'Pin this topic';
    const pin = canPin
      ? `<button type="button" class="ai-pin amd-button${isPinned ? ' on' : ''}" data-variant="tertiary" data-size="compact" data-shape="icon" data-ai-pin-thread="${esc(thread.threadId)}" aria-pressed="${isPinned}" aria-label="${label}: ${esc(title)}" title="${label}">${PIN_GLYPH}</button>`
      : '';
    return railRowHTML({ attrs: `data-ai-thread="${esc(thread.threadId)}"`, title, on: selected, hint: title, after: pin }, esc);
  };
  // "Recent" is named only when something is pinned above it.
  const group = (label, rows) => railGroupHTML({ label, heading: pinned.length > 0, rows: rows.map(row) }, esc);
  return topics.length ? railListHTML('Topics for this patient', `${group('Pinned', pinned)}${group('Recent', recent)}`, esc) : '';
}

// Away from its tab the conversation has no side column, so its head names the topic and
// lets the physician change it or start another. On a chart too narrow for the column, the
// tab's head does the same, and its own New topic starts another.
function topicSelect(workspace, { className = 'kara-dock-topic', offerNew = true } = {}) {
  const { topics, pinned, recent } = topicGroups(workspace);
  if (!topics.length) return '';
  const active = workspace.activeThreadId;
  const fresh = !topics.some((thread) => thread.threadId === active);
  const option = (thread) => `<option value="${esc(thread.threadId)}"${thread.threadId === active ? ' selected' : ''}>${esc(clinicalThreadTitle(thread))}</option>`;
  const listed = pinned.length
    ? `<optgroup label="Pinned">${pinned.map(option).join('')}</optgroup>${recent.length ? `<optgroup label="Recent">${recent.map(option).join('')}</optgroup>` : ''}`
    : recent.map(option).join('');
  return `<select class="${className}" data-ai-topic-select aria-label="Topic">${fresh ? '<option value="" selected>New topic</option>' : ''}${listed}${fresh || !offerNew ? '' : '<option value="">New topic</option>'}</select>`;
}

function emptyThread(thread) {
  const starters = [
    ['initial-review', 'Clinical priorities', 'What are the highest-priority clinical issues in this case?'],
    ['patterns', 'Cross-cutting patterns', 'What cross-cutting patterns deserve attention?'],
    ['symptoms', 'Reported symptoms', "What might explain this patient's reported symptoms?"],
    ['overlooking', 'Possible blind spots', 'What am I most likely to be overlooking?']
  ];
  const openings = [
    'I have the current patient context in view. Where would you like to start?',
    'I’m ready. What would you like to work through?',
    'The current record is loaded. What should we focus on first?'
  ];
  const key = String(thread?.threadId ?? thread?.thread_id ?? 'aleron');
  const openingIndex = [...key].reduce((total, character) => total + character.charCodeAt(0), 0) % openings.length;
  return `<section class="ai-empty" aria-label="Start a conversation">
    <span class="nav-icon kara-mark ai-empty-mark" aria-hidden="true"></span>
    <p class="ai-empty-opening">${esc(openings[openingIndex])}</p>
    <div class="ai-starter-chips">${starters.map(([id, label, question]) => `<button type="button" data-ai-starter="${id}" data-ai-question="${esc(question)}" aria-label="${esc(question)}" title="${esc(question)}"><strong>${esc(label)}</strong><span>${esc(question)}</span></button>`).join('')}</div>
  </section>`;
}

// The conversation itself: what was said, and the line to write on. It is built once and
// placed in the tab, beside the chart, or in a window of its own.
function conversationParts(workspace) {
  const thread = workspace.activeThread ?? workspace.threads.find((item) => item.threadId === workspace.activeThreadId);
  const messages = thread?.messages?.map((message) => messageView(message)).join('') ?? '';
  const unavailable = !workspace.fixtureMode && !workspace.providerAvailable
    ? `<section class="ai-unavailable"><h2>Model provider unavailable</h2><p>No configured provider is available for this patient workspace. No fallback answer was generated.</p></section>`
    : '';
  const providerError = workspace.providerError
    ? `<section class="ai-unavailable" role="alert"><h2>Model unavailable</h2><p>${esc(workspace.providerError)}</p></section>`
    : '';
  const providerPending = workspace.providerPending === true;
  const voiceSession = workspace.voiceSession ?? { phase: 'idle', turns: [], available: false };
  const voiceActive = ['connecting', 'listening', 'thinking', 'speaking'].includes(voiceSession.phase);
  const voiceTurns = array(voiceSession.turns).map((turn) => voiceMessageView(turn)).join('');
  const pendingQuestion = providerPending ? String(workspace.providerPendingQuestion ?? '').trim() : '';
  const pendingMessages = providerPending ? pendingMessageView(pendingQuestion, workspace.providerProgress) : '';
  // Kara's typed answer in this topic, while she writes it, and the line that stands in
  // for one that did not come.
  const karaTurn = workspace.karaTurn && workspace.karaTurn.threadId === thread?.threadId ? workspace.karaTurn : null;
  const karaError = !karaTurn && workspace.karaError && workspace.karaError.threadId === thread?.threadId ? failedReplyView(workspace.karaError.text) : '';
  const answering = Boolean(karaTurn);
  const conversationMessages = `${messages}${voiceTurns}${voiceWorkingView(voiceSession)}${pendingMessages}${karaTurn ? liveReplyView(karaTurn) : ''}${karaError}`;
  // The line and its one button, as on the dashboard (karaComposer.js): Talk while the line
  // is empty, where she can be spoken with; Send once something is typed; Stop while she is
  // answering. The line stays open while she answers, so the next question can be written.
  // Talking turns the line into the voice bar until End.
  const action = composerAction({ answering, canTalk: voiceSession.available && !providerPending });
  const button = providerPending
    ? `<button type="button" class="kara-ask-button amd-button" data-variant="primary" data-shape="icon" data-kara-ask-button data-action="send" aria-label="Wait for Kara AI to finish" title="Wait for Kara AI to finish" disabled>${COMPOSER_ACTIONS.send.glyph}</button>`
    : composerButtonHTML(action);
  const problem = voiceSession.phase === 'error' || voiceSession.phase === 'disconnected'
    ? composerProblemHTML(voiceSession.error || 'The conversation dropped. Talk again to pick it back up.', esc)
    : '';
  const composer = unavailable
    ? ''
    : voiceActive
      ? `<div class="ai-composer is-voice">${voiceBarHTML(voiceSession)}</div>`
      : `<form data-ai-composer class="ai-composer"><label for="ai-prompt">Ask Kara about this patient</label><div><textarea id="ai-prompt" name="message" rows="1" placeholder="Ask Kara about this patient"${providerPending ? ' disabled' : ''}></textarea>${button}</div>${problem}</form>`;
  const said = unavailable || (!conversationMessages ? emptyThread(thread) : `<div class="ai-message-list">${conversationMessages}</div>`);
  return {
    title: clinicalThreadTitle(thread),
    filled: Boolean(conversationMessages),
    inner: `<div class="ai-scroll" data-ai-scroll>${providerError}${said}</div>${composer}`
  };
}

function conversationRegion(parts, bar = '') {
  return `<main class="ai-conversation ${parts.filled ? 'has-messages' : 'is-empty'}" id="ai-conversation-panel" role="region" aria-label="${esc(parts.title)}" data-ai-current-thread tabindex="-1">
        ${bar}${parts.inner}
      </main>`;
}

function shownRegion(workspace, bar = '') {
  return conversationRegion(conversationParts(workspace), bar);
}

// Her picture, shown once in a chart: beside the headline. Nothing in the conversation
// repeats it.
const KARA_PICTURE = '<img class="ai-persona-avatar" src="assets/images/kara-persona.jpg" alt="" width="64" height="64" decoding="async">';

// Kara AI arranged as an assistant is: the patient's topics in a side column, her picture and
// name once at its head, and the conversation beside it. A chart no longer draws it (Jason,
// Nov 21: she opens beside the page, karaPanelView); it stays as the conversation's whole
// form, which the conversation's own tests read. `place` is 'window' while the conversation is
// in a window of its own.
export function aiColleagueView(workspace, { place = 'tab' } = {}) {
  if (!workspace) return `<header class="screen-head"><div><h1>Kara AI</h1></div></header><section class="ai-unavailable"><h2>AI workspace unavailable</h2><p>Patient context was not loaded.</p></section>`;
  const conversation = place === 'window'
    ? `<main class="ai-conversation is-away" id="ai-conversation-panel" role="region" aria-label="${esc(conversationParts(workspace).title)}">
        <section class="ai-away"><p>This conversation is open in its own window.</p><button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-kara-return>Return to chart</button></section>
      </main>`
    : shownRegion(workspace, '<div class="ai-conversation-bar"><button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-kara-window>Open in a new window</button></div>');
  return railLayoutHTML({
    head: railHeadHTML({ title: 'Kara AI', before: KARA_PICTURE, after: karaSettingsButtonHTML(), select: topicSelect(workspace, { className: 'side-rail-select', offerNew: false }) }, esc),
    create: railNewHTML('New topic', 'data-ai-new-thread', esc),
    list: topicList(workspace),
    page: conversation
  });
}

// The conversation in a chart (Jason, Nov 21): the chart has no page of Kara's, so this is
// where she is, beside the page that is open, or in a window of her own. Its head names Kara
// and the topic (the topic's select starts a new one), and carries the way to move her and,
// beside the page, her settings. Kara AI Chat on the rail is her switch, and beside the page
// the panel closes itself too (Jason, Nov 23), with the mark the sheets close by. Beside the
// chart the head says Kara AI, since the rail beside it names the patient; in its own window
// nothing else does, so the head names them.
const CLOSE_GLYPH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
// Beside the chart the panel also folds to a strip at the window's edge (Dec 7: beside a visit's
// transcript, Kara takes the place of "From this visit", and folds away when the page needs the
// room). Folded, only the strip shows: her mark and name, and the way back. What is on her line
// stays where it was, hidden with the conversation, until she opens the panel again.
const COLLAPSE_GLYPH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 6.5l5.5 5.5-5.5 5.5M6.5 6.5L12 12l-5.5 5.5"/></svg>';
const EXPAND_GLYPH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 6.5L5.5 12l5.5 5.5M17.5 6.5L12 12l5.5 5.5"/></svg>';
// Drawn with some warmth (Dec 7): her small portrait (the rail's mark) before her name and
// beside each of her answers, a line under the head saying what she has in view beside the
// chart, and the conversation on the page's warm ground so the line to write on stands out.
const CONTEXT_GLYPH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.75"/></svg>';
export function karaPanelView(workspace, { ownWindow = false, patientName = '', context = '' } = {}) {
  if (!workspace) return '';
  const title = ownWindow && patientName ? `Kara AI · ${esc(patientName)}` : 'Kara AI';
  const close = ownWindow ? '' : `<button type="button" class="kara-dock-close amd-button" data-variant="tertiary" data-size="compact" data-shape="icon" data-kara-collapse aria-label="Collapse Kara AI" title="Collapse">${COLLAPSE_GLYPH}</button><button type="button" class="kara-dock-close amd-button" data-variant="tertiary" data-size="compact" data-shape="icon" data-kara-close aria-label="Close Kara AI" title="Close">${CLOSE_GLYPH}</button>`;
  const strip = ownWindow ? '' : `<button type="button" class="kara-strip" data-kara-expand aria-label="Expand Kara AI" title="Expand Kara AI"><span class="kara-strip-go">${EXPAND_GLYPH}</span><span class="nav-icon kara-mark" aria-hidden="true"></span><span class="kara-strip-name">Kara AI</span></button>`;
  const seeing = !ownWindow && context ? `<p class="kara-dock-context">${CONTEXT_GLYPH}<span>In view</span><strong>${esc(context)}</strong></p>` : '';
  return `<header class="kara-dock-head">
      <div class="kara-dock-title"><span class="nav-icon kara-mark kara-dock-mark" aria-hidden="true"></span><h2>${title}</h2>${topicSelect(workspace)}</div>
      <div class="kara-dock-controls">${ownWindow ? '' : karaSettingsButtonHTML()}<button type="button" class="ai-place-control amd-button" data-variant="tertiary" data-size="compact" data-kara-popout>${ownWindow ? 'Return to chart' : 'Open in a new window'}</button></div>${close}
    </header>
    ${seeing}${shownRegion(workspace)}${strip}`;
}
