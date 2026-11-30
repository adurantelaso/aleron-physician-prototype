// TTR record for the Aleron genetic reference (Invitae test 16001). Dominant page: one affected copy.
// Phenotype, onset age, and penetrance depend on the variant, so "Confirm the variant" comes first.
export default {
  symbol: 'TTR',
  meta: {
    full: 'Transthyretin',
    sub: 'Hereditary transthyretin amyloidosis',
    tags: 'hereditary transthyretin amyloidosis ATTRv hATTR amyloid cardiomyopathy ATTR-CM polyneuropathy familial amyloid polyneuropathy autonomic neuropathy carpal tunnel heart failure V122I V142I Val142Ile V30M Val50Met tafamidis acoramidis patisiran vutrisiran eplontersen pyrophosphate scintigraphy Black Americans'
  },
  genotype: 'Heterozygous',
  summary: 'TTR amyloid infiltrates the heart, nerves, eyes, and kidneys, with onset from the third to the ninth decade by variant and ancestry. V122I (p.Val142Ile, 3–4% of Black Americans) mainly causes heart failure after age 60 years and V30M (p.Val50Met) neuropathy; penetrance is incomplete.',
  table: {
    caption: 'Amyloidosis risk by variant',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Cumulative risk or frequency (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'v122i-hf',
        name: 'V122I, heart failure prevalence, hospital biobank, age 50 years or older',
        women: { risk: '44% (noncarriers 30%)', odds: '1.7' },
        men: { risk: '44% (noncarriers 30%)', odds: '1.7' }
      },
      {
        id: 'v122i-hf75',
        name: 'V122I, heart failure by age 75',
        women: { risk: '16.7%', odds: 'Not established' },
        men: { risk: '16.7%', odds: 'Not established' }
      },
      {
        id: 'v122i-any75',
        name: 'V122I, any amyloid-type diagnosis by age 75',
        women: { risk: '37.4%', odds: 'Not established' },
        men: { risk: '37.4%', odds: 'Not established' }
      },
      {
        id: 'v122i-pn',
        name: 'V122I, polyneuropathy by age 75',
        women: { risk: '7.9%', odds: '1.5–6.4' },
        men: { risk: '7.9%', odds: '1.5–6.4' }
      },
      {
        id: 'v122i-cts',
        name: 'V122I, carpal tunnel syndrome by age 75',
        women: { risk: '13.2%', odds: 'Not established' },
        men: { risk: '13.2%', odds: 'Not established' }
      },
      {
        id: 'v122i-overt',
        name: 'V122I, overt cardiomyopathy on echocardiography after 65',
        women: { risk: '7%', odds: 'Not established' },
        men: { risk: '7%', odds: 'Not established' }
      },
      {
        id: 'v30m-pt',
        name: 'V30M, disease by age 70, Portuguese families',
        women: { risk: '91%', odds: 'Not established' },
        men: { risk: '91%', odds: 'Not established' }
      },
      {
        id: 'v30m-fr',
        name: 'V30M, disease by age 70, French families',
        women: { risk: '50%', odds: 'Not established' },
        men: { risk: '50%', odds: 'Not established' }
      },
      {
        id: 'v30m-se',
        name: 'V30M, disease by age 70, Swedish families',
        women: { risk: '36%', odds: 'Not established' },
        men: { risk: '36%', odds: 'Not established' }
      },
      {
        id: 'cardiac-symptomatic',
        name: 'Mixed variants, cardiac disease if symptomatic',
        women: { risk: '42.1%', odds: 'Not established' },
        men: { risk: '42.1%', odds: 'Not established' }
      }
    ],
    note: 'V122I: unselected cohorts of African ancestry. V30M: affected families. Last row: diagnosed patients. All rows pool both sexes; sex-specific estimates are not available. One biobank found no sex difference in common manifestations, while referral series show more cardiomyopathy in men.'
  },
  riskDetails: {
    notes: [
      'Family and referral series report far higher penetrance (about 80% clinical penetrance in V122I men in early referral studies) than unselected cohorts. V122I is thought to have little effect on cardiac function before age 60 years. V30M onset is earlier and penetrance higher in endemic Portuguese and Japanese foci (often the third to fifth decade) than elsewhere.'
    ],
    sections: [
      {
        title: 'V122I, heart failure prevalence, hospital biobank, age 50 years or older',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Penn Medicine Biobank (hospital-based, African ancestry, median age 64 years): 51 of 116 carriers (44%) versus 1070 of 3608 noncarriers (30%); adjusted OR 1.7 (95% CI 1.2–2.4). BioMe case-control (African and Hispanic/Latino): OR 1.8 (95% CI 1.2–2.7). 10 of 92 carriers with heart failure (11%) were diagnosed with ATTR cardiomyopathy, a median 3 years after symptom onset. Prevalence in a hospital biobank, not risk by age.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Penn Medicine Biobank (hospital-based, African ancestry, median age 64 years): 51 of 116 carriers (44%) versus 1070 of 3608 noncarriers (30%); adjusted OR 1.7 (95% CI 1.2–2.4). BioMe case-control (African and Hispanic/Latino): OR 1.8 (95% CI 1.2–2.7). 10 of 92 carriers with heart failure (11%) were diagnosed with ATTR cardiomyopathy, a median 3 years after symptom onset. Prevalence in a hospital biobank, not risk by age.'
          }
        ],
        sources: [ 'ttrDamrauer' ]
      },
      {
        title: 'V122I, heart failure by age 75',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: UK Biobank (African ancestry): 16.7%; HR 3.2. ARIC (Black participants aged 44–66 years at entry, median follow-up 21.5 years): incident heart failure 29% versus 20% (HR 1.47, 95% CI 1.03–2.10); heart failure-free time after age 53 years 2.0 years shorter. Million Veteran Program (2658 carriers): HR 1.20 (95% CI 1.10–1.31) for heart failure or cardiomyopathy, 1.37 (95% CI 1.14–1.65) for cardiovascular death.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: UK Biobank (African ancestry): 16.7%; HR 3.2. ARIC (Black participants aged 44–66 years at entry, median follow-up 21.5 years): incident heart failure 29% versus 20% (HR 1.47, 95% CI 1.03–2.10); heart failure-free time after age 53 years 2.0 years shorter. Million Veteran Program (2658 carriers): HR 1.20 (95% CI 1.10–1.31) for heart failure or cardiomyopathy, 1.37 (95% CI 1.14–1.65) for cardiovascular death.'
          }
        ],
        sources: [ 'ttrParker', 'ttrQuarta', 'ttrMvp' ]
      },
      {
        title: 'V122I, any amyloid-type diagnosis by age 75',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Polyneuropathy, carpal tunnel syndrome, cardiomyopathy, or heart failure in UK Biobank carriers: 11.9% (95% CI 3.1–19.8%) by age 65 years and 37.4% (95% CI 20.5–50.7%) by 75, versus 13.8% (95% CI 11.6–16.0%) in noncarriers by 75; HR 2.77 (95% CI 1.72–4.47). Only 2 of 243 carriers had a recorded amyloidosis diagnosis. Mean follow-up to age 60 years; few carriers at older ages.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Polyneuropathy, carpal tunnel syndrome, cardiomyopathy, or heart failure in UK Biobank carriers: 11.9% (95% CI 3.1–19.8%) by age 65 years and 37.4% (95% CI 20.5–50.7%) by 75, versus 13.8% (95% CI 11.6–16.0%) in noncarriers by 75; HR 2.77 (95% CI 1.72–4.47). Only 2 of 243 carriers had a recorded amyloidosis diagnosis. Mean follow-up to age 60 years; few carriers at older ages.'
          }
        ],
        sources: [ 'ttrParker' ]
      },
      {
        title: 'V122I, polyneuropathy by age 75',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: UK Biobank: 7.9% (HR 6.9). OR 6.4 (95% CI 2.6–15.6) UK Biobank; 1.6 (95% CI 1.2–2.4) Penn Medicine Biobank; 1.5 (95% CI 1.2–1.8) Million Veteran Program. Prevalence among carriers 2.1–9.0% across the three biobanks.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: UK Biobank: 7.9% (HR 6.9). OR 6.4 (95% CI 2.6–15.6) UK Biobank; 1.6 (95% CI 1.2–2.4) Penn Medicine Biobank; 1.5 (95% CI 1.2–1.8) Million Veteran Program. Prevalence among carriers 2.1–9.0% across the three biobanks.'
          }
        ],
        sources: [ 'ttrParker' ]
      },
      {
        title: 'V122I, carpal tunnel syndrome by age 75',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: UK Biobank: 13.2% (HR 2.7). Million Veteran Program HR 1.43 (95% CI 1.30–1.57). Carpal tunnel syndrome, especially bilateral, is an early sign of ATTR amyloidosis.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: UK Biobank: 13.2% (HR 2.7). Million Veteran Program HR 1.43 (95% CI 1.30–1.57). Carpal tunnel syndrome, especially bilateral, is an early sign of ATTR amyloidosis.'
          }
        ],
        sources: [ 'ttrParker', 'ttrMvp', 'ttrEsc' ]
      },
      {
        title: 'V122I, overt cardiomyopathy after 65',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: ARIC visit 5 (2011–2013, ages above 65 years): 7% of 46 carriers had overt echocardiographic amyloid cardiomyopathy; carriers as a group had worse systolic and diastolic function and higher NT-proBNP. All-cause mortality: ARIC HR 0.99 (95% CI 0.73–1.36); Million Veteran Program HR 1.12 (95% CI 1.01–1.25).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: ARIC visit 5 (2011–2013, ages above 65 years): 7% of 46 carriers had overt echocardiographic amyloid cardiomyopathy; carriers as a group had worse systolic and diastolic function and higher NT-proBNP. All-cause mortality: ARIC HR 0.99 (95% CI 0.73–1.36); Million Veteran Program HR 1.12 (95% CI 1.01–1.25).'
          }
        ],
        sources: [ 'ttrQuarta', 'ttrMvp' ]
      },
      {
        title: 'V30M families',
        rows: [
          {
            label: 'Portugal',
            text: '80% by age 50 years and 91% by age 70 years. Brazil: 83% by age 63 years. V30M in about 1 in 538 people in northern Portugal.'
          },
          { label: 'France', text: '14% by age 50 years and 50% by age 70 years.' },
          {
            label: 'Sweden',
            text: '1.7% by age 30, 5% by 40, 11% by 50, 22% by 60, 36% by 70, 52% by 80, and 69% by age 90 years. About 1.5% of people in endemic northern Sweden are heterozygous.'
          }
        ],
        sources: [ 'ttrClinGenAct' ]
      },
      {
        title: 'Mixed variants, symptomatic patients',
        rows: [
          {
            label: 'THAOS registry',
            text: '611 of 885 carriers of V30M, V122I, L111M, or E89Q (69%) symptomatic; among them sensory neuropathy 86.1%, gastrointestinal symptoms 65.5%, autonomic neuropathy 50.1%, cardiac signs or symptoms 42.1%. Cardiac disease in about half of patients overall. Not a genotype-first population.'
          }
        ],
        sources: [ 'ttrClinGenAct' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run variant-timed surveillance here; refer to an amyloidosis center at any sign.',
      summary: 'Yearly surveillance starts about 10 years before the expected onset.',
      steps: [
        {
          title: 'Confirm the variant',
          decision: 'Phenotype, onset, and penetrance depend on variant and family.',
          actions: [
            [
              'At result',
              'Confirm the exact variant and legacy name (p.Val142Ile is V122I; p.Val50Met is V30M). V122I and L111M mainly cause cardiomyopathy; V30M polyneuropathy with autonomic and gastrointestinal involvement; rare variants leptomeningeal or eye disease.',
              [ 'ttrClinGenAct', 'ttrGeneReviews' ]
            ],
            [
              'Affected relatives',
              "Record onset age and pattern; expected onset is the family's, or the variant's typical onset if no relative is affected.",
              [ 'ttrEsc', 'ttrConceicao' ]
            ],
            [
              'Two copies reported',
              'Refer to a cardiogenetics or amyloidosis center; every child inherits a variant.',
              [ 'ttrGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Start surveillance 10 years before onset',
          decision: 'A normal baseline in a young carrier needs no repeat until the start age.',
          actions: [
            [
              'V122I',
              'Start around age 50 years by the 10-year rule; disease is rarely evident before 60 and no V122I-specific start age is published.',
              [ 'ttrEsc', 'ttrQuarta' ]
            ],
            [
              'V30M or another neuropathic variant',
              "Start 10 years before the family's onset age, which can mean the 20s.",
              [ 'ttrEsc', 'ttrClinGenAct' ]
            ],
            [
              'Every year from the start age',
              'ECG, NT-proBNP, troponin, echocardiogram, neurologic examination for length-dependent sensory loss and autonomic symptoms, ophthalmology review, creatinine, urine albumin, and weight or modified BMI.',
              [ 'ttrEsc', 'ttrGeneReviews' ]
            ],
            [
              'From the start age',
              'ESC: Holter every 2 years; bone scintigraphy and cardiac MRI every 3 years, sooner if any test is abnormal. GeneReviews: pyrophosphate scintigraphy every 3–5 years and yearly nerve conduction studies.',
              [ 'ttrEsc', 'ttrGeneReviews' ]
            ],
            [
              'Each visit',
              'Ask about carpal tunnel syndrome, lumbar spinal stenosis, numb or burning feet, light-headedness on standing, alternating constipation and diarrhea, early satiety, weight loss, and breathlessness.',
              [ 'ttrEsc', 'ttrGeneReviews', 'ttrParker' ]
            ]
          ]
        },
        {
          title: 'Refer at the first sign',
          decision: 'Rule out light-chain amyloidosis before reading scintigraphy as ATTR.',
          actions: [
            [
              'Raised NT-proBNP or troponin, wall thickening, low or disproportionately low QRS voltage, conduction disease, or atrial fibrillation',
              'Order serum free light chains with serum and urine immunofixation (not protein electrophoresis), then technetium pyrophosphate or DPD scintigraphy. Grade 2–3 myocardial uptake with typical imaging and no monoclonal protein establishes ATTR cardiomyopathy without biopsy; refer to an amyloidosis or cardiomyopathy center.',
              [ 'ttrAccPoints', 'ttrEsc' ]
            ],
            [
              'Neuropathy or autonomic dysfunction',
              'Amyloidosis-center neurology: nerve conduction studies, autonomic testing, and tissue confirmation.',
              [ 'ttrClinGenAct', 'ttrGeneReviews' ]
            ],
            [
              'Vitreous opacities, glaucoma, or new CNS symptoms',
              'Ophthalmology, or brain and spine MRI for leptomeningeal involvement.',
              [ 'ttrClinGenAct', 'ttrGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Leave treatment to the amyloidosis center',
          decision: "Carry the center's plan forward here.",
          actions: [
            [
              'Cardiomyopathy diagnosed',
              'FDA-labeled for adults: tafamidis (61 mg or 80 mg formulation once daily), acoramidis 712 mg twice daily, or vutrisiran 25 mg subcutaneously every 3 months. They slow progression and reduce cardiovascular death and hospitalization but do not reverse disease.',
              [ 'ttrTafamidis', 'ttrAcoramidis', 'ttrVutrisiran', 'ttrAccPoints' ]
            ],
            [
              'Polyneuropathy diagnosed',
              'FDA-labeled for adults: patisiran infusion every 3 weeks, vutrisiran every 3 months, or eplontersen 45 mg monthly. Liver transplantation now has a limited role.',
              [ 'ttrPatisiran', 'ttrVutrisiran', 'ttrEplontersen', 'ttrGeneReviews' ]
            ],
            [
              'On patisiran, vutrisiran, or eplontersen',
              'Vitamin A at the recommended daily allowance, not more; refer to ophthalmology for night blindness or dry eyes.',
              [ 'ttrPatisiran', 'ttrVutrisiran', 'ttrEplontersen' ]
            ],
            [
              'Asymptomatic carrier',
              'No approved treatment; surveillance is the plan.',
              [ 'ttrClinGenAct', 'ttrEsc' ]
            ]
          ]
        },
        {
          title: 'Apply amyloid-specific cautions',
          decision: 'These differ from routine heart failure care.',
          actions: [
            [
              'Atrial fibrillation with cardiac amyloidosis',
              'Anticoagulate regardless of CHA2DS2-VASc score; transesophageal echocardiography before any cardioversion.',
              [ 'ttrAccPoints' ]
            ],
            [
              'Heart failure with cardiac amyloidosis',
              'Use beta-blockers cautiously; ACE inhibitors and ARBs are often poorly tolerated (orthostatic hypotension). Avoid diflunisal with kidney disease, decompensated heart failure, or gastrointestinal bleeding.',
              [ 'ttrAccPoints' ]
            ],
            [
              'Rate control or heart failure drugs with cardiac amyloidosis',
              'Avoid non-dihydropyridine calcium channel blockers (verapamil, diltiazem). Use digoxin only with caution and specialist input, at low dose with drug-level monitoring.',
              [ 'ttrAdam' ]
            ],
            [
              'Sick sinus syndrome or second- or third-degree AV block',
              'Pacemaker evaluation. ICD after hemodynamically unstable ventricular arrhythmia when survival over 1 year is expected; primary-prevention ICDs have not consistently improved survival in amyloidosis.',
              [ 'ttrGeneReviews', 'ttrClinGenAct', 'ttrAccPoints' ]
            ],
            [
              'Reduced temperature or pain sensation',
              'Avoid hot-water bottles and local heating devices; they cause low-temperature burns.',
              [ 'ttrGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Offer testing at the first visit.',
          actions: [
            [
              'First-degree relatives',
              'Each has a 50% chance of carrying the variant. Offer adults predictive testing with genetic counseling. Testing minors is discouraged; offer testing in young adulthood, when it can inform career and reproductive planning.',
              [ 'ttrGeneReviews', 'ttrEsc' ]
            ],
            [
              'V122I, African ancestry',
              'A partner may also carry it; a child of two carriers can inherit two copies.',
              [ 'ttrClinGenAct', 'ttrGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run variant-timed surveillance here; refer to an amyloidosis center at any sign.',
      summary: 'Yearly surveillance starts about 10 years before the expected onset.',
      steps: [
        {
          title: 'Confirm the variant',
          decision: 'Phenotype, onset, and penetrance depend on variant and family.',
          actions: [
            [
              'At result',
              'Confirm the exact variant and legacy name (p.Val142Ile is V122I; p.Val50Met is V30M). V122I and L111M mainly cause cardiomyopathy; V30M polyneuropathy with autonomic and gastrointestinal involvement; rare variants leptomeningeal or eye disease.',
              [ 'ttrClinGenAct', 'ttrGeneReviews' ]
            ],
            [
              'Affected relatives',
              "Record onset age and pattern; expected onset is the family's, or the variant's typical onset if no relative is affected.",
              [ 'ttrEsc', 'ttrConceicao' ]
            ],
            [
              'Two copies reported',
              'Refer to a cardiogenetics or amyloidosis center; every child inherits a variant.',
              [ 'ttrGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Start surveillance 10 years before onset',
          decision: 'A normal baseline in a young carrier needs no repeat until the start age.',
          actions: [
            [
              'V122I',
              'Start around age 50 years by the 10-year rule; disease is rarely evident before 60 and no V122I-specific start age is published.',
              [ 'ttrEsc', 'ttrQuarta' ]
            ],
            [
              'V30M or another neuropathic variant',
              "Start 10 years before the family's onset age, which can mean the 20s.",
              [ 'ttrEsc', 'ttrClinGenAct' ]
            ],
            [
              'Every year from the start age',
              'ECG, NT-proBNP, troponin, echocardiogram, neurologic examination for length-dependent sensory loss and autonomic symptoms, ophthalmology review, creatinine, urine albumin, and weight or modified BMI.',
              [ 'ttrEsc', 'ttrGeneReviews' ]
            ],
            [
              'From the start age',
              'ESC: Holter every 2 years; bone scintigraphy and cardiac MRI every 3 years, sooner if any test is abnormal. GeneReviews: pyrophosphate scintigraphy every 3–5 years and yearly nerve conduction studies.',
              [ 'ttrEsc', 'ttrGeneReviews' ]
            ],
            [
              'Each visit',
              'Ask about carpal tunnel syndrome, lumbar spinal stenosis, numb or burning feet, light-headedness on standing, alternating constipation and diarrhea, early satiety, weight loss, erectile dysfunction, and breathlessness.',
              [ 'ttrEsc', 'ttrGeneReviews', 'ttrParker' ]
            ]
          ]
        },
        {
          title: 'Refer at the first sign',
          decision: 'Rule out light-chain amyloidosis before reading scintigraphy as ATTR.',
          actions: [
            [
              'Raised NT-proBNP or troponin, wall thickening, low or disproportionately low QRS voltage, conduction disease, or atrial fibrillation',
              'Order serum free light chains with serum and urine immunofixation (not protein electrophoresis), then technetium pyrophosphate or DPD scintigraphy. Grade 2–3 myocardial uptake with typical imaging and no monoclonal protein establishes ATTR cardiomyopathy without biopsy; refer to an amyloidosis or cardiomyopathy center.',
              [ 'ttrAccPoints', 'ttrEsc' ]
            ],
            [
              'Neuropathy or autonomic dysfunction',
              'Amyloidosis-center neurology: nerve conduction studies, autonomic testing, and tissue confirmation.',
              [ 'ttrClinGenAct', 'ttrGeneReviews' ]
            ],
            [
              'Vitreous opacities, glaucoma, or new CNS symptoms',
              'Ophthalmology, or brain and spine MRI for leptomeningeal involvement.',
              [ 'ttrClinGenAct', 'ttrGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Leave treatment to the amyloidosis center',
          decision: "Carry the center's plan forward here.",
          actions: [
            [
              'Cardiomyopathy diagnosed',
              'FDA-labeled for adults: tafamidis (61 mg or 80 mg formulation once daily), acoramidis 712 mg twice daily, or vutrisiran 25 mg subcutaneously every 3 months. They slow progression and reduce cardiovascular death and hospitalization but do not reverse disease.',
              [ 'ttrTafamidis', 'ttrAcoramidis', 'ttrVutrisiran', 'ttrAccPoints' ]
            ],
            [
              'Polyneuropathy diagnosed',
              'FDA-labeled for adults: patisiran infusion every 3 weeks, vutrisiran every 3 months, or eplontersen 45 mg monthly. Liver transplantation now has a limited role.',
              [ 'ttrPatisiran', 'ttrVutrisiran', 'ttrEplontersen', 'ttrGeneReviews' ]
            ],
            [
              'On patisiran, vutrisiran, or eplontersen',
              'Vitamin A at the recommended daily allowance, not more; refer to ophthalmology for night blindness or dry eyes.',
              [ 'ttrPatisiran', 'ttrVutrisiran', 'ttrEplontersen' ]
            ],
            [
              'Asymptomatic carrier',
              'No approved treatment; surveillance is the plan.',
              [ 'ttrClinGenAct', 'ttrEsc' ]
            ]
          ]
        },
        {
          title: 'Apply amyloid-specific cautions',
          decision: 'These differ from routine heart failure care.',
          actions: [
            [
              'Atrial fibrillation with cardiac amyloidosis',
              'Anticoagulate regardless of CHA2DS2-VASc score; transesophageal echocardiography before any cardioversion.',
              [ 'ttrAccPoints' ]
            ],
            [
              'Heart failure with cardiac amyloidosis',
              'Use beta-blockers cautiously; ACE inhibitors and ARBs are often poorly tolerated (orthostatic hypotension). Avoid diflunisal with kidney disease, decompensated heart failure, or gastrointestinal bleeding.',
              [ 'ttrAccPoints' ]
            ],
            [
              'Rate control or heart failure drugs with cardiac amyloidosis',
              'Avoid non-dihydropyridine calcium channel blockers (verapamil, diltiazem). Use digoxin only with caution and specialist input, at low dose with drug-level monitoring.',
              [ 'ttrAdam' ]
            ],
            [
              'Sick sinus syndrome or second- or third-degree AV block',
              'Pacemaker evaluation. ICD after hemodynamically unstable ventricular arrhythmia when survival over 1 year is expected; primary-prevention ICDs have not consistently improved survival in amyloidosis.',
              [ 'ttrGeneReviews', 'ttrClinGenAct', 'ttrAccPoints' ]
            ],
            [
              'Reduced temperature or pain sensation',
              'Avoid hot-water bottles and local heating devices; they cause low-temperature burns.',
              [ 'ttrGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Offer testing at the first visit.',
          actions: [
            [
              'First-degree relatives',
              'Each has a 50% chance of carrying the variant. Offer adults predictive testing with genetic counseling. Testing minors is discouraged; offer testing in young adulthood, when it can inform career and reproductive planning.',
              [ 'ttrGeneReviews', 'ttrEsc' ]
            ],
            [
              'V122I, African ancestry',
              'A partner may also carry it; a child of two carriers can inherit two copies.',
              [ 'ttrClinGenAct', 'ttrGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'If an amyloidosis center already follows the patient, use its schedule rather than a second one.',
  details: [
    {
      title: 'Severity',
      text: 'Untreated ATTR amyloidosis is progressive and fatal: restrictive heart failure, conduction disease, and arrhythmia; neuropathy progressing to motor weakness, autonomic failure, and cachexia. It is underdiagnosed, especially in Black Americans, and neuropathy is often misdiagnosed as carpal tunnel syndrome or CIDP.',
      sources: [ 'ttrClinGenAct', 'ttrGeneReviews' ]
    },
    {
      title: 'What treatment changes',
      text: 'In a phase 3 trial of 441 patients with wild-type or hereditary ATTR cardiomyopathy, tafamidis lowered all-cause mortality (29.5% versus 42.9%) and cardiovascular hospitalizations (0.48 versus 0.70 per year) and slowed functional decline. Gene silencers halted or slowed neuropathy in phase 3 trials. Established damage does not usually reverse, so treat early.',
      sources: [ 'ttrClinGenAct', 'ttrAccPoints' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive, autosomal dominant (December 2017); strongly actionable (score 11CC) for referral and surveillance guiding tafamidis in cardiac amyloidosis.',
      sources: [ 'ttrClinGen', 'ttrClinGenAct' ]
    },
    {
      title: 'Modifiable risk with V122I',
      text: 'In Black carriers, 0 or 1 cardiovascular risk factor carried a lower heart failure hazard (HR 2.26 versus favorable-profile noncarriers) than 3 or 4 (HR 4.14). Treating hypertension, diabetes, obesity, and high cholesterol is reasonable but does not remove the excess risk.',
      sources: [ 'ttrRiskFactors' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Two TTR variants can occur, such as V122I homozygosity. No separate penetrance or pathway is available; use the same surveillance under an amyloidosis center, which may start earlier.',
    sources: [ 'ttrGeneReviews', 'ttrClinGenAct' ]
  },
  notes: [
    "Figures are cumulative risks to the stated age or proportions in the named cohort, not remaining risk at the patient's current age. Biobank estimates rely on recorded diagnoses and likely undercount disease, while family and registry estimates overstate risk for someone found by panel testing.",
    "Carrier surveillance follows the 2021 ESC position statement (Garcia-Pavia et al.), read through the publisher page, with GeneReviews (Sekijima and Nakamura, revised May 30, 2024) read as its published summary through Europe PMC because the NCBI Bookshelf full text sat behind a bot check. The 2023 ACC expert consensus decision pathway (Kittleson et al.) was read as the ACC key-points summary; its carrier figure was not seen. The 2019 carrier follow-up consensus (Conceição et al.) was read as abstract. Drug details come from current FDA labels (openFDA, checked October 2026); the ACC summary's statement that tafamidis is the only approved ATTR cardiomyopathy drug predates the acoramidis and vutrisiran approvals.",
    'International guidance differs in detail: the ClinGen summary of the 2013 European neuropathy consensus lists 6-monthly assessments once disease is present, GeneReviews suggests yearly surveillance with scintigraphy every 3–5 years in carriers, and the ESC statement suggests scintigraphy and cardiac MRI every 3 years. These are not merged into one schedule beyond what is shown.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'ttrEsc', 'ttrGeneReviews', 'ttrAccPoints', 'ttrConceicao', 'ttrClinGenAct' ],
  sources: {
    ttrGeneReviews: {
      title: 'Hereditary Transthyretin Amyloidosis (GeneReviews)',
      label: 'GeneReviews · Hereditary ATTR amyloidosis 2024',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1194/',
      type: 'Clinical reference',
      note: 'Sekijima and Nakamura; revised May 30, 2024. Summary read through Europe PMC (PMID 20301373): phenotypes, silencers and stabilizers first line, pacemaker for sick sinus or AV block, yearly neurologic, NCS, BNP, ECG, echo, eye, and kidney surveillance, pyrophosphate scintigraphy every 3–5 years, avoid local heating devices, predictive testing, biallelic inheritance. Full text behind an NCBI bot check.'
    },
    ttrClinGenAct: {
      title: 'Familial amyloid neuropathy (TTR): adult actionability summary report (AC145)',
      label: 'ClinGen · TTR actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC145',
      type: 'Evidence summary',
      note: 'Version 2.0.4, literature search October 24, 2019; strong actionability. V30M penetrance by country, V122I frequency 3.0–3.9% in African Americans, THAOS symptom frequencies, cardiac workup, ICD criteria, tafamidis trial results, 6-monthly monitoring once diseased, liver transplant outcomes.'
    },
    ttrEsc: {
      title: 'Diagnosis and treatment of cardiac amyloidosis: a position statement of the ESC Working Group on Myocardial and Pericardial Diseases',
      label: 'ESC position statement · 2021',
      url: 'https://doi.org/10.1093/eurheartj/ehab072',
      type: 'European position statement',
      note: 'Garcia-Pavia et al., Eur Heart J 2021;42:1554–1568; read through the publisher page. Carrier follow-up from about 10 years before the expected onset: yearly ECG, NT-proBNP, troponin, echo, neurologic and eye review; Holter every 2 years; scintigraphy and CMR every 3 years; non-invasive diagnosis criteria; red flags; no predictive testing of minors.'
    },
    ttrAccPoints: {
      title: '2023 ACC Expert Consensus Decision Pathway on Comprehensive Multidisciplinary Care for the Patient With Cardiac Amyloidosis: key points',
      label: 'ACC ECDP · 2023 key points',
      url: 'https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2023/01/19/14/49/2023-acc-consensus-on-cardiac-amyloidosis',
      type: 'US expert consensus (summary)',
      note: 'Summary of Kittleson et al., J Am Coll Cardiol 2023;81:1076–1126 (doi 10.1016/j.jacc.2022.11.022); the full document was not accessible. Free light chains with serum and urine immunofixation before scintigraphy, genetic testing, tafamidis, diflunisal cautions, cautious beta-blockers and poorly tolerated ACE inhibitors or ARBs, anticoagulation in AF regardless of CHA2DS2-VASc, TEE before cardioversion; defibrillators have not consistently improved survival in amyloidosis.'
    },
    ttrAdam: {
      title: 'Progress and challenges in the treatment of cardiac amyloidosis: a review of the literature',
      label: 'Adam et al. · ESC Heart Fail 2021',
      url: 'https://doi.org/10.1002/ehf2.13443',
      type: 'Narrative review',
      note: 'Read in full through Europe PMC (PMC8318516). Non-dihydropyridine calcium channel blockers contraindicated in cardiac amyloidosis (negative inotropic, chronotropic, and dromotropic effects; verapamil binds amyloid fibrils and can precipitate heart failure); digoxin traditionally contraindicated because it binds amyloid fibrils, more recent data support cautious use at 0.125 mg/day or lower with level monitoring. The 2023 ACC ECDP full text, which carries the same cautions per ACC education material, was not accessible.'
    },
    ttrConceicao: {
      title: 'Early diagnosis of ATTR amyloidosis through targeted follow-up of identified carriers of TTR gene mutations',
      label: 'Conceição et al. · Amyloid 2019',
      url: 'https://doi.org/10.1080/13506129.2018.1556156',
      type: 'Expert consensus',
      note: 'Abstract read. Baseline for key clinical parameters, timing and frequency of carrier follow-up based on the predicted age of onset for the variant and family, and minimum criteria for symptomatic disease.'
    },
    ttrDamrauer: {
      title: 'Association of the V122I hereditary transthyretin amyloidosis genetic variant with heart failure among individuals of African or Hispanic/Latino ancestry',
      label: 'Damrauer et al. · JAMA 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7081752/',
      type: 'Genotype-first biobank study',
      note: 'Abstract read. Heart failure in 44% of carriers versus 30% of noncarriers aged 50 years or older, adjusted OR 1.7 (95% CI 1.2–2.4); case-control OR 1.8 (1.2–2.7); 11% of carriers with heart failure diagnosed with ATTR cardiomyopathy.'
    },
    ttrParker: {
      title: 'Association of the transthyretin variant V122I with polyneuropathy among individuals of African ancestry',
      label: 'Parker et al. · Sci Rep 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8172853/',
      type: 'Genotype-first biobank study',
      note: 'Read in full. UK Biobank, Penn Medicine Biobank, Million Veteran Program: polyneuropathy OR 6.4, 1.6, and 1.5; by age 75 years, 37.4% of UK Biobank carriers had any common manifestation, 7.9% polyneuropathy, 13.2% carpal tunnel syndrome, 2.5% cardiomyopathy, 16.7% heart failure; no sex difference.'
    },
    ttrQuarta: {
      title: 'The amyloidogenic V122I transthyretin variant in elderly black Americans',
      label: 'Quarta et al. · NEJM 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4382209/',
      type: 'Community cohort study',
      note: 'Read in full. ARIC, 124 carriers, 21.5 years: incident heart failure HR 1.47 (95% CI 1.03–2.10), no mortality difference, overt amyloid cardiomyopathy in 7% of carriers examined after age 65 years; little effect thought to occur before age 60 years.'
    },
    ttrMvp: {
      title: 'Systemic manifestations and mortality risk in transthyretin V142I variant carriers: a Million Veteran Program analysis',
      label: 'Million Veteran Program · JACC CardioOncol 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12922621/',
      type: 'Genotype-first cohort',
      note: 'Abstract read. 2658 carriers versus 13,459 matched controls: HRs for heart failure or cardiomyopathy 1.20, atrial fibrillation or flutter 1.26, carpal tunnel 1.43, spinal stenosis 1.17, neuropathy 1.24, all-cause death 1.12, cardiovascular death 1.37.'
    },
    ttrRiskFactors: {
      title: 'Cardiovascular risk factors and genetic risk in transthyretin V142I carriers',
      label: 'TOPMed, REGARDS, All of Us · JACC Heart Fail 2025',
      url: 'https://doi.org/10.1016/j.jchf.2024.08.019',
      type: 'Pooled cohort study',
      note: 'Abstract read. 587 carriers among 18,407 Black participants: heart failure HR 2.26 with a favorable and 4.14 with an unfavorable risk-factor profile versus noncarriers with a favorable profile.'
    },
    ttrTafamidis: {
      title: 'VYNDAQEL and VYNDAMAX (tafamidis) prescribing information',
      label: 'FDA label · Tafamidis 2026',
      url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=1b4121ee-a733-4456-a917-be2603477839',
      type: 'Drug label',
      note: 'Read through openFDA (effective May 2026). ATTR cardiomyopathy, wild-type or hereditary, in adults; 80 mg (Vyndaqel) or 61 mg (Vyndamax) once daily, not interchangeable per mg.'
    },
    ttrAcoramidis: {
      title: 'ATTRUBY (acoramidis) prescribing information',
      label: 'FDA label · Acoramidis 2026',
      url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=913552ef-875d-4cb7-bf05-a7d20a394c38',
      type: 'Drug label',
      note: 'Read through openFDA (effective June 2026). ATTR cardiomyopathy, wild-type or variant, in adults; 712 mg twice daily.'
    },
    ttrPatisiran: {
      title: 'ONPATTRO (patisiran) prescribing information',
      label: 'FDA label · Patisiran 2025',
      url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=e87ec36f-b4b4-49d4-aea4-d4ffb09b0970',
      type: 'Drug label',
      note: 'Read through openFDA (effective September 2025). Polyneuropathy of hereditary ATTR in adults; 0.3 mg/kg IV every 3 weeks with premedication; infusion reactions in 19%; vitamin A supplementation at the recommended daily allowance.'
    },
    ttrVutrisiran: {
      title: 'AMVUTTRA (vutrisiran) prescribing information',
      label: 'FDA label · Vutrisiran 2025',
      url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=8db0facb-81b6-4006-9239-27dc6409c5d3',
      type: 'Drug label',
      note: 'Read through openFDA (effective November 2025). Hereditary ATTR polyneuropathy and wild-type or hereditary ATTR cardiomyopathy in adults; 25 mg subcutaneously every 3 months; vitamin A at the recommended daily allowance, not higher.'
    },
    ttrEplontersen: {
      title: 'WAINUA (eplontersen) prescribing information',
      label: 'FDA label · Eplontersen 2026',
      url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=d7dcb847-71dd-4fff-82d0-d43a465fc096',
      type: 'Drug label',
      note: 'Read through openFDA (effective April 2026). Polyneuropathy of hereditary ATTR in adults; 45 mg subcutaneously monthly; vitamin A at the recommended daily allowance.'
    },
    ttrClinGen: {
      title: 'ClinGen gene-disease validity: TTR and hereditary ATTR amyloidosis',
      label: 'ClinGen · TTR validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_8a189cf4-767c-405c-80dc-4aa1727f6f73-2017-12-11T050000.000Z',
      type: 'Gene curation',
      note: 'Definitive, autosomal dominant; Hypertrophic Cardiomyopathy GCEP, December 11, 2017 (disease label now obsolete in MONDO). Checked October 2026.'
    }
  }
};
