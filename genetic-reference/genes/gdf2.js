// GDF2 (BMP9) record. Heterozygous page.
// PAH is a ClinGen Definitive association; the HHT-like vascular anomaly (HHT type 5) is Moderate, reaffirmed in 2026.
// No penetrance or frequency estimate exists for any outcome, so the table carries evidence strength, not risk.
export default {
  symbol: 'GDF2',
  genotype: 'Heterozygous',
  meta: {
    full: 'growth differentiation factor 2',
    sub: 'Heritable PAH and HHT-like syndrome',
    tags: 'GDF2 BMP9 bone morphogenetic protein 9 heritable pulmonary arterial hypertension PAH HHT type 5 HHT5 hereditary hemorrhagic telangiectasia HHT-like vascular anomaly epistaxis nosebleeds telangiectasia pulmonary arteriovenous malformation PAVM echocardiography'
  },
  summary: 'GDF2 (BMP9) variants are an established cause of heritable pulmonary arterial hypertension and a probable cause of an HHT-like syndrome with nosebleeds, atypically placed telangiectases, and pulmonary AVMs. Penetrance is unknown; many heterozygous relatives have no signs.',
  table: {
    caption: 'Pulmonary hypertension and vascular findings',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Penetrance (%)' }, { key: 'clingen', label: 'ClinGen validity' } ],
    rows: [
      {
        id: 'pah',
        name: 'Pulmonary arterial hypertension',
        women: { risk: 'Not established', clingen: 'Definitive' },
        men: { risk: 'Not established', clingen: 'Definitive' }
      },
      {
        id: 'epistaxis',
        name: 'Recurrent nosebleeds',
        women: { risk: 'Not established', clingen: 'Moderate (HHT type 5)', preliminary: true },
        men: { risk: 'Not established', clingen: 'Moderate (HHT type 5)', preliminary: true }
      },
      {
        id: 'telangiectasia',
        name: 'Telangiectasia or capillary lesions',
        women: { risk: 'Not established', clingen: 'Moderate (HHT type 5)', preliminary: true },
        men: { risk: 'Not established', clingen: 'Moderate (HHT type 5)', preliminary: true }
      },
      {
        id: 'pavm',
        name: 'Pulmonary AVM',
        women: { risk: 'Not established', clingen: 'Moderate (HHT type 5)', preliminary: true },
        men: { risk: 'Not established', clingen: 'Moderate (HHT type 5)', preliminary: true }
      },
      {
        id: 'brain-liver',
        name: 'Brain or liver vascular malformation',
        women: { risk: 'Not established', clingen: 'Not established', preliminary: true },
        men: { risk: 'Not established', clingen: 'Not established', preliminary: true }
      }
    ],
    note: 'No penetrance estimate is published. All rows pool both sexes. ClinGen validity is evidence strength, not carrier risk. † Case reports and small series.'
  },
  riskDetails: {
    notes: [
      'Data come from affected cohorts and case reports; asymptomatic heterozygous parents suggest incomplete, probably low penetrance.',
      'ACVRL1, ENG, and SMAD4 explain 97% of definite HHT, so a GDF2 variant alone does not establish HHT.'
    ],
    sections: [
      {
        title: 'Pulmonary arterial hypertension',
        rows: [
          {
            label: 'Women',
            text: 'Not established. Sexes pooled: 1,038 PAH index cases versus 6,385 controls: 8 GDF2 variants (1 frameshift, 7 missense) only in cases; rare missense burden significant (adjusted p = 0.0023). 69 Asian idiopathic or heritable PAH patients: 3 carriers (1 likely pathogenic nonsense, 2 missense), younger, with worse hemodynamics and lower circulating GDF2 (135.6 versus 267.8 pg/mL) than PAH patients without BMPR2 or GDF2 variants.'
          },
          {
            label: 'Men',
            text: 'Not established. Sexes pooled: 1,038 PAH index cases versus 6,385 controls: 8 GDF2 variants (1 frameshift, 7 missense) only in cases; rare missense burden significant (adjusted p = 0.0023). 69 Asian idiopathic or heritable PAH patients: 3 carriers (1 likely pathogenic nonsense, 2 missense), younger, with worse hemodynamics and lower circulating GDF2 (135.6 versus 267.8 pg/mL) than PAH patients without BMPR2 or GDF2 variants.'
          }
        ],
        sources: [ 'gdf2Graf', 'gdf2Wang', 'gdf2ClinGen', 'gdf2Welch' ]
      },
      {
        title: 'Recurrent nosebleeds',
        rows: [
          {
            label: 'Women',
            text: 'Not established. Sexes pooled: Present in all 3 probands of the first report (from 191 people with suspected HHT and no ENG, ACVRL1, or SMAD4 variant) and the most common feature in scored cases. Pediatric HHT program: all 7 children with GDF2 variants had nosebleeds from median age 6 years (range 2–12), but only 3 had pathogenic GDF2 variants (deletions), 4 had variants of uncertain significance, and one child also had a de novo ENG deletion. A 4-proband series described earlier onset than classic HHT.'
          },
          {
            label: 'Men',
            text: 'Not established. Sexes pooled: Present in all 3 probands of the first report (from 191 people with suspected HHT and no ENG, ACVRL1, or SMAD4 variant) and the most common feature in scored cases. Pediatric HHT program: all 7 children with GDF2 variants had nosebleeds from median age 6 years (range 2–12), but only 3 had pathogenic GDF2 variants (deletions), 4 had variants of uncertain significance, and one child also had a de novo ENG deletion. A 4-proband series described earlier onset than classic HHT.'
          }
        ],
        sources: [ 'gdf2Wooderchak', 'gdf2ClinGenHht5', 'gdf2Oliver', 'gdf2Farhan' ]
      },
      {
        title: 'Telangiectasia or capillary lesions',
        rows: [
          {
            label: 'Women',
            text: 'Not established. Sexes pooled: Often on the face, upper limbs, and trunk, resembling RASA1-related capillary malformations more than classic HHT. 3 of 7 children. Two homozygous children had facial telangiectases; no GDF2 patient reported by then met the Curaçao criteria.'
          },
          {
            label: 'Men',
            text: 'Not established. Sexes pooled: Often on the face, upper limbs, and trunk, resembling RASA1-related capillary malformations more than classic HHT. 3 of 7 children. Two homozygous children had facial telangiectases; no GDF2 patient reported by then met the Curaçao criteria.'
          }
        ],
        sources: [ 'gdf2Wooderchak', 'gdf2Farhan', 'gdf2Oliver', 'gdf2Hodgson' ]
      },
      {
        title: 'Pulmonary AVM',
        rows: [
          {
            label: 'Women',
            text: 'Not established. Sexes pooled: In several scored probands and 1 of 7 children; lesions tend to be tiny and diffuse, most clearly in homozygous children.'
          },
          {
            label: 'Men',
            text: 'Not established. Sexes pooled: In several scored probands and 1 of 7 children; lesions tend to be tiny and diffuse, most clearly in homozygous children.'
          }
        ],
        sources: [ 'gdf2ClinGenHht5', 'gdf2Oliver', 'gdf2Hodgson' ]
      },
      {
        title: 'Brain or liver vascular malformation',
        rows: [
          {
            label: 'Women',
            text: 'Not established. Sexes pooled: Single cases: cerebrovascular involvement (2022), one vein of Galen malformation, a brain AVM, and hepatic findings.'
          },
          {
            label: 'Men',
            text: 'Not established. Sexes pooled: Single cases: cerebrovascular involvement (2022), one vein of Galen malformation, a brain AVM, and hepatic findings.'
          }
        ],
        sources: [ 'gdf2Farhan', 'gdf2Oliver', 'gdf2ClinGenHht5' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Screen yearly for PAH and record a vascular baseline here; refer findings.',
      summary: 'The full HHT pathway applies only when HHT features are present.',
      steps: [
        {
          title: 'Confirm variant; take vascular history',
          decision: 'Many GDF2 missense variants score weakly; confirm the classification first.',
          actions: [
            [
              'At result',
              'Confirm pathogenic or likely pathogenic with the laboratory or clinical genetics; a variant of uncertain significance does not start this pathway. Ask whether a second GDF2 variant was found; two affected copies carry a different risk (see below).',
              [ 'gdf2ClinGenHht5', 'acmg', 'gdf2Hodgson' ]
            ],
            [
              'At result',
              'Ask about nosebleeds, breathlessness, and family HHT, pulmonary hypertension, stroke, or early death. Examine lips, mouth, fingers, face, upper limbs, and trunk for telangiectases or capillary lesions.',
              [ 'gdf2Wooderchak', 'gdf2Farhan', 'gdf2HhtGuideline' ]
            ],
            [
              'At result',
              'Complete blood count and ferritin; repeat yearly if HHT features are present.',
              [ 'gdf2HhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Screen for PAH yearly',
          decision: 'PAH is the best-established outcome.',
          actions: [
            [
              'At result',
              'Counsel on PAH; its cardinal symptom is breathlessness on progressively less exertion. ESC/ERS 2022: counseling and annual screening for carriers of PAH-causing variants (class I, level B).',
              [ 'gdf2EscErsPh', 'gdf2ClinGen' ]
            ],
            [
              'At result',
              'Baseline echocardiogram with peak tricuspid regurgitation velocity, plus agitated saline contrast to screen for pulmonary AVMs. No GDF2-specific guideline covers the contrast screen; HHT guidelines recommend it for possible HHT.',
              [ 'gdf2EscErsPh', 'gdf2HhtGuideline', 'gdf2ClinGenHht5' ]
            ],
            [
              'Every year',
              'Ask about breathlessness and exercise tolerance. No guideline names the test or schedule; a yearly echocardiogram is reasonable, as for asymptomatic BMPR2 carriers.',
              [ 'gdf2EscErsPh' ]
            ],
            [
              'Prescriptions and substances',
              'Counsel against methamphetamine; flag dasatinib, fenfluramine-type anorexigens, and benfluorex (definite PAH association). No guideline addresses avoidance for GDF2.',
              [ 'gdf2EscErsPh' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist care',
          decision: 'Specialists confirm PAH and decide whether the HHT pathway applies.',
          actions: [
            [
              'Exertional breathlessness, or tricuspid regurgitation velocity above 2.8 m/s',
              'Pulmonary hypertension center for right heart catheterization and management.',
              [ 'gdf2EscErsPh' ]
            ],
            [
              'One or more HHT features: recurrent nosebleeds, typical telangiectases, visceral AVM, or relative with HHT',
              'HHT center; consider HHT with even one Curaçao criterion. If HHT is diagnosed or suspected, follow the ENG and ACVRL1 pages: brain MRI, liver screening, yearly iron labs, and pulmonary AVM rescreening every 5 years.',
              [ 'gdf2HhtGuideline', 'gdf2GeneReviews' ]
            ],
            [ 'Positive bubble study', 'Chest CT and HHT center.', [ 'gdf2HhtGuideline', 'gdf2GeneReviews' ] ],
            [
              'Pulmonary AVM confirmed',
              'Transcatheter embolization at the HHT center when indicated, then lifelong follow-up of treated and untreated pulmonary AVMs to detect growth or reperfusion (Faughnan 2020, I5).',
              [ 'gdf2HhtGuideline', 'gdf2GeneReviews' ]
            ],
            [
              'Documented pulmonary AVM, treated or untreated',
              'For life, including after embolization: antibiotic prophylaxis before dental and other procedures with bacteremia risk, extra care to keep air out of every intravenous line (air filter where available), and no scuba diving (Faughnan 2020, I4).',
              [ 'gdf2HhtGuideline', 'gdf2GeneReviews' ]
            ],
            [
              'HHT diagnosed or suspected, pulmonary AVM not yet excluded by screening',
              'Antibiotic prophylaxis before dental and other procedures with bacteremia risk until screening excludes a pulmonary AVM (expert consensus). Scuba diving only after a bubble study within the last 5 years shows no right-to-left shunt (GeneReviews).',
              [ 'gdf2Dtsch', 'gdf2GeneReviews' ]
            ],
            [
              'Recurrent nosebleeds',
              'Topical moisturizers, then oral tranexamic acid, then otolaryngology with HHT expertise.',
              [ 'gdf2HhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Pulmonary AVM with sudden headache, focal deficit, or fever with neurologic symptoms',
              'Emergency evaluation for brain abscess, embolic stroke, or hemorrhage.',
              [ 'gdf2GeneReviews' ]
            ],
            [
              'Pulmonary AVM or PAH, considering pregnancy',
              'Refer before conception: HHT center to treat pulmonary AVMs before conception, or from the second trimester if found during pregnancy; with PAH, a pulmonary hypertension center and a Pregnancy Heart Team. With PAH, pregnancy is advised against (ESC/ERS 2022); discuss effective contraception. ESC 2025: multidisciplinary counselling on the very high risk, and Pregnancy Heart Team care with a pulmonary hypertension expert from before conception through postpartum.',
              [ 'gdf2HhtGuideline', 'gdf2GeneReviews', 'gdf2EscErsPh', 'gdf2EscPregnancy' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives for the familial variant; each child has a 50% chance of inheriting it. Relatives who test negative have population PAH risk. ESC/ERS: counseling and annual screening for first-degree relatives of a heritable PAH patient.',
              [ 'gdf2EscErsPh' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Screen yearly for PAH and record a vascular baseline here; refer findings.',
      summary: 'The full HHT pathway applies only when HHT features are present.',
      steps: [
        {
          title: 'Confirm variant; take vascular history',
          decision: 'Many GDF2 missense variants score weakly; confirm the classification first.',
          actions: [
            [
              'At result',
              'Confirm pathogenic or likely pathogenic with the laboratory or clinical genetics; a variant of uncertain significance does not start this pathway. Ask whether a second GDF2 variant was found; two affected copies carry a different risk (see below).',
              [ 'gdf2ClinGenHht5', 'acmg', 'gdf2Hodgson' ]
            ],
            [
              'At result',
              'Ask about nosebleeds, breathlessness, and family HHT, pulmonary hypertension, stroke, or early death. Examine lips, mouth, fingers, face, upper limbs, and trunk for telangiectases or capillary lesions.',
              [ 'gdf2Wooderchak', 'gdf2Farhan', 'gdf2HhtGuideline' ]
            ],
            [
              'At result',
              'Complete blood count and ferritin; repeat yearly if HHT features are present.',
              [ 'gdf2HhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Screen for PAH yearly',
          decision: 'PAH is the best-established outcome.',
          actions: [
            [
              'At result',
              'Counsel on PAH; its cardinal symptom is breathlessness on progressively less exertion. ESC/ERS 2022: counseling and annual screening for carriers of PAH-causing variants (class I, level B).',
              [ 'gdf2EscErsPh', 'gdf2ClinGen' ]
            ],
            [
              'At result',
              'Baseline echocardiogram with peak tricuspid regurgitation velocity, plus agitated saline contrast to screen for pulmonary AVMs. No GDF2-specific guideline covers the contrast screen; HHT guidelines recommend it for possible HHT.',
              [ 'gdf2EscErsPh', 'gdf2HhtGuideline', 'gdf2ClinGenHht5' ]
            ],
            [
              'Every year',
              'Ask about breathlessness and exercise tolerance. No guideline names the test or schedule; a yearly echocardiogram is reasonable, as for asymptomatic BMPR2 carriers.',
              [ 'gdf2EscErsPh' ]
            ],
            [
              'Prescriptions and substances',
              'Counsel against methamphetamine; flag dasatinib, fenfluramine-type anorexigens, and benfluorex (definite PAH association). No guideline addresses avoidance for GDF2.',
              [ 'gdf2EscErsPh' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist care',
          decision: 'Specialists confirm PAH and decide whether the HHT pathway applies.',
          actions: [
            [
              'Exertional breathlessness, or tricuspid regurgitation velocity above 2.8 m/s',
              'Pulmonary hypertension center for right heart catheterization and management.',
              [ 'gdf2EscErsPh' ]
            ],
            [
              'One or more HHT features: recurrent nosebleeds, typical telangiectases, visceral AVM, or relative with HHT',
              'HHT center; consider HHT with even one Curaçao criterion. If HHT is diagnosed or suspected, follow the ENG and ACVRL1 pages: brain MRI, liver screening, yearly iron labs, and pulmonary AVM rescreening every 5 years.',
              [ 'gdf2HhtGuideline', 'gdf2GeneReviews' ]
            ],
            [ 'Positive bubble study', 'Chest CT and HHT center.', [ 'gdf2HhtGuideline', 'gdf2GeneReviews' ] ],
            [
              'Pulmonary AVM confirmed',
              'Transcatheter embolization at the HHT center when indicated, then lifelong follow-up of treated and untreated pulmonary AVMs to detect growth or reperfusion (Faughnan 2020, I5).',
              [ 'gdf2HhtGuideline', 'gdf2GeneReviews' ]
            ],
            [
              'Documented pulmonary AVM, treated or untreated',
              'For life, including after embolization: antibiotic prophylaxis before dental and other procedures with bacteremia risk, extra care to keep air out of every intravenous line (air filter where available), and no scuba diving (Faughnan 2020, I4).',
              [ 'gdf2HhtGuideline', 'gdf2GeneReviews' ]
            ],
            [
              'HHT diagnosed or suspected, pulmonary AVM not yet excluded by screening',
              'Antibiotic prophylaxis before dental and other procedures with bacteremia risk until screening excludes a pulmonary AVM (expert consensus). Scuba diving only after a bubble study within the last 5 years shows no right-to-left shunt (GeneReviews).',
              [ 'gdf2Dtsch', 'gdf2GeneReviews' ]
            ],
            [
              'Recurrent nosebleeds',
              'Topical moisturizers, then oral tranexamic acid, then otolaryngology with HHT expertise.',
              [ 'gdf2HhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Pulmonary AVM with sudden headache, focal deficit, or fever with neurologic symptoms',
              'Emergency evaluation for brain abscess, embolic stroke, or hemorrhage.',
              [ 'gdf2GeneReviews' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives for the familial variant; each child has a 50% chance of inheriting it. Relatives who test negative have population PAH risk. ESC/ERS: counseling and annual screening for first-degree relatives of a heritable PAH patient.',
              [ 'gdf2EscErsPh' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Without HHT features, brain and liver malformations have no screening; screen once the HHT pathway applies.',
    sources: [ 'gdf2HhtGuideline', 'gdf2ClinGenHht5' ]
  },
  otherGuidance: null,
  closingNote: null,
  details: [
    {
      title: 'Severity',
      text: 'PAH is the main threat. In one Asian PAH cohort, GDF2 carriers were younger at diagnosis and had worse hemodynamics than patients without BMPR2 or GDF2 variants. HHT-like features so far are mostly nosebleeds and skin lesions, with pulmonary AVMs in some.',
      sources: [ 'gdf2Wang', 'gdf2ClinGenHht5' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for PAH (2022); Moderate for HHT type 5 (2026, unchanged after reevaluation), with 3.35 of 12 genetic and 4.50 of 6 experimental points from 10 probands in 8 publications, many scored low for population frequency or few features; mouse knockouts developed AVMs on one genetic background only. Curators suggest the name GDF2-related HHT-like syndrome. Treat the HHT link as probable, not settled.',
      sources: [ 'gdf2ClinGen', 'gdf2ClinGenHht5', 'gdf2Welch' ]
    },
    {
      title: 'How it differs from classic HHT',
      text: 'Reported patients largely do not meet the Curaçao criteria, so a normal examination does not exclude GDF2-related disease and a positive one does not prove it.',
      sources: [ 'gdf2Wooderchak', 'gdf2Hodgson', 'gdf2Farhan' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Pulmonary AVMs are embolized; iron deficiency is replaced.',
      sources: [ 'gdf2EscErsPh', 'gdf2HhtGuideline' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the plan above. Two children homozygous for nonsense variants had undetectable BMP9 and BMP10, with PAH in one, pulmonary AVMs in the other, and facial telangiectases in both; one child’s heterozygous parents were asymptomatic, and a homozygous frameshift has been reported with pulmonary AVMs. A founder variant in 13 patients caused PAH without HHT features across a wide range of onset ages and severity, consistent with semi-dominant inheritance. With confirmed biallelic variants, use the plan above as a minimum: refer to pulmonary hypertension and HHT centers, screen for pulmonary AVMs, and test both parental lines.',
    sources: [ 'gdf2Hodgson', 'gdf2ClinGenHht5', 'gdf2Aldalaan' ]
  },
  notes: [
    'No guideline addresses GDF2 directly. The PAH screening rests on the 2022 ESC/ERS pulmonary hypertension guideline: its genetics section, gene table, drug table, and echocardiographic threshold were read in the European Heart Journal text, and the class I, level B row on counseling and annual screening of carriers was read only through an excerpt of the ERS summary table, because the recommendation tables are images. That recommendation names no test and its evidence comes from BMPR2 carriers, so the yearly echocardiogram is a proposal.',
    'The HHT steps apply the Second International HHT Guidelines (Faughnan 2020, read in full) and GeneReviews HHT (revision February 19, 2026, read as its summary through Europe PMC because NCBI Bookshelf showed a bot check) to a gene neither covers; prophylaxis until a pulmonary AVM is excluded follows Geisthoff 2024 (expert consensus, read in full). The one-time contrast echocardiogram in a carrier without HHT features is a proposal.',
    'The ClinGen HHT5 classification is Moderate, not Limited; it was read from the ClinGen download and curation page in October 2026. Case reports and the cohort studies were read as abstracts, apart from the PAH sequencing study. Penetrance is unknown for every outcome.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'gdf2EscErsPh', 'gdf2HhtGuideline', 'gdf2GeneReviews', 'gdf2ClinGenHht5' ],
  sources: {
    gdf2ClinGen: {
      title: 'ClinGen gene-disease validity curations: GDF2',
      label: 'ClinGen · GDF2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:4217',
      type: 'Curated gene resource',
      note: 'Gene-validity download read October 2026: Definitive for pulmonary arterial hypertension (Pulmonary Hypertension panel, May 26, 2022); Moderate for HHT type 5 (Hemostasis/Thrombosis panel, September 2, 2026).'
    },
    gdf2ClinGenHht5: {
      title: 'GDF2 and hereditary hemorrhagic telangiectasia type 5: gene-disease validity curation',
      label: 'ClinGen · GDF2 HHT5 curation · 2026',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_00608fb7-3483-495a-8f9e-76aabb4b1dc0-2026-09-02T160000.000Z',
      type: 'Expert panel curation',
      note: 'Moderate, autosomal dominant; genetic 3.35 of 12, experimental 4.50 of 6 points; 10 probands from 8 publications in the summary; epistaxis and telangiectasia most common, with pulmonary AVMs, PAH, a brain AVM, and hepatic findings in some; heterozygous missense and biallelic loss-of-function variants described; more evidence needed for a Definitive call.'
    },
    gdf2Welch: {
      title: 'Defining the clinical validity of genes reported to cause pulmonary arterial hypertension',
      label: 'Welch et al. · Genet Med 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10766870/',
      type: 'ClinGen expert panel curation',
      note: 'Abstract read. GDF2 is one of 12 genes with Definitive evidence for PAH; genetic testing should include all Definitive genes.'
    },
    gdf2EscErsPh: {
      title: '2022 ESC/ERS guidelines for the diagnosis and treatment of pulmonary hypertension',
      label: 'ESC/ERS 2022 · Pulmonary hypertension',
      url: 'https://academic.oup.com/eurheartj/article/43/38/3618/6673929',
      type: 'European professional guideline',
      note: 'Read in the EHJ text: genetic counseling section (relatives who test negative for a known familial variant have general-population risk), Table 13 (GDF2 autosomal dominant, haploinsufficiency), Table 7 drugs with a definite PAH association, the BMPR2 carrier section (yearly screening echocardiography often offered), the cardinal symptom, and the echocardiographic threshold (peak tricuspid regurgitation velocity above 2.8 m/s may suggest pulmonary hypertension). The class I, level B row on counseling and annual screening of carriers and first-degree relatives was read through an excerpt of the ERS summary table.'
    },
    gdf2HhtGuideline: {
      title: 'Second International Guidelines for the Diagnosis and Management of Hereditary Hemorrhagic Telangiectasia',
      label: 'Faughnan et al. · Ann Intern Med 2020',
      url: 'https://www.acpjournals.org/doi/10.7326/M20-1443',
      type: 'International guideline (GRADE)',
      note: "Read in full from the authors' copy hosted by ERN-ITHACA. Supports considering HHT with one or more Curaçao criteria (G2), pulmonary AVM screening by contrast echocardiography and its precautions (I1–I5), iron testing in adults with HHT (C1), epistaxis steps (A1, A2, A8), pregnancy timing of pulmonary AVM treatment (F3), and the statement that ENG, ACVRL1, and SMAD4 explain 97% of definite HHT. It does not mention GDF2."
    },
    gdf2GeneReviews: {
      title: 'Hereditary Hemorrhagic Telangiectasia',
      label: 'GeneReviews · HHT · 2026',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1351/',
      type: 'Clinical reference · Revision February 19, 2026',
      note: 'Summary read through Europe PMC (PMID 20301525); full text not accessed. Molecular diagnosis is limited to ACVRL1, ENG, and SMAD4; supports the HHT surveillance schedule, pulmonary shunt precautions (antibiotic prophylaxis, air filters, and no scuba diving unless contrast echocardiography within 5 years showed no right-to-left shunt), catastrophic complications of large AVMs, and pregnancy screening.'
    },
    gdf2Dtsch: {
      title: "Hereditary hemorrhagic telangiectasia (Osler's disease): systemic, interdisciplinary, relatively common, and often missed",
      label: 'Geisthoff et al. · Dtsch Arztebl Int 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11661474/',
      type: 'Review',
      note: 'Full text read on PMC. If pulmonary malformations cannot be ruled out, antibiotic prophylaxis is recommended before procedures that can cause bacteremia (expert consensus); until a pulmonary AVM is excluded, prophylactic antibiotics for every intervention with bacteremia potential, analogous to endocarditis prevention (level of evidence III).'
    },
    gdf2Wooderchak: {
      title: 'BMP9 mutations cause a vascular-anomaly syndrome with phenotypic overlap with hereditary hemorrhagic telangiectasia',
      label: 'Wooderchak-Donahue et al. · Am J Hum Genet 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3769931/',
      type: 'Exome sequencing series',
      note: 'Abstract read. 3 of 191 unexplained suspected-HHT probands had GDF2 variants, with epistaxis and dermal lesions resembling RASA1-related capillary malformations.'
    },
    gdf2Farhan: {
      title: 'Clinical manifestations of patients with GDF2 mutations associated with hereditary hemorrhagic telangiectasia type 5',
      label: 'Farhan et al. · Am J Med Genet A 2022',
      url: 'https://pubmed.ncbi.nlm.nih.gov/34611981/',
      type: 'Case series',
      note: 'Abstract read. 4 probands: HHT1-like features including first reported cerebrovascular involvement, earlier epistaxis, and dermal lesions on upper limbs, trunk, and head; two with large deletions including GDF2.'
    },
    gdf2Hodgson: {
      title: 'Homozygous GDF2 nonsense mutations result in a loss of circulating BMP9 and BMP10 and are associated with either PAH or an HHT-like syndrome in children',
      label: 'Hodgson et al. · Mol Genet Genomic Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8683697/',
      type: 'Case reports with functional study',
      note: 'Abstract read. Two homozygous children (one PAH, one pulmonary AVMs, both facial telangiectases) with undetectable BMP9 and BMP10; asymptomatic heterozygous parents; reported patients do not meet Curaçao criteria and tend to have tiny diffuse pulmonary AVMs.'
    },
    gdf2Oliver: {
      title: 'Clinical phenotypes of a pediatric cohort with GDF2-related hereditary hemorrhagic telangiectasia',
      label: 'Oliver et al. · J Clin Med 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12112428/',
      type: 'Single-center pediatric series',
      note: 'Abstract read. 7 children (3 pathogenic deletions, 4 missense VUS): all with epistaxis from median age 6 years, 3 with telangiectases, one lung AVM, one vein of Galen malformation.'
    },
    gdf2Graf: {
      title: 'Identification of rare sequence variation underlying heritable pulmonary arterial hypertension',
      label: 'Gräf et al. · Nat Commun 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5897357/',
      type: 'Case-control sequencing study',
      note: '1,038 PAH index cases versus 6,385 controls: 8 case-only GDF2 variants (1 frameshift, 7 missense); rare missense burden adjusted p = 0.0023; reduced secretion of mutant protein; no carrier frequency or odds ratio reported.'
    },
    gdf2Wang: {
      title: 'Hemodynamic and clinical profiles of pulmonary arterial hypertension patients with GDF2 and BMPR2 variants',
      label: 'Wang et al. · Int J Mol Sci 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10931624/',
      type: 'Single-country PAH cohort',
      note: 'Abstract read. 3 of 69 Asian idiopathic or heritable PAH patients carried GDF2 variants; younger, worse hemodynamics, lower circulating GDF2.'
    },
    gdf2EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025. Publisher full text read at academic.oup.com (section 10); recommendation tables are images, so classes were not extracted. Supports on this page: women with PAH wishing to become pregnant are counselled by a multidisciplinary team on the very high risk, and are managed by a Pregnancy Heart Team with a pulmonary hypertension expert from pre-conception through postpartum. The advice against pregnancy and on contraception on this page rests on ESC/ERS 2022.'
    },
    gdf2Aldalaan: {
      title: 'An ancient founder GDF2 variant potentially causes semi-dominant non-syndromic pulmonary arterial hypertension',
      label: 'Aldalaan et al. · Clin Genet 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13432347/',
      type: 'Founder-variant cohort',
      note: 'Abstract read. 13 patients, pediatric to middle-aged, with a founder GDF2 variant and PAH of variable onset and severity, without HHT features.'
    }
  }
};
