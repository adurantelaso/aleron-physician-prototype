// BRCA2 record in the ATM format. Existing BRCA2 numbers, decisions, and shared source keys are carried over
// from genetic-reference/data.js (brcaCancerProfiles, populationCancerRisks, physicianPlans.BRCA2).
// Shared keys cited here and defined in data.js: brcaPenetrance, brcaSurveillance, brcaRisk, breastDiagnosis,
// uterineReferral, femaleBrca, maleBrca, pancreaticAga, pancreaticAsge, brcaCharacterization, cancerPrognosis, fa, acmg.
export default {
  symbol: 'BRCA2',
  meta: {
    full: 'BRCA2 DNA repair associated',
    sub: 'Hereditary breast and ovarian cancer',
    tags: 'Breast Ovarian Prostate Pancreatic Fanconi anemia HBOC'
  },
  genotype: 'Heterozygous',
  summary: 'A BRCA2 variant confers high breast cancer risk in women and raises ovarian, prostate, pancreatic, and male breast cancer risk. The uterine association is uncertain.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '69%', odds: '5.23' },
        men: { risk: '3.8%', odds: '67.9' }
      },
      {
        id: 'ovarian',
        name: 'Ovarian / fallopian tube / peritoneal cancer',
        women: { risk: '17%', odds: '11.3' },
        men: null
      },
      { id: 'prostate', name: 'Prostate cancer', women: null, men: { risk: '26.9%', odds: '4.0' } },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: '3–4%', odds: '6.20' },
        men: { risk: '3–4%', odds: '6.20' }
      },
      {
        id: 'uterine',
        name: 'Uterine cancer',
        women: { risk: 'Not available', odds: '4.0', preliminary: true },
        men: null
      }
    ],
    note: 'Breast risk in women is from a cohort recruited mainly through family clinics; a population-based estimate is in Evidence. Breast (women) and pancreatic ORs are from US studies; male breast, ovarian, prostate and uterine ORs are from BioBank Japan, cases without family history against cancer-free controls. The ovarian OR covers ovarian cancer only. Pancreatic risk is eviQ’s figure for each sex; the pancreatic OR pools both sexes. † Uncertain.'
  },
  riskDetails: {
    notes: [
      'Population comparisons are Australian incidence (AIHW 2025, 2021 incidence, not adjusted for competing mortality), not non-carrier controls.'
    ],
    sections: [
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '69% by age 80 years (95% CI 61–77%); prospective cohort, 94% recruited through family clinics, censored at risk-reducing mastectomy. In unselected carriers, the population-based CARRIERS study estimated a lifetime risk to age 85 years of about 50% for BRCA2 carriers, as for BRCA1, among non-Hispanic White women; a carrier found by panel screening without a family history may be nearer that figure. Population: 11.3% by age 80 years. OR 5.23 (95% CI 4.09–6.77), US population-based, adjusted. BioBank Japan OR 10.9 (95% CI 7.0–17.1).'
          },
          {
            label: 'Men',
            text: '3.8% by age 80 years (95% CI 1.9–7.7%), from eviQ. Population: 0.12% by age 80 years. NCI: about 1.8–7.1% by age 70 years. OR 67.9 (95% CI 19.2–239.8), BioBank Japan, 67 cases, imprecise. German testing cohort OR 77.71 (95% CI 58.71–102.33), unadjusted against ExAC.'
          }
        ],
        sources: [
          'brcaPenetrance',
          'brca2BreastOdds',
          'brca2CancerOdds',
          'maleBrca',
          'brcaCharacterization',
          'brca2MaleBreastStudy'
        ]
      },
      {
        title: 'Ovarian / fallopian tube / peritoneal cancer',
        rows: [
          {
            label: 'Women',
            text: '17% by age 80 years (95% CI 11–25%), combined, censored at salpingo-oophorectomy. Peritoneal cancer after RRSO: under 1% at 10 years (95% CI 0.6–1.4%) without STIC, about 27.5% at 10 years (95% CI 16–44%) when STIC is found; STIC needs gynecologic oncology follow-up. Population: 0.81% by age 80 years for ovarian cancer only. OR 11.3 (95% CI 5.6–23.0), ovarian only, BioBank Japan.'
          }
        ],
        sources: [ 'brcaPenetrance', 'femaleBrca', 'brca2CancerOdds' ]
      },
      {
        title: 'Prostate cancer',
        rows: [
          {
            label: 'Men',
            text: '26.9% by age 80 years (95% CI 20.5–34.7%), from eviQ. Population: 18.2% by age 80 years. NCI: about 19–61% by age 80 years across studies, against about 10.6%. OR 4.0 (95% CI 2.5–6.5), BioBank Japan.'
          }
        ],
        sources: [ 'maleBrca', 'brcaCharacterization', 'brca2CancerOdds' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: '3–4% from adulthood to age 80 years in female carriers, from eviQ; no CI. Population: 1.1% by age 80 years. OR 6.20 (95% CI 4.62–8.17; sexes pooled), 2,999 pancreatic cancer patients against gnomAD controls. BioBank Japan OR 10.7 (95% CI 5.1–22.6).'
          },
          {
            label: 'Men',
            text: '3–4% from adulthood to age 80 years in male carriers, from eviQ; no CI. Population: 1.4% by age 80 years. OR 6.20 (95% CI 4.62–8.17; sexes pooled), 2,999 pancreatic cancer patients against gnomAD controls. BioBank Japan OR 10.7 (95% CI 5.1–22.6).'
          }
        ],
        sources: [ 'femaleBrca', 'maleBrca', 'brca2PancreasOdds', 'brca2CancerOdds' ]
      },
      {
        title: 'Uterine cancer',
        rows: [
          {
            label: 'Women',
            text: '2.0% by age 75 years (95% CI 1.1–3.3%), from eviQ, against 1.7% in the population by age 75 years. Endometrial OR 4.0 (95% CI 1.6–9.9), BioBank Japan only. NCI: association with uterine serous carcinoma, for BRCA1 and BRCA2 together, not yet certain.'
          }
        ],
        sources: [ 'femaleBrca', 'brcaCharacterization', 'brca2CancerOdds' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate breast screening here; refer for risk-reducing surgery planning.',
      summary: 'Track MRI and mammography here; refer further only on triggers.',
      steps: [
        {
          title: 'Schedule breast surveillance',
          decision: 'Tailor for pregnancy or prior surgery.',
          actions: [
            [
              'Age 25 years onward',
              'Breast awareness, and clinical breast examination every 6–12 months, continuing after risk-reducing mastectomy.',
              [ 'brca2Force' ]
            ],
            [
              'Age 25 to 75 years',
              'Annual breast MRI; earlier if a relative was diagnosed young. If MRI is unavailable, start mammography at 25 years.',
              [ 'brcaSurveillance', 'brca2Force' ]
            ],
            [ 'Age 30 years onward', 'Add annual mammography.', [ 'brcaSurveillance', 'brca2Force' ] ],
            [
              'Age 75 years',
              'Individualize whether to continue, stop, or change breast screening.',
              [ 'brca2Force' ]
            ],
            [
              'After each study',
              'Track completion, results, and next due date.',
              [ 'brcaSurveillance', 'femaleBrca' ]
            ]
          ]
        },
        {
          title: 'Establish the prevention plan',
          decision: 'If a plan exists, confirm its timing instead of re-referring.',
          actions: [
            [
              'High-risk breast clinic or breast surgeon',
              'Discuss preventive mastectomy and, without bilateral mastectomy, risk-reducing medication.',
              [ 'brcaRisk', 'femaleBrca' ]
            ],
            [
              'Gynecologic oncology',
              'Plan risk-reducing salpingo-oophorectomy around ages 40–45 years, individualized to reproductive plans and prior surgery. CA-125 or ultrasound screening is not a substitute. Surgery at an experienced center with peritoneal washings and SEE-FIM pathology. Salpingectomy alone with later oophorectomy may be considered for those not ready to remove the ovaries; its effectiveness is not yet known. Concurrent hysterectomy is individual; eviQ does not recommend it routinely.',
              [ 'femaleBrca', 'brcaCharacterization', 'brca2Force' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Breast symptom or abnormal screening',
              'Arrange diagnostic breast assessment.',
              [ 'breastDiagnosis' ]
            ],
            [
              'Concerning uterine bleeding',
              'Evaluate and refer to gynecology. No routine preventive hysterectomy for this variant alone.',
              [ 'uterineReferral', 'femaleBrca' ]
            ],
            [
              'Age 50 years, or 10 years before the youngest affected relative',
              'Record pancreatic cancer in first- and second-degree relatives with ages, and check eligibility with a high-risk pancreatic program. NCCN (as summarized by FORCE) and ASGE (very low-quality evidence) do not require a pancreatic family history for BRCA2; AGA requires an affected first-degree relative, eviQ a first- or second-degree relative. No routine imaging without a surveillance decision; if chosen, the program arranges annual MRI/MRCP and/or endoscopic ultrasound. Address smoking, obesity, and alcohol.',
              [ 'pancreaticAga', 'pancreaticAsge', 'brca2Force', 'femaleBrca', 'maleBrca' ]
            ],
            [
              'Cancer genetics',
              'Confirm the variant, offer predictive testing to adult relatives, and discuss reproduction. Each child has a 50% chance of inheriting it; inheriting the variant is not the same as a 50% chance of cancer. No BRCA testing before age 18 years. If both partners carry a BRCA2 variant, each child has a 25% chance of Fanconi anemia (FANCD1); discuss partner testing before pregnancy.',
              [ 'femaleBrca', 'maleBrca', 'brcaCharacterization', 'brca2Recessive', 'brca2PartnerTesting' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate prostate and breast screening here; refer abnormal findings and pancreatic decisions.',
      summary: 'Agree the PSA and breast imaging plan and track results.',
      steps: [
        {
          title: 'Agree the screening plan',
          decision: 'Use age, personal history, and family history.',
          actions: [
            [
              'Age 40 years onward',
              'Offer annual PSA, with or without digital rectal examination, after discussing benefits and harms.',
              [ 'maleBrca' ]
            ],
            [
              'Any age',
              'Breast self-examination training; assess new breast or nipple changes promptly.',
              [ 'maleBrca', 'brca2Force' ]
            ],
            [
              'Age 35 years onward',
              'Clinical breast examination yearly (NCCN; eviQ makes no clinical chest examination recommendation).',
              [ 'brca2Force', 'maleBrca' ]
            ],
            [
              'Age 50 years onward',
              'Discuss a baseline prostate MRI at a center experienced in high-risk screening (NCCN; not part of eviQ).',
              [ 'brca2Force' ]
            ],
            [
              'Age 50 years, or 10 years before the earliest male breast cancer in the family',
              'Consider annual mammography.',
              [ 'maleBrca' ]
            ]
          ]
        },
        {
          title: 'Decide on pancreatic surveillance',
          decision: 'Assess eligibility and decide jointly with a specialist program.',
          actions: [
            [
              'Age 50 years, or 10 years before the youngest affected relative',
              'Record pancreatic cancer in first- and second-degree relatives with ages, and check eligibility with a high-risk pancreatic program. NCCN (as summarized by FORCE) and ASGE (very low-quality evidence) do not require a pancreatic family history for BRCA2; AGA requires an affected first-degree relative, eviQ a first- or second-degree relative. No routine imaging without a surveillance decision; if chosen, the program arranges annual MRI/MRCP and/or endoscopic ultrasound. Address smoking, obesity, and alcohol.',
              [ 'pancreaticAga', 'pancreaticAsge', 'brca2Force', 'femaleBrca', 'maleBrca' ]
            ]
          ]
        },
        {
          title: 'Escalate findings; test relatives',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Persistently abnormal age-adjusted PSA',
              'Refer to urology, as for other concerning prostate findings.',
              [ 'maleBrca' ]
            ],
            [
              'Suspicious breast or nipple finding',
              'Refer for diagnostic breast assessment.',
              [ 'breastDiagnosis' ]
            ],
            [
              'Cancer genetics',
              'Confirm the variant, offer predictive testing to adult relatives, and discuss reproduction. Each child has a 50% chance of inheriting it; inheriting the variant is not the same as a 50% chance of cancer. No BRCA testing before age 18 years. If both partners carry a BRCA2 variant, each child has a 25% chance of Fanconi anemia (FANCD1); discuss partner testing before pregnancy.',
              [ 'femaleBrca', 'maleBrca', 'brcaCharacterization', 'brca2Recessive', 'brca2PartnerTesting' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Stomach, esophageal, and other BioBank Japan associations, and melanoma (NCI: association not yet certain, for BRCA1 and BRCA2 together), have no BRCA2-specific screening; use population guidelines, symptoms, and family history.',
    sources: [ 'brca2Force', 'brca2CancerOdds', 'brcaCharacterization' ]
  },
  otherGuidance: {
    title: 'Other cancer guidance',
    items: [
      {
        name: 'Stomach cancer',
        text: 'Experts suggest discussing H. pylori testing and treatment, weighing personal and family history.',
        sources: [ 'brca2Force', 'brca2CancerOdds' ]
      },
      {
        name: 'Melanoma',
        text: 'No NCCN melanoma screening. Some experts suggest a yearly skin and eye examination and sun protection.',
        sources: [ 'brca2Force', 'brcaCharacterization' ]
      }
    ]
  },
  closingNote: 'After cancer, coordinate this plan with oncology.',
  details: [
    {
      title: 'Severity',
      text: 'Prostate cancer in BRCA carriers may be aggressive. No effective ovarian screening exists, so ovarian prevention rests on surgery. Male breast cancer risk exceeds BRCA1 but remains uncommon.',
      sources: [ 'brca2ForceTreatment', 'femaleBrca', 'maleBrca', 'brcaCharacterization' ]
    },
    {
      title: 'Association evidence',
      text: 'Breast, ovarian, prostate, pancreatic, and male breast associations are established; uterine is uncertain. BioBank Japan compared cases without family history against cancer-free controls. It also reported esophageal (OR 5.6, 95% CI 2.9–11.0), stomach (OR 4.7, 95% CI 3.1–7.1), kidney (OR 4.5, 95% CI 1.4–14.2), cervical (OR 3.2, 95% CI 1.3–7.8), and liver cancer (OR 2.4, 95% CI 1.1–5.0), single-population findings.',
      sources: [
        'brcaPenetrance',
        'brca2BreastOdds',
        'brca2CancerOdds',
        'brca2PancreasOdds',
        'maleBrca',
        'brcaCharacterization'
      ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Oncology decides treatment. Breast-conserving therapy remains an option, but high contralateral and new ipsilateral risk warrants discussing bilateral mastectomy; radiation shows no increased toxicity. Platinum is preferred over taxanes in advanced breast cancer. PARP inhibitors (olaparib, rucaparib, niraparib, talazoparib) are FDA-approved for selected BRCA cancers; olaparib covers HER2-negative high-risk early or metastatic breast cancer, ovarian maintenance after platinum response, metastatic pancreatic maintenance, and metastatic castration-resistant prostate cancer. Eligibility depends on cancer type, stage, and prior treatment.',
      sources: [ 'brca2TreatmentGuideline', 'brca2Parp', 'brca2ForceTreatment', 'brcaCharacterization' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Biallelic BRCA2 causes Fanconi anemia complementation group D1 (FANCD1), with very early cancer: in 27 patients, 13 had leukemia and 15 solid tumors including brain tumors; cumulative cancer probability 97% by age 5.2 years. Some alleles were not cancer-associated in carrier relatives, so counseling is less certain. Confirm with clinical genetics and refer to a pediatric Fanconi anemia team; the heterozygous plan does not apply.',
    sources: [ 'fa', 'brca2Fancd1', 'maleBrca', 'brcaCharacterization' ]
  },
  notes: [
    'Female breast screening follows the GeneReviews surveillance table (Table 4), with breast awareness, clinical breast examination, and the MRI upper age of 75 years from NCCN version 1.2027 as summarized by FORCE (read October 2026). Male screening, ovarian surgical timing, uterine guidance, and population baselines follow eviQ 3814 v5 and 656 v12 (reviewed November 5, 2025). Pancreatic eligibility keeps AGA and ASGE distinct. NCBI showed a bot check on October 22, 2026, so the GeneReviews chapter was not reopened; the female schedule is carried over from the existing record and matches the NCCN version 1.2027 schedule as summarized secondhand by FORCE. The primary NCCN document was not accessed.',
    'International and US guidance differ. eviQ uses annual MRI before age 40 years, MRI plus mammography at 40–60 years, and mammography after 60 years, with no mammography before age 40 years. According to FORCE, NCCN removed the pancreatic family-history requirement for BRCA2 in its 2025 edition, while eviQ advises surveillance only with an affected first- or second-degree relative, preferably in a trial. NCCN, as summarized by FORCE, also adds a yearly clinical breast exam for men from age 35 years and discussion of a baseline prostate MRI from age 50 years; both are now plan steps labeled as NCCN. NCCN discussion of hysterectomy at the time of salpingo-oophorectomy is not combined into this plan.',
    'Absolute-risk estimates and odds ratios come from different studies and are not used to calculate one another. Population comparisons use eviQ, citing AIHW 2025 Australian data. The uterine association remains uncertain. The ovarian population comparator excludes fallopian tube and peritoneal cancers.',
    'Guidance assumes a confirmed disease-causing variant; inclusion of a gene in the panel is not itself a positive result. A variant of uncertain significance does not receive these risks or this plan.',
    'Female and male labels follow the reference studies. For individual care, use organs present, current age, family history, prior cancer, and prior risk-reducing surgery and hormonal history. These are reference populations, not patient-specific predictions.',
    'Figures are cumulative risk estimates, not remaining risk at the patient’s current age. An unestablished or unavailable estimate does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'brcaSurveillance',
    'femaleBrca',
    'maleBrca',
    'pancreaticAga',
    'pancreaticAsge',
    'brca2Force',
    'brcaCharacterization',
    'acmg',
    'cancerPrognosis'
  ],
  sources: {
    brca2BreastOdds: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8127622/',
      type: 'Population-based case-control study',
      note: 'CARRIERS Table 2: BRCA2 female breast-cancer OR 5.23 (95% CI 4.09–6.77), 417 of 32,247 cases and 78 of 32,544 controls; adjusted for study, age, family history, and race or ethnic group.'
    },
    brca2PancreasOdds: {
      title: 'Association between inherited germline mutations and pancreatic cancer',
      label: 'Hu et al. · JAMA 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6092184/',
      type: 'Case-control study',
      note: 'BRCA2 pancreatic-cancer OR 6.20 (95% CI 4.62–8.17); 3,030 patients enrolled and 2,999 analyzed, compared with gnomAD reference controls; pooled sexes.'
    },
    brca2CancerOdds: {
      title: 'Expansion of cancer risk profile for BRCA1 and BRCA2 pathogenic variants',
      label: 'Momozawa et al. · JAMA Oncology 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9011177/',
      type: 'BioBank Japan case-control study',
      note: 'Table 2, BRCA2: ovarian OR 11.3 (5.6–23.0), prostate 4.0 (2.5–6.5), male breast 67.9 (19.2–239.8), endometrial 4.0 (1.6–9.9), female breast 10.9 (7.0–17.1), pancreatic 10.7 (5.1–22.6). Japanese cases without a family history; controls with no personal or family history of cancer.'
    },
    brca2MaleBreastStudy: {
      title: 'Prevalence of cancer predisposition germline variants in male breast cancer patients: results of the German Consortium for Hereditary Breast and Ovarian Cancer',
      label: 'Rolfes et al. · Cancers 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9265404/',
      type: 'Clinical testing cohort with public reference data',
      note: 'BRCA2 protein-truncating variants and male breast cancer: OR 77.71 in the abstract (77.41 in the results text), 95% CI 58.71–102.33, against ExAC data (n = 27,173), unadjusted. Cited for context; not used in the table.'
    },
    brca2Force: {
      title: 'BRCA2: screening and prevention',
      label: 'FORCE · BRCA2 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/brca2/risk-management',
      type: 'Advocacy summary of NCCN version 1.2027 · updated October 11, 2026',
      note: 'Secondhand NCCN summary: female breast awareness and clinical breast exam every 6–12 months from age 25 years, MRI from 25 to 75 years and mammography from 30 years; male clinical breast exam yearly from 35 years and baseline prostate MRI discussion from 50 years; RRSO at an experienced center with washings and SEE-FIM, salpingectomy alone of unknown effectiveness; RRSO at 40–45 years; NCCN and ASGE pancreatic screening without a family-history requirement for BRCA2; no NCCN melanoma screening; H. pylori discussion.'
    },
    brca2ForceTreatment: {
      title: 'BRCA2: cancer treatment',
      label: 'FORCE · BRCA2 treatment',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/brca2/cancer-treatment',
      type: 'Advocacy summary · updated September 20, 2026',
      note: 'Treatment options for BRCA2 carriers with breast, ovarian, pancreatic, or prostate cancer; notes that prostate cancers in carriers may be aggressive.'
    },
    brca2PartnerTesting: {
      title: 'BRCA2: other considerations',
      label: 'FORCE · BRCA2 and Fanconi anemia',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/brca2/other-considerations',
      type: 'Advocacy summary · updated May 16, 2025',
      note: 'A child who inherits a BRCA2 variant from both parents can have Fanconi anemia; couples may discuss partner testing with a genetic counselor before having children.'
    },
    brca2Parp: {
      title: 'Olaparib',
      label: 'NCI · Olaparib approved uses',
      url: 'https://www.cancer.gov/about-cancer/treatment/drugs/olaparib',
      type: 'Drug information · updated January 2, 2025',
      note: 'Approved uses in BRCA-associated breast, ovarian, pancreatic, and prostate cancer.'
    },
    brca2TreatmentGuideline: {
      title: 'Management of hereditary breast cancer: American Society of Clinical Oncology, American Society for Radiation Oncology, and Society of Surgical Oncology guideline',
      label: 'Tung et al. · J Clin Oncol 2020',
      url: 'https://doi.org/10.1200/JCO.20.00299',
      type: 'Professional guideline',
      note: 'Local and systemic therapy for breast cancer in BRCA1/2 carriers; abstract read. Predates the adjuvant olaparib approval.'
    },
    brca2Fancd1: {
      title: 'Clinical and molecular features associated with biallelic mutations in FANCD1/BRCA2',
      label: 'Alter et al. · J Med Genet 2007',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2597904/',
      type: 'Case series',
      note: '27 patients with biallelic BRCA2: leukemia in 13, solid tumors in 15, cumulative probability of any malignancy 97% by age 5.2 years; abstract read.'
    },
    brca2Recessive: {
      title: 'Autosomal recessive disorder',
      label: 'NHGRI · Genetics glossary',
      url: 'https://www.genome.gov/genetics-glossary/Autosomal-Recessive-Disorder',
      type: 'Reference glossary',
      note: 'When both parents carry one disease-causing allele, about a quarter of their children inherit two.'
    }
  }
};
