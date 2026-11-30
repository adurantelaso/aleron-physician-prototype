// EMD record for the Aleron genetic reference (Invitae test 16001). X-linked page:
// hemizygous men and heterozygous women have separate risk columns and plans.
export default {
  symbol: 'EMD',
  meta: {
    full: 'Emerin',
    sub: 'Emery-Dreifuss muscular dystrophy',
    tags: 'Emery-Dreifuss EDMD1 X-linked contractures conduction disease AV block atrial standstill atrial fibrillation sudden death pacemaker ICD stroke carrier women'
  },
  genotype: 'X-linked · Hemizygous men, heterozygous women',
  summary: 'EMD variants cause X-linked Emery-Dreifuss muscular dystrophy in men: early contractures, slow humeroperoneal weakness, and heart disease from atrial arrhythmia and AV block to ventricular arrhythmia, heart failure, and sudden death. Carrier women rarely have muscle findings, but many develop atrial arrhythmia or conduction disease after about age 50 years.',
  table: {
    caption: 'Cardiac and muscle risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Frequency by end of follow-up (%)' },
      { key: 'onset', label: 'Median age at onset (years)' }
    ],
    rows: [
      {
        id: 'any-cardiac',
        name: 'Any cardiac disease',
        women: { freq: '43%', onset: '58.6 years' },
        men: { freq: '92%', onset: '30.5 years' }
      },
      {
        id: 'af',
        name: 'Atrial fibrillation or flutter',
        women: { freq: '24%', onset: 'Not available' },
        men: { freq: '50%', onset: 'Not available' }
      },
      {
        id: 'conduction',
        name: 'Conduction disease needing pacing',
        women: { freq: '10%', onset: 'Not available' },
        men: { freq: '53%', onset: 'Not available' }
      },
      {
        id: 'lvsd',
        name: 'Left ventricular systolic dysfunction',
        women: { freq: '14%', onset: 'Not available' },
        men: { freq: '47%', onset: 'Not available' }
      },
      {
        id: 'mva',
        name: 'Malignant ventricular arrhythmia',
        women: { freq: '0% (0 of 21)', onset: 'Not established' },
        men: { freq: '24%', onset: '41.1 years' }
      },
      {
        id: 'eshf',
        name: 'End-stage heart failure',
        women: { freq: '0% (0 of 21)', onset: 'Not established' },
        men: { freq: '13%', onset: 'Not available' }
      },
      {
        id: 'stroke',
        name: 'Stroke',
        women: { freq: '10%', onset: 'Not available' },
        men: { freq: '8%', onset: 'Not available' }
      },
      {
        id: 'neuromuscular',
        name: 'Contractures or muscle weakness',
        women: { freq: '0% (0 of 21)', onset: 'Not established' },
        men: { freq: '74%', onset: 'Not available' }
      }
    ],
    note: '38 men (mean age 33 years, 68% probands) and 21 women relatives (mean age 43 years) from cardiomyopathy centers, median follow-up 65 months.'
  },
  riskDetails: {
    notes: [
      'Men were mostly referred probands; women were all relatives, and with 21 women one event moves a percentage 5–10 points. Malignant ventricular arrhythmia: sudden or aborted sudden death, appropriate ICD therapy, or sustained VT. End-stage heart failure: assist device, transplant, or heart failure death.'
    ],
    sections: [
      {
        title: 'Any cardiac disease',
        rows: [
          {
            label: 'Women',
            text: '9 of 21 (43%): early atrial arrhythmia, conduction disease, nonsustained VT, frequent ectopy, or LV systolic dysfunction, at median 58.6 years (IQR 53.2–60.4); 3 at first evaluation. Cross-sectional study of 30 carriers: 5 of 30 (17%) had first- or second-degree AV block or atrial fibrillation, all 5 among the 10 aged 50 years or older and none younger.'
          },
          {
            label: 'Men',
            text: '35 of 38 (92%) by end of follow-up, 33 (87%) at first evaluation; median age 30.5 years (IQR 19.5–34.4). First feature: atrial arrhythmia 45%, conduction disease 37%, heart failure 16%, nonsustained VT 13%. Italian cohort of 38 men selected for muscle findings: heart involvement in 76% at mean 24.2 years; 16% presented with cardiac symptoms.'
          }
        ],
        sources: [ 'emdCannie', 'emdViggiano', 'emdElkoush' ]
      },
      {
        title: 'Atrial fibrillation or flutter',
        rows: [
          {
            label: 'Women',
            text: '5 of 21 (24%), all after age 55 years; one more had atrial tachycardia in her sixth decade.'
          },
          {
            label: 'Men',
            text: '19 of 38 (50%); 42% at first evaluation, when only 45% were in sinus rhythm.'
          }
        ],
        sources: [ 'emdCannie' ]
      },
      {
        title: 'Conduction disease needing pacing',
        rows: [
          {
            label: 'Women',
            text: '2 of 21 (10%): AV block in her seventh decade, and sinus node disease. Defined as Mobitz II or complete AV block, or sinus node disease including atrial standstill, requiring a device.'
          },
          {
            label: 'Men',
            text: '20 of 38 (53%); 42% had conduction disease and 45% a device at first evaluation. First feature in 14: sinus node disease 6, high-degree AV block 4, both 6. Devices by end of follow-up: 79% (9 pacemakers, 21 ICDs). Onset earlier than in male LMNA carriers.'
          }
        ],
        sources: [ 'emdCannie' ]
      },
      {
        title: 'Left ventricular systolic dysfunction',
        rows: [
          {
            label: 'Women',
            text: '3 of 21 (14%), LVEF below 50%: seventh decade; first found in pregnancy in the fourth decade; on screening in the sixth decade.'
          },
          {
            label: 'Men',
            text: '18 of 38 (47%), two asymptomatic on screening. Lower LVEF and larger LV diameter predicted malignant ventricular arrhythmia (univariable HR 1.08 per 1% fall in LVEF, 95% CI 1.06–1.11).'
          }
        ],
        sources: [ 'emdCannie' ]
      },
      {
        title: 'Malignant ventricular arrhythmia',
        rows: [
          { label: 'Women', text: 'None of 21; 3 had nonsustained VT and 2 received ICDs.' },
          {
            label: 'Men',
            text: '9 of 38 (24%) over median 65 months, at median 41.1 years (IQR 37.4–62.1). With baseline cardiac disease: 4.8 per 100 person-years, against 6.6 in male LMNA carriers (P = .49). One man with a pacemaker died suddenly of VT with LVEF 43%.'
          }
        ],
        sources: [ 'emdCannie' ]
      },
      {
        title: 'End-stage heart failure',
        rows: [
          { label: 'Women', text: 'None of 21.' },
          {
            label: 'Men',
            text: '5 of 38 (13%): 3 transplants, 1 assist device, 1 heart failure death; 2.4 per 100 person-years with baseline cardiac disease, against 5.9 in male LMNA carriers (P = .09).'
          }
        ],
        sources: [ 'emdCannie' ]
      },
      {
        title: 'Stroke',
        rows: [
          {
            label: 'Women',
            text: '2 of 21 (10%), ischemic, at 59 and 63 years; only one had documented atrial fibrillation.'
          },
          {
            label: 'Men',
            text: '3 of 38 (8%). Older series: 4 of 11 EDMD patients with atrial arrhythmia had thromboembolism without anticoagulation.'
          }
        ],
        sources: [ 'emdCannie', 'emdClinGenAct' ]
      },
      {
        title: 'Contractures or muscle weakness',
        rows: [
          {
            label: 'Women',
            text: 'None of 21. Progressive dystrophy in carrier women is rare; a full EDMD phenotype is exceedingly rare.'
          },
          {
            label: 'Men',
            text: '28 of 38 (74%) at first evaluation, cardiology-referred. Elbow, ankle, and neck contractures usually appear in the first two decades, before weakness; loss of walking is rare (3 of 38, 7.9%, after 35–49 years of disease, Italian cohort).'
          }
        ],
        sources: [ 'emdCannie', 'emdGeneReviews', 'emdClinGenAct', 'emdElkoush' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate rhythm screening here; refer rhythm and heart muscle findings to cardiology.',
      summary: 'Watch closely from about age 50 years; each son has a 50% chance of being affected.',
      steps: [
        {
          title: 'Start cardiac screening',
          decision: 'No guideline interval for carrier women; agree the repeat interval with cardiology.',
          actions: [
            [
              'At result',
              'ECG, 24-hour Holter, and echocardiogram (HRS screening tests for untested first-degree relatives).',
              [ 'emdClinGenAct', 'emdGeneReviews', 'emdHrs2022' ]
            ],
            [
              'Normal baseline',
              'Repeat ECG and Holter at the agreed interval, more closely from about age 50 years: median onset 58.6 years in one cohort, none affected under 50 years in another.',
              [ 'emdCannie', 'emdViggiano' ]
            ],
            [
              'Palpitations, presyncope, syncope, or falling exercise tolerance',
              'ECG and Holter now. If symptoms persist with normal tests, cardiology can consider an implantable cardiac monitor (HRS: reasonable in EDMD).',
              [ 'emdHrs2022' ]
            ]
          ]
        },
        {
          title: 'Refer findings to cardiology',
          decision: 'Carrier-specific evidence is thin; devices and anticoagulation are decided case by case.',
          actions: [
            [
              'AV block of any degree, sinus node disease, or atrial standstill',
              'Refer to electrophysiology. In EDMD, HRS recommends an ICD with pacing rather than a pacemaker alone at second- or third-degree AV block, PR 230 ms or longer, or HV 70 ms or longer; carrier women are not addressed.',
              [ 'emdHrs2022', 'emdCannie' ]
            ],
            [
              'Atrial fibrillation, flutter, or atrial standstill',
              'Refer about oral anticoagulation; HRS recommends it in EDMD regardless of CHA2DS2-VASc score, weighing bleeding risk.',
              [ 'emdHrs2022', 'emdCannie' ]
            ],
            [
              'LV systolic dysfunction or nonsustained VT',
              'Refer for heart failure therapy and ICD assessment.',
              [ 'emdCannie', 'emdHrs2022' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy, anesthesia, family testing',
          decision: 'Raise reproductive risk at the first visit.',
          actions: [
            [
              'Planning pregnancy',
              "Pre-pregnancy counseling with cardiology: ECG, echocardiogram, and a modified WHO 2.0 risk class before conception, with the Pregnancy Heart Team at moderate or higher risk (mWHO 2.0 class II–III and above) (ESC 2025). One carrier's LV dysfunction was first found in pregnancy and persisted. With cardiac disease in EDMD, delivery is planned in a specialized obstetric unit with cardiology.",
              [ 'emdCannie', 'emdClinGenAct', 'emdEscPregnancy2025' ]
            ],
            [
              'Planning pregnancy while on heart failure drugs',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'emdEscPregnancy2025', 'emdEscPregnancyReview' ]
            ],
            [
              'Reproductive counseling',
              'Refer to genetic counseling. Each son has a 50% chance of being affected; each daughter a 50% chance of being a carrier. Prenatal and preimplantation testing are possible.',
              [ 'emdGeneReviews' ]
            ],
            [
              'Mother, sisters, and children',
              'Offer familial variant testing. A male relative with the variant needs cardiology review at once; untested relatives need ECG and cardiac imaging (HRS class I).',
              [ 'emdGeneReviews', 'emdHrs2022' ]
            ],
            [
              'Before general anesthesia',
              'Tell the anesthetist about carrier status and rhythm disease. Succinylcholine and volatile anesthetics are avoided in EDMD; carrier risk is not established.',
              [ 'emdGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate yearly cardiac surveillance and anesthetic safety here; refer to specialists at diagnosis.',
      summary: 'Refer to cardiology now, even without symptoms.',
      steps: [
        {
          title: 'Refer to cardiology at diagnosis',
          decision: 'Sudden death can be the first sign.',
          actions: [
            [
              'At result',
              'Refer to cardiology, ideally electrophysiology with neuromuscular experience, for ECG, ambulatory ECG, and echocardiogram or cardiac MRI, even without symptoms (HRS class I).',
              [ 'emdHrs2022', 'emdClinGenAct' ]
            ],
            [
              'No heart or muscle findings',
              'Unusual (87% had cardiac disease at first evaluation); confirm the classification with the laboratory or clinical genetics.',
              [ 'emdCannie' ]
            ]
          ]
        },
        {
          title: 'Keep yearly cardiac surveillance',
          decision: 'Track the studies here and send results to cardiology.',
          actions: [
            [
              'Every year',
              'ECG, 24-hour Holter, and echocardiogram, plus further testing as cardiology directs.',
              [ 'emdGeneReviews', 'emdClinGenAct' ]
            ],
            [
              'Symptoms with normal tests',
              'Implantable cardiac monitor is reasonable (HRS class IIa); electrophysiology study may be considered (class IIb).',
              [ 'emdHrs2022' ]
            ]
          ]
        },
        {
          title: 'Act on cardiac findings',
          decision: 'Specialists decide; record each device and anticoagulant in the chart.',
          actions: [
            [
              'Second- or third-degree AV block, PR 230 ms or longer, or HV 70 ms or longer',
              'ICD with pacing capability if consistent with goals of care (HRS class I), not a pacemaker alone; ventricular arrhythmia rates match male LMNA carriers.',
              [ 'emdHrs2022', 'emdCannie' ]
            ],
            [
              'LVEF 35% or less despite therapy, or survived sustained VT or VF',
              'ICD (HRS class I). LVEF below 45% with nonsustained VT: ICD reasonable (class IIa).',
              [ 'emdHrs2022' ]
            ],
            [
              'LVEF 35% or less despite therapy with sinus rhythm, LBBB, QRS 150 ms or longer, and NYHA class II–IV symptoms, or ventricular pacing expected 40% or more of the time',
              'CRT if consistent with goals of care (HRS class I).',
              [ 'emdHrs2022' ]
            ],
            [
              'Clinically relevant ventricular arrhythmia induced at electrophysiology study',
              'ICD with pacing capability if consistent with goals of care (HRS class I).',
              [ 'emdHrs2022' ]
            ],
            [
              'New left or right bundle branch block, or atrial fibrillation or flutter with slow ventricular response (below 50 bpm)',
              'Refer to electrophysiology: an ICD with pacing capability is reasonable (HRS class IIa).',
              [ 'emdHrs2022' ]
            ],
            [
              'Symptomatic sinus node dysfunction, or sinus bradycardia below 40 bpm',
              'Refer to electrophysiology: an ICD with pacing capability may be considered (HRS class IIb).',
              [ 'emdHrs2022' ]
            ],
            [
              'Atrial fibrillation, flutter, or atrial standstill',
              'Oral anticoagulation regardless of CHA2DS2-VASc score, weighing bleeding risk (HRS class I).',
              [ 'emdHrs2022', 'emdClinGenAct' ]
            ],
            [
              'LV systolic dysfunction',
              'Guideline-directed heart failure therapy; advanced heart failure care with progression.',
              [ 'emdCannie', 'emdClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Refer neuromuscular and respiratory care',
          decision: "Reinforce the neuromuscular clinic's plan here.",
          actions: [
            [
              'At diagnosis',
              'Multidisciplinary neuromuscular clinic for contractures, spine, strength, and swallowing, with physical therapy and stretching.',
              [ 'emdGeneReviews', 'emdClinGenAct' ]
            ],
            [
              'At diagnosis, then every 2–3 years',
              'Pulmonary function testing; yearly when respiratory function is compromised.',
              [ 'emdGeneReviews', 'emdClinGenAct' ]
            ],
            [
              'Exercise and weight',
              'Gentle, low-impact aerobic exercise. Avoid dehydration, exercise to exhaustion, supramaximal high-intensity exercise, and obesity.',
              [ 'emdClinGenAct', 'emdGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Prevent anesthetic harm',
          decision: 'Flag the caution where every surgeon and anesthetist will see it.',
          actions: [
            [
              'Any general anesthesia',
              'Avoid succinylcholine and volatile anesthetics; malignant hyperthermia is anticipated though not shown in EDMD. Obtain ECG, echocardiogram, and Holter beforehand, plan the airway for limited neck movement, and have external pacing and cardioversion available.',
              [ 'emdGeneReviews', 'emdClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Start with daughters and the maternal line.',
          actions: [
            [
              'Daughters',
              "Every daughter is a carrier and needs cardiac screening (women's plan); sons do not inherit it. Refer to genetic counseling.",
              [ 'emdGeneReviews' ]
            ],
            [
              'Mother, sisters, brothers, and maternal relatives',
              'Offer familial variant testing; untested first-degree relatives need ECG and cardiac imaging (HRS class I).',
              [ 'emdGeneReviews', 'emdHrs2022' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'For men with a device or heart failure, coordinate every change with the electrophysiologist.',
  details: [
    {
      title: 'Severity',
      text: 'Heart disease dominates the course; sudden death can be the first sign, even with a pacemaker. 3 of 38 men died over a median 65 months.',
      sources: [ 'emdClinGenAct', 'emdCannie', 'emdElkoush' ]
    },
    {
      title: 'Association evidence',
      text: 'EMD causes about 61% of X-linked EDMD. No ClinGen gene-disease validity curation; ClinGen adult actionability rates EDMD from EMD as limited (2017, under revision).',
      sources: [ 'emdClinGenAct', 'emdClinGen' ]
    },
    {
      title: 'Pacemaker or ICD',
      text: 'Older practice offered a pacemaker alone unless ventricular arrhythmia was documented; a 2022 genetic testing consensus still describes preventive pacemaker implantation for conduction defects in DCM with EMD-related muscular dystrophy. The 2022 HRS neuromuscular statement and the Cannie cohort favor an ICD with pacing whenever pacing is needed.',
      sources: [ 'emdCannie', 'emdWilde', 'emdHrs2022' ]
    },
    {
      title: 'Course in men',
      text: 'Contractures, then humeroperoneal weakness; cardiac involvement usually after the second decade. Italian cohort: mean onset 12.0 years.',
      sources: [ 'emdGeneReviews', 'emdElkoush' ]
    }
  ],
  otherGenotype: {
    title: 'If a woman has two affected copies',
    text: "Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the women's plan. Not described; no separate pathway. Lacking a normal copy, she should be managed on the men's plan under neuromuscular and electrophysiology care.",
    sources: [ 'emdGeneReviews' ]
  },
  notes: [
    'The surveillance schedule follows GeneReviews (Emery-Dreifuss muscular dystrophy, Europe PMC record dated September 2025), read as its published summary because the NCBI Bookshelf full text sat behind a bot check, and the ClinGen EDMD actionability report, whose literature search dates from July 2017. Device and anticoagulation thresholds follow the 2022 HRS expert consensus on arrhythmic risk in neuromuscular disorders, read through its Guideline Central pocket guide; its EDMD section covers X-linked emerin disease together with LMNA-related LGMD1B, and much of its ICD evidence comes from LMNA.',
    "No guideline sets a surveillance interval for carrier women; the women's plan rests on cohort data and leaves the interval to cardiology. The 2023 ESC cardiomyopathy guideline and the 2017 AHA neuromuscular statement could not be opened (publisher bot checks) and are not reflected.",
    "Table figures come from one referral cohort of 59 carriers; men were mostly probands with established disease, and a man or woman found by panel testing may be milder. Figures are frequencies by the end of follow-up, not remaining risk at the patient's current age.",
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'emdGeneReviews', 'emdClinGenAct', 'emdHrs2022', 'emdCannie' ],
  sources: {
    emdCannie: {
      title: 'Emery-Dreifuss muscular dystrophy type 1 is associated with a high risk of malignant ventricular arrhythmias and end-stage heart failure',
      label: 'Cannie et al. · Eur Heart J 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10733739/',
      type: 'Multicenter retrospective cohort study',
      note: 'Read in full. 38 men and 21 women with P/LP EMD variants from 12 cardiomyopathy units, median follow-up 65 months: cardiac disease 92% of men (median 30.5 years) and 43% of women (median 58.6 years); malignant ventricular arrhythmia 24% of men, none in women; end-stage heart failure 13% of men; stroke 8% and 10%. Favors early ICD in men with cardiac disease.'
    },
    emdViggiano: {
      title: 'X-linked Emery-Dreifuss muscular dystrophy: study of X-chromosome inactivation and its relation with clinical phenotypes in female carriers',
      label: 'Viggiano et al. · Genes 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6895991/',
      type: 'Cross-sectional study',
      note: 'Read in full. 30 carriers: cardiac findings in 5 of 30 (17%; the paper rounds to about 20%), all aged 50 years or older (5 of 10 in that age group: AV block in 4, atrial fibrillation in 1); none under 50; X-inactivation pattern did not predict symptoms.'
    },
    emdElkoush: {
      title: 'X-linked Emery-Dreifuss muscular dystrophy: a multicenter, Italian, cohort study',
      label: 'Elkoush et al. · J Neurol 2026',
      url: 'https://doi.org/10.1007/s00415-026-13834-w',
      type: 'Multicenter retrospective cohort study',
      note: 'Abstract read. 38 men with muscle findings: mean onset 12.0 years; heart involvement 76.3% at mean 24.2 years; cardiac presentation 15.8%; loss of walking 7.9%.'
    },
    emdGeneReviews: {
      title: 'Emery-Dreifuss Muscular Dystrophy (GeneReviews)',
      label: 'GeneReviews · EDMD 2025',
      url: 'https://europepmc.org/article/MED/20301609',
      type: 'Clinical reference',
      note: 'Ben Yaou, Leturcq, Bonne; Europe PMC record dated September 2025. Summary read: ECG, Holter, and echocardiography at least yearly; pulmonary function every 2–3 years; avoid succinylcholine, volatile anesthetics, and obesity; carrier women usually asymptomatic but at risk of cardiac disease; X-linked counseling; prenatal and preimplantation testing. Full text behind an NCBI bot check.'
    },
    emdClinGenAct: {
      title: 'Emery-Dreifuss muscular dystrophy (AD, XL): adult actionability summary report (AC143)',
      label: 'ClinGen · EDMD actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC143',
      type: 'Evidence summary',
      note: 'EMD and FHL1 limited actionability; literature search July 13, 2017, under revision. Cardiology evaluation at diagnosis, yearly ECG, Holter, and echo, ICD, antithrombotic therapy with atrial arrhythmia or reduced LV function (4 of 11 with atrial arrhythmia had emboli untreated), pulmonary testing, exercise cautions, anesthesia plan, obstetric care; 61% of X-linked EDMD from EMD, 10% from FHL1.'
    },
    emdHrs2022: {
      title: '2022 HRS expert consensus statement on evaluation and management of arrhythmic risk in neuromuscular disorders (Groh et al., Heart Rhythm 2022; doi 10.1016/j.hrthm.2022.04.022)',
      label: 'HRS · Neuromuscular arrhythmia consensus 2022',
      url: 'https://www.guidelinecentral.com/guideline/1952106/pocket-guide/2736178/',
      type: 'Expert consensus statement (read through official pocket guide)',
      note: 'EDMD (X-linked, emerin) grouped with LGMD1B: cardiac evaluation at diagnosis with periodic retesting (class I); ECG and imaging for untested first-degree relatives (class I); implantable monitor (IIa); anticoagulation for AF, flutter (class I), and atrial standstill (class I), regardless of CHA2DS2-VASc; ICD with pacing for second- or third-degree AV block, PR 230 ms or longer, or HV 70 ms or longer (class I); ICD for LVEF 35% or less or survived VT or VF (class I), VA induced at EP study (class I), LVEF below 45% with NSVT (IIa), LBBB, RBBB, or AF or flutter with ventricular rate below 50 bpm (IIa), symptomatic sinus node dysfunction or rate below 40 bpm (IIb); CRT at LVEF 35% or less with LBBB, QRS 150 ms or longer, NYHA II–IV, or anticipated RV pacing 40% or more (class I).'
    },
    emdClinGen: {
      title: 'ClinGen gene page: EMD',
      label: 'ClinGen · EMD curations',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:3331',
      type: 'Gene curation',
      note: 'No gene-disease validity classification; listed in the EDMD adult actionability report. Checked October 22, 2026.'
    },
    emdEscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy (De Backer et al., Eur Heart J 2025; doi 10.1093/eurheartj/ehaf193)',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling, Pregnancy Heart Team care for mWHO 2.0 class II–III and above, and stopping ACE inhibitors, ARBs, sacubitril/valsartan, MRAs, and SGLT2 inhibitors before pregnancy as contraindicated (section 6.1.1), with beta-blockers continued under fetal growth monitoring and atenolol not recommended (section 5.2.9). Ivabradine is cited from a guideline commentary.'
    },
    emdEscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: ACE inhibitors, ARBs, ARNIs, MRAs, ivabradine, and SGLT2 inhibitors not recommended in pregnancy because of fetal risk (class III, level C). Cited for ivabradine.'
    },
    emdWilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Read in part. Preventive pacemaker implantation for conduction defects should be considered in DCM with muscular dystrophy related to dystrophin, desmin, and emerin.'
    }
  }
};
