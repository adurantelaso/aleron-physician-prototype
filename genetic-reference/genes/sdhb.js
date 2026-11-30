/* SDHB: hereditary paraganglioma-pheochromocytoma record, built October 2026. */
export default {
  symbol: 'SDHB',
  meta: {
    full: 'succinate dehydrogenase complex iron sulfur subunit B',
    sub: 'Hereditary paraganglioma-pheochromocytoma',
    tags: 'SDHx PGL4 paraganglioma pheochromocytoma phaeochromocytoma PPGL metanephrines adrenal head neck metastatic malignant renal kidney cancer GIST gastrointestinal stromal tumor succinate dehydrogenase mitochondrial complex II'
  },
  genotype: 'Heterozygous',
  summary: 'SDHB predisposes to paragangliomas and pheochromocytomas, with the highest metastatic risk of the SDH genes. About a quarter of carriers found through family testing develop a tumor by age 60 years; renal cancer and GIST also occur.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Tumor',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk60', label: 'Risk by age 60 (%)' }, { key: 'risk80', label: 'Risk by age 80 (%)' } ],
    rows: [
      {
        id: 'ppgl',
        name: 'Paraganglioma or pheochromocytoma',
        women: { risk60: '24%', risk80: '35%' },
        men: { risk60: '24%', risk80: '35%' }
      },
      {
        id: 'metastatic',
        name: 'Metastatic paraganglioma or pheochromocytoma',
        women: { risk60: '4.2%', risk80: 'Not available' },
        men: { risk60: '4.2%', risk80: 'Not available' }
      },
      {
        id: 'renal',
        name: 'Renal cell carcinoma',
        women: { risk60: '4.2%', risk80: 'Not established' },
        men: { risk60: '4.2%', risk80: 'Not established' }
      },
      {
        id: 'gist',
        name: 'Gastrointestinal stromal tumor',
        women: { risk60: 'Not established', risk80: 'Not established' },
        men: { risk60: 'Not established', risk80: 'Not established' }
      },
      {
        id: 'thyroid',
        name: 'Thyroid tumor',
        women: { risk60: '1.5%', risk80: 'Not established', preliminary: true },
        men: { risk60: '1.5%', risk80: 'Not established', preliminary: true }
      }
    ],
    note: 'Non-proband carriers found through family testing, except thyroid (all carriers, including probands). All rows pool both sexes; for renal cell carcinoma, Evidence gives ascertainment-adjusted figures by sex. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Risk for a carrier found on a panel without a family history has not been measured and may be lower. Men had higher penetrance than women (log-rank P=0.0034); no sex-specific percentages were published.'
    ],
    sections: [
      {
        title: 'Paraganglioma or pheochromocytoma',
        rows: [
          {
            label: 'Women',
            text: '24% by age 60 years (95% CI 19–31%) and 35% by age 80 years (95% CI 25–47%) in non-proband carriers (meta-analysis; sexes pooled); 4% by age 20 years and 11% by age 40 years. Single cohort: 21.8% by age 60 years (95% CI 15.2–27.9%) and 44% by age 80 years (Kaplan-Meier, imprecise at older ages) in non-probands; ascertainment-adjusted 23.9% by age 60 years (95% CI 20.9–27.4%) and 30.6% by age 80 years (95% CI 26.8–34.7%). Median age at first tumor 25–30 years. Mostly abdominal and thoracic sympathetic paragangliomas; head and neck tumors also occur; about 20% present with more than one. Strongly destabilizing missense variants had higher penetrance.'
          },
          {
            label: 'Men',
            text: '24% by age 60 years (95% CI 19–31%) and 35% by age 80 years (95% CI 25–47%) in non-proband carriers (meta-analysis; sexes pooled); 4% by age 20 years and 11% by age 40 years. Single cohort: 21.8% by age 60 years (95% CI 15.2–27.9%) and 44% by age 80 years (Kaplan-Meier, imprecise at older ages) in non-probands; ascertainment-adjusted 23.9% by age 60 years (95% CI 20.9–27.4%) and 30.6% by age 80 years (95% CI 26.8–34.7%). Median age at first tumor 25–30 years. Mostly abdominal and thoracic sympathetic paragangliomas; head and neck tumors also occur; about 20% present with more than one. Strongly destabilizing missense variants had higher penetrance.'
          }
        ],
        sources: [ 'sdhbDavidoff', 'sdhbAndrews', 'sdhbAc150' ]
      },
      {
        title: 'Metastatic paraganglioma or pheochromocytoma',
        rows: [
          {
            label: 'Women',
            text: '4.2% by age 60 years (95% CI 1.1–7.2%) in non-proband carriers (sexes pooled); 9% lifetime (95% CI 5–16%) among non-probands who develop a tumor. 25–50% among all affected carriers, including probands, reflecting ascertainment through people with tumors. Among affected carriers, second-tumor risk 24% (95% CI 18–31%). Among carriers with metastatic disease (probands and non-probands), 5-year all-cause mortality 18% (95% CI 6–40%).'
          },
          {
            label: 'Men',
            text: '4.2% by age 60 years (95% CI 1.1–7.2%) in non-proband carriers (sexes pooled); 9% lifetime (95% CI 5–16%) among non-probands who develop a tumor. 25–50% among all affected carriers, including probands, reflecting ascertainment through people with tumors. Among affected carriers, second-tumor risk 24% (95% CI 18–31%). Among carriers with metastatic disease (probands and non-probands), 5-year all-cause mortality 18% (95% CI 6–40%).'
          }
        ],
        sources: [ 'sdhbAndrews', 'sdhbDavidoff', 'sdhbAc150' ]
      },
      {
        title: 'Renal cell carcinoma',
        rows: [
          {
            label: 'Women',
            text: '4.2% by age 60 years (95% CI 0.46–7.8%) in non-probands and 4.71% (95% CI 1.65–7.7%) across all carriers, sexes pooled; ascertainment-adjusted 3.2% in women. SDH-deficient renal cancers.'
          },
          {
            label: 'Men',
            text: '4.2% by age 60 years (95% CI 0.46–7.8%) in non-probands and 4.71% (95% CI 1.65–7.7%) across all carriers, sexes pooled; ascertainment-adjusted 5.6% in men. SDH-deficient renal cancers.'
          }
        ],
        sources: [ 'sdhbAndrews', 'sdhbAc150' ]
      },
      {
        title: 'Gastrointestinal stromal tumor',
        rows: [
          { label: 'Women', text: 'SDH-deficient, KIT and PDGFRA wild-type GIST. Penetrance not evaluated.' },
          { label: 'Men', text: 'SDH-deficient, KIT and PDGFRA wild-type GIST. Penetrance not evaluated.' }
        ],
        sources: [ 'sdhbAc150', 'sdhbAmar' ]
      },
      {
        title: 'Thyroid tumor',
        rows: [
          {
            label: 'Women',
            text: '1.5% by age 60 years (95% CI 0.0–3.1%) across all carriers (sexes pooled), based on three tumors, including papillary thyroid carcinoma. Needs confirmation.'
          },
          {
            label: 'Men',
            text: '1.5% by age 60 years (95% CI 0.0–3.1%) across all carriers (sexes pooled), based on three tumors, including papillary thyroid carcinoma. Needs confirmation.'
          }
        ],
        sources: [ 'sdhbAndrews', 'sdhbAc150' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate lifelong surveillance here; refer imaging design and findings to a center.',
      summary: 'SDHB tumors can be biochemically silent, so imaging matters as much as blood tests.',
      steps: [
        {
          title: 'Run the annual surveillance cycle',
          decision: 'Start at diagnosis in adults.',
          actions: [
            [
              'Every year from diagnosis',
              'Symptom review and blood pressure, preferably out-of-office: 130/80 mmHg under age 65 years, 135/85 mmHg from 65 years.',
              [ 'sdhbAmar', 'sdhbAc150' ]
            ],
            [
              'Every year from diagnosis',
              'Plasma free metanephrine and normetanephrine; not catecholamines or vanillylmandelic acid. Add plasma 3-methoxytyramine where the laboratory offers it, since SDHB tumors may secrete only dopamine (the consensus reached no agreement on it). A normal result does not exclude a tumor, so keep imaging on schedule.',
              [ 'sdhbAmar', 'sdhbAc150', 'sdhbTaieb' ]
            ],
            [ 'Every year from diagnosis', 'Complete blood count.', [ 'sdhbAc150' ] ],
            [
              'Headaches, sweating, palpitations, or new or labile hypertension',
              'Check plasma free metanephrines (or urinary fractionated metanephrines) promptly, without waiting for a surveillance visit; pheochromocytomas and sympathetic paragangliomas most often come to attention through symptoms of catecholamine excess or of a mass.',
              [ 'sdhbEndoSoc', 'sdhbAc150' ]
            ]
          ]
        },
        {
          title: 'Keep imaging on schedule',
          decision: 'Prefer MRI to limit radiation; the center chooses any functional imaging.',
          actions: [
            [
              'At diagnosis in adults',
              'Baseline MRI of head and neck, abdomen, and pelvis plus one whole-body PET-CT; dedicated chest imaging only if PET-CT is abnormal.',
              [ 'sdhbAmar' ]
            ],
            [
              'Every 2 years after a normal baseline',
              'Whole-body MRI with the neck, reported for kidneys as well as paraganglia. Consensus range every 2–3 years.',
              [ 'sdhbAc150', 'sdhbAmar', 'sdhbAndrews' ]
            ],
            [ 'Age 70 years with no tumor ever', 'Every 5 years; stop at age 80 years.', [ 'sdhbAmar' ] ],
            [
              'Any stage',
              'No ultrasound for screening or follow-up. No separate kidney, GIST, or thyroid imaging; read the surveillance scans for them.',
              [ 'sdhbAmar', 'sdhbAndrews' ]
            ]
          ]
        },
        {
          title: 'Refer findings and high-risk moments',
          decision: 'An endocrine tumor center confirms, stages, and treats.',
          actions: [
            [
              'Raised metanephrines or an imaging finding',
              'Refer to a high-volume paraganglioma center. Consensus favors early complete resection regardless of size; in an Australian surveillance cohort, tumors 40 mm or larger were associated with progression to metastatic disease (OR 16.9, 95% CI 2.3–187.9).',
              [ 'sdhbTaieb', 'sdhbAc150', 'sdhbSurveillance' ]
            ],
            [
              'Before planned surgery',
              'Confirm normal metanephrines; an undiagnosed secreting tumor is dangerous under anesthesia.',
              [ 'sdhbAc150' ]
            ],
            [
              'Planning a pregnancy',
              'Complete biochemical and imaging screening before conception; a secreting tumor in pregnancy endangers mother and fetus.',
              [ 'sdhbAmar', 'sdhbAc150' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'A family history of metastatic disease does not change the schedule.',
          actions: [
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance of inheriting it, from either parent.',
              [ 'sdhbAmar', 'sdhbClingen' ]
            ],
            [
              'Children of a carrier',
              'Test only when screening would follow; screen from age 6–10 years.',
              [ 'sdhbAmar', 'sdhbAc150' ]
            ],
            [
              'Partner also carries an SDHB variant',
              'Discuss recessive mitochondrial disease in a child with two affected copies.',
              [ 'sdhbClingen' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate lifelong surveillance here; refer imaging design and findings to a center.',
      summary: 'SDHB tumors can be biochemically silent, so imaging matters as much as blood tests.',
      steps: [
        {
          title: 'Run the annual surveillance cycle',
          decision: 'Start at diagnosis in adults.',
          actions: [
            [
              'Every year from diagnosis',
              'Symptom review and blood pressure, preferably out-of-office: 130/80 mmHg under age 65 years, 135/85 mmHg from 65 years.',
              [ 'sdhbAmar', 'sdhbAc150' ]
            ],
            [
              'Every year from diagnosis',
              'Plasma free metanephrine and normetanephrine; not catecholamines or vanillylmandelic acid. Add plasma 3-methoxytyramine where the laboratory offers it, since SDHB tumors may secrete only dopamine (the consensus reached no agreement on it). A normal result does not exclude a tumor, so keep imaging on schedule.',
              [ 'sdhbAmar', 'sdhbAc150', 'sdhbTaieb' ]
            ],
            [ 'Every year from diagnosis', 'Complete blood count.', [ 'sdhbAc150' ] ],
            [
              'Headaches, sweating, palpitations, or new or labile hypertension',
              'Check plasma free metanephrines (or urinary fractionated metanephrines) promptly, without waiting for a surveillance visit; pheochromocytomas and sympathetic paragangliomas most often come to attention through symptoms of catecholamine excess or of a mass.',
              [ 'sdhbEndoSoc', 'sdhbAc150' ]
            ]
          ]
        },
        {
          title: 'Keep imaging on schedule',
          decision: 'Prefer MRI to limit radiation; the center chooses any functional imaging.',
          actions: [
            [
              'At diagnosis in adults',
              'Baseline MRI of head and neck, abdomen, and pelvis plus one whole-body PET-CT; dedicated chest imaging only if PET-CT is abnormal.',
              [ 'sdhbAmar' ]
            ],
            [
              'Every 2 years after a normal baseline',
              'Whole-body MRI with the neck, reported for kidneys as well as paraganglia. Consensus range every 2–3 years.',
              [ 'sdhbAc150', 'sdhbAmar', 'sdhbAndrews' ]
            ],
            [ 'Age 70 years with no tumor ever', 'Every 5 years; stop at age 80 years.', [ 'sdhbAmar' ] ],
            [
              'Any stage',
              'No ultrasound for screening or follow-up. No separate kidney, GIST, or thyroid imaging; read the surveillance scans for them.',
              [ 'sdhbAmar', 'sdhbAndrews' ]
            ]
          ]
        },
        {
          title: 'Refer findings and high-risk moments',
          decision: 'An endocrine tumor center confirms, stages, and treats.',
          actions: [
            [
              'Raised metanephrines or an imaging finding',
              'Refer to a high-volume paraganglioma center. Consensus favors early complete resection regardless of size; in an Australian surveillance cohort, tumors 40 mm or larger were associated with progression to metastatic disease (OR 16.9, 95% CI 2.3–187.9).',
              [ 'sdhbTaieb', 'sdhbAc150', 'sdhbSurveillance' ]
            ],
            [
              'Before planned surgery',
              'Confirm normal metanephrines; an undiagnosed secreting tumor is dangerous under anesthesia.',
              [ 'sdhbAc150' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'A family history of metastatic disease does not change the schedule.',
          actions: [
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance of inheriting it, from either parent.',
              [ 'sdhbAmar', 'sdhbClingen' ]
            ],
            [
              'Children of a carrier',
              'Test only when screening would follow; screen from age 6–10 years.',
              [ 'sdhbAmar', 'sdhbAc150' ]
            ],
            [
              'Partner also carries an SDHB variant',
              'Discuss recessive mitochondrial disease in a child with two affected copies.',
              [ 'sdhbClingen' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No separate schedule for renal cancer, GIST, thyroid, or pituitary tumors; paraganglioma imaging covers renal and GIST findings, and thyroid imaging is not indicated without symptoms or a palpable nodule.',
    sources: [ 'sdhbAmar', 'sdhbAndrews' ]
  },
  otherGuidance: {
    title: 'Other tumor guidance',
    items: [
      {
        name: 'Renal cell carcinoma',
        text: 'Send a renal mass to urology with the SDHB result.',
        sources: [ 'sdhbAndrews', 'sdhbAmar' ]
      },
      {
        name: 'Gastrointestinal stromal tumor',
        text: 'Investigate unexplained anemia or gastrointestinal bleeding promptly: they are the most common presenting features of GIST. SDH guidance does not name this trigger; AC150 includes an annual complete blood count in surveillance. Send a GIST to oncology with the SDHB result.',
        sources: [ 'sdhbBsgGist', 'sdhbAc150' ]
      }
    ]
  },
  closingNote: 'After a prior SDHB-related tumor, the treating endocrine or oncology team leads follow-up.',
  details: [
    {
      title: 'Severity',
      text: 'Highest disease-specific morbidity and mortality of the hereditary paraganglioma genes. Tumors are often less differentiated and may secrete little or only dopamine, so they can grow unnoticed.',
      sources: [ 'sdhbTaieb', 'sdhbAc150' ]
    },
    {
      title: 'Why surveillance',
      text: 'In 181 Australian carriers followed a median 6.0 years, surveillance-detected tumors were smaller than in probands (median 27 mm against 45 mm); 10-year overall survival 100% for non-probands with surveillance-detected tumors against 79% for probands. The schedule rests mainly on expert consensus.',
      sources: [ 'sdhbSurveillance', 'sdhbAc150', 'sdhbAmar' ]
    },
    {
      title: 'Treatment if a tumor develops',
      text: 'Surgery is the only cure, planned by an experienced multidisciplinary team. Cortical-sparing adrenalectomy is considered because tumors can be bilateral; severe hypoglycemia follows resection in about 13%.',
      sources: [ 'sdhbAc150', 'sdhbTaieb' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Two affected copies cause autosomal recessive mitochondrial disease (ClinGen definitive), a childhood metabolic and neurologic disorder managed by specialists. The tumor risks and plan here do not apply.',
    sources: [ 'sdhbClingen' ]
  },
  notes: [
    'The schedule follows ClinGen AC150 v2.0.0, which takes gene-specific ages and intervals from the most recent guidelines it reviewed, and the 2021 international consensus (Amar et al.). NCCN Neuroendocrine and Adrenal Tumors guidance was read only as summarized in AC150; the primary NCCN document was not accessed. The GeneReviews chapter was not accessible during this review; the 2014 Endocrine Society guideline was read as its abstract only (publisher full text behind a bot check). The anemia or bleeding trigger for GIST rests on general GIST guidance (British Sarcoma Group 2025), not on SDH-specific guidance. The 2024 SDHB consensus was read as an abstract only.',
    'International guidance differs on intervals: the consensus allows MRI every 2–3 years, AC150 lists every 2 years for SDHB, and some guidance permits less frequent testing after repeatedly normal results. These are not merged into a single schedule beyond what is stated in the plan.',
    'Penetrance figures are cumulative risks from referred families, not remaining risk at the patient’s current age, and they may overstate risk for a carrier found on a screening panel. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'sdhbAc150', 'sdhbAmar', 'sdhbTaieb' ],
  sources: {
    sdhbAc150: {
      title: 'Hereditary Paraganglioma-Pheochromocytoma Syndromes: adult actionability summary report AC150',
      label: 'ClinGen AC150 v2.0.0 · 2026',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC150',
      type: 'Actionability report · literature search March 2026',
      note: 'Gene-specific surveillance ages and intervals (visit, metanephrines, blood count, MRI every 2 years from age 6 years), penetrance and metastatic ranges, surveillance outcomes, and surgical notes.'
    },
    sdhbAmar: {
      title: 'International consensus on initial screening and follow-up of asymptomatic SDHx mutation carriers',
      label: 'Amar et al. · Nat Rev Endocrinol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205850/',
      type: 'International Delphi consensus · 29 experts, 12 countries',
      note: 'Screening tests, imaging regions and intervals, age to start in children, reduction at 70 years and stop at 80 years, pregnancy, and the rule against separate RCC or GIST imaging.'
    },
    sdhbAndrews: {
      title: 'Tumour risks and genotype-phenotype correlations associated with germline variants in succinate dehydrogenase subunit genes SDHB, SDHC and SDHD',
      label: 'Andrews et al. · J Med Genet 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5992372/',
      type: 'Retrospective cohort · 876 carriers referred for testing',
      note: 'Full text read through Europe PMC. Non-proband and ascertainment-adjusted penetrance (Kaplan-Meier non-proband 16%, 22%, and 44% at 50, 60, and 80 years), malignant and renal risks by age 60 years, sex difference, and thyroid findings (1.5% by age 60 years across all carriers).'
    },
    sdhbClingen: {
      title: 'SDHB gene-disease validity curations',
      label: 'ClinGen gene validity · October 2026',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:10681',
      type: 'Curated gene-disease validity',
      note: 'SDHB: hereditary paraganglioma-pheochromocytoma (AD, definitive) and mitochondrial disease (AR, definitive).'
    },
    sdhbDavidoff: {
      title: 'Outcomes of SDHB pathogenic variant carriers',
      label: 'Davidoff et al. · JCEM 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11318991/',
      type: 'Systematic review and meta-analysis · 16 studies',
      note: 'Full text read through Europe PMC. Pooled non-proband penetrance at ages 20, 40, 60, and 80 years and lifetime metastatic risk; second-tumor risk in all affected carriers; 5-year mortality 18% measured in carriers with metastatic disease (probands and non-probands; not determinable for non-index carriers alone).'
    },
    sdhbSurveillance: {
      title: 'Surveillance improves outcomes for carriers of SDHB pathogenic variants: a multicenter study',
      label: 'Davidoff et al. · J Clin Endocrinol Metab 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9016424/',
      type: 'Multicenter surveillance cohort · Australia',
      note: 'Abstract read through Europe PMC (PMID 35037935). 181 carriers (33 probands, 148 non-probands), median follow-up 6.0 years: tumors in 20% of non-probands under surveillance; surveillance-detected tumors median 27 mm against 45 mm in probands; tumor size 40 mm or larger associated with metastatic progression (OR 16.9, 95% CI 2.3–187.9); 10-year overall survival 79% probands against 100% non-probands.'
    },
    sdhbEndoSoc: {
      title: 'Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline',
      label: 'Lenders et al. · J Clin Endocrinol Metab 2014',
      url: 'https://doi.org/10.1210/jc.2014-1498',
      type: 'Professional society guideline (GRADE)',
      note: 'Abstract read through Europe PMC (PMID 24893135); publisher full text behind a bot check. Initial biochemical testing for PPGL should include plasma free or urinary fractionated metanephrines; all positive results need follow-up. Cited for symptom-triggered testing; AC150 states that pheochromocytomas and sympathetic paragangliomas most often come to medical attention through signs and symptoms of catecholamine excess or of mass effect.'
    },
    sdhbBsgGist: {
      title: 'Gastrointestinal stromal tumour (GIST): British Sarcoma Group clinical practice guidelines',
      label: 'Judson et al. (British Sarcoma Group) · Br J Cancer 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11723931/',
      type: 'National clinical practice guideline',
      note: 'Full text read through Europe PMC. The most common symptoms of GIST include upper gastrointestinal bleeding and anaemia; standard risk models may not apply to SDH-deficient GIST. Cited for the anemia or bleeding trigger, which SDH-specific guidance does not state.'
    },
    sdhbTaieb: {
      title: 'Management of phaeochromocytoma and paraganglioma in patients with germline SDHB pathogenic variants: an international expert consensus statement',
      label: 'Taïeb et al. · Nat Rev Endocrinol 2024',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38097671/',
      type: 'International expert consensus · abstract read',
      note: 'SDHB tumors are often biochemically quiet and aggressive, in some patients producing only dopamine; consensus favors early complete resection regardless of size. No size threshold in the abstract.'
    }
  }
};
