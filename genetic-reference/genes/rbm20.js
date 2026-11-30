// RBM20 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// Women's and men's plans share every step except pregnancy planning and early advanced heart failure referral.
export default {
  symbol: 'RBM20',
  meta: {
    full: 'RNA binding motif protein 20',
    sub: 'Dilated cardiomyopathy',
    tags: 'cardiomyopathy DCM arrhythmogenic ventricular arrhythmia sudden cardiac death ICD heart failure transplant splicing exon 9 hotspot'
  },
  genotype: 'Heterozygous',
  summary: 'Missense variants in the RBM20 exon 9 and exon 11 hotspots cause an aggressive, arrhythmogenic dilated cardiomyopathy that starts young and is more severe in men. Ventricular arrhythmia can occur before LVEF falls to 35%.',
  table: {
    caption: 'Cardiomyopathy and arrhythmia risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'family', label: 'Penetrance, family carriers (%)' },
      { key: 'followup', label: 'Frequency over median 7 years, carrier cohort (%)' }
    ],
    rows: [
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { family: '66%', followup: 'Not established' },
        men: { family: '66%', followup: 'Not established' }
      },
      {
        id: 'mva',
        name: 'Malignant ventricular arrhythmia',
        women: { family: 'Not established', followup: '11.8%' },
        men: { family: 'Not established', followup: '11.8%' }
      },
      {
        id: 'eshf',
        name: 'End-stage heart failure',
        women: { family: 'Not established', followup: '4%' },
        men: { family: 'Not established', followup: '24%' }
      }
    ],
    note: 'Penetrance: 80 carriers in 15 Danish families, all ages. Follow-up: Cannie 2023, 149 carriers at baseline, 143 followed (arrhythmia among 136 without prior arrhythmia), 12 European units. Dilated cardiomyopathy and malignant ventricular arrhythmia rows pool both sexes; Evidence gives figures by sex (age and LVEF at diagnosis, arrhythmic events). End-stage heart failure is by sex (17 of 71 men and 3 of 72 women).'
  },
  riskDetails: {
    notes: [
      'Referral cohorts of cardiomyopathy families, almost all hotspot missense. A panel result without family history, especially truncating, may carry lower risk.'
    ],
    sections: [
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: '53 of 80 Danish carriers (66%; sexes pooled), age-dependent. Affected women were diagnosed at 48 ± 12 years with LVEF 38 ± 9%, later and with higher LVEF than men. European cohort: LV systolic dysfunction in 85 of 149 (57.0%; sexes pooled) by baseline; median onset 45.5 years in female relatives.'
          },
          {
            label: 'Men',
            text: '53 of 80 Danish carriers (66%; sexes pooled), age-dependent. Affected men were diagnosed at 29 ± 11 years with LVEF 29 ± 13%, younger and with lower LVEF than women. European cohort: LV systolic dysfunction in 85 of 149 (57.0%; sexes pooled) by baseline; median onset 32.1 years in male relatives.'
          },
          {
            label: 'By variant type',
            text: 'European cohort all missense: 130 of 149 in exon 9, 19 in exon 11; p.Arg634Gln independently predicted events. Truncating variants carried lower lifetime cardiomyopathy, heart failure, or major arrhythmia incidence than TTN truncations (HR 0.55, 95% CI 0.36–0.84).'
          }
        ],
        sources: [ 'rbm20Hey', 'rbm20Cannie', 'rbm20Floyd' ]
      },
      {
        title: 'Malignant ventricular arrhythmia',
        rows: [
          {
            label: 'Women',
            text: '16 of 136 event-free carriers (11.8%; sexes pooled) over a median 86 months, 9 of them women; no difference by sex (P = 0.98). With LV systolic dysfunction, 10 of 67 (14.9%) within 5 years, against 6 of 197 (3.0%) with idiopathic LV dysfunction. Danish series: 30% of carriers with DCM died suddenly or had severe ventricular arrhythmia; none with a normal evaluation. 51% of index cases in a 74-patient registry had family sudden death.'
          },
          {
            label: 'Men',
            text: '16 of 136 event-free carriers (11.8%; sexes pooled) over a median 86 months, 7 of them men; no difference by sex (P = 0.98). With LV systolic dysfunction, 10 of 67 (14.9%) within 5 years, against 6 of 197 (3.0%) with idiopathic LV dysfunction. Danish series: 30% of carriers with DCM died suddenly or had severe ventricular arrhythmia; none with a normal evaluation. 51% of index cases in a 74-patient registry had family sudden death.'
          },
          {
            label: 'Comparison',
            text: 'With LV systolic dysfunction, HR 6.0 (95% CI 2.3–15.6) for malignant arrhythmia or end-stage heart failure against idiopathic LV systolic dysfunction. ESC 2023 groups RBM20 with PLN and DSP at an estimated 3–5% annual sudden death rate (quoted by ClinGen); no RBM20-specific rate has been measured.'
          }
        ],
        sources: [ 'rbm20Cannie', 'rbm20Hey', 'rbm20Parikh', 'rbm20ClinGenAc' ]
      },
      {
        title: 'End-stage heart failure',
        rows: [
          {
            label: 'Women',
            text: '3 of 72 (about 4%) over a median 86 months. Danish series: none of 22 affected women transplanted.'
          },
          {
            label: 'Men',
            text: '17 of 71 (about 24%) over a median 86 months (P < 0.001). Danish series: 11 of 31 affected men transplanted; shorter event-free survival.'
          }
        ],
        sources: [ 'rbm20Cannie', 'rbm20Hey' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run yearly cardiac surveillance here; refer ICD decisions; plan pregnancy.',
      summary: 'Cardiology owns arrhythmia, device, heart failure, and pregnancy decisions.',
      steps: [
        {
          title: 'Confirm where the variant sits',
          decision: 'The high arrhythmic risk comes from missense variants in two hotspots.',
          actions: [
            [
              'Missense in the exon 9 arginine-serine-rich stretch (such as p.Arg634Gln) or exon 11 glutamate-rich region',
              'Classic high-risk RBM20 cardiomyopathy; follow the full plan.',
              [ 'rbm20Parikh', 'rbm20Cannie' ]
            ],
            [
              'Truncating variant',
              'Ask the laboratory how it was classified. Lower penetrance than TTN truncations and milder than hotspot missense. Keep DCM surveillance; discuss with cardiology whether high-risk ICD rules apply.',
              [ 'rbm20Floyd' ]
            ],
            [
              'Missense outside both hotspots',
              'Ask the laboratory for the classification evidence; follow the plan while it stands.',
              [ 'rbm20Parikh', 'rbm20Ehra' ]
            ]
          ]
        },
        {
          title: 'Establish the cardiac baseline',
          decision: 'Order at result even if well; arrhythmia can precede severe LV dysfunction.',
          actions: [
            [
              'At result',
              '12-lead ECG, 24–48 hour ambulatory monitoring, and echocardiogram with LVEF in % and LV end-diastolic diameter in mm. Ask about palpitations, syncope, and family sudden death.',
              [ 'rbm20Hfsa', 'rbm20ClinGenAc' ]
            ],
            [
              'At result',
              'Cardiac MRI with late gadolinium enhancement (class IIa); LGE changes the ICD threshold.',
              [ 'rbm20EscRevEsp', 'rbm20EscIcd' ]
            ],
            [ 'At result', 'Baseline NT-proBNP.', [ 'rbm20ClinGenAc' ] ]
          ]
        },
        {
          title: 'Repeat surveillance yearly',
          decision: 'No RBM20-specific interval; ESC-derived ClinGen guidance gives ECG and echocardiogram every 1–2 years, and yearly is proposed here from the natural history; HFSA DCM intervals are the floor.',
          actions: [
            [
              'Every year, normal baseline',
              'ECG, ambulatory monitoring, and echocardiogram. Median onset is 46 years in female relatives, so general DCM intervals (every 2–3 years at ages 20–50 years) are likely too slow.',
              [ 'rbm20Cannie', 'rbm20ClinGenAc', 'rbm20Hfsa' ]
            ],
            [ 'Every 2–5 years, or with any change', 'Repeat cardiac MRI (class IIa).', [ 'rbm20EscRevEsp' ] ],
            [
              'Nonsustained VT, frequent ectopy, new LGE, or falling LVEF',
              'Refer to electrophysiology within weeks.',
              [ 'rbm20EscIcd', 'rbm20Cannie' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise',
          decision: 'Advise at the first visit.',
          actions: [
            [
              'Any cardiac finding',
              'No competitive or high-intensity sport; individualized low- to moderate-intensity exercise is encouraged (class I).',
              [ 'rbm20EscRevEsp', 'rbm20EscSports', 'rbm20Orphanou' ]
            ],
            [
              'Normal heart',
              'Individualize with cardiology; no RBM20-specific exercise data. ESC 2020 restricts high-intensity exercise in phenotype-negative LMNA and FLNC carriers, not RBM20.',
              [ 'rbm20EscSports', 'rbm20Orphanou' ]
            ]
          ]
        },
        {
          title: 'Refer for ICD and device decisions',
          decision: 'No validated RBM20 risk calculator exists.',
          actions: [
            [
              'Cardiology and electrophysiology, at result',
              'Risk stratification. RBM20 is an ESC high-risk genotype, to be weighed in sudden death risk (class IIa).',
              [ 'rbm20EscIcd', 'rbm20EscRevEsp', 'rbm20Tetaj' ]
            ],
            [
              'LVEF above 35% with syncope or LGE',
              'ICD should be considered (class IIa); without these, may be considered (IIb). LVEF below 50% with 2 or more risk factors, RBM20 counting as one: consider an ICD (2022 ESC, IIa).',
              [ 'rbm20EscIcd', 'rbm20Esc2022', 'rbm20Knobelsdorff' ]
            ],
            [
              'Preserved or mildly reduced LVEF',
              'Expect earlier ICD discussion than in other DCM: 4 of 10 carriers had LVEF above 35% near their malignant arrhythmia; the authors suggest considering an ICD at LVEF 45% or less.',
              [ 'rbm20Cannie' ]
            ],
            [
              'LVEF 35% or less with symptoms despite more than 3 months of optimal therapy',
              'ICD should be considered (class IIa). In early DCM, ACE inhibitor, ARB, beta-blocker, or MRA may be considered (IIb).',
              [ 'rbm20EscIcd', 'rbm20Esc2023' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask at every visit; refer before conception.',
          actions: [
            [
              'Considering pregnancy',
              'Pre-pregnancy counseling using the modified WHO 2.0 class, with the Pregnancy Heart Team (cardiology and maternal-fetal medicine) for moderate or higher risk (class II–III and above; ESC 2025), and genetic counseling (50% transmission; prenatal and preimplantation testing).',
              [ 'rbm20EscPregnancy2025', 'rbm20Esc2023', 'rbm20EscRevEsp' ]
            ],
            [
              'LVEF below 30% or NYHA III–IV',
              'Modified WHO 2.0 class IV, very high maternal risk: shared decision with the Pregnancy Heart Team (ESC 2025). ESC 2018 called pregnancy contraindicated at this level (maternal event rate 40–100%). LVEF 30–45% is class III.',
              [ 'rbm20EscPregnancy', 'rbm20EscPregnancy2025' ]
            ],
            [
              'Taking an ACE inhibitor, ARB, sacubitril/valsartan, MRA, SGLT2 inhibitor (dapagliflozin, empagliflozin), or ivabradine',
              'Before conception, with echocardiographic follow-up, stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors (contraindicated, ESC 2025); ivabradine is also not recommended (ESC 2018). Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'rbm20EscPregnancy2025', 'rbm20EscPregnancy' ]
            ],
            [
              'Pregnant',
              'Joint cardiac and obstetric care with serial echocardiograms and BNP; no gadolinium. Most can deliver vaginally.',
              [ 'rbm20EscPregnancy2025', 'rbm20EscPregnancy', 'rbm20Esc2023', 'rbm20EscRevEsp' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms, test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope, presyncope, or sustained palpitations',
              'Same-day cardiology or emergency evaluation.',
              [ 'rbm20Hey' ]
            ],
            [
              'First-degree relatives',
              'Test for the familial variant, including second-degree relatives if one has died. Test children from about age 10–12 years, earlier with early-onset family disease; each child has a 50% chance. Relatives who test negative can usually leave cardiac follow-up.',
              [ 'rbm20Esc2023', 'rbm20Ehra', 'rbm20Hfsa' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run yearly cardiac surveillance here; refer ICD and heart failure decisions early.',
      summary: 'Men develop disease earlier and reach end-stage heart failure more often.',
      steps: [
        {
          title: 'Confirm where the variant sits',
          decision: 'The high arrhythmic risk comes from missense variants in two hotspots.',
          actions: [
            [
              'Missense in the exon 9 arginine-serine-rich stretch (such as p.Arg634Gln) or exon 11 glutamate-rich region',
              'Classic high-risk RBM20 cardiomyopathy; follow the full plan.',
              [ 'rbm20Parikh', 'rbm20Cannie' ]
            ],
            [
              'Truncating variant',
              'Ask the laboratory how it was classified. Lower penetrance than TTN truncations and milder than hotspot missense. Keep DCM surveillance; discuss with cardiology whether high-risk ICD rules apply.',
              [ 'rbm20Floyd' ]
            ],
            [
              'Missense outside both hotspots',
              'Ask the laboratory for the classification evidence; follow the plan while it stands.',
              [ 'rbm20Parikh', 'rbm20Ehra' ]
            ]
          ]
        },
        {
          title: 'Establish the cardiac baseline',
          decision: 'Order at result even if well; arrhythmia can precede severe LV dysfunction.',
          actions: [
            [
              'At result',
              '12-lead ECG, 24–48 hour ambulatory monitoring, and echocardiogram with LVEF in % and LV end-diastolic diameter in mm. Ask about palpitations, syncope, and family sudden death.',
              [ 'rbm20Hfsa', 'rbm20ClinGenAc' ]
            ],
            [
              'At result',
              'Cardiac MRI with late gadolinium enhancement (class IIa); LGE changes the ICD threshold.',
              [ 'rbm20EscRevEsp', 'rbm20EscIcd' ]
            ],
            [ 'At result', 'Baseline NT-proBNP.', [ 'rbm20ClinGenAc' ] ]
          ]
        },
        {
          title: 'Repeat surveillance yearly',
          decision: 'No RBM20-specific interval; ESC-derived ClinGen guidance gives ECG and echocardiogram every 1–2 years, and yearly is proposed here from the natural history; HFSA DCM intervals are the floor.',
          actions: [
            [
              'Every year, normal baseline',
              'ECG, ambulatory monitoring, and echocardiogram. Median onset is 32 years in male relatives, so general DCM intervals (every 2–3 years at ages 20–50 years) are likely too slow.',
              [ 'rbm20Cannie', 'rbm20ClinGenAc', 'rbm20Hfsa' ]
            ],
            [ 'Every 2–5 years, or with any change', 'Repeat cardiac MRI (class IIa).', [ 'rbm20EscRevEsp' ] ],
            [
              'Nonsustained VT, frequent ectopy, new LGE, or falling LVEF',
              'Refer to electrophysiology within weeks.',
              [ 'rbm20EscIcd', 'rbm20Cannie' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise',
          decision: 'Advise at the first visit.',
          actions: [
            [
              'Any cardiac finding',
              'No competitive or high-intensity sport; individualized low- to moderate-intensity exercise is encouraged (class I).',
              [ 'rbm20EscRevEsp', 'rbm20EscSports', 'rbm20Orphanou' ]
            ],
            [
              'Normal heart',
              'Individualize with cardiology; no RBM20-specific exercise data. ESC 2020 restricts high-intensity exercise in phenotype-negative LMNA and FLNC carriers, not RBM20.',
              [ 'rbm20EscSports', 'rbm20Orphanou' ]
            ]
          ]
        },
        {
          title: 'Refer for ICD and device decisions',
          decision: 'No validated RBM20 risk calculator exists.',
          actions: [
            [
              'Cardiology and electrophysiology, at result',
              'Risk stratification. RBM20 is an ESC high-risk genotype, to be weighed in sudden death risk (class IIa).',
              [ 'rbm20EscIcd', 'rbm20EscRevEsp', 'rbm20Tetaj' ]
            ],
            [
              'LVEF above 35% with syncope or LGE',
              'ICD should be considered (class IIa); without these, may be considered (IIb). LVEF below 50% with 2 or more risk factors, RBM20 counting as one: consider an ICD (2022 ESC, IIa).',
              [ 'rbm20EscIcd', 'rbm20Esc2022', 'rbm20Knobelsdorff' ]
            ],
            [
              'Preserved or mildly reduced LVEF',
              'Expect earlier ICD discussion than in other DCM: 4 of 10 carriers had LVEF above 35% near their malignant arrhythmia; the authors suggest considering an ICD at LVEF 45% or less.',
              [ 'rbm20Cannie' ]
            ],
            [
              'LVEF 35% or less with symptoms despite more than 3 months of optimal therapy',
              'ICD should be considered (class IIa). In early DCM, ACE inhibitor, ARB, beta-blocker, or MRA may be considered (IIb).',
              [ 'rbm20EscIcd', 'rbm20Esc2023' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms, test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope, presyncope, or sustained palpitations',
              'Same-day cardiology or emergency evaluation.',
              [ 'rbm20Hey' ]
            ],
            [ 'LV dysfunction', 'Refer early to advanced heart failure.', [ 'rbm20Cannie', 'rbm20Hey' ] ],
            [
              'First-degree relatives',
              'Test for the familial variant, including second-degree relatives if one has died. Test children from about age 10–12 years, earlier with early-onset family disease; each child has a 50% chance. Relatives who test negative can usually leave cardiac follow-up.',
              [ 'rbm20Esc2023', 'rbm20Ehra', 'rbm20Hfsa' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Genetic counseling (50% transmission; prenatal and preimplantation testing).',
              [ 'rbm20Esc2023' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'RBM20 hypertrophic cardiomyopathy has limited evidence and no separate schedule; the surveillance above covers it.',
    sources: [ 'rbm20ClinGen' ]
  },
  otherGuidance: null,
  closingNote: 'After an ICD, keep device follow-up with electrophysiology and the yearly echocardiogram here unless cardiology takes over imaging.',
  details: [
    {
      title: 'Severity',
      text: 'Early ventricular arrhythmia with rapid progression to end-stage heart failure, especially in men; the arrhythmic profile resembles LMNA more than TTN cardiomyopathy.',
      sources: [ 'rbm20Parikh', 'rbm20Cannie', 'rbm20Hey' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for dilated cardiomyopathy (2020), strong adult actionability; limited for hypertrophic cardiomyopathy. Haploinsufficiency score 1, consistent with hotspot missense acting other than by loss of one copy. About 2% of DCM.',
      sources: [ 'rbm20ClinGen', 'rbm20Jordan', 'rbm20Ehra' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Standard heart failure therapy, early arrhythmia risk assessment, and early advanced heart failure referral.',
      sources: [ 'rbm20Tetaj', 'rbm20ClinGenAc' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic RBM20 condition is curated. Refer to clinical genetics and a cardiomyopathy center, use at least the surveillance above, and test both parental lines.',
    sources: [ 'rbm20ClinGen' ]
  },
  notes: [
    'ICD guidance draws on the 2023 ESC cardiomyopathy guideline and the 2022 ESC ventricular arrhythmia guideline. Their recommendation tables were not readable at the publisher, so recommendation wording and classes come from published summaries (Spanish Society of Cardiology commentary; Korthals and Eckardt 2023; von Knobelsdorff-Brenkenhoff and Schulz-Menger 2023) and from the ClinGen actionability report. The 2019 HRS arrhythmogenic cardiomyopathy statement and the 2020 AHA genetic testing statement were blocked (HTTP 403) and were not read; GeneReviews DCM overview full text was behind a bot check.',
    'The yearly surveillance interval is a proposal from the natural history, not a guideline-specified RBM20 interval; the HFSA DCM intervals are the floor. Evidence comes from referral cohorts of up to 149 carriers; estimates are imprecise.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'rbm20Esc2023',
    'rbm20Esc2022',
    'rbm20EscRevEsp',
    'rbm20EscIcd',
    'rbm20Knobelsdorff',
    'rbm20Hfsa',
    'rbm20Cannie'
  ],
  sources: {
    rbm20Esc2023: {
      title: '2023 ESC Guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Publisher text read through section 6.10: cascade testing and discharge of non-carriers, prenatal options, avoiding gadolinium in pregnancy, early heart failure therapy in early DCM (IIb C). Recommendation tables were not readable.'
    },
    rbm20EscRevEsp: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'SEC Working Group · Rev Esp Cardiol 2023',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'Secondary summary of ESC 2023: high-risk genotypes FLNC, RBM20, LMNA, PLN, DSP, TMEM43; CMR in genotype-positive relatives (IIa B); repeat CMR every 2–5 years (IIa C); individualized low- to moderate-intensity exercise (I C); pregnancy counseling.'
    },
    rbm20EscIcd: {
      title: 'The new European Society of Cardiology guideline for the management of cardiomyopathies: key messages for cardiac electrophysiologists',
      label: 'Korthals & Eckardt · Herzschrittmacherther Elektrophysiol 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10682323/',
      type: 'Guideline summary',
      note: 'Reproduces ESC 2023 ICD recommendations: genotype in SCD estimation (IIa); ICD with a high-risk genotype and LVEF above 35% with syncope or LGE (IIa) or without (IIb); ICD with LVEF 35% or less after more than 3 months of therapy (IIa); RBM20 among higher-risk genes.'
    },
    rbm20Esc2022: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC 2022 · Ventricular arrhythmia guideline',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Not read directly; the DCM recommendation (ICD should be considered with LVEF below 50% and at least 2 of syncope, LGE, inducible sustained monomorphic VT, or a pathogenic LMNA, PLN, FLNC, or RBM20 variant; IIa C) taken from von Knobelsdorff-Brenkenhoff 2023.'
    },
    rbm20Knobelsdorff: {
      title: 'Cardiovascular magnetic resonance in the guidelines of the European Society of Cardiology: a comprehensive summary and update',
      label: 'von Knobelsdorff-Brenkenhoff & Schulz-Menger · J Cardiovasc Magn Reson 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10364363/',
      type: 'Guideline summary',
      note: 'Reproduces the 2022 ESC DCM recommendations on CMR and on ICD with LVEF below 50% and 2 or more risk factors (IIa C).'
    },
    rbm20Tetaj: {
      title: 'High-risk cardiomyopathy genotypes and arrhythmic risk: LMNA, FLNC, RBM20, PLN and desmosomal genes in the ESC 2023 era',
      label: 'Tetaj et al. · Genes 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13116171/',
      type: 'Narrative review',
      note: 'No validated RBM20-specific risk calculator; RBM20 within the ESC high-risk genotype concept; marked male predominance of severe disease.'
    },
    rbm20Hfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'Hershberger et al. · HFSA/ACMG 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Baseline ECG and echocardiogram (Holter and CMR listed for DCM); serial screening of variant carriers (Level A); DCM intervals by age (20–50 years every 2–3 years); cascade testing.'
    },
    rbm20ClinGenAc: {
      title: 'Dilated cardiomyopathy: adult actionability summary report',
      label: 'ClinGen Actionability · AC138 (2025)',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC138',
      type: 'Curated actionability report',
      note: 'Strong actionability for RBM20; ECG, Holter, imaging, NT-proBNP; ECG and echocardiogram every 1–2 years (Tier 2, general cardiomyopathy); annual SCD 3–5% for PLN, DSP and RBM20 as one group (quoting ESC 2023, Tier 3); high-risk genotypes include RBM20.'
    },
    rbm20Cannie: {
      title: 'Risks of ventricular arrhythmia and heart failure in carriers of RBM20 variants',
      label: 'Cannie et al. · Circ Genom Precis Med 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10581410/',
      type: 'Multicenter cohort',
      note: '149 carriers at baseline, 143 followed a median 86 months: HR 6.0 (95% CI 2.3–15.6) for the composite in RBM20 LVSD against idiopathic LVSD; new malignant VA 11.8%, similar by sex; end-stage HF 17 men and 3 women; median onset age 32.1 years (men) and 45.5 years (women); 4 of 10 with LVEF above 35% at MVA; exon 9 and exon 11 variants; p.Arg634Gln predictor.'
    },
    rbm20Hey: {
      title: 'Pathogenic RBM20-variants are associated with a severe disease expression in male patients with dilated cardiomyopathy',
      label: 'Hey et al. · Circ Heart Fail 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30871348/',
      type: 'Family cohort',
      note: 'Abstract read. 80 carriers in 15 Danish families: penetrance 66%; men younger with lower LVEF at diagnosis; transplantation in 11 of 31 affected men and 0 of 22 women; 30% of affected carriers had SCD or severe VA.'
    },
    rbm20Parikh: {
      title: 'Regional variation in RBM20 causes a highly penetrant arrhythmogenic cardiomyopathy',
      label: 'Parikh et al. · Circ Heart Fail 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6422044/',
      type: 'Variant database and international registry',
      note: 'Abstract read. Cardiomyopathy variants enriched in exons 9 and 11; registry of 74 patients with family history of SCD in 51% of index cases and composite arrhythmia in 43%; arrhythmic burden similar to LMNA.'
    },
    rbm20Floyd: {
      title: 'RBM20 truncating variants and human cardiomyopathy',
      label: 'Floyd et al. · JAMA Cardiol 2026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41949880/',
      type: 'Biobank and registry cohort study',
      note: 'Abstract read. RBM20 truncating variants contribute to arrhythmogenic DCM but with lower lifetime penetrance than TTN truncations (HR 0.55) and later, milder presentation than P/LP missense variants.'
    },
    rbm20EscSports: {
      title: '2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease',
      label: 'ESC 2020 · Sports cardiology guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaa605',
      type: 'European professional guideline',
      note: 'Not read directly; content taken from Orphanou 2022. Low- to moderate-intensity exercise for DCM; high-intensity restriction in phenotype-negative carriers names LMNA and FLNC.'
    },
    rbm20Orphanou: {
      title: 'Dilated cardiomyopathy in the era of precision medicine: latest concepts and developments',
      label: 'Orphanou et al. · Heart Fail Rev 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8279384/',
      type: 'Narrative review',
      note: 'Summarizes the 2020 ESC sports recommendations for DCM by genotype.'
    },
    rbm20Ehra: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'DCM section read: RBM20 about 2% of DCM; higher SCD risk with RBM20 variants; higher HF and transplant risk; cascade testing; predictive testing of children from 10–12 years.'
    },
    rbm20Jordan: {
      title: 'Evidence-based assessment of genes in dilated cardiomyopathy',
      label: 'Jordan et al. · Circulation 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8247549/',
      type: 'ClinGen expert panel curation',
      note: 'RBM20 among 12 genes with definitive or strong evidence for DCM.'
    },
    rbm20ClinGen: {
      title: 'RBM20 gene curation summary',
      label: 'ClinGen · RBM20',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:27424',
      type: 'Curated gene resource',
      note: 'Definitive for dominant DCM (2020); limited for HCM (2023); haploinsufficiency score 1; strong adult actionability for DCM 1DD.'
    },
    rbm20EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. Section 6.1.1: ACE inhibitors, ARBs, MRAs, sacubitril/valsartan, and SGLT2 inhibitors contraindicated in pregnancy and changed before pregnancy; beta-blockers continued with close monitoring of fetal growth. Section 5.2.9: atenolol not recommended. Ivabradine is not named in the text read; it is cited to ESC 2018. Table 6 (mWHO 2.0): LVEF below 30% or NYHA III–IV is class IV, very high risk managed by shared decision-making with the Pregnancy Heart Team (softening the 2018 contraindication); LVEF 30–45% is class III. Vaginal delivery preferred (I B) except severe heart failure, from Rev Esp Cardiol 2025 insights (S1885585725003202).'
    },
    rbm20EscPregnancy: {
      title: '2018 ESC guidelines for the management of cardiovascular diseases during pregnancy',
      label: 'ESC 2018 · Pregnancy guideline',
      url: 'https://academic.oup.com/eurheartj/article/39/34/3165/5078465',
      type: 'European professional guideline',
      note: 'Superseded by ESC 2025; cited for its earlier contraindication position and for ivabradine. Narrative text and Table 3 read. mWHO IV (pregnancy contraindicated) for EF below 30% or NYHA III–IV; mWHO III for EF 30–45%; drug changes before conception, including stopping ivabradine; serial echocardiography and BNP.'
    }
  }
};
