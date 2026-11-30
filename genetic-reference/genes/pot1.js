
export default {
  symbol: 'POT1',
  meta: {
    full: 'protection of telomeres 1',
    sub: 'POT1 tumor predisposition',
    tags: 'POT1-TPD tumor predisposition syndrome 3 telomere melanoma spitzoid cardiac angiosarcoma sarcoma chronic lymphocytic leukemia CLL glioma thyroid Coats plus'
  },
  genotype: 'Heterozygous',
  summary: 'A POT1 variant raises the risk of melanoma, often multiple, and of rarer cancers: cardiac angiosarcoma, chronic lymphocytic leukemia, and glioma. Risks are modest and probably inflated by ascertainment, and US and UK guidance disagree sharply on surveillance.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Lifetime risk (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'melanoma',
        name: 'Cutaneous melanoma',
        women: { risk: '3.3–5%', odds: '7.03' },
        men: { risk: '3.3–5%', odds: '7.03' }
      },
      {
        id: 'angiosarcoma',
        name: 'Angiosarcoma, mainly cardiac',
        women: { risk: '1–2%', odds: 'Not established', preliminary: true },
        men: { risk: '1–2%', odds: 'Not established', preliminary: true }
      },
      {
        id: 'sarcoma',
        name: 'Sarcoma, any type',
        women: { risk: 'Not established', odds: '6.6', preliminary: true },
        men: { risk: 'Not established', odds: '6.6', preliminary: true }
      },
      {
        id: 'cll',
        name: 'Chronic lymphocytic leukemia',
        women: { risk: '1–2%', odds: 'Not established', preliminary: true },
        men: { risk: '1–2%', odds: 'Not established', preliminary: true }
      },
      {
        id: 'glioma',
        name: 'Glioma',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'thyroid',
        name: 'Papillary thyroid cancer',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'Lifetime risks: UK 2025 estimates for white Europeans, no age horizon. Angiosarcoma and CLL figures are back-calculated UK estimates with inconsistent or withdrawn inputs. ORs: clinical testing cohort. All rows pool both sexes; Evidence compares melanoma risk with each sex’s general-population risk. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Overall lifetime cancer risk is near 60%, against about 50% in the UK population.',
      'ORs compare 227 panel-tested carriers with 13,315 panel-negative patients, not population controls; sexes pooled.'
    ],
    sections: [
      {
        title: 'Cutaneous melanoma',
        rows: [
          {
            label: 'Women',
            text: 'Lifetime 3.3–5% (about 1 in 20 to 1 in 30; sexes pooled), against about 1 in 47 for UK women. OR 7.03 (95% CI 4.7–10.5; sexes pooled). The UK guideline prefers a population OR of 2.11 (95% CI 0.89–5.00; Simonin-Wilmer et al. 2023, as cited by the UK guideline), which includes no effect. Often spitzoid; first melanomas from age 15 to 80 years.'
          },
          {
            label: 'Men',
            text: 'Lifetime 3.3–5% (about 1 in 20 to 1 in 30; sexes pooled), against about 1 in 36 for UK men. OR 7.03 (95% CI 4.7–10.5; sexes pooled). The UK guideline prefers a population OR of 2.11 (95% CI 0.89–5.00; Simonin-Wilmer et al. 2023, as cited by the UK guideline), which includes no effect. Often spitzoid; first melanomas from age 15 to 80 years.'
          }
        ],
        sources: [ 'pot1Uk', 'pot1HerreraMullar', 'pot1Spitzoid', 'pot1GeneReviews' ]
      },
      {
        title: 'Angiosarcoma, mainly cardiac',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 1–2% lifetime in the UK estimate, possibly higher for missense c.349C>T. The same UK table also lists about 2% and a population figure of about 1 in 200,000 POT1-associated angiosarcomas, gives no derivation, and expects ascertainment to inflate the estimates, so no reliable carrier risk exists. Six of 22 TP53-negative Li-Fraumeni-like families with cardiac angiosarcoma carried POT1 variants. No angiosarcoma OR.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 1–2% lifetime in the UK estimate, possibly higher for missense c.349C>T. The same UK table also lists about 2% and a population figure of about 1 in 200,000 POT1-associated angiosarcomas, gives no derivation, and expects ascertainment to inflate the estimates, so no reliable carrier risk exists. Six of 22 TP53-negative Li-Fraumeni-like families with cardiac angiosarcoma carried POT1 variants. No angiosarcoma OR.'
          }
        ],
        sources: [ 'pot1Uk' ]
      },
      {
        title: 'Sarcoma, any type',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 6.6 (95% CI 3.1–13.9); the UK guideline urges caution about the study’s methodology (panel-negative, not population, controls). No lifetime risk.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 6.6 (95% CI 3.1–13.9); the UK guideline urges caution about the study’s methodology (panel-negative, not population, controls). No lifetime risk.'
          }
        ],
        sources: [ 'pot1HerreraMullar', 'pot1Uk' ]
      },
      {
        title: 'Chronic lymphocytic leukemia',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: UK estimate 1–2% lifetime, against about 0.5% in the UK population, apparently derived from an OR of 3.6 for a variant now reclassified as uncertain; no reliable estimate exists. Diagnosed younger: about age 59 years (UK review); median 55 years in 11 with CLL among 24 US carriers seen in clinic, where monoclonal B-cell lymphocytosis was also found at referral.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: UK estimate 1–2% lifetime, against about 0.5% in the UK population, apparently derived from an OR of 3.6 for a variant now reclassified as uncertain; no reliable estimate exists. Diagnosed younger: about age 59 years (UK review); median 55 years in 11 with CLL among 24 US carriers seen in clinic, where monoclonal B-cell lymphocytosis was also found at referral.'
          }
        ],
        sources: [ 'pot1Uk', 'pot1DiNardo' ]
      },
      {
        title: 'Glioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: No reliable estimate; POT1 variants in about 1% of familial glioma. UK population risk about 0.5%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: No reliable estimate; POT1 variants in about 1% of familial glioma. UK population risk about 0.5%.'
          }
        ],
        sources: [ 'pot1Uk', 'pot1GeneReviews' ]
      },
      {
        title: 'Papillary thyroid cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 10 cases reported; no estimate. Other solid and hematologic cancers reported without established risk.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 10 cases reported; no estimate. Other solid and hematologic cancers reported without established risk.'
          }
        ],
        sources: [ 'pot1Uk', 'pot1GeneReviews' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate skin care and dermatology here; refer internal surveillance decisions to genetics.',
      summary: 'US GeneReviews recommends whole-body MRI, blood counts, and brain MRI; the UK guideline recommends against them.',
      steps: [
        {
          title: 'Start skin protection here',
          decision: 'Repeat at routine visits.',
          actions: [
            [
              'At diagnosis',
              'Teach monthly full-body skin self-examination and give a route to report a new or changing lesion.',
              [ 'pot1GeneReviews', 'pot1Uk' ]
            ],
            [
              'Every visit',
              'Advise against tanning beds and unprotected sun exposure.',
              [ 'pot1GeneReviews' ]
            ],
            [
              'When imaging is considered',
              'Prefer non-ionizing imaging; avoid diagnostic radiation where possible.',
              [ 'pot1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for dermatology surveillance',
          decision: 'Guidelines agree on the baseline, not the interval.',
          actions: [
            [
              'Age 18 years onward, at diagnosis',
              'Refer for a full skin examination by a dermatologist.',
              [ 'pot1Uk', 'pot1GeneReviews' ]
            ],
            [
              'After baseline',
              'GeneReviews: at least every 6 months, every 3 months with multiple atypical nevi, prior melanoma, or family melanoma. UK 2025: dermatologist sets it, every 3–6 months if high risk; no routine review without prior melanoma or other risk factors. Default to 6 months.',
              [ 'pot1GeneReviews', 'pot1Uk' ]
            ]
          ]
        },
        {
          title: 'Refer internal surveillance to genetics',
          decision: 'No outcome evidence exists; record who owns each test.',
          actions: [
            [
              'Age 18 years onward',
              'Discuss annual whole-body MRI: GeneReviews recommends it, earlier with a family history of non-skin, non-brain cancers; the UK does not.',
              [ 'pot1GeneReviews', 'pot1Uk' ]
            ],
            [
              'Age 18 years onward',
              'Discuss an annual complete blood count with differential and examination including lymph nodes for CLL: GeneReviews recommends it; the UK does not. If adopted, run them here.',
              [ 'pot1GeneReviews', 'pot1Uk' ]
            ],
            [
              'Glioma in the family',
              'Consider brain MRI every 1–2 years from age 18 years (GeneReviews); the UK only with a strong family history of brain tumors.',
              [ 'pot1GeneReviews', 'pot1Uk' ]
            ],
            [
              'First- or second-degree relative with cardiac angiosarcoma',
              'Refer for cardiac MRI every 6–12 months from age 18 years at a specialist cardiothoracic center. Otherwise no routine cardiac MRI; echocardiography has limited value.',
              [ 'pot1Uk' ]
            ]
          ]
        },
        {
          title: 'Act on findings; test the family',
          decision: 'Symptoms and blood findings trigger assessment.',
          actions: [
            [
              'Unexplained lymphocytosis, lymphadenopathy, or splenomegaly',
              'Refer to hematology.',
              [ 'pot1GeneReviews', 'pot1DiNardo' ]
            ],
            [ 'Breast imaging', 'No added breast MRI for angiosarcoma solely for POT1.', [ 'pot1Uk' ] ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance of inheriting it. Generally no testing before age 18 years unless the family has early cancers.',
              [ 'pot1GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate skin care and dermatology here; refer internal surveillance decisions to genetics.',
      summary: 'US GeneReviews recommends whole-body MRI, blood counts, and brain MRI; the UK guideline recommends against them.',
      steps: [
        {
          title: 'Start skin protection here',
          decision: 'Repeat at routine visits.',
          actions: [
            [
              'At diagnosis',
              'Teach monthly full-body skin self-examination and give a route to report a new or changing lesion.',
              [ 'pot1GeneReviews', 'pot1Uk' ]
            ],
            [
              'Every visit',
              'Advise against tanning beds and unprotected sun exposure.',
              [ 'pot1GeneReviews' ]
            ],
            [
              'When imaging is considered',
              'Prefer non-ionizing imaging; avoid diagnostic radiation where possible.',
              [ 'pot1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for dermatology surveillance',
          decision: 'Guidelines agree on the baseline, not the interval.',
          actions: [
            [
              'Age 18 years onward, at diagnosis',
              'Refer for a full skin examination by a dermatologist.',
              [ 'pot1Uk', 'pot1GeneReviews' ]
            ],
            [
              'After baseline',
              'GeneReviews: at least every 6 months, every 3 months with multiple atypical nevi, prior melanoma, or family melanoma. UK 2025: dermatologist sets it, every 3–6 months if high risk; no routine review without prior melanoma or other risk factors. Default to 6 months.',
              [ 'pot1GeneReviews', 'pot1Uk' ]
            ]
          ]
        },
        {
          title: 'Refer internal surveillance to genetics',
          decision: 'No outcome evidence exists; record who owns each test.',
          actions: [
            [
              'Age 18 years onward',
              'Discuss annual whole-body MRI: GeneReviews recommends it, earlier with a family history of non-skin, non-brain cancers; the UK does not.',
              [ 'pot1GeneReviews', 'pot1Uk' ]
            ],
            [
              'Age 18 years onward',
              'Discuss an annual complete blood count with differential and examination including lymph nodes for CLL: GeneReviews recommends it; the UK does not. If adopted, run them here.',
              [ 'pot1GeneReviews', 'pot1Uk' ]
            ],
            [
              'Glioma in the family',
              'Consider brain MRI every 1–2 years from age 18 years (GeneReviews); the UK only with a strong family history of brain tumors.',
              [ 'pot1GeneReviews', 'pot1Uk' ]
            ],
            [
              'First- or second-degree relative with cardiac angiosarcoma',
              'Refer for cardiac MRI every 6–12 months from age 18 years at a specialist cardiothoracic center. Otherwise no routine cardiac MRI; echocardiography has limited value.',
              [ 'pot1Uk' ]
            ]
          ]
        },
        {
          title: 'Act on findings; test the family',
          decision: 'Symptoms and blood findings trigger assessment.',
          actions: [
            [
              'Unexplained lymphocytosis, lymphadenopathy, or splenomegaly',
              'Refer to hematology.',
              [ 'pot1GeneReviews', 'pot1DiNardo' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance of inheriting it. Generally no testing before age 18 years unless the family has early cancers.',
              [ 'pot1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Papillary thyroid cancer and other reported cancers have no POT1-specific screening.',
    sources: [ 'pot1Uk', 'pot1GeneReviews' ]
  },
  otherGuidance: null,
  closingNote: 'After a cancer diagnosis, coordinate follow-up with oncology or hematology.',
  details: [
    {
      title: 'Severity',
      text: 'Most cancers occur in adulthood. Carriers more often develop multiple tumors than panel-negative patients (18.9% against 8.7%). Cardiac angiosarcoma is rare but aggressive.',
      sources: [ 'pot1GeneReviews', 'pot1HerreraMullar', 'pot1Uk' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive (2025). Melanoma is best established; other cancers rest on few families, mixed classifications, and biased datasets, which is why the UK limits surveillance.',
      sources: [ 'pot1Clingen', 'pot1Andreotti', 'pot1Uk' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Biallelic POT1 variants are associated with Coats plus syndrome, a telomere biology disorder with retinal and gastrointestinal telangiectasias; the POT1 evidence is a homozygous p.Ser322Leu variant in two siblings. Refer to clinical genetics and a telomere biology disorder service; this plan does not apply.',
    sources: [ 'pot1Takai', 'pot1CoatsPlus' ]
  },
  notes: [
    'US and UK guidance diverge. GeneReviews POT1 Tumor Predisposition (revised December 2025) recommends dermatology every 6 months, annual whole-body MRI, annual blood counts and examination, and brain MRI by family history. The UK guideline (Tsoulaki et al., 2025) recommends a baseline skin examination and conditional cardiac and brain MRI only. Neither is based on outcome data. GeneReviews was read as the Europe PMC abstract because NCBI Bookshelf showed a bot check. NCCN does not cover POT1 in the sources read.',
    'Risk figures are probably overestimated because carriers were found through cancer families and panel testing. Lifetime estimates do not state an age horizon and are not remaining risk at the patient’s current age. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'pot1GeneReviews', 'pot1Uk', 'pot1Andreotti' ],
  sources: {
    pot1GeneReviews: {
      title: 'POT1 tumor predisposition',
      label: 'GeneReviews · POT1',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK563529/',
      type: 'Clinical reference · December 2025',
      note: 'Accardo, Osborne, Else. Read as the Europe PMC abstract. Dermatology from age 18 years at least every 6 months; annual whole-body MRI; annual blood count with differential and examination; brain MRI every 1–2 years by family history; avoid tanning beds, sun, and diagnostic radiation; testing of minors generally deferred.'
    },
    pot1Uk: {
      title: 'UK clinical practice guidelines for the management of patients with constitutional POT1 pathogenic variants',
      label: 'Tsoulaki et al. · UK guideline · J Med Genet 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12418547/',
      type: 'National clinical practice guideline',
      note: 'Full text read. Lifetime risks: melanoma 3.3–5%, angiosarcoma about 1–2%, CLL 1–2%; baseline dermatology examination; cardiac MRI every 6–12 months only with cardiac angiosarcoma in a first- or second-degree relative; no whole-body MRI, blood count, or routine brain MRI.'
    },
    pot1HerreraMullar: {
      title: 'Characterization of POT1 tumor predisposition syndrome: tumor prevalence in a clinically diverse hereditary cancer cohort',
      label: 'Herrera-Mullar et al. · Genet Med 2023',
      url: 'https://doi.org/10.1016/j.gim.2023.100937',
      type: 'Clinical testing cohort',
      note: 'Abstract read. 227 carriers against 13,315 panel-negative controls: melanoma OR 7.03 (4.7–10.5), sarcoma OR 6.6 (3.1–13.9); multiple tumors 18.9% against 8.7%.'
    },
    pot1Clingen: {
      title: 'POT1 and tumor predisposition syndrome 3: gene-disease validity',
      label: 'ClinGen · POT1 validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_eb52705d-a07a-47d2-afd9-11644350735b-2025-09-09T160000.000Z',
      type: 'Gene-disease validity · 2025',
      note: 'Definitive, autosomal dominant, Childhood, Adolescent and Young Adult Cancer Predisposition Gene Curation Expert Panel; confirmed in the October 2026 download.'
    },
    pot1Spitzoid: {
      title: 'Association of germline variants in telomere maintenance genes (POT1, TERF2IP, ACD, and TERT) with spitzoid morphology in familial melanoma',
      label: 'Goldstein et al. · JAAD Int 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9978843/',
      type: 'Multicenter case series',
      note: 'Abstract read. Spitzoid morphology in 77% of melanomas from POT1 carriers.'
    },
    pot1DiNardo: {
      title: 'Clinical, genetic, and familial features of POT1 tumor predisposition syndrome',
      label: 'DiNardo et al. · Cancer 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12904310/',
      type: 'Single-center case series',
      note: 'Full text read (Europe PMC). 24 carriers in 17 families, including some VUS carriers with telomeres above the 90th to 99th percentile; 11 with CLL, median age at diagnosis 55 years (range 29–68); monoclonal B-cell lymphocytosis found at referral in 4 of 12 without CLL. Correction published (Cancer 2026;132(12):e70481, PMID 42244501); content of correction not reviewed (full text unreachable).'
    },
    pot1Andreotti: {
      title: 'Germline POT1 variants: a critical perspective on POT1 tumor predisposition syndrome',
      label: 'Andreotti et al. · Genes 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10815363/',
      type: 'Critical review',
      note: 'Abstract read. Melanoma risk established; other cancer associations partly lack evidence; warns against unjustified surveillance burden.'
    },
    pot1Takai: {
      title: 'A POT1 mutation implicates defective telomere end fill-in and telomere truncations in Coats plus',
      label: 'Takai et al. · Genes Dev 2016',
      url: 'https://doi.org/10.1101/gad.276873.115',
      type: 'Family and functional study',
      note: 'Abstract read (Europe PMC, PMID 27013236). Homozygous POT1 S322L in two siblings with Coats plus; Genes Dev 2016;30:812–826.'
    },
    pot1CoatsPlus: {
      title: 'Identification of biallelic POLA2 variants in two families with an autosomal recessive telomere biology disorder',
      label: 'Kvarnung et al. · EJHG 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12048608/',
      type: 'Family study',
      note: 'Abstract read. States that Coats plus syndrome is associated with variants in POT1, CTC1, and STN1, with retinal and gastrointestinal telangiectasias.'
    }
  }
};
