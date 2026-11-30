// The chart's home page, Assessment & Plan (Jason, Nov 21, 2026; drawn from the mockups in
// plan-door/v3). It opens on Problems, with the other assessment and plan bands below.
//
//   Problems        Problem | Findings | Risk area | Goal | Status.
//   Open questions  Question | Best answer | In practice | the In practice choice's button.
//   Plan            Separate Ideal and In practice views; Screening due under them.
//
// Problem proposals have their own review. Supporting suggestions are independently reviewable.
// Everything printed comes from assessmentPlan (planRecord.js) and the rules (problemRules.js);
// nothing here decides anything.
import { esc } from './html.js?v=html-1';
import { assessmentHeading, chevron, flagWord, navLink } from './assessmentViewParts.js?v=plan-1';
import { stepReference, phaseHeading } from './planSequence.js?v=plan-1';
import { supportingFace, supplementFace, flaggedTable, draftCitations, valueHTML, clinicalWords, measuredHTML, measurementWords, symptomsSubbandHTML } from './assessmentInventory.js?v=amd-2';
import { riskBandHTML } from './assessmentRiskView.js?v=amd-2';
import { assessmentRisks } from './assessmentRiskRules.js?v=amd-2';
import { shortDay } from './dates.js?v=dates-1';
import { findingDate, practiceWords, PRACTICE_REASONS } from './planRecord.js?v=amd-2';
import { ACTION_WORDS, actionsHTML, formHTML, keepTogether, say, sayTail, slug } from './planView.js?v=amd-1';

// A sentence's first word in lower case where it is an ordinary word ("Below", "Find"), never
// an abbreviation, a name with capitals inside it ("LDL-C", "HbA1c") or a name with its number
// ("Zone 2").
const lowerFirst = (value) => String(value ?? '').replace(/^(?!Zone \d)\p{Lu}\p{Ll}*(?=[\s,;:.'’-]|$)/u, (word) => word.toLowerCase());
const capital = (value) => String(value ?? '').replace(/^\p{Ll}/u, (letter) => letter.toUpperCase());
const day = (value, now) => shortDay(value, { now, withYear: true });

// The newest day a band's proposal reads from: the findings its rows are judged on and the
// findings its links print.
function resultsDay(page, now) {
  const days = page.assessment?.groups?.length ? [] : [page.assessment?.resultsAt].filter(Boolean);
  for (const group of page.assessment?.groups ?? []) {
    for (const problem of group.problems) if (problem.face?.findingAt) days.push(String(problem.face.findingAt).slice(0, 10));
    for (const item of group.link?.findings ?? []) if (item.at) days.push(String(item.at).slice(0, 10));
  }
  const newest = days.filter((item) => /^\d{4}-\d{2}-\d{2}$/.test(item)).sort().at(-1);
  return newest ? day(`${newest}T12:00:00`, now) : '';
}

// Her decision on an item, as the history and the band's head say it: "Confirmed by Dr.
// Reyes, Nov 21, 2026".
const byLine = (what, by, at, now) => [what, by ? `by ${by}` : '', at ? day(at, now) : ''].filter(Boolean).join(' ').replace(/ (?=\w{3} \d{1,2}, \d{4}$)/, ', ');
function trailLines(item, now) {
  return (item?.trail ?? []).filter((step) => step.what !== 'drafted' && (step.by || step.at)).map((step) => byLine(capital(step.what), step.by, step.at, now));
}

// ---- Who wrote it ----

// A row is proposed (Aleron's, not yet hers) when its band was never confirmed, or when it
// arrived or changed after she confirmed it.
// Short phrases in narrow cells (an outcome, a figure, a best answer): the last two words never
// part, hyphenated or not, so no line holds one word.
const sayLast = (text) => esc(keepTogether(String(text ?? '')).replace(/ ([^ ]+ *)$/, '\u00a0$1'));
// An outcome that opens its model holds the period that ends it, outside its underline, so a
// link that wraps never leaves the period at the start of a line (J3).
const outcomeLink = (attrs, outcome) => navLink(attrs, `<span class="ap-link-text">${sayLast(outcome)}</span>.`, 'ap-link ap-link-stop');
// A citation (an author and a year) is not split across lines.
const citation = (source) => esc(String(source ?? '').trim().replace(/ +/g, '\u00a0'));
const isProposed = (item) => item?.state === 'proposed';
// A language model's item from a plan on file is proposed like a rule's, and only her own
// decision on it makes it hers (Jason, Nov 25: the plan is inferred from the record).
const proposedRow = item => isProposed(item) && !['record', 'physician'].includes(item.origin);
// The words that mark a band a language model wrote (a plan on file), said once in its head.
const DRAFTED_BY_AI = 'Drafted by Kara';
const draftedBy = (page) => (page?.inferred ? DRAFTED_BY_AI : '');
const field = proposed => proposed ? ' is-proposed' : '';

// A suggestion sits with its problem or question, with its sources and its own decisions.
function draftCard(draft, form, context, hostId = '') {
  const text = String(draft.text ?? '').trim();
  if (draft.state === 'dismissed' || !text) return '';
  const sources = draft.citation ?? draftCitations(draft);
  const source = sources ? `<span class="ap-line ap-source">${measuredHTML(keepTogether(`Sources · ${sources}`))}</span>` : '';
  const id = `ap-draft-${slug(draft.id)}`, key = esc(draft.id);
  const adopted = ['confirmed','edited'].includes(draft.state);
  const editing = !adopted && form?.kind === 'draft' && form.id === draft.id;
  const label = context && !adopted ? `<p class="ap-draft-context">${esc(context)}</p>` : '';
  const words = adopted ? `<p class="ap-draft-hers" data-ap-draft="${key}">${say(text)}</p>` : editing
    ? `<form id="${id}-form" data-ap-draft-form="${key}"><label class="ap-edit-label" for="${id}-words">Edit wording</label><textarea class="amd-input" id="${id}-words" name="words" rows="3" maxlength="400">${esc(form.draft?.words ?? text)}</textarea>${form.problem ? `<p class="error-line" role="alert">${esc(form.problem)}</p>` : ''}</form>`
    : `<p class="ap-draft-words" id="${id}">${esc(text)}</p>`;
  const buttons = adopted ? '' : editing ? `<button type="submit" form="${id}-form" class="amd-button" data-variant="secondary" data-size="compact">Save</button><button type="button" class="amd-button" data-variant="tertiary" data-size="compact" data-ap-draft-cancel>Cancel</button>` : ['Accept','Edit','Dismiss'].map(verb=>`<button type="button" class="ap-link" data-ap-draft-${verb.toLowerCase()}="${key}" aria-describedby="${id}">${verb}</button>`).join('');
  return `<article class="ap-draft-card${adopted ? '' : ` ap-draft${editing ? ' is-editing' : ''}`}" data-plan-row="draft:${key}" data-ap-host="${esc(hostId)}"${adopted ? '' : ` data-ap-draft="${key}"`}><div class="ap-draft-layout"><div class="ap-draft-main">${label}${words}${source}</div>${buttons ? `<div class="ap-buttons" role="group" aria-label="Suggestion actions">${buttons}</div>` : ''}</div></article>`;
}

// A draft's history, for the rows it attaches to: who drafted it and what she did with it.
function draftHistory(draft, now) {
  if (draft.state === 'proposed') return [];
  const lines = [`Suggested: ${draft.drafted ?? draft.text}`];
  for (const item of draft.history ?? []) {
    if (item.what === 'accepted') lines.push(byLine('Accepted', item.by, item.at, now));
    if (item.what === 'edited') lines.push(`${byLine('Edited', item.by, item.at, now)}: ${item.value}`);
    if (item.what === 'dismissed') lines.push(byLine('Dismissed', item.by, item.at, now));
  }
  return lines;
}

// ---- Links out ----

// A finding opens its result in Patient Data; an estimate opens its model in Risk Modeling; an
// order's status opens it in Orders. Each page offers the way back (main.js).
// Keep the treatment, sampling and source qualifiers on the face, outside its link.
function findingPhrase(attrs, words) {
  const tail = words.search(/(?:^|\s)on\s|\s+at intake\b|\s+\(intake\b|,\s+one reading\b/i);
  const primary = tail < 0 ? words : words.slice(0, tail);
  return (attrs && primary ? navLink(attrs, measuredHTML(primary)) : measuredHTML(primary)) + (tail < 0 ? '' : measuredHTML(words.slice(tail)));
}
const orderStatus = (state) => (state.orderId
  ? navLink(`data-ap-order="${esc(state.orderId)}"`, `<span class="rec-status is-${esc(state.tone ?? 'due')}">${esc(state.label)}</span>`, 'ap-link ap-order-status')
  : `<span class="rec-status is-${esc(state.tone ?? 'due')}">${esc(state.label)}</span>`);
// A source the page can name: a guideline or a paper, never one of the app's own file names.
const sourceWords = (source) => (/\.(md|js|json)\b/.test(String(source ?? '')) ? '' : String(source ?? ''));

// ---- The Assessment ----

const issueByDomain = new Map([
  ['cardiovascular', 'CKM'], ['kidney', 'CKM'], ['metabolic', 'CKM'],
  ['neurologic', 'Neurodegen'], ['cancer', 'Cancer']
]);
const issueOrder = [...new Set(issueByDomain.values())];

// Population-level associations for the Problems display. These references
// do not contribute to the chart's modeled risks or plan decisions.
const dementiaFactors = 'https://pubmed.ncbi.nlm.nih.gov/39096926/';
const riskAssociation = (area, relationship, source) => ({ area, relationship, source });
const hypertensionAssociations = [riskAssociation('Neurodegen', 'Midlife hypertension and dementia', dementiaFactors)];
const ldlAssociations = [riskAssociation('Neurodegen', 'High LDL cholesterol in midlife and dementia', dementiaFactors)];
const supportingRiskAssociations = new Map([
  ['rule:hypertension-untreated', hypertensionAssociations],
  ['rule:hypertension-above-goal', hypertensionAssociations],
  ['rule:low-cardiorespiratory-fitness', [
    riskAssociation('Neurodegen', 'Lower midlife fitness and dementia', 'https://pubmed.ncbi.nlm.nih.gov/23381040/'),
    riskAssociation('Cancer', 'Lower fitness and colon cancer incidence', 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2806585')
  ]],
  ['rule:central-adiposity', [
    riskAssociation('Neurodegen', 'Midlife central adiposity and dementia', 'https://pubmed.ncbi.nlm.nih.gov/18367704/'),
    riskAssociation('Cancer', 'Central adiposity and colorectal cancer', 'https://www.nature.com/articles/s41366-024-01680-7')
  ]]
]);

function riskAssociations(problem, signal) {
  if (['gene:LDLR', 'rule:ldl-above-goal-on-statin'].includes(problem.rowId) && signal?.labs?.some(lab => lab.key === 'ldl_c' && /\bhigh\b/i.test(lab.flag ?? ''))) return ldlAssociations;
  return supportingRiskAssociations.get(problem.rowId) ?? [];
}

function issuesByProblem(risks) {
  const byRow = new Map();
  for (const { drivers, reads } of risks) {
    const labels = reads.map((read) => issueByDomain.get(read.link?.domain)).filter(Boolean);
    for (const { rowId } of drivers) {
      if (!byRow.has(rowId)) byRow.set(rowId, new Set());
      for (const label of labels) byRow.get(rowId).add(label);
    }
  }
  return byRow;
}

function relationshipNote(problem, group, signal) {
  if (problem.ifConfirmed) {
    const join = group.link?.ifConfirmed?.find((item) => item.rowId === problem.rowId);
    return join?.words ?? '';
  }
  if (problem.rowId === 'rule:elevated-lipoprotein-a' && group.link) {
    if (!signal?.negativeLpa) return group.link.words;
    const tested = signal.variant?.genes_tested ? ` in ${signal.variant.genes_tested} genes tested` : ' detected';
    return `Inherited Lp(a) risk. No pathogenic variant${tested} (panel did not test LPA).`;
  }
  if (problem.rowId === 'rule:tobacco-use') return 'Contributes to vascular risk.';
  return '';
}

function problemStatus(problem) {
  if (proposedRow(problem.name)) return 'Proposed';
  if (problem.state === 'deferred' || problem.state === 'declined') return problem.status?.label ?? '';
  if (problem.reviewEdited) return 'Edited';
  if (['rule', 'ai'].includes(problem.name.origin) && problem.name.state === 'confirmed') return 'Accepted';
  return problem.status?.label ?? '';
}

// The rule faces can contain several results. Recognize their secondary analytes
// so each keeps its own line and opens the corresponding result.
const secondaryFindingKeys = {
  'apob': 'lab:apob', 'bmi': 'reading:bmi', 'creatinine': 'lab:creatinine',
  'fasting glucose': 'lab:fasting_glucose', 'free t4': 'lab:free_t4'
};
const findingParts = (text) => String(text ?? '').split(/;\s+|,\s+(?=(?:ApoB|creatinine|fasting glucose|free T4)\s)/i).filter(Boolean);
const findingText = (finding) => finding.text ?? `${finding.label} ${finding.result}`;
const comparableFinding = (finding) => measurementWords(findingText(finding)).replace(/^office bp /, 'office ').split(/(?:, | on | at intake\b)/, 1)[0];
const sameFinding = (a, b) => comparableFinding(a) === comparableFinding(b);

function problemFindings(problem, row, ctx) {
  const keyFor = (text) => Object.entries(secondaryFindingKeys).find(([label]) => text.toLowerCase().startsWith(`${label} `))?.[1];
  const summary = findingParts(supplementFace(problem.face?.text)).map((text, index) => ({
    text, at: problem.face?.findingAt, key: index === 0 ? problem.findingLink?.key : keyFor(text)
  }));
  for (const item of supportingFace(problem, ctx.inventory, ctx.signal, ctx.actions, ctx.problemIds, ctx.flags)) {
    if (!summary.some((seen) => sameFinding(item, seen))) summary.push(item);
  }
  const recorded = (row?.findings ?? []).flatMap((finding) => findingParts(finding.text).map((text) => {
    const match = summary.find((item) => sameFinding(item, { text }));
    return { ...finding, ...match, text, at: finding.at || match?.at, key: match?.key ?? finding.key ?? keyFor(text) };
  }));
  for (const item of recorded) if (!summary.some((seen) => sameFinding(item, seen))) summary.push(item);
  const all = [...recorded, ...summary.filter((item) => !recorded.some((seen) => sameFinding(item, seen)))];
  return { summary, all };
}

function findingHTML(finding, rowId) {
  const attrs = finding.view ? `data-patient-data-view="${esc(finding.view)}"`
    : finding.key ? `data-ap-finding="${esc(finding.key)}" data-ap-from="${esc(rowId)}"` : '';
  if (finding.flag) return `${navLink(attrs, `${esc(finding.label)} ${valueHTML(finding.result)}`)} (${flagWord(finding.flag)})`;
  return findingPhrase(attrs, finding.text);
}

function problemFindingPreview(findings, problem, { opened, body, findingDay }) {
  const limit = 3;
  const extra = findings.length - limit;
  const count = `+${extra} ${extra === 1 ? 'finding' : 'findings'}`;
  const toggle = extra > 0 ? `<button type="button" class="ap-disclose ap-link ap-more-findings" data-plan-open="${esc(problem.rowId)}" aria-controls="${esc(body)}" aria-expanded="${opened}" aria-label="${esc(`${opened ? 'Hide findings' : count} for ${problem.name.text}`)}">${opened ? 'Hide findings' : count}</button>` : '';
  const lines = findings.slice(0, limit).map((finding, index) => {
    const intake = index === 0 && finding.key?.startsWith('intake:') ? ' (intake)' : '';
    const date = index === 0 && findingDay && !findingText(finding).includes(findingDay) ? ` <span class="ap-source ui-small">${esc(findingDay)}</span>` : '';
    return `<li class="ap-finding-line"><span class="ap-finding-value">${findingHTML(finding, problem.rowId)}${intake}${date}</span>${index === limit - 1 ? toggle : ''}</li>`;
  });
  return lines.length ? `<ul class="ap-finding-preview" role="list">${lines.join('')}</ul>` : '';
}

function problemCells(problem, toggle, findings, { opened, body, findingDay }) {
  const goal = problem.goal?.text ? say(capital(problem.goal.text)) : '';
  let qualification = '';
  if (problem.toConfirm) {
    if (problem.toConfirmWhat) qualification = `${problem.toConfirmWhat}, not confirmed`;
    else if (problem.rowId === 'rule:short-broken-sleep') qualification = 'Cause unclear';
    else if (!/^(suspected|possible)\b/i.test(problem.name.text)) qualification = 'Diagnosis unconfirmed';
  }
  const status = problemStatus(problem);
  const statusNote = status && status !== 'Proposed' ? status : '';
  const notes = [qualification, statusNote].filter(Boolean);
  const note = notes.length ? `<span class="ap-line ap-problem-note">${say(notes.join(' · '))}</span>` : '';
  const preview = problemFindingPreview(findings, problem, { opened, body, findingDay });
  return `<td class="ap-name-cell"><span class="ap-row-name">${toggle}<span class="plan-name">${say(problem.name.text)}</span></span>${note}</td><td>${preview}</td><td>${goal}</td>`;
}

// A problem opened: everything behind it. Its findings with their days, its reasoning, its
// history (who drafted it, who confirmed or changed it, and Kara's drafts on it), and the
// actions its state allows, or the form one of them opened.
function problemOpenHTML(problem, findings, drafts, { form, now, relationship, associations, reported = [], review = false, suggestions = '' }) {
  // Its findings, then what the patient reported that its rule declares evidence of it.
  const evidence = [
    ...findings.map((item) => {
      const metadata = [item.reference && `Reference: ${item.reference}`, item.source, item.at && findingDate(item, now)].filter(Boolean).join(' · ');
      return `<li>${findingHTML(item, problem.rowId)}${metadata ? ` <span class="plan-date">${say(metadata)}</span>` : ''}</li>`;
    }),
    ...reported.map((item) => `<li>${say(`Reported: ${lowerFirst(item.label)}${item.duration ? `, ${lowerFirst(item.duration)}` : ''}${item.source ? ` (${clinicalWords(item.source)})` : ''}`)}</li>`)
  ].join('');
  const sentences = [relationship, ...problem.sentences.map((sentence) => sentence.text)].filter(Boolean).join(' ');
  const riskEvidence = associations.map(({ area, relationship, source }) => `<li>${esc(area)} · <a class="ap-link" href="${esc(source)}" target="_blank" rel="noopener noreferrer">${esc(relationship)}</a></li>`).join('');
  const clinicalStatus = problem.status?.label;
  const history = [...(problem.history ?? []), ...trailLines(problem.name, now).filter((line) => !(problem.history ?? []).includes(line)), ...drafts.flatMap((draft) => draftHistory(draft, now))];
  const parts = [
    evidence ? `<div class="ap-open-part"><h4>Evidence</h4><ul class="ap-list">${evidence}</ul></div>` : '',
    sentences ? `<div class="ap-open-part"><h4>Reasoning</h4><p class="plan-why">${say(sentences)}</p></div>` : '',
    riskEvidence ? `<div class="ap-open-part"><h4>Risk associations</h4><ul class="ap-list">${riskEvidence}</ul></div>` : '',
    draftBody(suggestions),
    clinicalStatus && clinicalStatus !== problemStatus(problem) ? `<p class="ap-line">${say(clinicalStatus)}</p>` : '',
    history.length ? `<div class="ap-open-part plan-history"><h4>History</h4><ul>${history.map((line) => `<li>${say(line)}</li>`).join('')}</ul></div>` : '',
    form?.rowId === problem.rowId ? formHTML(form, { id: problem.rowId, actions: problem.actions }) : review ? '' : actionsHTML({ id: problem.rowId, actions: problem.actions })
  ].filter(Boolean);
  return `<div class="plan-open">${parts.join('')}</div>`;
}

function disclosure(id, name, opened, controls) {
  return `<button type="button" class="ap-disclose" id="plan-${slug(id)}-toggle" aria-controls="${esc(controls)}" aria-expanded="${Boolean(opened)}" aria-label="${esc(`${opened ? 'Hide' : 'Show'} ${name}`)}" data-plan-open="${esc(id)}">${chevron}</button>`;
}

function problemReviewHTML(problem, proposed) {
  if (!proposed && !problem.actions?.length) return '';
  const id = esc(problem.rowId);
  const name = esc(problem.name.text);
  const accept = proposed
    ? `<button type="button" class="ap-link ap-act-primary" data-plan-accept="${id}" aria-label="Accept ${name}">Accept</button>`
    : '';
  const visibleActions = (problem.actions ?? []).filter((a) => ['change', 'dismiss'].includes(a));
  const actions = visibleActions.map((action) => {
    const label = action === 'change' ? 'Edit' : 'Remove';
    return `<button type="button" class="ap-link" data-plan-action="${esc(action)}" data-plan-row-id="${id}" aria-label="${esc(label)} ${name}">${label}</button>`;
  }).join('');
  return `<div class="ap-inline-actions" role="group" aria-label="Actions for ${name}">${accept}${actions}</div>`;
}

function groupHTML(group, ctx, issue) {
  const { open, rows, form, now } = ctx;
  const drafts = ctx.drafts.filter((draft) => draft.groupId === group.id).map((draft) => ({
    draft, owner: group.problems.find((problem) => draft.rows.includes(problem.rowId))?.rowId ?? group.problems[0]?.rowId
  }));
  const colspan = ctx.hasActions ? 4 : 3;
  const trs = [];
  // A plan on file groups its problems by what links them, and names the link over them.
  const linked = group.link?.origin === 'ai' && group.link.words;
  if (linked) trs.push(`<tr class="ap-subhead"><th scope="rowgroup" colspan="${colspan}">${say(capital(group.link.words))}</th></tr>`);
  group.problems.forEach((problem, index) => {
    const opened = open.has(problem.rowId) || form?.rowId === problem.rowId;
    const body = `plan-${slug(problem.rowId)}-open`;
    const marked = proposedRow(problem.name);
    const fresh = ctx.legacyConfirmation && marked;
    const id = esc(problem.rowId);
    const actions = problemReviewHTML(problem, marked);
    const findingDay = fresh ? day(problem.face?.findingAt, now) : '';
    const findings = problemFindings(problem, rows.get(problem.rowId), ctx);
    const related = ctx.issues.get(problem.rowId);
    const associations = riskAssociations(problem, ctx.signal);
    const issues = issueOrder.filter((label) => label === issue || related?.has(label) || associations.some(({ area }) => area === label));
    trs.push(`<tr class="ap-row${field(marked)}${opened ? ' is-open' : ''}" data-plan-row="${id}">${problemCells(problem, disclosure(problem.rowId, problem.name.text, opened, body), findings.summary, { opened, body, findingDay, issues })}${ctx.hasActions ? `<td class="ap-act">${actions}</td>` : ''}</tr>`);
    if (opened) {
      const own = drafts.map(({ draft }) => draft).filter((draft) => draft.rows.includes(problem.rowId));
      const suggestions = drafts.filter(({ owner }) => owner === problem.rowId).map(({ draft }) => draftCard(draft, ctx.apForm, '', group.id)).join('');
      const reported = (ctx.symptoms?.items ?? []).filter((item) => item.accountedBy?.rowId === problem.rowId);
      const relationship = index === 0 && (group.kind === 'ckm' || linked) ? group.link?.detail : relationshipNote(problem, group, ctx.signal);
      trs.push(`<tr class="ap-open-row" id="${body}"><td colspan="${colspan}">${problemOpenHTML(problem, findings.all, own, { form, now, reported, relationship, associations, review: Boolean(actions), suggestions })}</td></tr>`);
    }
  });
  return trs.join('');
}

const problemFooter = '<div class="ap-foot"><button type="button" class="ap-link" data-plan-add>Add problem</button></div>';

// Beside Kara or a visit, the Assessment folds to one line a group: its name and what is at
// stake. The line opens the whole band.
function groupName(group) {
  if (group.kind === 'ckm') return `CKM risk · ${group.problems.length} problems`;
  return group.problems[0]?.name.text ?? '';
}
function stakeWords(group) {
  const stake = group.atStake;
  if (!stake) return '';
  if (stake.figure) return `${stake.outcome}, ${lowerFirst(stake.figure.text)}`;
  const applies = (stake.reads ?? []).filter((read) => read.applies);
  if (applies.length) return applies.map((read) => `${read.outcome} ${read.value}`).join(', ');
  return stake.outcome;
}

// Under the foot: Add problem (her own, plain), and the rows set aside (dismissed, resolved,
// ruled out), each with what it can still do (Restore), so nothing the Plan offered is lost.
function keptHTML(ctx) {
  const add = ctx.form?.kind === 'add'
    ? formHTML(ctx.form, null)
    : '';
  const settled = (ctx.settled ?? []).map((row) => `<li data-plan-row="${esc(row.id)}"><span class="ap-kept-name">${say(row.name)}</span> <span class="rec-status is-${esc(row.status?.tone ?? 'open')}">${esc(row.status?.label ?? '')}</span>${ctx.form?.rowId === row.id ? formHTML(ctx.form, row) : actionsHTML(row)}</li>`).join('');
  return settled || add ? `<div class="ap-kept">${settled ? `<h4>Resolved, ruled out or dismissed</h4><ul class="ap-list ap-kept-list">${settled}</ul>` : ''}${add}</div>` : '';
}

function assessmentHTML(page, ctx) {
  const assessment = page.assessment;
  const hasActions = assessment.groups.some(group => group.problems.some(problem => proposedRow(problem.name) || problem.actions?.length));
  const problem = ctx.apForm?.kind === 'error' && ctx.apForm.problem ? `<p class="error-line" role="alert">${esc(ctx.apForm.problem)}</p>` : '';
  const changes = assessment.confirmation.reopened && assessment.confirmation.changes.length
    ? `<p class="ap-changes">${say(`Changed since it was confirmed: ${assessment.confirmation.changes.join('; ')}.`)}</p>`
    : '';
  // A member with no problem on record: the page says so, accounts for what is flagged and
  // reported, and says what the app's models grade above their lowest grade (stage J2b). It
  // is as short beside Kara as it is wide, so it is never folded.
  if (assessment.groups.length && ctx.folds && !ctx.assessmentOpen && ctx.form?.kind !== 'add') {
    const lines = assessment.groups.map((group) => `<li><span class="ap-fold-name">${say(groupName(group))}</span>${stakeWords(group) ? ` <span class="ap-fold-stake">${say(stakeWords(group))}</span>` : ''}</li>`).join('');
    const fold = `<button type="button" class="ap-disclose" data-ap-unfold aria-expanded="false">${chevron}Show all</button>`;
    return `<section class="instrument-panel patient-data-panel patient-data-panel-table ap-band is-folded" aria-label="Problems" data-ap-band="assessment">${assessmentHeading('Problems', draftedBy(page), { control: fold }).standalone}${problem}${changes}<ul class="ap-fold">${lines}</ul>${problemFooter}</section>`;
  }
  const groupCtx = { ...ctx, legacyConfirmation: assessment.confirmation.at, drafts: ctx.assessmentDrafts, hasActions };
  const hasSlot = assessment.groups.some(group => group.problems.length);

  const cols = `<colgroup><col class="ap-col-problem"><col class="ap-col-findings"><col class="ap-col-goal">${hasActions ? '<col class="ap-col-act">' : ''}</colgroup>`;
  const none = assessment.groups.length ? '' : `<div class="ap-none${assessment.confirmation.confirmed ? '' : ' is-proposed'}"><p>${sayTail(`No problems on record${ctx.results ? ` from results of ${ctx.results}` : ''}.`)}</p></div>`;
  const fold = hasSlot && ctx.folds ? `<button type="button" class="ap-disclose" data-ap-unfold aria-expanded="true">${chevron}Fold</button>` : '';
  // Add problem is a panel head's add control, drawn as every one is (Add medicine, Add allergy).
  const addControl = `<button type="button" class="rec-head-control amd-button" data-variant="secondary" data-size="compact" data-plan-add>Add problem</button>${fold ? ` ${fold}` : ''}`;
  const heading = assessmentHeading('Problems', draftedBy(page), { control: addControl });
  const head = `<thead><tr>${['Problem','Findings','Goal'].map(label => `<th scope="col">${label}</th>`).join('')}${hasActions ? '<th scope="col"><span class="pw-visually-hidden">Actions</span></th>' : ''}</tr></thead>`;
  const body = `<tbody class="ap-group">${assessment.groups.map((group) => groupHTML(group, groupCtx, '')).join('')}</tbody>`;
  const table = hasSlot ? `<div class="patient-lab-table-scroll"><table class="patient-lab-table ap-table ap-assessment">${cols}${head}${body}</table></div>` : '';
  const symptoms = symptomsSubbandHTML(page, ctx.apForm);
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table ap-band" aria-label="Problems" data-ap-band="assessment">${heading.head}${problem}${changes}${none}${table}${keptHTML(ctx)}${symptoms}</section>`;
}

// What is at stake for a member with no problem on record: each estimate the app grades above
// its lowest grade, as "Estimate: ..." with its horizon, model and grade, and the app's own
// caution where it carries one; one line an outcome, the outcome opening its model in Risk
// Modeling. Where none is above its lowest grade, the page says so. Either way, the way to all
// of them.
function estimateWords(read) {
  const base = `Estimate: ${read.value}${read.horizon ? ` over ${read.horizon}` : ''}, ${read.model}`;
  if (read.grade) return `${base}; graded ${lowerFirst(read.grade)} (${read.gradedBy}).`;
  return `${base}${read.caution ? `, ${read.caution}` : ''}.`;
}
function estimatesHTML(estimates, proposed) {
  if (!estimates) return '';
  const byOutcome = [];
  for (const read of estimates.items) {
    const last = byOutcome.at(-1);
    if (last && last.outcome === read.outcome && last.domain === read.link?.domain) last.reads.push(read);
    else byOutcome.push({ outcome: read.outcome, domain: read.link?.domain ?? '', reads: [read] });
  }
  const lines = byOutcome.map((item) => `<li>${outcomeLink(`data-ap-model="${esc(item.domain)}" data-ap-from="estimates"`, item.outcome)} ${item.reads.map((read) => sayTail(estimateWords(read))).join(' ')}</li>`).join('');
  const none = estimates.graded ? 'All graded estimates are in their lowest category.' : 'No graded estimate on record.';
  const body = lines ? `<ul class="ap-list">${lines}</ul>` : `<p>${esc(none)}</p>`;
  return `<div class="ap-estimates"><h4>At stake</h4>${lines && proposed ? '<span class="ap-line ap-clinical-status">Proposed</span>' : ''}${body}<p class="ap-line">${navLink('data-ap-model="" data-ap-from="estimates-all"', 'Risk Modeling')}</p></div>`;
}

// ---- Choices in practice ----

const REASON_OPTIONS = (chosen) => `<option value="">Choose a reason</option>${PRACTICE_REASONS.map((item) => `<option value="${esc(item.id)}"${chosen === item.id ? ' selected' : ''}>${esc(item.label)}</option>`).join('')}`;
const reasonWords = (reason, words) => (reason ? (reason === 'other' ? words : PRACTICE_REASONS.find((item) => item.id === reason)?.label ?? '') : '');

// Every ideal has an explicit practice entry, its timing and the record behind the proposal.
function differsHTML(practice) {
  if (practice.sequenceText) {
    const words = practiceWords(practice);
    const askAt = words.lastIndexOf(' Ask: ');
    const action = askAt === -1 ? words : words.slice(0, askAt);
    return `<span class="ap-differs">${sayTail(action)}</span>${askAt === -1 ? '' : ` <span class="ap-line">${sayTail(words.slice(askAt + 1))}</span>`}`;
  }
  if (practice.sharedQuestion && practice.choice !== 'not_doing') {
    const question = practice.sharedQuestion;
    const status = question.answered ? `Answered: ${question.answer?.words || 'on record'}` : `${practice.executionState?.label || (practice.choice === 'option' ? `Later, waits on ${lowerFirst(practice.waitsOn)}` : 'Now')}: ${practice.text}`;
    return `<span class="ap-differs">${sayTail(status)}</span>${practice.reason ? `<span class="ap-line">${sayTail(practice.reasonWords || practice.reason)}</span>` : ''}<span class="ap-line">${sayTail(practice.rationale)}</span>`;
  }
  const reason = reasonWords(practice.reason, practice.words);
  const lines = [];
  if (practice.choice === 'now') lines.push('Now, as ideal');
  if (practice.choice === 'later') lines.push(`Later${practice.waitsOn ? `, waits on ${lowerFirst(practice.waitsOn)}` : ', start condition not recorded'}`);
  if (practice.choice === 'option') lines.push(`Later, option not chosen; waits on ${lowerFirst(practice.waitsOn || 'a decision with the patient at the visit')}`);
  if (practice.choice === 'changed') lines.push(`Changed to ${lowerFirst(practice.substitute?.text ?? '')}`);
  if (practice.choice === 'not_doing') lines.push('Not doing');
  if (reason) lines.push(`Reason: ${lowerFirst(reason)}`);
  if (practice.rationale) lines.push(practice.rationale);
  if (practice.visitAsk) lines.push(practice.visitAsk);
  return lines.map((line, index) => `<span class="${index ? 'ap-line' : 'ap-differs'}">${sayTail(line)}</span>`).join('');
}

// The button an action's In practice choice acts on: its order's form (never signed here), the
// status of the order placed, Done, or nothing (advice, Later, Not doing, a substitute in her
// words).
function planRowControlsHTML(action, name) {
  if (!action) return '';
  const key = esc(action.key);
  const question = action.practice?.sharedQuestion;
  if (question?.answered) return '<span class="rec-status is-done">Answered</span>';
  const state = (question ? action.practice?.executionState : action.stepState) ?? {};
  if (state.kind === 'order') {
    return `<div class="ap-inline-actions" role="group" aria-label="${esc(`Actions for ${name}`)}">${orderStatus(state)}<button type="button" class="ap-link" data-ap-practical-action="edit" data-ap-practical-key="${key}" aria-label="${esc(`Edit ${name}`)}">Edit</button></div>`;
  }
  if (state.kind === 'done') return '<span class="rec-status is-done">Done</span>';

  // A step she marked Not doing offers no order: only Edit, to put it back (her decision stands).
  const declined = action.practice?.choice === 'not_doing';
  let primary = '';
  if (declined) {
    primary = '';
  } else if (question) {
    primary = questionOrderButton(question, `ap-ideal-${slug(action.key)}`);
  } else if (state.kind === 'button') {
    primary = `<button type="button" class="ap-link ap-act-primary" data-plan-step="${key}" aria-describedby="ap-ideal-${slug(action.key)}">${esc(state.verb)}</button>`;
  }
  if (!primary && !declined) {
    primary = action.approved
      ? '<span class="ap-clinical-status">Accepted</span>'
      : `<button type="button" class="ap-link ap-act-primary" data-ap-practical-action="approve" data-ap-practical-key="${key}" aria-label="${esc(`Accept ${name}`)}">Accept</button>`;
  }
  const editBtn = `<button type="button" class="ap-link" data-ap-practical-action="edit" data-ap-practical-key="${key}" aria-label="${esc(`Edit ${name}`)}">Edit</button>`;
  const removeBtn = !declined
    ? `<button type="button" class="ap-link" data-ap-practical-action="remove" data-ap-practical-key="${key}" aria-label="${esc(`Remove ${name}`)}">Remove</button>`
    : '';
  return `<div class="ap-inline-actions" role="group" aria-label="${esc(`Actions for ${name}`)}">${primary}${editBtn}${removeBtn}</div>`;
}

function practiceFormHTML(action, form) {
  const draft = form?.draft ?? {};
  const state = draft.state ?? action.practice.choice;
  const name = `ap-practice-${slug(action.key)}`;
  const radio = (value, label) => `<label class="ap-choice"><input class="amd-radio" type="radio" name="state" value="${value}"${state === value ? ' checked' : ''}> ${esc(label)}</label>`;
  // An option stays one until she chooses; she can leave it one, or put it back.
  const option = action.proposal.choice === 'option';
  const alternatives = action.alternatives.length
    ? `<label class="rx-field"><span>Changed to</span><span class="amd-select-wrap"><select class="amd-select" name="alternative"><option value="">In your words</option>${action.alternatives.map((item) => `<option value="${esc(item.id)}"${(draft.alternative ?? action.practice.substitute?.alternative) === item.id ? ' selected' : ''}>${esc(capital(item.text))}</option>`).join('')}</select></span></label>`
    : '';
  const problem = form?.problem ? `<p class="error-line" role="alert">${esc(form.problem)}</p>` : '';
  if (form?.mode === 'remove') {
    return `<form class="rx-form history-form ap-form" data-ap-practice-form="${esc(action.key)}" aria-label="Remove practical step"><input type="hidden" name="state" value="not_doing"><div class="history-fields"><label class="rx-field"><span>Reason</span><span class="amd-select-wrap"><select class="amd-select" name="reason">${REASON_OPTIONS(draft.reason ?? '')}</select></span></label><label class="rx-field"><span>Other, in your words</span><input class="amd-input" name="words" type="text" maxlength="160" value="${esc(draft.words ?? '')}"></label></div>${problem}<div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-ap-form-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary">Remove</button></div></form>`;
  }
  const substitute = draft.substitute ?? (action.practice.substitute && !action.practice.substitute.alternative ? action.practice.substitute.text : '');
  return `<form class="rx-form history-form ap-form" data-ap-practice-form="${esc(action.key)}" aria-labelledby="${name}"><fieldset class="ap-choices"><legend id="${name}">In practice</legend>${radio('now', option ? 'Now' : 'Now, as ideal')}${radio('later', 'Later')}${radio('changed', 'Changed to')}${radio('not_doing', 'Not doing')}${option ? radio('option', 'Leave as an option') : ''}</fieldset><div class="history-fields">${alternatives}<label class="rx-field"><span>${action.alternatives.length ? 'Or in your words' : 'Changed to, in your words'}</span><input class="amd-input" name="substitute" type="text" maxlength="160" autocomplete="off" value="${esc(substitute)}"></label><label class="rx-field"><span>Waits on</span><input class="amd-input" name="waitsOn" type="text" maxlength="160" autocomplete="off" value="${esc(draft.waitsOn ?? (action.practice.waitsOn || action.proposal.waitsOn || action.waitsOnIfLater || ''))}"></label><label class="rx-field"><span>Reason</span><span class="amd-select-wrap"><select class="amd-select" name="reason">${REASON_OPTIONS(draft.reason ?? action.practice.reason)}</select></span></label><label class="rx-field"><span>Other, in your words</span><input class="amd-input" name="words" type="text" maxlength="160" autocomplete="off" value="${esc(draft.words ?? action.practice.words ?? '')}"></label></div>${problem}<div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-ap-form-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary">Save</button></div></form>`;
}

function actionHistoryLines(action, now) {
  return [...action.history, ...trailLines(action.ideal, now).filter((line) => !action.history.includes(line))];
}

// What follows from a step once its result is in, as a plan on file names it on the step's
// line rather than as a step of its own.
const thenLine = (ideal) => (ideal?.then ? `<span class="ap-line">${sayTail(`Then: ${ideal.then}`)}</span>` : '');

const planTitle = (number, title) => sayTail(number == null ? capital(title) : `${number}. ${capital(title)}`);

function idealRowHTML(item, number, ctx) {
  const cac = item.key === 'rule:elevated-lipoprotein-a:calcium';
  const guidance = { recommended: 'guideline asks for it', suggested: 'guideline suggests it', option: 'option' }[item.strength];
  const detail = ['rule:prediabetes:lifestyle', 'rule:prediabetes:metformin'].includes(item.key) ? item.detail
    : item.key === 'gene:LDLR:family' ? 'First-degree relatives may carry the variant.' : '';
  const source = [sourceWords(item.source), cac && 'AHA/ACC 2018'].filter(Boolean).join('; ');
  const wait = item.timing === 'later' && item.waitsOn ? `Waits on ${lowerFirst(item.waitsOn)}` : '';
  const caption = [item.problem, cac ? 'guideline option when risk enhancers like elevated Lp(a) or family history are present' : guidance, source, item.strength === 'suggested' && item.grade, detail, wait].filter(Boolean).join(' · ');
  const titleText = [item.text, item.interval].filter(Boolean).join(' · ');
  const linkedAction = item.action ?? null;
  const id = `ideal:${item.key}`;
  const opened = ctx?.open?.has(id);
  const body = `plan-${slug(id)}-open`;
  const controls = linkedAction ? planRowControlsHTML(linkedAction, titleText) : '';
  const slot = item.detail ? disclosure(id, titleText, opened, body) : '<span class="ap-empty-slot" aria-hidden="true"></span>';
  const row = `<tr class="ap-row" data-plan-row="${esc(id)}">${planNameCell(slot, `<span class="plan-name ap-ideal" id="ap-ideal-${slug(item.key)}">${planTitle(number, titleText)}</span>${caption ? `<span class="ap-line">${say(caption)}</span>` : ''}${thenLine(item)}`)}<td class="ap-act">${controls}</td></tr>`;
  if (!opened || !item.detail) return row;
  return `${row}<tr class="ap-open-row" id="${body}"><td colspan="2"><div class="plan-open"><div class="ap-open-part"><h4>Guideline detail</h4><p class="plan-why">${say(item.detail)}</p></div></div></td></tr>`;
}

function actionRowHTML(action, ctx) {
  const { open, apForm, now } = ctx;
  const id = `action:${action.key}`;
  const recording = apForm?.kind === 'answer' && apForm.rowKey === id;
  const opened = open.has(id) || apForm?.rowKey === id || (apForm?.kind === 'practice' && apForm.id === action.key);
  const body = `plan-${slug(id)}-open`;
  const marked = !action.approved && isProposed(action.practice) && (proposedRow(action.ideal) || proposedRow(action.practice));
  const cac = action.key === 'rule:elevated-lipoprotein-a:calcium' && action.ideal.strength === 'option';
  const specific = action.ideal.specific?.text && !practiceWords(action.practice).includes(action.ideal.specific.text) ? `<span class="ap-line ap-specific">${sayTail(action.ideal.specific.text)}</span>` : '';
  const name = action.practice.substitute?.text || action.practice.sharedQuestion?.practice.text || action.ideal.text;
  const sourceBit = sourceWords(action.ideal.source);
  const problemBit = action.ideal.problem ?? '';
  const metaLine = [problemBit, sourceBit].filter(Boolean).join(' · ');
  const title = `<span class="plan-name ap-ideal" id="ap-ideal-${slug(action.key)}">${planTitle(ctx.number, name)}</span>`;
  const practiceLine = differsHTML(action.practice);
  const sub = practiceLine || (metaLine ? `<span class="ap-line">${say(metaLine)}</span>` : '');

  const controls = planRowControlsHTML(action, name);
  const cells = planNameCell(disclosure(id, name, opened, body), `${title}<div class="ap-practice">${sub}${thenLine(action.ideal)}</div>`);
  const inlineOrder = inlineOrderRowHTML(id, 2, ctx);
  const row = `<tr class="ap-row${field(marked)}" data-plan-row="${esc(id)}">${cells}<td class="ap-act">${controls}</td></tr>${inlineOrder}`;
  if (!opened) return row;
  const counseling = action.ideal.counseling;
  const option = counseling ? `<div class="ap-open-part"><h4>Food diary counseling</h4><p>${say(counseling.text)}</p><p>${say(counseling.detail)}</p><span class="ap-source">${say([counseling.strength, counseling.source, counseling.grade].join(' · '))}</span></div>` : '';
  const cacDetail = cac ? 'Consider CAC when the statin decision remains uncertain at intermediate or selected borderline risk.' : '';
  const detail = action.ideal.detail || cacDetail || specific ? `<div class="ap-open-part"><h4>Ideal</h4><p class="plan-why">${say([action.ideal.detail, cacDetail].filter(Boolean).join(' '))}${specific}</p></div>` : '';
  const alternatives = action.alternatives.length ? `<div class="ap-open-part"><h4>Alternatives its source names</h4><ul class="ap-list">${action.alternatives.map((item) => `<li>${say(capital(item.text))} <span class="ap-source">${esc(sourceWords(item.source))}</span></li>`).join('')}</ul></div>` : '';
  const history = `<div class="ap-open-part plan-history"><h4>History</h4><ul>${actionHistoryLines(action, now).map((line) => `<li>${say(line)}</li>`).join('')}</ul></div>`;
  const question = action.practice.sharedQuestion;
  const editing = apForm?.rowKey === id || apForm?.kind === 'practice' && apForm.id === action.key;
  let form = '';
  if (editing && apForm.kind === 'practice') form = practiceFormHTML(action, apForm);
  else if (editing && question && apForm.kind === 'question') form = questionFormHTML(question, apForm);
  else if (question && !question.decisionChanging && !question.answered) form = recording ? answerFormHTML(question, apForm) : questionButton(question, id);
  // A step tied to a question has no In practice form of its own: its Edit opens the question's
  // (main.js), so no second form can contradict the row.
  else if (!question) form = practiceFormHTML(action, null);
  return `${row}<tr class="ap-open-row" id="${body}"><td colspan="2"><div class="plan-open">${detail}${option}${alternatives}${history}${form}</div></td></tr>`;
}

function inlineOrderRowHTML(rowKey, cols, ctx) {
  if (!ctx.inlineOrder || ctx.inlineOrder.rowKey !== rowKey) return '';
  return `<tr class="ap-open-row" data-ap-inline-order="${esc(rowKey)}"><td colspan="${cols}"><div class="plan-open rec-new-order">${ctx.inlineOrder.html}</div></td></tr>`;
}

const planNameCell = (slot, content) => `<td class="ap-practice-cell"><div class="ap-row-name">${slot}<div>${content}</div></div></td>`;

function addedRowHTML(row, ctx) {
  const where = [row.problem ? row.problem.name : 'Not tied to a problem', row.diagnosis ? (row.problem ? row.diagnosis.code : `${row.diagnosis.code} ${row.diagnosis.label}`.trim()) : ''].filter(Boolean).join(' · ');
  const by = row.addedBy ? `Added by ${row.addedBy}` : 'Added by you';
  const offer = row.offer && row.diagnosis
    ? `<button type="button" class="ap-link" data-ap-add-diagnosis="${esc(row.diagnosis.code)}" aria-describedby="ap-order-${slug(row.orderId)}">Add to Assessment</button>`
    : '';
  const order = `<span class="ap-differs" id="ap-order-${slug(row.orderId)}">${sayTail(`${ctx.number}. ${row.what}`)}</span><span class="ap-line">${orderStatus(row.status)}${row.due ? ` · ${say(row.due)}` : ''}</span>`;
  const content = `${order}<span class="ap-line">${sayTail(`${by} · ${where}`)}</span>`;
  const cells = planNameCell(ctx.emptySlot, content);
  return `<tr class="ap-row ap-added" data-plan-row="${esc(row.key)}">${cells}<td class="ap-act">${offer}</td></tr>`;
}

function recheckHTML(recheck) {
  if (!recheck) return `<div class="ap-none"><p>${sayTail('No action proposed, and no recheck on order.')}</p></div>`;
  return `<div class="ap-none ap-recheck"><p><span class="ap-recheck-what">${say(`Next recheck: ${recheck.what}, ${lowerFirst(recheck.due)}`)}</span> ${orderStatus(recheck.state)}</p></div>`;
}

function preparationRowHTML(row, ctx, slots, confirmed) {
  const id = `prepare:${row.key}`;
  const recording = ctx.apForm?.kind === 'answer' && ctx.apForm.rowKey === id;
  const sub = row.practiceText || row.question.decides.text;
  const title = `<span class="plan-name ap-ideal">${say(`${row.number}. ${row.name}`)}</span><div class="ap-practice"><span class="ap-line">${say(sub)}</span></div>`;
  const qid = esc(row.question.id);
  const ask = esc(row.name);
  const controls = `<div class="ap-inline-actions" role="group" aria-label="Actions for ${ask}"><button type="button" class="ap-link ap-act-primary" data-ap-answer="${qid}" data-ap-answer-row="${esc(id)}" aria-label="Answer ${ask}">Answer</button><button type="button" class="ap-link" data-ap-question-dismiss="${qid}" aria-label="Remove ${ask}">Remove</button></div>`;
  const detail = recording ? `<tr class="ap-open-row"><td colspan="2">${answerFormHTML(row.question, ctx.apForm)}</td></tr>` : '';
  return `<tr class="ap-row${field(!confirmed)}" data-plan-row="${esc(id)}">${planNameCell(slots, title)}<td class="ap-act">${controls}</td></tr>${detail}`;
}

const planTable = (bodies) => `<div class="patient-lab-table-scroll"><table class="patient-lab-table ap-table ap-plan"><colgroup><col><col class="ap-col-act"></colgroup><thead class="pw-visually-hidden"><tr><th scope="col">Action</th><th scope="col">Actions</th></tr></thead>${bodies}</table></div>`;

function summarizeTitles(titles, max = 3) {
  const clean = titles.map((t) => String(t ?? '').trim()).filter(Boolean);
  if (!clean.length) return '';
  if (clean.length <= max) return clean.join(' · ');
  return `${clean.slice(0, max).join(' · ')} +${clean.length - max} more`;
}

function planDisclosure(ctx, key, label, count, preview, bodies, { opened = false } = {}) {
  if (!bodies || !count) return '';
  const id = `plan-list:${ctx.planView}:${key}`;
  const summaryPreview = preview ? `<span class="ap-fold-preview"> · ${esc(preview)}</span>` : '';
  return `<details class="ap-foot ap-plan-options" data-ap-plan-disclosure="${id}"${opened || ctx.open.has(id) ? ' open' : ''}><summary class="ap-fold-summary ap-disclose">${chevron}<span class="ap-fold-title">${esc(label)} (${count})</span>${summaryPreview}</summary>${planTable(bodies)}</details>`;
}

// What a plan on file considered and did not offer now, by name only, folded under the Plan.
function consideredFoldHTML(items, ctx) {
  if (!items?.length) return '';
  const emptySlot = '<span class="ap-empty-slot" aria-hidden="true"></span>';
  const trs = items.map((item) => `<tr class="ap-row">${planNameCell(emptySlot, `<span class="plan-name ap-ideal">${sayTail(capital(item.text))}</span>`)}<td class="ap-act"></td></tr>`).join('');
  return planDisclosure(ctx, 'considered', 'Considered, not offered now', items.length, summarizeTitles(items.map((item) => item.text)), `<tbody>${trs}</tbody>`);
}

function screeningFoldHTML(rows, ctx) {
  if (!rows?.length) return '';
  const emptySlot = '<span class="ap-empty-slot" aria-hidden="true"></span>';
  const trs = rows.map((row) => {
    const steps = row.steps ?? [];
    const placedStep = steps.find((item) => item.state?.kind === 'order' || item.state?.kind === 'done');
    const buttonSteps = steps.filter((item) => item.state?.kind === 'button');
    const step = placedStep ?? buttonSteps[0] ?? steps[0];
    const state = step?.state ?? {};
    const id = esc(row.id);
    const name = esc(row.name);
    let primary = '';
    if (state.kind === 'order') {
      primary = orderStatus(state);
    } else if (state.kind === 'done' || row.status?.tone === 'done' || row.state === 'resolved') {
      primary = '<span class="rec-status is-done">Done</span>';
    } else if (buttonSteps.length > 1) {
      primary = buttonSteps.map((s, idx) => {
        const shortLabel = s.id === 'fit' ? 'Order FIT' : s.id === 'colonoscopy' ? 'Refer colonoscopy' : s.state.verb;
        return `<button type="button" class="ap-link${idx === 0 ? ' ap-act-primary' : ''}" data-plan-step="${esc(s.key)}" aria-label="${esc(`${shortLabel}: ${row.name}`)}">${esc(shortLabel)}</button>`;
      }).join('');
    } else if (state.kind === 'button') {
      primary = `<button type="button" class="ap-link ap-act-primary" data-plan-step="${esc(step.key)}" aria-label="${esc(`${state.verb} ${row.name}`)}">${esc(state.verb)}</button>`;
    } else {
      primary = `<button type="button" class="ap-link ap-act-primary" data-plan-action="resolve" data-plan-row-id="${id}" aria-label="Mark ${name} done">Mark done</button>`;
    }
    const deferBtn = (row.actions ?? []).includes('defer')
      ? `<button type="button" class="ap-link" data-plan-action="defer" data-plan-row-id="${id}" aria-label="Defer ${name}">Defer</button>`
      : '';
    const removeBtn = (row.actions ?? []).includes('dismiss')
      ? `<button type="button" class="ap-link" data-plan-action="dismiss" data-plan-row-id="${id}" aria-label="Remove ${name}">Remove</button>`
      : '';
    const controls = `<div class="ap-inline-actions" role="group" aria-label="Actions for ${name}">${primary}${deferBtn}${removeBtn}</div>`;
    const inlineOrder = inlineOrderRowHTML(row.id, 2, ctx);
    const formOpen = ctx.form?.rowId === row.id ? `<tr class="ap-open-row"><td colspan="2">${formHTML(ctx.form, row)}</td></tr>` : '';
    const sub = [row.interval, sourceWords(step?.source)].filter(Boolean).join(' · ');
    return `<tr class="ap-row" data-plan-row="${id}">${planNameCell(emptySlot, `<span class="plan-name ap-ideal">${sayTail(row.name)}</span>${sub ? `<span class="ap-line">${say(sub)}</span>` : ''}`)}<td class="ap-act">${controls}</td></tr>${inlineOrder}${formOpen}`;
  }).join('');
  const preview = summarizeTitles(rows.map((r) => r.name));
  const opened = rows.some((r) => ctx.form?.rowId === r.id || ctx.inlineOrder?.rowKey === r.id);
  return planDisclosure(ctx, 'screening', 'Preventive screening due', rows.length, preview, `<tbody data-ap-band="screening">${trs}</tbody>`, { opened });
}

function idealPlanHTML(actions, screening, ctx) {
  if (!actions.length && !screening?.length) return '<div class="ap-none"><p>No guideline actions on record.</p></div>';
  const groups = { visit: [], later: [], option: [] };
  for (const action of actions) groups[{ later: 'later', option: 'option' }[action.timing] ?? 'visit'].push(action);
  let number = 0;
  const visitRows = groups.visit.map((item) => idealRowHTML(item, ++number, ctx));
  const laterRows = groups.later.map((item) => idealRowHTML(item, ++number, ctx));
  const optionRows = groups.option.map((item) => idealRowHTML(item, null, ctx));

  const activeBody = visitRows.length
    ? `<tbody><tr class="ap-subhead"><th scope="rowgroup" colspan="2">${esc(`At this visit (${visitRows.length})`)}</th></tr>${visitRows.join('')}</tbody>`
    : '';
  const laterPreview = summarizeTitles(groups.later.map((a) => a.text));
  const optionPreview = summarizeTitles(groups.option.map((a) => a.text));
  return (activeBody ? planTable(activeBody) : '')
    + planDisclosure(ctx, 'later', 'Waiting on results', groups.later.length, laterPreview, laterRows.length ? `<tbody>${laterRows.join('')}</tbody>` : '')
    + screeningFoldHTML(screening, ctx)
    + planDisclosure(ctx, 'option', 'Options', groups.option.length, optionPreview, optionRows.length ? `<tbody>${optionRows.join('')}</tbody>` : '')
    + consideredFoldHTML(ctx.considered, ctx);
}

function rowDisplayTitle(row) {
  if (row.action) return row.action.practice.substitute?.text || row.action.practice.sharedQuestion?.practice.text || row.action.ideal.text;
  if (row.added) return row.added.what;
  return row.name;
}

function practicalPlanHTML(plan, ctx) {
  const emptySlot = plan.actions.length ? '<span class="ap-empty-slot" aria-hidden="true"></span>' : '';
  const active = [], later = [], optionBodies = [], removedBodies = [];
  const visitItems = [], followItems = [], optionItems = [], removedItems = [];
  for (const group of plan.counts.groups ?? []) {
    const isOption = group.phase === 'option';
    const isRemoved = group.phase === 'not_doing';
    const unselected = isOption || isRemoved;
    const rows = plan.sequence.filter((row) => row.block === group.key);
    if (!rows.length) continue;

    const content = rows.map((row) => {
      const number = unselected ? null : row.number;
      if (row.action) return actionRowHTML(row.action, { ...ctx, number });
      if (row.added) return addedRowHTML(row.added, { emptySlot, number });
      return preparationRowHTML(row, ctx, emptySlot, plan.confirmation.confirmed);
    }).join('');

    if (isOption) {
      optionItems.push(...rows);
      optionBodies.push(`<tbody data-ap-phase="${esc(group.key)}">${content}</tbody>`);
    } else if (isRemoved) {
      removedItems.push(...rows);
      removedBodies.push(`<tbody data-ap-phase="${esc(group.key)}">${content}</tbody>`);
    } else if (group.phase === 'visit') {
      visitItems.push(...rows);
      active.push(content);
    } else {
      followItems.push(...rows);
      const heading = phaseHeading(group.key, group.label);
      later.push(`<tbody data-ap-phase="${esc(group.key)}"><tr class="ap-subhead"><th scope="rowgroup" colspan="2">${esc(heading)}</th></tr>${content}</tbody>`);
    }
  }

  const activeBody = active.length
    ? `<tbody data-ap-phase="visit"><tr class="ap-subhead"><th scope="rowgroup" colspan="2">${esc(`At this visit (${visitItems.length})`)}</th></tr>${active.join('')}</tbody>`
    : '';
  const changes = plan.confirmation.reopened && plan.confirmation.changes.length ? `<p class="ap-changes">${say(`Changed since it was confirmed: ${plan.confirmation.changes.join('; ')}.`)}</p>` : '';
  const preferences = plan.preferences?.length ? `<div class="ap-foot"><p>On record</p><ul class="ap-list">${plan.preferences.map((item) => `<li>${esc(`${item.kind}: ${item.text}`)}</li>`).join('')}</ul></div>` : '';
  const body = activeBody ? planTable(activeBody) : '';

  const followPreview = summarizeTitles(followItems.map(rowDisplayTitle));
  const follow = planDisclosure(ctx, 'later', 'Waiting on results', followItems.length, followPreview, later.join(''), {
    opened: followItems.some((row) => ctx.open.has(`action:${row.key}`) || ctx.apForm?.id === row.key || ctx.inlineOrder?.rowKey === `action:${row.key}`)
  });
  const screening = screeningFoldHTML(plan.screening, ctx);
  const optionPreview = summarizeTitles(optionItems.map(rowDisplayTitle));
  const options = planDisclosure(ctx, 'option', 'Options', optionItems.length, optionPreview, optionBodies.join(''), {
    opened: optionItems.some((row) => ctx.open.has(`action:${row.key}`) || ctx.apForm?.id === row.key || ctx.inlineOrder?.rowKey === `action:${row.key}`)
  });
  const removedPreview = summarizeTitles(removedItems.map(rowDisplayTitle));
  const removed = planDisclosure(ctx, 'not_doing', 'Removed', removedItems.length, removedPreview, removedBodies.join(''), {
    opened: removedItems.some((row) => ctx.open.has(`action:${row.key}`) || ctx.apForm?.id === row.key)
  });
  const recheck = plan.recheck || (!body && !follow && !screening && !options) ? recheckHTML(plan.recheck) : '';
  return `${body}${follow}${screening}${options}${consideredFoldHTML(plan.considered, ctx)}${removed}${recheck}${preferences}${changes}`;
}

function planHTML(page, ctx) {
  const plan = page.plan;
  const button = (key, label) => `<button type="button" data-ap-plan-view="${key}" aria-pressed="${ctx.planView === key}">${label}</button>`;
  const control = `<div class="amd-segmented rs-segmented" role="group" aria-label="Plan view">${button('ideal', 'Ideal')}${button('practice', 'Practical')}</div>`;
  const body = ctx.planView === 'practice' ? practicalPlanHTML(plan, ctx) : idealPlanHTML(plan.ideal ?? [], plan.screening, { ...ctx, considered: plan.considered });
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table ap-band" aria-label="Plan" data-ap-band="plan" data-ap-plan-mode="${ctx.planView}">${assessmentHeading('Plan', draftedBy(page), { control }).head}${body}</section>`;
}

// ---- Open questions ----

function questionOrderButton(question, describedBy) {
  const practice = question.practice;
  const state = question.stepState ?? {};
  const fromAnswering = practice.stepKey && (practice.way === question.proposal.way || practice.stepKey === question.proposal.stepKey);
  if (fromAnswering && state.kind === 'order') return orderStatus(state);
  if (fromAnswering && state.kind === 'button') return `<button type="button" class="ap-link ap-act-primary" data-plan-step="${esc(practice.stepKey)}" aria-describedby="${esc(describedBy)}">${esc(state.verb)}</button>`;
  // An alternative the catalog orders: its order's status once placed (stage K1), else its button.
  if (practice.order && !practice.stepKey && practice.orderState?.kind === 'order') return orderStatus(practice.orderState);
  if (practice.order && !practice.stepKey) return `<button type="button" class="ap-link ap-act-primary" data-ap-question-order="${esc(question.id)}" aria-describedby="${esc(describedBy)}">${esc(practice.order.kind === 'Referral' ? 'Refer' : 'Order')}</button>`;
  return '';
}

const displayedQuestion = (question) => question.decisionChanging?.ask ?? question.ask;

function questionButton(question, rowKey = null) {
  const label = question.decisionChanging ? 'Record result' : 'Answer';
  return `<button type="button" class="ap-link ap-answer" data-ap-answer="${esc(question.id)}"${rowKey ? ` data-ap-answer-row="${esc(rowKey)}"` : ''} aria-label="${label}: ${esc(displayedQuestion(question))}">${label}</button>`;
}

// In practice, where it differs from the best answer: the way it will get done and why. Empty
// when they are the same.
function questionDiffersHTML(question) {
  const practice = question.practice;
  if (practice.same) return '';
  const reason = practice.way === 'catalog' ? practice.reason : reasonWords(practice.reason, practice.reasonWords);
  return `<span class="ap-differs">${sayTail(practice.text)}</span>${reason ? `<span class="ap-line">${sayTail(practice.way === 'catalog' ? reason : `Reason: ${lowerFirst(reason)}`)}</span>` : ''}`;
}

function questionFormHTML(question, form) {
  const draft = form?.draft ?? {};
  const way = draft.way ?? (question.practice.way === 'catalog' ? 'proposed' : question.practice.way);
  const name = `ap-question-${slug(question.id)}`;
  const radio = (value, label) => `<label class="ap-choice"><input class="amd-radio" type="radio" name="way" value="${esc(value)}"${way === value ? ' checked' : ''}> ${esc(label)}</label>`;
  const choices = [
    question.proposal.way !== 'best' ? radio('proposed', `As Aleron proposed: ${question.proposal.text}`) : '',
    radio('best', `The best answer: ${question.best.text}`),
    ...question.alternatives.map((item) => `<label class="ap-choice"><input class="amd-radio" type="radio" name="way" value="alternative:${esc(item.id)}"${(way === 'alternative' && (draft.alternative ?? question.practice.text) && (draft.alternative === item.id || question.practice.text === item.text)) ? ' checked' : ''}> ${esc(item.text)}</label>`),
    radio('other', 'In your words')
  ].join('');
  const problem = form?.problem ? `<p class="error-line" role="alert">${esc(form.problem)}</p>` : '';
  return `<form class="rx-form history-form ap-form" data-ap-question-form="${esc(question.id)}" aria-labelledby="${name}"><fieldset class="ap-choices"><legend id="${name}">In practice</legend>${choices}</fieldset><div class="history-fields"><label class="rx-field"><span>In your words</span><input class="amd-input" name="words" type="text" maxlength="160" autocomplete="off" value="${esc(draft.words ?? '')}"></label><label class="rx-field"><span>Reason</span><span class="amd-select-wrap"><select class="amd-select" name="reason">${REASON_OPTIONS(draft.reason ?? '')}</select></span></label><label class="rx-field"><span>Other reason, in your words</span><input class="amd-input" name="reasonWords" type="text" maxlength="160" autocomplete="off" value="${esc(draft.reasonWords ?? '')}"></label></div>${problem}<div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-ap-form-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary">Save</button></div></form>`;
}

function answerFormHTML(question, form) {
  const problem = form.problem ? `<p class="error-line" role="alert">${esc(form.problem)}</p>` : '';
  const label = question.decisionChanging ? 'Result and plan decision' : 'Answer';
  return `<form class="rx-form history-form ap-form" data-ap-answer-form="${esc(question.id)}"><div class="history-fields"><label class="rx-field"><span>${label}</span><input class="amd-input" name="words" type="text" maxlength="160" autocomplete="off" value="${esc(form.draft?.words ?? '')}"></label></div>${problem}<div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-ap-form-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary">Record</button></div></form>`;
}

function noteFormHTML(question, form) {
  const problem = form.problem ? `<p class="error-line" role="alert">${esc(form.problem)}</p>` : '';
  const initial = form.draft?.words ?? question.note?.words ?? '';
  return `<form class="rx-form history-form ap-form" data-ap-note-form="${esc(question.id)}"><div class="history-fields"><label class="rx-field"><span>Patient or record note (keeps collection step active)</span><input class="amd-input" name="words" type="text" maxlength="160" autocomplete="off" value="${esc(initial)}"></label></div>${problem}<div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-ap-form-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary">Save note</button></div></form>`;
}

// Keep the history with the source that supplied it. Repeated observations from
// the same source do not repeat the same duration, pattern or source label.
function questionReportsHTML(question) {
  const bySource = new Map();
  for (const report of question.reports ?? []) {
    const source = clinicalWords(report.source || ''); // Source caption inside the opened row.

    if (!bySource.has(source)) bySource.set(source, new Set());
    for (const words of [report.duration, report.pattern].filter(Boolean)) bySource.get(source).add(words);
  }
  return [...bySource].map(([source, words]) => [words.size ? `<span class="ap-line">${say([...words].join('; '))}</span>` : '', source ? `<span class="ap-line ap-source">${say(source)}</span>` : ''].filter(Boolean).join(' ')).join(' ');
}

const stepDate = q => q.best.text.match(/before ([A-Za-z]+ \d{4})/i)?.[1] || '';

function questionEvidenceHTML(question, step) {
  if (question.chooseEvidence) {
    const placed = question.alternatives.filter((item) => item.orderState?.kind === 'order');
    if (placed.length) {
      return placed.map((item) => `<span class="ap-line">${say(item.text)} · ${orderStatus(item.orderState)}</span>`).join('');
    }
    return question.alternatives.map((item) => `<span class="ap-line"><button type="button" class="ap-link" data-ap-question-order="${esc(question.id)}" data-ap-question-option="${esc(item.id)}">${say(item.text)}</button> <span class="text-secondary">${say(lowerFirst(item.indication))}</span></span>`).join('');
  }
  if (step?.action) {
    const link = navLink(`data-ap-back-row="action:${esc(step.action.key)}" aria-label="${esc(`${question.best.text}, plan step ${step.number}`)}"`, sayLast(capital(stepReference(step))));
    const placed = step.action.stepState?.kind === 'order' ? ` · ${orderStatus(step.action.stepState)}` : '';
    return `${link}${placed}`;
  }
  if (step?.question) {
    return navLink(`data-ap-back-row="prepare:${esc(step.key)}" aria-label="${esc(`${question.best.text}, plan step ${step.number}`)}"`, sayLast(`${question.best.text} · ${stepReference(step)}`));
  }
  return sayLast(question.best.text);
}

function questionControlsHTML(question, rowId) {
  const qid = esc(question.id);
  const rid = esc(rowId);
  const ask = esc(displayedQuestion(question));
  const noteBtn = `<button type="button" class="ap-link ap-act-primary" data-ap-question-note="${qid}" data-ap-question-row="${rid}" aria-label="${esc(`Note for ${displayedQuestion(question)}`)}">Note</button>`;
  const answerBtn = `<button type="button" class="ap-link" data-ap-answer="${qid}" data-ap-answer-row="${rid}" aria-label="${esc(`Enter result for ${displayedQuestion(question)}`)}">Result</button>`;
  const removeBtn = `<button type="button" class="ap-link" data-ap-question-dismiss="${qid}" aria-label="Remove ${ask}">Remove</button>`;
  return `<div class="ap-inline-actions" role="group" aria-label="Actions for ${ask}">${noteBtn}${answerBtn}${removeBtn}</div>`;
}

function questionRowHTML(question, ctx) {
  const { open, apForm } = ctx;
  const id = `question:${question.id}`;
  const editing = apForm && ['question', 'answer', 'note'].includes(apForm.kind) && apForm.id === question.id;
  const opened = Boolean(open.has(id) || editing);
  const body = `plan-${slug(id)}-open`;
  const ask = displayedQuestion(question);
  const noteLine = question.note?.words ? `<span class="ap-line text-secondary">${say(`Note: ${question.note.words}`)}</span>` : '';
  const name = `<div class="ap-row-name">${disclosure(id, ask, opened, body)}<span class="plan-name" id="ap-q-${slug(question.id)}">${sayTail(ask)}${question.startContext ? `<span class="ap-line ap-source">${say(`Before ${stepDate(question)} (${question.startContext})`)}</span>` : ''}${noteLine}</span></div>`;
  const source = sourceWords(question.best.source);
  const step = ctx.sequence.find((r) => r.action?.questionId === question.id || r.question?.id === question.id);
  const how = `<span class="ap-best">${questionEvidenceHTML(question, step)}</span>`;
  const controls = questionControlsHTML(question, id);
  const inlineOrder = inlineOrderRowHTML(id, 4, ctx);
  const row = `<tr class="ap-row${opened ? ' is-open' : ''}" data-plan-row="${esc(id)}"><td class="ap-name-cell">${name}</td><td>${sayTail(question.decisionChanging.impact ?? question.decides.text)}</td><td>${how}</td><td class="ap-act">${controls}</td></tr>${inlineOrder}`;
  if (!opened) return row;
  const report = question.reports?.[0];
  const symptom = report?.label ? `<div class="ap-open-part">${navLink(`data-ap-symptom="${esc(report.label)}" data-ap-from="${esc(id)}"`, say(report.label))}${questionReportsHTML(question)}</div>` : '';
  const history = `<div class="ap-open-part plan-history"><h4>History</h4><ul>${question.history.map((line) => `<li>${say(line)}</li>`).join('')}</ul></div>`;
  const recording = apForm?.kind === 'answer' && apForm.id === question.id;
  const noting = apForm?.kind === 'note' && apForm.id === question.id;
  const choices = question.chooseEvidence || recording || noting ? '' : questionFormHTML(question, apForm?.kind === 'question' && apForm.id === question.id ? apForm : null);
  const result = noting ? noteFormHTML(question, apForm) : recording ? answerFormHTML(question, apForm) : questionButton(question);
  const evidenceDetail = [question.chooseEvidence && question.detail && `<p class="plan-why">${say(question.detail)}</p>`, source && `<span class="ap-line ap-source">${say(source)}</span>`, questionDiffersHTML(question)].filter(Boolean).join('');
  return `${row}<tr class="ap-open-row" id="${body}"><td colspan="4"><div class="plan-open">${symptom}${evidenceDetail ? `<div class="ap-open-part">${evidenceDetail}</div>` : ''}${result}${question.chooseEvidence ? '' : history}${choices}</div></td></tr>`;
}

function questionsHTML(page, ctx) {
  ctx = { ...ctx, sequence: page.plan.sequence };
  const questions = page.questions.filter((question) => question.decisionChanging);
  const answers = page.answered.filter((question) => question.decisionChanging);
  if (!questions.length && !answers.length) return '';

  const cols = '<colgroup><col class="ap-col-problem"><col class="ap-col-findings"><col><col class="ap-col-act"></colgroup>';
  const rows = questions.map((q) => questionRowHTML(q, ctx)).join('');
  const answeredLine = (question) => (question.answer?.words
    ? `<li>${say(`${question.ask}${question.ask.endsWith('?') ? '' : ':'} ${question.answer.words.replace(/[.\s]+$/, '')}.`)} <span class="ap-answered-by">${sayTail(`${byLine('Answered', question.answer.by, question.answer.at, ctx.now)}.`)}</span></li>`
    : `<li>${sayTail(`${question.ask}: on record.`)}</li>`);
  const answered = answers.length ? `<div class="ap-foot ap-answered"><h4>Answered</h4><ul class="ap-list">${answers.map(answeredLine).join('')}</ul></div>` : '';
  const heading = assessmentHeading('Needed to decide', draftedBy(page));
  const head = '<thead><tr><th scope="col">Missing information</th><th scope="col">What hinges on it</th><th scope="col">How collected</th><th scope="col"><span class="pw-visually-hidden">Actions</span></th></tr></thead>';
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table ap-band" aria-label="Needed to decide" data-ap-band="questions">${heading.standalone}${rows ? `<div class="patient-lab-table-scroll"><table class="patient-lab-table ap-table ap-questions">${cols}${head}<tbody>${rows}</tbody></table></div>` : ''}${answered}</section>`;
}

// ---- The page ----

const draftBody = rows => rows ? `<div class="ap-band-drafts" data-ap-band-drafts>${rows}</div>` : '';
const only = values => values.length === 1 ? values[0] : null;
function placeAssessmentDrafts(page) {
  const groups = page.assessment?.groups ?? [];
  const groupOfRow = new Map(groups.flatMap((group) => group.problems.map((problem) => [problem.rowId, group.id])));
  return (page.assessment?.drafts ?? []).map((draft) => {
    const named = draft.attaches?.group && groups.some((group) => group.id === draft.attaches.group) ? draft.attaches.group : null;
    const rows = draft.attaches?.rows ?? [];
    return { ...draft, rows, groupId: draft.attaches?.group ? named : only([...new Set(rows.map(row => groupOfRow.get(row) ?? null))]) };
  });
}

export function assessmentPlanPageHTML({ page, whose, rows = new Map(), settled = [], open = new Set(), form = null, apForm = null, inlineOrder = null, planView = 'practice', narrow = false, compact = false, assessmentOpen = false, now = new Date() }) {
  if (!page || page.waiting) {
    return `<div class="plan-page ap-page" data-patient-data-panel="plan"><h1 class="pw-visually-hidden">Assessment &amp; Plan</h1><p class="plan-waiting">${esc(`Aleron proposes ${whose.toLowerCase()} assessment and plan when ${whose.toLowerCase()} baseline results arrive.`)}</p></div>`;
  }
  const assessmentDrafts = placeAssessmentDrafts(page);
  const inventory = page.assessment.inventory ?? {}, signal = inventory.signal;
  for (const draft of assessmentDrafts) draft.citation = draftCitations(draft,signal,now);
  // Narrow (under 760px) the Assessment folds and the page opens at the Plan; narrow or compact
  // (under 860px) the tables take their narrow form (`narrow` below; `folds` for the fold).
  const tables = narrow || compact;
  const problems = page.assessment.groups.flatMap(g=>g.problems);
  const risks = assessmentRisks(page.assessment);
  const ctx = { flags:page.assessment.accounting?.items, problemIds:new Set(problems.map(p=>p.rowId)), inventory, signal, actions:page.plan.actions, rows, settled, open, form, apForm, inlineOrder, narrow: tables, folds: narrow, assessmentOpen, now, results: resultsDay(page, now), assessmentDrafts, symptoms: page.assessment?.symptoms ?? null, risks, issues: issuesByProblem(risks) };
  const folded = ctx.folds && !ctx.assessmentOpen && page.assessment.groups.length;
  const bands = assessmentHTML(page, ctx) + flaggedTable(page.assessment,now) + (folded ? '' : riskBandHTML(page, ctx, estimatesHTML)) + questionsHTML(page, ctx) + planHTML(page, { ...ctx, planView });
  return `<div class="plan-page ap-page${tables ? ' is-narrow' : ''}" data-patient-data-panel="plan"><h1 class="pw-visually-hidden">Assessment &amp; Plan</h1><div class="ap-sections">${bands}</div></div>`;
}

export { keepTogether };
