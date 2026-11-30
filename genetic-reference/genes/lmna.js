// LMNA record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// Women's and men's plans share every step except pregnancy planning and how sex counts among the ICD risk factors.
export default {
  symbol: 'LMNA',
  meta: {
    full: 'Lamin A/C',
    sub: 'Dilated cardiomyopathy',
    tags: 'cardiomyopathy DCM conduction disease AV block heart block atrial fibrillation ventricular arrhythmia sudden cardiac death ICD laminopathy Emery-Dreifuss limb-girdle muscular dystrophy lipodystrophy Dunnigan'
  },
  genotype: 'Heterozygous',
  summary: 'LMNA variants cause a cardiomyopathy in which conduction disease, atrial arrhythmia, and life-threatening ventricular arrhythmia often precede or accompany heart failure. Penetrance is high and onset often in the 30s; some variants instead cause partial lipodystrophy or muscular dystrophy.',
  table: {
    caption: 'Cardiac, metabolic, and muscle risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'cohort', label: 'Frequency at follow-up, referral cohort (%)' },
      { key: 'relatives', label: 'Frequency at follow-up, relatives without symptoms (%)' }
    ],
    rows: [
      {
        id: 'av-block',
        name: 'AV block or conduction disease',
        women: { cohort: '57%', relatives: '32%' },
        men: { cohort: '57%', relatives: '32%' }
      },
      {
        id: 'atrial',
        name: 'Atrial fibrillation or other atrial arrhythmia',
        women: { cohort: '63%', relatives: '23%' },
        men: { cohort: '63%', relatives: '23%' }
      },
      {
        id: 'sustained-va',
        name: 'Sustained ventricular arrhythmia',
        women: { cohort: '34%', relatives: '0%' },
        men: { cohort: '34%', relatives: '0%' }
      },
      {
        id: 'lv-dysfunction',
        name: 'LV systolic dysfunction (LVEF 50% or less)',
        women: { cohort: '57%', relatives: 'Not available' },
        men: { cohort: '57%', relatives: 'Not available' }
      },
      {
        id: 'end-stage-hf',
        name: 'End-stage heart failure',
        women: { cohort: '19%', relatives: '0%' },
        men: { cohort: '19%', relatives: '0%' }
      },
      {
        id: 'lipodystrophy',
        name: 'Familial partial lipodystrophy type 2',
        women: { cohort: 'Not established', relatives: 'Not established' },
        men: { cohort: 'Not established', relatives: 'Not established' }
      },
      {
        id: 'muscular-dystrophy',
        name: 'Emery-Dreifuss or limb-girdle muscular dystrophy',
        women: { cohort: 'Not established', relatives: 'Not established' },
        men: { cohort: 'Not established', relatives: 'Not established' }
      }
    ],
    note: 'Referral cohort: 122 carriers over a median 7 years. Relatives: 31 asymptomatic at testing, mean 4.4 years, mean age 31 years. All rows pool both sexes. Men carry more ventricular arrhythmia risk; the cohorts report no frequencies by sex. End-stage heart failure in relatives: no transplant or LVAD among the 31 over 4.4 years.'
  },
  riskDetails: {
    notes: [
      'Both cohorts were ascertained through affected families; an adult with no family history may carry lower risk. No OR exists for curated pathogenic variants; in UK Biobank, 1,167 carriers of any rare LMNA variant had a 10-year arrhythmia or cardiomyopathy risk of 7.71% against 5.91%.'
    ],
    sections: [
      {
        title: 'AV block or conduction disease',
        rows: [
          {
            label: 'Women',
            text: 'Referral cohort (sexes pooled): 46% at first evaluation, 57% at a median 7 years. Relatives: 10 of 31 (32%) over 4.4 ± 2.9 years. In 299 pooled published carriers, dysrhythmias in 92% after age 30 years and pacemakers in 28%; typical ECG shows low-amplitude P waves and PR prolongation with a narrow QRS.'
          },
          {
            label: 'Men',
            text: 'Referral cohort (sexes pooled): 46% at first evaluation, 57% at a median 7 years. Relatives: 10 of 31 (32%) over 4.4 ± 2.9 years. In 299 pooled published carriers, dysrhythmias in 92% after age 30 years and pacemakers in 28%; typical ECG shows low-amplitude P waves and PR prolongation with a narrow QRS.'
          },
          {
            label: 'Unselected carriers',
            text: 'UK Biobank: bradyarrhythmia OR 5.85 (95% CI 2.80–11.24) per unit of a predicted-function LMNA score for rare variants upstream of the nuclear localization signal, not a carrier odds ratio; mostly unclassified variants.'
          }
        ],
        sources: [ 'lmnaKumar', 'lmnaHasselberg', 'lmnaVanBerlo', 'lmnaLazarte' ]
      },
      {
        title: 'Atrial fibrillation or other atrial arrhythmia',
        rows: [
          {
            label: 'Women',
            text: 'Referral cohort (sexes pooled): 39% at first evaluation, 63% at a median 7 years. Relatives: atrial fibrillation or flutter in 7 of 31 (23%).'
          },
          {
            label: 'Men',
            text: 'Referral cohort (sexes pooled): 39% at first evaluation, 63% at a median 7 years. Relatives: atrial fibrillation or flutter in 7 of 31 (23%).'
          }
        ],
        sources: [ 'lmnaKumar', 'lmnaHasselberg' ]
      },
      {
        title: 'Sustained ventricular arrhythmia',
        rows: [
          {
            label: 'Women',
            text: 'Referral cohort (sexes pooled): 16% at first evaluation, 34% at a median 7 years. Relatives: none of 31, but 12 (39%) had nonsustained VT. European cohort: 48 of 269 (18%) had a first malignant ventricular arrhythmia (sudden death, resuscitation, or appropriate ICD therapy) over a median 43 months. Risk calculator cohort: 86 of 444 (19.3%) over a median 3.6 years. Women carry lower risk than men: male sex independently predicted ventricular arrhythmia in all three cohorts, with no sex-specific frequencies reported. Annual sudden cardiac death rate in LMNA cardiomyopathy: 5–10%.'
          },
          {
            label: 'Men',
            text: 'Referral cohort (sexes pooled): 16% at first evaluation, 34% at a median 7 years. Relatives: none of 31, but 12 (39%) had nonsustained VT. European cohort: 48 of 269 (18%) had a first malignant ventricular arrhythmia (sudden death, resuscitation, or appropriate ICD therapy) over a median 43 months. Risk calculator cohort: 86 of 444 (19.3%) over a median 3.6 years. Male sex independently predicted ventricular arrhythmia in all three cohorts; no sex-specific frequencies. Annual sudden cardiac death rate in LMNA cardiomyopathy: 5–10%.'
          },
          {
            label: 'By variant type',
            text: 'Non-missense variants (truncating, insertion-deletion, splice) predicted ventricular arrhythmia in all three cohorts.'
          }
        ],
        sources: [ 'lmnaKumar', 'lmnaHasselberg', 'lmnaVanRijsingen', 'lmnaWahbi', 'lmnaClinGenAc' ]
      },
      {
        title: 'LV systolic dysfunction (LVEF 50% or less)',
        rows: [
          {
            label: 'Women',
            text: 'Referral cohort (sexes pooled): 44% at first evaluation, 57% at a median 7 years; 24% of those normal at presentation developed it. Pooled published carriers: heart failure in 64% after age 50 years. Relatives: mean LVEF 54 ± 7% at first visit; DCM counts not reported.'
          },
          {
            label: 'Men',
            text: 'Referral cohort (sexes pooled): 44% at first evaluation, 57% at a median 7 years; 24% of those normal at presentation developed it. Pooled published carriers: heart failure in 64% after age 50 years. Relatives: mean LVEF 54 ± 7% at first visit; DCM counts not reported.'
          }
        ],
        sources: [ 'lmnaKumar', 'lmnaVanBerlo', 'lmnaHasselberg' ]
      },
      {
        title: 'End-stage heart failure',
        rows: [
          {
            label: 'Women',
            text: 'Referral cohort (sexes pooled): 19% reached end-stage heart failure and 13% died; 7% of those without LV dysfunction at presentation reached end-stage. Norwegian cohort: transplantation in 15 of 79 (19%) over 7.8 ± 6.3 years, none among the 31 relatives.'
          },
          {
            label: 'Men',
            text: 'Referral cohort (sexes pooled): 19% reached end-stage heart failure and 13% died; 7% of those without LV dysfunction at presentation reached end-stage. Norwegian cohort: transplantation in 15 of 79 (19%) over 7.8 ± 6.3 years, none among the 31 relatives.'
          }
        ],
        sources: [ 'lmnaKumar', 'lmnaHasselberg' ]
      },
      {
        title: 'Familial partial lipodystrophy type 2',
        rows: [
          {
            label: 'Women',
            text: 'Allele-dependent LMNA disorder (ClinGen definitive): loss of limb and gluteal fat with insulin-resistant diabetes, severe hypertriglyceridemia, and fatty liver. Applies only when the report names it or the fat distribution is present.'
          },
          {
            label: 'Men',
            text: 'Allele-dependent LMNA disorder (ClinGen definitive): loss of limb and gluteal fat with insulin-resistant diabetes, severe hypertriglyceridemia, and fatty liver. Applies only when the report names it or the fat distribution is present.'
          }
        ],
        sources: [ 'lmnaClinGen', 'lmnaLipodystrophy' ]
      },
      {
        title: 'Emery-Dreifuss or limb-girdle muscular dystrophy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Dominant LMNA Emery-Dreifuss: early joint contractures, humeroperoneal weakness, and cardiac disease usually after the second decade; 65% de novo. No ClinGen validity curation for the muscle phenotypes.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Dominant LMNA Emery-Dreifuss: early joint contractures, humeroperoneal weakness, and cardiac disease usually after the second decade; 65% de novo. No ClinGen validity curation for the muscle phenotypes.'
          }
        ],
        sources: [ 'lmnaEdmd', 'lmnaClinGen' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run yearly cardiac surveillance here; refer device and pregnancy decisions.',
      summary: 'Electrophysiology sets arrhythmia risk and device decisions.',
      steps: [
        {
          title: 'Establish the cardiac baseline',
          decision: 'Order at result, even in a well carrier; conduction disease and arrhythmia often precede ventricular failure.',
          actions: [
            [
              'At result',
              '12-lead ECG (PR interval, AV block, atrial rhythm), 24–48 hour ambulatory ECG, and echocardiogram with LVEF in %. Ask about palpitations, presyncope, syncope, and exercise tolerance.',
              [ 'lmnaHfsa', 'lmnaClinGenAc' ]
            ],
            [
              'At result',
              'Cardiac MRI with late gadolinium enhancement to detect early disease (ESC 2023 class IIa, level B).',
              [ 'lmnaEscRevEsp', 'lmnaClinGenAc' ]
            ],
            [
              'At result',
              'NT-proBNP and creatine kinase. Raised creatine kinase or limb weakness suggests laminopathy muscle disease; add a neuromuscular referral.',
              [ 'lmnaClinGenAc', 'lmnaEdmd' ]
            ],
            [
              'Lean limbs with central fat, early diabetes, or severe hypertriglyceridemia',
              'Screen for partial lipodystrophy: HbA1c or fasting glucose, fasting lipids, ALT, and AST.',
              [ 'lmnaLipodystrophy' ]
            ]
          ]
        },
        {
          title: 'Keep surveillance yearly',
          decision: 'Yearly ECG, ambulatory ECG, and echocardiogram; the ESC HFA 2025 consensus lists LMNA among genotypes supporting annual follow-up.',
          actions: [
            [
              'Every year, normal baseline',
              'Repeat the ECG, ambulatory ECG, and echocardiogram. Asymptomatic relatives develop new findings at about 9% per year, too fast for general DCM family intervals (every 2–3 years at ages 20–50 years).',
              [ 'lmnaHfa2025', 'lmnaHasselberg', 'lmnaHfsa', 'lmnaEdmd' ]
            ],
            [
              'Every 3–5 years without cardiomyopathy; every 2–5 years once it is present; sooner with any change',
              'Repeat cardiac MRI: every 3–5 years in carriers (ESC HFA 2025); every 2–5 years once cardiomyopathy is present (ESC 2023 class IIa, level C).',
              [ 'lmnaHfa2025', 'lmnaEscRevEsp', 'lmnaEsc2023' ]
            ],
            [
              'New PR prolongation, any AV block, atrial fibrillation, nonsustained VT, or falling LVEF',
              'Refer to electrophysiology within weeks and recalculate the arrhythmia risk.',
              [ 'lmnaWahbi', 'lmnaKumar' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise and anesthesia',
          decision: 'Applies even with a normal heart today.',
          actions: [
            [
              'Exercise',
              'No high-intensity exercise or competitive sport, even with a normal heart (ESC 2023 class III; ESC 2020 sports guideline). Low-intensity activity is encouraged; moderate intensity only after cardiology review (ESC HFA 2025 advises avoiding moderate and high intensity). More lifetime exercise went with lower LVEF in one cohort.',
              [ 'lmnaEsc2023', 'lmnaHfa2025', 'lmnaEscSports', 'lmnaOrphanou', 'lmnaSkjolsvik' ]
            ],
            [
              'General anesthetic, with muscle disease',
              'Flag the chart: avoid succinylcholine and volatile anesthetics.',
              [ 'lmnaEdmd' ]
            ]
          ]
        },
        {
          title: 'Refer for arrhythmia risk and devices',
          decision: 'Cardiology and electrophysiology own ICD, pacing, and heart failure decisions.',
          actions: [
            [
              'Cardiology and electrophysiology, at result',
              'Request an LMNA-risk-VTA estimate (sex, non-missense variant, AV block, nonsustained VT, LVEF), recommended over general DCM criteria (ESC 2023 class IIa, level B). Repeat it whenever a finding changes.',
              [ 'lmnaWahbi', 'lmnaEscRevEsp', 'lmnaEscIcd' ]
            ],
            [
              '5-year risk 10% or more with LVEF below 50%, AV block, or nonsustained VT',
              'Consider a primary-prevention ICD (ESC 2022 class IIa). ESC 2023 recommends shared decision-making on the calculator estimate rather than a fixed cut-off, and an ICD should be considered (class IIa) with LVEF above 35% when the LMNA estimate shows added risk. The derivation study proposed 7%; neither guideline adopts it.',
              [ 'lmnaEsc2022', 'lmnaTetaj', 'lmnaEscIcd', 'lmnaEsc2023', 'lmnaWahbi' ]
            ],
            [
              'Two or more of nonsustained VT, LVEF below 45%, non-missense variant',
              'An ICD is reasonable (2017 AHA/ACC/HRS class IIa) when meaningful survival over 1 year is expected; electrophysiology decides alongside the LMNA-risk-VTA estimate. In 269 carriers, malignant ventricular arrhythmia occurred only with at least 2 of 4 factors (the fourth is male sex), and risk rose with each added factor.',
              [ 'lmnaAha2017', 'lmnaVanRijsingen' ]
            ],
            [
              'Pacing indicated for AV block',
              'Ask whether an ICD should replace a pacemaker. Consensus advises considering early preventive pacing or ICD; in 299 pooled carriers, pacemakers did not lower sudden death.',
              [ 'lmnaEhra', 'lmnaVanBerlo' ]
            ],
            [
              'LVEF 35% or less with heart failure symptoms despite more than 3 months of optimal therapy',
              'Consider an ICD (ESC 2023 class IIa). Standard HFrEF therapy; early ACE inhibitor, ARB, beta-blocker, or MRA may be considered in early DCM (class IIb, level C).',
              [ 'lmnaEscIcd', 'lmnaEsc2023', 'lmnaClinGenAc' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask at every review; refer before conception, not after.',
          actions: [
            [
              'Considering pregnancy',
              'Pre-pregnancy counseling with cardiology and maternal-fetal medicine using the modified WHO 2.0 class, with the Pregnancy Heart Team at moderate or higher risk (mWHO 2.0 class II–III and above) (ESC 2025), and genetic counseling (50% transmission; prenatal and preimplantation testing).',
              [ 'lmnaEscRevEsp', 'lmnaEsc2023', 'lmnaEscPregnancy' ]
            ],
            [
              'LVEF below 30% or NYHA class III–IV',
              'Modified WHO 2.0 class IV, very high maternal risk (average maternal cardiac event rates 36–50% in two large registries): shared decision-making with the Pregnancy Heart Team (ESC 2025). LVEF 30–45% is class III.',
              [ 'lmnaEscPregnancy' ]
            ],
            [
              'Planning pregnancy while on heart failure drugs',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended (ESC 2018). Continue a beta-blocker (not atenolol) with fetal growth monitoring, with close cardiac and echocardiographic follow-up. After first-trimester exposure, stop and monitor mother and fetus (ESC 2018).',
              [ 'lmnaEscPregnancy', 'lmnaEscPregnancy2018' ]
            ],
            [
              'Pregnant',
              'Joint cardiac and obstetric care with serial echocardiograms and BNP. Avoid gadolinium contrast unless essential. Most women deliver vaginally; cesarean is for obstetric reasons or severe heart failure.',
              [ 'lmnaEscPregnancy', 'lmnaEsc2023', 'lmnaEscRevEsp' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms, test relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Syncope, presyncope, or sustained palpitations',
              'Same-day cardiology or emergency evaluation; sudden death was the most common mode of death (46%) in published carriers.',
              [ 'lmnaVanBerlo' ]
            ],
            [
              'Atrial fibrillation or flutter',
              'Cardiology for rhythm control and anticoagulation. ESC 2023 anticoagulates DCM with atrial fibrillation by CHA2DS2-VASc (class I) and notes a high stroke risk in LMNA-related DCM (8–22%); discuss anticoagulation even when CHA2DS2-VASc is low.',
              [ 'lmnaEscIcd', 'lmnaEsc2023', 'lmnaEdmd', 'lmnaKumar' ]
            ],
            [
              'Falling LVEF or end-stage heart failure',
              'Refer to advanced heart failure early; 19% needed transplantation over about 8 years in one national cohort.',
              [ 'lmnaHasselberg', 'lmnaKumar' ]
            ],
            [
              'Clinical genetics',
              'Offer first-degree relatives testing for the familial variant; include second-degree relatives if one has died. Test children from about age 10–12 years, earlier with early-onset family disease. Relatives who test negative can usually leave cardiac follow-up. Each child has a 50% chance of inheriting the variant.',
              [ 'lmnaEsc2023', 'lmnaEhra', 'lmnaHfsa' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run yearly cardiac surveillance here; refer device decisions.',
      summary: 'Male sex raises arrhythmic risk.',
      steps: [
        {
          title: 'Establish the cardiac baseline',
          decision: 'Order at result, even in a well carrier; conduction disease and arrhythmia often precede ventricular failure.',
          actions: [
            [
              'At result',
              '12-lead ECG (PR interval, AV block, atrial rhythm), 24–48 hour ambulatory ECG, and echocardiogram with LVEF in %. Ask about palpitations, presyncope, syncope, and exercise tolerance.',
              [ 'lmnaHfsa', 'lmnaClinGenAc' ]
            ],
            [
              'At result',
              'Cardiac MRI with late gadolinium enhancement to detect early disease (ESC 2023 class IIa, level B).',
              [ 'lmnaEscRevEsp', 'lmnaClinGenAc' ]
            ],
            [
              'At result',
              'NT-proBNP and creatine kinase. Raised creatine kinase or limb weakness suggests laminopathy muscle disease; add a neuromuscular referral.',
              [ 'lmnaClinGenAc', 'lmnaEdmd' ]
            ],
            [
              'Lean limbs with central fat, early diabetes, or severe hypertriglyceridemia',
              'Screen for partial lipodystrophy: HbA1c or fasting glucose, fasting lipids, ALT, and AST.',
              [ 'lmnaLipodystrophy' ]
            ]
          ]
        },
        {
          title: 'Keep surveillance yearly',
          decision: 'Yearly ECG, ambulatory ECG, and echocardiogram; the ESC HFA 2025 consensus lists LMNA among genotypes supporting annual follow-up.',
          actions: [
            [
              'Every year, normal baseline',
              'Repeat the ECG, ambulatory ECG, and echocardiogram. Asymptomatic relatives develop new findings at about 9% per year, too fast for general DCM family intervals (every 2–3 years at ages 20–50 years).',
              [ 'lmnaHfa2025', 'lmnaHasselberg', 'lmnaHfsa', 'lmnaEdmd' ]
            ],
            [
              'Every 3–5 years without cardiomyopathy; every 2–5 years once it is present; sooner with any change',
              'Repeat cardiac MRI: every 3–5 years in carriers (ESC HFA 2025); every 2–5 years once cardiomyopathy is present (ESC 2023 class IIa, level C).',
              [ 'lmnaHfa2025', 'lmnaEscRevEsp', 'lmnaEsc2023' ]
            ],
            [
              'New PR prolongation, any AV block, atrial fibrillation, nonsustained VT, or falling LVEF',
              'Refer to electrophysiology within weeks and recalculate the arrhythmia risk.',
              [ 'lmnaWahbi', 'lmnaKumar' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise and anesthesia',
          decision: 'Applies even with a normal heart today.',
          actions: [
            [
              'Exercise',
              'No high-intensity exercise or competitive sport, even with a normal heart (ESC 2023 class III; ESC 2020 sports guideline). Low-intensity activity is encouraged; moderate intensity only after cardiology review (ESC HFA 2025 advises avoiding moderate and high intensity). More lifetime exercise went with lower LVEF in one cohort.',
              [ 'lmnaEsc2023', 'lmnaHfa2025', 'lmnaEscSports', 'lmnaOrphanou', 'lmnaSkjolsvik' ]
            ],
            [
              'General anesthetic, with muscle disease',
              'Flag the chart: avoid succinylcholine and volatile anesthetics.',
              [ 'lmnaEdmd' ]
            ]
          ]
        },
        {
          title: 'Refer for arrhythmia risk and devices',
          decision: 'Cardiology and electrophysiology own ICD, pacing, and heart failure decisions.',
          actions: [
            [
              'Cardiology and electrophysiology, at result',
              'Request an LMNA-risk-VTA estimate (sex, non-missense variant, AV block, nonsustained VT, LVEF), recommended over general DCM criteria (ESC 2023 class IIa, level B). Repeat it whenever a finding changes.',
              [ 'lmnaWahbi', 'lmnaEscRevEsp', 'lmnaEscIcd' ]
            ],
            [
              '5-year risk 10% or more with LVEF below 50%, AV block, or nonsustained VT',
              'Consider a primary-prevention ICD (ESC 2022 class IIa). ESC 2023 recommends shared decision-making on the calculator estimate rather than a fixed cut-off, and an ICD should be considered (class IIa) with LVEF above 35% when the LMNA estimate shows added risk. The derivation study proposed 7%; neither guideline adopts it.',
              [ 'lmnaEsc2022', 'lmnaTetaj', 'lmnaEscIcd', 'lmnaEsc2023', 'lmnaWahbi' ]
            ],
            [
              'Any one of nonsustained VT, LVEF below 45%, non-missense variant (male sex is the second risk factor)',
              'An ICD is reasonable (2017 AHA/ACC/HRS class IIa) when meaningful survival over 1 year is expected; electrophysiology decides alongside the LMNA-risk-VTA estimate. In 269 carriers, malignant ventricular arrhythmia occurred only with at least 2 of 4 factors (male sex is one), and risk rose with each added factor.',
              [ 'lmnaAha2017', 'lmnaVanRijsingen' ]
            ],
            [
              'Pacing indicated for AV block',
              'Ask whether an ICD should replace a pacemaker. Consensus advises considering early preventive pacing or ICD; in 299 pooled carriers, pacemakers did not lower sudden death.',
              [ 'lmnaEhra', 'lmnaVanBerlo' ]
            ],
            [
              'LVEF 35% or less with heart failure symptoms despite more than 3 months of optimal therapy',
              'Consider an ICD (ESC 2023 class IIa). Standard HFrEF therapy; early ACE inhibitor, ARB, beta-blocker, or MRA may be considered in early DCM (class IIb, level C).',
              [ 'lmnaEscIcd', 'lmnaEsc2023', 'lmnaClinGenAc' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms, test relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Syncope, presyncope, or sustained palpitations',
              'Same-day cardiology or emergency evaluation; sudden death was the most common mode of death (46%) in published carriers.',
              [ 'lmnaVanBerlo' ]
            ],
            [
              'Atrial fibrillation or flutter',
              'Cardiology for rhythm control and anticoagulation. ESC 2023 anticoagulates DCM with atrial fibrillation by CHA2DS2-VASc (class I) and notes a high stroke risk in LMNA-related DCM (8–22%); discuss anticoagulation even when CHA2DS2-VASc is low.',
              [ 'lmnaEscIcd', 'lmnaEsc2023', 'lmnaEdmd', 'lmnaKumar' ]
            ],
            [
              'Falling LVEF or end-stage heart failure',
              'Refer to advanced heart failure early; 19% needed transplantation over about 8 years in one national cohort.',
              [ 'lmnaHasselberg', 'lmnaKumar' ]
            ],
            [
              'Clinical genetics',
              'Offer first-degree relatives testing for the familial variant; include second-degree relatives if one has died. Test children from about age 10–12 years, earlier with early-onset family disease. Relatives who test negative can usually leave cardiac follow-up. Each child has a 50% chance of inheriting the variant.',
              [ 'lmnaEsc2023', 'lmnaEhra', 'lmnaHfsa' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Genetic counseling (50% transmission; prenatal and preimplantation testing).',
              [ 'lmnaEsc2023' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'LMNA arrhythmogenic right ventricular cardiomyopathy (limited evidence) has no separate schedule; cardiac surveillance covers it.',
    sources: [ 'lmnaClinGen' ]
  },
  otherGuidance: {
    title: 'Other LMNA-related care',
    items: [
      {
        name: 'Familial partial lipodystrophy',
        text: 'With the phenotype or a lipodystrophy-classified variant: yearly diabetes screening (class IIa), triglycerides at least yearly (class I), fasting lipids at diagnosis and yearly, ALT and AST yearly, blood pressure at least yearly (class I), and ECG and echocardiogram at diagnosis. Refer to endocrinology; metreleptin helps selected patients.',
        sources: [ 'lmnaLipodystrophy' ]
      },
      {
        name: 'Emery-Dreifuss or limb-girdle muscular dystrophy',
        text: 'With contractures or weakness: neuromuscular clinic; ECG, Holter, and echocardiography at least yearly; pulmonary function every 2–3 years (yearly with respiratory compromise); lipids, HbA1c, and glucose every 2–3 years.',
        sources: [ 'lmnaEdmd' ]
      }
    ]
  },
  closingNote: 'After an ICD or pacemaker, keep device follow-up with electrophysiology and the yearly echocardiogram here unless cardiology takes over.',
  details: [
    {
      title: 'Severity',
      text: 'Among the most malignant genetic DCMs: sudden death can occur with only mildly reduced LVEF, and about one in five referral patients reaches end-stage heart failure or transplantation.',
      sources: [ 'lmnaKumar', 'lmnaHasselberg', 'lmnaVanRijsingen' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for dilated cardiomyopathy 1A (2026) and semidominant lipodystrophy (2024), limited for ARVC; sufficient evidence for haploinsufficiency; strong adult actionability for DCM. LMNA explains about 4–7% of DCM. ACMG SF v3.2 returns LMNA variants only with case-level evidence of cardiac disease.',
      sources: [ 'lmnaClinGen', 'lmnaJordan', 'lmnaEhra', 'lmnaAcmgSf' ]
    },
    {
      title: 'Risk calculator',
      text: 'LMNA-risk-VTA (lmna-risk-vta.fr): C-index 0.776 in derivation and 0.800 in external validation; built in adults under specialist care.',
      sources: [ 'lmnaWahbi' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Primary-prevention ICD candidacy rests on the calculator and phenotype, not on LVEF 35% or less alone.',
      sources: [ 'lmnaEscIcd', 'lmnaEsc2022', 'lmnaEhra' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan on this page. Rare. Biallelic LMNA is an uncommon cause of recessive Emery-Dreifuss muscular dystrophy; other recessive laminopathies are childhood disorders. This plan does not apply: refer to clinical genetics and a neuromuscular and cardiomyopathy center, and offer testing along both parental lines.',
    sources: [ 'lmnaEdmd' ]
  },
  notes: [
    'Arrhythmia and ICD guidance draws on the 2023 ESC cardiomyopathy guideline and the 2022 ESC ventricular arrhythmia guideline. Their recommendation tables are images or sat beyond the readable publisher text, so recommendation wording and classes were taken from published summaries (Spanish Society of Cardiology commentary, Korthals and Eckardt 2023, Tetaj 2026) and from the ClinGen actionability report; levels of evidence are given only where a summary stated them. The 2019 HRS arrhythmogenic cardiomyopathy statement, the 2017 AHA/ACC/HRS ventricular arrhythmia guideline, and the 2020 AHA genetic testing statement were blocked (HTTP 403); the 2017 LMNA recommendation comes from secondary literature, and the 2019 HRS LMNA pacing-plus-ICD recommendation was not read. ESC 2023 items beyond section 6.10 (shared decision-making on the LMNA estimate, class III for high-intensity exercise, the LMNA stroke-risk footnote) come from the QA review of the publisher PDF and the ESC HFA 2025 consensus. GeneReviews DCM overview full text was behind a bot check and was not used.',
    'The yearly surveillance interval follows the ESC HFA 2025 consensus, which lists LMNA among genotypes supporting annual follow-up, and the Norwegian natural history; that consensus also gives a 3-year example for an older carrier with a normal baseline. The general DCM family intervals come from the 2018 HFSA guideline. US and European ICD criteria differ: 2017 AHA/ACC/HRS counts van Rijsingen risk factors, ESC 2022 uses the LMNA calculator at a 10% 5-year threshold, ESC 2023 favors shared decision-making on the estimate, and the derivation study proposed 7%.',
    'Cohort figures come from referral centers and families with affected members; a carrier found by panel testing without a family history may do better. Figures are cumulative in the cited cohorts, not remaining risk at the patient’s age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'lmnaEsc2023', 'lmnaEsc2022', 'lmnaEscRevEsp', 'lmnaEscIcd', 'lmnaTetaj', 'lmnaHfsa', 'lmnaHasselberg' ],
  sources: {
    lmnaEsc2023: {
      title: '2023 ESC Guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Publisher text read through section 6.10; recommendation tables are images and later sections were not reached. Supports cascade testing of first-degree relatives (and second-degree relatives of a deceased first-degree relative), discharge of non-carriers, no cascade testing for a VUS, prenatal and preimplantation options, avoiding gadolinium in pregnancy, and early heart failure therapy in early DCM (class IIb, level C); serial CMR every 2–5 years by severity (section 6.7.3). Later sections were not reached: shared decision-making on the LMNA calculator, high-intensity exercise not recommended with LMNA or TMEM43 variants (class III), and the 8–22% LMNA stroke-risk footnote are taken from the QA review of the publisher PDF.'
    },
    lmnaEscRevEsp: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'SEC Working Group · Rev Esp Cardiol 2023',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'Secondary summary of ESC 2023: CMR for genotype-positive, phenotype-negative relatives (IIa B); repeat CMR every 2–5 years (IIa C); genotype-based SCD stratification and specific risk calculators for DCM (IIa B); LMNA calculator regardless of classic criteria; DSP and TMEM43 added to FLNC, RBM20, LMNA, and PLN as high-risk genotypes; pregnancy counseling by WHO class, mostly vaginal delivery.'
    },
    lmnaEscIcd: {
      title: 'The new European Society of Cardiology guideline for the management of cardiomyopathies: key messages for cardiac electrophysiologists',
      label: 'Korthals & Eckardt · Herzschrittmacherther Elektrophysiol 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10682323/',
      type: 'Guideline summary',
      note: 'Reproduces ESC 2023 ICD recommendations: ICD with LVEF 35% or less and symptomatic HF after more than 3 months of therapy (IIa); genotype in SCD estimation (IIa); ICD with a high-risk genotype and LVEF above 35% with syncope or LGE (IIa), without them (IIb); LMNA-risk-VTA as the validated LMNA calculator.'
    },
    lmnaEsc2022: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC 2022 · Ventricular arrhythmia guideline',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Not read directly; the DCM section sat beyond the readable publisher text. LMNA recommendation (ICD should be considered, class IIa, with 5-year risk of 10% or more plus LVEF below 50%, AV block, or nonsustained VT) taken from Tetaj 2026.'
    },
    lmnaTetaj: {
      title: 'High-risk cardiomyopathy genotypes and arrhythmic risk: LMNA, FLNC, RBM20, PLN and desmosomal genes in the ESC 2023 era',
      label: 'Tetaj et al. · Genes 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13116171/',
      type: 'Narrative review',
      note: 'Quotes the 2022 ESC LMNA ICD recommendation and summarizes the LMNA-risk-VTA model; describes genotype as a risk enhancer rather than a stand-alone ICD indication.'
    },
    lmnaHfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'Hershberger et al. · HFSA/ACMG 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Baseline history, examination, ECG, and echocardiogram for at-risk relatives (Holter and CMR listed for DCM); serial screening of variant carriers (Level A); DCM screening intervals by age (ages 20–50 years every 2–3 years, over 50 years every 5 years); cascade testing for P/LP variants.'
    },
    lmnaClinGenAc: {
      title: 'Dilated cardiomyopathy: adult actionability summary report',
      label: 'ClinGen Actionability · AC138 (2025)',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC138',
      type: 'Curated actionability report',
      note: 'Strong actionability for LMNA; initial ECG, Holter, multimodality imaging, and labs including creatine kinase and NT-proBNP; detailed evaluation of conduction disease in LMNA; annual SCD 5–10% for LMNA (quoting ESC 2023); ICD at higher LVEF for high-risk genotypes with added risk factors.'
    },
    lmnaKumar: {
      title: 'Long-term arrhythmic and nonarrhythmic outcomes of lamin A/C mutation carriers',
      label: 'Kumar et al. · J Am Coll Cardiol 2016',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27884249/',
      type: 'Multicenter referral cohort',
      note: 'Abstract read. 122 carriers, median 7 years: AV block 46% to 57%, atrial arrhythmia 39% to 63%, ventricular arrhythmia 16% to 34%, LV dysfunction 44% to 57%; end-stage HF 19%; male sex and non-missense variants predicted VA.'
    },
    lmnaHasselberg: {
      title: 'Lamin A/C cardiomyopathy: young onset, high penetrance, and frequent need for heart transplantation',
      label: 'Hasselberg et al. · Eur Heart J 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5939624/',
      type: 'National cohort',
      note: '31 asymptomatic relatives: 9% annual incidence of a new cardiac phenotype, 61% penetrance over 4.4 years; AV block 32%, AF 23%, nonsustained VT 39%, sustained VA 0%; transplantation in 15 of 79 patients.'
    },
    lmnaVanRijsingen: {
      title: 'Risk factors for malignant ventricular arrhythmias in lamin A/C mutation carriers: a European cohort study',
      label: 'van Rijsingen et al. · J Am Coll Cardiol 2012',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22281253/',
      type: 'Multicenter cohort',
      note: 'Abstract read. 269 carriers; 18% first malignant VA over median 43 months; risk factors nonsustained VT, LVEF below 45%, male sex, non-missense variant; events only with at least 2.'
    },
    lmnaWahbi: {
      title: 'Development and validation of a new risk prediction score for life-threatening ventricular tachyarrhythmias in laminopathies',
      label: 'Wahbi et al. · Circulation 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31155932/',
      type: 'Risk model derivation and validation',
      note: 'Abstract read. 444 derivation and 145 validation patients; 19.3% and 23.4% had events; predictors and C-index; 5-year threshold of 7% captured 96.2% of events.'
    },
    lmnaVanBerlo: {
      title: 'Meta-analysis of clinical characteristics of 299 carriers of LMNA gene mutations: do lamin A/C mutations portend a high risk of sudden death?',
      label: 'van Berlo et al. · J Mol Med 2005',
      url: 'https://pubmed.ncbi.nlm.nih.gov/15551023/',
      type: 'Pooled analysis of published cases',
      note: 'Abstract read. Dysrhythmias in 92% after age 30 years, heart failure in 64% after 50 years, sudden death the most frequent mode of death (46%); pacemakers (28%) did not change the sudden death rate.'
    },
    lmnaLazarte: {
      title: 'LMNA variants and risk of adult-onset cardiac disease',
      label: 'Lazarte et al. · J Am Coll Cardiol 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11071053/',
      type: 'Genotype-first biobank study',
      note: '185,990 UK Biobank exomes; 1,167 carriers of any rare LMNA missense or loss-of-function variant; 10-year composite risk 7.71% versus 5.91%; ORs by region. Only 3 variants were ClinVar pathogenic, so it does not estimate risk for curated pathogenic variants.'
    },
    lmnaSkjolsvik: {
      title: 'Exercise is associated with impaired left ventricular systolic function in patients with lamin A/C genotype',
      label: 'Skjølsvik et al. · J Am Heart Assoc 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7033829/',
      type: 'Cross-sectional cohort',
      note: 'Abstract read. More active LMNA carriers had lower LVEF (43 ± 13% versus 51 ± 11%); 4% lower LVEF per tertile of lifetime exercise. Observational.'
    },
    lmnaAha2017: {
      title: '2017 AHA/ACC/HRS guideline for management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'AHA/ACC/HRS · Ventricular arrhythmia guideline 2017',
      url: 'https://doi.org/10.1161/CIR.0000000000000549',
      type: 'US professional guideline',
      note: 'Publisher text returned HTTP 403. LMNA recommendation (ICD can be beneficial, class IIa, with 2 or more of nonsustained VT, LVEF below 45%, non-missense variant, male sex, when meaningful survival over 1 year is expected) taken from secondary literature (HeartRhythm Case Rep 2021, PMC8858738) and the QA review.'
    },
    lmnaHfa2025: {
      title: 'Clinical care of family members of patients with dilated cardiomyopathy: a clinical consensus statement of the ESC Heart Failure Association, Working Group on Myocardial and Pericardial Diseases, and Council on Cardiovascular Genomics',
      label: 'ESC HFA · DCM family care 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12614981/',
      type: 'European clinical consensus statement',
      note: 'Eur Heart J 2025;46:4569–4582, doi 10.1093/eurheartj/ehaf571. Read in part. Table 5 lists LMNA among genotypes supporting annual follow-up; yearly ECG, echo, and ambulatory ECG can be considered in asymptomatic carriers; CMR every 3–5 years during follow-up; guidelines read as advising carriers of LMNA, TMEM43, or FLNC variants to avoid moderate- and high-intensity exercise.'
    },
    lmnaEscSports: {
      title: '2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease',
      label: 'ESC 2020 · Sports cardiology guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaa605',
      type: 'European professional guideline',
      note: 'Not read directly; content taken from Orphanou 2022. High-intensity exercise is not advised for LMNA or FLNC carriers even when phenotype-negative; low- to moderate-intensity recreational exercise for DCM patients.'
    },
    lmnaOrphanou: {
      title: 'Dilated cardiomyopathy in the era of precision medicine: latest concepts and developments',
      label: 'Orphanou et al. · Heart Fail Rev 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8279384/',
      type: 'Narrative review',
      note: 'Summarizes the 2020 ESC sports recommendations for DCM by genotype.'
    },
    lmnaEhra: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'DCM section read: testing of definitive genes including LMNA; variant-specific cascade testing; predictive testing of children from 10–12 years; LMNA explains about 4–7% of DCM; preventive pacing or ICD should be considered early in LMNA carriers.'
    },
    lmnaEscPregnancy2018: {
      title: '2018 ESC guidelines for the management of cardiovascular diseases during pregnancy',
      label: 'ESC 2018 · Pregnancy guideline',
      url: 'https://academic.oup.com/eurheartj/article/39/34/3165/5078465',
      type: 'European professional guideline',
      note: 'Superseded by ESC 2025 for the pregnancy step; cited only for ivabradine withdrawal before conception and the advice to stop and monitor after first-trimester exposure, which were not found in the 2025 text read.'
    },
    lmnaEscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025;46:4462; supersedes ESC 2018. Supports Table 6 mWHO 2.0 classes (class IV for EF below 30% or NYHA III–IV, managed by shared decision-making with the Pregnancy Heart Team; class III for EF 30–45%), average mWHO IV maternal event rates 50.3% (ROPAC) and 35.6% (CARPREG), Pregnancy Heart Team care for class II–III and above, ACE inhibitors, ARBs, MRAs, sacubitril/valsartan, and SGLT2 inhibitors contraindicated and stopped before pregnancy (section 6.1.1), beta-blockers continued with fetal growth monitoring and atenolol not recommended (section 5.2.9), gadolinium avoided unless essential, and vaginal delivery for most. Ivabradine and first-trimester exposure advice are cited from ESC 2018.'
    },
    lmnaLipodystrophy: {
      title: 'The diagnosis and management of lipodystrophy syndromes: a multi-society practice guideline',
      label: 'Brown et al. · J Clin Endocrinol Metab 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5155679/',
      type: 'International practice guideline',
      note: 'Yearly diabetes screening (IIa C), triglycerides at least yearly (I C), fasting lipids at diagnosis and yearly, yearly ALT and AST, blood pressure at least yearly (I C), ECG and echocardiogram at diagnosis in partial lipodystrophy, rhythm monitoring in FPLD2 with cardiomyopathy.'
    },
    lmnaEdmd: {
      title: 'Emery-Dreifuss muscular dystrophy',
      label: 'GeneReviews · Emery-Dreifuss muscular dystrophy',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1436/',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC; full text not accessed. LMNA dominant and rare recessive EDMD; 65% of LMNA AD-EDMD de novo; ECG, Holter, and echocardiography at least yearly; pulmonary function every 2–3 years; agents to avoid; anticoagulation among cardiac treatments.'
    },
    lmnaClinGen: {
      title: 'LMNA gene curation summary',
      label: 'ClinGen · LMNA',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:6636',
      type: 'Curated gene resource',
      note: 'Definitive for DCM 1A (2026) and semidominant lipodystrophy (2024); limited for ARVC (2019); haploinsufficiency score 3; strong adult actionability for DCM; EDMD actionability assertion pending.'
    },
    lmnaJordan: {
      title: 'Evidence-based assessment of genes in dilated cardiomyopathy',
      label: 'Jordan et al. · Circulation 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8247549/',
      type: 'ClinGen expert panel curation',
      note: 'LMNA among 12 genes with definitive or strong evidence for DCM.'
    },
    lmnaAcmgSf: {
      title: 'ACMG SF v3.2 list for reporting of secondary findings in clinical exome and genome sequencing',
      label: 'Miller et al. · Genet Med 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10524344/',
      type: 'Professional policy statement',
      note: 'LMNA reported for DCM when P/LP with case-level evidence of cardiac association; missense variants never linked to cardiac disease are not reported.'
    }
  }
};
