// BAG3 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// Women's and men's plans share every step except pregnancy planning and the male-sex advanced heart failure trigger.
export default {
  symbol: 'BAG3',
  meta: {
    full: 'BAG cochaperone 3',
    sub: 'Dilated cardiomyopathy',
    tags: 'cardiomyopathy DCM heart failure transplant chaperone myofibrillar myopathy restrictive cardiomyopathy neuropathy peripartum'
  },
  genotype: 'Heterozygous',
  summary: 'A BAG3 loss-of-function variant (usually truncating, sometimes missense) causes dilated cardiomyopathy, present in most carriers older than 40 years and tending toward heart failure. p.Pro209Leu instead causes a childhood myofibrillar myopathy with cardiomyopathy.',
  table: {
    caption: 'Cardiomyopathy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'over40', label: 'With DCM if older than 40 years at last evaluation (%)' },
      { key: 'followup', label: 'At follow-up (%)' },
      { key: 'rate', label: 'Annual rate with DCM (%)' }
    ],
    rows: [
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { over40: '80%', followup: '68.4%', rate: 'Not established' },
        men: { over40: '80%', followup: '68.4%', rate: 'Not established' }
      },
      {
        id: 'composite',
        name: 'Death, transplant, LVAD, or sustained ventricular arrhythmia',
        women: { over40: 'Not established', followup: 'Not established', rate: '5.1%' },
        men: { over40: 'Not established', followup: 'Not established', rate: '5.1%' }
      },
      {
        id: 'hf-events',
        name: 'Transplant, LVAD, or heart failure death',
        women: { over40: 'Not established', followup: 'Not established', rate: '4.3%' },
        men: { over40: 'Not established', followup: 'Not established', rate: '4.3%' }
      },
      {
        id: 'arrhythmia',
        name: 'Serious ventricular arrhythmia',
        women: { over40: 'Not established', followup: 'Not established', rate: '1.5%' },
        men: { over40: 'Not established', followup: 'Not established', rate: '1.5%' }
      },
      {
        id: 'mfm',
        name: 'Myofibrillar myopathy (p.Pro209Leu only)',
        women: { over40: 'Not established', followup: 'Not established', rate: 'Not established' },
        men: { over40: 'Not established', followup: 'Not established', rate: 'Not established' }
      }
    ],
    note: '129 carriers at 18 European centers (62% men, 86% truncating), median 38 months. All rows pool both sexes; men developed DCM earlier and had more events.'
  },
  riskDetails: {
    notes: [
      'The cohort came from families with disease; risk in an unselected panel carrier may be lower. No carrier versus non-carrier comparison exists. Figures are cumulative frequencies or annual rates in that cohort, not remaining risk at the patient’s age.'
    ],
    sections: [
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: '80% (48 of 60) of carriers older than 40 years at last evaluation (sexes pooled). 57.4% at first evaluation, 68.4% after a median 38 months; 26.1% of initially unaffected carriers developed DCM. 17% (12 of 71) of affected carriers diagnosed before age 20 years. Mean onset 40.7 ± 12.2 years, against 34.6 ± 13.2 years in men (P = 0.053). No sex-specific penetrance reported.'
          },
          {
            label: 'Men',
            text: '80% (48 of 60) of carriers older than 40 years at last evaluation (sexes pooled). 57.4% at first evaluation, 68.4% after a median 38 months; 26.1% of initially unaffected carriers developed DCM. 17% (12 of 71) of affected carriers diagnosed before age 20 years. Mean onset 34.6 ± 13.2 years, earlier than 40.7 ± 12.2 years in women (P = 0.053). No sex-specific penetrance reported.'
          },
          {
            label: 'By variant type',
            text: '86% truncating. Among initially unaffected carriers, 3 of 4 (75%) with non-truncating variants developed DCM during follow-up versus 9 of 42 (21.4%) with truncating variants (P = 0.02); non-truncating variants were 25% (3 of 12) of new cases. Very small subgroup.'
          }
        ],
        sources: [ 'bag3Dominguez' ]
      },
      {
        title: 'Death, transplant, LVAD, or sustained ventricular arrhythmia',
        rows: [
          {
            label: 'Women',
            text: '5.1% per year with DCM (sexes pooled); none without DCM. 23% (18 of 78) with DCM had transplant or LVAD by last evaluation. Lower LVEF and larger LV end-diastolic diameter were associated with events, and women had fewer events than men (univariate comparison; no HRs reported).'
          },
          {
            label: 'Men',
            text: '5.1% per year with DCM (sexes pooled); none without DCM. 23% (18 of 78) with DCM had transplant or LVAD by last evaluation. Male sex, lower LVEF, and larger LV end-diastolic diameter were associated with events (univariate comparison; no HRs reported).'
          }
        ],
        sources: [ 'bag3Dominguez' ]
      },
      {
        title: 'Transplant, LVAD, or heart failure death',
        rows: [
          { label: 'Women', text: 'Up to 27% of carriers with DCM; 4.3% per year (sexes pooled).' },
          { label: 'Men', text: 'Up to 27% of carriers with DCM; 4.3% per year (sexes pooled).' }
        ],
        sources: [ 'bag3Dominguez' ]
      },
      {
        title: 'Serious ventricular arrhythmia',
        rows: [
          {
            label: 'Women',
            text: 'About 1.5% per year with DCM; about 1% per year across all carriers (sexes pooled). 2 of 7 cardiac deaths were sudden. BAG3 is not on the ESC or ClinGen high-risk genotype lists.'
          },
          {
            label: 'Men',
            text: 'About 1.5% per year with DCM; about 1% per year across all carriers (sexes pooled). 2 of 7 cardiac deaths were sudden. BAG3 is not on the ESC or ClinGen high-risk genotype lists.'
          }
        ],
        sources: [ 'bag3Dominguez', 'bag3ClinGenAc', 'bag3EscRevEsp' ]
      },
      {
        title: 'Myofibrillar myopathy (p.Pro209Leu only)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Reported cases: cardiac involvement 76.9%, median diagnosis age 11 years, mostly restrictive cardiomyopathy (69.2%); mortality 30.7%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Reported cases: cardiac involvement 76.9%, median diagnosis age 11 years, mostly restrictive cardiomyopathy (69.2%); mortality 30.7%.'
          }
        ],
        sources: [ 'bag3Daire', 'bag3ClinGen' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate DCM surveillance here; refer cardiac changes and pregnancy planning.',
      summary: 'Echocardiograms are ordered here; heart failure, device, and pregnancy decisions go to cardiology.',
      steps: [
        {
          title: 'Confirm the BAG3 condition',
          decision: 'One specific variant causes a different childhood muscle and heart disease.',
          actions: [
            [
              'Truncating variant, or missense classified for DCM',
              'BAG3 dilated cardiomyopathy; the risks and plan on this page apply.',
              [ 'bag3Dominguez', 'bag3ClinGen' ]
            ],
            [
              'p.Pro209Leu',
              'Childhood-onset myofibrillar myopathy with progressive weakness, respiratory failure, and restrictive or hypertrophic cardiomyopathy. Refer to neuromuscular medicine and a cardiomyopathy center; the DCM figures do not apply.',
              [ 'bag3Daire', 'bag3ClinGen' ]
            ]
          ]
        },
        {
          title: 'Order the cardiac baseline',
          decision: 'The first study often finds disease.',
          actions: [
            [
              'At result',
              '12-lead ECG, 24–48 hour ambulatory ECG, and echocardiogram with LVEF (%) and LV end-diastolic diameter (mm). Ask about breathlessness, palpitations, and syncope.',
              [ 'bag3Hfsa', 'bag3ClinGenAc' ]
            ],
            [
              'At result, or equivocal echocardiogram',
              'Cardiac MRI for early phenotype detection (ESC class IIa, level B).',
              [ 'bag3EscRevEsp', 'bag3Hfsa' ]
            ],
            [
              'At result',
              'NT-proBNP and creatine kinase; weakness or raised creatine kinase adds a neuromuscular referral.',
              [ 'bag3ClinGenAc' ]
            ]
          ]
        },
        {
          title: 'Schedule surveillance',
          decision: 'History, examination, ECG, and echocardiogram; HFSA DCM intervals are the floor.',
          actions: [
            [
              'Adults, normal baseline',
              'Yearly clinical review, ECG, and echocardiogram, especially under age 40 years: the 2025 ESC Heart Failure Association consensus lists BAG3 among genotypes supporting annual follow-up. HFSA 2018 gives every 2–3 years at 20–50 years for DCM families in general.',
              [ 'bag3HfaFamily', 'bag3Hfsa', 'bag3Dominguez' ]
            ],
            [
              'Over age 60 years, all studies normal',
              'The interval may lengthen toward every 3 years (ESC Heart Failure Association 2025); HFSA: at least every 5 years over age 50 years.',
              [ 'bag3HfaFamily', 'bag3Hfsa' ]
            ],
            [
              'Children and teenagers',
              'Every 1–3 years at 13–19 years; with an affected first-degree relative, yearly under 6 years and every 1–2 years at 6–12 years.',
              [ 'bag3Hfsa', 'bag3Dominguez' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise',
          decision: 'BAG3 is not among genotypes barred from high-intensity exercise.',
          actions: [
            [
              'All carriers',
              'Encourage regular low- to moderate-intensity exercise, individually prescribed (ESC class I, level C). Once DCM is present, avoid high-intensity and competitive sport unless cardiology clears it.',
              [ 'bag3EscRevEsp', 'bag3EscSports', 'bag3Orphanou' ]
            ]
          ]
        },
        {
          title: 'Refer when the heart changes',
          decision: 'Cardiology owns heart failure therapy and devices; monitor the plan here.',
          actions: [
            [
              'Subclinical LV dilation or mildly reduced LVEF without symptoms',
              'Refer within weeks. ACE inhibitor or ARB, beta-blocker, or MRA may be considered (ESC 2023 class IIb, level C).',
              [ 'bag3Esc2023', 'bag3EscRevEsp' ]
            ],
            [
              'LVEF 40% or less',
              'Refer within days to weeks. Guideline-directed HFrEF therapy (ARNI or ACE inhibitor or ARB, beta-blocker, MRA, SGLT2 inhibitor) is class I; cardiology titrates.',
              [ 'bag3AhaHf2022', 'bag3Dominguez' ]
            ],
            [
              'LVEF 35% or less with symptoms after more than 3 months of optimal therapy',
              'Consider an ICD (ESC class IIa); US guidelines: class I for NYHA II–III with expected survival over 1 year. BAG3 is not a high-risk genotype and does not lower the ICD threshold.',
              [ 'bag3EscIcd', 'bag3AhaVa2017', 'bag3EscRevEsp' ]
            ],
            [
              'Carrier with DCM who has markedly reduced LVEF (for example 35% or less) or a markedly dilated LV',
              'Refer early to advanced heart failure care; each was associated with adverse events in carriers with DCM (univariate comparison, no hazard ratios).',
              [ 'bag3Dominguez' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask at each review; refer before conception, not after.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for pre-pregnancy counseling with cardiology and maternal-fetal medicine using the modified WHO 2.0 risk class, with the Pregnancy Heart Team for moderate or higher risk (class II–III and above), and genetic counseling (50% transmission; prenatal and preimplantation testing are options).',
              [ 'bag3EscPregnancy', 'bag3EscRevEsp', 'bag3Esc2023' ]
            ],
            [
              'LVEF below 30% or NYHA class III–IV',
              'Modified WHO class IV: very high risk (average maternal cardiac event rates 36–50% in two large registries); decide with the Pregnancy Heart Team. LVEF 30–45% is class III.',
              [ 'bag3EscPregnancy' ]
            ],
            [
              'On an ACE inhibitor, ARB, sacubitril/valsartan, MRA, SGLT2 inhibitor, or ivabradine',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025), with echocardiographic follow-up; ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'bag3EscPregnancy', 'bag3EscPregnancy2018' ]
            ],
            [
              'Pregnant or postpartum with breathlessness or edema',
              'BNP or NT-proBNP and echocardiogram within 24–72 hours; same day if breathless at rest, orthopneic, or hypoxic. In pregnancy, joint cardiac and obstetric care with serial echocardiograms; avoid gadolinium contrast.',
              [ 'bag3EscPregnancy', 'bag3Esc2023' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Breathlessness, edema, palpitations, or syncope',
              'ECG, NT-proBNP, and echocardiogram within days; same-day evaluation for syncope or sustained palpitations.',
              [ 'bag3ClinGenAc' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives, and second-degree relatives if one has died; children from about age 10–12 years, earlier with early-onset family disease. Negative relatives can usually leave cardiac follow-up. Each child has a 50% chance of inheriting it.',
              [ 'bag3Esc2023', 'bag3Ehra', 'bag3Hfsa' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate DCM surveillance here; refer cardiac changes to cardiology.',
      summary: 'Men had more adverse events; refer early when the heart changes.',
      steps: [
        {
          title: 'Confirm the BAG3 condition',
          decision: 'One specific variant causes a different childhood muscle and heart disease.',
          actions: [
            [
              'Truncating variant, or missense classified for DCM',
              'BAG3 dilated cardiomyopathy; the risks and plan on this page apply.',
              [ 'bag3Dominguez', 'bag3ClinGen' ]
            ],
            [
              'p.Pro209Leu',
              'Childhood-onset myofibrillar myopathy with progressive weakness, respiratory failure, and restrictive or hypertrophic cardiomyopathy. Refer to neuromuscular medicine and a cardiomyopathy center; the DCM figures do not apply.',
              [ 'bag3Daire', 'bag3ClinGen' ]
            ]
          ]
        },
        {
          title: 'Order the cardiac baseline',
          decision: 'The first study often finds disease.',
          actions: [
            [
              'At result',
              '12-lead ECG, 24–48 hour ambulatory ECG, and echocardiogram with LVEF (%) and LV end-diastolic diameter (mm). Ask about breathlessness, palpitations, and syncope.',
              [ 'bag3Hfsa', 'bag3ClinGenAc' ]
            ],
            [
              'At result, or equivocal echocardiogram',
              'Cardiac MRI for early phenotype detection (ESC class IIa, level B).',
              [ 'bag3EscRevEsp', 'bag3Hfsa' ]
            ],
            [
              'At result',
              'NT-proBNP and creatine kinase; weakness or raised creatine kinase adds a neuromuscular referral.',
              [ 'bag3ClinGenAc' ]
            ]
          ]
        },
        {
          title: 'Schedule surveillance',
          decision: 'History, examination, ECG, and echocardiogram; HFSA DCM intervals are the floor.',
          actions: [
            [
              'Adults, normal baseline',
              'Yearly clinical review, ECG, and echocardiogram, especially under age 40 years: the 2025 ESC Heart Failure Association consensus lists BAG3 among genotypes supporting annual follow-up. HFSA 2018 gives every 2–3 years at 20–50 years for DCM families in general.',
              [ 'bag3HfaFamily', 'bag3Hfsa', 'bag3Dominguez' ]
            ],
            [
              'Over age 60 years, all studies normal',
              'The interval may lengthen toward every 3 years (ESC Heart Failure Association 2025); HFSA: at least every 5 years over age 50 years.',
              [ 'bag3HfaFamily', 'bag3Hfsa' ]
            ],
            [
              'Children and teenagers',
              'Every 1–3 years at 13–19 years; with an affected first-degree relative, yearly under 6 years and every 1–2 years at 6–12 years.',
              [ 'bag3Hfsa', 'bag3Dominguez' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise',
          decision: 'BAG3 is not among genotypes barred from high-intensity exercise.',
          actions: [
            [
              'All carriers',
              'Encourage regular low- to moderate-intensity exercise, individually prescribed (ESC class I, level C). Once DCM is present, avoid high-intensity and competitive sport unless cardiology clears it.',
              [ 'bag3EscRevEsp', 'bag3EscSports', 'bag3Orphanou' ]
            ]
          ]
        },
        {
          title: 'Refer when the heart changes',
          decision: 'Cardiology owns heart failure therapy and devices; monitor the plan here.',
          actions: [
            [
              'Subclinical LV dilation or mildly reduced LVEF without symptoms',
              'Refer within weeks. ACE inhibitor or ARB, beta-blocker, or MRA may be considered (ESC 2023 class IIb, level C).',
              [ 'bag3Esc2023', 'bag3EscRevEsp' ]
            ],
            [
              'LVEF 40% or less',
              'Refer within days to weeks. Guideline-directed HFrEF therapy (ARNI or ACE inhibitor or ARB, beta-blocker, MRA, SGLT2 inhibitor) is class I; cardiology titrates.',
              [ 'bag3AhaHf2022', 'bag3Dominguez' ]
            ],
            [
              'LVEF 35% or less with symptoms after more than 3 months of optimal therapy',
              'Consider an ICD (ESC class IIa); US guidelines: class I for NYHA II–III with expected survival over 1 year. BAG3 is not a high-risk genotype and does not lower the ICD threshold.',
              [ 'bag3EscIcd', 'bag3AhaVa2017', 'bag3EscRevEsp' ]
            ],
            [
              'Carrier with DCM',
              'Refer early to advanced heart failure care: male sex was associated with adverse events in carriers with DCM, as were markedly reduced LVEF (for example 35% or less) and a markedly dilated LV (univariate comparison, no hazard ratios).',
              [ 'bag3Dominguez' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Breathlessness, edema, palpitations, or syncope',
              'ECG, NT-proBNP, and echocardiogram within days; same-day evaluation for syncope or sustained palpitations.',
              [ 'bag3ClinGenAc' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing are options).',
              [ 'bag3Esc2023' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives, and second-degree relatives if one has died; children from about age 10–12 years, earlier with early-onset family disease. Negative relatives can usually leave cardiac follow-up. Each child has a 50% chance of inheriting it.',
              [ 'bag3Esc2023', 'bag3Ehra', 'bag3Hfsa' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: {
    title: 'Other BAG3-related care',
    items: [
      {
        name: 'Peripartum cardiomyopathy',
        text: 'Truncating variants overrepresented in 469 women with peripartum cardiomyopathy (OR 53.1, corrected P = 0.02; very few carriers); BAG3 explains 0.2% of cases. Preliminary; keep a low threshold for echocardiography around delivery.',
        sources: [ 'bag3Goli', 'bag3Esc2023' ],
        populations: [ 'women' ]
      },
      {
        name: 'Myofibrillar myopathy (p.Pro209Leu)',
        text: 'Neuromuscular care with respiratory and orthopedic follow-up and repeated cardiac screening; after transplant for isolated restrictive cardiomyopathy, watch for neurological symptoms.',
        sources: [ 'bag3Daire' ]
      }
    ]
  },
  closingNote: 'After transplant or LVAD, the advanced heart failure team leads; keep relatives’ screening on schedule here.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for DCM 1HH (2026) and myofibrillar myopathy (2016); sufficient evidence for haploinsufficiency; strong adult actionability for DCM. About 2% of DCM. ESC also lists BAG3 for restrictive cardiomyopathy. ACMG secondary-findings gene since SF v3.1 (2022).',
      sources: [ 'bag3ClinGen', 'bag3Jordan', 'bag3Ehra', 'bag3Esc2023', 'bag3AcmgSf' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Progressive heart failure is more typical than early arrhythmic death. Standard heart failure therapy with early advanced heart failure referral. Of 74 carriers with DCM at first evaluation, 6 were lost to follow-up; 2 of the remaining 68 (2.9%) normalized LVEF. Treatment data were not reported.',
      sources: [ 'bag3Dominguez', 'bag3ClinGenAc' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. No biallelic BAG3 condition is curated; ClinGen lists only dominant disease. The figures and plan are not validated for two copies: refer to clinical genetics and a cardiomyopathy center, use at least this surveillance, and test both parental lines.',
    sources: [ 'bag3ClinGen' ]
  },
  notes: [
    'Surveillance intervals follow the 2025 ESC Heart Failure Association consensus on DCM family members (Verdonschot et al., Table 5), which names BAG3 as a genotype supporting annual follow-up, with the 2018 HFSA guideline as the general DCM floor. Pregnancy guidance follows the 2025 ESC pregnancy guideline, read in part through summaries and the publisher text (mWHO 2.0 table, DCM drug list, beta-blocker with fetal growth monitoring); ivabradine withdrawal is carried from ESC 2018. mWHO 2.0 classes (IV for LVEF below 30% or NYHA III–IV, III for LVEF 30–45%) follow the verified guideline text. The 2023 ESC cardiomyopathy guideline was read through section 6.10; its recommendation tables and later sections came from published summaries (Spanish Society of Cardiology commentary; Korthals and Eckardt 2023). The 2020 AHA genetic testing statement was blocked (HTTP 403) and GeneReviews DCM overview full text was behind a bot check; neither was read.',
    'All BAG3 natural-history figures come from one 129-carrier cohort from families with disease. They may overstate risk for a carrier found by panel testing.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'bag3Hfsa', 'bag3Esc2023', 'bag3EscRevEsp', 'bag3EscIcd', 'bag3Dominguez' ],
  sources: {
    bag3Esc2023: {
      title: '2023 ESC Guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Publisher text read through section 6.10: BAG3 in 0.2% of peripartum cardiomyopathy and among restrictive cardiomyopathy genes; cascade testing and discharge of non-carriers; prenatal options; avoiding gadolinium in pregnancy; early heart failure therapy in early DCM (IIb C).'
    },
    bag3EscRevEsp: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'SEC Working Group · Rev Esp Cardiol 2023',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'Secondary summary of ESC 2023: high-risk genotypes FLNC, RBM20, LMNA, PLN, DSP, TMEM43 (BAG3 not among them); CMR in genotype-positive relatives (IIa B); individualized low- to moderate-intensity exercise (I C); pregnancy counseling.'
    },
    bag3EscIcd: {
      title: 'The new European Society of Cardiology guideline for the management of cardiomyopathies: key messages for cardiac electrophysiologists',
      label: 'Korthals & Eckardt · Herzschrittmacherther Elektrophysiol 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10682323/',
      type: 'Guideline summary',
      note: 'Reproduces ESC 2023 ICD recommendations, including ICD with LVEF 35% or less and symptomatic HF after more than 3 months of therapy (IIa).'
    },
    bag3Hfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'Hershberger et al. · HFSA/ACMG 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Baseline ECG and echocardiogram (Holter and CMR listed for DCM); serial screening of variant carriers (Level A); DCM intervals by age (0–5 years yearly and 6–12 years every 1–2 years with an affected first-degree relative; 13–19 years every 1–3 years; 20–50 years every 2–3 years; over 50 years every 5 years).'
    },
    bag3ClinGenAc: {
      title: 'Dilated cardiomyopathy: adult actionability summary report',
      label: 'ClinGen Actionability · AC138 (2025)',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC138',
      type: 'Curated actionability report',
      note: 'Strong actionability for BAG3; ECG, Holter, imaging, labs including creatine kinase and NT-proBNP; high-risk genotype list (LMNA, DSP, RBM20, PLN, SCN5A, DES, truncating FLNC) excludes BAG3; standard HF therapy.'
    },
    bag3Dominguez: {
      title: 'Dilated cardiomyopathy due to BLC2-associated athanogene 3 (BAG3) mutations',
      label: 'Domínguez et al. · J Am Coll Cardiol 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6688826/',
      type: 'Multicenter cohort',
      note: '129 carriers, median 38 months: DCM 57.4% to 68.4%; 80% (48 of 60) over age 40 years; adverse events 5.1% per year with DCM; HF events 4.3% per year; serious arrhythmia 1.5% per year with DCM; no events without DCM; 86% truncating.'
    },
    bag3Daire: {
      title: 'BAG3-related myofibrillar myopathy: focus on its cardiac involvement',
      label: 'Daire et al. · Front Genet 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12688876/',
      type: 'Case series and literature review',
      note: 'Abstract read. p.Pro209Leu: cardiac involvement 76.9%, median diagnosis age 11 years, restrictive cardiomyopathy 69.2%, mortality 30.7%; repeated cardiac screening advised.'
    },
    bag3Goli: {
      title: 'Genetic and phenotypic landscape of peripartum cardiomyopathy',
      label: 'Goli et al. · Circulation 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8113098/',
      type: 'Case-reference sequencing study',
      note: 'Abstract read. 469 women: BAG3 truncating variants overrepresented (OR 53.1, corrected P = 0.02).'
    },
    bag3EscSports: {
      title: '2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease',
      label: 'ESC 2020 · Sports cardiology guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaa605',
      type: 'European professional guideline',
      note: 'Not read directly; content taken from Orphanou 2022. Low- to moderate-intensity exercise for DCM; high-intensity restriction in phenotype-negative carriers names LMNA and FLNC.'
    },
    bag3Orphanou: {
      title: 'Dilated cardiomyopathy in the era of precision medicine: latest concepts and developments',
      label: 'Orphanou et al. · Heart Fail Rev 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8279384/',
      type: 'Narrative review',
      note: 'Summarizes the 2020 ESC sports recommendations for DCM by genotype.'
    },
    bag3Ehra: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'DCM section read: BAG3 about 2% of DCM (DCM and myopathy); cascade testing; predictive testing of children from 10–12 years.'
    },
    bag3Jordan: {
      title: 'Evidence-based assessment of genes in dilated cardiomyopathy',
      label: 'Jordan et al. · Circulation 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8247549/',
      type: 'ClinGen expert panel curation',
      note: 'BAG3 among 12 genes with definitive or strong evidence for DCM.'
    },
    bag3ClinGen: {
      title: 'BAG3 gene curation summary',
      label: 'ClinGen · BAG3',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:939',
      type: 'Curated gene resource',
      note: 'Definitive for DCM 1HH (2026) and myofibrillar myopathy (2016); haploinsufficiency score 3; strong adult actionability for DCM.'
    },
    bag3EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Supports the modified WHO 2.0 classes (class IV, very high risk with shared decision-making with the Pregnancy Heart Team, for LVEF below 30% or NYHA III–IV, average event rates 50.3% in ROPAC and 35.6% in CARPREG; class III for LVEF 30–45%), the Pregnancy Heart Team for class II–III and above, pre-pregnancy counseling, ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors contraindicated and changed before pregnancy (section 6.1.1), beta-blockers continued with fetal growth monitoring, and atenolol not recommended (section 5.2.9). Does not name ivabradine.'
    },
    bag3EscPregnancy2018: {
      title: '2018 ESC guidelines for the management of cardiovascular diseases during pregnancy',
      label: 'ESC 2018 · Pregnancy guideline',
      url: 'https://academic.oup.com/eurheartj/article/39/34/3165/5078465',
      type: 'European professional guideline',
      note: 'Superseded by ESC 2025 for the pregnancy step; cited only for stopping ivabradine before conception, which the 2025 text does not name.'
    },
    bag3HfaFamily: {
      title: 'Clinical care of family members of patients with dilated cardiomyopathy',
      label: 'Verdonschot et al. · ESC HFA consensus 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12614981/',
      type: 'European clinical consensus statement',
      note: 'Eur Heart J 2025 (ehaf571). Table 5: BAG3, LMNA, RBM20, PLN, truncating FLNC, DSP, and MYH7, age under 40 years, or structural or ECG findings support annual follow-up; age over 60 years with normal studies supports 3-year follow-up. Table 3: BAG3 onset 30–40 years, 80% at age 40 years, worse outcome in males. CMR every 3–5 years can be considered.'
    },
    bag3AhaHf2022: {
      title: '2022 AHA/ACC/HFSA guideline for the management of heart failure',
      label: 'AHA/ACC/HFSA · Heart failure guideline 2022',
      url: 'https://doi.org/10.1161/CIR.0000000000001063',
      type: 'US professional guideline',
      note: 'Heidenreich et al., Circulation 2022. HFrEF defined as LVEF 40% or less; four-class GDMT (ARNI or ACE inhibitor or ARB, beta-blocker, MRA, SGLT2 inhibitor), class 1. Confirmed through the ACC Key Perspectives summary.'
    },
    bag3AhaVa2017: {
      title: '2017 AHA/ACC/HRS guideline for management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'AHA/ACC/HRS · Ventricular arrhythmia guideline 2017',
      url: 'https://doi.org/10.1161/CIR.0000000000000549',
      type: 'US professional guideline',
      note: 'Primary-prevention ICD recommended (class I) for nonischemic cardiomyopathy, NYHA II–III, LVEF 35% or less despite guideline-directed therapy, with meaningful survival over 1 year expected. Confirmed through the ACC Ten Points summary and a cardiology news summary.'
    },
    bag3AcmgSf: {
      title: 'ACMG SF v3.1 list for reporting of secondary findings in clinical exome and genome sequencing',
      label: 'ACMG · Secondary findings v3.1 (2022)',
      url: 'https://doi.org/10.1016/j.gim.2022.04.006',
      type: 'Professional policy statement',
      note: 'Miller et al., Genet Med 2022. Added BAG3, DES, RBM20, TNNC1 (dilated cardiomyopathy), and TTR; confirmed through the GenomeWeb report.'
    }
  }
};
