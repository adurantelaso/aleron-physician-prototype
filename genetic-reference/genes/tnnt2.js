/* TNNT2: sarcomeric cardiomyopathy record, built October 2026. */
export default {
  symbol: 'TNNT2',
  meta: {
    full: 'troponin T2, cardiac type',
    sub: 'Hypertrophic and dilated cardiomyopathy',
    tags: 'HCM DCM hypertrophic dilated cardiomyopathy cardiac troponin T thin filament sarcomere left ventricular hypertrophy LVH heart failure sudden cardiac death SCD ICD atrial fibrillation noncompaction echocardiogram cardiac MRI cascade screening'
  },
  genotype: 'Heterozygous',
  summary: 'A TNNT2 variant can cause hypertrophic (HCM) or dilated cardiomyopathy (DCM). About half of carrier relatives in affected families develop HCM within 15 years of a normal first screen; carriers found by population sequencing have much lower penetrance.',
  table: {
    caption: 'Cardiomyopathy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'family', label: 'Relatives in HCM families (%)' },
      { key: 'population', label: 'Carriers found by population sequencing (%)' },
      { key: 'odds', label: 'Enrichment in patient cohorts (OR)' }
    ],
    rows: [
      {
        id: 'hcm',
        name: 'Hypertrophic cardiomyopathy',
        women: {
          family: '50% within 15 years after a normal screen (95% CI 30–74%; 34 carriers, from median age 14)',
          population: '11% at mean age 56 years (all sarcomere genes)',
          odds: '8.18 (95% CI 6.34–10.55)'
        },
        men: {
          family: '50% within 15 years after a normal screen (95% CI 30–74%; 34 carriers, from median age 14)',
          population: '11% at mean age 56 years (all sarcomere genes)',
          odds: '8.18 (95% CI 6.34–10.55)'
        }
      },
      {
        id: 'cm-hf',
        name: 'Cardiomyopathy or heart failure diagnosis',
        women: {
          family: 'Not established',
          population: '0.4% (1 of 274 TNNT2 carriers, most with c.862C>T; no TNNT2-specific comparator)',
          odds: 'Not established'
        },
        men: {
          family: 'Not established',
          population: '0.4% (1 of 274 TNNT2 carriers, most with c.862C>T; no TNNT2-specific comparator)',
          odds: 'Not established'
        }
      },
      {
        id: 'mace',
        name: 'Death or major cardiac event',
        women: {
          family: 'Not established',
          population: '21% by age 70 years, against 12% in noncarriers (all sarcomere genes)',
          odds: 'Not established'
        },
        men: {
          family: 'Not established',
          population: '21% by age 70 years, against 12% in noncarriers (all sarcomere genes)',
          odds: 'Not established'
        }
      },
      {
        id: 'scd-pre',
        name: 'Sudden cardiac death before hypertrophy',
        women: {
          family: '0% over median 8 years (285 carriers, 7 genes; 34 TNNT2)',
          population: 'Not established',
          odds: 'Not established'
        },
        men: {
          family: '0% over median 8 years (285 carriers, 7 genes; 34 TNNT2)',
          population: 'Not established',
          odds: 'Not established'
        }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { family: 'Not established', population: 'Not established', odds: '12.16 (95% CI 8.15–17.75)' },
        men: { family: 'Not established', population: 'Not established', odds: '12.16 (95% CI 8.15–17.75)' }
      }
    ],
    note: 'All rows pool both sexes. Evidence gives figures by sex for hypertrophic cardiomyopathy (pooled sarcomere genes, not TNNT2-specific), death or major cardiac event (hazard ratios against noncarriers), and general-population dilated cardiomyopathy. Only the family HCM figure is TNNT2-specific; the sudden-death figure pools 7 sarcomere genes. Population figures marked all sarcomere genes come from UK Biobank and similar cohorts at mean age about 56 years. OR: frequency of rare TNNT2 variants in referred patient cohorts against reference samples; it measures enrichment in patients, not a carrier’s chance of disease. The pooled carrier-against-noncarrier OR for cardiomyopathy or heart failure (3.03, all HCM genes) is in the details.'
  },
  riskDetails: {
    notes: [
      'Family figures measure conversion in affected families; population figures measure disease in unselected carriers in later middle age.'
    ],
    sections: [
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Relatives in HCM families',
            text: '285 sarcomere-variant carriers from 156 families, no HCM at first screen (median age 14 years): 15-year penetrance 46% (95% CI 38–54%) across genes, 50% (95% CI 30–74%) for TNNT2 (34 carriers); HR against MYBPC3 0.67 (95% CI 0.34–1.33), not significant. Predictors: male sex (HR 2.91, 95% CI 1.82–4.65), abnormal ECG (HR 4.02, 95% CI 2.51–6.44), age (HR 1.31 per 10 years). 2024 meta-analysis, TNNT2 relatives: cross-sectional penetrance 62% (95% CI 44–78%), mean age at diagnosis 36 years (95% CI 31–40 years); conversion 18% (95% CI 5–48%) over about 9 years from mean age about 12 years.'
          },
          {
            label: 'Carriers found by population sequencing',
            text: '1,397 incidentally identified sarcomere-variant carriers: about 11% had HCM at mean age 56 years (0% in ARIC to 18% in UK Biobank; not formally pooled, not gene-specific). UK Biobank: wall thickness 13 mm or more in 9 of 49 carriers with cardiac MRI (18.4%, 95% CI 9–32%), 15 mm or more in 3 (6.1%); recorded HCM in 18 of 493 (3.7%). Penetrance by late adulthood 22.5% (95% CI 17.5–28.8%) for pathogenic HCM-gene variants and 6.9% (95% CI 5.5–8.6%) for likely pathogenic (McGurk Table S15, aggregate across ages), higher in men. Pathogenic TNNT2 in-frame deletions: highly penetrant for HCM and DCM, no numeric estimate.'
          },
          {
            label: 'Enrichment in patients',
            text: 'Rare TNNT2 variants in 6,103 referred HCM patients against reference samples: OR 8.18 (95% CI 6.34–10.55), etiological fraction 0.88; non-truncating 8.46 (95% CI 6.45–11.07); truncating 6.04 (95% CI 2.56–13.67).'
          },
          {
            label: 'Women',
            text: '15-year family penetrance, pooled genes: 33% (95% CI 24–46%), lower than in men. The meta-analysis found no sex difference. No TNNT2-specific estimate. UK Biobank without hypertension: HCM (wall thickness 15 mm or more) in 0.04% of women.'
          },
          {
            label: 'Men',
            text: '15-year family penetrance, pooled genes: 58% (95% CI 47–70%), higher than in women. The meta-analysis found no sex difference. No TNNT2-specific estimate. UK Biobank without hypertension: HCM (wall thickness 15 mm or more) in 0.22% of men.'
          },
          {
            label: 'Comparison',
            text: 'UK Biobank without hypertension: HCM (wall thickness 15 mm or more) 0.11% (95% CI 0.08–0.15%; sexes pooled).'
          }
        ],
        sources: [ 'tnnt2Lorenzini', 'tnnt2Topriceanu', 'tnnt2DeMarvao', 'tnnt2McGurk', 'tnnt2Lopes2021', 'tnnt2Atlas' ]
      },
      {
        title: 'Cardiomyopathy or heart failure diagnosis',
        rows: [
          {
            label: 'Women',
            text: 'TNNT2 carriers: 1 of 274 (0.4%) had a cardiomyopathy or heart failure diagnosis without prior ischemic disease (UK Biobank; no TNNT2-specific comparator); 242 of the 274 carried c.862C>T (p.Arg288Cys), whose 4 heart-failure diagnoses all had ischemic heart disease. All HCM-gene carriers pooled (54% MYBPC3, 20% TNNT2): OR 3.03 (95% CI 1.98–4.56) against 9,972 matched noncarriers, among 200,643 exomes; sexes pooled. TNNT2 contributed 1 of the 32 diagnosed carriers, so this pooled figure likely overstates TNNT2 risk in this cohort; 32 of 800 DCM-gene carriers (4%). The diagnosed share is reported inconsistently (4.0% and 2.6%). Cardiovascular death did not differ from controls.'
          },
          {
            label: 'Men',
            text: 'TNNT2 carriers: 1 of 274 (0.4%) had a cardiomyopathy or heart failure diagnosis without prior ischemic disease (UK Biobank; no TNNT2-specific comparator); 242 of the 274 carried c.862C>T (p.Arg288Cys), whose 4 heart-failure diagnoses all had ischemic heart disease. All HCM-gene carriers pooled (54% MYBPC3, 20% TNNT2): OR 3.03 (95% CI 1.98–4.56) against 9,972 matched noncarriers, among 200,643 exomes; sexes pooled. TNNT2 contributed 1 of the 32 diagnosed carriers, so this pooled figure likely overstates TNNT2 risk in this cohort; 32 of 800 DCM-gene carriers (4%). The diagnosed share is reported inconsistently (4.0% and 2.6%). Cardiovascular death did not differ from controls.'
          }
        ],
        sources: [ 'tnnt2Bourfiss' ]
      },
      {
        title: 'Death or major cardiac event',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: UK Biobank, 493 HCM-gene carriers, median follow-up 10.8 years: death or major adverse cardiac event (heart failure including cardiomyopathy, arrhythmia, stroke, cardiac arrest) by age 70 years 21% (95% CI 16–25%) against 12% in noncarriers. HR 1.69 (95% CI 1.38–2.07), mainly heart failure (HR 4.23, 95% CI 3.07–5.83); arrhythmia HR 1.59 (95% CI 1.22–2.09). Pooled across eight sarcomere genes. Against noncarrier women: HR 2.24 (95% CI 1.71–2.94), higher than in men (interaction P = 0.009).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: UK Biobank, 493 HCM-gene carriers, median follow-up 10.8 years: death or major adverse cardiac event (heart failure including cardiomyopathy, arrhythmia, stroke, cardiac arrest) by age 70 years 21% (95% CI 16–25%) against 12% in noncarriers. HR 1.69 (95% CI 1.38–2.07), mainly heart failure (HR 4.23, 95% CI 3.07–5.83); arrhythmia HR 1.59 (95% CI 1.22–2.09). Pooled across eight sarcomere genes. Against noncarrier men: HR 1.31 (95% CI 0.97–1.76), lower than in women (interaction P = 0.009).'
          }
        ],
        sources: [ 'tnnt2DeMarvao' ]
      },
      {
        title: 'Sudden cardiac death before hypertrophy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: no deaths or aborted sudden deaths in 285 carriers across 7 sarcomere genes (34 TNNT2) before meeting HCM criteria (median follow-up 8.0 years); not reported by gene. TNNT2 has historically been linked to sudden death with mild hypertrophy, so this pooled figure is not gene-specific reassurance. After HCM diagnosis, sudden death, aborted sudden death, and appropriate ICD shocks 1.1% per year. AHA/ACC 2024: sudden death is rare in genotype-positive, phenotype-negative people; no arrhythmic events in 126 in a prospective registry, including competitive athletes. HCM families only; no estimate for population-found carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: no deaths or aborted sudden deaths in 285 carriers across 7 sarcomere genes (34 TNNT2) before meeting HCM criteria (median follow-up 8.0 years); not reported by gene. TNNT2 has historically been linked to sudden death with mild hypertrophy, so this pooled figure is not gene-specific reassurance. After HCM diagnosis, sudden death, aborted sudden death, and appropriate ICD shocks 1.1% per year. AHA/ACC 2024: sudden death is rare in genotype-positive, phenotype-negative people; no arrhythmic events in 126 in a prospective registry, including competitive athletes. HCM families only; no estimate for population-found carriers.'
          }
        ],
        sources: [ 'tnnt2Lorenzini', 'tnnt2Aha2024' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'No TNNT2-specific penetrance estimate. Rare TNNT2 variants in 1,254 referred DCM patients against reference samples (sexes pooled): OR 12.16 (95% CI 8.15–17.75), etiological fraction 0.92; no truncating variants in cases. Penetrance by late adulthood 35.0% (95% CI 21.6–56.7%) for pathogenic DCM-gene variants, mostly other genes (McGurk Table S15; sexes pooled). DCM-gene carriers (34% TTN, TNNT2 a minority; sexes pooled): OR 3.66 (95% CI 2.24–5.81) for cardiomyopathy or heart failure. Population: about 1 in 340 women.'
          },
          {
            label: 'Men',
            text: 'No TNNT2-specific penetrance estimate. Rare TNNT2 variants in 1,254 referred DCM patients against reference samples (sexes pooled): OR 12.16 (95% CI 8.15–17.75), etiological fraction 0.92; no truncating variants in cases. Penetrance by late adulthood 35.0% (95% CI 21.6–56.7%) for pathogenic DCM-gene variants, mostly other genes (McGurk Table S15; sexes pooled). DCM-gene carriers (34% TTN, TNNT2 a minority; sexes pooled): OR 3.66 (95% CI 2.24–5.81) for cardiomyopathy or heart failure. Population: about 1 in 160 men.'
          }
        ],
        sources: [ 'tnnt2McGurk', 'tnnt2Bourfiss', 'tnnt2ActionDcm', 'tnnt2Atlas' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Screen with ECG and echocardiography here; refer phenotype, symptoms, or high-risk history.',
      summary: 'Repeat every 3–5 years while normal and offer relatives testing.',
      steps: [
        {
          title: 'Confirm the variant and family history',
          decision: 'Penetrance is several times higher when found through an affected relative than by panel testing alone.',
          actions: [
            [
              'At result',
              'Confirm pathogenic or likely pathogenic; a variant of uncertain significance should not drive care. Penetrance by late adulthood is about 23% for pathogenic and 7% for likely pathogenic HCM-gene variants (McGurk Table S15), and far lower for some recurrent variants: in UK Biobank most TNNT2 carriers had c.862C>T (p.Arg288Cys), with very few diagnoses. Ask the laboratory for variant-level penetrance data.',
              [ 'tnnt2McGurk', 'tnnt2Bourfiss', 'acmg' ]
            ],
            [
              'At result',
              'Take a three-generation history of HCM, DCM, heart failure, transplant, and sudden or unexplained death, with ages.',
              [ 'tnnt2Aha2024', 'tnnt2Hrs2022' ]
            ],
            [
              'Every few years',
              'Ask the laboratory about reclassification; a downgrade to uncertain significance changes family testing.',
              [ 'tnnt2Aha2024' ]
            ]
          ]
        },
        {
          title: 'Order baseline ECG and echocardiogram',
          decision: 'Ask for maximal LV wall thickness in mm, LV end-diastolic diameter, and LVEF in % on every report; 13–14 mm can establish HCM in a carrier.',
          actions: [
            [
              'At result',
              'Clinical assessment, 12-lead ECG, and transthoracic echocardiogram.',
              [ 'tnnt2Aha2024', 'tnnt2ActionHcm' ]
            ],
            [
              'Inconclusive echo, borderline wall thickness, or poor windows',
              'Order cardiac MRI (AHA/ACC class 1 when echo is inconclusive; ESC 2023 class IIa contrast MRI for early disease in phenotype-negative carriers).',
              [ 'tnnt2Aha2024', 'tnnt2EscComment' ]
            ],
            [
              'Wall thickness 13 mm or more, LVEF below 50%, or abnormal ECG',
              'Refer to cardiology, ideally an HCM center.',
              [ 'tnnt2Aha2024', 'tnnt2Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Repeat screening while normal',
          decision: 'Book the next study before the patient leaves; bring it forward for symptoms.',
          actions: [
            [
              'Adults with normal studies',
              'AHA/ACC 2024: ECG and echocardiogram every 3–5 years (class 1). ESC 2023: every 1–3 years before age 60 years, then every 3–5 years, continued to old age.',
              [ 'tnnt2Aha2024', 'tnnt2ActionHcm', 'tnnt2Esc2023' ]
            ],
            [
              'Age 50 years and older',
              'Continue at the same interval unless cardiology advises stopping; many physicians stop near 50 years, but conversion continues in adults.',
              [ 'tnnt2Aha2024', 'tnnt2Lorenzini' ]
            ],
            [
              'Abnormal ECG or subtle imaging changes without hypertrophy',
              'Shorten the interval (a 2024 review suggests imaging every 6–12 months) and involve cardiology. An abnormal ECG raised HCM hazard about 4-fold.',
              [ 'tnnt2Lorenzini', 'tnnt2Lopes2024' ]
            ],
            [
              'DCM in the family',
              'ECG and echocardiogram every 2–3 years from age 20 to 50 years, then every 5 years.',
              [ 'tnnt2Hfsa2018' ]
            ],
            [
              'Found by panel testing, no affected relative',
              'Same interval; no guideline has adopted a lighter schedule. ESC 2023: penetrance outside affected families is likely much lower, and the benefits and harms of screening remain under evaluation.',
              [ 'tnnt2Topriceanu', 'tnnt2Aha2024', 'tnnt2Esc2023' ]
            ]
          ]
        },
        {
          title: 'Advise on activity and prevention',
          decision: 'Most carriers without hypertrophy need no restriction.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sport of any intensity is reasonable (class 2a). No routine ambulatory ECG or exercise testing unless for pre-participation screening or a family history of high sudden-death risk.',
              [ 'tnnt2Aha2024' ]
            ],
            [
              'Phenotype-negative',
              'Do not recommend a primary-prevention ICD (class 3, no benefit) or preventive medication for the variant alone.',
              [ 'tnnt2Aha2024' ]
            ],
            [
              'Hypertension',
              'Treat as usual and account for it when reading wall thickness; carriers with hypertension or valve disease reached 13 mm or more more often (5 of 12 against 4 of 37).',
              [ 'tnnt2DeMarvao' ]
            ]
          ]
        },
        {
          title: 'Refer when a phenotype appears',
          decision: 'Cardiology owns diagnosis, sudden-death risk, ICD, and treatment.',
          actions: [
            [
              'HCM diagnosed',
              'Refer to an HCM center (class 2a). Expect sudden-death risk review (prior arrest or sustained VT, arrhythmic syncope, family sudden death, wall thickness, LVEF, apical aneurysm, NSVT on 24–48 hour ambulatory ECG) and echocardiogram and ECG every 1–2 years. Tell the HCM team the gene: thin-filament HCM carried more cardiac arrest (HR 2.02) and transplant or LVAD (HR 2.18), and TNNT2 codons 92–94 more arrhythmic or advanced heart-failure events; no guideline adjusts ICD thresholds by gene.',
              [ 'tnnt2Aha2024', 'tnnt2ThinShare' ]
            ],
            [
              'HCM with a major risk factor',
              'An ICD is reasonable (class 2a) with sudden HCM death in a close relative at 50 years or younger, wall thickness 30 mm or more, arrhythmic syncope, apical aneurysm, or LVEF below 50%. From age 16 years, the HCM Risk-SCD 5-year estimate supports shared decisions; MRI with LGE helps when uncertain.',
              [ 'tnnt2Aha2024', 'tnnt2EscComment' ]
            ],
            [
              'Symptoms or outflow obstruction',
              'Cardiology manages beta-blockers, disopyramide, or a cardiac myosin inhibitor; septal reduction only at experienced centers.',
              [ 'tnnt2Aha2024', 'tnnt2ActionHcm' ]
            ],
            [
              'LVEF below 50% or LV dilation',
              'Refer for DCM care: guideline-directed heart-failure therapy, and an ICD for symptomatic heart failure with LVEF 35% or less after more than 3 months of optimal therapy. TNNT2 is not a high-risk DCM genotype (ESC 2023, ClinGen), so usual ICD criteria apply.',
              [ 'tnnt2ActionDcm', 'tnnt2EscComment' ]
            ]
          ]
        },
        {
          title: 'Refer sooner for these triggers',
          decision: 'Refer even after a normal last study.',
          actions: [
            [
              'Syncope, exertional chest pain, breathlessness, or palpitations',
              'Arrange prompt cardiology review with extended ambulatory ECG monitoring.',
              [ 'tnnt2Aha2024' ]
            ],
            [
              'Sudden death in a close relative at 50 years or younger',
              'Refer to an HCM center for ambulatory ECG and exercise testing, even if phenotype-negative.',
              [ 'tnnt2Aha2024' ]
            ],
            [
              'Planning pregnancy or pregnant with HCM',
              'Coordinate cardiology and obstetrics, with maternal-fetal medicine if high risk. Offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025). Pregnancy is generally safe in stable HCM (class 2a); use selected beta-blockers (not atenolol) with fetal growth monitoring; mavacamten is contraindicated (potential teratogenicity).',
              [ 'tnnt2Aha2024', 'tnnt2EscPregnancy' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'First-degree relatives',
              'Offer cascade testing with genetic counseling, plus ECG and echocardiogram (class 1). Relatives who test negative need no ongoing screening unless the variant is downgraded (class 3, no benefit).',
              [ 'tnnt2Aha2024', 'tnnt2Hrs2022' ]
            ],
            [
              'Children',
              'Predictive testing from about age 10–12 years, earlier with early-onset family disease. Carrier children: ECG and echocardiogram every 1–2 years (class 1) under pediatric cardiology.',
              [ 'tnnt2Hrs2022', 'tnnt2Aha2024' ]
            ],
            [
              'Planning a family',
              'Offer preconception and prenatal genetic counseling (class 1), including preimplantation, prenatal, and postnatal testing.',
              [ 'tnnt2Aha2024' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Screen with ECG and echocardiography here; refer phenotype, symptoms, or high-risk history.',
      summary: 'Repeat every 3–5 years while normal and offer relatives testing.',
      steps: [
        {
          title: 'Confirm the variant and family history',
          decision: 'Penetrance is several times higher when found through an affected relative than by panel testing alone.',
          actions: [
            [
              'At result',
              'Confirm pathogenic or likely pathogenic; a variant of uncertain significance should not drive care. Penetrance by late adulthood is about 23% for pathogenic and 7% for likely pathogenic HCM-gene variants (McGurk Table S15), and far lower for some recurrent variants: in UK Biobank most TNNT2 carriers had c.862C>T (p.Arg288Cys), with very few diagnoses. Ask the laboratory for variant-level penetrance data.',
              [ 'tnnt2McGurk', 'tnnt2Bourfiss', 'acmg' ]
            ],
            [
              'At result',
              'Take a three-generation history of HCM, DCM, heart failure, transplant, and sudden or unexplained death, with ages.',
              [ 'tnnt2Aha2024', 'tnnt2Hrs2022' ]
            ],
            [
              'Every few years',
              'Ask the laboratory about reclassification; a downgrade to uncertain significance changes family testing.',
              [ 'tnnt2Aha2024' ]
            ]
          ]
        },
        {
          title: 'Order baseline ECG and echocardiogram',
          decision: 'Ask for maximal LV wall thickness in mm, LV end-diastolic diameter, and LVEF in % on every report; 13–14 mm can establish HCM in a carrier.',
          actions: [
            [
              'At result',
              'Clinical assessment, 12-lead ECG, and transthoracic echocardiogram.',
              [ 'tnnt2Aha2024', 'tnnt2ActionHcm' ]
            ],
            [
              'Inconclusive echo, borderline wall thickness, or poor windows',
              'Order cardiac MRI (AHA/ACC class 1 when echo is inconclusive; ESC 2023 class IIa contrast MRI for early disease in phenotype-negative carriers).',
              [ 'tnnt2Aha2024', 'tnnt2EscComment' ]
            ],
            [
              'Wall thickness 13 mm or more, LVEF below 50%, or abnormal ECG',
              'Refer to cardiology, ideally an HCM center.',
              [ 'tnnt2Aha2024', 'tnnt2Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Repeat screening while normal',
          decision: 'Book the next study before the patient leaves; bring it forward for symptoms.',
          actions: [
            [
              'Adults with normal studies',
              'AHA/ACC 2024: ECG and echocardiogram every 3–5 years (class 1). ESC 2023: every 1–3 years before age 60 years, then every 3–5 years, continued to old age.',
              [ 'tnnt2Aha2024', 'tnnt2ActionHcm', 'tnnt2Esc2023' ]
            ],
            [
              'Age 50 years and older',
              'Continue at the same interval unless cardiology advises stopping; many physicians stop near 50 years, but conversion continues in adults.',
              [ 'tnnt2Aha2024', 'tnnt2Lorenzini' ]
            ],
            [
              'Abnormal ECG or subtle imaging changes without hypertrophy',
              'Shorten the interval (a 2024 review suggests imaging every 6–12 months) and involve cardiology. An abnormal ECG raised HCM hazard about 4-fold.',
              [ 'tnnt2Lorenzini', 'tnnt2Lopes2024' ]
            ],
            [
              'DCM in the family',
              'ECG and echocardiogram every 2–3 years from age 20 to 50 years, then every 5 years.',
              [ 'tnnt2Hfsa2018' ]
            ],
            [
              'Found by panel testing, no affected relative',
              'Same interval; no guideline has adopted a lighter schedule. ESC 2023: penetrance outside affected families is likely much lower, and the benefits and harms of screening remain under evaluation.',
              [ 'tnnt2Topriceanu', 'tnnt2Aha2024', 'tnnt2Esc2023' ]
            ]
          ]
        },
        {
          title: 'Advise on activity and prevention',
          decision: 'Most carriers without hypertrophy need no restriction.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sport of any intensity is reasonable (class 2a). No routine ambulatory ECG or exercise testing unless for pre-participation screening or a family history of high sudden-death risk.',
              [ 'tnnt2Aha2024' ]
            ],
            [
              'Phenotype-negative',
              'Do not recommend a primary-prevention ICD (class 3, no benefit) or preventive medication for the variant alone.',
              [ 'tnnt2Aha2024' ]
            ],
            [
              'Hypertension',
              'Treat as usual and account for it when reading wall thickness; carriers with hypertension or valve disease reached 13 mm or more more often (5 of 12 against 4 of 37).',
              [ 'tnnt2DeMarvao' ]
            ]
          ]
        },
        {
          title: 'Refer when a phenotype appears',
          decision: 'Cardiology owns diagnosis, sudden-death risk, ICD, and treatment.',
          actions: [
            [
              'HCM diagnosed',
              'Refer to an HCM center (class 2a). Expect sudden-death risk review (prior arrest or sustained VT, arrhythmic syncope, family sudden death, wall thickness, LVEF, apical aneurysm, NSVT on 24–48 hour ambulatory ECG) and echocardiogram and ECG every 1–2 years. Tell the HCM team the gene: thin-filament HCM carried more cardiac arrest (HR 2.02) and transplant or LVAD (HR 2.18), and TNNT2 codons 92–94 more arrhythmic or advanced heart-failure events; no guideline adjusts ICD thresholds by gene.',
              [ 'tnnt2Aha2024', 'tnnt2ThinShare' ]
            ],
            [
              'HCM with a major risk factor',
              'An ICD is reasonable (class 2a) with sudden HCM death in a close relative at 50 years or younger, wall thickness 30 mm or more, arrhythmic syncope, apical aneurysm, or LVEF below 50%. From age 16 years, the HCM Risk-SCD 5-year estimate supports shared decisions; MRI with LGE helps when uncertain.',
              [ 'tnnt2Aha2024', 'tnnt2EscComment' ]
            ],
            [
              'Symptoms or outflow obstruction',
              'Cardiology manages beta-blockers, disopyramide, or a cardiac myosin inhibitor; septal reduction only at experienced centers.',
              [ 'tnnt2Aha2024', 'tnnt2ActionHcm' ]
            ],
            [
              'LVEF below 50% or LV dilation',
              'Refer for DCM care: guideline-directed heart-failure therapy, and an ICD for symptomatic heart failure with LVEF 35% or less after more than 3 months of optimal therapy. TNNT2 is not a high-risk DCM genotype (ESC 2023, ClinGen), so usual ICD criteria apply.',
              [ 'tnnt2ActionDcm', 'tnnt2EscComment' ]
            ]
          ]
        },
        {
          title: 'Refer sooner for these triggers',
          decision: 'Refer even after a normal last study.',
          actions: [
            [
              'Syncope, exertional chest pain, breathlessness, or palpitations',
              'Arrange prompt cardiology review with extended ambulatory ECG monitoring.',
              [ 'tnnt2Aha2024' ]
            ],
            [
              'Sudden death in a close relative at 50 years or younger',
              'Refer to an HCM center for ambulatory ECG and exercise testing, even if phenotype-negative.',
              [ 'tnnt2Aha2024' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'First-degree relatives',
              'Offer cascade testing with genetic counseling, plus ECG and echocardiogram (class 1). Relatives who test negative need no ongoing screening unless the variant is downgraded (class 3, no benefit).',
              [ 'tnnt2Aha2024', 'tnnt2Hrs2022' ]
            ],
            [
              'Children',
              'Predictive testing from about age 10–12 years, earlier with early-onset family disease. Carrier children: ECG and echocardiogram every 1–2 years (class 1) under pediatric cardiology.',
              [ 'tnnt2Hrs2022', 'tnnt2Aha2024' ]
            ],
            [
              'Planning a family',
              'Offer preconception and prenatal genetic counseling (class 1), including preimplantation, prenatal, and postnatal testing.',
              [ 'tnnt2Aha2024' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: {
    title: 'Other associated conditions',
    items: [
      {
        name: 'Restrictive and arrhythmogenic cardiomyopathy',
        text: 'Restrictive cardiomyopathy is reported but not curated by ClinGen; ClinGen found no relationship with arrhythmogenic right ventricular cardiomyopathy (2019). No screening beyond the main plan.',
        sources: [ 'tnnt2Validity' ]
      }
    ]
  },
  closingNote: 'With established HCM or DCM, cardiology sets imaging and rhythm follow-up; keep family testing and dates current here.',
  details: [
    {
      title: 'Severity',
      text: 'HCM ranges from no symptoms to heart failure, atrial fibrillation, stroke, and sudden death. In SHaRe, sarcomere-positive patients were diagnosed at median 37.5 against 51.1 years, and by age 50 years 29% against 14% had death, arrest, ICD therapy, transplant, atrial fibrillation, stroke, or advanced heart failure. Sudden death in HCM runs about 0.3–0.4% per year. Thin-filament HCM (TNNT2, TNNI3, ACTC1, TPM1, TNNC1; 488 patients) against thick-filament: ventricular arrhythmia HR 1.48 (95% CI 1.09–2.01), cardiac arrest HR 2.02 (95% CI 1.33–3.06), transplant or LVAD HR 2.18 (95% CI 1.3–3.65); TNNT2 residues 92–94 against other TNNT2 variants OR 3.02 (95% CI 1.17–7.49). In an earlier thin-filament cohort (53% TNNT2), new LV dysfunction ran 4.3% against 1.9% per year.',
      sources: [ 'tnnt2Share', 'tnnt2ActionHcm', 'tnnt2ThinShare', 'tnnt2Coppini' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for DCM 1D (March 2026); HCM Definitive in the 2019 ClinGen HCM gene review but not listed in the current gene-validity file; one of eight strong-evidence HCM genes (AHA/ACC 2024, HRS/EHRA). Strong Actionability for HCM and DCM. About 3% of monogenic DCM.',
      sources: [ 'tnnt2Validity', 'tnnt2Ingles', 'tnnt2ActionHcm', 'tnnt2ActionDcm', 'tnnt2Hrs2022' ]
    },
    {
      title: 'Genetic result and sudden-death risk',
      text: 'Sarcomere-positive HCM starts earlier, with more scar, arrhythmia, and heart failure, but adult ICD decisions do not use genotype (class 2b). Under 16 years, one of the two pediatric 5-year risk models (PRIMaCY) includes genotype.',
      sources: [ 'tnnt2Aha2024', 'tnnt2Lopes2024' ]
    },
    {
      title: 'If HCM develops',
      text: 'Mild to moderate exercise is recommended (class 1); vigorous or competitive exercise is decided annually with an expert, without universal restriction. An ICD is never placed only to allow sport.',
      sources: [ 'tnnt2Aha2024', 'tnnt2ActionHcm' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan. No separate pathway is established for biallelic TNNT2 variants. More than one sarcomere variant may mean more severe HCM, including sudden death, though genotype does not decide ICD use. If both partners carry a sarcomere variant, offer preconception genetic counseling.',
    sources: [ 'tnnt2Aha2024' ]
  },
  notes: [
    'The screening schedule follows the 2024 AHA/ACC/multisociety HCM guideline, read in full. ESC classes from the 2023 ESC cardiomyopathy guideline come from a Spanish Society of Cardiology commentary; the ESC screening interval for carriers (section 6.11) was read in the publisher PDF. GeneReviews (Hypertrophic Cardiomyopathy Overview) showed a bot check on NCBI Bookshelf and was not read.',
    'Penetrance depends on how the carrier was found. Family figures come from relatives followed in HCM clinics; population figures come from genotype-first cohorts such as UK Biobank, are pooled across sarcomere genes, and have few carriers with imaging. Neither applies exactly to a person found by a 163-gene panel, who may or may not have affected relatives.',
    'International guidance differs on the screening interval (AHA/ACC every 3–5 years in adults; ESC every 1–3 years before 60 years), on how long to screen, and on sudden-death risk tools: the AHA/ACC uses major risk factors with a 5-year risk estimate as an aid, while ESC weights its risk calculator more heavily. Neither sets a different schedule for population-found carriers.',
    'This page assumes a pathogenic or likely pathogenic variant. A variant of uncertain significance does not establish risk or justify cascade testing. Figures are cumulative, not remaining risk at the patient’s current age, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tnnt2Aha2024', 'tnnt2Esc2023', 'tnnt2EscComment', 'tnnt2Hrs2022', 'tnnt2ActionHcm', 'acmg' ],
  sources: {
    tnnt2Aha2024: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy',
      label: 'AHA/ACC · HCM guideline 2024',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Ommen et al., Circulation 2024. Full text read. Strong-evidence HCM genes; cascade testing and relative screening (class 1); genotype-positive, phenotype-negative screening every 1–2 years in children and 3–5 years in adults (class 1), sports of any intensity (2a), no ICD (3); 13–14 mm diagnostic with a positive genetic test; SCD risk assessment and ICD criteria; exercise and pregnancy recommendations.'
    },
    tnnt2Esc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC · Cardiomyopathies 2023',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Arbelo et al., Eur Heart J 2023. Publisher PDF read October 2026 for section 6.11: screening of P/LP carriers from childhood to old age, every 1–3 years with ECG and echocardiogram before age 60 years and every 3–5 years after; penetrance outside affected families likely much lower, benefits and harms of screening under evaluation. Carriers of the familial variant need clinical evaluation and usually ongoing surveillance.'
    },
    tnnt2EscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'SEC · ESC 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Professional society commentary',
      note: 'Rev Esp Cardiol. Source for ESC 2023 classes read secondhand: CMR in genotype-positive, phenotype-negative relatives (IIa B); family follow-up to age 50 years in sporadic cases (I B) and long-term with several affected members (IIa C); high-risk DCM genotypes LMNA, FLNC, RBM20, PLN, DSP, TMEM43; risk calculators; exercise.'
    },
    tnnt2Hrs2022: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'EHRA/HRS · Genetic testing consensus 2022',
      url: 'https://doi.org/10.1016/j.hrthm.2022.03.1225',
      type: 'International expert consensus',
      note: 'Wilde et al., Heart Rhythm and Europace 2022. Journal pre-proof read from an open repository. Eight strong-evidence HCM genes; cascade testing; predictive testing of children recommended from age 10–12 years and considered earlier with early-onset family disease; genotype-negative relatives leave screening; DCM gene tiers (MYH7 and TNNT2 strong, TNNI3 moderate).'
    },
    tnnt2Hfsa2018: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'HFSA/ACMG · Cardiomyopathy genetics 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US practice guideline',
      note: 'Hershberger et al., J Card Fail 2018. Table 2 screening intervals for at-risk relatives; for DCM, every 2–3 years from 20 to 50 years and every 5 years after 50. Cascade testing for P/LP variants (Level A).'
    },
    tnnt2ActionHcm: {
      title: 'Familial hypertrophic cardiomyopathy: ClinGen adult actionability summary (AC056)',
      label: 'ClinGen · HCM actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC056',
      type: 'Evidence summary',
      note: 'Strong Actionability for 15 genes including MYBPC3, MYH7, TNNT2, TNNI3. 11% penetrance in incidental carriers; gene shares in UK Biobank; adult HCM sudden death about 0.43% per year overall, 0.32% in 2015–2020; surveillance intervals and ICD thresholds. Literature searched to March 2026.'
    },
    tnnt2ActionDcm: {
      title: 'Dilated cardiomyopathy: ClinGen adult actionability summary',
      label: 'ClinGen · DCM actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC138',
      type: 'Evidence summary',
      note: 'Strong Actionability for 13 genes including MYH7 (4–5% of monogenic DCM) and TNNT2 (about 3%); TNNI3 is not covered. ICD for LVEF of 35% or less after more than 3 months of therapy; high-risk genotypes; guideline-directed heart-failure therapy. Literature searched to August 2025.'
    },
    tnnt2Validity: {
      title: 'ClinGen gene-disease validity: TNNT2',
      label: 'ClinGen · Gene validity',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:11949',
      type: 'Gene curation database',
      note: 'Classifications read from the live ClinGen gene-validity download on October 22–23, 2026.'
    },
    tnnt2Lorenzini: {
      title: 'Penetrance of hypertrophic cardiomyopathy in sarcomere protein mutation carriers',
      label: 'Lorenzini et al. · JACC 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7397507/',
      type: 'Family cohort study',
      note: '285 carriers from 156 families without HCM at first evaluation (median age 14.2 years; median follow-up 8.0 years). 15-year penetrance 46% overall; MYBPC3 43%, MYH7 66%, TNNT2 50%, TNNI3 17%; men 58%, women 33%. Predictors: male sex, abnormal ECG, age; no sudden deaths before HCM.'
    },
    tnnt2Topriceanu: {
      title: 'Meta-analysis of penetrance and systematic review on transition to disease in genetic hypertrophic cardiomyopathy',
      label: 'Topriceanu et al. · Circulation 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10775968/',
      type: 'Systematic review and meta-analysis',
      note: 'Family-study penetrance 57% in relatives (MYBPC3 55%, MYH7 64%, TNNT2 62%); about 11% in 1,397 population carriers at mean age 56 years; phenotype conversion by gene; suggests surveillance may differ for population-found carriers.'
    },
    tnnt2DeMarvao: {
      title: 'Phenotypic expression and outcomes in individuals with rare genetic variants of hypertrophic cardiomyopathy',
      label: 'de Marvao et al. · JACC 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8434420/',
      type: 'Genotype-first population cohort (UK Biobank)',
      note: 'P/LP HCM variants in 0.25% of 200,584 participants. LV wall thickness of 13 mm or more in 18.4% of 49 carriers with MRI; death or major cardiac event 21% by age 70 years against 12%; hazard ratio 1.69, heart failure 4.23; women 2.24, men 1.31. Pooled across eight sarcomere genes.'
    },
    tnnt2Bourfiss: {
      title: 'Prevalence and disease expression of pathogenic and likely pathogenic variants associated with inherited cardiomyopathies in the general population',
      label: 'Bourfiss et al. · Circ Genom Precis Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9770140/',
      type: 'Genotype-first population study (UK Biobank)',
      note: 'HCM-gene carriers 1 in 149, DCM-gene carriers 1 in 251. Cardiomyopathy or heart failure OR 3.03 (1.98–4.56) for HCM-gene and 3.66 (2.24–5.81) for DCM-gene carriers against matched controls; gene shares and recurrent variants. Reported percentages are internally inconsistent in places.'
    },
    tnnt2McGurk: {
      title: 'The penetrance of rare variants in cardiomyopathy-associated genes: a cross-sectional approach to estimating penetrance for secondary findings',
      label: 'McGurk et al. · Am J Hum Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10502871/',
      type: 'Cross-sectional penetrance study',
      note: 'Supplement workbook read. Table S15 (aggregate by curation): HCM pathogenic 22.5% (17.5–28.8%), likely pathogenic 6.9% (5.5–8.6%); DCM pathogenic 35.0% (21.6–56.7%); higher in men. Table S18 (HCM): TNNT2 missense 1.1% (0.8–1.4%), other protein-altering 20.7% (6.6–65.1%). Table S15 is used across the cardiomyopathy pages; Table S17 by age 80 years gives HCM 28% and 11%. Variant-specific estimates for MYBPC3 c.1504C>T and MYH7 c.3158G>A.'
    },
    tnnt2Lopes2021: {
      title: 'Prevalence of hypertrophic cardiomyopathy in the UK Biobank population',
      label: 'Lopes et al. · JAMA Cardiol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8047757/',
      type: 'Population imaging study',
      note: 'Cardiac MRI in 29,826 participants without hypertension: wall thickness of 15 mm or more in 0.11% (men 0.22%, women 0.04%). Not a genotype-first study; used here as the population comparison.'
    },
    tnnt2Share: {
      title: 'Genotype and lifetime burden of disease in hypertrophic cardiomyopathy: insights from SHaRe',
      label: 'Ho et al. · Circulation 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6170149/',
      type: 'International HCM registry',
      note: '4,591 patients with HCM. Sarcomere-positive patients diagnosed earlier (median 37.5 against 51.1 years); composite outcome by age 50 years 29% against 14%; ventricular arrhythmic composite hazard ratio 2.8; MYH7 higher risk than MYBPC3.'
    },
    tnnt2Atlas: {
      title: 'Reassessment of Mendelian gene pathogenicity using 7,855 cardiomyopathy cases and 60,706 reference samples: TNNT2 in the Atlas of Cardiac Genetic Variation',
      label: 'Walsh et al. · Genet Med 2017 · Atlas',
      url: 'https://www.cardiodb.org/acgv/acgv_gene_disease.php?gene=TNNT2&icc=HCM',
      type: 'Case-reference burden analysis',
      note: 'Atlas HCM and DCM gene pages read October 2026. HCM: 6,103 cases, OR 8.18 (6.34–10.55), etiological fraction 0.88; non-truncating 8.46 (6.45–11.07); truncating 6.04 (2.56–13.67). DCM: 1,254 cases, OR 12.16 (8.15–17.75), etiological fraction 0.92; no truncating variants in cases.'
    },
    tnnt2ThinShare: {
      title: 'Clinical characteristics and outcomes of hypertrophic cardiomyopathy associated with thin filament variants: insights from the SHaRe registry',
      label: 'Argirò et al. · Circ Genom Precis Med 2026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/42779549/',
      type: 'International HCM registry',
      note: 'Abstract read through Europe PMC. 488 thin-filament (TNNT2, TNNI3, ACTC1, TPM1, TNNC1) versus 3,494 thick-filament patients: HR 1.48 (1.09–2.01) ventricular arrhythmias, 2.02 (1.33–3.06) cardiac arrest, 2.18 (1.3–3.65) transplant or LVAD; TNNT2 residues 92–94 OR 3.02 (1.17–7.49) against other TNNT2 variants.'
    },
    tnnt2Coppini: {
      title: 'Clinical phenotype and outcome of hypertrophic cardiomyopathy associated with thin-filament gene mutations',
      label: 'Coppini et al. · J Am Coll Cardiol 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4270453/',
      type: 'Multicenter cohort',
      note: 'Full text read. 80 thin-filament probands (TNNT2 43, 53%) versus thick-filament adults: milder hypertrophy, new LV dysfunction 4.3% versus 1.9% per year, similar malignant arrhythmias.'
    },
    tnnt2Ingles: {
      title: 'Evaluating the clinical validity of hypertrophic cardiomyopathy genes',
      label: 'Ingles et al. · Circ Genom Precis Med 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6410971/',
      type: 'ClinGen gene curation study',
      note: 'ClinGen HCM Gene Curation Expert Panel: 8 definitive HCM genes including TNNT2. The October 2026 ClinGen gene page lists TNNT2 only for DCM 1D (Definitive, 03/04/2026) and ARVC (No Known Disease Relationship).'
    },
    tnnt2EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025 (PMID 40878294); supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. Section 5.2.9: atenolol not recommended.'
    },
    tnnt2Lopes2024: {
      title: 'Genetics of hypertrophic cardiomyopathy: key points',
      label: 'ACC · Lopes et al. summary 2024',
      url: 'https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/07/15/16/32/genetics-of-hypertrophic-cardiomyopathy',
      type: 'Secondary summary of review',
      note: 'ACC key points from Lopes, Ho, and Elliott, Eur Heart J 2024 (review not read directly). Screening every 6–12 months when preclinical features are present; TNNI3 least penetrant; sarcomere-positive HCM has more scar and arrhythmia; genotype hard to use in risk algorithms.'
    }
  }
};
