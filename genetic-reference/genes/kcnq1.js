// KCNQ1 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page: long QT syndrome type 1.
export default {
  symbol: 'KCNQ1',
  meta: {
    full: 'Potassium voltage-gated channel subfamily Q member 1',
    sub: 'Long QT syndrome type 1',
    tags: 'LQTS LQT1 long QT syndrome QTc arrhythmia sudden cardiac death syncope Jervell Lange-Nielsen deafness short QT channelopathy'
  },
  genotype: 'Heterozygous',
  summary: 'KCNQ1 loss of function causes long QT syndrome type 1 (LQT1), with arrhythmias triggered mainly by exertion, swimming, and emotional stress. Risk follows the QTc and syncope history, and beta-blockers work especially well.',
  table: {
    caption: 'Arrhythmia risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 40 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'first-event',
        name: 'First cardiac event (syncope, cardiac arrest, or sudden death)',
        women: { risk: '30%', odds: 'Not established' },
        men: { risk: '30%', odds: 'Not established' }
      },
      {
        id: 'arrest',
        name: 'Cardiac arrest or sudden death',
        women: { risk: '10%', odds: 'Not established' },
        men: { risk: '10%', odds: 'Not established' }
      },
      {
        id: 'arrest-normal-qtc',
        name: 'Cardiac arrest or sudden death, QTc 440 ms or less',
        women: { risk: '4%', odds: 'Not established' },
        men: { risk: '4%', odds: 'Not established' }
      },
      {
        id: 'qt-drug',
        name: 'Cardiac arrest on a QT-prolonging drug, before beta-blockers',
        women: { risk: 'Not available', odds: '12.0', preliminary: true },
        men: { risk: 'Not available', odds: '12.0', preliminary: true }
      }
    ],
    note: 'Referral cohorts; all rows pool both sexes, and Evidence gives first-event findings by sex. First-event and arrest rows count events before therapy (Priori 2003); the normal-QTc row includes treated follow-up (Goldenberg 2011). Panel-detected carriers are likely lower risk. Normal-QTc row pools KCNQ1, KCNH2, and SCN5A. OR: drug-exposed against unexposed, unadjusted. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'No genotype-first event rate exists; for carriers found on a panel without symptoms, see Unselected carriers below.'
    ],
    sections: [
      {
        title: 'First cardiac event (syncope, cardiac arrest, or sudden death)',
        rows: [
          {
            label: 'Women',
            text: '30% of 386 KCNQ1 carriers (sexes pooled; from a 647-patient, 193-family cohort) before age 40 years and before therapy (KCNH2 46%, SCN5A 42%); no CI reported. QTc independently predicted events; sex did not. In 670 symptomatic patients, 62% of LQT1 events occurred during exercise and 3% at rest or sleep. Girls had less than half the risk of boys for cardiac arrest or sudden death to age 13 years; risk was similar after adolescence (HR 0.89; 1,051 patients). QTc 500 ms or more raised risk more in women than in men, and cytoplasmic-loop missense variants raised it 2.7-fold in women only. No sex-specific cumulative risk.'
          },
          {
            label: 'Men',
            text: '30% of 386 KCNQ1 carriers (sexes pooled; from a 647-patient, 193-family cohort) before age 40 years and before therapy (KCNH2 46%, SCN5A 42%); no CI reported. QTc independently predicted events; sex did not. In 670 symptomatic patients, 62% of LQT1 events occurred during exercise and 3% at rest or sleep. Boys had more than twice the risk of girls for cardiac arrest or sudden death to age 13 years; risk was similar after adolescence (HR 0.89; 1,051 patients). QTc 500 ms or more raised risk less in men than in women, and cytoplasmic-loop missense variants did not raise it significantly in men. No sex-specific cumulative risk.'
          },
          {
            label: 'QTc and penetrance',
            text: 'About 36% of carriers have a normal baseline QTc (KCNH2 19%, SCN5A 10%). 5-year life-threatening event risk rises 15% per 10 ms of QTc and is 130% and 157% higher in LQT2 and LQT3 than in LQT1 at any QTc (1,710 patients).'
          }
        ],
        sources: [ 'kcnq1Priori', 'kcnq1Schwartz2001', 'kcnq1Costa', 'kcnq1Actionability', 'kcnq1Mazzanti' ]
      },
      {
        title: 'Cardiac arrest or sudden death',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 37 of 386 carriers (10%), against 20% for KCNH2 and 16% for SCN5A. Registry mortality, including treated patients: 2% from birth to age 18 years and 5% from 19 to 40 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 37 of 386 carriers (10%), against 20% for KCNH2 and 16% for SCN5A. Registry mortality, including treated patients: 2% from birth to age 18 years and 5% from 19 to 40 years.'
          },
          {
            label: 'On treatment',
            text: 'On beta-blockers, 81% of symptomatic LQT1 patients stayed recurrence-free and 4% died (LQT2 59% and 4%; LQT3 50% and 17%). Over a median 10 years, 12 of 216 treated LQT1 patients (5.5%) had cardiac arrest or sudden death; 11 of the 12 were nonadherent, on a QT-prolonging drug, or both.'
          }
        ],
        sources: [ 'kcnq1Actionability', 'kcnq1Priori', 'kcnq1Schwartz2001', 'kcnq1Vincent' ]
      },
      {
        title: 'Cardiac arrest or sudden death with QTc 440 ms or less',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 4% from birth to age 40 years, against 15% with prolonged QTc and 0.4% in genotype-negative relatives (3,386 people, 7 registries; KCNQ1, KCNH2, and SCN5A pooled). At normal QTc, LQT1 carried higher risk than LQT2 (HR 9.88), and transmembrane missense variants raised risk (HR 6.32).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 4% from birth to age 40 years, against 15% with prolonged QTc and 0.4% in genotype-negative relatives (3,386 people, 7 registries; KCNQ1, KCNH2, and SCN5A pooled). At normal QTc, LQT1 carried higher risk than LQT2 (HR 9.88), and transmembrane missense variants raised risk (HR 6.32).'
          }
        ],
        sources: [ 'kcnq1Goldenberg', 'kcnq1Actionability' ]
      },
      {
        title: 'Cardiac arrest while taking a QT-prolonging drug',
        rows: [
          {
            label: 'Women',
            text: 'Before beta-blockers, sexes pooled: 9 of 17 drug users (53%; 95% CI 28–77%) against 17 of 199 nonusers (8.5%; 95% CI 5–13%); unadjusted OR 12.0 (95% CI 4.1–35.3). Window is the pre-treatment period, not a fixed age. Preliminary: 17 exposed patients.'
          },
          {
            label: 'Men',
            text: 'Before beta-blockers, sexes pooled: 9 of 17 drug users (53%; 95% CI 28–77%) against 17 of 199 nonusers (8.5%; 95% CI 5–13%); unadjusted OR 12.0 (95% CI 4.1–35.3). Window is the pre-treatment period, not a fixed age. Preliminary: 17 exposed patients.'
          }
        ],
        sources: [ 'kcnq1Vincent', 'kcnq1Actionability' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run ECG, electrolytes, and drug safety here; refer treatment decisions.',
      summary: 'Beta-blocker through the arrhythmia clinic, QT-safe prescribing, and exertion and swimming precautions.',
      steps: [
        {
          title: 'Confirm the result, measure the QTc',
          decision: 'A pathogenic variant diagnoses LQTS even with a normal QTc.',
          actions: [
            [
              'Short QT syndrome on the report, or a gain-of-function variant',
              'Different disease: refer to an inherited arrhythmia specialist for ICD risk assessment and, in some patients, hydroquinidine.',
              [ 'kcnq1Wilde', 'kcnq1Sqts' ]
            ],
            [
              'At result',
              'Obtain a 12-lead ECG with the QTc measured by hand (Bazett), repeated on a second ECG. ESC 2022 diagnoses LQTS at 480 ms or more on repeated ECGs; HRS 2013 at 500 ms or more.',
              [ 'kcnq1Wang', 'kcnq1Hrs2013', 'kcnq1Balestra' ]
            ],
            [
              'At result',
              'Check potassium, magnesium, and calcium and correct any deficit. Exclude QT-prolonging drugs as a cause of a long QTc.',
              [ 'kcnq1Actionability', 'kcnq1Balestra' ]
            ],
            [
              'Same visit',
              'Order a 24-hour Holter, 12-lead if available. Leave exercise testing to the clinic; no epinephrine challenge.',
              [ 'kcnq1Wilde', 'kcnq1Balestra', 'kcnq1Esc2022' ]
            ],
            [
              'Syncope, seizure, collapse with palpitations, or QTc 500 ms or more',
              'Refer urgently to an inherited arrhythmia clinic. Untreated LQTS with syncope carries about a 5% yearly risk of sudden death.',
              [ 'kcnq1Actionability' ]
            ]
          ]
        },
        {
          title: 'Make every prescription QT-safe',
          decision: 'Flag LQTS in the chart; review medications at every visit.',
          actions: [
            [
              'Every new prescription',
              'Check the CredibleMeds list of drugs to avoid in congenital LQTS and choose an alternative (class I).',
              [ 'kcnq1CredibleMeds', 'kcnq1Balestra', 'kcnq1Hrs2013' ]
            ],
            [
              'Diuretics, vomiting, diarrhea, or restrictive diets',
              'Avoid potassium- and magnesium-depleting drugs; correct losses promptly.',
              [ 'kcnq1Actionability', 'kcnq1Hrs2013' ]
            ],
            [
              'Surgery, endoscopy, dental work, or delivery',
              'Warn the team: ECG monitoring, no epinephrine with local anesthetic, QT-safe antiemetics.',
              [ 'kcnq1Actionability' ]
            ]
          ]
        },
        {
          title: 'Counsel on LQT1 triggers',
          decision: 'Exertion and swimming drive most LQT1 events.',
          actions: [
            [
              'At diagnosis',
              'No swimming, diving, or strenuous exertion until the arrhythmia clinic has reviewed treatment. Some treated patients swim with supervision and a poolside automated external defibrillator.',
              [ 'kcnq1Actionability', 'kcnq1Schwartz2001', 'kcnq1Wilde' ]
            ],
            [
              'Competitive sport',
              'Expert risk evaluation first (HRS 2013 class I). European sports guidance (ESC 2020) individualizes sport for carriers with QTc below 480 ms (class IIa), and advises against high-intensity sport, recreational or competitive, above that value in genotype-confirmed LQTS, even on a beta-blocker, or after cardiac arrest or arrhythmic syncope.',
              [ 'kcnq1Hrs2013', 'kcnq1Balestra' ]
            ]
          ]
        },
        {
          title: 'Refer to start a nonselective beta-blocker',
          decision: 'The arrhythmia clinic chooses drug and dose; reinforce adherence here.',
          actions: [
            [
              'QTc prolonged, or any symptom',
              'Nadolol or propranolol (ESC 2022 class I; HRS 2013 class I at QTc 470 ms or more). Only nadolol significantly reduced life-threatening events across all genotypes (HR 0.38; 1,710 patients).',
              [ 'kcnq1Wang', 'kcnq1Hrs2013', 'kcnq1Mazzanti' ]
            ],
            [
              'QTc normal',
              'Consider a beta-blocker (ESC 2022 class IIa; HRS 2013 class IIa below 470 ms).',
              [ 'kcnq1Balestra', 'kcnq1Hrs2013' ]
            ],
            [
              'Taking a beta-blocker',
              'Do not stop it abruptly. Nearly all LQT1 events on treatment involved nonadherence or a QT-prolonging drug.',
              [ 'kcnq1Actionability', 'kcnq1Vincent' ]
            ],
            [
              'Risk estimate',
              'The clinic may estimate 5-year risk with the 1-2-3 LQTS calculator.',
              [ 'kcnq1Mazzanti', 'kcnq1Balestra' ]
            ]
          ]
        },
        {
          title: 'Refer for ICD or denervation',
          decision: 'In LQT1 an ICD is rarely needed and never placed on genotype alone.',
          actions: [
            [
              'Survived cardiac arrest',
              'ICD in addition to a beta-blocker (class I).',
              [ 'kcnq1Balestra', 'kcnq1Hrs2013' ]
            ],
            [
              'Syncope or ventricular arrhythmia on a beta-blocker',
              'Refer for an ICD or left cardiac sympathetic denervation; denervation is class I if an ICD is declined or contraindicated, or with repeated shocks.',
              [ 'kcnq1Wang', 'kcnq1Balestra', 'kcnq1Hrs2013' ]
            ],
            [
              'Asymptomatic, no beta-blocker trial',
              'Do not refer for an ICD (HRS 2013 class III).',
              [ 'kcnq1Hrs2013', 'kcnq1Wilde' ]
            ],
            [
              'Asymptomatic, high 1-2-3 LQTS calculated risk on therapy',
              'ESC 2022 allows an ICD to be considered with genotype-specific drug therapy (class IIb); in LQT1 it is rarely needed.',
              [ 'kcnq1Balestra', 'kcnq1Wilde', 'kcnq1Mazzanti' ]
            ]
          ]
        },
        {
          title: 'Test the family, plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting the variant; a normal ECG does not exclude LQTS.',
          actions: [
            [
              'Parents, siblings, and children',
              'Offer variant testing with counseling and a 12-lead ECG, then extend outward.',
              [ 'kcnq1Wilde' ]
            ],
            [
              'Children of a carrier',
              'Offer predictive testing from birth; boys carry more than twice the risk of girls before age 13 years.',
              [ 'kcnq1Wilde', 'kcnq1Costa' ]
            ],
            [
              'Partner also carries a pathogenic loss-of-function KCNQ1 variant',
              'Each child has a 1 in 4 chance of two affected copies and Jervell and Lange-Nielsen syndrome with congenital deafness. Offer preconception counseling.',
              [ 'kcnq1Jlns', 'kcnq1Wilde' ]
            ],
            [
              'Pregnancy planned or under way',
              'Pre-pregnancy counseling with the arrhythmia clinic and obstetrics, with the Pregnancy Heart Team at moderate or higher risk (mWHO 2.0 class II–III and above) (ESC 2025). Continue the beta-blocker at the prepregnancy dose through pregnancy, labor, and postpartum under shared care, with ECG monitoring at delivery; postpartum risk stays raised up to 12 months. Monitor fetal growth; atenolol was linked most strongly to restriction. Alert the pediatric team: neonatal ECG after delivery and at 2 weeks, and watch the newborn for bradycardia and hypoglycemia. Review the beta-blocker for breastfeeding with the arrhythmia clinic; nadolol passes into breast milk more than propranolol.',
              [ 'kcnq1Pregnancy', 'kcnq1Actionability', 'kcnq1EscPregnancy' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run ECG, electrolytes, and drug safety here; refer treatment decisions.',
      summary: 'Beta-blocker through the arrhythmia clinic, QT-safe prescribing, and exertion and swimming precautions.',
      steps: [
        {
          title: 'Confirm the result, measure the QTc',
          decision: 'A pathogenic variant diagnoses LQTS even with a normal QTc.',
          actions: [
            [
              'Short QT syndrome on the report, or a gain-of-function variant',
              'Different disease: refer to an inherited arrhythmia specialist for ICD risk assessment and, in some patients, hydroquinidine.',
              [ 'kcnq1Wilde', 'kcnq1Sqts' ]
            ],
            [
              'At result',
              'Obtain a 12-lead ECG with the QTc measured by hand (Bazett), repeated on a second ECG. ESC 2022 diagnoses LQTS at 480 ms or more on repeated ECGs; HRS 2013 at 500 ms or more.',
              [ 'kcnq1Wang', 'kcnq1Hrs2013', 'kcnq1Balestra' ]
            ],
            [
              'At result',
              'Check potassium, magnesium, and calcium and correct any deficit. Exclude QT-prolonging drugs as a cause of a long QTc.',
              [ 'kcnq1Actionability', 'kcnq1Balestra' ]
            ],
            [
              'Same visit',
              'Order a 24-hour Holter, 12-lead if available. Leave exercise testing to the clinic; no epinephrine challenge.',
              [ 'kcnq1Wilde', 'kcnq1Balestra', 'kcnq1Esc2022' ]
            ],
            [
              'Syncope, seizure, collapse with palpitations, or QTc 500 ms or more',
              'Refer urgently to an inherited arrhythmia clinic. Untreated LQTS with syncope carries about a 5% yearly risk of sudden death.',
              [ 'kcnq1Actionability' ]
            ]
          ]
        },
        {
          title: 'Make every prescription QT-safe',
          decision: 'Flag LQTS in the chart; review medications at every visit.',
          actions: [
            [
              'Every new prescription',
              'Check the CredibleMeds list of drugs to avoid in congenital LQTS and choose an alternative (class I).',
              [ 'kcnq1CredibleMeds', 'kcnq1Balestra', 'kcnq1Hrs2013' ]
            ],
            [
              'Diuretics, vomiting, diarrhea, or restrictive diets',
              'Avoid potassium- and magnesium-depleting drugs; correct losses promptly.',
              [ 'kcnq1Actionability', 'kcnq1Hrs2013' ]
            ],
            [
              'Surgery, endoscopy, or dental work',
              'Warn the team: ECG monitoring, no epinephrine with local anesthetic, QT-safe antiemetics.',
              [ 'kcnq1Actionability' ]
            ]
          ]
        },
        {
          title: 'Counsel on LQT1 triggers',
          decision: 'Exertion and swimming drive most LQT1 events.',
          actions: [
            [
              'At diagnosis',
              'No swimming, diving, or strenuous exertion until the arrhythmia clinic has reviewed treatment. Some treated patients swim with supervision and a poolside automated external defibrillator.',
              [ 'kcnq1Actionability', 'kcnq1Schwartz2001', 'kcnq1Wilde' ]
            ],
            [
              'Competitive sport',
              'Expert risk evaluation first (HRS 2013 class I). European sports guidance (ESC 2020) individualizes sport for carriers with QTc below 470 ms (class IIa), and advises against high-intensity sport, recreational or competitive, above that value in genotype-confirmed LQTS, even on a beta-blocker, or after cardiac arrest or arrhythmic syncope.',
              [ 'kcnq1Hrs2013', 'kcnq1Balestra' ]
            ]
          ]
        },
        {
          title: 'Refer to start a nonselective beta-blocker',
          decision: 'The arrhythmia clinic chooses drug and dose; reinforce adherence here.',
          actions: [
            [
              'QTc prolonged, or any symptom',
              'Nadolol or propranolol (ESC 2022 class I; HRS 2013 class I at QTc 470 ms or more). Only nadolol significantly reduced life-threatening events across all genotypes (HR 0.38; 1,710 patients).',
              [ 'kcnq1Wang', 'kcnq1Hrs2013', 'kcnq1Mazzanti' ]
            ],
            [
              'QTc normal',
              'Consider a beta-blocker (ESC 2022 class IIa; HRS 2013 class IIa below 470 ms). An asymptomatic adult man with a normal QTc may decline it.',
              [ 'kcnq1Balestra', 'kcnq1Hrs2013', 'kcnq1Actionability' ]
            ],
            [
              'Taking a beta-blocker',
              'Do not stop it abruptly. Nearly all LQT1 events on treatment involved nonadherence or a QT-prolonging drug.',
              [ 'kcnq1Actionability', 'kcnq1Vincent' ]
            ],
            [
              'Risk estimate',
              'The clinic may estimate 5-year risk with the 1-2-3 LQTS calculator.',
              [ 'kcnq1Mazzanti', 'kcnq1Balestra' ]
            ]
          ]
        },
        {
          title: 'Refer for ICD or denervation',
          decision: 'In LQT1 an ICD is rarely needed and never placed on genotype alone.',
          actions: [
            [
              'Survived cardiac arrest',
              'ICD in addition to a beta-blocker (class I).',
              [ 'kcnq1Balestra', 'kcnq1Hrs2013' ]
            ],
            [
              'Syncope or ventricular arrhythmia on a beta-blocker',
              'Refer for an ICD or left cardiac sympathetic denervation; denervation is class I if an ICD is declined or contraindicated, or with repeated shocks.',
              [ 'kcnq1Wang', 'kcnq1Balestra', 'kcnq1Hrs2013' ]
            ],
            [
              'Asymptomatic, no beta-blocker trial',
              'Do not refer for an ICD (HRS 2013 class III).',
              [ 'kcnq1Hrs2013', 'kcnq1Wilde' ]
            ],
            [
              'Asymptomatic, high 1-2-3 LQTS calculated risk on therapy',
              'ESC 2022 allows an ICD to be considered with genotype-specific drug therapy (class IIb); in LQT1 it is rarely needed.',
              [ 'kcnq1Balestra', 'kcnq1Wilde', 'kcnq1Mazzanti' ]
            ]
          ]
        },
        {
          title: 'Test the family, plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting the variant; a normal ECG does not exclude LQTS.',
          actions: [
            [
              'Parents, siblings, and children',
              'Offer variant testing with counseling and a 12-lead ECG, then extend outward.',
              [ 'kcnq1Wilde' ]
            ],
            [
              'Children of a carrier',
              'Offer predictive testing from birth; boys carry more than twice the risk of girls before age 13 years.',
              [ 'kcnq1Wilde', 'kcnq1Costa' ]
            ],
            [
              'Partner also carries a pathogenic loss-of-function KCNQ1 variant',
              'Each child has a 1 in 4 chance of two affected copies and Jervell and Lange-Nielsen syndrome with congenital deafness. Offer preconception counseling.',
              [ 'kcnq1Jlns', 'kcnq1Wilde' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No routine echocardiogram or imaging schedule. KCNQ1 is Disputed for hypertrophic cardiomyopathy.',
    sources: [ 'kcnq1Validity' ]
  },
  otherGuidance: {
    title: 'Other KCNQ1 conditions',
    items: [
      {
        name: 'Short QT syndrome type 2',
        text: 'Gain-of-function variants cause short QT syndrome (Strong, on very few variants). High-risk patients get an ICD with or without hydroquinidine; in asymptomatic carriers hydroquinidine lengthens the QT without proven protection.',
        sources: [ 'kcnq1Wilde', 'kcnq1Sqts', 'kcnq1Validity' ]
      }
    ]
  },
  closingNote: 'After cardiac arrest, ICD, or denervation, coordinate drugs and procedures with the electrophysiologist.',
  details: [
    {
      title: 'Severity',
      text: 'LQTS prevalence is at least 1 in 2,500; untreated symptomatic index cases have about 50% 10-year mortality. Death is the first sign in an estimated 10–15% of LQTS deaths, and 50% or fewer untreated carriers ever have symptoms. Treated, prognosis is usually excellent.',
      sources: [ 'kcnq1Wilde', 'kcnq1Actionability' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for dominant LQTS (2018) and recessive Jervell and Lange-Nielsen syndrome (2017). Only KCNQ1, KCNH2, and SCN5A are definitive for typical LQTS. KCNQ1 causes 40–55% of genotyped LQTS.',
      sources: [ 'kcnq1Validity', 'kcnq1Adler', 'kcnq1Wilde' ]
    },
    {
      title: 'Variant location',
      text: 'Transmembrane location, the S6 segment, and a dominant-negative effect independently raise risk; some variants, such as p.Ala341Val, are unusually severe. Ask genetics about location and mechanism when it may change treatment.',
      sources: [ 'kcnq1Wilde', 'kcnq1Costa' ]
    },
    {
      title: 'Unselected carriers',
      text: 'In TOPMed (26,976 people), 160 carriers of rare variants judged potentially LQTS-causing in any of 10 LQTS genes had a QTc 10.9 ms longer than noncarriers (95% CI 7.4–14.4 ms); this pooled figure is not specific to KCNQ1. In eMERGE-III (21,846 people without an indication for testing), 0.6% carried a pathogenic or likely pathogenic arrhythmia variant, and 19 of the 54 who received results had an inherited arrhythmia diagnosis, mostly LQTS.',
      sources: [ 'kcnq1Nauffal', 'kcnq1Glazer' ]
    },
    {
      title: 'Treatment effect',
      text: 'Beta-blockers cut LQT1 events by 71% (RR 0.29, 95% CI 0.20–0.41; before-and-after data), the best response of the three main types.',
      sources: [ 'kcnq1Actionability', 'kcnq1Schwartz2001' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Two affected copies (homozygous or compound heterozygous, in trans) cause Jervell and Lange-Nielsen syndrome: congenital sensorineural deafness with marked QT prolongation. The risks and plan above do not apply. Confirm congenital sensorineural hearing loss with audiology; an adult with normal hearing and two variants in trans has autosomal recessive LQTS rather than classic Jervell and Lange-Nielsen syndrome and needs the same arrhythmia-center review. In 186 patients, 86% had cardiac events, half by age 3 years; mean QTc 557 ms (SD 65 ms); 51% had events despite beta-blockers and 27% had cardiac arrest or sudden death. KCNQ1 causes 90.5% of cases and a more severe course than KCNE1; women, QTc 550 ms or less, and no events in the first year mark lower risk. Refer to an inherited arrhythmia center at diagnosis to start high-dose nadolol (1.5–2 mg/kg/day) or propranolol (2.5–4 mg/kg/day); QTc above 550 ms marks high risk, left cardiac sympathetic denervation helps, and early ICD is considered. Each further child of two carrier parents has a 1 in 4 chance.',
    sources: [ 'kcnq1Jlns', 'kcnq1Wilde', 'kcnq1Validity', 'kcnq1Ehra2026' ]
  },
  notes: [
    'Treatment classes follow the 2022 ESC ventricular arrhythmia guideline and the 2013 HRS/EHRA/APHRS inherited arrhythmia consensus. The ESC recommendation tables are images and could not be read; ESC classes were taken from two published reviews (Wang et al. 2023, Balestra et al. 2024), and the ICD class for patients symptomatic on beta-blockers was not confirmed. The HRS 2013 executive summary was read in full. The 2017 AHA/ACC/HRS ventricular arrhythmia guideline was not re-read. The 2020 ESC sports cardiology thresholds were taken from Balestra 2024. Pregnancy advice follows the 2025 ESC pregnancy guideline (LQTS narrative section) with ClinGen and a low-certainty systematic review.',
    'Genetic testing and family screening follow the 2022 EHRA/HRS/APHRS/LAHRS genetic testing consensus, read in full. GeneReviews Long QT Syndrome Overview (revised March 2024) was not read because NCBI Bookshelf showed a bot check and Europe PMC holds no summary; GeneReviews figures here come secondhand through the ClinGen actionability report, which cites an earlier revision.',
    'International guidance differs on thresholds: ESC 2022 diagnoses LQTS at QTc 480 ms or more and treats carriers with a normal QTc as class IIa for beta-blockers; HRS 2013 used 500 ms and a 470 ms beta-blocker threshold. Both accept a pathogenic variant as diagnostic.',
    'This page assumes a pathogenic or likely pathogenic loss-of-function KCNQ1 variant. Figures are cumulative risks from referral families, not remaining risk at the patient’s current age, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'kcnq1Esc2022', 'kcnq1Wang', 'kcnq1Balestra', 'kcnq1Hrs2013', 'kcnq1Wilde', 'kcnq1Actionability' ],
  sources: {
    kcnq1Esc2022: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC · Ventricular arrhythmias 2022',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Zeppenfeld et al., Eur Heart J 2022. Text read in part: exercise testing preferred over epinephrine challenge for LQTS, electrolyte and QT-drug cautions, nadolol and propranolol listed for LQTS. The LQTS recommendation table is an image and was not read; classes cited here come from the Wang and Balestra reviews.'
    },
    kcnq1Wang: {
      title: 'The clinical diagnosis and management of long QT syndrome: insights from the 2022 ESC guidelines',
      label: 'Wang et al. · Rev Cardiovasc Med 2023',
      url: 'https://imrpress.com/journal/RCM/24/6/10.31083/j.rcm2406170/htm',
      type: 'Review reproducing guideline recommendations',
      note: 'Reproduces ESC 2022 LQTS recommendations with classes: diagnosis at QTc ≥480 ms or score >3 (I C), pathogenic variant diagnostic irrespective of QT (I C), nadolol or propranolol with QT prolongation (I B), mexiletine in LQT3 (I C), ICD when symptomatic on therapy, LCSD (I C).'
    },
    kcnq1Balestra: {
      title: 'Congenital long QT syndrome in children and adolescents: a general overview',
      label: 'Balestra et al. · Children 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11119491/',
      type: 'Narrative review',
      note: 'Full text read through Europe PMC. ESC 2022 classes: avoid QT drugs (I C), correct electrolytes (I C), nonselective beta-blockers (I B), beta-blockers with a pathogenic variant and normal QTc (IIa B), ICD after cardiac arrest (I B), ICD in asymptomatic high-risk patients (IIb), LCSD (I C). Sex and age risk patterns, sports guidance, epinephrine challenge not recommended, abrupt withdrawal of beta-blockers avoided.'
    },
    kcnq1Hrs2013: {
      title: 'Executive summary: HRS/EHRA/APHRS expert consensus statement on the diagnosis and management of patients with inherited primary arrhythmia syndromes',
      label: 'HRS/EHRA/APHRS · Inherited arrhythmias 2013',
      url: 'https://academic.oup.com/europace/article/15/10/1389/532177',
      type: 'International expert consensus',
      note: 'Priori et al., Europace 2013. Read in full for LQTS: diagnosis (score ≥3.5, pathogenic variant, or QTc ≥500 ms), class I lifestyle measures, beta-blockers at QTc ≥470 ms or with symptoms (I) and at ≤470 ms (IIa), ICD after arrest (I), LCSD (I), sports referral (I), no ICD without a beta-blocker trial (III).'
    },
    kcnq1Wilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Genetic testing consensus 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Europace 2022. Read in full through Europe PMC. LQTS gene table (KCNQ1 40–55% of genotyped cases), gene-specific management (antiadrenergic therapy effective in KCNQ1, ICD rarely needed), Holter and exercise testing in diagnosis, cascade screening, predictive testing of children from birth, JLNS, and short QT syndrome.'
    },
    kcnq1Actionability: {
      title: 'Long QT syndrome types 1, 2, and 3: adult actionability summary (AC131)',
      label: 'ClinGen · LQTS actionability 2026',
      url: 'https://actionability.clinicalgenome.org/redmine/projects/actionability_release/genboree_ac/ui/stg2SummaryRpt?doc=AC131',
      type: 'Evidence summary',
      note: 'Version 2.0.6, January 2026; read as the structured report. Summarizes Priori 2003 event rates, normal QTc in 36% of LQT1 carriers (from GeneReviews), registry mortality, 5% yearly sudden death risk after syncope, triggers, QT drugs, electrolytes, procedures, beta-blocker meta-analysis, and pregnancy counseling.'
    },
    kcnq1Validity: {
      title: 'ClinGen gene-disease validity: KCNQ1',
      label: 'ClinGen · KCNQ1 validity',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:6294',
      type: 'Gene curation',
      note: 'Definitive for long QT syndrome (2018) and Jervell and Lange-Nielsen syndrome (2017); Strong for short QT syndrome (2020); Disputed for hypertrophic cardiomyopathy (2022). Read from the ClinGen validity download of October 22, 2026.'
    },
    kcnq1Adler: {
      title: 'An international, multicentered, evidence-based reappraisal of genes reported to cause congenital long QT syndrome',
      label: 'Adler et al. · Circulation 2020',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.119.043132',
      type: 'Gene curation study',
      note: 'Abstract read. KCNQ1, KCNH2, and SCN5A were the only genes definitive for typical LQTS; nine others, including KCNE1, had limited or disputed evidence.'
    },
    kcnq1Priori: {
      title: 'Risk stratification in the long-QT syndrome',
      label: 'Priori et al. · NEJM 2003',
      url: 'https://doi.org/10.1056/NEJMoa022147',
      type: 'Family cohort study',
      note: 'Abstract read; arrest counts from the ClinGen summary. 647 patients from 193 genotyped families: first cardiac event before age 40 years and before therapy in 30% (LQT1), 46% (LQT2), and 42% (LQT3); QTc independent in LQT1 and LQT2.'
    },
    kcnq1Goldenberg: {
      title: 'Risk for life-threatening cardiac events in patients with genotype-confirmed long-QT syndrome and normal-range corrected QT intervals',
      label: 'Goldenberg et al. · JACC 2011',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3332533/',
      type: 'Registry cohort study',
      note: 'Abstract read. 3,386 genotyped subjects; cardiac arrest or sudden death to age 40 years in 4% with QTc ≤440 ms, 15% with prolonged QTc, 0.4% in genotype-negative relatives; LQT1 vs LQT2 HR 9.88 in the normal-QTc group.'
    },
    kcnq1Schwartz2001: {
      title: 'Genotype-phenotype correlation in the long-QT syndrome: gene-specific triggers for life-threatening arrhythmias',
      label: 'Schwartz et al. · Circulation 2001',
      url: 'https://doi.org/10.1161/01.CIR.103.1.89',
      type: 'Registry cohort study',
      note: 'Abstract read. 670 symptomatic genotyped patients: 62% of LQT1 events during exercise, 3% at rest or sleep; on beta-blockers 81% of LQT1 patients free of recurrence, 4% died.'
    },
    kcnq1Vincent: {
      title: 'High efficacy of beta-blockers in long-QT syndrome type 1: contribution of noncompliance and QT-prolonging drugs to the occurrence of beta-blocker treatment failures',
      label: 'Vincent et al. · Circulation 2009',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.108.772533',
      type: 'Retrospective cohort study',
      note: 'Abstract read. 216 genotyped LQT1 patients: cardiac arrest in 9 of 17 QT-drug users vs 17 of 199 nonusers before beta-blockers (OR 12.0, 95% CI 4.1–35.3); 11 of 12 arrests on treatment involved nonadherence or QT drugs.'
    },
    kcnq1Costa: {
      title: 'Combined assessment of sex- and mutation-specific information for risk stratification in type 1 long QT syndrome',
      label: 'Costa et al. · Heart Rhythm 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3358462/',
      type: 'Registry cohort study',
      note: 'Abstract read. 1,051 LQT1 patients: boys had more than twice the risk of girls to age 13 years, similar risk after adolescence (HR 0.89); cytoplasmic-loop variants raised risk 2.7-fold in women.'
    },
    kcnq1Mazzanti: {
      title: 'Interplay between genetic substrate, QTc duration, and arrhythmia risk in patients with long QT syndrome',
      label: 'Mazzanti et al. · JACC 2018',
      url: 'https://doi.org/10.1016/j.jacc.2018.01.078',
      type: 'Cohort study and risk model',
      note: 'Abstract read. 1,710 patients; basis of the 1-2-3 LQTS risk calculator; 15% higher 5-year risk per 10 ms of QTc; only nadolol significantly reduced risk across genotypes (HR 0.38, 95% CI 0.15–0.93).'
    },
    kcnq1Jlns: {
      title: 'The Jervell and Lange-Nielsen syndrome: natural history, molecular basis, and clinical outcome',
      label: 'Schwartz et al. · Circulation 2006',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.105.592899',
      type: 'Case series',
      note: 'Abstract read. 186 patients: 86% with cardiac events, 50% symptomatic by age 3 years, QTc 557 ± 65 ms, 27% cardiac arrest or sudden death despite beta-blockers; 90.5% KCNQ1; early ICD must be considered.'
    },
    kcnq1Sqts: {
      title: 'Evaluation of gene validity for CPVT and short QT syndrome in sudden arrhythmic death',
      label: 'Walsh et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9009401/',
      type: 'Gene curation study',
      note: 'Abstract read. KCNH2 definitive and KCNQ1 strong to moderate for short QT syndrome; the KCNQ1 evidence rests on one variant.'
    },
    kcnq1CredibleMeds: {
      title: 'CredibleMeds QTdrugs lists, including drugs to avoid in congenital long QT syndrome',
      label: 'CredibleMeds · QTdrugs lists',
      url: 'https://crediblemeds.org/',
      type: 'Drug safety database',
      note: 'Maintained list of QT-prolonging drugs with a specific list of drugs to avoid in congenital LQTS; named by ESC-cited reviews and the 2022 genetic testing consensus. Check the live list for each prescription.'
    },
    kcnq1EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025;46:4462–4568; supersedes ESC 2018. Supports pre-pregnancy counseling with Pregnancy Heart Team care for mWHO 2.0 class II–III and above; section 6.2.1: start or continue beta-blockers at the prepregnancy dose, continue through labor and postpartum; postpartum risk raised up to 12 months; neonatal ECG after delivery and at 2 weeks; nadolol has higher breast-milk excretion than propranolol and is generally not preferred in lactation; atenolol causes growth restriction, bradycardia, and hypoglycaemia. Newborn hypoglycaemia monitoring is standard obstetric practice rather than a quoted recommendation.'
    },
    kcnq1Ehra2026: {
      title: 'Diagnosis and management of very rare primary arrhythmia syndromes in children and adults: a clinical consensus statement of the EHRA and ACNAP of the ESC',
      label: 'EHRA · Rare arrhythmia syndromes 2026',
      url: 'https://doi.org/10.1093/europace/euag184',
      type: 'European clinical consensus statement',
      note: 'Europace 2026; full text read through Europe PMC (PMC13522997). JLNS and autosomal recessive LQTS: homozygous or compound heterozygous, JLNS with deafness; high-dose nadolol (1.5–2 mg/kg/day) or propranolol (2.5–4 mg/kg/day) advised; QTc above 550 ms high risk; LCSD of great help; ICD sometimes needed despite optimal therapy.'
    },
    kcnq1Nauffal: {
      title: 'Monogenic and polygenic contributions to QTc prolongation in the population',
      label: 'Nauffal et al. · Circulation 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9117504/',
      type: 'Population cohort study',
      note: 'TOPMed, 26,976 participants, 160 rare-variant carriers in 10 LQTS genes: QTc 10.9 ms longer (95% CI 7.4–14.4). Gene-level values are in supplementary Table S4, which sat behind a bot check; the earlier 30.0 ms KCNQ1 figure came from a secondary review and was replaced with the published all-gene estimate.'
    },
    kcnq1Glazer: {
      title: 'Arrhythmia variant associations and reclassifications in the eMERGE-III sequencing study',
      label: 'Glazer et al. · Circulation 2022',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.121.055562',
      type: 'Prospective genomic screening cohort',
      note: 'Abstract read through Europe PMC. 21,846 participants without an indication for testing; 120 (0.6%) with P/LP arrhythmia variants; 19 of 54 with returned results had an inherited arrhythmia diagnosis, primarily LQTS.'
    },
    kcnq1Pregnancy: {
      title: 'Impact of beta-blocker therapy on pregnant women with long QT syndrome: a systematic review',
      label: 'Alrabadi et al. · Cureus 2024',
      url: 'https://doi.org/10.7759/cureus.71678',
      type: 'Systematic review of observational studies',
      note: 'Abstract read. Continuing beta-blockers through pregnancy and postpartum reduced maternal events; fetal growth restriction and bradycardia were reported, most strongly with atenolol. Low-certainty evidence.'
    }
  }
};
