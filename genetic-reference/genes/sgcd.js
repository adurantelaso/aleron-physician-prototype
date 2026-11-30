// SGCD, biallelic (delta-sarcoglycanopathy, LGMD R6, formerly LGMD2F). A single copy is a carrier state; the dominant
// dilated cardiomyopathy link is Limited in ClinGen and covered in "If one copy is affected".
// The disease is ultra-rare: the largest cohort has 23 patients, so every figure is uncertain.
export default {
  symbol: 'SGCD',
  genotype: 'Biallelic',
  meta: {
    full: 'sarcoglycan delta',
    sub: 'Sarcoglycanopathy (LGMD R6)',
    tags: 'delta-sarcoglycanopathy sarcoglycanopathy limb-girdle muscular dystrophy LGMD R6 LGMD2F dilated cardiomyopathy DCM arrhythmia respiratory failure ventilation raised CK neuromuscular autosomal recessive carrier anesthesia succinylcholine'
  },
  summary: 'Delta-sarcoglycanopathy (LGMD R6) is a usually severe recessive muscular dystrophy starting in childhood, often ending independent walking in the early teens. Heart and breathing involvement can be silent.',
  table: {
    caption: 'Muscle, heart, and breathing outcomes',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'series', label: 'Affected in one cohort (%)' }, { key: 'age', label: 'Median age (years)' } ],
    rows: [
      {
        id: 'weakness',
        name: 'Muscle weakness',
        women: { series: '91%', age: '5.0 years' },
        men: { series: '91%', age: '5.0 years' }
      },
      {
        id: 'wheelchair',
        name: 'Loss of independent walking',
        women: { series: '60%', age: '12.0 years' },
        men: { series: '60%', age: '12.0 years' }
      },
      {
        id: 'cardiac',
        name: 'Cardiomyopathy or rhythm abnormality',
        women: { series: '21.7%', age: '13.0 years' },
        men: { series: '21.7%', age: '13.0 years' }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { series: '13%', age: 'Not established' },
        men: { series: '13%', age: 'Not established' }
      },
      {
        id: 'ventilation',
        name: 'Respiratory failure needing ventilation',
        women: { series: '17.4%', age: '20.5 years' },
        men: { series: '17.4%', age: '20.5 years' }
      }
    ],
    note: '23 genetically confirmed patients in one young, mostly consanguineous cohort with short follow-up; not lifetime risk. Age at onset or diagnosis. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Largest series: 30 patients from 128 neuromuscular units, 23 with data; 87% had consanguineous parents and none had died. More may develop heart disease with age.'
    ],
    sections: [
      {
        title: 'Muscle weakness',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 21 of 23 symptomatic; the 2 without symptoms were relatives aged 4 and 5 years. Median onset 5.0 years (range 2–24 years), most often proximal arm and leg weakness; early distal weakness in 56.5%. Absent sarcoglycan protein on biopsy meant earlier onset. Median diagnostic delay 6.5 years (range 1–37 years).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 21 of 23 symptomatic; the 2 without symptoms were relatives aged 4 and 5 years. Median onset 5.0 years (range 2–24 years), most often proximal arm and leg weakness; early distal weakness in 56.5%. Absent sarcoglycan protein on biopsy meant earlier onset. Median diagnostic delay 6.5 years (range 1–37 years).'
          }
        ],
        sources: [ 'sgcdAlonso' ]
      },
      {
        title: 'Loss of independent walking',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 60% used a wheelchair, at a median age of 12.0 years; 14 of 21 symptomatic (66.7%; range 9–37 years). Absent protein on biopsy predicted earlier loss.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 60% used a wheelchair, at a median age of 12.0 years; 14 of 21 symptomatic (66.7%; range 9–37 years). Absent protein on biopsy predicted earlier loss.'
          }
        ],
        sources: [ 'sgcdAlonso', 'sgcdBorland' ]
      },
      {
        title: 'Cardiomyopathy or rhythm abnormality',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 5 of 23 (21.7%; 23.8% of 21 symptomatic): LVEF below 50%, fractional shortening below 25%, a wall abnormality on echocardiogram, or a conduction defect on ECG or Holter. Median age 13.0 years (range 11–17 years); median LVEF 40% (range 30–58%) at last assessment; 4 of 5 treated. Unrelated to disease duration or residual protein. No CI or comparison group.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 5 of 23 (21.7%; 23.8% of 21 symptomatic): LVEF below 50%, fractional shortening below 25%, a wall abnormality on echocardiogram, or a conduction defect on ECG or Holter. Median age 13.0 years (range 11–17 years); median LVEF 40% (range 30–58%) at last assessment; 4 of 5 treated. Unrelated to disease duration or residual protein. No CI or comparison group.'
          }
        ],
        sources: [ 'sgcdAlonso', 'sgcdBorland' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 3 of 23 (13%); the other 2 cardiac cases had rhythm abnormalities. Age not reported separately.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 3 of 23 (13%); the other 2 cardiac cases had rhythm abnormalities. Age not reported separately.'
          }
        ],
        sources: [ 'sgcdAlonso' ]
      },
      {
        title: 'Respiratory failure needing ventilation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 4 of 23 (17.4%; 19.0% of 21 symptomatic) used non-invasive ventilation from a median age of 20.5 years (range 13–24 years), a median 9 hours a night; no tracheostomy. Median forced vital capacity 62.0% predicted (range 44–84%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 4 of 23 (17.4%; 19.0% of 21 symptomatic) used non-invasive ventilation from a median age of 20.5 years (range 13–24 years), a median 9 hours a night; no tracheostomy. Median forced vital capacity 62.0% predicted (range 44–84%).'
          }
        ],
        sources: [ 'sgcdAlonso' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Track yearly heart and lung tests here; refer neuromuscular and cardiology care.',
      summary: 'Heart and lung decline can be silent, so both are measured at diagnosis and at least yearly.',
      steps: [
        {
          title: 'Confirm genotype; keep surveillance scheduled',
          decision: 'Confirm both variants, record the anesthesia alert, and track each test.',
          actions: [
            [
              'Before any surveillance or treatment',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, this is a carrier state: follow ‘If one copy is affected’.',
              [ 'acmg', 'sgcdAlonso' ]
            ],
            [
              'At diagnosis',
              'Check serum CK (U/L), usually above 5 times the upper limit of normal; a raised CK alone does not confirm the diagnosis.',
              [ 'sgcdBorland' ]
            ],
            [
              'Every year from diagnosis',
              'ECG and echocardiogram at least yearly, especially after loss of walking; early heart involvement is usually silent.',
              [ 'sgcdBorland', 'sgcdAan' ]
            ],
            [
              'From diagnosis',
              'Forced vital capacity at diagnosis (AAN/AANEM, Level B), then frequently.',
              [ 'sgcdAan', 'sgcdBorland' ]
            ],
            [ 'Every year', 'Influenza vaccination; treat chest infections early.', [ 'sgcdBorland' ] ],
            [
              'All patients',
              'Record alert: succinylcholine is contraindicated in skeletal muscle myopathies (US label). The patient states the diagnosis before any sedation or anesthesia.',
              [ 'sgcdSuccinylcholine' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist decisions',
          decision: 'The neuromuscular clinic leads; cardiology and respiratory medicine treat from surveillance results.',
          actions: [
            [
              'At diagnosis',
              'Refer to a neuromuscular clinic with cardiology, pulmonology, orthopedics, rehabilitation, and genetics (AAN/AANEM, Level B). No international standard of care exists yet; ENMC agreed principles in 2024.',
              [ 'sgcdAan', 'sgcdEnmc' ]
            ],
            [
              'At diagnosis, with or without symptoms',
              'Refer to cardiology for ECG and echocardiogram or cardiac MRI (AAN/AANEM, Level B).',
              [ 'sgcdAan' ]
            ],
            [
              'Abnormal ECG or echocardiogram, syncope, near-syncope, or palpitations',
              'Cardiology arranges Holter or event monitoring (AAN/AANEM, Level B).',
              [ 'sgcdAan' ]
            ],
            [
              'Cardiomyopathy',
              'Cardiology treats by current heart failure guidelines: guideline-directed medical therapy, with devices by standard criteria. Transplant is rarely needed, for heart failure that progresses despite optimal treatment.',
              [ 'sgcdHf2022', 'sgcdBorland' ]
            ],
            [
              'Daytime sleepiness, nonrestorative sleep, or morning headaches, at any forced vital capacity',
              'Refer to pulmonary or sleep medicine for non-invasive ventilation assessment (AAN/AANEM, Level B).',
              [ 'sgcdAan' ]
            ],
            [
              'Forced vital capacity below 60% predicted',
              'Refer to a neuromuscular respiratory physician for overnight oximetry. Non-invasive ventilation starts for nocturnal hypoventilation or forced vital capacity below 50% predicted.',
              [ 'sgcdBorland' ]
            ],
            [
              'Procedure with sedation or anesthesia',
              'Pre-anesthesia assessment with the diagnosis and recent cardiac and lung results. A non-triggering technique avoiding volatile agents and succinylcholine has been used.',
              [ 'sgcdSuccinylcholine', 'sgcdMoro' ]
            ],
            [
              'Interest in gene therapy',
              'Do not offer gene therapy outside a research study (AAN/AANEM, Level R); trials are underway or planned for some subtypes.',
              [ 'sgcdAan', 'sgcdBorland' ]
            ]
          ]
        },
        {
          title: 'Test siblings and partners',
          decision: 'Children are carriers; their risk depends on the other parent.',
          actions: [
            [
              'Siblings',
              'Refer to genetics for testing of both familial variants: 25% chance of two copies, 50% carrier, 25% neither. An affected sibling follows this plan even without symptoms.',
              [ 'sgcdLgmdOverview', 'sgcdAlonso' ]
            ],
            [
              'Children',
              'Every child is a carrier and is affected only if the other parent is a carrier. Offer the partner carrier testing, especially if the partners are related.',
              [ 'sgcdLgmdOverview', 'sgcdAlonso' ]
            ],
            [
              'Partner is also a carrier',
              'Refer to genetics: each pregnancy has a 50% chance of two copies. Prenatal and preimplantation testing are possible once both variants are known.',
              [ 'sgcdLgmdOverview' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Track yearly heart and lung tests here; refer neuromuscular and cardiology care.',
      summary: 'Heart and lung decline can be silent, so both are measured at diagnosis and at least yearly.',
      steps: [
        {
          title: 'Confirm genotype; keep surveillance scheduled',
          decision: 'Confirm both variants, record the anesthesia alert, and track each test.',
          actions: [
            [
              'Before any surveillance or treatment',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, this is a carrier state: follow ‘If one copy is affected’.',
              [ 'acmg', 'sgcdAlonso' ]
            ],
            [
              'At diagnosis',
              'Check serum CK (U/L), usually above 5 times the upper limit of normal; a raised CK alone does not confirm the diagnosis.',
              [ 'sgcdBorland' ]
            ],
            [
              'Every year from diagnosis',
              'ECG and echocardiogram at least yearly, especially after loss of walking; early heart involvement is usually silent.',
              [ 'sgcdBorland', 'sgcdAan' ]
            ],
            [
              'From diagnosis',
              'Forced vital capacity at diagnosis (AAN/AANEM, Level B), then frequently.',
              [ 'sgcdAan', 'sgcdBorland' ]
            ],
            [ 'Every year', 'Influenza vaccination; treat chest infections early.', [ 'sgcdBorland' ] ],
            [
              'All patients',
              'Record alert: succinylcholine is contraindicated in skeletal muscle myopathies (US label). The patient states the diagnosis before any sedation or anesthesia.',
              [ 'sgcdSuccinylcholine' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist decisions',
          decision: 'The neuromuscular clinic leads; cardiology and respiratory medicine treat from surveillance results.',
          actions: [
            [
              'At diagnosis',
              'Refer to a neuromuscular clinic with cardiology, pulmonology, orthopedics, rehabilitation, and genetics (AAN/AANEM, Level B). No international standard of care exists yet; ENMC agreed principles in 2024.',
              [ 'sgcdAan', 'sgcdEnmc' ]
            ],
            [
              'At diagnosis, with or without symptoms',
              'Refer to cardiology for ECG and echocardiogram or cardiac MRI (AAN/AANEM, Level B).',
              [ 'sgcdAan' ]
            ],
            [
              'Abnormal ECG or echocardiogram, syncope, near-syncope, or palpitations',
              'Cardiology arranges Holter or event monitoring (AAN/AANEM, Level B).',
              [ 'sgcdAan' ]
            ],
            [
              'Cardiomyopathy',
              'Cardiology treats by current heart failure guidelines: guideline-directed medical therapy, with devices by standard criteria. Transplant is rarely needed, for heart failure that progresses despite optimal treatment.',
              [ 'sgcdHf2022', 'sgcdBorland' ]
            ],
            [
              'Daytime sleepiness, nonrestorative sleep, or morning headaches, at any forced vital capacity',
              'Refer to pulmonary or sleep medicine for non-invasive ventilation assessment (AAN/AANEM, Level B).',
              [ 'sgcdAan' ]
            ],
            [
              'Forced vital capacity below 60% predicted',
              'Refer to a neuromuscular respiratory physician for overnight oximetry. Non-invasive ventilation starts for nocturnal hypoventilation or forced vital capacity below 50% predicted.',
              [ 'sgcdBorland' ]
            ],
            [
              'Procedure with sedation or anesthesia',
              'Pre-anesthesia assessment with the diagnosis and recent cardiac and lung results. A non-triggering technique avoiding volatile agents and succinylcholine has been used.',
              [ 'sgcdSuccinylcholine', 'sgcdMoro' ]
            ],
            [
              'Interest in gene therapy',
              'Do not offer gene therapy outside a research study (AAN/AANEM, Level R); trials are underway or planned for some subtypes.',
              [ 'sgcdAan', 'sgcdBorland' ]
            ]
          ]
        },
        {
          title: 'Test siblings and partners',
          decision: 'Children are carriers; their risk depends on the other parent.',
          actions: [
            [
              'Siblings',
              'Refer to genetics for testing of both familial variants: 25% chance of two copies, 50% carrier, 25% neither. An affected sibling follows this plan even without symptoms.',
              [ 'sgcdLgmdOverview', 'sgcdAlonso' ]
            ],
            [
              'Children',
              'Every child is a carrier and is affected only if the other parent is a carrier. Offer the partner carrier testing, especially if the partners are related.',
              [ 'sgcdLgmdOverview', 'sgcdAlonso' ]
            ],
            [
              'Partner is also a carrier',
              'Refer to genetics: each pregnancy has a 50% chance of two copies. Prenatal and preimplantation testing are possible once both variants are known.',
              [ 'sgcdLgmdOverview' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'Most patients already have a neuromuscular diagnosis; coordinate with that team rather than repeating their workup.',
  details: [
    {
      title: 'Severity',
      text: 'Beta- and delta-sarcoglycanopathy are the more severe subtypes, with the most frequent and severe heart disease. Milder, later-onset courses occur when some protein is still made. No deaths were recorded in the largest cohort, but follow-up was short.',
      sources: [ 'sgcdAlonso', 'sgcdBorland' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for autosomal recessive limb-girdle muscular dystrophy (2024). Ultra-rare, mostly in consanguineous families. Complete loss of all four sarcoglycans on biopsy is common.',
      sources: [ 'sgcdClinGenLgmd', 'sgcdAlonso', 'sgcdBorland' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'No disease-modifying treatment. Care is supportive and multidisciplinary: rehabilitation, cardiac medicines, non-invasive ventilation, and management of contractures and scoliosis.',
      sources: [ 'sgcdBorland', 'sgcdAan', 'sgcdEnmc' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'A carrier state: the plan does not apply, and the result alone needs no cardiac or muscle surveillance. ClinGen rates a dominant DCM link (DCM 1L) Limited (2026): no excess of SGCD variants in DCM (p = 0.74), and the first reported variant, p.Ser151Ala, is too common to explain disease. Evaluate any cardiomyopathy on clinical grounds without attributing it to SGCD. Offer partner carrier testing when planning a pregnancy, especially if partners are related, and carrier testing to relatives.',
    sources: [ 'sgcdClinGenDcm', 'sgcdAlonso', 'sgcdClinGenLgmd' ]
  },
  notes: [
    'The surveillance plan follows the AAN/AANEM 2014 limb-girdle and distal dystrophy guideline (read in full; now marked retired) and a 2025 review of sarcoglycanopathy care (read in full). The 2024 ENMC workshop on sarcoglycanopathy standards of care was read as an abstract; it states that no internationally agreed standard yet exists, so the yearly cardiac interval and the forced vital capacity thresholds come from the review, not a formal guideline.',
    'The GeneReviews limb-girdle overview is retired and was read only as its published summary through Europe PMC; NCBI Bookshelf showed a bot check. No current GeneReviews chapter covers sarcoglycanopathies. The 2017 AHA scientific statement on neuromuscular disease and the heart and the 2026 EMHG guideline on anesthesia in inherited myopathies sat behind publisher bot checks and were not read. The 2023 ESC cardiomyopathy guideline was read only in part and is not cited for any SGCD recommendation.',
    'Every outcome figure comes from one retrospective cohort of 23 patients. Figures are proportions at last assessment, not lifetime or remaining risk, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'sgcdAan', 'sgcdBorland', 'sgcdEnmc', 'sgcdLgmdOverview' ],
  sources: {
    sgcdAlonso: {
      title: 'Clinical and genetic spectrum of a large cohort of patients with δ-sarcoglycan muscular dystrophy',
      label: 'Alonso-Pérez et al. · Brain 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9014751/',
      type: 'International retrospective cohort',
      note: '23 patients with LGMD R6: 87% consanguineous, median onset 5.0 years, wheelchair 60% at median 12.0 years, cardiac involvement 21.7% at median 13.0 years, ventilation 17.4%; disputes dominant cardiomyopathy from p.Ser151Ala. Read in full.'
    },
    sgcdBorland: {
      title: 'Sarcoglycanopathies: from clinical diagnosis to new promising therapies',
      label: 'Borland and Diaz-Manera · J Neuromuscul Dis 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13142857/',
      type: 'Narrative review',
      note: 'CK usually above 5 times normal; ECG and echocardiogram at least yearly; frequent forced vital capacity, oximetry below 60% predicted, ventilation below 50% or with nocturnal hypoventilation; cardiac treatment; delta subtype severe. Read in full.'
    },
    sgcdEnmc: {
      title: '282nd ENMC international workshop: standards of diagnosis and care for the sarcoglycanopathies, Amsterdam, November 2024',
      label: 'ENMC workshop · Neuromuscul Disord 2025',
      url: 'https://doi.org/10.1016/j.nmd.2025.106212',
      type: 'International consensus workshop report',
      note: 'No internationally agreed standard of care exists; consensus on multidisciplinary management covering neurology, cardiology, respiratory care, rehabilitation, and psychosocial support; mandate to write formal guidelines. Abstract read.'
    },
    sgcdAan: {
      title: 'Evidence-based guideline summary: diagnosis and treatment of limb-girdle and distal dystrophies',
      label: 'AAN/AANEM · Narayanaswami et al. 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4206155/',
      type: 'Clinical practice guideline (marked retired)',
      note: 'Cardiology evaluation with ECG and echocardiogram or cardiac MRI at diagnosis for LGMD2C to 2K even without symptoms, rhythm monitoring for abnormal results or symptoms, pulmonary testing at diagnosis, multidisciplinary clinic (Level B); no gene therapy outside research (Level R).'
    },
    sgcdClinGenLgmd: {
      title: 'Gene-disease validity: SGCD and autosomal recessive limb-girdle muscular dystrophy',
      label: 'ClinGen · LGMD 2024',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_1ad12a23-af71-4b3b-8a79-831b4d338c97-2024-11-14T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal recessive (Muscular Dystrophies and Myopathies GCEP, 2024). Classification read from the ClinGen gene page.'
    },
    sgcdClinGenDcm: {
      title: 'Gene-disease validity: SGCD and dilated cardiomyopathy 1L',
      label: 'ClinGen · Dilated cardiomyopathy 2026',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_59326e1b-5cc1-4dfe-8d67-3379aa305c40-2026-03-04T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Limited, autosomal dominant (Dilated Cardiomyopathy GCEP, 2026): genetic evidence 0.25 of 12 points, no case-control enrichment (p = 0.74), p.Ser151Ala too common to explain disease.'
    },
    sgcdLgmdOverview: {
      title: 'Limb-girdle muscular dystrophy overview (retired chapter, for historical reference only)',
      label: 'GeneReviews · LGMD overview, retired',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1408/',
      type: 'Clinical reference (retired)',
      note: 'Recessive LGMD counseling: risk concentrated in siblings of the proband; prenatal testing possible once familial variants are known; monitoring for cardiomyopathy in subtypes with cardiac involvement. Summary read through Europe PMC.'
    },
    sgcdMoro: {
      title: 'Anesthetic management of a child with delta sarcoglycanopathy',
      label: 'Moro et al. · Ann Fr Anesth Reanim 2007',
      url: 'https://doi.org/10.1016/j.annfar.2007.01.011',
      type: 'Case report',
      note: 'A non-triggering technique avoiding halogenated agents and succinylcholine was used for a 3-year-old with delta-sarcoglycanopathy. English abstract of a French article read.'
    },
    sgcdHf2022: {
      title: '2022 AHA/ACC/HFSA guideline for the management of heart failure',
      label: 'AHA/ACC/HFSA · Heidenreich et al. 2022',
      url: 'https://doi.org/10.1161/CIR.0000000000001063',
      type: 'Clinical practice guideline',
      note: 'Guideline-directed medical therapy for heart failure with reduced ejection fraction (ARNI, ACE inhibitor or ARB; evidence-based beta-blocker; MRA; SGLT2 inhibitor) and device therapy by standard criteria. Cited for the general treatment standard, not an SGCD-specific recommendation.'
    },
    sgcdSuccinylcholine: {
      title: 'Anectine (succinylcholine chloride) injection: prescribing information',
      label: 'US label · Succinylcholine',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04a4e6f5-6fa1-42e1-a3f9-21fca7786b15',
      type: 'Drug label',
      note: 'Contraindicated in skeletal muscle myopathies; boxed warning for hyperkalemic rhabdomyolysis, ventricular dysrhythmia, and cardiac arrest in children with undiagnosed myopathy, most often Duchenne.'
    }
  }
};
