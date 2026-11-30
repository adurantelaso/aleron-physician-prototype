/* SDHC: hereditary paraganglioma-pheochromocytoma record, built October 2026. */
export default {
  symbol: 'SDHC',
  meta: {
    full: 'succinate dehydrogenase complex subunit C',
    sub: 'Hereditary paraganglioma-pheochromocytoma',
    tags: 'SDHx PGL3 paraganglioma pheochromocytoma phaeochromocytoma PPGL head neck carotid body metanephrines renal kidney GIST gastrointestinal stromal tumor Carney-Stratakis succinate dehydrogenase'
  },
  genotype: 'Heterozygous',
  summary: 'SDHC predisposes to paragangliomas, mostly in the head and neck, with low metastatic risk. Penetrance is poorly defined: about a quarter by age 60 years (95% CI 0–57%), from few carriers.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Tumor',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk60', label: 'Risk by age 60 (%)' }, { key: 'risk80', label: 'Risk by age 80 (%)' } ],
    rows: [
      {
        id: 'ppgl',
        name: 'Paraganglioma or pheochromocytoma',
        women: { risk60: '25%', risk80: 'Not established' },
        men: { risk60: '25%', risk80: 'Not established' }
      },
      {
        id: 'renal',
        name: 'Renal cell carcinoma',
        women: { risk60: 'Not established', risk80: 'Not established' },
        men: { risk60: 'Not established', risk80: 'Not established' }
      },
      {
        id: 'gist',
        name: 'Gastrointestinal stromal tumor',
        women: { risk60: 'Not established', risk80: 'Not established' },
        men: { risk60: 'Not established', risk80: 'Not established' }
      }
    ],
    note: 'Non-proband carriers found through family testing (95% CI 0–57%; 43 SDHC carriers in the whole cohort). All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Risk for a carrier found on a panel without a family history has not been measured and may be lower. A 2024 SDHA review cites 8–25% non-proband penetrance across studies (secondary citation); the 25% figure is from the largest family series (Andrews 2018).'
    ],
    sections: [
      {
        title: 'Paraganglioma or pheochromocytoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 25% by age 60 years (95% CI 0–57%) in non-proband carriers; 43 SDHC carriers in the whole cohort. Median age at first tumor 33–38 years. Mostly head and neck paragangliomas; about 20% have more than one tumor. Metastatic in fewer than 5% of affected carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 25% by age 60 years (95% CI 0–57%) in non-proband carriers; 43 SDHC carriers in the whole cohort. Median age at first tumor 33–38 years. Mostly head and neck paragangliomas; about 20% have more than one tumor. Metastatic in fewer than 5% of affected carriers.'
          }
        ],
        sources: [ 'sdhcAndrews', 'sdhcAc150', 'sdhcSkefos' ]
      },
      {
        title: 'Renal cell carcinoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Reported; no age-specific risk. None of 33 SDHC carriers with detailed data had a renal tumor.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Reported; no age-specific risk. None of 33 SDHC carriers with detailed data had a renal tumor.'
          }
        ],
        sources: [ 'sdhcAc150', 'sdhcAndrews' ]
      },
      {
        title: 'Gastrointestinal stromal tumor',
        rows: [
          { label: 'Women', text: 'SDH-deficient GIST reported. Penetrance not evaluated.' },
          { label: 'Men', text: 'SDH-deficient GIST reported. Penetrance not evaluated.' }
        ],
        sources: [ 'sdhcAc150', 'sdhcAndrews', 'sdhcAmar' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate lifelong surveillance here; refer imaging design and findings to a center.',
      summary: 'Imaging intervals are slightly longer than for SDHB because metastatic risk is low.',
      steps: [
        {
          title: 'Run the annual surveillance cycle',
          decision: 'Start at diagnosis in adults.',
          actions: [
            [
              'Every year from diagnosis',
              'Symptom review and blood pressure, preferably out-of-office: 130/80 mmHg under age 65 years, 135/85 mmHg from 65 years.',
              [ 'sdhcAmar', 'sdhcAc150' ]
            ],
            [
              'Every year from diagnosis',
              'Plasma free metanephrine and normetanephrine; not catecholamines or vanillylmandelic acid.',
              [ 'sdhcAmar', 'sdhcAc150' ]
            ],
            [ 'Every year from diagnosis', 'Complete blood count.', [ 'sdhcAc150' ] ],
            [
              'Headaches, sweating, palpitations, or new or labile hypertension',
              'Check plasma free metanephrines (or urinary fractionated metanephrines) promptly, without waiting for a surveillance visit; pheochromocytomas and sympathetic paragangliomas most often come to attention through symptoms of catecholamine excess or of a mass.',
              [ 'sdhcEndoSoc', 'sdhcAc150' ]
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
              [ 'sdhcAmar' ]
            ],
            [
              'Every 3 years after a normal baseline',
              'Whole-body MRI with the neck, reported for kidneys. Consensus range every 2–3 years.',
              [ 'sdhcAc150', 'sdhcAmar' ]
            ],
            [ 'Age 70 years with no tumor ever', 'Every 5 years; stop at age 80 years.', [ 'sdhcAmar' ] ],
            [
              'Any stage',
              'No ultrasound for screening or follow-up. No separate kidney or GIST imaging; read the surveillance scans for them.',
              [ 'sdhcAmar' ]
            ]
          ]
        },
        {
          title: 'Refer findings and high-risk moments',
          decision: 'An endocrine tumor center confirms, stages, and treats.',
          actions: [
            [
              'Raised metanephrines or an imaging finding',
              'Refer to a high-volume paraganglioma center.',
              [ 'sdhcAc150', 'sdhcAmar' ]
            ],
            [
              'Before planned surgery',
              'Confirm normal metanephrines; an undiagnosed secreting tumor is dangerous under anesthesia.',
              [ 'sdhcAc150' ]
            ],
            [
              'Planning a pregnancy',
              'Complete biochemical and imaging screening before conception; a secreting tumor in pregnancy endangers mother and fetus.',
              [ 'sdhcAmar', 'sdhcAc150' ]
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
              [ 'sdhcAmar', 'sdhcClingen' ]
            ],
            [
              'Children of a carrier',
              'Test only when screening would follow; screen from age 10–15 years.',
              [ 'sdhcAmar', 'sdhcAc150' ]
            ],
            [
              'Familial SDHC deletion, or relative testing',
              'In the FDA review of Invitae’s Common Hereditary Cancers Panel, SDHC deletion and duplication analysis was not offered; check whether the patient’s report lists the same limit, and test relatives for a family deletion at a laboratory that detects it.',
              [ 'sdhcFda' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate lifelong surveillance here; refer imaging design and findings to a center.',
      summary: 'Imaging intervals are slightly longer than for SDHB because metastatic risk is low.',
      steps: [
        {
          title: 'Run the annual surveillance cycle',
          decision: 'Start at diagnosis in adults.',
          actions: [
            [
              'Every year from diagnosis',
              'Symptom review and blood pressure, preferably out-of-office: 130/80 mmHg under age 65 years, 135/85 mmHg from 65 years.',
              [ 'sdhcAmar', 'sdhcAc150' ]
            ],
            [
              'Every year from diagnosis',
              'Plasma free metanephrine and normetanephrine; not catecholamines or vanillylmandelic acid.',
              [ 'sdhcAmar', 'sdhcAc150' ]
            ],
            [ 'Every year from diagnosis', 'Complete blood count.', [ 'sdhcAc150' ] ],
            [
              'Headaches, sweating, palpitations, or new or labile hypertension',
              'Check plasma free metanephrines (or urinary fractionated metanephrines) promptly, without waiting for a surveillance visit; pheochromocytomas and sympathetic paragangliomas most often come to attention through symptoms of catecholamine excess or of a mass.',
              [ 'sdhcEndoSoc', 'sdhcAc150' ]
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
              [ 'sdhcAmar' ]
            ],
            [
              'Every 3 years after a normal baseline',
              'Whole-body MRI with the neck, reported for kidneys. Consensus range every 2–3 years.',
              [ 'sdhcAc150', 'sdhcAmar' ]
            ],
            [ 'Age 70 years with no tumor ever', 'Every 5 years; stop at age 80 years.', [ 'sdhcAmar' ] ],
            [
              'Any stage',
              'No ultrasound for screening or follow-up. No separate kidney or GIST imaging; read the surveillance scans for them.',
              [ 'sdhcAmar' ]
            ]
          ]
        },
        {
          title: 'Refer findings and high-risk moments',
          decision: 'An endocrine tumor center confirms, stages, and treats.',
          actions: [
            [
              'Raised metanephrines or an imaging finding',
              'Refer to a high-volume paraganglioma center.',
              [ 'sdhcAc150', 'sdhcAmar' ]
            ],
            [
              'Before planned surgery',
              'Confirm normal metanephrines; an undiagnosed secreting tumor is dangerous under anesthesia.',
              [ 'sdhcAc150' ]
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
              [ 'sdhcAmar', 'sdhcClingen' ]
            ],
            [
              'Children of a carrier',
              'Test only when screening would follow; screen from age 10–15 years.',
              [ 'sdhcAmar', 'sdhcAc150' ]
            ],
            [
              'Familial SDHC deletion, or relative testing',
              'In the FDA review of Invitae’s Common Hereditary Cancers Panel, SDHC deletion and duplication analysis was not offered; check whether the patient’s report lists the same limit, and test relatives for a family deletion at a laboratory that detects it.',
              [ 'sdhcFda' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No separate schedule for renal cancer, GIST, or pituitary tumors; paraganglioma imaging covers renal and GIST findings.',
    sources: [ 'sdhcAmar' ]
  },
  otherGuidance: {
    title: 'Other tumor guidance',
    items: [
      {
        name: 'Renal cell carcinoma',
        text: 'Send a renal mass to urology with the SDHC result.',
        sources: [ 'sdhcAmar', 'sdhcAc150' ]
      },
      {
        name: 'Gastrointestinal stromal tumor',
        text: 'Investigate unexplained anemia or gastrointestinal bleeding promptly: they are the most common presenting features of GIST. SDH guidance does not name this trigger; AC150 includes an annual complete blood count in surveillance. Send a GIST to oncology with the SDHC result.',
        sources: [ 'sdhcBsgGist', 'sdhcAc150' ]
      }
    ]
  },
  closingNote: 'After a prior SDHC-related tumor, the treating endocrine, head and neck, or oncology team leads follow-up.',
  details: [
    {
      title: 'Severity',
      text: 'Mainly parasympathetic head and neck paragangliomas, usually slow-growing.',
      sources: [ 'sdhcAc150' ]
    },
    {
      title: 'Association evidence',
      text: 'Gene-disease link definitive; ClinGen rates surveillance actionability moderate, below SDHB.',
      sources: [ 'sdhcClingen', 'sdhcAc150', 'sdhcAndrews' ]
    },
    {
      title: 'Treatment if a tumor develops',
      text: 'Surgery is the only cure; it is high risk and planned by an experienced multidisciplinary team.',
      sources: [ 'sdhcAc150' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. No established condition: ClinGen rates SDHC and mitochondrial disease as no known disease relationship. Refer to clinical genetics; this page covers one affected copy.',
    sources: [ 'sdhcClingen' ]
  },
  notes: [
    'The schedule follows ClinGen AC150 v2.0.0, which takes gene-specific ages and intervals from the most recent guidelines it reviewed, and the 2021 international consensus (Amar et al.). NCCN guidance was read only as summarized in AC150. The GeneReviews chapter was not accessible during this review; the 2014 Endocrine Society guideline was read as its abstract only (publisher full text behind a bot check). The anemia or bleeding trigger for GIST rests on general GIST guidance (British Sarcoma Group 2025), not on SDH-specific guidance. The 8–25% range is a secondary citation in Skefos 2024; only the 25% figure was read in its primary source.',
    'Laboratory limit: the FDA decision summary for Invitae’s Common Hereditary Cancers Panel (2023) lists no SDHC copy-number analysis and only coding sequence ±10 bp for exons 2 and 6. Whether test 16001 shares these limits was not confirmed; the patient’s report lists the limits that applied.',
    'Penetrance figures are cumulative risks from referred families, not remaining risk at the patient’s current age, and they may overstate risk for a carrier found on a screening panel. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'sdhcAc150', 'sdhcAmar', 'sdhcFda' ],
  sources: {
    sdhcEndoSoc: {
      title: 'Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline',
      label: 'Lenders et al. · J Clin Endocrinol Metab 2014',
      url: 'https://doi.org/10.1210/jc.2014-1498',
      type: 'Professional society guideline (GRADE)',
      note: 'Abstract read through Europe PMC (PMID 24893135); publisher full text behind a bot check. Initial biochemical testing for PPGL should include plasma free or urinary fractionated metanephrines; all positive results need follow-up. Cited for symptom-triggered testing; AC150 states that pheochromocytomas and sympathetic paragangliomas most often come to medical attention through signs and symptoms of catecholamine excess or of mass effect.'
    },
    sdhcBsgGist: {
      title: 'Gastrointestinal stromal tumour (GIST): British Sarcoma Group clinical practice guidelines',
      label: 'Judson et al. (British Sarcoma Group) · Br J Cancer 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11723931/',
      type: 'National clinical practice guideline',
      note: 'Full text read through Europe PMC. The most common symptoms of GIST include upper gastrointestinal bleeding and anaemia; standard risk models may not apply to SDH-deficient GIST. Cited for the anemia or bleeding trigger, which SDH-specific guidance does not state.'
    },
    sdhcAc150: {
      title: 'Hereditary Paraganglioma-Pheochromocytoma Syndromes: adult actionability summary report AC150',
      label: 'ClinGen AC150 v2.0.0 · 2026',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC150',
      type: 'Actionability report · literature search March 2026',
      note: 'SDHC surveillance: annual visit, metanephrines, and blood count, MRI every 3 years from age 10 years; penetrance, tumor pattern, metastatic risk, and moderate actionability.'
    },
    sdhcAmar: {
      title: 'International consensus on initial screening and follow-up of asymptomatic SDHx mutation carriers',
      label: 'Amar et al. · Nat Rev Endocrinol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205850/',
      type: 'International Delphi consensus · 29 experts, 12 countries',
      note: 'Screening tests, imaging regions and intervals, start age in children, reduction at 70 years and stop at 80 years, pregnancy, and the rule against separate RCC or GIST imaging.'
    },
    sdhcAndrews: {
      title: 'Tumour risks and genotype-phenotype correlations associated with germline variants in succinate dehydrogenase subunit genes SDHB, SDHC and SDHD',
      label: 'Andrews et al. · J Med Genet 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5992372/',
      type: 'Retrospective cohort · 876 carriers referred for testing',
      note: 'SDHC non-proband penetrance by age 60 years (25%, 95% CI 0–57%) and rare tumors including GIST.'
    },
    sdhcClingen: {
      title: 'SDHC gene-disease validity curations',
      label: 'ClinGen gene validity · October 2026',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:10682',
      type: 'Curated gene-disease validity',
      note: 'SDHC: hereditary paraganglioma-pheochromocytoma (AD, definitive); mitochondrial disease rated no known disease relationship.'
    },
    sdhcSkefos: {
      title: 'SDHA secondary findings in germline testing: counseling and surveillance considerations',
      label: 'Skefos et al. · Endocr Oncol 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11103753/',
      type: 'Clinical commentary with guideline comparison',
      note: 'Secondary citation of the 8–25% range of SDHC non-proband penetrance across studies.'
    },
    sdhcFda: {
      title: 'Evaluation of automatic class III designation for Invitae Common Hereditary Cancers Panel: decision summary',
      label: 'FDA DEN210011 · 2023',
      url: 'https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN210011.pdf',
      type: 'Regulatory decision summary · laboratory assay limits',
      note: 'Invitae assay limits listed for SDHC: no copy-number analysis; exons 2 and 6 limited to coding sequence ±10 bp.'
    }
  }
};
