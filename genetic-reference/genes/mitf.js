
export default {
  symbol: 'MITF',
  meta: {
    full: 'melanocyte inducing transcription factor',
    sub: 'Melanoma risk allele E318K',
    tags: 'MITF E318K p.Glu318Lys melanoma multiple primary melanoma nevi renal cell carcinoma kidney pheochromocytoma paraganglioma Waardenburg syndrome type 2 hearing loss'
  },
  genotype: 'Heterozygous p.Glu318Lys (E318K)',
  summary: 'MITF E318K is a moderate-risk melanoma allele, roughly doubling to tripling melanoma odds, linked to multiple primary melanomas and high nevus counts. A reported kidney cancer risk has not been replicated. Loss-of-function MITF variants cause Waardenburg syndrome type 2, not cancer risk.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 years (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'melanoma',
        name: 'Cutaneous melanoma',
        women: { risk: 'Not established', odds: '2.55' },
        men: { risk: 'Not established', odds: '2.55' }
      },
      {
        id: 'renal',
        name: 'Renal cell carcinoma',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'ppgl',
        name: 'Pheochromocytoma and paraganglioma',
        women: { risk: 'Not established', odds: '3.19', preliminary: true },
        men: { risk: 'Not established', odds: '3.19', preliminary: true }
      }
    ],
    note: 'E318K only; sexes pooled. † Preliminary: single study, not replicated.'
  },
  riskDetails: {
    notes: [
      'E318K is a gain-of-function change that impairs MITF SUMOylation. No other MITF variant has shown a significant cancer risk.'
    ],
    sections: [
      {
        title: 'Cutaneous melanoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 2.55 (95% CI 1.90–3.43); 2026 meta-analysis of 11 case-control studies: 2.1% of 8,606 patients against 0.8% of 17,953 controls. E318K was found in up to 2.6% of patients with multiple primary melanomas against 1.0% of those with one melanoma; single-study ORs up to 4.45. Nevus counts above 200 were more common in carriers in 2 of 3 studies; one study found the opposite.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 2.55 (95% CI 1.90–3.43); 2026 meta-analysis of 11 case-control studies: 2.1% of 8,606 patients against 0.8% of 17,953 controls. E318K was found in up to 2.6% of patients with multiple primary melanomas against 1.0% of those with one melanoma; single-study ORs up to 4.45. Nevus counts above 200 were more common in carriers in 2 of 3 studies; one study found the opposite.'
          }
        ],
        sources: [ 'mitfMonti' ]
      },
      {
        title: 'Renal cell carcinoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 7.64 (95% CI 3.15–18.59) in the original 2011 study, patients without variants in known kidney cancer genes. Not replicated: no significant association in 576 cases and 2,114 controls, or in 14,847 cases and 1,700,168 controls.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 7.64 (95% CI 3.15–18.59) in the original 2011 study, patients without variants in known kidney cancer genes. Not replicated: no significant association in 576 cases and 2,114 controls, or in 14,847 cases and 1,700,168 controls.'
          }
        ],
        sources: [ 'mitfMonti' ]
      },
      {
        title: 'Pheochromocytoma and paraganglioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 3.19 (95% CI 1.34–7.59): 7 of 555 patients (1.3%) against 0.5% of 2,348 controls; one French study (2016).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 3.19 (95% CI 1.34–7.59): 7 of 555 patients (1.3%) against 0.5% of 2,348 controls; one French study (2016).'
          }
        ],
        sources: [ 'mitfMonti' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Teach skin protection here; refer to dermatology for baseline examination.',
      summary: 'No kidney or adrenal screening on this result alone.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'These risks apply to E318K only.',
          actions: [
            [ 'p.Glu318Lys (E318K)', 'Follow this plan.', [ 'mitfMonti' ] ],
            [
              'Truncating or other loss-of-function MITF variant',
              'Suggests Waardenburg syndrome type 2 (congenital hearing loss, pigment changes), not melanoma risk. Confirm the condition with the laboratory, arrange audiology if not done, and do not apply the melanoma plan.',
              [ 'mitfClingen', 'mitfMonti' ]
            ]
          ]
        },
        {
          title: 'Teach protection and self-examination',
          decision: 'Repeat at routine visits.',
          actions: [
            [
              'At diagnosis',
              'Teach monthly full-body skin self-examination and prompt reporting of new or changing lesions.',
              [ 'mitfLeachman' ]
            ],
            [ 'Every visit', 'Advise photoprotection; avoid sunburn and tanning beds.', [ 'mitfLeachman' ] ]
          ]
        },
        {
          title: 'Refer to dermatology',
          decision: 'No E318K-specific interval; the dermatologist sets 3–12 months by melanoma history, nevus count, and family history.',
          actions: [
            [ 'At diagnosis', 'Baseline total body skin examination.', [ 'mitfLeachman' ] ],
            [
              'Many or atypical nevi, or prior melanoma',
              'Examinations every 3–6 months with total body photography or digital dermoscopy; after melanoma, follow the melanoma treatment guideline.',
              [ 'mitfLeachman', 'mitfMonti' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms, test family',
          decision: 'Renal and adrenal associations are unconfirmed.',
          actions: [
            [ 'No symptoms', 'No routine kidney imaging or catecholamine testing for E318K.', [ 'mitfMonti' ] ],
            [
              'Hematuria, flank mass, or renal finding on imaging',
              'Evaluate promptly as for any patient.',
              [ 'mitfMonti' ]
            ],
            [
              'Paroxysmal headache, sweating, palpitations, or resistant hypertension',
              'Test for pheochromocytoma as for any patient.',
              [ 'mitfMonti' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance of inheriting E318K. A relative’s plan follows their own skin phenotype and family history.',
              [ 'mitfLeachman', 'mitfMonti' ]
            ],
            [
              'Carrier children',
              'Sun protection and skin self-checks from early childhood; a professional skin examination from around puberty.',
              [ 'mitfLeachman' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Teach skin protection here; refer to dermatology for baseline examination.',
      summary: 'No kidney or adrenal screening on this result alone.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'These risks apply to E318K only.',
          actions: [
            [ 'p.Glu318Lys (E318K)', 'Follow this plan.', [ 'mitfMonti' ] ],
            [
              'Truncating or other loss-of-function MITF variant',
              'Suggests Waardenburg syndrome type 2 (congenital hearing loss, pigment changes), not melanoma risk. Confirm the condition with the laboratory, arrange audiology if not done, and do not apply the melanoma plan.',
              [ 'mitfClingen', 'mitfMonti' ]
            ]
          ]
        },
        {
          title: 'Teach protection and self-examination',
          decision: 'Repeat at routine visits.',
          actions: [
            [
              'At diagnosis',
              'Teach monthly full-body skin self-examination and prompt reporting of new or changing lesions.',
              [ 'mitfLeachman' ]
            ],
            [ 'Every visit', 'Advise photoprotection; avoid sunburn and tanning beds.', [ 'mitfLeachman' ] ]
          ]
        },
        {
          title: 'Refer to dermatology',
          decision: 'No E318K-specific interval; the dermatologist sets 3–12 months by melanoma history, nevus count, and family history.',
          actions: [
            [ 'At diagnosis', 'Baseline total body skin examination.', [ 'mitfLeachman' ] ],
            [
              'Many or atypical nevi, or prior melanoma',
              'Examinations every 3–6 months with total body photography or digital dermoscopy; after melanoma, follow the melanoma treatment guideline.',
              [ 'mitfLeachman', 'mitfMonti' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms, test family',
          decision: 'Renal and adrenal associations are unconfirmed.',
          actions: [
            [ 'No symptoms', 'No routine kidney imaging or catecholamine testing for E318K.', [ 'mitfMonti' ] ],
            [
              'Hematuria, flank mass, or renal finding on imaging',
              'Evaluate promptly as for any patient.',
              [ 'mitfMonti' ]
            ],
            [
              'Paroxysmal headache, sweating, palpitations, or resistant hypertension',
              'Test for pheochromocytoma as for any patient.',
              [ 'mitfMonti' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance of inheriting E318K. A relative’s plan follows their own skin phenotype and family history.',
              [ 'mitfLeachman', 'mitfMonti' ]
            ],
            [
              'Carrier children',
              'Sun protection and skin self-checks from early childhood; a professional skin examination from around puberty.',
              [ 'mitfLeachman' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'After a melanoma, coordinate follow-up with dermatology or oncology.',
  details: [
    {
      title: 'Severity',
      text: 'E318K is a moderate-penetrance allele. Its signal is strongest in people with multiple primary melanomas and high nevus counts; no consistent association with age at onset or pigmentation.',
      sources: [ 'mitfMonti' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen has curated MITF only for Waardenburg syndrome type 2 (Definitive, 2017). The melanoma association rests on replicated case-control studies without ClinGen curation.',
      sources: [ 'mitfClingen', 'mitfMonti' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No management is established for two E318K copies; refer to cancer genetics. Biallelic loss-of-function variants cause COMMAD (coloboma, osteopetrosis, microphthalmia, macrocephaly, albinism, deafness), a severe congenital syndrome reported in very few infants. This plan applies to neither.',
    sources: [ 'mitfCommad', 'mitfMonti' ]
  },
  notes: [
    'No guideline sets E318K surveillance. Skin recommendations follow the hereditary melanoma management review of Leachman et al. (2017), which applies to MITF carriers; NCCN Cutaneous Melanoma was not accessed. The risk figures come from the 2026 systematic review by Monti et al.; the primary Nature 2011 studies were read only through that review.',
    'Figures are odds ratios, not lifetime or remaining risk. Family history of melanoma, nevus count, skin type, and sun exposure change individual risk more than this allele alone. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'mitfLeachman', 'mitfMonti' ],
  sources: {
    mitfMonti: {
      title: 'A systematic review of cancer risks associated with MITF variants',
      label: 'Monti et al. · Fam Cancer 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13589756/',
      type: 'Systematic review and meta-analysis',
      note: 'Full text read. E318K melanoma OR 2.55 (1.90–3.43) across 11 case-control studies; renal OR 7.64 (3.15–18.59) in one study, not replicated; pheochromocytoma and paraganglioma OR 3.19 (1.34–7.59), not replicated; no other MITF variant with significant cancer risk.'
    },
    mitfLeachman: {
      title: 'Identification, genetic testing, and management of hereditary melanoma',
      label: 'Leachman et al. · Cancer Metastasis Rev 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5385190/',
      type: 'Expert review',
      note: 'Full text read through Europe PMC. For MITF and other melanoma-gene carriers: photoprotection, monthly self-examination, professional skin examination every 3–12 months, 3–6 months with many atypical nevi.'
    },
    mitfClingen: {
      title: 'MITF and Waardenburg syndrome type 2: gene-disease validity',
      label: 'ClinGen · MITF validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_bc5d40d2-44b5-49b6-97a9-7bdfc39bee49-2017-11-21T170000.000Z',
      type: 'Gene-disease validity · 2017',
      note: 'Definitive, autosomal dominant, Hearing Loss Gene Curation Expert Panel; the only MITF curation in the October 2026 download.'
    },
    mitfCommad: {
      title: 'Two truncating MITF variants expand the phenotypic spectrum of COMMAD syndrome',
      label: 'Pampanos et al. · Clin Genet 2026',
      url: 'https://doi.org/10.1111/cge.70260',
      type: 'Case report',
      note: 'Abstract read. Biallelic loss-of-function MITF variants and a severe neonatal multisystem phenotype; MITF variants also cause Waardenburg syndrome type 2 and Tietz syndrome.'
    }
  }
};
