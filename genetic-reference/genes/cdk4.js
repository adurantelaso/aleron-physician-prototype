
export default {
  symbol: 'CDK4',
  meta: {
    full: 'cyclin dependent kinase 4',
    sub: 'Familial melanoma',
    tags: 'familial melanoma CDK4 R24C R24H codon 24 atypical nevi multiple primary melanoma skin dermatology GenoMEL'
  },
  genotype: 'Heterozygous activating variant',
  summary: 'Familial melanoma, from an activating variant almost always at codon 24 (p.Arg24Cys or p.Arg24His), clinically identical to CDKN2A melanoma: early onset, atypical nevi, multiple primaries. Only a few dozen families are known, so risk figures are imprecise.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'melanoma',
        name: 'Cutaneous melanoma',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'All rows pool both sexes. Melanoma penetrance is published only by age 50 years, from melanoma-prone families (Evidence). No case-control OR exists. † Preliminary.'
  },
  riskDetails: {
    notes: [
      '17 melanoma-prone families (11 p.Arg24His, 6 p.Arg24Cys); family ascertainment overstates risk for a panel-detected carrier without a melanoma family history. All rows pool both sexes; no case-control OR exists.'
    ],
    sections: [
      {
        title: 'Cutaneous melanoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 74.2% by age 50 years among family members with clinical information at that age (crude proportion, no confidence interval reported); screening and removal of dysplastic lesions in younger carriers may distort it. Median age at first melanoma 39 years; 41.7% of affected members had multiple primaries. Carriers had more clinically atypical nevi than noncarrier relatives.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 74.2% by age 50 years among family members with clinical information at that age (crude proportion, no confidence interval reported); screening and removal of dysplastic lesions in younger carriers may distort it. Median age at first melanoma 39 years; 41.7% of affected members had multiple primaries. Carriers had more clinically atypical nevi than noncarrier relatives.'
          }
        ],
        sources: [ 'cdk4Puntervoll' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Two pancreatic cancers across the 17 families; other non-melanoma cancers at population-expected ages. Preliminary evidence.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Two pancreatic cancers across the 17 families; other non-melanoma cancers at population-expected ages. Preliminary evidence.'
          }
        ],
        sources: [ 'cdk4Puntervoll', 'cdk4Leachman' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Skin self-care and sun protection here; dermatology performs skin examinations.',
      summary: 'Same skin surveillance as CDKN2A; no pancreatic imaging on the CDK4 result alone.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Melanoma risk is established for activating codon 24 variants.',
          actions: [
            [
              'p.Arg24Cys, p.Arg24His, or another codon 24 change',
              'Apply this plan.',
              [ 'cdk4Puntervoll', 'cdk4Leachman' ]
            ],
            [
              'Any other CDK4 variant, or loss of function',
              'Ask the laboratory or cancer genetics which condition it was classified for before melanoma surveillance.',
              [ 'cdk4Clingen', 'cdk4Leachman' ]
            ]
          ]
        },
        {
          title: 'Teach skin protection and self-examination',
          decision: 'Repeat at routine visits.',
          actions: [
            [
              'At diagnosis',
              'Monthly full-body skin self-examination; report a new or changing lesion promptly.',
              [ 'cdk4Leachman' ]
            ],
            [
              'At diagnosis and every visit',
              'Photoprotection; avoid sunburn and indoor tanning.',
              [ 'cdk4Leachman', 'cdk4Uspstf' ]
            ]
          ]
        },
        {
          title: 'Refer for dermatology surveillance',
          decision: 'Every 3–12 months by melanoma history and nevus burden.',
          actions: [
            [ 'At diagnosis', 'Baseline total body skin examination.', [ 'cdk4Leachman' ] ],
            [
              'Many atypical nevi',
              'Every 3–6 months with total body photography and digital dermoscopy; low threshold for biopsy.',
              [ 'cdk4Leachman' ]
            ],
            [
              'Prior melanoma',
              'Follow the melanoma treatment guideline under dermatology or oncology.',
              [ 'cdk4Leachman' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers, test family',
          decision: 'Pancreatic referral needs a family-history trigger.',
          actions: [
            [
              'Pancreatic cancer in the family',
              'Refer to a high-risk pancreatic program for eligibility; CAPS starts familial surveillance no earlier than 50 years or 10 years before the youngest affected relative. Do not image the pancreas on a CDK4 result alone.',
              [ 'cdk4Caps', 'cdk4Leachman' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives (50% transmission). Carrier children start self-examination early and professional skin examinations around puberty.',
              [ 'cdk4Leachman', 'cdk4Puntervoll' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Skin self-care and sun protection here; dermatology performs skin examinations.',
      summary: 'Same skin surveillance as CDKN2A; no pancreatic imaging on the CDK4 result alone.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Melanoma risk is established for activating codon 24 variants.',
          actions: [
            [
              'p.Arg24Cys, p.Arg24His, or another codon 24 change',
              'Apply this plan.',
              [ 'cdk4Puntervoll', 'cdk4Leachman' ]
            ],
            [
              'Any other CDK4 variant, or loss of function',
              'Ask the laboratory or cancer genetics which condition it was classified for before melanoma surveillance.',
              [ 'cdk4Clingen', 'cdk4Leachman' ]
            ]
          ]
        },
        {
          title: 'Teach skin protection and self-examination',
          decision: 'Repeat at routine visits.',
          actions: [
            [
              'At diagnosis',
              'Monthly full-body skin self-examination; report a new or changing lesion promptly.',
              [ 'cdk4Leachman' ]
            ],
            [
              'At diagnosis and every visit',
              'Photoprotection; avoid sunburn and indoor tanning.',
              [ 'cdk4Leachman', 'cdk4Uspstf' ]
            ]
          ]
        },
        {
          title: 'Refer for dermatology surveillance',
          decision: 'Every 3–12 months by melanoma history and nevus burden.',
          actions: [
            [ 'At diagnosis', 'Baseline total body skin examination.', [ 'cdk4Leachman' ] ],
            [
              'Many atypical nevi',
              'Every 3–6 months with total body photography and digital dermoscopy; low threshold for biopsy.',
              [ 'cdk4Leachman' ]
            ],
            [
              'Prior melanoma',
              'Follow the melanoma treatment guideline under dermatology or oncology.',
              [ 'cdk4Leachman' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers, test family',
          decision: 'Pancreatic referral needs a family-history trigger.',
          actions: [
            [
              'Pancreatic cancer in the family',
              'Refer to a high-risk pancreatic program for eligibility; CAPS starts familial surveillance no earlier than 50 years or 10 years before the youngest affected relative. Do not image the pancreas on a CDK4 result alone.',
              [ 'cdk4Caps', 'cdk4Leachman' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives (50% transmission). Carrier children start self-examination early and professional skin examinations around puberty.',
              [ 'cdk4Leachman', 'cdk4Puntervoll' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No CDK4-specific screening for pancreatic or other non-melanoma cancers; use population screening and refer on family history.',
    sources: [ 'cdk4Puntervoll', 'cdk4Leachman' ]
  },
  otherGuidance: null,
  closingNote: 'After a melanoma, coordinate follow-up with the treating dermatology or oncology team.',
  details: [
    {
      title: 'Severity',
      text: 'Affected members with multiple primaries more often carried MC1R red-hair-color variants.',
      sources: [ 'cdk4Puntervoll' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive (2020). Codon 24 variants block p16 binding, making CDK4 constitutively active. No actionability report; surveillance is extrapolated from CDKN2A practice. NCCN names no CDK4 skin schedule; for CDKN2A it recommends dermatologist skin examination with total body photography and dermoscopy, interval not stated in a 2026 payer summary of NCCN.',
      sources: [ 'cdk4Clingen', 'cdk4Leachman', 'cdk4NccnPolicy' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic condition or pathway is described; this plan assumes one copy. Refer to cancer genetics.',
    sources: [ 'cdk4Clingen' ]
  },
  notes: [
    'No guideline sets CDK4-specific surveillance. Skin recommendations follow the hereditary melanoma management review of Leachman et al. (2017), which applies the same approach to CDK4, CDKN2A, BAP1, MITF, and POT1. NCCN Cutaneous Melanoma requires a login and was not read; NCCN Genetic/Familial High-Risk Assessment v2.2026, as summarized in a 2026 BCBS Mississippi policy, covers CDKN2A skin surveillance (dermatologist examination with total body photography and dermoscopy) and does not name CDK4. Indoor tanning advice rests on USPSTF 2018 skin cancer counseling.',
    'Risk figures come from 17 families. They are imprecise, family-ascertained, and given only to age 50 years. Figures are cumulative, not remaining risk at the patient’s current age; an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'cdk4Leachman', 'cdk4Puntervoll' ],
  sources: {
    cdk4Puntervoll: {
      title: 'Melanoma prone families with CDK4 germline mutation: phenotypic profile and associations with MC1R variants',
      label: 'Puntervoll et al. · J Med Genet 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3607098/',
      type: 'GenoMEL family study',
      note: 'Full text read through Europe PMC. All 17 known CDK4 families; penetrance 74.2% by age 50 years; median first melanoma at 39 years; 41.7% multiple primaries; 2 pancreatic cancers.'
    },
    cdk4Leachman: {
      title: 'Identification, genetic testing, and management of hereditary melanoma',
      label: 'Leachman et al. · Cancer Metastasis Rev 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5385190/',
      type: 'Expert review',
      note: 'Full text read through Europe PMC. For BAP1, CDK4, CDKN2A, MITF, and POT1 carriers: photoprotection, monthly self-examination, professional skin examination every 3–12 months, 3–6 months with many atypical nevi; CDK4 a preliminary-evidence pancreatic gene.'
    },
    cdk4Clingen: {
      title: 'CDK4 and cutaneous malignant melanoma susceptibility 3: gene-disease validity',
      label: 'ClinGen · CDK4 validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_ca76579b-1432-4edc-84e8-b3332dce4ede-2020-01-13T194434.667Z',
      type: 'Gene-disease validity · 2020',
      note: 'Definitive, autosomal dominant, Hereditary Cancer Gene Curation Expert Panel; confirmed in the October 2026 download.'
    },
    cdk4Uspstf: {
      title: 'Skin cancer prevention: behavioral counseling',
      label: 'USPSTF · Skin cancer counseling 2018',
      url: 'https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/skin-cancer-counseling',
      type: 'US preventive guideline',
      note: 'March 20, 2018. Grade B counseling on minimizing UV exposure for fair-skinned people aged 6 months to 24 years; grade C selective counseling over 24 years. Indoor tanning and sunburn history associated with greater skin cancer risk; counseling includes avoiding indoor tanning.'
    },
    cdk4NccnPolicy: {
      title: 'Germline genetic testing for familial cutaneous malignant melanoma (CDKN2A, CDK4)',
      label: 'BCBS Mississippi medical policy · NCCN summary 2026',
      url: 'https://www.bcbsms.com/policy-search/medical/policy-detail/germline-genetic-testing-for-familial-cutaneous-malignant-melanoma-cdkn2a-cdk4',
      type: 'Payer policy summarizing NCCN',
      note: 'Reviewed August 18, 2026. Cites NCCN Genetic/Familial High-Risk Assessment v2.2026: comprehensive dermatologist skin examination supplemented with total body photography and dermoscopy for CDKN2A carriers; no NCCN surveillance statement for CDK4.'
    },
    cdk4Caps: {
      title: 'Management of patients with increased risk for familial pancreatic cancer: updated recommendations from the International Cancer of the Pancreas Screening (CAPS) Consortium',
      label: 'Goggins et al. · CAPS · Gut 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7295005/',
      type: 'International consensus',
      note: 'Abstract read; full text behind a bot check. Familial-risk surveillance starts no earlier than age 50 years or 10 years before the youngest affected relative. A secondary summary of its gene list does not include CDK4.'
    }
  }
};
