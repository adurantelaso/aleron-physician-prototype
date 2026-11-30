
export default {
  symbol: 'CDKN1B',
  meta: {
    full: 'cyclin dependent kinase inhibitor 1B',
    sub: 'Multiple endocrine neoplasia type 4',
    tags: 'CDKN1B p27 MEN4 multiple endocrine neoplasia type 4 hyperparathyroidism parathyroid pituitary adenoma acromegaly Cushing prolactinoma pancreatic neuroendocrine tumor gastrinoma MEN1-like'
  },
  genotype: 'Heterozygous',
  summary: 'Multiple endocrine neoplasia type 4: a rare MEN1-like condition led by primary hyperparathyroidism and pituitary adenomas, with occasional pancreatic and other neuroendocrine tumors. About 50 affected people are reported; penetrance is unknown and surveillance is extrapolated from MEN1.',
  table: {
    caption: 'Endocrine tumor risk',
    rowHeader: 'Tumor',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency in reported symptomatic cases (%)' } ],
    rows: [
      { id: 'phpt', name: 'Primary hyperparathyroidism', women: { freq: '75%' }, men: { freq: '75%' } },
      { id: 'pituitary', name: 'Pituitary adenoma', women: { freq: '44%' }, men: { freq: '44%' } },
      { id: 'pnet', name: 'Pancreatic neuroendocrine tumor', women: { freq: '15%' }, men: { freq: '15%' } },
      {
        id: 'thyroid',
        name: 'Papillary thyroid carcinoma',
        women: { freq: '8%', preliminary: true },
        men: { freq: '8%', preliminary: true }
      },
      { id: 'adrenal', name: 'Adrenal tumor', women: { freq: '6%' }, men: { freq: '6%' } },
      { id: 'thymic', name: 'Thymic tumor', women: { freq: '4%' }, men: { freq: '4%' } },
      {
        id: 'ginet',
        name: 'Gastrointestinal neuroendocrine tumor',
        women: { freq: '4%' },
        men: { freq: '4%' }
      }
    ],
    note: '48 symptomatic people in published case reports, excluding 17 asymptomatic carrier relatives; not carrier risk. All rows pool both sexes. † Not clearly part of the syndrome.'
  },
  riskDetails: {
    notes: [
      'Systematic review of cases reported 2006–2022. Three quarters were women; median age at first symptoms 32.5 years in men and 49.5 years in women (P = 0.25).'
    ],
    sections: [
      {
        title: 'Primary hyperparathyroidism',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 36 of 48 (75%); first tumor in 56%. Uniglandular in 31 of 36 (86%), unlike MEN1. Median age 51 years (range 15–74 years); 81% women. Multigland disease in 5 of 36 (14%), recurrent disease in 2 of 36 (6%). AACR: all affected people in an earlier, smaller case set.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 36 of 48 (75%); first tumor in 56%. Uniglandular in 31 of 36 (86%), unlike MEN1. Median age 51 years (range 15–74 years); 81% women. Multigland disease in 5 of 36 (14%), recurrent disease in 2 of 36 (6%). AACR: all affected people in an earlier, smaller case set.'
          }
        ],
        sources: [ 'cdkn1bSingeisen', 'cdkn1bActionability', 'cdkn1bWasserman' ]
      },
      {
        title: 'Pituitary adenoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 21 of 48 (44%); first tumor in 23%. Secreting in 16 of 21 (76%): somatotroph, corticotroph, prolactin; also nonfunctioning. Median age 39 years (range 5–79 years); youngest, a growth hormone-secreting adenoma at 5 years. Less aggressive than in MEN1.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 21 of 48 (44%); first tumor in 23%. Secreting in 16 of 21 (76%): somatotroph, corticotroph, prolactin; also nonfunctioning. Median age 39 years (range 5–79 years); youngest, a growth hormone-secreting adenoma at 5 years. Less aggressive than in MEN1.'
          }
        ],
        sources: [ 'cdkn1bSingeisen', 'cdkn1bActionability' ]
      },
      {
        title: 'Pancreatic neuroendocrine tumor',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 7 of 48 (15%); 43% metastatic at presentation. Gastrinoma with Zollinger-Ellison syndrome reported. Gastroenteropancreatic neuroendocrine tumors overall: 9 of 48 (19%), 4 metastatic.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 7 of 48 (15%); 43% metastatic at presentation. Gastrinoma with Zollinger-Ellison syndrome reported. Gastroenteropancreatic neuroendocrine tumors overall: 9 of 48 (19%), 4 metastatic.'
          }
        ],
        sources: [ 'cdkn1bSingeisen', 'cdkn1bActionability' ]
      },
      {
        title: 'Papillary thyroid carcinoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 4 of 48 (8%); common in the population and not frequent enough to justify surveillance.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 4 of 48 (8%); common in the population and not frequent enough to justify surveillance.'
          }
        ],
        sources: [ 'cdkn1bSingeisen', 'cdkn1bActionability' ]
      },
      {
        title: 'Adrenal tumor',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 3 of 48 (6%).' },
          { label: 'Men', text: 'Sexes pooled: 3 of 48 (6%).' }
        ],
        sources: [ 'cdkn1bSingeisen' ]
      },
      {
        title: 'Thymic tumor',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 2 of 48 (4%).' },
          { label: 'Men', text: 'Sexes pooled: 2 of 48 (4%).' }
        ],
        sources: [ 'cdkn1bSingeisen' ]
      },
      {
        title: 'Gastrointestinal neuroendocrine tumor',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: about 4%. Also reported, without frequencies supporting surveillance: cervical and bronchial neuroendocrine tumors, kidney angiolipomas (4%), meningiomas, and uterine, breast, colon, and kidney cancers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: about 4%. Also reported, without frequencies supporting surveillance: bronchial neuroendocrine tumors, kidney angiolipomas (4%), meningiomas, and testicular, breast, colon, and kidney cancers.'
          }
        ],
        sources: [ 'cdkn1bActionability' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Biochemical screening and imaging here; refer every tumor to endocrinology.',
      summary: 'No MEN4 guideline; an MEN1-derived schedule at modest intervals.',
      steps: [
        {
          title: 'Run the biochemical screen',
          decision: 'Yearly calcium and IGF-1 (AACR) plus the GeneReviews tests.',
          actions: [
            [
              'Yearly, from adolescence',
              'Albumin-adjusted serum calcium and IGF-1, with review for acromegaly, Cushing features, galactorrhea, and menstrual or sexual dysfunction. GeneReviews: calcium every 2 years and IGF-1 every 3–5 years from 25 years.',
              [ 'cdkn1bWasserman', 'cdkn1bGeneReviews', 'cdkn1bActionability' ]
            ],
            [ 'Every 2 years, from age 25 years', 'Fasting serum gastrin.', [ 'cdkn1bGeneReviews' ] ],
            [ 'Every 3–5 years, from age 25 years, or with symptoms', 'Prolactin.', [ 'cdkn1bGeneReviews' ] ]
          ]
        },
        {
          title: 'Discuss periodic imaging',
          decision: 'Guidance disagrees; explain the radiation trade-off and record the choice.',
          actions: [
            [
              'Every 5 years, from age 25 years',
              'Pituitary MRI (GeneReviews). AACR: no established role without symptoms.',
              [ 'cdkn1bGeneReviews', 'cdkn1bWasserman' ]
            ],
            [
              'Every 5 years from age 25 years; every 2.5 years from age 40 years',
              'Abdominal MRI (avoids cumulative radiation) or CT for pancreatic, gastrointestinal, and adrenal tumors (GeneReviews). One guideline judges these tumors too infrequent for surveillance; another allows MEN1-type imaging.',
              [ 'cdkn1bGeneReviews', 'cdkn1bActionability' ]
            ]
          ]
        },
        {
          title: 'Refer each finding',
          decision: 'Sporadic or MEN1 practice, at a tertiary multidisciplinary team.',
          actions: [
            [
              'Raised calcium with raised or inappropriately normal PTH',
              'Experienced endocrine surgeon. ESES advises a tailored operation; ClinGen notes subtotal or total parathyroidectomy with transcervical thymectomy was also proposed. With 86% single-gland disease, a 2023 systematic review suggests focused excision may be appropriate; the surgeon decides. Recurrent disease in 2 of 36 (6%).',
              [ 'cdkn1bEses', 'cdkn1bActionability', 'cdkn1bSingeisen' ]
            ],
            [
              'Pituitary tumor, or raised IGF-1 or prolactin',
              'Endocrinology: cabergoline for prolactinoma, surgery for growth hormone- or ACTH-secreting tumors.',
              [ 'cdkn1bGeneReviews', 'cdkn1bActionability' ]
            ],
            [
              'Pancreatic or gastrointestinal neuroendocrine tumor, or raised gastrin',
              'Neuroendocrine tumor team: resection where possible, a PPI for gastrinoma, somatostatin analogs in some.',
              [ 'cdkn1bGeneReviews', 'cdkn1bActionability' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: '50% transmission; relatives can develop different tumors.',
          actions: [
            [
              'First-degree relatives',
              'Familial variant testing with genetic counseling is strongly recommended; carriers start this schedule, noncarriers need none.',
              [ 'cdkn1bGeneReviews' ]
            ],
            [
              'Children of a carrier',
              'Plot growth; pituitary tumors can accelerate growth or slow it with weight gain. Test so a carrier can start yearly bloodwork in adolescence.',
              [ 'cdkn1bWasserman', 'cdkn1bGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Biochemical screening and imaging here; refer every tumor to endocrinology.',
      summary: 'No MEN4 guideline; an MEN1-derived schedule at modest intervals.',
      steps: [
        {
          title: 'Run the biochemical screen',
          decision: 'Yearly calcium and IGF-1 (AACR) plus the GeneReviews tests.',
          actions: [
            [
              'Yearly, from adolescence',
              'Albumin-adjusted serum calcium and IGF-1, with review for acromegaly, Cushing features, galactorrhea, and sexual dysfunction. GeneReviews: calcium every 2 years and IGF-1 every 3–5 years from 25 years.',
              [ 'cdkn1bWasserman', 'cdkn1bGeneReviews', 'cdkn1bActionability' ]
            ],
            [ 'Every 2 years, from age 25 years', 'Fasting serum gastrin.', [ 'cdkn1bGeneReviews' ] ],
            [ 'Every 3–5 years, from age 25 years, or with symptoms', 'Prolactin.', [ 'cdkn1bGeneReviews' ] ]
          ]
        },
        {
          title: 'Discuss periodic imaging',
          decision: 'Guidance disagrees; explain the radiation trade-off and record the choice.',
          actions: [
            [
              'Every 5 years, from age 25 years',
              'Pituitary MRI (GeneReviews). AACR: no established role without symptoms.',
              [ 'cdkn1bGeneReviews', 'cdkn1bWasserman' ]
            ],
            [
              'Every 5 years from age 25 years; every 2.5 years from age 40 years',
              'Abdominal MRI (avoids cumulative radiation) or CT for pancreatic, gastrointestinal, and adrenal tumors (GeneReviews). One guideline judges these tumors too infrequent for surveillance; another allows MEN1-type imaging.',
              [ 'cdkn1bGeneReviews', 'cdkn1bActionability' ]
            ]
          ]
        },
        {
          title: 'Refer each finding',
          decision: 'Sporadic or MEN1 practice, at a tertiary multidisciplinary team.',
          actions: [
            [
              'Raised calcium with raised or inappropriately normal PTH',
              'Experienced endocrine surgeon. ESES advises a tailored operation; ClinGen notes subtotal or total parathyroidectomy with transcervical thymectomy was also proposed. With 86% single-gland disease, a 2023 systematic review suggests focused excision may be appropriate; the surgeon decides. Recurrent disease in 2 of 36 (6%).',
              [ 'cdkn1bEses', 'cdkn1bActionability', 'cdkn1bSingeisen' ]
            ],
            [
              'Pituitary tumor, or raised IGF-1 or prolactin',
              'Endocrinology: cabergoline for prolactinoma, surgery for growth hormone- or ACTH-secreting tumors.',
              [ 'cdkn1bGeneReviews', 'cdkn1bActionability' ]
            ],
            [
              'Pancreatic or gastrointestinal neuroendocrine tumor, or raised gastrin',
              'Neuroendocrine tumor team: resection where possible, a PPI for gastrinoma, somatostatin analogs in some.',
              [ 'cdkn1bGeneReviews', 'cdkn1bActionability' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: '50% transmission; relatives can develop different tumors.',
          actions: [
            [
              'First-degree relatives',
              'Familial variant testing with genetic counseling is strongly recommended; carriers start this schedule, noncarriers need none.',
              [ 'cdkn1bGeneReviews' ]
            ],
            [
              'Children of a carrier',
              'Plot growth; pituitary tumors can accelerate growth or slow it with weight gain. Test so a carrier can start yearly bloodwork in adolescence.',
              [ 'cdkn1bWasserman', 'cdkn1bGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No screening for thyroid, thymic, uterine, or other reported tumors; routine chest imaging is not established.',
    sources: [ 'cdkn1bActionability', 'cdkn1bWasserman' ]
  },
  otherGuidance: null,
  closingNote: 'After an MEN4 tumor, the treating endocrinology team sets follow-up for that organ.',
  details: [
    {
      title: 'Severity',
      text: 'Rarer, usually later, and milder than MEN1, except pancreatic neuroendocrine tumors, nearly half metastatic at presentation. Two or more endocrine organs affected in 44%.',
      sources: [ 'cdkn1bSingeisen', 'cdkn1bActionability' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive, autosomal dominant; adult actionability moderate. Fewer than 1 in a million affected. Found in about 1.5–3.7% of MEN-type presentations without an MEN1 variant; many earlier cases were probably labeled MEN1.',
      sources: [ 'cdkn1bClingen', 'cdkn1bActionability' ]
    },
    {
      title: 'Variant types',
      text: 'Mostly missense (44%) and frameshift (35%), spread across the gene, no hotspot.',
      sources: [ 'cdkn1bSingeisen', 'cdkn1bBrandi' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan. No biallelic condition is established; a recessive link to hereditary nonpolyposis colon cancer is limited, with no surveillance implication. Have clinical genetics review two variants; apply this MEN4 plan at minimum, with standard colorectal screening.',
    sources: [ 'cdkn1bClingenCrc', 'cdkn1bGeneReviews' ]
  },
  notes: [
    'No MEN4 guideline exists. The schedule combines GeneReviews MEN4 (2023), read as the Europe PMC abstract because NCBI Bookshelf showed a bot check, and the 2017 AACR pediatric recommendations, read in full. ClinGen actionability AC1061 (version 1.0.0, literature search September 2023) was read for frequencies and the disagreement among guidelines. The 2025 international MEN1 consensus lists MEN4 tumors without frequencies because too few cases exist.',
    'The combined schedule (yearly calcium and IGF-1 from AACR; gastrin, prolactin, and imaging from GeneReviews) is this reference’s proposal, not a published protocol. The 2015 European Society of Endocrine Surgeons consensus was read as an abstract; the Singeisen 2023 review was read in full text through Europe PMC (PHPT age range 15–74 years; 17 asymptomatic carriers excluded; GEP-NET 9 of 48).',
    'Frequencies describe published symptomatic patients. A carrier found by panel testing may never develop a tumor; that risk is not known. This page assumes a pathogenic or likely pathogenic variant; most reported CDKN1B variants are missense, so confirm the classification with the laboratory before starting lifelong surveillance.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'cdkn1bGeneReviews',
    'cdkn1bWasserman',
    'cdkn1bActionability',
    'cdkn1bBrandi',
    'cdkn1bEses',
    'cdkn1bSingeisen'
  ],
  sources: {
    cdkn1bGeneReviews: {
      title: 'Multiple endocrine neoplasia type 4',
      label: 'GeneReviews · MEN4',
      url: 'https://europepmc.org/article/MED/37733893',
      type: 'Clinical reference · September 2023',
      note: 'Brock and Kirschner. Read as the Europe PMC abstract. Calcium and gastrin every 2 years from 25 years; IGF-1 and prolactin every 3–5 years; pituitary MRI every 5 years; abdominal MRI or CT every 5 years, every 2.5 years from 40 years; treatments; testing strongly recommended for first-degree relatives.'
    },
    cdkn1bWasserman: {
      title: 'Multiple endocrine neoplasia and hyperparathyroid-jaw tumor syndromes: clinical features, genetics, and surveillance recommendations in childhood',
      label: 'AACR · Wasserman et al. 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5547889/',
      type: 'Expert surveillance recommendations',
      note: 'Clin Cancer Res 2017;23:e123–e132. Read in full. No established MEN4 guideline; yearly calcium and IGF-1 from adolescence by expert consensus; clinical review for growth hormone and cortisol excess; no established role for routine CNS imaging; other tumors not frequent enough to mandate surveillance.'
    },
    cdkn1bActionability: {
      title: 'Multiple endocrine neoplasia type 4: adult actionability summary (AC1061)',
      label: 'ClinGen · MEN4 actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC1061',
      type: 'Evidence summary',
      note: 'Version 1.0.0, moderate actionability. Frequencies and median ages from the 48-case review; female share; guidelines disagree on gastroenteropancreatic surveillance; tailored parathyroid surgery; prevalence under 1 in 1,000,000.'
    },
    cdkn1bSingeisen: {
      title: 'Multiple endocrine neoplasia type 4: a new member of the MEN family',
      label: 'Singeisen et al. · Endocr Connect 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9874964/',
      type: 'Systematic review of published cases',
      note: 'Full text read through Europe PMC. 65 published carriers, 17 asymptomatic relatives excluded; 48 symptomatic patients: PHPT median 51 years (range 15–74), multigland 14%, recurrent 6%, focused parathyroidectomy suggested; GEP-NET 9 of 48 (19%), 4 metastatic; hyperparathyroidism 75% (uniglandular 86%), pituitary 44% (76% secreting), pancreatic 15%, thyroid 8%; 75% women; median onset 32.5 years in men, 49.5 years in women.'
    },
    cdkn1bEses: {
      title: 'Hereditary hyperparathyroidism: a consensus report of the European Society of Endocrine Surgeons (ESES)',
      label: 'ESES · Iacobone et al. 2015',
      url: 'https://doi.org/10.1007/s00423-015-1342-7',
      type: 'Surgical consensus statement',
      note: 'Langenbecks Arch Surg 2015. Abstract read: a tailored, case-specific operation for MEN4 hyperparathyroidism.'
    },
    cdkn1bBrandi: {
      title: 'Multiple endocrine neoplasia type 1 (MEN1): recommendations and guidelines for best practice',
      label: 'Brandi et al. · Lancet Diabetes Endocrinol 2025',
      url: 'https://ora.ox.ac.uk/objects/uuid:9baf9ac5-b378-4ac5-8912-49fb72094e94',
      type: 'International consensus guideline',
      note: 'Accepted manuscript read. Table 1 lists MEN4 tumors with insufficient numbers for prevalence and no common CDKN1B mutations.'
    },
    cdkn1bClingen: {
      title: 'CDKN1B and multiple endocrine neoplasia type 4: gene-disease validity',
      label: 'ClinGen · CDKN1B MEN4 validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_b07f8882-dd5e-4831-9926-f8b4c2a8c265-2018-12-21T154854.477Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant (Hereditary Cancer GCEP, December 2018).'
    },
    cdkn1bClingenCrc: {
      title: 'CDKN1B and hereditary nonpolyposis colon cancer: gene-disease validity',
      label: 'ClinGen · CDKN1B colon cancer validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGCIEX:assertion_8434',
      type: 'Gene-disease validity curation',
      note: 'Limited, autosomal recessive (Colon Cancer GCEP, June 2017); genetic evidence 0.1 of 12 points.'
    }
  }
};
