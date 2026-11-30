// F11 record for the Aleron genetic reference (Invitae test 16001). Semidominant gene:
// the page describes one affected copy (partial deficiency); two copies (severe deficiency) sit under Other genotype.
// Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'F11',
  meta: {
    full: 'Coagulation factor XI',
    sub: 'Factor XI deficiency',
    tags: 'factor XI deficiency hemophilia C haemophilia C Rosenthal syndrome bleeding disorder Ashkenazi Jewish founder Glu117Ter Phe283Leu partial deficiency surgery dental extraction postpartum hemorrhage heavy menstrual bleeding'
  },
  genotype: 'Heterozygous',
  summary: 'One F11 variant usually leaves factor XI at about half of normal. Many carriers never bleed, but some bleed after mucosal surgery or dental work, with heavy periods, or after childbirth; the bleeding history predicts this better than the level.',
  table: {
    caption: 'Bleeding risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'bleeding',
        name: 'Bleeding tendency on history',
        women: { freq: '20–48%', odds: '2.6' },
        men: { freq: '20–48%', odds: '2.6' }
      },
      {
        id: 'surgery',
        name: 'Excessive bleeding after surgery',
        women: { freq: 'About 33%', odds: 'Not established' },
        men: { freq: 'About 33%', odds: 'Not established' }
      },
      { id: 'hmb', name: 'Heavy menstrual bleeding', women: { freq: '59%', odds: 'Not available' }, men: null },
      { id: 'pph', name: 'Postpartum hemorrhage', women: { freq: '16–22%', odds: 'Not available' }, men: null },
      {
        id: 'cvd',
        name: 'Cardiovascular events (lower risk)',
        women: { freq: 'Not available', odds: 'Not available', preliminary: true },
        men: { freq: 'Not available', odds: 'Not available', preliminary: true }
      },
      {
        id: 'vte',
        name: 'Venous thromboembolism (lower risk)',
        women: { freq: 'Not available', odds: 'Not available', preliminary: true },
        men: { freq: 'Not available', odds: 'Not available', preliminary: true }
      }
    ],
    note: 'Share of heterozygotes in family or clinic cohorts; in the menstrual and postpartum rows, share of factor XI-deficient women (partial and severe deficiency pooled). The bleeding, surgery, cardiovascular, and venous thromboembolism rows pool both sexes. OR versus relatives of normal genotype; its CI includes 1. † Defined by factor XI activity, not genotype.'
  },
  riskDetails: {
    notes: [
      'Kindreds were found through a bleeding relative, so a carrier found by panel testing may sit at the low end. Menstrual and obstetric figures pool partial and severe deficiency; the other figures pool both sexes.'
    ],
    sections: [
      {
        title: 'Bleeding tendency on history',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 45 Israeli families: 20% of 46 heterozygotes versus 9% of 47 normal relatives; OR 2.6 (95% CI 0.8–9.0); homozygotes or compound heterozygotes OR 13 (95% CI 3.8–45). 30 North West England kindreds (20 non-Jewish): 48% of heterozygotes, with more menstrual problems, bruising, and bleeding after tonsillectomy and dental extraction. Range 20–50%; two UK clinic series of 128 cases: about 65% asymptomatic. Blood group O and lower factor VIII and von Willebrand factor were more common in those who bled.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 45 Israeli families: 20% of 46 heterozygotes versus 9% of 47 normal relatives; OR 2.6 (95% CI 0.8–9.0); homozygotes or compound heterozygotes OR 13 (95% CI 3.8–45). 30 North West England kindreds (20 non-Jewish): 48% of heterozygotes, with more menstrual problems, bruising, and bleeding after tonsillectomy and dental extraction. Range 20–50%; two UK clinic series of 128 cases: about 65% asymptomatic. Blood group O and lower factor VIII and von Willebrand factor were more common in those who bled.'
          }
        ],
        sources: [ 'f11Brenner', 'f11BoltonMaggs1995', 'f11ClinGenAction', 'f11Ukhcdo' ]
      },
      {
        title: 'Excessive bleeding after surgery',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: A third of heterozygotes in 24 kindreds (164 people), including 6 with factor XI above 50 u/dL; more common after mucosal operations.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: A third of heterozygotes in 24 kindreds (164 people), including 6 with factor XI above 50 u/dL; more common after mucosal operations.'
          }
        ],
        sources: [ 'f11BoltonMaggs1988', 'f11Brenner' ]
      },
      {
        title: 'Heavy menstrual bleeding',
        rows: [
          {
            label: 'Women',
            text: '59% of factor XI-deficient women, partial and severe deficiency pooled, versus about 10% of the general population. Systematic review of 27 observational studies (372 women, mostly factor XI 20 IU/dL or above): 7–67% across studies.'
          }
        ],
        sources: [ 'f11Wheeler2016', 'f11Wiewel' ]
      },
      {
        title: 'Postpartum hemorrhage',
        rows: [
          {
            label: 'Women',
            text: '16–22% of deliveries, homozygotes and heterozygotes together. Bleeding phenotype: relative risk 7.2 (95% CI 1.99–25.90) for obstetric bleeding. Systematic review of observational studies: 90 of 498 deliveries (18%); 19% (84 of 432) without prophylaxis and 9% (6 of 66) with it, prophylaxis not randomized. 252 procedures including 206 deliveries: personal bleeding history OR 5.92; each 10 U/dL rise in factor XI, OR 0.72.'
          }
        ],
        sources: [ 'f11ClinGenAction', 'f11UkhcdoObstetric', 'f11Wheeler2020', 'f11Wiewel', 'f11BloodAdv' ]
      },
      {
        title: 'Cardiovascular events (lower risk) †',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10,193 Israeli adults: adjusted HR for myocardial infarction, stroke, or TIA 0.52 (95% CI 0.31–0.87) at activity 30–50% and 0.57 (95% CI 0.35–0.93) at 30% or below, versus above 50%. Smaller cohort: HR 0.55 (95% CI 0.13–2.36), not significant.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10,193 Israeli adults: adjusted HR for myocardial infarction, stroke, or TIA 0.52 (95% CI 0.31–0.87) at activity 30–50% and 0.57 (95% CI 0.35–0.93) at 30% or below, versus above 50%. Smaller cohort: HR 0.55 (95% CI 0.13–2.36), not significant.'
          }
        ],
        sources: [ 'f11Preis', 'f11Maccabi' ]
      },
      {
        title: 'Venous thromboembolism (lower risk) †',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Adjusted HR 0.26 (95% CI 0.08–0.84) for activity below 50%; smaller cohort HR 0.45 (95% CI 0.06–3.47), not significant.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Adjusted HR 0.26 (95% CI 0.08–0.84) for activity below 50%; smaller cohort HR 0.45 (95% CI 0.06–3.47), not significant.'
          }
        ],
        sources: [ 'f11Preis', 'f11Maccabi' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Measure factor XI and bleeding history here; refer for a hematology plan.',
      summary: 'Every surgeon, dentist, and obstetric team works from the hematology plan.',
      steps: [
        {
          title: 'Measure factor XI and bleeding history',
          decision: 'Record both; the history predicts procedural bleeding better.',
          actions: [
            [
              'At result',
              'Factor XI activity, aPTT, PT, full blood count, and von Willebrand factor studies, plus a structured bleeding history (such as ISTH-BAT) covering surgery, dental extraction, childbirth, and menstruation. Heterozygotes usually have 50–65% of normal (mean 57 u/dL against 96 u/dL in one family study).',
              [ 'f11ClinGenAction', 'f11BoltonMaggs1988', 'f11Wheeler2016', 'f11BloodAdv' ]
            ],
            [
              'Prior bleeding after surgery, dental extraction, or childbirth, or heavy periods',
              'Treat as a bleeder whatever the level.',
              [ 'f11BloodAdv', 'f11Wheeler2020' ]
            ],
            [
              'Bleeding out of proportion to the level',
              'Look for a second defect such as low von Willebrand factor or a platelet function disorder.',
              [ 'f11ClinGenAction', 'f11BoltonMaggs1995' ]
            ],
            [
              'Factor XI below about 20% of normal',
              'Ask the laboratory about a second variant; some heterozygous missense variants are dominant-negative and give near-severe levels. Manage as severe deficiency with hematology.',
              [ 'f11Wheeler2016', 'f11ClinGenValidity' ]
            ]
          ]
        },
        {
          title: 'Refer for a written bleeding plan',
          decision: 'Hematology sets hemostatic choices; send the plan with every referral.',
          actions: [
            [
              'Every heterozygote',
              'Refer to a hematologist or bleeding disorder center for a plan based on level and bleeding history (strongly actionable).',
              [ 'f11ClinGenAction', 'f11Ukhcdo' ]
            ],
            [
              'Minor bleeding or minor procedures',
              'Usually tranexamic acid.',
              [ 'f11ClinGenAction', 'f11Wheeler2016' ]
            ],
            [
              'Major surgery or serious bleeding, higher-risk patient (factor XI below 10 IU/dL, another coagulopathy, a personal bleeding history, or dental, oropharyngeal, or genitourinary surgery)',
              'Hematology may give factor XI concentrate or plasma to keep the trough above 40% of normal for at least 7 days after surgery at high-fibrinolytic sites; concentrate is dosed conservatively (thrombosis mainly above 30 U/kg) and not combined with tranexamic acid.',
              [ 'f11ClinGenAction', 'f11Wheeler2016', 'f11Wheeler2020' ]
            ]
          ]
        },
        {
          title: 'Plan procedures and medicines',
          decision: 'Book no procedure without the hematology plan.',
          actions: [
            [
              'Surgery in the mouth, nose, tonsils, or urinary tract',
              'Higher risk from high fibrinolytic activity; book only after hematology sets cover.',
              [ 'f11Wheeler2016', 'f11Brenner', 'f11Asakai' ]
            ],
            [
              'Dental extraction or skin biopsy',
              'Antifibrinolytic cover (tranexamic or aminocaproic acid), started before and continued about 7 days. Hematology decides whether nerve blocks need factor cover.',
              [ 'f11Wheeler2016', 'f11ClinGenAction' ]
            ],
            [
              'Pain or inflammation',
              'Avoid NSAIDs, especially with a bleeding history.',
              [ 'f11ClinGenAction' ]
            ],
            [
              'Indication for antiplatelet or anticoagulant therapy',
              'Do not withhold it on assumed protection; the lower thrombotic rates are observational. Choose drug and intensity with hematology if there is a bleeding history.',
              [ 'f11Preis', 'f11ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Plan menstrual care and delivery',
          decision: 'Hematology, obstetrics, and anesthesia share one written plan by the third trimester.',
          actions: [
            [
              'Heavy menstrual bleeding',
              'Tranexamic acid, hormonal contraception, or desmopressin, with hematology and gynecology.',
              [ 'f11ClinGenAction' ]
            ],
            [
              'Planning pregnancy or at booking',
              'Refer to hematology and maternal-fetal medicine, ideally before conception. Measure factor XI at booking, at 28–32 weeks, and before invasive procedures; file a delivery plan by 32 weeks.',
              [ 'f11ClinGenAction', 'f11Wheeler2020', 'f11UkhcdoObstetric' ]
            ],
            [
              'Epidural or spinal anesthesia',
              'No international threshold. UK guidance (RCOG and UKHCDO): avoid neuraxial block with a bleeding phenotype, an unclear phenotype, or a severely reduced level unless corrected; with no bleeding phenotype, counsel on risks and benefits with or without factor replacement. With no bleeding history, French proposals allow neuraxial block at factor XI 30 IU/dL or above (314-pregnancy study). Anesthesia and hematology decide.',
              [ 'f11ClinGenAction', 'f11FrenchNeuraxial', 'f11Wheeler2020' ]
            ],
            [
              'Delivery',
              'Consider tranexamic acid after delivery; concentrate or plasma only for severe deficiency or a bleeding history.',
              [ 'f11ClinGenAction', 'f11Wheeler2020' ]
            ],
            [
              'Both parents carry an F11 variant',
              'The baby may have severe deficiency: avoid operative vaginal delivery and fetal scalp electrodes, and hold pressure after newborn intramuscular injections. Testing may wait until about 6 months.',
              [ 'f11Wheeler2020' ]
            ]
          ]
        },
        {
          title: 'Test relatives and partner',
          decision: "The partner's result matters most for children.",
          actions: [
            [
              'Parents, siblings, and children',
              'Offer familial variant testing or a factor XI level; each child has a 50% chance of inheriting it.',
              [ 'f11BoltonMaggs1988', 'f11ClinGenValidity' ]
            ],
            [
              'Partner, especially Ashkenazi Jewish',
              'Offer testing before pregnancy; if both carry a variant, each child has a 25% chance of severe deficiency. In Ashkenazi Jews, p.Glu117Ter (type II) and p.Phe283Leu (type III) make up over 90% of abnormal alleles; about 8–9% are heterozygous and 1 in 450 severely deficient.',
              [ 'f11Wheeler2016', 'f11ClinGenAction', 'f11Asakai' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Measure factor XI and bleeding history here; refer for a hematology plan.',
      summary: 'Every surgeon and dentist works from the hematology plan.',
      steps: [
        {
          title: 'Measure factor XI and bleeding history',
          decision: 'Record both; the history predicts procedural bleeding better.',
          actions: [
            [
              'At result',
              'Factor XI activity, aPTT, PT, full blood count, and von Willebrand factor studies, plus a structured bleeding history (such as ISTH-BAT) covering surgery and dental extraction. Heterozygotes usually have 50–65% of normal (mean 57 u/dL against 96 u/dL in one family study).',
              [ 'f11ClinGenAction', 'f11BoltonMaggs1988', 'f11Wheeler2016', 'f11BloodAdv' ]
            ],
            [
              'Prior bleeding after surgery or dental extraction',
              'Treat as a bleeder whatever the level.',
              [ 'f11BloodAdv', 'f11Wheeler2020' ]
            ],
            [
              'Bleeding out of proportion to the level',
              'Look for a second defect such as low von Willebrand factor or a platelet function disorder.',
              [ 'f11ClinGenAction', 'f11BoltonMaggs1995' ]
            ],
            [
              'Factor XI below about 20% of normal',
              'Ask the laboratory about a second variant; some heterozygous missense variants are dominant-negative and give near-severe levels. Manage as severe deficiency with hematology.',
              [ 'f11Wheeler2016', 'f11ClinGenValidity' ]
            ]
          ]
        },
        {
          title: 'Refer for a written bleeding plan',
          decision: 'Hematology sets hemostatic choices; send the plan with every referral.',
          actions: [
            [
              'Every heterozygote',
              'Refer to a hematologist or bleeding disorder center for a plan based on level and bleeding history (strongly actionable).',
              [ 'f11ClinGenAction', 'f11Ukhcdo' ]
            ],
            [
              'Minor bleeding or minor procedures',
              'Usually tranexamic acid.',
              [ 'f11ClinGenAction', 'f11Wheeler2016' ]
            ],
            [
              'Major surgery or serious bleeding, higher-risk patient (factor XI below 10 IU/dL, another coagulopathy, a personal bleeding history, or dental, oropharyngeal, or genitourinary surgery)',
              'Hematology may give factor XI concentrate or plasma to keep the trough above 40% of normal for at least 7 days after surgery at high-fibrinolytic sites; concentrate is dosed conservatively (thrombosis mainly above 30 U/kg) and not combined with tranexamic acid.',
              [ 'f11ClinGenAction', 'f11Wheeler2016', 'f11Wheeler2020' ]
            ]
          ]
        },
        {
          title: 'Plan procedures and medicines',
          decision: 'Book no procedure without the hematology plan.',
          actions: [
            [
              'Surgery in the mouth, nose, tonsils, or urinary tract, including prostate',
              'Higher risk from high fibrinolytic activity; book only after hematology sets cover.',
              [ 'f11Wheeler2016', 'f11Brenner', 'f11Asakai' ]
            ],
            [
              'Dental extraction or skin biopsy',
              'Antifibrinolytic cover (tranexamic or aminocaproic acid), started before and continued about 7 days. Hematology decides whether nerve blocks need factor cover.',
              [ 'f11Wheeler2016', 'f11ClinGenAction' ]
            ],
            [
              'Pain or inflammation',
              'Avoid NSAIDs, especially with a bleeding history.',
              [ 'f11ClinGenAction' ]
            ],
            [
              'Indication for antiplatelet or anticoagulant therapy',
              'Do not withhold it on assumed protection; the lower thrombotic rates are observational. Choose drug and intensity with hematology if there is a bleeding history.',
              [ 'f11Preis', 'f11ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Test relatives and partner',
          decision: "The partner's result matters most for children.",
          actions: [
            [
              'Parents, siblings, and children',
              'Offer familial variant testing or a factor XI level; each child has a 50% chance of inheriting it.',
              [ 'f11BoltonMaggs1988', 'f11ClinGenValidity' ]
            ],
            [
              'Partner, especially Ashkenazi Jewish',
              'Offer testing before pregnancy; if both carry a variant, each child has a 25% chance of severe deficiency. In Ashkenazi Jews, p.Glu117Ter (type II) and p.Phe283Leu (type III) make up over 90% of abnormal alleles; about 8–9% are heterozygous and 1 in 450 severely deficient.',
              [ 'f11Wheeler2016', 'f11ClinGenAction', 'f11Asakai' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No surveillance schedule. Measure levels at diagnosis, in pregnancy, and before procedures.',
    sources: [ 'f11ClinGenAction' ]
  },
  otherGuidance: {
    title: 'Other condition guidance',
    items: [
      {
        name: 'Lower thrombotic risk',
        text: 'Severe deficiency is linked to fewer ischemic strokes but not fewer myocardial infarctions. Do not change cardiovascular prevention for these observational findings.',
        sources: [ 'f11Preis', 'f11Salomon2008' ]
      }
    ]
  },
  closingNote: 'If hematology already manages the deficiency, confirm its written plan and keep one record.',
  details: [
    {
      title: 'Severity',
      text: 'Bleeding is usually moderate and provoked: dental extraction, surgery, trauma, circumcision, or childbirth. Intracranial bleeding is very uncommon.',
      sources: [ 'f11ClinGenAction', 'f11Wheeler2016' ]
    },
    {
      title: 'Level and bleeding',
      text: 'Weak correlation (r = −0.36). In 252 procedures, a level above 40 U/dL predicted lower bleeding risk with 75% specificity and 47% sensitivity. Bleeding varies within a person and family.',
      sources: [ 'f11Brenner', 'f11BloodAdv', 'f11ClinGenAction' ]
    },
    {
      title: 'Population',
      text: 'Ashkenazi heterozygote frequency about 5–9% (8–9% in ClinGen); severe deficiency about 1 in 450. Present in all populations. Founders: p.Glu117Ter in Ashkenazi, Iraqi, and other Middle Eastern Jews and Arabs; p.Cys38Arg in French Basques; p.Cys128Ter in the UK. Severe deficiency elsewhere: about 1 per million.',
      sources: [ 'f11Wheeler2016', 'f11Wheeler2020', 'f11ClinGenAction' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive, semidominant (2019). Some heterozygous missense variants are dominant-negative and give levels near the severe range.',
      sources: [ 'f11ClinGenValidity' ]
    },
    {
      title: 'Treatment if bleeding occurs',
      text: 'Tranexamic acid for mucosal and minor bleeding; plasma or concentrate for serious bleeding or major surgery. Concentrate has caused thrombosis, mostly in older patients and above 30 U/kg. Low-dose recombinant factor VIIa is an option, especially with an inhibitor.',
      sources: [ 'f11Wheeler2016', 'f11Wheeler2020' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan on this page. Severe deficiency, usually below 15–20% of normal: about 1% with two type II variants, 3% with type II and III, 10% with two type III. Bleeding in 58% (OR 13, 95% CI 3.8–45); over 60% bleed after tooth extraction, tonsillectomy, nasal, or urologic surgery without replacement. About 30% with two type II variants develop an inhibitor after plasma or concentrate; screen previously treated patients before surgery or childbirth. UKHCDO: prophylaxis below 15% from induction or before surgery, for 3–4 days after vaginal and 6–7 days after cesarean delivery; excessive delivery bleeding 16–30% below 15 IU/dL. Fewer ischemic strokes (1 observed versus 8.56 expected in 115 patients aged 45 years or older). All hemostatic decisions go through hematology.',
    sources: [
      'f11Asakai',
      'f11Brenner',
      'f11Wheeler2016',
      'f11Wheeler2020',
      'f11UkhcdoObstetric',
      'f11ClinGenAction',
      'f11Salomon2008'
    ]
  },
  notes: [
    'No GeneReviews chapter on factor XI deficiency was found. The UKHCDO rare coagulation disorders guideline (Mumford et al. 2014) and the UKHCDO obstetric and gynecological guideline (Lee et al. 2006) were not opened (publisher bot check); their recommendations were read through the ClinGen adult actionability report and Wheeler, Hemingway, and Gailani (2020). The RCOG Green-top Guideline No. 71 (2017) was likewise read only as summarized by ClinGen.',
    'This page describes one affected copy because ClinGen curates F11 as semidominant and heterozygotes have real, if variable, bleeding risk. Most bleeding studies come from families ascertained through a bleeding relative and pool women and men, so a panel-found heterozygote without a bleeding history may be at lower risk than the table suggests.',
    'Neuraxial anesthesia thresholds differ: no international consensus exists; French proposals use 30 IU/dL and some centers give prophylaxis below 15 IU/dL. Primary studies other than those named were read as abstracts. Figures are proportions in the cited cohorts, not remaining risk at the patient’s current age; an unestablished value does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'f11ClinGenAction',
    'f11Ukhcdo',
    'f11UkhcdoObstetric',
    'f11Wheeler2020',
    'f11ClinGenValidity',
    'f11FrenchNeuraxial'
  ],
  sources: {
    f11ClinGenAction: {
      title: 'Factor XI Deficiency: Actionability Adult Summary Report (AC153)',
      label: 'ClinGen · Factor XI actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC153',
      type: 'Evidence summary',
      note: 'Version 1.2.3, strong actionability; literature search July 2018. Heterozygosity 8–9% in Ashkenazi Jews; 20–50% of partially deficient people bleed; about 65% asymptomatic in UK series; postpartum hemorrhage 16–22%; RR 7.2 with a bleeding phenotype; hematology management plan; tranexamic acid, plasma, and concentrate; NSAIDs contraindicated; pregnancy testing at booking and third trimester; no surveillance guidance. Summarizes UKHCDO 2014, UKHCDO 2006, and RCOG 2017.'
    },
    f11ClinGenValidity: {
      title: 'ClinGen gene-disease validity: F11 and congenital factor XI deficiency',
      label: 'ClinGen · F11 validity (definitive)',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_a57ba9d9-45c5-48bc-b939-7593f67a86ed-2019-10-23T160000.000Z',
      type: 'Gene curation',
      note: 'Definitive, semidominant, Hemostasis/Thrombosis GCEP, October 23, 2019; biallelic loss of function and monoallelic dominant-negative variants curated as one disease.'
    },
    f11Ukhcdo: {
      title: 'Guideline for the diagnosis and management of the rare coagulation disorders: a UKHCDO guideline on behalf of the British Committee for Standards in Haematology (Mumford et al., Br J Haematol 2014;167:304–326)',
      label: 'UKHCDO · Rare coagulation disorders 2014',
      url: 'https://doi.org/10.1111/bjh.13058',
      type: 'UK clinical guideline',
      note: 'Not opened (publisher bot check). Cited for factor XI management planning and the UK series with about 65% asymptomatic, as summarized in ClinGen AC153.'
    },
    f11UkhcdoObstetric: {
      title: 'The obstetric and gynaecological management of women with inherited bleeding disorders: review with guidelines produced by a taskforce of UKHCDO (Lee et al., Haemophilia 2006;12:301–336)',
      label: 'UKHCDO · Obstetric bleeding disorders 2006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16834731/',
      type: 'UK clinical guideline',
      note: 'Not opened. Prophylaxis below 15% at delivery continued 3–4 days after vaginal and 6–7 days after cesarean delivery (as summarized in Wheeler 2020); 16–30% delivery bleeding risk below 15 IU/dL and postpartum hemorrhage figures (as summarized in ClinGen AC153).'
    },
    f11Wheeler2016: {
      title: 'Why factor XI deficiency is a clinical concern',
      label: 'Wheeler and Gailani · Expert Rev Hematol 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4950943/',
      type: 'Narrative review',
      note: 'Severe below 15–20% of normal; heterozygotes 50–65%; Ashkenazi allele frequencies and 1 in 450 severe; bleeding above 60% at high-fibrinolytic sites without replacement in severe deficiency; menorrhagia 59% versus 10%; inhibitors in about 30% of type II homozygotes; antifibrinolytic dental cover for 7 days; concentrate thrombosis and dosing.'
    },
    f11Wheeler2020: {
      title: 'The clinical management of factor XI deficiency in pregnant women',
      label: 'Wheeler et al. · Expert Rev Hematol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7605282/',
      type: 'Narrative review with management suggestions',
      note: 'Prepregnancy hematology and maternal-fetal medicine referral; factor XI at 28–32 weeks and plan by 32 weeks; inhibitor testing after blood product exposure in severe deficiency; UKHCDO prophylaxis durations; postpartum hemorrhage 19% without and 9% with prophylaxis; no consensus neuraxial threshold; newborn precautions.'
    },
    f11Brenner: {
      title: 'Bleeding predictors in factor-XI-deficient patients',
      label: 'Brenner et al. · Blood Coagul Fibrinolysis 1997',
      url: 'https://pubmed.ncbi.nlm.nih.gov/9491269/',
      type: 'Family cohort study',
      note: 'Abstract read. 45 Israeli families: bleeding in 58% of homozygotes or compound heterozygotes (OR 13, 95% CI 3.8–45), 20% of heterozygotes (OR 2.6, 0.8–9.0), and 9% of relatives of normal genotype; bleeding more common after mucosal surgery.'
    },
    f11BoltonMaggs1988: {
      title: 'Inheritance and bleeding in factor XI deficiency',
      label: 'Bolton-Maggs et al. · Br J Haematol 1988',
      url: 'https://pubmed.ncbi.nlm.nih.gov/3408688/',
      type: 'Family cohort study',
      note: 'Abstract read. 24 kindreds, 164 people: heterozygote mean factor XI 57 u/dL versus normal mean 96 u/dL; a third of heterozygotes bled excessively after surgery; poor level-bleeding correlation.'
    },
    f11BoltonMaggs1995: {
      title: 'Definition of the bleeding tendency in factor XI-deficient kindreds: a clinical and laboratory study',
      label: 'Bolton-Maggs et al. · Thromb Haemost 1995',
      url: 'https://pubmed.ncbi.nlm.nih.gov/7792729/',
      type: 'Family cohort study',
      note: 'Abstract read. 172 members of 30 kindreds (20 non-Jewish): 48% of heterozygotes had a bleeding tendency; more menstrual, bruising, tonsillectomy, and dental bleeding than in relatives without deficiency.'
    },
    f11Asakai: {
      title: 'Factor XI deficiency in Ashkenazi Jews in Israel',
      label: 'Asakai et al. · NEJM 1991',
      url: 'https://pubmed.ncbi.nlm.nih.gov/2052060/',
      type: 'Clinical genetic study',
      note: 'Abstract read. Type II and III variants account for 49% and 47% of alleles in severe deficiency; mean factor XI 1.2% (II/II), 3.3% (II/III), and 9.7% (III/III); more bleeding after surgery at sites with high local fibrinolysis.'
    },
    f11BloodAdv: {
      title: 'Obstetric and perioperative management of patients with factor XI deficiency: a retrospective observational study',
      label: 'Blood Adv 2023 · Factor XI procedures',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10189368/',
      type: 'Retrospective cohort study',
      note: 'Abstract read. 198 patients, 252 procedures: personal bleeding history OR 5.92; OR 0.72 per 10 U/dL rise in factor XI; level above 40 U/dL specificity 75%, sensitivity 47%; no neuraxial hematomas.'
    },
    f11FrenchNeuraxial: {
      title: 'Perioperative management and neuraxial analgesia in women with factor XI deficiency (<60 IU/dL): a French multicenter observational study of 314 pregnancies',
      label: 'Res Pract Thromb Haemost 2024 · French cohort',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11245963/',
      type: 'Multicenter observational study',
      note: 'Abstract read. Supports a 30 IU/dL factor XI threshold for neuraxial analgesia, as in French proposals of August 2023.'
    },
    f11Wiewel: {
      title: 'Gynaecological and obstetrical bleeding in women with factor XI deficiency: a systematic review',
      label: 'Wiewel-Verschueren et al. · Haemophilia 2016',
      url: 'https://europepmc.org/article/MED/26634881',
      type: 'Systematic review of observational studies',
      note: 'Abstract read (Haemophilia 2016;22:188–195, PMID 26634881). 27 studies, 372 women, mostly factor XI 20 IU/dL or above: heavy menstrual bleeding 7–67%; postpartum hemorrhage 90 of 498 deliveries (18%), 9% (6 of 66) with prophylaxis versus 19% (84 of 432) without; no interventional studies.'
    },
    f11Preis: {
      title: 'Factor XI deficiency is associated with lower risk for cardiovascular and venous thromboembolism events',
      label: 'Preis et al. · Blood 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28039189/',
      type: 'Historical cohort study',
      note: 'Abstract read. 10,193 Israeli adults: cardiovascular HR 0.52 (30–50% activity) and 0.57 (30% or below); venous thromboembolism HR 0.26 below 50%.'
    },
    f11Maccabi: {
      title: 'The association between factor XI deficiency and the risk of bleeding, cardiovascular, and venous thromboembolic events',
      label: 'Thromb Haemost 2022 · Maccabi cohort',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9197592/',
      type: 'Retrospective cohort study',
      note: 'Abstract read. Nonsignificant lower cardiovascular (aHR 0.55) and venous thromboembolism (aHR 0.45) risk; higher severe and clinically relevant bleeding.'
    },
    f11Salomon2008: {
      title: 'Reduced incidence of ischemic stroke in patients with severe factor XI deficiency',
      label: 'Salomon et al. · Blood 2008',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18268095/',
      type: 'Cohort study',
      note: 'Abstract read. 115 patients aged 45 years or older with factor XI below 15 U/dL: 1 ischemic stroke observed versus 8.56 expected; myocardial infarction as expected.'
    }
  }
};
