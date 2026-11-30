/* SDHD: hereditary paraganglioma-pheochromocytoma record, built October 2026. */
export default {
  symbol: 'SDHD',
  meta: {
    full: 'succinate dehydrogenase complex subunit D',
    sub: 'Hereditary paraganglioma-pheochromocytoma',
    tags: 'SDHx PGL1 paraganglioma pheochromocytoma phaeochromocytoma PPGL head neck carotid body glomus imprinting paternal maternal parent of origin metanephrines renal kidney GIST gastrointestinal stromal tumor succinate dehydrogenase'
  },
  genotype: 'Heterozygous',
  summary: 'Inherited from the father, SDHD predisposes to paragangliomas, mostly in the head and neck and often multiple. Inherited from the mother, it rarely causes tumors, so the parent of origin decides the plan.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Tumor',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk60', label: 'Risk by age 60 (%)' }, { key: 'risk80', label: 'Risk by age 80 (%)' } ],
    rows: [
      {
        id: 'ppglPaternal',
        name: 'Paraganglioma or pheochromocytoma, inherited from the father',
        women: { risk60: '43%', risk80: 'Not established' },
        men: { risk60: '43%', risk80: 'Not established' }
      },
      {
        id: 'ppglMaternal',
        name: 'Paraganglioma or pheochromocytoma, inherited from the mother',
        women: { risk60: 'Not established', risk80: 'Not established' },
        men: { risk60: 'Not established', risk80: 'Not established' }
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
    note: 'Paternal row: non-proband carriers found through family testing (67 with detailed data); this row pools both sexes. The 2023 SDHD consensus puts lifetime risk after paternal inheritance at 90–100%, with no age horizon; see Evidence.'
  },
  riskDetails: {
    notes: [
      'Risk for a carrier found on a panel without a family history has not been measured and may be lower. SDHD is imprinted: tumors arise almost only when the variant sits on the copy inherited from the father. A de novo variant or one of unknown origin is managed as paternal.'
    ],
    sections: [
      {
        title: 'Paraganglioma or pheochromocytoma, inherited from the father',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 43.2% by age 60 years (95% CI 25.4–56.7%) in non-proband carriers with paternal inheritance (67 with detailed data); 6.4% by age 18 years. The 2023 SDHD consensus states that 90–100% develop a tumor during life after paternal transmission (lifetime, no age horizon or source cohort given). Median age at first tumor 28–36 years. Mostly head and neck paragangliomas; about 75% of affected carriers have more than one tumor, and in almost 20% head and neck tumors coexist with tumors elsewhere. Metastatic in about 5%. p.Pro81Leu is milder: of 53 carriers, 15 asymptomatic, 37 with head and neck tumors (two metastatic), 1 with a tumor elsewhere.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 43.2% by age 60 years (95% CI 25.4–56.7%) in non-proband carriers with paternal inheritance (67 with detailed data); 6.4% by age 18 years. The 2023 SDHD consensus states that 90–100% develop a tumor during life after paternal transmission (lifetime, no age horizon or source cohort given). Median age at first tumor 28–36 years. Mostly head and neck paragangliomas; about 75% of affected carriers have more than one tumor, and in almost 20% head and neck tumors coexist with tumors elsewhere. Metastatic in about 5%. p.Pro81Leu is milder: of 53 carriers, 15 asymptomatic, 37 with head and neck tumors (two metastatic), 1 with a tumor elsewhere.'
          }
        ],
        sources: [ 'sdhdAndrews', 'sdhdAc150', 'sdhdTaieb' ]
      },
      {
        title: 'Paraganglioma or pheochromocytoma, inherited from the mother',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 5% or lower (consensus estimate); one pheochromocytoma among 20 carriers followed prospectively. Reported tumors have been pheochromocytomas, not head and neck tumors.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 5% or lower (consensus estimate); one pheochromocytoma among 20 carriers followed prospectively. Reported tumors have been pheochromocytomas, not head and neck tumors.'
          }
        ],
        sources: [ 'sdhdAmar', 'sdhdAndrews', 'sdhdAc150' ]
      },
      {
        title: 'Renal cell carcinoma',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Reported; 1 of 134 carriers (0.7%), a crude proportion.' },
          { label: 'Men', text: 'Sexes pooled: Reported; 1 of 134 carriers (0.7%), a crude proportion.' }
        ],
        sources: [ 'sdhdAndrews', 'sdhdAc150' ]
      },
      {
        title: 'Gastrointestinal stromal tumor',
        rows: [
          { label: 'Women', text: 'SDH-deficient GIST reported. Penetrance not evaluated.' },
          { label: 'Men', text: 'SDH-deficient GIST reported. Penetrance not evaluated.' }
        ],
        sources: [ 'sdhdAc150', 'sdhdAmar' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the parent of origin, coordinate surveillance here, refer findings.',
      summary: 'Full surveillance applies to paternal, de novo, or unknown origin.',
      steps: [
        {
          title: 'Establish the parent of origin',
          decision: 'Use parental or family results; if origin is unknown, manage as paternal.',
          actions: [
            [
              'Before surveillance starts',
              'Paternal, de novo, or unknown origin: follow the full schedule below.',
              [ 'sdhdAc150', 'sdhdAmar' ]
            ],
            [
              'Maternal inheritance confirmed',
              'Guidance diverges: the 2021 international consensus reached no agreement and AC150 applies its schedule only to paternal, de novo, or unknown origin, while the 2023 SDHD consensus supports screening including after maternal inheritance, without setting a schedule. Agree a plan with the specialist center, such as a baseline biochemical and MRI screen; test promptly for symptoms.',
              [ 'sdhdAmar', 'sdhdAc150', 'sdhdTaieb', 'sdhdAndrews' ]
            ],
            [
              'p.Pro81Leu (c.242C>T)',
              'Lower risk outside the head and neck; the specialist may tailor imaging. Do not stop surveillance without specialist review.',
              [ 'sdhdAndrews' ]
            ]
          ]
        },
        {
          title: 'Run the annual surveillance cycle',
          decision: 'Start at diagnosis in adults.',
          actions: [
            [
              'Every year from diagnosis',
              'Symptom review and blood pressure, preferably out-of-office: 130/80 mmHg under age 65 years, 135/85 mmHg from 65 years.',
              [ 'sdhdAmar', 'sdhdAc150' ]
            ],
            [
              'Every year from diagnosis',
              'Plasma free metanephrine and normetanephrine; not catecholamines or vanillylmandelic acid.',
              [ 'sdhdAmar', 'sdhdAc150' ]
            ],
            [ 'Every year from diagnosis', 'Complete blood count.', [ 'sdhdAc150' ] ],
            [
              'Headaches, sweating, palpitations, or new or labile hypertension',
              'Check plasma free metanephrines (or urinary fractionated metanephrines) promptly, without waiting for a surveillance visit; pheochromocytomas and sympathetic paragangliomas most often come to attention through symptoms of catecholamine excess or of a mass.',
              [ 'sdhdEndoSoc', 'sdhdAc150' ]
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
              [ 'sdhdAmar' ]
            ],
            [
              'Every 3 years after a normal baseline',
              'Whole-body MRI with the neck, reported for kidneys. AC150 lists every 3 years for SDHD; the 2021 consensus range is every 2–3 years, and the 2023 SDHD consensus sets at least every 2–3 years for patients who have had an SDHD tumor.',
              [ 'sdhdAc150', 'sdhdAmar', 'sdhdTaieb' ]
            ],
            [
              'Age 70 years with no tumor ever',
              'Every 5 years; stop at age 80 years (2021 international consensus). The 2023 SDHD consensus sets lifelong follow-up with no stop age for patients who have had an SDHD tumor; decide with the specialist center.',
              [ 'sdhdAmar', 'sdhdTaieb' ]
            ],
            [
              'Any stage',
              'No ultrasound for screening or follow-up. No separate kidney or GIST imaging; read the surveillance scans for them.',
              [ 'sdhdAmar' ]
            ]
          ]
        },
        {
          title: 'Refer findings and high-risk moments',
          decision: 'An endocrine tumor center confirms, stages, and treats.',
          actions: [
            [
              'Raised metanephrines or an imaging finding',
              'Refer to a high-volume paraganglioma center. Head and neck tumors often warrant initial observation to characterize growth.',
              [ 'sdhdTaieb', 'sdhdAc150' ]
            ],
            [
              'Before planned surgery',
              'Confirm normal metanephrines; an undiagnosed secreting tumor is dangerous under anesthesia.',
              [ 'sdhdAc150' ]
            ],
            [
              'Planning a pregnancy',
              'Complete biochemical and imaging screening before conception; a secreting tumor in pregnancy endangers mother and fetus.',
              [ 'sdhdAmar', 'sdhdAc150' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Explain how the parent of origin shapes each relative’s risk.',
          actions: [
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives and, because SDHD is imprinted, to second-degree relatives on the transmitting side; each child has a 50% chance of inheriting it. Her children usually stay tumor-free, but a son who inherits it passes a tumor-prone copy to his children.',
              [ 'sdhdAc150', 'sdhdAndrews', 'sdhdMuth' ]
            ],
            [
              'Children with paternal inheritance',
              'Test only when screening would follow; screen from age 10–15 years.',
              [ 'sdhdAmar', 'sdhdAc150' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the parent of origin, coordinate surveillance here, refer findings.',
      summary: 'Full surveillance applies to paternal, de novo, or unknown origin.',
      steps: [
        {
          title: 'Establish the parent of origin',
          decision: 'Use parental or family results; if origin is unknown, manage as paternal.',
          actions: [
            [
              'Before surveillance starts',
              'Paternal, de novo, or unknown origin: follow the full schedule below.',
              [ 'sdhdAc150', 'sdhdAmar' ]
            ],
            [
              'Maternal inheritance confirmed',
              'Guidance diverges: the 2021 international consensus reached no agreement and AC150 applies its schedule only to paternal, de novo, or unknown origin, while the 2023 SDHD consensus supports screening including after maternal inheritance, without setting a schedule. Agree a plan with the specialist center, such as a baseline biochemical and MRI screen; test promptly for symptoms.',
              [ 'sdhdAmar', 'sdhdAc150', 'sdhdTaieb', 'sdhdAndrews' ]
            ],
            [
              'p.Pro81Leu (c.242C>T)',
              'Lower risk outside the head and neck; the specialist may tailor imaging. Do not stop surveillance without specialist review.',
              [ 'sdhdAndrews' ]
            ]
          ]
        },
        {
          title: 'Run the annual surveillance cycle',
          decision: 'Start at diagnosis in adults.',
          actions: [
            [
              'Every year from diagnosis',
              'Symptom review and blood pressure, preferably out-of-office: 130/80 mmHg under age 65 years, 135/85 mmHg from 65 years.',
              [ 'sdhdAmar', 'sdhdAc150' ]
            ],
            [
              'Every year from diagnosis',
              'Plasma free metanephrine and normetanephrine; not catecholamines or vanillylmandelic acid.',
              [ 'sdhdAmar', 'sdhdAc150' ]
            ],
            [ 'Every year from diagnosis', 'Complete blood count.', [ 'sdhdAc150' ] ],
            [
              'Headaches, sweating, palpitations, or new or labile hypertension',
              'Check plasma free metanephrines (or urinary fractionated metanephrines) promptly, without waiting for a surveillance visit; pheochromocytomas and sympathetic paragangliomas most often come to attention through symptoms of catecholamine excess or of a mass.',
              [ 'sdhdEndoSoc', 'sdhdAc150' ]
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
              [ 'sdhdAmar' ]
            ],
            [
              'Every 3 years after a normal baseline',
              'Whole-body MRI with the neck, reported for kidneys. AC150 lists every 3 years for SDHD; the 2021 consensus range is every 2–3 years, and the 2023 SDHD consensus sets at least every 2–3 years for patients who have had an SDHD tumor.',
              [ 'sdhdAc150', 'sdhdAmar', 'sdhdTaieb' ]
            ],
            [
              'Age 70 years with no tumor ever',
              'Every 5 years; stop at age 80 years (2021 international consensus). The 2023 SDHD consensus sets lifelong follow-up with no stop age for patients who have had an SDHD tumor; decide with the specialist center.',
              [ 'sdhdAmar', 'sdhdTaieb' ]
            ],
            [
              'Any stage',
              'No ultrasound for screening or follow-up. No separate kidney or GIST imaging; read the surveillance scans for them.',
              [ 'sdhdAmar' ]
            ]
          ]
        },
        {
          title: 'Refer findings and high-risk moments',
          decision: 'An endocrine tumor center confirms, stages, and treats.',
          actions: [
            [
              'Raised metanephrines or an imaging finding',
              'Refer to a high-volume paraganglioma center. Head and neck tumors often warrant initial observation to characterize growth.',
              [ 'sdhdTaieb', 'sdhdAc150' ]
            ],
            [
              'Before planned surgery',
              'Confirm normal metanephrines; an undiagnosed secreting tumor is dangerous under anesthesia.',
              [ 'sdhdAc150' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Explain how the parent of origin shapes each relative’s risk.',
          actions: [
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives and, because SDHD is imprinted, to second-degree relatives on the transmitting side; each child has a 50% chance of inheriting it, and a child who inherits it carries the tumor risk.',
              [ 'sdhdAc150', 'sdhdAndrews', 'sdhdMuth' ]
            ],
            [
              'Children with paternal inheritance',
              'Test only when screening would follow; screen from age 10–15 years.',
              [ 'sdhdAmar', 'sdhdAc150' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No separate schedule for renal cancer, GIST, or pituitary tumors; paraganglioma imaging covers renal and GIST findings.',
    sources: [ 'sdhdAmar' ]
  },
  otherGuidance: {
    title: 'Other tumor guidance',
    items: [
      {
        name: 'Renal cell carcinoma',
        text: 'Send a renal mass to urology with the SDHD result.',
        sources: [ 'sdhdAmar', 'sdhdAc150' ]
      },
      {
        name: 'Gastrointestinal stromal tumor',
        text: 'Investigate unexplained anemia or gastrointestinal bleeding promptly: they are the most common presenting features of GIST. SDH guidance does not name this trigger; AC150 includes an annual complete blood count in surveillance. Send a GIST to oncology with the SDHD result.',
        sources: [ 'sdhdBsgGist', 'sdhdAc150' ]
      }
    ]
  },
  closingNote: 'After a prior paraganglioma or pheochromocytoma, the treating endocrine, head and neck, or oncology team leads follow-up.',
  details: [
    {
      title: 'Severity',
      text: 'Mostly slow-growing head and neck paragangliomas, but multiple and bilateral tumors are common and disease can be locally aggressive, at a young age or late in its course.',
      sources: [ 'sdhdTaieb', 'sdhdAc150' ]
    },
    {
      title: 'Treatment if a tumor develops',
      text: 'A high-volume center balances surgery, radiotherapy, and observation; surgery is high risk and planned by an experienced multidisciplinary team.',
      sources: [ 'sdhdTaieb', 'sdhdAc150' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Recessive mitochondrial disease from two SDHD copies has limited evidence (ClinGen) and no established pathway. Refer to clinical genetics; this page covers one affected copy.',
    sources: [ 'sdhdClingen' ]
  },
  notes: [
    'The schedule follows ClinGen AC150 v2.0.0, which takes SDHD intervals from the most recent guidelines it reviewed, including the 2023 SDHD consensus, and the 2021 international consensus (Amar et al.). The 2023 SDHD consensus was read in PMC full text (PMC10182476); its surveillance recommendations (R25–R27) and lifelong follow-up address patients with SDHD tumors, and its maternal-inheritance screening and 90–100% lifetime statements sit in the introduction, not in graded recommendations. NCCN guidance was read only as summarized in AC150. The GeneReviews chapter was not accessible during this review; the 2014 Endocrine Society guideline was read as its abstract only (publisher full text behind a bot check). The anemia or bleeding trigger for GIST rests on general GIST guidance (British Sarcoma Group 2025), not on SDH-specific guidance. Muth 2019 was read as an abstract.',
    'Parent-of-origin rules come from AC150 and the international consensus; neither sets a schedule for carriers with maternal inheritance, and this reference does not invent one. The 2023 SDHD consensus supports screening after maternal inheritance without a schedule.',
    'Penetrance figures are cumulative risks from referred families, not remaining risk at the patient’s current age, and they may overstate risk for a carrier found on a screening panel. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'sdhdAc150', 'sdhdAmar', 'sdhdTaieb' ],
  sources: {
    sdhdEndoSoc: {
      title: 'Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline',
      label: 'Lenders et al. · J Clin Endocrinol Metab 2014',
      url: 'https://doi.org/10.1210/jc.2014-1498',
      type: 'Professional society guideline (GRADE)',
      note: 'Abstract read through Europe PMC (PMID 24893135); publisher full text behind a bot check. Initial biochemical testing for PPGL should include plasma free or urinary fractionated metanephrines; all positive results need follow-up. Cited for symptom-triggered testing; AC150 states that pheochromocytomas and sympathetic paragangliomas most often come to medical attention through signs and symptoms of catecholamine excess or of mass effect.'
    },
    sdhdBsgGist: {
      title: 'Gastrointestinal stromal tumour (GIST): British Sarcoma Group clinical practice guidelines',
      label: 'Judson et al. (British Sarcoma Group) · Br J Cancer 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11723931/',
      type: 'National clinical practice guideline',
      note: 'Full text read through Europe PMC. The most common symptoms of GIST include upper gastrointestinal bleeding and anaemia; standard risk models may not apply to SDH-deficient GIST. Cited for the anemia or bleeding trigger, which SDH-specific guidance does not state.'
    },
    sdhdMuth: {
      title: 'Genetic testing and surveillance guidelines in hereditary pheochromocytoma and paraganglioma',
      label: 'Muth et al. · J Intern Med 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30536464/',
      type: 'Swedish national guideline · abstract read',
      note: 'Carrier testing of healthy first-degree relatives, and second-degree relatives for maternally imprinted SDHD and SDHAF2 (abstract, via Europe PMC).'
    },
    sdhdAc150: {
      title: 'Hereditary Paraganglioma-Pheochromocytoma Syndromes: adult actionability summary report AC150',
      label: 'ClinGen AC150 v2.0.0 · 2026',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC150',
      type: 'Actionability report · literature search March 2026',
      note: 'Conditional SDHD surveillance (paternal, de novo, or unknown origin): annual visit, metanephrines, and blood count, MRI every 3 years from age 10 years; penetrance by age 18 years, tumor pattern, and metastatic risk.'
    },
    sdhdAmar: {
      title: 'International consensus on initial screening and follow-up of asymptomatic SDHx mutation carriers',
      label: 'Amar et al. · Nat Rev Endocrinol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205850/',
      type: 'International Delphi consensus · 29 experts, 12 countries',
      note: 'Screening tests, imaging regions and intervals, start age in children, maternal-transmission risk and absence of consensus, reduction at 70 years and stop at 80 years, and pregnancy.'
    },
    sdhdAndrews: {
      title: 'Tumour risks and genotype-phenotype correlations associated with germline variants in succinate dehydrogenase subunit genes SDHB, SDHC and SDHD',
      label: 'Andrews et al. · J Med Genet 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5992372/',
      type: 'Retrospective cohort · 876 carriers referred for testing',
      note: 'Paternal non-proband penetrance by age 60 years, p.Pro81Leu phenotype, maternal-transmission tumors, and renal tumor counts.'
    },
    sdhdClingen: {
      title: 'SDHD gene-disease validity curations',
      label: 'ClinGen gene validity · October 2026',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:10683',
      type: 'Curated gene-disease validity',
      note: 'SDHD: hereditary paraganglioma-pheochromocytoma (AD, definitive) and mitochondrial disease (AR, limited).'
    },
    sdhdTaieb: {
      title: 'Clinical consensus guideline on the management of phaeochromocytoma and paraganglioma in patients harbouring germline SDHD pathogenic variants',
      label: 'Taïeb et al. · Lancet Diabetes Endocrinol 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10182476/',
      type: 'International consensus guideline',
      note: 'Full text (PMC10182476). Scope: patients with SDHD PPGLs. Introduction: lifetime PPGL 90–100% after paternal transmission; PPGL screening for SDHD carriers including maternal inheritance. R6 initial observation of jugular, vagal, and carotid PGL; R25 annual blood pressure, clinical assessment, and biochemistry; R26 whole-body MRI at least every 2–3 years; R27 SSTR PET/CT on an individual basis; lifelong follow-up for patients.'
    }
  }
};
