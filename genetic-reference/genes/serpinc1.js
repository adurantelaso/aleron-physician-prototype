// SERPINC1 heterozygous deficiency record. Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'SERPINC1',
  meta: {
    full: 'Serpin family C member 1',
    sub: 'Antithrombin deficiency',
    tags: 'Thrombophilia Antithrombin deficiency AT III Venous thromboembolism VTE DVT Pulmonary embolism Pregnancy Contraception Estrogen Heparin resistance Antithrombin concentrate'
  },
  genotype: 'Heterozygous',
  summary: 'One SERPINC1 variant lowers antithrombin and raises the odds of a first VTE about 16-fold, one of the most severe inherited thrombophilias. Heparin-binding-site variants carry lower risk.',
  table: {
    caption: 'Venous thromboembolism risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Absolute risk (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'first-vte',
        name: 'First VTE, per year',
        women: { risk: '1.77%', odds: '16.26' },
        men: { risk: '1.77%', odds: '16.26' }
      },
      {
        id: 'recurrence',
        name: 'Recurrent VTE after a first VTE, per year off anticoagulation',
        women: { risk: '8.8%', odds: '3.61' },
        men: { risk: '8.8%', odds: '3.61' }
      },
      {
        id: 'pregnancy-fh',
        name: 'Pregnancy-associated VTE, per pregnancy, family history of VTE',
        women: { risk: '16.6%', odds: '9.5' },
        men: null
      },
      {
        id: 'pregnancy-nofh',
        name: 'Pregnancy-associated VTE, per pregnancy, no family history',
        women: { risk: '<1%', odds: 'Not established' },
        men: null
      },
      {
        id: 'coc',
        name: 'VTE during combined oral contraceptive use, per year',
        women: { risk: 'Not established', odds: '12.60' },
        men: null
      },
      {
        id: 'hrt',
        name: 'VTE during menopausal hormone therapy',
        women: { risk: 'Not established', odds: 'Not established' },
        men: null
      }
    ],
    note: 'First-VTE rates come from relatives of people with VTE and overstate risk after screening. The first-VTE and recurrence rows pool both sexes. <1% is the ASH 2018 panel estimate, not a measured rate. Contraceptive OR: deficient users versus non-deficient non-users.'
  },
  riskDetails: {
    notes: [
      'The family cohort had median age 29 years, in families with more than 20% of relatives symptomatic. Deficiency was mostly defined by plasma level, not genotype.'
    ],
    sections: [
      {
        title: 'First VTE, per year',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 1.77% per year (95% CI 1.14–2.60%) in deficient relatives of symptomatic probands. Meta-analysis of 10 studies: 1.2% per year (95% credible interval 0.8–1.7%) against 0.07% without deficiency; 2.3% per year (95% credible interval 0.2–6.5%) in prospective studies. OR 16.26 (95% CI 9.90–26.70; 13 studies, 3,452 cases, 11,562 controls); bayesian OR 14.0 (5.5–29.0). ASH 2023 relative risk 12.17 (5.45–27.17) with a family history. Type I variants usually give a severe phenotype; type II heparin-binding-site variants are milder and more common.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 1.77% per year (95% CI 1.14–2.60%) in deficient relatives of symptomatic probands. Meta-analysis of 10 studies: 1.2% per year (95% credible interval 0.8–1.7%) against 0.07% without deficiency; 2.3% per year (95% credible interval 0.2–6.5%) in prospective studies. OR 16.26 (95% CI 9.90–26.70; 13 studies, 3,452 cases, 11,562 controls); bayesian OR 14.0 (5.5–29.0). ASH 2023 relative risk 12.17 (5.45–27.17) with a family history. Type I variants usually give a severe phenotype; type II heparin-binding-site variants are milder and more common.'
          }
        ],
        sources: [
          'serpinc1Lijfering2009',
          'serpinc1Croles2018',
          'serpinc1DiMinno2015',
          'serpinc1Ash2023',
          'serpinc1Budapest3'
        ]
      },
      {
        title: 'Recurrent VTE after a first VTE',
        rows: [
          {
            label: 'Women',
            text: '8.8% per year (95% credible interval 4.6–14.1%) off long-term anticoagulation, against 4.3% (1.5–7.9%) without deficiency (4 studies). OR 3.61 (95% CI 1.46–8.95; 4 studies); bayesian OR 2.1 (0.2–4.0). Family cohort, antithrombin, protein C, or protein S deficiency pooled: 55% recurrence by 10 years. ASH 2023 relative risk 2.07 (1.50–2.87).'
          },
          {
            label: 'Men',
            text: '8.8% per year (95% credible interval 4.6–14.1%) off long-term anticoagulation, against 4.3% (1.5–7.9%) without deficiency (4 studies). OR 3.61 (95% CI 1.46–8.95; 4 studies); bayesian OR 2.1 (0.2–4.0). Family cohort, antithrombin, protein C, or protein S deficiency pooled: 55% recurrence by 10 years. ASH 2023 relative risk 2.07 (1.50–2.87).'
          }
        ],
        sources: [ 'serpinc1Croles2018', 'serpinc1DiMinno2015', 'serpinc1Lijfering2009', 'serpinc1Ash2023' ]
      },
      {
        title: 'Pregnancy-associated VTE, family history of VTE',
        rows: [
          {
            label: 'Women',
            text: '16.6% per pregnancy (95% credible interval 0.0–45.1%; 4 family studies, 23 VTE in 125 women): 7.3% antepartum (1.8–15.6%), 11.1% postpartum (3.7–21.0%); high-quality studies alone 10.5% (0.0–30.3%). OR 9.5 (95% credible interval 1.6–31.9) versus pregnant non-carriers or controls, pooled across all study types, not only families with VTE. ASH 2018: 2.70% antepartum (0–8.53%), 4.83% postpartum (0–15.65%). ASH 2023: 18 per 1000, relative risk 10.51 (2.48–44.54).'
          }
        ],
        sources: [ 'serpinc1Croles2017', 'serpinc1Ash2018', 'serpinc1Ash2023' ]
      },
      {
        title: 'Pregnancy-associated VTE, no family history',
        rows: [
          {
            label: 'Women',
            text: 'Panel estimate below 1% each antepartum and postpartum. No non-family studies exist, so the risk is uncertain.'
          }
        ],
        sources: [ 'serpinc1Ash2018', 'serpinc1Croles2017' ]
      },
      {
        title: 'VTE during combined oral contraceptive use',
        rows: [
          {
            label: 'Women',
            text: 'Family cohort, antithrombin, protein C, or protein S deficiency pooled: 4.62% per year during use against 0.48% in non-deficient relatives (relative risk 9.7, 95% CI 3.0–42.4). OR 12.60 (1.37–115.79; 2 studies).'
          }
        ],
        sources: [ 'serpinc1VanVlijmen2007', 'serpinc1Wu2005' ]
      },
      {
        title: 'VTE during menopausal hormone therapy',
        rows: [
          {
            label: 'Women',
            text: 'Not measured in this deficiency. ASH 2023 modeled a first-VTE relative risk of 1.7 (95% CI 0.9–3.2) and suggests avoiding hormone therapy.'
          }
        ],
        sources: [ 'serpinc1Ash2023' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm antithrombin activity here; refer to hematology for management.',
      summary: 'Avoid estrogen, protect risk situations, plan pregnancy, and test first-degree relatives.',
      steps: [
        {
          title: 'Confirm the deficiency in plasma',
          decision: 'The variant should match low antithrombin activity; its type helps predict risk.',
          actions: [
            [
              'At diagnosis',
              'Order antithrombin activity; if low, add antigen and the activity-to-antigen ratio to separate type I from type II deficiency.',
              [ 'serpinc1Isth' ]
            ],
            [
              'Liver disease, proteinuria, heparin, recent thrombosis, or surgery',
              'These lower antithrombin; repeat afterward or interpret with hematology.',
              [ 'serpinc1Isth' ]
            ],
            [
              'Taking a DOAC or direct thrombin inhibitor',
              'Falsely normal or high results: dabigatran, argatroban, and bivalirudin in IIa-based assays; rivaroxaban, apixaban, and edoxaban in Xa-based assays. Tell the laboratory or test off the drug with hematology.',
              [ 'serpinc1Isth' ]
            ],
            [
              'Heparin-binding-site variant, such as Budapest 3 (p.Leu131Phe)',
              'Milder than type I. Activity assays can miss some variants, so normal activity does not exclude them; hematology interprets risk.',
              [ 'serpinc1Isth', 'serpinc1Budapest3' ]
            ],
            [
              'At diagnosis',
              'Record personal and first- or second-degree family VTE, with ages and circumstances; family history changes pregnancy and relative-testing decisions.',
              [ 'serpinc1Ash2018', 'serpinc1Ash2023' ]
            ],
            [
              'No personal VTE',
              'No long-term anticoagulation for the result alone (expert practice); ASH 2023 supports prophylaxis during risk situations instead (recommendations 11 and 14).',
              [ 'serpinc1Pabinger2019', 'serpinc1Ash2023' ]
            ]
          ]
        },
        {
          title: 'Avoid estrogen',
          decision: 'Estrogen contraception and menopausal hormone therapy add substantially to risk.',
          actions: [
            [
              'Combined pill, patch, or vaginal ring',
              'Do not prescribe (US MEC 2024 category 4; ASH 2023 also suggests avoiding).',
              [ 'serpinc1Mec2024', 'serpinc1Ash2023' ]
            ],
            [
              'Choosing a method',
              'Copper IUD category 1; levonorgestrel IUD, implant, and progestin-only pill category 2; DMPA category 3. Progestin-only methods lack data here.',
              [ 'serpinc1Mec2024' ]
            ],
            [
              'Menopausal hormone therapy',
              'Avoid it (ASH 2023 recommendation 20); offer non-hormonal symptom treatment.',
              [ 'serpinc1Ash2023' ]
            ]
          ]
        },
        {
          title: 'Refer to hematology',
          decision: 'Hematology confirms the type, writes the plan for surgery, illness, and immobility, and decides on antithrombin concentrate.',
          actions: [
            [
              'At diagnosis',
              'Refer, preferably to a thrombophilia center. Estrogen and pregnancy multiply her risk.',
              [ 'serpinc1Pabinger2019', 'serpinc1Ash2023' ]
            ],
            [
              'Heparin is needed',
              'Heparin resistance can occur; hematology sets dosing and monitoring.',
              [ 'serpinc1Budapest3', 'serpinc1Hart2022' ]
            ],
            [
              'Anticoagulation withheld for delivery, surgery, or bleeding',
              'Antithrombin concentrate is approved to prevent thromboembolism around surgery and delivery; hematology decides on use.',
              [ 'serpinc1Thrombate', 'serpinc1Hart2022' ]
            ]
          ]
        },
        {
          title: 'Give prophylaxis in risk situations',
          decision: 'A high-risk thrombophilia; hematology sets agent and duration.',
          actions: [
            [
              'Immobility, minor injury, illness, or infection',
              'Pharmacological prophylaxis. ASH 2023 (recommendation 11) estimates that testing first-degree relatives in families with VTE and giving prophylaxis to carriers prevents about 21 (interval 4–33) VTE per 1000 risk episodes; the benefit in a confirmed carrier is larger.',
              [ 'serpinc1Ash2023' ]
            ],
            [
              'Surgery or hospital admission',
              'Plan pharmacological prophylaxis with hematology in advance; antithrombin concentrate may be used.',
              [ 'serpinc1Thrombate', 'serpinc1Ash2023' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Weigh deficiency type, personal and family history, and other risk factors.',
          actions: [
            [
              'Planning pregnancy or pregnant',
              'Refer to hematology and maternal-fetal medicine before conception.',
              [ 'serpinc1Hart2022' ]
            ],
            [
              'No personal VTE, family history of VTE',
              'Antepartum prophylaxis suggested (ASH 2018 recommendation 21); 6 weeks of postpartum prophylaxis recommended (recommendation 24, strong).',
              [ 'serpinc1Ash2018', 'serpinc1Ash2023' ]
            ],
            [
              'No personal VTE, no family history',
              'ASH 2018 suggests no antepartum (recommendation 20) or postpartum (recommendation 22) prophylaxis, but data are sparse; hematology may individualize.',
              [ 'serpinc1Ash2018', 'serpinc1Croles2017' ]
            ],
            [ 'Prior VTE', 'Full-dose LMWH through pregnancy and postpartum.', [ 'serpinc1Hart2022' ] ],
            [
              'Delivery, bleeding, or VTE despite therapeutic anticoagulation',
              'Hematology and obstetric anesthesia plan delivery; antithrombin concentrate if anticoagulation is withheld or fails.',
              [ 'serpinc1Hart2022', 'serpinc1Thrombate' ]
            ]
          ]
        },
        {
          title: 'Manage VTE with hematology',
          decision: 'A high-risk thrombophilia weighs toward indefinite anticoagulation.',
          actions: [
            [
              'Acute VTE',
              'A DOAC over warfarin for most patients, with 3–6 months of primary treatment.',
              [ 'serpinc1Ash2020' ]
            ],
            [
              'VTE provoked by a nonsurgical major transient risk factor, pregnancy, postpartum, or estrogen contraception',
              'Indefinite anticoagulation is suggested when a thrombophilia is present.',
              [ 'serpinc1Ash2023' ]
            ],
            [
              'Unprovoked VTE',
              'Indefinite anticoagulation unless bleeding risk is high.',
              [ 'serpinc1Ash2020' ]
            ],
            [
              'After a first VTE',
              'Recurrence off anticoagulation is about 8.8% per year, favoring long-term treatment; hematology weighs bleeding risk.',
              [ 'serpinc1Croles2018' ]
            ],
            [
              'VTE despite therapeutic anticoagulation',
              'Consider antithrombin concentrate, approved for treating thromboembolism in hereditary deficiency.',
              [ 'serpinc1Thrombate', 'serpinc1Hart2022' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'A positive result changes prophylaxis, hormone, and pregnancy decisions.',
          actions: [
            [
              'First-degree relatives',
              'Offer familial variant testing, with a functional assay where helpful. Carriers receive prophylaxis in risk situations and avoid estrogen.',
              [ 'serpinc1Ash2023' ]
            ],
            [
              'Second-degree relatives',
              'Optional for prophylaxis decisions (ASH 2023 recommendations 11 and 14); suggested for women with family VTE considering estrogen or pregnancy (recommendations 19, 20, and 22).',
              [ 'serpinc1Ash2023' ]
            ],
            [
              'Partner carries a SERPINC1 deficiency, or the couple is related by blood',
              'Refer for genetic counseling before pregnancy; two variants cause very low activity and juvenile, recurrent VTE.',
              [ 'serpinc1Budapest3' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm antithrombin activity here; refer to hematology for management.',
      summary: 'Protect risk situations and test first-degree relatives.',
      steps: [
        {
          title: 'Confirm the deficiency in plasma',
          decision: 'The variant should match low antithrombin activity; its type helps predict risk.',
          actions: [
            [
              'At diagnosis',
              'Order antithrombin activity; if low, add antigen and the activity-to-antigen ratio to separate type I from type II deficiency.',
              [ 'serpinc1Isth' ]
            ],
            [
              'Liver disease, proteinuria, heparin, recent thrombosis, or surgery',
              'These lower antithrombin; repeat afterward or interpret with hematology.',
              [ 'serpinc1Isth' ]
            ],
            [
              'Taking a DOAC or direct thrombin inhibitor',
              'Falsely normal or high results: dabigatran, argatroban, and bivalirudin in IIa-based assays; rivaroxaban, apixaban, and edoxaban in Xa-based assays. Tell the laboratory or test off the drug with hematology.',
              [ 'serpinc1Isth' ]
            ],
            [
              'Heparin-binding-site variant, such as Budapest 3 (p.Leu131Phe)',
              'Milder than type I. Activity assays can miss some variants, so normal activity does not exclude them; hematology interprets risk.',
              [ 'serpinc1Isth', 'serpinc1Budapest3' ]
            ],
            [
              'At diagnosis',
              'Record personal and first- or second-degree family VTE, with ages and circumstances; family history changes relative-testing decisions.',
              [ 'serpinc1Ash2018', 'serpinc1Ash2023' ]
            ],
            [
              'No personal VTE',
              'No long-term anticoagulation for the result alone (expert practice); ASH 2023 supports prophylaxis during risk situations instead (recommendations 11 and 14).',
              [ 'serpinc1Pabinger2019', 'serpinc1Ash2023' ]
            ]
          ]
        },
        {
          title: 'Refer to hematology',
          decision: 'Hematology confirms the type, writes the plan for surgery, illness, and immobility, and decides on antithrombin concentrate.',
          actions: [
            [
              'At diagnosis',
              'Refer, preferably to a thrombophilia center.',
              [ 'serpinc1Pabinger2019', 'serpinc1Ash2023' ]
            ],
            [
              'Heparin is needed',
              'Heparin resistance can occur; hematology sets dosing and monitoring.',
              [ 'serpinc1Budapest3', 'serpinc1Hart2022' ]
            ],
            [
              'Anticoagulation withheld for surgery or bleeding',
              'Antithrombin concentrate is approved to prevent thromboembolism around surgery; hematology decides on use.',
              [ 'serpinc1Thrombate', 'serpinc1Hart2022' ]
            ]
          ]
        },
        {
          title: 'Give prophylaxis in risk situations',
          decision: 'A high-risk thrombophilia; hematology sets agent and duration.',
          actions: [
            [
              'Immobility, minor injury, illness, or infection',
              'Pharmacological prophylaxis. ASH 2023 (recommendation 11) estimates that testing first-degree relatives in families with VTE and giving prophylaxis to carriers prevents about 21 (interval 4–33) VTE per 1000 risk episodes; the benefit in a confirmed carrier is larger.',
              [ 'serpinc1Ash2023' ]
            ],
            [
              'Surgery or hospital admission',
              'Plan pharmacological prophylaxis with hematology in advance; antithrombin concentrate may be used.',
              [ 'serpinc1Thrombate', 'serpinc1Ash2023' ]
            ]
          ]
        },
        {
          title: 'Manage VTE with hematology',
          decision: 'A high-risk thrombophilia weighs toward indefinite anticoagulation.',
          actions: [
            [
              'Acute VTE',
              'A DOAC over warfarin for most patients, with 3–6 months of primary treatment.',
              [ 'serpinc1Ash2020' ]
            ],
            [
              'VTE provoked by a nonsurgical major transient risk factor',
              'Indefinite anticoagulation is suggested when a thrombophilia is present.',
              [ 'serpinc1Ash2023' ]
            ],
            [
              'Unprovoked VTE',
              'Indefinite anticoagulation unless bleeding risk is high.',
              [ 'serpinc1Ash2020' ]
            ],
            [
              'After a first VTE',
              'Recurrence off anticoagulation is about 8.8% per year, favoring long-term treatment; hematology weighs bleeding risk.',
              [ 'serpinc1Croles2018' ]
            ],
            [
              'VTE despite therapeutic anticoagulation',
              'Consider antithrombin concentrate, approved for treating thromboembolism in hereditary deficiency.',
              [ 'serpinc1Thrombate', 'serpinc1Hart2022' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'A positive result changes prophylaxis, hormone, and pregnancy decisions.',
          actions: [
            [
              'First-degree relatives',
              'Offer familial variant testing, with a functional assay where helpful. Carriers receive prophylaxis in risk situations and avoid estrogen.',
              [ 'serpinc1Ash2023' ]
            ],
            [
              'Second-degree relatives',
              'Optional for prophylaxis decisions (ASH 2023 recommendations 11 and 14); suggested for women with family VTE considering estrogen or pregnancy (recommendations 19, 20, and 22).',
              [ 'serpinc1Ash2023' ]
            ],
            [
              'Partner carries a SERPINC1 deficiency, or the couple is related by blood',
              'Refer for genetic counseling before pregnancy; two variants cause very low activity and juvenile, recurrent VTE.',
              [ 'serpinc1Budapest3' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No surveillance for an asymptomatic carrier and no screening for vena cava anomalies; protection is estrogen avoidance and prophylaxis in risk situations.',
    sources: [ 'serpinc1Ash2023', 'serpinc1Mec2024', 'serpinc1Budapest3' ]
  },
  otherGuidance: null,
  closingNote: 'If a hematologist already follows the patient, keep their written plan as the one plan.',
  details: [
    {
      title: 'Severity',
      text: 'Type I deficiency often causes early thrombosis with many affected relatives. Management rests on expert opinion.',
      sources: [ 'serpinc1Pabinger2019' ]
    },
    {
      title: 'Frequency',
      text: 'Median prevalence 2.2% among patients with VTE; probably underdiagnosed because activity assays miss some variants.',
      sources: [ 'serpinc1Ash2023', 'serpinc1Budapest3' ]
    },
    {
      title: 'Variant type and risk',
      text: 'Type I variants reduce antithrombin; type II impair function. Molecular testing refines risk and finds variants activity assays miss. ClinGen: Definitive, semidominant.',
      sources: [ 'serpinc1Budapest3', 'serpinc1Isth', 'serpinc1ClingenValidity' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the heterozygous plan. Two variants are rare and mostly heparin-binding-site variants, especially Budapest 3 (p.Leu131Phe), common in parts of Europe, particularly the Roma population. Activity is below 20%, with juvenile, recurrent VTE, heparin resistance, vena cava anomalies, and obstetric complications. Refer to a hematology center with antithrombin expertise; the heterozygous plan does not apply.',
    sources: [ 'serpinc1Budapest3' ]
  },
  notes: [
    'Absolute risks are rates per year or per pregnancy, not lifetime risks, and most come from families with symptomatic members. Pregnancy estimates for antithrombin deficiency come only from family studies and have very wide intervals. Odds ratios are not multipliers of the displayed absolute risks.',
    'Guidance follows ASH 2023 for testing, relatives, hormones, and prophylaxis in minor risk situations; ASH 2018 for pregnancy; ASH 2020 for VTE treatment; US MEC 2024 for contraception; and ISTH SSC guidance for laboratory confirmation. Antithrombin concentrate, heparin resistance, and delivery planning come from expert reviews (Pabinger and Thaler 2019; Hart et al. 2022; Bravo-Pérez et al. 2025) and the product label, not from a guideline. There is no ClinGen actionability report for SERPINC1.',
    'Read secondhand or in part: There is no GeneReviews chapter for antithrombin deficiency. The ISTH guidance and the expert reviews were read as abstracts, and Croles 2018 as an abstract. ACOG Practice Bulletin 197 (2018) was not accessible and is not cited. ASH 2018 and ASH 2020 were read through a summarizing fetch rather than direct full text. Lijfering 2009, Di Minno 2015, and van Vlijmen 2007 were read as abstracts; Croles 2017, ASH 2023, Wu 2005, and US MEC 2024 were read in full.',
    'Invitae test 16001 lists SERPINC1 (NM_000488.3) with sequencing and deletion/duplication analysis. Risk estimates come from plasma-defined deficiency and mix type I and type II variants.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'serpinc1Lijfering2009',
    'serpinc1Croles2017',
    'serpinc1Ash2023',
    'serpinc1Ash2018',
    'serpinc1Mec2024',
    'serpinc1Isth',
    'serpinc1Pabinger2019',
    'serpinc1Hart2022',
    'serpinc1Budapest3'
  ],
  sources: {
    serpinc1Ash2023: {
      title: 'American Society of Hematology 2023 guidelines for management of venous thromboembolism: thrombophilia testing',
      label: 'ASH · Thrombophilia testing 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10709681/',
      type: 'US clinical guideline',
      note: 'Middeldorp et al., Blood Adv 2023;7:7101–7138. Recommendations 1–23 on testing patients with VTE, relatives, and women considering hormones or pregnancy; Table 3 relative risks of recurrence and Table 4 relative risks of a first VTE by thrombophilia; read in full text.'
    },
    serpinc1Ash2018: {
      title: 'American Society of Hematology 2018 guidelines for management of venous thromboembolism: venous thromboembolism in the context of pregnancy',
      label: 'ASH · VTE in pregnancy 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6258928/',
      type: 'US clinical guideline',
      note: 'Bates et al., Blood Adv 2018;2:3317–3359. Recommendations 19–26 on antepartum and postpartum prophylaxis by thrombophilia and family history, the panel’s baseline risk estimates, and LMWH dosing. Read through a summarizing fetch of the PMC page because direct download showed a bot check.'
    },
    serpinc1Ash2020: {
      title: 'American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of deep vein thrombosis and pulmonary embolism',
      label: 'ASH · VTE treatment 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7556153/',
      type: 'US clinical guideline',
      note: 'Ortel et al., Blood Adv 2020;4:4693–4738. DOACs suggested over VKAs, 3–6 months of primary treatment, indefinite antithrombotic therapy suggested after unprovoked VTE or VTE with a chronic risk factor. Read through a summarizing fetch.'
    },
    serpinc1Croles2017: {
      title: 'Pregnancy, thrombophilia, and the risk of a first venous thrombosis: systematic review and bayesian meta-analysis',
      label: 'Croles et al. · BMJ 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5657463/',
      type: 'Systematic review and meta-analysis',
      note: 'BMJ 2017;359:j4452. Odds ratios (Table 1) and absolute risks per pregnancy, antepartum and postpartum, in family and non-family studies (Table 2), 36 studies; read in full text.'
    },
    serpinc1Lijfering2009: {
      title: 'Selective testing for thrombophilia in patients with first venous thrombosis: results from a retrospective family cohort study on absolute thrombotic risk for currently known thrombophilic defects in 2479 relatives',
      label: 'Lijfering et al. · Blood 2009',
      url: 'https://doi.org/10.1182/blood-2008-10-184879',
      type: 'Retrospective family cohort study',
      note: 'Blood 2009;113:5314–5322. Annual incidence of a first VTE in relatives of symptomatic probands by thrombophilia, and cumulative recurrence at 2, 5, and 10 years. Read as abstract.'
    },
    serpinc1Mec2024: {
      title: 'U.S. Medical Eligibility Criteria for Contraceptive Use, 2024',
      label: 'CDC · US MEC 2024',
      url: 'https://www.cdc.gov/mmwr/volumes/73/rr/rr7304a1.htm',
      type: 'US contraception guideline',
      note: 'MMWR Recomm Rep 2024;73(4). Known thrombophilia (factor V Leiden, prothrombin mutation, protein C, protein S, or antithrombin deficiency): copper IUD 1, levonorgestrel IUD 2, implant 2, DMPA 3, progestin-only pill 2, combined hormonal contraception 4. Read in full text through Europe PMC (PMC11315372).'
    },
    serpinc1Wu2005: {
      title: 'Oral contraceptives, hormone replacement therapy, thrombophilias and risk of venous thromboembolism: a systematic review. The TREATS Study',
      label: 'Wu et al. · Thromb Haemost 2005',
      url: 'https://doi.org/10.1160/TH04-11-0759',
      type: 'Systematic review and meta-analysis',
      note: 'Thromb Haemost 2005;94:17–25. Pooled odds ratios for VTE in women with a thrombophilia using oral contraceptives or oral hormone replacement therapy, compared with non-users without the thrombophilia; read in full text.'
    },
    serpinc1DiMinno2015: {
      title: 'Natural anticoagulants deficiency and the risk of venous thromboembolism: a meta-analysis of observational studies',
      label: 'Di Minno et al. · Thromb Res 2015',
      url: 'https://doi.org/10.1016/j.thromres.2015.03.010',
      type: 'Meta-analysis',
      note: 'Thromb Res 2015;135:923–932. Odds ratios for a first VTE and for recurrence in antithrombin, protein C, and protein S deficiency, 21 studies. Read as abstract.'
    },
    serpinc1VanVlijmen2007: {
      title: 'Oral contraceptives and the absolute risk of venous thromboembolism in women with single or multiple thrombophilic defects: results from a retrospective family cohort study',
      label: 'van Vlijmen et al. · Arch Intern Med 2007',
      url: 'https://doi.org/10.1001/archinte.167.3.282',
      type: 'Retrospective family cohort study',
      note: 'Arch Intern Med 2007;167:282–289. Annual VTE incidence during combined oral contraceptive use in women with antithrombin, protein C, or protein S deficiency, pooled. Read as abstract.'
    },
    serpinc1Croles2018: {
      title: 'Risk of venous thrombosis in antithrombin deficiency: a systematic review and bayesian meta-analysis',
      label: 'Croles et al. · Semin Thromb Hemost 2018',
      url: 'https://doi.org/10.1055/s-0038-1625983',
      type: 'Systematic review and meta-analysis',
      note: 'Semin Thromb Hemost 2018;44:315–326. OR 14.0 for a first VTE, annual first VTE 1.2%, annual recurrence 8.8% off long-term anticoagulation, recurrence OR 2.1; authors conclude long-term anticoagulation is needed after VTE. Read as abstract.'
    },
    serpinc1Isth: {
      title: 'Recommendations for clinical laboratory testing for antithrombin deficiency; communication from the SSC of the ISTH',
      label: 'ISTH SSC · Antithrombin testing 2020',
      url: 'https://doi.org/10.1111/jth.14648',
      type: 'International society guidance',
      note: 'Van Cott et al., J Thromb Haemost 2020;18:17–22. Activity assay first, then antigen and ratio, acquired causes of low antithrombin, DOAC and direct thrombin inhibitor interference by assay type, value of molecular testing. Read as abstract.'
    },
    serpinc1Budapest3: {
      title: 'How we treat severe inherited antithrombin deficiency: lessons from cases homozygous for the Budapest 3 variant',
      label: 'Bravo-Pérez et al. · J Thromb Haemost 2025',
      url: 'https://doi.org/10.1016/j.jtha.2025.01.015',
      type: 'Expert review',
      note: 'J Thromb Haemost 2025;23:1648–1656. Type I versus type II heparin-binding-site severity, underdiagnosis, Budapest 3 homozygotes with activity below 20% and juvenile recurrent VTE, heparin resistance, vena cava anomalies, obstetric complications. Read as abstract.'
    },
    serpinc1Pabinger2019: {
      title: 'How I treat patients with hereditary antithrombin deficiency',
      label: 'Pabinger and Thaler · Blood 2019',
      url: 'https://doi.org/10.1182/blood.2019002927',
      type: 'Expert review',
      note: 'Blood 2019;134:2346–2353. Subtype-dependent risk, early thrombosis in type 1, effect of estrogen and pregnancy in women, tailored management without trial evidence. Read as abstract.'
    },
    serpinc1Hart2022: {
      title: 'Management of antithrombin deficiency in pregnancy',
      label: 'Hart et al. · Hamostaseologie 2022',
      url: 'https://doi.org/10.1055/a-1841-0399',
      type: 'Expert review',
      note: 'Hamostaseologie 2022;42:320–329. Individual risk assessment in pregnancy, LMWH as the drug of choice, full-dose LMWH with prior VTE, antithrombin concentrate when anticoagulation is withheld at delivery, bleeding, or surgery or when VTE occurs on therapeutic anticoagulation, specialist counseling. Read as abstract.'
    },
    serpinc1Thrombate: {
      title: 'THROMBATE III (antithrombin III, human) prescribing information',
      label: 'FDA label · Thrombate III',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b2a9f856-3ef7-8da4-920c-f738e4f1f7d7',
      type: 'Drug label',
      note: 'Indicated in adults and children with hereditary antithrombin deficiency for treatment and prevention of thromboembolism and prevention of perioperative and peripartum thromboembolism.'
    },
    serpinc1ClingenValidity: {
      title: 'ClinGen gene-disease validity: SERPINC1 and hereditary antithrombin deficiency',
      label: 'ClinGen · SERPINC1 validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_dd6376b1-1593-461f-bfc8-cec5cfb1c3f8-2020-02-26T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, semidominant; approved February 26, 2020 by the Hemostasis/Thrombosis expert panel. Read on the ClinGen curation page.'
    }
  }
};
