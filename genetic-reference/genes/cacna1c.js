// CACNA1C record for the Aleron genetic reference. Heterozygous page.
// Gain-of-function variants cause Timothy syndrome (ClinGen definitive) or nonsyndromic LQT8 (moderate);
// Brugada and short QT associations are disputed. The plan opens with a variant-type check.
export default {
  symbol: 'CACNA1C',
  meta: {
    full: 'Calcium voltage-gated channel subunit alpha1 C',
    sub: 'Timothy syndrome and LQT8',
    tags: 'Timothy syndrome LQT8 Long QT syndrome CACNA1C-related disorder Syndactyly Hypoglycemia Anesthesia Congenital heart disease Brugada Short QT Cav1.2 Channelopathy Autism'
  },
  genotype: 'Heterozygous',
  summary: 'Gain-of-function CACNA1C variants cause Timothy syndrome, a multisystem disorder with severe long QT from infancy, or usually milder nonsyndromic long QT type 8 (LQT8). Brugada and short QT associations are disputed, so the exact variant decides the plan.',
  table: {
    caption: 'Arrhythmia and multisystem risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'ts1', label: 'Frequency, Timothy syndrome type 1 (%)' },
      { key: 'lqt8', label: 'Frequency, diagnosed nonsyndromic LQT8 (%)' }
    ],
    rows: [
      {
        id: 'lqt',
        name: 'Long QT syndrome diagnosed',
        women: { ts1: '100%', lqt8: 'By definition (6 of 6)' },
        men: { ts1: '100%', lqt8: 'By definition (6 of 6)' }
      },
      {
        id: 'sudden-death',
        name: 'Sudden death',
        women: { ts1: '27%', lqt8: '0 of 12 (survey)' },
        men: { ts1: '27%', lqt8: '0 of 12 (survey)' }
      },
      {
        id: 'chd',
        name: 'Congenital heart defect',
        women: { ts1: '37%', lqt8: '25%' },
        men: { ts1: '37%', lqt8: '25%' }
      },
      {
        id: 'hypoglycemia',
        name: 'Hypoglycemia',
        women: { ts1: '54%', lqt8: '36%' },
        men: { ts1: '54%', lqt8: '36%' }
      },
      {
        id: 'anesthesia',
        name: 'Abnormal response to anesthesia',
        women: { ts1: '68%', lqt8: '50%' },
        men: { ts1: '68%', lqt8: '50%' }
      },
      {
        id: 'seizures',
        name: 'Seizure disorder',
        women: { ts1: '33%', lqt8: '9%' },
        men: { ts1: '33%', lqt8: '9%' }
      }
    ],
    note: "Self- or parent-reported survey: 30 with Timothy syndrome type 1 (p.Gly406Arg, exon 8A), 12 with nonsyndromic LQT8, a group selected by its LQT8 diagnosis; to date, small numbers. A screened adult carrier's chance of QT prolongation is not established. All rows pool both sexes."
  },
  riskDetails: {
    notes: [
      'Diagnosed families, not panel-found adults; no penetrance, age-specific risk, or OR exists for asymptomatic carriers. Extracardiac features occurred in every group, including LQT8, so LQT8 now sits within CACNA1C-related disorders and needs a full multisystem review.'
    ],
    sections: [
      {
        title: 'Long QT syndrome diagnosed',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Timothy syndrome type 1: 26 of 26; LQT8: 6 of 6. Timothy syndrome series (17 patients): mean QTc 640 ms (range 500–976 ms). Timothy syndrome: QTc often above 600 ms with functional 2:1 AV block; LQT8: milder, no AV block, usually diagnosed in childhood. CACNA1C variants in 7 of 278 (2.5%) genotype-negative LQTS probands.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Timothy syndrome type 1: 26 of 26; LQT8: 6 of 6. Timothy syndrome series (17 patients): mean QTc 640 ms (range 500–976 ms). Timothy syndrome: QTc often above 600 ms with functional 2:1 AV block; LQT8: milder, no AV block, usually diagnosed in childhood. CACNA1C variants in 7 of 278 (2.5%) genotype-negative LQTS probands.'
          }
        ],
        sources: [ 'cacna1cNatHist', 'cacna1cDufendach', 'cacna1cEhra', 'cacna1cFukuyama' ]
      },
      {
        title: 'Sudden death',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Timothy syndrome type 1: 8 of 30 died, mean age 3.2 years (range 3 months to 6 years); seven male. LQT8: 0 of 12, all living, current mean age 28 years (range 6–71 years); a small self-selected survey. A genetic screening series of long QT probands concludes that CACNA1C variants without Timothy syndrome features may cause fatal arrhythmia attacks. 17-patient series: 11 aborted cardiac arrests (6 with general anesthesia, 2 with hypoglycemia) and 4 sudden deaths from ventricular fibrillation.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Timothy syndrome type 1: 8 of 30 died, mean age 3.2 years (range 3 months to 6 years); seven male. LQT8: 0 of 12, all living, current mean age 28 years (range 6–71 years); a small self-selected survey. A genetic screening series of long QT probands concludes that CACNA1C variants without Timothy syndrome features may cause fatal arrhythmia attacks. 17-patient series: 11 aborted cardiac arrests (6 with general anesthesia, 2 with hypoglycemia) and 4 sudden deaths from ventricular fibrillation.'
          }
        ],
        sources: [ 'cacna1cNatHist', 'cacna1cDufendach', 'cacna1cFukuyama' ]
      },
      {
        title: 'Congenital heart defect',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Timothy syndrome type 1: 11 of 30; LQT8: 2 of 8, unspecified. Ventricular septal defects, tetralogy of Fallot, and hypertrophic cardiomyopathy.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Timothy syndrome type 1: 11 of 30; LQT8: 2 of 8, unspecified. Ventricular septal defects, tetralogy of Fallot, and hypertrophic cardiomyopathy.'
          }
        ],
        sources: [ 'cacna1cNatHist', 'cacna1cEhra' ]
      },
      {
        title: 'Hypoglycemia',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Timothy syndrome type 1: 14 of 26; LQT8: 4 of 11. Linked to 2 of 7 Timothy syndrome deaths assessed and to cardiac arrest and sudden death, particularly during illness or fasting.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Timothy syndrome type 1: 14 of 26; LQT8: 4 of 11. Linked to 2 of 7 Timothy syndrome deaths assessed and to cardiac arrest and sudden death, particularly during illness or fasting.'
          }
        ],
        sources: [ 'cacna1cNatHist', 'cacna1cDufendach', 'cacna1cConsensus' ]
      },
      {
        title: 'Abnormal response to anesthesia',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Timothy syndrome type 1: 19 of 28; LQT8: 5 of 10. Anesthesia induced ventricular arrhythmia in at least 12 of 30 (40%) Timothy syndrome type 1 cases; one child died after anesthesia.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Timothy syndrome type 1: 19 of 28; LQT8: 5 of 10. Anesthesia induced ventricular arrhythmia in at least 12 of 30 (40%) Timothy syndrome type 1 cases; one child died after anesthesia.'
          }
        ],
        sources: [ 'cacna1cNatHist', 'cacna1cGeneReviews' ]
      },
      {
        title: 'Seizure disorder',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Timothy syndrome type 1: 10 of 30; LQT8: 1 of 11. Autism in 6 of 12 (50%) Timothy syndrome type 1 respondents, against 80% originally described.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Timothy syndrome type 1: 10 of 30; LQT8: 1 of 11. Autism in 6 of 12 (50%) Timothy syndrome type 1 respondents, against 80% originally described.'
          }
        ],
        sources: [ 'cacna1cNatHist' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm variant type, order baseline and anesthesia alert; refer treatment.',
      summary: 'Beta-blocker, device, and multisystem decisions go to specialists.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Timothy syndrome, LQT8, and the disputed associations need different handling.',
          actions: [
            [
              'p.Gly406Arg (exon 8A or exon 8) or p.Gly402Ser',
              'Timothy syndrome variant, usually diagnosed in infancy and mostly de novo; an unaffected adult may be mosaic, so ask the variant fraction. Refer to clinical genetics and inherited arrhythmia electrophysiology first.',
              [ 'cacna1cConsensus', 'cacna1cNatHist', 'cacna1cGeneReviews' ]
            ],
            [
              'Other missense variant reported for LQTS',
              'Nonsyndromic LQT8 (ClinGen moderate); classify with extra care. Confirm the classification and match it to the ECG before lifelong treatment, and review all organ systems.',
              [ 'cacna1cClinGen', 'cacna1cAdler', 'cacna1cConsensus', 'cacna1cNatHist' ]
            ],
            [
              'Variant reported for Brugada or short QT syndrome',
              'Both disputed; some reported variants are too common to cause either. Act on the ECG, not the gene, and ask the laboratory to review the classification.',
              [ 'cacna1cClinGen', 'cacna1cWalsh', 'cacna1cEhra' ]
            ],
            [
              'CACNA1C-related neurodevelopmental disorder',
              'Can occur without cardiac disease. Complete the cardiac evaluation and refer to clinical genetics and neurology.',
              [ 'cacna1cGeneReviews', 'cacna1cEhra' ]
            ]
          ]
        },
        {
          title: 'Order baseline and safety alerts',
          decision: 'Screen for extracardiac features too.',
          actions: [
            [
              'At result',
              '12-lead ECG: QTc (ms), 2:1 AV block, T wave alternans, and bradycardia. ESC: LQTS at QTc 480 ms or more on repeated ECGs, or with a pathogenic variant regardless of QTc (class 1).',
              [ 'cacna1cEsc', 'cacna1cEhra' ]
            ],
            [
              'At result',
              '24-hour Holter and echocardiogram for congenital heart defects and hypertrophic cardiomyopathy.',
              [ 'cacna1cGeneReviews', 'cacna1cEhra' ]
            ],
            [
              'QTc borderline on resting ECG',
              'Electrophysiology may add an exercise test, which can bring out functional 2:1 AV block and support the diagnosis.',
              [ 'cacna1cConsensus' ]
            ],
            [
              'At result',
              'Ask about hypoglycemia, seizures, developmental or learning problems, recurrent infections, and syndactyly; refer to clinical genetics if any.',
              [ 'cacna1cConsensus', 'cacna1cGeneReviews' ]
            ],
            [
              'Every prescription',
              'Avoid QT-prolonging drugs (CredibleMeds) and correct electrolytes (class 1). Avoid drugs and dietary practices that could cause hypoglycemia. Calcium channel blockers are not effective in Timothy syndrome.',
              [ 'cacna1cGeneReviews', 'cacna1cEsc', 'cacna1cConsensus' ]
            ],
            [
              'Any surgery, procedure, or sedation',
              'Anesthesia triggers arrhythmia: add a record alert and require a plan agreed with electrophysiology and anesthesia, with close cardiac monitoring. Avoid prolonged fasting and check glucose perioperatively.',
              [ 'cacna1cGeneReviews', 'cacna1cDufendach', 'cacna1cNatHist' ]
            ]
          ]
        },
        {
          title: 'Refer for treatment decisions',
          decision: 'Electrophysiology decides drugs, devices, and denervation; continue prescriptions here.',
          actions: [
            [
              'Electrophysiology, at result',
              'Nonselective beta-blocker with QT prolongation (ESC class 1); consider with a pathogenic variant and normal QTc (class 2a). Nadolol preferred; mexiletine may be used. EHRA advises beta-blockers for Timothy syndrome variants.',
              [ 'cacna1cEsc', 'cacna1cGeneReviews', 'cacna1cEhra' ]
            ],
            [
              'Timothy syndrome',
              'Consider an early ICD. The 2026 consensus does not recommend beta-blockers alone; EHRA advises an ICD on beta-blockers when QTc exceeds 550 ms. Left cardiac sympathetic denervation has mixed evidence for refractory symptoms.',
              [ 'cacna1cConsensus', 'cacna1cEhra' ]
            ],
            [
              'Bradycardia or 2:1 AV block',
              'Pacing decision by electrophysiology.',
              [ 'cacna1cGeneReviews' ]
            ],
            [
              'LQT8 with borderline or prolonged QTc',
              'ICD or loop recorder case by case. ICD after cardiac arrest (class 1).',
              [ 'cacna1cConsensus', 'cacna1cEsc' ]
            ],
            [
              'Follow-up',
              'Cardiology every 6–12 months with ECG, Holter, and echocardiogram (GeneReviews); at least annual review with ECG (2026 consensus).',
              [ 'cacna1cGeneReviews', 'cacna1cConsensus', 'cacna1cEhra' ]
            ],
            [
              'Multisystem disease',
              'Refer to endocrinology and neurology. Home glucose monitoring and a hypoglycemia and seizure rescue kit, with training, for illness or stress.',
              [ 'cacna1cConsensus' ]
            ]
          ]
        },
        {
          title: 'Act on events; plan pregnancy; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Syncope or palpitations',
              'Urgent electrophysiology review. Arrhythmic syncope on beta-blockers is an ICD indication (class 1).',
              [ 'cacna1cEsc' ]
            ],
            [
              'Illness with fasting or poor intake',
              'Check glucose and treat hypoglycemia promptly.',
              [ 'cacna1cDufendach', 'cacna1cConsensus' ]
            ],
            [
              'Pregnancy planned or under way',
              'Continue the beta-blocker through pregnancy and postpartum (class 1); nadolol is not linked to more congenital anomalies. Before conception, refer for pre-pregnancy counseling with cardiology and maternal-fetal medicine, with the Pregnancy Heart Team for moderate or higher risk (modified WHO 2.0 class II–III and above; ESC 2025 pregnancy guideline), and genetic counseling: 50% transmission, monitor an at-risk fetus for bradycardia, prenatal and preimplantation testing available.',
              [ 'cacna1cEscPregnancy2025', 'cacna1cEscPregnancy', 'cacna1cGeneReviews' ]
            ],
            [
              'Clinical genetics, for relatives',
              'Test first-degree relatives (class 1) and at-risk relatives of any age from birth. A positive result does not predict whether or when symptoms occur. After a de novo variant, gonadal mosaicism keeps sibling risk above population level.',
              [ 'cacna1cGeneReviews', 'cacna1cEsc' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm variant type, order baseline and anesthesia alert; refer treatment.',
      summary: 'Beta-blocker, device, and multisystem decisions go to specialists.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Timothy syndrome, LQT8, and the disputed associations need different handling.',
          actions: [
            [
              'p.Gly406Arg (exon 8A or exon 8) or p.Gly402Ser',
              'Timothy syndrome variant, usually diagnosed in infancy and mostly de novo; an unaffected adult may be mosaic, so ask the variant fraction. Refer to clinical genetics and inherited arrhythmia electrophysiology first.',
              [ 'cacna1cConsensus', 'cacna1cNatHist', 'cacna1cGeneReviews' ]
            ],
            [
              'Other missense variant reported for LQTS',
              'Nonsyndromic LQT8 (ClinGen moderate); classify with extra care. Confirm the classification and match it to the ECG before lifelong treatment, and review all organ systems.',
              [ 'cacna1cClinGen', 'cacna1cAdler', 'cacna1cConsensus', 'cacna1cNatHist' ]
            ],
            [
              'Variant reported for Brugada or short QT syndrome',
              'Both disputed; some reported variants are too common to cause either. Act on the ECG, not the gene, and ask the laboratory to review the classification.',
              [ 'cacna1cClinGen', 'cacna1cWalsh', 'cacna1cEhra' ]
            ],
            [
              'CACNA1C-related neurodevelopmental disorder',
              'Can occur without cardiac disease. Complete the cardiac evaluation and refer to clinical genetics and neurology.',
              [ 'cacna1cGeneReviews', 'cacna1cEhra' ]
            ]
          ]
        },
        {
          title: 'Order baseline and safety alerts',
          decision: 'Screen for extracardiac features too.',
          actions: [
            [
              'At result',
              '12-lead ECG: QTc (ms), 2:1 AV block, T wave alternans, and bradycardia. ESC: LQTS at QTc 480 ms or more on repeated ECGs, or with a pathogenic variant regardless of QTc (class 1).',
              [ 'cacna1cEsc', 'cacna1cEhra' ]
            ],
            [
              'At result',
              '24-hour Holter and echocardiogram for congenital heart defects and hypertrophic cardiomyopathy.',
              [ 'cacna1cGeneReviews', 'cacna1cEhra' ]
            ],
            [
              'QTc borderline on resting ECG',
              'Electrophysiology may add an exercise test, which can bring out functional 2:1 AV block and support the diagnosis.',
              [ 'cacna1cConsensus' ]
            ],
            [
              'At result',
              'Ask about hypoglycemia, seizures, developmental or learning problems, recurrent infections, and syndactyly; refer to clinical genetics if any.',
              [ 'cacna1cConsensus', 'cacna1cGeneReviews' ]
            ],
            [
              'Every prescription',
              'Avoid QT-prolonging drugs (CredibleMeds) and correct electrolytes (class 1). Avoid drugs and dietary practices that could cause hypoglycemia. Calcium channel blockers are not effective in Timothy syndrome.',
              [ 'cacna1cGeneReviews', 'cacna1cEsc', 'cacna1cConsensus' ]
            ],
            [
              'Any surgery, procedure, or sedation',
              'Anesthesia triggers arrhythmia: add a record alert and require a plan agreed with electrophysiology and anesthesia, with close cardiac monitoring. Avoid prolonged fasting and check glucose perioperatively.',
              [ 'cacna1cGeneReviews', 'cacna1cDufendach', 'cacna1cNatHist' ]
            ]
          ]
        },
        {
          title: 'Refer for treatment decisions',
          decision: 'Electrophysiology decides drugs, devices, and denervation; continue prescriptions here.',
          actions: [
            [
              'Electrophysiology, at result',
              'Nonselective beta-blocker with QT prolongation (ESC class 1); consider with a pathogenic variant and normal QTc (class 2a). Nadolol preferred; mexiletine may be used. EHRA advises beta-blockers for Timothy syndrome variants.',
              [ 'cacna1cEsc', 'cacna1cGeneReviews', 'cacna1cEhra' ]
            ],
            [
              'Timothy syndrome',
              'Consider an early ICD. The 2026 consensus does not recommend beta-blockers alone; EHRA advises an ICD on beta-blockers when QTc exceeds 550 ms. Left cardiac sympathetic denervation has mixed evidence for refractory symptoms.',
              [ 'cacna1cConsensus', 'cacna1cEhra' ]
            ],
            [
              'Bradycardia or 2:1 AV block',
              'Pacing decision by electrophysiology.',
              [ 'cacna1cGeneReviews' ]
            ],
            [
              'LQT8 with borderline or prolonged QTc',
              'ICD or loop recorder case by case. ICD after cardiac arrest (class 1).',
              [ 'cacna1cConsensus', 'cacna1cEsc' ]
            ],
            [
              'Follow-up',
              'Cardiology every 6–12 months with ECG, Holter, and echocardiogram (GeneReviews); at least annual review with ECG (2026 consensus).',
              [ 'cacna1cGeneReviews', 'cacna1cConsensus', 'cacna1cEhra' ]
            ],
            [
              'Multisystem disease',
              'Refer to endocrinology and neurology. Home glucose monitoring and a hypoglycemia and seizure rescue kit, with training, for illness or stress.',
              [ 'cacna1cConsensus' ]
            ]
          ]
        },
        {
          title: 'Act on events; plan a family; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Syncope or palpitations',
              'Urgent electrophysiology review. Arrhythmic syncope on beta-blockers is an ICD indication (class 1).',
              [ 'cacna1cEsc' ]
            ],
            [
              'Illness with fasting or poor intake',
              'Check glucose and treat hypoglycemia promptly.',
              [ 'cacna1cDufendach', 'cacna1cConsensus' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Genetic counseling before conception: 50% transmission, monitor an at-risk fetus for bradycardia, prenatal and preimplantation testing available.',
              [ 'cacna1cGeneReviews' ]
            ],
            [
              'Clinical genetics, for relatives',
              'Test first-degree relatives (class 1) and at-risk relatives of any age from birth. A positive result does not predict whether or when symptoms occur. After a de novo variant, gonadal mosaicism keeps sibling risk above population level.',
              [ 'cacna1cGeneReviews', 'cacna1cEsc' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Neurodevelopmental, infectious, dental, and gastrointestinal features have no adult screening; annual neurodevelopmental review applies only under 18 years.',
    sources: [ 'cacna1cConsensus', 'cacna1cNatHist' ]
  },
  otherGuidance: {
    title: 'Other CACNA1C guidance',
    items: [
      {
        name: 'Brugada pattern or short QT interval',
        text: 'Manage the ECG diagnosis under its own guidance. GeneReviews describes quinidine, ablation for symptomatic Brugada syndrome, and aggressive fever treatment. ClinGen disputes both associations; the CACNA1C variant is not evidence of either disease.',
        sources: [ 'cacna1cGeneReviews', 'cacna1cClinGen', 'cacna1cWalsh' ]
      }
    ]
  },
  closingNote: 'With an ICD or pacemaker, keep the device clinic schedule; yearly device evaluation where remote monitoring is available.',
  details: [
    {
      title: 'Severity',
      text: 'Timothy syndrome historically killed many children early from arrhythmia, anesthesia, and hypoglycemia; early ICD implantation has markedly improved survival. Fewer than 70 patients are reported.',
      sources: [ 'cacna1cNatHist', 'cacna1cDufendach', 'cacna1cConsensus', 'cacna1cEhra' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for Timothy syndrome (2023), moderate for LQTS (2020), disputed for short QT (2020) and Brugada syndrome (2025; EHRA cites an earlier limited rating). Test in Timothy syndrome; may test in high-probability LQTS.',
      sources: [ 'cacna1cClinGen', 'cacna1cWilde', 'cacna1cAdler', 'cacna1cWalsh', 'cacna1cEhra' ]
    },
    {
      title: 'Variant reporting',
      text: 'No single reference transcript exists, so report the exact protein and genomic change. Do not infer pathogenicity from presumed gain or loss of function; re-evaluate classification periodically.',
      sources: [ 'cacna1cConsensus' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic CACNA1C condition is established; these risks and plan are unstudied there. Refer to clinical genetics.',
    sources: [ 'cacna1cGeneReviews' ]
  },
  notes: [
    'Recommendation classes follow the 2022 ESC guideline on ventricular arrhythmias and sudden cardiac death, read from the open-access publisher PDF held in the University of Pavia repository; the ESC has no CACNA1C-specific recommendations, so its LQTS recommendations are applied. GeneReviews CACNA1C-related disorders (Napolitano and Priori, revision September 2025) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check. The 2026 Timothy syndrome consensus and the 2026 EHRA consensus were read in full; EHRA strength symbols did not extract. The 2013 HRS/EHRA/APHRS consensus was not accessible.',
    'Guidance differs on beta-blockers in Timothy syndrome: EHRA advises them, while the 2026 consensus advises against using them alone and favors early ICD. Table figures are survey frequencies in diagnosed, mostly young people, not penetrance or remaining risk for an adult found by screening.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'cacna1cEsc', 'cacna1cGeneReviews', 'cacna1cConsensus', 'cacna1cEhra', 'cacna1cNatHist' ],
  sources: {
    cacna1cGeneReviews: {
      title: 'CACNA1C-related disorders',
      label: 'GeneReviews · Napolitano and Priori 2025',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1403/',
      type: 'Clinical reference · Revision September 2025',
      note: 'Summary read through Europe PMC (PMID 20301577). Phenotype spectrum; nadolol and mexiletine for long QT; quinidine for short QT and Brugada presentations; ICD for tachyarrhythmias; pacemaker or temporary pacing for bradycardia with 2:1 AV block; anesthesia as a trigger needing close monitoring; avoid QT-prolonging drugs and drugs or dietary practices that could cause hypoglycemia; cardiology every 6–12 months with ECG, Holter, echocardiogram; predictive testing from birth; pregnancy; de novo and mosaic inheritance.'
    },
    cacna1cConsensus: {
      title: 'Timothy syndrome and CACNA1C-related disorder: first international language and management guidelines consensus statement',
      label: 'Underwood et al. · Eur J Hum Genet 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13654601/',
      type: 'International Delphi consensus',
      note: 'Full text read. CACNA1C-related disorder nomenclature; ICDs most effective; beta-blockers not standalone; calcium channel blockers ineffective; Table 2 minimum care: annual cardiac review with ECG, early ICD in Timothy syndrome, case-specific ICD or loop recorder in LQT8, glucose monitoring and rescue kits; variant reporting with genomic coordinates.'
    },
    cacna1cNatHist: {
      title: 'A natural history study of Timothy syndrome',
      label: 'Timothy et al. · Orphanet J Rare Dis 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11585941/',
      type: 'Survey-based natural history study',
      note: 'Full text and tables read. 87 respondents (30 Timothy syndrome type 1, 12 diagnosed nonsyndromic LQT8): deaths, congenital heart defects, hypoglycemia, anesthesia responses, seizures, ICD and drug use by group.'
    },
    cacna1cDufendach: {
      title: 'Clinical outcomes and modes of death in Timothy syndrome: a multicenter international study of a rare disorder',
      label: 'Dufendach et al. · JACC Clin Electrophysiol 2018',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30067485/',
      type: 'Multicenter retrospective series',
      note: 'Abstract read. 17 patients: mean QTc 640 ms; 76% with ICD; 11 aborted cardiac arrests (6 with anesthesia, 2 with hypoglycemia); 4 sudden deaths.'
    },
    cacna1cEsc: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC 2022 · Sections 5.1.4, 7.2.2',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Recommendation Tables 2 and 41: cascade testing (1, C); LQTS diagnosis (1, C); avoid QT-prolonging drugs and correct electrolytes (1, C); beta-blockers with QT prolongation (1, B) and with a normal QTc (2a, B); ICD after arrest (1, B) and for symptoms on therapy (1, C). Timothy syndrome described as LQT8 with syndactyly and cardiac malformations.'
    },
    cacna1cEscPregnancy: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias: pregnancy',
      label: 'ESC 2022 · Section 8.1, Table 47',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Continuation of beta-blockers during pregnancy and postpartum in women with LQTS (1, C).'
    },
    cacna1cEscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling for women with heart disease who are considering pregnancy and Pregnancy Heart Team involvement for modified WHO 2.0 class II–III and above. The beta-blocker continuation class rests on ESC 2022 (cacna1cEscPregnancy).'
    },
    cacna1cEhra: {
      title: 'Diagnosis and management of very rare primary arrhythmia syndromes in children and adults: an EHRA clinical consensus statement',
      label: 'Sarquella-Brugada et al. · Europace 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13522997/',
      type: 'European expert consensus',
      note: 'Full text read; strength symbols not extracted. CACNA1C phenotype spectrum; Timothy syndrome under 70 reported patients, QTc often above 600 ms; LQT8 milder; beta-blockers for Timothy syndrome variants; ICD on beta-blockers with QTc above 550 ms; periodic ECG and Holter.'
    },
    cacna1cWilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'CACNA1C definitive in Timothy syndrome, moderate in LQTS; testing should be offered in Timothy syndrome and may be performed in high-probability LQTS; calcium channel genes at most limited for short QT syndrome.'
    },
    cacna1cClinGen: {
      title: 'CACNA1C gene-disease validity curations',
      label: 'ClinGen · CACNA1C',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:1390',
      type: 'Curated gene resource',
      note: 'Downloaded October 2026: definitive for Timothy syndrome (2023); moderate for long QT syndrome (2020); disputed for short QT syndrome (2020) and Brugada syndrome (2025).'
    },
    cacna1cAdler: {
      title: 'An international, multicentered, evidence-based reappraisal of genes reported to cause congenital long QT syndrome',
      label: 'Adler et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7017940/',
      type: 'Gene curation study',
      note: 'Moderate evidence for CACNA1C in isolated LQTS, definitive for Timothy syndrome; extra care before classifying such variants as pathogenic.'
    },
    cacna1cWalsh: {
      title: 'Evaluation of gene validity for CPVT and short QT syndrome in sudden arrhythmic death',
      label: 'Walsh et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9009401/',
      type: 'Gene curation study',
      note: 'CACNA1C disputed for short QT syndrome: reported cases mostly Brugada syndrome with a relatively short QT, and p.Arg1977Gln too common (about 1 in 800 Ashkenazi Jewish people) to be causal.'
    },
    cacna1cFukuyama: {
      title: 'Long QT syndrome type 8: novel CACNA1C mutations causing QT prolongation and variant phenotypes',
      label: 'Fukuyama et al. · Europace 2014',
      url: 'https://pubmed.ncbi.nlm.nih.gov/24728418/',
      type: 'Genetic screening study',
      note: 'Abstract read. CACNA1C variants in 7 of 278 (2.5%) genotype-negative LQTS probands; even without Timothy syndrome features, CACNA1C variants may cause QT prolongation and/or fatal arrhythmia attacks.'
    }
  }
};
