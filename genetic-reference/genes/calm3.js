// CALM3 record for the Aleron genetic reference. Heterozygous page.
// Calmodulinopathy: CALM1, CALM2, and CALM3 encode the identical protein; registry data are reported
// pooled across the three genes except for two per-gene event rates (Crotti 2023).
export default {
  symbol: 'CALM3',
  meta: {
    full: 'Calmodulin 3',
    sub: 'Calmodulinopathy',
    tags: 'Calmodulin Long QT syndrome LQTS CPVT Catecholaminergic polymorphic ventricular tachycardia Idiopathic ventricular fibrillation Sudden cardiac death Arrhythmia Channelopathy'
  },
  genotype: 'Heterozygous',
  summary: 'Calmodulinopathy: rare, often severe childhood long QT syndrome, CPVT, or idiopathic ventricular fibrillation, mostly de novo. Milder carriers exist; an adult needs full cardiac evaluation and family planning advice, not reassurance.',
  table: {
    caption: 'Arrhythmia risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'gene', label: 'Frequency, CALM3 carriers in registry (%)' },
      { key: 'pooled', label: 'Frequency, all calmodulin genes in registry (%)' }
    ],
    rows: [
      {
        id: 'any-event',
        name: 'Any arrhythmic cardiac event',
        women: { gene: '57%', pooled: '74%' },
        men: { gene: '57%', pooled: '74%' }
      },
      {
        id: 'mae',
        name: 'Major arrhythmic event (cardiac arrest, sudden death, or appropriate ICD shock)',
        women: { gene: '37%', pooled: '55%' },
        men: { gene: '37%', pooled: '55%' }
      },
      {
        id: 'scd',
        name: 'Sudden cardiac death',
        women: { gene: 'Not established', pooled: '19%' },
        men: { gene: 'Not established', pooled: '19%' }
      },
      {
        id: 'lqts',
        name: 'Long QT syndrome phenotype',
        women: { gene: 'Not established', pooled: '53%' },
        men: { gene: 'Not established', pooled: '53%' }
      },
      {
        id: 'cpvt',
        name: 'CPVT phenotype',
        women: { gene: 'Not established', pooled: '26%' },
        men: { gene: 'Not established', pooled: '26%' }
      },
      {
        id: 'ivf',
        name: 'Idiopathic ventricular fibrillation',
        women: { gene: 'Not established', pooled: '5%' },
        men: { gene: 'Not established', pooled: '5%' }
      },
      {
        id: 'structural',
        name: 'Cardiomyopathy or congenital heart defect',
        women: { gene: 'Not established', pooled: '30%' },
        men: { gene: 'Not established', pooled: '30%' }
      },
      {
        id: 'neuro',
        name: 'Primary neurological or neurodevelopmental features',
        women: { gene: 'Not established', pooled: '18%' },
        men: { gene: 'Not established', pooled: '18%' }
      }
    ],
    note: 'Frequencies at last follow-up in 140 registry carriers (35 CALM3), median age 10.8 years, mostly found after symptoms; sexes pooled; not penetrance for a screen-detected adult.'
  },
  riskDetails: {
    notes: [
      'International Calmodulinopathy Registry: 74 subjects in 2019 (15 CALM3) and 140 in 2023 (97 index cases, 43 relatives). CALM3 carriers had the fewest events, so pooled rows likely overstate CALM3 risk. From the first to the second cohort, sudden death fell from 27% to 9% and major events from 69% to 39%.',
      'Events did not differ by sex in 2023; in 2019, males more often became symptomatic.'
    ],
    sections: [
      {
        title: 'Any arrhythmic cardiac event',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Arrhythmic syncope, cardiac arrest, sudden death, or appropriate ICD shock. CALM3: 20 of 35 (57%, 95% CI 39–74%), against CALM1 88% and CALM2 70% (P = .004). All genes: 103 of 140 (74%); half by age 5.8 years (95% CI 4.2–7.5 years); median first event at 4 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Arrhythmic syncope, cardiac arrest, sudden death, or appropriate ICD shock. CALM3: 20 of 35 (57%, 95% CI 39–74%), against CALM1 88% and CALM2 70% (P = .004). All genes: 103 of 140 (74%); half by age 5.8 years (95% CI 4.2–7.5 years); median first event at 4 years.'
          },
          {
            label: 'Triggers',
            text: 'Adrenergic in 78% (all CPVT events, 68% of LQTS events). In 2023, 26% of first arrests or sudden deaths before age 2.5 years occurred at rest or in sleep; five young children had events during likely febrile illness, three fatal.'
          }
        ],
        sources: [ 'calm3Registry2023', 'calm3Registry2019' ]
      },
      {
        title: 'Major arrhythmic event (cardiac arrest, sudden death, or appropriate ICD shock)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: CALM3: 13 of 35 (37%, 95% CI 21–55%), against CALM1 65% and CALM2 57% (P = .03). All genes: 77 of 140 (55%); median event-free survival 10 years (95% CI 6.7–13.3 years). 2019 registry (74 carriers): major events in 50 of 74 (68%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: CALM3: 13 of 35 (37%, 95% CI 21–55%), against CALM1 65% and CALM2 57% (P = .03). All genes: 77 of 140 (55%); median event-free survival 10 years (95% CI 6.7–13.3 years). 2019 registry (74 carriers): major events in 50 of 74 (68%).'
          }
        ],
        sources: [ 'calm3Registry2023', 'calm3Registry2019' ]
      },
      {
        title: 'Sudden cardiac death',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: All genes: 26 of 140 (19%), all before age 16 years, mean 5.5 years. 11 of 74 with an LQTS phenotype died suddenly; none had full triple therapy or an ICD. 2019 registry (74 carriers, 15 CALM3): 10-year cumulative mortality 27%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: All genes: 26 of 140 (19%), all before age 16 years, mean 5.5 years. 11 of 74 with an LQTS phenotype died suddenly; none had full triple therapy or an ICD. 2019 registry (74 carriers, 15 CALM3): 10-year cumulative mortality 27%.'
          }
        ],
        sources: [ 'calm3Registry2023', 'calm3Registry2019' ]
      },
      {
        title: 'Long QT syndrome phenotype',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: All genes: 74 of 140 (53%); QTc 560 ± 79 ms (579 ms index cases, 488 ms relatives); any event 64%, major event 49%, sudden death 15%; 46% presented perinatally with sinus bradycardia, 2:1 AV block, or T wave alternans. 2019: late-onset peaked T wave in 19 of 23 (83%). A CALM3 p.Asp130Gly newborn had a markedly prolonged QTc and 2:1 AV block at 4 days.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: All genes: 74 of 140 (53%); QTc 560 ± 79 ms (579 ms index cases, 488 ms relatives); any event 64%, major event 49%, sudden death 15%; 46% presented perinatally with sinus bradycardia, 2:1 AV block, or T wave alternans. 2019: late-onset peaked T wave in 19 of 23 (83%). A CALM3 p.Asp130Gly newborn had a markedly prolonged QTc and 2:1 AV block at 4 days.'
          }
        ],
        sources: [ 'calm3Registry2023', 'calm3Registry2019' ]
      },
      {
        title: 'CPVT phenotype',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: All genes: 36 of 140 (26%); 92% symptomatic, first event at median 5 years, major events 56%. Ectopy usually polymorphic, rarely clearly bidirectional; prominent U waves on resting ECG. Another 10 of 140 (7%) had overlapping LQTS and CPVT features. CALM3 p.Ala103Val is reported with CPVT.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: All genes: 36 of 140 (26%); 92% symptomatic, first event at median 5 years, major events 56%. Ectopy usually polymorphic, rarely clearly bidirectional; prominent U waves on resting ECG. Another 10 of 140 (7%) had overlapping LQTS and CPVT features. CALM3 p.Ala103Val is reported with CPVT.'
          }
        ],
        sources: [ 'calm3Registry2023', 'calm3Registry2019', 'calm3Walsh' ]
      },
      {
        title: 'Idiopathic ventricular fibrillation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: All genes: 7 of 140 (5%). Normal QTc (430 ± 25 ms), exercise test, and Holter; arrest or sudden death at median 10 years with adrenergic stimulation. Neither of the two variants was in CALM3. Two genotype-positive adult relatives were asymptomatic.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: All genes: 7 of 140 (5%). Normal QTc (430 ± 25 ms), exercise test, and Holter; arrest or sudden death at median 10 years with adrenergic stimulation. Neither of the two variants was in CALM3. Two genotype-positive adult relatives were asymptomatic.'
          }
        ],
        sources: [ 'calm3Registry2023' ]
      },
      {
        title: 'Cardiomyopathy or congenital heart defect',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: All genes: 40 of 135 assessed (30%), mainly LQTS. Cardiomyopathy 28 of 135 (21%): LV noncompaction 12 (4 with dysfunction or heart failure), hypertrophic 4, dilated 2; congenital heart defects 15%. Heart failure in four, two fatal before age 1.5 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: All genes: 40 of 135 assessed (30%), mainly LQTS. Cardiomyopathy 28 of 135 (21%): LV noncompaction 12 (4 with dysfunction or heart failure), hypertrophic 4, dilated 2; congenital heart defects 15%. Heart failure in four, two fatal before age 1.5 years.'
          }
        ],
        sources: [ 'calm3Registry2023', 'calm3Ehra' ]
      },
      {
        title: 'Primary neurological or neurodevelopmental features',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: All genes: 20 of 111 assessed (18%), not from post-arrest injury: ADHD, seizures, autism, intellectual disability. Another 15 (13.5%) had post-anoxic sequelae. CALM1 more often than CALM2 or CALM3.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: All genes: 20 of 111 assessed (18%), not from post-arrest injury: ADHD, seizures, autism, intellectual disability. Another 15 (13.5%) had post-anoxic sequelae. CALM1 more often than CALM2 or CALM3.'
          }
        ],
        sources: [ 'calm3Registry2023' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Order baseline ECG, Holter, exercise test, echocardiogram here; electrophysiology treats.',
      summary: 'Remove drug and exertion triggers here, test parents and children, and route treatment and device decisions to an inherited arrhythmia electrophysiologist.',
      steps: [
        {
          title: 'Confirm the result, order baseline tests',
          decision: 'Measure the phenotype before lifelong treatment starts.',
          actions: [
            [
              'At result',
              'Confirm with the laboratory that the variant is pathogenic or likely pathogenic, the condition it was classified for, and whether the variant fraction suggests mosaicism (somatic mosaicism may have contributed to a mild phenotype in one CALM2 carrier). Do not act on a variant of uncertain significance.',
              [ 'calm3Registry2023', 'calm3Wilde', 'acmg' ]
            ],
            [
              'At result',
              'Resting 12-lead ECG: heart rate in bpm, QTc in ms, late peaked T waves, prominent U waves, 2:1 AV block, T wave alternans. ESC diagnoses LQTS at QTc 480 ms or more on repeated ECGs, or with a pathogenic variant regardless of QTc (class 1).',
              [ 'calm3Esc', 'calm3Registry2019' ]
            ],
            [
              'At result',
              '24-hour Holter and symptom-limited exercise test read for ventricular ectopy by stage; exercise-induced bidirectional or polymorphic VT in a normal heart establishes CPVT (class 1). Add an echocardiogram.',
              [ 'calm3Esc', 'calm3GeneReviewsCpvt', 'calm3Registry2023' ]
            ],
            [
              'Same visit',
              'Three-generation history of syncope, seizures, arrest, and sudden unexplained death in the young; ask about children and pregnancy plans.',
              [ 'calm3Registry2023', 'calm3Wilde' ]
            ],
            [
              'Every prescription',
              'Avoid QT-prolonging drugs (CredibleMeds); correct low potassium and magnesium (class 1 in LQTS). Flag the diagnosis for every prescriber and emergency team.',
              [ 'calm3Esc' ]
            ],
            [
              'First visit',
              'Advise against competitive sport and strenuous exercise until electrophysiology reviews the exercise test (ESC class 1 in CPVT).',
              [ 'calm3Esc', 'calm3Registry2019' ]
            ]
          ]
        },
        {
          title: 'Refer to electrophysiology',
          decision: 'Continue their prescriptions here and check adherence and dose.',
          actions: [
            [
              'Electrophysiology, at result',
              'Nadolol or propranolol. ESC LQTS: class 1 with QT prolongation, 2a with a pathogenic variant and normal QTc. ESC CPVT: class 1 with a clinical diagnosis, 2a for genotype-positive without phenotype. EHRA 2026: maximal tolerated dose without LV dysfunction.',
              [ 'calm3Esc', 'calm3Ehra' ]
            ],
            [
              'Syncope, VT, or persistent exercise ectopy on a beta-blocker',
              'Add a sodium channel blocker: flecainide for CPVT (class 2a), mexiletine for LQTS (suppressed arrhythmia in 4 of 11 in the 2019 registry). Left cardiac sympathetic denervation is next.',
              [ 'calm3Esc', 'calm3Registry2019', 'calm3Ehra' ]
            ],
            [
              'Symptomatic or high-risk patient',
              'Registry investigators and EHRA 2026 (may be advised) support full-dose triple therapy without trial evidence: nadolol or propranolol, a sodium channel blocker, and left cardiac sympathetic denervation. EHRA extends it to asymptomatic patients with 2:1 AV block, T wave alternans, or QTc above 600 ms.',
              [ 'calm3Registry2023', 'calm3Ehra' ]
            ],
            [
              'Defibrillator',
              'Recommended after cardiac arrest (class 1 in LQTS; in CPVT, with a beta-blocker and flecainide) and, per EHRA, after arrhythmic syncope despite optimal therapy. Benefit in asymptomatic electrical instability is unknown.',
              [ 'calm3Esc', 'calm3Ehra' ]
            ],
            [
              'Follow-up',
              'Every 6–12 months with ECG and exercise testing; twice yearly in rare CPVT forms (EHRA).',
              [ 'calm3GeneReviewsCpvt', 'calm3Ehra' ]
            ]
          ]
        },
        {
          title: 'Act on events, pregnancy, relatives',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Syncope, seizure-like episode, or palpitations with exertion or emotion',
              'Urgent electrophysiology review. Arrhythmic syncope on beta-blockers is an ICD indication in LQTS (class 1).',
              [ 'calm3Esc', 'calm3Ehra' ]
            ],
            [
              'Febrile illness in an affected child',
              'Agree a sick-day plan with the pediatric electrophysiologist.',
              [ 'calm3Registry2023' ]
            ],
            [
              'Pregnancy planned or under way',
              'Continue the beta-blocker through pregnancy and postpartum (class 1 in LQTS and CPVT). Before conception, refer for pre-pregnancy counseling with cardiology and maternal-fetal medicine, with the Pregnancy Heart Team for moderate or higher risk (modified WHO 2.0 class II–III and above; ESC 2025 pregnancy guideline), and genetic counseling: 50% transmission, an asymptomatic carrier can have a severely affected child, and prenatal and preimplantation testing are available.',
              [ 'calm3EscPregnancy', 'calm3EscPregnancy2025', 'calm3Registry2023', 'calm3GeneReviewsCpvt' ]
            ],
            [
              'Clinical genetics, for relatives',
              'Test first-degree relatives for the familial variant (class 1), children from birth. Test both parents: 82% de novo. Parental germline mosaicism found in 4 of 78 families (5%), sought in only a minority; test siblings even if parents test negative.',
              [ 'calm3Esc', 'calm3Wilde', 'calm3Registry2023' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Order baseline ECG, Holter, exercise test, echocardiogram here; electrophysiology treats.',
      summary: 'Remove drug and exertion triggers here, test parents and children, and route treatment and device decisions to an inherited arrhythmia electrophysiologist.',
      steps: [
        {
          title: 'Confirm the result, order baseline tests',
          decision: 'Measure the phenotype before lifelong treatment starts.',
          actions: [
            [
              'At result',
              'Confirm with the laboratory that the variant is pathogenic or likely pathogenic, the condition it was classified for, and whether the variant fraction suggests mosaicism (somatic mosaicism may have contributed to a mild phenotype in one CALM2 carrier). Do not act on a variant of uncertain significance.',
              [ 'calm3Registry2023', 'calm3Wilde', 'acmg' ]
            ],
            [
              'At result',
              'Resting 12-lead ECG: heart rate in bpm, QTc in ms, late peaked T waves, prominent U waves, 2:1 AV block, T wave alternans. ESC diagnoses LQTS at QTc 480 ms or more on repeated ECGs, or with a pathogenic variant regardless of QTc (class 1).',
              [ 'calm3Esc', 'calm3Registry2019' ]
            ],
            [
              'At result',
              '24-hour Holter and symptom-limited exercise test read for ventricular ectopy by stage; exercise-induced bidirectional or polymorphic VT in a normal heart establishes CPVT (class 1). Add an echocardiogram.',
              [ 'calm3Esc', 'calm3GeneReviewsCpvt', 'calm3Registry2023' ]
            ],
            [
              'Same visit',
              'Three-generation history of syncope, seizures, arrest, and sudden unexplained death in the young; ask about children and pregnancy plans.',
              [ 'calm3Registry2023', 'calm3Wilde' ]
            ],
            [
              'Every prescription',
              'Avoid QT-prolonging drugs (CredibleMeds); correct low potassium and magnesium (class 1 in LQTS). Flag the diagnosis for every prescriber and emergency team.',
              [ 'calm3Esc' ]
            ],
            [
              'First visit',
              'Advise against competitive sport and strenuous exercise until electrophysiology reviews the exercise test (ESC class 1 in CPVT).',
              [ 'calm3Esc', 'calm3Registry2019' ]
            ]
          ]
        },
        {
          title: 'Refer to electrophysiology',
          decision: 'Continue their prescriptions here and check adherence and dose.',
          actions: [
            [
              'Electrophysiology, at result',
              'Nadolol or propranolol. ESC LQTS: class 1 with QT prolongation, 2a with a pathogenic variant and normal QTc. ESC CPVT: class 1 with a clinical diagnosis, 2a for genotype-positive without phenotype. EHRA 2026: maximal tolerated dose without LV dysfunction.',
              [ 'calm3Esc', 'calm3Ehra' ]
            ],
            [
              'Syncope, VT, or persistent exercise ectopy on a beta-blocker',
              'Add a sodium channel blocker: flecainide for CPVT (class 2a), mexiletine for LQTS (suppressed arrhythmia in 4 of 11 in the 2019 registry). Left cardiac sympathetic denervation is next.',
              [ 'calm3Esc', 'calm3Registry2019', 'calm3Ehra' ]
            ],
            [
              'Symptomatic or high-risk patient',
              'Registry investigators and EHRA 2026 (may be advised) support full-dose triple therapy without trial evidence: nadolol or propranolol, a sodium channel blocker, and left cardiac sympathetic denervation. EHRA extends it to asymptomatic patients with 2:1 AV block, T wave alternans, or QTc above 600 ms.',
              [ 'calm3Registry2023', 'calm3Ehra' ]
            ],
            [
              'Defibrillator',
              'Recommended after cardiac arrest (class 1 in LQTS; in CPVT, with a beta-blocker and flecainide) and, per EHRA, after arrhythmic syncope despite optimal therapy. Benefit in asymptomatic electrical instability is unknown.',
              [ 'calm3Esc', 'calm3Ehra' ]
            ],
            [
              'Follow-up',
              'Every 6–12 months with ECG and exercise testing; twice yearly in rare CPVT forms (EHRA).',
              [ 'calm3GeneReviewsCpvt', 'calm3Ehra' ]
            ]
          ]
        },
        {
          title: 'Act on events, pregnancy, relatives',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Syncope, seizure-like episode, or palpitations with exertion or emotion',
              'Urgent electrophysiology review. Arrhythmic syncope on beta-blockers is an ICD indication in LQTS (class 1).',
              [ 'calm3Esc', 'calm3Ehra' ]
            ],
            [
              'Febrile illness in an affected child',
              'Agree a sick-day plan with the pediatric electrophysiologist.',
              [ 'calm3Registry2023' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Genetic counseling: 50% transmission, an asymptomatic carrier can have a severely affected child, and prenatal and preimplantation testing are available.',
              [ 'calm3Registry2023', 'calm3GeneReviewsCpvt' ]
            ],
            [
              'Clinical genetics, for relatives',
              'Test first-degree relatives for the familial variant (class 1), children from birth. Test both parents: 82% de novo. Parental germline mosaicism found in 4 of 78 families (5%), sought in only a minority; test siblings even if parents test negative.',
              [ 'calm3Esc', 'calm3Wilde', 'calm3Registry2023' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No adult screening schedule for cardiomyopathy, congenital heart defects, or neurodevelopmental features beyond the baseline echocardiogram; reassess on symptoms.',
    sources: [ 'calm3Registry2023', 'calm3Ehra' ]
  },
  otherGuidance: {
    title: 'Other calmodulinopathy guidance',
    items: [
      {
        name: 'Cardiomyopathy',
        text: 'Maximal beta-blocker dosing applies only without LV dysfunction; refer to a cardiomyopathy clinic alongside electrophysiology.',
        sources: [ 'calm3Ehra', 'calm3Registry2023' ]
      },
      {
        name: 'Neurological and developmental features',
        text: 'Work up arrhythmia before attributing a seizure to epilepsy.',
        sources: [ 'calm3Registry2023', 'calm3Registry2019' ]
      }
    ]
  },
  closingNote: 'With an ICD or prior sympathetic denervation, keep the electrophysiology team’s follow-up and drug plan.',
  details: [
    {
      title: 'Severity',
      text: '2019 registry: breakthrough events in 56% of treated patients despite beta-blockers and other therapy. Adult outcomes are not described separately.',
      sources: [ 'calm3Registry2019', 'calm3Registry2023' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for long QT syndrome (2018), moderate for CPVT (2021); CALM3 scored limited for CPVT on the standard framework and the panel unanimously upgraded it. Definitive for LQTS with atypical features (presentation by age 5 years, de novo, marked bradycardia or AV block); role in typical adult LQTS not established. The CPVT panel judged the framework too conservative and concluded all three calmodulin genes cause CPVT, citing de novo p.Asp132Glu in CALM2 and CALM3.',
      sources: [ 'calm3ClinGen', 'calm3Adler', 'calm3Walsh' ]
    },
    {
      title: 'Variant location',
      text: 'Most variants alter a calcium-binding residue in EF-hands III and IV and are absent from population databases. EF-hand IV associates with LQTS; EF-hand III and the EF-hand I–II linker with CPVT. p.Asn98Ser has been seen with LQTS, CPVT, idiopathic ventricular fibrillation, and sudden death.',
      sources: [ 'calm3Registry2019', 'calm3Registry2023' ]
    },
    {
      title: 'Genetic testing guidance',
      text: 'Test CALM1–3 in every high-probability LQTS patient and CPVT proband; incidental findings are actionable secondary findings.',
      sources: [ 'calm3Wilde', 'calm3Ehra' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. No biallelic CALM3 condition is established, and this plan has not been studied for it. Refer to clinical genetics and inherited arrhythmia electrophysiology.',
    sources: [ 'calm3Registry2023', 'calm3Registry2019' ]
  },
  notes: [
    'Recommendation classes follow the 2022 ESC guideline on ventricular arrhythmias and sudden cardiac death, read from the open-access publisher PDF held in the University of Pavia repository; the LQTS, CPVT, pregnancy, and genetic testing recommendation tables were read directly. The ESC has no calmodulin-specific recommendations, so its LQTS and CPVT recommendations are applied by phenotype. The 2026 EHRA consensus on very rare arrhythmia syndromes was read in full, but its strength-of-evidence symbols did not extract, so none are quoted. GeneReviews CPVT (Napolitano et al., 2022) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check. The 2013 HRS/EHRA/APHRS consensus and the 2017 AHA/ACC/HRS guideline were not accessible and are not reflected.',
    'Every outcome figure comes from one registry of mostly symptomatic children and their relatives. Frequencies are at last follow-up, not lifetime or remaining risk at the patient’s age, and they overstate risk for an asymptomatic adult found by a screening panel. The pooled column mixes CALM1, CALM2, and CALM3 carriers; CALM3-specific values exist only for any cardiac event and major arrhythmic events.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'calm3Esc', 'calm3Ehra', 'calm3GeneReviewsCpvt', 'calm3Registry2023' ],
  sources: {
    calm3Registry2023: {
      title: 'Clinical presentation of calmodulin mutations: the International Calmodulinopathy Registry',
      label: 'Crotti et al. · Eur Heart J 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10499544/',
      type: 'International registry',
      note: 'Full text read. 140 carriers (35 CALM3): per-gene any-event and major-event rates, pooled phenotype, sudden death, structural, and neurological frequencies, de novo rate, possible germline mosaicism in 4 of 78 families (sought in only a minority of parents), febrile-illness events, and the authors’ recommendation of triple therapy for symptomatic patients.'
    },
    calm3Registry2019: {
      title: 'Calmodulin mutations and life-threatening cardiac arrhythmias: insights from the International Calmodulinopathy Registry',
      label: 'Crotti et al. · Eur Heart J 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6748747/',
      type: 'International registry',
      note: 'Accepted manuscript read (UCL repository). 74 carriers (15 CALM3): 10-year cumulative mortality 27% (survival to sudden death 73%), major events 50 of 74 (68%), late-onset peaked T wave 19 of 23 LQTS, LQTS QTc 594 ± 73 ms, onset ages, adrenergic triggers in 81%, therapy failures, mexiletine response, variant location and phenotype.'
    },
    calm3Esc: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC 2022 · Sections 5.1.4, 7.2.2, 7.2.6',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Recommendation Tables 2, 41, and 45: cascade testing of first-degree relatives (1, C); LQTS diagnosis at QTc ≥480 ms or with a pathogenic variant (1, C); avoid QT-prolonging drugs and correct electrolytes (1, C); beta-blockers with QT prolongation (1, B) and with a normal QTc (2a, B); ICD after cardiac arrest (1, B) and for symptoms on therapy (1, C); CPVT diagnosis (1, C), exercise restriction (1, C), beta-blockers (1, C; 2a, C for phenotype-negative carriers), flecainide (2a, C).'
    },
    calm3EscPregnancy: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias: pregnancy',
      label: 'ESC 2022 · Section 8.1, Table 47',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Continuation of beta-blockers during pregnancy and postpartum in women with LQTS or CPVT (1, C).'
    },
    calm3EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling for women with heart disease who are considering pregnancy and Pregnancy Heart Team involvement for modified WHO 2.0 class II–III and above. The beta-blocker continuation class rests on ESC 2022 (calm3EscPregnancy).'
    },
    calm3Ehra: {
      title: 'Diagnosis and management of very rare primary arrhythmia syndromes in children and adults: an EHRA clinical consensus statement',
      label: 'Sarquella-Brugada et al. · Europace 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13522997/',
      type: 'European expert consensus',
      note: 'Full text read; strength symbols not extracted. Calmodulinopathy advice: test CALM1–3 in LQTS and CPVT probands; maximal beta-blocker without LV dysfunction; triple therapy in high-risk patients; ICD after arrest or arrhythmic syncope despite therapy; ICD in asymptomatic electrical instability unknown. Rare CPVT: twice-yearly exercise testing.'
    },
    calm3Wilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'CALM1–3 among definitive LQTS genes to test in high-probability LQTS; CALM1–3 in the CPVT panel; variant-specific testing of relatives and predictive testing of children from birth (expert opinion); a VUS should not drive cascade testing.'
    },
    calm3GeneReviewsCpvt: {
      title: 'Catecholaminergic polymorphic ventricular tachycardia',
      label: 'GeneReviews · Napolitano et al. 2022',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1289/',
      type: 'Clinical reference · Revision June 2022',
      note: 'Summary read through Europe PMC (PMID 20301466). Beta-blockers for carriers with a negative exercise test; cardiology follow-up every 6–12 months; exercise limits set by exercise testing; CALM3 CPVT inherited dominantly with a 50% risk to each child; prenatal and preimplantation testing available.'
    },
    calm3ClinGen: {
      title: 'CALM3 gene-disease validity curations',
      label: 'ClinGen · CALM3',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:1449',
      type: 'Curated gene resource',
      note: 'Downloaded October 2026: definitive for long QT syndrome (LQTS expert panel, 2018); moderate for CPVT (CPVT expert panel, 2021).'
    },
    calm3Adler: {
      title: 'An international, multicentered, evidence-based reappraisal of genes reported to cause congenital long QT syndrome',
      label: 'Adler et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7017940/',
      type: 'Gene curation study',
      note: 'CALM1–3 definitive for LQTS with atypical features (presentation by age 5 years, de novo variants, bradycardia or AV block); role in typical adult LQTS not established.'
    },
    calm3Walsh: {
      title: 'Evaluation of gene validity for CPVT and short QT syndrome in sudden arrhythmic death',
      label: 'Walsh et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9009401/',
      type: 'Gene curation study',
      note: 'CALM3 scored limited for CPVT and was upgraded to moderate by unanimous panel decision; the panel judged the framework too conservative and concluded all three calmodulin genes cause CPVT, citing p.Asp132Glu in CALM2 and CALM3.'
    }
  }
};
