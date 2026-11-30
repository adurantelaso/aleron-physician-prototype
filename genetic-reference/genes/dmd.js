// DMD record for the Aleron genetic reference (Invitae test 16001). X-linked page:
// hemizygous men and heterozygous women have separate risk columns and plans.
export default {
  symbol: 'DMD',
  meta: {
    full: 'Dystrophin',
    sub: 'Dystrophinopathy',
    tags: 'Duchenne Becker muscular dystrophy dilated cardiomyopathy DCM X-linked carrier women dystrophinopathy CK myopathy heart failure'
  },
  genotype: 'X-linked · Hemizygous men, heterozygous women',
  summary: 'Men found on a panel usually have Becker-type muscular dystrophy or a dystrophin cardiomyopathy with little weakness. Carrier women rarely have weakness but carry a lifelong dilated cardiomyopathy risk that rises with age.',
  table: {
    caption: 'Cardiac and muscle risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Frequency in adult cohorts (%)' },
      { key: 'onset', label: 'Mean age at onset (years)' }
    ],
    rows: [
      {
        id: 'cardiomyopathy',
        name: 'Cardiac involvement',
        women: {
          freq: '8% DCM by strict echo criteria in Duchenne-family carriers (0 of 44 in Becker families; 5.4% overall)',
          onset: 'Not established'
        },
        men: {
          freq: '69% transitional or advanced cardiac involvement at age 41 or older',
          onset: '32 years (advanced findings)'
        }
      },
      {
        id: 'lv-dilation',
        name: 'Left ventricular dilation without cardiomyopathy',
        women: { freq: '18%', onset: 'Not established' },
        men: { freq: 'Not available', onset: 'Not established' }
      },
      {
        id: 'fibrosis',
        name: 'Myocardial fibrosis on cardiac MRI',
        women: { freq: '35–65%', onset: 'Not established', preliminary: true },
        men: { freq: 'Not available', onset: 'Not established' }
      },
      {
        id: 'weakness',
        name: 'Skeletal muscle weakness',
        women: { freq: '17%', onset: 'Not established' },
        men: { freq: '94% at age 41 or older', onset: '20 years' }
      },
      {
        id: 'ambulation',
        name: 'Loss of independent walking',
        women: { freq: 'Not established', onset: 'Not established' },
        men: { freq: '47% at age 41 or older', onset: '33 years' }
      }
    ],
    note: 'Women: carrier relatives of affected boys. Men: Becker cohorts; onset is the mean among those affected. Definitions of cardiac involvement differ between columns. † Small imaging studies summarized in a 2024 review.'
  },
  riskDetails: {
    notes: [
      'Cohorts are family-ascertained; Becker age groups are small (31–38 men aged 41 years or older) with varying definitions. Panel-found carriers may be milder. An unestablished figure does not mean zero risk.'
    ],
    sections: [
      {
        title: 'Cardiac involvement',
        rows: [
          {
            label: 'Women',
            text: 'Dilated cardiomyopathy in 7 of 85 DMD carriers (8%) aged 18–60 years and none of 44 Becker carriers; only 38% of 129 had an entirely normal heart. At median 9-year follow-up of 99, 11 had DCM (10 DMD, 1 Becker carriers; 9 new); one died of heart failure at 57 years. Cardiac involvement 8.5–12% across 7 echocardiographic studies. Under a broader definition, 84% of 197 Italian carriers had preclinical or overt involvement, 55% at 5–16 years and 90% above 16 years.'
          },
          {
            label: 'Men',
            text: 'Becker, transitional or advanced cardiac involvement: 69% (25 of 36) at 41 years or older, 37% (19 of 51) at 18–40 years, 8% (1 of 12) under 18 years; mean age at advanced findings 31.9 years (SD 13.4; 176 men), at transitional findings 29.4 years (10 men). Japanese men with in-frame deletions: of 178 with an echocardiogram at first survey (225 in the cohort), 31.6% had LVEF below 55%; 40% of these were under 30 years. Dystrophin cardiomyopathy without significant weakness (X-linked DCM 3B) also occurs.'
          }
        ],
        sources: [ 'dmdHoogerwaardNmd', 'dmdSchade', 'dmdCarrierReview', 'dmdPolitano', 'dmdMickle', 'dmdNakamura' ]
      },
      {
        title: 'Left ventricular dilation without cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: '18% of 129 carriers (19% DMD, 16% Becker). 2.5–19% across studies; systolic dysfunction in up to 62–75% in two small series.'
          },
          { label: 'Men', text: 'Counted within cardiac involvement.' }
        ],
        sources: [ 'dmdHoogerwaardNmd', 'dmdCarrierReview', 'dmdMickle' ]
      },
      {
        title: 'Myocardial fibrosis on cardiac MRI',
        rows: [
          {
            label: 'Women',
            text: 'Late gadolinium enhancement in 35–65% (studies of 5–36 women), typically subepicardial inferolateral; LV systolic dysfunction 14–40%. 47% had at least one positive CMR finding in a 2016 study.'
          },
          { label: 'Men', text: 'Not available for Becker.' }
        ],
        sources: [ 'dmdCarrierReview', 'dmdBirnkrant2' ]
      },
      {
        title: 'Skeletal muscle weakness',
        rows: [
          {
            label: 'Women',
            text: '22 of 129 (17%), mild to moderately severe; 22% had weakness, DCM, or both, 40% counting LV dilation. Myalgia, cramps, and exercise intolerance are more common. Rarely a Duchenne or Becker phenotype from skewed X inactivation.'
          },
          {
            label: 'Men',
            text: 'Becker: 64.5% under 18 years, 78.9% at 18–40 years, 93.6% (29 of 31) at 41 years or older; mean onset 19.9 years (SD 11.7).'
          }
        ],
        sources: [ 'dmdHoogerwaardLancet', 'dmdCarrierReview', 'dmdGeneReviews', 'dmdMickle' ]
      },
      {
        title: 'Loss of independent walking',
        rows: [
          { label: 'Women', text: 'Only in rare carriers with a Duchenne or Becker phenotype.' },
          {
            label: 'Men',
            text: 'Becker: 4.1% under 18 years, 15.1% at 18–40 years, 47.4% (18 of 38) at 41 years or older; mean age 33.3 years. Respiratory support in 33.3% (9 of 27) at 41 years or older.'
          }
        ],
        sources: [ 'dmdGeneReviews', 'dmdMickle' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate lifelong cardiac screening here; refer abnormal hearts and weakness.',
      summary: 'Each child has a 50% chance of inheriting the variant.',
      steps: [
        {
          title: 'Start and schedule cardiac screening',
          decision: 'Send any abnormal result to cardiology.',
          actions: [
            [
              'At result',
              'ECG and cardiac imaging, preferably cardiac MRI, otherwise echocardiography (HRS class I).',
              [ 'dmdBirnkrant2', 'dmdHrs2022' ]
            ],
            [
              'Normal baseline, no symptoms',
              'Repeat ECG and imaging every 3–5 years; no carrier-specific interval is established.',
              [ 'dmdBirnkrant2', 'dmdGeneReviews', 'dmdCarrierReview' ]
            ],
            [
              'New dyspnea, palpitations, chest discomfort, edema, or syncope',
              'Repeat ECG and imaging now.',
              [ 'dmdCarrierReview' ]
            ],
            [
              'Each visit',
              'Ask about cardiac and muscle symptoms. Involvement rises from the fourth decade; systolic dysfunction can be silent.',
              [ 'dmdCarrierReview', 'dmdPolitano' ]
            ]
          ]
        },
        {
          title: 'Refer abnormal cardiac findings',
          decision: 'Cardiology chooses drugs, monitoring, and devices.',
          actions: [
            [
              'LV dilation, reduced ejection fraction, or late gadolinium enhancement',
              'Cardiology, ideally with neuromuscular experience. ACE inhibitor (or ARB) and beta-blocker for LV systolic dysfunction even without symptoms. With late enhancement but normal function, some experts add an ACE inhibitor and a mineralocorticoid receptor antagonist, extrapolated from Duchenne; no carrier data or guideline support this. Cardiology decides.',
              [ 'dmdCarrierReview', 'dmdHrs2022', 'dmdClinGenDcm' ]
            ],
            [ 'LV dilation or DCM', 'Follow up at least yearly.', [ 'dmdHoogerwaardNmd' ] ],
            [
              'Heart failure despite treatment',
              'Advanced heart failure center; transplantation has succeeded in carriers.',
              [ 'dmdCarrierReview' ]
            ]
          ]
        },
        {
          title: 'Check for muscle involvement',
          decision: 'Refer when symptoms limit activity.',
          actions: [
            [
              'Every 2–3 years',
              'Ask about and examine for proximal weakness, myalgia, cramps, and exercise intolerance.',
              [ 'dmdGeneReviews', 'dmdCarrierReview' ]
            ],
            [
              'Weakness, or limiting myalgia and cramps',
              'Neuromuscular clinic; exercise as tolerated, stretching, physical therapy. Normal CK does not exclude involvement (sensitivity 33.3%).',
              [ 'dmdGeneReviews', 'dmdCarrierReview', 'dmdHoogerwaardLancet' ]
            ],
            [
              'Before general anesthesia',
              'Tell the anesthetist; succinylcholine and inhalational agents harm affected males, and carrier risk is not established.',
              [ 'dmdBirnkrant2', 'dmdBrandsema' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy; test the family',
          decision: 'Extend testing through the maternal line.',
          actions: [
            [
              'Planning pregnancy',
              'Evaluate heart and muscle before conception or early in pregnancy. Cardiology pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (modified WHO 2.0 class II–III and above); with DCM, shared care with cardiology and high-risk obstetrics.',
              [ 'dmdGeneReviews', 'dmdEscPregnancy' ]
            ],
            [
              'Planning pregnancy while on heart failure drugs',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'dmdEscPregnancy', 'dmdEscPregnancyReview' ]
            ],
            [
              'Reproductive counseling',
              'Each son has a 50% chance of being affected, usually like affected males in the family; each daughter a 50% chance of being a carrier. Prenatal testing available; preimplantation testing may be possible.',
              [ 'dmdGeneReviews' ]
            ],
            [
              'Mother, sisters, maternal aunts, and daughters',
              'Test; carriers need the same cardiac screening. About 30% of Duchenne cases are new, so the mother may test negative.',
              [ 'dmdGeneReviews', 'dmdCarrierReview' ]
            ],
            [
              'Brothers, sons, or maternal male relatives with the variant',
              'Neuromuscular and cardiac evaluation.',
              [ 'dmdGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate cardiac surveillance and drug safety here; refer to define and treat phenotype.',
      summary: 'Assumes an adult without a Duchenne course.',
      steps: [
        {
          title: 'Confirm the variant and phenotype',
          decision: 'The clinical phenotype decides.',
          actions: [
            [
              'At result',
              'Ask whether the variant is in-frame (usually Becker-type) or out-of-frame (usually Duchenne).',
              [ 'dmdMickle', 'dmdGeneReviews' ]
            ],
            [
              'At result',
              'CK, muscle history, and examination. A highly raised CK outside rhabdomyolysis supports a dystrophinopathy.',
              [ 'dmdBrandsema', 'dmdGeneReviews' ]
            ],
            [
              'Weakness, cramps, or raised CK',
              'Neuromuscular clinic for strength, respiratory status, and rehabilitation.',
              [ 'dmdGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Schedule cardiac surveillance',
          decision: 'Cardiology sets the cadence once disease appears.',
          actions: [
            [
              'At result',
              'ECG and cardiac MRI or echocardiogram, even without symptoms (HRS class I).',
              [ 'dmdHrs2022', 'dmdGeneReviews' ]
            ],
            [
              'Every year',
              'Cardiology review with ECG and echocardiogram or cardiac MRI, and before major surgery; more often once fibrosis or dysfunction appears.',
              [ 'dmdGeneReviews', 'dmdBirnkrant2' ]
            ],
            [
              'Ventricular dysfunction or fibrosis',
              '24-hour Holter at least yearly.',
              [ 'dmdGeneReviews', 'dmdBirnkrant2' ]
            ],
            [
              'Palpitations, presyncope, or syncope with nondiagnostic ECG and Holter',
              'Implantable cardiac monitor is reasonable (HRS class IIa).',
              [ 'dmdHrs2022' ]
            ]
          ]
        },
        {
          title: 'Refer treatment and device decisions',
          decision: 'Continue therapy here; check adherence, blood pressure, and potassium.',
          actions: [
            [
              'LV dysfunction, abnormal chamber size, or fibrosis',
              'Guideline-directed heart failure therapy (HRS class I): ACE inhibitor or ARB first-line, beta-blocker once dysfunction appears.',
              [ 'dmdHrs2022', 'dmdBirnkrant2' ]
            ],
            [
              'LVEF 35% or less despite therapy',
              'ICD reasonable if consistent with goals of care (class IIa); indicated after sustained VT or VF (class I).',
              [ 'dmdHrs2022' ]
            ],
            [
              'Third-degree or advanced second-degree AV block, or symptomatic bradycardia',
              'Permanent pacemaker if consistent with goals of care (class I).',
              [ 'dmdHrs2022' ]
            ],
            [
              'Atrial fibrillation or flutter',
              'Anticoagulate by standard risk criteria (class I).',
              [ 'dmdHrs2022' ]
            ]
          ]
        },
        {
          title: 'Prevent anesthetic and drug harm',
          decision: 'Chart these cautions for every prescriber and anesthetist.',
          actions: [
            [
              'General anesthesia',
              'Avoid succinylcholine and inhalational anesthetics (fatal rhabdomyolysis and hyperkalemia). Cardiology and respiratory review with ECG and imaging before major procedures.',
              [ 'dmdBirnkrant2', 'dmdGeneReviews' ]
            ],
            [
              'Considering a statin',
              'Statins may worsen weakness and cause rhabdomyolysis; discuss with the neuromuscular team first.',
              [ 'dmdGeneReviews' ]
            ],
            [
              'Taking corticosteroids',
              'Do not stop abruptly; stress-dose for illness or surgery.',
              [ 'dmdGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Start with daughters and the maternal line.',
          actions: [
            [
              'Daughters',
              'Every daughter is a carrier needing adult cardiac screening; sons do not inherit it. Genetic counseling.',
              [ 'dmdGeneReviews' ]
            ],
            [
              'Mother, sisters, and maternal aunts',
              'Test; carriers start cardiac screening.',
              [ 'dmdGeneReviews', 'dmdCarrierReview' ]
            ],
            [
              'Brothers and maternal male relatives with the variant',
              'Neuromuscular and cardiac evaluation.',
              [ 'dmdGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Carrier women without findings have no routine Holter, pulmonary function, or CK schedule.',
    sources: [ 'dmdGeneReviews', 'dmdBirnkrant2' ]
  },
  otherGuidance: null,
  closingNote: 'For men with established disease, coordinate with the treating cardiologist and neuromuscular team.',
  details: [
    {
      title: 'Severity',
      text: 'Becker: mean age at death 55.6 years (SD 19.4) among men who died (13 men in 8 studies). Carrier women rarely die of heart disease, but heart failure and sudden deaths (2.6–4% in two series) and transplants in women in their twenties are reported, sometimes after pregnancy.',
      sources: [ 'dmdMickle', 'dmdCarrierReview' ]
    },
    {
      title: 'Phenotype spectrum',
      text: 'Heart and muscle involvement do not run in parallel; cardiomyopathy can lead in mild Becker disease.',
      sources: [ 'dmdGeneReviews', 'dmdMickle', 'dmdCarrierReview' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for progressive muscular dystrophy including Duchenne, Becker, and DCM 3B (November 2024), haploinsufficiency sufficient. DMD-related DCM strongly actionable (August 2025).',
      sources: [ 'dmdClinGen', 'dmdClinGenDcm' ]
    },
    {
      title: 'Why carrier women differ',
      text: "Expression tracks X inactivation. Variant type does not predict a woman's heart risk.",
      sources: [ 'dmdCarrierReview', 'dmdHoogerwaardNmd' ]
    },
    {
      title: 'Treatment if cardiomyopathy develops',
      text: 'Standard heart failure therapy. In Duchenne, eplerenone slowed decline in myocardial strain in a randomized trial; ventricular assist devices and, case by case, transplantation. Evidence in carrier women is observational.',
      sources: [ 'dmdBirnkrant2', 'dmdCarrierReview' ]
    }
  ],
  otherGenotype: {
    title: 'If a woman has two affected copies',
    text: "Two DMD variants, or one with an X-autosome translocation or Turner syndrome, can cause male-type disease. Rare. The carrier figures above underestimate her risk. Refer to neuromuscular care and cardiology and use the men's plan under their direction.",
    sources: [ 'dmdCarrierReview', 'dmdGeneReviews' ]
  },
  notes: [
    "The carrier screening schedule follows the 2018 DMD care considerations (Birnkrant et al., part 2, read in full on PMC) and GeneReviews Dystrophinopathies (Duvuru et al., Europe PMC record dated September 2026), whose published summary was read through Europe PMC because the NCBI Bookshelf full text sat behind a bot check. The men's schedule follows GeneReviews and the 2022 HRS expert consensus on arrhythmic risk in neuromuscular disorders, read through its Guideline Central pocket guide because the journal text was behind a bot check.",
    "The 2017 AHA scientific statement on cardiac involvement in neuromuscular disease and the 2023 ESC cardiomyopathy guideline could not be opened (publisher bot checks) and are not reflected, except where ClinGen's DCM actionability report quotes ESC 2023. The care considerations were written for Duchenne; applying their cardiac cadence to adult Becker-type men follows GeneReviews.",
    "Carrier figures come from family-ascertained cohorts and small imaging studies, and Becker figures from pooled individual patient data with small age groups and variable definitions; a carrier found by panel testing may be milder. Figures are point prevalence or cumulative frequency, not remaining risk at the patient's current age.",
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'dmdBirnkrant2', 'dmdGeneReviews', 'dmdHrs2022', 'dmdClinGenDcm', 'dmdMickle' ],
  sources: {
    dmdGeneReviews: {
      title: 'Dystrophinopathies (GeneReviews)',
      label: 'GeneReviews · Dystrophinopathies 2026',
      url: 'https://europepmc.org/article/MED/20301298',
      type: 'Clinical reference',
      note: 'Duvuru, Cunningham, Colvin, Veerapandiyan; Europe PMC record dated September 2026. Summary read: carrier women ECG and cardiac imaging every 3–5 years from the 2nd to 3rd decade and skeletal assessment every 2–3 years; affected males yearly ECG and echo or CMR and Holter with dysfunction; statin and succinylcholine cautions; corticosteroid stress dosing; pregnancy and family testing. Full text behind an NCBI bot check.'
    },
    dmdBirnkrant2: {
      title: 'Diagnosis and management of Duchenne muscular dystrophy, part 2: respiratory, cardiac, bone health, and orthopaedic management',
      label: 'Birnkrant et al. · Lancet Neurol 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5889091/',
      type: 'International care considerations',
      note: 'Read in full. Carrier women: baseline ECG and imaging, preferably CMR, in early adulthood, then every 3–5 years; 47% of carriers had a positive CMR finding in a 2016 study. Affected males: yearly cardiac assessment, Holter once LV dysfunction or fibrosis appears, ACE inhibitor or ARB, beta-blocker, eplerenone trial. Avoid inhalational anesthetics and succinylcholine.'
    },
    dmdHrs2022: {
      title: '2022 HRS expert consensus statement on evaluation and management of arrhythmic risk in neuromuscular disorders (Groh et al., Heart Rhythm 2022; doi 10.1016/j.hrthm.2022.04.022)',
      label: 'HRS · Neuromuscular arrhythmia consensus 2022',
      url: 'https://www.guidelinecentral.com/guideline/1952106/pocket-guide/2736178/',
      type: 'Expert consensus statement (read through official pocket guide)',
      note: 'DMD and Becker: cardiac evaluation with ECG, ambulatory ECG, and imaging at diagnosis with periodic retesting (class I); carrier women screening imaging in adulthood (class I); heart failure therapy (class I); pacemaker for advanced AV block (class I); ICD for LVEF 35% or less (class IIa); anticoagulation for AF per standard criteria (class I). Read through Guideline Central; journal text behind a bot check.'
    },
    dmdCarrierReview: {
      title: 'Heart disease in mothers of children with Duchenne muscular dystrophy',
      label: 'da Silva · Curr Cardiol Rev 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11440328/',
      type: 'Narrative review',
      note: 'Read in full. Carrier cardiac involvement 8.5–12% across 7 studies; LV dilation 2.5–19%; CMR fibrosis 35–65%; age-related rise; evaluation every 3–5 years; ACE inhibitor and beta-blocker for systolic dysfunction; CK sensitivity 33.3%; about 30% of Duchenne de novo; transplant and death in carriers.'
    },
    dmdHoogerwaardNmd: {
      title: 'Cardiac involvement in carriers of Duchenne and Becker muscular dystrophy',
      label: 'Hoogerwaard et al. · Neuromuscul Disord 1999',
      url: 'https://doi.org/10.1016/S0960-8966(99)00018-8',
      type: 'Cross-sectional cohort study',
      note: 'Abstract read. 129 Dutch carriers aged 18–60 years: DCM in 7 DMD carriers (8%), none in Becker carriers; LV dilation 18%; 38% entirely normal; no genotype association; yearly follow-up advised once LV dilation or DCM is present.'
    },
    dmdHoogerwaardLancet: {
      title: 'Signs and symptoms of Duchenne muscular dystrophy and Becker muscular dystrophy among carriers in The Netherlands: a cohort study',
      label: 'Hoogerwaard et al. · Lancet 1999',
      url: 'https://doi.org/10.1016/S0140-6736(98)10028-4',
      type: 'Cross-sectional cohort study',
      note: 'Abstract read. 129 carriers (85 DMD, 44 Becker): 17% muscle weakness, 22% symptomatic, 40% counting LV dilation.'
    },
    dmdSchade: {
      title: 'Cardiac abnormalities in a follow-up study on carriers of Duchenne and Becker muscular dystrophy',
      label: 'Schade van Westrum et al. · Neurology 2011',
      url: 'https://doi.org/10.1212/WNL.0b013e318221ad14',
      type: 'Cohort follow-up study',
      note: "Abstract read; full text closed access. 99 carriers followed a median 9 years: 11 with DCM (10 DMD, 1 Becker), 9 new; one heart failure death at 57 years. The abstract gives no age at DCM; a review's median 53 years could not be checked and is not used."
    },
    dmdPolitano: {
      title: 'Development of cardiomyopathy in female carriers of Duchenne and Becker muscular dystrophies',
      label: 'Politano et al. · JAMA 1996',
      url: 'https://doi.org/10.1001/jama.1996.03530410049032',
      type: 'Cohort study',
      note: 'Abstract read. 197 carriers aged 5–60 years followed yearly: preclinical or clinical myocardial involvement in 84.3%, 54.5% at 5–16 years and 90.2% above 16 years.'
    },
    dmdMickle: {
      title: 'The natural history of Becker muscular dystrophy: a systematic literature review',
      label: 'Mickle et al. · J Neuromuscul Dis 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13438641/',
      type: 'Systematic review with pooled individual patient data',
      note: 'Read in full. At 41 years or older: weakness 93.6%, cardiac involvement 69.4%, loss of ambulation 47.4%, ventilation 33.3%. Mean ages among affected: weakness 19.9, cardiac involvement 31.9, loss of ambulation 33.3, death 55.6 years. Reading-frame rule and its exceptions.'
    },
    dmdNakamura: {
      title: 'Natural history of Becker muscular dystrophy: a multicenter study of 225 patients',
      label: 'Nakamura et al. · Ann Clin Transl Neurol 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10723226/',
      type: 'Multicenter cohort study',
      note: 'Read in part. 225 Japanese men with in-frame deletions; LVEF at initial survey available for 178: below 55% in 31.6%, 40% of those under 30 years.'
    },
    dmdBrandsema: {
      title: 'Dystrophinopathies',
      label: 'Brandsema and Darras · Semin Neurol 2015',
      url: 'https://doi.org/10.1055/s-0035-1558982',
      type: 'Review',
      note: 'Abstract read. Suspect dystrophinopathy with highly raised CK outside rhabdomyolysis; identifying a proband has implications for relatives at risk of cardiomyopathy, weakness, or anesthetic reactions.'
    },
    dmdClinGen: {
      title: 'ClinGen gene page: DMD',
      label: 'ClinGen · DMD curations',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:2928',
      type: 'Gene curation',
      note: 'Gene-disease validity: definitive for progressive muscular dystrophy, lumping Becker, Duchenne, and dilated cardiomyopathy 3B (Muscular Dystrophies and Myopathies GCEP, November 14, 2024). Dosage: sufficient evidence for haploinsufficiency. Checked October 22, 2026.'
    },
    dmdEscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling for women with heart disease who are considering pregnancy, Pregnancy Heart Team involvement for modified WHO 2.0 class II–III and above, ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors contraindicated and changed before pregnancy (section 6.1.1), beta-blockers continued with fetal growth monitoring, and atenolol not recommended (section 5.2.9). Does not name ivabradine.'
    },
    dmdEscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: lists ivabradine with ACE inhibitors, ARBs, ARNIs, MRAs and SGLT2 inhibitors as not recommended in pregnancy (III C). Cited for ivabradine, which the guideline text does not name.'
    },
    dmdClinGenDcm: {
      title: 'Dilated cardiomyopathy: adult actionability summary report (AC138)',
      label: 'ClinGen · DCM actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC138',
      type: 'Evidence summary',
      note: 'Covers DMD with 12 other DCM genes; DMD-related DCM 3B rated strong actionability (adult, August 2025). Quotes the 2023 ESC cardiomyopathy guideline on multiparametric evaluation and follow-up with ECG and echocardiography every 1–2 years in patients with cardiomyopathy.'
    }
  }
};
