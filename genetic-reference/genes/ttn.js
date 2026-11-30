// TTN record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// The DCM risk applies to truncating variants in exons used in most cardiac transcripts; step 1 checks this.
export default {
  symbol: 'TTN',
  meta: {
    full: 'Titin',
    sub: 'Dilated cardiomyopathy',
    tags: 'cardiomyopathy DCM titin truncating TTNtv heart failure atrial fibrillation peripartum cardiomyopathy alcohol cardiotoxicity anthracycline myopathy tibial muscular dystrophy'
  },
  genotype: 'Heterozygous truncating variant',
  summary: 'A truncating variant in the heart-expressed part of TTN predisposes to dilated cardiomyopathy, often unmasked by alcohol, pregnancy, or chemotherapy. About 0.4–1.2% of adults carry one; most found by population sequencing never develop DCM, while most in DCM families do.',
  table: {
    caption: 'Cardiomyopathy and rhythm risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'family', label: 'Risk by age 70, families with DCM (%)' },
      { key: 'unselected', label: 'Unselected carriers, population studies (%)' },
      { key: 'odds', label: 'Odds ratio (OR)' }
    ],
    rows: [
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { family: '78.9%', unselected: '9.8%', odds: '10.8' },
        men: { family: '92.8%', unselected: '9.8%', odds: '10.8' }
      },
      {
        id: 'low-ef',
        name: 'Reduced LVEF without heart failure',
        women: { family: 'Not established', unselected: '18.5%', odds: '12.7' },
        men: { family: 'Not established', unselected: '18.5%', odds: '12.7' }
      },
      {
        id: 'heart-failure',
        name: 'Heart failure',
        women: { family: 'Not established', unselected: 'Not established', odds: '3.8' },
        men: { family: 'Not established', unselected: 'Not established', odds: '3.8' }
      },
      {
        id: 'af',
        name: 'Atrial fibrillation',
        women: { family: 'Not established', unselected: 'Not established', odds: '2.4' },
        men: { family: 'Not established', unselected: 'Not established', odds: '2.4' }
      },
      {
        id: 'ppcm',
        name: 'Peripartum cardiomyopathy',
        women: { family: 'Not established', unselected: 'Not established', odds: '9.4' },
        men: null
      }
    ],
    note: 'Families: 1,043 DCM families; includes affected probands, so relatives’ risk is lower. Unselected: DCM by late adulthood, all truncating variants, cross-sectional estimate (6.9% in European ancestry); reduced LVEF on cardiac MRI in UK Biobank, age 40–69 years at enrollment. Reduced LVEF without heart failure, heart failure, and atrial fibrillation rows pool both sexes, as do the unselected figure and OR for dilated cardiomyopathy; Evidence gives the reduced LVEF threshold by sex, but not the 18.5% figure.'
  },
  riskDetails: {
    notes: [
      'Family figures overstate risk for a panel-found carrier; without a family history, the population column fits better.'
    ],
    sections: [
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Families: 78.9% (95% CI 74.9–82.3%) by age 70 years and 34.8% by 50 years (1,016 carriers), against 14.0% by 70 years in non-carrier relatives. Population (sexes pooled): 9.8% (95% CI 8.0–12.1%) by late adulthood for all truncating variants, a cross-sectional estimate; 6.9% (95% CI 5.5–8.5%) in European ancestry. OR 10.8 (95% CI 7.0–16.0), Geisinger (sexes pooled).'
          },
          {
            label: 'Men',
            text: 'Families: 92.8% (95% CI 90.9–94.4%) by age 70 years and 52.5% by 50 years (1,372 carriers), against 11.8%; earlier onset than women. Population (sexes pooled): 9.8% (95% CI 8.0–12.1%) by late adulthood for all truncating variants, a cross-sectional estimate; 6.9% (95% CI 5.5–8.5%) in European ancestry. OR 10.8 (95% CI 7.0–16.0), Geisinger (sexes pooled).'
          },
          {
            label: 'Comparison',
            text: 'OR 18.7 (95% CI 9.1–39.4) in the Penn Medicine BioBank; 21.2 (95% CI 14.8–30.4) within DCM families. Not associated in African ancestry (OR 1.8, 95% CI 0.2–13.7).'
          },
          {
            label: 'By variant type',
            text: 'Onset did not differ by truncation type or location in families; the population signal is confined to exons with PSI above 0.9.'
          }
        ],
        sources: [ 'ttnJohnson', 'ttnMcGurk', 'ttnHaggerty', 'ttnRoberts' ]
      },
      {
        title: 'Reduced LVEF without heart failure',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 45,346 UK Biobank adults without heart failure, atrial fibrillation, or coronary disease; 183 (0.40%) carried a high-PSI truncation. Among 12,553 with cardiac MRI (54 carriers, about 10 events), subnormal LVEF (below 54% in women) in 18.5% against 2.3%: adjusted OR 12.7 (95% CI 6.2–25.8); mean LVEF 60.5% against 64.9%. DCM, heart failure, atrial fibrillation, or death over a median 6.9 years: 9.3% against 4.6% (HR 2.2, 95% CI 1.3–3.5).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 45,346 UK Biobank adults without heart failure, atrial fibrillation, or coronary disease; 183 (0.40%) carried a high-PSI truncation. Among 12,553 with cardiac MRI (54 carriers, about 10 events), subnormal LVEF (below 52% in men) in 18.5% against 2.3%: adjusted OR 12.7 (95% CI 6.2–25.8); mean LVEF 60.5% against 64.9%. DCM, heart failure, atrial fibrillation, or death over a median 6.9 years: 9.3% against 4.6% (HR 2.2, 95% CI 1.3–3.5).'
          }
        ],
        sources: [ 'ttnPirruccello' ]
      },
      {
        title: 'Heart failure',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 3.8 (95% CI 2.4–6.0) in carriers without a cardiomyopathy diagnosis.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 3.8 (95% CI 2.4–6.0) in carriers without a cardiomyopathy diagnosis.'
          }
        ],
        sources: [ 'ttnHaggerty', 'ttnPirruccello' ]
      },
      {
        title: 'Atrial fibrillation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 2.4 (95% CI 1.6–3.6) in carriers without a cardiomyopathy diagnosis. Early-onset atrial fibrillation (before 66 years), loss-of-function variants not restricted to high-PSI exons: OR 1.76 (95% CI 1.04–2.97); onset before 30 years: 5.94 (95% CI 2.64–13.35).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 2.4 (95% CI 1.6–3.6) in carriers without a cardiomyopathy diagnosis. Early-onset atrial fibrillation (before 66 years), loss-of-function variants not restricted to high-PSI exons: OR 1.76 (95% CI 1.04–2.97); onset before 30 years: 5.94 (95% CI 2.64–13.35).'
          }
        ],
        sources: [ 'ttnHaggerty', 'ttnChoi' ]
      },
      {
        title: 'Peripartum cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Truncations in 10.4% of 469 affected women against 1.2% of a reference population (OR 9.4); 10% of 172 in an earlier series, almost all A-band. Absolute risk not established.'
          }
        ],
        sources: [ 'ttnGoli', 'ttnWarePpcm' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant, run DCM surveillance here; refer heart changes and pregnancy.',
      summary: 'Reduce alcohol and other second hits.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only certain TTN variants carry the DCM risk, and truncating variants are common in healthy people.',
          actions: [
            [
              'Nonsense, frameshift, or canonical splice variant in a high-PSI exon (mostly A-band)',
              'The DCM-associated class; confirm the report names dilated cardiomyopathy.',
              [ 'ttnAcmgSf', 'ttnRoberts', 'ttnHaggerty' ]
            ],
            [
              'Truncating variant in a low-PSI exon',
              'Ask the laboratory how the exon is expressed in the heart; low-PSI truncations carry little or no DCM signal.',
              [ 'ttnRoberts', 'ttnAcmgSf' ]
            ],
            [
              'Missense or in-frame variant',
              'Ask which condition it was classified for; missense variants rarely cause DCM. If classified for myofibrillar myopathy with early respiratory failure or tibial muscular dystrophy, refer to neuromuscular medicine.',
              [ 'ttnHfsa', 'ttnClinGen' ]
            ],
            [
              'Two TTN variants',
              'Ask the laboratory whether they are on opposite copies (in trans); refer to clinical genetics and see "If both copies are affected".',
              [ 'ttnClinGen' ]
            ]
          ]
        },
        {
          title: 'Establish the cardiac baseline',
          decision: 'Most panel-found carriers have a normal heart; the baseline sets the comparison.',
          actions: [
            [
              'At result',
              '12-lead ECG and transthoracic echocardiogram with LVEF in % and LV end-diastolic diameter in mm. Ask about breathlessness, palpitations, syncope, and alcohol intake.',
              [ 'ttnHfsa', 'ttnClinGenAc' ]
            ],
            [ 'At result', '24–48 hour ambulatory ECG and NT-proBNP.', [ 'ttnClinGenAc', 'ttnVerdonschot' ] ],
            [
              'At result, or equivocal echocardiogram',
              'Cardiac MRI for early phenotype detection (ESC 2023, class IIa); during follow-up, CMR every 3–5 years can be considered (ESC Heart Failure Association consensus 2025).',
              [ 'ttnEscRevEsp', 'ttnHfsa', 'ttnVerdonschot' ]
            ]
          ]
        },
        {
          title: 'Schedule DCM surveillance',
          decision: 'Repeat history, examination, ECG, and echocardiogram at these intervals.',
          actions: [
            [
              'Ages 20–50 years, normal baseline',
              'Every 2–3 years (HFSA 2018). The ESC Heart Failure Association consensus (2025) suggests TTN intervals could extend to 3–5 years under age 40 years when ECG and imaging are normal.',
              [ 'ttnHfsa', 'ttnVerdonschot' ]
            ],
            [
              'Over age 50 years, normal baseline',
              'Every 5 years; do not stop, since onset continues into the 60s and 70s.',
              [ 'ttnHfsa', 'ttnJohnson' ]
            ],
            [
              'Carrier children and teenagers',
              'Every 1–3 years at ages 13–19 years; earlier and more often (yearly under 6 years) when a first-degree relative is affected.',
              [ 'ttnHfsa' ]
            ],
            [
              'Atrial fibrillation, low-normal LVEF, or LV dilation',
              'Yearly, with cardiology referral. Prior atrial fibrillation doubled the odds of DCM in families (OR 2.05, 95% CI 1.27–3.32).',
              [ 'ttnJohnson', 'ttnHaggerty', 'ttnVerdonschot' ]
            ]
          ]
        },
        {
          title: 'Reduce second hits',
          decision: 'Record these cautions where every prescriber sees them.',
          actions: [
            [
              'Alcohol above recommended limits',
              'Cut to within limits, or abstain if LV function is reduced. In DCM, carriers drinking to excess had LVEF 8.7 percentage points lower than non-carriers who did not.',
              [ 'ttnWareAlcohol', 'ttnEsc2023' ]
            ],
            [
              'Planned anthracycline or other cardiotoxic cancer therapy',
              'Tell oncology and cardio-oncology before treatment so they set cardiac monitoring.',
              [ 'ttnGarciaPavia', 'ttnEsc2023' ]
            ],
            [
              'Every visit',
              'Treat blood pressure, diabetes, obesity, and atrial fibrillation; any clinical risk factor went with earlier DCM in families (OR 3.41, 95% CI 2.06–5.64).',
              [ 'ttnJohnson' ]
            ],
            [
              'Exercise',
              'Encourage regular low- to moderate-intensity exercise with an individual prescription (ESC 2023, class I). ESC 2023 restricts high-intensity exercise for LMNA and TMEM43 carriers, not TTN.',
              [ 'ttnEscRevEsp', 'ttnEsc2023' ]
            ],
            [
              'DCM develops, with symptoms, LVEF 40% or less, or exercise-induced arrhythmia',
              'Advise against high-intensity exercise, including competitive sport (ESC 2023, class III).',
              [ 'ttnEsc2023', 'ttnEscRevEsp' ]
            ]
          ]
        },
        {
          title: 'Refer when the heart changes',
          decision: 'Cardiology owns heart failure therapy and devices.',
          actions: [
            [
              'Early DCM without symptoms (LV dilation or LVEF 41–49%)',
              'Refer. Early ACE inhibitor, ARB, beta-blocker, or MRA may be considered (ESC 2023, class IIb); no evidence supports treating carriers with a normal heart. In families, these drugs before overt DCM went with lower odds of DCM (OR 0.13, observational).',
              [ 'ttnEsc2023', 'ttnClinGenAc', 'ttnJohnson' ]
            ],
            [
              'LVEF 40% or less without symptoms',
              'Start an ACE inhibitor (ARB if intolerant) and an evidence-based beta-blocker (ACC/AHA class 1); refer to heart failure cardiology.',
              [ 'ttnAhaHf', 'ttnClinGenAc' ]
            ],
            [
              'LVEF 35% or less with symptoms despite more than 3 months of optimal therapy',
              'An ICD should be considered (ESC class IIa; ACC/AHA class 1 for NYHA class II–III with more than 1 year of expected survival). TTN is not a high-risk genotype, so it does not lower the ICD threshold.',
              [ 'ttnEscIcd', 'ttnEscRevEsp', 'ttnAhaHf' ]
            ],
            [
              'Diagnosed DCM',
              'Standard heart failure therapy, including an SGLT2 inhibitor; check renal function, potassium, and blood pressure here.',
              [ 'ttnClinGenAc' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask about pregnancy plans at every review.',
          actions: [
            [
              'Considering pregnancy, normal LV function',
              'Counsel on raised peripartum cardiomyopathy odds (OR 9.4), though it stays uncommon (about 1 in 2,000 deliveries overall). Offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025), and genetic counseling (50% transmission; prenatal and preimplantation options).',
              [ 'ttnGoli', 'ttnEsc2023', 'ttnEscRevEsp', 'ttnEscPregnancy' ]
            ],
            [
              'Pregnant or recently delivered, with breathlessness, edema, or falling exercise tolerance',
              'Same-week echocardiogram and BNP; do not attribute symptoms to pregnancy. Carriers presented with lower LVEF (23.5% against 29%).',
              [ 'ttnEscPregnancy', 'ttnGoli' ]
            ],
            [
              'Taking heart failure drugs and planning pregnancy',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'ttnEscPregnancy', 'ttnEscPregnancyReview' ]
            ],
            [
              'LVEF below 30% or NYHA class III–IV',
              'Modified WHO 2.0 class IV, very high maternal risk: shared decision with the Pregnancy Heart Team (ESC 2025). ESC 2018 called pregnancy contraindicated at this level. LVEF 30–45% is class III.',
              [ 'ttnEscPregnancy', 'ttnEscPregnancy2018' ]
            ],
            [
              'Previous peripartum cardiomyopathy',
              'ESC 2025: more than mild residual LV impairment is modified WHO 2.0 class IV, not more than mild is class III. ESC 2018 and the 2023 ESC cardiomyopathy guideline: any residual LV impairment is class IV and pregnancy is contraindicated. Even after recovery (LVEF above 50%), counsel on relapse; keeping or restarting a beta-blocker may help. Plan with the Pregnancy Heart Team.',
              [ 'ttnEscPregnancy', 'ttnEscPregnancy2018', 'ttnEsc2023' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'New breathlessness, edema, palpitations, or syncope',
              'ECG, NT-proBNP, and echocardiogram within days; same day for syncope or sustained palpitations.',
              [ 'ttnClinGenAc' ]
            ],
            [
              'Clinical genetics',
              'Offer first-degree relatives testing; each child has a 50% chance of inheriting the variant. Test children from about age 10–12 years, earlier with early-onset family disease. Relatives who test negative need no serial screening.',
              [ 'ttnEsc2023', 'ttnEhra', 'ttnHfsa' ]
            ],
            [
              'A relative has DCM or died suddenly',
              'Ask genetics to confirm segregation; the family figures then apply.',
              [ 'ttnJohnson', 'ttnEsc2023' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant, run DCM surveillance here; refer heart changes.',
      summary: 'Reduce alcohol and other second hits; onset is earlier in men.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only certain TTN variants carry the DCM risk, and truncating variants are common in healthy people.',
          actions: [
            [
              'Nonsense, frameshift, or canonical splice variant in a high-PSI exon (mostly A-band)',
              'The DCM-associated class; confirm the report names dilated cardiomyopathy.',
              [ 'ttnAcmgSf', 'ttnRoberts', 'ttnHaggerty' ]
            ],
            [
              'Truncating variant in a low-PSI exon',
              'Ask the laboratory how the exon is expressed in the heart; low-PSI truncations carry little or no DCM signal.',
              [ 'ttnRoberts', 'ttnAcmgSf' ]
            ],
            [
              'Missense or in-frame variant',
              'Ask which condition it was classified for; missense variants rarely cause DCM. If classified for myofibrillar myopathy with early respiratory failure or tibial muscular dystrophy, refer to neuromuscular medicine.',
              [ 'ttnHfsa', 'ttnClinGen' ]
            ],
            [
              'Two TTN variants',
              'Ask the laboratory whether they are on opposite copies (in trans); refer to clinical genetics and see "If both copies are affected".',
              [ 'ttnClinGen' ]
            ]
          ]
        },
        {
          title: 'Establish the cardiac baseline',
          decision: 'Most panel-found carriers have a normal heart; the baseline sets the comparison.',
          actions: [
            [
              'At result',
              '12-lead ECG and transthoracic echocardiogram with LVEF in % and LV end-diastolic diameter in mm. Ask about breathlessness, palpitations, syncope, and alcohol intake.',
              [ 'ttnHfsa', 'ttnClinGenAc' ]
            ],
            [ 'At result', '24–48 hour ambulatory ECG and NT-proBNP.', [ 'ttnClinGenAc', 'ttnVerdonschot' ] ],
            [
              'At result, or equivocal echocardiogram',
              'Cardiac MRI for early phenotype detection (ESC 2023, class IIa); during follow-up, CMR every 3–5 years can be considered (ESC Heart Failure Association consensus 2025).',
              [ 'ttnEscRevEsp', 'ttnHfsa', 'ttnVerdonschot' ]
            ]
          ]
        },
        {
          title: 'Schedule DCM surveillance',
          decision: 'Repeat history, examination, ECG, and echocardiogram at these intervals.',
          actions: [
            [
              'Ages 20–50 years, normal baseline',
              'Every 2–3 years (HFSA 2018). The ESC Heart Failure Association consensus (2025) suggests TTN intervals could extend to 3–5 years under age 40 years when ECG and imaging are normal.',
              [ 'ttnHfsa', 'ttnVerdonschot' ]
            ],
            [
              'Over age 50 years, normal baseline',
              'Every 5 years; do not stop, since onset continues into the 60s and 70s.',
              [ 'ttnHfsa', 'ttnJohnson' ]
            ],
            [
              'Carrier children and teenagers',
              'Every 1–3 years at ages 13–19 years; earlier and more often (yearly under 6 years) when a first-degree relative is affected.',
              [ 'ttnHfsa' ]
            ],
            [
              'Atrial fibrillation, low-normal LVEF, or LV dilation',
              'Yearly, with cardiology referral. Prior atrial fibrillation doubled the odds of DCM in families (OR 2.05, 95% CI 1.27–3.32).',
              [ 'ttnJohnson', 'ttnHaggerty', 'ttnVerdonschot' ]
            ]
          ]
        },
        {
          title: 'Reduce second hits',
          decision: 'Record these cautions where every prescriber sees them.',
          actions: [
            [
              'Alcohol above recommended limits',
              'Cut to within limits, or abstain if LV function is reduced. In DCM, carriers drinking to excess had LVEF 8.7 percentage points lower than non-carriers who did not.',
              [ 'ttnWareAlcohol', 'ttnEsc2023' ]
            ],
            [
              'Planned anthracycline or other cardiotoxic cancer therapy',
              'Tell oncology and cardio-oncology before treatment so they set cardiac monitoring.',
              [ 'ttnGarciaPavia', 'ttnEsc2023' ]
            ],
            [
              'Every visit',
              'Treat blood pressure, diabetes, obesity, and atrial fibrillation; any clinical risk factor went with earlier DCM in families (OR 3.41, 95% CI 2.06–5.64).',
              [ 'ttnJohnson' ]
            ],
            [
              'Exercise',
              'Encourage regular low- to moderate-intensity exercise with an individual prescription (ESC 2023, class I). ESC 2023 restricts high-intensity exercise for LMNA and TMEM43 carriers, not TTN.',
              [ 'ttnEscRevEsp', 'ttnEsc2023' ]
            ],
            [
              'DCM develops, with symptoms, LVEF 40% or less, or exercise-induced arrhythmia',
              'Advise against high-intensity exercise, including competitive sport (ESC 2023, class III).',
              [ 'ttnEsc2023', 'ttnEscRevEsp' ]
            ]
          ]
        },
        {
          title: 'Refer when the heart changes',
          decision: 'Cardiology owns heart failure therapy and devices.',
          actions: [
            [
              'Early DCM without symptoms (LV dilation or LVEF 41–49%)',
              'Refer. Early ACE inhibitor, ARB, beta-blocker, or MRA may be considered (ESC 2023, class IIb); no evidence supports treating carriers with a normal heart. In families, these drugs before overt DCM went with lower odds of DCM (OR 0.13, observational).',
              [ 'ttnEsc2023', 'ttnClinGenAc', 'ttnJohnson' ]
            ],
            [
              'LVEF 40% or less without symptoms',
              'Start an ACE inhibitor (ARB if intolerant) and an evidence-based beta-blocker (ACC/AHA class 1); refer to heart failure cardiology.',
              [ 'ttnAhaHf', 'ttnClinGenAc' ]
            ],
            [
              'LVEF 35% or less with symptoms despite more than 3 months of optimal therapy',
              'An ICD should be considered (ESC class IIa; ACC/AHA class 1 for NYHA class II–III with more than 1 year of expected survival). TTN is not a high-risk genotype, so it does not lower the ICD threshold.',
              [ 'ttnEscIcd', 'ttnEscRevEsp', 'ttnAhaHf' ]
            ],
            [
              'Diagnosed DCM',
              'Standard heart failure therapy, including an SGLT2 inhibitor; check renal function, potassium, and blood pressure here.',
              [ 'ttnClinGenAc' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'New breathlessness, edema, palpitations, or syncope',
              'ECG, NT-proBNP, and echocardiogram within days; same day for syncope or sustained palpitations.',
              [ 'ttnClinGenAc' ]
            ],
            [
              'Clinical genetics',
              'Offer first-degree relatives testing; each child has a 50% chance of inheriting the variant. Test children from about age 10–12 years, earlier with early-onset family disease. Relatives who test negative need no serial screening.',
              [ 'ttnEsc2023', 'ttnEhra', 'ttnHfsa' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Offer genetic counseling (50% transmission; prenatal and preimplantation options).',
              [ 'ttnEsc2023' ]
            ],
            [
              'A relative has DCM or died suddenly',
              'Ask genetics to confirm segregation; the family figures then apply.',
              [ 'ttnJohnson', 'ttnEsc2023' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Hypertrophic (limited) and arrhythmogenic right ventricular cardiomyopathy (disputed) have no separate schedule.',
    sources: [ 'ttnClinGen' ]
  },
  otherGuidance: {
    title: 'Other TTN-related care',
    items: [
      {
        name: 'Alcohol-related cardiomyopathy',
        text: 'DCM-gene variants in 13.5% of 141 patients against 2.9% of healthy volunteers, mostly TTN truncations (9.9%). Offer genetic testing and family evaluation after the diagnosis.',
        sources: [ 'ttnWareAlcohol', 'ttnEhra' ]
      },
      {
        name: 'Cancer therapy-related cardiomyopathy',
        text: 'Truncations in 7.5% against 0.6–1.1% of comparison groups; carriers had more heart failure and atrial fibrillation and poorer recovery. No carrier-specific monitoring schedule exists.',
        sources: [ 'ttnGarciaPavia', 'ttnEsc2023' ]
      },
      {
        name: 'Dominant TTN muscle disease',
        text: 'Myofibrillar myopathy with early respiratory failure (ClinGen definitive) and tibial muscular dystrophy (moderate) come from specific non-DCM variants.',
        sources: [ 'ttnClinGen' ]
      }
    ]
  },
  closingNote: 'After a DCM diagnosis, cardiology sets imaging and device follow-up; keep the second-hit cautions here.',
  details: [
    {
      title: 'Severity',
      text: 'Ranges from no disease to heart failure needing transplantation. In DCM, carriers had LVEF 12 percentage points lower in one biobank.',
      sources: [ 'ttnHaggerty', 'ttnJohnson' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for DCM 1G (2026), emerging haploinsufficiency evidence, strong adult actionability. Truncations explain up to 20% of DCM. ACMG SF v3.2 returns only frameshift, nonsense, and high-PSI splice variants.',
      sources: [ 'ttnClinGen', 'ttnJordan', 'ttnEhra', 'ttnAcmgSf' ]
    },
    {
      title: 'Variant interpretation',
      text: 'Population carriers of high-PSI truncations have slightly lower LVEF on average, consistent with a risk allele modified by other genes and exposures.',
      sources: [ 'ttnRoberts', 'ttnPirruccello', 'ttnHfsa' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'TTN cardiomyopathy shows more heterogeneous, generally less scar on cardiac MRI than DSP or FLNC disease. The EARLY-GENE trial is testing candesartan in DCM-gene carriers before LV dysfunction.',
      sources: [ 'ttnEsc2023', 'ttnClinGenAc' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance. Biallelic TTN variants cause recessive TTN-related myopathy (ClinGen definitive), a congenital or limb-girdle muscle disease; the DCM plan does not describe it. Refer to neuromuscular medicine, clinical genetics, and cardiology, and test both parental lines. A carrier parent with a high-PSI truncation follows the DCM plan.',
    sources: [ 'ttnClinGen' ]
  },
  notes: [
    'Surveillance intervals follow the 2018 HFSA guideline, with the 2025 ESC Heart Failure Association family consensus (Verdonschot) for TTN-specific intervals and CMR. Pregnancy steps follow the 2025 ESC pregnancy guideline; ESC 2018 is cited only for its earlier contraindication language. The 2023 ESC cardiomyopathy guideline was read directly through section 6.10, which covers the TTN, alcohol, chemotherapy, and peripartum statements, cascade testing, and early heart failure therapy; its recommendation tables and later sections were taken from published summaries (Spanish Society of Cardiology commentary; Korthals and Eckardt 2023). The ESC text gives 13.5% versus 2.9% as the TTN figure in alcohol-related cardiomyopathy; the primary study reports those figures for all DCM genes and 9.9% for TTN truncations, and this reference follows the primary study. The 2020 AHA genetic testing statement was blocked (HTTP 403) and was not read; GeneReviews DCM overview full text was behind a bot check.',
    'Penetrance estimates differ tenfold by setting. The UK Biobank figure (9.8%) and the family figure (88% by age 70 years) are both valid for their populations; neither is a personal prediction. The genotype-first ORs come from cohorts of European ancestry. Figures are cumulative, not remaining risk at the patient’s age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'ttnHfsa', 'ttnEsc2023', 'ttnEscRevEsp', 'ttnEscIcd', 'ttnWareAlcohol', 'ttnMcGurk', 'ttnJohnson' ],
  sources: {
    ttnEsc2023: {
      title: '2023 ESC Guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Publisher text read through section 6.10. TTN truncations in alcohol-related, cancer therapy-related, and peripartum cardiomyopathy; cascade testing and discharge of non-carriers; prenatal options; early heart failure therapy in early DCM (IIb C); EARLY-GENE trial; less scar on CMR in TTN disease. Section 8 not read directly: the exercise recommendation (high-intensity exercise not recommended with LMNA or TMEM43 variants, or with symptoms, LVEF 40% or less, or exercise-induced arrhythmias; III C) and pregnancy contraindication with persisting LV impairment after PPCM are taken from the clinical QA reading of the recommendation tables.'
    },
    ttnEscRevEsp: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'SEC Working Group · Rev Esp Cardiol 2023',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'Secondary summary of ESC 2023: CMR for genotype-positive, phenotype-negative relatives (IIa B); individualized low- to moderate-intensity exercise (I C); high-risk genotypes FLNC, RBM20, LMNA, PLN, DSP, TMEM43; prepregnancy counseling.'
    },
    ttnEscIcd: {
      title: 'The new European Society of Cardiology guideline for the management of cardiomyopathies: key messages for cardiac electrophysiologists',
      label: 'Korthals & Eckardt · Herzschrittmacherther Elektrophysiol 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10682323/',
      type: 'Guideline summary',
      note: 'Reproduces ESC 2023 ICD recommendations, including ICD with LVEF 35% or less and symptomatic HF after more than 3 months of therapy (IIa).'
    },
    ttnHfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'Hershberger et al. · HFSA/ACMG 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Baseline and serial screening of variant carriers (Level A), no serial screening for relatives who test negative; DCM intervals by age (0–5 years yearly and 6–12 years every 1–2 years with an affected first-degree relative; 13–19 years every 1–3 years; 20–50 years every 2–3 years; over 50 years every 5 years); only truncating TTN variants considered relevant.'
    },
    ttnClinGenAc: {
      title: 'Dilated cardiomyopathy: adult actionability summary report',
      label: 'ClinGen Actionability · AC138 (2025)',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC138',
      type: 'Curated actionability report',
      note: 'Strong actionability for TTN; ECG, Holter, imaging, NT-proBNP; standard HF therapy including SGLT2 inhibitors; no evidence for drug therapy in unaffected carriers.'
    },
    ttnClinGen: {
      title: 'TTN gene curation summary',
      label: 'ClinGen · TTN',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:12403',
      type: 'Curated gene resource',
      note: 'Definitive for DCM 1G (2026), myofibrillar myopathy 9 with early respiratory failure (2025), and recessive TTN-related myopathy (2021); moderate for tibial muscular dystrophy and dominant-negative TTN myopathy; limited for HCM; disputed for ARVC; haploinsufficiency score 2.'
    },
    ttnAcmgSf: {
      title: 'ACMG SF v3.2 list for reporting of secondary findings in clinical exome and genome sequencing',
      label: 'Miller et al. · Genet Med 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10524344/',
      type: 'Professional policy statement',
      note: 'TTN returned for DCM only for frameshift and nonsense variants and variants affecting splicing of high-PSI exons.'
    },
    ttnRoberts: {
      title: 'Integrated allelic, transcriptional, and phenomic dissection of the cardiac effects of titin truncations in health and disease',
      label: 'Roberts et al. · Sci Transl Med 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25589632/',
      type: 'Sequencing and phenotyping study',
      note: 'Abstract read. 5,267 sequenced individuals; exon inclusion (PSI) and position discriminate pathogenic from benign truncations; truncations are the most common genetic cause of DCM in the community.'
    },
    ttnHaggerty: {
      title: 'Genomics-first evaluation of heart disease associated with titin-truncating variants',
      label: 'Haggerty et al. · Circulation 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6602806/',
      type: 'Genotype-first biobank study',
      note: 'Abstract read. High-PSI truncations in 1.2% (Penn) and 0.6% (Geisinger); DCM OR 18.7 and 10.8 in European ancestry, 1.8 (not significant) in African ancestry; in carriers without cardiomyopathy, AF OR 2.4 and HF OR 3.8.'
    },
    ttnPirruccello: {
      title: 'Titin truncating variants in adults without known congestive heart failure',
      label: 'Pirruccello et al. · J Am Coll Cardiol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7433750/',
      type: 'Genotype-first biobank study',
      note: 'UK Biobank: 183 of 45,346 carriers; subnormal LVEF 18.5% versus 2.3% (OR 12.7); composite events 9.3% versus 4.6% over 6.9 years (HR 2.2).'
    },
    ttnMcGurk: {
      title: 'The penetrance of rare variants in cardiomyopathy-associated genes: a cross-sectional approach to estimating penetrance for secondary findings',
      label: 'McGurk et al. · Am J Hum Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10502871/',
      type: 'Penetrance estimation study',
      note: 'DCM penetrance by late adulthood of 9.8% (95% CI 8.0–12.1%) for TTN truncating variants, from case and UK Biobank allele frequencies; not split by sex.'
    },
    ttnJohnson: {
      title: 'Titin-related familial dilated cardiomyopathy: factors associated with disease onset',
      label: 'Johnson et al. · Eur Heart J 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12718689/',
      type: 'International family cohort',
      note: '3,106 individuals in 1,043 families: DCM by age 70 years 92.8% of male and 78.9% of female carriers (Table 2); OR 21.2 versus non-carrier relatives; clinical risk factors OR 3.41; prior AF OR 2.05; prior beta-blocker or RAS blocker OR 0.13.'
    },
    ttnChoi: {
      title: 'Association between titin loss-of-function variants and early-onset atrial fibrillation',
      label: 'Choi et al. · JAMA 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6436530/',
      type: 'Case-control sequencing study',
      note: 'Abstract read. TTN loss-of-function in 2.1% of early-onset AF cases versus 1.1% of controls (OR 1.76); OR 5.94 with onset before 30 years; replication OR 2.16.'
    },
    ttnGoli: {
      title: 'Genetic and phenotypic landscape of peripartum cardiomyopathy',
      label: 'Goli et al. · Circulation 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8113098/',
      type: 'Case-reference sequencing study',
      note: 'Abstract read. Peripartum cardiomyopathy in about 1 in 2,000 deliveries; 469 women: TTN truncations 10.4% versus 1.2% (OR 9.4); carriers presented with LVEF 23.5% versus 29%; recovery rates did not differ.'
    },
    ttnWarePpcm: {
      title: 'Shared genetic predisposition in peripartum and dilated cardiomyopathies',
      label: 'Ware et al. · N Engl J Med 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4797319/',
      type: 'Case-reference sequencing study',
      note: 'Abstract read. TTN truncations in 10% of 172 women with peripartum cardiomyopathy versus 1.4% of a reference population, almost all in the A-band.'
    },
    ttnWareAlcohol: {
      title: 'Genetic etiology for alcohol-induced cardiac toxicity',
      label: 'Ware et al. · J Am Coll Cardiol 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5957753/',
      type: 'Case-control and cohort study',
      note: 'Abstract read. DCM-gene variants in 13.5% of alcohol-related cardiomyopathy versus 2.9% of controls, mainly TTN truncations (9.9%); in DCM, TTN carriers with excess alcohol had LVEF 8.7 points lower.'
    },
    ttnGarciaPavia: {
      title: 'Genetic variants associated with cancer therapy-induced cardiomyopathy',
      label: 'Garcia-Pavia et al. · Circulation 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6613726/',
      type: 'Case-reference sequencing study',
      note: 'Abstract read. TTN truncations in 7.5% of 213 patients versus 1.1% (cancer atlas), 0.7% (volunteers), and 0.6% (reference); carriers had more HF and AF and poorer recovery.'
    },
    ttnEhra: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'DCM section read: TTN truncations up to 20% of DCM; testing may be considered in peripartum or alcohol-related cardiomyopathy; cascade testing; predictive testing of children from 10–12 years.'
    },
    ttnJordan: {
      title: 'Evidence-based assessment of genes in dilated cardiomyopathy',
      label: 'Jordan et al. · Circulation 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8247549/',
      type: 'ClinGen expert panel curation',
      note: 'TTN among 12 genes with definitive or strong evidence for DCM.'
    },
    ttnEscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025;46:4462–4568; supersedes ESC 2018. Publisher text read in part (recommendation tables are images). Supports pre-pregnancy counselling and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. Table 6 mWHO 2.0 places DCM or LV impairment with EF below 30% or NYHA III–IV and previous PPCM with more than mild residual LV impairment in class IV, EF 30–45% and previous PPCM with not more than mild residual impairment in class III (column alignment inferred from flattened table text, consistent across the cardiomyopathy and ventricular function rows); class IV counselling is very high risk with Pregnancy Heart Team shared decision-making (Table 3: revision of class IV contraindications); ACE inhibitors, ARBs, MRAs, sacubitril/valsartan, and SGLT2 inhibitors contraindicated and withdrawn before pregnancy; beta-blockers continued with fetal growth monitoring, atenolol not recommended; PPCM recovery defined as LVEF above 50%, relapse risk after recovery, beta-blocker continuation or restart may help.'
    },
    ttnEscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: ACE inhibitors, ARBs, ARNIs, MRAs, ivabradine, and SGLT2 inhibitors not recommended in pregnancy because of fetal risk (III C). Cited for ivabradine, which the guideline text read does not name.'
    },
    ttnEscPregnancy2018: {
      title: '2018 ESC guidelines for the management of cardiovascular diseases during pregnancy',
      label: 'ESC 2018 · Pregnancy guideline',
      url: 'https://academic.oup.com/eurheartj/article/39/34/3165/5078465',
      type: 'European professional guideline',
      note: 'Superseded by ESC 2025; cited only for its earlier position. Narrative text and Table 3 read: EF below 30% or NYHA III–IV and prior PPCM with any residual impairment are mWHO IV (pregnancy contraindicated); discourage subsequent pregnancy if EF has not recovered above 50–55%.'
    },
    ttnAhaHf: {
      title: '2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure',
      label: 'Heidenreich et al. · Circulation 2022',
      url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001063',
      type: 'US professional guideline',
      note: 'Stage B with LVEF 40% or less: ACE inhibitor (ARB if intolerant) and evidence-based beta-blocker, class 1 (confirmed through the AAFP 2023 guideline summary); primary-prevention ICD in nonischemic DCM with LVEF 35% or less and NYHA II–III on GDMT with more than 1 year of expected survival, class 1.'
    },
    ttnVerdonschot: {
      title: 'Clinical care of family members of patients with dilated cardiomyopathy',
      label: 'Verdonschot et al. · Eur Heart J 2025 (ESC HFA consensus)',
      url: 'https://doi.org/10.1093/eurheartj/ehaf571',
      type: 'European clinical consensus statement',
      note: 'Eur Heart J 2025;46:4569–4582 (PMC12614981). TTN listed among factors favoring 3-yearly follow-up; TTN intervals could probably be extended to 3–5 years under age 40 years without ECG or imaging abnormalities; yearly follow-up favored by structural or ECG findings or age under 40 years; CMR every 3–5 years can be considered; ECG, echocardiography, and ambulatory ECG monitoring for screening.'
    }
  }
};
