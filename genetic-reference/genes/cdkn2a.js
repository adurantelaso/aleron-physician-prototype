
export default {
  symbol: 'CDKN2A',
  meta: {
    full: 'cyclin dependent kinase inhibitor 2A',
    sub: 'Melanoma-pancreatic cancer syndrome',
    tags: 'FAMMM familial atypical multiple mole melanoma pancreatic cancer p16 p14ARF p16-Leiden astrocytoma glioma nevi skin dermatology smoking'
  },
  genotype: 'Heterozygous',
  summary: 'High risk of cutaneous melanoma, often multiple and early, and substantial pancreatic cancer risk. Smoking raises pancreatic risk and adds mouth, throat, and lung cancers.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'melanoma',
        name: 'Cutaneous melanoma',
        women: { risk: '28%', odds: 'Not established' },
        men: { risk: '28%', odds: 'Not established' }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: '58% (95% CI 8–86%)', odds: '12.33' },
        men: { risk: '58% (95% CI 8–86%)', odds: '12.33' }
      },
      {
        id: 'oral-pharynx',
        name: 'Lip, mouth, and pharynx cancer',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      },
      {
        id: 'respiratory',
        name: 'Lung and other respiratory cancer',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      },
      {
        id: 'neural',
        name: 'Nervous system tumors (astrocytoma, nerve sheath tumors)',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'All rows pool both sexes. Melanoma: population-based estimate; family-based estimates are higher. Pancreatic 58%: relatives of 9 carriers found among 1,537 unselected pancreatic cancer patients, a very wide interval; risk by age 70 and 75 years is under Evidence. ORs compare odds with a reference group and are not lifetime probabilities. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Sexes pooled; no significant difference by sex. Carriers from multiple-melanoma families and high-UV regions have higher melanoma penetrance; pancreatic risk varies by family and variant.'
    ],
    sections: [
      {
        title: 'Cutaneous melanoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Population-based: 14% by age 50 years (95% CI 8–22%), 24% by age 70 years (95% CI 15–34%), 28% by age 80 years (95% CI 18–40%). Multiple-case families (80 families): 30% by age 50 years (95% CI 12–62%), 67% by age 80 years (95% CI 31–96%); 58% Europe, 76% United States, 91% Australia; 45–92% across family studies (ClinGen summary). Median age at diagnosis 33–45 years. p16-Leiden carriers under pancreatic surveillance: relative risk 41.3 (95% CI 22.9–74.6), a relative risk, not an OR. No melanoma OR found in the sources reviewed.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Population-based: 14% by age 50 years (95% CI 8–22%), 24% by age 70 years (95% CI 15–34%), 28% by age 80 years (95% CI 18–40%). Multiple-case families (80 families): 30% by age 50 years (95% CI 12–62%), 67% by age 80 years (95% CI 31–96%); 58% Europe, 76% United States, 91% Australia; 45–92% across family studies (ClinGen summary). Median age at diagnosis 33–45 years. p16-Leiden carriers under pancreatic surveillance: relative risk 41.3 (95% CI 22.9–74.6), a relative risk, not an OR. No melanoma OR found in the sources reviewed.'
          }
        ],
        sources: [ 'cdkn2aBegg', 'cdkn2aBishop', 'cdkn2aActionability', 'cdkn2aPotjer' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 12.33 (95% CI 5.43–25.61; 3,030 patients against reference exomes; 0.3% carried CDKN2A). 20.7% by age 70 years in 347 Dutch carriers under MRI surveillance; median age at diagnosis 60.4 years. 17% by age 75 years in p16-Leiden families. 58% by age 80 years (95% CI 8–86%) in relatives of 9 carriers among 1,537 unselected pancreatic cancer patients; higher in smokers. Relative risk 80.8 (95% CI 44.7–146) in 150 prospectively followed p16-Leiden carriers; ClinGen summary of family studies: relative risk 13–22, up to 47 (relative risks, not ORs). Risk clusters in some families and differs by variant.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 12.33 (95% CI 5.43–25.61; 3,030 patients against reference exomes; 0.3% carried CDKN2A). 20.7% by age 70 years in 347 Dutch carriers under MRI surveillance; median age at diagnosis 60.4 years. 17% by age 75 years in p16-Leiden families. 58% by age 80 years (95% CI 8–86%) in relatives of 9 carriers among 1,537 unselected pancreatic cancer patients; higher in smokers. Relative risk 80.8 (95% CI 44.7–146) in 150 prospectively followed p16-Leiden carriers; ClinGen summary of family studies: relative risk 13–22, up to 47 (relative risks, not ORs). Risk clusters in some families and differs by variant.'
          }
        ],
        sources: [
          'cdkn2aHu',
          'cdkn2aKlatte',
          'cdkn2aVasen',
          'cdkn2aMcwilliams',
          'cdkn2aPotjer',
          'cdkn2aActionability',
          'cdkn2aGenomel'
        ]
      },
      {
        title: 'Lip, mouth, and pharynx cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Relative risk 18.8 (95% CI 6.05–58.2; not an OR) in 150 p16-Leiden carriers, concentrated in current smokers. One founder variant.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Relative risk 18.8 (95% CI 6.05–58.2; not an OR) in 150 p16-Leiden carriers, concentrated in current smokers. One founder variant.'
          }
        ],
        sources: [ 'cdkn2aPotjer' ]
      },
      {
        title: 'Lung and other respiratory cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Relative risk 4.56 (95% CI 1.71–12.1; not an OR), same cohort, concentrated in current smokers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Relative risk 4.56 (95% CI 1.71–12.1; not an OR), same cohort, concentrated in current smokers.'
          }
        ],
        sources: [ 'cdkn2aPotjer' ]
      },
      {
        title: 'Nervous system tumors',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Reported mainly with variants disrupting p14ARF. No association with p16 variants; marginal association with ARF variants (P = 0.05), unconfirmed. No risk estimate.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Reported mainly with variants disrupting p14ARF. No association with p16 variants; marginal association with ARF variants (P = 0.05), unconfirmed. No risk estimate.'
          }
        ],
        sources: [ 'cdkn2aGeneReviews', 'cdkn2aGenomel' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate skin care, smoking cessation, glucose here; refer dermatology and pancreatic surveillance.',
      summary: 'Pancreatic surveillance starts by age 40 years without a family history of pancreatic cancer.',
      steps: [
        {
          title: 'Start skin protection and self-examination',
          decision: 'A dermatologist owns the professional examinations.',
          actions: [
            [
              'At diagnosis',
              'Teach monthly full-body skin self-examination, with a partner checking back and scalp.',
              [ 'cdkn2aActionability', 'cdkn2aGeneReviews' ]
            ],
            [
              'Every visit',
              'Advise sun protection; avoid sunburn and tanning beds.',
              [ 'cdkn2aGeneReviews', 'cdkn2aActionability' ]
            ],
            [
              'Current smoker',
              'Treat tobacco use as a priority.',
              [ 'cdkn2aPotjer', 'cdkn2aActionability', 'cdkn2aGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for dermatology surveillance',
          decision: 'Confirm the first appointment and that results return.',
          actions: [
            [
              'At diagnosis',
              'Baseline total body skin examination, including scalp, mouth, genitals, and nails.',
              [ 'cdkn2aActionability' ]
            ],
            [
              'After baseline',
              'Every 6 months (GeneReviews); ClinGen allows annual once nevi are documented stable. Total body photography and dermoscopy.',
              [ 'cdkn2aGeneReviews', 'cdkn2aActionability' ]
            ],
            [ 'Pregnancy', 'Ask dermatology to examine more often.', [ 'cdkn2aActionability' ] ]
          ]
        },
        {
          title: 'Refer for pancreatic surveillance',
          decision: 'Every carrier qualifies; discuss benefits, limits, and false positives first.',
          actions: [
            [
              'Age 40 years, or 10 years before the youngest family pancreatic cancer, if earlier',
              'Refer to a multidisciplinary high-risk pancreatic program for annual MRI with MRCP and/or endoscopic ultrasound, possibly alternating yearly.',
              [ 'cdkn2aCaps', 'cdkn2aNccnForce', 'pancreaticAga', 'pancreaticAsge', 'cdkn2aGeneReviews' ]
            ],
            [
              'Under surveillance',
              'Fasting glucose and/or HbA1c at baseline and routinely. No stop age.',
              [ 'cdkn2aCaps', 'cdkn2aActionability' ]
            ],
            [
              'New-onset diabetes',
              'Tell the pancreatic program; it warrants evaluation or a shorter interval.',
              [ 'pancreaticAga' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers; test family',
          decision: 'Depends on variant, family history, or symptoms.',
          actions: [
            [
              'p14ARF variant with nervous system tumors in the family',
              'Refer to cancer genetics to consider brain and full-body MRI.',
              [ 'cdkn2aGeneReviews' ]
            ],
            [ 'Neurologic symptoms', 'Evaluate promptly.', [ 'cdkn2aGeneReviews', 'cdkn2aGenomel' ] ],
            [ 'Current or former smoker', 'Standard lung cancer screening eligibility.', [ 'cdkn2aPotjer' ] ],
            [
              'Cancer genetics',
              'Confirm the variant and test first-degree relatives; each child has a 50% chance of inheriting it. Relatives of unknown status get skin examinations at routine visits; carrier children start dermatology skin examinations by age 10 years.',
              [ 'cdkn2aGeneReviews', 'cdkn2aActionability' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate skin care, smoking cessation, glucose here; refer dermatology and pancreatic surveillance.',
      summary: 'Pancreatic surveillance starts by age 40 years without a family history of pancreatic cancer.',
      steps: [
        {
          title: 'Start skin protection and self-examination',
          decision: 'A dermatologist owns the professional examinations.',
          actions: [
            [
              'At diagnosis',
              'Teach monthly full-body skin self-examination, with a partner checking back and scalp.',
              [ 'cdkn2aActionability', 'cdkn2aGeneReviews' ]
            ],
            [
              'Every visit',
              'Advise sun protection; avoid sunburn and tanning beds.',
              [ 'cdkn2aGeneReviews', 'cdkn2aActionability' ]
            ],
            [
              'Current smoker',
              'Treat tobacco use as a priority.',
              [ 'cdkn2aPotjer', 'cdkn2aActionability', 'cdkn2aGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for dermatology surveillance',
          decision: 'Confirm the first appointment and that results return.',
          actions: [
            [
              'At diagnosis',
              'Baseline total body skin examination, including scalp, mouth, genitals, and nails.',
              [ 'cdkn2aActionability' ]
            ],
            [
              'After baseline',
              'Every 6 months (GeneReviews); ClinGen allows annual once nevi are documented stable. Total body photography and dermoscopy.',
              [ 'cdkn2aGeneReviews', 'cdkn2aActionability' ]
            ]
          ]
        },
        {
          title: 'Refer for pancreatic surveillance',
          decision: 'Every carrier qualifies; discuss benefits, limits, and false positives first.',
          actions: [
            [
              'Age 40 years, or 10 years before the youngest family pancreatic cancer, if earlier',
              'Refer to a multidisciplinary high-risk pancreatic program for annual MRI with MRCP and/or endoscopic ultrasound, possibly alternating yearly.',
              [ 'cdkn2aCaps', 'cdkn2aNccnForce', 'pancreaticAga', 'pancreaticAsge', 'cdkn2aGeneReviews' ]
            ],
            [
              'Under surveillance',
              'Fasting glucose and/or HbA1c at baseline and routinely. No stop age.',
              [ 'cdkn2aCaps', 'cdkn2aActionability' ]
            ],
            [
              'New-onset diabetes',
              'Tell the pancreatic program; it warrants evaluation or a shorter interval.',
              [ 'pancreaticAga' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers; test family',
          decision: 'Depends on variant, family history, or symptoms.',
          actions: [
            [
              'p14ARF variant with nervous system tumors in the family',
              'Refer to cancer genetics to consider brain and full-body MRI.',
              [ 'cdkn2aGeneReviews' ]
            ],
            [ 'Neurologic symptoms', 'Evaluate promptly.', [ 'cdkn2aGeneReviews', 'cdkn2aGenomel' ] ],
            [ 'Current or former smoker', 'Standard lung cancer screening eligibility.', [ 'cdkn2aPotjer' ] ],
            [
              'Cancer genetics',
              'Confirm the variant and test first-degree relatives; each child has a 50% chance of inheriting it. Relatives of unknown status get skin examinations at routine visits; carrier children start dermatology skin examinations by age 10 years.',
              [ 'cdkn2aGeneReviews', 'cdkn2aActionability' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Lip, mouth, pharynx, and lung cancers have no CDKN2A-specific screening; smoking cessation is the intervention.',
    sources: [ 'cdkn2aPotjer', 'cdkn2aActionability' ]
  },
  otherGuidance: null,
  closingNote: 'After melanoma or pancreatic cancer, coordinate follow-up with the treating dermatology or oncology team.',
  details: [
    {
      title: 'Severity',
      text: 'Melanomas often appear in the 30s and 40s, and multiple primaries are common. Pancreatic cancer is diagnosed earlier than in the general population. In the Dutch surveillance cohort, 83% of detected cancers were resectable; 5-year survival after resection 44.1% (95% CI 27.2–71.3%).',
      sources: [ 'cdkn2aActionability', 'cdkn2aKlatte' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive (2019). Lip, mouth, pharynx, and lung associations come from one Dutch founder-variant cohort.',
      sources: [ 'cdkn2aClingen', 'cdkn2aPotjer', 'cdkn2aGenomel' ]
    },
    {
      title: 'Phenotype',
      text: 'Some carriers have many nevi, often more than 50, and atypical nevi; a normal skin examination does not exclude the syndrome.',
      sources: [ 'cdkn2aGeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No separate management pathway is described in the sources reviewed. Refer to cancer genetics for an individual plan.',
    sources: [ 'cdkn2aGeneReviews', 'cdkn2aClingen' ]
  },
  notes: [
    'Pancreatic surveillance follows CAPS 2020, the AGA 2020 practice update, and NCCN as summarized by FORCE (NCCN version 1.2027 cited there; the primary NCCN document was not accessed). All start at age 40 years for CDKN2A without requiring a pancreatic family history. ASGE 2022 also starts at age 40 years but names familial atypical multiple mole melanoma syndrome rather than CDKN2A. CAPS full text was behind a bot check; its CDKN2A recommendations were taken from ClinGen AC086 and a secondary summary.',
    'GeneReviews CDKN2A Cancer Predisposition (2025) was read as the Europe PMC abstract because NCBI Bookshelf showed a bot check. Skin surveillance intervals come from that abstract and ClinGen AC086 (version 2.0.0, literature search June 2022); they differ slightly on whether exams can move to annual once nevi are stable.',
    'Figures are cumulative risk estimates, not remaining risk at the patient’s current age. Population-based and family-based melanoma estimates differ several-fold; family history and local sun exposure matter. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'cdkn2aCaps',
    'pancreaticAga',
    'pancreaticAsge',
    'cdkn2aNccnForce',
    'cdkn2aGeneReviews',
    'cdkn2aActionability'
  ],
  sources: {
    cdkn2aGeneReviews: {
      title: 'CDKN2A cancer predisposition',
      label: 'GeneReviews · CDKN2A',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK616232/',
      type: 'Clinical reference · 2025',
      note: 'Jacobs, Murad, Cho, Cha, Stoffel, Else. Read as the Europe PMC abstract. Dermatology every 6 months, monthly self-examination, annual alternating MRCP and EUS from age 40 years, brain and full-body MRI for p14ARF variants with nervous system tumors in the family, avoid UV and tobacco, cascade testing.'
    },
    cdkn2aActionability: {
      title: 'Melanoma-pancreatic cancer syndrome: adult actionability summary (AC086)',
      label: 'ClinGen · CDKN2A actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC086',
      type: 'Evidence summary · v2.0.0',
      note: 'Melanoma 28% by age 80 years in population registries, 45–92% in families; pancreatic up to 17% by age 75 years; skin examination intervals; pancreatic imaging from age 40–50 years, glucose or HbA1c, smoking counseling.'
    },
    cdkn2aClingen: {
      title: 'CDKN2A and melanoma-pancreatic cancer syndrome: gene-disease validity',
      label: 'ClinGen · CDKN2A validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_0c0d2fc0-12b2-4855-b537-60394d0987dd-2019-08-14T194547.089Z',
      type: 'Gene-disease validity · 2019',
      note: 'Definitive, autosomal dominant, Hereditary Cancer Gene Curation Expert Panel; confirmed in the October 2026 download.'
    },
    cdkn2aBegg: {
      title: 'Lifetime risk of melanoma in CDKN2A mutation carriers in a population-based sample',
      label: 'Begg et al. · JNCI 2005',
      url: 'https://doi.org/10.1093/jnci/dji312',
      type: 'Population-based kin-cohort study',
      note: 'Abstract read. 65 carriers among 3,550 incident melanoma cases; melanoma 28% (95% CI 18–40%) by age 80 years.'
    },
    cdkn2aBishop: {
      title: 'Geographical variation in the penetrance of CDKN2A mutations for melanoma',
      label: 'Bishop et al. · JNCI 2002',
      url: 'https://doi.org/10.1093/jnci/94.12.894',
      type: 'Family-based penetrance study (GenoMEL)',
      note: 'Abstract read. 80 multiple-case families; 67% (95% CI 31–96%) by age 80 years; 58% Europe, 76% United States, 91% Australia; no significant sex effect.'
    },
    cdkn2aGenomel: {
      title: 'High-risk melanoma susceptibility genes and pancreatic cancer, neural system tumors, and uveal melanoma across GenoMEL',
      label: 'Goldstein et al. · Cancer Res 2006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17047042/',
      type: 'Consortium family study',
      note: 'Abstract read. 466 melanoma families; strong pancreatic association differing by variant; marginal ARF association with nervous system tumors (P = 0.05).'
    },
    cdkn2aHu: {
      title: 'Association between inherited germline mutations in cancer predisposition genes and risk of pancreatic cancer',
      label: 'Hu et al. · JAMA 2018',
      url: 'https://doi.org/10.1001/jama.2018.6228',
      type: 'Case-control study',
      note: 'Abstract read. CDKN2A OR 12.33 (95% CI 5.43–25.61) for pancreatic cancer against public reference controls.'
    },
    cdkn2aKlatte: {
      title: 'Pancreatic cancer surveillance in carriers of a germline CDKN2A pathogenic variant: yield and outcomes of a 20-year prospective follow-up',
      label: 'Klatte et al. · JCO 2022',
      url: 'https://doi.org/10.1200/JCO.22.00194',
      type: 'Prospective surveillance cohort',
      note: 'Abstract read. 347 carriers; cumulative PDAC incidence 20.7% by age 70 years; 83% resectable; 5-year survival 44.1% after resection.'
    },
    cdkn2aVasen: {
      title: 'Risk of developing pancreatic cancer in families with familial atypical multiple mole melanoma associated with a specific 19 deletion of p16 (p16-Leiden)',
      label: 'Vasen et al. · Int J Cancer 2000',
      url: 'https://pubmed.ncbi.nlm.nih.gov/10956390/',
      type: 'Family study',
      note: 'Abstract read. 19 p16-Leiden families; pancreatic cancer cumulative risk 17% by age 75 years; mean age at diagnosis 58 years.'
    },
    cdkn2aPotjer: {
      title: 'Prospective risk of cancer and the influence of tobacco use in carriers of the p16-Leiden germline variant',
      label: 'Potjer et al. · EJHG 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4402641/',
      type: 'Prospective cohort',
      note: 'Abstract read. 150 carriers; relative risks: melanoma 41.3, pancreatic 80.8, lip, mouth, and pharynx 18.8, respiratory 4.56; excess concentrated in current smokers.'
    },
    cdkn2aMcwilliams: {
      title: 'Prevalence of CDKN2A mutations in pancreatic cancer patients: implications for genetic counseling',
      label: 'McWilliams et al. · Eur J Hum Genet 2011',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3060321/',
      type: 'Unselected case series with kin-cohort penetrance',
      note: 'Abstract read through Europe PMC. 9 carriers (0.6%) among 1,537 unselected white non-Hispanic pancreatic adenocarcinoma patients; penetrance by age 80 years 58% for pancreatic cancer (95% CI 8–86%) and 39% for melanoma (95% CI 0–80%); carrier risk higher among smokers (HR 25.8).'
    },
    cdkn2aCaps: {
      title: 'Management of patients with increased risk for familial pancreatic cancer: updated recommendations from the International Cancer of the Pancreas Screening (CAPS) Consortium',
      label: 'Goggins et al. · CAPS · Gut 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7295005/',
      type: 'International consensus',
      note: 'Abstract read; full text behind a bot check. CDKN2A details taken from ClinGen AC086 and a secondary summary: all CDKN2A carriers eligible without family history, start at age 40 years, EUS and MRI/MRCP, baseline and routine fasting glucose and/or HbA1c, research setting with multidisciplinary teams.'
    },
    cdkn2aNccnForce: {
      title: 'Guidelines for pancreatic cancer screening',
      label: 'FORCE · NCCN pancreatic screening summary',
      url: 'https://www.facingourrisk.org/info/risk-management-and-treatment/screening-and-risk-reduction/by-cancer-type/pancreatic/guidelines',
      type: 'Secondary summary of NCCN',
      note: 'Summarizes NCCN Genetic/Familial High-Risk Assessment version 1.2027: CDKN2A, consider annual MRCP or EUS from age 40 years or 10 years before the earliest family case; no family history required.'
    }
  }
};
