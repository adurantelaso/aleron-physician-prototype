// ACTC1 record for the Aleron genetic reference (163-gene panel). Heterozygous page.
// Generated from a shared HCM template; gene-specific rows, details, and sources differ.
export default {
  symbol: 'ACTC1',
  meta: {
    full: 'Actin alpha cardiac muscle 1',
    sub: 'Hypertrophic cardiomyopathy',
    tags: 'HCM hypertrophic cardiomyopathy apical HCM dilated cardiomyopathy DCM left ventricular noncompaction LVNC atrial septal defect sarcomere thin filament cardiac actin sudden cardiac death'
  },
  genotype: 'Heterozygous',
  summary: 'ACTC1 variants can cause hypertrophic cardiomyopathy, often apical; some cause dilated cardiomyopathy, left ventricular noncompaction, or atrial septal defect, sometimes within one family. ACTC1 causes about 0.5% of HCM, and gene-specific penetrance is unmeasured.',
  table: {
    caption: 'Cardiomyopathy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'family', label: 'Penetrance, family studies (%)' },
      { key: 'unselected', label: 'Penetrance, unselected carriers (%)' },
      { key: 'odds', label: 'Odds ratio (OR)' }
    ],
    rows: [
      {
        id: 'hcm',
        name: 'Hypertrophic cardiomyopathy',
        women: { family: 'Not established', unselected: 'Not established', odds: '8.15' },
        men: { family: 'Not established', unselected: 'Not established', odds: '8.15' }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { family: 'Not established', unselected: 'Not established', odds: '7.02' },
        men: { family: 'Not established', unselected: 'Not established', odds: '7.02' }
      },
      {
        id: 'lvnc',
        name: 'Left ventricular noncompaction',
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
        id: 'asd',
        name: 'Atrial septal defect',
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
    note: 'OR: rare variants in referred patients versus population references; it measures enrichment, not a carrier’s chance of disease. All rows pool both sexes. † Limited or preliminary.'
  },
  riskDetails: {
    notes: [
      'ORs compare rare protein-altering variants (population frequency below 0.01%) in two diagnostic labs’ cardiomyopathy cohorts with ExAC, not limited to curated pathogenic variants.'
    ],
    sections: [
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Family studies',
            text: 'Not established; a 2024 meta-analysis gives no ACTC1 estimate. A UK family-screening cohort included one ACTC1 carrier, who developed HCM during follow-up; no gene-level estimate is possible from one person. p.Glu101Lys, five Spanish families: 43 carriers had cardiomyopathy (22 apical HCM, 23 LVNC, 1 restrictive); absent from 48 unaffected relatives; one variant in families selected for disease.'
          },
          {
            label: 'Sarcomere genes pooled',
            text: 'In HCM families, 57% (95% CI 52–63%) of genotype-positive relatives had HCM; after a normal first screen, 46% (38–54%) developed it within 15 years, men more often (58% versus 33%). Carriers without a family history: about 11% at mean age 56 years; late-adult penetrance 23% for pathogenic and 7% for likely pathogenic variants.'
          },
          {
            label: 'Odds ratio',
            text: 'OR 8.15 (95% CI 4.60–14.11), 4,185 HCM cases versus ExAC (0.53% versus 0.06%); etiological fraction 0.88 (0.78–0.93). All 22 variants missense or in-frame; no truncating variant in HCM cases.'
          }
        ],
        sources: [
          'actc1Topriceanu',
          'actc1Lorenzini',
          'actc1Monserrat',
          'actc1Actionability',
          'actc1McGurk',
          'actc1Atlas'
        ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'ClinGen moderate (March 2026). Sexes pooled: OR 7.02 (95% CI 2.76–17.86), 1,103 DCM cases versus ExAC (0.45% versus 0.06%), 5 variants from one lab; etiological fraction 0.86. Enriched in a separate analysis (0.47% versus 0.07%, p = 0.019), only in a diagnostic referral cohort and not in unselected outpatients; 5 of 6 DCM carriers were children. Penetrance not established. p.Gly247Asp (one 78-member family): atrial septal defect in all 15 carriers, later heart failure from DCM.'
          },
          {
            label: 'Men',
            text: 'ClinGen moderate (March 2026). Sexes pooled: OR 7.02 (95% CI 2.76–17.86), 1,103 DCM cases versus ExAC (0.45% versus 0.06%), 5 variants from one lab; etiological fraction 0.86. Enriched in a separate analysis (0.47% versus 0.07%, p = 0.019), only in a diagnostic referral cohort and not in unselected outpatients; 5 of 6 DCM carriers were children. Penetrance not established. p.Gly247Asp (one 78-member family): atrial septal defect in all 15 carriers, later heart failure from DCM.'
          }
        ],
        sources: [ 'actc1ClinGen', 'actc1Atlas', 'actc1Mazzarotto', 'actc1Frank' ]
      },
      {
        title: 'Left ventricular noncompaction',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established; no standalone ClinGen curation. ACTC1 accounts for an estimated 1–5% of genetic LVNC. In p.Glu101Lys families, LVNC and apical HCM overlapped, with one transplant, one heart failure death, and five premature sudden deaths.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established; no standalone ClinGen curation. ACTC1 accounts for an estimated 1–5% of genetic LVNC. In p.Glu101Lys families, LVNC and apical HCM overlapped, with one transplant, one heart failure death, and five premature sudden deaths.'
          }
        ],
        sources: [ 'actc1Hrs', 'actc1Monserrat', 'actc1ClinGen' ]
      },
      {
        title: 'Atrial septal defect',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established as a rate. p.Glu101Lys: septal defects (8 atrial, 1 ventricular) in 9 carriers across 4 families, none in non-carriers (p = 0.003). p.Gly247Asp: atrial septal defect in every carrier of one family. Some variants also cause skeletal and facial features.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established as a rate. p.Glu101Lys: septal defects (8 atrial, 1 ventricular) in 9 carriers across 4 families, none in non-carriers (p = 0.003). p.Gly247Asp: atrial septal defect in every carrier of one family. Some variants also cause skeletal and facial features.'
          }
        ],
        sources: [ 'actc1Monserrat', 'actc1Frank', 'actc1Zarate' ]
      },
      {
        title: 'Sudden cardiac death or cardiac arrest',
        rows: [
          {
            label: 'Before cardiomyopathy appears',
            text: 'Not established for ACTC1; rare overall. No arrhythmic events in 126 phenotype-negative carriers, including athletes (prospective registry); no deaths or aborted arrests before HCM onset in a UK family cohort.'
          },
          {
            label: 'Once HCM is present',
            text: 'No ACTC1-specific rate. Thin-filament HCM (TNNT2, TNNI3, ACTC1, TPM1, TNNC1; 488 patients) versus thick-filament: cardiac arrest HR 2.02 (95% CI 1.33–3.06), ventricular arrhythmias HR 1.48 (1.09–2.01). In 80 thin-filament adults, malignant arrhythmias were similar (14% versus 11%, p = 0.593) but heart failure progressed faster.'
          }
        ],
        sources: [ 'actc1AhaFamily', 'actc1Lorenzini', 'actc1ThinShare', 'actc1Coppini', 'actc1Monserrat' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run carrier surveillance and activity advice here; refer once cardiomyopathy appears.',
      summary: 'The cardiomyopathy center owns diagnosis, sudden death risk, treatment, and devices.',
      steps: [
        {
          title: 'Confirm the variant’s condition',
          decision: 'Ask genetics which condition the variant is classified for before starting the HCM pathway.',
          actions: [
            [
              'At result',
              'Ask what is known about this variant and the family phenotype (HCM, DCM, LV noncompaction, atrial septal defect, or syndromic) so imaging looks for the right pattern.',
              [ 'actc1Monserrat', 'actc1Frank', 'actc1Zarate', 'actc1ClinGen' ]
            ],
            [
              'Every few years, or before testing a relative',
              'Recheck the classification; a downgrade to uncertain significance returns relatives to clinical screening (class 1). A variant of uncertain significance does not start this pathway.',
              [ 'actc1AhaFamily', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'Record maximal LV wall thickness in mm, LV end-diastolic size, and LVEF in %.',
          actions: [
            [
              'At result',
              'Ask about exertional chest pain, breathlessness, palpitations, and syncope; take a 3-generation history of HCM, heart failure, transplant, and sudden death at age 50 years or younger (class 1).',
              [ 'actc1AhaFamily', 'actc1AhaScd' ]
            ],
            [
              'At result',
              '12-lead ECG and transthoracic echocardiogram (class 1), including LV dimensions and LVEF, since ACTC1 also causes DCM.',
              [ 'actc1AhaFamily', 'actc1Hfsa' ]
            ],
            [
              'Echocardiogram inconclusive or borderline',
              'Cardiac MRI (class 1). ESC 2023, as reported in a 2024 commentary, favors contrast MRI for all genotype-positive relatives (class IIa). In one family cohort, 16 of 50 carriers who developed HCM met criteria on MRI but not echocardiography.',
              [ 'actc1AhaCare', 'actc1EscComment', 'actc1Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Schedule phenotype-negative surveillance',
          decision: 'Surveillance for onset, not treatment.',
          actions: [
            [
              'Adult with a normal baseline',
              'Clinical review, ECG, and echocardiogram every 3–5 years, sooner with new symptoms (class 1). Most continue to about age 50 years; disease can appear later.',
              [ 'actc1AhaFamily' ]
            ],
            [
              'Child or adolescent',
              'Pediatric cardiology: ECG and echocardiogram every 1–2 years from when the variant is known in the family (class 1).',
              [ 'actc1AhaFamily' ]
            ],
            [
              'Family phenotype is DCM',
              'ECG and echocardiogram every 2–3 years from age 20 to 50 years, then every 5 years (HFSA 2018).',
              [ 'actc1Hfsa' ]
            ],
            [
              'Early sudden death or severe course in the family',
              'Shorten the interval with the cardiomyopathy center. ESC 2023, as reported in a 2024 commentary: continue beyond age 50 years when more than one relative is affected (class IIa).',
              [ 'actc1AhaFamily', 'actc1EscComment' ]
            ],
            [ 'Phenotype-negative', 'No preventive drug therapy outside trials.', [ 'actc1AhaFamily' ] ]
          ]
        },
        {
          title: 'Give activity advice',
          decision: 'Advice depends on whether cardiomyopathy is present.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sports of any intensity are reasonable (class 2a). No routine Holter or exercise testing unless family history suggests high SCD risk, or for precompetitive screening every 1–2 years. No ICD for primary prevention or to permit sports (class 3).',
              [ 'actc1AhaFamily', 'actc1AhaCare' ]
            ],
            [
              'HCM present',
              'Encourage mild to moderate exercise (class 1). Vigorous recreation (class 2a) or competition (class 2b) after annual expert evaluation and shared decision; universal restriction is not indicated (class 3).',
              [ 'actc1AhaCare' ]
            ]
          ]
        },
        {
          title: 'Refer once a phenotype appears',
          decision: 'Carry the center’s plan forward here.',
          actions: [
            [
              'LV wall 13 mm or more in an adult, or Z-score above 2 in a child',
              'Refer to an HCM center; in a carrier this can establish HCM. The center confirms it, assesses outflow obstruction, and starts treatment.',
              [ 'actc1AhaCare' ]
            ],
            [
              'HCM diagnosed',
              'SCD risk assessment at diagnosis and every 1–2 years (class 1): prior arrest or sustained VT, arrhythmic syncope, HCM sudden death in a close relative aged 50 years or younger, maximal wall thickness, LVEF, apical aneurysm, and NSVT on 24–48 hour ambulatory ECG every 1–2 years. CMR with late gadolinium enhancement when the ICD decision is uncertain (class 1); 5-year risk estimate from age 16 years (class 2a).',
              [ 'actc1AhaScd' ]
            ],
            [
              'One or more major risk factors',
              'ICD is reasonable (class 2a): HCM sudden death in a close relative aged 50 years or younger, maximal wall thickness 30 mm or more, recent arrhythmic syncope, apical aneurysm, or LVEF below 50%. The gene result alone does not decide an ICD.',
              [ 'actc1AhaScd', 'actc1AhaFamily' ]
            ],
            [
              'Thin-filament HCM',
              'Tell the HCM team the gene: thin-filament HCM carried more cardiac arrest (HR 2.02) and transplant or LVAD (HR 2.18), often with milder hypertrophy. No guideline adjusts ICD thresholds by gene.',
              [ 'actc1ThinShare', 'actc1Coppini' ]
            ],
            [
              'LVEF below 50%',
              'Guideline-directed therapy for HFrEF; test for other causes such as coronary disease (class 1).',
              [ 'actc1AhaCare' ]
            ],
            [
              'LV dilation with reduced LVEF',
              'Refer to heart failure cardiology; DCM ICD criteria apply. ACTC1 is not among the ESC 2023 high-risk DCM genotypes (LMNA, FLNC, RBM20, PLN, DSP, TMEM43; as reported in a 2024 commentary) for genotype-based ICD above LVEF 35%.',
              [ 'actc1EscComment' ]
            ],
            [
              'Prescribed mavacamten and able to become pregnant',
              'Mavacamten is teratogenic; confirm contraception and any pregnancy plans with the HCM team.',
              [ 'actc1AccPoints' ]
            ],
            [
              'Cardiovascular genetics',
              'Pre- and post-test genetic counseling (class 1).',
              [ 'actc1AhaFamily' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Syncope, exertional chest pain, or new breathlessness',
              'Prompt cardiology review with ECG and echocardiogram; repeat imaging is recommended with any change in clinical status (class 1).',
              [ 'actc1AhaCare' ]
            ],
            [
              'Palpitations or lightheadedness',
              'ECG and an earlier echocardiogram; with HCM, ambulatory monitoring beyond 24 hours or an event recorder (class 1).',
              [ 'actc1AhaScd' ]
            ],
            [ 'Cardiac arrest or sustained VT', 'Emergency care; ICD afterward (class 1).', [ 'actc1AhaScd' ] ],
            [
              'Planning pregnancy',
              'Preconception genetic counseling (class 1): 50% transmission; preimplantation and prenatal testing are options. With cardiomyopathy, plan with cardiology and obstetrics.',
              [ 'actc1AhaFamily' ]
            ],
            [
              'First-degree relatives',
              'Offer familial variant testing with ECG and echocardiogram screening (class 1). Test children from age 10–12 years, earlier with early-onset family disease. Relatives who test negative stop screening.',
              [ 'actc1AhaFamily', 'actc1Hrs' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run carrier surveillance and activity advice here; refer once cardiomyopathy appears.',
      summary: 'The cardiomyopathy center owns diagnosis, sudden death risk, treatment, and devices.',
      steps: [
        {
          title: 'Confirm the variant’s condition',
          decision: 'Ask genetics which condition the variant is classified for before starting the HCM pathway.',
          actions: [
            [
              'At result',
              'Ask what is known about this variant and the family phenotype (HCM, DCM, LV noncompaction, atrial septal defect, or syndromic) so imaging looks for the right pattern.',
              [ 'actc1Monserrat', 'actc1Frank', 'actc1Zarate', 'actc1ClinGen' ]
            ],
            [
              'Every few years, or before testing a relative',
              'Recheck the classification; a downgrade to uncertain significance returns relatives to clinical screening (class 1). A variant of uncertain significance does not start this pathway.',
              [ 'actc1AhaFamily', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'Record maximal LV wall thickness in mm, LV end-diastolic size, and LVEF in %.',
          actions: [
            [
              'At result',
              'Ask about exertional chest pain, breathlessness, palpitations, and syncope; take a 3-generation history of HCM, heart failure, transplant, and sudden death at age 50 years or younger (class 1).',
              [ 'actc1AhaFamily', 'actc1AhaScd' ]
            ],
            [
              'At result',
              '12-lead ECG and transthoracic echocardiogram (class 1), including LV dimensions and LVEF, since ACTC1 also causes DCM.',
              [ 'actc1AhaFamily', 'actc1Hfsa' ]
            ],
            [
              'Echocardiogram inconclusive or borderline',
              'Cardiac MRI (class 1). ESC 2023, as reported in a 2024 commentary, favors contrast MRI for all genotype-positive relatives (class IIa). In one family cohort, 16 of 50 carriers who developed HCM met criteria on MRI but not echocardiography.',
              [ 'actc1AhaCare', 'actc1EscComment', 'actc1Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Schedule phenotype-negative surveillance',
          decision: 'Surveillance for onset, not treatment.',
          actions: [
            [
              'Adult with a normal baseline',
              'Clinical review, ECG, and echocardiogram every 3–5 years, sooner with new symptoms (class 1). Most continue to about age 50 years; disease can appear later.',
              [ 'actc1AhaFamily' ]
            ],
            [
              'Child or adolescent',
              'Pediatric cardiology: ECG and echocardiogram every 1–2 years from when the variant is known in the family (class 1).',
              [ 'actc1AhaFamily' ]
            ],
            [
              'Family phenotype is DCM',
              'ECG and echocardiogram every 2–3 years from age 20 to 50 years, then every 5 years (HFSA 2018).',
              [ 'actc1Hfsa' ]
            ],
            [
              'Early sudden death or severe course in the family',
              'Shorten the interval with the cardiomyopathy center. ESC 2023, as reported in a 2024 commentary: continue beyond age 50 years when more than one relative is affected (class IIa).',
              [ 'actc1AhaFamily', 'actc1EscComment' ]
            ],
            [ 'Phenotype-negative', 'No preventive drug therapy outside trials.', [ 'actc1AhaFamily' ] ]
          ]
        },
        {
          title: 'Give activity advice',
          decision: 'Advice depends on whether cardiomyopathy is present.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sports of any intensity are reasonable (class 2a). No routine Holter or exercise testing unless family history suggests high SCD risk, or for precompetitive screening every 1–2 years. No ICD for primary prevention or to permit sports (class 3).',
              [ 'actc1AhaFamily', 'actc1AhaCare' ]
            ],
            [
              'HCM present',
              'Encourage mild to moderate exercise (class 1). Vigorous recreation (class 2a) or competition (class 2b) after annual expert evaluation and shared decision; universal restriction is not indicated (class 3).',
              [ 'actc1AhaCare' ]
            ]
          ]
        },
        {
          title: 'Refer once a phenotype appears',
          decision: 'Carry the center’s plan forward here.',
          actions: [
            [
              'LV wall 13 mm or more in an adult, or Z-score above 2 in a child',
              'Refer to an HCM center; in a carrier this can establish HCM. The center confirms it, assesses outflow obstruction, and starts treatment.',
              [ 'actc1AhaCare' ]
            ],
            [
              'HCM diagnosed',
              'SCD risk assessment at diagnosis and every 1–2 years (class 1): prior arrest or sustained VT, arrhythmic syncope, HCM sudden death in a close relative aged 50 years or younger, maximal wall thickness, LVEF, apical aneurysm, and NSVT on 24–48 hour ambulatory ECG every 1–2 years. CMR with late gadolinium enhancement when the ICD decision is uncertain (class 1); 5-year risk estimate from age 16 years (class 2a).',
              [ 'actc1AhaScd' ]
            ],
            [
              'One or more major risk factors',
              'ICD is reasonable (class 2a): HCM sudden death in a close relative aged 50 years or younger, maximal wall thickness 30 mm or more, recent arrhythmic syncope, apical aneurysm, or LVEF below 50%. The gene result alone does not decide an ICD.',
              [ 'actc1AhaScd', 'actc1AhaFamily' ]
            ],
            [
              'Thin-filament HCM',
              'Tell the HCM team the gene: thin-filament HCM carried more cardiac arrest (HR 2.02) and transplant or LVAD (HR 2.18), often with milder hypertrophy. No guideline adjusts ICD thresholds by gene.',
              [ 'actc1ThinShare', 'actc1Coppini' ]
            ],
            [
              'LVEF below 50%',
              'Guideline-directed therapy for HFrEF; test for other causes such as coronary disease (class 1).',
              [ 'actc1AhaCare' ]
            ],
            [
              'LV dilation with reduced LVEF',
              'Refer to heart failure cardiology; DCM ICD criteria apply. ACTC1 is not among the ESC 2023 high-risk DCM genotypes (LMNA, FLNC, RBM20, PLN, DSP, TMEM43; as reported in a 2024 commentary) for genotype-based ICD above LVEF 35%.',
              [ 'actc1EscComment' ]
            ],
            [
              'Cardiovascular genetics',
              'Pre- and post-test genetic counseling (class 1).',
              [ 'actc1AhaFamily' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Syncope, exertional chest pain, or new breathlessness',
              'Prompt cardiology review with ECG and echocardiogram; repeat imaging is recommended with any change in clinical status (class 1).',
              [ 'actc1AhaCare' ]
            ],
            [
              'Palpitations or lightheadedness',
              'ECG and an earlier echocardiogram; with HCM, ambulatory monitoring beyond 24 hours or an event recorder (class 1).',
              [ 'actc1AhaScd' ]
            ],
            [ 'Cardiac arrest or sustained VT', 'Emergency care; ICD afterward (class 1).', [ 'actc1AhaScd' ] ],
            [
              'Planning a pregnancy with a partner',
              'Preconception genetic counseling (class 1): 50% transmission; preimplantation and prenatal testing are options.',
              [ 'actc1AhaFamily' ]
            ],
            [
              'First-degree relatives',
              'Offer familial variant testing with ECG and echocardiogram screening (class 1). Test children from age 10–12 years, earlier with early-onset family disease. Relatives who test negative stop screening.',
              [ 'actc1AhaFamily', 'actc1Hrs' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Atrial septal defect and LV noncompaction have no separate adult schedule; the baseline echocardiogram looks for both, and noncompaction follows any associated cardiomyopathy.',
    sources: [ 'actc1Hfsa', 'actc1Monserrat' ]
  },
  otherGuidance: {
    title: 'Other ACTC1-related care',
    items: [
      {
        name: 'Dilated cardiomyopathy',
        text: 'Monitor carriers with septal defects for later DCM; in the p.Gly247Asp family, heart failure followed congenital atrial septal defect late in life.',
        sources: [ 'actc1EscComment', 'actc1Frank' ]
      },
      {
        name: 'Left ventricular noncompaction',
        text: 'In ACTC1 carriers, prominent trabeculation is on the apical HCM spectrum. Manage by the associated cardiomyopathy and LV function.',
        sources: [ 'actc1Monserrat', 'actc1Hfsa', 'actc1Hrs' ]
      },
      {
        name: 'Atrial septal defect',
        text: 'Refer to congenital cardiology as usual; cardiomyopathy surveillance continues.',
        sources: [ 'actc1Frank', 'actc1Monserrat' ]
      }
    ]
  },
  closingNote: 'Once HCM is diagnosed, follow the center’s schedule: echocardiogram, ECG, ambulatory ECG, and SCD risk review every 1–2 years.',
  details: [
    {
      title: 'Severity',
      text: 'Most phenotype-negative carriers appear to have a benign course. Thin-filament HCM (cohort including 6 ACTC1 patients) versus thick-filament: maximal wall thickness 18 mm versus 24 mm, LV dysfunction 4.3% versus 1.9% per year, NYHA class III–IV 20% versus 10%. P/LP sarcomere variants: about twice the adverse-outcome risk of no variant.',
      sources: [ 'actc1Actionability', 'actc1Coppini', 'actc1Share' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for HCM (June 2021), moderate for DCM 1R (March 2026), no known relationship for ARVC (2019); no standalone curation for LVNC or atrial septal defect. AHA 2024: strong-evidence HCM gene; 2022 consensus: moderate-evidence DCM gene. ClinGen adult actionability for HCM: strong.',
      sources: [ 'actc1ClinGen', 'actc1AhaFamily', 'actc1Hrs', 'actc1Actionability' ]
    },
    {
      title: 'Treatment if HCM develops',
      text: 'Beta-blockers first line for obstructive symptoms, then nondihydropyridine calcium channel blockers; persistent symptoms may need a cardiac myosin inhibitor, disopyramide, or septal reduction at an experienced center. Anticoagulate clinical atrial fibrillation regardless of CHA2DS2-VASc score. Mavacamten is teratogenic.',
      sources: [ 'actc1AccPoints', 'actc1AhaCare' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No recessive ACTC1 cardiomyopathy or separate pathway is established. Carriers of more than one P/LP variant, including a second sarcomere variant, may have more severe disease. Refer to clinical genetics and a cardiomyopathy center; apply at least the plan above.',
    sources: [ 'actc1AhaFamily', 'actc1ClinGen' ]
  },
  notes: [
    'The surveillance, sports, ICD, and family guidance follow the 2024 AHA/ACC multisociety HCM guideline, read in full in a publicly hosted copy with class and level recorded. The DCM schedule follows the HFSA 2018 guideline, read in full. The 2023 ESC cardiomyopathy guideline was behind a bot check; its points come from a published commentary, and the plan attributes each ESC class to that commentary. A later attempt to verify the classes in the publisher full text failed because the recommendation tables render as images. The GeneReviews nonsyndromic HCM overview could not be read (NCBI bot check; its Europe PMC record holds only the chapter’s purpose), so nothing here depends on it.',
    'International guidance differs mainly in emphasis: ESC 2023 favors contrast MRI for genotype-positive relatives and longer follow-up when several relatives are affected, and gives genotype-specific ICD rules in DCM only for higher-risk genes, which do not include ACTC1.',
    'No ACTC1-specific penetrance has been published; the family series describe single variants in families selected for disease and overstate what an unselected result predicts. Pooled sarcomere-gene figures appear only in the details and are not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'actc1AhaFamily', 'actc1Hfsa', 'actc1EscComment', 'actc1Monserrat' ],
  sources: {
    actc1AhaFamily: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy: genetics, family screening, and genotype-positive phenotype-negative individuals',
      label: 'Ommen et al. · Circulation 2024 · Sections 6.8–6.9',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read in full in a publicly hosted copy of the online version; the publisher page returned an access error. Names TPM1, MYL2, MYL3, and ACTC1 among the 8 strong-evidence HCM genes. Family history (1, B-NR); cascade testing and ECG plus echocardiogram for first-degree relatives (1, B-NR); genetic counseling (1, B-NR); periodic variant reevaluation (1, B-NR); preconception and prenatal counseling (1, B-NR); genetic result for SCD risk uncertain (2b, B-NR); no screening of genotype-negative relatives (3: no benefit). Genotype-positive phenotype-negative: ECG and imaging every 1–2 years in children and adolescents and every 3–5 years in adults (1, B-NR), competitive sports reasonable (2a, B-NR), no primary-prevention ICD (3: no benefit, B-NR); supportive text on screening to about age 50 years, no preemptive drug therapy, and 126 such individuals without arrhythmic events. Table 7 intervals. Wall thickness of 13–14 mm can be diagnostic in a variant carrier.'
    },
    actc1AhaScd: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy: heart rhythm assessment, SCD risk, and ICD',
      label: 'Ommen et al. · Circulation 2024 · Sections 6.5, 7',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read in full in a publicly hosted copy. ECG and 24–48 hour ambulatory ECG at diagnosis and every 1–2 years (1, B-NR); extended monitoring for palpitations or lightheadedness (1, B-NR); systematic SCD risk assessment at diagnosis and every 1–2 years (1, B-NR); CMR when the ICD decision is uncertain (1, B-NR); 5-year risk estimate from age 16 years (2a, B-NR); ICD after cardiac arrest or sustained VT (1, B-NR); ICD reasonable with 1 or more major risk factors (2a, B-NR); repeat CMR every 3–5 years may be considered (2b, C-EO).'
    },
    actc1AhaCare: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy: diagnosis, imaging, heart failure, and exercise',
      label: 'Ommen et al. · Circulation 2024 · Sections 5, 6, 9, 10',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read in full in a publicly hosted copy. Adult diagnosis at 15 mm or more, or 13–14 mm in a variant carrier; child threshold Z-score above 2 with a positive genetic test. TTE at evaluation and with any change in status (1, B-NR); CMR when echocardiography is inconclusive (1, B-NR); GDMT for LVEF below 50% and testing for other causes (1, C-LD). Exercise: mild to moderate exercise beneficial (1, B-R); vigorous activity reasonable after annual expert review (2a); competitive sports may be considered (2b); universal restriction not indicated (3: no benefit); no ICD solely for sports (3: harm).'
    },
    actc1AccPoints: {
      title: '2024 AHA/ACC/multisociety hypertrophic cardiomyopathy guideline: key points',
      label: 'ACC · Key points 2024',
      url: 'https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/05/06/15/12/2024-hypertrophic-cardiomyopathy-gl',
      type: 'Guideline summary',
      note: 'Beta-blockers first line for obstructive symptoms, then nondihydropyridine calcium channel blockers, then myosin inhibitors, disopyramide, or septal reduction at experienced centers; anticoagulation for clinical AF regardless of CHA2DS2-VASc; mavacamten is teratogenic.'
    },
    actc1EscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · 2024 commentary on ESC 2023',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'The ESC 2023 full text (Arbelo et al., Eur Heart J 2023;44:3503) sat behind a bot check and was not read; these points are secondhand. CMR in genotype-positive phenotype-negative relatives for early detection (IIa, B); family follow-up to age 50 years in sporadic disease (I, B) and long term when more than one relative is affected (IIa, C); exercise at low to moderate intensity for all (I, C); HCM risk calculators (I, B); high-risk DCM genotypes LMNA, FLNC, RBM20, PLN, DSP, TMEM43, with genotype-based ICD decisions above LVEF 35% (IIa, B).'
    },
    actc1Hrs: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Heart Rhythm 2022',
      url: 'https://doi.org/10.1016/j.hrthm.2022.03.1225',
      type: 'International expert consensus',
      note: 'Accepted manuscript read in full (St George’s repository). First-tier HCM genes with definitive or strong evidence include TPM1, MYL2, MYL3, and ACTC1; ACTC1 and TPM1 are moderate-evidence DCM genes (TPM1 about 1–2% and ACTC1 under 1% of DCM); ACTC1 accounts for 1–5% of LVNC and TPM1 is not listed among LVNC genes; predictive testing of children recommended from 10–12 years and may be considered earlier with early-onset family disease; no cascade testing without a P/LP variant.'
    },
    actc1Hfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'Hershberger et al. · J Card Fail 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Screening intervals for at-risk relatives: DCM every 2–3 years at 20–50 years and every 5 years after 50 years; HCM every 5 years from 20 years; yearly in early childhood. Screening by history, examination, ECG, and echocardiography, with CMR if echo is inadequate (Level A). Cascade testing for P/LP variants (Level A). No separate family screening for isolated LVNC; LVNC with another cardiomyopathy follows that cardiomyopathy.'
    },
    actc1Actionability: {
      title: 'Familial hypertrophic cardiomyopathy: adult actionability summary report AC056',
      label: 'ClinGen Actionability · AC056 v3.0.0',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC056',
      type: 'Curated actionability report · literature search March 2026',
      note: 'Strong actionability for ACTC1 and the other HCM genes, scored for the condition, not per gene. Penetrance 11% in 1,397 incidentally identified sarcomere variant carriers, mean age 56 years; UK Biobank carriers had recorded cardiac arrest in 0.4% and HCM in 2%; most genotype-positive phenotype-negative carriers have a benign course; no gene-specific management notes for ACTC1.'
    },
    actc1ClinGen: {
      title: 'ACTC1 gene curation summary',
      label: 'ClinGen · ACTC1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:143',
      type: 'Curated gene resource',
      note: 'Gene-disease validity classifications read from the live ClinGen download (file dated October 23, 2026) and gene page.'
    },
    actc1Topriceanu: {
      title: 'Meta-analysis of penetrance and systematic review on transition to disease in genetic hypertrophic cardiomyopathy',
      label: 'Topriceanu et al. · Circulation 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10775968/',
      type: 'Systematic review and meta-analysis',
      note: 'Penetrance in genotype-positive relatives of HCM families 57% (95% CI 52–63%), mean age at diagnosis 38 years; MYL3 about 32% (fewer than 50 carriers); MYL2 about 65% and TNNI3, MYL2, and TPM1 roughly 50–65%, none significantly different from MYBPC3; ACTC1 not reported in the text. Population carriers about 11% at mean age 56 years. Gene-level figures appear in an image forest plot not read in detail.'
    },
    actc1Lorenzini: {
      title: 'Penetrance of hypertrophic cardiomyopathy in sarcomere protein mutation carriers',
      label: 'Lorenzini et al. · J Am Coll Cardiol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7397507/',
      type: 'Family-screening cohort',
      note: '285 carriers with a normal first screen, median follow-up 8.0 years: 46% (95% CI 38–54%) developed HCM by 15 years; male sex HR 2.91; abnormal ECG HR 4.02; 16 of 50 diagnosed on CMR but not echocardiography; no deaths or aborted SCD before HCM onset. Included 9 TPM1, 6 MYL2, and 1 ACTC1 carriers; the ACTC1 hazard ratios in Table 3 rest on that one person and are not used.'
    },
    actc1McGurk: {
      title: 'The penetrance of rare variants in cardiomyopathy-associated genes: a cross-sectional approach to estimating penetrance for secondary findings',
      label: 'McGurk et al. · Am J Hum Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10502871/',
      type: 'Case-population penetrance study',
      note: 'Aggregate penetrance by late adulthood: 23% for pathogenic and 7% for likely pathogenic HCM-gene variants; higher in males. No gene-level estimate for MYL2, MYL3, ACTC1, or TPM1 in the main text.'
    },
    actc1Atlas: {
      title: 'Reassessment of Mendelian gene pathogenicity using 7,855 cardiomyopathy cases and 60,706 reference samples: ACTC1 in the Atlas of Cardiac Genetic Variation',
      label: 'Walsh et al. · Genet Med 2017 · Atlas',
      url: 'https://www.cardiodb.org/acgv/acgv_gene_disease.php?gene=ACTC1&icc=HCM',
      type: 'Case-reference burden analysis',
      note: 'Atlas gene pages read (HCM and DCM). HCM: 4,185 cases, OR 8.15 (95% CI 4.60–14.11), etiological fraction 0.88, no truncating variants in cases. DCM: 1,103 cases, OR 7.02 (2.76–17.86), 5 variants, all from one lab.'
    },
    actc1Share: {
      title: 'Genotype and lifetime burden of disease in hypertrophic cardiomyopathy: insights from the Sarcomeric Human Cardiomyopathy Registry (SHaRe)',
      label: 'Ho et al. · Circulation 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6170149/',
      type: 'International HCM registry',
      note: 'Abstract read. 4,591 patients; median age at diagnosis 45.8 years; P/LP sarcomere variants carried about twice the risk of adverse outcomes of no variant; heart failure and atrial fibrillation dominate lifetime burden.'
    },
    actc1ThinShare: {
      title: 'Clinical characteristics and outcomes of hypertrophic cardiomyopathy associated with thin filament variants: insights from the SHaRe registry',
      label: 'Argirò et al. · Circ Genom Precis Med 2026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/42779549/',
      type: 'International HCM registry',
      note: 'Abstract read through Europe PMC. 488 thin-filament (TNNT2, TNNI3, ACTC1, TPM1, TNNC1) versus 3,494 thick-filament (MYH7, MYBPC3, MYL2, MYL3) patients: thin filament HR 1.48 (95% CI 1.09–2.01) for ventricular arrhythmias, 2.02 (1.33–3.06) for cardiac arrest, 2.18 (1.3–3.65) for transplant or LVAD. No separate ACTC1 or TPM1 estimate in the abstract.'
    },
    actc1Coppini: {
      title: 'Clinical phenotype and outcome of hypertrophic cardiomyopathy associated with thin-filament gene mutations',
      label: 'Coppini et al. · J Am Coll Cardiol 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4270453/',
      type: 'Multicenter cohort',
      note: '80 thin-filament (6 ACTC1) versus 150 thick-filament adults: milder hypertrophy, more LV dysfunction and heart failure, similar malignant arrhythmias (14% versus 11%).'
    },
    actc1Monserrat: {
      title: 'Mutation in the alpha-cardiac actin gene associated with apical hypertrophic cardiomyopathy, left ventricular non-compaction, and septal defects',
      label: 'Monserrat et al. · Eur Heart J 2007',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17611253/',
      type: 'Family series',
      note: 'Abstract read through Europe PMC. p.Glu101Lys in 5 of 247 index patients; 43 carriers with cardiomyopathy (LVNC 23, apical HCM 22, restrictive 1); 5 premature sudden deaths; septal defects in 9 carriers, none in non-carriers.'
    },
    actc1Frank: {
      title: 'Cardiac α-actin (ACTC1) gene mutation causes atrial-septal defects associated with late-onset dilated cardiomyopathy',
      label: 'Frank et al. · Circ Genom Precis Med 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31430208/',
      type: 'Family linkage study',
      note: 'Abstract read through Europe PMC. 78-member family; p.Gly247Asp fully penetrant for atrial septal defect in 15 affected members, with late-onset DCM; authors suggest monitoring ACTC1 carriers with septal defects for later DCM.'
    },
    actc1Zarate: {
      title: 'ACTC1 variants result in isolated and syndromic cardiac phenotypes',
      label: 'Zarate et al. · Clin Genet 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12354105/',
      type: 'Case series',
      note: 'Abstract read. ACTC1 causes HCM, DCM, and LVNC; two individuals with Gly57 or Glu101 variants also had facial, stature, and skeletal features.'
    },
    actc1Mazzarotto: {
      title: 'Reevaluating the genetic contribution of monogenic dilated cardiomyopathy',
      label: 'Mazzarotto et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7004454/',
      type: 'Case-control burden analysis',
      note: 'ACTC1 among 12 genes robustly enriched in DCM; 0.47% of diagnostic referral cases versus 0.07% of ExAC (p = 0.019) for aggregated truncating plus nontruncating variants, with no enrichment in the unselected outpatient cohort; ACTC1 protein-altering variants carried primarily by pediatric patients (5 of 6). Odds ratios in a table image not read.'
    }
  }
};
