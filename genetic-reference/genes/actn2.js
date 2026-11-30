// ACTN2 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
export default {
  symbol: 'ACTN2',
  meta: {
    full: 'actinin alpha 2',
    sub: 'ACTN2 cardiomyopathy',
    tags: 'ACTN2 alpha-actinin-2 hypertrophic cardiomyopathy HCM dilated cardiomyopathy DCM left ventricular noncompaction LVNC restrictive arrhythmogenic atrial fibrillation AV block ventricular fibrillation distal myopathy congenital myopathy heart muscle'
  },
  genotype: 'Heterozygous',
  summary: 'ACTN2 variants cause a cardiomyopathy that often fits no single category (hypertrophy, dilation, noncompaction, or restrictive filling), frequently with early atrial fibrillation or conduction disease, and in some families a skeletal myopathy. Penetrance is unknown.',
  table: {
    caption: 'Cardiac and muscle risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Penetrance (%)' } ],
    rows: [
      {
        id: 'hcm',
        name: 'Hypertrophic cardiomyopathy',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'lvnc',
        name: 'Left ventricular noncompaction',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'rcm',
        name: 'Restrictive cardiomyopathy',
        women: { risk: 'Not established', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      },
      {
        id: 'acm',
        name: 'Left-dominant arrhythmogenic cardiomyopathy',
        women: { risk: 'Not established', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      },
      {
        id: 'atrial',
        name: 'Atrial arrhythmia and conduction disease',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'ventricular',
        name: 'Ventricular arrhythmia or cardiac arrest',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'skeletal',
        name: 'Skeletal myopathy',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      }
    ],
    note: 'No ACTN2 penetrance or odds ratio is published. One variant can cause different phenotypes within a family. † Single families or case reports.'
  },
  riskDetails: {
    notes: [
      'Evidence comes from about 36 probands and a few large families. Sarcomere-gene penetrance figures do not transfer; ACTN2 was not in incidental-variant penetrance studies. Several variants describing these phenotypes (p.Met228Thr, p.Leu223Pro, p.Tyr473Cys, p.Glu628Gly) are classified as uncertain significance with supporting evidence (VUS+) in the 2022 mutation update.'
    ],
    sections: [
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. p.Met228Thr (four-generation Italian family) cosegregated in 18 additional relatives, 11 clinically affected: midapical hypertrophy evolving to restrictive physiology with marked atrial dilation, early-onset atrial fibrillation and AV block, and noncompaction. p.Thr247Met: hypertrophy in 3 of 4 carriers; p.Glu628Gly: hypertrophy or mild hypertrophy in 3.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. p.Met228Thr (four-generation Italian family) cosegregated in 18 additional relatives, 11 clinically affected: midapical hypertrophy evolving to restrictive physiology with marked atrial dilation, early-onset atrial fibrillation and AV block, and noncompaction. p.Thr247Met: hypertrophy in 3 of 4 carriers; p.Glu628Gly: hypertrophy or mild hypertrophy in 3.'
          }
        ],
        sources: [ 'actn2Girolami', 'actn2MutUpdate' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. p.Ala119Thr (17 patients): mild symptoms to cardiac arrest, with noncompaction, DCM, or VF.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. p.Ala119Thr (17 patients): mild symptoms to cardiac arrest, with noncompaction, DCM, or VF.'
          }
        ],
        sources: [ 'actn2MutUpdate', 'actn2ClingenValidity' ]
      },
      {
        title: 'Left ventricular noncompaction',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. In-frame indel family, 9 carriers with data: arrhythmia 8, noncompaction 4, heart failure 4, cardiac arrest 2. p.Leu223Pro: noncompaction with reduced ejection fraction in 3 patients.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. In-frame indel family, 9 carriers with data: arrhythmia 8, noncompaction 4, heart failure 4, cardiac arrest 2. p.Leu223Pro: noncompaction with reduced ejection fraction in 3 patients.'
          }
        ],
        sources: [ 'actn2MutUpdate' ]
      },
      {
        title: 'Restrictive cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. Restrictive evolution in the p.Met228Thr family; isolated restrictive cardiomyopathy appears mainly in biallelic disease.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. Restrictive evolution in the p.Met228Thr family; isolated restrictive cardiomyopathy appears mainly in biallelic disease.'
          }
        ],
        sources: [ 'actn2Girolami', 'actn2MutUpdate' ]
      },
      {
        title: 'Left-dominant arrhythmogenic cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. p.Tyr473Cys: left-dominant arrhythmogenic cardiomyopathy in 3 of 4 carriers (one report).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. p.Tyr473Cys: left-dominant arrhythmogenic cardiomyopathy in 3 of 4 carriers (one report).'
          }
        ],
        sources: [ 'actn2MutUpdate', 'actn2ClingenValidity' ]
      },
      {
        title: 'Atrial arrhythmia and conduction disease',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. Atrial fibrillation, atypical flutter, supraventricular tachycardia, left bundle branch block, and AV block, sometimes before structural change. Arrhythmia in all 9 p.Met228Thr carriers with data and all 4 p.Thr247Met carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. Atrial fibrillation, atypical flutter, supraventricular tachycardia, left bundle branch block, and AV block, sometimes before structural change. Arrhythmia in all 9 p.Met228Thr carriers with data and all 4 p.Thr247Met carriers.'
          }
        ],
        sources: [ 'actn2ClingenValidity', 'actn2MutUpdate', 'actn2Girolami' ]
      },
      {
        title: 'Ventricular arrhythmia or cardiac arrest',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. VT and VF in ClinGen case data; cardiac arrest and VF among p.Ala119Thr carriers; cardiac arrest in 2 of 9 in the in-frame indel family.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. VT and VF in ClinGen case data; cardiac arrest and VF among p.Ala119Thr carriers; cardiac arrest in 2 of 9 in the in-frame indel family.'
          }
        ],
        sources: [ 'actn2ClingenValidity', 'actn2MutUpdate' ]
      },
      {
        title: 'Skeletal myopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. Dominant myopathy in 37 patients (11 Spanish and Belgian families): none to limb-girdle and facial weakness; cardiac and respiratory involvement uncommon. p.Cys487Arg: distal myopathy from age 40–60 years in 15 patients with normal cardiac function. Rarer: congenital myopathy, and C-terminal frameshift variants that lengthen the protein (DCM in 1 of 3).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. Dominant myopathy in 37 patients (11 Spanish and Belgian families): none to limb-girdle and facial weakness; cardiac and respiratory involvement uncommon. p.Cys487Arg: distal myopathy from age 40–60 years in 15 patients with normal cardiac function. Rarer: congenital myopathy, and C-terminal frameshift variants that lengthen the protein (DCM in 1 of 3).'
          }
        ],
        sources: [ 'actn2Neuro', 'actn2MutUpdate' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run periodic imaging and rhythm checks here; refer phenotypes to cardiology.',
      summary: 'Rhythm findings can precede structural change.',
      steps: [
        {
          title: 'Confirm variant and family phenotype',
          decision: 'How the variant behaved in the family guides surveillance.',
          actions: [
            [
              'Variant report',
              'Confirm the classification. If the reported variant is truncating, ask genetics to confirm it, but complete the baseline ECG, echocardiogram, and ambulatory ECG now; ClinGen counted heterozygous null variants toward its Definitive curation, though the mechanism is unsettled. A variant of uncertain significance does not start this pathway.',
              [ 'actn2MutUpdate', 'actn2ClingenValidity', 'acmg' ]
            ],
            [
              'At result',
              '3-generation family history: cardiomyopathy of any type, early atrial fibrillation, pacemakers, sudden death, and muscle weakness.',
              [ 'actn2Hcm2024', 'actn2Hrs2019' ]
            ]
          ]
        },
        {
          title: 'Order the baseline assessment',
          decision: 'Order all three at the result visit.',
          actions: [
            [ 'At result', '12-lead ECG and transthoracic echocardiogram (class 1).', [ 'actn2Hcm2024' ] ],
            [
              'At result',
              '24–48 hour ambulatory ECG for atrial fibrillation and conduction disease (class I in arrhythmogenic cardiomyopathy relatives).',
              [ 'actn2Hrs2019', 'actn2Girolami' ]
            ],
            [
              'Equivocal echocardiogram, apical hypertrophy, trabeculation, or suspected restrictive filling',
              'Contrast-enhanced cardiac MRI (ESC 2023 class IIa, as reported in a 2024 commentary).',
              [ 'actn2EscComment', 'actn2Hfsa' ]
            ]
          ]
        },
        {
          title: 'Repeat surveillance while normal',
          decision: 'Include an ambulatory ECG at every visit, since rhythm disease can precede structural change; shorten the interval when the family phenotype is dilated or arrhythmogenic.',
          actions: [
            [
              'Children and adolescents',
              'ECG and echocardiogram every 1–2 years (class 1), with a 24–48 hour ambulatory ECG at each visit.',
              [ 'actn2Hcm2024', 'actn2Hrs2019' ]
            ],
            [
              'Adults',
              'ECG, echocardiogram, and 24–48 hour ambulatory ECG every 3–5 years (class 1 for ECG and imaging), at least to midlife. Dilated family phenotype: every 2–3 years from age 20 to 50 years (HFSA 2018).',
              [ 'actn2Hcm2024', 'actn2ClingenHcm', 'actn2Hfsa', 'actn2Hrs2019' ]
            ],
            [
              'Arrhythmogenic or conduction-disease family phenotype',
              '12-lead ECG, ambulatory ECG, and cardiac imaging every 1–3 years from age 10–12 years (HRS 2019, class I).',
              [ 'actn2Hrs2019' ]
            ],
            [
              'Palpitations, syncope, exercise intolerance, or new ECG change',
              'Repeat ambulatory ECG; bring cardiology review forward.',
              [ 'actn2Hfsa', 'actn2ClingenHcm' ]
            ],
            [
              'Normal heart',
              'No primary-prevention ICD on genotype alone (class 3). In an HCM family phenotype, competitive sport of any intensity is reasonable (class 2a). With a dilated or arrhythmogenic family phenotype, counsel that competitive or frequent high-intensity endurance exercise is associated with earlier disease and ventricular arrhythmias (HRS 2019 class I counseling for arrhythmogenic right ventricular cardiomyopathy gene carriers; extrapolated to ACTN2 and to a dilated phenotype).',
              [ 'actn2Hcm2024', 'actn2Hrs2019' ]
            ]
          ]
        },
        {
          title: 'Refer when a phenotype appears',
          decision: 'Cardiology owns phenotype care; monitor its plan here.',
          actions: [
            [
              'Hypertrophy, dilation, noncompaction with dysfunction, restrictive filling, or LV scar',
              'Refer to inherited-cardiomyopathy cardiology: sudden-death risk and therapy for HCM; heart failure therapy and device decisions for dilated or arrhythmogenic disease.',
              [ 'actn2Hcm2024', 'actn2ClingenHcm', 'actn2EscComment' ]
            ],
            [
              'Atrial fibrillation with HCM',
              'Anticoagulate regardless of CHA2DS2-VASc score, direct oral anticoagulant first-line (class 1); refer for rhythm management.',
              [ 'actn2Hcm2024' ]
            ],
            [
              'Noncompaction with atrial fibrillation or prior embolism',
              'Anticoagulate (HRS 2019); refer to cardiology.',
              [ 'actn2Hrs2019' ]
            ],
            [
              'AV block or conduction disease',
              'Refer to electrophysiology for pacing decisions.',
              [ 'actn2Girolami', 'actn2Hrs2019' ]
            ],
            [
              'Weakness, gait change, or raised CK',
              'Refer to neuromuscular; ACTN2 also causes distal and congenital myopathies.',
              [ 'actn2ClingenValidity', 'actn2Neuro' ]
            ]
          ]
        },
        {
          title: 'Test relatives; plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'First-degree relatives',
              'Cascade testing with genetic counseling, plus ECG and echocardiogram (class 1). Relatives without the variant need no screening unless it is downgraded (class 3).',
              [ 'actn2Hcm2024', 'actn2Hrs2019' ]
            ],
            [
              'Noncompaction in the family',
              'Clinical screening, genetic counseling, and testing of first-degree relatives (HRS 2019, class I).',
              [ 'actn2Hrs2019' ]
            ],
            [
              'Planning pregnancy',
              'Preconception and prenatal genetic counseling (class 1).',
              [ 'actn2Hcm2024' ]
            ],
            [
              'Every few years',
              'Recheck the classification; reclassification changes cascade testing (class 1).',
              [ 'actn2Hcm2024' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run periodic imaging and rhythm checks here; refer phenotypes to cardiology.',
      summary: 'Rhythm findings can precede structural change.',
      steps: [
        {
          title: 'Confirm variant and family phenotype',
          decision: 'How the variant behaved in the family guides surveillance.',
          actions: [
            [
              'Variant report',
              'Confirm the classification. If the reported variant is truncating, ask genetics to confirm it, but complete the baseline ECG, echocardiogram, and ambulatory ECG now; ClinGen counted heterozygous null variants toward its Definitive curation, though the mechanism is unsettled. A variant of uncertain significance does not start this pathway.',
              [ 'actn2MutUpdate', 'actn2ClingenValidity', 'acmg' ]
            ],
            [
              'At result',
              '3-generation family history: cardiomyopathy of any type, early atrial fibrillation, pacemakers, sudden death, and muscle weakness.',
              [ 'actn2Hcm2024', 'actn2Hrs2019' ]
            ]
          ]
        },
        {
          title: 'Order the baseline assessment',
          decision: 'Order all three at the result visit.',
          actions: [
            [ 'At result', '12-lead ECG and transthoracic echocardiogram (class 1).', [ 'actn2Hcm2024' ] ],
            [
              'At result',
              '24–48 hour ambulatory ECG for atrial fibrillation and conduction disease (class I in arrhythmogenic cardiomyopathy relatives).',
              [ 'actn2Hrs2019', 'actn2Girolami' ]
            ],
            [
              'Equivocal echocardiogram, apical hypertrophy, trabeculation, or suspected restrictive filling',
              'Contrast-enhanced cardiac MRI (ESC 2023 class IIa, as reported in a 2024 commentary).',
              [ 'actn2EscComment', 'actn2Hfsa' ]
            ]
          ]
        },
        {
          title: 'Repeat surveillance while normal',
          decision: 'Include an ambulatory ECG at every visit, since rhythm disease can precede structural change; shorten the interval when the family phenotype is dilated or arrhythmogenic.',
          actions: [
            [
              'Children and adolescents',
              'ECG and echocardiogram every 1–2 years (class 1), with a 24–48 hour ambulatory ECG at each visit.',
              [ 'actn2Hcm2024', 'actn2Hrs2019' ]
            ],
            [
              'Adults',
              'ECG, echocardiogram, and 24–48 hour ambulatory ECG every 3–5 years (class 1 for ECG and imaging), at least to midlife. Dilated family phenotype: every 2–3 years from age 20 to 50 years (HFSA 2018).',
              [ 'actn2Hcm2024', 'actn2ClingenHcm', 'actn2Hfsa', 'actn2Hrs2019' ]
            ],
            [
              'Arrhythmogenic or conduction-disease family phenotype',
              '12-lead ECG, ambulatory ECG, and cardiac imaging every 1–3 years from age 10–12 years (HRS 2019, class I).',
              [ 'actn2Hrs2019' ]
            ],
            [
              'Palpitations, syncope, exercise intolerance, or new ECG change',
              'Repeat ambulatory ECG; bring cardiology review forward.',
              [ 'actn2Hfsa', 'actn2ClingenHcm' ]
            ],
            [
              'Normal heart',
              'No primary-prevention ICD on genotype alone (class 3). In an HCM family phenotype, competitive sport of any intensity is reasonable (class 2a). With a dilated or arrhythmogenic family phenotype, counsel that competitive or frequent high-intensity endurance exercise is associated with earlier disease and ventricular arrhythmias (HRS 2019 class I counseling for arrhythmogenic right ventricular cardiomyopathy gene carriers; extrapolated to ACTN2 and to a dilated phenotype).',
              [ 'actn2Hcm2024', 'actn2Hrs2019' ]
            ]
          ]
        },
        {
          title: 'Refer when a phenotype appears',
          decision: 'Cardiology owns phenotype care; monitor its plan here.',
          actions: [
            [
              'Hypertrophy, dilation, noncompaction with dysfunction, restrictive filling, or LV scar',
              'Refer to inherited-cardiomyopathy cardiology: sudden-death risk and therapy for HCM; heart failure therapy and device decisions for dilated or arrhythmogenic disease.',
              [ 'actn2Hcm2024', 'actn2ClingenHcm', 'actn2EscComment' ]
            ],
            [
              'Atrial fibrillation with HCM',
              'Anticoagulate regardless of CHA2DS2-VASc score, direct oral anticoagulant first-line (class 1); refer for rhythm management.',
              [ 'actn2Hcm2024' ]
            ],
            [
              'Noncompaction with atrial fibrillation or prior embolism',
              'Anticoagulate (HRS 2019); refer to cardiology.',
              [ 'actn2Hrs2019' ]
            ],
            [
              'AV block or conduction disease',
              'Refer to electrophysiology for pacing decisions.',
              [ 'actn2Girolami', 'actn2Hrs2019' ]
            ],
            [
              'Weakness, gait change, or raised CK',
              'Refer to neuromuscular; ACTN2 also causes distal and congenital myopathies.',
              [ 'actn2ClingenValidity', 'actn2Neuro' ]
            ]
          ]
        },
        {
          title: 'Test relatives; plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'First-degree relatives',
              'Cascade testing with genetic counseling, plus ECG and echocardiogram (class 1). Relatives without the variant need no screening unless it is downgraded (class 3).',
              [ 'actn2Hcm2024', 'actn2Hrs2019' ]
            ],
            [
              'Noncompaction in the family',
              'Clinical screening, genetic counseling, and testing of first-degree relatives (HRS 2019, class I).',
              [ 'actn2Hrs2019' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Preconception and prenatal genetic counseling (class 1).',
              [ 'actn2Hcm2024' ]
            ],
            [
              'Every few years',
              'Recheck the classification; reclassification changes cascade testing (class 1).',
              [ 'actn2Hcm2024' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'With established cardiomyopathy, coordinate surveillance and family testing with the treating cardiologist.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen lumps ACTN2-related cardiac and skeletal myopathy as one Definitive curation (July 23, 2025): Moderate for HCM and DCM in 2018; Definitive in 2023 with noncompaction, restrictive, and arrhythmogenic cardiomyopathy added; skeletal myopathy added in 2024. ClinGen adult HCM actionability (July 2026) includes ACTN2. ACTN2 is not on the ACMG secondary findings list or among the eight 2024 AHA/ACC strong-evidence HCM genes.',
      sources: [ 'actn2ClingenValidity', 'actn2ClingenHcm', 'actn2Hcm2024' ]
    },
    {
      title: 'Phenotype variability',
      text: 'Onset ranges from childhood to old age (case ages 2–82 years). Clear genotype-phenotype correlations exist only for some skeletal myopathies.',
      sources: [ 'actn2ClingenValidity', 'actn2MutUpdate', 'actn2Girolami' ]
    },
    {
      title: 'If cardiomyopathy develops',
      text: 'Management follows the phenotype. In HCM: echocardiography, ambulatory ECG, and sudden-death risk reassessment every 1–2 years (AHA/ACC 2024).',
      sources: [ 'actn2Hcm2024' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, follow the plan above. Recessive ACTN2 disease is reported and needs specialist care beyond this plan; each variant can also cause dominant disease, so keep at least the surveillance above. Homozygous p.Gln860*: progressive heart failure, atrial fibrillation, and restrictive cardiomyopathy, transplant at age 23 years. Homozygous p.Asn480Ser: myopathy from age 30–60 years in 4 patients, one with diastolic dysfunction and atrial fibrillation at 78 years. Homozygous p.Arg506Gly (7 patients, 5 families, a possible founder variant): recessive lower-limb myopathy without cardiomyopathy. Refer to cardiology and a neuromuscular center.',
    sources: [ 'actn2Lindholm', 'actn2MutUpdate', 'actn2ClingenValidity', 'actn2Donkervoort' ]
  },
  notes: [
    'No ACTN2-specific surveillance guidance exists. The schedule applies the 2024 AHA/ACC HCM interval for genotype-positive, phenotype-negative individuals, with HFSA 2018 and HRS 2019 intervals when the family phenotype is dilated or arrhythmogenic; ACTN2 is outside the HCM guideline’s strong-evidence gene list, so this is an extrapolation.',
    'Read secondhand or in part: the 2024 AHA/ACC HCM guideline through a prepublication PDF hosted by the Kentucky High School Athletic Association; the 2023 ESC cardiomyopathy guideline through the Rev Esp Cardiol commentary; the HRS 2019 consensus in its accepted manuscript (LAHRS-hosted PDF); Girolami 2014 and the J Neurol 2025 cohort as abstracts. Family-level counts come from the 2022 ACTN2 mutation update rather than each primary report.',
    'This page assumes a pathogenic or likely pathogenic ACTN2 variant. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'actn2Hcm2024',
    'actn2Hfsa',
    'actn2Hrs2019',
    'actn2EscComment',
    'actn2Girolami',
    'actn2Neuro',
    'actn2MutUpdate',
    'acmg'
  ],
  sources: {
    actn2ClingenValidity: {
      title: 'ClinGen gene-disease validity: ACTN2-related cardiac and skeletal myopathy',
      label: 'ClinGen · ACTN2 validity 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_6710e329-d391-4355-85a5-02d03f8791a3-2025-07-23T040000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant with recessive cases, Hereditary Cardiovascular Disease GCEP, July 23, 2025. Lumps HCM, DCM, LVNC, RCM, left-dominant ACM, arrhythmia, distal and congenital myopathy; 8 autosomal dominant predicted-null variant probands scored 8.7 points and 28 other probands 3.1; haploinsufficiency not established for the skeletal myopathy; cites Donkervoort 2024 for recessive myopathy; no penetrance estimate.'
    },
    actn2ClingenHcm: {
      title: 'Hypertrophic cardiomyopathy: adult actionability report (AC056)',
      label: 'ClinGen · HCM actionability 2026',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC056',
      type: 'Evidence summary',
      note: 'Release dated July 22, 2026; gene list includes ACTN2. Genotype-positive, phenotype-negative: ECG and echocardiography every 1–2 years in children, 3–5 years in adults, usually to about age 50 years; no primary-prevention ICD. In HCM: ECG and ambulatory ECG every 1–3 years, echocardiography every 1–2 years.'
    },
    actn2Hcm2024: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy',
      label: 'AHA/ACC · HCM guideline 2024',
      url: 'https://doi.org/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read through a prepublication PDF hosted by the Kentucky High School Athletic Association. Section 6.9: surveillance every 1–2 years in children and 3–5 years in adults (1, B-NR); competitive sport reasonable (2a, B-NR); no primary-prevention ICD (3: no benefit). Section 6.8: clinical screening and cascade testing of first-degree relatives (1, B-NR); variant reclassification (1, B-NR); reproductive counseling (1, B-NR); no screening of variant-negative relatives (3: no benefit); strong-evidence genes exclude ACTN2. AF anticoagulation independent of CHA2DS2-VASc (1, B-NR). In HCM: systematic SCD risk assessment at evaluation and every 1–2 years (1, B-NR); ambulatory ECG every 1–2 years.'
    },
    actn2Hfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'HFSA · Cardiomyopathy genetics 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Table 2 screening intervals for at-risk relatives, including variant carriers: DCM and ARVC every 2–3 years at 20–50 years; HCM every 5 years at 20–50 years. CMR if echo inadequate; Holter in Table 1.'
    },
    actn2Donkervoort: {
      title: 'Recurring homozygous ACTN2 variant (p.Arg506Gly) causes a recessive myopathy',
      label: 'Donkervoort et al. · Ann Clin Transl Neurol 2024',
      url: 'https://europepmc.org/article/MED/38311799',
      type: 'Case series',
      note: 'Abstract read through Europe PMC. 7 patients from 5 families, all Palestinian, homozygous c.1516A>G (p.Arg506Gly): asymmetric progressive lower-limb weakness; no cardiomyopathy or respiratory insufficiency; founder haplotype in two families.'
    },
    actn2Hrs2019: {
      title: '2019 HRS expert consensus statement on evaluation, risk stratification, and management of arrhythmogenic cardiomyopathy: executive summary',
      label: 'HRS · ACM consensus 2019',
      url: 'https://doi.org/10.1016/j.hrthm.2019.09.019',
      type: 'Expert consensus statement',
      note: 'Executive summary read through the Utrecht University repository; accepted manuscript read in a LAHRS-hosted PDF. Relatives: evaluation every 1–3 years from age 10–12 years (I, B-NR) with 12-lead ECG, ambulatory ECG, and imaging (I, B-NR); counsel genotype-positive phenotype-negative ARVC relatives that competitive or frequent high-intensity endurance exercise raises the likelihood of ARVC and ventricular arrhythmias (I, B-NR); LVNC: screening, counseling, and testing of first-degree relatives when the proband has a disease-causing variant, and anticoagulation with AF or embolism.'
    },
    actn2EscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · ESC 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Secondary summary of European guideline',
      note: 'CMR in genotype-positive, phenotype-negative relatives (IIa B); long-term follow-up of families with an identified variant (I B); risk calculators and genotype-based ICD stratification in DCM, NDLVC, and ARVC (IIa B).'
    },
    actn2MutUpdate: {
      title: 'Mutation update for the ACTN2 gene',
      label: 'Ranta-aho et al. · Hum Mutat 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10087778/',
      type: 'Mutation review',
      note: 'Table 2 of cardiac variants with patient counts and phenotypes; heterozygous truncating variants of uncertain pathogenicity; skeletal myopathy forms and their cardiac involvement; recessive cases.'
    },
    actn2Girolami: {
      title: 'Novel alpha-actinin 2 variant associated with familial hypertrophic cardiomyopathy and juvenile atrial arrhythmias: a massively parallel sequencing study',
      label: 'Girolami et al. · Circ Cardiovasc Genet 2014',
      url: 'https://doi.org/10.1161/CIRCGENETICS.113.000486',
      type: 'Family study',
      note: 'Abstract read. p.Met228Thr cosegregated in a four-generation family (11 of 18 additional relatives clinically affected) with midapical HCM evolving to restrictive physiology, early-onset AF and AV block, and LVNC.'
    },
    actn2Neuro: {
      title: 'Clinical and imaging spectrum of non-congenital dominant ACTN2 myopathy',
      label: 'Iruzubieta et al. · J Neurol 2025',
      url: 'https://doi.org/10.1007/s00415-025-12893-9',
      type: 'Multicenter family cohort',
      note: 'Abstract read. 37 patients from 11 Spanish and Belgian families; asymptomatic to limb-girdle and facial weakness; cardiac and respiratory involvement uncommon.'
    },
    actn2Lindholm: {
      title: 'Mono- and biallelic protein-truncating variants in alpha-actinin 2 cause cardiomyopathy through distinct mechanisms',
      label: 'Lindholm et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8692448/',
      type: 'Clinical and functional study',
      note: 'Abstract read. Establishes recessive inheritance of ACTN2 truncation as a cause of cardiomyopathy; heterozygous truncated protein incorporates into sarcomeres.'
    }
  }
};
