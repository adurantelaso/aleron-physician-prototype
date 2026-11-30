// CALM1 record for the Aleron 163-gene reference. Heterozygous page.
// One plan for women and men; pregnancy is a trigger within the plan.
export default {
  symbol: 'CALM1',
  meta: {
    full: 'Calmodulin 1',
    sub: 'Calmodulinopathy',
    tags: 'Arrhythmia Calmodulinopathy Long QT syndrome LQTS CPVT Catecholaminergic polymorphic ventricular tachycardia Idiopathic ventricular fibrillation Sudden cardiac death Calmodulin Neurodevelopmental'
  },
  genotype: 'Heterozygous',
  summary: 'Calmodulinopathy: severe early-onset long QT syndrome, CPVT, or idiopathic ventricular fibrillation, with life-threatening arrhythmias usually in childhood. Most variants are de novo; milder familial cases, including asymptomatic adults, occur.',
  table: {
    caption: 'Arrhythmic and associated risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'calm1', label: 'Frequency, CALM1 carriers (%)' },
      { key: 'allcalm', label: 'Frequency, all CALM1–3 carriers (%)' }
    ],
    rows: [
      {
        id: 'any-event',
        name: 'Any cardiac event',
        women: { calm1: '88%', allcalm: '74%' },
        men: { calm1: '88%', allcalm: '74%' }
      },
      {
        id: 'mae',
        name: 'Major arrhythmic event',
        women: { calm1: '65%', allcalm: '55%' },
        men: { calm1: '65%', allcalm: '55%' }
      },
      {
        id: 'scd',
        name: 'Sudden cardiac death',
        women: { calm1: 'Not established', allcalm: '19%' },
        men: { calm1: 'Not established', allcalm: '19%' }
      },
      {
        id: 'lqts',
        name: 'Long QT syndrome phenotype',
        women: { calm1: 'Not established', allcalm: '53%' },
        men: { calm1: 'Not established', allcalm: '53%' }
      },
      {
        id: 'cpvt',
        name: 'CPVT phenotype',
        women: { calm1: 'Not established', allcalm: '26%' },
        men: { calm1: 'Not established', allcalm: '26%' }
      },
      {
        id: 'ivf',
        name: 'Idiopathic ventricular fibrillation phenotype',
        women: { calm1: 'Not established', allcalm: '5%' },
        men: { calm1: 'Not established', allcalm: '5%' }
      },
      {
        id: 'structural',
        name: 'Cardiomyopathy or congenital heart defect',
        women: { calm1: 'Not established', allcalm: '30%' },
        men: { calm1: 'Not established', allcalm: '30%' }
      },
      {
        id: 'neuro',
        name: 'Primary neurodevelopmental or neurological features',
        women: { calm1: 'Not established', allcalm: '18%' },
        men: { calm1: 'Not established', allcalm: '18%' }
      }
    ],
    note: 'International Calmodulinopathy Registry, 2023: 52 CALM1 and 140 CALM1–3 carriers, median age 10.8 years, mostly children ascertained after arrhythmia; frequencies to last follow-up; sexes pooled. Not established means not reported by gene, not zero risk.'
  },
  riskDetails: {
    notes: [
      'Mostly children ascertained after severe arrhythmia (69% index cases); from the first 74 to the next 66 patients, any event fell from 85% to 61% and sudden death from 27% to 9%. No genotype-first data, so no lifetime risk or penetrance for a screen-detected adult.',
      'Events did not differ by sex.'
    ],
    sections: [
      {
        title: 'Any cardiac event',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Arrhythmic syncope, aborted arrest, sudden death, or appropriate defibrillator shock. CALM1: 46 of 52 (88%, 95% CI 77–96%), against CALM2 70% and CALM3 57%. CALM1–3: 103 of 140 (74%); half by age 5.8 years (95% CI 4.2–7.5 years); median first event at 4 years (IQR 1.6–8 years). 78% adrenergic; 6 of 23 arrests or sudden deaths before age 2.5 years occurred at rest or asleep; some during febrile illness. 35 alive and asymptomatic at median 12 years (IQR 3–35 years).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Arrhythmic syncope, aborted arrest, sudden death, or appropriate defibrillator shock. CALM1: 46 of 52 (88%, 95% CI 77–96%), against CALM2 70% and CALM3 57%. CALM1–3: 103 of 140 (74%); half by age 5.8 years (95% CI 4.2–7.5 years); median first event at 4 years (IQR 1.6–8 years). 78% adrenergic; 6 of 23 arrests or sudden deaths before age 2.5 years occurred at rest or asleep; some during febrile illness. 35 alive and asymptomatic at median 12 years (IQR 3–35 years).'
          }
        ],
        sources: [ 'calm1Crotti2023' ]
      },
      {
        title: 'Major arrhythmic event',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Aborted arrest, sudden death, or appropriate defibrillator shock. CALM1: 34 of 52 (65%, 95% CI 51–78%). CALM1–3: 77 of 140 (55%); median event-free survival 10 years (95% CI 6.7–13.3 years).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Aborted arrest, sudden death, or appropriate defibrillator shock. CALM1: 34 of 52 (65%, 95% CI 51–78%). CALM1–3: 77 of 140 (55%); median event-free survival 10 years (95% CI 6.7–13.3 years).'
          }
        ],
        sources: [ 'calm1Crotti2023' ]
      },
      {
        title: 'Sudden cardiac death',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: CALM1–3: 26 of 140 (19%), all before age 16 years, mean 5.5 years. 2019 registry (74 patients, 36 CALM1): 10-year cumulative mortality 27%. None who died suddenly were on full-dose beta-blocker plus sodium-channel blocker plus sympathetic denervation.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: CALM1–3: 26 of 140 (19%), all before age 16 years, mean 5.5 years. 2019 registry (74 patients, 36 CALM1): 10-year cumulative mortality 27%. None who died suddenly were on full-dose beta-blocker plus sodium-channel blocker plus sympathetic denervation.'
          }
        ],
        sources: [ 'calm1Crotti2023', 'calm1Crotti2019' ]
      },
      {
        title: 'Long QT syndrome phenotype',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: CALM1–3: 74 of 140 (53%). QTc 560 ± 79 ms (579 ms index cases, 488 ms relatives). Any event 64% (median age 2 years), major event 49%, sudden death 15%. 46% presented perinatally, often with 2:1 atrioventricular block or T-wave alternans.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: CALM1–3: 74 of 140 (53%). QTc 560 ± 79 ms (579 ms index cases, 488 ms relatives). Any event 64% (median age 2 years), major event 49%, sudden death 15%. 46% presented perinatally, often with 2:1 atrioventricular block or T-wave alternans.'
          }
        ],
        sources: [ 'calm1Crotti2023' ]
      },
      {
        title: 'CPVT phenotype',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: CALM1–3: 36 of 140 (26%), QTc 421 ± 33 ms. Any event 33 of 36 (92%), median first at 5 years; major event 20 of 36 (56%) between ages 3 and 17 years, 4 of them sudden deaths. All adrenergic, 77% during exercise. Another 10 (7%) had overlapping long QT and CPVT features.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: CALM1–3: 36 of 140 (26%), QTc 421 ± 33 ms. Any event 33 of 36 (92%), median first at 5 years; major event 20 of 36 (56%) between ages 3 and 17 years, 4 of them sudden deaths. All adrenergic, 77% during exercise. Another 10 (7%) had overlapping long QT and CPVT features.'
          }
        ],
        sources: [ 'calm1Crotti2023' ]
      },
      {
        title: 'Idiopathic ventricular fibrillation phenotype',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: CALM1–3: 7 of 140 (5%), six from one family (CALM1 p.Phe90Leu or CALM2 p.Asn98Ser); normal QTc, exercise test, Holter, and imaging. Arrest or sudden death at median 10 years (range 4.6–16 years); two carrier relatives were asymptomatic adults.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: CALM1–3: 7 of 140 (5%), six from one family (CALM1 p.Phe90Leu or CALM2 p.Asn98Ser); normal QTc, exercise test, Holter, and imaging. Arrest or sudden death at median 10 years (range 4.6–16 years); two carrier relatives were asymptomatic adults.'
          }
        ],
        sources: [ 'calm1Crotti2023' ]
      },
      {
        title: 'Cardiomyopathy or congenital heart defect',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: CALM1–3: 40 of 135 assessed (30%). Cardiomyopathy 28 of 135 (21%): left ventricular noncompaction in 12 (4 with left ventricular dysfunction or heart failure), hypertrophic 4, dilated with reduced ejection fraction 2; left ventricular dysfunction in 7 of the 28. Congenital heart defects 20 (15%). Two infants died of heart failure.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: CALM1–3: 40 of 135 assessed (30%). Cardiomyopathy 28 of 135 (21%): left ventricular noncompaction in 12 (4 with left ventricular dysfunction or heart failure), hypertrophic 4, dilated with reduced ejection fraction 2; left ventricular dysfunction in 7 of the 28. Congenital heart defects 20 (15%). Two infants died of heart failure.'
          }
        ],
        sources: [ 'calm1Crotti2023', 'calm1Ehra2026' ]
      },
      {
        title: 'Primary neurodevelopmental or neurological features',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: CALM1–3: 20 of 111 assessed (18%), not from cardiac arrest: autism spectrum disorder, ADHD, seizures, intellectual disability. 15 more had post-anoxic injury. CALM1 in 9 of 20 listed cases.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: CALM1–3: 20 of 111 assessed (18%), not from cardiac arrest: autism spectrum disorder, ADHD, seizures, intellectual disability. 15 more had post-anoxic injury. CALM1 in 9 of 20 listed cases.'
          }
        ],
        sources: [ 'calm1Crotti2023' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant and order baseline tests here; electrophysiology sets treatment.',
      summary: 'Electrophysiology decides beta-blocker, sodium-channel blocker, denervation, and defibrillator.',
      steps: [
        {
          title: 'Confirm the variant and origin',
          decision: 'The CALM1 spectrum is widening; penetrance is incomplete.',
          actions: [
            [
              'Any CALM1 result',
              'Ask clinical genetics to confirm the classification. Pathogenic variants are missense, 84% in exons 5 and 6 (EF-hands III and IV); review a variant elsewhere. Do not dismiss a variant because the carrier is asymptomatic.',
              [ 'calm1Crotti2023', 'acmg' ]
            ],
            [
              'Parent or relative of an affected child',
              'May be mosaic: parental germline mosaicism found in 4 of 78 families with parental testing (5%); it was sought in only a minority, so the true rate may be higher. An asymptomatic carrier can have a severely affected child.',
              [ 'calm1Crotti2023', 'calm1Crotti2019' ]
            ]
          ]
        },
        {
          title: 'Order baseline tests, set cautions',
          decision: 'The resting ECG may show long QT, CPVT, or neither.',
          actions: [
            [
              'At result',
              '12-lead ECG with manual QTc, 24-hour Holter, symptom-limited exercise test, and echocardiogram for cardiomyopathy and congenital defects; send results to electrophysiology.',
              [ 'calm1Ehra2026', 'calm1Crotti2023', 'calm1Actionability' ]
            ],
            [
              'Every prescription',
              'Avoid QT-prolonging drugs (www.crediblemeds.org); avoid and correct low potassium and magnesium (ESC class 1). Flag the diagnosis for every prescriber and emergency team.',
              [ 'calm1EscLqts' ]
            ],
            [
              'First visit',
              'Events are mostly adrenergic. ESC for CPVT: avoid competitive sport, strenuous exercise, and highly stressful environments (class 1); electrophysiology sets the activity plan.',
              [ 'calm1Esc', 'calm1Crotti2023' ]
            ],
            [
              'Seizures, developmental delay, or learning difficulty',
              'Refer to neurology; neurological features occur, and seizures can be arrhythmic.',
              [ 'calm1Crotti2023', 'calm1Ehra2026' ]
            ]
          ]
        },
        {
          title: 'Refer to electrophysiology',
          decision: 'No trial data; check adherence at every visit.',
          actions: [
            [
              'Electrophysiology, at result',
              'Maximal tolerated nonselective beta-blocker (nadolol or propranolol) without left ventricular dysfunction (EHRA 2026). ESC: class 1 with QT prolongation or clinical CPVT; class 2a with normal QTc or no CPVT phenotype.',
              [ 'calm1Ehra2026', 'calm1EscLqts', 'calm1Esc' ]
            ],
            [
              'High risk, persistent arrhythmia, or electrical instability',
              'Consider triple therapy: beta-blocker, left cardiac sympathetic denervation, and a sodium-channel blocker (flecainide for a CPVT-like picture, mexiletine for long QT).',
              [ 'calm1Ehra2026', 'calm1Crotti2023' ]
            ],
            [
              'Defibrillator',
              'Advised after arrhythmic syncope despite optimal therapy or after cardiac arrest. Benefit unknown in an asymptomatic patient with 2:1 block, T-wave alternans, or very long QTc; decide together.',
              [ 'calm1Ehra2026' ]
            ],
            [
              'Follow-up',
              'Regular electrophysiology review with ECG and exercise testing, about twice a year for rare CPVT forms.',
              [ 'calm1Ehra2026', 'calm1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Act on events, pregnancy, relatives',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Syncope, seizure-like episode, or palpitations with exertion or emotion',
              'Urgent electrophysiology review.',
              [ 'calm1Ehra2026', 'calm1Esc' ]
            ],
            [
              'Left ventricular dysfunction',
              'Refer to heart failure cardiology with electrophysiology; the beta-blocker advice assumes normal function, and fatal heart failure has occurred.',
              [ 'calm1Ehra2026', 'calm1Crotti2023' ]
            ],
            [
              'Pregnancy planned or under way',
              'Continue the beta-blocker through pregnancy and postpartum (class 1). Before conception, refer for pre-pregnancy counseling with cardiology and maternal-fetal medicine, with the Pregnancy Heart Team for moderate or higher risk (modified WHO 2.0 class II–III and above; ESC 2025 pregnancy guideline), and genetic counseling: 50% transmission; prenatal and preimplantation testing available.',
              [ 'calm1EscPregnancy', 'calm1EscPregnancy2025', 'calm1GeneReviews' ]
            ],
            [
              'Clinical genetics, for relatives',
              'Test both parents: 82% de novo and 17% familial; parental mosaicism occurs. Test a carrier’s children from birth and refer newborns to a pediatric inherited arrhythmia center. Offer familial variant testing to full siblings even when both parents test negative in blood, because germline mosaicism was sought in few parents and can be missed; refer siblings born later as newborns.',
              [ 'calm1Crotti2023', 'calm1Wilde', 'calm1Ehra2026' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant and order baseline tests here; electrophysiology sets treatment.',
      summary: 'Electrophysiology decides beta-blocker, sodium-channel blocker, denervation, and defibrillator.',
      steps: [
        {
          title: 'Confirm the variant and origin',
          decision: 'The CALM1 spectrum is widening; penetrance is incomplete.',
          actions: [
            [
              'Any CALM1 result',
              'Ask clinical genetics to confirm the classification. Pathogenic variants are missense, 84% in exons 5 and 6 (EF-hands III and IV); review a variant elsewhere. Do not dismiss a variant because the carrier is asymptomatic.',
              [ 'calm1Crotti2023', 'acmg' ]
            ],
            [
              'Parent or relative of an affected child',
              'May be mosaic: parental germline mosaicism found in 4 of 78 families with parental testing (5%); it was sought in only a minority, so the true rate may be higher. An asymptomatic carrier can have a severely affected child.',
              [ 'calm1Crotti2023', 'calm1Crotti2019' ]
            ]
          ]
        },
        {
          title: 'Order baseline tests, set cautions',
          decision: 'The resting ECG may show long QT, CPVT, or neither.',
          actions: [
            [
              'At result',
              '12-lead ECG with manual QTc, 24-hour Holter, symptom-limited exercise test, and echocardiogram for cardiomyopathy and congenital defects; send results to electrophysiology.',
              [ 'calm1Ehra2026', 'calm1Crotti2023', 'calm1Actionability' ]
            ],
            [
              'Every prescription',
              'Avoid QT-prolonging drugs (www.crediblemeds.org); avoid and correct low potassium and magnesium (ESC class 1). Flag the diagnosis for every prescriber and emergency team.',
              [ 'calm1EscLqts' ]
            ],
            [
              'First visit',
              'Events are mostly adrenergic. ESC for CPVT: avoid competitive sport, strenuous exercise, and highly stressful environments (class 1); electrophysiology sets the activity plan.',
              [ 'calm1Esc', 'calm1Crotti2023' ]
            ],
            [
              'Seizures, developmental delay, or learning difficulty',
              'Refer to neurology; neurological features occur, and seizures can be arrhythmic.',
              [ 'calm1Crotti2023', 'calm1Ehra2026' ]
            ]
          ]
        },
        {
          title: 'Refer to electrophysiology',
          decision: 'No trial data; check adherence at every visit.',
          actions: [
            [
              'Electrophysiology, at result',
              'Maximal tolerated nonselective beta-blocker (nadolol or propranolol) without left ventricular dysfunction (EHRA 2026). ESC: class 1 with QT prolongation or clinical CPVT; class 2a with normal QTc or no CPVT phenotype.',
              [ 'calm1Ehra2026', 'calm1EscLqts', 'calm1Esc' ]
            ],
            [
              'High risk, persistent arrhythmia, or electrical instability',
              'Consider triple therapy: beta-blocker, left cardiac sympathetic denervation, and a sodium-channel blocker (flecainide for a CPVT-like picture, mexiletine for long QT).',
              [ 'calm1Ehra2026', 'calm1Crotti2023' ]
            ],
            [
              'Defibrillator',
              'Advised after arrhythmic syncope despite optimal therapy or after cardiac arrest. Benefit unknown in an asymptomatic patient with 2:1 block, T-wave alternans, or very long QTc; decide together.',
              [ 'calm1Ehra2026' ]
            ],
            [
              'Follow-up',
              'Regular electrophysiology review with ECG and exercise testing, about twice a year for rare CPVT forms.',
              [ 'calm1Ehra2026', 'calm1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Act on events, pregnancy, relatives',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Syncope, seizure-like episode, or palpitations with exertion or emotion',
              'Urgent electrophysiology review.',
              [ 'calm1Ehra2026', 'calm1Esc' ]
            ],
            [
              'Left ventricular dysfunction',
              'Refer to heart failure cardiology with electrophysiology; the beta-blocker advice assumes normal function, and fatal heart failure has occurred.',
              [ 'calm1Ehra2026', 'calm1Crotti2023' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Genetic counseling: 50% transmission; prenatal and preimplantation testing available.',
              [ 'calm1GeneReviews' ]
            ],
            [
              'Clinical genetics, for relatives',
              'Test both parents: 82% de novo and 17% familial; parental mosaicism occurs. Test a carrier’s children from birth and refer newborns to a pediatric inherited arrhythmia center. Offer familial variant testing to full siblings even when both parents test negative in blood, because germline mosaicism was sought in few parents and can be missed; refer siblings born later as newborns.',
              [ 'calm1Crotti2023', 'calm1Wilde', 'calm1Ehra2026' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'After a defibrillator or sympathetic denervation, continue the beta-blocker; neither replaces drug therapy.',
  details: [
    {
      title: 'Severity',
      text: '2019 registry: 86.5% symptomatic; recurrent events despite treatment were common. Broader testing found milder cases, but early sudden deaths still occur.',
      sources: [ 'calm1Crotti2019', 'calm1Crotti2023' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for autosomal dominant long QT syndrome (2018), moderate for CPVT (2021); CPVT actionability moderate in adults, strong in children. Test CALM genes in every long QT and CPVT proband; reportable as secondary findings.',
      sources: [ 'calm1ClinGen', 'calm1Actionability', 'calm1Walsh', 'calm1Adler', 'calm1Ehra2026' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. No biallelic CALM1 condition is described; all reported calmodulinopathy is heterozygous, and this plan is not validated for it. Refer to clinical genetics and an inherited arrhythmia center, and apply at least the evaluation above.',
    sources: [ 'calm1Crotti2023', 'calm1ClinGen' ]
  },
  notes: [
    'Calmodulinopathy-specific advice follows the 2026 EHRA consensus on very rare arrhythmia syndromes, read in full; its strength-of-evidence ratings are symbols that did not extract, so none are quoted. Recommendation classes are from the 2022 ESC guideline on ventricular arrhythmias, read from the publisher PDF; its long QT and CPVT recommendations are not CALM1-specific, and the guideline notes it is unclear whether CALM disease is a distinct entity. GeneReviews CPVT was read as its published summary through Europe PMC; the NCBI full text was behind a bot check.',
    'Registry figures describe mostly children ascertained after severe events and are frequencies to last follow-up, not age-specific or remaining risk for an adult found by a screening panel.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'calm1Ehra2026', 'calm1Esc', 'calm1GeneReviews', 'calm1Crotti2023' ],
  sources: {
    calm1Crotti2023: {
      title: 'Clinical presentation of calmodulin mutations: the International Calmodulinopathy Registry',
      label: 'Crotti et al. · Eur Heart J 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10499544/',
      type: 'International registry',
      note: 'Full text read. 140 CALM1–3 carriers: event frequencies by gene (CALM1 88% any event, 65% major), phenotype breakdown, sudden death 19%, structural disease 30%, primary neurological features, de novo 82%, possible germline mosaicism in 4 of 78 families (5%, sought in only a minority of parents), familial 17%, falling severity between cohorts, therapy at the time of sudden deaths.'
    },
    calm1Crotti2019: {
      title: 'Calmodulin mutations and life-threatening cardiac arrhythmias: insights from the International Calmodulinopathy Registry',
      label: 'Crotti et al. · Eur Heart J 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6748747/',
      type: 'International registry',
      note: 'Full text read. 74 carriers (36 CALM1): 86.5% symptomatic, 10-year cumulative mortality 27%, LQTS QTc 594 ± 73 ms with median onset 1.5 years, CPVT median onset 6.0 years, de novo in most screened families with occasional parental germline mosaicism.'
    },
    calm1ClinGen: {
      title: 'CALM1 gene curation summary',
      label: 'ClinGen · CALM1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:1442',
      type: 'Curated gene resource',
      note: 'Definitive for autosomal dominant long QT syndrome (LQTS GCEP, September 2018); moderate for autosomal dominant CPVT (CPVT GCEP, June 2021); CPVT actionability moderate in adults and strong in children.'
    },
    calm1Actionability: {
      title: 'Catecholaminergic polymorphic ventricular tachycardia: adult actionability summary report',
      label: 'ClinGen Actionability · AC042',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC042',
      type: 'Curated actionability report · Literature search March 2021',
      note: 'CALM1 moderate actionability because of concerns about gene-disease validity and extrapolating penetrance and effectiveness; CALM variants give earlier onset, QT prolongation, and high risk of arrest; baseline ECG, Holter, exercise test, echocardiogram, genetics consultation.'
    },
    calm1Walsh: {
      title: 'Evaluation of gene validity for CPVT and short QT syndrome in sudden arrhythmic death',
      label: 'Walsh et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9009401/',
      type: 'ClinGen gene curation study',
      note: 'Full text read. CALM1–3 have valid evidence for autosomal dominant CPVT and belong on CPVT panels.'
    },
    calm1Adler: {
      title: 'An international, multicentered, evidence-based reappraisal of genes reported to cause congenital long QT syndrome',
      label: 'Adler et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7017940/',
      type: 'ClinGen gene curation study',
      note: 'Abstract read. CALM1–3 have strong or definitive evidence for LQTS with atypical features, including neonatal atrioventricular block.'
    },
    calm1Ehra2026: {
      title: 'Diagnosis and management of very rare primary arrhythmia syndromes in children and adults: a Clinical Consensus Statement of the European Heart Rhythm Association of the ESC',
      label: 'Sarquella-Brugada et al. · Europace 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13522997/',
      type: 'European clinical consensus statement',
      note: 'Full text read; strength-of-evidence symbols not extracted. Calmodulinopathy: test CALM1–3 in LQTS and CPVT probands and report as secondary findings; maximal nadolol or propranolol without LV dysfunction; triple therapy with LCSD and a sodium-channel blocker in high risk; ICD after arrhythmic syncope on therapy or cardiac arrest, unknown in asymptomatic electrical instability; cardiomyopathy and neurological features; newborn referral of children in affected families.'
    },
    calm1Esc: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: catecholaminergic polymorphic ventricular tachycardia',
      label: 'ESC 2022 · Section 7.2.6, Table 45',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Publisher PDF read. CALM1–3 variants found in atypical catecholaminergic arrhythmia; unclear whether a distinct entity. CPVT: avoid competitive sport, strenuous exercise, and stressful environments (1, C); nonselective beta-blocker (1, C) and for genotype-positive patients without phenotype (2a, C).'
    },
    calm1EscLqts: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: long QT syndrome',
      label: 'ESC 2022 · Section 7.2.2, Table 41',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Classes read; levels not reliably extracted from the two-column table. Avoid QT-prolonging drugs and avoid and correct electrolyte abnormalities (class 1); LQTS diagnosed with a pathogenic variant irrespective of QT (class 1); nonselective beta-blocker with documented QT prolongation (class 1) and to be considered with a pathogenic variant and normal QTc (class 2a).'
    },
    calm1EscPregnancy: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: pregnancy',
      label: 'ESC 2022 · Section 8.1, Table 47',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Continuation of beta-blockers during pregnancy and postpartum is recommended in LQTS and CPVT (class 1).'
    },
    calm1EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling for women with heart disease who are considering pregnancy and Pregnancy Heart Team involvement for modified WHO 2.0 class II–III and above. The beta-blocker continuation class rests on ESC 2022 (calm1EscPregnancy).'
    },
    calm1GeneReviews: {
      title: 'Catecholaminergic polymorphic ventricular tachycardia',
      label: 'GeneReviews · Napolitano et al.',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1289/',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC (PMID 20301466); full text not accessed. CALM1 CPVT is autosomal dominant with 50% transmission; prenatal and preimplantation testing; cardiology follow-up every 6–12 months.'
    },
    calm1Wilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Full text read. CALM1–3 definitive for LQTS and listed among CPVT genes; CALM-mediated CPVT at increased risk; life-threatening arrhythmia in 78% of CALM-LQTS; variant-specific testing of relatives and predictive testing of children from birth.'
    }
  }
};
