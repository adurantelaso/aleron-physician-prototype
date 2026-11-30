// SMAD3 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// Generated from the shared Loeys-Dietz build; shared guideline sources are re-keyed with the gene prefix.
export default {
  symbol: 'SMAD3',
  meta: {
    full: 'SMAD family member 3',
    sub: 'Loeys-Dietz syndrome type 3',
    tags: 'Loeys-Dietz LDS LDS3 Aneurysms-osteoarthritis syndrome AOS Aorta Aortic aneurysm dissection Arterial tortuosity Intracranial aneurysm Osteoarthritis Osteochondritis dissecans HTAD Connective tissue'
  },
  genotype: 'Heterozygous',
  summary: 'Loeys-Dietz syndrome type 3 (aneurysms-osteoarthritis syndrome): aortic root aneurysm and dissection, often at mildly enlarged diameters, arterial aneurysms and tortuosity, and early-onset osteoarthritis. About half of carriers have an aortic event by age 54 years, later than with TGFBR1 or TGFBR2, usually dissection rather than planned surgery.',
  table: {
    caption: 'Aortic, arterial, and joint risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'seen', label: 'Frequency in cohort (%)' },
      { key: 'cum', label: 'Cumulative risk (%)' },
      { key: 'odds', label: 'Odds ratio (OR)' }
    ],
    rows: [
      {
        id: 'taad',
        name: 'Thoracic aortic aneurysm or dissection, any diagnosis',
        women: { seen: 'Not available', cum: 'Not available', odds: '9.52–20.00 (two biobanks)', preliminary: true },
        men: { seen: 'Not available', cum: 'Not available', odds: '9.52–20.00 (two biobanks)', preliminary: true }
      },
      {
        id: 'aortic-event',
        name: 'Aortic dissection or aortic aneurysm surgery',
        women: { seen: '37%', cum: '50% by age 54 years', odds: 'Not established' },
        men: { seen: '37%', cum: '50% by age 54 years', odds: 'Not established' }
      },
      {
        id: 'root',
        name: 'Aortic root aneurysm',
        women: { seen: '71%', cum: 'Not available', odds: 'Not established' },
        men: { seen: '71%', cum: 'Not available', odds: 'Not established' }
      },
      {
        id: 'arterial',
        name: 'Aneurysm of other thoracic or abdominal arteries',
        women: { seen: '33%', cum: 'Not available', odds: 'Not established' },
        men: { seen: '33%', cum: 'Not available', odds: 'Not established' }
      },
      {
        id: 'cerebrovascular',
        name: 'Cerebrovascular abnormality, of 16 imaged',
        women: { seen: '56%', cum: 'Not available', odds: 'Not established' },
        men: { seen: '56%', cum: 'Not available', odds: 'Not established' }
      },
      {
        id: 'osteoarthritis',
        name: 'Early-onset osteoarthritis or osteochondritis dissecans',
        women: { seen: 'Not established', cum: 'Not established', odds: 'Not established' },
        men: { seen: 'Not established', cum: 'Not established', odds: 'Not established' }
      }
    ],
    note: 'Aortic event row: 212 carriers; other frequencies: 44 carriers with systematic imaging. All rows pool both sexes. OR: carriers versus non-carriers in two biobanks, not pooled (Penn Medicine Biobank 9.52; Geisinger MyCode 20.00). † Preprint.'
  },
  riskDetails: {
    notes: [
      'Both cohorts were assembled at specialist centers through affected families. No OR exists for dissection alone.'
    ],
    sections: [
      {
        title: 'Thoracic aortic aneurysm or dissection, any diagnosis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 20.00 (95% CI 5.47–73.16) in Geisinger MyCode, the highest of any HTAD gene there, and 9.52 (1.97–45.96) in Penn Medicine Biobank, adjusted for age, sex, and ancestry; few carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 20.00 (95% CI 5.47–73.16) in Geisinger MyCode, the highest of any HTAD gene there, and 9.52 (1.97–45.96) in Penn Medicine Biobank, adjusted for age, sex, and ancestry; few carriers.'
          }
        ],
        sources: [ 'smad3DePaolo' ]
      },
      {
        title: 'Aortic dissection or aortic aneurysm surgery',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 37% of 212 carriers; 70% of events were dissections. 50% by age 54 years; none in childhood. Median age at first event 42 years with MH2-domain missense and 49 years with loss-of-function variants (p = 0.003), with equal event frequency.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 37% of 212 carriers; 70% of events were dissections. 50% by age 54 years; none in childhood. Median age at first event 42 years with MH2-domain missense and 49 years with loss-of-function variants (p = 0.003), with equal event frequency.'
          },
          {
            label: 'Gene comparison',
            text: 'Across 1,028 carriers of 7 HTAD genes, SMAD3 carriers had more type A dissection than elective aneurysm surgery, the opposite of TGFBR2.'
          },
          {
            label: 'Diameter at dissection',
            text: '7 families: 15 deaths at a mean age of 54 years (SD 15 years), 9 from dissection at 4.0–6.3 cm. 20% of those first presenting with joint disease died suddenly of dissection.'
          }
        ],
        sources: [ 'smad3Hostetler', 'smad3Regalado', 'smad3vanderLinde', 'smad3vandeLaar' ]
      },
      {
        title: 'Aortic root aneurysm',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 71% of 44 carriers (mean age 42 years); any cardiovascular abnormality in almost 90% of 45 carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 71% of 44 carriers (mean age 42 years); any cardiovascular abnormality in almost 90% of 45 carriers.'
          }
        ],
        sources: [ 'smad3vanderLinde', 'smad3vandeLaar' ]
      },
      {
        title: 'Aneurysm of other thoracic or abdominal arteries',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 33% of 44 carriers; arterial tortuosity in 48%. Some families have thoracic, intracranial, abdominal aortic, and iliac aneurysms without joint features.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 33% of 44 carriers; arterial tortuosity in 48%. Some families have thoracic, intracranial, abdominal aortic, and iliac aneurysms without joint features.'
          }
        ],
        sources: [ 'smad3vanderLinde', 'smad3Regalado2011' ]
      },
      {
        title: 'Cerebrovascular abnormality',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 9 of 16 imaged (56%), a selected subgroup. Cerebral aneurysms 10–18% across LDS; intracranial aneurysms segregate with SMAD3 in some families.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 9 of 16 imaged (56%), a selected subgroup. Cerebral aneurysms 10–18% across LDS; intracranial aneurysms segregate with SMAD3 in some families.'
          }
        ],
        sources: [ 'smad3vanderLinde', 'smad3AccLds', 'smad3Regalado2011' ]
      },
      {
        title: 'Early-onset osteoarthritis or osteochondritis dissecans',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Frequency not established. Early joint disease was the first reason for care in most of 45 carriers and affected most people in the defining families.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Frequency not established. Early joint disease was the first reason for care in most of 45 carriers and affected most people in the defining families.'
          }
        ],
        sources: [ 'smad3vandeLaar', 'smad3vandeLaar2011' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate aortic imaging and drug safety here; refer surgery and pregnancy.',
      summary: 'Specialists set medication, surgical timing, and pregnancy plans.',
      steps: [
        {
          title: 'Schedule aortic and arterial imaging',
          decision: 'Record root and ascending diameters in cm with Z-scores; set intervals by size, growth, and family history.',
          actions: [
            [
              'At result',
              'Transthoracic echocardiogram of the root and ascending aorta with valve assessment, repeated at 6 months, then yearly while stable (class 1). ESC 2024: every 6–12 months.',
              [ 'smad3AccLds', 'smad3EscLds' ]
            ],
            [
              'At result',
              'One head-to-pelvis MRI or CT angiogram for aneurysm, dissection, and tortuosity of the aorta and its branches (class 1).',
              [ 'smad3AccLds', 'smad3EscLds', 'smad3GeneReviews' ]
            ],
            [
              'No disease beyond the root and ascending aorta',
              'Chest-to-pelvis MRI or CT every 2 years, sooner with family distal events, and cerebral MRI or CT angiography every 2–3 years (class 2a). ESC 2024: head-to-pelvis every 1–3 years; GeneReviews: at least every other year.',
              [ 'smad3AccLds', 'smad3EscLds', 'smad3GeneReviews' ]
            ],
            [
              'Any segment or branch dilated or dissected',
              'Image it with MRI or CT yearly (class 1), or as the aortic team sets.',
              [ 'smad3AccLds' ]
            ],
            [
              'Root or ascending aorta above 4.2 cm and growing 0.3 cm per year or more',
              'Image more often than yearly (ESC 2024).',
              [ 'smad3EscLds' ]
            ]
          ]
        },
        {
          title: 'Remove avoidable aortic stressors',
          decision: 'Flag drug cautions in the chart for every prescriber.',
          actions: [
            [
              'Thoracic aortic aneurysm with blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); a beta-blocker is reasonable, with an ARB as an adjunct (class 2a).',
              [ 'smad3AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Observational HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days.',
              [ 'smad3EscHtad', 'smad3FdaFq', 'smad3Pasternak', 'smad3AccLifestyle' ]
            ],
            [
              'Other medicines',
              'Avoid routine decongestants and other cardiovascular stimulants, and triptans (expert opinion).',
              [ 'smad3GeneReviews', 'smad3Primer' ]
            ],
            [
              'Exercise',
              'No contact or competitive sports, isometric exercise such as heavy lifting, or exertion to exhaustion (class 1 once aortic disease is significant). Encourage 30–60 minutes of mild to moderate aerobic activity on 3–4 days a week once blood pressure is controlled (class 2a).',
              [ 'smad3AccLifestyle', 'smad3GeneReviews', 'smad3Primer' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'smad3AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis and medication',
          decision: 'Specialists confirm the diagnosis, choose the drug, and set the surgical threshold; track their plan here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and counsel (class 1). The variant plus root enlargement, type A dissection, or compatible features establishes LDS; carriers without them keep full surveillance. A variant of uncertain significance does not start this plan.',
              [ 'smad3AccFamily', 'smad3GeneReviews' ]
            ],
            [
              'Cardiology with aortic expertise, ideally an HTAD center (ESC 2024, class 1)',
              'Agree imaging and medication: beta-blocker, ARB, or both at maximally tolerated doses (class 2a; no LDS trials). With no childhood events seen, timing in young carriers is a specialist decision. Continue the drug here; check heart rate, blood pressure, and adherence.',
              [ 'smad3AccLds', 'smad3EscHtad', 'smad3Primer' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask about pregnancy plans at every review.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing available), preconception echocardiography plus MRI or CT of the remaining aorta, and dissection-risk counseling with cardiology and maternal-fetal medicine (class 1). Anesthesia reviews cervical spine and dural ectasia before delivery.',
              [ 'smad3AccPregnancy', 'smad3EscHtad', 'smad3GeneReviews', 'smad3Primer' ]
            ],
            [
              'Root or ascending aorta 4.0 cm or larger',
              'Surgery before pregnancy may be considered (class 2b).',
              [ 'smad3AccPregnancy' ]
            ],
            [
              'Able to conceive and taking an ARB',
              'Discuss contraception; switch to a beta-blocker before conception, since ARBs are contraindicated in pregnancy. Continue it through pregnancy and postpartum unless contraindicated (class 1).',
              [ 'smad3AccPregnancy', 'smad3Primer' ]
            ],
            [
              'Pregnant',
              'High-risk care with maternal-fetal medicine and cardiology, delivering where emergency aortic surgery is available (class 2a). Echocardiogram each trimester and several weeks postpartum; non-gadolinium MRI, not CT, for other segments (class 1). Vaginal delivery below 4.0 cm (class 1); cesarean reasonable at 4.5 cm or larger (class 2a), considered at 4.0–4.5 cm (class 2b). Dissection risk lasts up to 12 weeks postpartum.',
              [ 'smad3AccPregnancy' ]
            ],
            [
              'Counseling on risk',
              'Data are limited: one series had no pregnancy-related dissection, but only 2 women had known prior diameters. ACC/AHA groups SMAD3 with the more aggressive LDS genes.',
              [ 'smad3AccPregnancy' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer to an experienced aortic team to replace the root and whole ascending aorta (class 2a; ESC 2024: consider). Family history, age, and growth inform timing; fatal dissections in one 7-family cohort occurred at 4.0–6.3 cm.',
              [ 'smad3AccLds', 'smad3EscLds', 'smad3vanderLinde' ]
            ],
            [
              'Below 4.5 cm with family dissection at small diameter, or rapid growth',
              'Discuss earlier surgery with the aortic team as a shared decision.',
              [ 'smad3AccLds', 'smad3vanderLinde' ]
            ],
            [
              'Root growth above 0.5 cm per year at any size',
              'Ask for early surgical consultation.',
              [ 'smad3Primer' ]
            ],
            [
              'Intact arch, descending, or abdominal aorta 4.5 cm or larger',
              'Refer to the aortic team; replacement may be considered (class 2b), weighing growth, family history, and surgical risk.',
              [ 'smad3AccLds' ]
            ],
            [
              'Intracranial or branch-artery aneurysm',
              'Refer to neurovascular or vascular surgery; no LDS-specific threshold exists, so size, growth, and symptoms guide treatment.',
              [ 'smad3Primer', 'smad3AccLds' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this in advance. Untreated ascending dissection kills 1–2% per hour early on.',
              [ 'smad3AccDissection' ]
            ],
            [
              'Sudden severe headache',
              'Emergency evaluation for intracranial hemorrhage.',
              [ 'smad3vanderLinde', 'smad3Regalado2011' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives of any age (class 1); carriers start this imaging. Each child has a 50% chance. Reported SMAD3 disease is mostly familial with reduced penetrance, so test both parents even if neither has aortic disease; the 75% new-variant figure applies to LDS overall. Early joint disease in a relative is a clue.',
              [ 'smad3AccFamily', 'smad3EscHtad', 'smad3GeneReviews', 'smad3Hostetler', 'smad3vanderLinde' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate aortic imaging and drug safety here; refer surgical decisions.',
      summary: 'Specialists set medication and surgical timing.',
      steps: [
        {
          title: 'Schedule aortic and arterial imaging',
          decision: 'Record root and ascending diameters in cm with Z-scores; set intervals by size, growth, and family history.',
          actions: [
            [
              'At result',
              'Transthoracic echocardiogram of the root and ascending aorta with valve assessment, repeated at 6 months, then yearly while stable (class 1). ESC 2024: every 6–12 months.',
              [ 'smad3AccLds', 'smad3EscLds' ]
            ],
            [
              'At result',
              'One head-to-pelvis MRI or CT angiogram for aneurysm, dissection, and tortuosity of the aorta and its branches (class 1).',
              [ 'smad3AccLds', 'smad3EscLds', 'smad3GeneReviews' ]
            ],
            [
              'No disease beyond the root and ascending aorta',
              'Chest-to-pelvis MRI or CT every 2 years, sooner with family distal events, and cerebral MRI or CT angiography every 2–3 years (class 2a). ESC 2024: head-to-pelvis every 1–3 years; GeneReviews: at least every other year.',
              [ 'smad3AccLds', 'smad3EscLds', 'smad3GeneReviews' ]
            ],
            [
              'Any segment or branch dilated or dissected',
              'Image it with MRI or CT yearly (class 1), or as the aortic team sets.',
              [ 'smad3AccLds' ]
            ],
            [
              'Root or ascending aorta above 4.2 cm and growing 0.3 cm per year or more',
              'Image more often than yearly (ESC 2024).',
              [ 'smad3EscLds' ]
            ]
          ]
        },
        {
          title: 'Remove avoidable aortic stressors',
          decision: 'Flag drug cautions in the chart for every prescriber.',
          actions: [
            [
              'Thoracic aortic aneurysm with blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); a beta-blocker is reasonable, with an ARB as an adjunct (class 2a).',
              [ 'smad3AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Observational HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days.',
              [ 'smad3EscHtad', 'smad3FdaFq', 'smad3Pasternak', 'smad3AccLifestyle' ]
            ],
            [
              'Other medicines',
              'Avoid routine decongestants and other cardiovascular stimulants, and triptans (expert opinion).',
              [ 'smad3GeneReviews', 'smad3Primer' ]
            ],
            [
              'Exercise',
              'No contact or competitive sports, isometric exercise such as heavy lifting, or exertion to exhaustion (class 1 once aortic disease is significant). Encourage 30–60 minutes of mild to moderate aerobic activity on 3–4 days a week once blood pressure is controlled (class 2a).',
              [ 'smad3AccLifestyle', 'smad3GeneReviews', 'smad3Primer' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'smad3AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis and medication',
          decision: 'Specialists confirm the diagnosis, choose the drug, and set the surgical threshold; track their plan here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and counsel (class 1). The variant plus root enlargement, type A dissection, or compatible features establishes LDS; carriers without them keep full surveillance. A variant of uncertain significance does not start this plan.',
              [ 'smad3AccFamily', 'smad3GeneReviews' ]
            ],
            [
              'Cardiology with aortic expertise, ideally an HTAD center (ESC 2024, class 1)',
              'Agree imaging and medication: beta-blocker, ARB, or both at maximally tolerated doses (class 2a; no LDS trials). With no childhood events seen, timing in young carriers is a specialist decision. Continue the drug here; check heart rate, blood pressure, and adherence.',
              [ 'smad3AccLds', 'smad3EscHtad', 'smad3Primer' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer to an experienced aortic team to replace the root and whole ascending aorta (class 2a; ESC 2024: consider). Family history, age, and growth inform timing; fatal dissections in one 7-family cohort occurred at 4.0–6.3 cm.',
              [ 'smad3AccLds', 'smad3EscLds', 'smad3vanderLinde' ]
            ],
            [
              'Below 4.5 cm with family dissection at small diameter, or rapid growth',
              'Discuss earlier surgery with the aortic team as a shared decision.',
              [ 'smad3AccLds', 'smad3vanderLinde' ]
            ],
            [
              'Root growth above 0.5 cm per year at any size',
              'Ask for early surgical consultation.',
              [ 'smad3Primer' ]
            ],
            [
              'Intact arch, descending, or abdominal aorta 4.5 cm or larger',
              'Refer to the aortic team; replacement may be considered (class 2b), weighing growth, family history, and surgical risk.',
              [ 'smad3AccLds' ]
            ],
            [
              'Intracranial or branch-artery aneurysm',
              'Refer to neurovascular or vascular surgery; no LDS-specific threshold exists, so size, growth, and symptoms guide treatment.',
              [ 'smad3Primer', 'smad3AccLds' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this in advance. Untreated ascending dissection kills 1–2% per hour early on.',
              [ 'smad3AccDissection' ]
            ],
            [
              'Sudden severe headache',
              'Emergency evaluation for intracranial hemorrhage.',
              [ 'smad3vanderLinde', 'smad3Regalado2011' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives of any age (class 1); carriers start this imaging. Each child has a 50% chance. Reported SMAD3 disease is mostly familial with reduced penetrance, so test both parents even if neither has aortic disease; the 75% new-variant figure applies to LDS overall. Early joint disease in a relative is a clue.',
              [ 'smad3AccFamily', 'smad3EscHtad', 'smad3GeneReviews', 'smad3Hostetler', 'smad3vanderLinde' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing available).',
              [ 'smad3EscHtad', 'smad3GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Joint, skeletal, and cervical spine features have no fixed schedule; assess them at each visit.',
    sources: [ 'smad3GeneReviews' ]
  },
  otherGuidance: {
    title: 'Other SMAD3-related care',
    items: [
      {
        name: 'Early-onset osteoarthritis',
        text: 'Refer to orthopedics or rheumatology for early joint pain, osteochondritis dissecans, or spinal disease. Avoid activities that cause joint injury or pain.',
        sources: [ 'smad3vandeLaar', 'smad3GeneReviews' ]
      },
      {
        name: 'Heart rhythm and muscle',
        text: 'Atrial fibrillation 22%, mild left ventricular hypertrophy 19%, mitral valve abnormalities 51%. Check rhythm at visits; review ventricle and valves on each echocardiogram.',
        sources: [ 'smad3vanderLinde', 'smad3Primer' ]
      }
    ]
  },
  closingNote: 'After root replacement or dissection, image the rest of the aorta and branches for life; the whole ascending aorta is replaced because distal dissection can follow root-only repair.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for HTAAD, category A; sufficient evidence for haploinsufficiency. About 2% of familial thoracic aortic aneurysm in one series.',
      sources: [ 'smad3Renard', 'smad3ClinGen', 'smad3Regalado2011' ]
    },
    {
      title: 'Treatment if the aorta enlarges',
      text: 'Valve-sparing replacement of the root and whole ascending aorta at an experienced center; open repair over endovascular for thoracoabdominal aneurysm. Interventions are common after dissection.',
      sources: [ 'smad3AccLds' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic SMAD3 condition is established; IPO8 is the only recessive LDS gene. Refer to clinical genetics and an aortic center, use at least this surveillance under their direction, and test both parental lines.',
    sources: [ 'smad3GeneReviews' ]
  },
  notes: [
    'Imaging, medication, surgical thresholds, pregnancy, family, and activity guidance follow the 2022 ACC/AHA aortic disease guideline, read in its PMC copy with the class and level of each recommendation recorded. The 2024 ESC guideline was read in its published version from the University of Geneva open archive; its LDS recommendations and Figure 42 thresholds agree with ACC/AHA on diameters but differ on intervals (echocardiography every 6–12 months; head-to-pelvis imaging every 1–3 years) and add a graded fluoroquinolone caution. GeneReviews (Loeys and Dietz; revision September 12, 2024) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check, so gene-level frequencies come from the primary studies.',
    'The two largest SMAD3 cohorts (Montalcino Aortic Consortium 2019 and the 2022 seven-gene comparison) were read only as abstracts because the publishers’ pages were behind a bot check, so sex-specific and diameter-specific figures from them are not included. The per-gene OR is read from Figure 3 of the 2025 preprint.',
    'Figures are cumulative frequencies or point estimates in the cited cohorts, not remaining risk at the patient’s current age. Registry figures come from specialist centers and overstate what a screening result in an unaffected adult predicts. Fluoroquinolone avoidance rests on general-population observational studies and drug labeling, not on a study in LDS.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'smad3AccLds', 'smad3EscLds', 'smad3GeneReviews', 'smad3Hostetler', 'smad3DePaolo' ],
  sources: {
    smad3AccLds: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: Loeys-Dietz syndrome',
      label: 'ACC/AHA 2022 · Section 6.1.2.3',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Read in the PMC copy with class and level. TTE at baseline, at 6 months, then yearly if stable (1, C-EO); yearly MRI or CT of any dilated or dissected segment (1, C-EO); baseline head-to-pelvis MRI or CT (1, C-LD); chest-to-pelvis MRI or CT every 2 years without distal or branch disease (2a, C-EO); cerebral MRI or CT every 2–3 years if the first screen is clear (2a, C-EO); beta-blocker, ARB, or both at maximally tolerated doses (2a, C-EO; no trials in LDS); gene-informed root threshold (1, C-LD). Table 11 for SMAD3: surgery at 4.5 cm or more (2a, C-EO), with family history, age, and growth also informing the threshold; intact arch, descending, or abdominal aorta at 4.5 cm may be considered (2b, C-EO). Supportive text: cerebral aneurysms in 10–18% of LDS; replace the whole ascending aorta at root surgery.'
    },
    smad3AccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing and family screening',
      label: 'ACC/AHA 2022 · Section 6.1.2.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Genetic counseling and gene-informed management for a pathogenic or likely pathogenic HTAD variant (1, B-NR); cascade testing of at-risk relatives, with aortic imaging for carriers (1, B-NR); a variant of uncertain significance should not guide management.'
    },
    smad3AccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Preconception genetic counseling, aortic imaging, and dissection-risk counseling (1, C-LD); multidisciplinary care and delivery where emergency aortic repair is available (2a, C-EO); beta-blocker through pregnancy and postpartum (1, C-EO); TTE each trimester and several weeks postpartum (1, C-LD); MRI without gadolinium over CT (1, C-LD); vaginal delivery below 4.0 cm (1, C-EO), cesarean reasonable at 4.5 cm or more (2a, C-EO), cesarean may be considered at 4.0–4.5 cm in HTAD (2b, C-EO). TGFBR1, TGFBR2, or SMAD3 with a diameter of 4.0 cm or more: surgery before pregnancy may be considered (2b, C-EO). In a SMAD3 pregnancy series no aortic dissection was reported, but only 2 women had aortic diameters known before pregnancy. ARBs and ACE inhibitors are contraindicated in pregnancy. Most pregnancy dissections occur in the third trimester or up to 12 weeks postpartum.'
    },
    smad3AccLifestyle: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: blood pressure, smoking, physical activity, and evidence gaps',
      label: 'ACC/AHA 2022 · Sections 6.4.1, 10, 12.2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Thoracic aortic aneurysm: treat average blood pressure of 130/80 mm Hg or higher (1, B-NR); beta-blocker reasonable (2a, C-LD) with an ARB as adjunct (2a, C-EO); smoking cessation (1, C-LD). Significant aortic disease: avoid intense isometric exercise, burst exertion, and collision sports (1, C-EO); 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (2a, C-LD). Fluoroquinolone risk appears only as an evidence gap, with no graded recommendation.'
    },
    smad3AccDissection: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: aortic dissection definition and presentation',
      label: 'ACC/AHA 2022 · Sections 2.4.1, 7.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Untreated symptomatic ascending dissection carries early mortality of 1–2% per hour; the usual presentation is abrupt, severe, sharp or stabbing chest or back pain, sometimes abdominal.'
    },
    smad3EscLds: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: Loeys-Dietz syndrome',
      label: 'ESC 2024 · Section 10.1.4.1',
      url: 'https://archive-ouverte.unige.ch/unige:181164',
      type: 'European professional guideline',
      note: 'Published version read from the University of Geneva open archive (Eur Heart J 2024;45:3538–3700). TTE at baseline and every 6–12 months (I, C), more often above 42 mm (4.2 cm) with growth of 3 mm (0.3 cm) per year or more; baseline head-to-pelvis CMR or CT, then CMR, CT, or duplex every 1–3 years (I, C); root replacement should be considered above 45 mm (4.5 cm) (IIa, C); gene- and risk-adjusted thresholds may be considered (IIb, C). High-risk features: specific variants (TGFBR2 p.Arg528His or p.Arg528Cys), women with TGFBR2 variants and small body size, severe extra-aortic features, family history of dissection, growth of 3 mm per year or more. Figure 42: SMAD3, consider surgery at 45 mm (4.5 cm).'
    },
    smad3EscHtad: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: heritable thoracic aortic disease and aneurysm medical care',
      label: 'ESC 2024 · Sections 9.2.4, 10.1',
      url: 'https://archive-ouverte.unige.ch/unige:181164',
      type: 'European professional guideline',
      note: 'Evaluation of known or suspected HTAD in an experienced center (I, C); individualized, shared-decision management (I, C); cascade testing of at-risk relatives irrespective of age (I, C); preconception genetic counseling for couples in which a partner has or is at risk of HTAD (I, C). Fluoroquinolones are generally discouraged in aortic aneurysm and may be considered only for a compelling indication without reasonable alternative (IIb, B). Section 9.2.4 text: cautious use should not be discouraged when there is a clinical indication; do not withhold it in aortic disease when clinically necessary.'
    },
    smad3GeneReviews: {
      title: 'Loeys-Dietz syndrome',
      label: 'GeneReviews · Loeys-Dietz syndrome summary',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1133/',
      type: 'Clinical reference · Revision September 12, 2024',
      note: 'Summary read through Europe PMC (PMID 20301312); the NCBI full text was behind a bot check and was not read. Supports diagnosis (variant plus root enlargement, type A dissection, or compatible features), yearly echocardiography and whole-arterial-tree MRA or CTA at least every other year, agents and activities to avoid, review of skeletal, allergic, and hernia features at each visit, high-risk pregnancy with uterine rupture risk, testing relatives of any age, and that about 75% of probands have a de novo variant.'
    },
    smad3Primer: {
      title: 'Loeys-Dietz syndrome: a primer for diagnosis and management',
      label: 'MacCarrick et al. · Genet Med 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4131122/',
      type: 'Expert review and management guidance',
      note: 'Full text read. Avoid stimulants and vasoconstrictors; avoid contact or competitive sports, isometric exercise, and exertion to exhaustion; early surgical consultation for root growth above 0.5 cm per year; cerebral hemorrhage among the main causes of death in LDS types 1 and 2; cervical spine instability in 51% of LDS types 1 and 2; pregnancy as high risk (4 dissections and 2 uterine ruptures among 12 women in the first series); stop ARBs before pregnancy and continue a beta-blocker. Its 4.0 cm adult surgical threshold predates the 2022 guideline.'
    },
    smad3FdaFq: {
      title: 'FDA: fluoroquinolones boost risk of aortic ruptures, tears',
      label: 'AAFP News · FDA safety communication 2019',
      url: 'https://www.aafp.org/news/health-of-the-public/20190109fluoroquinolones.html',
      type: 'Report of a US regulatory safety communication',
      note: 'Read as the AAFP report of the December 2018 FDA Drug Safety Communication; the FDA page itself did not load. Avoid fluoroquinolones, unless no other treatment is available, in patients with peripheral atherosclerotic vascular disease, hypertension, genetic conditions such as Marfan or Ehlers-Danlos syndrome, and elderly patients. LDS is not named.'
    },
    smad3Pasternak: {
      title: 'Fluoroquinolone use and risk of aortic aneurysm and dissection: nationwide cohort study',
      label: 'Pasternak et al. · BMJ 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5842359/',
      type: 'Propensity-matched cohort study',
      note: 'Abstract read. Swedish general population: hazard ratio 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days versus amoxicillin, mainly aneurysm; 82 extra cases per million treatment episodes. Not an LDS population.'
    },
    smad3ClinGen: {
      title: 'SMAD3 gene curation summary',
      label: 'ClinGen · SMAD3',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:6769',
      type: 'Curated gene resource',
      note: 'No gene-disease validity curation is listed on the gene page; the HTAD expert panel publication (Renard 2018) classified SMAD3 definitive for HTAAD. Sufficient evidence for haploinsufficiency for aneurysm-osteoarthritis syndrome (April 22, 2020). Strong actionability for LDS and familial thoracic aortic aneurysm in adults and children.'
    },
    smad3Renard: {
      title: 'Clinical validity of genes for heritable thoracic aortic aneurysm and dissection',
      label: 'Renard et al. · JACC 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6378369/',
      type: 'ClinGen HTAD expert curation',
      note: 'Full text read. SMAD3 definitive for HTAAD (Loeys-Dietz syndrome 3, aneurysm-osteoarthritis syndrome) and in category A, which should trigger aortic imaging, medical therapy, and family screening; pathogenic variants are nonsense or missense variants with loss of function, mostly in the MH2 domain.'
    },
    smad3DePaolo: {
      title: 'Genome-first approach to rare and common variant risk of thoracic aortic aneurysm and dissection',
      label: 'DePaolo et al. · medRxiv 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12140516/',
      type: 'Genotype-first biobank study (preprint)',
      note: 'Preprint full text and Figure 3 read. Pathogenic or likely pathogenic carriers versus non-carriers in Penn Medicine Biobank and Geisinger MyCode, prevalent thoracic aortic aneurysm or dissection from health records, logistic regression adjusted for age, sex, and 5 principal components. SMAD3: OR 20.00 (95% CI 5.47–73.16) in MyCode and 9.52 (1.97–45.96) in Penn Medicine Biobank. Pooled across 11 genes, OR 13.5 (5.3–34.6). The peer-reviewed version (Eur Heart J 2026) reports the same pooled estimate; its per-gene figure was not checked.'
    },
    smad3Hostetler: {
      title: 'SMAD3 pathogenic variants: risk for thoracic aortic disease and associated complications from the Montalcino Aortic Consortium',
      label: 'Hostetler et al. · J Med Genet 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30661052/',
      type: 'International specialist cohort',
      note: 'Abstract read. 212 carriers of 51 variants: aortic events in 37%, 70% of them dissections; cumulative risk 50% by age 54 years; no childhood events; earlier events with MH2 missense than loss-of-function variants.'
    },
    smad3vanderLinde: {
      title: 'Aggressive cardiovascular phenotype of aneurysms-osteoarthritis syndrome caused by pathogenic SMAD3 variants',
      label: 'van der Linde et al. · JACC 2012',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22633655/',
      type: 'Family cohort with systematic imaging',
      note: 'Abstract read. 44 carriers from 7 families: root aneurysm 71%, other arterial aneurysms 33%, tortuosity 48%, cerebrovascular abnormalities in 56% of 16 imaged; 9 of 15 deaths from dissection at 4.0–6.3 cm; atrial fibrillation 22%, left ventricular hypertrophy 19%, mitral abnormalities 51%; early elective repair advised.'
    },
    smad3vandeLaar: {
      title: 'Phenotypic spectrum of the SMAD3-related aneurysms-osteoarthritis syndrome',
      label: 'van de Laar et al. · J Med Genet 2012',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22167769/',
      type: 'Family cohort',
      note: 'Abstract read. 45 carriers from 8 families: early-onset joint disease the first complaint in most; cardiovascular abnormalities in almost 90%; 20% of those presenting with joint disease died suddenly of dissection.'
    },
    smad3vandeLaar2011: {
      title: 'Mutations in SMAD3 cause a syndromic form of aortic aneurysms and dissections with early-onset osteoarthritis',
      label: 'van de Laar et al. · Nat Genet 2011',
      url: 'https://pubmed.ncbi.nlm.nih.gov/21217753/',
      type: 'Gene discovery study',
      note: 'Abstract read. Defines the syndrome: aneurysms, dissections, and tortuosity throughout the arterial tree, with early-onset osteoarthritis in most affected individuals.'
    },
    smad3Regalado2011: {
      title: 'Exome sequencing identifies SMAD3 mutations as a cause of familial thoracic aortic aneurysm and dissection with intracranial and other arterial aneurysms',
      label: 'Regalado et al. · Circ Res 2011',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4115811/',
      type: 'Family sequencing study',
      note: 'Abstract read. SMAD3 variants in about 2% of familial thoracic aortic aneurysm; families with intracranial, abdominal aortic, and iliac aneurysms, some without osteoarthritis features.'
    },
    smad3Regalado: {
      title: 'Comparative risks of initial aortic events associated with genetic thoracic aortic disease',
      label: 'Regalado et al. · JACC 2022',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36007983/',
      type: 'Multicenter retrospective cohort',
      note: 'Abstract read; full text behind a publisher check. 1,028 carriers in 7 HTAD genes: aortic event risk differs among LDS genes; SMAD3 has higher type A dissection than elective surgery incidence.'
    }
  }
};
