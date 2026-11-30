// BRCA1 record in the ATM format. Existing BRCA1 numbers, decisions, and shared source keys are carried over
// from genetic-reference/data.js (brcaCancerProfiles, populationCancerRisks, physicianPlans.BRCA1, brca1RiskEvidence).
// Shared keys cited here and defined in data.js: brcaPenetrance, brcaSurveillance, brcaRisk, breastDiagnosis,
// uterineReferral, femaleBrca, maleBrca, pancreaticAga, pancreaticAsge, brcaCharacterization, cancerPrognosis, fa, acmg.
export default {
  symbol: 'BRCA1',
  meta: {
    full: 'BRCA1 DNA repair associated',
    sub: 'Hereditary breast and ovarian cancer',
    tags: 'Breast Ovarian Prostate Pancreatic Fanconi anemia HBOC'
  },
  genotype: 'Heterozygous',
  summary: 'BRCA1 confers a high risk of breast and ovarian cancer and a smaller increase in pancreatic cancer. Prostate and uterine associations are uncertain.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '72%', odds: '7.62' },
        men: { risk: '0.4%', odds: 'Not available' }
      },
      {
        id: 'ovarian',
        name: 'Ovarian / fallopian tube / peritoneal cancer',
        women: { risk: '44%', odds: '75.6' },
        men: null
      },
      {
        id: 'prostate',
        name: 'Prostate cancer',
        women: null,
        men: { risk: 'Not established', odds: '1.1', preliminary: true }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: '2–3%', odds: '2.58' },
        men: { risk: '2–3%', odds: '2.58' }
      },
      {
        id: 'uterine',
        name: 'Uterine cancer',
        women: { risk: 'Not established', odds: 'Not available', preliminary: true },
        men: null
      }
    ],
    note: 'Prostate and uterine estimates run to age 75 years, so they are in Evidence rather than the age-80 column; an unestablished cell does not mean no risk. Breast OR: US population-based case-control study. Ovarian and prostate ORs: BioBank Japan (cases without family history against cancer-free controls), not comparable with the US breast OR. The ovarian OR covers ovarian cancer only and is not a multiplier for the combined age-80 risk. Pancreatic OR: US pancreatic cancer patients against gnomAD reference controls. Pancreatic cancer pools both sexes. † Uncertain or preliminary.'
  },
  riskDetails: {
    notes: [
      'Population comparisons are Australian (AIHW 2025; 2021 incidence, unadjusted for competing mortality).'
    ],
    sections: [
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '72% by age 80 years (95% CI 65–79%); prospective cohort, 94% recruited through family clinics, censored at risk-reducing mastectomy. Population: 11.3% by age 80 years. OR 7.62 (95% CI 5.33–11.27), US population-based case-control study, adjusted. BioBank Japan: OR 16.1 (95% CI 7.1–36.7).'
          },
          {
            label: 'Men',
            text: '0.4% by age 80 years (95% CI 0.1–1.5%). Population: 0.12% by age 80 years. NCI: about 0.2–1.2% by age 70 years. No BioBank Japan OR (fewer than 3 patients). German testing cohort: OR 17.04 (95% CI 10.54–26.82), unadjusted, against ExAC reference data.'
          }
        ],
        sources: [
          'brcaPenetrance',
          'brca1BreastOdds',
          'brca1CancerOdds',
          'maleBrca',
          'brcaCharacterization',
          'brca1MaleBreastStudy'
        ]
      },
      {
        title: 'Ovarian / fallopian tube / peritoneal cancer',
        rows: [
          {
            label: 'Women',
            text: '44% by age 80 years (95% CI 36–53%), ovarian, fallopian tube, and peritoneal combined, censored at salpingo-oophorectomy. Some peritoneal risk remains after surgery. Population: 0.81% by age 80 years, ovarian only. OR 75.6 (95% CI 31.6–180.6), ovarian only, BioBank Japan.'
          }
        ],
        sources: [ 'brcaPenetrance', 'femaleBrca', 'brca1CancerOdds' ]
      },
      {
        title: 'Prostate cancer',
        rows: [
          {
            label: 'Men',
            text: '21% by age 75 years (95% CI 13–34%); prospective UK and Ireland cohort of 376 carriers from clinical genetics centres, 16 prostate cancers over a median 5.9 years. Overall SIR 2.35 (95% CI 1.43–3.88), but 0.74–2.83 in sensitivity analyses for screening effects; eviQ calls the increase possible. Population: 13.9% by age 75 years. NCI: about 7–26% by age 80 years, against about 10.6%. OR 1.1 (95% CI 0.3–3.4), BioBank Japan; no established increase.'
          }
        ],
        sources: [ 'brca1Nyberg', 'maleBrca', 'brcaCharacterization', 'brca1CancerOdds' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: '2–3% from adulthood to age 80 years (sexes pooled); no CI reported. Population: 1.1% by age 80 years. OR 2.58 (95% CI 1.54–4.05; sexes pooled), pancreatic cancer patients (3,030 enrolled, 2,999 analyzed) versus gnomAD reference controls. BioBank Japan: OR 12.6 (95% CI 3.7–42.8).'
          },
          {
            label: 'Men',
            text: '2–3% from adulthood to age 80 years (sexes pooled); no CI reported. Population: 1.4% by age 80 years. OR 2.58 (95% CI 1.54–4.05; sexes pooled), pancreatic cancer patients (3,030 enrolled, 2,999 analyzed) versus gnomAD reference controls. BioBank Japan: OR 12.6 (95% CI 3.7–42.8).'
          }
        ],
        sources: [ 'femaleBrca', 'maleBrca', 'brca1PancreasOdds', 'brca1CancerOdds' ]
      },
      {
        title: 'Uterine cancer',
        rows: [
          {
            label: 'Women',
            text: '3.4% by age 75 years (95% CI 2.5–4.8%). Population: 1.7% by age 75 years. No BioBank Japan OR (fewer than 3 patients). NCI: the link with uterine serous carcinoma is not yet certain.'
          }
        ],
        sources: [ 'femaleBrca', 'brcaCharacterization', 'brca1CancerOdds' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate breast screening here; refer for risk-reducing surgery planning.',
      summary: 'Track breast MRI and mammography, and arrange the specialist prevention plan.',
      steps: [
        {
          title: 'Schedule breast surveillance',
          decision: 'Review age and prior surgery; document who orders and follows each study.',
          actions: [
            [
              'Age 25 years onward',
              'Breast awareness and clinical breast examination every 6–12 months; continue the examinations after risk-reducing mastectomy.',
              [ 'brca1Force' ]
            ],
            [
              'Age 25 years onward',
              'Annual breast MRI with and without contrast to age 75 years; consider earlier if a relative was diagnosed young. If MRI is unavailable, start mammography at 25 years.',
              [ 'brcaSurveillance', 'brca1Force' ]
            ],
            [ 'Age 30 years onward', 'Add annual mammography.', [ 'brcaSurveillance', 'brca1Force' ] ],
            [
              'After each study',
              'Track results and due dates; tailor for pregnancy, prior surgery, or other history.',
              [ 'brcaSurveillance', 'femaleBrca' ]
            ],
            [
              'Age 75 years',
              'Decide whether to continue, stop, or change breast screening.',
              [ 'brca1Force' ]
            ]
          ]
        },
        {
          title: 'Establish the prevention plan',
          decision: 'If a documented plan exists, confirm its timing instead of re-referring.',
          actions: [
            [
              'High-risk breast clinic or breast surgeon',
              'Discuss preventive mastectomy and, for women not having bilateral mastectomy, risk-reducing medication.',
              [ 'brcaRisk', 'femaleBrca' ]
            ],
            [
              'Gynecologic oncology',
              'Plan risk-reducing salpingo-oophorectomy around ages 35–40 years, individualized to reproductive plans and prior surgery; CA-125 or ultrasound screening is not a substitute. Hysterectomy at the same operation is individual; eviQ does not recommend it routinely.',
              [ 'femaleBrca', 'brcaCharacterization' ]
            ],
            [
              'Before RRSO',
              'Discuss oral contraceptives, which lower ovarian cancer risk in BRCA1 carriers. Salpingectomy alone with delayed oophorectomy is not established; offer it only within a research study, with completion oophorectomy at the recommended age.',
              [ 'brca1Force', 'femaleBrca' ]
            ],
            [
              'After premenopausal RRSO, no breast cancer history',
              'Discuss menopausal hormone therapy until about age 50 years for symptoms, bone loss, and possibly cardiovascular risk; no data show increased breast cancer risk in this window. Women with a uterus need a progestogen as well.',
              [ 'femaleBrca', 'brca1Force' ]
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
              'Evaluate and refer to gynecology. No routine preventive hysterectomy for BRCA1 alone.',
              [ 'uterineReferral', 'femaleBrca' ]
            ],
            [
              'Age 50 years, or 10 years before the youngest affected relative',
              'Record pancreatic cancer in first- and second-degree relatives with ages at diagnosis; check eligibility with a high-risk pancreatic program. AGA requires an affected first-degree relative; NCCN and eviQ, first- or second-degree; ASGE screens regardless (very low-quality evidence). No routine imaging without a surveillance decision; if chosen, annual MRI/MRCP and/or endoscopic ultrasound. Address smoking, obesity, and alcohol.',
              [ 'pancreaticAga', 'pancreaticAsge', 'brca1Force', 'femaleBrca', 'maleBrca' ]
            ],
            [
              'Cancer genetics',
              'Confirm the variant, offer predictive testing to adult relatives, and discuss reproduction. Each child has a 50% chance of inheriting it, which is not a 50% chance of cancer; no BRCA testing before age 18 years. If both partners carry BRCA1 variants, each pregnancy has a 25% chance of inheriting both; this is usually not compatible with development, and rarely causes a Fanconi anemia subtype (FANCS). Discuss partner testing before pregnancy.',
              [ 'femaleBrca', 'maleBrca', 'brcaCharacterization', 'brca1Recessive', 'brca1Fancs' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Discuss prostate screening here; refer abnormal findings and pancreatic decisions.',
      summary: 'Agree a PSA plan and track results.',
      steps: [
        {
          title: 'Agree the screening plan',
          decision: 'Base it on age, personal history, and family history.',
          actions: [
            [
              'Age 40 years onward',
              'Discuss annual PSA, with or without digital rectal examination, including benefits, harms, and the uncertain added BRCA1 risk.',
              [ 'maleBrca' ]
            ],
            [
              'Any age',
              'Teach breast self-awareness and assess breast and nipple changes promptly. Do not apply the women’s MRI and mammography schedule.',
              [ 'maleBrca', 'brca1Force' ]
            ],
            [ 'Age 35 years onward', 'NCCN: annual clinical breast examination.', [ 'brca1Force' ] ],
            [
              'Age 50 years onward, or earlier by the youngest male breast cancer in the family',
              'NCCN: discuss annual mammography; eviQ suggests male mammography for BRCA2 carriers, not BRCA1. Document the choice.',
              [ 'brca1Force', 'maleBrca' ]
            ],
            [
              'Age 50 years onward, if screening for prostate cancer',
              'NCCN: discuss a baseline prostate MRI at an experienced center.',
              [ 'brca1Force' ]
            ],
            [
              'Age 75 years',
              'Decide whether to continue, stop, or change breast and prostate screening.',
              [ 'brca1Force' ]
            ]
          ]
        },
        {
          title: 'Decide on pancreatic surveillance',
          decision: 'Eligibility and a shared decision with a specialist program.',
          actions: [
            [
              'Age 50 years, or 10 years before the youngest affected relative',
              'Record pancreatic cancer in first- and second-degree relatives with ages at diagnosis; check eligibility with a high-risk pancreatic program. AGA requires an affected first-degree relative; NCCN and eviQ, first- or second-degree; ASGE screens regardless (very low-quality evidence). No routine imaging without a surveillance decision; if chosen, annual MRI/MRCP and/or endoscopic ultrasound. Address smoking, obesity, and alcohol.',
              [ 'pancreaticAga', 'pancreaticAsge', 'brca1Force', 'femaleBrca', 'maleBrca' ]
            ]
          ]
        },
        {
          title: 'Escalate findings and test relatives',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Persistently abnormal age-adjusted PSA',
              'Refer to urology, as for other concerning prostate findings.',
              [ 'maleBrca' ]
            ],
            [ 'Suspicious breast or nipple finding', 'Diagnostic breast assessment.', [ 'breastDiagnosis' ] ],
            [
              'Cancer genetics',
              'Confirm the variant, offer predictive testing to adult relatives, and discuss reproduction. Each child has a 50% chance of inheriting it, which is not a 50% chance of cancer; no BRCA testing before age 18 years. If both partners carry BRCA1 variants, each pregnancy has a 25% chance of inheriting both; this is usually not compatible with development, and rarely causes a Fanconi anemia subtype (FANCS). Discuss partner testing before pregnancy.',
              [ 'femaleBrca', 'maleBrca', 'brcaCharacterization', 'brca1Recessive', 'brca1Fancs' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Stomach, biliary tract, and uncertain melanoma associations have no BRCA1-specific screening schedule; use population guidelines, symptoms, and family history.',
    sources: [ 'brca1Force', 'brca1CancerOdds', 'brcaCharacterization' ]
  },
  otherGuidance: {
    title: 'Other cancer guidance',
    items: [
      {
        name: 'Stomach cancer',
        text: 'Discuss H. pylori testing and treatment, weighing personal and family history.',
        sources: [ 'brca1Force', 'brca1CancerOdds' ]
      },
      {
        name: 'Melanoma',
        text: 'No NCCN melanoma screening. Some experts suggest a yearly skin and eye examination and sun protection.',
        sources: [ 'brca1Force', 'brcaCharacterization' ]
      }
    ]
  },
  closingNote: 'After cancer, coordinate this plan with oncology.',
  details: [
    {
      title: 'Severity',
      text: 'BRCA1 breast cancers are more often triple negative, without hormone or HER2 targets. No effective ovarian screening exists, so ovarian prevention rests on risk-reducing surgery.',
      sources: [ 'brcaCharacterization' ]
    },
    {
      title: 'Association evidence',
      text: 'The ovarian and prostate ORs compare BioBank Japan cases without a family history with controls without personal or family cancer history. The uterine association, mainly serous carcinoma, is not yet certain. BioBank Japan also reported biliary tract (OR 17.4, 95% CI 5.8–51.9) and stomach cancer (OR 5.2, 95% CI 2.6–10.5) associations; single-population findings.',
      sources: [
        'brcaPenetrance',
        'brca1BreastOdds',
        'brca1CancerOdds',
        'brca1PancreasOdds',
        'maleBrca',
        'brcaCharacterization'
      ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Breast-conserving therapy remains an option, but high contralateral and new ipsilateral risk warrants discussing bilateral mastectomy; there is no evidence of increased radiation toxicity in carriers. Platinum is preferred over taxanes for advanced breast cancer. PARP inhibitors (olaparib, rucaparib, niraparib, talazoparib) are FDA-approved for selected BRCA-associated cancers; olaparib for HER2-negative high-risk early or metastatic breast cancer, ovarian maintenance after platinum response, metastatic pancreatic maintenance, and metastatic castration-resistant prostate cancer.',
      sources: [ 'brca1TreatmentGuideline', 'brca1Parp', 'brcaCharacterization' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Biallelic BRCA1 causes a very rare Fanconi anemia subtype (FANCS), described in very few individuals; the index case had multiple congenital anomalies, cellular hypersensitivity to DNA crosslinking agents, and breast cancer at age 23 years. Biallelic BRCA1 and BRCA2 subtypes carry solid tumor and acute myeloid leukemia risk, often in childhood. Confirm with clinical genetics and refer to a Fanconi anemia team; the heterozygous plan does not apply.',
    sources: [ 'fa', 'brca1Fancs', 'maleBrca', 'brcaCharacterization' ]
  },
  notes: [
    'Female breast screening follows the NCCN version 1.2027 schedule as summarized by FORCE (re-read October 23, 2026): breast awareness and clinical breast examination every 6–12 months from 25 years, annual MRI 25–75 years (mammography from 25 years if MRI is unavailable), annual mammography from 30 years, discussion at 75 years. The GeneReviews surveillance table (Table 4) was not reopened because NCBI showed a bot check. Ovarian surgical timing, hormone therapy after RRSO, uterine guidance, and population baselines follow eviQ 3814 v5 and 656 v12 (reviewed November 5, 2025). Pancreatic eligibility keeps AGA and ASGE distinct. The primary NCCN document was not accessed.',
    'International and US guidance differ. eviQ uses annual MRI before age 40 years, MRI plus mammography at 40–60 years, and mammography after 60 years, with no mammography before age 40 years. NCCN, as summarized by FORCE, adds a yearly clinical breast exam for men from age 35 years, discussion of male mammography from age 50 years, discussion of hysterectomy at the time of salpingo-oophorectomy, and discussion of a baseline prostate MRI from age 50 years. The male NCCN items appear in the men’s plan as labeled NCCN options beside the eviQ position; the schedules are not merged.',
    'Absolute-risk estimates and odds ratios come from different studies and are not used to calculate one another. Population comparisons use eviQ, citing AIHW 2025 Australian data. Prostate and uterine association evidence remains uncertain. The ovarian population comparator excludes fallopian tube and peritoneal cancers.',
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
    'brca1Force',
    'brcaCharacterization',
    'acmg',
    'cancerPrognosis'
  ],
  sources: {
    brca1BreastOdds: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. · NEJM 2021',
      url: 'https://research.fredhutch.org/content/dam/research/kooperberg/publications/2021hu.pdf',
      type: 'Population-based case-control study',
      note: 'CARRIERS Table 2: BRCA1 female breast-cancer OR 7.62 (95% CI 5.33–11.27), 275 of 32,247 cases and 37 of 32,544 controls; adjusted for study, age, family history, and race or ethnic group.'
    },
    brca1PancreasOdds: {
      title: 'Association between inherited germline mutations and pancreatic cancer',
      label: 'Hu et al. · JAMA 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6092184/',
      type: 'Case-control study',
      note: 'BRCA1 pancreatic-cancer OR 2.58 (95% CI 1.54–4.05); 3,030 patients enrolled and 2,999 analyzed, compared with gnomAD reference controls; pooled sexes.'
    },
    brca1CancerOdds: {
      title: 'Expansion of cancer risk profile for BRCA1 and BRCA2 pathogenic variants',
      label: 'Momozawa et al. · JAMA Oncology 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9011177/',
      type: 'BioBank Japan case-control study',
      note: 'Table 2, BRCA1: ovarian OR 75.6 (31.6–180.6), prostate 1.1 (0.3–3.4), female breast 16.1 (7.1–36.7), pancreatic 12.6 (3.7–42.8), biliary tract 17.4 (5.8–51.9), gastric 5.2 (2.6–10.5). Male breast and endometrial ORs were not calculated (fewer than 3 patients). Japanese cases without a family history; controls with no personal or family history of cancer.'
    },
    brca1MaleBreastStudy: {
      title: 'Prevalence of cancer predisposition germline variants in male breast cancer patients: results of the German Consortium for Hereditary Breast and Ovarian Cancer',
      label: 'Rolfes et al. · Cancers 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9265404/',
      type: 'Clinical testing cohort with public reference data',
      note: 'BRCA1 protein-truncating variants and male breast cancer: OR 17.04 (95% CI 10.54–26.82) against ExAC data (n = 27,173), unadjusted. Cited for context; not used in the table.'
    },
    brca1Force: {
      title: 'BRCA1: screening and prevention',
      label: 'FORCE · BRCA1 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/brca1/risk-management',
      type: 'Advocacy summary of NCCN version 1.2027 · updated October 11, 2026',
      note: 'Secondhand NCCN summary: female MRI from age 25 years and mammography from 30 years; RRSO at 35–40 years; pancreatic screening under NCCN needs a first- or second-degree relative, under ASGE it does not; no NCCN melanoma screening; H. pylori discussion.'
    },
    brca1Nyberg: {
      title: 'Prostate cancer risks for male BRCA1 and BRCA2 mutation carriers: a prospective cohort study',
      label: 'Nyberg et al. · Eur Urol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6926480/',
      type: 'Prospective cohort (clinical genetics centres, UK and Ireland)',
      note: 'doi 10.1016/j.eururo.2019.08.025. 376 male BRCA1 carriers, median follow-up 5.9 years, 16 prostate cancers. Absolute risk 21% (95% CI 13–34%) by age 75 years and 29% (17–45%) by 85 years; SIR 2.35 (1.43–3.88), 0.74–2.83 in screening sensitivity analyses. eviQ 656 reproduces the 21% figure.'
    },
    brca1Parp: {
      title: 'Olaparib',
      label: 'NCI · Olaparib approved uses',
      url: 'https://www.cancer.gov/about-cancer/treatment/drugs/olaparib',
      type: 'Drug information · updated January 2, 2025',
      note: 'Approved uses in BRCA-associated breast, ovarian, pancreatic, and prostate cancer.'
    },
    brca1TreatmentGuideline: {
      title: 'Management of hereditary breast cancer: American Society of Clinical Oncology, American Society for Radiation Oncology, and Society of Surgical Oncology guideline',
      label: 'Tung et al. · J Clin Oncol 2020',
      url: 'https://doi.org/10.1200/JCO.20.00299',
      type: 'Professional guideline',
      note: 'Local and systemic therapy for breast cancer in BRCA1/2 carriers; abstract read. Predates the adjuvant olaparib approval.'
    },
    brca1Fancs: {
      title: 'Biallelic mutations in BRCA1 cause a new Fanconi anemia subtype',
      label: 'Sawyer et al. · Cancer Discovery 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4320660/',
      type: 'Case report with functional studies',
      note: 'Establishes BRCA1 as FANCS and notes counseling implications when both parents carry BRCA1 variants; abstract read.'
    },
    brca1Recessive: {
      title: 'Autosomal recessive disorder',
      label: 'NHGRI · Genetics glossary',
      url: 'https://www.genome.gov/genetics-glossary/Autosomal-Recessive-Disorder',
      type: 'Reference glossary',
      note: 'When both parents carry one disease-causing allele, about a quarter of their children inherit two.'
    }
  }
};
