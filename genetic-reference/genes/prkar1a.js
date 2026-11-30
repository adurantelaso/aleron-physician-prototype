
export default {
  symbol: 'PRKAR1A',
  meta: {
    full: 'protein kinase cAMP-dependent type I regulatory subunit alpha',
    sub: 'Carney complex',
    tags: 'PRKAR1A Carney complex CNC cardiac myxoma atrial myxoma embolic stroke PPNAD primary pigmented nodular adrenocortical disease Cushing syndrome acromegaly pituitary adenoma IGF-1 thyroid nodules thyroid cancer large-cell calcifying Sertoli cell tumor testis psammomatous melanotic schwannoma lentigines blue nevi skin myxoma breast myxoma ovarian cysts'
  },
  genotype: 'Heterozygous',
  summary: 'PRKAR1A causes Carney complex, with penetrance above 95% by age 50 years. Cardiac myxoma, which can embolize, obstruct, and recur, is the main danger; care is lifelong yearly echocardiography and hormone testing.',
  table: {
    caption: 'Tumor and feature frequency',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency in carriers (%)' } ],
    rows: [
      { id: 'cardiac-myxoma', name: 'Cardiac myxoma', women: { freq: '36%' }, men: { freq: '36%' } },
      {
        id: 'ppnad',
        name: 'PPNAD, adrenal Cushing syndrome',
        women: { freq: 'Over 70% by age 40 years' },
        men: { freq: 'Not established' }
      },
      { id: 'acromegaly', name: 'Acromegaly', women: { freq: '12%' }, men: { freq: '12%' } },
      {
        id: 'thyroid',
        name: 'Thyroid tumors, mostly follicular adenomas',
        women: { freq: '28%' },
        men: { freq: '28%' }
      },
      {
        id: 'thyroid-cancer',
        name: 'Thyroid carcinoma',
        women: { freq: 'Not established' },
        men: { freq: 'Not established' }
      },
      {
        id: 'lccsct',
        name: 'Large-cell calcifying Sertoli cell tumor of the testis',
        women: null,
        men: { freq: '49%' }
      },
      { id: 'ovarian', name: 'Ovarian cysts and tumors', women: { freq: '16%' }, men: null },
      { id: 'breast-myxoma', name: 'Breast myxoma', women: { freq: '24%' }, men: null },
      { id: 'pms', name: 'Psammomatous melanotic schwannoma', women: { freq: '10%' }, men: { freq: '10%' } },
      { id: 'skin-myxoma', name: 'Skin myxoma', women: { freq: '25%' }, men: { freq: '25%' } },
      { id: 'lentigines', name: 'Lentigines', women: { freq: '78%' }, men: { freq: '78%' } },
      {
        id: 'other-cancer',
        name: 'Pancreatic and other cancers',
        women: { freq: 'Not established' },
        men: { freq: 'Not established' }
      }
    ],
    note: 'Share of the 258 carriers in a cohort of 353 patients from families with Carney complex with each feature at study, not lifetime risk; mean age at last follow-up 34 years (whole cohort). Sexes pooled unless sex-specific.'
  },
  riskDetails: {
    notes: [
      'Cohort of 258 carriers from families with diagnosed disease. Expressivity varies widely within families; only PPNAD differed by sex.'
    ],
    sections: [
      {
        title: 'Cardiac myxoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 93 of 258 (36%); 30–60% across Carney complex. Median age at first myxoma 45 years (IQR 30–78 years), childhood cases occur. Recurrence 10–21%. Embolism, obstruction, or heart failure; historical sudden-death rate 16% in affected families.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 93 of 258 (36%); 30–60% across Carney complex. Median age at first myxoma 45 years (IQR 30–78 years), childhood cases occur. Recurrence 10–21%. Embolism, obstruction, or heart failure; historical sudden-death rate 16% in affected families.'
          }
        ],
        sources: [ 'prkar1aBertherat', 'prkar1aActionability', 'prkar1aGeneReviews' ]
      },
      {
        title: 'PPNAD, adrenal Cushing syndrome',
        rows: [
          {
            label: 'Women',
            text: 'More than 70% of female carriers had PPNAD by age 40 years. Across all 221 women in the cohort, carriers and non-carriers, 150 (68%) had PPNAD, median age at diagnosis 30 years (IQR 18–42 years); the sex difference appears after puberty. All carriers: 149 of 258 (58%; sexes pooled). Across Carney complex: PPNAD 25–60%, Cushing syndrome 25–30%; the most frequent endocrine tumor.'
          },
          {
            label: 'Men',
            text: 'Not established for carriers alone. 45% of men with Carney complex by age 40 years, median age 46 years. All carriers: 149 of 258 (58%; sexes pooled). Across Carney complex: PPNAD 25–60%, Cushing syndrome 25–30%; the most frequent endocrine tumor.'
          }
        ],
        sources: [ 'prkar1aBertherat', 'prkar1aActionability', 'prkar1aGeneReviews' ]
      },
      {
        title: 'Acromegaly',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 30 of 258 (12%). Clinical acromegaly in about 10% of adults; subclinical rises in growth hormone, IGF-1, or prolactin in up to 75%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 30 of 258 (12%). Clinical acromegaly in about 10% of adults; subclinical rises in growth hormone, IGF-1, or prolactin in up to 75%.'
          }
        ],
        sources: [ 'prkar1aBertherat', 'prkar1aActionability', 'prkar1aGeneReviews' ]
      },
      {
        title: 'Thyroid tumors and carcinoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Tumors in 73 of 258 (28%), median age at first diagnosis 69 years; multiple nodules, mostly nonfunctioning follicular adenomas, in up to 75%. Carcinoma in 9 of 353 cohort patients (2.5%), carriers and noncarriers together; papillary and follicular carcinoma are a recognized cause of death.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Tumors in 73 of 258 (28%), median age at first diagnosis 69 years; multiple nodules, mostly nonfunctioning follicular adenomas, in up to 75%. Carcinoma in 9 of 353 cohort patients (2.5%), carriers and noncarriers together; papillary and follicular carcinoma are a recognized cause of death.'
          }
        ],
        sources: [ 'prkar1aBertherat', 'prkar1aGeneReviews', 'prkar1aActionability' ]
      },
      {
        title: 'Large-cell calcifying Sertoli cell tumor of the testis',
        rows: [
          {
            label: 'Men',
            text: '48 carriers (49%), median age 46 years; 33–56% across Carney complex. One third of affected boys in the first decade, most adult men. Usually benign, often bilateral.'
          }
        ],
        sources: [ 'prkar1aBertherat', 'prkar1aGeneReviews', 'prkar1aActionability' ]
      },
      {
        title: 'Ovarian cysts and tumors',
        rows: [
          { label: 'Women', text: '25 carriers (16%); ovarian cysts in 20–67% of women with Carney complex.' }
        ],
        sources: [ 'prkar1aBertherat', 'prkar1aActionability' ]
      },
      {
        title: 'Breast myxoma',
        rows: [
          {
            label: 'Women',
            text: '38 carriers (24%); after puberty, typically bilateral. Ductal adenomas in about 25% of women with Carney complex.'
          }
        ],
        sources: [ 'prkar1aBertherat', 'prkar1aActionability' ]
      },
      {
        title: 'Psammomatous melanotic schwannoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 25 of 258 (10%); 8–18% across Carney complex. Gastrointestinal tract and paraspinal sympathetic chain; metastatic or intracranial disease can be fatal.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 25 of 258 (10%); 8–18% across Carney complex. Gastrointestinal tract and paraspinal sympathetic chain; metastatic or intracranial disease can be fatal.'
          }
        ],
        sources: [ 'prkar1aBertherat', 'prkar1aActionability', 'prkar1aGeneReviews' ]
      },
      {
        title: 'Skin myxoma and lentigines',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Skin myxomas 64 of 258 (25%), birth to fourth decade. Lentigines 201 (78%), peaking at puberty, fading after the fourth decade. Blue nevi and other pigmented lesions 55%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Skin myxomas 64 of 258 (25%), birth to fourth decade. Lentigines 201 (78%), peaking at puberty, fading after the fourth decade. Blue nevi and other pigmented lesions 55%.'
          }
        ],
        sources: [ 'prkar1aBertherat', 'prkar1aActionability' ]
      },
      {
        title: 'Pancreatic and other cancers',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. Pancreatic, liver, and adrenal cancers reported; 14 cohort deaths from metastatic cancer, carrier status not given. Osteochondromyxoma under 10%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. Pancreatic, liver, and adrenal cancers reported; 14 cohort deaths from metastatic cancer, carrier status not given. Osteochondromyxoma under 10%.'
          }
        ],
        sources: [ 'prkar1aBertherat', 'prkar1aActionability', 'prkar1aKamilaris' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run yearly echocardiography and hormone tests here; refer findings.',
      summary: 'Thyroid and ovarian ultrasound at baseline; agree the adrenal, pituitary, and schwannoma baseline with endocrinology.',
      steps: [
        {
          title: 'Run the yearly schedule',
          decision: 'Lifelong; the echocardiogram prevents the worst outcomes.',
          actions: [
            [
              'Every year, lifelong',
              'Echocardiogram; ClinGen allows every 6–12 months.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability', 'prkar1aNichd' ]
            ],
            [
              'After myxoma removal',
              'Echocardiogram every 6 months; myxomas recur in about 10–21%.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd', 'prkar1aActionability' ]
            ],
            [
              'Every year',
              'Urinary free cortisol and serum IGF-1.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability', 'prkar1aNichd' ]
            ],
            [
              'Each yearly visit',
              'Examine for Cushing features (weight gain, striae, proximal weakness, new hypertension or diabetes, low bone density), acromegaly, thyroid nodules, and skin and breast myxomas; ask about neurologic, radicular, or abdominal symptoms.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ]
          ]
        },
        {
          title: 'Order baseline studies',
          decision: 'Repeat for findings or symptoms.',
          actions: [
            [
              'At diagnosis',
              'Thyroid ultrasound. Sources differ on repeats: GeneReviews, yearly from adolescence; NICHD, as needed after baseline; ClinGen, most useful in children and young adults and of questionable value in older adults. Repeat yearly in adolescents and younger adults, as needed later.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability', 'prkar1aNichd' ]
            ],
            [
              'At diagnosis, after puberty',
              'Agree the baseline set with endocrinology; sources differ. NICHD lists diurnal cortisol, a dexamethasone (Liddle) test, adrenal CT, serum growth hormone and prolactin, and MRI of the brain, spine, chest, abdomen, retroperitoneum, or pelvis for psammomatous melanotic schwannoma, then as needed; ClinGen AC1004 lists none of these at baseline.',
              [ 'prkar1aNichd', 'prkar1aActionability' ]
            ],
            [
              'At diagnosis',
              'Transabdominal pelvic ultrasound of the ovaries, then as needed.',
              [ 'prkar1aActionability', 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ]
          ]
        },
        {
          title: 'Refer findings',
          decision: 'Refer on the finding.',
          actions: [
            [
              'Cardiac myxoma',
              'Refer to cardiac surgery for excision before dysfunction, stroke, or embolism; removal is the only preventive measure.',
              [ 'prkar1aActionability', 'prkar1aGeneReviews' ]
            ],
            [
              'Stroke, TIA, embolism, syncope, new murmur, or heart failure',
              'Urgent echocardiogram and cardiology assessment.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability' ]
            ],
            [
              'Raised urinary free cortisol or Cushing features',
              'Refer to endocrinology for diurnal cortisol, dexamethasone testing, and adrenal CT. PPNAD Cushing syndrome is treated by bilateral adrenalectomy.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ],
            [
              'Raised IGF-1 or acromegaly features',
              'Refer to endocrinology for pituitary MRI and an oral glucose tolerance test; transsphenoidal surgery for an adenoma.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ],
            [
              'Thyroid nodule',
              'Evaluate as any nodule with endocrinology; surgery for suspected cancer. Asymptomatic adenomas may need no treatment.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ],
            [
              'Neurologic or radicular symptoms, or an abdominal or paraspinal mass',
              'Targeted MRI (brain, spine, chest, abdomen, retroperitoneum, pelvis) for schwannoma; refer for surgery.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ],
            [
              'Symptomatic skin or breast myxoma, or ovarian lesion',
              'Refer to dermatology, breast surgery, or gynecology.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability' ]
            ]
          ]
        },
        {
          title: 'Test the family, children first',
          decision: 'Surveillance starts in childhood; each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Children',
              'Test early for the familial variant. A carrier child needs echocardiography from early childhood (GeneReviews yearly; NICHD every 6 months before puberty; myxoma has been found as early as age 3 years), plus yearly growth and pubertal assessment, yearly ovarian ultrasound in girls (NICHD), and yearly testicular ultrasound in boys, through a pediatric endocrine or cancer predisposition program.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd', 'prkar1aBertherat' ]
            ],
            [
              'Parents and siblings',
              'Cascade testing with counseling; about 70% of cases are inherited. Untested relatives at 50% risk follow the schedule.',
              [ 'prkar1aGeneReviews' ]
            ],
            [
              'Planning a family',
              'Offer counseling about prenatal and preimplantation testing.',
              [ 'prkar1aGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run yearly echocardiography, testicular ultrasound, and hormone tests here; refer findings.',
      summary: 'Thyroid ultrasound at baseline; agree the adrenal, pituitary, and schwannoma baseline with endocrinology.',
      steps: [
        {
          title: 'Run the yearly schedule',
          decision: 'Lifelong; the echocardiogram prevents the worst outcomes.',
          actions: [
            [
              'Every year, lifelong',
              'Echocardiogram; ClinGen allows every 6–12 months.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability', 'prkar1aNichd' ]
            ],
            [
              'After myxoma removal',
              'Echocardiogram every 6 months; myxomas recur in about 10–21%.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd', 'prkar1aActionability' ]
            ],
            [
              'Every year',
              'Testicular ultrasound for Sertoli cell tumors.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability', 'prkar1aNichd' ]
            ],
            [
              'Every year',
              'Urinary free cortisol and serum IGF-1.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability', 'prkar1aNichd' ]
            ],
            [
              'Each yearly visit',
              'Examine for Cushing and acromegaly features, gynecomastia, testicular masses, thyroid nodules, and skin myxomas; ask about neurologic, radicular, or abdominal symptoms.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ]
          ]
        },
        {
          title: 'Order baseline studies',
          decision: 'Repeat for findings or symptoms.',
          actions: [
            [
              'At diagnosis',
              'Thyroid ultrasound. Sources differ on repeats: GeneReviews, yearly from adolescence; NICHD, as needed after baseline; ClinGen, most useful in children and young adults and of questionable value in older adults. Repeat yearly in adolescents and younger adults, as needed later.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability', 'prkar1aNichd' ]
            ],
            [
              'At diagnosis, after puberty',
              'Agree the baseline set with endocrinology; sources differ. NICHD lists diurnal cortisol, a dexamethasone (Liddle) test, adrenal CT, serum growth hormone and prolactin, and MRI of the brain, spine, chest, abdomen, retroperitoneum, or pelvis for psammomatous melanotic schwannoma, then as needed; ClinGen AC1004 lists none of these at baseline.',
              [ 'prkar1aNichd', 'prkar1aActionability' ]
            ]
          ]
        },
        {
          title: 'Refer findings',
          decision: 'Refer on the finding.',
          actions: [
            [
              'Cardiac myxoma',
              'Refer to cardiac surgery for excision before dysfunction, stroke, or embolism; removal is the only preventive measure.',
              [ 'prkar1aActionability', 'prkar1aGeneReviews' ]
            ],
            [
              'Stroke, TIA, embolism, syncope, new murmur, or heart failure',
              'Urgent echocardiogram and cardiology assessment.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability' ]
            ],
            [
              'Testicular mass or abnormal ultrasound',
              'Refer to urology. Usually benign and often bilateral; orchiectomy mainly for aggressive tumors in boys.',
              [ 'prkar1aGeneReviews', 'prkar1aActionability' ]
            ],
            [
              'Raised urinary free cortisol or Cushing features',
              'Refer to endocrinology for diurnal cortisol, dexamethasone testing, and adrenal CT. PPNAD Cushing syndrome is treated by bilateral adrenalectomy.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ],
            [
              'Raised IGF-1 or acromegaly features',
              'Refer to endocrinology for pituitary MRI and an oral glucose tolerance test; transsphenoidal surgery for an adenoma.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ],
            [
              'Thyroid nodule',
              'Evaluate as any nodule with endocrinology; surgery for suspected cancer.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ],
            [
              'Neurologic or radicular symptoms, or an abdominal or paraspinal mass',
              'Targeted MRI (brain, spine, chest, abdomen, retroperitoneum, pelvis) for schwannoma; refer for surgery.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd' ]
            ]
          ]
        },
        {
          title: 'Test the family, children first',
          decision: 'Surveillance starts in childhood; each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Children',
              'Test early for the familial variant. A carrier child needs echocardiography from early childhood (GeneReviews yearly; NICHD every 6 months before puberty; myxoma has been found as early as age 3 years), plus yearly growth and pubertal assessment, yearly ovarian ultrasound in girls (NICHD), and yearly testicular ultrasound in boys, through a pediatric endocrine or cancer predisposition program.',
              [ 'prkar1aGeneReviews', 'prkar1aNichd', 'prkar1aBertherat' ]
            ],
            [
              'Parents and siblings',
              'Cascade testing with counseling; about 70% of cases are inherited. Untested relatives at 50% risk follow the schedule.',
              [ 'prkar1aGeneReviews' ]
            ],
            [
              'Planning a family',
              'Offer counseling about prenatal and preimplantation testing.',
              [ 'prkar1aGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No routine screening for osteochondromyxoma or pancreatic and liver tumors; image for symptoms or findings. For schwannoma, sources differ: NICHD lists a baseline MRI, repeated for neurologic signs; ClinGen AC1004 does not.',
    sources: [ 'prkar1aActionability', 'prkar1aGeneReviews', 'prkar1aNichd' ]
  },
  otherGuidance: null,
  closingNote: 'After myxoma resection or treated Cushing syndrome, set echocardiogram and hormone intervals with the treating cardiologist and endocrinologist.',
  details: [
    {
      title: 'Severity',
      text: 'Estimated life expectancy 50 years, though most live a normal lifespan. Deaths come from myxoma complications (embolism, cardiomyopathy, arrhythmia, surgery), metastatic or intracranial schwannoma, thyroid carcinoma, and metastatic pancreatic or testicular tumors. Long-term survival after myxoma resection is 81–96%.',
      sources: [ 'prkar1aActionability' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive, autosomal dominant (December 2018). PRKAR1A variants are found in about 70% of people with Carney complex and 80% of those with Cushing syndrome. Median age at diagnosis 20 years.',
      sources: [ 'prkar1aClingen', 'prkar1aActionability', 'prkar1aGeneReviews' ]
    },
    {
      title: 'Genotype and phenotype',
      text: 'Most variants (63 of 80) cause nonsense-mediated decay and produce no protein; 82% of carriers had one, with milder disease. Exonic variants associate more with acromegaly, myxomas, lentigines, and schwannomas; c.491_492delTG with lentigines, cardiac myxomas, and thyroid tumors. These do not change the schedule.',
      sources: [ 'prkar1aBertherat' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. No biallelic PRKAR1A condition is described; refer to clinical genetics.',
    sources: [ 'prkar1aGeneReviews' ]
  },
  notes: [
    'The schedule follows the GeneReviews chapter on Carney complex (Stratakis), read as its Europe PMC abstract because NCBI Bookshelf showed a bot check; the Europe PMC record is dated September 2023. It is checked against ClinGen adult actionability report AC1004 (version 1.0.4, literature search August 2019), which summarizes the Stratakis and Bertherat surveillance recommendations, and the NICHD patient page (reviewed July 2022). The sources differ on thyroid ultrasound and on echocardiography every 6 or 12 months; the plan states both. No NCCN guidance covers Carney complex.',
    'Read in abstract only: the 2025 AACR pediatric surveillance update covering Carney complex (Wasserman et al.), whose full text returned an access error, and Kamilaris 2019. The Bertherat 2009 cohort was read in full text.',
    'Frequencies are cross-sectional in carriers from families with diagnosed disease, not lifetime or remaining risk at the patient’s current age. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'prkar1aGeneReviews', 'prkar1aActionability', 'prkar1aNichd', 'prkar1aWasserman', 'prkar1aBertherat' ],
  sources: {
    prkar1aGeneReviews: {
      title: 'Carney complex',
      label: 'GeneReviews · Carney complex',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1286/',
      type: 'Clinical reference',
      note: 'Stratakis. Read as the Europe PMC abstract (record dated September 2023), which includes the surveillance summary. PPNAD about 25%, Sertoli cell tumors in one third of boys and most adult men, thyroid nodules up to 75%, acromegaly about 10% of adults, schwannoma about 10%; yearly echocardiography from childhood and twice yearly after myxoma excision; yearly urinary free cortisol, IGF-1, and thyroid ultrasound from adolescence; yearly testicular ultrasound; ovarian ultrasound as needed; MRI for schwannoma as needed; testing of relatives.'
    },
    prkar1aActionability: {
      title: 'Carney complex: adult actionability summary (AC1004)',
      label: 'ClinGen · Carney complex actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC1004',
      type: 'Evidence summary',
      note: 'Version 1.0.4, literature search August 2019. Penetrance above 95% by age 50 years; feature ranges; myxoma recurrence 10–21%; life expectancy about 50 years; echocardiography every 6–12 months, yearly testicular ultrasound, urinary free cortisol, and IGF-1 after puberty; thyroid and ovarian ultrasound at initial evaluation; myxoma removal as the only preventive measure.'
    },
    prkar1aBertherat: {
      title: 'Mutations in regulatory subunit type 1A of cyclic adenosine 5′-monophosphate-dependent protein kinase (PRKAR1A): phenotype analysis in 353 patients and 80 different genotypes',
      label: 'Bertherat et al. · JCEM 2009',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2690418/',
      type: 'Multicenter cohort study',
      note: 'Full text read. 258 carriers: lentigines 78%, PPNAD 58%, cardiac myxoma 36%, thyroid tumors 28%, skin myxoma 25%, acromegaly 12%, schwannoma 10%, Sertoli cell tumor 49% of men, ovarian lesions 16% and breast myxoma 24% of women; PPNAD in more than 70% of female carriers by age 40 years; genotype-phenotype correlations. The text gives 132 males in the cohort and the figure legend 152.'
    },
    prkar1aNichd: {
      title: 'How is Carney complex treated?',
      label: 'NICHD · Carney complex',
      url: 'https://www.nichd.nih.gov/health/topics/carneycomplex/conditioninfo/treated',
      type: 'Government patient information',
      note: 'Reviewed July 2022. Before puberty: echocardiogram every 6 months, yearly growth, pubertal staging and hormone tests, yearly testicular or ovarian ultrasound. After puberty: yearly echocardiogram (more often after myxoma surgery), testicular ultrasound, urinary free cortisol, and IGF-1; baseline then as-needed thyroid and ovarian ultrasound, diurnal cortisol, dexamethasone test, and adrenal CT; pituitary MRI and glucose tolerance test as needed; MRI for schwannoma at baseline and with neurologic signs.'
    },
    prkar1aWasserman: {
      title: 'Updated recommendations for pediatric surveillance in hereditary endocrine neoplasia syndromes: multiple endocrine neoplasias, hyperparathyroidism-jaw tumor syndrome, and Carney complex',
      label: 'Wasserman et al. · Clin Cancer Res 2025',
      url: 'https://doi.org/10.1158/1078-0432.CCR-24-3860',
      type: 'AACR pediatric surveillance consensus',
      note: 'Abstract read; full text returned an access error. Updates the 2017 AACR childhood surveillance recommendations for Carney complex and the multiple endocrine neoplasias; the abstract gives no Carney complex schedule, so no plan item rests on it.'
    },
    prkar1aKamilaris: {
      title: 'Carney complex',
      label: 'Kamilaris et al. · Exp Clin Endocrinol Diabetes 2019',
      url: 'https://doi.org/10.1055/a-0753-4943',
      type: 'Narrative review',
      note: 'Abstract read. Inactivating PRKAR1A defects; endocrine and non-endocrine tumors; predisposition to adrenal, pancreatic, and liver malignancies.'
    },
    prkar1aClingen: {
      title: 'PRKAR1A and Carney complex type 1: gene-disease validity',
      label: 'ClinGen · PRKAR1A gene validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_fc16b2a9-c8dc-4a04-a029-2f6af049404d-2018-12-21T154044.801Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Hereditary Cancer GCEP, December 21, 2018 (checked in the ClinGen download, October 2026).'
    }
  }
};
