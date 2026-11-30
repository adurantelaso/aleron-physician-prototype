// Q3 projects existing stakes into outcomes, without recomputing risk or adding diagnoses.
// Long-term review order is separate from today's urgent diagnostic work.
// Percentages with different endpoints or horizons are never compared or added.
import { CKM_READS, RULES, TIERS, riskRead } from './problemRules.js?v=amd-2';

// Q3-only additions, from the same live context as the other assessment rules.
// Do not turn absent calculations into generic disease assertions.
export function assessmentRiskSources(groups, ctx) {
  const extra = [];
  for (const group of groups) {
    const base = group.atStake?.reads?.find((read) => read.id === 'prevent-ascvd-10y');
    if (base && group.atStake.reads.some(read => read.id === 'prevent-hf-10y')) {
      const total = riskRead(ctx, 'prevent-total-cvd-10y');
      if (total) extra.push({ ...group, atStake: { reads: [total] } });
    }
    // PREVENT's 30-year population is ages 30 to 59 years. Never extrapolate at 68.
    if (base && Number(ctx.patient?.age) >= 30 && Number(ctx.patient?.age) <= 59) {
      const longer = riskRead(ctx, 'prevent-ascvd-30y', { omits: base.omits });
      if (longer) extra.push({ ...group, atStake: { reads: [{ ...longer, caution: longer.applies ? 'Approximate 30-year equations.' : '' }] } });
    }
    const bone = group.problems.find((problem) => problem.rowId === 'rule:low-vitamin-d');
    if (bone) {
      const family = (ctx.intake?.family ?? []).some((item) => /osteoporosis/i.test(String(item?.condition ?? '')));
      extra.push({ ...group, problems: [bone], atStake: { reads: [{ id: 'bone-fracture', outcome: 'Osteoporosis and fracture', applies: false, reason: 'Fracture probability not assessed.', source: 'BHOF 2022', caution: family ? 'Low vitamin D and family osteoporosis warrant assessment, not a diagnosis.' : 'Osteoporosis in the family is not on record. Low vitamin D alone does not establish osteoporosis.', state: 'proposed', origin: 'rule' }] } });
    }
    if (group.problems.some((problem) => problem.rowId === 'gene:BRCA2')) {
      for (const [id, outcome] of [['mammography', 'Male breast cancer'], ['pancreatic', 'Pancreatic cancer']]) {
        const step = ctx.genetic?.steps?.find((item) => item.id === id);
        if (!step) continue;
        extra.push({ ...group, tier: 'option', atStake: { reads: [{ id: `brca2-${id}`, outcome, applies: false, reason: 'Individual risk not quantified.', source: step.source, state: 'proposed', origin: 'rule' }] } });
      }
    }
  }
  // PREVENT consumes current smoking and eGFR, not merely the problems that
  // caused ckmStake to request the read (engine/models/prevent_baseline/README.md).
  // Preserve those recorded inputs without attributing an individual causal effect.
  for (const group of [...groups, ...extra]) {
    const reads = (group.atStake?.reads ?? []).filter((read) => /^prevent-/.test(read.id));
    if (!reads.length) continue;
    const kidney = groups.some((item) => item.problems.some((problem) => problem.rowId === 'rule:chronic-kidney-disease'));
    const inputs = [ctx.facts?.current_smoker === true ? 'Tobacco use: current' : '', kidney && ctx.lab?.('egfr') ? `eGFR ${ctx.lab('egfr').text}` : ''].filter(Boolean);
    if (inputs.length) extra.push({ ...group, problems: [], atStake: { reads: reads.map((read) => ({ ...read, modelInputs: inputs })) } });
  }
  return extra;
}

// Task's Q3 review order, not a model-derived mortality ranking. PBCG is a
// diagnostic biopsy endpoint. Urgent evaluation precedes the long-term review.
const PRIORITY = ['Heart attack, stroke or heart failure', 'Heart attack or stroke', 'Heart failure', 'Kidney failure', 'Lung cancer', 'Type 2 diabetes', 'Male breast cancer', 'Pancreatic cancer', 'Osteoporosis and fracture', 'High-grade prostate cancer on biopsy'];

const domains = new Map(RULES.map((rule) => [rule.id, rule.domain]));
const unique = (items) => [...new Set(items.filter(Boolean))];

function driversFor(group, read, allProblems) {
  // QDiabetes also consumes smoking, but has no CKD input (its README input contract).
  const modelDrivers = allProblems.filter((problem) => problem.kind !== 'possible' && (
    (/^prevent-/.test(read.id) && ['rule:tobacco-use', 'rule:chronic-kidney-disease'].includes(problem.rowId)) ||
    (read.id === 'prevent-hf-10y' && domains.get(problem.name?.rule ?? problem.rowId?.replace(/^rule:/, '')) === 'blood pressure') ||
    (read.id === 'qdiabetes-10y' && (problem.rowId === 'rule:tobacco-use' || (problem.rowId === 'rule:hypertension-above-goal' && read.executionInputs?.some(i => i.key === 'treated_hypertension' && i.value === 'Yes')))) ||
    (problem.rowId === 'rule:central-adiposity' && read.executionInputs?.some(i => i.key === 'bmi' || i.key === 'weight'))
  ));
  if (group.kind !== 'ckm') return [...(group.problems ?? []), ...modelDrivers];
  // Membership in a cluster is not evidence that each problem drives each outcome.
  // Use the same domain-to-read contract as ckmStake; possible joins stay out.
  return [...(group.problems ?? []).filter((problem) => problem.kind !== 'possible' &&
    (CKM_READS[domains.get(problem.name?.rule ?? problem.rowId?.replace(/^rule:/, ''))] ?? []).includes(['prevent-total-cvd-10y', 'prevent-ascvd-30y'].includes(read.id) ? 'prevent-ascvd-10y' : read.id)), ...modelDrivers];
}

export function assessmentRisks(assessment) {
  const outcomes = new Map();
  const allProblems = (assessment?.groups ?? []).flatMap((group) => group.problems ?? []);
  for (const [index, group] of [...(assessment?.groups ?? []), ...(assessment?.riskSources ?? [])].entries()) {
    const stake = group.atStake;
    if (!stake) continue;
    const reads = stake.reads ?? [];
    // Reference outcomes and biopsy endpoints remain explicit in the row; a reference's
    // relative odds are never presented as this patient's absolute 10- or 30-year risk.
    const entries = reads.length ? reads : [{ id: `unestimated:${group.id}`, outcome: stake.outcome, applies: false, reason: 'No applicable model estimate on record.', link: stake.link, state: stake.state }];
    for (const read of entries) {
      const key = read.outcome;
      const tier = TIERS.includes(group.tier) ? TIERS.indexOf(group.tier) : TIERS.length;
      let risk = outcomes.get(key);
      if (!risk) {
        risk = { id: `risk:${read.id}`, outcome: key, tier, order: index, reads: [], drivers: [], references: [], proposed: false, ...(Number.isFinite(read.place ?? stake.place) ? { place: read.place ?? stake.place } : {}) };
        outcomes.set(key, risk);
      }
      risk.tier = Math.min(risk.tier, tier);
      risk.proposed ||= read.state === 'proposed' || stake.figure?.state === 'proposed';
      const prior = risk.reads.find((item) => item.id === read.id);
      if (prior) {
        // A restriction on any copy wins; omission warnings survive de-duplication.
        prior.applies = prior.applies && read.applies;
        if (prior.value !== read.value && prior.applies) {
          prior.applies = false;
          prior.reasons.push('Conflicting values for this model and horizon; reconcile the source reads.');
        }
        prior.reasons = unique([...prior.reasons, read.reason]);
        prior.omissions = unique([...prior.omissions, read.omits]);
        prior.cautions = unique([...prior.cautions, read.caution]);
        prior.modelInputs = unique([...prior.modelInputs, ...(read.modelInputs ?? [])]);
      } else risk.reads.push({ ...read, reasons: unique([read.reason]), omissions: unique([read.omits]), cautions: unique([read.caution]), modelInputs: unique(read.modelInputs ?? []) });
      for (const problem of driversFor(group, read, allProblems)) {
        if (!risk.drivers.some((item) => item.rowId === problem.rowId)) risk.drivers.push(problem);
      }
      if (stake.figure && !risk.references.some((item) => item.outcome === stake.outcome && item.text === stake.figure.text)) {
        risk.references.push({ ...stake.figure, outcome: stake.outcome });
      }
    }
  }
  // A plan on file ranks its own critical risks (inferredPlan.js); the rules rank by this list.
  const rank = (risk) => Number.isFinite(risk.place) ? risk.place : risk.id === 'risk:pbcg-high-grade' && risk.tier === TIERS.indexOf('urgent') ? -1 : PRIORITY.includes(risk.outcome) ? PRIORITY.indexOf(risk.outcome) : PRIORITY.length;
  return [...outcomes.values()].sort((a, b) => rank(a) - rank(b) || a.tier - b.tier || a.order - b.order).map((risk) => ({ ...risk,
    drivers: risk.drivers.sort((a, b) => allProblems.findIndex(p => p.rowId === a.rowId) - allProblems.findIndex(p => p.rowId === b.rowId)),
    inputs: unique(risk.reads.flatMap((read) => read.modelInputs)),
    limitations: unique(risk.reads.flatMap((read) => [
      ...(!read.applies ? read.reasons : []),
      ...read.omissions.map((words) => `Estimate leaves out ${words}.`),
      ...read.cautions,
      ...(read.id === 'pbcg-high-grade' ? ['PBCG estimates high-grade cancer on biopsy; no 10- to 30-year cancer risk estimate on record.'] : [])
    ]))
  }));
}
