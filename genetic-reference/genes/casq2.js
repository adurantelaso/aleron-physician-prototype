// CASQ2 record for the Aleron 163-gene reference. Biallelic page; carriers are covered under "If one copy is affected".
// One plan for women and men; pregnancy is a trigger within the plan.
export default {
  symbol: 'CASQ2',
  meta: {
    full: 'Calsequestrin 2',
    sub: 'CPVT type 2',
    tags: 'Arrhythmia CPVT Catecholaminergic polymorphic ventricular tachycardia Recessive Sudden cardiac death Exercise syncope Calsequestrin Carrier'
  },
  genotype: 'Biallelic',
  summary: 'Recessive CPVT: polymorphic or bidirectional ventricular tachycardia with exercise or emotion in a structurally normal heart, nearly always expressed and usually starting in childhood. A single variant is usually a carrier state, but a minority of carriers show CPVT, so carriers need a baseline exercise test and Holter, repeated periodically.',
  table: {
    caption: 'Arrhythmic risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'probands', label: 'Frequency, biallelic probands (%)' },
      { key: 'relatives', label: 'Frequency, biallelic relatives (%)' }
    ],
    rows: [
      {
        id: 'ectopy',
        name: 'Exercise- or adrenaline-induced ventricular ectopy (CPVT phenotype)',
        women: { probands: '100%', relatives: '89%' },
        men: { probands: '100%', relatives: '89%' }
      },
      {
        id: 'pvt',
        name: 'Polymorphic or bidirectional ventricular tachycardia on testing',
        women: { probands: '92%', relatives: '56%' },
        men: { probands: '92%', relatives: '56%' }
      },
      {
        id: 'syncope',
        name: 'Cardiac syncope',
        women: { probands: '88%', relatives: '50%' },
        men: { probands: '88%', relatives: '50%' }
      },
      {
        id: 'aca',
        name: 'Aborted cardiac arrest',
        women: { probands: '21%', relatives: '0%' },
        men: { probands: '21%', relatives: '0%' }
      },
      {
        id: 'scd',
        name: 'Sudden cardiac death',
        women: { probands: '0%', relatives: '10%' },
        men: { probands: '0%', relatives: '10%' }
      }
    ],
    note: '24 probands and 10 relatives, mostly children; birth to last follow-up; every first event occurred before treatment. Relatives: 9 tested for ectopy, 10 for events. Probands were selected for CPVT; the relatives column is closer to a screen-detected result. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'International series of 112 people with CASQ2 variants (34 biallelic, 78 with one variant); probands ascertained for childhood CPVT, not screen-detected adults.',
      'Two different variants count as biallelic only when confirmed in trans.'
    ],
    sections: [
      {
        title: 'Exercise- or adrenaline-induced ventricular ectopy (CPVT phenotype)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Probands: 24 of 24 (100%) adrenergic-induced PVCs, 22 of 24 (92%) bigeminy on treadmill, epinephrine infusion, or Holter. Relatives: 8 of 9 tested (89%). All biallelic: 33 of 34 (97.1%); the exception was a 4-year-old with a normal Holter and no treadmill test yet.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Probands: 24 of 24 (100%) adrenergic-induced PVCs, 22 of 24 (92%) bigeminy on treadmill, epinephrine infusion, or Holter. Relatives: 8 of 9 tested (89%). All biallelic: 33 of 34 (97.1%); the exception was a 4-year-old with a normal Holter and no treadmill test yet.'
          }
        ],
        sources: [ 'casq2Ng' ]
      },
      {
        title: 'Polymorphic or bidirectional ventricular tachycardia on testing',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Probands 22 of 24 (92%); relatives 5 of 9 tested (56%).' },
          { label: 'Men', text: 'Sexes pooled: Probands 22 of 24 (92%); relatives 5 of 9 tested (56%).' }
        ],
        sources: [ 'casq2Ng' ]
      },
      {
        title: 'Cardiac syncope',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Probands 21 of 24 (88%), first at 7.9 ± 3.3 years; relatives 5 of 10 (50%), at 8.8 ± 3.0 years. All 34: syncope, aborted arrest, or sudden death in 26 (76.5%), median age 7 years (95% CI 6–11 years).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Probands 21 of 24 (88%), first at 7.9 ± 3.3 years; relatives 5 of 10 (50%), at 8.8 ± 3.0 years. All 34: syncope, aborted arrest, or sudden death in 26 (76.5%), median age 7 years (95% CI 6–11 years).'
          }
        ],
        sources: [ 'casq2Ng' ]
      },
      {
        title: 'Aborted cardiac arrest',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Probands 5 of 24 (21%); relatives 0 of 10. Untreated CPVT of any gene: at least one arrest in about 30%, syncope in up to 80%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Probands 5 of 24 (21%); relatives 0 of 10. Untreated CPVT of any gene: at least one arrest in about 30%, syncope in up to 80%.'
          }
        ],
        sources: [ 'casq2Ng', 'casq2GeneReviews' ]
      },
      {
        title: 'Sudden cardiac death',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Probands 0 of 24; relatives 1 of 10 (10%). Syncope, aborted arrest, or sudden death, biallelic versus heterozygous: HR 3.2 (95% CI 1.3–8.0) in probands, 38.8 (95% CI 5.6–269.1) in relatives.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Probands 0 of 24; relatives 1 of 10 (10%). Syncope, aborted arrest, or sudden death, biallelic versus heterozygous: HR 3.2 (95% CI 1.3–8.0) in probands, 38.8 (95% CI 5.6–269.1) in relatives.'
          }
        ],
        sources: [ 'casq2Ng' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the genotype and baseline tests here; electrophysiology treats; screen carrier relatives.',
      summary: 'Electrophysiology prescribes and decides flecainide, sympathetic denervation, and defibrillators.',
      steps: [
        {
          title: 'Confirm the genotype',
          decision: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the carrier guidance under If one copy is affected.',
          actions: [
            [
              'One variant listed twice (homozygous)',
              'Biallelic. Ask about consanguinity, common in recessive CASQ2 disease.',
              [ 'casq2Wilde', 'casq2GeneReviews' ]
            ],
            [
              'Two different CASQ2 variants',
              'Ask clinical genetics to confirm they are on different copies, usually by testing the parents.',
              [ 'casq2GeneReviews', 'acmg' ]
            ],
            [
              'One variant only',
              'Carrier result. Arrange a baseline exercise test and Holter, repeated periodically (see If one copy is affected). Whether to treat a carrier with a normal screen is an electrophysiology decision; guidelines differ.',
              [ 'casq2Ng', 'casq2Wilde', 'casq2Esc', 'casq2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'The resting ECG is usually normal; the exercise test decides.',
          actions: [
            [
              'At result',
              'Resting 12-lead ECG, 24-hour Holter, and echocardiogram (cardiac MRI if unclear); refer to clinical genetics or a genetic counselor.',
              [ 'casq2Actionability', 'casq2GeneReviews' ]
            ],
            [
              'At result',
              'Symptom-limited exercise test read for ventricular ectopy by stage. Rare CPVT forms can present atypically, with QT prolongation or variable exercise responses, so a normal test does not end the evaluation; epinephrine or isoproterenol challenge if exercise is not possible (class 2b).',
              [ 'casq2Esc', 'casq2Ehra2026' ]
            ],
            [
              'Every prescription',
              'Avoid digitalis. Flag the CPVT diagnosis for every prescriber and emergency team.',
              [ 'casq2GeneReviews', 'casq2Actionability' ]
            ],
            [
              'First visit',
              'Avoid competitive sport, strenuous exercise, and highly stressful environments (ESC class 1), dehydration, and overheating; electrophysiology sets the final activity plan.',
              [ 'casq2Esc', 'casq2Actionability' ]
            ]
          ]
        },
        {
          title: 'Refer to electrophysiology',
          decision: 'Recessive CPVT is more severe than dominant; check adherence at every visit.',
          actions: [
            [
              'Electrophysiology, at result',
              'Highest tolerated nonselective beta-blocker, nadolol or propranolol (ESC class 1; EHRA 2026). A biallelic result meets the ESC definition of CPVT before any symptom.',
              [ 'casq2Esc', 'casq2Ehra2026', 'casq2Wilde' ]
            ],
            [
              'Breakthrough ectopy, syncope, or VT on a beta-blocker',
              'Add flecainide (ESC class 2a). EHRA 2026 advises flecainide in rare CPVT forms such as CASQ2 without waiting for breakthrough; electrophysiology decides when to start it.',
              [ 'casq2Esc', 'casq2Ehra2026' ]
            ],
            [
              'Refractory to or intolerant of drugs',
              'Left cardiac sympathetic denervation (class 2a). About one-third still have recurrences, so it complements rather than replaces a defibrillator.',
              [ 'casq2Esc', 'casq2Ehra2026' ]
            ],
            [
              'Follow-up',
              'Exercise testing and ECG about twice a year; cardiology review every 6–12 months at minimum.',
              [ 'casq2Ehra2026', 'casq2GeneReviews' ]
            ],
            [
              'Defibrillator',
              'Program with long detection delays and high rate cut-offs. Do not use programmed electrical stimulation for risk stratification (class 3).',
              [ 'casq2Esc' ]
            ]
          ]
        },
        {
          title: 'Act on events, pregnancy, family',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Syncope with exercise or strong emotion',
              'Urgent electrophysiology review.',
              [ 'casq2Esc', 'casq2GeneReviews' ]
            ],
            [
              'Survived cardiac arrest',
              'Defibrillator plus beta-blocker and flecainide (class 1).',
              [ 'casq2Esc' ]
            ],
            [
              'Arrhythmic syncope or VT on highest tolerated beta-blocker and flecainide',
              'Consider a defibrillator (class 2a).',
              [ 'casq2Esc' ]
            ],
            [
              'Pregnancy planned or under way',
              'Continue the beta-blocker through pregnancy and postpartum (ESC 2022, class 1). Before conception, refer for pre-pregnancy counseling with cardiology and maternal-fetal medicine, with the Pregnancy Heart Team for moderate or higher risk (modified WHO 2.0 class II–III and above; ESC 2025 pregnancy guideline).',
              [ 'casq2EscPregnancy', 'casq2EscPregnancy2025' ]
            ],
            [
              'Siblings',
              'Test for both family variants at any age: 25% chance of two affected copies, 50% of being a carrier.',
              [ 'casq2GeneReviews', 'casq2Wilde' ]
            ],
            [
              'Parents, children, and other carriers',
              'Parents are usually carriers; every child carries at least one variant. Baseline exercise test and Holter for each carrier, repeated periodically. If normal: Ng 2020, no therapy; ESC 2022, consider a beta-blocker (class 2a). Electrophysiology decides.',
              [ 'casq2Ng', 'casq2GeneReviews', 'casq2Esc' ]
            ],
            [
              'Partner, before a pregnancy',
              'Offer CASQ2 testing. Noncarrier partner: children are carriers, not affected. Carrier partner: 50% chance per child of two affected copies; prenatal and preimplantation testing available.',
              [ 'casq2GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the genotype and baseline tests here; electrophysiology treats; screen carrier relatives.',
      summary: 'Electrophysiology prescribes and decides flecainide, sympathetic denervation, and defibrillators.',
      steps: [
        {
          title: 'Confirm the genotype',
          decision: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the carrier guidance under If one copy is affected.',
          actions: [
            [
              'One variant listed twice (homozygous)',
              'Biallelic. Ask about consanguinity, common in recessive CASQ2 disease.',
              [ 'casq2Wilde', 'casq2GeneReviews' ]
            ],
            [
              'Two different CASQ2 variants',
              'Ask clinical genetics to confirm they are on different copies, usually by testing the parents.',
              [ 'casq2GeneReviews', 'acmg' ]
            ],
            [
              'One variant only',
              'Carrier result. Arrange a baseline exercise test and Holter, repeated periodically (see If one copy is affected). Whether to treat a carrier with a normal screen is an electrophysiology decision; guidelines differ.',
              [ 'casq2Ng', 'casq2Wilde', 'casq2Esc', 'casq2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'The resting ECG is usually normal; the exercise test decides.',
          actions: [
            [
              'At result',
              'Resting 12-lead ECG, 24-hour Holter, and echocardiogram (cardiac MRI if unclear); refer to clinical genetics or a genetic counselor.',
              [ 'casq2Actionability', 'casq2GeneReviews' ]
            ],
            [
              'At result',
              'Symptom-limited exercise test read for ventricular ectopy by stage. Rare CPVT forms can present atypically, with QT prolongation or variable exercise responses, so a normal test does not end the evaluation; epinephrine or isoproterenol challenge if exercise is not possible (class 2b).',
              [ 'casq2Esc', 'casq2Ehra2026' ]
            ],
            [
              'Every prescription',
              'Avoid digitalis. Flag the CPVT diagnosis for every prescriber and emergency team.',
              [ 'casq2GeneReviews', 'casq2Actionability' ]
            ],
            [
              'First visit',
              'Avoid competitive sport, strenuous exercise, and highly stressful environments (ESC class 1), dehydration, and overheating; electrophysiology sets the final activity plan.',
              [ 'casq2Esc', 'casq2Actionability' ]
            ]
          ]
        },
        {
          title: 'Refer to electrophysiology',
          decision: 'Recessive CPVT is more severe than dominant; check adherence at every visit.',
          actions: [
            [
              'Electrophysiology, at result',
              'Highest tolerated nonselective beta-blocker, nadolol or propranolol (ESC class 1; EHRA 2026). A biallelic result meets the ESC definition of CPVT before any symptom.',
              [ 'casq2Esc', 'casq2Ehra2026', 'casq2Wilde' ]
            ],
            [
              'Breakthrough ectopy, syncope, or VT on a beta-blocker',
              'Add flecainide (ESC class 2a). EHRA 2026 advises flecainide in rare CPVT forms such as CASQ2 without waiting for breakthrough; electrophysiology decides when to start it.',
              [ 'casq2Esc', 'casq2Ehra2026' ]
            ],
            [
              'Refractory to or intolerant of drugs',
              'Left cardiac sympathetic denervation (class 2a). About one-third still have recurrences, so it complements rather than replaces a defibrillator.',
              [ 'casq2Esc', 'casq2Ehra2026' ]
            ],
            [
              'Follow-up',
              'Exercise testing and ECG about twice a year; cardiology review every 6–12 months at minimum.',
              [ 'casq2Ehra2026', 'casq2GeneReviews' ]
            ],
            [
              'Defibrillator',
              'Program with long detection delays and high rate cut-offs. Do not use programmed electrical stimulation for risk stratification (class 3).',
              [ 'casq2Esc' ]
            ]
          ]
        },
        {
          title: 'Act on events, pregnancy, family',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Syncope with exercise or strong emotion',
              'Urgent electrophysiology review.',
              [ 'casq2Esc', 'casq2GeneReviews' ]
            ],
            [
              'Survived cardiac arrest',
              'Defibrillator plus beta-blocker and flecainide (class 1).',
              [ 'casq2Esc' ]
            ],
            [
              'Arrhythmic syncope or VT on highest tolerated beta-blocker and flecainide',
              'Consider a defibrillator (class 2a).',
              [ 'casq2Esc' ]
            ],
            [
              'Siblings',
              'Test for both family variants at any age: 25% chance of two affected copies, 50% of being a carrier.',
              [ 'casq2GeneReviews', 'casq2Wilde' ]
            ],
            [
              'Parents, children, and other carriers',
              'Parents are usually carriers; every child carries at least one variant. Baseline exercise test and Holter for each carrier, repeated periodically. If normal: Ng 2020, no therapy; ESC 2022, consider a beta-blocker (class 2a). Electrophysiology decides.',
              [ 'casq2Ng', 'casq2GeneReviews', 'casq2Esc' ]
            ],
            [
              'Partner, before a pregnancy',
              'Offer CASQ2 testing. Noncarrier partner: children are carriers, not affected. Carrier partner: 50% chance per child of two affected copies; prenatal and preimplantation testing available.',
              [ 'casq2GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'CASQ2 is disputed for hypertrophic cardiomyopathy; no screening beyond the baseline echocardiogram.',
    sources: [ 'casq2ClinGen' ]
  },
  otherGuidance: {
    title: 'Other CASQ2 guidance',
    items: [
      {
        name: 'Competitive sport',
        text: 'ESC 2022: avoid in all CPVT (class 1). AHA/ACC 2025: possible with shared decision-making under expert supervision once therapy is optimized and the exercise test normalized; after symptoms, a beta-blocker plus flecainide, possibly with sympathetic denervation, is required before any return. Return to sport is an electrophysiology decision.',
        sources: [ 'casq2Esc', 'casq2AhaSports' ]
      }
    ]
  },
  closingNote: 'After a defibrillator or sympathetic denervation, continue the beta-blocker; neither replaces drug therapy.',
  details: [
    {
      title: 'Severity',
      text: 'Recessive CPVT presents earlier and with more malignant arrhythmias than dominant CPVT.',
      sources: [ 'casq2Wilde', 'casq2Ng' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for autosomal recessive CPVT, moderate for autosomal dominant CPVT (January 2021); strong actionability in adults and children. CASQ2 accounts for about 2–5% of CPVT (ClinGen) or 5–10% (EHRA 2026).',
      sources: [ 'casq2ClinGen', 'casq2Walsh', 'casq2Actionability', 'casq2Ehra2026' ]
    },
    {
      title: 'Treatment response',
      text: 'No CASQ2-specific trial; ESC CPVT recommendations apply to all genotypes. Rare CPVT forms may respond poorly to beta-blockers alone, so EHRA 2026 advises flecainide without waiting for breakthrough, and twice-yearly exercise testing.',
      sources: [ 'casq2Esc', 'casq2Ehra2026' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'Usually a low-penetrance carrier state: presumed pathogenic CASQ2 variants occur in about 0.1% of gnomAD, roughly 400 times the expected frequency of CASQ2 CPVT. Heterozygous missense variants reported with dominant CPVT (for example p.Lys180Arg) carry more weight than truncating variants; ask clinical genetics which applies. Of 51 carrier relatives evaluated, 17 (33.3%) met CPVT criteria. Of 52 carrier relatives in biallelic-proband families, 37 were evaluated and 8 (22%) met CPVT criteria; 2 of all 52 (3.8%) had events, first at 52.5 ± 21.9 years, with no arrest or sudden death. In heterozygous-proband families, 9 of 14 met criteria and 2 of 14 (14%) had events, first at 20 ± 8.5 years, including one aborted arrest. Twelve heterozygous probands had CPVT, 3 with aborted arrest. Arrange a baseline exercise test and Holter reviewed by cardiology, repeated periodically (no fixed interval; carrier events came from adolescence into later adulthood). If normal: Ng 2020, no therapy or exercise restriction; ESC 2022 and GeneReviews do not separate CASQ2 heterozygotes from other genotype-positive relatives and advise considering a beta-blocker even after a negative exercise test (ESC class 2a). Electrophysiology decides. If CPVT is present, manage under electrophysiology. Offer a partner CASQ2 testing before pregnancy.',
    sources: [ 'casq2Ng', 'casq2Walsh', 'casq2Wilde', 'casq2GeneReviews', 'casq2ClinGen', 'casq2Esc' ]
  },
  notes: [
    'Recommendation classes follow the 2022 ESC guideline on ventricular arrhythmias and sudden cardiac death, read from the publisher PDF; its CPVT recommendations cover all CPVT genes and are not CASQ2-specific. GeneReviews (Napolitano et al.) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check and was not read. The 2026 EHRA consensus on very rare arrhythmia syndromes was read in full, but its strength-of-evidence ratings are symbols that did not extract, so none are quoted.',
    'All CASQ2-specific risk figures come from one international series with small biallelic numbers, mostly children. They overstate risk for an adult found by a screening panel and are cumulative to last follow-up, not remaining risk at the patient’s current age. Sport guidance differs between the 2022 ESC guideline and the 2025 AHA/ACC scientific statement.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'casq2Esc', 'casq2GeneReviews', 'casq2Ehra2026', 'casq2Ng', 'casq2AhaSports' ],
  sources: {
    casq2Esc: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: catecholaminergic polymorphic ventricular tachycardia',
      label: 'ESC 2022 · Section 7.2.6, Table 45',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Publisher PDF read. Recessive CASQ2 named as one of two main CPVT types. CPVT diagnosed in carriers of a disease-causing variant (1, C); epinephrine or isoproterenol challenge (2b, C); avoid competitive sport, strenuous exercise, and stressful environments (1, C); nonselective beta-blocker (1, C); flecainide (2a, C); LCSD (2a, C); ICD after cardiac arrest with beta-blocker and flecainide (1, C) and for breakthrough (2a, C); PES not recommended (3, C); text: after LCSD one-third of patients still have arrhythmia recurrences (ref 1056), so LCSD complements rather than replaces an ICD; beta-blockers for genetically positive family members even without documented VA (Table 45, 2a, C).'
    },
    casq2EscPregnancy: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: pregnancy',
      label: 'ESC 2022 · Section 8.1, Table 47',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Continuation of beta-blockers during pregnancy and postpartum is recommended in LQTS and CPVT (class 1).'
    },
    casq2GeneReviews: {
      title: 'Catecholaminergic polymorphic ventricular tachycardia',
      label: 'GeneReviews · Napolitano et al.',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1289/',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC (PMID 20301466); full text not accessed. CASQ2 CPVT typically recessive, with a rare mild phenotype in some heterozygotes that warrants clinical screening; 25% recurrence risk for siblings; carrier testing needs the family variants; prenatal and preimplantation testing; avoid digitalis; cardiology every 6–12 months; untreated CPVT causes cardiac arrest in about 30%.'
    },
    casq2Wilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Full text read. CASQ2 recessive CPVT definitive and dominant moderate; consanguinity common in homozygous cases; recessive CPVT more severe than dominant; one-third of heterozygous relatives meet CPVT criteria and exercise-test-guided treatment is probably warranted; cascade testing.'
    },
    casq2ClinGen: {
      title: 'CASQ2 gene curation summary',
      label: 'ClinGen · CASQ2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:1513',
      type: 'Curated gene resource',
      note: 'Definitive for autosomal recessive CPVT and moderate for autosomal dominant CPVT (CPVT GCEP, January 2021); disputed for hypertrophic cardiomyopathy (2022); actionability strong in adult and pediatric contexts.'
    },
    casq2Actionability: {
      title: 'Catecholaminergic polymorphic ventricular tachycardia: adult actionability summary report',
      label: 'ClinGen Actionability · AC042',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC042',
      type: 'Curated actionability report · Literature search March 2021',
      note: 'CASQ2 strong actionability; CASQ2 about 2–5% of CPVT; baseline ECG, Holter, exercise test, echocardiogram or MRI, genetics consultation; avoid strenuous exercise, dehydration, hyperthermia, and digitalis.'
    },
    casq2Walsh: {
      title: 'Evaluation of gene validity for CPVT and short QT syndrome in sudden arrhythmic death',
      label: 'Walsh et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9009401/',
      type: 'ClinGen gene curation study',
      note: 'Full text read. CASQ2 definitive for recessive CPVT; dominant CASQ2 CPVT moderate, interpreted cautiously because phenotyping was not adjudicated and some variants are too common or of uncertain effect.'
    },
    casq2Ehra2026: {
      title: 'Diagnosis and management of very rare primary arrhythmia syndromes in children and adults: a Clinical Consensus Statement of the European Heart Rhythm Association of the ESC',
      label: 'Sarquella-Brugada et al. · Europace 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13522997/',
      type: 'European clinical consensus statement',
      note: 'Full text read; strength-of-evidence symbols not extracted. Rare CPVT forms including CASQ2: atypical presentations, highest tolerated nonselective beta-blocker, flecainide advised, LCSD for refractory cases, exercise testing and ECG monitoring twice a year; CASQ2 about 5–10% of CPVT.'
    },
    casq2Ng: {
      title: 'An international multicenter evaluation of inheritance patterns, arrhythmic risks, and underlying mechanisms of CASQ2-catecholaminergic polymorphic ventricular tachycardia',
      label: 'Ng et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7484339/',
      type: 'International multicenter series',
      note: 'Full text read. 112 people with CASQ2 variants: biallelic phenotype and event frequencies (Table 1), penetrance 97.1%, hazard ratios against heterozygotes, carrier screening yield, gnomAD frequency, and the clinical implication that phenotype-negative carriers likely need no therapy or restriction.'
    },
    casq2AhaSports: {
      title: 'Clinical considerations for competitive sports participation for athletes with cardiovascular abnormalities: a scientific statement from the American Heart Association and American College of Cardiology',
      label: 'Kim et al. · JACC 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12145891/',
      type: 'US scientific statement',
      note: 'CPVT section and Table 13 read in full text; not CASQ2-specific. Asymptomatic CPVT with exercise ectopy: sport possible with shared decision-making after therapy is optimized and the exercise test normalized. Previously symptomatic: beta-blocker plus flecainide, possibly LCSD, required before return. Genotype-positive phenotype-negative: serial exercise testing 1 or 2 times per year.'
    },
    casq2EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025;46:4462–4568. Supports pre-pregnancy counseling for women with heart disease who are considering pregnancy and Pregnancy Heart Team involvement for modified WHO 2.0 class II–III and above. The beta-blocker continuation class rests on ESC 2022 (casq2EscPregnancy).'
    }
  }
};
