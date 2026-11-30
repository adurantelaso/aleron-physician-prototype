// RYR2 record for the Aleron 163-gene reference. Heterozygous page.
// Women's and men's plans differ only in pregnancy planning.
export default {
  symbol: 'RYR2',
  meta: {
    full: 'Ryanodine receptor 2',
    sub: 'CPVT type 1',
    tags: 'Arrhythmia CPVT Catecholaminergic polymorphic ventricular tachycardia Sudden cardiac death Exercise syncope Calcium release deficiency syndrome CRDS Ryanodine'
  },
  genotype: 'Heterozygous',
  summary: 'Most pathogenic RYR2 variants are gain-of-function and cause CPVT: normal resting ECG and echocardiogram, with polymorphic or bidirectional ventricular tachycardia (VT) on exercise or emotion that can cause syncope or sudden death. Loss-of-function variants cause calcium release deficiency syndrome (CRDS), in which the exercise test is usually normal.',
  table: {
    caption: 'Arrhythmic risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'relatives', label: 'Frequency, carrier relatives (%)' },
      { key: 'prior', label: 'Before diagnosis, RYR2 CPVT cohort (%)' },
      { key: 'tenyear', label: '10-year risk on beta-blocker only (%)' }
    ],
    rows: [
      {
        id: 'cpvt-phenotype',
        name: 'CPVT phenotype on first evaluation',
        women: { relatives: '50%', prior: 'Not available', tenyear: 'Not available' },
        men: { relatives: '50%', prior: 'Not available', tenyear: 'Not available' }
      },
      {
        id: 'syncope',
        name: 'Unexplained syncope',
        women: {
          relatives: '2% over median 4.7 years in mostly treated relatives (one untreated, one nonadherent)',
          prior: '47%',
          tenyear: 'Not established'
        },
        men: {
          relatives: '2% over median 4.7 years in mostly treated relatives (one untreated, one nonadherent)',
          prior: '47%',
          tenyear: 'Not established'
        }
      },
      {
        id: 'ltae',
        name: 'Life-threatening arrhythmic event',
        women: { relatives: 'Not available', prior: '19%', tenyear: '21%' },
        men: { relatives: 'Not available', prior: '19%', tenyear: '21%' }
      },
      {
        id: 'crds',
        name: 'Calcium release deficiency syndrome (loss-of-function variants)',
        women: { relatives: 'Not established', prior: 'Not established', tenyear: 'Not established' },
        men: { relatives: 'Not established', prior: 'Not established', tenyear: 'Not established' }
      }
    ],
    note: 'Relatives found by cascade testing. Cohort: 216 Italian RYR2 CPVT patients, median age 14 years. Life-threatening event: sudden death, aborted arrest, or unstable VT. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Referral cohorts of young patients overstate risk for an asymptomatic adult found by panel; cascade-tested relatives were mostly treated once identified. No OR against non-carriers is published.'
    ],
    sections: [
      {
        title: 'CPVT phenotype on first evaluation',
        rows: [
          {
            label: 'Carrier relatives',
            text: '54 of 108 drug-free relatives (50%) had a CPVT phenotype at first examination, 27 (25%) with nonsustained VT; 116 relatives from 15 Dutch families, 61 from one family. C-terminal against N-terminal variants: OR 4.1 (95% CI 1.5–11.5) for nonsustained VT. Sinus bradycardia 19%.'
          },
          {
            label: 'Cohort',
            text: 'Not available; a phenotype is usually how patients were diagnosed. Under ESC 2022, a pathogenic CPVT-gene variant alone is sufficient for diagnosis.'
          }
        ],
        sources: [ 'ryr2VanDerWerf', 'ryr2Esc' ]
      },
      {
        title: 'Unexplained syncope',
        rows: [
          {
            label: 'Carrier relatives',
            text: 'Over a median 4.7 years (range 0.3–19.0 years) in 98 mostly treated relatives, 2 previously asymptomatic (2%) had exercise-induced syncope: one untreated, one nonadherent.'
          },
          {
            label: 'Cohort',
            text: '101 of 216 (47%) before diagnosis; onset at median 11.0 years (IQR 7.5–15.4 years). In 22 of 101 (22%), a life-threatening event followed at a median 1.8 years, before CPVT was recognized. Prior syncope predicted events on beta-blockers (HR 4.5, 95% CI 1.8–11.1). Syncope rate on treatment not established.'
          }
        ],
        sources: [ 'ryr2VanDerWerf', 'ryr2Mazzanti' ]
      },
      {
        title: 'Life-threatening arrhythmic event',
        rows: [
          {
            label: 'Carrier relatives',
            text: 'No rate reported; no CPVT deaths among 116 relatives over a median 6.7 years (range 1.4–20.9 years).'
          },
          {
            label: 'Cohort, before diagnosis',
            text: '40 of 216 (19%), at median age 15.3 years (IQR 11.1–25.1 years).'
          },
          {
            label: 'Cohort, on beta-blocker only',
            text: '2.4% (95% CI 0.3–4.5%) at 1 year, 9.3% (4.8–13.6%) at 5 years, 20.8% (12.9–28.0%) at 10 years; 1.9% (1.3–2.7%) a year. Annual: nadolol 0.8%, propranolol 2.1%, selective beta-blockers 4.0% (HR 5.8, 95% CI 2.1–16.3, against nadolol); at 5 years, 1.0% on nadolol against 26.2% on selective agents. C-terminal variants HR 18.1 (95% CI 4.1–80.8); prior life-threatening event HR 3.3 (1.2–8.9).'
          },
          {
            label: 'Older mixed-genotype cohort',
            text: '101 CPVT patients (50 probands), genotypes not reported separately, mean follow-up 7.9 years: estimated 8-year syncope, aborted arrest, or sudden death 27% with beta-blockers and 58% without; fatal or near-fatal 13% at 8 years. CPVT figures, not RYR2-specific ones.'
          }
        ],
        sources: [ 'ryr2VanDerWerf', 'ryr2Mazzanti', 'ryr2Hayashi' ]
      },
      {
        title: 'Calcium release deficiency syndrome (loss-of-function variants)',
        rows: [
          {
            label: 'Women',
            text: 'Not established. Described in families with sudden death or arrest in children and young adults with normal exercise tests and no phenotype on monitoring; linkage across six families. No penetrance, event rate, or ClinGen curation.'
          },
          {
            label: 'Men',
            text: 'Not established. Described in families with sudden death or arrest in children and young adults with normal exercise tests and no phenotype on monitoring; linkage across six families. No penetrance, event rate, or ClinGen curation.'
          }
        ],
        sources: [ 'ryr2Sun', 'ryr2Ormerod', 'ryr2Wilde', 'ryr2ClinGen' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant type and order baseline tests; electrophysiology treats.',
      summary: 'Keep drug and activity cautions visible and support adherence.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Gain- and loss-of-function variants need different tests and drugs.',
          actions: [
            [
              'Report names CPVT, or known gain-of-function variant',
              'Follow the CPVT pathway below.',
              [ 'ryr2Wilde', 'ryr2GeneReviews' ]
            ],
            [
              'Report names CRDS, or functional loss of function',
              'A normal exercise test is not reassurance; it usually fails to provoke CRDS. Refer to an expert inherited arrhythmia center for a long-burst, long-pause, short-coupled pacing study or the ECG response after brief tachycardia and a pause.',
              [ 'ryr2Sun', 'ryr2Ni', 'ryr2Ehra2026' ]
            ],
            [
              'Asymptomatic adult, no family history of syncope or sudden death',
              'Ask clinical genetics to review the classification before lifelong treatment: rare benign RYR2 variants occur in a little over 3% of people, so without a phenotype a reported variant is more likely a false positive (about 1 in 6 with an atypical phenotype against 1 in 20 with typical CPVT).',
              [ 'ryr2Wilde', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'The exercise test is decisive; the resting ECG is usually normal. Send results to electrophysiology.',
          actions: [
            [
              'At result',
              'Resting 12-lead ECG, 24-hour Holter, and echocardiogram (cardiac MRI if unclear); refer to clinical genetics or a genetic counselor.',
              [ 'ryr2Actionability', 'ryr2GeneReviews' ]
            ],
            [
              'At result',
              'Symptom-limited exercise test read for ectopy by stage: bigeminy, couplets, polymorphic or bidirectional VT. One normal test does not exclude CPVT. If exercise is not possible, electrophysiology may use an epinephrine or isoproterenol challenge (class 2b).',
              [ 'ryr2Esc', 'ryr2Wilde' ]
            ],
            [
              'Every prescription',
              'Avoid digitalis. Record the CPVT diagnosis where every prescriber and emergency team will see it.',
              [ 'ryr2GeneReviews', 'ryr2Actionability' ]
            ],
            [
              'First visit',
              'ESC 2022: avoid competitive sports, strenuous exercise, and highly stressful environments (class 1); avoid dehydration and overheating. Electrophysiology sets the final activity plan from the exercise test.',
              [ 'ryr2Esc', 'ryr2GeneReviews', 'ryr2Actionability' ]
            ]
          ]
        },
        {
          title: 'Refer to electrophysiology for treatment',
          decision: 'Check adherence every visit; never substitute a beta-blocker without asking electrophysiology.',
          actions: [
            [
              'Electrophysiology, at result',
              'Nonselective beta-blocker (nadolol or propranolol): recommended for clinical CPVT (class 1), should be considered for a carrier without a phenotype (class 2a). GeneReviews advises it even after a negative exercise test, since sudden death can be the first event. Give electrophysiology the exact variant: C-terminal channel-forming domain variants carried more nonsustained VT in relatives (OR 4.1 against N-terminal) and more life-threatening events on beta-blockers (HR 18.1); these are group averages.',
              [ 'ryr2Esc', 'ryr2GeneReviews', 'ryr2Wilde', 'ryr2VanDerWerf', 'ryr2Mazzanti' ]
            ],
            [
              'On a beta-blocker',
              'Prefer nadolol; selective agents (metoprolol, atenolol, bisoprolol) carried about 6 times the life-threatening event risk, and propranolol did not differ significantly. Ask about missed doses.',
              [ 'ryr2Mazzanti', 'ryr2Esc' ]
            ],
            [
              'Recurrent syncope, polymorphic or bidirectional VT, or persistent exercise ectopy on the highest tolerated beta-blocker dose',
              'Add flecainide (class 2a); in a randomized crossover trial it abolished exercise ventricular arrhythmia in 11 of 13 (85%).',
              [ 'ryr2Esc', 'ryr2Kannankeril' ]
            ],
            [
              'Beta-blocker and flecainide ineffective, not tolerated, or contraindicated',
              'Consider left cardiac sympathetic denervation (class 2a). It complements rather than replaces a defibrillator; about one-third have recurrences.',
              [ 'ryr2Esc' ]
            ],
            [
              'Defibrillator decisions',
              'Electrophysiology decides. Program long detection delays and high rates: shocks for bidirectional VT work poorly and painful shocks can trigger storms. No programmed electrical stimulation for risk stratification (class 3).',
              [ 'ryr2Esc', 'ryr2Actionability' ]
            ],
            [
              'Follow-up',
              'Cardiology every 6–12 months with repeat exercise testing to confirm ectopy suppression and adjust activity. Athletes: maximal exercise testing 1–2 times a year (US sports cardiology).',
              [ 'ryr2GeneReviews', 'ryr2Actionability', 'ryr2AhaSports' ]
            ]
          ]
        },
        {
          title: 'Act on events, pregnancy, relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Syncope or near-syncope with exercise or strong emotion',
              'Urgent electrophysiology review.',
              [ 'ryr2Mazzanti', 'ryr2Esc' ]
            ],
            [
              'Survived cardiac arrest',
              'Defibrillator plus beta-blocker and flecainide (class 1).',
              [ 'ryr2Esc' ]
            ],
            [
              'Arrhythmic syncope or documented VT on the highest tolerated beta-blocker and flecainide',
              'Consider a defibrillator (class 2a).',
              [ 'ryr2Esc' ]
            ],
            [
              'Pregnancy planned or under way',
              'Continue the beta-blocker through pregnancy and postpartum (ESC 2022, class 1). Before conception, offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025), and genetic counseling: 50% transmission; prenatal and preimplantation testing are available.',
              [ 'ryr2EscPregnancy', 'ryr2EscPregnancy2025', 'ryr2GeneReviews' ]
            ],
            [
              'Clinical genetics, for relatives',
              'Test first-degree relatives for the family variant regardless of symptoms or exercise results; test children from birth and refer them to a pediatric inherited arrhythmia center. Positive relatives start the same evaluation. 46% of probands with parental data had a de novo variant, so parents may test negative.',
              [ 'ryr2Wilde', 'ryr2Ehra2026', 'ryr2Mazzanti', 'ryr2GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant type and order baseline tests; electrophysiology treats.',
      summary: 'Keep drug and activity cautions visible and support adherence.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Gain- and loss-of-function variants need different tests and drugs.',
          actions: [
            [
              'Report names CPVT, or known gain-of-function variant',
              'Follow the CPVT pathway below.',
              [ 'ryr2Wilde', 'ryr2GeneReviews' ]
            ],
            [
              'Report names CRDS, or functional loss of function',
              'A normal exercise test is not reassurance; it usually fails to provoke CRDS. Refer to an expert inherited arrhythmia center for a long-burst, long-pause, short-coupled pacing study or the ECG response after brief tachycardia and a pause.',
              [ 'ryr2Sun', 'ryr2Ni', 'ryr2Ehra2026' ]
            ],
            [
              'Asymptomatic adult, no family history of syncope or sudden death',
              'Ask clinical genetics to review the classification before lifelong treatment: rare benign RYR2 variants occur in a little over 3% of people, so without a phenotype a reported variant is more likely a false positive (about 1 in 6 with an atypical phenotype against 1 in 20 with typical CPVT).',
              [ 'ryr2Wilde', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order the baseline evaluation',
          decision: 'The exercise test is decisive; the resting ECG is usually normal. Send results to electrophysiology.',
          actions: [
            [
              'At result',
              'Resting 12-lead ECG, 24-hour Holter, and echocardiogram (cardiac MRI if unclear); refer to clinical genetics or a genetic counselor.',
              [ 'ryr2Actionability', 'ryr2GeneReviews' ]
            ],
            [
              'At result',
              'Symptom-limited exercise test read for ectopy by stage: bigeminy, couplets, polymorphic or bidirectional VT. One normal test does not exclude CPVT. If exercise is not possible, electrophysiology may use an epinephrine or isoproterenol challenge (class 2b).',
              [ 'ryr2Esc', 'ryr2Wilde' ]
            ],
            [
              'Every prescription',
              'Avoid digitalis. Record the CPVT diagnosis where every prescriber and emergency team will see it.',
              [ 'ryr2GeneReviews', 'ryr2Actionability' ]
            ],
            [
              'First visit',
              'ESC 2022: avoid competitive sports, strenuous exercise, and highly stressful environments (class 1); avoid dehydration and overheating. Electrophysiology sets the final activity plan from the exercise test.',
              [ 'ryr2Esc', 'ryr2GeneReviews', 'ryr2Actionability' ]
            ]
          ]
        },
        {
          title: 'Refer to electrophysiology for treatment',
          decision: 'Check adherence every visit; never substitute a beta-blocker without asking electrophysiology.',
          actions: [
            [
              'Electrophysiology, at result',
              'Nonselective beta-blocker (nadolol or propranolol): recommended for clinical CPVT (class 1), should be considered for a carrier without a phenotype (class 2a). GeneReviews advises it even after a negative exercise test, since sudden death can be the first event. Give electrophysiology the exact variant: C-terminal channel-forming domain variants carried more nonsustained VT in relatives (OR 4.1 against N-terminal) and more life-threatening events on beta-blockers (HR 18.1); these are group averages.',
              [ 'ryr2Esc', 'ryr2GeneReviews', 'ryr2Wilde', 'ryr2VanDerWerf', 'ryr2Mazzanti' ]
            ],
            [
              'On a beta-blocker',
              'Prefer nadolol; selective agents (metoprolol, atenolol, bisoprolol) carried about 6 times the life-threatening event risk, and propranolol did not differ significantly. Ask about missed doses.',
              [ 'ryr2Mazzanti', 'ryr2Esc' ]
            ],
            [
              'Recurrent syncope, polymorphic or bidirectional VT, or persistent exercise ectopy on the highest tolerated beta-blocker dose',
              'Add flecainide (class 2a); in a randomized crossover trial it abolished exercise ventricular arrhythmia in 11 of 13 (85%).',
              [ 'ryr2Esc', 'ryr2Kannankeril' ]
            ],
            [
              'Beta-blocker and flecainide ineffective, not tolerated, or contraindicated',
              'Consider left cardiac sympathetic denervation (class 2a). It complements rather than replaces a defibrillator; about one-third have recurrences.',
              [ 'ryr2Esc' ]
            ],
            [
              'Defibrillator decisions',
              'Electrophysiology decides. Program long detection delays and high rates: shocks for bidirectional VT work poorly and painful shocks can trigger storms. No programmed electrical stimulation for risk stratification (class 3).',
              [ 'ryr2Esc', 'ryr2Actionability' ]
            ],
            [
              'Follow-up',
              'Cardiology every 6–12 months with repeat exercise testing to confirm ectopy suppression and adjust activity. Athletes: maximal exercise testing 1–2 times a year (US sports cardiology).',
              [ 'ryr2GeneReviews', 'ryr2Actionability', 'ryr2AhaSports' ]
            ]
          ]
        },
        {
          title: 'Act on events, family planning, relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Syncope or near-syncope with exercise or strong emotion',
              'Urgent electrophysiology review.',
              [ 'ryr2Mazzanti', 'ryr2Esc' ]
            ],
            [
              'Survived cardiac arrest',
              'Defibrillator plus beta-blocker and flecainide (class 1).',
              [ 'ryr2Esc' ]
            ],
            [
              'Arrhythmic syncope or documented VT on the highest tolerated beta-blocker and flecainide',
              'Consider a defibrillator (class 2a).',
              [ 'ryr2Esc' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Offer genetic counseling: 50% transmission; prenatal and preimplantation testing are available.',
              [ 'ryr2GeneReviews' ]
            ],
            [
              'Clinical genetics, for relatives',
              'Test first-degree relatives for the family variant regardless of symptoms or exercise results; test children from birth and refer them to a pediatric inherited arrhythmia center. Positive relatives start the same evaluation. 46% of probands with parental data had a de novo variant, so parents may test negative.',
              [ 'ryr2Wilde', 'ryr2Ehra2026', 'ryr2Mazzanti', 'ryr2GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Hypertrophic and dilated cardiomyopathy have limited RYR2 evidence and no gene-specific screening; the baseline echocardiogram covers structure. ClinGen refuted RYR2 for arrhythmogenic right ventricular cardiomyopathy; do not screen for it.',
    sources: [ 'ryr2ClinGen' ]
  },
  otherGuidance: {
    title: 'Other RYR2 guidance',
    items: [
      {
        name: 'Calcium release deficiency syndrome',
        text: 'Management not established. EHRA 2026: flecainide or quinidine may be advised; beta-blockers have shown limited effect and are not first-line. In one family, flecainide abolished pacing-induced arrhythmia, while adding metoprolol increased inducibility in 4 of 9 carriers. Manage in an expert center.',
        sources: [ 'ryr2Ehra2026', 'ryr2Ormerod', 'ryr2Sun' ]
      },
      {
        name: 'Competitive sport',
        text: 'ESC 2022: avoid competitive sport in all CPVT (class 1). AHA/ACC 2025: reasonable for an asymptomatic genotype-positive athlete without exercise ectopy after discussing preventive therapy, and possible with shared decision-making once ectopy is suppressed; previously symptomatic athletes first need a beta-blocker plus flecainide and a normalized exercise test. Return to sport is an electrophysiology decision.',
        sources: [ 'ryr2Esc', 'ryr2AhaSports' ]
      }
    ]
  },
  closingNote: 'After a defibrillator or sympathetic denervation, follow the electrophysiology schedule and keep the beta-blocker; neither replaces drug therapy.',
  details: [
    {
      title: 'Severity',
      text: 'Untreated, about 30% have at least one cardiac arrest and up to 80% syncope; symptoms usually start at 7–12 years, occasionally as late as the fourth decade. Sudden death can be the first event. CPVT causes an estimated 10–15% of sudden cardiac deaths in the young.',
      sources: [ 'ryr2GeneReviews', 'ryr2Wilde' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for autosomal dominant CPVT (2021); actionability strong in adults and children. RYR2 explains 60–70% of CPVT (2022 genetic testing consensus) or 50–55% (ClinGen actionability).',
      sources: [ 'ryr2ClinGen', 'ryr2Actionability', 'ryr2Walsh', 'ryr2Wilde' ]
    },
    {
      title: 'Treatment if arrhythmia occurs',
      text: 'In RYR2 CPVT, defibrillator carriers survived all 18 life-threatening events, while 4 of 10 without one died; surgical revision 17% and inappropriate shocks 15% over a median 7.5 years. In a systematic review, 40% of CPVT patients with a defibrillator had an appropriate shock; in two case series, shocks for bidirectional or polymorphic VT almost always failed (71 of 72) while shocks for ventricular fibrillation usually succeeded (66 of 70). In the RYR2 cohort, device therapy ended all 15 VT episodes but only 3 of 6 episodes of unstable fast polymorphic VT.',
      sources: [ 'ryr2Mazzanti', 'ryr2Actionability' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. No biallelic RYR2 condition is established; ClinGen curates RYR2 only as autosomal dominant, and this plan is not validated for it. Refer to clinical genetics and an inherited arrhythmia center, apply at least the CPVT evaluation, and test both parental lines.',
    sources: [ 'ryr2ClinGen', 'ryr2Walsh' ]
  },
  notes: [
    'Recommendation classes follow the 2022 ESC guideline on ventricular arrhythmias and sudden cardiac death, read from the publisher PDF. Its CPVT recommendation table extracts in two columns, so each class was matched to its statement against the guideline’s own recommendation summary. GeneReviews (Napolitano et al.) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check and was not read, so its revision date was not confirmed. The 2017 AHA/ACC/HRS ventricular arrhythmia guideline was not read directly; its CPVT content appears here only as summarized in the ClinGen actionability report.',
    'Sport guidance differs between the 2022 ESC guideline and the 2025 AHA/ACC scientific statement, as set out under Other RYR2 guidance. The 2026 EHRA consensus on very rare arrhythmia syndromes was read in full, but its strength-of-evidence ratings are symbols that did not extract, so none are quoted.',
    'Outcome figures come from referral cohorts of mostly young patients and cascade-tested relatives; they overstate risk for an adult found by a screening panel and are cumulative over the stated follow-up, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'ryr2Esc', 'ryr2GeneReviews', 'ryr2Actionability', 'ryr2AhaSports', 'ryr2Ehra2026' ],
  sources: {
    ryr2Esc: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: catecholaminergic polymorphic ventricular tachycardia',
      label: 'ESC 2022 · Section 7.2.6, Table 45',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Publisher PDF read. CPVT diagnosed with a structurally normal heart, normal ECG, and exercise- or emotion-induced bidirectional or polymorphic VT (1, C), or in carriers of a disease-causing variant (1, C); genetic testing and counseling (1, C); epinephrine or isoproterenol challenge when exercise is not possible (2b, C); avoid competitive sport, strenuous exercise, and stressful environments (1, C); nonselective beta-blocker in clinical CPVT (1, C) and for genotype-positive patients without phenotype (2a, C); flecainide on breakthrough (2a, C); LCSD (2a, C); ICD with beta-blocker and flecainide after cardiac arrest (1, C) and for breakthrough on both (2a, C); PES not recommended (3, C). Text on ICD programming and LCSD recurrences.'
    },
    ryr2EscPregnancy: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: pregnancy',
      label: 'ESC 2022 · Section 8.1, Table 47',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Continuation of beta-blockers during pregnancy and postpartum is recommended in LQTS and CPVT (class 1). Nadolol and propranolol are listed among drugs to use in pregnancy only when benefit outweighs risk.'
    },
    ryr2GeneReviews: {
      title: 'Catecholaminergic polymorphic ventricular tachycardia',
      label: 'GeneReviews · Napolitano et al.',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1289/',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC (PMID 20301466); full text not accessed. Natural history (onset 7–12 years, about 30% cardiac arrest and up to 80% syncope untreated); nadolol most effective, nonselective beta-blockers superior; beta-blockers also for variant carriers with a negative exercise test; flecainide add-on; cardiology every 6–12 months; activity limits from an in-hospital exercise test; avoid competitive sport, strenuous exercise, and digitalis; test first-degree relatives; 50% transmission; prenatal and preimplantation testing.'
    },
    ryr2Wilde: {
      title: 'European Heart Rhythm Association (EHRA)/Heart Rhythm Society (HRS)/Asia Pacific Heart Rhythm Society (APHRS)/Latin American Heart Rhythm Society (LAHRS) expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Full text read. RYR2 explains 60–70% of CPVT; background rare RYR2 variants a little over 3%, raising false positives with atypical phenotypes; loss-of-function RYR2 variants cause CRDS, distinct from CPVT; cascade testing regardless of symptoms and stress test; predictive testing of children from birth; more than one exercise test when suspicion is strong; nonselective beta-blocker is the cornerstone, then flecainide and LCSD; avoid ICD where possible; CPVT accounts for 10–15% of young sudden deaths.'
    },
    ryr2ClinGen: {
      title: 'RYR2 gene curation summary',
      label: 'ClinGen · RYR2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:10484',
      type: 'Curated gene resource',
      note: 'Definitive for autosomal dominant CPVT (CPVT GCEP, January 2021); limited for hypertrophic cardiomyopathy (2022) and dilated cardiomyopathy (2025); refuted for arrhythmogenic right ventricular cardiomyopathy (2019); actionability strong in adult and pediatric contexts.'
    },
    ryr2Actionability: {
      title: 'Catecholaminergic polymorphic ventricular tachycardia: adult actionability summary report',
      label: 'ClinGen Actionability · AC042',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC042',
      type: 'Curated actionability report · Literature search March 2021',
      note: 'RYR2 strong actionability. Baseline resting ECG, Holter, exercise test, echocardiogram or MRI, and genetics consultation; surveillance by exercise test or Holter; avoid competitive sport, strenuous exercise, stressful environments, dehydration, electrolyte disturbance, hyperthermia, and digitalis; RYR2 50–55% of CPVT; ICD use from a 53-study systematic review (40.1% at least one appropriate shock); shock failure for VT (71 of 72) and success for VF (66 of 70) from two case series.'
    },
    ryr2Walsh: {
      title: 'Evaluation of gene validity for CPVT and short QT syndrome in sudden arrhythmic death',
      label: 'Walsh et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9009401/',
      type: 'ClinGen gene curation study',
      note: 'Full text read. RYR2 definitive for autosomal dominant CPVT, with gain-of-function missense variants in at least 50% of definite CPVT.'
    },
    ryr2Ehra2026: {
      title: 'Diagnosis and management of very rare primary arrhythmia syndromes in children and adults: a Clinical Consensus Statement of the European Heart Rhythm Association of the ESC',
      label: 'Sarquella-Brugada et al. · Europace 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13522997/',
      type: 'European clinical consensus statement',
      note: 'Full text read; strength-of-evidence symbols not extracted. CRDS: exercise testing may fail, long-burst long-pause short-coupled pacing and post-tachycardia ST or T response help; flecainide and quinidine may be advised; beta-blockers not first line. Children of CPVT patients referred to a pediatric expert center as newborns.'
    },
    ryr2Mazzanti: {
      title: 'Outcomes of patients with catecholaminergic polymorphic ventricular tachycardia treated with β-blockers',
      label: 'Mazzanti et al. · JAMA Cardiol 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8968697/',
      type: 'Prospective referral cohort',
      note: 'Full text read. 216 RYR2 CPVT patients (55% female, median age 14 years) followed a mean 9.4 years: events before diagnosis, cumulative risk on beta-blockers alone at 1, 5, and 10 years, rates by beta-blocker type, C-terminal domain risk, ICD outcomes and complications, 46% de novo among probands with parental data.'
    },
    ryr2Hayashi: {
      title: 'Incidence and risk factors of arrhythmic events in catecholaminergic polymorphic ventricular tachycardia',
      label: 'Hayashi et al. · Circulation 2009',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19398665/',
      type: 'Referral cohort',
      note: 'Abstract read. 101 CPVT patients followed a mean 7.9 years: 8-year event rate 27% with and 58% without beta-blockers; fatal or near-fatal 13%. Genotype mix not broken out in the abstract.'
    },
    ryr2VanDerWerf: {
      title: 'Familial evaluation in catecholaminergic polymorphic ventricular tachycardia: disease penetrance and expression in cardiac ryanodine receptor mutation-carrying relatives',
      label: 'van der Werf et al. · Circ Arrhythm Electrophysiol 2012',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22787013/',
      type: 'Cascade-screened family cohort',
      note: 'Abstract read. 116 RYR2 carrier relatives from 15 families: 50% phenotype and 25% nonsustained VT at first examination, OR 4.1 for nonsustained VT with C-terminal variants, 2 syncopal events and no CPVT deaths in follow-up.'
    },
    ryr2Kannankeril: {
      title: 'Efficacy of flecainide in the treatment of catecholaminergic polymorphic ventricular tachycardia: a randomized clinical trial',
      label: 'Kannankeril et al. · JAMA Cardiol 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5548393/',
      type: 'Randomized crossover trial',
      note: 'Abstract read. 14 patients with CPVT and an ICD on maximal beta-blocker: flecainide reduced exercise ventricular arrhythmia, with complete suppression in 11 of 13.'
    },
    ryr2Sun: {
      title: 'Cardiac ryanodine receptor calcium release deficiency syndrome',
      label: 'Sun et al. · Sci Transl Med 2021',
      url: 'https://pubmed.ncbi.nlm.nih.gov/33536282/',
      type: 'Family linkage and mechanistic study',
      note: 'Abstract read. Loss-of-function RYR2 variants linked to sudden death with negative exercise tests in six families; long-burst, long-pause, short-coupled pacing induced arrhythmia; quinidine and flecainide suppressed it in mice.'
    },
    ryr2Ni: {
      title: 'A clinical diagnostic test for calcium release deficiency syndrome',
      label: 'Ni et al. · JAMA 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11190834/',
      type: 'Case-control study',
      note: 'Abstract read. T-wave amplitude change after brief tachycardia and a pause separated 10 CRDS cases from controls; needs confirmation in larger studies.'
    },
    ryr2Ormerod: {
      title: 'Provocation testing and therapeutic response in a newly described channelopathy: RyR2 calcium release deficiency syndrome',
      label: 'Ormerod et al. · Circ Genom Precis Med 2022',
      url: 'https://pubmed.ncbi.nlm.nih.gov/34949103/',
      type: 'Family study',
      note: 'Abstract read. Family with unheralded sudden deaths and normal standard testing; flecainide abolished pacing-induced arrhythmia, metoprolol increased inducibility in 4 of 9.'
    },
    ryr2EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. The CPVT beta-blocker continuation class rests on ESC 2022 (ryr2EscPregnancy).'
    },
    ryr2AhaSports: {
      title: 'Clinical considerations for competitive sports participation for athletes with cardiovascular abnormalities: a scientific statement from the American Heart Association and American College of Cardiology',
      label: 'Kim et al. · JACC 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12145891/',
      type: 'US scientific statement',
      note: 'CPVT section read through a web extract. Sport reasonable for asymptomatic genotype-positive athletes after discussing preventive therapy; maximal exercise testing for all genotype-positive athletes and serial testing 1–2 times a year; symptomatic athletes need beta-blocker plus flecainide and a normalized stress test.'
    }
  }
};
