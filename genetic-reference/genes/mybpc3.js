/* MYBPC3: sarcomeric cardiomyopathy record, built October 2026. */
export default {
  symbol: 'MYBPC3',
  meta: {
    full: 'myosin binding protein C3',
    sub: 'Hypertrophic cardiomyopathy',
    tags: 'HCM hypertrophic cardiomyopathy sarcomere cardiac myosin binding protein C left ventricular hypertrophy LVH sudden cardiac death SCD ICD heart failure atrial fibrillation outflow obstruction mavacamten echocardiogram cardiac MRI cascade screening'
  },
  genotype: 'Heterozygous',
  summary: 'MYBPC3, the most common hypertrophic cardiomyopathy (HCM) gene, usually causes HCM from adolescence or adulthood. Penetrance depends on how the variant was found: about 4 in 10 carrier relatives in affected families, followed from a median age of 14 years, develop HCM within 15 years of a normal first screen, while about 1 in 10 carriers of any HCM gene found by population sequencing has HCM by the mid 50s.',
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
          family: '43% within 15 years from median age 14 years; 12% over about 8 years (meta-analysis)',
          population: '11% at mean age 56 years (all sarcomere genes, cross-sectional, range 0–18%)',
          odds: '11.70 (95% CI 10.67–12.82)'
        },
        men: {
          family: '43% within 15 years from median age 14 years; 12% over about 8 years (meta-analysis)',
          population: '11% at mean age 56 years (all sarcomere genes, cross-sectional, range 0–18%)',
          odds: '11.70 (95% CI 10.67–12.82)'
        }
      },
      {
        id: 'cm-hf',
        name: 'Cardiomyopathy or heart failure diagnosis',
        women: {
          family: 'Not established',
          population: '2.8% (20 of 723, crude, cross-sectional)',
          odds: 'Not established'
        },
        men: {
          family: 'Not established',
          population: '2.8% (20 of 723, crude, cross-sectional)',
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
      }
    ],
    note: 'All rows pool both sexes; Evidence gives hypertrophic cardiomyopathy penetrance across sarcomere genes and hazard ratios for death or major cardiac event by sex. Family figures are MYBPC3-specific, after a normal first screen, unless marked all sarcomere genes. Population figures marked all sarcomere genes come from UK Biobank and similar cohorts. OR: frequency of rare MYBPC3 variants in referred HCM patient cohorts against reference samples; it measures enrichment in patients, not a carrier’s chance of disease. Truncating variants show far greater enrichment (OR 118.77). The pooled carrier-against-noncarrier OR for cardiomyopathy or heart failure (3.03, all HCM genes) is in the details.'
  },
  riskDetails: {
    notes: [ 'Most population figures pool eight sarcomere genes.' ],
    sections: [
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Relatives in HCM families',
            text: '285 sarcomere-variant carriers from 156 families without HCM at first screen (median age 14 years): 15-year penetrance 46% (95% CI 38–54%) across genes, 43% (95% CI 32–57%) for MYBPC3 (123 carriers). Predictors: male sex (HR 2.91, 95% CI 1.82–4.65), abnormal ECG (HR 4.02, 95% CI 2.51–6.44), age (HR 1.31 per 10 years). 2024 meta-analysis: cross-sectional penetrance in MYBPC3 relatives 55% (95% CI 49–62%) of 1,024, mean age at diagnosis 41 years (95% CI 39–44); conversion 12% (95% CI 6–24%) over about 8 years from a mean age of about 20 years.'
          },
          {
            label: 'Enrichment in patient cohorts',
            text: '6,179 HCM cases against the ExAC reference population: MYBPC3 OR 11.70 (95% CI 10.67–12.82); truncating 118.77 (95% CI 86.00–168.20); non-truncating 5.70 (95% CI 5.12–6.35); etiological fraction 0.91, so about 9 in 10 MYBPC3 variants in HCM cases are causal.'
          },
          {
            label: 'Carriers found by population sequencing',
            text: '1,397 incidentally identified sarcomere-variant carriers: about 11% had HCM at mean age 56 years (0% in ARIC to 18% in UK Biobank); not formally pooled, not gene-specific. UK Biobank: 9 of 49 carriers with cardiac MRI (18.4%, 95% CI 9–32%) had wall thickness 13 mm or more and 3 (6.1%) 15 mm or more; 18 of 493 (3.7%) had a recorded HCM diagnosis. Pooled penetrance by late adulthood 22.5% (95% CI 17.5–28.8%) for pathogenic and about 7% for likely pathogenic HCM-gene variants, higher in men. MYBPC3 c.1504C>T (p.Arg502Trp): 6.4% (95% CI 4.6–9.0%).'
          },
          {
            label: 'Women',
            text: 'Family follow-up, pooled across genes: 15-year penetrance 33% (95% CI 24–46%), lower than in men. The meta-analysis found no sex difference. Not established for MYBPC3 alone.'
          },
          {
            label: 'Men',
            text: 'Family follow-up, pooled across genes: 15-year penetrance 58% (95% CI 47–70%), higher than in women. The meta-analysis found no sex difference. Not established for MYBPC3 alone.'
          },
          {
            label: 'Comparison',
            text: 'UK Biobank without hypertension: HCM (wall thickness 15 mm or more) in 0.11% (95% CI 0.08–0.15%); 0.22% of men, 0.04% of women.'
          }
        ],
        sources: [
          'mybpc3Lorenzini',
          'mybpc3Topriceanu',
          'mybpc3DeMarvao',
          'mybpc3McGurk',
          'mybpc3Lopes2021',
          'mybpc3Atlas'
        ]
      },
      {
        title: 'Cardiomyopathy or heart failure diagnosis',
        rows: [
          {
            label: 'Women',
            text: 'OR 3.03 (95% CI 1.98–4.56) for cardiomyopathy or heart failure without prior ischemic disease; 200,643 UK Biobank exomes, HCM-gene carriers against 9,972 matched noncarriers; pooled across genes and sexes. MYBPC3 made up 723 of 1,346 carriers (54%) and 20 of the 32 with a diagnosis; the intronic deletion c.3628-41_3628-17del accounted for 237, about a third of the MYBPC3 carriers, mostly of Asian ancestry. That deletion now has conflicting classifications (ClinVar), so the pooled OR partly reflects a low-penetrance variant that a pathogenic or likely pathogenic panel report usually does not include. MYBPC3 carriers with a diagnosis, crude: 20 of 723 (2.8%). Cardiovascular death did not differ significantly.'
          },
          {
            label: 'Men',
            text: 'OR 3.03 (95% CI 1.98–4.56) for cardiomyopathy or heart failure without prior ischemic disease; 200,643 UK Biobank exomes, HCM-gene carriers against 9,972 matched noncarriers; pooled across genes and sexes. MYBPC3 made up 723 of 1,346 carriers (54%) and 20 of the 32 with a diagnosis; the intronic deletion c.3628-41_3628-17del accounted for 237, about a third of the MYBPC3 carriers, mostly of Asian ancestry. That deletion now has conflicting classifications (ClinVar), so the pooled OR partly reflects a low-penetrance variant that a pathogenic or likely pathogenic panel report usually does not include. MYBPC3 carriers with a diagnosis, crude: 20 of 723 (2.8%). Cardiovascular death did not differ significantly.'
          }
        ],
        sources: [ 'mybpc3Bourfiss', 'mybpc3Clinvar' ]
      },
      {
        title: 'Death or major cardiac event',
        rows: [
          {
            label: 'Women',
            text: 'UK Biobank, 493 HCM-gene carriers, median follow-up 10.8 years: death or major adverse cardiac event (heart failure including cardiomyopathy, arrhythmia, stroke, cardiac arrest) by age 70 years 21% (95% CI 16–25%) against 12% in noncarriers. HR 1.69 (95% CI 1.38–2.07), mainly heart failure (HR 4.23, 95% CI 3.07–5.83); arrhythmia HR 1.59 (95% CI 1.22–2.09). Pooled across eight sarcomere genes and across sexes. Against noncarrier women: HR 2.24 (95% CI 1.71–2.94); sex interaction P = 0.009.'
          },
          {
            label: 'Men',
            text: 'UK Biobank, 493 HCM-gene carriers, median follow-up 10.8 years: death or major adverse cardiac event (heart failure including cardiomyopathy, arrhythmia, stroke, cardiac arrest) by age 70 years 21% (95% CI 16–25%) against 12% in noncarriers. HR 1.69 (95% CI 1.38–2.07), mainly heart failure (HR 4.23, 95% CI 3.07–5.83); arrhythmia HR 1.59 (95% CI 1.22–2.09). Pooled across eight sarcomere genes and across sexes. Against noncarrier men: HR 1.31 (95% CI 0.97–1.76); sex interaction P = 0.009.'
          }
        ],
        sources: [ 'mybpc3DeMarvao' ]
      },
      {
        title: 'Sudden cardiac death before hypertrophy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: No deaths or aborted sudden deaths in 285 family carriers before HCM criteria were met (median follow-up 8.0 years). After diagnosis, sudden death, aborted sudden death, and appropriate ICD shocks: 1.1% per year. Prospective registry: no arrhythmic events in 126 genotype-positive, phenotype-negative people, including competitive athletes. No estimate for population-found carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: No deaths or aborted sudden deaths in 285 family carriers before HCM criteria were met (median follow-up 8.0 years). After diagnosis, sudden death, aborted sudden death, and appropriate ICD shocks: 1.1% per year. Prospective registry: no arrhythmic events in 126 genotype-positive, phenotype-negative people, including competitive athletes. No estimate for population-found carriers.'
          }
        ],
        sources: [ 'mybpc3Lorenzini', 'mybpc3Aha2024' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate ECG and echocardiography here; refer any phenotype to cardiology.',
      summary: 'Repeat ECG and echocardiogram every 3–5 years while normal, and offer testing to relatives.',
      steps: [
        {
          title: 'Confirm the result and family history',
          decision: 'Penetrance is several times higher when found through an affected relative.',
          actions: [
            [
              'At result',
              'Confirm the variant is pathogenic or likely pathogenic; a variant of uncertain significance should not drive care. Some recurrent variants have far lower penetrance.',
              [ 'mybpc3McGurk', 'acmg' ]
            ],
            [
              'At result',
              'Take a three-generation history of HCM, DCM, heart failure, transplant, and sudden or unexplained death, with ages.',
              [ 'mybpc3Aha2024', 'mybpc3Hrs2022' ]
            ],
            [
              'Every 2–3 years',
              'Ask the laboratory about reclassification; a downgrade changes family testing.',
              [ 'mybpc3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Order baseline ECG and echocardiogram',
          decision: 'Ask for maximal LV wall thickness in mm; in a carrier, 13–14 mm can establish HCM.',
          actions: [
            [
              'At result',
              'Clinical assessment, 12-lead ECG, and transthoracic echocardiogram.',
              [ 'mybpc3Aha2024', 'mybpc3ActionHcm' ]
            ],
            [
              'Inconclusive echo, borderline wall thickness, or poor windows',
              'Order cardiac MRI (AHA/ACC class 1 when echo is inconclusive; ESC class IIa for contrast-enhanced MRI in phenotype-negative relatives).',
              [ 'mybpc3Aha2024', 'mybpc3EscComment' ]
            ],
            [
              'Wall thickness 13 mm or more, LVEF below 50%, or abnormal ECG',
              'Refer to cardiology, ideally an HCM center.',
              [ 'mybpc3Aha2024', 'mybpc3Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Repeat screening while normal',
          decision: 'Book the next ECG and echocardiogram before the patient leaves.',
          actions: [
            [
              'Adults with normal studies',
              'ECG and echocardiogram every 3–5 years (class 1); sooner if symptoms or clinical status change.',
              [ 'mybpc3Aha2024', 'mybpc3ActionHcm' ]
            ],
            [
              'Age 50 years and older',
              'Most physicians continue screening to about age 50 years; disease can still appear later, so continue unless cardiology advises stopping.',
              [ 'mybpc3Aha2024', 'mybpc3Lorenzini' ]
            ],
            [
              'Abnormal ECG or subtle imaging changes without hypertrophy',
              'Shorten the interval (a 2024 expert review suggests imaging every 6–12 months; no guideline interval) and involve cardiology. An abnormal ECG raises HCM hazard about 4-fold.',
              [ 'mybpc3Lorenzini', 'mybpc3Lopes2024', 'mybpc3Aha2024' ]
            ],
            [
              'Found by panel testing, no affected relative',
              'Same interval; less intensive surveillance may be reasonable, but no guideline has adopted it.',
              [ 'mybpc3Topriceanu', 'mybpc3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Give activity and prevention advice',
          decision: 'Most carriers without hypertrophy need no restriction.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sports of any intensity are reasonable (class 2a). No routine ambulatory ECG or exercise testing unless the family history suggests high sudden-death risk or for pre-participation screening.',
              [ 'mybpc3Aha2024' ]
            ],
            [
              'Phenotype-negative',
              'Do not recommend a primary-prevention ICD (class 3, no benefit) or preventive medication for the variant alone.',
              [ 'mybpc3Aha2024' ]
            ],
            [
              'Hypertension',
              'Treat as usual and account for it when reading wall thickness; carriers with hypertension or valve disease reached 13 mm or more more often (5 of 12 against 4 of 37).',
              [ 'mybpc3DeMarvao' ]
            ]
          ]
        },
        {
          title: 'Refer when a phenotype appears',
          decision: 'Cardiology owns diagnosis, risk stratification, ICD, and treatment; we keep the schedule and family list.',
          actions: [
            [
              'HCM diagnosed',
              'Refer to an HCM center (class 2a) for sudden-death risk assessment at diagnosis and every 1–2 years (prior arrest or sustained VT, arrhythmic syncope, family sudden death, wall thickness, LVEF, apical aneurysm, NSVT on 24–48 hour ambulatory ECG), and echocardiogram and ECG every 1–2 years.',
              [ 'mybpc3Aha2024' ]
            ],
            [
              'HCM with a major risk factor',
              'An ICD is reasonable (class 2a) with sudden HCM death in a close relative at age 50 years or younger, wall thickness 30 mm or more, arrhythmic syncope, apical aneurysm, or LVEF below 50%. From age 16 years, HCM Risk-SCD supports shared decisions; MRI with LGE helps when uncertain.',
              [ 'mybpc3Aha2024', 'mybpc3EscComment' ]
            ],
            [
              'Symptoms or outflow obstruction',
              'Cardiology manages drugs (beta-blockers, disopyramide, cardiac myosin inhibitors) and septal reduction at experienced centers.',
              [ 'mybpc3Aha2024', 'mybpc3ActionHcm' ]
            ]
          ]
        },
        {
          title: 'Refer sooner for these triggers',
          decision: 'Refer even when the last study was normal.',
          actions: [
            [
              'Syncope, exertional chest pain, breathlessness, or palpitations',
              'Prompt cardiology review with extended ambulatory ECG monitoring.',
              [ 'mybpc3Aha2024' ]
            ],
            [
              'Sudden death in a close relative at age 50 years or younger',
              'Refer to an HCM center for ambulatory ECG and exercise testing, even if phenotype-negative.',
              [ 'mybpc3Aha2024' ]
            ],
            [
              'Planning pregnancy or pregnant with HCM',
              'Coordinate cardiology, obstetrics, and maternal-fetal medicine if high risk; ESC 2025: pre-pregnancy counseling with a modified WHO 2.0 risk assessment, with the Pregnancy Heart Team at moderate or higher risk (mWHO 2.0 class II–III and above). Pregnancy is generally safe in stable HCM (class 2a); selected beta-blockers (not atenolol) with fetal growth monitoring; mavacamten is contraindicated (potential teratogenicity).',
              [ 'mybpc3Aha2024', 'mybpc3EscPregnancy' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting it.',
          actions: [
            [
              'First-degree relatives',
              'Offer cascade testing with genetic counseling, plus ECG and echocardiogram (class 1). Relatives who test negative need no ongoing screening unless the variant is downgraded (class 3, no benefit).',
              [ 'mybpc3Aha2024', 'mybpc3Hrs2022' ]
            ],
            [
              'Children',
              'Predictive testing from about age 10–12 years, earlier with early-onset family disease. Carrier children: ECG and echocardiogram every 1–2 years (class 1) under pediatric cardiology.',
              [ 'mybpc3Hrs2022', 'mybpc3Aha2024' ]
            ],
            [
              'Planning a family',
              'Offer preconception and prenatal genetic counseling (class 1), including preimplantation, prenatal, and postnatal testing.',
              [ 'mybpc3Aha2024' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate ECG and echocardiography here; refer any phenotype to cardiology.',
      summary: 'Repeat ECG and echocardiogram every 3–5 years while normal, and offer testing to relatives.',
      steps: [
        {
          title: 'Confirm the result and family history',
          decision: 'Penetrance is several times higher when found through an affected relative.',
          actions: [
            [
              'At result',
              'Confirm the variant is pathogenic or likely pathogenic; a variant of uncertain significance should not drive care. Some recurrent variants have far lower penetrance.',
              [ 'mybpc3McGurk', 'acmg' ]
            ],
            [
              'At result',
              'Take a three-generation history of HCM, DCM, heart failure, transplant, and sudden or unexplained death, with ages.',
              [ 'mybpc3Aha2024', 'mybpc3Hrs2022' ]
            ],
            [
              'Every 2–3 years',
              'Ask the laboratory about reclassification; a downgrade changes family testing.',
              [ 'mybpc3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Order baseline ECG and echocardiogram',
          decision: 'Ask for maximal LV wall thickness in mm; in a carrier, 13–14 mm can establish HCM.',
          actions: [
            [
              'At result',
              'Clinical assessment, 12-lead ECG, and transthoracic echocardiogram.',
              [ 'mybpc3Aha2024', 'mybpc3ActionHcm' ]
            ],
            [
              'Inconclusive echo, borderline wall thickness, or poor windows',
              'Order cardiac MRI (AHA/ACC class 1 when echo is inconclusive; ESC class IIa for contrast-enhanced MRI in phenotype-negative relatives).',
              [ 'mybpc3Aha2024', 'mybpc3EscComment' ]
            ],
            [
              'Wall thickness 13 mm or more, LVEF below 50%, or abnormal ECG',
              'Refer to cardiology, ideally an HCM center.',
              [ 'mybpc3Aha2024', 'mybpc3Lorenzini' ]
            ]
          ]
        },
        {
          title: 'Repeat screening while normal',
          decision: 'Book the next ECG and echocardiogram before the patient leaves.',
          actions: [
            [
              'Adults with normal studies',
              'ECG and echocardiogram every 3–5 years (class 1); sooner if symptoms or clinical status change.',
              [ 'mybpc3Aha2024', 'mybpc3ActionHcm' ]
            ],
            [
              'Age 50 years and older',
              'Most physicians continue screening to about age 50 years; disease can still appear later, so continue unless cardiology advises stopping.',
              [ 'mybpc3Aha2024', 'mybpc3Lorenzini' ]
            ],
            [
              'Abnormal ECG or subtle imaging changes without hypertrophy',
              'Shorten the interval (a 2024 expert review suggests imaging every 6–12 months; no guideline interval) and involve cardiology. An abnormal ECG raises HCM hazard about 4-fold.',
              [ 'mybpc3Lorenzini', 'mybpc3Lopes2024', 'mybpc3Aha2024' ]
            ],
            [
              'Found by panel testing, no affected relative',
              'Same interval; less intensive surveillance may be reasonable, but no guideline has adopted it.',
              [ 'mybpc3Topriceanu', 'mybpc3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Give activity and prevention advice',
          decision: 'Most carriers without hypertrophy need no restriction.',
          actions: [
            [
              'Phenotype-negative',
              'Competitive sports of any intensity are reasonable (class 2a). No routine ambulatory ECG or exercise testing unless the family history suggests high sudden-death risk or for pre-participation screening.',
              [ 'mybpc3Aha2024' ]
            ],
            [
              'Phenotype-negative',
              'Do not recommend a primary-prevention ICD (class 3, no benefit) or preventive medication for the variant alone.',
              [ 'mybpc3Aha2024' ]
            ],
            [
              'Hypertension',
              'Treat as usual and account for it when reading wall thickness; carriers with hypertension or valve disease reached 13 mm or more more often (5 of 12 against 4 of 37).',
              [ 'mybpc3DeMarvao' ]
            ]
          ]
        },
        {
          title: 'Refer when a phenotype appears',
          decision: 'Cardiology owns diagnosis, risk stratification, ICD, and treatment; we keep the schedule and family list.',
          actions: [
            [
              'HCM diagnosed',
              'Refer to an HCM center (class 2a) for sudden-death risk assessment at diagnosis and every 1–2 years (prior arrest or sustained VT, arrhythmic syncope, family sudden death, wall thickness, LVEF, apical aneurysm, NSVT on 24–48 hour ambulatory ECG), and echocardiogram and ECG every 1–2 years.',
              [ 'mybpc3Aha2024' ]
            ],
            [
              'HCM with a major risk factor',
              'An ICD is reasonable (class 2a) with sudden HCM death in a close relative at age 50 years or younger, wall thickness 30 mm or more, arrhythmic syncope, apical aneurysm, or LVEF below 50%. From age 16 years, HCM Risk-SCD supports shared decisions; MRI with LGE helps when uncertain.',
              [ 'mybpc3Aha2024', 'mybpc3EscComment' ]
            ],
            [
              'Symptoms or outflow obstruction',
              'Cardiology manages drugs (beta-blockers, disopyramide, cardiac myosin inhibitors) and septal reduction at experienced centers.',
              [ 'mybpc3Aha2024', 'mybpc3ActionHcm' ]
            ]
          ]
        },
        {
          title: 'Refer sooner for these triggers',
          decision: 'Refer even when the last study was normal.',
          actions: [
            [
              'Syncope, exertional chest pain, breathlessness, or palpitations',
              'Prompt cardiology review with extended ambulatory ECG monitoring.',
              [ 'mybpc3Aha2024' ]
            ],
            [
              'Sudden death in a close relative at age 50 years or younger',
              'Refer to an HCM center for ambulatory ECG and exercise testing, even if phenotype-negative.',
              [ 'mybpc3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting it.',
          actions: [
            [
              'First-degree relatives',
              'Offer cascade testing with genetic counseling, plus ECG and echocardiogram (class 1). Relatives who test negative need no ongoing screening unless the variant is downgraded (class 3, no benefit).',
              [ 'mybpc3Aha2024', 'mybpc3Hrs2022' ]
            ],
            [
              'Children',
              'Predictive testing from about age 10–12 years, earlier with early-onset family disease. Carrier children: ECG and echocardiogram every 1–2 years (class 1) under pediatric cardiology.',
              [ 'mybpc3Hrs2022', 'mybpc3Aha2024' ]
            ],
            [
              'Planning a family',
              'Offer preconception and prenatal genetic counseling (class 1), including preimplantation, prenatal, and postnatal testing.',
              [ 'mybpc3Aha2024' ]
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
        name: 'Dilated cardiomyopathy',
        text: 'Limited association (ClinGen). No separate schedule; the echocardiogram reports LV size and LVEF.',
        sources: [ 'mybpc3Validity' ]
      },
      {
        name: 'Arrhythmogenic right ventricular cardiomyopathy and congenital heart disease',
        text: 'Limited associations (ClinGen). No gene-specific screening.',
        sources: [ 'mybpc3Validity' ]
      }
    ]
  },
  closingNote: 'With established HCM or DCM, the cardiologist sets imaging and rhythm follow-up; we keep family testing current.',
  details: [
    {
      title: 'Severity',
      text: 'HCM ranges from no symptoms to heart failure, atrial fibrillation, stroke, and sudden death. In HCM patients with a sarcomere variant, median age at diagnosis was 37.5 years against 51.1 years without, and 29% against 14% reached death, arrest, ICD therapy, transplant, atrial fibrillation, stroke, or advanced heart failure by age 50 years. Sudden cardiac death in HCM is about 0.3–0.4% per year. MYBPC3 conversion falls between MYH7 and TNNI3, and MYH7 carries higher event risk.',
      sources: [ 'mybpc3Share', 'mybpc3ActionHcm' ]
    },
    {
      title: 'Association evidence',
      text: 'Definitive for HCM (ClinGen); Strong Actionability. One of eight genes with strong HCM evidence.',
      sources: [ 'mybpc3Validity', 'mybpc3ActionHcm', 'mybpc3Hrs2022' ]
    },
    {
      title: 'Genetic result and sudden-death risk',
      text: 'Sarcomere-positive HCM has more scar and arrhythmia, but genotype does not decide an adult ICD (class 2b); under 16 years, the 5-year risk estimate includes it.',
      sources: [ 'mybpc3Aha2024', 'mybpc3Lopes2024' ]
    },
    {
      title: 'If HCM develops',
      text: 'Mild to moderate exercise is recommended (class 1); vigorous or competitive exercise is decided annually with an expert, without universal restriction. An ICD is never placed only to allow sport.',
      sources: [ 'mybpc3Aha2024', 'mybpc3ActionHcm' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. Two truncating variants cause severe newborn cardiomyopathy: all 21 reported patients with two truncating variants (including four new neonates, who died of heart failure before 13 weeks) had severe cardiomyopathy or died within the first months; 62% had septal defects or a patent ductus arteriosus. Adults with more than one sarcomere variant may have more severe HCM, including sudden death. The plan above does not apply. If both partners carry a variant, each pregnancy has a 1 in 4 chance; offer preconception counseling and prenatal or preimplantation testing.',
    sources: [ 'mybpc3Wessels', 'mybpc3Aha2024' ]
  },
  notes: [
    'The screening schedule follows the 2024 AHA/ACC/multisociety HCM guideline, read in full. The 2023 ESC cardiomyopathy guideline was read only in its narrative text because its recommendation tables are images; ESC classes come from a Spanish Society of Cardiology commentary, and the ESC interval for genotype-positive, phenotype-negative relatives could not be confirmed. GeneReviews (Hypertrophic Cardiomyopathy Overview) showed a bot check on NCBI Bookshelf and was not read.',
    'Penetrance depends on how the carrier was found. Family figures come from relatives followed in HCM clinics; population figures come from genotype-first cohorts such as UK Biobank, are mostly pooled across sarcomere genes (the crude MYBPC3 cardiomyopathy or heart failure count is the exception), and have few carriers with imaging. Neither applies exactly to a person found by a 163-gene panel, who may or may not have affected relatives.',
    'International guidance differs mainly on how long to screen and on sudden-death risk tools: the AHA/ACC uses major risk factors with a 5-year risk estimate as an aid, while ESC weights its risk calculator more heavily. Neither sets a different schedule for population-found carriers.',
    'This page assumes a pathogenic or likely pathogenic variant. A variant of uncertain significance does not establish risk or justify cascade testing. Figures are cumulative, not remaining risk at the patient’s current age, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'mybpc3Aha2024', 'mybpc3Esc2023', 'mybpc3EscComment', 'mybpc3Hrs2022', 'mybpc3ActionHcm', 'acmg' ],
  sources: {
    mybpc3Aha2024: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy',
      label: 'AHA/ACC · HCM guideline 2024',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Ommen et al., Circulation 2024. Full text read. Strong-evidence HCM genes; cascade testing and relative screening (class 1); genotype-positive, phenotype-negative screening every 1–2 years in children and 3–5 years in adults (class 1), sports of any intensity (2a), no ICD (3); 13–14 mm diagnostic with a positive genetic test; SCD risk assessment and ICD criteria; exercise and pregnancy recommendations.'
    },
    mybpc3Esc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC · Cardiomyopathies 2023',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Arbelo et al., Eur Heart J 2023. Narrative text read in part; the recommendation tables are images and were not read. Carriers of the familial variant need clinical evaluation and usually ongoing surveillance; a single normal assessment is of limited value.'
    },
    mybpc3EscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'SEC · ESC 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Professional society commentary',
      note: 'Rev Esp Cardiol. Source for ESC 2023 classes read secondhand: CMR in genotype-positive, phenotype-negative relatives (IIa B); family follow-up to age 50 years in sporadic cases (I B) and long-term with several affected members (IIa C); high-risk DCM genotypes LMNA, FLNC, RBM20, PLN, DSP, TMEM43; risk calculators; exercise.'
    },
    mybpc3Hrs2022: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'EHRA/HRS · Genetic testing consensus 2022',
      url: 'https://doi.org/10.1016/j.hrthm.2022.03.1225',
      type: 'International expert consensus',
      note: 'Wilde et al., Heart Rhythm and Europace 2022. Journal pre-proof read from an open repository. Eight strong-evidence HCM genes; cascade testing; predictive testing of children recommended from age 10–12 years and considered earlier with early-onset family disease; genotype-negative relatives leave screening; DCM gene tiers (MYH7 and TNNT2 strong, TNNI3 moderate).'
    },
    mybpc3ActionHcm: {
      title: 'Familial hypertrophic cardiomyopathy: ClinGen adult actionability summary (AC056)',
      label: 'ClinGen · HCM actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC056',
      type: 'Evidence summary',
      note: 'Strong Actionability for 15 genes including MYBPC3, MYH7, TNNT2, TNNI3. 11% penetrance in incidental carriers; gene shares in UK Biobank; adult HCM sudden death about 0.43% per year overall, 0.32% in 2015–2020; surveillance intervals and ICD thresholds. Literature searched to March 2026.'
    },
    mybpc3Validity: {
      title: 'ClinGen gene-disease validity: MYBPC3',
      label: 'ClinGen · Gene validity',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:7551',
      type: 'Gene curation database',
      note: 'Classifications read from the live ClinGen gene-validity download on October 22–23, 2026.'
    },
    mybpc3Lorenzini: {
      title: 'Penetrance of hypertrophic cardiomyopathy in sarcomere protein mutation carriers',
      label: 'Lorenzini et al. · JACC 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7397507/',
      type: 'Family cohort study',
      note: '285 carriers from 156 families without HCM at first evaluation (median age 14.2 years; median follow-up 8.0 years). 15-year penetrance 46% overall; MYBPC3 43%, MYH7 66%, TNNT2 50%, TNNI3 17%; men 58%, women 33%. Predictors: male sex, abnormal ECG, age; no sudden deaths before HCM.'
    },
    mybpc3Topriceanu: {
      title: 'Meta-analysis of penetrance and systematic review on transition to disease in genetic hypertrophic cardiomyopathy',
      label: 'Topriceanu et al. · Circulation 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10775968/',
      type: 'Systematic review and meta-analysis',
      note: 'Family-study penetrance 57% in relatives (MYBPC3 55%, MYH7 64%, TNNT2 62%); about 11% in 1,397 population carriers at mean age 56 years; phenotype conversion by gene; suggests surveillance may differ for population-found carriers.'
    },
    mybpc3DeMarvao: {
      title: 'Phenotypic expression and outcomes in individuals with rare genetic variants of hypertrophic cardiomyopathy',
      label: 'de Marvao et al. · JACC 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8434420/',
      type: 'Genotype-first population cohort (UK Biobank)',
      note: 'P/LP HCM variants in 0.25% of 200,584 participants. LV wall thickness of 13 mm or more in 18.4% of 49 carriers with MRI; death or major cardiac event 21% by age 70 years against 12%; hazard ratio 1.69, heart failure 4.23; women 2.24, men 1.31. Pooled across eight sarcomere genes.'
    },
    mybpc3Bourfiss: {
      title: 'Prevalence and disease expression of pathogenic and likely pathogenic variants associated with inherited cardiomyopathies in the general population',
      label: 'Bourfiss et al. · Circ Genom Precis Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9770140/',
      type: 'Genotype-first population study (UK Biobank)',
      note: 'HCM-gene carriers 1 in 149, DCM-gene carriers 1 in 251. Cardiomyopathy or heart failure OR 3.03 (1.98–4.56) for HCM-gene and 3.66 (2.24–5.81) for DCM-gene carriers against matched controls; gene shares and recurrent variants. Reported percentages are internally inconsistent in places.'
    },
    mybpc3McGurk: {
      title: 'The penetrance of rare variants in cardiomyopathy-associated genes: a cross-sectional approach to estimating penetrance for secondary findings',
      label: 'McGurk et al. · Am J Hum Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10502871/',
      type: 'Cross-sectional penetrance study',
      note: 'Penetrance by late adulthood: HCM pathogenic 22.5% (17.5–28.8%), likely pathogenic about 7%; DCM pathogenic 35.0% (21.6–56.7%); higher in men. Variant-specific estimates for MYBPC3 c.1504C>T and MYH7 c.3158G>A. Gene-level tables are in supplements that were not read.'
    },
    mybpc3Lopes2021: {
      title: 'Prevalence of hypertrophic cardiomyopathy in the UK Biobank population',
      label: 'Lopes et al. · JAMA Cardiol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8047757/',
      type: 'Population imaging study',
      note: 'Cardiac MRI in 29,826 participants without hypertension: wall thickness of 15 mm or more in 0.11% (men 0.22%, women 0.04%). Not a genotype-first study; used here as the population comparison.'
    },
    mybpc3Share: {
      title: 'Genotype and lifetime burden of disease in hypertrophic cardiomyopathy: insights from SHaRe',
      label: 'Ho et al. · Circulation 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6170149/',
      type: 'International HCM registry',
      note: '4,591 patients with HCM. Sarcomere-positive patients diagnosed earlier (median 37.5 against 51.1 years); composite outcome by age 50 years 29% against 14%; ventricular arrhythmic composite hazard ratio 2.8; MYH7 higher risk than MYBPC3.'
    },
    mybpc3Lopes2024: {
      title: 'Genetics of hypertrophic cardiomyopathy: key points',
      label: 'ACC · Lopes et al. summary 2024',
      url: 'https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/07/15/16/32/genetics-of-hypertrophic-cardiomyopathy',
      type: 'Secondary summary of review',
      note: 'ACC key points from Lopes, Ho, and Elliott, Eur Heart J 2024 (review not read directly). Screening every 6–12 months when preclinical features are present; TNNI3 least penetrant; sarcomere-positive HCM has more scar and arrhythmia; genotype hard to use in risk algorithms.'
    },
    mybpc3Atlas: {
      title: 'Atlas of Cardiac Genetic Variation: MYBPC3 in hypertrophic cardiomyopathy',
      label: 'Walsh et al. · Atlas of Cardiac Genetic Variation',
      url: 'https://www.cardiodb.org/acgv/acgv_gene_disease.php?gene=MYBPC3&icc=HCM',
      type: 'Case-reference variant burden database',
      note: 'Walsh et al., Genet Med 2017. 6,179 HCM cases (OMGL 3,267, LMM 2,912) against ExAC: MYBPC3 OR 11.70 (10.67–12.82), truncating 118.77 (86.00–168.20), non-truncating 5.70 (5.12–6.35); etiological fraction 0.91. Read from the live page October 2026.'
    },
    mybpc3Clinvar: {
      title: 'ClinVar: NM_000256.3(MYBPC3):c.3628-41_3628-17del',
      label: 'ClinVar · Variation 177677',
      url: 'https://www.ncbi.nlm.nih.gov/clinvar/variation/177677/',
      type: 'Variant database',
      note: 'Germline classification: conflicting classifications of pathogenicity (criteria provided, conflicting classifications), last evaluated March 3, 2025; read through NCBI E-utilities October 2026.'
    },
    mybpc3EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025 (PMID 40878294); supersedes ESC 2018. Supports pre-pregnancy counseling with a modified WHO 2.0 risk class and Pregnancy Heart Team care for mWHO 2.0 class II–III and above. Section 5.2.9: atenolol not recommended.'
    },
    mybpc3Wessels: {
      title: 'Compound heterozygous or homozygous truncating MYBPC3 mutations cause lethal cardiomyopathy with features of noncompaction and septal defects',
      label: 'Wessels et al. · Eur J Hum Genet 2015',
      url: 'https://doi.org/10.1038/ejhg.2014.211',
      type: 'Case series and literature review',
      note: 'Abstract read through indexed summaries. Four neonates with biallelic truncating MYBPC3 variants died of heart failure before 13 weeks; all 21 reported biallelic truncating cases (including these four) had severe cardiomyopathy and/or died in the first months, 62% (13 of 21) with septal defects or patent ductus arteriosus. Abstract confirmed via Europe PMC.'
    }
  }
};
