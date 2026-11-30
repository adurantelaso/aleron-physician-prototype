
export default {
  symbol: 'CDC73',
  meta: {
    full: 'cell division cycle 73',
    sub: 'Hyperparathyroidism-jaw tumor syndrome',
    tags: 'CDC73 HRPT2 parafibromin hyperparathyroidism-jaw tumor HPT-JT familial isolated hyperparathyroidism parathyroid carcinoma parathyroid adenoma ossifying fibroma jaw kidney cyst Wilms uterine fibroid'
  },
  genotype: 'Heterozygous',
  summary: 'Hyperparathyroidism-jaw tumor syndrome or familial isolated hyperparathyroidism. Most carriers develop primary hyperparathyroidism, usually from one adenoma, but parathyroid carcinoma is far more common than in sporadic disease, so calcium is checked at least yearly for life and surgery is early and expert.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency in carriers (%)' }, { key: 'byAge', label: 'Risk by stated age (%)' } ],
    rows: [
      {
        id: 'any',
        name: 'Any CDC73-related manifestation',
        women: { freq: 'Not established', byAge: '65% by age 50 years' },
        men: { freq: 'Not established', byAge: '65% by age 50 years' }
      },
      {
        id: 'phpt',
        name: 'Primary hyperparathyroidism',
        women: { freq: '70–100%', byAge: 'Not established' },
        men: { freq: '70–100%', byAge: 'Not established' }
      },
      {
        id: 'carcinoma',
        name: 'Parathyroid carcinoma',
        women: { freq: '10–15%', byAge: 'Not established' },
        men: { freq: '10–15%', byAge: 'Not established' }
      },
      {
        id: 'jaw',
        name: 'Ossifying fibroma of the jaw',
        women: { freq: '30–40%', byAge: 'Not established' },
        men: { freq: '30–40%', byAge: 'Not established' }
      },
      {
        id: 'kidney',
        name: 'Kidney lesions (cysts, hamartoma, Wilms tumor)',
        women: { freq: '13–20%', byAge: 'Not established' },
        men: { freq: '13–20%', byAge: 'Not established' }
      },
      {
        id: 'uterine',
        name: 'Uterine tumors, benign and malignant',
        women: { freq: '38–75%', byAge: 'Not established' },
        men: null
      }
    ],
    note: 'Frequencies from affected families; risk by age from 43 relatives found by family testing. All rows except uterine tumors pool both sexes. Hyperparathyroidism penetrance is reported lower in women and ossifying fibroma of the jaw more common in women, with no sex-specific figure for either.'
  },
  riskDetails: {
    notes: [
      'Small, clinically ascertained series. One variant can cause the full syndrome, isolated hyperparathyroidism, or carcinoma within a family; missense variants may favor isolated hyperparathyroidism.'
    ],
    sections: [
      {
        title: 'Any CDC73-related manifestation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 65% by age 50 years (95% CI 48–82%), 43 Dutch carriers found by family testing. Overall penetrance about 70–90%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 65% by age 50 years (95% CI 48–82%), 43 Dutch carriers found by family testing. Overall penetrance about 70–90%.'
          }
        ],
        sources: [ 'cdc73VanDerTuin', 'cdc73Wasserman' ]
      },
      {
        title: 'Primary hyperparathyroidism',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 70–100%. Median age at diagnosis 23–38 years (range 12–58 years; earliest reported at 7 years); can be delayed to the sixth decade. Single adenoma 70–86%; synchronous multigland disease 14–20%; a second gland later in about 24%. Lower penetrance in women than men; no sex-specific figure.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 70–100%. Median age at diagnosis 23–38 years (range 12–58 years; earliest reported at 7 years); can be delayed to the sixth decade. Single adenoma 70–86%; synchronous multigland disease 14–20%; a second gland later in about 24%. Higher penetrance in men than women; no sex-specific figure.'
          }
        ],
        sources: [ 'cdc73Actionability', 'cdc73GeneReviews' ]
      },
      {
        title: 'Parathyroid carcinoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: At least 10–15% (GeneReviews); 10–31% across series (ClinGen); about 15% (AACR). Reported as young as 8 years. Most secrete PTH with marked hypercalcemia; nonfunctioning carcinoma is rare. Germline CDC73 in 20–29% of apparently sporadic parathyroid carcinoma. Five-year overall survival after surgery 84–93%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: At least 10–15% (GeneReviews); 10–31% across series (ClinGen); about 15% (AACR). Reported as young as 8 years. Most secrete PTH with marked hypercalcemia; nonfunctioning carcinoma is rare. Germline CDC73 in 20–29% of apparently sporadic parathyroid carcinoma. Five-year overall survival after surgery 84–93%.'
          }
        ],
        sources: [ 'cdc73GeneReviews', 'cdc73Actionability', 'cdc73Wasserman' ]
      },
      {
        title: 'Ossifying fibroma of the jaw',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 30–40% (GeneReviews); 11–50% (ClinGen). Benign but can be locally aggressive and keep enlarging. Usually detectable before age 30 years, as young as 10 years. More common in women. Distinct from brown tumors of hyperparathyroidism.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 30–40% (GeneReviews); 11–50% (ClinGen). Benign but can be locally aggressive and keep enlarging. Usually detectable before age 30 years, as young as 10 years. Less common in men than in women. Distinct from brown tumors of hyperparathyroidism.'
          }
        ],
        sources: [ 'cdc73GeneReviews', 'cdc73Actionability', 'cdc73Wasserman' ]
      },
      {
        title: 'Kidney lesions',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 13–20%, mostly cysts; renal hamartomas, mixed epithelial and stromal tumors, rarely Wilms tumor or adenocarcinoma. Earliest: metastatic Wilms tumor at 6 years. Can be multiple and bilateral.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 13–20%, mostly cysts; renal hamartomas, mixed epithelial and stromal tumors, rarely Wilms tumor or adenocarcinoma. Earliest: metastatic Wilms tumor at 6 years. Can be multiple and bilateral.'
          }
        ],
        sources: [ 'cdc73Actionability', 'cdc73GeneReviews' ]
      },
      {
        title: 'Uterine tumors',
        rows: [
          {
            label: 'Women',
            text: '38–75% of affected women: leiomyomas, adenomyosis, endometrial hyperplasia, adenofibroma, rarely adenosarcoma. Most present with heavy menstrual bleeding; hysterectomy at mean age 35 years. Lower fertility and more miscarriages.'
          }
        ],
        sources: [ 'cdc73Actionability', 'cdc73GeneReviews', 'cdc73Wasserman' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run lifelong surveillance here; refer every parathyroid operation to a high-volume surgeon.',
      summary: 'Any hypercalcemia goes promptly to an experienced parathyroid surgeon.',
      steps: [
        {
          title: 'Monitor calcium for life',
          decision: 'Start now in an adult; in children from age 5–10 years. A rising calcium triggers referral; do not watch it for years.',
          actions: [
            [
              'Every 6–12 months',
              'Albumin-corrected serum calcium (ClinGen: 6–12 months; GeneReviews and AACR: yearly). Intact PTH and 25-hydroxyvitamin D at least yearly.',
              [ 'cdc73Actionability', 'cdc73GeneReviews', 'cdc73Wasserman' ]
            ],
            [ 'At diagnosis', 'Panoramic jaw radiograph and kidney ultrasound.', [ 'cdc73Actionability' ] ],
            [
              'Calcium or PTH abnormal',
              '24-hour urine calcium and creatinine with bone and kidney complication assessment, neck ultrasound, and referral (step 4). Periodic neck ultrasound may also be considered for rare nonfunctioning carcinoma.',
              [ 'cdc73GeneReviews', 'cdc73Actionability' ]
            ]
          ]
        },
        {
          title: 'Schedule jaw, kidney, uterine checks',
          decision: 'Long intervals; put them on the calendar.',
          actions: [
            [ 'Every 6 months', 'Dental examination.', [ 'cdc73GeneReviews' ] ],
            [
              'At least every 5 years',
              'Panoramic jaw radiograph with neck shielding.',
              [ 'cdc73GeneReviews', 'cdc73Wasserman' ]
            ],
            [
              'At least every 5 years',
              'Kidney ultrasound; with kidney cysts, yearly serum creatinine.',
              [ 'cdc73GeneReviews', 'cdc73Wasserman' ]
            ],
            [
              'Reproductive age',
              'Yearly gynecologic examination. GeneReviews adds pelvic ultrasound every 5 years; AACR reserves uterine ultrasound for heavy or abnormal bleeding.',
              [ 'cdc73GeneReviews', 'cdc73Wasserman' ]
            ]
          ]
        },
        {
          title: 'Avoid the known hazards',
          decision: 'Record these in the chart.',
          actions: [
            [
              'Neck mass or suspected parathyroid lesion',
              'Do not biopsy, including fine-needle aspiration; it can seed carcinoma along the track. Refer to the surgeon.',
              [ 'cdc73Wasserman', 'cdc73GeneReviews', 'cdc73Actionability' ]
            ],
            [
              'Radiation and fluids',
              'Avoid neck radiation and dehydration, which worsens hypercalcemia.',
              [ 'cdc73GeneReviews', 'cdc73Actionability' ]
            ]
          ]
        },
        {
          title: 'Refer each finding',
          decision: 'Carcinoma cannot be excluded before surgery.',
          actions: [
            [
              'Hypercalcemia with raised or inappropriately normal PTH, even without symptoms',
              'Refer to an endocrinologist and a high-volume parathyroid surgeon. Early bilateral neck exploration; selective removal of a single abnormal gland, subtotal or total parathyroidectomy for multigland disease.',
              [ 'cdc73Actionability', 'cdc73Ese', 'cdc73Wasserman' ]
            ],
            [
              'Parathyroid carcinoma suspected',
              'Refer to a parathyroid reference center for en bloc resection with adherent tissue and the adjacent thyroid lobe.',
              [ 'cdc73GeneReviews', 'cdc73Actionability' ]
            ],
            [
              'Severe hypercalcemia',
              'Urgent intravenous fluids and bisphosphonate infusion; cinacalcet when surgery is not possible.',
              [ 'cdc73GeneReviews' ]
            ],
            [
              'Jaw lesion',
              'Oral and maxillofacial surgery for complete resection.',
              [ 'cdc73GeneReviews', 'cdc73Actionability' ]
            ],
            [
              'Kidney lesion',
              'Nephrology or urology; nephron-sparing surgery preferred, as tumors can be multiple and bilateral.',
              [ 'cdc73Actionability' ]
            ],
            [
              'Heavy or abnormal uterine bleeding',
              'Pelvic ultrasound and gynecology referral.',
              [ 'cdc73Wasserman', 'cdc73Actionability' ]
            ],
            [
              'Pregnancy with hypercalcemia',
              'Involve maternal-fetal medicine. Observe mild asymptomatic hypercalcemia; symptomatic disease or fetal effects need surgery, preferably in the second trimester.',
              [ 'cdc73GeneReviews', 'cdc73Actionability' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: '50% transmission; relatives may show a different picture.',
          actions: [
            [
              'Parents, siblings, and adult children',
              'Genetic counseling and familial variant testing; carriers start this schedule.',
              [ 'cdc73GeneReviews' ]
            ],
            [
              'Children of a carrier',
              'Test by age 10 years; surveillance begins at 5–10 years.',
              [ 'cdc73GeneReviews', 'cdc73Wasserman' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run lifelong surveillance here; refer every parathyroid operation to a high-volume surgeon.',
      summary: 'Any hypercalcemia goes promptly to an experienced parathyroid surgeon.',
      steps: [
        {
          title: 'Monitor calcium for life',
          decision: 'Start now in an adult; in children from age 5–10 years. A rising calcium triggers referral; do not watch it for years.',
          actions: [
            [
              'Every 6–12 months',
              'Albumin-corrected serum calcium (ClinGen: 6–12 months; GeneReviews and AACR: yearly). Intact PTH and 25-hydroxyvitamin D at least yearly.',
              [ 'cdc73Actionability', 'cdc73GeneReviews', 'cdc73Wasserman' ]
            ],
            [ 'At diagnosis', 'Panoramic jaw radiograph and kidney ultrasound.', [ 'cdc73Actionability' ] ],
            [
              'Calcium or PTH abnormal',
              '24-hour urine calcium and creatinine with bone and kidney complication assessment, neck ultrasound, and referral (step 4). Periodic neck ultrasound may also be considered for rare nonfunctioning carcinoma.',
              [ 'cdc73GeneReviews', 'cdc73Actionability' ]
            ]
          ]
        },
        {
          title: 'Schedule jaw and kidney checks',
          decision: 'Long intervals; put them on the calendar.',
          actions: [
            [ 'Every 6 months', 'Dental examination.', [ 'cdc73GeneReviews' ] ],
            [
              'At least every 5 years',
              'Panoramic jaw radiograph with neck shielding.',
              [ 'cdc73GeneReviews', 'cdc73Wasserman' ]
            ],
            [
              'At least every 5 years',
              'Kidney ultrasound; with kidney cysts, yearly serum creatinine.',
              [ 'cdc73GeneReviews', 'cdc73Wasserman' ]
            ]
          ]
        },
        {
          title: 'Avoid the known hazards',
          decision: 'Record these in the chart.',
          actions: [
            [
              'Neck mass or suspected parathyroid lesion',
              'Do not biopsy, including fine-needle aspiration; it can seed carcinoma along the track. Refer to the surgeon.',
              [ 'cdc73Wasserman', 'cdc73GeneReviews', 'cdc73Actionability' ]
            ],
            [
              'Radiation and fluids',
              'Avoid neck radiation and dehydration, which worsens hypercalcemia.',
              [ 'cdc73GeneReviews', 'cdc73Actionability' ]
            ]
          ]
        },
        {
          title: 'Refer each finding',
          decision: 'Carcinoma cannot be excluded before surgery.',
          actions: [
            [
              'Hypercalcemia with raised or inappropriately normal PTH, even without symptoms',
              'Refer to an endocrinologist and a high-volume parathyroid surgeon. Early bilateral neck exploration; selective removal of a single abnormal gland, subtotal or total parathyroidectomy for multigland disease.',
              [ 'cdc73Actionability', 'cdc73Ese', 'cdc73Wasserman' ]
            ],
            [
              'Parathyroid carcinoma suspected',
              'Refer to a parathyroid reference center for en bloc resection with adherent tissue and the adjacent thyroid lobe.',
              [ 'cdc73GeneReviews', 'cdc73Actionability' ]
            ],
            [
              'Severe hypercalcemia',
              'Urgent intravenous fluids and bisphosphonate infusion; cinacalcet when surgery is not possible.',
              [ 'cdc73GeneReviews' ]
            ],
            [
              'Jaw lesion',
              'Oral and maxillofacial surgery for complete resection.',
              [ 'cdc73GeneReviews', 'cdc73Actionability' ]
            ],
            [
              'Kidney lesion',
              'Nephrology or urology; nephron-sparing surgery preferred, as tumors can be multiple and bilateral.',
              [ 'cdc73Actionability' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: '50% transmission; relatives may show a different picture.',
          actions: [
            [
              'Parents, siblings, and adult children',
              'Genetic counseling and familial variant testing; carriers start this schedule.',
              [ 'cdc73GeneReviews' ]
            ],
            [
              'Children of a carrier',
              'Test by age 10 years; surveillance begins at 5–10 years.',
              [ 'cdc73GeneReviews', 'cdc73Wasserman' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'After parathyroid carcinoma, the treating surgical and oncology team sets follow-up.',
  details: [
    {
      title: 'Severity',
      text: 'Hyperparathyroidism is usually a curable adenoma, but another gland is later involved in about a quarter, and carcinoma can metastasize. Jaw tumors can be locally destructive.',
      sources: [ 'cdc73Actionability', 'cdc73GeneReviews' ]
    },
    {
      title: 'Pathology clue',
      text: 'Loss of nuclear parafibromin staining in any parathyroid adenoma or carcinoma should prompt germline CDC73 testing; AACR advises staining all parathyroid tumors in young patients.',
      sources: [ 'cdc73Wasserman' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive, autosomal dominant. About 80% of pathogenic variants are truncating. Found in about 50–75% of patients with the full syndrome and 14% of patients with familial isolated hyperparathyroidism.',
      sources: [ 'cdc73Clingen', 'cdc73Wasserman' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic condition is described; tumors arise when the normal copy is lost in the tissue. Have clinical genetics review two germline variants; apply this surveillance at minimum.',
    sources: [ 'cdc73GeneReviews', 'cdc73Wasserman' ]
  },
  notes: [
    'No dedicated international CDC73 guideline exists. The schedule combines GeneReviews (revised September 2023), the 2017 AACR pediatric recommendations, and ClinGen actionability AC119 (version 2.0.0, literature search November 2023), which summarizes the 2015 European Society of Endocrine Surgeons consensus. Where they differ (calcium every 6–12 months or yearly; pelvic ultrasound routinely or only with symptoms), both are shown.',
    'Read secondhand or in part: GeneReviews as the Europe PMC abstract, because NCBI Bookshelf showed a bot check; the ESES consensus and van der Tuin 2017 as abstracts. AACR 2017 was read in full.',
    'Frequencies come from small, clinically ascertained series and may overstate risk for a carrier found by panel testing. Figures are cumulative, not remaining risk at the patient’s current age. This page assumes a pathogenic or likely pathogenic variant.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'cdc73GeneReviews', 'cdc73Wasserman', 'cdc73Actionability', 'cdc73Ese', 'cdc73VanDerTuin' ],
  sources: {
    cdc73GeneReviews: {
      title: 'CDC73-related disorders',
      label: 'GeneReviews · CDC73',
      url: 'https://europepmc.org/article/MED/20301744',
      type: 'Clinical reference · September 2023',
      note: 'Skefos, Waguespack, Perrier, Hu. Read as the Europe PMC abstract. Carcinoma in at least 10–15%; jaw fibromas 30–40%; kidney lesions up to 20%; yearly calcium, PTH, and vitamin D from age 10 years; dental exam every 6 months; jaw radiograph and kidney ultrasound at least every 5 years; yearly gynecologic exam with pelvic ultrasound every 5 years; avoid dehydration, neck radiation, and neck biopsy; test relatives by age 10 years.'
    },
    cdc73Actionability: {
      title: 'CDC73-related conditions: adult actionability summary (AC119)',
      label: 'ClinGen · CDC73 actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC119',
      type: 'Evidence summary',
      note: 'Version 2.0.0. Hyperparathyroidism median diagnosis 23–38 years (range 12–58 years), earliest reported 7 years; lower penetrance in females; 24-hour urine calcium-to-creatinine clearance ratio only with evidence of hyperparathyroidism (Tier 4); surveillance from age 5–10 years. Hyperparathyroidism 70–100%, carcinoma 10–31%, jaw fibromas 11–50%, kidney 13–20%, uterine 38–75%; calcium every 6–12 months; early bilateral exploration; en bloc resection for carcinoma; nephron-sparing kidney surgery; pregnancy; sex differences.'
    },
    cdc73Wasserman: {
      title: 'Multiple endocrine neoplasia and hyperparathyroid-jaw tumor syndromes: clinical features, genetics, and surveillance recommendations in childhood',
      label: 'AACR · Wasserman et al. 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5547889/',
      type: 'Expert surveillance recommendations',
      note: 'Clin Cancer Res 2017;23:e123–e132. Read in full. Surveillance from 5–10 years: yearly calcium, jaw films and kidney ultrasound every 5 years, gynecologic assessment with ultrasound as indicated; no biopsy of neck lesions; penetrance 70–90%; parafibromin staining.'
    },
    cdc73Ese: {
      title: 'Hereditary hyperparathyroidism: a consensus report of the European Society of Endocrine Surgeons (ESES)',
      label: 'ESES · Iacobone et al. 2015',
      url: 'https://doi.org/10.1007/s00423-015-1342-7',
      type: 'Surgical consensus statement',
      note: 'Langenbecks Arch Surg 2015. Abstract read; surgical detail taken from ClinGen AC119. Limited parathyroidectomy can achieve lasting normocalcemia in hyperparathyroidism-jaw tumor syndrome.'
    },
    cdc73VanDerTuin: {
      title: 'CDC73-related disorders: clinical manifestations and case detection in primary hyperparathyroidism',
      label: 'van der Tuin et al. · JCEM 2017',
      url: 'https://doi.org/10.1210/jc.2017-01249',
      type: 'Nationwide retrospective cohort',
      note: 'Abstract read. Penetrance 65% at 50 years (95% CI 48–82%) in 43 non-index carriers; germline CDC73 variants in 12.4% of referred hyperparathyroidism patients.'
    },
    cdc73Clingen: {
      title: 'CDC73 and hyperparathyroidism 2 with jaw tumors: gene-disease validity',
      label: 'ClinGen · CDC73 validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_a5bd498b-dc86-4f2d-a51b-48baf7017a02-2019-04-19T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant (Hereditary Cancer GCEP, April 2019).'
    }
  }
};
