// TMEM43 record for the Aleron genetic reference. Heterozygous page built around the p.Ser358Leu founder variant.
// Women and men share most steps; the ICD step differs by sex and women add a pregnancy step.
export default {
  symbol: 'TMEM43',
  meta: {
    full: 'Transmembrane protein 43',
    sub: 'Arrhythmogenic cardiomyopathy',
    tags: 'ARVC ARVD5 arrhythmogenic right ventricular cardiomyopathy arrhythmogenic cardiomyopathy sudden cardiac death ventricular arrhythmia ICD Newfoundland p.Ser358Leu S358L heart'
  },
  genotype: 'Heterozygous p.Ser358Leu',
  summary: 'TMEM43 p.Ser358Leu causes fully penetrant arrhythmogenic right ventricular cardiomyopathy type 5, often with left ventricular involvement; sudden death can be the first event and causes most deaths in men (86 of 99), earlier and more often than in women. Other TMEM43 variants have little supporting evidence.',
  table: {
    caption: 'Cardiac risk with p.Ser358Leu',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'risk', label: 'Cumulative risk (%)' },
      { key: 'freq', label: 'Frequency in affected carriers (%)' }
    ],
    rows: [
      {
        id: 'clinical',
        name: 'Any clinical cardiac feature',
        women: { risk: '67% by age 50', freq: 'Not available' },
        men: { risk: '89% by age 50', freq: 'Not available' }
      },
      {
        id: 'death',
        name: 'Death without an ICD',
        women: { risk: '50% by age 71', freq: 'Not available' },
        men: { risk: '50% by age 39', freq: 'Not available' }
      },
      {
        id: 'scd',
        name: 'Sudden cardiac death',
        women: { risk: 'Not established', freq: '39%' },
        men: { risk: 'Not established', freq: '39%' }
      },
      {
        id: 'lv-enlargement',
        name: 'Left ventricular enlargement',
        women: { risk: 'Not available', freq: '36%' },
        men: { risk: 'Not available', freq: '52%' }
      },
      {
        id: 'ectopy',
        name: 'Frequent ventricular ectopy (200 or more PVCs per 24 h)',
        women: { risk: 'Not available', freq: '59%' },
        men: { risk: 'Not available', freq: '70%' }
      },
      {
        id: 'heart-failure',
        name: 'Heart failure',
        women: { risk: 'Not available', freq: '8%' },
        men: { risk: 'Not available', freq: '16%' }
      }
    ],
    note: 'Newfoundland families ascertained through affected members. Frequencies are shares of clinically affected family members: LV enlargement and ectopy on the first clinical test (mean age about 30–40 years), heart failure over follow-up. Sudden death: Spanish families (sexes pooled).'
  },
  riskDetails: {
    notes: [
      '15–24 multiplex Newfoundland families, ascertained through affected members; a carrier found by screening may do better.'
    ],
    sections: [
      {
        title: 'Any clinical cardiac feature',
        rows: [
          {
            label: 'Women',
            text: '3% by ages 11–20, 18% by 21–30, 38% by 31–40, 67% by 41–50, 80% by 51–60, 97% by 61–70, 100% by 71–80 years. Median onset 44 years (95% CI 39–48).'
          },
          {
            label: 'Men',
            text: '13% by ages 11–20, 39% by 21–30, 68% by 31–40, 89% by 41–50, 96% by 51–60, 100% by 61–70 years (by 63 years). Median onset 32 years (95% CI 28–35). Relative risk 2 against women (99% CI 1.2–3.3).'
          },
          {
            label: 'Definition',
            text: 'Age at first sign among carriers who became affected (60 men, 77 women); any feature includes 200 or more PVCs per 24 hours or mild LV enlargement, not only established ARVC.'
          },
          {
            label: 'First feature',
            text: 'Ventricular ectopy 44%, left ventricular enlargement 27%, VT 9%, QRS over 110 ms 9%, late potentials 7%, sudden cardiac death 2%, heart failure 2%.'
          }
        ],
        sources: [ 'tmem43Merner' ]
      },
      {
        title: 'Death without an ICD',
        rows: [
          {
            label: 'Women',
            text: '50% of high-risk women dead by 71 years (11 families; high-risk family members assigned by haplotype, events, or pedigree position, not all genotyped). Median survival 71 years affected against 83 years unaffected. Sudden death caused 10 of 24 deaths (42%).'
          },
          {
            label: 'Men',
            text: '50% of high-risk men dead by 39 years; relative risk of death 5.1 (95% CI 3–8.5) against high-risk women (Merner 2008: 6.8, 95% CI 4.3–10.9, affected men against affected women). Median survival 41 against 83 years. Sudden death caused 86 of 99 deaths (86%). With an ICD, 5-year mortality 0% against 28% in matched controls.'
          }
        ],
        sources: [ 'tmem43Hodgkinson2005', 'tmem43Merner' ]
      },
      {
        title: 'Sudden cardiac death',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 38.7% of 62 affected carriers in 3 Spanish families, more often men; no sex split reported.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 38.7% of 62 affected carriers in 3 Spanish families, more often men; no sex split reported.'
          }
        ],
        sources: [ 'tmem43Dominguez', 'tmem43Merner' ]
      },
      {
        title: 'Left ventricular enlargement',
        rows: [
          {
            label: 'Women',
            text: 'End-diastolic diameter above 2 SD on the first echocardiogram (mean age 39.6 years) in 27 of 76 affected (36%, calculated from counts; the source table prints 20%, a misprint, since its total of 62 of 143 (43.3%) requires 27) against 4 of 51 unaffected (8%). Sexes pooled: 43% of affected carriers in 412 subjects; 11% met dilated cardiomyopathy criteria. Spanish families: LVEF below 50% in 40%.'
          },
          {
            label: 'Men',
            text: '35 of 67 affected (52%) on the first echocardiogram (mean age 31.6 years) against 10 of 50 unaffected (20%). Sexes pooled: 43% of affected carriers in 412 subjects; 11% met dilated cardiomyopathy criteria. Spanish families: LVEF below 50% in 40%.'
          }
        ],
        sources: [ 'tmem43Merner', 'tmem43Hodgkinson2013', 'tmem43Dominguez' ]
      },
      {
        title: 'Frequent ventricular ectopy',
        rows: [
          { label: 'Women', text: '59% of affected women; 1 unaffected woman.' },
          { label: 'Men', text: '70% of affected men; no unaffected men. Appears early.' }
        ],
        sources: [ 'tmem43Merner', 'tmem43Hodgkinson2013' ]
      },
      {
        title: 'Heart failure',
        rows: [
          {
            label: 'Women',
            text: '7 of 87 affected (8%, calculated from counts), median age 73 years (95% CI 69–77); 1 unaffected woman at 79 years.'
          },
          {
            label: 'Men',
            text: '14 of 89 affected (16%, calculated from counts), median age 63 years (95% CI 41–84); no unaffected men. Relative risk 3.4 against women (95% CI 1.36–8.57).'
          }
        ],
        sources: [ 'tmem43Merner' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run cardiac tests and exercise limits here; refer ICD and pregnancy.',
      summary: 'Electrophysiology owns the diagnosis and ICD decision.',
      steps: [
        {
          title: 'Confirm the exact variant',
          decision: 'Risks and ICD practice come from p.Ser358Leu carriers only.',
          actions: [
            [
              'p.Ser358Leu (c.1073C>T)',
              'This plan applies. A founder allele in Newfoundland, Denmark, Germany, the UK, and the USA, and on separate haplotypes in Spanish families with the same severe phenotype.',
              [ 'tmem43James', 'tmem43Milting', 'tmem43Dominguez' ]
            ],
            [
              'Any other TMEM43 variant',
              'Ask clinical genetics what the classification rests on; evidence is limited, and p.Arg312Trp also occurs in controls. Do not apply p.Ser358Leu risks or ICD thresholds.',
              [ 'tmem43James', 'tmem43Haywood', 'tmem43Wilde' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation now',
          decision: 'Do not wait for symptoms; sudden death can be the first event.',
          actions: [
            [
              'At result',
              '12-lead ECG, 24-hour Holter with PVC count, and echocardiogram with left and right ventricular size and function.',
              [ 'tmem43Esc2023', 'tmem43Actionability' ]
            ],
            [
              'At baseline',
              'Cardiac MRI with late gadolinium enhancement (LGE) (ESC 2023, high-risk genes).',
              [ 'tmem43Esc2023' ]
            ],
            [
              'Reading the results',
              'Look for the TMEM43 pattern: R wave under 3 mm in V3, QRS widening toward intraventricular conduction delay or left bundle branch block, frequent ventricular ectopy, and left ventricular enlargement. Right precordial T-wave inversion and epsilon waves are rare; their absence does not exclude disease.',
              [ 'tmem43Duffett', 'tmem43Hodgkinson2013', 'tmem43Merner' ]
            ]
          ]
        },
        {
          title: 'Repeat the evaluation for life',
          decision: 'Onset ranges from the teens to the seventies.',
          actions: [
            [
              'Baseline normal',
              'ECG, 24-hour Holter, and echocardiogram every 1–2 years (ESC 2023); HRS 2019: clinical evaluation every 1–3 years from age 10–12 years (class I, B-NR). Holter is the most useful single test.',
              [ 'tmem43Esc2023', 'tmem43Hrs2019', 'tmem43Hodgkinson2013' ]
            ],
            [
              'Ongoing',
              'Continue into old age: penetrance reaches 100% only by 76 years.',
              [ 'tmem43Merner' ]
            ],
            [
              'New palpitations, presyncope, or a new abnormality',
              'Send to electrophysiology now.',
              [ 'tmem43Esc2023', 'tmem43Hodgkinson2016' ]
            ]
          ]
        },
        {
          title: 'Set exercise and medicine limits',
          decision: 'Applies to carriers with normal tests too.',
          actions: [
            [
              'All carriers, including phenotype-negative',
              'No competitive sport or high-intensity or endurance exercise (ESC 2023 class III, level C; TMEM43 is an exception to its permissive advice). Exercise of 9.0 MET-hours per day or more: adjusted HR 9.1 (95% CI 3.3–24.6) for a first appropriate ICD shock in 80 carriers.',
              [ 'tmem43Esc2023', 'tmem43Paulin' ]
            ],
            [
              'Activity to recommend',
              'Regular low- to moderate-intensity exercise (class I, level C); up to 150 minutes a week of mild to moderate activity is safe in phenotype-negative carriers.',
              [ 'tmem43Esc2023' ]
            ],
            [
              'Medicines',
              'No beta-blocker or antiarrhythmic for the genotype alone. Beta-blockers once there is ventricular ectopy, NSVT, or VT (ESC 2023 class I, level C).',
              [ 'tmem43Actionability', 'tmem43Esc2023' ]
            ]
          ]
        },
        {
          title: 'Refer for the ICD decision',
          decision: 'Risk is lower and later than in men but still high.',
          actions: [
            [
              'At result',
              'Refer to an electrophysiologist with inherited cardiomyopathy expertise. Newfoundland offers primary-prevention ICDs from age 30 years: in 68 women with ICDs (median implant age 43 years; 66 primary prevention), survival with a primary-prevention ICD beat matched controls (relative risk 3.6, 95% CI 1.3–9.5).',
              [ 'tmem43Hodgkinson2016' ]
            ],
            [
              'Guideline position',
              'ESC 2023: high-risk genotype (annual SCD rate 5–10%); a woman is high risk with LVEF below 45%, NSVT, LGE on CMR, or more than 200 ventricular ectopic beats per 24 hours. ICD with LVEF above 35% plus these (class IIa, level C) applies once DCM or NDLVC is present.',
              [ 'tmem43Esc2023' ]
            ],
            [
              'Inherited cardiac disease clinic',
              'Assess against ARVC criteria (the variant alone does not establish ARVC) and weigh device harms: 20–24% of ARVC ICD recipients have a complication and 19% inappropriate shocks.',
              [ 'tmem43Actionability', 'tmem43Esc2023' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask at the first visit; refer before conception.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for modified WHO risk assessment (at minimum ECG, echocardiogram, exercise test), counseling on 50% transmission, and review of every medicine (class I, level C each). Offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025). On heart failure drugs, with cardiology, stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'tmem43Esc2023', 'tmem43EscPregnancy2025', 'tmem43EscPregnancyReview' ]
            ],
            [
              'Pregnant with VT or LV dysfunction',
              'Pregnancy heart team at an expert centre. Avoid gadolinium.',
              [ 'tmem43Esc2023', 'tmem43EscPregnancy2025' ]
            ],
            [
              'Contraception',
              'Counsel on safe contraception (class I, level C); levonorgestrel implants or intrauterine devices are safest.',
              [ 'tmem43Esc2023' ]
            ]
          ]
        },
        {
          title: 'Act on triggers and test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope, or palpitations with presyncope',
              'Urgent electrophysiology review (arrhythmic syncope: ICD class IIa in definite ARVC, ESC 2022).',
              [ 'tmem43Esc2022' ]
            ],
            [
              'Cardiac arrest or sustained VT',
              'Emergency care; ICD recommended after cardiac arrest or unstable ventricular arrhythmia (ESC 2023 class I, level A).',
              [ 'tmem43Esc2023' ]
            ],
            [
              'NSVT, rising PVC count, LVEF below 45%, or LGE on CMR',
              'Bring electrophysiology review forward (ESC 2023 SCD predictors).',
              [ 'tmem43Esc2023' ]
            ],
            [
              'LVEF 35% or less, or heart failure symptoms',
              'Refer to heart failure cardiology; consider an ICD with symptomatic heart failure and LVEF 35% or less after 3 months of treatment (ESC 2023 class IIa, level A).',
              [ 'tmem43Esc2023' ]
            ],
            [
              'Clinical genetics',
              'Offer cascade testing with counseling to adult first-degree relatives (class I, level B) and children (class IIa, level B), ideally in early childhood so exercise choices follow the result. Each child has a 50% chance. Relatives testing negative without phenotype can be discharged (class I, level C).',
              [ 'tmem43Esc2023', 'tmem43Paulin' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run cardiac tests and exercise limits here; refer ICD at result.',
      summary: 'Electrophysiology owns the diagnosis and ICD decision.',
      steps: [
        {
          title: 'Confirm the exact variant',
          decision: 'Risks and ICD practice come from p.Ser358Leu carriers only.',
          actions: [
            [
              'p.Ser358Leu (c.1073C>T)',
              'This plan applies. A founder allele in Newfoundland, Denmark, Germany, the UK, and the USA, and on separate haplotypes in Spanish families with the same severe phenotype.',
              [ 'tmem43James', 'tmem43Milting', 'tmem43Dominguez' ]
            ],
            [
              'Any other TMEM43 variant',
              'Ask clinical genetics what the classification rests on; evidence is limited, and p.Arg312Trp also occurs in controls. Do not apply p.Ser358Leu risks or ICD thresholds.',
              [ 'tmem43James', 'tmem43Haywood', 'tmem43Wilde' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation now',
          decision: 'Do not wait for symptoms; sudden death can be the first event.',
          actions: [
            [
              'At result',
              '12-lead ECG, 24-hour Holter with PVC count, and echocardiogram with left and right ventricular size and function.',
              [ 'tmem43Esc2023', 'tmem43Actionability' ]
            ],
            [
              'At baseline',
              'Cardiac MRI with late gadolinium enhancement (LGE) (ESC 2023, high-risk genes).',
              [ 'tmem43Esc2023' ]
            ],
            [
              'Reading the results',
              'Look for the TMEM43 pattern: R wave under 3 mm in V3, QRS widening toward intraventricular conduction delay or left bundle branch block, frequent ventricular ectopy, and left ventricular enlargement. Right precordial T-wave inversion and epsilon waves are rare; their absence does not exclude disease.',
              [ 'tmem43Duffett', 'tmem43Hodgkinson2013', 'tmem43Merner' ]
            ]
          ]
        },
        {
          title: 'Repeat the evaluation for life',
          decision: 'Onset ranges from the teens to the seventies.',
          actions: [
            [
              'Baseline normal',
              'ECG, 24-hour Holter, and echocardiogram every 1–2 years (ESC 2023); HRS 2019: clinical evaluation every 1–3 years from age 10–12 years (class I, B-NR). Holter is the most useful single test.',
              [ 'tmem43Esc2023', 'tmem43Hrs2019', 'tmem43Hodgkinson2013' ]
            ],
            [
              'Ongoing',
              'Continue into old age: penetrance reaches 100% only by 63 years.',
              [ 'tmem43Merner' ]
            ],
            [
              'New palpitations, presyncope, or a new abnormality',
              'Send to electrophysiology now.',
              [ 'tmem43Esc2023', 'tmem43Hodgkinson2016' ]
            ]
          ]
        },
        {
          title: 'Set exercise and medicine limits',
          decision: 'Applies to carriers with normal tests too.',
          actions: [
            [
              'All carriers, including phenotype-negative',
              'No competitive sport or high-intensity or endurance exercise (ESC 2023 class III, level C; TMEM43 is an exception to its permissive advice). Exercise of 9.0 MET-hours per day or more: adjusted HR 9.1 (95% CI 3.3–24.6) for a first appropriate ICD shock in 80 carriers.',
              [ 'tmem43Esc2023', 'tmem43Paulin' ]
            ],
            [
              'Activity to recommend',
              'Regular low- to moderate-intensity exercise (class I, level C); up to 150 minutes a week of mild to moderate activity is safe in phenotype-negative carriers.',
              [ 'tmem43Esc2023' ]
            ],
            [
              'Medicines',
              'No beta-blocker or antiarrhythmic for the genotype alone. Beta-blockers once there is ventricular ectopy, NSVT, or VT (ESC 2023 class I, level C).',
              [ 'tmem43Actionability', 'tmem43Esc2023' ]
            ]
          ]
        },
        {
          title: 'Refer for the ICD decision',
          decision: 'Refer at result, before any abnormal test.',
          actions: [
            [
              'At result',
              'Refer to an electrophysiologist with inherited cardiomyopathy expertise. Newfoundland offers primary-prevention ICDs to postpubertal male carriers whatever the phenotype: in 80 men with ICDs (median implant age 31 years; 61 primary prevention), survival beat matched controls (relative risk 9.3, 95% CI 3.3–26, for primary prevention). A 2026 expert review recommends a prophylactic ICD after age 18 years.',
              [ 'tmem43Hodgkinson2016', 'tmem43Gasperetti' ]
            ],
            [
              'Guideline position',
              'ESC 2023: high-risk genotype, annual SCD rate 5–10%, male sex itself a predictor. Its ICD recommendation with LVEF above 35% plus risk factors (class IIa, level C) applies once DCM or NDLVC is present; for a phenotype-negative man, decide with the patient.',
              [ 'tmem43Esc2023' ]
            ],
            [
              'Inherited cardiac disease clinic',
              'Assess against ARVC criteria (the variant alone does not establish ARVC) and weigh device harms: 20–24% of ARVC ICD recipients have a complication and 19% inappropriate shocks.',
              [ 'tmem43Actionability', 'tmem43Esc2023' ]
            ]
          ]
        },
        {
          title: 'Act on triggers and test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope, or palpitations with presyncope',
              'Urgent electrophysiology review (arrhythmic syncope: ICD class IIa in definite ARVC, ESC 2022).',
              [ 'tmem43Esc2022' ]
            ],
            [
              'Cardiac arrest or sustained VT',
              'Emergency care; ICD recommended after cardiac arrest or unstable ventricular arrhythmia (ESC 2023 class I, level A).',
              [ 'tmem43Esc2023' ]
            ],
            [
              'NSVT, rising PVC count, LVEF below 45%, or LGE on CMR',
              'Bring electrophysiology review forward (ESC 2023 SCD predictors). In men with ICDs, 1,000 or more PVCs per 24 hours was the only independent predictor of ICD discharge.',
              [ 'tmem43Esc2023', 'tmem43Hodgkinson2016' ]
            ],
            [
              'LVEF 35% or less, or heart failure symptoms',
              'Refer to heart failure cardiology; consider an ICD with symptomatic heart failure and LVEF 35% or less after 3 months of treatment (ESC 2023 class IIa, level A).',
              [ 'tmem43Esc2023' ]
            ],
            [
              'Clinical genetics',
              'Offer cascade testing with counseling to adult first-degree relatives (class I, level B) and children (class IIa, level B), ideally in early childhood so exercise choices follow the result. Each child has a 50% chance. Relatives testing negative without phenotype can be discharged (class I, level C).',
              [ 'tmem43Esc2023', 'tmem43Paulin' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'With an ICD or ARVC diagnosis, electrophysiology sets the review schedule; align recall dates and exercise advice with theirs.',
  details: [
    {
      title: 'Severity',
      text: 'ICD discharges for VT or VF at 240 beats per minute or faster tracked the death rate of controls, so they can reasonably be read as aborted deaths.',
      sources: [ 'tmem43Hodgkinson2005', 'tmem43Hodgkinson2016' ]
    },
    {
      title: 'How this subtype differs from desmosomal ARVC',
      text: 'Over about 20 years of ECGs in 68 patients, the commonest finding was an R wave under 3 mm in V3, followed in 62% by intraventricular conduction delay or left bundle branch block, earlier in men. Terminal activation duration of 55 ms or more in 63% of men and 36% of women.',
      sources: [ 'tmem43Duffett', 'tmem43Hodgkinson2013', 'tmem43Merner' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for arrhythmogenic right ventricular dysplasia 5 (autosomal dominant, 2018); adult actionability moderate (2020).',
      sources: [ 'tmem43ClinGen', 'tmem43James', 'tmem43Actionability' ]
    },
    {
      title: 'Exercise',
      text: 'Carriers exercising 9.0 MET-hours per day or more had a first appropriate ICD shock at median 35.8 years, against 58.5 years with moderate activity. Spanish women: vigorous exercise trended to more ventricular arrhythmias (P = .053).',
      sources: [ 'tmem43Paulin', 'tmem43Dominguez' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Beta-blockers for ventricular ectopy, NSVT, or VT; amiodarone or added flecainide if they fail; catheter ablation for incessant VT or repeated ICD therapies (ESC 2023, class I to IIa, level C). Ablation reduces VT burden but does not prevent sudden death.',
      sources: [ 'tmem43Esc2023' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic pathway is described; the disease is autosomal dominant. Refer to an inherited cardiac disease centre, apply at least the surveillance and ICD assessment above, and offer testing along both parental lines.',
    sources: [ 'tmem43ClinGen', 'tmem43James' ]
  },
  notes: [
    'Guideline content follows the 2023 ESC cardiomyopathy guideline and the 2022 ESC ventricular arrhythmia guideline, both read in full as publisher PDFs with class and level recorded. The 2019 HRS expert consensus on arrhythmogenic cardiomyopathy was read as the accepted manuscript hosted by LAHRS: first-degree relatives evaluated every 1–3 years from age 10–12 years (class I, B-NR); its TMEM43 section cites the Newfoundland ICD survival benefit without a sex-specific ICD recommendation. The GeneReviews ARVC overview was not accessible.',
    'ICD practice differs. Newfoundland data support primary-prevention ICDs in postpubertal men and in women from age 30 years regardless of phenotype; ESC 2023 frames TMEM43 as a high-risk genotype with sex-specific predictors and leaves the phenotype-negative carrier to shared decision-making. These are shown side by side, not combined.',
    'Risk figures come from families ascertained through affected members and from studies read mostly as abstracts (the Merner 2008 paper was read in full). Figures are cumulative from birth or observed proportions, not remaining risk at the patient’s current age. Three percentages were calculated from reported counts, as labeled.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tmem43Esc2023', 'tmem43Esc2022', 'tmem43Gasperetti', 'tmem43Hodgkinson2016' ],
  sources: {
    tmem43Esc2023: {
      title: '2023 ESC Guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Read in full (PDF). Table 21: TMEM43 annual SCD rate 5–10%, predictors male sex, or in women any of LVEF <45%, NSVT, LGE, >200 VE per 24 h. Recommendation Tables 24 and 26 (ICD in DCM and NDLVC, IIa C with high-risk genotype and risk factors), 29 (ICD in ARVC, I A secondary prevention), 28 (beta-blocker I C), 31 (high-intensity exercise not recommended with TMEM43 variants, III C; moderate activity I C), 8 (cascade testing I B adults, IIa B children), 14 (discharge of noncarrier relatives I C), 32 (pre-pregnancy counseling I C). Section 7.4.2: relatives at risk of ARVC evaluated every 1–2 years with ECG, echo, and Holter, CMR at baseline; section 7.2.2: CMR in carriers of high-risk genes including TMEM43.'
    },
    tmem43Esc2022: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC 2022 · Ventricular arrhythmia guideline',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Read in full (PDF). Section 7.1.3.2: ICD should be considered in definite ARVC with arrhythmic syncope (IIa); avoidance of high-intensity exercise may be considered in ARVC variant carriers without phenotype (IIb); ECG and echocardiogram in first-degree relatives (I C).'
    },
    tmem43Gasperetti: {
      title: 'Arrhythmogenic right ventricular cardiomyopathy',
      label: 'Gasperetti et al. · Eur Heart J 2026',
      url: 'https://academic.oup.com/eurheartj/advance-article/doi/10.1093/eurheartj/ehag297/8702771',
      type: 'Expert review',
      note: 'Partly read. Recommends a prophylactic ICD for male TMEM43 c.1073C>T carriers after age 18 years regardless of phenotype; first-degree relatives screened with ECG, Holter, and imaging from age 10–12 years every 1–3 years.'
    },
    tmem43Hrs2019: {
      title: '2019 HRS expert consensus statement on evaluation, risk stratification, and management of arrhythmogenic cardiomyopathy',
      label: 'Towbin et al. · HRS 2019',
      url: 'https://lahrs.org/wp_lahrs/wp-content/uploads/2019/06/2019-HRS-Expert-Consensus-Statrment-on-Evaluation-Risk-Stratification-and-Management-of-Arrythmogenic-Cardiomiopathy.pdf',
      type: 'US expert consensus',
      note: 'Heart Rhythm 2019, doi 10.1016/j.hrthm.2019.05.007; accepted manuscript read in full. Section 3.9.1.3: first-degree relatives undergo clinical evaluation every 1–3 years starting at 10–12 years of age (I, B-NR). Section 3.8.7.3.4: TMEM43 p.S358L founder variant, LV enlargement in 43%, ICD survival benefit.'
    },
    tmem43Merner: {
      title: 'Arrhythmogenic right ventricular cardiomyopathy type 5 is a fully penetrant, lethal arrhythmic disorder caused by a missense mutation in the TMEM43 gene',
      label: 'Merner et al. · Am J Hum Genet 2008',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2427209/',
      type: 'Family cohort and gene discovery',
      note: '15 Newfoundland families, 257 affected and 151 unaffected subjects: age-specific penetrance by sex, survival, cause of death, LV enlargement, ectopy, and heart failure. Table 4 prints 20% for 27 of 76 affected women with LV enlargement.'
    },
    tmem43Hodgkinson2005: {
      title: 'The impact of implantable cardioverter-defibrillator therapy on survival in autosomal-dominant arrhythmogenic right ventricular cardiomyopathy (ARVD5)',
      label: 'Hodgkinson et al. · J Am Coll Cardiol 2005',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3133766/',
      type: 'Matched cohort study',
      note: 'Abstract read. 50% of high-risk men dead by age 39 years and women by 71 years; relative risk of death 5.1 for men; 5-year mortality 0% with ICD versus 28% in controls.'
    },
    tmem43Hodgkinson2013: {
      title: 'The natural history of a genetic subtype of arrhythmogenic right ventricular cardiomyopathy caused by a p.S358L mutation in TMEM43',
      label: 'Hodgkinson et al. · Clin Genet 2013',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22725725/',
      type: 'Family cohort',
      note: 'Abstract read. 412 subjects: poor R-wave progression the commonest ECG finding, LV enlargement in 43% of affected, 11% meeting DCM criteria, Holter ectopy early and most useful; no test rules out the diagnosis.'
    },
    tmem43Hodgkinson2016: {
      title: 'Long-term clinical outcome of arrhythmogenic right ventricular cardiomyopathy in individuals with a p.S358L mutation in TMEM43 following implantable cardioverter defibrillator therapy',
      label: 'Hodgkinson et al. · Circ Arrhythm Electrophysiol 2016',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26966288/',
      type: 'Matched cohort study',
      note: 'Abstract read. 148 carriers with ICDs versus matched controls, median follow-up 8.5 years: relative risk 9.3 (primary prevention) and 9.7 (secondary) in men, 3.6 in women; 1,000 or more PVCs per 24 hours predicted ICD discharge in men; ICD indicated for primary prevention in postpubertal men and women aged 30 years or older.'
    },
    tmem43Dominguez: {
      title: 'Clinical characteristics and determinants of the phenotype in TMEM43 arrhythmogenic right ventricular cardiomyopathy type 5',
      label: 'Dominguez et al. · Heart Rhythm 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32062046/',
      type: 'Family cohort',
      note: 'Abstract read. 62 affected carriers in 3 Spanish families on non-Newfoundland haplotypes: sudden death in 38.7%, higher in men; LVEF below 50% in 40%; low R wave in V3.'
    },
    tmem43Paulin: {
      title: 'Exercise and arrhythmic risk in TMEM43 p.S358L arrhythmogenic right ventricular cardiomyopathy',
      label: 'Paulin et al. · Heart Rhythm 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32120009/',
      type: 'Prospective registry analysis',
      note: 'Abstract read. 80 carriers with primary-prevention ICDs: 9.0 MET-hours per day or more associated with an adjusted 9.1-fold hazard of first appropriate ICD discharge; authors suggest genetic testing in early childhood to guide exercise.'
    },
    tmem43Duffett: {
      title: 'Features of the electrocardiogram in TMEM43 p.S358L arrhythmogenic cardiomyopathy',
      label: 'Duffett et al. · Heart Rhythm 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/40120924/',
      type: 'Retrospective cohort',
      note: 'Abstract read. 634 ECGs from 68 patients over about 20 years: R wave under 3 mm in V3 commonest, then intraventricular conduction delay or LBBB in 62%; repolarization criteria and epsilon waves rare.'
    },
    tmem43Milting: {
      title: 'The TMEM43 Newfoundland mutation p.S358L causing ARVC-5 was imported from Europe and increases the stiffness of the cell nucleus',
      label: 'Milting et al. · Eur Heart J 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/24598986/',
      type: 'Family and haplotype study',
      note: 'Abstract read. German family shares the Newfoundland, US, and Danish haplotype; the founder variant is of European origin.'
    },
    tmem43Haywood: {
      title: 'Recurrent missense mutations in TMEM43 (ARVD5) due to founder effects cause arrhythmogenic cardiomyopathies in the UK and Canada',
      label: 'Haywood et al. · Eur Heart J 2013',
      url: 'https://pubmed.ncbi.nlm.nih.gov/23161701/',
      type: 'Sequencing and family study',
      note: 'Abstract read. p.Arg312Trp proposed as a founder variant but found in 3 of 378 controls; other missense variants of uncertain significance.'
    },
    tmem43James: {
      title: 'International evidence based reappraisal of genes associated with arrhythmogenic right ventricular cardiomyopathy using the Clinical Genome Resource framework',
      label: 'James et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205996/',
      type: 'ClinGen gene curation',
      note: 'TMEM43 definitive for ARVC; p.Ser358Leu founder in Newfoundland, Denmark, Germany, and other populations; evidence for other TMEM43 variants limited.'
    },
    tmem43Wilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'TMEM43 p.Ser358Leu is relevant where a founder effect exists; other pathogenic TMEM43 variants causing arrhythmogenic cardiomyopathy are rare.'
    },
    tmem43EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. Section 6.1.1: ACE inhibitors, ARBs, MRAs, sacubitril/valsartan, and SGLT2 inhibitors contraindicated in pregnancy and changed before pregnancy; beta-blockers continued with close monitoring of fetal growth. Section 5.2.9: atenolol not recommended. Ivabradine is not named in the text read; it is cited to the commentary.'
    },
    tmem43EscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: ACE inhibitors, ARBs, ARNIs, MRAs, ivabradine, and SGLT2 inhibitors not recommended in pregnancy because of fetal risk (III C). Cited for ivabradine, which the guideline text read does not name.'
    },
    tmem43ClinGen: {
      title: 'TMEM43 gene curation summary',
      label: 'ClinGen · TMEM43',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:28472',
      type: 'Curated gene resource',
      note: 'Definitive, autosomal dominant, for arrhythmogenic right ventricular dysplasia 5 (ARVC GCEP, October 2018); adult actionability moderate, pediatric strong (March 2020).'
    },
    tmem43Actionability: {
      title: 'Arrhythmogenic right ventricular cardiomyopathy: adult actionability report AC039',
      label: 'ClinGen Actionability · ARVC AC039',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC039',
      type: 'Curated actionability report',
      note: 'Read through the ClinGen actionability data service. Variant carriers referred for phenotyping with ECG and imaging and serial screening; a variant alone is not an ARVC diagnosis; beta-blockers and antiarrhythmics not recommended in healthy carriers; ICD complications 20–24%, inappropriate shocks 19%; penetrance 100% by ages 63 and 76 years in p.Ser358Leu men and women.'
    }
  }
};
