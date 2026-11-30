// CSRP3 record for the Aleron genetic reference (Invitae 16001 panel). Heterozygous page.
export default {
  symbol: 'CSRP3',
  meta: {
    full: 'Cysteine and glycine rich protein 3',
    sub: 'Hypertrophic cardiomyopathy',
    tags: 'Cardiomyopathy HCM Hypertrophic Muscle LIM protein MLP Z-disc Semidominant DCM Dilated Sudden cardiac death'
  },
  genotype: 'Heterozygous',
  summary: 'Semidominant hypertrophic cardiomyopathy: one copy tends to give milder, later-onset disease; two copies more severe disease. The only penetrance estimate is about 38% in relatives found by cascade screening, from fewer than 50 carriers, and the dilated cardiomyopathy link is limited.',
  table: {
    caption: 'Cardiomyopathy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'pen', label: 'Penetrance (%)' },
      { key: 'odds', label: 'Odds ratio (OR)' },
      { key: 'onset', label: 'Mean age at diagnosis (years)' }
    ],
    rows: [
      {
        id: 'hcm',
        name: 'Hypertrophic cardiomyopathy',
        women: {
          pen: 'About 38% (cross-sectional, cascade-screened relatives, fewer than 50 carriers)',
          odds: 'Non-truncating 1.28 (95% CI 0.63–2.60), not significant; truncating 3.82 (95% CI 1.14–12.7)',
          onset: '55 (p.Cys150Tyr only)'
        },
        men: {
          pen: 'About 38% (cross-sectional, cascade-screened relatives, fewer than 50 carriers)',
          odds: 'Non-truncating 1.28 (95% CI 0.63–2.60), not significant; truncating 3.82 (95% CI 1.14–12.7)',
          onset: '55 (p.Cys150Tyr only)'
        }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy (ClinGen Limited)',
        women: { pen: 'Not established', odds: '1.3 (95% CI 0.48–3.52), not significant', onset: 'Not established' },
        men: { pen: 'Not established', odds: '1.3 (95% CI 0.48–3.52), not significant', onset: 'Not established' }
      }
    ],
    note: 'All rows pool both sexes. Penetrance: nonproband relatives in HCM families, cross-sectional; carriers found without a family history are likely lower. OR: one case-control study against population reference samples. Age at diagnosis: affected p.Cys150Tyr carriers (cohort included one homozygote), mean 55 ± 13 years. An unestablished or low figure does not mean zero risk.'
  },
  riskDetails: {
    notes: [
      'Evidence comes from case series, families, and case-control enrichment; no prospective carrier cohort or population estimate.'
    ],
    sections: [
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 73 probands, 17 publications, 25 variants (16 missense, 4 frameshift, 2 nonsense, 2 canonical splice, 1 indel); five case-control studies; only one (Allouba 2023, Egyptian cohort) showed nominally significant excess. Walsh 2017: non-truncating OR 1.28 (95% CI 0.63–2.60), not significant; truncating OR 3.82 (95% CI 1.14–12.7). Loss-of-function mechanism.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 73 probands, 17 publications, 25 variants (16 missense, 4 frameshift, 2 nonsense, 2 canonical splice, 1 indel); five case-control studies; only one (Allouba 2023, Egyptian cohort) showed nominally significant excess. Walsh 2017: non-truncating OR 1.28 (95% CI 0.63–2.60), not significant; truncating OR 3.82 (95% CI 1.14–12.7). Loss-of-function mechanism.'
          },
          {
            label: 'Penetrance',
            text: 'About 38% in nonproband relatives found by cascade screening (cross-sectional; fewer than 50 carriers), possibly lower than the roughly 50–65% of the main sarcomere genes.'
          },
          {
            label: 'Variant-specific',
            text: 'p.Cys150Tyr: 11 of 6,456 HCM probands (10 heterozygous, 1 homozygous); none of 5,012 other cardiomyopathy probands or 3,372 controls. 17 more carriers in families; noncarrier relatives unaffected. Affected carriers (cohort included one homozygote): diagnosis at 55 ± 13 years, wall thickness 18 ± 3 mm, strongly age-dependent penetrance, no adverse events over 11 ± 8 years. The homozygote was more severe.'
          },
          {
            label: 'Context',
            text: 'All sarcomere and sarcomere-related genes pooled, including CSRP3: 57% (95% CI 52–63%) in cascade-screened relatives; about 11% in population cohorts.'
          }
        ],
        sources: [ 'csrp3ClingenHcm', 'csrp3Salazar', 'csrp3Topriceanu' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: ClinGen Limited (re-evaluated May 2025): at least 4 missense variants in DCM, two case-control studies without enrichment (Walsh 2017 OR 1.3, 95% CI 0.48–3.52; Mazzarotto 2020 OR 1.0), mouse model support. A CSRP3 result should not be read as predicting DCM.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: ClinGen Limited (re-evaluated May 2025): at least 4 missense variants in DCM, two case-control studies without enrichment (Walsh 2017 OR 1.3, 95% CI 0.48–3.52; Mazzarotto 2020 OR 1.0), mouse model support. A CSRP3 result should not be read as predicting DCM.'
          }
        ],
        sources: [ 'csrp3ClingenDcm' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate heart screening here; refer to a cardiomyopathy center for diagnosis and treatment.',
      summary: 'Onset can be late; keep screening past age 50 years.',
      steps: [
        {
          title: 'Order the baseline heart evaluation',
          decision: 'Screen for HCM; do not attribute dilation or reduced function to CSRP3 without specialist review.',
          actions: [
            [
              'At result',
              '12-lead ECG and echocardiogram reporting maximal wall thickness in mm and LVEF in %.',
              [ 'csrp3Aha2024', 'csrp3ClingenHcm' ]
            ],
            [
              'At result',
              'Three-generation family history: HCM, heart failure, transplant, pacemaker or defibrillator, sudden death at 50 years or younger. Ask about consanguinity.',
              [ 'csrp3Aha2024', 'csrp3ClingenHcm' ]
            ],
            [
              'Echocardiogram inconclusive',
              'Cardiac MRI (class 1). ESC 2023: consider contrast MRI in genotype-positive, phenotype-negative relatives (class IIa).',
              [ 'csrp3Aha2024', 'csrp3EscComment' ]
            ],
            [
              'Palpitations, syncope, exertional breathlessness, or chest pain',
              'Repeat ECG and echocardiogram now, arrange ambulatory monitoring, and refer to cardiology.',
              [ 'csrp3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Repeat screening while the heart is normal',
          decision: 'Expect onset in middle age or later.',
          actions: [
            [
              'Adults with normal studies',
              'Clinical assessment, ECG, and cardiac imaging every 3–5 years, sooner if symptoms change (class 1).',
              [ 'csrp3Aha2024' ]
            ],
            [
              'Approaching age 50 years',
              'The guideline sets no stopping age; most clinicians stop near 50 years. Because the best-studied CSRP3 variant presents at 55 ± 13 years, continue every 3–5 years beyond 50 years (expert extrapolation). Agree the plan with cardiology.',
              [ 'csrp3Aha2024', 'csrp3Salazar' ]
            ],
            [
              'Exercise counseling',
              'Competitive sports are reasonable while the heart is normal (class 2a). Ambulatory monitoring or exercise testing every 1–2 years only for high-risk family history or precompetitive screening.',
              [ 'csrp3Aha2024' ]
            ],
            [
              'No phenotype',
              'No defibrillator (class 3: no benefit) and no preventive drug therapy.',
              [ 'csrp3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and treatment',
          decision: 'Carry the specialist plan forward here.',
          actions: [
            [
              'At result',
              'Refer to inherited cardiomyopathy cardiology and genetic counseling. Confirm the variant was classified for HCM, not DCM, and request periodic reclassification (class 1).',
              [ 'csrp3Aha2024', 'csrp3ClingenDcm', 'csrp3Hrs2022' ]
            ],
            [
              'HCM diagnosed',
              'Sudden-death risk at diagnosis and every 1–2 years: prior arrest or sustained ventricular arrhythmia, unexplained syncope, HCM sudden death in a close relative 50 years or younger, wall thickness 30 mm or more, LVEF below 50%, apical aneurysm, nonsustained VT on 24–48-hour monitoring; MRI scar 15% or more of LV mass when uncertain. From age 16 years, a 5-year risk estimate with left atrial diameter and outflow gradient can inform the defibrillator decision (class 2a).',
              [ 'csrp3Aha2024' ]
            ],
            [
              'HCM follow-up',
              'ECG, echocardiogram, and 24–48-hour monitoring every 1–2 years. Anticoagulate atrial fibrillation regardless of CHA2DS2-VASc (class 1). Mild to moderate recreational exercise (class 1).',
              [ 'csrp3Aha2024' ]
            ],
            [
              'LV dilation or reduced LVEF',
              'Heart failure cardiology for guideline-directed therapy and a search for other causes.',
              [ 'csrp3ClingenDcm' ]
            ]
          ]
        },
        {
          title: 'Test relatives; plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting it.',
          actions: [
            [
              'Parents, siblings, and children',
              'Cascade testing with counseling, plus ECG and echocardiogram (class 1). Noncarriers stop routine screening unless the variant is downgraded.',
              [ 'csrp3Aha2024', 'csrp3Hrs2022' ]
            ],
            [
              'Carrier children',
              'ECG and echocardiogram every 1–2 years; pediatric cardiology sets the start.',
              [ 'csrp3Aha2024' ]
            ],
            [
              'Partner carries a CSRP3 variant, or consanguinity',
              'Each child has a 1 in 4 chance of two copies and earlier, more severe HCM. Preconception counseling, including prenatal and preimplantation options.',
              [ 'csrp3ClingenHcm', 'csrp3Aha2024' ]
            ],
            [
              'Planning pregnancy',
              'Preconception counseling (AHA/ACC class 1). With stable HCM, pregnancy is generally safe with coordinated cardiology and obstetric care (AHA/ACC class 2a). Involve the Pregnancy Heart Team for moderate or higher risk (modified WHO 2.0 class II–III and above; ESC 2025 pregnancy guideline).',
              [ 'csrp3Aha2024', 'csrp3EscPregnancy2025' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate heart screening here; refer to a cardiomyopathy center for diagnosis and treatment.',
      summary: 'Onset can be late; keep screening past age 50 years.',
      steps: [
        {
          title: 'Order the baseline heart evaluation',
          decision: 'Screen for HCM; do not attribute dilation or reduced function to CSRP3 without specialist review.',
          actions: [
            [
              'At result',
              '12-lead ECG and echocardiogram reporting maximal wall thickness in mm and LVEF in %.',
              [ 'csrp3Aha2024', 'csrp3ClingenHcm' ]
            ],
            [
              'At result',
              'Three-generation family history: HCM, heart failure, transplant, pacemaker or defibrillator, sudden death at 50 years or younger. Ask about consanguinity.',
              [ 'csrp3Aha2024', 'csrp3ClingenHcm' ]
            ],
            [
              'Echocardiogram inconclusive',
              'Cardiac MRI (class 1). ESC 2023: consider contrast MRI in genotype-positive, phenotype-negative relatives (class IIa).',
              [ 'csrp3Aha2024', 'csrp3EscComment' ]
            ],
            [
              'Palpitations, syncope, exertional breathlessness, or chest pain',
              'Repeat ECG and echocardiogram now, arrange ambulatory monitoring, and refer to cardiology.',
              [ 'csrp3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Repeat screening while the heart is normal',
          decision: 'Expect onset in middle age or later.',
          actions: [
            [
              'Adults with normal studies',
              'Clinical assessment, ECG, and cardiac imaging every 3–5 years, sooner if symptoms change (class 1).',
              [ 'csrp3Aha2024' ]
            ],
            [
              'Approaching age 50 years',
              'The guideline sets no stopping age; most clinicians stop near 50 years. Because the best-studied CSRP3 variant presents at 55 ± 13 years, continue every 3–5 years beyond 50 years (expert extrapolation). Agree the plan with cardiology.',
              [ 'csrp3Aha2024', 'csrp3Salazar' ]
            ],
            [
              'Exercise counseling',
              'Competitive sports are reasonable while the heart is normal (class 2a). Ambulatory monitoring or exercise testing every 1–2 years only for high-risk family history or precompetitive screening.',
              [ 'csrp3Aha2024' ]
            ],
            [
              'No phenotype',
              'No defibrillator (class 3: no benefit) and no preventive drug therapy.',
              [ 'csrp3Aha2024' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and treatment',
          decision: 'Carry the specialist plan forward here.',
          actions: [
            [
              'At result',
              'Refer to inherited cardiomyopathy cardiology and genetic counseling. Confirm the variant was classified for HCM, not DCM, and request periodic reclassification (class 1).',
              [ 'csrp3Aha2024', 'csrp3ClingenDcm', 'csrp3Hrs2022' ]
            ],
            [
              'HCM diagnosed',
              'Sudden-death risk at diagnosis and every 1–2 years: prior arrest or sustained ventricular arrhythmia, unexplained syncope, HCM sudden death in a close relative 50 years or younger, wall thickness 30 mm or more, LVEF below 50%, apical aneurysm, nonsustained VT on 24–48-hour monitoring; MRI scar 15% or more of LV mass when uncertain. From age 16 years, a 5-year risk estimate with left atrial diameter and outflow gradient can inform the defibrillator decision (class 2a).',
              [ 'csrp3Aha2024' ]
            ],
            [
              'HCM follow-up',
              'ECG, echocardiogram, and 24–48-hour monitoring every 1–2 years. Anticoagulate atrial fibrillation regardless of CHA2DS2-VASc (class 1). Mild to moderate recreational exercise (class 1).',
              [ 'csrp3Aha2024' ]
            ],
            [
              'LV dilation or reduced LVEF',
              'Heart failure cardiology for guideline-directed therapy and a search for other causes.',
              [ 'csrp3ClingenDcm' ]
            ]
          ]
        },
        {
          title: 'Test relatives; plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting it.',
          actions: [
            [
              'Parents, siblings, and children',
              'Cascade testing with counseling, plus ECG and echocardiogram (class 1). Noncarriers stop routine screening unless the variant is downgraded.',
              [ 'csrp3Aha2024', 'csrp3Hrs2022' ]
            ],
            [
              'Carrier children',
              'ECG and echocardiogram every 1–2 years; pediatric cardiology sets the start.',
              [ 'csrp3Aha2024' ]
            ],
            [
              'Partner carries a CSRP3 variant, or consanguinity',
              'Each child has a 1 in 4 chance of two copies and earlier, more severe HCM. Preconception counseling, including prenatal and preimplantation options.',
              [ 'csrp3ClingenHcm', 'csrp3Aha2024' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'Once hypertrophy is diagnosed, the cardiomyopathy team sets the schedule.',
  details: [
    {
      title: 'Severity',
      text: 'HCM can cause atrial fibrillation, heart failure, and sudden death. Whether other heterozygous variants behave like p.Cys150Tyr is not established.',
      sources: [ 'csrp3Aha2024', 'csrp3Salazar' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for semidominant HCM (August 2023, upgraded from Moderate); Limited for DCM. The 2024 US guideline lists 8 strong-evidence sarcomere genes; HRS/EHRA 2022 lists CSRP3 as moderate evidence. Both guidelines’ evidence reviews predate the 2023 ClinGen upgrade. Carrier recommendations apply by extension.',
      sources: [ 'csrp3ClingenHcm', 'csrp3ClingenDcm', 'csrp3Aha2024', 'csrp3Hrs2022' ]
    },
    {
      title: 'One copy versus two',
      text: 'Homozygous truncating variants are reported in at least 3 unrelated HCM patients. A 2018 review found only one heterozygous variant meeting likely pathogenic criteria; ClinGen counted 12 heterozygous predicted null variants. How often a single truncating variant causes disease is not established.',
      sources: [ 'csrp3ClingenHcm', 'csrp3Janin', 'csrp3Lipari' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Homozygous or compound heterozygous variants cause more severe or earlier HCM; numbers are too small for estimates. The plan on this page does not apply to two copies; both parents are usually carriers. Refer to an inherited cardiomyopathy center at diagnosis. Each sibling has a 1 in 4 chance of two copies; test both parental lines.',
    sources: [ 'csrp3ClingenHcm', 'csrp3Janin', 'csrp3Lipari', 'csrp3Salazar' ]
  },
  notes: [
    'The screening schedule, sudden-death risk factors, exercise, and family guidance follow the 2024 AHA/ACC multisociety HCM guideline, read in full from a publicly posted copy of the Circulation version, with class of recommendation recorded. Its genotype-positive, phenotype-negative recommendations were written for the 8 core sarcomere genes and are applied here by extension; the advice not to stop at age 50 years rests on one variant’s age at diagnosis.',
    'The 2023 ESC cardiomyopathy guideline was read only in part (the publisher page truncates and its recommendation tables are images); its MRI point comes from a Revista Española de Cardiología commentary. GeneReviews HCM overview sat behind an NCBI bot check; only its summary was read. The p.Cys150Tyr, homozygous-truncation, and recessive-review studies were read as abstracts.',
    'The only CSRP3-specific penetrance is the Topriceanu 2024 cross-sectional estimate in cascade-screened relatives (fewer than 50 carriers); the pooled figure includes CSRP3 with other sarcomere genes and is context only. Figures are cumulative or point estimates, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'csrp3Aha2024', 'csrp3Esc2023', 'csrp3EscComment', 'csrp3GeneReviewsHcm', 'csrp3Salazar' ],
  sources: {
    csrp3EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling for women with heart disease who are considering pregnancy and Pregnancy Heart Team involvement for modified WHO 2.0 class II–III and above. Classes on this step are AHA/ACC 2024.'
    },
    csrp3Aha2024: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy',
      label: 'AHA/ACC · HCM guideline 2024',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Ommen et al., Circulation 2024;149:e1239. Genotype-positive, phenotype-negative: assessment, ECG, and imaging every 1–2 years in children and 3–5 years in adults (1, B-NR), screening usually to about age 50 years, competitive sports reasonable (2a, B-NR), no primary-prevention ICD (3: No benefit). Cascade testing and screening of relatives (1, B-NR); SCD risk factors every 1–2 years (1, B-NR); CMR (1, B-NR); AF anticoagulation (1, B-NR); exercise and pregnancy recommendations.'
    },
    csrp3Esc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC · Cardiomyopathies 2023',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Arbelo et al., Eur Heart J 2023;44:3503. Read in part; recommendation tables are images and the page text truncates.'
    },
    csrp3EscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · ESC 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Secondary summary of European guideline',
      note: 'CMR in genotype-positive, phenotype-negative relatives (IIa B); genetic testing (I B); family follow-up recommendations.'
    },
    csrp3Hrs2022: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'EHRA/HRS · Genetic testing consensus 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Wilde et al., Europace 2022;24:1307. Read through Europe PMC. CSRP3 among moderate-evidence genes that may be included in first-tier HCM testing; cascade testing with release of noncarriers.'
    },
    csrp3ClingenHcm: {
      title: 'CSRP3 and hypertrophic cardiomyopathy: gene-disease validity curation',
      label: 'ClinGen · CSRP3 HCM, Definitive 2023',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_012b9b15-798a-46e2-8164-61a829ceeda1-2023-08-09T160000.000Z',
      type: 'Expert panel curation',
      note: 'Hereditary Cardiovascular Disease GCEP, August 9, 2023: Definitive, semidominant (from Moderate). 73 probands, 17 publications, 25 variants; 5 case-control analyses, only Allouba 2023 Egyptian arm scored (non-truncating P = 0.017); Walsh 2017 non-truncating OR 1.28 (0.63–2.60), truncating OR 3.82 (1.14–12.7) against 60,647 reference samples; loss-of-function mechanism; heterozygotes intermediate, homozygotes more severe or earlier.'
    },
    csrp3ClingenDcm: {
      title: 'CSRP3 and dilated cardiomyopathy 1M: gene-disease validity curation',
      label: 'ClinGen · CSRP3 DCM, Limited',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_beaafc90-20ef-4c81-ad8f-cfcf69d269ca-2026-03-04T170000.000Z',
      type: 'Expert panel curation',
      note: 'DCM GCEP: Limited (2020; re-evaluated May 30, 2025; listed March 2026). At least 4 missense variants; two case-control studies without enrichment (Walsh 2017 OR 1.3, 0.48–3.52; Mazzarotto 2020 OR 1); more evidence needed.'
    },
    csrp3Salazar: {
      title: 'The p.(Cys150Tyr) variant in CSRP3 is associated with late-onset hypertrophic cardiomyopathy in heterozygous individuals',
      label: 'Salazar-Mendiguchía et al. · Eur J Med Genet 2020',
      url: 'https://doi.org/10.1016/j.ejmg.2020.104079',
      type: 'Cohort and family study',
      note: 'Abstract read. 11 of 6,456 HCM probands carried p.Cys150Tyr (10 heterozygous, 1 homozygous); 17 relatives carried it; mean age at diagnosis 55 ± 13 years; wall thickness 18 ± 3 mm; no adverse events over 11 ± 8 years; homozygote more severe.'
    },
    csrp3Janin: {
      title: 'First identification of homozygous truncating CSRP3 variants in two unrelated cases with hypertrophic cardiomyopathy',
      label: 'Janin et al. · Gene 2018',
      url: 'https://doi.org/10.1016/j.gene.2018.07.036',
      type: 'Case series and literature review',
      note: 'Abstract read. Homozygous truncating variants in 2 of 542 HCM probands; of previously reported heterozygous variants only p.Cys58Gly met likely pathogenic criteria; authors suggest recessive inheritance.'
    },
    csrp3Lipari: {
      title: 'Identification of a variant hotspot in MYBPC3 and of a novel CSRP3 autosomal recessive alteration in a cohort of Polish patients with hypertrophic cardiomyopathy',
      label: 'Lipari et al. · Pol Arch Intern Med 2020',
      url: 'https://doi.org/10.20452/pamw.15130',
      type: 'Cohort sequencing study',
      note: 'Abstract read. Homozygous p.Arg122Ter in one HCM patient, bringing reported human CSRP3 knockout HCM cases to 3.'
    },
    csrp3Topriceanu: {
      title: 'Meta-analysis of penetrance and systematic review on transition to disease in genetic hypertrophic cardiomyopathy',
      label: 'Topriceanu et al. · Circulation 2024',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.123.065987',
      type: 'Systematic review and meta-analysis',
      note: 'Results read through the PMC open-access text (PMC10775968); Table 2 values not extracted. Penetrance 57% (95% CI 52–63%) in nonproband cascade-screened relatives, pooled across sarcomere and sarcomere-related genes including CSRP3, versus about 11% in incidentally identified carriers; CSRP3 about 38% with fewer than 50 carriers.'
    },
    csrp3GeneReviewsHcm: {
      title: 'Nonsyndromic hypertrophic cardiomyopathy overview',
      label: 'GeneReviews · HCM overview',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1768/',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC (PMID 20301725); full text behind an NCBI bot check and not read.'
    }
  }
};
