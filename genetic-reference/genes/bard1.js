// BARD1 record in the reference format. Shared keys cited here and defined in data.js: breastDiagnosis, cancerPrognosis, acmg.
export default {
  symbol: 'BARD1',
  meta: {
    full: 'BRCA1 associated RING domain 1',
    sub: 'Moderate-risk breast cancer',
    tags: 'breast cancer triple-negative ER-negative hereditary breast cancer neuroblastoma ovarian disputed'
  },
  genotype: 'Heterozygous',
  summary: 'A BARD1 variant moderately raises breast cancer risk in women, mainly ER-negative and triple-negative disease. The ovarian link is disputed; no other adult cancer link is established.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '17–30% (moderate-risk band)', odds: '2.09' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'ovarian',
        name: 'Ovarian cancer (association disputed)',
        women: { risk: 'Not established', odds: 'Not established' },
        men: null
      }
    ],
    note: 'Protein-truncating variants. BCAC places the age-80 breast risk in the 17–30% moderate-risk band; no point estimate is published. An OR of 2.09 means about twice the odds of breast cancer, not a 2.09-fold lifetime probability.'
  },
  riskDetails: {
    notes: [
      'Rare missense variants as a class showed no breast association (OR 1.00, 95% CI 0.89–1.12); confirm a missense variant is classified pathogenic on its own evidence.'
    ],
    sections: [
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: 'Lifetime 17–30% (NCCN moderate-risk band, no stated horizon); BCAC places its age-80 estimate in the same range. BCAC OR 2.09 (95% CI 1.35–3.23), population-based (62 of 48,826 cases, 32 of 50,703 controls). CARRIERS OR 1.37 (95% CI 0.87–2.16), not significant. CARRIERS by subtype: ER-negative 2.52 (95% CI 1.18–5.00), triple-negative 3.18 (95% CI 1.16–7.42), ER-positive 0.91 (95% CI 0.49–1.64). BCAC: highest ORs for ER-negative and triple-negative disease.'
          },
          {
            label: 'Men',
            text: 'Not established; insufficient evidence for cancers other than female breast.'
          }
        ],
        sources: [ 'bard1Bcac', 'bard1Carriers', 'bard1Force', 'bard1ForceRisk' ]
      },
      {
        title: 'Ovarian cancer (association disputed)',
        rows: [
          {
            label: 'Women',
            text: 'ClinGen: Disputed (August 29, 2024). No significant frequency difference between ovarian cancer cases and controls (P = .39). Clinical testing series: standardized risk ratio 1.28 (95% CI 0.55–2.51) against ExAC.'
          }
        ],
        sources: [ 'bard1ClinGen', 'bard1Ramus', 'bard1Lilyquist', 'bard1ForceRisk' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate breast screening here; refer MRI and prevention decisions.',
      summary: 'No ovarian action on BARD1 alone.',
      steps: [
        {
          title: 'Schedule breast screening',
          decision: 'Start earlier if a relative was diagnosed young.',
          actions: [
            [
              'Age 25 years onward',
              'Breast awareness and clinical breast examination every 6–12 months.',
              [ 'bard1Force' ]
            ],
            [
              'Age 40 years onward, or earlier by family history',
              'Annual mammography; discuss annual breast MRI with and without contrast.',
              [ 'bard1Force' ]
            ],
            [ 'Age 75 years', 'Decide whether to continue, stop, or change screening.', [ 'bard1Force' ] ]
          ]
        },
        {
          title: 'Refer for prevention review',
          decision: 'If a high-risk breast plan exists, confirm its timing instead.',
          actions: [
            [
              'High-risk breast clinic',
              'Individualized risk estimate with family history, MRI decision, and risk-reducing medication such as tamoxifen. Mastectomy benefit is not shown for BARD1; consider it only on personal and family history.',
              [ 'bard1Force' ]
            ],
            [
              'Ovarian cancer in the family',
              'Refer to genetics or gynecologic oncology to assess the family history. No ovarian screening or risk-reducing salpingo-oophorectomy for BARD1 alone.',
              [ 'bard1ClinGen', 'bard1ForceRisk' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Breast symptom or abnormal imaging',
              'Arrange diagnostic breast assessment.',
              [ 'breastDiagnosis' ]
            ],
            [
              'Cancer genetics',
              'Confirm the variant and offer predictive testing to adult relatives; each child has a 50% chance of inheriting it, which is not a 50% chance of cancer. No biallelic BARD1 condition is curated, so partner testing is not routinely indicated.',
              [ 'bard1ClinGen', 'bard1Force' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Keep population screening current here; refer relatives for testing.',
      summary: 'No established BARD1 risk or schedule for men; the result matters mainly for female relatives.',
      steps: [
        {
          title: 'Keep population screening current',
          decision: 'BARD1 alone does not change the schedule.',
          actions: [
            [
              'Adult men',
              'Population prostate, colorectal, and lung screening, adjusted for family history.',
              [ 'bard1Force' ]
            ]
          ]
        },
        {
          title: 'Arrange testing of relatives',
          decision: 'Female carriers need the women’s breast plan.',
          actions: [
            [
              'Cancer genetics',
              'Confirm the variant and offer predictive testing to adult relatives; each child has a 50% chance of inheriting it, which is not a 50% chance of cancer. No biallelic BARD1 condition is curated, so partner testing is not routinely indicated.',
              [ 'bard1ClinGen', 'bard1Force' ]
            ]
          ]
        },
        {
          title: 'Assess new findings',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Breast or nipple change',
              'Arrange diagnostic assessment. Male breast cancer risk is not established for BARD1.',
              [ 'breastDiagnosis', 'bard1ForceRisk' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Ovarian cancer, neuroblastoma, and other cancers have no BARD1-specific screening; use population guidelines and family history.',
    sources: [ 'bard1Force', 'bard1ClinGen' ]
  },
  otherGuidance: {
    title: 'Other cancer guidance',
    items: [
      {
        name: 'Childhood neuroblastoma',
        text: 'Included in BARD1 cancer predisposition on emerging case-control evidence. No surveillance schedule for carrier children; ClinGen pediatric actionability was ruled out early for insufficient evidence (2022).',
        sources: [ 'bard1ClinGen', 'bard1Gencc' ],
        populations: [ 'women', 'men' ]
      }
    ]
  },
  closingNote: 'After cancer, coordinate this plan with oncology.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen: BARD1 cancer predisposition Definitive (autosomal dominant, September 3, 2024), with strong breast and emerging neuroblastoma evidence; familial ovarian cancer Disputed. ClinGen adult actionability Moderate (May 14, 2024); pediatric actionability ruled out early for insufficient evidence (September 12, 2022). The CARRIERS estimate falls within the BCAC confidence interval.',
      sources: [ 'bard1ClinGen', 'bard1Gencc', 'bard1Bcac', 'bard1Carriers' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'ER-negative and triple-negative tumors are more common, which bears on imaging and treatment. Olaparib is labeled for BARD1 in metastatic castration-resistant prostate cancer after enzalutamide or abiraterone; no other BARD1-specific treatment change.',
      sources: [ 'bard1Olaparib', 'cancerPrognosis', 'bard1Carriers' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic BARD1 condition is curated. Refer to clinical genetics; the risks and plan on this page do not apply.',
    sources: [ 'bard1ClinGen' ]
  },
  notes: [
    'Screening follows NCCN version 1.2027 as summarized by FORCE (updated September 20, 2026); the primary NCCN document was not accessed. No GeneReviews chapter, eviQ protocol, or ACMG practice resource specific to BARD1 was located in this review.',
    'The table uses the BCAC breast OR because it comes from the larger population-based analysis and is statistically significant; the CARRIERS estimate is shown in the details. BCAC states its age-80 estimate for BARD1 falls in the 17–30% moderate band; the exact value appears only in a figure, so the table shows the band rather than a read-off value.',
    'Breast imaging intensity depends on individualized risk. A strong family history can raise risk well above the moderate band, and specialist risk models may change the MRI decision.',
    'Figures are cumulative risk estimates, not remaining risk at the patient’s current age. An unestablished estimate does not mean zero risk.',
    'Guidance assumes a confirmed pathogenic or likely pathogenic variant. A variant of uncertain significance does not receive these risks or this plan.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'bard1Force', 'bard1Bcac', 'bard1Carriers', 'acmg' ],
  sources: {
    bard1Force: {
      title: 'BARD1: screening and prevention',
      label: 'FORCE · BARD1 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/bard1/risk-management',
      type: 'Advocacy summary of NCCN version 1.2027 · updated September 20, 2026',
      note: 'Secondhand NCCN summary: breast awareness and clinical breast exam every 6–12 months from age 25 years; annual mammography and discussion of annual MRI from age 40 years; risk-reducing medication; benefit of risk-reducing mastectomy not shown; population screening for other cancers.'
    },
    bard1ForceRisk: {
      title: 'BARD1: cancer risk',
      label: 'FORCE · BARD1 cancer risk',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/bard1/cancer-risk',
      type: 'Advocacy summary of NCCN version 1.2027 · updated September 20, 2026',
      note: 'Female breast cancer lifetime risk 17–30%; not enough evidence for a link with other cancers.'
    },
    bard1Bcac: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Dorling et al. (BCAC) · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Case-control study',
      note: 'Population-based studies: BARD1 protein-truncating variants OR 2.09 (95% CI 1.35–3.23), 62 of 48,826 cases and 32 of 50,703 controls; rare missense OR 1.00 (0.89–1.12); higher OR for estrogen-receptor-negative and triple-negative disease.'
    },
    bard1Carriers: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. (CARRIERS) · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8127622/',
      type: 'Population-based case-control study',
      note: 'BARD1 OR 1.37 (95% CI 0.87–2.16) overall; estrogen-receptor-negative 2.52 (1.18–5.00), triple-negative 3.18 (1.16–7.42), estrogen-receptor-positive 0.91 (0.49–1.64). Adjusted for study, age, family history, and race or ethnic group.'
    },
    bard1ClinGen: {
      title: 'BARD1 gene-disease validity',
      label: 'ClinGen · BARD1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:952',
      type: 'Expert curation',
      note: 'BARD1-related cancer predisposition: Definitive, autosomal dominant (September 3, 2024). Familial ovarian cancer: Disputed (August 29, 2024). No curated autosomal recessive condition. Adult actionability Moderate (05/14/2024); pediatric actionability N/A, insufficient evidence, early rule-out (09/12/2022).'
    },
    bard1Gencc: {
      title: 'BARD1-related cancer predisposition: ClinGen submission',
      label: 'GenCC · ClinGen BARD1 curation',
      url: 'https://thegencc.org/submissions/GENCC_000102-HGNC_952-MONDO_0700267-HP_0000006-GENCC_100001',
      type: 'Expert curation record',
      note: 'Breast cancer and neuroblastoma lumped into one curation; neuroblastoma described as emerging evidence; ovarian cancer split out because of conflicting evidence.'
    },
    bard1Ramus: {
      title: 'Germline mutations in the BRIP1, BARD1, PALB2, and NBN genes in women with ovarian cancer',
      label: 'Ramus et al. · JNCI 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26315354/',
      type: 'Case-control study',
      note: 'Abstract read: BARD1 deleterious variant frequency did not differ significantly between ovarian cancer cases and controls (P = .39).'
    },
    bard1Lilyquist: {
      title: 'Frequency of mutations in a large series of clinically ascertained ovarian cancer cases tested on multi-gene panels compared to reference controls',
      label: 'Lilyquist et al. · Gynecol Oncol 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5801741/',
      type: 'Clinical testing cohort with public reference data',
      note: 'BARD1 standardized risk ratio 1.28 (95% CI 0.55–2.51) against ExAC non-Finnish European controls, not significant; unadjusted, and not an odds ratio.'
    },
    bard1Olaparib: {
      title: 'Lynparza (olaparib) prescribing information',
      label: 'FDA · Olaparib label, revised July 2025',
      url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/208558s031lbl.pdf',
      type: 'Drug label',
      note: 'Indication for germline or somatic homologous recombination repair gene-mutated metastatic castration-resistant prostate cancer; BARD1 is in the listed gene set.'
    }
  }
};
