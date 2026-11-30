
export default {
  symbol: 'DICER1',
  meta: {
    full: 'dicer 1, ribonuclease III',
    sub: 'DICER1 tumor predisposition',
    tags: 'DICER1 syndrome pleuropulmonary blastoma thyroid nodules multinodular goiter thyroid cancer Sertoli-Leydig cell tumor ovarian sex cord-stromal tumor gynandroblastoma cervical embryonal rhabdomyosarcoma lung cysts cystic nephroma pineoblastoma pituitary blastoma'
  },
  genotype: 'Heterozygous',
  summary: 'Thyroid nodules, thyroid cancer, and, in women, ovarian sex cord-stromal tumors. Most carriers stay healthy; the dangerous childhood tumors are past for an adult.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Cumulative risk (%)' } ],
    rows: [
      {
        id: 'any-neoplasm',
        name: 'Any DICER1-related tumor, benign or malignant',
        women: { risk: '26.5% by age 50' },
        men: { risk: '10.2% by age 50' }
      },
      {
        id: 'goiter',
        name: 'Multinodular goiter or thyroidectomy',
        women: { risk: '75% by age 40' },
        men: { risk: '17% by age 40' }
      },
      {
        id: 'thyroid-cancer',
        name: 'Differentiated thyroid cancer',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'ovarian-scst',
        name: 'Ovarian Sertoli-Leydig cell and other sex cord-stromal tumors',
        women: { risk: 'Not established' },
        men: null
      },
      {
        id: 'cervical-erms',
        name: 'Embryonal rhabdomyosarcoma of the cervix',
        women: { risk: 'Not established' },
        men: null
      },
      {
        id: 'lung',
        name: 'Lung cysts and pleuropulmonary blastoma',
        women: { risk: 'Not available' },
        men: { risk: 'Not available' }
      },
      {
        id: 'childhood-other',
        name: 'Other childhood tumors: kidney, eye, pituitary, pineal, nasal',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      }
    ],
    note: 'Cumulative risk to the age shown, from non-proband relatives or family cohorts; not lifetime risk. For an adult found by panel testing with no family history, the family-cohort goiter figures are an upper bound.'
  },
  riskDetails: {
    notes: [ 'Risk is highest in early childhood; most tumors occur before age 40 years.' ],
    sections: [
      {
        title: 'Any DICER1-related tumor, benign or malignant',
        rows: [
          {
            label: 'Women',
            text: '26.5% by age 50 years in non-proband women (sexes pooled 19.3%, 95% CI 8.4–29.0%); 4.0% by age 10 years. Excludes thyroid nodules and type Ir lung cysts. No sex-specific confidence interval reported; small numbers at older ages. All malignancy in 102 non-probands (sexes pooled): SIR 2.1 (95% CI 1.0–3.7; 3,344 person-years).'
          },
          {
            label: 'Men',
            text: '10.2% by age 50 years; 6.6% by age 10 years. No sex-specific confidence interval reported; small numbers at older ages. All malignancy in 102 non-probands (sexes pooled): SIR 2.1 (95% CI 1.0–3.7; 3,344 person-years).'
          },
          {
            label: 'Unselected adults (population exomes)',
            text: 'UK Biobank (57 carriers) and Geisinger (21 carriers): thyroid disease about 4-fold (UK Biobank HR 4.3, 95% CI 2.5–7.3; Geisinger HR 1.9, 95% CI 0.9–4.0); no significant excess of cancer, though too few carriers to exclude a modest effect. Carrier frequency about 1 in 8,000 for curated P/LP variants.'
          }
        ],
        sources: [ 'dicer1Stewart', 'dicer1Actionability', 'dicer1Kim2024' ]
      },
      {
        title: 'Multinodular goiter or thyroidectomy',
        rows: [
          {
            label: 'Women',
            text: '75% by age 40 years against 8% of noncarrier women in the same families; 32% by age 20 years.'
          },
          { label: 'Men', text: '17% by age 40 years against 0% of noncarrier men; 13% by age 20 years.' }
        ],
        sources: [ 'dicer1Khan', 'dicer1Schultz2018', 'dicer1Actionability' ]
      },
      {
        title: 'Differentiated thyroid cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: SIR 16 (95% CI 4.3–41; 145 carriers, 3,937 person-years); SIR 19 (95% CI 5.1–48) in non-probands. Registry: 41 carcinomas, median age 13 years (range 6–45 years), 85% women, 39 differentiated, every staged one stage I; two thirds first had multinodular goiter.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: SIR 16 (95% CI 4.3–41; 145 carriers, 3,937 person-years); SIR 19 (95% CI 5.1–48) in non-probands. Registry: 41 carcinomas, median age 13 years (range 6–45 years), 85% women, 39 differentiated, every staged one stage I; two thirds first had multinodular goiter.'
          }
        ],
        sources: [ 'dicer1Khan', 'dicer1Stewart', 'dicer1Actionability', 'dicer1Registry2024' ]
      },
      {
        title: 'Ovarian Sertoli-Leydig cell and other sex cord-stromal tumors',
        rows: [
          {
            label: 'Women',
            text: '103 of 713 registry carriers (including probands), median age 14 years (range 11 months to 66 years); 11 had a second tumor in the other ovary. About 95% by age 40 years. Juvenile granulosa cell tumor and gynandroblastoma also occur.'
          }
        ],
        sources: [ 'dicer1Registry2024', 'dicer1Schultz2018', 'dicer1Actionability' ]
      },
      {
        title: 'Embryonal rhabdomyosarcoma of the cervix',
        rows: [
          {
            label: 'Women',
            text: 'Rare. Mainly around puberty to young adulthood: vaginal bleeding, pain, or a polypoid mass.'
          }
        ],
        sources: [ 'dicer1Schultz2018', 'dicer1Actionability' ]
      },
      {
        title: 'Lung cysts and pleuropulmonary blastoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Type Ir cyst in 27% of non-probands; type II or III pleuropulmonary blastoma in 23% (47 of 207) of a multi-registry cohort that included probands, almost all before age 7 years. Adult cysts are assumed type Ir, low malignant potential.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Type Ir cyst in 27% of non-probands; type II or III pleuropulmonary blastoma in 23% (47 of 207) of a multi-registry cohort that included probands, almost all before age 7 years. Adult cysts are assumed type Ir, low malignant potential.'
          }
        ],
        sources: [ 'dicer1Actionability', 'dicer1Stewart', 'dicer1Schultz2018' ]
      },
      {
        title: 'Other childhood tumors',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Cystic nephroma (before age 4 years), pituitary blastoma (before age 2 years), pineoblastoma, ciliary body medulloepithelioma, nasal chondromesenchymal hamartoma. No adult estimate.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Cystic nephroma (before age 4 years), pituitary blastoma (before age 2 years), pineoblastoma, ciliary body medulloepithelioma, nasal chondromesenchymal hamartoma. No adult estimate.'
          }
        ],
        sources: [ 'dicer1GeneReviews', 'dicer1Actionability' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate thyroid and pelvic ultrasound here; refer nodules and ovarian findings.',
      summary: 'Thyroid ultrasound every 3 years; pelvic ultrasound every 6 months to at least age 40 years.',
      steps: [
        {
          title: 'Order baseline studies',
          decision: 'For anyone found at age 12 years or older.',
          actions: [
            [
              'At diagnosis',
              'Thyroid and neck node ultrasound.',
              [ 'dicer1Registry2024', 'dicer1GeneReviews' ]
            ],
            [
              'At diagnosis',
              'Chest radiograph or CT; no routine repeat in adults.',
              [ 'dicer1Registry2024', 'dicer1GeneReviews', 'dicer1Schultz2018' ]
            ],
            [
              'At diagnosis',
              'Abdominal ultrasound, with the pelvic ultrasound.',
              [ 'dicer1Registry2024', 'dicer1GeneReviews' ]
            ],
            [ 'At diagnosis', 'Ophthalmology eye examination.', [ 'dicer1Registry2024' ] ]
          ]
        },
        {
          title: 'Run the thyroid schedule',
          decision: 'Work up nodules as for anyone.',
          actions: [
            [
              'Last scan normal',
              'Thyroid ultrasound every 3 years (2018 consensus: every 2–3 years).',
              [ 'dicer1Registry2024', 'dicer1GeneReviews', 'dicer1Schultz2018' ]
            ],
            [
              'Chemotherapy or radiation therapy planned or given',
              'Baseline thyroid ultrasound before treatment, then yearly for 5 years, then every 3 years if no nodules.',
              [ 'dicer1GeneReviews', 'dicer1Schultz2018' ]
            ],
            [ 'Any time', 'No prophylactic thyroidectomy.', [ 'dicer1Actionability', 'dicer1Schultz2018' ] ]
          ]
        },
        {
          title: 'Run the pelvic schedule',
          decision: 'Sertoli-Leydig cell tumors occur from childhood into the sixties.',
          actions: [
            [
              'From diagnosis to at least age 40 years',
              'Pelvic and abdominal ultrasound every 6 months.',
              [ 'dicer1Registry2024', 'dicer1GeneReviews' ]
            ],
            [
              'Age 40 years and over',
              'Decide with the patient whether to continue; the stopping age is unknown and later tumors occur.',
              [ 'dicer1Registry2024', 'dicer1Schultz2018' ]
            ],
            [
              'Declines repeated ultrasound',
              'Symptom- and examination-based follow-up is acceptable, with ultrasound for any suggestive finding.',
              [ 'dicer1Schultz2018' ]
            ],
            [
              'Planning pregnancy',
              'Update thyroid and pelvic imaging before conception; Sertoli-Leydig cell tumor occurs in pregnancy.',
              [ 'dicer1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Teach warning symptoms; review yearly',
          decision: 'A symptom outranks the schedule.',
          actions: [
            [
              'Virilization, new hirsutism, voice change, menstrual change, or pelvic pain or mass',
              'Prompt pelvic ultrasound and gynecology referral.',
              [ 'dicer1Schultz2018', 'dicer1Actionability' ]
            ],
            [
              'Abnormal vaginal bleeding',
              'Gynecology to visualize the cervix for embryonal rhabdomyosarcoma.',
              [ 'dicer1Actionability', 'dicer1Schultz2018' ]
            ],
            [
              'Hematuria, or abdominal or flank mass or pain',
              'Urinalysis and renal ultrasound; urology for cystoscopy.',
              [ 'dicer1Actionability', 'dicer1Registry2024' ]
            ],
            [
              'New headache, vomiting, visual or gait change, or cortisol excess',
              'Urgent brain MRI.',
              [ 'dicer1GeneReviews', 'dicer1Schultz2018' ]
            ],
            [ 'Persistent nasal or sinus symptoms', 'Otolaryngology.', [ 'dicer1Schultz2018' ] ]
          ]
        },
        {
          title: 'Refer findings to specialists',
          decision: 'Act on the finding.',
          actions: [
            [
              'Thyroid nodule',
              'Endocrinology; standard nodule guidelines for aspiration and surgery.',
              [ 'dicer1Registry2024', 'dicer1GeneReviews' ]
            ],
            [
              'Adnexal mass or abnormal pelvic ultrasound',
              'Gynecologic oncology; surgery, with chemotherapy by stage and histology.',
              [ 'dicer1GeneReviews' ]
            ],
            [
              'Lung cyst on baseline imaging',
              'Pulmonology or thoracic surgery; resection only for size or location.',
              [ 'dicer1Schultz2018', 'dicer1Actionability' ]
            ],
            [
              'Wish for brain MRI without symptoms',
              'Shared decision with clinical genetics; not routine.',
              [ 'dicer1GeneReviews', 'dicer1Registry2024' ]
            ]
          ]
        },
        {
          title: 'Test the family, children first',
          decision: 'Childhood surveillance starts in infancy.',
          actions: [
            [
              'Children, including newborns',
              'Test soon after birth; carrier children need a pediatric DICER1 program of chest, abdominal, pelvic, thyroid, and eye surveillance from infancy.',
              [ 'dicer1GeneReviews', 'dicer1Registry2024' ]
            ],
            [
              'Pregnancy in which the fetus could inherit the variant (either parent a carrier)',
              'Tell the obstetrician: third-trimester ultrasound of the fetal lungs and kidneys; consider a chest radiograph at birth; test the newborn soon after birth and start the pediatric DICER1 schedule.',
              [ 'dicer1Registry2024' ]
            ],
            [
              'Parents and siblings',
              'Cascade testing with counseling; each child has a 50% chance of inheriting it.',
              [ 'dicer1GeneReviews' ]
            ],
            [
              'Planning pregnancy',
              'Counseling on prenatal and preimplantation testing.',
              [ 'dicer1GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate thyroid ultrasound here; refer nodules; test children early.',
      summary: 'Thyroid ultrasound every 3 years; no ovarian risk.',
      steps: [
        {
          title: 'Order baseline studies',
          decision: 'For anyone found at age 12 years or older.',
          actions: [
            [
              'At diagnosis',
              'Thyroid and neck node ultrasound.',
              [ 'dicer1Registry2024', 'dicer1GeneReviews' ]
            ],
            [
              'At diagnosis',
              'Chest radiograph or CT; no routine repeat in adults.',
              [ 'dicer1Registry2024', 'dicer1GeneReviews', 'dicer1Schultz2018' ]
            ],
            [ 'At diagnosis', 'Abdominal ultrasound.', [ 'dicer1Registry2024', 'dicer1GeneReviews' ] ],
            [ 'At diagnosis', 'Ophthalmology eye examination.', [ 'dicer1Registry2024' ] ]
          ]
        },
        {
          title: 'Run the thyroid schedule',
          decision: 'Goiter is less common than in women.',
          actions: [
            [
              'Last scan normal',
              'Thyroid ultrasound every 3 years.',
              [ 'dicer1Registry2024', 'dicer1GeneReviews' ]
            ],
            [
              'Chemotherapy or radiation therapy planned or given',
              'Baseline thyroid ultrasound before treatment, then yearly for 5 years, then every 3 years if no nodules.',
              [ 'dicer1GeneReviews', 'dicer1Schultz2018' ]
            ],
            [ 'Any time', 'No prophylactic thyroidectomy.', [ 'dicer1Actionability', 'dicer1Schultz2018' ] ]
          ]
        },
        {
          title: 'Teach warning symptoms; review yearly',
          decision: 'A symptom outranks the schedule.',
          actions: [
            [
              'New headache, vomiting, visual or gait change, or cortisol excess',
              'Urgent brain MRI.',
              [ 'dicer1GeneReviews', 'dicer1Schultz2018' ]
            ],
            [
              'Hematuria, or abdominal or flank mass or pain',
              'Urinalysis and renal ultrasound; urology for cystoscopy.',
              [ 'dicer1Actionability', 'dicer1Registry2024' ]
            ],
            [ 'Persistent nasal or sinus symptoms', 'Otolaryngology.', [ 'dicer1Schultz2018' ] ]
          ]
        },
        {
          title: 'Refer findings to specialists',
          decision: 'Act on the finding.',
          actions: [
            [
              'Thyroid nodule',
              'Endocrinology; standard nodule guidelines for aspiration and surgery.',
              [ 'dicer1Registry2024', 'dicer1GeneReviews' ]
            ],
            [
              'Lung cyst on baseline imaging',
              'Pulmonology or thoracic surgery; resection only for size or location.',
              [ 'dicer1Schultz2018', 'dicer1Actionability' ]
            ]
          ]
        },
        {
          title: 'Test the family, children first',
          decision: 'Childhood surveillance starts in infancy.',
          actions: [
            [
              'Children, including newborns',
              'Test soon after birth; carrier children need a pediatric DICER1 program of chest, abdominal, pelvic, thyroid, and eye surveillance from infancy.',
              [ 'dicer1GeneReviews', 'dicer1Registry2024' ]
            ],
            [
              'Pregnancy in which the fetus could inherit the variant (either parent a carrier)',
              'Tell the obstetrician: third-trimester ultrasound of the fetal lungs and kidneys; consider a chest radiograph at birth; test the newborn soon after birth and start the pediatric DICER1 schedule.',
              [ 'dicer1Registry2024' ]
            ],
            [
              'Parents and siblings',
              'Cascade testing with counseling; each child has a 50% chance of inheriting it.',
              [ 'dicer1GeneReviews' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Counseling on prenatal and preimplantation testing.',
              [ 'dicer1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'After baseline, lung, kidney, brain, eye, and bowel are evaluated only for symptoms; no endoscopy for gastrointestinal polyps without symptoms.',
    sources: [ 'dicer1Schultz2018', 'dicer1GeneReviews' ]
  },
  otherGuidance: null,
  closingNote: 'After a DICER1-related cancer, coordinate post-chemotherapy thyroid surveillance with the oncologist.',
  details: [
    {
      title: 'Severity',
      text: 'Most carriers remain unaffected; thyroid cancers have been low stage and indolent. Pleuropulmonary blastoma 5-year survival: 91% for type I, 53–71% for types II and III.',
      sources: [ 'dicer1GeneReviews', 'dicer1Registry2024', 'dicer1Actionability' ]
    },
    {
      title: 'Association evidence',
      text: 'Germline variants are found in about two thirds of pleuropulmonary blastomas and more than half of Sertoli-Leydig cell tumors.',
      sources: [ 'dicer1Actionability', 'dicer1GeneReviews' ]
    },
    {
      title: 'Which variants count',
      text: 'Loss-of-function germline variants. Mosaic hotspot missense variants in the RNase IIIb domain may warrant more intensive surveillance; refer to clinical genetics.',
      sources: [ 'dicer1GeneReviews', 'dicer1Schultz2018' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic condition is described in the sources reviewed; tumors carry the inherited variant plus a tumor-specific second hit. Mosaic hotspot variants are a different situation for clinical genetics; this page is written for one inherited copy.',
    sources: [ 'dicer1GeneReviews', 'dicer1Schultz2018' ]
  },
  notes: [
    'The schedule follows the 2024 International PPB/DICER1 Registry update (Schultz et al., Clin Cancer Res 2024), read in full text, and the GeneReviews chapter revised March 25, 2026, read as its Europe PMC abstract because NCBI Bookshelf showed a bot check. The 2018 consensus and the ClinGen adult actionability report (AC002, under revision) were read; where the 2018 consensus said thyroid ultrasound every 2–3 years and pelvic ultrasound every 6–12 months, this page follows the newer 3-year and 6-month intervals.',
    'The Stewart 2019 sex-specific risks by age 50 years and type Ir proportion were confirmed in the full text; its standardized incidence ratios are table images and are taken from the ClinGen AC002 summary. Genome-first prevalence and thyroid hazard ratios come from Kim et al., Genet Med Open 2024, read in full text. No NCCN guidance covers DICER1.',
    'Table estimates come from registries and family cohorts drawn from families with childhood tumors and may overstate risk for an adult found by panel testing with no family history; the UK Biobank and Geisinger genome-first data show thyroid disease about 4-fold but no significant cancer excess. Figures are cumulative to the age shown, not remaining risk at the patient’s current age; an adult past 40 years has lived through most of the risk window. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'dicer1Registry2024',
    'dicer1GeneReviews',
    'dicer1Schultz2018',
    'dicer1Actionability',
    'dicer1Stewart',
    'dicer1Kim2024'
  ],
  sources: {
    dicer1GeneReviews: {
      title: 'DICER1-related tumor predisposition',
      label: 'GeneReviews · DICER1',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK196157/',
      type: 'Clinical reference · March 2026',
      note: 'Schultz et al., revised March 25, 2026. Read as the Europe PMC abstract. Thyroid ultrasound every 3 years from age 8 years and yearly for 5 years after chemotherapy; pelvic ultrasound every 6 months to at least age 40 years; baseline chest and abdominal imaging if diagnosed after age 12 years; shared decision on brain MRI; cascade testing soon after birth; pregnancy guidance.'
    },
    dicer1Registry2024: {
      title: 'DICER1-related tumor predisposition: identification of at-risk individuals and recommended surveillance strategies',
      label: 'Schultz et al. · Clin Cancer Res 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11649450/',
      type: 'Registry update and consensus surveillance',
      note: 'International PPB/DICER1 Registry, 713 carriers. Adult schedule: baseline thyroid, chest, abdominal, and eye studies if diagnosed at 12 years or older; thyroid ultrasound every 3 years; pelvic ultrasound every 6 months to at least 40 years, then shared decision. 103 Sertoli-Leydig cell tumors (median 14 years, range 11 months to 66 years); 41 thyroid carcinomas (median 13 years, range 6–45 years, 85% female).'
    },
    dicer1Schultz2018: {
      title: 'DICER1 and associated conditions: identification of at-risk individuals and recommended surveillance strategies',
      label: 'Schultz et al. · Clin Cancer Res 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6260592/',
      type: 'Consensus surveillance statement',
      note: 'First International DICER1 Symposium consensus. Thyroid ultrasound every 2–3 years, no prophylactic thyroidectomy; pelvic ultrasound every 6–12 months until at least 40 years, with an exam-based option for adult women; adult lung cysts assumed low risk; symptom-based evaluation for brain, nasal, cervical, and bowel tumors; carrier frequency 1 in 2,529 to 1 in 10,600.'
    },
    dicer1Stewart: {
      title: 'Neoplasm risk among individuals with a pathogenic germline variant in DICER1',
      label: 'Stewart et al. · J Clin Oncol 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6553836/',
      type: 'Pooled cohort study',
      note: 'Full text confirmed at PMC. 102 non-proband carriers, 3,344 person-years: any neoplasm by age 50 years 19.3% (95% CI 8.4–29.0%), women 26.5%, men 10.2% (no sex-specific CI); authors caution older-age estimates rest on small numbers; type Ir 27%. SIRs (all malignancy 2.1, thyroid 19) are table images, taken from ClinGen AC002.'
    },
    dicer1Kim2024: {
      title: 'A genome-first approach to characterize DICER1 pathogenic variant prevalence, penetrance and cancer, thyroid, and other phenotypes in 2 population-scale cohorts',
      label: 'Kim et al. · Genet Med Open 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11271802/',
      type: 'Genome-first population cohort study',
      note: 'Read in full text via Europe PMC. ClinGen-classified P/LP: UK Biobank 57 carriers (1:8,242; 95% CI 1:6,362–1:10,677), Geisinger 21 (1:8,119). Thyroid phenotype penetrance UK Biobank adjusted HR 4.3 (95% CI 2.5–7.3); Geisinger HR 1.9 (0.9–4.0), not significant. Cancers not significantly enriched.'
    },
    dicer1Khan: {
      title: 'Quantification of thyroid cancer and multinodular goiter risk in the DICER1 syndrome: a family-based cohort study',
      label: 'Khan et al. · J Clin Endocrinol Metab 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5443331/',
      type: 'Family-based cohort study',
      note: 'Abstract read. 145 carriers and 135 family controls from 48 families. Multinodular goiter or thyroidectomy by age 40 years: 75% of women and 17% of men, against 8% and 0% of controls. Thyroid cancer SIR 16 (95% CI 4.3–41).'
    },
    dicer1Actionability: {
      title: 'DICER1-related disorders: adult actionability summary (AC002)',
      label: 'ClinGen · DICER1 actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC002',
      type: 'Evidence summary · under revision',
      note: 'Literature search 2019; released, under revision. Penetrance, SIRs from Stewart 2019, tumor ages, pleuropulmonary blastoma survival, and adult-relevant surveillance including cervical visualization for vaginal bleeding and cystoscopy for hematuria.'
    }
  }
};
