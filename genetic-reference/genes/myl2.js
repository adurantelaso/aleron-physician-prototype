// MYL2 record for the Aleron genetic reference (163-gene panel). Heterozygous page.
// Generated from a shared HCM template; gene-specific rows, details, and sources differ.
export default {
  symbol: 'MYL2',
  meta: {
    full: 'Myosin light chain 2',
    sub: 'Hypertrophic cardiomyopathy',
    tags: 'HCM hypertrophic cardiomyopathy sarcomere regulatory light chain sudden cardiac death heart failure light chain myopathy infantile cardiomyopathy'
  },
  genotype: 'Heterozygous',
  summary: 'MYL2 can cause hypertrophic cardiomyopathy (HCM); rare variants are found in about 1% of HCM patients, and penetrance varies widely. Some variants cause severe infantile disease only when both copies are affected, so confirm the condition the variant is classified for.',
  table: {
    caption: 'Cardiomyopathy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'family', label: 'Penetrance, family studies (%)' },
      { key: 'unselected', label: 'Penetrance, unselected carriers (%)' },
      { key: 'odds', label: 'Enrichment in patient cohorts (OR)' }
    ],
    rows: [
      {
        id: 'hcm',
        name: 'Hypertrophic cardiomyopathy',
        women: {
          family: 'About 65% (no CI reported)',
          unselected: 'Not established',
          odds: '6.27 (95% CI 4.33–8.96)'
        },
        men: {
          family: 'About 65% (no CI reported)',
          unselected: 'Not established',
          odds: '6.27 (95% CI 4.33–8.96)'
        }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: {
          family: 'Not established',
          unselected: 'Not established',
          odds: 'Not established',
          preliminary: true
        },
        men: {
          family: 'Not established',
          unselected: 'Not established',
          odds: 'Not established',
          preliminary: true
        }
      },
      {
        id: 'scd',
        name: 'Sudden cardiac death or cardiac arrest',
        women: { family: 'Not established', unselected: 'Not established', odds: 'Not established' },
        men: { family: 'Not established', unselected: 'Not established', odds: 'Not established' }
      }
    ],
    note: 'Family studies: relatives in HCM families at the ages studied (mean age at diagnosis 38 years). OR: frequency of rare MYL2 variants (any rare protein-altering variant, not only pathogenic) in referred HCM patients against reference samples; it measures enrichment in patients, not a carrier’s chance of disease. All rows pool both sexes. † Limited.'
  },
  riskDetails: {
    notes: [
      'Pooled sarcomere-gene context: 57% (95% CI 52–63%) of relatives in HCM families had HCM; 46% (38–54%) developed it within 15 years of a normal first screen, men 58% and women 33%. Carriers found without family history: about 11% at mean age 56 years; 23% for pathogenic and 7% for likely pathogenic variants by late adulthood.',
      'ORs compare rare protein-altering variants (frequency below 0.01%) in referred patients with ExAC, so they measure enrichment, not a carrier’s chance of disease.'
    ],
    sections: [
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Family studies',
            text: 'About 65% of genotype-positive relatives (no CI reported); MYBPC3, MYH7, TNNT2, TNNI3, MYL2, and TPM1 as a group roughly 50–65%, not significantly different from one another. 2 of 6 carriers with a normal first screen developed HCM; HR against MYBPC3 0.83 (95% CI 0.19–3.57), not significant.'
          },
          {
            label: 'Enrichment in patients',
            text: 'OR 6.27 (95% CI 4.33–8.96), 4,185 HCM cases against ExAC (1.10% against 0.18%); etiological fraction 0.84 (0.77–0.89). Missense and in-frame OR 6.74 (4.58–9.80); truncating OR 3.10 (0.57–11.11), not significant (3 variants).'
          },
          {
            label: 'By variant',
            text: 'Founder p.Glu22Lys, 14 Dutch families (38 carriers): low penetrance alone (about 36% without an added risk factor), but 89% of carriers with hypertension, obesity, or a second sarcomere variant developed it (p = 0.0005); hypertension was commonest.'
          }
        ],
        sources: [ 'myl2Topriceanu', 'myl2Lorenzini', 'myl2Actionability', 'myl2McGurk', 'myl2Atlas', 'myl2Claes' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established; limited association. Rare variants no more common in 543 DCM cases than in ExAC (0.18% against 0.18%, p = 0.57).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established; limited association. Rare variants no more common in 543 DCM cases than in ExAC (0.18% against 0.18%, p = 0.57).'
          }
        ],
        sources: [ 'myl2ClinGen', 'myl2Atlas' ]
      },
      {
        title: 'Sudden cardiac death or cardiac arrest',
        rows: [
          {
            label: 'Before cardiomyopathy appears',
            text: 'Rare: no arrhythmic events in 126 phenotype-negative carriers, including athletes, and no deaths or aborted arrests before HCM onset in a UK family cohort.'
          },
          {
            label: 'Once HCM is present',
            text: 'No MYL2-specific rate. Thick-filament genes, including MYL2, carry lower arrest risk than thin-filament genes (thin against thick HR 2.02, 95% CI 1.33–3.06). An earlier cohort of 230 adults found similar arrhythmic risk in thin- and thick-filament disease. A pathogenic sarcomere variant roughly doubles adverse outcomes.'
          }
        ],
        sources: [ 'myl2AhaFamily', 'myl2Lorenzini', 'myl2ThinShare', 'myl2Coppini', 'myl2Share' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run carrier surveillance here; refer to an HCM center once hypertrophy appears.',
      summary: 'The HCM center owns diagnosis, sudden-death risk, treatment, and devices.',
      steps: [
        {
          title: 'Confirm the condition classified',
          decision: 'Check with the lab or clinical genetics before starting the HCM plan.',
          actions: [
            [
              'At result',
              'Confirm classification for dominant HCM; HCM variants are mostly missense, and truncating variants showed no significant excess. One copy of a C-terminal variant that causes infantile disease in the biallelic state is a carrier result; this plan does not apply.',
              [ 'myl2Atlas', 'myl2Weterman', 'myl2Manivannan' ]
            ],
            [
              'Every 2–3 years, or before a relative is tested',
              'Recheck classification; a downgrade returns relatives to clinical screening (class 1). A variant of uncertain significance does not start this plan.',
              [ 'myl2AhaFamily', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order the baseline cardiac evaluation',
          decision: 'Record maximal LV wall thickness in mm and LVEF in %.',
          actions: [
            [
              'At result',
              'Ask about exertional chest pain, breathlessness, palpitations, and syncope; take a 3-generation history of HCM, heart failure, transplant, and sudden death at age 50 years or younger (class 1).',
              [ 'myl2AhaFamily', 'myl2AhaScd' ]
            ],
            [ 'At result', '12-lead ECG and transthoracic echocardiogram (class 1).', [ 'myl2AhaFamily' ] ],
            [
              'Echocardiogram inconclusive or borderline',
              'Cardiac MRI (class 1). ESC favors contrast MRI for all genotype-positive relatives (class IIa). 16 of 50 converters who had MRI met criteria on MRI but not on echocardiography (all sarcomere genes).',
              [ 'myl2AhaCare', 'myl2EscComment', 'myl2Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Keep phenotype-negative carriers scheduled',
          decision: 'Set the next due date when the baseline is normal.',
          actions: [
            [
              'Adult with a normal baseline',
              'Clinical review, ECG, and echocardiogram every 3–5 years, sooner with new symptoms (class 1). Most continue to about age 50 years; disease can appear later.',
              [ 'myl2AhaFamily' ]
            ],
            [
              'Child or adolescent carrier',
              'Pediatric cardiology: ECG and echocardiogram every 1–2 years from when the family variant is known (class 1).',
              [ 'myl2AhaFamily' ]
            ],
            [
              'Early sudden death or a severe course in the family',
              'Shorten the interval with the cardiomyopathy center; follow beyond age 50 years when more than one relative is affected (ESC class IIa).',
              [ 'myl2AhaFamily', 'myl2EscComment' ]
            ],
            [
              'Hypertension or obesity',
              'Treat to standard targets. With p.Glu22Lys, HCM appeared more often alongside hypertension, obesity, or a second variant, but also in about 36% without them; keep the same interval. Not established for other variants.',
              [ 'myl2Claes' ]
            ],
            [
              'Phenotype-negative carrier',
              'No preventive drug therapy for genotype alone outside trials.',
              [ 'myl2AhaFamily' ]
            ]
          ]
        },
        {
          title: 'Give activity advice',
          decision: 'Advice depends on whether cardiomyopathy is present.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sports of any intensity are reasonable (class 2a). No routine Holter or exercise testing unless the family history suggests high SCD risk, or for precompetitive screening every 1–2 years.',
              [ 'myl2AhaFamily', 'myl2AhaCare' ]
            ],
            [
              'Phenotype-negative',
              'No ICD for primary prevention or to permit sports (class 3).',
              [ 'myl2AhaFamily', 'myl2AhaCare' ]
            ],
            [
              'HCM present',
              'Encourage mild to moderate exercise (class 1). Vigorous or competitive activity needs annual expert evaluation and shared decision (class 2a recreation, 2b competition); no universal restriction (class 3: no benefit).',
              [ 'myl2AhaCare' ]
            ]
          ]
        },
        {
          title: 'Refer once a phenotype appears',
          decision: 'Carry the center’s plan forward here.',
          actions: [
            [
              'Wall thickness 13 mm or more in an adult carrier, or Z-score above 2 in a child',
              'Refer to an HCM center; in a carrier this can establish HCM.',
              [ 'myl2AhaCare' ]
            ],
            [
              'HCM diagnosed',
              'SCD risk assessment at diagnosis and every 1–2 years (class 1): prior arrest or sustained VT, arrhythmic syncope, HCM sudden death in a close relative aged 50 years or younger, wall thickness, LVEF, apical aneurysm, and NSVT on 24–48 hour ambulatory ECG every 1–2 years. CMR with LGE when the ICD decision is uncertain (class 1); 5-year risk estimate from age 16 years (class 2a).',
              [ 'myl2AhaScd' ]
            ],
            [
              'One or more major risk factors',
              'ICD reasonable (class 2a): HCM sudden death in a close relative aged 50 years or younger, wall thickness 30 mm or more, recent arrhythmic syncope, apical aneurysm, or LVEF below 50%. Genotype alone does not decide (class 2b).',
              [ 'myl2AhaScd', 'myl2AhaFamily' ]
            ],
            [
              'LVEF below 50%',
              'Guideline-directed therapy for heart failure with reduced EF; test for other causes such as coronary disease (class 1).',
              [ 'myl2AhaCare' ]
            ],
            [
              'Cardiovascular genetics',
              'Pre- and post-test genetic counseling (class 1).',
              [ 'myl2AhaFamily' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms and test relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Syncope, exertional chest pain, or new breathlessness',
              'Prompt cardiology review with ECG and echocardiogram; repeat imaging with any clinical change (class 1).',
              [ 'myl2AhaCare' ]
            ],
            [
              'Palpitations or lightheadedness',
              'ECG and an earlier echocardiogram; with HCM, ambulatory monitoring beyond 24 hours or an event recorder (class 1).',
              [ 'myl2AhaScd' ]
            ],
            [ 'Cardiac arrest or sustained VT', 'Emergency care, then an ICD (class 1).', [ 'myl2AhaScd' ] ],
            [
              'Planning pregnancy',
              'Preconception genetic counseling (class 1): 50% inheritance; preimplantation and prenatal testing are options. With cardiomyopathy, plan with cardiology and obstetrics before conception; ESC 2025: pre-pregnancy counseling with a modified WHO 2.0 risk assessment, with the Pregnancy Heart Team at moderate or higher risk (mWHO 2.0 class II–III and above).',
              [ 'myl2AhaFamily', 'myl2EscPregnancy' ]
            ],
            [
              'Clinical genetics',
              'Offer first-degree relatives familial variant testing with ECG and echocardiogram (class 1). Predictive testing of children from age 10–12 years, earlier with early-onset family disease. Relatives who test negative stop screening (class 3: no benefit).',
              [ 'myl2AhaFamily', 'myl2Hrs' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run carrier surveillance here; refer to an HCM center once hypertrophy appears.',
      summary: 'The HCM center owns diagnosis, sudden-death risk, treatment, and devices.',
      steps: [
        {
          title: 'Confirm the condition classified',
          decision: 'Check with the lab or clinical genetics before starting the HCM plan.',
          actions: [
            [
              'At result',
              'Confirm classification for dominant HCM; HCM variants are mostly missense, and truncating variants showed no significant excess. One copy of a C-terminal variant that causes infantile disease in the biallelic state is a carrier result; this plan does not apply.',
              [ 'myl2Atlas', 'myl2Weterman', 'myl2Manivannan' ]
            ],
            [
              'Every 2–3 years, or before a relative is tested',
              'Recheck classification; a downgrade returns relatives to clinical screening (class 1). A variant of uncertain significance does not start this plan.',
              [ 'myl2AhaFamily', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order the baseline cardiac evaluation',
          decision: 'Record maximal LV wall thickness in mm and LVEF in %.',
          actions: [
            [
              'At result',
              'Ask about exertional chest pain, breathlessness, palpitations, and syncope; take a 3-generation history of HCM, heart failure, transplant, and sudden death at age 50 years or younger (class 1).',
              [ 'myl2AhaFamily', 'myl2AhaScd' ]
            ],
            [ 'At result', '12-lead ECG and transthoracic echocardiogram (class 1).', [ 'myl2AhaFamily' ] ],
            [
              'Echocardiogram inconclusive or borderline',
              'Cardiac MRI (class 1). ESC favors contrast MRI for all genotype-positive relatives (class IIa). 16 of 50 converters who had MRI met criteria on MRI but not on echocardiography (all sarcomere genes).',
              [ 'myl2AhaCare', 'myl2EscComment', 'myl2Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Keep phenotype-negative carriers scheduled',
          decision: 'Set the next due date when the baseline is normal.',
          actions: [
            [
              'Adult with a normal baseline',
              'Clinical review, ECG, and echocardiogram every 3–5 years, sooner with new symptoms (class 1). Most continue to about age 50 years; disease can appear later.',
              [ 'myl2AhaFamily' ]
            ],
            [
              'Child or adolescent carrier',
              'Pediatric cardiology: ECG and echocardiogram every 1–2 years from when the family variant is known (class 1).',
              [ 'myl2AhaFamily' ]
            ],
            [
              'Early sudden death or a severe course in the family',
              'Shorten the interval with the cardiomyopathy center; follow beyond age 50 years when more than one relative is affected (ESC class IIa).',
              [ 'myl2AhaFamily', 'myl2EscComment' ]
            ],
            [
              'Hypertension or obesity',
              'Treat to standard targets. With p.Glu22Lys, HCM appeared more often alongside hypertension, obesity, or a second variant, but also in about 36% without them; keep the same interval. Not established for other variants.',
              [ 'myl2Claes' ]
            ],
            [
              'Phenotype-negative carrier',
              'No preventive drug therapy for genotype alone outside trials.',
              [ 'myl2AhaFamily' ]
            ]
          ]
        },
        {
          title: 'Give activity advice',
          decision: 'Advice depends on whether cardiomyopathy is present.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sports of any intensity are reasonable (class 2a). No routine Holter or exercise testing unless the family history suggests high SCD risk, or for precompetitive screening every 1–2 years.',
              [ 'myl2AhaFamily', 'myl2AhaCare' ]
            ],
            [
              'Phenotype-negative',
              'No ICD for primary prevention or to permit sports (class 3).',
              [ 'myl2AhaFamily', 'myl2AhaCare' ]
            ],
            [
              'HCM present',
              'Encourage mild to moderate exercise (class 1). Vigorous or competitive activity needs annual expert evaluation and shared decision (class 2a recreation, 2b competition); no universal restriction (class 3: no benefit).',
              [ 'myl2AhaCare' ]
            ]
          ]
        },
        {
          title: 'Refer once a phenotype appears',
          decision: 'Carry the center’s plan forward here.',
          actions: [
            [
              'Wall thickness 13 mm or more in an adult carrier, or Z-score above 2 in a child',
              'Refer to an HCM center; in a carrier this can establish HCM.',
              [ 'myl2AhaCare' ]
            ],
            [
              'HCM diagnosed',
              'SCD risk assessment at diagnosis and every 1–2 years (class 1): prior arrest or sustained VT, arrhythmic syncope, HCM sudden death in a close relative aged 50 years or younger, wall thickness, LVEF, apical aneurysm, and NSVT on 24–48 hour ambulatory ECG every 1–2 years. CMR with LGE when the ICD decision is uncertain (class 1); 5-year risk estimate from age 16 years (class 2a).',
              [ 'myl2AhaScd' ]
            ],
            [
              'One or more major risk factors',
              'ICD reasonable (class 2a): HCM sudden death in a close relative aged 50 years or younger, wall thickness 30 mm or more, recent arrhythmic syncope, apical aneurysm, or LVEF below 50%. Genotype alone does not decide (class 2b).',
              [ 'myl2AhaScd', 'myl2AhaFamily' ]
            ],
            [
              'LVEF below 50%',
              'Guideline-directed therapy for heart failure with reduced EF; test for other causes such as coronary disease (class 1).',
              [ 'myl2AhaCare' ]
            ],
            [
              'Cardiovascular genetics',
              'Pre- and post-test genetic counseling (class 1).',
              [ 'myl2AhaFamily' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms and test relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Syncope, exertional chest pain, or new breathlessness',
              'Prompt cardiology review with ECG and echocardiogram; repeat imaging with any clinical change (class 1).',
              [ 'myl2AhaCare' ]
            ],
            [
              'Palpitations or lightheadedness',
              'ECG and an earlier echocardiogram; with HCM, ambulatory monitoring beyond 24 hours or an event recorder (class 1).',
              [ 'myl2AhaScd' ]
            ],
            [ 'Cardiac arrest or sustained VT', 'Emergency care, then an ICD (class 1).', [ 'myl2AhaScd' ] ],
            [
              'Planning a pregnancy with a partner',
              'Preconception genetic counseling (class 1): 50% inheritance; preimplantation and prenatal testing are options.',
              [ 'myl2AhaFamily' ]
            ],
            [
              'Clinical genetics',
              'Offer first-degree relatives familial variant testing with ECG and echocardiogram (class 1). Predictive testing of children from age 10–12 years, earlier with early-onset family disease. Relatives who test negative stop screening (class 3: no benefit).',
              [ 'myl2AhaFamily', 'myl2Hrs' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'DCM (limited association) has no separate screening; the echocardiogram reports LV size and LVEF.',
    sources: [ 'myl2ClinGen', 'myl2AhaFamily' ]
  },
  otherGuidance: null,
  closingNote: 'Once HCM is diagnosed, follow the HCM center’s schedule: echocardiogram, ECG, ambulatory ECG, and SCD risk review every 1–2 years.',
  details: [
    {
      title: 'Severity',
      text: 'Most phenotype-negative carriers appear to have a benign course. Once HCM develops, heart failure and atrial fibrillation dominate; younger age at diagnosis predicts worse outcomes.',
      sources: [ 'myl2Actionability', 'myl2Share' ]
    },
    {
      title: 'Association evidence',
      text: 'Definitive for HCM, limited for DCM, no known relationship to ARVC (ClinGen). A strong-evidence first-tier HCM gene.',
      sources: [ 'myl2ClinGen', 'myl2AhaFamily', 'myl2Hrs', 'myl2Actionability' ]
    },
    {
      title: 'Filament group',
      text: 'Thick-filament gene. Against thin-filament disease (150 and 80 adults, 10 with MYL2): more hypertrophy (wall thickness 24 mm against 18 mm) and outflow obstruction (34% against 19%), slower progression to LV dysfunction.',
      sources: [ 'myl2Coppini' ]
    },
    {
      title: 'Treatment if HCM develops',
      text: 'Beta-blockers first for obstructive symptoms, then nondihydropyridine calcium channel blockers; then a cardiac myosin inhibitor, disopyramide, or septal reduction at an experienced center. Anticoagulate clinical atrial fibrillation regardless of CHA2DS2-VASc score. Mavacamten is teratogenic.',
      sources: [ 'myl2AccPoints', 'myl2AhaCare' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan. A recessive disease distinct from adult HCM. Biallelic last-exon variants caused infantile myopathy with cardiomyopathy and death in infancy; a homozygous frameshift caused infantile HCM with death before age 1 year, and a homozygous missense variant fatal heart failure at 12 months. Heterozygous parents had no cardiomyopathy. An affected infant needs pediatric cardiology and neuromuscular care; test both parental lines.',
    sources: [ 'myl2Weterman', 'myl2Manivannan', 'myl2Uddin' ]
  },
  notes: [
    'The surveillance, sports, ICD, and family guidance follow the 2024 AHA/ACC multisociety HCM guideline, read in full in a publicly hosted copy with class and level recorded. The 2023 ESC cardiomyopathy guideline was behind a bot check; its points come from a published commentary and are marked secondhand. The GeneReviews nonsyndromic HCM overview could not be read (NCBI bot check; its Europe PMC record holds only the chapter’s purpose), so nothing here depends on it.',
    'International guidance differs mainly in emphasis: ESC 2023 favors contrast MRI for genotype-positive relatives and longer follow-up when several relatives are affected, and HFSA 2018 uses age-banded intervals (every 5 years from age 20 years for HCM families).',
    'The family-study figure is a cross-sectional proportion from a meta-analysis whose MYL2 estimate is reported only approximately; unselected-carrier and SCD figures are pooled across sarcomere genes and appear only in the details. Figures are not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'myl2AhaFamily', 'myl2EscComment', 'myl2Hfsa', 'myl2Topriceanu' ],
  sources: {
    myl2AhaFamily: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy: genetics, family screening, and genotype-positive phenotype-negative individuals',
      label: 'Ommen et al. · Circulation 2024 · Sections 6.8–6.9',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read in full in a publicly hosted copy of the online version; the publisher page returned an access error. Names TPM1, MYL2, MYL3, and ACTC1 among the 8 strong-evidence HCM genes. Family history (1, B-NR); cascade testing and ECG plus echocardiogram for first-degree relatives (1, B-NR); genetic counseling (1, B-NR); periodic variant reevaluation (1, B-NR); preconception and prenatal counseling (1, B-NR); genetic result for SCD risk uncertain (2b, B-NR); no screening of genotype-negative relatives (3: no benefit). Genotype-positive phenotype-negative: ECG and imaging every 1–2 years in children and adolescents and every 3–5 years in adults (1, B-NR), competitive sports reasonable (2a, B-NR), no primary-prevention ICD (3: no benefit, B-NR); supportive text on screening to about age 50 years, no preemptive drug therapy, and 126 such individuals without arrhythmic events. Table 7 intervals. Wall thickness of 13–14 mm can be diagnostic in a variant carrier.'
    },
    myl2AhaScd: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy: heart rhythm assessment, SCD risk, and ICD',
      label: 'Ommen et al. · Circulation 2024 · Sections 6.5, 7',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read in full in a publicly hosted copy. ECG and 24–48 hour ambulatory ECG at diagnosis and every 1–2 years (1, B-NR); extended monitoring for palpitations or lightheadedness (1, B-NR); systematic SCD risk assessment at diagnosis and every 1–2 years (1, B-NR); CMR when the ICD decision is uncertain (1, B-NR); 5-year risk estimate from age 16 years (2a, B-NR); ICD after cardiac arrest or sustained VT (1, B-NR); ICD reasonable with 1 or more major risk factors (2a, B-NR); repeat CMR every 3–5 years may be considered (2b, C-EO).'
    },
    myl2AhaCare: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy: diagnosis, imaging, heart failure, and exercise',
      label: 'Ommen et al. · Circulation 2024 · Sections 5, 6, 9, 10',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read in full in a publicly hosted copy. Adult diagnosis at 15 mm or more, or 13–14 mm in a variant carrier; child threshold Z-score above 2 with a positive genetic test. TTE at evaluation and with any change in status (1, B-NR); CMR when echocardiography is inconclusive (1, B-NR); GDMT for LVEF below 50% and testing for other causes (1, C-LD). Exercise: mild to moderate exercise beneficial (1, B-R); vigorous activity reasonable after annual expert review (2a); competitive sports may be considered (2b); universal restriction not indicated (3: no benefit); no ICD solely for sports (3: harm).'
    },
    myl2EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025 (PMID 40878294); supersedes ESC 2018. Supports pre-pregnancy counseling with a modified WHO 2.0 risk class and Pregnancy Heart Team care for mWHO 2.0 class II–III and above.'
    },
    myl2AccPoints: {
      title: '2024 AHA/ACC/multisociety hypertrophic cardiomyopathy guideline: key points',
      label: 'ACC · Key points 2024',
      url: 'https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/05/06/15/12/2024-hypertrophic-cardiomyopathy-gl',
      type: 'Guideline summary',
      note: 'Beta-blockers first line for obstructive symptoms, then nondihydropyridine calcium channel blockers, then myosin inhibitors, disopyramide, or septal reduction at experienced centers; anticoagulation for clinical AF regardless of CHA2DS2-VASc; mavacamten is teratogenic.'
    },
    myl2EscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · 2024 commentary on ESC 2023',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'The ESC 2023 full text (Arbelo et al., Eur Heart J 2023;44:3503) sat behind a bot check and was not read; these points are secondhand. CMR in genotype-positive phenotype-negative relatives for early detection (IIa, B); family follow-up to age 50 years in sporadic disease (I, B) and long term when more than one relative is affected (IIa, C); exercise at low to moderate intensity for all (I, C); HCM risk calculators (I, B); high-risk DCM genotypes LMNA, FLNC, RBM20, PLN, DSP, TMEM43, with genotype-based ICD decisions above LVEF 35% (IIa, B).'
    },
    myl2Hrs: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Heart Rhythm 2022',
      url: 'https://doi.org/10.1016/j.hrthm.2022.03.1225',
      type: 'International expert consensus',
      note: 'Accepted manuscript read in full (St George’s repository). First-tier HCM genes with definitive or strong evidence include TPM1, MYL2, MYL3, and ACTC1; ACTC1 and TPM1 are moderate-evidence DCM genes (TPM1 about 1–2% and ACTC1 under 1% of DCM); ACTC1 accounts for 1–5% of LVNC and TPM1 is not listed among LVNC genes; predictive testing of children recommended from 10–12 years and may be considered earlier with early-onset family disease; no cascade testing without a P/LP variant.'
    },
    myl2Hfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'Hershberger et al. · J Card Fail 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Screening intervals for at-risk relatives: DCM every 2–3 years at 20–50 years and every 5 years after 50 years; HCM every 5 years from 20 years; yearly in early childhood. Screening by history, examination, ECG, and echocardiography, with CMR if echo is inadequate (Level A). Cascade testing for P/LP variants (Level A). No separate family screening for isolated LVNC; LVNC with another cardiomyopathy follows that cardiomyopathy.'
    },
    myl2Actionability: {
      title: 'Familial hypertrophic cardiomyopathy: adult actionability summary report AC056',
      label: 'ClinGen Actionability · AC056 v3.0.0',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC056',
      type: 'Curated actionability report · literature search March 2026',
      note: 'Strong actionability for MYL2 and the other HCM genes, scored for the condition, not per gene. Penetrance 11% in 1,397 incidentally identified sarcomere variant carriers, mean age 56 years; UK Biobank carriers had recorded cardiac arrest in 0.4% and HCM in 2%; most genotype-positive phenotype-negative carriers have a benign course; no gene-specific management notes for MYL2.'
    },
    myl2ClinGen: {
      title: 'MYL2 gene curation summary',
      label: 'ClinGen · MYL2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:7583',
      type: 'Curated gene resource',
      note: 'Gene-disease validity classifications read from the live ClinGen download (file dated October 23, 2026) and gene page.'
    },
    myl2Topriceanu: {
      title: 'Meta-analysis of penetrance and systematic review on transition to disease in genetic hypertrophic cardiomyopathy',
      label: 'Topriceanu et al. · Circulation 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10775968/',
      type: 'Systematic review and meta-analysis',
      note: 'Penetrance in genotype-positive relatives of HCM families 57% (95% CI 52–63%), mean age at diagnosis 38 years; MYL3 about 32% (fewer than 50 carriers); MYL2 about 65% (Discussion) and MYBPC3, MYH7, TNNT2, TNNI3, MYL2, and TPM1 roughly 50–65%; citing Claes, 36% in MYL2 carriers without added risk factors, none significantly different from MYBPC3; ACTC1 not reported in the text. Population carriers about 11% at mean age 56 years. Gene-level figures appear in an image forest plot not read in detail.'
    },
    myl2Lorenzini: {
      title: 'Penetrance of hypertrophic cardiomyopathy in sarcomere protein mutation carriers',
      label: 'Lorenzini et al. · J Am Coll Cardiol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7397507/',
      type: 'Family-screening cohort',
      note: '285 carriers with a normal first screen, median follow-up 8.0 years: 46% (95% CI 38–54%) developed HCM by 15 years; male sex HR 2.91; abnormal ECG HR 4.02; 16 of 50 diagnosed on CMR but not echocardiography; no deaths or aborted SCD before HCM onset. Included 9 TPM1, 6 MYL2, and 1 ACTC1 carriers.'
    },
    myl2McGurk: {
      title: 'The penetrance of rare variants in cardiomyopathy-associated genes: a cross-sectional approach to estimating penetrance for secondary findings',
      label: 'McGurk et al. · Am J Hum Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10502871/',
      type: 'Case-population penetrance study',
      note: 'Aggregate penetrance by late adulthood: 23% for pathogenic and 7% for likely pathogenic HCM-gene variants; higher in males. No gene-level estimate for MYL2, MYL3, ACTC1, or TPM1 in the main text.'
    },
    myl2Atlas: {
      title: 'Reassessment of Mendelian gene pathogenicity using 7,855 cardiomyopathy cases and 60,706 reference samples: MYL2 in the Atlas of Cardiac Genetic Variation',
      label: 'Walsh et al. · Genet Med 2017 · Atlas',
      url: 'https://www.cardiodb.org/acgv/acgv_gene_disease.php?gene=MYL2&icc=HCM',
      type: 'Case-reference burden analysis',
      note: 'Atlas gene page read. HCM: 4,185 cases, OR 6.27 (95% CI 4.33–8.96), etiological fraction 0.84; truncating OR 3.10 (0.57–11.11), not significant. DCM: 543 cases, 0.18% versus 0.18% in ExAC, no excess.'
    },
    myl2Share: {
      title: 'Genotype and lifetime burden of disease in hypertrophic cardiomyopathy: insights from the Sarcomeric Human Cardiomyopathy Registry (SHaRe)',
      label: 'Ho et al. · Circulation 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6170149/',
      type: 'International HCM registry',
      note: 'Abstract read. 4,591 patients; median age at diagnosis 45.8 years; P/LP sarcomere variants carried about twice the risk of adverse outcomes of no variant; heart failure and atrial fibrillation dominate lifetime burden.'
    },
    myl2ThinShare: {
      title: 'Clinical characteristics and outcomes of hypertrophic cardiomyopathy associated with thin filament variants: insights from the SHaRe registry',
      label: 'Argirò et al. · Circ Genom Precis Med 2026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/42779549/',
      type: 'International HCM registry',
      note: 'Abstract read through Europe PMC. 488 thin-filament (TNNT2, TNNI3, ACTC1, TPM1, TNNC1) versus 3,494 thick-filament (MYH7, MYBPC3, MYL2, MYL3) patients: thin filament HR 1.48 (95% CI 1.09–2.01) for ventricular arrhythmias, 2.02 (1.33–3.06) for cardiac arrest, 2.18 (1.3–3.65) for transplant or LVAD. No separate ACTC1 or TPM1 estimate in the abstract.'
    },
    myl2Coppini: {
      title: 'Clinical phenotype and outcome of hypertrophic cardiomyopathy associated with thin-filament gene mutations',
      label: 'Coppini et al. · J Am Coll Cardiol 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4270453/',
      type: 'Multicenter cohort',
      note: '80 thin-filament versus 150 thick-filament adults (thick group included 10 MYL2 carriers): wall thickness, obstruction, and LV dysfunction by filament group; malignant arrhythmias similar.'
    },
    myl2Claes: {
      title: 'Hypertrophic remodelling in cardiac regulatory myosin light chain (MYL2) founder mutation carriers',
      label: 'Claes et al. · Eur Heart J 2016',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26497160/',
      type: 'Founder-variant family series',
      note: 'Abstract read through Europe PMC. 38 carriers of p.Glu22Lys in 14 families: low penetrance alone; HCM in 89% with an added risk factor (p = 0.0005), mostly hypertension.'
    },
    myl2Weterman: {
      title: 'Recessive MYL2 mutations cause infantile type I muscle fibre disease and cardiomyopathy',
      label: 'Weterman et al. · Brain 2013',
      url: 'https://pubmed.ncbi.nlm.nih.gov/23365102/',
      type: 'Family linkage study',
      note: 'Abstract read through Europe PMC. Homozygous or compound heterozygous last-exon MYL2 variants caused a lethal infantile cardioskeletal myopathy; heterozygous parents had no cardiomyopathy.'
    },
    myl2Manivannan: {
      title: 'Novel frameshift variant in MYL2 reveals molecular differences between dominant and recessive forms of hypertrophic cardiomyopathy',
      label: 'Manivannan et al. · PLoS Genet 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7274480/',
      type: 'Family report with functional studies',
      note: 'Abstract read. Homozygous p.Pro144Argfs*57 caused infantile HCM and death before 1 year; heterozygous parents unaffected; supports recessive inheritance for MYL2 loss-of-function variants in infantile HCM.'
    },
    myl2Uddin: {
      title: 'Fatal infantile cardiomyopathy associated with a homozygous MYL2 c.413T>A (p.Met138Lys) variant',
      label: 'Uddin et al. · Genes 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13115972/',
      type: 'Case report',
      note: 'Abstract read. Homozygous missense variant; hypotonia, heart failure at about 10 months, death at 12 months; heterozygous parents.'
    }
  }
};
