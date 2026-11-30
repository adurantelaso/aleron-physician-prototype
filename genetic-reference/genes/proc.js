// PROC heterozygous deficiency record. Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'PROC',
  meta: {
    full: 'Protein C, inactivator of coagulation factors Va and VIIIa',
    sub: 'Protein C deficiency',
    tags: 'Thrombophilia Protein C deficiency Venous thromboembolism VTE DVT Pulmonary embolism Pregnancy Contraception Estrogen Purpura fulminans Neonatal'
  },
  genotype: 'Heterozygous',
  summary: 'Heterozygous protein C deficiency is a high-risk thrombophilia, raising the odds of a first venous thromboembolism (VTE) about 7.5-fold.',
  table: {
    caption: 'Venous thromboembolism risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Absolute risk (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'first-vte',
        name: 'First VTE, per year',
        women: { risk: '1.52%', odds: '7.51' },
        men: { risk: '1.52%', odds: '7.51' }
      },
      {
        id: 'recurrence',
        name: 'Recurrent VTE after a first VTE, per year off anticoagulation',
        women: { risk: 'Not established', odds: '2.94' },
        men: { risk: 'Not established', odds: '2.94' }
      },
      {
        id: 'pregnancy-all',
        name: 'Pregnancy-associated VTE, all pregnancies',
        women: { risk: 'Not established', odds: '9.3' },
        men: null
      },
      {
        id: 'pregnancy-fh',
        name: 'Pregnancy-associated VTE, per pregnancy, family history of VTE',
        women: { risk: '7.8%', odds: 'Not established' },
        men: null
      },
      {
        id: 'pregnancy-nofh',
        name: 'Pregnancy-associated VTE, per pregnancy, no family history',
        women: { risk: '0.7%', odds: 'Not established' },
        men: null
      },
      {
        id: 'coc',
        name: 'VTE during combined oral contraceptive use, per year',
        women: { risk: 'Not established', odds: '6.33' },
        men: null
      },
      {
        id: 'hrt',
        name: 'VTE during menopausal hormone therapy',
        women: { risk: 'Not established', odds: 'Not established' },
        men: null
      }
    ],
    note: 'First-VTE rates come from relatives of people with VTE and overstate risk for a carrier found by screening. The first-VTE and recurrence rows pool both sexes. ORs compare people with the deficiency with people without it; in the contraceptive row, users with the deficiency with non-users without it, a joint effect of the deficiency and the pill. The pregnancy OR uses a 95% credible interval.'
  },
  riskDetails: {
    notes: [ 'Deficiency was mostly defined by plasma level, not genotype.' ],
    sections: [
      {
        title: 'First VTE, per year',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 1.52% per year (95% CI 1.06–2.11%) in deficient relatives of symptomatic probands (median age 29 years). ClinGen AC135 quotes 1–2% per year in its natural-history summary (from ACOG and Orphanet) and, in its penetrance section, 0.4–1.0% per year from a 2012 narrative review; neither is a primary estimate. The family-cohort figure (1.52%) is the best primary number; a carrier found by screening without affected relatives probably sits nearer the lower range, but this is not established. OR 7.51 (95% CI 3.21–17.52; 11 studies, 2,554 cases, 9,355 controls). Relative risk 7.47 (2.81–19.81) in relatives with a family history. Deficiency alone does not mean thrombosis will occur.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 1.52% per year (95% CI 1.06–2.11%) in deficient relatives of symptomatic probands (median age 29 years). ClinGen AC135 quotes 1–2% per year in its natural-history summary (from ACOG and Orphanet) and, in its penetrance section, 0.4–1.0% per year from a 2012 narrative review; neither is a primary estimate. The family-cohort figure (1.52%) is the best primary number; a carrier found by screening without affected relatives probably sits nearer the lower range, but this is not established. OR 7.51 (95% CI 3.21–17.52; 11 studies, 2,554 cases, 9,355 controls). Relative risk 7.47 (2.81–19.81) in relatives with a family history. Deficiency alone does not mean thrombosis will occur.'
          }
        ],
        sources: [ 'procLijfering2009', 'procClingen135', 'procDiMinno2015', 'procAsh2023', 'procIsth' ]
      },
      {
        title: 'Recurrent VTE after a first VTE',
        rows: [
          {
            label: 'Women',
            text: 'No annual rate for protein C alone. Antithrombin, protein C, or protein S deficiency pooled: 19% at 2 years, 40% at 5 years, 55% at 10 years. OR 2.94 (95% CI 1.43–6.04; 2 studies); relative risk 2.13 (1.26–3.59).'
          },
          {
            label: 'Men',
            text: 'No annual rate for protein C alone. Antithrombin, protein C, or protein S deficiency pooled: 19% at 2 years, 40% at 5 years, 55% at 10 years. OR 2.94 (95% CI 1.43–6.04; 2 studies); relative risk 2.13 (1.26–3.59).'
          }
        ],
        sources: [ 'procLijfering2009', 'procDiMinno2015', 'procAsh2023' ]
      },
      {
        title: 'Pregnancy-associated VTE, all pregnancies',
        rows: [
          {
            label: 'Women',
            text: 'OR 9.3 (95% credible interval 2.1–43.1; 10 case-control and cohort studies pooled) against women without the deficiency, not specific to family history. No absolute risk across all pregnancies; see the family-history rows.'
          }
        ],
        sources: [ 'procCroles2017' ]
      },
      {
        title: 'Pregnancy-associated VTE, family history of VTE',
        rows: [
          {
            label: 'Women',
            text: '7.8% per pregnancy (95% credible interval 0.0–33.8%; 3 family studies, 10 VTE in 137 women): 3.2% antepartum (0.6–8.2%), 5.4% postpartum (0.9–13.8%). High-quality studies alone 2.6% (0.0–13.5%). Other estimates: 1.63% antepartum and 1.06% postpartum (ASH 2018); 2–7%. All imprecise.'
          }
        ],
        sources: [ 'procCroles2017', 'procAsh2018', 'procClingen135' ]
      },
      {
        title: 'Pregnancy-associated VTE, no family history',
        rows: [
          {
            label: 'Women',
            text: '0.7% per pregnancy (95% CI 0.3–1.5%), against about 1 per 1000 deliveries; ASH 2018: below 1% antepartum and postpartum. With a prior VTE, 4–17% per pregnancy.'
          }
        ],
        sources: [ 'procClingen135', 'procAsh2018' ]
      },
      {
        title: 'VTE during combined oral contraceptive use',
        rows: [
          {
            label: 'Women',
            text: 'No rate for protein C alone. Antithrombin, protein C, or protein S deficiency pooled: 4.62% per year against 0.48% in non-deficient relatives (relative risk 9.7, 95% CI 3.0–42.4). OR 6.33 (1.68–23.87) versus non-users without the deficiency.'
          }
        ],
        sources: [ 'procVanVlijmen2007', 'procWu2005' ]
      },
      {
        title: 'VTE during menopausal hormone therapy',
        rows: [
          {
            label: 'Women',
            text: 'No study measured hormone therapy risk in this deficiency. ASH 2023 modeled it from a relative risk of 1.8 (95% CI 0.9–3.8) for a first VTE with the deficiency and 2.2–4.3 for hormone therapy (estrogen-only and combined), and suggests avoiding it.'
          }
        ],
        sources: [ 'procAsh2023' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm activity and coordinate prevention here; hematology plans risk situations and pregnancy.',
      summary: 'Avoid estrogen, give prophylaxis in risk situations, and test relatives.',
      steps: [
        {
          title: 'Confirm low protein C activity',
          decision: 'Measure when the result will be reliable.',
          actions: [
            [
              'At diagnosis',
              'Chromogenic protein C activity. If normal with persisting suspicion, add a clotting-based assay, which detects rare type 2b defects.',
              [ 'procIsth' ]
            ],
            [
              'Warfarin, liver disease, or acute illness',
              'These lower protein C; measure off warfarin and when well, or interpret with hematology. DOACs falsely raise clotting-based but not chromogenic results.',
              [ 'procIsth' ]
            ],
            [
              'Normal activity with a pathogenic variant',
              'Repeat and review with hematology before applying this plan. Residual activity does not correlate clearly with thrombosis.',
              [ 'procIsth', 'procClingen135' ]
            ],
            [
              'At diagnosis',
              'Record personal VTE and VTE in first- and second-degree relatives, with ages and circumstances; family history changes pregnancy and relative-testing decisions.',
              [ 'procAsh2018', 'procAsh2023' ]
            ],
            [
              'No personal VTE',
              'Do not start long-term anticoagulation; protect risk situations instead.',
              [ 'procClingen135', 'procAsh2023' ]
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
              [ 'procMec2024', 'procAsh2023' ]
            ],
            [
              'Choosing contraception',
              'Copper IUD category 1; levonorgestrel IUD, implant, and progestin-only pill category 2; DMPA category 3. No data on progestin-only methods in this deficiency.',
              [ 'procMec2024' ]
            ],
            [
              'Menopausal symptoms',
              'Avoid hormone therapy (ASH recommendation 20); offer non-hormonal treatment.',
              [ 'procAsh2023' ]
            ],
            [
              'Osteoporosis treatment',
              'No estrogen-containing drugs; thrombophilia is a contraindication.',
              [ 'procClingen135' ]
            ]
          ]
        },
        {
          title: 'Refer to hematology',
          decision: 'Hematology writes the prophylaxis plan for surgery, illness, and immobility.',
          actions: [
            [
              'At diagnosis',
              'Refer; management depends on history and other risk factors.',
              [ 'procAsh2023', 'procClingen135' ]
            ]
          ]
        },
        {
          title: 'Give prophylaxis in risk situations',
          decision: 'Agent and duration set with hematology.',
          actions: [
            [
              'Immobility, minor injury, illness, or infection',
              'Pharmacological prophylaxis: ASH 2023 suggests it for carriers in these situations (conditional, very low certainty). Its estimate of about 20 fewer VTE per 1000 risk episodes applies to testing first-degree relatives with a family history of VTE, not to each carrier; no estimate covers a carrier found by screening without affected relatives.',
              [ 'procAsh2023' ]
            ],
            [
              'Surgery',
              'Low-dose unfractionated heparin or LMWH, with or without compression; consider 2–4 weeks after discharge.',
              [ 'procClingen135' ]
            ],
            [
              'Admission, trauma, or prolonged immobility',
              'Injectable heparin prophylaxis.',
              [ 'procClingen135' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy with hematology',
          decision: 'Family history decides postpartum prophylaxis; antepartum prophylaxis is not routine without a prior VTE.',
          actions: [
            [
              'Planning pregnancy or pregnant',
              'Refer to hematology and maternal-fetal medicine before conception.',
              [ 'procClingen135' ]
            ],
            [
              'No personal VTE, family history of VTE',
              'Postpartum prophylaxis for 6 weeks (ASH recommendation 25); no antepartum prophylaxis (recommendation 19).',
              [ 'procAsh2018', 'procAsh2023' ]
            ],
            [
              'No personal VTE, no family history',
              'No antepartum or postpartum prophylaxis (recommendations 19 and 22), unless other risk factors such as cesarean delivery, immobility, or obesity.',
              [ 'procAsh2018', 'procClingen135' ]
            ],
            [
              'Prior VTE, not on long-term anticoagulation',
              'Antepartum surveillance or prophylactic or intermediate-dose LMWH; postpartum prophylaxis.',
              [ 'procClingen135' ]
            ],
            [
              'LMWH chosen',
              'Antepartum, standard prophylactic over intermediate dose; postpartum, either.',
              [ 'procAsh2018' ]
            ],
            [
              'Delivery',
              'Pneumatic compression or elastic stockings during labor until walking.',
              [ 'procClingen135' ]
            ]
          ]
        },
        {
          title: 'Treat a VTE with hematology',
          decision: 'Thrombophilia weighs toward indefinite anticoagulation.',
          actions: [
            [ 'Acute VTE', 'DOAC over warfarin for most; 3–6 months of primary treatment.', [ 'procAsh2020' ] ],
            [
              'Warfarin chosen',
              'Start at a low dose without loading, and overlap full-dose heparin or LMWH for at least 5 days and until the INR has been 2.0 or above for at least 24 hours. Protein C deficiency predisposes to warfarin skin necrosis. New painful skin lesions in the first days suggest warfarin skin necrosis: stop warfarin, give IV vitamin K, continue heparin, and call hematology. Ask hematology about protein C replacement.',
              [ 'procChest2012', 'procWsn' ]
            ],
            [
              'VTE provoked by a nonsurgical major transient factor, pregnancy, postpartum, or estrogen',
              'Indefinite anticoagulation suggested.',
              [ 'procAsh2023' ]
            ],
            [ 'Unprovoked VTE', 'Indefinite anticoagulation unless bleeding risk is high.', [ 'procAsh2020' ] ],
            [
              'Cerebral venous thrombosis',
              'Indefinite anticoagulation may be considered after a first event (observational evidence).',
              [ 'procClingen135' ]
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
              [ 'procAsh2023' ]
            ],
            [
              'Second-degree relatives',
              'Testing is optional (ASH recommendation 14); suggested for women with a family history of VTE considering estrogen (recommendations 19 and 20).',
              [ 'procAsh2023' ]
            ],
            [
              'Partner also carries a PROC deficiency, or consanguinity',
              'Genetic counseling before pregnancy: each child has a 25% chance of severe deficiency, usually presenting within hours to days of birth with purpura fulminans.',
              [ 'procClingen135', 'procIsth' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm activity and coordinate prevention here; hematology plans risk situations.',
      summary: 'Give prophylaxis in risk situations and test relatives.',
      steps: [
        {
          title: 'Confirm low protein C activity',
          decision: 'Measure when the result will be reliable.',
          actions: [
            [
              'At diagnosis',
              'Chromogenic protein C activity. If normal with persisting suspicion, add a clotting-based assay, which detects rare type 2b defects.',
              [ 'procIsth' ]
            ],
            [
              'Warfarin, liver disease, or acute illness',
              'These lower protein C; measure off warfarin and when well, or interpret with hematology. DOACs falsely raise clotting-based but not chromogenic results.',
              [ 'procIsth' ]
            ],
            [
              'Normal activity with a pathogenic variant',
              'Repeat and review with hematology before applying this plan. Residual activity does not correlate clearly with thrombosis.',
              [ 'procIsth', 'procClingen135' ]
            ],
            [
              'At diagnosis',
              'Record personal VTE and VTE in first- and second-degree relatives, with ages and circumstances; family history changes pregnancy and relative-testing decisions.',
              [ 'procAsh2018', 'procAsh2023' ]
            ],
            [
              'No personal VTE',
              'Do not start long-term anticoagulation; protect risk situations instead.',
              [ 'procClingen135', 'procAsh2023' ]
            ]
          ]
        },
        {
          title: 'Refer to hematology',
          decision: 'Hematology writes the prophylaxis plan for surgery, illness, and immobility.',
          actions: [
            [
              'At diagnosis',
              'Refer; management depends on history and other risk factors.',
              [ 'procAsh2023', 'procClingen135' ]
            ]
          ]
        },
        {
          title: 'Give prophylaxis in risk situations',
          decision: 'Agent and duration set with hematology.',
          actions: [
            [
              'Immobility, minor injury, illness, or infection',
              'Pharmacological prophylaxis: ASH 2023 suggests it for carriers in these situations (conditional, very low certainty). Its estimate of about 20 fewer VTE per 1000 risk episodes applies to testing first-degree relatives with a family history of VTE, not to each carrier; no estimate covers a carrier found by screening without affected relatives.',
              [ 'procAsh2023' ]
            ],
            [
              'Surgery',
              'Low-dose unfractionated heparin or LMWH, with or without compression; consider 2–4 weeks after discharge.',
              [ 'procClingen135' ]
            ],
            [
              'Admission, trauma, or prolonged immobility',
              'Injectable heparin prophylaxis.',
              [ 'procClingen135' ]
            ]
          ]
        },
        {
          title: 'Treat a VTE with hematology',
          decision: 'Thrombophilia weighs toward indefinite anticoagulation.',
          actions: [
            [ 'Acute VTE', 'DOAC over warfarin for most; 3–6 months of primary treatment.', [ 'procAsh2020' ] ],
            [
              'Warfarin chosen',
              'Start at a low dose without loading, and overlap full-dose heparin or LMWH for at least 5 days and until the INR has been 2.0 or above for at least 24 hours. Protein C deficiency predisposes to warfarin skin necrosis. New painful skin lesions in the first days suggest warfarin skin necrosis: stop warfarin, give IV vitamin K, continue heparin, and call hematology. Ask hematology about protein C replacement.',
              [ 'procChest2012', 'procWsn' ]
            ],
            [
              'VTE provoked by a nonsurgical major transient factor or estrogen',
              'Indefinite anticoagulation suggested.',
              [ 'procAsh2023' ]
            ],
            [ 'Unprovoked VTE', 'Indefinite anticoagulation unless bleeding risk is high.', [ 'procAsh2020' ] ],
            [
              'Cerebral venous thrombosis',
              'Indefinite anticoagulation may be considered after a first event (observational evidence).',
              [ 'procClingen135' ]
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
              [ 'procAsh2023' ]
            ],
            [
              'Second-degree relatives',
              'Testing is optional (ASH recommendation 14); suggested for women with a family history of VTE considering estrogen (recommendations 19 and 20).',
              [ 'procAsh2023' ]
            ],
            [
              'Partner also carries a PROC deficiency, or consanguinity',
              'Genetic counseling before pregnancy: each child has a 25% chance of severe deficiency, usually presenting within hours to days of birth with purpura fulminans.',
              [ 'procClingen135', 'procIsth' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No surveillance for an asymptomatic carrier; VTE may be the first sign.',
    sources: [ 'procClingen135' ]
  },
  otherGuidance: {
    title: 'Other condition guidance',
    items: [
      {
        name: 'Pregnancy loss',
        text: 'No clear association in observational data: recurrent loss OR 1.6 (95% CI 0.2–10.5), non-recurrent 1.4 (1.0–2.1).',
        sources: [ 'procClingen135' ],
        populations: [ 'women' ]
      },
      {
        name: 'Stroke',
        text: 'No stroke screening. Effect of risk-period prophylaxis on stroke is unknown.',
        sources: [ 'procClingen135' ]
      }
    ]
  },
  closingNote: 'If a hematologist already follows the patient, confirm their written risk-situation and pregnancy plan rather than repeating the workup.',
  details: [
    {
      title: 'Severity',
      text: 'Heterozygotes are usually well until adulthood; most events follow surgery, pregnancy, immobility, or hormones. Usually leg DVT with or without pulmonary embolism; cerebral venous thrombosis occurs. Long-term post-thrombotic syndrome and pulmonary hypertension. Prognosis is good with prevention, though pulmonary embolism can be fatal.',
      sources: [ 'procClingen135' ]
    },
    {
      title: 'Frequency',
      text: '0.2–0.5% of the general population; about 3% of people with thrombosis (median 2.5% in VTE).',
      sources: [ 'procClingen135', 'procAsh2023' ]
    },
    {
      title: 'Laboratory pitfalls',
      text: 'Adult reference ranges do not apply to children. Sample handling affects assays differently.',
      sources: [ 'procIsth' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive, semidominant. Variable expression in families suggests other factors must combine with the deficiency.',
      sources: [ 'procClingenValidity', 'procClingen135' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Undetectable protein C usually presents hours to days after birth with purpura fulminans, often in families with no known deficiency; about 1 in 500,000. Low but detectable levels give a course similar to heterozygous deficiency. Protein C concentrate is approved for prevention and treatment of venous thrombosis and purpura fulminans in severe congenital deficiency. Refer an adult with two variants to hematology.',
    sources: [ 'procClingen135', 'procIsth', 'procCeprotin' ]
  },
  notes: [
    'Absolute risks are rates per year or per pregnancy, not lifetime risks, and most come from families with symptomatic members. Estimates for protein C deficiency rest on small numbers and have wide intervals, and Croles 2017 notes a discrepancy between its antepartum, postpartum, and high-quality estimates that could change pregnancy decisions. Odds ratios are not multipliers of the displayed absolute risks.',
    'Guidance follows ASH 2023 for testing, relatives, hormones, and prophylaxis in minor risk situations; ASH 2018 for pregnancy; ASH 2020 for VTE treatment; US MEC 2024 for contraception; and ISTH SSC guidance for laboratory confirmation. ClinGen actionability report AC135 summarizes older ACCP, ACOG, and RCOG guidance and was used for surgery and delivery measures. Warfarin initiation follows CHEST 2012 (AT9) for the parenteral overlap and a 2025 narrative review for skin necrosis.',
    'Read secondhand or in part: There is no GeneReviews chapter for protein C deficiency. ACOG Practice Bulletin 197 (2018) was not accessible and is not cited. ASH 2018 and ASH 2020 were read through a summarizing fetch rather than direct full text. Lijfering 2009, Di Minno 2015, and van Vlijmen 2007 were read as abstracts; Croles 2017, ASH 2023, Wu 2005, and US MEC 2024 were read in full.',
    'Invitae test 16001 lists PROC (NM_000312.3) with sequencing and deletion/duplication analysis. Risk estimates come from plasma-defined deficiency; a variant with normal measured activity is less certain to carry these risks.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'procLijfering2009',
    'procCroles2017',
    'procAsh2023',
    'procAsh2018',
    'procMec2024',
    'procIsth',
    'procClingen135'
  ],
  sources: {
    procAsh2023: {
      title: 'American Society of Hematology 2023 guidelines for management of venous thromboembolism: thrombophilia testing',
      label: 'ASH · Thrombophilia testing 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10709681/',
      type: 'US clinical guideline',
      note: 'Middeldorp et al., Blood Adv 2023;7:7101–7138. Recommendations 1–23 on testing patients with VTE, relatives, and women considering hormones or pregnancy; Table 3 relative risks of recurrence and Table 4 relative risks of a first VTE by thrombophilia; read in full text.'
    },
    procAsh2018: {
      title: 'American Society of Hematology 2018 guidelines for management of venous thromboembolism: venous thromboembolism in the context of pregnancy',
      label: 'ASH · VTE in pregnancy 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6258928/',
      type: 'US clinical guideline',
      note: 'Bates et al., Blood Adv 2018;2:3317–3359. Recommendations 19–26 on antepartum and postpartum prophylaxis by thrombophilia and family history, the panel’s baseline risk estimates, and LMWH dosing. Read through a summarizing fetch of the PMC page because direct download showed a bot check.'
    },
    procAsh2020: {
      title: 'American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of deep vein thrombosis and pulmonary embolism',
      label: 'ASH · VTE treatment 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7556153/',
      type: 'US clinical guideline',
      note: 'Ortel et al., Blood Adv 2020;4:4693–4738. DOACs suggested over VKAs, 3–6 months of primary treatment, indefinite antithrombotic therapy suggested after unprovoked VTE or VTE with a chronic risk factor. Read through a summarizing fetch.'
    },
    procCroles2017: {
      title: 'Pregnancy, thrombophilia, and the risk of a first venous thrombosis: systematic review and bayesian meta-analysis',
      label: 'Croles et al. · BMJ 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5657463/',
      type: 'Systematic review and meta-analysis',
      note: 'BMJ 2017;359:j4452. Odds ratios (Table 1) and absolute risks per pregnancy, antepartum and postpartum, in family and non-family studies (Table 2), 36 studies; read in full text.'
    },
    procLijfering2009: {
      title: 'Selective testing for thrombophilia in patients with first venous thrombosis: results from a retrospective family cohort study on absolute thrombotic risk for currently known thrombophilic defects in 2479 relatives',
      label: 'Lijfering et al. · Blood 2009',
      url: 'https://doi.org/10.1182/blood-2008-10-184879',
      type: 'Retrospective family cohort study',
      note: 'Blood 2009;113:5314–5322. Annual incidence of a first VTE in relatives of symptomatic probands by thrombophilia, and cumulative recurrence at 2, 5, and 10 years. Read as abstract.'
    },
    procMec2024: {
      title: 'U.S. Medical Eligibility Criteria for Contraceptive Use, 2024',
      label: 'CDC · US MEC 2024',
      url: 'https://www.cdc.gov/mmwr/volumes/73/rr/rr7304a1.htm',
      type: 'US contraception guideline',
      note: 'MMWR Recomm Rep 2024;73(4). Known thrombophilia (factor V Leiden, prothrombin mutation, protein C, protein S, or antithrombin deficiency): copper IUD 1, levonorgestrel IUD 2, implant 2, DMPA 3, progestin-only pill 2, combined hormonal contraception 4. Read in full text through Europe PMC (PMC11315372).'
    },
    procWu2005: {
      title: 'Oral contraceptives, hormone replacement therapy, thrombophilias and risk of venous thromboembolism: a systematic review. The TREATS Study',
      label: 'Wu et al. · Thromb Haemost 2005',
      url: 'https://doi.org/10.1160/TH04-11-0759',
      type: 'Systematic review and meta-analysis',
      note: 'Thromb Haemost 2005;94:17–25. Pooled odds ratios for VTE in women with a thrombophilia using oral contraceptives or oral hormone replacement therapy, compared with non-users without the thrombophilia; read in full text.'
    },
    procDiMinno2015: {
      title: 'Natural anticoagulants deficiency and the risk of venous thromboembolism: a meta-analysis of observational studies',
      label: 'Di Minno et al. · Thromb Res 2015',
      url: 'https://doi.org/10.1016/j.thromres.2015.03.010',
      type: 'Meta-analysis',
      note: 'Thromb Res 2015;135:923–932. Odds ratios for a first VTE and for recurrence in antithrombin, protein C, and protein S deficiency, 21 studies. Read as abstract.'
    },
    procVanVlijmen2007: {
      title: 'Oral contraceptives and the absolute risk of venous thromboembolism in women with single or multiple thrombophilic defects: results from a retrospective family cohort study',
      label: 'van Vlijmen et al. · Arch Intern Med 2007',
      url: 'https://doi.org/10.1001/archinte.167.3.282',
      type: 'Retrospective family cohort study',
      note: 'Arch Intern Med 2007;167:282–289. Annual VTE incidence during combined oral contraceptive use in women with antithrombin, protein C, or protein S deficiency, pooled. Read as abstract.'
    },
    procClingen135: {
      title: 'ClinGen Actionability Adult Summary Report: Protein C deficiency',
      label: 'ClinGen · Actionability AC135',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC135',
      type: 'Actionability curation',
      note: 'Prevalence, annual VTE incidence, pregnancy risk with and without prior VTE or family history, heparin prophylaxis in stress situations, perioperative prophylaxis for gynecologic surgery, delivery measures, estrogen-containing osteoporosis drugs contraindicated, fetal loss, severe neonatal deficiency. Read through the ClinGen API.'
    },
    procIsth: {
      title: 'Recommendations for clinical laboratory testing for protein C deficiency, for the subcommittee on plasma coagulation inhibitors of the ISTH',
      label: 'ISTH SSC · Protein C testing 2020',
      url: 'https://doi.org/10.1111/jth.14667',
      type: 'International society guidance',
      note: 'Cooper et al., J Thromb Haemost 2020;18:271–277. Chromogenic assay first, clotting assay for type 2b, acquired deficiency with warfarin or liver disease, DOAC interference, age-specific ranges, severe biallelic deficiency in infants. Read as abstract.'
    },
    procClingenValidity: {
      title: 'ClinGen gene-disease validity: PROC and hereditary thrombophilia due to congenital protein C deficiency',
      label: 'ClinGen · PROC validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_c6fe2f63-36ad-40c2-beb6-8804de17409d-2020-01-22T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, semidominant; approved January 22, 2020 by the Hemostasis/Thrombosis expert panel. Read on the ClinGen curation page.'
    },
    procChest2012: {
      title: 'Antithrombotic therapy for VTE disease: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines',
      label: 'CHEST AT9 · VTE treatment 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3278049/',
      type: 'Professional guideline (GRADE)',
      note: 'Kearon et al., Chest 2012;141(2 Suppl):e419S–e496S, doi 10.1378/chest.11-2301. Recommendations 2.4 (DVT) and 5.3 (PE): start the VKA early, the same day as parenteral therapy, and continue parenteral anticoagulation for a minimum of 5 days and until the INR is 2.0 or above for at least 24 hours (Grade 1B). Read in full text on PMC (PMC3278049).'
    },
    procWsn: {
      title: 'Warfarin-induced skin necrosis: a narrative review of clinical features, risk factors, and treatment strategies',
      label: 'Warfarin skin necrosis review · Ann Med Surg 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12577927/',
      type: 'Narrative review',
      note: 'doi 10.1097/MS9.0000000000003848. Full text read. Protein C or S deficiency, high loading doses (above 10–15 mg), and lack of heparin bridging are the main risk factors; lesions usually on days 3–10; prevention by gradual warfarin start and heparin overlap until a stable therapeutic INR, typically within 5 days; treatment by stopping warfarin, IV vitamin K 5–10 mg, heparin, and protein C supplementation in deficiency. No formal ACCP or ASH guideline on this complication.'
    },
    procCeprotin: {
      title: 'CEPROTIN (protein C concentrate, human) prescribing information',
      label: 'FDA label · Ceprotin',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=926914a9-78b2-40ea-b37d-2a55c09bf275',
      type: 'Drug label',
      note: 'Indicated for neonates, children, and adults with severe congenital protein C deficiency to prevent and treat venous thrombosis and purpura fulminans.'
    }
  }
};
