// DSG2 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
export default {
  symbol: 'DSG2',
  meta: {
    full: 'Desmoglein 2',
    sub: 'Arrhythmogenic cardiomyopathy',
    tags: 'ARVC ARVD10 arrhythmogenic right ventricular cardiomyopathy arrhythmogenic cardiomyopathy biventricular heart failure ventricular tachycardia sudden cardiac death desmosome recessive'
  },
  genotype: 'Heterozygous',
  summary: 'DSG2 variants cause arrhythmogenic cardiomyopathy that is often biventricular, with more left ventricular involvement and heart failure than PKP2 disease. One variant usually causes milder disease than two DSG2 variants or a second desmosomal variant.',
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
        id: 'acm',
        name: 'Arrhythmogenic cardiomyopathy phenotype',
        women: { rel: '42%', unsel: 'Not established', odds: 'Not established' },
        men: { rel: '42%', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'sustained-va',
        name: 'Sustained ventricular arrhythmia',
        women: { rel: 'Not available', unsel: 'Not established', odds: 'Not established' },
        men: { rel: 'Not available', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'lv',
        name: 'Left ventricular involvement',
        women: { rel: 'Not available', unsel: 'Not established', odds: 'Not established' },
        men: { rel: 'Not available', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'va-pooled',
        name: 'Ventricular arrhythmia diagnosis, any ARVC gene (pooled)',
        women: {
          rel: 'Not available',
          unsel: '1.7% (versus 0.3% in controls)',
          odds: '5.85, all ARVC genes, mostly PKP2 (PKP2 alone 11.90)'
        },
        men: {
          rel: 'Not available',
          unsel: '1.7% (versus 0.3% in controls)',
          odds: '5.85, all ARVC genes, mostly PKP2 (PKP2 alone 11.90)'
        }
      }
    ],
    note: 'Relatives: probands excluded. Unselected: UK Biobank carriers aged 40 years and older. All rows pool both sexes. Not available: only data including probands.'
  },
  riskDetails: {
    notes: [
      'Cohorts include carriers of two DSG2 variants or a second desmosomal variant, so single-variant figures are uncertain and likely overstated.'
    ],
    sections: [
      {
        title: 'Arrhythmogenic cardiomyopathy phenotype',
        rows: [
          {
            label: 'Relatives',
            text: '42% (10 of 24 carrier relatives, probands excluded; Padua cohort of 95 carriers, 2020 Padua criteria). 18 family studies: 38 of 72 (52%). UK series of 9 probands: 58% of carrier relatives by 1994 Task Force criteria, 75% by modified criteria.'
          },
          {
            label: 'Single versus multiple variants',
            text: '271 DSG2 or DSC2 carriers (254 DSG2), 5 countries: ARVC in 64.8% with one variant versus 96.2% with multiple, at median 42 versus 33 years; intense exercise brought earlier onset with one variant. East Asian founder p.Phe531Cys: single heterozygous carriers had no end-stage heart failure, transplantation, or cardiac death in follow-up, and malignant arrhythmias later than homozygous carriers.'
          },
          {
            label: 'Unselected carriers',
            text: 'Not established. Geisinger: 1 of 9 DSG2 carriers met criteria for left-dominant ACM.'
          }
        ],
        sources: [ 'dsg2Pinci', 'dsg2Syrris', 'dsg2Chen', 'dsg2Fu', 'dsg2Bourfiss', 'dsg2Carruth' ]
      },
      {
        title: 'Sustained ventricular arrhythmia',
        rows: [
          {
            label: 'Relatives',
            text: 'Probands included: 8% (UK series); major arrhythmic event in 8 of 62 (13%), transplantation 3%, death 3% (Padua). 200 patients with definite DSG2- or DSC2-related ARVC: 41 (20.5%) cardiac death before age 65 years; malignant arrhythmias more frequent with multiple variants.'
          },
          { label: 'Unselected carriers', text: 'Not established for DSG2 alone.' }
        ],
        sources: [ 'dsg2Syrris', 'dsg2Pinci', 'dsg2Chen' ]
      },
      {
        title: 'Left ventricular involvement',
        rows: [
          {
            label: 'Relatives',
            text: 'Probands included: 25% (UK series). 271-carrier cohort: LV dysfunction in 22.1% with one variant, 44.4% with multiple; end-stage heart failure risk higher than in PKP2.'
          }
        ],
        sources: [ 'dsg2Syrris', 'dsg2Chen', 'dsg2ClinGen' ]
      },
      {
        title: 'Ventricular arrhythmia diagnosis, any ARVC gene (pooled)',
        rows: [
          {
            label: 'Women',
            text: 'Recorded ventricular arrhythmia in 1.7% versus 0.3%: OR 5.85 (95% CI 1.98–14.40); UK Biobank carriers of any ARVC-gene variant without cardiomyopathy or heart failure, against genotype-negative controls (sexes pooled). All ARVC genes, mostly PKP2 (53%); PKP2 alone OR 11.90 (95% CI 4.38–27.86). DSG2: 31 of 347 carriers (9%); no DSG2-specific estimate in the main report.'
          },
          {
            label: 'Men',
            text: 'Recorded ventricular arrhythmia in 1.7% versus 0.3%: OR 5.85 (95% CI 1.98–14.40); UK Biobank carriers of any ARVC-gene variant without cardiomyopathy or heart failure, against genotype-negative controls (sexes pooled). All ARVC genes, mostly PKP2 (53%); PKP2 alone OR 11.90 (95% CI 4.38–27.86). DSG2: 31 of 347 carriers (9%); no DSG2-specific estimate in the main report.'
          }
        ],
        sources: [ 'dsg2Bourfiss' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate surveillance and exercise advice here; refer diagnosis, arrhythmic risk, and ICDs.',
      summary: 'Check for a second variant and watch the left ventricle.',
      steps: [
        {
          title: 'Confirm the variant and baseline',
          decision: 'Read the full report before counseling.',
          actions: [
            [
              'At result',
              'Check the report for a second DSG2 variant or a PKP2, DSP, DSC2, or JUP variant. Ask clinical genetics whether this is a recessive founder (such as p.Phe531Cys or p.Thr335Ala), whose single carriers were usually unaffected or mildly affected (Italian cohort) and, in a Chinese series, had milder disease without end-stage heart failure. Keep the surveillance below for these carriers.',
              [ 'dsg2Pinci', 'dsg2Fu', 'dsg2Chen' ]
            ],
            [
              'At result',
              'Take a 3-generation family history (HRS class 1): sudden or unexplained death, cardiomyopathy, heart failure, ICDs. Ask about palpitations, presyncope, syncope, and breathlessness.',
              [ 'dsg2Hrs' ]
            ],
            [
              'At result',
              'Order a 12-lead ECG, 24-hour Holter with PVC count, and imaging (HRS class 1), preferably contrast cardiac MRI of both ventricles; ESC 2023 class 2a in genotype-positive, phenotype-negative relatives.',
              [ 'dsg2Hrs', 'dsg2GuidelineReview', 'dsg2EscCommentary' ]
            ],
            [
              'Found by panel screening, no family history',
              'Do not count the variant as a major criterion; judge disease from the findings.',
              [ 'dsg2Carruth' ]
            ]
          ]
        },
        {
          title: 'Give exercise advice at first visit',
          decision: 'Exercise dose is the one modifiable factor with consistent evidence, including in DSG2; record the advice.',
          actions: [
            [
              'Genotype-positive, phenotype-negative',
              'Counsel that competitive or frequent high-intensity endurance exercise raises the chance of ARVC and ventricular arrhythmia (HRS class 1). ESC 2023: avoiding high-intensity exercise, including competitive sport, may be considered (class 2b); 2015 task force: restrict competitive sport (class 2a).',
              [ 'dsg2Hrs', 'dsg2GuidelineReview', 'dsg2Itf2015' ]
            ],
            [
              'How much is reasonable',
              'Encourage regular low-to-moderate activity. In 101 desmosomal relatives (81% PKP2), only 1 below 650 MET-hours per year (the AHA minimum) met criteria or had sustained arrhythmia, against 50% above it (adjusted OR 0.03, 95% CI 0.003–0.26). Among 87 carriers, 82% of endurance athletes met criteria versus 35%. In DSG2 or DSC2 single-variant carriers, intense exercise was linked to earlier onset.',
              [ 'dsg2Wang2020', 'dsg2James2013', 'dsg2GuidelineReview', 'dsg2Chen' ]
            ],
            [
              'Carrier found by screening',
              'Penetrance is lower and restriction is unstudied; decide together rather than prohibit.',
              [ 'dsg2Hrs' ]
            ],
            [
              'Definite ARVC',
              'No competitive or frequent high-intensity endurance exercise (HRS class 3: harm). ESC 2023 advises against moderate- and high-intensity exercise, including competitive sport (class 3).',
              [ 'dsg2Hrs', 'dsg2GuidelineReview' ]
            ]
          ]
        },
        {
          title: 'Keep surveillance on schedule',
          decision: 'Electrical changes usually appear before structural ones.',
          actions: [
            [
              'Phenotype-negative carriers',
              'Clinical evaluation with 12-lead ECG, ambulatory ECG, and imaging every 1–3 years (HRS class 1), from age 10–12 years in relatives; shorter with a second variant or new findings. 2015 task force: every 2–3 years, mostly through adolescence and young adulthood. ESC 2023: long-term follow-up (class 1).',
              [ 'dsg2Hrs', 'dsg2Itf2015', 'dsg2GuidelineReview', 'dsg2Chen' ]
            ],
            [
              'Imaging',
              'Contrast cardiac MRI periodically where available, since LV involvement is common; echocardiography between MRI studies.',
              [ 'dsg2GuidelineReview', 'dsg2EscCommentary', 'dsg2Hrs', 'dsg2Syrris', 'dsg2Chen' ]
            ],
            [
              'Each visit',
              'Compare with prior tracings; ask about palpitations, presyncope, and syncope. Refer early for new T-wave inversion, more than 500 PVCs per 24 hours, or nonsustained VT.',
              [ 'dsg2GuidelineReview', 'dsg2TeRiele', 'dsg2Hrs' ]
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
              [ 'dsg2Hrs' ]
            ],
            [
              'Definite ARVC',
              'Electrophysiology estimates 5-year sustained arrhythmia risk with the ARVC risk calculator (ESC 2023 class 2a). It performs best in PKP2 and omits LVEF; interpret cautiously with LV involvement.',
              [ 'dsg2RiskCalc', 'dsg2RiskGenotype', 'dsg2GuidelineReview', 'dsg2EscCommentary' ]
            ],
            [
              'ICD decision',
              'Recommended after cardiac arrest or poorly tolerated sustained VT (class 1); reasonable after arrhythmic syncope or tolerated sustained VT (class 2a). Primary prevention, HRS counts major factors (NSVT, inducible VT, LVEF 49% or lower) and minor factors (more than 1,000 PVCs per 24 hours, RV dysfunction, proband status, 2 or more desmosomal variants; male sex, the fifth, does not apply): ICD reasonable with 3 major, 2 major plus 2 minor, or 1 major plus 4 minor (class 2a); may be reasonable with 2 major, 1 major plus 2 minor, or 4 minor (class 2b). LVEF 35% or lower with NYHA class II–III: ICD recommended (HRS class 1); with NYHA class I: reasonable (class 2a). Severe RV or LV dysfunction (EF 35% or lower) in ARVC is also a class 1 ICD indication in guidelines tabulated by a 2025 review. ESC 2023: arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, inducible sustained VT (class 2a). Shared decision.',
              [ 'dsg2Hrs', 'dsg2GuidelineReview' ]
            ],
            [
              'Healthy carrier, no phenotype',
              'No prophylactic ICD, beta-blocker, or antiarrhythmic on genotype alone (2015 task force class 3; HRS finds no support for long-term beta-blockers).',
              [ 'dsg2Itf2015', 'dsg2Hrs' ]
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
              [ 'dsg2Hrs' ]
            ],
            [
              'New criterion on ECG, Holter, or imaging',
              'Refer to the inherited cardiac disease clinic to reassess diagnosis and arrhythmic risk.',
              [ 'dsg2Hrs', 'dsg2TeRiele' ]
            ],
            [
              'Falling LVEF or heart failure symptoms',
              'Cardiology starts standard heart failure therapy. For symptomatic RV dysfunction, ACE inhibitors or ARBs, beta-blockers, aldosterone antagonists, and diuretics are reasonable (HRS class 2a).',
              [ 'dsg2Hrs' ]
            ],
            [
              'Planning pregnancy with ARVC or reduced LVEF',
              'Cardiology pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (modified WHO 2.0 class II–III and above). LVEF 30–45% is class III; LVEF below 30% or NYHA class III–IV is class IV, very high risk, decided with the Pregnancy Heart Team (ESC 2025).',
              [ 'dsg2EscPregnancy' ]
            ],
            [
              'Planning pregnancy on heart failure drugs',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'dsg2EscPregnancy', 'dsg2EscPregnancyReview' ]
            ],
            [
              'Clinical genetics',
              'Offer cascade testing to first-degree relatives with pretest counseling; each child has a 50% chance of inheriting it. Carriers start evaluation at age 10–12 years. Relatives who test negative with a normal evaluation can be released from screening (HRS class 2b; ESC 2023 class 1).',
              [ 'dsg2Hrs', 'dsg2Esc2023', 'dsg2GuidelineReview' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate surveillance and exercise advice here; refer diagnosis, arrhythmic risk, and ICDs.',
      summary: 'Check for a second variant and watch the left ventricle.',
      steps: [
        {
          title: 'Confirm the variant and baseline',
          decision: 'Read the full report before counseling.',
          actions: [
            [
              'At result',
              'Check the report for a second DSG2 variant or a PKP2, DSP, DSC2, or JUP variant. Ask clinical genetics whether this is a recessive founder (such as p.Phe531Cys or p.Thr335Ala), whose single carriers were usually unaffected or mildly affected (Italian cohort) and, in a Chinese series, had milder disease without end-stage heart failure. Keep the surveillance below for these carriers.',
              [ 'dsg2Pinci', 'dsg2Fu', 'dsg2Chen' ]
            ],
            [
              'At result',
              'Take a 3-generation family history (HRS class 1): sudden or unexplained death, cardiomyopathy, heart failure, ICDs. Ask about palpitations, presyncope, syncope, and breathlessness.',
              [ 'dsg2Hrs' ]
            ],
            [
              'At result',
              'Order a 12-lead ECG, 24-hour Holter with PVC count, and imaging (HRS class 1), preferably contrast cardiac MRI of both ventricles; ESC 2023 class 2a in genotype-positive, phenotype-negative relatives.',
              [ 'dsg2Hrs', 'dsg2GuidelineReview', 'dsg2EscCommentary' ]
            ],
            [
              'Found by panel screening, no family history',
              'Do not count the variant as a major criterion; judge disease from the findings.',
              [ 'dsg2Carruth' ]
            ]
          ]
        },
        {
          title: 'Give exercise advice at first visit',
          decision: 'Exercise dose is the one modifiable factor with consistent evidence, including in DSG2; record the advice.',
          actions: [
            [
              'Genotype-positive, phenotype-negative',
              'Counsel that competitive or frequent high-intensity endurance exercise raises the chance of ARVC and ventricular arrhythmia (HRS class 1). ESC 2023: avoiding high-intensity exercise, including competitive sport, may be considered (class 2b); 2015 task force: restrict competitive sport (class 2a).',
              [ 'dsg2Hrs', 'dsg2GuidelineReview', 'dsg2Itf2015' ]
            ],
            [
              'How much is reasonable',
              'Encourage regular low-to-moderate activity. In 101 desmosomal relatives (81% PKP2), only 1 below 650 MET-hours per year (the AHA minimum) met criteria or had sustained arrhythmia, against 50% above it (adjusted OR 0.03, 95% CI 0.003–0.26). Among 87 carriers, 82% of endurance athletes met criteria versus 35%. In DSG2 or DSC2 single-variant carriers, intense exercise was linked to earlier onset.',
              [ 'dsg2Wang2020', 'dsg2James2013', 'dsg2GuidelineReview', 'dsg2Chen' ]
            ],
            [
              'Carrier found by screening',
              'Penetrance is lower and restriction is unstudied; decide together rather than prohibit.',
              [ 'dsg2Hrs' ]
            ],
            [
              'Definite ARVC',
              'No competitive or frequent high-intensity endurance exercise (HRS class 3: harm). ESC 2023 advises against moderate- and high-intensity exercise, including competitive sport (class 3).',
              [ 'dsg2Hrs', 'dsg2GuidelineReview' ]
            ]
          ]
        },
        {
          title: 'Keep surveillance on schedule',
          decision: 'Electrical changes usually appear before structural ones.',
          actions: [
            [
              'Phenotype-negative carriers',
              'Clinical evaluation with 12-lead ECG, ambulatory ECG, and imaging every 1–3 years (HRS class 1), from age 10–12 years in relatives; shorter with a second variant or new findings. 2015 task force: every 2–3 years, mostly through adolescence and young adulthood. ESC 2023: long-term follow-up (class 1).',
              [ 'dsg2Hrs', 'dsg2Itf2015', 'dsg2GuidelineReview', 'dsg2Chen' ]
            ],
            [
              'Imaging',
              'Contrast cardiac MRI periodically where available, since LV involvement is common; echocardiography between MRI studies.',
              [ 'dsg2GuidelineReview', 'dsg2EscCommentary', 'dsg2Hrs', 'dsg2Syrris', 'dsg2Chen' ]
            ],
            [
              'Each visit',
              'Compare with prior tracings; ask about palpitations, presyncope, and syncope. Refer early for new T-wave inversion, more than 500 PVCs per 24 hours, or nonsustained VT.',
              [ 'dsg2GuidelineReview', 'dsg2TeRiele', 'dsg2Hrs' ]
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
              [ 'dsg2Hrs' ]
            ],
            [
              'Definite ARVC',
              'Electrophysiology estimates 5-year sustained arrhythmia risk with the ARVC risk calculator (ESC 2023 class 2a). It performs best in PKP2 and omits LVEF; interpret cautiously with LV involvement.',
              [ 'dsg2RiskCalc', 'dsg2RiskGenotype', 'dsg2GuidelineReview', 'dsg2EscCommentary' ]
            ],
            [
              'ICD decision',
              'Recommended after cardiac arrest or poorly tolerated sustained VT (class 1); reasonable after arrhythmic syncope or tolerated sustained VT (class 2a). Primary prevention, HRS counts major factors (NSVT, inducible VT, LVEF 49% or lower) and minor factors (male sex, which counts for every man, more than 1,000 PVCs per 24 hours, RV dysfunction, proband status, 2 or more desmosomal variants): ICD reasonable with 3 major, 2 major plus 2 minor, or 1 major plus 4 minor (class 2a); may be reasonable with 2 major, 1 major plus 2 minor, or 4 minor (class 2b). LVEF 35% or lower with NYHA class II–III: ICD recommended (HRS class 1); with NYHA class I: reasonable (class 2a). Severe RV or LV dysfunction (EF 35% or lower) in ARVC is also a class 1 ICD indication in guidelines tabulated by a 2025 review. ESC 2023: arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, inducible sustained VT (class 2a). Shared decision.',
              [ 'dsg2Hrs', 'dsg2GuidelineReview' ]
            ],
            [
              'Healthy carrier, no phenotype',
              'No prophylactic ICD, beta-blocker, or antiarrhythmic on genotype alone (2015 task force class 3; HRS finds no support for long-term beta-blockers).',
              [ 'dsg2Itf2015', 'dsg2Hrs' ]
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
              [ 'dsg2Hrs' ]
            ],
            [
              'New criterion on ECG, Holter, or imaging',
              'Refer to the inherited cardiac disease clinic to reassess diagnosis and arrhythmic risk.',
              [ 'dsg2Hrs', 'dsg2TeRiele' ]
            ],
            [
              'Falling LVEF or heart failure symptoms',
              'Cardiology starts standard heart failure therapy. For symptomatic RV dysfunction, ACE inhibitors or ARBs, beta-blockers, aldosterone antagonists, and diuretics are reasonable (HRS class 2a).',
              [ 'dsg2Hrs' ]
            ],
            [
              'Clinical genetics',
              'Offer cascade testing to first-degree relatives with pretest counseling; each child has a 50% chance of inheriting it. Carriers start evaluation at age 10–12 years. Relatives who test negative with a normal evaluation can be released from screening (HRS class 2b; ESC 2023 class 1).',
              [ 'dsg2Hrs', 'dsg2Esc2023', 'dsg2GuidelineReview' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: {
    title: 'Other care',
    items: [
      {
        name: 'Pregnancy',
        text: 'In 120 women with ARVC (224 pregnancies; not DSG2-specific), cardiac events were uncommon and predicted by lower LVEF. Plan pregnancy with cardiology once disease is diagnosed (ESC 2025 pregnancy guideline); offer partner testing for a recessive-acting variant.',
        sources: [ 'dsg2Pregnancy', 'dsg2Pinci', 'dsg2EscPregnancy' ],
        populations: [ 'women' ]
      },
      {
        name: 'Reproduction',
        text: 'Offer partner testing for a recessive-acting variant.',
        sources: [ 'dsg2Pinci' ],
        populations: [ 'men' ]
      }
    ]
  },
  closingNote: 'After diagnosis or an ICD, follow the electrophysiology schedule; ESC 2023 suggests ECG and echocardiography every 1–2 years, yearly ambulatory monitoring, and CMR every 2–5 years.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for autosomal dominant ARVC (2018), limited for dilated cardiomyopathy (2026); some pedigrees show multiple DSG2 variants and recessive inheritance. Adult actionability for ARVC is moderate.',
      sources: [ 'dsg2ClinGen', 'dsg2James2021', 'dsg2ClinGenAction' ]
    },
    {
      title: 'Variant type',
      text: 'Most DSG2 variants in affected carriers are missense (66.8% in the 271-carrier cohort), clustering in the calcium-binding extracellular domains, the furin cleavage site, and the PKP2-binding region. About 5% of reported variants have been seen homozygous.',
      sources: [ 'dsg2Chen', 'dsg2Pinci' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'HRS finds beta-blockers reasonable in ACM without an ICD (class 2a).',
      sources: [ 'dsg2Hrs' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. Two DSG2 variants cause earlier, more severe disease: onset in adolescence or early adulthood, near-complete penetrance, biventricular involvement, severe arrhythmias, and sometimes heart failure needing transplantation. Padua cohort: 4% homozygous, 9% compound heterozygous. The heterozygous plan is the minimum: refer to an inherited cardiac disease center for closer surveillance and arrhythmic risk assessment, and test both parental lines.',
    sources: [ 'dsg2Pinci', 'dsg2Chen', 'dsg2Fu' ]
  },
  notes: [
    'Surveillance, exercise, and ICD guidance follow the 2019 HRS expert consensus on arrhythmogenic cardiomyopathy, read in its accepted-manuscript copy with class and level recorded. The 2023 ESC cardiomyopathy guideline was opened, but its recommendation tables did not render as text; classes attributed to it come from a 2025 systematic review of ACM guidelines and a Spanish Society of Cardiology commentary, which differ on the level of evidence for CMR in phenotype-negative relatives.',
    'The 2022 ESC ventricular arrhythmia guideline could not be read past its device-therapy chapter, and GeneReviews (Arrhythmogenic Right Ventricular Cardiomyopathy Overview, revised May 11, 2023) sat behind a bot check that was not bypassed; neither is cited for any point. The 2025 multinational DSG2 and DSC2 cohort was read as its abstract only.',
    'DSG2 penetrance rests on about 24-person family series, and mixed cohorts include biallelic and digenic carriers, so single-variant risk is uncertain. Figures are cumulative at last follow-up, not remaining risk at the patient’s age, and carriers found by population sequencing are likely at lower risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'dsg2Hrs', 'dsg2Esc2023', 'dsg2GuidelineReview', 'dsg2EscCommentary', 'dsg2Chen', 'dsg2Pinci' ],
  sources: {
    dsg2Hrs: {
      title: '2019 HRS expert consensus statement on evaluation, risk stratification, and management of arrhythmogenic cardiomyopathy',
      label: 'HRS 2019 · ACM consensus',
      url: 'https://doi.org/10.1016/j.hrthm.2019.05.007',
      type: 'Expert consensus statement',
      note: 'Accepted-manuscript copy read with class and level recorded. Relatives evaluated every 1–3 years from age 10–12 years (1, B-NR) with ECG, ambulatory ECG, and imaging (1, B-NR); exercise testing as an adjunct (2b, C-LD); variant-negative relatives released (2b, C-EO); counsel genotype-positive, phenotype-negative carriers on endurance exercise (1, B-NR); no competitive or frequent high-intensity endurance exercise in ARVC (3: Harm, B-NR); ICD indications and major and minor risk factors; beta-blockers reasonable in ACM without an ICD (2a, C-EO) but not supported in carriers; heart failure therapy; 3-generation family history (1, C-EO).'
    },
    dsg2Esc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Opened at the publisher; the recommendation tables did not render as text, so classes come from the two secondary sources below. The narrative supports cascade testing at any age, discharge of variant-negative relatives, and long-term surveillance of carriers.'
    },
    dsg2GuidelineReview: {
      title: 'Arrhythmogenic cardiomyopathy diagnosis and management: a systematic review of clinical practice guidelines and recommendations with insights for future research',
      label: 'Systematic guideline review · Eur Heart J QCCO 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12587283/',
      type: 'Systematic review of guidelines',
      note: 'Full text read. Tabulates ESC 2023 with class and level: avoid high-intensity exercise in genotype-positive, phenotype-negative ARVC family members (2b, C); no moderate- or high-intensity exercise in ARVC (3, B); low-to-moderate exercise for all able individuals (1, C); CMR in genotype-positive, phenotype-negative relatives (2a, C); ARVC risk calculator (2a, B); ICD high-risk features (2a, C); ICD at LVEF above 35% with a high-risk genotype (2a, C with added risk factors; 2b, C without), DSP 3–5% annual sudden death rate; ECG and echocardiography every 1–2 years, yearly ambulatory ECG, CMR every 2–5 years in established disease.'
    },
    dsg2EscCommentary: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'Secondary summary of ESC 2023: sports avoidance retained in ARVC, including healthy carriers; CMR for genotype-positive, phenotype-negative relatives (2a, B); ARVC risk calculator (2a, B), better in PKP2 carriers; DSP and TMEM43 added to high-risk genotypes for ICD at LVEF above 35% (2a, B); flecainide as an alternative to amiodarone (2a, C).'
    },
    dsg2Itf2015: {
      title: 'Treatment of arrhythmogenic right ventricular cardiomyopathy/dysplasia: an international task force consensus statement',
      label: 'Corrado et al. · Eur Heart J 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4670964/',
      type: 'International consensus statement',
      note: 'Healthy gene carriers reassessed every 2–3 years, mostly in adolescence and young adulthood; restriction from competitive sport may be considered in healthy carriers (2a); no prophylactic antiarrhythmic drug, beta-blocker, or ICD in healthy carriers (3); healthy carriers estimated below 1% per year for malignant events.'
    },
    dsg2RiskCalc: {
      title: 'A new prediction model for ventricular arrhythmias in arrhythmogenic right ventricular cardiomyopathy',
      label: 'Cadrin-Tourigny et al. · Eur Heart J 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6568197/',
      type: 'Risk prediction model (arvcrisk.com)',
      note: 'Abstract read. 528 patients with definite ARVC and no prior sustained arrhythmia; 27.7% had sustained arrhythmia over 4.83 years; predictors age, sex, syncope in the prior 6 months, NSVT, 24-hour PVC count, leads with T-wave inversion, and RVEF; optimism-corrected C-index 0.77.'
    },
    dsg2RiskGenotype: {
      title: 'Importance of genotype for risk stratification in arrhythmogenic right ventricular cardiomyopathy using the 2019 ARVC risk calculator',
      label: 'Protonotarios et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9392652/',
      type: 'External validation cohort',
      note: 'Abstract read. 554 patients with definite ARVC; annual sustained arrhythmia rate 2.6%; the calculator overestimated risk; discrimination and calibration were best in PKP2 (n=118); RV measures predicted events in PKP2 but not DSP, and LV function the reverse.'
    },
    dsg2Bourfiss: {
      title: 'Prevalence and disease expression of pathogenic and likely pathogenic variants associated with inherited cardiomyopathies in the general population',
      label: 'Bourfiss et al. · Circ Genom Precis Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9770140/',
      type: 'Genotype-first biobank study (UK Biobank)',
      note: 'Full text read. 347 ARVC-gene carriers among 200,643 participants (1 in 578; 53% PKP2, 14% DSP, 12% DSC2, 9% DSG2); ventricular arrhythmia 1.7% versus 0.3%, OR 5.85 (95% CI 1.98–14.40) in undiagnosed carriers versus controls; PKP2 alone OR 11.90 (4.38–27.86); gene-stratified results only in supplementary Figure S3; cardiomyopathy or heart failure diagnosis 1.2%, not different from controls.'
    },
    dsg2James2013: {
      title: 'Exercise increases age-related penetrance and arrhythmic risk in arrhythmogenic right ventricular dysplasia/cardiomyopathy-associated desmosomal mutation carriers',
      label: 'James et al. · J Am Coll Cardiol 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3809992/',
      type: 'Retrospective carrier cohort',
      note: 'Abstract read. 87 desmosomal carriers: endurance athletes met criteria more often (82% versus 35%); ORs 6.64, 16.7, and 25.3 for the second to top exercise quartiles; all 13 first VT/VF events in follow-up occurred in endurance athletes; reducing exercise lowered risk.'
    },
    dsg2Wang2020: {
      title: 'Exercise restriction is protective for genotype-positive family members of arrhythmogenic right ventricular cardiomyopathy patients',
      label: 'Wang et al. · Europace 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32572458/',
      type: 'Retrospective family cohort',
      note: 'Abstract read. 101 family members with a desmosomal variant (81% PKP2): 44% met criteria and 16% had sustained arrhythmia; exercising below 650 MET-hours per year, the AHA minimum, adjusted OR 0.03 (95% CI 0.003–0.26) for diagnosis or arrhythmia; effect stronger in women.'
    },
    dsg2Carruth: {
      title: 'Clinical findings and diagnostic yield of arrhythmogenic cardiomyopathy through genomic screening of pathogenic or likely pathogenic desmosome gene variants',
      label: 'Carruth et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8284375/',
      type: 'Genotype-first health-system screening (Geisinger MyCode)',
      note: 'Full text confirmed on PMC October 2026. 92 carriers among 64,548 participants (35 DSP, 24 PKP2, 24 DSC2, 9 DSG2; median age 56 years); 59 evaluated; excluding the variant, 1 (2%) definite and 3 (5%) borderline ARVC; 6 left-dominant ACM (5 DSP, 1 DSG2); 2 primary-prevention ICDs, both DSP. The variant should not count as a major criterion in screening.'
    },
    dsg2ClinGen: {
      title: 'DSG2 gene curation summary',
      label: 'ClinGen · DSG2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:3049',
      type: 'Curated gene resource',
      note: 'Gene-disease validity download read October 2026: definitive for autosomal dominant ARVC (2018); limited for dilated cardiomyopathy 1BB (2026).'
    },
    dsg2ClinGenAction: {
      title: 'Arrhythmogenic right ventricular cardiomyopathy: adult actionability summary report AC039',
      label: 'ClinGen Actionability · AC039',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC039',
      type: 'Curated actionability report',
      note: 'Moderate actionability for PKP2, DSP, DSG2, DSC2, JUP, and TMEM43 for sudden cardiac death. Summarizes older guidance and family data, including 31% penetrance in PKP2 relatives excluding probands.'
    },
    dsg2James2021: {
      title: 'International evidence based reappraisal of genes associated with arrhythmogenic right ventricular cardiomyopathy using the Clinical Genome Resource framework',
      label: 'James et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205996/',
      type: 'ClinGen expert panel curation',
      note: 'Full text read. Six genes definitive for ARVC (PKP2, DSP, DSG2, DSC2, JUP, TMEM43); heterozygous DSP carriers can show subtle skin and hair findings; pedigrees with multiple DSC2 and DSG2 variants and recessive-pattern inheritance in specific populations.'
    },
    dsg2TeRiele: {
      title: 'Yield of serial evaluation in at-risk family members of patients with ARVD/C',
      label: 'te Riele et al. · J Am Coll Cardiol 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4380221/',
      type: 'Family cohort',
      note: 'Abstract read. 117 at-risk relatives (72% carriers, 92% of them PKP2): 37% met 2010 criteria at first evaluation; 30% of reassessed relatives progressed over 4.1 years, almost always electrically first.'
    },
    dsg2Pregnancy: {
      title: 'Effect of pregnancy in arrhythmogenic right ventricular cardiomyopathy',
      label: 'Wu et al. · Am J Cardiol 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31836129/',
      type: 'Retrospective single-country cohort',
      note: 'Abstract read. 224 pregnancies in 120 women with ARVC: 12 cardiac events, including 1 sustained VT and 1 heart failure admission; pregnancy did not affect long-term survival; lower LVEF predicted events. Not genotype-specific.'
    },
    dsg2Syrris: {
      title: 'Desmoglein-2 mutations in arrhythmogenic right ventricular cardiomyopathy: a genotype-phenotype characterization of familial disease',
      label: 'Syrris et al. · Eur Heart J 2007',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17105751/',
      type: 'Family cohort',
      note: 'Abstract read. 9 probands among 86 ARVC patients; penetrance in carrier family members 58% by Task Force criteria and 75% by modified criteria; among gene carriers, RV abnormalities 66%, LV involvement 25%, sustained arrhythmia 8%.'
    },
    dsg2Pinci: {
      title: 'Integrative genomic and literature assessment of desmoglein 2-related arrhythmogenic cardiomyopathy with Italian cohort validation',
      label: 'Pinci et al. · Commun Med 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12987970/',
      type: 'Literature review and single-country cohort',
      note: 'Full text read. 95 Padua DSG2 carriers (46 probands; 83% heterozygous, 4% homozygous, 9% compound heterozygous): penetrance 42% (10 of 24) in relatives, 52% (38 of 72) in published families; major arrhythmia 13%, transplantation 3%, death 3%; biallelic and digenic carriers earlier and more severe; recessive-acting variants such as p.Thr335Ala and p.Phe531Cys.'
    },
    dsg2EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling for women with heart disease who are considering pregnancy, Pregnancy Heart Team involvement for modified WHO 2.0 class II–III and above, class III for LVEF 30–45% and class IV (very high risk, shared decision with the Pregnancy Heart Team) for LVEF below 30% or NYHA III–IV, ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors contraindicated and changed before pregnancy (section 6.1.1), beta-blockers continued with fetal growth monitoring, and atenolol not recommended (section 5.2.9). Does not name ivabradine.'
    },
    dsg2EscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: lists ivabradine with ACE inhibitors, ARBs, ARNIs, MRAs and SGLT2 inhibitors as not recommended in pregnancy (III C). Cited for ivabradine, which the guideline text does not name.'
    },
    dsg2Chen: {
      title: 'Natural history and clinical outcomes of patients with DSG2/DSC2 variant-related arrhythmogenic right ventricular cardiomyopathy',
      label: 'Chen et al. · Circulation 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/40123482/',
      type: 'Multinational cohort',
      note: 'Abstract read. 271 carriers (254 DSG2, 165 probands, 66.8% missense, 28.8% multiple variants): ARVC in 64.8% of single-variant versus 96.2% of multiple-variant carriers; LV dysfunction 22.1% versus 44.4%; 20.5% of 200 with definite ARVC died of a cardiac cause before 65 years; more end-stage heart failure than PKP2; intense exercise linked to earlier onset.'
    },
    dsg2Fu: {
      title: 'Clinical features and outcome of arrhythmogenic cardiomyopathy because of a desmoglein-2 founder variant: a multicenter study',
      label: 'Fu et al. · Heart Rhythm 2026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41662985/',
      type: 'Multicenter founder-variant cohort',
      note: 'Abstract read. 91 carriers of p.Phe531Cys (21 single heterozygous, 21 with an added rare variant, 49 homozygous): homozygous carriers had earlier malignant arrhythmias; single heterozygous carriers remained free of end-stage heart failure and composite events.'
    }
  }
};
