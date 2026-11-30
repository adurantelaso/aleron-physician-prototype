// PRKG1 record for the Aleron 163-gene reference. Heterozygous page for p.Arg177Gln. Generated from shared HTAD guideline text so the four smooth muscle gene records stay consistent.
export default {
  symbol: 'PRKG1',
  meta: {
    full: 'Protein kinase cGMP-dependent 1',
    sub: 'Heritable thoracic aortic disease',
    tags: 'Aorta Aortic dissection aneurysm HTAD FTAAD Smooth muscle Arg177Gln'
  },
  genotype: 'Heterozygous p.Arg177Gln',
  summary: 'PRKG1 p.Arg177Gln causes thoracic aortic disease with type A and type B dissections from the late teens, often before the aorta enlarges. It accounts for under 1% of nonsyndromic HTAD; other PRKG1 variants are not established causes.',
  table: {
    caption: 'Aortic risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'cum', label: 'Cumulative risk by stated age (%)' },
      { key: 'freq', label: 'Frequency in carrier series (%)' },
      { key: 'age', label: 'Mean age at event (years)' }
    ],
    rows: [
      {
        id: 'aortic-event',
        name: 'First aortic dissection or elective aortic surgery',
        women: { cum: '86% by 65 years', freq: 'Not established', age: 'Not established' },
        men: { cum: '86% by 65 years', freq: 'Not established', age: 'Not established' }
      },
      {
        id: 'dissection',
        name: 'Aortic dissection, type A or B',
        women: { cum: 'Not established', freq: '61%', age: '31' },
        men: { cum: 'Not established', freq: '61%', age: '31' }
      },
      {
        id: 'type-a',
        name: 'Type A aortic dissection',
        women: { cum: 'Not established', freq: '35%', age: 'Not established' },
        men: { cum: 'Not established', freq: '35%', age: 'Not established' }
      },
      {
        id: 'type-b',
        name: 'Type B aortic dissection',
        women: { cum: 'Not established', freq: '19%', age: 'Not established' },
        men: { cum: 'Not established', freq: '19%', age: 'Not established' }
      },
      {
        id: 'root',
        name: 'Aortic root enlargement without dissection',
        women: { cum: 'Not established', freq: '35%', age: '43' },
        men: { cum: 'Not established', freq: '35%', age: '39' }
      }
    ],
    note: 'Cumulative risk: 2022 consortium estimate (95% CI 69–96%) as cited by a 2026 case series, in families found through dissections; see Evidence for an older, separate estimate. Frequencies: 31 carriers and affected relatives in 4 families, including 5 obligate carriers and 6 untested relatives at 50% risk. Cumulative risk and frequencies pool both sexes; mean ages are by sex. Equally penetrant by sex.'
  },
  riskDetails: {
    notes: [
      'Families ascertained through dissections; every carrier over 18 years had aortic disease. No noncarrier comparison.',
      'Counts and estimates pool both sexes unless a row gives a figure for women or for men.'
    ],
    sections: [
      {
        title: 'Aortic dissection or aneurysm repair',
        rows: [
          {
            label: 'Women',
            text: '86% (95% CI 69–96%; sexes pooled) by age 65 years for a first aortic dissection or elective aortic surgery (Regalado 2022 consortium study, as cited by Askari 2026). A separate, older estimate from the same dissection-ascertained families gives 86% (95% CI 70–95%) by age 55 years (GeneReviews 2016, as cited by ClinGen); these are two estimates, not two horizons of one. In a 1,028-carrier study of 7 HTAD genes, type A dissection outnumbered elective surgery and type B was more frequent than with most genes.'
          },
          {
            label: 'Men',
            text: '86% (95% CI 69–96%; sexes pooled) by age 65 years for a first aortic dissection or elective aortic surgery (Regalado 2022 consortium study, as cited by Askari 2026). A separate, older estimate from the same dissection-ascertained families gives 86% (95% CI 70–95%) by age 55 years (GeneReviews 2016, as cited by ClinGen); these are two estimates, not two horizons of one. In a 1,028-carrier study of 7 HTAD genes, type A dissection outnumbered elective surgery and type B was more frequent than with most genes.'
          }
        ],
        sources: [ 'prkg1Actionability', 'prkg1Askari', 'prkg1Mac' ]
      },
      {
        title: 'Aortic dissection, type A or B',
        rows: [
          {
            label: 'Women',
            text: '19 of 31 (61%; sexes pooled; the paper’s 63% is of the 30 with an aortic diagnosis), mean age 31 years (range 17–51 years): type A 11, type B 6, unspecified 2. 6 of the 31 were untested relatives at 50% risk. 5 of 19 had diagnosed hypertension; 10 had incomplete records. Mean age at dissection in women 31 years, the same as in men, and younger than the mean age at which women with root dilation were diagnosed (43 years; p = 0.009).'
          },
          {
            label: 'Men',
            text: '19 of 31 (61%; sexes pooled; the paper’s 63% is of the 30 with an aortic diagnosis), mean age 31 years (range 17–51 years): type A 11, type B 6, unspecified 2. 6 of the 31 were untested relatives at 50% risk. 5 of 19 had diagnosed hypertension; 10 had incomplete records. Mean age at dissection in men 31 years, the same as in women, against 39 years at diagnosis of root dilation in men (p = 0.18).'
          }
        ],
        sources: [ 'prkg1Guo2013', 'prkg1Actionability' ]
      },
      {
        title: 'Type A aortic dissection',
        rows: [
          {
            label: 'Women',
            text: '11 of 31 (35%; sexes pooled). Diameters at dissection: 3.7 cm root and 4.3 cm ascending, 3.9 cm, 3.4 cm; one at a 5.7 cm root. One later family had fatal type A dissections at 18, 23, 35, and 43 years, one 3 months after switching from a beta-blocker to an ARB. The authors consider beta-blocker withdrawal a plausible trigger; in Marfan trials ARBs were as effective as beta-blockers without more dissections, and HTAD guidelines accept either agent or both.'
          },
          {
            label: 'Men',
            text: '11 of 31 (35%; sexes pooled). Diameters at dissection: 3.7 cm root and 4.3 cm ascending, 3.9 cm, 3.4 cm; one at a 5.7 cm root. One later family had fatal type A dissections at 18, 23, 35, and 43 years, one 3 months after switching from a beta-blocker to an ARB. The authors consider beta-blocker withdrawal a plausible trigger; in Marfan trials ARBs were as effective as beta-blockers without more dissections, and HTAD guidelines accept either agent or both.'
          }
        ],
        sources: [ 'prkg1Guo2013', 'prkg1Askari' ]
      },
      {
        title: 'Type B aortic dissection',
        rows: [
          {
            label: 'Women',
            text: '6 of 31 (19%; sexes pooled). Later series, 29 carriers in 6 families: 12 (41%), median age 31 years (range 16–58 years), descending diameter 4.1 cm (range 3.8–5.0 cm). 7 of 12 (58%) needed repair for aneurysmal degeneration at a median 2 years, 3 (25%) later had type A dissection, and 4 died of aortic causes at a median age of 24 years.'
          },
          {
            label: 'Men',
            text: '6 of 31 (19%; sexes pooled). Later series, 29 carriers in 6 families: 12 (41%), median age 31 years (range 16–58 years), descending diameter 4.1 cm (range 3.8–5.0 cm). 7 of 12 (58%) needed repair for aneurysmal degeneration at a median 2 years, 3 (25%) later had type A dissection, and 4 died of aortic causes at a median age of 24 years.'
          }
        ],
        sources: [ 'prkg1Guo2013', 'prkg1Shalhub' ]
      },
      {
        title: 'Aortic root enlargement without dissection',
        rows: [
          {
            label: 'Women',
            text: '11 of 31 (35%; sexes pooled; the paper’s 37% is of 30), largest 5.7 cm; 1 further relative died suddenly of unknown cause; mean age at dilation in women 43 years. Descending, abdominal, and other arterial enlargement also occur.'
          },
          {
            label: 'Men',
            text: '11 of 31 (35%; sexes pooled; the paper’s 37% is of 30), largest 5.7 cm; 1 further relative died suddenly of unknown cause; mean age at dilation in men 39 years. Descending, abdominal, and other arterial enlargement also occur.'
          }
        ],
        sources: [ 'prkg1Guo2013' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run aortic imaging and drug safety here; refer early, plan pregnancy.',
      summary: 'Aortic cardiology, surgery, and genetics at diagnosis.',
      steps: [
        {
          title: 'Confirm the variant',
          decision: 'Only p.Arg177Gln is a confirmed cause of aortic disease.',
          actions: [
            [
              'At result',
              'Check the report names p.Arg177Gln (c.530G>A, PKG-1 alpha); on NM_006258.3 it may read p.Arg192Gln, so confirm with genetics. Other PRKG1 variants count only if shown to raise PKG-1 activity; refer them to clinical genetics first.',
              [ 'prkg1Guo2013', 'prkg1Renard', 'prkg1Askari' ]
            ]
          ]
        },
        {
          title: 'Schedule whole-aorta imaging',
          decision: 'Record root, ascending, arch, and descending diameters in cm.',
          actions: [
            [
              'At result',
              'Transthoracic echocardiogram of the root and ascending aorta with valve assessment, plus CT or MRI of the whole aorta.',
              [ 'prkg1AccHtad', 'prkg1Esc' ]
            ],
            [
              'Aorta normal or stable',
              'Echocardiogram every year. ACC/AHA allows less often when normal, by variant, age, and family history.',
              [ 'prkg1AccHtad', 'prkg1Esc' ]
            ],
            [ 'Every 3–5 years', 'CT or MRI of the aorta.', [ 'prkg1Esc' ] ],
            [
              'New dilation of any segment',
              'Repeat imaging in 6–12 months, then every 6–24 months by size (class 2a). Image a dilated arch or descending aorta at every visit.',
              [ 'prkg1AccSurveillance', 'prkg1AccHtad' ]
            ],
            [
              'Every scan',
              'Include the descending and abdominal aorta; about a third of dissections are type B, often at normal diameters.',
              [ 'prkg1Shalhub', 'prkg1Askari' ]
            ]
          ]
        },
        {
          title: 'Remove avoidable aortic stressors',
          decision: 'Flag drug cautions where every prescriber sees them.',
          actions: [
            [
              'Blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); beta-blocker first (class 2a), ARB as add-on (class 2a).',
              [ 'prkg1AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Evidence is observational and conflicting.',
              [ 'prkg1EscMedical', 'prkg1Levofloxacin' ]
            ],
            [
              'Exercise',
              'Once blood pressure is controlled, 30–60 minutes of mild to moderate aerobic activity on 3–4 or more days a week (class 2a). No intense isometric exercise, heavy straining with breath-holding, burst exertion, or collision sports (class 1).',
              [ 'prkg1AccLifestyle' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'prkg1AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for drugs and surgical planning',
          decision: 'Specialists set an individual surgical threshold, often below the guideline figure; track it here.',
          actions: [
            [
              'Clinical genetics',
              'Counseling and gene-informed management (class 1), including the family’s ages and diameters at dissection.',
              [ 'prkg1AccFamily', 'prkg1Esc' ]
            ],
            [
              'Aortic cardiology',
              'Agree imaging and start a beta-blocker, even with normal blood pressure (case series; untested in carriers). ESC: individualized treatment at an HTAD center (class I). Continue it here, check heart rate, blood pressure, and adherence. Do not stop a beta-blocker abruptly, including when switching to an ARB; one carrier died of type A dissection 3 months after such a switch.',
              [ 'prkg1AccHtad', 'prkg1Askari', 'prkg1Shalhub', 'prkg1Esc' ]
            ],
            [
              'Aortic surgery, at diagnosis',
              'Introduce the aortic team. Dissections occur from age 17 years at normal diameters; one expert group considers elective repair of a normal proximal aorta before age 18 years in some families (case-series opinion).',
              [ 'prkg1Askari', 'prkg1Guo2013' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask at every visit; refer before conception.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for genetic counseling (50% transmission), preconception aortic imaging, and dissection-risk counseling with cardiology and maternal-fetal medicine (ACC/AHA class 1). ESC 2025: pre-pregnancy counselling and care by a Pregnancy Heart Team, as heritable thoracic aortic disease is mWHO 2.0 class II–III or higher at any aortic diameter.',
              [ 'prkg1AccPregnancy', 'prkg1Esc', 'prkg1EscPregnancy', 'prkg1EscAortaCases' ]
            ],
            [
              'Counseling',
              'In four PRKG1 families, 2 women dissected in the third trimester or postpartum; in another, a 27-year-old died of peripartum type A dissection. No pregnancy denominator is published.',
              [ 'prkg1Guo2013', 'prkg1Askari' ]
            ],
            [
              'Root or ascending 4.5 cm or larger',
              'Aortic surgery before pregnancy (class 1).',
              [ 'prkg1AccPregnancy' ]
            ],
            [
              'Root or ascending 4.0–4.4 cm',
              'Surgery before pregnancy may be considered (class 2b), by molecular diagnosis, family history, and growth rate; smaller thresholds may be reasonable in nonsyndromic HTAD. The PRKG1 threshold of 4.2 cm (4.0 cm with a risk feature; class 2b) still applies: at 4.2–4.4 cm, refer for surgery before conception.',
              [ 'prkg1AccPregnancy', 'prkg1AccHtad' ]
            ],
            [
              'Taking an ARB or ACE inhibitor',
              'Switch to a beta-blocker before conception; ARBs and ACE inhibitors are contraindicated in pregnancy (ACC/AHA; ESC 2025). Continue the beta-blocker through pregnancy and postpartum unless contraindicated (ACC/AHA class 1).',
              [ 'prkg1AccPregnancy', 'prkg1EscPregnancy' ]
            ],
            [
              'Pregnant',
              'Echocardiogram each trimester and several weeks postpartum (class 1), more often by diameter and growth; MRI without gadolinium for the rest of the aorta (class 1); treat hypertension (class 1). Deliver where emergency aortic surgery is available: vaginal below 4.0 cm (class 1); cesarean reasonable at 4.5 cm or larger (class 2a), considered at 4.0–4.5 cm (class 2b). Most dissections occur in the third trimester or up to 12 weeks postpartum.',
              [ 'prkg1AccPregnancy' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Root or ascending aorta 4.2 cm or larger',
              'Refer for prophylactic root and ascending replacement (class 2b). ESC has no PRKG1 threshold.',
              [ 'prkg1AccHtad', 'prkg1Esc' ]
            ],
            [
              'Root or ascending 4.0 cm or larger with a risk feature',
              'Refer now (class 2b) for family type A dissection at little or no enlargement, growth of 0.3 cm per year or more, valve surgery, or patient request. Type A dissections in PRKG1 families occurred at 3.4–4.3 cm.',
              [ 'prkg1AccHtad', 'prkg1Guo2013', 'prkg1Askari' ]
            ],
            [
              'Arch or descending aneurysm',
              'Refer for a repair decision; descending repair may be considered below 5.5 cm (class 2b).',
              [ 'prkg1AccSurveillance' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this at the first visit. May present as limb or bowel ischemia, fainting, or stroke. Untreated mortality up to 1–2% per hour.',
              [ 'prkg1AccDissection', 'prkg1Shalhub' ]
            ],
            [
              'First-degree relatives',
              'Test promptly at any age (class 1); dissections occur in the late teens. Each child has a 50% chance of inheriting it. Carriers start with an echocardiogram.',
              [ 'prkg1AccFamily', 'prkg1Esc', 'prkg1Shalhub', 'prkg1Askari' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run aortic imaging and drug safety here; refer early.',
      summary: 'Aortic cardiology, surgery, and genetics at diagnosis.',
      steps: [
        {
          title: 'Confirm the variant',
          decision: 'Only p.Arg177Gln is a confirmed cause of aortic disease.',
          actions: [
            [
              'At result',
              'Check the report names p.Arg177Gln (c.530G>A, PKG-1 alpha); on NM_006258.3 it may read p.Arg192Gln, so confirm with genetics. Other PRKG1 variants count only if shown to raise PKG-1 activity; refer them to clinical genetics first.',
              [ 'prkg1Guo2013', 'prkg1Renard', 'prkg1Askari' ]
            ]
          ]
        },
        {
          title: 'Schedule whole-aorta imaging',
          decision: 'Record root, ascending, arch, and descending diameters in cm.',
          actions: [
            [
              'At result',
              'Transthoracic echocardiogram of the root and ascending aorta with valve assessment, plus CT or MRI of the whole aorta.',
              [ 'prkg1AccHtad', 'prkg1Esc' ]
            ],
            [
              'Aorta normal or stable',
              'Echocardiogram every year. ACC/AHA allows less often when normal, by variant, age, and family history.',
              [ 'prkg1AccHtad', 'prkg1Esc' ]
            ],
            [ 'Every 3–5 years', 'CT or MRI of the aorta.', [ 'prkg1Esc' ] ],
            [
              'New dilation of any segment',
              'Repeat imaging in 6–12 months, then every 6–24 months by size (class 2a). Image a dilated arch or descending aorta at every visit.',
              [ 'prkg1AccSurveillance', 'prkg1AccHtad' ]
            ],
            [
              'Every scan',
              'Include the descending and abdominal aorta; about a third of dissections are type B, often at normal diameters.',
              [ 'prkg1Shalhub', 'prkg1Askari' ]
            ]
          ]
        },
        {
          title: 'Remove avoidable aortic stressors',
          decision: 'Flag drug cautions where every prescriber sees them.',
          actions: [
            [
              'Blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); beta-blocker first (class 2a), ARB as add-on (class 2a).',
              [ 'prkg1AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Evidence is observational and conflicting.',
              [ 'prkg1EscMedical', 'prkg1Levofloxacin' ]
            ],
            [
              'Exercise',
              'Once blood pressure is controlled, 30–60 minutes of mild to moderate aerobic activity on 3–4 or more days a week (class 2a). No intense isometric exercise, heavy straining with breath-holding, burst exertion, or collision sports (class 1).',
              [ 'prkg1AccLifestyle' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'prkg1AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for drugs and surgical planning',
          decision: 'Specialists set an individual surgical threshold, often below the guideline figure; track it here.',
          actions: [
            [
              'Clinical genetics',
              'Counseling and gene-informed management (class 1), including the family’s ages and diameters at dissection.',
              [ 'prkg1AccFamily', 'prkg1Esc' ]
            ],
            [
              'Aortic cardiology',
              'Agree imaging and start a beta-blocker, even with normal blood pressure (case series; untested in carriers). ESC: individualized treatment at an HTAD center (class I). Continue it here, check heart rate, blood pressure, and adherence. Do not stop a beta-blocker abruptly, including when switching to an ARB; one carrier died of type A dissection 3 months after such a switch.',
              [ 'prkg1AccHtad', 'prkg1Askari', 'prkg1Shalhub', 'prkg1Esc' ]
            ],
            [
              'Aortic surgery, at diagnosis',
              'Introduce the aortic team. Dissections occur from age 17 years at normal diameters; one expert group considers elective repair of a normal proximal aorta before age 18 years in some families (case-series opinion).',
              [ 'prkg1Askari', 'prkg1Guo2013' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer when the trigger occurs, not at the next visit.',
          actions: [
            [
              'Root or ascending aorta 4.2 cm or larger',
              'Refer for prophylactic root and ascending replacement (class 2b). ESC has no PRKG1 threshold.',
              [ 'prkg1AccHtad', 'prkg1Esc' ]
            ],
            [
              'Root or ascending 4.0 cm or larger with a risk feature',
              'Refer now (class 2b) for family type A dissection at little or no enlargement, growth of 0.3 cm per year or more, valve surgery, or patient request. Type A dissections in PRKG1 families occurred at 3.4–4.3 cm.',
              [ 'prkg1AccHtad', 'prkg1Guo2013', 'prkg1Askari' ]
            ],
            [
              'Arch or descending aneurysm',
              'Refer for a repair decision; descending repair may be considered below 5.5 cm (class 2b).',
              [ 'prkg1AccSurveillance' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this at the first visit. May present as limb or bowel ischemia, fainting, or stroke. Untreated mortality up to 1–2% per hour.',
              [ 'prkg1AccDissection', 'prkg1Shalhub' ]
            ],
            [
              'First-degree relatives',
              'Test promptly at any age (class 1); dissections occur in the late teens. Each child has a 50% chance of inheriting it. Carriers start with an echocardiogram.',
              [ 'prkg1AccFamily', 'prkg1Esc', 'prkg1Shalhub', 'prkg1Askari' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Coronary aneurysm, spontaneous coronary dissection, and branch artery dissection are reported without a screening schedule; review branch vessels on aortic CT or MRI and evaluate symptoms promptly.',
    sources: [ 'prkg1Guo2013', 'prkg1Askari' ]
  },
  otherGuidance: null,
  closingNote: 'After repair or dissection, image the remaining aorta for life on the aortic team’s schedule. After type B dissection, 7 of 12 in one series needed repair at a median of 2 years and 3 of 12 later had type A dissection; image the whole aorta and keep blood pressure tightly controlled.',
  details: [
    {
      title: 'Severity',
      text: 'Dissection is often the first sign of disease.',
      sources: [ 'prkg1Guo2013', 'prkg1Shalhub' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: strong for familial thoracic aortic aneurysm and dissection (2016), with segregation in four families (combined LOD 7.88) and a gain-of-function mechanism. p.Arg177Gln activates the kinase without cGMP, reducing smooth muscle contraction.',
      sources: [ 'prkg1ClinGen', 'prkg1Renard', 'prkg1Guo2013', 'prkg1Actionability' ]
    },
    {
      title: 'Treatment if the aorta enlarges or dissects',
      text: 'Root, ascending, and proximal arch replacement by an experienced aortic team; the tissue is thin. Distal dissection can occur years after proximal repair.',
      sources: [ 'prkg1Askari' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. No biallelic carrier or recessive PRKG1 condition is described. Refer to clinical genetics and an aortic center.',
    sources: [ 'prkg1Guo2013', 'prkg1Renard' ]
  },
  notes: [
    'The schedule, surgical thresholds, pregnancy, family, and activity guidance follow the 2022 ACC/AHA aortic disease guideline, read in its PMC copy with class and level recorded; its PRKG1 imaging and drug statements are narrative. The 2024 ESC guideline, read in its publisher PDF, has no PRKG1-specific recommendation; applying its "ACTA2/SMC genes" schedule to PRKG1 is an inference.',
    'The GeneReviews HTAD overview was not read because NCBI Bookshelf showed a bot check, and the 2022 Montalcino Aortic Consortium study was read as its abstract only; the table shows the consortium estimate (86% by age 65 years) as cited by Askari 2026, and the GeneReviews 86% by age 55 years (via ClinGen AC134) is shown in Evidence as a separate older estimate; neither primary table was read, and the PRKG1 carrier count in the consortium study is not known here. Beta-blocker use without hypertension and very early surgery come from case series.',
    'All figures come from a few families ascertained through dissections and may overstate what a screening result predicts. Figures are cumulative or point estimates in the cited cohorts, not remaining risk at the patient’s current age. Fluoroquinolone avoidance rests on general-population observational data and labeling.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'prkg1AccHtad', 'prkg1Esc', 'prkg1Actionability', 'prkg1Mac' ],
  sources: {
    prkg1AccHtad: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pathogenic variants in ACTA2, PRKG1, MYH11, MYLK, and LOX',
      label: 'ACC/AHA 2022 · Section 6.1.2.6, Table 13',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Narrative recommendations without a class: baseline TTE (CT or MRI if the ascending aorta is not seen), yearly surveillance if stable, imaging of the arch and descending aorta if they dilate, and beta-blocker to lessen aortic stress. PRKG1-related HTAD can present in the late teens with type A or B dissection without prior enlargement. Table 13 for PRKG1: surgery at 4.2 cm or more without risk factors (2b, C-LD) and 4.0 cm or more with risk factors (2b, C-EO).'
    },
    prkg1AccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing, family screening, and nonsyndromic HTAD without a known gene',
      label: 'ACC/AHA 2022 · Sections 6.1.2.1, 6.1.2.1.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Genetic counseling and management informed by the specific gene and variant (1, B-NR); cascade testing of at-risk relatives, with aortic imaging for carriers (1, B-NR); a variant of uncertain significance should not guide management; record aortic diameters at dissection to inform relatives (1, C-EO). Table 9 lists family history of dissection below 5.0 cm, unexplained sudden death before age 50 years, and rapid growth as high-risk features.'
    },
    prkg1AccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8, Table 34',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'For nonsyndromic HTAD: preconception genetic counseling, aortic imaging, and dissection-risk counseling (1, C-LD); treatment of hypertension (1, C-LD); beta-blocker in pregnancy and postpartum (1, C-EO); TTE each trimester and several weeks postpartum (1, C-LD); MRI without gadolinium (1, C-LD); surgery before pregnancy at 4.5 cm or more (1, C-EO), considered at 4.0–4.4 cm (2b, C-EO); Table 34 footnote on pregnancy dissection at small diameters with ACTA2 and MYLK; delivery mode by diameter (1 and 2a, C-EO; 2b at 4.0–4.5 cm in HTAD); ARBs and ACE inhibitors contraindicated in pregnancy.'
    },
    prkg1AccLifestyle: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: blood pressure, smoking, and physical activity',
      label: 'ACC/AHA 2022 · Sections 6.4.1.1, 6.4.1.3, 10',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'In thoracic aneurysm: antihypertensive treatment at an average of 130/80 mm Hg or higher (1, B-NR), beta-blocker to reach targets (2a, C-LD), ARB as an adjunct (2a, C-EO); smoking cessation (1, C-LD). Avoid intense isometric exercise, burst exertion, and collision sports (1, C-EO); 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (2a, C-LD).'
    },
    prkg1AccSurveillance: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: surveillance of thoracic aortic dilation and descending aneurysm repair',
      label: 'ACC/AHA 2022 · Sections 6.4.3.1, 6.5.3.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'With a dilated thoracic aorta, repeat imaging in 6–12 months, then every 6–24 months if stable (2a, C-LD). Descending aneurysm repair at 5.5 cm (1, B-NR), considered below 5.5 cm with rupture risk factors, which include HTAD (2b, B-NR).'
    },
    prkg1AccDissection: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: presentation of acute aortic syndromes',
      label: 'ACC/AHA 2022 · Section 7.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Abrupt severe chest, back, or abdominal pain; Table 22 signs of branch malperfusion; mortality as high as 1–2% per hour without prompt treatment.'
    },
    prkg1Esc: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: heritable thoracic aortic disease',
      label: 'ESC 2024 · Section 10, Tables 55, 56, 67, Figure 41',
      url: 'https://academic.oup.com/eurheartj/article/45/36/3538/7738955',
      type: 'European professional guideline',
      note: 'Read in the publisher PDF. Individualized medical management with shared decision-making (I, C) at a center experienced in HTAD (I, C); cascade testing irrespective of age (I, C); management guided by gene and variant (IIa, B); preconception genetic counseling for couples with HTAD (I, C). For ACTA2: yearly TTE (I, C), CT or MRI every 3–5 years (I, C), surgery considered at 45 mm or lower with risk factors (IIa, C). Figure 41 applies the same schedule to "ACTA2/SMC genes" without naming MYH11, MYLK, or PRKG1.'
    },
    prkg1EscMedical: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: medical treatment of aortic aneurysm',
      label: 'ESC 2024 · Recommendation Table 37',
      url: 'https://academic.oup.com/eurheartj/article/45/36/3538/7738955',
      type: 'European professional guideline',
      note: 'Fluoroquinolones are generally discouraged in aortic aneurysm and may be considered with a compelling indication and no reasonable alternative (IIb, B); the text notes conflicting observational evidence. Section 9.2.4 text: cautious use should not be discouraged when there is a clinical indication; do not withhold it in aortic disease when clinically necessary.'
    },
    prkg1Levofloxacin: {
      title: 'Levofloxacin prescribing information: aortic aneurysm and dissection',
      label: 'FDA label · Levofloxacin section 5.9',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b8defac4-9deb-433b-928e-0ef4ee0123a2',
      type: 'US drug labeling',
      note: 'More aneurysm and dissection within 2 months of fluoroquinolone use in epidemiologic studies; in patients at greater risk of aneurysm, reserve for when no alternative antibacterial exists.'
    },
    prkg1EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025. Publisher full text read at academic.oup.com; recommendation tables are images. Supports on this page: pre-pregnancy counselling and care by the Pregnancy Heart Team for mWHO 2.0 class II–III and above, with Marfan or other HTAD without aortic dilatation listed in Table 6; ACE inhibitors and ARBs contraindicated in pregnancy (section 5.2.7). It has no PRKG1-specific statement, and the aortic thresholds on this page rest on ACC/AHA 2022.'
    },
    prkg1EscAortaCases: {
      title: 'Navigating the aortopathy dilemma in pregnancy: case series insights from a cardiac surgical center',
      label: 'Fairley et al. · JACC Case Rep 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13080823/',
      type: 'Case series with guideline summary tables',
      note: 'Open access; read through Europe PMC. Table 1 lists the ESC 2025 mWHO 2.0 classes for aortopathies, with Marfan syndrome or other HTAD without aortic dilatation in class II–III; used for that class placement, which is a merged table cell in the publisher text. The text notes that ESC 2025 advises risk assessment and management of all women with known aortic disease through a Pregnancy Heart Team.'
    },
    prkg1ClinGen: {
      title: 'PRKG1 gene curation summary',
      label: 'ClinGen · PRKG1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:9414',
      type: 'Curated gene resource',
      note: 'Strong gene-disease validity for familial thoracic aortic aneurysm and aortic dissection, autosomal dominant (HTAD expert panel, December 22, 2016).'
    },
    prkg1Renard: {
      title: 'Clinical validity of genes for heritable thoracic aortic aneurysm and dissection',
      label: 'Renard et al. · J Am Coll Cardiol 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6378369/',
      type: 'ClinGen expert curation',
      note: 'Full text read. ClinGen HTAD working group classification of 53 genes; ACTA2, MYH11, and MYLK in the definitive and strong group (MYLK moved from moderate to strong on expert review), PRKG1 strong; Table 2 gives the pathogenic variant type for each gene.'
    },
    prkg1Actionability: {
      title: 'Familial thoracic aortic aneurysms and dissections: adult actionability report',
      label: 'ClinGen Actionability · AC134',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC134',
      type: 'Curated actionability report',
      note: 'ClinGen Actionability report AC134 (familial thoracic aortic aneurysms and dissections, adult), read in its structured form. Its gene-level penetrance figures are taken from the GeneReviews HTAD overview (2016 update), so they are secondhand here.'
    },
    prkg1Mac: {
      title: 'Comparative risks of initial aortic events associated with genetic thoracic aortic disease',
      label: 'Regalado et al. · J Am Coll Cardiol 2022',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36007983/',
      type: 'International consortium cohort',
      note: 'Abstract read; the full text and figures were behind bot checks and were not read. 1,028 probands and relatives with variants in 7 HTAD genes (Montalcino Aortic Consortium). Aortic event risk differed among ACTA2, MYLK, and PRKG1; type A dissection exceeded elective surgery for all three; type B dissection was more frequent with ACTA2 and PRKG1; specific ACTA2 variants carried childhood-onset risk.'
    },
    prkg1Guo2013: {
      title: 'Recurrent gain-of-function mutation in PRKG1 causes thoracic aortic aneurysms and acute aortic dissections',
      label: 'Guo et al. · Am J Hum Genet 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3738837/',
      type: 'Family linkage study',
      note: 'Full text read. p.Arg177Gln in 4 families (LOD 7.88); 31 carriers and affected relatives: 63% dissection at mean age 31 years, type A 11 and type B 6, 37% root enlargement; equal penetrance by sex; pregnancy-related dissections; coronary aneurysm and dissection; only gain-of-function variants considered causal.'
    },
    prkg1Shalhub: {
      title: 'The natural history of type B aortic dissection in patients with PRKG1 mutation c.530G>A (p.Arg177Gln)',
      label: 'Shalhub et al. · J Vasc Surg 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30871887/',
      type: 'Multicenter case series',
      note: 'Abstract read. 29 carriers in 6 families: type B dissection in 41%, median age 31 years, descending diameter 4.1 cm; later repair, type A dissection, and deaths; advice on testing relatives and blood pressure control.'
    },
    prkg1Askari: {
      title: 'PRKG1 pathogenic variants cause thoracic aortic dissection with minimal aortic dilation: insights from a multidisciplinary conference',
      label: 'Askari et al. · J Vasc Surg Cases Innov Tech 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12808876/',
      type: 'Case series',
      note: 'Full text read. Two families: dissections at 3.4–3.9 cm and in teenagers, a death after switching from a beta-blocker to an ARB, elective repair of a near-normal aorta at 16 years, branch artery dissection; secondhand 86% (95% CI 69–96%) by age 65 years from the 2022 consortium study; attributes the post-switch death plausibly to beta-blocker withdrawal, notes ARBs equal beta-blockers in Marfan trials and that HTAD guidelines accept either; advice on beta-blockers and lifelong surveillance.'
    }
  }
};
