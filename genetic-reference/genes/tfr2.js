// TFR2, biallelic (hemochromatosis type 3, TFR2-related hemochromatosis).
// One copy is a carrier state; covered in "If one copy is affected".
// TFR2 disease is very rare outside parts of Asia: the only TFR2-specific frequency verified is hypogonadism (26%, pooled case reports).
export default {
  symbol: 'TFR2',
  meta: {
    full: 'transferrin receptor 2',
    sub: 'TFR2 hemochromatosis',
    tags: 'Iron overload Hemochromatosis type 3 TFR2-related hemochromatosis transferrin receptor hepcidin ferritin transferrin saturation phlebotomy cirrhosis liver fibrosis liver cancer diabetes arthropathy hypogonadism cardiomyopathy autosomal recessive carrier Asia'
  },
  genotype: 'Biallelic',
  summary: 'Biallelic TFR2 variants load iron earlier than HFE hemochromatosis, usually evident in the third decade, with severity between HFE and juvenile disease. Phlebotomy to target prevents complications; assess the heart at a lower threshold than in HFE disease.',
  table: {
    caption: 'Iron overload and organ involvement',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'cases', label: 'Reported in published biallelic cases (%)' } ],
    rows: [
      {
        id: 'biochemical',
        name: 'Biochemical iron overload',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'liver',
        name: 'Liver fibrosis or cirrhosis',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'arthropathy',
        name: 'Arthropathy',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'diabetes',
        name: 'Diabetes',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'hypogonadism',
        name: 'Hypogonadism',
        women: { cases: '26% (published case reports)', preliminary: true },
        men: { cases: '26% (published case reports)', preliminary: true }
      },
      {
        id: 'cardiomyopathy',
        name: 'Cardiomyopathy',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'liver-cancer',
        name: 'Primary liver cancer',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      }
    ],
    note: 'All rows pool both sexes. The hypogonadism figure comes from pooled published case reports (Sandhu 2018, 46 TFR2 cases); TFR2-specific frequencies for the other outcomes are not established. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Known from case reports and family series; in a pooled analysis of 46 TFR2 cases, onset and severity fell between HFE and juvenile disease. Possibly the leading genetic cause of hemochromatosis in the Asia-Pacific region.'
    ],
    sections: [
      {
        title: 'Biochemical iron overload',
        rows: [
          {
            label: 'Women',
            text: 'Most present with symptoms in the third decade; others as young adults with abnormal iron studies or older adults with organ involvement.'
          },
          {
            label: 'Men',
            text: 'Most present with symptoms in the third decade; others as young adults with abnormal iron studies or older adults with organ involvement.'
          }
        ],
        sources: [ 'tfr2GeneReviews', 'ironReferral', 'tfr2Sandhu' ]
      },
      {
        title: 'Liver fibrosis or cirrhosis',
        rows: [
          { label: 'Women', text: 'Hepatomegaly and cirrhosis are reported presentations.' },
          { label: 'Men', text: 'Hepatomegaly and cirrhosis are reported presentations.' }
        ],
        sources: [ 'tfr2GeneReviews' ]
      },
      {
        title: 'Arthropathy',
        rows: [
          { label: 'Women', text: 'Arthritis, arthralgia, and arthropathy are reported presentations.' },
          { label: 'Men', text: 'Arthritis, arthralgia, and arthropathy are reported presentations.' }
        ],
        sources: [ 'tfr2GeneReviews' ]
      },
      {
        title: 'Diabetes',
        rows: [
          { label: 'Women', text: 'A reported sign of organ involvement.' },
          { label: 'Men', text: 'A reported sign of organ involvement.' }
        ],
        sources: [ 'tfr2GeneReviews' ]
      },
      {
        title: 'Hypogonadism',
        rows: [
          {
            label: 'Women',
            text: '26% of published TFR2 cases (46 cases pooled from case reports; number with hypogonadism data not reported), against 70% in juvenile hemochromatosis and 14% in HFE probands; the differences held after adjustment for age, sex, and ferritin. Low bone mass is a recognized consequence.'
          },
          {
            label: 'Men',
            text: '26% of published TFR2 cases (46 cases pooled from case reports; number with hypogonadism data not reported), against 70% in juvenile hemochromatosis and 14% in HFE probands; the differences held after adjustment for age, sex, and ferritin. Low bone mass is a recognized consequence.'
          }
        ],
        sources: [ 'tfr2Reproduction', 'tfr2Sandhu', 'tfr2GeneReviews' ]
      },
      {
        title: 'Cardiomyopathy',
        rows: [
          { label: 'Women', text: 'A reported sign of organ involvement.' },
          { label: 'Men', text: 'A reported sign of organ involvement.' }
        ],
        sources: [ 'tfr2GeneReviews', 'tfr2Easl' ]
      },
      {
        title: 'Primary liver cancer',
        rows: [
          { label: 'Women', text: 'Risk follows cirrhosis, as in other hemochromatosis.' },
          { label: 'Men', text: 'Risk follows cirrhosis, as in other hemochromatosis.' }
        ],
        sources: [ 'tfr2GeneReviews', 'tfr2Easl' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run phlebotomy here; refer heart early and liver when triggered.',
      summary: 'Treat confirmed overload to target for life.',
      steps: [
        {
          title: 'Confirm two affected copies',
          decision: 'Confirm before applying this plan.',
          actions: [
            [
              'Variant report',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance (If one copy is affected) and treat any iron overload on its measured phenotype.',
              [ 'tfr2GeneReviews', 'tfr2Bioiron' ]
            ]
          ]
        },
        {
          title: 'Establish iron status now',
          decision: 'Read ferritin with transferrin saturation, alcohol, liver tests, and inflammation.',
          actions: [
            [
              'At diagnosis',
              'Check morning transferrin saturation (%), serum ferritin (µg/L), full blood count, ALT, and AST; record alcohol intake. Do not measure hepcidin.',
              [ 'tfr2Easl', 'ironReferral' ]
            ],
            [
              'Transferrin saturation above 45% (BIOIRON) and ferritin above 200 µg/L',
              'Confirm and grade with liver MRI iron quantification (R2* or T2*); confirmed overload with this genotype is enough to start phlebotomy.',
              [ 'tfr2Easl', 'tfr2Bioiron' ]
            ],
            [
              'Iron studies normal',
              'Do not start phlebotomy. No TFR2-specific interval; repeat transferrin saturation and ferritin every year, extrapolated from BSH advice for HFE homozygotes without iron loading.',
              [ 'ironReferral' ]
            ],
            [
              'Raised ferritin with normal transferrin saturation, alcohol excess, fatty liver, or inflammation',
              'Address the cofactor; confirm iron loading by MRI.',
              [ 'tfr2Easl' ]
            ],
            [
              'Confirmed iron overload',
              'Discuss the plan and variant interpretation with an iron-disorders specialist.',
              [ 'tfr2Easl', 'tfr2Apasl' ]
            ]
          ]
        },
        {
          title: 'Run lifelong phlebotomy to target',
          decision: 'Order through a blood centre or phlebotomy service.',
          actions: [
            [
              'Iron overload confirmed',
              'Remove 400–500 mL weekly, or every 2 weeks for tolerance. Check hemoglobin before each session: reduce frequency below 12 g/dL, pause below 11 g/dL.',
              [ 'tfr2Easl', 'ironReferral' ]
            ],
            [
              'During induction',
              'Check ferritin every 4 sessions until below 200 µg/L, then every 1–2 sessions. Stop induction at about 50 µg/L, not lower.',
              [ 'tfr2Easl' ]
            ],
            [
              'Maintenance',
              'Keep ferritin 50–100 µg/L (EASL; GeneReviews: 50 µg/L or lower) and transferrin saturation below 50%. Check iron, transferrin saturation, and ferritin every 6–12 months for life.',
              [ 'tfr2Easl', 'tfr2GeneReviews' ]
            ],
            [
              'All patients',
              'Avoid iron and vitamin C supplements, excess alcohol, and uncooked seafood. Diet does not replace phlebotomy.',
              [ 'tfr2GeneReviews', 'tfr2Easl' ]
            ],
            [ 'Not immune to hepatitis A or B', 'Vaccinate.', [ 'tfr2GeneReviews' ] ]
          ]
        },
        {
          title: 'Assess heart and endocrine organs',
          decision: 'More common than in HFE disease; cardiology and endocrinology treat.',
          actions: [
            [
              'At diagnosis',
              'ECG and echocardiography, with a low threshold for cardiac MRI.',
              [ 'tfr2Easl' ]
            ],
            [
              'At diagnosis',
              'Ask about joint, sexual, and menstrual symptoms; check HbA1c or fasting glucose; consider bone density testing, particularly with hypogonadism.',
              [ 'tfr2Easl', 'tfr2Reproduction' ]
            ],
            [
              'Severe iron overload, abnormal ECG or echocardiogram, palpitations, breathlessness, or heart failure',
              'Refer to cardiology for cardiac MRI with myocardial iron quantification. Do not delay iron removal.',
              [ 'tfr2Easl' ]
            ],
            [
              'Loss of libido, amenorrhea, diabetes, or osteoporosis',
              'Treat by standard care; refer to endocrinology for suspected hypogonadism (hormone replacement; gonadotropins for fertility).',
              [ 'tfr2Easl', 'tfr2GeneReviews' ]
            ],
            [
              'Phlebotomy not tolerated or anemia',
              'Refer to hematology for erythrocytapheresis or chelation; chelation is second-line, prescribed only by experienced clinicians.',
              [ 'tfr2GeneReviews', 'tfr2Easl', 'tfr2Acg' ]
            ]
          ]
        },
        {
          title: 'Stage the liver',
          decision: 'Assess fibrosis non-invasively at diagnosis; fibrosis stage decides liver cancer surveillance, which hepatology owns.',
          actions: [
            [
              'At diagnosis, all patients',
              'Assess fibrosis non-invasively with transient elastography (FIB-4 if unavailable, though less validated in hemochromatosis). Liver stiffness of 6.4 kPa or less rules out advanced fibrosis.',
              [ 'tfr2Easl' ]
            ],
            [
              'Ferritin below 1000 µg/L, normal ALT and AST, no hepatomegaly',
              'Advanced fibrosis very unlikely, especially with liver stiffness of 6.4 kPa or less. Do not refer for iron loading alone.',
              [ 'tfr2Easl', 'tfr2Acg' ]
            ],
            [
              'Ferritin above 1000 µg/L, ALT or AST above normal, hepatomegaly, or liver stiffness above 6.4 kPa',
              'Refer to hepatology for fibrosis staging and exclusion of cirrhosis.',
              [ 'ironReferral', 'tfr2Easl' ]
            ],
            [
              'Cirrhosis',
              'Hepatology arranges liver ultrasound every 6 months, with or without alpha-fetoprotein, continued after iron depletion, and manages varices and other complications.',
              [ 'tfr2Easl', 'tfr2GeneReviews', 'ironReferral' ]
            ],
            [
              'Advanced fibrosis (F3) without cirrhosis',
              'EASL suggests the same 6-monthly surveillance; hepatology decides.',
              [ 'tfr2Easl' ]
            ]
          ]
        },
        {
          title: 'Refer joints, pregnancy, and relatives',
          decision: 'Test siblings early so treatment starts before organ damage.',
          actions: [
            [
              'Joint pain',
              'Treat arthropathy with analgesics, NSAIDs, physiotherapy, and joint replacement when needed; it does not reliably respond to phlebotomy.',
              [ 'tfr2GeneReviews', 'tfr2Easl' ]
            ],
            [
              'Planning pregnancy',
              'Avoid iron deficiency before conception. Phlebotomy can usually pause during pregnancy when overload is mild to moderate.',
              [ 'tfr2Easl', 'tfr2GeneReviews' ]
            ],
            [
              'Siblings',
              '25% chance of the same genotype. Offer targeted TFR2 testing with transferrin saturation and ferritin. GeneReviews includes younger siblings; EASL addresses adult first-degree relatives, siblings first.',
              [ 'tfr2GeneReviews', 'tfr2Easl' ]
            ],
            [
              'Partner and children',
              'Children are carriers. Offer partner carrier testing; if the partner carries a TFR2 variant, each child has a 50% chance of being affected.',
              [ 'tfr2GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run phlebotomy here; refer heart early and liver when triggered.',
      summary: 'Treat confirmed overload to target for life.',
      steps: [
        {
          title: 'Confirm two affected copies',
          decision: 'Confirm before applying this plan.',
          actions: [
            [
              'Variant report',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance (If one copy is affected) and treat any iron overload on its measured phenotype.',
              [ 'tfr2GeneReviews', 'tfr2Bioiron' ]
            ]
          ]
        },
        {
          title: 'Establish iron status now',
          decision: 'Read ferritin with transferrin saturation, alcohol, liver tests, and inflammation.',
          actions: [
            [
              'At diagnosis',
              'Check morning transferrin saturation (%), serum ferritin (µg/L), full blood count, ALT, and AST; record alcohol intake. Do not measure hepcidin.',
              [ 'tfr2Easl', 'ironReferral' ]
            ],
            [
              'Transferrin saturation above 45% (BIOIRON; EASL uses above 50%) and ferritin above 300 µg/L',
              'Confirm and grade with liver MRI iron quantification (R2* or T2*); confirmed overload with this genotype is enough to start phlebotomy.',
              [ 'tfr2Easl', 'tfr2Bioiron' ]
            ],
            [
              'Iron studies normal',
              'Do not start phlebotomy. No TFR2-specific interval; repeat transferrin saturation and ferritin every year, extrapolated from BSH advice for HFE homozygotes without iron loading.',
              [ 'ironReferral' ]
            ],
            [
              'Raised ferritin with normal transferrin saturation, alcohol excess, fatty liver, or inflammation',
              'Address the cofactor; confirm iron loading by MRI.',
              [ 'tfr2Easl' ]
            ],
            [
              'Confirmed iron overload',
              'Discuss the plan and variant interpretation with an iron-disorders specialist.',
              [ 'tfr2Easl', 'tfr2Apasl' ]
            ]
          ]
        },
        {
          title: 'Run lifelong phlebotomy to target',
          decision: 'Order through a blood centre or phlebotomy service.',
          actions: [
            [
              'Iron overload confirmed',
              'Remove 400–500 mL weekly, or every 2 weeks for tolerance. Check hemoglobin before each session: reduce frequency below 12 g/dL, pause below 11 g/dL.',
              [ 'tfr2Easl', 'ironReferral' ]
            ],
            [
              'During induction',
              'Check ferritin every 4 sessions until below 200 µg/L, then every 1–2 sessions. Stop induction at about 50 µg/L, not lower.',
              [ 'tfr2Easl' ]
            ],
            [
              'Maintenance',
              'Keep ferritin 50–100 µg/L (EASL; GeneReviews: 50 µg/L or lower) and transferrin saturation below 50%. Check iron, transferrin saturation, and ferritin every 6–12 months for life.',
              [ 'tfr2Easl', 'tfr2GeneReviews' ]
            ],
            [
              'All patients',
              'Avoid iron and vitamin C supplements, excess alcohol, and uncooked seafood. Diet does not replace phlebotomy.',
              [ 'tfr2GeneReviews', 'tfr2Easl' ]
            ],
            [ 'Not immune to hepatitis A or B', 'Vaccinate.', [ 'tfr2GeneReviews' ] ]
          ]
        },
        {
          title: 'Assess heart and endocrine organs',
          decision: 'More common than in HFE disease; cardiology and endocrinology treat.',
          actions: [
            [
              'At diagnosis',
              'ECG and echocardiography, with a low threshold for cardiac MRI.',
              [ 'tfr2Easl' ]
            ],
            [
              'At diagnosis',
              'Ask about joint and sexual symptoms; check HbA1c or fasting glucose; consider bone density testing, particularly with hypogonadism.',
              [ 'tfr2Easl', 'tfr2Reproduction' ]
            ],
            [
              'Severe iron overload, abnormal ECG or echocardiogram, palpitations, breathlessness, or heart failure',
              'Refer to cardiology for cardiac MRI with myocardial iron quantification. Do not delay iron removal.',
              [ 'tfr2Easl' ]
            ],
            [
              'Erectile dysfunction, loss of libido, diabetes, or osteoporosis',
              'Treat by standard care; refer to endocrinology for suspected hypogonadism (hormone replacement; gonadotropins for fertility).',
              [ 'tfr2Easl', 'tfr2GeneReviews' ]
            ],
            [
              'Phlebotomy not tolerated or anemia',
              'Refer to hematology for erythrocytapheresis or chelation; chelation is second-line, prescribed only by experienced clinicians.',
              [ 'tfr2GeneReviews', 'tfr2Easl', 'tfr2Acg' ]
            ]
          ]
        },
        {
          title: 'Stage the liver',
          decision: 'Assess fibrosis non-invasively at diagnosis; fibrosis stage decides liver cancer surveillance, which hepatology owns.',
          actions: [
            [
              'At diagnosis, all patients',
              'Assess fibrosis non-invasively with transient elastography (FIB-4 if unavailable, though less validated in hemochromatosis). Liver stiffness of 6.4 kPa or less rules out advanced fibrosis.',
              [ 'tfr2Easl' ]
            ],
            [
              'Ferritin below 1000 µg/L, normal ALT and AST, no hepatomegaly',
              'Advanced fibrosis very unlikely, especially with liver stiffness of 6.4 kPa or less. Do not refer for iron loading alone.',
              [ 'tfr2Easl', 'tfr2Acg' ]
            ],
            [
              'Ferritin above 1000 µg/L, ALT or AST above normal, hepatomegaly, or liver stiffness above 6.4 kPa',
              'Refer to hepatology for fibrosis staging and exclusion of cirrhosis.',
              [ 'ironReferral', 'tfr2Easl' ]
            ],
            [
              'Cirrhosis',
              'Hepatology arranges liver ultrasound every 6 months, with or without alpha-fetoprotein, continued after iron depletion, and manages varices and other complications.',
              [ 'tfr2Easl', 'tfr2GeneReviews', 'ironReferral' ]
            ],
            [
              'Advanced fibrosis (F3) without cirrhosis',
              'EASL suggests the same 6-monthly surveillance; hepatology decides.',
              [ 'tfr2Easl' ]
            ]
          ]
        },
        {
          title: 'Refer joints and relatives',
          decision: 'Test siblings early so treatment starts before organ damage.',
          actions: [
            [
              'Joint pain',
              'Treat arthropathy with analgesics, NSAIDs, physiotherapy, and joint replacement when needed; it does not reliably respond to phlebotomy.',
              [ 'tfr2GeneReviews', 'tfr2Easl' ]
            ],
            [
              'Siblings',
              '25% chance of the same genotype. Offer targeted TFR2 testing with transferrin saturation and ferritin. GeneReviews includes younger siblings; EASL addresses adult first-degree relatives, siblings first.',
              [ 'tfr2GeneReviews', 'tfr2Easl' ]
            ],
            [
              'Partner and children',
              'Children are carriers. Offer partner carrier testing; if the partner carries a TFR2 variant, each child has a 50% chance of being affected.',
              [ 'tfr2GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No screening interval for hypogonadism, diabetes, osteoporosis, or cardiomyopathy; evaluate at diagnosis and with symptoms.',
    sources: [ 'tfr2Easl', 'tfr2GeneReviews' ]
  },
  otherGuidance: null,
  closingNote: 'If another clinician already treats the iron overload, align on ferritin target, cardiac assessment, and liver stage rather than repeating the workup.',
  details: [
    {
      title: 'Severity',
      text: 'Fatigue, abdominal pain, hepatomegaly, joint pain, and skin pigmentation in the third decade; cirrhosis, diabetes, hypogonadism, and cardiomyopathy in older adults.',
      sources: [ 'tfr2GeneReviews' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for hemochromatosis type 3, autosomal recessive (August 22, 2025). BIOIRON groups it with HJV, HAMP, and gain-of-function SLC40A1 as non-HFE hemochromatosis.',
      sources: [ 'tfr2Clingen', 'tfr2Bioiron', 'tfr2Easl' ]
    },
    {
      title: 'Treatment if liver disease develops',
      text: 'Endoscopic variceal surveillance, non-selective beta-blockers, and ascites management, as for other causes.',
      sources: [ 'tfr2GeneReviews', 'tfr2Easl' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'A carrier state; no guideline recommends monitoring or treatment. Digenic disease (HFE C282Y with one TFR2, HJV, or HAMP variant) is recognized but needs strict proof of pathogenicity. Check iron studies under usual care; refer to an iron-disorders specialist if transferrin saturation and ferritin are raised or the patient also carries HFE C282Y. If a partner also carries a TFR2 variant, each child has a 25% chance of disease.',
    sources: [ 'tfr2Bioiron', 'tfr2Easl', 'tfr2GeneReviews' ]
  },
  notes: [
    'Only the hypogonadism frequency (26%, from Sandhu 2018 as cited in a 2026 review) could be verified for TFR2; every other table cell says Not established. That reflects missing data, not low risk. Sandhu 2018 full text (publisher returned 403) was not available to fill the other rows.',
    'Guidance follows EASL 2022 for diagnosis, cardiac evaluation, phlebotomy targets, and liver staging, with GeneReviews (TFR2-Related Hemochromatosis, De Gobbi and Roetto, revised December 2023) and BSH 2018 for the hepatology referral threshold. They differ: GeneReviews aims for ferritin of 50 µg/L or lower in maintenance where EASL allows 50–100 µg/L; BSH aims for 20–30 µg/L during induction and below 50 µg/L in maintenance; GeneReviews tests younger siblings while EASL addresses adult first-degree relatives. These are not merged into one schedule.',
    'Read secondhand or in part: GeneReviews was read as its Europe PMC summary because NCBI Bookshelf showed a bot check. Sandhu et al. (2018) and ACG 2019 were read as abstracts only; ACG addresses HFE disease and is cited here only for the ferritin threshold for fibrosis risk and second-line chelation, which it states for hemochromatosis generally. The 26% hypogonadism figure was read in a 2026 review, not in the original paper. BIOIRON (2022) and APASL (2023) were read in full text as served by PMC, which truncated the end of each article.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tfr2Easl', 'tfr2GeneReviews', 'ironReferral', 'tfr2Sandhu', 'tfr2Acg', 'tfr2Reproduction' ],
  sources: {
    tfr2Easl: {
      title: 'EASL Clinical Practice Guidelines on haemochromatosis',
      label: 'EASL · Haemochromatosis 2022',
      url: 'https://easl.eu/wp-content/uploads/2022/06/PIIS01688278220021121.pdf',
      type: 'European clinical practice guideline',
      note: 'J Hepatol 2022;77:479–502. TFR2 disease intermediate between HFE and HJV disease, with a lower threshold for echocardiography or cardiac MRI; diagnostic thresholds and MRI iron quantification; phlebotomy targets of 50 µg/L (induction) and 50–100 µg/L (maintenance); fibrosis staging (ferritin above 1000 µg/L; elastography of 6.4 kPa or less rules out advanced fibrosis); liver cancer surveillance; testing of adult first-degree relatives.'
    },
    tfr2GeneReviews: {
      title: 'TFR2-Related Hemochromatosis',
      label: 'GeneReviews · De Gobbi, Roetto 2023',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1349/',
      type: 'Clinical reference',
      note: 'Earlier onset than HFE disease, most presenting in the third decade; phlebotomy to ferritin 50 µg/L or lower and transferrin saturation below 50%; chelation with anemia; hepatitis vaccination; surveillance every 6–12 months and liver cancer surveillance with cirrhosis; testing of older and younger siblings; pausing phlebotomy in pregnancy. Read as the Europe PMC summary.'
    },
    tfr2Sandhu: {
      title: 'Phenotypic analysis of hemochromatosis subtypes reveals variations in severity of iron overload and clinical disease',
      label: 'Sandhu et al. · Blood 2018',
      url: 'https://doi.org/10.1182/blood-2018-02-830562',
      type: 'Systematic review of case reports',
      note: '156 non-HFE cases (46 TFR2) compared with 984 HFE C282Y homozygotes: TFR2 disease intermediate in onset and severity. Read as abstract.'
    },
    tfr2Bioiron: {
      title: 'Hemochromatosis classification: update and recommendations by the BIOIRON Society',
      label: 'Girelli et al. · Blood 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11022970/',
      type: 'International consensus',
      note: 'Classifies TFR2 disease as non-HFE hemochromatosis, clinically similar to HFE disease with earlier onset; a non-HFE diagnosis with MRI-confirmed overload is enough to start phlebotomy outside specialist centres; criteria for digenic inheritance.'
    },
    tfr2Apasl: {
      title: 'Clinical practice guidelines on hemochromatosis: Asian Pacific Association for the Study of the Liver',
      label: 'APASL · Hemochromatosis 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10224841/',
      type: 'Asia-Pacific clinical practice guideline',
      note: 'Hepatol Int 2023. TFR2 variants may be the leading cause of hemochromatosis in the Asia-Pacific region; unexplained proven iron overload should be evaluated by a specialist in iron disorders (strong).'
    },
    tfr2Acg: {
      title: 'ACG Clinical Guideline: Hereditary Hemochromatosis',
      label: 'ACG · Hemochromatosis 2019',
      url: 'https://doi.org/10.14309/ajg.0000000000000315',
      type: 'US clinical guideline',
      note: 'Am J Gastroenterol 2019;114:1202–1218. Ferritin below 1000 µg/L at diagnosis identifies low risk of advanced fibrosis; phlebotomy is the mainstay and chelation may have a role in selected patients. Read as abstract.'
    },
    tfr2Reproduction: {
      title: 'Iron overload disorders in adults: a comprehensive review of gonadal function, reproductive, and sexual health',
      label: 'Hum Reprod Update · 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13538717/',
      type: 'Narrative review',
      note: 'Cites hypogonadism in 26% of TFR2 cases from Sandhu et al.; denominator not given.'
    },
    tfr2Clingen: {
      title: 'ClinGen gene-disease validity: TFR2 and hemochromatosis type 3',
      label: 'ClinGen · Definitive AR 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_2f0c700b-3f93-465d-8a23-7c4cf6d4afde-2025-08-22T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal recessive, General Inborn Errors of Metabolism Gene Curation Expert Panel, August 22, 2025.'
    }
  }
};
