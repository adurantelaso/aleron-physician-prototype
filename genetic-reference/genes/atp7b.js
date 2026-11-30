// ATP7B record for the Aleron genetic reference (Invitae test 16001). Recessive page: describes biallelic
// pathogenic ATP7B variants (Wilson disease); carriers sit under "If one copy is affected".
export default {
  symbol: 'ATP7B',
  meta: {
    full: 'ATPase copper transporting beta',
    sub: 'Wilson disease',
    tags: 'Wilson disease copper hepatolenticular degeneration ceruloplasmin Kayser-Fleischer rings liver cirrhosis acute liver failure tremor dystonia parkinsonism psychiatric chelation penicillamine trientine zinc recessive'
  },
  genotype: 'Biallelic',
  summary: 'Most panel results are a single variant (carrier, about 1 in 90): no monitoring or treatment; see If one copy is affected. Biallelic ATP7B variants block biliary copper excretion, so copper accumulates in the liver, then the brain and eyes. Untreated Wilson disease causes liver disease, movement disorders, or psychiatric illness, usually from childhood to middle age but sometimes in the 70s; lifelong copper-lowering treatment prevents or reverses most of it.',
  table: {
    caption: 'Wilson disease presentation',
    rowHeader: 'Presentation',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Share of diagnosed patients (%)' },
      { key: 'onset', label: 'Typical age at onset (years)' }
    ],
    rows: [
      {
        id: 'hepatic',
        name: 'Liver disease as the first presentation',
        women: { freq: '40%', onset: '6–45 years' },
        men: { freq: '40%', onset: '6–45 years' }
      },
      {
        id: 'neuro',
        name: 'Neurologic disease as the first presentation',
        women: { freq: '40%', onset: 'Mid-teens to mid-adulthood' },
        men: { freq: '40%', onset: 'Mid-teens to mid-adulthood' }
      },
      {
        id: 'psych',
        name: 'Psychiatric disturbance as the first presentation',
        women: { freq: '20%', onset: 'Adolescence to young adulthood' },
        men: { freq: '20%', onset: 'Adolescence to young adulthood' }
      },
      {
        id: 'alf',
        name: 'Acute liver failure, among liver presentations',
        women: { freq: '17%', onset: 'Not established' },
        men: { freq: '17%', onset: 'Not established' }
      },
      {
        id: 'kf-neuro',
        name: 'Kayser-Fleischer rings with neurologic disease',
        women: { freq: '90–95%', onset: 'Not established' },
        men: { freq: '90–95%', onset: 'Not established' }
      },
      {
        id: 'kf-hepatic',
        name: 'Kayser-Fleischer rings with liver disease only',
        women: { freq: 'About 40%', onset: 'Not established' },
        men: { freq: 'About 40%', onset: 'Not established' }
      },
      {
        id: 'hcc',
        name: 'Hepatocellular carcinoma, among liver presentations',
        women: { freq: 'Under 1%', onset: 'Not established' },
        men: { freq: 'Under 1%', onset: 'Not established' }
      }
    ],
    note: 'Diagnosed patients. All rows pool both sexes; Evidence gives liver and neurologic presentation shares by sex from a 1,357-patient study, and the sex ratio of acute liver failure. Penetrance in people with two variants is not established.'
  },
  riskDetails: {
    notes: [
      'Genetic prevalence is about 13.9 per 100,000 (1 in 7194), above the clinical estimate of about 1 in 30,000, so some people with two variants may have mild, missed, or no disease; most fully studied patients do show disease.'
    ],
    sections: [
      {
        title: 'Liver disease as the first presentation',
        rows: [
          {
            label: 'Women',
            text: 'About 40% (sexes pooled), typically at 6–45 years (range 3–70): raised aminotransferases and steatosis to chronic hepatitis, cirrhosis, and acute liver failure. About half lack two of the three classic diagnostic features. In a 627-patient registry, 57% of liver presentations were in women. In a study of 1,357 patients, 56.5% of women presented with liver disease, more than men.'
          },
          {
            label: 'Men',
            text: 'About 40% (sexes pooled), typically at 6–45 years (range 3–70): raised aminotransferases and steatosis to chronic hepatitis, cirrhosis, and acute liver failure. About half lack two of the three classic diagnostic features. In a 627-patient registry, 60% of neurologic presentations were in men. In a study of 1,357 patients, 48.3% of men presented with liver disease, fewer than women.'
          }
        ],
        sources: [ 'atp7bClinGen', 'atp7bAasld' ]
      },
      {
        title: 'Neurologic disease as the first presentation',
        rows: [
          {
            label: 'Women',
            text: 'About 40% (sexes pooled), typically mid-teens to mid-adulthood (range 6–50 years): tremor, dystonia, parkinsonism, dysarthria, gait disturbance. Liver disease may precede them by up to 10 years. In a study of 1,357 patients, 29.8% of women presented with neurologic disease, fewer than men.'
          },
          {
            label: 'Men',
            text: 'About 40% (sexes pooled), typically mid-teens to mid-adulthood (range 6–50 years): tremor, dystonia, parkinsonism, dysarthria, gait disturbance. Liver disease may precede them by up to 10 years. In a study of 1,357 patients, 38.1% of men presented with neurologic disease, more than women.'
          }
        ],
        sources: [ 'atp7bClinGen', 'atp7bAasld', 'atp7bGeneReviews' ]
      },
      {
        title: 'Psychiatric disturbance as the first presentation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 20%, typically in adolescence or young adulthood: depression, bipolar spectrum disorder, personality change, or psychosis. Neurologic, behavioral, or psychiatric signs occur in almost half of diagnosed patients and precede motor signs in about 20%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 20%, typically in adolescence or young adulthood: depression, bipolar spectrum disorder, personality change, or psychosis. Neurologic, behavioral, or psychiatric signs occur in almost half of diagnosed patients and precede motor signs in about 20%.'
          }
        ],
        sources: [ 'atp7bClinGen', 'atp7bGeneReviews' ]
      },
      {
        title: 'Acute liver failure, among liver presentations',
        rows: [
          {
            label: 'Women',
            text: '17% of liver presentations (sexes pooled); more common in women (female-to-male ratio 2:1 to 4:1). Wilson disease accounts for 6–12% of acute liver failure referred for emergency transplantation. Peripartum hemolysis with liver failure can mimic HELLP syndrome.'
          },
          {
            label: 'Men',
            text: '17% of liver presentations (sexes pooled); less common in men (female-to-male ratio 2:1 to 4:1). Wilson disease accounts for 6–12% of acute liver failure referred for emergency transplantation.'
          }
        ],
        sources: [ 'atp7bClinGen', 'atp7bAasld' ]
      },
      {
        title: 'Kayser-Fleischer rings with neurologic disease',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 95% (ClinGen) or 90% (AASLD) with neurologic symptoms. Detection needs slit-lamp or optical coherence examination by a skilled observer.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 95% (ClinGen) or 90% (AASLD) with neurologic symptoms. Detection needs slit-lamp or optical coherence examination by a skilled observer.'
          }
        ],
        sources: [ 'atp7bClinGen', 'atp7bAasld' ]
      },
      {
        title: 'Kayser-Fleischer rings with liver disease only',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 40% (absent in about 60%; AASLD); ClinGen: more than 50% without neurologic symptoms. Usually absent in children with liver disease. A normal eye examination does not exclude Wilson disease.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 40% (absent in about 60%; AASLD); ClinGen: more than 50% without neurologic symptoms. Usually absent in children with liver disease. A normal eye examination does not exclude Wilson disease.'
          }
        ],
        sources: [ 'atp7bAasld', 'atp7bClinGen' ]
      },
      {
        title: 'Hepatocellular carcinoma, among liver presentations',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Under 1% of liver presentations.' },
          { label: 'Men', text: 'Sexes pooled: Under 1% of liver presentations.' }
        ],
        sources: [ 'atp7bClinGen', 'atp7bEasl' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate confirmation, monitoring, and family testing here; hepatology starts treatment.',
      summary: 'Treat even without symptoms; monitor at least twice a year.',
      steps: [
        {
          title: 'Confirm genotype and copper status',
          decision: 'Send copper results with the genetic report to hepatology.',
          actions: [
            [
              'Two variants reported',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the carrier guidance (If one copy is affected).',
              [ 'atp7bGeneReviews', 'atp7bEasl' ]
            ],
            [
              'At result',
              'Serum ceruloplasmin (mg/dL), basal 24-hour urinary copper (µg/24 h), serum copper, liver tests, INR, and full blood count. Ceruloplasmin typically below 14 mg/dL (normal above 20 mg/dL); urinary copper above 100 µg/24 h supports disease with symptoms, and above 40 µg/24 h warrants investigation without. Add relative exchangeable copper where available (EASL-ERN).',
              [ 'atp7bAasld', 'atp7bEasl', 'atp7bGeneReviews' ]
            ],
            [
              'At result',
              'Refer to ophthalmology for slit-lamp examination for Kayser-Fleischer rings (needs a skilled observer).',
              [ 'atp7bAasld', 'atp7bEasl' ]
            ],
            [
              'At result',
              'Ask about and examine for tremor, dystonia, dysarthria, mood change, and psychiatric history.',
              [ 'atp7bEasl', 'atp7bClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer to start lifelong treatment',
          decision: 'Hepatology or a Wilson disease center chooses drug and dose.',
          actions: [
            [
              'Diagnosis established (two pathogenic variants in trans, or Leipzig score met)',
              'Refer to start lifelong treatment, including without symptoms.',
              [ 'atp7bGeneReviews', 'atp7bAasld', 'atp7bEasl' ]
            ],
            [
              'Copper studies, liver tests, and eye and neurologic examinations all normal',
              'Ask hepatology to confirm the variant classification and copper status, including relative exchangeable copper, before starting lifelong therapy; penetrance is incomplete.',
              [ 'atp7bAasld', 'atp7bEasl' ]
            ],
            [
              'No symptoms and no significant liver disease',
              'Zinc or a lower-dose chelator.',
              [ 'atp7bAasld', 'atp7bEasl' ]
            ],
            [
              'Significant fibrosis, cirrhosis, liver failure, or hemolysis',
              'Chelator (D-penicillamine or trientine) first line.',
              [ 'atp7bEasl', 'atp7bClinGen' ]
            ],
            [
              'Neurologic symptoms',
              'Refer to neurology or movement disorders. EASL-ERN: brain MRI and a validated neurologic scale for every adult at diagnosis. Chelators start low and rise slowly; neurologic worsening occurs in up to 15–20% early in treatment.',
              [ 'atp7bEasl', 'atp7bClinGen', 'atp7bAasld' ]
            ],
            [
              'Liver evaluation at diagnosis',
              'Fibrosis by elastography or biopsy; upper endoscopy for varices if cirrhosis is suspected.',
              [ 'atp7bClinGen', 'atp7bAasld' ]
            ]
          ]
        },
        {
          title: 'Monitor at least twice a year',
          decision: "Run routine labs here on the specialist's schedule; send drifting results back.",
          actions: [
            [
              'At least every 6 months',
              'Serum copper and ceruloplasmin, liver tests, INR, full blood count, urinalysis (especially on chelators), and examination including a neurologic check. EASL-ERN allows every 6–12 months once stable, with abdominal ultrasound and eye examination if rings were present.',
              [ 'atp7bGeneReviews', 'atp7bClinGen', 'atp7bEasl' ]
            ],
            [
              'At least yearly',
              '24-hour urinary copper. Stable targets (AASLD): 200–500 µg/24 h on D-penicillamine, 150–500 µg/24 h on trientine, below 100 µg/24 h on zinc. Below 100 µg/24 h on a chelator or below 20 µg/24 h on zinc, with cytopenias or rising ferritin, suggests overtreatment.',
              [ 'atp7bAasld', 'atp7bGeneReviews' ]
            ],
            [
              'Dose change, first year, cirrhosis, neurologic disease, or doubtful adherence',
              'Monitor more often.',
              [ 'atp7bEasl', 'atp7bAasld' ]
            ],
            [
              'Recurrent symptoms or rising liver tests',
              'Check adherence first; stopping treatment causes relapse, liver failure, or new neuropsychiatric disease.',
              [ 'atp7bAasld', 'atp7bEasl' ]
            ]
          ]
        },
        {
          title: 'Prevent avoidable harm',
          decision: 'Put these cautions in the chart.',
          actions: [
            [
              'First year of treatment, and while symptomatic',
              'Avoid very high-copper foods: liver and organ meats, shellfish, nuts, chocolate, mushrooms. Check well water copper if relevant. Relax later by response.',
              [ 'atp7bGeneReviews', 'atp7bClinGen', 'atp7bEasl' ]
            ],
            [
              'All patients',
              'Avoid alcohol and potentially hepatotoxic drugs, especially with abnormal liver tests.',
              [ 'atp7bClinGen', 'atp7bGeneReviews' ]
            ],
            [
              'Psychiatric medication',
              'Avoid typical antipsychotics, which can worsen neurologic symptoms; EASL-ERN names quetiapine or clozapine as exceptions. Mood stabilizers, antidepressants, anxiolytics, and psychotherapy are acceptable.',
              [ 'atp7bEasl' ]
            ],
            [
              'Taking a chelator',
              'No iron or zinc supplements unless directed; pyridoxine 25–50 mg daily with D-penicillamine.',
              [ 'atp7bAasld' ]
            ],
            [
              'Planning pregnancy or pregnant',
              'Continue treatment through pregnancy and breastfeeding; stopping risks liver failure or neurologic deterioration. Keep chelator doses as low as possible. Preconception counseling on fertility, miscarriage risk, and medication.',
              [ 'atp7bGeneReviews', 'atp7bEasl', 'atp7bAasld' ]
            ],
            [
              'Contraception',
              'An older guideline (EASL 2012, cited by ClinGen) limited hormonal contraception to progestogen-only methods, with barrier methods; confirm current advice with hepatology and gynecology.',
              [ 'atp7bClinGen' ]
            ]
          ]
        },
        {
          title: 'Act on liver triggers; test relatives',
          decision: 'Offer testing to every sibling.',
          actions: [
            [
              'Cirrhosis',
              'Hepatology screens for portal hypertension and hepatocellular carcinoma.',
              [ 'atp7bEasl' ]
            ],
            [
              'Decompensated cirrhosis despite adequate treatment, or acute liver failure',
              'Urgent liver transplant referral; transplantation corrects the defect and ends copper treatment.',
              [ 'atp7bEasl', 'atp7bClinGen' ]
            ],
            [
              'Siblings',
              'Familial variant testing and copper studies (ceruloplasmin, 24-hour urinary copper, liver tests); each full sibling has a 25% chance. Test older siblings too; late adult presentations occur.',
              [ 'atp7bEasl', 'atp7bGeneReviews', 'atp7bAasld' ]
            ],
            [
              'Parents and children',
              "Offer testing; children carry at least one variant, and the partner's status decides whether a child could be affected. Affected children start treatment early.",
              [ 'atp7bEasl', 'atp7bGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate confirmation, monitoring, and family testing here; hepatology starts treatment.',
      summary: 'Treat even without symptoms; monitor at least twice a year.',
      steps: [
        {
          title: 'Confirm genotype and copper status',
          decision: 'Send copper results with the genetic report to hepatology.',
          actions: [
            [
              'Two variants reported',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the carrier guidance (If one copy is affected).',
              [ 'atp7bGeneReviews', 'atp7bEasl' ]
            ],
            [
              'At result',
              'Serum ceruloplasmin (mg/dL), basal 24-hour urinary copper (µg/24 h), serum copper, liver tests, INR, and full blood count. Ceruloplasmin typically below 14 mg/dL (normal above 20 mg/dL); urinary copper above 100 µg/24 h supports disease with symptoms, and above 40 µg/24 h warrants investigation without. Add relative exchangeable copper where available (EASL-ERN).',
              [ 'atp7bAasld', 'atp7bEasl', 'atp7bGeneReviews' ]
            ],
            [
              'At result',
              'Refer to ophthalmology for slit-lamp examination for Kayser-Fleischer rings (needs a skilled observer).',
              [ 'atp7bAasld', 'atp7bEasl' ]
            ],
            [
              'At result',
              'Ask about and examine for tremor, dystonia, dysarthria, mood change, and psychiatric history.',
              [ 'atp7bEasl', 'atp7bClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer to start lifelong treatment',
          decision: 'Hepatology or a Wilson disease center chooses drug and dose.',
          actions: [
            [
              'Diagnosis established (two pathogenic variants in trans, or Leipzig score met)',
              'Refer to start lifelong treatment, including without symptoms.',
              [ 'atp7bGeneReviews', 'atp7bAasld', 'atp7bEasl' ]
            ],
            [
              'Copper studies, liver tests, and eye and neurologic examinations all normal',
              'Ask hepatology to confirm the variant classification and copper status, including relative exchangeable copper, before starting lifelong therapy; penetrance is incomplete.',
              [ 'atp7bAasld', 'atp7bEasl' ]
            ],
            [
              'No symptoms and no significant liver disease',
              'Zinc or a lower-dose chelator.',
              [ 'atp7bAasld', 'atp7bEasl' ]
            ],
            [
              'Significant fibrosis, cirrhosis, liver failure, or hemolysis',
              'Chelator (D-penicillamine or trientine) first line.',
              [ 'atp7bEasl', 'atp7bClinGen' ]
            ],
            [
              'Neurologic symptoms',
              'Refer to neurology or movement disorders. EASL-ERN: brain MRI and a validated neurologic scale for every adult at diagnosis. Chelators start low and rise slowly; neurologic worsening occurs in up to 15–20% early in treatment.',
              [ 'atp7bEasl', 'atp7bClinGen', 'atp7bAasld' ]
            ],
            [
              'Liver evaluation at diagnosis',
              'Fibrosis by elastography or biopsy; upper endoscopy for varices if cirrhosis is suspected.',
              [ 'atp7bClinGen', 'atp7bAasld' ]
            ]
          ]
        },
        {
          title: 'Monitor at least twice a year',
          decision: "Run routine labs here on the specialist's schedule; send drifting results back.",
          actions: [
            [
              'At least every 6 months',
              'Serum copper and ceruloplasmin, liver tests, INR, full blood count, urinalysis (especially on chelators), and examination including a neurologic check. EASL-ERN allows every 6–12 months once stable, with abdominal ultrasound and eye examination if rings were present.',
              [ 'atp7bGeneReviews', 'atp7bClinGen', 'atp7bEasl' ]
            ],
            [
              'At least yearly',
              '24-hour urinary copper. Stable targets (AASLD): 200–500 µg/24 h on D-penicillamine, 150–500 µg/24 h on trientine, below 100 µg/24 h on zinc. Below 100 µg/24 h on a chelator or below 20 µg/24 h on zinc, with cytopenias or rising ferritin, suggests overtreatment.',
              [ 'atp7bAasld', 'atp7bGeneReviews' ]
            ],
            [
              'Dose change, first year, cirrhosis, neurologic disease, or doubtful adherence',
              'Monitor more often.',
              [ 'atp7bEasl', 'atp7bAasld' ]
            ],
            [
              'Recurrent symptoms or rising liver tests',
              'Check adherence first; stopping treatment causes relapse, liver failure, or new neuropsychiatric disease.',
              [ 'atp7bAasld', 'atp7bEasl' ]
            ]
          ]
        },
        {
          title: 'Prevent avoidable harm',
          decision: 'Put these cautions in the chart.',
          actions: [
            [
              'First year of treatment, and while symptomatic',
              'Avoid very high-copper foods: liver and organ meats, shellfish, nuts, chocolate, mushrooms. Check well water copper if relevant. Relax later by response.',
              [ 'atp7bGeneReviews', 'atp7bClinGen', 'atp7bEasl' ]
            ],
            [
              'All patients',
              'Avoid alcohol and potentially hepatotoxic drugs, especially with abnormal liver tests.',
              [ 'atp7bClinGen', 'atp7bGeneReviews' ]
            ],
            [
              'Psychiatric medication',
              'Avoid typical antipsychotics, which can worsen neurologic symptoms; EASL-ERN names quetiapine or clozapine as exceptions. Mood stabilizers, antidepressants, anxiolytics, and psychotherapy are acceptable.',
              [ 'atp7bEasl' ]
            ],
            [
              'Taking a chelator',
              'No iron or zinc supplements unless directed; pyridoxine 25–50 mg daily with D-penicillamine.',
              [ 'atp7bAasld' ]
            ]
          ]
        },
        {
          title: 'Act on liver triggers; test relatives',
          decision: 'Offer testing to every sibling.',
          actions: [
            [
              'Cirrhosis',
              'Hepatology screens for portal hypertension and hepatocellular carcinoma.',
              [ 'atp7bEasl' ]
            ],
            [
              'Decompensated cirrhosis despite adequate treatment, or acute liver failure',
              'Urgent liver transplant referral; transplantation corrects the defect and ends copper treatment.',
              [ 'atp7bEasl', 'atp7bClinGen' ]
            ],
            [
              'Siblings',
              'Familial variant testing and copper studies (ceruloplasmin, 24-hour urinary copper, liver tests); each full sibling has a 25% chance. Test older siblings too; late adult presentations occur.',
              [ 'atp7bEasl', 'atp7bGeneReviews', 'atp7bAasld' ]
            ],
            [
              'Parents and children',
              "Offer testing; children carry at least one variant, and the partner's status decides whether a child could be affected. Affected children start treatment early.",
              [ 'atp7bEasl', 'atp7bGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Kidney, heart, endocrine, and hemolytic manifestations have no separate schedule beyond the routine labs and urinalysis.',
    sources: [ 'atp7bGeneReviews', 'atp7bClinGen' ]
  },
  otherGuidance: null,
  closingNote: 'If a hepatologist already treats the patient, confirm drug, dose, and last 24-hour urinary copper, and monitor to their schedule.',
  details: [
    {
      title: 'Severity',
      text: 'Untreated Wilson disease is uniformly fatal, mostly from liver disease. With treatment, most people live normally; under 1% need transplantation. Survival after transplantation: 87% at 5, 10, and 15 years in one series.',
      sources: [ 'atp7bClinGen' ]
    },
    {
      title: 'Adult and late presentations',
      text: 'Most present at age 5–35 years, but molecularly confirmed patients have presented in their early 70s. In 46 patients symptomatic after age 40 years, 19 of 27 biopsied had cirrhosis; their variants did not differ from earlier onset. Age alone does not exclude the diagnosis.',
      sources: [ 'atp7bAasld', 'atp7bClinGen' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for autosomal recessive Wilson disease (March 2019); adult Wilson disease strongly actionable. Biallelic pathogenic variants are found in about 98% of affected people.',
      sources: [ 'atp7bClinGen', 'atp7bClinGenValidity' ]
    },
    {
      title: 'Treatment response',
      text: 'D-penicillamine was effective in 100% of presymptomatic, 73.7% of hepatic, and 80.6% of neurologic patients; zinc in 100% of presymptomatic patients. Hepatic treatment failure was more common on zinc than chelators in one retrospective analysis. D-penicillamine causes side effects in about a quarter; trientine rarely.',
      sources: [ 'atp7bClinGen', 'atp7bAasld' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'Carriers (about 1 in 90 people) are not expected to develop Wilson disease and need no copper monitoring or treatment. An unexplained liver or neurologic problem still warrants standard evaluation with copper studies, since a second variant can be missed. If the partner is also a carrier, each child has a 25% chance of Wilson disease.',
    sources: [ 'atp7bAasld', 'atp7bGeneReviews' ]
  },
  notes: [
    'Presentation figures describe diagnosed patients, not the risk that a person with two variants found by panel testing becomes ill; penetrance in unselected people is not established. Sex differences are presentation shares, not separate risks.',
    'Guidance follows the 2025 EASL-ERN guideline (Socha et al., J Hepatol 2025;82:690–728) for diagnosis, family screening, neurologic assessment, drug choice, and monitoring, read through a published translation of its recommendations (Fang and Wang, J Clin Hepatol 2025) because the journal page showed a bot check. The 2022 AASLD practice guidance (Schilsky et al.) was read through its Hepatology Communications summary (Alkhouri et al., 2023), which supplied the diagnostic and urinary copper targets. The GeneReviews summary was read through Europe PMC because NCBI Bookshelf showed a bot check.',
    'The two guidelines differ in emphasis: EASL-ERN allows monitoring every 6–12 months once stable and adds relative exchangeable copper to diagnosis and monitoring, while AASLD and GeneReviews call for routine labs at least twice a year. Urinary copper targets were taken from AASLD; EASL-ERN numeric targets were not available in the translation.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'atp7bEasl', 'atp7bAasld', 'atp7bGeneReviews', 'atp7bClinGen' ],
  sources: {
    atp7bEasl: {
      title: "EASL-ERN Clinical Practice Guidelines on Wilson's disease",
      label: 'EASL-ERN · Wilson disease 2025',
      url: 'https://doi.org/10.1016/j.jhep.2024.11.007',
      type: 'European clinical practice guideline',
      note: 'Socha et al., J Hepatol 2025;82:690–728. Recommendations read through the translated excerpt by Fang and Wang (J Clin Hepatol 2025;41:839–843). Stepwise diagnosis with ceruloplasmin, 24-hour urinary copper, and relative exchangeable copper; ATP7B testing for diagnosis and family screening; sibling and first-degree relative screening; neurologic examination and brain MRI for all adults; chelators first line for severe liver disease; continue treatment in pregnancy; avoid typical antipsychotics; monitoring every 6–12 months when stable; cirrhosis surveillance; transplant indications.'
    },
    atp7bAasld: {
      title: 'Wilson disease: a summary of the updated AASLD Practice Guidance',
      label: 'Alkhouri et al. · AASLD 2022 summary',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10187853/',
      type: 'Guideline summary',
      note: 'Hepatol Commun 2023;7(6), summarizing the 2022 AASLD practice guidance (Schilsky et al., Hepatology 2023). Read in full through Europe PMC. Ceruloplasmin and urinary copper thresholds, slit-lamp examination, treatment of asymptomatic patients, twice-yearly monitoring, urinary copper targets on each drug, sex differences, late-onset disease, carrier frequency.'
    },
    atp7bClinGen: {
      title: 'Wilson disease: adult actionability summary report (AC028)',
      label: 'ClinGen · Wilson disease actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC028',
      type: 'Evidence summary',
      note: 'Version 1.2.4, literature search February 2022, strong actionability. Presentation shares and onset ages, Kayser-Fleischer ring frequency, treatment efficacy and side effects, monitoring at least twice yearly with yearly urinary copper, foods and drugs to avoid, transplant outcomes.'
    },
    atp7bGeneReviews: {
      title: 'Wilson Disease (GeneReviews)',
      label: 'GeneReviews · Wilson disease',
      url: 'https://europepmc.org/article/MED/20301685',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC because NCBI Bookshelf showed a bot check. Treat all affected people including those without symptoms; monitoring at least twice yearly and 24-hour urinary copper yearly; avoid high-copper foods and alcohol with abnormal liver tests; test at-risk relatives; continue treatment in pregnancy.'
    },
    atp7bClinGenValidity: {
      title: 'ClinGen gene-disease validity: ATP7B and Wilson disease',
      label: 'ClinGen · ATP7B validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_f0ac0a41-d7d5-4377-a622-1ee9bc4ed9f3-2019-03-27T160000.000Z',
      type: 'Gene curation',
      note: 'Definitive, autosomal recessive, General Gene Curation Expert Panel, March 27, 2019.'
    }
  }
};
