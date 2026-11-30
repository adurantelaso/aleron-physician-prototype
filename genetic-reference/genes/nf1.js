/* NF1: neurofibromatosis 1, one affected copy. Built October 2026 from the ERN GENTURIS NF1 tumour surveillance guideline (2023), GeneReviews, ClinGen AC124, and population cohort data. */
export default {
  symbol: 'NF1',
  meta: {
    full: 'Neurofibromin 1',
    sub: 'Neurofibromatosis 1',
    tags: 'NF1 Neurofibromatosis Neurofibroma Plexiform MPNST Sarcoma Breast GIST Pheochromocytoma Paraganglioma Glioma Optic RASopathy'
  },
  genotype: 'Heterozygous',
  summary: 'NF1 causes neurofibromatosis 1, with near-complete penetrance but very variable severity. Adult threats are MPNST in plexiform neurofibromas, breast cancer in women from age 30 years, and less often pheochromocytoma, GIST, and glioma.',
  table: {
    caption: 'Tumor and vascular risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'lifetime', label: 'Lifetime risk (%)' }, { key: 'seen', label: 'Frequency in NF1 (%)' } ],
    rows: [
      {
        id: 'any-cancer',
        name: 'Any cancer',
        women: { lifetime: '59.6%', seen: 'Not available' },
        men: { lifetime: '59.6%', seen: 'Not available' }
      },
      {
        id: 'mpnst',
        name: 'Malignant peripheral nerve sheath tumor (MPNST)',
        women: { lifetime: '8–16%', seen: '2–5%' },
        men: { lifetime: '8–16%', seen: '2–5%' }
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { lifetime: '18.0%', seen: 'Not available' },
        men: { lifetime: 'Not established', seen: 'Not established' }
      },
      {
        id: 'plexiform',
        name: 'Plexiform neurofibromas',
        women: { lifetime: 'Not available', seen: '40–60%' },
        men: { lifetime: 'Not available', seen: '40–60%' }
      },
      {
        id: 'cutaneous',
        name: 'Cutaneous neurofibromas',
        women: { lifetime: 'Over 95%', seen: 'Over 99%' },
        men: { lifetime: 'Over 95%', seen: 'Over 99%' }
      },
      {
        id: 'pheo',
        name: 'Pheochromocytoma or paraganglioma',
        women: { lifetime: 'Not established', seen: '1–5%' },
        men: { lifetime: 'Not established', seen: '1–5%' }
      },
      {
        id: 'gist',
        name: 'Gastrointestinal stromal tumor (GIST)',
        women: { lifetime: 'Not established', seen: 'Not established' },
        men: { lifetime: 'Not established', seen: 'Not established' }
      },
      {
        id: 'opg',
        name: 'Optic pathway glioma',
        women: { lifetime: 'Not available', seen: '15%' },
        men: { lifetime: 'Not available', seen: '15%' }
      },
      {
        id: 'glioma',
        name: 'Other brain glioma',
        women: { lifetime: 'Not established', seen: '2–5%' },
        men: { lifetime: 'Not established', seen: '2–5%' }
      },
      {
        id: 'ras',
        name: 'Renal artery stenosis',
        women: { lifetime: 'Not established', seen: '2%' },
        men: { lifetime: 'Not established', seen: '2%' }
      }
    ],
    note: 'Frequency is the share affected in cross-sectional series. Sexes pooled except breast cancer.'
  },
  riskDetails: {
    notes: [
      'Mostly clinically diagnosed NF1 in specialist or regional registers.',
      'Whole-gene microdeletions and missense variants at codons 844–848 carry more tumor risk; p.Met992del and p.Arg1809 substitutions usually cause a mild form without neurofibromas. An adult panel finding without features needs genetics review, including for mosaicism.'
    ],
    sections: [
      {
        title: 'Any cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 59.6% lifetime against 30.8% in the general population; median age at diagnosis 39 years. Life expectancy about 8–15 years shorter, mainly from malignancy.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 59.6% lifetime against 30.8% in the general population; median age at diagnosis 39 years. Life expectancy about 8–15 years shorter, mainly from malignancy.'
          }
        ],
        sources: [ 'nf1Ern', 'nf1Uusitalo2016' ]
      },
      {
        title: 'Malignant peripheral nerve sheath tumor (MPNST)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 8–16% lifetime, usually at 20–40 years; 8–13% in a UK regional register, median age 26 years against 62 years sporadic, 5-year survival 21%. Cross-sectional 2–5%. SIR 2,056 (95% CI 1,561–2,658); relative risk 113 in another cohort.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 8–16% lifetime, usually at 20–40 years; 8–13% in a UK regional register, median age 26 years against 62 years sporadic, 5-year survival 21%. Cross-sectional 2–5%. SIR 2,056 (95% CI 1,561–2,658); relative risk 113 in another cohort.'
          },
          {
            label: 'Higher-risk groups',
            text: 'Microdeletion including SUZ12, missense at codons 844–848, previous atypical neurofibromatous neoplasm of uncertain biologic potential (ANNUBP), high internal tumor load or large or multiple plexiform neurofibromas, neurofibromatous neuropathy, previous radiotherapy, or a relative with NF1 and MPNST.'
          }
        ],
        sources: [ 'nf1Ern', 'nf1EvansMpnst', 'nf1ClinGen', 'nf1Uusitalo2016' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '18.0% (95% CI 11.4–24.1%) by age 85 years against 9.7%; 7.8% by age 50 years against 2.1% (Finland). 8.4% by age 50 years against 2% (England). SIR 2.82 overall and 14.25 before age 40 years (Finland); 3.5 overall and 4.9 before age 50 years (England). Excess concentrated at 30–50 years. More often ER- and PR-negative and HER2-amplified; 5-year survival 68.1% against 82.0%.'
          },
          { label: 'Men', text: 'Not established; 1 male breast cancer in 1,404 people.' }
        ],
        sources: [ 'nf1UusitaloBreast', 'nf1Sharif', 'nf1ClinGen', 'nf1Ern' ]
      },
      {
        title: 'Plexiform neurofibromas',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 40–60% depending on whole-body MRI, since most are internal; 30% visible, 50% on imaging. Internal burden predicts MPNST.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 40–60% depending on whole-body MRI, since most are internal; 30% visible, 50% on imaging. Internal burden predicts MPNST.'
          }
        ],
        sources: [ 'nf1Ern', 'nf1ClinGen', 'nf1GeneReviews' ]
      },
      {
        title: 'Cutaneous neurofibromas',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: More than 95% lifetime; over 99% in a clinical series. Benign.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: More than 95% lifetime; over 99% in a clinical series. Benign.'
          }
        ],
        sources: [ 'nf1Ern', 'nf1ClinGen' ]
      },
      {
        title: 'Pheochromocytoma or paraganglioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 1–5% of adults, median age 40–50 years; many incidental, about half become symptomatic. Malignant in 12% against 4% sporadic.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 1–5% of adults, median age 40–50 years; many incidental, about half become symptomatic. Malignant in 12% against 4% sporadic.'
          }
        ],
        sources: [ 'nf1Ern' ]
      },
      {
        title: 'Gastrointestinal stromal tumor (GIST)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 200-fold population risk, mean age 52.8 years, often multiple and in the small intestine. Usually lacks KIT or PDGFRA alterations and responds poorly to tyrosine kinase inhibitors.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 200-fold population risk, mean age 52.8 years, often multiple and in the small intestine. Usually lacks KIT or PDGFRA alterations and responds poorly to tyrosine kinase inhibitors.'
          }
        ],
        sources: [ 'nf1Ern' ]
      },
      {
        title: 'Optic pathway glioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Up to 15% of children; 5% of all children symptomatic (ClinGen AC124), or 40–50% of children with optic pathway glioma (ERN GENTURIS); mostly childhood.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Up to 15% of children; 5% of all children symptomatic (ClinGen AC124), or 40–50% of children with optic pathway glioma (ERN GENTURIS); mostly childhood.'
          }
        ],
        sources: [ 'nf1Ern', 'nf1ClinGen' ]
      },
      {
        title: 'Other brain glioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Cerebral glioma 2–3% (ClinGen AC124); non-optic brain glioma 4–5% (ERN GENTURIS), mostly low grade in childhood. High-grade glioma, mainly in adults, about 50-fold the population risk (ERN GENTURIS). Low-grade glioma including optic pathway about 20%. CNS tumor SIR 37.5 (95% CI 30.2–46.0).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Cerebral glioma 2–3% (ClinGen AC124); non-optic brain glioma 4–5% (ERN GENTURIS), mostly low grade in childhood. High-grade glioma, mainly in adults, about 50-fold the population risk (ERN GENTURIS). Low-grade glioma including optic pathway about 20%. CNS tumor SIR 37.5 (95% CI 30.2–46.0).'
          }
        ],
        sources: [ 'nf1ClinGen', 'nf1Ern', 'nf1Uusitalo2016' ]
      },
      {
        title: 'Renal artery stenosis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 2%. Vasculopathy, including moyamoya, is a recognized cause of early death.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 2%. Vasculopathy, including moyamoya, is a recognized cause of early death.'
          }
        ],
        sources: [ 'nf1ClinGen', 'nf1Ern' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate breast MRI, blood pressure, and red flags here; refer tumors to NF1 clinic.',
      summary: 'Breast screening from age 30 years; yearly expert NF1 review.',
      steps: [
        {
          title: 'Schedule breast screening',
          decision: 'Schedules differ after 50 years; agree one with the patient.',
          actions: [
            [
              'Age 30–50 years',
              'Annual breast MRI from as soon after 30 years as possible; mammography only if MRI is unavailable (ERN GENTURIS, to limit radiation).',
              [ 'nf1Ern' ]
            ],
            [
              'US schedule',
              'NCCN: annual mammography from 30 years; consider annual breast MRI from 30 to 50 years.',
              [ 'nf1GeneReviews', 'nf1ClinGen' ]
            ],
            [
              'Age 50 years onward',
              'Annual mammography (NCCN, no stated stop); ERN GENTURIS returns to national population screening.',
              [ 'nf1GeneReviews', 'nf1ClinGen', 'nf1Ern' ]
            ],
            [
              'At result',
              'Teach breast self-awareness. No risk-reducing mastectomy for NF1 alone; consider it only with substantial additional risk such as strong family history.',
              [ 'nf1Ern', 'nf1ClinGen' ]
            ]
          ]
        },
        {
          title: 'Check blood pressure; test when indicated',
          decision: 'No routine biochemical screening.',
          actions: [
            [
              'Every visit',
              'Measure blood pressure. Treat essential hypertension as usual once secondary causes are considered.',
              [ 'nf1ClinGen', 'nf1GeneReviews' ]
            ],
            [
              'Unexplained raised blood pressure, or palpitations, sweating, headache',
              'Order plasma or urine metanephrines; consider renal artery stenosis (2%).',
              [ 'nf1Ern', 'nf1ClinGen' ]
            ],
            [ 'Planning pregnancy or pregnant', 'Order metanephrines.', [ 'nf1Ern' ] ],
            [
              'Before elective surgery under general anesthesia',
              'Consider metanephrines (weak recommendation).',
              [ 'nf1Ern' ]
            ]
          ]
        },
        {
          title: 'Review red flags every visit',
          decision: 'Teach the patient to report them early.',
          actions: [
            [
              'Neurofibroma that grows fast, hardens, or causes new persistent or night pain or a new deficit',
              'Urgent regional MRI and referral to an NF1 or sarcoma team; FDG PET-MRI or PET-CT if MPNST is suspected. No watchful waiting.',
              [ 'nf1Ern' ]
            ],
            [
              'New headache, seizures, focal deficit, or hypothalamic symptoms',
              'Brain MRI with contrast.',
              [ 'nf1Ern' ]
            ],
            [
              'Gastrointestinal bleeding, anemia, abdominal pain or mass, weight loss, or obstruction',
              'Investigate for GIST with abdominal MRI, or CT if MRI is not possible.',
              [ 'nf1Ern' ]
            ],
            [
              'Tender, cold-sensitive fingertip with severe paroxysmal pain',
              'Suspect a glomus tumor; refer to hand surgery for excision.',
              [ 'nf1Ern' ]
            ],
            [
              'Every visit',
              'Ask about mood, anxiety, coping, and pain; refer for psychological support when needed.',
              [ 'nf1Ern' ]
            ]
          ]
        },
        {
          title: 'Refer for expert NF1 assessment',
          decision: 'The NF1 team sets tumor imaging and treatment.',
          actions: [
            [
              'NF1 specialty clinic or clinical genetics',
              'Confirm the diagnosis, variant class, and mosaicism. Annual examination by a physician familiar with NF1 (GeneReviews; ClinGen AC124); ERN GENTURIS sets a minimum of every 3 years in adults.',
              [ 'nf1Ern', 'nf1GeneReviews', 'nf1ClinGen', 'nf1Koczkowska', 'nf1Forde' ]
            ],
            [
              'Whole-body MRI',
              'One study at the transition to adulthood measures internal plexiform burden; for an adult who never had one, ask the NF1 team. Repeat imaging is individualized, more often for high MPNST risk.',
              [ 'nf1Ern' ]
            ],
            [
              'Brain MRI',
              'Consider one with contrast at the transition to adulthood, then only for symptoms. Re-image an incidental glioma at 3 months, then at longer intervals if stable.',
              [ 'nf1Ern' ]
            ],
            [
              'Symptomatic or inoperable plexiform neurofibroma',
              'Surgery or a MEK inhibitor (selumetinib or mirdametinib), decided by the NF1 team.',
              [ 'nf1Ern', 'nf1GeneReviews' ]
            ],
            [
              'Eyes',
              'Regular ophthalmology review, less often than in childhood; promptly for new visual symptoms.',
              [ 'nf1GeneReviews', 'nf1Ern' ]
            ]
          ]
        },
        {
          title: 'Limit radiation; test the family',
          decision: 'Put these on the problem list.',
          actions: [
            [
              'Any radiotherapy plan',
              'Avoid radiotherapy where possible; it raises MPNST risk and is not indicated for low-grade glioma. Prefer MRI over CT.',
              [ 'nf1Ern', 'nf1ClinGen' ]
            ],
            [
              'Pregnancy',
              'Coordinate obstetric care with the NF1 clinic; neurofibromas can grow and hypertension needs careful evaluation.',
              [ 'nf1ClinGen' ]
            ],
            [
              'Family testing',
              'Each child has a 50% chance of inheriting it; about half of NF1 is de novo. A child’s severity cannot be predicted from the parent. Prenatal and preimplantation testing are possible.',
              [ 'nf1GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate blood pressure and red flags here; refer tumors to NF1 clinic.',
      summary: 'Yearly expert NF1 review; no breast screening for men.',
      steps: [
        {
          title: 'Check blood pressure; test when indicated',
          decision: 'No routine biochemical screening.',
          actions: [
            [
              'Every visit',
              'Measure blood pressure. Treat essential hypertension as usual once secondary causes are considered.',
              [ 'nf1ClinGen', 'nf1GeneReviews' ]
            ],
            [
              'Unexplained raised blood pressure, or palpitations, sweating, headache',
              'Order plasma or urine metanephrines; consider renal artery stenosis (2%).',
              [ 'nf1Ern', 'nf1ClinGen' ]
            ],
            [
              'Before elective surgery under general anesthesia',
              'Consider metanephrines (weak recommendation).',
              [ 'nf1Ern' ]
            ]
          ]
        },
        {
          title: 'Review red flags every visit',
          decision: 'Teach the patient to report them early.',
          actions: [
            [
              'Neurofibroma that grows fast, hardens, or causes new persistent or night pain or a new deficit',
              'Urgent regional MRI and referral to an NF1 or sarcoma team; FDG PET-MRI or PET-CT if MPNST is suspected. No watchful waiting.',
              [ 'nf1Ern' ]
            ],
            [
              'New headache, seizures, focal deficit, or hypothalamic symptoms',
              'Brain MRI with contrast.',
              [ 'nf1Ern' ]
            ],
            [
              'Gastrointestinal bleeding, anemia, abdominal pain or mass, weight loss, or obstruction',
              'Investigate for GIST with abdominal MRI, or CT if MRI is not possible.',
              [ 'nf1Ern' ]
            ],
            [
              'Tender, cold-sensitive fingertip with severe paroxysmal pain',
              'Suspect a glomus tumor; refer to hand surgery for excision.',
              [ 'nf1Ern' ]
            ],
            [
              'Every visit',
              'Ask about mood, anxiety, coping, and pain; refer for psychological support when needed.',
              [ 'nf1Ern' ]
            ]
          ]
        },
        {
          title: 'Refer for expert NF1 assessment',
          decision: 'The NF1 team sets tumor imaging and treatment.',
          actions: [
            [
              'NF1 specialty clinic or clinical genetics',
              'Confirm the diagnosis, variant class, and mosaicism. Annual examination by a physician familiar with NF1 (GeneReviews; ClinGen AC124); ERN GENTURIS sets a minimum of every 3 years in adults.',
              [ 'nf1Ern', 'nf1GeneReviews', 'nf1ClinGen', 'nf1Koczkowska', 'nf1Forde' ]
            ],
            [
              'Whole-body MRI',
              'One study at the transition to adulthood measures internal plexiform burden; for an adult who never had one, ask the NF1 team. Repeat imaging is individualized, more often for high MPNST risk.',
              [ 'nf1Ern' ]
            ],
            [
              'Brain MRI',
              'Consider one with contrast at the transition to adulthood, then only for symptoms. Re-image an incidental glioma at 3 months, then at longer intervals if stable.',
              [ 'nf1Ern' ]
            ],
            [
              'Symptomatic or inoperable plexiform neurofibroma',
              'Surgery or a MEK inhibitor (selumetinib or mirdametinib), decided by the NF1 team.',
              [ 'nf1Ern', 'nf1GeneReviews' ]
            ],
            [
              'Eyes',
              'Regular ophthalmology review, less often than in childhood; promptly for new visual symptoms.',
              [ 'nf1GeneReviews', 'nf1Ern' ]
            ]
          ]
        },
        {
          title: 'Limit radiation; test the family',
          decision: 'Put these on the problem list.',
          actions: [
            [
              'Any radiotherapy plan',
              'Avoid radiotherapy where possible; it raises MPNST risk and is not indicated for low-grade glioma. Prefer MRI over CT.',
              [ 'nf1Ern', 'nf1ClinGen' ]
            ],
            [ 'Breast lump or nipple change', 'Diagnostic assessment.', [ 'breastDiagnosis', 'nf1Ern' ] ],
            [
              'Family testing',
              'Each child has a 50% chance of inheriting it; about half of NF1 is de novo. A child’s severity cannot be predicted from the parent. Prenatal and preimplantation testing are possible.',
              [ 'nf1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'MPNST, GIST, pheochromocytoma, adult glioma, and glomus tumors have no routine screening; they are found through red flags, NF1 clinic review, and testing on indication.',
    sources: [ 'nf1Ern' ]
  },
  otherGuidance: {
    title: 'Other NF1-related care',
    items: [
      {
        name: 'Incidental GIST',
        text: 'Resect if larger than 2 cm or symptomatic. Under 2 cm and asymptomatic: abdominal MRI at least yearly for 5 years, then every 2 years.',
        sources: [ 'nf1Ern' ]
      },
      {
        name: 'Atypical neurofibromatous neoplasm (ANNUBP)',
        text: 'Resect when feasible; otherwise MRI at least every 6 months.',
        sources: [ 'nf1Ern' ]
      },
      {
        name: 'Pheochromocytoma',
        text: 'Surgery for symptomatic or biochemically active tumors, preferably cortical-sparing adrenalectomy; a second adrenal tumor can follow.',
        sources: [ 'nf1Ern' ]
      },
      {
        name: 'Bone health',
        text: 'Vitamin D and calcium for osteoporosis risk; bisphosphonates may help.',
        sources: [ 'nf1GeneReviews' ]
      },
      {
        name: 'Cutaneous neurofibromas',
        text: 'Remove for discomfort, or for appearance case by case, by surgery, laser, electrodesiccation, or radiofrequency ablation.',
        sources: [ 'nf1Ern' ]
      }
    ]
  },
  closingNote: 'After cancer, especially after radiotherapy, coordinate with oncology.',
  details: [
    {
      title: 'Severity',
      text: 'Life expectancy is 8–15 years shorter, mainly from malignancy and cardiovascular causes. Learning problems affect 30–60%, epilepsy 6–7%; chronic pain, fatigue, and visible tumors weigh on quality of life.',
      sources: [ 'nf1Ern', 'nf1ClinGen', 'nf1Acmg' ]
    },
    {
      title: 'Diagnosis',
      text: 'Two characteristic features, or one plus a pathogenic NF1 variant. An adult panel result without café au lait macules, freckling, or neurofibromas needs careful examination and genetics review; penetrance is near complete after childhood.',
      sources: [ 'nf1GeneReviews', 'nf1ClinGen' ]
    },
    {
      title: 'Variant type',
      text: 'Missense at codons 844–848 (162 people): more plexiform and symptomatic spinal neurofibromas, optic gliomas, skeletal problems, and malignancy. p.Met992del (41 people): café au lait macules and freckling but almost no neurofibromas or gliomas; learning difficulty 46%.',
      sources: [ 'nf1Koczkowska', 'nf1Forde', 'nf1Ern' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'MPNST: urgent complete resection when possible; chemotherapy may help some. Decisions, including radiotherapy, belong to an experienced multidisciplinary team.',
      sources: [ 'nf1Ern', 'nf1GeneReviews', 'nf1UusitaloBreast' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No separate condition is established. A report of two NF1 variants needs clinical genetics review before management changes.',
    sources: [ 'nf1GeneReviews' ]
  },
  notes: [
    'Surveillance follows the ERN GENTURIS NF1 tumour surveillance guideline (Carton et al., eClinicalMedicine 2023), read in full. The US breast schedule is the NCCN recommendation as summarized in GeneReviews (Friedman, revised April 2025) and ClinGen AC124; the primary NCCN document was not accessed, and GeneReviews was read as its summary through Europe PMC because the NCBI full text was behind a bot check.',
    'International guidance differs on breast screening: ERN GENTURIS prefers annual MRI from 30 to 50 years and avoids mammography where MRI is available, while the NCCN schedule starts annual mammography at 30 years and considers MRI from 30 to 50 years. ClinGen AC124 (literature search 2017) is under revision. The ACMG adult NF1 care resource (Stewart 2018) was read as its abstract only.',
    'Lifetime figures are cumulative over life in clinically diagnosed cohorts, not remaining risk at the patient’s current age, and may overstate risk for an adult found by panel testing with few features or a mild variant class.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'nf1Ern', 'nf1GeneReviews', 'nf1ClinGen', 'nf1Acmg' ],
  sources: {
    nf1Ern: {
      title: 'ERN GENTURIS tumour surveillance guidelines for individuals with neurofibromatosis type 1',
      label: 'Carton et al. · eClinicalMedicine 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9845795/',
      type: 'European guideline',
      note: 'Adult surveillance intervals, breast MRI from 30 to 50 years, MPNST high-risk groups and red flags, pheochromocytoma testing indications, GIST and glomus tumor management, radiotherapy avoidance, and risk figures.'
    },
    nf1GeneReviews: {
      title: 'Neurofibromatosis 1',
      label: 'GeneReviews · NF1',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1109/',
      type: 'Clinical reference · revised April 2025',
      note: 'Summary only, read through Europe PMC: diagnosis, NCCN-based breast schedule, surveillance, MEK inhibitors, bone health, and inheritance.'
    },
    nf1ClinGen: {
      title: 'Neurofibromatosis type 1: adult actionability summary report AC124',
      label: 'ClinGen AC124 · v1.2.2',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC124',
      type: 'Clinical actionability report · literature search 2017, under revision',
      note: 'Feature frequencies, breast cancer relative risks, NCCN breast schedule as of 2016, blood pressure and pregnancy advice, and radiotherapy contraindication.'
    },
    nf1Uusitalo2016: {
      title: 'Distinctive cancer associations in patients with neurofibromatosis type 1',
      label: 'Uusitalo et al. · J Clin Oncol 2016',
      url: 'https://doi.org/10.1200/JCO.2015.65.3576',
      type: 'Population cohort, 1,404 patients (abstract read)',
      note: 'Standardized incidence ratios for MPNST and CNS tumors in Finland; lifetime cancer risk as cited by ERN GENTURIS.'
    },
    nf1UusitaloBreast: {
      title: 'Breast cancer in neurofibromatosis type 1: overrepresentation of unfavourable prognostic factors',
      label: 'Uusitalo et al. · Br J Cancer 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5243991/',
      type: 'Population cohort',
      note: 'Cumulative breast cancer risk 18.0% by age 85 years, age-band SIRs, receptor status, and survival.'
    },
    nf1Sharif: {
      title: 'Women with neurofibromatosis 1 are at a moderately increased risk of developing breast cancer and should be considered for early screening',
      label: 'Sharif et al. · J Med Genet 2007',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2597938/',
      type: 'Population-based cohort',
      note: '304 women in northwest England: cumulative risk 8.4% by age 50 years; SIR 3.5 overall, 4.9 under 50 years.'
    },
    nf1EvansMpnst: {
      title: 'Malignant peripheral nerve sheath tumours in neurofibromatosis 1',
      label: 'Evans et al. · J Med Genet 2002',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1735122/',
      type: 'Regional register study',
      note: 'Lifetime MPNST risk 8–13%, median age 26 years, 5-year survival 21%.'
    },
    nf1Koczkowska: {
      title: 'Genotype-phenotype correlation in NF1: evidence for a more severe phenotype associated with missense mutations affecting NF1 codons 844-848',
      label: 'Koczkowska et al. · Am J Hum Genet 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5777934/',
      type: 'Genotype-phenotype cohort',
      note: '162 people with codon 844–848 missense variants; also notes the mild p.Arg1809 and p.Met992del forms.'
    },
    nf1Forde: {
      title: 'Natural history of NF1 c.2970_2972del p.(Met992del): confirmation of a low risk of complications in a longitudinal study',
      label: 'Forde et al. · Eur J Hum Genet 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8904810/',
      type: 'Longitudinal cohort',
      note: '41 people with p.Met992del: almost no neurofibromas or gliomas; learning disability in 46%.'
    },
    nf1Acmg: {
      title: 'Care of adults with neurofibromatosis type 1: a clinical practice resource of the American College of Medical Genetics and Genomics',
      label: 'Stewart et al. · ACMG 2018',
      url: 'https://doi.org/10.1038/gim.2018.28',
      type: 'Clinical practice resource (abstract read)',
      note: 'Life expectancy reduced 8–15 years from malignancy and cardiovascular causes; care coordination with a specialized NF1 clinic.'
    }
  }
};
