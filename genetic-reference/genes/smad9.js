// SMAD9 (also called SMAD8) record for the Aleron reference (Invitae test 16001). Heterozygous page.
// ClinGen rates SMAD9 and PAH Definitive, but the genetic evidence is modest (no segregation, no
// case-control data, missense variants carry little weight). No penetrance estimate exists.
export default {
  symbol: 'SMAD9',
  genotype: 'Heterozygous',
  meta: {
    full: 'SMAD family member 9',
    sub: 'Heritable pulmonary arterial hypertension',
    tags: 'heritable pulmonary arterial hypertension HPAH PAH idiopathic pulmonary hypertension SMAD9 SMAD8 BMP pathway lungs right heart failure echocardiography NT-proBNP appetite suppressants autosomal dominant'
  },
  summary: 'An uncommon cause of heritable pulmonary arterial hypertension (PAH), reported in roughly 15–25 patients, with unknown but incomplete penetrance. Screening follows guidance for all PAH-causing variants, based on BMPR2 data.',
  table: {
    caption: 'Pulmonary arterial hypertension risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'penetrance', label: 'Penetrance (%)' }, { key: 'age', label: 'Age at diagnosis (years)' } ],
    rows: [
      {
        id: 'pah',
        name: 'Pulmonary arterial hypertension',
        women: { penetrance: 'Not established', age: 'Not established' },
        men: { penetrance: 'Not established', age: 'Not established' }
      }
    ],
    note: 'No SMAD9 estimate exists; BMPR2 figures do not transfer.'
  },
  riskDetails: {
    notes: [],
    sections: [
      {
        title: 'Pulmonary arterial hypertension',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: The first variant, nonsense p.Cys202* in 1 of 23 Japanese patients with idiopathic PAH, was also carried by the father, who had no reported PAH. 14 further idiopathic or heritable PAH cases in three cohorts (nine missense, three nonsense, one in-frame). At least 15 probands in 5 publications (23 scored); no case-control data, informative segregation (LOD 0), non-carrier comparison, or survival data. ESC/ERS lists SMAD9 PAH as adult-onset.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: The first variant, nonsense p.Cys202* in 1 of 23 Japanese patients with idiopathic PAH, was also carried by the father, who had no reported PAH. 14 further idiopathic or heritable PAH cases in three cohorts (nine missense, three nonsense, one in-frame). At least 15 probands in 5 publications (23 scored); no case-control data, informative segregation (LOD 0), non-carrier comparison, or survival data. ESC/ERS lists SMAD9 PAH as adult-onset.'
          },
          {
            label: 'Variant type',
            text: 'Null variants (8 probands) scored 6.5 of 10 ClinGen points; missense and in-frame variants (15 probands) 0.8 of 7.'
          }
        ],
        sources: [ 'smad9Shintani', 'smad9Welch', 'smad9ClinGen', 'smad9Esc' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Screen yearly and flag drug cautions here; refer abnormal results.',
      summary: 'The size of the risk is unknown; yearly screening is the default.',
      steps: [
        {
          title: 'Check the variant evidence',
          decision: 'Truncating variants carry stronger evidence than missense.',
          actions: [
            [
              'Missense or in-frame variant',
              'Ask the laboratory for the variant-level evidence behind the classification; missense variants added little to the gene curation.',
              [ 'smad9ClinGen', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Screen yearly for PAH',
          decision: 'Compare each result with the last; the schedule rests on BMPR2 data.',
          actions: [
            [
              'At result, then every review',
              'Ask about breathlessness on progressively lighter exertion, fatigue, chest pain, palpitations, light-headedness or fainting on exertion, and ankle swelling; record WHO functional class. Teach these symptoms.',
              [ 'smad9Esc', 'smad9Consensus' ]
            ],
            [
              'At result, then every year',
              'Transthoracic echocardiogram with peak tricuspid regurgitation velocity (m/s), NT-proBNP (pg/mL), 12-lead ECG, and pulmonary function tests with DLCO (% predicted). ESC/ERS 2022: counselling and annual multimodal screening (class I, level B). The consensus allows 6 months to 3 years by gene and findings; yearly is the default without SMAD9 data.',
              [ 'smad9Esc', 'smad9Consensus', 'smad9Delphi' ]
            ],
            [
              'Every review',
              'A normal echocardiogram and NT-proBNP do not exclude early PAH. In a BMPR2 screening cohort, echocardiography and NT-proBNP missed both mild cases found by catheterization at entry; the 3 later cases had a peak tricuspid regurgitation velocity above 2.8 m/s.',
              [ 'smad9Delphi', 'smad9Esc' ]
            ]
          ]
        },
        {
          title: 'Flag drug and exposure cautions',
          decision: 'Extrapolated from general PAH guidance.',
          actions: [
            [
              'Weight-loss drug or appetite suppressant',
              'Avoid; aminorex, fenfluramine, dexfenfluramine, and benfluorex have a definite PAH association.',
              [ 'smad9Esc' ]
            ],
            [
              'Stimulants',
              'Avoid methamphetamine (definite association), cocaine, and amphetamines (possible).',
              [ 'smad9Esc' ]
            ],
            [
              'Cancer or antiviral treatment',
              'Tell the treating team: dasatinib has a definite association; bosutinib, ponatinib, carfilzomib, interferon alfa and beta, and sofosbuvir possible ones.',
              [ 'smad9Esc' ]
            ],
            [
              'Any new prescription, supplement, or solvent exposure',
              'Check it against the ESC/ERS 2022 list. Also possible: alkylating agents (such as cyclophosphamide and mitomycin C), leflunomide, diazoxide, phenylpropanolamine, L-tryptophan, St John’s wort, Qing-Dai (indigo naturalis), and trichloroethylene.',
              [ 'smad9Esc' ]
            ]
          ]
        },
        {
          title: 'Refer to a PH centre',
          decision: 'The centre decides on catheterization, exercise testing, and treatment.',
          actions: [
            [
              'At result',
              'Refer once to agree who runs each part of yearly screening; the 2023 consensus places the full assessment with a PH expert.',
              [ 'smad9Consensus' ]
            ],
            [
              'Peak tricuspid regurgitation velocity above 2.8 m/s, other echocardiographic signs of PH, or rising NT-proBNP',
              'Refer. With a risk factor for PAH (here, the variant), ESC/ERS sends intermediate or high echocardiographic probability to further testing, including right heart catheterization when it would change management.',
              [ 'smad9Esc' ]
            ],
            [
              'Rapidly worsening symptoms, fainting on mild exertion, or signs of right heart failure',
              'Immediate assessment at a hospital or PH centre.',
              [ 'smad9Esc' ]
            ]
          ]
        },
        {
          title: 'Counsel and test the family',
          decision: 'A relative negative for the familial variant has population risk.',
          actions: [
            [
              'At result',
              'Genetic counselling with PAH experience: unknown penetrance, relatives, reproduction, and psychological effects.',
              [ 'smad9Esc', 'smad9Wsph' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer familial variant testing; carriers follow this plan.',
              [ 'smad9Esc', 'smad9Consensus' ]
            ],
            [
              'Children of a carrier',
              'Each has a 50% chance. Decide predictive testing of minors with genetics by maturity; no pediatric schedule exists.',
              [ 'smad9Consensus' ]
            ],
            [
              'Planning pregnancy',
              'Preconception genetic counselling; tell the PH centre. Pregnancy is debated as a PAH trigger in carriers; no SMAD9 data exist.',
              [ 'smad9Esc', 'smad9Consensus' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Screen yearly and flag drug cautions here; refer abnormal results.',
      summary: 'The size of the risk is unknown; yearly screening is the default.',
      steps: [
        {
          title: 'Check the variant evidence',
          decision: 'Truncating variants carry stronger evidence than missense.',
          actions: [
            [
              'Missense or in-frame variant',
              'Ask the laboratory for the variant-level evidence behind the classification; missense variants added little to the gene curation.',
              [ 'smad9ClinGen', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Screen yearly for PAH',
          decision: 'Compare each result with the last; the schedule rests on BMPR2 data.',
          actions: [
            [
              'At result, then every review',
              'Ask about breathlessness on progressively lighter exertion, fatigue, chest pain, palpitations, light-headedness or fainting on exertion, and ankle swelling; record WHO functional class. Teach these symptoms.',
              [ 'smad9Esc', 'smad9Consensus' ]
            ],
            [
              'At result, then every year',
              'Transthoracic echocardiogram with peak tricuspid regurgitation velocity (m/s), NT-proBNP (pg/mL), 12-lead ECG, and pulmonary function tests with DLCO (% predicted). ESC/ERS 2022: counselling and annual multimodal screening (class I, level B). The consensus allows 6 months to 3 years by gene and findings; yearly is the default without SMAD9 data.',
              [ 'smad9Esc', 'smad9Consensus', 'smad9Delphi' ]
            ],
            [
              'Every review',
              'A normal echocardiogram and NT-proBNP do not exclude early PAH. In a BMPR2 screening cohort, echocardiography and NT-proBNP missed both mild cases found by catheterization at entry; the 3 later cases had a peak tricuspid regurgitation velocity above 2.8 m/s.',
              [ 'smad9Delphi', 'smad9Esc' ]
            ]
          ]
        },
        {
          title: 'Flag drug and exposure cautions',
          decision: 'Extrapolated from general PAH guidance.',
          actions: [
            [
              'Weight-loss drug or appetite suppressant',
              'Avoid; aminorex, fenfluramine, dexfenfluramine, and benfluorex have a definite PAH association.',
              [ 'smad9Esc' ]
            ],
            [
              'Stimulants',
              'Avoid methamphetamine (definite association), cocaine, and amphetamines (possible).',
              [ 'smad9Esc' ]
            ],
            [
              'Cancer or antiviral treatment',
              'Tell the treating team: dasatinib has a definite association; bosutinib, ponatinib, carfilzomib, interferon alfa and beta, and sofosbuvir possible ones.',
              [ 'smad9Esc' ]
            ],
            [
              'Any new prescription, supplement, or solvent exposure',
              'Check it against the ESC/ERS 2022 list. Also possible: alkylating agents (such as cyclophosphamide and mitomycin C), leflunomide, diazoxide, phenylpropanolamine, L-tryptophan, St John’s wort, Qing-Dai (indigo naturalis), and trichloroethylene.',
              [ 'smad9Esc' ]
            ]
          ]
        },
        {
          title: 'Refer to a PH centre',
          decision: 'The centre decides on catheterization, exercise testing, and treatment.',
          actions: [
            [
              'At result',
              'Refer once to agree who runs each part of yearly screening; the 2023 consensus places the full assessment with a PH expert.',
              [ 'smad9Consensus' ]
            ],
            [
              'Peak tricuspid regurgitation velocity above 2.8 m/s, other echocardiographic signs of PH, or rising NT-proBNP',
              'Refer. With a risk factor for PAH (here, the variant), ESC/ERS sends intermediate or high echocardiographic probability to further testing, including right heart catheterization when it would change management.',
              [ 'smad9Esc' ]
            ],
            [
              'Rapidly worsening symptoms, fainting on mild exertion, or signs of right heart failure',
              'Immediate assessment at a hospital or PH centre.',
              [ 'smad9Esc' ]
            ]
          ]
        },
        {
          title: 'Counsel and test the family',
          decision: 'A relative negative for the familial variant has population risk.',
          actions: [
            [
              'At result',
              'Genetic counselling with PAH experience: unknown penetrance, relatives, reproduction, and psychological effects.',
              [ 'smad9Esc', 'smad9Wsph' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer familial variant testing; carriers follow this plan.',
              [ 'smad9Esc', 'smad9Consensus' ]
            ],
            [
              'Children of a carrier',
              'Each has a 50% chance. Decide predictive testing of minors with genetics by maturity; no pediatric schedule exists.',
              [ 'smad9Consensus' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Preconception genetic counselling.',
              [ 'smad9Esc', 'smad9Consensus' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'If PAH is diagnosed, the PH centre owns treatment; continue family testing and drug cautions here.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive (2021); one of 12 definitive genes on the 2024 World Symposium list. Genetic evidence is modest (7.3 of 12 points; 9.6 in another scoring) with experimental support. Proposed mechanism: loss of function in the BMP pathway downstream of BMPR2. No ClinGen actionability curation exists.',
      sources: [ 'smad9ClinGen', 'smad9Welch', 'smad9Wsph' ]
    },
    {
      title: 'Treatment if PAH develops',
      text: 'Diagnosis needs right heart catheterization at a PH centre, which sets risk-based therapy. No SMAD9-specific treatment evidence exists.',
      sources: [ 'smad9Esc' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic SMAD9 condition is established, and this plan was not designed for it. Refer to clinical genetics and a PH centre.',
    sources: [ 'smad9ClinGen', 'smad9Welch' ]
  },
  notes: [
    'The screening plan applies the 2022 ESC/ERS recommendation for all carriers of PAH-causing variants (class I, level B), read in full from the European Heart Journal version. The supporting data come almost entirely from BMPR2 carriers; no SMAD9 screening study exists.',
    'The ClinGen classification is Definitive, not moderate or limited, but the ClinGen page and Welch et al. give different genetic scores (7.3 and 9.6 points); both are shown. Shintani et al. was read as an abstract. The GeneReviews heritable PAH overview was not read beyond its abstract because NCBI Bookshelf showed a bot check.',
    'Penetrance, sex-specific risk, and age-specific risk are not established. This page assumes a pathogenic or likely pathogenic SMAD9 variant; a variant of uncertain significance does not start this pathway.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'smad9Esc', 'smad9ClinGen', 'smad9Welch', 'smad9Shintani', 'smad9Consensus' ],
  sources: {
    smad9Esc: {
      title: '2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension',
      label: 'ESC/ERS · Pulmonary hypertension 2022',
      url: 'https://academic.oup.com/eurheartj/article/43/38/3618/6673929',
      type: 'European professional guideline',
      note: 'Counselling and annual screening for carriers of PAH-causing variants (class I, level B); multimodal screening; echocardiographic probability; warning signs; drugs and toxins (Table 7; the possible-association list cross-checked against the 2025 ERJ Open Research review, PMC12643032, which marks later additions); Table 13 lists SMAD9 as autosomal dominant, haploinsufficiency, adult onset; a negative familial test returns general-population risk. Read in full.'
    },
    smad9ClinGen: {
      title: 'Gene-disease validity: SMAD9 and pulmonary arterial hypertension',
      label: 'ClinGen · PAH 2021',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_14f5a0c2-f82c-4571-a161-fb7ce61ae6d4-2021-05-14T192954.557Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant (Pulmonary Hypertension GCEP, May 2021). At least 15 probands in 5 publications; genetic evidence 7.30 points; null variants 6.5 of 10, missense and in-frame 0.8 of 7; segregation LOD 0; no case-control data; haploinsufficiency.'
    },
    smad9Welch: {
      title: 'Defining the clinical validity of genes reported to cause pulmonary arterial hypertension',
      label: 'Welch et al. (ClinGen) · Genet Med 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10766870/',
      type: 'Gene-disease validity curation',
      note: 'SMAD9 Definitive, autosomal dominant, loss of function; genetic 9.6, experimental 4.5, total 14.1 points; 14 further cases with rare heterozygous variants after the first report.'
    },
    smad9Shintani: {
      title: 'A new nonsense mutation of SMAD8 associated with pulmonary arterial hypertension',
      label: 'Shintani et al. · J Med Genet 2009',
      url: 'https://doi.org/10.1136/jmg.2008.062703',
      type: 'Cohort sequencing study',
      note: 'p.Cys202* in 1 of 23 Japanese patients with idiopathic PAH, also carried by the father; loss of BMP signalling in functional studies. Abstract read.'
    },
    smad9Consensus: {
      title: 'Genetic counselling and testing in pulmonary arterial hypertension: a consensus statement on behalf of the International Consortium for Genetic Studies in PAH',
      label: 'Eichstaedt et al. · Eur Respir J 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9947314/',
      type: 'International consensus statement',
      note: 'Healthy carriers screened ideally yearly with history, examination, ECG, lung function, NT-proBNP, and echocardiography, at intervals of 6 months to 3 years by gene and findings; full assessment by a PH expert; cascade testing; caution in testing minors. Describes SMAD9 as a less common cause, without penetrance data.'
    },
    smad9Delphi: {
      title: 'Screening for pulmonary arterial hypertension in adults carrying a BMPR2 mutation',
      label: 'Montani et al. (DELPHI-2) · Eur Respir J 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8295506/',
      type: 'Prospective screening cohort (BMPR2)',
      note: 'Cited only for screening method. 55 asymptomatic BMPR2 carriers: echocardiography and NT-proBNP missed the 2 mild PAH cases found by catheterization at inclusion; the 3 cases diagnosed in follow-up had TRV above 2.8 m/s (3.3–4.4 m/s). Full text read via Europe PMC.'
    },
    smad9Wsph: {
      title: 'Genetics and precision genomics approaches to pulmonary hypertension',
      label: 'Austin et al. (7th WSPH) · Eur Respir J 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11525347/',
      type: 'International task force report',
      note: 'SMAD9 among 12 definitive PAH genes (score 14.1, loss of function); genetics expertise for testing relatives and reproductive decisions.'
    }
  }
};
