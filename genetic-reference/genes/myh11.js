// MYH11 record for the Aleron 163-gene reference. Heterozygous page. Generated from shared HTAD guideline text so the four smooth muscle gene records stay consistent.
export default {
  symbol: 'MYH11',
  meta: {
    full: 'Myosin heavy chain 11',
    sub: 'Heritable thoracic aortic disease',
    tags: 'Aorta Aortic aneurysm dissection HTAD FTAAD Patent ductus arteriosus PDA Smooth muscle'
  },
  genotype: 'Heterozygous',
  summary: 'MYH11 causes nonsyndromic heritable thoracic aortic aneurysm and dissection, sometimes with patent ductus arteriosus; type A dissection can occur below 5.0 cm. It is rare (about 1% of familial cases), penetrance is incomplete, and risk data are very limited.',
  table: {
    caption: 'Aortic and congenital heart risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency in carrier series (%)' }, { key: 'cum', label: 'Cumulative risk (%)' } ],
    rows: [
      {
        id: 'dissection',
        name: 'Aortic dissection',
        women: { freq: 'Not established', cum: 'Not established' },
        men: { freq: 'Not established', cum: 'Not established' }
      },
      {
        id: 'repair',
        name: 'Prophylactic aortic aneurysm repair',
        women: { freq: 'Not established', cum: 'Not established' },
        men: { freq: 'Not established', cum: 'Not established' }
      },
      {
        id: 'pda',
        name: 'Patent ductus arteriosus',
        women: { freq: 'Not established', cum: 'Not established', preliminary: true },
        men: { freq: 'Not established', cum: 'Not established', preliminary: true }
      }
    ],
    note: 'No reliable frequency, cumulative, or age-specific risk is available for MYH11; the only figures, from one summary of 12 family members, are in Evidence. † Limited evidence for congenital heart disease, though PDA segregates with aortic disease in several families.'
  },
  riskDetails: {
    notes: [ 'Case reports and a few families; no noncarrier comparison.' ],
    sections: [
      {
        title: 'Aortic dissection',
        rows: [
          {
            label: 'Women',
            text: 'Not established. One summary of 12 carriers from affected families (sexes pooled) reports dissection in about a third (34%; 4 of 12 would be 33%); the primary study is not traceable, and the figure does not apply to carriers found by screening. Presents mainly as type A or B dissection, type A sometimes below 5.0 cm, with root and ascending aneurysms. All carriers in the original families, including those without symptoms, had marked aortic stiffness. No estimate by sex. In familial thoracic aortic disease, women are affected less often and later than men.'
          },
          {
            label: 'Men',
            text: 'Not established. One summary of 12 carriers from affected families (sexes pooled) reports dissection in about a third (34%; 4 of 12 would be 33%); the primary study is not traceable, and the figure does not apply to carriers found by screening. Presents mainly as type A or B dissection, type A sometimes below 5.0 cm, with root and ascending aneurysms. All carriers in the original families, including those without symptoms, had marked aortic stiffness. No estimate by sex. In familial thoracic aortic disease, men are affected more often and earlier than women.'
          }
        ],
        sources: [ 'myh11Actionability', 'myh11AccHtad', 'myh11Zhu', 'myh11Atash' ]
      },
      {
        title: 'Prophylactic aortic aneurysm repair',
        rows: [
          {
            label: 'Women',
            text: 'Not established. The same summary of 12 family members (sexes pooled) reports 1 repair (8%); primary study not traceable; diameters at repair not reported.'
          },
          {
            label: 'Men',
            text: 'Not established. The same summary of 12 family members (sexes pooled) reports 1 repair (8%); primary study not traceable; diameters at repair not reported.'
          }
        ],
        sources: [ 'myh11Actionability' ]
      },
      {
        title: 'Patent ductus arteriosus',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Frequency not established. MYH11 variants were found in 2 of 3 families with aortic disease and PDA, and in none of 93 with aortic disease alone. ClinGen: limited for congenital heart disease.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Frequency not established. MYH11 variants were found in 2 of 3 families with aortic disease and PDA, and in none of 93 with aortic disease alone. ClinGen: limited for congenital heart disease.'
          }
        ],
        sources: [ 'myh11Zhu', 'myh11Pannu', 'myh11ClinGen' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate imaging and drug safety here; refer for aortic care and pregnancy.',
      summary: 'Specialists set medication, surgical timing, and pregnancy plans.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Some reported variants segregate poorly; confirm the mechanism fits.',
          actions: [
            [
              'At result',
              'Check the variant class with clinical genetics. Established variants are dominant-negative missense, in-frame, or splice variants disrupting the C-terminal coiled-coil region, including recurrent exon 32 skipping. For a truncating or other variant, ask genetics whether it fits before starting this plan.',
              [ 'myh11Renard', 'myh11Atash', 'myh11Zhu' ]
            ],
            [
              'Family history of aortic disease or PDA',
              'Record relatives’ aortic diagnoses, ages, and diameters at dissection or surgery. In two large families, several affected relatives did not carry the variant.',
              [ 'myh11AccFamily', 'myh11Harakalova' ]
            ]
          ]
        },
        {
          title: 'Schedule whole-aorta imaging',
          decision: 'Record root, ascending, arch, and descending diameters in cm.',
          actions: [
            [
              'At result',
              'Echocardiogram of the root and ascending aorta with valve assessment, plus CT or MRI of the whole aorta.',
              [ 'myh11AccHtad', 'myh11Esc' ]
            ],
            [
              'Aorta normal or stable',
              'Echocardiogram every year (ACC/AHA; ESC, for ACTA2 and applied to smooth muscle genes); ACC/AHA allows less often when the aorta is normal, by variant, age, and family history.',
              [ 'myh11AccHtad', 'myh11Esc' ]
            ],
            [
              'Every 3–5 years',
              'CT or MRI of the aorta (ESC, for ACTA2 and applied to smooth muscle genes).',
              [ 'myh11Esc' ]
            ],
            [
              'New dilation of any segment',
              'Repeat imaging in 6–12 months, then every 6–24 months by size (class 2a). Image a dilated arch or descending aorta at every visit.',
              [ 'myh11AccSurveillance', 'myh11AccHtad' ]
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
              [ 'myh11AccLifestyle' ]
            ],
            [
              'Any antibiotic prescription',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Evidence is observational, conflicting, and untested in MYH11 carriers.',
              [ 'myh11EscMedical', 'myh11Levofloxacin' ]
            ],
            [
              'Exercise counseling',
              'Encourage 30–60 minutes of mild to moderate aerobic activity on at least 3–4 days a week once blood pressure is controlled (class 2a). Avoid intense isometric exercise, heavy lifting or straining with breath-holding, burst exertion, and collision sports (class 1).',
              [ 'myh11AccLifestyle' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'myh11AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for medication and surgical planning',
          decision: 'Specialists choose the drug and surgical threshold; we track their plan.',
          actions: [
            [
              'Clinical genetics',
              'Genetic counseling and gene-informed management (class 1). A variant of uncertain significance does not start this plan.',
              [ 'myh11AccFamily', 'myh11Esc' ]
            ],
            [
              'Cardiology with aortic expertise',
              'Agree imaging and drug therapy at an HTAD center (ESC class I). Beta-blockers have no graded recommendation; no drug has been tested in MYH11 carriers. We continue the drug and check heart rate, blood pressure, and adherence.',
              [ 'myh11AccHtad', 'myh11Esc' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask about pregnancy plans at each review.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for genetic counseling (50% inheritance), preconception aortic imaging, and counseling on pregnancy-related dissection (class 1), with cardiology and maternal-fetal medicine. MYH11 dissection, including pregnancy-related, can be the first sign; no MYH11 pregnancy series exists.',
              [ 'myh11AccPregnancy', 'myh11Esc' ]
            ],
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Aortic surgery before pregnancy (class 1).',
              [ 'myh11AccPregnancy' ]
            ],
            [
              'Root or ascending aorta 4.0–4.4 cm',
              'Surgery before pregnancy may be considered (class 2b), by variant, family history, and growth. Pregnancy dissection occurs at small diameters with ACTA2 and MYLK.',
              [ 'myh11AccPregnancy' ]
            ],
            [
              'Taking an ARB or ACE inhibitor',
              'Switch to a beta-blocker before conception; ARBs and ACE inhibitors are contraindicated in pregnancy. Continue the beta-blocker through pregnancy and postpartum unless contraindicated (class 1).',
              [ 'myh11AccPregnancy' ]
            ],
            [
              'Pregnant',
              'Echocardiogram each trimester and several weeks postpartum (class 1), more often by diameter and growth; non-gadolinium MRI for the rest of the aorta (class 1); treat hypertension (class 1). Deliver where emergency aortic surgery is available: vaginal below 4.0 cm (class 1); cesarean may be considered at 4.0–4.5 cm (class 2b) and is reasonable at 4.5 cm or larger (class 2a). Most dissections occur in the third trimester or up to 12 weeks postpartum.',
              [ 'myh11AccPregnancy' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds, symptoms, and relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer to an experienced aortic surgical team for prophylactic replacement. No current guideline threshold for MYH11; ClinGen Actionability cites 4.5–5.0 cm. ACC/AHA notes type A dissection below 5.0 cm; ESC considers surgery at 45 mm (class IIa, for ACTA2 and applied to smooth muscle genes).',
              [ 'myh11AccHtad', 'myh11Esc', 'myh11Actionability' ]
            ],
            [
              'Family dissection with no or minimal dilation, growth of 0.3 cm per year or more, or significant valve disease requiring surgery',
              'Ask the aortic team to set an individual threshold below 4.5 cm, using relatives’ diameters at dissection.',
              [ 'myh11AccFamily', 'myh11AccHtad' ]
            ],
            [
              'Arch or descending aneurysm',
              'Refer for a repair decision; descending repair may be considered below 5.5 cm (class 2b).',
              [ 'myh11AccSurveillance' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this at the first visit. It can present as limb or bowel ischemia, fainting, or stroke. Untreated mortality can reach 1–2% per hour.',
              [ 'myh11AccDissection' ]
            ],
            [
              'Clinical genetics',
              'Offer familial variant testing to first-degree relatives of any age (class 1); carriers start echocardiography. Each child has a 50% chance of inheriting it; penetrance is incomplete. Do not release a non-carrier relative with a family history from imaging without genetics review.',
              [ 'myh11AccFamily', 'myh11Esc', 'myh11Harakalova' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate imaging and drug safety here; refer for aortic care.',
      summary: 'Specialists set medication and surgical timing.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Some reported variants segregate poorly; confirm the mechanism fits.',
          actions: [
            [
              'At result',
              'Check the variant class with clinical genetics. Established variants are dominant-negative missense, in-frame, or splice variants disrupting the C-terminal coiled-coil region, including recurrent exon 32 skipping. For a truncating or other variant, ask genetics whether it fits before starting this plan.',
              [ 'myh11Renard', 'myh11Atash', 'myh11Zhu' ]
            ],
            [
              'Family history of aortic disease or PDA',
              'Record relatives’ aortic diagnoses, ages, and diameters at dissection or surgery. In two large families, several affected relatives did not carry the variant.',
              [ 'myh11AccFamily', 'myh11Harakalova' ]
            ]
          ]
        },
        {
          title: 'Schedule whole-aorta imaging',
          decision: 'Record root, ascending, arch, and descending diameters in cm.',
          actions: [
            [
              'At result',
              'Echocardiogram of the root and ascending aorta with valve assessment, plus CT or MRI of the whole aorta.',
              [ 'myh11AccHtad', 'myh11Esc' ]
            ],
            [
              'Aorta normal or stable',
              'Echocardiogram every year (ACC/AHA; ESC, for ACTA2 and applied to smooth muscle genes); ACC/AHA allows less often when the aorta is normal, by variant, age, and family history.',
              [ 'myh11AccHtad', 'myh11Esc' ]
            ],
            [
              'Every 3–5 years',
              'CT or MRI of the aorta (ESC, for ACTA2 and applied to smooth muscle genes).',
              [ 'myh11Esc' ]
            ],
            [
              'New dilation of any segment',
              'Repeat imaging in 6–12 months, then every 6–24 months by size (class 2a). Image a dilated arch or descending aorta at every visit.',
              [ 'myh11AccSurveillance', 'myh11AccHtad' ]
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
              [ 'myh11AccLifestyle' ]
            ],
            [
              'Any antibiotic prescription',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Evidence is observational, conflicting, and untested in MYH11 carriers.',
              [ 'myh11EscMedical', 'myh11Levofloxacin' ]
            ],
            [
              'Exercise counseling',
              'Encourage 30–60 minutes of mild to moderate aerobic activity on at least 3–4 days a week once blood pressure is controlled (class 2a). Avoid intense isometric exercise, heavy lifting or straining with breath-holding, burst exertion, and collision sports (class 1).',
              [ 'myh11AccLifestyle' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'myh11AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for medication and surgical planning',
          decision: 'Specialists choose the drug and surgical threshold; we track their plan.',
          actions: [
            [
              'Clinical genetics',
              'Genetic counseling and gene-informed management (class 1). A variant of uncertain significance does not start this plan.',
              [ 'myh11AccFamily', 'myh11Esc' ]
            ],
            [
              'Cardiology with aortic expertise',
              'Agree imaging and drug therapy at an HTAD center (ESC class I). Beta-blockers have no graded recommendation; no drug has been tested in MYH11 carriers. We continue the drug and check heart rate, blood pressure, and adherence.',
              [ 'myh11AccHtad', 'myh11Esc' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds, symptoms, and relatives',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer to an experienced aortic surgical team for prophylactic replacement. No current guideline threshold for MYH11; ClinGen Actionability cites 4.5–5.0 cm. ACC/AHA notes type A dissection below 5.0 cm; ESC considers surgery at 45 mm (class IIa, for ACTA2 and applied to smooth muscle genes).',
              [ 'myh11AccHtad', 'myh11Esc', 'myh11Actionability' ]
            ],
            [
              'Family dissection with no or minimal dilation, growth of 0.3 cm per year or more, or significant valve disease requiring surgery',
              'Ask the aortic team to set an individual threshold below 4.5 cm, using relatives’ diameters at dissection.',
              [ 'myh11AccFamily', 'myh11AccHtad' ]
            ],
            [
              'Arch or descending aneurysm',
              'Refer for a repair decision; descending repair may be considered below 5.5 cm (class 2b).',
              [ 'myh11AccSurveillance' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this at the first visit. It can present as limb or bowel ischemia, fainting, or stroke. Untreated mortality can reach 1–2% per hour.',
              [ 'myh11AccDissection' ]
            ],
            [
              'Clinical genetics',
              'Offer familial variant testing to first-degree relatives of any age (class 1); carriers start echocardiography. Each child has a 50% chance of inheriting it; penetrance is incomplete. Do not release a non-carrier relative with a family history from imaging without genetics review.',
              [ 'myh11AccFamily', 'myh11Esc', 'myh11Harakalova' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Peripheral arterial disease and abdominal or cerebral aneurysms are reported without a screening schedule; the whole-aorta study covers the abdominal aorta.',
    sources: [ 'myh11AccHtad', 'myh11Atash' ]
  },
  otherGuidance: {
    title: 'Other MYH11-related care',
    items: [
      {
        name: 'Patent ductus arteriosus',
        text: 'Usually found in childhood. Route a residual duct on the baseline echocardiogram to cardiology.',
        sources: [ 'myh11Zhu', 'myh11ClinGen' ]
      }
    ]
  },
  closingNote: 'After repair or dissection, imaging of the remaining aorta continues for life.',
  details: [
    {
      title: 'Severity',
      text: 'Dissection is the main threat and can occur before usual surgical size. Course, penetrance, and age at onset are poorly characterized; no registry or cohort exists.',
      sources: [ 'myh11AccHtad', 'myh11Atash' ]
    },
    {
      title: 'Association evidence',
      text: 'Definitive for familial thoracic aortic aneurysm and dissection; limited for congenital heart disease. Incomplete segregation in two families suggests other genetic factors contribute.',
      sources: [ 'myh11ClinGen', 'myh11Renard', 'myh11Harakalova', 'myh11Actionability' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy aortic plan. Biallelic variants (loss-of-function, or loss-of-function with a hypomorphic allele) cause a recessive visceral myopathy (megacystis microcolon intestinal hypoperistalsis spectrum), usually congenital but reported in adults with bladder dysfunction and intestinal obstruction. The aortic plan does not apply; refer to clinical genetics, and assess the aorta if either variant fits the dominant pattern, including in heterozygous relatives.',
    sources: [ 'myh11Billon' ]
  },
  notes: [
    'The schedule, pregnancy, family, and activity guidance follow the 2022 ACC/AHA aortic disease guideline, read in its PMC copy with class and level recorded; its MYH11 statements are narrative, and Table 13 gives no MYH11 threshold. The 2024 ESC guideline, read in its publisher PDF, names only ACTA2 among smooth muscle genes and draws one schedule for "ACTA2/SMC genes"; applying it to MYH11 is an inference.',
    'The GeneReviews HTAD overview was not read because NCBI Bookshelf showed a bot check; its MYH11 frequencies reach this record only through ClinGen Actionability AC134. Primary MYH11 papers were read as abstracts or full text as cited.',
    'Figures come from families ascertained through affected members and are too sparse to predict risk for a carrier found by screening. Figures are point estimates, not remaining risk at the patient’s current age. Fluoroquinolone avoidance rests on general-population observational data and labeling.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'myh11AccHtad', 'myh11Esc', 'myh11Actionability' ],
  sources: {
    myh11AccHtad: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pathogenic variants in ACTA2, PRKG1, MYH11, MYLK, and LOX',
      label: 'ACC/AHA 2022 · Section 6.1.2.6, Table 13',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Narrative recommendations without a class: baseline TTE (CT or MRI if the ascending aorta is not seen), yearly surveillance if stable, imaging of the arch and descending aorta if they dilate, and beta-blocker to lessen aortic stress. MYH11 carriers present mainly with type A or B dissection, type A may occur below 5.0 cm, aneurysms involve the root and ascending aorta, and peripheral arterial disease may occur. Table 7 lists PDA. Table 13 gives no MYH11-specific surgical threshold.'
    },
    myh11AccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing, family screening, and nonsyndromic HTAD without a known gene',
      label: 'ACC/AHA 2022 · Sections 6.1.2.1, 6.1.2.1.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Genetic counseling and management informed by the specific gene and variant (1, B-NR); cascade testing of at-risk relatives, with aortic imaging for carriers (1, B-NR); a variant of uncertain significance should not guide management; record aortic diameters at dissection to inform relatives (1, C-EO). Table 9 lists family history of dissection below 5.0 cm, unexplained sudden death before age 50 years, and rapid growth as high-risk features.'
    },
    myh11AccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8, Table 34',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'For nonsyndromic HTAD: preconception genetic counseling, aortic imaging, and dissection-risk counseling (1, C-LD); treatment of hypertension (1, C-LD); beta-blocker in pregnancy and postpartum (1, C-EO); TTE each trimester and several weeks postpartum (1, C-LD); MRI without gadolinium (1, C-LD); surgery before pregnancy at 4.5 cm or more (1, C-EO), considered at 4.0–4.4 cm (2b, C-EO); Table 34 footnote on pregnancy dissection at small diameters with ACTA2 and MYLK; delivery mode by diameter (1 and 2a, C-EO; 2b at 4.0–4.5 cm in HTAD); ARBs and ACE inhibitors contraindicated in pregnancy.'
    },
    myh11AccLifestyle: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: blood pressure, smoking, and physical activity',
      label: 'ACC/AHA 2022 · Sections 6.4.1.1, 6.4.1.3, 10',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'In thoracic aneurysm: antihypertensive treatment at an average of 130/80 mm Hg or higher (1, B-NR), beta-blocker to reach targets (2a, C-LD), ARB as an adjunct (2a, C-EO); smoking cessation (1, C-LD). Avoid intense isometric exercise, burst exertion, and collision sports (1, C-EO); 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (2a, C-LD).'
    },
    myh11AccSurveillance: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: surveillance of thoracic aortic dilation and descending aneurysm repair',
      label: 'ACC/AHA 2022 · Sections 6.4.3.1, 6.5.3.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'With a dilated thoracic aorta, repeat imaging in 6–12 months, then every 6–24 months if stable (2a, C-LD). Descending aneurysm repair at 5.5 cm (1, B-NR), considered below 5.5 cm with rupture risk factors, which include HTAD (2b, B-NR).'
    },
    myh11AccDissection: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: presentation of acute aortic syndromes',
      label: 'ACC/AHA 2022 · Section 7.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Abrupt severe chest, back, or abdominal pain; Table 22 signs of branch malperfusion; mortality as high as 1–2% per hour without prompt treatment.'
    },
    myh11Esc: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: heritable thoracic aortic disease',
      label: 'ESC 2024 · Section 10, Tables 55, 56, 67, Figure 41',
      url: 'https://academic.oup.com/eurheartj/article/45/36/3538/7738955',
      type: 'European professional guideline',
      note: 'Read in the publisher PDF. Individualized medical management with shared decision-making (I, C) at a center experienced in HTAD (I, C); cascade testing irrespective of age (I, C); management guided by gene and variant (IIa, B); preconception genetic counseling for couples with HTAD (I, C). For ACTA2: yearly TTE (I, C), CT or MRI every 3–5 years (I, C), surgery considered at 45 mm or lower with risk factors (IIa, C). Figure 41 applies the same schedule to "ACTA2/SMC genes" without naming MYH11, MYLK, or PRKG1.'
    },
    myh11EscMedical: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: medical treatment of aortic aneurysm',
      label: 'ESC 2024 · Recommendation Table 37',
      url: 'https://academic.oup.com/eurheartj/article/45/36/3538/7738955',
      type: 'European professional guideline',
      note: 'Fluoroquinolones are generally discouraged in aortic aneurysm and may be considered with a compelling indication and no reasonable alternative (IIb, B); the text notes conflicting observational evidence. Section 9.2.4 text: cautious use should not be discouraged when there is a clinical indication; do not withhold it in aortic disease when clinically necessary.'
    },
    myh11Levofloxacin: {
      title: 'Levofloxacin prescribing information: aortic aneurysm and dissection',
      label: 'FDA label · Levofloxacin section 5.9',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b8defac4-9deb-433b-928e-0ef4ee0123a2',
      type: 'US drug labeling',
      note: 'More aneurysm and dissection within 2 months of fluoroquinolone use in epidemiologic studies; in patients at greater risk of aneurysm, reserve for when no alternative antibacterial exists.'
    },
    myh11ClinGen: {
      title: 'MYH11 gene curation summary',
      label: 'ClinGen · MYH11',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:7569',
      type: 'Curated gene resource',
      note: 'Definitive gene-disease validity for familial thoracic aortic aneurysm and aortic dissection (HTAD expert panel, July 3, 2016); limited for congenital heart disease (Congenital Heart Disease expert panel, October 15, 2024).'
    },
    myh11Renard: {
      title: 'Clinical validity of genes for heritable thoracic aortic aneurysm and dissection',
      label: 'Renard et al. · J Am Coll Cardiol 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6378369/',
      type: 'ClinGen expert curation',
      note: 'Full text read. ClinGen HTAD working group classification of 53 genes; ACTA2, MYH11, and MYLK in the definitive and strong group (MYLK moved from moderate to strong on expert review), PRKG1 strong; Table 2 gives the pathogenic variant type for each gene.'
    },
    myh11Actionability: {
      title: 'Familial thoracic aortic aneurysms and dissections: adult actionability report',
      label: 'ClinGen Actionability · AC134',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC134',
      type: 'Curated actionability report',
      note: 'ClinGen Actionability report AC134 (familial thoracic aortic aneurysms and dissections, adult), read in its structured form. Its gene-level penetrance figures are taken from the GeneReviews HTAD overview (2016 update), so they are secondhand here.'
    },
    myh11Zhu: {
      title: 'Mutations in myosin heavy chain 11 cause a syndrome associating thoracic aortic aneurysm/aortic dissection and patent ductus arteriosus',
      label: 'Zhu et al. · Nat Genet 2006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16444274/',
      type: 'Family genetic study',
      note: 'Abstract read. MYH11 C-terminal coiled-coil variants cause thoracic aortic aneurysm or dissection with PDA in two families; all carriers, even without symptoms, had marked aortic stiffness; dominant-negative effect.'
    },
    myh11Pannu: {
      title: 'MYH11 mutations result in a distinct vascular pathology driven by insulin-like growth factor 1 and angiotensin II',
      label: 'Pannu et al. · Hum Mol Genet 2007',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2905218/',
      type: 'Family sequencing study',
      note: 'Abstract read. MYH11 variants in 2 of 3 families with aortic disease and PDA and in none of 93 families with aortic disease alone.'
    },
    myh11Harakalova: {
      title: 'Incomplete segregation of MYH11 variants with thoracic aortic aneurysms and dissections and patent ductus arteriosus',
      label: 'Harakalova et al. · Eur J Hum Genet 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3641382/',
      type: 'Family study',
      note: 'Full text read in part. In two Dutch families, the MYH11 variant was absent in 3 of 11 and 2 of 6 affected relatives; caution when counseling relatives and continued surveillance of non-carriers; MYH11 accounts for about 1% of familial cases.'
    },
    myh11Atash: {
      title: 'MYH11 variants in thoracic aortic aneurysm pathophysiology: from bench to bedside',
      label: 'Atash et al. · Eur J Clin Invest 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13022802/',
      type: 'Narrative review',
      note: 'Full text read in part. Variant classes and recurrent exon 32 skipping; incomplete penetrance and variable expression; male predominance in familial cohorts; abdominal and cerebral arterial involvement reported; no MYH11 registry exists.'
    },
    myh11Billon: {
      title: 'Genome-wide analysis identifies MYH11 compound heterozygous variants leading to visceral myopathy corresponding to late-onset form of megacystis-microcolon-hypoperistalsis syndrome',
      label: 'Billon et al. · Mol Genet Genomics 2024',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38625590/',
      type: 'Family report',
      note: 'Abstract read. Autosomal recessive MYH11 visceral myopathy; adult siblings compound heterozygous for a 1.2 Mb deletion and a hypomorphic in-frame variant (p.Glu860del) in trans, with bladder dysfunction and intestinal obstruction; the authors raise aortic risk for the heterozygous hypomorphic carrier.'
    }
  }
};
