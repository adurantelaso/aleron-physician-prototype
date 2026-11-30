// F9 record for the Aleron genetic reference (Invitae test 16001). X-linked page:
// hemizygous men and heterozygous women have separate risk columns and plans.
// Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'F9',
  meta: {
    full: 'Coagulation factor IX',
    sub: 'Hemophilia B',
    tags: 'hemophilia B haemophilia Christmas disease factor IX deficiency bleeding disorder carrier women with hemophilia X-linked factor IX Padua thrombophilia postpartum hemorrhage heavy menstrual bleeding'
  },
  genotype: 'X-linked · Hemizygous men, heterozygous women',
  summary: 'Every man with a loss-of-function F9 variant has hemophilia B, graded by factor IX level. About a quarter to a third of carrier women have factor IX below 40 IU/dL and have hemophilia; others bleed with procedures and childbirth at higher levels.',
  table: {
    caption: 'Bleeding risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency (%)' } ],
    rows: [
      {
        id: 'low-fix',
        name: 'Hemophilia B (factor IX below 40 IU/dL)',
        women: { freq: '21–30%' },
        men: { freq: '100%' }
      },
      { id: 'pph-primary', name: 'Primary postpartum hemorrhage', women: { freq: '22%' }, men: null },
      { id: 'pph-secondary', name: 'Secondary postpartum hemorrhage', women: { freq: '11%' }, men: null },
      { id: 'hmb', name: 'Heavy menstrual bleeding', women: { freq: '64%' }, men: null },
      { id: 'joint', name: 'Joint bleeding', women: { freq: '4–19%' }, men: { freq: 'Not established' } },
      {
        id: 'inhibitor',
        name: 'Factor IX inhibitor after treatment',
        women: { freq: 'Not established' },
        men: { freq: 'Up to 5%' }
      },
      {
        id: 'thrombosis',
        name: 'Venous thrombosis with factor IX Padua',
        women: { freq: 'Not established', preliminary: true },
        men: { freq: 'Not established', preliminary: true }
      }
    ],
    note: 'Share of carrier women or affected men in cohorts; women’s bleeding figures mostly pool hemophilia A and B carriers. † Single family; p.Arg384Leu only.'
  },
  riskDetails: {
    notes: [ 'Carrier cohorts are mostly relatives of affected men. Men’s bleeding depends on factor IX level.' ],
    sections: [
      {
        title: 'Hemophilia B (factor IX below 40 IU/dL)',
        rows: [
          {
            label: 'Women',
            text: 'About 30% have factor IX below 40%. Single-centre cohort of 72 carriers: median 57 IU/dL (IQR 43–74); 15 (21%) at 10–40 IU/dL. Dutch survey (hemophilia A and B): median 0.60 IU/mL (range 0.05–2.19) versus 1.02 IU/mL (range 0.45–3.28) in noncarriers; 28% of carriers below 0.40 IU/mL, no noncarrier below 0.45 IU/mL. ClinGen: about 10% below 35%. Moderate or severe levels are rare, from skewed X inactivation.'
          },
          {
            label: 'Men',
            text: 'All affected, usually with severity similar to affected male relatives. Birth prevalence about 5 per 100,000 live male births, 1.5 per 100,000 severe. US hemophilia A and B combined: 43% severe, 26% moderate, 31% mild. Clinical severity does not always match the assay.'
          }
        ],
        sources: [ 'f9GeneReviews', 'f9CarrierLevels', 'f9VanGalen', 'f9Plug', 'f9ClinGenAction', 'f9Wfh' ]
      },
      {
        title: 'Primary postpartum hemorrhage',
        rows: [
          {
            label: 'Women',
            text: '22% of deliveries in hemophilia A or B carriers, versus 5–8% in the general population. 2026 review: about one-third of carrier pregnancies; severe hemorrhage in 10–17.6% of deliveries. Prominent in women with hemophilia B even without heavy menstrual bleeding.'
          }
        ],
        sources: [ 'f9ClinGenAction', 'f9Ranalli', 'f9GeneReviews' ]
      },
      {
        title: 'Secondary postpartum hemorrhage',
        rows: [
          {
            label: 'Women',
            text: '11% of deliveries, versus 0.8% in the general population; delayed bleeding up to 35 days after delivery.'
          }
        ],
        sources: [ 'f9ClinGenAction', 'f9Wfh' ]
      },
      {
        title: 'Heavy menstrual bleeding',
        rows: [
          {
            label: 'Women',
            text: '64% of carriers (hemophilia A and B pooled); 64.3% of women with hemophilia A versus about 10% of noncarrier controls. In one hemophilia B study, nearly all adult carriers had a pictorial blood loss score above 100 and 93% had ferritin below 50 ng/mL.'
          }
        ],
        sources: [ 'f9Weyand', 'f9Ranalli' ]
      },
      {
        title: 'Joint bleeding',
        rows: [
          {
            label: 'Women',
            text: 'Hemarthroses in 4–19% of carriers; musculoskeletal symptoms in 53.5% versus 3.3% of age-matched controls; reduced joint range of motion. Mostly hemophilia A data.'
          },
          {
            label: 'Men',
            text: 'Spontaneous joint bleeding is the most frequent sign of severe disease and uncommon in mild disease. Chronic joint disease is the main cause of disability; early prophylaxis nearly eliminates spontaneous bleeding.'
          }
        ],
        sources: [ 'f9Ranalli', 'f9GeneReviews', 'f9Wfh' ]
      },
      {
        title: 'Factor IX inhibitor after treatment',
        rows: [
          { label: 'Women', text: 'Not established.' },
          {
            label: 'Men',
            text: 'Cumulative incidence up to 5%, usually after a median 9–11 exposure days and before 20 exposures, typically before age 2 years. 40–60% with large or whole-gene deletions or early-termination variants; rare with missense. Onset can bring anaphylaxis to factor IX and nephrotic syndrome. Mostly in childhood; rare in adults with mild disease.'
          }
        ],
        sources: [ 'f9Wfh', 'f9GeneReviews' ]
      },
      {
        title: 'Venous thrombosis with factor IX Padua †',
        rows: [
          { label: 'Women', text: 'Not established. The proband’s mother had raised factor IX activity.' },
          {
            label: 'Men',
            text: 'Not established. p.Arg384Leu (legacy R338L) raises factor IX activity about 8-fold with normal protein; found in a 23-year-old man with DVT and his relatives. ClinGen: limited (2023). The same change is built into AAV gene therapies for hemophilia B.'
          }
        ],
        sources: [ 'f9Simioni', 'f9ClinGenPadua', 'f9GeneReviews' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Measure factor IX and bleeding here; register with a hemophilia center; plan procedures.',
      summary: 'Classify her now; treat heavy periods and iron deficiency; plan procedures and childbirth.',
      steps: [
        {
          title: 'Measure factor IX; score bleeding',
          decision: 'Classify by level and bleeding history (ISTH); the variant does not predict her level.',
          actions: [
            [
              'At result',
              'Confirm the condition is hemophilia B. p.Arg384Leu (factor IX Padua) is gain of function; this plan does not apply.',
              [ 'f9Panel', 'f9GeneReviews', 'f9ClinGenPadua' ]
            ],
            [
              'At result',
              'Factor IX activity (one-stage assay), aPTT, blood count, and ferritin; ISTH-BAT score above 5 is abnormal.',
              [ 'f9Wfh', 'f9VanGalen', 'f9Weyand' ]
            ],
            [
              'Factor IX below 40 IU/dL',
              'Hemophilia B, graded as in men; manage as a man of the same severity.',
              [ 'f9VanGalen', 'f9Wfh' ]
            ],
            [
              'Factor IX 40 IU/dL or higher with a bleeding history',
              'Symptomatic carrier; 41–60 IU/dL still bleeds after extraction, tonsillectomy, and surgery.',
              [ 'f9VanGalen', 'f9Plug', 'f9GeneReviews' ]
            ],
            [
              'Factor IX 40 IU/dL or higher without a bleeding history',
              'Asymptomatic carrier: no routine treatment; recheck before surgery or pregnancy. Reassess if bleeding starts; bleeding tendency can change over life.',
              [ 'f9VanGalen', 'f9Wfh' ]
            ],
            [
              'Bleeding out of proportion to the level',
              'Test for a second defect such as von Willebrand disease or a platelet disorder.',
              [ 'f9Wfh', 'f9VanGalen' ]
            ]
          ]
        },
        {
          title: 'Register with a hemophilia center',
          decision: 'The center owns treatment plans and products.',
          actions: [
            [
              'Every carrier',
              'Refer for registration, whatever her level, and genetic counseling.',
              [ 'f9Wfh' ]
            ],
            [
              'Factor IX below 40 IU/dL',
              'Treatment plan as for affected men; she carries identification stating diagnosis and severity.',
              [ 'f9Wfh', 'f9ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Treat heavy periods and iron deficiency',
          decision: 'Involve gynecology and hematology when first-line treatment fails.',
          actions: [
            [
              'Heavy or prolonged periods',
              'Levonorgestrel IUD, combined hormonal therapy, or tranexamic acid. No NSAIDs for menstrual pain.',
              [ 'f9Wfh', 'f9Weyand' ]
            ],
            [
              'Menstruating',
              'Check ferritin with the blood count; treat ferritin below 30 µg/L even without anemia.',
              [ 'f9Weyand' ]
            ]
          ]
        },
        {
          title: 'Plan procedures and delivery',
          decision: 'Hematology sets cover; obstetrics and anesthesia share a written delivery plan.',
          actions: [
            [
              'Before surgery, dental extraction, or another invasive procedure',
              'Measure factor IX; with a low level or bleeding history, hematology plans cover before booking.',
              [ 'f9Wfh', 'f9ClinGenAction' ]
            ],
            [
              'Planning pregnancy',
              'Refer for genetic counseling: each son has a 50% chance of hemophilia B, each daughter a 50% chance of carrying it; prenatal and preimplantation testing are available.',
              [ 'f9Wfh', 'f9GeneReviews' ]
            ],
            [
              'Third trimester',
              'Measure factor IX for delivery and neuraxial anesthesia. Guidelines say it does not rise in pregnancy; a 2026 cohort of 49 carriers found it did, so measure.',
              [ 'f9Wfh', 'f9GeneReviews', 'f9PregnancyLevels' ]
            ],
            [
              'Labor and delivery',
              'Hospital with hemophilia specialists; factor IX above 50 IU/dL for labor and neuraxial anesthesia. No forceps or vacuum; if the baby may be an affected boy, no scalp electrodes or scalp sampling. If she needs factor cover, hematology keeps factor IX in the normal range for at least 3 days after vaginal and 5 days after cesarean delivery.',
              [ 'f9Wfh', 'f9GeneReviews' ]
            ],
            [
              'After delivery',
              'Watch for postpartum hemorrhage up to 35 days; tranexamic acid prevents and treats it. Review at 2 weeks.',
              [ 'f9Wfh', 'f9GeneReviews' ]
            ],
            [
              'Male baby',
              'Cord blood factor IX (or aPTT) in every male baby. Newborn factor IX is physiologically low, so a low or low-normal result needs repeat testing at 3–6 months if mild hemophilia B is possible. Until his status is known: oral vitamin K, no intramuscular injections, venipunctures, or heel pricks, vaccines subcutaneously or intradermally, and no circumcision.',
              [ 'f9Wfh', 'f9ClinGenAction', 'f9GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Reduce bleeding risk; test relatives',
          decision: 'Apply the men’s precautions when her level is low or she bleeds.',
          actions: [
            [
              'Factor IX below 40 IU/dL or a bleeding history',
              'Avoid aspirin, NSAIDs, and intramuscular injections; give vaccines subcutaneously where possible. Vaccinate against hepatitis A and B if not immune.',
              [ 'f9Wfh', 'f9ClinGenAction' ]
            ],
            [
              'Mother, sisters, daughters, and maternal aunts and cousins',
              'Offer familial variant testing and a factor IX level, ideally before pregnancy.',
              [ 'f9GeneReviews', 'f9Wfh' ]
            ],
            [
              'Male relatives with the variant',
              'Refer to a hemophilia treatment center.',
              [ 'f9GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Grade severity and keep bleeding precautions here; refer treatment to a hemophilia center.',
      summary: 'No aspirin, NSAIDs, or intramuscular injections.',
      steps: [
        {
          title: 'Confirm the variant; grade severity',
          decision: 'Most panel-found adult men have untested mild disease.',
          actions: [
            [
              'At result',
              'Confirm the condition is hemophilia B. If the report names p.Arg384Leu (factor IX Padua), see the procedures step.',
              [ 'f9Panel', 'f9GeneReviews', 'f9ClinGenPadua' ]
            ],
            [
              'At result',
              'Factor IX activity (one-stage assay), aPTT, PT, and blood count with platelets. A normal aPTT does not exclude mild disease.',
              [ 'f9GeneReviews', 'f9Weyand' ]
            ],
            [
              'Factor IX below 1 IU/dL',
              'Severe: spontaneous joint and muscle bleeding, usually diagnosed by age 2 years.',
              [ 'f9Wfh', 'f9GeneReviews' ]
            ],
            [
              'Factor IX 1–5 IU/dL',
              'Moderate: occasional spontaneous bleeding; prolonged bleeding after minor trauma or surgery.',
              [ 'f9Wfh', 'f9GeneReviews' ]
            ],
            [
              'Factor IX 5–40 IU/dL',
              'Mild: bleeding with major trauma, surgery, or tooth extraction, often undiagnosed until then.',
              [ 'f9Wfh', 'f9GeneReviews' ]
            ],
            [
              'Factor IX 40 IU/dL or higher',
              'Do not reassure on one result; repeat and discuss with hematology.',
              [ 'f9GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer to a hemophilia center',
          decision: 'The center owns products, prophylaxis, inhibitor screening, and gene therapy.',
          actions: [
            [
              'Every affected man',
              'Register for a written plan, education, and genetic counseling; center care is associated with lower mortality (RR 0.6, 95% CI 0.5–0.8).',
              [ 'f9GeneReviews', 'f9ClinGenAction', 'f9Wfh' ]
            ],
            [
              'Severe, or moderate with frequent bleeding',
              'Prophylaxis with standard or extended half-life factor IX or non-factor agents (marstacimab, concizumab, fitusiran, from age 12 years); AAV gene therapy for adults with factor IX at or below 2%.',
              [ 'f9GeneReviews', 'f9Wfh' ]
            ],
            [
              'Follow-up',
              'Center review yearly for severe or moderate disease, every 1–2 years for mild, with joint assessment and inhibitor screen.',
              [ 'f9GeneReviews' ]
            ],
            [
              'Poor response to factor IX, allergic reaction, or nephrotic syndrome',
              'Inhibitor screen at the center. After anaphylaxis to factor IX, bleeds are treated with recombinant factor VIIa, not activated prothrombin complex concentrate.',
              [ 'f9Wfh', 'f9GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Prevent bleeding in routine care',
          decision: 'Chart these where every prescriber, dentist, and vaccinator will see them.',
          actions: [
            [
              'Pain or inflammation',
              'No aspirin or NSAIDs. Use acetaminophen, a selective COX-2 inhibitor with caution in hypertension or kidney disease, or an opioid if needed.',
              [ 'f9Wfh', 'f9ClinGenAction' ]
            ],
            [
              'Vaccines and injections',
              'Vaccines subcutaneously where possible. If intramuscular is required, the center may give factor first; use a 25–27 gauge needle, ice for 5 minutes beforehand, press at least 10 minutes. Avoid intramuscular injections of other drugs.',
              [ 'f9Wfh', 'f9GeneReviews' ]
            ],
            [ 'Not immune to hepatitis A or B', 'Vaccinate.', [ 'f9ClinGenAction' ] ],
            [
              'Every affected man',
              'Carry identification stating diagnosis, severity, inhibitor status, and product.',
              [ 'f9ClinGenAction' ]
            ],
            [
              'Dental care',
              'Regular preventive care. Extractions, implants, and periodontal surgery need a hematologist-agreed plan, usually tranexamic acid and local measures.',
              [ 'f9Wfh', 'f9ClinGenAction' ]
            ],
            [
              'Head injury, severe or lasting headache, or sudden severe back pain',
              'Possible intracranial or spinal bleed: factor IX first, via the center or emergency department, before imaging.',
              [ 'f9Wfh' ]
            ],
            [
              'Sport',
              'Avoid high-contact and high-velocity sports; encourage low-impact exercise.',
              [ 'f9ClinGenAction', 'f9GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Plan procedures with hematology',
          decision: 'Cardiology joins antithrombotic decisions.',
          actions: [
            [
              'Any surgery, endoscopy with biopsy, or other invasive procedure',
              'Hematology sets factor IX dosing and duration before booking; neuraxial anesthesia needs levels above 50 IU/dL. Schedule early in the week and day.',
              [ 'f9Wfh' ]
            ],
            [
              'Cardiovascular disease, or an antiplatelet or anticoagulant indication',
              'Decide with cardiology and the center. Screen and treat cardiovascular risk factors as for any man.',
              [ 'f9Wfh' ]
            ],
            [
              'Factor IX Padua (p.Arg384Leu)',
              'Not hemophilia: measure factor IX (expect high) and refer to hematology. One family only; no thromboprophylaxis guideline.',
              [ 'f9ClinGenPadua', 'f9Simioni', 'f9GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Start with daughters and the maternal line.',
          actions: [
            [
              'Daughters',
              'Every daughter carries the variant and needs a factor IX level and the women’s plan, ideally before surgery or pregnancy. Sons do not inherit it.',
              [ 'f9GeneReviews', 'f9Wfh' ]
            ],
            [
              'Mother, sisters, and maternal aunts and cousins',
              'Offer familial variant testing and a factor IX level.',
              [ 'f9GeneReviews', 'f9Wfh' ]
            ],
            [
              'Brothers and maternal male relatives',
              'Offer testing; males with the variant are affected, usually with similar severity.',
              [ 'f9GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No routine surveillance for carrier women with normal factor IX and no bleeding history; check levels before procedures and pregnancy. Mild hemophilia B needs no routine laboratory or imaging surveillance.',
    sources: [ 'f9Wfh', 'f9GeneReviews' ]
  },
  otherGuidance: {
    title: 'Other condition guidance',
    items: [
      {
        name: 'Factor IX Padua thrombophilia',
        text: 'The only F9 variant tied to thrombosis. No screening or prophylaxis guideline; manage thrombosis by standard care.',
        sources: [ 'f9Simioni', 'f9ClinGenPadua', 'f9ClinVarPadua' ]
      },
      {
        name: 'Hemophilic arthropathy',
        text: 'Treat joint and muscle bleeds with factor replacement plus protection, rest, ice, compression, and elevation. Chronic synovitis and arthropathy go to the center’s musculoskeletal team for physical therapy, with selective COX-2 inhibitors for pain.',
        sources: [ 'f9Wfh' ]
      },
      {
        name: 'Warfarin sensitivity',
        text: 'Uncommon factor IX propeptide variants cause marked warfarin sensitivity without baseline bleeding. Flag a propeptide variant before any warfarin prescription.',
        sources: [ 'f9GeneReviews' ]
      }
    ]
  },
  closingNote: 'If a hemophilia center already follows the patient, adopt its grading and plan and keep one record.',
  details: [
    {
      title: 'Severity',
      text: 'Intracranial hemorrhage is the leading bleeding-related cause of death. With factor IX concentrates, life expectancy approaches normal: 77 years for Dutch men with hemophilia, 6 years below the general male population.',
      sources: [ 'f9GeneReviews' ]
    },
    {
      title: 'Carrier nomenclature',
      text: 'ISTH 2021: women with mild (above 0.05 and below 0.40 IU/mL), moderate (0.01–0.05 IU/mL), or severe (below 0.01 IU/mL) hemophilia, and symptomatic or asymptomatic carriers at 0.40 IU/mL or above, by bleeding history.',
      sources: [ 'f9VanGalen' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for X-linked hemophilia B (2019); limited for X-linked thrombophilia from factor IX Padua (2023).',
      sources: [ 'f9ClinGenAction', 'f9ClinGenPadua' ]
    },
    {
      title: 'Treatment if bleeding occurs',
      text: 'Intravenous factor IX concentrate as soon as possible, at home once trained. Vitamin K does not prevent or control bleeding. One AAV gene therapy (etranacogene dezaparvovec) is available for adults; it encodes factor IX Padua. A second (fidanacogene elaparvovec) was approved in 2024 but withdrawn from the market in 2025.',
      sources: [ 'f9GeneReviews', 'f9Wfh', 'f9Beqvez' ]
    }
  ],
  otherGenotype: {
    title: 'If a woman has two affected copies',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, follow the carrier plan above. Variants on both X chromosomes, or one with extreme skewed X inactivation or a single X chromosome, can cause hemophilia B as severe as a man’s. Rare. Her factor IX level sets care: grade it and follow the men’s plan through a hemophilia center.',
    sources: [ 'f9Wfh', 'f9VanGalen' ]
  },
  notes: [
    'Guidance follows the WFH Guidelines for the Management of Hemophilia, 3rd edition (2020), read in full in the WFH reproduction, and GeneReviews Hemophilia B (Konkle and Nakaya Fletcher). The GeneReviews summary was read through Europe PMC (record dated August 2025) and the full text through an archived copy of the June 6, 2024 revision, because the NCBI Bookshelf showed a bot check; any later changes to the full text were not seen. Carrier definitions follow the 2021 ISTH nomenclature (van Galen et al.).',
    'Read secondhand or in part: the Plug 2006 carrier survey as its abstract, so its per-symptom effect sizes are not shown; postpartum hemorrhage rates through the ClinGen actionability summary; heavy menstrual bleeding and joint figures through 2022 and 2026 reviews that pool hemophilia A and B carriers. The RCOG Green-top Guideline No. 71 and later ISTH guidance on screening carriers were not read.',
    'International guidance differs on vaccine route: WFH prefers subcutaneous vaccination, while US practice often gives intramuscular vaccines with precautions. A 2026 Irish cohort challenges the guideline statement that factor IX does not rise in pregnancy; until guidance changes, measure the level in the third trimester.',
    'Invitae test 16001 sequences F9 (NM_000133.3) with deletion and duplication analysis, lists no assay limits for this gene, and reports only pathogenic and likely pathogenic variants. It does not target factor IX Padua; ClinVar holds a single pathogenic assertion for p.Arg384Leu (thrombophilia, 2009, no assertion criteria), so a report naming it is possible but unlikely. Figures are proportions in cited cohorts, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'f9Wfh',
    'f9GeneReviews',
    'f9VanGalen',
    'f9Plug',
    'f9ClinGenAction',
    'f9PregnancyLevels',
    'f9Panel',
    'f9ClinVarPadua'
  ],
  sources: {
    f9GeneReviews: {
      title: 'Hemophilia B (GeneReviews)',
      label: 'GeneReviews · Hemophilia B 2024',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1495/',
      type: 'Clinical reference',
      note: 'Konkle and Nakaya Fletcher; last revision June 6, 2024 (Europe PMC record dated August 2025). All males with a pathogenic variant affected; about 30% of heterozygous women below 40%; severity table; inhibitors in 40–60% with large deletions or early termination; HTC review intervals; aspirin, intramuscular injection, and contact-sport cautions; pregnancy, delivery, and family testing; factor IX Padua and propeptide variants. Summary read via Europe PMC; full text via an archived copy because of an NCBI bot check.'
    },
    f9Wfh: {
      title: 'WFH Guidelines for the Management of Hemophilia, 3rd edition (Srivastava et al., Haemophilia 2020;26 Suppl 6:1–158; doi 10.1111/hae.14046)',
      label: 'WFH · Hemophilia guidelines 2020',
      url: 'https://www1.wfh.org/publications/files/pdf-1863.pdf',
      type: 'International clinical practice guideline',
      note: 'Read in full. Severity table; NSAIDs avoided except selective COX-2 inhibitors; subcutaneous vaccination with intramuscular precautions; dental plans; head injury as intracranial bleed; surgery and neuraxial anesthesia above 50 IU/dL; inhibitor incidence up to 5% in hemophilia B; carriers registered at an HTC, factor levels before procedures and pregnancy, third-trimester level, no instrumental delivery, postpartum monitoring up to 35 days, cord blood testing; cardiovascular care.'
    },
    f9VanGalen: {
      title: 'A new hemophilia carrier nomenclature to define hemophilia in women and girls: communication from the SSC of the ISTH',
      label: 'van Galen et al. · J Thromb Haemost 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8361713/',
      type: 'International nomenclature statement',
      note: 'Five categories by factor level and bleeding history; ISTH-BAT cutoff above 5 in women; median carrier level 0.60 IU/mL and 28% below 0.40 IU/mL; bleeding in some carriers above 0.50 IU/mL.'
    },
    f9ClinGenAction: {
      title: 'Hemophilia A and B: Actionability Adult Summary Report (AC044)',
      label: 'ClinGen · Hemophilia actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC044',
      type: 'Evidence summary',
      note: 'Version 1.1.2, under revision, assertion pending; literature search July 2016. All affected males; about 10% of carriers below 35% factor IX; postpartum hemorrhage 22% primary and 11% secondary; HTC mortality RR 0.6; identification card, hepatitis A and B vaccination, preventive dental care, avoidance of aspirin, NSAIDs, intramuscular injections, and contact sports.'
    },
    f9Plug: {
      title: 'Bleeding in carriers of hemophilia',
      label: 'Plug et al. · Blood 2006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16551972/',
      type: 'Cross-sectional cohort study',
      note: 'Abstract read. 274 Dutch carriers of hemophilia A or B: median factor level 0.60 IU/mL; levels from 0.60 down to 0.05 IU/mL increasingly associated with bleeding after small wounds, tooth extraction, tonsillectomy, and operations, including at 0.41–0.60 IU/mL.'
    },
    f9CarrierLevels: {
      title: 'Identifying hemophilia B carriers: utility of aPTT, factor IX levels and ratios of factor IX to other vitamin K dependent factors',
      label: 'Haemophilia 2024 · Hemophilia B carriers',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38924261/',
      type: 'Retrospective single-centre cohort',
      note: 'Abstract read. 72 hemophilia B carriers: median factor IX 57 IU/dL (IQR 43–74); 15 (21%) at 10–40 IU/dL; aPTT and factor IX unreliable for diagnosing carrier status.'
    },
    f9Weyand: {
      title: 'Health issues in women and girls affected by haemophilia with a focus on nomenclature, heavy menstrual bleeding, and musculoskeletal issues',
      label: 'Weyand et al. · Haemophilia 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9321707/',
      type: 'Narrative review',
      note: 'Heavy menstrual bleeding in 64% of carriers; ferritin below 30 µg/L suggests iron deficiency; hormonal and tranexamic acid treatment; NSAIDs not recommended; one-stage factor IX assay for hemophilia B carriers.'
    },
    f9Ranalli: {
      title: 'Focus on women with hemophilia and carriers: how to address all the existing gaps in diagnosis and care',
      label: 'Ranalli et al. · J Clin Med 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13467494/',
      type: 'Narrative review',
      note: 'Postpartum hemorrhage in about one-third of carrier pregnancies; hemarthroses in 4–19% of carriers; musculoskeletal symptoms 53.5% versus 3.3%; heavy menstrual bleeding and iron deficiency data, mostly hemophilia A.'
    },
    f9PregnancyLevels: {
      title: 'Contrary to current guidance, antenatal factor IX levels increase in female carriers of hemophilia B',
      label: 'J Thromb Haemost 2026 · Irish carriers',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41786034/',
      type: 'Registry cohort study',
      note: 'Abstract read. 49 hemophilia B carriers, 87 pregnancies: mean factor IX 0.54 IU/mL at baseline versus 0.89 IU/mL antepartum.'
    },
    f9Simioni: {
      title: 'X-linked thrombophilia with a mutant factor IX (factor IX Padua)',
      label: 'Simioni et al. · NEJM 2009',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19846852/',
      type: 'Case report with functional study',
      note: 'Abstract read. Juvenile thrombophilia with factor IX R338L (p.Arg384Leu): normal factor IX protein, clotting activity about 8 times normal; recombinant protein 5–10 times the specific activity of wild type.'
    },
    f9ClinGenPadua: {
      title: 'ClinGen gene-disease validity: F9 and thrombophilia, X-linked, due to factor 9 defect',
      label: 'ClinGen · F9 thrombophilia (limited)',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_9b3a7f2c-a07a-4a10-b1f7-78642ebdaa5d-2023-11-06T170000.000Z',
      type: 'Gene curation',
      note: 'Limited, X-linked, Hemostasis/Thrombosis GCEP, November 6, 2023; gain-of-function p.Arg384Leu; one scored proband with deep vein thrombosis at 23 years.'
    },
    f9ClinVarPadua: {
      title: 'ClinVar: NM_000133.4(F9):c.1151G>T (p.Arg384Leu)',
      label: 'ClinVar · VCV000010668',
      url: 'https://www.ncbi.nlm.nih.gov/clinvar/variation/10668/',
      type: 'Variant database',
      note: 'Read through the NCBI E-utilities summary. Single pathogenic assertion for X-linked thrombophilia, last evaluated 2009, no assertion criteria provided.'
    },
    f9Beqvez: {
      title: 'Pfizer discontinues Beqvez hemophilia B gene therapy',
      label: 'NBDF · Beqvez withdrawal 2025',
      url: 'https://www.bleeding.org/news/pfizer-discontinues-beqvez-hemophilia-b-gene-therapy',
      type: 'Patient organization news report',
      note: 'National Bleeding Disorders Foundation, February 25, 2025: Pfizer ceased global development and commercialization of fidanacogene elaparvovec (Beqvez), FDA-approved in spring 2024. Read in full October 2026.'
    },
    f9Panel: {
      title: 'Invitae Comprehensive Genetic Risk Panel, test 16001: gene roster and assay limits',
      label: 'Invitae · Test 16001',
      url: 'https://www.invitae.com/providers/test-catalog/test-16001',
      type: 'Laboratory test catalog',
      note: 'F9 transcript NM_000133.3, full sequencing and deletion/duplication analysis, no listed limits; only pathogenic and likely pathogenic variants reported. Captured October 22, 2026.'
    }
  }
};
