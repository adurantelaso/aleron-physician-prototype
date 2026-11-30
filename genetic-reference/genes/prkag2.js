// PRKAG2 record for the Aleron genetic reference (Invitae 16001 panel). Heterozygous page.
export default {
  symbol: 'PRKAG2',
  meta: {
    full: 'Protein kinase AMP-activated non-catalytic subunit gamma 2',
    sub: 'PRKAG2 cardiac syndrome',
    tags: 'Cardiomyopathy HCM phenocopy Glycogen storage Wolff-Parkinson-White WPW Pre-excitation AV block Pacemaker Atrial fibrillation Conduction disease Sudden cardiac death'
  },
  genotype: 'Heterozygous',
  summary: 'PRKAG2 cardiac syndrome is a glycogen storage disease of the heart that mimics, but is not, sarcomeric hypertrophic cardiomyopathy. Its dangers are progressive conduction disease needing a pacemaker, pre-excitation, early atrial fibrillation, heart failure, and sudden death, so ECG and rhythm monitoring matter as much as the echocardiogram.',
  table: {
    caption: 'Cardiac findings and events',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'base', label: 'At first evaluation (%)' }, { key: 'fu', label: 'By last follow-up (%)' } ],
    rows: [
      {
        id: 'any',
        name: 'Any feature of PRKAG2 syndrome',
        women: { base: '71%', fu: '76%' },
        men: { base: '71%', fu: '76%' }
      },
      {
        id: 'lvh',
        name: 'Left ventricular hypertrophy',
        women: { base: '67%', fu: '71%' },
        men: { base: '67%', fu: '71%' }
      },
      {
        id: 'preexcitation',
        name: 'Ventricular pre-excitation or prior pathway ablation',
        women: { base: '33%', fu: 'Not established' },
        men: { base: '33%', fu: 'Not established' }
      },
      {
        id: 'af',
        name: 'Atrial fibrillation',
        women: { base: '18%', fu: '29%' },
        men: { base: '18%', fu: '29%' }
      },
      {
        id: 'pacemaker',
        name: 'Permanent pacemaker',
        women: { base: '19%', fu: '36%' },
        men: { base: '19%', fu: '36%' }
      },
      {
        id: 'hf',
        name: 'Heart failure admission',
        women: { base: 'Not established', fu: '14%' },
        men: { base: 'Not established', fu: '14%' }
      },
      {
        id: 'scd',
        name: 'Sudden cardiac death or resuscitated arrest',
        women: { base: 'Not established', fu: '8%' },
        men: { base: 'Not established', fu: '8%' }
      },
      {
        id: 'transplant',
        name: 'Heart transplant',
        women: { base: 'Not established', fu: '4%' },
        men: { base: 'Not established', fu: '4%' }
      },
      {
        id: 'death',
        name: 'Death, any cause',
        women: { base: 'Not established', fu: '13%' },
        men: { base: 'Not established', fu: '13%' }
      }
    ],
    note: '90 carriers from European specialist centers, median age 33 years, median follow-up 6 years (IQR 2.3–13.9 years). Sexes pooled; no sex differences in events.'
  },
  riskDetails: {
    notes: [
      '47 families at 27 centers, 52% probands, 98% missense; 31% had variants below ACMG pathogenic criteria, with similar event rates. Referral enriches for severe disease; panel-found carriers without family history may do better.',
      'Penetrance is age dependent: 31% by age 40 years or younger.',
      'All figures pool both sexes; the cohort found no sex differences in events.'
    ],
    sections: [
      {
        title: 'Any feature of PRKAG2 syndrome',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 64 of 90 (71%) at first evaluation: unexplained LVH (wall 13 mm or more), LVEF below 50%, advanced conduction disease, sustained VT, atrial arrhythmia, ECG abnormalities including pre-excitation, or skeletal myopathy. 4 of 26 unaffected carriers (15%) developed LVH and atrial fibrillation; 68 of 90 (76%) by last follow-up. Median age free of major cardiac events and death 64 years (95% CI 53–75 years).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 64 of 90 (71%) at first evaluation: unexplained LVH (wall 13 mm or more), LVEF below 50%, advanced conduction disease, sustained VT, atrial arrhythmia, ECG abnormalities including pre-excitation, or skeletal myopathy. 4 of 26 unaffected carriers (15%) developed LVH and atrial fibrillation; 68 of 90 (76%) by last follow-up. Median age free of major cardiac events and death 64 years (95% CI 53–75 years).'
          }
        ],
        sources: [ 'prkag2LopezSainz' ]
      },
      {
        title: 'Left ventricular hypertrophy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 60 of 90 (67%) at baseline, 71% at last follow-up. With wall thickness of 15 mm or more (50; mean 20 ± 8 mm): mean LVEF 60 ± 12%, no outflow obstruction above 30 mm Hg. Fewer than half of affected people had 20 mm or more.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 60 of 90 (67%) at baseline, 71% at last follow-up. With wall thickness of 15 mm or more (50; mean 20 ± 8 mm): mean LVEF 60 ± 12%, no outflow obstruction above 30 mm Hg. Fewer than half of affected people had 20 mm or more.'
          }
        ],
        sources: [ 'prkag2LopezSainz' ]
      },
      {
        title: 'Ventricular pre-excitation or prior pathway ablation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 30 of 90 (33%), including 7 (8%) after accessory pathway ablation; 39% had PR below 120 ms. Not associated with major cardiac events. In a pediatric HCM series, pre-excitation was often from fasciculoventricular fibers, indistinguishable on the surface ECG.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 30 of 90 (33%), including 7 (8%) after accessory pathway ablation; 39% had PR below 120 ms. Not associated with major cardiac events. In a pediatric HCM series, pre-excitation was often from fasciculoventricular fibers, indistinguishable on the surface ECG.'
          }
        ],
        sources: [ 'prkag2LopezSainz', 'prkag2Przybylski' ]
      },
      {
        title: 'Atrial fibrillation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 16 of 90 (18%) at baseline, 26 of 90 (29%) at last follow-up; 14% of those in sinus rhythm developed it. Onset 43 ± 16 years, 32% before age 35 years, almost a decade earlier than sarcomeric HCM. Stroke in 4 of 90 (5%) at baseline; 2 of 12 deaths.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 16 of 90 (18%) at baseline, 26 of 90 (29%) at last follow-up; 14% of those in sinus rhythm developed it. Onset 43 ± 16 years, 32% before age 35 years, almost a decade earlier than sarcomeric HCM. Stroke in 4 of 90 (5%) at baseline; 2 of 12 deaths.'
          }
        ],
        sources: [ 'prkag2LopezSainz' ]
      },
      {
        title: 'Permanent pacemaker',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 17 of 90 (19%) at first evaluation (median implant age 36 years). 15 without baseline conduction disease (21%) needed one at median age 37 years (IQR 29–48 years), mainly for advanced AV block (8 of 15); 2 after pathway ablation. 32 of 90 (36%) by last follow-up. Baseline first-degree AV block 13%, left bundle branch block 19%, right 13%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 17 of 90 (19%) at first evaluation (median implant age 36 years). 15 without baseline conduction disease (21%) needed one at median age 37 years (IQR 29–48 years), mainly for advanced AV block (8 of 15); 2 after pathway ablation. 32 of 90 (36%) by last follow-up. Baseline first-degree AV block 13%, left bundle branch block 19%, right 13%.'
          }
        ],
        sources: [ 'prkag2LopezSainz' ]
      },
      {
        title: 'Heart failure admission',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 13 of 90 (14%; 19% of affected people), median age 49 years. LVEF below 50% rose from 4 of 64 affected (6%) to 10 of 68 (15%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 13 of 90 (14%; 19% of affected people), median age 49 years. LVEF below 50% rose from 4 of 64 affected (6%) to 10 of 68 (15%).'
          }
        ],
        sources: [ 'prkag2LopezSainz' ]
      },
      {
        title: 'Sudden cardiac death or resuscitated arrest',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 3 sudden deaths and 4 resuscitated arrests with defibrillator therapy, 8% (9% with one baseline secondary-prevention defibrillator). Greater wall thickness (20 ± 9 versus 16 ± 7 mm) and lower LVEF (55 ± 16% versus 64 ± 8%) were associated with major events. Likely mechanisms: advanced AV block and rapid atrial conduction over accessory pathways. 19 (21%) received a defibrillator.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 3 sudden deaths and 4 resuscitated arrests with defibrillator therapy, 8% (9% with one baseline secondary-prevention defibrillator). Greater wall thickness (20 ± 9 versus 16 ± 7 mm) and lower LVEF (55 ± 16% versus 64 ± 8%) were associated with major events. Likely mechanisms: advanced AV block and rapid atrial conduction over accessory pathways. 19 (21%) received a defibrillator.'
          }
        ],
        sources: [ 'prkag2LopezSainz' ]
      },
      {
        title: 'Heart transplant',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 4 of 90 (4%) at mean age 37 ± 17 years; 2 died of end-stage heart failure. HCM comparison: 1.6% transplant, 2.5% heart failure death.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 4 of 90 (4%) at mean age 37 ± 17 years; 2 died of end-stage heart failure. HCM comparison: 1.6% transplant, 2.5% heart failure death.'
          }
        ],
        sources: [ 'prkag2LopezSainz' ]
      },
      {
        title: 'Death, any cause',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 12 of 90 (13%), median age 52 years. Affected: sudden death (3), end-stage heart failure (2), stroke (2). Without the phenotype: 5 (1 sepsis, 4 unknown).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 12 of 90 (13%), median age 52 years. Affected: sudden death (3), end-stage heart failure (2), stroke (2). Without the phenotype: 5 (1 sepsis, 4 unknown).'
          }
        ],
        sources: [ 'prkag2LopezSainz' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate ECG, rhythm monitoring, and echocardiography here; refer device and ablation decisions.',
      summary: 'Act on conduction or rhythm findings the same week.',
      steps: [
        {
          title: 'Order the baseline studies',
          decision: 'Read the ECG for conduction disease and pre-excitation first; hypertrophy may be mild or absent.',
          actions: [
            [
              'At result',
              '12-lead ECG reporting PR interval, QRS duration, delta wave, AV block, bundle branch block, and LVH voltage. Short PR or pre-excitation with LVH, AV block with LVH, and extreme LVH are ESC red flags.',
              [ 'prkag2Esc2023', 'prkag2LopezSainz' ]
            ],
            [
              'At result',
              '24–48-hour ambulatory ECG for bradycardia, pauses, AV block, and atrial fibrillation; repeat regularly, even without a phenotype.',
              [ 'prkag2LopezSainz', 'prkag2Aha2024' ]
            ],
            [
              'At result',
              'Echocardiogram reporting maximal wall thickness in mm and LVEF in %. Add cardiac MRI if echocardiography is inconclusive or LVH is present (US HCM guideline, class 1).',
              [ 'prkag2Aha2024', 'prkag2LopezSainz' ]
            ],
            [
              'At result',
              'Take a three-generation family history: sudden death, young pacemaker or atrial fibrillation, LVH or HCM, heart failure, and transplant. Nearly 40% of carriers had a first-degree relative with sudden death.',
              [ 'prkag2Aha2024', 'prkag2LopezSainz' ]
            ]
          ]
        },
        {
          title: 'Act on rhythm findings promptly',
          decision: 'Refer when the trigger appears, not at the next visit.',
          actions: [
            [
              'Pre-excitation on the ECG',
              'Refer to electrophysiology; an EP study separates benign fasciculoventricular fibers from pathways that conduct atrial fibrillation dangerously fast. Ablation near the septum can cause complete heart block; 2 of 90 in the cohort needed a pacemaker after pathway ablation.',
              [ 'prkag2Przybylski', 'prkag2LopezSainz' ]
            ],
            [
              'Second-degree or complete AV block, sinus node dysfunction, pauses, or symptomatic bradycardia',
              'Refer to electrophysiology for pacing; advanced AV block drove new pacemakers at a median age of 37 years.',
              [ 'prkag2LopezSainz', 'prkag2Hrs2022' ]
            ],
            [
              'Syncope, presyncope, or palpitations',
              'Same-day ECG and urgent cardiology or electrophysiology review with extended monitoring; unexplained syncope weighs heavily in defibrillator decisions.',
              [ 'prkag2LopezSainz', 'prkag2Aha2024' ]
            ],
            [
              'Atrial fibrillation or flutter',
              'Refer to cardiology promptly, urgently with pre-excitation. The US HCM guideline anticoagulates regardless of CHA2DS2-VASc (class 1); PRKAG2 was not studied, but stroke caused 2 of 12 deaths, so discuss anticoagulation with cardiology rather than relying on the score. With a slow baseline rate, rate-slowing or antiarrhythmic drugs may first need a pacemaker; with pre-excitation, AV-nodal blocking drugs are contraindicated.',
              [ 'prkag2Aha2024', 'prkag2LopezSainz', 'prkag2Warsaw' ]
            ],
            [
              'Rapid atrial fibrillation with pre-excitation present or not yet excluded',
              'Do not give AV-nodal blocking drugs (verapamil, diltiazem, beta-blockers, digoxin, amiodarone, or adenosine); they can precipitate ventricular fibrillation or hemodynamic deterioration (2023 ACC/AHA/ACCP/HRS AF guideline, 3: Harm). Treat as an emergency: electrical cardioversion if unstable; IV ibutilide or procainamide if stable.',
              [ 'prkag2Af2023', 'prkag2LopezSainz' ]
            ],
            [
              'Muscle weakness or myalgia',
              'Check creatine kinase; skeletal myopathy is uncommon.',
              [ 'prkag2ClinGen', 'prkag2LopezSainz' ]
            ]
          ]
        },
        {
          title: 'Refer to a cardiomyopathy center',
          decision: 'Carry the specialist plan forward here.',
          actions: [
            [
              'At result',
              'Refer to an inherited cardiomyopathy center and genetic counseling; confirm the classification. Almost all variants are missense. A variant of uncertain significance in a person without LVH, conduction disease, or atrial arrhythmia, and without such a family history, is not diagnostic; keep ECG follow-up to watch for expression and reclassification.',
              [ 'prkag2LopezSainz', 'prkag2ClinGen', 'prkag2Aha2024' ]
            ],
            [
              'Monitoring interval',
              'No guideline interval; agree it with cardiology. The 3–5-year US interval for sarcomeric carriers does not fit, since 15% of unaffected carriers developed disease. Once any feature is present, ECG, echocardiogram, and ambulatory monitoring at least every 1–2 years, ambulatory monitoring more often.',
              [ 'prkag2LopezSainz', 'prkag2Aha2024' ]
            ],
            [
              'Defibrillator decision',
              'Cardiology decides individually; HCM risk calculators were built in sarcomeric HCM. In the cohort, prophylactic defibrillators followed phenotype, family sudden death, and unexplained syncope.',
              [ 'prkag2LopezSainz', 'prkag2Aha2024' ]
            ],
            [
              'LVEF below 50% or heart failure symptoms',
              'Refer to heart failure cardiology, including transplant assessment when advanced.',
              [ 'prkag2LopezSainz' ]
            ],
            [
              'Exercise counseling',
              'Decide with the cardiomyopathy team; no PRKAG2 evidence exists, and US permission for competitive sport in phenotype-negative carriers was written for sarcomeric HCM.',
              [ 'prkag2Aha2024', 'prkag2Warsaw' ]
            ]
          ]
        },
        {
          title: 'Test relatives; plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting it; carriers need lifelong follow-up.',
          actions: [
            [
              'Parents, siblings, and children',
              'Offer testing for the familial variant with counseling, plus ECG and echocardiogram (US HCM guideline, class 1). Relatives without the variant can be released.',
              [ 'prkag2Aha2024', 'prkag2Hrs2022', 'prkag2LopezSainz' ]
            ],
            [
              'Children who carry the variant',
              'Refer to pediatric cardiology; onset ranges from infancy to late adulthood, so the start age is individual. At least ECG and echocardiogram every 1–2 years in childhood and adolescence (US HCM guideline default for genotype-positive children, extended to this phenocopy), with ambulatory monitoring as pediatric cardiology advises.',
              [ 'prkag2LopezSainz', 'prkag2Hrs2022', 'prkag2Aha2024' ]
            ],
            [
              'Planning pregnancy',
              'Offer preconception genetic counseling, including prenatal and preimplantation options (class 1 in HCM families). With LVH, conduction disease, or arrhythmia, offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025); no PRKAG2 pregnancy data.',
              [ 'prkag2Aha2024', 'prkag2EscPregnancy' ]
            ],
            [
              'Planning pregnancy on heart failure drugs',
              'Review with cardiology before conception; stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'prkag2EscPregnancy', 'prkag2EscPregnancyReview' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate ECG, rhythm monitoring, and echocardiography here; refer device and ablation decisions.',
      summary: 'Act on conduction or rhythm findings the same week.',
      steps: [
        {
          title: 'Order the baseline studies',
          decision: 'Read the ECG for conduction disease and pre-excitation first; hypertrophy may be mild or absent.',
          actions: [
            [
              'At result',
              '12-lead ECG reporting PR interval, QRS duration, delta wave, AV block, bundle branch block, and LVH voltage. Short PR or pre-excitation with LVH, AV block with LVH, and extreme LVH are ESC red flags.',
              [ 'prkag2Esc2023', 'prkag2LopezSainz' ]
            ],
            [
              'At result',
              '24–48-hour ambulatory ECG for bradycardia, pauses, AV block, and atrial fibrillation; repeat regularly, even without a phenotype.',
              [ 'prkag2LopezSainz', 'prkag2Aha2024' ]
            ],
            [
              'At result',
              'Echocardiogram reporting maximal wall thickness in mm and LVEF in %. Add cardiac MRI if echocardiography is inconclusive or LVH is present (US HCM guideline, class 1).',
              [ 'prkag2Aha2024', 'prkag2LopezSainz' ]
            ],
            [
              'At result',
              'Take a three-generation family history: sudden death, young pacemaker or atrial fibrillation, LVH or HCM, heart failure, and transplant. Nearly 40% of carriers had a first-degree relative with sudden death.',
              [ 'prkag2Aha2024', 'prkag2LopezSainz' ]
            ]
          ]
        },
        {
          title: 'Act on rhythm findings promptly',
          decision: 'Refer when the trigger appears, not at the next visit.',
          actions: [
            [
              'Pre-excitation on the ECG',
              'Refer to electrophysiology; an EP study separates benign fasciculoventricular fibers from pathways that conduct atrial fibrillation dangerously fast. Ablation near the septum can cause complete heart block; 2 of 90 in the cohort needed a pacemaker after pathway ablation.',
              [ 'prkag2Przybylski', 'prkag2LopezSainz' ]
            ],
            [
              'Second-degree or complete AV block, sinus node dysfunction, pauses, or symptomatic bradycardia',
              'Refer to electrophysiology for pacing; advanced AV block drove new pacemakers at a median age of 37 years.',
              [ 'prkag2LopezSainz', 'prkag2Hrs2022' ]
            ],
            [
              'Syncope, presyncope, or palpitations',
              'Same-day ECG and urgent cardiology or electrophysiology review with extended monitoring; unexplained syncope weighs heavily in defibrillator decisions.',
              [ 'prkag2LopezSainz', 'prkag2Aha2024' ]
            ],
            [
              'Atrial fibrillation or flutter',
              'Refer to cardiology promptly, urgently with pre-excitation. The US HCM guideline anticoagulates regardless of CHA2DS2-VASc (class 1); PRKAG2 was not studied, but stroke caused 2 of 12 deaths, so discuss anticoagulation with cardiology rather than relying on the score. With a slow baseline rate, rate-slowing or antiarrhythmic drugs may first need a pacemaker; with pre-excitation, AV-nodal blocking drugs are contraindicated.',
              [ 'prkag2Aha2024', 'prkag2LopezSainz', 'prkag2Warsaw' ]
            ],
            [
              'Rapid atrial fibrillation with pre-excitation present or not yet excluded',
              'Do not give AV-nodal blocking drugs (verapamil, diltiazem, beta-blockers, digoxin, amiodarone, or adenosine); they can precipitate ventricular fibrillation or hemodynamic deterioration (2023 ACC/AHA/ACCP/HRS AF guideline, 3: Harm). Treat as an emergency: electrical cardioversion if unstable; IV ibutilide or procainamide if stable.',
              [ 'prkag2Af2023', 'prkag2LopezSainz' ]
            ],
            [
              'Muscle weakness or myalgia',
              'Check creatine kinase; skeletal myopathy is uncommon.',
              [ 'prkag2ClinGen', 'prkag2LopezSainz' ]
            ]
          ]
        },
        {
          title: 'Refer to a cardiomyopathy center',
          decision: 'Carry the specialist plan forward here.',
          actions: [
            [
              'At result',
              'Refer to an inherited cardiomyopathy center and genetic counseling; confirm the classification. Almost all variants are missense. A variant of uncertain significance in a person without LVH, conduction disease, or atrial arrhythmia, and without such a family history, is not diagnostic; keep ECG follow-up to watch for expression and reclassification.',
              [ 'prkag2LopezSainz', 'prkag2ClinGen', 'prkag2Aha2024' ]
            ],
            [
              'Monitoring interval',
              'No guideline interval; agree it with cardiology. The 3–5-year US interval for sarcomeric carriers does not fit, since 15% of unaffected carriers developed disease. Once any feature is present, ECG, echocardiogram, and ambulatory monitoring at least every 1–2 years, ambulatory monitoring more often.',
              [ 'prkag2LopezSainz', 'prkag2Aha2024' ]
            ],
            [
              'Defibrillator decision',
              'Cardiology decides individually; HCM risk calculators were built in sarcomeric HCM. In the cohort, prophylactic defibrillators followed phenotype, family sudden death, and unexplained syncope.',
              [ 'prkag2LopezSainz', 'prkag2Aha2024' ]
            ],
            [
              'LVEF below 50% or heart failure symptoms',
              'Refer to heart failure cardiology, including transplant assessment when advanced.',
              [ 'prkag2LopezSainz' ]
            ],
            [
              'Exercise counseling',
              'Decide with the cardiomyopathy team; no PRKAG2 evidence exists, and US permission for competitive sport in phenotype-negative carriers was written for sarcomeric HCM.',
              [ 'prkag2Aha2024', 'prkag2Warsaw' ]
            ]
          ]
        },
        {
          title: 'Test relatives; plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting it; carriers need lifelong follow-up.',
          actions: [
            [
              'Parents, siblings, and children',
              'Offer testing for the familial variant with counseling, plus ECG and echocardiogram (US HCM guideline, class 1). Relatives without the variant can be released.',
              [ 'prkag2Aha2024', 'prkag2Hrs2022', 'prkag2LopezSainz' ]
            ],
            [
              'Children who carry the variant',
              'Refer to pediatric cardiology; onset ranges from infancy to late adulthood, so the start age is individual. At least ECG and echocardiogram every 1–2 years in childhood and adolescence (US HCM guideline default for genotype-positive children, extended to this phenocopy), with ambulatory monitoring as pediatric cardiology advises.',
              [ 'prkag2LopezSainz', 'prkag2Hrs2022', 'prkag2Aha2024' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Offer preconception genetic counseling, including prenatal and preimplantation options (class 1 in HCM families).',
              [ 'prkag2Aha2024' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Skeletal myopathy has no screening: muscle symptoms in 2% of carriers, creatine kinase above 90 U/L in 21%.',
    sources: [ 'prkag2LopezSainz', 'prkag2ClinGen' ]
  },
  otherGuidance: null,
  closingNote: 'After a pacemaker, defibrillator, or ablation, follow electrophysiology’s device schedule and the cardiomyopathy center’s imaging plan.',
  details: [
    {
      title: 'Not sarcomeric HCM',
      text: 'Variants in this AMP-activated protein kinase subunit cause cardiac glycogen accumulation; US HCM and 2022 HRS/EHRA guidance list PRKAG2 as an HCM phenocopy. Unlike sarcomeric HCM: earlier atrial fibrillation, progressive conduction disease, worse advanced heart failure, and no outflow obstruction above 30 mm Hg among those with LVH in the cohort. Consider it in young people with LVH who develop atrial fibrillation or need a pacemaker.',
      sources: [ 'prkag2LopezSainz', 'prkag2Aha2024', 'prkag2Hrs2022' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for autosomal dominant PRKAG2-related cardiomyopathy (2017, reaffirmed June 2022), lumping hypertrophic cardiomyopathy 6, lethal congenital cardiac glycogen storage disease, and Wolff-Parkinson-White syndrome. Over 190 affected people with at least 13 variants, almost all missense.',
      sources: [ 'prkag2ClinGen' ]
    },
    {
      title: 'Common variants',
      text: 'p.Arg302Gln and p.Asn488Ile were 44% of the cohort, with more pre-excitation and atrial fibrillation but similar event rates.',
      sources: [ 'prkag2LopezSainz' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'No approved disease-specific therapy; enzyme replacement or gene therapy may come. Care is device-based and supportive: pacing, EP study and selective ablation, defibrillators by individual risk, atrial fibrillation rhythm and anticoagulation management, and heart failure therapy to transplantation.',
      sources: [ 'prkag2LopezSainz' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. No biallelic PRKAG2 condition is established; ClinGen treats the lethal congenital form as part of the dominant disease. With two variants, refer to clinical genetics and a cardiomyopathy center, monitor at least as above, and offer testing along both parental lines.',
    sources: [ 'prkag2ClinGen' ]
  },
  notes: [
    'No guideline is written for PRKAG2 cardiac syndrome. The pregnancy drug and Pregnancy Heart Team points come from the 2025 ESC pregnancy guideline. The family testing, imaging, anticoagulation, and reproductive counseling points come from the 2024 AHA/ACC multisociety HCM guideline, read in full from a publicly posted copy of the Circulation version; where they are extended from HCM to this phenocopy, the plan says so. Event rates come from a single referral cohort of 90 carriers. No GeneReviews chapter for PRKAG2 cardiac syndrome was found.',
    'The 2023 ESC cardiomyopathy guideline was read only in part (the publisher page truncates and its recommendation tables are images); the ECG red flags were read in its Table 7 text. The 2018 ACC/AHA/HRS bradycardia and 2015 SVT guidelines were not read, so pacing and ablation thresholds are left to electrophysiology. The electrophysiology series on pre-excitation was read as an abstract only.',
    'Figures are cumulative prevalence within the cohort, not lifetime or remaining risk, and a carrier found by panel testing without a family history may be at lower risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'prkag2Aha2024', 'prkag2Esc2023', 'prkag2LopezSainz', 'prkag2Przybylski' ],
  sources: {
    prkag2LopezSainz: {
      title: 'Clinical features and natural history of PRKAG2 variant cardiac glycogenosis',
      label: 'Lopez-Sainz et al. · JACC 2020',
      url: 'https://doi.org/10.1016/j.jacc.2020.05.029',
      type: 'Multicenter retrospective cohort',
      note: 'J Am Coll Cardiol 2020;76:186–197. Author manuscript read in full (UCL Discovery). 90 carriers, 27 European centers, median follow-up 6 years: LVH 67% to 71%, pre-excitation 33%, AF 18% to 29%, pacemaker 19% to 36%, heart failure admission 14%, sudden death or equivalent 8%, transplant 4%, death 13%; penetrance 31% by age 40 years; ICD decisions individual; regular ambulatory monitoring advised.'
    },
    prkag2Aha2024: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy',
      label: 'AHA/ACC · HCM guideline 2024',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Ommen et al., Circulation 2024;149:e1239. PRKAG2 listed as an HCM phenocopy; Wolff-Parkinson-White pattern may suggest a phenocopy. Cascade testing and clinical screening of first-degree relatives (1, B-NR); CMR when storage disease is suspected (1, B-NR); ECG, TTE, and 24–48-hour monitoring every 1–2 years in HCM (1, B-NR); AF anticoagulation regardless of CHA2DS2-VASc (1, B-NR); genotype-positive, phenotype-negative interval 3–5 years in adults (1, B-NR); reproductive counseling (1, B-NR).'
    },
    prkag2Esc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC · Cardiomyopathies 2023',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Arbelo et al., Eur Heart J 2023;44:3503. Read in part. Table 7 ECG red flags: short PR or pre-excitation, AV block, and extreme LVH each list PRKAG2 cardiomyopathy among the causes in HCM.'
    },
    prkag2Hrs2022: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'EHRA/HRS · Genetic testing consensus 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Wilde et al., Europace 2022;24:1307. Read through Europe PMC. PRKAG2 recommended in conduction-disease gene testing; syndromic pre-excitation with HCM; a PRKAG2 result increases awareness for sinus bradycardia and AV block; family cascade screening; asymptomatic children in the first decade need not always be tested.'
    },
    prkag2ClinGen: {
      title: 'PRKAG2 and PRKAG2-related cardiomyopathy: gene-disease validity curation',
      label: 'ClinGen · PRKAG2, Definitive 2022',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_27297fe8-ceca-432f-bd0b-ffadf65c4c41-2022-06-14T160000.000Z',
      type: 'Expert panel curation',
      note: 'Hereditary Cardiovascular Disease GCEP, June 14, 2022: Definitive, autosomal dominant. Lumps HCM 6, lethal congenital glycogen storage disease of the heart, and Wolff-Parkinson-White syndrome; skeletal myopathy with raised creatine kinase reported; more than 190 individuals, almost all missense.'
    },
    prkag2Przybylski: {
      title: 'Hypertrophic cardiomyopathy and ventricular preexcitation in the young: cause and accessory pathway characteristics',
      label: 'Przybylski et al. · Circ Arrhythm Electrophysiol 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10843507/',
      type: 'Retrospective cohort',
      note: 'Abstract read. 28 of 345 young HCM patients had pre-excitation, 8 of 17 with storage disease; true pathways and fasciculoventricular fibers could not be separated on the surface ECG; 5 of 22 studied had high-risk pathways; one ablation caused complete heart block. Not PRKAG2-specific.'
    },
    prkag2Af2023: {
      title: '2023 ACC/AHA/ACCP/HRS guideline for the diagnosis and management of atrial fibrillation',
      label: 'ACC/AHA/ACCP/HRS · AF guideline 2023',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001193',
      type: 'US professional guideline',
      note: 'Joglar et al., Circulation 2024;149:e1–e156. Section 10.6 read in PMC11095842: in pre-excited AF, AV-nodal blocking agents (verapamil, diltiazem, amiodarone, digoxin, adenosine, or beta blockers) are contraindicated (3: Harm, B-NR); electrical cardioversion if unstable (1, B-NR); IV ibutilide or procainamide if stable (1, C-LD); pathway ablation recommended (1, B-NR).'
    },
    prkag2EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. Section 6.1.1: ACE inhibitors, ARBs, MRAs, sacubitril/valsartan, and SGLT2 inhibitors contraindicated in pregnancy and changed before pregnancy; beta-blockers continued with close monitoring of fetal growth. Section 5.2.9: atenolol not recommended. Ivabradine is not named in the text read; it is cited to the commentary. Not PRKAG2-specific.'
    },
    prkag2EscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: ACE inhibitors, ARBs, ARNIs, MRAs, ivabradine, and SGLT2 inhibitors not recommended in pregnancy because of fetal risk (III C). Cited for ivabradine, which the guideline text read does not name.'
    },
    prkag2Warsaw: {
      title: 'PRKAG2 syndrome: clinical features, imaging findings and cardiac events',
      label: 'Sudomir et al. · Biomedicines 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11940498/',
      type: 'Case series',
      note: 'Biomedicines 2025;13:751. Seven carriers from 4 families followed a median 13.1 years; bradycardia limited antiarrhythmic therapy without pacing; authors advise exercise be recommended with caution.'
    }
  }
};
