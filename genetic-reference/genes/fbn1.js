// FBN1 record for the Aleron nine-gene reference. Heterozygous page.
// The women's and men's plans are identical except for the women's pregnancy step.
export default {
  symbol: 'FBN1',
  meta: {
    full: 'Fibrillin 1',
    sub: 'Marfan syndrome',
    tags: 'Aorta Aortic aneurysm dissection Connective tissue Ectopia lentis'
  },
  genotype: 'Heterozygous',
  summary: 'FBN1 variants cause Marfan syndrome: aortic root enlargement and dissection, lens dislocation, and mitral valve prolapse. Nearly all clinic-diagnosed patients have aortic dilation by age 60 years; carriers found by population sequencing show it far less often.',
  table: {
    caption: 'Aortic, valve, and eye risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'by60', label: 'Risk by age 60, diagnosed (%)' },
      { key: 'seen', label: 'Frequency, diagnosed (%)' },
      { key: 'unselected', label: 'Frequency, unselected carriers (%)' }
    ],
    rows: [
      {
        id: 'aortic-dilation',
        name: 'Aortic root or ascending aorta dilation',
        women: { by60: '96%', seen: '77%', unselected: '33% (5 of 15, all already diagnosed)' },
        men: { by60: '96%', seen: '77%', unselected: '33% (5 of 15, all already diagnosed)' }
      },
      {
        id: 'aortic-event',
        name: 'Aortic dissection or preventive aortic surgery',
        women: { by60: '74%', seen: 'Not established', unselected: 'Not established' },
        men: { by60: '74%', seen: 'Not established', unselected: 'Not established' }
      },
      {
        id: 'ascending-dissection',
        name: 'Ascending aortic dissection',
        women: { by60: 'Not established', seen: '14%', unselected: 'Not established' },
        men: { by60: 'Not established', seen: '14%', unselected: 'Not established' }
      },
      {
        id: 'ectopia-lentis',
        name: 'Ectopia lentis',
        women: { by60: 'Not established', seen: '54%', unselected: '15% (6 of 41)' },
        men: { by60: 'Not established', seen: '54%', unselected: '15% (6 of 41)' }
      },
      {
        id: 'mitral-prolapse',
        name: 'Mitral valve prolapse',
        women: { by60: '77%', seen: '54%', unselected: 'Not established' },
        men: { by60: '77%', seen: '54%', unselected: 'Not established' }
      },
      {
        id: 'dural-ectasia',
        name: 'Dural ectasia',
        women: { by60: 'Not established', seen: '53%', unselected: 'Not established' },
        men: { by60: 'Not established', seen: '53%', unselected: 'Not established' }
      },
      {
        id: 'retinal-detachment',
        name: 'Retinal detachment',
        women: { by60: 'Not established', seen: '7%', unselected: '18% (3 of 17, health-record codes)' },
        men: { by60: 'Not established', seen: '7%', unselected: '18% (3 of 17, health-record codes)' }
      }
    ],
    note: 'Diagnosed: clinic-referred probands; frequency at last follow-up, median age 29 years. Unselected: 15–41 biobank carriers, mean age 55–58 years, small numbers, health-record codes or limited echocardiography. All rows pool both sexes; Evidence gives aortic dilation and aortic event figures by sex to ages 30–40 years, and men reach aortic events earlier.'
  },
  riskDetails: {
    notes: [
      'Diagnosed figures come from a registry of 1,013 clinic-referred probands, enriched for severe disease, without non-carrier controls.',
      'In two biobanks, 14 of 41 unselected carriers (34%) had a Marfan diagnosis or suggestive features; health records and little imaging may undercount.'
    ],
    sections: [
      {
        title: 'Aortic root or ascending aorta dilation',
        rows: [
          {
            label: 'Women',
            text: '50% (95% CI 45–55%) by age 30 years and 70% by age 40 years. Sexes pooled: 96% (95% CI 94–97%) by age 60 years (965 probands, median age 22 years); 77% (775 of 1,013) at last follow-up, median age 29 years.'
          },
          {
            label: 'Men',
            text: '57% (95% CI 52–63%) by age 30 years and 80% by age 40 years. Sexes pooled: 96% (95% CI 94–97%) by age 60 years (965 probands, median age 22 years); 77% (775 of 1,013) at last follow-up, median age 29 years.'
          },
          {
            label: 'By variant type',
            text: 'Exons 24–32: 87% by age 40 years versus 72% elsewhere. Truncating versus in-frame: 77% versus 74% by age 40 years, not significant.'
          },
          {
            label: 'Unselected carriers',
            text: '5 of 15 biobank carriers with echocardiograms (33%, mean age 56 years) had root aneurysm or prior thoracic aortic surgery, against 85% expected in diagnosed patients aged 51–60 years; all 5 already carried a Marfan diagnosis, and none of the undiagnosed carriers with echocardiograms had root aneurysm. UK Biobank: 3 of 17 (18%) had aortic aneurysm, dissection, or surgery, versus 0.2% of all participants.'
          }
        ],
        sources: [ 'fbn1Detaint', 'fbn1Faivre', 'fbn1Wenger' ]
      },
      {
        title: 'Aortic dissection or preventive aortic surgery',
        rows: [
          {
            label: 'Women',
            text: '11% (95% CI 8–16%) by age 30 years. Among probands with aortic dilatation, aortic surgery by age 40 years: 34%. 570 Dutch adults: surgery 19.4% at baseline, 15.1% during follow-up. In-frame variants: lifelong aortic risk about half that in men. Sexes pooled: 74% (95% CI 67–81%) by age 60 years; rare before age 20 years. 1,575 probands and relatives (mean age 34 years): dissection 9%, preventive surgery 20%. Registry: surgery 28% at last follow-up.'
          },
          {
            label: 'Men',
            text: '21% (95% CI 17–26%) by age 30 years; adjusted HR versus women 1.4 (1.1–1.8). Among probands with aortic dilatation, aortic surgery by age 40 years: 46%. 570 Dutch adults: surgery 38.0% at baseline, 24.0% during follow-up. In-frame variants: lifelong aortic risk about twice that in women. Sexes pooled: 74% (95% CI 67–81%) by age 60 years; rare before age 20 years. 1,575 probands and relatives (mean age 34 years): dissection 9%, preventive surgery 20%. Registry: surgery 28% at last follow-up.'
          },
          {
            label: 'By variant type',
            text: 'Lifelong aortic events: truncating 83%, cysteine-removing in-frame 73%, other in-frame 61%, cysteine-adding 29%. Haploinsufficient versus dominant-negative: HR 1.6 (95% CI 1.1–2.3) for any aortic complication and 2.4 (1.4–4.2) for death or dissection (Dutch adults); 2.1 (1.4–3.2) for root replacement, type A dissection, or related death (Japanese cohort).'
          }
        ],
        sources: [ 'fbn1Detaint', 'fbn1Arnaud', 'fbn1Faivre', 'fbn1Franken', 'fbn1Takeda', 'fbn1Wenger' ]
      },
      {
        title: 'Ascending aortic dissection',
        rows: [
          {
            label: 'Women',
            text: 'Pregnancy-associated dissection about 3%; about 1% with root below 4.0 cm (ESC 2018). Sexes pooled: 14% (145 of 1,013) by last follow-up, median age 29 years; descending 4%, abdominal 3%. Dissection caused 19 of 61 deaths. From 1985 to 2005 ascending dissection fell while dilatation prevalence stayed stable.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 14% (145 of 1,013) by last follow-up, median age 29 years; descending 4%, abdominal 3%. Dissection caused 19 of 61 deaths. From 1985 to 2005 ascending dissection fell while dilatation prevalence stayed stable.'
          },
          {
            label: 'By variant type',
            text: 'Any dissection: truncating 11% versus in-frame 7%. With dilatation, exon 24–32 location made no difference (12.8% versus 20.4%, not significant).'
          }
        ],
        sources: [ 'fbn1Faivre', 'fbn1Detaint', 'fbn1Arnaud', 'fbn1EscPregnancy', 'fbn1AccPregnancy', 'fbn1Wenger' ]
      },
      {
        title: 'Ectopia lentis',
        rows: [
          {
            label: 'Women',
            text: 'Similar to men. Sexes pooled: 54% (542 of 1,013) at last follow-up; 13% of 910 had lens surgery. 57% in the 1,575-patient cohort.'
          },
          {
            label: 'Men',
            text: 'Similar to women. Sexes pooled: 54% (542 of 1,013) at last follow-up; 13% of 910 had lens surgery. 57% in the 1,575-patient cohort.'
          },
          {
            label: 'By variant type',
            text: 'By age 25 years: cysteine-involving missense 59% versus other missense 32%; truncating 23% versus in-frame 50%. Lens surgery: cysteine-adding 48%, cysteine-removing 43%, truncating 13%.'
          },
          {
            label: 'Unselected carriers',
            text: '6 of 41 (15%): 2 of 24 in BioMe, 4 of 17 in UK Biobank, against about 50% in Marfan syndrome. Health records; may undercount.'
          }
        ],
        sources: [ 'fbn1Faivre', 'fbn1Arnaud', 'fbn1Wenger' ]
      },
      {
        title: 'Mitral valve prolapse',
        rows: [
          {
            label: 'Women',
            text: 'No sex difference. Sexes pooled: 77% (95% CI 72–82%) by age 60 years; by then mitral regurgitation 61% (53–69%) and mitral-only surgery 13% (8–21%). 54% (533 of 983) at last follow-up.'
          },
          {
            label: 'Men',
            text: 'No sex difference. Sexes pooled: 77% (95% CI 72–82%) by age 60 years; by then mitral regurgitation 61% (53–69%) and mitral-only surgery 13% (8–21%). 54% (533 of 983) at last follow-up.'
          },
          {
            label: 'Unselected carriers',
            text: 'Not established. BioMe: 2 of 15 with echocardiograms had a mitral abnormality, 1 prolapse. UK Biobank: 1 of 17 (6%) coded mitral abnormality, versus 0.2% of all participants.'
          }
        ],
        sources: [ 'fbn1Detaint', 'fbn1Faivre', 'fbn1Wenger' ]
      },
      {
        title: 'Dural ectasia',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 53% (154 of 292) of assessed probands, a selected subgroup. 19% recorded in the 1,575-patient cohort (truncating 24%, in-frame 15%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 53% (154 of 292) of assessed probands, a selected subgroup. 19% recorded in the 1,575-patient cohort (truncating 24%, in-frame 15%).'
          }
        ],
        sources: [ 'fbn1Faivre', 'fbn1Arnaud' ]
      },
      {
        title: 'Retinal detachment',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 7% at last follow-up. Same registry: myopia 52% (453 of 865), cataract 4%, glaucoma 2%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 7% at last follow-up. Same registry: myopia 52% (453 of 865), cataract 4%, glaucoma 2%.'
          },
          {
            label: 'Unselected carriers',
            text: 'UK Biobank (17 carriers): retinal detachment or break coded in 18% (3 of 17) versus 0.5% of all participants; coded myopia 47%, glaucoma 29%, versus 0.5% and 2.5%. Health-record codes, small numbers.'
          }
        ],
        sources: [ 'fbn1Faivre', 'fbn1Wenger' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Schedule aortic imaging and drug cautions here; refer cardiology and pregnancy planning.',
      summary: 'Specialists set the diagnosis, medication, surgical timing, and pregnancy plan.',
      steps: [
        {
          title: 'Schedule aortic imaging',
          decision: 'Record root and ascending diameters in cm with Z-scores; set the next date by size and growth.',
          actions: [
            [
              'At result',
              'Transthoracic echocardiogram of the aortic root, ascending aorta, and valves; CT or MRI if a segment is poorly seen.',
              [ 'fbn1AccMarfan', 'fbn1GeneReviews' ]
            ],
            [
              'Adults, after the first echocardiogram',
              'CT or MRI of the thoracic aorta (class 2a). Image the whole aorta intermittently from young adulthood.',
              [ 'fbn1AccMarfan', 'fbn1GeneReviews' ]
            ],
            [
              '6 months after the first echocardiogram',
              'Repeat it to measure growth (class 1).',
              [ 'fbn1AccMarfan' ]
            ],
            [
              'Stable, root below 4.5 cm',
              'Echocardiogram yearly for life (class 1), even when early studies are normal.',
              [ 'fbn1AccMarfan', 'fbn1Detaint' ]
            ],
            [
              'Root 4.5 cm or more, growth 0.3 cm per year or more, or significant aortic regurgitation',
              'Image more often, at the interval the aortic team sets.',
              [ 'fbn1GeneReviews', 'fbn1AccMarfan' ]
            ]
          ]
        },
        {
          title: 'Remove avoidable aortic stressors',
          decision: 'Flag drug cautions for every prescriber; give activity advice at the first visit.',
          actions: [
            [
              'Antibiotics',
              'Avoid fluoroquinolones unless no alternative exists. Evidence is observational and general-population, untested in Marfan syndrome (HR 1.66, 95% CI 1.12–2.46, aneurysm or dissection within 60 days); ACC/AHA 2022 does not grade it.',
              [ 'fbn1GeneReviews', 'fbn1Levofloxacin', 'fbn1Fluoroquinolone', 'fbn1AccLifestyle' ]
            ],
            [
              'Other medicines and procedures',
              'Avoid decongestants and other cardiovascular stimulants, excessive caffeine, vasoconstrictors such as triptans, and LASIK (expert opinion). Do not use calcium channel blockers or ACE inhibitors for aortic protection; evidence in Marfan syndrome is lacking.',
              [ 'fbn1GeneReviews' ]
            ],
            [
              'Exercise',
              'Encourage 30–60 minutes of mild to moderate aerobic activity on at least 3–4 days a week once blood pressure is controlled (class 2a). Avoid contact and competitive sports, intense isometric exercise, and heavy lifting with breath-holding.',
              [ 'fbn1AccLifestyle', 'fbn1GeneReviews' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'fbn1AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis, medication, eyes',
          decision: 'Specialists confirm the diagnosis, choose the drug, and set surgical thresholds; track their plan here.',
          actions: [
            [
              'Clinical genetics',
              'Apply revised Ghent: without a family history, a Marfan-causing FBN1 variant plus aortic root Z-score 2.0 or more establishes the diagnosis; with ectopia lentis, the variant must be one previously linked to aortic disease. Family-history criteria differ; clinical genetics applies them. With neither feature, continue surveillance. A variant of uncertain significance does not start this pathway.',
              [ 'fbn1Ghent', 'fbn1GeneReviews', 'fbn1AccFamily', 'acmg' ]
            ],
            [
              'Cardiology with aortic expertise',
              'Beta-blocker or ARB at the maximally tolerated dose unless contraindicated (class 1, level A), from diagnosis or on progressive root dilation, including before Ghent criteria are met; both together is reasonable (class 2a). ARBs roughly halved the yearly root Z-score rise versus control (4 trials) and matched beta-blockers (3 trials). Continue here; check heart rate, blood pressure, and adherence.',
              [ 'fbn1AccMarfan', 'fbn1ArbMeta', 'fbn1GeneReviews' ]
            ],
            [
              'Ophthalmology',
              'Baseline examination for ectopia lentis, myopia, glaucoma, cataract, and retinal detachment risk; then yearly or as advised.',
              [ 'fbn1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask at every visit; refer before conception.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing available), preconception aortic imaging, and dissection-risk counseling with cardiology and maternal-fetal medicine (ACC/AHA class 1). ESC 2025: pre-pregnancy counselling and care by a Pregnancy Heart Team, as Marfan syndrome is mWHO 2.0 class II–III or higher at any aortic diameter; CT or MRI of the whole aorta within 6 months before pregnancy.',
              [ 'fbn1AccPregnancy', 'fbn1GeneReviews', 'fbn1EscPregnancy2025', 'fbn1EscAortaCases' ]
            ],
            [
              'Aortic root above 4.5 cm',
              'Aortic surgery before pregnancy (ACC/AHA class 1; ESC 2025 class I above 45 mm). ESC 2025 places Marfan syndrome above 45 mm in the highest maternal risk class (mWHO 2.0 class IV).',
              [ 'fbn1AccPregnancy', 'fbn1EscPregnancy2025', 'fbn1EscAortaCases' ]
            ],
            [
              'Root 4.0–4.5 cm with growth 0.3 cm per year or more, or family dissection',
              'Surgery before pregnancy may be considered (ACC/AHA class 2b). ESC 2025 places Marfan syndrome at 40–45 mm in mWHO 2.0 class III (high risk).',
              [ 'fbn1AccPregnancy', 'fbn1EscPregnancy2025', 'fbn1EscAortaCases' ]
            ],
            [
              'Root below 4.0 cm',
              'Type A dissection risk related to pregnancy is low, about 1%. Type B accounts for 20–40% of pregnancy-related dissections in Marfan syndrome, often without aortic dilation. ESC 2025: mWHO 2.0 class II–III without aortic dilation.',
              [ 'fbn1AccPregnancy', 'fbn1EscPregnancy2025', 'fbn1EscAortaCases' ]
            ],
            [
              'Able to conceive, taking an ARB',
              'Discuss contraception; switch to a beta-blocker before conception. Stop the ARB as soon as pregnancy is detected (fetal toxicity; ESC 2025: ACE inhibitors and ARBs are contraindicated in pregnancy). Beta-blocker through pregnancy and postpartum unless contraindicated (ACC/AHA class 1; ESC 2025: should be considered, with fetal growth monitoring).',
              [ 'fbn1Losartan', 'fbn1AccPregnancy', 'fbn1EscPregnancy2025' ]
            ],
            [
              'Pregnant',
              'Echocardiogram each trimester and several weeks postpartum (class 1). Rest of aorta by MRI without gadolinium, not CT. Deliver where emergency aortic surgery is available: vaginal below 4.0 cm (class 1), cesarean at 4.5 cm or more (ACC/AHA class 2a; ESC 2025: consider cesarean above 45 mm), individualized at 4.0–4.5 cm. Dissection risk persists up to 12 weeks postpartum.',
              [ 'fbn1AccPregnancy', 'fbn1EscPregnancy2025' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds, symptoms, relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Aortic root 5.0 cm or more',
              'Refer to cardiothoracic surgery for root replacement (class 1).',
              [ 'fbn1AccMarfan' ]
            ],
            [
              'Root 4.5 cm or more with family dissection, growth 0.3 cm per year or more, diffuse root and ascending dilation, or marked vertebral artery tortuosity',
              'Experienced aortic surgical team; surgery is reasonable (class 2a), as at root area to height ratio 10 cm²/m or more. Severe aortic regurgitation also brings referral forward.',
              [ 'fbn1AccMarfan', 'fbn1GeneReviews' ]
            ],
            [
              'Severe or progressive mitral regurgitation, or ventricular dysfunction',
              'Prompt cardiology or cardiac surgery review, independent of aortic size; 13% of diagnosed probands needed mitral-only surgery by age 60 years.',
              [ 'fbn1Detaint', 'fbn1GeneReviews' ]
            ],
            [
              'Arch, descending, or abdominal aneurysm 5.0 cm or more',
              'Refer for repair (class 2a).',
              [ 'fbn1AccMarfan' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; untreated mortality can reach 1–2% per hour. Teach this in advance.',
              [ 'fbn1AccDissection' ]
            ],
            [
              'New floaters, flashes, or visual shadow',
              'Same-day ophthalmology or emergency care for possible retinal detachment.',
              [ 'fbn1RetinalDetachment', 'fbn1GeneReviews' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives of any age for the familial variant; carriers start echocardiography. Each child has a 50% chance of inheriting it. About 25% of cases are new, so a parent may test negative.',
              [ 'fbn1AccFamily', 'fbn1GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Schedule aortic imaging and drug cautions here; refer to aortic cardiology.',
      summary: 'Specialists set the diagnosis, medication, and surgical timing.',
      steps: [
        {
          title: 'Schedule aortic imaging',
          decision: 'Record root and ascending diameters in cm with Z-scores; set the next date by size and growth.',
          actions: [
            [
              'At result',
              'Transthoracic echocardiogram of the aortic root, ascending aorta, and valves; CT or MRI if a segment is poorly seen.',
              [ 'fbn1AccMarfan', 'fbn1GeneReviews' ]
            ],
            [
              'Adults, after the first echocardiogram',
              'CT or MRI of the thoracic aorta (class 2a). Image the whole aorta intermittently from young adulthood.',
              [ 'fbn1AccMarfan', 'fbn1GeneReviews' ]
            ],
            [
              '6 months after the first echocardiogram',
              'Repeat it to measure growth (class 1).',
              [ 'fbn1AccMarfan' ]
            ],
            [
              'Stable, root below 4.5 cm',
              'Echocardiogram yearly for life (class 1), even when early studies are normal.',
              [ 'fbn1AccMarfan', 'fbn1Detaint' ]
            ],
            [
              'Root 4.5 cm or more, growth 0.3 cm per year or more, or significant aortic regurgitation',
              'Image more often, at the interval the aortic team sets.',
              [ 'fbn1GeneReviews', 'fbn1AccMarfan' ]
            ]
          ]
        },
        {
          title: 'Remove avoidable aortic stressors',
          decision: 'Flag drug cautions for every prescriber; give activity advice at the first visit.',
          actions: [
            [
              'Antibiotics',
              'Avoid fluoroquinolones unless no alternative exists. Evidence is observational and general-population, untested in Marfan syndrome (HR 1.66, 95% CI 1.12–2.46, aneurysm or dissection within 60 days); ACC/AHA 2022 does not grade it.',
              [ 'fbn1GeneReviews', 'fbn1Levofloxacin', 'fbn1Fluoroquinolone', 'fbn1AccLifestyle' ]
            ],
            [
              'Other medicines and procedures',
              'Avoid decongestants and other cardiovascular stimulants, excessive caffeine, vasoconstrictors such as triptans, and LASIK (expert opinion). Do not use calcium channel blockers or ACE inhibitors for aortic protection; evidence in Marfan syndrome is lacking.',
              [ 'fbn1GeneReviews' ]
            ],
            [
              'Exercise',
              'Encourage 30–60 minutes of mild to moderate aerobic activity on at least 3–4 days a week once blood pressure is controlled (class 2a). Avoid contact and competitive sports, intense isometric exercise, and heavy lifting with breath-holding.',
              [ 'fbn1AccLifestyle', 'fbn1GeneReviews' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'fbn1AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis, medication, eyes',
          decision: 'Specialists confirm the diagnosis, choose the drug, and set surgical thresholds; track their plan here.',
          actions: [
            [
              'Clinical genetics',
              'Apply revised Ghent: without a family history, a Marfan-causing FBN1 variant plus aortic root Z-score 2.0 or more establishes the diagnosis; with ectopia lentis, the variant must be one previously linked to aortic disease. Family-history criteria differ; clinical genetics applies them. With neither feature, continue surveillance. A variant of uncertain significance does not start this pathway.',
              [ 'fbn1Ghent', 'fbn1GeneReviews', 'fbn1AccFamily', 'acmg' ]
            ],
            [
              'Cardiology with aortic expertise',
              'Beta-blocker or ARB at the maximally tolerated dose unless contraindicated (class 1, level A), from diagnosis or on progressive root dilation, including before Ghent criteria are met; both together is reasonable (class 2a). ARBs roughly halved the yearly root Z-score rise versus control (4 trials) and matched beta-blockers (3 trials). Continue here; check heart rate, blood pressure, and adherence.',
              [ 'fbn1AccMarfan', 'fbn1ArbMeta', 'fbn1GeneReviews' ]
            ],
            [
              'Ophthalmology',
              'Baseline examination for ectopia lentis, myopia, glaucoma, cataract, and retinal detachment risk; then yearly or as advised.',
              [ 'fbn1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds, symptoms, relatives',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Aortic root 5.0 cm or more',
              'Refer to cardiothoracic surgery for root replacement (class 1).',
              [ 'fbn1AccMarfan' ]
            ],
            [
              'Root 4.5 cm or more with family dissection, growth 0.3 cm per year or more, diffuse root and ascending dilation, or marked vertebral artery tortuosity',
              'Experienced aortic surgical team; surgery is reasonable (class 2a), as at root area to height ratio 10 cm²/m or more. Severe aortic regurgitation also brings referral forward.',
              [ 'fbn1AccMarfan', 'fbn1GeneReviews' ]
            ],
            [
              'Severe or progressive mitral regurgitation, or ventricular dysfunction',
              'Prompt cardiology or cardiac surgery review, independent of aortic size; 13% of diagnosed probands needed mitral-only surgery by age 60 years.',
              [ 'fbn1Detaint', 'fbn1GeneReviews' ]
            ],
            [
              'Arch, descending, or abdominal aneurysm 5.0 cm or more',
              'Refer for repair (class 2a).',
              [ 'fbn1AccMarfan' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; untreated mortality can reach 1–2% per hour. Teach this in advance.',
              [ 'fbn1AccDissection' ]
            ],
            [
              'New floaters, flashes, or visual shadow',
              'Same-day ophthalmology or emergency care for possible retinal detachment.',
              [ 'fbn1RetinalDetachment', 'fbn1GeneReviews' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives of any age for the familial variant; carriers start echocardiography. Each child has a 50% chance of inheriting it. About 25% of cases are new, so a parent may test negative.',
              [ 'fbn1AccFamily', 'fbn1GeneReviews' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing available).',
              [ 'fbn1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Mitral valve prolapse, dural ectasia, scoliosis, and pneumothorax have no separate adult schedule. Valves are reviewed on each surveillance echocardiogram; severe scoliosis may need orthopedic follow-up; assess the rest on symptoms.',
    sources: [ 'fbn1GeneReviews', 'fbn1AccMarfan' ]
  },
  otherGuidance: {
    title: 'Other FBN1-related care',
    items: [
      {
        name: 'Dural ectasia',
        text: 'No known effective therapy when symptomatic; assess new back or leg symptoms as usual.',
        sources: [ 'fbn1GeneReviews', 'fbn1Faivre', 'fbn1Arnaud' ]
      },
      {
        name: 'Pneumothorax',
        text: '7% of 1,575 patients. Treat in the standard way; with a documented predisposition, avoid breathing against resistance and positive-pressure ventilation where possible.',
        sources: [ 'fbn1Arnaud', 'fbn1GeneReviews' ]
      },
      {
        name: 'Scoliosis and other skeletal features',
        text: 'Scoliosis in 45–53% of diagnosed patients; refer to orthopedics for pain or progression, as bracing or surgery may be needed. Pectus repair is largely cosmetic; orthotics ease pes planus symptoms.',
        sources: [ 'fbn1GeneReviews', 'fbn1Faivre', 'fbn1Arnaud' ]
      }
    ]
  },
  closingNote: 'After root replacement or dissection: thoracic aorta MRI or CT yearly at first, every other year once stable for 2 years; abdominal aortic imaging every 3–5 years.',
  details: [
    {
      title: 'Severity',
      text: 'Dissection and its surgery drive most early deaths. With current care, life expectancy approaches the general population: 90% of 1,575 patients alive at age 60 years; in 570 Dutch adults (mean follow-up 8.2 years), 10-year survival 93.8% and dissection-free survival 84.2%.',
      sources: [ 'fbn1GeneReviews', 'fbn1Arnaud', 'fbn1Franken' ]
    },
    {
      title: 'Diagnosis',
      text: 'Revised Ghent cardinal features are aortic root enlargement and ectopia lentis. Without a family history, both together establish Marfan syndrome; with one, a bona fide FBN1 variant or a systemic score is also required.',
      sources: [ 'fbn1Ghent', 'fbn1GeneReviews', 'fbn1Detaint' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for familial thoracic aortic aneurysm and dissection; haploinsufficiency sufficient. No OR compares unselected pathogenic carriers with non-carriers. A biobank study of 12 historically reported variants (mostly p.Arg1170His) found OR 5.2 (95% CI 2.4–11.6) for any Marfan-related cardiovascular finding; it does not apply to a curated pathogenic result.',
      sources: [ 'fbn1ClinGen', 'fbn1Damrauer' ]
    },
    {
      title: 'Variant type',
      text: 'Truncating and other haploinsufficient variants carry more aortic risk than dominant-negative missense variants (HR 1.6–2.5, two cohorts), more skeletal involvement, and less ectopia lentis. Cysteine-removing in-frame variants approach truncating aortic risk; cysteine-adding variants carry the highest rate of lens surgery (48%) and the least aortic risk (29% lifelong); cysteine-removing variants have the most ectopia lentis (74%). Exons 24–32 are linked to earlier, more severe disease, including neonatal presentation. These are group averages; interpret the exact variant with genetics.',
      sources: [ 'fbn1Franken', 'fbn1Takeda', 'fbn1Arnaud', 'fbn1Faivre' ]
    },
    {
      title: 'Treatment if the aorta enlarges',
      text: 'Root replacement, often valve-sparing in experienced centers, is definitive; in one series 7% of 239 patients had at least moderate aortic regurgitation at 1 year. Imaging of the remaining aorta continues for life.',
      sources: [ 'fbn1AccMarfan' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance. Biallelic FBN1 variants are rare: 9 of 1,400 French probands (0.64%), none with two truncating variants. Severity ranged widely and was not uniformly worse, though earlier reports describe severe disease; in one family three compound heterozygous siblings had aortic dilation before age 30 years, one dying of dissection at 31 years. Some missense variants, such as p.Arg485Cys, are recessive in one family and dominant in others. No established pathway: refer to clinical genetics and an aortic center, use at least the Marfan surveillance above.',
    sources: [ 'fbn1Biallelic', 'fbn1CompoundHet', 'fbn1Recessive', 'fbn1Arg485Cys' ]
  },
  notes: [
    'The aortic schedule, surgical thresholds, pregnancy, family, and activity guidance follow the 2022 ACC/AHA aortic disease guideline, read in its PMC copy with the class and level of each recommendation recorded. GeneReviews (Dietz; revision February 17, 2022) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check and was not read, so feature frequencies come from the primary studies.',
    'International guidance differs. Pregnancy steps cite the 2025 ESC pregnancy guideline, read in its publisher full text: Table 6 wording for Marfan and HTAD aortic classes, the Pregnancy Heart Team for mWHO 2.0 class II–III and above, CT or MRI within 6 months before pregnancy, beta-blockers to be considered with fetal growth monitoring, cesarean considered above 45 mm, and ACE inhibitors and ARBs contraindicated. Its recommendation tables and Figure 8 (surgical thresholds) are images, so the class I surgical threshold above 45 mm and the column placement of each Marfan class rest on an open 2026 JACC Case Reports summary table. The 2018 ESC guideline (avoid pregnancy above 45 mm, or above 40 mm with a family history of dissection or sudden death; echocardiography every 4–12 weeks) is kept only as the source of the pregnancy dissection rates in Evidence; ESC 2025 lists family history of dissection as a risk factor in Figure 8, but no 40 mm Marfan threshold was found in its text. The 2024 ESC guideline on peripheral arterial and aortic diseases could not be read in full (its Marfan recommendation tables 60–64 were not accessed), so its thresholds are not reflected here.',
    'Clinic-proband figures overstate what a screening result in an unaffected adult predicts, and the only genotype-first data are small and lack systematic imaging. Figures are cumulative or point estimates in the cited cohorts, not remaining risk at the patient’s current age. Fluoroquinolone avoidance rests on general-population observational studies and drug labeling, not on a study in Marfan syndrome.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'fbn1AccMarfan',
    'fbn1GeneReviews',
    'fbn1EscPregnancy',
    'fbn1EscPregnancy2025',
    'fbn1EscAortaCases',
    'fbn1Wenger'
  ],
  sources: {
    fbn1GeneReviews: {
      title: 'FBN1-related Marfan syndrome',
      label: 'GeneReviews · FBN1 Marfan summary',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1335/',
      type: 'Clinical reference · Revision February 2022',
      note: 'Summary read through Europe PMC (PMID 20301510); full text not accessed. Supports the diagnostic rule, surgery at an aortic root approaching 5.0 cm, more-than-yearly imaging above about 4.5 cm or 0.3 cm per year, beta-blocker or ARB therapy, yearly eye examination, agents and activities to avoid, and testing relatives of any age.'
    },
    fbn1Ghent: {
      title: 'The revised Ghent nosology for the Marfan syndrome',
      label: 'Loeys et al. · J Med Genet 2010',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20591885/',
      type: 'International diagnostic criteria',
      note: 'Abstract read. Aortic root aneurysm and ectopia lentis are the cardinal features; FBN1 testing carries greater weight; a systemic score applies when either cardinal feature is absent.'
    },
    fbn1AccMarfan: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: Marfan syndrome',
      label: 'ACC/AHA 2022 · Section 6.1.2.2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'TTE at diagnosis and 6 months, then yearly if stable (1, C-EO); thoracic CT or MRI in adults (2a, C-EO); beta-blocker or ARB at maximally tolerated dose (1, A), both (2a, C-LD); root surgery at 5.0 cm or more (1, B-NR), at 4.5 cm or more with Table 10 risk features (2a, B-NR), at root area to height 10 cm²/m or more (2a, C-LD); distal aneurysm repair at 5.0 cm or more (2a, C-EO); post-repair imaging (1, C-LD; 2a, C-LD).'
    },
    fbn1AccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing and family screening',
      label: 'ACC/AHA 2022 · Section 6.1.2.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Cascade testing of at-risk relatives when a pathogenic or likely pathogenic variant is found (1, B-NR); variant carriers receive aortic imaging, TTE if adequate (1, B-NR); a variant of uncertain significance should not guide management.'
    },
    fbn1AccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Preconception genetic counseling, imaging, and dissection-risk counseling (1, C-LD); beta-blocker in pregnancy and postpartum (1, C-EO); TTE each trimester and postpartum (1, C-LD); MRI without gadolinium (1, C-LD); Marfan surgery before pregnancy above 4.5 cm (1, C-LD) or at 4.0–4.5 cm with risk features (2b, C-LD); delivery mode by diameter; supportive text on type B dissection and postpartum risk.'
    },
    fbn1AccLifestyle: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: physical activity, smoking, and evidence gaps',
      label: 'ACC/AHA 2022 · Sections 6.4.1.3, 10, 12.2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Avoid intense isometric exercise, heavy lifting, and collision sports (1, C-EO); 30–60 minutes of mild to moderate aerobic activity 3–4 days a week (2a, C-LD); smoking cessation in thoracic aneurysm (1, C-LD). Fluoroquinolone risk appears only as an evidence gap, with no graded recommendation.'
    },
    fbn1AccDissection: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: presentation of acute aortic syndromes',
      label: 'ACC/AHA 2022 · Section 7.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Abrupt severe sharp or stabbing chest, back, or abdominal pain; mortality as high as 1–2% per hour without prompt treatment.'
    },
    fbn1EscPregnancy: {
      title: '2018 ESC guidelines for the management of cardiovascular diseases during pregnancy',
      label: 'ESC 2018 · Pregnancy guideline',
      url: 'https://academic.oup.com/eurheartj/article/39/34/3165/5078465',
      type: 'European professional guideline',
      note: 'Narrative text and Table 3 read; the recommendation table is an image and classes were not extracted. Marfan dissection risk about 3% overall and about 1% below 40 mm; avoid pregnancy above 45 mm, or above 40 mm with family history of dissection or sudden death; mWHO IV above 45 mm; beta-blocker should be considered; echocardiography every 4–12 weeks and to 6 months postpartum.'
    },
    fbn1EscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025. Supersedes ESC 2018. Publisher full text read at academic.oup.com; recommendation tables and Figure 8 are images. Supports on this page: Table 6 (mWHO 2.0) wording for Marfan or other HTAD without dilatation, moderate dilatation 40–45 mm, and severe dilatation above 45 mm; expert counselling and care by the Pregnancy Heart Team for mWHO 2.0 class II–III and above; CT or MRI of the whole aorta within 6 months before pregnancy; beta-blockers throughout pregnancy should be considered in genetic aortopathies, with fetal growth monitoring; cesarean may be considered above 45 mm; ACE inhibitors and ARBs contraindicated in pregnancy (section 5.2.7).'
    },
    fbn1EscAortaCases: {
      title: 'Navigating the aortopathy dilemma in pregnancy: case series insights from a cardiac surgical center',
      label: 'Fairley et al. · JACC Case Rep 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13080823/',
      type: 'Case series with guideline summary tables',
      note: 'Open access; read through Europe PMC. Table 1 lists the ESC 2025 mWHO 2.0 classes for aortopathies (Marfan or other HTAD without dilatation II–III, Marfan 40–45 mm III, Marfan or other HTAD above 45 mm IV); Table 2 lists ESC 2025 prophylactic surgery before pregnancy for Marfan syndrome above 45 mm as class I. Used for the class column placement and the surgical threshold class, which are images or merged cells in the publisher text.'
    },
    fbn1Faivre: {
      title: 'Effect of mutation type and location on clinical outcome in 1,013 probands with Marfan syndrome or related phenotypes and FBN1 mutations',
      label: 'Faivre et al. · Am J Hum Genet 2007',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1950837/',
      type: 'International proband registry',
      note: 'Feature frequencies at last follow-up (median age 29 years), sex and variant-type comparisons by age 25 and 40 years. Probands from specialist clinics; mostly European ancestry; not for individual prognosis.'
    },
    fbn1Detaint: {
      title: 'Cardiovascular manifestations in men and women carrying a FBN1 mutation',
      label: 'Détaint et al. · Eur Heart J 2010',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20709720/',
      type: 'International proband registry',
      note: 'Abstract read. Age-60 cumulative estimates for aortic dilatation (96%), aortic events (74%), and mitral prolapse (77%); higher aortic risk in men (adjusted HR 1.4); conclusion that risk persists throughout life and justifies regular monitoring.'
    },
    fbn1Arnaud: {
      title: 'Clinical relevance of genotype–phenotype correlations beyond vascular events in a cohort study of 1500 Marfan syndrome patients with FBN1 pathogenic variants',
      label: 'Arnaud et al. · Genet Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8257477/',
      type: 'National cohort of probands and relatives',
      note: '1,575 patients: feature frequencies, survival 90% at 60 years, lifelong aortic event risk by variant class, and sex differences. No hazard or odds ratios reported.'
    },
    fbn1Franken: {
      title: 'Genotype impacts survival in Marfan syndrome',
      label: 'Franken et al. · Eur Heart J 2016',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26787436/',
      type: 'Prospective national registry',
      note: 'Abstract read. 570 Dutch adults; haploinsufficient versus dominant-negative hazard ratios for cardiovascular death, death or dissection, and any aortic complication; sex difference in aortic surgery; 10-year survival.'
    },
    fbn1Takeda: {
      title: 'Impact of pathogenic FBN1 variant types on the progression of aortic disease in patients with Marfan syndrome',
      label: 'Takeda et al. · Circ Genom Precis Med 2018',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29848614/',
      type: 'Single-country cohort',
      note: 'Abstract read. 248 Japanese patients; haploinsufficient versus dominant-negative adjusted HR 2.1 (95% CI 1.4–3.2) for severe aortic events.'
    },
    fbn1Wenger: {
      title: 'A genotype-first approach to exploring Mendelian cardiovascular traits with clear external manifestations',
      label: 'Wenger et al. · Genet Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7796917/',
      type: 'Genotype-first biobank study',
      note: '41 FBN1 carriers in BioMe and UK Biobank: Marfan diagnosis or suggestive features in 34%, aortic findings in 33% (BioMe echo) and 18% (UK Biobank records), ectopia lentis in 15%. Small samples and incomplete imaging.'
    },
    fbn1Damrauer: {
      title: 'FBN1 coding variants and nonsyndromic aortic disease',
      label: 'Damrauer et al. · Circ Genom Precis Med 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8375636/',
      type: 'Biobank carrier study',
      note: '70 carriers of 12 historically reported FBN1 variants in the Penn Medicine BioBank; OR 5.2 (95% CI 2.4–11.6) for any Marfan-related cardiovascular finding versus matched non-carriers. Variant set not restricted to curated pathogenic variants.'
    },
    fbn1ArbMeta: {
      title: 'Angiotensin receptor blockers and β blockers in Marfan syndrome: an individual patient data meta-analysis of randomised trials',
      label: 'Pitcher et al. · Lancet 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7613630/',
      type: 'Individual patient data meta-analysis',
      note: '7 trials, 1,442 patients: ARB versus control slowed aortic root Z-score growth by about half; ARB and beta-blocker effects were similar; the ARB effect held in patients already taking a beta-blocker. Not powered for clinical events.'
    },
    fbn1Fluoroquinolone: {
      title: 'Fluoroquinolone use and risk of aortic aneurysm and dissection: nationwide cohort study',
      label: 'Pasternak et al. · BMJ 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5842359/',
      type: 'Propensity-matched cohort study',
      note: 'Swedish general population: HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days versus amoxicillin; 82 extra cases per million treatment episodes. Not a Marfan population.'
    },
    fbn1Levofloxacin: {
      title: 'Levofloxacin prescribing information: risk of aortic aneurysm and dissection',
      label: 'FDA label · Levofloxacin section 5.9',
      url: 'https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/b8defac4-9deb-433b-928e-0ef4ee0123a2/spl-doc?hl=levofloxacin',
      type: 'US drug labeling · 2024',
      note: 'Epidemiologic studies show more aneurysm and dissection within 2 months of use; reserve for patients with or at increased risk of aneurysm only when no alternative exists.'
    },
    fbn1Losartan: {
      title: 'Losartan potassium tablets prescribing information',
      label: 'DailyMed · Losartan label',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1bf520a2-a50e-a6ae-0fdf-9be4e69729c0',
      type: 'US drug labeling · December 2024',
      note: 'Boxed warning: drugs acting on the renin-angiotensin system can injure or kill the fetus; discontinue as soon as pregnancy is detected.'
    },
    fbn1ClinGen: {
      title: 'FBN1 gene curation summary',
      label: 'ClinGen · FBN1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:3603',
      type: 'Curated gene resource',
      note: 'Definitive gene-disease validity for familial thoracic aortic aneurysm and dissection (2017); haploinsufficiency score 3; FBN1 variant curation expert panel.'
    },
    fbn1RetinalDetachment: {
      title: 'Retinal detachment',
      label: 'National Eye Institute · Retinal detachment',
      url: 'https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/retinal-detachment',
      type: 'Clinical reference',
      note: 'New floaters, flashes, or a shadow over vision are warning signs; retinal detachment is an emergency.'
    },
    fbn1Biallelic: {
      title: 'Homozygous and compound heterozygous mutations in the FBN1 gene: unexpected findings in molecular diagnosis of Marfan syndrome',
      label: 'Arnaud et al. · J Med Genet 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27582083/',
      type: 'National diagnostic series',
      note: 'Abstract read. 9 of 1,400 heterozygous-diagnosed probands (0.64%) had two FBN1 variants; severity varied and was not uniformly worse; no predictive severity assessment should be given.'
    },
    fbn1CompoundHet: {
      title: 'Compound heterozygous mutations in FBN1 in a large family with Marfan syndrome',
      label: 'McInerney-Leo et al. · Mol Genet Genomic Med 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7057098/',
      type: 'Family report',
      note: 'Abstract read. Three compound heterozygous siblings had aortic dilation before age 30 years; one died of dissection at 31 years.'
    },
    fbn1Recessive: {
      title: 'Homozygosity for a FBN1 missense mutation: clinical and molecular evidence for recessive Marfan syndrome',
      label: 'de Vries et al. · Eur J Hum Genet 2007',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17568394/',
      type: 'Family report',
      note: 'Abstract read. Two homozygous p.Arg485Cys cousins had Marfan syndrome; four heterozygous parents did not meet Ghent criteria.'
    },
    fbn1Arg485Cys: {
      title: 'Autosomal dominant Marfan syndrome caused by a previously reported recessive FBN1 variant',
      label: 'Overwater et al. · Mol Genet Genomic Med 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6393656/',
      type: 'Family reports',
      note: 'Abstract read. p.Arg485Cys caused dominant Marfan syndrome with aortic aneurysm and dissection in two other families.'
    }
  }
};
