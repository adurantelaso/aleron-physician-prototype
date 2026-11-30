
export default {
  symbol: 'MEN1',
  meta: {
    full: 'menin 1',
    sub: 'Multiple endocrine neoplasia type 1',
    tags: 'MEN1 menin multiple endocrine neoplasia hyperparathyroidism parathyroid pancreatic neuroendocrine tumor NET gastrinoma Zollinger-Ellison insulinoma pituitary adenoma prolactinoma acromegaly adrenal thymic carcinoid bronchial carcinoid breast'
  },
  genotype: 'Heterozygous',
  summary: 'MEN1 variants cause multiple endocrine neoplasia type 1: nearly all carriers develop primary hyperparathyroidism, and many develop pancreatic or duodenal neuroendocrine tumors, pituitary adenomas, and adrenal or thoracic tumors. Metastatic neuroendocrine tumors are the main cause of early death.',
  table: {
    caption: 'Endocrine tumor risk',
    rowHeader: 'Tumor',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Frequency in MEN1 cohorts (%)' },
      { key: 'byAge', label: 'Cumulative risk by stated age (%)' }
    ],
    rows: [
      {
        id: 'phpt',
        name: 'Primary hyperparathyroidism',
        women: { freq: '90–98%', byAge: '95–100% by age 50 years' },
        men: { freq: '90–98%', byAge: '95–100% by age 50 years' }
      },
      {
        id: 'nfpnet',
        name: 'Nonfunctioning pancreatic neuroendocrine tumor',
        women: { freq: '20–80%', byAge: '80% by age 80 years' },
        men: { freq: '20–80%', byAge: '80% by age 80 years' }
      },
      {
        id: 'gastrinoma',
        name: 'Gastrinoma (Zollinger-Ellison syndrome)',
        women: { freq: '40%', byAge: 'Not available' },
        men: { freq: '40%', byAge: 'Not available' }
      },
      {
        id: 'insulinoma',
        name: 'Insulinoma',
        women: { freq: '10%', byAge: 'Not available' },
        men: { freq: '10%', byAge: 'Not available' }
      },
      {
        id: 'pituitary',
        name: 'Pituitary adenoma',
        women: { freq: '50%', byAge: 'Not available' },
        men: { freq: '31%', byAge: 'Not available' }
      },
      {
        id: 'adrenal',
        name: 'Adrenocortical tumor',
        women: { freq: '3–25%', byAge: '40% by age 80 years' },
        men: { freq: '3–25%', byAge: '40% by age 80 years' }
      },
      {
        id: 'thymic',
        name: 'Thymic neuroendocrine tumor (mostly men)',
        women: { freq: 'Not established; most cases are men', byAge: 'Not available' },
        men: { freq: 'Not established; men are about 80% of cases', byAge: 'Not available' }
      },
      {
        id: 'bronchial',
        name: 'Bronchopulmonary neuroendocrine tumor',
        women: { freq: '5%', byAge: 'Not available' },
        men: { freq: '5%', byAge: 'Not available' }
      },
      {
        id: 'gastric',
        name: 'Gastric neuroendocrine tumor',
        women: { freq: '10%', byAge: 'Not available' },
        men: { freq: '10%', byAge: 'Not available' }
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { freq: 'Not established', byAge: 'Not established', preliminary: true },
        men: null
      }
    ],
    note: 'Clinically identified cohorts. Repeated values pool both sexes. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Cohorts were ascertained through affected relatives, so a carrier found by panel testing may face lower risk. Penetrance is near zero before age 5 years, low before 10 years, and above 95% by 70 years; no genotype-phenotype correlation.'
    ],
    sections: [
      {
        title: 'Primary hyperparathyroidism',
        rows: [
          {
            label: 'Women',
            text: 'First manifestation in about 90% (sexes pooled), usually at age 20–25 years. Multiglandular, often asynchronous, and usually recurs after surgery. No female excess; bone loss and kidney complications more severe than sporadic disease. Parathyroid carcinoma under 1%.'
          },
          {
            label: 'Men',
            text: 'First manifestation in about 90% (sexes pooled), usually at age 20–25 years. Multiglandular, often asynchronous, and usually recurs after surgery. No female excess; bone loss and kidney complications more severe than sporadic disease. Parathyroid carcinoma under 1%.'
          }
        ],
        sources: [ 'men1Actionability', 'men1Brandi', 'men1Thakker' ]
      },
      {
        title: 'Nonfunctioning pancreatic neuroendocrine tumor',
        rows: [
          {
            label: 'Women',
            text: 'More than 8% by age 15 years (sexes pooled). Range includes pancreatic polypeptide-secreting tumors; all duodenopancreatic tumors 30–80%. The leading cause of premature death, through liver metastases in 15–20%. Mostly found by imaging.'
          },
          {
            label: 'Men',
            text: 'More than 8% by age 15 years (sexes pooled). Range includes pancreatic polypeptide-secreting tumors; all duodenopancreatic tumors 30–80%. The leading cause of premature death, through liver metastases in 15–20%. Mostly found by imaging.'
          }
        ],
        sources: [ 'men1Brandi', 'men1Actionability' ]
      },
      {
        title: 'Gastrinoma (Zollinger-Ellison syndrome)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Nearly always duodenal, multiple, and millimeters in size; median onset in the third to fifth decade. Local nodal metastases in about 80% without clearly worse survival; distant metastases in about 25%. Survival 80–90% at 5 years, 60–90% at 20 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Nearly always duodenal, multiple, and millimeters in size; median onset in the third to fifth decade. Local nodal metastases in about 80% without clearly worse survival; distant metastases in about 25%. Survival 80–90% at 5 years, 60–90% at 20 years.'
          }
        ],
        sources: [ 'men1Brandi', 'men1Actionability' ]
      },
      {
        title: 'Insulinoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Median age 30 years, as young as 5–6 years; the most common functioning pancreatic tumor in childhood. Usually benign and solitary; up to one third multiple.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Median age 30 years, as young as 5–6 years; the most common functioning pancreatic tumor in childhood. Usually benign and solitary; up to one third multiple.'
          }
        ],
        sources: [ 'men1Brandi', 'men1Actionability' ]
      },
      {
        title: 'Pituitary adenoma',
        rows: [
          {
            label: 'Women',
            text: '50% in the older cohorts summarized by ClinGen; 30–55% with sexes pooled, and 36–52% in the 2025 consensus (sexes pooled). Secreting 52–85%: prolactinoma 43–79%, nonfunctioning 15–43%, somatotroph 4–9%, corticotroph 1–4%. Diagnosis usually in the fourth decade; presenting manifestation in about 15%.'
          },
          {
            label: 'Men',
            text: '31% in the older cohorts summarized by ClinGen; 30–55% with sexes pooled, and 36–52% in the 2025 consensus (sexes pooled). Secreting 52–85%: prolactinoma 43–79%, nonfunctioning 15–43%, somatotroph 4–9%, corticotroph 1–4%. Diagnosis usually in the fourth decade; presenting manifestation in about 15%.'
          }
        ],
        sources: [ 'men1Actionability', 'men1Brandi' ]
      },
      {
        title: 'Adrenocortical tumor',
        rows: [
          {
            label: 'Women',
            text: 'About 40% by age 80 years (sexes pooled), against about 10% in the general population. Cross-sectional prevalence in cohorts 3–25%, mean age at diagnosis 40–47 years. Under 10% secrete hormones, most often aldosterone or cortisol. Carcinoma in about 1% of carriers, 10–15% of those with a tumor larger than 1 cm. Pheochromocytoma under 1%.'
          },
          {
            label: 'Men',
            text: 'About 40% by age 80 years (sexes pooled), against about 10% in the general population. Cross-sectional prevalence in cohorts 3–25%, mean age at diagnosis 40–47 years. Under 10% secrete hormones, most often aldosterone or cortisol. Carcinoma in about 1% of carriers, 10–15% of those with a tumor larger than 1 cm. Pheochromocytoma under 1%.'
          }
        ],
        sources: [ 'men1Brandi', 'men1Actionability' ]
      },
      {
        title: 'Thymic neuroendocrine tumor',
        rows: [
          {
            label: 'Women',
            text: 'Reported in 2–8% of people with MEN1 (sexes pooled). In a meta-analysis of 2,710 MEN1 patients, pooled prevalence was 3.7% (99 tumors, sexes pooled), and women were about 20% of cases (male to female ratio 79:20). Older series reported an even smaller share in women (about 20:1). The male excess is smaller in East Asian cohorts; sex-specific frequency not established. Diagnosis usually in the fifth decade. Over 50% present with distant metastases; 10-year survival 33%; up to 20% of MEN1 deaths. Smoking increases risk.'
          },
          {
            label: 'Men',
            text: 'Reported in 2–8% of people with MEN1 (sexes pooled). In a meta-analysis of 2,710 MEN1 patients, pooled prevalence was 3.7% (99 tumors, sexes pooled), and men were about 80% of cases (male to female ratio 79:20), roughly 4:1. Older series reported about 20:1. The male excess is smaller in East Asian cohorts; sex-specific frequency not established. Diagnosis usually in the fifth decade. Over 50% present with distant metastases; 10-year survival 33%; up to 20% of MEN1 deaths. Smoking increases risk.'
          }
        ],
        sources: [ 'men1Brandi', 'men1Actionability', 'men1GeneReviews' ]
      },
      {
        title: 'Bronchopulmonary neuroendocrine tumor',
        rows: [
          {
            label: 'Women',
            text: 'Histologically confirmed in about 5% (sexes pooled); suspicious lesions on imaging in 20–30%. Usually indolent (doubling time about 12 years); distant metastases in 3–16%. Female predominance not confirmed.'
          },
          {
            label: 'Men',
            text: 'Histologically confirmed in about 5% (sexes pooled); suspicious lesions on imaging in 20–30%. Usually indolent (doubling time about 12 years); distant metastases in 3–16%. Female predominance not confirmed.'
          }
        ],
        sources: [ 'men1Brandi' ]
      },
      {
        title: 'Gastric neuroendocrine tumor',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Mainly with gastrinoma and long-standing high gastrin. Extensive tumors carry a 10–30% risk of metastases.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Mainly with gastrinoma and long-standing high gastrin. Extensive tumors carry a 10–30% risk of metastases.'
          }
        ],
        sources: [ 'men1Brandi', 'men1Actionability' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '190 Dutch women: 12 invasive cancers, relative risk 2.83, SIR 2.14 (95% CI 1.18–3.86), mean age at diagnosis 48.0 years against 60–65 years in the population. 675 women from US, Tasmanian, and French cohorts: SIR 1.96 (95% CI 1.33–2.88). Lifetime risk not established; the 2025 consensus judges the evidence insufficient to call it part of MEN1.'
          }
        ],
        sources: [ 'men1Dreijerink', 'men1Brandi' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run yearly tests and imaging here; refer every tumor decision to an MEN1 center.',
      summary: 'Route every abnormal finding back to the MEN1 team.',
      steps: [
        {
          title: 'Run the yearly blood screen',
          decision: 'Review symptoms at the same visit.',
          actions: [
            [
              'Adults, every year',
              'Albumin-adjusted calcium, fasting gastrin, prolactin, and IGF-1. Look for hypercalcemia, kidney stones, peptic ulcer, hypoglycemia, galactorrhea or amenorrhea, acromegaly, Cushing features, visual field loss, lipomas, angiofibromas, and collagenomas.',
              [ 'men1Brandi', 'men1BrandiSummary' ]
            ],
            [
              'Taking a proton pump inhibitor',
              'Interpret gastrin with the MEN1 team. Do not stop the PPI without their advice; a gastrinoma risks ulcer complications.',
              [ 'men1Brandi' ]
            ],
            [
              'Hypoglycemia symptoms',
              'Ask about fasting or exertional hypoglycemia at every visit; with symptoms, arrange supervised evaluation through endocrinology. No routine fasting glucose and insulin.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Negative abdominal imaging',
              'Do not add chromogranin A, pancreatic polypeptide, glucagon, or VIP.',
              [ 'men1Brandi', 'men1Actionability' ]
            ]
          ]
        },
        {
          title: 'Keep the imaging schedule',
          decision: 'Start after a baseline set at the MEN1 center.',
          actions: [
            [
              'Every 2–3 years',
              'Abdominal MRI covering pancreas and adrenals, if baseline is negative, gastrin normal, and no functioning-tumor symptoms. MRI over CT.',
              [ 'men1Brandi', 'men1BrandiSummary' ]
            ],
            [
              'Every 3–5 years',
              'Pituitary MRI after a negative baseline with normal hormones. May stop at age 75 years if always negative; keep the yearly blood tests.',
              [ 'men1Brandi' ]
            ],
            [
              'From age 20–25 years, every 3–5 years',
              'Low-dose chest CT for thymic and bronchial tumors; discuss cumulative radiation against a rare but aggressive tumor. The 2012 guideline used CT or MRI every 1–2 years from age 15 years.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Any smoking',
              'Advise stopping; smoking raises thymic carcinoid risk.',
              [ 'men1GeneReviews', 'men1Actionability' ]
            ]
          ]
        },
        {
          title: 'Refer findings to the MEN1 team',
          decision: 'The team decides timing and type of every operation.',
          actions: [
            [
              'Calcium consistently more than 1 mg/dL (0.25 mmol/L) above the upper limit of normal, symptoms, or kidney or bone involvement',
              'Refer to an experienced MEN1 parathyroid surgeon; first operation is subtotal (3 to 3.5 gland) parathyroidectomy with transcervical thymectomy. Watch mild disease without target organ involvement, following kidney function and bone density as for sporadic disease.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Nonfunctioning pancreatic tumor 2 cm or smaller',
              'Surveillance is acceptable: repeat imaging at 6–12 months and again at 12 months; if growth stays under 1 mm per year, every 1–2 years. No routine EUS-guided biopsy.',
              [ 'men1Brandi' ]
            ],
            [
              'Pancreatic tumor larger than 2 cm, or growing',
              'Refer for multidisciplinary surgical assessment, with somatostatin receptor PET before any duodenopancreatic operation.',
              [ 'men1Brandi', 'men1BrandiSummary' ]
            ],
            [
              'Gastrin consistently raised, or ulcer or reflux symptoms',
              'Refer for upper endoscopy for Zollinger-Ellison syndrome and gastric or duodenal tumors. Control acid with an adequate PPI dose.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Pituitary tumor, or abnormal prolactin or IGF-1',
              'Refer to endocrinology; manage as sporadic disease, for example a dopamine agonist for prolactinoma.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Adrenal lesion larger than 1 cm, or hormone excess',
              'Refer for adrenal-protocol CT and renin and aldosterone, dexamethasone suppression, metanephrines, and DHEAS. Surgery above 4 cm, for atypical lesions of 1–4 cm, or for growth within 6 months.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Before any major operation',
              'Confirm pheochromocytoma has been excluded with metanephrines.',
              [ 'men1Actionability', 'men1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test family, discuss breast, pregnancy',
          decision: 'Each child has a 50% chance of inheriting it; relatives who test negative need no screening.',
          actions: [
            [
              'Parents, siblings, and adult children',
              'Offer counseling and testing for the familial variant; carriers start the adult schedule.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Children of a carrier',
              'Pediatric endocrinology consultation around age 5 years; test preferably within the first decade, at an age agreed with the parents.',
              [ 'men1Brandi', 'men1BrandiSummary' ]
            ],
            [
              'Age 40 years onward',
              'Discuss breast risk and screen by family history. The Netherlands and the United States have started screening at 40 years for MEN1; the UK Cancer Genetics Group does not. MEN1 alone is not an established indication for early screening.',
              [ 'men1Brandi', 'men1Dreijerink' ]
            ],
            [
              'Planning pregnancy with hyperparathyroidism',
              'Raises preeclampsia risk, and the newborn needs calcium monitoring. Involve the MEN1 team and obstetrics before conception.',
              [ 'men1GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run yearly tests and imaging here; refer every tumor decision to an MEN1 center.',
      summary: 'Route every abnormal finding back to the MEN1 team.',
      steps: [
        {
          title: 'Run the yearly blood screen',
          decision: 'Review symptoms at the same visit.',
          actions: [
            [
              'Adults, every year',
              'Albumin-adjusted calcium, fasting gastrin, prolactin, and IGF-1. Look for hypercalcemia, kidney stones, peptic ulcer, hypoglycemia, galactorrhea, acromegaly, Cushing features, visual field loss, lipomas, angiofibromas, and collagenomas.',
              [ 'men1Brandi', 'men1BrandiSummary' ]
            ],
            [
              'Taking a proton pump inhibitor',
              'Interpret gastrin with the MEN1 team. Do not stop the PPI without their advice; a gastrinoma risks ulcer complications.',
              [ 'men1Brandi' ]
            ],
            [
              'Hypoglycemia symptoms',
              'Ask about fasting or exertional hypoglycemia at every visit; with symptoms, arrange supervised evaluation through endocrinology. No routine fasting glucose and insulin.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Negative abdominal imaging',
              'Do not add chromogranin A, pancreatic polypeptide, glucagon, or VIP.',
              [ 'men1Brandi', 'men1Actionability' ]
            ]
          ]
        },
        {
          title: 'Keep the imaging schedule',
          decision: 'Start after a baseline set at the MEN1 center.',
          actions: [
            [
              'Every 2–3 years',
              'Abdominal MRI covering pancreas and adrenals, if baseline is negative, gastrin normal, and no functioning-tumor symptoms. MRI over CT.',
              [ 'men1Brandi', 'men1BrandiSummary' ]
            ],
            [
              'Every 3–5 years',
              'Pituitary MRI after a negative baseline with normal hormones. May stop at age 75 years if always negative; keep the yearly blood tests.',
              [ 'men1Brandi' ]
            ],
            [
              'From age 20–25 years, every 3–5 years',
              'Low-dose chest CT for thymic and bronchial tumors; discuss cumulative radiation against a rare but aggressive tumor. The 2012 guideline used CT or MRI every 1–2 years from age 15 years.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Any smoking',
              'Advise stopping; smoking raises thymic carcinoid risk.',
              [ 'men1GeneReviews', 'men1Actionability' ]
            ]
          ]
        },
        {
          title: 'Refer findings to the MEN1 team',
          decision: 'The team decides timing and type of every operation.',
          actions: [
            [
              'Calcium consistently more than 1 mg/dL (0.25 mmol/L) above the upper limit of normal, symptoms, or kidney or bone involvement',
              'Refer to an experienced MEN1 parathyroid surgeon; first operation is subtotal (3 to 3.5 gland) parathyroidectomy with transcervical thymectomy. Watch mild disease without target organ involvement, following kidney function and bone density as for sporadic disease.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Nonfunctioning pancreatic tumor 2 cm or smaller',
              'Surveillance is acceptable: repeat imaging at 6–12 months and again at 12 months; if growth stays under 1 mm per year, every 1–2 years. No routine EUS-guided biopsy.',
              [ 'men1Brandi' ]
            ],
            [
              'Pancreatic tumor larger than 2 cm, or growing',
              'Refer for multidisciplinary surgical assessment, with somatostatin receptor PET before any duodenopancreatic operation.',
              [ 'men1Brandi', 'men1BrandiSummary' ]
            ],
            [
              'Gastrin consistently raised, or ulcer or reflux symptoms',
              'Refer for upper endoscopy for Zollinger-Ellison syndrome and gastric or duodenal tumors. Control acid with an adequate PPI dose.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Pituitary tumor, or abnormal prolactin or IGF-1',
              'Refer to endocrinology; manage as sporadic disease, for example a dopamine agonist for prolactinoma.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Adrenal lesion larger than 1 cm, or hormone excess',
              'Refer for adrenal-protocol CT and renin and aldosterone, dexamethasone suppression, metanephrines, and DHEAS. Surgery above 4 cm, for atypical lesions of 1–4 cm, or for growth within 6 months.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Before any major operation',
              'Confirm pheochromocytoma has been excluded with metanephrines.',
              [ 'men1Actionability', 'men1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting it; relatives who test negative need no screening.',
          actions: [
            [
              'Parents, siblings, and adult children',
              'Offer counseling and testing for the familial variant; carriers start the adult schedule.',
              [ 'men1Brandi', 'men1Thakker' ]
            ],
            [
              'Children of a carrier',
              'Pediatric endocrinology consultation around age 5 years; test preferably within the first decade, at an age agreed with the parents.',
              [ 'men1Brandi', 'men1BrandiSummary' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Facial angiofibromas, collagenomas, lipomas, meningiomas, and leiomyomas: examination at each visit only.',
    sources: [ 'men1Brandi', 'men1GeneReviews' ]
  },
  otherGuidance: {
    title: 'Children in an MEN1 family',
    items: [
      {
        name: 'First visit',
        text: 'Pediatric endocrinology at about age 5 years. Watch for hypoglycemia and abnormal growth or puberty; track height, weight, and pubertal stage.',
        sources: [ 'men1Brandi', 'men1BrandiSummary' ]
      },
      {
        name: 'Blood tests',
        text: 'Consider from about age 10 years: albumin-adjusted calcium, prolactin, and IGF-1 every 1–3 years. No consensus on childhood fasting gastrin. The 2012 guideline started at 5–8 years.',
        sources: [ 'men1Brandi', 'men1Thakker' ]
      },
      {
        name: 'Imaging',
        text: 'First abdominal MRI at age 10–15 years, then every 2–3 years if negative. Pituitary MRI optional with normal growth and development; if chosen, from 15 years.',
        sources: [ 'men1Brandi' ]
      }
    ]
  },
  closingNote: 'After treatment for an MEN1 tumor, the MEN1 team sets intervals; keep this schedule only for organs not under active follow-up.',
  details: [
    {
      title: 'Severity',
      text: 'Older series estimated a 50% probability of death by age 50 years without treatment. Pancreatic tumors, metastatic gastrinomas, and thymic tumors carry most mortality; hyperparathyroidism most morbidity.',
      sources: [ 'men1Brandi', 'men1Actionability' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Subtotal parathyroidectomy lowers persistent and recurrent disease compared with smaller operations, with more permanent hypoparathyroidism (6–30% beyond 12 months). Small stable nonfunctioning pancreatic tumors showed similar metastasis and death rates with surgery or surveillance (low-certainty data).',
      sources: [ 'men1Brandi' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive, autosomal dominant. Test for MEN1 in hyperparathyroidism before age 30 years or multigland disease, gastrinoma, multiple pancreatic tumors, a thymic neuroendocrine tumor, or two MEN1-type tumors.',
      sources: [ 'men1Clingen', 'men1Brandi' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No separate syndrome from two inherited MEN1 variants is described in the guidance reviewed; loss of the normal copy inside a gland is expected and does not change the plan. Review two germline variants or low-level mosaicism with clinical genetics; surveillance still applies to any confirmed carrier.',
    sources: [ 'men1Brandi', 'men1GeneReviews' ]
  },
  notes: [
    'The schedule follows the 2025 international MEN1 consensus (Brandi et al., Lancet Diabetes Endocrinol 2025), read as the open-access accepted manuscript, with the EMENA patient summary as a cross-check. The 2012 Endocrine Society guideline (Thakker et al.) was read in full and is cited where it differs. ClinGen actionability AC077 was read for frequencies; it draws on Thakker 2012, NCCN 2019, and the 2017 AACR pediatric recommendations.',
    'Read secondhand or in part: GeneReviews MEN1 (revised March 2022) as the Europe PMC abstract, because NCBI Bookshelf showed a bot check; the Dreijerink 2014 breast cancer letter as the PMC author manuscript. NCCN neuroendocrine guidance was not accessed. The 2025 AACE MEN1 consensus statement was found but not read.',
    'Frequencies come from clinically ascertained families and may overstate risk for a carrier found by panel testing. Figures are cumulative or lifetime, not remaining risk at the patient’s current age. This page assumes a pathogenic or likely pathogenic variant; a variant of uncertain significance does not establish MEN1.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'men1Brandi',
    'men1BrandiSummary',
    'men1Thakker',
    'men1Actionability',
    'men1GeneReviews',
    'men1Dreijerink'
  ],
  sources: {
    men1Brandi: {
      title: 'Multiple endocrine neoplasia type 1 (MEN1): recommendations and guidelines for best practice',
      label: 'Brandi et al. · Lancet Diabetes Endocrinol 2025',
      url: 'https://ora.ox.ac.uk/objects/uuid:9baf9ac5-b378-4ac5-8912-49fb72094e94',
      type: 'International consensus guideline',
      note: 'Read as the CC BY accepted manuscript (Lancet Diabetes Endocrinol 2025;13:699–721, doi 10.1016/S2213-8587(25)00119-6). 55 Delphi statements, Table 3 screening schedule, parathyroidectomy indications, pancreatic and thoracic tumor management, tumor frequencies, breast cancer position, genetic testing criteria.'
    },
    men1BrandiSummary: {
      title: 'Multiple endocrine neoplasia type 1: recommendations and guidelines for best practice, patient summary',
      label: 'EMENA / Endo-ERN · MEN1 summary 2025',
      url: 'https://endo-ern.eu/patient-resources/multiple-endocrine-neoplasia-type-1-men1-recommendations-for-patients/',
      type: 'Patient summary of consensus',
      note: 'Summary of Brandi 2025 compiled by the European Multiple Endocrine Neoplasia Alliance; used to cross-check adult and pediatric intervals.'
    },
    men1Thakker: {
      title: 'Clinical practice guidelines for multiple endocrine neoplasia type 1 (MEN1)',
      label: 'Thakker et al. · Endocrine Society 2012',
      url: 'https://academic.oup.com/jcem/article/97/9/2990/2536740',
      type: 'Clinical practice guideline',
      note: 'J Clin Endocrinol Metab 2012;97:2990–3011. Read in full. Earlier screening table (calcium and PTH from 8 years, yearly pancreatic imaging, chest CT or MRI every 1–2 years from 15 years), surgery thresholds, and early genetic testing.'
    },
    men1Actionability: {
      title: 'Multiple endocrine neoplasia type 1: adult actionability summary (AC077)',
      label: 'ClinGen · MEN1 actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC077',
      type: 'Evidence summary',
      note: 'Tumor frequencies (hyperparathyroidism 90–98%, 95–100% by 50 years; pituitary 50% in women and 31% in men; thymic 3.7% pooled), untreated mortality, surveillance table, and preoperative pheochromocytoma exclusion.'
    },
    men1GeneReviews: {
      title: 'Multiple endocrine neoplasia type 1',
      label: 'GeneReviews · MEN1',
      url: 'https://europepmc.org/article/MED/20301710',
      type: 'Clinical reference · March 2022',
      note: 'Giusti, Marini, Brandi. Read as the Europe PMC abstract (PMID 20301710). Smoking increases carcinoid risk; thymectomy may prevent thymic carcinoid in men who smoke; metanephrines before surgery; preeclampsia and neonatal hypocalcemia with maternal hyperparathyroidism.'
    },
    men1Dreijerink: {
      title: 'Breast-cancer predisposition in multiple endocrine neoplasia type 1',
      label: 'Dreijerink et al. · NEJM 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4243053/',
      type: 'Cohort study (correspondence)',
      note: '190 Dutch women: relative risk 2.83, SIR 2.14 (1.18–3.86), mean age 48.0 years; validation cohorts of 675 women: combined SIR 1.96 (1.33–2.88).'
    },
    men1Clingen: {
      title: 'MEN1 and multiple endocrine neoplasia type 1: gene-disease validity',
      label: 'ClinGen · MEN1 validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_a40ef20e-115c-4667-b4a2-6c7c8fb07a49-2020-05-13T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant (Hereditary Cancer GCEP, May 2020).'
    }
  }
};
