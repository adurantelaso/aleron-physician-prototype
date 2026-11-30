// MEFV, biallelic (familial Mediterranean fever, FMF). One copy is usually a carrier state; covered in "If one copy is affected".
// No genotype-first penetrance estimate exists: every frequency below comes from patients already diagnosed with FMF.
// Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'MEFV',
  meta: {
    full: 'MEFV innate immunity regulator, pyrin',
    sub: 'Familial Mediterranean fever',
    tags: 'FMF familial Mediterranean fever pyrin autoinflammatory periodic fever serositis peritonitis pleuritis arthritis erysipelas-like erythema AA amyloidosis proteinuria kidney failure colchicine anakinra canakinumab IL-1 M694V E148Q exon 10 Armenian Turkish Jewish Arab carrier'
  },
  genotype: 'Biallelic',
  summary: 'Biallelic MEFV variants cause familial Mediterranean fever: recurrent attacks of fever and serositis and, if uncontrolled, renal AA amyloidosis. Lifelong colchicine prevents both. Penetrance depends on genotype and is not established for people found by screening; colchicine starts after a rheumatology diagnosis, not on genotype alone.',
  table: {
    caption: 'Inflammatory and amyloid risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'diagnosed', label: 'Diagnosed patients (%)' },
      { key: 'screened', label: 'Genotype-first carriers (%)' }
    ],
    rows: [
      {
        id: 'abdominal',
        name: 'Abdominal attacks (peritonitis)',
        women: { diagnosed: '90%', screened: 'Not established' },
        men: { diagnosed: '90%', screened: 'Not established' }
      },
      {
        id: 'joint',
        name: 'Joint attacks (arthritis)',
        women: { diagnosed: '75%', screened: 'Not established' },
        men: { diagnosed: '75%', screened: 'Not established' }
      },
      {
        id: 'pleural',
        name: 'Chest attacks (pleuritis)',
        women: { diagnosed: '45%', screened: 'Not established' },
        men: { diagnosed: '45%', screened: 'Not established' }
      },
      {
        id: 'skin',
        name: 'Erysipelas-like erythema',
        women: { diagnosed: '7–40%', screened: 'Not established' },
        men: { diagnosed: '7–40%', screened: 'Not established' }
      },
      {
        id: 'amyloid',
        name: 'Renal AA amyloidosis',
        women: { diagnosed: '11.4%', screened: 'Not established' },
        men: { diagnosed: '11.4%', screened: 'Not established' }
      },
      {
        id: 'proteinuria-on',
        name: 'Amyloid proteinuria within 11 years, colchicine taken regularly',
        women: { diagnosed: '1.7%', screened: 'Not established' },
        men: { diagnosed: '1.7%', screened: 'Not established' }
      },
      {
        id: 'proteinuria-off',
        name: 'Amyloid proteinuria within 9 years, colchicine not taken regularly',
        women: { diagnosed: '48.9%', screened: 'Not established' },
        men: { diagnosed: '48.9%', screened: 'Not established' }
      }
    ],
    note: 'Feature frequencies in clinical FMF, not carrier penetrance. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Penetrance depends on genotype and ancestry: p.Met694Val homozygosity predicts severe, early disease, as do two exon 10 variants at positions 680–694; p.Glu148Gln alone does not support FMF. No genotype-only penetrance, odds ratio, or sex-specific estimate is published.'
    ],
    sections: [
      {
        title: 'Attack features',
        rows: [
          {
            label: 'Diagnosed patients',
            text: 'Also prodrome 50%, protracted arthritis 5%; pericarditis, scrotal swelling, and meningitis uncommon. Attacks last 1–4 days; frequency varies, even within families. Onset usually before age 30 years, about 90% before 20 years.'
          },
          {
            label: 'Genotype-first carriers',
            text: 'Not established; attacks may be mild, unrecognized, or absent.'
          }
        ],
        sources: [ 'mefvClingenAc', 'mefvGeneReviews' ]
      },
      {
        title: 'Renal AA amyloidosis',
        rows: [
          {
            label: 'Diagnosed patients',
            text: '11.4% of 2,482 genetically confirmed patients. Country of recruitment was the leading risk factor (OR 3.2, 95% CI 1.8–5.9), then p.Met694Val homozygosity, proband status, and disease duration. Untreated: up to 60% in Turkish heritage, up to 75% in North African Jews, none in 100 Armenian Americans. Can be the first sign, without attacks.'
          },
          { label: 'Genotype-first carriers', text: 'Not established.' }
        ],
        sources: [ 'mefvTouitou', 'mefvClingenAc', 'mefvShohat' ]
      },
      {
        title: 'Amyloid proteinuria with and without colchicine',
        rows: [
          {
            label: 'Colchicine taken regularly',
            text: '1.7% (90% confidence limits 0.0–11.3%) after 11 years.'
          },
          {
            label: 'Colchicine not taken regularly',
            text: '48.9% (90% confidence limits 18.8–79.0%) after 9 years. Overall nephropathy fell to a third of the pre-colchicine rate.'
          }
        ],
        sources: [ 'mefvZemer' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Test and monitor here; refer to rheumatology for diagnosis and colchicine.',
      summary: 'Urine protein and inflammatory markers are followed for life.',
      steps: [
        {
          title: 'Confirm genotype, look for FMF',
          decision: 'FMF is a clinical diagnosis; genotype sets likelihood and severity.',
          actions: [
            [
              'Two variants reported',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the guidance under ‘If one copy is affected’. With p.Glu148Gln, disease is much less likely.',
              [ 'mefvShare', 'mefvOzen2017', 'mefvGeneReviews' ]
            ],
            [
              'At result',
              'Ask about 1–3 day fevers with abdominal pain, chest pain, joint swelling, or lower-leg rash; relatives with FMF, amyloidosis, or kidney failure; and country of origin.',
              [ 'mefvClingenAc', 'mefvTouitou' ]
            ],
            [
              'At result',
              'When well, check CRP and ESR (serum amyloid A if available), full blood count, liver tests, creatinine, and urinalysis for protein.',
              [ 'mefvClingenAc', 'mefvGeneReviews', 'mefvShare' ]
            ],
            [
              'Proteinuria',
              'Measure urine protein-to-creatinine ratio and kidney function; refer to nephrology and rheumatology for amyloidosis evaluation.',
              [ 'mefvClingenAc' ]
            ],
            [
              'CRP raised between attacks',
              'Repeat when well; persistent elevation suggests subclinical inflammation, an amyloidosis risk factor.',
              [ 'mefvShare', 'mefvOzen2017' ]
            ]
          ]
        },
        {
          title: 'Refer to FMF rheumatology',
          decision: 'Colchicine follows the clinical diagnosis, not the genotype alone.',
          actions: [
            [
              'Attack features present',
              'Rheumatology confirms FMF and starts colchicine at once, as a single or divided daily dose: usual adult start 1–1.5 mg/day, raised for persistent attacks or subclinical inflammation to a maximum of 3 mg/day.',
              [ 'mefvEular2024', 'mefvEular2016', 'mefvOzen2017' ]
            ],
            [
              'Attacks or inflammation persist at maximum tolerated dose despite adherence',
              'Add anakinra or canakinumab. Screen for tuberculosis first.',
              [ 'mefvEular2024', 'mefvOzen2017', 'mefvGeneReviews' ]
            ],
            [
              'No symptoms, p.Met694Val on both copies',
              'SHARE: follow closely and consider treatment. Shohat and Halpern (2011 review) advise lifelong colchicine for this genotype and for p.Met694Val with another pathogenic variant. Rheumatology decides.',
              [ 'mefvShare', 'mefvShohat' ]
            ],
            [
              'No symptoms, other biallelic genotype',
              'Follow; consider colchicine with amyloidosis risk factors: high-risk country of origin, family history of amyloidosis, or persistently raised serum amyloid A or CRP.',
              [ 'mefvShare', 'mefvTouitou' ]
            ],
            [
              'AA amyloidosis',
              'Maximum tolerated colchicine plus biologics as needed, aiming for complete control of serum amyloid A.',
              [ 'mefvEular2024', 'mefvEular2016' ]
            ]
          ]
        },
        {
          title: 'Monitor inflammation, urine, colchicine',
          decision: 'Share results with rheumatology.',
          actions: [
            [
              'On colchicine',
              'Every 6 months: review attacks, adherence, and side effects; check CRP or serum amyloid A, urine protein, and creatinine.',
              [ 'mefvEular2016', 'mefvClingenAc' ]
            ],
            [
              'Not on colchicine',
              'At least yearly: examination, CRP or ESR between attacks, and urine protein. Shohat and Halpern: every 6 months if mildly affected and untreated.',
              [ 'mefvGeneReviews', 'mefvClingenAc', 'mefvShohat' ]
            ],
            [
              'Liver enzymes above twice the upper limit of normal',
              'Reduce the dose and investigate with rheumatology.',
              [ 'mefvEular2016' ]
            ],
            [
              'Reduced kidney function',
              'Toxicity risk rises: watch for muscle symptoms, check CK, and reduce the dose with rheumatology. Overdose can be fatal.',
              [ 'mefvEular2016', 'mefvEular2024' ]
            ],
            [
              'Attack on colchicine',
              'Continue the usual dose and add an NSAID; consider other causes.',
              [ 'mefvEular2024', 'mefvEular2016' ]
            ],
            [
              'Any new drug while on colchicine',
              'Check for interactions first. Avoid strong CYP3A4 or P-glycoprotein inhibitors such as clarithromycin, ketoconazole, ritonavir, and cyclosporine, or reduce the colchicine dose with rheumatology; these combinations have caused fatal toxicity. Watch for myopathy with statins or fibrates.',
              [ 'mefvColchicineLabel' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy, test relatives',
          decision: 'Recessive; carriers are common in Eastern Mediterranean populations.',
          actions: [
            [
              'Conception, pregnancy, breastfeeding',
              'Continue colchicine; it does not require amniocentesis. Review any IL-1 inhibitor with rheumatology before conception.',
              [ 'mefvEular2024', 'mefvEular2016', 'mefvGeneReviews' ]
            ],
            [
              'Siblings',
              '25% chance of the same genotype. Offer testing for both variants for early treatment, especially with p.Met694Val.',
              [ 'mefvGeneReviews', 'mefvShohat' ]
            ],
            [
              'Children and partner',
              'Every child carries one variant. Offer the partner carrier testing, especially if related or of Eastern Mediterranean ancestry; if positive, each child has a 50% chance of two variants.',
              [ 'mefvGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Test and monitor here; refer to rheumatology for diagnosis and colchicine.',
      summary: 'Urine protein and inflammatory markers are followed for life.',
      steps: [
        {
          title: 'Confirm genotype, look for FMF',
          decision: 'FMF is a clinical diagnosis; genotype sets likelihood and severity.',
          actions: [
            [
              'Two variants reported',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the guidance under ‘If one copy is affected’. With p.Glu148Gln, disease is much less likely.',
              [ 'mefvShare', 'mefvOzen2017', 'mefvGeneReviews' ]
            ],
            [
              'At result',
              'Ask about 1–3 day fevers with abdominal pain, chest pain, joint swelling, or lower-leg rash; relatives with FMF, amyloidosis, or kidney failure; and country of origin.',
              [ 'mefvClingenAc', 'mefvTouitou' ]
            ],
            [
              'At result',
              'When well, check CRP and ESR (serum amyloid A if available), full blood count, liver tests, creatinine, and urinalysis for protein.',
              [ 'mefvClingenAc', 'mefvGeneReviews', 'mefvShare' ]
            ],
            [
              'Proteinuria',
              'Measure urine protein-to-creatinine ratio and kidney function; refer to nephrology and rheumatology for amyloidosis evaluation.',
              [ 'mefvClingenAc' ]
            ],
            [
              'CRP raised between attacks',
              'Repeat when well; persistent elevation suggests subclinical inflammation, an amyloidosis risk factor.',
              [ 'mefvShare', 'mefvOzen2017' ]
            ]
          ]
        },
        {
          title: 'Refer to FMF rheumatology',
          decision: 'Colchicine follows the clinical diagnosis, not the genotype alone.',
          actions: [
            [
              'Attack features present',
              'Rheumatology confirms FMF and starts colchicine at once, as a single or divided daily dose: usual adult start 1–1.5 mg/day, raised for persistent attacks or subclinical inflammation to a maximum of 3 mg/day.',
              [ 'mefvEular2024', 'mefvEular2016', 'mefvOzen2017' ]
            ],
            [
              'Attacks or inflammation persist at maximum tolerated dose despite adherence',
              'Add anakinra or canakinumab. Screen for tuberculosis first.',
              [ 'mefvEular2024', 'mefvOzen2017', 'mefvGeneReviews' ]
            ],
            [
              'No symptoms, p.Met694Val on both copies',
              'SHARE: follow closely and consider treatment. Shohat and Halpern (2011 review) advise lifelong colchicine for this genotype and for p.Met694Val with another pathogenic variant. Rheumatology decides.',
              [ 'mefvShare', 'mefvShohat' ]
            ],
            [
              'No symptoms, other biallelic genotype',
              'Follow; consider colchicine with amyloidosis risk factors: high-risk country of origin, family history of amyloidosis, or persistently raised serum amyloid A or CRP.',
              [ 'mefvShare', 'mefvTouitou' ]
            ],
            [
              'AA amyloidosis',
              'Maximum tolerated colchicine plus biologics as needed, aiming for complete control of serum amyloid A.',
              [ 'mefvEular2024', 'mefvEular2016' ]
            ]
          ]
        },
        {
          title: 'Monitor inflammation, urine, colchicine',
          decision: 'Share results with rheumatology.',
          actions: [
            [
              'On colchicine',
              'Every 6 months: review attacks, adherence, and side effects; check CRP or serum amyloid A, urine protein, and creatinine.',
              [ 'mefvEular2016', 'mefvClingenAc' ]
            ],
            [
              'Not on colchicine',
              'At least yearly: examination, CRP or ESR between attacks, and urine protein. Shohat and Halpern: every 6 months if mildly affected and untreated.',
              [ 'mefvGeneReviews', 'mefvClingenAc', 'mefvShohat' ]
            ],
            [
              'Liver enzymes above twice the upper limit of normal',
              'Reduce the dose and investigate with rheumatology.',
              [ 'mefvEular2016' ]
            ],
            [
              'Reduced kidney function',
              'Toxicity risk rises: watch for muscle symptoms, check CK, and reduce the dose with rheumatology. Overdose can be fatal.',
              [ 'mefvEular2016', 'mefvEular2024' ]
            ],
            [
              'Attack on colchicine',
              'Continue the usual dose and add an NSAID; consider other causes.',
              [ 'mefvEular2024', 'mefvEular2016' ]
            ],
            [
              'Any new drug while on colchicine',
              'Check for interactions first. Avoid strong CYP3A4 or P-glycoprotein inhibitors such as clarithromycin, ketoconazole, ritonavir, and cyclosporine, or reduce the colchicine dose with rheumatology; these combinations have caused fatal toxicity. Watch for myopathy with statins or fibrates.',
              [ 'mefvColchicineLabel' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy, test relatives',
          decision: 'Recessive; carriers are common in Eastern Mediterranean populations.',
          actions: [
            [
              'Planning a pregnancy with a partner',
              'Continue colchicine; reduce or stop only if it causes a low sperm count.',
              [ 'mefvEular2016' ]
            ],
            [
              'Siblings',
              '25% chance of the same genotype. Offer testing for both variants for early treatment, especially with p.Met694Val.',
              [ 'mefvGeneReviews', 'mefvShohat' ]
            ],
            [
              'Children and partner',
              'Every child carries one variant. Offer the partner carrier testing, especially if related or of Eastern Mediterranean ancestry; if positive, each child has a 50% chance of two variants.',
              [ 'mefvGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: {
    title: 'Other FMF guidance',
    items: [
      {
        name: 'Chronic arthritis or sacroiliitis',
        text: 'DMARDs, joint injections, or biologics may be added; rheumatology leads.',
        sources: [ 'mefvEular2016', 'mefvEular2024' ]
      },
      {
        name: 'Protracted febrile myalgia',
        text: 'Glucocorticoids; NSAIDs and IL-1 blockade are options.',
        sources: [ 'mefvEular2016' ]
      },
      {
        name: 'Kidney failure from amyloidosis',
        text: 'Standard care including transplantation. Cyclosporin may trigger attacks and harm graft survival.',
        sources: [ 'mefvShohat', 'mefvClingenAc' ]
      }
    ]
  },
  closingNote: 'If rheumatology already treats FMF, agree who checks urine protein and how often.',
  details: [
    {
      title: 'Severity',
      text: 'Amyloidosis leads to nephrotic syndrome and kidney failure. Untreated FMF raises infertility risk; diagnostic delay is linked to more amyloidosis.',
      sources: [ 'mefvClingenAc', 'mefvShohat', 'mefvGeneReviews' ]
    },
    {
      title: 'What treatment changes',
      text: 'Colchicine stabilized or reversed proteinuria in most patients without nephrotic syndrome. Up to 5% do not respond and 2–5% cannot tolerate it; IL-1 inhibitors gave complete responses in 67.5–76.5%.',
      sources: [ 'mefvZemer', 'mefvOzen2017', 'mefvClingenAc' ]
    },
    {
      title: 'Genotype and ancestry',
      text: 'Biallelic variants in about 85% of Mediterranean-origin patients meeting clinical criteria; in a different patient group, only one variant in about 20% of clinically diagnosed patients, so the figures do not sum. p.Met694Val dominates in North African Jews.',
      sources: [ 'mefvClingenAc', 'mefvTouitou' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive, semidominant (February 2022). Colchicine scored for serositis (10CA) and amyloidosis (9CB); actionability assertion pending.',
      sources: [ 'mefvClingen', 'mefvClingenAc' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'Usually a carrier state: no colchicine or routine monitoring if asymptomatic. A minority, particularly with p.Met694Val, have milder symptoms or raised inflammatory markers; some variants cause a dominant pyrin-associated disease. Refer a symptomatic heterozygote to rheumatology for a colchicine trial (response in 84% of 25). If the partner also carries a variant, each pregnancy has a 25% chance of a biallelic child.',
    sources: [ 'mefvClingenAd', 'mefvGeneReviews', 'mefvShare', 'mefvOzen2017', 'mefvClingen' ]
  },
  notes: [
    'Treatment follows the EULAR/PReS 2024 update (Ozen et al., Ann Rheum Dis 2025), read through its abstract and the RheumNow summary because the full text sat behind a publisher redirect, and the EULAR 2016 recommendations, read through the tables reproduced in Ozen, Batu, and Demir (Front Immunol 2017) because the journal page returned an access error. No 2022 EULAR FMF update was found; the 2024 update replaced the 2016 set. Genotype interpretation follows SHARE 2015, read through the same review.',
    'Read secondhand: GeneReviews FMF (Deuitch et al., current revision) as its Europe PMC abstract, because NCBI Bookshelf showed a bot check; the attack-feature frequencies through the ClinGen actionability report, which summarizes the December 2016 GeneReviews version under earlier authors. Touitou 2007, Zemer 1986, and Shohat 2011 were read as abstracts.',
    'The monitoring interval for untreated biallelic adults differs by source: ClinGen and GeneReviews say at least yearly, Shohat and Halpern every 6 months for mildly affected untreated people. The colchicine decision in an asymptomatic biallelic adult is a specialist judgment that depends on genotype, ancestry, family history, and inflammatory markers. Frequencies come from diagnosed patients in high-prevalence countries and overstate risk for a carrier found by screening.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'mefvEular2024',
    'mefvRheumnow',
    'mefvEular2016',
    'mefvOzen2017',
    'mefvShare',
    'mefvGeneReviews',
    'mefvClingenAc'
  ],
  sources: {
    mefvEular2024: {
      title: 'EULAR/PReS endorsed recommendations for the management of familial Mediterranean fever (FMF): 2024 update',
      label: 'EULAR/PReS · FMF 2024 update',
      url: 'https://doi.org/10.1016/j.ard.2025.01.028',
      type: 'European clinical recommendations',
      note: 'Ozen et al., Ann Rheum Dis 2025;84:899–909. Read as abstract and through the RheumNow summary. Colchicine from clinical diagnosis, single or divided dosing, maximum 2 mg/day in children and 3 mg/day in adults; IL-1 inhibitors for inadequate response; continue usual dose plus NSAIDs during attacks; complete control of serum amyloid A in amyloidosis; continue colchicine in conception, pregnancy, and lactation; overdose can be fatal; adherence central.'
    },
    mefvRheumnow: {
      title: '2024 management familial Mediterranean fever recommendations',
      label: 'RheumNow · EULAR/PReS 2024 summary',
      url: 'https://rheumnow.com/news/2024-management-familial-mediterranean-fever-recommendations',
      type: 'Secondary summary of guideline',
      note: 'Summary of the 2024 recommendations used because the full text was not accessible.'
    },
    mefvEular2016: {
      title: 'EULAR recommendations for the management of familial Mediterranean fever',
      label: 'EULAR · FMF 2016',
      url: 'https://doi.org/10.1136/annrheumdis-2015-208690',
      type: 'European clinical recommendations',
      note: 'Ozen et al., Ann Rheum Dis 2016;75:644–651. Read through the recommendation table in Ozen 2017. Colchicine on clinical diagnosis (A); monitor response, toxicity, and adherence every 6 months (D); reduce dose for liver enzymes above twice normal (D); toxicity with reduced kidney function, monitor CK (C); NSAIDs during attacks (C); continue in pregnancy and lactation (C); men need not stop before conception (C); arthritis and protracted febrile myalgia management.'
    },
    mefvOzen2017: {
      title: 'Familial Mediterranean fever: recent developments in pathogenesis and new recommendations for management',
      label: 'Ozen, Batu, Demir · Front Immunol 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5362626/',
      type: 'Narrative review',
      note: 'Read in part. Reproduces the EULAR 2016 and SHARE 2015 recommendation tables; heterozygotes can express FMF; colchicine non-response up to 5% and intolerance 2–5%; IL-1 inhibitor complete response 76.5% (anakinra) and 67.5% (canakinumab).'
    },
    mefvShare: {
      title: 'Evidence-based recommendations for genetic diagnosis of familial Mediterranean fever',
      label: 'SHARE · FMF genetic diagnosis 2015',
      url: 'https://doi.org/10.1136/annrheumdis-2014-206844',
      type: 'European consensus recommendations',
      note: 'Giancane et al., Ann Rheum Dis 2015;74:635–641. Read through Ozen 2017. FMF is a clinical diagnosis; p.Met694Val homozygosity predicts severe, early disease; two exon 10 variants at positions 680–694 raise risk of severe disease; p.Glu148Gln alone does not support FMF; asymptomatic p.Met694Val homozygotes evaluated and followed closely (A); asymptomatic biallelic carriers with amyloidosis risk factors followed and treatment considered (B).'
    },
    mefvGeneReviews: {
      title: 'Familial Mediterranean Fever',
      label: 'GeneReviews · FMF',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1227/',
      type: 'Clinical reference',
      note: 'Deuitch, Chavez De Paz Solis, Stone, Ombrello, and Aksentijevich, current revision. Read as Europe PMC abstract. Diagnosis needs suggestive findings with biallelic variants; colchicine and IL-1 inhibitors; annual examination, acute phase reactants, blood count, liver and kidney tests, and urinalysis; tuberculosis screening on IL-1 inhibitors; test at-risk siblings; most heterozygotes asymptomatic, some with raised acute phase reactants or a dominant pyrin-associated disease.'
    },
    mefvShohat: {
      title: 'Familial Mediterranean fever: a review',
      label: 'Shohat and Halpern · Genet Med 2011',
      url: 'https://doi.org/10.1097/GIM.0b013e3182060456',
      type: 'Clinical review',
      note: 'Abstract read; by the earlier GeneReviews authors. Amyloidosis can be the first manifestation (type 2 FMF); lifelong colchicine for p.Met694Val homozygotes or compound heterozygotes with p.Met694Val; mildly affected people without p.Met694Val treated or checked for proteinuria every 6 months; family testing; transplantation for kidney failure.'
    },
    mefvTouitou: {
      title: 'Country as the primary risk factor for renal amyloidosis in familial Mediterranean fever',
      label: 'Touitou et al. · Arthritis Rheum 2007',
      url: 'https://doi.org/10.1002/art.22507',
      type: 'International registry study',
      note: 'Abstract read. 2,482 genetically confirmed patients, 14 countries; amyloid nephropathy 11.4%; country of recruitment OR 3.2 (1.8–5.9), then p.Met694Val homozygosity, proband status, and disease duration.'
    },
    mefvZemer: {
      title: 'Colchicine in the prevention and treatment of the amyloidosis of familial Mediterranean fever',
      label: 'Zemer et al. · NEJM 1986',
      url: 'https://doi.org/10.1056/NEJM198604173141601',
      type: 'Prospective cohort study',
      note: 'Abstract read. 1,070 patients followed 4–11 years; cumulative proteinuria 1.7% after 11 years with adherence against 48.9% after 9 years without; proteinuria stabilized or resolved in most of 86 patients without nephrotic syndrome.'
    },
    mefvClingenAc: {
      title: 'Familial Mediterranean fever (autosomal recessive): adult actionability summary report',
      label: 'ClinGen · Actionability AC101',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC101',
      type: 'Curation database',
      note: 'Version 1.2.2, literature to May 2016, under revision; assertion pending. Feature frequencies from GeneReviews; 85% biallelic among clinically diagnosed patients; amyloidosis 11.4% and untreated up to 60–75%; colchicine prevents amyloidosis; initial urinalysis for protein; annual examination and urine protein; follow asymptomatic p.Met694Val homozygotes closely; cyclosporin caution.'
    },
    mefvClingenAd: {
      title: 'Familial Mediterranean fever (autosomal dominant): adult actionability summary report',
      label: 'ClinGen · Actionability AC102',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC102',
      type: 'Curation database',
      note: 'Version 1.2.2, assertion pending. Heterozygotes usually asymptomatic or milder; colchicine trial for symptomatic heterozygotes, with complete or partial response in 21 of 25 (84%); no lifelong treatment without a clinical diagnosis.'
    },
    mefvColchicineLabel: {
      title: 'COLCRYS (colchicine, USP) tablets: prescribing information',
      label: 'FDA label · Colcrys',
      url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/022352s022lbl.pdf',
      type: 'Drug prescribing information',
      note: 'Revised 12/2015. Life-threatening and fatal interactions with P-gp and strong CYP3A4 inhibitors (clarithromycin, ketoconazole, ritonavir, cyclosporine named); dose adjustment tables; statins, fibrates, and cyclosporine may potentiate myopathy; FMF adult dose 1.2–2.4 mg/day.'
    },
    mefvClingen: {
      title: 'MEFV gene-disease validity',
      label: 'ClinGen · MEFV',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:6998',
      type: 'Curation database',
      note: 'Familial Mediterranean fever, semidominant: Definitive (General Gene Curation GCEP, February 23, 2022).'
    }
  }
};
