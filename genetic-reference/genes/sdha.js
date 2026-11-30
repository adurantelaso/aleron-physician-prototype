/* SDHA: hereditary paraganglioma-pheochromocytoma record, built October 2026. */
export default {
  symbol: 'SDHA',
  meta: {
    full: 'succinate dehydrogenase complex flavoprotein subunit A',
    sub: 'Hereditary paraganglioma-pheochromocytoma',
    tags: 'SDHx PGL5 paraganglioma pheochromocytoma phaeochromocytoma PPGL low penetrance secondary finding incidental metanephrines GIST gastrointestinal stromal tumor renal kidney Leigh syndrome mitochondrial complex II succinate dehydrogenase'
  },
  genotype: 'Heterozygous',
  summary: 'SDHA raises the risk of paraganglioma, pheochromocytoma, GIST, and renal cancer, with the lowest penetrance of the SDH genes; most carriers never develop a tumor. Guidelines disagree on screening carriers without a family history, so surveillance is a shared decision.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Tumor',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk70', label: 'Risk by age 70 (%)' } ],
    rows: [
      {
        id: 'ppgl',
        name: 'Paraganglioma or pheochromocytoma',
        women: { risk70: '10%' },
        men: { risk70: '10%' }
      },
      {
        id: 'gist',
        name: 'Gastrointestinal stromal tumor',
        women: { risk70: 'Not established' },
        men: { risk70: 'Not established' }
      },
      {
        id: 'renal',
        name: 'Renal cell carcinoma',
        women: { risk70: 'Not established' },
        men: { risk70: 'Not established' }
      }
    ],
    note: 'Any SDHA-related manifestation in 56 non-index relatives found through family testing (95% CI 0–21%). All rows pool both sexes. Population-based estimates are lower.'
  },
  riskDetails: {
    notes: [
      'Case-population comparisons give lifetime estimates of 0.1–4.9%, closer to a carrier found on a panel. About 1% of people carry a rare SDHA missense variant and about 0.1% a loss-of-function variant.'
    ],
    sections: [
      {
        title: 'Paraganglioma or pheochromocytoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10% by age 70 years (95% CI 0–21%) for any SDHA manifestation in 56 non-index carriers from Dutch families; 0% by age 25 years. Lifetime from case-population comparisons: 1.7% (Bayesian estimate, Benn et al. 2018, as summarized in a 2024 review) and 0.1–4.9%. Index carriers diagnosed at median 43 years; tumors usually single. Metastatic in 12% of affected carriers (AC150), 10–33% across case series.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10% by age 70 years (95% CI 0–21%) for any SDHA manifestation in 56 non-index carriers from Dutch families; 0% by age 25 years. Lifetime from case-population comparisons: 1.7% (Bayesian estimate, Benn et al. 2018, as summarized in a 2024 review) and 0.1–4.9%. Index carriers diagnosed at median 43 years; tumors usually single. Metastatic in 12% of affected carriers (AC150), 10–33% across case series.'
          }
        ],
        sources: [ 'sdhaVanDerTuin', 'sdhaManiam', 'sdhaSkefos', 'sdhaAc150' ]
      },
      {
        title: 'Gastrointestinal stromal tumor',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: SDH-deficient, KIT and PDGFRA wild-type GIST; about 30% of patients with SDH-deficient GIST carry a germline SDHA variant. Carrier penetrance not evaluated.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: SDH-deficient, KIT and PDGFRA wild-type GIST; about 30% of patients with SDH-deficient GIST carry a germline SDHA variant. Carrier penetrance not evaluated.'
          }
        ],
        sources: [ 'sdhaSkefos', 'sdhaAc150', 'sdhaAmar' ]
      },
      {
        title: 'Renal cell carcinoma',
        rows: [
          { label: 'Women', text: 'SDH-deficient renal cell carcinoma reported; no carrier risk estimate.' },
          { label: 'Men', text: 'SDH-deficient renal cell carcinoma reported; no carrier risk estimate.' }
        ],
        sources: [ 'sdhaSkefos', 'sdhaAc150' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Decide surveillance with the patient, coordinate it here, refer findings.',
      summary: 'Screening before surgery or pregnancy and testing for symptoms apply to every carrier.',
      steps: [
        {
          title: 'Agree the surveillance decision',
          decision: 'Record the choice and its review date.',
          actions: [
            [
              'Before acting on the result',
              'Review the exact variant with genetics. In the FDA review of Invitae’s Common Hereditary Cancers Panel, SDHA had no deletion or duplication analysis, no exon 14 sequencing, and reduced reproducibility for small insertions and deletions in a low-mappability region; check whether the patient’s report lists the same limits.',
              [ 'sdhaFda' ]
            ],
            [
              'At disclosure',
              'Explain that most carriers never develop a tumor: at most about 10% by age 70 years in affected families, possibly far lower. Consider referral to a hereditary paraganglioma clinician.',
              [ 'sdhaVanDerTuin', 'sdhaManiam', 'sdhaSkefos' ]
            ],
            [
              'No personal or family history of an SDHA-related tumor',
              'Guidance diverges: the international consensus and AC150 apply surveillance, NCCN (2023 version) allows modified intervals given low penetrance, UK guidance recommends none for a secondary finding, and eviQ cautions against over-surveillance. A negative family history is not reassuring; most affected carriers have none.',
              [ 'sdhaSkefos', 'sdhaAc150', 'sdhaAmar' ]
            ]
          ]
        },
        {
          title: 'Keep chosen surveillance on schedule',
          decision: 'Prefer MRI to limit radiation.',
          actions: [
            [
              'Every year',
              'Symptom review, blood pressure, plasma free metanephrine and normetanephrine, and a complete blood count.',
              [ 'sdhaAc150', 'sdhaAmar' ]
            ],
            [
              'Adults, at the start',
              'Baseline MRI of head and neck, abdomen, and pelvis plus one whole-body PET-CT; dedicated chest imaging only if PET-CT is abnormal.',
              [ 'sdhaAmar' ]
            ],
            [
              'Every 2 years after a normal baseline',
              'Whole-body MRI with the neck. Consensus range every 2–3 years; NCCN (2023 version) allows longer intervals.',
              [ 'sdhaAc150', 'sdhaAmar', 'sdhaSkefos' ]
            ],
            [ 'Age 70 years with no tumor ever', 'Every 5 years; stop at age 80 years.', [ 'sdhaAmar' ] ]
          ]
        },
        {
          title: 'Screen at high-risk moments',
          decision: 'Applies whether or not surveillance was chosen.',
          actions: [
            [
              'Headaches, sweating, palpitations, or new or labile hypertension',
              'Check plasma free metanephrines (or urinary fractionated metanephrines) promptly, without waiting for a surveillance visit; pheochromocytomas and sympathetic paragangliomas most often come to attention through symptoms of catecholamine excess or of a mass.',
              [ 'sdhaEndoSoc', 'sdhaAc150' ]
            ],
            [
              'Before planned surgery',
              'Confirm normal metanephrines; an undiagnosed secreting tumor is dangerous under anesthesia.',
              [ 'sdhaAc150' ]
            ],
            [
              'Planning a pregnancy',
              'Complete biochemical and imaging screening before conception; a secreting tumor in pregnancy endangers mother and fetus.',
              [ 'sdhaAmar', 'sdhaAc150' ]
            ],
            [
              'Raised metanephrines or an imaging finding',
              'Refer to a high-volume paraganglioma center.',
              [ 'sdhaAc150', 'sdhaSkefos' ]
            ]
          ]
        },
        {
          title: 'Discuss relatives and reproduction',
          decision: 'Offer cascade testing; do not assume it.',
          actions: [
            [
              'Cancer genetics',
              'Discuss testing first-degree relatives; each child has a 50% chance of inheriting it. UK guidance does not recommend cascade testing after a secondary finding.',
              [ 'sdhaSkefos', 'sdhaClingen' ]
            ],
            [
              'Children, if the family chooses surveillance',
              'Test only when screening would follow; screen from age 10–15 years (consensus; AC150 from age 10 years). The youngest reported SDHA tumor was at age 8 years in a Dutch cohort; consensus experts also reported cases at 13 years.',
              [ 'sdhaAmar', 'sdhaAc150', 'sdhaSkefos' ]
            ],
            [
              'Partner also carries an SDHA variant',
              'Discuss Leigh syndrome and other recessive mitochondrial disease in a child with two affected copies.',
              [ 'sdhaClingen' ]
            ],
            [
              'Relative with an SDH-deficient tumor or a familial SDHA deletion',
              'A panel without SDHA copy-number analysis cannot exclude a deletion; use a laboratory that analyzes it.',
              [ 'sdhaFda' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Decide surveillance with the patient, coordinate it here, refer findings.',
      summary: 'Screening before surgery and testing for symptoms apply to every carrier.',
      steps: [
        {
          title: 'Agree the surveillance decision',
          decision: 'Record the choice and its review date.',
          actions: [
            [
              'Before acting on the result',
              'Review the exact variant with genetics. In the FDA review of Invitae’s Common Hereditary Cancers Panel, SDHA had no deletion or duplication analysis, no exon 14 sequencing, and reduced reproducibility for small insertions and deletions in a low-mappability region; check whether the patient’s report lists the same limits.',
              [ 'sdhaFda' ]
            ],
            [
              'At disclosure',
              'Explain that most carriers never develop a tumor: at most about 10% by age 70 years in affected families, possibly far lower. Consider referral to a hereditary paraganglioma clinician.',
              [ 'sdhaVanDerTuin', 'sdhaManiam', 'sdhaSkefos' ]
            ],
            [
              'No personal or family history of an SDHA-related tumor',
              'Guidance diverges: the international consensus and AC150 apply surveillance, NCCN (2023 version) allows modified intervals given low penetrance, UK guidance recommends none for a secondary finding, and eviQ cautions against over-surveillance. A negative family history is not reassuring; most affected carriers have none.',
              [ 'sdhaSkefos', 'sdhaAc150', 'sdhaAmar' ]
            ]
          ]
        },
        {
          title: 'Keep chosen surveillance on schedule',
          decision: 'Prefer MRI to limit radiation.',
          actions: [
            [
              'Every year',
              'Symptom review, blood pressure, plasma free metanephrine and normetanephrine, and a complete blood count.',
              [ 'sdhaAc150', 'sdhaAmar' ]
            ],
            [
              'Adults, at the start',
              'Baseline MRI of head and neck, abdomen, and pelvis plus one whole-body PET-CT; dedicated chest imaging only if PET-CT is abnormal.',
              [ 'sdhaAmar' ]
            ],
            [
              'Every 2 years after a normal baseline',
              'Whole-body MRI with the neck. Consensus range every 2–3 years; NCCN (2023 version) allows longer intervals.',
              [ 'sdhaAc150', 'sdhaAmar', 'sdhaSkefos' ]
            ],
            [ 'Age 70 years with no tumor ever', 'Every 5 years; stop at age 80 years.', [ 'sdhaAmar' ] ]
          ]
        },
        {
          title: 'Screen at high-risk moments',
          decision: 'Applies whether or not surveillance was chosen.',
          actions: [
            [
              'Headaches, sweating, palpitations, or new or labile hypertension',
              'Check plasma free metanephrines (or urinary fractionated metanephrines) promptly, without waiting for a surveillance visit; pheochromocytomas and sympathetic paragangliomas most often come to attention through symptoms of catecholamine excess or of a mass.',
              [ 'sdhaEndoSoc', 'sdhaAc150' ]
            ],
            [
              'Before planned surgery',
              'Confirm normal metanephrines; an undiagnosed secreting tumor is dangerous under anesthesia.',
              [ 'sdhaAc150' ]
            ],
            [
              'Raised metanephrines or an imaging finding',
              'Refer to a high-volume paraganglioma center.',
              [ 'sdhaAc150', 'sdhaSkefos' ]
            ]
          ]
        },
        {
          title: 'Discuss relatives and reproduction',
          decision: 'Offer cascade testing; do not assume it.',
          actions: [
            [
              'Cancer genetics',
              'Discuss testing first-degree relatives; each child has a 50% chance of inheriting it. UK guidance does not recommend cascade testing after a secondary finding.',
              [ 'sdhaSkefos', 'sdhaClingen' ]
            ],
            [
              'Children, if the family chooses surveillance',
              'Test only when screening would follow; screen from age 10–15 years (consensus; AC150 from age 10 years). The youngest reported SDHA tumor was at age 8 years in a Dutch cohort; consensus experts also reported cases at 13 years.',
              [ 'sdhaAmar', 'sdhaAc150', 'sdhaSkefos' ]
            ],
            [
              'Partner also carries an SDHA variant',
              'Discuss Leigh syndrome and other recessive mitochondrial disease in a child with two affected copies.',
              [ 'sdhaClingen' ]
            ],
            [
              'Relative with an SDH-deficient tumor or a familial SDHA deletion',
              'A panel without SDHA copy-number analysis cannot exclude a deletion; use a laboratory that analyzes it.',
              [ 'sdhaFda' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No separate schedule for renal cancer, GIST, or pituitary tumors; paraganglioma imaging covers renal and GIST findings when surveillance is chosen. Without surveillance, rely on symptoms and the anemia or bleeding trigger under GIST guidance.',
    sources: [ 'sdhaAmar', 'sdhaBsgGist' ]
  },
  otherGuidance: {
    title: 'Other tumor guidance',
    items: [
      {
        name: 'Gastrointestinal stromal tumor',
        text: 'Investigate unexplained anemia or gastrointestinal bleeding promptly: they are the most common presenting features of GIST. SDH guidance does not name this trigger; AC150 includes an annual complete blood count in surveillance. Send a GIST to oncology with the SDHA result.',
        sources: [ 'sdhaBsgGist', 'sdhaAc150' ]
      },
      {
        name: 'Renal cell carcinoma',
        text: 'Ask that abdominal MRI report the kidneys; send a renal mass to urology with the SDHA result.',
        sources: [ 'sdhaAmar', 'sdhaSkefos' ]
      }
    ]
  },
  closingNote: 'After a prior SDHA-related tumor, the treating team leads follow-up; the low-penetrance framing does not apply.',
  details: [
    {
      title: 'Association evidence',
      text: 'Gene-disease link definitive; ClinGen rates surveillance actionability limited, the lowest of the SDH genes (tied with SDHAF2). Most results are secondary findings: 33 of 37 carriers in one series.',
      sources: [ 'sdhaClingen', 'sdhaAc150', 'sdhaSkefos' ]
    },
    {
      title: 'Treatment if a tumor develops',
      text: 'Surgery is the only cure; it is high risk and planned by an experienced multidisciplinary team.',
      sources: [ 'sdhaAc150' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Two affected copies cause autosomal recessive mitochondrial disease (ClinGen definitive), including Leigh syndrome (moderate), managed by metabolic and neurology specialists. A dominant mitochondrial link for single variants has limited evidence and no clinical action.',
    sources: [ 'sdhaClingen' ]
  },
  notes: [
    'The schedule follows ClinGen AC150 v2.0.0 and the 2021 international consensus (Amar et al.). NCCN version 1.2023, eviQ version 3, and the 2023 UK SDHA guidance (Hanson et al.) were read only as summarized in Skefos et al. 2024; the primary documents were not accessed. The GeneReviews chapter was not accessible during this review; the 2014 Endocrine Society guideline was read as its abstract only (publisher full text behind a bot check). The anemia or bleeding trigger for GIST rests on general GIST guidance (British Sarcoma Group 2025), not on SDH-specific guidance. The Maniam study was read as an abstract.',
    'Laboratory limit: the FDA decision summary for Invitae’s Common Hereditary Cancers Panel (2023) lists no SDHA copy-number analysis, no sequencing of exon 14, and exons 6–8 limited to coding sequence ±10 bp. Whether test 16001 shares these limits was not confirmed; the patient’s report lists the limits that applied.',
    'Penetrance figures are cumulative risks, not remaining risk at the patient’s current age. The family-based estimate likely overstates risk for a carrier found on a screening panel. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'sdhaAc150', 'sdhaAmar', 'sdhaSkefos', 'sdhaFda' ],
  sources: {
    sdhaAc150: {
      title: 'Hereditary Paraganglioma-Pheochromocytoma Syndromes: adult actionability summary report AC150',
      label: 'ClinGen AC150 v2.0.0 · 2026',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC150',
      type: 'Actionability report · literature search March 2026',
      note: 'SDHA surveillance (annual visit, metanephrines, and blood count, MRI every 2 years from age 10 years), non-proband penetrance, metastatic risk, and limited actionability.'
    },
    sdhaAmar: {
      title: 'International consensus on initial screening and follow-up of asymptomatic SDHx mutation carriers',
      label: 'Amar et al. · Nat Rev Endocrinol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205850/',
      type: 'International Delphi consensus · 29 experts, 12 countries',
      note: 'Screening tests, imaging regions and intervals, start age in children, reduction at 70 years and stop at 80 years, pregnancy, and the rule against separate RCC or GIST imaging.'
    },
    sdhaClingen: {
      title: 'SDHA gene-disease validity curations',
      label: 'ClinGen gene validity · October 2026',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:10680',
      type: 'Curated gene-disease validity',
      note: 'SDHA: hereditary paraganglioma-pheochromocytoma (AD, definitive), mitochondrial disease (AR, definitive), Leigh syndrome (AR, moderate), mitochondrial disease (AD, limited).'
    },
    sdhaVanDerTuin: {
      title: 'Clinical aspects of SDHA-related pheochromocytoma and paraganglioma: a nationwide study',
      label: 'van der Tuin et al. · JCEM 2018',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29177515/',
      type: 'Nationwide retrospective cohort · Netherlands',
      note: 'Penetrance of 10% by age 70 years (95% CI 0–21%) in 56 non-index carriers; index median age 43 years.'
    },
    sdhaManiam: {
      title: 'Pathogenicity and penetrance of germline SDHA variants in pheochromocytoma and paraganglioma (PPGL)',
      label: 'Maniam et al. · J Endocr Soc 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6030830/',
      type: 'Case-population frequency comparison · abstract read',
      note: 'Case-population penetrance of 0.1–4.9%; about 1% and 0.1% of gnomAD carry rare missense and loss-of-function SDHA variants.'
    },
    sdhaSkefos: {
      title: 'SDHA secondary findings in germline testing: counseling and surveillance considerations',
      label: 'Skefos et al. · Endocr Oncol 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11103753/',
      type: 'Clinical commentary with guideline comparison',
      note: 'Full text read through Europe PMC. Penetrance range across studies (including the Benn 2018 Bayesian 1.7%, not read directly), earliest reported SDHA tumors at ages 8 and 15 years, metastatic proportions, GIST share, secondary-finding frequency, and a comparison of NCCN (version 1.2023), eviQ, UK, Swedish, and consensus guidance.'
    },
    sdhaEndoSoc: {
      title: 'Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline',
      label: 'Lenders et al. · J Clin Endocrinol Metab 2014',
      url: 'https://doi.org/10.1210/jc.2014-1498',
      type: 'Professional society guideline (GRADE)',
      note: 'Abstract read through Europe PMC (PMID 24893135); publisher full text behind a bot check. Initial biochemical testing for PPGL should include plasma free or urinary fractionated metanephrines; all positive results need follow-up. Cited for symptom-triggered testing; AC150 states that pheochromocytomas and sympathetic paragangliomas most often come to medical attention through signs and symptoms of catecholamine excess or of mass effect.'
    },
    sdhaBsgGist: {
      title: 'Gastrointestinal stromal tumour (GIST): British Sarcoma Group clinical practice guidelines',
      label: 'Judson et al. (British Sarcoma Group) · Br J Cancer 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11723931/',
      type: 'National clinical practice guideline',
      note: 'Full text read through Europe PMC. The most common symptoms of GIST include upper gastrointestinal bleeding and anaemia; standard risk models may not apply to SDH-deficient GIST. Cited for the anemia or bleeding trigger, which SDH-specific guidance does not state.'
    },
    sdhaFda: {
      title: 'Evaluation of automatic class III designation for Invitae Common Hereditary Cancers Panel: decision summary',
      label: 'FDA DEN210011 · 2023',
      url: 'https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN210011.pdf',
      type: 'Regulatory decision summary · laboratory assay limits',
      note: 'Invitae assay limits listed for SDHA: no copy-number analysis, no exon 14 sequencing, and reduced indel reproducibility in a low-mappability region.'
    }
  }
};
