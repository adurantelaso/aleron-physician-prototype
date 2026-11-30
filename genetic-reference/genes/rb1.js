// RB1 (heritable retinoblastoma), heterozygous. Built to the ATM content standard.
// The adult question is second cancers in survivors. Measures: cumulative incidence 50 years after retinoblastoma
// diagnosis and standardized incidence ratio, both from the US two-center survivor cohort (Schonfeld 2021) unless noted.
export default {
  symbol: 'RB1',
  genotype: 'Heterozygous',
  meta: {
    full: 'RB transcriptional corepressor 1',
    sub: 'Heritable retinoblastoma',
    tags: 'retinoblastoma heritable bilateral retinoma pineoblastoma trilateral second cancer subsequent malignant neoplasm osteosarcoma bone sarcoma soft tissue sarcoma leiomyosarcoma melanoma nasal cavity survivor radiotherapy 13q deletion'
  },
  summary: 'RB1 causes heritable retinoblastoma, usually in infancy. For an adult survivor the issues are second cancers, about one in three within 50 years, highest after radiotherapy, and a 50% chance of passing the variant to each child.',
  table: {
    caption: 'Second cancer risk after heritable retinoblastoma',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'risk50', label: 'Risk 50 years after retinoblastoma (%)' },
      { key: 'sir', label: 'Standardized incidence ratio (SIR)' }
    ],
    rows: [
      {
        id: 'any',
        name: 'Any second cancer',
        women: { risk50: '33.1%', sir: '11.9' },
        men: { risk50: '33.1%', sir: '11.9' }
      },
      {
        id: 'soft-tissue-sarcoma',
        name: 'Soft tissue sarcoma',
        women: { risk50: '15.1%', sir: '85.4' },
        men: { risk50: '15.1%', sir: '85.4' }
      },
      {
        id: 'bone-sarcoma',
        name: 'Bone sarcoma',
        women: { risk50: '9.0%', sir: '323.4' },
        men: { risk50: '9.0%', sir: '323.4' }
      },
      {
        id: 'melanoma',
        name: 'Melanoma',
        women: { risk50: '5.5%', sir: '17.0' },
        men: { risk50: '5.5%', sir: '17.0' }
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk50: '3.8%', sir: '3.1' },
        men: { risk50: 'Not established', sir: 'Not established' }
      },
      {
        id: 'nasal',
        name: 'Nasal cavity and sinus cancer',
        women: { risk50: '1.8%', sir: '297.7' },
        men: { risk50: '1.8%', sir: '297.7' }
      },
      {
        id: 'uterine-lms',
        name: 'Uterine leiomyosarcoma',
        women: { risk50: 'Not established', sir: '277' },
        men: null
      },
      {
        id: 'brain',
        name: 'Brain tumor',
        women: { risk50: 'Not established', sir: '6.5' },
        men: { risk50: 'Not established', sir: '6.5' }
      },
      {
        id: 'pineoblastoma',
        name: 'Pineoblastoma',
        women: { risk50: 'Not established', sir: '1,930' },
        men: { risk50: 'Not established', sir: '1,930' }
      },
      {
        id: 'oral',
        name: 'Oral cavity and pharynx cancer',
        women: { risk50: 'Not established', sir: '7.8', preliminary: true },
        men: { risk50: 'Not established', sir: '7.8', preliminary: true }
      },
      {
        id: 'lung',
        name: 'Lung cancer',
        women: { risk50: 'Not established', sir: '1.9', preliminary: true },
        men: { risk50: 'Not established', sir: '1.9', preliminary: true }
      }
    ],
    note: 'Survivors, mostly irradiated; retinoblastoma is usually diagnosed before age 2 years. Rows other than breast cancer and uterine leiomyosarcoma pool both sexes. † Preliminary or not significant.'
  },
  riskDetails: {
    notes: [
      '1,128 survivors treated 1914–2006, followed through 2016; hereditary status from bilateral disease or family history; only 10% had reached age 50 years. Risk in carriers who never had retinoblastoma, or with low-penetrance variants, is not established; low-penetrance carriers had lower second-cancer risk in one cohort (AACR 2017).'
    ],
    sections: [
      {
        title: 'Any second cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 33.1% (95% CI 29.0–37.2%) at 50 years, similar by sex; 34.6% (95% CI 30.2–38.9%) with radiotherapy, 20.8% (95% CI 8.4–33.2%) without. SIR 11.9 (95% CI 10.4–13.5). A further cancer in 6.0% (95% CI 3.8–8.2%). Earlier analyses of the same cohort: 36% (95% CI 31–41%) against 5.7% after nonhereditary disease; bilateral survivors 47% with and 38% without a family history. Nonhereditary survivors: SIR 0.8.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 33.1% (95% CI 29.0–37.2%) at 50 years, similar by sex; 34.6% (95% CI 30.2–38.9%) with radiotherapy, 20.8% (95% CI 8.4–33.2%) without. SIR 11.9 (95% CI 10.4–13.5). A further cancer in 6.0% (95% CI 3.8–8.2%). Earlier analyses of the same cohort: 36% (95% CI 31–41%) against 5.7% after nonhereditary disease; bilateral survivors 47% with and 38% without a family history. Nonhereditary survivors: SIR 0.8.'
          }
        ],
        sources: [ 'rb1Schonfeld', 'rb1Kleinerman2005', 'rb1Kleinerman2012' ]
      },
      {
        title: 'Soft tissue sarcoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 15.1% at 50 years; SIR 85.4 (95% CI 68.6–105.1). Mainly leiomyosarcoma and rhabdomyosarcoma; alkylating chemotherapy raised leiomyosarcoma risk (HR 2.67, 95% CI 1.22–5.85).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 15.1% at 50 years; SIR 85.4 (95% CI 68.6–105.1). Mainly leiomyosarcoma and rhabdomyosarcoma; alkylating chemotherapy raised leiomyosarcoma risk (HR 2.67, 95% CI 1.22–5.85).'
          }
        ],
        sources: [ 'rb1Schonfeld', 'rb1Wong', 'rb1Gr' ]
      },
      {
        title: 'Bone sarcoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 9.0% at 50 years; SIR 323.4 (95% CI 256.4–402.5), mostly osteosarcoma. Alkylating chemotherapy HR 1.60 (95% CI 1.03–2.49).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 9.0% at 50 years; SIR 323.4 (95% CI 256.4–402.5), mostly osteosarcoma. Alkylating chemotherapy HR 1.60 (95% CI 1.03–2.49).'
          }
        ],
        sources: [ 'rb1Schonfeld', 'rb1Wong', 'rb1Tonorezos' ]
      },
      {
        title: 'Melanoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 5.5% at 50 years; SIR 17.0 (95% CI 11.3–24.6); another cohort 18.6 (95% CI 9.6–32.4). RR 3.08 (95% CI 1.23–7.16) with a family history of retinoblastoma.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 5.5% at 50 years; SIR 17.0 (95% CI 11.3–24.6); another cohort 18.6 (95% CI 9.6–32.4). RR 3.08 (95% CI 1.23–7.16) with a family history of retinoblastoma.'
          }
        ],
        sources: [ 'rb1Schonfeld', 'rb1Tonorezos', 'rb1Kleinerman2012' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '3.8% at 50 years; SIR 3.1 (95% CI 1.6–5.4), about 3.0–4.5 elsewhere; mostly after age 40 years.'
          },
          { label: 'Men', text: 'No estimate.' }
        ],
        sources: [ 'rb1Schonfeld', 'rb1Tonorezos' ]
      },
      {
        title: 'Nasal cavity and sinus cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Including middle ear: 1.8% at 50 years; SIR 297.7 (95% CI 148.4–532.6).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Including middle ear: 1.8% at 50 years; SIR 297.7 (95% CI 148.4–532.6).'
          }
        ],
        sources: [ 'rb1Schonfeld', 'rb1Kleinerman2005' ]
      },
      {
        title: 'Uterine leiomyosarcoma',
        rows: [
          {
            label: 'Women',
            text: 'SIR 277 (95% CI 90–646; 7 cases in 525 survivors); absolute excess 3.8 per 10,000 person-years.'
          }
        ],
        sources: [ 'rb1Tonorezos' ]
      },
      {
        title: 'Brain tumor and pineoblastoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Brain: SIR 6.5 (95% CI 2.4–14.2); elsewhere 3.96 (95% CI 1.9–7.3), none without irradiation. Pineoblastoma: SIR 1,930 (95% CI 831–3,803); an early-childhood tumor in about 4–5% of children with heritable disease, fewer since radiotherapy declined.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Brain: SIR 6.5 (95% CI 2.4–14.2); elsewhere 3.96 (95% CI 1.9–7.3), none without irradiation. Pineoblastoma: SIR 1,930 (95% CI 831–3,803); an early-childhood tumor in about 4–5% of children with heritable disease, fewer since radiotherapy declined.'
          }
        ],
        sources: [ 'rb1Schonfeld', 'rb1Tonorezos', 'rb1Aacr2017' ]
      },
      {
        title: 'Oral cavity, pharynx, and lung cancer',
        rows: [
          {
            label: 'Women',
            text: 'Oral cavity and pharynx: SIR 7.8 (95% CI 2.5–18.1; 5 cases), a new finding. Lung: SIR 1.9 (95% CI 0.4–5.4), not significant; older cohorts found lung cancer mortality 6.85–15.2 times expected, often without smoking data. Too few bladder, kidney, uterine corpus, or pancreas cancers to show an excess.'
          },
          {
            label: 'Men',
            text: 'Oral cavity and pharynx: SIR 7.8 (95% CI 2.5–18.1; 5 cases), a new finding. Lung: SIR 1.9 (95% CI 0.4–5.4), not significant; older cohorts found lung cancer mortality 6.85–15.2 times expected, often without smoking data. Too few bladder, kidney, or pancreas cancers to show an excess.'
          }
        ],
        sources: [ 'rb1Schonfeld', 'rb1Tonorezos' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run the yearly survivor review here; refer eye, symptom, and family care.',
      summary: 'Investigate bone pain or persistent sinus symptoms quickly, keep radiation low, and screen any child’s eyes from birth.',
      steps: [
        {
          title: 'Confirm the history and variant',
          decision: 'Published risks describe treated survivors.',
          actions: [
            [
              'First visit',
              'Record retinoblastoma in one or both eyes and any external-beam radiotherapy or alkylating chemotherapy; obtain treatment records.',
              [ 'rb1Schonfeld', 'rb1Wong' ]
            ],
            [
              'No personal retinoblastoma',
              'Refer to a retinoblastoma-experienced ophthalmologist for retinoma or regressed tumor, and to genetics: low-penetrance variants (some in-frame, missense, splice, and promoter) cause retinoblastoma in 25% or fewer carriers.',
              [ 'rb1Gr', 'rb1Aacr2017' ]
            ],
            [
              'Retinoma present',
              'Retinal examination and imaging every 1–2 years with ophthalmology.',
              [ 'rb1Gr' ]
            ]
          ]
        },
        {
          title: 'Run the yearly survivor review',
          decision: 'No imaging test has been shown to extend life; keep a low threshold to investigate.',
          actions: [
            [
              'Every year',
              'History and examination of bones, prior radiation fields, and skin; teach warning symptoms.',
              [ 'rb1Tonorezos', 'rb1Aacr2017' ]
            ],
            [
              'Persistent bone pain, skeletal tenderness, new mass, or persistent sinus or head and neck symptoms',
              'Evaluate promptly, preferring non-ionizing imaging such as MRI when it answers the question (weak recommendation).',
              [ 'rb1Tonorezos', 'rb1Gr' ]
            ],
            [
              'Every year from adolescence (by age 18 years)',
              'Full skin examination with dermoscopy where available; remove changing dysplastic nevi. Counsel sun protection.',
              [ 'rb1Tonorezos', 'rb1Aacr2017', 'rb1Gr' ]
            ],
            [
              'Every visit',
              'Advise strongly against smoking and support cessation. Former smokers follow population lung screening criteria; no CT surveillance beyond them.',
              [ 'rb1Tonorezos', 'rb1Gr' ]
            ],
            [
              'Imaging or treatment',
              'Avoid CT and radiotherapy where an alternative exists; prefer non-ionizing imaging, including for the breast.',
              [ 'rb1Gr', 'rb1Tonorezos' ]
            ]
          ]
        },
        {
          title: 'Follow population screening',
          decision: 'Tell patients who ask for scans that routine imaging is deliberately avoided.',
          actions: [
            [
              'Breast, colorectal, and other screening',
              'Population schedules. No earlier or expanded breast screening; no extra colorectal or hematologic surveillance beyond what prior alkylating or epipodophyllotoxin chemotherapy already requires under survivorship (COG long-term follow-up) guidance.',
              [ 'rb1Tonorezos' ]
            ],
            [
              'Asymptomatic adult',
              'No routine whole-body, regional, head and neck, or brain MRI, thyroid ultrasound, or uterine imaging; none helps, and false positives and gadolinium are harms. Whole-body MRI only within a study or specialist program.',
              [ 'rb1Tonorezos', 'rb1Aacr2017' ]
            ]
          ]
        },
        {
          title: 'Plan for children, test relatives',
          decision: 'Each child has a 50% chance; infant tumors are found early only with eye examinations from birth.',
          actions: [
            [
              'Planning a pregnancy',
              'Refer to genetics for prenatal or preimplantation testing. Some centers image fetal eyes at 34–38 weeks and discuss early-term delivery if a tumor is seen.',
              [ 'rb1Gr', 'rb1Aacr2017' ]
            ],
            [
              'Birth of a child at risk',
              'Retinal examination within 24 hours, then by a retinoblastoma team every 2–4 weeks to 8 weeks, under anesthesia monthly to 12 months, tapering to every 6 months by 5 years and continuing to 7 years, unless testing shows the child is not a carrier.',
              [ 'rb1Aacr2017', 'rb1Gr' ]
            ],
            [
              'Siblings and other relatives',
              'Test for the familial variant; carriers need ophthalmologic examination and counseling.',
              [ 'rb1Gr' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run the yearly survivor review here; refer eye, symptom, and family care.',
      summary: 'Investigate bone pain or persistent sinus symptoms quickly, keep radiation low, and screen any child’s eyes from birth.',
      steps: [
        {
          title: 'Confirm the history and variant',
          decision: 'Published risks describe treated survivors.',
          actions: [
            [
              'First visit',
              'Record retinoblastoma in one or both eyes and any external-beam radiotherapy or alkylating chemotherapy; obtain treatment records.',
              [ 'rb1Schonfeld', 'rb1Wong' ]
            ],
            [
              'No personal retinoblastoma',
              'Refer to a retinoblastoma-experienced ophthalmologist for retinoma or regressed tumor, and to genetics: low-penetrance variants (some in-frame, missense, splice, and promoter) cause retinoblastoma in 25% or fewer carriers.',
              [ 'rb1Gr', 'rb1Aacr2017' ]
            ],
            [
              'Retinoma present',
              'Retinal examination and imaging every 1–2 years with ophthalmology.',
              [ 'rb1Gr' ]
            ]
          ]
        },
        {
          title: 'Run the yearly survivor review',
          decision: 'No imaging test has been shown to extend life; keep a low threshold to investigate.',
          actions: [
            [
              'Every year',
              'History and examination of bones, prior radiation fields, and skin; teach warning symptoms.',
              [ 'rb1Tonorezos', 'rb1Aacr2017' ]
            ],
            [
              'Persistent bone pain, skeletal tenderness, new mass, or persistent sinus or head and neck symptoms',
              'Evaluate promptly, preferring non-ionizing imaging such as MRI when it answers the question (weak recommendation).',
              [ 'rb1Tonorezos', 'rb1Gr' ]
            ],
            [
              'Every year from adolescence (by age 18 years)',
              'Full skin examination with dermoscopy where available; remove changing dysplastic nevi. Counsel sun protection.',
              [ 'rb1Tonorezos', 'rb1Aacr2017', 'rb1Gr' ]
            ],
            [
              'Every visit',
              'Advise strongly against smoking and support cessation. Former smokers follow population lung screening criteria; no CT surveillance beyond them.',
              [ 'rb1Tonorezos', 'rb1Gr' ]
            ],
            [
              'Imaging or treatment',
              'Avoid CT and radiotherapy where an alternative exists; prefer non-ionizing imaging.',
              [ 'rb1Gr', 'rb1Tonorezos' ]
            ]
          ]
        },
        {
          title: 'Follow population screening',
          decision: 'Tell patients who ask for scans that routine imaging is deliberately avoided.',
          actions: [
            [
              'Colorectal and other screening',
              'Population schedules. No extra colorectal or hematologic surveillance beyond what prior alkylating or epipodophyllotoxin chemotherapy already requires under survivorship (COG long-term follow-up) guidance.',
              [ 'rb1Tonorezos' ]
            ],
            [
              'Asymptomatic adult',
              'No routine whole-body, regional, head and neck, or brain MRI, or thyroid ultrasound; none helps, and false positives and gadolinium are harms. Whole-body MRI only within a study or specialist program.',
              [ 'rb1Tonorezos', 'rb1Aacr2017' ]
            ]
          ]
        },
        {
          title: 'Plan for children, test relatives',
          decision: 'Each child has a 50% chance; infant tumors are found early only with eye examinations from birth.',
          actions: [
            [
              'Planning a pregnancy with a partner',
              'Refer to genetics for prenatal or preimplantation testing. Some centers image fetal eyes at 34–38 weeks and discuss early-term delivery if a tumor is seen.',
              [ 'rb1Gr', 'rb1Aacr2017' ]
            ],
            [
              'Birth of a child at risk',
              'Retinal examination within 24 hours, then by a retinoblastoma team every 2–4 weeks to 8 weeks, under anesthesia monthly to 12 months, tapering to every 6 months by 5 years and continuing to 7 years, unless testing shows the child is not a carrier.',
              [ 'rb1Aacr2017', 'rb1Gr' ]
            ],
            [
              'Siblings and other relatives',
              'Test for the familial variant; carriers need ophthalmologic examination and counseling.',
              [ 'rb1Gr' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No adult screening for thyroid, lung, bladder, brain, or uterine cancer, including uterine leiomyosarcoma; evaluate new symptoms promptly.',
    sources: [ 'rb1Tonorezos' ]
  },
  otherGuidance: null,
  closingNote: 'For survivors treated with radiotherapy or chemotherapy, coordinate with a long-term follow-up clinic, which covers non-cancer treatment effects.',
  details: [
    {
      title: 'Severity',
      text: 'Melanoma deaths were 23.3–89.0 times expected. After one second cancer, risk of another is more than 7 times higher, and a third cancer worsens survival.',
      sources: [ 'rb1Tonorezos', 'rb1Marees', 'cancerPrognosis' ]
    },
    {
      title: 'Treatment effects',
      text: 'External-beam radiotherapy roughly tripled second-cancer risk, concentrated in the field; 34.6% (95% CI 30.2–38.9%) of irradiated survivors had one within 50 years (Schonfeld), with lifetime estimates of 40–50% (AACR). Alkylating chemotherapy added bone tumor and leiomyosarcoma risk. Survivors of modern eye-preserving treatment may have lower risk; nearly 90% of the cohort was irradiated.',
      sources: [ 'rb1Kleinerman2005', 'rb1Schonfeld', 'rb1Wong', 'rb1Gr', 'rb1Aacr2017' ]
    },
    {
      title: 'Penetrance and variant type',
      text: 'Null variants cause retinoblastoma in more than 99% (GeneReviews) or 90–95% (AACR) of carriers. Under 10% of families show penetrance of 25% or less, usually with in-frame, missense, some splice, or promoter variants; parent-of-origin effects occur. Large 13q14 deletions show reduced expressivity. About 6% of unilateral cases are mosaic and can still transmit.',
      sources: [ 'rb1Gr', 'rb1Aacr2017' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No inherited biallelic RB1 condition exists; loss of the second copy is the tumor event. Refer an unexpected biallelic report to clinical genetics.',
    sources: [ 'rb1Gr' ]
  },
  notes: [
    'Figures are cumulative incidence measured from the retinoblastoma diagnosis in infancy, adjusted for competing death, not remaining risk at the patient’s current age. They describe treated survivors from historical cohorts, mostly irradiated, and are not established for carriers who never had retinoblastoma. A risk that is not established is not a zero risk.',
    'Adult survivor care follows the consensus recommendations of Tonorezos et al. (2020), read in full. The 2017 AACR statement, read in full for retinoblastoma, covers offspring eye screening and lists adult whole-body MRI as optional without consensus. RB1 has no NCCN adult surveillance schedule; ClinGen adult actionability review did not proceed past the early rule-out stage, according to the panel’s starting material, which was not independently checked.',
    'The SIR column is not an odds ratio: it compares observed cancers with those expected from general-population rates. Measures differ from the default cancer columns because second-cancer studies in survivors publish cumulative incidence and SIRs.',
    'Claims resting only on GeneReviews (null-variant penetrance above 99%, low-penetrance variants causing retinoblastoma in 25% or fewer carriers in under 10% of families, retinoma imaging every 1–2 years, avoidance of DNA-damaging agents) could not be rechecked in October 2026 because the NCBI Bookshelf showed a bot check; confirm against GeneReviews before clinical sign-off.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'rb1Schonfeld', 'rb1Tonorezos', 'rb1Aacr2017', 'rb1Gr' ],
  sources: {
    rb1Gr: {
      title: 'Retinoblastoma',
      label: 'GeneReviews · Retinoblastoma',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1452/',
      type: 'Clinical reference · September 2023 update',
      note: 'Lohmann and Gallie. Penetrance by variant type, retinoma, eye examination schedule, avoidance of radiation and DNA-damaging agents, second cancers above 50% after external-beam radiotherapy, reproductive risk and mosaicism, prenatal testing. Read through the NCBI /sites/ path.'
    },
    rb1Tonorezos: {
      title: 'Recommendations for long-term follow-up of adults with heritable retinoblastoma',
      label: 'Tonorezos et al. · Ophthalmology 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7606265/',
      type: 'International consensus',
      note: 'Annual history and examination, annual skin examination with dermoscopy (strong), prompt evaluation of bone pain and sinus symptoms, non-ionizing imaging, smoking cessation; against routine whole-body MRI, uterine, thyroid, CNS, and extra lung or breast surveillance. SIRs for bone 360, soft tissue sarcoma 122, uterine leiomyosarcoma 277, melanoma 18.6.'
    },
    rb1Schonfeld: {
      title: 'Long-term risk of subsequent cancer incidence among hereditary and nonhereditary retinoblastoma survivors',
      label: 'Schonfeld et al. · Br J Cancer 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8007574/',
      type: 'Survivor cohort',
      note: '1,128 hereditary survivors, diagnosed 1914–2006, followed through 2016. SIRs and 50-year cumulative incidence by cancer type; 33.1% any second cancer; 34.6% with and 20.8% without radiotherapy.'
    },
    rb1Aacr2017: {
      title: 'Retinoblastoma and neuroblastoma predisposition and surveillance',
      label: 'Kamihara et al. · Clin Cancer Res 2017 (AACR)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7266051/',
      type: 'International consensus (AACR Childhood Cancer Predisposition Workshop)',
      note: 'Eye screening schedule from birth for carriers, prenatal imaging at 34–38 weeks, pineoblastoma imaging, annual skin examination from age 18 years, whole-body MRI optional without consensus, penetrance 90–95%, second cancers about 20% without and 40–50% with radiotherapy.'
    },
    rb1Kleinerman2005: {
      title: 'Risk of new cancers after radiotherapy in long-term survivors of retinoblastoma: an extended follow-up',
      label: 'Kleinerman et al. · J Clin Oncol 2005',
      url: 'https://doi.org/10.1200/JCO.2005.05.054',
      type: 'Survivor cohort',
      note: 'Abstract read. 963 hereditary survivors; SIR 19; radiotherapy raised risk 3.1-fold; 36% cumulative incidence at 50 years against 5.7% after nonhereditary retinoblastoma.'
    },
    rb1Kleinerman2012: {
      title: 'Variation of second cancer risk by family history of retinoblastoma among long-term survivors',
      label: 'Kleinerman et al. · J Clin Oncol 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3341108/',
      type: 'Survivor cohort',
      note: 'Abstract read. Bilateral survivors: 47% with and 38% without a family history at 50 years; melanoma RR 3.08 with family history.'
    },
    rb1Wong: {
      title: 'Risk of subsequent malignant neoplasms in long-term hereditary retinoblastoma survivors after chemotherapy and radiotherapy',
      label: 'Wong et al. · J Clin Oncol 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4178525/',
      type: 'Survivor cohort',
      note: 'Abstract read. 906 survivors, nearly 90% irradiated; alkylating agents raised bone tumor (HR 1.60) and leiomyosarcoma (HR 2.67) risk.'
    },
    rb1Marees: {
      title: 'Risk of third malignancies and death after a second malignancy in retinoblastoma survivors',
      label: 'Marees et al. · Eur J Cancer 2010',
      url: 'https://doi.org/10.1016/j.ejca.2010.03.029',
      type: 'Registry cohort',
      note: 'Abstract read. Dutch registry: third malignancy risk 8 times the population and more than 7 times the risk of a second malignancy after retinoblastoma.'
    }
  }
};
