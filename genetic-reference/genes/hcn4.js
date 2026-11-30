// HCN4 record for the Aleron genetic reference. Heterozygous page.
// Familial sinus node dysfunction with frequent atrial fibrillation and LV noncompaction.
// ClinGen ratings differ by condition; the record says so rather than averaging them.
export default {
  symbol: 'HCN4',
  meta: {
    full: 'Hyperpolarization activated cyclic nucleotide gated potassium channel 4',
    sub: 'Familial sinus node dysfunction',
    tags: 'Sick sinus syndrome Sinus bradycardia Chronotropic incompetence Pacemaker Atrial fibrillation Left ventricular noncompaction Hypertrabeculation Aortic dilation Funny current'
  },
  genotype: 'Heterozygous',
  summary: 'Loss-of-function HCN4 variants cause familial sinus bradycardia or sick sinus syndrome decades earlier than ordinary sinus node disease, often with atrial fibrillation and left ventricular noncompaction. Pacing is for symptoms, not the genotype.',
  table: {
    caption: 'Sinus node and associated cardiac risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Frequency, sick sinus syndrome probands with HCN4 variants (%)' },
      { key: 'age', label: 'Mean age at event (years)' }
    ],
    rows: [
      {
        id: 'sss',
        name: 'Sick sinus syndrome or sinus bradycardia (diagnosis)',
        women: { freq: 'Not available', age: '39.1' },
        men: { freq: 'Not available', age: '39.1' }
      },
      {
        id: 'pacemaker',
        name: 'Pacemaker implantation',
        women: { freq: 'Not established', age: '43.5' },
        men: { freq: 'Not established', age: '43.5' }
      },
      {
        id: 'af',
        name: 'Atrial fibrillation',
        women: { freq: '43.8%', age: 'Not established' },
        men: { freq: '43.8%', age: 'Not established' }
      },
      {
        id: 'lvnc',
        name: 'Left ventricular noncompaction',
        women: { freq: '50%', age: 'Not established' },
        men: { freq: '50%', age: 'Not established' }
      },
      {
        id: 'aorta',
        name: 'Ascending aortic dilation',
        women: { freq: 'Not established', age: 'Not established', preliminary: true },
        men: { freq: 'Not established', age: 'Not established', preliminary: true }
      }
    ],
    note: '16 probands selected for sick sinus syndrome, not carriers found by screening. All rows pool both sexes. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'No penetrance, cumulative risk, or odds ratio against non-carriers is published; other evidence is family reports.'
    ],
    sections: [
      {
        title: 'Sick sinus syndrome or sinus bradycardia (diagnosis)',
        rows: [
          {
            label: 'Women',
            text: 'Mean age at diagnosis 39.1 ± 21.7 years in 16 HCN4 probands (sexes pooled), against 74.3 years in sporadic sick sinus syndrome (538 cases) and 20.0 years with SCN5A variants (32 probands). Typical: sinus bradycardia below 50 bpm, chronotropic incompetence, sinus pauses.'
          },
          {
            label: 'Men',
            text: 'Mean age at diagnosis 39.1 ± 21.7 years in 16 HCN4 probands (sexes pooled), against 74.3 years in sporadic sick sinus syndrome (538 cases) and 20.0 years with SCN5A variants (32 probands). Typical: sinus bradycardia below 50 bpm, chronotropic incompetence, sinus pauses.'
          }
        ],
        sources: [ 'hcn4Ishikawa', 'hcn4Wilde' ]
      },
      {
        title: 'Pacemaker implantation',
        rows: [
          {
            label: 'Women',
            text: 'Mean age at implantation 43.5 ± 22.1 years (sexes pooled), against 17.8 years with SCN5A variants; proportion paced unknown. One p.Gly480Arg family: eight affected members asymptomatic with normal exercise capacity and no pacemaker over long follow-up.'
          },
          {
            label: 'Men',
            text: 'Mean age at implantation 43.5 ± 22.1 years (sexes pooled), against 17.8 years with SCN5A variants; proportion paced unknown. One p.Gly480Arg family: eight affected members asymptomatic with normal exercise capacity and no pacemaker over long follow-up.'
          }
        ],
        sources: [ 'hcn4Ishikawa', 'hcn4Nof' ]
      },
      {
        title: 'Atrial fibrillation',
        rows: [
          {
            label: 'Women',
            text: '43.8% of 16 HCN4 probands (sexes pooled), more than SCN5A probands. Onset age not established.'
          },
          {
            label: 'Men',
            text: '43.8% of 16 HCN4 probands (sexes pooled), more than SCN5A probands. Onset age not established.'
          }
        ],
        sources: [ 'hcn4Ishikawa' ]
      },
      {
        title: 'Left ventricular noncompaction',
        rows: [
          {
            label: 'Women',
            text: '50% of 16 HCN4 probands (sexes pooled). Combined bradycardia and noncompaction in several families (2014). HCN4 accounts for 1–2% of noncompaction. Risk of heart failure or ventricular arrhythmia not established.'
          },
          {
            label: 'Men',
            text: '50% of 16 HCN4 probands (sexes pooled). Combined bradycardia and noncompaction in several families (2014). HCN4 accounts for 1–2% of noncompaction. Risk of heart failure or ventricular arrhythmia not established.'
          }
        ],
        sources: [ 'hcn4Ishikawa', 'hcn4Milano', 'hcn4Schweizer', 'hcn4Wilde' ]
      },
      {
        title: 'Ascending aortic dilation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. Reported in one family (2016); an aortopathy expert panel using the ClinGen framework rated HCN4 limited for thoracic aortic disease (2018), and ClinGen has no official aortic curation. Pediatric noncompaction series: 5 of 6 children had sinus bradycardia and ascending aortic dilation; 4, from 3 families, carried HCN4 variants.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. Reported in one family (2016); an aortopathy expert panel using the ClinGen framework rated HCN4 limited for thoracic aortic disease (2018), and ClinGen has no official aortic curation. Pediatric noncompaction series: 5 of 6 children had sinus bradycardia and ascending aortic dilation; 4, from 3 families, carried HCN4 variants.'
          }
        ],
        sources: [ 'hcn4Renard', 'hcn4Paszkowska' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Document rate, rhythm, and structure here; refer symptomatic bradycardia to electrophysiology.',
      summary: 'Exclude reversible causes before any specialist decision.',
      steps: [
        {
          title: 'Measure rate, rhythm, and structure',
          decision: 'Fitness and sleep also slow the heart rate.',
          actions: [
            [
              'At result',
              'Resting 12-lead ECG: heart rate (bpm), PR interval, sinus pauses, AV block. Below 50 bpm is typical of sinus node dysfunction.',
              [ 'hcn4Wilde', 'hcn4EscPacing' ]
            ],
            [
              'At result',
              'Ambulatory ECG for 24 hours or longer: minimum and mean heart rate (bpm), pauses over 3 seconds, atrial fibrillation (class 1 when bradycardia is suspected; reasonable as a baseline in carriers).',
              [ 'hcn4EscPacing', 'hcn4Wilde' ]
            ],
            [
              'Exertional symptoms or suspected chronotropic incompetence',
              'Exercise test (class 1 for exertional symptoms; class 2a to confirm chronotropic incompetence, failure to reach 80% of expected heart rate reserve).',
              [ 'hcn4EscPacing' ]
            ],
            [
              'At result',
              'Echocardiogram: noncompaction or hypertrabeculation, LV ejection fraction (%), mitral valve, aortic root and ascending aorta diameters (cm).',
              [ 'hcn4Ishikawa', 'hcn4Milano', 'hcn4Renard' ]
            ],
            [
              'Same visit',
              'Ask about dizziness, presyncope, syncope, exercise intolerance, and palpitations. Exclude rate-slowing drugs, hypothyroidism, potassium disturbance, and sleep apnea.',
              [ 'hcn4Wilde', 'hcn4EscPacing' ]
            ],
            [
              'All carriers, before any rate-slowing drug',
              'Avoid ivabradine: it blocks the HCN4 current directly and is contraindicated in sick sinus syndrome without a pacemaker. Start beta-blockers, verapamil or diltiazem, digoxin, or antiarrhythmics only with a baseline ECG and a plan to recheck heart rate; flag the result in the medication record.',
              [ 'hcn4Corlanor', 'hcn4EscPacing' ]
            ],
            [
              'Normal baseline ECG, ambulatory ECG, and echocardiogram',
              'No device or drug. Review symptoms yearly; repeat the ECG every 1–3 years, and echocardiography if symptoms, a murmur, or new bradycardia appear. No guideline sets this interval; onset spans decades.',
              [ 'hcn4Ishikawa', 'hcn4Paszkowska' ]
            ]
          ]
        },
        {
          title: 'Refer for pacing and cardiomyopathy',
          decision: 'No device for the genotype alone.',
          actions: [
            [
              'Symptoms attributable to bradycardia',
              'Refer to electrophysiology for a pacemaker (class 1); rate-responsive dual-chamber pacing with chronotropic incompetence and clear exertional symptoms (class 2a).',
              [ 'hcn4EscPacing' ]
            ],
            [
              'Symptoms likely but not proven to be due to bradycardia',
              'Refer to electrophysiology: pacing may be considered (class 2b); implantable loop recorder for infrequent unexplained symptoms after full evaluation (class 1).',
              [ 'hcn4EscPacing' ]
            ],
            [
              'Asymptomatic bradycardia',
              'No pacemaker (class 3). Repeat the ECG and symptom review at each visit.',
              [ 'hcn4EscPacing', 'hcn4Nof' ]
            ],
            [
              'Atrial fibrillation or alternating fast and slow rhythms',
              'Assess stroke risk and start anticoagulation by standard atrial fibrillation care at diagnosis; do not wait for the electrophysiology visit. Refer to electrophysiology. Pace symptomatic bradycardia–tachycardia syndrome to allow rate- or rhythm-control drugs (class 1); consider ablation in selected patients to avoid pacing (class 2a).',
              [ 'hcn4EscPacing', 'hcn4Ishikawa', 'hcn4EscAf' ]
            ],
            [
              'Noncompaction, hypertrabeculation, or reduced LV function',
              'Refer to a cardiomyopathy clinic for management and imaging follow-up.',
              [ 'hcn4Milano', 'hcn4Schweizer', 'hcn4Wilde' ]
            ]
          ]
        },
        {
          title: 'Act on triggers, test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope',
              'Urgent electrophysiology review; cardiac arrest has been reported with marked sinus bradycardia.',
              [ 'hcn4LaishFarkash', 'hcn4EscPacing' ]
            ],
            [
              'Aortic root or ascending aorta above normal',
              'Repeat imaging and refer to an aortic clinic; manage by diameter under standard aortic care, since HCN4 aortic evidence is limited.',
              [ 'hcn4Renard' ]
            ],
            [
              'Clinical genetics',
              'Offer first-degree relatives variant-specific testing (ESC class 2a once a pathogenic variant is found) and an ECG (expert consensus). Each child has a 50% chance of inheriting it.',
              [ 'hcn4Wilde', 'hcn4EscPacing', 'hcn4ClinGen' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Document rate, rhythm, and structure here; refer symptomatic bradycardia to electrophysiology.',
      summary: 'Exclude reversible causes before any specialist decision.',
      steps: [
        {
          title: 'Measure rate, rhythm, and structure',
          decision: 'Fitness and sleep also slow the heart rate.',
          actions: [
            [
              'At result',
              'Resting 12-lead ECG: heart rate (bpm), PR interval, sinus pauses, AV block. Below 50 bpm is typical of sinus node dysfunction.',
              [ 'hcn4Wilde', 'hcn4EscPacing' ]
            ],
            [
              'At result',
              'Ambulatory ECG for 24 hours or longer: minimum and mean heart rate (bpm), pauses over 3 seconds, atrial fibrillation (class 1 when bradycardia is suspected; reasonable as a baseline in carriers).',
              [ 'hcn4EscPacing', 'hcn4Wilde' ]
            ],
            [
              'Exertional symptoms or suspected chronotropic incompetence',
              'Exercise test (class 1 for exertional symptoms; class 2a to confirm chronotropic incompetence, failure to reach 80% of expected heart rate reserve).',
              [ 'hcn4EscPacing' ]
            ],
            [
              'At result',
              'Echocardiogram: noncompaction or hypertrabeculation, LV ejection fraction (%), mitral valve, aortic root and ascending aorta diameters (cm).',
              [ 'hcn4Ishikawa', 'hcn4Milano', 'hcn4Renard' ]
            ],
            [
              'Same visit',
              'Ask about dizziness, presyncope, syncope, exercise intolerance, and palpitations. Exclude rate-slowing drugs, hypothyroidism, potassium disturbance, and sleep apnea.',
              [ 'hcn4Wilde', 'hcn4EscPacing' ]
            ],
            [
              'All carriers, before any rate-slowing drug',
              'Avoid ivabradine: it blocks the HCN4 current directly and is contraindicated in sick sinus syndrome without a pacemaker. Start beta-blockers, verapamil or diltiazem, digoxin, or antiarrhythmics only with a baseline ECG and a plan to recheck heart rate; flag the result in the medication record.',
              [ 'hcn4Corlanor', 'hcn4EscPacing' ]
            ],
            [
              'Normal baseline ECG, ambulatory ECG, and echocardiogram',
              'No device or drug. Review symptoms yearly; repeat the ECG every 1–3 years, and echocardiography if symptoms, a murmur, or new bradycardia appear. No guideline sets this interval; onset spans decades.',
              [ 'hcn4Ishikawa', 'hcn4Paszkowska' ]
            ]
          ]
        },
        {
          title: 'Refer for pacing and cardiomyopathy',
          decision: 'No device for the genotype alone.',
          actions: [
            [
              'Symptoms attributable to bradycardia',
              'Refer to electrophysiology for a pacemaker (class 1); rate-responsive dual-chamber pacing with chronotropic incompetence and clear exertional symptoms (class 2a).',
              [ 'hcn4EscPacing' ]
            ],
            [
              'Symptoms likely but not proven to be due to bradycardia',
              'Refer to electrophysiology: pacing may be considered (class 2b); implantable loop recorder for infrequent unexplained symptoms after full evaluation (class 1).',
              [ 'hcn4EscPacing' ]
            ],
            [
              'Asymptomatic bradycardia',
              'No pacemaker (class 3). Repeat the ECG and symptom review at each visit.',
              [ 'hcn4EscPacing', 'hcn4Nof' ]
            ],
            [
              'Atrial fibrillation or alternating fast and slow rhythms',
              'Assess stroke risk and start anticoagulation by standard atrial fibrillation care at diagnosis; do not wait for the electrophysiology visit. Refer to electrophysiology. Pace symptomatic bradycardia–tachycardia syndrome to allow rate- or rhythm-control drugs (class 1); consider ablation in selected patients to avoid pacing (class 2a).',
              [ 'hcn4EscPacing', 'hcn4Ishikawa', 'hcn4EscAf' ]
            ],
            [
              'Noncompaction, hypertrabeculation, or reduced LV function',
              'Refer to a cardiomyopathy clinic for management and imaging follow-up.',
              [ 'hcn4Milano', 'hcn4Schweizer', 'hcn4Wilde' ]
            ]
          ]
        },
        {
          title: 'Act on triggers, test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope',
              'Urgent electrophysiology review; cardiac arrest has been reported with marked sinus bradycardia.',
              [ 'hcn4LaishFarkash', 'hcn4EscPacing' ]
            ],
            [
              'Aortic root or ascending aorta above normal',
              'Repeat imaging and refer to an aortic clinic; manage by diameter under standard aortic care, since HCN4 aortic evidence is limited.',
              [ 'hcn4Renard' ]
            ],
            [
              'Clinical genetics',
              'Offer first-degree relatives variant-specific testing (ESC class 2a once a pathogenic variant is found) and an ECG (expert consensus). Each child has a 50% chance of inheriting it.',
              [ 'hcn4Wilde', 'hcn4EscPacing', 'hcn4ClinGen' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No HCN4-specific interval for atrial fibrillation or noncompaction; electrophysiology or the cardiomyopathy clinic sets follow-up.',
    sources: [ 'hcn4Ishikawa', 'hcn4Wilde' ]
  },
  otherGuidance: {
    title: 'Other HCN4 guidance',
    items: [
      {
        name: 'Brugada syndrome',
        text: 'ClinGen: disputed (2017). Do not start a Brugada pathway on this result; evaluate a Brugada pattern on its own merits.',
        sources: [ 'hcn4ClinGen' ]
      }
    ]
  },
  closingNote: 'With a pacemaker in place, follow the device clinic; refer device-detected atrial fibrillation to electrophysiology.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for autosomal dominant sick sinus syndrome 2 (2025), disputed for Brugada syndrome (2017); noncompaction and aortic disease uncurated. An aortopathy expert panel using the ClinGen framework rated it limited for thoracic aortic disease (2018). A core sinus node disease gene (1–10% of cases); genetic testing there is not useful for diagnosis or therapy but has some prognostic value.',
      sources: [ 'hcn4ClinGen', 'hcn4Renard', 'hcn4Wilde' ]
    },
    {
      title: 'Mechanism',
      text: 'HCN4 carries the funny current that sets sinus rate and its adrenergic rise. A truncating variant made the current cAMP-insensitive, causing bradycardia with chronotropic incompetence; pore variants (p.Gly480Arg, p.Ala485Val, p.Gly482Arg) shift activation to more negative voltages or reduce channel synthesis.',
      sources: [ 'hcn4SchulzeBahr', 'hcn4Nof', 'hcn4LaishFarkash', 'hcn4Milano' ]
    },
    {
      title: 'Severity',
      text: 'Varies by variant and family: the p.Gly480Arg family had asymptomatic bradycardia with a favorable prognosis; p.Ala485Val presented in three unrelated men with presyncope, weakness, or out-of-hospital cardiac arrest. Noncompaction, bradycardia, and aortic dilation can present in childhood.',
      sources: [ 'hcn4Nof', 'hcn4LaishFarkash', 'hcn4Paszkowska' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No condition from two affected HCN4 copies is established, and this plan is unstudied there. Refer to clinical genetics.',
    sources: [ 'hcn4ClinGen' ]
  },
  notes: [
    'Pacing and evaluation recommendations follow the 2021 ESC guideline on cardiac pacing, read in its PMC copy (Europace co-publication), with the class and level of each recommendation recorded. The 2018 ACC/AHA/HRS bradycardia guideline could not be accessed and is not reflected; US class wording may differ. The 2026 EHRA consensus mentions HCN4 only as a progressive conduction disease gene and was not used for HCN4 management.',
    'Frequencies come from 16 probands selected for sick sinus syndrome and from family reports, read mostly as abstracts; they describe affected people, not carriers found by a screening panel. Ages are means at diagnosis or implant in that group, not risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'hcn4EscPacing', 'hcn4Ishikawa', 'hcn4Wilde' ],
  sources: {
    hcn4EscPacing: {
      title: '2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy',
      label: 'ESC 2021 · Pacing, Sections 4–5.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13179788/',
      type: 'European professional guideline',
      note: 'Ambulatory ECG in suspected bradycardia (1, C); exercise test for exertional symptoms (1, C) and chronotropic incompetence (2a, B); loop recorder for infrequent symptoms (1, A); pacing when symptoms clearly attributable to sinus node dysfunction (1, B), in symptomatic bradycardia–tachycardia (1, B), when likely but unproven (2b, C), not when asymptomatic (3, C); rate-responsive DDD pacing (2a, B); AF ablation to avoid pacing (2a, C); genetic testing of family members (2a, C).'
    },
    hcn4Ishikawa: {
      title: 'Sick sinus syndrome with HCN4 mutations shows early onset and frequent association with atrial fibrillation and left ventricular noncompaction',
      label: 'Ishikawa et al. · Heart Rhythm 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28104484/',
      type: 'Family series and pooled analysis',
      note: 'Abstract read. 16 HCN4 probands: age at diagnosis 39.1 ± 21.7 years, atrial fibrillation 43.8%, noncompaction 50%, pacemaker at 43.5 ± 22.1 years, against SCN5A probands and 538 sporadic cases. A corrigendum exists (Heart Rhythm 2020;17(9):1631, PMID 32710879, doi 10.1016/j.hrthm.2020.07.012); its text was not accessible, so whether it changes these figures is unconfirmed.'
    },
    hcn4Corlanor: {
      title: 'CORLANOR (ivabradine) tablets and oral solution: prescribing information',
      label: 'FDA label · Corlanor',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=92018a65-38f6-45f7-91d4-a34921b81d0d',
      type: 'Drug label',
      note: 'Revised August 2021 (DailyMed version November 2025). Blocks the HCN channel responsible for the cardiac pacemaker If current; contraindicated in sick sinus syndrome, sinoatrial block, or third-degree AV block without a functioning demand pacemaker, and in clinically significant bradycardia; bradycardia, sinus arrest, and heart block reported.'
    },
    hcn4EscAf: {
      title: '2024 ESC Guidelines for the management of atrial fibrillation developed in collaboration with EACTS',
      label: 'ESC 2024 · Atrial fibrillation',
      url: 'https://doi.org/10.1093/eurheartj/ehae176',
      type: 'European professional guideline',
      note: 'Eur Heart J 2024 (PMID 39210723). Stroke-risk assessment with CHA2DS2-VA and oral anticoagulation as part of standard atrial fibrillation care.'
    },
    hcn4Wilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Sinus node disease section and Table 12: HCN4 a core gene (1–10%); no consensus curation; testing may be considered (expert opinion); family history and cascade screening recommended (expert opinion); external causes of sinus node dysfunction; HCN4 among noncompaction genes (1–2%).'
    },
    hcn4ClinGen: {
      title: 'HCN4 gene-disease validity curations',
      label: 'ClinGen · HCN4',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:16882',
      type: 'Curated gene resource',
      note: 'Downloaded October 2026: definitive for sick sinus syndrome 2, autosomal dominant (2025); disputed for Brugada syndrome 1 (2017).'
    },
    hcn4Renard: {
      title: 'Clinical validity of genes for heritable thoracic aortic aneurysm and dissection',
      label: 'Renard et al. · J Am Coll Cardiol 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6378369/',
      type: 'Gene curation study',
      note: 'HCN4 moved from moderate to limited for thoracic aortic disease after expert review; single publications with few families; classification may change.'
    },
    hcn4Milano: {
      title: 'HCN4 mutations in multiple families with bradycardia and left ventricular noncompaction cardiomyopathy',
      label: 'Milano et al. · J Am Coll Cardiol 2014',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25145517/',
      type: 'Family study',
      note: 'Abstract read. p.Gly482Arg segregated with bradycardia and noncompaction in an index family; HCN4 variants in 3 more such families; activation shifted to more negative voltages.'
    },
    hcn4Schweizer: {
      title: 'The symptom complex of familial sinus node dysfunction and myocardial noncompaction is associated with mutations in the HCN4 channel',
      label: 'Schweizer et al. · J Am Coll Cardiol 2014',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25145518/',
      type: 'Family study',
      note: 'Abstract read. Sinus node dysfunction with biventricular noncompaction in a German family (p.Gly482Arg), a second family, and a single proband.'
    },
    hcn4Nof: {
      title: 'Point mutation in the HCN4 cardiac ion channel pore affecting synthesis, trafficking, and functional expression is associated with familial asymptomatic sinus bradycardia',
      label: 'Nof et al. · Circulation 2007',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17646576/',
      type: 'Family study',
      note: 'Abstract read. p.Gly480Arg in 8 affected members, all asymptomatic with normal exercise capacity, favorable prognosis without pacing.'
    },
    hcn4LaishFarkash: {
      title: 'A novel mutation in the HCN4 gene causes symptomatic sinus bradycardia in Moroccan Jews',
      label: 'Laish-Farkash et al. · J Cardiovasc Electrophysiol 2010',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3005590/',
      type: 'Family study',
      note: 'Abstract read. p.Ala485Val in three unrelated men with marked sinus bradycardia; one survived out-of-hospital cardiac arrest.'
    },
    hcn4SchulzeBahr: {
      title: 'Pacemaker channel dysfunction in a patient with sinus node disease',
      label: 'Schulze-Bahr et al. · J Clin Invest 2003',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC155041/',
      type: 'Case and functional study',
      note: 'Abstract read. Truncating HCN4 variant with cAMP-insensitive current, sinus bradycardia, and chronotropic incompetence.'
    },
    hcn4Paszkowska: {
      title: 'Clinical presentation of left ventricular noncompaction cardiomyopathy and bradycardia in three families carrying HCN4 pathogenic variants',
      label: 'Paszkowska et al. · Genes 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8949387/',
      type: 'Pediatric case series',
      note: 'Abstract read. Six children with noncompaction (median age 11 years, followed a median 12 years): sinus bradycardia and ascending aortic dilation in five; HCN4 variants in four from three families.'
    }
  }
};
