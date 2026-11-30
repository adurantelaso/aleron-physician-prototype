// SERPINA1 record for the Aleron genetic reference (Invitae test 16001). Recessive page: describes severe
// biallelic deficiency (PI*ZZ, Z/null, null/null); PI*MZ and other single-copy results sit under "If one copy is affected".
export default {
  symbol: 'SERPINA1',
  meta: {
    full: 'Serpin family A member 1',
    sub: 'Alpha-1 antitrypsin deficiency',
    tags: 'Alpha-1 antitrypsin deficiency AATD PI*ZZ PI*MZ PI*SZ Z allele emphysema COPD bronchiectasis liver cirrhosis fibrosis hepatocellular carcinoma panniculitis augmentation smoking lung liver'
  },
  genotype: 'Biallelic severe deficiency alleles',
  summary: 'Two severe-deficiency alleles, most often PI*ZZ, cause emphysema from mid-adulthood, strongly driven by smoking, and liver fibrosis that rises after age 50 years. Never smoking is the most effective protection.',
  table: {
    caption: 'Lung and liver risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency in PI*ZZ cohorts (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'copd',
        name: 'COPD',
        women: { freq: '36.3–75.8%', odds: '8.8' },
        men: { freq: '36.3–75.8%', odds: '8.8' }
      },
      {
        id: 'emphysema',
        name: 'Emphysema',
        women: { freq: '14.4–53.8%', odds: 'Not established' },
        men: { freq: '14.4–53.8%', odds: 'Not established' }
      },
      {
        id: 'bronchiectasis',
        name: 'Bronchiectasis',
        women: { freq: '3.8–73.1%', odds: '7.3' },
        men: { freq: '3.8–73.1%', odds: '7.3' }
      },
      {
        id: 'fibrosis',
        name: 'Significant liver fibrosis (F2 or worse)',
        women: { freq: '22.1%', odds: 'Not established' },
        men: { freq: '22.1%', odds: 'Not established' }
      },
      {
        id: 'advanced-fibrosis',
        name: 'Advanced liver fibrosis (F3–F4)',
        women: { freq: '8.13%', odds: 'Not established' },
        men: { freq: '8.13%', odds: 'Not established' }
      },
      {
        id: 'cirrhosis',
        name: 'Cirrhosis',
        women: { freq: '4–11%', odds: '7.8' },
        men: { freq: '4–11%', odds: '7.8' }
      },
      {
        id: 'liver-cancer',
        name: 'Primary liver cancer',
        women: { freq: 'Not established', odds: '13.7' },
        men: { freq: 'Not established', odds: '13.7' }
      },
      {
        id: 'panniculitis',
        name: 'Necrotizing panniculitis',
        women: { freq: 'Under 1–8.6%', odds: '71.8' },
        men: { freq: 'Under 1–8.6%', odds: '71.8' }
      },
      {
        id: 'vasculitis',
        name: 'Granulomatosis with polyangiitis',
        women: { freq: 'Not established', odds: 'Not established', preliminary: true },
        men: { freq: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'Frequencies are ranges across PI*ZZ cohorts, mostly already diagnosed, not risk by age. ORs: UK Biobank PI*ZZ versus PI*MM, for diagnoses on record, not lifetime multipliers. All rows pool both sexes; sources give no sex-specific estimates, though liver fibrosis burden was higher in men (Evidence). † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Most cohorts were assembled from people diagnosed with lung or liver disease, so they overstate risk after panel testing; lung penetrance in unselected never-smokers is uncertain.',
      'UK Biobank: 140 PI*ZZ versus 398,424 PI*MM, adjusted; only 9 (6.4%, 95% CI 3.4–11.7%) had an AATD diagnosis, and liver events were few.'
    ],
    sections: [
      {
        title: 'COPD',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 36.3–75.8% across cohorts. UK Biobank OR 8.8 (95% CI 5.8–13.3); 13.3 (95% CI 7.5–23.8) in ever-smokers. FEV1/FVC below 0.7: OR 4.5 (95% CI 3.0–6.9), adjusted for a lung-function polygenic score. Smokers with AATD develop COPD 10–20 years earlier than smokers without AATD, and their median survival is about 15 years shorter than that of never-smokers with AATD. Lung disease typically presents at age 40–45 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 36.3–75.8% across cohorts. UK Biobank OR 8.8 (95% CI 5.8–13.3); 13.3 (95% CI 7.5–23.8) in ever-smokers. FEV1/FVC below 0.7: OR 4.5 (95% CI 3.0–6.9), adjusted for a lung-function polygenic score. Smokers with AATD develop COPD 10–20 years earlier than smokers without AATD, and their median survival is about 15 years shorter than that of never-smokers with AATD. Lung disease typically presents at age 40–45 years.'
          }
        ],
        sources: [ 'serpina1ClinGen', 'serpina1Nakanishi', 'serpina1GeneReviews' ]
      },
      {
        title: 'Emphysema',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 14.4–53.8% across cohorts. Older family and registry series: 80–100% for PI*ZZ and 20–50% for PI*SZ (lower-tier evidence). UK Biobank found an association; OR not reported.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 14.4–53.8% across cohorts. Older family and registry series: 80–100% for PI*ZZ and 20–50% for PI*SZ (lower-tier evidence). UK Biobank found an association; OR not reported.'
          }
        ],
        sources: [ 'serpina1ClinGen', 'serpina1Nakanishi' ]
      },
      {
        title: 'Bronchiectasis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 3.8–73.1% across cohorts, depending on CT versus diagnosis codes. UK Biobank OR 7.3 (95% CI 3.2–16.8); not significant in never-smokers. Asthma OR 2.0 (95% CI 1.4–3.0).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 3.8–73.1% across cohorts, depending on CT versus diagnosis codes. UK Biobank OR 7.3 (95% CI 3.2–16.8); not significant in never-smokers. Asthma OR 2.0 (95% CI 1.4–3.0).'
          }
        ],
        sources: [ 'serpina1ClinGen', 'serpina1Nakanishi' ]
      },
      {
        title: 'Significant liver fibrosis (F2 or worse)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 22.1% (2023 meta-analysis). European Alpha-1 Liver Cohort (554 PI*ZZ adults without known liver disease): 20–36% by non-invasive tests. Fibrosis burden was lower in women than in men; age over 50 years, raised ALT, AST, or GGT, and low platelets marked higher burden; lung function did not.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 22.1% (2023 meta-analysis). European Alpha-1 Liver Cohort (554 PI*ZZ adults without known liver disease): 20–36% by non-invasive tests. Male sex marked higher fibrosis burden, as did age over 50 years, raised ALT, AST, or GGT, and low platelets; lung function did not.'
          }
        ],
        sources: [ 'serpina1ClinGen', 'serpina1Hamesch' ]
      },
      {
        title: 'Advanced liver fibrosis (F3–F4)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 8.13% (2023 meta-analysis). European cohort: signs of advanced fibrosis 9- to 20-fold more common than in non-carriers, depending on the test.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 8.13% (2023 meta-analysis). European cohort: signs of advanced fibrosis 9- to 20-fold more common than in non-carriers, depending on the test.'
          }
        ],
        sources: [ 'serpina1ClinGen', 'serpina1Hamesch' ]
      },
      {
        title: 'Cirrhosis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 4–11% across cohorts. Adults followed for AATD liver disease: cirrhosis 10.5%, portal hypertension 3.4%, liver transplantation 14.7%. UK Biobank OR 7.8 (95% CI 2.5–24.6; 3 PI*ZZ cases, none diagnosed with AATD).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 4–11% across cohorts. Adults followed for AATD liver disease: cirrhosis 10.5%, portal hypertension 3.4%, liver transplantation 14.7%. UK Biobank OR 7.8 (95% CI 2.5–24.6; 3 PI*ZZ cases, none diagnosed with AATD).'
          }
        ],
        sources: [ 'serpina1ClinGen', 'serpina1Nakanishi' ]
      },
      {
        title: 'Primary liver cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 1.3% in a selected adult AATD liver series. UK Biobank OR 13.7 (95% CI 3.4–56.0; very few cases). Risk is concentrated in cirrhosis.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 1.3% in a selected adult AATD liver series. UK Biobank OR 13.7 (95% CI 3.4–56.0; very few cases). Risk is concentrated in cirrhosis.'
          }
        ],
        sources: [ 'serpina1ClinGen', 'serpina1Nakanishi', 'serpina1A1f' ]
      },
      {
        title: 'Necrotizing panniculitis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Under 1% to 8.6% across cohorts. UK Biobank OR 71.8 (95% CI 9.6–534.9; very few cases).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Under 1% to 8.6% across cohorts. UK Biobank OR 71.8 (95% CI 9.6–534.9; very few cases).'
          }
        ],
        sources: [ 'serpina1ClinGen', 'serpina1Nakanishi' ]
      },
      {
        title: 'Granulomatosis with polyangiitis †',
        rows: [
          {
            label: 'Women',
            text: 'Recognized association; AATD testing is recommended in this vasculitis. No frequency or OR for PI*ZZ.'
          },
          {
            label: 'Men',
            text: 'Recognized association; AATD testing is recommended in this vasculitis. No frequency or OR for PI*ZZ.'
          }
        ],
        sources: [ 'serpina1GeneReviews', 'serpina1A1f' ]
      },
      {
        title: 'Death from any cause',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: UK Biobank HR 2.4 (95% CI 1.2–4.6) over a median 7.0 years, unadjusted. Standardized mortality ratios 3.6–6.3 versus the general population, mainly respiratory, then liver causes. Never-smokers may have a normal life span.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: UK Biobank HR 2.4 (95% CI 1.2–4.6) over a median 7.0 years, unadjusted. Standardized mortality ratios 3.6–6.3 versus the general population, mainly respiratory, then liver causes. Never-smokers may have a normal life span.'
          }
        ],
        sources: [ 'serpina1Nakanishi', 'serpina1ClinGen', 'serpina1GeneReviews' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate lung, liver, and smoking care here; refer augmentation and fibrosis.',
      summary: 'Confirm the genotype, stop all tobacco, and track lung and liver yearly.',
      steps: [
        {
          title: 'Confirm genotype and AAT level',
          decision: 'PI*SZ carries far less risk than PI*ZZ; two different alleles must be on different copies.',
          actions: [
            [
              'At result',
              'Confirm two variants: homozygous (such as PI*ZZ), or two different variants (Z with S, or a rare or null allele) shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the guidance under If one copy is affected.',
              [ 'serpina1GeneReviews', 'serpina1A1f' ]
            ],
            [
              'At result',
              'Measure serum AAT (mg/dL or µM) once when well; inflammation and pregnancy shift it, so do not rely on the level alone.',
              [ 'serpina1A1f', 'serpina1ClinGen' ]
            ],
            [
              'Considering augmentation',
              'ClinGen lists a serum AAT of about 50–57 mg/dL or below among augmentation criteria.',
              [ 'serpina1ClinGen' ]
            ],
            [
              'Level and genotype disagree',
              'Ask the laboratory about protein phenotyping (Pi-typing) or expanded sequencing for a null or rare allele.',
              [ 'serpina1A1f' ]
            ]
          ]
        },
        {
          title: 'Remove tobacco and inhaled exposures',
          decision: 'The most effective intervention for this genotype.',
          actions: [
            [
              'Current smoker',
              'Start cessation treatment now and follow up until abstinent; cessation can return lung decline toward that of never-smokers.',
              [ 'serpina1A1f', 'serpina1ClinGen' ]
            ],
            [
              'All patients',
              'Avoid secondhand smoke and occupational or home mineral dust, agricultural pollutants, gases, and fumes; review job exposures.',
              [ 'serpina1ClinGen', 'serpina1GeneReviews' ]
            ],
            [
              'All patients',
              'Pneumococcal and yearly influenza vaccination; hepatitis A and B vaccination if not immune.',
              [ 'serpina1ClinGen' ]
            ]
          ]
        },
        {
          title: 'Track lung function yearly',
          decision: 'Order and track here; send abnormal or declining results to pulmonology.',
          actions: [
            [
              'At result',
              'Full pulmonary function testing: spirometry with bronchodilator, lung volumes, and DLCO.',
              [ 'serpina1A1f', 'serpina1ClinGen' ]
            ],
            [
              'Normal baseline spirometry',
              'Repeat spirometry every year. ClinGen and GeneReviews add yearly DLCO; GeneReviews allows every 6–12 months.',
              [ 'serpina1A1f', 'serpina1ClinGen', 'serpina1GeneReviews' ]
            ],
            [
              'Symptoms or abnormal lung function',
              'Baseline chest CT. Do not order serial CT to track progression.',
              [ 'serpina1A1f' ]
            ],
            [
              'Airflow obstruction or emphysema',
              'Refer to pulmonology, ideally an AATD center; treat COPD by standard guidelines, including rehabilitation.',
              [ 'serpina1ClinGen', 'serpina1Ers', 'serpina1A1f' ]
            ]
          ]
        },
        {
          title: 'Stage and monitor the liver',
          decision: 'Baseline here; hepatology stages fibrosis and runs cancer surveillance once it is advanced.',
          actions: [
            [
              'At result',
              'Examine for liver disease; check AST, ALT, GGT, alkaline phosphatase, bilirubin, albumin, INR, platelets, and alpha-fetoprotein (µg/L), with liver ultrasound or transient elastography.',
              [ 'serpina1ClinGen', 'serpina1A1f' ]
            ],
            [
              'Every year, or every 6–12 months',
              'Repeat examination, liver tests including alpha-fetoprotein (µg/L), and ultrasound, with elastography where available. Alpha-1 Foundation: yearly; ClinGen and GeneReviews: every 6–12 months.',
              [ 'serpina1A1f', 'serpina1ClinGen', 'serpina1GeneReviews' ]
            ],
            [
              'All patients',
              'Avoid excess alcohol; address obesity and diabetes. An alcohol link to AATD liver disease is inconsistent.',
              [ 'serpina1ClinGen', 'serpina1Hamesch' ]
            ],
            [
              'Raised liver tests, low platelets, high liver stiffness, or age over 50 years with any abnormality',
              'Refer to hepatology for fibrosis staging.',
              [ 'serpina1Hamesch', 'serpina1ClinGen' ]
            ],
            [
              'Cirrhosis',
              'Hepatology arranges liver ultrasound every 6 months for cancer surveillance (no AATD-specific trials). Severe liver disease is evaluated for transplantation, which corrects the deficiency.',
              [ 'serpina1A1f', 'serpina1ClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer for augmentation when eligible',
          decision: 'Pulmonology decides on weekly intravenous augmentation.',
          actions: [
            [
              'FEV1 30–65% predicted with emphysema',
              'Refer for augmentation (strong recommendation); it slowed FEV1 and CT lung density decline in trials.',
              [ 'serpina1A1f', 'serpina1ClinGen' ]
            ],
            [
              'FEV1 below 30% predicted',
              'Augmentation is recommended (weak recommendation).',
              [ 'serpina1A1f' ]
            ],
            [
              'FEV1 above 65% predicted',
              'Discuss augmentation individually (strong recommendation to discuss), weighing age, rate of FEV1 or DLCO decline, and CT progression.',
              [ 'serpina1A1f' ]
            ],
            [
              'Necrotizing panniculitis',
              'Refer for intravenous augmentation (strong recommendation).',
              [ 'serpina1A1f' ]
            ],
            [
              'Before starting',
              'Pulmonology checks IgA; IgA deficiency is a contraindication under most criteria.',
              [ 'serpina1ClinGen' ]
            ],
            [
              'Liver disease only, or still smoking',
              'Do not refer for liver disease. Not recommended while the patient continues to smoke.',
              [ 'serpina1A1f' ]
            ]
          ]
        },
        {
          title: 'Act on skin signs; test relatives',
          decision: 'Test relatives by genotype, not AAT level alone.',
          actions: [
            [
              'Painful ulcerating nodules on the legs or lower abdomen',
              'Refer to dermatology and pulmonology for suspected necrotizing panniculitis. The Alpha-1 Foundation strongly recommends intravenous augmentation for it; GeneReviews uses dapsone or doxycycline first, then augmentation if refractory.',
              [ 'serpina1A1f', 'serpina1GeneReviews' ]
            ],
            [
              'Siblings',
              'Offer counseling and genotype testing to adult siblings (strong recommendation); each full sibling has a 25% chance of the same genotype.',
              [ 'serpina1A1f', 'serpina1GeneReviews' ]
            ],
            [
              'Parents, children, and extended family',
              "Offer counseling and testing (weaker recommendation). Children carry at least one affected allele; the partner's genotype decides whether a child could be biallelic.",
              [ 'serpina1A1f', 'serpina1GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate lung, liver, and smoking care here; refer augmentation and fibrosis.',
      summary: 'Confirm the genotype, stop all tobacco, and track lung and liver yearly.',
      steps: [
        {
          title: 'Confirm genotype and AAT level',
          decision: 'PI*SZ carries far less risk than PI*ZZ; two different alleles must be on different copies.',
          actions: [
            [
              'At result',
              'Confirm two variants: homozygous (such as PI*ZZ), or two different variants (Z with S, or a rare or null allele) shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the guidance under If one copy is affected.',
              [ 'serpina1GeneReviews', 'serpina1A1f' ]
            ],
            [
              'At result',
              'Measure serum AAT (mg/dL or µM) once when well; inflammation shifts it, so do not rely on the level alone.',
              [ 'serpina1A1f', 'serpina1ClinGen' ]
            ],
            [
              'Considering augmentation',
              'ClinGen lists a serum AAT of about 50–57 mg/dL or below among augmentation criteria.',
              [ 'serpina1ClinGen' ]
            ],
            [
              'Level and genotype disagree',
              'Ask the laboratory about protein phenotyping (Pi-typing) or expanded sequencing for a null or rare allele.',
              [ 'serpina1A1f' ]
            ]
          ]
        },
        {
          title: 'Remove tobacco and inhaled exposures',
          decision: 'The most effective intervention for this genotype.',
          actions: [
            [
              'Current smoker',
              'Start cessation treatment now and follow up until abstinent; cessation can return lung decline toward that of never-smokers.',
              [ 'serpina1A1f', 'serpina1ClinGen' ]
            ],
            [
              'All patients',
              'Avoid secondhand smoke and occupational or home mineral dust, agricultural pollutants, gases, and fumes; review job exposures.',
              [ 'serpina1ClinGen', 'serpina1GeneReviews' ]
            ],
            [
              'All patients',
              'Pneumococcal and yearly influenza vaccination; hepatitis A and B vaccination if not immune.',
              [ 'serpina1ClinGen' ]
            ]
          ]
        },
        {
          title: 'Track lung function yearly',
          decision: 'Order and track here; send abnormal or declining results to pulmonology.',
          actions: [
            [
              'At result',
              'Full pulmonary function testing: spirometry with bronchodilator, lung volumes, and DLCO.',
              [ 'serpina1A1f', 'serpina1ClinGen' ]
            ],
            [
              'Normal baseline spirometry',
              'Repeat spirometry every year. ClinGen and GeneReviews add yearly DLCO; GeneReviews allows every 6–12 months.',
              [ 'serpina1A1f', 'serpina1ClinGen', 'serpina1GeneReviews' ]
            ],
            [
              'Symptoms or abnormal lung function',
              'Baseline chest CT. Do not order serial CT to track progression.',
              [ 'serpina1A1f' ]
            ],
            [
              'Airflow obstruction or emphysema',
              'Refer to pulmonology, ideally an AATD center; treat COPD by standard guidelines, including rehabilitation.',
              [ 'serpina1ClinGen', 'serpina1Ers', 'serpina1A1f' ]
            ]
          ]
        },
        {
          title: 'Stage and monitor the liver',
          decision: 'Baseline here; hepatology stages fibrosis and runs cancer surveillance once it is advanced.',
          actions: [
            [
              'At result',
              'Examine for liver disease; check AST, ALT, GGT, alkaline phosphatase, bilirubin, albumin, INR, platelets, and alpha-fetoprotein (µg/L), with liver ultrasound or transient elastography.',
              [ 'serpina1ClinGen', 'serpina1A1f' ]
            ],
            [
              'Every year, or every 6–12 months',
              'Repeat examination, liver tests including alpha-fetoprotein (µg/L), and ultrasound, with elastography where available. Alpha-1 Foundation: yearly; ClinGen and GeneReviews: every 6–12 months.',
              [ 'serpina1A1f', 'serpina1ClinGen', 'serpina1GeneReviews' ]
            ],
            [
              'All patients',
              'Avoid excess alcohol; address obesity and diabetes. An alcohol link to AATD liver disease is inconsistent.',
              [ 'serpina1ClinGen', 'serpina1Hamesch' ]
            ],
            [
              'Raised liver tests, low platelets, high liver stiffness, or age over 50 years with any abnormality',
              'Refer to hepatology for fibrosis staging.',
              [ 'serpina1Hamesch', 'serpina1ClinGen' ]
            ],
            [
              'Cirrhosis',
              'Hepatology arranges liver ultrasound every 6 months for cancer surveillance (no AATD-specific trials). Severe liver disease is evaluated for transplantation, which corrects the deficiency.',
              [ 'serpina1A1f', 'serpina1ClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer for augmentation when eligible',
          decision: 'Pulmonology decides on weekly intravenous augmentation.',
          actions: [
            [
              'FEV1 30–65% predicted with emphysema',
              'Refer for augmentation (strong recommendation); it slowed FEV1 and CT lung density decline in trials.',
              [ 'serpina1A1f', 'serpina1ClinGen' ]
            ],
            [
              'FEV1 below 30% predicted',
              'Augmentation is recommended (weak recommendation).',
              [ 'serpina1A1f' ]
            ],
            [
              'FEV1 above 65% predicted',
              'Discuss augmentation individually (strong recommendation to discuss), weighing age, rate of FEV1 or DLCO decline, and CT progression.',
              [ 'serpina1A1f' ]
            ],
            [
              'Necrotizing panniculitis',
              'Refer for intravenous augmentation (strong recommendation).',
              [ 'serpina1A1f' ]
            ],
            [
              'Before starting',
              'Pulmonology checks IgA; IgA deficiency is a contraindication under most criteria.',
              [ 'serpina1ClinGen' ]
            ],
            [
              'Liver disease only, or still smoking',
              'Do not refer for liver disease. Not recommended while the patient continues to smoke.',
              [ 'serpina1A1f' ]
            ]
          ]
        },
        {
          title: 'Act on skin signs; test relatives',
          decision: 'Test relatives by genotype, not AAT level alone.',
          actions: [
            [
              'Painful ulcerating nodules on the legs or lower abdomen',
              'Refer to dermatology and pulmonology for suspected necrotizing panniculitis. The Alpha-1 Foundation strongly recommends intravenous augmentation for it; GeneReviews uses dapsone or doxycycline first, then augmentation if refractory.',
              [ 'serpina1A1f', 'serpina1GeneReviews' ]
            ],
            [
              'Siblings',
              'Offer counseling and genotype testing to adult siblings (strong recommendation); each full sibling has a 25% chance of the same genotype.',
              [ 'serpina1A1f', 'serpina1GeneReviews' ]
            ],
            [
              'Parents, children, and extended family',
              "Offer counseling and testing (weaker recommendation). Children carry at least one affected allele; the partner's genotype decides whether a child could be biallelic.",
              [ 'serpina1A1f', 'serpina1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Granulomatosis with polyangiitis has no screening; evaluate symptoms as usual.',
    sources: [ 'serpina1A1f', 'serpina1GeneReviews' ]
  },
  otherGuidance: null,
  closingNote: 'If a pulmonologist or hepatologist already follows the patient, keep one schedule rather than duplicating tests.',
  details: [
    {
      title: 'Severity',
      text: 'Lung disease is the main cause of death, followed by liver complications. Smoking is the dominant modifier.',
      sources: [ 'serpina1ClinGen', 'serpina1GeneReviews' ]
    },
    {
      title: 'Underdiagnosis',
      text: 'About 1–2% of people with COPD have AATD. In UK Biobank, 0.17% of COPD cases were PI*ZZ and only 6.4% of PI*ZZ participants had an AATD diagnosis. A panel finding is often the first diagnosis.',
      sources: [ 'serpina1Nakanishi', 'serpina1ClinGen' ]
    },
    {
      title: 'Genotypes covered',
      text: 'PI*ZZ accounts for more than 90% of severe AATD; the table uses PI*ZZ data. Null/null carries emphysema risk close to 100% in older series; PI*SZ carries lower lung risk. Liver disease is generally restricted to ZZ and SZ; PI*SS carries no clear excess.',
      sources: [ 'serpina1ClinGen', 'serpina1A1f' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Augmentation is lifelong weekly intravenous pooled human AAT. Lung volume reduction surgery is not recommended; lung transplantation is an option at end stage. Liver transplantation is the only effective treatment for severe liver disease and restores AAT levels; adult 5-year survival was 80% in one series.',
      sources: [ 'serpina1A1f', 'serpina1ClinGen', 'serpina1GeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'PI*MZ (about 2–4% of European ancestry) does not cause AATD but is not neutral; the biallelic risks and plan on this page do not apply. COPD OR 2.31 (95% CI 1.60–3.35) versus PI*MM in a meta-analysis, 1.61 (95% CI 0.92–2.81) smoking-adjusted. UK Biobank: FEV1/FVC below 0.7 OR 1.1, or 1.2 above 20 pack-years; cirrhosis OR 1.5 (95% CI 1.2–1.8). Case-control: cirrhosis with fatty liver disease or alcohol misuse, adjusted OR 7.3 (95% CI 2.2–24.8) and 5.8 (95% CI 2.9–11.7). Obesity and diabetes were the main factors associated with raised liver stiffness. Support never smoking, manage alcohol, weight, and diabetes, and test relatives; no augmentation, even with COPD. The S allele: no link with fatty-liver cirrhosis, borderline with alcohol-related cirrhosis (adjusted OR 1.47, 95% CI 0.99–2.19).',
    sources: [ 'serpina1Hersh', 'serpina1Nakanishi', 'serpina1Strnad', 'serpina1Schneider', 'serpina1A1f' ]
  },
  notes: [
    "Frequencies are ranges from reviewed cohorts and meta-analyses, mostly of people diagnosed because of disease, and are not risk by a given age or remaining risk at the patient's current age. UK Biobank ORs come from a largely undiagnosed volunteer cohort with few liver events. Sex-specific estimates were not reported, although male sex was associated with more fibrosis.",
    'The schedule follows the Alpha-1 Foundation clinical practice guidelines (Sandhaus et al., 2016, read in full), checked against the ClinGen adult actionability report AC093 (2024 search) and the GeneReviews summary (read through Europe PMC because NCBI Bookshelf showed a bot check). The 2017 ERS statement was read as its abstract only because the publisher page showed a bot check; it supports management through expert centres. A 2020 ATS/ERS or 2023 ATS AATD document named in the brief could not be identified and is not reflected; the 2003 ATS/ERS statement is superseded for this purpose by the two documents above.',
    'Guidelines differ on surveillance intervals: the Alpha-1 Foundation sets yearly spirometry and yearly liver monitoring, while ClinGen and GeneReviews give every 6–12 months and add yearly DLCO. Augmentation criteria differ between countries, including whether PI*SZ qualifies.',
    'Invitae test 16001 lists full sequencing and deletion/duplication analysis of SERPINA1 with no stated allele restriction, so the report may name Z, S, null, or rare alleles. Whether a given laboratory classifies PI*S as pathogenic varies; confirm which alleles were reported.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'serpina1A1f', 'serpina1ClinGen', 'serpina1GeneReviews', 'serpina1Ers', 'serpina1Nakanishi' ],
  sources: {
    serpina1A1f: {
      title: 'The diagnosis and management of alpha-1 antitrypsin deficiency in the adult (Alpha-1 Foundation clinical practice guidelines)',
      label: 'Sandhaus et al. · Alpha-1 Foundation 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5556762/',
      type: 'US clinical practice guideline',
      note: 'Chronic Obstr Pulm Dis 2016;3:668–682. Read in full. Testing of adult siblings (strong) and wider family (weak) by genotype; tobacco prevention and cessation (strong); full lung function testing at baseline, yearly spirometry, no serial CT; yearly liver monitoring with examination, labs, and ultrasound; liver cancer ultrasound every 6 months when risk is high; augmentation for FEV1 30–65% (strong), below 30% (weak), discussion above 65% (strong), and for necrotizing panniculitis (strong); no serum AAT threshold given and level testing alone not recommended; not for liver disease, not for PI*MZ, not with continued smoking (weak).'
    },
    serpina1ClinGen: {
      title: 'Alpha-1 antitrypsin deficiency: adult actionability summary report (AC093)',
      label: 'ClinGen · AATD actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC093',
      type: 'Evidence summary',
      note: 'Version 2.0.0, literature search August 2024, moderate actionability. Penetrance ranges for COPD, emphysema, bronchiectasis, fibrosis, cirrhosis, and panniculitis; smoking effect on onset and survival; yearly spirometry and DLCO; liver checks every 6–12 months; vaccination; irritant avoidance; augmentation eligibility including IgA check.'
    },
    serpina1GeneReviews: {
      title: 'Alpha-1 Antitrypsin Deficiency (GeneReviews)',
      label: 'GeneReviews · AATD',
      url: 'https://europepmc.org/article/MED/20301692',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC because NCBI Bookshelf showed a bot check. Clinical spectrum including panniculitis and granulomatosis with polyangiitis; surveillance every 6–12 months with lung function, liver tests, ultrasound, and elastography; avoid smoke, occupational pollutants, and excess alcohol; evaluate parents, siblings, and offspring.'
    },
    serpina1Ers: {
      title: 'European Respiratory Society statement: diagnosis and treatment of pulmonary disease in alpha-1 antitrypsin deficiency',
      label: 'Miravitlles et al. · ERS 2017',
      url: 'https://doi.org/10.1183/13993003.00610-2017',
      type: 'European expert statement',
      note: 'Eur Respir J 2017;50:1700610. Abstract only (publisher bot check): management should be supervised by national or regional expert centres.'
    },
    serpina1Nakanishi: {
      title: 'The undiagnosed disease burden associated with alpha-1 antitrypsin deficiency genotypes',
      label: 'Nakanishi et al. · Eur Respir J 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7726845/',
      type: 'Population cohort study',
      note: 'UK Biobank, 140 PI*ZZ versus 398,424 PI*MM: ORs for COPD 8.8, bronchiectasis 7.3, cirrhosis 7.8, hepatic carcinoma 13.7, panniculitis 71.8; mortality HR 2.4; 6.4% of PI*ZZ diagnosed; PI*MZ cirrhosis OR 1.5 and FEV1/FVC OR 1.1.'
    },
    serpina1Hamesch: {
      title: 'Liver fibrosis and metabolic alterations in adults with alpha-1-antitrypsin deficiency caused by the Pi*ZZ mutation',
      label: 'Hamesch et al. · Gastroenterology 2019',
      url: 'https://europepmc.org/article/MED/31121167',
      type: 'Multinational cohort study',
      note: 'Abstract read. 554 PI*ZZ adults without known liver disease: significant fibrosis suspected in 20–36%; advanced fibrosis 9- to 20-fold more common than in non-carriers; male sex, age over 50 years, raised liver enzymes, and low platelets associated with fibrosis.'
    },
    serpina1Strnad: {
      title: 'Heterozygous carriage of the alpha1-antitrypsin Pi*Z variant increases the risk to develop liver cirrhosis',
      label: 'Strnad et al. · Gut 2019',
      url: 'https://europepmc.org/article/MED/30068662',
      type: 'Case-control study',
      note: 'Abstract read. Pi*Z carriage raised cirrhosis odds in NAFLD (adjusted OR 7.3) and alcohol misuse (5.8); Pi*S only borderline with alcohol (1.47).'
    },
    serpina1Schneider: {
      title: 'Liver phenotypes of European adults heterozygous or homozygous for Pi*Z variant of AAT (Pi*MZ vs Pi*ZZ genotype) and noncarriers',
      label: 'Schneider et al. · Gastroenterology 2020',
      url: 'https://doi.org/10.1053/j.gastro.2020.04.058',
      type: 'Cohort study',
      note: 'Abstract read. Liver stiffness 7.1 kPa or more in 10% of PI*MZ versus 4% of noncarriers (adjusted OR 4.8); obesity and diabetes were the main associated factors.'
    },
    serpina1Hersh: {
      title: 'Chronic obstructive pulmonary disease in alpha1-antitrypsin PI MZ heterozygotes: a meta-analysis',
      label: 'Hersh et al. · Thorax 2004',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1746834/',
      type: 'Meta-analysis',
      note: 'Abstract read. COPD OR 2.31 for PI*MZ versus PI*MM across 16 studies, 1.61 (not significant) in studies adjusted for smoking.'
    }
  }
};
