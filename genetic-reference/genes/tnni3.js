/* TNNI3: sarcomeric cardiomyopathy record, built October 2026. */
export default {
  symbol: 'TNNI3',
  meta: {
    full: 'troponin I3, cardiac type',
    sub: 'Hypertrophic and dilated cardiomyopathy',
    tags: 'HCM DCM RCM hypertrophic dilated restrictive cardiomyopathy cardiac troponin I thin filament sarcomere left ventricular hypertrophy LVH heart failure sudden cardiac death SCD ICD atrial fibrillation echocardiogram cardiac MRI cascade screening'
  },
  genotype: 'Heterozygous',
  summary: 'TNNI3 variants cause hypertrophic cardiomyopathy (HCM), less often restrictive or dilated cardiomyopathy. Among relatives in HCM families, about 60% of TNNI3 carriers have HCM when screened (meta-analysis, 115 carriers); of those with a normal first screen, about 1 in 6 (95% CI 7–39%, 39 carriers) developed it within 15 years. Population-found carriers have low penetrance.',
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
          family: '60% at screening (95% CI 29–85%; 115 relatives); 17% within 15 years after a normal screen (95% CI 7–39%; 39 carriers, from median age 14)',
          population: '11% at mean age 56 years (all sarcomere genes)',
          odds: '9.98 (95% CI 7.74–12.86)'
        },
        men: {
          family: '60% at screening (95% CI 29–85%; 115 relatives); 17% within 15 years after a normal screen (95% CI 7–39%; 39 carriers, from median age 14)',
          population: '11% at mean age 56 years (all sarcomere genes)',
          odds: '9.98 (95% CI 7.74–12.86)'
        }
      },
      {
        id: 'cm-hf',
        name: 'Cardiomyopathy or heart failure diagnosis',
        women: {
          family: 'Not established',
          population: '2% (1 of 50 TNNI3 carriers; no TNNI3-specific comparator)',
          odds: 'Not established'
        },
        men: {
          family: 'Not established',
          population: '2% (1 of 50 TNNI3 carriers; no TNNI3-specific comparator)',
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
          family: '0% over median 8 years (all sarcomere genes)',
          population: 'Not established',
          odds: 'Not established'
        },
        men: {
          family: '0% over median 8 years (all sarcomere genes)',
          population: 'Not established',
          odds: 'Not established'
        }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { family: 'Not established', population: 'Not established', odds: '2.84 (95% CI 1.20–5.79)' },
        men: { family: 'Not established', population: 'Not established', odds: '2.84 (95% CI 1.20–5.79)' }
      }
    ],
    note: 'All rows pool both sexes. Evidence gives figures by sex for hypertrophic cardiomyopathy (all sarcomere genes, not TNNI3-specific), death or major cardiac event (hazard ratios against noncarriers), and general-population dilated cardiomyopathy. Family HCM figures are TNNI3-specific; the sudden-death figure pools sarcomere genes. Population figures marked all sarcomere genes come from UK Biobank and similar cohorts. OR: frequency of rare TNNI3 variants in referred patient cohorts against reference samples; it measures enrichment in patients, not a carrier’s chance of disease. The pooled carrier-against-noncarrier OR for cardiomyopathy or heart failure (3.03, all HCM genes) is in the details.'
  },
  riskDetails: {
    notes: [],
    sections: [
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Relatives in HCM families',
            text: '285 carriers from 156 families without HCM at first screen (median age 14 years): 15-year penetrance 46% (95% CI 38–54%) across genes, 17% (95% CI 7–39%) for TNNI3 (39 carriers); HR 0.19 (95% CI 0.07–0.55) against MYBPC3. Predictors: male sex (HR 2.91, 95% CI 1.82–4.65), abnormal ECG (HR 4.02, 95% CI 2.51–6.44), age (HR 1.31 per 10 years). 2024 meta-analysis: cross-sectional penetrance in TNNI3 relatives pooled 60.3% (95% CI 28.6–85.2%) from 5 studies with 115 carriers (50 with hypertrophy), mean age at diagnosis 34.9 years (95% CI 21.7–48.1); its TNNI3 conversion figure is the Lorenzini 17% itself.'
          },
          {
            label: 'Carriers found by population sequencing',
            text: '1,397 incidental sarcomere carriers: about 11% with HCM at mean age 56 years (0% ARIC to 18% UK Biobank; not pooled, not gene-specific). UK Biobank MRI: wall thickness 13 mm or more in 9 of 49 (18.4%, 95% CI 9–32%), 15 mm or more in 3 (6.1%); recorded HCM in 18 of 493 (3.7%). Penetrance by late adulthood, HCM genes pooled: 22.5% (95% CI 17.5–28.8%) pathogenic, 6.9% (95% CI 5.5–8.6%) likely pathogenic (McGurk Table S15, aggregate across ages), higher in men. All rare TNNI3 missense variants in aggregate, including uncertain ones: 2.7% (95% CI 2.1–3.6%) (McGurk Table S18); not an estimate for a P/LP result.'
          },
          {
            label: 'Enrichment in patients',
            text: 'Rare TNNI3 variants in 6,047 referred HCM patients against reference samples: OR 9.98 (95% CI 7.74–12.86), etiological fraction 0.90; non-truncating 11.60 (95% CI 8.86–15.22); truncating 2.43 (95% CI 0.81–6.18), not significant.'
          },
          {
            label: 'Women',
            text: 'Family 15-year penetrance, all genes: 33% (95% CI 24–46%), lower than in men. The meta-analysis found no sex difference. No TNNI3-specific estimate. UK Biobank without hypertension: HCM (15 mm or more) in 0.04% of women.'
          },
          {
            label: 'Men',
            text: 'Family 15-year penetrance, all genes: 58% (95% CI 47–70%), higher than in women. The meta-analysis found no sex difference. No TNNI3-specific estimate. UK Biobank without hypertension: HCM (15 mm or more) in 0.22% of men.'
          },
          {
            label: 'Comparison',
            text: 'UK Biobank without hypertension: HCM (15 mm or more) in 0.11% (95% CI 0.08–0.15%; sexes pooled).'
          }
        ],
        sources: [ 'tnni3Lorenzini', 'tnni3Topriceanu', 'tnni3DeMarvao', 'tnni3McGurk', 'tnni3Lopes2021', 'tnni3Atlas' ]
      },
      {
        title: 'Cardiomyopathy or heart failure diagnosis',
        rows: [
          {
            label: 'Women',
            text: 'All HCM-gene carriers pooled (54% MYBPC3): OR 3.03 (95% CI 1.98–4.56) for cardiomyopathy or heart failure without prior ischemic disease, 200,643 UK Biobank exomes against 9,972 matched noncarriers; sexes pooled. TNNI3: 50 of 1,346 HCM-gene carriers (4%), 1 of 32 with a diagnosis; 35 of 800 DCM-gene carriers (4%). Cardiovascular death not significantly different.'
          },
          {
            label: 'Men',
            text: 'All HCM-gene carriers pooled (54% MYBPC3): OR 3.03 (95% CI 1.98–4.56) for cardiomyopathy or heart failure without prior ischemic disease, 200,643 UK Biobank exomes against 9,972 matched noncarriers; sexes pooled. TNNI3: 50 of 1,346 HCM-gene carriers (4%), 1 of 32 with a diagnosis; 35 of 800 DCM-gene carriers (4%). Cardiovascular death not significantly different.'
          }
        ],
        sources: [ 'tnni3Bourfiss' ]
      },
      {
        title: 'Death or major cardiac event',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 493 HCM-gene carriers, median follow-up 10.8 years: death or major adverse cardiac event (heart failure including cardiomyopathy, arrhythmia, stroke, cardiac arrest) by 70 years 21% (95% CI 16–25%) against 12%. HR 1.69 (95% CI 1.38–2.07); heart failure HR 4.23 (95% CI 3.07–5.83); arrhythmia HR 1.59 (95% CI 1.22–2.09). Eight sarcomere genes pooled. Against noncarrier women: HR 2.24 (95% CI 1.71–2.94), higher than in men (interaction P = 0.009).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 493 HCM-gene carriers, median follow-up 10.8 years: death or major adverse cardiac event (heart failure including cardiomyopathy, arrhythmia, stroke, cardiac arrest) by 70 years 21% (95% CI 16–25%) against 12%. HR 1.69 (95% CI 1.38–2.07); heart failure HR 4.23 (95% CI 3.07–5.83); arrhythmia HR 1.59 (95% CI 1.22–2.09). Eight sarcomere genes pooled. Against noncarrier men: HR 1.31 (95% CI 0.97–1.76), lower than in women (interaction P = 0.009).'
          }
        ],
        sources: [ 'tnni3DeMarvao' ]
      },
      {
        title: 'Sudden cardiac death before hypertrophy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: no deaths or aborted sudden deaths in 285 family carriers before HCM (median 8.0 years). After HCM: sudden death, aborted sudden death, and appropriate ICD shocks 1.1% per year. No arrhythmic events in 126 genotype-positive, phenotype-negative people in a registry, including competitive athletes.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: no deaths or aborted sudden deaths in 285 family carriers before HCM (median 8.0 years). After HCM: sudden death, aborted sudden death, and appropriate ICD shocks 1.1% per year. No arrhythmic events in 126 genotype-positive, phenotype-negative people in a registry, including competitive athletes.'
          }
        ],
        sources: [ 'tnni3Lorenzini', 'tnni3Aha2024' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'No TNNI3-specific penetrance estimate. Rare TNNI3 variants in 1,239 referred DCM patients against reference samples (sexes pooled): OR 2.84 (95% CI 1.20–5.79), etiological fraction 0.65; no truncating variants in cases. Pathogenic DCM-gene variants, mostly other genes (sexes pooled): 35.0% (95% CI 21.6–56.7%) by late adulthood (McGurk Table S15); OR 3.66 (95% CI 2.24–5.81) for cardiomyopathy or heart failure (34% TTN). General population: about 1 in 340 women.'
          },
          {
            label: 'Men',
            text: 'No TNNI3-specific penetrance estimate. Rare TNNI3 variants in 1,239 referred DCM patients against reference samples (sexes pooled): OR 2.84 (95% CI 1.20–5.79), etiological fraction 0.65; no truncating variants in cases. Pathogenic DCM-gene variants, mostly other genes (sexes pooled): 35.0% (95% CI 21.6–56.7%) by late adulthood (McGurk Table S15); OR 3.66 (95% CI 2.24–5.81) for cardiomyopathy or heart failure (34% TTN). General population: about 1 in 160 men.'
          }
        ],
        sources: [ 'tnni3McGurk', 'tnni3Bourfiss', 'tnni3ActionDcm', 'tnni3Atlas' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run ECG and echocardiography here; refer any phenotype to cardiology.',
      summary: 'Repeat every 3–5 years while normal and offer testing to relatives.',
      steps: [
        {
          title: 'Confirm result and family history',
          decision: 'Penetrance is several times higher in affected families.',
          actions: [
            [
              'At result',
              'Confirm pathogenic or likely pathogenic; a variant of uncertain significance should not drive care. Pooled HCM-gene penetrance by late adulthood: about 23% pathogenic, about 7% likely pathogenic (McGurk Table S15); some recurrent variants far lower.',
              [ 'tnni3McGurk', 'acmg' ]
            ],
            [
              'At result',
              'Three-generation history of HCM, DCM, heart failure, transplant, and sudden or unexplained death, with ages.',
              [ 'tnni3Aha2024', 'tnni3Hrs2022' ]
            ],
            [
              'Every few years',
              'Ask the laboratory about reclassification; a downgrade changes family testing.',
              [ 'tnni3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Order baseline ECG and echocardiogram',
          decision: 'Report maximal wall thickness (mm), LV end-diastolic diameter, and LVEF (%); 13–14 mm can establish HCM in a carrier.',
          actions: [
            [
              'At result',
              'Clinical assessment, 12-lead ECG, and echocardiogram.',
              [ 'tnni3Aha2024', 'tnni3ActionHcm' ]
            ],
            [
              'Echocardiogram inconclusive, borderline, or poor windows',
              'Cardiac MRI (AHA/ACC class 1; ESC 2023 supports contrast MRI in phenotype-negative relatives, class IIa).',
              [ 'tnni3Aha2024', 'tnni3EscComment' ]
            ],
            [
              'Wall thickness 13 mm or more, LVEF below 50%, or abnormal ECG',
              'Refer to cardiology, ideally an HCM center.',
              [ 'tnni3Aha2024', 'tnni3Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Repeat screening while normal',
          decision: 'Book the next study before the patient leaves.',
          actions: [
            [
              'Adults with normal studies',
              'ECG and echocardiogram every 3–5 years (AHA/ACC 2024, class 1), sooner with symptoms. ESC 2023: every 1–3 years before age 60 years, then every 3–5 years, continued to old age.',
              [ 'tnni3Aha2024', 'tnni3ActionHcm', 'tnni3Esc2023' ]
            ],
            [
              'Age 50 years and older',
              'Continue at the same interval unless cardiology advises stopping; conversion continues in adults.',
              [ 'tnni3Aha2024', 'tnni3Lorenzini' ]
            ],
            [
              'Abnormal ECG or subtle imaging changes without hypertrophy',
              'Shorten the interval with cardiology; imaging every 6–12 months is suggested.',
              [ 'tnni3Lorenzini', 'tnni3Lopes2024' ]
            ],
            [
              'Family has DCM rather than HCM',
              'ECG and echocardiogram every 2–3 years from 20 to 50 years, every 5 years after 50 (HFSA/ACMG).',
              [ 'tnni3Hfsa2018' ]
            ],
            [
              'Found by panel testing, no affected relative',
              'Same interval; less intensive surveillance may be reasonable, but no guideline has adopted it. ESC 2023: penetrance outside affected families is likely much lower, and the benefits and harms of screening remain under evaluation.',
              [ 'tnni3Topriceanu', 'tnni3Aha2024', 'tnni3Esc2023' ]
            ]
          ]
        },
        {
          title: 'Give activity and prevention advice',
          decision: 'Carriers without hypertrophy need no restriction.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sport of any intensity is reasonable (class 2a). No routine ambulatory ECG or exercise testing unless high-risk family history or pre-participation screening.',
              [ 'tnni3Aha2024' ]
            ],
            [
              'Phenotype-negative',
              'No primary-prevention ICD (class 3, no benefit) or preventive medication for the variant alone.',
              [ 'tnni3Aha2024' ]
            ],
            [
              'Hypertension',
              'Treat as usual and allow for it when reading wall thickness; 13 mm or more in 5 of 12 carriers with hypertension or valve disease against 4 of 37 without.',
              [ 'tnni3DeMarvao' ]
            ]
          ]
        },
        {
          title: 'Refer when a phenotype appears',
          decision: 'Cardiology owns risk stratification, ICD, and treatment.',
          actions: [
            [
              'HCM diagnosed',
              'Refer to an HCM center (class 2a). Sudden-death risk at diagnosis and every 1–2 years: prior arrest or sustained VT, arrhythmic syncope, family sudden death, wall thickness, LVEF, apical aneurysm, NSVT on 24–48-hour monitoring. ECG and echocardiogram every 1–2 years.',
              [ 'tnni3Aha2024' ]
            ],
            [
              'HCM with a major risk factor',
              'ICD reasonable with HCM sudden death in a close relative aged 50 years or younger, wall thickness 30 mm or more, arrhythmic syncope, apical aneurysm, or LVEF below 50% (class 2a). From 16 years, HCM Risk-SCD supports the decision; MRI with LGE when uncertain.',
              [ 'tnni3Aha2024', 'tnni3EscComment' ]
            ],
            [
              'HCM with symptoms or outflow obstruction',
              'Cardiology manages beta-blockers, disopyramide, cardiac myosin inhibitors, and septal reduction at experienced centers.',
              [ 'tnni3Aha2024', 'tnni3ActionHcm' ]
            ],
            [
              'LVEF below 50% or LV dilation',
              'Refer for DCM care: guideline-directed therapy; ICD for symptomatic heart failure with LVEF 35% or less after more than 3 months of optimal therapy. Not an ESC 2023 or ClinGen high-risk DCM genotype, so usual criteria apply.',
              [ 'tnni3ActionDcm', 'tnni3EscComment' ]
            ]
          ]
        },
        {
          title: 'Refer sooner for these triggers',
          decision: 'Even when the last study was normal.',
          actions: [
            [
              'Syncope, exertional chest pain, breathlessness, or palpitations',
              'Prompt cardiology review with extended ambulatory ECG monitoring.',
              [ 'tnni3Aha2024' ]
            ],
            [
              'Sudden death in a close relative aged 50 years or younger',
              'Refer to an HCM center for ambulatory ECG and exercise testing, even if phenotype-negative.',
              [ 'tnni3Aha2024' ]
            ],
            [
              'Pregnant or planning pregnancy with HCM',
              'Coordinate cardiology and obstetrics, with maternal-fetal medicine if high risk. Offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025). Generally safe in stable HCM (class 2a); selected beta-blockers (not atenolol) with fetal growth monitoring; mavacamten contraindicated (teratogenicity).',
              [ 'tnni3Aha2024', 'tnni3EscPregnancy' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance.',
          actions: [
            [
              'First-degree relatives',
              'Cascade testing with genetic counseling, plus ECG and echocardiogram (class 1). Negative relatives need no ongoing screening unless the variant is downgraded (class 3, no benefit).',
              [ 'tnni3Aha2024', 'tnni3Hrs2022' ]
            ],
            [
              'Children',
              'Predictive testing from about 10–12 years, earlier with early-onset family disease. Carrier children: ECG and echocardiogram every 1–2 years under pediatric cardiology (class 1).',
              [ 'tnni3Hrs2022', 'tnni3Aha2024' ]
            ],
            [
              'Planning a family',
              'Preconception and prenatal genetic counseling (class 1), including preimplantation, prenatal, and postnatal testing.',
              [ 'tnni3Aha2024' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run ECG and echocardiography here; refer any phenotype to cardiology.',
      summary: 'Repeat every 3–5 years while normal and offer testing to relatives.',
      steps: [
        {
          title: 'Confirm result and family history',
          decision: 'Penetrance is several times higher in affected families.',
          actions: [
            [
              'At result',
              'Confirm pathogenic or likely pathogenic; a variant of uncertain significance should not drive care. Pooled HCM-gene penetrance by late adulthood: about 23% pathogenic, about 7% likely pathogenic (McGurk Table S15); some recurrent variants far lower.',
              [ 'tnni3McGurk', 'acmg' ]
            ],
            [
              'At result',
              'Three-generation history of HCM, DCM, heart failure, transplant, and sudden or unexplained death, with ages.',
              [ 'tnni3Aha2024', 'tnni3Hrs2022' ]
            ],
            [
              'Every few years',
              'Ask the laboratory about reclassification; a downgrade changes family testing.',
              [ 'tnni3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Order baseline ECG and echocardiogram',
          decision: 'Report maximal wall thickness (mm), LV end-diastolic diameter, and LVEF (%); 13–14 mm can establish HCM in a carrier.',
          actions: [
            [
              'At result',
              'Clinical assessment, 12-lead ECG, and echocardiogram.',
              [ 'tnni3Aha2024', 'tnni3ActionHcm' ]
            ],
            [
              'Echocardiogram inconclusive, borderline, or poor windows',
              'Cardiac MRI (AHA/ACC class 1; ESC 2023 supports contrast MRI in phenotype-negative relatives, class IIa).',
              [ 'tnni3Aha2024', 'tnni3EscComment' ]
            ],
            [
              'Wall thickness 13 mm or more, LVEF below 50%, or abnormal ECG',
              'Refer to cardiology, ideally an HCM center.',
              [ 'tnni3Aha2024', 'tnni3Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Repeat screening while normal',
          decision: 'Book the next study before the patient leaves.',
          actions: [
            [
              'Adults with normal studies',
              'ECG and echocardiogram every 3–5 years (AHA/ACC 2024, class 1), sooner with symptoms. ESC 2023: every 1–3 years before age 60 years, then every 3–5 years, continued to old age.',
              [ 'tnni3Aha2024', 'tnni3ActionHcm', 'tnni3Esc2023' ]
            ],
            [
              'Age 50 years and older',
              'Continue at the same interval unless cardiology advises stopping; conversion continues in adults.',
              [ 'tnni3Aha2024', 'tnni3Lorenzini' ]
            ],
            [
              'Abnormal ECG or subtle imaging changes without hypertrophy',
              'Shorten the interval with cardiology; imaging every 6–12 months is suggested.',
              [ 'tnni3Lorenzini', 'tnni3Lopes2024' ]
            ],
            [
              'Family has DCM rather than HCM',
              'ECG and echocardiogram every 2–3 years from 20 to 50 years, every 5 years after 50 (HFSA/ACMG).',
              [ 'tnni3Hfsa2018' ]
            ],
            [
              'Found by panel testing, no affected relative',
              'Same interval; less intensive surveillance may be reasonable, but no guideline has adopted it. ESC 2023: penetrance outside affected families is likely much lower, and the benefits and harms of screening remain under evaluation.',
              [ 'tnni3Topriceanu', 'tnni3Aha2024', 'tnni3Esc2023' ]
            ]
          ]
        },
        {
          title: 'Give activity and prevention advice',
          decision: 'Carriers without hypertrophy need no restriction.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sport of any intensity is reasonable (class 2a). No routine ambulatory ECG or exercise testing unless high-risk family history or pre-participation screening.',
              [ 'tnni3Aha2024' ]
            ],
            [
              'Phenotype-negative',
              'No primary-prevention ICD (class 3, no benefit) or preventive medication for the variant alone.',
              [ 'tnni3Aha2024' ]
            ],
            [
              'Hypertension',
              'Treat as usual and allow for it when reading wall thickness; 13 mm or more in 5 of 12 carriers with hypertension or valve disease against 4 of 37 without.',
              [ 'tnni3DeMarvao' ]
            ]
          ]
        },
        {
          title: 'Refer when a phenotype appears',
          decision: 'Cardiology owns risk stratification, ICD, and treatment.',
          actions: [
            [
              'HCM diagnosed',
              'Refer to an HCM center (class 2a). Sudden-death risk at diagnosis and every 1–2 years: prior arrest or sustained VT, arrhythmic syncope, family sudden death, wall thickness, LVEF, apical aneurysm, NSVT on 24–48-hour monitoring. ECG and echocardiogram every 1–2 years.',
              [ 'tnni3Aha2024' ]
            ],
            [
              'HCM with a major risk factor',
              'ICD reasonable with HCM sudden death in a close relative aged 50 years or younger, wall thickness 30 mm or more, arrhythmic syncope, apical aneurysm, or LVEF below 50% (class 2a). From 16 years, HCM Risk-SCD supports the decision; MRI with LGE when uncertain.',
              [ 'tnni3Aha2024', 'tnni3EscComment' ]
            ],
            [
              'HCM with symptoms or outflow obstruction',
              'Cardiology manages beta-blockers, disopyramide, cardiac myosin inhibitors, and septal reduction at experienced centers.',
              [ 'tnni3Aha2024', 'tnni3ActionHcm' ]
            ],
            [
              'LVEF below 50% or LV dilation',
              'Refer for DCM care: guideline-directed therapy; ICD for symptomatic heart failure with LVEF 35% or less after more than 3 months of optimal therapy. Not an ESC 2023 or ClinGen high-risk DCM genotype, so usual criteria apply.',
              [ 'tnni3ActionDcm', 'tnni3EscComment' ]
            ]
          ]
        },
        {
          title: 'Refer sooner for these triggers',
          decision: 'Even when the last study was normal.',
          actions: [
            [
              'Syncope, exertional chest pain, breathlessness, or palpitations',
              'Prompt cardiology review with extended ambulatory ECG monitoring.',
              [ 'tnni3Aha2024' ]
            ],
            [
              'Sudden death in a close relative aged 50 years or younger',
              'Refer to an HCM center for ambulatory ECG and exercise testing, even if phenotype-negative.',
              [ 'tnni3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance.',
          actions: [
            [
              'First-degree relatives',
              'Cascade testing with genetic counseling, plus ECG and echocardiogram (class 1). Negative relatives need no ongoing screening unless the variant is downgraded (class 3, no benefit).',
              [ 'tnni3Aha2024', 'tnni3Hrs2022' ]
            ],
            [
              'Children',
              'Predictive testing from about 10–12 years, earlier with early-onset family disease. Carrier children: ECG and echocardiogram every 1–2 years under pediatric cardiology (class 1).',
              [ 'tnni3Hrs2022', 'tnni3Aha2024' ]
            ],
            [
              'Planning a family',
              'Preconception and prenatal genetic counseling (class 1), including preimplantation, prenatal, and postnatal testing.',
              [ 'tnni3Aha2024' ]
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
        name: 'Restrictive cardiomyopathy',
        text: 'TNNI3 causes idiopathic restrictive cardiomyopathy, in HCM families or de novo in young patients; 6 of 9 unrelated patients carried a TNNI3 variant. Not ClinGen-curated. Refer if the echocardiogram suggests restrictive physiology.',
        sources: [ 'tnni3Mogensen' ]
      },
      {
        name: 'Arrhythmogenic right ventricular cardiomyopathy',
        text: 'ClinGen: no known relationship (2019).',
        sources: [ 'tnni3Validity' ]
      }
    ]
  },
  closingNote: 'With HCM or DCM, the treating cardiologist sets the imaging and rhythm schedule; keep family testing and follow-up dates current here.',
  details: [
    {
      title: 'Severity',
      text: 'In HCM patients, a sarcomere variant meant diagnosis at median 37.5 years against 51.1 years, and 29% against 14% reached death, arrest, ICD therapy, transplant, atrial fibrillation, stroke, or advanced heart failure by 50 years. Sudden death in HCM: about 0.3–0.4% per year. The two TNNI3 penetrance estimates (about 60% at screening, 17% over 15 years after a normal screen) measure different things and rest on small numbers.',
      sources: [ 'tnni3Share', 'tnni3ActionHcm' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for HCM (September 2017); Strong for dominant DCM (DCM 1FF; March 2026, up from Moderate). Adult actionability for HCM: Strong; TNNI3 is not in the DCM actionability report. HRS/EHRA: moderate-evidence DCM gene.',
      sources: [ 'tnni3Validity', 'tnni3ActionHcm', 'tnni3Hrs2022' ]
    },
    {
      title: 'Genetic result and sudden-death risk',
      text: 'Sarcomere-positive HCM starts earlier, with more scar, arrhythmia, and heart failure, but genotype does not decide an adult ICD (class 2b). Under 16 years, one of the pediatric risk tools (PRIMaCY) includes genotype; HCM Risk-Kids does not.',
      sources: [ 'tnni3Aha2024', 'tnni3Lopes2024' ]
    },
    {
      title: 'If HCM develops',
      text: 'Mild to moderate exercise is recommended (class 1); vigorous or competitive exercise is decided annually with an expert, without universal restriction. An ICD is never placed only to allow sport.',
      sources: [ 'tnni3Aha2024', 'tnni3ActionHcm' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan. Biallelic TNNI3 variants cause recessive dilated cardiomyopathy (DCM 2A; ClinGen Strong, March 2026), usually evident before adulthood, so this matters mainly for reproduction. More than one sarcomere variant may mean more severe HCM. If both partners carry a TNNI3 variant, offer preconception genetic counseling.',
    sources: [ 'tnni3Validity', 'tnni3Aha2024' ]
  },
  notes: [
    'The screening schedule follows the 2024 AHA/ACC/multisociety HCM guideline, read in full. ESC classes from the 2023 ESC cardiomyopathy guideline come from a Spanish Society of Cardiology commentary; the ESC screening interval for carriers (section 6.11) was read in the publisher PDF. GeneReviews (Hypertrophic Cardiomyopathy Overview) showed a bot check on NCBI Bookshelf and was not read.',
    'Penetrance depends on how the carrier was found. Family figures come from relatives followed in HCM clinics; population figures come from genotype-first cohorts such as UK Biobank, are pooled across sarcomere genes, and have few carriers with imaging. Neither applies exactly to a person found by a 163-gene panel, who may or may not have affected relatives.',
    'International guidance differs on the screening interval (AHA/ACC every 3–5 years in adults; ESC every 1–3 years before 60 years), on how long to screen, and on sudden-death risk tools: the AHA/ACC uses major risk factors with a 5-year risk estimate as an aid, while ESC weights its risk calculator more heavily. Neither sets a different schedule for population-found carriers.',
    'This page assumes a pathogenic or likely pathogenic variant. A variant of uncertain significance does not establish risk or justify cascade testing. Figures are cumulative, not remaining risk at the patient’s current age, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tnni3Aha2024', 'tnni3Esc2023', 'tnni3EscComment', 'tnni3Hrs2022', 'tnni3ActionHcm', 'acmg' ],
  sources: {
    tnni3Aha2024: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy',
      label: 'AHA/ACC · HCM guideline 2024',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Ommen et al., Circulation 2024. Full text read. Strong-evidence HCM genes; cascade testing and relative screening (class 1); genotype-positive, phenotype-negative screening every 1–2 years in children and 3–5 years in adults (class 1), sports of any intensity (2a), no ICD (3); 13–14 mm diagnostic with a positive genetic test; SCD risk assessment and ICD criteria; exercise and pregnancy recommendations.'
    },
    tnni3Esc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC · Cardiomyopathies 2023',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Arbelo et al., Eur Heart J 2023. Publisher PDF read October 2026 for section 6.11: screening of P/LP carriers from childhood to old age, every 1–3 years with ECG and echocardiogram before age 60 years and every 3–5 years after; penetrance outside affected families likely much lower, benefits and harms of screening under evaluation. Carriers of the familial variant need clinical evaluation and usually ongoing surveillance.'
    },
    tnni3EscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'SEC · ESC 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Professional society commentary',
      note: 'Rev Esp Cardiol. Source for ESC 2023 classes read secondhand: CMR in genotype-positive, phenotype-negative relatives (IIa B); family follow-up to age 50 years in sporadic cases (I B) and long-term with several affected members (IIa C); high-risk DCM genotypes LMNA, FLNC, RBM20, PLN, DSP, TMEM43; risk calculators; exercise.'
    },
    tnni3Hrs2022: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'EHRA/HRS · Genetic testing consensus 2022',
      url: 'https://doi.org/10.1016/j.hrthm.2022.03.1225',
      type: 'International expert consensus',
      note: 'Wilde et al., Heart Rhythm and Europace 2022. Journal pre-proof read from an open repository. Eight strong-evidence HCM genes; cascade testing; predictive testing of children recommended from age 10–12 years and considered earlier with early-onset family disease; genotype-negative relatives leave screening; DCM gene tiers (MYH7 and TNNT2 strong, TNNI3 moderate).'
    },
    tnni3Hfsa2018: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'HFSA/ACMG · Cardiomyopathy genetics 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US practice guideline',
      note: 'Hershberger et al., J Card Fail 2018. Table 2 screening intervals for at-risk relatives; for DCM, every 2–3 years from 20 to 50 years and every 5 years after 50. Cascade testing for P/LP variants (Level A).'
    },
    tnni3ActionHcm: {
      title: 'Familial hypertrophic cardiomyopathy: ClinGen adult actionability summary (AC056)',
      label: 'ClinGen · HCM actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC056',
      type: 'Evidence summary',
      note: 'Strong Actionability for 15 genes including MYBPC3, MYH7, TNNT2, TNNI3. 11% penetrance in incidental carriers; gene shares in UK Biobank; adult HCM sudden death about 0.43% per year overall, 0.32% in 2015–2020; surveillance intervals and ICD thresholds. Literature searched to March 2026.'
    },
    tnni3ActionDcm: {
      title: 'Dilated cardiomyopathy: ClinGen adult actionability summary',
      label: 'ClinGen · DCM actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC138',
      type: 'Evidence summary',
      note: 'Strong Actionability for 13 genes including MYH7 (4–5% of monogenic DCM) and TNNT2 (about 3%); TNNI3 is not covered. ICD for LVEF of 35% or less after more than 3 months of therapy; high-risk genotypes; guideline-directed heart-failure therapy. Literature searched to August 2025.'
    },
    tnni3Validity: {
      title: 'ClinGen gene-disease validity: TNNI3',
      label: 'ClinGen · Gene validity',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:11947',
      type: 'Gene curation database',
      note: 'Classifications read from the live ClinGen gene-validity download on October 22–23, 2026.'
    },
    tnni3Lorenzini: {
      title: 'Penetrance of hypertrophic cardiomyopathy in sarcomere protein mutation carriers',
      label: 'Lorenzini et al. · JACC 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7397507/',
      type: 'Family cohort study',
      note: '285 carriers from 156 families without HCM at first evaluation (median age 14.2 years; median follow-up 8.0 years). 15-year penetrance 46% overall; MYBPC3 43%, MYH7 66%, TNNT2 50%, TNNI3 17%; men 58%, women 33%. Predictors: male sex, abnormal ECG, age; no sudden deaths before HCM.'
    },
    tnni3Topriceanu: {
      title: 'Meta-analysis of penetrance and systematic review on transition to disease in genetic hypertrophic cardiomyopathy',
      label: 'Topriceanu et al. · Circulation 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10775968/',
      type: 'Systematic review and meta-analysis',
      note: 'Full text read; Table 2 is an image. Family-study penetrance 57% in relatives (MYBPC3 55%, MYH7 64%, TNNT2 62%, TNNI3 60.3% (28.6–85.2%) in 115 carriers from 5 studies, age at diagnosis 34.9 years); TNNI3 conversion taken from Lorenzini only; about 11% in 1,397 population carriers at mean age 56 years; phenotype conversion by gene; suggests surveillance may differ for population-found carriers.'
    },
    tnni3DeMarvao: {
      title: 'Phenotypic expression and outcomes in individuals with rare genetic variants of hypertrophic cardiomyopathy',
      label: 'de Marvao et al. · JACC 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8434420/',
      type: 'Genotype-first population cohort (UK Biobank)',
      note: 'P/LP HCM variants in 0.25% of 200,584 participants. LV wall thickness of 13 mm or more in 18.4% of 49 carriers with MRI; death or major cardiac event 21% by age 70 years against 12%; hazard ratio 1.69, heart failure 4.23; women 2.24, men 1.31. Pooled across eight sarcomere genes.'
    },
    tnni3Bourfiss: {
      title: 'Prevalence and disease expression of pathogenic and likely pathogenic variants associated with inherited cardiomyopathies in the general population',
      label: 'Bourfiss et al. · Circ Genom Precis Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9770140/',
      type: 'Genotype-first population study (UK Biobank)',
      note: 'HCM-gene carriers 1 in 149, DCM-gene carriers 1 in 251. Cardiomyopathy or heart failure OR 3.03 (1.98–4.56) for HCM-gene and 3.66 (2.24–5.81) for DCM-gene carriers against matched controls; gene shares and recurrent variants. Reported percentages are internally inconsistent in places.'
    },
    tnni3McGurk: {
      title: 'The penetrance of rare variants in cardiomyopathy-associated genes: a cross-sectional approach to estimating penetrance for secondary findings',
      label: 'McGurk et al. · Am J Hum Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10502871/',
      type: 'Cross-sectional penetrance study',
      note: 'Supplement workbook read. Table S15 (aggregate by curation): HCM pathogenic 22.5% (17.5–28.8%), likely pathogenic 6.9% (5.5–8.6%); DCM pathogenic 35.0% (21.6–56.7%); higher in men. Table S18: all rare TNNI3 missense variants 2.7% (2.1–3.6%) for HCM. Table S15 is used across the cardiomyopathy pages; Table S17 by age 80 years gives HCM 28% and 11%. Variant-specific estimates for MYBPC3 c.1504C>T and MYH7 c.3158G>A.'
    },
    tnni3Lopes2021: {
      title: 'Prevalence of hypertrophic cardiomyopathy in the UK Biobank population',
      label: 'Lopes et al. · JAMA Cardiol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8047757/',
      type: 'Population imaging study',
      note: 'Cardiac MRI in 29,826 participants without hypertension: wall thickness of 15 mm or more in 0.11% (men 0.22%, women 0.04%). Not a genotype-first study; used here as the population comparison.'
    },
    tnni3Share: {
      title: 'Genotype and lifetime burden of disease in hypertrophic cardiomyopathy: insights from SHaRe',
      label: 'Ho et al. · Circulation 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6170149/',
      type: 'International HCM registry',
      note: '4,591 patients with HCM. Sarcomere-positive patients diagnosed earlier (median 37.5 against 51.1 years); composite outcome by age 50 years 29% against 14%; ventricular arrhythmic composite hazard ratio 2.8; MYH7 higher risk than MYBPC3.'
    },
    tnni3Lopes2024: {
      title: 'Genetics of hypertrophic cardiomyopathy: key points',
      label: 'ACC · Lopes et al. summary 2024',
      url: 'https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/07/15/16/32/genetics-of-hypertrophic-cardiomyopathy',
      type: 'Secondary summary of review',
      note: 'ACC key points from Lopes, Ho, and Elliott, Eur Heart J 2024 (review not read directly). Screening every 6–12 months when preclinical features are present; TNNI3 least penetrant; sarcomere-positive HCM has more scar and arrhythmia; genotype hard to use in risk algorithms.'
    },
    tnni3Atlas: {
      title: 'Reassessment of Mendelian gene pathogenicity using 7,855 cardiomyopathy cases and 60,706 reference samples: TNNI3 in the Atlas of Cardiac Genetic Variation',
      label: 'Walsh et al. · Genet Med 2017 · Atlas',
      url: 'https://www.cardiodb.org/acgv/acgv_gene_disease.php?gene=TNNI3&icc=HCM',
      type: 'Case-reference burden analysis',
      note: 'Atlas HCM and DCM gene pages read October 2026. HCM: 6,047 cases, OR 9.98 (7.74–12.86), etiological fraction 0.90; non-truncating 11.60 (8.86–15.22); truncating 2.43 (0.81–6.18). DCM: 1,239 cases, OR 2.84 (1.20–5.79), etiological fraction 0.65; no truncating variants in cases.'
    },
    tnni3EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025 (PMID 40878294); supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. Section 5.2.9: atenolol not recommended.'
    },
    tnni3Mogensen: {
      title: 'Idiopathic restrictive cardiomyopathy is part of the clinical expression of cardiac troponin I mutations',
      label: 'Mogensen et al. · J Clin Invest 2003',
      url: 'https://www.jci.org/articles/view/16336',
      type: 'Family and case series',
      note: 'Abstract read. A TNNI3 missense variant segregated with restrictive cardiomyopathy and HCM in one family; 6 of 9 unrelated patients with idiopathic restrictive cardiomyopathy carried TNNI3 variants, two de novo.'
    }
  }
};
