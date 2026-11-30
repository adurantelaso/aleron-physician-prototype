// PTEN (PTEN hamartoma tumor syndrome, Cowden syndrome), heterozygous. Built to the ATM content standard.
// Risk by age 80 years is from the Cleveland Clinic prospective series (Yehia 2023); ORs are from a US clinical testing cohort (Cummings 2023).
export default {
  symbol: 'PTEN',
  genotype: 'Heterozygous',
  meta: {
    full: 'phosphatase and tensin homolog',
    sub: 'PTEN hamartoma tumor syndrome',
    tags: 'PHTS Cowden syndrome Bannayan-Riley-Ruvalcaba breast cancer endometrial cancer thyroid cancer follicular kidney cancer renal cell carcinoma colorectal polyps hamartoma melanoma macrocephaly autism Lhermitte-Duclos trichilemmoma'
  },
  summary: 'PTEN hamartoma tumor syndrome carries high breast, endometrial, and thyroid cancer risk and moderate kidney, colorectal, and melanoma risk. Clinic-cohort figures probably overstate risk for carriers found incidentally.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '91%', odds: '7.88' },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      },
      { id: 'endometrial', name: 'Endometrial cancer', women: { risk: '48%', odds: '13.51' }, men: null },
      {
        id: 'thyroid',
        name: 'Thyroid cancer',
        women: { risk: '33%', odds: '4.88' },
        men: { risk: '33%', odds: '4.88' }
      },
      {
        id: 'kidney',
        name: 'Kidney cancer',
        women: { risk: '30%', odds: 'Not established' },
        men: { risk: '30%', odds: 'Not established' }
      },
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk: '17%', odds: 'Not available' },
        men: { risk: '17%', odds: 'Not available' }
      },
      {
        id: 'polyposis',
        name: 'Colon polyposis (20 or more polyps)',
        women: { risk: 'Not available', odds: '31.60' },
        men: { risk: 'Not available', odds: '31.60' }
      },
      {
        id: 'melanoma',
        name: 'Melanoma',
        women: { risk: '5%', odds: 'Not established' },
        men: { risk: '5%', odds: 'Not established' }
      },
      {
        id: 'ovarian',
        name: 'Ovarian cancer',
        women: { risk: 'Not established', odds: '3.77', preliminary: true },
        men: null
      },
      {
        id: 'prostate',
        name: 'Prostate cancer',
        women: null,
        men: { risk: 'Not available', odds: 'Not established', preliminary: true }
      },
      {
        id: 'sarcoma',
        name: 'Soft tissue sarcoma',
        women: { risk: 'Not available', odds: 'Not established', preliminary: true },
        men: { risk: 'Not available', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'Referral cohort, likely overestimated; bias-corrected figures in Evidence. NCCN uses 40–60% for breast cancer by age 80 years against this cohort’s 91%. Breast and endometrial figures are for women; other rows pool both sexes. Evidence gives thyroid cancer and melanoma figures by sex from a second cohort. † Preliminary or weak association.'
  },
  riskDetails: {
    notes: [
      'Age-80 risks: 701 carriers from one referral program, against SEER. Table uses all-carrier figures; pathogenic or likely pathogenic only were similar or higher except colorectal (12% vs 17%). ORs: US testing cohort of 727,091 (193 carriers, 18 men), adjusted. PTEN variants occur in 1 in 9,000–13,000 people, far more than diagnosed PHTS, so panel-found carriers may be milder.'
    ],
    sections: [
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '91% (95% CI 81–96%) by age 80 years; pathogenic or likely pathogenic only 89% (95% CI 73–96%) by 75 years. SIR 20.3 (95% CI 17.3–23.7); median age 49 years. Other cohorts: 85.2% lifetime (95% CI 71.4–99.1%); 77% by 70 years (95% CI 59–91%). Bias-corrected by 60 years: 54.3% (95% CI 43.0–66.4%) to 75.8% (95% CI 60.7–88.4%), two to three times higher with truncating than with missense variants. NCCN (via FORCE) by age 80 years: 40–60%. Population 12.5% lifetime. OR 7.88 (95% CI 5.57–11.16). Population-based BCAC: OR 2.25 (95% CI 0.85–6.00; 14 case carriers). Second breast primary 45.6% (95% CI 33.0–60.2%) within 10 years.'
          },
          { label: 'Men', text: 'Not established; none among more than 3,000 probands in one study.' }
        ],
        sources: [
          'ptenYehia',
          'ptenTan',
          'ptenBubien',
          'ptenHendricks',
          'ptenForceRisk',
          'ptenCummings',
          'ptenBreastOdds',
          'ptenCarriers',
          'ptenSecond',
          'ptenGr',
          'ptenConsensus'
        ]
      },
      {
        title: 'Endometrial cancer',
        rows: [
          {
            label: 'Women',
            text: '48% (95% CI 21–65%) by age 80 years; pathogenic or likely pathogenic only 50% (95% CI 24–67%). SIR 26.0 (95% CI 19.5–34.1); median age 49 years. Other cohort: 28.2% lifetime (95% CI 17.1–39.3%). Bias-corrected by 60 years: 6.4% (95% CI 2.1–18.6%) to 22.1% (95% CI 11.6–39.6%). NCCN (via FORCE) by age 80 years: 28%. Population 3.1% lifetime. OR 13.51 (95% CI 8.77–20.83).'
          }
        ],
        sources: [ 'ptenYehia', 'ptenTan', 'ptenHendricks', 'ptenForceRisk', 'ptenCummings' ]
      },
      {
        title: 'Thyroid cancer',
        rows: [
          {
            label: 'Women',
            text: '33% (95% CI 24–40%; sexes pooled) by age 80 years; pathogenic or likely pathogenic only 40% (95% CI 24–52%); no sex-specific estimate in this cohort. Median age 37 years; follicular histology overrepresented. SIR 32.1 (95% CI 26.0–39.0). Other cohort 35.2% lifetime. NCCN (via FORCE) by age 80 years, thyroid cancer and benign thyroid growths combined: 35%. Bias-corrected by 60 years: 8.9% (95% CI 5.1–15.3%) to 20.5% (95% CI 11.3–35.4%). Benign thyroid disease up to 75%. Population about 1% lifetime. OR 4.88 (95% CI 2.64–9.01; sexes pooled). A French cohort gave SIR 43.2 (95% CI 19.7–82.1) in women and 38% by 70 years (sexes pooled).'
          },
          {
            label: 'Men',
            text: '33% (95% CI 24–40%; sexes pooled) by age 80 years; pathogenic or likely pathogenic only 40% (95% CI 24–52%); no sex-specific estimate in this cohort. Median age 37 years; follicular histology overrepresented. SIR 32.1 (95% CI 26.0–39.0). Other cohort 35.2% lifetime. NCCN (via FORCE) by age 80 years, thyroid cancer and benign thyroid growths combined: 35%. Bias-corrected by 60 years: 8.9% (95% CI 5.1–15.3%) to 20.5% (95% CI 11.3–35.4%). Benign thyroid disease up to 75%. Population about 1% lifetime. OR 4.88 (95% CI 2.64–9.01; sexes pooled). A French cohort gave SIR 199.5 (95% CI 106.4–342.0) in men and 38% by 70 years (sexes pooled).'
          }
        ],
        sources: [ 'ptenYehia', 'ptenBubien', 'ptenTan', 'ptenHendricks', 'ptenGr', 'ptenForceRisk', 'ptenCummings' ]
      },
      {
        title: 'Kidney cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 30% (95% CI 10–46%) by age 80 years; pathogenic or likely pathogenic only 31% (95% CI 18–42%). SIR 26.5 (95% CI 18.8–36.3); median age 52 years. Papillary subtypes predominate, on small numbers (ERN GENTURIS 2026). Other cohort 33.6% lifetime (95% CI 10.4–56.9%). Bias-corrected by 60 years below 10%. NCCN (via FORCE) by age 80 years: 34%. Population 1–2% lifetime. No OR for personal diagnosis; family-history OR 2.28 (95% CI 1.16–4.47).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 30% (95% CI 10–46%) by age 80 years; pathogenic or likely pathogenic only 31% (95% CI 18–42%). SIR 26.5 (95% CI 18.8–36.3); median age 52 years. Papillary subtypes predominate, on small numbers (ERN GENTURIS 2026). Other cohort 33.6% lifetime (95% CI 10.4–56.9%). Bias-corrected by 60 years below 10%. NCCN (via FORCE) by age 80 years: 34%. Population 1–2% lifetime. No OR for personal diagnosis; family-history OR 2.28 (95% CI 1.16–4.47).'
          }
        ],
        sources: [ 'ptenYehia', 'ptenTan', 'ptenHendricks', 'ptenGr', 'ptenForceRisk', 'ptenCummings', 'ptenErn2026' ]
      },
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 17% (95% CI 0–33%) by age 80 years; pathogenic or likely pathogenic only 12% (95% CI 6–18%). SIR 7.9 (95% CI 5.2–11.7); median age 45 years; usually with polyps. Other cohort 9.0% lifetime. Bias-corrected by 60 years below 10%. NCCN (via FORCE) by age 80 years: 9–20%. Population 2.4% lifetime. Without polyposis, OR 1.31 (95% CI 0.48–3.59), not significant.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 17% (95% CI 0–33%) by age 80 years; pathogenic or likely pathogenic only 12% (95% CI 6–18%). SIR 7.9 (95% CI 5.2–11.7); median age 45 years; usually with polyps. Other cohort 9.0% lifetime. Bias-corrected by 60 years below 10%. NCCN (via FORCE) by age 80 years: 9–20%. Population 2.4% lifetime. Without polyposis, OR 1.31 (95% CI 0.48–3.59), not significant.'
          }
        ],
        sources: [ 'ptenYehia', 'ptenTan', 'ptenHendricks', 'ptenForceRisk', 'ptenCummings' ]
      },
      {
        title: 'Colon polyposis (20 or more polyps)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: GI polyps in more than 90% of those scoped: hamartomatous, ganglioneuromatous, juvenile, hyperplastic, and adenomatous. Esophageal glycogenic acanthosis about 20%. OR 31.60 (95% CI 15.60–64.02).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: GI polyps in more than 90% of those scoped: hamartomatous, ganglioneuromatous, juvenile, hyperplastic, and adenomatous. Esophageal glycogenic acanthosis about 20%. OR 31.60 (95% CI 15.60–64.02).'
          }
        ],
        sources: [ 'ptenGr', 'ptenCummings' ]
      },
      {
        title: 'Melanoma',
        rows: [
          {
            label: 'Women',
            text: '5% (95% CI 2–7%; sexes pooled) by age 80 years; pathogenic or likely pathogenic only 7% (95% CI 2–12%). SIR 6.3 (95% CI 3.5–10.5); another cohort 28.3 in women. NCCN (via FORCE) by age 80 years: 6%. Population 2.5% lifetime.'
          },
          {
            label: 'Men',
            text: '5% (95% CI 2–7%; sexes pooled) by age 80 years; pathogenic or likely pathogenic only 7% (95% CI 2–12%). SIR 6.3 (95% CI 3.5–10.5); another cohort 39.4 in men. NCCN (via FORCE) by age 80 years: 6%. Population 2.5% lifetime.'
          }
        ],
        sources: [ 'ptenYehia', 'ptenBubien', 'ptenForceRisk' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: 'OR 3.77 (95% CI 1.71–8.32), modest evidence. The 2025 consensus regards risk as not above the population.'
          }
        ],
        sources: [ 'ptenCummings', 'ptenConsensus' ]
      },
      {
        title: 'Prostate cancer and soft tissue sarcoma',
        rows: [
          { label: 'Women', text: 'Sarcoma: SIR 10.7, median age 46 years; few cases.' },
          {
            label: 'Men',
            text: 'Prostate: SIR 4.1, median age 59 years. Sarcoma: SIR 10.7, median age 46 years; few cases.'
          }
        ],
        sources: [ 'ptenGr' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run breast, thyroid, kidney, and skin surveillance here; refer colon, uterus, surgery.',
      summary: 'Specialists decide colonoscopy intervals, endometrial assessment, and preventive surgery.',
      steps: [
        {
          title: 'Run the annual review and surveillance',
          decision: 'Order and track thyroid, kidney, and skin studies here.',
          actions: [
            [
              'Age 18 years, or 5 years before the youngest family cancer',
              'Annual physical examination including thyroid and skin; teach warning symptoms of breast, endometrial, thyroid, kidney, and colorectal cancer.',
              [ 'ptenForce', 'ptenGr', 'ptenConsensus' ]
            ],
            [
              'Adulthood, continuing any childhood schedule',
              'Thyroid ultrasound yearly (NCCN, GeneReviews). ERN GENTURIS 2026: yearly, then every 2–3 years after two scans without suspicious findings. Consensus: every 3–5 years without nodules, every 2–3 years for nodules needing no action, plus yearly TSH after age 18 years. Manage nodules by ATA criteria.',
              [ 'ptenForce', 'ptenGr', 'ptenErn2026', 'ptenConsensus' ]
            ],
            [
              'Age 40 years onward',
              'Discuss kidney imaging every 1–2 years: ultrasound (NCCN), or CT or MRI (GeneReviews). Consensus: ultrasound every 2 years from age 35–40 years, MRI optional. ERN GENTURIS 2026: a single baseline scan at age 35–40 years, preferably MRI, and no further imaging if normal.',
              [ 'ptenForce', 'ptenGr', 'ptenErn2026', 'ptenConsensus' ]
            ],
            [
              'Every year',
              'Skin examination, including for melanoma (ERN GENTURIS 2026: baseline at age 30 years, then only as the baseline findings require). Remove benign lesions only for suspected malignancy or significant symptoms; excision can cause keloids and regrowth.',
              [ 'ptenForce', 'ptenGr', 'ptenErn2026' ]
            ],
            [
              'Imaging or cancer treatment',
              'Use radiation cautiously and prefer MRI (GeneReviews), but do not withhold standard cancer treatment; no direct evidence of excess second cancers after radiotherapy or chemotherapy.',
              [ 'ptenGr', 'ptenConsensus' ]
            ],
            [ 'Every visit', 'Counsel against tobacco, excess alcohol, and obesity.', [ 'ptenConsensus' ] ]
          ]
        },
        {
          title: 'Schedule breast screening',
          decision: 'Guidelines agree on yearly MRI; they differ on start age and mammography.',
          actions: [
            [
              'Age 25 years, or 5–10 years before the earliest family breast cancer',
              'Clinical breast examination every 6–12 months, continued after mastectomy (NCCN). Consensus does not recommend clinical or self-examination.',
              [ 'ptenForce', 'ptenConsensus' ]
            ],
            [
              'Age 30 years, or 10 years before the earliest family breast cancer',
              'Annual contrast breast MRI and annual mammography; consider tomosynthesis.',
              [ 'ptenForce', 'ptenGr' ]
            ],
            [
              'Other schedules',
              'Consensus: MRI from age 25 years, mammography with tomosynthesis from 40 years. ERN GENTURIS 2026: yearly MRI from 25 years; mammography every 1–2 years can be considered from 40 years, as for BRCA1.',
              [ 'ptenConsensus', 'ptenErn2026' ]
            ],
            [
              'Age 75 years',
              'Decide whether to continue; consensus continues to about 75–80 years.',
              [ 'ptenForce', 'ptenConsensus' ]
            ]
          ]
        },
        {
          title: 'Refer colon and endometrial care',
          decision: 'Routine endometrial screening has not been shown to help.',
          actions: [
            [
              'Age 35 years, or earlier with symptoms or a relative with colorectal cancer before 40 years',
              'Colonoscopy every 5 years, more often with polyps (NCCN, GeneReviews). Consensus: one baseline at age 35–40 years, repeated every 1–3 years with 5 or more adenomas, a polyp 1 cm or larger, or high-grade dysplasia. ERN GENTURIS 2026: baseline at age 35–40 years, preferably in an expert center, with intervals set by polyp findings; with only hamartomas or no polyps, population screening, with a repeat after 5–10 years as an option.',
              [ 'ptenForce', 'ptenGr', 'ptenConsensus', 'ptenErn2026' ]
            ],
            [
              'No upper GI symptoms',
              'No routine upper endoscopy or small bowel studies. No colectomy for polyposis, and no aspirin or mTOR inhibitor chemoprevention, solely for PTEN.',
              [ 'ptenConsensus' ]
            ],
            [
              'At diagnosis, or by age 30–35 years',
              'Teach abnormal and postmenopausal bleeding as warning signs; evaluate with transvaginal ultrasound and endometrial biopsy.',
              [ 'ptenConsensus', 'ptenForce' ]
            ],
            [
              'Age 35 years onward',
              'NCCN: discuss endometrial biopsy every 1–2 years and transvaginal ultrasound after menopause. Consensus: routine surveillance only in trials. ERN GENTURIS 2026: surveillance should probably be offered from age 35–40 years by transvaginal ultrasound at least yearly, with biopsy considered, ideally within a trial.',
              [ 'ptenForce', 'ptenGr', 'ptenErn2026', 'ptenConsensus' ]
            ]
          ]
        },
        {
          title: 'Refer preventive surgery decisions',
          decision: 'Individualized with a specialist team.',
          actions: [
            [
              'Age 25 years onward',
              'High-risk breast team to weigh surveillance against mastectomy, which cuts breast risk about 90% without proven survival benefit; dense breasts or repeated biopsies may favor it (ERN GENTURIS 2026: offer it as an alternative to surveillance). Discuss risk-reducing medication (no PHTS-specific evidence). Tamoxifen is generally avoided with an intact uterus because of endometrial risk; after menopause raloxifene or an aromatase inhibitor, or tamoxifen after hysterectomy, can be considered with the breast team.',
              [ 'ptenForce', 'ptenConsensus', 'ptenGr', 'ptenErn2026' ]
            ],
            [
              'Childbearing complete',
              'Gynecology to discuss hysterectomy, possibly ovary-sparing (NCCN). It lowers risk without proven reduction in endometrial cancer deaths; consensus does not recommend it routinely, and ERN GENTURIS 2026 finds no clear indication but allows it in an individual discussion. Combine with any planned colorectal surgery.',
              [ 'ptenForce', 'ptenErn2026', 'ptenConsensus', 'ptenGr' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers, test relatives',
          decision: 'A PTEN result alone does not justify these.',
          actions: [
            [
              'Suspicious nodule on fine-needle aspiration',
              'Refer to thyroid surgery. GeneReviews favors total thyroidectomy, as partial surgery is followed by regrowth with similar cancer risk; consensus individualizes extent. No prophylactic thyroidectomy.',
              [ 'ptenGr', 'ptenConsensus' ]
            ],
            [
              'Headache, unsteady gait, or new neurologic signs',
              'Brain MRI for Lhermitte-Duclos disease or meningioma; refer to neurology or neurosurgery. No brain imaging without symptoms.',
              [ 'ptenGr', 'ptenForce' ]
            ],
            [
              'mTOR inhibitors (sirolimus, everolimus)',
              'Only within clinical trials.',
              [ 'ptenGr', 'ptenConsensus' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance. Children with PHTS need developmental assessment and thyroid ultrasound from age 12 years. If neither parent carries it, sibling risk is about 1% (mosaicism).',
              [ 'ptenGr', 'ptenConsensus' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run thyroid, kidney, and skin surveillance here; refer colonoscopy.',
      summary: 'Gastroenterology sets the colonoscopy interval by polyp burden.',
      steps: [
        {
          title: 'Run the annual review and surveillance',
          decision: 'Order and track thyroid, kidney, and skin studies here.',
          actions: [
            [
              'Age 18 years, or 5 years before the youngest family cancer',
              'Annual physical examination including thyroid and skin; teach warning symptoms of breast, thyroid, kidney, and colorectal cancer.',
              [ 'ptenForce', 'ptenGr', 'ptenConsensus' ]
            ],
            [
              'Adulthood, continuing any childhood schedule',
              'Thyroid ultrasound yearly (NCCN, GeneReviews). ERN GENTURIS 2026: yearly, then every 2–3 years after two scans without suspicious findings. Consensus: every 3–5 years without nodules, every 2–3 years for nodules needing no action, plus yearly TSH after age 18 years. Manage nodules by ATA criteria.',
              [ 'ptenForce', 'ptenGr', 'ptenErn2026', 'ptenConsensus' ]
            ],
            [
              'Age 40 years onward',
              'Discuss kidney imaging every 1–2 years: ultrasound (NCCN), or CT or MRI (GeneReviews). Consensus: ultrasound every 2 years from age 35–40 years, MRI optional. ERN GENTURIS 2026: a single baseline scan at age 35–40 years, preferably MRI, and no further imaging if normal.',
              [ 'ptenForce', 'ptenGr', 'ptenErn2026', 'ptenConsensus' ]
            ],
            [
              'Every year',
              'Skin examination, including for melanoma (ERN GENTURIS 2026: baseline at age 30 years, then only as the baseline findings require). Remove benign lesions only for suspected malignancy or significant symptoms; excision can cause keloids and regrowth.',
              [ 'ptenForce', 'ptenGr', 'ptenErn2026' ]
            ],
            [
              'Imaging or cancer treatment',
              'Use radiation cautiously and prefer MRI (GeneReviews), but do not withhold standard cancer treatment; no direct evidence of excess second cancers after radiotherapy or chemotherapy.',
              [ 'ptenGr', 'ptenConsensus' ]
            ],
            [ 'Every visit', 'Counsel against tobacco, excess alcohol, and obesity.', [ 'ptenConsensus' ] ]
          ]
        },
        {
          title: 'Refer for colonoscopy',
          decision: 'Interval set by polyp burden.',
          actions: [
            [
              'Age 35 years, or earlier with symptoms or a relative with colorectal cancer before 40 years',
              'Colonoscopy every 5 years, more often with polyps (NCCN, GeneReviews). Consensus: one baseline at age 35–40 years, repeated every 1–3 years with 5 or more adenomas, a polyp 1 cm or larger, or high-grade dysplasia. ERN GENTURIS 2026: baseline at age 35–40 years, preferably in an expert center, with intervals set by polyp findings; with only hamartomas or no polyps, population screening, with a repeat after 5–10 years as an option.',
              [ 'ptenForce', 'ptenGr', 'ptenConsensus', 'ptenErn2026' ]
            ],
            [
              'No upper GI symptoms',
              'No routine upper endoscopy or small bowel studies. No colectomy for polyposis, and no aspirin or mTOR inhibitor chemoprevention, solely for PTEN.',
              [ 'ptenConsensus' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers, test relatives',
          decision: 'A PTEN result alone does not justify these.',
          actions: [
            [
              'Suspicious nodule on fine-needle aspiration',
              'Refer to thyroid surgery. GeneReviews favors total thyroidectomy, as partial surgery is followed by regrowth with similar cancer risk; consensus individualizes extent. No prophylactic thyroidectomy.',
              [ 'ptenGr', 'ptenConsensus' ]
            ],
            [
              'Headache, unsteady gait, or new neurologic signs',
              'Brain MRI for Lhermitte-Duclos disease or meningioma; refer to neurology or neurosurgery. No brain imaging without symptoms.',
              [ 'ptenGr', 'ptenForce' ]
            ],
            [
              'Breast lump or nipple change',
              'Diagnostic assessment. No male breast screening solely for PTEN.',
              [ 'breastDiagnosis', 'ptenConsensus' ]
            ],
            [
              'Prostate screening',
              'Population shared decision on PSA, adjusted for family history.',
              [ 'ptenForce' ]
            ],
            [
              'mTOR inhibitors (sirolimus, everolimus)',
              'Only within clinical trials.',
              [ 'ptenGr', 'ptenConsensus' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance. Children with PHTS need developmental assessment and thyroid ultrasound from age 12 years. If neither parent carries it, sibling risk is about 1% (mosaicism).',
              [ 'ptenGr', 'ptenConsensus' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No PTEN-specific screening for prostate cancer, sarcoma, or ovarian cancer; use population screening and family history, and evaluate symptoms promptly.',
    sources: [ 'ptenForce', 'ptenConsensus', 'ptenGr' ]
  },
  otherGuidance: {
    title: 'Other guidance',
    items: [
      {
        name: 'Ovarian cancer',
        text: 'No ovarian screening and no oophorectomy solely for PTEN.',
        sources: [ 'ptenCummings', 'ptenConsensus' ],
        populations: [ 'women' ]
      },
      {
        name: 'Benign growths and vascular anomalies',
        text: 'Skin and mucosal lesions, lipomas, hemangiomas, arteriovenous malformations, and overgrowth are common; excise only for suspected malignancy or significant symptoms. Known Lhermitte-Duclos disease or meningioma needs serial brain imaging.',
        sources: [ 'ptenGr' ],
        populations: [ 'women', 'men' ]
      }
    ]
  },
  closingNote: 'After a prior cancer, coordinate with oncology: second primaries are common, especially in the breast.',
  details: [
    {
      title: 'Severity',
      text: '10-year survival 77% after breast, 87% after thyroid, and 64% after endometrial cancer, comparable to sporadic cancers. Within 10 years of a first PHTS cancer, 45.7% (95% CI 36.9–55.4%) of women and 19.8% (95% CI 8.6–41.9%) of men developed another.',
      sources: [ 'ptenPrognosis', 'ptenSecond', 'cancerPrognosis' ]
    },
    {
      title: 'Non-cancer features',
      text: 'Skin and mucosal lesions (trichilemmomas, papillomatous papules, acral keratoses) about 99% by age 40 years; macrocephaly about 94%; fibrocystic breast disease up to 67%. Autism, developmental delay, or intellectual disability in 35% of children and 23% of adults. Lhermitte-Duclos disease is rare but characteristic.',
      sources: [ 'ptenGr' ]
    },
    {
      title: 'Association evidence',
      text: 'Most estimates come from expert-center cohorts selected by Cowden criteria. The bias-corrected cohort recommends focusing surveillance on breast, endometrial, and thyroid cancer. Testing-cohort ORs could not assess men.',
      sources: [ 'ptenHendricks', 'ptenYehia', 'ptenCummings', 'ptenErn2026' ]
    },
    {
      title: 'Variant type',
      text: 'Tendencies: promoter variants in breast cancer, nonsense in colorectal, frameshift in thyroid, missense in autism. Truncating variants carry two to three times the breast risk of missense variants; phosphatase-domain variants about twice that of C2-domain variants, not statistically significant.',
      sources: [ 'ptenGr', 'ptenTan', 'ptenHendricks' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic PTEN syndrome is described. Refer to clinical genetics; the heterozygous figures may not apply.',
    sources: [ 'ptenGr' ]
  },
  notes: [
    'GeneReviews-only figures (prostate and sarcoma SIRs, non-cancer feature frequencies, benign thyroid disease, no male breast cancer among probands, sibling risk, total thyroidectomy) were taken from an earlier full-text read; NCBI Bookshelf showed a bot check in October 2026, so they need confirmation against the July 2026 update before clinical sign-off. The GeneReviews abstract confirms the surveillance schedule, including tomosynthesis.',
    'Figures are cumulative risk to the stated age, not remaining risk at the patient’s current age. Risk by age 80 years comes from a referral cohort and is likely an overestimate for a carrier found on a panel without Cowden features; the bias-corrected estimates by age 60 years in the details are lower. A risk that is not established is not a zero risk.',
    'The US schedule follows NCCN (Breast, Ovarian, Pancreatic, and Prostate Version 1.2027; Colorectal, Endometrial, Esophageal, and Gastric Version 1.2026) as summarized by FORCE (updated September 25, 2026) and GeneReviews Table 6 (July 2026 update, citing NCCN Version 3.2026); the primary NCCN text was not accessed. GeneReviews gives endometrial symptom assessment from age 30 years in its summary and age 35 years in its tables.',
    'International guidance differs and is shown, not merged: the 2025 International PHTS Consensus (breast MRI from age 25 years, mammography from age 40 years, thyroid ultrasound every 2–5 years, no routine endometrial surveillance or hysterectomy, no male breast screening) and the ERN GENTURIS 2026 update (Hoogerbrugge et al., read in full; breast MRI from age 25 years, thyroid ultrasound from age 10–18 years yearly then every 2–3 years, endometrial ultrasound from 35–40 years ideally in a trial, single baseline kidney imaging, colonoscopy, and skin examination). It supersedes ERN GENTURIS 2020, which is no longer cited.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'ptenYehia', 'ptenHendricks', 'ptenForce', 'ptenGr', 'ptenConsensus', 'ptenErn2026' ],
  sources: {
    ptenGr: {
      title: 'PTEN hamartoma tumor syndrome',
      label: 'GeneReviews · PHTS',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1488/',
      type: 'Clinical reference · July 2026 update',
      note: 'Tramontana and Yehia. Table 2 lifetime risks, benign features, Table 6 surveillance citing NCCN Version 3.2026, risk-reducing surgery, radiation caution, mTOR inhibitors, mosaicism, genotype-phenotype tendencies, prevalence. Read through the NCBI /sites/ path.'
    },
    ptenForce: {
      title: 'PTEN: screening and risk-reduction recommendations',
      label: 'FORCE · PTEN risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/pten/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Breast, Ovarian, Pancreatic, and Prostate Version 1.2027. Annual examination from age 18 years, breast MRI and mammography from age 30 years, colonoscopy every 5 years from age 35 years, kidney ultrasound every 1–2 years from age 40 years, endometrial biopsy discussion from age 35 years. Page updated September 25, 2026.'
    },
    ptenForceRisk: {
      title: 'PTEN: cancer risks',
      label: 'FORCE · PTEN cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/pten/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'NCCN risk to age 80 years: breast 40–60%, endometrial 28%, thyroid cancer and benign thyroid growths combined 35% (row label "Thyroid cancer (and benign thyroid growths)"), kidney 34%, colorectal 9–20%, melanoma 6%; general-population lifetime comparisons (breast 12.5%, endometrial 3.1%, thyroid 1%, kidney 1–2%, colorectal 2.4%, melanoma 2.5%). Page updated September 13, 2026.'
    },
    ptenYehia: {
      title: 'Longitudinal analysis of cancer risk in children and adults with germline PTEN variants',
      label: 'Yehia et al. · JAMA Netw Open 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10126871/',
      type: 'Prospective referral cohort',
      note: '701 carriers, Cleveland Clinic program. Cumulative incidence by age 80 years: breast 91%, endometrial 48%, thyroid 33%, kidney 30%, colorectal 17%, melanoma 5%; tier 1 (pathogenic or likely pathogenic) figures and SEER SIRs.'
    },
    ptenTan: {
      title: 'Lifetime cancer risks in individuals with germline PTEN mutations',
      label: 'Tan et al. · Clin Cancer Res 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3261579/',
      type: 'Prospective referral cohort',
      note: 'Abstract read. 368 carriers; estimated lifetime risks breast 85.2%, thyroid 35.2%, endometrial 28.2%, colorectal 9.0%, kidney 33.6%, melanoma 6%; promoter variants with breast and nonsense variants with colorectal cancer.'
    },
    ptenBubien: {
      title: 'High cumulative risks of cancer in patients with PTEN hamartoma tumour syndrome',
      label: 'Bubien et al. · J Med Genet 2013',
      url: 'https://doi.org/10.1136/jmedgenet-2012-101339',
      type: 'Clinic cohort',
      note: 'Abstract read. 146 French carriers; by age 70 years any cancer 85%, female breast 77%, thyroid 38%; sex-specific thyroid and melanoma SIRs.'
    },
    ptenHendricks: {
      title: 'Cancer risks by sex and variant type in PTEN hamartoma tumor syndrome',
      label: 'Hendricks et al. · J Natl Cancer Inst 2023',
      url: 'https://doi.org/10.1093/jnci/djac188',
      type: 'European cohort with ascertainment correction',
      note: 'Abstract read. 455 adults; bias-corrected risks by age 60 years: breast 54.3–75.8%, endometrial 6.4–22.1%, thyroid 8.9–20.5%, colorectal, kidney, and melanoma each below 10%; higher breast risk with truncating and phosphatase-domain variants.'
    },
    ptenCummings: {
      title: 'Cancer risk associated with PTEN pathogenic variants identified using multigene hereditary cancer panel testing',
      label: 'Cummings et al. · JCO Precis Oncol 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9928870/',
      type: 'Clinical testing cohort',
      note: '727,091 people tested, 193 PTEN carriers; adjusted ORs: female breast 7.88, endometrial 13.51, thyroid 4.88, colon polyposis 31.60, ovarian 3.77, nonpolyposis colorectal 1.31 (not significant).'
    },
    ptenBreastOdds: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Breast Cancer Association Consortium · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Population-based case-control study',
      note: 'PTEN protein-truncating variants OR 2.25 (95% CI 0.85–6.00) in population-based studies, 14 case and 6 control carriers.'
    },
    ptenCarriers: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. · NEJM 2021 (CARRIERS)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8127622/',
      type: 'Population-based case-control study',
      note: '8 PTEN carriers among cases and 3 among controls; too few for a stable OR.'
    },
    ptenSecond: {
      title: 'The risk of a second primary cancer in PTEN hamartoma tumor syndrome (PHTS)',
      label: 'Hendricks et al. · Genet Med 2025',
      url: 'https://doi.org/10.1016/j.gim.2025.101467',
      type: 'European cohort',
      note: 'Abstract read. 279 adults with cancer; 10-year PHTS-related second primary cancer risk 45.7% in women and 19.8% in men; second breast cancer 45.6% at 10 years.'
    },
    ptenPrognosis: {
      title: 'Cancer prognosis and treatment results in patients with PTEN hamartoma tumour syndrome (PHTS): a European cohort study',
      label: 'Hendricks et al. · BJC Rep 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12137667/',
      type: 'European cohort',
      note: 'Abstract read. 10-year overall survival: breast 77%, thyroid 87%, endometrial 64%; prognosis comparable to sporadic cancers.'
    },
    ptenConsensus: {
      title: 'Cancer and overgrowth manifestations of PTEN hamartoma tumor syndrome: management recommendations from the International PHTS Consensus Guidelines Working Group',
      label: 'Dhawan et al. · Clin Cancer Res 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12010961/',
      type: 'International consensus guideline (modified Delphi)',
      note: 'Breast MRI from age 25 years and mammography with tomosynthesis from age 40 years; no male breast screening; thyroid ultrasound from age 12 years every 2–5 years; no routine endometrial surveillance or hysterectomy; baseline colonoscopy at age 35–40 years; kidney ultrasound every 2 years from age 35–40 years; no chemoprevention with aspirin or mTOR inhibitors. Skin cancer deferred to a separate dermatology guideline.'
    },
    ptenErn2026: {
      title: 'ERN GENTURIS cancer surveillance guideline for individuals with PTEN hamartoma tumour syndrome (PHTS)',
      label: 'Hoogerbrugge et al. · Eur J Hum Genet 2026',
      url: 'https://doi.org/10.1038/s41431-026-02181-z',
      type: 'European reference network guideline update',
      note: 'Published July 16, 2026; read in full text on nature.com, including Tables 1–3. Supersedes Tischkowitz 2020. Yearly breast MRI from age 25 years, mammography every 1–2 years considered from 40 years as for BRCA1, risk-reducing mastectomy offered from 25 years; thyroid ultrasound starting at age 10–18 years, yearly then every 2–3 years after two normal scans; endometrial surveillance probably from 35–40 years by transvaginal ultrasound at least yearly, biopsy considered, ideally in a trial; no clear indication for hysterectomy; single baseline kidney imaging at 35–40 years, preferably MRI; baseline colonoscopy at 35–40 years in an expert center, intervals by polyp findings; baseline skin examination at 30 years. States a preponderance of papillary kidney cancers on small numbers.'
    }
  }
};
