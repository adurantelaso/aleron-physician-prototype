// FLNC record for the Aleron genetic reference. Heterozygous page with two pathways by variant type:
// truncating variants (arrhythmogenic DCM, high sudden death risk) and missense or in-frame variants (HCM, RCM, myofibrillar myopathy).
export default {
  symbol: 'FLNC',
  meta: {
    full: 'Filamin C',
    sub: 'Arrhythmogenic DCM and HCM',
    tags: 'FLNC filamin C dilated cardiomyopathy arrhythmogenic left ventricular cardiomyopathy NDLVC hypertrophic cardiomyopathy restrictive cardiomyopathy myofibrillar myopathy filaminopathy sudden cardiac death ICD heart muscle'
  },
  genotype: 'Heterozygous',
  summary: 'Truncating FLNC variants cause a left-dominant dilated or arrhythmogenic cardiomyopathy with high sudden death risk. Missense and in-frame variants cause hypertrophic or restrictive cardiomyopathy or myofibrillar myopathy.',
  table: {
    caption: 'Cardiac and muscle risk by variant type',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Penetrance or frequency in carriers (%)' },
      { key: 'rate', label: 'Annual event rate (%)' }
    ],
    rows: [
      {
        id: 'tv-cardiomyopathy',
        name: 'Truncating: dilated or arrhythmogenic left ventricular cardiomyopathy',
        women: { freq: 'Over 97% after age 40', rate: 'Not established' },
        men: { freq: 'Over 97% after age 40', rate: 'Not established' }
      },
      {
        id: 'tv-scd-all',
        name: 'Truncating: sudden death or major ventricular arrhythmia, all carriers',
        women: { freq: '19%', rate: '4%' },
        men: { freq: '19%', rate: '4%' }
      },
      {
        id: 'tv-scd-negative',
        name: 'Truncating: sudden death or major ventricular arrhythmia, phenotype-negative carriers',
        women: { freq: 'Not established', rate: '0.5%' },
        men: { freq: 'Not established', rate: '0.5%' }
      },
      {
        id: 'ms-hcm',
        name: 'Missense or in-frame: hypertrophic cardiomyopathy',
        women: { freq: 'Not established', rate: 'Not established' },
        men: { freq: 'Not established', rate: 'Not established' }
      },
      {
        id: 'ms-rcm',
        name: 'Missense or in-frame: restrictive cardiomyopathy',
        women: { freq: 'Not established', rate: 'Not established' },
        men: { freq: 'Not established', rate: 'Not established' }
      },
      {
        id: 'mfm',
        name: 'Myofibrillar myopathy (skeletal muscle)',
        women: { freq: 'Not established', rate: 'Not established' },
        men: { freq: 'Not established', rate: 'Not established' }
      }
    ],
    note: 'Truncating figures: referral families and a registry (median follow-up 34 months); frequency is the share with an event. All rows pool both sexes; Evidence gives the arrhythmic hazard by sex, about 3 times higher in men.'
  },
  riskDetails: {
    notes: [
      'Truncating estimates come from 28 proband-ascertained families and a registry of 308 carriers (64% relatives; 83% recorded as White, 10% not recorded); panel-detected carriers may have lower penetrance.',
      'Missense figures are prevalences in affected patients, not carrier penetrance; few reported HCM missense variants have functional or segregation support.'
    ],
    sections: [
      {
        title: 'Truncating: dilated or arrhythmogenic left ventricular cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 28 families: penetrance over 97% after age 40 years. LV dilation 68%, systolic dysfunction 46%, myocardial fibrosis 67%, inferolateral negative T waves and low QRS voltage 33%, ventricular arrhythmias 82%; no clinical skeletal myopathy. Mean onset across reported cases 39.7 years (SD 14.5). Registry (median age 45 years): 23% phenotype-negative.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 28 families: penetrance over 97% after age 40 years. LV dilation 68%, systolic dysfunction 46%, myocardial fibrosis 67%, inferolateral negative T waves and low QRS voltage 33%, ventricular arrhythmias 82%; no clinical skeletal myopathy. Mean onset across reported cases 39.7 years (SD 14.5). Registry (median age 45 years): 23% phenotype-negative.'
          }
        ],
        sources: [ 'flncOrtizGenga', 'flncVerdonschot', 'flncRegistry' ]
      },
      {
        title: 'Truncating: sudden death or major ventricular arrhythmia, all carriers',
        rows: [
          {
            label: 'Women',
            text: 'Women had about one-third the hazard of men (predictors below). Sexes pooled: 57 of 308 (19%) during a median 34 months (7 sudden deaths, 24 sustained VT or VF, 26 ICD interventions): 4 per 100 person-years (95% CI 3–6), 8 in the first year. Median age at event 48 years. ESC 2023: annual sudden death 5–10%. Founding families: 40 sudden deaths in 21 of 28 families.'
          },
          {
            label: 'Men',
            text: 'Male sex roughly tripled the hazard (predictors below). Sexes pooled: 57 of 308 (19%) during a median 34 months (7 sudden deaths, 24 sustained VT or VF, 26 ICD interventions): 4 per 100 person-years (95% CI 3–6), 8 in the first year. Median age at event 48 years. ESC 2023: annual sudden death 5–10%. Founding families: 40 sudden deaths in 21 of 28 families.'
          },
          {
            label: 'Predictors among carriers',
            text: 'Male sex (HR 2.95, 95% CI 1.64–5.32), prior syncope (2.62, 1.42–4.82), NSVT (2.02, 1.09–3.75), older age, and LVEF: risk was lower above about 58% with no further rise below it; the 45% cut-off did not discriminate. LGE: univariable only (2.78, 1.04–7.40). Pooled 145 patients: sudden death 19%, linked to LV fibrosis and inferolateral T-wave inversion, not severe systolic dysfunction.'
          }
        ],
        sources: [ 'flncRegistry', 'flncEsc2023', 'flncOrtizGenga', 'flncCeleghin' ]
      },
      {
        title: 'Truncating: sudden death or major ventricular arrhythmia, phenotype-negative carriers',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 0.5 per 100 person-years in 72 carriers with normal ECG, Holter, echocardiogram, and CMR; a few events, exact number not reported (univariable HR 0.15, 95% CI 0.04–0.55, versus phenotype-positive).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 0.5 per 100 person-years in 72 carriers with normal ECG, Holter, echocardiogram, and CMR; a few events, exact number not reported (univariable HR 0.15, 95% CI 0.04–0.55, versus phenotype-positive).'
          }
        ],
        sources: [ 'flncRegistry' ]
      },
      {
        title: 'Missense or in-frame: hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Not established in carriers. Sexes pooled: FLNC variants in 1.3–8.7% of HCM cohorts, mostly ROD2 missense; mean onset 35.9 years (SD 14.8). Two studies found no excess of rare missense variants in HCM cases over controls. French series: truncating variants only in DCM; personal or family sudden death more frequent with truncating variants. One missense variant caused fully penetrant HCM with transplant in 43% and sudden death in 29% of affected relatives.'
          },
          {
            label: 'Men',
            text: 'Not established in carriers. Sexes pooled: FLNC variants in 1.3–8.7% of HCM cohorts, mostly ROD2 missense; mean onset 35.9 years (SD 14.8). Two studies found no excess of rare missense variants in HCM cases over controls. French series: truncating variants only in DCM; personal or family sudden death more frequent with truncating variants. One missense variant caused fully penetrant HCM with transplant in 43% and sudden death in 29% of affected relatives.'
          }
        ],
        sources: [ 'flncVerdonschot', 'flncAder', 'flncValdesMas', 'flncGaudreault' ]
      },
      {
        title: 'Missense or in-frame: restrictive cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Not established; a less common cause than DCM or HCM. Mildly raised CK in some.'
          },
          {
            label: 'Men',
            text: 'Not established; a less common cause than DCM or HCM. Mildly raised CK in some.'
          }
        ],
        sources: [ 'flncVerdonschot' ]
      },
      {
        title: 'Myofibrillar myopathy (skeletal muscle)',
        rows: [
          {
            label: 'Women',
            text: 'Not established in carriers. Sexes pooled: 31 German patients with C-terminal truncating p.Trp2710Ter: mean onset 44 years (range 24–57), mainly proximal, starting in the legs; respiratory weakness frequent; about one-third had cardiac abnormalities (conduction block, tachycardia, diastolic dysfunction, LV hypertrophy); CK normal to 10 times the upper limit.'
          },
          {
            label: 'Men',
            text: 'Not established in carriers. Sexes pooled: 31 German patients with C-terminal truncating p.Trp2710Ter: mean onset 44 years (range 24–57), mainly proximal, starting in the legs; respiratory weakness frequent; about one-third had cardiac abnormalities (conduction block, tachycardia, diastolic dysfunction, LV hypertrophy); CK normal to 10 times the upper limit.'
          }
        ],
        sources: [ 'flncKley', 'flncVerdonschot' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm variant type, run cardiac surveillance here, refer truncating carriers for ICD.',
      summary: 'Specialists own ICD, heart failure, HCM, and muscle decisions.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Truncating and missense variants follow different actions below.',
          actions: [
            [
              'Nonsense, frameshift, canonical splice-site, or whole-gene or exon deletion',
              'Truncating: use the truncating actions below.',
              [ 'flncClinGen', 'flncVerdonschot' ]
            ],
            [
              'Missense or in-frame variant',
              'Use the missense actions, not the truncating sudden death figures, ICD thresholds, or risk calculator. Many are of uncertain significance; confirm the report calls it pathogenic or likely pathogenic, and for which condition.',
              [ 'flncVerdonschot', 'flncAder', 'flncRegistry' ]
            ],
            [
              'C-terminal truncating variant, such as p.Trp2710Ter',
              'Ask which condition it was classified for; p.Trp2710Ter causes myofibrillar myopathy, not arrhythmogenic DCM.',
              [ 'flncKley', 'flncVerdonschot' ]
            ]
          ]
        },
        {
          title: 'Order the baseline cardiac evaluation',
          decision: 'Send results with the referral.',
          actions: [
            [
              'At result, any variant',
              '12-lead ECG (inferolateral T-wave inversion, low QRS voltage), 24-hour Holter with PVC count, and echocardiogram (LV dilation or regional dysfunction, hypertrophy, restrictive filling).',
              [ 'flncEsc2023', 'flncOrtizGenga', 'flncCeleghin' ]
            ],
            [
              'Truncating variant',
              'Cardiac MRI with late gadolinium enhancement; ESC 2023: should be considered in genotype-positive relatives with normal function (class IIa, level B). FLNC fibrosis is typically subepicardial and ring-like.',
              [ 'flncEsc2023', 'flncVerdonschot' ]
            ],
            [
              'Missense variant',
              'Ask about limb or breathing weakness and check CK; raised in up to a third in one HCM cohort, inconsistently.',
              [ 'flncVerdonschot', 'flncKley' ]
            ]
          ]
        },
        {
          title: 'Repeat the evaluation for life',
          decision: 'Penetrance rises through middle age.',
          actions: [
            [
              'Normal baseline',
              'ECG and echocardiogram, plus Holter for truncating variants, every 1–3 years before age 60 years and every 3–5 years after (ESC 2023; set for families with known disease).',
              [ 'flncEsc2023' ]
            ],
            [
              'Truncating variant with NDLVC or DCM features',
              'Ambulatory ECG at least yearly (class I, level C); more often may be considered.',
              [ 'flncEsc2023' ]
            ],
            [
              'New palpitations, presyncope, breathlessness, or abnormal test',
              'Bring the review forward; send to cardiology.',
              [ 'flncEsc2023' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise and medicines',
          decision: 'Advice depends on variant type and disease.',
          actions: [
            [
              'Truncating, phenotype-negative',
              'Avoid high-intensity and competitive exercise until reviewed by cardiology. Guidance differs: ESC 2020 sports guideline and a 2025 ESC Heart Failure Association consensus advise avoiding high-intensity exercise in FLNC carriers, even phenotype-negative; ESC 2023 cardiomyopathy guideline: moderate and high-intensity exercise should be considered in gene-positive, phenotype-negative DCM and NDLVC carriers other than LMNA and TMEM43 (class IIa, level C), with a cautious approach for FLNC; AHA/ACC 2024 statement: competitive sport reasonable if phenotype-negative. A single 45-carrier study found no link between past high-intensity exercise and arrhythmia.',
              [ 'flncEsc2023', 'flncHfaFamily', 'flncExercise' ]
            ],
            [
              'Missense, phenotype-negative',
              'For missense variants classified for HCM: high-intensity exercise and competitive sport should be considered if wanted (class IIa, level C), with yearly assessment for disease. For variants classified for other conditions, discuss with cardiology.',
              [ 'flncEsc2023' ]
            ],
            [
              'Disease present',
              'No high-intensity exercise in DCM or NDLVC with symptoms, LVEF 40% or less, or exercise-induced arrhythmias, or in high-risk HCM or HCM with outflow obstruction and exercise-induced complex arrhythmias (class III, level C). Regular low- to moderate-intensity exercise for all able patients (class I, level C).',
              [ 'flncEsc2023' ]
            ],
            [
              'Medicines',
              'No drug for the genotype alone. First-line heart failure drugs may be considered once early DCM or NDLVC appears (class IIb, level C); cardiology decides.',
              [ 'flncEsc2023' ]
            ]
          ]
        },
        {
          title: 'Refer to the risk-decision owner',
          decision: 'Refer at result; keep the recall dates here.',
          actions: [
            [
              'Truncating variant: electrophysiology or inherited cardiomyopathy clinic',
              'ICD decision. ESC 2023: high-risk genotype (annual sudden death 5–10%; predictors LGE and LVEF below 45%); consider an ICD in DCM or NDLVC with LVEF above 35% and risk factors (class IIa, level C), or without them in selected patients (class IIb, level C). US: 2019 HRS consensus, ICD reasonable with LVEF below 45% (class IIa); the registry found the 45% cut-off did not discriminate risk. The founding cohort advised prompt ICD in affected carriers.',
              [ 'flncEsc2023', 'flncHrs2019', 'flncRegistry', 'flncOrtizGenga' ]
            ],
            [
              'Truncating variant: risk calculator',
              'Registry model (2025) from age, sex, syncope, NSVT, and LVEF (flnctv.shinyapps.io/RiskCalculator); 5–10% predicted risk is a suggested ICD threshold. Not externally validated; truncating variants only. ESC 2022: ICD in DCM with LVEF below 50% and 2 or more risk factors, FLNC counting as one (class IIa, level C).',
              [ 'flncRegistry', 'flncEsc2022' ]
            ],
            [
              'Missense variant with hypertrophy or restrictive filling',
              'Cardiomyopathy cardiology: HCM sudden death risk and outflow obstruction care; heart failure follow-up for restrictive physiology.',
              [ 'flncEsc2023', 'flncGaudreault' ]
            ],
            [
              'Weakness, raised CK, or myopathy-type variant',
              'Neuromuscular specialist, including breathing assessment; continue cardiac surveillance, as about one-third have cardiac involvement.',
              [ 'flncKley', 'flncVerdonschot' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Cardiac arrest or sustained VT',
              'Emergency care. ICD after cardiac arrest or haemodynamically unstable ventricular arrhythmia (class I).',
              [ 'flncEsc2023' ]
            ],
            [
              'Truncating carrier with syncope, NSVT, LGE, or LVEF below 45%',
              'Prompt electrophysiology review for an ICD decision (ESC 2023; US 2019 HRS consensus: ICD reasonable with LVEF below 45%, class IIa).',
              [ 'flncEsc2023', 'flncHrs2019', 'flncRegistry' ]
            ],
            [
              'Heart failure symptoms or LVEF 35% or less',
              'Heart failure cardiology; consider an ICD with symptomatic heart failure and LVEF 35% or less after 3 months of treatment (class IIa, level A).',
              [ 'flncEsc2023' ]
            ],
            [
              'Considering pregnancy',
              'Pre-pregnancy counseling with a modified WHO 2.0 risk assessment, with the Pregnancy Heart Team at moderate or higher risk (mWHO 2.0 class II–III and above) (ESC 2025), and inheritance counseling (class I, level C). No gadolinium in pregnancy.',
              [ 'flncEscPregnancy', 'flncEsc2023' ]
            ],
            [
              'Planning pregnancy while on heart failure drugs',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'flncEscPregnancy', 'flncEscPregnancyReview' ]
            ],
            [
              'Clinical genetics',
              'Cascade testing with counseling for adult first-degree relatives (class I, level B) and children (class IIa, level B); each child has a 50% chance of inheriting it. Relatives who test negative without phenotype can be discharged (class I, level C).',
              [ 'flncEsc2023' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm variant type, run cardiac surveillance here, refer truncating carriers for ICD.',
      summary: 'Specialists own ICD, heart failure, HCM, and muscle decisions.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Truncating and missense variants follow different actions below.',
          actions: [
            [
              'Nonsense, frameshift, canonical splice-site, or whole-gene or exon deletion',
              'Truncating: use the truncating actions below.',
              [ 'flncClinGen', 'flncVerdonschot' ]
            ],
            [
              'Missense or in-frame variant',
              'Use the missense actions, not the truncating sudden death figures, ICD thresholds, or risk calculator. Many are of uncertain significance; confirm the report calls it pathogenic or likely pathogenic, and for which condition.',
              [ 'flncVerdonschot', 'flncAder', 'flncRegistry' ]
            ],
            [
              'C-terminal truncating variant, such as p.Trp2710Ter',
              'Ask which condition it was classified for; p.Trp2710Ter causes myofibrillar myopathy, not arrhythmogenic DCM.',
              [ 'flncKley', 'flncVerdonschot' ]
            ]
          ]
        },
        {
          title: 'Order the baseline cardiac evaluation',
          decision: 'Send results with the referral.',
          actions: [
            [
              'At result, any variant',
              '12-lead ECG (inferolateral T-wave inversion, low QRS voltage), 24-hour Holter with PVC count, and echocardiogram (LV dilation or regional dysfunction, hypertrophy, restrictive filling).',
              [ 'flncEsc2023', 'flncOrtizGenga', 'flncCeleghin' ]
            ],
            [
              'Truncating variant',
              'Cardiac MRI with late gadolinium enhancement; ESC 2023: should be considered in genotype-positive relatives with normal function (class IIa, level B). FLNC fibrosis is typically subepicardial and ring-like.',
              [ 'flncEsc2023', 'flncVerdonschot' ]
            ],
            [
              'Missense variant',
              'Ask about limb or breathing weakness and check CK; raised in up to a third in one HCM cohort, inconsistently.',
              [ 'flncVerdonschot', 'flncKley' ]
            ]
          ]
        },
        {
          title: 'Repeat the evaluation for life',
          decision: 'Penetrance rises through middle age.',
          actions: [
            [
              'Normal baseline',
              'ECG and echocardiogram, plus Holter for truncating variants, every 1–3 years before age 60 years and every 3–5 years after (ESC 2023; set for families with known disease).',
              [ 'flncEsc2023' ]
            ],
            [
              'Truncating variant with NDLVC or DCM features',
              'Ambulatory ECG at least yearly (class I, level C); more often may be considered.',
              [ 'flncEsc2023' ]
            ],
            [
              'New palpitations, presyncope, breathlessness, or abnormal test',
              'Bring the review forward; send to cardiology.',
              [ 'flncEsc2023' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise and medicines',
          decision: 'Advice depends on variant type and disease.',
          actions: [
            [
              'Truncating, phenotype-negative',
              'Avoid high-intensity and competitive exercise until reviewed by cardiology. Guidance differs: ESC 2020 sports guideline and a 2025 ESC Heart Failure Association consensus advise avoiding high-intensity exercise in FLNC carriers, even phenotype-negative; ESC 2023 cardiomyopathy guideline: moderate and high-intensity exercise should be considered in gene-positive, phenotype-negative DCM and NDLVC carriers other than LMNA and TMEM43 (class IIa, level C), with a cautious approach for FLNC; AHA/ACC 2024 statement: competitive sport reasonable if phenotype-negative. A single 45-carrier study found no link between past high-intensity exercise and arrhythmia.',
              [ 'flncEsc2023', 'flncHfaFamily', 'flncExercise' ]
            ],
            [
              'Missense, phenotype-negative',
              'For missense variants classified for HCM: high-intensity exercise and competitive sport should be considered if wanted (class IIa, level C), with yearly assessment for disease. For variants classified for other conditions, discuss with cardiology.',
              [ 'flncEsc2023' ]
            ],
            [
              'Disease present',
              'No high-intensity exercise in DCM or NDLVC with symptoms, LVEF 40% or less, or exercise-induced arrhythmias, or in high-risk HCM or HCM with outflow obstruction and exercise-induced complex arrhythmias (class III, level C). Regular low- to moderate-intensity exercise for all able patients (class I, level C).',
              [ 'flncEsc2023' ]
            ],
            [
              'Medicines',
              'No drug for the genotype alone. First-line heart failure drugs may be considered once early DCM or NDLVC appears (class IIb, level C); cardiology decides.',
              [ 'flncEsc2023' ]
            ]
          ]
        },
        {
          title: 'Refer to the risk-decision owner',
          decision: 'Refer at result; keep the recall dates here.',
          actions: [
            [
              'Truncating variant: electrophysiology or inherited cardiomyopathy clinic',
              'ICD decision. ESC 2023: high-risk genotype (annual sudden death 5–10%; predictors LGE and LVEF below 45%); consider an ICD in DCM or NDLVC with LVEF above 35% and risk factors (class IIa, level C), or without them in selected patients (class IIb, level C). US: 2019 HRS consensus, ICD reasonable with LVEF below 45% (class IIa); the registry found the 45% cut-off did not discriminate risk. The founding cohort advised prompt ICD in affected carriers.',
              [ 'flncEsc2023', 'flncHrs2019', 'flncRegistry', 'flncOrtizGenga' ]
            ],
            [
              'Truncating variant: risk calculator',
              'Registry model (2025) from age, sex, syncope, NSVT, and LVEF (flnctv.shinyapps.io/RiskCalculator); 5–10% predicted risk is a suggested ICD threshold. Not externally validated; truncating variants only. ESC 2022: ICD in DCM with LVEF below 50% and 2 or more risk factors, FLNC counting as one (class IIa, level C).',
              [ 'flncRegistry', 'flncEsc2022' ]
            ],
            [
              'Missense variant with hypertrophy or restrictive filling',
              'Cardiomyopathy cardiology: HCM sudden death risk and outflow obstruction care; heart failure follow-up for restrictive physiology.',
              [ 'flncEsc2023', 'flncGaudreault' ]
            ],
            [
              'Weakness, raised CK, or myopathy-type variant',
              'Neuromuscular specialist, including breathing assessment; continue cardiac surveillance, as about one-third have cardiac involvement.',
              [ 'flncKley', 'flncVerdonschot' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Cardiac arrest or sustained VT',
              'Emergency care. ICD after cardiac arrest or haemodynamically unstable ventricular arrhythmia (class I).',
              [ 'flncEsc2023' ]
            ],
            [
              'Truncating carrier with syncope, NSVT, LGE, or LVEF below 45%',
              'Prompt electrophysiology review for an ICD decision (ESC 2023; US 2019 HRS consensus: ICD reasonable with LVEF below 45%, class IIa).',
              [ 'flncEsc2023', 'flncHrs2019', 'flncRegistry' ]
            ],
            [
              'Heart failure symptoms or LVEF 35% or less',
              'Heart failure cardiology; consider an ICD with symptomatic heart failure and LVEF 35% or less after 3 months of treatment (class IIa, level A).',
              [ 'flncEsc2023' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Inheritance counseling (class I, level C); each child has a 50% chance of inheriting it.',
              [ 'flncEsc2023' ]
            ],
            [
              'Clinical genetics',
              'Cascade testing with counseling for adult first-degree relatives (class I, level B) and children (class IIa, level B); each child has a 50% chance of inheriting it. Relatives who test negative without phenotype can be discharged (class I, level C).',
              [ 'flncEsc2023' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'If a cardiomyopathy, device, or neuromuscular clinic follows the patient, align recall dates with its schedule.',
  details: [
    {
      title: 'Severity',
      text: 'Sudden death can occur with only mildly reduced LVEF, so LVEF alone underestimates risk. In the registry, 7% had nonarrhythmic death, transplant, or LVAD during follow-up.',
      sources: [ 'flncRegistry', 'flncCeleghin', 'flncOrtizGenga' ]
    },
    {
      title: 'Variant type',
      text: 'Truncating variants act through haploinsufficiency and appeared only in DCM among 1,150 French cardiomyopathy patients. Missense and in-frame variants disturb folding and dimerization and form aggregates, the mechanism in HCM and myofibrillar myopathy. Some C-terminal truncating variants such as p.Trp2710Ter cause myopathy.',
      sources: [ 'flncVerdonschot', 'flncAder', 'flncKley' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for DCM (2025) and myofibrillar myopathy (2023); haploinsufficiency score 3; adult actionability for FLNC dilated cardiomyopathy strong (2025; pediatric moderate). The 2022 consensus lists FLNC as first-tier for arrhythmogenic cardiomyopathy and DCM.',
      sources: [ 'flncClinGen', 'flncWilde' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Standard guideline-directed heart failure therapy. The genotype counts as an ICD risk factor alongside LVEF, LGE, NSVT, and syncope.',
      sources: [ 'flncEsc2023', 'flncRegistry' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Very rare. One compound heterozygous infant (p.Phe106Leu and p.Arg991Ter) had early-onset DCM; the heterozygous parents had no DCM by age 40 years. No established pathway: refer to a cardiomyopathy centre and clinical genetics, and test both parental lines.',
    sources: [ 'flncVerdonschot' ]
  },
  notes: [
    'Guideline content follows the 2023 ESC cardiomyopathy guideline and the 2022 ESC ventricular arrhythmia guideline, both read in full as publisher PDFs with class and level recorded. The 2019 HRS expert consensus on arrhythmogenic cardiomyopathy was not read in full; its FLNC ICD recommendation was read through a 2022 review table. The GeneReviews myofibrillar myopathy chapter was behind a bot check and was not read. The phenotype-negative exercise position of the 2020 ESC sports guideline and the 2024 AHA/ACC statement is taken from a 2025 FLNC exercise study and a 2025 ESC HFA consensus. US HCM guidance (AHA/ACC 2024) was not read; missense-variant care follows ESC 2023.',
    'The FLNC truncating-variant risk model (2025) is internally validated only, and ESC 2023 predates it; both are shown, not combined. Missense-variant risks are not established, and published severity ranges from mild to transplant in single families.',
    'Several cohort studies were read as abstracts; the registry model and the mutation review were read in full. Figures are cumulative or observed during follow-up, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'flncEsc2023', 'flncEsc2022', 'flncRegistry', 'flncVerdonschot' ],
  sources: {
    flncEsc2023: {
      title: '2023 ESC Guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Read in full (PDF). Table 21: FLNC truncating variants annual SCD rate 5–10%, predictors LGE and LVEF <45%. Recommendation Tables 24 and 26 (ICD IIa C with high-risk genotype and risk factors, IIb C without; LVEF ≤35% IIa A; secondary prevention I), 25 (yearly ambulatory ECG in NDLVC; more frequent Holter may be considered with FLNC truncating variants), 31 (exercise, including a cautious approach for FLNC), 8 (cascade testing), 14 (discharge of noncarrier relatives), 32 (pregnancy). Section 6.11 surveillance every 1–3 years before 60, then 3–5 years; section 7.2.2 CMR in high-risk gene carriers; section 6.10.2.1 heart failure drugs in early disease IIb C.'
    },
    flncEsc2022: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC 2022 · Ventricular arrhythmia guideline',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Read in full (PDF). Recommendation Table 28: genetic testing including FLNC in DCM; ICD considered in DCM with LVEF <50% and 2 or more risk factors including an FLNC pathogenic variant (IIa C).'
    },
    flncRegistry: {
      title: 'Arrhythmic risk stratification of carriers of filamin C truncating variants',
      label: 'Filamin C Registry Consortium (Gigli et al.) · JAMA Cardiol 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11822610/',
      type: 'International multicentre registry',
      note: '308 truncating-variant carriers: 19% sudden death or major arrhythmia over median 34 months, 4 per 100 person-years, 0.5 in phenotype-negative carriers; predictors age, male sex, syncope, NSVT, LVEF; calculator at flnctv.shinyapps.io/RiskCalculator; suggested 5–10% threshold; internal validation only; the text and table give inconsistent confidence intervals for age.'
    },
    flncOrtizGenga: {
      title: 'Truncating FLNC mutations are associated with high-risk dilated and arrhythmogenic cardiomyopathies',
      label: 'Ortiz-Genga et al. · J Am Coll Cardiol 2016',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27908349/',
      type: 'Family cohort',
      note: 'Abstract read. 28 families: penetrance over 97% after age 40; LV dilation 68%, fibrosis 67%, inferolateral T-wave inversion and low voltage 33%, ventricular arrhythmias 82%; 40 sudden deaths in 21 families; no truncating variants among 1,078 HCM patients; prompt ICD advised in affected carriers.'
    },
    flncCeleghin: {
      title: 'Filamin-C variant-associated cardiomyopathy: a pooled analysis of individual patient data to evaluate the clinical profile and risk of sudden cardiac death',
      label: 'Celeghin et al. · Heart Rhythm 2022',
      url: 'https://pubmed.ncbi.nlm.nih.gov/34601126/',
      type: 'Pooled individual patient analysis',
      note: 'Abstract read. 145 patients: low QRS voltage 37%, inferolateral T-wave inversion 24%, LV LGE 75% of those imaged, sudden death 19%, associated with LGE and T-wave inversion but not severe systolic dysfunction.'
    },
    flncVerdonschot: {
      title: 'A mutation update for the FLNC gene in myopathies and cardiomyopathies',
      label: 'Verdonschot et al. · Hum Mutat 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7318287/',
      type: 'Genotype-phenotype review',
      note: 'Partly read. Truncating variants and haploinsufficiency in DCM (mean onset 39.7 years); missense variants in HCM (1.3–8.7% of cohorts, ROD2 clustering, few with supporting evidence), RCM, and myofibrillar myopathy; about one-third of myopathy patients with cardiac involvement; one compound heterozygous neonatal DCM case.'
    },
    flncAder: {
      title: 'FLNC pathogenic variants in patients with cardiomyopathies: prevalence and genotype-phenotype correlations',
      label: 'Ader et al. · Clin Genet 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31245841/',
      type: 'Diagnostic cohort',
      note: 'Abstract read. 1,150 index patients: FLNC pathogenic variants in 1–8% by subtype; truncating variants only in DCM; missense or in-frame in other phenotypes; sudden death history more frequent with truncating variants.'
    },
    flncValdesMas: {
      title: 'Mutations in filamin C cause a new form of familial hypertrophic cardiomyopathy',
      label: 'Valdés-Mas et al. · Nat Commun 2014',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25351925/',
      type: 'Family and functional study',
      note: 'Abstract read. FLNC missense variants segregating with HCM in 9 families, forming filamin C aggregates; higher sudden death incidence reported.'
    },
    flncGaudreault: {
      title: 'Novel filamin C (FLNC) variant causes a severe form of familial mixed hypertrophic-restrictive cardiomyopathy',
      label: 'Gaudreault et al. · Am J Med Genet A 2023',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36864778/',
      type: 'Family report',
      note: 'Abstract read. p.Ile1937Asn: full penetrance, mean onset 19 years, transplant in 43% and sudden death in 29% of affected relatives; data on FLNC HCM course conflict.'
    },
    flncKley: {
      title: 'Clinical and morphological phenotype of the filamin myopathy: a study of 31 German patients',
      label: 'Kley et al. · Brain 2007',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18055494/',
      type: 'Family cohort',
      note: 'Abstract read. p.Trp2710Ter founder: mean onset 44 years, proximal limb-girdle weakness, frequent respiratory weakness, cardiac abnormalities in about one-third, CK normal to 10 times the upper limit.'
    },
    flncWilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'FLNC a first-tier definitive gene for arrhythmogenic cardiomyopathy (about 3%) and DCM; higher sudden death risk with truncating FLNC variants.'
    },
    flncClinGen: {
      title: 'FLNC gene curation summary',
      label: 'ClinGen · FLNC',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:3756',
      type: 'Curated gene resource',
      note: 'Definitive for dilated cardiomyopathy (autosomal dominant, DCM GCEP, May 2025) and myofibrillar myopathy (autosomal dominant, October 2023); haploinsufficiency score 3; actionability report titled dilated cardiomyopathy, filed under hypertrophic cardiomyopathy 26: adult strong, pediatric moderate (August 2025).'
    },
    flncHrs2019: {
      title: '2019 HRS expert consensus statement on evaluation, risk stratification, and management of arrhythmogenic cardiomyopathy',
      label: 'Towbin et al. · Heart Rhythm 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31078652/',
      type: 'US expert consensus statement',
      note: 'ICD reasonable (class IIa) for filamin C cardiomyopathy with LVEF <45%. Read through Table 1 of a 2022 Circulation Research review (https://pmc.ncbi.nlm.nih.gov/articles/PMC9205615/).'
    },
    flncHfaFamily: {
      title: 'Clinical care of family members of patients with dilated cardiomyopathy: a clinical consensus statement of the Heart Failure Association of the ESC',
      label: 'ESC Heart Failure Association · Eur Heart J 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12614981/',
      type: 'European clinical consensus statement',
      note: 'States that the latest guidelines recommend avoiding moderate- and high-intensity exercise for carriers of P/LP variants in LMNA, TMEM43, or FLNC.'
    },
    flncExercise: {
      title: 'Prognostic role of exercise intensity in familial filamin C truncating variants',
      label: 'Open Heart 2025',
      url: 'https://openheart.bmj.com/content/12/2/e003502',
      type: 'Retrospective cohort of 45 carriers',
      note: 'Summarizes the 2020 ESC sports cardiology guideline as advising against high-intensity exercise and competitive sport for all FLNC truncating carriers, even phenotype-negative, and the 2024 AHA/ACC statement as permitting sport in phenotype-negative carriers; no association between past high-intensity exercise and life-threatening arrhythmia (OR 1.44, 95% CI 0.32–6.47) over about 5 years.'
    },
    flncEscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling, Pregnancy Heart Team care for mWHO 2.0 class II–III and above, and stopping ACE inhibitors, ARBs, sacubitril/valsartan, MRAs, and SGLT2 inhibitors before pregnancy as contraindicated (section 6.1.1), with beta-blockers continued under fetal growth monitoring and atenolol not recommended (section 5.2.9). Ivabradine is cited from a guideline commentary.'
    },
    flncEscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: ACE inhibitors, ARBs, ARNIs, MRAs, ivabradine, and SGLT2 inhibitors not recommended in pregnancy because of fetal risk (class III, level C). Cited for ivabradine.'
    }
  }
};
