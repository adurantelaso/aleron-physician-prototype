
export default {
  symbol: 'MAX',
  meta: {
    full: 'MYC associated factor X',
    sub: 'Hereditary pheochromocytoma',
    tags: 'pheochromocytoma paraganglioma PPGL adrenal bilateral normetanephrine metanephrines catecholamine hypertension cortical-sparing adrenalectomy paternal imprinting'
  },
  genotype: 'Heterozygous',
  summary: 'MAX variants predispose to pheochromocytoma, often bilateral, and less often to paraganglioma. Tumors usually appear in the 30s, secrete norepinephrine, and arise mainly after paternal transmission.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'risk', label: 'Penetrance by age 40 years (%)' },
      { key: 'meta', label: 'Metastatic disease among affected (%)' }
    ],
    rows: [
      {
        id: 'ppgl',
        name: 'Pheochromocytoma or paraganglioma (any)',
        women: { risk: '73%', meta: '10–25%', preliminary: true },
        men: { risk: '73%', meta: '10–25%', preliminary: true }
      },
      {
        id: 'bilateral',
        name: 'Bilateral pheochromocytoma',
        women: { risk: 'Not available', meta: 'Not available' },
        men: { risk: 'Not available', meta: 'Not available' }
      },
      {
        id: 'extra-adrenal',
        name: 'Chest or abdominal paraganglioma',
        women: { risk: 'Not available', meta: 'Not available' },
        men: { risk: 'Not available', meta: 'Not available' }
      }
    ],
    note: 'Small, mostly proband cohort; sexes pooled. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Penetrance rests on 11 carriers, 8 of them probands, and likely overstates risk for relatives found by cascade testing. Sexes pooled; no odds ratio published.'
    ],
    sections: [
      {
        title: 'Pheochromocytoma or paraganglioma (any)',
        rows: [
          {
            label: 'Women',
            text: '73% by age 40 years (95% CI 28–90%; sexes pooled) in 11 registry carriers: 8 probands and 3 relatives. A carrier found by screening, without affected relatives, likely has a lower risk; no estimate for unselected carriers is established. ClinGen, across more than 140 reported carriers, repeats 73% by age 40 years, with median age at first tumor 33–36 years (range 13–58 years). ClinGen gives two metastatic figures, 10% in its penetrance summary and 25% in its disease narrative, without reconciling them; the underlying series each include fewer than 25 affected people. In the 2012 multicentre series, 2 index patients (10.5%) developed metastases; the percentage implies about 19 patients with follow-up, not all 23. Rare after maternal transmission.'
          },
          {
            label: 'Men',
            text: '73% by age 40 years (95% CI 28–90%; sexes pooled) in 11 registry carriers: 8 probands and 3 relatives. A carrier found by screening, without affected relatives, likely has a lower risk; no estimate for unselected carriers is established. ClinGen, across more than 140 reported carriers, repeats 73% by age 40 years, with median age at first tumor 33–36 years (range 13–58 years). ClinGen gives two metastatic figures, 10% in its penetrance summary and 25% in its disease narrative, without reconciling them; the underlying series each include fewer than 25 affected people. In the 2012 multicentre series, 2 index patients (10.5%) developed metastases; the percentage implies about 19 patients with follow-up, not all 23. Rare after maternal transmission.'
          }
        ],
        sources: [ 'maxBausch', 'maxClingen', 'maxBurnichon' ]
      },
      {
        title: 'Bilateral pheochromocytoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Carrier risk not available. Bilateral in 8 of 11 affected carriers (73%); about 60% present bilateral. 23 index patients: all adrenal, 13 bilateral or multiple within one gland. Normetanephrine predominant; metanephrine normal or slightly raised.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Carrier risk not available. Bilateral in 8 of 11 affected carriers (73%); about 60% present bilateral. 23 index patients: all adrenal, 13 bilateral or multiple within one gland. Normetanephrine predominant; metanephrine normal or slightly raised.'
          }
        ],
        sources: [ 'maxBausch', 'maxClingen', 'maxBurnichon' ]
      },
      {
        title: 'Chest or abdominal paraganglioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Lifetime carrier risk not available. In the registry, 1 of 11 carriers (9%, 95% CI 1–43%) had an extra-adrenal retroperitoneal or pelvic paraganglioma. In the 2012 multicentre series, 15.8% of index patients with follow-up (about 19 patients) developed additional chest or abdominal tumors, usually after a first pheochromocytoma. No head and neck paragangliomas in registry carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Lifetime carrier risk not available. In the registry, 1 of 11 carriers (9%, 95% CI 1–43%) had an extra-adrenal retroperitoneal or pelvic paraganglioma. In the 2012 multicentre series, 15.8% of index patients with follow-up (about 19 patients) developed additional chest or abdominal tumors, usually after a first pheochromocytoma. No head and neck paragangliomas in registry carriers.'
          }
        ],
        sources: [ 'maxBurnichon', 'maxClingen', 'maxBausch' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run annual checks here; refer imaging and tumors to a specialist center.',
      summary: 'Annual blood pressure and metanephrines; MRI every 2 years.',
      steps: [
        {
          title: 'Run the annual check',
          decision: 'In an adult, start now.',
          actions: [
            [
              'Age 10 years onward, yearly',
              'Check blood pressure and ask about headaches, sweating, palpitations, pallor, anxiety spells, and new or labile hypertension.',
              [ 'maxClingen' ]
            ],
            [
              'Age 10 years onward, yearly',
              'Order plasma free or 24-hour urine fractionated metanephrines, including normetanephrine.',
              [ 'maxClingen', 'maxBurnichon' ]
            ],
            [ 'Before surgery or anesthesia', 'Check metanephrines first.', [ 'maxClingen' ] ],
            [
              'Raised metanephrines or a suspected tumor',
              'Until the specialist center has assessed the patient, avoid beta-blockers before alpha-blockade, metoclopramide, and high-dose glucocorticoids, which can precipitate a catecholamine crisis.',
              [ 'maxEndo' ]
            ],
            [
              'Planning a pregnancy',
              'Complete screening before conception; a secreting tumor in pregnancy raises the risk of pre-eclampsia, cardiac complications, and fetal loss.',
              [ 'maxClingen' ]
            ]
          ]
        },
        {
          title: 'Arrange specialist imaging',
          decision: 'MRI limits lifetime radiation.',
          actions: [
            [
              'Age 15 years onward, every 2 years',
              'Whole-body MRI with dedicated neck MRI at the same session.',
              [ 'maxClingen' ]
            ],
            [
              'First adult screen',
              'The specialist may add one functional scan such as PET-CT.',
              [ 'maxClingen' ]
            ],
            [
              'Raised metanephrines or a tumor on imaging',
              'Refer to a multidisciplinary pheochromocytoma center for surgery with specialist perioperative preparation. Consider cortical-sparing adrenalectomy, since tumors are often bilateral.',
              [ 'maxClingen', 'maxBausch' ]
            ]
          ]
        },
        {
          title: 'Adjust for origin, age, family',
          decision: 'Parent of origin changes tumor risk, not transmission risk.',
          actions: [
            [
              'Variant inherited from the mother',
              'Tumors are rare, but the schedule still applies; agree any change with clinical genetics.',
              [ 'maxClingen' ]
            ],
            [
              'Older carrier, never a tumor',
              'Discuss spacing with the specialist. One guideline spaces screening to every 5 years after age 70 years and stops at 80 years; another allows imaging every 2–3 years without annual tests if results have always been normal.',
              [ 'maxClingen' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives. Time a child’s test to the age surveillance would start: 10 years on this schedule, or 5 years before the earliest onset in the family under the Swedish guideline. Her children would inherit the variant from their mother, so discuss timing with clinical genetics. Each child has a 50% chance of inheriting the variant.',
              [ 'maxMuth', 'maxClingen' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run annual checks here; refer imaging and tumors to a specialist center.',
      summary: 'Annual blood pressure and metanephrines; MRI every 2 years.',
      steps: [
        {
          title: 'Run the annual check',
          decision: 'In an adult, start now.',
          actions: [
            [
              'Age 10 years onward, yearly',
              'Check blood pressure and ask about headaches, sweating, palpitations, pallor, anxiety spells, and new or labile hypertension.',
              [ 'maxClingen' ]
            ],
            [
              'Age 10 years onward, yearly',
              'Order plasma free or 24-hour urine fractionated metanephrines, including normetanephrine.',
              [ 'maxClingen', 'maxBurnichon' ]
            ],
            [ 'Before surgery or anesthesia', 'Check metanephrines first.', [ 'maxClingen' ] ],
            [
              'Raised metanephrines or a suspected tumor',
              'Until the specialist center has assessed the patient, avoid beta-blockers before alpha-blockade, metoclopramide, and high-dose glucocorticoids, which can precipitate a catecholamine crisis.',
              [ 'maxEndo' ]
            ]
          ]
        },
        {
          title: 'Arrange specialist imaging',
          decision: 'MRI limits lifetime radiation.',
          actions: [
            [
              'Age 15 years onward, every 2 years',
              'Whole-body MRI with dedicated neck MRI at the same session.',
              [ 'maxClingen' ]
            ],
            [
              'First adult screen',
              'The specialist may add one functional scan such as PET-CT.',
              [ 'maxClingen' ]
            ],
            [
              'Raised metanephrines or a tumor on imaging',
              'Refer to a multidisciplinary pheochromocytoma center for surgery with specialist perioperative preparation. Consider cortical-sparing adrenalectomy, since tumors are often bilateral.',
              [ 'maxClingen', 'maxBausch' ]
            ]
          ]
        },
        {
          title: 'Adjust for origin, age, family',
          decision: 'Parent of origin changes tumor risk, not transmission risk.',
          actions: [
            [
              'Variant inherited from the mother',
              'Tumors are rare, but the schedule still applies; agree any change with clinical genetics.',
              [ 'maxClingen' ]
            ],
            [
              'Older carrier, never a tumor',
              'Discuss spacing with the specialist. One guideline spaces screening to every 5 years after age 70 years and stops at 80 years; another allows imaging every 2–3 years without annual tests if results have always been normal.',
              [ 'maxClingen' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives. Time a child’s test to the age surveillance would start: 10 years on this schedule, or 5 years before the earliest onset in the family under the Swedish guideline. Each child has a 50% chance of inheriting the variant.',
              [ 'maxMuth', 'maxClingen' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'After a pheochromocytoma, coordinate with endocrine surgery; remaining adrenal tissue still needs surveillance.',
  details: [
    {
      title: 'Severity',
      text: 'An unrecognized secreting tumor is dangerous in surgery and pregnancy. Non-metastatic tumors are curable by surgery; with metastases, about 50% survive 5 years.',
      sources: [ 'maxClingen' ]
    },
    {
      title: 'Association evidence',
      text: 'The ClinGen Hereditary Cancer expert panel classified MAX and hereditary pheochromocytoma-paraganglioma as definitive, autosomal dominant (June 2021). MAX accounts for about 4% of hereditary cases and 1.12% of patients without a variant in other known genes.',
      sources: [ 'maxValidity', 'maxClingen', 'maxBurnichon' ]
    },
    {
      title: 'Treatment if a tumor develops',
      text: 'Surgery at an experienced center first. After removal, watch for blood pressure instability and hypoglycemia; severe hypoglycemia in 13%, usually 2–4.5 hours after resection. Cortical-sparing surgery leaves tissue that needs surveillance.',
      sources: [ 'maxClingen', 'maxBausch' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No condition or management pathway for biallelic MAX variants is described in the sources reviewed. Refer to clinical genetics.',
    sources: [ 'maxClingen' ]
  },
  notes: [
    'The surveillance ages and intervals follow ClinGen Adult Actionability report AC150, version 2.0.0 released October 22, 2026, which takes start ages from the most recent guideline it reviewed (the 2025 AACR pediatric update). That guideline, the NCCN Neuroendocrine and Adrenal Tumors guideline, and the GeneReviews chapter were not independently accessed: NCCN needs a login, the AACR paper was paywalled, and NCBI Bookshelf returned a bot check.',
    'The 2021 international consensus on asymptomatic SDHx carriers does not cover MAX. The Swedish guideline (Muth et al., 2019) recommends annual methoxy-catecholamines and whole-body MRI every 2 years, starting 5 years before the earliest age of onset in the family; only its abstract was read.',
    'Penetrance comes from a small cohort that includes probands. Figures are cumulative by the stated age, not remaining risk at the patient’s current age. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'maxClingen', 'maxMuth' ],
  sources: {
    maxClingen: {
      title: 'Hereditary paraganglioma-pheochromocytoma syndromes: adult actionability summary report AC150',
      label: 'ClinGen AC150 v2.0.0 · 2026',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC150',
      type: 'Evidence synthesis · Released October 22, 2026',
      note: 'MAX penetrance, metastatic rate, parent-of-origin effect, and surveillance ages and intervals drawn from the most recent guidelines, including the 2025 AACR pediatric update and NCCN.'
    },
    maxBausch: {
      title: 'Clinical characterization of the pheochromocytoma and paraganglioma susceptibility genes SDHA, TMEM127, MAX, and SDHAF2 for gene-informed prevention',
      label: 'Bausch et al. · JAMA Oncology 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5824290/',
      type: 'International registry study',
      note: '11 MAX carriers: penetrance 73% by age 40 years (95% CI 28–90%), adrenal and bilateral tumor frequency, and the case for adrenal-sparing surgery.'
    },
    maxBurnichon: {
      title: 'MAX mutations cause hereditary and sporadic pheochromocytoma and paraganglioma',
      label: 'Burnichon et al. · Clin Cancer Res 2012',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22452945/',
      type: 'Multicentre case series · abstract read',
      note: '1,694 patients sequenced; 23 MAX index patients, all with adrenal tumors, 10.5% metastatic, normetanephrine-predominant secretion.'
    },
    maxValidity: {
      title: 'MAX and hereditary pheochromocytoma-paraganglioma: gene-disease validity curation',
      label: 'ClinGen gene-disease validity · 2021',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_f3ae9a06-6429-4b4b-b008-e1454511d5be-2021-06-16T144632.357Z',
      type: 'Expert panel curation · Hereditary Cancer GCEP',
      note: 'Definitive, autosomal dominant; classified June 16, 2021.'
    },
    maxEndo: {
      title: 'Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline',
      label: 'Lenders et al. · J Clin Endocrinol Metab 2014',
      url: 'https://academic.oup.com/jcem/article/99/6/1915/2537399',
      type: 'Clinical practice guideline',
      note: 'Table 2 lists drugs that can precipitate a crisis: beta-blockers without alpha-blockade, dopamine D2 antagonists such as metoclopramide, and corticosteroids. General pheochromocytoma guidance, not MAX-specific.'
    },
    maxMuth: {
      title: 'Genetic testing and surveillance guidelines in hereditary pheochromocytoma and paraganglioma',
      label: 'Muth et al. · J Intern Med 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30536464/',
      type: 'Swedish national guideline · abstract read',
      note: 'Carrier testing of relatives and surveillance with annual biochemistry and whole-body MRI every 2 years.'
    }
  }
};
