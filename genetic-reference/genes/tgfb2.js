// TGFB2 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// Generated from the shared Loeys-Dietz build; shared guideline sources are re-keyed with the gene prefix.
export default {
  symbol: 'TGFB2',
  meta: {
    full: 'Transforming growth factor beta 2',
    sub: 'Loeys-Dietz syndrome type 4',
    tags: 'Loeys-Dietz LDS LDS4 Aorta Aortic aneurysm dissection Arterial tortuosity Intracranial aneurysm Mitral valve HTAD Connective tissue'
  },
  genotype: 'Heterozygous loss-of-function variant',
  summary: 'TGFB2 loss-of-function variants cause Loeys-Dietz syndrome type 4: aortic root aneurysm and dissection, with intracranial aneurysm and mitral valve disease in some families. The aortic course appears milder than with TGFBR1, TGFBR2, or SMAD3, with incomplete penetrance, so surgical thresholds are less aggressive.',
  table: {
    caption: 'Aortic and arterial risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'seen', label: 'Frequency in cohort (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'taad',
        name: 'Thoracic aortic aneurysm or dissection, any diagnosis',
        women: { seen: 'Not available', odds: '6.00 (MyCode)', preliminary: true },
        men: { seen: 'Not available', odds: '6.00 (MyCode)', preliminary: true }
      },
      {
        id: 'root',
        name: 'Aortic root aneurysm',
        women: { seen: '74%', odds: 'Not established' },
        men: { seen: '74%', odds: 'Not established' }
      },
      {
        id: 'dissection',
        name: 'Aortic dissection',
        women: { seen: '13%', odds: 'Not established' },
        men: { seen: '13%', odds: 'Not established' }
      },
      {
        id: 'cerebrovascular',
        name: 'Cerebrovascular disease (intracranial aneurysm or hemorrhage)',
        women: { seen: '30%', odds: 'Not established' },
        men: { seen: '30%', odds: 'Not established' }
      },
      {
        id: 'mitral',
        name: 'Mitral valve prolapse',
        women: { seen: '16%', odds: 'Not established' },
        men: { seen: '16%', odds: 'Not established' }
      }
    ],
    note: 'Frequency: carriers in 4 index families (10–23 assessed). OR: prevalent diagnosis in health records (cross-sectional), biobank carriers versus non-carriers; Geisinger MyCode shown, 8.58 in Penn Medicine Biobank. All rows pool both sexes. † Preprint.'
  },
  riskDetails: {
    notes: [
      'Index families were ascertained through affected relatives and likely overstate risk for a carrier found by screening.'
    ],
    sections: [
      {
        title: 'Thoracic aortic aneurysm or dissection, any diagnosis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 6.00 (95% CI 2.21–16.28) Geisinger MyCode; 8.58 (95% CI 1.91–38.64) Penn Medicine Biobank; adjusted for age, sex, and ancestry.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 6.00 (95% CI 2.21–16.28) Geisinger MyCode; 8.58 (95% CI 1.91–38.64) Penn Medicine Biobank; adjusted for age, sex, and ancestry.'
          }
        ],
        sources: [ 'tgfb2DePaolo' ]
      },
      {
        title: 'Aortic root aneurysm',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 14 of 19 carriers (74%), mostly at the sinuses of Valsalva; median age at aortic presentation 35 years. Repairs at 60 years after growth from 4.7 to 5.0 cm over 6 years, and at 35 years at 5.4 cm.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 14 of 19 carriers (74%), mostly at the sinuses of Valsalva; median age at aortic presentation 35 years. Repairs at 60 years after growth from 4.7 to 5.0 cm over 6 years, and at 35 years at 5.4 cm.'
          }
        ],
        sources: [ 'tgfb2Boileau' ]
      },
      {
        title: 'Aortic dissection',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 3 of 23 (13%), at 31, 47, and 56 years; none before 31 years or at minimal enlargement. ACC/AHA: limited data have not suggested higher dissection risk at smaller sizes; dissection below 5.0 cm has been reported with TGFB2.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 3 of 23 (13%), at 31, 47, and 56 years; none before 31 years or at minimal enlargement. ACC/AHA: limited data have not suggested higher dissection risk at smaller sizes; dissection below 5.0 cm has been reported with TGFB2.'
          }
        ],
        sources: [ 'tgfb2Boileau', 'tgfb2AccLds', 'tgfb2Primer' ]
      },
      {
        title: 'Cerebrovascular disease',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 3 of 10 (30%): one ruptured anterior communicating artery aneurysm at 54 years and two deaths from presumed rupture, all in women. Cerebral fusiform dilation and tortuosity also seen; arterial tortuosity in 3 of 5.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 3 of 10 (30%): one ruptured anterior communicating artery aneurysm at 54 years and two deaths from presumed rupture, all in women. Cerebral fusiform dilation and tortuosity also seen; arterial tortuosity in 3 of 5.'
          }
        ],
        sources: [ 'tgfb2Boileau' ]
      },
      {
        title: 'Mitral valve prolapse',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 3 of 19 (16%); one mitral repair at 43 years.' },
          { label: 'Men', text: 'Sexes pooled: 3 of 19 (16%); one mitral repair at 43 years.' }
        ],
        sources: [ 'tgfb2Boileau' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate imaging and drug safety here; refer surgery and pregnancy planning.',
      summary: 'Specialists own diagnosis, medication, surgical timing, and pregnancy planning.',
      steps: [
        {
          title: 'Schedule aortic and arterial imaging',
          decision: 'Record root and ascending diameters in cm with Z-scores.',
          actions: [
            [
              'At result',
              'Echocardiogram of aortic root, ascending aorta, and valves; repeat at 6 months, then yearly while stable (class 1; ESC 2024: every 6–12 months).',
              [ 'tgfb2AccLds', 'tgfb2EscLds' ]
            ],
            [
              'At result',
              'One head-to-pelvis MRI or CT angiogram of the aorta and branches (class 1).',
              [ 'tgfb2AccLds', 'tgfb2EscLds', 'tgfb2GeneReviews' ]
            ],
            [
              'No disease beyond root and ascending aorta',
              'Chest-to-pelvis MRI or CT every 2 years, sooner with distal events in the family; cerebral MRI or CT angiography every 2–3 years (class 2a). ESC 2024: head to pelvis every 1–3 years.',
              [ 'tgfb2AccLds', 'tgfb2EscLds', 'tgfb2GeneReviews' ]
            ],
            [
              'Any segment or branch dilated or dissected',
              'Image that segment yearly by MRI or CT (class 1).',
              [ 'tgfb2AccLds' ]
            ],
            [
              'Root or ascending above 4.2 cm, growing 0.3 cm per year or more',
              'Image more often than yearly (ESC 2024).',
              [ 'tgfb2EscLds' ]
            ]
          ]
        },
        {
          title: 'Lower aortic stress',
          decision: 'Flag drug cautions for every prescriber.',
          actions: [
            [
              'Aneurysm with blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); beta-blocker reasonable, ARB as adjunct (class 2a).',
              [ 'tgfb2AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Observational HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days.',
              [ 'tgfb2EscHtad', 'tgfb2FdaFq', 'tgfb2Pasternak', 'tgfb2AccLifestyle' ]
            ],
            [
              'Other medicines',
              'Avoid routine decongestants, other cardiovascular stimulants, and triptans (expert opinion).',
              [ 'tgfb2GeneReviews', 'tgfb2Primer' ]
            ],
            [
              'Exercise',
              'No contact or competitive sports, heavy lifting, or exertion to exhaustion (class 1 once aortic disease is significant). Encourage 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (class 2a).',
              [ 'tgfb2AccLifestyle', 'tgfb2GeneReviews', 'tgfb2Primer' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'tgfb2AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis and medication',
          decision: 'Continue the specialist plan here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and counsel (class 1). With aortic enlargement, type A dissection, or compatible features, this is LDS; without, keep full surveillance. A variant of uncertain significance does not start this pathway.',
              [ 'tgfb2AccFamily', 'tgfb2GeneReviews' ]
            ],
            [
              'Aortic cardiology, ideally an HTAD center',
              'Beta-blocker, ARB, or both at maximally tolerated doses is reasonable (class 2a, expert opinion); treating carriers without enlargement is their call. Check heart rate, blood pressure, and adherence here.',
              [ 'tgfb2AccLds', 'tgfb2EscHtad', 'tgfb2Primer' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask at every review; refer before conception.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing), preconception echocardiography with MRI or CT of the rest of the aorta, and cardiology and maternal-fetal medicine counseling (class 1 each). Anesthesia reviews cervical spine and dural ectasia.',
              [ 'tgfb2AccPregnancy', 'tgfb2EscHtad', 'tgfb2GeneReviews', 'tgfb2Primer' ]
            ],
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Surgery before pregnancy is reasonable (class 2a).',
              [ 'tgfb2AccPregnancy' ]
            ],
            [
              'Able to conceive and taking an ARB',
              'Discuss contraception and plan a switch to a beta-blocker before conception (ARBs contraindicated in pregnancy); continue the beta-blocker through pregnancy and postpartum (class 1).',
              [ 'tgfb2AccPregnancy', 'tgfb2Primer' ]
            ],
            [
              'Pregnant',
              'High-risk care; deliver where emergency aortic surgery is available (class 2a). Echocardiogram each trimester and postpartum; MRI without gadolinium, not CT (class 1). Vaginal delivery below 4.0 cm (class 1); cesarean reasonable at 4.5 cm or larger (class 2a), considered at 4.0–4.5 cm (class 2b). Dissection risk lasts up to 12 weeks postpartum.',
              [ 'tgfb2AccPregnancy' ]
            ],
            [
              'Counseling on risk',
              'Limited TGFB2 data. From LDS and Marfan experience: low dissection risk below 4.0 cm, higher above 4.5 cm; type B dissection possible without dilation.',
              [ 'tgfb2AccPregnancy' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer to an experienced aortic surgeon; replacing root and whole ascending aorta may be considered (class 2b; ESC 2024: 4.5 cm).',
              [ 'tgfb2AccLds', 'tgfb2EscLds' ]
            ],
            [
              'Below 4.5 cm with family dissection or rapid growth',
              'Discuss timing with the aortic team; dissection below 5.0 cm has been reported with TGFB2, though not at minimal enlargement.',
              [ 'tgfb2AccLds', 'tgfb2Primer', 'tgfb2Boileau' ]
            ],
            [ 'Root growth above 0.5 cm per year', 'Early surgical consultation.', [ 'tgfb2Primer' ] ],
            [
              'Arch, descending, or abdominal aneurysm',
              'Refer to the aortic team; no TGFB2-specific threshold.',
              [ 'tgfb2AccLds' ]
            ],
            [
              'Intracranial or branch-artery aneurysm',
              'Refer to neurovascular or vascular surgery. No LDS-specific repair threshold exists; size, growth, and symptoms guide treatment.',
              [ 'tgfb2Primer', 'tgfb2AccLds' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this in advance (untreated ascending dissection: 1–2% mortality per hour).',
              [ 'tgfb2AccDissection' ]
            ],
            [
              'Sudden severe headache',
              'Emergency evaluation for intracranial hemorrhage.',
              [ 'tgfb2Boileau', 'tgfb2Primer' ]
            ],
            [
              'First-degree relatives',
              'Offer familial-variant testing at any age (class 1); carriers start imaging even without findings. Each child has a 50% chance. Test both parents, even if unaffected: TGFB2 disease is usually inherited, often with reduced penetrance, so a parent may carry the variant without findings. About 75% of LDS probands overall have a de novo variant.',
              [ 'tgfb2AccFamily', 'tgfb2EscHtad', 'tgfb2GeneReviews', 'tgfb2Boileau' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate imaging and drug safety here; refer to aortic cardiology and surgery.',
      summary: 'Specialists own diagnosis, medication, and surgical timing.',
      steps: [
        {
          title: 'Schedule aortic and arterial imaging',
          decision: 'Record root and ascending diameters in cm with Z-scores.',
          actions: [
            [
              'At result',
              'Echocardiogram of aortic root, ascending aorta, and valves; repeat at 6 months, then yearly while stable (class 1; ESC 2024: every 6–12 months).',
              [ 'tgfb2AccLds', 'tgfb2EscLds' ]
            ],
            [
              'At result',
              'One head-to-pelvis MRI or CT angiogram of the aorta and branches (class 1).',
              [ 'tgfb2AccLds', 'tgfb2EscLds', 'tgfb2GeneReviews' ]
            ],
            [
              'No disease beyond root and ascending aorta',
              'Chest-to-pelvis MRI or CT every 2 years, sooner with distal events in the family; cerebral MRI or CT angiography every 2–3 years (class 2a). ESC 2024: head to pelvis every 1–3 years.',
              [ 'tgfb2AccLds', 'tgfb2EscLds', 'tgfb2GeneReviews' ]
            ],
            [
              'Any segment or branch dilated or dissected',
              'Image that segment yearly by MRI or CT (class 1).',
              [ 'tgfb2AccLds' ]
            ],
            [
              'Root or ascending above 4.2 cm, growing 0.3 cm per year or more',
              'Image more often than yearly (ESC 2024).',
              [ 'tgfb2EscLds' ]
            ]
          ]
        },
        {
          title: 'Lower aortic stress',
          decision: 'Flag drug cautions for every prescriber.',
          actions: [
            [
              'Aneurysm with blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); beta-blocker reasonable, ARB as adjunct (class 2a).',
              [ 'tgfb2AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Observational HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days.',
              [ 'tgfb2EscHtad', 'tgfb2FdaFq', 'tgfb2Pasternak', 'tgfb2AccLifestyle' ]
            ],
            [
              'Other medicines',
              'Avoid routine decongestants, other cardiovascular stimulants, and triptans (expert opinion).',
              [ 'tgfb2GeneReviews', 'tgfb2Primer' ]
            ],
            [
              'Exercise',
              'No contact or competitive sports, heavy lifting, or exertion to exhaustion (class 1 once aortic disease is significant). Encourage 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (class 2a).',
              [ 'tgfb2AccLifestyle', 'tgfb2GeneReviews', 'tgfb2Primer' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'tgfb2AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis and medication',
          decision: 'Continue the specialist plan here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and counsel (class 1). With aortic enlargement, type A dissection, or compatible features, this is LDS; without, keep full surveillance. A variant of uncertain significance does not start this pathway.',
              [ 'tgfb2AccFamily', 'tgfb2GeneReviews' ]
            ],
            [
              'Aortic cardiology, ideally an HTAD center',
              'Beta-blocker, ARB, or both at maximally tolerated doses is reasonable (class 2a, expert opinion); treating carriers without enlargement is their call. Check heart rate, blood pressure, and adherence here.',
              [ 'tgfb2AccLds', 'tgfb2EscHtad', 'tgfb2Primer' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer to an experienced aortic surgeon; replacing root and whole ascending aorta may be considered (class 2b; ESC 2024: 4.5 cm).',
              [ 'tgfb2AccLds', 'tgfb2EscLds' ]
            ],
            [
              'Below 4.5 cm with family dissection or rapid growth',
              'Discuss timing with the aortic team; dissection below 5.0 cm has been reported with TGFB2, though not at minimal enlargement.',
              [ 'tgfb2AccLds', 'tgfb2Primer', 'tgfb2Boileau' ]
            ],
            [ 'Root growth above 0.5 cm per year', 'Early surgical consultation.', [ 'tgfb2Primer' ] ],
            [
              'Arch, descending, or abdominal aneurysm',
              'Refer to the aortic team; no TGFB2-specific threshold.',
              [ 'tgfb2AccLds' ]
            ],
            [
              'Intracranial or branch-artery aneurysm',
              'Refer to neurovascular or vascular surgery. No LDS-specific repair threshold exists; size, growth, and symptoms guide treatment.',
              [ 'tgfb2Primer', 'tgfb2AccLds' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this in advance (untreated ascending dissection: 1–2% mortality per hour).',
              [ 'tgfb2AccDissection' ]
            ],
            [
              'Sudden severe headache',
              'Emergency evaluation for intracranial hemorrhage.',
              [ 'tgfb2Boileau', 'tgfb2Primer' ]
            ],
            [
              'First-degree relatives',
              'Offer familial-variant testing at any age (class 1); carriers start imaging even without findings. Each child has a 50% chance. Test both parents, even if unaffected: TGFB2 disease is usually inherited, often with reduced penetrance, so a parent may carry the variant without findings. About 75% of LDS probands overall have a de novo variant.',
              [ 'tgfb2AccFamily', 'tgfb2EscHtad', 'tgfb2GeneReviews', 'tgfb2Boileau' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing).',
              [ 'tgfb2EscHtad', 'tgfb2GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No adult screening schedule for skeletal, hernia, and joint features; review at each visit.',
    sources: [ 'tgfb2GeneReviews' ]
  },
  otherGuidance: {
    title: 'Other TGFB2-related care',
    items: [
      {
        name: 'Hernia',
        text: 'Inguinal hernias, often bilateral, common in carriers including women; they tend to recur, and mesh repair reduces recurrence.',
        sources: [ 'tgfb2Boileau', 'tgfb2GeneReviews' ]
      },
      {
        name: 'Skeletal and skin features',
        text: 'Marfan-like skeletal features, joint laxity, and striae without meeting Marfan criteria; no ectopia lentis. Some have hypertelorism, bifid uvula, or club feet. Manage by usual orthopedic criteria.',
        sources: [ 'tgfb2Boileau', 'tgfb2Lindsay' ]
      }
    ]
  },
  closingNote: 'After root replacement or dissection, image the rest of the aorta and branches for life; replace the whole ascending aorta at root surgery, since distal dissection can follow root-only repair.',
  details: [
    {
      title: 'Severity',
      text: 'Data limited to family series. Dissections in mid-adult life; cerebrovascular events caused deaths in the index families.',
      sources: [ 'tgfb2Boileau', 'tgfb2AccLds', 'tgfb2EscLds' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for familial thoracic aortic aneurysm and dissection; HTAD category A. Haploinsufficient Tgfb2 mice develop aortic root aneurysm.',
      sources: [ 'tgfb2ClinGen', 'tgfb2Renard', 'tgfb2Lindsay' ]
    },
    {
      title: 'Treatment if the aorta enlarges',
      text: 'Valve-sparing replacement of the root and whole ascending aorta at an experienced center; open repair preferred over endovascular for thoracoabdominal aneurysm.',
      sources: [ 'tgfb2AccLds' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic TGFB2 condition is established; TGFB2-related LDS is autosomal dominant. Refer to clinical genetics and an aortic center, apply at least the surveillance above under their direction, and offer testing along both parental lines.',
    sources: [ 'tgfb2GeneReviews' ]
  },
  notes: [
    'Imaging, medication, surgical thresholds, pregnancy, family, and activity guidance follow the 2022 ACC/AHA aortic disease guideline, read in its PMC copy with the class and level of each recommendation recorded. The 2024 ESC guideline was read in its published version from the University of Geneva open archive; its LDS recommendations and Figure 42 thresholds agree with ACC/AHA on diameters but differ on intervals (echocardiography every 6–12 months; head-to-pelvis imaging every 1–3 years) and add a graded fluoroquinolone caution. GeneReviews (Loeys and Dietz; revision September 12, 2024) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check, so gene-level frequencies come from the primary studies.',
    'TGFB2 frequencies rest on small family series; no consortium-scale TGFB2 cohort with per-gene event rates was available in full text. The per-gene OR is read from Figure 3 of the 2025 preprint. TGFB2 is easily confused with TGFBR2 in reports and records; check the gene name.',
    'Figures are cumulative frequencies or point estimates in the cited cohorts, not remaining risk at the patient’s current age. Registry figures come from specialist centers and overstate what a screening result in an unaffected adult predicts. Fluoroquinolone avoidance rests on general-population observational studies and drug labeling, not on a study in LDS.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tgfb2AccLds', 'tgfb2EscLds', 'tgfb2GeneReviews', 'tgfb2Boileau', 'tgfb2DePaolo' ],
  sources: {
    tgfb2AccLds: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: Loeys-Dietz syndrome',
      label: 'ACC/AHA 2022 · Section 6.1.2.3',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Read in the PMC copy with class and level. TTE at baseline, at 6 months, then yearly if stable (1, C-EO); yearly MRI or CT of any dilated or dissected segment (1, C-EO); baseline head-to-pelvis MRI or CT (1, C-LD); chest-to-pelvis MRI or CT every 2 years without distal or branch disease (2a, C-EO); cerebral MRI or CT every 2–3 years if the first screen is clear (2a, C-EO); beta-blocker, ARB, or both at maximally tolerated doses (2a, C-EO; no trials in LDS); gene-informed root threshold (1, C-LD). Table 11 for TGFB2: surgery at 4.5 cm or more (2b, C-EO), with family history, age, and growth also informing the threshold; limited data have not suggested dissection at smaller sizes. TGFB2 variants differ from TGFBR2 variants. Supportive text: cerebral aneurysms in 10–18% of LDS; replace the whole ascending aorta at root surgery.'
    },
    tgfb2AccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing and family screening',
      label: 'ACC/AHA 2022 · Section 6.1.2.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Genetic counseling and gene-informed management for a pathogenic or likely pathogenic HTAD variant (1, B-NR); cascade testing of at-risk relatives, with aortic imaging for carriers (1, B-NR); a variant of uncertain significance should not guide management.'
    },
    tgfb2AccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Preconception genetic counseling, aortic imaging, and dissection-risk counseling (1, C-LD); multidisciplinary care and delivery where emergency aortic repair is available (2a, C-EO); beta-blocker through pregnancy and postpartum (1, C-EO); TTE each trimester and several weeks postpartum (1, C-LD); MRI without gadolinium over CT (1, C-LD); vaginal delivery below 4.0 cm (1, C-EO), cesarean reasonable at 4.5 cm or more (2a, C-EO), cesarean may be considered at 4.0–4.5 cm in HTAD (2b, C-EO). TGFB2 or TGFB3 with a diameter of 4.5 cm or more: surgery before pregnancy is reasonable (2a, C-EO). Limited data exist on pregnancy with TGFB2 variants. ARBs and ACE inhibitors are contraindicated in pregnancy. Most pregnancy dissections occur in the third trimester or up to 12 weeks postpartum.'
    },
    tgfb2AccLifestyle: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: blood pressure, smoking, physical activity, and evidence gaps',
      label: 'ACC/AHA 2022 · Sections 6.4.1, 10, 12.2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Thoracic aortic aneurysm: treat average blood pressure of 130/80 mm Hg or higher (1, B-NR); beta-blocker reasonable (2a, C-LD) with an ARB as adjunct (2a, C-EO); smoking cessation (1, C-LD). Significant aortic disease: avoid intense isometric exercise, burst exertion, and collision sports (1, C-EO); 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (2a, C-LD). Fluoroquinolone risk appears only as an evidence gap, with no graded recommendation.'
    },
    tgfb2AccDissection: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: aortic dissection definition and presentation',
      label: 'ACC/AHA 2022 · Sections 2.4.1, 7.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Untreated symptomatic ascending dissection carries early mortality of 1–2% per hour; the usual presentation is abrupt, severe, sharp or stabbing chest or back pain, sometimes abdominal.'
    },
    tgfb2EscLds: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: Loeys-Dietz syndrome',
      label: 'ESC 2024 · Section 10.1.4.1',
      url: 'https://archive-ouverte.unige.ch/unige:181164',
      type: 'European professional guideline',
      note: 'Published version read from the University of Geneva open archive (Eur Heart J 2024;45:3538–3700). TTE at baseline and every 6–12 months (I, C), more often above 42 mm (4.2 cm) with growth of 3 mm (0.3 cm) per year or more; baseline head-to-pelvis CMR or CT, then CMR, CT, or duplex every 1–3 years (I, C); root replacement should be considered above 45 mm (4.5 cm) (IIa, C); gene- and risk-adjusted thresholds may be considered (IIb, C). High-risk features: specific variants (TGFBR2 p.Arg528His or p.Arg528Cys), women with TGFBR2 variants and small body size, severe extra-aortic features, family history of dissection, growth of 3 mm per year or more. Figure 42: TGFB2, consider surgery at 45 mm (4.5 cm).'
    },
    tgfb2EscHtad: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: heritable thoracic aortic disease and aneurysm medical care',
      label: 'ESC 2024 · Sections 9.2.4, 10.1',
      url: 'https://archive-ouverte.unige.ch/unige:181164',
      type: 'European professional guideline',
      note: 'Evaluation of known or suspected HTAD in an experienced center (I, C); individualized, shared-decision management (I, C); cascade testing of at-risk relatives irrespective of age (I, C); preconception genetic counseling for couples in which a partner has or is at risk of HTAD (I, C). Fluoroquinolones are generally discouraged in aortic aneurysm and may be considered only for a compelling indication without reasonable alternative (IIb, B).'
    },
    tgfb2GeneReviews: {
      title: 'Loeys-Dietz syndrome',
      label: 'GeneReviews · Loeys-Dietz syndrome summary',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1133/',
      type: 'Clinical reference · Revision September 12, 2024',
      note: 'Summary read through Europe PMC (PMID 20301312); the NCBI full text was behind a bot check and was not read. Supports diagnosis (variant plus root enlargement, type A dissection, or compatible features), yearly echocardiography and whole-arterial-tree MRA or CTA at least every other year, agents and activities to avoid, review of skeletal, allergic, and hernia features at each visit, high-risk pregnancy with uterine rupture risk, testing relatives of any age, and that about 75% of probands have a de novo variant.'
    },
    tgfb2Primer: {
      title: 'Loeys-Dietz syndrome: a primer for diagnosis and management',
      label: 'MacCarrick et al. · Genet Med 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4131122/',
      type: 'Expert review and management guidance',
      note: 'Full text read. Avoid stimulants and vasoconstrictors; avoid contact or competitive sports, isometric exercise, and exertion to exhaustion; early surgical consultation for root growth above 0.5 cm per year; cerebral hemorrhage among the main causes of death in LDS types 1 and 2; cervical spine instability in 51% of LDS types 1 and 2; pregnancy as high risk (4 dissections and 2 uterine ruptures among 12 women in the first series); stop ARBs before pregnancy and continue a beta-blocker. Its 4.0 cm adult surgical threshold predates the 2022 guideline.'
    },
    tgfb2FdaFq: {
      title: 'FDA: fluoroquinolones boost risk of aortic ruptures, tears',
      label: 'AAFP News · FDA safety communication 2019',
      url: 'https://www.aafp.org/news/health-of-the-public/20190109fluoroquinolones.html',
      type: 'Report of a US regulatory safety communication',
      note: 'Read as the AAFP report of the December 2018 FDA Drug Safety Communication; the FDA page itself did not load. Avoid fluoroquinolones, unless no other treatment is available, in patients with peripheral atherosclerotic vascular disease, hypertension, genetic conditions such as Marfan or Ehlers-Danlos syndrome, and elderly patients. LDS is not named.'
    },
    tgfb2Pasternak: {
      title: 'Fluoroquinolone use and risk of aortic aneurysm and dissection: nationwide cohort study',
      label: 'Pasternak et al. · BMJ 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5842359/',
      type: 'Propensity-matched cohort study',
      note: 'Abstract read. Swedish general population: hazard ratio 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days versus amoxicillin, mainly aneurysm; 82 extra cases per million treatment episodes. Not an LDS population.'
    },
    tgfb2ClinGen: {
      title: 'TGFB2 gene curation summary',
      label: 'ClinGen · TGFB2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:11768',
      type: 'Curated gene resource',
      note: 'Definitive for familial thoracic aortic aneurysm and aortic dissection (HTAD GCEP, May 6, 2016). Strong actionability for LDS and familial thoracic aortic aneurysm in adults and children.'
    },
    tgfb2Renard: {
      title: 'Clinical validity of genes for heritable thoracic aortic aneurysm and dissection',
      label: 'Renard et al. · JACC 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6378369/',
      type: 'ClinGen HTAD expert curation',
      note: 'Full text read. TGFB2 definitive for HTAAD and in category A, which should trigger aortic imaging, medical therapy, and family screening; pathogenic variants are nonsense or missense variants with loss of function.'
    },
    tgfb2DePaolo: {
      title: 'Genome-first approach to rare and common variant risk of thoracic aortic aneurysm and dissection',
      label: 'DePaolo et al. · medRxiv 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12140516/',
      type: 'Genotype-first biobank study (preprint)',
      note: 'Preprint full text and Figure 3 read. Pathogenic or likely pathogenic carriers versus non-carriers in Penn Medicine Biobank and Geisinger MyCode, prevalent thoracic aortic aneurysm or dissection from health records, logistic regression adjusted for age, sex, and 5 principal components. TGFB2: OR 6.00 (95% CI 2.21–16.28) in MyCode and 8.58 (1.91–38.64) in Penn Medicine Biobank. Pooled across 11 genes, OR 13.5 (5.3–34.6). The peer-reviewed version (Eur Heart J 2026) reports the same pooled estimate; its per-gene figure was not checked.'
    },
    tgfb2Boileau: {
      title: 'TGFB2 mutations cause familial thoracic aortic aneurysms and dissections associated with mild systemic features of Marfan syndrome',
      label: 'Boileau et al. · Nat Genet 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4033668/',
      type: 'Family linkage and sequencing study',
      note: 'Full text read. 4 families; Table 1 frequencies: root aneurysm 14 of 19, dissection 3 of 23, cerebrovascular disease 3 of 10, tortuosity 3 of 5, mitral prolapse 3 of 19; median age at aortic presentation 35 years; no dissection before 31 years or with minimal enlargement; common inguinal hernias.'
    },
    tgfb2Lindsay: {
      title: 'Loss-of-function mutations in TGFB2 cause a syndromic presentation of thoracic aortic aneurysm',
      label: 'Lindsay et al. · Nat Genet 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3616632/',
      type: 'Family sequencing and mouse study',
      note: 'Abstract and results summary read. 8 families with variable aortic aneurysm and LDS features (hypertelorism, bifid uvula, bicuspid valve, tortuosity, club feet), no ectopia lentis; Tgfb2 haploinsufficient mice develop root aneurysm.'
    }
  }
};
