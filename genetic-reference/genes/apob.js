
export default {
  symbol: 'APOB',
  meta: {
    full: 'Apolipoprotein B',
    sub: 'Familial hypercholesterolemia',
    tags: 'Lipid Cholesterol Coronary artery disease FH Hypobetalipoproteinemia'
  },
  genotype: 'Heterozygous FH-causing variant',
  summary: 'Missense APOB variants that weaken LDL receptor binding, most often p.Arg3527Gln, raise LDL cholesterol and coronary risk, usually less than LDLR variants. Truncating APOB variants cause hypobetalipoproteinemia with low LDL cholesterol and must never prompt a statin.',
  table: {
    caption: 'Coronary heart disease risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Untreated coronary event risk (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'ihd-r3527q',
        name: 'Ischemic heart disease, p.Arg3527Gln',
        women: { risk: 'Not established', odds: '7.0' },
        men: { risk: 'Not established', odds: '7.0' }
      },
      {
        id: 'cad-pooled',
        name: 'Coronary artery disease, any FH variant (pooled genes)',
        women: { risk: 'Not established', odds: '3.8' },
        men: { risk: 'Not established', odds: '3.8' }
      },
      {
        id: 'cad-pooled-ldl190',
        name: 'Coronary artery disease, FH variant with LDL-C ≥190 mg/dL (pooled genes)',
        women: { risk: 'Not established', odds: '22.3' },
        men: { risk: 'Not established', odds: '22.3' }
      }
    ],
    note: 'LDL-raising APOB variants only. ORs are not lifetime-risk multipliers. Pooled-gene rows are 86% LDLR variants. All rows pool both sexes; Evidence gives untreated coronary event figures by sex from clinical FH families, mostly LDLR.'
  },
  riskDetails: {
    notes: [
      'Penetrance is about 50–70% for APOB against more than 90% for LDLR; some carriers have LDL-C typical of heterozygous FH, others near-normal. Pooled estimates (13% APOB carriers) likely overstate a typical APOB carrier’s risk.'
    ],
    sections: [
      {
        title: 'Ischemic heart disease, p.Arg3527Gln',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 7.0 (95% CI 2.2–22; few carriers) for p.Arg3527Gln (legacy R3500Q) in 948 Danish patients with ischemic heart disease versus 9,255 from the general population. Carriers in the general population had plasma cholesterol about 100 mg/dL (2.6 mmol/L) higher. Carrier frequency 0.08% (95% CI 0.03–0.16%); near 0.1% in Northern European and US white populations.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 7.0 (95% CI 2.2–22; few carriers) for p.Arg3527Gln (legacy R3500Q) in 948 Danish patients with ischemic heart disease versus 9,255 from the general population. Carriers in the general population had plasma cholesterol about 100 mg/dL (2.6 mmol/L) higher. Carrier frequency 0.08% (95% CI 0.03–0.16%); near 0.1% in Northern European and US white populations.'
          },
          {
            label: 'Other APOB variants',
            text: 'Legacy Arg3531Cys (p.Arg3558Cys) did not raise cholesterol or ischemic heart disease odds (OR 1.4, 95% CI 0.2–11), though a 2026 review lists it as a classical FH variant. p.Arg3527Trp (legacy R3500W) contributes to FH in East Asian populations.'
          }
        ],
        sources: [ 'apobTybjaerg', 'apobFdbReview', 'apobClinvar', 'apobBourbon' ]
      },
      {
        title: 'Coronary artery disease, any FH variant (pooled genes)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 3.8 (95% CI 2.6–5.4) for any FH variant versus noncarriers, adjusted for sex, cohort, and ancestry, not LDL-C. APOB variants counted only if ClinVar pathogenic or likely pathogenic.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 3.8 (95% CI 2.6–5.4) for any FH variant versus noncarriers, adjusted for sex, cohort, and ancestry, not LDL-C. APOB variants counted only if ClinVar pathogenic or likely pathogenic.'
          }
        ],
        sources: [ 'apobKhera' ]
      },
      {
        title: 'Coronary artery disease, FH variant with LDL-C ≥190 mg/dL (pooled genes)',
        rows: [
          {
            label: 'Women',
            text: 'Pre-statin clinical FH families, mostly LDLR: coronary events in about 30% of women by age 60 years. Sexes pooled: OR 22.3 (95% CI 10.7–53.2) versus noncarriers with LDL-C below 130 mg/dL; noncarriers with LDL-C 190 mg/dL or higher: OR 6.0 (95% CI 5.2–6.9). Adjusted for measured LDL-C, carriers: OR 4.2 (95% CI 1.9–10.4). These estimates are not APOB-specific and likely overstate risk for an APOB carrier.'
          },
          {
            label: 'Men',
            text: 'Pre-statin clinical FH families, mostly LDLR: coronary events in about 50% of men by age 50 years. Sexes pooled: OR 22.3 (95% CI 10.7–53.2) versus noncarriers with LDL-C below 130 mg/dL; noncarriers with LDL-C 190 mg/dL or higher: OR 6.0 (95% CI 5.2–6.9). Adjusted for measured LDL-C, carriers: OR 4.2 (95% CI 1.9–10.4). These estimates are not APOB-specific and likely overstate risk for an APOB carrier.'
          }
        ],
        sources: [ 'apobKhera', 'apobActionability' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm variant type; treat FH here; refer when variant and lipids disagree.',
      summary: 'A truncating variant means hypobetalipoproteinemia: no statin.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'The same gene raises or lowers LDL-C depending on the variant.',
          actions: [
            [
              'Missense variant in the LDL receptor-binding region, such as p.Arg3527Gln',
              'FH-type. Check that the report names familial hypercholesterolemia (autosomal dominant hypercholesterolemia type B).',
              [ 'apobClinvar', 'apobFdbReview', 'fh' ]
            ],
            [
              'Nonsense, frameshift, splice-site, or other truncating variant',
              'Not FH: familial hypobetalipoproteinemia. Do not start a statin or any LDL-lowering drug for this result; follow the hypobetalipoproteinemia guidance.',
              [ 'apobFhbl', 'apobEsc2019', 'apobClingenSpec' ]
            ],
            [
              'Condition not clearly named',
              'Ask the laboratory; many APOB variants are listed in ClinVar under both high- and low-cholesterol conditions.',
              [ 'apobBourbon', 'apobClinvar' ]
            ]
          ]
        },
        {
          title: 'Match lipids to the variant',
          decision: 'A mismatch means review, not treating the genotype.',
          actions: [
            [
              'Before treatment',
              'Untreated lipid profile with apoB, ideally fasting and twice, after excluding secondary causes; if already treated, find the pre-treatment LDL-C.',
              [ 'apobIas', 'apobFhbl' ]
            ],
            [
              'LDL-C raised',
              'Fits FH. Adults with clinical FH typically exceed 190 mg/dL (4.9 mmol/L), but APOB-related FH is often milder; a moderately raised LDL-C still fits.',
              [ 'fh', 'apobFdbReview', 'apobIas' ]
            ],
            [
              'LDL-C normal with an FH-type variant',
              'Possible incomplete penetrance. Repeat the profile, confirm the classification, keep lipid follow-up, and decide treatment with a lipid specialist.',
              [ 'apobBourbon', 'apobKhera', 'apobActionability' ]
            ],
            [
              'LDL-C or apoB below the 5th percentile for age and sex',
              'Hypobetalipoproteinemia, whatever the report says. No LDL-lowering treatment; refer to clinical genetics.',
              [ 'apobFhbl', 'apobBourbon' ]
            ],
            [
              'LDL-C high with a truncating variant',
              'APOB does not explain it. Treat the measured LDL-C under standard guidance; look for another cause, including another FH gene, with a lipid specialist or clinical genetics.',
              [ 'apobBourbon', 'apobEsc2019' ]
            ],
            [
              'Once in adulthood',
              'Measure lipoprotein(a): 50 mg/dL (125 nmol/L) or higher is risk-enhancing (ACC/AHA 2026); 180 mg/dL (430 nmol/L) or higher confers FH-like lifetime risk (ESC/EAS 2019). Do not use general-population risk calculators in FH.',
              [ 'apobAcc2026', 'apobAccCentral', 'apobEsc2019', 'apobIas' ]
            ]
          ]
        },
        {
          title: 'Treat confirmed FH',
          decision: 'Statins usually work well; the LDL receptor is normal.',
          actions: [
            [
              'Adults, at diagnosis',
              'Maximally tolerated high-intensity statin, such as atorvastatin or rosuvastatin, for at least 50% LDL-C reduction. Check ALT/AST, CK, glucose, and creatinine first.',
              [ 'apobActionability', 'apobIas', 'apobMyant' ]
            ],
            [
              'Goal without ASCVD',
              'US 2026: LDL-C below 70 mg/dL and non-HDL-C below 100 mg/dL. ESC/EAS 2019: at least 50% reduction and below 70 mg/dL (1.8 mmol/L) without another major risk factor. IAS 2023 accepts below 100 mg/dL (2.5 mmol/L). Use the US goal.',
              [ 'apobAcc2026', 'apobAccAuthors', 'apobEsc2019', 'apobIas' ]
            ],
            [
              'Goal with ASCVD',
              'US 2026: LDL-C below 55 mg/dL (1.4 mmol/L) and non-HDL-C below 85 mg/dL, with at least 50% reduction. ESC/EAS 2019 applies the same LDL-C goal to FH with another major risk factor, even without ASCVD.',
              [ 'apobAcc2026', 'apobEsc2019' ]
            ],
            [
              'Above goal on a maximally tolerated statin',
              'Add ezetimibe, then a PCSK9 monoclonal antibody or bempedoic acid. Inclisiran is a reasonable alternative to a PCSK9 antibody when LDL-C stays at 100 mg/dL or higher (US 2026).',
              [ 'apobAcc2026', 'apobIas', 'apobEsc2025' ]
            ],
            [
              'At least yearly',
              'Review lipids, adherence, side effects, symptoms, and family history; reinforce no smoking, diet, activity, and blood pressure and glucose control.',
              [ 'apobActionability', 'apobIas' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'No referral is automatic.',
          actions: [
            [
              'Variant and lipid profile disagree',
              'Clinical genetics or a lipid specialist: review the classification; consider another FH gene, an FH mimic, or laboratory error.',
              [ 'apobBourbon', 'apobIas' ]
            ],
            [
              'Above goal on tolerated combination therapy, or side effects prevent treatment',
              'Refer to a lipid specialist.',
              [ 'fhReferral', 'apobNla2026' ]
            ],
            [
              'Established or suspected coronary disease, premature family coronary disease, or two or more other risk factors',
              'Refer as very high risk; share the LDL-C goal with cardiology.',
              [ 'apobActionability' ]
            ],
            [
              'Untreated LDL-C above 400 mg/dL (10 mmol/L), or both parents affected',
              'Suspect biallelic FH (two APOB variants, or APOB with LDLR or PCSK9) and refer to a specialist FH centre.',
              [ 'apobIas', 'apobHofh' ]
            ]
          ]
        },
        {
          title: 'Test family; plan pregnancy',
          decision: 'Penetrance is incomplete, so carrier relatives need their own LDL-C.',
          actions: [
            [
              'Parents, siblings, and adult children',
              'Familial variant testing with genetic counseling and a lipid profile, then second- and third-degree relatives. Treat by each relative’s phenotype.',
              [ 'apobIas', 'fh', 'apobBourbon' ]
            ],
            [
              'Children of a carrier',
              '50% chance of inheriting. Test early; otherwise LDL-C from age 2 years (US 2026) or 5 years (IAS). Affected children see a pediatric lipid specialist; IAS offers a statin from age 8–10 years when LDL-C stays above 190 mg/dL (4.9 mmol/L).',
              [ 'apobIas', 'apobAcc2026', 'fh' ]
            ],
            [
              'Partner also carries an FH variant',
              '1 in 4 chance per child of two variants and more severe FH; offer preconception counseling.',
              [ 'fh', 'apobIas' ]
            ],
            [
              'Planning pregnancy',
              'Discuss contraception and pregnancy before starting a statin. Stop statins and other systemically absorbed lipid-lowering drugs, ideally 3 months before conception, through pregnancy and breastfeeding; colesevelam can be used. If pregnancy occurs on a statin, stop it; fetal harm is unlikely.',
              [ 'apobIas', 'fh', 'apobEsc2019', 'apobAccScan' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm variant type; treat FH here; refer when variant and lipids disagree.',
      summary: 'A truncating variant means hypobetalipoproteinemia: no statin.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'The same gene raises or lowers LDL-C depending on the variant.',
          actions: [
            [
              'Missense variant in the LDL receptor-binding region, such as p.Arg3527Gln',
              'FH-type. Check that the report names familial hypercholesterolemia (autosomal dominant hypercholesterolemia type B).',
              [ 'apobClinvar', 'apobFdbReview', 'fh' ]
            ],
            [
              'Nonsense, frameshift, splice-site, or other truncating variant',
              'Not FH: familial hypobetalipoproteinemia. Do not start a statin or any LDL-lowering drug for this result; follow the hypobetalipoproteinemia guidance.',
              [ 'apobFhbl', 'apobEsc2019', 'apobClingenSpec' ]
            ],
            [
              'Condition not clearly named',
              'Ask the laboratory; many APOB variants are listed in ClinVar under both high- and low-cholesterol conditions.',
              [ 'apobBourbon', 'apobClinvar' ]
            ]
          ]
        },
        {
          title: 'Match lipids to the variant',
          decision: 'A mismatch means review, not treating the genotype.',
          actions: [
            [
              'Before treatment',
              'Untreated lipid profile with apoB, ideally fasting and twice, after excluding secondary causes; if already treated, find the pre-treatment LDL-C.',
              [ 'apobIas', 'apobFhbl' ]
            ],
            [
              'LDL-C raised',
              'Fits FH. Adults with clinical FH typically exceed 190 mg/dL (4.9 mmol/L), but APOB-related FH is often milder; a moderately raised LDL-C still fits.',
              [ 'fh', 'apobFdbReview', 'apobIas' ]
            ],
            [
              'LDL-C normal with an FH-type variant',
              'Possible incomplete penetrance. Repeat the profile, confirm the classification, keep lipid follow-up, and decide treatment with a lipid specialist.',
              [ 'apobBourbon', 'apobKhera', 'apobActionability' ]
            ],
            [
              'LDL-C or apoB below the 5th percentile for age and sex',
              'Hypobetalipoproteinemia, whatever the report says. No LDL-lowering treatment; refer to clinical genetics.',
              [ 'apobFhbl', 'apobBourbon' ]
            ],
            [
              'LDL-C high with a truncating variant',
              'APOB does not explain it. Treat the measured LDL-C under standard guidance; look for another cause, including another FH gene, with a lipid specialist or clinical genetics.',
              [ 'apobBourbon', 'apobEsc2019' ]
            ],
            [
              'Once in adulthood',
              'Measure lipoprotein(a): 50 mg/dL (125 nmol/L) or higher is risk-enhancing (ACC/AHA 2026); 180 mg/dL (430 nmol/L) or higher confers FH-like lifetime risk (ESC/EAS 2019). Do not use general-population risk calculators in FH.',
              [ 'apobAcc2026', 'apobAccCentral', 'apobEsc2019', 'apobIas' ]
            ]
          ]
        },
        {
          title: 'Treat confirmed FH',
          decision: 'Statins usually work well; the LDL receptor is normal.',
          actions: [
            [
              'Adults, at diagnosis',
              'Maximally tolerated high-intensity statin, such as atorvastatin or rosuvastatin, for at least 50% LDL-C reduction. Check ALT/AST, CK, glucose, and creatinine first.',
              [ 'apobActionability', 'apobIas', 'apobMyant' ]
            ],
            [
              'Goal without ASCVD',
              'US 2026: LDL-C below 70 mg/dL and non-HDL-C below 100 mg/dL. ESC/EAS 2019: at least 50% reduction and below 70 mg/dL (1.8 mmol/L) without another major risk factor. IAS 2023 accepts below 100 mg/dL (2.5 mmol/L). Use the US goal.',
              [ 'apobAcc2026', 'apobAccAuthors', 'apobEsc2019', 'apobIas' ]
            ],
            [
              'Goal with ASCVD',
              'US 2026: LDL-C below 55 mg/dL (1.4 mmol/L) and non-HDL-C below 85 mg/dL, with at least 50% reduction. ESC/EAS 2019 applies the same LDL-C goal to FH with another major risk factor, even without ASCVD.',
              [ 'apobAcc2026', 'apobEsc2019' ]
            ],
            [
              'Above goal on a maximally tolerated statin',
              'Add ezetimibe, then a PCSK9 monoclonal antibody or bempedoic acid. Inclisiran is a reasonable alternative to a PCSK9 antibody when LDL-C stays at 100 mg/dL or higher (US 2026).',
              [ 'apobAcc2026', 'apobIas', 'apobEsc2025' ]
            ],
            [
              'At least yearly',
              'Review lipids, adherence, side effects, symptoms, and family history; reinforce no smoking, diet, activity, and blood pressure and glucose control.',
              [ 'apobActionability', 'apobIas' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'No referral is automatic.',
          actions: [
            [
              'Variant and lipid profile disagree',
              'Clinical genetics or a lipid specialist: review the classification; consider another FH gene, an FH mimic, or laboratory error.',
              [ 'apobBourbon', 'apobIas' ]
            ],
            [
              'Above goal on tolerated combination therapy, or side effects prevent treatment',
              'Refer to a lipid specialist.',
              [ 'fhReferral', 'apobNla2026' ]
            ],
            [
              'Established or suspected coronary disease, premature family coronary disease, or two or more other risk factors',
              'Refer as very high risk; share the LDL-C goal with cardiology.',
              [ 'apobActionability' ]
            ],
            [
              'Untreated LDL-C above 400 mg/dL (10 mmol/L), or both parents affected',
              'Suspect biallelic FH (two APOB variants, or APOB with LDLR or PCSK9) and refer to a specialist FH centre.',
              [ 'apobIas', 'apobHofh' ]
            ]
          ]
        },
        {
          title: 'Test family; plan pregnancy',
          decision: 'Penetrance is incomplete, so carrier relatives need their own LDL-C.',
          actions: [
            [
              'Parents, siblings, and adult children',
              'Familial variant testing with genetic counseling and a lipid profile, then second- and third-degree relatives. Treat by each relative’s phenotype.',
              [ 'apobIas', 'fh', 'apobBourbon' ]
            ],
            [
              'Children of a carrier',
              '50% chance of inheriting. Test early; otherwise LDL-C from age 2 years (US 2026) or 5 years (IAS). Affected children see a pediatric lipid specialist; IAS offers a statin from age 8–10 years when LDL-C stays above 190 mg/dL (4.9 mmol/L).',
              [ 'apobIas', 'apobAcc2026', 'fh' ]
            ],
            [
              'Partner also carries an FH variant',
              '1 in 4 chance per child of two variants and more severe FH; offer preconception counseling.',
              [ 'fh', 'apobIas' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No routine imaging schedule for heterozygous FH; coronary calcium scoring, CT coronary angiography, or carotid ultrasound may be considered to refine risk (IAS). Scheduled cardiac imaging is for homozygous FH.',
    sources: [ 'apobIas' ]
  },
  otherGuidance: {
    title: 'If the variant is truncating: hypobetalipoproteinemia',
    items: [
      {
        name: 'Lipid-lowering treatment',
        text: 'None. LDL-C and apoB are expected below the 5th percentile; treatment and dietary restriction are usually unnecessary. Never start LDL-lowering drugs for this finding.',
        sources: [ 'apobFhbl', 'apobEsc2019' ]
      },
      {
        name: 'Liver',
        text: 'Lipid profile and liver tests every 1–2 years. With raised transaminases, liver ultrasound every 3 years from age 10 years. About 5–10% develop steatohepatitis needing care, rarely cirrhosis; refer persistently abnormal liver tests to hepatology.',
        sources: [ 'apobFhbl' ]
      },
      {
        name: 'Family',
        text: 'Offer relatives variant testing or a lipid profile with apoB. If both parents carry a truncating variant, each child has a 25% chance of biallelic disease, which needs early specialist care.',
        sources: [ 'apobFhbl' ]
      }
    ]
  },
  closingNote: 'With established ASCVD, coordinate the LDL-C goal and therapy with the treating cardiologist.',
  details: [
    {
      title: 'Which APOB variants cause FH',
      text: 'Most FH-type variants lie in exon 26, in the receptor-binding region. Older diagnostic screening covered only parts of exons 26 and 29; variants outside that hotspot are now recognized. Proposed ClinGen criteria (2025, pending approval) drop the null-variant criterion (PVS1) and do not count non-segregation against a variant.',
      sources: [ 'apobFdbReview', 'apobKhera', 'apobBourbon', 'apobClingenSpec', 'apobEsc2019' ]
    },
    {
      title: 'Severity',
      text: 'p.Arg3527Gln carriers had plasma cholesterol about 100 mg/dL (2.6 mmol/L) above noncarriers when drawn from the general population and 172 mg/dL (4.5 mmol/L) above when drawn from clinical FH patients. Lipid clinics find it in 2–5% of patients diagnosed with FH.',
      sources: [ 'apobTybjaerg', 'apobBourbon', 'apobMyant', 'apobFdbReview' ]
    },
    {
      title: 'Hypobetalipoproteinemia',
      text: 'Heterozygotes are usually symptom-free, with mild liver dysfunction and fatty liver. Biallelic disease presents from infancy to adulthood with fat malabsorption, fat-soluble vitamin deficiency, failure to thrive, liver disease, and, untreated, retinal and neurologic damage.',
      sources: [ 'apobFhbl' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different APOB variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance. An APOB variant with an LDLR or PCSK9 variant needs no phasing. Untreated LDL-C above 400 mg/dL (10 mmol/L), or LDL-C and apoB far below the 5th percentile, support the biallelic call. Two FH-type variants, or an FH-type APOB variant with an LDLR or PCSK9 variant, meet the genetic definition of homozygous FH; severity is not predictable from genotype. Refer to a specialist FH centre; screen for untreated LDL-C above 400 mg/dL (10 mmol/L). Two truncating variants cause biallelic hypobetalipoproteinemia: refer to a lipid or metabolic specialist for a low-fat diet and high-dose vitamins A, D, E, and K; never use LDL-lowering drugs. One of each type: no established guidance; refer to clinical genetics and a lipid specialist.',
    sources: [ 'apobHofh', 'apobIas', 'apobFhbl' ]
  },
  notes: [
    'Read the variant before the gene. Only receptor-binding APOB variants cause FH; truncating variants cause hypobetalipoproteinemia. ClinVar and some reports list APOB variants under both conditions, so confirm the condition the laboratory classified the variant for, and confirm that the lipid profile agrees, before acting.',
    'LDL-C goals and add-on therapy follow the 2026 ACC/AHA/multisociety dyslipidemia guideline (March 2026), which replaced the 2018 AHA/ACC cholesterol guideline. Its full text was behind a publisher bot check; recommendations were taken from the ACC journal scan, the UIC Drug Information Group summary, Guideline Central, and an interview with writing-committee members. ESC/EAS 2019 goals are unchanged by the 2025 focused update; IAS 2023 accepts a higher goal without ASCVD. ESC/EAS and IAS work in mmol/L; values are given in both units where they do.',
    'Read secondhand or in part: the IAS 2023 guidance through its official slide summary; GeneReviews FH (revised January 2025) and APOB-related hypobetalipoproteinemia (2021) as abstracts through Europe PMC, because NCBI Bookshelf showed a bot check; the 2026 NLA FH consensus, Tybjærg-Hansen 1998, and both FDB reviews as abstracts; and the proposed ClinGen APOB criteria as a 2025 conference abstract. NICE CG71 is retained from the existing reference without re-reading.',
    'APOB-specific risk data are sparse: one small Danish odds ratio and pooled estimates dominated by LDLR. This page assumes a pathogenic or likely pathogenic FH-type variant; a variant of uncertain significance does not establish FH. Figures are cumulative, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'apobClinvar', 'apobBourbon',
    'apobAcc2026', 'apobAccScan',
    'apobEsc2025', 'apobIas',
    'apobNla2026', 'apobFhbl',
    'fh',          'acmg'
  ],
  sources: {
    apobTybjaerg: {
      title: 'Association of mutations in the apolipoprotein B gene with hypercholesterolemia and the risk of ischemic heart disease',
      label: 'Tybjærg-Hansen et al. · NEJM 1998',
      url: 'https://www.nejm.org/doi/full/10.1056/NEJM199805283382203',
      type: 'Population and case-control study',
      note: 'Abstract read. Danish general population (9,255), ischemic heart disease patients (948), FH patients (36). p.Arg3527Gln (Arg3500Gln): IHD OR 7.0 (2.2–22), cholesterol about 100 mg/dL higher in general-population carriers. Arg3531Cys: no effect (OR 1.4, 0.2–11).'
    },
    apobFdbReview: {
      title: 'Familial defective apolipoprotein B-100: a review',
      label: 'Andersen et al. · J Clin Lipidol 2016',
      url: 'https://doi.org/10.1016/j.jacl.2016.09.009',
      type: 'Narrative review',
      note: 'Abstract read. Variants reduce apoB-100 binding to the LDL receptor; R3500Q in about 0.1% of Northern Europeans and US white populations; R3500W in East Asians; LDL-C elevation often milder than LDLR-related FH and underdiagnosed by standard criteria.'
    },
    apobMyant: {
      title: 'Familial defective apolipoprotein B-100: a review, including some comparisons with familial hypercholesterolaemia',
      label: 'Myant · Atherosclerosis 1993',
      url: 'https://doi.org/10.1016/0021-9150(93)90171-p',
      type: 'Narrative review',
      note: 'Abstract read. Some carriers indistinguishable from heterozygous FH; 2–5% of clinic FH diagnoses; most respond well to drugs that induce LDL receptor activity.'
    },
    apobFhbl: {
      title: 'APOB-related familial hypobetalipoproteinemia',
      label: 'GeneReviews · APOB hypobetalipoproteinemia',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK570370/',
      type: 'Clinical reference · 2021',
      note: 'Burnett, Hooper, Hegele. Read as the Europe PMC abstract. Typically truncating variants; LDL-C and apoB below the 5th percentile; heterozygotes usually symptom-free with fatty liver, 5–10% with steatohepatitis; lipid and liver tests every 1–2 years; biallelic disease needs diet and fat-soluble vitamins.'
    },
    apobClinvar: {
      title: 'NM_000384.3(APOB):c.10580G>A (p.Arg3527Gln)',
      label: 'ClinVar · APOB p.Arg3527Gln',
      url: 'https://www.ncbi.nlm.nih.gov/clinvar/variation/17890/',
      type: 'Variant database',
      note: 'VCV000017890: pathogenic or likely pathogenic, multiple submitters, no conflicts, last evaluated August 2026. Legacy names R3500Q and Arg3500Gln. The record’s condition list mixes FH and hypobetalipoproteinemia entries, an example of gene-level labeling.'
    },
    apobClingenSpec: {
      title: 'Development of gene-specific ACMG/AMP guidelines for the interpretation of APOB and PCSK9 variants in familial hypercholesterolemia',
      label: 'ClinGen FH VCEP · APOB criteria 2025',
      url: 'https://repositorio.insa.pt/entities/publication/4cde91f4-3aaa-48e8-94a6-351aa427841a',
      type: 'Conference abstract · EAS 2025',
      note: 'Chora et al. Proposed APOB criteria: the null-variant criterion (PVS1) not applicable to APOB-related FH; lack of segregation (BS4) not applicable because of incomplete penetrance; critical regions defined. Pending ClinGen approval at the time.'
    },
    apobBourbon: {
      title: 'The spectrum of genetic causes of familial hypercholesterolemia phenotype',
      label: 'Bourbon et al. · Curr Atheroscler Rep 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13332989/',
      type: 'Narrative review',
      note: 'APOB penetrance about 50–70% against more than 90% for LDLR; p.Arg3527Gln carriers can have modest or near-normal LDL-C; many ClinVar APOB entries are annotated to both high and low cholesterol; FH phenocopies and expanded panels.'
    },
    apobKhera: {
      title: 'Diagnostic yield and clinical utility of sequencing familial hypercholesterolemia genes in patients with severe hypercholesterolemia',
      label: 'Khera et al. · JACC 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5405769/',
      type: 'Case-control and cohort sequencing study',
      note: 'Pooled LDLR, APOB, and PCSK9 carriers (22 of 164 with APOB variants, defined by ClinVar). CAD ORs 3.8 (2.6–5.4) for any carrier and 22.3 (10.7–53.2) for carriers with LDL-C ≥190 mg/dL; exon 26 harbors most FH-linked APOB variants.'
    },
    apobActionability: {
      title: 'Heterozygous familial hypercholesterolemia: adult actionability summary (AC057)',
      label: 'ClinGen · FH actionability',
      url: 'https://actionability.clinicalgenome.org/redmine/projects/actionability_release/genboree_ac/ui/stg2SummaryRpt?doc=AC057',
      type: 'Evidence summary',
      note: 'Covers LDLR, APOB, and PCSK9; notes incomplete penetrance for APOB heterozygotes. Untreated risk from pre-statin clinically selected families, statin aims, very-high-risk referral, and annual review.'
    },
    apobAcc2026: {
      title: 'What are key updates from the 2026 ACC/AHA multisociety guideline on dyslipidemia management?',
      label: 'UIC Drug Information · 2026 ACC/AHA summary',
      url: 'https://dig.pharmacy.uic.edu/faqs/2026-2/may-2026-faqs/what-are-key-updates-from-the-2026-acc-aha-aacvpr-abc-acpm-ada-ags-apha-aspc-nla-pcna-guideline-on-dyslipidemia-management/',
      type: 'Secondary summary of US guideline',
      note: 'Summarizes the 2026 ACC/AHA/multisociety dyslipidemia guideline (Blumenthal et al., March 2026). FH goals below 70 mg/dL, below 55 mg/dL with ASCVD; nonstatin sequence; inclisiran; Lp(a); pediatric screening from age 2 years with FH in the family. Primary guideline text not accessible.'
    },
    apobAccScan: {
      title: 'ACC, AHA release new clinical guideline for managing dyslipidemia',
      label: 'ACC · 2026 guideline release',
      url: 'https://www.acc.org/latest-in-cardiology/journal-scans/2026/03/13/15/20/acc-aha-release-new-clinical-guideline-for-managing-dyslipidemia',
      type: 'Publisher summary',
      note: 'Defer most lipid-lowering therapy during conception, pregnancy, and lactation; Lp(a) once in adulthood; early pharmacotherapy for youth with FH.'
    },
    apobAccCentral: {
      title: '2026 ACC/AHA dyslipidemia guideline spotlight',
      label: 'Guideline Central · 2026 summary',
      url: 'https://www.guidelinecentral.com/insights/mar-2026-accaha-dyslipidemia-guideline-spotlight/',
      type: 'Secondary summary of US guideline',
      note: 'Lp(a) 125 nmol/L (50 mg/dL) or higher is risk-enhancing.'
    },
    apobAccAuthors: {
      title: 'Understanding the 2026 dyslipidemia guidelines: new recommendations on FH and high triglycerides',
      label: 'HCPLive · Guideline authors interview',
      url: 'https://www.hcplive.com/view/understanding-the-2026-dyslipidemia-guidelines-new-recommendations-on-fh-and-high-trigs',
      type: 'Interview with writing-committee members',
      note: 'Heterozygous FH goal below 70 mg/dL, below 55 mg/dL with ASCVD.'
    },
    apobEsc2019: {
      title: '2019 ESC/EAS guidelines for the management of dyslipidaemias',
      label: 'ESC/EAS · Dyslipidaemias 2019',
      url: 'https://academic.oup.com/eurheartj/article/41/1/111/5556353',
      type: 'European professional guideline',
      note: 'APOB truncation causes hypobetalipoproteinaemia, distinct from FH. FH risk categories and goals (<1.8 mmol/L, <70 mg/dL; <1.4 mmol/L, <55 mg/dL), Lp(a) ≥180 mg/dL (≥430 nmol/L), and no lipid-lowering drugs when pregnancy is planned, in pregnancy, or breastfeeding. The HeFH recommendation table is an image and was not read.'
    },
    apobEsc2025: {
      title: 'What is new in the 2025 focused update of the 2019 ESC/EAS guidelines for the management of dyslipidaemias',
      label: 'ESC · 2025 focused update summary',
      url: 'https://www.escardio.org/Councils/Council-for-Cardiology-Practice-(CCP)/Cardiopractice/what-is-new-in-the-2025-focused-update-of-the-2019-esc-eas-guidelines-for-the-m',
      type: 'Professional society summary',
      note: 'Goals unchanged from 2019; ezetimibe, PCSK9 antibody, or bempedoic acid when goals are not met on a statin. The focused update text itself was not read.'
    },
    apobIas: {
      title: 'International Atherosclerosis Society guidance for implementing best practice in the care of familial hypercholesterolaemia',
      label: 'IAS · FH guidance 2023',
      url: 'https://athero.org/wp-content/uploads/2023/12/IAS-FH-Slide-Summary-Dec-2023.pdf',
      type: 'International consensus guidance',
      note: 'Watts et al., Nat Rev Cardiol 2023, read through the official IAS slide summary. Testing should cover the APOB exons encoding the LDL receptor-binding region; classification by ClinGen FH panel standards; diagnosis, cascade testing, goals, children, pregnancy, and homozygous FH.'
    },
    apobNla2026: {
      title: 'Update on familial hypercholesterolemia: an expert clinical consensus from the National Lipid Association',
      label: 'NLA · FH consensus 2026',
      url: 'https://www.lipid.org/nla/update-familial-hypercholesterolemia-expert-clinical-consensus-national-lipid-association',
      type: 'US expert consensus',
      note: 'Abstract only: stepwise therapy, cascade and universal pediatric screening, and lipoprotein apheresis for heterozygous and homozygous FH.'
    },
    apobHofh: {
      title: '2023 update on European Atherosclerosis Society consensus statement on homozygous familial hypercholesterolaemia',
      label: 'EAS · HoFH consensus 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10314327/',
      type: 'European consensus statement',
      note: 'Genetic definition includes biallelic APOB and digenic variants; untreated LDL-C >10 mmol/L (about 400 mg/dL); phenotype cannot be predicted from genotype alone; specialist centre care.'
    }
  }
};
