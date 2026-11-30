// PKP2 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
export default {
  symbol: 'PKP2',
  meta: {
    full: 'Plakophilin 2',
    sub: 'Arrhythmogenic cardiomyopathy',
    tags: 'ARVC ARVD arrhythmogenic right ventricular cardiomyopathy arrhythmogenic cardiomyopathy ventricular tachycardia sudden cardiac death desmosome heart'
  },
  genotype: 'Heterozygous',
  summary: 'PKP2 is the most common genetic cause of arrhythmogenic right ventricular cardiomyopathy (ARVC), which causes ventricular arrhythmias and sudden death, usually from the teens to middle age. Over half of carrier relatives in affected families develop ARVC; carriers found by population sequencing rarely do.',
  table: {
    caption: 'Arrhythmogenic cardiomyopathy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'rel', label: 'Relatives in affected families (%)' },
      { key: 'unsel', label: 'Unselected carriers (%)' },
      { key: 'odds', label: 'Odds ratio (OR)' }
    ],
    rows: [
      {
        id: 'definite-arvc',
        name: 'Definite ARVC (2010 Task Force Criteria)',
        women: { rel: '58%', unsel: 'Not established', odds: 'Not established' },
        men: { rel: '58%', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'arvc-records',
        name: 'Features consistent with ARVC in health records (truncating variants; not Task Force Criteria)',
        women: { rel: 'Not established', unsel: '1.6%', odds: 'Not established' },
        men: { rel: 'Not established', unsel: '1.6%', odds: 'Not established' }
      },
      {
        id: 'sustained-va',
        name: 'Sustained ventricular arrhythmia or sudden cardiac death',
        women: { rel: '12%', unsel: 'Not established', odds: 'Not established' },
        men: { rel: '12%', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'va-pooled',
        name: 'Ventricular arrhythmia diagnosis, any ARVC gene (pooled)',
        women: { rel: 'Not established', unsel: 'Not established', odds: '5.85' },
        men: { rel: 'Not established', unsel: 'Not established', odds: '5.85' }
      },
      {
        id: 'af',
        name: 'Atrial fibrillation',
        women: { rel: 'Not established', unsel: '7.9%', odds: '2.11', preliminary: true },
        men: { rel: 'Not established', unsel: '7.9%', odds: '2.11', preliminary: true }
      }
    ],
    note: 'Relatives: median 8.5 years of follow-up from median age 31 years. Unselected: UK Biobank, ages about 40–70 years at recruitment; ARVC features taken from health-record and procedural data, with cardiac imaging in few carriers. All rows pool both sexes; Evidence gives definite ARVC findings by sex. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'An adult panel finding without family history is closer to the unselected setting.',
      'No published odds ratio compares PKP2 carriers with non-carriers for ARVC itself; the sex figures are hazard ratios. An unestablished figure does not mean zero risk.'
    ],
    sections: [
      {
        title: 'Definite ARVC (2010 Task Force Criteria)',
        rows: [
          {
            label: 'Relatives',
            text: '295 carrier relatives, 145 families (median age 30.9 years, 41% men): 110 (37%) definite at baseline; 62 of 185 (34%) progressed over median 8.5 years; 172 of 295 (58%) at last follow-up. Diagnosis before age 14 years was rare (1 of 110). Ages 20–40 years progressed faster than 40 years or older (HR 2.33); borderline relatives faster than phenotype-negative (median 4.1 versus 7.7 years). Older series: 49% of carriers in 9 families met 1994 criteria (31% excluding probands); 37% of 117 at-risk relatives, mostly PKP2, met 2010 criteria at first evaluation. ARVC families: 40% (95% CI 34–46%) diagnosed between ages 20 and 50 years.'
          },
          {
            label: 'Women',
            text: 'HR 2.38 for definite ARVC (2025 family cohort; a hazard ratio, not an odds ratio).'
          },
          {
            label: 'Men',
            text: 'More structural and conduction abnormalities (2006 series) and earlier, more severe arrhythmias in larger cohorts.'
          },
          {
            label: 'Unselected carriers',
            text: 'Task Force Criteria not applied. 3 of 193 UK Biobank truncating-variant carriers (1.6%) had features consistent with ARVC in health-record and procedural data; carriers were 0.10% of 200,643 participants, mean age 58 years at recruitment. Geisinger screening: overt cardiomyopathy in at most 1 of 24 PKP2 carriers.'
          },
          {
            label: 'Odds ratio',
            text: 'Not established. A variant-level allele-frequency comparison (25 truncating variants, ARVC probands versus biobank, assumed prevalence 1 in 5,000) gave 0.047 (95% CI 0.001–0.268), not a carrier risk; only p.Arg79* favored ARVC.'
          }
        ],
        sources: [
          'pkp2Muller',
          'pkp2Dalal',
          'pkp2ClinGenAction',
          'pkp2TeRiele',
          'pkp2Hrs',
          'pkp2Bhonsale',
          'pkp2Hylind',
          'pkp2Carruth'
        ]
      },
      {
        title: 'Sustained ventricular arrhythmia or sudden cardiac death',
        rows: [
          {
            label: 'Relatives',
            text: '35 of 295 (12%) had sustained VT, VF, appropriate ICD therapy, or sudden cardiac arrest or death over median 8.5 years: 1.4% per year (95% CI 0.9–1.8%). All events followed a definite diagnosis; after it, 2.7% per year (95% CI 1.7–3.5%). Youngest event at 14 years. 562 mixed-genotype family members: sustained arrhythmia in 11% with a pathogenic variant versus 1% without.'
          },
          { label: 'Unselected carriers', text: 'Not established for PKP2 alone.' }
        ],
        sources: [ 'pkp2Muller', 'pkp2Groeneweg' ]
      },
      {
        title: 'Ventricular arrhythmia diagnosis, any ARVC gene (pooled)',
        rows: [
          {
            label: 'Women',
            text: 'OR 5.85 (95% CI 1.98–14.40; sexes pooled) for a recorded ventricular arrhythmia in UK Biobank carriers of any ARVC-gene variant without a cardiomyopathy or heart failure diagnosis, against genotype-negative controls. 347 carriers (1 in 578, median age 57 years), 53% PKP2. Cardiomyopathy or heart failure diagnosis in 1.2%, not different from controls (P=0.172); similar cardiovascular mortality. Ventricular arrhythmia or CMR abnormality in 3.2% of undiagnosed carriers; CMR in only 33.'
          },
          {
            label: 'Men',
            text: 'OR 5.85 (95% CI 1.98–14.40; sexes pooled) for a recorded ventricular arrhythmia in UK Biobank carriers of any ARVC-gene variant without a cardiomyopathy or heart failure diagnosis, against genotype-negative controls. 347 carriers (1 in 578, median age 57 years), 53% PKP2. Cardiomyopathy or heart failure diagnosis in 1.2%, not different from controls (P=0.172); similar cardiovascular mortality. Ventricular arrhythmia or CMR abnormality in 3.2% of undiagnosed carriers; CMR in only 33.'
          }
        ],
        sources: [ 'pkp2Bourfiss' ]
      },
      {
        title: 'Atrial fibrillation',
        rows: [
          {
            label: 'Unselected carriers',
            text: '7.9% of 193 UK Biobank truncating-variant carriers versus 4.3% of other participants (OR 2.11, P=0.005; no CI reported). Not replicated.'
          },
          { label: 'Relatives', text: 'Not established.' }
        ],
        sources: [ 'pkp2Hylind' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate surveillance and exercise advice here; refer diagnosis and ICD decisions.',
      summary: 'Phenotype, not genotype, drives treatment.',
      steps: [
        {
          title: 'Set the baseline evaluation',
          decision: 'A panel result is a reason to look, not a diagnosis.',
          actions: [
            [
              'At result',
              'Take a 3-generation family history (HRS class 1): sudden or unexplained death, especially young or exertional, cardiomyopathy, and ICDs. Ask about palpitations, presyncope, syncope, and exertional symptoms.',
              [ 'pkp2Hrs' ]
            ],
            [
              'At result',
              'Order a 12-lead ECG, 24-hour Holter with PVC count, and cardiac imaging (HRS class 1), preferably contrast cardiac MRI (ESC 2023 class 2a, level B in genotype-positive, phenotype-negative relatives).',
              [ 'pkp2Hrs', 'pkp2Esc2023' ]
            ],
            [
              'As an adjunct',
              'Exercise ECG may expose latent ventricular ectopy (HRS class 2b).',
              [ 'pkp2Hrs' ]
            ],
            [
              'Found by panel screening, no family history',
              'Do not count the variant as a major diagnostic criterion; decide from the findings. Without it, 1 of 59 evaluated desmosomal carriers in Geisinger screening met definite criteria.',
              [ 'pkp2Carruth' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise at first visit',
          decision: 'Exercise dose is the one consistently supported modifiable factor.',
          actions: [
            [
              'Genotype-positive, phenotype-negative',
              'Counsel that competitive or frequent high-intensity endurance exercise raises the chance of ARVC and ventricular arrhythmias (HRS class 1). Avoiding high-intensity exercise, including competitive sport: ESC 2023 class 2b; 2015 task force class 2a.',
              [ 'pkp2Hrs', 'pkp2Esc2023', 'pkp2Itf2015' ]
            ],
            [
              'How much is reasonable',
              'Encourage regular low-to-moderate activity. In 101 desmosomal relatives (81% PKP2), 1 exercising below 650 MET-hours per year (the AHA minimum) met criteria or had sustained arrhythmia, against 50% above it (adjusted OR 0.03, 95% CI 0.003–0.26). Endurance athletes met criteria in 82% versus 35% (87 carriers).',
              [ 'pkp2Wang2020', 'pkp2James2013', 'pkp2GuidelineReview' ]
            ],
            [
              'Found by screening',
              'Restriction is unstudied in these lower-penetrance carriers; make it a shared decision, not a prohibition.',
              [ 'pkp2Hrs' ]
            ],
            [
              'Definite ARVC',
              'No competitive or frequent high-intensity endurance exercise (HRS class 3). ESC 2023: no moderate- or high-intensity exercise, including competitive sport (class 3).',
              [ 'pkp2Hrs', 'pkp2Esc2023' ]
            ]
          ]
        },
        {
          title: 'Keep surveillance on schedule',
          decision: 'Electrical changes usually precede structural ones.',
          actions: [
            [
              'Phenotype-negative carriers',
              'Evaluation every 1–3 years with 12-lead ECG, ambulatory ECG, and imaging, from age 10–12 years in relatives (HRS class 1). 2015 task force: every 2–3 years, mainly through adolescence and young adulthood. ESC 2023: long-term follow-up (class 1).',
              [ 'pkp2Hrs', 'pkp2Itf2015', 'pkp2GuidelineReview' ]
            ],
            [
              'PKP2 option: phenotype-negative, under 40 years or symptomatic',
              'ECG and Holter every 2 years; full evaluation with imaging every 4 years. From one 295-relative cohort, designed so diagnosis preceded arrhythmia by more than 5 years; not in a guideline.',
              [ 'pkp2Muller' ]
            ],
            [
              'PKP2 option: phenotype-negative, 40 years or older, asymptomatic',
              'Full evaluation every 5 years under the same algorithm, against every 1–3 years under HRS (class 1); not in a guideline.',
              [ 'pkp2Muller', 'pkp2Hrs' ]
            ],
            [
              'Borderline ARVC (one minor criterion beyond the family or genetic criterion)',
              'ECG and Holter yearly; full evaluation every 2 years. Borderline relatives progressed about 5 times faster.',
              [ 'pkp2Muller' ]
            ],
            [
              'Imaging choice',
              'Contrast cardiac MRI periodically where available; echocardiography between MRI studies.',
              [ 'pkp2GuidelineReview', 'pkp2EscCommentary', 'pkp2Hrs' ]
            ],
            [
              'At each visit',
              'Compare with prior tracings; ask about palpitations, presyncope, and syncope. Refer early for new T-wave inversion, more than 500 PVCs per 24 hours, or nonsustained VT.',
              [ 'pkp2GuidelineReview', 'pkp2TeRiele', 'pkp2Hrs' ]
            ]
          ]
        },
        {
          title: 'Refer diagnosis and ICD decisions',
          decision: 'Carry the specialist plan forward here.',
          actions: [
            [
              'Inherited cardiac disease clinic, at baseline',
              'Refer for genetic counseling, variant classification review, and review of baseline studies, ideally in a multidisciplinary cardiac genetics service. Recheck the classification if reissued.',
              [ 'pkp2Hrs' ]
            ],
            [
              'Definite ARVC',
              'Electrophysiology estimates 5-year sustained arrhythmia risk with the updated (corrected) 2019 ARVC risk calculator (arvcrisk.com; ESC 2023 class 2a, level B). It discriminates best in PKP2 carriers but overestimated risk in external validation.',
              [ 'pkp2RiskCalc', 'pkp2RiskGenotype', 'pkp2Esc2023' ]
            ],
            [
              'ICD decision, by electrophysiology',
              'Recommended after cardiac arrest or poorly tolerated sustained VT (class 1); reasonable after arrhythmic syncope or tolerated sustained VT (class 2a). Primary prevention: HRS weighs major factors (NSVT, inducible VT, LVEF 49% or lower) and minor ones (more than 1,000 PVCs per 24 hours, RV dysfunction, proband status, 2 or more desmosomal variants; male sex, the fifth minor factor, does not apply). ICD reasonable (2a) with 3 major, 2 major plus 2 minor, or 1 major plus 4 minor factors; may be reasonable (2b) with 2 major, 1 major plus 2 minor, or 4 minor; NSVT and PVC count are not both counted. ESC 2023 weighs arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, and inducible sustained VT (class 2a, level B). Decide with the patient.',
              [ 'pkp2Hrs', 'pkp2Esc2023' ]
            ],
            [
              'Healthy carrier with no phenotype',
              'No prophylactic ICD, beta-blocker, or antiarrhythmic drug on genotype alone (2015 task force class 3; HRS: no support for long-term beta-blockers).',
              [ 'pkp2Itf2015', 'pkp2Hrs' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Syncope, presyncope, or sustained palpitations, especially exertional',
              'Urgent cardiology or electrophysiology review with ECG and ambulatory monitoring.',
              [ 'pkp2Hrs' ]
            ],
            [
              'New criterion on ECG, Holter, or imaging',
              'Refer to the inherited cardiac disease clinic to reassess diagnosis and arrhythmic risk.',
              [ 'pkp2Hrs', 'pkp2TeRiele' ]
            ],
            [
              'Falling LVEF or heart failure symptoms',
              'Cardiology starts heart failure therapy: standard guidelines for LV dysfunction; ACE inhibitors or ARBs, beta-blockers, aldosterone antagonists, and diuretics are reasonable for symptomatic RV dysfunction (HRS class 2a).',
              [ 'pkp2Hrs' ]
            ],
            [
              'Considering pregnancy',
              'Before conception, offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025). If taking heart failure drugs, stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'pkp2EscPregnancy2025', 'pkp2EscPregnancyReview', 'pkp2Pregnancy' ]
            ],
            [
              'Clinical genetics',
              'Offer cascade testing to first-degree relatives with pretest counseling; each child has a 50% chance of inheriting it. Carriers start evaluation at age 10–12 years (HRS); the PKP2 cohort supports 8–10 years, since one event occurred at 14 years. Relatives who test negative with a normal evaluation can be released (class 2b).',
              [ 'pkp2Hrs', 'pkp2Esc2023' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate surveillance and exercise advice here; refer diagnosis and ICD decisions.',
      summary: 'Phenotype, not genotype, drives treatment.',
      steps: [
        {
          title: 'Set the baseline evaluation',
          decision: 'A panel result is a reason to look, not a diagnosis.',
          actions: [
            [
              'At result',
              'Take a 3-generation family history (HRS class 1): sudden or unexplained death, especially young or exertional, cardiomyopathy, and ICDs. Ask about palpitations, presyncope, syncope, and exertional symptoms.',
              [ 'pkp2Hrs' ]
            ],
            [
              'At result',
              'Order a 12-lead ECG, 24-hour Holter with PVC count, and cardiac imaging (HRS class 1), preferably contrast cardiac MRI (ESC 2023 class 2a, level B in genotype-positive, phenotype-negative relatives).',
              [ 'pkp2Hrs', 'pkp2Esc2023' ]
            ],
            [
              'As an adjunct',
              'Exercise ECG may expose latent ventricular ectopy (HRS class 2b).',
              [ 'pkp2Hrs' ]
            ],
            [
              'Found by panel screening, no family history',
              'Do not count the variant as a major diagnostic criterion; decide from the findings. Without it, 1 of 59 evaluated desmosomal carriers in Geisinger screening met definite criteria.',
              [ 'pkp2Carruth' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise at first visit',
          decision: 'Exercise dose is the one consistently supported modifiable factor.',
          actions: [
            [
              'Genotype-positive, phenotype-negative',
              'Counsel that competitive or frequent high-intensity endurance exercise raises the chance of ARVC and ventricular arrhythmias (HRS class 1). Avoiding high-intensity exercise, including competitive sport: ESC 2023 class 2b; 2015 task force class 2a.',
              [ 'pkp2Hrs', 'pkp2Esc2023', 'pkp2Itf2015' ]
            ],
            [
              'How much is reasonable',
              'Encourage regular low-to-moderate activity. In 101 desmosomal relatives (81% PKP2), 1 exercising below 650 MET-hours per year (the AHA minimum) met criteria or had sustained arrhythmia, against 50% above it (adjusted OR 0.03, 95% CI 0.003–0.26). Endurance athletes met criteria in 82% versus 35% (87 carriers).',
              [ 'pkp2Wang2020', 'pkp2James2013', 'pkp2GuidelineReview' ]
            ],
            [
              'Found by screening',
              'Restriction is unstudied in these lower-penetrance carriers; make it a shared decision, not a prohibition.',
              [ 'pkp2Hrs' ]
            ],
            [
              'Definite ARVC',
              'No competitive or frequent high-intensity endurance exercise (HRS class 3). ESC 2023: no moderate- or high-intensity exercise, including competitive sport (class 3).',
              [ 'pkp2Hrs', 'pkp2Esc2023' ]
            ]
          ]
        },
        {
          title: 'Keep surveillance on schedule',
          decision: 'Electrical changes usually precede structural ones.',
          actions: [
            [
              'Phenotype-negative carriers',
              'Evaluation every 1–3 years with 12-lead ECG, ambulatory ECG, and imaging, from age 10–12 years in relatives (HRS class 1). 2015 task force: every 2–3 years, mainly through adolescence and young adulthood. ESC 2023: long-term follow-up (class 1).',
              [ 'pkp2Hrs', 'pkp2Itf2015', 'pkp2GuidelineReview' ]
            ],
            [
              'PKP2 option: phenotype-negative, under 40 years or symptomatic',
              'ECG and Holter every 2 years; full evaluation with imaging every 4 years. From one 295-relative cohort, designed so diagnosis preceded arrhythmia by more than 5 years; not in a guideline.',
              [ 'pkp2Muller' ]
            ],
            [
              'PKP2 option: phenotype-negative, 40 years or older, asymptomatic',
              'Full evaluation every 5 years under the same algorithm, against every 1–3 years under HRS (class 1); not in a guideline.',
              [ 'pkp2Muller', 'pkp2Hrs' ]
            ],
            [
              'Borderline ARVC (one minor criterion beyond the family or genetic criterion)',
              'ECG and Holter yearly; full evaluation every 2 years. Borderline relatives progressed about 5 times faster.',
              [ 'pkp2Muller' ]
            ],
            [
              'Imaging choice',
              'Contrast cardiac MRI periodically where available; echocardiography between MRI studies.',
              [ 'pkp2GuidelineReview', 'pkp2EscCommentary', 'pkp2Hrs' ]
            ],
            [
              'At each visit',
              'Compare with prior tracings; ask about palpitations, presyncope, and syncope. Refer early for new T-wave inversion, more than 500 PVCs per 24 hours, or nonsustained VT.',
              [ 'pkp2GuidelineReview', 'pkp2TeRiele', 'pkp2Hrs' ]
            ]
          ]
        },
        {
          title: 'Refer diagnosis and ICD decisions',
          decision: 'Carry the specialist plan forward here.',
          actions: [
            [
              'Inherited cardiac disease clinic, at baseline',
              'Refer for genetic counseling, variant classification review, and review of baseline studies, ideally in a multidisciplinary cardiac genetics service. Recheck the classification if reissued.',
              [ 'pkp2Hrs' ]
            ],
            [
              'Definite ARVC',
              'Electrophysiology estimates 5-year sustained arrhythmia risk with the updated (corrected) 2019 ARVC risk calculator (arvcrisk.com; ESC 2023 class 2a, level B). It discriminates best in PKP2 carriers but overestimated risk in external validation.',
              [ 'pkp2RiskCalc', 'pkp2RiskGenotype', 'pkp2Esc2023' ]
            ],
            [
              'ICD decision, by electrophysiology',
              'Recommended after cardiac arrest or poorly tolerated sustained VT (class 1); reasonable after arrhythmic syncope or tolerated sustained VT (class 2a). Primary prevention: HRS weighs major factors (NSVT, inducible VT, LVEF 49% or lower) and minor ones (male sex, which always counts for him, more than 1,000 PVCs per 24 hours, RV dysfunction, proband status, 2 or more desmosomal variants). ICD reasonable (2a) with 3 major, 2 major plus 2 minor, or 1 major plus 4 minor factors; may be reasonable (2b) with 2 major, 1 major plus 2 minor, or 4 minor; NSVT and PVC count are not both counted. ESC 2023 weighs arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, and inducible sustained VT (class 2a, level B). Decide with the patient.',
              [ 'pkp2Hrs', 'pkp2Esc2023' ]
            ],
            [
              'Healthy carrier with no phenotype',
              'No prophylactic ICD, beta-blocker, or antiarrhythmic drug on genotype alone (2015 task force class 3; HRS: no support for long-term beta-blockers).',
              [ 'pkp2Itf2015', 'pkp2Hrs' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Syncope, presyncope, or sustained palpitations, especially exertional',
              'Urgent cardiology or electrophysiology review with ECG and ambulatory monitoring.',
              [ 'pkp2Hrs' ]
            ],
            [
              'New criterion on ECG, Holter, or imaging',
              'Refer to the inherited cardiac disease clinic to reassess diagnosis and arrhythmic risk.',
              [ 'pkp2Hrs', 'pkp2TeRiele' ]
            ],
            [
              'Falling LVEF or heart failure symptoms',
              'Cardiology starts heart failure therapy: standard guidelines for LV dysfunction; ACE inhibitors or ARBs, beta-blockers, aldosterone antagonists, and diuretics are reasonable for symptomatic RV dysfunction (HRS class 2a).',
              [ 'pkp2Hrs' ]
            ],
            [
              'Clinical genetics',
              'Offer cascade testing to first-degree relatives with pretest counseling; each child has a 50% chance of inheriting it. Carriers start evaluation at age 10–12 years (HRS); the PKP2 cohort supports 8–10 years, since one event occurred at 14 years. Relatives who test negative with a normal evaluation can be released (class 2b).',
              [ 'pkp2Hrs', 'pkp2Esc2023' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: { text: 'Atrial fibrillation has no gene-specific screening.', sources: [ 'pkp2Hylind' ] },
  otherGuidance: {
    title: 'Other PKP2-related care',
    items: [
      {
        name: 'Pregnancy',
        text: 'ARVC, not PKP2-specific: 120 women, 224 pregnancies, 12 cardiac events (1 sustained VT, 1 heart failure admission); no effect on long-term survival; lower LVEF predicted events. Once ARVC is diagnosed, offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025).',
        sources: [ 'pkp2Pregnancy', 'pkp2EscPregnancy2025' ],
        populations: [ 'women' ]
      },
      {
        name: 'Brugada syndrome, CPVT, and dilated cardiomyopathy',
        text: 'ClinGen: disputed for all three. Do not screen for them or attribute them to this result.',
        sources: [ 'pkp2ClinGen' ]
      }
    ]
  },
  closingNote: 'After diagnosis or an ICD, follow electrophysiology; ESC 2023 suggests ECG and echocardiography every 1–2 years, yearly ambulatory monitoring, and CMR every 2–5 years.',
  details: [
    {
      title: 'Severity',
      text: 'ARVC causes up to 20% of sudden deaths in the young in some series. Among 1,001 patients and relatives, cardiac mortality was 6% and transplantation 4%; sudden death occurred in 16% of probands without an ICD against 0.6% with one.',
      sources: [ 'pkp2Hrs', 'pkp2Groeneweg' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for autosomal dominant ARVC (2018); moderately actionable for sudden cardiac death in adults. PKP2 accounts for about half of pathogenic ARVC-gene findings in the population.',
      sources: [ 'pkp2ClinGen', 'pkp2ClinGenAction', 'pkp2James2021', 'pkp2Bourfiss' ]
    },
    {
      title: 'What raises penetrance',
      text: 'Endurance exercise, a second desmosomal variant, and age 20–40 years. An additional desmosomal variant: OR 4.7 (95% CI 1.1–20.4) for penetrant disease; more than 1 pathogenic variant: VT or VF earlier (mean age 28 years), with more heart failure and transplantation.',
      sources: [ 'pkp2Quarta', 'pkp2Bhonsale', 'pkp2James2013', 'pkp2Muller' ]
    },
    {
      title: 'Variant type',
      text: 'Most are truncating. Missense and truncating carriers had similar arrhythmia penetrance. Many truncating variants are also carried by people who never develop disease.',
      sources: [ 'pkp2Bhonsale', 'pkp2Hylind' ]
    },
    {
      title: 'Treatment if ARVC develops',
      text: 'ESC 2023: beta-blockers are recommended with ventricular ectopy, NSVT, or VT (class I, level C); if symptoms persist, amiodarone (IIa C) or flecainide added to a beta-blocker (IIa C). HRS: beta-blockers reasonable in ACM without an ICD (2a).',
      sources: [ 'pkp2Esc2023', 'pkp2Hrs' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the heterozygous guidance. Biallelic loss-of-function variants cause perinatal-onset, often lethal biventricular dilated cardiomyopathy with excessive trabeculation and ventricular septal defects, in a few families; one homozygous truncating variant with hypoplastic left heart syndrome. Heterozygous parents had normal ECG and echocardiography. If both partners carry a PKP2 loss-of-function variant, refer to clinical genetics before conception.',
    sources: [ 'pkp2Gibb', 'pkp2Katanyuwong', 'pkp2Verhagen', 'pkp2Li' ]
  },
  notes: [
    'Surveillance, exercise, and ICD guidance follow the 2019 HRS expert consensus on arrhythmogenic cardiomyopathy, read in its accepted-manuscript copy with class and level recorded. ESC 2023 classes for CMR in genotype-positive, phenotype-negative relatives (IIa B), beta-blockers (I C), amiodarone and flecainide added to a beta-blocker (IIa C each), ICD high-risk features and the updated 2019 risk calculator (IIa B each), and exercise (IIb C in carriers; III B in ARVC) were read in the full guideline PDF; the 2025 systematic review of ACM guidelines lists CMR as IIa C, which the primary text does not support.',
    'Muller 2025 reports HR 2.33 for ages 20–40 years in the full text and 2.23 in the abstract; the full-text value is shown. Carruth 2021 reports no overt cardiomyopathy among 24 PKP2 carriers in its results but one PKP2 carrier with an ARVC phenotype in its conclusion; the page says at most 1.',
    'The 2022 ESC ventricular arrhythmia guideline could not be read past its device-therapy chapter, and GeneReviews (Arrhythmogenic Right Ventricular Cardiomyopathy Overview, revised May 11, 2023) sat behind a bot check that was not bypassed; neither is cited for any point. The ClinGen actionability report was read as a secondary summary of older guidance.',
    'The PKP2-specific screening intervals come from one 2025 family cohort and are offered beside the HRS default, not in place of it. Relative figures are cumulative at last follow-up in referred families, not remaining risk at the patient’s age, and carriers found by screening are at much lower risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'pkp2Hrs', 'pkp2Esc2023', 'pkp2GuidelineReview', 'pkp2EscCommentary', 'pkp2ClinGenAction', 'pkp2Muller' ],
  sources: {
    pkp2Hrs: {
      title: '2019 HRS expert consensus statement on evaluation, risk stratification, and management of arrhythmogenic cardiomyopathy',
      label: 'HRS 2019 · ACM consensus',
      url: 'https://doi.org/10.1016/j.hrthm.2019.05.007',
      type: 'Expert consensus statement',
      note: 'Accepted-manuscript copy read with class and level recorded. Relatives evaluated every 1–3 years from age 10–12 years (1, B-NR) with ECG, ambulatory ECG, and imaging (1, B-NR); exercise testing as an adjunct (2b, C-LD); variant-negative relatives released (2b, C-EO); counsel genotype-positive, phenotype-negative carriers on endurance exercise (1, B-NR); no competitive or frequent high-intensity endurance exercise in ARVC (3: Harm, B-NR); ICD indications and major and minor risk factors; beta-blockers reasonable in ACM without an ICD (2a, C-EO) but not supported in carriers; heart failure therapy; 3-generation family history (1, C-EO).'
    },
    pkp2Esc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Full guideline PDF text read October 2026. Recommendation Table 5: contrast-enhanced CMR should be considered in genotype-positive/phenotype-negative family members (IIa B). Table 28: beta-blockers in ARVC with VE, NSVT, and VT (I C); amiodarone when beta-blockers fail (IIa C); flecainide in addition to beta-blockers when single-agent treatment fails (IIa C). Table 29: ICD after tolerated VT (IIa B); high-risk features (arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, SMVT at PES) and the updated 2019 ARVC risk calculator (IIa B each). Exercise: avoidance of high-intensity exercise may be considered in genotype-positive/phenotype-negative ARVC family members (IIb C); moderate- and/or high-intensity exercise not recommended in ARVC (III B). The narrative supports cascade testing at any age, discharge of variant-negative relatives, and long-term surveillance of carriers.'
    },
    pkp2GuidelineReview: {
      title: 'Arrhythmogenic cardiomyopathy diagnosis and management: a systematic review of clinical practice guidelines and recommendations with insights for future research',
      label: 'Systematic guideline review · Eur Heart J QCCO 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12587283/',
      type: 'Systematic review of guidelines',
      note: 'Full text read. Tabulates ESC 2023 with class and level: avoid high-intensity exercise in genotype-positive, phenotype-negative ARVC family members (2b, C); no moderate- or high-intensity exercise in ARVC (3, B); low-to-moderate exercise for all able individuals (1, C); CMR in genotype-positive, phenotype-negative relatives (2a, C; the primary guideline gives IIa B); ARVC risk calculator (2a, B); ICD high-risk features (2a, C); ICD at LVEF above 35% with a high-risk genotype (2a, C with added risk factors; 2b, C without), DSP 3–5% annual sudden death rate; ECG and echocardiography every 1–2 years, yearly ambulatory ECG, CMR every 2–5 years in established disease.'
    },
    pkp2EscCommentary: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'Secondary summary of ESC 2023: sports avoidance retained in ARVC, including healthy carriers; CMR for genotype-positive, phenotype-negative relatives (2a, B); ARVC risk calculator (2a, B), better in PKP2 carriers; DSP and TMEM43 added to high-risk genotypes for ICD at LVEF above 35% (2a, B); flecainide as an alternative to amiodarone (2a, C).'
    },
    pkp2Itf2015: {
      title: 'Treatment of arrhythmogenic right ventricular cardiomyopathy/dysplasia: an international task force consensus statement',
      label: 'Corrado et al. · Eur Heart J 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4670964/',
      type: 'International consensus statement',
      note: 'Healthy gene carriers reassessed every 2–3 years, mostly in adolescence and young adulthood; restriction from competitive sport may be considered in healthy carriers (2a); no prophylactic antiarrhythmic drug, beta-blocker, or ICD in healthy carriers (3); healthy carriers estimated below 1% per year for malignant events.'
    },
    pkp2RiskCalc: {
      title: 'A new prediction model for ventricular arrhythmias in arrhythmogenic right ventricular cardiomyopathy',
      label: 'Cadrin-Tourigny et al. · Eur Heart J 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6568197/',
      type: 'Risk prediction model (arvcrisk.com)',
      note: 'Abstract read. 528 patients with definite ARVC and no prior sustained arrhythmia; 27.7% had sustained arrhythmia over 4.83 years; predictors age, sex, syncope in the prior 6 months, NSVT, 24-hour PVC count, leads with T-wave inversion, and RVEF; optimism-corrected C-index 0.77.'
    },
    pkp2RiskGenotype: {
      title: 'Importance of genotype for risk stratification in arrhythmogenic right ventricular cardiomyopathy using the 2019 ARVC risk calculator',
      label: 'Protonotarios et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9392652/',
      type: 'External validation cohort',
      note: 'Abstract read. 554 patients with definite ARVC; annual sustained arrhythmia rate 2.6%; the calculator overestimated risk; discrimination and calibration were best in PKP2 (n=118); RV measures predicted events in PKP2 but not DSP, and LV function the reverse.'
    },
    pkp2Bourfiss: {
      title: 'Prevalence and disease expression of pathogenic and likely pathogenic variants associated with inherited cardiomyopathies in the general population',
      label: 'Bourfiss et al. · Circ Genom Precis Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9770140/',
      type: 'Genotype-first biobank study (UK Biobank)',
      note: 'Full text read. 347 ARVC-gene carriers among 200,643 participants (1 in 578; 53% PKP2, 14% DSP, 12% DSC2, 9% DSG2); ventricular arrhythmia OR 5.85 (95% CI 1.98–14.40) in undiagnosed carriers versus controls; cardiomyopathy or heart failure diagnosis 1.2%, not different from controls.'
    },
    pkp2Groeneweg: {
      title: 'Clinical presentation, long-term follow-up, and outcomes of 1001 arrhythmogenic right ventricular dysplasia/cardiomyopathy patients and family members',
      label: 'Groeneweg et al. · Circ Cardiovasc Genet 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25820315/',
      type: 'Transatlantic registry',
      note: 'Abstract read. 562 family members: those with a pathogenic variant met criteria in 40% versus 18%, had sustained arrhythmia in 11% versus 1%, and cardiac death in 2% versus 0%. Probands without an ICD had sudden death in 16% versus 0.6% with one; cardiac mortality 6%, transplantation 4%.'
    },
    pkp2James2013: {
      title: 'Exercise increases age-related penetrance and arrhythmic risk in arrhythmogenic right ventricular dysplasia/cardiomyopathy-associated desmosomal mutation carriers',
      label: 'James et al. · J Am Coll Cardiol 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3809992/',
      type: 'Retrospective carrier cohort',
      note: 'Abstract read. 87 desmosomal carriers: endurance athletes met criteria more often (82% versus 35%); ORs 6.64, 16.7, and 25.3 for the second to top exercise quartiles; all 13 first VT/VF events in follow-up occurred in endurance athletes; reducing exercise lowered risk.'
    },
    pkp2Wang2020: {
      title: 'Exercise restriction is protective for genotype-positive family members of arrhythmogenic right ventricular cardiomyopathy patients',
      label: 'Wang et al. · Europace 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32572458/',
      type: 'Retrospective family cohort',
      note: 'Abstract read. 101 family members with a desmosomal variant (81% PKP2): 44% met criteria and 16% had sustained arrhythmia; exercising below 650 MET-hours per year, the AHA minimum, adjusted OR 0.03 (95% CI 0.003–0.26) for diagnosis or arrhythmia; effect stronger in women.'
    },
    pkp2Carruth: {
      title: 'Clinical findings and diagnostic yield of arrhythmogenic cardiomyopathy through genomic screening of pathogenic or likely pathogenic desmosome gene variants',
      label: 'Carruth et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8284375/',
      type: 'Genotype-first health-system screening (Geisinger MyCode)',
      note: '92 carriers among 64,548 participants (35 DSP, 24 PKP2, 24 DSC2, 9 DSG2; median age 56 years); 59 evaluated; excluding the variant, 1 (2%) definite and 3 (5%) borderline ARVC; 6 left-dominant ACM (5 DSP, 1 DSG2); 2 primary-prevention ICDs, both DSP. The variant should not count as a major criterion in screening.'
    },
    pkp2ClinGen: {
      title: 'PKP2 gene curation summary',
      label: 'ClinGen · PKP2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:9024',
      type: 'Curated gene resource',
      note: 'Gene-disease validity download read October 2026: definitive for autosomal dominant ARVC (2018); disputed for Brugada syndrome 1 (2017), catecholaminergic polymorphic ventricular tachycardia (2021), and dilated cardiomyopathy (2025).'
    },
    pkp2ClinGenAction: {
      title: 'Arrhythmogenic right ventricular cardiomyopathy: adult actionability summary report AC039',
      label: 'ClinGen Actionability · AC039',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC039',
      type: 'Curated actionability report',
      note: 'Moderate actionability for PKP2, DSP, DSG2, DSC2, JUP, and TMEM43 for sudden cardiac death. Summarizes older guidance and family data, including 31% penetrance in PKP2 relatives excluding probands.'
    },
    pkp2James2021: {
      title: 'International evidence based reappraisal of genes associated with arrhythmogenic right ventricular cardiomyopathy using the Clinical Genome Resource framework',
      label: 'James et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205996/',
      type: 'ClinGen expert panel curation',
      note: 'Full text read. Six genes definitive for ARVC (PKP2, DSP, DSG2, DSC2, JUP, TMEM43); heterozygous DSP carriers can show subtle skin and hair findings; pedigrees with multiple DSC2 and DSG2 variants and recessive-pattern inheritance in specific populations.'
    },
    pkp2Bhonsale: {
      title: 'Impact of genotype on clinical course in arrhythmogenic right ventricular dysplasia/cardiomyopathy-associated mutation carriers',
      label: 'Bhonsale et al. · Eur Heart J 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25616645/',
      type: 'US and Dutch carrier cohort',
      note: 'Abstract read. 577 carriers: carriers of more than 1 variant had VT/VF earlier (mean age 28 years) and more heart failure and transplantation; DSP carriers had LV dysfunction in 40% and heart failure in 13%, more than 4 times PKP2 carriers; missense and truncating variants had similar VT/VF penetrance; men had earlier and more severe arrhythmic expression.'
    },
    pkp2Quarta: {
      title: 'Familial evaluation in arrhythmogenic right ventricular cardiomyopathy: impact of genetics and revised task force criteria',
      label: 'Quarta et al. · Circulation 2011',
      url: 'https://pubmed.ncbi.nlm.nih.gov/21606390/',
      type: 'Family cohort',
      note: 'Abstract read. 93 relatives with a causal variant: 33% met 2010 criteria; an additional desmosomal variant gave OR 4.7 (95% CI 1.1–20.4) for penetrant disease.'
    },
    pkp2TeRiele: {
      title: 'Yield of serial evaluation in at-risk family members of patients with ARVD/C',
      label: 'te Riele et al. · J Am Coll Cardiol 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4380221/',
      type: 'Family cohort',
      note: 'Abstract read. 117 at-risk relatives (72% carriers, 92% of them PKP2): 37% met 2010 criteria at first evaluation; 30% of reassessed relatives progressed over 4.1 years, almost always electrically first.'
    },
    pkp2Pregnancy: {
      title: 'Effect of pregnancy in arrhythmogenic right ventricular cardiomyopathy',
      label: 'Wu et al. · Am J Cardiol 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31836129/',
      type: 'Retrospective single-country cohort',
      note: 'Abstract read. 224 pregnancies in 120 women with ARVC: 12 cardiac events, including 1 sustained VT and 1 heart failure admission; pregnancy did not affect long-term survival; lower LVEF predicted events. Not genotype-specific.'
    },
    pkp2EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. Section 6.1.1: ACE inhibitors, ARBs, MRAs, sacubitril/valsartan, and SGLT2 inhibitors contraindicated in pregnancy and changed before pregnancy; beta-blockers continued with close monitoring of fetal growth. Section 5.2.9: atenolol not recommended. Ivabradine is not named in the text read; it is cited to the commentary.'
    },
    pkp2EscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: ACE inhibitors, ARBs, ARNIs, MRAs, ivabradine, and SGLT2 inhibitors not recommended in pregnancy because of fetal risk (III C). Cited for ivabradine, which the guideline text read does not name.'
    },
    pkp2Muller: {
      title: 'Family screening in relatives at risk for plakophilin-2-associated arrhythmogenic right ventricular cardiomyopathy',
      label: 'Muller et al. · Circulation 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12240474/',
      type: 'International family cohort',
      note: 'Full text read. 295 PKP2 carrier relatives: 37% definite at baseline, 34% of the rest progressed over 8.5 years (172 of 295 definite at last follow-up); sustained arrhythmia 12%, 1.4% per year, only after definite diagnosis; female sex and age 20–40 years raised the hazard of progression; screening from 8–10 years with intervals by age, symptoms, and borderline status.'
    },
    pkp2Dalal: {
      title: 'Penetrance of mutations in plakophilin-2 among families with arrhythmogenic right ventricular dysplasia/cardiomyopathy',
      label: 'Dalal et al. · J Am Coll Cardiol 2006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17010805/',
      type: 'Family cohort',
      note: 'Abstract read. 64 people in 9 families: 49% of PKP2 carriers met 1994 Task Force criteria; male carriers had more structural and conduction abnormalities.'
    },
    pkp2Hylind: {
      title: 'Population prevalence of premature truncating variants in plakophilin-2 and association with arrhythmogenic right ventricular cardiomyopathy: a UK Biobank analysis',
      label: 'Hylind et al. · Circ Genom Precis Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9400410/',
      type: 'Genotype-first biobank study (UK Biobank)',
      note: 'Full text read. 193 of 200,643 participants (0.10%) carried a PKP2 truncating variant, 58.2 ± 8.4 years at recruitment; 3 (1.6%) had features consistent with ARVC from health-record and procedural data, Task Force Criteria not applied; atrial fibrillation 7.9% versus 4.3% (OR 2.11); variant-level allele-frequency OR 0.047 against an ARVC proband cohort.'
    },
    pkp2Gibb: {
      title: 'Biallelic PKP2 loss of function variants are associated with a lethal perinatal-onset biventricular dilated cardiomyopathy with excessive trabeculations and ventricular septal defects',
      label: 'Gibb et al. · J Med Genet 2024',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38050058/',
      type: 'Case series',
      note: 'Abstract read. Three new cases from two families plus three published: homozygous PKP2 loss of function causes lethal perinatal-onset DCM with excessive trabeculation.'
    },
    pkp2Katanyuwong: {
      title: 'A novel homozygous PKP2 variant in severe neonatal non-compaction and concomitant ventricular septal defect: a case report',
      label: 'Katanyuwong et al. · Front Pediatr 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8764405/',
      type: 'Case report',
      note: 'Abstract read. Infant with neonatal heart failure, death at 11 months; heterozygous parents had normal ECG and echocardiography.'
    },
    pkp2Verhagen: {
      title: 'Homozygous truncating variant in PKP2 causes hypoplastic left heart syndrome',
      label: 'Verhagen et al. · Circ Genom Precis Med 2018',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30562116/',
      type: 'Case report',
      note: 'Title and indexing read; no abstract available. Reports a homozygous truncating PKP2 variant with hypoplastic left heart syndrome.'
    },
    pkp2Li: {
      title: 'Novel PKP2 compound heterozygous mutations causing neonatal early-onset arrhythmogenic cardiomyopathy',
      label: 'Li et al. · Funct Integr Genomics 2026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41535644/',
      type: 'Family report',
      note: 'Abstract read. Compound heterozygous PKP2 variants cosegregated with neonatal-onset disease; heterozygous carriers were asymptomatic.'
    }
  }
};
