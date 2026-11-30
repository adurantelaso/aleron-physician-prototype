// TNNC1 record for the Aleron genetic reference (Invitae 16001 panel). Heterozygous page.
export default {
  symbol: 'TNNC1',
  meta: {
    full: 'Troponin C1, slow skeletal and cardiac type',
    sub: 'Hypertrophic and dilated cardiomyopathy',
    tags: 'Cardiomyopathy HCM DCM Hypertrophic Dilated Troponin Sarcomere Heart failure Sudden cardiac death Thin filament'
  },
  genotype: 'Heterozygous',
  summary: 'TNNC1 variants can cause hypertrophic or dilated cardiomyopathy; both links are definitive, but TNNC1 is a rare cause and has no published penetrance. Screen the heart on a schedule; treat only if a phenotype appears.',
  table: {
    caption: 'Cardiomyopathy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'pen', label: 'Penetrance (%)' }, { key: 'odds', label: 'Enrichment in patient cohorts (OR)' } ],
    rows: [
      {
        id: 'hcm',
        name: 'Hypertrophic cardiomyopathy',
        women: { pen: 'Not established', odds: 'Not established (no rare variants in 632 cases)' },
        men: { pen: 'Not established', odds: 'Not established (no rare variants in 632 cases)' }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { pen: 'Not established', odds: '33.12 (95% CI 6.45–106.78; 156 cases)' },
        men: { pen: 'Not established', odds: '33.12 (95% CI 6.45–106.78; 156 cases)' }
      }
    ],
    note: 'All rows pool both sexes. OR: frequency of rare TNNC1 variants in referred patient cohorts against reference samples; it measures enrichment in patients, not a carrier’s chance of disease, and both cohorts are small. Pooled sarcomere-gene estimates under Evidence are context only.'
  },
  riskDetails: {
    notes: [
      'TNNC1 variants were found in about 0.4% of 1,025 HCM patients and 1.2% of a DCM referral cohort (0.5% in ExAC). Sarcomere penetrance depends on ascertainment: 57% (95% CI 52–63%) in cascade-screened relatives, about 11% in incidental population carriers (other genes pooled).'
    ],
    sections: [
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: more than 21 probands, at least 11 variants (10 missense, 1 truncating), segregation in 3 families; p.Asn144Asp in 23 HCM probands with segregation to 12 affected relatives (unpublished).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: more than 21 probands, at least 11 variants (10 missense, 1 truncating), segregation in 3 families; p.Asn144Asp in 23 HCM probands with segregation to 12 affected relatives (unpublished).'
          },
          {
            label: 'Enrichment in patients',
            text: 'No rare TNNC1 variants in 632 referred HCM patients against ExAC (OR 0.00, 95% CI 0.00–10.27); the cohort is too small to exclude enrichment.'
          },
          {
            label: 'Context',
            text: 'Eight core HCM genes, excluding TNNC1: 22.5% (95% CI 17.5–28.8%) for pathogenic, 6.9% (95% CI 5.5–8.6%) for likely pathogenic variants by late adulthood (McGurk Table S15, aggregate across ages).'
          }
        ],
        sources: [ 'tnnc1ClingenHcm', 'tnnc1Landstrom', 'tnnc1McGurk', 'tnnc1Topriceanu', 'tnnc1Atlas' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: all rare TNNC1 missense variants in UK Biobank, including uncertain and benign: 5.6% (95% CI 2.9–10.7%), likely understating a pathogenic result; damaging variants described as moderately penetrant. Enriched in a familial and early-onset DCM referral cohort (1.2% versus 0.5%, P = 0.0027), not in an unselected adult cohort. Atlas: 3 of 156 referred DCM patients against ExAC, OR 33.12 (95% CI 6.45–106.78), etiological fraction 0.97; small cohort.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: all rare TNNC1 missense variants in UK Biobank, including uncertain and benign: 5.6% (95% CI 2.9–10.7%), likely understating a pathogenic result; damaging variants described as moderately penetrant. Enriched in a familial and early-onset DCM referral cohort (1.2% versus 0.5%, P = 0.0027), not in an unselected adult cohort. Atlas: 3 of 156 referred DCM patients against ExAC, OR 33.12 (95% CI 6.45–106.78), etiological fraction 0.97; small cohort.'
          },
          {
            label: 'Context',
            text: 'Relatives with any P/LP DCM variant and normal baseline screening: 11% developed DCM over median 3 years. Eleven DCM genes: 35% (95% CI 22–57%) for pathogenic, 10% (95% CI 9–13%) for likely pathogenic variants by late adulthood (McGurk Table S15, aggregate across ages).'
          }
        ],
        sources: [ 'tnnc1McGurk', 'tnnc1Mazzarotto', 'tnnc1ClingenDcm', 'tnnc1DcmFamily', 'tnnc1Atlas' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate heart screening here; refer phenotype to a cardiomyopathy center.',
      summary: 'Hand any hypertrophy, dilation, or arrhythmia to cardiology.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Reported TNNC1 cardiomyopathy variants are almost all missense.',
          actions: [
            [ 'Missense variant', 'This plan applies.', [ 'tnnc1ClingenHcm', 'tnnc1ClingenDcm' ] ],
            [
              'Nonsense, frameshift, or deletion',
              'Ask clinical genetics to review the classification; ClinGen finds no evidence that loss of one copy causes disease. Keep the baseline ECG and echocardiogram meanwhile.',
              [ 'tnnc1ClingenGene' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'Read the echocardiogram for both hypertrophy and dilation.',
          actions: [
            [
              'At result',
              '12-lead ECG and echocardiogram reporting maximal wall thickness (mm), LV end-diastolic dimension, and LVEF (%).',
              [ 'tnnc1Aha2024', 'tnnc1ClingenHcm', 'tnnc1ClingenDcm' ]
            ],
            [
              'At result',
              'Three-generation family history: cardiomyopathy, heart failure, transplant, pacemaker or defibrillator, sudden or unexplained death at 50 years or younger.',
              [ 'tnnc1Aha2024' ]
            ],
            [
              'Echocardiogram inconclusive, or relatives with DCM or arrhythmia',
              'Cardiac MRI with late gadolinium enhancement (US: class 1 when echo inconclusive; ESC 2023: consider in genotype-positive, phenotype-negative relatives, class IIa).',
              [ 'tnnc1Aha2024', 'tnnc1EscComment', 'tnnc1DcmFamily' ]
            ],
            [
              'Palpitations, syncope, exertional breathlessness, or chest pain',
              'Repeat ECG and echocardiogram, arrange ambulatory monitoring, and refer to cardiology.',
              [ 'tnnc1Aha2024' ]
            ]
          ]
        },
        {
          title: 'Repeat screening while normal',
          decision: 'Record the next due date; a normal study does not end follow-up.',
          actions: [
            [
              'Adults with normal ECG and echocardiogram',
              'Clinical assessment, ECG, and imaging every 3–5 years, sooner with symptoms (AHA/ACC 2024, class 1). ESC 2023: every 1–3 years before age 60 years, then every 3–5 years.',
              [ 'tnnc1Aha2024', 'tnnc1Esc2023' ]
            ],
            [
              'Family history of DCM, sudden death, or early onset',
              'Yearly review under 40 years, with ECG or structural abnormalities, with sudden death or severe heart failure in the family, or within 5 years of a relative’s age at presentation; otherwise every 3 years (ESC 2025 consensus).',
              [ 'tnnc1DcmFamily' ]
            ],
            [
              'Age 50 years and older with normal studies',
              'Continue screening; carriers of a P/LP variant stay under long-term follow-up (ESC 2023; ESC HFA 2025 consensus). Stopping at 50 years applies only to relatives in families without a P/LP variant.',
              [ 'tnnc1Esc2023', 'tnnc1EscComment', 'tnnc1DcmFamily' ]
            ],
            [ 'Alcohol', 'Advise against excess alcohol (ESC HFA 2025 consensus).', [ 'tnnc1DcmFamily' ] ],
            [
              'Exercise',
              'Competitive sport of any intensity is reasonable while the heart is normal (class 2a). Monitoring or exercise testing every 1–2 years only for high-risk family history or precompetitive screening. ESC exercise restriction does not cover TNNC1.',
              [ 'tnnc1Aha2024', 'tnnc1DcmFamily' ]
            ],
            [
              'No phenotype',
              'No defibrillator, preventive heart-failure therapy, or calcium-channel blocker.',
              [ 'tnnc1Aha2024', 'tnnc1Esc2023' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and treatment',
          decision: 'Carry the cardiology plan forward here.',
          actions: [
            [
              'At result',
              'Refer to inherited cardiomyopathy cardiology and genetic counseling. Ask which condition the variant was classified for, and request periodic reclassification (class 1).',
              [ 'tnnc1Aha2024', 'tnnc1Hrs2022' ]
            ],
            [
              'Hypertrophy found (HCM)',
              'Sudden-death risk at diagnosis and every 1–2 years: prior arrest or sustained ventricular arrhythmia, unexplained syncope, HCM sudden death in a close relative aged 50 years or younger, wall thickness 30 mm or more, LVEF below 50%, apical aneurysm, nonsustained VT on 24–48-hour monitoring; MRI scar of 15% or more of LV mass when uncertain. From 16 years, a 5-year risk estimate can inform the defibrillator decision (class 2a).',
              [ 'tnnc1Aha2024' ]
            ],
            [
              'HCM follow-up',
              'ECG, echocardiogram, and 24–48-hour monitoring every 1–2 years. Anticoagulate atrial fibrillation regardless of CHA2DS2-VASc (class 1). Mild to moderate recreational exercise (class 1).',
              [ 'tnnc1Aha2024' ]
            ],
            [
              'LV dilation or reduced LVEF (DCM)',
              'Refer to heart failure cardiology for guideline-directed therapy and defibrillator evaluation; TNNC1 is not an ESC high-risk genotype for a defibrillator above LVEF 35%.',
              [ 'tnnc1EscComment', 'tnnc1DcmFamily' ]
            ]
          ]
        },
        {
          title: 'Test relatives and plan pregnancy',
          decision: 'Each child has a 50% chance; start with first-degree relatives.',
          actions: [
            [
              'Parents, siblings, and children',
              'Familial-variant testing with counseling, plus ECG and echocardiogram (class 1). Negative relatives stop routine screening unless the variant is downgraded.',
              [ 'tnnc1Aha2024', 'tnnc1Hrs2022' ]
            ],
            [
              'Children who carry the variant',
              'ECG and echocardiogram every 1–2 years through adolescence; pediatric cardiology sets the start.',
              [ 'tnnc1Aha2024' ]
            ],
            [
              'Planning pregnancy',
              'Preconception genetic counseling, including prenatal and preimplantation options (class 1). Offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025). Stable HCM: pregnancy generally safe with coordinated care (class 2a). Without phenotype, consider cardiac evaluation in pregnancy and postpartum; DCM has developed in pregnancy in some carriers.',
              [ 'tnnc1Aha2024', 'tnnc1DcmFamily', 'tnnc1EscPregnancy' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate heart screening here; refer phenotype to a cardiomyopathy center.',
      summary: 'Hand any hypertrophy, dilation, or arrhythmia to cardiology.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Reported TNNC1 cardiomyopathy variants are almost all missense.',
          actions: [
            [ 'Missense variant', 'This plan applies.', [ 'tnnc1ClingenHcm', 'tnnc1ClingenDcm' ] ],
            [
              'Nonsense, frameshift, or deletion',
              'Ask clinical genetics to review the classification; ClinGen finds no evidence that loss of one copy causes disease. Keep the baseline ECG and echocardiogram meanwhile.',
              [ 'tnnc1ClingenGene' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'Read the echocardiogram for both hypertrophy and dilation.',
          actions: [
            [
              'At result',
              '12-lead ECG and echocardiogram reporting maximal wall thickness (mm), LV end-diastolic dimension, and LVEF (%).',
              [ 'tnnc1Aha2024', 'tnnc1ClingenHcm', 'tnnc1ClingenDcm' ]
            ],
            [
              'At result',
              'Three-generation family history: cardiomyopathy, heart failure, transplant, pacemaker or defibrillator, sudden or unexplained death at 50 years or younger.',
              [ 'tnnc1Aha2024' ]
            ],
            [
              'Echocardiogram inconclusive, or relatives with DCM or arrhythmia',
              'Cardiac MRI with late gadolinium enhancement (US: class 1 when echo inconclusive; ESC 2023: consider in genotype-positive, phenotype-negative relatives, class IIa).',
              [ 'tnnc1Aha2024', 'tnnc1EscComment', 'tnnc1DcmFamily' ]
            ],
            [
              'Palpitations, syncope, exertional breathlessness, or chest pain',
              'Repeat ECG and echocardiogram, arrange ambulatory monitoring, and refer to cardiology.',
              [ 'tnnc1Aha2024' ]
            ]
          ]
        },
        {
          title: 'Repeat screening while normal',
          decision: 'Record the next due date; a normal study does not end follow-up.',
          actions: [
            [
              'Adults with normal ECG and echocardiogram',
              'Clinical assessment, ECG, and imaging every 3–5 years, sooner with symptoms (AHA/ACC 2024, class 1). ESC 2023: every 1–3 years before age 60 years, then every 3–5 years.',
              [ 'tnnc1Aha2024', 'tnnc1Esc2023' ]
            ],
            [
              'Family history of DCM, sudden death, or early onset',
              'Yearly review under 40 years, with ECG or structural abnormalities, with sudden death or severe heart failure in the family, or within 5 years of a relative’s age at presentation; otherwise every 3 years (ESC 2025 consensus).',
              [ 'tnnc1DcmFamily' ]
            ],
            [
              'Age 50 years and older with normal studies',
              'Continue screening; carriers of a P/LP variant stay under long-term follow-up (ESC 2023; ESC HFA 2025 consensus). Stopping at 50 years applies only to relatives in families without a P/LP variant.',
              [ 'tnnc1Esc2023', 'tnnc1EscComment', 'tnnc1DcmFamily' ]
            ],
            [ 'Alcohol', 'Advise against excess alcohol (ESC HFA 2025 consensus).', [ 'tnnc1DcmFamily' ] ],
            [
              'Exercise',
              'Competitive sport of any intensity is reasonable while the heart is normal (class 2a). Monitoring or exercise testing every 1–2 years only for high-risk family history or precompetitive screening. ESC exercise restriction does not cover TNNC1.',
              [ 'tnnc1Aha2024', 'tnnc1DcmFamily' ]
            ],
            [
              'No phenotype',
              'No defibrillator, preventive heart-failure therapy, or calcium-channel blocker.',
              [ 'tnnc1Aha2024', 'tnnc1Esc2023' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and treatment',
          decision: 'Carry the cardiology plan forward here.',
          actions: [
            [
              'At result',
              'Refer to inherited cardiomyopathy cardiology and genetic counseling. Ask which condition the variant was classified for, and request periodic reclassification (class 1).',
              [ 'tnnc1Aha2024', 'tnnc1Hrs2022' ]
            ],
            [
              'Hypertrophy found (HCM)',
              'Sudden-death risk at diagnosis and every 1–2 years: prior arrest or sustained ventricular arrhythmia, unexplained syncope, HCM sudden death in a close relative aged 50 years or younger, wall thickness 30 mm or more, LVEF below 50%, apical aneurysm, nonsustained VT on 24–48-hour monitoring; MRI scar of 15% or more of LV mass when uncertain. From 16 years, a 5-year risk estimate can inform the defibrillator decision (class 2a).',
              [ 'tnnc1Aha2024' ]
            ],
            [
              'HCM follow-up',
              'ECG, echocardiogram, and 24–48-hour monitoring every 1–2 years. Anticoagulate atrial fibrillation regardless of CHA2DS2-VASc (class 1). Mild to moderate recreational exercise (class 1).',
              [ 'tnnc1Aha2024' ]
            ],
            [
              'LV dilation or reduced LVEF (DCM)',
              'Refer to heart failure cardiology for guideline-directed therapy and defibrillator evaluation; TNNC1 is not an ESC high-risk genotype for a defibrillator above LVEF 35%.',
              [ 'tnnc1EscComment', 'tnnc1DcmFamily' ]
            ]
          ]
        },
        {
          title: 'Test relatives and plan pregnancy',
          decision: 'Each child has a 50% chance; start with first-degree relatives.',
          actions: [
            [
              'Parents, siblings, and children',
              'Familial-variant testing with counseling, plus ECG and echocardiogram (class 1). Negative relatives stop routine screening unless the variant is downgraded.',
              [ 'tnnc1Aha2024', 'tnnc1Hrs2022' ]
            ],
            [
              'Children who carry the variant',
              'ECG and echocardiogram every 1–2 years through adolescence; pediatric cardiology sets the start.',
              [ 'tnnc1Aha2024' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Preconception genetic counseling, including prenatal and preimplantation options (class 1).',
              [ 'tnnc1Aha2024' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Restrictive cardiomyopathy and left ventricular noncompaction are reported but not ClinGen-curated; the surveillance echocardiogram covers them.',
    sources: [ 'tnnc1ClingenHcm' ]
  },
  otherGuidance: null,
  closingNote: 'Once cardiomyopathy is diagnosed, the cardiomyopathy team sets intervals and medication.',
  details: [
    {
      title: 'Severity',
      text: 'HCM can cause atrial fibrillation, heart failure, and sudden death. Sudden death without phenotype is rare: no arrhythmic events in 126 genotype-positive, phenotype-negative carriers, including athletes.',
      sources: [ 'tnnc1Aha2024' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for autosomal dominant HCM (upgraded from moderate, September 2023) and DCM (Definitive, re-evaluated March 2026); no relationship with ARVC. ClinGen adult actionability: strong for HCM and DCM. The 2024 US HCM guideline and 2022 HRS/EHRA consensus (moderate for HCM) predate the upgrade; carrier recommendations apply by extension.',
      sources: [ 'tnnc1ClingenHcm', 'tnnc1ClingenDcm', 'tnnc1ClingenGene', 'tnnc1Aha2024', 'tnnc1Hrs2022' ]
    },
    {
      title: 'HCM or DCM in a given family',
      text: 'Some variants raise thin-filament calcium sensitivity, as in HCM; others behave like DCM variants; p.Asp145Glu is reported with both. Relatives’ phenotype is the best guide, but screen for both.',
      sources: [ 'tnnc1ClingenDcm', 'tnnc1Landstrom' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan. Rare in DCM: two siblings with p.Asp145Glu and p.Asp132Asn, each from a healthy parent, and one patient with p.Glu59Asp and p.Asp75Tyr; insufficient for a recessive form. Refer to a cardiomyopathy center and clinical genetics, screen at least as above, and offer testing along both parental lines.',
    sources: [ 'tnnc1ClingenDcm' ]
  },
  notes: [
    'The screening schedule, sudden-death risk factors, exercise, and family guidance follow the 2024 AHA/ACC multisociety HCM guideline, read in full from a publicly posted copy of the Circulation version, with class of recommendation recorded. Its genotype-positive, phenotype-negative recommendations were written for the 8 core sarcomere genes and are applied here by extension.',
    'The 2023 ESC cardiomyopathy guideline was read in full from the publisher PDF for the family screening interval and long-term follow-up (section 6.11). ESC points on MRI in carriers, high-risk DCM genotypes, and exercise come from a Revista Española de Cardiología commentary and the 2025 ESC consensus on DCM families, which quotes the guideline. GeneReviews overviews of HCM and DCM sat behind an NCBI bot check; only their summaries were read.',
    'No TNNC1-specific penetrance exists. The pooled figures in the details describe other genes or all rare TNNC1 variants, are cumulative or point estimates in the cited cohorts, and are not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'tnnc1Aha2024',
    'tnnc1Esc2023',
    'tnnc1EscComment',
    'tnnc1DcmFamily',
    'tnnc1GeneReviewsHcm',
    'tnnc1GeneReviewsDcm'
  ],
  sources: {
    tnnc1Aha2024: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy',
      label: 'AHA/ACC · HCM guideline 2024',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Ommen et al., Circulation 2024;149:e1239. Genotype-positive, phenotype-negative: clinical assessment, ECG, and imaging every 1–2 years in children and 3–5 years in adults (1, B-NR), competitive sports reasonable (2a, B-NR), no primary-prevention ICD (3: No benefit). Cascade testing and clinical screening of first-degree relatives (1, B-NR), reclassification review (1, B-NR), reproductive counseling (1, B-NR). SCD risk factors and reassessment every 1–2 years (1, B-NR); CMR (1, B-NR); AF anticoagulation regardless of CHA2DS2-VASc (1, B-NR); exercise and pregnancy recommendations.'
    },
    tnnc1Esc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC · Cardiomyopathies 2023',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Arbelo et al., Eur Heart J 2023;44:3503. Read in part; recommendation tables are images and the page text truncates. Supports the statement that preventive heart-failure therapy has no evidence in non-affected carriers (section 6.10.2.1). Publisher PDF read October 2026, section 6.11: screening of P/LP carriers from childhood to old age, every 1–3 years before age 60 years and every 3–5 years after; termination at 50 years considered only when the index patient is the only affected member.'
    },
    tnnc1EscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · ESC 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Secondary summary of European guideline',
      note: 'CMR in genotype-positive, phenotype-negative relatives (IIa B); genetic testing (I B); family follow-up to age 50 years in sporadic disease (I B) and long term in familial disease (IIa C); ICD above LVEF 35% for high-risk genotypes (FLNC, RBM20, LMNA, PLN, DSP, TMEM43); low-to-moderate exercise (I C).'
    },
    tnnc1DcmFamily: {
      title: 'Clinical care of family members of patients with dilated cardiomyopathy: a clinical consensus statement of the ESC Heart Failure Association and others',
      label: 'ESC HFA consensus · DCM families 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12614981/',
      type: 'European clinical consensus statement',
      note: 'Verdonschot et al., Eur Heart J 2025. Read in full through Europe PMC. Baseline ECG and imaging for all first-degree relatives; yearly versus 3-yearly follow-up of genotype-positive relatives by age, findings, genotype, and family presentation (Table 5); 11% of genotype-positive relatives with normal baseline developed DCM over a median 3 years; exercise restriction only for LMNA, TMEM43, FLNC; pregnancy evaluation; high-risk arrhythmic genes.'
    },
    tnnc1Hrs2022: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'EHRA/HRS · Genetic testing consensus 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Wilde et al., Europace 2022;24:1307. Read through Europe PMC. TNNC1 among genes that may be in first-tier HCM testing (moderate evidence) and among definitive or strong DCM genes; cascade testing of first-degree relatives when a P/LP variant is found, with release of noncarriers.'
    },
    tnnc1ClingenHcm: {
      title: 'TNNC1 and hypertrophic cardiomyopathy: gene-disease validity curation',
      label: 'ClinGen · TNNC1 HCM, Definitive 2023',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_5d832673-8acb-4a02-ae34-35e0d9981b70-2023-09-13T160000.000Z',
      type: 'Expert panel curation',
      note: 'Hereditary Cardiovascular Disease GCEP, September 13, 2023: Definitive (from Moderate). More than 21 probands, at least 11 variants, segregation in 3 families; p.Asn144Asp in 23 probands; DCM, LVNC, and RCM also reported. ARVC curated separately as No Known Disease Relationship (2019).'
    },
    tnnc1ClingenDcm: {
      title: 'TNNC1 and dilated cardiomyopathy 1Z: gene-disease validity curation',
      label: 'ClinGen · TNNC1 DCM, Definitive',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_6ad71467-74c0-4a7c-932d-c5ca5747e59e-2026-03-04T170000.000Z',
      type: 'Expert panel curation',
      note: 'DCM GCEP: Definitive, evaluation date March 4, 2026 (first curated 2020). At least 15 variants, case-control enrichment, p.Gly159Asp segregation in a 5-generation family, functional and animal models; compound heterozygous reports judged insufficient for recessive DCM.'
    },
    tnnc1Landstrom: {
      title: 'Molecular and functional characterization of novel hypertrophic cardiomyopathy susceptibility mutations in TNNC1-encoded troponin C',
      label: 'Landstrom et al. · J Mol Cell Cardiol 2008',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18572189/',
      type: 'Cohort sequencing and functional study',
      note: 'Abstract read. TNNC1 variants in about 0.4% of 1,025 unrelated HCM patients; most increased calcium sensitivity of force development.'
    },
    tnnc1Mazzarotto: {
      title: 'Reevaluating the genetic contribution of monogenic dilated cardiomyopathy',
      label: 'Mazzarotto et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7004454/',
      type: 'Case-control burden study',
      note: 'Read through Europe PMC; the results table is an image. Rare nontruncating TNNC1 variants enriched in a DCM referral cohort (1.2% versus 0.5% in ExAC, P = 0.0027), not in an unselected adult cohort.'
    },
    tnnc1McGurk: {
      title: 'The penetrance of rare variants in cardiomyopathy-associated genes: a cross-sectional approach to estimating penetrance for secondary findings',
      label: 'McGurk et al. · Am J Hum Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10502871/',
      type: 'Cross-sectional penetrance study',
      note: 'Read with supplementary tables S15, S17, S18, and S19. Aggregate DCM penetrance of rare TNNC1 missense variants 5.6% (95% CI 2.9–10.7%) (Table S19); aggregate penetrance by curation (Table S15): HCM 22.5% (17.5–28.8%) pathogenic and 6.9% (5.5–8.6%) likely pathogenic across 8 HCM genes, excluding TNNC1; DCM 35.0% (21.6–56.7%) and 10.4% (8.6–12.6%). Table S15 is used across the cardiomyopathy pages; Table S17 by age 80 years gives HCM 28% and 11%.'
    },
    tnnc1Atlas: {
      title: 'Reassessment of Mendelian gene pathogenicity using 7,855 cardiomyopathy cases and 60,706 reference samples: TNNC1 in the Atlas of Cardiac Genetic Variation',
      label: 'Walsh et al. · Genet Med 2017 · Atlas',
      url: 'https://www.cardiodb.org/acgv/acgv_gene_disease.php?gene=TNNC1&icc=HCM',
      type: 'Case-reference burden analysis',
      note: 'Atlas HCM and DCM gene pages read October 2026. HCM (LMM, 632 cases): no rare TNNC1 variants, OR 0.00 (0.00–10.27). DCM (LMM, 156 cases; flagged as small): 3 variants, OR 33.12 (6.45–106.78), non-truncating 35.13, etiological fraction 0.97.'
    },
    tnnc1ClingenGene: {
      title: 'TNNC1 gene curation summary',
      label: 'ClinGen gene page · TNNC1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:11943',
      type: 'Curated gene resource',
      note: 'Read October 2026. Haploinsufficiency score 0, no evidence (10/10/2025); adult actionability Strong for DCM (08/21/2025) and HCM (03/10/2026); DCM 1Z Definitive 03/04/2026; HCM Definitive 09/13/2023.'
    },
    tnnc1EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025 (PMID 40878294); supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above.'
    },
    tnnc1Topriceanu: {
      title: 'Meta-analysis of penetrance and systematic review on transition to disease in genetic hypertrophic cardiomyopathy',
      label: 'Topriceanu et al. · Circulation 2024',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.123.065987',
      type: 'Systematic review and meta-analysis',
      note: 'Abstract read. Penetrance 57% (95% CI 52–63%) in relatives found by cascade screening versus about 11% in incidentally identified carriers; pooled across sarcomere genes; no TNNC1-specific estimate.'
    },
    tnnc1GeneReviewsHcm: {
      title: 'Nonsyndromic hypertrophic cardiomyopathy overview',
      label: 'GeneReviews · HCM overview',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1768/',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC (PMID 20301725); full text behind an NCBI bot check and not read.'
    },
    tnnc1GeneReviewsDcm: {
      title: 'Dilated cardiomyopathy overview',
      label: 'GeneReviews · DCM overview',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1309/',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC (PMID 20301486); full text behind an NCBI bot check and not read.'
    }
  }
};
