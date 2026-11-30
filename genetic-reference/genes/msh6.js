// MSH6 (Lynch syndrome), heterozygous. Built to the MLH1 structure.
// Risk measure is cumulative incidence by age 75 years (PLSD 2023 Supplementary Table S5), not age 80.
export default {
  symbol: 'MSH6',
  meta: {
    full: 'mutS homolog 6',
    sub: 'Lynch syndrome',
    tags: 'Lynch Endometrial Colorectal Ovarian Uterine Urothelial Constitutional mismatch repair deficiency'
  },
  genotype: 'Heterozygous',
  summary: 'MSH6 variants cause Lynch syndrome dominated by endometrial cancer: 45.7% by age 75 years, median age 60 years. Colorectal risk is lower and later than with MLH1 or MSH2, about 16–17% by age 75 years; other cancers are uncommon.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 75 years (%)' } ],
    rows: [
      { id: 'colorectal', name: 'Colorectal cancer', women: { risk: '17.3%' }, men: { risk: '16.4%' } },
      { id: 'endometrial', name: 'Endometrial cancer', women: { risk: '45.7%' }, men: null },
      { id: 'ovarian', name: 'Ovarian cancer', women: { risk: '6.3%' }, men: null },
      { id: 'kidney-ureter', name: 'Kidney and ureter cancer', women: { risk: '3.9%' }, men: { risk: '3.3%' } },
      { id: 'bladder', name: 'Bladder cancer', women: { risk: '2.6%' }, men: { risk: '9.0%' } },
      {
        id: 'gastric',
        name: 'Gastric cancer',
        women: { risk: '0.7%', preliminary: true },
        men: { risk: '0.7%', preliminary: true }
      },
      {
        id: 'small-bowel',
        name: 'Small bowel cancer',
        women: { risk: '0.6%', preliminary: true },
        men: { risk: '2.8%', preliminary: true }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: '2.2%', preliminary: true },
        men: { risk: '1.2%', preliminary: true }
      },
      {
        id: 'biliary',
        name: 'Biliary tract cancer',
        women: { risk: '0%', preliminary: true },
        men: { risk: '0%', preliminary: true }
      },
      { id: 'prostate', name: 'Prostate cancer', women: null, men: { risk: '7.0%', preliminary: true } },
      {
        id: 'brain',
        name: 'Brain tumor',
        women: { risk: '1.2%', preliminary: true },
        men: { risk: '0.8%', preliminary: true }
      },
      {
        id: 'sebaceous',
        name: 'Sebaceous skin tumors',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '15.1%', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      }
    ],
    note: 'Cumulative incidence from age 25 years under colonoscopy surveillance; 0% means none observed. No row pools both sexes; gastric and biliary tract figures are each sex’s own and happen to match. † Preliminary or weak association.'
  },
  riskDetails: {
    notes: [
      'Risks come from 1,649 MSH6 carriers (884 women, 765 men), mostly from family cancer clinics, entering later (mean age about 48 years) with shorter follow-up than MLH1 or MSH2, so CIs are wide; population comparisons run to age 64 years. BioBank Japan ORs pool sexes; 23 MSH6 carriers among controls make them more precise than for MLH1 or MSH2.'
    ],
    sections: [
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: '17.3% by age 75 years (95% CI 11.2–26.3%); 4.0% by 50 years. By 65 years: colon 10%, rectum 4%, against 0.45% and 0.3% in the population. Median age 60.1 years. UK Biobank: 11.0% by 70 years (95% CI 6.6–18.1%). Sexes pooled: OR 6.28 (95% CI 3.88–10.18; 61 carriers among 16,470 cases). NCCN: 10–44% lifetime. Metachronous colorectal cancer about 31% by age 75 years.'
          },
          {
            label: 'Men',
            text: '16.4% by age 75 years (95% CI 8.8–29.4%); 6.9% by 50 years, 2.7% by 30 years. By 65 years: colon 13%, rectum 5%, against 0.6% and 0.5%. Median age 55.1 years. UK Biobank: 14.6% by 70 years (95% CI 9.1–23.0%). Sexes pooled: OR 6.28 (95% CI 3.88–10.18; 61 carriers among 16,470 cases). NCCN: 10–44% lifetime. Metachronous colorectal cancer about 31% by age 75 years.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6GrRisk', 'msh6Ukb', 'msh6Bbj', 'msh6ForceRisk', 'lynch' ]
      },
      {
        title: 'Endometrial cancer',
        rows: [
          {
            label: 'Women',
            text: '45.7% by age 75 years (95% CI 35.6–57.0%); 1.1% by 40 years, 8.6% by 50 years, 22.8% by 60 years. By 65 years: 32% against 0.6%. Median age 60.0 years. UK Biobank (290 carriers): 32.4% by 70 years (95% CI 23.5–43.5%). OR 148.21 (95% CI 46.35–473.89; 59 of 2,286 cases); MSH6 was the most common mismatch repair gene in endometrial cancer (2.6% of cases). NCCN: 16–49%.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6GrRisk', 'msh6Ukb', 'msh6Bbj', 'msh6ForceRisk' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: '6.3% by age 75 years (95% CI 2.6–15.2%); 1.1% by 40 years, 1.9% by 50 years. By 65 years: 3% against 0.5%. Median age 65.5 years. OR 29.49 (95% CI 7.99–108.84; 10 of 1,715 cases). US testing series: standardized risk ratio 5.04 (95% CI 3.70–6.70). No deaths from ovarian cancer diagnosed before age 50 years. NCCN: up to 13%.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6GrRisk', 'msh6Bbj', 'msh6Ovarian', 'msh6FourLynch', 'msh6ForceRisk' ]
      },
      {
        title: 'Kidney and ureter cancer',
        rows: [
          {
            label: 'Women',
            text: '3.9% by age 75 years (95% CI 1.8–8.6%). By 65 years: 3% against 0.2% for kidney cancer. Median age 62.0 years. Sexes pooled: ureteral OR 27.79 (95% CI 3.61–213.79; 1 of 56 cases), nominally significant; no carriers among 1,404 renal cases. NCCN: up to 5.5%.'
          },
          {
            label: 'Men',
            text: '3.3% by age 75 years (95% CI 1.2–8.7%). By 65 years: 1% against 0.35%. Median age 65.7 years. Sexes pooled: ureteral OR 27.79 (95% CI 3.61–213.79; 1 of 56 cases), nominally significant; no carriers among 1,404 renal cases. NCCN: up to 5.5%.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6GrRisk', 'msh6Bbj', 'msh6ForceRisk' ]
      },
      {
        title: 'Bladder cancer',
        rows: [
          {
            label: 'Women',
            text: '2.6% by age 75 years (95% CI 1.0–6.8%). By 65 years: 2% against 0.1%. Median age 61.1 years. Sexes pooled: OR 1.07 (95% CI 0.14–8.05; 1 of 1,119 cases); no association. NCCN: up to 8.2%.'
          },
          {
            label: 'Men',
            text: '9.0% by age 75 years (95% CI 4.7–16.9%), from 3.0% at 70 years. By 65 years: 3% against 0.35%. Median age 71.2 years. Sexes pooled: OR 1.07 (95% CI 0.14–8.05; 1 of 1,119 cases); no association. NCCN: up to 8.2%.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6GrRisk', 'msh6Bbj', 'msh6ForceRisk' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          {
            label: 'Women',
            text: '0.7% by age 75 years (95% CI 0.1–4.7%). By 65 years: 0.7% against 0.3%. Median age 62.5 years. Sexes pooled: OR 2.25 (95% CI 1.24–4.10; 21 of 12,907 cases), nominally significant, in a population with high gastric incidence. NCCN: under 1–7.9%.'
          },
          {
            label: 'Men',
            text: '0.7% by age 75 years (95% CI 0.1–4.9%). By 65 years: 0.7% against 0.6%. Median age 52.5 years. Sexes pooled: OR 2.25 (95% CI 1.24–4.10; 21 of 12,907 cases), nominally significant, in a population with high gastric incidence. NCCN: under 1–7.9%.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6GrRisk', 'msh6Bbj', 'msh6ForceRisk' ]
      },
      {
        title: 'Small bowel cancer',
        rows: [
          {
            label: 'Women',
            text: '0.6% by age 75 years (95% CI 0.1–4.0%). Median age 57.5 years. No OR. NCCN: under 1–4%.'
          },
          {
            label: 'Men',
            text: '2.8% by age 75 years (95% CI 0.9–8.7%). Median age 68.8 years. No OR. NCCN: under 1–4%.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6ForceRisk' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: '2.2% by age 75 years (95% CI 0.7–6.8%). By 65 years: 0.7% against 0.2%. Median age 66.4 years. No significant association with sexes pooled: OR 1.98 (95% CI 0.77–4.14; 6 of 2,999 US cases against gnomAD); OR 1.30 (95% CI 0.17–9.65, BioBank Japan). Dutch prospective study: 0.2% by age 70 years. NCCN: up to 2%, against 1.7% in the population.'
          },
          {
            label: 'Men',
            text: '1.2% by age 75 years (95% CI 0.2–8.1%). By 65 years: 0% against 0.25%. No significant association with sexes pooled: OR 1.98 (95% CI 0.77–4.14; 6 of 2,999 US cases against gnomAD); OR 1.30 (95% CI 0.17–9.65, BioBank Japan). Dutch prospective study: 0.2% by age 70 years. NCCN: up to 2%, against 1.7% in the population.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6GrRisk', 'msh6PancreasOdds', 'msh6Bbj', 'lynch', 'msh6ForceRisk' ]
      },
      {
        title: 'Biliary tract cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: None observed, so no CI; not evidence of zero risk. No carriers among 1,030 Japanese cases. NCCN: 0.2–1.0%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: None observed, so no CI; not evidence of zero risk. No carriers among 1,030 Japanese cases. NCCN: 0.2–1.0%.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6Bbj', 'msh6ForceRisk' ]
      },
      {
        title: 'Prostate cancer',
        rows: [
          {
            label: 'Men',
            text: '7.0% by age 75 years (95% CI 3.5–13.7%). By 65 years: 3% against 1%. Median age 65.9 years. OR 0.73 (95% CI 0.32–1.70; 8 of 12,231 cases); no association. NCCN: possibly elevated, not quantified.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6GrRisk', 'msh6Bbj', 'msh6ForceRisk' ]
      },
      {
        title: 'Brain tumor',
        rows: [
          {
            label: 'Women',
            text: '1.2% by age 75 years (95% CI 0.3–4.6%). By 65 years: 1% against 0.2%. Median age 54.9 years. No OR (no carriers among 201 cases). NCCN: 0.8–1.8%.'
          },
          {
            label: 'Men',
            text: '0.8% by age 75 years (95% CI 0.1–5.3%). By 65 years: 1% against 0.25%. Median age 62.5 years. No OR (no carriers among 201 cases). NCCN: 0.8–1.8%.'
          }
        ],
        sources: [ 'msh6Plsd2023', 'msh6GrRisk', 'msh6Bbj', 'msh6ForceRisk' ]
      },
      {
        title: 'Sebaceous skin tumors',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: No MSH6 estimate. Sebaceous neoplasms in Lynch syndrome arise most often with MSH2.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: No MSH6 estimate. Sebaceous neoplasms in Lynch syndrome arise most often with MSH2.'
          }
        ],
        sources: [ 'lynch', 'msh6Plsd2023', 'msh6ForceRisk' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '15.1% by age 75 years (95% CI 9.7–23.1%); median age 62.7 years. PLSD does not consider it a Lynch cancer. Mixed evidence: truncating-variant OR 1.96 (95% CI 1.15–3.33, BCAC) and 7.86 (95% CI 2.25–27.40, BioBank Japan), both nominally significant; no excess in UK Biobank. BCAC could not classify MSH6 as a breast cancer gene.'
          },
          { label: 'Men', text: 'No estimate.' }
        ],
        sources: [ 'msh6Plsd2023', 'msh6BreastOdds', 'msh6Bbj', 'msh6Ukb', 'msh6ForceRisk' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run colonoscopy and aspirin here; refer for risk-reducing hysterectomy.',
      summary: 'Hysterectomy after childbearing, around age 40 years, is the main prevention.',
      steps: [
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Track due dates here; gastroenterology performs and interprets.',
          actions: [
            [
              'Age 30–35 years, or 2–5 years before the earliest family colorectal cancer if before age 30 years',
              'High-quality colonoscopy with polyp removal every 1–3 years. Past the start age: arrange it now.',
              [ 'msh6GrSurveillance', 'msh6Force' ]
            ],
            [
              'Age over 40 years, or prior colorectal cancer or adenoma',
              'Favor the shorter end of the interval.',
              [ 'msh6Force' ]
            ],
            [
              'Age 30–40 years',
              'Discuss upper endoscopy with random gastric biopsies for H. pylori, autoimmune gastritis, and intestinal metaplasia, every 2–4 years. NCCN lists it for MSH6; GeneReviews limits it to added risk such as gastric cancer family history or Asian ancestry. Gastric risk is 0.7% by age 75 years.',
              [ 'msh6Force', 'msh6GrSurveillance', 'msh6Plsd2023' ]
            ],
            [
              'H. pylori found, or no upper endoscopy planned',
              'Treat H. pylori; without endoscopy, test noninvasively and treat if positive.',
              [ 'msh6Force', 'lynch' ]
            ],
            [ 'No colorectal neoplasia', 'No prophylactic colectomy for MSH6.', [ 'lynch', 'msh6Mallorca' ] ]
          ]
        },
        {
          title: 'Discuss aspirin and lifestyle',
          decision: 'Bleeding risk and preference set the dose.',
          actions: [
            [
              'Adult, no aspirin contraindication',
              'Discuss daily aspirin. CAPP2: 600 mg daily for about 2 years cut colorectal cancer over 10 years (HR 0.65, 95% CI 0.43–0.97); CaPP3: 100 mg similar with fewer bleeds, non-inferiority not shown. EHTG/ESCP: at least 75–100 mg daily for all Lynch carriers, more with higher body mass.',
              [ 'msh6Capp2', 'msh6Capp3', 'msh6Mallorca', 'lynch' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, physical activity, and limited alcohol (mostly observational evidence).',
              [ 'msh6Mallorca', 'lynch' ]
            ]
          ]
        },
        {
          title: 'Set gynecologic surveillance',
          decision: 'Routine imaging has not been shown to reduce deaths.',
          actions: [
            [
              'At least yearly',
              'Ask about abnormal or postmenopausal bleeding and persistent pelvic or abdominal pain, bloating, early satiety, or urinary urgency; arrange prompt endometrial biopsy or pelvic evaluation.',
              [ 'msh6GrSurveillance', 'msh6Manchester' ]
            ],
            [
              'Age 30–35 years onward, while surgery is deferred',
              'Optional endometrial biopsy every 1–2 years, and transvaginal ultrasound after menopause if preferred; benefit unproven, and the Manchester consensus advises against routine invasive surveillance. No transvaginal ultrasound or CA-125 for ovarian screening.',
              [ 'msh6GrSurveillance', 'msh6Manchester', 'msh6Force' ]
            ],
            [
              'Contraception needed',
              'Combined oral contraceptives or a progestin IUD may lower endometrial and ovarian risk (limited evidence).',
              [ 'msh6Force', 'msh6Manchester' ]
            ]
          ]
        },
        {
          title: 'Refer for hysterectomy; decide ovaries separately',
          decision: 'Ovarian risk is lower and later than with MLH1 or MSH2.',
          actions: [
            [
              'Age 40 years onward, childbearing complete',
              'Refer to gynecologic oncology for total hysterectomy with salpingectomy after age 40 years or around childbearing plans (NCCN). Manchester recommends hysterectomy with bilateral salpingo-oophorectomy, for MSH6 after age 40 years; EHTG/PLSD advises against oophorectomy before age 50 years for prevention alone. Endometrial risk is 1.1% by age 40 years, 8.6% by 50 years, and 22.8% by 60 years.',
              [ 'msh6Force', 'msh6Manchester', 'msh6FourLynch', 'msh6Plsd2023' ]
            ],
            [
              'Before surgery',
              'Endometrial biopsy and pelvic ultrasound to exclude occult cancer (Manchester, grade C), particularly with symptoms.',
              [ 'msh6Manchester' ]
            ],
            [
              'Ovary removal',
              'Discuss whether and when. NCCN notes RRSO benefit for MSH6 is unproven; EHTG/PLSD considers oophorectomy before age 50 years solely for prevention unwarranted. Ovarian risk is 1.9% by age 50 years and 6.3% by 75 years.',
              [ 'msh6Force', 'msh6FourLynch', 'msh6Plsd2023' ]
            ],
            [
              'Premenopausal oophorectomy',
              'Estrogen-only hormone therapy, preferably transdermal, until about age 51 years.',
              [ 'msh6Manchester' ]
            ],
            [
              'Colorectal surgery planned or colonoscopy overdue',
              'Combine procedures when feasible; update colonoscopy at gynecologic surgery.',
              [ 'msh6Manchester' ]
            ]
          ]
        },
        {
          title: 'Act on triggers, test relatives',
          decision: 'Apart from the skin examination, the result alone does not justify these.',
          actions: [
            [
              'First- or second-degree relative with pancreatic cancer, same side of the family',
              'Refer to a high-risk pancreatic program to discuss annual MRI/MRCP and/or endoscopic ultrasound from age 50 years, or 10 years before the earliest family diagnosis. Otherwise, no pancreatic screening.',
              [ 'msh6GrSurveillance', 'msh6Force' ]
            ],
            [
              'Relative with bladder, ureter, or kidney cancer',
              'Discuss annual urinalysis from age 30–35 years; no urinary screening has shown a mortality benefit. Urine cytology only for MSH2 or a urothelial family history.',
              [ 'msh6GrSurveillance', 'msh6Force', 'msh6Mallorca' ]
            ],
            [
              'Iron-deficiency anemia, gastrointestinal bleeding, or unexplained abdominal pain',
              'Refer for capsule endoscopy and/or small bowel enterography. No small bowel screening without symptoms.',
              [ 'msh6GrSurveillance' ]
            ],
            [
              'Every 1–2 years, or any sebaceous adenoma, sebaceous carcinoma, or keratoacanthoma',
              'Discuss a skin examination every 1–2 years with a clinician familiar with Lynch skin lesions; refer any such lesion to dermatology.',
              [ 'msh6Force', 'lynch' ]
            ],
            [
              'New persistent headache, seizure, or focal neurologic symptoms',
              'Evaluate promptly; no routine brain screening.',
              [ 'msh6Force' ]
            ],
            [
              'Cancer genetics',
              'Confirm the exact variant. Test first-degree relatives (50% per child; siblings at risk even without parental cancer), usually from age 18 years; negative relatives follow population screening. MSH6 cancers come later and mainly affect women, so family history can look unremarkable. If a partner also carries an MSH6 variant, each child has a 25% chance of constitutional mismatch repair deficiency.',
              [ 'lynch', 'msh6Cmmrd', 'msh6FourLynch' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run colonoscopy and aspirin here; refer other screening on family history.',
      summary: 'Colorectal cancer is the main risk in men.',
      steps: [
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Track due dates here; gastroenterology performs and interprets.',
          actions: [
            [
              'Age 30–35 years, or 2–5 years before the earliest family colorectal cancer if before age 30 years',
              'High-quality colonoscopy with polyp removal every 1–3 years. Past the start age: arrange it now.',
              [ 'msh6GrSurveillance', 'msh6Force' ]
            ],
            [ 'All men', 'Favor the shorter end of the interval.', [ 'msh6Force' ] ],
            [
              'Age 30–40 years',
              'Discuss upper endoscopy with random gastric biopsies for H. pylori, autoimmune gastritis, and intestinal metaplasia, every 2–4 years. NCCN lists it for MSH6; GeneReviews limits it to added risk such as gastric cancer family history or Asian ancestry. Gastric risk is 0.7% by age 75 years.',
              [ 'msh6Force', 'msh6GrSurveillance', 'msh6Plsd2023' ]
            ],
            [
              'H. pylori found, or no upper endoscopy planned',
              'Treat H. pylori; without endoscopy, test noninvasively and treat if positive.',
              [ 'msh6Force', 'lynch' ]
            ],
            [ 'No colorectal neoplasia', 'No prophylactic colectomy for MSH6.', [ 'lynch', 'msh6Mallorca' ] ]
          ]
        },
        {
          title: 'Discuss aspirin and lifestyle',
          decision: 'Bleeding risk and preference set the dose.',
          actions: [
            [
              'Adult, no aspirin contraindication',
              'Discuss daily aspirin. CAPP2: 600 mg daily for about 2 years cut colorectal cancer over 10 years (HR 0.65, 95% CI 0.43–0.97); CaPP3: 100 mg similar with fewer bleeds, non-inferiority not shown. EHTG/ESCP: at least 75–100 mg daily for all Lynch carriers, more with higher body mass.',
              [ 'msh6Capp2', 'msh6Capp3', 'msh6Mallorca', 'lynch' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, physical activity, and limited alcohol (mostly observational evidence).',
              [ 'msh6Mallorca', 'lynch' ]
            ]
          ]
        },
        {
          title: 'Act on triggers, test relatives',
          decision: 'Each needs a trigger or patient choice.',
          actions: [
            [
              'Prostate screening, from age 40 years',
              'NCCN lists a PSA discussion from age 40 years. Risk is uncertain (7.0% by age 75 years; no association in BioBank Japan); the earlier start is a guideline judgment, not a proven benefit.',
              [ 'msh6Force', 'msh6Plsd2023', 'msh6Bbj' ]
            ],
            [
              'First- or second-degree relative with pancreatic cancer, same side of the family',
              'Refer to a high-risk pancreatic program to discuss annual MRI/MRCP and/or endoscopic ultrasound from age 50 years, or 10 years before the earliest family diagnosis. Otherwise, no pancreatic screening.',
              [ 'msh6GrSurveillance', 'msh6Force' ]
            ],
            [
              'Relative with bladder, ureter, or kidney cancer',
              'Discuss annual urinalysis from age 30–35 years; no urinary screening has shown a mortality benefit. Urine cytology only for MSH2 or a urothelial family history.',
              [ 'msh6GrSurveillance', 'msh6Force', 'msh6Mallorca' ]
            ],
            [
              'Iron-deficiency anemia, gastrointestinal bleeding, or unexplained abdominal pain',
              'Refer for capsule endoscopy and/or small bowel enterography. No small bowel screening without symptoms.',
              [ 'msh6GrSurveillance' ]
            ],
            [
              'Every 1–2 years, or any sebaceous adenoma, sebaceous carcinoma, or keratoacanthoma',
              'Discuss a skin examination every 1–2 years with a clinician familiar with Lynch skin lesions; refer any such lesion to dermatology.',
              [ 'msh6Force', 'lynch' ]
            ],
            [
              'New persistent headache, seizure, or focal neurologic symptoms',
              'Evaluate promptly; no routine brain screening.',
              [ 'msh6Force' ]
            ],
            [
              'Cancer genetics',
              'Confirm the exact variant. Test first-degree relatives (50% per child; siblings at risk even without parental cancer), usually from age 18 years; negative relatives follow population screening. MSH6 cancers come later and mainly affect women, so family history can look unremarkable. If a partner also carries an MSH6 variant, each child has a 25% chance of constitutional mismatch repair deficiency.',
              [ 'lynch', 'msh6Cmmrd', 'msh6FourLynch' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Biliary tract, brain, and breast cancers: no MSH6-specific screening; population screening adjusted for family history.',
    sources: [ 'msh6GrSurveillance', 'msh6Force' ]
  },
  otherGuidance: {
    title: 'Other cancer guidance',
    items: [
      {
        name: 'Kidney, ureter, and bladder cancer',
        text: 'Bladder risk in men is mostly after age 70 years. GeneReviews lists annual urinalysis from age 30–35 years as an option for all Lynch carriers; NCCN limits it for MSH6 to a urothelial family history. EHTG/ESCP found no proven benefit.',
        sources: [ 'msh6Plsd2023', 'msh6GrSurveillance', 'msh6Force', 'msh6Mallorca' ]
      }
    ]
  },
  closingNote: 'After a Lynch cancer, coordinate with the treating team; surveillance of remaining organs continues.',
  details: [
    {
      title: 'Severity',
      text: '10-year survival after colon cancer before age 65 years: 85%; after endometrial cancer: 89% (wide CIs). Penetrance is high in women and low in men.',
      sources: [ 'msh6Plsd2023', 'msh6FourLynch', 'cancerPrognosis' ]
    },
    {
      title: 'Why colonoscopy starts later',
      text: 'Colorectal risk by age 50 years is 4.0% in women and 6.9% in men, so US guidance starts at 30–35 years and EHTG/ESCP at 35 years, against 20–25 years for MLH1 and MSH2. A family history of colorectal cancer before age 30 years moves the start earlier.',
      sources: [ 'msh6Plsd2023', 'msh6GrSurveillance', 'msh6Mallorca' ]
    },
    {
      title: 'Association evidence',
      text: 'In UK Biobank (290 unselected MSH6 carriers), colorectal and endometrial risks by age 70 years were similar to PLSD, so estimates appear to apply to incidental carriers. BioBank Japan confirms colorectal, endometrial, and ovarian association at study-wide significance.',
      sources: [ 'msh6Plsd2023', 'msh6Ukb', 'msh6Bbj' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Metachronous risk is lower than with MLH1 or MSH2; segmental resection is often reasonable for a first colon cancer. MSH6-deficient tumors may show only low-level microsatellite instability, so immunohistochemistry is more sensitive than MSI testing. Metastatic or unresectable mismatch repair-deficient tumors are candidates for immune checkpoint inhibitors.',
      sources: [ 'lynch', 'msh6Mallorca' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. Biallelic MSH6 variants cause constitutional mismatch repair deficiency (CMMRD); MSH6 accounts for over 20% of cases. About half develop cancer by age 10 years and 80–90% before 18 years, including high-grade brain tumors, hematologic cancers such as T-cell lymphoblastic lymphoma, and Lynch-spectrum cancers. ERN GENTURIS: examination every 6 months, brain MRI every 6 months from age 2 to 20 years, and colonoscopy at least yearly from 6 years, under a specialist pediatric and genetics team.',
    sources: [ 'msh6Cmmrd', 'lynch' ]
  },
  notes: [
    'Risk figures are PLSD cumulative incidence to age 75 years, the database horizon, not age 80 years. Carriers were followed under colonoscopy surveillance; organ removal ended follow-up for that organ. Figures are cumulative from age 25 years, not remaining risk at the patient’s current age; the PLSD calculator at plsd.eu gives remaining risk by age, sex, and gene.',
    'The screening schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, and Gastric) and Version 1.2027 (Breast, Ovarian, Pancreatic, and Prostate) as summarized in GeneReviews Table 8 (September 2026 update) and by FORCE; the primary NCCN document was not accessed. The two summaries differ for MSH6 on upper endoscopy (FORCE lists it for all MSH6 carriers; GeneReviews only with added risk factors) and on prostate screening (FORCE lists a PSA discussion from age 40 years; GeneReviews defers to population screening). NCCN lifetime ranges in the details are from FORCE, and their age horizon was not verified.',
    'International guidance differs. EHTG/ESCP (2021) starts colonoscopy at age 35 years with a 2–3 year interval and found no proven benefit from gastric, small bowel, pancreatic, urinary tract, or prostate surveillance. The Manchester consensus, endorsed by EHTG/ESCP, does not recommend routine invasive gynecologic surveillance. ESMO and ESGO guidance were not accessed for this page.',
    'MSH6 estimates rest on fewer carriers than MLH1 or MSH2, so the PLSD intervals are wide, and several organ risks above are close to population levels. Exact variant, family history, prior cancer, prior surgery, and organs present change management. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'msh6Plsd2023',
    'msh6PlsdTool',
    'msh6GrSurveillance',
    'msh6Force',
    'msh6ForceRisk',
    'msh6Mallorca',
    'msh6Manchester'
  ],
  sources: {
    msh6GrRisk: {
      title: 'Lynch syndrome: cancer risks by gene by age 65 years',
      label: 'GeneReviews · Table 3',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1211/table/hnpcc.T.lynch_syndrome_cancer_risks_by_g/?report=objectonly',
      type: 'Clinical reference · September 2026',
      note: 'MSH6 risk by age 65 years from PLSD 2023, set against worldwide general-population risk to age 64 years. Read through the NCBI /sites/ path.'
    },
    msh6GrSurveillance: {
      title: 'Lynch syndrome: recommended surveillance',
      label: 'GeneReviews · Table 8',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1211/table/hnpcc.T.lynch_syndrome_recommended_surve/?report=objectonly',
      type: 'Clinical reference · Table 8',
      note: 'US recommendations summarized from NCCN Version 1.2026; primary NCCN text was not independently accessed. MSH6: colonoscopy every 1–3 years from age 30–35 years or 2–5 years before the earliest family colorectal cancer; upper endoscopy every 2–4 years from age 30–40 years in those with additional risk factors.'
    },
    msh6Plsd2023: {
      title: 'Mortality by age, gene and gender in carriers of pathogenic mismatch repair gene variants receiving surveillance for early cancer diagnosis and treatment: a report from the Prospective Lynch Syndrome Database',
      label: 'Dominguez-Valentin et al. · EClinicalMedicine 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10166779/',
      type: 'Prospective observational cohort',
      note: 'Supplementary Table S5: MSH6 cumulative incidence by organ, sex, and age to 75 years. Supplementary Table S1: carriers and follow-up. Table 3: median age at diagnosis. Text: 10-year survival by gene.'
    },
    msh6PlsdTool: {
      title: 'PLSD cancer risk calculator',
      label: 'PLSD · plsd.eu version 5',
      url: 'https://www.plsd.eu/',
      type: 'Online risk tool',
      note: 'Remaining cumulative risk by current age, sex, and gene for carriers under colonoscopy; version 5 corresponds to the 2023 PLSD reports.'
    },
    msh6Ukb: {
      title: 'Estimating cancer risk in carriers of Lynch syndrome variants in UK Biobank',
      label: 'Fummey et al. · J Med Genet 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11420727/',
      type: 'Population-based cohort',
      note: '290 MSH6 carriers among 454,756 participants. MSH6 colorectal cancer by age 70 years: 14.6% men, 11.0% women; endometrial 32.4%; no breast cancer excess.'
    },
    msh6Bbj: {
      title: 'Pan-cancer prevalence, risk, and clinical and demographic characteristics of Lynch syndrome-associated variants in BioBank Japan',
      label: 'Mizukami et al. · Commun Med 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12700874/',
      type: 'Case-control study',
      note: 'Table 2 and Supplementary Table 4: MSH6 ORs by cancer type, adjusted for age, sex, and area; 23 MSH6 carriers among 38,297 controls.'
    },
    msh6PancreasOdds: {
      title: 'Association between inherited germline mutations in cancer predisposition genes and risk of pancreatic cancer',
      label: 'Hu et al. · JAMA 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6092184/',
      type: 'Case-control study',
      note: 'MSH6 pancreatic cancer OR 1.98 (95% CI 0.77–4.14), 6 carriers among 2,999 cases against gnomAD reference controls; not significant.'
    },
    msh6BreastOdds: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Breast Cancer Association Consortium · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Population-based case-control study',
      note: 'MSH6 protein-truncating variants OR 1.96 (95% CI 1.15–3.33), P = 0.013, in population-based studies; MSH6 could not be classified.'
    },
    msh6Ovarian: {
      title: 'Frequency of mutations in a large series of clinically ascertained ovarian cancer cases tested on multi-gene panels compared to reference controls',
      label: 'Lilyquist et al. · Gynecol Oncol 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5801741/',
      type: 'Clinical testing series',
      note: 'MSH6 standardized risk ratio 5.04 (95% CI 3.70–6.70) against ExAC controls; not an OR; patients referred for testing.'
    },
    msh6Mallorca: {
      title: 'European guidelines from the EHTG and ESCP for Lynch syndrome: an updated third edition of the Mallorca guidelines based on gene and gender',
      label: 'Seppälä et al. · Br J Surg 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10364896/',
      type: 'European professional guideline',
      note: 'MSH6: colonoscopy from age 35 years every 2–3 years; segmental resection for a first colon cancer; aspirin at least 75–100 mg daily; no demonstrated benefit from gastric, small bowel, pancreatic, urinary tract, or prostate surveillance.'
    },
    msh6Manchester: {
      title: 'The Manchester International Consensus Group recommendations for the management of gynecological cancers in Lynch syndrome',
      label: 'Crosbie et al. · Genet Med 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6774998/',
      type: 'International consensus',
      note: 'Hysterectomy with bilateral salpingo-oophorectomy offered no earlier than age 35–40 years after childbearing; MSH6 carriers may consider it after age 40 years; preoperative endometrial biopsy and pelvic ultrasound (grade C); estrogen-only HRT to about age 51 years; no routine invasive gynecologic surveillance.'
    },
    msh6Capp2: {
      title: 'Cancer prevention with aspirin in hereditary colorectal cancer (Lynch syndrome), 10-year follow-up and registry-based 20-year data in the CAPP2 study',
      label: 'Burn et al. · Lancet 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7294238/',
      type: 'Randomized controlled trial',
      note: '861 carriers; 600 mg aspirin daily for about 2 years; colorectal cancer HR 0.65 (95% CI 0.43–0.97) by intention to treat.'
    },
    msh6Capp3: {
      title: 'Aspirin for cancer prevention in individuals with Lynch syndrome: first results from the CaPP3 multicentre, randomised, double-blind, non-inferiority trial',
      label: 'Burn et al. · Lancet Gastroenterol Hepatol 2026',
      url: 'https://doi.org/10.1016/S2468-1253(26)00114-7',
      type: 'Randomized dose trial',
      note: 'Abstract read via Europe PMC. 1,866 participants; 100 mg against 600 mg daily, HR 0.97 (95% CI 0.67–1.42) for Lynch cancers by intention to treat; serious bleeding 0 versus 11 participants; formal non-inferiority not concluded.'
    },
    msh6Force: {
      title: 'MSH6: screening and prevention',
      label: 'FORCE · MSH6 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/msh6/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Version 1.2026 (Colorectal, Endometrial, Esophageal, and Gastric) and Version 1.2027 (Breast, Ovarian, Pancreatic, and Prostate) for MSH6: colonoscopy every 1–3 years from age 30–35 years, upper endoscopy every 2–4 years from age 30–40 years, hysterectomy discussion after age 40 years, RRSO benefit still under study, PSA discussion from age 40 years. Page updated September 24, 2026.'
    },
    msh6ForceRisk: {
      title: 'MSH6: cancer risks',
      label: 'FORCE · MSH6 cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/msh6/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'NCCN MSH6 risk ranges labeled lifetime; age horizon not stated. Lists prostate as possibly elevated and sebaceous and breast risks as unknown. Page updated September 24, 2026.'
    },
    msh6Cmmrd: {
      title: 'ERN GENTURIS guidelines on constitutional mismatch repair deficiency diagnosis, genetic counselling, surveillance, quality of life, and clinical management',
      label: 'Colas et al. · Eur J Hum Genet 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11607302/',
      type: 'European reference network guideline',
      note: 'Biallelic MMR disease: over 20% of CMMRD cases have biallelic MSH6 variants; cancer spectrum, childhood surveillance schedule, and treatment.'
    },
    msh6FourLynch: {
      title: 'Dominantly inherited micro-satellite instable cancer: the four Lynch syndromes. An EHTG, PLSD position statement',
      label: 'Møller et al. · Hered Cancer Clin Pract 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10568908/',
      type: 'Expert position statement',
      note: 'Describes MSH6 as sex-limited, with high penetrance in women and low in men and low detection by family history; no deaths from ovarian cancer diagnosed before age 50 years in MSH6 or PMS2 carriers; oophorectomy before age 50 years solely for prevention considered unwarranted.'
    }
  }
};
