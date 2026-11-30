// CAV3, heterozygous (caveolinopathy). Muscle disease is the established outcome; HCM sits inside the lumped
// Definitive curation on thin evidence, and long QT syndrome type 9 is Limited. No penetrance or odds ratio exists.
export default {
  symbol: 'CAV3',
  genotype: 'Heterozygous',
  meta: {
    full: 'caveolin 3',
    sub: 'Caveolinopathy',
    tags: 'caveolinopathy rippling muscle disease limb-girdle muscular dystrophy LGMD1C rippling muscle disease 2 RMD2 hyperCKemia raised CK distal myopathy Tateyama exercise intolerance myalgia rhabdomyolysis hypertrophic cardiomyopathy HCM long QT LQT9 neuromuscular anesthesia succinylcholine'
  },
  summary: 'Caveolinopathy: a muscle disease ranging from raised CK alone to exercise intolerance, rippling muscles, and mild limb-girdle or distal weakness, often with little functional impact. Heart involvement is uncommon and weakly supported.',
  table: {
    caption: 'Muscle and heart findings',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'series', label: 'Affected in one cohort (%)' }, { key: 'risk', label: 'Lifetime risk (%)' } ],
    rows: [
      {
        id: 'ck',
        name: 'Raised CK',
        women: { series: '100%', risk: 'Not established' },
        men: { series: '100%', risk: 'Not established' }
      },
      {
        id: 'exercise',
        name: 'Exercise intolerance',
        women: { series: '52%', risk: 'Not established' },
        men: { series: '52%', risk: 'Not established' }
      },
      {
        id: 'rippling',
        name: 'Rippling muscle signs',
        women: { series: '65%', risk: 'Not established' },
        men: { series: '65%', risk: 'Not established' }
      },
      {
        id: 'aid',
        name: 'Weakness needing a walking aid',
        women: { series: '8.7%', risk: 'Not established' },
        men: { series: '8.7%', risk: 'Not established' }
      },
      {
        id: 'rhabdo',
        name: 'Rhabdomyolysis',
        women: { series: 'Not established', risk: 'Not established', preliminary: true },
        men: { series: 'Not established', risk: 'Not established', preliminary: true }
      },
      {
        id: 'respiratory',
        name: 'Respiratory impairment',
        women: { series: '0%', risk: 'Not established' },
        men: { series: '0%', risk: 'Not established' }
      },
      {
        id: 'hcm',
        name: 'Hypertrophic cardiomyopathy',
        women: { series: '0%', risk: 'Not established', preliminary: true },
        men: { series: '0%', risk: 'Not established', preliminary: true }
      },
      {
        id: 'lqts',
        name: 'Long QT syndrome (LQT9)',
        women: { series: 'Not established', risk: 'Not established', preliminary: true },
        men: { series: 'Not established', risk: 'Not established', preliminary: true }
      },
      {
        id: 'mh',
        name: 'Malignant hyperthermia reaction',
        women: { series: 'Not established', risk: 'Not established', preliminary: true },
        men: { series: 'Not established', risk: 'Not established', preliminary: true }
      }
    ],
    note: '23 symptomatic patients in one French cohort, sexes pooled, mean follow-up 24.2 years; not carrier risk. † Preliminary, limited, or disputed.'
  },
  riskDetails: {
    notes: [
      '23 patients from 16 French families, ascertained at neuromuscular centers. Asymptomatic carriers exist, and phenotype varies within families.',
      'No carrier versus non-carrier comparison exists; no odds ratio or sex-specific estimate is published, so both sexes are pooled.'
    ],
    sections: [
      {
        title: 'Raised CK',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Elevated in all 23; no values reported. Isolated hyperCKemia is a recognized caveolinopathy phenotype.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Elevated in all 23; no values reported. Isolated hyperCKemia is a recognized caveolinopathy phenotype.'
          }
        ],
        sources: [ 'cav3Berling', 'cav3GeneReviews', 'cav3ClinGenCaveolinopathy' ]
      },
      {
        title: 'Exercise intolerance',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 52%, the most common presentation. UK series of 8 patients from 7 families selected for exercise symptoms: myalgia 7, exercise intolerance 7.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 52%, the most common presentation. UK series of 8 patients from 7 families selected for exercise symptoms: myalgia 7, exercise intolerance 7.'
          }
        ],
        sources: [ 'cav3Berling', 'cav3Scalco' ]
      },
      {
        title: 'Rippling muscle signs',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Rippling 65%, calf hypertrophy 80%. Signs: percussion-induced rapid contraction, percussion-induced mounding, or electrically silent rolling contractions. UK series: percussion-induced rapid contractions in 5 of 6 examined.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Rippling 65%, calf hypertrophy 80%. Signs: percussion-induced rapid contraction, percussion-induced mounding, or electrically silent rolling contractions. UK series: percussion-induced rapid contractions in 5 of 6 examined.'
          }
        ],
        sources: [ 'cav3Berling', 'cav3GeneReviews', 'cav3Scalco' ]
      },
      {
        title: 'Weakness needing a walking aid',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 2 of 23 (8.7%) after a mean of 24.2 years; one presented with camptocormia. LGMD1C: onset usually in the first decade, mild to moderate proximal weakness, calf hypertrophy, variable cramps after exercise.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 2 of 23 (8.7%) after a mean of 24.2 years; one presented with camptocormia. LGMD1C: onset usually in the first decade, mild to moderate proximal weakness, calf hypertrophy, variable cramps after exercise.'
          }
        ],
        sources: [ 'cav3Berling', 'cav3GeneReviews' ]
      },
      {
        title: 'Rhabdomyolysis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 2 of 8 in the UK series selected for exercise symptoms; a proportion in a small selected series, not a carrier risk.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 2 of 8 in the UK series selected for exercise symptoms; a proportion in a small selected series, not a carrier risk.'
          }
        ],
        sources: [ 'cav3Scalco' ]
      },
      {
        title: 'Respiratory impairment',
        rows: [
          { label: 'Women', text: 'Sexes pooled: None of 23 over a mean of 24.2 years.' },
          { label: 'Men', text: 'Sexes pooled: None of 23 over a mean of 24.2 years.' }
        ],
        sources: [ 'cav3Berling' ]
      },
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: No cardiac impairment in the French cohort; AAN/AANEM lists LGMD1C without consistent cardiac involvement. ClinGen includes HCM in its Definitive caveolinopathy curation, driven by muscle disease; cardiac evidence is one HCM patient without muscle symptoms or raised CK, one with cardiac MRI findings and conduction abnormalities, and mouse models. No separate HCM curation.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: No cardiac impairment in the French cohort; AAN/AANEM lists LGMD1C without consistent cardiac involvement. ClinGen includes HCM in its Definitive caveolinopathy curation, driven by muscle disease; cardiac evidence is one HCM patient without muscle symptoms or raised CK, one with cardiac MRI findings and conduction abnormalities, and mouse models. No separate HCM curation.'
          }
        ],
        sources: [ 'cav3Berling', 'cav3Aan', 'cav3ClinGenCaveolinopathy' ]
      },
      {
        title: 'Long QT syndrome (LQT9)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: ClinGen: Limited (2020); evidence insufficient for clinical decisions. Danish screen of 167 LQTS probands: 1 (0.6%) carried CAV3 with a KCNH2 variant; 3 relatives with the CAV3 variant alone had normal QTc. LQT9 variants do not overlap the muscle-disease spectrum.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: ClinGen: Limited (2020); evidence insufficient for clinical decisions. Danish screen of 167 LQTS probands: 1 (0.6%) carried CAV3 with a KCNH2 variant; 3 relatives with the CAV3 variant alone had normal QTc. LQT9 variants do not overlap the muscle-disease spectrum.'
          }
        ],
        sources: [ 'cav3ClinGenLqts', 'cav3Adler', 'cav3Hedley', 'cav3ClinGenCaveolinopathy' ]
      },
      {
        title: 'Malignant hyperthermia reaction',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Swedish family, 10 tested members with rippling muscle disease: contracture-test MH susceptibility did not co-segregate, and no adverse anesthetic reactions. GeneReviews advised precautions for isolated hyperCKemia because of possible MH risk. No rate.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Swedish family, 10 tested members with rippling muscle disease: contracture-test MH susceptibility did not co-segregate, and no adverse anesthetic reactions. GeneReviews advised precautions for isolated hyperCKemia because of possible MH risk. No rate.'
          }
        ],
        sources: [ 'cav3Sundblom', 'cav3GeneReviews' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Baseline CK, ECG, echocardiogram here; refer muscle disease and abnormal results.',
      summary: 'One baseline cardiac check is proportionate; avoid succinylcholine.',
      steps: [
        {
          title: 'Set a baseline and alerts',
          decision: 'Order once; ask about muscle symptoms at routine visits.',
          actions: [
            [
              'At diagnosis',
              'Serum CK (U/L) as a baseline, to interpret later values after exertion, illness, or statins.',
              [ 'cav3Berling', 'cav3GeneReviews' ]
            ],
            [
              'At diagnosis',
              'Ask about exercise intolerance, myalgia, cramps, rippling or mounding after tapping, dark urine after exertion, and proximal or distal weakness; examine for calf hypertrophy.',
              [ 'cav3Berling', 'cav3Scalco', 'cav3GeneReviews' ]
            ],
            [
              'At diagnosis',
              'One 12-lead ECG with QTc and one echocardiogram. No guideline sets a CAV3 cardiac schedule; monitor cardiac function by individual need.',
              [ 'cav3ClinGenCaveolinopathy', 'cav3GeneReviews' ]
            ],
            [
              'Normal baseline, no symptoms',
              'No repeat interval. Repeat ECG and echocardiogram for palpitations, syncope, exertional chest pain or breathlessness, or a new murmur. No guideline requires cardiology referral for CAV3 with a normal baseline; AAN/AANEM does not list LGMD1C among high-risk cardiac subtypes.',
              [ 'cav3Aan', 'cav3GeneReviews' ]
            ],
            [
              'All patients',
              'Record alert: succinylcholine is contraindicated in skeletal muscle myopathies (US label). The patient states the finding before any sedation or anesthesia.',
              [ 'cav3Succinylcholine', 'cav3GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist decisions',
          decision: 'Neuromuscular medicine sets muscle care; anesthesiology sets the anesthetic plan.',
          actions: [
            [
              'Raised CK, muscle symptoms, or weakness',
              'Refer to neuromuscular medicine, ideally a multispecialty clinic (AAN/AANEM, Level B).',
              [ 'cav3Aan', 'cav3Berling' ]
            ],
            [
              'Limb-girdle weakness diagnosed',
              'Pulmonary function testing at diagnosis: spirometry with maximal inspiratory and expiratory pressures, upright and, if normal, supine (Level B); repeat if pulmonary symptoms develop. Daytime sleepiness, nonrestorative sleep, or respiratory insufficiency: refer to pulmonary or sleep medicine (Level B).',
              [ 'cav3Aan', 'cav3Berling' ]
            ],
            [
              'Elective procedure with sedation or anesthesia',
              'Pre-anesthesia assessment with the result; avoid succinylcholine. MH susceptibility is not established, so the anesthesiologist decides on volatile agents; the Swedish study advised closer watch for MH reactions.',
              [ 'cav3Succinylcholine', 'cav3Sundblom', 'cav3GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer events, test relatives',
          decision: 'Referrals need a trigger; offer cascade testing to every first-degree relative.',
          actions: [
            [
              'Left ventricular hypertrophy',
              'Refer to cardiology or a cardiomyopathy clinic and manage as HCM on its own findings, including whether to test other cardiomyopathy genes. A persistently raised CK points to a neuromuscular cause (ESC lists CK as a first-level test).',
              [ 'cav3Esc', 'cav3ClinGenCaveolinopathy' ]
            ],
            [
              'Prolonged QTc',
              'Refer to cardiology or electrophysiology and evaluate as long QT on clinical findings. Do not diagnose long QT syndrome, restrict QT-prolonging drugs, or cascade-test on the CAV3 result alone.',
              [ 'cav3ClinGenLqts', 'cav3Adler', 'cav3Hedley' ]
            ],
            [
              'Myalgia with dark urine, or severe pain or weakness after exertion',
              'Urgent CK and kidney function; refer to neuromuscular medicine.',
              [ 'cav3Scalco' ]
            ],
            [
              'First-degree relatives',
              'Genetics counseling and familial variant testing: 50% transmission; phenotype varies within families. Positive relatives follow this plan.',
              [ 'cav3GeneReviews', 'cav3ClinGenCaveolinopathy' ]
            ],
            [
              'Planning a pregnancy',
              'Discuss 50% transmission; prenatal testing is possible once the familial variant is known.',
              [ 'cav3GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Baseline CK, ECG, echocardiogram here; refer muscle disease and abnormal results.',
      summary: 'One baseline cardiac check is proportionate; avoid succinylcholine.',
      steps: [
        {
          title: 'Set a baseline and alerts',
          decision: 'Order once; ask about muscle symptoms at routine visits.',
          actions: [
            [
              'At diagnosis',
              'Serum CK (U/L) as a baseline, to interpret later values after exertion, illness, or statins.',
              [ 'cav3Berling', 'cav3GeneReviews' ]
            ],
            [
              'At diagnosis',
              'Ask about exercise intolerance, myalgia, cramps, rippling or mounding after tapping, dark urine after exertion, and proximal or distal weakness; examine for calf hypertrophy.',
              [ 'cav3Berling', 'cav3Scalco', 'cav3GeneReviews' ]
            ],
            [
              'At diagnosis',
              'One 12-lead ECG with QTc and one echocardiogram. No guideline sets a CAV3 cardiac schedule; monitor cardiac function by individual need.',
              [ 'cav3ClinGenCaveolinopathy', 'cav3GeneReviews' ]
            ],
            [
              'Normal baseline, no symptoms',
              'No repeat interval. Repeat ECG and echocardiogram for palpitations, syncope, exertional chest pain or breathlessness, or a new murmur. No guideline requires cardiology referral for CAV3 with a normal baseline; AAN/AANEM does not list LGMD1C among high-risk cardiac subtypes.',
              [ 'cav3Aan', 'cav3GeneReviews' ]
            ],
            [
              'All patients',
              'Record alert: succinylcholine is contraindicated in skeletal muscle myopathies (US label). The patient states the finding before any sedation or anesthesia.',
              [ 'cav3Succinylcholine', 'cav3GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist decisions',
          decision: 'Neuromuscular medicine sets muscle care; anesthesiology sets the anesthetic plan.',
          actions: [
            [
              'Raised CK, muscle symptoms, or weakness',
              'Refer to neuromuscular medicine, ideally a multispecialty clinic (AAN/AANEM, Level B).',
              [ 'cav3Aan', 'cav3Berling' ]
            ],
            [
              'Limb-girdle weakness diagnosed',
              'Pulmonary function testing at diagnosis: spirometry with maximal inspiratory and expiratory pressures, upright and, if normal, supine (Level B); repeat if pulmonary symptoms develop. Daytime sleepiness, nonrestorative sleep, or respiratory insufficiency: refer to pulmonary or sleep medicine (Level B).',
              [ 'cav3Aan', 'cav3Berling' ]
            ],
            [
              'Elective procedure with sedation or anesthesia',
              'Pre-anesthesia assessment with the result; avoid succinylcholine. MH susceptibility is not established, so the anesthesiologist decides on volatile agents; the Swedish study advised closer watch for MH reactions.',
              [ 'cav3Succinylcholine', 'cav3Sundblom', 'cav3GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer events, test relatives',
          decision: 'Referrals need a trigger; offer cascade testing to every first-degree relative.',
          actions: [
            [
              'Left ventricular hypertrophy',
              'Refer to cardiology or a cardiomyopathy clinic and manage as HCM on its own findings, including whether to test other cardiomyopathy genes. A persistently raised CK points to a neuromuscular cause (ESC lists CK as a first-level test).',
              [ 'cav3Esc', 'cav3ClinGenCaveolinopathy' ]
            ],
            [
              'Prolonged QTc',
              'Refer to cardiology or electrophysiology and evaluate as long QT on clinical findings. Do not diagnose long QT syndrome, restrict QT-prolonging drugs, or cascade-test on the CAV3 result alone.',
              [ 'cav3ClinGenLqts', 'cav3Adler', 'cav3Hedley' ]
            ],
            [
              'Myalgia with dark urine, or severe pain or weakness after exertion',
              'Urgent CK and kidney function; refer to neuromuscular medicine.',
              [ 'cav3Scalco' ]
            ],
            [
              'First-degree relatives',
              'Genetics counseling and familial variant testing: 50% transmission; phenotype varies within families. Positive relatives follow this plan.',
              [ 'cav3GeneReviews', 'cav3ClinGenCaveolinopathy' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Discuss 50% transmission; prenatal testing is possible once the familial variant is known.',
              [ 'cav3GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No CK, cardiac, or respiratory surveillance schedule for an asymptomatic carrier; monitor spine, respiratory and cardiac function, mobility, and muscle function by individual need.',
    sources: [ 'cav3GeneReviews', 'cav3Aan' ]
  },
  otherGuidance: null,
  closingNote: 'If a neuromuscular team already holds the diagnosis, coordinate with them rather than repeat their workup.',
  details: [
    {
      title: 'Severity',
      text: 'Most caveolinopathy is mild: in the French cohort 2 of 23 needed a walking aid after a mean of 24.2 years, and none had cardiac or respiratory impairment. Phenotypes overlap and differ within families: raised CK alone, exercise intolerance and myalgia, rippling muscle disease, limb-girdle weakness (LGMD1C), and distal myopathy.',
      sources: [ 'cav3Berling', 'cav3GeneReviews', 'cav3ClinGenCaveolinopathy' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: caveolinopathy Definitive (autosomal dominant, 2022; 11 probands), lumping rippling muscle disease, raised CK, Tateyama distal myopathy, and HCM. Long QT syndrome Limited (2020), curated separately. An earlier sudden infant death syndrome link was in neither curation.',
      sources: [ 'cav3ClinGenCaveolinopathy', 'cav3ClinGenLqts', 'cav3Hedley' ]
    },
    {
      title: 'Diagnosis pitfalls',
      text: 'Caveolin-3 immunostaining was normal in a quarter of the French cohort and 3 of 4 UK patients, while Western blot showed reduced protein; EMG mostly normal. A normal stain does not exclude the diagnosis.',
      sources: [ 'cav3Berling', 'cav3Scalco' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'No specific treatment. Supportive: weight control, physical therapy and stretching, mobility aids, social support.',
      sources: [ 'cav3GeneReviews', 'cav3Aan' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance on this page. Recessive caveolinopathy is rare; carrier parents may be asymptomatic or have modestly raised CK or calf hypertrophy. Refer for neuromuscular assessment; this plan does not describe that genotype. Siblings: 25% chance.',
    sources: [ 'cav3GeneReviews', 'cav3ClinGenCaveolinopathy' ]
  },
  notes: [
    'No current guideline addresses CAV3 directly. The plan draws on the ClinGen curations (read October 2026), the AAN/AANEM 2014 limb-girdle and distal dystrophy guideline (read in full; now marked retired), the retired GeneReviews caveolinopathy chapter (last revised 2012; read as its published summary through Europe PMC because NCBI Bookshelf showed a bot check), the US succinylcholine label, and cohort studies read as abstracts.',
    'The 2023 ESC cardiomyopathy guideline was read only in part: its recommendation tables and family-screening section were not available in the text accessed. The 2017 AHA scientific statement on neuromuscular disease and the heart, the 2024 AHA/ACC hypertrophic cardiomyopathy guideline, and the 2026 EMHG guideline on anesthesia in inherited myopathies sat behind publisher bot checks and were not read, so this page does not reflect any CAV3-specific advice they may contain.',
    'The baseline ECG and echocardiogram are a proportionate proposal, not a guideline schedule. The anesthesia advice on volatile agents is unsettled; the succinylcholine contraindication comes from the drug label, which covers all skeletal muscle myopathies.',
    'Proportions come from symptomatic patients over decades of follow-up, not remaining risk for a carrier found by screening. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'cav3ClinGenCaveolinopathy',
    'cav3ClinGenLqts',
    'cav3Aan',
    'cav3GeneReviews',
    'cav3Esc',
    'cav3Succinylcholine'
  ],
  sources: {
    cav3ClinGenCaveolinopathy: {
      title: 'Gene-disease validity: CAV3 and caveolinopathy',
      label: 'ClinGen · Caveolinopathy 2022',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_a314687e-b35d-4bb4-8b93-efcc83d1fa9b-2022-09-13T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant (Muscular Dystrophies and Myopathies GCEP, 2022). Lumps rippling muscle disease, raised CK, Tateyama distal myopathy, and hypertrophic cardiomyopathy; excludes LQT9; 11 probands scored; mechanism expected dominant negative.'
    },
    cav3ClinGenLqts: {
      title: 'Gene-disease validity: CAV3 and long QT syndrome',
      label: 'ClinGen · Long QT 2020',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_74aabddc-3402-46de-ba1e-f66aa273cd9c-2020-12-15T002855.870Z',
      type: 'Gene-disease validity curation',
      note: 'Limited, autosomal dominant (Long QT Syndrome GCEP, 2020). Classification read from the ClinGen gene page.'
    },
    cav3Adler: {
      title: 'An international, multicentered, evidence-based reappraisal of genes reported to cause congenital long QT syndrome',
      label: 'Adler et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7017940/',
      type: 'Gene curation study',
      note: 'CAV3 among 9 of 17 reported LQTS genes with limited or disputed evidence; variants in these genes should not be used for clinical decision-making without new evidence. Abstract read.'
    },
    cav3Hedley: {
      title: 'The role of CAV3 in long-QT syndrome: clinical and functional assessment of a caveolin-3/Kv11.1 double heterozygote versus caveolin-3 single heterozygote',
      label: 'Hedley et al. · Circ Cardiovasc Genet 2013',
      url: 'https://doi.org/10.1161/CIRCGENETICS.113.000137',
      type: 'Cohort and family study',
      note: '1 of 167 LQTS probands (0.6%) carried CAV3 p.Thr78Met with a KCNH2 variant; relatives with the CAV3 variant alone had normal QTc; authors call LQT9 provisional. Abstract read.'
    },
    cav3GeneReviews: {
      title: 'Caveolinopathies (retired chapter, for historical reference only)',
      label: 'GeneReviews · Caveolinopathies, retired',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1385/',
      type: 'Clinical reference (retired)',
      note: 'Five phenotypes that can occur in one family; MH precautions for isolated hyperCKemia; surveillance by individual need; mostly autosomal dominant with 50% transmission, rarely recessive with mild or absent carrier findings. Last revised 2012; summary read through Europe PMC.'
    },
    cav3Berling: {
      title: 'Caveolinopathy: clinical, histological, and muscle imaging features and follow-up in a multicenter retrospective cohort',
      label: 'Berling et al. · Eur J Neurol 2023',
      url: 'https://doi.org/10.1111/ene.15832',
      type: 'Retrospective cohort',
      note: '23 symptomatic patients from 16 families, mean follow-up 24.2 years: CK raised in all, exercise intolerance 52%, calf hypertrophy 80%, rippling 65%, walking aid in 2, no cardiac or respiratory impairment. Abstract read.'
    },
    cav3Scalco: {
      title: 'CAV3 mutations causing exercise intolerance, myalgia and rhabdomyolysis: expanding the phenotypic spectrum of caveolinopathies',
      label: 'Scalco et al. · Neuromuscul Disord 2016',
      url: 'https://doi.org/10.1016/j.nmd.2016.05.006',
      type: 'Case series',
      note: '8 patients from 7 families: myalgia in 7, exercise intolerance in 7, rhabdomyolysis in 2, percussion-induced contractions in 5 of 6 examined; immunostaining often normal. Abstract read.'
    },
    cav3Sundblom: {
      title: 'A family with discordance between malignant hyperthermia susceptibility and rippling muscle disease',
      label: 'Sundblom et al. · J Anesth 2013',
      url: 'https://doi.org/10.1007/s00540-012-1482-7',
      type: 'Family study',
      note: '10 members of a Swedish rippling muscle disease family: MH susceptibility on contracture testing did not co-segregate and no anesthetic reactions were recorded; advises closer watch for MH reactions. Abstract read.'
    },
    cav3Aan: {
      title: 'Evidence-based guideline summary: diagnosis and treatment of limb-girdle and distal dystrophies',
      label: 'AAN/AANEM · Narayanaswami et al. 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4206155/',
      type: 'Clinical practice guideline (marked retired)',
      note: 'Names LGMD1C among subtypes without consistent cardiac involvement; its not-obligatory cardiac referral rule covers LGMD2A, 2B, and 2L only. Pulmonary function testing (spirometry and maximal inspiratory and expiratory force, upright and, if normal, supine) at diagnosis for all muscular dystrophy or when pulmonary symptoms develop; pulmonary or sleep referral for daytime sleepiness, nonrestorative sleep, or respiratory insufficiency; multidisciplinary clinic referral (Level B).'
    },
    cav3Esc: {
      title: '2023 ESC Guidelines for the management of cardiomyopathies',
      label: 'ESC · Cardiomyopathies 2023',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'Cardiology guideline',
      note: 'CK is a first-level test in cardiomyopathy workup, and persistently raised CK suggests a myopathy or neuromuscular disorder. Read in part; recommendation tables not accessed.'
    },
    cav3Succinylcholine: {
      title: 'Anectine (succinylcholine chloride) injection: prescribing information',
      label: 'US label · Succinylcholine',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04a4e6f5-6fa1-42e1-a3f9-21fca7786b15',
      type: 'Drug label',
      note: 'Contraindicated in skeletal muscle myopathies and known or suspected MH susceptibility; boxed warning for hyperkalemic rhabdomyolysis and cardiac arrest in children with undiagnosed myopathy.'
    }
  }
};
