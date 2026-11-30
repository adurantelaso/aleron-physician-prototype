// ACVRL1 record (HHT type 2 and heritable pulmonary arterial hypertension). Heterozygous page.
// Shared steps are defined once so the women's and men's plans differ only by the pregnancy step.
// Organ frequencies come from cohorts of referred families; no penetrance study of unselected carriers exists.
export default {
  symbol: 'ACVRL1',
  genotype: 'Heterozygous',
  meta: {
    full: 'activin A receptor like type 1',
    sub: 'HHT type 2',
    tags: 'hereditary hemorrhagic telangiectasia HHT HHT2 ALK1 Osler Rendu-Osler-Weber epistaxis nosebleeds telangiectasia liver vascular malformation hepatic AVM high-output heart failure pulmonary arteriovenous malformation PAVM brain vascular malformation GI bleeding iron deficiency anemia heritable pulmonary arterial hypertension PAH bubble study contrast echocardiography'
  },
  summary: 'ACVRL1 variants cause hereditary hemorrhagic telangiectasia type 2, with more liver malformations and GI bleeding and fewer pulmonary and brain malformations than ENG. They also cause heritable pulmonary arterial hypertension (PAH): uncommon, but it can appear young and before any HHT sign.',
  table: {
    caption: 'Bleeding, vascular malformation, and pulmonary hypertension frequency',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'imaged', label: 'Frequency, Japanese imaged cohort (%)' },
      { key: 'dutch', label: 'Frequency, Dutch adults (%)' }
    ],
    rows: [
      {
        id: 'epistaxis',
        name: 'Recurrent nosebleeds',
        women: { imaged: '94.8%', dutch: 'Not available' },
        men: { imaged: '94.8%', dutch: 'Not available' }
      },
      {
        id: 'telangiectasia',
        name: 'Mucocutaneous telangiectasia',
        women: { imaged: '80.4%', dutch: 'Not available' },
        men: { imaged: '80.4%', dutch: 'Not available' }
      },
      {
        id: 'liver',
        name: 'Liver vascular malformation',
        women: { imaged: '73.2%', dutch: '55%' },
        men: { imaged: '73.2%', dutch: '16.7%' }
      },
      {
        id: 'gi',
        name: 'GI vascular malformation',
        women: { imaged: '26.8%', dutch: 'Not available' },
        men: { imaged: '26.8%', dutch: 'Not available' }
      },
      {
        id: 'pavm',
        name: 'Pulmonary AVM',
        women: { imaged: '14.4%', dutch: '5.3%' },
        men: { imaged: '14.4%', dutch: '5.3%' }
      },
      {
        id: 'brain',
        name: 'Brain vascular malformation',
        women: { imaged: '5.2%', dutch: '1.3%' },
        men: { imaged: '5.2%', dutch: '1.3%' }
      },
      {
        id: 'spinal',
        name: 'Spinal AVM',
        women: { imaged: '1.0%', dutch: 'Not established' },
        men: { imaged: '1.0%', dutch: 'Not established' }
      },
      {
        id: 'pah',
        name: 'Pulmonary arterial hypertension',
        women: { imaged: 'Not established', dutch: 'Not established' },
        men: { imaged: 'Not established', dutch: 'Not established' }
      }
    ],
    note: 'Share of carriers with the finding at assessment. Japanese: 97 carriers of all ages, imaged by protocol. Dutch: 128 adults over 16 years (mean 51 years); brain imaged by angiography routinely before 2001, then on request or symptoms; liver imaged on indication. All rows pool both sexes except the Dutch liver figures, which are by sex.'
  },
  riskDetails: {
    notes: [
      'Referred families; a carrier found by panel testing may be milder. Dutch lung screening (chest radiograph and blood gas) was less sensitive than protocol imaging.'
    ],
    sections: [
      {
        title: 'Recurrent nosebleeds',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Japanese: 94.8% (92 of 97). Spanish registry: at onset in 84.4% (65 of 77). Dutch: 97.2% of all patients, not by gene.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Japanese: 94.8% (92 of 97). Spanish registry: at onset in 84.4% (65 of 77). Dutch: 97.2% of all patients, not by gene.'
          },
          {
            label: 'By age',
            text: 'Onset later than with ENG, with incomplete penetrance (250 ACVRL1 versus 93 ENG carriers; p < 0.0001). Japanese: definite clinical criteria in 15 of 21 at 20–39 years and 39 of 39 at 40–59 years. Mean nosebleed onset across HHT: 12 years.'
          }
        ],
        sources: [ 'acvrl1Kitayama', 'acvrl1Sanchez', 'acvrl1Letteboer', 'acvrl1Lesca', 'acvrl1GeneReviews' ]
      },
      {
        title: 'Mucocutaneous telangiectasia',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Japanese: 80.4% (78 of 97). Spanish: 80.5% (62 of 77). Dutch: 98.4% of all patients, not by gene. Truncating variants were associated with more epistaxis and telangiectasia.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Japanese: 80.4% (78 of 97). Spanish: 80.5% (62 of 77). Dutch: 98.4% of all patients, not by gene. Truncating variants were associated with more epistaxis and telangiectasia.'
          }
        ],
        sources: [ 'acvrl1Kitayama', 'acvrl1Sanchez', 'acvrl1Letteboer', 'acvrl1Lesca' ]
      },
      {
        title: 'Liver vascular malformation',
        rows: [
          {
            label: 'Women',
            text: 'Dutch women: 55% (11 of 20), more than men (p = 0.033, not significant after correction). Sexes pooled: Japanese: 73.2% (71 of 97). Italian: 44.6% of 83. Spanish: any hepatic involvement 42.8% (33 of 77), with higher liver tests and cardiac index than ENG (3.46 versus 2.62 L/min/m²). Dutch: 40.6% (13 of 32 assessed, imaged on indication); estimated 38–41%. Symptomatic liver disease occurred only in ACVRL1 carriers (French-Italian cohort).'
          },
          {
            label: 'Men',
            text: 'Dutch men: 16.7% (2 of 12), fewer than women (p = 0.033, not significant after correction). Sexes pooled: Japanese: 73.2% (71 of 97). Italian: 44.6% of 83. Spanish: any hepatic involvement 42.8% (33 of 77), with higher liver tests and cardiac index than ENG (3.46 versus 2.62 L/min/m²). Dutch: 40.6% (13 of 32 assessed, imaged on indication); estimated 38–41%. Symptomatic liver disease occurred only in ACVRL1 carriers (French-Italian cohort).'
          }
        ],
        sources: [ 'acvrl1Kitayama', 'acvrl1Sturiale', 'acvrl1Sanchez', 'acvrl1Letteboer', 'acvrl1Lesca' ]
      },
      {
        title: 'GI vascular malformation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Japanese: 26.8% (26 of 97), all gastric; endoscopy only for unexplained severe anemia. GI bleeding 16.4% versus 6.5% with ENG (p = 0.017). Spanish: anemia 49.3% (38 of 77) of all carriers versus 27.7% with ENG; 56.7% in the registry text, likely of about 67 assessed (denominator inferred). Dutch: GI telangiectasia in 65.5% (19 of 29) endoscoped for anemia or bleeding.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Japanese: 26.8% (26 of 97), all gastric; endoscopy only for unexplained severe anemia. GI bleeding 16.4% versus 6.5% with ENG (p = 0.017). Spanish: anemia 49.3% (38 of 77) of all carriers versus 27.7% with ENG; 56.7% in the registry text, likely of about 67 assessed (denominator inferred). Dutch: GI telangiectasia in 65.5% (19 of 29) endoscoped for anemia or bleeding.'
          }
        ],
        sources: [ 'acvrl1Kitayama', 'acvrl1Lesca', 'acvrl1Sanchez', 'acvrl1Letteboer' ]
      },
      {
        title: 'Pulmonary AVM',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Japanese: 14.4% (14 of 97). Spanish: 14.3% (11 of 77) of all ACVRL1 carriers; the registry text’s 24.4% appears to use only those assessed (11 of about 45; denominator inferred). Dutch: 5.3% (6 of 114 assessed); estimated 3–5%. French-Italian: symptomatic in 5.2%; screening found them in 12.8% of asymptomatic carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Japanese: 14.4% (14 of 97). Spanish: 14.3% (11 of 77) of all ACVRL1 carriers; the registry text’s 24.4% appears to use only those assessed (11 of about 45; denominator inferred). Dutch: 5.3% (6 of 114 assessed); estimated 3–5%. French-Italian: symptomatic in 5.2%; screening found them in 12.8% of asymptomatic carriers.'
          },
          { label: 'Complications', text: 'Brain abscess 0.8% versus 7.5% with ENG.' }
        ],
        sources: [ 'acvrl1Kitayama', 'acvrl1Sanchez', 'acvrl1Letteboer', 'acvrl1Lesca' ]
      },
      {
        title: 'Brain vascular malformation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Japanese: 5.2% (5 of 97). Italian: 3.6% of 83. Spanish: 1.3% (1 of 77) of all carriers; 2% in the registry text, likely of about 50 assessed (denominator inferred). Dutch: 1.3% (1 of 76 assessed); estimated 1–2%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Japanese: 5.2% (5 of 97). Italian: 3.6% of 83. Spanish: 1.3% (1 of 77) of all carriers; 2% in the registry text, likely of about 50 assessed (denominator inferred). Dutch: 1.3% (1 of 76 assessed); estimated 1–2%.'
          }
        ],
        sources: [ 'acvrl1Kitayama', 'acvrl1Sturiale', 'acvrl1Sanchez', 'acvrl1Letteboer' ]
      },
      {
        title: 'Spinal AVM',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Japanese: 1.0% (1 of 97). Not established elsewhere.' },
          { label: 'Men', text: 'Sexes pooled: Japanese: 1.0% (1 of 97). Not established elsewhere.' }
        ],
        sources: [ 'acvrl1Kitayama' ]
      },
      {
        title: 'Pulmonary arterial hypertension',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Carrier frequency not measured. 2,598 French patients with definite HHT: catheter-confirmed PAH in at least 7 (0.26%), 4 of them ACVRL1. ACVRL1 carriers were 26 of 36 genotyped patients with any confirmed pulmonary hypertension, mostly post-capillary, versus 168 of 311 controls. 9 of 1,038 PAH index cases (0.9%) carried ACVRL1 variants.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Carrier frequency not measured. 2,598 French patients with definite HHT: catheter-confirmed PAH in at least 7 (0.26%), 4 of them ACVRL1. ACVRL1 carriers were 26 of 36 genotyped patients with any confirmed pulmonary hypertension, mostly post-capillary, versus 168 of 311 controls. 9 of 1,038 PAH index cases (0.9%) carried ACVRL1 variants.'
          },
          {
            label: 'Age and course',
            text: '32 carriers with PAH: mean age at diagnosis 21.8 years (SD 16.7), versus 35.7 years for BMPR2 and 47.6 years for idiopathic PAH. PAH preceded HHT in 7 of 9 French patients. None responded to acute vasodilator testing; survival was shorter despite similar therapy. Exon 10 variants were overrepresented (33.3% versus 5%).'
          }
        ],
        sources: [ 'acvrl1Revuz', 'acvrl1Graf', 'acvrl1Girerd' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate organ, iron, and PAH screening here; refer treatment and pregnancy.',
      summary: 'The HHT center leads embolization, liver complications, and neurovascular care.',
      steps: [
        {
          title: 'Screen lungs and brain',
          decision: 'Less common than with ENG, but screen every carrier.',
          actions: [
            [
              'At result',
              'Transthoracic contrast echocardiography (bubble study) to screen for pulmonary AVMs; ask it to report peak tricuspid regurgitation velocity as a pulmonary hypertension baseline.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews', 'acvrl1EscErsPh' ]
            ],
            [
              'Bubble study positive',
              'Chest CT to confirm and size the lesions, then refer to an HHT center.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [ 'Bubble study negative', 'Repeat every 5 years in adults.', [ 'acvrl1GeneReviews' ] ],
            [
              'At result, adults',
              'One brain MRI with and without contrast, with blood-sensitive sequences. No routine adult repeat after a normal study; children: MRI in infancy and by age 18–20 years.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Screen the liver',
          decision: 'Highest liver malformation rate of the HHT genes; most never need treatment.',
          actions: [
            [
              'Adults, at result',
              'Offer liver Doppler ultrasound (weak recommendation, low-quality evidence); clinical screening with history, examination, and liver tests is an accepted alternative.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ],
            [
              'Every year',
              'Ask about breathlessness, swelling, and abdominal pain; examine for heart or liver failure. Liver tests are reasonable; anicteric cholestasis (about a third with malformations) tracks severity.',
              [ 'acvrl1GeneReviews', 'acvrl1HhtGuideline' ]
            ],
            [
              'Heart failure, pulmonary hypertension, raised cardiac biomarkers, abnormal liver tests, abdominal pain, portal hypertension, or encephalopathy',
              'Doppler ultrasound, multiphase contrast CT, or contrast MRI, plus echocardiography; refer to an HHT center, which follows symptomatic malformations at least yearly.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Any liver evaluation',
              'No liver biopsy; no hepatic artery embolization.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Check iron and blood count yearly',
          decision: 'Treat here; escalate when oral iron fails.',
          actions: [
            [
              'Every year, all adults',
              'Complete blood count and ferritin, regardless of reported bleeding (strong recommendation, high-quality evidence).',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ],
            [
              'Anemic with normal ferritin',
              'Add serum iron, total iron-binding capacity, and transferrin saturation; consider hematology review.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Iron deficiency or anemia',
              'Oral iron, typically 35–65 mg elemental iron once daily, 2 hours before or 1 hour after meals. A hemoglobin rise below 10 g/L is inadequate: try every-other-day dosing or another preparation.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Oral iron fails, or severe anemia',
              'Intravenous iron (for example 1 g total, as one or divided infusions). If response stays inadequate, look for other causes and GI bleeding.',
              [ 'acvrl1HhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Screen for PAH yearly',
          decision: 'PAH can precede any HHT sign.',
          actions: [
            [
              'At result',
              'Counsel on PAH; its cardinal symptom is breathlessness on progressively less exertion. Counseling and annual screening: ESC/ERS 2022 class I, level B.',
              [ 'acvrl1EscErsPh', 'acvrl1Welch' ]
            ],
            [
              'Every year',
              'Ask about breathlessness and exercise tolerance. No guideline names the test, and no study has tested a screening schedule in ACVRL1 carriers; a yearly echocardiogram with peak tricuspid regurgitation velocity is reasonable, extrapolated from BMPR2 carrier practice.',
              [ 'acvrl1EscErsPh' ]
            ],
            [
              'New exertional breathlessness, or peak tricuspid regurgitation velocity above 2.8 m/s',
              'Refer to a pulmonary hypertension center for right heart catheterization. In HHT, pressure is often post-capillary from liver malformation high output and treated differently; the HHT center co-manages.',
              [ 'acvrl1EscErsPh', 'acvrl1Revuz', 'acvrl1HhtGuideline' ]
            ],
            [
              'Any prescription or substance history',
              'Counsel against methamphetamine; flag dasatinib, fenfluramine-type anorexigens, and benfluorex (definite PAH association). No guideline addresses avoidance for ACVRL1.',
              [ 'acvrl1EscErsPh' ]
            ]
          ]
        },
        {
          title: 'Chart procedure and drug precautions',
          decision: 'Lifelong with any documented pulmonary AVM, treated or untreated; antibiotic prophylaxis also until screening excludes one.',
          actions: [
            [
              'Documented pulmonary AVM, treated or untreated',
              'For life, including after embolization: antibiotic prophylaxis before dental and other procedures with bacteremia risk, extra care to keep air out of every intravenous line (air filter where available), and no scuba diving (Faughnan 2020, I4).',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ],
            [
              'Pulmonary AVM not yet excluded by screening',
              'Antibiotic prophylaxis before dental and other procedures with bacteremia risk until screening excludes a pulmonary AVM (expert consensus). Scuba diving only after a bubble study within the last 5 years shows no right-to-left shunt (GeneReviews).',
              [ 'acvrl1Dtsch', 'acvrl1GeneReviews' ]
            ],
            [
              'Indication for anticoagulation or antiplatelet therapy',
              'Do not withhold it for HHT. Weigh individual bleeding risk; avoid dual antiplatelet therapy or antiplatelet plus anticoagulant where possible.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Significant nose or GI bleeding',
              'Avoid NSAIDs, including aspirin, and other agents that impair clotting unless required.',
              [ 'acvrl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Treat nosebleeds in steps',
          decision: 'Escalate to ENT with HHT expertise when first-line care fails.',
          actions: [
            [
              'Any HHT nosebleeds',
              'Saline spray or gel, typically twice daily (strong recommendation). Avoid vigorous nose blowing, picking, heavy lifting, and straining.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ],
            [
              'Not controlled by moisturizers',
              'Consider oral tranexamic acid (strong recommendation, high-quality evidence).',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Still not controlled, or patient wants treatment',
              'Refer to HHT otolaryngology for ablation, systemic antiangiogenic therapy, septodermoplasty, or nasal closure, and before any nasal surgery.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Acute bleed needing packing',
              'Low-pressure or lubricated packing unlikely to cause rebleeding on removal.',
              [ 'acvrl1HhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Refer to an HHT center',
          decision: 'The center confirms the diagnosis and leads malformation treatment.',
          actions: [
            [
              'Clinical genetics or HHT center',
              'Confirm the classification; a causative ACVRL1 variant establishes HHT. A variant of uncertain significance does not start this pathway.',
              [ 'acvrl1HhtGuideline', 'acvrl1Curacao', 'acmg' ]
            ],
            [
              'Every year',
              'Review for complications by a clinician familiar with HHT, here with HHT center input.',
              [ 'acvrl1GeneReviews' ]
            ],
            [
              'Liver malformation found',
              'The HHT center sets prognosis and monitoring; treat only complicated or symptomatic malformations.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Pulmonary AVM confirmed',
              'Transcatheter embolization at the HHT center when indicated, then lifelong follow-up of treated and untreated pulmonary AVMs to detect growth or reperfusion (Faughnan 2020, I5).',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ],
            [
              'Brain vascular malformation found',
              'Refer to a neurovascular center for invasive testing, individualized management, and definitive treatment of acute hemorrhage.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'PAH confirmed',
              'The pulmonary hypertension center manages therapy with the HHT center.',
              [ 'acvrl1Girerd', 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Untreated pulmonary or brain malformations make pregnancy high risk.',
          actions: [
            [
              'Considering pregnancy',
              'Screen for and treat pulmonary and brain malformations before conception. Discuss preconception and prenatal options, including preimplantation genetic testing (strong recommendation).',
              [ 'acvrl1GeneReviews', 'acvrl1HhtGuideline' ]
            ],
            [
              'Pregnant, pulmonary AVMs not recently screened',
              'Asymptomatic: bubble study, or low-dose noncontrast chest CT early in the second trimester. Symptomatic: low-dose noncontrast chest CT at any gestational age. Treat pulmonary AVMs from the second trimester unless needed sooner.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Pregnant with untreated pulmonary AVMs or brain malformations, or not recently screened',
              'Tertiary center care by a multidisciplinary high-risk team with HHT expertise.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Pregnant with symptoms of a brain malformation',
              'MRI without gadolinium, planned for the second trimester. No brain screening if asymptomatic; defer treatment of a known asymptomatic brain malformation until after delivery.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Delivery planning',
              'Do not withhold an epidural for HHT; spinal screening is not required. Known brain malformations without high-risk features allow vaginal delivery.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Anemia in pregnancy',
              'Iron replacement first; transfusion may be needed to raise hemoglobin quickly.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Anemia out of proportion to nosebleeds, or suspected GI bleeding',
              'Upper endoscopy first; capsule endoscopy if it shows no significant telangiectasia. Colonoscopy only under colorectal screening criteria. GI bleeding is rare before age 50 years.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews', 'acvrl1Lesca' ]
            ],
            [
              'GI bleeding needing intravenous iron or transfusion',
              'Refer to gastroenterology or hematology with HHT expertise for systemic antiangiogenic therapy such as intravenous bevacizumab; oral antifibrinolytics for mild bleeding. Use argon plasma coagulation sparingly.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Sudden headache, focal deficit, seizure, or fever with neurologic symptoms',
              'Emergency evaluation for brain abscess, embolic stroke through a pulmonary AVM, or brain malformation hemorrhage.',
              [ 'acvrl1Lesca', 'acvrl1GeneReviews' ]
            ],
            [
              'First-degree relatives',
              'Offer familial variant testing; each child has a 50% chance and is treated as possibly affected until tested. Relatives of a patient with heritable PAH: counseling and annual pulmonary hypertension screening (ESC/ERS).',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews', 'acvrl1EscErsPh' ]
            ],
            [
              'Children who carry the variant',
              'Pediatric HHT care: pulmonary AVM screening at diagnosis (bubble study, or chest radiograph with pulse oximetry), typically every 5 years, and brain MRI at diagnosis.',
              [ 'acvrl1HhtGuideline' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate organ, iron, and PAH screening here; refer malformation treatment.',
      summary: 'The HHT center leads embolization, liver complications, and neurovascular care.',
      steps: [
        {
          title: 'Screen lungs and brain',
          decision: 'Less common than with ENG, but screen every carrier.',
          actions: [
            [
              'At result',
              'Transthoracic contrast echocardiography (bubble study) to screen for pulmonary AVMs; ask it to report peak tricuspid regurgitation velocity as a pulmonary hypertension baseline.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews', 'acvrl1EscErsPh' ]
            ],
            [
              'Bubble study positive',
              'Chest CT to confirm and size the lesions, then refer to an HHT center.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [ 'Bubble study negative', 'Repeat every 5 years in adults.', [ 'acvrl1GeneReviews' ] ],
            [
              'At result, adults',
              'One brain MRI with and without contrast, with blood-sensitive sequences. No routine adult repeat after a normal study; children: MRI in infancy and by age 18–20 years.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Screen the liver',
          decision: 'Highest liver malformation rate of the HHT genes; most never need treatment.',
          actions: [
            [
              'Adults, at result',
              'Offer liver Doppler ultrasound (weak recommendation, low-quality evidence); clinical screening with history, examination, and liver tests is an accepted alternative.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ],
            [
              'Every year',
              'Ask about breathlessness, swelling, and abdominal pain; examine for heart or liver failure. Liver tests are reasonable; anicteric cholestasis (about a third with malformations) tracks severity.',
              [ 'acvrl1GeneReviews', 'acvrl1HhtGuideline' ]
            ],
            [
              'Heart failure, pulmonary hypertension, raised cardiac biomarkers, abnormal liver tests, abdominal pain, portal hypertension, or encephalopathy',
              'Doppler ultrasound, multiphase contrast CT, or contrast MRI, plus echocardiography; refer to an HHT center, which follows symptomatic malformations at least yearly.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Any liver evaluation',
              'No liver biopsy; no hepatic artery embolization.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Check iron and blood count yearly',
          decision: 'Treat here; escalate when oral iron fails.',
          actions: [
            [
              'Every year, all adults',
              'Complete blood count and ferritin, regardless of reported bleeding (strong recommendation, high-quality evidence).',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ],
            [
              'Anemic with normal ferritin',
              'Add serum iron, total iron-binding capacity, and transferrin saturation; consider hematology review.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Iron deficiency or anemia',
              'Oral iron, typically 35–65 mg elemental iron once daily, 2 hours before or 1 hour after meals. A hemoglobin rise below 10 g/L is inadequate: try every-other-day dosing or another preparation.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Oral iron fails, or severe anemia',
              'Intravenous iron (for example 1 g total, as one or divided infusions). If response stays inadequate, look for other causes and GI bleeding.',
              [ 'acvrl1HhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Screen for PAH yearly',
          decision: 'PAH can precede any HHT sign.',
          actions: [
            [
              'At result',
              'Counsel on PAH; its cardinal symptom is breathlessness on progressively less exertion. Counseling and annual screening: ESC/ERS 2022 class I, level B.',
              [ 'acvrl1EscErsPh', 'acvrl1Welch' ]
            ],
            [
              'Every year',
              'Ask about breathlessness and exercise tolerance. No guideline names the test, and no study has tested a screening schedule in ACVRL1 carriers; a yearly echocardiogram with peak tricuspid regurgitation velocity is reasonable, extrapolated from BMPR2 carrier practice.',
              [ 'acvrl1EscErsPh' ]
            ],
            [
              'New exertional breathlessness, or peak tricuspid regurgitation velocity above 2.8 m/s',
              'Refer to a pulmonary hypertension center for right heart catheterization. In HHT, pressure is often post-capillary from liver malformation high output and treated differently; the HHT center co-manages.',
              [ 'acvrl1EscErsPh', 'acvrl1Revuz', 'acvrl1HhtGuideline' ]
            ],
            [
              'Any prescription or substance history',
              'Counsel against methamphetamine; flag dasatinib, fenfluramine-type anorexigens, and benfluorex (definite PAH association). No guideline addresses avoidance for ACVRL1.',
              [ 'acvrl1EscErsPh' ]
            ]
          ]
        },
        {
          title: 'Chart procedure and drug precautions',
          decision: 'Lifelong with any documented pulmonary AVM, treated or untreated; antibiotic prophylaxis also until screening excludes one.',
          actions: [
            [
              'Documented pulmonary AVM, treated or untreated',
              'For life, including after embolization: antibiotic prophylaxis before dental and other procedures with bacteremia risk, extra care to keep air out of every intravenous line (air filter where available), and no scuba diving (Faughnan 2020, I4).',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ],
            [
              'Pulmonary AVM not yet excluded by screening',
              'Antibiotic prophylaxis before dental and other procedures with bacteremia risk until screening excludes a pulmonary AVM (expert consensus). Scuba diving only after a bubble study within the last 5 years shows no right-to-left shunt (GeneReviews).',
              [ 'acvrl1Dtsch', 'acvrl1GeneReviews' ]
            ],
            [
              'Indication for anticoagulation or antiplatelet therapy',
              'Do not withhold it for HHT. Weigh individual bleeding risk; avoid dual antiplatelet therapy or antiplatelet plus anticoagulant where possible.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Significant nose or GI bleeding',
              'Avoid NSAIDs, including aspirin, and other agents that impair clotting unless required.',
              [ 'acvrl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Treat nosebleeds in steps',
          decision: 'Escalate to ENT with HHT expertise when first-line care fails.',
          actions: [
            [
              'Any HHT nosebleeds',
              'Saline spray or gel, typically twice daily (strong recommendation). Avoid vigorous nose blowing, picking, heavy lifting, and straining.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ],
            [
              'Not controlled by moisturizers',
              'Consider oral tranexamic acid (strong recommendation, high-quality evidence).',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Still not controlled, or patient wants treatment',
              'Refer to HHT otolaryngology for ablation, systemic antiangiogenic therapy, septodermoplasty, or nasal closure, and before any nasal surgery.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Acute bleed needing packing',
              'Low-pressure or lubricated packing unlikely to cause rebleeding on removal.',
              [ 'acvrl1HhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Refer to an HHT center',
          decision: 'The center confirms the diagnosis and leads malformation treatment.',
          actions: [
            [
              'Clinical genetics or HHT center',
              'Confirm the classification; a causative ACVRL1 variant establishes HHT. A variant of uncertain significance does not start this pathway.',
              [ 'acvrl1HhtGuideline', 'acvrl1Curacao', 'acmg' ]
            ],
            [
              'Every year',
              'Review for complications by a clinician familiar with HHT, here with HHT center input.',
              [ 'acvrl1GeneReviews' ]
            ],
            [
              'Liver malformation found',
              'The HHT center sets prognosis and monitoring; treat only complicated or symptomatic malformations.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Pulmonary AVM confirmed',
              'Transcatheter embolization at the HHT center when indicated, then lifelong follow-up of treated and untreated pulmonary AVMs to detect growth or reperfusion (Faughnan 2020, I5).',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ],
            [
              'Brain vascular malformation found',
              'Refer to a neurovascular center for invasive testing, individualized management, and definitive treatment of acute hemorrhage.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'PAH confirmed',
              'The pulmonary hypertension center manages therapy with the HHT center.',
              [ 'acvrl1Girerd', 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Anemia out of proportion to nosebleeds, or suspected GI bleeding',
              'Upper endoscopy first; capsule endoscopy if it shows no significant telangiectasia. Colonoscopy only under colorectal screening criteria. GI bleeding is rare before age 50 years.',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews', 'acvrl1Lesca' ]
            ],
            [
              'GI bleeding needing intravenous iron or transfusion',
              'Refer to gastroenterology or hematology with HHT expertise for systemic antiangiogenic therapy such as intravenous bevacizumab; oral antifibrinolytics for mild bleeding. Use argon plasma coagulation sparingly.',
              [ 'acvrl1HhtGuideline' ]
            ],
            [
              'Sudden headache, focal deficit, seizure, or fever with neurologic symptoms',
              'Emergency evaluation for brain abscess, embolic stroke through a pulmonary AVM, or brain malformation hemorrhage.',
              [ 'acvrl1Lesca', 'acvrl1GeneReviews' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Discuss preconception and prenatal options, including preimplantation genetic testing (strong recommendation).',
              [ 'acvrl1GeneReviews', 'acvrl1HhtGuideline' ]
            ],
            [
              'First-degree relatives',
              'Offer familial variant testing; each child has a 50% chance and is treated as possibly affected until tested. Relatives of a patient with heritable PAH: counseling and annual pulmonary hypertension screening (ESC/ERS).',
              [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews', 'acvrl1EscErsPh' ]
            ],
            [
              'Children who carry the variant',
              'Pediatric HHT care: pulmonary AVM screening at diagnosis (bubble study, or chest radiograph with pulse oximetry), typically every 5 years, and brain MRI at diagnosis.',
              [ 'acvrl1HhtGuideline' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Spinal malformations and GI telangiectasia have no adult screening schedule.',
    sources: [ 'acvrl1HhtGuideline', 'acvrl1F5Spinal' ]
  },
  otherGuidance: null,
  closingNote: "After pulmonary AVM embolization or a liver malformation diagnosis, follow the HHT center's schedule.",
  details: [
    {
      title: 'Severity',
      text: 'Complicated liver malformations cause high-output heart failure, portal hypertension, biliary ischemia, or encephalopathy. Pulmonary and brain malformations carry the same stroke, abscess, and hemorrhage risks as with ENG.',
      sources: [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews', 'acvrl1Girerd', 'acvrl1Revuz' ]
    },
    {
      title: 'Diagnosis',
      text: 'Curaçao criteria: recurrent nosebleeds, mucocutaneous telangiectasia at characteristic sites, visceral malformations, and a first-degree relative with HHT; three make HHT definite, two possible. A causative variant establishes it alone, and a carrier with few signs is common.',
      sources: [ 'acvrl1Curacao', 'acvrl1HhtGuideline', 'acvrl1Lesca' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for HHT type 2 (December 2022). The ClinGen pulmonary hypertension expert panel rated ACVRL1 Definitive for PAH in its 2023 publication (Welch 2023); that classification is not yet listed in the ClinGen validity database. The PAH link was shown in HHT families in 2001.',
      sources: [ 'acvrl1ClinGen', 'acvrl1Welch', 'acvrl1Trembath' ]
    },
    {
      title: 'ACVRL1 compared with ENG',
      text: 'ACVRL1: more liver malformations, GI bleeding, anemia, and PAH. ENG: several-fold more pulmonary and brain malformations and earlier nosebleeds. The screening schedule is the same, with liver and PAH attention weighted to ACVRL1.',
      sources: [ 'acvrl1Kitayama', 'acvrl1Letteboer', 'acvrl1Lesca', 'acvrl1Sanchez' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Symptomatic liver malformations get tailored medical therapy; intravenous bevacizumab improved cardiac output or symptoms in about 80% of small series with high-output heart failure (adverse events 50 per 100 person-years). Liver transplant for refractory complications: 5–10-year survival 82–92%; possible with pulmonary hypertension if pulmonary vascular resistance is below 3 Wood units. Pulmonary AVMs are embolized, usually when a feeding artery is about 2–3 mm or more.',
      sources: [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, or until phase is known, manage as heterozygous HHT above. Two loss-of-function copies appear lethal, inferred from pregnancy outcomes rather than genotyped losses: a couple both carrying p.Gln490Ter had 3 miscarriages and 4 early neonatal deaths in 12 pregnancies; all 5 survivors were heterozygous. Two siblings homozygous for hypomorphic p.Phe192Leu had early PAH and diffuse pulmonary AVMs, one with childhood GI bleeding; heterozygous relatives had mild or equivocal HHT. No established pathway. Refer to clinical genetics, an HHT center, and a pulmonary hypertension center; refer carrier couples before pregnancy.',
    sources: [ 'acvrl1ElHarith', 'acvrl1Mathavan' ]
  },
  notes: [
    "The plan follows the Second International HHT Guidelines (Faughnan 2020), read in full from the authors' copy, including the first-guideline recommendations on diagnosis, brain malformations, and pulmonary AVMs that its Table carries forward unchanged. The adult 5-year bubble-study interval, yearly labs, adult hepatic imaging, and the scuba exception come from GeneReviews (McDonald, Gossage, Stevenson; revision February 19, 2026), read as its published summary through the Europe PMC record because NCBI Bookshelf showed a bot check.",
    'The pulmonary hypertension step rests on the 2022 ESC/ERS pulmonary hypertension guideline. Its genetics section, gene table, drug table, and echocardiographic threshold were read in the European Heart Journal text; the class I, level B row on counseling and annual screening of carriers was read only through an excerpt of the ERS summary table, because the recommendation tables are images. That recommendation does not name a test, and its evidence comes from BMPR2 carriers. No HHT guideline sets a pulmonary hypertension screening schedule, so the yearly echocardiogram and the drug cautions are proposals. The British Thoracic Society clinical statement on pulmonary AVMs was not read.',
    "Organ frequencies come from referred families and vary with screening method; the French-Italian cohort (Lesca 2007) and the ACVRL1 PAH series (Girerd 2010) were read as abstracts. Figures are point frequencies at assessment, not remaining risk at the patient's age.",
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'acvrl1HhtGuideline', 'acvrl1GeneReviews', 'acvrl1EscErsPh', 'acvrl1Lesca', 'acvrl1Girerd' ],
  sources: {
    acvrl1HhtGuideline: {
      title: 'Second International Guidelines for the Diagnosis and Management of Hereditary Hemorrhagic Telangiectasia',
      label: 'Faughnan et al. · Ann Intern Med 2020',
      url: 'https://www.acpjournals.org/doi/10.7326/M20-1443',
      type: 'International guideline (GRADE)',
      note: "Read in full from the authors' copy hosted by ERN-ITHACA. Supports iron and anemia testing in all adults (C1) and iron dosing (C2), anticoagulation guidance (C5, C6), epistaxis steps (A1–A10), GI bleeding workup and therapy (B1–B6), liver screening by Doppler ultrasound (D1, weak), diagnostic liver imaging (D2), specialist management and prognosis (D3, D4), bevacizumab and transplant (D5, D6), no liver biopsy (D7), no hepatic artery embolization (D8), pediatric screening (E1–E5), pregnancy (F1–F6), and the carried-forward first-guideline recommendations on diagnosis (G1–G5), brain malformations (H1–H4), and pulmonary AVMs (I1–I5)."
    },
    acvrl1F5Spinal: {
      title: 'Second International HHT Guidelines: recommendation F5 on epidurals and spinal malformations',
      label: 'Faughnan et al. · Ann Intern Med 2020 · F5',
      url: 'https://www.acpjournals.org/doi/10.7326/M20-1443',
      type: 'International guideline (GRADE)',
      note: 'Screening for spinal vascular malformations is not required before an epidural (strong recommendation, low-quality evidence).'
    },
    acvrl1GeneReviews: {
      title: 'Hereditary Hemorrhagic Telangiectasia',
      label: 'GeneReviews · HHT · 2026',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1351/',
      type: 'Clinical reference · Revision February 19, 2026',
      note: 'Summary read through Europe PMC (PMID 20301525); full text not accessed. Supports yearly review, yearly hemoglobin, hematocrit, and ferritin, contrast echocardiography every 5 years in adults, brain MRI timing, clinical evaluation for heart or liver failure and hepatic imaging in adults, GI bleeding rare before 50 years, antibiotic prophylaxis and air filters with shunting, agents and activities to avoid, the scuba exception, PAH treatment by specialists, pregnancy management, and testing of at-risk relatives.'
    },
    acvrl1Curacao: {
      title: 'Diagnostic criteria for hereditary hemorrhagic telangiectasia (Rendu-Osler-Weber syndrome)',
      label: 'Shovlin et al. · Am J Med Genet 2000',
      url: 'https://pubmed.ncbi.nlm.nih.gov/10751092/',
      type: 'International diagnostic criteria',
      note: 'Abstract read. Four Curaçao criteria; three make the diagnosis definite, two possible; age-related penetrance.'
    },
    acvrl1Kitayama: {
      title: 'Mutational and clinical spectrum of Japanese patients with hereditary hemorrhagic telangiectasia',
      label: 'Kitayama et al. · BMC Med Genomics 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8647423/',
      type: 'National referral cohort',
      note: '97 ACVRL1 and 162 ENG carriers from 150 families, imaged by protocol; organ frequencies by gene and counts by age band. No p-values or comparison with non-carriers.'
    },
    acvrl1Letteboer: {
      title: 'Genotype-phenotype relationship in hereditary haemorrhagic telangiectasia',
      label: 'Letteboer et al. · J Med Genet 2006',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2563220/',
      type: 'National referral cohort',
      note: '584 Dutch adults over 16 years (128 HHT2, 380 HHT1); organ frequencies by gene and sex. Lung screening by chest radiograph and blood gas; brain screened by intravenous digital subtraction angiography until 2001, then CT or MRI on request or symptoms; liver imaged for raised alkaline phosphatase or GGT, murmur, heart failure, abdominal pain, or before embolization.'
    },
    acvrl1Lesca: {
      title: 'Genotype-phenotype correlations in hereditary hemorrhagic telangiectasia: data from the French-Italian HHT network',
      label: 'Lesca et al. · Genet Med 2007',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17224686/',
      type: 'Bi-national cohort',
      note: 'Abstract read. 250 ACVRL1 and 93 ENG carriers: later and incompletely penetrant epistaxis with ACVRL1; GI bleeding 16.4% versus 6.5%; symptomatic liver disease only with ACVRL1; symptomatic pulmonary AVMs 5.2% versus 34.4%; screen-detected 12.8% versus 54%; brain abscess 0.8% versus 7.5%.'
    },
    acvrl1Sanchez: {
      title: 'Current HHT genetic overview in Spain and its phenotypic correlation: data from RiHHTa registry',
      label: 'Sánchez-Martínez et al. · Orphanet J Rare Dis 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7275435/',
      type: 'National registry',
      note: '77 ACVRL1 and 36 ENG carriers: liver involvement, anemia, and cardiac index by gene. Table 3 gives counts over all 77 ACVRL1 carriers (pulmonary AVM 11, 14.3%; cerebral AVM 1, 1.3%; anemia 38, 49.3%); the text and abstract give 24.4%, 2%, and 56.7%, which match the same counts over smaller denominators (about 45, 50, and 67 assessed). The denominators are inferred, not stated; pulmonary imaging was not universal.'
    },
    acvrl1Sturiale: {
      title: 'Genotype-phenotype correlations and protein domain-level predictors of cerebrovascular malformations in hereditary hemorrhagic telangiectasia',
      label: 'Sturiale et al. · J Neurol 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13038781/',
      type: 'Single-center cohort',
      note: 'Abstract read. Brain AVMs in 3.6% of 83 ACVRL1 carriers; hepatic AVMs in 44.6%.'
    },
    acvrl1Revuz: {
      title: 'Pulmonary hypertension subtypes associated with hereditary haemorrhagic telangiectasia: haemodynamic profiles and survival probability',
      label: 'Revuz et al. · PLoS One 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5628806/',
      type: 'National HHT database study',
      note: '2,598 French patients with definite HHT: suspected pulmonary hypertension in 4.2%; 38 of 47 catheterized confirmed, mostly post-capillary; at least 7 with PAH (4 ACVRL1); ACVRL1 in 26 of 36 genotyped confirmed cases; PAH carried worse survival.'
    },
    acvrl1Graf: {
      title: 'Identification of rare sequence variation underlying heritable pulmonary arterial hypertension',
      label: 'Gräf et al. · Nat Commun 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5897357/',
      type: 'Case-control sequencing study',
      note: 'Whole-genome sequencing of 1,038 PAH index cases: 9 carried ACVRL1 variants (0.9%).'
    },
    acvrl1Girerd: {
      title: 'Clinical outcomes of pulmonary arterial hypertension in patients carrying an ACVRL1 (ALK1) mutation',
      label: 'Girerd et al. · Am J Respir Crit Care Med 2010',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20056902/',
      type: 'National network series with literature cases',
      note: 'Abstract read. 32 ACVRL1 carriers with PAH: mean age at diagnosis 21.8 years; PAH preceded HHT in 7 of 9 French patients; no acute vasodilator responders; shorter survival; exon 10 variants overrepresented.'
    },
    acvrl1Trembath: {
      title: 'Clinical and molecular genetic features of pulmonary hypertension in patients with hereditary hemorrhagic telangiectasia',
      label: 'Trembath et al. · N Engl J Med 2001',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11484689/',
      type: 'Family linkage study',
      note: 'Abstract read. Linkage of pulmonary hypertension with HHT to the ACVRL1 region and ACVRL1 variants in affected members of HHT families.'
    },
    acvrl1Welch: {
      title: 'Defining the clinical validity of genes reported to cause pulmonary arterial hypertension',
      label: 'Welch et al. · Genet Med 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10766870/',
      type: 'ClinGen expert panel curation',
      note: 'Abstract read. ACVRL1 is one of 12 genes with Definitive evidence for PAH.'
    },
    acvrl1ClinGen: {
      title: 'ClinGen gene-disease validity curations: ACVRL1',
      label: 'ClinGen · ACVRL1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:175',
      type: 'Curated gene resource',
      note: 'Gene-validity download read October 2026: Definitive for HHT type 2 (Hemostasis/Thrombosis panel, December 5, 2022). No PAH curation in the download.'
    },
    acvrl1EscErsPh: {
      title: '2022 ESC/ERS guidelines for the diagnosis and treatment of pulmonary hypertension',
      label: 'ESC/ERS 2022 · Pulmonary hypertension',
      url: 'https://academic.oup.com/eurheartj/article/43/38/3618/6673929',
      type: 'European professional guideline',
      note: 'Read in the EHJ text: genetic counseling section, Table 13 (ACVRL1 autosomal dominant, haploinsufficiency), Table 7 drugs with a definite PAH association (aminorex, benfluorex, dasatinib, dexfenfluramine, fenfluramine, methamphetamines, toxic rapeseed oil), the BMPR2 carrier section (yearly screening echocardiography often offered), the cardinal symptom, and the echocardiographic threshold (peak tricuspid regurgitation velocity above 2.8 m/s may suggest pulmonary hypertension). The class I, level B row on counseling and annual screening of carriers and of first-degree relatives of heritable PAH patients was read through an excerpt of the ERS summary table.'
    },
    acvrl1Dtsch: {
      title: "Hereditary hemorrhagic telangiectasia (Osler's disease): systemic, interdisciplinary, relatively common, and often missed",
      label: 'Geisthoff et al. · Dtsch Arztebl Int 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11661474/',
      type: 'Review',
      note: 'Full text read on PMC. If pulmonary malformations cannot be ruled out, antibiotic prophylaxis is recommended before procedures that can cause bacteremia (expert consensus); until a pulmonary AVM is excluded, prophylactic antibiotics for every intervention with bacteremia potential, analogous to endocarditis prevention (level of evidence III).'
    },
    acvrl1ElHarith: {
      title: 'Hereditary hemorrhagic telangiectasia is caused by the Q490X mutation of the ACVRL1 gene in a large Arab family: support of homozygous lethality',
      label: 'El-Harith et al. · Eur J Med Genet 2006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16829353/',
      type: 'Family report',
      note: 'Abstract read. Two heterozygous parents: 12 pregnancies, 3 miscarriages, 4 early neonatal deaths, 5 heterozygous survivors.'
    },
    acvrl1Mathavan: {
      title: 'Novel homozygous ACVRL1 missense variant in a family with hereditary hemorrhagic telangiectasia and pulmonary arterial hypertension: findings suggest a hypomorphic allele',
      label: 'Mathavan et al. · Front Genet 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11949910/',
      type: 'Family report',
      note: 'Abstract read. Two homozygous siblings with early PAH and diffuse pulmonary AVMs; heterozygotes mild or equivocal.'
    }
  }
};
