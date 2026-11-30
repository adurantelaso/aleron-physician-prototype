// CACNA1S record. Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'CACNA1S',
  meta: {
    full: 'Calcium voltage-gated channel subunit alpha1 S',
    sub: 'Malignant hyperthermia and periodic paralysis',
    tags: 'Anesthesia Malignant hyperthermia Hypokalemic periodic paralysis Potassium Muscle Myopathy Dihydropyridine receptor'
  },
  genotype: 'Heterozygous',
  summary: 'Two CACNA1S variants, p.Arg1086His and p.Arg174Trp, cause malignant hyperthermia (MH) susceptibility under volatile anesthetics or succinylcholine. Arginine substitutions in the voltage-sensor segments cause hypokalemic periodic paralysis (HypoPP): episodes of flaccid weakness with low potassium.',
  table: {
    caption: 'Malignant hyperthermia and periodic paralysis risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Penetrance or risk (%)' } ],
    rows: [
      {
        id: 'mh-exposed',
        name: 'MH reaction in carriers of an MH variant given trigger agents',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'mh-death',
        name: 'Historical death rate in an untreated MH reaction (all genotypes)',
        women: { risk: 'Up to 80% (historical, pre-dantrolene)' },
        men: { risk: 'Up to 80% (historical, pre-dantrolene)' }
      },
      {
        id: 'hypopp',
        name: 'Periodic paralysis attacks in carriers of a periodic paralysis variant',
        women: { risk: 'Not established' },
        men: { risk: '≈90% (affected families)' }
      },
      {
        id: 'myopathy',
        name: 'Permanent proximal weakness in periodic paralysis',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'mh-in-hypopp',
        name: 'MH reaction in carriers of a periodic paralysis variant',
        women: { risk: 'Not established', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      }
    ],
    note: 'Each row applies only to the variant class it names. Proportions, not lifetime risk. The historical MH death-rate row pools both sexes. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'CACNA1S explains about 1% of MH susceptibility (RYR1 60–70%) and about 60% of HypoPP kindreds. Nine of 10 HypoPP variants change outer arginines in the S4 segments of domains II, III, or IV; other recessive or dominant variants cause a congenital myopathy.'
    ],
    sections: [
      {
        title: 'MH reaction in carriers of an MH variant given trigger agents',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Penetrance unknown; no exposure series for either listed variant. RYR1 carriers in MH families reacted in 40.6% of those with at least one trigger exposure (125 MH pedigrees); not applicable to CACNA1S.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Penetrance unknown; no exposure series for either listed variant. RYR1 carriers in MH families reacted in 40.6% of those with at least one trigger exposure (125 MH pedigrees); not applicable to CACNA1S.'
          }
        ],
        sources: [ 'cacna1sClingenMh', 'cacna1sCpic', 'cacna1sEmhgVariants', 'mh' ]
      },
      {
        title: 'Historical death rate in an untreated MH reaction (all genotypes)',
        rows: [
          {
            label: 'Women',
            text: 'Over 80% (GeneReviews) or up to 80% (ClinGen) without prompt dantrolene: a historical ceiling from the pre-dantrolene era, with no study, confidence interval, or denominator given. It applies to any untreated MH reaction, not to CACNA1S carriers specifically. Sexes pooled.'
          },
          {
            label: 'Men',
            text: 'Over 80% (GeneReviews) or up to 80% (ClinGen) without prompt dantrolene: a historical ceiling from the pre-dantrolene era, with no study, confidence interval, or denominator given. It applies to any untreated MH reaction, not to CACNA1S carriers specifically. Sexes pooled.'
          },
          {
            label: 'Dantrolene era (registry)',
            text: 'North American MH Registry, 1987–2006: 4 of 291 reactions (1.4%) were fatal and 8 (2.7%) caused cardiac arrest; nonfatal complications in 35% of reactions. Denominator is reactions, not carriers. Dantrolene and early recognition are lifesaving.'
          }
        ],
        sources: [ 'mh', 'cacna1sClingenMh', 'cacna1sLarach' ]
      },
      {
        title: 'Periodic paralysis attacks in carriers of a periodic paralysis variant',
        rows: [
          { label: 'Women', text: 'Reduced penetrance; no figure.' },
          {
            label: 'Men',
            text: 'About 90% in affected families, CACNA1S and SCN4A HypoPP combined; no CI. Penetrance in a carrier found by panel screening without a family history is likely lower and is not established. First attacks at ages 2–30 years (GeneReviews) or 5–35 years (Statland); frequency peaks at 15–35 years, then declines. Attacks last 1–72 hours, about 24 hours on average, with serum potassium below 3.5 mmol/L.'
          },
          {
            label: 'Population comparison',
            text: 'HypoPP prevalence about 1 in 100,000. Attacks range from once in a lifetime to daily.'
          }
        ],
        sources: [ 'cacna1sHypopp', 'cacna1sStatland' ]
      },
      {
        title: 'Permanent proximal weakness in periodic paralysis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established for carriers. Proximal myopathy, mainly legs, develops in many with HypoPP, even without attacks, and can be the only feature. Self-selected online survey of 66 with skeletal muscle channelopathies (46 with HypoPP), mean age 60 years: 68% permanent weakness, 49% mobility aids. Whether preventing attacks prevents myopathy is unknown.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established for carriers. Proximal myopathy, mainly legs, develops in many with HypoPP, even without attacks, and can be the only feature. Self-selected online survey of 66 with skeletal muscle channelopathies (46 with HypoPP), mean age 60 years: 68% permanent weakness, 49% mobility aids. Whether preventing attacks prevents myopathy is unknown.'
          }
        ],
        sources: [ 'cacna1sHypopp', 'cacna1sStatland' ]
      },
      {
        title: 'MH reaction in carriers of a periodic paralysis variant †',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. Isolated case reports describe MH in people with HypoPP (1994, 2002), but no shared genetic cause has been shown, and in one case a separate RYR1 variant explained it. A 2009 review judged the risk low but not excluded. HypoPP variants are not on the EMHG diagnostic list; agent choice stays with anesthesiology. Separate anesthetic risk: weakness from potassium shifts around anesthesia.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. Isolated case reports describe MH in people with HypoPP (1994, 2002), but no shared genetic cause has been shown, and in one case a separate RYR1 variant explained it. A 2009 review judged the risk low but not excluded. HypoPP variants are not on the EMHG diagnostic list; agent choice stays with anesthesiology. Separate anesthetic risk: weakness from potassium shifts around anesthesia.'
          }
        ],
        sources: [
          'cacna1sParness',
          'cacna1sLambert',
          'cacna1sRajabally',
          'cacna1sMarchant',
          'cacna1sEmhgVariants',
          'cacna1sStatland'
        ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm variant class, record precautions here; refer anesthesia and neuromuscular care.',
      summary: 'Each first-degree relative has a 50% chance of carrying the variant.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'The variant, not the gene, decides the plan.',
          actions: [
            [
              'c.3257G>A p.(Arg1086His) or c.520C>T p.(Arg174Trp)',
              'EMHG-listed MH variant: MH susceptible (CPIC, strong). Follow steps 2 and 3; no contracture test needed.',
              [ 'cacna1sEmhgVariants', 'cacna1sCpic', 'mh' ]
            ],
            [
              'Domain II–IV S4 arginine substitution reported for HypoPP (not p.Arg174Trp)',
              'Periodic paralysis variant: follow step 2 (alert only), step 3 (periodic paralysis row) and step 4. Do not label MH susceptible on this result alone.',
              [ 'cacna1sGatingPore', 'cacna1sHypopp', 'cacna1sParness' ]
            ],
            [
              'Other variant, MH named without an EMHG-listed variant, or congenital myopathy',
              'Ask the laboratory which condition was classified, and refer to an MH unit before treating as cleared or susceptible; EMHG curation can differ from the laboratory.',
              [ 'cacna1sEmhgInvestigation', 'cacna1sClingenValidity', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Add the alert; brief the patient',
          decision: 'The patient should be able to name the condition before any procedure.',
          actions: [
            [
              'MH variant',
              'Alert: MH susceptible, avoid volatile anesthetics and succinylcholine. Recommend medical alert identification. All local anesthetics are safe.',
              [ 'cacna1sClingenMh', 'cacna1sCpic', 'cacna1sMhausAgents' ]
            ],
            [
              'Periodic paralysis variant',
              'Alert: hypokalemic periodic paralysis, weakness risk around anesthesia, check potassium. An attack needs potassium and physical help; falls are a main injury risk.',
              [ 'cacna1sHypopp', 'cacna1sStatland' ]
            ],
            [
              'MH variant, sport and heat',
              'Avoid extremes of heat, and take care with strenuous exercise in high ambient temperatures. No activity restriction without a prior heat or exertional reaction; anyone with one restricts activity. Athletes need an MH emergency and cooling plan and should not exercise alone.',
              [ 'cacna1sClingenMh', 'mh' ]
            ],
            [
              'Before any sedation or anesthesia',
              'Send the result and condition to the anesthetist, dentist, or proceduralist.',
              [ 'cacna1sCpic', 'cacna1sHypopp' ]
            ]
          ]
        },
        {
          title: 'Obtain an anesthetic plan',
          decision: 'Confirm a plan exists before any elective procedure.',
          actions: [
            [
              'MH variant, elective procedure',
              'Pre-anesthesia assessment. Expect trigger-free anesthesia on a prepared workstation, no prophylactic dantrolene, standard monitoring and recovery; outpatient anesthesia acceptable.',
              [ 'cacna1sEmhgPeriop', 'cacna1sCpic', 'cacna1sMhausAgents' ]
            ],
            [
              'MH variant, general anesthesia over 30 minutes',
              'Core temperature monitoring with an electronic probe.',
              [ 'mh' ]
            ],
            [
              'MH variant, pregnancy',
              'Obstetric anesthesia review before delivery: non-triggering anesthesia; early labor epidural recommended; neuraxial anesthesia for cesarean delivery; total intravenous anesthesia on a prepared machine if general anesthesia is needed.',
              [ 'cacna1sClingenMh', 'mh' ]
            ],
            [
              'MH variant, cardiac surgery or antiemetics',
              'Avoid aggressive rewarming on bypass; use 5-HT3 antagonists cautiously.',
              [ 'cacna1sClingenMh' ]
            ],
            [
              'Periodic paralysis variant, any procedure',
              'Tight potassium control; avoid large glucose and salt loads (glucose and saline fluids can worsen weakness); normal temperature and acid-base; careful, monitored neuromuscular blockade. Avoiding MH triggers too is the anesthesiologist’s call; the MH risk is judged low but is not excluded.',
              [ 'cacna1sHypopp', 'cacna1sStatland', 'cacna1sParness' ]
            ]
          ]
        },
        {
          title: 'Coordinate periodic paralysis care',
          decision: 'Neurology sets prevention; reinforce triggers and run monitoring labs here.',
          actions: [
            [
              'At result',
              'Refer to neuromuscular neurology for history, baseline strength, and an attack plan, even without attacks.',
              [ 'cacna1sHypopp', 'cacna1sStatland' ]
            ],
            [
              'All carriers',
              'Triggers: rest after strenuous exercise, carbohydrate-rich meals or sweets, high salt, alcohol, cold, stress, prolonged immobility, and oral or intravenous corticosteroids. Suggest a diet low in sodium and carbohydrate and rich in potassium.',
              [ 'cacna1sHypopp', 'cacna1sStatland' ]
            ],
            [
              'Carrier with attacks',
              'Neurology may add daily oral potassium for prevention (Statland: 30–60 mEq/day; slow-release suits prevention, not an acute attack).',
              [ 'cacna1sStatland', 'cacna1sHypopp' ]
            ],
            [
              'Weakness episode',
              'Check serum potassium (below 3.5 mmol/L supports an attack). Oral potassium for moderate attacks, 0.2–0.4 mEq/kg every 30 minutes up to 200–250 mEq/day, not slow-release; sources differ, so neurology sets the dose. Mild exercise at onset may help. Total body potassium is not depleted, and potassium shifts back out of cells as the attack resolves, so rebound hyperkalemia can follow; recheck potassium during repletion.',
              [ 'cacna1sStatland', 'cacna1sHypopp' ]
            ],
            [
              'Severe attack, respiratory or cardiac involvement, or unable to take oral potassium',
              'Emergency care: intravenous potassium (for example 40 mEq/L in 5% mannitol, at most 20 mEq/hour, not more than 200 mEq/day) with serial potassium and continuous ECG. Intravenous potassium is for patients who cannot take oral potassium or have cardiac or respiratory involvement.',
              [ 'cacna1sStatland', 'cacna1sHypopp' ]
            ],
            [
              'Recurrent attacks despite diet and oral potassium',
              'Neurology starts dichlorphenamide 50–200 mg daily (FDA-approved) or acetazolamide 125–1000 mg daily; in CACNA1S HypoPP, 56% (31 of 55) responded to acetazolamide. Potassium-sparing diuretics are the alternative.',
              [ 'cacna1sStatland', 'cacna1sHypopp' ]
            ],
            [
              'On dichlorphenamide',
              'Serum potassium and bicarbonate at baseline and periodically; reduce the dose or stop if hypokalemia or metabolic acidosis persists. Watch for paresthesia, cognitive effects, and falls. Neurology reviews response at 2 months.',
              [ 'cacna1sKeveyis' ]
            ],
            [
              'On acetazolamide',
              'Blood count, electrolytes, glucose, uric acid, and liver enzymes every 3 months; renal ultrasound yearly for nephrolithiasis.',
              [ 'cacna1sHypopp' ]
            ],
            [
              'Every review',
              'Examine leg strength for fixed proximal myopathy; no cure, physiotherapy may help.',
              [ 'cacna1sHypopp' ]
            ]
          ]
        },
        {
          title: 'Test family; refer muscle findings',
          decision: 'Identify relatives before anesthesia or an unexplained attack.',
          actions: [
            [
              'First-degree relatives, including children',
              'Genetic counseling and familial variant testing; each has a 50% chance. MH variant carriers are MH susceptible; periodic paralysis variant carriers follow step 4.',
              [ 'cacna1sCpic', 'cacna1sHypopp', 'mh' ]
            ],
            [
              'Relative negative for a familial MH variant',
              'Refer to an MH unit before considering triggers safe; genetic and contracture results can disagree.',
              [ 'mh', 'cacna1sEmhgInvestigation' ]
            ],
            [
              'Hypotonia or weakness from infancy',
              'Refer to neuromuscular medicine for CACNA1S congenital myopathy; anesthesia under EMHG myopathy guidance.',
              [ 'cacna1sSchartner', 'cacna1sEmhgMyopathy' ]
            ],
            [
              'Planning a pregnancy',
              '50% transmission; prenatal and preimplantation testing are possible.',
              [ 'cacna1sHypopp', 'mh' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm variant class, record precautions here; refer anesthesia and neuromuscular care.',
      summary: 'Each first-degree relative has a 50% chance of carrying the variant.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'The variant, not the gene, decides the plan.',
          actions: [
            [
              'c.3257G>A p.(Arg1086His) or c.520C>T p.(Arg174Trp)',
              'EMHG-listed MH variant: MH susceptible (CPIC, strong). Follow steps 2 and 3; no contracture test needed.',
              [ 'cacna1sEmhgVariants', 'cacna1sCpic', 'mh' ]
            ],
            [
              'Domain II–IV S4 arginine substitution reported for HypoPP (not p.Arg174Trp)',
              'Periodic paralysis variant: follow step 2 (alert only), step 3 (periodic paralysis row) and step 4. Do not label MH susceptible on this result alone.',
              [ 'cacna1sGatingPore', 'cacna1sHypopp', 'cacna1sParness' ]
            ],
            [
              'Other variant, MH named without an EMHG-listed variant, or congenital myopathy',
              'Ask the laboratory which condition was classified, and refer to an MH unit before treating as cleared or susceptible; EMHG curation can differ from the laboratory.',
              [ 'cacna1sEmhgInvestigation', 'cacna1sClingenValidity', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Add the alert; brief the patient',
          decision: 'The patient should be able to name the condition before any procedure.',
          actions: [
            [
              'MH variant',
              'Alert: MH susceptible, avoid volatile anesthetics and succinylcholine. Recommend medical alert identification. All local anesthetics are safe.',
              [ 'cacna1sClingenMh', 'cacna1sCpic', 'cacna1sMhausAgents' ]
            ],
            [
              'Periodic paralysis variant',
              'Alert: hypokalemic periodic paralysis, weakness risk around anesthesia, check potassium. An attack needs potassium and physical help; falls are a main injury risk.',
              [ 'cacna1sHypopp', 'cacna1sStatland' ]
            ],
            [
              'MH variant, sport and heat',
              'Avoid extremes of heat, and take care with strenuous exercise in high ambient temperatures. No activity restriction without a prior heat or exertional reaction; anyone with one restricts activity. Athletes need an MH emergency and cooling plan and should not exercise alone.',
              [ 'cacna1sClingenMh', 'mh' ]
            ],
            [
              'Before any sedation or anesthesia',
              'Send the result and condition to the anesthetist, dentist, or proceduralist.',
              [ 'cacna1sCpic', 'cacna1sHypopp' ]
            ]
          ]
        },
        {
          title: 'Obtain an anesthetic plan',
          decision: 'Confirm a plan exists before any elective procedure.',
          actions: [
            [
              'MH variant, elective procedure',
              'Pre-anesthesia assessment. Expect trigger-free anesthesia on a prepared workstation, no prophylactic dantrolene, standard monitoring and recovery; outpatient anesthesia acceptable.',
              [ 'cacna1sEmhgPeriop', 'cacna1sCpic', 'cacna1sMhausAgents' ]
            ],
            [
              'MH variant, general anesthesia over 30 minutes',
              'Core temperature monitoring with an electronic probe.',
              [ 'mh' ]
            ],
            [
              'MH variant, cardiac surgery or antiemetics',
              'Avoid aggressive rewarming on bypass; use 5-HT3 antagonists cautiously.',
              [ 'cacna1sClingenMh' ]
            ],
            [
              'Periodic paralysis variant, any procedure',
              'Tight potassium control; avoid large glucose and salt loads (glucose and saline fluids can worsen weakness); normal temperature and acid-base; careful, monitored neuromuscular blockade. Avoiding MH triggers too is the anesthesiologist’s call; the MH risk is judged low but is not excluded.',
              [ 'cacna1sHypopp', 'cacna1sStatland', 'cacna1sParness' ]
            ]
          ]
        },
        {
          title: 'Coordinate periodic paralysis care',
          decision: 'Neurology sets prevention; reinforce triggers and run monitoring labs here.',
          actions: [
            [
              'At result',
              'Refer to neuromuscular neurology for history, baseline strength, and an attack plan, even without attacks.',
              [ 'cacna1sHypopp', 'cacna1sStatland' ]
            ],
            [
              'All carriers',
              'Triggers: rest after strenuous exercise, carbohydrate-rich meals or sweets, high salt, alcohol, cold, stress, prolonged immobility, and oral or intravenous corticosteroids. Suggest a diet low in sodium and carbohydrate and rich in potassium.',
              [ 'cacna1sHypopp', 'cacna1sStatland' ]
            ],
            [
              'Carrier with attacks',
              'Neurology may add daily oral potassium for prevention (Statland: 30–60 mEq/day; slow-release suits prevention, not an acute attack).',
              [ 'cacna1sStatland', 'cacna1sHypopp' ]
            ],
            [
              'Weakness episode',
              'Check serum potassium (below 3.5 mmol/L supports an attack). Oral potassium for moderate attacks, 0.2–0.4 mEq/kg every 30 minutes up to 200–250 mEq/day, not slow-release; sources differ, so neurology sets the dose. Mild exercise at onset may help. Total body potassium is not depleted, and potassium shifts back out of cells as the attack resolves, so rebound hyperkalemia can follow; recheck potassium during repletion.',
              [ 'cacna1sStatland', 'cacna1sHypopp' ]
            ],
            [
              'Severe attack, respiratory or cardiac involvement, or unable to take oral potassium',
              'Emergency care: intravenous potassium (for example 40 mEq/L in 5% mannitol, at most 20 mEq/hour, not more than 200 mEq/day) with serial potassium and continuous ECG. Intravenous potassium is for patients who cannot take oral potassium or have cardiac or respiratory involvement.',
              [ 'cacna1sStatland', 'cacna1sHypopp' ]
            ],
            [
              'Recurrent attacks despite diet and oral potassium',
              'Neurology starts dichlorphenamide 50–200 mg daily (FDA-approved) or acetazolamide 125–1000 mg daily; in CACNA1S HypoPP, 56% (31 of 55) responded to acetazolamide. Potassium-sparing diuretics are the alternative.',
              [ 'cacna1sStatland', 'cacna1sHypopp' ]
            ],
            [
              'On dichlorphenamide',
              'Serum potassium and bicarbonate at baseline and periodically; reduce the dose or stop if hypokalemia or metabolic acidosis persists. Watch for paresthesia, cognitive effects, and falls. Neurology reviews response at 2 months.',
              [ 'cacna1sKeveyis' ]
            ],
            [
              'On acetazolamide',
              'Blood count, electrolytes, glucose, uric acid, and liver enzymes every 3 months; renal ultrasound yearly for nephrolithiasis.',
              [ 'cacna1sHypopp' ]
            ],
            [
              'Every review',
              'Examine leg strength for fixed proximal myopathy; no cure, physiotherapy may help.',
              [ 'cacna1sHypopp' ]
            ]
          ]
        },
        {
          title: 'Test family; refer muscle findings',
          decision: 'Identify relatives before anesthesia or an unexplained attack.',
          actions: [
            [
              'First-degree relatives, including children',
              'Genetic counseling and familial variant testing; each has a 50% chance. MH variant carriers are MH susceptible; periodic paralysis variant carriers follow step 4.',
              [ 'cacna1sCpic', 'cacna1sHypopp', 'mh' ]
            ],
            [
              'Relative negative for a familial MH variant',
              'Refer to an MH unit before considering triggers safe; genetic and contracture results can disagree.',
              [ 'mh', 'cacna1sEmhgInvestigation' ]
            ],
            [
              'Hypotonia or weakness from infancy',
              'Refer to neuromuscular medicine for CACNA1S congenital myopathy; anesthesia under EMHG myopathy guidance.',
              [ 'cacna1sSchartner', 'cacna1sEmhgMyopathy' ]
            ],
            [
              'Planning a pregnancy with a partner',
              '50% transmission; prenatal and preimplantation testing are possible.',
              [ 'cacna1sHypopp', 'mh' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No surveillance schedule for an asymptomatic MH variant carrier. Periodic paralysis review follows symptoms and treatment response.',
    sources: [ 'cacna1sClingenMh', 'cacna1sHypopp' ]
  },
  otherGuidance: {
    title: 'Other guidance',
    items: [
      {
        name: 'Statins',
        text: 'No CACNA1S-specific statin precaution is established; CPIC names statin-associated rhabdomyolysis only for certain RYR1 variants. Respond to muscle symptoms with CK and review as usual.',
        sources: [ 'cacna1sCpic' ]
      },
      {
        name: 'Other causes of low-potassium weakness',
        text: 'Thyrotoxic periodic paralysis is separate (KCNJ18 variants in up to 3% of HypoPP patients); a new hypokalemic episode still needs the usual secondary workup.',
        sources: [ 'cacna1sStatland' ]
      }
    ]
  },
  closingNote: 'With an existing MH or periodic paralysis diagnosis, coordinate with the MH unit or neuromuscular team.',
  details: [
    {
      title: 'Severity',
      text: 'MH causes hypercapnia, tachycardia, rigidity, acidosis, hyperkalemia with arrhythmia, rhabdomyolysis, and hyperthermia. HypoPP attacks are flaccid, proximal more than distal, and self-limiting, but severe attacks can involve respiratory muscles and hypokalemic arrhythmia, and many patients develop permanent leg weakness.',
      sources: [ 'mh', 'cacna1sClingenMh', 'cacna1sHypopp', 'cacna1sStatland' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: MHS Moderate (autosomal dominant, April 2023); MH precautions Strong actionability. HypoPP is not ClinGen-curated; CACNA1S is the main HypoPP gene. Voltage-sensor arginine substitutions create a gating pore current that depolarizes muscle in low potassium; effect size varies by variant.',
      sources: [ 'cacna1sClingenValidity', 'cacna1sClingenMh', 'cacna1sHypopp', 'cacna1sStatland', 'cacna1sGatingPore' ]
    },
    {
      title: 'Treatment if an MH reaction occurs',
      text: 'Stop triggers, hyperventilate with 100% oxygen, give intravenous dantrolene from 2.5 mg/kg, cool above 38.5 °C, and avoid calcium channel blockers for arrhythmia. MHAUS hotline (North America): 800-644-9737.',
      sources: [ 'mh', 'cacna1sMhausAgents' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. Biallelic variants, or in some families one dominant variant, cause a congenital myopathy: perinatal hypotonia, axial and generalized weakness, sometimes ophthalmoplegia, from lethal early onset to milder forms. Refer to neuromuscular medicine; anesthesia under EMHG myopathy guidance. The MH and periodic paralysis plan applies only if a variant is itself one of those. A parent with one recessive myopathy variant is a reproductive finding.',
    sources: [ 'cacna1sSchartner', 'cacna1sEmhgMyopathy' ]
  },
  notes: [
    'The MH plan follows CPIC 2019 (read), the EMHG variant list (read October 2026), ClinGen actionability report AC076 version 2.0.1 (read), MHAUS agent guidance (read), and the EMHG 2021 perioperative guideline and 2025 investigation guideline (abstracts only). The periodic paralysis plan follows the GeneReviews HypoPP summary (Weber and Lehmann-Horn; read through Europe PMC because NCBI Bookshelf showed a bot check; full chapter not read) and Statland et al. 2018 (read in full). The 2026 EMHG inherited-myopathy guideline was read as an abstract; its periodic paralysis recommendations were not seen, so it is not cited for the periodic paralysis anesthetic plan until its full text is checked. Dichlorphenamide monitoring follows the Keveyis label (DailyMed, read).',
    'No penetrance figure exists for CACNA1S MHS, and the HypoPP penetrance figure (about 90% in men) is not variant-specific. Precautions do not depend on these estimates.',
    'Whether a HypoPP variant carries any MH risk is unresolved; this page does not label such carriers MH susceptible and leaves agent choice to anesthesiology. Only two CACNA1S variants are EMHG diagnostic; a laboratory may classify others as pathogenic for MH, and an MH unit should review them.',
    'Figures are proportions in the stated group, not remaining lifetime risk. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'cacna1sCpic',
    'cacna1sEmhgVariants',
    'cacna1sClingenMh',
    'cacna1sHypopp',
    'cacna1sStatland',
    'cacna1sEmhgPeriop',
    'cacna1sEmhgInvestigation',
    'cacna1sEmhgMyopathy',
    'cacna1sParness'
  ],
  sources: {
    cacna1sCpic: {
      title: 'Clinical Pharmacogenetics Implementation Consortium (CPIC) guideline for the use of potent volatile anesthetic agents and succinylcholine in the context of RYR1 or CACNA1S genotypes',
      label: 'CPIC · RYR1/CACNA1S 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6513720/',
      type: 'Pharmacogenetic guideline',
      note: 'Carriers of either EMHG-listed CACNA1S variant (p.Arg174Trp, p.Arg1086His) are MH susceptible (strong); volatile agents and succinylcholine are relatively contraindicated. About 1% of MHS is due to CACNA1S. No CACNA1S penetrance data and no mention of periodic paralysis.'
    },
    cacna1sEmhgVariants: {
      title: '(Likely) pathogenic MH mutations',
      label: 'EMHG · Variant list',
      url: 'https://www.emhg.org/diagnostic-mutations',
      type: 'Curated variant list',
      note: 'Two CACNA1S variants accepted as diagnostic for MHS when checked in October 2026: c.3257G>A p.Arg1086His and c.520C>T p.Arg174Trp.'
    },
    cacna1sClingenMh: {
      title: 'Malignant hyperthermia susceptibility (RYR1, CACNA1S): adult actionability summary report AC076',
      label: 'ClinGen · Actionability AC076',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC076',
      type: 'Actionability curation',
      note: 'Version 2.0.1, literature search January 2021. Strong actionability; CACNA1S penetrance unknown; avoid volatile agents and succinylcholine; identification; athletes need an emergency plan and should not exercise alone; total intravenous anesthesia in pregnancy; caution with 5-HT3 antagonists; avoid aggressive rewarming on bypass.'
    },
    cacna1sClingenValidity: {
      title: 'CACNA1S gene-disease validity and dosage curations',
      label: 'ClinGen · CACNA1S',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:1397',
      type: 'Gene curation',
      note: 'Malignant hyperthermia susceptibility 5, autosomal dominant: Moderate (General GCEP, April 2023). No ClinGen curation for periodic paralysis or congenital myopathy.'
    },
    cacna1sEmhgPeriop: {
      title: 'Consensus guidelines on perioperative management of malignant hyperthermia suspected or susceptible patients from the European Malignant Hyperthermia Group',
      label: 'Rüffert et al. · BJA 2021',
      url: 'https://doi.org/10.1016/j.bja.2020.09.029',
      type: 'European guideline',
      note: 'Trigger-free anesthesia; no prophylactic dantrolene; preoperative care, monitoring, and recovery otherwise unaltered; outpatient anesthesia acceptable; workstation preparation including charcoal filters. Abstract read.'
    },
    cacna1sEmhgInvestigation: {
      title: 'European Malignant Hyperthermia Group 2025 guidelines for the investigation of malignant hyperthermia susceptibility',
      label: 'Rüffert et al. · BJA 2026',
      url: 'https://doi.org/10.1016/j.bja.2025.11.006',
      type: 'European guideline',
      note: 'Introduces the MH genotype designation and the adapted EMHG variant curation system; updates referral criteria. Abstract read.'
    },
    cacna1sEmhgMyopathy: {
      title: 'Consensus guideline from the European Malignant Hyperthermia Group on perioperative management of patients with an inherited primary disorder of skeletal muscle',
      label: 'Snoeck et al. · BJA 2026',
      url: 'https://doi.org/10.1016/j.bja.2026.06.011',
      type: 'European guideline',
      note: 'General and condition-specific perioperative recommendations, including familial periodic paralyses and congenital myopathies. Abstract read; periodic paralysis specifics not seen, so it is cited only for the myopathy referral until its full text is checked against the periodic paralysis anesthetic plan.'
    },
    cacna1sMhausAgents: {
      title: 'Safe and unsafe anesthetics',
      label: 'MHAUS · Anesthetic agents',
      url: 'https://www.mhaus.org/healthcare-professionals/be-prepared/safe-and-unsafe-anesthetics/',
      type: 'Professional resource',
      note: 'Triggers are the volatile agents and succinylcholine; all local anesthetics, nitrous oxide, intravenous agents, opioids, and nondepolarizing relaxants are safe. Hotline 800-644-9737.'
    },
    cacna1sHypopp: {
      title: 'Hypokalemic periodic paralysis',
      label: 'GeneReviews · HypoPP',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1338/',
      type: 'Clinical reference',
      note: 'Weber and Lehmann-Horn. Onset 2–30 years, attacks 1–72 hours, potassium below 3.5 mmol/L; triggers; prevention with a diet low in sodium and carbohydrate and rich in potassium plus oral potassium; anesthetic precautions; acetazolamide monitoring every 3 months and yearly renal ultrasound; penetrance about 90% in males and reduced in females; relative testing. Summary read through Europe PMC.'
    },
    cacna1sStatland: {
      title: 'Review of the diagnosis and treatment of periodic paralysis',
      label: 'Statland et al. · Muscle Nerve 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5867231/',
      type: 'Consensus review',
      note: 'CACNA1S in about 60% of HypoPP kindreds; prevalence about 1 in 100,000; triggers and diet; oral and intravenous potassium regimens (IV only if oral is not possible, at most 200 mEq/day; total body potassium not depleted, avoid overshoot); preventive oral potassium 30–60 mEq/day; dichlorphenamide 50–200 mg daily, acetazolamide (56% response in CACNA1S), potassium-sparing diuretics; increased perianesthetic weakness; survey of 66 with skeletal muscle channelopathies (46 HypoPP, mean age 60 years) with 68% permanent weakness.'
    },
    cacna1sParness: {
      title: 'The myotonias and susceptibility to malignant hyperthermia',
      label: 'Parness et al. · Anesth Analg 2009',
      url: 'https://doi.org/10.1213/ane.0b013e3181a7c8e5',
      type: 'Narrative review',
      note: 'MH risk in myotonias similar to the general population; HypoPP the possible exception, with no clinical MH reports and a risk judged low but not excludable. Abstract read. Case reports of MH in HypoPP do exist (Lambert 1994, Rajabally 2002).'
    },
    cacna1sLarach: {
      title: 'Cardiac arrests and deaths associated with malignant hyperthermia in North America from 1987 to 2006',
      label: 'Larach et al. · Anesthesiology 2008',
      url: 'https://europepmc.org/article/MED/18362591',
      type: 'Registry series',
      note: 'North American MH Registry: of 291 very likely or almost certain MH events, 8 (2.7%) cardiac arrests and 4 (1.4%) deaths. Abstract read.'
    },
    cacna1sLambert: {
      title: 'Malignant hyperthermia in a patient with hypokalemic periodic paralysis',
      label: 'Lambert et al. · Anesth Analg 1994',
      url: 'https://europepmc.org/article/MED/7978380',
      type: 'Case report',
      note: 'Single case report of MH in HypoPP. PMID 7978380; no abstract available, title only.'
    },
    cacna1sRajabally: {
      title: 'Hypokalemic periodic paralysis associated with malignant hyperthermia',
      label: 'Rajabally and El Lahawi · Muscle Nerve 2002',
      url: 'https://europepmc.org/article/MED/11870726',
      type: 'Case report',
      note: 'One patient with HypoPP and MH, without the common HypoPP variants; association, not shared cause. Abstract read.'
    },
    cacna1sMarchant: {
      title: 'Mutation analysis of two patients with hypokalemic periodic paralysis and suspected malignant hyperthermia',
      label: 'Marchant et al. · Muscle Nerve 2004',
      url: 'https://europepmc.org/article/MED/15221887',
      type: 'Case series',
      note: 'MH has been described in HypoPP; in the IVCT-positive HypoPP patient a separate RYR1 variant explained MH susceptibility; no common genetic determinant shown. Abstract read.'
    },
    cacna1sKeveyis: {
      title: 'KEVEYIS (dichlorphenamide) tablets prescribing information',
      label: 'FDA label · Keveyis',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d30a87b9-90fb-35b2-e053-2995a90aea2c',
      type: 'Drug label',
      note: '50–200 mg daily; evaluate response after 2 months; baseline and periodic serum potassium and bicarbonate, reduce or stop if hypokalemia or metabolic acidosis persists; falls; common adverse reactions paresthesia, cognitive disorder, dysgeusia, confusional state. DailyMed version March 2026, read.'
    },
    cacna1sGatingPore: {
      title: 'Gating pore currents occur in CaV1.1 domain III mutants associated with HypoPP',
      label: 'Wu et al. · J Gen Physiol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8563280/',
      type: 'Functional study',
      note: 'Nine of 10 reported CACNA1S HypoPP variants are missense substitutions of outer arginines in S4 segments of domains II, III, or IV; gating pore current magnitude is variant specific. Abstract read.'
    },
    cacna1sSchartner: {
      title: 'Dihydropyridine receptor (DHPR, CACNA1S) congenital myopathy',
      label: 'Schartner et al. · Acta Neuropathol 2017',
      url: 'https://doi.org/10.1007/s00401-016-1656-8',
      type: 'Case series',
      note: '11 patients from 7 families with recessive or dominant CACNA1S variants: perinatal hypotonia, axial and generalized weakness, sometimes ophthalmoplegia; reduced protein and impaired calcium release. Abstract read.'
    }
  }
};
