// KCNH2 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page: long QT syndrome type 2.
// The women's and men's plans differ in the pregnancy step and in the sex-specific sport QTc threshold.
export default {
  symbol: 'KCNH2',
  meta: {
    full: 'Potassium voltage-gated channel subfamily H member 2',
    sub: 'Long QT syndrome type 2',
    tags: 'LQTS LQT2 long QT syndrome hERG QTc arrhythmia sudden cardiac death syncope postpartum short QT channelopathy'
  },
  genotype: 'Heterozygous',
  summary: 'KCNH2 loss of function causes long QT syndrome type 2 (LQT2), with arrhythmias triggered by sudden noise, emotional arousal, and rest. Risk exceeds LQT1, is highest in adult women and after childbirth, and falls with beta-blockers and drug avoidance.',
  table: {
    caption: 'Arrhythmia risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 40 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'first-event',
        name: 'First cardiac event (syncope, cardiac arrest, or sudden death)',
        women: { risk: '46%', odds: 'Not established' },
        men: { risk: '46%', odds: 'Not established' }
      },
      {
        id: 'arrest',
        name: 'Cardiac arrest or sudden death',
        women: { risk: '26%', odds: 'Not established' },
        men: { risk: '14%', odds: 'Not established' }
      },
      {
        id: 'arrest-normal-qtc',
        name: 'Cardiac arrest or sudden death, QTc 440 ms or less (KCNQ1, KCNH2, and SCN5A pooled)',
        women: { risk: '4%', odds: 'Not established' },
        men: { risk: '4%', odds: 'Not established' }
      },
      {
        id: 'postpartum',
        name: 'Cardiac event after childbirth',
        women: { risk: 'Not available', odds: 'Not established' },
        men: null
      }
    ],
    note: 'Referral cohorts; panel-detected carriers are likely lower risk. First-event row counts events before therapy; sex-specific and normal-QTc rows include treated follow-up. First-event and normal-QTc rows pool sexes; normal-QTc also pools KCNQ1 and SCN5A.'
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
            text: '46% of 206 carriers (sexes pooled) before age 40 years and before therapy (KCNQ1 30%, SCN5A 42%); no CI reported. QTc independently predicted events; sex did not. In symptomatic patients, 13% of LQT2 events occurred during exercise and 29% at rest or sleep.'
          },
          {
            label: 'Men',
            text: '46% of 206 carriers (sexes pooled) before age 40 years and before therapy (KCNQ1 30%, SCN5A 42%); no CI reported. QTc independently predicted events; sex did not. In symptomatic patients, 13% of LQT2 events occurred during exercise and 29% at rest or sleep.'
          },
          {
            label: 'QTc and penetrance',
            text: 'About 19% of carriers have a normal baseline QTc. 5-year life-threatening event risk is 130% higher than in LQT1 at any QTc and rises 15% per 10 ms of QTc.'
          }
        ],
        sources: [ 'kcnh2Priori', 'kcnh2Schwartz2001', 'kcnh2Actionability', 'kcnh2Mazzanti' ]
      },
      {
        title: 'Cardiac arrest or sudden death',
        rows: [
          {
            label: 'Women',
            text: '26% from birth to age 40 years (1,166 LQT2 patients, 676 women). Pore-loop 35% against 23% for other variants unadjusted, not significant after adjustment (HR 1.20).'
          },
          {
            label: 'Men',
            text: '14% by age 40 years. Pore-loop variants 28% against 8% for other variants (HR 2.18).'
          },
          {
            label: 'Comparison',
            text: 'Sexes pooled: 41 of 206 (20%), against 10% for KCNQ1 and 16% for SCN5A. On beta-blockers, 59% of symptomatic LQT2 patients stayed recurrence-free and 4% died (LQT1: 81% and 4%).'
          }
        ],
        sources: [ 'kcnh2Migdalovich', 'kcnh2Priori', 'kcnh2Actionability', 'kcnh2Schwartz2001' ]
      },
      {
        title: 'Cardiac arrest or sudden death with QTc 440 ms or less',
        rows: [
          {
            label: 'Women',
            text: '4% by age 40 years, against 15% with prolonged QTc and 0.4% in genotype-negative relatives (3,386 people, 7 registries; sexes and KCNQ1, KCNH2, and SCN5A pooled). At normal QTc, LQT1 carried higher risk than LQT2 (HR 9.88); LQT3 against LQT2 was not significant (HR 8.04, p = 0.07). After age 13 years, women had higher risk than men only with prolonged QTc (HR 1.90).'
          },
          {
            label: 'Men',
            text: '4% by age 40 years, against 15% with prolonged QTc and 0.4% in genotype-negative relatives (3,386 people, 7 registries; sexes and KCNQ1, KCNH2, and SCN5A pooled). At normal QTc, LQT1 carried higher risk than LQT2 (HR 9.88); LQT3 against LQT2 was not significant (HR 8.04, p = 0.07). After age 13 years, men had lower risk than women only with prolonged QTc (HR 1.90 for female sex).'
          }
        ],
        sources: [ 'kcnh2Goldenberg' ]
      },
      {
        title: 'Cardiac event after childbirth',
        rows: [
          {
            label: 'Women',
            text: 'Personal or family history of events within 20 weeks of delivery in 13 of 80 referred LQT2 patients (16%) against 1 of 103 with LQT1; a family frequency, not a per-pregnancy risk.'
          }
        ],
        sources: [ 'kcnh2Khositseth', 'kcnh2Actionability' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run ECG, electrolytes, and drug safety here; refer treatment and pregnancy.',
      summary: 'Beta-blocker through the arrhythmia clinic, QT-safe prescribing, and a protected postpartum year.',
      steps: [
        {
          title: 'Confirm the result, measure the QTc',
          decision: 'A pathogenic variant diagnoses LQTS even with a normal QTc.',
          actions: [
            [
              'Short QT syndrome on the report, or a gain-of-function variant',
              'Different disease: refer to an inherited arrhythmia specialist for ICD risk assessment and, in some patients, hydroquinidine.',
              [ 'kcnh2Wilde', 'kcnh2Sqts' ]
            ],
            [
              'At result',
              'Obtain a 12-lead ECG with the QTc measured by hand (Bazett), repeated on a second ECG. ESC 2022 diagnoses LQTS at 480 ms or more on repeated ECGs; HRS 2013 at 500 ms or more.',
              [ 'kcnh2Wang', 'kcnh2Hrs2013', 'kcnh2Balestra' ]
            ],
            [
              'At result',
              'Check potassium, magnesium, and calcium. Keep potassium normal; LQT2 is especially potassium-sensitive and oral potassium may help.',
              [ 'kcnh2Wilde', 'kcnh2Balestra', 'kcnh2Actionability' ]
            ],
            [
              'Same visit',
              'Order a 24-hour Holter, 12-lead if available. Leave exercise testing to the clinic; no epinephrine challenge.',
              [ 'kcnh2Wilde', 'kcnh2Balestra', 'kcnh2Esc2022' ]
            ],
            [
              'Syncope, seizure, collapse with palpitations, or QTc 500 ms or more',
              'Refer urgently to an inherited arrhythmia clinic. Untreated LQTS with syncope carries about a 5% yearly risk of sudden death.',
              [ 'kcnh2Actionability' ]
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
              [ 'kcnh2CredibleMeds', 'kcnh2Balestra', 'kcnh2Hrs2013' ]
            ],
            [
              'Diuretics, vomiting, diarrhea, or restrictive diets',
              'Avoid potassium- and magnesium-depleting drugs; correct losses promptly.',
              [ 'kcnh2Actionability', 'kcnh2Hrs2013' ]
            ],
            [
              'Surgery, endoscopy, dental work, or delivery',
              'Warn the team: ECG monitoring, no epinephrine with local anesthetic, QT-safe antiemetics.',
              [ 'kcnh2Actionability' ]
            ]
          ]
        },
        {
          title: 'Counsel on LQT2 triggers',
          decision: 'Sudden noise, arousal, and rest trigger events; exercise less so than in LQT1.',
          actions: [
            [
              'At diagnosis',
              'Remove phones and alarm clocks from the bedroom, or turn them down at night.',
              [ 'kcnh2Wilde', 'kcnh2Actionability' ]
            ],
            [
              'Sport',
              'Expert risk evaluation before competitive sport (HRS 2013 class I). European sports guidance (ESC 2020) advises against high-intensity sport, recreational or competitive, with QTc above 480 ms in genotype-confirmed LQTS, even on a beta-blocker; below that value participation is individualized (class IIa).',
              [ 'kcnh2Actionability', 'kcnh2Hrs2013', 'kcnh2Balestra' ]
            ]
          ]
        },
        {
          title: 'Refer to start a nonselective beta-blocker',
          decision: 'The arrhythmia clinic chooses drug and dose; reinforce adherence here.',
          actions: [
            [
              'QTc prolonged, or any symptom',
              'Nadolol or propranolol (ESC 2022 class I; HRS 2013 class I at QTc 470 ms or more).',
              [ 'kcnh2Wang', 'kcnh2Hrs2013', 'kcnh2Mazzanti' ]
            ],
            [
              'QTc normal',
              'Consider a beta-blocker (ESC 2022 class IIa; HRS 2013 class IIa below 470 ms).',
              [ 'kcnh2Balestra', 'kcnh2Hrs2013' ]
            ],
            [
              'Taking a beta-blocker',
              'Do not stop it abruptly; risk rises after sudden withdrawal.',
              [ 'kcnh2Actionability', 'kcnh2Balestra' ]
            ],
            [
              'QTc stays long on a beta-blocker',
              'The clinic may consider mexiletine off-guideline: it shortened the QTc in some KCNH2 patients in one study and a 2026 EHRA statement advises it may be added to beta-blockers in children with LQT2, but ESC 2022 recommends it only in LQT3 and outcome benefit in LQT2 is unproven.',
              [ 'kcnh2Wilde', 'kcnh2Balestra', 'kcnh2Ehra2026' ]
            ],
            [
              'Risk estimate',
              'The clinic may estimate 5-year risk with the 1-2-3 LQTS calculator.',
              [ 'kcnh2Mazzanti', 'kcnh2Balestra' ]
            ]
          ]
        },
        {
          title: 'Refer for ICD or denervation',
          decision: 'Very long QTc may prompt earlier primary-prevention ICD than in LQT1.',
          actions: [
            [
              'Survived cardiac arrest',
              'ICD in addition to a beta-blocker (class I).',
              [ 'kcnh2Balestra', 'kcnh2Hrs2013' ]
            ],
            [
              'Syncope or ventricular arrhythmia on a beta-blocker',
              'Refer for an ICD or left cardiac sympathetic denervation; denervation is class I if an ICD is declined or contraindicated, or with repeated shocks.',
              [ 'kcnh2Wang', 'kcnh2Balestra', 'kcnh2Hrs2013' ]
            ],
            [
              'Asymptomatic, high calculated risk',
              'An ICD may be considered with drug therapy (ESC 2022 class IIb), but not without a beta-blocker trial (HRS 2013 class III).',
              [ 'kcnh2Balestra', 'kcnh2Hrs2013', 'kcnh2Wilde' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy, protect the postpartum year',
          decision: 'LQT2 carries the highest postpartum risk of any LQTS type.',
          actions: [
            [
              'Planning pregnancy',
              'Pre-pregnancy counseling with the arrhythmia clinic and obstetrics, with the Pregnancy Heart Team at moderate or higher risk (mWHO 2.0 class II–III and above) (ESC 2025); LQT2 is a higher-risk postpartum category in the ESC 2025 pregnancy risk classification.',
              [ 'kcnh2Actionability', 'kcnh2EscPregnancy' ]
            ],
            [
              'Pregnancy and the year after delivery',
              'Continue the beta-blocker at the prepregnancy dose without gaps under shared care, through labor and the postpartum period, and check adherence at each postpartum contact; risk peaks in the 9 months after delivery, especially with QTc above 500 ms, and stays raised up to 12 months (ESC 2025). Arrange a neonatal ECG after delivery and at 2 weeks. Nadolol passes into breast milk more than propranolol; review the choice for breastfeeding with the arrhythmia clinic. Monitor fetal growth; atenolol was linked most strongly to restriction.',
              [ 'kcnh2Actionability', 'kcnh2Balestra', 'kcnh2Pregnancy', 'kcnh2EscPregnancy' ]
            ],
            [
              'Labor and delivery',
              'Arrange ECG monitoring, continued beta-blocker, and QT-safe drugs, including antiemetics and anesthetic agents checked on CredibleMeds.',
              [ 'kcnh2Actionability', 'kcnh2EscPregnancy' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting the variant; a normal ECG does not exclude LQTS.',
          actions: [
            [
              'Parents, siblings, and children',
              'Offer variant testing with counseling and a 12-lead ECG, then extend outward.',
              [ 'kcnh2Wilde' ]
            ],
            [ 'Children of a carrier', 'Offer predictive testing from birth.', [ 'kcnh2Wilde' ] ],
            [
              'Female relatives who carry the variant',
              'Tell them risk rises after adolescence and peaks after childbirth; refer for beta-blocker review (class I with a long QTc, IIa with a normal QTc) and prepregnancy counseling even without symptoms.',
              [ 'kcnh2Migdalovich', 'kcnh2Goldenberg', 'kcnh2Actionability', 'kcnh2Balestra' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run ECG, electrolytes, and drug safety here; refer treatment decisions.',
      summary: 'Beta-blocker through the arrhythmia clinic and QT-safe prescribing.',
      steps: [
        {
          title: 'Confirm the result, measure the QTc',
          decision: 'A pathogenic variant diagnoses LQTS even with a normal QTc.',
          actions: [
            [
              'Short QT syndrome on the report, or a gain-of-function variant',
              'Different disease: refer to an inherited arrhythmia specialist for ICD risk assessment and, in some patients, hydroquinidine.',
              [ 'kcnh2Wilde', 'kcnh2Sqts' ]
            ],
            [
              'At result',
              'Obtain a 12-lead ECG with the QTc measured by hand (Bazett), repeated on a second ECG. ESC 2022 diagnoses LQTS at 480 ms or more on repeated ECGs; HRS 2013 at 500 ms or more.',
              [ 'kcnh2Wang', 'kcnh2Hrs2013', 'kcnh2Balestra' ]
            ],
            [
              'At result',
              'Check potassium, magnesium, and calcium. Keep potassium normal; LQT2 is especially potassium-sensitive and oral potassium may help.',
              [ 'kcnh2Wilde', 'kcnh2Balestra', 'kcnh2Actionability' ]
            ],
            [
              'Same visit',
              'Order a 24-hour Holter, 12-lead if available. Leave exercise testing to the clinic; no epinephrine challenge.',
              [ 'kcnh2Wilde', 'kcnh2Balestra', 'kcnh2Esc2022' ]
            ],
            [
              'Syncope, seizure, collapse with palpitations, or QTc 500 ms or more',
              'Refer urgently to an inherited arrhythmia clinic. Untreated LQTS with syncope carries about a 5% yearly risk of sudden death.',
              [ 'kcnh2Actionability' ]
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
              [ 'kcnh2CredibleMeds', 'kcnh2Balestra', 'kcnh2Hrs2013' ]
            ],
            [
              'Diuretics, vomiting, diarrhea, or restrictive diets',
              'Avoid potassium- and magnesium-depleting drugs; correct losses promptly.',
              [ 'kcnh2Actionability', 'kcnh2Hrs2013' ]
            ],
            [
              'Surgery, endoscopy, or dental work',
              'Warn the team: ECG monitoring, no epinephrine with local anesthetic, QT-safe antiemetics.',
              [ 'kcnh2Actionability' ]
            ]
          ]
        },
        {
          title: 'Counsel on LQT2 triggers',
          decision: 'Sudden noise, arousal, and rest trigger events; exercise less so than in LQT1.',
          actions: [
            [
              'At diagnosis',
              'Remove phones and alarm clocks from the bedroom, or turn them down at night.',
              [ 'kcnh2Wilde', 'kcnh2Actionability' ]
            ],
            [
              'Sport',
              'Expert risk evaluation before competitive sport (HRS 2013 class I). European sports guidance (ESC 2020) advises against high-intensity sport, recreational or competitive, with QTc above 470 ms in genotype-confirmed LQTS, even on a beta-blocker; below that value participation is individualized (class IIa).',
              [ 'kcnh2Actionability', 'kcnh2Hrs2013', 'kcnh2Balestra' ]
            ]
          ]
        },
        {
          title: 'Refer to start a nonselective beta-blocker',
          decision: 'The arrhythmia clinic chooses drug and dose; reinforce adherence here.',
          actions: [
            [
              'QTc prolonged, or any symptom',
              'Nadolol or propranolol (ESC 2022 class I; HRS 2013 class I at QTc 470 ms or more).',
              [ 'kcnh2Wang', 'kcnh2Hrs2013', 'kcnh2Mazzanti' ]
            ],
            [
              'QTc normal',
              'Consider a beta-blocker (ESC 2022 class IIa; HRS 2013 class IIa below 470 ms).',
              [ 'kcnh2Balestra', 'kcnh2Hrs2013' ]
            ],
            [
              'Taking a beta-blocker',
              'Do not stop it abruptly; risk rises after sudden withdrawal.',
              [ 'kcnh2Actionability', 'kcnh2Balestra' ]
            ],
            [
              'QTc stays long on a beta-blocker',
              'The clinic may consider mexiletine off-guideline: it shortened the QTc in some KCNH2 patients in one study and a 2026 EHRA statement advises it may be added to beta-blockers in children with LQT2, but ESC 2022 recommends it only in LQT3 and outcome benefit in LQT2 is unproven.',
              [ 'kcnh2Wilde', 'kcnh2Balestra', 'kcnh2Ehra2026' ]
            ],
            [
              'Risk estimate',
              'The clinic may estimate 5-year risk with the 1-2-3 LQTS calculator.',
              [ 'kcnh2Mazzanti', 'kcnh2Balestra' ]
            ]
          ]
        },
        {
          title: 'Refer for ICD or denervation',
          decision: 'Very long QTc may prompt earlier primary-prevention ICD than in LQT1.',
          actions: [
            [
              'Survived cardiac arrest',
              'ICD in addition to a beta-blocker (class I).',
              [ 'kcnh2Balestra', 'kcnh2Hrs2013' ]
            ],
            [
              'Syncope or ventricular arrhythmia on a beta-blocker',
              'Refer for an ICD or left cardiac sympathetic denervation; denervation is class I if an ICD is declined or contraindicated, or with repeated shocks.',
              [ 'kcnh2Wang', 'kcnh2Balestra', 'kcnh2Hrs2013' ]
            ],
            [
              'Asymptomatic, high calculated risk',
              'An ICD may be considered with drug therapy (ESC 2022 class IIb), but not without a beta-blocker trial (HRS 2013 class III).',
              [ 'kcnh2Balestra', 'kcnh2Hrs2013', 'kcnh2Wilde' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting the variant; a normal ECG does not exclude LQTS.',
          actions: [
            [
              'Parents, siblings, and children',
              'Offer variant testing with counseling and a 12-lead ECG, then extend outward.',
              [ 'kcnh2Wilde' ]
            ],
            [ 'Children of a carrier', 'Offer predictive testing from birth.', [ 'kcnh2Wilde' ] ],
            [
              'Female relatives who carry the variant',
              'Tell them risk rises after adolescence and peaks after childbirth; refer for beta-blocker review (class I with a long QTc, IIa with a normal QTc) and prepregnancy counseling even without symptoms.',
              [ 'kcnh2Migdalovich', 'kcnh2Goldenberg', 'kcnh2Actionability', 'kcnh2Balestra' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No routine echocardiogram or imaging schedule. KCNH2 is Disputed for Brugada syndrome; no Brugada pathway.',
    sources: [ 'kcnh2Validity' ]
  },
  otherGuidance: {
    title: 'Other KCNH2 conditions',
    items: [
      {
        name: 'Short QT syndrome type 1',
        text: 'Gain-of-function variants cause short QT syndrome (Definitive, on very few variants), with later arrhythmias and more atrial fibrillation. High-risk patients get an ICD with or without hydroquinidine, which lengthens the QT most in KCNH2 cases.',
        sources: [ 'kcnh2Wilde', 'kcnh2Sqts', 'kcnh2Validity' ]
      }
    ]
  },
  closingNote: 'After cardiac arrest, ICD, or denervation, coordinate drugs and procedures with the electrophysiologist.',
  details: [
    {
      title: 'Severity',
      text: 'LQTS prevalence is at least 1 in 2,500; untreated symptomatic index cases have about 50% 10-year mortality. Highest-risk groups: LQT2, women with LQT2, QTc above 500 ms, symptoms before age 10 years, and prior cardiac arrest or recurrent syncope. Treated, prognosis is usually excellent.',
      sources: [ 'kcnh2Wilde', 'kcnh2Actionability' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for dominant LQTS (2018) and short QT syndrome (2020); Disputed for Brugada syndrome (2025). Only KCNQ1, KCNH2, and SCN5A are definitive for typical LQTS. KCNH2 causes 30–45% of genotyped LQTS.',
      sources: [ 'kcnh2Validity', 'kcnh2Adler', 'kcnh2Wilde' ]
    },
    {
      title: 'Variant location',
      text: 'Pore-region and transmembrane variants independently raise event risk. Ask genetics about location when it may change treatment.',
      sources: [ 'kcnh2Wilde', 'kcnh2Migdalovich' ]
    },
    {
      title: 'Unselected carriers',
      text: 'In TOPMed (26,976 people), 160 carriers of rare variants judged potentially LQTS-causing in any of 10 LQTS genes had a QTc 10.9 ms longer than noncarriers (95% CI 7.4–14.4 ms); this pooled figure is not specific to KCNH2. In eMERGE-III (21,846 people without an indication for testing), 0.6% carried a pathogenic or likely pathogenic arrhythmia variant, and 19 of the 54 who received results had an inherited arrhythmia diagnosis, mostly LQTS.',
      sources: [ 'kcnh2Nauffal', 'kcnh2Glazer' ]
    },
    {
      title: 'Treatment effect',
      text: 'Beta-blockers cut LQT2 events by 52% (RR 0.48, 95% CI 0.30–0.77; before-and-after data), less than in LQT1. Only nadolol significantly reduced life-threatening events across all genotypes (HR 0.38; 1,710 patients). Lumacaftor-ivacaftor for trafficking-defect variants is preliminary and not in clinical use for LQTS.',
      sources: [ 'kcnh2Actionability', 'kcnh2Wilde', 'kcnh2Mazzanti' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan. No separate KCNH2 syndrome is described for two affected copies; recessive LQTS generally has a longer QTc and higher arrhythmic risk than one variant, so refer promptly to an inherited arrhythmia center.',
    sources: [ 'kcnh2Validity', 'kcnh2Wilde', 'kcnh2Ehra2026' ]
  },
  notes: [
    'Treatment classes follow the 2022 ESC ventricular arrhythmia guideline and the 2013 HRS/EHRA/APHRS inherited arrhythmia consensus. The ESC recommendation tables are images and could not be read; ESC classes were taken from two published reviews (Wang et al. 2023, Balestra et al. 2024). The HRS 2013 executive summary was read in full. The 2017 AHA/ACC/HRS ventricular arrhythmia guideline was not re-read. The 2020 ESC sports cardiology thresholds were taken from Balestra 2024.',
    'Genetic testing and family screening follow the 2022 EHRA/HRS/APHRS/LAHRS genetic testing consensus, read in full. GeneReviews Long QT Syndrome Overview (revised March 2024) was not read because NCBI Bookshelf showed a bot check; GeneReviews figures here come secondhand through the ClinGen actionability report, which cites an earlier revision. Pregnancy advice rests on ClinGen, the 2025 ESC pregnancy guideline (LQTS narrative section), a narrative review, and a low-certainty systematic review.',
    'International guidance differs on thresholds: ESC 2022 diagnoses LQTS at QTc 480 ms or more and treats carriers with a normal QTc as class IIa for beta-blockers; HRS 2013 used 500 ms and a 470 ms beta-blocker threshold. Both accept a pathogenic variant as diagnostic.',
    'This page assumes a pathogenic or likely pathogenic loss-of-function KCNH2 variant. Figures are cumulative risks from referral families, not remaining risk at the patient’s current age, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'kcnh2Esc2022', 'kcnh2Wang', 'kcnh2Balestra', 'kcnh2Hrs2013', 'kcnh2Wilde', 'kcnh2Actionability' ],
  sources: {
    kcnh2Esc2022: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC · Ventricular arrhythmias 2022',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Zeppenfeld et al., Eur Heart J 2022. Text read in part: exercise testing preferred over epinephrine challenge for LQTS, electrolyte and QT-drug cautions, nadolol and propranolol listed for LQTS. The LQTS recommendation table is an image and was not read; classes cited here come from the Wang and Balestra reviews.'
    },
    kcnh2Wang: {
      title: 'The clinical diagnosis and management of long QT syndrome: insights from the 2022 ESC guidelines',
      label: 'Wang et al. · Rev Cardiovasc Med 2023',
      url: 'https://imrpress.com/journal/RCM/24/6/10.31083/j.rcm2406170/htm',
      type: 'Review reproducing guideline recommendations',
      note: 'Reproduces ESC 2022 LQTS recommendations with classes: diagnosis at QTc ≥480 ms or score >3 (I C), pathogenic variant diagnostic irrespective of QT (I C), nadolol or propranolol with QT prolongation (I B), ICD when symptomatic on therapy, LCSD (I C).'
    },
    kcnh2Balestra: {
      title: 'Congenital long QT syndrome in children and adolescents: a general overview',
      label: 'Balestra et al. · Children 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11119491/',
      type: 'Narrative review',
      note: 'Full text read through Europe PMC. ESC 2022 classes: avoid QT drugs (I C), correct electrolytes (I C), nonselective beta-blockers (I B), beta-blockers with a pathogenic variant and normal QTc (IIa B), ICD after cardiac arrest (I B), ICD in asymptomatic high-risk patients (IIb), LCSD (I C). Potassium sensitivity of LQT2, mexiletine in LQT2, pregnancy and first postpartum year risk, sports guidance, avoidance of abrupt beta-blocker withdrawal.'
    },
    kcnh2Hrs2013: {
      title: 'Executive summary: HRS/EHRA/APHRS expert consensus statement on the diagnosis and management of patients with inherited primary arrhythmia syndromes',
      label: 'HRS/EHRA/APHRS · Inherited arrhythmias 2013',
      url: 'https://academic.oup.com/europace/article/15/10/1389/532177',
      type: 'International expert consensus',
      note: 'Priori et al., Europace 2013. Read in full for LQTS: diagnosis (score ≥3.5, pathogenic variant, or QTc ≥500 ms), class I lifestyle measures, beta-blockers at QTc ≥470 ms or with symptoms (I) and at ≤470 ms (IIa), ICD after arrest (I), LCSD (I), sports referral (I), no ICD without a beta-blocker trial (III).'
    },
    kcnh2Wilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Genetic testing consensus 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Europace 2022. Read in full through Europe PMC. KCNH2 30–45% of genotyped LQTS; pore and transmembrane variants as risk factors; potassium, noise, and postpartum triggers; removal of phones and alarm clocks from the bedroom; mexiletine and lumacaftor-ivacaftor data; cascade screening; predictive testing of children from birth; short QT syndrome management.'
    },
    kcnh2Actionability: {
      title: 'Long QT syndrome types 1, 2, and 3: adult actionability summary (AC131)',
      label: 'ClinGen · LQTS actionability 2026',
      url: 'https://actionability.clinicalgenome.org/redmine/projects/actionability_release/genboree_ac/ui/stg2SummaryRpt?doc=AC131',
      type: 'Evidence summary',
      note: 'Version 2.0.6, January 2026; read as the structured report. Summarizes Priori 2003 event rates, normal QTc in 19% of LQT2 carriers (from GeneReviews), high-risk groups including women with LQT2, the 9-month postpartum risk with QTc >500 ms, prepregnancy counseling, acoustic triggers, QT drugs, electrolytes, procedures, and beta-blocker meta-analysis.'
    },
    kcnh2Validity: {
      title: 'ClinGen gene-disease validity: KCNH2',
      label: 'ClinGen · KCNH2 validity',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:6251',
      type: 'Gene curation',
      note: 'Definitive for long QT syndrome (2018) and short QT syndrome (2020); Disputed for Brugada syndrome (2025). All curations dominant. Read from the ClinGen validity download of October 22, 2026.'
    },
    kcnh2Adler: {
      title: 'An international, multicentered, evidence-based reappraisal of genes reported to cause congenital long QT syndrome',
      label: 'Adler et al. · Circulation 2020',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.119.043132',
      type: 'Gene curation study',
      note: 'Abstract read. KCNQ1, KCNH2, and SCN5A were the only genes definitive for typical LQTS.'
    },
    kcnh2Priori: {
      title: 'Risk stratification in the long-QT syndrome',
      label: 'Priori et al. · NEJM 2003',
      url: 'https://doi.org/10.1056/NEJMoa022147',
      type: 'Family cohort study',
      note: 'Abstract read; arrest counts from the ClinGen summary. 647 patients from 193 genotyped families: first cardiac event before age 40 years and before therapy in 30% (LQT1), 46% (LQT2), and 42% (LQT3); QTc independent in LQT1 and LQT2.'
    },
    kcnh2Migdalovich: {
      title: 'Mutation and gender-specific risk in type 2 long QT syndrome: implications for risk stratification for life-threatening cardiac events in patients with long QT syndrome',
      label: 'Migdalovich et al. · Heart Rhythm 2011',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4028036/',
      type: 'Registry cohort study',
      note: 'Abstract read. 1,166 LQT2 patients: aborted cardiac arrest or sudden death from birth to age 40 years in 26% of women and 14% of men; pore-loop variants doubled risk in men (28% vs 8%).'
    },
    kcnh2Goldenberg: {
      title: 'Risk for life-threatening cardiac events in patients with genotype-confirmed long-QT syndrome and normal-range corrected QT intervals',
      label: 'Goldenberg et al. · JACC 2011',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3332533/',
      type: 'Registry cohort study',
      note: 'Abstract read. 3,386 genotyped subjects; cardiac arrest or sudden death to age 40 years in 4% with QTc ≤440 ms, 15% with prolonged QTc, 0.4% in genotype-negative relatives.'
    },
    kcnh2Schwartz2001: {
      title: 'Genotype-phenotype correlation in the long-QT syndrome: gene-specific triggers for life-threatening arrhythmias',
      label: 'Schwartz et al. · Circulation 2001',
      url: 'https://doi.org/10.1161/01.CIR.103.1.89',
      type: 'Registry cohort study',
      note: 'Abstract read. 670 symptomatic genotyped patients: LQT2 events 13% during exercise and 29% at rest or sleep; on beta-blockers 59% of LQT2 patients free of recurrence, 4% died.'
    },
    kcnh2Mazzanti: {
      title: 'Interplay between genetic substrate, QTc duration, and arrhythmia risk in patients with long QT syndrome',
      label: 'Mazzanti et al. · JACC 2018',
      url: 'https://doi.org/10.1016/j.jacc.2018.01.078',
      type: 'Cohort study and risk model',
      note: 'Abstract read. 1,710 patients; basis of the 1-2-3 LQTS risk calculator; LQT2 risk 130% higher than LQT1 at any QTc; only nadolol significantly reduced risk across genotypes (HR 0.38, 95% CI 0.15–0.93).'
    },
    kcnh2Khositseth: {
      title: 'Identification of a common genetic substrate underlying postpartum cardiac events in congenital long QT syndrome',
      label: 'Khositseth et al. · Heart Rhythm 2004',
      url: 'https://doi.org/10.1016/j.hrthm.2004.01.006',
      type: 'Referral cohort study',
      note: 'Abstract read. 388 patients referred for LQTS testing; personal or family postpartum events (20 weeks after delivery) in 13 of 80 with LQT2 vs 1 of 103 with LQT1.'
    },
    kcnh2Sqts: {
      title: 'Evaluation of gene validity for CPVT and short QT syndrome in sudden arrhythmic death',
      label: 'Walsh et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9009401/',
      type: 'Gene curation study',
      note: 'Abstract read. KCNH2 was the only gene definitive for short QT syndrome; its evidence rests on two variants.'
    },
    kcnh2CredibleMeds: {
      title: 'CredibleMeds QTdrugs lists, including drugs to avoid in congenital long QT syndrome',
      label: 'CredibleMeds · QTdrugs lists',
      url: 'https://crediblemeds.org/',
      type: 'Drug safety database',
      note: 'Maintained list of QT-prolonging drugs with a specific list of drugs to avoid in congenital LQTS; named by ESC-cited reviews and the 2022 genetic testing consensus. Check the live list for each prescription.'
    },
    kcnh2EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025;46:4462–4568; supersedes ESC 2018. Supports pre-pregnancy counseling and Pregnancy Heart Team care for mWHO 2.0 class II–III and above; section 6.2.1: start or continue beta-blockers at the prepregnancy dose, continue through labor and postpartum, particularly in LQT2; postpartum risk raised up to 12 months; anesthetic drugs per CredibleMeds; neonatal ECG after delivery and at 2 weeks; nadolol has higher breast-milk excretion than propranolol and is generally not preferred in lactation. mWHO 2.0 table lists LQT2 postpartum as higher risk.'
    },
    kcnh2Ehra2026: {
      title: 'Diagnosis and management of very rare primary arrhythmia syndromes in children and adults: a clinical consensus statement of the EHRA and ACNAP of the ESC',
      label: 'EHRA · Rare arrhythmia syndromes 2026',
      url: 'https://doi.org/10.1093/europace/euag184',
      type: 'European clinical consensus statement',
      note: 'Europace 2026; full text read through Europe PMC (PMC13522997). Autosomal recessive LQTS generally has a longer QTc and higher arrhythmic risk; paediatric advice (Table 2) that mexiletine may be added to beta-blockers in LQT2, with an oral loading test.'
    },
    kcnh2Nauffal: {
      title: 'Monogenic and polygenic contributions to QTc prolongation in the population',
      label: 'Nauffal et al. · Circulation 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9117504/',
      type: 'Population cohort study',
      note: 'TOPMed, 26,976 participants, 160 rare-variant carriers in 10 LQTS genes: QTc 10.9 ms longer (95% CI 7.4–14.4). Gene-level values are in supplementary Table S4, which sat behind a bot check; the earlier 55.5 ms KCNH2 figure came from a secondary review and was replaced with the published all-gene estimate.'
    },
    kcnh2Glazer: {
      title: 'Arrhythmia variant associations and reclassifications in the eMERGE-III sequencing study',
      label: 'Glazer et al. · Circulation 2022',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.121.055562',
      type: 'Prospective genomic screening cohort',
      note: 'Abstract read through Europe PMC. 21,846 participants without an indication for testing; 120 (0.6%) with P/LP arrhythmia variants; 19 of 54 with returned results had an inherited arrhythmia diagnosis, primarily LQTS.'
    },
    kcnh2Pregnancy: {
      title: 'Impact of beta-blocker therapy on pregnant women with long QT syndrome: a systematic review',
      label: 'Alrabadi et al. · Cureus 2024',
      url: 'https://doi.org/10.7759/cureus.71678',
      type: 'Systematic review of observational studies',
      note: 'Abstract read. Continuing beta-blockers through pregnancy and postpartum reduced maternal events; fetal growth restriction and bradycardia were reported, most strongly with atenolol. Low-certainty evidence.'
    }
  }
};
