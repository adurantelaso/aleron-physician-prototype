// GLA record for the Aleron genetic reference (Invitae test 16001). X-linked page:
// hemizygous men and heterozygous women have separate risk columns and plans.
export default {
  symbol: 'GLA',
  meta: {
    full: 'Galactosidase alpha',
    sub: 'Fabry disease',
    tags: 'Fabry disease Anderson-Fabry alpha-galactosidase A lyso-Gb3 globotriaosylceramide X-linked cardiomyopathy left ventricular hypertrophy HCM phenocopy kidney failure proteinuria stroke neuropathic pain angiokeratoma cornea verticillata agalsidase migalastat N215S D313Y later-onset cardiac variant women'
  },
  genotype: 'X-linked · Hemizygous men, heterozygous women',
  summary: 'Alpha-galactosidase A loss lets glycolipid build up in the kidney, heart, nerves, and vessels. Classic variants in men cause childhood pain, then kidney failure, cardiomyopathy, and stroke from early middle age; later-onset variants such as N215S mainly cause cardiomyopathy from the fifth decade; women are often affected, later and more variably.',
  table: {
    caption: 'Fabry disease features',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Frequency in registry patients (%)' },
      { key: 'age', label: 'Median age at first event (years)' }
    ],
    rows: [
      {
        id: 'pain',
        name: 'Neuropathic pain',
        women: { freq: '41–64%', age: 'Not available' },
        men: { freq: '62–76%', age: 'Not available' }
      },
      {
        id: 'proteinuria',
        name: 'Proteinuria',
        women: { freq: '33%', age: 'Not available' },
        men: { freq: '44%', age: 'Not available' }
      },
      {
        id: 'renal',
        name: 'Kidney disease progression',
        women: { freq: 'Not available', age: '38' },
        men: { freq: 'Not available', age: '38' }
      },
      {
        id: 'eskd',
        name: 'Kidney failure (dialysis or transplant)',
        women: { freq: '1%', age: 'Not available' },
        men: { freq: '17%', age: 'Not available' }
      },
      {
        id: 'lvh',
        name: 'Left ventricular hypertrophy',
        women: { freq: '28%', age: 'Not available' },
        men: { freq: '46%', age: 'Not available' }
      },
      {
        id: 'cardiac-event',
        name: 'Cardiovascular event',
        women: { freq: 'Not available', age: '47' },
        men: { freq: 'Not available', age: '41' }
      },
      {
        id: 'n215s',
        name: 'Severe cardiac event, p.Asn215Ser variant',
        women: { freq: '8%', age: 'Not available' },
        men: { freq: '31%', age: 'Not available' }
      },
      {
        id: 'stroke',
        name: 'Stroke or TIA',
        women: { freq: '12–27%', age: '43' },
        men: { freq: '12–25%', age: '38' }
      },
      {
        id: 'gi',
        name: 'Gastrointestinal symptoms',
        women: { freq: '50%', age: 'Not available' },
        men: { freq: '55%', age: 'Not available' }
      },
      {
        id: 'microalbuminuria',
        name: 'Microalbuminuria in genotype-first adults',
        women: { freq: 'Not established', age: 'Not available' },
        men: { freq: '36%', age: 'Not available', preliminary: true }
      }
    ],
    note: 'Registry patients, mostly symptomatic, overstate panel-finding risk; ages are medians among those with the event. No row pools both sexes; the median age at kidney disease progression was 38 years for each sex. Last row: UK Biobank carriers, mostly later-onset. † 5 of 14 men.'
  },
  riskDetails: {
    notes: [
      'Untreated life expectancy was estimated at 50–58 years in men and 70–75 years in women, mostly in classic disease.',
      'Later-onset variants are about 11 times as common as classic ones; in UK Biobank, disease-causing variants occurred in 1 in 5573 adults, almost all later-onset, and most carriers had no recorded features by mean age 55 years.'
    ],
    sections: [
      {
        title: 'Neuropathic pain',
        rows: [
          {
            label: 'Women',
            text: '41–64%; any neurologic symptoms 47–79%. Median age at first symptoms 13 years.'
          },
          {
            label: 'Men',
            text: '62–76%; any neurologic symptoms 67–84%. Median age at first symptoms 9 years; pain is the most frequent first symptom (62%), beginning at ages 3–10 years in classic disease.'
          }
        ],
        sources: [ 'glaClinGenAct', 'glaEng' ]
      },
      {
        title: 'Proteinuria',
        rows: [
          {
            label: 'Women',
            text: '33%. Among 1077 registry women: proteinuria of 300 mg/day or more in 39.0%, more than 1 g/day in 22.2%; eGFR below 60 mL/min/1.73 m² in 19.0% of 638 adults.'
          },
          { label: 'Men', text: '44%.' }
        ],
        sources: [ 'glaClinGenAct', 'glaWilcox' ]
      },
      {
        title: 'Kidney disease progression',
        rows: [
          { label: 'Women', text: 'Median age 38 years at progression, the same as in men.' },
          {
            label: 'Men',
            text: 'Median age 38 years at progression, the same as in women. Classic disease usually reaches kidney failure in the third to fifth decade.'
          }
        ],
        sources: [ 'glaEng', 'glaGeneReviews' ]
      },
      {
        title: 'Kidney failure (dialysis or transplant)',
        rows: [
          { label: 'Women', text: '1%. Rare with N215S: renal impairment in 3% of N215S women.' },
          {
            label: 'Men',
            text: '17% (transplant 10%, dialysis 7%). Rare with N215S: renal impairment in 17% of N215S men, mostly at ages 65–74 years.'
          }
        ],
        sources: [ 'glaClinGenAct', 'glaN215S' ]
      },
      {
        title: 'Left ventricular hypertrophy',
        rows: [
          { label: 'Women', text: '28%. N215S women: thickening mainly at ages 55–64 years.' },
          {
            label: 'Men',
            text: '46%. N215S men: mean septal thickness 13.4 mm at ages 25–34 years, rising with age like classic men; 88% had 11 mm or more at first assessment.'
          }
        ],
        sources: [ 'glaClinGenAct', 'glaN215S' ]
      },
      {
        title: 'Cardiovascular event',
        rows: [
          {
            label: 'Women',
            text: 'Median age 47 years. 20% of 1077 registry women had a major cerebrovascular, cardiac, or renal event (median age 46 years). Palpitations, arrhythmia, angina, or exertional breathlessness 23–65%.'
          },
          {
            label: 'Men',
            text: 'Median age 41 years. Palpitations, arrhythmia, angina, or exertional breathlessness 22–69%. Sexes pooled: systematic review of 4185 patients (50% men, mean age 37.6 years, 1.2–10 years of follow-up): 8.3% died, 75% of deaths cardiovascular, sudden cardiac death 62% of reported deaths; ventricular tachycardia prevalence 15.3%.'
          }
        ],
        sources: [ 'glaEng', 'glaWilcox', 'glaClinGenAct' ]
      },
      {
        title: 'Severe cardiac event, p.Asn215Ser variant',
        rows: [
          {
            label: 'Women',
            text: '5 of 66 (8%) at mean age 51.1 years, versus 15% of classic women at 50.2 years.'
          },
          {
            label: 'Men',
            text: '18 of 59 (31%), mostly arrhythmia or a cardiac procedure, at mean age 52.3 years, versus 21% of classic men at 43.3 years. Cerebrovascular and renal events were rare.'
          }
        ],
        sources: [ 'glaN215S' ]
      },
      {
        title: 'Stroke or TIA',
        rows: [
          {
            label: 'Women',
            text: '12–27%, median age 43 years. Stroke in 4.3% of women among 2446 registry patients.'
          },
          {
            label: 'Men',
            text: '12–25%, median age 38 years. Stroke in 6.9%; men aged 35–45 years had about 12 times the general-population stroke rate. About 46% had their first stroke before diagnosis.'
          }
        ],
        sources: [ 'glaClinGenAct', 'glaEng' ]
      },
      {
        title: 'Gastrointestinal symptoms',
        rows: [ { label: 'Women', text: 'Abdominal pain or diarrhea 50%.' }, { label: 'Men', text: '55%.' } ],
        sources: [ 'glaClinGenAct' ]
      },
      {
        title: 'Microalbuminuria in genotype-first adults †',
        rows: [
          {
            label: 'Women',
            text: 'Not established: 2 of 19 UK Biobank women had an albumin-to-creatinine ratio above 3.0 mg/mmol, no different from background.'
          },
          {
            label: 'Men',
            text: '5 of 14 (36%) versus 6.0% of background; OR 9.33 (95% CI 2.45–31.01). Mostly later-onset variants (half N215S).'
          }
        ],
        sources: [ 'glaUkb' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run baseline and organ surveillance here; refer to a Fabry center for treatment.',
      summary: 'Refer to a Fabry center even without symptoms.',
      steps: [
        {
          title: 'Confirm variant and phenotype',
          decision: 'Classic versus later-onset disease sets phenotype and treatment thresholds.',
          actions: [
            [
              'At result',
              'Confirm the classification. Some variants once called pathogenic are benign: in 38,242 people tested for Fabry disease, p.Asp313Tyr (D313Y) carriers had no Fabry clinical or biochemical phenotype, and the authors reclassified it as benign; a modifier role is unresolved. If the report names D313Y, p.Ala143Thr, or another contested variant, have a Fabry center or clinical genetics review it before any workup.',
              [ 'glaD313Y', 'glaUkbPheno' ]
            ],
            [
              'At result',
              'Ask whether the variant is classic or later-onset. p.Asn215Ser (N215S), the most common later-onset variant in European ancestry, mainly affects the heart; truncating variants usually cause classic disease.',
              [ 'glaN215S', 'glaUkb', 'glaGeneReviews' ]
            ],
            [
              'At result',
              'Plasma lyso-Gb3. Enzyme activity is often normal in women and cannot exclude disease; definite diagnosis needs a characteristic sign (neuropathic pain, cornea verticillata, clustered angiokeratoma), raised plasma (lyso)Gb3, or an affected relative with the same variant.',
              [ 'glaBiegstraaten', 'glaUkb' ]
            ]
          ]
        },
        {
          title: 'Order kidney, heart, and neurologic baseline',
          decision: 'Results decide whether treatment starts.',
          actions: [
            [
              'At result',
              'Creatinine with eGFR, urinalysis, and urine albumin-to-creatinine ratio, with a 24-hour or spot protein measure if albuminuria is present. Check 25-hydroxyvitamin D and correct deficiency.',
              [ 'glaGeneReviews', 'glaClinGenAct', 'glaBiegstraaten' ]
            ],
            [
              'At result',
              'Blood pressure, lipids, glucose, and weight; manage vascular risk factors aggressively.',
              [ 'glaClinGenAct' ]
            ],
            [
              'At result',
              'ECG and echocardiogram; cardiology for cardiac MRI if either is abnormal. Thickening in women tends to appear from the sixth decade, earlier with classic variants.',
              [ 'glaGeneReviews', 'glaBiegstraaten', 'glaN215S' ]
            ],
            [
              'At result',
              'Brain MRI for white matter lesions and prior infarcts, audiology, and ophthalmology for cornea verticillata. Ask about burning hand and foot pain, heat intolerance, reduced sweating, abdominal pain and diarrhea, tinnitus, and depression.',
              [ 'glaGeneReviews', 'glaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Refer to a Fabry center',
          decision: 'The center decides on enzyme replacement or migalastat; carry its plan forward.',
          actions: [
            [
              'At result, even without symptoms',
              'Women with classic variants can be as severely affected as men; treat at early signs of kidney, heart, or brain involvement.',
              [ 'glaBiegstraaten', 'glaGeneReviews', 'glaWilcox' ]
            ],
            [
              'Maximal wall thickness above 12 mm with little fibrosis, or rhythm disturbance',
              'Class I indications in classic or later-onset disease.',
              [ 'glaBiegstraaten' ]
            ],
            [
              'Microalbuminuria, proteinuria, or eGFR below 90 mL/min/1.73 m²',
              'Weaker indications (class IIA for eGFR 60–90 in classic disease, otherwise IIB), ideally once shown to be due to Fabry disease.',
              [ 'glaBiegstraaten' ]
            ],
            [
              'Treatment chosen',
              'Enzyme replacement every 2 weeks: agalsidase beta or pegunigalsidase alfa in the US (agalsidase alfa outside the US), starting supervised; or oral migalastat for amenable variants only.',
              [ 'glaClinGenAct', 'glaGeneReviews', 'glaElfabrio' ]
            ]
          ]
        },
        {
          title: 'Keep the surveillance schedule',
          decision: 'The Fabry center shortens intervals once disease appears.',
          actions: [
            [
              'Every year',
              'Creatinine, eGFR, urinalysis, and urine albumin-to-creatinine ratio; more often once abnormal.',
              [ 'glaGeneReviews' ]
            ],
            [
              'From age 18 years, every 2 years or as the center advises',
              'Cardiology with ECG and echocardiogram. Interval uncertain (GeneReviews: "biannual"); confirm with the Fabry center.',
              [ 'glaGeneReviews' ]
            ],
            [
              'Every 2–3 years from age 18 years',
              'Brain MRI or MR angiography; neurologic review yearly.',
              [ 'glaGeneReviews' ]
            ],
            [ 'Every 2 years', 'Audiology.', [ 'glaGeneReviews' ] ],
            [
              'Every year',
              'Review pain, sweating, gastrointestinal, respiratory, and mood symptoms; repeat lyso-Gb3 if the center follows it.',
              [ 'glaGeneReviews', 'glaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Reduce vascular and kidney risk',
          decision: 'Applies whether or not specific treatment has started.',
          actions: [
            [
              'Proteinuria or albuminuria',
              'ACE inhibitor or ARB; control blood pressure by kidney disease guidelines.',
              [ 'glaGeneReviews', 'glaBiegstraaten' ]
            ],
            [
              'Age 35 years onward',
              'Aspirin may be offered for stroke prevention (European consensus); weigh bleeding risk.',
              [ 'glaClinGenAct' ]
            ],
            [
              'All patients',
              'No smoking. Avoid temperature extremes and very strenuous endurance exercise that triggers pain; keep hydrated; treat fever promptly.',
              [ 'glaClinGenAct', 'glaGeneReviews' ]
            ],
            [
              'Antiarrhythmic needed',
              'Avoid amiodarone where possible: interference with enzyme replacement is reported (clinical evidence lacking), and its corneal deposits mimic cornea verticillata.',
              [ 'glaClinGenAct', 'glaGeneReviews', 'glaBiegstraaten' ]
            ],
            [
              'Planned surgery',
              'Preoperative kidney and heart assessment; anticipate a difficult airway.',
              [ 'glaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Act on triggers',
          decision: 'Refer between scheduled reviews.',
          actions: [
            [
              'Palpitations, syncope, bradycardia, or atrial fibrillation',
              'Ambulatory ECG monitoring; cardiology or electrophysiology.',
              [ 'glaClinGenAct', 'glaN215S' ]
            ],
            [
              'TIA or stroke',
              'Stroke pathway, then antiplatelet and statin by secondary prevention guidelines; prolonged monitoring for atrial fibrillation.',
              [ 'glaBiegstraaten', 'glaN215S' ]
            ],
            [
              'Proteinuria, falling eGFR, or eGFR below 60 mL/min/1.73 m²',
              'Nephrology for KDIGO chronic kidney disease care alongside Fabry treatment.',
              [ 'glaGeneReviews', 'glaBiegstraaten' ]
            ],
            [
              'Neuropathic pain',
              'Gabapentin, carbamazepine, or phenytoin; avoid triggers.',
              [ 'glaGeneReviews' ]
            ],
            [
              'Hearing loss or depression',
              'Audiology for hearing aids; psychological support.',
              [ 'glaGeneReviews', 'glaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Women are often the first in a family tested.',
          actions: [
            [
              'Children',
              "Each child has a 50% chance of inheriting it; sons follow the men's plan, daughters this one. Prenatal and preimplantation testing are possible.",
              [ 'glaGeneReviews' ]
            ],
            [
              'Parents, siblings, and wider family',
              'Familial variant testing. Without a known familial variant, enzyme activity can screen men; only genetic testing is reliable in women.',
              [ 'glaGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run baseline and organ surveillance here; refer to a Fabry center for treatment.',
      summary: 'Refer to a Fabry center now.',
      steps: [
        {
          title: 'Confirm variant and phenotype',
          decision: 'Classic versus later-onset disease sets phenotype and treatment thresholds.',
          actions: [
            [
              'At result',
              'Confirm the classification. Some variants once called pathogenic are benign: in 38,242 people tested for Fabry disease, p.Asp313Tyr (D313Y) carriers had no Fabry clinical or biochemical phenotype, and the authors reclassified it as benign; a modifier role is unresolved. If the report names D313Y, p.Ala143Thr, or another contested variant, have a Fabry center or clinical genetics review it before any workup.',
              [ 'glaD313Y', 'glaUkbPheno' ]
            ],
            [
              'At result',
              'Ask whether the variant is classic or later-onset. p.Asn215Ser (N215S), the most common later-onset variant in European ancestry, mainly affects the heart; truncating variants usually cause classic disease.',
              [ 'glaN215S', 'glaUkb', 'glaGeneReviews' ]
            ],
            [
              'At result',
              'Leukocyte alpha-galactosidase A activity and plasma lyso-Gb3. Definite diagnosis: activity 5% or less of the reference mean plus a characteristic sign (neuropathic pain, cornea verticillata, clustered angiokeratoma), raised plasma (lyso)Gb3, or an affected relative with the same variant. Classic disease is usually below 1%.',
              [ 'glaBiegstraaten', 'glaGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Order kidney, heart, and neurologic baseline',
          decision: 'Results decide whether treatment starts.',
          actions: [
            [
              'At result',
              'Creatinine with eGFR, urinalysis, and urine albumin-to-creatinine ratio, with a 24-hour or spot protein measure if albuminuria is present. Check 25-hydroxyvitamin D and correct deficiency.',
              [ 'glaGeneReviews', 'glaClinGenAct', 'glaBiegstraaten' ]
            ],
            [
              'At result',
              'Blood pressure, lipids, glucose, and weight; manage vascular risk factors aggressively.',
              [ 'glaClinGenAct' ]
            ],
            [
              'At result',
              'ECG and echocardiogram; cardiology for cardiac MRI if either is abnormal. Look for sinus bradycardia, atrial fibrillation, repolarization changes, and maximal wall thickness above 12 mm.',
              [ 'glaGeneReviews', 'glaBiegstraaten', 'glaN215S' ]
            ],
            [
              'At result',
              'Brain MRI for white matter lesions and prior infarcts, audiology, and ophthalmology for cornea verticillata. Ask about burning hand and foot pain, heat intolerance, reduced sweating, abdominal pain and diarrhea, tinnitus, and depression.',
              [ 'glaGeneReviews', 'glaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Refer to a Fabry center',
          decision: 'The center decides on enzyme replacement or migalastat; carry its plan forward.',
          actions: [
            [
              'At result',
              'Treat at early signs of kidney, heart, or brain involvement. Without signs, guidance differs: GeneReviews favors starting as early as possible in all males; the European consensus reserves treatment of classic disease without signs for consideration from age 16 years. The Fabry center decides.',
              [ 'glaBiegstraaten', 'glaGeneReviews' ]
            ],
            [
              'Microalbuminuria, proteinuria, eGFR 60–90 mL/min/1.73 m², maximal wall thickness above 12 mm with little fibrosis, or rhythm disturbance',
              'Class I indications in classic disease; the same signs apply in later-onset disease, with eGFR 60–90 weaker. Stroke, TIA, white matter lesions, and neuropathic pain are weaker indications.',
              [ 'glaBiegstraaten' ]
            ],
            [
              'Treatment chosen',
              'Enzyme replacement intravenously every 2 weeks: agalsidase beta or pegunigalsidase alfa in the US (agalsidase alfa outside the US), starting supervised (infusion reactions in about 10%; anaphylaxis possible). Oral migalastat only for amenable variants; in non-amenable variants it may lower enzyme activity.',
              [ 'glaClinGenAct', 'glaGeneReviews', 'glaElfabrio' ]
            ],
            [
              'Severe kidney failure, dialysis, or cognitive decline',
              'Do not withhold treatment on these grounds alone.',
              [ 'glaBiegstraaten' ]
            ]
          ]
        },
        {
          title: 'Keep the surveillance schedule',
          decision: 'The Fabry center shortens intervals once disease appears.',
          actions: [
            [
              'Every year',
              'Creatinine, eGFR, urinalysis, and urine albumin-to-creatinine ratio; more often once abnormal.',
              [ 'glaGeneReviews' ]
            ],
            [ 'Every year from age 18 years', 'Cardiology with ECG and echocardiogram.', [ 'glaGeneReviews' ] ],
            [
              'Every 2–3 years from age 18 years',
              'Brain MRI or MR angiography; neurologic review yearly.',
              [ 'glaGeneReviews' ]
            ],
            [ 'Every year', 'Audiology.', [ 'glaGeneReviews' ] ],
            [
              'Every year',
              'Review pain, sweating, gastrointestinal, respiratory, and mood symptoms; repeat lyso-Gb3 if the center follows it.',
              [ 'glaGeneReviews', 'glaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Reduce vascular and kidney risk',
          decision: 'Applies whether or not specific treatment has started.',
          actions: [
            [
              'Proteinuria or albuminuria',
              'ACE inhibitor or ARB; control blood pressure by kidney disease guidelines.',
              [ 'glaGeneReviews', 'glaBiegstraaten' ]
            ],
            [
              'Age 30 years onward',
              'Aspirin may be offered for stroke prevention (European consensus); weigh bleeding risk.',
              [ 'glaClinGenAct' ]
            ],
            [
              'All patients',
              'No smoking. Avoid temperature extremes and very strenuous endurance exercise that triggers pain; keep hydrated; treat fever promptly.',
              [ 'glaClinGenAct', 'glaGeneReviews' ]
            ],
            [
              'Antiarrhythmic needed',
              'Avoid amiodarone where possible: interference with enzyme replacement is reported (clinical evidence lacking), and its corneal deposits mimic cornea verticillata.',
              [ 'glaClinGenAct', 'glaGeneReviews', 'glaBiegstraaten' ]
            ],
            [
              'Planned surgery',
              'Preoperative kidney and heart assessment; anticipate a difficult airway.',
              [ 'glaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Act on triggers',
          decision: 'Refer between scheduled reviews.',
          actions: [
            [
              'Palpitations, syncope, bradycardia, or atrial fibrillation',
              'Ambulatory ECG monitoring; cardiology or electrophysiology.',
              [ 'glaClinGenAct', 'glaN215S' ]
            ],
            [
              'TIA or stroke',
              'Stroke pathway, then antiplatelet and statin by secondary prevention guidelines; prolonged monitoring for atrial fibrillation.',
              [ 'glaBiegstraaten', 'glaN215S' ]
            ],
            [
              'Proteinuria, falling eGFR, or eGFR below 60 mL/min/1.73 m²',
              'Nephrology for KDIGO chronic kidney disease care alongside Fabry treatment.',
              [ 'glaGeneReviews', 'glaBiegstraaten' ]
            ],
            [
              'Neuropathic pain',
              'Gabapentin, carbamazepine, or phenytoin; avoid triggers.',
              [ 'glaGeneReviews' ]
            ],
            [
              'Hearing loss or depression',
              'Audiology for hearing aids; psychological support.',
              [ 'glaGeneReviews', 'glaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Start with daughters and the maternal line.',
          actions: [
            [
              'Daughters and sons',
              "Every daughter inherits it and follows the women's plan; no son does.",
              [ 'glaGeneReviews' ]
            ],
            [
              'Mother, siblings, and maternal relatives',
              'His mother is very likely heterozygous (de novo variants are rare). Test siblings and maternal relatives.',
              [ 'glaGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'If a Fabry center treats the patient, coordinate every kidney, heart, or antiarrhythmic change with it.',
  details: [
    {
      title: 'Severity',
      text: 'Classic disease shortens life, mainly through heart failure, arrhythmia, and sudden death, most often after kidney replacement therapy. Later-onset variants can cause cardiomyopathy as severe as classic disease in men, usually later.',
      sources: [ 'glaClinGenAct', 'glaN215S' ]
    },
    {
      title: 'What treatment changes',
      text: 'Enzyme replacement trials were small and short, mostly with surrogate outcomes, and showed no difference in mortality or cardiac and cerebrovascular events. Pooled cohorts suggest fewer renal, cardiovascular, and cerebrovascular complications with agalsidase beta, and a meta-analysis found fewer recurrent strokes. Experts favor starting at the earliest organ involvement, since much published benefit comes from late treatment after damage.',
      sources: [ 'glaClinGenAct', 'glaOrtiz' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive (2019); moderately actionable in men (cardiovascular 8CD) and in women (cardiovascular 7CD), with severity in women possibly overstated by secondary ascertainment.',
      sources: [ 'glaClinGen', 'glaClinGenAct' ]
    },
    {
      title: 'Why women vary',
      text: 'Random X-inactivation leaves some women with little or no disease and others as severe as classic men. Before enzyme replacement, life expectancy in women was about 15 years below the general population.',
      sources: [ 'glaGeneReviews', 'glaUkb', 'glaBiegstraaten' ]
    }
  ],
  otherGenotype: {
    title: 'If a woman has two affected copies',
    text: "Rare, usually in consanguineous families. Confirm two variants first: homozygous, or two different variants shown on different X chromosomes (in trans) by parental testing or laboratory phasing, and measure leukocyte enzyme activity. Only a confirmed homozygous or trans genotype, or deficient activity, moves her to the men's plan, under Fabry center care. If both variants are on the same X chromosome, use the women's plan.",
    sources: [ 'glaGeneReviews', 'glaBiegstraaten' ]
  },
  notes: [
    "Registry frequencies describe patients found because of symptoms or family history, not people found by panel testing, and are not remaining risk at the patient's current age. Genotype-first data (UK Biobank) show that most carriers of later-onset variants had no recorded Fabry features by a mean age of 55 years.",
    'Treatment thresholds follow the European Fabry Working Group consensus (Biegstraaten et al. 2015), read in full; surveillance intervals follow GeneReviews Fabry Disease (Mehta and Hughes, revised April 11, 2024), read as its published summary through Europe PMC because the NCBI Bookshelf full text sat behind a bot check. The 2018 adult management recommendations (Ortiz et al.), the 2018 European therapeutic-goals consensus (Wanner et al.), and the 2020 ESC expert consensus were read as abstracts or as summarized in the ClinGen actionability report AC047; the aspirin ages come from that summary. The ClinGen note that only agalsidase beta is approved in the US is dated 2019; the FDA label confirms pegunigalsidase alfa (Elfabrio) approval for adults in 2023. Agalsidase alfa is not FDA-approved.',
    'Where the GeneReviews summary says "biannual" cardiology and audiology review for women, the meaning (twice a year or every 2 years) could not be checked against the full chapter.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'glaBiegstraaten', 'glaGeneReviews', 'glaClinGenAct', 'glaUkb' ],
  sources: {
    glaGeneReviews: {
      title: 'Fabry Disease (GeneReviews)',
      label: 'GeneReviews · Fabry disease 2024',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1292/',
      type: 'Clinical reference',
      note: 'Mehta and Hughes; revised April 11, 2024. Summary read through Europe PMC (PMID 20301469): classic and later-onset phenotypes, diagnosis by enzyme activity in men and genotype in women, ERT with or without migalastat, ACE inhibitor or ARB for proteinuria, pain drugs, yearly kidney tests, cardiology with ECG and echo yearly in men from 18 years and "biannually" in women, brain MRI or MRA every 2–3 years, audiology, avoid smoking, amiodarone uncertain, X-linked family testing. Full text behind an NCBI bot check.'
    },
    glaClinGenAct: {
      title: 'Fabry disease: adult actionability summary report (AC047)',
      label: 'ClinGen · Fabry actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC047',
      type: 'Evidence summary',
      note: 'Version 3.0.3, literature search December 11, 2019; moderate actionability in men and women. Registry frequencies by sex, life expectancy, stroke rates, mortality review, ERT and migalastat evidence, aspirin from 30 years (men) and 35 years (women), vitamin D, avoid smoking, temperature extremes, and amiodarone, preoperative assessment, infusion reactions about 10%.'
    },
    glaBiegstraaten: {
      title: 'Recommendations for initiation and cessation of enzyme replacement therapy in patients with Fabry disease: the European Fabry Working Group consensus document',
      label: 'European Fabry Working Group · 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4383065/',
      type: 'Expert consensus',
      note: 'Orphanet J Rare Dis 2015;10:36; read in full. Definite diagnosis criteria by sex (enzyme 5% or less in men, characteristic signs, (lyso)Gb3, affected relative); start criteria by sex and classic or non-classic disease (albuminuria, proteinuria, eGFR, wall thickness above 12 mm, rhythm disturbance, white matter lesions, stroke, pain); do not withhold for kidney failure or cognitive decline; ACE inhibitor or ARB and antiplatelet therapy.'
    },
    glaEng: {
      title: 'Fabry disease: baseline medical characteristics of a cohort of 1765 males and females in the Fabry Registry',
      label: 'Eng et al. · J Inherit Metab Dis 2007',
      url: 'https://doi.org/10.1007/s10545-007-0521-2',
      type: 'Registry cohort',
      note: 'Abstract read. Median age at symptom onset 9 years (men) and 13 years (women); renal progression at a median 38 years in both; cerebrovascular events at 38 (men) and 43 (women); cardiovascular events at 41 and 47.'
    },
    glaWilcox: {
      title: 'Females with Fabry disease frequently have major organ involvement: lessons from the Fabry Registry',
      label: 'Wilcox et al. · Mol Genet Metab 2008',
      url: 'https://doi.org/10.1016/j.ymgme.2007.09.013',
      type: 'Registry cohort',
      note: 'Abstract read. 1077 women: 69.4% symptomatic; 20% had major cerebrovascular, cardiac, or renal events at a median 46 years; 19.0% of adults with eGFR data below 60 mL/min/1.73 m²; proteinuria 300 mg/day or more in 39.0%.'
    },
    glaN215S: {
      title: 'Phenotypic characteristics of the p.Asn215Ser (p.N215S) GLA mutation in male and female patients with Fabry disease: a multicenter Fabry Registry study',
      label: 'Germain et al. · Mol Genet Genomic Med 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6081232/',
      type: 'Registry cohort',
      note: 'Read in full. 125 N215S patients versus 401 classic: first severe cardiac events in 31% of N215S men at a mean 52.3 years and 8% of women at 51.1 years; wall thickening from 25–34 years in men and 55–64 years in women; renal impairment 17% of men, 3% of women; prolonged monitoring for atrial fibrillation after stroke.'
    },
    glaUkb: {
      title: 'Prevalence of Fabry disease-causing variants in the UK Biobank',
      label: 'Gilchrist et al. · J Med Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10086508/',
      type: 'Genotype-first cohort',
      note: 'Read in full. 200,643 exomes: disease-causing variants in 1 in 5573, later-onset in 1 in 5732, classic in 1 in 200,643, N215S in 1 in 11,147; microalbuminuria OR 9.33 (95% CI 2.45–31.01) in men; most carriers without recorded Fabry features.'
    },
    glaUkbPheno: {
      title: 'Clinical and biochemical characterization of Fabry disease associated GLA gene variants: data from a large cohort of 469 thousand genotyped subjects of the UK Biobank database',
      label: 'UK Biobank GLA variants · J Inherit Metab Dis 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12535849/',
      type: 'Genotype-first cohort',
      note: 'Abstract read. Pathogenic variants and N215S were associated with a Fabry phenotype score; D313Y, A143T, S126G, and R118C were not, except in people with high cardiovascular risk.'
    },
    glaD313Y: {
      title: 'A retrospective cohort study of the GLA c.937G>T, p.Asp313Tyr variant with no evidence of an association with Fabry disease',
      label: 'D313Y cohort · Neurol Genet 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12202016/',
      type: 'Laboratory cohort study',
      note: 'Abstract read. 38,242 people tested for Fabry disease in Germany: no clinical or biochemical Fabry phenotype with D313Y; reclassified benign. Case reports claiming causation exist.'
    },
    glaOrtiz: {
      title: 'Fabry disease revisited: management and treatment recommendations for adult patients',
      label: 'Ortiz et al. · Mol Genet Metab 2018',
      url: 'https://doi.org/10.1016/j.ymgme.2018.02.014',
      type: 'Expert recommendations',
      note: 'Abstract read, with details via ClinGen: personalized care by phenotype, comprehensive baseline, early ERT, monitoring of non-classic asymptomatic patients, adjunctive therapy, multidisciplinary team.'
    },
    glaElfabrio: {
      title: 'ELFABRIO (pegunigalsidase alfa-iwxj) injection: prescribing information',
      label: 'FDA label · Elfabrio 2023',
      url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/761161s000lbl.pdf',
      type: 'Drug label',
      note: 'Initial US approval 2023; indicated for adults with confirmed Fabry disease; 1 mg/kg intravenously every 2 weeks; boxed warning for hypersensitivity reactions including anaphylaxis. Read October 2026.'
    },
    glaClinGen: {
      title: 'ClinGen gene-disease validity: GLA and Fabry disease',
      label: 'ClinGen · GLA validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_eb4bb6f4-89de-4586-af6b-3f218b8cb4dc-2019-01-23T170000.000Z',
      type: 'Gene curation',
      note: 'Definitive, X-linked; General Gene Curation Expert Panel, January 23, 2019. Checked October 2026.'
    }
  }
};
