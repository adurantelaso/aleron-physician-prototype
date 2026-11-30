// SCN5A record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// SCN5A causes opposite phenotypes by variant mechanism, so the plan starts with the variant type.
export default {
  symbol: 'SCN5A',
  meta: {
    full: 'Sodium voltage-gated channel alpha subunit 5',
    sub: 'LQT3 and Brugada syndrome',
    tags: 'LQTS LQT3 long QT syndrome Brugada syndrome sodium channel Nav1.5 conduction disease heart block sick sinus atrial fibrillation dilated cardiomyopathy DCM sudden cardiac death channelopathy'
  },
  genotype: 'Heterozygous',
  summary: 'Gain-of-function SCN5A variants cause long QT syndrome type 3 (LQT3), with events at rest and in sleep; loss-of-function variants cause Brugada syndrome, conduction disease, sinus node dysfunction, and dilated cardiomyopathy. The two need opposite drug precautions, so the variant type decides the plan.',
  table: {
    caption: 'Arrhythmia and heart muscle risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 40 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'lqt3-first-event',
        name: 'LQT3: first cardiac event (syncope, cardiac arrest, or sudden death)',
        women: { risk: '42%', odds: 'Not established' },
        men: { risk: '42%', odds: 'Not established' }
      },
      {
        id: 'lqt3-arrest',
        name: 'LQT3: cardiac arrest or sudden death',
        women: { risk: '16%', odds: 'Not established' },
        men: { risk: '16%', odds: 'Not established' }
      },
      {
        id: 'lqt3-normal-qtc',
        name: 'LQT3: cardiac arrest or sudden death with QTc 440 ms or less (KCNQ1, KCNH2, and SCN5A pooled)',
        women: { risk: '4%', odds: 'Not established' },
        men: { risk: '4%', odds: 'Not established' }
      },
      {
        id: 'brugada',
        name: 'Brugada syndrome: major arrhythmic event',
        women: { risk: 'Not established', odds: '2.24' },
        men: { risk: 'Not established', odds: '2.24' }
      },
      {
        id: 'conduction',
        name: 'Progressive conduction disease or sinus node dysfunction',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      }
    ],
    note: 'LQT3 risks come from small referral families. The Brugada OR compares Brugada patients with and without an SCN5A variant (white populations); it is not a risk against the general population. All rows pool both sexes. For LQT3 first events and Brugada major events, Evidence gives figures by sex.'
  },
  riskDetails: {
    notes: [
      'All event estimates come from referral families or diagnosed patients. No population-based event rate has been located for SCN5A carriers found by genotype-first testing.'
    ],
    sections: [
      {
        title: 'LQT3: first cardiac event and cardiac arrest',
        rows: [
          {
            label: 'Women',
            text: '55 carriers from genotyped LQTS families: 42% had a first event before age 40 years and before therapy; 9 of 55 (16%) cardiac arrest or sudden death (sexes pooled). 391 patients event-free in the first year of life: 30% had an event between ages 1 and 41 years, 24 of those 118 cardiac arrest or sudden death; risk rose 19% per 10 ms of QTc up to 500 ms, and prior syncope doubled it (sexes pooled). In the 2016 study, 77 of 118 with events were women.'
          },
          {
            label: 'Men',
            text: '55 carriers from genotyped LQTS families: 42% had a first event before age 40 years and before therapy; 9 of 55 (16%) cardiac arrest or sudden death (sexes pooled). 391 patients event-free in the first year of life: 30% had an event between ages 1 and 41 years, 24 of those 118 cardiac arrest or sudden death; risk rose 19% per 10 ms of QTc up to 500 ms, and prior syncope doubled it (sexes pooled). Male sex independently predicted events in one cohort; in the 2016 study, 41 of 118 with events were men.'
          },
          {
            label: 'Triggers and penetrance',
            text: '39% of LQT3 events at rest or in sleep, 13% during exercise. About 10% of carriers have a normal QTc. 5-year risk 157% higher than LQT1 at any QTc.'
          },
          {
            label: 'Carriers found by population sequencing',
            text: 'In UK Biobank and TOPMed sequencing, as summarized in a 2024 review, rare potentially LQTS-causing SCN5A variants lengthened QTc by 9.2 ms on average (95% CI −1.0 to 19.4 ms; P = 0.08), not significant, against 30.0 ms for KCNQ1 and 55.5 ms for KCNH2. No event rate is reported for these carriers.'
          }
        ],
        sources: [
          'scn5aPriori',
          'scn5aActionabilityLqts',
          'scn5aWilde2016',
          'scn5aSchwartz2001',
          'scn5aMazzanti',
          'scn5aAsatryan'
        ]
      },
      {
        title: 'LQT3: cardiac arrest or sudden death with QTc 440 ms or less',
        rows: [
          {
            label: 'Women',
            text: '3,386 genotyped people, 7 registries: 4% aborted arrest or sudden death by age 40 years with QTc 440 ms or less, against 15% with prolonged QTc and 0.4% in genotype-negative relatives. Pools KCNQ1, KCNH2, and SCN5A (sexes pooled); LQT3 trended higher than LQT2 (HR 8.04, P = .07).'
          },
          {
            label: 'Men',
            text: '3,386 genotyped people, 7 registries: 4% aborted arrest or sudden death by age 40 years with QTc 440 ms or less, against 15% with prolonged QTc and 0.4% in genotype-negative relatives. Pools KCNQ1, KCNH2, and SCN5A (sexes pooled); LQT3 trended higher than LQT2 (HR 8.04, P = .07).'
          }
        ],
        sources: [ 'scn5aGoldenberg' ]
      },
      {
        title: 'Brugada syndrome: major arrhythmic event',
        rows: [
          {
            label: 'Women',
            text: 'Meta-analysis of 17 studies (1,780 patients): OR 2.24 (95% CI 1.02–4.90) in white and 1.82 (95% CI 1.07–3.11) in Asian populations. Carriers had earlier symptoms, more spontaneous type 1 patterns, and more conduction abnormalities; SCN5A may not be an independent predictor (sexes pooled). In patients with events, SCN5A variant rates were higher in women than in men at all ages, though symptomatic patients are mostly men.'
          },
          {
            label: 'Men',
            text: 'Meta-analysis of 17 studies (1,780 patients): OR 2.24 (95% CI 1.02–4.90) in white and 1.82 (95% CI 1.07–3.11) in Asian populations. Carriers had earlier symptoms, more spontaneous type 1 patterns, and more conduction abnormalities; SCN5A may not be an independent predictor (sexes pooled). Symptomatic patients are mostly men in their 40s; mean age at sudden death about 40 years. In patients with events, SCN5A variant rates were lower in men than in women at all ages.'
          },
          {
            label: 'Penetrance',
            text: 'Type 1 pattern in about 20–30% at rest and about 80% on sodium-channel blocker challenge. SCN5A explains about 20% of Brugada syndrome (15–30% in the consensus gene table); family penetrance is incomplete.'
          },
          {
            label: 'Event rates in Brugada syndrome',
            text: '1,029 type 1 patients: 0.5% a year asymptomatic, 1.9% after syncope, 7.7% after aborted sudden death; not SCN5A-specific. Spontaneous type 1 with arrhythmic syncope about 2.3% a year; asymptomatic drug-induced type 1 0.4% a year or less.'
          }
        ],
        sources: [ 'scn5aChen', 'scn5aActionabilityBrs', 'scn5aWilde', 'scn5aGeneReviewsBrs' ]
      },
      {
        title: 'Progressive conduction disease or sinus node dysfunction',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: SCN5A and LMNA each explain about 20% of genetically solved inherited conduction disease. ClinGen (2025) lumps progressive heart block, atrioventricular block, atrial conduction disease, sick sinus syndrome, familial atrial fibrillation, LQT3, and Brugada syndrome as one SCN5A-related rhythm disorder. No carrier penetrance or age-specific risk.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: SCN5A and LMNA each explain about 20% of genetically solved inherited conduction disease. ClinGen (2025) lumps progressive heart block, atrioventricular block, atrial conduction disease, sick sinus syndrome, familial atrial fibrillation, LQT3, and Brugada syndrome as one SCN5A-related rhythm disorder. No carrier penetrance or age-specific risk.'
          }
        ],
        sources: [ 'scn5aWilde', 'scn5aRhythmCuration' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 2% of DCM; ClinGen Definitive (2026); often arrhythmic. No SCN5A-specific penetrance; aggregate DCM-gene penetrance is 35% by late adulthood (UK Biobank, gnomAD).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 2% of DCM; ClinGen Definitive (2026); often arrhythmic. No SCN5A-specific penetrance; aggregate DCM-gene penetrance is 35% by late adulthood (UK Biobank, gnomAD).'
          }
        ],
        sources: [ 'scn5aActionabilityDcm', 'scn5aValidity' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant type, order baseline tests and drug safeguards; refer treatment.',
      summary: 'Screen for every SCN5A phenotype and apply the matching drug and fever precautions.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Sodium-channel blockers treat LQT3 but are avoided in Brugada syndrome.',
          actions: [
            [
              'LQT3, or gain-of-function variant',
              'Follow the LQT3 actions below.',
              [ 'scn5aRhythmCuration', 'scn5aWilde' ]
            ],
            [
              'Brugada syndrome, conduction disease, sick sinus syndrome, or loss-of-function variant',
              'Follow the Brugada and conduction actions below.',
              [ 'scn5aWilde', 'scn5aActionabilityBrs' ]
            ],
            [
              'Rhythm disorder without a subtype, or overlap variant such as p.Glu1784Lys',
              'Ask the laboratory or cardiac genetics which phenotype was classified. Until the arrhythmia clinic decides, apply both drug-avoidance lists (CredibleMeds QT list and BrugadaDrugs.org avoid list), treat fever promptly, and leave beta-blocker or sodium-channel-blocker therapy to the arrhythmia clinic. Expression varies within families.',
              [
                'scn5aRhythmCuration',
                'scn5aWilde',
                'scn5aCredibleMeds',
                'scn5aBrugadaDrugs',
                'scn5aBalestra'
              ]
            ],
            [
              'Dilated cardiomyopathy',
              'Add the cardiomyopathy actions below.',
              [ 'scn5aActionabilityDcm', 'scn5aValidity' ]
            ]
          ]
        },
        {
          title: 'Get baseline ECG, Holter, echocardiogram',
          decision: 'Send results with the referral.',
          actions: [
            [
              'At result',
              '12-lead ECG with hand-measured QTc, PR, QRS, and heart rate, plus V1 and V2 in the 2nd and 3rd intercostal spaces for a type 1 Brugada pattern.',
              [ 'scn5aHrs2013', 'scn5aWilde', 'scn5aActionabilityBrs' ]
            ],
            [
              'At result',
              'Potassium, magnesium, and calcium; 24-hour Holter and echocardiogram for conduction disease, arrhythmia, and cardiomyopathy.',
              [ 'scn5aWilde', 'scn5aActionabilityDcm', 'scn5aActionabilityLqts' ]
            ],
            [
              'Every 1–2 years while the ECG is normal',
              'Repeat the 12-lead ECG with high right precordial leads (Brugada-causing variants).',
              [ 'scn5aGeneReviewsBrs', 'scn5aActionabilityBrs' ]
            ],
            [
              'Syncope, seizure, nocturnal agonal breathing, palpitations, or collapse',
              'Refer urgently to an inherited arrhythmia clinic; seek emergency care after any faint.',
              [ 'scn5aWilde', 'scn5aActionabilityBrs', 'scn5aActionabilityLqts' ]
            ]
          ]
        },
        {
          title: 'Make every prescription safe',
          decision: 'Flag the phenotype in the chart; drugs to avoid differ.',
          actions: [
            [
              'LQT3: every prescription',
              'Check the CredibleMeds list of drugs to avoid in congenital LQTS (class I, ESC 2022 and HRS 2013); correct electrolyte losses promptly.',
              [ 'scn5aCredibleMeds', 'scn5aBalestra', 'scn5aHrs2013' ]
            ],
            [
              'Brugada or conduction: every prescription',
              'Check brugadadrugs.org (HRS 2013 class I). Avoid class IC and IA antiarrhythmics (flecainide, propafenone, procainamide, disopyramide), tricyclic antidepressants, first-generation antihistamines such as dimenhydrinate, vagotonic agents, and alpha-adrenergic agonists. Beta-blockers: avoid starting propranolol (preferably avoided on BrugadaDrugs.org); do not withhold or stop a beta-blocker indicated for another condition (for example heart failure, or rate control with a pacemaker or ICD) without asking the arrhythmia clinic.',
              [ 'scn5aBrugadaDrugs', 'scn5aHrs2013', 'scn5aGeneReviewsBrs' ]
            ],
            [
              'Brugada: fever',
              'Treat fever promptly with an antipyretic (HRS 2013 class I); seek care for high fever. 6% of Brugada events occurred with fever, mostly in young children.',
              [ 'scn5aHrs2013', 'scn5aActionabilityBrs' ]
            ],
            [
              'Brugada: lifestyle',
              'Avoid cocaine, cannabis, and excessive alcohol.',
              [ 'scn5aHrs2013', 'scn5aActionabilityBrs' ]
            ],
            [
              'Surgery, anesthesia, or delivery',
              'Tell the team in advance; ECG monitoring during and after.',
              [ 'scn5aGeneReviewsBrs', 'scn5aActionabilityLqts' ]
            ]
          ]
        },
        {
          title: 'Refer for drug and device decisions',
          decision: 'An SCN5A variant alone does not justify a prophylactic ICD.',
          actions: [
            [
              'LQT3',
              'Nonselective beta-blocker, preferably nadolol, or propranolol (ESC 2022 class I with QT prolongation, class IIa with a normal QTc); do not substitute a selective agent without the arrhythmia clinic. Across LQTS genotypes only nadolol significantly reduced risk against no therapy. In LQT3, beta-blockers reduced events 83% in women.',
              [ 'scn5aWang', 'scn5aBalestra', 'scn5aWilde2016', 'scn5aMazzanti' ]
            ],
            [
              'LQT3 with a prolonged QTc',
              'Mexiletine (ESC 2022 class I), continued only if an oral test dose shortens QTc by more than 40 ms; HRS 2013 (class IIa) and the 2022 genetic testing consensus reserve it for QTc above 500 ms as add-on therapy.',
              [ 'scn5aWang', 'scn5aWilde', 'scn5aHrs2013' ]
            ],
            [
              'Brugada: survived cardiac arrest or sustained ventricular tachycardia',
              'ICD (ESC 2022 and HRS 2013 class I).',
              [ 'scn5aHrs2013', 'scn5aPupaza' ]
            ],
            [
              'Brugada: spontaneous type 1 with arrhythmic syncope',
              'Consider an ICD (class IIa).',
              [ 'scn5aHrs2013', 'scn5aPupaza' ]
            ],
            [
              'Brugada: asymptomatic',
              'No ICD for a drug-induced type 1 pattern alone (HRS 2013 class III). With spontaneous type 1, an electrophysiological study may be considered (ESC 2022). Clinical risk markers, not the variant, drive escalation.',
              [ 'scn5aHrs2013', 'scn5aPupaza', 'scn5aWilde' ]
            ],
            [
              'Brugada: arrhythmic storm, or ICD indicated but declined',
              'Quinidine, or isoproterenol for storm (HRS 2013 class IIa); catheter ablation for recurrent storm (ESC 2022 class IIa).',
              [ 'scn5aHrs2013', 'scn5aPupaza' ]
            ]
          ]
        },
        {
          title: 'Refer conduction disease and cardiomyopathy',
          decision: 'Refer on a finding, not for every carrier.',
          actions: [
            [
              'PR or QRS prolongation, atrioventricular block, sinus pauses, or symptomatic bradycardia',
              'Refer to electrophysiology for pacing; the variant type affects device choice.',
              [ 'scn5aWilde' ]
            ],
            [
              'Reduced ejection fraction, ventricular dilation, or frequent ventricular ectopy',
              'Refer to a cardiomyopathy specialist. SCN5A is a high-risk DCM gene for sudden death: consider a primary-prevention ICD at ejection fraction above 35% with other risk factors.',
              [ 'scn5aActionabilityDcm' ]
            ],
            [
              'SCN5A cardiomyopathy diagnosed',
              'Lifelong ECG and echocardiogram every 1–2 years, sooner with new symptoms; the specialist manages heart failure drugs and ICD.',
              [ 'scn5aActionabilityDcm' ]
            ]
          ]
        },
        {
          title: 'Test the family; plan pregnancy',
          decision: 'Carrier relatives take the same precautions even with a normal ECG.',
          actions: [
            [
              'First-degree relatives',
              'Variant-specific testing with genetic counseling and a 12-lead ECG with high right precordial leads; each child has a 50% chance of inheriting it.',
              [ 'scn5aWilde' ]
            ],
            [ 'Children of a carrier', 'Predictive testing from birth.', [ 'scn5aWilde' ] ],
            [
              'Relative negative, normal ECG including high leads',
              'Discharge from Brugada follow-up.',
              [ 'scn5aWilde' ]
            ],
            [
              'Pregnancy planned or under way',
              'Before conception, offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025). LQT3: continue the beta-blocker under shared cardiology and obstetric care, with fetal growth monitoring. Brugada: treat fever promptly; the specialist can treat arrhythmic events with quinidine. Cardiomyopathy on heart failure drugs: with cardiology, stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [
                'scn5aEscPregnancy2025',
                'scn5aEscPregnancyReview',
                'scn5aPregnancy',
                'scn5aActionabilityBrs',
                'scn5aHrs2013'
              ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant type, order baseline tests and drug safeguards; refer treatment.',
      summary: 'Screen for every SCN5A phenotype and apply the matching drug and fever precautions.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Sodium-channel blockers treat LQT3 but are avoided in Brugada syndrome.',
          actions: [
            [
              'LQT3, or gain-of-function variant',
              'Follow the LQT3 actions below.',
              [ 'scn5aRhythmCuration', 'scn5aWilde' ]
            ],
            [
              'Brugada syndrome, conduction disease, sick sinus syndrome, or loss-of-function variant',
              'Follow the Brugada and conduction actions below.',
              [ 'scn5aWilde', 'scn5aActionabilityBrs' ]
            ],
            [
              'Rhythm disorder without a subtype, or overlap variant such as p.Glu1784Lys',
              'Ask the laboratory or cardiac genetics which phenotype was classified. Until the arrhythmia clinic decides, apply both drug-avoidance lists (CredibleMeds QT list and BrugadaDrugs.org avoid list), treat fever promptly, and leave beta-blocker or sodium-channel-blocker therapy to the arrhythmia clinic. Expression varies within families.',
              [
                'scn5aRhythmCuration',
                'scn5aWilde',
                'scn5aCredibleMeds',
                'scn5aBrugadaDrugs',
                'scn5aBalestra'
              ]
            ],
            [
              'Dilated cardiomyopathy',
              'Add the cardiomyopathy actions below.',
              [ 'scn5aActionabilityDcm', 'scn5aValidity' ]
            ]
          ]
        },
        {
          title: 'Get baseline ECG, Holter, echocardiogram',
          decision: 'Send results with the referral.',
          actions: [
            [
              'At result',
              '12-lead ECG with hand-measured QTc, PR, QRS, and heart rate, plus V1 and V2 in the 2nd and 3rd intercostal spaces for a type 1 Brugada pattern.',
              [ 'scn5aHrs2013', 'scn5aWilde', 'scn5aActionabilityBrs' ]
            ],
            [
              'At result',
              'Potassium, magnesium, and calcium; 24-hour Holter and echocardiogram for conduction disease, arrhythmia, and cardiomyopathy.',
              [ 'scn5aWilde', 'scn5aActionabilityDcm', 'scn5aActionabilityLqts' ]
            ],
            [
              'Every 1–2 years while the ECG is normal',
              'Repeat the 12-lead ECG with high right precordial leads (Brugada-causing variants).',
              [ 'scn5aGeneReviewsBrs', 'scn5aActionabilityBrs' ]
            ],
            [
              'Syncope, seizure, nocturnal agonal breathing, palpitations, or collapse',
              'Refer urgently to an inherited arrhythmia clinic; seek emergency care after any faint.',
              [ 'scn5aWilde', 'scn5aActionabilityBrs', 'scn5aActionabilityLqts' ]
            ]
          ]
        },
        {
          title: 'Make every prescription safe',
          decision: 'Flag the phenotype in the chart; drugs to avoid differ.',
          actions: [
            [
              'LQT3: every prescription',
              'Check the CredibleMeds list of drugs to avoid in congenital LQTS (class I, ESC 2022 and HRS 2013); correct electrolyte losses promptly.',
              [ 'scn5aCredibleMeds', 'scn5aBalestra', 'scn5aHrs2013' ]
            ],
            [
              'Brugada or conduction: every prescription',
              'Check brugadadrugs.org (HRS 2013 class I). Avoid class IC and IA antiarrhythmics (flecainide, propafenone, procainamide, disopyramide), tricyclic antidepressants, first-generation antihistamines such as dimenhydrinate, vagotonic agents, and alpha-adrenergic agonists. Beta-blockers: avoid starting propranolol (preferably avoided on BrugadaDrugs.org); do not withhold or stop a beta-blocker indicated for another condition (for example heart failure, or rate control with a pacemaker or ICD) without asking the arrhythmia clinic.',
              [ 'scn5aBrugadaDrugs', 'scn5aHrs2013', 'scn5aGeneReviewsBrs' ]
            ],
            [
              'Brugada: fever',
              'Treat fever promptly with an antipyretic (HRS 2013 class I); seek care for high fever. 6% of Brugada events occurred with fever, mostly in young children.',
              [ 'scn5aHrs2013', 'scn5aActionabilityBrs' ]
            ],
            [
              'Brugada: lifestyle',
              'Avoid cocaine, cannabis, and excessive alcohol.',
              [ 'scn5aHrs2013', 'scn5aActionabilityBrs' ]
            ],
            [
              'Surgery or anesthesia',
              'Tell the team in advance; ECG monitoring during and after.',
              [ 'scn5aGeneReviewsBrs', 'scn5aActionabilityLqts' ]
            ]
          ]
        },
        {
          title: 'Refer for drug and device decisions',
          decision: 'An SCN5A variant alone does not justify a prophylactic ICD.',
          actions: [
            [
              'LQT3',
              'Nonselective beta-blocker, preferably nadolol, or propranolol (ESC 2022 class I with QT prolongation, class IIa with a normal QTc); do not substitute a selective agent without the arrhythmia clinic. Across LQTS genotypes only nadolol significantly reduced risk against no therapy. In LQT3, beta-blocker benefit was not shown in men, who had fewer events.',
              [ 'scn5aWang', 'scn5aBalestra', 'scn5aWilde2016', 'scn5aMazzanti' ]
            ],
            [
              'LQT3 with a prolonged QTc',
              'Mexiletine (ESC 2022 class I), continued only if an oral test dose shortens QTc by more than 40 ms; HRS 2013 (class IIa) and the 2022 genetic testing consensus reserve it for QTc above 500 ms as add-on therapy.',
              [ 'scn5aWang', 'scn5aWilde', 'scn5aHrs2013' ]
            ],
            [
              'Brugada: survived cardiac arrest or sustained ventricular tachycardia',
              'ICD (ESC 2022 and HRS 2013 class I).',
              [ 'scn5aHrs2013', 'scn5aPupaza' ]
            ],
            [
              'Brugada: spontaneous type 1 with arrhythmic syncope',
              'Consider an ICD (class IIa).',
              [ 'scn5aHrs2013', 'scn5aPupaza' ]
            ],
            [
              'Brugada: asymptomatic',
              'No ICD for a drug-induced type 1 pattern alone (HRS 2013 class III). With spontaneous type 1, an electrophysiological study may be considered (ESC 2022). Clinical risk markers, not the variant, drive escalation.',
              [ 'scn5aHrs2013', 'scn5aPupaza', 'scn5aWilde' ]
            ],
            [
              'Brugada: arrhythmic storm, or ICD indicated but declined',
              'Quinidine, or isoproterenol for storm (HRS 2013 class IIa); catheter ablation for recurrent storm (ESC 2022 class IIa).',
              [ 'scn5aHrs2013', 'scn5aPupaza' ]
            ]
          ]
        },
        {
          title: 'Refer conduction disease and cardiomyopathy',
          decision: 'Refer on a finding, not for every carrier.',
          actions: [
            [
              'PR or QRS prolongation, atrioventricular block, sinus pauses, or symptomatic bradycardia',
              'Refer to electrophysiology for pacing; the variant type affects device choice.',
              [ 'scn5aWilde' ]
            ],
            [
              'Reduced ejection fraction, ventricular dilation, or frequent ventricular ectopy',
              'Refer to a cardiomyopathy specialist. SCN5A is a high-risk DCM gene for sudden death: consider a primary-prevention ICD at ejection fraction above 35% with other risk factors.',
              [ 'scn5aActionabilityDcm' ]
            ],
            [
              'SCN5A cardiomyopathy diagnosed',
              'Lifelong ECG and echocardiogram every 1–2 years, sooner with new symptoms; the specialist manages heart failure drugs and ICD.',
              [ 'scn5aActionabilityDcm' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Carrier relatives take the same precautions even with a normal ECG.',
          actions: [
            [
              'First-degree relatives',
              'Variant-specific testing with genetic counseling and a 12-lead ECG with high right precordial leads; each child has a 50% chance of inheriting it.',
              [ 'scn5aWilde' ]
            ],
            [ 'Children of a carrier', 'Predictive testing from birth.', [ 'scn5aWilde' ] ],
            [
              'Relative negative, normal ECG including high leads',
              'Discharge from Brugada follow-up.',
              [ 'scn5aWilde' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'ClinGen rates SCN5A Limited for arrhythmogenic right ventricular cardiomyopathy and Disputed for congenital heart disease; no schedule beyond the baseline studies.',
    sources: [ 'scn5aValidity' ]
  },
  otherGuidance: null,
  closingNote: 'After cardiac arrest, a device, or cardiomyopathy, coordinate drugs and procedures with the treating electrophysiologist or heart failure specialist.',
  details: [
    {
      title: 'Severity',
      text: 'Gain-of-function variants are prominent in LQTS with malignant perinatal presentation; on beta-blockers, 50% of symptomatic LQT3 patients were recurrence-free and 17% died in one registry. In Brugada syndrome, sudden death can be the first sign.',
      sources: [ 'scn5aWilde', 'scn5aSchwartz2001', 'scn5aGeneReviewsBrs' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen Definitive for SCN5A-related rhythm disorder (2025; LQT3, Brugada syndrome, conduction disorders) and dilated cardiomyopathy 1E (2026). The only definitive Brugada gene of 21 curated, and one of three definitive typical LQTS genes.',
      sources: [ 'scn5aValidity', 'scn5aRhythmCuration', 'scn5aHosseini', 'scn5aAdler' ]
    },
    {
      title: 'Overlap and variant effects',
      text: 'One variant can produce both persistent late current and reduced peak current, giving mixed phenotypes. p.Gly1631Asp is unusually severe; p.Asp1790Gly and p.Glu1784Lys are relatively benign but can combine LQTS, Brugada syndrome, and sinus node dysfunction. In overlap patients, mexiletine does not induce ST elevation, unlike flecainide.',
      sources: [ 'scn5aRhythmCuration', 'scn5aWilde', 'scn5aBalestra' ]
    },
    {
      title: 'Polygenic contribution in Brugada syndrome',
      text: 'Common variants explain much of Brugada syndrome and may drive variable expression in carriers. Relatives without the familial variant can still show a drug-induced pattern; routine provocative testing in them is not supported.',
      sources: [ 'scn5aWilde' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Rare autosomal recessive SCN5A rhythm disease is reported, with no separate risk estimates or pathway; this page may underestimate severity. Refer to an inherited arrhythmia center and offer the parents testing and genetic counseling.',
    sources: [ 'scn5aRhythmCuration', 'scn5aWilde' ]
  },
  notes: [
    'LQT3 treatment classes follow the 2022 ESC ventricular arrhythmia guideline and the 2013 HRS/EHRA/APHRS consensus. The ESC recommendation tables are images and could not be read; ESC LQTS classes come from two reviews (Wang et al. 2023, Balestra et al. 2024) and ESC Brugada ICD and ablation classes from a third (Pupaza et al. 2023). The HRS 2013 executive summary was read in full for both LQTS and Brugada syndrome. The 2017 AHA/ACC/HRS ventricular arrhythmia guideline and the 2023 ESC cardiomyopathy guideline were not read; cardiomyopathy advice comes from the ClinGen DCM actionability report.',
    'Read secondhand or in part: GeneReviews Brugada Syndrome (revised August 2022) as its Europe PMC summary only; GeneReviews Long QT Syndrome Overview not read because of a bot check; LQTS figures from GeneReviews come through ClinGen. Primary studies were mostly read as abstracts.',
    'International guidance differs in detail: ESC 2022 classes an ICD for arrhythmic syncope with a spontaneous type 1 pattern as IIa and allows an electrophysiological study in asymptomatic spontaneous type 1; HRS 2013 gave an ICD after inducible ventricular fibrillation class IIb. These are shown side by side, not combined.',
    'This page assumes a pathogenic or likely pathogenic SCN5A variant. Figures are cumulative risks from referral families, not remaining risk at the patient’s current age, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'scn5aEsc2022',
    'scn5aWang',
    'scn5aBalestra',
    'scn5aPupaza',
    'scn5aHrs2013',
    'scn5aGeneReviewsBrs',
    'scn5aActionabilityLqts',
    'scn5aActionabilityDcm'
  ],
  sources: {
    scn5aEsc2022: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC · Ventricular arrhythmias 2022',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Zeppenfeld et al., Eur Heart J 2022. Text read in part: mexiletine listed for LQT3, quinidine and isoproterenol for Brugada syndrome, flecainide and ajmaline for unmasking Brugada patterns, beta-blockers contraindicated in Brugada syndrome. Recommendation tables are images and were not read.'
    },
    scn5aWang: {
      title: 'The clinical diagnosis and management of long QT syndrome: insights from the 2022 ESC guidelines',
      label: 'Wang et al. · Rev Cardiovasc Med 2023',
      url: 'https://imrpress.com/journal/RCM/24/6/10.31083/j.rcm2406170/htm',
      type: 'Review reproducing guideline recommendations',
      note: 'Reproduces ESC 2022 LQTS recommendations with classes, including nadolol or propranolol with QT prolongation (I B) and mexiletine in LQT3 with prolonged QT (I C).'
    },
    scn5aBalestra: {
      title: 'Congenital long QT syndrome in children and adolescents: a general overview',
      label: 'Balestra et al. · Children 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11119491/',
      type: 'Narrative review',
      note: 'Full text read through Europe PMC. ESC 2022 classes for QT-drug avoidance (I C), electrolytes (I C), beta-blockers (I B; IIa B with normal QTc), mexiletine in LQT3 (I C) with the 40 ms oral test; mexiletine does not induce ST elevation in LQT3-Brugada overlap, unlike flecainide.'
    },
    scn5aPupaza: {
      title: 'Assessment of sudden cardiac death risk in pediatric primary electrical disorders: a comprehensive overview',
      label: 'Pupaza et al. · Diagnostics 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10706572/',
      type: 'Narrative review',
      note: 'Full text read through Europe PMC. ESC 2022 Brugada classes: ICD after cardiac arrest or sustained VT (I C), ICD with type 1 pattern and arrhythmic syncope (IIa C), electrophysiological study may be considered in asymptomatic spontaneous type 1, catheter ablation for electrical storm (IIa).'
    },
    scn5aHrs2013: {
      title: 'Executive summary: HRS/EHRA/APHRS expert consensus statement on the diagnosis and management of patients with inherited primary arrhythmia syndromes',
      label: 'HRS/EHRA/APHRS · Inherited arrhythmias 2013',
      url: 'https://academic.oup.com/europace/article/15/10/1389/532177',
      type: 'International expert consensus',
      note: 'Priori et al., Europace 2013. Read in full for LQTS and Brugada syndrome: Brugada diagnosis with leads in the 2nd to 4th intercostal spaces; class I avoidance of brugadadrugs.org drugs and excess alcohol and prompt antipyretics; ICD class I after arrest, IIa for syncope with spontaneous type 1, IIb after inducible VF, III for asymptomatic drug-induced type 1; quinidine and isoproterenol IIa; LQT3 sodium-channel blockers IIa.'
    },
    scn5aWilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Genetic testing consensus 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Europace 2022. Read in full through Europe PMC. SCN5A in LQTS (5–10%), Brugada syndrome (about 20%), and conduction disease; overlap variants; mexiletine with the 40 ms test; Brugada precautions and event rates; SCN5A alone does not justify a prophylactic ICD; device choice; family testing from birth and discharge of variant-negative relatives with normal ECGs.'
    },
    scn5aActionabilityLqts: {
      title: 'Long QT syndrome types 1, 2, and 3: adult actionability summary (AC131)',
      label: 'ClinGen · LQTS actionability 2026',
      url: 'https://actionability.clinicalgenome.org/redmine/projects/actionability_release/genboree_ac/ui/stg2SummaryRpt?doc=AC131',
      type: 'Evidence summary',
      note: 'Version 2.0.6, January 2026; read as the structured report. SCN5A LQT3 event rates from Priori 2003, normal QTc in 10% of LQT3 carriers, procedures and anesthesia, electrolytes, syncope as a warning sign.'
    },
    scn5aActionabilityBrs: {
      title: 'Brugada syndrome (SCN5A): adult actionability summary (AC040)',
      label: 'ClinGen · Brugada actionability 2022',
      url: 'https://actionability.clinicalgenome.org/redmine/projects/actionability_release/genboree_ac/ui/stg2SummaryRpt?doc=AC040',
      type: 'Evidence summary',
      note: 'Version 2.0.3, February 2022; read as the structured report. Type 1 pattern in 20–30% of SCN5A carriers and about 80% on challenge; FINGER event rates; fever-related events; drugs, cocaine, cannabis, and alcohol to avoid; ECG every 1–2 years for carriers; quinidine in pregnancy.'
    },
    scn5aActionabilityDcm: {
      title: 'Dilated cardiomyopathy: adult actionability summary (AC138)',
      label: 'ClinGen · DCM actionability 2026',
      url: 'https://actionability.clinicalgenome.org/redmine/projects/actionability_release/genboree_ac/ui/stg2SummaryRpt?doc=AC138',
      type: 'Evidence summary',
      note: 'Version 3.0.4, June 2026; read as the structured report. SCN5A causes about 2% of DCM and is a high-risk gene for sudden death; ICD considered at LVEF above 35% with risk factors; ECG and echocardiogram every 1–2 years in cardiomyopathy; aggregate DCM-gene penetrance 35%.'
    },
    scn5aValidity: {
      title: 'ClinGen gene-disease validity: SCN5A',
      label: 'ClinGen · SCN5A validity',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:10593',
      type: 'Gene curation',
      note: 'Definitive for SCN5A-related cardiac rhythm disorder (2025) and dilated cardiomyopathy 1E (2026); Limited for arrhythmogenic right ventricular cardiomyopathy (2019); Disputed for congenital heart disease (2024). Read from the ClinGen validity download of October 22, 2026.'
    },
    scn5aRhythmCuration: {
      title: 'ClinGen gene-disease validity curation: SCN5A-related cardiac rhythm disorder',
      label: 'ClinGen · SCN5A rhythm disorder 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_9f832392-a92b-408d-8d1a-e2037905fab3-2025-10-08T040000.000Z',
      type: 'Gene curation',
      note: 'Evidence summary read. Lumps LQT3, Brugada syndrome, heart block, atrial conduction disease, sick sinus syndrome, familial atrial fibrillation, and familial ventricular fibrillation; single variants can cause mixed phenotypes with intrafamilial variability; rare autosomal recessive cases reported.'
    },
    scn5aHosseini: {
      title: 'Reappraisal of reported genes for sudden arrhythmic death: evidence-based evaluation of gene validity for Brugada syndrome',
      label: 'Hosseini et al. · Circulation 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6147087/',
      type: 'Gene curation study',
      note: 'Abstract read. Of 21 genes curated for Brugada syndrome, only SCN5A had definitive evidence.'
    },
    scn5aAdler: {
      title: 'An international, multicentered, evidence-based reappraisal of genes reported to cause congenital long QT syndrome',
      label: 'Adler et al. · Circulation 2020',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.119.043132',
      type: 'Gene curation study',
      note: 'Abstract read. KCNQ1, KCNH2, and SCN5A were the only genes definitive for typical LQTS.'
    },
    scn5aPriori: {
      title: 'Risk stratification in the long-QT syndrome',
      label: 'Priori et al. · NEJM 2003',
      url: 'https://doi.org/10.1056/NEJMoa022147',
      type: 'Family cohort study',
      note: 'Abstract read; arrest counts from the ClinGen summary. First cardiac event before age 40 years and before therapy in 42% of 55 LQT3 carriers; sex an independent predictor only in LQT3.'
    },
    scn5aGoldenberg: {
      title: 'Risk for life-threatening cardiac events in patients with genotype-confirmed long-QT syndrome and normal-range corrected QT intervals',
      label: 'Goldenberg et al. · JACC 2011',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3332533/',
      type: 'Registry cohort study',
      note: 'Abstract read. Cardiac arrest or sudden death to age 40 years in 4% with QTc ≤440 ms, 15% with prolonged QTc, 0.4% in genotype-negative relatives; LQT3 vs LQT2 HR 8.04 (P = .07) in the normal-QTc group.'
    },
    scn5aSchwartz2001: {
      title: 'Genotype-phenotype correlation in the long-QT syndrome: gene-specific triggers for life-threatening arrhythmias',
      label: 'Schwartz et al. · Circulation 2001',
      url: 'https://doi.org/10.1161/01.CIR.103.1.89',
      type: 'Registry cohort study',
      note: 'Abstract read. LQT3 events 39% at rest or sleep and 13% during exercise; on beta-blockers 50% of LQT3 patients free of recurrence, 17% died.'
    },
    scn5aWilde2016: {
      title: 'Clinical aspects of type 3 long-QT syndrome: an international multicenter study',
      label: 'Wilde et al. · Circulation 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5030177/',
      type: 'Registry cohort study',
      note: 'Abstract read. 391 LQT3 patients: 30% with a cardiac event from age 1 to 41 years; 19% higher risk per 10 ms of QTc up to 500 ms; beta-blockers reduced events 83% in women, not shown in men.'
    },
    scn5aMazzanti: {
      title: 'Interplay between genetic substrate, QTc duration, and arrhythmia risk in patients with long QT syndrome',
      label: 'Mazzanti et al. · JACC 2018',
      url: 'https://doi.org/10.1016/j.jacc.2018.01.078',
      type: 'Cohort study and risk model',
      note: 'Abstract read. Basis of the 1-2-3 LQTS risk calculator; LQT3 risk 157% higher than LQT1 at any QTc; only nadolol significantly reduced risk across genotypes against no therapy (HR 0.38, 95% CI 0.15–0.93).'
    },
    scn5aChen: {
      title: 'Brugada syndrome with SCN5A mutations exhibits more pronounced electrophysiological defects and more severe prognosis: a meta-analysis',
      label: 'Chen et al. · Clin Genet 2020',
      url: 'https://doi.org/10.1111/cge.13552',
      type: 'Meta-analysis',
      note: 'Abstract read. 17 studies, 1,780 Brugada patients: SCN5A variant and major arrhythmic events OR 2.24 (95% CI 1.02–4.90) in white and 1.82 (1.07–3.11) in Asian populations.'
    },
    scn5aGeneReviewsBrs: {
      title: 'Brugada syndrome',
      label: 'GeneReviews · Brugada syndrome 2022',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1517/',
      type: 'Clinical reference · revised August 2022',
      note: 'Summary only, read through Europe PMC (PMID 20301690): mean age of sudden death about 40 years, ICD and isoproterenol, perioperative ECG monitoring, ECG every 1–2 years for carriers, agents to avoid, and family evaluation. Full text not accessed.'
    },
    scn5aCredibleMeds: {
      title: 'CredibleMeds QTdrugs lists, including drugs to avoid in congenital long QT syndrome',
      label: 'CredibleMeds · QTdrugs lists',
      url: 'https://crediblemeds.org/',
      type: 'Drug safety database',
      note: 'Maintained list of drugs to avoid in congenital LQTS; applies to the LQT3 phenotype. Check the live list for each prescription.'
    },
    scn5aBrugadaDrugs: {
      title: 'Safe drug use and the Brugada syndrome',
      label: 'BrugadaDrugs.org',
      url: 'https://www.brugadadrugs.org/',
      type: 'Drug safety database',
      note: 'Home page read. Red list (drugs to avoid), orange list (preferably avoided), green and blue lists, and a printable patient letter; describes fever as a well-known trigger. Named in HRS 2013 and the 2022 genetic testing consensus. Check the live list for each prescription.'
    },
    scn5aAsatryan: {
      title: 'Promise and peril of a genotype-first approach to Mendelian cardiovascular disease',
      label: 'Asatryan et al. · J Am Heart Assoc 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11935662/',
      type: 'Narrative review',
      note: 'Full text read through Europe PMC. Summarizes Nauffal et al. (UK Biobank and TOPMed): QTc difference in carriers of rare potentially LQTS-associated variants, KCNQ1 30.0 ms, KCNH2 55.5 ms, SCN5A 9.2 ms (−1.0 to 19.4; P = 0.08). Primary paper not read.'
    },
    scn5aEscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. Section 6.1.1: ACE inhibitors, ARBs, MRAs, sacubitril/valsartan, and SGLT2 inhibitors contraindicated in pregnancy and changed before pregnancy; beta-blockers continued with close monitoring of fetal growth. Section 5.2.9: atenolol not recommended. Ivabradine is not named in the text read; it is cited to the commentary.'
    },
    scn5aEscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: ACE inhibitors, ARBs, ARNIs, MRAs, ivabradine, and SGLT2 inhibitors not recommended in pregnancy because of fetal risk (III C). Cited for ivabradine, which the guideline text read does not name.'
    },
    scn5aPregnancy: {
      title: 'Impact of beta-blocker therapy on pregnant women with long QT syndrome: a systematic review',
      label: 'Alrabadi et al. · Cureus 2024',
      url: 'https://doi.org/10.7759/cureus.71678',
      type: 'Systematic review of observational studies',
      note: 'Abstract read. Continuing beta-blockers through pregnancy and postpartum reduced maternal events in LQTS; fetal growth restriction was reported, most strongly with atenolol. Low-certainty evidence.'
    }
  }
};
