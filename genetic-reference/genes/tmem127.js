
export default {
  symbol: 'TMEM127',
  meta: {
    full: 'Transmembrane protein 127',
    sub: 'Hereditary pheochromocytoma',
    tags: 'pheochromocytoma paraganglioma PPGL adrenal bilateral metanephrines catecholamine hypertension renal cell carcinoma kidney cortical-sparing adrenalectomy'
  },
  genotype: 'Heterozygous',
  summary: 'TMEM127 variants predispose to pheochromocytoma, sometimes bilateral, usually diagnosed in mid-adulthood and rarely metastatic. Paraganglioma and kidney cancer are reported but uncommon.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'risk', label: 'Penetrance by age 40 (%)' },
      { key: 'meta', label: 'Metastatic disease among affected (%)' }
    ],
    rows: [
      {
        id: 'ppgl',
        name: 'Pheochromocytoma or paraganglioma (any)',
        women: { risk: '41% (mostly probands)', meta: '<5%', preliminary: true },
        men: { risk: '41% (mostly probands)', meta: '<5%', preliminary: true }
      },
      {
        id: 'bilateral',
        name: 'Pheochromocytoma in both adrenal glands',
        women: { risk: 'Not available', meta: 'Not available' },
        men: { risk: 'Not available', meta: 'Not available' }
      },
      {
        id: 'pgl',
        name: 'Paraganglioma, including head and neck',
        women: { risk: 'Not available', meta: 'Not available' },
        men: { risk: 'Not available', meta: 'Not available' }
      },
      {
        id: 'rcc',
        name: 'Kidney cancer (renal cell carcinoma)',
        women: { risk: 'Not established', meta: 'Not established', preliminary: true },
        men: { risk: 'Not established', meta: 'Not established', preliminary: true }
      }
    ],
    note: 'All rows pool both sexes. Penetrance from 29 carriers, 20 of them probands; risk for a carrier found by panel or cascade testing is lower and not established. † Preliminary: few carriers, or causal link unconfirmed.'
  },
  riskDetails: {
    notes: [
      'The 41% includes probands and likely overstates risk for relatives found by cascade testing; estimates have fallen as more unselected carriers are studied. Women outnumbered men among index patients (76 versus 34), likely reflecting who is tested.'
    ],
    sections: [
      {
        title: 'Pheochromocytoma or paraganglioma (any)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 41% by age 40 years (95% CI 20–57%) in 29 carriers, 20 of them index patients with tumors; in the 9 relatives, 33% (95% CI 0–70%), not significantly different given the small numbers. Risk for a carrier found by panel or cascade testing is lower and not established. ClinGen (more than 70 carriers): same 41%, metastatic under 5%, median age at first tumor 45 years (range 21–84 years). Metastatic in 2.8% of 110 index patients; malignant in 3 of 29 registry carriers (10%). Mostly epinephrine-producing, alone or with norepinephrine (82%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 41% by age 40 years (95% CI 20–57%) in 29 carriers, 20 of them index patients with tumors; in the 9 relatives, 33% (95% CI 0–70%), not significantly different given the small numbers. Risk for a carrier found by panel or cascade testing is lower and not established. ClinGen (more than 70 carriers): same 41%, metastatic under 5%, median age at first tumor 45 years (range 21–84 years). Metastatic in 2.8% of 110 index patients; malignant in 3 of 29 registry carriers (10%). Mostly epinephrine-producing, alone or with norepinephrine (82%).'
          }
        ],
        sources: [ 'tmem127Bausch', 'tmem127Clingen', 'tmem127ArmaizPena' ]
      },
      {
        title: 'Pheochromocytoma in both adrenal glands',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10 of 27 carriers, mostly probands (37%); ClinGen: about 40%. Multiple tumors in one third of index patients.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10 of 27 carriers, mostly probands (37%); ClinGen: about 40%. Multiple tumors in one third of index patients.'
          }
        ],
        sources: [ 'tmem127Bausch', 'tmem127Clingen', 'tmem127ArmaizPena' ]
      },
      {
        title: 'Paraganglioma, including head and neck',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 9% of 110 index patients. Head and neck paraganglioma in 6 of 27 carriers, mostly probands (22%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 9% of 110 index patients. Head and neck paraganglioma in 6 of 27 carriers, mostly probands (22%).'
          }
        ],
        sources: [ 'tmem127ArmaizPena', 'tmem127Bausch' ]
      },
      {
        title: 'Kidney cancer (renal cell carcinoma)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 6 of 110 index patients (5.4%), alone or with pheochromocytoma; causal link unconfirmed.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 6 of 110 index patients (5.4%), alone or with pheochromocytoma; causal link unconfirmed.'
          }
        ],
        sources: [ 'tmem127ArmaizPena', 'tmem127Clingen' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run annual metanephrines here; refer imaging and tumors to a pheochromocytoma center.',
      summary: 'Blood pressure yearly now; from age 21 years, or earlier if a relative was diagnosed young, annual metanephrines and MRI every 2 years.',
      steps: [
        {
          title: 'Run the annual check',
          decision: 'Follows ClinGen AC150.',
          actions: [
            [
              'From diagnosis, every year',
              'Blood pressure and symptom review: headaches, sweating, palpitations, pallor, anxiety spells, new or labile hypertension.',
              [ 'tmem127Clingen' ]
            ],
            [
              'Age 21 years onward, every year',
              'Plasma free metanephrines or 24-hour urine fractionated metanephrines.',
              [ 'tmem127Clingen' ]
            ],
            [
              'Relative diagnosed before age 26 years, or a child in the family',
              'Discuss an earlier start with the specialist. Swedish guideline: start 5 years before the earliest diagnosis in the family. A laboratory summary of NCCN, AACR and international consensus guidance: clinical and biochemical screening from 10–15 years, whole-body MRI from 10–21 years every 2–3 years.',
              [ 'tmem127Muth', 'tmem127Myriad' ]
            ],
            [ 'Before surgery or anesthesia', 'Check metanephrines first.', [ 'tmem127Clingen' ] ],
            [
              'Planning a pregnancy',
              'Complete screening before conception; a secreting tumor in pregnancy raises the risk of pre-eclampsia, cardiac complications, and fetal loss.',
              [ 'tmem127Clingen' ]
            ]
          ]
        },
        {
          title: 'Arrange imaging with a specialist',
          decision: 'MRI limits lifetime radiation.',
          actions: [
            [
              'Age 21 years onward, every 2 years',
              'Whole-body MRI with dedicated neck MRI.',
              [ 'tmem127Clingen' ]
            ],
            [
              'First adult screen',
              'ClinGen AC150 advises MRI combined with a functional scan (PET-CT) for the initial screen; later rounds use MRI alone.',
              [ 'tmem127Clingen' ]
            ],
            [
              'Raised metanephrines or tumor on imaging',
              'Refer to an experienced pheochromocytoma team for surgery with specialist perioperative preparation; consider cortical-sparing adrenalectomy, since tumors can be bilateral.',
              [ 'tmem127Clingen', 'tmem127Bausch' ]
            ],
            [
              'Kidney mass',
              'Refer to urology: partial nephrectomy for smaller, less aggressive tumors; radical for larger, more aggressive ones.',
              [ 'tmem127Clingen' ]
            ]
          ]
        },
        {
          title: 'Plan later life and family testing',
          decision: 'Test children in time for the start age chosen.',
          actions: [
            [
              'Older carrier never affected',
              'Discuss spacing with the specialist: one guideline screens every 5 years after 70 years and stops at 80 years; another allows imaging every 2–3 years without annual tests if never abnormal.',
              [ 'tmem127Clingen' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to adult relatives, and to children in time for the surveillance start age chosen. Each child has a 50% chance of inheriting it.',
              [ 'tmem127Clingen', 'tmem127Muth' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run annual metanephrines here; refer imaging and tumors to a pheochromocytoma center.',
      summary: 'Blood pressure yearly now; from age 21 years, or earlier if a relative was diagnosed young, annual metanephrines and MRI every 2 years.',
      steps: [
        {
          title: 'Run the annual check',
          decision: 'Follows ClinGen AC150.',
          actions: [
            [
              'From diagnosis, every year',
              'Blood pressure and symptom review: headaches, sweating, palpitations, pallor, anxiety spells, new or labile hypertension.',
              [ 'tmem127Clingen' ]
            ],
            [
              'Age 21 years onward, every year',
              'Plasma free metanephrines or 24-hour urine fractionated metanephrines.',
              [ 'tmem127Clingen' ]
            ],
            [
              'Relative diagnosed before age 26 years, or a child in the family',
              'Discuss an earlier start with the specialist. Swedish guideline: start 5 years before the earliest diagnosis in the family. A laboratory summary of NCCN, AACR and international consensus guidance: clinical and biochemical screening from 10–15 years, whole-body MRI from 10–21 years every 2–3 years.',
              [ 'tmem127Muth', 'tmem127Myriad' ]
            ],
            [ 'Before surgery or anesthesia', 'Check metanephrines first.', [ 'tmem127Clingen' ] ]
          ]
        },
        {
          title: 'Arrange imaging with a specialist',
          decision: 'MRI limits lifetime radiation.',
          actions: [
            [
              'Age 21 years onward, every 2 years',
              'Whole-body MRI with dedicated neck MRI.',
              [ 'tmem127Clingen' ]
            ],
            [
              'First adult screen',
              'ClinGen AC150 advises MRI combined with a functional scan (PET-CT) for the initial screen; later rounds use MRI alone.',
              [ 'tmem127Clingen' ]
            ],
            [
              'Raised metanephrines or tumor on imaging',
              'Refer to an experienced pheochromocytoma team for surgery with specialist perioperative preparation; consider cortical-sparing adrenalectomy, since tumors can be bilateral.',
              [ 'tmem127Clingen', 'tmem127Bausch' ]
            ],
            [
              'Kidney mass',
              'Refer to urology: partial nephrectomy for smaller, less aggressive tumors; radical for larger, more aggressive ones.',
              [ 'tmem127Clingen' ]
            ]
          ]
        },
        {
          title: 'Plan later life and family testing',
          decision: 'Test children in time for the start age chosen.',
          actions: [
            [
              'Older carrier never affected',
              'Discuss spacing with the specialist: one guideline screens every 5 years after 70 years and stops at 80 years; another allows imaging every 2–3 years without annual tests if never abnormal.',
              [ 'tmem127Clingen' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to adult relatives, and to children in time for the surveillance start age chosen. Each child has a 50% chance of inheriting it.',
              [ 'tmem127Clingen', 'tmem127Muth' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No TMEM127-specific kidney cancer screening is established; the kidneys lie within the whole-body MRI field.',
    sources: [ 'tmem127Clingen' ]
  },
  otherGuidance: null,
  closingNote: 'After a pheochromocytoma, coordinate with the endocrine surgery team; remaining adrenal tissue still needs surveillance.',
  details: [
    {
      title: 'Severity',
      text: 'Tumors often resemble sporadic, non-metastatic pheochromocytoma and are curable by surgery. An unrecognized secreting tumor is dangerous in surgery and pregnancy. With metastases, about 50% survive 5 years.',
      sources: [ 'tmem127ArmaizPena', 'tmem127Clingen' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive; about 5% of hereditary cases. ClinGen actionability: Limited for adults and children (2026), reflecting low penetrance estimates and weak evidence; surveillance is still recommended by AC150, NCCN, and the Swedish guideline. Actionability scoring rates likelihood of disease low, with poor evidence. Most variants are seen once; a four-group classification helps judge pathogenicity.',
      sources: [ 'tmem127Clingen', 'tmem127ClingenGene', 'tmem127Muth', 'tmem127Myriad', 'tmem127ArmaizPena' ]
    },
    {
      title: 'Treatment if a tumor develops',
      text: 'Surgery at an experienced center. After removing a secreting tumor, blood pressure instability and hypoglycemia can occur; severe hypoglycemia in 13%, usually 2–4.5 hours after resection.',
      sources: [ 'tmem127Clingen' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No condition from two affected copies, and no separate pathway, is described in the guidelines and cohorts cited here. Refer to clinical genetics for interpretation.',
    sources: [ 'tmem127Clingen' ]
  },
  notes: [
    'The surveillance ages and intervals follow ClinGen Adult Actionability report AC150, version 2.0.0 released October 22, 2026, which takes start ages from the most recent guideline it reviewed (the 2025 AACR pediatric update). That guideline, the NCCN Neuroendocrine and Adrenal Tumors guideline, and the GeneReviews chapter were not independently accessed: NCCN needs a login, the AACR paper was paywalled, and NCBI Bookshelf returned a bot check.',
    'Guidance differs on start age. The 2021 international consensus on asymptomatic SDHx carriers does not cover TMEM127. The Swedish guideline (Muth et al., 2019) starts surveillance 5 years before the earliest age of onset in the family; only its abstract was read. A commercial laboratory summary (Myriad) of NCCN version 1.2026 with AACR and consensus guidance gives start ages of 10–21 years; the plan offers it and the Swedish rule as earlier-start options, not as the default schedule.',
    'Penetrance comes from a small cohort that includes probands. Figures are cumulative by the stated age, not remaining risk at the patient’s current age. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tmem127Clingen', 'tmem127Muth' ],
  sources: {
    tmem127Clingen: {
      title: 'Hereditary paraganglioma-pheochromocytoma syndromes: adult actionability summary report AC150',
      label: 'ClinGen AC150 v2.0.0 · 2026',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC150',
      type: 'Evidence synthesis · Released October 22, 2026',
      note: 'TMEM127 penetrance, metastatic rate, renal cancer association, and surveillance ages and intervals drawn from the most recent guidelines, including the 2025 AACR pediatric update and NCCN.'
    },
    tmem127Bausch: {
      title: 'Clinical characterization of the pheochromocytoma and paraganglioma susceptibility genes SDHA, TMEM127, MAX, and SDHAF2 for gene-informed prevention',
      label: 'Bausch et al. · JAMA Oncology 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5824290/',
      type: 'International registry study',
      note: '29 TMEM127 carriers: penetrance 41% by age 40 years (95% CI 20–57%), tumor sites, and the case for adrenal-sparing surgery.'
    },
    tmem127ArmaizPena: {
      title: 'Genotype-phenotype features of germline variants of the TMEM127 pheochromocytoma susceptibility gene: a 10-year update',
      label: 'Armaiz-Pena et al. · JCEM 2021',
      url: 'https://pubmed.ncbi.nlm.nih.gov/33051659/',
      type: 'Registry and literature cohort · abstract read',
      note: '110 index patients: mean age 45 years, pheochromocytoma 85.5%, paraganglioma 9%, renal cell carcinoma 5.4%, metastatic disease 2.8%.'
    },
    tmem127ClingenGene: {
      title: 'TMEM127 gene curation summary',
      label: 'ClinGen gene page · 2026',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:26038',
      type: 'Curation summary',
      note: 'Adult and Pediatric Limited Actionability for hereditary pheochromocytoma-paraganglioma (03/05/2026); gene-disease validity Definitive; haploinsufficiency score 3.'
    },
    tmem127Myriad: {
      title: 'TMEM127 gene results: management summary',
      label: 'Myriad summary of NCCN v1.2026',
      url: 'https://myriad.com/gene-results/TMEM127/1/',
      type: 'Laboratory summary of guidelines',
      note: 'Summarizes NCCN Neuroendocrine and Adrenal Tumors v1.2026 with AACR and international consensus: clinical monitoring and biochemistry from 10–15 years, whole-body MRI from 10–21 years every 2–3 years. Not attributed row by row to NCCN.'
    },
    tmem127Muth: {
      title: 'Genetic testing and surveillance guidelines in hereditary pheochromocytoma and paraganglioma',
      label: 'Muth et al. · J Intern Med 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30536464/',
      type: 'Swedish national guideline · abstract read',
      note: 'Carrier testing of relatives and surveillance with annual biochemistry and whole-body MRI every 2 years.'
    }
  }
};
