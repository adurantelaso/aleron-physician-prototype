// TPM1 record for the Aleron genetic reference (163-gene panel). Heterozygous page.
// Generated from a shared HCM template; gene-specific rows, details, and sources differ.
export default {
  symbol: 'TPM1',
  meta: {
    full: 'Tropomyosin 1',
    sub: 'Hypertrophic cardiomyopathy',
    tags: 'HCM hypertrophic cardiomyopathy dilated cardiomyopathy DCM left ventricular noncompaction LVNC sarcomere thin filament tropomyosin sudden cardiac death pediatric cardiomyopathy'
  },
  genotype: 'Heterozygous',
  summary: 'TPM1 variants cause hypertrophic cardiomyopathy (HCM) or, for other variants, dilated cardiomyopathy (DCM), sometimes from childhood. They are found in about 1.5% of HCM and 2% of DCM patients; penetrance in relatives resembles the commonest HCM genes but is imprecise.',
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
        women: { family: '49% (95% CI 26–72%)', unselected: 'Not established', odds: '17.33 (95% CI 11.83–25.51)' },
        men: { family: '49% (95% CI 26–72%)', unselected: 'Not established', odds: '17.33 (95% CI 11.83–25.51)' }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { family: 'Not established', unselected: 'Not established', odds: '22.17 (95% CI 12.62–37.65)' },
        men: { family: 'Not established', unselected: 'Not established', odds: '22.17 (95% CI 12.62–37.65)' }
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
        id: 'scd',
        name: 'Sudden cardiac death or cardiac arrest',
        women: { family: 'Not established', unselected: 'Not established', odds: 'Not established' },
        men: { family: 'Not established', unselected: 'Not established', odds: 'Not established' }
      }
    ],
    note: 'Family studies: genotype-positive relatives in HCM families with HCM at the ages studied (TPM1: 43 of 98 relatives, 3 studies; mean age at diagnosis 40 years). OR: frequency of rare TPM1 variants (any rare protein-altering variant, not only pathogenic) in referred patients against reference samples; it measures enrichment in patients, not a carrier’s chance of disease. All rows pool both sexes; for hypertrophic cardiomyopathy, Evidence gives figures by sex for all sarcomere genes and for the p.Arg21Leu founder variant. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'The ORs show enrichment of rare variants in referred patients, not an unselected carrier’s chance of disease.'
    ],
    sections: [
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Family studies',
            text: 'TPM1: 48.6% (95% CI 25.7–72.2%; 43 of 98 relatives, 3 studies, high heterogeneity) of genotype-positive relatives had HCM (2024 meta-analysis), not significantly different from MYBPC3; mean age at diagnosis 40.3 years (95% CI 36.9–43.8). All sarcomere genes 57% (95% CI 52–63%). After a normal first screen, 3 of 9 TPM1 carriers developed HCM: 42% (95% CI 11–92%) at 15 years; HR against MYBPC3 0.41 (95% CI 0.12–1.39), not significant. All genes: 46% (95% CI 38–54%) in 15 years; men 58%, women 33%.'
          },
          {
            label: 'Unselected carriers',
            text: 'Not established for TPM1. Pooled sarcomere genes: about 11% had HCM at mean age 56 years; by late adulthood 22.5% (95% CI 17.5–28.8%) for pathogenic variants and 10.7% (95% CI 8.7–13.3%) for pathogenic and likely pathogenic variants combined. Damaging TPM1 missense variants showed moderate penetrance in one analysis.'
          },
          {
            label: 'Enrichment in patients',
            text: 'OR 17.33 (95% CI 11.83–25.51), 4,447 HCM cases against ExAC (1.48% against 0.09%); etiological fraction 0.94 (95% CI 0.92–0.96). All 66 variants missense or in-frame; no truncating variant in HCM.'
          },
          {
            label: 'By variant',
            text: 'p.Arg21Leu (Galician and northern Portuguese founder), 25 of 4,099 HCM probands (0.61%). Survival free of cardiovascular death or transplant 87.5% at 50 years.'
          },
          {
            label: 'Women',
            text: 'p.Arg21Leu: diagnosis by age 50 years in 25% of women; 46% unaffected at 70 years.'
          },
          {
            label: 'Men',
            text: 'p.Arg21Leu: diagnosis by age 50 years in 50% of men; 17% unaffected at 70 years.'
          }
        ],
        sources: [ 'tpm1Topriceanu', 'tpm1Lorenzini', 'tpm1Actionability', 'tpm1McGurk', 'tpm1Atlas', 'tpm1Lamounier' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 22.17 (95% CI 12.62–37.65), 1,111 DCM cases against ExAC (1.89% against 0.09%); etiological fraction 0.95. Truncating OR 52.95 (95% CI 3.83–730.79; 2 variants). Missense variants in 1.6% of DCM referrals against 0.07%; 10 of 12 carriers with known onset diagnosed before age 18 years. Penetrance not established.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 22.17 (95% CI 12.62–37.65), 1,111 DCM cases against ExAC (1.89% against 0.09%); etiological fraction 0.95. Truncating OR 52.95 (95% CI 3.83–730.79; 2 variants). Missense variants in 1.6% of DCM referrals against 0.07%; 10 of 12 carriers with known onset diagnosed before age 18 years. Penetrance not established.'
          }
        ],
        sources: [ 'tpm1ClinGen', 'tpm1Atlas', 'tpm1Mazzarotto' ]
      },
      {
        title: 'Left ventricular noncompaction',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established; not curated by ClinGen or listed in the 2022 consensus. Case reports only, including an in-frame deletion (p.Lys7del) cosegregating in four family members.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established; not curated by ClinGen or listed in the 2022 consensus. Case reports only, including an in-frame deletion (p.Lys7del) cosegregating in four family members.'
          }
        ],
        sources: [ 'tpm1Hrs', 'tpm1Hanel', 'tpm1ClinGen' ]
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
            text: 'No TPM1-specific rate. Thin-filament HCM (TNNT2, TNNI3, ACTC1, TPM1, TNNC1; 488 patients) against thick-filament: cardiac arrest HR 2.02 (95% CI 1.33–3.06), ventricular arrhythmia HR 1.48 (95% CI 1.09–2.01). In 80 thin-filament adults, malignant arrhythmias 14% against 11% (p = 0.593), with faster heart failure progression.'
          },
          {
            label: 'By variant',
            text: 'p.Arg21Leu: calculated sudden death risk low in 77.5%, intermediate in 18%, high in 4.5%.'
          }
        ],
        sources: [ 'tpm1AhaFamily', 'tpm1Lorenzini', 'tpm1ThinShare', 'tpm1Coppini', 'tpm1Lamounier' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run carrier surveillance and activity advice here; refer any phenotype.',
      summary: 'The cardiomyopathy center owns diagnosis, sudden death risk, treatment, and devices.',
      steps: [
        {
          title: 'Confirm the variant and condition',
          decision: 'Different TPM1 variants cause HCM or DCM, so imaging must look for the right pattern.',
          actions: [
            [
              'At result',
              'Ask the lab or genetics which phenotype this variant and family show. Most TPM1 variants in both HCM and DCM are missense, so variant type does not tell you which; read every study for wall thickness, LV size, and LVEF.',
              [ 'tpm1Atlas', 'tpm1Mazzarotto', 'tpm1ClinGen' ]
            ],
            [
              'Every few years, or before a relative is tested',
              'Recheck the classification; a downgrade to uncertain significance returns relatives to clinical screening (class 1). A variant of uncertain significance does not start this pathway.',
              [ 'tpm1AhaFamily', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order the baseline cardiac evaluation',
          decision: 'Record maximal LV wall thickness in mm, LV end-diastolic size, and LVEF in %.',
          actions: [
            [
              'At result',
              'Ask about exertional chest pain, breathlessness, palpitations, and syncope; take a 3-generation history of HCM, heart failure, transplant, and sudden death at 50 years or younger (class 1).',
              [ 'tpm1AhaFamily', 'tpm1AhaScd' ]
            ],
            [
              'At result',
              '12-lead ECG and transthoracic echocardiogram (class 1).',
              [ 'tpm1AhaFamily', 'tpm1Hfsa' ]
            ],
            [
              'Echocardiogram inconclusive or borderline',
              'Order cardiac MRI (class 1); ESC 2023 favors contrast MRI for all genotype-positive relatives (class IIa). In one cohort, 16 of 50 carriers who developed HCM met criteria on MRI but not echocardiography.',
              [ 'tpm1AhaCare', 'tpm1EscComment', 'tpm1Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Schedule phenotype-negative surveillance',
          decision: 'Set the next due date when the baseline is normal.',
          actions: [
            [
              'Adult with a normal baseline',
              'Clinical review, ECG, and echocardiogram, sooner with new symptoms. AHA/ACC: every 3–5 years (class 1), often to about age 50 years. ESC 2023: every 1–3 years before age 60 years, then every 3–5 years into old age; benefit is less certain for carriers found outside an affected family. Disease can appear later.',
              [ 'tpm1AhaFamily', 'tpm1Esc' ]
            ],
            [
              'Child or adolescent carrier',
              'Pediatric cardiology: ECG and echocardiogram every 1–2 years from when the variant is known in the family (class 1).',
              [ 'tpm1AhaFamily' ]
            ],
            [
              'DCM in the family',
              'ECG and echocardiogram every 2–3 years from age 20 to 50 years, then every 5 years. Children (HFSA): yearly to age 5 years and every 1–2 years at 6–12 years when a first-degree relative is affected, every 1–3 years at 13–19 years; 10 of 12 TPM1 DCM carriers were diagnosed before 18 years.',
              [ 'tpm1Hfsa', 'tpm1Mazzarotto' ]
            ],
            [
              'Early sudden death or a severe course in the family',
              'Shorten the interval with the cardiomyopathy center; ESC 2023 advises long-term follow-up when more than one relative is affected (class IIa).',
              [ 'tpm1AhaFamily', 'tpm1EscComment' ]
            ],
            [
              'Phenotype-negative carrier',
              'No preventive drug therapy for the genotype outside trials.',
              [ 'tpm1AhaFamily' ]
            ]
          ]
        },
        {
          title: 'Give activity advice',
          decision: 'Advice depends on whether cardiomyopathy is present.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sport of any intensity is reasonable (class 2a). No routine Holter or exercise testing unless the family history suggests high sudden death risk, or for precompetitive screening every 1–2 years.',
              [ 'tpm1AhaFamily', 'tpm1AhaCare' ]
            ],
            [
              'Phenotype-negative',
              'Do not place an ICD for primary prevention or to permit sport (class 3).',
              [ 'tpm1AhaFamily', 'tpm1AhaCare' ]
            ],
            [
              'HCM present',
              'Encourage mild to moderate exercise (class 1). Vigorous or competitive activity needs annual expert review and shared decisions (class 2a recreation, 2b competition); universal restriction has no benefit (class 3).',
              [ 'tpm1AhaCare' ]
            ]
          ]
        },
        {
          title: 'Refer once a phenotype appears',
          decision: 'Carry the center’s plan forward here.',
          actions: [
            [
              'Wall thickness 13 mm or more in an adult, or Z-score above 2 in a child',
              'Refer to an HCM center; in a carrier this can establish HCM.',
              [ 'tpm1AhaCare' ]
            ],
            [
              'HCM diagnosed',
              'Sudden death risk review at diagnosis and every 1–2 years (class 1): prior arrest or sustained VT, arrhythmic syncope, HCM sudden death in a close relative at 50 years or younger, wall thickness, LVEF, apical aneurysm, and NSVT on 24–48 hour ambulatory ECG. MRI with late gadolinium enhancement when the ICD decision is uncertain (class 1); 5-year risk estimate from age 16 years (class 2a).',
              [ 'tpm1AhaScd' ]
            ],
            [
              'One or more major risk factors',
              'An ICD is reasonable (class 2a): HCM sudden death in a close relative at 50 years or younger, wall thickness 30 mm or more, recent arrhythmic syncope, apical aneurysm, or LVEF below 50%. Genotype alone does not decide an ICD (class 2b).',
              [ 'tpm1AhaScd', 'tpm1AhaFamily' ]
            ],
            [
              'HCM present',
              'Tell the HCM team the gene: thin-filament HCM carried more cardiac arrest (HR 2.02) and transplant or LVAD (HR 2.18), often with milder hypertrophy. No guideline adjusts ICD thresholds by gene.',
              [ 'tpm1ThinShare', 'tpm1Coppini' ]
            ],
            [
              'LVEF below 50%',
              'Heart failure with reduced EF therapy, and test for other causes such as coronary disease (class 1).',
              [ 'tpm1AhaCare' ]
            ],
            [
              'LV dilation with reduced LVEF',
              'Refer to heart failure cardiology; usual DCM ICD criteria apply, since TPM1 is not an ESC 2023 high-risk DCM genotype.',
              [ 'tpm1EscComment' ]
            ],
            [
              'Cardiovascular genetics',
              'Refer for pre- and post-test genetic counseling (class 1).',
              [ 'tpm1AhaFamily' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms and test relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Syncope, exertional chest pain, or new breathlessness',
              'Prompt cardiology review with ECG and echocardiogram (class 1).',
              [ 'tpm1AhaCare' ]
            ],
            [
              'Palpitations or lightheadedness',
              'ECG and an earlier echocardiogram; with HCM, monitoring beyond 24 hours or an event recorder (class 1).',
              [ 'tpm1AhaScd' ]
            ],
            [ 'Cardiac arrest or sustained VT', 'Emergency care, then an ICD (class 1).', [ 'tpm1AhaScd' ] ],
            [
              'Planning pregnancy',
              'Offer preconception genetic counseling (class 1); each child has a 50% chance of inheriting the variant, and preimplantation and prenatal testing are options. With cardiomyopathy, plan with cardiology and obstetrics.',
              [ 'tpm1AhaFamily' ]
            ],
            [
              'Clinical genetics',
              'Offer first-degree relatives variant testing with ECG and echocardiogram (class 1). Test children from age 10–12 years, earlier with early-onset family disease. Relatives who test negative can stop screening (class 3).',
              [ 'tpm1AhaFamily', 'tpm1Hrs' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run carrier surveillance and activity advice here; refer any phenotype.',
      summary: 'The cardiomyopathy center owns diagnosis, sudden death risk, treatment, and devices.',
      steps: [
        {
          title: 'Confirm the variant and condition',
          decision: 'Different TPM1 variants cause HCM or DCM, so imaging must look for the right pattern.',
          actions: [
            [
              'At result',
              'Ask the lab or genetics which phenotype this variant and family show. Most TPM1 variants in both HCM and DCM are missense, so variant type does not tell you which; read every study for wall thickness, LV size, and LVEF.',
              [ 'tpm1Atlas', 'tpm1Mazzarotto', 'tpm1ClinGen' ]
            ],
            [
              'Every few years, or before a relative is tested',
              'Recheck the classification; a downgrade to uncertain significance returns relatives to clinical screening (class 1). A variant of uncertain significance does not start this pathway.',
              [ 'tpm1AhaFamily', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order the baseline cardiac evaluation',
          decision: 'Record maximal LV wall thickness in mm, LV end-diastolic size, and LVEF in %.',
          actions: [
            [
              'At result',
              'Ask about exertional chest pain, breathlessness, palpitations, and syncope; take a 3-generation history of HCM, heart failure, transplant, and sudden death at 50 years or younger (class 1).',
              [ 'tpm1AhaFamily', 'tpm1AhaScd' ]
            ],
            [
              'At result',
              '12-lead ECG and transthoracic echocardiogram (class 1).',
              [ 'tpm1AhaFamily', 'tpm1Hfsa' ]
            ],
            [
              'Echocardiogram inconclusive or borderline',
              'Order cardiac MRI (class 1); ESC 2023 favors contrast MRI for all genotype-positive relatives (class IIa). In one cohort, 16 of 50 carriers who developed HCM met criteria on MRI but not echocardiography.',
              [ 'tpm1AhaCare', 'tpm1EscComment', 'tpm1Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Schedule phenotype-negative surveillance',
          decision: 'Set the next due date when the baseline is normal.',
          actions: [
            [
              'Adult with a normal baseline',
              'Clinical review, ECG, and echocardiogram, sooner with new symptoms. AHA/ACC: every 3–5 years (class 1), often to about age 50 years. ESC 2023: every 1–3 years before age 60 years, then every 3–5 years into old age; benefit is less certain for carriers found outside an affected family. Disease can appear later.',
              [ 'tpm1AhaFamily', 'tpm1Esc' ]
            ],
            [
              'Child or adolescent carrier',
              'Pediatric cardiology: ECG and echocardiogram every 1–2 years from when the variant is known in the family (class 1).',
              [ 'tpm1AhaFamily' ]
            ],
            [
              'DCM in the family',
              'ECG and echocardiogram every 2–3 years from age 20 to 50 years, then every 5 years. Children (HFSA): yearly to age 5 years and every 1–2 years at 6–12 years when a first-degree relative is affected, every 1–3 years at 13–19 years; 10 of 12 TPM1 DCM carriers were diagnosed before 18 years.',
              [ 'tpm1Hfsa', 'tpm1Mazzarotto' ]
            ],
            [
              'Early sudden death or a severe course in the family',
              'Shorten the interval with the cardiomyopathy center; ESC 2023 advises long-term follow-up when more than one relative is affected (class IIa).',
              [ 'tpm1AhaFamily', 'tpm1EscComment' ]
            ],
            [
              'Phenotype-negative carrier',
              'No preventive drug therapy for the genotype outside trials.',
              [ 'tpm1AhaFamily' ]
            ]
          ]
        },
        {
          title: 'Give activity advice',
          decision: 'Advice depends on whether cardiomyopathy is present.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sport of any intensity is reasonable (class 2a). No routine Holter or exercise testing unless the family history suggests high sudden death risk, or for precompetitive screening every 1–2 years.',
              [ 'tpm1AhaFamily', 'tpm1AhaCare' ]
            ],
            [
              'Phenotype-negative',
              'Do not place an ICD for primary prevention or to permit sport (class 3).',
              [ 'tpm1AhaFamily', 'tpm1AhaCare' ]
            ],
            [
              'HCM present',
              'Encourage mild to moderate exercise (class 1). Vigorous or competitive activity needs annual expert review and shared decisions (class 2a recreation, 2b competition); universal restriction has no benefit (class 3).',
              [ 'tpm1AhaCare' ]
            ]
          ]
        },
        {
          title: 'Refer once a phenotype appears',
          decision: 'Carry the center’s plan forward here.',
          actions: [
            [
              'Wall thickness 13 mm or more in an adult, or Z-score above 2 in a child',
              'Refer to an HCM center; in a carrier this can establish HCM.',
              [ 'tpm1AhaCare' ]
            ],
            [
              'HCM diagnosed',
              'Sudden death risk review at diagnosis and every 1–2 years (class 1): prior arrest or sustained VT, arrhythmic syncope, HCM sudden death in a close relative at 50 years or younger, wall thickness, LVEF, apical aneurysm, and NSVT on 24–48 hour ambulatory ECG. MRI with late gadolinium enhancement when the ICD decision is uncertain (class 1); 5-year risk estimate from age 16 years (class 2a).',
              [ 'tpm1AhaScd' ]
            ],
            [
              'One or more major risk factors',
              'An ICD is reasonable (class 2a): HCM sudden death in a close relative at 50 years or younger, wall thickness 30 mm or more, recent arrhythmic syncope, apical aneurysm, or LVEF below 50%. Genotype alone does not decide an ICD (class 2b).',
              [ 'tpm1AhaScd', 'tpm1AhaFamily' ]
            ],
            [
              'HCM present',
              'Tell the HCM team the gene: thin-filament HCM carried more cardiac arrest (HR 2.02) and transplant or LVAD (HR 2.18), often with milder hypertrophy. No guideline adjusts ICD thresholds by gene.',
              [ 'tpm1ThinShare', 'tpm1Coppini' ]
            ],
            [
              'LVEF below 50%',
              'Heart failure with reduced EF therapy, and test for other causes such as coronary disease (class 1).',
              [ 'tpm1AhaCare' ]
            ],
            [
              'LV dilation with reduced LVEF',
              'Refer to heart failure cardiology; usual DCM ICD criteria apply, since TPM1 is not an ESC 2023 high-risk DCM genotype.',
              [ 'tpm1EscComment' ]
            ],
            [
              'Cardiovascular genetics',
              'Refer for pre- and post-test genetic counseling (class 1).',
              [ 'tpm1AhaFamily' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms and test relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Syncope, exertional chest pain, or new breathlessness',
              'Prompt cardiology review with ECG and echocardiogram (class 1).',
              [ 'tpm1AhaCare' ]
            ],
            [
              'Palpitations or lightheadedness',
              'ECG and an earlier echocardiogram; with HCM, monitoring beyond 24 hours or an event recorder (class 1).',
              [ 'tpm1AhaScd' ]
            ],
            [ 'Cardiac arrest or sustained VT', 'Emergency care, then an ICD (class 1).', [ 'tpm1AhaScd' ] ],
            [
              'Planning a pregnancy with a partner',
              'Offer preconception genetic counseling (class 1); each child has a 50% chance of inheriting the variant, and preimplantation and prenatal testing are options.',
              [ 'tpm1AhaFamily' ]
            ],
            [
              'Clinical genetics',
              'Offer first-degree relatives variant testing with ECG and echocardiogram (class 1). Test children from age 10–12 years, earlier with early-onset family disease. Relatives who test negative can stop screening (class 3).',
              [ 'tpm1AhaFamily', 'tpm1Hrs' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'LV noncompaction has no separate schedule; the echocardiogram looks for it, and it follows the schedule of any associated cardiomyopathy.',
    sources: [ 'tpm1Hfsa', 'tpm1Hrs', 'tpm1Hanel' ]
  },
  otherGuidance: null,
  closingNote: 'Once cardiomyopathy is diagnosed, follow the center’s schedule; for HCM, echocardiogram, ECG, ambulatory ECG, and sudden death risk review every 1–2 years.',
  details: [
    {
      title: 'Severity',
      text: 'Most phenotype-negative carriers appear to have a benign course. With HCM, thin-filament disease (7 TPM1 patients) had milder hypertrophy (18 mm against 24 mm) but faster LV dysfunction (4.3% against 1.9% per year). p.Arg21Leu shows late onset and a generally favorable prognosis. Pathogenic sarcomere variants carry about twice the risk of adverse outcomes of no variant.',
      sources: [ 'tpm1Actionability', 'tpm1Coppini', 'tpm1Lamounier', 'tpm1Share' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for HCM (December 2023), moderate for DCM 1Y (March 2026), no known relationship with ARVC (2019). Strong-evidence HCM gene (AHA 2024); moderate-evidence DCM gene (2022 consensus). Adult actionability for HCM: strong.',
      sources: [ 'tpm1ClinGen', 'tpm1AhaFamily', 'tpm1Hrs', 'tpm1Actionability' ]
    },
    {
      title: 'Treatment if HCM develops',
      text: 'Beta-blockers first for obstructive symptoms, then nondihydropyridine calcium channel blockers; then a cardiac myosin inhibitor, disopyramide, or septal reduction at an experienced center. Anticoagulate clinical atrial fibrillation regardless of CHA2DS2-VASc score. Mavacamten is teratogenic.',
      sources: [ 'tpm1AccPoints', 'tpm1AhaCare' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance. Recessive TPM1 cardiomyopathy is not established; one report describes homozygous p.Gly3Arg in triplets (two with pediatric HCM, one with patent ductus arteriosus) of unaffected heterozygous parents. Homozygous p.Arg21Leu carriers occur in Iberian founder families (6% of 83 carriers). More than one pathogenic variant may mean more severe disease. Refer to clinical genetics and a cardiomyopathy center, and test both parental lines.',
    sources: [ 'tpm1Carlus', 'tpm1Lamounier', 'tpm1AhaFamily' ]
  },
  notes: [
    'The surveillance, sports, ICD, and family guidance follow the 2024 AHA/ACC multisociety HCM guideline, read in full in a publicly hosted copy with class and level recorded. The DCM schedule follows the HFSA 2018 guideline, read in full. The 2023 ESC cardiomyopathy guideline family-screening interval (section 6.11.1) was read in the full text; its other points come from a published commentary. The GeneReviews nonsyndromic HCM overview could not be read (NCBI bot check; its Europe PMC record holds only the chapter’s purpose), so nothing here depends on it.',
    'International guidance differs on interval as well as emphasis: ESC 2023 screens carriers every 1–3 years before age 60 years and every 3–5 years after (AHA/ACC: every 3–5 years in adults), favors contrast MRI for genotype-positive relatives and longer follow-up when several relatives are affected, and gives genotype-specific ICD rules in DCM only for higher-risk genes, which do not include TPM1.',
    'The family figure is a cross-sectional proportion from 3 studies (98 relatives) with high heterogeneity; the 15-year family-cohort estimate rests on 9 carriers. Unselected-carrier and SCD figures are pooled across sarcomere genes, appear only in the details, and are not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tpm1AhaFamily', 'tpm1Hfsa', 'tpm1EscComment', 'tpm1Esc', 'tpm1Topriceanu' ],
  sources: {
    tpm1AhaFamily: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy: genetics, family screening, and genotype-positive phenotype-negative individuals',
      label: 'Ommen et al. · Circulation 2024 · Sections 6.8–6.9',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read in full in a publicly hosted copy of the online version; the publisher page returned an access error. Names TPM1, MYL2, MYL3, and ACTC1 among the 8 strong-evidence HCM genes. Family history (1, B-NR); cascade testing and ECG plus echocardiogram for first-degree relatives (1, B-NR); genetic counseling (1, B-NR); periodic variant reevaluation (1, B-NR); preconception and prenatal counseling (1, B-NR); genetic result for SCD risk uncertain (2b, B-NR); no screening of genotype-negative relatives (3: no benefit). Genotype-positive phenotype-negative: ECG and imaging every 1–2 years in children and adolescents and every 3–5 years in adults (1, B-NR), competitive sports reasonable (2a, B-NR), no primary-prevention ICD (3: no benefit, B-NR); supportive text on screening to about age 50 years, no preemptive drug therapy, and 126 such individuals without arrhythmic events. Table 7 intervals. Wall thickness of 13–14 mm can be diagnostic in a variant carrier.'
    },
    tpm1AhaScd: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy: heart rhythm assessment, SCD risk, and ICD',
      label: 'Ommen et al. · Circulation 2024 · Sections 6.5, 7',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read in full in a publicly hosted copy. ECG and 24–48 hour ambulatory ECG at diagnosis and every 1–2 years (1, B-NR); extended monitoring for palpitations or lightheadedness (1, B-NR); systematic SCD risk assessment at diagnosis and every 1–2 years (1, B-NR); CMR when the ICD decision is uncertain (1, B-NR); 5-year risk estimate from age 16 years (2a, B-NR); ICD after cardiac arrest or sustained VT (1, B-NR); ICD reasonable with 1 or more major risk factors (2a, B-NR); repeat CMR every 3–5 years may be considered (2b, C-EO).'
    },
    tpm1AhaCare: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy: diagnosis, imaging, heart failure, and exercise',
      label: 'Ommen et al. · Circulation 2024 · Sections 5, 6, 9, 10',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read in full in a publicly hosted copy. Adult diagnosis at 15 mm or more, or 13–14 mm in a variant carrier; child threshold Z-score above 2 with a positive genetic test. TTE at evaluation and with any change in status (1, B-NR); CMR when echocardiography is inconclusive (1, B-NR); GDMT for LVEF below 50% and testing for other causes (1, C-LD). Exercise: mild to moderate exercise beneficial (1, B-R); vigorous activity reasonable after annual expert review (2a); competitive sports may be considered (2b); universal restriction not indicated (3: no benefit); no ICD solely for sports (3: harm).'
    },
    tpm1AccPoints: {
      title: '2024 AHA/ACC/multisociety hypertrophic cardiomyopathy guideline: key points',
      label: 'ACC · Key points 2024',
      url: 'https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/05/06/15/12/2024-hypertrophic-cardiomyopathy-gl',
      type: 'Guideline summary',
      note: 'Beta-blockers first line for obstructive symptoms, then nondihydropyridine calcium channel blockers, then myosin inhibitors, disopyramide, or septal reduction at experienced centers; anticoagulation for clinical AF regardless of CHA2DS2-VASc; mavacamten is teratogenic.'
    },
    tpm1EscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · 2024 commentary on ESC 2023',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'The ESC 2023 full text (Arbelo et al., Eur Heart J 2023;44:3503) sat behind a bot check and was not read; these points are secondhand. CMR in genotype-positive phenotype-negative relatives for early detection (IIa, B); family follow-up to age 50 years in sporadic disease (I, B) and long term when more than one relative is affected (IIa, C); exercise at low to moderate intensity for all (I, C); HCM risk calculators (I, B); high-risk DCM genotypes LMNA, FLNC, RBM20, PLN, DSP, TMEM43, with genotype-based ICD decisions above LVEF 35% (IIa, B).'
    },
    tpm1Esc: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Arbelo et al. · Eur Heart J 2023 (ESC)',
      url: 'https://doi.org/10.1093/eurheartj/ehad194',
      type: 'European professional guideline',
      note: 'Full text read October 2026. Section 6.11.1: screening of P/LP carriers and familial disease from childhood to old age, every 1–3 years with ECG and echocardiogram before age 60 years and every 3–5 years thereafter; applies to affected families, with lower penetrance and uncertain benefit outside them.'
    },
    tpm1Hrs: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Heart Rhythm 2022',
      url: 'https://doi.org/10.1016/j.hrthm.2022.03.1225',
      type: 'International expert consensus',
      note: 'Accepted manuscript read in full (St George’s repository). First-tier HCM genes with definitive or strong evidence include TPM1, MYL2, MYL3, and ACTC1; ACTC1 and TPM1 are moderate-evidence DCM genes (TPM1 about 1–2% and ACTC1 under 1% of DCM); ACTC1 accounts for 1–5% of LVNC and TPM1 is not listed among LVNC genes; predictive testing of children recommended from 10–12 years and may be considered earlier with early-onset family disease; no cascade testing without a P/LP variant.'
    },
    tpm1Hfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'Hershberger et al. · J Card Fail 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Screening intervals for at-risk relatives: DCM every 2–3 years at 20–50 years and every 5 years after 50 years; HCM every 5 years from 20 years; yearly in early childhood. Screening by history, examination, ECG, and echocardiography, with CMR if echo is inadequate (Level A). Cascade testing for P/LP variants (Level A). No separate family screening for isolated LVNC; LVNC with another cardiomyopathy follows that cardiomyopathy.'
    },
    tpm1Actionability: {
      title: 'Familial hypertrophic cardiomyopathy: adult actionability summary report AC056',
      label: 'ClinGen Actionability · AC056 v3.0.0',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC056',
      type: 'Curated actionability report · literature search March 2026',
      note: 'Strong actionability for TPM1 and the other HCM genes, scored for the condition, not per gene. Penetrance 11% in 1,397 incidentally identified sarcomere variant carriers, mean age 56 years; UK Biobank carriers had recorded cardiac arrest in 0.4% and HCM in 2%; most genotype-positive phenotype-negative carriers have a benign course; no gene-specific management notes for TPM1.'
    },
    tpm1ClinGen: {
      title: 'TPM1 gene curation summary',
      label: 'ClinGen · TPM1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:12010',
      type: 'Curated gene resource',
      note: 'Gene-disease validity classifications read from the live ClinGen download (file dated October 23, 2026) and gene page.'
    },
    tpm1Topriceanu: {
      title: 'Meta-analysis of penetrance and systematic review on transition to disease in genetic hypertrophic cardiomyopathy',
      label: 'Topriceanu et al. · Circulation 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10775968/',
      type: 'Systematic review and meta-analysis',
      note: 'Penetrance in genotype-positive relatives of HCM families 57% (95% CI 52–63%), mean age at diagnosis 38 years; MYL3 about 32% (fewer than 50 carriers); MYL2 about 65% and TNNI3, MYL2, and TPM1 roughly 50–65%, none significantly different from MYBPC3. Table 2 (image, read October 2026): TPM1 3 studies, 43 of 98 genotype-positive relatives with LVH, 48.6% (95% CI 25.7–72.2%), I2 87%; age at diagnosis 40.3 years (95% CI 36.9–43.8) in 31 carriers. Population carriers about 11% at mean age 56 years.'
    },
    tpm1Lorenzini: {
      title: 'Penetrance of hypertrophic cardiomyopathy in sarcomere protein mutation carriers',
      label: 'Lorenzini et al. · J Am Coll Cardiol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7397507/',
      type: 'Family-screening cohort',
      note: '285 carriers with a normal first screen, median follow-up 8.0 years: 46% (95% CI 38–54%) developed HCM by 15 years; male sex HR 2.91; abnormal ECG HR 4.02; 16 of 50 diagnosed on CMR but not echocardiography; no deaths or aborted SCD before HCM onset. Included 9 TPM1, 6 MYL2, and 1 ACTC1 carriers.'
    },
    tpm1McGurk: {
      title: 'The penetrance of rare variants in cardiomyopathy-associated genes: a cross-sectional approach to estimating penetrance for secondary findings',
      label: 'McGurk et al. · Am J Hum Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10502871/',
      type: 'Case-population penetrance study',
      note: 'Aggregate HCM penetrance by late adulthood: 22.5% (17.5–28.8%) for ClinVar pathogenic and 10.7% (8.7–13.3%) for pathogenic and likely pathogenic combined; LP-only figure is in Table S15, not read; higher in males. No gene-level estimate for MYL2, MYL3, ACTC1, or TPM1 in the main text.'
    },
    tpm1Atlas: {
      title: 'Reassessment of Mendelian gene pathogenicity using 7,855 cardiomyopathy cases and 60,706 reference samples: TPM1 in the Atlas of Cardiac Genetic Variation',
      label: 'Walsh et al. · Genet Med 2017 · Atlas',
      url: 'https://www.cardiodb.org/acgv/acgv_gene_disease.php?gene=TPM1&icc=HCM',
      type: 'Case-reference burden analysis',
      note: 'Atlas gene pages read (HCM and DCM). HCM: 4,447 cases, OR 17.33 (95% CI 11.83–25.51), etiological fraction 0.94, no truncating variants in cases. DCM: 1,111 cases, OR 22.17 (12.62–37.65), truncating OR 52.95 (3.83–730.79).'
    },
    tpm1Share: {
      title: 'Genotype and lifetime burden of disease in hypertrophic cardiomyopathy: insights from the Sarcomeric Human Cardiomyopathy Registry (SHaRe)',
      label: 'Ho et al. · Circulation 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6170149/',
      type: 'International HCM registry',
      note: 'Abstract read. 4,591 patients; median age at diagnosis 45.8 years; P/LP sarcomere variants carried about twice the risk of adverse outcomes of no variant; heart failure and atrial fibrillation dominate lifetime burden.'
    },
    tpm1ThinShare: {
      title: 'Clinical characteristics and outcomes of hypertrophic cardiomyopathy associated with thin filament variants: insights from the SHaRe registry',
      label: 'Argirò et al. · Circ Genom Precis Med 2026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/42779549/',
      type: 'International HCM registry',
      note: 'Abstract read through Europe PMC. 488 thin-filament (TNNT2, TNNI3, ACTC1, TPM1, TNNC1) versus 3,494 thick-filament (MYH7, MYBPC3, MYL2, MYL3) patients: thin filament HR 1.48 (95% CI 1.09–2.01) for ventricular arrhythmias, 2.02 (1.33–3.06) for cardiac arrest, 2.18 (1.3–3.65) for transplant or LVAD. No separate ACTC1 or TPM1 estimate in the abstract.'
    },
    tpm1Coppini: {
      title: 'Clinical phenotype and outcome of hypertrophic cardiomyopathy associated with thin-filament gene mutations',
      label: 'Coppini et al. · J Am Coll Cardiol 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4270453/',
      type: 'Multicenter cohort',
      note: '80 thin-filament (7 TPM1) versus 150 thick-filament adults: milder hypertrophy, more LV dysfunction and heart failure, similar malignant arrhythmias (14% versus 11%).'
    },
    tpm1Lamounier: {
      title: 'Genotype-phenotype correlations in hypertrophic cardiomyopathy: a multicenter study in Portugal and Spain of the TPM1 p.Arg21Leu variant',
      label: 'Lamounier Junior et al. · Rev Esp Cardiol 2022',
      url: 'https://www.revespcardiol.org/en-genotype-phenotype-correlations-in-hypertrophic-cardiomyopathy-articulo-S1885585721000165',
      type: 'Multicenter founder-variant family study',
      note: 'Abstract read through Europe PMC and the publisher summary. 25 of 4,099 HCM probands; diagnosis 50% by 50 years in men and 25% in women; 87.5% free of cardiovascular death or transplant at 50 years; SCD risk low in 77.5%.'
    },
    tpm1Mazzarotto: {
      title: 'Reevaluating the genetic contribution of monogenic dilated cardiomyopathy',
      label: 'Mazzarotto et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7004454/',
      type: 'Case-control burden analysis',
      note: 'TPM1 among 12 genes robustly enriched in DCM; missense variants in 1.6% of referral cases versus 0.07% of ExAC; 10 of 12 carriers with known onset diagnosed before 18 years.'
    },
    tpm1Hanel: {
      title: 'Case report: cosegregation of a TPM1 in-frame deletion (p.Lys7del) with familial non-compaction cardiomyopathy',
      label: 'Hanel et al. · Clin Res Cardiol 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11026255/',
      type: 'Family report',
      note: 'Four carriers with noncompaction on MRI, no hypertrophy; one with mildly reduced LV function; authors describe the evidence for TPM1 in noncompaction as limited.'
    },
    tpm1Carlus: {
      title: 'A novel homozygous TPM1 mutation in familial pediatric hypertrophic cardiomyopathy and in silico screening of potential targeting drugs',
      label: 'Carlus et al. · Eur Rev Med Pharmacol Sci 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32744700/',
      type: 'Family report',
      note: 'Abstract read through Europe PMC. Homozygous p.Gly3Arg in triplets (two pediatric HCM, one patent ductus arteriosus); unaffected heterozygous parents.'
    }
  }
};
