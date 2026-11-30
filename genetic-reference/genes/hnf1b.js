// HNF1B, one affected copy: sequence variant or whole-gene deletion (renal cysts and diabetes syndrome, MODY5, ADTKD-HNF1B).
// About half of cases are whole-gene deletions, usually the 1.4 Mb 17q12 recurrent deletion; the panel tests HNF1B for deletions but does not size them.
// Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'HNF1B',
  meta: {
    full: 'HNF1 homeobox B',
    sub: 'Renal cysts and diabetes syndrome',
    tags: 'HNF1B RCAD renal cysts and diabetes MODY5 MODY ADTKD tubulointerstitial kidney disease CAKUT kidney cysts dysplasia chronic kidney disease kidney failure transplant hypomagnesemia magnesium hyperuricemia gout pancreatic hypoplasia exocrine insufficiency fecal elastase liver enzymes uterine malformation genital tract 17q12 deletion autism neurodevelopmental'
  },
  genotype: 'Heterozygous sequence variant or whole-gene deletion',
  summary: 'A sequence variant or whole-gene deletion causes a multisystem disorder led by kidney malformation and slowly progressive kidney disease, with early insulin-requiring diabetes, low magnesium, high urate, abnormal liver tests, pancreatic hypoplasia, and genital tract malformations in some. Expression varies even within families, so every carrier needs baseline kidney and glucose testing.',
  table: {
    caption: 'Kidney, metabolic, and other risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'referred', label: 'Referred patients (%)' },
      { key: 'unsel', label: 'Unselected deletion carriers (%)' },
      { key: 'odds', label: 'Odds ratio (OR)' }
    ],
    rows: [
      {
        id: 'kidney-structure',
        name: 'Kidney structural abnormality (cysts, dysplasia, small or single kidney)',
        women: { referred: '89.6–91%', unsel: 'Not established', odds: 'Not established' },
        men: { referred: '89.6–91%', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'ckd',
        name: 'Chronic kidney disease stage 3–4',
        women: { referred: '44%', unsel: 'Not established', odds: 'Not established' },
        men: { referred: '44%', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'kidney-failure',
        name: 'Kidney failure',
        women: { referred: '12.8–21%', unsel: '10%', odds: '63.29' },
        men: { referred: '12.8–21%', unsel: '10%', odds: '63.29' }
      },
      {
        id: 'diabetes',
        name: 'Diabetes',
        women: { referred: '45–79%', unsel: '60%', odds: '43.74' },
        men: { referred: '45–79%', unsel: '60%', odds: '43.74' }
      },
      {
        id: 'magnesium',
        name: 'Hypomagnesemia',
        women: { referred: '44%', unsel: 'Not established', odds: 'Not established' },
        men: { referred: '44%', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'exocrine',
        name: 'Exocrine pancreatic dysfunction',
        women: { referred: '6.6–76%', unsel: 'Not established', odds: 'Not established' },
        men: { referred: '6.6–76%', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'liver',
        name: 'Abnormal liver tests',
        women: { referred: '15.2–71%', unsel: 'Not established', odds: 'Not established' },
        men: { referred: '15.2–71%', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'genital-women',
        name: 'Genital tract malformation in women (uterus, vagina)',
        women: { referred: '18–50%', unsel: 'Not established', odds: 'Not established' },
        men: null
      },
      {
        id: 'genital-men',
        name: 'Genital tract malformation in men (epididymis, vas deferens)',
        women: null,
        men: {
          referred: '10% (published cases); French cohort uncertain',
          unsel: 'Not established',
          odds: 'Not established'
        }
      },
      {
        id: 'neuro',
        name: 'Neurodevelopmental disorder (17q12 whole-gene deletion only)',
        women: { referred: '40%', unsel: 'Not established', odds: 'Not established (single carrier)' },
        men: { referred: '40%', unsel: 'Not established', odds: 'Not established (single carrier)' }
      }
    ],
    note: 'Referred: frequencies at last follow-up in case series and a French adult cohort, not risks by a stated age; ranges span cohorts differing in age and ascertainment. Unselected: 10 European-ancestry UK Biobank 17q12 deletion carriers aged 40–70 years at recruitment; ORs versus non-carriers. All rows except the genital tract rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Referred: 201 French adults (101 sequence variants, 100 deletions), mostly found through diabetes care, and a review of 254 published cases of all ages. Unselected: 10 European-ancestry deletion carriers among 450,993 European-ancestry UK Biobank participants (11 across all ancestries); all ORs use the 10. No population penetrance exists for sequence variants.'
    ],
    sections: [
      {
        title: 'Kidney structural abnormality',
        rows: [
          {
            label: 'Referred patients',
            text: '89.6% of published cases (96.6% under age 25 years); 91% of French adults, with renal cysts in 122 of 166 (73%). Cysts, dysplasia, or single, small, or horseshoe kidneys. 85–90% of 17q12 deletion carriers in an ascertainment-corrected estimate.'
          },
          { label: 'Unselected deletion carriers', text: 'Not established; no kidney imaging.' }
        ],
        sources: [ 'hnf1bChen', 'hnf1bDubois', 'hnf1bClingenAc', 'hnf1bGeneReviews' ]
      },
      {
        title: 'Chronic kidney disease stage 3–4',
        rows: [
          {
            label: 'Referred patients',
            text: '75 of 169 adults (44%) at follow-up, plus 21% with kidney failure. Less CKD 3–4 or kidney failure with deletions than sequence variants, at diabetes diagnosis (11 of 43 against 27 of 35) and long term (40 of 78 against 71 of 91). Impaired kidney function, a broader definition, in 55.5% of published cases.'
          },
          {
            label: 'Unselected deletion carriers',
            text: 'Not established as a stage 3–4 proportion. Mean eGFR 63.95 mL/min/1.73 m² in 9 carriers against 92.72 mL/min/1.73 m² in non-carriers. eGFR below 60 mL/min/1.73 m² (count not reported): OR 213.9 (95% CI 44.12–1036.96). eGFR below 45 mL/min/1.73 m² including dialysis or transplant: 20% (2 of 10), OR 121.96 (25.18–590.75).'
          }
        ],
        sources: [ 'hnf1bDubois', 'hnf1bChen', 'hnf1bCannon', 'hnf1bClingenAc' ]
      },
      {
        title: 'Kidney failure',
        rows: [
          {
            label: 'Referred patients',
            text: '36 of 169 French adults (21%) and 12.8% of published cases. Usually slow; kidney replacement therapy reported between ages 20 and 80 years.'
          },
          {
            label: 'Unselected deletion carriers',
            text: '1 of 10 (10%), at age 43 years; OR 63.29 (95% CI 8.71–459.92) against 0.3% in non-carriers. Very imprecise.'
          }
        ],
        sources: [ 'hnf1bDubois', 'hnf1bChen', 'hnf1bCannon', 'hnf1bClingenAc' ]
      },
      {
        title: 'Diabetes',
        rows: [
          {
            label: 'Referred patients',
            text: '159 of 201 French adults (79%; ClinGen reports 82%, likely on a smaller denominator with diabetes data), typically insulin-deficient from pancreatic hypoplasia with some hepatic insulin resistance; 111 of 140 (79%) on insulin at follow-up. 45% of published cases (21.6% under age 25 years). MODY5 in about 40% of 17q12 deletion carriers, mostly diagnosed before age 25 years (range 10–50 years). Mean onset about 24 years (range 0–61 years).'
          },
          { label: 'Unselected deletion carriers', text: '6 of 10 (60%); OR 43.74 (95% CI 11.06–172.94).' }
        ],
        sources: [ 'hnf1bDubois', 'hnf1bChen', 'hnf1bGeneReviews', 'hnf1bCannon', 'hnf1bUkka' ]
      },
      {
        title: 'Hypomagnesemia',
        rows: [
          {
            label: 'Referred patients',
            text: '8 of 18 (44%) with CKD stage 1–3 had plasma magnesium below 1.58 mg/dL, against 1 of 48 (2%) children with kidney malformations without an HNF1B variant (single-centre pediatric series). Renal magnesium wasting with low urinary calcium; usually asymptomatic and rarely needs treatment, but can be severe.'
          },
          { label: 'Unselected deletion carriers', text: 'Not reported.' }
        ],
        sources: [ 'hnf1bAdalat', 'hnf1bUkka', 'hnf1bClingenAc' ]
      },
      {
        title: 'Exocrine pancreatic dysfunction',
        rows: [
          {
            label: 'Referred patients',
            text: '29 of 38 French adults tested (76%) had exocrine dysfunction and 59 of 95 imaged (62%) structural pancreatic abnormalities, against 6.6% and 10.4% of published cases, where testing was rare. Fecal elastase is always abnormal in HNF1B diabetes (ISPAD).'
          },
          { label: 'Unselected deletion carriers', text: 'Not established.' }
        ],
        sources: [ 'hnf1bClingenAc', 'hnf1bIspad' ]
      },
      {
        title: 'Abnormal liver tests',
        rows: [
          {
            label: 'Referred patients',
            text: '101 of 142 French adults (71%) had abnormal liver tests and 31 of 97 (32%) abnormal liver imaging; 15.2% of published cases. Usually asymptomatic.'
          },
          {
            label: 'Unselected deletion carriers',
            text: 'Mean ALP 196.9 U/L, ALT 49.24 U/L, AST 65.74 U/L, and GGT 112.0 U/L, all significantly above non-carriers.'
          }
        ],
        sources: [ 'hnf1bClingenAc', 'hnf1bCannon', 'hnf1bUkka' ]
      },
      {
        title: 'Genital tract malformation in women',
        rows: [
          {
            label: 'Women',
            text: '28 of 56 French women (50%); 18% in published cases. Vaginal aplasia, rudimentary or bicornuate uterus, usually found only on imaging for menstrual, fertility, or pregnancy problems.'
          }
        ],
        sources: [ 'hnf1bClingenAc', 'hnf1bAda' ]
      },
      {
        title: 'Genital tract malformation in men',
        rows: [
          {
            label: 'Men',
            text: '10% in published cases. In the French adult cohort, 16 men had genital tract anomalies; summaries report this as 80%, which does not fit the stated denominator of 80 men (16 of 80 would be 20%), so the proportion is uncertain. Epididymal cysts and vas deferens atresia.'
          }
        ],
        sources: [ 'hnf1bClingenAc' ]
      },
      {
        title: 'Neurodevelopmental disorder (17q12 whole-gene deletion only)',
        rows: [
          {
            label: 'Referred patients',
            text: '8 of 20 (40%) with 17q12 deletion kidney disease had a diagnosed neurodevelopmental disorder, against 0 of 18 with intragenic variants. Developmental delay or learning disability in about 50% of deletion carriers; autism, ADHD, schizophrenia, anxiety, and bipolar disorder also described. Attributed to neighbouring genes, not HNF1B.'
          },
          {
            label: 'Unselected deletion carriers',
            text: 'Not established. Coded intellectual disability OR 155.94 (95% CI 22.37–1087.02) rests on one carrier; psychiatric visits OR 2.01 (0.53–7.62), not significant.'
          }
        ],
        sources: [ 'hnf1bClissold', 'hnf1bGeneReviews', 'hnf1bCannon', 'hnf1bClingenAc' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run kidney, electrolyte, and glucose surveillance here; refer nephrology and diabetes triggers.',
      summary: 'Protect the kidneys at every prescribing decision.',
      steps: [
        {
          title: 'Complete the baseline workup',
          decision: 'Check every system once, whatever the family history.',
          actions: [
            [
              'At result',
              'Measure blood pressure, creatinine with eGFR, urine albumin- or protein-to-creatinine ratio, magnesium, calcium, potassium, uric acid, liver enzymes, HbA1c, and fasting glucose.',
              [ 'hnf1bClingenAc', 'hnf1bUkka', 'hnf1bGeneReviews' ]
            ],
            [
              'No recent imaging',
              'Order a kidney and urinary tract ultrasound.',
              [ 'hnf1bUkka', 'hnf1bClingenAc' ]
            ],
            [
              'Whole-gene deletion',
              'Order chromosomal microarray to size the deletion; a 17q12 recurrent deletion adds neurodevelopmental and psychiatric risk.',
              [ 'hnf1bGeneReviews', 'hnf1bClissold' ]
            ],
            [
              'Diabetes already diagnosed',
              'Confirm the diabetes team knows the genetic diagnosis.',
              [ 'hnf1bIspad', 'hnf1bAda' ]
            ]
          ]
        },
        {
          title: 'Repeat kidney and glucose checks',
          decision: 'Yearly creatinine and HbA1c carry most adult surveillance.',
          actions: [
            [ 'Normal kidney function', 'Creatinine and eGFR yearly.', [ 'hnf1bUkka', 'hnf1bClingenAc' ] ],
            [
              'Abnormal kidney ultrasound',
              'Repeat it every 3–5 years for life.',
              [ 'hnf1bUkka', 'hnf1bClingenAc' ]
            ],
            [
              'No diabetes',
              'HbA1c yearly; teach hyperglycemia symptoms: thirst, polyuria, and unexplained weight loss.',
              [ 'hnf1bUkka', 'hnf1bClingenAc' ]
            ],
            [
              'Magnesium, urate, and liver tests',
              'Recheck with routine bloods; no fixed interval.',
              [ 'hnf1bUkka', 'hnf1bClingenAc' ]
            ],
            [
              'eGFR falling or CKD',
              'Manage with nephrology under standard CKD guidance (ADTKD-HNF1B in KDIGO).',
              [ 'hnf1bKdigo', 'hnf1bClingenAc' ]
            ]
          ]
        },
        {
          title: 'Protect kidneys, correct electrolytes',
          decision: 'Apply at every prescribing decision.',
          actions: [
            [
              'Analgesia',
              'Avoid NSAIDs; they can acutely worsen kidney function.',
              [ 'hnf1bClingenAc', 'hnf1bKdigo' ]
            ],
            [
              'Diuretics',
              'Use cautiously; they can worsen hyperuricemia and volume depletion. A low-salt diet is not recommended in ADTKD.',
              [ 'hnf1bClingenAc', 'hnf1bKdigo' ]
            ],
            [ 'Liver', 'Avoid hepatotoxins; monitor liver tests.', [ 'hnf1bClingenAc' ] ],
            [
              '17q12 deletion with a mental health condition',
              'Weigh lithium and other kidney-affecting mood stabilizers carefully with psychiatry. Weigh weight-gaining antipsychotics too; diabetes risk is already raised.',
              [ 'hnf1bClingenAc', 'hnf1bGeneReviews' ]
            ],
            [
              'Low magnesium with cramps, tetany, or arrhythmia',
              'Replace orally; organic salts (citrate, aspartate, gluconate) may absorb better than oxide or sulfate. Mild asymptomatic hypomagnesemia often needs no treatment.',
              [ 'hnf1bClingenAc', 'hnf1bUkka', 'hnf1bAdalat' ]
            ],
            [
              'High urate or gout',
              'Treat early by standard care; gout can start early.',
              [ 'hnf1bClingenAc', 'hnf1bUkka' ]
            ]
          ]
        },
        {
          title: 'Refer diabetes, pancreas, kidney failure',
          decision: 'Unlike HNF1A diabetes, it responds poorly to sulfonylureas.',
          actions: [
            [
              'Diabetes present',
              'Refer to a monogenic diabetes specialist; expect early insulin. An initial response to sulfonylurea or repaglinide (29 of 51) usually fades; 79% were on insulin at a median 12 years. An absent pancreatic body or tail on imaging supports the diagnosis.',
              [ 'hnf1bIspad', 'hnf1bDubois', 'hnf1bClingenAc' ]
            ],
            [
              'Diabetes, steatorrhea, or unexplained weight loss',
              'Check fecal elastase; start enzyme replacement for clinically significant malabsorption.',
              [ 'hnf1bIspad', 'hnf1bUkka' ]
            ],
            [
              'Approaching kidney failure',
              'Nephrology plans transplantation, preferred because disease does not recur in the graft; with diabetes, consider combined kidney and pancreas transplant. Without pre-existing diabetes, ask the transplant team to consider a regimen that avoids tacrolimus and mTOR inhibitors and minimizes corticosteroids (post-transplant diabetes risk).',
              [ 'hnf1bKdigo', 'hnf1bClingenAc', 'hnf1bGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers, test relatives',
          decision: 'One third to two thirds of cases are new in the patient (about three quarters of 17q12 deletions).',
          actions: [
            [
              'Absent periods, infertility, or planning pregnancy',
              'Arrange pelvic imaging and gynecology review for uterine or vaginal malformation.',
              [ 'hnf1bClingenAc', 'hnf1bAda' ]
            ],
            [
              '17q12 deletion with learning, developmental, or psychiatric symptoms',
              'Refer for neurodevelopmental or psychiatric assessment.',
              [ 'hnf1bUkka', 'hnf1bGeneReviews', 'hnf1bClissold' ]
            ],
            [
              'Relatives',
              'Each child has a 50% chance; parents may test negative. Offer at-risk relatives cascade testing, with a monogenic diabetes or genetics centre for relatives without symptoms; carriers start the same baseline kidney ultrasound, creatinine, and HbA1c. For a deletion inherited from a parent, test siblings and other at-risk relatives.',
              [ 'hnf1bGeneReviews', 'hnf1bIspad' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run kidney, electrolyte, and glucose surveillance here; refer nephrology and diabetes triggers.',
      summary: 'Protect the kidneys at every prescribing decision.',
      steps: [
        {
          title: 'Complete the baseline workup',
          decision: 'Check every system once, whatever the family history.',
          actions: [
            [
              'At result',
              'Measure blood pressure, creatinine with eGFR, urine albumin- or protein-to-creatinine ratio, magnesium, calcium, potassium, uric acid, liver enzymes, HbA1c, and fasting glucose.',
              [ 'hnf1bClingenAc', 'hnf1bUkka', 'hnf1bGeneReviews' ]
            ],
            [
              'No recent imaging',
              'Order a kidney and urinary tract ultrasound.',
              [ 'hnf1bUkka', 'hnf1bClingenAc' ]
            ],
            [
              'Whole-gene deletion',
              'Order chromosomal microarray to size the deletion; a 17q12 recurrent deletion adds neurodevelopmental and psychiatric risk.',
              [ 'hnf1bGeneReviews', 'hnf1bClissold' ]
            ],
            [
              'Diabetes already diagnosed',
              'Confirm the diabetes team knows the genetic diagnosis.',
              [ 'hnf1bIspad', 'hnf1bAda' ]
            ]
          ]
        },
        {
          title: 'Repeat kidney and glucose checks',
          decision: 'Yearly creatinine and HbA1c carry most adult surveillance.',
          actions: [
            [ 'Normal kidney function', 'Creatinine and eGFR yearly.', [ 'hnf1bUkka', 'hnf1bClingenAc' ] ],
            [
              'Abnormal kidney ultrasound',
              'Repeat it every 3–5 years for life.',
              [ 'hnf1bUkka', 'hnf1bClingenAc' ]
            ],
            [
              'No diabetes',
              'HbA1c yearly; teach hyperglycemia symptoms: thirst, polyuria, and unexplained weight loss.',
              [ 'hnf1bUkka', 'hnf1bClingenAc' ]
            ],
            [
              'Magnesium, urate, and liver tests',
              'Recheck with routine bloods; no fixed interval.',
              [ 'hnf1bUkka', 'hnf1bClingenAc' ]
            ],
            [
              'eGFR falling or CKD',
              'Manage with nephrology under standard CKD guidance (ADTKD-HNF1B in KDIGO).',
              [ 'hnf1bKdigo', 'hnf1bClingenAc' ]
            ]
          ]
        },
        {
          title: 'Protect kidneys, correct electrolytes',
          decision: 'Apply at every prescribing decision.',
          actions: [
            [
              'Analgesia',
              'Avoid NSAIDs; they can acutely worsen kidney function.',
              [ 'hnf1bClingenAc', 'hnf1bKdigo' ]
            ],
            [
              'Diuretics',
              'Use cautiously; they can worsen hyperuricemia and volume depletion. A low-salt diet is not recommended in ADTKD.',
              [ 'hnf1bClingenAc', 'hnf1bKdigo' ]
            ],
            [ 'Liver', 'Avoid hepatotoxins; monitor liver tests.', [ 'hnf1bClingenAc' ] ],
            [
              '17q12 deletion with a mental health condition',
              'Weigh lithium and other kidney-affecting mood stabilizers carefully with psychiatry. Weigh weight-gaining antipsychotics too; diabetes risk is already raised.',
              [ 'hnf1bClingenAc', 'hnf1bGeneReviews' ]
            ],
            [
              'Low magnesium with cramps, tetany, or arrhythmia',
              'Replace orally; organic salts (citrate, aspartate, gluconate) may absorb better than oxide or sulfate. Mild asymptomatic hypomagnesemia often needs no treatment.',
              [ 'hnf1bClingenAc', 'hnf1bUkka', 'hnf1bAdalat' ]
            ],
            [
              'High urate or gout',
              'Treat early by standard care; gout can start early.',
              [ 'hnf1bClingenAc', 'hnf1bUkka' ]
            ]
          ]
        },
        {
          title: 'Refer diabetes, pancreas, kidney failure',
          decision: 'Unlike HNF1A diabetes, it responds poorly to sulfonylureas.',
          actions: [
            [
              'Diabetes present',
              'Refer to a monogenic diabetes specialist; expect early insulin. An initial response to sulfonylurea or repaglinide (29 of 51) usually fades; 79% were on insulin at a median 12 years. An absent pancreatic body or tail on imaging supports the diagnosis.',
              [ 'hnf1bIspad', 'hnf1bDubois', 'hnf1bClingenAc' ]
            ],
            [
              'Diabetes, steatorrhea, or unexplained weight loss',
              'Check fecal elastase; start enzyme replacement for clinically significant malabsorption.',
              [ 'hnf1bIspad', 'hnf1bUkka' ]
            ],
            [
              'Approaching kidney failure',
              'Nephrology plans transplantation, preferred because disease does not recur in the graft; with diabetes, consider combined kidney and pancreas transplant. Without pre-existing diabetes, ask the transplant team to consider a regimen that avoids tacrolimus and mTOR inhibitors and minimizes corticosteroids (post-transplant diabetes risk).',
              [ 'hnf1bKdigo', 'hnf1bClingenAc', 'hnf1bGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers, test relatives',
          decision: 'One third to two thirds of cases are new in the patient (about three quarters of 17q12 deletions).',
          actions: [
            [
              'Infertility',
              'Refer to urology for vas deferens atresia or epididymal cysts.',
              [ 'hnf1bClingenAc' ]
            ],
            [
              '17q12 deletion with learning, developmental, or psychiatric symptoms',
              'Refer for neurodevelopmental or psychiatric assessment.',
              [ 'hnf1bUkka', 'hnf1bGeneReviews', 'hnf1bClissold' ]
            ],
            [
              'Relatives',
              'Each child has a 50% chance; parents may test negative. Offer at-risk relatives cascade testing, with a monogenic diabetes or genetics centre for relatives without symptoms; carriers start the same baseline kidney ultrasound, creatinine, and HbA1c. For a deletion inherited from a parent, test siblings and other at-risk relatives.',
              [ 'hnf1bGeneReviews', 'hnf1bIspad' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No gene-specific schedule for liver, genital tract, or neurodevelopmental features; assess at baseline and with symptoms or reproductive questions.',
    sources: [ 'hnf1bClingenAc', 'hnf1bUkka' ]
  },
  otherGuidance: null,
  closingNote: 'If nephrology or a diabetes team follows the patient, confirm they know the diagnosis and whether it is a variant or a deletion; keep one plan.',
  details: [
    {
      title: 'Severity',
      text: 'Kidney disease dominates; isolated diabetes without kidney involvement is rare. 46 of 114 French adults with diabetes had retinopathy or neuropathy, and cardiovascular risk factors were common.',
      sources: [ 'hnf1bDubois', 'hnf1bClingenAc' ]
    },
    {
      title: 'Deletion or sequence variant',
      text: 'Deletions are a third to a half of cases. Deletion carriers had less advanced kidney disease, were leaner, and were more often on insulin.',
      sources: [ 'hnf1bDubois', 'hnf1bClissold', 'hnf1bClissoldReview', 'hnf1bClingenAc' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive, autosomal dominant (January 2021); adult actionability Strong (2024). Recommendations rest mainly on expert opinion extrapolated from kidney and diabetes care.',
      sources: [ 'hnf1bClingen', 'hnf1bClingenAc' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No condition from two inherited HNF1B variants is established; this plan applies to one affected copy.',
    sources: [ 'hnf1bClingen' ]
  },
  notes: [
    'Surveillance follows the UK Kidney Association rare-disease clinician page (based on centre experience, undated) and the ClinGen adult actionability summary for HNF1B (version 1.0.0, literature to February 2024), which draws on GeneReviews and the KDIGO ADTKD consensus (2015). Diabetes features follow ISPAD 2022 and ADA 2023. No 2016 international HNF1B guideline by Bingham and Hattersley was found; the closest is the 2015 review by Clissold, Hattersley, Ellard, and Bingham, cited for background.',
    'Read secondhand or in part: GeneReviews 17q12 Recurrent Deletion Syndrome (Mitchel et al.) as its abstract, because NCBI Bookshelf showed a bot check; the KDIGO ADTKD report as its abstract plus the ClinGen summary; Dubois-Laforgue 2017 and Chen 2010 as abstracts plus the ClinGen summary; Adalat 2009 and Clissold 2016 as abstracts. Cannon 2023 was read in full.',
    'The panel performs deletion and duplication analysis for HNF1B (Invitae test 16001 gene list), so a whole-gene deletion is reported; microarray defines its extent. Referred figures are frequencies in series ascertained through disease and overstate risk for a carrier found by screening; the only unselected data are 10 European-ancestry deletion carriers. The male genital tract proportion in Dubois-Laforgue 2017 could not be confirmed: ClinGen prints 80% beside 16 of 80 and a 2023 review also gives 80%, the abstract has no figure, and the full text was behind a bot check; check against the paper.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'hnf1bUkka',
    'hnf1bClingenAc',
    'hnf1bKdigo',
    'hnf1bIspad',
    'hnf1bClissoldReview',
    'hnf1bGeneReviews',
    'hnf1bCannon'
  ],
  sources: {
    hnf1bClingenAc: {
      title: 'Renal cysts and diabetes syndrome (RCAD): adult actionability summary report',
      label: 'ClinGen · Actionability AC1048',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC1048',
      type: 'Curation database',
      note: 'Version 1.0.0, literature to February 2024; Strong actionability. Deletions in about a third; feature frequencies from Chen 2010 and Dubois-Laforgue 2017; baseline labs and ultrasound; annual creatinine, eGFR, and HbA1c in adults; ultrasound every 3–5 years if abnormal; magnesium salts; avoid NSAIDs and hepatotoxins, caution with diuretics and lithium, no low-salt diet; transplantation; early insulin.'
    },
    hnf1bClingen: {
      title: 'HNF1B gene-disease validity and actionability',
      label: 'ClinGen · HNF1B',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:11630',
      type: 'Curation database',
      note: 'Renal cysts and diabetes syndrome, autosomal dominant: Definitive (Monogenic Diabetes GCEP, January 19, 2021). Adult actionability Strong, pediatric Moderate (2024).'
    },
    hnf1bUkka: {
      title: 'Hepatic Nuclear Factor 1B mutation: clinician information',
      label: 'UK Kidney Association · HNF1B',
      url: 'https://ukkidney.org/rare-renal/clinician/hepatic-nuclear-factor-1b-mutation',
      type: 'Rare disease clinical guidance',
      note: 'RaDaR rare disease group page, undated, based on centre experience. Ultrasound for all, repeated every 3–5 years if abnormal; creatinine and eGFR yearly in adults; HbA1c yearly in adults without diabetes; magnesium, urate, liver tests, and fecal elastase as clinically indicated; mean diabetes onset 24 years (0–61); hypomagnesemia usually asymptomatic; neurodevelopmental risk with deletions.'
    },
    hnf1bKdigo: {
      title: 'Autosomal dominant tubulointerstitial kidney disease: diagnosis, classification, and management. A KDIGO consensus report',
      label: 'KDIGO · ADTKD consensus 2015',
      url: 'https://doi.org/10.1038/ki.2015.28',
      type: 'International consensus report',
      note: 'Eckardt et al., Kidney Int 2015;88:676–683. Read as abstract and through ClinGen. ADTKD-HNF1B terminology; CKD management by standard guidelines; avoid NSAIDs, caution with diuretics; transplantation for kidney failure, with kidney-pancreas transplant considered with diabetes.'
    },
    hnf1bIspad: {
      title: 'ISPAD Clinical Practice Consensus Guidelines 2022: The diagnosis and management of monogenic diabetes in children and adolescents',
      label: 'ISPAD · Monogenic diabetes 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10107883/',
      type: 'International consensus guideline',
      note: 'Greeley et al., Pediatr Diabetes 2022. HNF1B: renal developmental disease in almost all carriers, diabetes from pancreatic hypoplasia with poor sulfonylurea response and early insulin, fecal elastase always abnormal, pancreatic imaging, de novo variants and deletions in one third to two thirds, testing without family history. Read in part.'
    },
    hnf1bAda: {
      title: '2. Classification and Diagnosis of Diabetes: Standards of Care in Diabetes 2023',
      label: 'ADA · Standards of Care 2023, Section 2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9810477/',
      type: 'US professional guideline',
      note: 'HNF1B-MODY: developmental renal disease (typically cystic), genitourinary abnormalities including uterine malformations, pancreatic atrophy, hyperuricemia, and gout; specialist consultation (2.25).'
    },
    hnf1bDubois: {
      title: 'Diabetes, associated clinical spectrum, long-term prognosis, and genotype/phenotype correlations in 201 adult patients with hepatocyte nuclear factor 1B (HNF1B) molecular defects',
      label: 'Dubois-Laforgue et al. · Diabetes Care 2017',
      url: 'https://doi.org/10.2337/dc16-2462',
      type: 'Multicentre retrospective cohort',
      note: 'Abstract read; further figures through ClinGen. 101 variant and 100 deletion carriers; diabetes 159 of 201; insulin 79% at follow-up; renal cysts 122 of 166; CKD 3–4 44%, kidney failure 21%; deletion carriers had less kidney disease and more insulin use.'
    },
    hnf1bChen: {
      title: 'Systematic review of TCF2 anomalies in renal cysts and diabetes syndrome/maturity onset diabetes of the young type 5',
      label: 'Chen et al. · Chin Med J 2010',
      url: 'https://pubmed.ncbi.nlm.nih.gov/21163139/',
      type: 'Systematic review of published cases',
      note: 'Abstract read; further figures through ClinGen. 50 articles: kidney structural anomalies 89.6%, diabetes 45.0%; both together 27.5%; impaired kidney function 55.5%, kidney failure 12.8%.'
    },
    hnf1bCannon: {
      title: 'Recurrent 17q12 microduplications contribute to renal disease but not diabetes',
      label: 'Cannon et al. · J Med Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10176419/',
      type: 'Population cohort study',
      note: 'Read in full. 11 microdeletion carriers in UK Biobank, 10 of European ancestry among 450,993 European-ancestry participants used for all associations: diabetes in 6 (OR 43.74), eGFR below 60 OR 213.9, kidney failure 1 (OR 63.29), mean eGFR 63.95 mL/min/1.73 m², raised liver enzymes.'
    },
    hnf1bAdalat: {
      title: 'HNF1B mutations associate with hypomagnesemia and renal magnesium wasting',
      label: 'Adalat et al. · JASN 2009',
      url: 'https://doi.org/10.1681/ASN.2008060633',
      type: 'Single-centre pediatric series',
      note: 'Abstract read. Hypomagnesemia (below 1.58 mg/dL) in 8 of 18 carriers with CKD 1–3 against 1 of 48 non-carriers; hypermagnesuria with hypocalciuria.'
    },
    hnf1bClissold: {
      title: 'Chromosome 17q12 microdeletions but not intragenic HNF1B mutations link developmental kidney disease and psychiatric disorder',
      label: 'Clissold et al. · Kidney Int 2016',
      url: 'https://doi.org/10.1016/j.kint.2016.03.027',
      type: 'Case comparison study',
      note: 'Abstract read. Neurodevelopmental disorder diagnosed in 8 of 20 (40%) deletion carriers and 0 of 18 intragenic variant carriers; about half of patients have the 17q12 deletion.'
    },
    hnf1bClissoldReview: {
      title: 'HNF1B-associated renal and extra-renal disease: an expanding clinical spectrum',
      label: 'Clissold et al. · Nat Rev Nephrol 2015',
      url: 'https://doi.org/10.1038/nrneph.2014.232',
      type: 'Narrative review',
      note: 'Abstract read. Clissold, Hamilton, Hattersley, Ellard, and Bingham. Sequence variants and whole-gene deletions each about half of cases, often de novo; no clear genotype-phenotype correlation; extra-renal features.'
    },
    hnf1bGeneReviews: {
      title: '17q12 Recurrent Deletion Syndrome',
      label: 'GeneReviews · 17q12 deletion',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK401562/',
      type: 'Clinical reference',
      note: 'Mitchel et al. Read as its Europe PMC abstract (PMID 27929632). About 75% of deletions de novo; testing of sibs and at-risk relatives when a parent carries the deletion; immunosuppression avoiding tacrolimus and mTOR inhibitors after transplant without pre-existing diabetes; caution with weight-gaining antipsychotics and lithium. Kidney anomalies in 85–90%, MODY5 in about 40% (usually before age 25 years), developmental delay or learning disability in about 50%; diagnosis by chromosomal microarray; surveillance of kidneys and glucose.'
    }
  }
};
