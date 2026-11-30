// PROS1 heterozygous deficiency record. Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'PROS1',
  meta: {
    full: 'Protein S',
    sub: 'Protein S deficiency',
    tags: 'Thrombophilia Protein S deficiency Venous thromboembolism VTE DVT Pulmonary embolism Pregnancy Contraception Estrogen Purpura fulminans Neonatal'
  },
  genotype: 'Heterozygous',
  summary: 'Heterozygous protein S deficiency raises the odds of a first venous thromboembolism (VTE) about fivefold and is managed as a high-risk thrombophilia.',
  table: {
    caption: 'Venous thromboembolism risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Absolute risk (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'first-vte',
        name: 'First VTE, per year',
        women: { risk: '1.90%', odds: '5.37' },
        men: { risk: '1.90%', odds: '5.37' }
      },
      {
        id: 'recurrence',
        name: 'Recurrent VTE after a first VTE, per year off anticoagulation',
        women: { risk: 'Not available', odds: '2.52', preliminary: true },
        men: { risk: 'Not available', odds: '2.52', preliminary: true }
      },
      {
        id: 'pregnancy-fh',
        name: 'Pregnancy-associated VTE, per pregnancy, family history of VTE',
        women: { risk: '4.8%', odds: '7.0 (all pregnancies)' },
        men: null
      },
      {
        id: 'pregnancy-nofh',
        name: 'Pregnancy-associated VTE, per pregnancy, no family history',
        women: { risk: '0.5%', odds: '7.0 (all pregnancies)' },
        men: null
      },
      {
        id: 'coc',
        name: 'VTE during combined oral contraceptive use, per year',
        women: { risk: 'Not available', odds: '4.88' },
        men: null
      },
      {
        id: 'hrt',
        name: 'VTE during menopausal hormone therapy',
        women: { risk: 'Not established', odds: 'Not established' },
        men: null
      }
    ],
    note: 'First-VTE rates come from relatives of people with VTE and overstate risk for a carrier found by screening. ORs compare people with the deficiency with people without it; in the contraceptive row, users with the deficiency with non-users without it. The pregnancy OR is pooled across all pregnancies, with or without a family history. † Not statistically significant.'
  },
  riskDetails: {
    notes: [ 'Deficiency was mostly defined by plasma level, not genotype.' ],
    sections: [
      {
        title: 'First VTE, per year',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 1.90% per year (95% CI 1.32–2.64%) in deficient relatives of symptomatic probands (median age 29 years); this family-cohort figure is the best primary estimate and overstates risk for a carrier found by screening. ClinGen AC137 quotes 0.7–2.0% per year in its natural-history summary and, in its penetrance section, 0.28–0.4% per year from a 2012 narrative review without traceable primary data; that range sits below the factor V Leiden rate in the same family design, so treat it as unverified. OR 5.37 (95% CI 2.70–10.67; 14 studies, 4,955 cases, 9,267 controls). ClinGen cites a higher OR of 12.1 (4.2–34.0) from six cohort studies (24.7% versus 3.34% with VTE). ASH 2023 modeled a relative risk of 5.98 (2.45–14.57) in relatives with a family history.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 1.90% per year (95% CI 1.32–2.64%) in deficient relatives of symptomatic probands (median age 29 years); this family-cohort figure is the best primary estimate and overstates risk for a carrier found by screening. ClinGen AC137 quotes 0.7–2.0% per year in its natural-history summary and, in its penetrance section, 0.28–0.4% per year from a 2012 narrative review without traceable primary data; that range sits below the factor V Leiden rate in the same family design, so treat it as unverified. OR 5.37 (95% CI 2.70–10.67; 14 studies, 4,955 cases, 9,267 controls). ClinGen cites a higher OR of 12.1 (4.2–34.0) from six cohort studies (24.7% versus 3.34% with VTE). ASH 2023 modeled a relative risk of 5.98 (2.45–14.57) in relatives with a family history.'
          }
        ],
        sources: [ 'pros1Lijfering2009', 'pros1Clingen137', 'pros1DiMinno2015', 'pros1Ash2023' ]
      },
      {
        title: 'Recurrent VTE after a first VTE †',
        rows: [
          {
            label: 'Women',
            text: 'No annual rate for protein S alone. Antithrombin, protein C, or protein S deficiency pooled: 19% at 2 years, 40% at 5 years, 55% at 10 years. OR 2.52 (95% CI 0.89–7.16; 2 studies); relative risk 1.30 (0.87–1.94).'
          },
          {
            label: 'Men',
            text: 'No annual rate for protein S alone. Antithrombin, protein C, or protein S deficiency pooled: 19% at 2 years, 40% at 5 years, 55% at 10 years. OR 2.52 (95% CI 0.89–7.16; 2 studies); relative risk 1.30 (0.87–1.94).'
          }
        ],
        sources: [ 'pros1Lijfering2009', 'pros1DiMinno2015', 'pros1Ash2023' ]
      },
      {
        title: 'Pregnancy-associated VTE, family history of VTE',
        rows: [
          {
            label: 'Women',
            text: '4.8% per pregnancy (95% credible interval 0.0–20.0%; 3 family studies, 7 VTE in 135 women): 0.9% antepartum (0.0–3.7%), 4.2% postpartum (0.7–9.4%). High-quality studies alone 3.6% (0.0–37.0%). OR 7.0 (95% credible interval 1.3–21.9) versus pregnant non-carriers or controls, pooled across case-control and cohort studies and not specific to a family history. ASH 2018 estimated 0% antepartum (0–1.46%) and 1.76% postpartum (0–5.99%) with a family history; ClinGen cites 6–7%.'
          }
        ],
        sources: [ 'pros1Croles2017', 'pros1Ash2018', 'pros1Clingen137' ]
      },
      {
        title: 'Pregnancy-associated VTE, no family history',
        rows: [
          {
            label: 'Women',
            text: '0.5% per pregnancy (95% CI 0.2–1%), against about 1 per 1000 deliveries; ASH 2018: below 1% antepartum and postpartum. With a prior VTE, 0–22% per pregnancy. OR 7.0 (95% credible interval 1.3–21.9), pooled across all pregnancies.'
          }
        ],
        sources: [ 'pros1Clingen137', 'pros1Ash2018', 'pros1Croles2017' ]
      },
      {
        title: 'VTE during combined oral contraceptive use',
        rows: [
          {
            label: 'Women',
            text: 'No rate for protein S alone. Antithrombin, protein C, or protein S deficiency pooled: 4.62% per year against 0.48% in non-deficient relatives (relative risk 9.7, 95% CI 3.0–42.4). OR 4.88 (1.39–17.10) versus non-users without the deficiency; deficiency alone 5.31.'
          }
        ],
        sources: [ 'pros1VanVlijmen2007', 'pros1Wu2005' ]
      },
      {
        title: 'VTE during menopausal hormone therapy',
        rows: [
          {
            label: 'Women',
            text: 'No study measured hormone therapy risk in this deficiency. ASH 2023 modeled it from a relative risk of 1.9 (95% CI 0.9–4.1) for a first VTE with the deficiency and 2.22 for estrogen-only or 4.28 for combined hormone therapy, and suggests avoiding hormone therapy.'
          }
        ],
        sources: [ 'pros1Ash2023' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm levels and coordinate prevention here; hematology plans risk situations and pregnancy.',
      summary: 'Avoid estrogen, give prophylaxis in risk situations, and test relatives.',
      steps: [
        {
          title: 'Confirm low protein S',
          decision: 'Measure when acquired causes are absent.',
          actions: [
            [
              'At diagnosis',
              'Free protein S antigen first, then protein S activity if free antigen is low or does not fit the history (ISTH). Clotting-based activity reads falsely high on DOACs, high-dose heparin, or lupus anticoagulant and falsely low with factor V Leiden or high factor VIII; free antigen is not affected by DOACs.',
              [ 'pros1Isth', 'pros1Panaget2023', 'pros1Khider2022', 'pros1Clingen137' ]
            ],
            [
              'Pregnant, using estrogen, on warfarin, or acutely ill',
              'Protein S falls with hormones and many acquired conditions; repeat when these have passed, or interpret with hematology.',
              [ 'pros1Ash2023', 'pros1Isth' ]
            ],
            [
              'Normal levels with a pathogenic variant',
              'Repeat and review with hematology before applying this plan.',
              [ 'pros1Isth', 'pros1Clingen137' ]
            ],
            [
              'At diagnosis',
              'Record personal VTE and VTE in first- and second-degree relatives, with ages and circumstances; family history changes pregnancy and relative-testing decisions.',
              [ 'pros1Ash2018', 'pros1Ash2023' ]
            ],
            [
              'No personal VTE',
              'Do not start long-term anticoagulation; protect risk situations instead.',
              [ 'pros1Clingen137', 'pros1Ash2023' ]
            ]
          ]
        },
        {
          title: 'Avoid estrogen',
          decision: 'Estrogen adds substantially to risk.',
          actions: [
            [
              'Combined pill, patch, or ring',
              'Do not prescribe (US MEC category 4).',
              [ 'pros1Mec2024', 'pros1Ash2023' ]
            ],
            [
              'Choosing contraception',
              'Copper IUD category 1; levonorgestrel IUD, implant, and progestin-only pill category 2; DMPA category 3. No data on progestin-only methods in this deficiency.',
              [ 'pros1Mec2024' ]
            ],
            [
              'Menopausal symptoms',
              'Avoid hormone therapy (ASH recommendation 20); offer non-hormonal treatment.',
              [ 'pros1Ash2023' ]
            ],
            [ 'Osteoporosis treatment', 'No estrogen-containing drugs.', [ 'pros1Clingen137' ] ]
          ]
        },
        {
          title: 'Refer to hematology',
          decision: 'Hematology writes the prophylaxis plan for surgery, illness, and immobility.',
          actions: [
            [
              'At diagnosis',
              'Refer. ASH groups protein S deficiency with high-risk thrombophilias; ClinGen notes this rests partly on older studies of women with recurrent VTE.',
              [ 'pros1Ash2023', 'pros1Clingen137' ]
            ]
          ]
        },
        {
          title: 'Give prophylaxis in risk situations',
          decision: 'Agent and duration set with hematology.',
          actions: [
            [
              'Immobility, minor injury, illness, or infection',
              'Pharmacological prophylaxis: ASH 2023 suggests it for carriers in these situations (very low certainty). Its estimate of about 20 fewer VTE per 1000 risk episodes applies to testing first-degree relatives with a family history of VTE, not to each carrier.',
              [ 'pros1Ash2023' ]
            ],
            [ 'Surgery', 'Perioperative injectable heparin prophylaxis.', [ 'pros1Clingen137' ] ],
            [
              'Admission, trauma, or prolonged immobility',
              'Injectable heparin prophylaxis, weighing bleeding risk.',
              [ 'pros1Clingen137' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy with hematology',
          decision: 'Family history decides postpartum prophylaxis; antepartum prophylaxis is not routine without a prior VTE.',
          actions: [
            [
              'Planning pregnancy or pregnant',
              'Refer to hematology and maternal-fetal medicine before conception. Rely on a level confirmed outside pregnancy.',
              [ 'pros1Clingen137', 'pros1Ash2023' ]
            ],
            [
              'No personal VTE, family history of VTE',
              'Postpartum prophylaxis for 6 weeks (ASH recommendation 25); no antepartum prophylaxis (recommendation 19).',
              [ 'pros1Ash2018', 'pros1Ash2023' ]
            ],
            [
              'No personal VTE, no family history',
              'No antepartum or postpartum prophylaxis (recommendations 19 and 22), unless other risk factors such as cesarean delivery.',
              [ 'pros1Ash2018' ]
            ],
            [
              'Prior VTE',
              'Hematology plans antepartum and postpartum anticoagulation.',
              [ 'pros1Clingen137' ]
            ],
            [
              'LMWH chosen',
              'Antepartum, standard prophylactic over intermediate dose; postpartum, either.',
              [ 'pros1Ash2018' ]
            ],
            [
              'Labor and delivery',
              'Consider pneumatic compression or elastic stockings from labor until walking after delivery.',
              [ 'pros1Clingen137' ]
            ]
          ]
        },
        {
          title: 'Treat a VTE with hematology',
          decision: 'Thrombophilia weighs toward indefinite anticoagulation.',
          actions: [
            [
              'Acute VTE',
              'DOAC over warfarin for most; 3–6 months of primary treatment.',
              [ 'pros1Ash2020' ]
            ],
            [
              'Warfarin chosen',
              'Start at a low dose without loading, and overlap full-dose heparin or LMWH for at least 5 days and until the INR has been 2.0 or above for at least 24 hours. Protein S deficiency predisposes to warfarin skin necrosis. New painful skin lesions in the first days suggest warfarin skin necrosis: stop warfarin, give IV vitamin K, continue heparin, and call hematology.',
              [ 'pros1Chest2012', 'pros1Osman2025' ]
            ],
            [
              'VTE provoked by a nonsurgical major transient factor, pregnancy, postpartum, or estrogen',
              'Indefinite anticoagulation suggested.',
              [ 'pros1Ash2023' ]
            ],
            [
              'Unprovoked VTE',
              'Indefinite anticoagulation unless bleeding risk is high.',
              [ 'pros1Ash2020' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'A positive result changes prophylaxis, hormone, and pregnancy decisions.',
          actions: [
            [
              'First-degree relatives',
              'Test for the familial variant, with a functional assay where helpful. Carriers get prophylaxis in risk situations and avoid estrogen.',
              [ 'pros1Ash2023' ]
            ],
            [
              'Second-degree relatives',
              'Testing is optional (ASH recommendation 14); suggested for women with a family history of VTE considering estrogen (recommendations 19 and 20).',
              [ 'pros1Ash2023' ]
            ],
            [
              'Partner also carries a PROS1 deficiency, or consanguinity',
              'Genetic counseling before pregnancy: each child has a 25% chance of severe deficiency, which can present within hours or days of birth with purpura fulminans, widespread thrombosis, or intracranial hemorrhage.',
              [ 'pros1Clingen137' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm levels and coordinate prevention here; hematology plans risk situations.',
      summary: 'Give prophylaxis in risk situations and test relatives.',
      steps: [
        {
          title: 'Confirm low protein S',
          decision: 'Measure when acquired causes are absent.',
          actions: [
            [
              'At diagnosis',
              'Free protein S antigen first, then protein S activity if free antigen is low or does not fit the history (ISTH). Clotting-based activity reads falsely high on DOACs, high-dose heparin, or lupus anticoagulant and falsely low with factor V Leiden or high factor VIII; free antigen is not affected by DOACs.',
              [ 'pros1Isth', 'pros1Panaget2023', 'pros1Khider2022', 'pros1Clingen137' ]
            ],
            [
              'Using estrogen, on warfarin, or acutely ill',
              'Protein S falls with hormones and many acquired conditions; repeat when these have passed, or interpret with hematology.',
              [ 'pros1Ash2023', 'pros1Isth' ]
            ],
            [
              'Normal levels with a pathogenic variant',
              'Repeat and review with hematology before applying this plan.',
              [ 'pros1Isth', 'pros1Clingen137' ]
            ],
            [
              'At diagnosis',
              'Record personal VTE and VTE in first- and second-degree relatives, with ages and circumstances; family history changes pregnancy and relative-testing decisions.',
              [ 'pros1Ash2018', 'pros1Ash2023' ]
            ],
            [
              'No personal VTE',
              'Do not start long-term anticoagulation; protect risk situations instead.',
              [ 'pros1Clingen137', 'pros1Ash2023' ]
            ]
          ]
        },
        {
          title: 'Refer to hematology',
          decision: 'Hematology writes the prophylaxis plan for surgery, illness, and immobility.',
          actions: [
            [
              'At diagnosis',
              'Refer. ASH groups protein S deficiency with high-risk thrombophilias; ClinGen notes this rests partly on older studies of women with recurrent VTE.',
              [ 'pros1Ash2023', 'pros1Clingen137' ]
            ]
          ]
        },
        {
          title: 'Give prophylaxis in risk situations',
          decision: 'Agent and duration set with hematology.',
          actions: [
            [
              'Immobility, minor injury, illness, or infection',
              'Pharmacological prophylaxis: ASH 2023 suggests it for carriers in these situations (very low certainty). Its estimate of about 20 fewer VTE per 1000 risk episodes applies to testing first-degree relatives with a family history of VTE, not to each carrier.',
              [ 'pros1Ash2023' ]
            ],
            [ 'Surgery', 'Perioperative injectable heparin prophylaxis.', [ 'pros1Clingen137' ] ],
            [
              'Admission, trauma, or prolonged immobility',
              'Injectable heparin prophylaxis, weighing bleeding risk.',
              [ 'pros1Clingen137' ]
            ]
          ]
        },
        {
          title: 'Treat a VTE with hematology',
          decision: 'Thrombophilia weighs toward indefinite anticoagulation.',
          actions: [
            [
              'Acute VTE',
              'DOAC over warfarin for most; 3–6 months of primary treatment.',
              [ 'pros1Ash2020' ]
            ],
            [
              'Warfarin chosen',
              'Start at a low dose without loading, and overlap full-dose heparin or LMWH for at least 5 days and until the INR has been 2.0 or above for at least 24 hours. Protein S deficiency predisposes to warfarin skin necrosis. New painful skin lesions in the first days suggest warfarin skin necrosis: stop warfarin, give IV vitamin K, continue heparin, and call hematology.',
              [ 'pros1Chest2012', 'pros1Osman2025' ]
            ],
            [
              'VTE provoked by a nonsurgical major transient factor or estrogen',
              'Indefinite anticoagulation suggested.',
              [ 'pros1Ash2023' ]
            ],
            [
              'Unprovoked VTE',
              'Indefinite anticoagulation unless bleeding risk is high.',
              [ 'pros1Ash2020' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'A positive result changes prophylaxis, hormone, and pregnancy decisions.',
          actions: [
            [
              'First-degree relatives',
              'Test for the familial variant, with a functional assay where helpful. Carriers get prophylaxis in risk situations and avoid estrogen.',
              [ 'pros1Ash2023' ]
            ],
            [
              'Second-degree relatives',
              'Testing is optional (ASH recommendation 14); suggested for women with a family history of VTE considering estrogen (recommendations 19 and 20).',
              [ 'pros1Ash2023' ]
            ],
            [
              'Partner also carries a PROS1 deficiency, or consanguinity',
              'Genetic counseling before pregnancy: each child has a 25% chance of severe deficiency, which can present within hours or days of birth with purpura fulminans, widespread thrombosis, or intracranial hemorrhage.',
              [ 'pros1Clingen137' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: { text: 'No surveillance or routine screening for an asymptomatic carrier.', sources: [ 'pros1Clingen137' ] },
  otherGuidance: {
    title: 'Other condition guidance',
    items: [
      {
        name: 'Arterial thrombosis',
        text: 'Reported; no gene-specific screening or prophylaxis.',
        sources: [ 'pros1Clingen137' ]
      },
      {
        name: 'Pregnancy complications',
        text: 'Links to fetal loss, preeclampsia, growth restriction, and abruption are controversial, from small, conflicting studies.',
        sources: [ 'pros1Clingen137' ],
        populations: [ 'women' ]
      }
    ]
  },
  closingNote: 'If a hematologist already follows the patient, confirm their written risk-situation and pregnancy plan rather than repeating the workup.',
  details: [
    {
      title: 'Severity',
      text: 'Heterozygotes are usually well until adulthood; most events follow pregnancy, surgery, immobility, or hormones. Usually leg DVT with or without pulmonary embolism; post-thrombotic syndrome and pulmonary hypertension can follow. Prognosis is good with prevention, though pulmonary embolism can be fatal.',
      sources: [ 'pros1Clingen137' ]
    },
    {
      title: 'Frequency',
      text: '0.03–1% of the general population; about 3.2% of people with thrombosis (median 2.3% in VTE).',
      sources: [ 'pros1Clingen137', 'pros1Ash2023' ]
    },
    {
      title: 'Laboratory pitfalls',
      text: 'Protein S circulates partly bound to C4b-binding protein; handling and acquired conditions change measured levels.',
      sources: [ 'pros1Isth' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive, semidominant. Older studies of women with recurrent VTE may overstate risk, and some relatives with low protein S stay well.',
      sources: [ 'pros1ClingenValidity', 'pros1Clingen137' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan on this page. Very rare severe deficiency causes thrombosis and secondary bleeding from early infancy: neonatal purpura fulminans, multifocal thrombosis, or intracranial hemorrhage within hours or days of birth. Prevalence is unknown, probably near 1 in 500,000. Hematology leads management.',
    sources: [ 'pros1Clingen137' ]
  },
  notes: [
    'Absolute risks are rates per year or per pregnancy, not lifetime risks, and most come from families with symptomatic members. Estimates for protein S deficiency vary widely between sources: the OR for a first VTE is 5.37 in a pooled case-control and cohort analysis but 12.1 in cohort studies alone, and ClinGen quotes an annual incidence of 0.7–2.0% alongside an untraced 0.28–0.4% from a 2012 narrative review (Varga and Kujovich), which this page labels unverified. Odds ratios are not multipliers of the displayed absolute risks.',
    'Guidance follows ASH 2023 for testing, relatives, hormones, and prophylaxis in minor risk situations; ASH 2018 for pregnancy; ASH 2020 for VTE treatment; US MEC 2024 for contraception; and ISTH SSC guidance for laboratory confirmation. ClinGen actionability report AC137 summarizes older ACCP, ACOG, and RCOG guidance. Warfarin initiation follows CHEST 2012 (AT9) for the parenteral overlap and Osman 2025 (narrative review of warfarin skin necrosis) for skin necrosis.',
    'Read secondhand or in part: There is no GeneReviews chapter for protein S deficiency. The ISTH protein S guidance was read as an abstract; its assay order (free antigen first, activity if low or discordant) is taken from Panaget 2023, which cites ISTH and BSH. ACOG Practice Bulletin 197 (2018) was not accessible and is not cited. ASH 2018 and ASH 2020 were read through a summarizing fetch rather than direct full text. Lijfering 2009, Di Minno 2015, and van Vlijmen 2007 were read as abstracts; Croles 2017, ASH 2023, Wu 2005, and US MEC 2024 were read in full.',
    'Invitae test 16001 lists PROS1 (NM_000313.3) with sequencing and deletion/duplication analysis. Risk estimates come from plasma-defined deficiency; a variant with normal measured levels is less certain to carry these risks.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'pros1Lijfering2009',
    'pros1Croles2017',
    'pros1Ash2023',
    'pros1Ash2018',
    'pros1Mec2024',
    'pros1Isth',
    'pros1Clingen137',
    'pros1DiMinno2015'
  ],
  sources: {
    pros1Ash2023: {
      title: 'American Society of Hematology 2023 guidelines for management of venous thromboembolism: thrombophilia testing',
      label: 'ASH · Thrombophilia testing 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10709681/',
      type: 'US clinical guideline',
      note: 'Middeldorp et al., Blood Adv 2023;7:7101–7138. Recommendations 1–23 on testing patients with VTE, relatives, and women considering hormones or pregnancy; Table 3 relative risks of recurrence and Table 4 relative risks of a first VTE by thrombophilia; read in full text.'
    },
    pros1Ash2018: {
      title: 'American Society of Hematology 2018 guidelines for management of venous thromboembolism: venous thromboembolism in the context of pregnancy',
      label: 'ASH · VTE in pregnancy 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6258928/',
      type: 'US clinical guideline',
      note: 'Bates et al., Blood Adv 2018;2:3317–3359. Recommendations 19–26 on antepartum and postpartum prophylaxis by thrombophilia and family history, the panel’s baseline risk estimates, and LMWH dosing. Read through a summarizing fetch of the PMC page because direct download showed a bot check.'
    },
    pros1Ash2020: {
      title: 'American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of deep vein thrombosis and pulmonary embolism',
      label: 'ASH · VTE treatment 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7556153/',
      type: 'US clinical guideline',
      note: 'Ortel et al., Blood Adv 2020;4:4693–4738. DOACs suggested over VKAs, 3–6 months of primary treatment, indefinite antithrombotic therapy suggested after unprovoked VTE or VTE with a chronic risk factor. Read through a summarizing fetch.'
    },
    pros1Croles2017: {
      title: 'Pregnancy, thrombophilia, and the risk of a first venous thrombosis: systematic review and bayesian meta-analysis',
      label: 'Croles et al. · BMJ 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5657463/',
      type: 'Systematic review and meta-analysis',
      note: 'BMJ 2017;359:j4452. Odds ratios (Table 1) and absolute risks per pregnancy, antepartum and postpartum, in family and non-family studies (Table 2), 36 studies; read in full text.'
    },
    pros1Lijfering2009: {
      title: 'Selective testing for thrombophilia in patients with first venous thrombosis: results from a retrospective family cohort study on absolute thrombotic risk for currently known thrombophilic defects in 2479 relatives',
      label: 'Lijfering et al. · Blood 2009',
      url: 'https://doi.org/10.1182/blood-2008-10-184879',
      type: 'Retrospective family cohort study',
      note: 'Blood 2009;113:5314–5322. Annual incidence of a first VTE in relatives of symptomatic probands by thrombophilia, and cumulative recurrence at 2, 5, and 10 years. Read as abstract.'
    },
    pros1Mec2024: {
      title: 'U.S. Medical Eligibility Criteria for Contraceptive Use, 2024',
      label: 'CDC · US MEC 2024',
      url: 'https://www.cdc.gov/mmwr/volumes/73/rr/rr7304a1.htm',
      type: 'US contraception guideline',
      note: 'MMWR Recomm Rep 2024;73(4). Known thrombophilia (factor V Leiden, prothrombin mutation, protein C, protein S, or antithrombin deficiency): copper IUD 1, levonorgestrel IUD 2, implant 2, DMPA 3, progestin-only pill 2, combined hormonal contraception 4. Read in full text through Europe PMC (PMC11315372).'
    },
    pros1Wu2005: {
      title: 'Oral contraceptives, hormone replacement therapy, thrombophilias and risk of venous thromboembolism: a systematic review. The TREATS Study',
      label: 'Wu et al. · Thromb Haemost 2005',
      url: 'https://doi.org/10.1160/TH04-11-0759',
      type: 'Systematic review and meta-analysis',
      note: 'Thromb Haemost 2005;94:17–25. Pooled odds ratios for VTE in women with a thrombophilia using oral contraceptives or oral hormone replacement therapy, compared with non-users without the thrombophilia; read in full text.'
    },
    pros1DiMinno2015: {
      title: 'Natural anticoagulants deficiency and the risk of venous thromboembolism: a meta-analysis of observational studies',
      label: 'Di Minno et al. · Thromb Res 2015',
      url: 'https://doi.org/10.1016/j.thromres.2015.03.010',
      type: 'Meta-analysis',
      note: 'Thromb Res 2015;135:923–932. Odds ratios for a first VTE and for recurrence in antithrombin, protein C, and protein S deficiency, 21 studies. Read as abstract.'
    },
    pros1VanVlijmen2007: {
      title: 'Oral contraceptives and the absolute risk of venous thromboembolism in women with single or multiple thrombophilic defects: results from a retrospective family cohort study',
      label: 'van Vlijmen et al. · Arch Intern Med 2007',
      url: 'https://doi.org/10.1001/archinte.167.3.282',
      type: 'Retrospective family cohort study',
      note: 'Arch Intern Med 2007;167:282–289. Annual VTE incidence during combined oral contraceptive use in women with antithrombin, protein C, or protein S deficiency, pooled. Read as abstract.'
    },
    pros1Clingen137: {
      title: 'ClinGen Actionability Adult Summary Report: Protein S deficiency',
      label: 'ClinGen · Actionability AC137',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC137',
      type: 'Actionability curation',
      note: 'Prevalence, annual VTE incidence, cohort OR 12.1, pregnancy risk with and without prior VTE or family history, heparin prophylaxis in stress situations, estrogen-containing osteoporosis drugs contraindicated, caution about the high-risk label, severe neonatal deficiency. Read through the ClinGen API.'
    },
    pros1Isth: {
      title: 'Recommendations for clinical laboratory testing for protein S deficiency: communication from the SSC committee plasma coagulation inhibitors of the ISTH',
      label: 'ISTH SSC · Protein S testing 2021',
      url: 'https://doi.org/10.1111/jth.15109',
      type: 'International society guidance',
      note: 'Marlar et al., J Thromb Haemost 2021;19:68–74. Evidence-based recommendations on protein S assays and when to test, with the preanalytical and acquired causes of low levels. Read as abstract.'
    },
    pros1Chest2012: {
      title: 'Antithrombotic therapy for VTE disease: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines',
      label: 'CHEST AT9 · VTE treatment 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3278049/',
      type: 'Professional guideline (GRADE)',
      note: 'Kearon et al., Chest 2012;141(2 Suppl):e419S–e496S, doi 10.1378/chest.11-2301. Recommendations 2.4 (DVT) and 5.3 (PE): start the VKA early, the same day as parenteral therapy, and continue parenteral anticoagulation for a minimum of 5 days and until the INR is 2.0 or above for at least 24 hours (Grade 1B). Read in full text on PMC (PMC3278049).'
    },
    pros1Osman2025: {
      title: 'Warfarin-induced skin necrosis: a narrative review of clinical features, risk factors, and treatment strategies',
      label: 'Osman et al. · Ann Med Surg 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12577927/',
      type: 'Narrative review',
      note: 'Ann Med Surg (Lond) 2025, doi 10.1097/MS9.0000000000003848. Protein C and S deficiency and high warfarin loading doses without heparin bridging as risk factors; onset 2–10 days after starting; prevention with low doses and heparin continued until a stable therapeutic INR, typically within 5 days; stop warfarin and reverse with vitamin K, fresh frozen plasma, and heparin if it occurs. Read in full text through Europe PMC.'
    },
    pros1Panaget2023: {
      title: 'Factor V Leiden interferes with protein S activity assay',
      label: 'Panaget et al. · Res Pract Thromb Haemost 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10694568/',
      type: 'Research letter',
      note: 'Res Pract Thromb Haemost 2023;7:102234. States that ISTH and BSH guidance recommend free protein S antigen first and activity only if free antigen is low or results are discordant; clotting-based activity is overestimated with lupus anticoagulant, high-dose heparin, and DOACs and underestimated with high factor VIII and factor V Leiden, which persists despite bovine factor Va in the reagent. Read in full text through Europe PMC.'
    },
    pros1Khider2022: {
      title: 'Inherited thrombophilia in the era of direct oral anticoagulants',
      label: 'Khider et al. · Int J Mol Sci 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8837096/',
      type: 'Narrative review',
      note: 'Int J Mol Sci 2022;23:1821. DOACs overestimate clotting-based protein S activity, with a risk of missing a deficiency; free protein S antigen is not affected by DOACs. Read in full text through Europe PMC.'
    },
    pros1ClingenValidity: {
      title: 'ClinGen gene-disease validity: PROS1 and protein S deficiency',
      label: 'ClinGen · PROS1 validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_10e3af9d-80aa-4934-b592-594b1bd1cd92-2020-01-22T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, semidominant; approved January 22, 2020 by the Hemostasis/Thrombosis expert panel. Read on the ClinGen curation page.'
    }
  }
};
