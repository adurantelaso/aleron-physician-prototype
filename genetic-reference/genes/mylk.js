// MYLK record for the Aleron 163-gene reference. Heterozygous page. Generated from shared HTAD guideline text so the four smooth muscle gene records stay consistent.
export default {
  symbol: 'MYLK',
  meta: {
    full: 'Myosin light chain kinase',
    sub: 'Heritable thoracic aortic disease',
    tags: 'Aorta Aortic dissection aneurysm HTAD FTAAD Smooth muscle'
  },
  genotype: 'Heterozygous',
  summary: 'MYLK causes heritable thoracic aortic disease, usually type A dissection after age 40 years with little or no prior enlargement, so diameter surveillance can miss the risk. Penetrance is incomplete; missense variants act earlier than null variants.',
  table: {
    caption: 'Aortic risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'cum', label: 'Cumulative risk by stated age (%)' },
      { key: 'freq', label: 'Frequency in carrier series (%)' },
      { key: 'age', label: 'Median age at event (years)' }
    ],
    rows: [
      {
        id: 'aortic-event',
        name: 'Aortic dissection or aneurysm repair',
        women: { cum: '89% by 84 years (family series)', freq: '38%', age: '48' },
        men: { cum: '89% by 84 years (family series)', freq: '38%', age: '48' }
      },
      {
        id: 'type-a',
        name: 'Type A aortic dissection',
        women: { cum: 'Not available', freq: '28%', age: '48' },
        men: { cum: 'Not available', freq: '28%', age: '48' }
      },
      {
        id: 'type-b',
        name: 'Type B aortic dissection',
        women: { cum: 'Not available', freq: '5%', age: '56' },
        men: { cum: 'Not available', freq: '5%', age: '56' }
      },
      {
        id: 'elective-repair',
        name: 'Elective aneurysm repair as first event',
        women: { cum: 'Not available', freq: '5%', age: '42' },
        men: { cum: 'Not available', freq: '5%', age: '42' }
      },
      {
        id: 'pregnancy',
        name: 'Pregnancy-associated aortic dissection',
        women: { cum: 'Not available', freq: '2%', age: 'Not available' },
        men: null
      }
    ],
    note: '60 carriers in 7 families ascertained through early dissection; the Kaplan–Meier estimate likely overstates risk for a carrier found by panel testing. Frequency at last follow-up (pregnancy: of 48 pregnancies). All rows except pregnancy pool both sexes; Evidence gives aortic event counts by sex, with no significant sex difference.'
  },
  riskDetails: {
    notes: [
      'Seven European-descent families ascertained through early dissection or family history, possibly the severe end; no noncarrier comparison.',
      'A 1,028-carrier consortium study found MYLK type A dissection exceeded elective surgery.'
    ],
    sections: [
      {
        title: 'Aortic dissection or aneurysm repair',
        rows: [
          {
            label: 'Women',
            text: '23 of 60 carriers (38%), median age 48 years; 20 of 23 were dissections. Cumulative 50% by age 70 years and 89% (95% CI 65–99%) by 84 years. 5 further obligate carriers (8%) died suddenly without autopsy and were excluded. 9 of 27 women had an event; no difference from men in cumulative risk (p = 0.47) or median age at event (p = 0.97).'
          },
          {
            label: 'Men',
            text: '23 of 60 carriers (38%), median age 48 years; 20 of 23 were dissections. Cumulative 50% by age 70 years and 89% (95% CI 65–99%) by 84 years. 5 further obligate carriers (8%) died suddenly without autopsy and were excluded. 14 of 28 men had an event; no difference from women in cumulative risk (p = 0.47) or median age at event (p = 0.97).'
          },
          {
            label: 'By variant',
            text: 'Median age at first event 55.5 years null, 42 years missense (p = 0.14); missense events about 10 years earlier on Kaplan–Meier (p = 0.01). Null carriers had minimal type A risk before 40 years.'
          }
        ],
        sources: [ 'mylkWallace', 'mylkMac' ]
      },
      {
        title: 'Type A aortic dissection',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 17 of 60 (28%), median age 48 years, 85% of dissections. Median diameter at dissection: ascending 4.25 cm (5 measured, 3.8–4.8 cm), root 3.3 cm (3 measured, 3.2–5.2 cm). Pre-event ascending diameters 3.9 cm and 5.0 cm; survivors in one family dissected at 4.7 cm and 4.8 cm. Only 1 of 15 event-free carriers with measurements had an enlarged aorta.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 17 of 60 (28%), median age 48 years, 85% of dissections. Median diameter at dissection: ascending 4.25 cm (5 measured, 3.8–4.8 cm), root 3.3 cm (3 measured, 3.2–5.2 cm). Pre-event ascending diameters 3.9 cm and 5.0 cm; survivors in one family dissected at 4.7 cm and 4.8 cm. Only 1 of 15 event-free carriers with measurements had an enlarged aorta.'
          }
        ],
        sources: [ 'mylkWallace', 'mylkAccHtad' ]
      },
      {
        title: 'Type B aortic dissection',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 3 of 60 (5%), median age 56 years, all with life-threatening complications, including descending rupture and a fatal retrograde type A dissection after endovascular repair at 3.7 cm ascending diameter; tissue was thin and friable.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 3 of 60 (5%), median age 56 years, all with life-threatening complications, including descending rupture and a fatal retrograde type A dissection after endovascular repair at 3.7 cm ascending diameter; tissue was thin and friable.'
          }
        ],
        sources: [ 'mylkWallace' ]
      },
      {
        title: 'Elective aneurysm repair as first event',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 3 of 60 (5%), median age 42 years, including repair at 4.1 cm ascending at age 64 years in a family with dissections.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 3 of 60 (5%), median age 42 years, including repair at 4.1 cm ascending at age 64 years in a family with dissections.'
          }
        ],
        sources: [ 'mylkWallace' ]
      },
      {
        title: 'Pregnancy-associated aortic dissection',
        rows: [
          {
            label: 'Women',
            text: '1 of 48 pregnancies (2%) in 17 carriers: postpartum dissection at age 26 years. ACC/AHA reports pregnancy-related dissection at small diameters with ACTA2 and MYLK and says prophylactic surgery before pregnancy at smaller diameters may be reasonable.'
          }
        ],
        sources: [ 'mylkWallace', 'mylkAccPregnancy' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate imaging and drug safety here; refer early for aortic care.',
      summary: 'Diameter alone underestimates MYLK risk; plan pregnancy before conception.',
      steps: [
        {
          title: 'Schedule whole-aorta imaging',
          decision: 'Record root, ascending, arch, and descending diameters in cm.',
          actions: [
            [
              'At result',
              'Echocardiogram of the root and ascending aorta with valve assessment, plus CT or MRI of the whole aorta.',
              [ 'mylkAccHtad', 'mylkEsc' ]
            ],
            [
              'Aorta normal or stable',
              'Echocardiogram every year (ACC/AHA; ESC, for ACTA2 and applied to smooth muscle genes); ACC/AHA allows less often when the aorta is normal, by variant, age, and family history.',
              [ 'mylkAccHtad', 'mylkEsc' ]
            ],
            [
              'Every 3–5 years',
              'CT or MRI of the aorta (ESC, for ACTA2 and applied to smooth muscle genes).',
              [ 'mylkEsc' ]
            ],
            [
              'New dilation of any segment',
              'Repeat imaging in 6–12 months, then every 6–24 months by size (class 2a). Image a dilated arch or descending aorta at every visit.',
              [ 'mylkAccSurveillance', 'mylkAccHtad' ]
            ],
            [
              'Every study',
              'Image both root and ascending aorta; the root can enlarge after ascending repair.',
              [ 'mylkWallace' ]
            ]
          ]
        },
        {
          title: 'Remove avoidable aortic stressors',
          decision: 'Record the drug cautions where every prescriber sees them.',
          actions: [
            [
              'Blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); a beta-blocker first (class 2a), an ARB as add-on (class 2a).',
              [ 'mylkAccLifestyle' ]
            ],
            [
              'Any antibiotic prescription',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Evidence is observational, conflicting, and untested in MYLK carriers.',
              [ 'mylkEscMedical', 'mylkLevofloxacin' ]
            ],
            [
              'Exercise counseling',
              'Encourage 30–60 minutes of mild to moderate aerobic activity on at least 3–4 days a week once blood pressure is controlled (class 2a). Avoid intense isometric exercise, heavy lifting or straining with breath-holding, burst exertion, and collision sports (class 1).',
              [ 'mylkAccLifestyle' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'mylkAccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for variant, drug, and surgery',
          decision: 'Specialists confirm the variant, choose the drug, and time surgery; we track their plan.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and record null (nonsense, frameshift, deletion) or missense; missense carriers had events about 10 years earlier. Genetic counseling and gene-informed management (class 1). A variant of uncertain significance does not start this plan; kinase assays do not reliably classify missense variants.',
              [ 'mylkAccFamily', 'mylkRenard', 'mylkWallace' ]
            ],
            [
              'Cardiology with aortic expertise',
              'Agree imaging and drug therapy at an HTAD center (ESC class I). ACC/AHA describes beta-blocker therapy to lessen aortic stress without a graded recommendation; the largest MYLK series suggests a beta-blocker even without hypertension. No drug has been tested in MYLK carriers. We continue the drug and check heart rate, blood pressure, and adherence.',
              [ 'mylkAccHtad', 'mylkWallace', 'mylkEsc' ]
            ],
            [
              'Aortic surgery, at baseline in adults',
              'Introduce the aortic team early. Type A dissection occurs with little prior enlargement (median ascending diameter 4.25 cm), so diameter rules miss the risk. Repair root and ascending aorta together, even if one is not enlarged. In families with dissection at small diameters, the aortic team may discuss earlier prophylactic repair; one 60-carrier family series proposed considering age (40 years or older for null variants) and variant type. This is not a guideline recommendation.',
              [ 'mylkAccHtad', 'mylkWallace' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask about pregnancy plans at each review.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for genetic counseling (50% inheritance), preconception aortic imaging, and counseling on pregnancy-related dissection (class 1), with cardiology and maternal-fetal medicine.',
              [ 'mylkAccPregnancy', 'mylkEsc' ]
            ],
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Aortic surgery before pregnancy (class 1).',
              [ 'mylkAccPregnancy' ]
            ],
            [
              'Root or ascending aorta 4.0–4.4 cm',
              'Surgery before pregnancy may be considered (class 2b), by variant, family history, and growth. ACC/AHA reports pregnancy-related dissection at small diameters with ACTA2 and MYLK and says prophylactic surgery before pregnancy at smaller diameters may be reasonable.',
              [ 'mylkAccPregnancy' ]
            ],
            [
              'Taking an ARB or ACE inhibitor',
              'Switch to a beta-blocker before conception; ARBs and ACE inhibitors are contraindicated in pregnancy. Continue the beta-blocker through pregnancy and postpartum unless contraindicated (class 1).',
              [ 'mylkAccPregnancy' ]
            ],
            [
              'Pregnant',
              'Echocardiogram each trimester and several weeks postpartum (class 1), more often by diameter and growth; non-gadolinium MRI for the rest of the aorta (class 1); treat hypertension (class 1). Deliver where emergency aortic surgery is available: vaginal below 4.0 cm (class 1); cesarean may be considered at 4.0–4.5 cm (class 2b) and is reasonable at 4.5 cm or larger (class 2a). Most dissections occur in the third trimester or up to 12 weeks postpartum.',
              [ 'mylkAccPregnancy' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds, symptoms, and relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer for prophylactic root and ascending replacement. No MYLK-specific threshold. ESC 2024 considers surgery at 45 mm or lower with risk factors for ACTA2 (class IIa) and draws the same schedule for other smooth muscle genes; applying it to MYLK is an inference.',
              [ 'mylkAccHtad', 'mylkEsc' ]
            ],
            [
              'Family dissection with no or minimal dilation, growth of 0.3 cm per year or more, or significant valve disease requiring surgery',
              'Ask the aortic team to set an individual threshold below 4.5 cm, using relatives’ diameters at dissection.',
              [ 'mylkAccFamily', 'mylkAccHtad' ]
            ],
            [
              'Arch or descending aneurysm',
              'Refer for a repair decision; descending repair may be considered below 5.5 cm (class 2b).',
              [ 'mylkAccSurveillance' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this at the first visit. It can present as limb or bowel ischemia, fainting, or stroke. Untreated mortality can reach 1–2% per hour.',
              [ 'mylkAccDissection', 'mylkWallace' ]
            ],
            [
              'Clinical genetics',
              'Offer familial variant testing to first-degree relatives of any age (class 1); carriers start echocardiography. Each child has a 50% chance of inheriting it. Penetrance is incomplete and onset late; a normal aorta does not exclude carriage.',
              [ 'mylkAccFamily', 'mylkEsc', 'mylkWallace' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate imaging and drug safety here; refer early for aortic care.',
      summary: 'Diameter alone underestimates MYLK risk.',
      steps: [
        {
          title: 'Schedule whole-aorta imaging',
          decision: 'Record root, ascending, arch, and descending diameters in cm.',
          actions: [
            [
              'At result',
              'Echocardiogram of the root and ascending aorta with valve assessment, plus CT or MRI of the whole aorta.',
              [ 'mylkAccHtad', 'mylkEsc' ]
            ],
            [
              'Aorta normal or stable',
              'Echocardiogram every year (ACC/AHA; ESC, for ACTA2 and applied to smooth muscle genes); ACC/AHA allows less often when the aorta is normal, by variant, age, and family history.',
              [ 'mylkAccHtad', 'mylkEsc' ]
            ],
            [
              'Every 3–5 years',
              'CT or MRI of the aorta (ESC, for ACTA2 and applied to smooth muscle genes).',
              [ 'mylkEsc' ]
            ],
            [
              'New dilation of any segment',
              'Repeat imaging in 6–12 months, then every 6–24 months by size (class 2a). Image a dilated arch or descending aorta at every visit.',
              [ 'mylkAccSurveillance', 'mylkAccHtad' ]
            ],
            [
              'Every study',
              'Image both root and ascending aorta; the root can enlarge after ascending repair.',
              [ 'mylkWallace' ]
            ]
          ]
        },
        {
          title: 'Remove avoidable aortic stressors',
          decision: 'Record the drug cautions where every prescriber sees them.',
          actions: [
            [
              'Blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); a beta-blocker first (class 2a), an ARB as add-on (class 2a).',
              [ 'mylkAccLifestyle' ]
            ],
            [
              'Any antibiotic prescription',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Evidence is observational, conflicting, and untested in MYLK carriers.',
              [ 'mylkEscMedical', 'mylkLevofloxacin' ]
            ],
            [
              'Exercise counseling',
              'Encourage 30–60 minutes of mild to moderate aerobic activity on at least 3–4 days a week once blood pressure is controlled (class 2a). Avoid intense isometric exercise, heavy lifting or straining with breath-holding, burst exertion, and collision sports (class 1).',
              [ 'mylkAccLifestyle' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'mylkAccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for variant, drug, and surgery',
          decision: 'Specialists confirm the variant, choose the drug, and time surgery; we track their plan.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and record null (nonsense, frameshift, deletion) or missense; missense carriers had events about 10 years earlier. Genetic counseling and gene-informed management (class 1). A variant of uncertain significance does not start this plan; kinase assays do not reliably classify missense variants.',
              [ 'mylkAccFamily', 'mylkRenard', 'mylkWallace' ]
            ],
            [
              'Cardiology with aortic expertise',
              'Agree imaging and drug therapy at an HTAD center (ESC class I). ACC/AHA describes beta-blocker therapy to lessen aortic stress without a graded recommendation; the largest MYLK series suggests a beta-blocker even without hypertension. No drug has been tested in MYLK carriers. We continue the drug and check heart rate, blood pressure, and adherence.',
              [ 'mylkAccHtad', 'mylkWallace', 'mylkEsc' ]
            ],
            [
              'Aortic surgery, at baseline in adults',
              'Introduce the aortic team early. Type A dissection occurs with little prior enlargement (median ascending diameter 4.25 cm), so diameter rules miss the risk. Repair root and ascending aorta together, even if one is not enlarged. In families with dissection at small diameters, the aortic team may discuss earlier prophylactic repair; one 60-carrier family series proposed considering age (40 years or older for null variants) and variant type. This is not a guideline recommendation.',
              [ 'mylkAccHtad', 'mylkWallace' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds, symptoms, and relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer for prophylactic root and ascending replacement. No MYLK-specific threshold. ESC 2024 considers surgery at 45 mm or lower with risk factors for ACTA2 (class IIa) and draws the same schedule for other smooth muscle genes; applying it to MYLK is an inference.',
              [ 'mylkAccHtad', 'mylkEsc' ]
            ],
            [
              'Family dissection with no or minimal dilation, growth of 0.3 cm per year or more, or significant valve disease requiring surgery',
              'Ask the aortic team to set an individual threshold below 4.5 cm, using relatives’ diameters at dissection.',
              [ 'mylkAccFamily', 'mylkAccHtad' ]
            ],
            [
              'Arch or descending aneurysm',
              'Refer for a repair decision; descending repair may be considered below 5.5 cm (class 2b).',
              [ 'mylkAccSurveillance' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this at the first visit. It can present as limb or bowel ischemia, fainting, or stroke. Untreated mortality can reach 1–2% per hour.',
              [ 'mylkAccDissection', 'mylkWallace' ]
            ],
            [
              'Clinical genetics',
              'Offer familial variant testing to first-degree relatives of any age (class 1); carriers start echocardiography. Each child has a 50% chance of inheriting it. Penetrance is incomplete and onset late; a normal aorta does not exclude carriage.',
              [ 'mylkAccFamily', 'mylkEsc', 'mylkWallace' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: {
    title: 'Other MYLK-related care',
    items: [
      {
        name: 'Type B dissection and endovascular repair',
        text: 'Manage any type B dissection at a tertiary aortic center; every one in the largest series had a life-threatening complication.',
        sources: [ 'mylkWallace' ]
      }
    ]
  },
  closingNote: 'After repair or dissection, imaging of the remaining aorta continues for life.',
  details: [
    {
      title: 'Severity',
      text: '87% of first events are dissections, usually type A in the fifth decade; 3 of 5 type A dissections in one family were fatal. Surveillance alone may not prevent dissection.',
      sources: [ 'mylkWallace' ]
    },
    {
      title: 'Association evidence',
      text: 'Strong for familial thoracic aortic aneurysm and dissection (ClinGen), resting on a handful of families. Not in ClinGen Actionability.',
      sources: [ 'mylkClinGen', 'mylkRenard', 'mylkActionability' ]
    },
    {
      title: 'Variant type',
      text: 'Nonsense, frameshift, deletion, or loss-of-function missense variants in the kinase and calmodulin-binding domains. One missense variant segregated over five generations (LOD 4.0) while barely reducing kinase activity.',
      sources: [ 'mylkRenard', 'mylkWallace' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy aortic plan. Homozygous loss-of-function variants cause recessive megacystis microcolon intestinal hypoperistalsis syndrome, a congenital bladder and gut smooth muscle failure presenting in infancy. The aortic plan does not apply; refer to clinical genetics.',
    sources: [ 'mylkHalim' ]
  },
  notes: [
    'The schedule, pregnancy, family, and activity guidance follow the 2022 ACC/AHA aortic disease guideline, read in its PMC copy with class and level recorded; its MYLK statements are narrative, and Table 13 gives no MYLK threshold. The 2024 ESC guideline, read in its publisher PDF, names only ACTA2 among smooth muscle genes and draws one schedule for "ACTA2/SMC genes"; applying it to MYLK is an inference.',
    'The GeneReviews HTAD overview was not read because NCBI Bookshelf showed a bot check. The 2022 Montalcino Aortic Consortium study was read as its abstract only. The age-based surgical idea comes from one series of 60 carriers.',
    'All figures come from families ascertained through an affected member and may overstate what a screening result in an unaffected adult predicts. Figures are cumulative or point estimates in the cited cohort, not remaining risk at the patient’s current age. Fluoroquinolone avoidance rests on general-population observational data and labeling.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'mylkAccHtad', 'mylkEsc', 'mylkWallace', 'mylkMac' ],
  sources: {
    mylkAccHtad: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pathogenic variants in ACTA2, PRKG1, MYH11, MYLK, and LOX',
      label: 'ACC/AHA 2022 · Section 6.1.2.6, Table 13',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Narrative recommendations without a class: baseline TTE (CT or MRI if the ascending aorta is not seen), yearly surveillance if stable, imaging of the arch and descending aorta if they dilate, and beta-blocker to lessen aortic stress. MYLK carriers present after age 40 years with type A dissection and little prior enlargement (median aortic diameter 4.25 cm). Table 13 gives no MYLK-specific surgical threshold; timing rests on diameter, age, family history, and risk factors.'
    },
    mylkAccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing, family screening, and nonsyndromic HTAD without a known gene',
      label: 'ACC/AHA 2022 · Sections 6.1.2.1, 6.1.2.1.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Genetic counseling and management informed by the specific gene and variant (1, B-NR); cascade testing of at-risk relatives, with aortic imaging for carriers (1, B-NR); a variant of uncertain significance should not guide management; record aortic diameters at dissection to inform relatives (1, C-EO). Table 9 lists family history of dissection below 5.0 cm, unexplained sudden death before age 50 years, and rapid growth as high-risk features.'
    },
    mylkAccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8, Table 34',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'For nonsyndromic HTAD: preconception genetic counseling, aortic imaging, and dissection-risk counseling (1, C-LD); treatment of hypertension (1, C-LD); beta-blocker in pregnancy and postpartum (1, C-EO); TTE each trimester and several weeks postpartum (1, C-LD); MRI without gadolinium (1, C-LD); surgery before pregnancy at 4.5 cm or more (1, C-EO), considered at 4.0–4.4 cm (2b, C-EO); Table 34 footnote on pregnancy dissection at small diameters with ACTA2 and MYLK; delivery mode by diameter (1 and 2a, C-EO; 2b at 4.0–4.5 cm in HTAD); ARBs and ACE inhibitors contraindicated in pregnancy.'
    },
    mylkAccLifestyle: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: blood pressure, smoking, and physical activity',
      label: 'ACC/AHA 2022 · Sections 6.4.1.1, 6.4.1.3, 10',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'In thoracic aneurysm: antihypertensive treatment at an average of 130/80 mm Hg or higher (1, B-NR), beta-blocker to reach targets (2a, C-LD), ARB as an adjunct (2a, C-EO); smoking cessation (1, C-LD). Avoid intense isometric exercise, burst exertion, and collision sports (1, C-EO); 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (2a, C-LD).'
    },
    mylkAccSurveillance: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: surveillance of thoracic aortic dilation and descending aneurysm repair',
      label: 'ACC/AHA 2022 · Sections 6.4.3.1, 6.5.3.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'With a dilated thoracic aorta, repeat imaging in 6–12 months, then every 6–24 months if stable (2a, C-LD). Descending aneurysm repair at 5.5 cm (1, B-NR), considered below 5.5 cm with rupture risk factors, which include HTAD (2b, B-NR).'
    },
    mylkAccDissection: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: presentation of acute aortic syndromes',
      label: 'ACC/AHA 2022 · Section 7.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Abrupt severe chest, back, or abdominal pain; Table 22 signs of branch malperfusion; mortality as high as 1–2% per hour without prompt treatment.'
    },
    mylkEsc: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: heritable thoracic aortic disease',
      label: 'ESC 2024 · Section 10, Tables 55, 56, 67, Figure 41',
      url: 'https://academic.oup.com/eurheartj/article/45/36/3538/7738955',
      type: 'European professional guideline',
      note: 'Read in the publisher PDF. Individualized medical management with shared decision-making (I, C) at a center experienced in HTAD (I, C); cascade testing irrespective of age (I, C); management guided by gene and variant (IIa, B); preconception genetic counseling for couples with HTAD (I, C). For ACTA2: yearly TTE (I, C), CT or MRI every 3–5 years (I, C), surgery considered at 45 mm or lower with risk factors (IIa, C). Figure 41 applies the same schedule to "ACTA2/SMC genes" without naming MYH11, MYLK, or PRKG1.'
    },
    mylkEscMedical: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: medical treatment of aortic aneurysm',
      label: 'ESC 2024 · Recommendation Table 37',
      url: 'https://academic.oup.com/eurheartj/article/45/36/3538/7738955',
      type: 'European professional guideline',
      note: 'Fluoroquinolones are generally discouraged in aortic aneurysm and may be considered with a compelling indication and no reasonable alternative (IIb, B); the text notes conflicting observational evidence. Section 9.2.4 text: cautious use should not be discouraged when there is a clinical indication; do not withhold it in aortic disease when clinically necessary.'
    },
    mylkLevofloxacin: {
      title: 'Levofloxacin prescribing information: aortic aneurysm and dissection',
      label: 'FDA label · Levofloxacin section 5.9',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b8defac4-9deb-433b-928e-0ef4ee0123a2',
      type: 'US drug labeling',
      note: 'More aneurysm and dissection within 2 months of fluoroquinolone use in epidemiologic studies; in patients at greater risk of aneurysm, reserve for when no alternative antibacterial exists.'
    },
    mylkClinGen: {
      title: 'MYLK gene curation summary',
      label: 'ClinGen · MYLK',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:7590',
      type: 'Curated gene resource',
      note: 'Strong gene-disease validity for familial thoracic aortic aneurysm and aortic dissection, autosomal dominant (HTAD expert panel, December 18, 2016).'
    },
    mylkRenard: {
      title: 'Clinical validity of genes for heritable thoracic aortic aneurysm and dissection',
      label: 'Renard et al. · J Am Coll Cardiol 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6378369/',
      type: 'ClinGen expert curation',
      note: 'Full text read. ClinGen HTAD working group classification of 53 genes; ACTA2, MYH11, and MYLK in the definitive and strong group (MYLK moved from moderate to strong on expert review), PRKG1 strong; Table 2 gives the pathogenic variant type for each gene.'
    },
    mylkActionability: {
      title: 'Familial thoracic aortic aneurysms and dissections: adult actionability report',
      label: 'ClinGen Actionability · AC134',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC134',
      type: 'Curated actionability report',
      note: 'ClinGen Actionability report AC134 (familial thoracic aortic aneurysms and dissections, adult), read in its structured form. Its gene-level penetrance figures are taken from the GeneReviews HTAD overview (2016 update), so they are secondhand here.'
    },
    mylkMac: {
      title: 'Comparative risks of initial aortic events associated with genetic thoracic aortic disease',
      label: 'Regalado et al. · J Am Coll Cardiol 2022',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36007983/',
      type: 'International consortium cohort',
      note: 'Abstract read; the full text and figures were behind bot checks and were not read. 1,028 probands and relatives with variants in 7 HTAD genes (Montalcino Aortic Consortium). Aortic event risk differed among ACTA2, MYLK, and PRKG1; type A dissection exceeded elective surgery for all three; type B dissection was more frequent with ACTA2 and PRKG1; specific ACTA2 variants carried childhood-onset risk.'
    },
    mylkWallace: {
      title: 'MYLK pathogenic variants aortic disease presentation, pregnancy risk, and characterization of pathogenic missense variants',
      label: 'Wallace et al. · Genet Med 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6400320/',
      type: 'Multicenter family series',
      note: 'Full text read. 60 carriers in 7 families: event frequency and type, cumulative risk 89% by age 84 years, diameters at dissection, sex and variant-type comparisons, 48 pregnancies, type B complications, and a proposed age-based approach to surgery with beta-blocker therapy even without hypertension.'
    },
    mylkHalim: {
      title: 'Loss-of-function variants in MYLK cause recessive megacystis microcolon intestinal hypoperistalsis syndrome',
      label: 'Halim et al. · Am J Hum Genet 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5501771/',
      type: 'Family reports',
      note: 'Abstract read. Homozygous MYLK variants in 3 affected children from 2 consanguineous families with megacystis microcolon intestinal hypoperistalsis syndrome.'
    }
  }
};
