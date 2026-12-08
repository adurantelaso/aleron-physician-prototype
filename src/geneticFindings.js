// Genetics in Patient Data (Jason, Nov 20): one card per finding on the patient's panel
// result, in place of a table of findings and the embedded 163-gene library. A card says what
// the finding asks of her: the readouts it turns on, the guideline steps, where each stands
// on the record, one button on each step that waits on her (it opens that step's order,
// filled in, for her to review and sign), and the gene in the genetic reference at its foot.
//
// What a finding asks is curated here, keyed by gene and by the patient's sex as the
// reference keys its plans (plans.men, plans.women): each step's words, its detail line, its
// source, the order it starts and the rule that reads its status from the record. Every
// clinical word comes from the genetic reference (../genetic-reference/genes/<gene>.js, read
// here and never edited); every measured value is the chart's own, printed as its Labs table
// prints it. Nothing here places an order: a step's order is a draft.
import ldlr from '../genetic-reference/genes/ldlr.js?v=panel-8';
import brca2 from '../genetic-reference/genes/brca2.js?v=panel-8';
import { panel as PANEL_GENES } from '../genetic-reference/panel.js?v=panel-8';
import { DIAGNOSES, prescriptionDraft } from './prescribing.js?v=amd-1';
import { catalogOf, initialStatus, knownStatus, orderDraft, orderFulfilment, placesFor } from './ordering.js?v=amd-1';
import { recordTone } from './recordViews.js?v=amd-4';
import { shortDay } from './dates.js?v=dates-1';
import { panelHead } from './panels.js?v=panels-1';
import { esc } from './html.js?v=html-1';

// The context a card is drawn from, assembled by the chart (dashboardApp.js):
//   result       the panel result on record: gene, variant, classification, zygosity,
//                panel, report_date, genes_tested; or result 'negative'
//   sex, age     the patient's
//   lab(key)     a result as the Labs table prints it, { value, unit, text, at, day, flag },
//                or null when the record holds none
//   facts        what the record says of the patient: { known_ascvd, statin }, each true,
//                false or null where it says nothing
//   supplements  what the patient logs taking: [{ name, since: '2026-04' }]
//   orders       the chart's orders
//   now          the moment the chart is drawn

const POPULATION = (sex) => (/^f|^w/i.test(String(sex ?? '')) ? 'women' : /^m/i.test(String(sex ?? '')) ? 'men' : null);
const WORDS = { men: { his: 'his', he: 'he' }, women: { his: 'her', he: 'she' } };
const pronouns = (ctx) => WORDS[POPULATION(ctx.sex)] ?? { his: 'their', he: 'they' };
const pathogenic = (result) => /^(likely )?pathogenic$/i.test(String(result?.classification ?? '').trim());
const LONG_MONTH = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
const monthOf = (value) => {
  const month = /^(\d{4})-(\d{2})/.exec(String(value ?? ''));
  return month ? LONG_MONTH.format(new Date(Number(month[1]), Number(month[2]) - 1, 1)) : '';
};
// A name the record capitalizes, as a sentence says it: "Red yeast rice", "red yeast rice".
// A name with a capital inside it ("CoQ10") keeps its capitals.
const inSentence = (name) => (/^[A-Z][a-z]+(\s|$)/.test(name) ? `${name[0].toLowerCase()}${name.slice(1)}` : name);
const listed = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);
const diagnosisOf = (code) => {
  const found = DIAGNOSES.find((item) => item.code === code);
  return found ? { code: found.code, label: found.label } : null;
};
const day = (value) => shortDay(value, { withYear: true });

// The variant as the report names it, and the finding as a referral or a request says it.
const variantLine = (result) => [result.gene, result.coding_variant, result.protein_variant ? `(${result.protein_variant})` : ''].filter(Boolean).join(' ');
function findingLine(result, condition) {
  const said = [variantLine(result), String(result.classification ?? '').toLowerCase(), String(result.zygosity ?? '').toLowerCase()].filter(Boolean).join(', ');
  const panel = [result.panel, day(result.report_date)].filter(Boolean).join(', ');
  return `${said}${condition ? ` (${condition.toLowerCase()})` : ''}${panel ? `, ${panel}` : ''}.`;
}

// ---- Where a step stands ----

// The words an order's status starts as, for the act that placed it: "Prescribed Nov 20".
const PLACED = { Prescription: 'Prescribed', Referral: 'Referred', 'Records request': 'Requested' };
// The button's verb, for the kind of order a step starts.
const VERBS = { 'Records request': 'Request', Prescription: 'Prescribe', Lab: 'Order', Imaging: 'Order', 'Diagnostic test': 'Order', Referral: 'Refer' };

// The newest order on record a step's rule takes as its own. A cancelled order is not one:
// the step waits on her again.
function placedFor(step, ctx) {
  if (!step.placed) return null;
  const matching = (ctx.orders ?? []).filter((order) => order && !order.cancelled && step.placed(order));
  return matching.sort((a, b) => String(b.ordered_at ?? '').localeCompare(String(a.ordered_at ?? '')))[0] ?? null;
}

// An order's status, in the status tones: placed and not yet moved, the act and its day
// ("Referred Nov 20"); after that, where it stands and since when ("Scheduled Nov 24").
export function orderStatus(order) {
  const unmoved = order.kind === 'Prescription' || (!order.hold && knownStatus(order.kind, order.status) === initialStatus(order.kind));
  return {
    kind: 'order',
    label: unmoved ? `${PLACED[order.kind] ?? 'Ordered'} ${shortDay(order.ordered_at)}` : orderFulfilment(order, { dated: true }).label,
    tone: recordTone('order', order),
    // The order itself, so a status can open it in Orders (Assessment & Plan, stage J2).
    orderId: order.order_id ?? null
  };
}

// Where a step stands. Done on the record first (its value and date are in its detail), then
// an order placed for it, then the one button that starts its order; a step that starts no
// order has neither. The chart's Plan reads its steps the same way (problemRules.js).
export function stepState(step, ctx) {
  if (step.done) return { kind: 'done' };
  const placed = placedFor(step, ctx);
  if (placed) return orderStatus(placed);
  if (step.order) return { kind: 'button', verb: VERBS[step.order.kind] ?? 'Order' };
  return { kind: 'none' };
}

// ---- What each curated finding asks ----

// LDLR, familial hypercholesterolemia: genes/ldlr.js, plans.men. Sources: ldlrIas ("IAS ·
// FH guidance 2023"), ldlrAcc2026 (the 2026 ACC/AHA guideline, as UIC summarizes it).
const LDL_TREATING = /^(atorvastatin|rosuvastatin)\b/i;
// High-intensity doses first: atorvastatin 40 or 80 mg, rosuvastatin 20 or 40 mg. The Plan's
// statin steps offer the same choices.
export const HIGH_INTENSITY_STATINS = Object.freeze([['atorvastatin', '40 mg'], ['atorvastatin', '80 mg'], ['rosuvastatin', '20 mg'], ['rosuvastatin', '40 mg']].map(([id, strength]) => Object.freeze({ id, strength, note: 'High-intensity statin' })));
// Heterozygous familial hypercholesterolemia is E78.011: ICD-10-CM split E78.01 in October
// 2024 (src/diagnosisList.js holds the code with its official title).
const LDLR = {
  reference: ldlr,
  populations: ['men'],
  diagnosis: 'E78.011',
  readouts(ctx) {
    const ldl = ctx.lab('ldl_c');
    const ascvd = ctx.facts?.known_ascvd === true;
    return [
      ldl && { label: 'LDL-C', value: ldl.text, flag: ldl.flag, line: ldl.day },
      { label: 'Goal', value: ascvd ? 'Below 55 mg/dL' : 'Below 70 mg/dL', line: '2026 ACC/AHA guideline' },
      // Khera et al., JACC 2016 (genes/ldlr.js, riskDetails, the "Comparison" row): at LDL-C
      // 190 to 220 mg/dL, carriers had 17-fold and noncarriers 5-fold coronary artery disease
      // odds, each against noncarriers with LDL-C below 130 mg/dL. At the same LDL-C a
      // carrier's odds are 17 / 5 = 3.4 times a noncarrier's: about 3 times.
      { label: 'Coronary odds vs a non-carrier', value: 'About 3 times', line: 'At the same LDL-C · Khera, 2016' }
    ].filter(Boolean);
  },
  // The goal as the Plan's row says it: the LDL-C goal of the readouts above.
  goal: (ctx) => (ctx.facts?.known_ascvd === true ? 'LDL-C below 55 mg/dL' : 'LDL-C below 70 mg/dL'),
  // The goals' second half and what they assume, from the record's ASCVD (genes/ldlr.js,
  // plans.men, "Goal without ASCVD" and "Goal with ASCVD").
  note(ctx) {
    const nonHdl = ctx.lab('non_hdl_c');
    const ascvd = ctx.facts?.known_ascvd;
    if (ascvd === true) return `${nonHdl ? `Non-HDL-C is ${nonHdl.text}. ` : ''}ASCVD is on record, so the LDL-C goal is below 55 mg/dL.`;
    const lead = nonHdl ? `Non-HDL-C is ${nonHdl.text}, goal below 100 mg/dL.` : 'The non-HDL-C goal is below 100 mg/dL.';
    return `${lead} Both goals assume no ASCVD, ${ascvd === false ? 'as on record' : 'which the record does not state'}; with ASCVD the LDL-C goal is below 55 mg/dL.`;
  },
  steps(ctx) {
    const { his, he } = pronouns(ctx);
    const ldl = ctx.lab('ldl_c');
    const lpa = ctx.lab('lpa');
    // "At diagnosis: untreated lipid profile ... If already treated, find the pre-treatment
    // LDL-C." Treated is what the record shows taken when the LDL-C was drawn: the
    // supplements logged as started by then, and a statin.
    const drawn = String(ldl?.at ?? '').slice(0, 7);
    const taken = (ctx.supplements ?? []).filter((item) => item?.name && (!drawn || !item.since || String(item.since) <= drawn));
    const treatments = [
      ...taken.map((item) => `${inSentence(String(item.name))}${monthOf(item.since) ? ` (since ${monthOf(item.since)})` : ''}`),
      ...(ctx.facts?.statin === true ? ['a statin'] : [])
    ];
    const firstStarted = [...taken].filter((item) => monthOf(item.since)).sort((a, b) => String(a.since).localeCompare(String(b.since)))[0];
    const untreated = ldl && !treatments.length
      ? { done: true, detail: `${ldl.text} on ${ldl.day}, with no treatment on record when it was drawn.` }
      : ldl
        ? {
          detail: `${ldl.text} was drawn while ${he} took ${listed(treatments)}.`,
          order: {
            kind: 'Records request',
            item: 'Laboratory results',
            message: firstStarted
              ? `Lipid panels from before ${monthOf(firstStarted.since)}, when ${he} started ${inSentence(String(firstStarted.name))}.`
              : `Lipid panels from before ${he} started a statin.`
          },
          placed: (order) => order.kind === 'Records request' && order.what === 'Laboratory results'
        }
        : { detail: 'No LDL-C on record.', order: { kind: 'Lab', item: 'Lipid panel and ApoB' }, placed: (order) => order.kind === 'Lab' && /lipid panel/i.test(order.what) && orderFulfilment(order).open };
    // "Once in adulthood: measure lipoprotein(a). US 2026: 50 mg/dL (125 nmol/L) or higher is
    // risk-enhancing."
    const threshold = /mg\/dL/i.test(lpa?.unit ?? '') ? { value: 50, text: '50 mg/dL' } : { value: 125, text: '125 nmol/L' };
    const compared = lpa ? (lpa.value < threshold.value ? 'below' : lpa.value > threshold.value ? 'above' : 'at') : '';
    // Each step's strength and grade from its source (stage J2c, the research table of Nov 21).
    // The statin cites IAS 2023 first: ACC/AHA 2026 recommends it outright only at LDL-C 190
    // mg/dL or more, which an LDL-C drawn on treatment cannot show; IAS 2023 covers every adult
    // with heterozygous FH. The reference's own plan cites both for the step.
    return [
      { id: 'untreated-ldl', text: `Find ${his} untreated LDL-C in earlier records`, source: 'IAS 2023', sourceKey: 'ldlrIas', strength: 'recommended', grade: 'Class 1, Level A', ...untreated },
      lpa
        ? { id: 'lpa', text: 'Measure lipoprotein(a) once', done: true, detail: `${lpa.text} on ${lpa.day}, ${compared} the ${threshold.text} that adds risk.`, source: 'ACC/AHA 2026', sourceKey: 'ldlrAcc2026', strength: 'recommended', grade: 'COR 1, B-NR' }
        : { id: 'lpa', text: 'Measure lipoprotein(a) once', detail: `${threshold.text} or higher adds risk.`, source: 'ACC/AHA 2026', sourceKey: 'ldlrAcc2026', strength: 'recommended', grade: 'COR 1, B-NR', order: { kind: 'Lab', item: 'Lipoprotein(a)' }, placed: (order) => order.kind === 'Lab' && /lipoprotein\(a\)|\bLp\(a\)/i.test(order.what) && orderFulfilment(order).open },
      {
        id: 'statin',
        text: 'Start a high-intensity statin for at least a 50% reduction',
        detail: 'Use atorvastatin or rosuvastatin. Recheck LDL-C after each change; while above goal, add ezetimibe, then a PCSK9 antibody or bempedoic acid.',
        source: 'IAS 2023; ACC/AHA 2026',
        sourceKey: 'ldlrIas',
        sourceKeys: ['ldlrIas', 'ldlrAcc2026'],
        strength: 'recommended',
        grade: 'IAS 2023 Class 1, Level A; ACC/AHA 2026 COR 1, B-R at LDL-C 190 mg/dL or more',
        order: { kind: 'Prescription', suggested: HIGH_INTENSITY_STATINS.map((choice) => ({ ...choice })) },
        placed: (order) => order.kind === 'Prescription' && LDL_TREATING.test(String(order.medication ?? order.what ?? ''))
      },
      {
        id: 'family',
        text: `Offer variant testing to ${his} parents, siblings and children`,
        detail: 'Through genetic counseling. Each child has a 50% chance of inheriting it.',
        source: 'IAS 2023',
        sourceKey: 'ldlrIas',
        strength: 'recommended',
        grade: 'Class 1, Level A',
        order: { kind: 'Referral', item: 'Genetic counseling', message: (finding) => `${finding} Variant testing for ${his} parents, siblings and children.` },
        placed: (order) => order.kind === 'Referral' && /^Genetic counseling/i.test(order.what)
      }
    ];
  }
};

// BRCA2, hereditary breast and ovarian cancer: genes/brca2.js, plans.men, the steps that
// apply at his age. Sources: maleBrca ("eviQ 656 v12 · Male BRCA management", defined with
// the reference's shared sources), brca2Force (FORCE's summary of NCCN version 1.2027).
// Aleron holds no in-person visits or examinations, so the yearly clinical breast
// examination NCCN adds from age 35 years (eviQ makes no such recommendation) is not a step
// here; the gene's page in the reference still lists it.
const BRCA2 = {
  reference: brca2,
  populations: ['men'],
  diagnosis: 'Z15.03',
  readouts(ctx) {
    const psa = ctx.lab('psa');
    const odds = brca2.table.rows.find((row) => row.id === 'prostate')?.men?.odds;
    return [
      psa && { label: 'PSA', value: psa.text, flag: psa.flag, line: psa.day },
      { label: 'Screening', value: 'PSA every year', line: 'From age 40 years · eviQ 656' },
      // The reference's risk table, prostate cancer in men: odds ratio 4.0 (95% CI 2.5 to
      // 6.5), BioBank Japan, carriers against non-carriers (Momozawa et al., JAMA Oncology
      // 2022, source brca2CancerOdds). It is an odds ratio, not a lifetime risk.
      odds && { label: 'Prostate cancer vs a non-carrier', value: `${odds} times`, line: 'Odds ratio · Momozawa, 2022' }
    ].filter(Boolean);
  },
  note: () => '',
  // The goal as the Plan's row says it: the screening of the readouts above, eviQ 656.
  goal: () => 'PSA every year',
  steps(ctx) {
    const { his } = pronouns(ctx);
    const psa = ctx.lab('psa');
    const age = Number(ctx.age);
    const from = (years) => Number.isFinite(age) && age >= years;
    const yearAgo = new Date(ctx.now ?? Date.now());
    yearAgo.setFullYear(yearAgo.getFullYear() - 1);
    const recent = psa && psa.at && new Date(psa.at) >= yearAgo;
    // Each step's strength and grade from its source (stage J2c, the research table of Nov 21):
    // eviQ grades none of its steps; NCCN's two were not read in its text.
    return [
      // The reference's escalation, first: "Persistently abnormal age-adjusted PSA: refer to
      // urology". The app's flag says the PSA is above its reference.
      psa?.flag === 'High' && {
        id: 'urology',
        text: 'Refer to urology for the raised PSA',
        detail: `${psa.text} on ${psa.day}, above its reference range. Prostate cancer in BRCA carriers may be aggressive.`,
        source: 'eviQ 656',
        sourceKey: 'maleBrca',
        strength: 'recommended',
        grade: 'Not graded',
        // The referral is for the raised PSA, so its diagnosis is R97.20; the form takes one
        // diagnosis, and the variant is named in the reason for referral.
        order: { kind: 'Referral', item: 'Urology', diagnosis: 'R97.20', message: (finding) => `${finding} PSA ${psa.text} on ${psa.day}, above its reference range.` },
        placed: (order) => order.kind === 'Referral' && /^Urology/i.test(order.what)
      },
      from(40) && (recent
        ? { id: 'psa', text: 'Offer a PSA test every year', done: true, detail: `${psa.text} on ${psa.day}.`, source: 'eviQ 656', sourceKey: 'maleBrca', strength: 'recommended', grade: 'Not graded' }
        : { id: 'psa', text: 'Offer a PSA test every year', detail: 'After discussing benefits and harms, from age 40 years.', source: 'eviQ 656', sourceKey: 'maleBrca', strength: 'recommended', grade: 'Not graded', order: { kind: 'Lab', item: 'PSA, total and free' }, placed: (order) => order.kind === 'Lab' && /\bPSA\b/.test(order.what) && orderFulfilment(order).open }),
      from(50) && {
        id: 'prostate-mri',
        text: 'Discuss a baseline prostate MRI at an experienced center',
        detail: 'A center experienced in high-risk screening. NCCN adds it from age 50 years; eviQ does not.',
        source: 'NCCN 1.2027',
        sourceKey: 'brca2Force',
        strength: 'option',
        grade: 'Not verified in the text',
        order: { kind: 'Imaging', item: 'Prostate MRI, multiparametric', vendor: (finding) => `Baseline prostate MRI. ${finding}` },
        placed: (order) => order.kind === 'Imaging' && /prostate MRI/i.test(order.what)
      },
      from(50) && {
        id: 'mammography',
        text: 'Consider a mammogram every year',
        detail: 'From age 50 years, or 10 years before the earliest male breast cancer in the family.',
        source: 'eviQ 656',
        sourceKey: 'maleBrca',
        strength: 'option',
        grade: 'Not graded',
        order: { kind: 'Imaging', item: 'Screening mammogram', diagnosis: 'Z15.01', vendor: (finding) => `Annual screening mammogram. ${finding}` },
        placed: (order) => order.kind === 'Imaging' && /mammogra/i.test(order.what)
      },
      from(50) && {
        id: 'pancreatic',
        text: 'Check eligibility with a high-risk pancreatic program',
        detail: 'NCCN does not require a pancreatic family history for BRCA2; AGA and eviQ do. The program decides on yearly MRI/MRCP or endoscopic ultrasound.',
        source: 'NCCN 1.2027',
        sourceKey: 'brca2Force',
        strength: 'option',
        grade: 'Not verified in the text',
        order: { kind: 'Referral', item: 'Gastroenterology', diagnosis: 'Z15.068', message: (finding) => `Eligibility for a high-risk pancreatic surveillance program. ${finding}` },
        placed: (order) => order.kind === 'Referral' && /^Gastroenterology/i.test(order.what) && /pancrea/i.test(String(order.message ?? ''))
      },
      {
        id: 'family',
        text: `Offer predictive testing to ${his} adult relatives`,
        detail: 'Through genetic counseling. Each child has a 50% chance of inheriting it; no BRCA testing before age 18 years.',
        source: 'eviQ 656',
        sourceKey: 'maleBrca',
        strength: 'recommended',
        grade: 'Not graded',
        order: { kind: 'Referral', item: 'Genetic counseling', diagnosis: 'Z15.01', message: (finding) => `${finding} Predictive testing for ${his} adult relatives.` },
        placed: (order) => order.kind === 'Referral' && /^Genetic counseling/i.test(order.what) && !/personal BRCA2/i.test(order.message ?? '')
      }
    ].filter(Boolean);
  }
};

export const CURATED_FINDINGS = Object.freeze({ LDLR, BRCA2 });

// A finding with no curated steps for this patient: the variant's head, a family testing
// step when the variant is pathogenic or likely pathogenic (a variant of uncertain or
// conflicting significance is not acted on), and the gene in the reference. Its readouts are
// gene-specific, so it has none until it is curated. The family step cites no guideline (stage
// J2c): the genetic reference is not one, and no single source covers every gene, so it stays
// an option and says so until the gene's own guideline is curated.
const UNCURATED = {
  readouts: () => [],
  note: () => '',
  steps(ctx) {
    if (!pathogenic(ctx.result)) return [];
    const { his } = pronouns(ctx);
    return [{
      id: 'family',
      text: `Offer variant testing to ${his} parents, siblings and children`,
      detail: 'Through genetic counseling.',
      source: '',
      noSource: 'No guideline yet',
      strength: 'option',
      grade: 'None: no guideline curated for this gene yet',
      order: { kind: 'Referral', item: 'Genetic counseling', message: (finding) => `${finding} Variant testing for ${his} parents, siblings and children.` },
      placed: (order) => order.kind === 'Referral' && /^Genetic counseling/i.test(order.what)
    }];
  }
};

function curationFor(result, sex) {
  const curated = CURATED_FINDINGS[String(result?.gene ?? '').toUpperCase()];
  return curated && pathogenic(result) && curated.populations.includes(POPULATION(sex)) ? curated : null;
}

// ---- The card ----

// A finding's card as data: what it is drawn from, so a test reads it as the page does.
export function geneticCard(ctx) {
  const result = ctx.result;
  if (!result) return null;
  const population = POPULATION(ctx.sex);
  const genes = Number(result.genes_tested) || Object.keys(PANEL_GENES).length;
  if (result.result === 'negative') {
    const lpa = ctx.lab('lpa');
    const threshold = /mg\/dL/i.test(lpa?.unit ?? '') ? { value: 50, text: '50 mg/dL' } : { value: 125, text: '125 nmol/L' };
    // An inherited risk on her record that the panel does not test: lipoprotein(a), set by
    // LPA, at or above the reference's US 2026 threshold (genes/ldlr.js).
    const untested = lpa && lpa.value >= threshold.value && !Object.hasOwn(PANEL_GENES, 'LPA');
    const { his } = pronouns(ctx);
    return {
      gene: null,
      title: 'No variants found',
      lpaNotTested: Boolean(untested),
      qualifier: `${[result.panel, day(result.report_date)].filter(Boolean).join(', ')} · ${genes} genes`,
      readouts: [],
      sentences: [
        `No pathogenic or likely pathogenic variant was found in the ${genes} genes tested.`,
        untested ? `${his[0].toUpperCase()}${his.slice(1)} lipoprotein(a) is ${lpa.text} on ${lpa.day}, ${lpa.value > threshold.value ? 'above' : 'at'} the ${threshold.text} that adds risk, and the panel does not test LPA.` : ''
      ].filter(Boolean),
      steps: [],
      foot: {
        name: 'Genetic reference',
        line: `${[result.panel, day(result.report_date)].filter(Boolean).join(', ')} · ${genes} genes negative`,
        href: `./genetic-reference/${population ? `?population=${population}` : ''}`
      }
    };
  }
  const curated = curationFor(result, ctx.sex);
  const plan = curated ?? UNCURATED;
  const condition = curated?.reference.meta.sub ?? result.associated_condition ?? '';
  const finding = findingLine(result, condition);
  const steps = plan.steps(ctx).map((step) => ({ ...step, gene: result.gene, state: stepState(step, ctx), finding }));
  const others = genes - 1;
  const params = new URLSearchParams({ gene: result.gene, ...(population ? { population } : {}), result: result.gene });
  return {
    gene: result.gene,
    title: condition || `${result.gene} variant`,
    qualifier: [variantLine(result), result.classification, result.zygosity].filter(Boolean).join(' · '),
    readouts: plan.readouts(ctx),
    sentences: [plan.note(ctx)].filter(Boolean),
    steps,
    diagnosis: curated?.diagnosis ?? null,
    goal: curated?.goal?.(ctx) ?? '',
    foot: {
      name: `${result.gene} in the genetic reference`,
      line: [[result.panel, day(result.report_date)].filter(Boolean).join(', '), others > 0 && Number(result.genes_tested) ? `${others} other genes negative` : ''].filter(Boolean).join(' · '),
      href: `./genetic-reference/?${params}`
    }
  };
}

// The order a step's button opens: the existing new-order form of that kind, filled in from
// the step (what, the diagnosis, the reason) and left for her to review and sign. A
// prescription lists the step's choices first. Null for a key that names no open step.
export function geneticStepOrder(ctx, key) {
  const card = geneticCard(ctx);
  const [gene, id] = String(key ?? '').split(':');
  const step = card?.gene === gene ? card.steps.find((candidate) => candidate.id === id) : null;
  if (!step?.order || step.state.kind !== 'button') return null;
  const { kind, item, suggested, message, vendor, when } = step.order;
  const diagnosis = diagnosisOf(step.order.diagnosis ?? card.diagnosis);
  if (kind === 'Prescription') return { kind, draft: { ...prescriptionDraft(''), diagnosis, suggested } };
  const entry = catalogOf(kind);
  const draft = orderDraft(kind);
  draft.items = [item];
  draft.sent_to = kind === 'Referral' ? item : entry?.from ? '' : placesFor(kind, item)[0] ?? '';
  draft.diagnosis = entry?.diagnosis === false ? null : diagnosis;
  if (when && entry?.timed) draft.when = when;
  const said = (words) => (typeof words === 'function' ? words(step.finding) : words ?? '');
  if (entry?.separateInstructions) draft.vendor_instructions = said(vendor);
  else draft.message = said(message);
  return { kind, draft };
}

// ---- The markup ----

const HELIX = '<svg class="rec-obj-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3c0 5 10 4 10 9s-10 4-10 9"/><path d="M17 3c0 5-10 4-10 9s10 4 10 9"/><path d="M8.6 6.5h6.8M8.6 17.5h6.8"/></svg>';
const ARROW = '<svg class="rec-obj-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>';

function readoutHTML(readout) {
  const flag = readout.flag ? ` <span class="patient-lab-flag">${esc(readout.flag)}</span>` : '';
  return `<div class="enc-readout"><dt>${esc(readout.label)}</dt><dd class="enc-value">${esc(readout.value)}${flag}</dd>${readout.line ? `<dd class="enc-date">${esc(readout.line)}</dd>` : ''}</div>`;
}

function statusHTML(step, stepId) {
  const state = step.state;
  if (state.kind === 'button') return `<button type="button" class="rec-head-control amd-button" data-variant="secondary" data-size="compact" data-genetic-step="${esc(`${step.gene}:${step.id}`)}" aria-describedby="${esc(stepId)}">${esc(state.verb)}</button>`;
  if (state.kind === 'done') return '<span class="rec-status is-done">Done</span>';
  if (state.kind === 'order') return `<span class="rec-status is-${esc(state.tone)}">${esc(state.label)}</span>`;
  return '';
}

function stepsHTML(card) {
  if (!card.steps.length) return '';
  const rows = card.steps.map((step) => {
    const stepId = `genetic-step-${String(card.gene).toLowerCase()}-${step.id}`;
    return `<tr><td><span class="genetic-step" id="${esc(stepId)}">${esc(step.text)}</span>${step.detail ? `<span class="genetic-step-detail">${esc(step.detail)}</span>` : ''}</td><td><div class="genetic-step-status">${statusHTML(step, stepId)}</div></td><td class="patient-lab-source">${esc(step.source || step.noSource || '')}</td></tr>`;
  }).join('');
  return `<table class="patient-lab-table genetic-steps"><colgroup><col class="genetic-col-step"><col class="genetic-col-status"><col class="genetic-col-source"></colgroup><thead><tr><th scope="col">Guideline step</th><th scope="col">Status</th><th scope="col">Source</th></tr></thead><tbody>${rows}</tbody></table>`;
}

export function geneticCardHTML(card) {
  if (!card) return '';
  const readouts = card.readouts.length ? `<dl class="enc-readouts">${card.readouts.map(readoutHTML).join('')}</dl>` : '';
  const sentences = card.sentences.map((sentence) => `<p>${esc(sentence)}</p>`).join('');
  const body = readouts || sentences ? `<div class="genetic-card-body">${readouts}${sentences}</div>` : '';
  const foot = `<ul class="rec-objs genetic-card-foot"><li><a class="rec-obj" href="${esc(card.foot.href)}" target="_blank" rel="noopener"><span class="rec-obj-tile">${HELIX}</span><span class="rec-obj-name">${esc(card.foot.name)}</span><span class="rec-obj-line">${esc(card.foot.line)}</span>${ARROW}</a></li></ul>`;
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table genetic-card" aria-label="${esc(card.title)}">${panelHead(card.title, { qualifier: card.qualifier })}${body}${stepsHTML(card)}${foot}</section>`;
}
