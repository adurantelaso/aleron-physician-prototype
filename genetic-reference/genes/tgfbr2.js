// TGFBR2 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// Generated from the shared Loeys-Dietz build; shared guideline sources are re-keyed with the gene prefix.
export default {
  symbol: 'TGFBR2',
  meta: {
    full: 'Transforming growth factor beta receptor 2',
    sub: 'Loeys-Dietz syndrome type 2',
    tags: 'Loeys-Dietz LDS LDS2 Aorta Aortic aneurysm dissection Type B dissection Arterial tortuosity Intracranial aneurysm HTAD Connective tissue'
  },
  genotype: 'Heterozygous',
  summary: 'TGFBR2 variants, mostly kinase-domain missense, cause Loeys-Dietz syndrome type 2: aortic root aneurysm and dissection at smaller diameters and younger ages than in Marfan syndrome, more type B dissection than other LDS genes, and arterial aneurysm and tortuosity. Women with small body size and marked extra-aortic features have the lowest surgical thresholds.',
  table: {
    caption: 'Aortic and arterial risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'seen', label: 'Frequency in cohort (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'taad',
        name: 'Thoracic aortic aneurysm or dissection, any diagnosis',
        women: { seen: 'Not available', odds: '12.60 (MyCode; 95% CI 3.73–42.60)', preliminary: true },
        men: { seen: 'Not available', odds: '12.60 (MyCode; 95% CI 3.73–42.60)', preliminary: true }
      },
      {
        id: 'type-a',
        name: 'Type A aortic dissection',
        women: { seen: '18%', odds: 'Not established' },
        men: { seen: '18%', odds: 'Not established' }
      },
      {
        id: 'type-b',
        name: 'Type B aortic dissection',
        women: { seen: '9%', odds: 'Not established' },
        men: { seen: '9%', odds: 'Not established' }
      },
      {
        id: 'arterial',
        name: 'Extra-aortic arterial event (repair, dissection, or rupture)',
        women: { seen: '9%', odds: 'Not established' },
        men: { seen: '9%', odds: 'Not established' }
      },
      {
        id: 'intracranial',
        name: 'Intracranial aneurysm',
        women: { seen: 'Not available', odds: 'Not established' },
        men: { seen: 'Not available', odds: 'Not established' }
      },
      {
        id: 'chd',
        name: 'Congenital heart defect (bicuspid valve, septal defect, patent ductus)',
        women: { seen: '22%', odds: 'Not established' },
        men: { seen: '22%', odds: 'Not established' }
      }
    ],
    note: 'Frequency: 265 carriers at specialist centers, by last follow-up. All rows pool both sexes; aortic event rates did not differ by sex. OR: prevalent diagnosis in health records (cross-sectional), biobank carriers versus non-carriers; Geisinger MyCode shown, 121.41 (95% CI 4.93–2990.63) in Penn Medicine Biobank; few carriers. † Preprint.'
  },
  riskDetails: {
    notes: [
      'Registry: 265 TGFBR2 carriers (138 women; 43% probands) at 15 referral centers, where severe disease may be over-represented. Follow-up ages varied, so frequencies are not risks by a fixed age.'
    ],
    sections: [
      {
        title: 'Thoracic aortic aneurysm or dissection, any diagnosis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 12.60 (95% CI 3.73–42.60) Geisinger MyCode; 121.41 (95% CI 4.93–2990.63) Penn Medicine Biobank; adjusted for age, sex, and ancestry; few carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 12.60 (95% CI 3.73–42.60) Geisinger MyCode; 121.41 (95% CI 4.93–2990.63) Penn Medicine Biobank; adjusted for age, sex, and ancestry; few carriers.'
          }
        ],
        sources: [ 'tgfbr2DePaolo' ]
      },
      {
        title: 'Type A aortic dissection',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 48 of 265 (18%). With TGFBR1, dissection 23% and preventive surgery 18%, similar to TGFBR2. No significant sex difference with TGFBR2.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 48 of 265 (18%). With TGFBR1, dissection 23% and preventive surgery 18%, similar to TGFBR2. No significant sex difference with TGFBR2.'
          },
          {
            label: 'Diameter at dissection',
            text: 'Ascending aorta averaged 5.18 cm with TGFBR2 against 6.83 cm with TGFBR1 (p = 0.06). All 7 with a root of 4.5 cm or less were women, 6 with TGFBR2, all with extra-aortic features, most with small body surface area. No man dissected below 4.5 cm.'
          },
          {
            label: 'Gene comparison',
            text: 'In 1,028 carriers, type A dissection was less frequent than elective surgery with TGFBR2; specific TGFBR2 variants carried substantially higher risk of aortic events from childhood.'
          },
          {
            label: 'After root surgery',
            text: '10 of 98 (6 with TGFBR2) whose first operation was root repair later dissected the ascending aorta.'
          }
        ],
        sources: [ 'tgfbr2Jondeau', 'tgfbr2Regalado' ]
      },
      {
        title: 'Type B aortic dissection',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 23 of 265 (9%); the first aortic event in 16 (6% of all TGFBR2 carriers) against 1.7% with TGFBR1 (p = 0.03; the registry table lists 4 TGFBR1 cases rather than 3). Higher cumulative incidence than most other HTAD genes.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 23 of 265 (9%); the first aortic event in 16 (6% of all TGFBR2 carriers) against 1.7% with TGFBR1 (p = 0.03; the registry table lists 4 TGFBR1 cases rather than 3). Higher cumulative incidence than most other HTAD genes.'
          }
        ],
        sources: [ 'tgfbr2Jondeau', 'tgfbr2Regalado' ]
      },
      {
        title: 'Extra-aortic arterial event',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 23 of 265 (9%). Counts vascular repair, dissection, or rupture, not aneurysm found on imaging. Head and neck tortuosity in 72 of 133 assessed (54%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 23 of 265 (9%). Counts vascular repair, dissection, or rupture, not aneurysm found on imaging. Head and neck tortuosity in 72 of 133 assessed (54%).'
          },
          {
            label: 'Aneurysm on imaging',
            text: 'More common than events. First series (90 TGFBR1 or TGFBR2): aneurysms of thoracic aortic branches 21%, abdominal aorta and branches 17%, head and neck arteries 10%.'
          }
        ],
        sources: [ 'tgfbr2Jondeau', 'tgfbr2AccLds' ]
      },
      {
        title: 'Intracranial aneurysm',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10–18% across LDS genes; ACC/AHA singles out TGFBR2. Cerebral hemorrhage was a main cause of death in the first TGFBR1 and TGFBR2 cohorts.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10–18% across LDS genes; ACC/AHA singles out TGFBR2. Cerebral hemorrhage was a main cause of death in the first TGFBR1 and TGFBR2 cohorts.'
          }
        ],
        sources: [ 'tgfbr2AccLds', 'tgfbr2Primer' ]
      },
      {
        title: 'Congenital heart defect',
        rows: [
          {
            label: 'Women',
            text: '52 of 238 (22%; sexes pooled) against 8.4% with TGFBR1 (p < 0.001): patent ductus 25, atrial septal defect 11, bicuspid aortic valve 11, ventricular septal defect 6. Bicuspid valve about 10% across LDS. Pregnancy: aortic dissection in 4 of 178 pregnancies (2.2%) among 69 women.'
          },
          {
            label: 'Men',
            text: '52 of 238 (22%; sexes pooled) against 8.4% with TGFBR1 (p < 0.001): patent ductus 25, atrial septal defect 11, bicuspid aortic valve 11, ventricular septal defect 6. Bicuspid valve about 10% across LDS.'
          }
        ],
        sources: [ 'tgfbr2Jondeau', 'tgfbr2AccLds' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate imaging and drug safety here; refer surgery and pregnancy early.',
      summary: 'Thresholds are lowest for women with small body size.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Most LDS variants are kinase-domain missense changes.',
          actions: [
            [
              'Kinase-domain missense, or report naming Loeys-Dietz syndrome or familial thoracic aortic aneurysm',
              'LDS-type variant; this plan applies. p.Arg528His and p.Arg528Cys are high-risk (ESC 2024).',
              [ 'tgfbr2Renard', 'tgfbr2EscLds' ]
            ],
            [
              'Nonsense, frameshift, or whole-gene deletion',
              'Ask clinical genetics to review the classification; loss of one copy is not shown to cause LDS. Keep baseline aortic imaging meanwhile.',
              [ 'tgfbr2ClinGen', 'tgfbr2AccFamily' ]
            ]
          ]
        },
        {
          title: 'Schedule aortic and arterial imaging',
          decision: 'Record root and ascending diameters in cm with Z-scores.',
          actions: [
            [
              'At result',
              'Echocardiogram of aortic root, ascending aorta, and valves; repeat at 6 months, then yearly while stable (class 1; ESC 2024: every 6–12 months).',
              [ 'tgfbr2AccLds', 'tgfbr2EscLds' ]
            ],
            [
              'At result',
              'One head-to-pelvis MRI or CT angiogram of the aorta and branches (class 1).',
              [ 'tgfbr2AccLds', 'tgfbr2EscLds', 'tgfbr2GeneReviews' ]
            ],
            [
              'No disease beyond root and ascending aorta',
              'Chest-to-pelvis MRI or CT every 2 years, sooner with distal events in the family; cerebral MRI or CT angiography every 2–3 years (class 2a). ESC 2024: head to pelvis every 1–3 years.',
              [ 'tgfbr2AccLds', 'tgfbr2EscLds', 'tgfbr2GeneReviews' ]
            ],
            [
              'Any segment or branch dilated or dissected',
              'Image that segment yearly by MRI or CT (class 1).',
              [ 'tgfbr2AccLds' ]
            ],
            [
              'Root or ascending above 4.2 cm, growing 0.3 cm per year or more',
              'Image more often than yearly (ESC 2024).',
              [ 'tgfbr2EscLds' ]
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
              [ 'tgfbr2AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Observational HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days.',
              [ 'tgfbr2EscHtad', 'tgfbr2FdaFq', 'tgfbr2Pasternak', 'tgfbr2AccLifestyle' ]
            ],
            [
              'Other medicines',
              'Avoid routine decongestants, other cardiovascular stimulants, and triptans (expert opinion).',
              [ 'tgfbr2GeneReviews', 'tgfbr2Primer' ]
            ],
            [
              'Exercise',
              'No contact or competitive sports, heavy lifting, or exertion to exhaustion (class 1 once aortic disease is significant). Encourage 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (class 2a).',
              [ 'tgfbr2AccLifestyle', 'tgfbr2GeneReviews', 'tgfbr2Primer' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'tgfbr2AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis and medication',
          decision: 'Continue the specialist plan here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and counsel (class 1). With aortic enlargement, type A dissection, or compatible features, this is LDS; without, keep full surveillance. A variant of uncertain significance does not start this pathway.',
              [ 'tgfbr2AccFamily', 'tgfbr2GeneReviews' ]
            ],
            [
              'Aortic cardiology, ideally an HTAD center',
              'Beta-blocker, ARB, or both at maximally tolerated doses is reasonable (class 2a, expert opinion), started before enlargement when the variant or a relative has caused aortic disease. Check heart rate, blood pressure, and adherence here.',
              [ 'tgfbr2AccLds', 'tgfbr2EscHtad', 'tgfbr2Primer' ]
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
              [ 'tgfbr2AccPregnancy', 'tgfbr2EscHtad', 'tgfbr2GeneReviews', 'tgfbr2Primer' ]
            ],
            [
              'Root or ascending aorta 4.0 cm or larger',
              'Surgery before pregnancy may be considered (class 2b). Dissection beyond the graft remains possible, perhaps more so with TGFBR1 or TGFBR2.',
              [ 'tgfbr2AccPregnancy', 'tgfbr2Jondeau' ]
            ],
            [
              'Able to conceive and taking an ARB',
              'Discuss contraception and plan a switch to a beta-blocker before conception (ARBs contraindicated in pregnancy); continue the beta-blocker through pregnancy and postpartum (class 1).',
              [ 'tgfbr2AccPregnancy', 'tgfbr2Primer' ]
            ],
            [
              'Pregnant',
              'High-risk care; deliver where emergency aortic surgery is available (class 2a). Echocardiogram each trimester and postpartum; MRI without gadolinium, not CT (class 1). Vaginal delivery below 4.0 cm (class 1); cesarean reasonable at 4.5 cm or larger (class 2a), considered at 4.0–4.5 cm (class 2b). Dissection risk lasts up to 12 weeks postpartum.',
              [ 'tgfbr2AccPregnancy' ]
            ],
            [
              'Counseling on risk',
              'Of 4 TGFBR2 pregnancy dissections, one occurred at a root of 3.5 cm, one above a prior graft, and two were type B; no uterine rupture. Earlier series: up to 19%, with uterine rupture.',
              [ 'tgfbr2Jondeau', 'tgfbr2AccPregnancy', 'tgfbr2Primer' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer to an experienced aortic surgeon to replace the root and whole ascending aorta (class 1; ESC 2024: above 4.5 cm, class 2a).',
              [ 'tgfbr2AccLds', 'tgfbr2EscLds' ]
            ],
            [
              '4.0 cm or larger with small body size, p.Arg528His or p.Arg528Cys, severe extra-aortic features (craniosynostosis, cleft palate, hypertelorism, bifid uvula, marked arterial tortuosity, widened scars, translucent skin), family dissection, or growth above 0.3 cm per year',
              'Refer now; surgery is reasonable (class 2a).',
              [ 'tgfbr2AccLds', 'tgfbr2EscLds', 'tgfbr2Jondeau' ]
            ],
            [ 'Root growth above 0.5 cm per year', 'Early surgical consultation.', [ 'tgfbr2Primer' ] ],
            [
              'Intact arch, descending, or abdominal aorta 4.5 cm or larger',
              'Refer to the aortic team; replacement may be considered (class 2b). Type B dissection is more frequent with TGFBR2.',
              [ 'tgfbr2AccLds', 'tgfbr2Regalado' ]
            ],
            [
              'Intracranial or branch-artery aneurysm',
              'Refer to neurovascular or vascular surgery. No LDS-specific repair threshold exists; size, growth, and symptoms guide treatment.',
              [ 'tgfbr2Primer', 'tgfbr2AccLds' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this in advance (untreated ascending dissection: 1–2% mortality per hour).',
              [ 'tgfbr2AccDissection' ]
            ],
            [
              'Sudden severe headache',
              'Emergency evaluation for intracranial hemorrhage, a reported cause of death in LDS.',
              [ 'tgfbr2Primer', 'tgfbr2Loeys2006' ]
            ],
            [
              'After root replacement or dissection',
              'Image the rest of the aorta and branches for life on the aortic team’s schedule; an expert primer suggests echocardiography every 3–6 months in the first year after surgery, then every 6–12 months.',
              [ 'tgfbr2AccLds', 'tgfbr2Primer' ]
            ],
            [
              'First-degree relatives',
              'Offer familial-variant testing at any age (class 1); carriers start imaging even without features. Each child has a 50% chance. Test both parents, even if unaffected: de novo was possible or confirmed in 52 of 110 TGFBR2 probands (47%) in the largest registry, and 52% of carriers were found by family screening. About 75% of LDS probands overall have a de novo variant.',
              [ 'tgfbr2AccFamily', 'tgfbr2EscHtad', 'tgfbr2GeneReviews', 'tgfbr2Jondeau' ]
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
          title: 'Confirm the variant type',
          decision: 'Most LDS variants are kinase-domain missense changes.',
          actions: [
            [
              'Kinase-domain missense, or report naming Loeys-Dietz syndrome or familial thoracic aortic aneurysm',
              'LDS-type variant; this plan applies. p.Arg528His and p.Arg528Cys are high-risk (ESC 2024).',
              [ 'tgfbr2Renard', 'tgfbr2EscLds' ]
            ],
            [
              'Nonsense, frameshift, or whole-gene deletion',
              'Ask clinical genetics to review the classification; loss of one copy is not shown to cause LDS. Keep baseline aortic imaging meanwhile.',
              [ 'tgfbr2ClinGen', 'tgfbr2AccFamily' ]
            ]
          ]
        },
        {
          title: 'Schedule aortic and arterial imaging',
          decision: 'Record root and ascending diameters in cm with Z-scores.',
          actions: [
            [
              'At result',
              'Echocardiogram of aortic root, ascending aorta, and valves; repeat at 6 months, then yearly while stable (class 1; ESC 2024: every 6–12 months).',
              [ 'tgfbr2AccLds', 'tgfbr2EscLds' ]
            ],
            [
              'At result',
              'One head-to-pelvis MRI or CT angiogram of the aorta and branches (class 1).',
              [ 'tgfbr2AccLds', 'tgfbr2EscLds', 'tgfbr2GeneReviews' ]
            ],
            [
              'No disease beyond root and ascending aorta',
              'Chest-to-pelvis MRI or CT every 2 years, sooner with distal events in the family; cerebral MRI or CT angiography every 2–3 years (class 2a). ESC 2024: head to pelvis every 1–3 years.',
              [ 'tgfbr2AccLds', 'tgfbr2EscLds', 'tgfbr2GeneReviews' ]
            ],
            [
              'Any segment or branch dilated or dissected',
              'Image that segment yearly by MRI or CT (class 1).',
              [ 'tgfbr2AccLds' ]
            ],
            [
              'Root or ascending above 4.2 cm, growing 0.3 cm per year or more',
              'Image more often than yearly (ESC 2024).',
              [ 'tgfbr2EscLds' ]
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
              [ 'tgfbr2AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Observational HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days.',
              [ 'tgfbr2EscHtad', 'tgfbr2FdaFq', 'tgfbr2Pasternak', 'tgfbr2AccLifestyle' ]
            ],
            [
              'Other medicines',
              'Avoid routine decongestants, other cardiovascular stimulants, and triptans (expert opinion).',
              [ 'tgfbr2GeneReviews', 'tgfbr2Primer' ]
            ],
            [
              'Exercise',
              'No contact or competitive sports, heavy lifting, or exertion to exhaustion (class 1 once aortic disease is significant). Encourage 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (class 2a).',
              [ 'tgfbr2AccLifestyle', 'tgfbr2GeneReviews', 'tgfbr2Primer' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'tgfbr2AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis and medication',
          decision: 'Continue the specialist plan here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and counsel (class 1). With aortic enlargement, type A dissection, or compatible features, this is LDS; without, keep full surveillance. A variant of uncertain significance does not start this pathway.',
              [ 'tgfbr2AccFamily', 'tgfbr2GeneReviews' ]
            ],
            [
              'Aortic cardiology, ideally an HTAD center',
              'Beta-blocker, ARB, or both at maximally tolerated doses is reasonable (class 2a, expert opinion), started before enlargement when the variant or a relative has caused aortic disease. Check heart rate, blood pressure, and adherence here.',
              [ 'tgfbr2AccLds', 'tgfbr2EscHtad', 'tgfbr2Primer' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer to an experienced aortic surgeon to replace the root and whole ascending aorta (class 1; ESC 2024: above 4.5 cm, class 2a).',
              [ 'tgfbr2AccLds', 'tgfbr2EscLds' ]
            ],
            [
              '4.0 cm or larger with p.Arg528His or p.Arg528Cys, severe extra-aortic features (craniosynostosis, cleft palate, hypertelorism, bifid uvula, marked arterial tortuosity, widened scars, translucent skin), family dissection, or growth above 0.3 cm per year',
              'Refer now; surgery is reasonable (class 2a).',
              [ 'tgfbr2AccLds', 'tgfbr2EscLds', 'tgfbr2Jondeau' ]
            ],
            [ 'Root growth above 0.5 cm per year', 'Early surgical consultation.', [ 'tgfbr2Primer' ] ],
            [
              'Intact arch, descending, or abdominal aorta 4.5 cm or larger',
              'Refer to the aortic team; replacement may be considered (class 2b). Type B dissection is more frequent with TGFBR2.',
              [ 'tgfbr2AccLds', 'tgfbr2Regalado' ]
            ],
            [
              'Intracranial or branch-artery aneurysm',
              'Refer to neurovascular or vascular surgery. No LDS-specific repair threshold exists; size, growth, and symptoms guide treatment.',
              [ 'tgfbr2Primer', 'tgfbr2AccLds' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this in advance (untreated ascending dissection: 1–2% mortality per hour).',
              [ 'tgfbr2AccDissection' ]
            ],
            [
              'Sudden severe headache',
              'Emergency evaluation for intracranial hemorrhage, a reported cause of death in LDS.',
              [ 'tgfbr2Primer', 'tgfbr2Loeys2006' ]
            ],
            [
              'After root replacement or dissection',
              'Image the rest of the aorta and branches for life on the aortic team’s schedule; an expert primer suggests echocardiography every 3–6 months in the first year after surgery, then every 6–12 months.',
              [ 'tgfbr2AccLds', 'tgfbr2Primer' ]
            ],
            [
              'First-degree relatives',
              'Offer familial-variant testing at any age (class 1); carriers start imaging even without features. Each child has a 50% chance. Test both parents, even if unaffected: de novo was possible or confirmed in 52 of 110 TGFBR2 probands (47%) in the largest registry, and 52% of carriers were found by family screening. About 75% of LDS probands overall have a de novo variant.',
              [ 'tgfbr2AccFamily', 'tgfbr2EscHtad', 'tgfbr2GeneReviews', 'tgfbr2Jondeau' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing).',
              [ 'tgfbr2EscHtad', 'tgfbr2GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No adult screening schedule for skeletal, cervical spine, allergic, gastrointestinal, or hernia features; review at each visit, with orthopedic follow-up for cervical instability or progressive scoliosis.',
    sources: [ 'tgfbr2GeneReviews', 'tgfbr2Primer' ]
  },
  otherGuidance: {
    title: 'Other TGFBR2-related care',
    items: [
      {
        name: 'Cervical spine',
        text: 'Abnormal in 51% of LDS types 1 and 2. Check flexion-extension radiographs before elective anesthesia or endoscopy.',
        sources: [ 'tgfbr2Primer', 'tgfbr2GeneReviews' ]
      },
      {
        name: 'Heart structure',
        text: 'Mitral valve prolapse in 65 of 244 (27%). The surveillance echocardiogram covers it and congenital defects; manage valve disease by usual criteria.',
        sources: [ 'tgfbr2Jondeau', 'tgfbr2AccLds' ]
      },
      {
        name: 'Allergy, gut, and hernia',
        text: 'Asthma, eczema, food allergy, and eosinophilic or inflammatory gut disease are more common; refer severe disease to allergy. Hernias recur; mesh reduces recurrence.',
        sources: [ 'tgfbr2GeneReviews' ]
      }
    ]
  },
  closingNote: null,
  details: [
    {
      title: 'Severity',
      text: 'Mean age at death 26.0 years in the first series, before current care. In the 2016 registry, survival about 80% at 60 years with either gene; 46 deaths (27 with TGFBR2), 33 of them aortic; TGFBR2 patients who died did so at a median 34.8 years.',
      sources: [ 'tgfbr2Loeys2006', 'tgfbr2Jondeau' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for LDS; an HTAD gene that triggers aortic surveillance and family screening.',
      sources: [ 'tgfbr2ClinGen', 'tgfbr2Renard' ]
    },
    {
      title: 'Women and small body size',
      text: 'Surgery at 4.5 cm, lowered toward 4.0 cm for women with low body surface area and severe extra-aortic features, as adopted by ACC/AHA and ESC. The registry patients were often untreated and undiagnosed, so risk under current care may be lower.',
      sources: [ 'tgfbr2Jondeau', 'tgfbr2AccLds', 'tgfbr2EscLds' ]
    },
    {
      title: 'Treatment if the aorta enlarges',
      text: 'Valve-sparing replacement of the root and whole ascending aorta at an experienced center; open repair preferred over endovascular for thoracoabdominal aneurysm. Further interventions are common after dissection.',
      sources: [ 'tgfbr2AccLds', 'tgfbr2Primer' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic TGFBR2 condition is established; TGFBR2-related LDS is autosomal dominant. Refer to clinical genetics and an aortic center, apply at least the surveillance above under their direction, and offer testing along both parental lines.',
    sources: [ 'tgfbr2GeneReviews' ]
  },
  notes: [
    'Imaging, medication, surgical thresholds, pregnancy, family, and activity guidance follow the 2022 ACC/AHA aortic disease guideline, read in its PMC copy with the class and level of each recommendation recorded. The 2024 ESC guideline was read in its published version from the University of Geneva open archive; its LDS recommendations and Figure 42 thresholds agree with ACC/AHA on diameters but differ on intervals (echocardiography every 6–12 months; head-to-pelvis imaging every 1–3 years) and add a graded fluoroquinolone caution. GeneReviews (Loeys and Dietz; revision September 12, 2024) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check, so gene-level frequencies come from the primary studies.',
    'The registry’s results section found no sex difference in TGFBR2 event rates, while its clinical-perspective paragraph says men had earlier outcomes; the results section is used here. The per-gene OR is read from Figure 3 of the 2025 preprint; the peer-reviewed 2026 version was read only as an abstract. The 1,028-carrier consortium comparison (JACC 2022) was read only as an abstract.',
    'Figures are cumulative frequencies or point estimates in the cited cohorts, not remaining risk at the patient’s current age. Registry figures come from specialist centers and overstate what a screening result in an unaffected adult predicts. Fluoroquinolone avoidance rests on general-population observational studies and drug labeling, not on a study in LDS.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tgfbr2AccLds', 'tgfbr2EscLds', 'tgfbr2GeneReviews', 'tgfbr2Jondeau', 'tgfbr2DePaolo', 'tgfbr2Regalado' ],
  sources: {
    tgfbr2AccLds: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: Loeys-Dietz syndrome',
      label: 'ACC/AHA 2022 · Section 6.1.2.3',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Read in the PMC copy with class and level. TTE at baseline, at 6 months, then yearly if stable (1, C-EO); yearly MRI or CT of any dilated or dissected segment (1, C-EO); baseline head-to-pelvis MRI or CT (1, C-LD); chest-to-pelvis MRI or CT every 2 years without distal or branch disease (2a, C-EO); cerebral MRI or CT every 2–3 years if the first screen is clear (2a, C-EO); beta-blocker, ARB, or both at maximally tolerated doses (2a, C-EO; no trials in LDS); gene-informed root threshold (1, C-LD). Table 11 for TGFBR2: surgery at 4.5 cm or more (1, C-LD) and at 4.0 cm or more with high-risk features, including women with small body size (2a, C-LD); intact arch, descending, or abdominal aorta at 4.5 cm may be considered (2b, C-EO). Supportive text: cerebral aneurysms in 10–18% of LDS; replace the whole ascending aorta at root surgery.'
    },
    tgfbr2AccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing and family screening',
      label: 'ACC/AHA 2022 · Section 6.1.2.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Genetic counseling and gene-informed management for a pathogenic or likely pathogenic HTAD variant (1, B-NR); cascade testing of at-risk relatives, with aortic imaging for carriers (1, B-NR); a variant of uncertain significance should not guide management.'
    },
    tgfbr2AccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Preconception genetic counseling, aortic imaging, and dissection-risk counseling (1, C-LD); multidisciplinary care and delivery where emergency aortic repair is available (2a, C-EO); beta-blocker through pregnancy and postpartum (1, C-EO); TTE each trimester and several weeks postpartum (1, C-LD); MRI without gadolinium over CT (1, C-LD); vaginal delivery below 4.0 cm (1, C-EO), cesarean reasonable at 4.5 cm or more (2a, C-EO), cesarean may be considered at 4.0–4.5 cm in HTAD (2b, C-EO). TGFBR1, TGFBR2, or SMAD3 with a diameter of 4.0 cm or more: surgery before pregnancy may be considered (2b, C-EO). Aortic dissection in 0–19% of pregnancies in TGFBR1 or TGFBR2 series; rapid aortic growth in pregnancy is reported in LDS. ARBs and ACE inhibitors are contraindicated in pregnancy. Most pregnancy dissections occur in the third trimester or up to 12 weeks postpartum.'
    },
    tgfbr2AccLifestyle: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: blood pressure, smoking, physical activity, and evidence gaps',
      label: 'ACC/AHA 2022 · Sections 6.4.1, 10, 12.2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Thoracic aortic aneurysm: treat average blood pressure of 130/80 mm Hg or higher (1, B-NR); beta-blocker reasonable (2a, C-LD) with an ARB as adjunct (2a, C-EO); smoking cessation (1, C-LD). Significant aortic disease: avoid intense isometric exercise, burst exertion, and collision sports (1, C-EO); 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (2a, C-LD). Fluoroquinolone risk appears only as an evidence gap, with no graded recommendation.'
    },
    tgfbr2AccDissection: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: aortic dissection definition and presentation',
      label: 'ACC/AHA 2022 · Sections 2.4.1, 7.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Untreated symptomatic ascending dissection carries early mortality of 1–2% per hour; the usual presentation is abrupt, severe, sharp or stabbing chest or back pain, sometimes abdominal.'
    },
    tgfbr2EscLds: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: Loeys-Dietz syndrome',
      label: 'ESC 2024 · Section 10.1.4.1',
      url: 'https://archive-ouverte.unige.ch/unige:181164',
      type: 'European professional guideline',
      note: 'Published version read from the University of Geneva open archive (Eur Heart J 2024;45:3538–3700). TTE at baseline and every 6–12 months (I, C), more often above 42 mm (4.2 cm) with growth of 3 mm (0.3 cm) per year or more; baseline head-to-pelvis CMR or CT, then CMR, CT, or duplex every 1–3 years (I, C); root replacement should be considered above 45 mm (4.5 cm) (IIa, C); gene- and risk-adjusted thresholds may be considered (IIb, C). High-risk features: specific variants (TGFBR2 p.Arg528His or p.Arg528Cys), women with TGFBR2 variants and small body size, severe extra-aortic features, family history of dissection, growth of 3 mm per year or more. Figure 42: TGFBR2 surgery at 45 mm (4.5 cm), or 40 mm (4.0 cm) with risk factors.'
    },
    tgfbr2EscHtad: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: heritable thoracic aortic disease and aneurysm medical care',
      label: 'ESC 2024 · Sections 9.2.4, 10.1',
      url: 'https://archive-ouverte.unige.ch/unige:181164',
      type: 'European professional guideline',
      note: 'Evaluation of known or suspected HTAD in an experienced center (I, C); individualized, shared-decision management (I, C); cascade testing of at-risk relatives irrespective of age (I, C); preconception genetic counseling for couples in which a partner has or is at risk of HTAD (I, C). Fluoroquinolones are generally discouraged in aortic aneurysm and may be considered only for a compelling indication without reasonable alternative (IIb, B).'
    },
    tgfbr2GeneReviews: {
      title: 'Loeys-Dietz syndrome',
      label: 'GeneReviews · Loeys-Dietz syndrome summary',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1133/',
      type: 'Clinical reference · Revision September 12, 2024',
      note: 'Summary read through Europe PMC (PMID 20301312); the NCBI full text was behind a bot check and was not read. Supports diagnosis (variant plus root enlargement, type A dissection, or compatible features), yearly echocardiography and whole-arterial-tree MRA or CTA at least every other year, agents and activities to avoid, review of skeletal, allergic, and hernia features at each visit, high-risk pregnancy with uterine rupture risk, testing relatives of any age, and that about 75% of probands have a de novo variant.'
    },
    tgfbr2Primer: {
      title: 'Loeys-Dietz syndrome: a primer for diagnosis and management',
      label: 'MacCarrick et al. · Genet Med 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4131122/',
      type: 'Expert review and management guidance',
      note: 'Full text read. Avoid stimulants and vasoconstrictors; avoid contact or competitive sports, isometric exercise, and exertion to exhaustion; early surgical consultation for root growth above 0.5 cm per year; cerebral hemorrhage among the main causes of death in LDS types 1 and 2; cervical spine instability in 51% of LDS types 1 and 2; pregnancy as high risk (4 dissections and 2 uterine ruptures among 12 women in the first series); stop ARBs before pregnancy and continue a beta-blocker. Its 4.0 cm adult surgical threshold predates the 2022 guideline.'
    },
    tgfbr2FdaFq: {
      title: 'FDA: fluoroquinolones boost risk of aortic ruptures, tears',
      label: 'AAFP News · FDA safety communication 2019',
      url: 'https://www.aafp.org/news/health-of-the-public/20190109fluoroquinolones.html',
      type: 'Report of a US regulatory safety communication',
      note: 'Read as the AAFP report of the December 2018 FDA Drug Safety Communication; the FDA page itself did not load. Avoid fluoroquinolones, unless no other treatment is available, in patients with peripheral atherosclerotic vascular disease, hypertension, genetic conditions such as Marfan or Ehlers-Danlos syndrome, and elderly patients. LDS is not named.'
    },
    tgfbr2Pasternak: {
      title: 'Fluoroquinolone use and risk of aortic aneurysm and dissection: nationwide cohort study',
      label: 'Pasternak et al. · BMJ 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5842359/',
      type: 'Propensity-matched cohort study',
      note: 'Abstract read. Swedish general population: hazard ratio 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days versus amoxicillin, mainly aneurysm; 82 extra cases per million treatment episodes. Not an LDS population.'
    },
    tgfbr2ClinGen: {
      title: 'TGFBR2 gene curation summary',
      label: 'ClinGen · TGFBR2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:11773',
      type: 'Curated gene resource',
      note: 'Definitive for Loeys-Dietz syndrome 2 (General Gene Curation GCEP, November 25, 2020). Dosage curation found no evidence that loss of one copy causes LDS (June 26, 2024). Strong actionability for LDS and familial thoracic aortic aneurysm in adults and children.'
    },
    tgfbr2Renard: {
      title: 'Clinical validity of genes for heritable thoracic aortic aneurysm and dissection',
      label: 'Renard et al. · JACC 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6378369/',
      type: 'ClinGen HTAD expert curation',
      note: 'Full text read. TGFBR2 definitive for HTAAD and in category A, which should trigger aortic imaging, medical therapy, and family screening; most pathogenic variants are missense variants in the kinase domain that reduce kinase activity.'
    },
    tgfbr2DePaolo: {
      title: 'Genome-first approach to rare and common variant risk of thoracic aortic aneurysm and dissection',
      label: 'DePaolo et al. · medRxiv 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12140516/',
      type: 'Genotype-first biobank study (preprint)',
      note: 'Preprint full text and Figure 3 read. Pathogenic or likely pathogenic carriers versus non-carriers in Penn Medicine Biobank and Geisinger MyCode, prevalent thoracic aortic aneurysm or dissection from health records, logistic regression adjusted for age, sex, and 5 principal components. TGFBR2: OR 12.60 (95% CI 3.73–42.60) in MyCode and 121.41 (4.93–2990.63) in Penn Medicine Biobank. Pooled across 11 genes, OR 13.5 (5.3–34.6). The peer-reviewed version (Eur Heart J 2026) reports the same pooled estimate; its per-gene figure was not checked.'
    },
    tgfbr2Jondeau: {
      title: 'International registry of patients carrying TGFBR1 or TGFBR2 mutations: results of the MAC (Montalcino Aortic Consortium)',
      label: 'Jondeau et al. · Circ Cardiovasc Genet 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5177493/',
      type: 'International specialist registry',
      note: 'Full text read. 441 carriers (265 TGFBR2); event frequencies by gene; diameters at dissection, with all dissections at 4.5 cm or less in women, mostly TGFBR2; dissection after root-only repair; 316 pregnancies; proposed surgery at 4.5 cm, lowered toward 4.0 cm for TGFBR2 women with small body size and severe features.'
    },
    tgfbr2Loeys2006: {
      title: 'Aneurysm syndromes caused by mutations in the TGF-beta receptor',
      label: 'Loeys et al. · N Engl J Med 2006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16928994/',
      type: 'Clinical and molecular case series',
      note: 'Abstract read. 52 families with TGFBR1 or TGFBR2 variants; mean age at death 26.0 years; pregnancy complications in 6 of 12 women; low operative mortality.'
    },
    tgfbr2Regalado: {
      title: 'Comparative risks of initial aortic events associated with genetic thoracic aortic disease',
      label: 'Regalado et al. · JACC 2022',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36007983/',
      type: 'Multicenter retrospective cohort',
      note: 'Abstract read; full text behind a publisher check. 1,028 carriers in 7 HTAD genes: aortic event risk differs among LDS genes; TGFBR2 has lower type A dissection than elective surgery incidence and higher type B incidence; specific TGFBR2 variants carry childhood-onset risk.'
    }
  }
};
