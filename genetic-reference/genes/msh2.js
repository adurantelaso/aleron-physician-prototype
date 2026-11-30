// MSH2 (Lynch syndrome), heterozygous. Built to the MLH1 structure.
// Risk measure is cumulative incidence by age 75 years (PLSD 2023 Supplementary Table S4), not age 80.
export default {
  symbol: 'MSH2',
  meta: {
    full: 'mutS homolog 2',
    sub: 'Lynch syndrome',
    tags: 'Lynch Colorectal Endometrial Ovarian Urothelial Ureter Kidney Bladder Prostate Gastric Brain Sebaceous Muir-Torre Constitutional mismatch repair deficiency'
  },
  genotype: 'Heterozygous',
  summary: 'MSH2 variants cause Lynch syndrome with the widest cancer spectrum: by age 75 years, colorectal risk is 43–56% despite colonoscopy and endometrial risk 44%. Upper urinary tract, ovarian, prostate, and brain risks are the highest of the Lynch genes.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 75 years (%)' } ],
    rows: [
      { id: 'colorectal', name: 'Colorectal cancer', women: { risk: '42.6%' }, men: { risk: '55.8%' } },
      { id: 'endometrial', name: 'Endometrial cancer', women: { risk: '44.1%' }, men: null },
      { id: 'ovarian', name: 'Ovarian cancer', women: { risk: '13.4%' }, men: null },
      {
        id: 'kidney-ureter',
        name: 'Kidney and ureter cancer',
        women: { risk: '19.5%' },
        men: { risk: '15.8%' }
      },
      { id: 'bladder', name: 'Bladder cancer', women: { risk: '9.4%' }, men: { risk: '13.1%' } },
      { id: 'prostate', name: 'Prostate cancer', women: null, men: { risk: '24.0%' } },
      { id: 'gastric', name: 'Gastric cancer', women: { risk: '4.0%' }, men: { risk: '8.3%' } },
      { id: 'small-bowel', name: 'Small bowel cancer', women: { risk: '3.7%' }, men: { risk: '7.0%' } },
      { id: 'pancreatic', name: 'Pancreatic cancer', women: { risk: '3.5%' }, men: { risk: '3.3%' } },
      { id: 'biliary', name: 'Biliary tract cancer', women: { risk: '2.4%' }, men: { risk: '4.6%' } },
      { id: 'brain', name: 'Brain tumor', women: { risk: '2.2%' }, men: { risk: '6.6%' } },
      {
        id: 'sebaceous',
        name: 'Sebaceous skin tumors',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '15.5%', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      }
    ],
    note: 'Cumulative incidence from age 25 years under colonoscopy surveillance. † Preliminary or weak association.'
  },
  riskDetails: {
    notes: [
      'Risks come from 3,171 MSH2 carriers (1,708 women, 1,463 men), mostly from family cancer clinics, censored at organ removal; population comparisons run to age 64 years. BioBank Japan ORs pool sexes and rest on nine MSH2 carriers among controls, so they are imprecise.'
    ],
    sections: [
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: '42.6% by age 75 years (95% CI 35.9–49.9%); colon 38.4%, sigmoid and rectum 13.7%. By 65 years: colon 30%, rectum 8%, against 0.45% and 0.3% in the population. Median age 56.2 years. UK Biobank: 32.8% by 70 years (95% CI 15.5–60.7%). Sexes pooled: OR 16.17 (95% CI 7.95–32.87; 53 carriers among 16,470 cases). NCCN: 33–52% lifetime. Metachronous colorectal cancer approaches 53% by age 75 years.'
          },
          {
            label: 'Men',
            text: '55.8% by age 75 years (95% CI 46.8–65.1%); colon 52.7%, sigmoid and rectum 18.2%. By 65 years: colon 41.5%, rectum 13%, against 0.6% and 0.5%. Median age 53.9 years. UK Biobank: 31.0% by 70 years (95% CI 14.9–57.3%). Sexes pooled: OR 16.17 (95% CI 7.95–32.87; 53 carriers among 16,470 cases). NCCN: 33–52% lifetime. Metachronous colorectal cancer approaches 53% by age 75 years.'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2Ukb', 'msh2Bbj', 'msh2ForceRisk', 'lynch' ]
      },
      {
        title: 'Endometrial cancer',
        rows: [
          {
            label: 'Women',
            text: '44.1% by age 75 years (95% CI 36.3–52.7%); 2.0% by 40 years, 18.1% by 50 years, 33.9% by 60 years. By 65 years: 38% against 0.6%. Median age 51.7 years. UK Biobank: 23.7% by 70 years (95% CI 9.0–54.1%; 47 MSH2 carriers, both sexes). OR 53.60 (95% CI 20.99–136.92; 38 of 2,286 cases). NCCN: 21–57%.'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2Ukb', 'msh2Bbj', 'msh2ForceRisk' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: '13.4% by age 75 years (95% CI 8.9–20.1%), highest of the Lynch genes; 1.6% by 40 years, 8.3% by 50 years. By 65 years: 11% against 0.5%. Median age 47.4 years. OR 7.11 (95% CI 2.00–25.27; 5 of 1,715 cases), nominally significant. US testing series: standardized risk ratio 13.91 (95% CI 8.82–20.87). NCCN: 8–38%.'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2Bbj', 'msh2Ovarian', 'msh2ForceRisk' ]
      },
      {
        title: 'Kidney and ureter cancer',
        rows: [
          {
            label: 'Women',
            text: '19.5% by age 75 years (95% CI 14.6–25.9%). By 65 years: 10% against 0.2% for kidney cancer. Median age 65.1 years. Mostly urothelial cancers of the renal pelvis and ureter. Kidney, ureter, or bladder combined by 75 years: 23.7%. Sexes pooled: ureteral OR 101.91 (95% CI 12.24–848.33; 1 of 56 cases); no carriers among 1,404 renal cases. NCCN: 2.2–28%.'
          },
          {
            label: 'Men',
            text: '15.8% by age 75 years (95% CI 11.2–22.0%). By 65 years: 11.5% against 0.35%. Median age 61.1 years. Mostly urothelial cancers of the renal pelvis and ureter. Kidney, ureter, or bladder combined by 75 years: 25.1%. Sexes pooled: ureteral OR 101.91 (95% CI 12.24–848.33; 1 of 56 cases); no carriers among 1,404 renal cases. NCCN: 2.2–28%.'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2Bbj', 'msh2ForceRisk', 'lynch' ]
      },
      {
        title: 'Bladder cancer',
        rows: [
          {
            label: 'Women',
            text: '9.4% by age 75 years (95% CI 6.0–14.5%). By 65 years: 5% against 0.1%. Median age 65.1 years. Sexes pooled: OR 26.56 (95% CI 7.44–94.84; 4 of 1,119 cases). NCCN: 4.4–12.8%.'
          },
          {
            label: 'Men',
            text: '13.1% by age 75 years (95% CI 8.3–20.3%). By 65 years: 6% against 0.35%. Median age 67.4 years. Sexes pooled: OR 26.56 (95% CI 7.44–94.84; 4 of 1,119 cases). NCCN: 4.4–12.8%.'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2Bbj', 'msh2ForceRisk' ]
      },
      {
        title: 'Prostate cancer',
        rows: [
          {
            label: 'Men',
            text: '24.0% by age 75 years (95% CI 17.8–32.0%); 6.6% by 60 years. By 65 years: 11% against 1%. Median age 66.2 years. Urinary tract or prostate combined: 39.7% by 75 years. OR 5.26 (95% CI 1.60–17.28; 9 of 12,231 cases), nominally significant. NCCN: up to 24%.'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2Bbj', 'msh2ForceRisk' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          {
            label: 'Women',
            text: '4.0% by age 75 years (95% CI 2.1–7.4%). By 65 years: 3% against 0.3%. Median age 61.9 years. Sexes pooled: OR 5.80 (95% CI 2.52–13.36; 16 of 12,907 cases, in a population with high gastric incidence). Family history and H. pylori add risk; men carry more risk than women. NCCN: up to 9%.'
          },
          {
            label: 'Men',
            text: '8.3% by age 75 years (95% CI 4.8–14.2%). By 65 years: 4% against 0.6%. Median age 64.3 years. Sexes pooled: OR 5.80 (95% CI 2.52–13.36; 16 of 12,907 cases, in a population with high gastric incidence). Male sex, family history, and H. pylori add risk. NCCN: up to 9%.'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2Bbj', 'lynch', 'msh2ForceRisk' ]
      },
      {
        title: 'Small bowel cancer',
        rows: [
          {
            label: 'Women',
            text: '3.7% by age 75 years (95% CI 2.1–6.4%). By 65 years: 3%. Median age 54.2 years. No OR. NCCN: 1.1–10%.'
          },
          {
            label: 'Men',
            text: '7.0% by age 75 years (95% CI 4.3–11.3%). By 65 years: 4.5%. Median age 59.8 years. No OR. NCCN: 1.1–10%.'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2ForceRisk' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: '3.5% by age 75 years (95% CI 1.7–7.3%). By 65 years: 1% against 0.2%. Median age 66.8 years. No significant association: OR 1.58 (95% CI 0.09–7.54; 1 of 2,999 US cases against gnomAD); OR 4.00 (95% CI 0.50–31.93; 1 of 1,137 Japanese cases). Dutch prospective study: 1.3% by age 70 years. NCCN: 2–5%.'
          },
          {
            label: 'Men',
            text: '3.3% by age 75 years (95% CI 1.5–7.1%). By 65 years: 1% against 0.25%. Median age 65.7 years. No significant association: OR 1.58 (95% CI 0.09–7.54; 1 of 2,999 US cases against gnomAD); OR 4.00 (95% CI 0.50–31.93; 1 of 1,137 Japanese cases). Dutch prospective study: 1.3% by age 70 years. NCCN: 2–5%.'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2PancreasOdds', 'msh2Bbj', 'lynch', 'msh2ForceRisk' ]
      },
      {
        title: 'Biliary tract cancer',
        rows: [
          {
            label: 'Women',
            text: 'Bile duct and gallbladder 2.4% by age 75 years (95% CI 0.9–6.5%). Bile duct by 65 years: 1%. Median age 71.3 years. Sexes pooled: OR 9.46 (95% CI 2.02–44.20; 2 of 1,030 cases), nominally significant. NCCN: 0.02–1.7% (older studies; below the PLSD estimates above).'
          },
          {
            label: 'Men',
            text: '4.6% by age 75 years (95% CI 2.0–10.2%). By 65 years: 1%. Median age 69.9 years. Sexes pooled: OR 9.46 (95% CI 2.02–44.20; 2 of 1,030 cases), nominally significant. NCCN: 0.02–1.7% (older studies; below the PLSD estimates above).'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2Bbj', 'msh2ForceRisk' ]
      },
      {
        title: 'Brain tumor',
        rows: [
          {
            label: 'Women',
            text: '2.2% by age 75 years (95% CI 0.8–5.7%). By 65 years: 1% against 0.2%. Median age 52.2 years. No OR (no carriers among 201 cases). Mostly glioblastoma. NCCN: 2.5–7.7%.'
          },
          {
            label: 'Men',
            text: '6.6% by age 75 years (95% CI 3.4–12.4%). By 65 years: 3% against 0.25%. Median age 70.0 years. No OR (no carriers among 201 cases). Mostly glioblastoma. NCCN: 2.5–7.7%.'
          }
        ],
        sources: [ 'msh2Plsd2023', 'msh2GrRisk', 'msh2Bbj', 'lynch', 'msh2ForceRisk' ]
      },
      {
        title: 'Sebaceous skin tumors',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: No MSH2 estimate. Sebaceous neoplasms in Lynch syndrome most often arise with MSH2: 54% of tested patients with mismatch repair-deficient sebaceous carcinoma had Lynch syndrome (UK); about 7% of all sebaceous carcinomas.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: No MSH2 estimate. Sebaceous neoplasms in Lynch syndrome most often arise with MSH2: 54% of tested patients with mismatch repair-deficient sebaceous carcinoma had Lynch syndrome (UK); about 7% of all sebaceous carcinomas.'
          }
        ],
        sources: [ 'lynch', 'msh2Plsd2023', 'msh2ForceRisk' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '15.5% by age 75 years (95% CI 11.5–20.9%); median age 60.7 years. PLSD does not consider it a Lynch cancer. Truncating-variant OR 1.06 (95% CI 0.47–2.36, BCAC); BioBank Japan 1.15 (95% CI 0.31–4.28). No excess in UK Biobank.'
          },
          { label: 'Men', text: 'No estimate.' }
        ],
        sources: [ 'msh2Plsd2023', 'msh2BreastOdds', 'msh2Bbj', 'msh2Ukb', 'msh2ForceRisk' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run endoscopy, urinary decision, and aspirin here; refer for gynecologic surgery.',
      summary: 'Plan hysterectomy with salpingo-oophorectomy around childbearing.',
      steps: [
        {
          title: 'Keep endoscopy on schedule',
          decision: 'Track due dates here; gastroenterology performs and interprets.',
          actions: [
            [
              'Age 20–25 years, or 2–5 years before the earliest family colorectal cancer if before age 25 years',
              'High-quality colonoscopy with polyp removal every 1–2 years (NCCN); EHTG/ESCP: from age 25 years, every 2–3 years. Past the start age: arrange it now.',
              [ 'msh2GrSurveillance', 'msh2Force', 'msh2Mallorca' ]
            ],
            [
              'Age over 40 years, or prior colorectal cancer or adenoma',
              'Favor yearly colonoscopy.',
              [ 'msh2Force' ]
            ],
            [
              'Age 30–40 years',
              'Upper endoscopy of stomach and duodenum with random gastric biopsies for H. pylori, autoimmune gastritis, and intestinal metaplasia; repeat every 2–4 years by findings, gastric cancer family history, and Asian ancestry.',
              [ 'msh2GrSurveillance', 'msh2Force' ]
            ],
            [
              'H. pylori found, or no upper endoscopy planned',
              'Treat H. pylori; without endoscopy, test noninvasively and treat if positive.',
              [ 'msh2Force', 'lynch' ]
            ],
            [
              'No colorectal neoplasia',
              'No prophylactic colectomy for MSH2 alone.',
              [ 'lynch', 'msh2Mallorca' ]
            ]
          ]
        },
        {
          title: 'Decide on urinary screening',
          decision: 'Highest urinary risk of the Lynch genes, but no screening strategy has been shown to reduce deaths.',
          actions: [
            [
              'Age 30–35 years onward',
              'Discuss annual urinalysis. GeneReviews lists it for all Lynch genes, with cytology considered for MSH2; NCCN frames urothelial screening as a discussion for carriers with a relative with bladder, kidney, or ureteral cancer.',
              [ 'msh2GrSurveillance', 'msh2Force' ]
            ],
            [
              'Patient chooses screening',
              'Urine cytology may be added yearly. In a Danish registry, cytology detected 29% of urothelial cancers (specificity 96%), and 5 of 14 cancers arose between screens. EHTG/ESCP found no demonstrated benefit.',
              [ 'msh2GrSurveillance', 'msh2Mallorca' ]
            ],
            [
              'Visible or microscopic hematuria, or flank pain',
              'Refer to urology rather than repeating urine tests. Upper urinary tract cancer reaches 19.5% by age 75 years.',
              [ 'msh2Plsd2023', 'msh2GrSurveillance' ]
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
              [ 'msh2Capp2', 'msh2Capp3', 'msh2Mallorca', 'lynch' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, physical activity, and limited alcohol (mostly observational evidence).',
              [ 'msh2Mallorca', 'lynch' ]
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
              [ 'msh2GrSurveillance', 'msh2Manchester' ]
            ],
            [
              'Age 30–35 years onward, while surgery is deferred',
              'Optional endometrial biopsy every 1–2 years, and transvaginal ultrasound after menopause if preferred; benefit unproven, and the Manchester consensus advises against routine invasive surveillance. No transvaginal ultrasound or CA-125 for ovarian screening.',
              [ 'msh2GrSurveillance', 'msh2Manchester', 'msh2Force' ]
            ],
            [
              'Contraception needed',
              'Combined oral contraceptives or a progestin IUD may lower endometrial and ovarian risk (limited evidence).',
              [ 'msh2Force', 'msh2Manchester' ]
            ]
          ]
        },
        {
          title: 'Refer for gynecologic surgery',
          decision: 'Hysterectomy with bilateral salpingo-oophorectomy is the most effective prevention; ovarian risk is highest with MSH2.',
          actions: [
            [
              'Age 35–40 years onward, childbearing complete',
              'Refer to gynecologic oncology for total hysterectomy with bilateral salpingo-oophorectomy. Manchester: no earlier than age 35–40 years, around 35 years for MSH2; NCCN: hysterectomy after age 40 years or around childbearing plans, oophorectomy after childbearing. EHTG/PLSD: surgery before age 40 years solely for prevention is not warranted (no gynecologic cancer deaths before 40 years in PLSD). Endometrial risk is 2.0% by age 40 years and 18.1% by 50 years; ovarian 1.6% and 8.3%.',
              [ 'msh2Manchester', 'msh2Force', 'msh2Plsd2023', 'msh2FourLynch' ]
            ],
            [
              'Before surgery',
              'Endometrial biopsy and pelvic ultrasound to exclude occult cancer (Manchester, grade C), particularly with symptoms.',
              [ 'msh2Manchester' ]
            ],
            [
              'Premenopausal oophorectomy',
              'Estrogen-only hormone therapy, preferably transdermal, until about age 51 years.',
              [ 'msh2Manchester' ]
            ],
            [
              'Colorectal surgery planned or colonoscopy overdue',
              'Combine procedures when feasible; update colonoscopy at gynecologic surgery.',
              [ 'msh2Manchester' ]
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
              [ 'msh2GrSurveillance', 'msh2Force' ]
            ],
            [
              'Iron-deficiency anemia, gastrointestinal bleeding, or unexplained abdominal pain',
              'Refer for capsule endoscopy and/or small bowel enterography. No small bowel screening without symptoms.',
              [ 'msh2GrSurveillance' ]
            ],
            [
              'Every 1–2 years, or any sebaceous adenoma, sebaceous carcinoma, or keratoacanthoma',
              'Discuss a skin examination every 1–2 years with a clinician familiar with Lynch skin lesions; refer any such lesion to dermatology.',
              [ 'msh2Force', 'lynch' ]
            ],
            [
              'New persistent headache, seizure, or focal neurologic symptoms',
              'Evaluate promptly; no routine brain screening.',
              [ 'msh2Force' ]
            ],
            [
              'Cancer genetics',
              'Confirm the exact variant. Test first-degree relatives (50% per child; siblings at risk even without parental cancer), usually from age 18 years unless family cancers began very young; negative relatives follow population screening. If a partner also carries an MSH2 variant, each child has a 25% chance of constitutional mismatch repair deficiency.',
              [ 'lynch', 'msh2Cmmrd' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run endoscopy, urinary and prostate decisions, and aspirin here.',
      summary: 'Other screening only on family history.',
      steps: [
        {
          title: 'Keep endoscopy on schedule',
          decision: 'Track due dates here; gastroenterology performs and interprets.',
          actions: [
            [
              'Age 20–25 years, or 2–5 years before the earliest family colorectal cancer if before age 25 years',
              'High-quality colonoscopy with polyp removal every 1–2 years (NCCN); EHTG/ESCP: from age 25 years, every 2–3 years. Past the start age: arrange it now.',
              [ 'msh2GrSurveillance', 'msh2Force', 'msh2Mallorca' ]
            ],
            [ 'Any age', 'Favor yearly colonoscopy.', [ 'msh2Force' ] ],
            [
              'Age 30–40 years',
              'Upper endoscopy of stomach and duodenum with random gastric biopsies for H. pylori, autoimmune gastritis, and intestinal metaplasia; repeat every 2–4 years by findings, gastric cancer family history, and Asian ancestry.',
              [ 'msh2GrSurveillance', 'msh2Force' ]
            ],
            [
              'H. pylori found, or no upper endoscopy planned',
              'Treat H. pylori; without endoscopy, test noninvasively and treat if positive.',
              [ 'msh2Force', 'lynch' ]
            ],
            [
              'No colorectal neoplasia',
              'No prophylactic colectomy for MSH2 alone.',
              [ 'lynch', 'msh2Mallorca' ]
            ]
          ]
        },
        {
          title: 'Decide on urinary screening',
          decision: 'Highest urinary risk of the Lynch genes, but no screening strategy has been shown to reduce deaths.',
          actions: [
            [
              'Age 30–35 years onward',
              'Discuss annual urinalysis. GeneReviews lists it for all Lynch genes, with cytology considered for MSH2; NCCN frames urothelial screening as a discussion for carriers with a relative with bladder, kidney, or ureteral cancer.',
              [ 'msh2GrSurveillance', 'msh2Force' ]
            ],
            [
              'Patient chooses screening',
              'Urine cytology may be added yearly. In a Danish registry, cytology detected 29% of urothelial cancers (specificity 96%), and 5 of 14 cancers arose between screens. EHTG/ESCP found no demonstrated benefit.',
              [ 'msh2GrSurveillance', 'msh2Mallorca' ]
            ],
            [
              'Visible or microscopic hematuria, or flank pain',
              'Refer to urology rather than repeating urine tests. Upper urinary tract cancer reaches 15.8% by age 75 years.',
              [ 'msh2Plsd2023', 'msh2GrSurveillance' ]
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
              [ 'msh2Capp2', 'msh2Capp3', 'msh2Mallorca', 'lynch' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, physical activity, and limited alcohol (mostly observational evidence).',
              [ 'msh2Mallorca', 'lynch' ]
            ]
          ]
        },
        {
          title: 'Discuss prostate screening at 40',
          decision: 'NCCN supports an earlier shared PSA decision.',
          actions: [
            [
              'Age 40 years',
              'Discuss benefits, harms, and limits; if chosen, PSA with or without digital rectal examination.',
              [ 'msh2Force', 'msh2Plsd2023' ]
            ],
            [ 'Age 75 years, if screening', 'Revisit whether to continue, change, or stop.', [ 'msh2Force' ] ],
            [
              'Evidence check',
              'EHTG/ESCP found no demonstrated benefit and GeneReviews defers to population screening; the earlier start is a guideline judgment, not a proven benefit.',
              [ 'msh2Mallorca', 'msh2GrSurveillance' ]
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
              [ 'msh2GrSurveillance', 'msh2Force' ]
            ],
            [
              'Iron-deficiency anemia, gastrointestinal bleeding, or unexplained abdominal pain',
              'Refer for capsule endoscopy and/or small bowel enterography. No small bowel screening without symptoms.',
              [ 'msh2GrSurveillance' ]
            ],
            [
              'Every 1–2 years, or any sebaceous adenoma, sebaceous carcinoma, or keratoacanthoma',
              'Discuss a skin examination every 1–2 years with a clinician familiar with Lynch skin lesions; refer any such lesion to dermatology.',
              [ 'msh2Force', 'lynch' ]
            ],
            [
              'New persistent headache, seizure, or focal neurologic symptoms',
              'Evaluate promptly; no routine brain screening.',
              [ 'msh2Force' ]
            ],
            [
              'Cancer genetics',
              'Confirm the exact variant. Test first-degree relatives (50% per child; siblings at risk even without parental cancer), usually from age 18 years unless family cancers began very young; negative relatives follow population screening. If a partner also carries an MSH2 variant, each child has a 25% chance of constitutional mismatch repair deficiency.',
              [ 'lynch', 'msh2Cmmrd' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Biliary tract and breast cancers: no MSH2-specific screening; population screening adjusted for family history.',
    sources: [ 'msh2GrSurveillance', 'msh2Force' ]
  },
  otherGuidance: {
    title: 'Other cancer guidance',
    items: [
      {
        name: 'Small bowel cancer',
        text: 'NCCN suggests asking whether each upper endoscopy should look further into the duodenum.',
        sources: [ 'msh2GrSurveillance', 'msh2Plsd2023', 'msh2Force' ]
      },
      {
        name: 'Sarcoma',
        text: 'NCCN lists 4.2% sarcoma risk, no age horizon. In 81 Lynch carriers with sarcoma (France), 40% had MSH2 variants. No screening.',
        sources: [ 'msh2ForceRisk', 'lynch' ]
      },
      {
        name: 'Adrenocortical carcinoma',
        text: 'Rare (under 1% in one family series), most often with MSH2. No screening; evaluate an adrenal mass or hormone excess promptly.',
        sources: [ 'lynch' ]
      }
    ]
  },
  closingNote: 'After a Lynch cancer, coordinate with the treating team; surveillance of remaining organs continues.',
  details: [
    {
      title: 'Severity',
      text: '10-year survival after colon cancer before age 65 years: 89%; after endometrial cancer: 91%. Across Lynch genes, lower after upper urinary tract (73%) and bladder (71%) cancers, poor after pancreatic (17%), brain (34%), and biliary tract (42%). More MSH2 deaths followed non-colorectal than colorectal cancers.',
      sources: [ 'msh2Plsd2023', 'msh2FourLynch', 'cancerPrognosis' ]
    },
    {
      title: 'Limits of colonoscopy',
      text: 'Colorectal cancer incidence under surveillance was not lower than historical estimates for MLH1 and MSH2 carriers; quality matters as much as frequency.',
      sources: [ 'msh2Plsd2023', 'msh2FourLynch', 'msh2Mallorca' ]
    },
    {
      title: 'Association evidence',
      text: 'In UK Biobank (47 unselected MSH2 carriers), colorectal and endometrial risks by age 70 years had lower point estimates than PLSD with overlapping CIs. BioBank Japan confirms colorectal, endometrial, gastric, ureteral, and bladder association at study-wide significance.',
      sources: [ 'msh2Plsd2023', 'msh2Ukb', 'msh2Bbj' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Metachronous risk is substantially lower after extended than segmental resection; consider extended colectomy for a first colon cancer. Rectal cancer needs mismatch repair testing and multidisciplinary review. Metastatic or unresectable mismatch repair-deficient tumors are candidates for immune checkpoint inhibitors.',
      sources: [ 'lynch', 'msh2Mallorca' ]
    },
    {
      title: 'MSH2 variant types',
      text: 'Deletions and duplications make up 20–40% of MSH2 pathogenic variants; this panel also detects the exon 1–7 (Boland) inversion. EPCAM 3′ deletions silence MSH2 by methylation; see the EPCAM page.',
      sources: [ 'lynch', 'msh2Invitae' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. Biallelic MSH2 variants cause constitutional mismatch repair deficiency (CMMRD); fewer than 20% of cases involve MLH1 or MSH2. About half develop cancer by age 10 years and 80–90% before 18 years, including high-grade brain tumors, hematologic cancers such as T-cell lymphoblastic lymphoma, and Lynch-spectrum cancers. ERN GENTURIS: examination every 6 months, brain MRI every 6 months from age 2 to 20 years, and colonoscopy at least yearly from 6 years, under a specialist pediatric and genetics team.',
    sources: [ 'msh2Cmmrd', 'lynch' ]
  },
  notes: [
    'Risk figures are PLSD cumulative incidence to age 75 years, the database horizon, not age 80 years. Carriers were followed under colonoscopy surveillance; organ removal ended follow-up for that organ. Figures are cumulative from age 25 years, not remaining risk at the patient’s current age; the PLSD calculator at plsd.eu gives remaining risk by age, sex, and gene.',
    'The screening schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, and Gastric) and Version 1.2027 (Breast, Ovarian, Pancreatic, and Prostate) as summarized in GeneReviews Table 8 (September 2026 update) and by FORCE; the primary NCCN document was not accessed. The two summaries differ for MSH2 on urinary screening (GeneReviews offers urinalysis to all and cytology for MSH2; FORCE limits the discussion to a urothelial family history) and on prostate screening (FORCE lists a PSA discussion from age 40 years; GeneReviews defers to population screening). NCCN lifetime ranges in the details are from FORCE, and their age horizon was not verified.',
    'International guidance differs. EHTG/ESCP (2021) starts colonoscopy at age 25 years with a 2–3 year interval and found no proven benefit from gastric, small bowel, pancreatic, urinary tract, or prostate surveillance. The Manchester consensus, endorsed by EHTG/ESCP, does not recommend routine invasive gynecologic surveillance. ESMO and ESGO guidance were not accessed for this page.',
    'Odds ratios come mainly from a Japanese biobank with nine MSH2 control carriers; they confirm association but give imprecise magnitude. Exact variant, family history, prior cancer, prior surgery, and organs present change management. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'msh2Plsd2023',
    'msh2PlsdTool',
    'msh2GrSurveillance',
    'msh2Force',
    'msh2ForceRisk',
    'msh2Mallorca',
    'msh2Manchester',
    'msh2Bbj'
  ],
  sources: {
    msh2GrRisk: {
      title: 'Lynch syndrome: cancer risks by gene by age 65 years',
      label: 'GeneReviews · Table 3',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1211/table/hnpcc.T.lynch_syndrome_cancer_risks_by_g/?report=objectonly',
      type: 'Clinical reference · September 2026',
      note: 'MSH2 risk by age 65 years from PLSD 2023, set against worldwide general-population risk to age 64 years. Read through the NCBI /sites/ path.'
    },
    msh2GrSurveillance: {
      title: 'Lynch syndrome: recommended surveillance',
      label: 'GeneReviews · Table 8',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1211/table/hnpcc.T.lynch_syndrome_recommended_surve/?report=objectonly',
      type: 'Clinical reference · Table 8',
      note: 'US recommendations summarized from NCCN Version 1.2026; primary NCCN text was not independently accessed. MSH2: colonoscopy every 1–2 years from age 20–25 years; upper endoscopy every 2–4 years from age 30–40 years; annual urinalysis from age 30–35 years with urine cytology considered for MSH2.'
    },
    msh2Plsd2023: {
      title: 'Mortality by age, gene and gender in carriers of pathogenic mismatch repair gene variants receiving surveillance for early cancer diagnosis and treatment: a report from the Prospective Lynch Syndrome Database',
      label: 'Dominguez-Valentin et al. · EClinicalMedicine 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10166779/',
      type: 'Prospective observational cohort',
      note: 'Supplementary Table S4: MSH2 cumulative incidence by organ, sex, and age to 75 years. Table 1: incidence by age 65 years and mortality. Table 3: median age at diagnosis. Text: 10-year survival by gene; skin cancers not reported consistently.'
    },
    msh2PlsdTool: {
      title: 'PLSD cancer risk calculator',
      label: 'PLSD · plsd.eu version 5',
      url: 'https://www.plsd.eu/',
      type: 'Online risk tool',
      note: 'Remaining cumulative risk by current age, sex, and gene for carriers under colonoscopy; version 5 corresponds to the 2023 PLSD reports.'
    },
    msh2Ukb: {
      title: 'Estimating cancer risk in carriers of Lynch syndrome variants in UK Biobank',
      label: 'Fummey et al. · J Med Genet 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11420727/',
      type: 'Population-based cohort',
      note: '47 MSH2 carriers among 454,756 participants. MSH2 colorectal cancer by age 70 years: 31.0% men, 32.8% women; endometrial 23.7%; no breast cancer excess.'
    },
    msh2Bbj: {
      title: 'Pan-cancer prevalence, risk, and clinical and demographic characteristics of Lynch syndrome-associated variants in BioBank Japan',
      label: 'Mizukami et al. · Commun Med 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12700874/',
      type: 'Case-control study',
      note: 'Table 2 and Supplementary Table 4: MSH2 ORs by cancer type, adjusted for age, sex, and area; nine MSH2 carriers among 38,297 controls.'
    },
    msh2PancreasOdds: {
      title: 'Association between inherited germline mutations in cancer predisposition genes and risk of pancreatic cancer',
      label: 'Hu et al. · JAMA 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6092184/',
      type: 'Case-control study',
      note: 'MSH2 pancreatic cancer OR 1.58 (95% CI 0.09–7.54), one carrier among 2,999 cases against gnomAD reference controls; not significant.'
    },
    msh2BreastOdds: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Breast Cancer Association Consortium · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Population-based case-control study',
      note: 'MSH2 protein-truncating variants OR 1.06 (95% CI 0.47–2.36) in population-based studies; MSH2 could not be classified.'
    },
    msh2Ovarian: {
      title: 'Frequency of mutations in a large series of clinically ascertained ovarian cancer cases tested on multi-gene panels compared to reference controls',
      label: 'Lilyquist et al. · Gynecol Oncol 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5801741/',
      type: 'Clinical testing series',
      note: 'MSH2 standardized risk ratio 13.91 (95% CI 8.82–20.87) against ExAC controls; not an OR; patients referred for testing.'
    },
    msh2Mallorca: {
      title: 'European guidelines from the EHTG and ESCP for Lynch syndrome: an updated third edition of the Mallorca guidelines based on gene and gender',
      label: 'Seppälä et al. · Br J Surg 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10364896/',
      type: 'European professional guideline',
      note: 'MSH2: colonoscopy from age 25 years every 2–3 years; extended surgery for a first colon cancer; aspirin at least 75–100 mg daily; no demonstrated benefit from gastric, small bowel, pancreatic, urinary tract, or prostate surveillance; urine cytology sensitivity 29% in a Danish registry study.'
    },
    msh2Manchester: {
      title: 'The Manchester International Consensus Group recommendations for the management of gynecological cancers in Lynch syndrome',
      label: 'Crosbie et al. · Genet Med 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6774998/',
      type: 'International consensus',
      note: 'Hysterectomy with bilateral salpingo-oophorectomy offered no earlier than age 35–40 years after childbearing; MSH2 and MLH1 carriers may consider it around age 35 years; estrogen-only HRT to about age 51 years; no routine invasive gynecologic surveillance.'
    },
    msh2Capp2: {
      title: 'Cancer prevention with aspirin in hereditary colorectal cancer (Lynch syndrome), 10-year follow-up and registry-based 20-year data in the CAPP2 study',
      label: 'Burn et al. · Lancet 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7294238/',
      type: 'Randomized controlled trial',
      note: '861 carriers; 600 mg aspirin daily for about 2 years; colorectal cancer HR 0.65 (95% CI 0.43–0.97) by intention to treat.'
    },
    msh2Capp3: {
      title: 'Aspirin for cancer prevention in individuals with Lynch syndrome: first results from the CaPP3 multicentre, randomised, double-blind, non-inferiority trial',
      label: 'Burn et al. · Lancet Gastroenterol Hepatol 2026',
      url: 'https://doi.org/10.1016/S2468-1253(26)00114-7',
      type: 'Randomized dose trial',
      note: 'Abstract read via Europe PMC. 1,866 participants; 100 mg against 600 mg daily, HR 0.97 (95% CI 0.67–1.42) for Lynch cancers by intention to treat; serious bleeding 0 versus 11 participants; formal non-inferiority not concluded.'
    },
    msh2Force: {
      title: 'MSH2: screening and prevention',
      label: 'FORCE · MSH2 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/msh2/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Version 1.2026 (Colorectal, Endometrial, Esophageal, and Gastric) and Version 1.2027 (Breast, Ovarian, Pancreatic, and Prostate) for MSH2, including urothelial screening discussion with a family history and PSA discussion from age 40 years. Page updated September 24, 2026.'
    },
    msh2ForceRisk: {
      title: 'MSH2: cancer risks',
      label: 'FORCE · MSH2 cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/msh2/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'NCCN MSH2 risk ranges labeled lifetime; age horizon not stated. Lists sebaceous and breast risks as unknown. Page updated September 24, 2026.'
    },
    msh2Cmmrd: {
      title: 'ERN GENTURIS guidelines on constitutional mismatch repair deficiency diagnosis, genetic counselling, surveillance, quality of life, and clinical management',
      label: 'Colas et al. · Eur J Hum Genet 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11607302/',
      type: 'European reference network guideline',
      note: 'Biallelic MMR disease: gene distribution (fewer than 20% MLH1 or MSH2), cancer spectrum, childhood surveillance schedule, and treatment.'
    },
    msh2FourLynch: {
      title: 'Dominantly inherited micro-satellite instable cancer: the four Lynch syndromes. An EHTG, PLSD position statement',
      label: 'Møller et al. · Hered Cancer Clin Pract 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10568908/',
      type: 'Expert position statement',
      note: 'Describes MSH2 as high penetrance with cancers in all Lynch organs; most deaths follow non-colorectal cancers; colorectal incidence under surveillance not reduced for MSH2. Observed risk of dying from gynecologic cancer diagnosed before age 40 years was 0%; prophylactic hysterectomy or oophorectomy before 40 years solely for prevention judged unwarranted.'
    },
    msh2Invitae: {
      title: 'Invitae Comprehensive Genetic Risk Panel, test 16001',
      label: 'Invitae · Test 16001 catalog',
      url: 'https://www.invitae.com/providers/test-catalog/test-16001',
      type: 'Laboratory test catalog',
      note: 'MSH2 assay note: analysis includes the exon 1–7 inversion (Boland mutation); sequencing of exons 2 and 5 covers coding sequence plus or minus 10 bp.'
    }
  }
};
