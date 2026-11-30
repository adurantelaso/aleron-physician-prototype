// ENG record (HHT type 1). Heterozygous page.
// Shared steps are defined once so the women's and men's plans differ only by the pregnancy step.
// Organ frequencies come from cohorts of referred families; no penetrance study of unselected carriers exists.
export default {
  symbol: 'ENG',
  genotype: 'Heterozygous',
  meta: {
    full: 'endoglin',
    sub: 'HHT type 1',
    tags: 'hereditary hemorrhagic telangiectasia HHT HHT1 Osler Rendu-Osler-Weber epistaxis nosebleeds telangiectasia pulmonary arteriovenous malformation PAVM AVM brain vascular malformation cerebral AVM liver vascular malformation GI bleeding iron deficiency anemia stroke brain abscess pulmonary arterial hypertension PAH bubble study contrast echocardiography'
  },
  summary: 'ENG variants cause hereditary hemorrhagic telangiectasia type 1: nosebleeds, telangiectasia, and arteriovenous malformations in the lungs, brain, and liver. ENG has the highest rates of pulmonary and brain malformations, which cause stroke, abscess, or hemorrhage, so screen even when only nosebleeds are present.',
  table: {
    caption: 'Bleeding and vascular malformation frequency',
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
        women: { imaged: '96.3%', dutch: 'Not available' },
        men: { imaged: '96.3%', dutch: 'Not available' }
      },
      {
        id: 'telangiectasia',
        name: 'Mucocutaneous telangiectasia',
        women: { imaged: '71.6%', dutch: 'Not available' },
        men: { imaged: '71.6%', dutch: 'Not available' }
      },
      {
        id: 'pavm',
        name: 'Pulmonary AVM',
        women: { imaged: '69.1%', dutch: '54.5%' },
        men: { imaged: '69.1%', dutch: '40.6%' }
      },
      {
        id: 'brain',
        name: 'Brain vascular malformation',
        women: { imaged: '34.0%', dutch: '14.6%' },
        men: { imaged: '34.0%', dutch: '14.6%' }
      },
      {
        id: 'liver',
        name: 'Liver vascular malformation',
        women: { imaged: '31.5%', dutch: '11.4%' },
        men: { imaged: '31.5%', dutch: '1.8%' }
      },
      {
        id: 'gi',
        name: 'GI vascular malformation',
        women: { imaged: '14.8%', dutch: 'Not available' },
        men: { imaged: '14.8%', dutch: 'Not available' }
      },
      {
        id: 'spinal',
        name: 'Spinal AVM',
        women: { imaged: '2.5%', dutch: 'Not established' },
        men: { imaged: '2.5%', dutch: 'Not established' }
      },
      {
        id: 'pah',
        name: 'Pulmonary arterial hypertension',
        women: { imaged: 'Not established', dutch: 'Not established' },
        men: { imaged: 'Not established', dutch: 'Not established' }
      }
    ],
    note: 'Share with the finding at assessment. Japanese: 162 carriers of all ages, imaged by protocol for lung and brain; liver, spine and GI not examined in all, so those figures are minimums. Dutch: 380 adults, mean age 48 years, brain and liver imaged mainly on indication. All rows pool both sexes except the Dutch pulmonary and liver malformation cells, which are by sex.'
  },
  riskDetails: {
    notes: [
      'All cohorts are referred families, not carriers found by panel screening; frequencies vary several-fold with screening method, age, and ancestry. Figures pool both sexes except the Dutch figures given for women and for men.'
    ],
    sections: [
      {
        title: 'Recurrent nosebleeds',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Japanese, 156 of 162 (96.3%), the most common symptom after age 12 years. Dutch: 97.2% of all patients, not by gene. Spanish registry: 32 of 36 at onset (88.9%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Japanese, 156 of 162 (96.3%), the most common symptom after age 12 years. Dutch: 97.2% of all patients, not by gene. Spanish registry: 32 of 36 at onset (88.9%).'
          },
          {
            label: 'By age',
            text: 'Mean onset 12 years across HHT; earlier with ENG than ACVRL1 (93 ENG, 250 ACVRL1 carriers). Japanese carriers meeting definite criteria: 6 of 14 under 6 years, 38 of 43 at 20–39 years, 51 of 52 at 40–59 years.'
          }
        ],
        sources: [ 'engKitayama', 'engLetteboer', 'engSanchez', 'engLesca', 'engGeneReviews' ]
      },
      {
        title: 'Mucocutaneous telangiectasia',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Japanese, 116 of 162 (71.6%). Spanish: 29 of 36 (80.5%). Dutch: 98.4% of all patients, not by gene. Appear later than nosebleeds.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Japanese, 116 of 162 (71.6%). Spanish: 29 of 36 (80.5%). Dutch: 98.4% of all patients, not by gene. Appear later than nosebleeds.'
          }
        ],
        sources: [ 'engKitayama', 'engSanchez', 'engLetteboer', 'engGeneReviews' ]
      },
      {
        title: 'Pulmonary AVM',
        rows: [
          {
            label: 'Women',
            text: 'Dutch women: 54.5%, against 40.6% of men (p = 0.011, not significant after correction). Sexes pooled: Japanese, 112 of 162 (69.1%); 28.6% under 6 years, 67–100% in older bands. Dutch adults (chest radiograph and blood gas screening): 167 of 343 (48.7%), 44.3% excluding probands; estimate 45–50% over 16 years. Spanish: 20 of 36 carriers (55.5%), about 71% of those screened (20 of 28, screened total derived from the reported percentage). French-Italian: symptomatic 34.4%; screening found them in 54% of asymptomatic carriers.'
          },
          {
            label: 'Men',
            text: 'Dutch men: 40.6%, against 54.5% of women (p = 0.011, not significant after correction). Sexes pooled: Japanese, 112 of 162 (69.1%); 28.6% under 6 years, 67–100% in older bands. Dutch adults (chest radiograph and blood gas screening): 167 of 343 (48.7%), 44.3% excluding probands; estimate 45–50% over 16 years. Spanish: 20 of 36 carriers (55.5%), about 71% of those screened (20 of 28, screened total derived from the reported percentage). French-Italian: symptomatic 34.4%; screening found them in 54% of asymptomatic carriers.'
          },
          { label: 'Complications', text: 'Brain abscess in 7.5% of ENG versus 0.8% of ACVRL1 carriers.' }
        ],
        sources: [ 'engKitayama', 'engLetteboer', 'engSanchez', 'engLesca' ]
      },
      {
        title: 'Brain vascular malformation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Japanese, 55 of 162 (34.0%). Italian, 53 carriers: 35.8%. Dutch: 38 of 260 (14.6%), imaging not routine after 2001; estimate 13–15%. Spanish: 3 of 36 carriers (8.3%), about 18% of those imaged (3 of 17, imaged total derived from the reported percentage). Younger age, not gene, was the only independent predictor.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Japanese, 55 of 162 (34.0%). Italian, 53 carriers: 35.8%. Dutch: 38 of 260 (14.6%), imaging not routine after 2001; estimate 13–15%. Spanish: 3 of 36 carriers (8.3%), about 18% of those imaged (3 of 17, imaged total derived from the reported percentage). Younger age, not gene, was the only independent predictor.'
          }
        ],
        sources: [ 'engKitayama', 'engSturiale', 'engLetteboer', 'engSanchez' ]
      },
      {
        title: 'Liver vascular malformation',
        rows: [
          {
            label: 'Women',
            text: 'Dutch women: 11.4%, against 1.8% of men (p = 0.035, not significant after correction). Sexes pooled: Japanese, 51 of 162 (31.5%), found later in life than pulmonary or brain malformations. Spanish: any hepatic involvement 9 of 36 (25%). Dutch: 11 of 144 (7.6%), imaged on indication; estimate 2.5–8%. French-Italian: symptomatic liver disease only in ACVRL1 carriers.'
          },
          {
            label: 'Men',
            text: 'Dutch men: 1.8%, against 11.4% of women (p = 0.035, not significant after correction). Sexes pooled: Japanese, 51 of 162 (31.5%), found later in life than pulmonary or brain malformations. Spanish: any hepatic involvement 9 of 36 (25%). Dutch: 11 of 144 (7.6%), imaged on indication; estimate 2.5–8%. French-Italian: symptomatic liver disease only in ACVRL1 carriers.'
          }
        ],
        sources: [ 'engKitayama', 'engSanchez', 'engLetteboer', 'engLesca' ]
      },
      {
        title: 'GI vascular malformation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Japanese, 24 of 162 (14.8%), mostly gastric (13.0%), endoscopy only for unexplained severe anemia. Dutch: 56 of 78 endoscoped for anemia or bleeding (71.8%), not a carrier frequency. French-Italian: GI bleeding in 6.5% of ENG versus 16.4% of ACVRL1 carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Japanese, 24 of 162 (14.8%), mostly gastric (13.0%), endoscopy only for unexplained severe anemia. Dutch: 56 of 78 endoscoped for anemia or bleeding (71.8%), not a carrier frequency. French-Italian: GI bleeding in 6.5% of ENG versus 16.4% of ACVRL1 carriers.'
          }
        ],
        sources: [ 'engKitayama', 'engLetteboer', 'engLesca', 'engGeneReviews' ]
      },
      {
        title: 'Spinal AVM',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Japanese, 4 of 162 (2.5%), more than earlier reports. Not established elsewhere.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Japanese, 4 of 162 (2.5%), more than earlier reports. Not established elsewhere.'
          }
        ],
        sources: [ 'engKitayama' ]
      },
      {
        title: 'Pulmonary arterial hypertension',
        rows: [
          {
            label: 'Women',
            text: 'Not established for ENG. Sexes pooled: 2,598 French patients with definite HHT: PAH confirmed by catheterization in at least 7 (0.26%): 4 ACVRL1, 2 ENG, 1 SMAD4; most pulmonary hypertension in HHT was post-capillary. 6 of 1,038 sequenced PAH index cases carried ENG variants. ClinGen expert panel: Definitive for PAH.'
          },
          {
            label: 'Men',
            text: 'Not established for ENG. Sexes pooled: 2,598 French patients with definite HHT: PAH confirmed by catheterization in at least 7 (0.26%): 4 ACVRL1, 2 ENG, 1 SMAD4; most pulmonary hypertension in HHT was post-capillary. 6 of 1,038 sequenced PAH index cases carried ENG variants. ClinGen expert panel: Definitive for PAH.'
          }
        ],
        sources: [ 'engRevuz', 'engGraf', 'engWelch' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate screening, iron, and precautions here; refer malformations and pregnancy planning.',
      summary: 'Embolization, neurovascular care, and refractory bleeding go to specialists.',
      steps: [
        {
          title: 'Screen lungs and brain',
          decision: 'ENG has the highest yield of pulmonary and brain malformations.',
          actions: [
            [
              'At result',
              'Bubble study (transthoracic contrast echocardiography) for pulmonary AVMs.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'Bubble study positive',
              'Chest CT to confirm and size; refer to an HHT center.',
              [ 'engHhtGuideline' ]
            ],
            [ 'Bubble study negative', 'Repeat every 5 years in adults.', [ 'engGeneReviews' ] ],
            [
              'At result, adults',
              'One brain MRI with and without contrast, with blood-sensitive sequences. No routine adult repeat after a normal study.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Check iron and blood count yearly',
          decision: 'Treat iron deficiency here; escalate when oral iron fails.',
          actions: [
            [
              'Every year, all adults',
              'Complete blood count and ferritin, with or without reported bleeding (strong recommendation).',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'Anemic with normal ferritin',
              'Add serum iron, TIBC, and transferrin saturation; consider hematology.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Iron deficiency or anemia',
              'Oral iron 35–65 mg elemental daily, 2 hours before or 1 hour after meals. If hemoglobin rises less than 10 g/L, try alternate-day dosing or another preparation.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Oral iron fails, or severe anemia',
              'Intravenous iron (such as 1 g total). If still inadequate, look for other causes and GI bleeding.',
              [ 'engHhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Offer liver screening',
          decision: 'Less common than with ACVRL1; most never need treatment.',
          actions: [
            [
              'Adults, at result',
              'Liver Doppler ultrasound (weak recommendation), or history, examination, and liver tests.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Heart failure, pulmonary hypertension, raised cardiac biomarkers, abnormal liver tests, abdominal pain, portal hypertension, or encephalopathy',
              'Doppler ultrasound, multiphase CT, or contrast MRI, plus echocardiography; refer to an HHT center.',
              [ 'engHhtGuideline' ]
            ],
            [ 'Any liver evaluation', 'Do not biopsy the liver.', [ 'engHhtGuideline', 'engGeneReviews' ] ]
          ]
        },
        {
          title: 'Chart procedure and drug precautions',
          decision: 'Lifelong with any documented pulmonary AVM, treated or untreated; antibiotic prophylaxis also until screening excludes one.',
          actions: [
            [
              'Documented pulmonary AVM, treated or untreated',
              'For life, including after embolization: antibiotic prophylaxis before dental and other procedures with bacteremia risk, extra care to keep air out of every intravenous line (air filter where available), and no scuba diving (Faughnan 2020, I4).',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'Pulmonary AVM not yet excluded by screening',
              'Antibiotic prophylaxis before dental and other procedures with bacteremia risk until screening excludes a pulmonary AVM (expert consensus). Scuba diving only after a bubble study within the last 5 years shows no right-to-left shunt (GeneReviews).',
              [ 'engDtsch', 'engGeneReviews' ]
            ],
            [
              'Indication for anticoagulation or antiplatelet therapy',
              'Do not withhold it for HHT; weigh bleeding risk and avoid combined antithrombotics where possible.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Significant nose or GI bleeding',
              'Avoid NSAIDs, including aspirin, unless otherwise required.',
              [ 'engGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Treat nosebleeds in steps',
          decision: 'Refer to HHT-experienced otolaryngology when first-line care fails.',
          actions: [
            [
              'Any HHT nosebleeds',
              'Saline spray or gel, typically twice daily (strong recommendation). Avoid vigorous nose blowing, picking, heavy lifting, and straining.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [ 'Not controlled', 'Oral tranexamic acid (strong recommendation).', [ 'engHhtGuideline' ] ],
            [
              'Still not controlled, or patient wants treatment',
              'Otolaryngology for ablation, antiangiogenic therapy, septodermoplasty, or nasal closure; they also review any nasal surgery.',
              [ 'engHhtGuideline' ]
            ],
            [ 'Acute bleed needing packing', 'Low-pressure or lubricated packing.', [ 'engHhtGuideline' ] ]
          ]
        },
        {
          title: 'Review for pulmonary hypertension yearly',
          decision: 'Pulmonary arterial hypertension is uncommon with ENG but recognized.',
          actions: [
            [
              'At result and yearly',
              'ESC/ERS 2022 recommends PAH counseling and annual screening for carriers of PAH-causing variants, ENG included (class I, level B); HHT guidelines do not address it. A reasonable approach is a yearly review for breathlessness on less exertion, with peak tricuspid regurgitation velocity reported on any echocardiogram; discuss a periodic screening echocardiogram with the HHT center.',
              [ 'engEscErsPh', 'engWelch', 'engHhtGuideline' ]
            ],
            [
              'New exertional breathlessness, or tricuspid regurgitation velocity above 2.8 m/s',
              'Refer to a pulmonary hypertension center for right heart catheterization, co-managed with the HHT center; pressure is often post-capillary from liver shunting and treated differently.',
              [ 'engEscErsPh', 'engRevuz', 'engHhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Refer to an HHT center',
          decision: 'The center leads malformation treatment; track its plan here.',
          actions: [
            [
              'Clinical genetics or HHT center',
              'Confirm the classification; a causative ENG variant establishes HHT, a variant of uncertain significance does not.',
              [ 'engHhtGuideline', 'engCuracao', 'acmg' ]
            ],
            [ 'Every year', 'Review for complications, here with HHT center input.', [ 'engGeneReviews' ] ],
            [
              'Pulmonary AVM confirmed',
              'Transcatheter embolization at the HHT center when indicated, then lifelong follow-up of treated and untreated pulmonary AVMs to detect growth or reperfusion (Faughnan 2020, I5).',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'Brain vascular malformation',
              'Neurovascular center for invasive testing and management, including acute hemorrhage.',
              [ 'engHhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Untreated pulmonary or brain malformations make pregnancy high risk.',
          actions: [
            [
              'Considering pregnancy',
              'Screen for and treat malformations first. Discuss preconception options, including preimplantation testing (strong recommendation).',
              [ 'engGeneReviews', 'engHhtGuideline' ]
            ],
            [
              'Pregnant, not recently screened',
              'Asymptomatic: bubble study or low-dose noncontrast chest CT early in the second trimester. Symptomatic: low-dose chest CT at any stage. Treat pulmonary AVMs from the second trimester unless needed sooner.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Untreated malformations, or not recently screened',
              'Care at a tertiary center with a multidisciplinary HHT-experienced team.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Symptoms of a brain malformation',
              'MRI without gadolinium, planned for the second trimester. No brain screening if asymptomatic; defer treating a known asymptomatic malformation until after delivery.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Delivery',
              'Do not withhold an epidural; spinal screening is not required. Brain malformations without high-risk features allow vaginal delivery.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Anemia in pregnancy',
              'Iron first; transfusion if a quick rise is needed.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Act on bleeding and neurologic symptoms',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Anemia out of proportion to nosebleeds, or suspected GI bleeding',
              'Upper endoscopy, then capsule endoscopy if negative. Colonoscopy only under colorectal screening criteria. GI bleeding is rare before age 50 years.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'GI bleeding needing intravenous iron or transfusion',
              'HHT-experienced gastroenterology or hematology for antiangiogenic therapy such as intravenous bevacizumab; oral antifibrinolytics for mild bleeding; argon plasma coagulation sparingly.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Sudden headache, focal deficit, seizure, or fever with neurologic symptoms',
              'Emergency evaluation for brain abscess, paradoxical stroke, or hemorrhage.',
              [ 'engLesca', 'engGeneReviews' ]
            ],
            [
              'Clinical genetics',
              'Offer familial variant testing to first-degree relatives; each child has a 50% chance and is treated as affected until tested.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'Children who carry the variant',
              'Pediatric HHT care: pulmonary AVM screening (bubble study, or chest radiograph with oximetry) at diagnosis and typically every 5 years; brain MRI at diagnosis, which GeneReviews repeats by age 18–20 years.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate screening, iron, and precautions here; refer malformation treatment.',
      summary: 'Embolization, neurovascular care, and refractory bleeding go to specialists.',
      steps: [
        {
          title: 'Screen lungs and brain',
          decision: 'ENG has the highest yield of pulmonary and brain malformations.',
          actions: [
            [
              'At result',
              'Bubble study (transthoracic contrast echocardiography) for pulmonary AVMs.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'Bubble study positive',
              'Chest CT to confirm and size; refer to an HHT center.',
              [ 'engHhtGuideline' ]
            ],
            [ 'Bubble study negative', 'Repeat every 5 years in adults.', [ 'engGeneReviews' ] ],
            [
              'At result, adults',
              'One brain MRI with and without contrast, with blood-sensitive sequences. No routine adult repeat after a normal study.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Check iron and blood count yearly',
          decision: 'Treat iron deficiency here; escalate when oral iron fails.',
          actions: [
            [
              'Every year, all adults',
              'Complete blood count and ferritin, with or without reported bleeding (strong recommendation).',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'Anemic with normal ferritin',
              'Add serum iron, TIBC, and transferrin saturation; consider hematology.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Iron deficiency or anemia',
              'Oral iron 35–65 mg elemental daily, 2 hours before or 1 hour after meals. If hemoglobin rises less than 10 g/L, try alternate-day dosing or another preparation.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Oral iron fails, or severe anemia',
              'Intravenous iron (such as 1 g total). If still inadequate, look for other causes and GI bleeding.',
              [ 'engHhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Offer liver screening',
          decision: 'Less common than with ACVRL1; most never need treatment.',
          actions: [
            [
              'Adults, at result',
              'Liver Doppler ultrasound (weak recommendation), or history, examination, and liver tests.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Heart failure, pulmonary hypertension, raised cardiac biomarkers, abnormal liver tests, abdominal pain, portal hypertension, or encephalopathy',
              'Doppler ultrasound, multiphase CT, or contrast MRI, plus echocardiography; refer to an HHT center.',
              [ 'engHhtGuideline' ]
            ],
            [ 'Any liver evaluation', 'Do not biopsy the liver.', [ 'engHhtGuideline', 'engGeneReviews' ] ]
          ]
        },
        {
          title: 'Chart procedure and drug precautions',
          decision: 'Lifelong with any documented pulmonary AVM, treated or untreated; antibiotic prophylaxis also until screening excludes one.',
          actions: [
            [
              'Documented pulmonary AVM, treated or untreated',
              'For life, including after embolization: antibiotic prophylaxis before dental and other procedures with bacteremia risk, extra care to keep air out of every intravenous line (air filter where available), and no scuba diving (Faughnan 2020, I4).',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'Pulmonary AVM not yet excluded by screening',
              'Antibiotic prophylaxis before dental and other procedures with bacteremia risk until screening excludes a pulmonary AVM (expert consensus). Scuba diving only after a bubble study within the last 5 years shows no right-to-left shunt (GeneReviews).',
              [ 'engDtsch', 'engGeneReviews' ]
            ],
            [
              'Indication for anticoagulation or antiplatelet therapy',
              'Do not withhold it for HHT; weigh bleeding risk and avoid combined antithrombotics where possible.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Significant nose or GI bleeding',
              'Avoid NSAIDs, including aspirin, unless otherwise required.',
              [ 'engGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Treat nosebleeds in steps',
          decision: 'Refer to HHT-experienced otolaryngology when first-line care fails.',
          actions: [
            [
              'Any HHT nosebleeds',
              'Saline spray or gel, typically twice daily (strong recommendation). Avoid vigorous nose blowing, picking, heavy lifting, and straining.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [ 'Not controlled', 'Oral tranexamic acid (strong recommendation).', [ 'engHhtGuideline' ] ],
            [
              'Still not controlled, or patient wants treatment',
              'Otolaryngology for ablation, antiangiogenic therapy, septodermoplasty, or nasal closure; they also review any nasal surgery.',
              [ 'engHhtGuideline' ]
            ],
            [ 'Acute bleed needing packing', 'Low-pressure or lubricated packing.', [ 'engHhtGuideline' ] ]
          ]
        },
        {
          title: 'Review for pulmonary hypertension yearly',
          decision: 'Pulmonary arterial hypertension is uncommon with ENG but recognized.',
          actions: [
            [
              'At result and yearly',
              'ESC/ERS 2022 recommends PAH counseling and annual screening for carriers of PAH-causing variants, ENG included (class I, level B); HHT guidelines do not address it. A reasonable approach is a yearly review for breathlessness on less exertion, with peak tricuspid regurgitation velocity reported on any echocardiogram; discuss a periodic screening echocardiogram with the HHT center.',
              [ 'engEscErsPh', 'engWelch', 'engHhtGuideline' ]
            ],
            [
              'New exertional breathlessness, or tricuspid regurgitation velocity above 2.8 m/s',
              'Refer to a pulmonary hypertension center for right heart catheterization, co-managed with the HHT center; pressure is often post-capillary from liver shunting and treated differently.',
              [ 'engEscErsPh', 'engRevuz', 'engHhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Refer to an HHT center',
          decision: 'The center leads malformation treatment; track its plan here.',
          actions: [
            [
              'Clinical genetics or HHT center',
              'Confirm the classification; a causative ENG variant establishes HHT, a variant of uncertain significance does not.',
              [ 'engHhtGuideline', 'engCuracao', 'acmg' ]
            ],
            [ 'Every year', 'Review for complications, here with HHT center input.', [ 'engGeneReviews' ] ],
            [
              'Pulmonary AVM confirmed',
              'Transcatheter embolization at the HHT center when indicated, then lifelong follow-up of treated and untreated pulmonary AVMs to detect growth or reperfusion (Faughnan 2020, I5).',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'Brain vascular malformation',
              'Neurovascular center for invasive testing and management, including acute hemorrhage.',
              [ 'engHhtGuideline' ]
            ]
          ]
        },
        {
          title: 'Act on bleeding and neurologic symptoms',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Anemia out of proportion to nosebleeds, or suspected GI bleeding',
              'Upper endoscopy, then capsule endoscopy if negative. Colonoscopy only under colorectal screening criteria. GI bleeding is rare before age 50 years.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'GI bleeding needing intravenous iron or transfusion',
              'HHT-experienced gastroenterology or hematology for antiangiogenic therapy such as intravenous bevacizumab; oral antifibrinolytics for mild bleeding; argon plasma coagulation sparingly.',
              [ 'engHhtGuideline' ]
            ],
            [
              'Sudden headache, focal deficit, seizure, or fever with neurologic symptoms',
              'Emergency evaluation for brain abscess, paradoxical stroke, or hemorrhage.',
              [ 'engLesca', 'engGeneReviews' ]
            ],
            [
              'Clinical genetics',
              'Offer familial variant testing to first-degree relatives; each child has a 50% chance and is treated as affected until tested.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Discuss preconception options, including preimplantation testing (strong recommendation).',
              [ 'engGeneReviews', 'engHhtGuideline' ]
            ],
            [
              'Children who carry the variant',
              'Pediatric HHT care: pulmonary AVM screening (bubble study, or chest radiograph with oximetry) at diagnosis and typically every 5 years; brain MRI at diagnosis, which GeneReviews repeats by age 18–20 years.',
              [ 'engHhtGuideline', 'engGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No adult screening for spinal malformations or GI telangiectasia. Juvenile polyposis evidence for ENG is Limited; no polyp surveillance for ENG alone.',
    sources: [ 'engHhtGuideline', 'engClinGen', 'engF5Spinal' ]
  },
  otherGuidance: null,
  closingNote: "After pulmonary AVM embolization, follow the HHT center's imaging schedule; intervals vary between centers.",
  details: [
    {
      title: 'Severity',
      text: 'Complications can be sudden: stroke and brain abscess from pulmonary shunting, brain hemorrhage, and high-output heart failure from liver malformations. Nose and GI bleeding cause iron deficiency anemia, typically in adults. Diagnosis is often delayed.',
      sources: [ 'engGeneReviews', 'engHhtGuideline', 'engLesca' ]
    },
    {
      title: 'Diagnosis',
      text: 'Curaçao criteria: recurrent nosebleeds, telangiectasia at characteristic sites, visceral malformations, and a first-degree relative with HHT; three make it definite, two possible. A causative ENG variant alone establishes the diagnosis, even without symptoms.',
      sources: [ 'engCuracao', 'engHhtGuideline', 'engGeneReviews' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for HHT type 1 (December 2022), Limited for juvenile polyposis. ENG, ACVRL1, and SMAD4 account for 97% of definite clinical HHT.',
      sources: [ 'engClinGen', 'engWelch', 'engHhtGuideline' ]
    },
    {
      title: 'ENG compared with ACVRL1',
      text: 'ENG: several-fold more pulmonary and brain malformations, earlier nosebleeds, more brain abscess. ACVRL1: more liver malformations, GI bleeding, and PAH. Screening is the same.',
      sources: [ 'engKitayama', 'engLetteboer', 'engLesca' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Pulmonary AVMs: embolization, usually when a feeding artery is about 2–3 mm or more. High-risk brain malformations: neurovascular centers. Symptomatic liver malformations: tailored medical therapy; intravenous bevacizumab for refractory high-output heart failure (improvement in about 80% in small series); transplant for refractory complications (5–10-year survival 82–92%). Avoid hepatic artery embolization.',
      sources: [ 'engHhtGuideline', 'engGeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan on this page. No living person with two ENG pathogenic variants is described; a consanguineous family had no live homozygous member, consistent with lethality. If both partners carry ENG variants, refer to clinical genetics before pregnancy.',
    sources: [ 'engKarabegovic', 'engGeneReviews' ]
  },
  notes: [
    "The plan follows the Second International HHT Guidelines (Faughnan 2020), read in full from the authors' copy, including the first-guideline recommendations on diagnosis, brain malformations, and pulmonary AVMs that its Table carries forward unchanged. The adult 5-year bubble-study interval, the yearly labs, and the scuba exception come from GeneReviews (McDonald, Gossage, Stevenson; revision February 19, 2026), read as its published summary through the Europe PMC record because NCBI Bookshelf showed a bot check.",
    'The pulmonary hypertension step rests on the 2022 ESC/ERS pulmonary hypertension guideline. Its genetics section, gene table, and drug table were read in the European Heart Journal text; the class I, level B row on counseling and annual screening of carriers was read only through an excerpt of the ERS summary table, because the recommendation tables are images. No HHT guideline sets a pulmonary hypertension screening schedule, so the yearly symptom review with tricuspid regurgitation velocity reported on any echocardiogram, and a periodic screening echocardiogram agreed with the HHT center, is a proposal. The British Thoracic Society clinical statement on pulmonary AVMs was not read.',
    "Organ frequencies come from referred families and vary with screening method; the French-Italian cohort (Lesca 2007) was read as an abstract. Figures are point frequencies at assessment, not remaining risk at the patient's age.",
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'engHhtGuideline', 'engGeneReviews', 'engEscErsPh', 'engLesca' ],
  sources: {
    engHhtGuideline: {
      title: 'Second International Guidelines for the Diagnosis and Management of Hereditary Hemorrhagic Telangiectasia',
      label: 'Faughnan et al. · Ann Intern Med 2020',
      url: 'https://www.acpjournals.org/doi/10.7326/M20-1443',
      type: 'International guideline (GRADE)',
      note: "Read in full from the authors' copy hosted by ERN-ITHACA. Supports iron and anemia testing in all adults (C1) and iron dosing (C2), anticoagulation guidance (C5, C6), epistaxis steps (A1–A10), GI bleeding workup and therapy (B1–B6), liver screening by Doppler ultrasound (D1, weak), diagnostic liver imaging (D2), no liver biopsy (D7), no hepatic artery embolization (D8), pediatric screening every 5 years (E1–E5), pregnancy (F1–F6), and the carried-forward first-guideline recommendations: diagnosis (G1–G5), brain MRI in adults (H1) and neurovascular referral (H2–H4), and pulmonary AVM screening by contrast echocardiography, embolization, prophylaxis, air filters, no scuba, and follow-up (I1–I5)."
    },
    engF5Spinal: {
      title: 'Second International HHT Guidelines: recommendation F5 on epidurals and spinal malformations',
      label: 'Faughnan et al. · Ann Intern Med 2020 · F5',
      url: 'https://www.acpjournals.org/doi/10.7326/M20-1443',
      type: 'International guideline (GRADE)',
      note: 'Screening for spinal vascular malformations is not required before an epidural (strong recommendation, low-quality evidence).'
    },
    engGeneReviews: {
      title: 'Hereditary Hemorrhagic Telangiectasia',
      label: 'GeneReviews · HHT · 2026',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1351/',
      type: 'Clinical reference · Revision February 19, 2026',
      note: 'Summary read through Europe PMC (PMID 20301525); full text not accessed. Supports yearly review, yearly hemoglobin, hematocrit, and ferritin, contrast echocardiography every 5 years in adults, brain MRI timing, hepatic imaging in adults, GI bleeding rare before 50 years, antibiotic prophylaxis and air filters with shunting, agents and activities to avoid, the scuba exception, pregnancy management, and testing of at-risk relatives.'
    },
    engCuracao: {
      title: 'Diagnostic criteria for hereditary hemorrhagic telangiectasia (Rendu-Osler-Weber syndrome)',
      label: 'Shovlin et al. · Am J Med Genet 2000',
      url: 'https://pubmed.ncbi.nlm.nih.gov/10751092/',
      type: 'International diagnostic criteria',
      note: 'Abstract read. Four Curaçao criteria; three make the diagnosis definite, two possible; children of affected people remain at risk because of age-related penetrance.'
    },
    engKitayama: {
      title: 'Mutational and clinical spectrum of Japanese patients with hereditary hemorrhagic telangiectasia',
      label: 'Kitayama et al. · BMC Med Genomics 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8647423/',
      type: 'National referral cohort',
      note: '162 ENG and 97 ACVRL1 carriers from 150 families; lung and brain imaged by protocol, liver, spine, and GI examined in a subset (GI endoscopy only for unexplained severe anemia), with all carriers as the denominator; organ frequencies by gene and counts by age band. No p-values or comparison with non-carriers.'
    },
    engLetteboer: {
      title: 'Genotype-phenotype relationship in hereditary haemorrhagic telangiectasia',
      label: 'Letteboer et al. · J Med Genet 2006',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2563220/',
      type: 'National referral cohort',
      note: '584 Dutch adults over 16 years (380 HHT1, 128 HHT2); organ frequencies by gene and sex, with and without probands. Lung screening by chest radiograph and blood gas; brain and liver imaged mainly on indication.'
    },
    engLesca: {
      title: 'Genotype-phenotype correlations in hereditary hemorrhagic telangiectasia: data from the French-Italian HHT network',
      label: 'Lesca et al. · Genet Med 2007',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17224686/',
      type: 'Bi-national cohort',
      note: 'Abstract read. 93 ENG and 250 ACVRL1 carriers: later and incompletely penetrant epistaxis with ACVRL1; symptomatic pulmonary AVMs 34.4% versus 5.2%; screen-detected pulmonary AVMs 54% versus 12.8%; brain abscess 7.5% versus 0.8%; GI bleeding 6.5% versus 16.4%; symptomatic liver disease only with ACVRL1.'
    },
    engSanchez: {
      title: 'Current HHT genetic overview in Spain and its phenotypic correlation: data from RiHHTa registry',
      label: 'Sánchez-Martínez et al. · Orphanet J Rare Dis 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7275435/',
      type: 'National registry',
      note: '36 ENG and 77 ACVRL1 carriers. Table 3 gives pulmonary and brain AVM frequencies over all carriers (55.5% and 8.3% for ENG); the text gives 71.4% and 17.6%, which match the same counts over smaller denominators (20 of 28, 3 of 17), taken to be those screened; the paper does not state these denominators.'
    },
    engSturiale: {
      title: 'Genotype-phenotype correlations and protein domain-level predictors of cerebrovascular malformations in hereditary hemorrhagic telangiectasia',
      label: 'Sturiale et al. · J Neurol 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13038781/',
      type: 'Single-center cohort',
      note: 'Abstract read. 142 genetically confirmed patients: brain AVMs in 35.8% of 53 ENG versus 3.6% of 83 ACVRL1 carriers; younger age was the only independent predictor.'
    },
    engRevuz: {
      title: 'Pulmonary hypertension subtypes associated with hereditary haemorrhagic telangiectasia: haemodynamic profiles and survival probability',
      label: 'Revuz et al. · PLoS One 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5628806/',
      type: 'National HHT database study',
      note: '2,598 French patients with definite HHT: suspected pulmonary hypertension (echocardiographic systolic pressure 40 mmHg or more) in 4.2%; 38 of 47 catheterized confirmed, mostly post-capillary; at least 7 with PAH (2 ENG); PAH carried worse survival.'
    },
    engGraf: {
      title: 'Identification of rare sequence variation underlying heritable pulmonary arterial hypertension',
      label: 'Gräf et al. · Nat Commun 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5897357/',
      type: 'Case-control sequencing study',
      note: 'Whole-genome sequencing of 1,038 PAH index cases: 6 carried ENG variants (0.6%).'
    },
    engWelch: {
      title: 'Defining the clinical validity of genes reported to cause pulmonary arterial hypertension',
      label: 'Welch et al. · Genet Med 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10766870/',
      type: 'ClinGen expert panel curation',
      note: 'Abstract read. ENG is one of 12 genes with Definitive evidence for PAH.'
    },
    engClinGen: {
      title: 'ClinGen gene-disease validity curations: ENG',
      label: 'ClinGen · ENG',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:3349',
      type: 'Curated gene resource',
      note: 'Gene-validity download read October 2026: Definitive for HHT type 1 (Hemostasis/Thrombosis panel, December 5, 2022); Limited for juvenile polyposis syndrome (Hereditary Cancer panel, December 30, 2022). No PAH curation in the download.'
    },
    engEscErsPh: {
      title: '2022 ESC/ERS guidelines for the diagnosis and treatment of pulmonary hypertension',
      label: 'ESC/ERS 2022 · Pulmonary hypertension',
      url: 'https://academic.oup.com/eurheartj/article/43/38/3618/6673929',
      type: 'European professional guideline',
      note: 'Genetic counseling section, Table 13 (ENG listed with HHT), Table 7 drugs, the BMPR2 carrier section, the cardinal symptom (breathlessness on progressively less exertion), and the echocardiographic threshold (peak tricuspid regurgitation velocity above 2.8 m/s may suggest pulmonary hypertension; velocity preferred over estimated systolic pressure) read in the EHJ text. The row recommending counseling about PAH risk and annual screening for carriers of PAH-causing variants (class I, level B) was read through an excerpt of the ERS summary table; the recommendation tables themselves are images.'
    },
    engDtsch: {
      title: "Hereditary hemorrhagic telangiectasia (Osler's disease): systemic, interdisciplinary, relatively common, and often missed",
      label: 'Geisthoff et al. · Dtsch Arztebl Int 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11661474/',
      type: 'Review',
      note: 'Full text read on PMC. If pulmonary malformations cannot be ruled out, antibiotic prophylaxis is recommended before procedures that can cause bacteremia (expert consensus); until a pulmonary AVM is excluded, prophylactic antibiotics for every intervention with bacteremia potential, analogous to endocarditis prevention (level of evidence III).'
    },
    engKarabegovic: {
      title: 'No live individual homozygous for a novel endoglin mutation was found in a consanguineous Arab family with hereditary haemorrhagic telangiectasia',
      label: 'Karabegovic et al. · J Med Genet 2004',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1735618/',
      type: 'Family report',
      note: 'Title and record read; no abstract available. No living ENG homozygote in a consanguineous family.'
    }
  }
};
