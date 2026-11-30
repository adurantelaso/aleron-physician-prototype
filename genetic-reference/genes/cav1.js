// CAV1 record for the Aleron reference (Invitae test 16001). Heterozygous page for heritable PAH.
// CAV1 also causes recessive congenital generalized lipodystrophy type 3 (CGL3), covered in
// "If both copies are affected". PAH and CGL3 are caused by different variant types, so the
// plan opens by confirming which one the report describes.
// Data are sparse: about 10 reported PAH probands; no penetrance or sex-specific estimate exists.
export default {
  symbol: 'CAV1',
  genotype: 'Heterozygous',
  meta: {
    full: 'caveolin 1',
    sub: 'Heritable pulmonary arterial hypertension',
    tags: 'heritable pulmonary arterial hypertension HPAH PAH idiopathic pulmonary hypertension CAV1 caveolin lungs right heart failure echocardiography NT-proBNP congenital generalized lipodystrophy type 3 CGL3 Berardinelli-Seip partial lipodystrophy triglycerides diabetes amyotrophic lateral sclerosis autosomal dominant autosomal recessive'
  },
  summary: 'Heritable pulmonary arterial hypertension (PAH), sometimes in early childhood; only about 10 affected families or individuals are reported, so penetrance is unknown. Screening follows guidance for all PAH-causing variants, which rests on BMPR2 data.',
  table: {
    caption: 'Pulmonary arterial hypertension risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'penetrance', label: 'Penetrance (%)' },
      { key: 'age', label: 'Age at diagnosis in reported cases (years)' }
    ],
    rows: [
      {
        id: 'pah',
        name: 'Pulmonary arterial hypertension',
        women: { penetrance: 'Not established', age: '1–67 years' },
        men: { penetrance: 'Not established', age: '1–67 years' }
      },
      {
        id: 'lipodystrophy',
        name: 'Partial lipodystrophy',
        women: { penetrance: 'Not established', age: 'Not established', preliminary: true },
        men: { penetrance: 'Not established', age: 'Not established', preliminary: true }
      }
    ],
    note: 'Age range across 9 published PAH probands and their relatives, sexes pooled; not an expected age. BMPR2 figures do not transfer. † Limited association.'
  },
  riskDetails: {
    notes: [
      'Case reports and small families only: 9 probands, segregation scored 0. Unaffected carriers show penetrance is incomplete.'
    ],
    sections: [
      {
        title: 'Pulmonary arterial hypertension',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: First family (frameshift c.474delA): 9 relatives carried the variant, 5 with PAH; a sixth affected child, who died at 4 years, was not tested. Diagnoses at 4, 4, 9.5, 36, 41, and 67 years (4 women, 2 men). De novo frameshift c.473delC: PAH at 15 months; this child also carried p.Val155Ile, inherited from an unaffected father and not scored as causal. Other probands at 5, 29, 33, and 45 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: First family (frameshift c.474delA): 9 relatives carried the variant, 5 with PAH; a sixth affected child, who died at 4 years, was not tested. Diagnoses at 4, 4, 9.5, 36, 41, and 67 years (4 women, 2 men). De novo frameshift c.473delC: PAH at 15 months; this child also carried p.Val155Ile, inherited from an unaffected father and not scored as causal. Other probands at 5, 29, 33, and 45 years.'
          },
          {
            label: 'Frequency',
            text: '1 of 260 unrelated idiopathic or heritable PAH patients without BMPR2 variants (about 0.4%); not a population estimate.'
          },
          { label: 'Comparison', text: 'No comparison with non-carriers, survival data, or screening cohort.' }
        ],
        sources: [ 'cav1Austin', 'cav1ClinGenPah', 'cav1Welch' ]
      },
      {
        title: 'Partial lipodystrophy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: ClinGen: Limited (2025). One heterozygous C-terminal frameshift, p.(Phe160Ter), reported with both PAH and severe neonatal progeroid lipodystrophy. ESC/ERS lists loss of subcutaneous fat as a possible feature of CAV1 PAH.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: ClinGen: Limited (2025). One heterozygous C-terminal frameshift, p.(Phe160Ter), reported with both PAH and severe neonatal progeroid lipodystrophy. ESC/ERS lists loss of subcutaneous fat as a possible feature of CAV1 PAH.'
          }
        ],
        sources: [ 'cav1ClinGenFpld', 'cav1ClinGenPah', 'cav1Esc' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant type, screen yearly here, refer abnormal results.',
      summary: 'A pulmonary hypertension (PH) centre makes diagnostic and treatment decisions.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'PAH and recessive lipodystrophy come from different CAV1 variants.',
          actions: [
            [
              'At result',
              'Ask the laboratory whether the variant was classified for PAH (dominant) or recessive lipodystrophy. PAH variants are mainly C-terminal frameshifts and missense, likely dominant-negative; known CGL3 alleles are early truncating, such as p.Glu38* and p.His79Glnfs*3.',
              [ 'cav1ClinGenPah', 'cav1Welch', 'cav1Patni' ]
            ],
            [
              'Recessive lipodystrophy allele only',
              'CGL3 carrier. In one kindred, 9 heterozygous p.His79Glnfs*3 relatives had no lipodystrophy, metabolic abnormality, or reported PAH. PAH risk from an early truncating allele is not established (PAH variants act dominant-negatively). Decide on PAH screening with clinical genetics.',
              [ 'cav1Patni', 'cav1Kim', 'cav1ClinGenPah', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Screen yearly for PAH',
          decision: 'Compare each result with the last.',
          actions: [
            [
              'At result, then every review',
              'Ask about breathlessness on progressively lighter exertion, fatigue, chest pain, palpitations, exertional light-headedness or fainting, and ankle swelling; record WHO functional class. Teach the patient these symptoms.',
              [ 'cav1Esc', 'cav1Consensus' ]
            ],
            [
              'At result, then every year',
              'Echocardiogram with peak tricuspid regurgitation velocity (m/s), NT-proBNP (pg/mL), 12-lead ECG, and pulmonary function tests with DLCO (% predicted). ESC/ERS 2022: counselling and annual multimodal screening for carriers of a PAH-causing variant (class I, level B).',
              [ 'cav1Esc', 'cav1Consensus', 'cav1Delphi' ]
            ],
            [
              'At result',
              'Examine for loss of subcutaneous fat and check fasting triglycerides (mg/dL). If fat loss or high triglycerides are found, refer to endocrinology, which may measure leptin; a leptin level alone does not diagnose lipodystrophy.',
              [ 'cav1Esc', 'cav1Brown' ]
            ],
            [
              'Every review',
              'A normal echocardiogram and NT-proBNP do not exclude early PAH: in a BMPR2 screening cohort, both mild cases found by baseline catheterization had normal echocardiograms; ECG, DLCO, and exercise testing add sensitivity.',
              [ 'cav1Delphi', 'cav1Esc' ]
            ]
          ]
        },
        {
          title: 'Record drug and exposure cautions',
          decision: 'Extrapolated from general PAH guidance; chart-alert every prescriber.',
          actions: [
            [
              'Weight-loss drug or appetite suppressant',
              'Avoid. Aminorex, fenfluramine, dexfenfluramine, and benfluorex have a definite PAH association.',
              [ 'cav1Esc' ]
            ],
            [
              'Stimulants',
              'Advise against methamphetamine (definite) and cocaine and amphetamines (possible).',
              [ 'cav1Esc' ]
            ],
            [
              'Cancer or antiviral treatment',
              'Tell the treating team: dasatinib, carfilzomib, and mitomycin C are definitely associated with PAH (7th World Symposium 2024); bosutinib, ponatinib, interferon alfa and beta, and sofosbuvir possibly.',
              [ 'cav1WsphClass', 'cav1Esc' ]
            ]
          ]
        },
        {
          title: 'Refer to a PH centre',
          decision: 'The centre decides on right heart catheterization, exercise testing, and treatment.',
          actions: [
            [
              'At result',
              'Refer once to agree who runs which part of yearly screening; the 2023 consensus places the full annual assessment with a PH expert.',
              [ 'cav1Consensus' ]
            ],
            [
              'Peak tricuspid regurgitation velocity above 2.8 m/s, other echocardiographic signs of PH, or rising NT-proBNP',
              'Refer. Intermediate or high echocardiographic probability goes on to further testing, including right heart catheterization when it would change management.',
              [ 'cav1Esc' ]
            ],
            [
              'Rapidly worsening symptoms, fainting on mild exertion, or right heart failure',
              'Immediate assessment at a hospital or PH centre.',
              [ 'cav1Esc' ]
            ]
          ]
        },
        {
          title: 'Arrange counselling and family testing',
          decision: '50% transmission; 4 of 7 in the first report were diagnosed before age 10 years.',
          actions: [
            [
              'At result',
              'Genetic counselling with PAH experience: penetrance, at-risk relatives, reproduction, psychological effects.',
              [ 'cav1Esc', 'cav1Wsph' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer familial variant testing. Noncarriers have population risk; carriers follow this plan.',
              [ 'cav1Esc', 'cav1Consensus' ]
            ],
            [
              'Children of a carrier',
              'Decide testing and screening with clinical genetics and pediatric PH, given early-onset cases. No pediatric schedule exists; weigh predictive testing of minors carefully.',
              [ 'cav1Austin', 'cav1Consensus' ]
            ],
            [
              'Planning pregnancy',
              'Preconception genetic counselling; tell the PH centre. Pregnancy is a debated trigger for PAH onset in carriers; no CAV1 data.',
              [ 'cav1Esc', 'cav1Consensus' ]
            ],
            [
              'Partner also carries a CAV1 variant',
              'Refer to genetics: two affected copies can cause congenital generalized lipodystrophy.',
              [ 'cav1ClinGenCgl3', 'cav1Kim' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant type, screen yearly here, refer abnormal results.',
      summary: 'A pulmonary hypertension (PH) centre makes diagnostic and treatment decisions.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'PAH and recessive lipodystrophy come from different CAV1 variants.',
          actions: [
            [
              'At result',
              'Ask the laboratory whether the variant was classified for PAH (dominant) or recessive lipodystrophy. PAH variants are mainly C-terminal frameshifts and missense, likely dominant-negative; known CGL3 alleles are early truncating, such as p.Glu38* and p.His79Glnfs*3.',
              [ 'cav1ClinGenPah', 'cav1Welch', 'cav1Patni' ]
            ],
            [
              'Recessive lipodystrophy allele only',
              'CGL3 carrier. In one kindred, 9 heterozygous p.His79Glnfs*3 relatives had no lipodystrophy, metabolic abnormality, or reported PAH. PAH risk from an early truncating allele is not established (PAH variants act dominant-negatively). Decide on PAH screening with clinical genetics.',
              [ 'cav1Patni', 'cav1Kim', 'cav1ClinGenPah', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Screen yearly for PAH',
          decision: 'Compare each result with the last.',
          actions: [
            [
              'At result, then every review',
              'Ask about breathlessness on progressively lighter exertion, fatigue, chest pain, palpitations, exertional light-headedness or fainting, and ankle swelling; record WHO functional class. Teach the patient these symptoms.',
              [ 'cav1Esc', 'cav1Consensus' ]
            ],
            [
              'At result, then every year',
              'Echocardiogram with peak tricuspid regurgitation velocity (m/s), NT-proBNP (pg/mL), 12-lead ECG, and pulmonary function tests with DLCO (% predicted). ESC/ERS 2022: counselling and annual multimodal screening for carriers of a PAH-causing variant (class I, level B).',
              [ 'cav1Esc', 'cav1Consensus', 'cav1Delphi' ]
            ],
            [
              'At result',
              'Examine for loss of subcutaneous fat and check fasting triglycerides (mg/dL). If fat loss or high triglycerides are found, refer to endocrinology, which may measure leptin; a leptin level alone does not diagnose lipodystrophy.',
              [ 'cav1Esc', 'cav1Brown' ]
            ],
            [
              'Every review',
              'A normal echocardiogram and NT-proBNP do not exclude early PAH: in a BMPR2 screening cohort, both mild cases found by baseline catheterization had normal echocardiograms; ECG, DLCO, and exercise testing add sensitivity.',
              [ 'cav1Delphi', 'cav1Esc' ]
            ]
          ]
        },
        {
          title: 'Record drug and exposure cautions',
          decision: 'Extrapolated from general PAH guidance; chart-alert every prescriber.',
          actions: [
            [
              'Weight-loss drug or appetite suppressant',
              'Avoid. Aminorex, fenfluramine, dexfenfluramine, and benfluorex have a definite PAH association.',
              [ 'cav1Esc' ]
            ],
            [
              'Stimulants',
              'Advise against methamphetamine (definite) and cocaine and amphetamines (possible).',
              [ 'cav1Esc' ]
            ],
            [
              'Cancer or antiviral treatment',
              'Tell the treating team: dasatinib, carfilzomib, and mitomycin C are definitely associated with PAH (7th World Symposium 2024); bosutinib, ponatinib, interferon alfa and beta, and sofosbuvir possibly.',
              [ 'cav1WsphClass', 'cav1Esc' ]
            ]
          ]
        },
        {
          title: 'Refer to a PH centre',
          decision: 'The centre decides on right heart catheterization, exercise testing, and treatment.',
          actions: [
            [
              'At result',
              'Refer once to agree who runs which part of yearly screening; the 2023 consensus places the full annual assessment with a PH expert.',
              [ 'cav1Consensus' ]
            ],
            [
              'Peak tricuspid regurgitation velocity above 2.8 m/s, other echocardiographic signs of PH, or rising NT-proBNP',
              'Refer. Intermediate or high echocardiographic probability goes on to further testing, including right heart catheterization when it would change management.',
              [ 'cav1Esc' ]
            ],
            [
              'Rapidly worsening symptoms, fainting on mild exertion, or right heart failure',
              'Immediate assessment at a hospital or PH centre.',
              [ 'cav1Esc' ]
            ]
          ]
        },
        {
          title: 'Arrange counselling and family testing',
          decision: '50% transmission; 4 of 7 in the first report were diagnosed before age 10 years.',
          actions: [
            [
              'At result',
              'Genetic counselling with PAH experience: penetrance, at-risk relatives, reproduction, psychological effects.',
              [ 'cav1Esc', 'cav1Wsph' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer familial variant testing. Noncarriers have population risk; carriers follow this plan.',
              [ 'cav1Esc', 'cav1Consensus' ]
            ],
            [
              'Children of a carrier',
              'Decide testing and screening with clinical genetics and pediatric PH, given early-onset cases. No pediatric schedule exists; weigh predictive testing of minors carefully.',
              [ 'cav1Austin', 'cav1Consensus' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Preconception genetic counselling.',
              [ 'cav1Esc', 'cav1Consensus' ]
            ],
            [
              'Partner also carries a CAV1 variant',
              'Refer to genetics: two affected copies can cause congenital generalized lipodystrophy.',
              [ 'cav1ClinGenCgl3', 'cav1Kim' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No screening for the limited associations with partial lipodystrophy or amyotrophic lateral sclerosis beyond the baseline fat and triglyceride check.',
    sources: [ 'cav1ClinGenFpld', 'cav1ClinGenAls' ]
  },
  otherGuidance: null,
  closingNote: 'If PAH is diagnosed, the PH centre owns treatment; keep family testing and drug cautions going here.',
  details: [
    {
      title: 'Severity',
      text: 'Within one family, from death at 4 years to diagnosis at 67 years with survival to 71 years. Not compared with BMPR2 carriers or non-carriers.',
      sources: [ 'cav1Austin' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: PAH Definitive (2025), genetic evidence 6 of 12 points, maximum experimental score; likely dominant-negative. Recessive CGL3 Definitive (2025); dominant lipodystrophy Limited (2025); amyotrophic lateral sclerosis Limited (2023).',
      sources: [ 'cav1ClinGenPah', 'cav1Welch', 'cav1ClinGenCgl3', 'cav1ClinGenFpld', 'cav1ClinGenAls' ]
    },
    {
      title: 'Treatment if PAH develops',
      text: 'Right heart catheterization at a PH centre, then risk-based therapy. No CAV1-specific treatment evidence.',
      sources: [ 'cav1Esc' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance on this page. Congenital generalized lipodystrophy type 3; this plan does not apply. 5 patients from 2 families: near-total absence of body fat from infancy, short stature, severe insulin resistance, hypertriglyceridemia, fatty liver, diabetes (at 13 years in the first patient), and in some achalasia and low bone density; no PAH reported. Refer to a lipodystrophy endocrinologist. Generalized lipodystrophy: triglycerides and blood pressure at least yearly (class I); liver ultrasound at diagnosis; yearly diabetes screening, liver enzymes, urine protein, ECG, and echocardiogram; metreleptin with diet first-line for metabolic complications (class I, level B). Siblings: 25% chance.',
    sources: [ 'cav1ClinGenCgl3', 'cav1Kim', 'cav1Patni', 'cav1Brown' ]
  },
  notes: [
    'The screening plan applies the 2022 ESC/ERS recommendation for all carriers of PAH-causing variants (class I, level B), read in full from the European Heart Journal version. The supporting data come almost entirely from BMPR2 carriers; no CAV1 screening study exists.',
    'Read in full or in their main text: ClinGen curations, the 2024 World Symposium genetics task force paper, the 2023 consensus statement, and Austin et al. 2012. Read as abstracts or summaries: Kim et al. 2008, and the Karhan et al. 2021 kindred through a published commentary. The GeneReviews heritable PAH overview was not read beyond its abstract because NCBI Bookshelf showed a bot check.',
    'Penetrance, sex-specific risk, and age-specific risk are not established. This page assumes a pathogenic or likely pathogenic CAV1 variant; a variant of uncertain significance does not start this pathway.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'cav1Esc', 'cav1Consensus', 'cav1Wsph', 'cav1Austin', 'cav1Kim' ],
  sources: {
    cav1Esc: {
      title: '2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension',
      label: 'ESC/ERS · Pulmonary hypertension 2022',
      url: 'https://academic.oup.com/eurheartj/article/43/38/3618/6673929',
      type: 'European professional guideline',
      note: 'Counselling and annual screening for carriers of PAH-causing variants (class I, level B); multimodal screening; echocardiographic probability; warning signs; drugs and toxins (Table 7); Table 13 lists CAV1 with lipodystrophy, subcutaneous fat loss, and fasting triglyceride and leptin checks; a negative familial test returns general-population risk. Read in full.'
    },
    cav1Austin: {
      title: 'Whole exome sequencing to identify a novel gene (caveolin-1) associated with human pulmonary arterial hypertension',
      label: 'Austin et al. · Circ Cardiovasc Genet 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3380156/',
      type: 'Family and cohort sequencing study',
      note: 'Family with c.474delA: 9 genotyped carriers, 5 with PAH; a sixth affected child (IV-3, died at 4 years) had no sample (Table 1); diagnoses at 4–67 years; de novo c.473delC in a child diagnosed at 15 months; 1 of 260 unrelated patients without BMPR2 variants.'
    },
    cav1ClinGenPah: {
      title: 'Gene-disease validity: CAV1 and pulmonary arterial hypertension',
      label: 'ClinGen · PAH 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_1f4c3d64-7993-4196-a002-6cc9904a4360-2025-07-30T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant (Pulmonary Hypertension GCEP, July 2025). About 9 probands in 5 publications, genetic points 6.00, segregation 0, dominant-negative mechanism; lipodystrophy variants differ from PAH variants except one C-terminal frameshift with both.'
    },
    cav1ClinGenCgl3: {
      title: 'Gene-disease validity: CAV1 and congenital generalized lipodystrophy type 3',
      label: 'ClinGen · CGL3 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_8c3e1365-0b20-43c6-87a5-3c15951a2acf-2025-06-11T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal recessive (Monogenic Diabetes GCEP, June 2025). Classification read from the ClinGen gene page.'
    },
    cav1ClinGenFpld: {
      title: 'Gene-disease validity: CAV1 and lipodystrophy',
      label: 'ClinGen · Lipodystrophy 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_7278df5e-7003-4ff8-bcb6-f043cf2fcb60-2025-07-16T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Limited, autosomal dominant (Monogenic Diabetes GCEP, July 2025). Classification read from the ClinGen gene page.'
    },
    cav1ClinGenAls: {
      title: 'Gene-disease validity: CAV1 and amyotrophic lateral sclerosis',
      label: 'ClinGen · ALS 2023',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_cab41529-d295-466c-8821-75a16bb12c38-2023-12-21T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Limited, autosomal dominant (ALS Spectrum Disorders GCEP, December 2023). Classification read from the ClinGen gene page.'
    },
    cav1Welch: {
      title: 'Defining the clinical validity of genes reported to cause pulmonary arterial hypertension',
      label: 'Welch et al. (ClinGen) · Genet Med 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10766870/',
      type: 'Gene-disease validity curation',
      note: 'CAV1 Definitive, autosomal dominant, dominant negative, incomplete penetrance in the first family; lipodystrophy variants differ and were curated separately.'
    },
    cav1Consensus: {
      title: 'Genetic counselling and testing in pulmonary arterial hypertension: a consensus statement on behalf of the International Consortium for Genetic Studies in PAH',
      label: 'Eichstaedt et al. · Eur Respir J 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9947314/',
      type: 'International consensus statement',
      note: 'Healthy carriers of PAH-causing variants screened ideally yearly with history, examination, ECG, lung function, NT-proBNP, and echocardiography; full assessment by a PH expert; cascade testing; caution in testing minors; pregnancy debated as a trigger. No CAV1 penetrance data.'
    },
    cav1Delphi: {
      title: 'Screening for pulmonary arterial hypertension in adults carrying a BMPR2 mutation',
      label: 'Montani et al. (DELPHI-2) · Eur Respir J 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8295506/',
      type: 'Prospective screening cohort (BMPR2)',
      note: 'Cited only for screening method: in BMPR2 carriers, the two mild PAH cases found by baseline right heart catheterization had normal echocardiography and NT-proBNP; the 3 incident cases at follow-up had abnormal echocardiograms (TRV 3.3–4.4 m/s). Supports multimodal screening.'
    },
    cav1WsphClass: {
      title: 'Definition, classification and diagnosis of pulmonary hypertension',
      label: 'Kovacs et al. (7th WSPH) · Eur Respir J 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11533989/',
      type: 'International task force report',
      note: 'Full text read via Europe PMC. Table 3: carfilzomib and mitomycin C added to definite association; dasatinib definite; bosutinib, ponatinib, interferon, and sofosbuvir possible.'
    },
    cav1Wsph: {
      title: 'Genetics and precision genomics approaches to pulmonary hypertension',
      label: 'Austin et al. (7th WSPH) · Eur Respir J 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11525347/',
      type: 'International task force report',
      note: 'CAV1 among 12 definitive PAH genes (score 12, dominant negative); genetics expertise for testing relatives and reproductive decisions.'
    },
    cav1Kim: {
      title: 'Association of a homozygous nonsense caveolin-1 mutation with Berardinelli-Seip congenital lipodystrophy',
      label: 'Kim et al. · J Clin Endocrinol Metab 2008',
      url: 'https://doi.org/10.1210/jc.2007-1328',
      type: 'Case report and gene discovery',
      note: 'Homozygous p.Glu38* in a patient from a consanguineous family: near-total absence of fat, severe insulin resistance, dyslipidemia. Abstract read.'
    },
    cav1Patni: {
      title: 'Caveolar dysfunction and lipodystrophies',
      label: 'Patni, Hegele, and Garg · Eur J Endocrinol 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9285858/',
      type: 'Commentary',
      note: 'Summarizes the 5 known CGL3 patients (Kim 2008; Karhan 2021, homozygous p.His79Glnfs*3): infantile lipodystrophy, short stature, metabolic disease, achalasia, low bone density; no lipodystrophy or metabolic abnormality in heterozygous relatives.'
    },
    cav1Brown: {
      title: 'The diagnosis and management of lipodystrophy syndromes: a multi-society practice guideline',
      label: 'Brown et al. · J Clin Endocrinol Metab 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5155679/',
      type: 'Multisociety clinical guideline',
      note: 'Diagnosis rests on history, examination, body composition, and metabolic status (I, B); no leptin level establishes or rules out lipodystrophy (IIa, C); blood pressure at least yearly (I, C); liver ultrasound at diagnosis (IIa, C); yearly diabetes, liver enzyme, and urine protein screening (IIa); triglycerides at least yearly (I); yearly ECG and echocardiogram in generalized lipodystrophy (IIa); metreleptin with diet first-line for metabolic complications of generalized lipodystrophy (I, B).'
    }
  }
};
