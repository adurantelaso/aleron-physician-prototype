// TP53 (Li-Fraumeni syndrome, heritable TP53-related cancer syndrome), heterozygous. Built to the ATM content standard.
// Two absolute-risk columns: by age 70 years (NCI cohort and Fortuno 2024 for breast) and by age 60 years
// (Fortuno 2024, which estimated non-core cancers only to that age). Odds and hazard ratios are in the details.
export default {
  symbol: 'TP53',
  genotype: 'Heterozygous',
  meta: {
    full: 'tumor protein p53',
    sub: 'Li-Fraumeni syndrome',
    tags: 'Li-Fraumeni LFS heritable TP53-related cancer syndrome Toronto protocol whole-body MRI breast cancer sarcoma osteosarcoma brain tumor glioma adrenocortical carcinoma leukemia choroid plexus clonal hematopoiesis mosaicism radiation'
  },
  summary: 'A TP53 variant causes Li-Fraumeni syndrome, with very high cancer risk from childhood: breast cancer in about 71% of women by age 70 years in an ascertainment-adjusted study and about 85% by 60 years in the NCI family cohort, plus sarcomas, brain tumors, adrenocortical carcinoma, and leukemia. Standard care is annual whole-body, brain, and breast MRI (Toronto protocol) with minimal radiation.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'risk70', label: 'Risk by age 70 years (%)' },
      { key: 'risk60', label: 'Risk by age 60 years (%)' }
    ],
    rows: [
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk70: '71%', risk60: 'About 85% (NCI family cohort)' },
        men: { risk70: 'Not established', risk60: 'Not established', preliminary: true }
      },
      {
        id: 'soft-tissue-sarcoma',
        name: 'Soft tissue sarcoma',
        women: { risk70: '15%', risk60: 'Not available' },
        men: { risk70: '22%', risk60: 'Not available' }
      },
      {
        id: 'bone-sarcoma',
        name: 'Bone sarcoma (osteosarcoma)',
        women: { risk70: '5%', risk60: 'Not available' },
        men: { risk70: '11%', risk60: 'Not available' }
      },
      {
        id: 'brain',
        name: 'Brain tumor',
        women: { risk70: '6%', risk60: 'Not available' },
        men: { risk70: '19%', risk60: 'Not available' }
      },
      {
        id: 'adrenocortical',
        name: 'Adrenocortical carcinoma',
        women: { risk70: 'Not available', risk60: 'Not available' },
        men: { risk70: 'Not available', risk60: 'Not available' }
      },
      {
        id: 'leukemia',
        name: 'Leukemia',
        women: { risk70: 'Not available', risk60: 'Not established' },
        men: { risk70: 'Not available', risk60: '2%' }
      },
      { id: 'prostate', name: 'Prostate cancer', women: null, men: { risk70: 'Not available', risk60: '22%' } },
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk70: 'Not available', risk60: 'Not established', preliminary: true },
        men: { risk70: 'Not available', risk60: '12%', preliminary: true }
      },
      {
        id: 'lung',
        name: 'Lung cancer',
        women: { risk70: 'Not available', risk60: '7%' },
        men: { risk70: 'Not available', risk60: '9%' }
      },
      {
        id: 'melanoma',
        name: 'Melanoma',
        women: { risk70: 'Not available', risk60: '8%' },
        men: { risk70: 'Not available', risk60: 'Not established', preliminary: true }
      },
      {
        id: 'ovarian',
        name: 'Ovarian cancer',
        women: { risk70: 'Not available', risk60: '6%', preliminary: true },
        men: null
      },
      {
        id: 'gastric',
        name: 'Gastric cancer',
        women: { risk70: 'Not available', risk60: 'Not established', preliminary: true },
        men: { risk70: 'Not available', risk60: '4%', preliminary: true }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk70: 'Not available', risk60: 'Not established' },
        men: { risk70: 'Not available', risk60: '4%' }
      }
    ],
    note: 'Both columns count each cancer only as a first cancer, which understates cancer-specific risk, except breast by age 60 years. By age 70 years: NCI LFS family cohort, except breast (ascertainment-adjusted study). By age 60 years: the adjusted study, except breast (NCI family cohort, any breast cancer). † Preliminary or debated.'
  },
  riskDetails: {
    notes: [
      'The NCI cohort (286 carriers, 107 families meeting LFS criteria) likely overstates risk for carriers without that family history, while its age-70 figures count each cancer only as a first cancer; Fortuno 2024 (146 families, 4,028 individuals) adjusts for ascertainment and estimates non-core cancers only to age 60 years. HRs are against the general population; population comparisons are lifetime.'
    ],
    sections: [
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: 'NCI: about 85% by age 60 years for any breast cancer; 54% by 70 years counted only as a first cancer. Fortuno: 7% by age 30 years, 63.3% (95% CI 35.6–90.1%) by 50 years, 71% by 70 years; HR 10.7 (95% CI 7.1–16.1). Lifetime 80–90% (GeneReviews); more than 60% (NCCN) against 12.5%. Second breast cancer 18–49% within 10 years. Median age at first breast cancer 32–40 years. Protein-truncating OR 3.06 (95% CI 0.63–14.91; 7 case carriers); missense variants classed as pathogenic OR 2.91 (95% CI 1.71–4.98); CARRIERS: 19 case and 2 control carriers, no OR.'
          },
          { label: 'Men', text: 'Male breast cancer reported; no established excess risk and no screening.' }
        ],
        sources: [
          'tp53Mai',
          'tp53Fortuno',
          'tp53Gr',
          'tp53ForceRisk',
          'tp53Aacr2025',
          'tp53BreastOdds',
          'tp53Carriers'
        ]
      },
      {
        title: 'Soft tissue sarcoma',
        rows: [
          {
            label: 'Women',
            text: 'NCI: 15% by age 70 years. Fortuno: 4% lifetime (to age 75 years), 17% for any sarcoma; HR 23.7 (95% CI 3.8–146.6). Population under 1%.'
          },
          {
            label: 'Men',
            text: 'NCI: 22% by age 70 years. Fortuno: 6% lifetime, 11% for any sarcoma; HR 21.3 (95% CI 4.8–95.4). Population under 1%.'
          }
        ],
        sources: [ 'tp53Mai', 'tp53Fortuno', 'tp53ForceRisk' ]
      },
      {
        title: 'Bone sarcoma (osteosarcoma)',
        rows: [
          {
            label: 'Women',
            text: 'NCI: 5% by age 70 years. Fortuno: 3% lifetime; HR 44.7 (95% CI 6.3–318.0). Population under 1%.'
          },
          {
            label: 'Men',
            text: 'NCI: 11% by age 70 years. Fortuno: 4% lifetime; HR 42.1 (95% CI 11.3–156.2). Population under 1%.'
          }
        ],
        sources: [ 'tp53Mai', 'tp53Fortuno', 'tp53ForceRisk' ]
      },
      {
        title: 'Brain tumor',
        rows: [
          {
            label: 'Women',
            text: 'NCI: 6% by age 70 years. Fortuno: 9% lifetime; HR 42.8 (95% CI 15.9–114.9). Population under 1%. Adults: mostly high-grade glioma. Childhood: choroid plexus carcinoma and SHH-type medulloblastoma.'
          },
          {
            label: 'Men',
            text: 'NCI: 19% by age 70 years. Fortuno: 15% lifetime; HR 15.8 (95% CI 5.9–41.8). Adults: mostly high-grade glioma. Childhood: choroid plexus carcinoma and SHH-type medulloblastoma.'
          }
        ],
        sources: [ 'tp53Mai', 'tp53Fortuno', 'tp53ForceRisk', 'tp53Aacr2025' ]
      },
      {
        title: 'Adrenocortical carcinoma',
        rows: [
          {
            label: 'Women',
            text: 'Fortuno: 2% lifetime (to age 75 years); HR 78.3 (95% CI 44.2–138.9). Sexes pooled: 6–13% of carriers, mostly in childhood; about half of childhood adrenocortical carcinoma is LFS-related. Adults remain at lower risk.'
          },
          {
            label: 'Men',
            text: 'No sex-specific estimate. Sexes pooled: 6–13% of carriers, mostly in childhood; about half of childhood adrenocortical carcinoma is LFS-related. Adults remain at lower risk.'
          }
        ],
        sources: [ 'tp53Fortuno', 'tp53Gr', 'tp53ForceRisk', 'tp53Aacr2025' ]
      },
      {
        title: 'Leukemia',
        rows: [
          {
            label: 'Women',
            text: 'HR 4.0 (95% CI 0.8–19.4), not significant. Sexes pooled: about 4% of carriers. Therapy-related myeloid neoplasms follow chemotherapy or radiotherapy; low-hypodiploid acute lymphoblastic leukemia is a childhood LFS cancer.'
          },
          {
            label: 'Men',
            text: '2% by age 60 years; HR 4.0 (95% CI 1.0–15.4). Non-Hodgkin lymphoma 5% by age 60 years. Sexes pooled: about 4% of carriers. Therapy-related myeloid neoplasms follow chemotherapy or radiotherapy; low-hypodiploid acute lymphoblastic leukemia is a childhood LFS cancer.'
          }
        ],
        sources: [ 'tp53Fortuno', 'tp53Gr', 'tp53Aacr2025' ]
      },
      {
        title: 'Prostate cancer',
        rows: [
          { label: 'Men', text: '22% by age 60 years; HR 5.6 (95% CI 2.3–13.4). Lifetime 25–50% against 12%.' }
        ],
        sources: [ 'tp53Fortuno', 'tp53ForceRisk' ]
      },
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'HR 1.5 (95% CI 0.3–6.3), not significant. Sexes pooled: lifetime 5–20% against 4.1%; 2.8% of LFS malignancies in one series. ERN GENTURIS: not raised by the variant itself. AACR 2025: association complex; keeps colonoscopy.'
          },
          {
            label: 'Men',
            text: '12% by age 60 years; HR 6.0 (95% CI 2.1–16.6). Sexes pooled: lifetime 5–20% against 4.1%; 2.8% of LFS malignancies in one series. ERN GENTURIS: not raised by the variant itself. AACR 2025: association complex; keeps colonoscopy.'
          }
        ],
        sources: [ 'tp53Fortuno', 'tp53ForceRisk', 'tp53Gr', 'tp53Ern', 'tp53Aacr2025' ]
      },
      {
        title: 'Lung cancer',
        rows: [
          {
            label: 'Women',
            text: '7% by age 60 years; HR 9.1 (95% CI 2.3–36.0). Mostly adenocarcinoma, often with somatic EGFR variants.'
          },
          {
            label: 'Men',
            text: '9% by age 60 years; HR 4.8 (95% CI 1.5–15.6). Mostly adenocarcinoma, often with somatic EGFR variants.'
          }
        ],
        sources: [ 'tp53Fortuno', 'tp53Aacr2025' ]
      },
      {
        title: 'Melanoma',
        rows: [
          {
            label: 'Women',
            text: '8% by age 60 years; HR 5.4 (95% CI 1.2–23.4). Sexes pooled: 14.9% lifetime against 2.3%.'
          },
          {
            label: 'Men',
            text: 'HR 2.1 (95% CI 0.6–7.5), not significant. Sexes pooled: 14.9% lifetime against 2.3%.'
          }
        ],
        sources: [ 'tp53Fortuno', 'tp53ForceRisk' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: '6% by age 60 years; HR 11.1 (95% CI 2.0–60.3); single study, wide interval.'
          }
        ],
        sources: [ 'tp53Fortuno', 'tp53Aacr2025' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          {
            label: 'Women',
            text: 'HR 6.7 (95% CI 0.8–57.1), not significant. Sexes pooled: lifetime 10.7% against under 1%. Esophageal and gastric cancers: 1.3% of LFS malignancies in one series.'
          },
          {
            label: 'Men',
            text: '4% by age 60 years; HR 11.0 (95% CI 1.6–74.2). Sexes pooled: lifetime 10.7% against under 1%. Esophageal and gastric cancers: 1.3% of LFS malignancies in one series.'
          }
        ],
        sources: [ 'tp53Fortuno', 'tp53ForceRisk', 'tp53Gr' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: 'No sex-specific estimate. Sexes pooled: OR 6.70 (95% CI 2.52–14.95): 6 of 2,999 US cases against 25 of 104,162 gnomAD controls. Lifetime 5% against 1.5%.'
          },
          {
            label: 'Men',
            text: '4% by age 60 years; HR 12.0 (95% CI 1.9–74.8). Sexes pooled: OR 6.70 (95% CI 2.52–14.95): 6 of 2,999 US cases against 25 of 104,162 gnomAD controls. Lifetime 5% against 1.5%.'
          }
        ],
        sources: [ 'tp53Fortuno', 'tp53PancreasOdds', 'tp53ForceRisk' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate surveillance and breast screening here; refer imaging, endoscopy, and surgery.',
      summary: 'Keep radiation exposure as low as possible.',
      steps: [
        {
          title: 'Confirm the variant and enroll',
          decision: 'Confirm the variant is constitutional before lifelong surveillance, and name the LFS program that reads the imaging.',
          actions: [
            [
              'Before surveillance or treatment',
              'Confirm with clinical genetics. A low allele fraction in blood, especially in an older adult without an LFS-type history, can reflect clonal hematopoiesis, mosaicism, or tumor DNA; testing cultured skin fibroblasts, or parents and children, settles it. Clonal hematopoiesis alone is not LFS.',
              [ 'tp53Gr', 'tp53Ern' ]
            ],
            [
              'At the time of the result',
              'Offer testing to all first-degree relatives, including children; each child has a 50% chance of inheriting it. Carrier children start surveillance from birth (AACR 2025, NCCN); refer them to a pediatric LFS program. ERN GENTURIS: routine childhood testing only for high-risk variants (childhood cancers in the family, or dominant-negative); for lower-risk variants, childhood testing is discussed rather than routine.',
              [ 'tp53Gr', 'tp53Aacr2025', 'tp53Force', 'tp53Ern' ]
            ],
            [
              'Reduced-penetrance variant (for example p.Arg337His)',
              'Ask genetics about attenuated risk but keep the standard schedule; lower-risk schedules and classification rules are not validated.',
              [ 'tp53Gr', 'tp53Aacr2025', 'tp53Atypical' ]
            ],
            [
              'Any cancer diagnosis',
              'Tell every treating team before treatment starts. Avoid radiotherapy where an effective alternative exists, prefer non-genotoxic chemotherapy, and use MRI or ultrasound in place of CT when they answer the question.',
              [ 'tp53Ern', 'tp53Gr', 'tp53Aacr2025' ]
            ]
          ]
        },
        {
          title: 'Keep the annual whole-body cycle',
          decision: 'The LFS program performs and reads the MRI. Start each test 5–10 years before the earliest family diagnosis of that cancer if earlier than the listed age.',
          actions: [
            [
              'Age 18 years onward',
              'Physical and neurologic examination every 6–12 months (GeneReviews and AACR 2025: every 6 months). Teach warning symptoms: persistent or worsening pain, a new lump or swelling, frequent headaches or neurologic change, night sweats, fever, bruising, or bleeding.',
              [ 'tp53Force', 'tp53Gr', 'tp53Aacr2025' ]
            ],
            [
              'Age 18 years onward',
              'Annual whole-body MRI without contrast and annual brain MRI (the first with contrast), together or 6 months apart, read at an LFS-experienced center.',
              [ 'tp53Force', 'tp53Gr', 'tp53Aacr2025', 'tp53Ern' ]
            ],
            [
              'Age 18 years onward',
              'Consider annual abdominal and pelvic ultrasound, 6 months from the whole-body MRI, for adrenocortical tumors and to clarify MRI findings.',
              [ 'tp53Gr', 'tp53Aacr2025' ]
            ],
            [
              'Every year',
              'Skin examination for melanoma; refer uncertain or changing nevi to dermatology and examine prior radiation fields for basal cell carcinoma.',
              [ 'tp53Force', 'tp53Aacr2025', 'tp53Ern' ]
            ],
            [
              'Every visit',
              'Advise against tobacco, unprotected sun exposure, occupational carcinogens, and excess alcohol.',
              [ 'tp53Gr' ]
            ]
          ]
        },
        {
          title: 'Schedule breast screening',
          decision: 'Breast cancer is the commonest LFS cancer in women, often before 40 years; make the hand-off from pediatric to adult screening explicit.',
          actions: [
            [
              'Age 18 years onward',
              'Breast awareness and monthly self-examination.',
              [ 'tp53Force', 'tp53Aacr2025' ]
            ],
            [
              'Age 20 years onward',
              'Clinical breast examination every 6–12 months.',
              [ 'tp53Force', 'tp53Gr' ]
            ],
            [
              'Age 20 years onward',
              'Annual breast MRI with and without contrast.',
              [ 'tp53Force', 'tp53Gr', 'tp53Aacr2025' ]
            ],
            [
              'Age 30–75 years',
              'Add annual mammography, optionally alternating with MRI for imaging every 6 months. ERN GENTURIS omits mammography (radiation) and stops breast MRI at 65 years.',
              [ 'tp53Force', 'tp53Gr', 'tp53Aacr2025', 'tp53Ern' ]
            ],
            [ 'Age 75 years', 'Decide whether to continue, stop, or change screening.', [ 'tp53Force' ] ],
            [
              'After risk-reducing or therapeutic mastectomy',
              'Continue clinical breast examination (NCCN). AACR 2025 also offers breast MRI surveillance after bilateral mastectomy.',
              [ 'tp53Force', 'tp53Aacr2025' ]
            ]
          ]
        },
        {
          title: 'Refer endoscopy and risk-reducing surgery',
          decision: 'Track due dates and results here.',
          actions: [
            [
              'Age 25 years, or 5 years before the earliest family colorectal cancer',
              'Refer for colonoscopy and upper endoscopy every 2–5 years (NCCN allows a start at 20–25 years). AACR 2025: colonoscopy every 2–3 years, yearly after an adenoma, earlier after abdominal or total-body radiotherapy. ERN GENTURIS: colonoscopy only after abdominal radiotherapy or with a colorectal family history.',
              [ 'tp53Force', 'tp53Gr', 'tp53Aacr2025', 'tp53Ern' ]
            ],
            [
              'First upper endoscopy, or none planned',
              'Discuss H. pylori testing and treatment.',
              [ 'tp53Force' ]
            ],
            [
              'Early adulthood',
              'Refer every woman to a high-risk breast surgeon to discuss bilateral risk-reducing mastectomy: about 90% lower breast risk, no proven survival gain. After breast cancer, mastectomy is often favored over lumpectomy, partly to avoid radiotherapy.',
              [ 'tp53Force', 'tp53Aacr2025', 'tp53Gr' ]
            ],
            [
              'Ovaries',
              'No ovarian screening or risk-reducing salpingo-oophorectomy for TP53 alone.',
              [ 'tp53Aacr2025' ]
            ],
            [
              'Menopausal symptoms',
              'No TP53-specific hormone therapy data; decide with an experienced clinician, weighing prior breast cancer, mastectomy, and whether a uterus is present.',
              [ 'tp53Aacr2025' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'A TP53 result alone does not justify these.',
          actions: [
            [
              'First- or second-degree relative with pancreatic cancer',
              'Refer to a high-volume pancreatic surveillance program for annual MRCP and/or endoscopic ultrasound from age 50 years, or 10 years before the earliest family diagnosis. Otherwise do not screen the pancreas for TP53 alone.',
              [ 'tp53Force', 'tp53Aacr2025' ]
            ],
            [
              'Prior chemotherapy or radiotherapy',
              'Complete blood count with differential every 3–6 months (AACR 2025: every 3–4 months), watching the trend for therapy-related myeloid disease. Without prior treatment, routine counts are not recommended; they have not been shown to detect leukemia earlier.',
              [ 'tp53Force', 'tp53Aacr2025', 'tp53Gr' ]
            ],
            [
              'Smoking history or a lung lesion on MRI',
              'Do not screen with CT for TP53 alone (radiation). Consider lung screening by smoking and family history; low-dose CT can characterize a lesion found on MRI.',
              [ 'tp53Aacr2025', 'tp53Gr' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate surveillance and prostate screening here; refer imaging and endoscopy.',
      summary: 'Keep radiation exposure as low as possible.',
      steps: [
        {
          title: 'Confirm the variant and enroll',
          decision: 'Confirm the variant is constitutional before lifelong surveillance, and name the LFS program that reads the imaging.',
          actions: [
            [
              'Before surveillance or treatment',
              'Confirm with clinical genetics. A low allele fraction in blood, especially in an older adult without an LFS-type history, can reflect clonal hematopoiesis, mosaicism, or tumor DNA; testing cultured skin fibroblasts, or parents and children, settles it. Clonal hematopoiesis alone is not LFS.',
              [ 'tp53Gr', 'tp53Ern' ]
            ],
            [
              'At the time of the result',
              'Offer testing to all first-degree relatives, including children; each child has a 50% chance of inheriting it. Carrier children start surveillance from birth (AACR 2025, NCCN); refer them to a pediatric LFS program. ERN GENTURIS: routine childhood testing only for high-risk variants (childhood cancers in the family, or dominant-negative); for lower-risk variants, childhood testing is discussed rather than routine.',
              [ 'tp53Gr', 'tp53Aacr2025', 'tp53Force', 'tp53Ern' ]
            ],
            [
              'Reduced-penetrance variant (for example p.Arg337His)',
              'Ask genetics about attenuated risk but keep the standard schedule; lower-risk schedules and classification rules are not validated.',
              [ 'tp53Gr', 'tp53Aacr2025', 'tp53Atypical' ]
            ],
            [
              'Any cancer diagnosis',
              'Tell every treating team before treatment starts. Avoid radiotherapy where an effective alternative exists, prefer non-genotoxic chemotherapy, and use MRI or ultrasound in place of CT when they answer the question.',
              [ 'tp53Ern', 'tp53Gr', 'tp53Aacr2025' ]
            ]
          ]
        },
        {
          title: 'Keep the annual whole-body cycle',
          decision: 'The LFS program performs and reads the MRI. Start each test 5–10 years before the earliest family diagnosis of that cancer if earlier than the listed age.',
          actions: [
            [
              'Age 18 years onward',
              'Physical and neurologic examination every 6–12 months (GeneReviews and AACR 2025: every 6 months). Teach warning symptoms: persistent or worsening pain, a new lump or swelling, frequent headaches or neurologic change, night sweats, fever, bruising, or bleeding.',
              [ 'tp53Force', 'tp53Gr', 'tp53Aacr2025' ]
            ],
            [
              'Age 18 years onward',
              'Annual whole-body MRI without contrast and annual brain MRI (the first with contrast), together or 6 months apart, read at an LFS-experienced center.',
              [ 'tp53Force', 'tp53Gr', 'tp53Aacr2025', 'tp53Ern' ]
            ],
            [
              'Age 18 years onward',
              'Consider annual abdominal and pelvic ultrasound, 6 months from the whole-body MRI, for adrenocortical tumors and to clarify MRI findings.',
              [ 'tp53Gr', 'tp53Aacr2025' ]
            ],
            [
              'Every year',
              'Skin examination for melanoma; refer uncertain or changing nevi to dermatology and examine prior radiation fields for basal cell carcinoma.',
              [ 'tp53Force', 'tp53Aacr2025', 'tp53Ern' ]
            ],
            [
              'Every visit',
              'Advise against tobacco, unprotected sun exposure, occupational carcinogens, and excess alcohol.',
              [ 'tp53Gr' ]
            ]
          ]
        },
        {
          title: 'Agree the prostate screening plan',
          decision: 'Discuss benefits, false positives, and biopsy; document the chosen start age.',
          actions: [
            [
              'Age 40 years onward',
              'NCCN: discuss screening; if chosen, annual PSA, with digital rectal examination as many experts add.',
              [ 'tp53Force' ]
            ],
            [
              'Age 35 years onward',
              'AACR 2025: annual PSA and digital rectal examination from 35 years; refer a rapid PSA rise to urology.',
              [ 'tp53Aacr2025' ]
            ],
            [
              'Age 75 years',
              'Decide whether to continue, stop, or change prostate screening.',
              [ 'tp53Force' ]
            ]
          ]
        },
        {
          title: 'Refer endoscopy',
          decision: 'Track the interval here.',
          actions: [
            [
              'Age 25 years, or 5 years before the earliest family colorectal cancer',
              'Refer for colonoscopy and upper endoscopy every 2–5 years (NCCN allows a start at 20–25 years). AACR 2025: colonoscopy every 2–3 years, yearly after an adenoma, earlier after abdominal or total-body radiotherapy. ERN GENTURIS: colonoscopy only after abdominal radiotherapy or with a colorectal family history.',
              [ 'tp53Force', 'tp53Gr', 'tp53Aacr2025', 'tp53Ern' ]
            ],
            [
              'First upper endoscopy, or none planned',
              'Discuss H. pylori testing and treatment.',
              [ 'tp53Force' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'A TP53 result alone does not justify these.',
          actions: [
            [
              'First- or second-degree relative with pancreatic cancer',
              'Refer to a high-volume pancreatic surveillance program for annual MRCP and/or endoscopic ultrasound from age 50 years, or 10 years before the earliest family diagnosis. Otherwise do not screen the pancreas for TP53 alone.',
              [ 'tp53Force', 'tp53Aacr2025' ]
            ],
            [
              'Prior chemotherapy or radiotherapy',
              'Complete blood count with differential every 3–6 months (AACR 2025: every 3–4 months), watching the trend for therapy-related myeloid disease. Without prior treatment, routine counts are not recommended; they have not been shown to detect leukemia earlier.',
              [ 'tp53Force', 'tp53Aacr2025', 'tp53Gr' ]
            ],
            [
              'Smoking history or a lung lesion on MRI',
              'Do not screen with CT for TP53 alone (radiation). Consider lung screening by smoking and family history; low-dose CT can characterize a lesion found on MRI.',
              [ 'tp53Aacr2025', 'tp53Gr' ]
            ],
            [
              'Breast lump or nipple change',
              'Arrange diagnostic assessment; there is no male breast screening.',
              [ 'breastDiagnosis', 'tp53Force' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Thyroid, kidney, and lymphoma have no TP53-specific screening. Annual thyroid ultrasound is not endorsed (false positives); characterize a thyroid nodule seen on whole-body MRI with ultrasound.',
    sources: [ 'tp53Aacr2025', 'tp53Fortuno' ]
  },
  otherGuidance: {
    title: 'Other cancer guidance',
    items: [
      {
        name: 'Lung cancer',
        text: 'Mostly EGFR-driven adenocarcinoma. Ask radiologists to look for lung lesions on whole-body MRI; support smoking cessation.',
        sources: [ 'tp53Fortuno', 'tp53Aacr2025', 'tp53Gr' ],
        populations: [ 'women', 'men' ]
      }
    ]
  },
  closingNote: 'After cancer, coordinate with oncology; surveillance and post-treatment imaging can often be combined, with minimal radiation.',
  details: [
    {
      title: 'Severity',
      text: 'In the NCI cohort half of carriers had cancer by age 31 years (women) or 46 years (men), and nearly all by 70 years; adjusted estimates are 92.4% (95% CI 82.2–98.3%) of women and 59.7% (95% CI 39.9–81.3%) of men by 50 years, 98% and 92% by 70 years. ERN GENTURIS judges earlier estimates of 73–100% by 70 years inflated. About 49% with one cancer developed another after a median 10 years, often after radiotherapy or genotoxic chemotherapy. The result predicts susceptibility, not prognosis.',
      sources: [ 'tp53Mai', 'tp53Ern', 'cancerPrognosis' ]
    },
    {
      title: 'Does surveillance help',
      text: 'Toronto cohort, 89 carriers: 40 asymptomatic tumors in 19 of 59 under surveillance; 5-year survival 88.8% (95% CI 78.7–100%) against 59.6% (95% CI 47.2–75.2%) without, in self-selected groups. 2025 meta-analysis, 703 carriers: baseline whole-body MRI flagged a suspicious lesion in 31% and cancer in 6% (41 of 46 early stage); 2% per later round. False positives and anxiety are real costs. Use MRI without gadolinium, or macrocyclic agents only when contrast is needed.',
      sources: [ 'tp53Villani', 'tp53Wbmri', 'tp53Ern' ]
    },
    {
      title: 'Variant type and penetrance',
      text: 'Dominant-negative missense variants, typical of families with childhood cancers, carry the highest risk; null and other missense variants mostly cause adult cancers with lower penetrance. The Brazilian founder p.Arg337His carries high childhood adrenocortical carcinoma risk but low penetrance for other LFS cancers. Risks for reduced-penetrance variants are not established.',
      sources: [ 'tp53Ern', 'tp53Gr', 'tp53Atypical' ]
    },
    {
      title: 'Association evidence',
      text: 'Breast cancer, sarcomas, brain tumors, adrenocortical carcinoma, and leukemia are the core LFS cancers. Colorectal, gastric, lung, pancreatic, and ovarian risks are raised in one study with wide intervals; colorectal risk is disputed between guidelines. The pancreatic OR comes from one case-control study against public reference controls.',
      sources: [ 'tp53Fortuno', 'tp53Ern', 'tp53Aacr2025', 'tp53PancreasOdds' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Test TP53 before treatment when LFS is suspected. Favor surgery or ablation and non-genotoxic chemotherapy and avoid radiotherapy where possible, without compromising curative treatment; give radiotherapy when clearly needed, then watch closely. Most LFS breast cancers are hormone receptor-positive; HER2 status may direct therapy.',
      sources: [ 'tp53Ern', 'tp53Gr', 'tp53Aacr2025' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the heterozygous guidance. No separate syndrome is established for biallelic TP53 variants; one person homozygous for p.Arg337His did not clearly differ from heterozygotes. Refer to clinical genetics; the heterozygous figures were not derived from biallelic carriers.',
    sources: [ 'tp53Gr' ]
  },
  notes: [
    'Figures are cumulative risk to the stated age, not remaining risk at the patient’s current age. The NCI cohort comes from families meeting LFS criteria and probably overstates risk for a carrier found on a panel without that history; Fortuno 2024 adjusts for ascertainment but has wide intervals. Population comparisons are lifetime figures from FORCE, not matched to age 70 or 60 years. A risk that is not established is not a zero risk.',
    'The adult schedule follows NCCN (Breast, Ovarian, Pancreatic, and Prostate Version 1.2027 and Version 3.2026; Colorectal, Endometrial, Esophageal, and Gastric Version 1.2026) as summarized by FORCE (updated September 27, 2026) and GeneReviews Table 4 (May 2025 revision); the primary NCCN text was not accessed. The 2025 AACR update (Achatz et al.), which replaces the 2017 AACR statement, was read in full from the copy hosted by the LFS Association; only the abstract of the 2017 statement was read.',
    'International guidance differs. ERN GENTURIS (2020) uses annual clinical examination and whole-body MRI, breast MRI from age 20 to 65 years, and brain MRI to age 50 years, omits mammography and adult abdominal ultrasound, and limits colonoscopy to carriers with abdominal radiotherapy or a colorectal family history. AACR 2025 rejects those stop ages for lack of evidence. Where US sources differ (PSA from age 35 or 40 years, colonoscopy every 2–3 or 2–5 years, blood counts every 3–4 or 3–6 months after treatment), both are shown rather than merged.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'tp53Mai',
    'tp53Fortuno',
    'tp53ForceRisk',
    'tp53Force',
    'tp53Gr',
    'tp53Aacr2025',
    'tp53Aacr2017',
    'tp53Ern'
  ],
  sources: {
    tp53Gr: {
      title: 'Li-Fraumeni syndrome',
      label: 'GeneReviews · Li-Fraumeni syndrome',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1311/',
      type: 'Clinical reference · May 2025 revision',
      note: 'Schneider et al. Risk summary, Table 4 adult surveillance (modified Toronto protocol), mosaicism and clonal hematopoiesis, p.Arg337His, attenuated LFS, radiation and agents to avoid. Read through the NCBI /sites/ path.'
    },
    tp53Force: {
      title: 'TP53: screening and risk-reduction recommendations',
      label: 'FORCE · TP53 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/tp53/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Breast, Ovarian, Pancreatic, and Prostate Version 1.2027 and Version 3.2026, and Colorectal, Endometrial, Esophageal, and Gastric Version 1.2026. Page updated September 27, 2026.'
    },
    tp53ForceRisk: {
      title: 'TP53: cancer risks',
      label: 'FORCE · TP53 cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/tp53/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'Lifetime risk figures and general-population comparisons citing NCCN, Mai 2016, and Hatton 2022 (melanoma); figures are not mapped to individual sources. Page updated September 27, 2026.'
    },
    tp53Mai: {
      title: 'Risks of first and subsequent cancers among TP53 mutation carriers in the National Cancer Institute Li-Fraumeni syndrome cohort',
      label: 'Mai et al. · Cancer 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5115949/',
      type: 'Family cohort study',
      note: 'Full text checked October 2026. 286 carriers from 107 families; competing-risk cumulative incidence of each cancer as a first cancer by age 70 years: women breast 54%, soft tissue sarcoma 15%, brain 6%, osteosarcoma 5%; men soft tissue sarcoma 22%, brain 19%, osteosarcoma 11%; about 49% develop a second cancer. Cumulative breast cancer incidence approximately 85% by age 60 years (any breast cancer).'
    },
    tp53Fortuno: {
      title: 'Cancer risks associated with TP53 pathogenic variants: maximum likelihood analysis of extended pedigrees for diagnosis of first cancers beyond the Li-Fraumeni syndrome spectrum',
      label: 'Fortuno et al. · JCO Precis Oncol 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10914239/',
      type: 'Pedigree penetrance study with ascertainment adjustment',
      note: '146 families, 4,028 individuals. Breast 71% by age 70 years; core cancers to age 75 years; other cancers to age 60 years; sex-specific hazard ratios against population rates (Table 4); cumulative risks are first-cancer risks. Main-text figures and Table 4 checked October 2026; data supplement tables not read.'
    },
    tp53Aacr2025: {
      title: 'Update on cancer screening recommendations for individuals with Li-Fraumeni syndrome',
      label: 'Achatz et al. · Clin Cancer Res 2025 (AACR)',
      url: 'https://doi.org/10.1158/1078-0432.CCR-24-3301',
      type: 'International consensus (AACR Childhood Cancer Predisposition Workshop 2023)',
      note: 'Read in full from the PDF hosted by the LFS Association. Table 3 adult protocol: examination every 6 months, breast MRI from age 20 years, mammography from age 30 years, annual whole-body and brain MRI, abdominal ultrasound, annual skin check, PSA from age 35 years, colonoscopy and endoscopy from age 25 years, blood counts after leukemogenic treatment. Discusses mastectomy, no standard oophorectomy, pancreas, lung, thyroid.'
    },
    tp53Aacr2017: {
      title: 'Cancer screening recommendations for individuals with Li-Fraumeni syndrome',
      label: 'Kratz et al. · Clin Cancer Res 2017 (AACR)',
      url: 'https://doi.org/10.1158/1078-0432.CCR-17-0408',
      type: 'International consensus',
      note: 'Abstract read. Recommended a modified Toronto protocol for all carriers; superseded for this page by the 2025 update.'
    },
    tp53Ern: {
      title: 'Guidelines for the Li-Fraumeni and heritable TP53-related cancer syndromes',
      label: 'Frebourg et al. · Eur J Hum Genet 2020 (ERN GENTURIS)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7609280/',
      type: 'European reference network guideline',
      note: 'Testing criteria, adult surveillance (annual examination, whole-body MRI, breast MRI age 20–65 years, brain MRI to age 50 years, colonoscopy only after abdominal radiotherapy or with colorectal family history), radiation and chemotherapy avoidance, mosaicism and clonal hematopoiesis, variant-dependent penetrance, childhood testing.'
    },
    tp53Villani: {
      title: 'Biochemical and imaging surveillance in germline TP53 mutation carriers with Li-Fraumeni syndrome: 11 year follow-up of a prospective observational study',
      label: 'Villani et al. · Lancet Oncol 2016',
      url: 'https://doi.org/10.1016/S1470-2045(16)30249-2',
      type: 'Prospective observational cohort',
      note: 'Abstract read. 89 carriers; 5-year overall survival 88.8% with surveillance against 59.6% without; not randomized.'
    },
    tp53Wbmri: {
      title: 'Baseline surveillance in Li Fraumeni syndrome using whole-body MRI: a systematic review and updated meta-analysis',
      label: 'Dacoregio et al. · Eur Radiol 2025',
      url: 'https://doi.org/10.1007/s00330-024-10983-2',
      type: 'Systematic review and meta-analysis',
      note: 'Abstract read. 11 studies, 703 carriers; suspicious lesions 31% at baseline, cancer detection 6%, 41 of 46 cancers early stage, 2% incidence per subsequent round.'
    },
    tp53BreastOdds: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Breast Cancer Association Consortium · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Population-based case-control study',
      note: 'TP53 protein-truncating variants OR 3.06 (95% CI 0.63–14.91) in population-based studies, from 7 case and 2 control carriers. Rare missense variants classed as pathogenic by standard criteria: OR 2.91 (95% CI 1.71–4.98).'
    },
    tp53Carriers: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. · NEJM 2021 (CARRIERS)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8127622/',
      type: 'Population-based case-control study',
      note: '19 TP53 carriers among cases and 2 among controls; too few to calculate a stable OR.'
    },
    tp53PancreasOdds: {
      title: 'Association between inherited germline mutations in cancer predisposition genes and risk of pancreatic cancer',
      label: 'Hu et al. · JAMA 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6092184/',
      type: 'Case-control study',
      note: 'TP53 pancreatic cancer OR 6.70 (95% CI 2.52–14.95) against gnomAD reference controls; pooled sexes; 6 case carriers.'
    },
    tp53Atypical: {
      title: 'Urgent need to recognize that disease-causing TP53 variants with atypical penetrance require distinct clinical recommendations',
      label: 'Kratz et al. · J Natl Cancer Inst 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12931289/',
      type: 'Commentary',
      note: 'Abstract read. Current classification rules target high-penetrance variants and do not properly recognize atypical-penetrance variants; their cancer spectrum and age-related risks are not yet defined.'
    }
  }
};
