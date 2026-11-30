// FHL1 record for the Aleron genetic reference (Invitae test 16001). X-linked page:
// hemizygous men and heterozygous women have separate risk columns and plans.
export default {
  symbol: 'FHL1',
  meta: {
    full: 'Four and a half LIM domains 1',
    sub: 'Myopathy and cardiomyopathy',
    tags: 'FHL1 X-linked myopathy postural muscle atrophy XMPMA reducing body myopathy scapuloperoneal Emery-Dreifuss EDMD6 hypertrophic cardiomyopathy HCM LVH arrhythmia sudden death carrier women'
  },
  genotype: 'X-linked · Hemizygous men, heterozygous women',
  summary: 'FHL1 variants cause X-linked myopathies, from Emery-Dreifuss-like contractures to scapuloperoneal and postural muscle disease, and a usually hypertrophic cardiomyopathy with arrhythmias and sudden death. Men are typically affected by early adulthood; women are usually unaffected or mildly affected, though arrhythmia, conduction disease, and sudden death occur.',
  table: {
    caption: 'Cardiac and muscle findings',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Frequency in published cases (%)' },
      { key: 'onset', label: 'Median age at onset (years)' }
    ],
    rows: [
      {
        id: 'any-cardiac',
        name: 'Any cardiac abnormality',
        women: { freq: 'Not established', onset: 'Not established' },
        men: { freq: '95%', onset: '18 years', preliminary: true }
      },
      {
        id: 'lvh',
        name: 'Left ventricular hypertrophy',
        women: { freq: 'Not established', onset: 'Not established' },
        men: { freq: '56%', onset: 'Not established', preliminary: true }
      },
      {
        id: 'af',
        name: 'Atrial fibrillation or flutter',
        women: { freq: 'Not established', onset: 'Not established' },
        men: { freq: '16%', onset: 'Not established', preliminary: true }
      },
      {
        id: 'va',
        name: 'Ventricular tachycardia',
        women: { freq: 'Not established', onset: 'Not established' },
        men: { freq: '13%', onset: 'Not established', preliminary: true }
      },
      {
        id: 'conduction',
        name: 'Conduction disease',
        women: { freq: 'Not established', onset: 'Not established' },
        men: { freq: '10% (11 of 114)', onset: 'Not established', preliminary: true }
      },
      {
        id: 'scd',
        name: 'Sudden cardiac death',
        women: { freq: 'Not established', onset: 'Not established' },
        men: { freq: '7%', onset: 'Not established', preliminary: true }
      },
      {
        id: 'transplant',
        name: 'Heart transplantation',
        women: { freq: 'Not established', onset: 'Not established' },
        men: { freq: '5%', onset: 'Not established', preliminary: true }
      },
      {
        id: 'muscle',
        name: 'Skeletal muscle involvement',
        women: { freq: 'Not established', onset: 'Not established' },
        men: { freq: '75%', onset: 'Not established', preliminary: true }
      }
    ],
    note: 'Men: pooled across 114 published cases, 79 men and 35 women (sex not reported), selected for cardiac involvement; shown under men because nearly all affected cases were men, including the median onset. Overstates risk for a panel finding. † Case reports and small series.'
  },
  riskDetails: {
    notes: [
      'No penetrance, lifetime risk, or odds ratio has been published. Most published women were unaffected or mildly affected.'
    ],
    sections: [
      {
        title: 'Any cardiac abnormality',
        rows: [
          {
            label: 'Women',
            text: 'Not established. Most of the 6 of 114 without cardiac involvement were female relatives. In the largest family cohort most women were unaffected or had mild contractures or diastolic dysfunction; isolated conduction disease, arrhythmia, and rarely advanced disease are reported.'
          },
          {
            label: 'Men',
            text: '108 of 114 (95%), sexes pooled (79 men, 35 women). Median onset 18 years (IQR 10–26), sexes pooled. Cardiac disease can precede or occur without muscle disease.'
          }
        ],
        sources: [ 'fhl1Bobbio' ]
      },
      {
        title: 'Left ventricular hypertrophy',
        rows: [
          {
            label: 'Women',
            text: 'Not established; diastolic dysfunction without marked hypertrophy is described.'
          },
          {
            label: 'Men',
            text: '64 of 114 (56%), 33 meeting HCM criteria; maximal wall thickness 12–27 mm (median 18 mm). Spongiform or noncompaction-like pattern, diastolic dysfunction, and restrictive physiology recur.'
          }
        ],
        sources: [ 'fhl1Bobbio' ]
      },
      {
        title: 'Atrial fibrillation or flutter',
        rows: [
          { label: 'Women', text: 'Not established; reported in carrier women.' },
          { label: 'Men', text: '18 of 114 (16%).' }
        ],
        sources: [ 'fhl1Bobbio' ]
      },
      {
        title: 'Ventricular tachycardia',
        rows: [
          { label: 'Women', text: 'Not established.' },
          { label: 'Men', text: 'Sustained or nonsustained, 15 of 114 (13%).' }
        ],
        sources: [ 'fhl1Bobbio' ]
      },
      {
        title: 'Conduction disease',
        rows: [
          { label: 'Women', text: 'Not established; isolated conduction disease is reported.' },
          {
            label: 'Men',
            text: 'AV block, bundle branch block, or sinus node dysfunction in 11 of 114 (9.6%; the review prints 8%), sexes pooled. Pacemaker therapy may be needed for progressive AV block or sinus node dysfunction; only 1 pacemaker was reported, and conduction disease may be undercounted.'
          }
        ],
        sources: [ 'fhl1Bobbio' ]
      },
      {
        title: 'Sudden cardiac death',
        rows: [
          { label: 'Women', text: 'Not established; reported in a carrier woman.' },
          {
            label: 'Men',
            text: '8 of 114 (7%), plus 3 aborted. 9 (8%) had an ICD, mainly for secondary prevention.'
          }
        ],
        sources: [ 'fhl1Bobbio' ]
      },
      {
        title: 'Heart transplantation',
        rows: [
          { label: 'Women', text: 'Not established.' },
          {
            label: 'Men',
            text: '5%. Heart failure admission in 11 (9%), mostly diastolic dysfunction and restrictive physiology; 8 (7%) died of heart failure or respiratory complications.'
          }
        ],
        sources: [ 'fhl1Bobbio' ]
      },
      {
        title: 'Skeletal muscle involvement',
        rows: [
          {
            label: 'Women',
            text: 'Not established; usually absent or mild, such as mild proximal weakness or very late onset.'
          },
          {
            label: 'Men',
            text: '85 of 114 (75%): contractures, rigid spine, scapuloperoneal or pelvi-peroneal atrophy, and progressive weakness, sometimes with muscle hypertrophy. CK normal to about 40 times normal.'
          }
        ],
        sources: [ 'fhl1Bobbio', 'fhl1Caputo' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Order cardiac screening here; refer cardiac findings to cardiology.',
      summary: 'No FHL1-specific interval exists; screen as a genotype-positive cardiomyopathy relative, with rhythm monitoring.',
      steps: [
        {
          title: 'Start and schedule cardiac screening',
          decision: 'No FHL1-specific interval exists; use the cardiomyopathy schedule for genotype-positive relatives, plus rhythm monitoring.',
          actions: [
            [
              'At result',
              'ECG, echocardiogram, and 24-hour Holter; arrhythmia or conduction disease can occur without muscle symptoms.',
              [ 'fhl1Bobbio', 'fhl1Aha2024' ]
            ],
            [
              'Normal baseline, no symptoms',
              'ECG, echocardiogram, and 24-hour Holter every 1–3 years before age 60 years, then every 3–5 years (ESC 2023 schedule for genotype-positive relatives; AHA/ACC 2024 rescreens adult HCM relatives every 3–5 years). Sooner with symptoms or a severe family course; carrier women can have conduction disease, arrhythmia, or sudden death.',
              [ 'fhl1Esc2023', 'fhl1Aha2024', 'fhl1Bobbio' ]
            ],
            [
              'Palpitations, presyncope, syncope, or exertional symptoms',
              'ECG and Holter now; refer to cardiology.',
              [ 'fhl1Bobbio', 'fhl1Aha2024' ]
            ]
          ]
        },
        {
          title: 'Refer cardiac findings',
          decision: 'A cardiomyopathy service manages hypertrophy, rhythm, and devices.',
          actions: [
            [
              'LV hypertrophy or diastolic dysfunction',
              'Cardiomyopathy center for HCM-type care, including sudden death risk assessment.',
              [ 'fhl1Aha2024', 'fhl1Bobbio' ]
            ],
            [
              'AV block, sinus node dysfunction, or bundle branch block',
              'Electrophysiology; progressive block may need pacing.',
              [ 'fhl1Bobbio' ]
            ],
            [
              'Atrial fibrillation or flutter',
              'Cardiology for anticoagulation; antithrombotic therapy is advised for atrial arrhythmia in X-linked EDMD, including FHL1.',
              [ 'fhl1ClinGenAct', 'fhl1Bobbio' ]
            ]
          ]
        },
        {
          title: 'Check muscle, anesthesia, pregnancy, family',
          decision: 'Most carrier women have no muscle disease.',
          actions: [
            [
              'Each review',
              'Ask about neck or spine stiffness, contractures, proximal weakness, and exercise intolerance; refer to neuromuscular care if present. CK may be raised.',
              [ 'fhl1Caputo', 'fhl1Bobbio' ]
            ],
            [
              'Before general anesthesia',
              'Tell the anesthetist. Succinylcholine and volatile anesthetics are avoided in EDMD from EMD or FHL1; carrier risk is not established.',
              [ 'fhl1ClinGenAct' ]
            ],
            [
              'Planning pregnancy',
              'Preconception and prenatal genetic counseling (class 1). Each son has a 50% chance of being affected; each daughter a 50% chance of being a carrier.',
              [ 'fhl1Aha2024', 'fhl1GeneReviews' ]
            ],
            [
              'Planning pregnancy with cardiomyopathy, arrhythmia, or conduction disease',
              'Pre-pregnancy counseling with cardiology, with the Pregnancy Heart Team at moderate or higher risk (mWHO 2.0 class II–III and above) (ESC 2025).',
              [ 'fhl1EscPregnancy2025' ]
            ],
            [
              'Planning pregnancy while on heart failure drugs',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'fhl1EscPregnancy2025', 'fhl1EscPregnancyReview' ]
            ],
            [
              'First-degree relatives',
              'Cascade testing with ECG and echocardiogram (class 1). A brother or son with the variant needs prompt cardiology review.',
              [ 'fhl1Aha2024', 'fhl1GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run yearly cardiac surveillance here; refer cardiomyopathy and neuromuscular care now.',
      summary: 'Cardiology review does not wait for symptoms.',
      steps: [
        {
          title: 'Refer to cardiology at diagnosis',
          decision: 'Cardiac disease often starts in the teens or twenties, before muscle symptoms.',
          actions: [
            [
              'At result',
              'Cardiomyopathy center: ECG, 24-hour Holter, echocardiogram, and cardiac MRI; mid-wall fibrosis or spongiform myocardium supports FHL1 disease.',
              [ 'fhl1Bobbio', 'fhl1ClinGenAct' ]
            ],
            [
              'Clinical genetics',
              'Confirm classification and phenotype: p.Cys276Ser and the frameshift p.Lys45Serfs were reported with isolated HCM; p.Cys224Trp with X-linked myopathy with postural muscle atrophy, often with prominent cardiac hypertrophy, conduction disease, or ventricular arrhythmia; several truncating variants with early, aggressive heart disease.',
              [ 'fhl1Bobbio', 'fhl1Friedrich' ]
            ],
            [
              'At result',
              'Measure CK; examine for contractures, rigid spine, scapular winging, and scapuloperoneal weakness.',
              [ 'fhl1Caputo', 'fhl1Bobbio' ]
            ]
          ]
        },
        {
          title: 'Keep yearly cardiac surveillance',
          decision: 'Send results to the treating cardiologist.',
          actions: [
            [
              'Every year',
              'ECG, 24-hour Holter, and echocardiogram, plus testing cardiology directs.',
              [ 'fhl1ClinGenAct', 'fhl1GeneReviews' ]
            ],
            [
              'Symptoms, nondiagnostic Holter',
              'Event or loop recorder; exercise testing may unmask chronotropic incompetence or ventricular ectopy.',
              [ 'fhl1Bobbio' ]
            ]
          ]
        },
        {
          title: 'Refer hypertrophy, arrhythmia, devices',
          decision: 'The cardiomyopathy center owns sudden death risk, devices, and heart failure care.',
          actions: [
            [
              'LV hypertrophy',
              'Manage as HCM, including sudden death risk assessment; continue rhythm surveillance, as conduction and arrhythmia risk exceed typical sarcomeric HCM.',
              [ 'fhl1Aha2024', 'fhl1Bobbio' ]
            ],
            [
              'Sustained ventricular arrhythmia, unexplained syncope, or family sudden death',
              'Individualized ICD decision; no FHL1-specific guidance.',
              [ 'fhl1Bobbio' ]
            ],
            [
              'Progressive AV block or sinus node dysfunction',
              'Pacing; electrophysiology chooses the device.',
              [ 'fhl1Bobbio' ]
            ],
            [
              'Atrial arrhythmia or reduced LV function',
              'Antithrombotic therapy to prevent cardioembolic stroke.',
              [ 'fhl1ClinGenAct' ]
            ],
            [
              'Heart failure or falling LVEF',
              'Advanced heart failure care; transplantation was needed in several families.',
              [ 'fhl1Bobbio' ]
            ]
          ]
        },
        {
          title: 'Refer neuromuscular and respiratory care',
          decision: 'Reinforce the neuromuscular clinic’s plan here.',
          actions: [
            [
              'At diagnosis',
              'Multidisciplinary neuromuscular clinic: strength, contractures, swallowing, and voice.',
              [ 'fhl1Bobbio', 'fhl1ClinGenAct' ]
            ],
            [
              'At diagnosis, then periodically',
              'Pulmonary function testing; restrictive impairment, including need for nocturnal ventilation, is reported.',
              [ 'fhl1ClinGenAct', 'fhl1Bobbio' ]
            ]
          ]
        },
        {
          title: 'Prevent anesthetic harm',
          decision: 'Flag the caution for every surgeon and anesthetist.',
          actions: [
            [
              'Planned general anesthesia',
              'Avoid succinylcholine and volatile anesthetics. ECG, echocardiogram, and Holter beforehand; have external pacing available.',
              [ 'fhl1ClinGenAct', 'fhl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Start with daughters and the maternal line.',
          actions: [
            [
              'Daughters',
              "Every daughter is a carrier and needs screening (women's plan); sons do not inherit it. Refer to genetic counseling.",
              [ 'fhl1GeneReviews' ]
            ],
            [
              'Mother, siblings, and maternal relatives',
              'Cascade testing with ECG and echocardiogram (class 1); a brother with the variant needs prompt cardiology review.',
              [ 'fhl1Aha2024', 'fhl1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'With established cardiomyopathy or a device, coordinate every change with the cardiomyopathy center.',
  details: [
    {
      title: 'Severity',
      text: 'Men with truncating or LIM-domain variants had earlier, more severe heart disease. Published families likely represent the severe end.',
      sources: [ 'fhl1Bobbio' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen HCM panel (2019): definitive for Emery-Dreifuss muscular dystrophy that can present with left ventricular hypertrophy. ClinGen actionability: limited for EDMD from FHL1. A 2012 study supported FHL1 as a cause of isolated HCM.',
      sources: [ 'fhl1Ingles', 'fhl1ClinGen', 'fhl1ClinGenAct', 'fhl1Friedrich' ]
    },
    {
      title: 'Muscle disease spectrum',
      text: 'Six overlapping myopathies: reducing body myopathy, scapuloperoneal myopathy, X-linked myopathy with postural muscle atrophy, rigid spine syndrome, EDMD type 6, and contractures with hypertrophic cardiomyopathy. Course ranges from fatal early onset to very mild late onset. FHL1 causes about 10% of X-linked EDMD.',
      sources: [ 'fhl1Caputo', 'fhl1ClinGenAct' ]
    }
  ],
  otherGenotype: {
    title: 'If a woman has two affected copies',
    text: "Confirm two variants: homozygous, or two different variants shown on different X chromosomes (in trans) by parental testing or laboratory phasing. If they are on the same copy, follow the women’s plan. Not described, and no separate pathway exists. Lacking a normal copy, as an affected man does, she follows the men's plan under cardiomyopathy and neuromuscular care.",
    sources: [ 'fhl1GeneReviews' ]
  },
  notes: [
    'No guideline is specific to FHL1. Cardiac surveillance borrows the X-linked EDMD schedule from GeneReviews (Emery-Dreifuss muscular dystrophy, Europe PMC record dated September 2025, summary only because the NCBI full text sat behind a bot check) and the ClinGen EDMD actionability report (literature search July 2017), and the HCM relative-screening and cascade recommendations of the 2024 AHA/ACC HCM guideline, read in full. The 2022 HRS neuromuscular arrhythmia statement does not address FHL1 separately, so its EDMD device thresholds are not applied here.',
    'All frequencies come from published case reports and family series pooled in one systematic review; ascertainment favors severe cardiac disease and the figures are not split by sex. The 2023 ESC cardiomyopathy guideline sat behind a publisher bot check; its relative-surveillance interval (every 1–3 years before 60 years, then 3–5 years) was taken from two open 2026 reviews and matches the FLNC record, which read the guideline in full. The women’s interval applies that schedule because no FHL1-specific interval exists.',
    "Figures are frequencies among published cases, not lifetime or remaining risk at the patient's current age.",
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'fhl1GeneReviews', 'fhl1ClinGenAct', 'fhl1Aha2024', 'fhl1Hrs2022', 'fhl1Bobbio' ],
  sources: {
    fhl1Bobbio: {
      title: 'Clinical spectrum, cardiac phenotypes, and outcomes of FHL1-related cardiomyopathies: a systematic review',
      label: 'Bobbio et al. · BMC Cardiovasc Disord 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13274118/',
      type: 'Systematic review of case reports and series',
      note: 'Read in full. 114 carriers (69% men; no figures by sex) from 22 studies selected for cardiac data: cardiac abnormality 95%, LVH 56%, AF or flutter 16%, VT 13%, conduction disease 11 patients (printed 8%, computes to 9.6%), sudden death 7%, transplant 5%, muscle involvement 75%; median onset 18 years. Women mostly unaffected or mild. Proposed baseline ECG, rhythm monitoring, CMR, neuromuscular and respiratory assessment, individualized ICD.'
    },
    fhl1Caputo: {
      title: 'The FHL1 myopathy spectrum revisited: a literature review and report of two new patients',
      label: 'Caputo and Schoser · Acta Myol 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11978423/',
      type: 'Literature review and case report',
      note: 'Read in full. Six FHL1 myopathies; men more severely affected than women; CK normal to 40 times normal; FHL1 testing for raised CK in men after dystrophinopathy is excluded.'
    },
    fhl1Friedrich: {
      title: 'Evidence for FHL1 as a novel disease gene for isolated hypertrophic cardiomyopathy',
      label: 'Friedrich et al. · Hum Mol Genet 2012',
      url: 'https://doi.org/10.1093/hmg/dds157',
      type: 'Genetic and functional study',
      note: 'Abstract read. Three FHL1 variants in 121 HCM patients without a sarcomere variant; c.134delA (p.Lys45Serfs) and c.827G>C (p.Cys276Ser) with isolated HCM, c.459C>A (p.Cys153*) with muscle weakness in some.'
    },
    fhl1Ingles: {
      title: 'Evaluating the clinical validity of hypertrophic cardiomyopathy genes',
      label: 'Ingles et al. · Circ Genom Precis Med 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6410971/',
      type: 'ClinGen gene curation study',
      note: 'ClinGen HCM Gene Curation Expert Panel: FHL1 definitive for Emery-Dreifuss muscular dystrophy with LVH and conduction abnormalities, among syndromic genes (X-linked).'
    },
    fhl1ClinGen: {
      title: 'ClinGen gene page: FHL1',
      label: 'ClinGen · FHL1 curations',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:3702',
      type: 'Gene curation',
      note: 'No live gene-disease validity classification; listed in the EDMD adult actionability report. Checked October 22, 2026.'
    },
    fhl1ClinGenAct: {
      title: 'Emery-Dreifuss muscular dystrophy (AD, XL): adult actionability summary report (AC143)',
      label: 'ClinGen · EDMD actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC143',
      type: 'Evidence summary',
      note: 'FHL1 and EMD limited actionability; literature search July 13, 2017, under revision. Cardiology at diagnosis, yearly ECG, Holter, and echo, ICD, antithrombotic therapy with atrial arrhythmia or reduced LV function, pulmonary testing, anesthesia precautions (avoid succinylcholine and volatile agents), neuromuscular clinic; FHL1 causes about 10% of X-linked EDMD.'
    },
    fhl1GeneReviews: {
      title: 'Emery-Dreifuss Muscular Dystrophy (GeneReviews)',
      label: 'GeneReviews · EDMD 2025',
      url: 'https://europepmc.org/article/MED/20301609',
      type: 'Clinical reference',
      note: 'Ben Yaou, Leturcq, Bonne; Europe PMC record dated September 2025. Summary read: hemizygous FHL1 among EDMD causes; ECG, Holter, and echo at least yearly; avoid succinylcholine and volatile anesthetics; X-linked counseling and prenatal or preimplantation testing.'
    },
    fhl1Aha2024: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy',
      label: 'AHA/ACC · HCM guideline 2024',
      url: 'https://doi.org/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read in full from a publisher PDF. First-degree relatives: ECG and echo screening and cascade genetic testing (class 1); asymptomatic adult relatives rescreened every 3–5 years, modified for malignant family course or symptoms; preconception and prenatal counseling (class 1); sudden death risk assessment in HCM; Danon and other phenocopies.'
    },
    fhl1Esc2023: {
      title: '2023 ESC Guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Arbelo et al., Eur Heart J 2023. Genotype-positive, phenotype-negative relatives followed every 1–3 years before age 60 years and every 3–5 years thereafter. Publisher full text behind a bot check; interval confirmed through two open 2026 reviews (PMC13286647, PMC13573349).'
    },
    fhl1EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling, Pregnancy Heart Team care for mWHO 2.0 class II–III and above, and stopping ACE inhibitors, ARBs, sacubitril/valsartan, MRAs, and SGLT2 inhibitors before pregnancy as contraindicated (section 6.1.1), with beta-blockers continued under fetal growth monitoring and atenolol not recommended (section 5.2.9). Ivabradine is cited from a guideline commentary.'
    },
    fhl1EscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: ACE inhibitors, ARBs, ARNIs, MRAs, ivabradine, and SGLT2 inhibitors not recommended in pregnancy because of fetal risk (class III, level C). Cited for ivabradine.'
    },
    fhl1Hrs2022: {
      title: '2022 HRS expert consensus statement on evaluation and management of arrhythmic risk in neuromuscular disorders (Groh et al., Heart Rhythm 2022; doi 10.1016/j.hrthm.2022.04.022)',
      label: 'HRS · Neuromuscular arrhythmia consensus 2022',
      url: 'https://www.guidelinecentral.com/guideline/1952106/pocket-guide/2736178/',
      type: 'Expert consensus statement (read through official pocket guide)',
      note: 'Its EDMD section covers X-linked emerin disease and LMNA-related LGMD1B; FHL1 is not addressed separately, so its thresholds are not applied to this gene.'
    }
  }
};
