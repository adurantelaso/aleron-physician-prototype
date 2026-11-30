// KCNJ2 record for the Aleron genetic reference. Heterozygous page.
// Loss-of-function variants cause Andersen-Tawil syndrome type 1; rare gain-of-function variants cause
// short QT syndrome type 3. The plan opens with a variant-type check, as the APOB record does.
export default {
  symbol: 'KCNJ2',
  meta: {
    full: 'Potassium inwardly rectifying channel subfamily J member 2',
    sub: 'Andersen-Tawil syndrome',
    tags: 'Andersen-Tawil ATS LQT7 Periodic paralysis Ventricular arrhythmia Bidirectional ventricular tachycardia U wave Short QT syndrome SQT3 Kir2.1 Channelopathy'
  },
  genotype: 'Heterozygous loss-of-function variant',
  summary: 'Loss-of-function KCNJ2 variants cause Andersen-Tawil syndrome type 1: ventricular ectopy and tachycardia with prominent U waves, episodic weakness, and subtle facial and limb features, any of which may be absent. Rare gain-of-function variants cause short QT syndrome instead.',
  table: {
    caption: 'Arrhythmia and muscle risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Cumulative risk (%)' }, { key: 'freq', label: 'Frequency in ATS cohorts (%)' } ],
    rows: [
      {
        id: 'lae',
        name: 'Life-threatening arrhythmic event',
        women: { risk: '7.9% at 5 years', freq: '14%' },
        men: { risk: '7.9% at 5 years', freq: '14%' }
      },
      {
        id: 'arrest',
        name: 'Cardiac arrest, index patients',
        women: { risk: 'Not available', freq: '8%' },
        men: { risk: 'Not available', freq: '8%' }
      },
      {
        id: 'syncope',
        name: 'Syncope',
        women: { risk: 'Not established', freq: '27%' },
        men: { risk: 'Not established', freq: '27%' }
      },
      {
        id: 'va',
        name: 'Ventricular arrhythmia',
        women: { risk: 'Not established', freq: '26%' },
        men: { risk: 'Not established', freq: '26%' }
      },
      {
        id: 'tu',
        name: 'Characteristic T–U wave pattern on ECG',
        women: { risk: 'Not available', freq: '91%' },
        men: { risk: 'Not available', freq: '91%' }
      },
      {
        id: 'paralysis',
        name: 'Periodic paralysis',
        women: { risk: 'Not established', freq: '20%' },
        men: { risk: 'Not established', freq: '20%' }
      },
      {
        id: 'dysmorphic',
        name: 'Dysmorphic features',
        women: { risk: 'Not established', freq: '57%' },
        men: { risk: 'Not established', freq: '57%' }
      },
      {
        id: 'sqts',
        name: 'Short QT syndrome (gain-of-function variants only)',
        women: { risk: 'Not established', freq: 'Not established' },
        men: { risk: 'Not established', freq: 'Not established' }
      }
    ],
    note: 'All rows pool both sexes. Referral cohorts of patients and relatives, not screened adults; cumulative risk from 118 patients.'
  },
  riskDetails: {
    notes: [
      'Expression varies even within a family with the same variant; the full triad of arrhythmia, periodic paralysis, and dysmorphic features occurs in only 4%. Registry figures (333 patients) are preliminary, from a 2026 conference report, and are not labeled as presenting or cumulative frequencies.'
    ],
    sections: [
      {
        title: 'Life-threatening arrhythmic event',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 17 of 118 (14%) over a median 6.2 years (IQR 2.7–16.5 years); 7.9% at 5 years. Mean age at enrollment 23 ± 17 years. Untreated rate 1.24 per 100 person-years. Predictors: syncope (HR 4.54), documented sustained ventricular tachycardia (HR 9.34), amiodarone (HR 268); CIs not available.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 17 of 118 (14%) over a median 6.2 years (IQR 2.7–16.5 years); 7.9% at 5 years. Mean age at enrollment 23 ± 17 years. Untreated rate 1.24 per 100 person-years. Predictors: syncope (HR 4.54), documented sustained ventricular tachycardia (HR 9.34), amiodarone (HR 268); CIs not available.'
          },
          {
            label: 'Registry',
            text: '15 of 107 patients analysed by age had an event; event-free survival 100% at age 10 years, 98% at 20 years, and 71% at 50 years. 5% of the full registry had an event during follow-up.'
          }
        ],
        sources: [ 'kcnj2Mazzanti', 'kcnj2Registry', 'kcnj2Esc' ]
      },
      {
        title: 'Cardiac arrest, index patients',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 8% of registry index patients; 20% had an ICD.' },
          { label: 'Men', text: 'Sexes pooled: 8% of registry index patients; 20% had an ICD.' }
        ],
        sources: [ 'kcnj2Registry' ]
      },
      {
        title: 'Syncope',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 27% of registry patients.' },
          { label: 'Men', text: 'Sexes pooled: 27% of registry patients.' }
        ],
        sources: [ 'kcnj2Registry', 'kcnj2Mazzanti' ]
      },
      {
        title: 'Ventricular arrhythmia',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 26% of registry patients. Frequent ectopy and bidirectional or polymorphic ventricular tachycardia, not reliably triggered by exertion or emotion, unlike CPVT.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 26% of registry patients. Frequent ectopy and bidirectional or polymorphic ventricular tachycardia, not reliably triggered by exertion or emotion, unlike CPVT.'
          }
        ],
        sources: [ 'kcnj2Registry', 'kcnj2Ehra', 'kcnj2Flecainide' ]
      },
      {
        title: 'Characteristic T–U wave pattern on ECG',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 87 of 96 carriers (91%): prolonged terminal T downslope, wide T–U junction, and biphasic or enlarged U waves. Median QTc 440 ms (IQR 28 ms) against 420 ms in normal subjects, so ATS is best not labeled long QT syndrome. U-wave abnormalities in 42% of registry index patients and 50% of relatives.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 87 of 96 carriers (91%): prolonged terminal T downslope, wide T–U junction, and biphasic or enlarged U waves. Median QTc 440 ms (IQR 28 ms) against 420 ms in normal subjects, so ATS is best not labeled long QT syndrome. U-wave abnormalities in 42% of registry index patients and 50% of relatives.'
          }
        ],
        sources: [ 'kcnj2Zhang', 'kcnj2Registry' ]
      },
      {
        title: 'Periodic paralysis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 20% of registry patients; weakness in 23%. Attacks follow prolonged rest or rest after exertion, with low, normal, or high potassium; mild permanent weakness is common.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 20% of registry patients; weakness in 23%. Attacks follow prolonged rest or rest after exertion, with low, normal, or high potassium; mild permanent weakness is common.'
          }
        ],
        sources: [ 'kcnj2Registry', 'kcnj2GeneReviews' ]
      },
      {
        title: 'Dysmorphic features',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 57%, the most common feature: low-set ears, wide-set eyes, small mandible, fifth-finger clinodactyly, syndactyly, short stature, and scoliosis. N-terminal variants trended toward more dysmorphic features and fewer arrhythmias.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 57%, the most common feature: low-set ears, wide-set eyes, small mandible, fifth-finger clinodactyly, syndactyly, short stature, and scoliosis. N-terminal variants trended toward more dysmorphic features and fewer arrhythmias.'
          }
        ],
        sources: [ 'kcnj2Registry', 'kcnj2RegistryGenetics', 'kcnj2GeneReviews' ]
      },
      {
        title: 'Short QT syndrome (gain-of-function variants only)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Gain-of-function variants in 6 patients from 5 families. Across all short QT genotypes, first cardiac arrest by age 40 years exceeds 40%; not KCNJ2-specific.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Gain-of-function variants in 6 patients from 5 families. Across all short QT genotypes, first cardiac arrest by age 40 years exceeds 40%; not KCNJ2-specific.'
          }
        ],
        sources: [ 'kcnj2Walsh', 'kcnj2Esc' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant and run rhythm checks here; refer treatment.',
      summary: 'Electrophysiology and neuromuscular neurology manage drugs, devices, and paralysis.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Loss and gain of function cause opposite diseases.',
          actions: [
            [
              'Andersen-Tawil syndrome named, or a loss-of-function variant',
              'Follow this plan. ESC considers ATS without structural heart disease with two of: prominent U waves, bidirectional or polymorphic ectopy or ventricular tachycardia, dysmorphic features, periodic paralysis, a loss-of-function variant (class 2a). Look for a second feature.',
              [ 'kcnj2Esc', 'kcnj2GeneReviews' ]
            ],
            [
              'Short QT syndrome named, or gain of function shown',
              'Short QT syndrome type 3 (ClinGen moderate), diagnosed at QTc 360 ms or less with a pathogenic variant (ESC class 1). Refer to inherited arrhythmia electrophysiology; see the short QT guidance below.',
              [ 'kcnj2ClinGen', 'kcnj2Walsh', 'kcnj2Esc' ]
            ],
            [
              'Long QT syndrome or CPVT only',
              'Ask the laboratory to review. KCNJ2 is limited for isolated long QT and disputed for CPVT, whose KCNJ2 cases are cardiac-restricted ATS. A loss-of-function variant still follows this plan.',
              [ 'kcnj2ClinGen', 'kcnj2Adler', 'kcnj2Walsh' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'Rhythm tests, drug cautions, and yearly surveillance happen here.',
          actions: [
            [
              'At result',
              '12-lead ECG: QTc in ms, enlarged U waves, wide T–U junction, ventricular ectopy. A near-normal QTc (median 440 ms) does not exclude ATS.',
              [ 'kcnj2Zhang', 'kcnj2Esc' ]
            ],
            [
              'At result',
              '24-hour Holter for ectopy burden and polymorphic or bidirectional ventricular tachycardia; echocardiogram for LV function, which guides flecainide.',
              [ 'kcnj2GeneReviews', 'kcnj2Flecainide' ]
            ],
            [
              'At result',
              'Serum potassium in mmol/L. Ask about weakness after rest or exertion; examine for dysmorphic features.',
              [ 'kcnj2GeneReviews' ]
            ],
            [
              'Every prescription',
              'Avoid QT-prolonging drugs, salbutamol inhalers, and thiazide or other potassium-wasting diuretics. Avoid amiodarone; it was strongly associated with life-threatening events (EHRA advises against it; ESC 2022 permits it only with an ICD in place). Flag the diagnosis for all prescribers.',
              [ 'kcnj2GeneReviews', 'kcnj2Mazzanti', 'kcnj2Ehra', 'kcnj2Esc' ]
            ],
            [
              'Every year, if asymptomatic',
              'Repeat the 12-lead ECG and 24-hour Holter.',
              [ 'kcnj2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for arrhythmia and muscle care',
          decision: 'Continue specialist prescriptions here.',
          actions: [
            [
              'Electrophysiology, at result',
              'Beta-blockers and/or flecainide, with or without acetazolamide, should be considered for ventricular arrhythmia (class 2a). EHRA: nadolol or propranolol first, flecainide for symptoms, verapamil if beta-blockers fail or are not tolerated. No drug has been shown to prevent life-threatening events.',
              [ 'kcnj2Esc', 'kcnj2Ehra', 'kcnj2Mazzanti' ]
            ],
            [
              'Frequent ventricular arrhythmia, including suspected ectopy-induced LV dysfunction',
              'Electrophysiology may start flecainide after excluding other structural heart disease, since class Ic drugs are otherwise avoided with reduced LV function: in 31 patients, median PVC burden fell from 22.3% to 3.8% of beats and exercise arrhythmia from 16 of 18 to 5 of 18. One had a ventricular tachycardia storm, and class I drugs can worsen weakness; titrate with rest and exercise ECGs for QRS widening.',
              [ 'kcnj2Flecainide', 'kcnj2GeneReviews', 'kcnj2Esc' ]
            ],
            [
              'Defibrillator decisions',
              'ICD after cardiac arrest or poorly tolerated sustained ventricular tachycardia (class 1); may be considered for unexplained syncope or tolerated sustained ventricular tachycardia (class 2b). Consider a loop recorder for unexplained syncope (class 2a).',
              [ 'kcnj2Esc' ]
            ],
            [
              'Neuromuscular neurology, for episodic weakness',
              'Trigger avoidance, a carbonic anhydrase inhibitor, and daily slow-release potassium reduce attacks. Written attack plan: potassium below 3.0 mmol/L, oral potassium 20–30 mEq every 15–30 minutes until normal, no more than 200 mEq in 12 hours; high potassium, carbohydrate may lower it; mild exercise may shorten an attack.',
              [ 'kcnj2GeneReviews', 'kcnj2Ehra' ]
            ]
          ]
        },
        {
          title: 'Act on events, test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope',
              'Urgent electrophysiology review; syncope raises the hazard of a life-threatening event 4.5-fold.',
              [ 'kcnj2Mazzanti', 'kcnj2Esc' ]
            ],
            [
              'Sudden weakness',
              'Check potassium the same day and follow the attack plan. Weakness after a new antiarrhythmic suggests a drug effect.',
              [ 'kcnj2GeneReviews' ]
            ],
            [
              'Pregnancy planned or under way',
              'Pre-pregnancy counseling with cardiology, maternal-fetal medicine, and genetic counseling, with the Pregnancy Heart Team at moderate or higher risk (mWHO 2.0 class II–III and above); ESC 2025 advises genetic counseling and a full clinical re-evaluation, treatment optimization, and ICD evaluation before pregnancy in inherited arrhythmia syndromes. Each child has a 50% chance of inheriting the variant; prenatal testing is possible. No ATS-specific pregnancy guidance.',
              [ 'kcnj2GeneReviews', 'kcnj2EscPregnancy' ]
            ],
            [
              'Clinical genetics, for relatives',
              'Test first-degree relatives for the familial variant (class 1). If the familial variant is not known, evaluate relatives with neurological examination, ECG, and 24-hour Holter instead. At least half of patients have an affected parent; up to half have a new variant. No drugs for asymptomatic genotype-positive relatives (EHRA); yearly ECG and Holter.',
              [ 'kcnj2Esc', 'kcnj2GeneReviews', 'kcnj2Ehra' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant and run rhythm checks here; refer treatment.',
      summary: 'Electrophysiology and neuromuscular neurology manage drugs, devices, and paralysis.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Loss and gain of function cause opposite diseases.',
          actions: [
            [
              'Andersen-Tawil syndrome named, or a loss-of-function variant',
              'Follow this plan. ESC considers ATS without structural heart disease with two of: prominent U waves, bidirectional or polymorphic ectopy or ventricular tachycardia, dysmorphic features, periodic paralysis, a loss-of-function variant (class 2a). Look for a second feature.',
              [ 'kcnj2Esc', 'kcnj2GeneReviews' ]
            ],
            [
              'Short QT syndrome named, or gain of function shown',
              'Short QT syndrome type 3 (ClinGen moderate), diagnosed at QTc 360 ms or less with a pathogenic variant (ESC class 1). Refer to inherited arrhythmia electrophysiology; see the short QT guidance below.',
              [ 'kcnj2ClinGen', 'kcnj2Walsh', 'kcnj2Esc' ]
            ],
            [
              'Long QT syndrome or CPVT only',
              'Ask the laboratory to review. KCNJ2 is limited for isolated long QT and disputed for CPVT, whose KCNJ2 cases are cardiac-restricted ATS. A loss-of-function variant still follows this plan.',
              [ 'kcnj2ClinGen', 'kcnj2Adler', 'kcnj2Walsh' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'Rhythm tests, drug cautions, and yearly surveillance happen here.',
          actions: [
            [
              'At result',
              '12-lead ECG: QTc in ms, enlarged U waves, wide T–U junction, ventricular ectopy. A near-normal QTc (median 440 ms) does not exclude ATS.',
              [ 'kcnj2Zhang', 'kcnj2Esc' ]
            ],
            [
              'At result',
              '24-hour Holter for ectopy burden and polymorphic or bidirectional ventricular tachycardia; echocardiogram for LV function, which guides flecainide.',
              [ 'kcnj2GeneReviews', 'kcnj2Flecainide' ]
            ],
            [
              'At result',
              'Serum potassium in mmol/L. Ask about weakness after rest or exertion; examine for dysmorphic features.',
              [ 'kcnj2GeneReviews' ]
            ],
            [
              'Every prescription',
              'Avoid QT-prolonging drugs, salbutamol inhalers, and thiazide or other potassium-wasting diuretics. Avoid amiodarone; it was strongly associated with life-threatening events (EHRA advises against it; ESC 2022 permits it only with an ICD in place). Flag the diagnosis for all prescribers.',
              [ 'kcnj2GeneReviews', 'kcnj2Mazzanti', 'kcnj2Ehra', 'kcnj2Esc' ]
            ],
            [
              'Every year, if asymptomatic',
              'Repeat the 12-lead ECG and 24-hour Holter.',
              [ 'kcnj2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for arrhythmia and muscle care',
          decision: 'Continue specialist prescriptions here.',
          actions: [
            [
              'Electrophysiology, at result',
              'Beta-blockers and/or flecainide, with or without acetazolamide, should be considered for ventricular arrhythmia (class 2a). EHRA: nadolol or propranolol first, flecainide for symptoms, verapamil if beta-blockers fail or are not tolerated. No drug has been shown to prevent life-threatening events.',
              [ 'kcnj2Esc', 'kcnj2Ehra', 'kcnj2Mazzanti' ]
            ],
            [
              'Frequent ventricular arrhythmia, including suspected ectopy-induced LV dysfunction',
              'Electrophysiology may start flecainide after excluding other structural heart disease, since class Ic drugs are otherwise avoided with reduced LV function: in 31 patients, median PVC burden fell from 22.3% to 3.8% of beats and exercise arrhythmia from 16 of 18 to 5 of 18. One had a ventricular tachycardia storm, and class I drugs can worsen weakness; titrate with rest and exercise ECGs for QRS widening.',
              [ 'kcnj2Flecainide', 'kcnj2GeneReviews', 'kcnj2Esc' ]
            ],
            [
              'Defibrillator decisions',
              'ICD after cardiac arrest or poorly tolerated sustained ventricular tachycardia (class 1); may be considered for unexplained syncope or tolerated sustained ventricular tachycardia (class 2b). Consider a loop recorder for unexplained syncope (class 2a).',
              [ 'kcnj2Esc' ]
            ],
            [
              'Neuromuscular neurology, for episodic weakness',
              'Trigger avoidance, a carbonic anhydrase inhibitor, and daily slow-release potassium reduce attacks. Written attack plan: potassium below 3.0 mmol/L, oral potassium 20–30 mEq every 15–30 minutes until normal, no more than 200 mEq in 12 hours; high potassium, carbohydrate may lower it; mild exercise may shorten an attack.',
              [ 'kcnj2GeneReviews', 'kcnj2Ehra' ]
            ]
          ]
        },
        {
          title: 'Act on events, test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope',
              'Urgent electrophysiology review; syncope raises the hazard of a life-threatening event 4.5-fold.',
              [ 'kcnj2Mazzanti', 'kcnj2Esc' ]
            ],
            [
              'Sudden weakness',
              'Check potassium the same day and follow the attack plan. Weakness after a new antiarrhythmic suggests a drug effect.',
              [ 'kcnj2GeneReviews' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Offer genetic counseling: each child has a 50% chance of inheriting the variant; prenatal testing is possible.',
              [ 'kcnj2GeneReviews' ]
            ],
            [
              'Clinical genetics, for relatives',
              'Test first-degree relatives for the familial variant (class 1). If the familial variant is not known, evaluate relatives with neurological examination, ECG, and 24-hour Holter instead. At least half of patients have an affected parent; up to half have a new variant. No drugs for asymptomatic genotype-positive relatives (EHRA); yearly ECG and Holter.',
              [ 'kcnj2Esc', 'kcnj2GeneReviews', 'kcnj2Ehra' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Dysmorphic features, mild learning difficulties, and executive-function problems have no adult screening schedule; assess when concerns arise.',
    sources: [ 'kcnj2GeneReviews' ]
  },
  otherGuidance: {
    title: 'Other KCNJ2 guidance',
    items: [
      {
        name: 'Short QT syndrome type 3 (gain-of-function variants)',
        text: 'ESC: ICD after cardiac arrest or sustained ventricular tachycardia (class 1) or arrhythmic syncope (class 2a); consider a loop recorder in young patients (class 2a); quinidine may be considered if an ICD is indicated but declined, or with a family history of sudden death (class 2b); avoid QT-shortening drugs such as nicorandil. Hydroquinidine lengthens the QT in asymptomatic carriers without proven protection; EHRA advises no active treatment with a normal QTc.',
        sources: [ 'kcnj2Esc', 'kcnj2Wilde', 'kcnj2Ehra' ]
      }
    ]
  },
  closingNote: null,
  details: [
    {
      title: 'Severity',
      text: 'Most patients stay event-free through young adulthood, with risk accumulating later. Prevalence is about 1 in 1,000,000.',
      sources: [ 'kcnj2Mazzanti', 'kcnj2Registry', 'kcnj2Esc' ]
    },
    {
      title: 'Association evidence',
      text: 'Consensus lists KCNJ2 as definitive for ATS; 97% of tested registry patients carried a variant. ClinGen has no ATS curation and rates KCNJ2 moderate for short QT syndrome, limited for isolated long QT syndrome, disputed for CPVT, and no known relationship for congenital heart disease.',
      sources: [ 'kcnj2Wilde', 'kcnj2Registry', 'kcnj2ClinGen', 'kcnj2Adler', 'kcnj2Walsh' ]
    },
    {
      title: 'Variant location',
      text: '69 distinct variants in 327 registry patients, 89.9% missense, with hotspots at residues 67, 82, and 218. Phenotype varies even with the same hotspot variant.',
      sources: [ 'kcnj2RegistryGenetics' ]
    },
    {
      title: 'Treatment evidence',
      text: 'Beta-blockers and class Ic drugs reduce ectopy but did not lower the event rate: 1.37 per 100 person-years on beta-blockers alone and 1.46 with class Ic drugs, against 1.24 untreated. Amiodarone is proarrhythmic in ATS; ablation of the ectopy substrate is ineffective.',
      sources: [ 'kcnj2Mazzanti', 'kcnj2Ehra' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No two-copy KCNJ2 condition is established, and this plan is unstudied in that setting. Refer to clinical genetics.',
    sources: [ 'kcnj2GeneReviews' ]
  },
  notes: [
    'Recommendation classes follow the 2022 ESC guideline on ventricular arrhythmias and sudden cardiac death, read from the open-access publisher PDF held in the University of Pavia repository (Recommendation Tables 2, 42, and 46). GeneReviews Andersen-Tawil syndrome (revision June 2018) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check. The 2026 EHRA consensus was read in full, but its strength-of-evidence symbols did not extract. Only abstracts were read for the 118-patient cohort and the 2026 registry, which is unpublished beyond conference abstracts. The 2013 HRS/EHRA/APHRS consensus was not accessible.',
    'Guidance differs on asymptomatic carriers: EHRA advises against drug treatment for asymptomatic genotype-positive relatives, while the ESC table addresses treatment only for ventricular arrhythmia. Figures are cumulative or point frequencies in referral cohorts, not remaining risk at the patient’s age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'kcnj2Esc', 'kcnj2GeneReviews', 'kcnj2Ehra', 'kcnj2Mazzanti', 'kcnj2Registry' ],
  sources: {
    kcnj2Esc: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC 2022 · Sections 7.2.3, 7.2.7',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Recommendation Table 42: genetic testing in suspected ATS (1, C); ATS considered with two of five features (2a, C); ICD after cardiac arrest or not-tolerated sustained VT (1, C); beta-blockers and/or flecainide with or without acetazolamide (2a, C); loop recorder for unexplained syncope (2a, C); ICD for unexplained syncope or tolerated VT (2b, C). Table 46 for short QT syndrome; Table 2 cascade testing (1, C). Prevalence 1:1,000,000; 7.9% 5-year risk.'
    },
    kcnj2EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025;46:4462–4568; supersedes ESC 2018. Supports pre-pregnancy counseling with Pregnancy Heart Team care for mWHO 2.0 class II–III and above, and (section 6.2, primary arrhythmia syndromes) genetic counselling, complete clinical re-evaluation, optimization of treatment, and ICD evaluation before pregnancy. Andersen-Tawil syndrome is not addressed specifically.'
    },
    kcnj2GeneReviews: {
      title: 'Andersen-Tawil syndrome',
      label: 'GeneReviews · Veerapandiyan, Statland, Tawil 2018',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1264/',
      type: 'Clinical reference · Revision June 2018',
      note: 'Summary read through Europe PMC (PMID 20301441). Features; attack treatment with oral potassium below 3.0 mmol/L; carbonic anhydrase inhibitors and slow-release potassium; ICD for tachycardia-induced syncope; flecainide for frequent ventricular arrhythmia with reduced LV function; caution with class I drugs; yearly ECG and Holter; agents to avoid; relatives; inheritance.'
    },
    kcnj2Mazzanti: {
      title: 'Natural history and risk stratification in Andersen-Tawil syndrome type 1',
      label: 'Mazzanti et al. · J Am Coll Cardiol 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32299589/',
      type: 'Multicenter cohort',
      note: 'Abstract read. 118 patients from 57 families: 7.9% 5-year risk of a life-threatening event; hazard ratios for syncope, sustained VT, and amiodarone; event rates untreated and on therapy.'
    },
    kcnj2Registry: {
      title: 'Phenotypic heterogeneity in Andersen-Tawil syndrome: insights from the International ATS Registry',
      label: 'Bhardwaj et al. · Europace 2026 (abstract)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13301125/',
      type: 'Registry conference abstract',
      note: '333 patients diagnosed by ESC 2022 criteria: feature frequencies, syncope 27%, cardiac arrest in 8% of index patients, therapy use, event-free survival by age. Not peer-reviewed as a full paper.'
    },
    kcnj2RegistryGenetics: {
      title: 'Genetic variability in Andersen-Tawil syndrome: insights from the international ATS Registry',
      label: 'Jacobsen et al. · Europace 2026 (abstract)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13300814/',
      type: 'Registry conference abstract',
      note: '327 patients: KCNJ2 variant in 97% of those tested; 69 variants, 89.9% missense; hotspots at residues 67, 82, and 218; N-terminal trend toward dysmorphic features.'
    },
    kcnj2Zhang: {
      title: 'Electrocardiographic features in Andersen-Tawil syndrome patients with KCNJ2 mutations: characteristic T-U-wave patterns predict the KCNJ2 genotype',
      label: 'Zhang et al. · Circulation 2005',
      url: 'https://pubmed.ncbi.nlm.nih.gov/15911703/',
      type: 'ECG cohort study',
      note: 'Abstract read. Characteristic T–U patterns in 91% of 96 carriers; median QTc 440 ms versus 420 ms in normal subjects.'
    },
    kcnj2Flecainide: {
      title: 'Flecainide for the treatment of Andersen-Tawil syndrome',
      label: 'Mann et al. · JACC Clin Electrophysiol 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/40372332/',
      type: 'Multicenter cohort',
      note: 'Abstract read. 31 patients, median dose 150 mg daily: exercise-test arrhythmia 16 of 18 to 5 of 18; PVC burden 22.3% to 3.8%; one VT storm; titrate with rest and exercise ECG.'
    },
    kcnj2Ehra: {
      title: 'Diagnosis and management of very rare primary arrhythmia syndromes in children and adults: an EHRA clinical consensus statement',
      label: 'Sarquella-Brugada et al. · Europace 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13522997/',
      type: 'European expert consensus',
      note: 'Full text read; strength symbols not extracted. ATS: beta-blockers first line, flecainide with symptoms, acetazolamide and potassium for paralysis, verapamil as an alternative, no amiodarone, ICD after arrest, no drugs for asymptomatic genotype-positive relatives; ablation ineffective. Short QT: no active treatment with a normal QTc.'
    },
    kcnj2Wilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'KCNJ2 definitive for ATS; KCNJ2 testing in suspected ATS; KCNJ2 a CPVT phenocopy gene; moderate for short QT syndrome; hydroquinidine prolongs QT in asymptomatic carriers without proven protection.'
    },
    kcnj2ClinGen: {
      title: 'KCNJ2 gene-disease validity curations',
      label: 'ClinGen · KCNJ2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:6263',
      type: 'Curated gene resource',
      note: 'Downloaded October 2026: moderate for short QT syndrome (2020); limited for long QT syndrome (2020); disputed for CPVT (2021); no known relationship for congenital heart disease (2024); no ATS curation listed.'
    },
    kcnj2Adler: {
      title: 'An international, multicentered, evidence-based reappraisal of genes reported to cause congenital long QT syndrome',
      label: 'Adler et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7017940/',
      type: 'Gene curation study',
      note: 'Limited evidence for KCNJ2 in isolated LQTS; definitive for ATS, whose cardiac findings are QT-U abnormalities rather than typical QT prolongation.'
    },
    kcnj2Walsh: {
      title: 'Evaluation of gene validity for CPVT and short QT syndrome in sudden arrhythmic death',
      label: 'Walsh et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9009401/',
      type: 'Gene curation study',
      note: 'KCNJ2 disputed for CPVT (cases judged cardiac-restricted ATS); moderate for short QT syndrome, with gain-of-function variants in 6 patients from 5 families.'
    }
  }
};
