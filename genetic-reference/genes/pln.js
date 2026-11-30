// PLN record for the Aleron genetic reference. Heterozygous page; most evidence concerns the p.Arg14del founder variant.
// Women and men have separate plans; the pregnancy action is in the women's plan only.
export default {
  symbol: 'PLN',
  meta: {
    full: 'Phospholamban',
    sub: 'Arrhythmogenic and dilated cardiomyopathy',
    tags: 'PLN phospholamban R14del p.Arg14del arrhythmogenic cardiomyopathy dilated cardiomyopathy ARVC low-voltage ECG heart failure sudden cardiac death ICD Netherlands heart'
  },
  genotype: 'Heterozygous (data mainly p.Arg14del)',
  summary: 'The PLN p.Arg14del founder variant causes arrhythmogenic and dilated cardiomyopathy with a low-voltage ECG, malignant ventricular arrhythmias, and heart failure, from adolescence into old age. A variant-specific calculator guides ICD decisions; risks for other PLN variants are not established.',
  table: {
    caption: 'Cardiac risk with p.Arg14del',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'by70', label: 'Risk by age 70 (%)' }, { key: 'seen', label: 'Frequency at follow-up (%)' } ],
    rows: [
      {
        id: 'major',
        name: 'Major event: malignant ventricular arrhythmia or heart failure',
        women: { by70: '43–70%', seen: '23.8%' },
        men: { by70: '43–70%', seen: '23.8%' }
      },
      {
        id: 'mva',
        name: 'Malignant ventricular arrhythmia, including sudden death',
        women: { by70: 'Not established', seen: '17.4%' },
        men: { by70: 'Not established', seen: '17.4%' }
      },
      {
        id: 'hf',
        name: 'Heart failure event',
        women: { by70: 'Not established', seen: '14–23%‡' },
        men: { by70: 'Not established', seen: '14–23%‡' }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { by70: 'Not established', seen: '21.1%' },
        men: { by70: 'Not established', seen: '21.1%' }
      },
      {
        id: 'arvc',
        name: 'ARVC by 2010 Task Force criteria',
        women: { by70: 'Not established', seen: '9.4%' },
        men: { by70: 'Not established', seen: '9.4%' }
      },
      {
        id: 'risk-feature',
        name: 'Any cardiac risk feature',
        women: { by70: '84–100%', seen: '66.2%' },
        men: { by70: '84–100%', seen: '66.2%' }
      },
      {
        id: 'low-voltage',
        name: 'Low-voltage ECG',
        women: { by70: 'Not established', seen: '35.1%' },
        men: { by70: 'Not established', seen: '35.1%' }
      }
    ],
    note: '868 Dutch and Spanish carriers, 77% relatives, median follow-up 5.3 years. Risk by 70: range across two methods. All rows pool both sexes; men had more severe disease. ‡ Source inconsistent: the registry reports both 14% (122) and 23.4% (203), and neither reconciles with the 207 major events.'
  },
  riskDetails: {
    notes: [
      'The lower risk-by-70 figure counts from birth, the higher only follow-up time. Index patients had more events; carriers found on a screening panel may do better.',
      'All odds and hazard ratios compare carriers with and without a feature; none compares carriers with noncarriers.',
      'Risk features: low-voltage ECG, repolarization abnormality, more than 500 PVCs per 24 hours, LVEF below 45%, or fibrosis on MRI.'
    ],
    sections: [
      {
        title: 'Major event: malignant ventricular arrhythmia or heart failure',
        rows: [
          {
            label: 'Women',
            text: 'Registry: 200 index patients, 668 relatives, 55% women, median age 43 years, European ancestry. By age 70 years (sexes pooled): 43% (95% CI 37–48%) from birth, or 70% (95% CI 61–77%) over follow-up. Over median 5.3 years, 207 of 868 (23.8%; sexes pooled) had a major event, mean age 51 years (SD 15). Without an event at baseline (sexes pooled): about 24% (95% CI 18–29%) within 10 years, about 2.4% a year. Women had less severe disease than men; no sex-specific percentages. Malignant arrhythmias preceded heart failure events by about 10 years on average.'
          },
          {
            label: 'Men',
            text: 'Registry: 200 index patients, 668 relatives, 55% women, median age 43 years, European ancestry. By age 70 years (sexes pooled): 43% (95% CI 37–48%) from birth, or 70% (95% CI 61–77%) over follow-up. Over median 5.3 years, 207 of 868 (23.8%; sexes pooled) had a major event, mean age 51 years (SD 15). Without an event at baseline (sexes pooled): about 24% (95% CI 18–29%) within 10 years, about 2.4% a year. Men had more severe disease; no sex-specific percentages. Malignant arrhythmias preceded heart failure events by about 10 years on average.'
          }
        ],
        sources: [ 'plnPenetrance' ]
      },
      {
        title: 'Malignant ventricular arrhythmia, including sudden death',
        rows: [
          {
            label: 'Women',
            text: '151 of 868 (17.4%; sexes pooled): sudden cardiac death 2.6%, aborted sudden death 2.3%, sustained VT 6.8%, appropriate ICD therapy 5.6%. Without prior arrhythmia (679): 5-year risk 8.5% (95% CI 6–11%), about 2.0% a year. ESC 2023 (patients with DCM or NDLVC and a PLN variant): annual sudden death rate 3–5%. It does not describe a phenotype-negative carrier found by screening; registry carriers without prior arrhythmia had about 2% a year, and the rate is likely lower outside referral families.'
          },
          {
            label: 'Men',
            text: '151 of 868 (17.4%; sexes pooled): sudden cardiac death 2.6%, aborted sudden death 2.3%, sustained VT 6.8%, appropriate ICD therapy 5.6%. Without prior arrhythmia (679): 5-year risk 8.5% (95% CI 6–11%), about 2.0% a year. ESC 2023 (patients with DCM or NDLVC and a PLN variant): annual sudden death rate 3–5%. It does not describe a phenotype-negative carrier found by screening; registry carriers without prior arrhythmia had about 2% a year, and the rate is likely lower outside referral families.'
          },
          {
            label: 'Earliest ages',
            text: '295 carriers over median 42 months: 19% had a malignant arrhythmia, the youngest at 20 years. 26 relatives of index patients died suddenly at a mean age of 37.7 years.'
          },
          {
            label: 'Predictors among carriers',
            text: 'Multivariable OR: male sex 1.96 (95% CI 1.27–3.05); LVEF below 45% 6.55 (4.07–10.78); low-voltage ECG 2.75 (1.71–4.46); repolarization abnormality 2.10 (1.35–3.29); more than 500 PVCs per 24 hours 1.64 (1.05–2.57). Earlier cohort: LVEF below 45% HR 4.0 (95% CI 1.9–8.1); sustained or nonsustained VT 2.6 (1.5–4.5).'
          }
        ],
        sources: [ 'plnPenetrance', 'plnVerstraelen', 'plnEsc2023', 'plnVanRijsingen', 'plnVanDerZwaag' ]
      },
      {
        title: 'Heart failure event',
        rows: [
          {
            label: 'Women',
            text: '122 of 868 (14%; sexes pooled): hospitalized 13.7%, transplant or LVAD 6.1%, heart failure death 6.2%; the same registry also reports 203 (23.4%). Neither reconciles with the 207 major events: 151 malignant arrhythmia events plus heart failure events, less 94 with both, implies about 150 (17%). In an earlier cohort (van Rijsingen 2014), the youngest end-stage heart failure event was at 31 years. LVEF below 45%: multivariable OR 41 (95% CI 19.7–99).'
          },
          {
            label: 'Men',
            text: '122 of 868 (14%; sexes pooled): hospitalized 13.7%, transplant or LVAD 6.1%, heart failure death 6.2%; the same registry also reports 203 (23.4%). Neither reconciles with the 207 major events: 151 malignant arrhythmia events plus heart failure events, less 94 with both, implies about 150 (17%). In an earlier cohort (van Rijsingen 2014), the youngest end-stage heart failure event was at 31 years. LVEF below 45%: multivariable OR 41 (95% CI 19.7–99).'
          }
        ],
        sources: [ 'plnPenetrance', 'plnVanRijsingen' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: '21.1% at last follow-up (sexes pooled); 40% had left or right ventricular dysfunction, half biventricular. p.Arg14del in 15% of Dutch DCM index patients.'
          },
          {
            label: 'Men',
            text: '21.1% at last follow-up (sexes pooled); 40% had left or right ventricular dysfunction, half biventricular. p.Arg14del in 15% of Dutch DCM index patients.'
          }
        ],
        sources: [ 'plnPenetrance', 'plnVanDerZwaag' ]
      },
      {
        title: 'ARVC by 2010 Task Force criteria',
        rows: [
          {
            label: 'Women',
            text: '9.4% at last follow-up (sexes pooled). p.Arg14del in 12% of Dutch ARVC index patients.'
          },
          {
            label: 'Men',
            text: '9.4% at last follow-up (sexes pooled). p.Arg14del in 12% of Dutch ARVC index patients.'
          }
        ],
        sources: [ 'plnPenetrance', 'plnVanDerZwaag' ]
      },
      {
        title: 'Any cardiac risk feature',
        rows: [
          {
            label: 'Women',
            text: 'By age 70 years, 84% (95% CI 80–86%) from birth; by age 50 years, 97% (95% CI 94–100%) in one of the two methods. 66.2% at last follow-up (sexes pooled). Without one at baseline, 60% (95% CI 53–67%) within 10 years. Age, not sex, predicted it.'
          },
          {
            label: 'Men',
            text: 'By age 70 years, 84% (95% CI 80–86%) from birth; by age 50 years, 97% (95% CI 94–100%) in one of the two methods. 66.2% at last follow-up (sexes pooled). Without one at baseline, 60% (95% CI 53–67%) within 10 years. Age, not sex, predicted it.'
          }
        ],
        sources: [ 'plnPenetrance' ]
      },
      {
        title: 'Low-voltage ECG',
        rows: [
          {
            label: 'Women',
            text: '16.9% at first evaluation, 35.1% at last follow-up (sexes pooled); 46% in the founder study. ESC 2023: extremely low QRS amplitude suggests a PLN variant in DCM and NDLVC.'
          },
          {
            label: 'Men',
            text: '16.9% at first evaluation, 35.1% at last follow-up (sexes pooled); 46% in the founder study. ESC 2023: extremely low QRS amplitude suggests a PLN variant in DCM and NDLVC.'
          }
        ],
        sources: [ 'plnPenetrance', 'plnVanDerZwaag', 'plnEsc2023' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Order baseline and yearly cardiac tests here; refer ICD decisions to electrophysiology.',
      summary: 'The p.Arg14del calculator needs every baseline test.',
      steps: [
        {
          title: 'Confirm the exact variant',
          decision: 'Figures, calculator, and ESC risk table are specific to p.Arg14del.',
          actions: [
            [
              'p.Arg14del (c.40_42del; also written c.37_39AGA[1] or R14del)',
              'Use this plan. Dutch founder allele, about 575–825 years old, also in other European populations.',
              [ 'plnVanDerZwaag', 'plnWilde' ]
            ],
            [
              'Another PLN variant',
              'Ask the laboratory and clinical genetics which condition and evidence the classification rests on. Other arrhythmogenic PLN variants are rare and the calculator is not validated for them; heterozygous null p.Leu39Ter was linked to hypertrophy without reduced function, and ClinGen includes hypertrophic cardiomyopathy.',
              [ 'plnWilde', 'plnVerstraelen', 'plnNull', 'plnClinGen' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'Send the results with the referral.',
          actions: [
            [
              'At result',
              '12-lead ECG read for low QRS voltage and T-wave inversion (count inverted precordial and inferior leads), 24-hour Holter with PVC count, and echocardiogram with LVEF and right ventricular function.',
              [ 'plnVerstraelen', 'plnEsc2023' ]
            ],
            [
              'At baseline',
              'Cardiac MRI with late gadolinium enhancement (ESC 2023: consider in relatives with normal function who carry high-risk variants such as PLN). PLN fibrosis is typically subepicardial and ring-like in the left ventricle.',
              [ 'plnEsc2023' ]
            ]
          ]
        },
        {
          title: 'Repeat the evaluation yearly',
          decision: 'From adolescence into old age.',
          actions: [
            [
              'Every year',
              'ECG, 24-hour Holter, and echocardiogram, with a fresh 5-year arrhythmia risk estimate. Among carriers without a baseline event, first major events accrue at about 2.4% a year, and 60% (95% CI 53–67%) of those without a risk feature develop one within 10 years, with no plateau (Verstraelen 2025). ESC 2023: ambulatory ECG at least yearly once NDLVC is present; more often may be considered with PLN.',
              [ 'plnPenetrance', 'plnEsc2023' ]
            ],
            [
              'Guideline floor',
              'ESC 2023 general interval for cardiomyopathy variant carriers: every 1–3 years before age 60 years and every 3–5 years after, set for families with known disease.',
              [ 'plnEsc2023' ]
            ],
            [
              'New palpitations, presyncope, breathlessness, or abnormal test',
              'Bring the review forward and send the result to cardiology.',
              [ 'plnEsc2023' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise and medicines',
          decision: 'Unlike desmosomal ARVC, advise by phenotype.',
          actions: [
            [
              'Phenotype-negative carriers',
              'Mild to moderate exercise is reasonable; in 207 adult carriers, exercise history was not associated with ARVC, DCM, sustained arrhythmia, or heart failure. ESC 2023 supports moderate and high-intensity exercise for gene-positive, phenotype-negative DCM and NDLVC carriers (class IIa, level C) but says avoiding high-intensity exercise may be considered in ARVC families (class IIb, level C); discuss competitive sport with cardiology.',
              [ 'plnExercise', 'plnEsc2023' ]
            ],
            [
              'Once ARVC, DCM, or NDLVC is present',
              'ARVC: no moderate- or high-intensity exercise (class III, level B). DCM or NDLVC: no high-intensity exercise with symptoms, LVEF 40% or less, or exercise-induced arrhythmias (class III, level C). Regular low- to moderate-intensity exercise remains recommended (class I, level C).',
              [ 'plnEsc2023' ]
            ],
            [
              'Medicines',
              'No proven drug for the genotype alone; a candesartan trial is under way. Cardiology may consider first-line heart failure drugs once early DCM or NDLVC is present (ESC 2023 class IIb, level C).',
              [ 'plnEsc2023' ]
            ]
          ]
        },
        {
          title: 'Refer for the ICD decision',
          decision: 'Refer at result; electrophysiology decides with the patient.',
          actions: [
            [
              'Inherited cardiomyopathy or electrophysiology clinic',
              'Estimate 5-year malignant arrhythmia risk with the p.Arg14del calculator (plnriskcalculator.shinyapps.io/final_shiny): LVEF, 24-hour PVC count, leads with T-wave inversion, and low-voltage ECG. ESC 2023: such scores should guide primary-prevention ICD decisions; PLN is a high-risk genotype, with predictors the score, LVEF below 45%, LGE, and NSVT. Not developed for people under 16 years.',
              [ 'plnVerstraelen', 'plnEsc2023', 'plnActionability' ]
            ],
            [
              'Risk threshold',
              'Model authors: consider an ICD above 5% 5-year risk. ESC 2023 favors shared decision-making over a fixed threshold; ESC 2022 said the model needed validation first, and it is not externally validated.',
              [ 'plnVerstraelen', 'plnEsc2023', 'plnEsc2022' ]
            ],
            [
              'DCM or NDLVC with LVEF above 35%',
              'An ICD should be considered with a high-risk genotype and additional risk factors (class IIa, level C) and may be considered without them (class IIb, level C).',
              [ 'plnEsc2023' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Cardiac arrest or sustained VT',
              'Emergency care; an ICD is recommended after cardiac arrest or haemodynamically unstable ventricular arrhythmia (ESC 2023 class I).',
              [ 'plnEsc2023' ]
            ],
            [
              'Syncope, NSVT, or LVEF below 45%',
              'Prompt electrophysiology review; LVEF below 45% and VT are the strongest independent predictors. HRS 2019: in phospholamban cardiomyopathy with LVEF below 45% or NSVT, an ICD is reasonable (2a, B-NR); ESC 2022: ICD should be considered with LVEF below 50% and 2 or more risk factors, PLN being one (IIa C).',
              [ 'plnVanRijsingen', 'plnHrs', 'plnEsc2022' ]
            ],
            [
              'Heart failure symptoms, or LVEF 35% or less',
              'Refer to heart failure cardiology for guideline-directed therapy; consider an ICD with symptomatic heart failure and LVEF 35% or less after 3 months of treatment (class IIa, level A). 6.1% of registry carriers needed a transplant or LVAD.',
              [ 'plnEsc2023', 'plnPenetrance' ]
            ],
            [
              'Considering pregnancy',
              'Pre-pregnancy risk assessment with the modified WHO classification and inheritance counseling (ESC 2023, class I, level C), with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025) and for VT or LV dysfunction (ESC 2023). If taking heart failure drugs, with cardiology, stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring. Avoid gadolinium in pregnancy.',
              [ 'plnEsc2023', 'plnEscPregnancy2025', 'plnEscPregnancyReview' ]
            ],
            [
              'Clinical genetics',
              'Offer cascade testing with counseling to adult first-degree relatives (class I, level B) and children (class IIa, level B); each child has a 50% chance of inheriting it. Carriers start screening in adolescence; excess mortality begins at about age 25 years. A completely unaffected relative aged 70 years or older is unlikely to carry it.',
              [ 'plnEsc2023', 'plnVanRijsingen', 'plnPenetrance' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Order baseline and yearly cardiac tests here; refer ICD decisions to electrophysiology.',
      summary: 'The p.Arg14del calculator needs every baseline test.',
      steps: [
        {
          title: 'Confirm the exact variant',
          decision: 'Figures, calculator, and ESC risk table are specific to p.Arg14del.',
          actions: [
            [
              'p.Arg14del (c.40_42del; also written c.37_39AGA[1] or R14del)',
              'Use this plan. Dutch founder allele, about 575–825 years old, also in other European populations.',
              [ 'plnVanDerZwaag', 'plnWilde' ]
            ],
            [
              'Another PLN variant',
              'Ask the laboratory and clinical genetics which condition and evidence the classification rests on. Other arrhythmogenic PLN variants are rare and the calculator is not validated for them; heterozygous null p.Leu39Ter was linked to hypertrophy without reduced function, and ClinGen includes hypertrophic cardiomyopathy.',
              [ 'plnWilde', 'plnVerstraelen', 'plnNull', 'plnClinGen' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'Send the results with the referral.',
          actions: [
            [
              'At result',
              '12-lead ECG read for low QRS voltage and T-wave inversion (count inverted precordial and inferior leads), 24-hour Holter with PVC count, and echocardiogram with LVEF and right ventricular function.',
              [ 'plnVerstraelen', 'plnEsc2023' ]
            ],
            [
              'At baseline',
              'Cardiac MRI with late gadolinium enhancement (ESC 2023: consider in relatives with normal function who carry high-risk variants such as PLN). PLN fibrosis is typically subepicardial and ring-like in the left ventricle.',
              [ 'plnEsc2023' ]
            ]
          ]
        },
        {
          title: 'Repeat the evaluation yearly',
          decision: 'From adolescence into old age.',
          actions: [
            [
              'Every year',
              'ECG, 24-hour Holter, and echocardiogram, with a fresh 5-year arrhythmia risk estimate. Among carriers without a baseline event, first major events accrue at about 2.4% a year, and 60% (95% CI 53–67%) of those without a risk feature develop one within 10 years, with no plateau (Verstraelen 2025). ESC 2023: ambulatory ECG at least yearly once NDLVC is present; more often may be considered with PLN.',
              [ 'plnPenetrance', 'plnEsc2023' ]
            ],
            [
              'Guideline floor',
              'ESC 2023 general interval for cardiomyopathy variant carriers: every 1–3 years before age 60 years and every 3–5 years after, set for families with known disease.',
              [ 'plnEsc2023' ]
            ],
            [
              'New palpitations, presyncope, breathlessness, or abnormal test',
              'Bring the review forward and send the result to cardiology.',
              [ 'plnEsc2023' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise and medicines',
          decision: 'Unlike desmosomal ARVC, advise by phenotype.',
          actions: [
            [
              'Phenotype-negative carriers',
              'Mild to moderate exercise is reasonable; in 207 adult carriers, exercise history was not associated with ARVC, DCM, sustained arrhythmia, or heart failure. ESC 2023 supports moderate and high-intensity exercise for gene-positive, phenotype-negative DCM and NDLVC carriers (class IIa, level C) but says avoiding high-intensity exercise may be considered in ARVC families (class IIb, level C); discuss competitive sport with cardiology.',
              [ 'plnExercise', 'plnEsc2023' ]
            ],
            [
              'Once ARVC, DCM, or NDLVC is present',
              'ARVC: no moderate- or high-intensity exercise (class III, level B). DCM or NDLVC: no high-intensity exercise with symptoms, LVEF 40% or less, or exercise-induced arrhythmias (class III, level C). Regular low- to moderate-intensity exercise remains recommended (class I, level C).',
              [ 'plnEsc2023' ]
            ],
            [
              'Medicines',
              'No proven drug for the genotype alone; a candesartan trial is under way. Cardiology may consider first-line heart failure drugs once early DCM or NDLVC is present (ESC 2023 class IIb, level C).',
              [ 'plnEsc2023' ]
            ]
          ]
        },
        {
          title: 'Refer for the ICD decision',
          decision: 'Refer at result; electrophysiology decides with the patient.',
          actions: [
            [
              'Inherited cardiomyopathy or electrophysiology clinic',
              'Estimate 5-year malignant arrhythmia risk with the p.Arg14del calculator (plnriskcalculator.shinyapps.io/final_shiny): LVEF, 24-hour PVC count, leads with T-wave inversion, and low-voltage ECG. ESC 2023: such scores should guide primary-prevention ICD decisions; PLN is a high-risk genotype, with predictors the score, LVEF below 45%, LGE, and NSVT. Not developed for people under 16 years.',
              [ 'plnVerstraelen', 'plnEsc2023', 'plnActionability' ]
            ],
            [
              'Risk threshold',
              'Model authors: consider an ICD above 5% 5-year risk. ESC 2023 favors shared decision-making over a fixed threshold; ESC 2022 said the model needed validation first, and it is not externally validated.',
              [ 'plnVerstraelen', 'plnEsc2023', 'plnEsc2022' ]
            ],
            [
              'DCM or NDLVC with LVEF above 35%',
              'An ICD should be considered with a high-risk genotype and additional risk factors (class IIa, level C) and may be considered without them (class IIb, level C).',
              [ 'plnEsc2023' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Cardiac arrest or sustained VT',
              'Emergency care; an ICD is recommended after cardiac arrest or haemodynamically unstable ventricular arrhythmia (ESC 2023 class I).',
              [ 'plnEsc2023' ]
            ],
            [
              'Syncope, NSVT, or LVEF below 45%',
              'Prompt electrophysiology review; LVEF below 45% and VT are the strongest independent predictors. HRS 2019: in phospholamban cardiomyopathy with LVEF below 45% or NSVT, an ICD is reasonable (2a, B-NR); ESC 2022: ICD should be considered with LVEF below 50% and 2 or more risk factors, PLN being one (IIa C).',
              [ 'plnVanRijsingen', 'plnHrs', 'plnEsc2022' ]
            ],
            [
              'Heart failure symptoms, or LVEF 35% or less',
              'Refer to heart failure cardiology for guideline-directed therapy; consider an ICD with symptomatic heart failure and LVEF 35% or less after 3 months of treatment (class IIa, level A). 6.1% of registry carriers needed a transplant or LVAD.',
              [ 'plnEsc2023', 'plnPenetrance' ]
            ],
            [
              'Clinical genetics',
              'Offer cascade testing with counseling to adult first-degree relatives (class I, level B) and children (class IIa, level B); each child has a 50% chance of inheriting it. Carriers start screening in adolescence; excess mortality begins at about age 25 years. A completely unaffected relative aged 70 years or older is unlikely to carry it.',
              [ 'plnEsc2023', 'plnVanRijsingen', 'plnPenetrance' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'Under a cardiomyopathy, heart failure, or device clinic, align the yearly risk estimate and recall dates with that team.',
  details: [
    {
      title: 'Severity',
      text: '403 carriers: standardized mortality ratio 1.7 (95% CI 1.4–2.0), with excess deaths from age 25 years. Among DCM index patients, carriers had more appropriate ICD shocks (47% vs 10%) and transplants (18% vs 2%) than noncarriers. Disease ranges from none in old age to sudden death or heart failure in early adulthood.',
      sources: [ 'plnVanRijsingen', 'plnPenetrance', 'plnVanDerZwaag' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for intrinsic cardiomyopathy (lumped DCM and HCM, 2021), moderate for ARVC (2020). Adult actionability strong for dilated cardiomyopathy 1P (2025) and hypertrophic cardiomyopathy 18 (2026). Hypertrophic presentations are uncommon.',
      sources: [ 'plnClinGen', 'plnJames' ]
    },
    {
      title: 'Prevalence',
      text: 'PLN variants account for about 1% of arrhythmogenic cardiomyopathy and DCM (Wilde 2022); p.Arg14del alone was found in 12% of Dutch ARVC and 15% of Dutch DCM index patients (van der Zwaag 2012).',
      sources: [ 'plnWilde', 'plnVanDerZwaag' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Standard guideline-directed heart failure therapy. Beta-blockers once there is ventricular ectopy, NSVT, or VT in ARVC (ESC 2023).',
      sources: [ 'plnEsc2023' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the heterozygous guidance. Rare. In two families with null p.Leu39Ter, both homozygous individuals developed DCM and heart failure needing transplantation at ages 16 and 27 years; heterozygous relatives had hypertrophy without reduced function. No pathway is established and the calculator does not apply. Refer to a specialist cardiomyopathy and heart failure centre and offer testing along both parental lines.',
    sources: [ 'plnNull' ]
  },
  notes: [
    'Guideline content follows the 2023 ESC cardiomyopathy guideline and the 2022 ESC ventricular arrhythmia guideline, both read in full as publisher PDFs with class and level recorded. The 2019 HRS expert consensus on arrhythmogenic cardiomyopathy was read in its executive-summary repository copy for the phospholamban ICD recommendation (2a, B-NR). The 2025 ESC pregnancy guideline is cited from its full text for the Pregnancy Heart Team and the drugs contraindicated in pregnancy; an open-access commentary on it is cited for ivabradine. No GeneReviews chapter covers PLN.',
    'International guidance differs on the risk model: ESC 2023 says the p.Arg14del score should guide primary-prevention ICD decisions, while the 2022 ESC arrhythmia guideline said it needed validation first. Neither sets a single risk threshold. These positions are shown side by side.',
    'Risk figures come from Dutch-led referral registries in which index patients and their relatives were studied; they may overstate risk for a carrier found on a screening panel. Penetrance studies and the risk model were read in full; the earlier outcome and founder studies were read as abstracts. Figures are cumulative or observed proportions, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'plnEsc2023', 'plnEsc2022', 'plnPenetrance', 'plnVerstraelen' ],
  sources: {
    plnEsc2023: {
      title: '2023 ESC Guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Read in full (PDF). Table 21: PLN annual SCD rate 3–5%, predictors the PLN risk score, LVEF <45%, LGE, NSVT. Recommendation Tables 24 and 26 (genotype in SCD risk IIa; ICD with high-risk genotype and risk factors IIa C, without IIb C; LVEF ≤35% IIa A; secondary prevention I), 25 (yearly ambulatory ECG in NDLVC), 31 (exercise), 8 (cascade testing), 32 (pregnancy). Section 6.11 surveillance intervals; section 7.2.2 CMR in high-risk gene carriers; Table 7 extremely low QRS amplitude with PLN; section 6.10.2.1 heart failure drugs in early disease IIb C.'
    },
    plnEsc2022: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC 2022 · Ventricular arrhythmia guideline',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Read in full (PDF). Section 7.1.3.1: the p.Arg14del risk score needs validation before clinical use; ICD considered in DCM with LVEF <50% and 2 or more risk factors including a PLN variant (IIa C).'
    },
    plnVerstraelen: {
      title: 'Prediction of ventricular arrhythmia in phospholamban p.Arg14del mutation carriers: reaching the frontiers of individual risk prediction',
      label: 'Verstraelen et al. · Eur Heart J 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8325776/',
      type: 'Risk model development cohort',
      note: '679 carriers without prior malignant arrhythmia, 83% relatives: 10.6% events over median 4.3 years, 5-year risk 8.5%; predictors LVEF, log PVC count, leads with T-wave inversion, low-voltage ECG; C-statistic 0.83; authors suggest more than 5% 5-year risk as a minimum for ICD; not for under 16 years; no external validation. Calculator at plnriskcalculator.shinyapps.io/final_shiny.'
    },
    plnPenetrance: {
      title: 'Age-related penetrance of phospholamban p.Arg14del cardiomyopathy',
      label: 'Verstraelen et al. · Eur J Heart Fail 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12803612/',
      type: 'Multicentre registry',
      note: '868 carriers, median follow-up 5.3 years: major event 43–70% and risk feature 84–100% by age 70; outcomes at last follow-up; predictor odds ratios; authors advise lifelong at least yearly follow-up from adolescence. Heart failure count differs between text (203) and Table 3 (122); 151 arrhythmic plus heart failure events less 94 with both equals 207 major events only if heart failure events number about 150. Any risk factor 97% by age 50 years is from supplementary Figure S1B; the method is not named in the text.'
    },
    plnVanRijsingen: {
      title: 'Outcome in phospholamban R14del carriers: results of a large multicentre cohort study',
      label: 'van Rijsingen et al. · Circ Cardiovasc Genet 2014',
      url: 'https://pubmed.ncbi.nlm.nih.gov/24909667/',
      type: 'Multicentre cohort',
      note: 'Abstract read. Standardized mortality ratio 1.7 with excess from age 25; 19% malignant arrhythmia over 42 months, youngest 20 years; LVEF <45% (HR 4.0) and VT (HR 2.6) independent predictors; screening advised from adolescence.'
    },
    plnVanDerZwaag: {
      title: 'Phospholamban R14del mutation in patients diagnosed with dilated cardiomyopathy or arrhythmogenic right ventricular cardiomyopathy: evidence supporting the concept of arrhythmogenic cardiomyopathy',
      label: 'van der Zwaag et al. · Eur J Heart Fail 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3475434/',
      type: 'Index patient and family study',
      note: 'Abstract read. p.Arg14del in 12% of ARVC and 15% of DCM Dutch index patients; founder 575–825 years old; low-voltage ECG in 46%; more ICD shocks and transplants than noncarrier DCM; mean age at sudden death 37.7 years.'
    },
    plnExercise: {
      title: 'Exercise does not influence development of phenotype in PLN p.(Arg14del) cardiomyopathy',
      label: 'van Lint et al. · Neth Heart J 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10400740/',
      type: 'Retrospective cohort',
      note: 'Abstract read. 207 adult carriers: no association between exercise and ARVC, DCM, sustained arrhythmia, or heart failure; mild to moderate exercise appears safe in unaffected carriers.'
    },
    plnNull: {
      title: 'Human phospholamban null results in lethal dilated cardiomyopathy revealing a critical difference between mouse and human',
      label: 'Haghighi et al. · J Clin Invest 2003',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC153772/',
      type: 'Family report',
      note: 'Abstract read. p.Leu39Ter: two homozygotes needed transplantation at 16 and 27 years; heterozygotes had hypertrophy without reduced contractility.'
    },
    plnWilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'PLN definitive for arrhythmogenic cardiomyopathy and DCM; p.Arg14del about 1% of cases, 10–15% in the Netherlands; other pathogenic PLN variants rare; a PLN risk calculator exists.'
    },
    plnJames: {
      title: 'International evidence based reappraisal of genes associated with arrhythmogenic right ventricular cardiomyopathy using the Clinical Genome Resource framework',
      label: 'James et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205996/',
      type: 'ClinGen gene curation',
      note: 'PLN moderate evidence for ARVC (11 points), first associated through a segregating founder variant.'
    },
    plnClinGen: {
      title: 'PLN gene curation summary',
      label: 'ClinGen · PLN',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:9080',
      type: 'Curated gene resource',
      note: 'Definitive for intrinsic cardiomyopathy (autosomal dominant, February 2021); moderate for ARVC (December 2020); adult actionability strong for DCM 1P (August 2025) and HCM 18 (March 2026).'
    },
    plnHrs: {
      title: '2019 HRS expert consensus statement on evaluation, risk stratification, and management of arrhythmogenic cardiomyopathy',
      label: 'HRS 2019 · ACM consensus',
      url: 'https://doi.org/10.1016/j.hrthm.2019.05.007',
      type: 'Expert consensus statement',
      note: 'Executive summary read in a university repository copy (Towbin, McKenna et al.). ICD in ACM other than ARVC: in individuals with phospholamban cardiomyopathy and LVEF below 45% or NSVT, an ICD is reasonable (IIa, B-NR).'
    },
    plnEscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. Section 6.1.1: ACE inhibitors, ARBs, MRAs, sacubitril/valsartan, and SGLT2 inhibitors contraindicated in pregnancy and changed before pregnancy; beta-blockers continued with close monitoring of fetal growth. Section 5.2.9: atenolol not recommended. Ivabradine is not named in the text read; it is cited to the commentary.'
    },
    plnEscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: ACE inhibitors, ARBs, ARNIs, MRAs, ivabradine, and SGLT2 inhibitors not recommended in pregnancy because of fetal risk (III C). Cited for ivabradine, which the guideline text read does not name.'
    },
    plnActionability: {
      title: 'Dilated cardiomyopathy: adult actionability report AC138',
      label: 'ClinGen Actionability · DCM AC138',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC138',
      type: 'Curated actionability report',
      note: 'Read through the ClinGen actionability data service. Summarizes ESC 2023: annual SCD rate 3–5% for PLN; PLN a high-risk genetic background in which an ICD is considered at LVEF thresholds above 35%; gene-specific risk scores should guide ICD decisions where available.'
    }
  }
};
