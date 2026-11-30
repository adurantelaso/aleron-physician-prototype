// DSP record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
export default {
  symbol: 'DSP',
  meta: {
    full: 'Desmoplakin',
    sub: 'Arrhythmogenic cardiomyopathy',
    tags: 'ARVC ALVC left-dominant arrhythmogenic cardiomyopathy dilated cardiomyopathy NDLVC myocarditis Carvajal keratoderma woolly hair ventricular tachycardia sudden cardiac death desmosome heart'
  },
  genotype: 'Heterozygous',
  summary: 'DSP variants cause an arrhythmogenic cardiomyopathy that more often scars the left ventricle than the right and can flare with chest pain and troponin rise that mimic myocarditis. Arrhythmia and heart failure risk exceeds PKP2, women are not protected, and ARVC criteria miss many cases.',
  table: {
    caption: 'Arrhythmogenic cardiomyopathy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'clinic', label: 'Specialist-clinic carriers (%)' },
      { key: 'unsel', label: 'Unselected carriers (%)' },
      { key: 'odds', label: 'Odds ratio (OR)' }
    ],
    rows: [
      {
        id: 'any-cm',
        name: 'Any DSP cardiomyopathy (ARVC, dilated, or non-dilated LV)',
        women: { clinic: '67.5% at enrollment', unsel: '6.8%', odds: 'Not established' },
        men: { clinic: '67.5% at enrollment', unsel: '6.8%', odds: 'Not established' }
      },
      {
        id: 'definite-arvc',
        name: 'Definite ARVC (2010 Task Force Criteria)',
        women: { clinic: '36.8% at enrollment', unsel: 'Not established', odds: 'Not established' },
        men: { clinic: '36.8% at enrollment', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'sustained-va',
        name: 'Sustained ventricular arrhythmia or sudden cardiac death',
        women: { clinic: '17.4% over median 3.7 years', unsel: 'Not established', odds: 'Not established' },
        men: { clinic: '17.4% over median 3.7 years', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'injury',
        name: 'Myocarditis-like myocardial injury episode',
        women: {
          clinic: '8.8% at presentation or over median 3.7 years',
          unsel: '4.5% (2 of 44, coded myocarditis)',
          odds: 'Not established'
        },
        men: {
          clinic: '8.8% at presentation or over median 3.7 years',
          unsel: '4.5% (2 of 44, coded myocarditis)',
          odds: 'Not established'
        }
      },
      {
        id: 'hf',
        name: 'Heart failure hospitalization',
        women: { clinic: '9.0% over median 3.7 years', unsel: 'Not established', odds: 'Not established' },
        men: { clinic: '9.0% over median 3.7 years', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'va-pooled',
        name: 'Ventricular arrhythmia diagnosis, any ARVC gene (pooled)',
        women: {
          clinic: 'Not available',
          unsel: '1.7% (versus 0.3% in controls)',
          odds: '5.85, all ARVC genes, mostly PKP2 (PKP2 alone 11.90)'
        },
        men: {
          clinic: 'Not available',
          unsel: '1.7% (versus 0.3% in controls)',
          odds: '5.85, all ARVC genes, mostly PKP2 (PKP2 alone 11.90)'
        }
      }
    ],
    note: 'Specialist-clinic: 800 carriers, 48% probands, mean age 40 years, median follow-up 3.7 years; 12.5% had sustained arrhythmia before enrollment, and relatives alone fare better. Unselected: UK Biobank ClinVar pathogenic carriers aged 40 years and older. All rows pool both sexes. Evidence gives sustained ventricular arrhythmia or sudden cardiac death risk by sex.'
  },
  riskDetails: {
    notes: [
      'Specialist-clinic figures mix probands and relatives and overstate risk for a carrier found by screening. Unselected figures rest on 44 carriers and diagnosis codes.'
    ],
    sections: [
      {
        title: 'Any DSP cardiomyopathy (ARVC, dilated, or non-dilated LV)',
        rows: [
          {
            label: 'Specialist-clinic carriers',
            text: 'At enrollment, 540 of 800 (67.5%): definite ARVC 294 (36.8%), dilated cardiomyopathy 59 (7.4%), non-dilated LV cardiomyopathy 187 (23.4%), including 100 (12.5%) with normal systolic function but LV enhancement. The 32.5% meeting none: sustained arrhythmia 0.5% per year. Earlier series of 107 carriers: LV-predominant disease in 55% against 0% of 81 PKP2 carriers; LV enhancement in 23 of 57 imaged (40%), 35% of them with normal LV function. HRS: arrhythmic phenotype with LV dysfunction in more than 50% of index patients and 17% of family members.'
          },
          {
            label: 'Unselected carriers',
            text: 'UK Biobank: 3 of 44 ClinVar pathogenic or likely pathogenic carriers (6.8%) against 0.6% of non-carriers (P=0.002); reported as 10-fold risk (95% CI 3.5–33.7), ratio type not stated. Predicted loss-of-function carriers: 5.4% of 168. Geisinger: 5 of 35 DSP carriers met criteria for left-dominant ACM; 2 received primary-prevention ICDs.'
          }
        ],
        sources: [ 'dspGasperetti', 'dspSmith', 'dspHrs', 'dspGurumoorthi', 'dspCarruth' ]
      },
      {
        title: 'Definite ARVC (2010 Task Force Criteria)',
        rows: [
          {
            label: 'Specialist-clinic carriers',
            text: '36.8% of 800; sustained arrhythmia 6.5% per year (95% CI 5.4–7.9%) in those with definite ARVC.'
          },
          {
            label: 'Unselected carriers',
            text: 'Not established. Geisinger: 11 of 21 carriers with at least one ARVC criterion had DSP variants; few met multiple criteria.'
          }
        ],
        sources: [ 'dspGasperetti', 'dspSmith', 'dspCarruth' ]
      },
      {
        title: 'Sustained ventricular arrhythmia or sudden cardiac death',
        rows: [
          {
            label: 'Specialist-clinic carriers',
            text: '139 of 800 (17.4%) over median 3.7 years (3.9% per year): sustained VT, VF, appropriate ICD therapy, or sudden cardiac arrest or death. Adjusted HRs: prior NSVT 1.721, prior sustained arrhythmia 1.923, LVEF 50% or lower 1.645. Risk-score cohort of 471 carriers without prior sustained arrhythmia (median 4.0 years): first events 2.6% per year (95% CI 2.0–3.5%). ESC 2023: high-risk genotype in dilated or non-dilated LV cardiomyopathy, estimated sudden death 3–5% per year.'
          },
          {
            label: 'Women',
            text: 'Women carry more risk, unlike PKP2. Female sex: aHR 1.55 (95% CI 1.06–2.27) for any sustained arrhythmia in the registry (709 with baseline ECG and echocardiography); HR 1.9 (95% CI 1.1–3.4) for a first event in 471 carriers without prior arrhythmia (risk-score cohort).'
          },
          {
            label: 'Men',
            text: 'Lower risk than women, unlike PKP2. Men were the reference group: female sex carried aHR 1.55 (95% CI 1.06–2.27) for any sustained arrhythmia in the registry (709 with baseline ECG and echocardiography) and HR 1.9 (95% CI 1.1–3.4) for a first event in 471 carriers without prior arrhythmia (risk-score cohort).'
          },
          { label: 'Unselected carriers', text: 'Not established for DSP alone.' }
        ],
        sources: [ 'dspGasperetti', 'dspCarrick', 'dspGuidelineReview' ]
      },
      {
        title: 'Myocarditis-like myocardial injury episode',
        rows: [
          {
            label: 'Specialist-clinic carriers',
            text: '70 of 800 (8.8%; 20 at presentation, 50 during follow-up): cardiac chest pain with troponin rise and nonobstructive coronaries; afterward, sustained arrhythmia HR 2.394, heart failure HR 5.064. 107-patient series: 15%, 90% with LV enhancement, some first diagnosed as myocarditis or cardiac sarcoidosis.'
          },
          {
            label: 'Unselected carriers',
            text: '2 of 44 (4.5%) with a coded myocarditis diagnosis against 0.07% of non-carriers (HR 63.6, 95% CI 15.7–257); 1.8% of 168 predicted loss-of-function carriers.'
          },
          {
            label: 'Exercise',
            text: '100 adult carriers: endurance athletes (more than 24 MET-hours per week) had more episodes (HR 2.37, 95% CI 1.11–5.05) but no more sustained arrhythmia (HR 1.00, 95% CI 0.5–1.98).'
          }
        ],
        sources: [ 'dspGasperetti', 'dspSmith', 'dspGurumoorthi', 'dspJacobsen' ]
      },
      {
        title: 'Heart failure hospitalization',
        rows: [
          {
            label: 'Specialist-clinic carriers',
            text: '72 of 800 (9.0%) over median 3.7 years (1.8% per year); transplantation 38 (4.8%), death 30 (3.8%). Adjusted HRs: T-wave inversion in 3 or more leads 2.036, LVEF 50% or lower 3.879. US and Dutch cohort: LV dysfunction 40% and heart failure 13%, more than 4 times PKP2.'
          },
          { label: 'Unselected carriers', text: 'Not established.' }
        ],
        sources: [ 'dspGasperetti', 'dspBhonsale' ]
      },
      {
        title: 'Ventricular arrhythmia diagnosis, any ARVC gene (pooled)',
        rows: [
          {
            label: 'Women',
            text: 'Recorded ventricular arrhythmia in 1.7% versus 0.3%: OR 5.85 (95% CI 1.98–14.40); UK Biobank carriers of any ARVC-gene variant without cardiomyopathy or heart failure, against genotype-negative controls (sexes pooled). All ARVC genes, mostly PKP2 (53%); PKP2 alone OR 11.90 (95% CI 4.38–27.86). DSP: 49 of 347 carriers (14%); no DSP-specific estimate in the main report.'
          },
          {
            label: 'Men',
            text: 'Recorded ventricular arrhythmia in 1.7% versus 0.3%: OR 5.85 (95% CI 1.98–14.40); UK Biobank carriers of any ARVC-gene variant without cardiomyopathy or heart failure, against genotype-negative controls (sexes pooled). All ARVC genes, mostly PKP2 (53%); PKP2 alone OR 11.90 (95% CI 4.38–27.86). DSP: 49 of 347 carriers (14%); no DSP-specific estimate in the main report.'
          }
        ],
        sources: [ 'dspBourfiss' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate MRI surveillance and exercise advice here; refer diagnosis, arrhythmic risk, and ICDs.',
      summary: 'Send chest pain with troponin rise and any LV finding to specialists.',
      steps: [
        {
          title: 'Set the baseline evaluation',
          decision: 'Include contrast cardiac MRI: LV scar can appear while ejection fraction is normal.',
          actions: [
            [
              'At result',
              '3-generation family history (HRS class 1): sudden death, cardiomyopathy, heart failure, ICDs, and episodes labeled myocarditis. Ask about palpitations, presyncope, syncope, and chest pain.',
              [ 'dspHrs', 'dspSmith' ]
            ],
            [
              'At result',
              '12-lead ECG, 24-hour Holter with PVC count, and contrast cardiac MRI (HRS class 1; ESC 2023 class 2a for CMR in phenotype-negative relatives). Echocardiography misses enhancement with normal LV function.',
              [ 'dspHrs', 'dspGuidelineReview', 'dspSmith' ]
            ],
            [
              'On examination',
              'Look for striate palmoplantar keratoderma and woolly hair, sometimes subtle; they support the diagnosis.',
              [ 'dspClinGenCuration', 'dspJames2021' ]
            ],
            [
              'Found by panel screening, no family history',
              'Do not count the variant as a major criterion. Judge disease by ARVC criteria and by LV criteria for dilated or non-dilated LV cardiomyopathy.',
              [ 'dspCarruth', 'dspGasperetti' ]
            ]
          ]
        },
        {
          title: 'Give exercise advice at first visit',
          decision: 'Exercise dose is the one modifiable factor with consistent evidence; record the advice.',
          actions: [
            [
              'Genotype-positive, phenotype-negative',
              'Competitive or frequent high-intensity endurance exercise raises the chance of ARVC and ventricular arrhythmia (HRS class 1). ESC 2023: avoiding high-intensity and competitive sport may be considered (class 2b); 2015 task force: restrict competitive sport (class 2a).',
              [ 'dspHrs', 'dspGuidelineReview', 'dspItf2015' ]
            ],
            [
              'How much is reasonable',
              'Encourage regular low-to-moderate activity. In 101 desmosomal relatives (81% PKP2), only 1 below 650 MET-hours per year (the AHA minimum) met criteria or had sustained arrhythmia, against 50% above it (adjusted OR 0.03, 95% CI 0.003–0.26). Among 87 carriers, 82% of endurance athletes met criteria versus 35%.',
              [ 'dspWang2020', 'dspJames2013', 'dspGuidelineReview' ]
            ],
            [
              'DSP-specific evidence',
              'Weaker than for PKP2: endurance exercise raised injury episodes but not arrhythmia; in 85 others, prior intense exercise was not linked to an LV phenotype. Apply the same limits.',
              [ 'dspJacobsen', 'dspJean' ]
            ],
            [
              'Carrier found by screening',
              'Penetrance is lower and restriction is unstudied; decide together rather than prohibit.',
              [ 'dspHrs' ]
            ],
            [
              'Definite ARVC',
              'No competitive or frequent high-intensity endurance exercise (HRS class 3: harm). ESC 2023 advises against moderate- and high-intensity exercise, including competitive sport (class 3).',
              [ 'dspHrs', 'dspGuidelineReview' ]
            ]
          ]
        },
        {
          title: 'Keep surveillance on schedule',
          decision: 'Electrical changes usually appear before structural ones.',
          actions: [
            [
              'Phenotype-negative carriers',
              'ECG, ambulatory ECG, and imaging every 1–3 years (HRS class 1), from age 10–12 years in relatives. 2015 task force: every 2–3 years, mostly in adolescence and young adulthood. ESC 2023: long-term follow-up of carriers (class 1).',
              [ 'dspHrs', 'dspItf2015', 'dspGuidelineReview' ]
            ],
            [
              'Setting the interval',
              'Shorter end of 1–3 years; female sex, NSVT, PVC burden, and LV dysfunction predict events.',
              [ 'dspHrs', 'dspGasperetti', 'dspCarrick' ]
            ],
            [
              'Imaging',
              'Contrast MRI within the schedule, echocardiography between. Early findings: LV enhancement, lateral T-wave inversion, abnormal LV strain.',
              [ 'dspGuidelineReview', 'dspEscCommentary', 'dspHrs', 'dspSmith', 'dspGurumoorthi' ]
            ],
            [
              'Each visit',
              'Compare with prior tracings; ask about palpitations, presyncope, and syncope. Refer early for new T-wave inversion, more than 500 PVCs per 24 hours, or nonsustained VT.',
              [ 'dspGuidelineReview', 'dspTeRiele', 'dspHrs' ]
            ]
          ]
        },
        {
          title: 'Refer diagnosis, risk, and ICD decisions',
          decision: 'Specialists decide drugs, ablation, and defibrillators; carry their plan forward here.',
          actions: [
            [
              'Inherited cardiac disease clinic, at baseline',
              'Refer for counseling, variant classification, and review of baseline studies; recheck the classification if reissued.',
              [ 'dspHrs' ]
            ],
            [
              'Any DSP phenotype',
              'Electrophysiology estimates 5-year sustained arrhythmia risk with the DSP risk score (dsp-risk.com: female sex, NSVT, PVC burden, LVEF below 50%, moderate to severe RV dysfunction; external c-statistic 0.79), not yet in a guideline. Also record the ESC 2023 DSP risk factors, LVEF below 45% and LV late gadolinium enhancement, which set the ICD threshold below. The ARVC risk calculator (ESC 2023 class 2a for ARVC) omits LV measures and is less reliable in DSP.',
              [ 'dspCarrick', 'dspRiskGenotype', 'dspGuidelineReview' ]
            ],
            [
              'ICD decision',
              'Recommended after cardiac arrest or poorly tolerated sustained VT (class 1); reasonable after arrhythmic syncope or tolerated sustained VT (class 2a). Primary prevention, HRS counts major factors (NSVT, inducible VT, LVEF 49% or lower) and minor factors (more than 1,000 PVCs per 24 hours, RV dysfunction, proband status, 2 or more desmosomal variants; male sex, the fifth, does not apply): ICD reasonable with 3 major, 2 major plus 2 minor, or 1 major plus 4 minor (class 2a); may be reasonable with 2 major, 1 major plus 2 minor, or 4 minor (class 2b). ESC 2023: arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, inducible sustained VT (class 2a). Shared decision.',
              [ 'dspHrs', 'dspGuidelineReview' ]
            ],
            [
              'Dilated or non-dilated LV cardiomyopathy',
              'ESC 2023: ICD at LVEF 35% or lower despite 3 months of optimized therapy (class 2a). Above 35%, DSP counts as a high-risk genotype: with a DSP risk factor (LVEF below 45% or LV late gadolinium enhancement), an ICD should be considered (class 2a; level C or B depending on the summary); without one, it may be considered (class 2b). HRS: ICD at LVEF 35% or lower with NYHA class II–III symptoms (class 1).',
              [ 'dspGuidelineReview', 'dspEscCommentary', 'dspHrs' ]
            ],
            [
              'Healthy carrier, no phenotype',
              'No prophylactic ICD, beta-blocker, or antiarrhythmic on genotype alone (2015 task force class 3; HRS finds no support for long-term beta-blockers).',
              [ 'dspItf2015', 'dspHrs' ]
            ]
          ]
        },
        {
          title: 'Act on findings and test relatives',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Syncope, presyncope, or sustained palpitations, especially with exertion',
              'Urgent cardiology or electrophysiology review with ECG and ambulatory monitoring.',
              [ 'dspHrs' ]
            ],
            [
              'New criterion on ECG, Holter, or imaging',
              'Refer to the inherited cardiac disease clinic to reassess diagnosis and arrhythmic risk.',
              [ 'dspHrs', 'dspTeRiele' ]
            ],
            [
              'Chest pain with troponin rise',
              'Emergency care, then cardiology. After excluding coronary disease, treat as a DSP injury episode: cardiac MRI, and share the result so it is not filed as viral myocarditis.',
              [ 'dspGasperetti', 'dspSmith' ]
            ],
            [
              'Falling LVEF or heart failure symptoms',
              'Cardiology starts standard heart failure therapy. For symptomatic RV dysfunction, ACE inhibitors or ARBs, beta-blockers, aldosterone antagonists, and diuretics are reasonable (HRS class 2a).',
              [ 'dspHrs' ]
            ],
            [
              'Planning pregnancy with a DSP phenotype',
              'Cardiology pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (modified WHO 2.0 class II–III and above). LVEF 30–45% is class III; LVEF below 30% or NYHA class III–IV is class IV, very high risk, decided with the Pregnancy Heart Team (ESC 2025).',
              [ 'dspEscPregnancy' ]
            ],
            [
              'Planning pregnancy on heart failure drugs',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'dspEscPregnancy', 'dspEscPregnancyReview' ]
            ],
            [
              'Clinical genetics',
              'Offer cascade testing to first-degree relatives with pretest counseling; each child has a 50% chance of inheriting it. Carriers start evaluation at age 10–12 years. Relatives who test negative with a normal evaluation can be released from screening (HRS class 2b; ESC 2023 class 1).',
              [ 'dspHrs', 'dspEsc2023', 'dspGuidelineReview' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate MRI surveillance and exercise advice here; refer diagnosis, arrhythmic risk, and ICDs.',
      summary: 'Send chest pain with troponin rise and any LV finding to specialists.',
      steps: [
        {
          title: 'Set the baseline evaluation',
          decision: 'Include contrast cardiac MRI: LV scar can appear while ejection fraction is normal.',
          actions: [
            [
              'At result',
              '3-generation family history (HRS class 1): sudden death, cardiomyopathy, heart failure, ICDs, and episodes labeled myocarditis. Ask about palpitations, presyncope, syncope, and chest pain.',
              [ 'dspHrs', 'dspSmith' ]
            ],
            [
              'At result',
              '12-lead ECG, 24-hour Holter with PVC count, and contrast cardiac MRI (HRS class 1; ESC 2023 class 2a for CMR in phenotype-negative relatives). Echocardiography misses enhancement with normal LV function.',
              [ 'dspHrs', 'dspGuidelineReview', 'dspSmith' ]
            ],
            [
              'On examination',
              'Look for striate palmoplantar keratoderma and woolly hair, sometimes subtle; they support the diagnosis.',
              [ 'dspClinGenCuration', 'dspJames2021' ]
            ],
            [
              'Found by panel screening, no family history',
              'Do not count the variant as a major criterion. Judge disease by ARVC criteria and by LV criteria for dilated or non-dilated LV cardiomyopathy.',
              [ 'dspCarruth', 'dspGasperetti' ]
            ]
          ]
        },
        {
          title: 'Give exercise advice at first visit',
          decision: 'Exercise dose is the one modifiable factor with consistent evidence; record the advice.',
          actions: [
            [
              'Genotype-positive, phenotype-negative',
              'Competitive or frequent high-intensity endurance exercise raises the chance of ARVC and ventricular arrhythmia (HRS class 1). ESC 2023: avoiding high-intensity and competitive sport may be considered (class 2b); 2015 task force: restrict competitive sport (class 2a).',
              [ 'dspHrs', 'dspGuidelineReview', 'dspItf2015' ]
            ],
            [
              'How much is reasonable',
              'Encourage regular low-to-moderate activity. In 101 desmosomal relatives (81% PKP2), only 1 below 650 MET-hours per year (the AHA minimum) met criteria or had sustained arrhythmia, against 50% above it (adjusted OR 0.03, 95% CI 0.003–0.26). Among 87 carriers, 82% of endurance athletes met criteria versus 35%.',
              [ 'dspWang2020', 'dspJames2013', 'dspGuidelineReview' ]
            ],
            [
              'DSP-specific evidence',
              'Weaker than for PKP2: endurance exercise raised injury episodes but not arrhythmia; in 85 others, prior intense exercise was not linked to an LV phenotype. Apply the same limits.',
              [ 'dspJacobsen', 'dspJean' ]
            ],
            [
              'Carrier found by screening',
              'Penetrance is lower and restriction is unstudied; decide together rather than prohibit.',
              [ 'dspHrs' ]
            ],
            [
              'Definite ARVC',
              'No competitive or frequent high-intensity endurance exercise (HRS class 3: harm). ESC 2023 advises against moderate- and high-intensity exercise, including competitive sport (class 3).',
              [ 'dspHrs', 'dspGuidelineReview' ]
            ]
          ]
        },
        {
          title: 'Keep surveillance on schedule',
          decision: 'Electrical changes usually appear before structural ones.',
          actions: [
            [
              'Phenotype-negative carriers',
              'ECG, ambulatory ECG, and imaging every 1–3 years (HRS class 1), from age 10–12 years in relatives. 2015 task force: every 2–3 years, mostly in adolescence and young adulthood. ESC 2023: long-term follow-up of carriers (class 1).',
              [ 'dspHrs', 'dspItf2015', 'dspGuidelineReview' ]
            ],
            [
              'Any ECG, Holter, or MRI finding',
              'Shorter end of 1–3 years; NSVT, PVC burden, and LV dysfunction predict events.',
              [ 'dspHrs', 'dspGasperetti', 'dspCarrick' ]
            ],
            [
              'Imaging',
              'Contrast MRI within the schedule, echocardiography between. Early findings: LV enhancement, lateral T-wave inversion, abnormal LV strain.',
              [ 'dspGuidelineReview', 'dspEscCommentary', 'dspHrs', 'dspSmith', 'dspGurumoorthi' ]
            ],
            [
              'Each visit',
              'Compare with prior tracings; ask about palpitations, presyncope, and syncope. Refer early for new T-wave inversion, more than 500 PVCs per 24 hours, or nonsustained VT.',
              [ 'dspGuidelineReview', 'dspTeRiele', 'dspHrs' ]
            ]
          ]
        },
        {
          title: 'Refer diagnosis, risk, and ICD decisions',
          decision: 'Specialists decide drugs, ablation, and defibrillators; carry their plan forward here.',
          actions: [
            [
              'Inherited cardiac disease clinic, at baseline',
              'Refer for counseling, variant classification, and review of baseline studies; recheck the classification if reissued.',
              [ 'dspHrs' ]
            ],
            [
              'Any DSP phenotype',
              'Electrophysiology estimates 5-year sustained arrhythmia risk with the DSP risk score (dsp-risk.com: NSVT, PVC burden, LVEF below 50%, and moderate to severe RV dysfunction, plus female sex, which does not apply; external c-statistic 0.79), not yet in a guideline. Also record the ESC 2023 DSP risk factors, LVEF below 45% and LV late gadolinium enhancement, which set the ICD threshold below. The ARVC risk calculator (ESC 2023 class 2a for ARVC) omits LV measures and is less reliable in DSP.',
              [ 'dspCarrick', 'dspRiskGenotype', 'dspGuidelineReview' ]
            ],
            [
              'ICD decision',
              'Recommended after cardiac arrest or poorly tolerated sustained VT (class 1); reasonable after arrhythmic syncope or tolerated sustained VT (class 2a). Primary prevention, HRS counts major factors (NSVT, inducible VT, LVEF 49% or lower) and minor factors (male sex, which counts for every man, more than 1,000 PVCs per 24 hours, RV dysfunction, proband status, 2 or more desmosomal variants): ICD reasonable with 3 major, 2 major plus 2 minor, or 1 major plus 4 minor (class 2a); may be reasonable with 2 major, 1 major plus 2 minor, or 4 minor (class 2b). ESC 2023: arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, inducible sustained VT (class 2a). Shared decision.',
              [ 'dspHrs', 'dspGuidelineReview' ]
            ],
            [
              'Dilated or non-dilated LV cardiomyopathy',
              'ESC 2023: ICD at LVEF 35% or lower despite 3 months of optimized therapy (class 2a). Above 35%, DSP counts as a high-risk genotype: with a DSP risk factor (LVEF below 45% or LV late gadolinium enhancement), an ICD should be considered (class 2a; level C or B depending on the summary); without one, it may be considered (class 2b). HRS: ICD at LVEF 35% or lower with NYHA class II–III symptoms (class 1).',
              [ 'dspGuidelineReview', 'dspEscCommentary', 'dspHrs' ]
            ],
            [
              'Healthy carrier, no phenotype',
              'No prophylactic ICD, beta-blocker, or antiarrhythmic on genotype alone (2015 task force class 3; HRS finds no support for long-term beta-blockers).',
              [ 'dspItf2015', 'dspHrs' ]
            ]
          ]
        },
        {
          title: 'Act on findings and test relatives',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Syncope, presyncope, or sustained palpitations, especially with exertion',
              'Urgent cardiology or electrophysiology review with ECG and ambulatory monitoring.',
              [ 'dspHrs' ]
            ],
            [
              'New criterion on ECG, Holter, or imaging',
              'Refer to the inherited cardiac disease clinic to reassess diagnosis and arrhythmic risk.',
              [ 'dspHrs', 'dspTeRiele' ]
            ],
            [
              'Chest pain with troponin rise',
              'Emergency care, then cardiology. After excluding coronary disease, treat as a DSP injury episode: cardiac MRI, and share the result so it is not filed as viral myocarditis.',
              [ 'dspGasperetti', 'dspSmith' ]
            ],
            [
              'Falling LVEF or heart failure symptoms',
              'Cardiology starts standard heart failure therapy. For symptomatic RV dysfunction, ACE inhibitors or ARBs, beta-blockers, aldosterone antagonists, and diuretics are reasonable (HRS class 2a).',
              [ 'dspHrs' ]
            ],
            [
              'Clinical genetics',
              'Offer cascade testing to first-degree relatives with pretest counseling; each child has a 50% chance of inheriting it. Carriers start evaluation at age 10–12 years. Relatives who test negative with a normal evaluation can be released from screening (HRS class 2b; ESC 2023 class 1).',
              [ 'dspHrs', 'dspEsc2023', 'dspGuidelineReview' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Keratoderma and woolly hair need no screening beyond noting them at examination.',
    sources: [ 'dspClinGenCuration' ]
  },
  otherGuidance: {
    title: 'Other care',
    items: [
      {
        name: 'Pregnancy',
        text: 'In 120 women with ARVC (224 pregnancies; DSP LV disease not studied separately), cardiac events were uncommon and predicted by lower LVEF. Plan pregnancy with cardiology when any DSP phenotype is present (ESC 2025 pregnancy guideline).',
        sources: [ 'dspPregnancy', 'dspEscPregnancy' ],
        populations: [ 'women' ]
      },
      {
        name: 'Hypertrophic cardiomyopathy',
        text: 'DSP is disputed for hypertrophic cardiomyopathy; do not attribute LV hypertrophy to this result.',
        sources: [ 'dspClinGen' ]
      }
    ]
  },
  closingNote: 'After diagnosis or an ICD, follow the specialist schedule; ESC 2023 suggests ECG and echocardiography every 1–2 years, yearly ambulatory monitoring, and CMR every 2–5 years.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for autosomal dominant arrhythmogenic cardiomyopathy with woolly hair and keratoderma (2025), lumping ARVD8, Carvajal-type dilated cardiomyopathy, and striate palmoplantar keratoderma; the cardiac disease lies between dilated cardiomyopathy and ARVC. Adult actionability for ARVC is moderate.',
      sources: [ 'dspClinGen', 'dspClinGenCuration', 'dspClinGenAction' ]
    },
    {
      title: 'Variant type',
      text: 'Most pathogenic variants are truncating (82.4%; 8.1% splice, 9.5% missense). Among loss-of-function variants, predicted nonsense-mediated decay independently marked arrhythmic risk. Population cardiomyopathy rises with stricter classification: 1.4% predicted-deleterious, 5.4% predicted loss-of-function, 6.8% ClinVar pathogenic.',
      sources: [ 'dspGasperetti', 'dspGurumoorthi' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Standard heart failure therapy for LV dysfunction. HRS finds beta-blockers reasonable in ACM without an ICD (class 2a).',
      sources: [ 'dspHrs' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. Biallelic DSP causes Carvajal syndrome: striate keratoderma, woolly hair, and dilated LV cardiomyopathy with heart failure in the teenage years, first described in 3 Ecuadorian families homozygous for one truncating variant. A 2026 family with a homozygous nonsense variant had biventricular disease and two childhood sudden deaths; the parents were heterozygous. Skin fragility–woolly hair syndrome and lethal acantholytic epidermolysis bullosa are other recessive DSP disorders, outside the ClinGen cardiomyopathy curation. For a heterozygous carrier the point is reproductive: if a partner also carries a DSP variant, refer to clinical genetics before conception.',
    sources: [ 'dspNorgett', 'dspAlMutairi', 'dspClinGenCuration' ]
  },
  notes: [
    'Surveillance, exercise, and ICD guidance follow the 2019 HRS expert consensus on arrhythmogenic cardiomyopathy, read in its accepted-manuscript copy with class and level recorded. The 2023 ESC cardiomyopathy guideline was opened, but its recommendation tables did not render as text; classes attributed to it come from a 2025 systematic review of ACM guidelines and a Spanish Society of Cardiology commentary, which differ on the level of evidence for the high-risk genotype ICD recommendation and for CMR in phenotype-negative relatives.',
    'The 2022 ESC ventricular arrhythmia guideline could not be read past its device-therapy chapter, and GeneReviews (Arrhythmogenic Right Ventricular Cardiomyopathy Overview, revised May 11, 2023) sat behind a bot check that was not bypassed; neither is cited for any point. Guideline exercise advice was written mainly from PKP2 data; DSP-specific exercise studies are small and disagree.',
    'DSP-ERADOS percentages are diagnoses at enrollment or events over a median 3.7 years of follow-up in a mixed proband and relative cohort, not lifetime or remaining risk, and the DSP risk score has not yet entered a guideline. Carriers found by population sequencing show much less disease.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'dspHrs', 'dspEsc2023', 'dspGuidelineReview', 'dspEscCommentary', 'dspGasperetti', 'dspJacobsen' ],
  sources: {
    dspHrs: {
      title: '2019 HRS expert consensus statement on evaluation, risk stratification, and management of arrhythmogenic cardiomyopathy',
      label: 'HRS 2019 · ACM consensus',
      url: 'https://doi.org/10.1016/j.hrthm.2019.05.007',
      type: 'Expert consensus statement',
      note: 'Accepted-manuscript copy read with class and level recorded. Relatives evaluated every 1–3 years from age 10–12 years (1, B-NR) with ECG, ambulatory ECG, and imaging (1, B-NR); exercise testing as an adjunct (2b, C-LD); variant-negative relatives released (2b, C-EO); counsel genotype-positive, phenotype-negative carriers on endurance exercise (1, B-NR); no competitive or frequent high-intensity endurance exercise in ARVC (3: Harm, B-NR); ICD indications and major and minor risk factors; beta-blockers reasonable in ACM without an ICD (2a, C-EO) but not supported in carriers; heart failure therapy; 3-generation family history (1, C-EO).'
    },
    dspEsc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Opened at the publisher; the recommendation tables did not render as text, so classes come from the two secondary sources below. The narrative supports cascade testing at any age, discharge of variant-negative relatives, and long-term surveillance of carriers.'
    },
    dspGuidelineReview: {
      title: 'Arrhythmogenic cardiomyopathy diagnosis and management: a systematic review of clinical practice guidelines and recommendations with insights for future research',
      label: 'Systematic guideline review · Eur Heart J QCCO 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12587283/',
      type: 'Systematic review of guidelines',
      note: 'Full text read. Tabulates ESC 2023 with class and level: avoid high-intensity exercise in genotype-positive, phenotype-negative ARVC family members (2b, C); no moderate- or high-intensity exercise in ARVC (3, B); low-to-moderate exercise for all able individuals (1, C); CMR in genotype-positive, phenotype-negative relatives (2a, C); ARVC risk calculator (2a, B); ICD high-risk features (2a, C); ICD at LVEF above 35% with a high-risk genotype (2a, C with added risk factors; 2b, C without), DSP 3–5% annual sudden death rate; ECG and echocardiography every 1–2 years, yearly ambulatory ECG, CMR every 2–5 years in established disease.'
    },
    dspEscCommentary: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'Secondary summary of ESC 2023: sports avoidance retained in ARVC, including healthy carriers; CMR for genotype-positive, phenotype-negative relatives (2a, B); ARVC risk calculator (2a, B), better in PKP2 carriers; DSP and TMEM43 added to high-risk genotypes for ICD at LVEF above 35% (2a, B); flecainide as an alternative to amiodarone (2a, C).'
    },
    dspItf2015: {
      title: 'Treatment of arrhythmogenic right ventricular cardiomyopathy/dysplasia: an international task force consensus statement',
      label: 'Corrado et al. · Eur Heart J 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4670964/',
      type: 'International consensus statement',
      note: 'Healthy gene carriers reassessed every 2–3 years, mostly in adolescence and young adulthood; restriction from competitive sport may be considered in healthy carriers (2a); no prophylactic antiarrhythmic drug, beta-blocker, or ICD in healthy carriers (3); healthy carriers estimated below 1% per year for malignant events.'
    },
    dspRiskGenotype: {
      title: 'Importance of genotype for risk stratification in arrhythmogenic right ventricular cardiomyopathy using the 2019 ARVC risk calculator',
      label: 'Protonotarios et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9392652/',
      type: 'External validation cohort',
      note: 'Abstract read. 554 patients with definite ARVC; annual sustained arrhythmia rate 2.6%; the calculator overestimated risk; discrimination and calibration were best in PKP2 (n=118); RV measures predicted events in PKP2 but not DSP, and LV function the reverse.'
    },
    dspBourfiss: {
      title: 'Prevalence and disease expression of pathogenic and likely pathogenic variants associated with inherited cardiomyopathies in the general population',
      label: 'Bourfiss et al. · Circ Genom Precis Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9770140/',
      type: 'Genotype-first biobank study (UK Biobank)',
      note: 'Full text read. 347 ARVC-gene carriers among 200,643 participants (1 in 578; 53% PKP2, 14% DSP, 12% DSC2, 9% DSG2); ventricular arrhythmia 1.7% versus 0.3%, OR 5.85 (95% CI 1.98–14.40) in undiagnosed carriers versus controls; PKP2 alone OR 11.90 (4.38–27.86); gene-stratified results only in supplementary Figure S3; cardiomyopathy or heart failure diagnosis 1.2%, not different from controls.'
    },
    dspJames2013: {
      title: 'Exercise increases age-related penetrance and arrhythmic risk in arrhythmogenic right ventricular dysplasia/cardiomyopathy-associated desmosomal mutation carriers',
      label: 'James et al. · J Am Coll Cardiol 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3809992/',
      type: 'Retrospective carrier cohort',
      note: 'Abstract read. 87 desmosomal carriers: endurance athletes met criteria more often (82% versus 35%); ORs 6.64, 16.7, and 25.3 for the second to top exercise quartiles; all 13 first VT/VF events in follow-up occurred in endurance athletes; reducing exercise lowered risk.'
    },
    dspWang2020: {
      title: 'Exercise restriction is protective for genotype-positive family members of arrhythmogenic right ventricular cardiomyopathy patients',
      label: 'Wang et al. · Europace 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32572458/',
      type: 'Retrospective family cohort',
      note: 'Abstract read. 101 family members with a desmosomal variant (81% PKP2): 44% met criteria and 16% had sustained arrhythmia; exercising below 650 MET-hours per year, the AHA minimum, adjusted OR 0.03 (95% CI 0.003–0.26) for diagnosis or arrhythmia; effect stronger in women.'
    },
    dspCarruth: {
      title: 'Clinical findings and diagnostic yield of arrhythmogenic cardiomyopathy through genomic screening of pathogenic or likely pathogenic desmosome gene variants',
      label: 'Carruth et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8284375/',
      type: 'Genotype-first health-system screening (Geisinger MyCode)',
      note: 'Full text confirmed on PMC October 2026. 92 carriers among 64,548 participants (35 DSP, 24 PKP2, 24 DSC2, 9 DSG2; median age 56 years); 59 evaluated; excluding the variant, 1 (2%) definite and 3 (5%) borderline ARVC; 6 left-dominant ACM (5 DSP, 1 DSG2); 2 primary-prevention ICDs, both DSP. The variant should not count as a major criterion in screening.'
    },
    dspClinGen: {
      title: 'DSP gene curation summary',
      label: 'ClinGen · DSP',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:3052',
      type: 'Curated gene resource',
      note: 'Gene-disease validity download read October 2026: definitive for autosomal dominant arrhythmogenic cardiomyopathy with woolly hair and keratoderma (2025, lumping ARVD8, Carvajal-type dilated cardiomyopathy, and striate palmoplantar keratoderma); disputed for hypertrophic cardiomyopathy (2022).'
    },
    dspClinGenAction: {
      title: 'Arrhythmogenic right ventricular cardiomyopathy: adult actionability summary report AC039',
      label: 'ClinGen Actionability · AC039',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC039',
      type: 'Curated actionability report',
      note: 'Moderate actionability for PKP2, DSP, DSG2, DSC2, JUP, and TMEM43 for sudden cardiac death. Summarizes older guidance and family data, including 31% penetrance in PKP2 relatives excluding probands.'
    },
    dspJames2021: {
      title: 'International evidence based reappraisal of genes associated with arrhythmogenic right ventricular cardiomyopathy using the Clinical Genome Resource framework',
      label: 'James et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205996/',
      type: 'ClinGen expert panel curation',
      note: 'Full text read. Six genes definitive for ARVC (PKP2, DSP, DSG2, DSC2, JUP, TMEM43); heterozygous DSP carriers can show subtle skin and hair findings; pedigrees with multiple DSC2 and DSG2 variants and recessive-pattern inheritance in specific populations.'
    },
    dspBhonsale: {
      title: 'Impact of genotype on clinical course in arrhythmogenic right ventricular dysplasia/cardiomyopathy-associated mutation carriers',
      label: 'Bhonsale et al. · Eur Heart J 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25616645/',
      type: 'US and Dutch carrier cohort',
      note: 'Abstract read. 577 carriers: carriers of more than 1 variant had VT/VF earlier (mean age 28 years) and more heart failure and transplantation; DSP carriers had LV dysfunction in 40% and heart failure in 13%, more than 4 times PKP2 carriers; missense and truncating variants had similar VT/VF penetrance; men had earlier and more severe arrhythmic expression.'
    },
    dspTeRiele: {
      title: 'Yield of serial evaluation in at-risk family members of patients with ARVD/C',
      label: 'te Riele et al. · J Am Coll Cardiol 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4380221/',
      type: 'Family cohort',
      note: 'Abstract read. 117 at-risk relatives (72% carriers, 92% of them PKP2): 37% met 2010 criteria at first evaluation; 30% of reassessed relatives progressed over 4.1 years, almost always electrically first.'
    },
    dspEscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling for women with heart disease who are considering pregnancy, Pregnancy Heart Team involvement for modified WHO 2.0 class II–III and above, class III for LVEF 30–45% and class IV (very high risk, shared decision with the Pregnancy Heart Team) for LVEF below 30% or NYHA III–IV, ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors contraindicated and changed before pregnancy (section 6.1.1), beta-blockers continued with fetal growth monitoring, and atenolol not recommended (section 5.2.9). Does not name ivabradine.'
    },
    dspEscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: lists ivabradine with ACE inhibitors, ARBs, ARNIs, MRAs and SGLT2 inhibitors as not recommended in pregnancy (III C). Cited for ivabradine, which the guideline text does not name.'
    },
    dspPregnancy: {
      title: 'Effect of pregnancy in arrhythmogenic right ventricular cardiomyopathy',
      label: 'Wu et al. · Am J Cardiol 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31836129/',
      type: 'Retrospective single-country cohort',
      note: 'Abstract read. 224 pregnancies in 120 women with ARVC: 12 cardiac events, including 1 sustained VT and 1 heart failure admission; pregnancy did not affect long-term survival; lower LVEF predicted events. Not genotype-specific.'
    },
    dspGasperetti: {
      title: 'Clinical features and outcomes in carriers of pathogenic desmoplakin variants',
      label: 'Gasperetti et al. · Eur Heart J 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11745529/',
      type: 'International registry (DSP-ERADOS, 26 centers)',
      note: 'Full text read. 800 heterozygous carriers (47.5% probands, 63.0% women): definite ARVC 36.8%, DCM 7.4%, NDLVC 23.4%; sustained arrhythmia 17.4% (3.9% per year) and heart failure hospitalization 9.0% over median 3.7 years; predictors including female sex (reported as male sex aHR 0.646, 0.441–0.947, in 709 with baseline ECG and echocardiography) and LVEF 50% or lower; myocardial injury episodes 8.8% with higher later risk.'
    },
    dspCarrick: {
      title: 'A novel tool for arrhythmic risk stratification in desmoplakin gene variant carriers',
      label: 'Carrick et al. · Eur Heart J 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11335372/',
      type: 'Risk prediction model (dsp-risk.com)',
      note: 'Full text read. 471 carriers without prior sustained arrhythmia; first events at 2.6% per year; DSP risk score from female sex, NSVT, PVC burden, LVEF below 50%, and moderate to severe RV dysfunction; c-statistic 0.782 development, 0.791 external validation; notes the ARVC calculator omits LV measures and performs unreliably with LV involvement.'
    },
    dspSmith: {
      title: 'Desmoplakin cardiomyopathy, a fibrotic and inflammatory form of cardiomyopathy distinct from typical dilated or arrhythmogenic right ventricular cardiomyopathy',
      label: 'Smith et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7286080/',
      type: 'Multicenter cohort',
      note: 'Abstract read. 107 DSP and 81 PKP2 carriers: LV-predominant disease 55% versus 0%; LV enhancement in 40% of imaged DSP carriers, 35% of them with normal LV function; acute myocardial injury episodes in 15%; ARVC criteria insensitive; LVEF below 55% associated with severe arrhythmia.'
    },
    dspGurumoorthi: {
      title: 'Disease penetrance and phenotypic spectrum of desmoplakin variant carriers in the population',
      label: 'Gurumoorthi et al. · Heart Rhythm 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12671982/',
      type: 'Genotype-first biobank study (UK Biobank)',
      note: 'Full text read. 44 ClinVar pathogenic or likely pathogenic carriers: cardiomyopathy 6.8% versus 0.6% and myocarditis 4.5% versus 0.07% (HR 63.6); predicted loss-of-function carriers 5.4% and 1.8%; lateral T-wave inversion and abnormal LV strain more frequent in carriers.'
    },
    dspJacobsen: {
      title: 'Endurance exercise promotes episodes of myocardial injury in individuals with a pathogenic desmoplakin (DSP) variant',
      label: 'Jacobsen et al. · Heart Rhythm 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/39742986/',
      type: 'Retrospective carrier cohort',
      note: 'Abstract read. 100 adult carriers: endurance athletes had more myocardial injury (HR 2.37, 95% CI 1.11–5.05) but not more sustained arrhythmia (HR 1.00) or heart failure; injury episodes predicted arrhythmia (HR 7.86) and heart failure (HR 10.28).'
    },
    dspJean: {
      title: 'Impact of prior exercise practice on disease characteristics in desmoplakin-related arrhythmogenic left ventricular cardiomyopathy',
      label: 'Jean et al. · JACC Clin Electrophysiol 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/40608033/',
      type: 'Single-center retrospective cohort',
      note: 'Abstract read. 85 carriers: prior high-intensity or long-duration exercise was not associated with an arrhythmogenic LV phenotype at diagnosis.'
    },
    dspClinGenCuration: {
      title: 'DSP and arrhythmogenic cardiomyopathy with wooly hair and keratoderma: gene-disease validity curation',
      label: 'ClinGen ARVC expert panel · DSP 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_b23da580-269c-4e5d-8f13-91dbe7ea6a57-2025-05-30T160000.000Z',
      type: 'Curated gene-disease validity',
      note: 'Definitive, autosomal dominant (May 30, 2025). Lumps ARVD8, dilated cardiomyopathy with woolly hair and keratoderma, the tooth agenesis variant, and striate palmoplantar keratoderma II; excludes skin fragility–woolly hair syndrome and lethal acantholytic epidermolysis bullosa; skin, hair, and tooth findings have variable expressivity.'
    },
    dspNorgett: {
      title: 'Recessive mutation in desmoplakin disrupts desmoplakin-intermediate filament interactions and causes dilated cardiomyopathy, woolly hair and keratoderma',
      label: 'Norgett et al. · Hum Mol Genet 2000',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11063735/',
      type: 'Family genetic study',
      note: 'Abstract read. Homozygous 7901delG in three Ecuadorian families: striate keratoderma, woolly hair, dilated LV cardiomyopathy, heart failure in the teenage years.'
    },
    dspAlMutairi: {
      title: 'Homozygous nonsense DSP variants selectively affecting desmoplakin I cause Carvajal syndrome in a consanguineous Arabian family with four affected female siblings',
      label: 'Al-Mutairi et al. · J Clin Med 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13466301/',
      type: 'Family report',
      note: 'Abstract read. Homozygous p.Gln1433*; two eldest sisters died suddenly in childhood; survivors had biventricular involvement; both parents heterozygous.'
    }
  }
};
