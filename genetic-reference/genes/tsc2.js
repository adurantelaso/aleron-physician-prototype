/* TSC2: tuberous sclerosis complex, one affected copy. Built October 2026 from the 2021 International TSC Consensus, ClinGen AC026, GeneReviews, and TOSCA and Dabora genotype data. */
export default {
  symbol: 'TSC2',
  genotype: 'Heterozygous',
  meta: {
    full: 'TSC complex subunit 2',
    sub: 'Tuberous sclerosis complex',
    tags: 'TSC Tuberous sclerosis Angiomyolipoma Kidney LAM Lymphangioleiomyomatosis Lung Epilepsy SEGA TAND Tuberin PKD1 Polycystic kidney mTOR'
  },
  summary: 'A pathogenic TSC2 variant establishes tuberous sclerosis complex even without features, which appear at different ages. Adult threats are renal angiomyolipoma with bleeding and chronic kidney disease, and lung lymphangioleiomyomatosis (LAM) in women; TSC2 disease is on average more severe than TSC1, and a deletion into PKD1 adds early severe polycystic kidney disease.',
  table: {
    caption: 'Tuberous sclerosis manifestations',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'all', label: 'Frequency in TSC, all genes (%)' },
      { key: 'gene', label: 'Frequency with a TSC2 variant (%)' }
    ],
    rows: [
      {
        id: 'aml',
        name: 'Renal angiomyolipoma',
        women: { all: '70–80%', gene: '58%' },
        men: { all: '70–80%', gene: '58%' }
      },
      {
        id: 'renal-cysts',
        name: 'Multiple renal cysts',
        women: { all: '14–45%', gene: '34%' },
        men: { all: '14–45%', gene: '34%' }
      },
      {
        id: 'rcc',
        name: 'Renal cell carcinoma',
        women: { all: 'Under 3%', gene: '1.2% (any renal malignancy)', preliminary: true },
        men: { all: 'Under 3%', gene: '1.2% (any renal malignancy)', preliminary: true }
      },
      {
        id: 'lam',
        name: 'Lymphangioleiomyomatosis (LAM)',
        women: { all: '30–40%', gene: '14–18%', preliminary: true },
        men: { all: '10–12%', gene: 'Not established' }
      },
      {
        id: 'epilepsy',
        name: 'Epilepsy',
        women: { all: 'Over 80%', gene: '97%' },
        men: { all: 'Over 80%', gene: '97%' }
      },
      {
        id: 'intellectual',
        name: 'Intellectual disability',
        women: { all: '44–64%', gene: '73%' },
        men: { all: '44–64%', gene: '73%' }
      },
      {
        id: 'autism',
        name: 'Autism spectrum disorder',
        women: { all: '16–61%', gene: 'Not established' },
        men: { all: '16–61%', gene: 'Not established' }
      },
      {
        id: 'sega',
        name: 'Subependymal giant cell astrocytoma (SEGA)',
        women: { all: '5–20%', gene: '12%' },
        men: { all: '5–20%', gene: '12%' }
      },
      {
        id: 'angiofibroma',
        name: 'Facial angiofibromas',
        women: { all: '75–86%', gene: '78%' },
        men: { all: '75–86%', gene: '78%' }
      },
      {
        id: 'retinal',
        name: 'Retinal astrocytic hamartomas',
        women: { all: '30–50%', gene: '28%' },
        men: { all: '30–50%', gene: '28%' }
      }
    ],
    note: 'Share of people with TSC who have the feature, mostly young clinic cohorts; not lifetime risk. All rows except lymphangioleiomyomatosis (LAM) pool both sexes; for renal angiomyolipoma, Evidence gives figures by sex across genotypes. † Few events.'
  },
  riskDetails: {
    notes: [
      'All-gene column: clinically diagnosed TSC. TSC2 column: TOSCA (2,211 participants, median age 13 years; 654 with TSC2 variants) and Dabora 2001 (158 TSC2, 28 TSC1; mean age about 11 and 15 years). Adult figures are likely higher for age-dependent features; a panel-found adult without features may be at the mild end.',
      'Penetrance is complete after detailed evaluation; expression varies widely.'
    ],
    sections: [
      {
        title: 'Renal angiomyolipoma',
        rows: [
          {
            label: 'Women',
            text: 'TOSCA (sexes pooled): 8.9% at age 2 years or younger, 77.7% after 40 years. TSC2 (sexes pooled): 57.5% (373 patients) against 33.0% with TSC1 (OR 2.8, 95% CI 2.0–3.9); 60% (89 of 148) against 29% in Dabora 2001. All genotypes: angiomyolipoma history in 53.4% of women, against 42.2% of men; among women with angiomyolipoma, hemorrhage 6.9% and lesions over 3 cm 35.9%.'
          },
          {
            label: 'Men',
            text: 'TOSCA (sexes pooled): 8.9% at age 2 years or younger, 77.7% after 40 years. TSC2 (sexes pooled): 57.5% (373 patients) against 33.0% with TSC1 (OR 2.8, 95% CI 2.0–3.9); 60% (89 of 148) against 29% in Dabora 2001. All genotypes: angiomyolipoma history in 42.2% of men, against 53.4% of women; among men with angiomyolipoma, hemorrhage 3.2% and lesions over 3 cm 30.0%.'
          },
          {
            label: 'TSC2 course',
            text: 'Diagnosed earlier (median 9 against 21 years), more often multiple (92% against 67%), bilateral (87% against 48%), over 3 cm (31.2% against 11.5%), and growing (23.5% against 11.5%). All baseline bleeding was in TSC2 carriers (among those with angiomyolipoma, hemorrhage 5.2% and hematuria 3.9%). By 40 years the share needing intervention did not differ by gene.'
          }
        ],
        sources: [ 'tsc2ClinGen', 'tsc2ToscaRenal', 'tsc2Dabora' ]
      },
      {
        title: 'Multiple renal cysts',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: all TSC: adults 14–45%, children 10–20%. TSC2: 33.6% (220 of 654) against 13.3% with TSC1; grade 2 or higher 17% (25 of 149) against 0% (Dabora 2001). Polycystic disease from a contiguous TSC2–PKD1 deletion in 4.7% (31 of 654). Cysts are more common with truncating variants.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: all TSC: adults 14–45%, children 10–20%. TSC2: 33.6% (220 of 654) against 13.3% with TSC1; grade 2 or higher 17% (25 of 149) against 0% (Dabora 2001). Polycystic disease from a contiguous TSC2–PKD1 deletion in 4.7% (31 of 654). Cysts are more common with truncating variants.'
          }
        ],
        sources: [ 'tsc2ClinGen', 'tsc2ToscaRenal', 'tsc2Dabora' ]
      },
      {
        title: 'Renal cell carcinoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: renal malignancy of any type, TSC2: 1.2% (8 of 654) at TOSCA baseline against 2.0% with TSC1; point prevalence in a young cohort, too few events to compare genes.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: renal malignancy of any type, TSC2: 1.2% (8 of 654) at TOSCA baseline against 2.0% with TSC1; point prevalence in a young cohort, too few events to compare genes.'
          }
        ],
        sources: [ 'tsc2ClinGen', 'tsc2ToscaRenal' ]
      },
      {
        title: 'Lymphangioleiomyomatosis (LAM)',
        rows: [
          {
            label: 'Women',
            text: 'All TSC: cystic lung change in up to 80% by age 40 years in one study; mean age at diagnosis 28 years. TSC2: 14% (5 of 36 women aged 16 years or older) to 18% (3 of 17 sporadic women) against 0 of 6 and 0 of 5 with TSC1 (Dabora 2001); 17 of 19 genotyped women with TSC-LAM (89.5%) had TSC2 variants. Carboxy-terminal variants may increase LAM incidence or severity.'
          },
          { label: 'Men', text: 'Symptomatic LAM is very rare.' }
        ],
        sources: [ 'tsc2ClinGen', 'tsc2Dabora', 'tsc2LamAudit' ]
      },
      {
        title: 'Epilepsy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: all-gene figure possibly inflated by ascertainment; onset usually at 3–8 months of age. TSC2: 97% (153 of 158) against 86% with TSC1.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: all-gene figure possibly inflated by ascertainment; onset usually at 3–8 months of age. TSC2: 97% (153 of 158) against 86% with TSC1.'
          }
        ],
        sources: [ 'tsc2ClinGen', 'tsc2Dabora' ]
      },
      {
        title: 'Intellectual disability',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: TSC2: any degree 73% (66 of 90 sporadic patients aged 6 years or older) against 50%; moderate or severe 46% (52 of 113, all patients aged 6 years or older) against 21% with TSC1.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: TSC2: any degree 73% (66 of 90 sporadic patients aged 6 years or older) against 50%; moderate or severe 46% (52 of 113, all patients aged 6 years or older) against 21% with TSC1.'
          }
        ],
        sources: [ 'tsc2ClinGen', 'tsc2Dabora' ]
      },
      {
        title: 'Autism spectrum disorder',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: associated with seizure history (OR 3.79), infantile spasms (OR 3.04), infant seizure onset (OR 2.65), and male sex (OR 1.62), not genotype.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: associated with seizure history (OR 3.79), infantile spasms (OR 3.04), infant seizure onset (OR 2.65), and male sex (OR 1.62), not genotype.'
          }
        ],
        sources: [ 'tsc2ClinGen' ]
      },
      {
        title: 'Subependymal giant cell astrocytoma (SEGA)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: mostly arises in childhood. TSC2: 12% (13 of 118 sporadic patients) against 9% with TSC1, not significant. TOSCA: bilateral in 34% and growing in 16% against 18% and 4.5%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: mostly arises in childhood. TSC2: 12% (13 of 118 sporadic patients) against 9% with TSC1, not significant. TOSCA: bilateral in 34% and growing in 16% against 18% and 4.5%.'
          }
        ],
        sources: [ 'tsc2ClinGen', 'tsc2Dabora', 'tsc2Tosca' ]
      },
      {
        title: 'Facial angiofibromas',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: TSC2: 78% (95 of 121 sporadic patients aged 2 years or older) against 59% with TSC1, more severe.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: TSC2: 78% (95 of 121 sporadic patients aged 2 years or older) against 59% with TSC1, more severe.'
          }
        ],
        sources: [ 'tsc2ClinGen', 'tsc2Dabora' ]
      },
      {
        title: 'Retinal astrocytic hamartomas',
        rows: [
          { label: 'Women', text: 'Sexes pooled: TSC2: 28% (41 of 144) against 0 of 20 with TSC1.' },
          { label: 'Men', text: 'Sexes pooled: TSC2: 28% (41 of 144) against 0 of 20 with TSC1.' }
        ],
        sources: [ 'tsc2ClinGen', 'tsc2Dabora' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run kidney, lung, and organ surveillance here; refer treatment to TSC specialists.',
      summary: 'Surveillance is lifelong; watch for polycystic kidney disease.',
      steps: [
        {
          title: 'Complete the baseline evaluation',
          decision: 'A newly identified carrier needs the full TSC baseline once; the TSC clinic or clinical genetics coordinates it.',
          actions: [
            [
              'At result',
              'Brain MRI; comprehensive TAND assessment; detailed skin and dental examination; 12-lead ECG; ophthalmic examination with dilated fundoscopy. Abdominal imaging, blood pressure, and GFR are in the kidney step.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'At result',
              '2021 consensus: baseline routine EEG awake and asleep, with 8–24 hour video-EEG if abnormal. Other guidance limits EEG to suspected seizures.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ]
          ]
        },
        {
          title: 'Schedule kidney monitoring',
          decision: 'Record angiomyolipoma size in cm and GFR in mL/min/1.73 m2.',
          actions: [
            [
              'At result',
              'Abdominal MRI for angiomyolipoma and cysts, blood pressure, and GFR; use cystatin C when low muscle mass makes creatinine eGFR unreliable.',
              [ 'tsc2Northrup' ]
            ],
            [
              'At least yearly',
              'GFR, proteinuria, and blood pressure, even when imaging is stable.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Every 1–3 years for life',
              'Abdominal MRI; yearly if a lesion nears 3 cm or grows, less often with none or only lesions under 1 cm. CT only without MRI.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [ 'Stable lesions', 'Ultrasound may alternate with MRI.', [ 'tsc2ClinGen' ] ],
            [
              'Deletion including PKD1, or many cysts',
              'Refer to nephrology early: a contiguous TSC2–PKD1 deletion causes polycystic kidney disease (4.7% of TSC2 carriers) that can reach kidney failure in childhood or early adulthood.',
              [ 'tsc2ToscaRenal', 'tsc2Northrup' ]
            ],
            [
              'Hypertension',
              'ACE inhibitor or angiotensin receptor blocker first (category 1); compatible with an mTOR inhibitor.',
              [ 'tsc2Northrup' ]
            ],
            [
              'ACE inhibitor with everolimus',
              'Counsel about angioedema (labeled interaction); stop everolimus and seek care for facial, lip, or tongue swelling.',
              [ 'tsc2EverolimusLabel' ]
            ],
            [
              'At result and each review',
              'Teach bleeding signs (sudden flank or abdominal pain, blood in the urine, faintness) and the nearest emergency centre.',
              [ 'tsc2ClinGen' ]
            ]
          ]
        },
        {
          title: 'Screen the lungs for LAM',
          decision: 'Keep the CT on schedule until menopause.',
          actions: [
            [ 'Age 18 years or older', 'Baseline chest CT, ultra-low-dose when possible.', [ 'tsc2Northrup' ] ],
            [
              'Negative CT, no symptoms',
              'Repeat chest CT every 5–7 years through menopause, sooner with symptoms.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Every visit',
              'Ask about dyspnea, cough, chest pain, smoking, and vaping; advise against all tobacco smoke and vaping.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Contraception, menopause therapy, or pregnancy planning',
              'Counsel on exogenous estrogen and on pregnancy, linked to faster lung function decline and pneumothorax in LAM.',
              [ 'tsc2Northrup', 'tsc2GeneReviews' ]
            ],
            [
              'Vaccines',
              'Keep influenza, pneumococcal, and recombinant shingles vaccines current; on an mTOR inhibitor, give the recombinant shingles vaccine regardless of age and avoid live vaccines; if one is essential, hold the drug 1–2 weeks before and resume 1–2 weeks after.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ]
          ]
        },
        {
          title: 'Keep other organ checks on schedule',
          decision: 'Send each result to the TSC clinic.',
          actions: [
            [
              'Every 3–5 years',
              '12-lead ECG for conduction defects, sooner if symptomatic; echocardiography in adults only for symptoms.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [ 'Every year', 'Ophthalmic examination, even without symptoms.', [ 'tsc2Northrup' ] ],
            [ 'Every 6 months', 'Dental examination for enamel pits and oral fibromas.', [ 'tsc2Northrup' ] ],
            [
              'Every year',
              'TAND Checklist screen; refer any concern. Work up a sudden behavior change for SEGA, seizures, or kidney disease.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Younger than 25 years',
              'Brain MRI every 1–3 years for SEGA; a SEGA known from childhood still needs periodic adult imaging.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Skin',
              'Review skin lesions and advise sun protection (SPF 30 or higher).',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and treatment',
          decision: 'Specialists choose drugs and procedures; track their plan here.',
          actions: [
            [
              'TSC clinic or clinical genetics',
              'Confirm the classification and take a three-generation history; genetics reviews any low-level or mosaic result or large deletion.',
              [ 'tsc2Northrup', 'tsc2GeneReviews' ]
            ],
            [
              'Nephrology or urology',
              'Growing asymptomatic angiomyolipoma over 3 cm: mTOR inhibitor first-line; selective embolization or kidney-sparing resection second-line. Avoid nephrectomy.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Pulmonology, if CT shows LAM',
              'Baseline pulmonary function tests and 6-minute walk test, then PFTs at least yearly. Sirolimus is first-line for FEV1 below 70% predicted, DLCO below 80%, air trapping (RV above 120%), FEV1 decline over 90 mL per year, oxygen desaturation, or chylous effusion; if already taking everolimus, continue it rather than switching. Trial an inhaled bronchodilator for wheeze or obstruction. Hormonal therapy and doxycycline are not recommended.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Neurology with TSC epilepsy expertise',
              'For seizures: EEG as needed, antiseizure treatment, everolimus add-on after two failed medicines, surgery evaluation after three, and SUDEP counseling.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Dermatology',
              'Topical sirolimus for flat or minimally raised angiofibromas; excision or laser for raised lesions.',
              [ 'tsc2Northrup' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test the family',
          decision: 'Act when the trigger occurs.',
          actions: [
            [
              'Sudden flank pain, blood in the urine, or shock',
              'Emergency care; embolization then corticosteroids is first-line for acute angiomyolipoma bleeding.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Sudden chest pain or breathlessness',
              'Assess for pneumothorax; offer pleurodesis after a first pneumothorax rather than waiting for recurrence.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Pancreatic lesion on MRI',
              'Refer to endocrinology for possible neuroendocrine tumor.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Planned surgery on an mTOR inhibitor',
              'Hold it 1–2 weeks before and resume 2–4 weeks after, once recovered; warn about impaired wound healing.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Planning pregnancy on antiseizure medicine',
              'Arrange a preconception review of the regimen with neurology.',
              [ 'tsc2GeneReviews' ]
            ],
            [
              'Family testing',
              'Offer testing to parents, siblings, and children, even if unaffected; each child has a 50% chance of inheriting it, and about two thirds of TSC is de novo. Prenatal and preimplantation testing are possible.',
              [ 'tsc2GeneReviews', 'tsc2Northrup' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run kidney and organ surveillance here; refer treatment to TSC specialists.',
      summary: 'Surveillance is lifelong; image the lungs only for symptoms.',
      steps: [
        {
          title: 'Complete the baseline evaluation',
          decision: 'A newly identified carrier needs the full TSC baseline once; the TSC clinic or clinical genetics coordinates it.',
          actions: [
            [
              'At result',
              'Brain MRI; comprehensive TAND assessment; detailed skin and dental examination; 12-lead ECG; ophthalmic examination with dilated fundoscopy. Abdominal imaging, blood pressure, and GFR are in the kidney step.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'At result',
              '2021 consensus: baseline routine EEG awake and asleep, with 8–24 hour video-EEG if abnormal. Other guidance limits EEG to suspected seizures.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ]
          ]
        },
        {
          title: 'Schedule kidney monitoring',
          decision: 'Record angiomyolipoma size in cm and GFR in mL/min/1.73 m2.',
          actions: [
            [
              'At result',
              'Abdominal MRI for angiomyolipoma and cysts, blood pressure, and GFR; use cystatin C when low muscle mass makes creatinine eGFR unreliable.',
              [ 'tsc2Northrup' ]
            ],
            [
              'At least yearly',
              'GFR, proteinuria, and blood pressure, even when imaging is stable.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Every 1–3 years for life',
              'Abdominal MRI; yearly if a lesion nears 3 cm or grows, less often with none or only lesions under 1 cm. CT only without MRI.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [ 'Stable lesions', 'Ultrasound may alternate with MRI.', [ 'tsc2ClinGen' ] ],
            [
              'Deletion including PKD1, or many cysts',
              'Refer to nephrology early: a contiguous TSC2–PKD1 deletion causes polycystic kidney disease (4.7% of TSC2 carriers) that can reach kidney failure in childhood or early adulthood.',
              [ 'tsc2ToscaRenal', 'tsc2Northrup' ]
            ],
            [
              'Hypertension',
              'ACE inhibitor or angiotensin receptor blocker first (category 1); compatible with an mTOR inhibitor.',
              [ 'tsc2Northrup' ]
            ],
            [
              'ACE inhibitor with everolimus',
              'Counsel about angioedema (labeled interaction); stop everolimus and seek care for facial, lip, or tongue swelling.',
              [ 'tsc2EverolimusLabel' ]
            ],
            [
              'At result and each review',
              'Teach bleeding signs (sudden flank or abdominal pain, blood in the urine, faintness) and the nearest emergency centre.',
              [ 'tsc2ClinGen' ]
            ]
          ]
        },
        {
          title: 'Ask about lung symptoms',
          decision: 'No routine chest CT without symptoms.',
          actions: [
            [
              'Every visit',
              'Ask about dyspnea, cough, chest pain, smoking, and vaping; advise against all tobacco smoke and vaping.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Respiratory symptoms or pneumothorax',
              'Order a chest CT; LAM occurs in 10–12% of men with TSC but is rarely symptomatic.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Vaccines',
              'Keep influenza, pneumococcal, and recombinant shingles vaccines current; on an mTOR inhibitor, give the recombinant shingles vaccine regardless of age and avoid live vaccines; if one is essential, hold the drug 1–2 weeks before and resume 1–2 weeks after.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ]
          ]
        },
        {
          title: 'Keep other organ checks on schedule',
          decision: 'Send each result to the TSC clinic.',
          actions: [
            [
              'Every 3–5 years',
              '12-lead ECG for conduction defects, sooner if symptomatic; echocardiography in adults only for symptoms.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [ 'Every year', 'Ophthalmic examination, even without symptoms.', [ 'tsc2Northrup' ] ],
            [ 'Every 6 months', 'Dental examination for enamel pits and oral fibromas.', [ 'tsc2Northrup' ] ],
            [
              'Every year',
              'TAND Checklist screen; refer any concern. Work up a sudden behavior change for SEGA, seizures, or kidney disease.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Younger than 25 years',
              'Brain MRI every 1–3 years for SEGA; a SEGA known from childhood still needs periodic adult imaging.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Skin',
              'Review skin lesions and advise sun protection (SPF 30 or higher).',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and treatment',
          decision: 'Specialists choose drugs and procedures; track their plan here.',
          actions: [
            [
              'TSC clinic or clinical genetics',
              'Confirm the classification and take a three-generation history; genetics reviews any low-level or mosaic result or large deletion.',
              [ 'tsc2Northrup', 'tsc2GeneReviews' ]
            ],
            [
              'Nephrology or urology',
              'Growing asymptomatic angiomyolipoma over 3 cm: mTOR inhibitor first-line; selective embolization or kidney-sparing resection second-line. Avoid nephrectomy.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Neurology with TSC epilepsy expertise',
              'For seizures: EEG as needed, antiseizure treatment, everolimus add-on after two failed medicines, surgery evaluation after three, and SUDEP counseling.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Dermatology',
              'Topical sirolimus for flat or minimally raised angiofibromas; excision or laser for raised lesions.',
              [ 'tsc2Northrup' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test the family',
          decision: 'Act when the trigger occurs.',
          actions: [
            [
              'Sudden flank pain, blood in the urine, or shock',
              'Emergency care; embolization then corticosteroids is first-line for acute angiomyolipoma bleeding.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Pancreatic lesion on MRI',
              'Refer to endocrinology for possible neuroendocrine tumor.',
              [ 'tsc2Northrup' ]
            ],
            [
              'Planned surgery on an mTOR inhibitor',
              'Hold it 1–2 weeks before and resume 2–4 weeks after, once recovered; warn about impaired wound healing.',
              [ 'tsc2Northrup', 'tsc2ClinGen' ]
            ],
            [
              'Family testing',
              'Offer testing to parents, siblings, and children, even if unaffected; each child has a 50% chance of inheriting it, and about two thirds of TSC is de novo. Prenatal and preimplantation testing are possible.',
              [ 'tsc2GeneReviews', 'tsc2Northrup' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Renal cell carcinoma and pancreatic neuroendocrine tumors have no separate test beyond the routine abdominal MRI; autism and intellectual disability are covered by the yearly TAND screen.',
    sources: [ 'tsc2Northrup' ]
  },
  otherGuidance: {
    title: 'Other TSC-related care',
    items: [
      {
        name: 'Fat-poor angiomyolipoma or suspected renal cell carcinoma',
        text: 'Fat-poor angiomyolipomas usually grow under 5 mm per year in diameter and grow out between structures; carcinoma tends to compress them. Consider needle biopsy with a sheath technique, or open biopsy, for any lesion not confidently a fat-poor angiomyolipoma, with TSC-experienced pathology review including HMB-45 staining.',
        sources: [ 'tsc2Northrup' ]
      },
      {
        name: 'Sclerotic bone lesions',
        text: 'Common on chest CT or abdominal MRI; rarely need intervention and are not metastases.',
        sources: [ 'tsc2Northrup' ]
      },
      {
        name: 'Advanced kidney disease',
        text: 'An mTOR inhibitor can still help prevent bleeding; consider all forms of renal replacement therapy, including with neurological impairment.',
        sources: [ 'tsc2Northrup' ]
      },
      {
        name: 'Side effects on an mTOR inhibitor',
        text: 'Stomatitis, raised lipids, and raised glucose may need dose changes.',
        sources: [ 'tsc2ClinGen' ]
      }
    ]
  },
  closingNote: 'For a patient already followed by a TSC clinic, adopt its intervals and treatment plan.',
  details: [
    {
      title: 'Severity',
      text: 'Central nervous system problems, including TAND, cause most morbidity. Complications of severe intellectual disability (32.5%) and renal disease (27.5%) lead premature deaths; GeneReviews names kidney disease first. Women tend to have milder disease than men, apart from LAM and angiomyolipoma complications.',
      sources: [ 'tsc2GeneReviews', 'tsc2ClinGen', 'tsc2ToscaRenal' ]
    },
    {
      title: 'Association evidence',
      text: 'A pathogenic variant is diagnostic regardless of clinical findings (2021 consensus). TSC2 accounts for about 74% of probands with an identified variant (63.3% of everyone tested in TOSCA), is more often de novo, and is more severe on average: more tubers, seizures, and intellectual disability, earlier and larger angiomyolipomas, more cysts. Some missense variants are milder and run in families; expression varies widely.',
      sources: [ 'tsc2Northrup', 'tsc2ClinGen', 'tsc2Tosca', 'tsc2Dabora' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'mTOR inhibitors are the cornerstone. Everolimus more often produced a 50% or greater reduction in angiomyolipoma size (responder RR 24.69, 95% CI 3.51–173.41, against control) and SEGA volume (RR 27.85, 95% CI 1.74–444.82, against placebo); sirolimus treats qualifying LAM and, topically, facial angiofibromas. Adverse effects are usually mild to moderate: stomatitis, raised lipids and glucose, usually transient amenorrhea.',
      sources: [ 'tsc2ClinGen', 'tsc2Northrup' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance. No separate condition from biallelic germline TSC2 variants is established. TOSCA recorded 5 people with variants in both TSC1 and TSC2, still under investigation. Refer any report of two variants to clinical genetics before changing management.',
    sources: [ 'tsc2Tosca', 'tsc2Northrup' ]
  },
  notes: [
    'Surveillance and treatment follow the 2021 International TSC Consensus (Northrup et al., Pediatric Neurology 2021), read in full from the open-access author copy, cross-checked against ClinGen Adult Actionability report AC026 (version 1.1.4). GeneReviews (revised August 1, 2024) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check and was not read.',
    'TSC2-specific frequencies come from clinic cohorts of mostly children and adolescents; the TSC2 LAM figure rests on 36 or fewer women in one clinic cohort. There is no genotype-first study of adults found by panel testing, who may have milder disease or somatic mosaicism.',
    'Frequencies are proportions observed in the cited cohorts, not lifetime risk or remaining risk at the patient’s current age. Kidney and lung manifestations accumulate through adulthood, so a normal baseline does not end surveillance.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tsc2Northrup', 'tsc2ClinGen', 'tsc2GeneReviews' ],
  sources: {
    tsc2Northrup: {
      title: 'Updated international tuberous sclerosis complex diagnostic criteria and surveillance and management recommendations',
      label: 'Northrup et al. · Pediatr Neurol 2021',
      url: 'https://doi.org/10.1016/j.pediatrneurol.2021.07.011',
      type: 'International consensus guideline',
      note: 'Genetic diagnostic criterion and Table 4 surveillance and management for people already diagnosed: kidney, lung, heart, eye, dental, TAND, and SEGA schedules. Read in the UCL Discovery open-access copy.'
    },
    tsc2ClinGen: {
      title: 'Tuberous sclerosis complex (TSC1, TSC2): adult actionability summary report AC026',
      label: 'ClinGen AC026 · v1.1.4',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC026',
      type: 'Clinical actionability report · literature search December 2021',
      note: 'Feature frequencies, TSC1 versus TSC2 differences, causes of early death, and graded treatment evidence.'
    },
    tsc2GeneReviews: {
      title: 'Tuberous sclerosis complex',
      label: 'GeneReviews · TSC',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1220/',
      type: 'Clinical reference · revised August 2024',
      note: 'Summary only, read through Europe PMC: management, agents to avoid, inheritance, pregnancy, and evaluation of relatives.'
    },
    tsc2ToscaRenal: {
      title: 'Renal manifestations of tuberous sclerosis complex: key findings from the final analysis of the TOSCA study focussing mainly on renal angiomyolipomas',
      label: 'Kingswood et al. · Front Neurol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7526256/',
      type: 'International registry, 2,211 patients',
      note: 'Angiomyolipoma, cyst, and renal malignancy frequencies by genotype, sex, and age.'
    },
    tsc2Dabora: {
      title: 'Mutational analysis in a cohort of 224 tuberous sclerosis patients indicates increased severity of TSC2, compared with TSC1, disease in multiple organs',
      label: 'Dabora et al. · Am J Hum Genet 2001',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1234935/',
      type: 'Genotype-phenotype cohort',
      note: 'Feature frequencies in 158 TSC2 and 28 TSC1 patients, mostly children.'
    },
    tsc2Tosca: {
      title: 'TuberOus SClerosis registry to increase disease Awareness (TOSCA): baseline data on 2093 patients',
      label: 'Kingswood et al. · Orphanet J Rare Dis 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5217262/',
      type: 'International registry',
      note: 'Genotype distribution, SEGA features by gene, and patients reported with both TSC1 and TSC2 variants.'
    },
    tsc2EverolimusLabel: {
      title: 'Afinitor (everolimus) prescribing information',
      label: 'FDA label · everolimus',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2150f73a-179b-4afc-b8ce-67c85cc72f04',
      type: 'Drug label',
      note: 'Warnings 5.4 and 7.2: patients taking concomitant ACE inhibitors may be at increased risk for angioedema; permanently discontinue for angioedema. DailyMed version checked October 2026.'
    },
    tsc2LamAudit: {
      title: 'Lymphangioleiomyomatosis in patients with tuberous sclerosis: a national centre audit',
      label: 'Johnson et al. · Orphanet J Rare Dis 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10967127/',
      type: 'National referral centre audit',
      note: 'Genotypes and features of 75 women with TSC-associated LAM; 17 of 19 genotyped had TSC2 variants.'
    }
  }
};
