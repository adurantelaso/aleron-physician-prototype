// COL3A1 record for the Aleron 163-gene reference. Heterozygous page (vascular Ehlers-Danlos syndrome).
// Shared plan steps are defined once so the women's and men's plans stay identical
// except for the pregnancy step.
export default {
  symbol: 'COL3A1',
  meta: {
    full: 'Collagen type III alpha 1 chain',
    sub: 'Vascular Ehlers-Danlos syndrome',
    tags: 'Vascular EDS Ehlers-Danlos arterial dissection rupture aneurysm aorta bowel perforation uterine rupture pregnancy celiprolol connective tissue'
  },
  genotype: 'Heterozygous',
  summary: 'Vascular Ehlers-Danlos syndrome: arteries, colon, and pregnant uterus can rupture without warning, often in young adults and often without prior dilation. Null variants run a milder, later course, but none is risk-free.',
  table: {
    caption: 'Arterial, bowel, and pregnancy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'by40', label: 'Risk by age 40, diagnosed (%)' },
      { key: 'seen', label: 'Frequency, diagnosed cohorts (%)' }
    ],
    rows: [
      {
        id: 'first-complication',
        name: 'First major complication (arterial, bowel, or organ rupture)',
        women: { by40: 'More than 80%', seen: 'Not established' },
        men: { by40: 'More than 80%', seen: 'Not established' }
      },
      {
        id: 'arterial-lesion',
        name: 'Arterial aneurysm, dissection, or rupture, any site',
        women: { by40: 'Not established', seen: '82%' },
        men: { by40: 'Not established', seen: '82%' }
      },
      {
        id: 'aortic-iliac',
        name: 'Aortic, iliac, or visceral artery disease',
        women: { by40: 'Not established', seen: '58%' },
        men: { by40: 'Not established', seen: '74%' }
      },
      {
        id: 'cervical',
        name: 'Cervical or other supra-aortic artery lesion',
        women: { by40: '42%', seen: '57%' },
        men: { by40: '42%', seen: '57%' }
      },
      {
        id: 'colon',
        name: 'Colonic perforation',
        women: { by40: 'Not established', seen: '22%' },
        men: { by40: 'Not established', seen: '22%' }
      },
      {
        id: 'lung',
        name: 'Pneumothorax, hemothorax, or hemoptysis',
        women: { by40: 'Not established', seen: '18%' },
        men: { by40: 'Not established', seen: '18%' }
      },
      {
        id: 'pregnancy-death',
        name: 'Pregnancy-related death, per delivery',
        women: { by40: 'Not established', seen: '5.3% (protein-altering variants)' },
        men: null
      },
      {
        id: 'uterine',
        name: 'Uterine rupture, per delivery',
        women: { by40: 'Not established', seen: '2.6%' },
        men: null
      },
      {
        id: 'death',
        name: 'Death from any cause',
        women: { by40: 'Not established', seen: '20%' },
        men: { by40: 'Not established', seen: '32%' }
      }
    ],
    note: 'Referral cohorts found through a complication or affected relative. Frequency is at last report. Aortic, iliac, or visceral disease and death were published by sex. First major complication, any-site arterial lesion, supra-aortic lesion, colonic perforation, and lung rows pool both sexes. Evidence gives early death by sex for first major complication. Pregnancy death: one pedigree review; 4.9% across all variant types, no deaths in 51 pregnancies with null variants (Evidence). Median survival about 51 years.'
  },
  riskDetails: {
    notes: [
      'All figures come from referral cohorts, mostly dominant-negative variants; none describes a carrier found by panel testing without features. No published OR.',
      'A French referral cohort of 144 patients (90.3% eventually on celiprolol) reported 71.6% (95% CI 50–90%) overall survival after a median 5.3 years.'
    ],
    sections: [
      {
        title: 'First major complication',
        rows: [
          {
            label: 'Women',
            text: 'Death before age 20 years about one third as often as in men. Sexes pooled: 25% by age 20 years and more than 80% by age 40 years (220 index patients); 12–24% by age 20 years elsewhere. Mean age at first major complication 31 years. Bowel rupture about a quarter of complications, rarely fatal.'
          },
          {
            label: 'Men',
            text: 'Death before age 20 years three times more often than in women. Sexes pooled: 25% by age 20 years and more than 80% by age 40 years (220 index patients); 12–24% by age 20 years elsewhere. Mean age at first major complication 31 years. Bowel rupture about a quarter of complications, rarely fatal.'
          },
          {
            label: 'By variant type',
            text: 'Null variants: first complication almost 15 years later; 28% of relatives had a complication and 30% minor features; some event-free into their seventies or eighties (54 people).'
          }
        ],
        sources: [ 'col3a1Pepin2000', 'col3a1ClinGenAction', 'col3a1Leistritz' ]
      },
      {
        title: 'Arterial aneurysm, dissection, or rupture, any site',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 82.4% of 330 French adults on systematic imaging: 83.5% medium arteries only, 3.3% aorta only, 13.2% both. 61.6% of 86 US patients over a median 7.5 years; 37.4% of events emergencies; mesenteric 31.7%, cerebrovascular 16.5%, iliac 16.5%, renal 12.2%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 82.4% of 330 French adults on systematic imaging: 83.5% medium arteries only, 3.3% aorta only, 13.2% both. 61.6% of 86 US patients over a median 7.5 years; 37.4% of events emergencies; mesenteric 31.7%, cerebrovascular 16.5%, iliac 16.5%, renal 12.2%.'
          },
          {
            label: 'By variant type',
            text: 'More lesions with dominant-negative variants, especially supra-aortic and renal. Median age at first arterial pathology 30 years with glycine substituted by a large amino acid versus 36 years otherwise (P = .065).'
          }
        ],
        sources: [ 'col3a1Adham2022', 'col3a1Shalhub2019' ]
      },
      {
        title: 'Aortic, iliac, or visceral artery disease',
        rows: [
          {
            label: 'Women',
            text: '57.9% of 309 women (557-patient natural history study). Carotid-cavernous fistula and spontaneous coronary artery dissection more frequent in women.'
          },
          {
            label: 'Men',
            text: '74.2% of 248 men (P < .001); mean age at first aortopathy or arteriopathy diagnosis 34.4 versus 37.3 years in women (P = .057), with earlier onset in men by Kaplan-Meier analysis (P < .001).'
          },
          {
            label: 'Any aortic lesion',
            text: '16.5% of French adults with arterial lesions (3.3% aorta only, 13.2% aorta plus medium arteries); no excess with null variants after age adjustment.'
          }
        ],
        sources: [ 'col3a1Elhance', 'col3a1Adham2022' ]
      },
      {
        title: 'Cervical or other supra-aortic artery lesion',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 56.9% of 144 patients, 41.7% by age 40 years. 183 lesions: 132 dissections, 33 aneurysms; internal carotid 56.3%, vertebral 28.9%. TIA or stroke in 19.5%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 56.9% of 144 patients, 41.7% by age 40 years. 183 lesions: 132 dissections, 33 aneurysms; internal carotid 56.3%, vertebral 28.9%. TIA or stroke in 19.5%.'
          },
          { label: 'By variant type', text: 'Less frequent with null variants (P = .008).' }
        ],
        sources: [ 'col3a1Cervical' ]
      },
      {
        title: 'Colonic perforation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 30 of 133 confirmed patients (22%), 15 men; 14 (47%) reperforated. Reviews: gastrointestinal rupture 13.4–25%, 0–16.3% of deaths.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 30 of 133 confirmed patients (22%), 15 men; 14 (47%) reperforated. Reviews: gastrointestinal rupture 13.4–25%, 0–16.3% of deaths.'
          },
          { label: 'By variant type', text: 'Less frequent with null variants.' }
        ],
        sources: [ 'col3a1Colon', 'col3a1ClinGenAction' ]
      },
      {
        title: 'Pneumothorax, hemothorax, or hemoptysis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 24 of 136 (17.6%): 17 pneumothorax, 4 hemothorax, 3 hemoptysis; CT lung abnormalities in 57.3%, mostly emphysema. Spontaneous pneumothorax 12% elsewhere.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 24 of 136 (17.6%): 17 pneumothorax, 4 hemothorax, 3 hemoptysis; CT lung abnormalities in 57.3%, mostly emphysema. Spontaneous pneumothorax 12% elsewhere.'
          }
        ],
        sources: [ 'col3a1Lung', 'col3a1ClinGenAction' ]
      },
      {
        title: 'Pregnancy-related death, per delivery',
        rows: [
          {
            label: 'Women',
            text: 'One pedigree review: 30 deaths in 565 deliveries (5.3%) with protein-altering variants; the same 30 deaths in 616 delivered pregnancies of 283 women (4.9%) across all variant types. Series range 4–25%. Half occur in the first pregnancy. 12 of 81 pregnant women died in an earlier series. Survival did not differ by parity.'
          },
          {
            label: 'By variant type',
            text: 'No deaths in 51 pregnancies of null-variant carriers versus 5.3% per delivery with protein-altering variants (same pedigree review; small numbers). Fewer obstetric complications with null variants; ACC/AHA: risk may be lower with null variants and normal vascular imaging.'
          }
        ],
        sources: [ 'col3a1Murray', 'col3a1AccPregnancy', 'col3a1ClinGenAction', 'col3a1Pepin2000' ]
      },
      {
        title: 'Uterine rupture, per delivery',
        rows: [
          {
            label: 'Women',
            text: '76 deliveries in an interview study of 39 women: uterine rupture 2.6% (2 of 76), arterial dissection or rupture 9.2%, maternal death 6.5% (5 of 76), any life-threatening complication 14.5%, third- or fourth-degree laceration 20%, preterm 19%; 46% uncomplicated. 13% of 38 women knew the diagnosis before pregnancy.'
          }
        ],
        sources: [ 'col3a1Murray', 'col3a1AccPregnancy' ]
      },
      {
        title: 'Death from any cause',
        rows: [
          {
            label: 'Women',
            text: '20.4% of 309 women (mean enrollment age 39.2 years); aortic-related 38.1% of deaths, against 53.8% in men (P = .063). Median survival about 5 years longer than in men (ClinGen summary of one study). Sexes pooled: median survival 48 years (220 index patients) and 51 years (1,231 individuals), range 10–81 years; early deaths mostly arterial rupture. Longer with null variants, shorter with splice-donor variants.'
          },
          {
            label: 'Men',
            text: '32.3% of 248 men (P = .001; mean enrollment age 35.8 years); aortic-related 53.8% versus 38.1% of deaths in women (P = .063). Median survival about 5 years shorter in men (ClinGen summary of one study). Sexes pooled: median survival 48 years (220 index patients) and 51 years (1,231 individuals), range 10–81 years; early deaths mostly arterial rupture. Longer with null variants, shorter with splice-donor variants.'
          }
        ],
        sources: [ 'col3a1Elhance', 'col3a1Pepin2014', 'col3a1Pepin2000', 'col3a1ClinGenAction' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate emergency plan, blood pressure, imaging here; refer drugs, interventions, pregnancy.',
      summary: 'The vEDS center decides drugs and interventions; maternal-fetal medicine plans any pregnancy.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Variant class changes prognosis, not the safety plan.',
          actions: [
            [
              'Glycine substitution in the triple helix, splice-site, exon-skipping, or other in-frame variant',
              'Dominant-negative: the classic, more severe course.',
              [ 'col3a1ClinGenAction', 'col3a1Adham2022', 'col3a1GeneReviews' ]
            ],
            [
              'Nonsense, frameshift, or whole-gene deletion (null)',
              'Milder on average, with reduced but not zero penetrance; keep the same plan.',
              [ 'col3a1Leistritz', 'col3a1ClinGenAction', 'col3a1AccPregnancy' ]
            ],
            [
              'Condition other than vEDS, atypical substitution, or uncertain significance',
              'Ask clinical genetics what the classification rests on; some variants give a classical and vascular EDS overlap. A variant of uncertain significance does not start this pathway.',
              [ 'col3a1Colman', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Put the emergency plan in place',
          decision: 'Our physician is the first call for new symptoms.',
          actions: [
            [
              'At result',
              'Give an emergency letter or vEDS card naming the diagnosis and procedures to avoid; advise a medical ID. Send it to the local emergency department.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction' ]
            ],
            [
              'At result and each visit',
              'Teach the patient to seek immediate care for sudden, unexplained pain anywhere, calling our physician on the way.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction' ]
            ],
            [
              'At result',
              'Assemble clinical genetics, vascular surgery, cardiology or vascular medicine, and general surgery, preferably at a vEDS center.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Control blood pressure; avoid stressors',
          decision: 'Record procedure and drug cautions where every clinician will see them.',
          actions: [
            [
              'Every visit',
              'Measure blood pressure and treat hypertension promptly. No vEDS-specific target exists.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction' ]
            ],
            [
              'Any procedure',
              'No arteriography or arterial catheterization except to locate life-threatening bleeding before surgery. Avoid intramuscular injections, rectal temperatures, arterial and central venous punctures, and tourniquets where possible. Elective surgery only for substantial benefit.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction', 'col3a1AccVeds' ]
            ],
            [
              'Colorectal cancer screening due',
              'No routine colonoscopy without symptoms or a strong family history; agree a noninvasive test with gastroenterology (no guideline names the alternative test).',
              [ 'col3a1GeneReviews' ]
            ],
            [
              'Exercise counseling',
              'Avoid contact sports, heavy lifting, isometric or Valsalva exercise, and burst exertion (ACC/AHA class 1 for significant aortic disease; extended to vEDS by expert practice). Light aerobic activity is reasonable.',
              [ 'col3a1GeneReviews', 'col3a1AccActivity', 'col3a1ClinGenAction' ]
            ],
            [
              'Any antibiotic prescription',
              'Avoid fluoroquinolones unless no other option exists (FDA warning; evidence observational, not vEDS-specific).',
              [ 'col3a1Fluoroquinolone' ]
            ]
          ]
        },
        {
          title: 'Schedule noninvasive arterial imaging',
          decision: 'ESC 2024 recommends regular arterial surveillance (class I, level C); the intervals are expert practice.',
          actions: [
            [
              'At result',
              'Baseline MR or CT angiography head to pelvis; MRI first-line under 50 years. Routine intracranial aneurysm screening is not agreed.',
              [ 'col3a1AccVeds', 'col3a1ClinGenAction', 'col3a1Esc2024' ]
            ],
            [
              'Baseline normal',
              'Repeat every 2 years by ultrasound, MR angiography, or CT angiography (ACC/AHA). ESC 2024 describes yearly surveillance by duplex ultrasound, CT, or MR, adapted to the patient.',
              [ 'col3a1AccVeds', 'col3a1GeneReviews', 'col3a1Esc2024' ]
            ],
            [
              'Dilated or dissected segment',
              'Image that segment every year, or as the vEDS team sets.',
              [ 'col3a1AccVeds' ]
            ],
            [
              'Every review',
              'Do not reassure on diameter: arteries rupture or dissect without significant dilation.',
              [ 'col3a1AccVeds', 'col3a1ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Refer for drug and intervention decisions',
          decision: 'The vEDS center chooses; continue the drug here and check heart rate, blood pressure, and adherence.',
          actions: [
            [
              'Cardiology or vascular medicine with vEDS experience',
              'Discuss celiprolol titrated to 400 mg per day (rupture or dissection 20% versus 50%; HR 0.36, 95% CI 0.15–0.88). ESC 2024: celiprolol should be considered (class IIa, level B); ACC/AHA 2022 gives no graded recommendation. Not FDA approved; other beta-blockers lack vEDS data.',
              [ 'col3a1Bbest', 'col3a1Esc2024', 'col3a1AccVeds', 'col3a1Frank' ]
            ],
            [
              'Already taking celiprolol',
              'The specialist may add irbesartan 150–300 mg per day (composite of arterial events or new or worsening imaging lesions 27.6% versus 53.6% over 2 years; HR 0.42, 95% CI 0.17–0.99; 57 patients).',
              [ 'col3a1Irbesartan', 'col3a1AccVeds' ]
            ],
            [
              'Aneurysm growth, dissection, or new lesion',
              'Refer to vascular surgery in an aortic team. Treat for rapid growth or dissection; no diameter threshold. Intact thoracoabdominal aneurysm: open over endovascular repair (class 1).',
              [ 'col3a1AccVeds', 'col3a1AccTaaa' ]
            ]
          ]
        },
        {
          title: 'Counsel on pregnancy before conception',
          decision: 'Raise it at every review; refer before conception.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing), prepregnancy arterial imaging, and death and rupture risk counseling (ACC/AHA class 1 each). ESC 2025 no longer advises against pregnancy in vEDS: pre-pregnancy counselling on its high risk by the Pregnancy Heart Team, weighing genetic background, family history, and prior vascular events, with shared decision-making; the team monitors any pregnancy.',
              [
                'col3a1AccPregnancy',
                'col3a1Murray',
                'col3a1EscPregnancy2025',
                'col3a1EscPress2025',
                'col3a1GeneReviews'
              ]
            ],
            [
              'Taking irbesartan or another ARB',
              'Stop before conception, or as soon as pregnancy is detected: ARBs are fetotoxic and contraindicated in pregnancy (ESC 2025). The vEDS team decides the replacement.',
              [ 'col3a1IrbesartanLabel', 'col3a1EscPregnancy2025' ]
            ],
            [
              'Null variant and normal arterial imaging',
              'Risk may be lower (no deaths in 51 pregnancies of null-variant carriers in one pedigree review), but no threshold is safe; decide with the vEDS team and maternal-fetal medicine.',
              [ 'col3a1AccPregnancy', 'col3a1Murray', 'col3a1Leistritz' ]
            ],
            [
              'Pregnant',
              'High-risk obstetric care with cardiology; deliver where emergency vascular repair is available (class 2a). Continue a beta-blocker through pregnancy and postpartum unless contraindicated (ACC/AHA class 1 in syndromic heritable aortic disease; ESC 2025: celiprolol recommended, also with normal blood pressure) and treat hypertension (class 1). ACC/AHA: plan delivery mode by variant type; most deliver by cesarean. ESC 2025: schedule cesarean at 37 weeks. Risk peaks in the third trimester, at delivery, and postpartum.',
              [ 'col3a1AccPregnancy', 'col3a1EscPregnancy2025', 'col3a1GeneReviews', 'col3a1ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Send to emergency care when the trigger occurs.',
          actions: [
            [
              'Sudden severe chest, back, abdominal, flank, or limb pain',
              'Emergency CT angiography; involve vascular surgery early. Rupture or a threatened organ needs urgent repair or embolization; many events need no surgery.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction', 'col3a1AccVeds' ]
            ],
            [
              'Sudden abdominal pain',
              'Emergency surgical assessment for colonic perforation as well as arterial rupture; perforation almost always needs surgery.',
              [ 'col3a1ClinGenAction', 'col3a1Colon' ]
            ],
            [
              'Sudden chest pain, breathlessness, or hemoptysis',
              'Emergency assessment for pneumothorax, hemothorax, or pulmonary bleeding.',
              [ 'col3a1Lung', 'col3a1GeneReviews' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives, children included; carriers start the same plan. Each child has a 50% chance of inheriting it; about half of cases are new.',
              [ 'col3a1AccFamily', 'col3a1GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate emergency plan, blood pressure, imaging here; refer drugs and interventions.',
      summary: 'The vEDS center decides drugs and interventions.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Variant class changes prognosis, not the safety plan.',
          actions: [
            [
              'Glycine substitution in the triple helix, splice-site, exon-skipping, or other in-frame variant',
              'Dominant-negative: the classic, more severe course.',
              [ 'col3a1ClinGenAction', 'col3a1Adham2022', 'col3a1GeneReviews' ]
            ],
            [
              'Nonsense, frameshift, or whole-gene deletion (null)',
              'Milder on average, with reduced but not zero penetrance; keep the same plan.',
              [ 'col3a1Leistritz', 'col3a1ClinGenAction', 'col3a1AccPregnancy' ]
            ],
            [
              'Condition other than vEDS, atypical substitution, or uncertain significance',
              'Ask clinical genetics what the classification rests on; some variants give a classical and vascular EDS overlap. A variant of uncertain significance does not start this pathway.',
              [ 'col3a1Colman', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Put the emergency plan in place',
          decision: 'Our physician is the first call for new symptoms.',
          actions: [
            [
              'At result',
              'Give an emergency letter or vEDS card naming the diagnosis and procedures to avoid; advise a medical ID. Send it to the local emergency department.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction' ]
            ],
            [
              'At result and each visit',
              'Teach the patient to seek immediate care for sudden, unexplained pain anywhere, calling our physician on the way.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction' ]
            ],
            [
              'At result',
              'Assemble clinical genetics, vascular surgery, cardiology or vascular medicine, and general surgery, preferably at a vEDS center.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Control blood pressure; avoid stressors',
          decision: 'Record procedure and drug cautions where every clinician will see them.',
          actions: [
            [
              'Every visit',
              'Measure blood pressure and treat hypertension promptly. No vEDS-specific target exists.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction' ]
            ],
            [
              'Any procedure',
              'No arteriography or arterial catheterization except to locate life-threatening bleeding before surgery. Avoid intramuscular injections, rectal temperatures, arterial and central venous punctures, and tourniquets where possible. Elective surgery only for substantial benefit.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction', 'col3a1AccVeds' ]
            ],
            [
              'Colorectal cancer screening due',
              'No routine colonoscopy without symptoms or a strong family history; agree a noninvasive test with gastroenterology (no guideline names the alternative test).',
              [ 'col3a1GeneReviews' ]
            ],
            [
              'Exercise counseling',
              'Avoid contact sports, heavy lifting, isometric or Valsalva exercise, and burst exertion (ACC/AHA class 1 for significant aortic disease; extended to vEDS by expert practice). Light aerobic activity is reasonable.',
              [ 'col3a1GeneReviews', 'col3a1AccActivity', 'col3a1ClinGenAction' ]
            ],
            [
              'Any antibiotic prescription',
              'Avoid fluoroquinolones unless no other option exists (FDA warning; evidence observational, not vEDS-specific).',
              [ 'col3a1Fluoroquinolone' ]
            ]
          ]
        },
        {
          title: 'Schedule noninvasive arterial imaging',
          decision: 'ESC 2024 recommends regular arterial surveillance (class I, level C); the intervals are expert practice.',
          actions: [
            [
              'At result',
              'Baseline MR or CT angiography head to pelvis; MRI first-line under 50 years. Routine intracranial aneurysm screening is not agreed.',
              [ 'col3a1AccVeds', 'col3a1ClinGenAction', 'col3a1Esc2024' ]
            ],
            [
              'Baseline normal',
              'Repeat every 2 years by ultrasound, MR angiography, or CT angiography (ACC/AHA). ESC 2024 describes yearly surveillance by duplex ultrasound, CT, or MR, adapted to the patient.',
              [ 'col3a1AccVeds', 'col3a1GeneReviews', 'col3a1Esc2024' ]
            ],
            [
              'Dilated or dissected segment',
              'Image that segment every year, or as the vEDS team sets.',
              [ 'col3a1AccVeds' ]
            ],
            [
              'Every review',
              'Do not reassure on diameter: arteries rupture or dissect without significant dilation.',
              [ 'col3a1AccVeds', 'col3a1ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Refer for drug and intervention decisions',
          decision: 'The vEDS center chooses; continue the drug here and check heart rate, blood pressure, and adherence.',
          actions: [
            [
              'Cardiology or vascular medicine with vEDS experience',
              'Discuss celiprolol titrated to 400 mg per day (rupture or dissection 20% versus 50%; HR 0.36, 95% CI 0.15–0.88). ESC 2024: celiprolol should be considered (class IIa, level B); ACC/AHA 2022 gives no graded recommendation. Not FDA approved; other beta-blockers lack vEDS data.',
              [ 'col3a1Bbest', 'col3a1Esc2024', 'col3a1AccVeds', 'col3a1Frank' ]
            ],
            [
              'Already taking celiprolol',
              'The specialist may add irbesartan 150–300 mg per day (composite of arterial events or new or worsening imaging lesions 27.6% versus 53.6% over 2 years; HR 0.42, 95% CI 0.17–0.99; 57 patients).',
              [ 'col3a1Irbesartan', 'col3a1AccVeds' ]
            ],
            [
              'Aneurysm growth, dissection, or new lesion',
              'Refer to vascular surgery in an aortic team. Treat for rapid growth or dissection; no diameter threshold. Intact thoracoabdominal aneurysm: open over endovascular repair (class 1).',
              [ 'col3a1AccVeds', 'col3a1AccTaaa' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Send to emergency care when the trigger occurs.',
          actions: [
            [
              'Sudden severe chest, back, abdominal, flank, or limb pain',
              'Emergency CT angiography; involve vascular surgery early. Rupture or a threatened organ needs urgent repair or embolization; many events need no surgery.',
              [ 'col3a1GeneReviews', 'col3a1ClinGenAction', 'col3a1AccVeds' ]
            ],
            [
              'Sudden abdominal pain',
              'Emergency surgical assessment for colonic perforation as well as arterial rupture; perforation almost always needs surgery.',
              [ 'col3a1ClinGenAction', 'col3a1Colon' ]
            ],
            [
              'Sudden chest pain, breathlessness, or hemoptysis',
              'Emergency assessment for pneumothorax, hemothorax, or pulmonary bleeding.',
              [ 'col3a1Lung', 'col3a1GeneReviews' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives, children included; carriers start the same plan. Each child has a 50% chance of inheriting it; about half of cases are new.',
              [ 'col3a1AccFamily', 'col3a1GeneReviews' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing).',
              [ 'col3a1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Carotid-cavernous fistula, pneumothorax, and bowel perforation have no screening test; teach the warning signs.',
    sources: [ 'col3a1GeneReviews', 'col3a1ClinGenAction' ]
  },
  otherGuidance: {
    title: 'Other COL3A1-related care',
    items: [
      {
        name: 'Carotid-cavernous fistula',
        text: 'About 10% of patients, mostly women (ClinGen summary). No screening test.',
        sources: [ 'col3a1ClinGenAction', 'col3a1Elhance' ]
      },
      {
        name: 'Surgery and anesthesia',
        text: 'Pre-matched blood, atraumatic intubation, ultrasound-guided lines; avoid neuraxial anesthesia and positive-pressure ventilation where possible; prevent and treat hypertensive episodes.',
        sources: [ 'col3a1ClinGenAction' ]
      },
      {
        name: 'Recurrent bowel perforation',
        text: 'Common after partial resection; the surgical team decides the extent of resection.',
        sources: [ 'col3a1Colon', 'col3a1ClinGenAction' ]
      }
    ]
  },
  closingNote: 'After any arterial event or repair, the vEDS team sets imaging and medication; update the emergency letter.',
  details: [
    {
      title: 'Severity',
      text: 'ClinGen severity 3: sudden death a reasonable possibility.',
      sources: [ 'col3a1Pepin2000', 'col3a1Pepin2014', 'col3a1ClinGenAction' ]
    },
    {
      title: 'Diagnosis',
      text: 'Requires molecular confirmation. About 50% have an affected parent. Thin translucent skin, easy bruising, and characteristic facies are often subtle or absent, especially with null variants (minor features absent in 51% of null-variant carriers).',
      sources: [ 'col3a1GeneReviews', 'col3a1Malfait', 'col3a1ClinGenAction' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive (autosomal dominant, 2019), haploinsufficiency sufficient; actionability moderate, with poor effectiveness evidence partly extrapolated from Marfan syndrome.',
      sources: [ 'col3a1ClinGenGene', 'col3a1ClinGenAction' ]
    },
    {
      title: 'Medical therapy evidence',
      text: 'BBEST was open, stopped early, and only 33 of 53 had a confirmed COL3A1 variant. Observational data are mixed: better survival with celiprolol and at 400 mg per day in France (P = 0.0004 and P = 0.003); 4.7% yearly major events in Sweden; 8.8% yearly symptomatic events on treatment in Italy. A 2025 placebo-controlled trial supports adding irbesartan to celiprolol. ESC 2024 rates celiprolol class IIa, level B.',
      sources: [ 'col3a1Bbest', 'col3a1Frank', 'col3a1Sweden', 'col3a1Italy', 'col3a1Irbesartan', 'col3a1Esc2024' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Rare (under 1%). A homozygous null variant caused severe recessive EDS with unaffected heterozygous parents; compound heterozygous siblings had vEDS with aortic dissection death at 15 years and polymicrogyria. Other biallelic families had cobblestone-like cortical malformation, seizures, and developmental delay. Refer to clinical genetics and neurology, apply at least the vEDS precautions, and test both parental lines.',
    sources: [ 'col3a1Plancke', 'col3a1Jorgensen', 'col3a1Horn', 'col3a1ClinGenGene', 'col3a1ClinGenAction' ]
  },
  notes: [
    'The 2022 ACC/AHA aortic guideline was read in its PMC copy. Its vEDS section (6.1.2.4) gives no graded recommendations: the imaging schedule, celiprolol, avoidance of invasive procedures, and team-based intervention appear only in narrative text. Classes cited here come from its family testing, physical activity, thoracoabdominal repair, and pregnancy sections. GeneReviews (Byers; revision April 10, 2025) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check and was not read. The 2017 vEDS consensus paper (Byers) and the 2017 classification (Malfait) were read as abstracts only.',
    'International guidance differs. The 2024 ESC guideline on peripheral arterial and aortic diseases was read in its PDF: Recommendation Table 59 recommends regular surveillance of the aorta and peripheral arteries by duplex ultrasound, CT, or MR (class I, level C) and says celiprolol should be considered (class IIa, level B); its text describes yearly surveillance adapted to the patient. The 2025 ESC pregnancy guideline was read in its publisher full text (recommendation tables are images, so no recommendation class is quoted): its vEDS section calls pregnancy high risk (about 5% pregnancy-related mortality), does not advise against it, asks for counselling and monitoring by a Pregnancy Heart Team with shared decision-making, recommends celiprolol in pregnancy, and advises cesarean scheduled at 37 weeks; the ESC press release of August 29, 2025 describes the same move away from the 2018 advice against pregnancy. The 2022 VASCERN surveillance statement was not read.',
    'Figures come from referral and natural-history cohorts, not from people found by population testing, and are cumulative or point estimates, not remaining risk at the patient’s current age. Celiprolol and irbesartan evidence comes from small trials and French, Swedish, and Italian cohorts.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'col3a1AccVeds',
    'col3a1GeneReviews',
    'col3a1Byers2017',
    'col3a1Malfait',
    'col3a1Esc2024',
    'col3a1EscPregnancy2025'
  ],
  sources: {
    col3a1GeneReviews: {
      title: 'Vascular Ehlers-Danlos syndrome',
      label: 'GeneReviews · Vascular EDS summary',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1494/',
      type: 'Clinical reference · Revision April 2025',
      note: 'Summary read through Europe PMC (PMID 20301667); full text not accessed. Supports the care team, emergency letter or card and medical ID, immediate care for sudden pain, periodic noninvasive arterial imaging and blood pressure checks, avoiding contact sports and heavy lifting, arteriography only for life-threatening bleeding, no routine colonoscopy, limited elective surgery, testing relatives, about 5% maternal mortality per pregnancy, high-risk obstetric care, and delivery planning by variant type.'
    },
    col3a1Byers2017: {
      title: 'Diagnosis, natural history, and management in vascular Ehlers-Danlos syndrome',
      label: 'Byers et al. · Am J Med Genet C 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28306228/',
      type: 'International consensus review',
      note: 'Abstract read only; the publisher full text could not be accessed. Prevalence estimated at 1 in 50,000 to 1 in 200,000. Its management detail is not reflected here except as summarized by GeneReviews and ClinGen.'
    },
    col3a1Malfait: {
      title: 'The 2017 international classification of the Ehlers-Danlos syndromes',
      label: 'Malfait et al. · Am J Med Genet C 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28306229/',
      type: 'International classification',
      note: 'Abstract read. 13 subtypes; definite diagnosis of every subtype except hypermobile EDS relies on molecular confirmation.'
    },
    col3a1AccVeds: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: vascular Ehlers-Danlos syndrome',
      label: 'ACC/AHA 2022 · Section 6.1.2.4',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Narrative text without graded recommendations: baseline head-to-pelvis MRI or CT, annual imaging of dilated or dissected segments, imaging every 2 years when normal; rupture without dilation; celiprolol suggested benefit but not FDA approved; no ARB data; avoid invasive procedures; no diameter thresholds for prophylactic repair; multidisciplinary aortic team.'
    },
    col3a1AccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing and family screening',
      label: 'ACC/AHA 2022 · Section 6.1.2.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Genetic counseling and gene-informed management (1, B-NR); cascade testing of at-risk relatives (1, B-NR); variants of unknown significance should not guide management.'
    },
    col3a1AccActivity: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: physical activity',
      label: 'ACC/AHA 2022 · Section 10',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Education on avoiding intense isometric exercise, Valsalva, burst exertion, and collision sports in significant aortic disease (1, C-EO); light aerobic exercise considered safe.'
    },
    col3a1AccTaaa: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: thoracoabdominal aortic aneurysm repair',
      label: 'ACC/AHA 2022 · Thoracoabdominal repair',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'In Marfan, Loeys-Dietz, or vascular EDS with intact thoracoabdominal aneurysm requiring intervention, open repair over endovascular repair (1, C-LD).'
    },
    col3a1AccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Prepregnancy genetic counseling, imaging, and dissection-risk counseling (1, C-LD each); multidisciplinary care and delivery where emergency aortic repair is available (2a, C-EO); hypertension treatment (1, C-LD); beta-blocker in syndromic HTAD (1, C-EO). Text: 30 deaths among 283 women with 616 delivered pregnancies (4.9%); series 4–25%; risk may be lower with null variants and normal imaging; most known vEDS deliver by cesarean; 13% of 38 women knew the diagnosis before pregnancy.'
    },
    col3a1EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025 (PMID 40878294). Supersedes ESC 2018. Publisher full text read at academic.oup.com; recommendation tables are images, so classes were not extracted. Supports on this page: the vEDS section (high-risk pregnancy, about 5% pregnancy-related mortality, shared decision-making, counselling on pregnancy risk and monitoring by a Pregnancy Heart Team, celiprolol recommended also in normotensive women, cesarean scheduled at 37 weeks); pre-pregnancy counselling by the Pregnancy Heart Team for mWHO 2.0 class II–III and above; ACE inhibitors and ARBs contraindicated in pregnancy (section 5.2.7).'
    },
    col3a1EscPress2025: {
      title: 'Updated ESC Guidelines put focus on women’s autonomy to make their own reproductive choices about high-risk pregnancies',
      label: 'ESC press release · August 2025',
      url: 'https://www.escardio.org/news/press/press-releases/Updated-ESC-Guidelines-put-focus-on-women-s-autonomy-to-make-their-own-reproductive-choices-about-high-risk-pregnancies/',
      type: 'Guideline press release',
      note: 'Madrid, 29 August 2025. The guidance moves away from advising women with rare high-risk conditions, such as vascular Ehlers-Danlos syndrome, against pregnancy; recommends counselling on the high-risk nature of pregnancy by a multidisciplinary team considering genetic background, family history, and previous vascular events; shared decision-making. No drug classes or recommendation classes named.'
    },
    col3a1Esc2024: {
      title: '2024 ESC Guidelines for the management of peripheral arterial and aortic diseases',
      label: 'ESC 2024 · Peripheral arterial and aortic diseases',
      url: 'https://academic.oup.com/eurheartj/article/45/36/3538/7738955',
      type: 'European professional guideline',
      note: 'Eur Heart J 2024;45:3538. PDF read, section 10.1.2 and Recommendation Table 59: regular surveillance of the aorta and peripheral arteries by duplex ultrasound, CT, or MR (I, C); celiprolol should be considered (IIa, B); text describes annual surveillance adapted individually, start of celiprolol after age 10 years reasonable to many experts, conservative management of most acute arterial events, no diameter threshold, shared decision on pregnancy.'
    },
    col3a1IrbesartanLabel: {
      title: 'AVAPRO (irbesartan) tablets: prescribing information',
      label: 'FDA label · Avapro (irbesartan)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7885b2a8-be4e-48ab-8113-4e6ab791eb98',
      type: 'US drug label',
      note: 'Revised July 2026. Boxed warning, fetal toxicity: drugs acting on the renin-angiotensin system can injure or kill the fetus; discontinue as soon as pregnancy is detected.'
    },
    col3a1ClinGenAction: {
      title: 'Vascular Ehlers-Danlos syndrome: adult actionability summary report',
      label: 'ClinGen Actionability · AC132',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC132',
      type: 'Curated actionability review · Literature to September 2020',
      note: 'Moderate actionability. Penetrance and survival summary (12–24% complication by 20 years, median survival 48–51 years, null variants about 15 years later), site and frequency of complications, pregnancy deaths about 5%, emergency card, imaging, procedures and anesthesia cautions, celiprolol trial limitations.'
    },
    col3a1ClinGenGene: {
      title: 'COL3A1 gene curation summary',
      label: 'ClinGen · COL3A1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:2201',
      type: 'Curated gene resource',
      note: 'Definitive for Ehlers-Danlos syndrome, vascular type (AD, General GCEP, 2019), excluding polymicrogyria with or without vascular-type EDS (MIM 618343); haploinsufficiency score 3; moderate adult and pediatric actionability.'
    },
    col3a1Pepin2000: {
      title: 'Clinical and genetic features of Ehlers-Danlos syndrome type IV, the vascular type',
      label: 'Pepin et al. · N Engl J Med 2000',
      url: 'https://pubmed.ncbi.nlm.nih.gov/10706896/',
      type: 'Referral laboratory cohort',
      note: 'Abstract read. 220 index patients and 199 relatives: first complication by 20 years in 25%, at least one by 40 years in more than 80%; median survival 48 years; bowel rupture about a quarter of complications; 12 of 81 pregnant women died of pregnancy complications.'
    },
    col3a1Pepin2014: {
      title: 'Survival is affected by mutation type and molecular mechanism in vascular Ehlers-Danlos syndrome (EDS type IV)',
      label: 'Pepin et al. · Genet Med 2014',
      url: 'https://pubmed.ncbi.nlm.nih.gov/24922459/',
      type: 'Referral laboratory cohort',
      note: 'Abstract read. 1,231 individuals (630 index cases); more than 90% of 572 variants missense or splice-site; median survival 51 years, lower in men. Variant-type survival figures are not in the abstract.'
    },
    col3a1Leistritz: {
      title: 'COL3A1 haploinsufficiency results in a variety of Ehlers-Danlos syndrome type IV with delayed onset of complications and longer life expectancy',
      label: 'Leistritz et al. · Genet Med 2011',
      url: 'https://pubmed.ncbi.nlm.nih.gov/21637106/',
      type: 'Family series',
      note: 'Abstract read. 54 people in 19 families with null variants: first complication almost 15 years later than with missense or exon-skipping variants; 28% of relatives had a complication and 30% minor features.'
    },
    col3a1Adham2022: {
      title: 'Assessment of arterial damage in vascular Ehlers-Danlos syndrome: a retrospective multicentric cohort',
      label: 'Adham et al. · Front Cardiovasc Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9573967/',
      type: 'National referral cohort',
      note: '330 adults, systematic imaging: arterial lesions 82.4%, mostly medium arteries; dominant-negative variants with more lesions; aortic lesion excess with haploinsufficient variants explained by age.'
    },
    col3a1Shalhub2019: {
      title: 'A multi-institutional experience in the aortic and arterial pathology in individuals with genetically confirmed vascular Ehlers-Danlos syndrome',
      label: 'Shalhub et al. · J Vasc Surg 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8240141/',
      type: 'Multicenter retrospective cohort',
      note: '86 patients in 11 US centers: 61.6% with aortic or arterial pathology, sites, emergency presentation, glycine versus other variants (median age 30 versus 36 years), deaths.'
    },
    col3a1Elhance: {
      title: 'Sex differences in aortopathy, arteriopathy, and mortality in vascular Ehlers-Danlos syndrome',
      label: 'Elhance et al. · J Vasc Surg 2026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41616879/',
      type: 'Natural history study',
      note: 'Abstract read. 557 patients: aortopathy or iliac or visceral arteriopathy 74.2% of men versus 57.9% of women; all-cause mortality 32.3% versus 20.4%; carotid-cavernous fistula and coronary dissection more frequent in women.'
    },
    col3a1Cervical: {
      title: 'Spontaneous cervical artery dissection in vascular Ehlers-Danlos syndrome: a cohort study',
      label: 'Adham et al. · Stroke 2021',
      url: 'https://pubmed.ncbi.nlm.nih.gov/33641388/',
      type: 'National referral cohort',
      note: 'Abstract read. 144 patients: supra-aortic lesions in 56.9%, cumulative incidence 41.7% by 40 years, mainly internal carotid and vertebral, TIA or stroke in 19.5%, fewer with null variants.'
    },
    col3a1Colon: {
      title: 'Natural history and surgical management of colonic perforations in vascular Ehlers-Danlos syndrome',
      label: 'Adham et al. · Dis Colon Rectum 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31188187/',
      type: 'National referral cohort',
      note: 'Abstract read. 30 (22%) with colonic perforation; 47% reperforated.'
    },
    col3a1Lung: {
      title: 'Vascular Ehlers-Danlos syndrome (vEDS): CT and histologic findings of pleural and lung parenchymal damage',
      label: 'Boussouar et al. · Eur Radiol 2021',
      url: 'https://pubmed.ncbi.nlm.nih.gov/33651202/',
      type: 'Referral cohort',
      note: 'Abstract read. 136 patients: respiratory events in 17.6% (pneumothorax, hemothorax, hemoptysis); CT lung abnormalities in 57.3%.'
    },
    col3a1Murray: {
      title: 'Pregnancy-related deaths and complications in women with vascular Ehlers-Danlos syndrome',
      label: 'Murray et al. · Genet Med 2014',
      url: 'https://pubmed.ncbi.nlm.nih.gov/24922461/',
      type: 'Pedigree review and interview study',
      note: 'Abstract read; full text not reachable. 30 deaths in 565 deliveries (5.3%); 39 women interviewed, 76 deliveries: life-threatening complications 14.5%, arterial dissection or rupture 9.2%, uterine rupture 2.6%, 5 maternal deaths (6.5%); no survival difference between parous and nulliparous women. ACC/AHA 2022 cites the same review as 30 deaths in 616 delivered pregnancies of 283 women (4.9%); the same 30 deaths over both denominators leave 51 pregnancies without a death, which the full text (as quoted in clinical QA) assigns to 27 women with null variants.'
    },
    col3a1Bbest: {
      title: 'Effect of celiprolol on prevention of cardiovascular events in vascular Ehlers-Danlos syndrome: a prospective randomised, open, blinded-endpoints trial',
      label: 'Ong et al. · Lancet 2010 (BBEST)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20825986/',
      type: 'Randomized trial',
      note: 'Abstract read (corrected for a dosing erratum). 53 patients, 33 with COL3A1 variants; celiprolol titrated by 100 mg every 6 months to 400 mg per day; rupture or dissection 20% versus 50% (HR 0.36, 95% CI 0.15–0.88) over mean 47 months.'
    },
    col3a1Frank: {
      title: 'Vascular Ehlers-Danlos syndrome: long-term observational study',
      label: 'Frank et al. · J Am Coll Cardiol 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30999998/',
      type: 'National referral cohort',
      note: 'Abstract read. 144 molecularly confirmed patients followed up to 17 years, 90.3% on celiprolol by study end: overall survival 71.6% after median 5.3 years; better survival with celiprolol (P = 0.0004) and at 400 mg per day (P = 0.003).'
    },
    col3a1Sweden: {
      title: 'Celiprolol treatment in patients with vascular Ehlers-Danlos syndrome',
      label: 'Baderkhan et al. · Eur J Vasc Endovasc Surg 2021',
      url: 'https://pubmed.ncbi.nlm.nih.gov/33223285/',
      type: 'National referral cohort',
      note: 'Abstract read. 40 patients; 65% reached 400 mg per day; 5 major events (4 fatal) in 106 patient-years, 4.7% per year.'
    },
    col3a1Italy: {
      title: 'Despite celiprolol therapy, patients with vascular Ehlers-Danlos syndrome remain at risk of vascular events: a 12-year experience in an Italian referral center',
      label: 'Buso et al. · Vasc Med 2024',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38102934/',
      type: 'Referral cohort',
      note: 'Abstract read. 26 patients; yearly symptomatic vascular event risk 8.8%, mostly at maximum dose.'
    },
    col3a1Irbesartan: {
      title: 'Efficacy of irbesartan in celiprolol-treated patients with vascular Ehlers-Danlos syndrome',
      label: 'Jeunemaitre et al. · Circulation 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/39906986/',
      type: 'Randomized placebo-controlled trial',
      note: 'Abstract read. 57 adults on celiprolol; irbesartan 150–300 mg per day for 2 years; composite of any vEDS-related fatal or nonfatal arterial event or new or worsening arterial lesions on systematic imaging 27.6% versus 53.6% (HR 0.42, 95% CI 0.17–0.99); hypotension led to down-titration in 4.'
    },
    col3a1Fluoroquinolone: {
      title: 'FDA: fluoroquinolones may cause aortic rupture in some',
      label: 'CIDRAP · FDA warning December 2018',
      url: 'https://www.cidrap.umn.edu/news-perspective/2018/12/fda-fluoroquinolones-may-cause-aortic-rupture-some',
      type: 'News report of US drug safety communication',
      note: 'Reports the December 20, 2018 FDA communication: higher risk with genetic conditions affecting blood vessels such as Marfan and Ehlers-Danlos syndromes; do not use in at-risk patients unless no other options exist. The FDA page itself could not be retrieved.'
    },
    col3a1Colman: {
      title: 'Atypical variants in COL1A1 and COL3A1 associated with classical and vascular Ehlers-Danlos syndrome overlap phenotypes',
      label: 'Colman et al. · Clin Exp Rheumatol 2022',
      url: 'https://pubmed.ncbi.nlm.nih.gov/35587586/',
      type: 'Case series',
      note: 'Abstract read. 7 people with COL3A1 glutamic acid to lysine substitutions had overlap features rather than typical vEDS.'
    },
    col3a1Plancke: {
      title: 'Homozygosity for a null allele of COL3A1 results in recessive Ehlers-Danlos syndrome',
      label: 'Plancke et al. · Eur J Hum Genet 2009',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2986673/',
      type: 'Case report',
      note: 'Abstract read. Homozygous null variant with absent type III collagen; heterozygous parents without vEDS features.'
    },
    col3a1Jorgensen: {
      title: 'Vascular Ehlers-Danlos syndrome in siblings with biallelic COL3A1 sequence variants and marked clinical variability in the extended family',
      label: 'Jørgensen et al. · Eur J Hum Genet 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4795069/',
      type: 'Family report',
      note: 'Abstract read. Compound heterozygous siblings: death from aortic dissection at 15 years, polymicrogyria; some heterozygous relatives event-free into their eighties.'
    },
    col3a1Horn: {
      title: 'Biallelic COL3A1 mutations result in a clinical spectrum of specific structural brain anomalies and connective tissue abnormalities',
      label: 'Horn et al. · Am J Med Genet A 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28742248/',
      type: 'Family reports',
      note: 'Abstract read. Two families with biallelic variants: cobblestone-like cortical malformation, cerebellar cysts, seizures, developmental delay, brain hemorrhage.'
    }
  }
};
