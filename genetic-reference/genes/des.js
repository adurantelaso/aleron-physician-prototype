// DES record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
export default {
  symbol: 'DES',
  meta: {
    full: 'desmin',
    sub: 'Desminopathy',
    tags: 'desmin desminopathy myofibrillar myopathy MFM1 dilated cardiomyopathy restrictive cardiomyopathy arrhythmogenic cardiomyopathy ARVC AV block conduction disease pacemaker ICD sudden death skeletal myopathy heart muscle'
  },
  genotype: 'Heterozygous',
  summary: 'Dilated, restrictive, or arrhythmogenic cardiomyopathy with atrioventricular block, often with slowly progressive skeletal myopathy. Cardiac disease usually starts in the 30s and can precede weakness.',
  table: {
    caption: 'Cardiac and muscle risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'all', label: 'Frequency, all reported carriers (%)' },
      { key: 'probands', label: 'Frequency, probands (%)' },
      { key: 'relatives', label: 'Frequency, carrier relatives (%)' }
    ],
    rows: [
      {
        id: 'any-cardiac',
        name: 'Any cardiac involvement (cardiomyopathy or major cardiac event)',
        women: { all: '73.0% (168 of 230)', probands: '81.7%', relatives: '63.6%' },
        men: { all: '73.0% (168 of 230)', probands: '81.7%', relatives: '63.6%' }
      },
      {
        id: 'cardiomyopathy',
        name: 'Cardiomyopathy, any type',
        women: { all: '53.9%', probands: '62.5%', relatives: '44.5%' },
        men: { all: '53.9%', probands: '62.5%', relatives: '44.5%' }
      },
      {
        id: 'conduction',
        name: 'Conduction disease (mostly AV block needing a device)',
        women: { all: '41.7%', probands: '49.2%', relatives: '33.6%' },
        men: { all: '41.7%', probands: '49.2%', relatives: '33.6%' }
      },
      {
        id: 'heart-failure',
        name: 'Heart failure event (hospitalization, LVAD or transplant, or death)',
        women: { all: '11.0% (12 of 109)', probands: '29.2%', relatives: '7.3%' },
        men: { all: '25.6% (31 of 121)', probands: '29.2%', relatives: '7.3%' }
      },
      {
        id: 'sustained-va',
        name: 'Sustained ventricular arrhythmia',
        women: { all: '10.1% (11 of 109)', probands: '16.7%', relatives: '14.5%' },
        men: { all: '20.7% (25 of 121)', probands: '16.7%', relatives: '14.5%' }
      },
      {
        id: 'atrial-fibrillation',
        name: 'Atrial fibrillation',
        women: { all: '11.7%', probands: 'Not established', relatives: 'Not established' },
        men: { all: '11.7%', probands: 'Not established', relatives: 'Not established' }
      },
      {
        id: 'skeletal',
        name: 'Skeletal muscle involvement',
        women: { all: '55.7%', probands: 'Not established', relatives: 'Not established' },
        men: { all: '55.7%', probands: 'Not established', relatives: 'Not established' }
      }
    ],
    note: '230 published carriers, median age 31 years at first evaluation, median follow-up 3 years. All rows pool both sexes except the all-carrier heart failure and ventricular arrhythmia cells, which are by sex. Frequencies at last report, not lifetime risks. 17 of 230 (7.4%; 15 of 120 probands) carried two DES variants and are included in the all-carrier and proband columns; the relative column (108 of 110 heterozygous) best reflects a single-copy result and is closest to a panel finding.'
  },
  riskDetails: {
    notes: [
      'Published families (52.6% men, 52.2% probands) are enriched for severe disease, with short follow-up and no non-carrier comparison. In a cross-sectional comparison of DCM referral cases with UK Biobank and gnomAD reference populations, rare DES missense variants as a group (not restricted to pathogenic) had DCM penetrance of 1.0% (95% CI 0.7–1.5%); no estimate exists for curated pathogenic variants or for conduction disease, so penetrance in a panel-found pathogenic carrier is not established. DES causes under 1% of dilated cardiomyopathy.'
    ],
    sections: [
      {
        title: 'Any cardiac involvement',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 81.7% of probands, 63.6% of relatives (about 70 of 110; p=0.002). 2011 meta-analysis (159 carriers): cardiac signs 74%, isolated cardiac 22%, cardiac and neurological 49%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 81.7% of probands, 63.6% of relatives (about 70 of 110; p=0.002). 2011 meta-analysis (159 carriers): cardiac signs 74%, isolated cardiac 22%, cardiac and neurological 49%.'
          },
          {
            label: 'Timing',
            text: 'Median age at first major cardiac event 36.5 years (IQR 24.0–48.0): 30.0 years in probands, 38.0 years in relatives. 1.59% per person-year (95% CI 1.32–1.87%). A major cardiac event was the first sign of disease in 36.1% (83 of 230).'
          }
        ],
        sources: [ 'desAsatryan', 'desVanSpaendonck', 'desClingenMfm' ]
      },
      {
        title: 'Cardiomyopathy, any type',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 53.9% (124 of 230): dilated 14.8%, restrictive 13.5%, arrhythmogenic 7.0%, hypertrophic 6.1%, ARVC 5.2%, other 7.4%. Probands 62.5% versus relatives 44.5% (p=0.018).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 53.9% (124 of 230): dilated 14.8%, restrictive 13.5%, arrhythmogenic 7.0%, hypertrophic 6.1%, ARVC 5.2%, other 7.4%. Probands 62.5% versus relatives 44.5% (p=0.018).'
          },
          {
            label: 'Population carriers',
            text: 'Cross-sectional comparison of DCM referral cases with UK Biobank and gnomAD reference populations; rare DES missense variants as a group, not restricted to pathogenic: DCM penetrance 1.0% (95% CI 0.7–1.5%). Not established for curated pathogenic variants.'
          },
          {
            label: 'Arrhythmogenic form',
            text: '82 patients, 16 European families: 11 had sudden death, heart failure death, or transplant before evaluation; 59 of 68 survivors (86%) had cardiomyopathy, left-dominant 50%, biventricular 34%; late gadolinium enhancement 36 of 53 (ring-like 49%). Over a median 6.7 years, 15 more had a major arrhythmic or heart failure event. Predictors: male sex, nonsustained VT, LVEF 50% or lower.'
          }
        ],
        sources: [ 'desAsatryan', 'desBermudez', 'desVanSpaendonck', 'desMcGurk' ]
      },
      {
        title: 'Conduction disease',
        rows: [
          {
            label: 'Women',
            text: 'No sex difference (HR 0.97, 95% CI 0.65–1.46). Sexes pooled: 41.7% (96 of 230): complete AV block 66, unspecified AV block needing a device 19, advanced AV block 5, other conduction disease needing a device 5. Median age 32.0 years (IQR 23.0–40.0) without baseline cardiomyopathy. Probands 49.2% versus relatives 33.6% (p=0.017).'
          },
          {
            label: 'Men',
            text: 'No sex difference (HR 0.97, 95% CI 0.65–1.46). Sexes pooled: 41.7% (96 of 230): complete AV block 66, unspecified AV block needing a device 19, advanced AV block 5, other conduction disease needing a device 5. Median age 32.0 years (IQR 23.0–40.0) without baseline cardiomyopathy. Probands 49.2% versus relatives 33.6% (p=0.017).'
          }
        ],
        sources: [ 'desAsatryan' ]
      },
      {
        title: 'Heart failure event',
        rows: [
          {
            label: 'Women',
            text: 'Women 11.0% (12 of 109), against 25.6% (31 of 121) in men (men’s HR 2.45, 95% CI 1.26–4.77). Sexes pooled: 18.7% (43 of 230): 23 hospitalizations, 19 LVAD or transplant, 13 deaths; probands 29.2% versus relatives 7.3% (p<0.001).'
          },
          {
            label: 'Men',
            text: 'Men 25.6% (31 of 121), against 11.0% (12 of 109) in women; HR 2.45 (95% CI 1.26–4.77). Sexes pooled: 18.7% (43 of 230): 23 hospitalizations, 19 LVAD or transplant, 13 deaths; probands 29.2% versus relatives 7.3% (p<0.001).'
          }
        ],
        sources: [ 'desAsatryan' ]
      },
      {
        title: 'Sustained ventricular arrhythmia',
        rows: [
          {
            label: 'Women',
            text: 'Women 10.1% (11 of 109), against 20.7% (25 of 121) in men (men’s HR 2.28, 95% CI 1.12–4.64). In the arrhythmogenic form, women did better than LMNA controls. Sexes pooled: 15.7% (36 of 230): VT 19, VF 4, appropriate ICD therapy 8, sudden cardiac death 5; probands 16.7% versus relatives 14.5% (p=0.658); in the 2011 meta-analysis (159 carriers), two died suddenly despite a pacemaker.'
          },
          {
            label: 'Men',
            text: 'Men 20.7% (25 of 121), against 10.1% (11 of 109) in women; HR 2.28 (95% CI 1.12–4.64). In the arrhythmogenic form, men fared like LMNA and FLNC truncating cohorts. Sexes pooled: 15.7% (36 of 230): VT 19, VF 4, appropriate ICD therapy 8, sudden cardiac death 5; probands 16.7% versus relatives 14.5% (p=0.658); in the 2011 meta-analysis (159 carriers), two died suddenly despite a pacemaker.'
          }
        ],
        sources: [ 'desAsatryan', 'desBermudez', 'desVanSpaendonck' ]
      },
      {
        title: 'Atrial fibrillation',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 11.7% (27 of 230), median age 43.0 years.' },
          { label: 'Men', text: 'Sexes pooled: 11.7% (27 of 230), median age 43.0 years.' }
        ],
        sources: [ 'desAsatryan' ]
      },
      {
        title: 'Skeletal muscle involvement',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Skeletal alone 17.0% (39), cardiac and skeletal 38.7% (89). 2011 meta-analysis: myopathy or weakness in more than 70%, normal CK in a third of those; onset generally in the 30s.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Skeletal alone 17.0% (39), cardiac and skeletal 38.7% (89). 2011 meta-analysis: myopathy or weakness in more than 70%, normal CK in a third of those; onset generally in the 30s.'
          },
          {
            label: 'Course',
            text: '23 patients: 67% needed gait aids and 31% a wheelchair by age 60 years; more cardiac and respiratory involvement than other myofibrillar myopathies. Respiratory involvement 26–32%.'
          }
        ],
        sources: [ 'desAsatryan', 'desVanSpaendonck', 'desWannarong', 'desClingenMfm' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate cardiac and rhythm surveillance here; refer device, heart failure, neuromuscular decisions.',
      summary: 'Inherited-cardiomyopathy cardiology owns device and heart failure decisions.',
      steps: [
        {
          title: 'Confirm the variant; order baseline',
          decision: 'Record the next due date.',
          actions: [
            [
              'Variant report',
              'Confirm the variant is reported with disease in one copy; a few non-truncating DES variants also act only with two. A variant of uncertain significance does not start this pathway.',
              [ 'desClingenMfm', 'acmg' ]
            ],
            [
              'Truncating variant (nonsense, frameshift, canonical splice)',
              'Ask the laboratory or genetics whether heterozygous disease has been shown; many truncating DES variants act only with two copies.',
              [ 'desAsatryan', 'desClingenMfm' ]
            ],
            [
              'At result',
              '12-lead ECG, echocardiogram, and 24–48-hour ambulatory ECG. Look for PR prolongation, bundle branch block, AV block, ventricular ectopy, and nonsustained VT.',
              [ 'desClingenDcm', 'desHrs2019', 'desEsc2023' ]
            ],
            [
              'At result',
              'Contrast-enhanced cardiac MRI (ESC class IIa for genotype-positive relatives).',
              [ 'desEscComment', 'desBermudez' ]
            ],
            [
              'At result',
              'CK, NT-proBNP, troponin, renal, liver, and thyroid function. Normal CK does not exclude desminopathy.',
              [ 'desClingenDcm', 'desVanSpaendonck' ]
            ],
            [
              'At result',
              'Ask about distal leg weakness, falls, dysphagia, orthopnea, palpitations, presyncope, and syncope. 3-generation family history including pacemakers, sudden death, cardiomyopathy, and muscle disease.',
              [ 'desHrs2019', 'desClingenMfm' ]
            ]
          ]
        },
        {
          title: 'Survey conduction and rhythm yearly',
          decision: 'AV block can precede cardiomyopathy.',
          actions: [
            [
              'Normal baseline, adults',
              'Yearly review with ECG and echocardiogram or cardiac MRI; ambulatory ECG at least every 1–3 years. No guideline sets yearly review; HFSA 2018 allows every 2–3 years for DCM carriers aged 20–50 years.',
              [ 'desClingenMfm', 'desHrs2019', 'desHfsa' ]
            ],
            [
              'New PR prolongation, bundle branch block, second-degree AV block, palpitations, presyncope, or syncope',
              'Repeat ambulatory monitoring now, consider extended monitoring, and refer to electrophysiology.',
              [ 'desClingenDcm', 'desAan' ]
            ]
          ]
        },
        {
          title: 'Refer device and heart failure decisions',
          decision: 'Continue and monitor the specialist plan here.',
          actions: [
            [
              'At diagnosis',
              'Inherited-cardiomyopathy cardiology to review baseline studies, agree surveillance, and assess sudden-death risk.',
              [ 'desClingenDcm', 'desEscComment' ]
            ],
            [
              'AV block needing pacing',
              'Ask electrophysiology whether an ICD rather than a pacemaker alone is appropriate; carriers have died suddenly with a pacemaker (expert opinion).',
              [ 'desClingenMfm', 'desAsatryan', 'desVanSpaendonck' ]
            ],
            [
              'Cardiomyopathy, LVEF above 35%',
              'ClinGen lists DES as a high-risk genotype for considering a primary-prevention ICD at LVEF above 35% with additional risk factors; in DES arrhythmogenic cardiomyopathy those were nonsustained VT and LVEF 50% or lower, with male sex the third (Bermúdez-Jiménez 2024). ESC 2023 high-risk genotypes (LMNA, FLNC, DSP, TMEM43, PLN, RBM20) exclude DES; specialist decision.',
              [ 'desClingenDcm', 'desEscComment', 'desBermudez' ]
            ],
            [
              'LVEF 35% or lower after 3 months of optimal therapy, with symptoms',
              'Consider an ICD.',
              [ 'desClingenDcm' ]
            ],
            [
              'Reduced ejection fraction',
              'Guideline-directed therapy (ACE inhibitor, beta-blocker, mineralocorticoid receptor antagonist, SGLT2 inhibitor); check blood pressure, potassium, and renal function here.',
              [ 'desClingenDcm' ]
            ],
            [
              'Advanced heart failure or restrictive physiology',
              'Heart failure center for advanced therapies; 19 of 230 carriers received an LVAD or transplant.',
              [ 'desAsatryan', 'desClingenDcm' ]
            ]
          ]
        },
        {
          title: 'Refer for neuromuscular and respiratory care',
          decision: 'Carriers without muscle findings stay in cardiac surveillance.',
          actions: [
            [
              'Weakness, raised CK, dysphagia, or myopathy',
              'Multidisciplinary neuromuscular clinic.',
              [ 'desClingenMfm', 'desAan' ]
            ],
            [
              'Myopathy diagnosed',
              'Pulmonary function testing at diagnosis and periodically; respiratory failure often arrives without warning.',
              [ 'desClingenMfm', 'desAan' ]
            ],
            [
              'Dysphagia, aspiration, or weight loss',
              'Swallowing or gastroenterology evaluation.',
              [ 'desClingenMfm' ]
            ],
            [ 'Before anesthesia or sedation', 'Cardiac evaluation first.', [ 'desClingenMfm' ] ]
          ]
        },
        {
          title: 'Counsel on exercise; test relatives',
          decision: 'Each child has a 50% chance of inheriting it.',
          actions: [
            [
              'Exercise counseling',
              'Regular low-to-moderate activity (ESC class I). Avoid exercising to exhaustion, supramaximal high-intensity exercise, and dehydration. With an arrhythmogenic phenotype in the patient or family, avoid competitive or frequent high-intensity endurance exercise.',
              [ 'desEscComment', 'desClingenMfm', 'desHrs2019' ]
            ],
            [
              'First-degree relatives',
              'Cascade testing with counseling. Noncarriers with a normal evaluation may be released from screening (class IIb).',
              [ 'desHrs2019', 'desEscComment' ]
            ],
            [
              'Planning pregnancy',
              'Preconception genetic counseling, including prenatal and preimplantation options; with any cardiomyopathy or conduction disease, cardiology pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (modified WHO 2.0 class II–III and above).',
              [ 'desEscPregnancy' ]
            ],
            [
              'Planning pregnancy while on heart failure drugs',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'desEscPregnancy', 'desEscPregnancyReview' ]
            ],
            [
              'Carrier relatives from age 10–12 years',
              'ECG, ambulatory ECG, and cardiac imaging every 1–3 years (HRS class I); HFSA: every 1–2 years before age 13 years when a first-degree relative is affected.',
              [ 'desHrs2019', 'desHfsa' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate cardiac and rhythm surveillance here; refer device, heart failure, neuromuscular decisions.',
      summary: 'Inherited-cardiomyopathy cardiology owns device and heart failure decisions.',
      steps: [
        {
          title: 'Confirm the variant; order baseline',
          decision: 'Record the next due date.',
          actions: [
            [
              'Variant report',
              'Confirm the variant is reported with disease in one copy; a few non-truncating DES variants also act only with two. A variant of uncertain significance does not start this pathway.',
              [ 'desClingenMfm', 'acmg' ]
            ],
            [
              'Truncating variant (nonsense, frameshift, canonical splice)',
              'Ask the laboratory or genetics whether heterozygous disease has been shown; many truncating DES variants act only with two copies.',
              [ 'desAsatryan', 'desClingenMfm' ]
            ],
            [
              'At result',
              '12-lead ECG, echocardiogram, and 24–48-hour ambulatory ECG. Look for PR prolongation, bundle branch block, AV block, ventricular ectopy, and nonsustained VT.',
              [ 'desClingenDcm', 'desHrs2019', 'desEsc2023' ]
            ],
            [
              'At result',
              'Contrast-enhanced cardiac MRI (ESC class IIa for genotype-positive relatives).',
              [ 'desEscComment', 'desBermudez' ]
            ],
            [
              'At result',
              'CK, NT-proBNP, troponin, renal, liver, and thyroid function. Normal CK does not exclude desminopathy.',
              [ 'desClingenDcm', 'desVanSpaendonck' ]
            ],
            [
              'At result',
              'Ask about distal leg weakness, falls, dysphagia, orthopnea, palpitations, presyncope, and syncope. 3-generation family history including pacemakers, sudden death, cardiomyopathy, and muscle disease.',
              [ 'desHrs2019', 'desClingenMfm' ]
            ]
          ]
        },
        {
          title: 'Survey conduction and rhythm yearly',
          decision: 'AV block can precede cardiomyopathy.',
          actions: [
            [
              'Normal baseline, adults',
              'Yearly review with ECG and echocardiogram or cardiac MRI; ambulatory ECG at least every 1–3 years. No guideline sets yearly review; HFSA 2018 allows every 2–3 years for DCM carriers aged 20–50 years.',
              [ 'desClingenMfm', 'desHrs2019', 'desHfsa' ]
            ],
            [
              'Every review',
              'Hold to the yearly schedule; men have higher risk of sustained ventricular arrhythmia (HR 2.28) and heart failure events (HR 2.45).',
              [ 'desAsatryan', 'desBermudez' ]
            ],
            [
              'New PR prolongation, bundle branch block, second-degree AV block, palpitations, presyncope, or syncope',
              'Repeat ambulatory monitoring now, consider extended monitoring, and refer to electrophysiology.',
              [ 'desClingenDcm', 'desAan' ]
            ]
          ]
        },
        {
          title: 'Refer device and heart failure decisions',
          decision: 'Continue and monitor the specialist plan here.',
          actions: [
            [
              'At diagnosis',
              'Inherited-cardiomyopathy cardiology to review baseline studies, agree surveillance, and assess sudden-death risk.',
              [ 'desClingenDcm', 'desEscComment' ]
            ],
            [
              'AV block needing pacing',
              'Ask electrophysiology whether an ICD rather than a pacemaker alone is appropriate; carriers have died suddenly with a pacemaker (expert opinion).',
              [ 'desClingenMfm', 'desAsatryan', 'desVanSpaendonck' ]
            ],
            [
              'Cardiomyopathy, LVEF above 35%',
              'ClinGen lists DES as a high-risk genotype for considering a primary-prevention ICD at LVEF above 35% with additional risk factors; in DES arrhythmogenic cardiomyopathy those were male sex, which applies to every man, nonsustained VT, and LVEF 50% or lower (Bermúdez-Jiménez 2024). ESC 2023 high-risk genotypes (LMNA, FLNC, DSP, TMEM43, PLN, RBM20) exclude DES; specialist decision.',
              [ 'desClingenDcm', 'desEscComment', 'desBermudez' ]
            ],
            [
              'LVEF 35% or lower after 3 months of optimal therapy, with symptoms',
              'Consider an ICD.',
              [ 'desClingenDcm' ]
            ],
            [
              'Reduced ejection fraction',
              'Guideline-directed therapy (ACE inhibitor, beta-blocker, mineralocorticoid receptor antagonist, SGLT2 inhibitor); check blood pressure, potassium, and renal function here.',
              [ 'desClingenDcm' ]
            ],
            [
              'Advanced heart failure or restrictive physiology',
              'Heart failure center for advanced therapies; 19 of 230 carriers received an LVAD or transplant.',
              [ 'desAsatryan', 'desClingenDcm' ]
            ]
          ]
        },
        {
          title: 'Refer for neuromuscular and respiratory care',
          decision: 'Carriers without muscle findings stay in cardiac surveillance.',
          actions: [
            [
              'Weakness, raised CK, dysphagia, or myopathy',
              'Multidisciplinary neuromuscular clinic.',
              [ 'desClingenMfm', 'desAan' ]
            ],
            [
              'Myopathy diagnosed',
              'Pulmonary function testing at diagnosis and periodically; respiratory failure often arrives without warning.',
              [ 'desClingenMfm', 'desAan' ]
            ],
            [
              'Dysphagia, aspiration, or weight loss',
              'Swallowing or gastroenterology evaluation.',
              [ 'desClingenMfm' ]
            ],
            [ 'Before anesthesia or sedation', 'Cardiac evaluation first.', [ 'desClingenMfm' ] ]
          ]
        },
        {
          title: 'Counsel on exercise; test relatives',
          decision: 'Each child has a 50% chance of inheriting it.',
          actions: [
            [
              'Exercise counseling',
              'Regular low-to-moderate activity (ESC class I). Avoid exercising to exhaustion, supramaximal high-intensity exercise, and dehydration. With an arrhythmogenic phenotype in the patient or family, avoid competitive or frequent high-intensity endurance exercise.',
              [ 'desEscComment', 'desClingenMfm', 'desHrs2019' ]
            ],
            [
              'First-degree relatives',
              'Cascade testing with counseling. Noncarriers with a normal evaluation may be released from screening (class IIb).',
              [ 'desHrs2019', 'desEscComment' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Preconception genetic counseling, including prenatal and preimplantation options.',
              [ 'desEsc2023' ]
            ],
            [
              'Carrier relatives from age 10–12 years',
              'ECG, ambulatory ECG, and cardiac imaging every 1–3 years (HRS class I); HFSA: every 1–2 years before age 13 years when a first-degree relative is affected.',
              [ 'desHrs2019', 'desHfsa' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'With an existing device or heart failure, coordinate surveillance with the treating electrophysiologist and heart failure cardiologist.',
  details: [
    {
      title: 'Severity',
      text: 'Death from complete heart block, ventricular arrhythmia, or heart failure. 11.3% of 230 carriers had died (8.3% cardiovascular) at a median age of 40 years; a quarter of 159 at a mean age of 49 years.',
      sources: [ 'desAsatryan', 'desVanSpaendonck', 'desBermudez' ]
    },
    {
      title: 'Age at onset',
      text: 'Onset ranges from the first to the seventh decade; 22.5% of probands were first seen before age 18 years.',
      sources: [ 'desClingenMfm', 'desAsatryan' ]
    },
    {
      title: 'Variant location',
      text: '2B rod domain variants predominated in isolated muscle disease, head and tail variants in isolated heart disease; ClinGen judges these correlations not yet useful clinically.',
      sources: [ 'desVanSpaendonck', 'desClingenMfm' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for dilated cardiomyopathy (March 2026); Moderate for ARVC (2018). ACMG secondary findings list (v3.3). ESC 2023 lists desminopathy among causes of AV block with cardiomyopathy. HRS 2019 called early arrhythmia uncommon; later pooled data show frequent conduction disease and ventricular arrhythmia.',
      sources: [ 'desClingenValidity', 'desClingenArvc', 'desAcmgSf', 'desEsc2023', 'desHrs2019', 'desAsatryan' ]
    },
    {
      title: 'If cardiomyopathy develops',
      text: 'Device decisions weigh conduction disease and ventricular arrhythmia together; refer for transplant in advanced or restrictive disease.',
      sources: [ 'desClingenDcm', 'desClingenMfm', 'desGeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Homozygous and compound heterozygous cases start earlier and progress faster, while heterozygous relatives were unaffected; this plan does not apply. Refer to cardiology and a neuromuscular center. Confirm with genetics whether a heterozygous carrier of a recessive-acting variant needs surveillance.',
    sources: [ 'desClingenMfm' ]
  },
  notes: [
    'No guideline sets a DES-specific surveillance schedule for carriers without disease. This page combines ClinGen’s myofibrillar myopathy report (yearly ECG and imaging reasonable), the HRS 2019 schedule for relatives in arrhythmogenic cardiomyopathy (every 1–3 years from age 10–12 years, with ambulatory ECG), and the HFSA 2018 family-screening table. Yearly review is a proposed default, not a guideline mandate. Device criteria for DES are expert opinion.',
    'Read secondhand or in part: the 2023 ESC cardiomyopathy guideline, whose recommendation tables are images, with classes and levels taken from the Rev Esp Cardiol commentary; the HRS 2019 consensus through its executive summary (Utrecht University repository copy); the Asatryan meta-analysis through its PMC full text; Bermúdez-Jiménez 2024, van Spaendonck-Zwarts 2011, and Wannarong 2025 as abstracts; and the GeneReviews myofibrillar myopathy chapter, retired and last updated in 2012, as an abstract through Europe PMC because NCBI Bookshelf showed a bot check. The AAN 2014 limb-girdle and distal dystrophy guideline is marked retired. Pregnancy steps follow the 2025 ESC pregnancy guideline full text (sections 5.2.3, 5.2.9 and 6.1.1, mWHO 2.0 table); ivabradine comes from an open-access 2026 commentary (PMC13147266).',
    'This page assumes a pathogenic or likely pathogenic DES variant. Frequencies come from published, mostly clinically ascertained families and are not lifetime or remaining risk; an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'desClingenMfm',
    'desHrs2019',
    'desHfsa',
    'desEsc2023',
    'desEscComment',
    'desGeneReviews',
    'desAan',
    'desMcGurk',
    'acmg'
  ],
  sources: {
    desAsatryan: {
      title: 'Natural history, phenotype spectrum, and clinical outcomes of desmin (DES)-associated cardiomyopathy',
      label: 'Asatryan et al. · Circ Genom Precis Med 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11999772/',
      type: 'Systematic review and individual patient data meta-analysis',
      note: '230 patients from 71 reports. Cardiomyopathy 53.9%, conduction disease 41.7%, sustained VA 15.7%, heart failure events 18.7%, AF 11.7%; probands versus relatives (Table 1); men versus women HR 2.28 for VA and 2.45 for heart failure; authors favor a low threshold for ICD in men and when pacing is needed. Published cases, short follow-up.'
    },
    desBermudez: {
      title: 'Phenotype and clinical outcomes in desmin-related arrhythmogenic cardiomyopathy',
      label: 'Bermúdez-Jiménez et al. · JACC Clin Electrophysiol 2024',
      url: 'https://doi.org/10.1016/j.jacep.2024.02.031',
      type: 'Multicenter family cohort',
      note: 'Abstract read. 82 patients from 16 families at 10 European centers; outcomes over median 6.7 years; male sex, NSVT, and LVEF of 50% or lower predicted events; men similar to LMNA and FLNC truncating-variant controls.'
    },
    desVanSpaendonck: {
      title: 'Desmin-related myopathy',
      label: 'van Spaendonck-Zwarts et al. · Clin Genet 2011',
      url: 'https://doi.org/10.1111/j.1399-0004.2010.01512.x',
      type: 'Review and meta-analysis of reported carriers',
      note: 'Abstract read. 159 carriers, 40 variants: neurological and cardiac signs each 74%; cardiomyopathy up to 50%; conduction disease or arrhythmia about 60%; normal CK in a third with myopathy; a quarter died at mean age 49 years; two sudden deaths with a pacemaker.'
    },
    desWannarong: {
      title: 'Natural history and phenotypic spectrum of myofibrillar myopathies and myopathies associated with MFM-related genes',
      label: 'Wannarong et al. · Neurology 2025',
      url: 'https://doi.org/10.1212/WNL.0000000000214255',
      type: 'Single-center retrospective cohort',
      note: 'Abstract read. 80 Mayo Clinic patients, 23 with DES; by age 60 years, 67% of desminopathy patients needed gait aids and 31% a wheelchair; earlier and more frequent cardiac involvement in desminopathy.'
    },
    desClingenValidity: {
      title: 'ClinGen gene-disease validity: DES and dilated cardiomyopathy 1I',
      label: 'ClinGen · DES DCM validity 2026',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_91b2595a-5eb9-4ac3-aa3d-d5f99cacad84-2026-03-04T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Dilated Cardiomyopathy GCEP, March 4, 2026 (from the ClinGen download of October 23, 2026).'
    },
    desClingenArvc: {
      title: 'ClinGen gene-disease validity: DES and arrhythmogenic right ventricular cardiomyopathy',
      label: 'ClinGen · DES ARVC validity 2018',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_aef9a60b-a94f-4318-824e-e748c5c20ecb-2018-09-11T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Moderate, autosomal dominant, ARVC GCEP, September 11, 2018.'
    },
    desClingenDcm: {
      title: 'Dilated cardiomyopathy: adult actionability report (AC138)',
      label: 'ClinGen · DCM actionability 2026',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC138',
      type: 'Evidence summary',
      note: 'Release dated June 17, 2026; covers DES. DES under 1% of DCM; detailed conduction and arrhythmia evaluation for DES; DES among high-risk genotypes for ICD at LVEF above 35% with added risk factors; ICD at LVEF 35% or lower; heart failure therapy; laboratory panel; multiparametric evaluation including Holter; CMR at initial evaluation.'
    },
    desClingenMfm: {
      title: 'Myofibrillar myopathy (DES, FLNC, BAG3): adult actionability report (AC155)',
      label: 'ClinGen · MFM actionability 2026',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC155',
      type: 'Evidence summary',
      note: 'Release dated July 13, 2026. Cardiac involvement 74–79% and respiratory 26–32% in DES MFM; yearly ECG and echocardiography or CMR reasonable; baseline cardiac evaluation; individualized ICD not based on EF alone; pulmonary function testing; multidisciplinary clinic; swallowing referral; cardiac evaluation before anesthesia; avoid exhaustive exercise; recessive cases with unaffected heterozygous relatives.'
    },
    desEsc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC · Cardiomyopathies 2023',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Text read in part; recommendation tables are images. Desminopathy listed under AV block red flags (Table 7) and under NDLVC and RCM genes; CK and myofibrillar myopathy (Section 6.6); multiparametric evaluation; cascade testing of first-degree relatives. Its genetic counselling text also covers prenatal and preimplantation options.'
    },
    desEscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · ESC 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Secondary summary of European guideline',
      note: 'Classes and levels: CMR in genotype-positive, phenotype-negative relatives (IIa B); long-term follow-up of families with an identified variant (I B); low-to-moderate exercise (I C); sport avoidance retained for ARVC including healthy carriers; genotype-based ICD stratification at LVEF above 35% (IIa B) with high-risk genes DSP, TMEM43, FLNC, RBM20, LMNA, PLN.'
    },
    desHrs2019: {
      title: '2019 HRS expert consensus statement on evaluation, risk stratification, and management of arrhythmogenic cardiomyopathy: executive summary',
      label: 'HRS · ACM consensus 2019',
      url: 'https://doi.org/10.1016/j.hrthm.2019.09.019',
      type: 'Expert consensus statement',
      note: 'Executive summary read through the Utrecht University repository. First-degree relatives: evaluation every 1–3 years from age 10–12 years (I, B-NR) with 12-lead ECG, ambulatory ECG, and imaging (I, B-NR); release of variant-negative relatives (IIb, C-EO); high-intensity endurance exercise and ARVC in genotype-positive relatives; DES listed as an ACM gene that also causes myofibrillar myopathy.'
    },
    desHfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'HFSA · Cardiomyopathy genetics 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Table 2 screening intervals for at-risk relatives, including variant carriers: DCM yearly to every 2 years before age 13 years with an affected first-degree relative, every 1–3 years at 13–19, every 2–3 years at 20–50, every 5 years after 50; DES listed among ARVC genes; CK-MM for suspected neuromuscular disease.'
    },
    desAan: {
      title: 'Evidence-based guideline summary: diagnosis and treatment of limb-girdle and distal dystrophies (retired)',
      label: 'AAN/AANEM · LGMD guideline 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4206155/',
      type: 'US professional guideline, retired',
      note: 'Myofibrillar myopathy listed among subtypes for cardiology referral even without symptoms (Level B) and at high risk of respiratory failure (periodic pulmonary function testing, Level B); rhythm monitoring for abnormal ECG or echocardiogram or symptoms; multidisciplinary neuromuscular clinic (Level B). No cardiac interval set.'
    },
    desAcmgSf: {
      title: 'ACMG SF v3.3 list for reporting of secondary findings in clinical exome and genome sequencing',
      label: 'ACMG · SF v3.3 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12318660/',
      type: 'Professional policy statement',
      note: 'DES listed for dilated cardiomyopathy, autosomal dominant, all pathogenic and likely pathogenic variants, added in v3.1.'
    },
    desGeneReviews: {
      title: 'Myofibrillar myopathy (retired chapter)',
      label: 'GeneReviews · Myofibrillar myopathy 2012',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1499/',
      type: 'Clinical reference, retired',
      note: 'Selcen and Engel, last updated October 2012 and now retired. Abstract read through Europe PMC (PMID 20301672). Consider pacemaker or ICD for arrhythmia or conduction disease and transplant for progressive cardiomyopathy.'
    },
    desMcGurk: {
      title: 'The penetrance of rare variants in cardiomyopathy-associated genes: a cross-sectional approach to estimating penetrance for secondary findings',
      label: 'McGurk et al. · Am J Hum Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10502871/',
      type: 'Population penetrance study',
      note: 'DES included among 11 DCM genes; aggregate penetrance by late adulthood 35% for pathogenic DCM variants across genes. Supplementary Table S19 (mmc3.xlsx, read): DES missense aggregate DCM penetrance 1.0% (95% CI 0.7–1.5%), variants of all ClinVar curations pooled.'
    },
    desEscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling for women with heart disease who are considering pregnancy, Pregnancy Heart Team involvement for modified WHO 2.0 class II–III and above, ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors contraindicated and changed before pregnancy (section 6.1.1), beta-blockers continued with fetal growth monitoring, and atenolol not recommended (section 5.2.9). Does not name ivabradine.'
    },
    desEscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: lists ivabradine with ACE inhibitors, ARBs, ARNIs, MRAs and SGLT2 inhibitors as not recommended in pregnancy (III C). Cited for ivabradine, which the guideline text does not name.'
    }
  }
};
