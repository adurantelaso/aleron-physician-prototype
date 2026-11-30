// CHEK2 record in the reference format. NCBI Bookshelf (GeneReviews CHEK2, NBK615090, revised March 25, 2026) showed a
// bot check on October 22, 2026 and was not read; NCCN content is taken secondhand from FORCE (NCCN v1.2027).
export default {
  symbol: 'CHEK2',
  meta: {
    full: 'Checkpoint kinase 2',
    sub: 'Hereditary breast cancer',
    tags: 'CHEK2 breast prostate kidney renal thyroid colorectal male breast c.1100delC I157T moderate penetrance cancer predisposition'
  },
  genotype: 'Heterozygous',
  summary: 'A truncating CHEK2 variant, most often c.1100delC, roughly doubles to triples breast cancer odds in women and is associated with prostate cancer in men. Common missense variants such as p.Ile157Thr carry much smaller risk.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: 'About 25% lifetime (15–40%)', odds: '2.47' },
        men: { risk: 'Not established', odds: '3.7', preliminary: true }
      },
      { id: 'prostate', name: 'Prostate cancer', women: null, men: { risk: 'Not established', odds: '3.29' } },
      {
        id: 'kidney',
        name: 'Kidney cancer',
        women: { risk: 'Not established', odds: '2.57', preliminary: true },
        men: { risk: 'Not established', odds: '2.57', preliminary: true }
      },
      {
        id: 'thyroid',
        name: 'Thyroid cancer',
        women: { risk: 'Not established', odds: '1.63', preliminary: true },
        men: { risk: 'Not established', odds: '1.63', preliminary: true }
      }
    ],
    note: 'Truncating variants. Missense variants such as p.Ile157Thr carry lower risk. Women’s breast risk is the ACMG average lifetime risk; one population-based family registry gives 33% by age 80 years (Evidence). ORs compare odds with a reference group; they are not lifetime probabilities and come from different studies than the absolute risks. Kidney and thyroid ORs compare cancer history among people having clinical panel testing at one laboratory (70% of the comparison group had cancer): not population risk estimates and not directly comparable with the breast ORs. Kidney and thyroid rows pool both sexes. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Lifetime breast risk is a continuum: about 25% on average, 15–40% with family history and other modifiers. The prostate OR is specific to c.1100delC.'
    ],
    sections: [
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: 'Average lifetime about 25%, 15–40% with family history and other modifiers (ACMG); lifetime 23–27% (NCCN). One population-based family registry: 33% by age 80 years (95% CI 21–48%), all pathogenic variants (26 families, 1,071 relatives; HR 4.9, 95% CI 2.5–9.5). Population: 11% by age 80 years. OR 2.47 (95% CI 2.02–3.05), US population-based, adjusted, excluding p.Ile157Thr and p.Ser428Phe. BCAC: truncating OR 2.54 (95% CI 2.21–2.91); c.1100delC 2.66 (95% CI 2.27–3.11); ER-positive 2.67, ER-negative 1.64. c.1100delC by age 80 years: 20% ER-positive and 3% ER-negative, against 9% and 2% in the UK population. Missense: p.Ile157Thr OR 1.30 (95% CI 1.06–1.59); p.Ser428Phe 1.26 (95% CI 0.76–2.12, not significant); rare missense aggregate 1.42 (95% CI 1.28–1.58). OR falls with age, from 4.54 under 40 years to 2.22 over 60 years.'
          },
          {
            label: 'Men',
            text: 'Possibly increased, against 0.1% in the population. OR 3.7 (95% CI 1.9–7.0; 10 carriers) for variants other than p.Ile157Thr and p.Ser428Phe, in 421 white men with breast cancer having panel testing versus ExAC reference controls. Meta-analysis OR 3.13 (95% CI 1.94–5.07); ACMG judges the evidence insufficient.'
          }
        ],
        sources: [
          'chek2Abcfr',
          'chek2Carriers',
          'chek2Bcac',
          'chek2Schmidt',
          'chek2ForceRisk',
          'chek2Eviq',
          'chek2Acmg',
          'chek2MaleBreast'
        ]
      },
      {
        title: 'Prostate cancer',
        rows: [
          {
            label: 'Men',
            text: 'Possibly increased, against 13% in the population. c.1100delC OR 3.29 (95% CI 1.85–5.85; meta-analysis of eight retrospective studies). p.Ile157Thr OR 1.80 (95% CI 1.51–2.14). Relative risk 4.7 for metastatic versus localized disease.'
          }
        ],
        sources: [ 'chek2Acmg', 'chek2Prostate', 'chek2ForceRisk' ]
      },
      {
        title: 'Kidney cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 2.57 (95% CI 1.75–3.68); c.1100delC 3.11 (95% CI 1.96–4.74). One-laboratory US testing cohort, 2012–2019: 2,168 carriers (excluding p.Ile157Thr, p.Ser428Phe, p.Thr476Met) versus 33,034 tested people without a pathogenic variant, 69.8% of whom had a cancer history. Compares cancer history within a clinical testing population; not population-based, not a population risk estimate, and sex not reported separately. Other estimates: OR 3.0 (95% CI 1.3–5.8); Danish HR 9.8. ACMG: evidence insufficient for recommendations.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 2.57 (95% CI 1.75–3.68); c.1100delC 3.11 (95% CI 1.96–4.74). One-laboratory US testing cohort, 2012–2019: 2,168 carriers (excluding p.Ile157Thr, p.Ser428Phe, p.Thr476Met) versus 33,034 tested people without a pathogenic variant, 69.8% of whom had a cancer history. Compares cancer history within a clinical testing population; not population-based, not a population risk estimate, and sex not reported separately. Other estimates: OR 3.0 (95% CI 1.3–5.8); Danish HR 9.8. ACMG: evidence insufficient for recommendations.'
          }
        ],
        sources: [ 'chek2Ambry', 'chek2Acmg' ]
      },
      {
        title: 'Thyroid cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 1.63 (95% CI 1.26–2.08); c.1100delC 1.68 (95% CI 1.21–2.30); same clinical testing cohort, not population-based. Danish cohort: HR 1.26 (95% CI 0.18–9.09), not significant. ACMG: evidence insufficient for recommendations.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 1.63 (95% CI 1.26–2.08); c.1100delC 1.68 (95% CI 1.21–2.30); same clinical testing cohort, not population-based. Danish cohort: HR 1.26 (95% CI 0.18–9.09), not significant. ACMG: evidence insufficient for recommendations.'
          }
        ],
        sources: [ 'chek2Ambry', 'chek2Acmg' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant, coordinate breast screening here, refer for personalized risk.',
      summary: 'The personalized risk estimate decides MRI and prevention.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Truncating and missense variants differ in risk and plan.',
          actions: [
            [
              'c.1100delC or another truncating variant',
              'The risks and plan on this page apply. c.1100delC accounts for about 80% of truncating CHEK2 variants.',
              [ 'chek2Bcac', 'chek2Acmg' ]
            ],
            [
              'p.Ile157Thr (c.470T>C), p.Ser428Phe (c.1283C>T), or p.Thr476Met',
              'Low-penetrance missense variant: p.Ile157Thr raises breast cancer odds only slightly (OR 1.30, 95% CI 1.06–1.59); p.Ser428Phe showed no significant increase (OR 1.26, 95% CI 0.76–2.12), and p.Thr476Met is grouped with them as lower risk. Lifetime risk may be below 20% (NCCN). ACMG judges these variants unlikely to be actionable alone, and eviQ does not treat them alone as significantly increasing breast risk. Screen by family history and refer to cancer genetics before using the schedule below.',
              [ 'chek2Carriers', 'chek2ForceRisk', 'chek2Acmg', 'chek2Eviq' ]
            ],
            [
              'p.Arg117Gly or another missense variant',
              'Refer to cancer genetics for interpretation. p.Arg117Gly may carry truncating-level breast risk, and laboratories classify missense variants differently.',
              [ 'chek2Acmg', 'chek2Eviq' ]
            ]
          ]
        },
        {
          title: 'Schedule breast screening',
          decision: 'Truncating variants; start earlier when a relative was diagnosed young.',
          actions: [
            [
              'Age 25 years onward',
              'Breast awareness and clinical breast examination every 6–12 months.',
              [ 'chek2Force' ]
            ],
            [
              'Age 30–35 years onward',
              'Discuss annual breast MRI; offer it by personalized risk. eviQ adds MRI when 10-year risk exceeds 5%.',
              [ 'chek2Force', 'chek2Eviq', 'chek2Acmg' ]
            ],
            [ 'Age 40 years onward', 'Annual mammography.', [ 'chek2Force', 'chek2Acmg' ] ],
            [ 'Age 75 years', 'Discuss whether to continue, change, or stop screening.', [ 'chek2Force' ] ]
          ]
        },
        {
          title: 'Refer for risk and prevention review',
          decision: 'CHEK2 alone does not justify preventive surgery.',
          actions: [
            [
              'Cancer genetics or high-risk breast clinic',
              'Obtain a personalized breast risk estimate with family history. Discuss risk-reducing medication: tamoxifen before menopause; raloxifene, an aromatase inhibitor, or tamoxifen after.',
              [ 'chek2Acmg', 'chek2Eviq' ]
            ],
            [
              'Risk-reducing mastectomy',
              'Not routine for CHEK2 alone. Refer for surgical discussion only if personalized lifetime risk is high (30% or more under eviQ) or other factors raise it.',
              [ 'chek2Acmg', 'chek2Eviq', 'brcaRisk' ]
            ],
            [
              'Ovaries',
              'No risk-reducing salpingo-oophorectomy or ovarian screening for CHEK2; ACMG finds no evidence of increased ovarian risk.',
              [ 'chek2Acmg' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Breast symptom or abnormal imaging',
              'Arrange diagnostic breast assessment.',
              [ 'breastDiagnosis' ]
            ],
            [
              'Colorectal cancer in the family',
              'Screen by the family history, possibly more often than the population schedule (ACMG). Otherwise population screening: current NCCN no longer lists CHEK2 colorectal risk; ACMG 2023 reflected the earlier NCCN advice to consider colonoscopy every 5 years from age 40 years.',
              [ 'chek2Acmg', 'chek2ForceRisk', 'chek2Force' ]
            ],
            [
              'Cancer genetics',
              'Arrange a personalized risk estimate (CanRisk may overestimate missense risk), counseling, and predictive testing of adult relatives; each child has a 50% chance of inheriting it. Predictive testing in childhood and preimplantation testing are generally not recommended; prenatal testing is controversial and belongs in genetic counseling; a relative who tests negative still needs a family-history risk estimate.',
              [ 'chek2Acmg', 'chek2Eviq' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant, discuss prostate screening here, refer abnormal findings.',
      summary: 'Agree a PSA plan and track results.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Truncating and missense variants differ in risk and plan.',
          actions: [
            [
              'c.1100delC or another truncating variant',
              'The risks and plan on this page apply. c.1100delC accounts for about 80% of truncating CHEK2 variants.',
              [ 'chek2Bcac', 'chek2Acmg' ]
            ],
            [
              'p.Ile157Thr (c.470T>C), p.Ser428Phe (c.1283C>T), or p.Thr476Met',
              'Low-penetrance missense variant: lower risk than the truncating variants this page describes. The male breast cancer OR on this page excludes p.Ile157Thr and p.Ser428Phe, and p.Thr476Met is grouped with them as lower risk. ACMG judges these variants unlikely to be actionable alone. Decide on PSA screening by family history and refer to cancer genetics before using the plan below.',
              [ 'chek2MaleBreast', 'chek2ForceRisk', 'chek2Acmg' ]
            ],
            [
              'p.Arg117Gly or another missense variant',
              'Refer to cancer genetics for interpretation. p.Arg117Gly may carry truncating-level breast risk, and laboratories classify missense variants differently.',
              [ 'chek2Acmg', 'chek2Eviq' ]
            ]
          ]
        },
        {
          title: 'Agree the prostate screening plan',
          decision: 'Share the decision: benefits, false positives, and downstream tests.',
          actions: [
            [
              'Age 40 years onward',
              'Discuss screening; if chosen, annual PSA, plus digital rectal examination as many experts suggest. ACMG favors it with two or more affected relatives or young-onset or metastatic prostate cancer in the family.',
              [ 'chek2Force', 'chek2Acmg' ]
            ],
            [ 'Age 75 years', 'Discuss whether to continue, change, or stop screening.', [ 'chek2Force' ] ],
            [
              'Missense variant',
              'Prostate risk is unclear; decide on PSA screening by family history.',
              [ 'chek2Acmg' ]
            ]
          ]
        },
        {
          title: 'Act on breast and other findings',
          decision: 'No male breast screening schedule; act on symptoms.',
          actions: [
            [
              'Breast or chest change',
              'Breast awareness; image a lump or nipple change promptly.',
              [ 'chek2Force', 'chek2Acmg', 'breastDiagnosis' ]
            ],
            [
              'Colorectal cancer in the family',
              'Screen by the family history, possibly more often than the population schedule (ACMG). Otherwise population screening: current NCCN no longer lists CHEK2 colorectal risk; ACMG 2023 reflected the earlier NCCN advice to consider colonoscopy every 5 years from age 40 years.',
              [ 'chek2Acmg', 'chek2ForceRisk', 'chek2Force' ]
            ],
            [
              'Cancer genetics',
              'Arrange a personalized risk estimate (CanRisk may overestimate missense risk), counseling, and predictive testing of adult relatives; each child has a 50% chance of inheriting it. Predictive testing in childhood and preimplantation testing are generally not recommended; prenatal testing is controversial and belongs in genetic counseling; a relative who tests negative still needs a family-history risk estimate.',
              [ 'chek2Acmg', 'chek2Eviq' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Kidney, thyroid, pancreatic, stomach, and male breast cancer have no CHEK2-specific screening; use population guidance, symptoms, and family history.',
    sources: [ 'chek2Acmg', 'chek2Force', 'chek2Eviq' ]
  },
  closingNote: 'After breast cancer, coordinate with oncology; contralateral risk is raised and annual mammography with MRI is supported.',
  details: [
    {
      title: 'Severity',
      text: 'Most CHEK2 breast cancers are ER-positive; ER-negative risk is only slightly raised. Second breast cancer risk is 6–8% within 10 years without bilateral mastectomy (NCCN); about 13% within 10 years when the first cancer is premenopausal and about 4% when postmenopausal (ACMG); contralateral HR 2.8, or 3.5 for ER-positive disease.',
      sources: [ 'chek2Carriers', 'chek2Bcac', 'chek2ForceRisk', 'chek2Acmg' ]
    },
    {
      title: 'Association evidence',
      text: 'Breast and prostate associations are the most consistent. Colorectal evidence conflicts: revised c.1100delC OR 1.8 (95% CI 1.2–2.7) against OR 0.62 (95% CI 0.51–0.76) in the US testing cohort. Pancreatic: no significant association (OR 1.31, 95% CI 0.91–1.83). Stomach: OR 2.1 for truncating variants, unconfirmed. No ovarian association has been shown.',
      sources: [ 'chek2Acmg', 'chek2Ambry', 'chek2ForceRisk', 'chek2Pancreas' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Standard treatment; no CHEK2-specific targeted therapy. Limited, non-significant radiotherapy data do not justify avoiding radiotherapy for CHEK2 alone. Contralateral mastectomy is not routine; decide with the patient on personalized risk.',
      sources: [ 'chek2Acmg' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Biallelic CHEK2 variants carry higher breast risk: invasive breast cancer OR 8.69 (95% CI 3.69–20.47; 31 individuals) against 2.02 for one copy, approaching high-risk genes. No separate childhood syndrome or specific guideline; eviQ excludes biallelic carriers. Refer to cancer genetics for an individualized high-risk breast plan; the heterozygous plan does not apply.',
    sources: [ 'chek2Acmg', 'chek2Eviq' ]
  },
  notes: [
    'US screening follows NCCN Genetic/Familial High-Risk Assessment: Breast, Ovarian, Pancreatic, and Prostate v1.2027 as summarized secondhand by FORCE (updated September 22, 2026); the primary NCCN document was not accessed. GeneReviews CHEK2 (revised March 25, 2026) showed an NCBI bot check on October 22, 2026 and was not read. The ACMG CHEK2 practice resource (2023) was read in full text.',
    'International guidance differs. eviQ 3701 v6 sets screening by personalized risk tier rather than by gene: no routine screening under age 40 years at moderate risk, annual mammography at 40–50 years, then mammography every second year; MRI only with a 10-year risk above 5% or high lifetime risk. eviQ considers p.Ile157Thr and p.Ser428Phe alone not to carry a significantly increased breast risk. These approaches are not combined into the US schedule.',
    'Population comparisons come from eviQ (AIHW) and FORCE, not from confirmed non-carrier controls. The women’s breast cell shows the ACMG average lifetime risk; the 33% estimate by age 80 years comes from a small population-based family study and is kept in Evidence.',
    'Guidance assumes a confirmed disease-causing variant; a variant of uncertain significance does not receive these risks or this plan. Figures are cumulative risk estimates, not remaining risk at the patient’s current age. An unestablished lifetime risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'chek2Force', 'chek2Eviq', 'chek2Acmg', 'chek2Abcfr', 'acmg' ],
  sources: {
    chek2Carriers: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8127622/',
      type: 'Population-based case-control study',
      note: 'CARRIERS: CHEK2 female breast OR 2.47 (95% CI 2.02–3.05), 349 of 32,247 cases and 138 of 32,544 controls; ER-positive 2.60, ER-negative 1.40; p.Ile157Thr OR 1.30 (1.06–1.59) and p.Ser428Phe 1.26 (0.76–2.12) excluded from the main analysis.'
    },
    chek2Bcac: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Dorling et al. · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'BCAC case-control study',
      note: 'CHEK2 truncating OR 2.54 (2.21–2.91); c.1100delC 2.66 (2.27–3.11), about 80% of truncating variants; ER-positive 2.67, ER-negative 1.64; rare missense aggregate 1.42 (1.28–1.58).'
    },
    chek2Schmidt: {
      title: 'Age- and tumor subtype-specific breast cancer risk estimates for CHEK2*1100delC carriers',
      label: 'Schmidt et al. · J Clin Oncol 2016',
      url: 'https://doi.org/10.1200/JCO.2016.66.5844',
      type: 'BCAC case-control study',
      note: 'Abstract read: c.1100delC cumulative risk by age 80 years 20% ER-positive and 3% ER-negative, against 9% and 2% in the UK population; overall OR 2.26.'
    },
    chek2Abcfr: {
      title: 'Population-based estimates of the age-specific cumulative risk of breast cancer for pathogenic variants in CHEK2: findings from the Australian Breast Cancer Family Registry',
      label: 'Nguyen-Dumont et al. · Cancers 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8003064/',
      type: 'Population-based family study',
      note: 'All pathogenic CHEK2 variants: cumulative breast risk 18% (11–30%) by age 60 years and 33% (21–48%) by age 80 years; 26 families; HR 4.9 (2.5–9.5).'
    },
    chek2Ambry: {
      title: 'Differences in cancer phenotypes among frequent CHEK2 variants and implications for clinical care: checking CHEK2',
      label: 'Bychkovsky et al. · JAMA Oncology 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9501803/',
      type: 'Clinical testing cohort',
      note: 'One US laboratory, 2012–2019; carriers excluding p.Ile157Thr, p.Ser428Phe, and p.Thr476Met versus 33,034 without a pathogenic variant: kidney OR 2.57 (1.75–3.68), thyroid 1.63 (1.26–2.08), colorectal 0.62 (0.51–0.76). Full text read: 69.8% of the comparison group had a cancer history; adjustment not stated; sex not reported separately; the authors did not use these data to estimate population risk because the cohort was not population-based.'
    },
    chek2MaleBreast: {
      title: 'Male breast cancer in a multi-gene panel testing cohort: insights and unexpected results',
      label: 'Pritzlaff et al. · Breast Cancer Res Treat 2017',
      url: 'https://doi.org/10.1007/s10549-016-4085-4',
      type: 'Clinical testing cohort',
      note: 'Full text read through Europe PMC (PMC5241330). Table 5: 421 white men with breast cancer tested for all 16 breast genes versus ExAC non-Finnish European non-TCGA controls; CHEK2 excluding p.Ile157Thr and p.Ser428Phe OR 3.7 (95% CI 1.9–7.0; 10 carriers); all CHEK2 OR 2.4 (1.4–3.9); c.1100delC OR 3.8 (1.7–7.8).'
    },
    chek2Prostate: {
      title: 'CHEK2 mutation and risk of prostate cancer: a systematic review and meta-analysis',
      label: 'Wang et al. · Int J Clin Exp Med 2015',
      url: 'https://e-century.us/files/ijcem/8/9/ijcem0012132.pdf',
      type: 'Meta-analysis',
      note: 'Eight retrospective studies: c.1100delC prostate OR 3.29 (1.85–5.85); familial aggregation OR 1.59 (0.79–3.20), not significant. Read via search summary and ACMG citation.'
    },
    chek2Pancreas: {
      title: 'Association between inherited germline mutations and pancreatic cancer',
      label: 'Hu et al. · JAMA 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6092184/',
      type: 'Case-control study',
      note: 'CHEK2 pancreatic OR 1.31 (0.91–1.83), not significant, against gnomAD reference controls.'
    },
    chek2Acmg: {
      title: 'Management of individuals with germline pathogenic/likely pathogenic variants in CHEK2: a clinical practice resource of the ACMG',
      label: 'Hanson et al. · ACMG CHEK2 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10623578/',
      type: 'Clinical practice resource',
      note: 'Full text read. Risk as a continuum: average lifetime breast risk about 25%, range 15–40%; p.Ile157Thr and p.Ser428Phe unlikely to be actionable alone; 10-year contralateral breast cancer about 13% premenopausal, about 4% postmenopausal; childhood predictive testing not routine, PGT-M generally not recommended, prenatal testing controversial; at the time NCCN suggested considering colonoscopy every 5 years from age 40 years; no evidence of increased ovarian risk; personalized risk estimates guide breast screening and surgery; no routine risk-reducing mastectomy; PSA and colorectal screening by family history; no RRSO for CHEK2; biallelic OR 8.69; no CHEK2-specific therapy.'
    },
    chek2Force: {
      title: 'CHEK2: screening and prevention',
      label: 'FORCE · CHEK2 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/chek2/risk-management',
      type: 'Advocacy summary of NCCN v1.2027 · updated September 22, 2026',
      note: 'Secondhand NCCN: clinical breast exam every 6–12 months from 25 years; discuss annual MRI from 30–35 years; annual mammogram from 40 years; limited evidence for mastectomy; prostate screening discussion from 40 years; no extra colorectal screening; no male breast guideline.'
    },
    chek2ForceRisk: {
      title: 'CHEK2: cancer risk',
      label: 'FORCE · CHEK2 cancer risk',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/chek2/cancer-risk',
      type: 'Advocacy summary of NCCN v1.2027 · updated September 22, 2026',
      note: 'Breast 23–27% lifetime against 12.5%; low-penetrance missense possibly below 20%; male breast and prostate possibly increased; NCCN no longer lists colorectal risk; second breast cancer 6–8% in 10 years.'
    },
    chek2Eviq: {
      title: 'CHEK2: risk management (female)',
      label: 'eviQ 3701 v6 · CHEK2 management',
      url: 'https://www.eviq.org.au/cancer-genetics/adult/risk-management/3701-chek2-risk-management-female',
      type: 'Australian clinical guideline · updated February 23, 2026',
      note: 'Lifetime breast risk 15–40% against 11% by age 80 years; risk-tiered screening; no mastectomy at moderate risk; p.Ile157Thr and p.Ser428Phe alone not significantly increased; biallelic carriers excluded.'
    }
  }
};
