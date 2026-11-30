
export default {
  symbol: 'MET',
  meta: {
    full: 'MET proto-oncogene, receptor tyrosine kinase',
    sub: 'Hereditary papillary renal carcinoma',
    tags: 'HPRC hereditary papillary renal cell carcinoma type 1 kidney renal tumors multifocal bilateral tyrosine kinase activating missense DFNB97 hearing loss'
  },
  genotype: 'Heterozygous activating variant',
  summary: 'Activating MET missense variants cause hereditary papillary renal carcinoma: many small, slow-growing type 1 papillary kidney cancers in both kidneys, with high penetrance by old age in the families studied. Truncating MET variants are not expected to cause it.',
  table: {
    caption: 'Kidney cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 years (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'prcc',
        name: 'Papillary renal cell carcinoma, type 1',
        women: { risk: '90%', odds: 'Not established' },
        men: { risk: '90%', odds: 'Not established' }
      }
    ],
    note: 'Activating variants only. A few large families; sexes pooled.'
  },
  riskDetails: {
    notes: [
      'Estimates come from families ascertained through kidney cancer; risk for a person found on a panel may be lower. ERN GENTURIS calls penetrance estimates discordant.'
    ],
    sections: [
      {
        title: 'Papillary renal cell carcinoma, type 1',
        rows: [
          {
            label: 'Women',
            text: '90% by age 80 years (ClinGen; sexes pooled; no CI reported). A 2025 review describes penetrance close to 100% by age 80 years, while the 1997 family study described reduced penetrance and ERN GENTURIS calls estimates discordant; all estimates come from a few large families. Onset typically 50–70 years; average 45 years in one series of 10 families; mean below 45 years (ERN GENTURIS); median 46–63 years in three early-onset families. Bilateral, multifocal (sometimes thousands of microscopic lesions per kidney), low grade, and slow-growing, but some metastasize.'
          },
          {
            label: 'Men',
            text: '90% by age 80 years (ClinGen; sexes pooled; no CI reported). A 2025 review describes penetrance close to 100% by age 80 years, while the 1997 family study described reduced penetrance and ERN GENTURIS calls estimates discordant; all estimates come from a few large families. Onset typically 50–70 years; average 45 years in one series of 10 families; mean below 45 years (ERN GENTURIS); median 46–63 years in three early-onset families. Bilateral, multifocal (sometimes thousands of microscopic lesions per kidney), low grade, and slow-growing, but some metastasize.'
          }
        ],
        sources: [ 'metClinGen', 'metNccn', 'metErn', 'metFamilies', 'metEarlyOnset' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm an activating variant, image kidneys here, refer tumors at 3 cm.',
      summary: 'Imaging starts at age 30–35 years.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Check the variant and the condition the laboratory names.',
          actions: [
            [
              'Missense variant in the tyrosine kinase domain, reported for papillary renal carcinoma',
              'Follow this plan.',
              [ 'metErn', 'metFamilies' ]
            ],
            [
              'Nonsense, frameshift, splice, or other loss-of-function variant',
              'Every reported variant causing hereditary papillary renal carcinoma is an activating missense change in the tyrosine kinase domain, so a loss-of-function variant is not expected to cause it. Confirm with the laboratory before omitting kidney surveillance, and ask which condition it was classified for (loss-of-function variants are linked to recessive hearing loss).',
              [ 'metErn', 'metDeafness' ]
            ],
            [
              'Condition not named clearly',
              'Confirm the classification with the laboratory or cancer genetics before imaging.',
              [ 'metErn' ]
            ]
          ]
        },
        {
          title: 'Order kidney imaging',
          decision: 'Track lesion sizes over time.',
          actions: [
            [
              'Age 30–35 years, or 10 years before the earliest kidney cancer in the family',
              'Start renal imaging.',
              [ 'metClinGen' ]
            ],
            [
              'Modality and interval',
              'Contrast MRI (preferred) or CT every 1–2 years from age 30 years (NCCN). ERN GENTURIS recommends MRI and calls ultrasound and CT inadequate for these small hypovascular tumors; ClinGen prefers CT and starts at 30–35 years. Do not rely on ultrasound.',
              [ 'metNccn', 'metErn', 'metClinGen' ]
            ],
            [
              'Tumors present',
              'Set the interval by lesion size, from every 3–6 months to every 2–3 years.',
              [ 'metClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer for surgery at 3 cm',
          decision: 'Preserve kidney function across many future tumors.',
          actions: [
            [
              'Largest solid tumor reaches 3 cm',
              'Refer to urology for nephron-sparing surgery, removing all reachable lesions in that kidney.',
              [ 'metClinGen', 'metErn' ]
            ],
            [ 'Metastatic disease', 'Refer to oncology; MET inhibitors are under study.', [ 'metErn' ] ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Relatives who test negative skip imaging.',
          actions: [
            [
              'Cancer genetics',
              'Offer counseling and testing to at-risk adult relatives before imaging would start. Each child has a 50% chance of inheriting the variant.',
              [ 'metNccn', 'metErn' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm an activating variant, image kidneys here, refer tumors at 3 cm.',
      summary: 'Imaging starts at age 30–35 years.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Check the variant and the condition the laboratory names.',
          actions: [
            [
              'Missense variant in the tyrosine kinase domain, reported for papillary renal carcinoma',
              'Follow this plan.',
              [ 'metErn', 'metFamilies' ]
            ],
            [
              'Nonsense, frameshift, splice, or other loss-of-function variant',
              'Every reported variant causing hereditary papillary renal carcinoma is an activating missense change in the tyrosine kinase domain, so a loss-of-function variant is not expected to cause it. Confirm with the laboratory before omitting kidney surveillance, and ask which condition it was classified for (loss-of-function variants are linked to recessive hearing loss).',
              [ 'metErn', 'metDeafness' ]
            ],
            [
              'Condition not named clearly',
              'Confirm the classification with the laboratory or cancer genetics before imaging.',
              [ 'metErn' ]
            ]
          ]
        },
        {
          title: 'Order kidney imaging',
          decision: 'Track lesion sizes over time.',
          actions: [
            [
              'Age 30–35 years, or 10 years before the earliest kidney cancer in the family',
              'Start renal imaging.',
              [ 'metClinGen' ]
            ],
            [
              'Modality and interval',
              'Contrast MRI (preferred) or CT every 1–2 years from age 30 years (NCCN). ERN GENTURIS recommends MRI and calls ultrasound and CT inadequate for these small hypovascular tumors; ClinGen prefers CT and starts at 30–35 years. Do not rely on ultrasound.',
              [ 'metNccn', 'metErn', 'metClinGen' ]
            ],
            [
              'Tumors present',
              'Set the interval by lesion size, from every 3–6 months to every 2–3 years.',
              [ 'metClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer for surgery at 3 cm',
          decision: 'Preserve kidney function across many future tumors.',
          actions: [
            [
              'Largest solid tumor reaches 3 cm',
              'Refer to urology for nephron-sparing surgery, removing all reachable lesions in that kidney.',
              [ 'metClinGen', 'metErn' ]
            ],
            [ 'Metastatic disease', 'Refer to oncology; MET inhibitors are under study.', [ 'metErn' ] ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Relatives who test negative skip imaging.',
          actions: [
            [
              'Cancer genetics',
              'Offer counseling and testing to at-risk adult relatives before imaging would start. Each child has a 50% chance of inheriting the variant.',
              [ 'metNccn', 'metErn' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No extrarenal manifestations are established; no screening outside the kidney.',
    sources: [ 'metErn' ]
  },
  otherGuidance: null,
  closingNote: 'After kidney surgery, coordinate imaging with urology.',
  details: [
    {
      title: 'Severity',
      text: 'Metastasis and death from kidney cancer occur. Repeated surgery threatens kidney function; bilateral nephrectomy and dialysis are a last resort.',
      sources: [ 'metClinGen', 'metEarlyOnset' ]
    },
    {
      title: 'Evidence for surveillance',
      text: 'Family series only; no study compares outcomes with and without surveillance.',
      sources: [ 'metClinGen', 'metErn' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Partial nephrectomy by the 3 cm rule; percutaneous ablation and MET-targeted drugs in selected cases.',
      sources: [ 'metClinGen', 'metErn' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Biallelic loss-of-function MET variants are reported in a few families with nonsyndromic recessive hearing loss (DFNB97); ClinGen rates the link limited. Unrelated to kidney cancer: this plan does not apply, and a single loss-of-function variant carries no established risk beyond reproductive counseling.',
    sources: [ 'metDeafness' ]
  },
  notes: [
    'Penetrance and surveillance come from the ClinGen 2022 summary, the ERN GENTURIS HPRC summary (updated April 2023), and the NCCN Kidney Cancer v3.2025 renal schedule as tabulated in a 2025 review; the primary NCCN document was not accessed. No GeneReviews chapter covers this condition.',
    'Modality advice conflicts: ClinGen calls CT the modality of choice, while ERN GENTURIS and NCCN prefer MRI. This reference uses MRI to limit lifetime radiation.',
    'Figures are cumulative risks, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'metClinGen', 'metErn', 'metNccn' ],
  sources: {
    metClinGen: {
      title: 'Familial papillary renal cell carcinoma 1: adult actionability report AC091',
      label: 'ClinGen Actionability · AC091 2022',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC091',
      type: 'Evidence summary',
      note: 'Penetrance 90% by age 80 years; imaging from 30–35 years; size-based intervals; 3 cm rule.'
    },
    metErn: {
      title: 'Hereditary papillary renal cell carcinoma (HPRC)',
      label: 'ERN GENTURIS · HPRC 2023',
      url: 'https://www.genturis.eu/l=eng/thematic-disease-groups/other-rare-genturis/hereditary-papillary-renal-cell-carcinoma.html',
      type: 'European reference network summary · April 2023',
      note: 'Activating tyrosine kinase domain missense variants only; MRI preferred; 3 cm rule; no extrarenal features.'
    },
    metNccn: {
      title: 'Genetic testing and counselling for hereditary renal carcinoma: what do clinicians need to know?',
      label: 'Re et al. · Eur Urol Open Sci 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12630327/',
      type: 'Review',
      note: 'Table 1 reproduces the NCCN Kidney Cancer v3.2025 schedule: abdominal MRI (preferred) or CT every 1–2 years from 30 years for HPRC. Text: HPRC penetrance close to 100% by age 80 years; cascade testing of at-risk relatives, timed by the age of renal cancer onset in the syndrome.'
    },
    metFamilies: {
      title: 'Germline and somatic mutations in the tyrosine kinase domain of the MET proto-oncogene in papillary renal carcinomas',
      label: 'Schmidt et al. · Nat Genet 1997',
      url: 'https://pubmed.ncbi.nlm.nih.gov/9140397/',
      type: 'Family linkage and mutation study',
      note: 'Activating missense variants in the MET tyrosine kinase domain cause the condition.'
    },
    metEarlyOnset: {
      title: 'Early onset hereditary papillary renal carcinoma: germline missense mutations in the tyrosine kinase domain of the MET proto-oncogene',
      label: 'Schmidt et al. · J Urol 2004',
      url: 'https://pubmed.ncbi.nlm.nih.gov/15371818/',
      type: 'Family study',
      note: 'Median age at first kidney tumor 46–63 years in three families; metastasis and death occur.'
    },
    metDeafness: {
      title: 'Further evidence for the implication of the MET gene in non-syndromic autosomal recessive deafness',
      label: 'Human Heredity · MET DFNB97 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31801140/',
      type: 'Family report',
      note: 'Recessive MET hearing loss (DFNB97); the ClinGen "limited" rating was read from the project’s gene-association file, not directly.'
    }
  }
};
