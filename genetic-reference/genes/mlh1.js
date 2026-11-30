// MLH1 (Lynch syndrome), heterozygous. Built to the ATM content standard.
// Risk measure is cumulative incidence by age 75 years (PLSD horizon), not age 80.
export default {
  symbol: 'MLH1',
  meta: {
    full: 'mutL homolog 1',
    sub: 'Lynch syndrome',
    tags: 'Lynch Colorectal Endometrial Ovarian Gastric Constitutional mismatch repair deficiency'
  },
  genotype: 'Heterozygous',
  summary: 'MLH1 variants cause Lynch syndrome: colorectal cancer risk is 48–56% by age 75 years despite colonoscopy, and endometrial risk is 37%. Gastric, small bowel, ovarian, and urinary tract cancers are less common.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 75 years (%)' } ],
    rows: [
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk: '48.3%', odds: '111.7' },
        men: { risk: '56.0%', odds: '111.7' }
      },
      { id: 'endometrial', name: 'Endometrial cancer', women: { risk: '37.2%', odds: '117.0' }, men: null },
      { id: 'ovarian', name: 'Ovarian cancer', women: { risk: '8.0%', odds: '17.31' }, men: null },
      {
        id: 'gastric',
        name: 'Gastric cancer',
        women: { risk: '4.3%', odds: '40.9' },
        men: { risk: '8.9%', odds: '40.9' }
      },
      {
        id: 'small-bowel',
        name: 'Small bowel cancer',
        women: { risk: '4.5%', odds: 'Not established' },
        men: { risk: '8.3%', odds: 'Not established' }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: '3.7%', odds: '6.66' },
        men: { risk: '3.1%', odds: '6.66' }
      },
      {
        id: 'biliary',
        name: 'Biliary tract cancer',
        women: { risk: '1.5%', odds: '47.56' },
        men: { risk: '4.0%', odds: '47.56' }
      },
      {
        id: 'kidney-ureter',
        name: 'Kidney and ureter cancer',
        women: { risk: '2.9%', odds: 'Not established' },
        men: { risk: '4.5%', odds: 'Not established' }
      },
      {
        id: 'bladder',
        name: 'Bladder cancer',
        women: { risk: '4.8%', odds: 'Not established' },
        men: { risk: '5.6%', odds: 'Not established' }
      },
      {
        id: 'prostate',
        name: 'Prostate cancer',
        women: null,
        men: { risk: '15.6%', odds: 'Not established', preliminary: true }
      },
      {
        id: 'brain',
        name: 'Brain tumor',
        women: { risk: '1.4%', odds: '216.6', preliminary: true },
        men: { risk: '0.6%', odds: '216.6', preliminary: true }
      },
      {
        id: 'sebaceous',
        name: 'Sebaceous skin tumors',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '12.4%', odds: '0.58', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'Cumulative incidence from age 25 years under colonoscopy surveillance. † Preliminary or weak association.'
  },
  riskDetails: {
    notes: [
      'Risks come from 3,131 MLH1 carriers, mostly from family cancer clinics, censored at organ removal; population comparisons run to age 64 years. BioBank Japan ORs rest on one MLH1 carrier among 38,297 controls and are very imprecise.'
    ],
    sections: [
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: '48.3% by age 75 years (95% CI 41.3–55.9%); colon 46.2%. By 65 years: colon 36%, rectum 5%, against 0.45% and 0.3% in the population. Median age 54.6 years. UK Biobank: 38.2% by 70 years (95% CI 23.3–58.4%). Sexes pooled: OR 111.7 (95% CI 15.5–806.1; 41 carriers among 16,470 cases). NCCN: 46–61% lifetime.'
          },
          {
            label: 'Men',
            text: '56.0% by age 75 years (95% CI 48.5–63.7%). By 65 years: colon 48%, rectum 6%, against 0.6% and 0.5%. Median age 47.4 years. UK Biobank: 53.5% by 70 years (95% CI 34.7–74.7%). Sexes pooled: OR 111.7 (95% CI 15.5–806.1; 41 carriers among 16,470 cases). NCCN: 46–61% lifetime.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1Ukb', 'mlh1Bbj', 'mlh1ForceRisk' ]
      },
      {
        title: 'Endometrial cancer',
        rows: [
          {
            label: 'Women',
            text: '37.2% by age 75 years (95% CI 30.9–44.3%); 2.0% by 40 years, 14.9% by 50 years. By 65 years: 32% against 0.6%. Median age 51.7 years. UK Biobank: 43.7% by 70 years (95% CI 24.5–69.1%). OR 117.0 (95% CI 15.3–896.9; 16 of 2,286 cases). NCCN: 34–54%.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1Ukb', 'mlh1Bbj', 'mlh1ForceRisk' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: '8.0% by age 75 years (95% CI 5.3–12.0%); 1.4% by 40 years, 4.4% by 50 years. By 65 years: 8% against 0.5%. Median age 49.0 years. OR 17.31 (95% CI 1.53–195.74; 2 of 1,715 cases), nominally significant. US testing series: no significant excess (standardized risk ratio 2.20, 95% CI 0.81–4.78). NCCN: 4–20%.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1Bbj', 'mlh1Ovarian', 'mlh1ForceRisk' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          {
            label: 'Women',
            text: '4.3% by age 75 years (95% CI 2.3–7.9%). By 65 years: 2% against 0.3%. Median age 65.7 years. Sexes pooled: OR 40.9 (95% CI 5.2–322.1; 10 of 12,907 cases, in a population with high gastric incidence). Family history and H. pylori add risk; men carry more risk than women. NCCN: 5–7%.'
          },
          {
            label: 'Men',
            text: '8.9% by age 75 years (95% CI 5.5–14.4%). By 65 years: 3% against 0.6%. Median age 68.1 years. Sexes pooled: OR 40.9 (95% CI 5.2–322.1; 10 of 12,907 cases, in a population with high gastric incidence). Male sex, family history, and H. pylori add risk. NCCN: 5–7%.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1Bbj', 'lynch', 'mlh1ForceRisk' ]
      },
      {
        title: 'Small bowel cancer',
        rows: [
          {
            label: 'Women',
            text: '4.5% by age 75 years (95% CI 2.6–7.8%). By 65 years: 2.5%. Median age 53.8 years. No OR. Earlier PLSD: incidence 64.7 times the population. NCCN: 0.4–11%.'
          },
          {
            label: 'Men',
            text: '8.3% by age 75 years (95% CI 5.2–13.0%). By 65 years: 4%. Median age 63.5 years. No OR. Earlier PLSD: incidence 64.7 times the population. NCCN: 0.4–11%.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1Mallorca', 'mlh1ForceRisk' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: '3.7% by age 75 years (95% CI 1.9–7.2%). By 65 years: 2% against 0.2%. Median age 64.7 years. Sexes pooled: OR 6.66 (95% CI 1.94–17.53; 4 of 2,999 US cases against gnomAD). No carriers among 1,137 Japanese cases. Dutch prospective study: 0.4% by age 70 years. NCCN: 6.2%.'
          },
          {
            label: 'Men',
            text: '3.1% by age 75 years (95% CI 1.4–6.9%). By 65 years: 1% against 0.25%. Median age 67.0 years. Sexes pooled: OR 6.66 (95% CI 1.94–17.53; 4 of 2,999 US cases against gnomAD). No carriers among 1,137 Japanese cases. Dutch prospective study: 0.4% by age 70 years. NCCN: 6.2%.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1PancreasOdds', 'mlh1Bbj', 'lynch', 'mlh1ForceRisk' ]
      },
      {
        title: 'Biliary tract cancer',
        rows: [
          {
            label: 'Women',
            text: 'Bile duct and gallbladder 1.5% by age 75 years (95% CI 0.7–3.3%). Bile duct by 65 years: 1.5%. Median age 53.4 years. Sexes pooled: OR 47.56 (95% CI 2.89–782.08; 1 of 1,030 cases), nominally significant. NCCN: 1.9–3.7%.'
          },
          {
            label: 'Men',
            text: '4.0% by age 75 years (95% CI 2.2–7.3%). By 65 years: 3%. Median age 62.2 years. Sexes pooled: OR 47.56 (95% CI 2.89–782.08; 1 of 1,030 cases), nominally significant. NCCN: 1.9–3.7%.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1Bbj', 'mlh1ForceRisk' ]
      },
      {
        title: 'Kidney and ureter cancer',
        rows: [
          {
            label: 'Women',
            text: '2.9% by age 75 years (95% CI 1.4–6.0%). By 65 years: 2% against 0.2% for kidney cancer. No OR (no carriers among 56 ureteral and 1,404 kidney cases). Lower than MSH2 (10–11.5% by 65 years). NCCN: up to 5%.'
          },
          {
            label: 'Men',
            text: '4.5% by age 75 years (95% CI 2.4–8.6%). By 65 years: 2.5% against 0.35%. No OR (no carriers among 56 ureteral and 1,404 kidney cases). Lower than MSH2 (10–11.5% by 65 years). NCCN: up to 5%.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1Bbj', 'mlh1ForceRisk' ]
      },
      {
        title: 'Bladder cancer',
        rows: [
          {
            label: 'Women',
            text: '4.8% by age 75 years (95% CI 2.6–8.9%). By 65 years: 1% against 0.1%. No OR (no carriers among 1,119 cases). NCCN: up to 7%.'
          },
          {
            label: 'Men',
            text: '5.6% by age 75 years (95% CI 3.1–10.0%). By 65 years: 3% against 0.35%. No OR (no carriers among 1,119 cases). NCCN: up to 7%.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1Bbj', 'mlh1ForceRisk' ]
      },
      {
        title: 'Prostate cancer',
        rows: [
          {
            label: 'Men',
            text: '15.6% by age 75 years (95% CI 10.7–22.6%); 2.9% by 60 years. By 65 years: 5% against 1%. Median age 70.2 years. No usable OR. NCCN: risk unknown for MLH1.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1Bbj', 'mlh1ForceRisk' ]
      },
      {
        title: 'Brain tumor',
        rows: [
          {
            label: 'Women',
            text: '1.4% by age 75 years (95% CI 0.5–3.4%). By 65 years: 1% against 0.2%. Median age 49.9 years. Sexes pooled: OR 216.6 (95% CI 13.4–3,515.6; 1 of 201 cases). Glioblastoma is the most common type. NCCN: 0.7–1.7%.'
          },
          {
            label: 'Men',
            text: '0.6% by age 75 years (95% CI 0.1–3.9%). By 65 years: 0% against 0.25%. Sexes pooled: OR 216.6 (95% CI 13.4–3,515.6; 1 of 201 cases). Glioblastoma is the most common type. NCCN: 0.7–1.7%.'
          }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1GrRisk', 'mlh1Bbj', 'lynch', 'mlh1ForceRisk' ]
      },
      {
        title: 'Sebaceous skin tumors',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: No MLH1 estimate; PLSD excluded skin cancers. About 7% of people with sebaceous carcinoma have Lynch syndrome, most often MSH2. Lesions: sebaceous adenoma, sebaceous carcinoma, keratoacanthoma.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: No MLH1 estimate; PLSD excluded skin cancers. About 7% of people with sebaceous carcinoma have Lynch syndrome, most often MSH2. Lesions: sebaceous adenoma, sebaceous carcinoma, keratoacanthoma.'
          }
        ],
        sources: [ 'lynch', 'mlh1Plsd2020' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '12.4% by age 75 years (95% CI 9.1–16.9%); earlier PLSD: only marginally above population. Truncating-variant OR 0.58 (95% CI 0.19–1.77, BCAC); BioBank Japan 1.10 (95% CI 0.07–17.57). No excess in UK Biobank. Not an established Lynch cancer.'
          },
          { label: 'Men', text: 'No estimate.' }
        ],
        sources: [ 'mlh1Plsd2023', 'mlh1Plsd2020', 'mlh1BreastOdds', 'mlh1Bbj', 'mlh1Ukb' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run endoscopy and aspirin here; refer for risk-reducing gynecologic surgery.',
      summary: 'Plan hysterectomy with salpingo-oophorectomy around childbearing.',
      steps: [
        {
          title: 'Keep endoscopy on schedule',
          decision: 'Track due dates here; gastroenterology performs and interprets.',
          actions: [
            [
              'Age 20–25 years, or 2–5 years before the earliest family colorectal cancer if before age 25 years',
              'High-quality colonoscopy with polyp removal every 1–2 years. Past the start age: arrange it now. EHTG/ESCP: from age 25 years, every 2–3 years.',
              [ 'mlh1GrSurveillance', 'mlh1Force', 'mlh1Mallorca' ]
            ],
            [
              'Age over 40 years, or prior colorectal cancer or adenoma',
              'Favor yearly colonoscopy.',
              [ 'mlh1Force' ]
            ],
            [
              'Age 30–40 years',
              'Upper endoscopy of stomach and duodenum with random and targeted gastric biopsies for H. pylori, autoimmune gastritis, and intestinal metaplasia; repeat every 2–4 years by findings, gastric cancer family history, and Asian ancestry.',
              [ 'mlh1GrSurveillance', 'mlh1Force' ]
            ],
            [
              'H. pylori found, or no upper endoscopy planned',
              'Treat H. pylori; without endoscopy, test noninvasively and treat if positive.',
              [ 'mlh1Force', 'lynch' ]
            ],
            [
              'No colorectal neoplasia',
              'No prophylactic colectomy for MLH1 alone.',
              [ 'lynch', 'mlh1Mallorca' ]
            ]
          ]
        },
        {
          title: 'Discuss aspirin and lifestyle',
          decision: 'Bleeding risk and preference set the dose.',
          actions: [
            [
              'Adult, no aspirin contraindication',
              'Discuss daily aspirin. CAPP2: 600 mg daily for about 2 years cut colorectal cancer over 10 years (HR 0.65, 95% CI 0.43–0.97); CaPP3: 100 mg similar with fewer bleeds, non-inferiority not shown. EHTG/ESCP: at least 75–100 mg daily, more with higher body mass.',
              [ 'mlh1Capp2', 'mlh1Capp3', 'mlh1Mallorca', 'lynch' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, physical activity, and limited alcohol (mostly observational evidence).',
              [ 'mlh1Mallorca', 'lynch' ]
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
              [ 'mlh1GrSurveillance', 'mlh1Manchester' ]
            ],
            [
              'Age 30–35 years onward, while surgery is deferred',
              'Optional endometrial biopsy, with or without transvaginal ultrasound, every 1–2 years; benefit unproven, and the Manchester consensus advises against routine invasive surveillance. No transvaginal ultrasound or CA-125 for ovarian screening.',
              [ 'mlh1GrSurveillance', 'mlh1Manchester', 'mlh1Force' ]
            ],
            [
              'Contraception needed',
              'Combined oral contraceptives or a progestin IUD may lower endometrial and ovarian risk (limited evidence).',
              [ 'mlh1Force', 'mlh1Manchester' ]
            ]
          ]
        },
        {
          title: 'Refer for gynecologic surgery',
          decision: 'Hysterectomy with bilateral salpingo-oophorectomy is the most effective prevention.',
          actions: [
            [
              'Age 35–40 years onward, childbearing complete',
              'Refer to gynecologic oncology for total hysterectomy with bilateral salpingo-oophorectomy. Manchester: no earlier than age 35–40 years, around 35 years for MLH1; NCCN: after age 40 years or around childbearing plans. EHTG/PLSD: surgery before age 40 years solely for prevention is not warranted (no gynecologic cancer deaths before 40 years in PLSD). Endometrial risk is 2.0% by age 40 years and 14.9% by 50 years. Before surgery: endometrial biopsy and pelvic ultrasound to exclude occult cancer (Manchester, grade C).',
              [ 'mlh1Manchester', 'mlh1Force', 'mlh1FourLynch', 'mlh1Plsd2023' ]
            ],
            [
              'Premenopausal oophorectomy',
              'Estrogen-only hormone therapy, preferably transdermal, until about age 51 years.',
              [ 'mlh1Manchester' ]
            ],
            [
              'Colorectal surgery planned or colonoscopy overdue',
              'Combine procedures when feasible; update colonoscopy at gynecologic surgery.',
              [ 'mlh1Manchester' ]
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
              [ 'mlh1GrSurveillance', 'mlh1Force' ]
            ],
            [
              'Relative with bladder, ureter, or kidney cancer',
              'Discuss annual urinalysis from age 30–35 years, with urine cytology as an option given the family history; no urinary screening has shown a mortality benefit.',
              [ 'mlh1GrSurveillance', 'mlh1Force', 'mlh1Mallorca' ]
            ],
            [
              'Iron-deficiency anemia, gastrointestinal bleeding, or unexplained abdominal pain',
              'Refer for capsule endoscopy and/or small bowel enterography. No small bowel screening without symptoms.',
              [ 'mlh1GrSurveillance' ]
            ],
            [
              'Every 1–2 years, or any sebaceous adenoma, sebaceous carcinoma, or keratoacanthoma',
              'Discuss a skin examination every 1–2 years with a clinician familiar with Lynch skin lesions; refer any such lesion to dermatology.',
              [ 'mlh1Force', 'lynch' ]
            ],
            [
              'New persistent headache, seizure, or focal neurologic symptoms',
              'Evaluate promptly; no routine brain screening.',
              [ 'mlh1Force' ]
            ],
            [
              'Cancer genetics',
              'Confirm a sequence variant, not a promoter epimutation. Test first-degree relatives (50% per child; siblings at risk even without parental cancer), usually from age 18 years unless family cancers began very young; negative relatives follow population screening. If a partner also carries an MLH1 variant, each child has a 25% chance of constitutional mismatch repair deficiency.',
              [ 'lynch', 'mlh1Cmmrd' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run endoscopy and aspirin here; refer other screening on family history.',
      summary: 'Prostate screening follows population guidance.',
      steps: [
        {
          title: 'Keep endoscopy on schedule',
          decision: 'Track due dates here; gastroenterology performs and interprets.',
          actions: [
            [
              'Age 20–25 years, or 2–5 years before the earliest family colorectal cancer if before age 25 years',
              'High-quality colonoscopy with polyp removal every 1–2 years. Past the start age: arrange it now. EHTG/ESCP: from age 25 years, every 2–3 years.',
              [ 'mlh1GrSurveillance', 'mlh1Force', 'mlh1Mallorca' ]
            ],
            [ 'Any age', 'Favor yearly colonoscopy.', [ 'mlh1Force' ] ],
            [
              'Age 30–40 years',
              'Upper endoscopy of stomach and duodenum with random and targeted gastric biopsies for H. pylori, autoimmune gastritis, and intestinal metaplasia; repeat every 2–4 years by findings, gastric cancer family history, and Asian ancestry.',
              [ 'mlh1GrSurveillance', 'mlh1Force' ]
            ],
            [
              'H. pylori found, or no upper endoscopy planned',
              'Treat H. pylori; without endoscopy, test noninvasively and treat if positive.',
              [ 'mlh1Force', 'lynch' ]
            ],
            [
              'No colorectal neoplasia',
              'No prophylactic colectomy for MLH1 alone.',
              [ 'lynch', 'mlh1Mallorca' ]
            ]
          ]
        },
        {
          title: 'Discuss aspirin and lifestyle',
          decision: 'Bleeding risk and preference set the dose.',
          actions: [
            [
              'Adult, no aspirin contraindication',
              'Discuss daily aspirin. CAPP2: 600 mg daily for about 2 years cut colorectal cancer over 10 years (HR 0.65, 95% CI 0.43–0.97); CaPP3: 100 mg similar with fewer bleeds, non-inferiority not shown. EHTG/ESCP: at least 75–100 mg daily, more with higher body mass.',
              [ 'mlh1Capp2', 'mlh1Capp3', 'mlh1Mallorca', 'lynch' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, physical activity, and limited alcohol (mostly observational evidence).',
              [ 'mlh1Mallorca', 'lynch' ]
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
              [ 'mlh1GrSurveillance', 'mlh1Force' ]
            ],
            [
              'Relative with bladder, ureter, or kidney cancer',
              'Discuss annual urinalysis from age 30–35 years, with urine cytology as an option given the family history; no urinary screening has shown a mortality benefit.',
              [ 'mlh1GrSurveillance', 'mlh1Force', 'mlh1Mallorca' ]
            ],
            [
              'Iron-deficiency anemia, gastrointestinal bleeding, or unexplained abdominal pain',
              'Refer for capsule endoscopy and/or small bowel enterography. No small bowel screening without symptoms.',
              [ 'mlh1GrSurveillance' ]
            ],
            [
              'Every 1–2 years, or any sebaceous adenoma, sebaceous carcinoma, or keratoacanthoma',
              'Discuss a skin examination every 1–2 years with a clinician familiar with Lynch skin lesions; refer any such lesion to dermatology.',
              [ 'mlh1Force', 'lynch' ]
            ],
            [
              'New persistent headache, seizure, or focal neurologic symptoms',
              'Evaluate promptly; no routine brain screening.',
              [ 'mlh1Force' ]
            ],
            [
              'Prostate screening',
              'Population shared decision on PSA, earlier only if family history warrants, not for MLH1 alone.',
              [ 'mlh1Force', 'mlh1GrSurveillance' ]
            ],
            [
              'Cancer genetics',
              'Confirm a sequence variant, not a promoter epimutation. Test first-degree relatives (50% per child; siblings at risk even without parental cancer), usually from age 18 years unless family cancers began very young; negative relatives follow population screening. If a partner also carries an MLH1 variant, each child has a 25% chance of constitutional mismatch repair deficiency.',
              [ 'lynch', 'mlh1Cmmrd' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Biliary tract, brain, breast, and prostate cancers: no MLH1-specific screening; population screening adjusted for family history.',
    sources: [ 'mlh1GrSurveillance', 'mlh1Force' ]
  },
  otherGuidance: {
    title: 'Other cancer guidance',
    items: [
      {
        name: 'Kidney, ureter, and bladder cancer',
        text: 'GeneReviews lists annual urinalysis from age 30–35 years as an option for all Lynch carriers; NCCN limits it for MLH1 to a urothelial family history. EHTG/ESCP found no proven benefit.',
        sources: [ 'mlh1GrSurveillance', 'mlh1Force', 'mlh1Mallorca' ]
      },
      {
        name: 'Sarcoma',
        text: 'Soft tissue sarcoma and osteosarcoma are rare, often with MLH1 or MSH2. Bone cancer OR 378.6 (95% CI 22.6–6,350.0) from very few carriers. No screening.',
        sources: [ 'lynch', 'mlh1Bbj' ]
      }
    ]
  },
  closingNote: 'After a Lynch cancer, coordinate with the treating team; surveillance of remaining organs continues.',
  details: [
    {
      title: 'Severity',
      text: '10-year survival after colon cancer before age 65 years: 86%; after endometrial cancer: 93%. Across Lynch genes, poor after pancreatic (17%), brain (34%), and biliary tract (42%) cancers.',
      sources: [ 'mlh1Plsd2023', 'cancerPrognosis' ]
    },
    {
      title: 'Limits of colonoscopy',
      text: 'In 2,747 carriers across three countries, colorectal cancer incidence and stage did not differ between 1-year, 2-year, and 2–3-year intervals; quality matters as much as frequency.',
      sources: [ 'mlh1Plsd2020', 'mlh1Mallorca' ]
    },
    {
      title: 'Association evidence',
      text: 'In UK Biobank (62 unselected MLH1 carriers), colorectal and endometrial risks by age 70 years were similar, so estimates appear to apply to incidental carriers. ORs confirm colorectal, endometrial, and gastric association but cannot size it.',
      sources: [ 'mlh1Plsd2023', 'mlh1Ukb', 'mlh1Bbj' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Metachronous colorectal cancer risk approaches 53% by age 75 years after a first cancer and is substantially lower after extended than segmental resection; consider extended colectomy for a first colon cancer. Rectal cancer needs mismatch repair testing and multidisciplinary review. Metastatic or unresectable mismatch repair-deficient tumors are candidates for immune checkpoint inhibitors.',
      sources: [ 'lynch', 'mlh1Mallorca' ]
    },
    {
      title: 'MLH1 epimutation',
      text: 'Constitutional MLH1 promoter methylation can silence the gene without a sequence variant, usually without family history. Relatives are tested by methylation analysis.',
      sources: [ 'lynch' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. Biallelic MLH1 variants cause constitutional mismatch repair deficiency (CMMRD): about half develop cancer by age 10 years and 80–90% before 18 years, including high-grade brain tumors, hematologic cancers such as T-cell lymphoblastic lymphoma, and Lynch-spectrum cancers. Café-au-lait macules are common. ERN GENTURIS: examination every 6 months, brain MRI every 6 months from age 2 to 20 years, and colonoscopy at least yearly from 6 years, under a specialist pediatric and genetics team.',
    sources: [ 'mlh1Cmmrd', 'lynch' ]
  },
  notes: [
    'Risk figures are PLSD cumulative incidence to age 75 years, the database horizon, not age 80 years. Carriers were followed under colonoscopy surveillance; organ removal ended follow-up for that organ. Figures are cumulative from age 25 years, not remaining risk at the patient’s current age; the PLSD calculator at plsd.eu gives remaining risk by age, sex, and gene.',
    'The screening schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, and Gastric) as summarized in GeneReviews Table 8 (September 2026 update) and by FORCE; the primary NCCN document was not accessed. The two summaries differ on urinalysis: GeneReviews lists it for all Lynch genes, while FORCE limits it for MLH1 to a urothelial family history. NCCN lifetime ranges in the details are from FORCE, and their age horizon was not verified.',
    'International guidance differs. EHTG/ESCP (2021) starts colonoscopy at age 25 years with a 2–3 year interval and found no proven benefit from gastric, small bowel, pancreatic, urinary tract, or prostate surveillance. The Manchester consensus, endorsed by EHTG/ESCP, does not recommend routine invasive gynecologic surveillance. No 2022 US Multi-Society Task Force update on Lynch syndrome was found; its 2014 consensus (colonoscopy from age 20–25 years) was read only as summarized by EHTG/ESCP. ESMO 2019 guidance was not accessed, and only the abstract of the 2026 ESGO consensus was read.',
    'Odds ratios mainly come from a Japanese biobank with one MLH1 control carrier, so they establish association, not magnitude. Exact variant, family history, prior cancer, prior surgery, and organs present change management. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'mlh1Plsd2023',
    'mlh1PlsdTool',
    'mlh1GrSurveillance',
    'mlh1Force',
    'mlh1ForceRisk',
    'mlh1Mallorca',
    'mlh1Manchester',
    'mlh1Esgo',
    'mlh1Bbj'
  ],
  sources: {
    mlh1GrRisk: {
      title: 'Lynch syndrome: cancer risks by gene by age 65 years',
      label: 'GeneReviews · Table 3',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1211/table/hnpcc.T.lynch_syndrome_cancer_risks_by_g/?report=objectonly',
      type: 'Clinical reference · September 2026',
      note: 'MLH1 risk by age 65 years from PLSD 2023, set against worldwide general-population risk to age 64 years. Read through the NCBI /sites/ path.'
    },
    mlh1GrSurveillance: {
      title: 'Lynch syndrome: recommended surveillance',
      label: 'GeneReviews · Table 8',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1211/table/hnpcc.T.lynch_syndrome_recommended_surve/?report=objectonly',
      type: 'Clinical reference · Table 8',
      note: 'US recommendations summarized from NCCN Version 1.2026 (Colorectal, Endometrial, and Gastric); primary NCCN text was not independently accessed. MLH1: colonoscopy every 1–2 years from age 20–25 years; upper endoscopy every 2–4 years from age 30–40 years.'
    },
    mlh1Plsd2023: {
      title: 'Mortality by age, gene and gender in carriers of pathogenic mismatch repair gene variants receiving surveillance for early cancer diagnosis and treatment: a report from the Prospective Lynch Syndrome Database',
      label: 'Dominguez-Valentin et al. · EClinicalMedicine 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10166779/',
      type: 'Prospective observational cohort',
      note: 'Supplementary Table S3: MLH1 cumulative incidence by organ, sex, and age to 75 years. Table 1: incidence by age 65 years and 10-year survival. Table 3: median age at diagnosis.'
    },
    mlh1Plsd2020: {
      title: 'Cancer risks by gene, age, and gender in 6350 carriers of pathogenic mismatch repair variants: findings from the Prospective Lynch Syndrome Database',
      label: 'Dominguez-Valentin et al. · Genet Med 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7371626/',
      type: 'Prospective observational cohort',
      note: 'Earlier PLSD analysis: colorectal cancer near 50% by age 75 years despite surveillance; breast risk only marginally above the general population; skin cancers excluded for inconsistent reporting.'
    },
    mlh1PlsdTool: {
      title: 'PLSD cancer risk calculator',
      label: 'PLSD · plsd.eu version 5',
      url: 'https://www.plsd.eu/',
      type: 'Online risk tool',
      note: 'Remaining cumulative risk by current age, sex, and gene for carriers under colonoscopy; version 5 corresponds to the 2023 PLSD reports.'
    },
    mlh1Ukb: {
      title: 'Estimating cancer risk in carriers of Lynch syndrome variants in UK Biobank',
      label: 'Fummey et al. · J Med Genet 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11420727/',
      type: 'Population-based cohort',
      note: '62 MLH1 carriers among 454,756 participants. MLH1 colorectal cancer by age 70 years: 53.5% men, 38.2% women; endometrial 43.7%; no breast cancer excess.'
    },
    mlh1Bbj: {
      title: 'Pan-cancer prevalence, risk, and clinical and demographic characteristics of Lynch syndrome-associated variants in BioBank Japan',
      label: 'Mizukami et al. · Commun Med 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12700874/',
      type: 'Case-control study',
      note: '74,085 unselected Japanese patients with 23 cancer types and 38,297 controls; ORs adjusted for age, sex, and area. One MLH1 carrier among controls, so MLH1 ORs are very imprecise.'
    },
    mlh1PancreasOdds: {
      title: 'Association between inherited germline mutations in cancer predisposition genes and risk of pancreatic cancer',
      label: 'Hu et al. · JAMA 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6092184/',
      type: 'Case-control study',
      note: 'MLH1 pancreatic cancer OR 6.66 (95% CI 1.94–17.53); 4 carriers among 2,999 US cases with MLH1 data (3,030 in the full series) against gnomAD reference controls; pooled sexes.'
    },
    mlh1BreastOdds: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Breast Cancer Association Consortium · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Population-based case-control study',
      note: 'MLH1 protein-truncating variants OR 0.58 (95% CI 0.19–1.77) in population-based studies; no association.'
    },
    mlh1Ovarian: {
      title: 'Frequency of mutations in a large series of clinically ascertained ovarian cancer cases tested on multi-gene panels compared to reference controls',
      label: 'Lilyquist et al. · Gynecol Oncol 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5801741/',
      type: 'Clinical testing series',
      note: 'MLH1 standardized risk ratio 2.20 (95% CI 0.81–4.78) against ExAC controls; not an OR; patients referred for testing.'
    },
    mlh1Mallorca: {
      title: 'European guidelines from the EHTG and ESCP for Lynch syndrome: an updated third edition of the Mallorca guidelines based on gene and gender',
      label: 'Seppälä et al. · Br J Surg 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10364896/',
      type: 'European professional guideline',
      note: 'MLH1: colonoscopy from age 25 years every 2–3 years; extended surgery for a first colon cancer; aspirin at least 75–100 mg daily; no demonstrated benefit from gastric, small bowel, pancreatic, urinary tract, prostate, or breast surveillance; endorses the Manchester gynecologic consensus.'
    },
    mlh1Manchester: {
      title: 'The Manchester International Consensus Group recommendations for the management of gynecological cancers in Lynch syndrome',
      label: 'Crosbie et al. · Genet Med 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6774998/',
      type: 'International consensus',
      note: 'Hysterectomy with bilateral salpingo-oophorectomy offered no earlier than age 35–40 years after childbearing; estrogen-only HRT to about age 51 years; no routine invasive gynecologic surveillance.'
    },
    mlh1Esgo: {
      title: 'ESGO consensus statement on endometrial cancer prevention, risk reduction strategies, and management of women with Lynch syndrome',
      label: 'Marchetti et al. · Eur J Cancer 2026',
      url: 'https://doi.org/10.1016/j.ejca.2026.116739',
      type: 'European consensus',
      note: 'Abstract only was read; its 31 statements were not abstracted into this page.'
    },
    mlh1FourLynch: {
      title: 'Dominantly inherited micro-satellite instable cancer: the four Lynch syndromes. An EHTG, PLSD position statement',
      label: 'Møller et al. · Hered Cancer Clin Pract 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10568908/',
      type: 'Expert position statement',
      note: 'Observed risk of dying from gynecologic cancer diagnosed before age 40 years was 0% in PLSD mismatch repair carriers; prophylactic hysterectomy or oophorectomy before 40 years solely for prevention judged unwarranted.'
    },
    mlh1Capp2: {
      title: 'Cancer prevention with aspirin in hereditary colorectal cancer (Lynch syndrome), 10-year follow-up and registry-based 20-year data in the CAPP2 study',
      label: 'Burn et al. · Lancet 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7294238/',
      type: 'Randomized controlled trial',
      note: '861 carriers; 600 mg aspirin daily for about 2 years; colorectal cancer HR 0.65 (95% CI 0.43–0.97) by intention to treat over a mean 10 years.'
    },
    mlh1Capp3: {
      title: 'Aspirin for cancer prevention in individuals with Lynch syndrome: first results from the CaPP3 multicentre, randomised, double-blind, non-inferiority trial',
      label: 'Burn et al. · Lancet Gastroenterol Hepatol 2026',
      url: 'https://doi.org/10.1016/S2468-1253(26)00114-7',
      type: 'Randomized dose trial',
      note: 'Abstract read. 1,866 participants; 100 mg against 600 mg daily, HR 0.97 (95% CI 0.67–1.42) for Lynch cancers by intention to treat; serious bleeding 0 versus 11 participants; formal non-inferiority not concluded.'
    },
    mlh1Force: {
      title: 'MLH1: screening and prevention',
      label: 'FORCE · MLH1 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/mlh1/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Version 1.2026 (Colorectal, Endometrial, Esophageal, and Gastric) and Version 1.2027 (Breast, Ovarian, Pancreatic, and Prostate) for MLH1. Page updated September 24, 2026.'
    },
    mlh1ForceRisk: {
      title: 'MLH1: cancer risks',
      label: 'FORCE · MLH1 cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/mlh1/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'NCCN MLH1 risk ranges labeled lifetime; age horizon not stated. Lists prostate, breast, and sebaceous risks as unknown.'
    },
    mlh1Cmmrd: {
      title: 'ERN GENTURIS guidelines on constitutional mismatch repair deficiency diagnosis, genetic counselling, surveillance, quality of life, and clinical management',
      label: 'Colas et al. · Eur J Hum Genet 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11607302/',
      type: 'European reference network guideline',
      note: 'Biallelic MMR disease: cancer spectrum, childhood surveillance schedule, and treatment.'
    }
  }
};
