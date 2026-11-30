// TGFBR1 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// Generated from the shared Loeys-Dietz build; shared guideline sources are re-keyed with the gene prefix.
export default {
  symbol: 'TGFBR1',
  meta: {
    full: 'Transforming growth factor beta receptor 1',
    sub: 'Loeys-Dietz syndrome type 1',
    tags: 'Loeys-Dietz LDS LDS1 Aorta Aortic aneurysm dissection Arterial tortuosity Intracranial aneurysm HTAD Connective tissue Ferguson-Smith multiple self-healing squamous epithelioma keratoacanthoma'
  },
  genotype: 'Heterozygous',
  summary: 'Kinase-domain missense TGFBR1 variants cause Loeys-Dietz syndrome type 1: aortic root aneurysm and dissection at younger ages than in Marfan syndrome, and at smaller diameters (mainly reported with TGFBR2), with aneurysm and tortuosity throughout the arterial tree. Loss-of-function variants instead cause multiple self-healing squamous epithelioma.',
  table: {
    caption: 'Aortic and arterial risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'seen', label: 'Frequency in cohort (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'taad',
        name: 'Thoracic aortic aneurysm or dissection, any diagnosis',
        women: { seen: 'Not available', odds: '6.20 (MyCode)', preliminary: true },
        men: { seen: 'Not available', odds: '6.20 (MyCode)', preliminary: true }
      },
      {
        id: 'aortic-event',
        name: 'Aortic dissection or preventive aortic surgery',
        women: { seen: '30%', odds: 'Not established' },
        men: { seen: '52%', odds: 'Not established' }
      },
      {
        id: 'dissection',
        name: 'Aortic dissection, type A or B',
        women: { seen: '15%', odds: 'Not established' },
        men: { seen: '33%', odds: 'Not established' }
      },
      {
        id: 'type-a',
        name: 'Type A aortic dissection',
        women: { seen: '12%', odds: 'Not established' },
        men: { seen: '30%', odds: 'Not established' }
      },
      {
        id: 'arterial',
        name: 'Extra-aortic arterial event (repair, dissection, or rupture)',
        women: { seen: '11.5%', odds: 'Not established' },
        men: { seen: '11.5%', odds: 'Not established' }
      },
      {
        id: 'intracranial',
        name: 'Intracranial aneurysm',
        women: { seen: 'Not available', odds: 'Not established' },
        men: { seen: 'Not available', odds: 'Not established' }
      },
      {
        id: 'pregnancy',
        name: 'Aortic dissection in pregnancy, per pregnancy',
        women: { seen: '0.7%', odds: 'Not established' },
        men: null
      },
      {
        id: 'msse',
        name: 'Multiple self-healing squamous epithelioma (loss-of-function variants)',
        women: { seen: 'Not established', odds: 'Not established' },
        men: { seen: 'Not established', odds: 'Not established' }
      }
    ],
    note: 'Frequency: 176 carriers at specialist centers, by last follow-up. The any-diagnosis and extra-aortic event rows pool both sexes. OR: prevalent diagnosis in health records (cross-sectional), biobank carriers versus non-carriers; Geisinger MyCode shown, 7.75 in Penn Medicine Biobank. † Preprint.'
  },
  riskDetails: {
    notes: [
      'Registry: 176 TGFBR1 carriers (99 women; 42% probands) at 15 referral centers, where severe disease may be over-represented. Follow-up ages varied, so frequencies are not risks by a fixed age.'
    ],
    sections: [
      {
        title: 'Thoracic aortic aneurysm or dissection, any diagnosis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 6.20 (95% CI 1.60–24.01) Geisinger MyCode; 7.75 (95% CI 1.12–53.60) Penn Medicine Biobank; adjusted for age, sex, and ancestry. Across 11 HTAD genes, 16% of MyCode and 42% of Penn carriers had a recorded diagnosis.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 6.20 (95% CI 1.60–24.01) Geisinger MyCode; 7.75 (95% CI 1.12–53.60) Penn Medicine Biobank; adjusted for age, sex, and ancestry. Across 11 HTAD genes, 16% of MyCode and 42% of Penn carriers had a recorded diagnosis.'
          }
        ],
        sources: [ 'tgfbr1DePaolo' ]
      },
      {
        title: 'Aortic dissection or preventive aortic surgery',
        rows: [
          {
            label: 'Women',
            text: '30% against 52% of men (p = 0.005). All TGFBR1 carriers (sexes pooled): dissection 23%, preventive surgery 18%, similar to TGFBR2.'
          },
          {
            label: 'Men',
            text: '52% against 30% of women (p = 0.005). All TGFBR1 carriers (sexes pooled): dissection 23%, preventive surgery 18%, similar to TGFBR2.'
          },
          {
            label: 'Within carriers',
            text: 'Dissection linked to aortic tortuosity (OR 3.80, 95% CI 1.64–8.79) and wide scars (OR 2.99, 95% CI 1.42–6.28); preventive surgery to hypertelorism (OR 2.37, 95% CI 1.08–5.18). Carriers with versus without each feature, both genes.'
          }
        ],
        sources: [ 'tgfbr1Jondeau' ]
      },
      {
        title: 'Aortic dissection, type A or B',
        rows: [
          {
            label: 'Women',
            text: '15% against 33% of men (p = 0.01). Type B: 9 of 176 (5%), sexes pooled; the first aortic event in 3 (1.7% of all TGFBR1 carriers; the registry table lists 4).'
          },
          {
            label: 'Men',
            text: '33% against 15% of women (p = 0.01). Type B: 9 of 176 (5%), sexes pooled; the first aortic event in 3 (1.7% of all TGFBR1 carriers; the registry table lists 4).'
          }
        ],
        sources: [ 'tgfbr1Jondeau' ]
      },
      {
        title: 'Type A aortic dissection',
        rows: [
          {
            label: 'Women',
            text: '12% against 30% of men (p = 0.004). Overall 36 of 176 (20%), sexes pooled.'
          },
          {
            label: 'Men',
            text: '30% against 12% of women (p = 0.004). Overall 36 of 176 (20%), sexes pooled.'
          },
          {
            label: 'Diameter at dissection',
            text: 'Ascending aorta averaged 6.83 cm with TGFBR1 against 5.18 cm with TGFBR2 (p = 0.06). All 7 with a root of 4.5 cm or less were women, 6 with TGFBR2. No TGFBR1 carrier dissected below 4.5 cm in the registry; dissections below 4.5 cm were only in TGFBR2 women.'
          },
          {
            label: 'After root surgery',
            text: '10 of 98 (4 with TGFBR1) whose first operation was root repair later dissected the ascending aorta.'
          }
        ],
        sources: [ 'tgfbr1Jondeau', 'tgfbr1AccLds' ]
      },
      {
        title: 'Extra-aortic arterial event',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 20 of 176 (11.5%), no sex difference. Counts vascular repair, dissection, or rupture, not aneurysm found on imaging. Head and neck tortuosity in 54 of 104 assessed (51%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 20 of 176 (11.5%), no sex difference. Counts vascular repair, dissection, or rupture, not aneurysm found on imaging. Head and neck tortuosity in 54 of 104 assessed (51%).'
          },
          {
            label: 'Aneurysm on imaging',
            text: 'More common than events. First series (90 TGFBR1 or TGFBR2): aneurysms of thoracic aortic branches 21%, abdominal aorta and branches 17%, head and neck arteries 10%.'
          }
        ],
        sources: [ 'tgfbr1Jondeau', 'tgfbr1AccLds' ]
      },
      {
        title: 'Intracranial aneurysm',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10–18% across LDS genes. Cerebral hemorrhage was a main cause of death in the first TGFBR1 and TGFBR2 cohorts.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10–18% across LDS genes. Cerebral hemorrhage was a main cause of death in the first TGFBR1 and TGFBR2 cohorts.'
          }
        ],
        sources: [ 'tgfbr1AccLds', 'tgfbr1Primer' ]
      },
      {
        title: 'Aortic dissection in pregnancy',
        rows: [
          {
            label: 'Women',
            text: '1 of 138 pregnancies (0.7%) in 53 women; 5 of 316 (1.6%) across TGFBR1 and TGFBR2, with the diagnosis unknown in 84%. Other TGFBR1 or TGFBR2 series: 0–19%; first series: 6 major complications in 12 women.'
          }
        ],
        sources: [ 'tgfbr1Jondeau', 'tgfbr1AccPregnancy', 'tgfbr1Loeys2006' ]
      },
      {
        title: 'Multiple self-healing squamous epithelioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Autosomal dominant, from loss-of-function variants (11 variants in 18 families); rapidly growing, self-regressing squamous skin tumors. LDS-type missense variants not linked to skin cancer; four patients with a kinase-domain missense variant had both conditions.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Autosomal dominant, from loss-of-function variants (11 variants in 18 families); rapidly growing, self-regressing squamous skin tumors. LDS-type missense variants not linked to skin cancer; four patients with a kinase-domain missense variant had both conditions.'
          }
        ],
        sources: [ 'tgfbr1Goudie', 'tgfbr1ClinGen', 'tgfbr1Moeris' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate imaging and drug safety here; refer surgery and pregnancy planning.',
      summary: 'Specialists own diagnosis, medication, surgical timing, and pregnancy planning.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'The variant, not the gene, decides aortic or skin disease.',
          actions: [
            [
              'Kinase-domain missense, or report naming Loeys-Dietz syndrome or familial thoracic aortic aneurysm',
              'LDS-type variant; this plan applies.',
              [ 'tgfbr1Renard', 'tgfbr1ClinGen' ]
            ],
            [
              'Nonsense, frameshift, or other loss-of-function variant, missense in the extracellular ligand-binding domain, or report naming multiple self-healing squamous epithelioma',
              'Ferguson-Smith disease, not LDS; see Other TGFBR1-related care. Ask clinical genetics whether baseline aortic imaging is warranted, since a few kinase-domain variants caused both.',
              [ 'tgfbr1Goudie', 'tgfbr1ClinGen', 'tgfbr1Moeris' ]
            ],
            [
              'Condition not named on the report',
              'Ask the laboratory which condition the variant was classified for.',
              [ 'tgfbr1ClinGen', 'tgfbr1AccFamily' ]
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
              [ 'tgfbr1AccLds', 'tgfbr1EscLds' ]
            ],
            [
              'At result',
              'One head-to-pelvis MRI or CT angiogram of the aorta and branches (class 1).',
              [ 'tgfbr1AccLds', 'tgfbr1EscLds', 'tgfbr1GeneReviews' ]
            ],
            [
              'No disease beyond root and ascending aorta',
              'Chest-to-pelvis MRI or CT every 2 years, sooner with distal events in the family; cerebral MRI or CT angiography every 2–3 years (class 2a). ESC 2024: head to pelvis every 1–3 years.',
              [ 'tgfbr1AccLds', 'tgfbr1EscLds', 'tgfbr1GeneReviews' ]
            ],
            [
              'Any segment or branch dilated or dissected',
              'Image that segment yearly by MRI or CT (class 1).',
              [ 'tgfbr1AccLds' ]
            ],
            [
              'Root or ascending above 4.2 cm, growing 0.3 cm per year or more',
              'Image more often than yearly (ESC 2024).',
              [ 'tgfbr1EscLds' ]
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
              [ 'tgfbr1AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Observational HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days.',
              [ 'tgfbr1EscHtad', 'tgfbr1FdaFq', 'tgfbr1Pasternak', 'tgfbr1AccLifestyle' ]
            ],
            [
              'Other medicines',
              'Avoid routine decongestants, other cardiovascular stimulants, and triptans (expert opinion).',
              [ 'tgfbr1GeneReviews', 'tgfbr1Primer' ]
            ],
            [
              'Exercise',
              'No contact or competitive sports, heavy lifting, or exertion to exhaustion (class 1 once aortic disease is significant). Encourage 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (class 2a).',
              [ 'tgfbr1AccLifestyle', 'tgfbr1GeneReviews', 'tgfbr1Primer' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'tgfbr1AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis and medication',
          decision: 'Continue the specialist plan here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and counsel (class 1). With aortic enlargement, type A dissection, or compatible features, this is LDS; without, keep full surveillance. A variant of uncertain significance does not start this pathway.',
              [ 'tgfbr1AccFamily', 'tgfbr1GeneReviews' ]
            ],
            [
              'Aortic cardiology, ideally an HTAD center',
              'Beta-blocker, ARB, or both at maximally tolerated doses is reasonable (class 2a, expert opinion), started before enlargement when the variant or a relative has caused aortic disease. Check heart rate, blood pressure, and adherence here.',
              [ 'tgfbr1AccLds', 'tgfbr1EscHtad', 'tgfbr1Primer' ]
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
              [ 'tgfbr1AccPregnancy', 'tgfbr1EscHtad', 'tgfbr1GeneReviews', 'tgfbr1Primer' ]
            ],
            [
              'Root or ascending aorta 4.0 cm or larger',
              'Surgery before pregnancy may be considered (class 2b). Dissection beyond the graft remains possible, perhaps more so with TGFBR1 or TGFBR2.',
              [ 'tgfbr1AccPregnancy', 'tgfbr1Jondeau' ]
            ],
            [
              'Able to conceive and taking an ARB',
              'Discuss contraception and plan a switch to a beta-blocker before conception (ARBs contraindicated in pregnancy); continue the beta-blocker through pregnancy and postpartum (class 1).',
              [ 'tgfbr1AccPregnancy', 'tgfbr1Primer' ]
            ],
            [
              'Pregnant',
              'High-risk care; deliver where emergency aortic surgery is available (class 2a). Echocardiogram each trimester and postpartum; MRI without gadolinium, not CT (class 1). Vaginal delivery below 4.0 cm (class 1); cesarean reasonable at 4.5 cm or larger (class 2a), considered at 4.0–4.5 cm (class 2b). Dissection risk lasts up to 12 weeks postpartum.',
              [ 'tgfbr1AccPregnancy' ]
            ],
            [
              'Counseling on risk',
              'Dissection in 1.6% of pregnancies across TGFBR1 and TGFBR2, mostly in women unaware of the diagnosis; no uterine rupture. Earlier series: up to 19%, with uterine rupture.',
              [ 'tgfbr1Jondeau', 'tgfbr1AccPregnancy', 'tgfbr1Primer' ]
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
              [ 'tgfbr1AccLds', 'tgfbr1EscLds' ]
            ],
            [
              '4.0 cm or larger with a high-risk variant, severe extra-aortic features (craniosynostosis, cleft palate, hypertelorism, bifid uvula, marked arterial tortuosity, widened scars, translucent skin), family dissection, or growth above 0.3 cm per year',
              'Refer now; surgery may be considered (class 2b).',
              [ 'tgfbr1AccLds', 'tgfbr1EscLds', 'tgfbr1Jondeau' ]
            ],
            [ 'Root growth above 0.5 cm per year', 'Early surgical consultation.', [ 'tgfbr1Primer' ] ],
            [
              'Intact arch, descending, or abdominal aorta 4.5 cm or larger',
              'Refer to the aortic team; replacement may be considered (class 2b).',
              [ 'tgfbr1AccLds' ]
            ],
            [
              'Intracranial or branch-artery aneurysm',
              'Refer to neurovascular or vascular surgery. No LDS-specific repair threshold exists; size, growth, and symptoms guide treatment.',
              [ 'tgfbr1Primer', 'tgfbr1AccLds' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this in advance (untreated ascending dissection: 1–2% mortality per hour).',
              [ 'tgfbr1AccDissection' ]
            ],
            [
              'Sudden severe headache',
              'Emergency evaluation for intracranial hemorrhage, a reported cause of death in LDS.',
              [ 'tgfbr1Primer', 'tgfbr1Loeys2006' ]
            ],
            [
              'After root replacement or dissection',
              'Image the rest of the aorta and branches for life on the aortic team’s schedule; an expert primer suggests echocardiography every 3–6 months in the first year after surgery, then every 6–12 months.',
              [ 'tgfbr1AccLds', 'tgfbr1Primer' ]
            ],
            [
              'First-degree relatives',
              'Offer familial-variant testing at any age (class 1); carriers start imaging even without features. Each child has a 50% chance. Test both parents, even if unaffected: de novo was possible or confirmed in 27 of 72 TGFBR1 probands (38%) in the largest registry, and 57% of carriers were found by family screening. About 75% of LDS probands overall have a de novo variant.',
              [ 'tgfbr1AccFamily', 'tgfbr1EscHtad', 'tgfbr1GeneReviews', 'tgfbr1Jondeau' ]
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
          decision: 'The variant, not the gene, decides aortic or skin disease.',
          actions: [
            [
              'Kinase-domain missense, or report naming Loeys-Dietz syndrome or familial thoracic aortic aneurysm',
              'LDS-type variant; this plan applies.',
              [ 'tgfbr1Renard', 'tgfbr1ClinGen' ]
            ],
            [
              'Nonsense, frameshift, or other loss-of-function variant, missense in the extracellular ligand-binding domain, or report naming multiple self-healing squamous epithelioma',
              'Ferguson-Smith disease, not LDS; see Other TGFBR1-related care. Ask clinical genetics whether baseline aortic imaging is warranted, since a few kinase-domain variants caused both.',
              [ 'tgfbr1Goudie', 'tgfbr1ClinGen', 'tgfbr1Moeris' ]
            ],
            [
              'Condition not named on the report',
              'Ask the laboratory which condition the variant was classified for.',
              [ 'tgfbr1ClinGen', 'tgfbr1AccFamily' ]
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
              [ 'tgfbr1AccLds', 'tgfbr1EscLds' ]
            ],
            [
              'At result',
              'One head-to-pelvis MRI or CT angiogram of the aorta and branches (class 1).',
              [ 'tgfbr1AccLds', 'tgfbr1EscLds', 'tgfbr1GeneReviews' ]
            ],
            [
              'No disease beyond root and ascending aorta',
              'Chest-to-pelvis MRI or CT every 2 years, sooner with distal events in the family; cerebral MRI or CT angiography every 2–3 years (class 2a). ESC 2024: head to pelvis every 1–3 years.',
              [ 'tgfbr1AccLds', 'tgfbr1EscLds', 'tgfbr1GeneReviews' ]
            ],
            [
              'Any segment or branch dilated or dissected',
              'Image that segment yearly by MRI or CT (class 1).',
              [ 'tgfbr1AccLds' ]
            ],
            [
              'Root or ascending above 4.2 cm, growing 0.3 cm per year or more',
              'Image more often than yearly (ESC 2024).',
              [ 'tgfbr1EscLds' ]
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
              [ 'tgfbr1AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Observational HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days.',
              [ 'tgfbr1EscHtad', 'tgfbr1FdaFq', 'tgfbr1Pasternak', 'tgfbr1AccLifestyle' ]
            ],
            [
              'Other medicines',
              'Avoid routine decongestants, other cardiovascular stimulants, and triptans (expert opinion).',
              [ 'tgfbr1GeneReviews', 'tgfbr1Primer' ]
            ],
            [
              'Exercise',
              'No contact or competitive sports, heavy lifting, or exertion to exhaustion (class 1 once aortic disease is significant). Encourage 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (class 2a).',
              [ 'tgfbr1AccLifestyle', 'tgfbr1GeneReviews', 'tgfbr1Primer' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'tgfbr1AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis and medication',
          decision: 'Continue the specialist plan here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and counsel (class 1). With aortic enlargement, type A dissection, or compatible features, this is LDS; without, keep full surveillance. A variant of uncertain significance does not start this pathway.',
              [ 'tgfbr1AccFamily', 'tgfbr1GeneReviews' ]
            ],
            [
              'Aortic cardiology, ideally an HTAD center',
              'Beta-blocker, ARB, or both at maximally tolerated doses is reasonable (class 2a, expert opinion), started before enlargement when the variant or a relative has caused aortic disease. Check heart rate, blood pressure, and adherence here.',
              [ 'tgfbr1AccLds', 'tgfbr1EscHtad', 'tgfbr1Primer' ]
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
              [ 'tgfbr1AccLds', 'tgfbr1EscLds' ]
            ],
            [
              '4.0 cm or larger with a high-risk variant, severe extra-aortic features (craniosynostosis, cleft palate, hypertelorism, bifid uvula, marked arterial tortuosity, widened scars, translucent skin), family dissection, or growth above 0.3 cm per year',
              'Refer now; surgery may be considered (class 2b).',
              [ 'tgfbr1AccLds', 'tgfbr1EscLds', 'tgfbr1Jondeau' ]
            ],
            [ 'Root growth above 0.5 cm per year', 'Early surgical consultation.', [ 'tgfbr1Primer' ] ],
            [
              'Intact arch, descending, or abdominal aorta 4.5 cm or larger',
              'Refer to the aortic team; replacement may be considered (class 2b).',
              [ 'tgfbr1AccLds' ]
            ],
            [
              'Intracranial or branch-artery aneurysm',
              'Refer to neurovascular or vascular surgery. No LDS-specific repair threshold exists; size, growth, and symptoms guide treatment.',
              [ 'tgfbr1Primer', 'tgfbr1AccLds' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this in advance (untreated ascending dissection: 1–2% mortality per hour).',
              [ 'tgfbr1AccDissection' ]
            ],
            [
              'Sudden severe headache',
              'Emergency evaluation for intracranial hemorrhage, a reported cause of death in LDS.',
              [ 'tgfbr1Primer', 'tgfbr1Loeys2006' ]
            ],
            [
              'After root replacement or dissection',
              'Image the rest of the aorta and branches for life on the aortic team’s schedule; an expert primer suggests echocardiography every 3–6 months in the first year after surgery, then every 6–12 months.',
              [ 'tgfbr1AccLds', 'tgfbr1Primer' ]
            ],
            [
              'First-degree relatives',
              'Offer familial-variant testing at any age (class 1); carriers start imaging even without features. Each child has a 50% chance. Test both parents, even if unaffected: de novo was possible or confirmed in 27 of 72 TGFBR1 probands (38%) in the largest registry, and 57% of carriers were found by family screening. About 75% of LDS probands overall have a de novo variant.',
              [ 'tgfbr1AccFamily', 'tgfbr1EscHtad', 'tgfbr1GeneReviews', 'tgfbr1Jondeau' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing).',
              [ 'tgfbr1EscHtad', 'tgfbr1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No adult screening schedule for skeletal, cervical spine, allergic, gastrointestinal, or hernia features; review at each visit, with orthopedic follow-up for cervical instability or progressive scoliosis.',
    sources: [ 'tgfbr1GeneReviews', 'tgfbr1Primer' ]
  },
  otherGuidance: {
    title: 'Other TGFBR1-related care',
    items: [
      {
        name: 'Multiple self-healing squamous epithelioma',
        text: 'With a loss-of-function variant, refer any rapidly growing skin nodule to dermatology; tumors resemble squamous carcinoma, grow over weeks, and regress with scarring. No guideline sets skin surveillance.',
        sources: [ 'tgfbr1Goudie', 'tgfbr1ClinGen' ]
      },
      {
        name: 'Cervical spine',
        text: 'Abnormal in 51% of LDS types 1 and 2. Check flexion-extension radiographs before elective anesthesia or endoscopy.',
        sources: [ 'tgfbr1Primer', 'tgfbr1GeneReviews' ]
      },
      {
        name: 'Heart structure',
        text: 'Congenital heart defects (bicuspid aortic valve, septal defects, patent ductus) in 13 of 154 (8.4%); mitral valve prolapse in 36 of 156 (23%). The surveillance echocardiogram covers both.',
        sources: [ 'tgfbr1Jondeau', 'tgfbr1AccLds' ]
      },
      {
        name: 'Allergy, gut, and hernia',
        text: 'Asthma, eczema, food allergy, and eosinophilic or inflammatory gut disease are more common; refer severe disease to allergy. Hernias recur; mesh reduces recurrence.',
        sources: [ 'tgfbr1GeneReviews' ]
      }
    ]
  },
  closingNote: null,
  details: [
    {
      title: 'Severity',
      text: 'Mean age at death 26.0 years in the first series, before current care. In the 2016 registry, survival about 80% at 60 years; 19 TGFBR1 deaths, at a median 28.4 years among those who died; across TGFBR1 and TGFBR2, 33 of 46 deaths were aortic.',
      sources: [ 'tgfbr1Loeys2006', 'tgfbr1Jondeau' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for LDS and, separately, for multiple self-healing squamous epithelioma; an HTAD gene that triggers aortic surveillance and family screening.',
      sources: [ 'tgfbr1ClinGen', 'tgfbr1Renard' ]
    },
    {
      title: 'Sex differences',
      text: 'Men had more aortic events, dissections, and type A dissections. A less aggressive surgical approach may be possible in women without family history or rapid growth. The registry paper’s clinical-perspective summary states the sex effect the other way round; its results and abstract show more events in TGFBR1 men, as given here.',
      sources: [ 'tgfbr1Jondeau' ]
    },
    {
      title: 'Treatment if the aorta enlarges',
      text: 'Valve-sparing replacement of the root and whole ascending aorta at an experienced center; open repair preferred over endovascular for thoracoabdominal aneurysm. Further interventions are common after dissection.',
      sources: [ 'tgfbr1AccLds', 'tgfbr1Primer' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic TGFBR1 condition is established; TGFBR1-related LDS is autosomal dominant. Refer to clinical genetics and an aortic center, apply at least the surveillance above under their direction, and offer testing along both parental lines.',
    sources: [ 'tgfbr1GeneReviews' ]
  },
  notes: [
    'Imaging, medication, surgical thresholds, pregnancy, family, and activity guidance follow the 2022 ACC/AHA aortic disease guideline, read in its PMC copy with the class and level of each recommendation recorded. The 2024 ESC guideline was read in its published version from the University of Geneva open archive; its LDS recommendations and Figure 42 thresholds agree with ACC/AHA on diameters but differ on intervals (echocardiography every 6–12 months; head-to-pelvis imaging every 1–3 years) and add a graded fluoroquinolone caution. GeneReviews (Loeys and Dietz; revision September 12, 2024) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check, so gene-level frequencies come from the primary studies.',
    'Sex-specific figures come from one registry and were not reported for every outcome; rows without a sex split carry the pooled figure. The per-gene OR is read from Figure 3 of the 2025 preprint; the peer-reviewed 2026 version was read only as an abstract.',
    'Figures are cumulative frequencies or point estimates in the cited cohorts, not remaining risk at the patient’s current age. Registry figures come from specialist centers and overstate what a screening result in an unaffected adult predicts. Fluoroquinolone avoidance rests on general-population observational studies and drug labeling, not on a study in LDS.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tgfbr1AccLds', 'tgfbr1EscLds', 'tgfbr1GeneReviews', 'tgfbr1Jondeau', 'tgfbr1DePaolo' ],
  sources: {
    tgfbr1AccLds: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: Loeys-Dietz syndrome',
      label: 'ACC/AHA 2022 · Section 6.1.2.3',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Read in the PMC copy with class and level. TTE at baseline, at 6 months, then yearly if stable (1, C-EO); yearly MRI or CT of any dilated or dissected segment (1, C-EO); baseline head-to-pelvis MRI or CT (1, C-LD); chest-to-pelvis MRI or CT every 2 years without distal or branch disease (2a, C-EO); cerebral MRI or CT every 2–3 years if the first screen is clear (2a, C-EO); beta-blocker, ARB, or both at maximally tolerated doses (2a, C-EO; no trials in LDS); gene-informed root threshold (1, C-LD). Table 11 for TGFBR1: surgery at 4.5 cm or more (1, C-LD) and at 4.0 cm or more with high-risk features (2b, C-EO); intact arch, descending, or abdominal aorta at 4.5 cm may be considered (2b, C-EO). Supportive text: cerebral aneurysms in 10–18% of LDS; replace the whole ascending aorta at root surgery.'
    },
    tgfbr1AccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing and family screening',
      label: 'ACC/AHA 2022 · Section 6.1.2.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Genetic counseling and gene-informed management for a pathogenic or likely pathogenic HTAD variant (1, B-NR); cascade testing of at-risk relatives, with aortic imaging for carriers (1, B-NR); a variant of uncertain significance should not guide management.'
    },
    tgfbr1AccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Preconception genetic counseling, aortic imaging, and dissection-risk counseling (1, C-LD); multidisciplinary care and delivery where emergency aortic repair is available (2a, C-EO); beta-blocker through pregnancy and postpartum (1, C-EO); TTE each trimester and several weeks postpartum (1, C-LD); MRI without gadolinium over CT (1, C-LD); vaginal delivery below 4.0 cm (1, C-EO), cesarean reasonable at 4.5 cm or more (2a, C-EO), cesarean may be considered at 4.0–4.5 cm in HTAD (2b, C-EO). TGFBR1, TGFBR2, or SMAD3 with a diameter of 4.0 cm or more: surgery before pregnancy may be considered (2b, C-EO). Aortic dissection in 0–19% of pregnancies in TGFBR1 or TGFBR2 series. ARBs and ACE inhibitors are contraindicated in pregnancy. Most pregnancy dissections occur in the third trimester or up to 12 weeks postpartum.'
    },
    tgfbr1AccLifestyle: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: blood pressure, smoking, physical activity, and evidence gaps',
      label: 'ACC/AHA 2022 · Sections 6.4.1, 10, 12.2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Thoracic aortic aneurysm: treat average blood pressure of 130/80 mm Hg or higher (1, B-NR); beta-blocker reasonable (2a, C-LD) with an ARB as adjunct (2a, C-EO); smoking cessation (1, C-LD). Significant aortic disease: avoid intense isometric exercise, burst exertion, and collision sports (1, C-EO); 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (2a, C-LD). Fluoroquinolone risk appears only as an evidence gap, with no graded recommendation.'
    },
    tgfbr1AccDissection: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: aortic dissection definition and presentation',
      label: 'ACC/AHA 2022 · Sections 2.4.1, 7.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Untreated symptomatic ascending dissection carries early mortality of 1–2% per hour; the usual presentation is abrupt, severe, sharp or stabbing chest or back pain, sometimes abdominal.'
    },
    tgfbr1EscLds: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: Loeys-Dietz syndrome',
      label: 'ESC 2024 · Section 10.1.4.1',
      url: 'https://archive-ouverte.unige.ch/unige:181164',
      type: 'European professional guideline',
      note: 'Published version read from the University of Geneva open archive (Eur Heart J 2024;45:3538–3700). TTE at baseline and every 6–12 months (I, C), more often above 42 mm (4.2 cm) with growth of 3 mm (0.3 cm) per year or more; baseline head-to-pelvis CMR or CT, then CMR, CT, or duplex every 1–3 years (I, C); root replacement should be considered above 45 mm (4.5 cm) (IIa, C); gene- and risk-adjusted thresholds may be considered (IIb, C). High-risk features: specific variants (TGFBR2 p.Arg528His or p.Arg528Cys), women with TGFBR2 variants and small body size, severe extra-aortic features, family history of dissection, growth of 3 mm per year or more. Figure 42: TGFBR1 surgery at 45 mm (4.5 cm), or 40 mm (4.0 cm) with risk factors.'
    },
    tgfbr1EscHtad: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: heritable thoracic aortic disease and aneurysm medical care',
      label: 'ESC 2024 · Sections 9.2.4, 10.1',
      url: 'https://archive-ouverte.unige.ch/unige:181164',
      type: 'European professional guideline',
      note: 'Evaluation of known or suspected HTAD in an experienced center (I, C); individualized, shared-decision management (I, C); cascade testing of at-risk relatives irrespective of age (I, C); preconception genetic counseling for couples in which a partner has or is at risk of HTAD (I, C). Fluoroquinolones are generally discouraged in aortic aneurysm and may be considered only for a compelling indication without reasonable alternative (IIb, B).'
    },
    tgfbr1GeneReviews: {
      title: 'Loeys-Dietz syndrome',
      label: 'GeneReviews · Loeys-Dietz syndrome summary',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1133/',
      type: 'Clinical reference · Revision September 12, 2024',
      note: 'Summary read through Europe PMC (PMID 20301312); the NCBI full text was behind a bot check and was not read. Supports diagnosis (variant plus root enlargement, type A dissection, or compatible features), yearly echocardiography and whole-arterial-tree MRA or CTA at least every other year, agents and activities to avoid, review of skeletal, allergic, and hernia features at each visit, high-risk pregnancy with uterine rupture risk, testing relatives of any age, and that about 75% of probands have a de novo variant.'
    },
    tgfbr1Primer: {
      title: 'Loeys-Dietz syndrome: a primer for diagnosis and management',
      label: 'MacCarrick et al. · Genet Med 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4131122/',
      type: 'Expert review and management guidance',
      note: 'Full text read. Avoid stimulants and vasoconstrictors; avoid contact or competitive sports, isometric exercise, and exertion to exhaustion; early surgical consultation for root growth above 0.5 cm per year; cerebral hemorrhage among the main causes of death in LDS types 1 and 2; cervical spine instability in 51% of LDS types 1 and 2; pregnancy as high risk (4 dissections and 2 uterine ruptures among 12 women in the first series); stop ARBs before pregnancy and continue a beta-blocker. Its 4.0 cm adult surgical threshold predates the 2022 guideline.'
    },
    tgfbr1FdaFq: {
      title: 'FDA: fluoroquinolones boost risk of aortic ruptures, tears',
      label: 'AAFP News · FDA safety communication 2019',
      url: 'https://www.aafp.org/news/health-of-the-public/20190109fluoroquinolones.html',
      type: 'Report of a US regulatory safety communication',
      note: 'Read as the AAFP report of the December 2018 FDA Drug Safety Communication; the FDA page itself did not load. Avoid fluoroquinolones, unless no other treatment is available, in patients with peripheral atherosclerotic vascular disease, hypertension, genetic conditions such as Marfan or Ehlers-Danlos syndrome, and elderly patients. LDS is not named.'
    },
    tgfbr1Pasternak: {
      title: 'Fluoroquinolone use and risk of aortic aneurysm and dissection: nationwide cohort study',
      label: 'Pasternak et al. · BMJ 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5842359/',
      type: 'Propensity-matched cohort study',
      note: 'Abstract read. Swedish general population: hazard ratio 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days versus amoxicillin, mainly aneurysm; 82 extra cases per million treatment episodes. Not an LDS population.'
    },
    tgfbr1ClinGen: {
      title: 'TGFBR1 gene curation summary',
      label: 'ClinGen · TGFBR1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:11772',
      type: 'Curated gene resource',
      note: 'Definitive for Loeys-Dietz syndrome (General Gene Curation GCEP, March 27, 2019) and for multiple self-healing squamous epithelioma (Hereditary Cancer GCEP, December 20, 2019). Sufficient evidence for haploinsufficiency is scored for multiple self-healing squamous epithelioma (February 13, 2024), not for LDS. Strong actionability for LDS and familial thoracic aortic aneurysm in adults and children.'
    },
    tgfbr1Renard: {
      title: 'Clinical validity of genes for heritable thoracic aortic aneurysm and dissection',
      label: 'Renard et al. · JACC 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6378369/',
      type: 'ClinGen HTAD expert curation',
      note: 'Full text read. TGFBR1 definitive for HTAAD and in category A, which should trigger aortic imaging, medical therapy, and family screening; most pathogenic variants are missense variants in the kinase domain that reduce kinase activity.'
    },
    tgfbr1DePaolo: {
      title: 'Genome-first approach to rare and common variant risk of thoracic aortic aneurysm and dissection',
      label: 'DePaolo et al. · medRxiv 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12140516/',
      type: 'Genotype-first biobank study (preprint)',
      note: 'Preprint full text and Figure 3 read. Pathogenic or likely pathogenic carriers versus non-carriers in Penn Medicine Biobank and Geisinger MyCode, prevalent thoracic aortic aneurysm or dissection from health records, logistic regression adjusted for age, sex, and 5 principal components. TGFBR1: OR 6.20 (95% CI 1.60–24.01) in MyCode and 7.75 (1.12–53.60) in Penn Medicine Biobank. Pooled across 11 genes, OR 13.5 (5.3–34.6). The peer-reviewed version (Eur Heart J 2026) reports the same pooled estimate; its per-gene figure was not checked.'
    },
    tgfbr1Jondeau: {
      title: 'International registry of patients carrying TGFBR1 or TGFBR2 mutations: results of the MAC (Montalcino Aortic Consortium)',
      label: 'Jondeau et al. · Circ Cardiovasc Genet 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5177493/',
      type: 'International specialist registry',
      note: 'Full text read. 441 carriers (176 TGFBR1); event frequencies by gene and, for TGFBR1, by sex; diameters at dissection; dissection after root-only repair; within-carrier ORs for extra-aortic features; 316 pregnancies; proposed surgery at 4.5 cm, lowered toward 4.0 cm for TGFBR2 women with small body size and severe features.'
    },
    tgfbr1Loeys2006: {
      title: 'Aneurysm syndromes caused by mutations in the TGF-beta receptor',
      label: 'Loeys et al. · N Engl J Med 2006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16928994/',
      type: 'Clinical and molecular case series',
      note: 'Abstract read. 52 families with TGFBR1 or TGFBR2 variants; mean age at death 26.0 years; pregnancy complications in 6 of 12 women; low operative mortality.'
    },
    tgfbr1Goudie: {
      title: 'Multiple self-healing squamous epithelioma is caused by a disease-specific spectrum of mutations in TGFBR1',
      label: 'Goudie et al. · Nat Genet 2011',
      url: 'https://pubmed.ncbi.nlm.nih.gov/21358634/',
      type: 'Family linkage and sequencing study',
      note: 'Abstract read. 11 loss-of-function TGFBR1 variants in 18 families; genotype-phenotype split between loss-of-function variants (skin tumors) and LDS-type missense variants (vascular disease, no reported cancer predisposition).'
    },
    tgfbr1Moeris: {
      title: 'Multiple self-healing squamous epithelioma and Loeys-Dietz syndrome: a single TGFBR1 variant, two phenotypes in one patient',
      label: 'Moeris et al. · BMJ Case Rep 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/39933850/',
      type: 'Case report',
      note: 'Abstract read. Kinase-domain variant p.Cys474Tyr with both conditions; the fourth such reported case.'
    }
  }
};
