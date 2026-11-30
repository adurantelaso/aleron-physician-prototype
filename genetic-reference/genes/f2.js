// F2 prothrombin c.*97G>A heterozygote record. Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'F2',
  meta: {
    full: 'Coagulation factor II, thrombin',
    sub: 'Prothrombin thrombophilia',
    tags: 'Thrombophilia Prothrombin G20210A 20210G>A PGM Venous thromboembolism VTE DVT Pulmonary embolism Pregnancy Contraception Estrogen Hormone therapy Prothrombin deficiency'
  },
  genotype: 'Heterozygous c.*97G>A',
  summary: 'The prothrombin variant (legacy G20210A) roughly triples the odds of a first venous thromboembolism (VTE), yet most carriers never have one. It does not warrant anticoagulation alone, but it rules out estrogen-containing contraception under US MEC 2024 and shapes surgery and pregnancy decisions.',
  table: {
    caption: 'Venous thromboembolism risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Absolute risk (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'first-vte',
        name: 'First VTE, per year',
        women: { risk: '0.34%', odds: '2.88' },
        men: { risk: '0.34%', odds: '2.91' }
      },
      {
        id: 'recurrence',
        name: 'Recurrent VTE after a first VTE, per year off anticoagulation',
        women: { risk: 'Not available', odds: '1.45', preliminary: true },
        men: { risk: 'Not available', odds: '1.45', preliminary: true }
      },
      {
        id: 'pregnancy-fh',
        name: 'Pregnancy-associated VTE, per pregnancy, family history of VTE',
        women: { risk: '1.0%', odds: '5.1' },
        men: null
      },
      {
        id: 'pregnancy-nofh',
        name: 'Pregnancy-associated VTE, per pregnancy, no family history',
        women: { risk: '0.8%', odds: '5.1', preliminary: true },
        men: null
      },
      {
        id: 'coc',
        name: 'VTE during combined oral contraceptive use, per year',
        women: { risk: 'Not established', odds: '6.09', preliminary: true },
        men: null
      },
      {
        id: 'hrt',
        name: 'VTE during oral menopausal hormone therapy',
        women: { risk: 'Not established', odds: 'Not established' },
        men: null
      }
    ],
    note: 'First-VTE and recurrence rates pool both sexes. First-VTE rates come from relatives of people with VTE and overstate risk for a carrier found by screening; no annual rate for carriers found by population screening is established. Pregnancy OR: all studies pooled, family history not separated. Hormone OR: carriers using hormones versus non-carrier non-users. † Not significant or single study.'
  },
  riskDetails: {
    notes: [
      'Annual rates come from relatives of people with VTE and a thrombophilia. First-VTE and recurrence figures pool both sexes unless a sex is named. Pregnancy figures use 95% credible intervals.'
    ],
    sections: [
      {
        title: 'First VTE, per year',
        rows: [
          {
            label: 'Women',
            text: 'Women: OR 2.88 (95% CI 2.18–3.80) versus non-carriers (2.80, 95% CI 2.25–3.48, sexes pooled), 9,134 cases and 17,606 controls from pooled databases. Sexes pooled: 0.34% per year (95% CI 0.22–0.49%) in heterozygous relatives of symptomatic probands; relative risk of DVT two- to fivefold in adults; ASH 2023: relative risk 2.35 (95% CI 1.46–3.78) in relatives with a family history. Segal 2009: evidence insufficient for carrier relatives.'
          },
          {
            label: 'Men',
            text: 'Men: OR 2.91 (95% CI 2.36–3.58) versus non-carriers (2.80, 95% CI 2.25–3.48, sexes pooled), 9,134 cases and 17,606 controls from pooled databases. Sexes pooled: 0.34% per year (95% CI 0.22–0.49%) in heterozygous relatives of symptomatic probands; relative risk of DVT two- to fivefold in adults; ASH 2023: relative risk 2.35 (95% CI 1.46–3.78) in relatives with a family history. Segal 2009: evidence insufficient for carrier relatives.'
          }
        ],
        sources: [ 'f2Lijfering2009', 'f2Simone2013', 'f2Genereviews', 'f2Ash2023', 'f2Segal2009' ]
      },
      {
        title: 'Recurrent VTE after a first VTE †',
        rows: [
          {
            label: 'Women',
            text: 'No variant-specific annual rate. Sexes pooled: in relatives with factor V Leiden, prothrombin 20210A, or high factor VIII together, cumulative recurrence 7% at 2 years, 11% at 5 years, 25% at 10 years. OR 1.45 (95% CI 0.96–2.2), not significant. ASH 2023: relative risk 1.34 (95% CI 1.05–1.71). At most a modest effect.'
          },
          {
            label: 'Men',
            text: 'No variant-specific annual rate. Sexes pooled: in relatives with factor V Leiden, prothrombin 20210A, or high factor VIII together, cumulative recurrence 7% at 2 years, 11% at 5 years, 25% at 10 years. OR 1.45 (95% CI 0.96–2.2), not significant. ASH 2023: relative risk 1.34 (95% CI 1.05–1.71). At most a modest effect.'
          }
        ],
        sources: [ 'f2Lijfering2009', 'f2Segal2009', 'f2Ash2023', 'f2Genereviews' ]
      },
      {
        title: 'Pregnancy-associated VTE, family history of VTE',
        rows: [
          {
            label: 'Women',
            text: '1.0% per pregnancy (95% credible interval 0.0–2.5%; 4 family studies), against 0.5% in non-carriers. All studies: 0.9% (0.2–2.0%), 0.0% antepartum (0.0–0.2%) and 0.9% postpartum (0.2–2.0%). OR 5.1 (95% credible interval 2.6–9.8), all 15 case-control and cohort studies pooled, family history not separated. ASH 2018 with a family history: 0% antepartum (0–0.73%), 0.95% postpartum (0–3.26%).'
          }
        ],
        sources: [ 'f2Croles2017', 'f2Ash2018' ]
      },
      {
        title: 'Pregnancy-associated VTE, no family history †',
        rows: [
          {
            label: 'Women',
            text: '0.8% per pregnancy (95% credible interval 0.1–2.0%), one cohort of 324 carriers, against 0.1% in non-carriers. OR 5.1 (95% credible interval 2.6–9.8) from all studies pooled, family history not separated. ASH 2018: antepartum and postpartum each below 1%.'
          }
        ],
        sources: [ 'f2Croles2017', 'f2Ash2018' ]
      },
      {
        title: 'VTE during combined oral contraceptive use †',
        rows: [
          {
            label: 'Women',
            text: 'OR 6.09 (95% CI 0.81–45.64), 3 studies, not significant; case-control studies only, 15.66 (95% CI 4.44–55.18). Stronger variant effect in oral contraceptive users (interaction p = 0.045).'
          }
        ],
        sources: [ 'f2Wu2005', 'f2Simone2013' ]
      },
      {
        title: 'VTE during oral menopausal hormone therapy',
        rows: [
          {
            label: 'Women',
            text: 'Not established: the only eligible study had 4 carriers, none using hormone therapy. ASH 2023 modeled relative risk 0.8 (95% CI 0.3–2.2) for a first VTE in postmenopausal carriers, not specific to hormone users.'
          }
        ],
        sources: [ 'f2Wu2005', 'f2Ash2023' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Manage hormone choices and risk situations here; refer VTE to hematology.',
      summary: 'No estrogen contraception, caution with menopausal hormones, and no routine pregnancy prophylaxis.',
      steps: [
        {
          title: 'Confirm the variant; record history',
          decision: 'History, more than genotype, drives most decisions.',
          actions: [
            [
              'c.*97G>A (legacy 20210G>A), heterozygous',
              'The plan applies; no confirmatory coagulation testing needed.',
              [ 'f2Genereviews', 'f2ClingenValidity' ]
            ],
            [
              'Homozygous, or factor V Leiden also reported',
              'See "If both copies are affected".',
              [ 'f2Ash2018', 'f2Clingen105' ]
            ],
            [
              'Another F2 missense or regulatory variant reported as thrombophilia',
              'Rare gain-of-function variants, some making thrombin resistant to antithrombin; these figures do not apply. Refer to hematology.',
              [ 'f2ClingenValidity' ]
            ],
            [
              'Loss-of-function F2 variant',
              'Not this plan: these cause recessive congenital prothrombin deficiency, a bleeding disorder. Ask the laboratory which condition the variant was classified for, take a bleeding history, and refer to hematology.',
              [ 'f2ClingenValidityDef' ]
            ],
            [
              'At diagnosis',
              'Record personal and first- or second-degree family VTE, with ages and circumstances; family history raises pregnancy risk and shapes hormone decisions.',
              [ 'f2Croles2017', 'f2Ash2023' ]
            ],
            [ 'No personal VTE', 'No long-term anticoagulation for one copy alone.', [ 'f2Genereviews' ] ]
          ]
        },
        {
          title: 'Choose contraception without estrogen',
          decision: 'US MEC 2024 rates combined hormonal contraception category 4 for any known thrombogenic mutation.',
          actions: [
            [
              'Combined pill, patch, or vaginal ring',
              'Do not prescribe (category 4); help current users switch. GeneReviews limits avoidance to carriers with prior VTE; this reference follows MEC.',
              [ 'f2Mec2024', 'f2Genereviews' ]
            ],
            [
              'Choosing a method',
              'Copper IUD category 1; levonorgestrel IUD, implant, and progestin-only pill category 2. Progestin-only methods did not raise VTE risk in carriers in one study.',
              [ 'f2Mec2024' ]
            ],
            [ 'Depot medroxyprogesterone acetate (DMPA)', 'Category 3: generally avoid.', [ 'f2Mec2024' ] ]
          ]
        },
        {
          title: 'Plan menopausal hormones cautiously',
          decision: 'Risk in carriers is unmeasured; offer non-hormonal treatment first.',
          actions: [
            [
              'Considering menopausal hormone therapy, no prior VTE',
              'Explain the unmeasured risk and offer non-hormonal options first. If she chooses hormones, transdermal estrogen may carry less clot risk than oral, unproven in thrombophilia.',
              [ 'f2Wu2005', 'f2Clingen105' ]
            ],
            [
              'Prior VTE',
              'Avoid estrogen-containing hormone therapy and contraception.',
              [ 'f2Genereviews' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy with obstetrics',
          decision: 'One copy alone does not call for prophylaxis; a personal VTE does, and other risk factors can.',
          actions: [
            [
              'Pregnant or planning, no personal VTE, with or without family history',
              'ASH 2018 suggests against antepartum (recommendation 19) and postpartum (recommendations 22 and 23) prophylaxis for this genotype alone. Share the result for standard VTE risk assessment.',
              [ 'f2Ash2018', 'f2Croles2017' ]
            ],
            [
              'Prior VTE, not on long-term anticoagulation',
              'Refer to maternal-fetal medicine and hematology before conception. ASH 2018 recommends postpartum anticoagulant prophylaxis after any prior VTE (recommendation 18, strong), usually for about 6 weeks when risk is highest; antepartum prophylaxis if the prior VTE was unprovoked or hormone-associated (recommendation 16, strong), but suggests against it after VTE with a nonhormonal temporary provoking factor and no other risk factors (recommendation 17).',
              [ 'f2Ash2018' ]
            ],
            [
              'Pregnancy loss or placental complications',
              'No pharmacological prophylaxis for pregnancy loss on the basis of inherited thrombophilia.',
              [ 'f2Clingen105' ]
            ]
          ]
        },
        {
          title: 'Plan for surgery, immobility, and travel',
          decision: 'Prophylaxis follows the situation and its other risk factors.',
          actions: [
            [
              'Before surgery or another high-risk exposure',
              "Make sure the team's VTE risk assessment counts the variant.",
              [ 'f2Genereviews' ]
            ],
            [
              'Minor transient risk factor, such as immobility, minor injury, or illness',
              'No added prophylaxis for this result alone; decide case by case.',
              [ 'f2Ash2023' ]
            ],
            [
              'Long-distance air travel',
              'Carriers may have higher VTE risk after air travel; include it in the risk discussion.',
              [ 'f2Genereviews' ]
            ]
          ]
        },
        {
          title: 'Refer to hematology after a VTE',
          decision: 'The variant matters mainly for treatment duration.',
          actions: [
            [
              'Acute VTE',
              'Standard treatment: a DOAC over warfarin for 3–6 months; the variant alone does not extend it.',
              [ 'f2Ash2020', 'f2Genereviews' ]
            ],
            [
              'VTE provoked by a nonsurgical major transient risk factor, pregnancy or postpartum, or estrogen contraception',
              'Indefinite anticoagulation suggested with a thrombophilia; hematology weighs bleeding risk.',
              [ 'f2Ash2023' ]
            ],
            [
              'Unprovoked VTE',
              'Indefinite anticoagulation unless bleeding risk is high, whatever the thrombophilia result.',
              [ 'f2Ash2020', 'f2Ash2023' ]
            ],
            [
              'VTE provoked by surgery',
              'Stop after primary treatment; thrombophilia does not extend it.',
              [ 'f2Ash2023' ]
            ]
          ]
        },
        {
          title: 'Decide on testing relatives',
          decision: 'ASH 2023 advises against it: about 5 fewer VTE per 1000 risk episodes in relatives with a family history.',
          actions: [
            [
              'Adult relatives',
              'Inform them; do not test to guide prophylaxis, contraception, or menopausal hormones. A relative found to carry the variant falls under US MEC category 4 for combined hormonal contraception; discuss this before testing.',
              [ 'f2Ash2023', 'f2Mec2024' ]
            ],
            [
              'Partner also carries c.*97G>A',
              'Children can inherit two copies; offer genetic counseling.',
              [ 'f2Genereviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Counsel and plan risk situations here; refer VTE to hematology.',
      summary: 'No anticoagulation or monitoring for the result alone.',
      steps: [
        {
          title: 'Confirm the variant; record history',
          decision: 'History, more than genotype, drives most decisions.',
          actions: [
            [
              'c.*97G>A (legacy 20210G>A), heterozygous',
              'The plan applies; no confirmatory coagulation testing needed.',
              [ 'f2Genereviews', 'f2ClingenValidity' ]
            ],
            [
              'Homozygous, or factor V Leiden also reported',
              'See "If both copies are affected".',
              [ 'f2Ash2018', 'f2Clingen105' ]
            ],
            [
              'Another F2 missense or regulatory variant reported as thrombophilia',
              'Rare gain-of-function variants, some making thrombin resistant to antithrombin; these figures do not apply. Refer to hematology.',
              [ 'f2ClingenValidity' ]
            ],
            [
              'Loss-of-function F2 variant',
              'Not this plan: these cause recessive congenital prothrombin deficiency, a bleeding disorder. Ask the laboratory which condition the variant was classified for, take a bleeding history, and refer to hematology.',
              [ 'f2ClingenValidityDef' ]
            ],
            [
              'At diagnosis',
              'Record personal and first- or second-degree family VTE, with ages and circumstances.',
              [ 'f2Croles2017', 'f2Ash2023' ]
            ],
            [ 'No personal VTE', 'No long-term anticoagulation for one copy alone.', [ 'f2Genereviews' ] ]
          ]
        },
        {
          title: 'Plan for surgery, immobility, and travel',
          decision: 'Prophylaxis follows the situation and its other risk factors.',
          actions: [
            [
              'Before surgery or another high-risk exposure',
              "Make sure the team's VTE risk assessment counts the variant.",
              [ 'f2Genereviews' ]
            ],
            [
              'Minor transient risk factor, such as immobility, minor injury, or illness',
              'No added prophylaxis for this result alone; decide case by case.',
              [ 'f2Ash2023' ]
            ],
            [
              'Long-distance air travel',
              'Carriers may have higher VTE risk after air travel; include it in the risk discussion.',
              [ 'f2Genereviews' ]
            ]
          ]
        },
        {
          title: 'Refer to hematology after a VTE',
          decision: 'The variant matters mainly for treatment duration.',
          actions: [
            [
              'Acute VTE',
              'Standard treatment: a DOAC over warfarin for 3–6 months; the variant alone does not extend it.',
              [ 'f2Ash2020', 'f2Genereviews' ]
            ],
            [
              'VTE provoked by a nonsurgical major transient risk factor',
              'Indefinite anticoagulation suggested with a thrombophilia; hematology weighs bleeding risk.',
              [ 'f2Ash2023' ]
            ],
            [
              'Unprovoked VTE',
              'Indefinite anticoagulation unless bleeding risk is high, whatever the thrombophilia result.',
              [ 'f2Ash2020', 'f2Ash2023' ]
            ],
            [
              'VTE provoked by surgery',
              'Stop after primary treatment; thrombophilia does not extend it.',
              [ 'f2Ash2023' ]
            ]
          ]
        },
        {
          title: 'Decide on testing relatives',
          decision: 'ASH 2023 advises against it: about 5 fewer VTE per 1000 risk episodes in relatives with a family history.',
          actions: [
            [
              'Adult relatives',
              'Inform them; do not test to guide prophylaxis, contraception, or menopausal hormones. A relative found to carry the variant falls under US MEC category 4 for combined hormonal contraception; discuss this before testing.',
              [ 'f2Ash2023', 'f2Mec2024' ]
            ],
            [
              'Partner also carries c.*97G>A',
              'Children can inherit two copies; offer genetic counseling.',
              [ 'f2Genereviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No screening, imaging, or laboratory follow-up for an asymptomatic carrier; review before risk situations such as surgery or pregnancy.',
    sources: [ 'f2Genereviews' ]
  },
  otherGuidance: {
    title: 'Other condition guidance',
    items: [
      {
        name: 'Pregnancy complications',
        text: 'The variant may raise the risk of pregnancy loss; links with preeclampsia, growth restriction, and placental abruption are controversial.',
        sources: [ 'f2Genereviews', 'f2Clingen105' ],
        populations: [ 'women' ]
      },
      {
        name: 'Thrombosis in childhood',
        text: 'Relative risk three- to fourfold in heterozygous children; most carriers with thrombosis stay well until adulthood. No gene-specific schedule for children.',
        sources: [ 'f2Genereviews' ]
      }
    ]
  },
  closingNote: 'If hematology already manages anticoagulation after a VTE, coordinate hormone and pregnancy decisions with them.',
  details: [
    {
      title: 'Severity',
      text: 'Usually a leg DVT or pulmonary embolism in adulthood; some heterozygotes have recurrent events before age 30 years. Risk rises with a second copy, coexisting factor V Leiden, and acquired thrombophilia.',
      sources: [ 'f2Genereviews' ]
    },
    {
      title: 'Frequency',
      text: 'Median prevalence 6.1% among patients with VTE. The compound genotype with factor V Leiden occurs in about 22 per 100,000 people in the US.',
      sources: [ 'f2Ash2023', 'f2Clingen105' ]
    },
    {
      title: 'Mechanism',
      text: 'A 3′ untranslated region variant that increases prothrombin production (gain of function). ClinGen: Definitive for autosomal dominant thrombophilia.',
      sources: [ 'f2ClingenValidity' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Homozygous: first VTE OR 6.74 (95% CI 2.19–20.72). Pregnancy OR 21.1 (credible interval 0.0–727.4); ASH 2018 estimates about 1.6% antepartum and about 2% postpartum (pooled with homozygous factor V Leiden, wide CI) without family history, suggests against antepartum prophylaxis without family history (recommendation 20) and for postpartum prophylaxis regardless (recommendation 26). GeneReviews: avoid estrogen contraception and hormone therapy with or without prior VTE. Compound heterozygous with factor V Leiden: first VTE OR 3.42 (95% CI 1.64–7.13) pooled and 6.7 (95% CI 2.9–16) in relatives; 2.5% per pregnancy in family studies (OR 21.2); with combined oral contraceptives, OR 17–110 versus oral contraceptive users without either variant and OR 7.85 (95% CI 1.65–37.41) versus non-users without either variant in a meta-analysis of 2 studies; ASH 2018 suggests antepartum (recommendation 21) and postpartum prophylaxis for 6 weeks. Refer to hematology.',
    sources: [ 'f2Simone2013', 'f2Croles2017', 'f2Ash2018', 'f2Genereviews', 'f2Clingen105', 'f2Ash2023' ]
  },
  notes: [
    'Absolute risks are rates per year or per pregnancy, not lifetime risks. First-VTE and recurrence rates come from family cohorts and overstate risk for a carrier found on a screening panel. Odds ratios are not multipliers of the displayed absolute risks.',
    'Guidance follows ASH 2023 for testing and relatives, ASH 2018 for pregnancy, ASH 2020 for VTE treatment, and US MEC 2024 for contraception. Sources differ: MEC 2024 rates combined hormonal contraception category 4 for any known thrombogenic mutation, while GeneReviews limits avoidance to carriers with prior VTE or two copies, and ASH 2023 advises against testing women before contraception even with a family history. This reference follows MEC once the result is known. There is no ClinGen actionability report for heterozygous prothrombin c.*97G>A; AC105 covers it only in combination with factor V Leiden.',
    'Read secondhand or in part: GeneReviews (Kujovich) was read as its Europe PMC summary because NCBI Bookshelf showed a bot check. ACOG Practice Bulletin 197 (2018) was not accessible and is not cited. ASH 2018 and ASH 2020 were read through a summarizing fetch rather than direct full text. Segal 2009 and Lijfering 2009 were read as abstracts; Simone 2013 results were read in the PMC full text; Wu 2005 was read in full.',
    'Invitae test 16001 lists F2 (NM_000506.3) with sequencing and deletion/duplication analysis, so a pathogenic F2 variant other than c.*97G>A could be reported. This page applies only to c.*97G>A.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'f2Lijfering2009', 'f2Croles2017', 'f2Ash2023', 'f2Ash2018', 'f2Mec2024', 'f2Genereviews', 'f2Clingen105' ],
  sources: {
    f2Ash2023: {
      title: 'American Society of Hematology 2023 guidelines for management of venous thromboembolism: thrombophilia testing',
      label: 'ASH · Thrombophilia testing 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10709681/',
      type: 'US clinical guideline',
      note: 'Middeldorp et al., Blood Adv 2023;7:7101–7138. Recommendations 1–23 on testing patients with VTE, relatives, and women considering hormones or pregnancy; Table 3 relative risks of recurrence and Table 4 relative risks of a first VTE by thrombophilia; read in full text.'
    },
    f2Ash2018: {
      title: 'American Society of Hematology 2018 guidelines for management of venous thromboembolism: venous thromboembolism in the context of pregnancy',
      label: 'ASH · VTE in pregnancy 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6258928/',
      type: 'US clinical guideline',
      note: 'Bates et al., Blood Adv 2018;2:3317–3359. Recommendations 19–26 on antepartum and postpartum prophylaxis by thrombophilia and family history, the panel’s baseline risk estimates, and LMWH dosing. Read through a summarizing fetch of the PMC page because direct download showed a bot check.'
    },
    f2Ash2020: {
      title: 'American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of deep vein thrombosis and pulmonary embolism',
      label: 'ASH · VTE treatment 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7556153/',
      type: 'US clinical guideline',
      note: 'Ortel et al., Blood Adv 2020;4:4693–4738. DOACs suggested over VKAs, 3–6 months of primary treatment, indefinite antithrombotic therapy suggested after unprovoked VTE or VTE with a chronic risk factor. Read through a summarizing fetch.'
    },
    f2Croles2017: {
      title: 'Pregnancy, thrombophilia, and the risk of a first venous thrombosis: systematic review and bayesian meta-analysis',
      label: 'Croles et al. · BMJ 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5657463/',
      type: 'Systematic review and meta-analysis',
      note: 'BMJ 2017;359:j4452. Odds ratios (Table 1) and absolute risks per pregnancy, antepartum and postpartum, in family and non-family studies (Table 2), 36 studies; read in full text.'
    },
    f2Lijfering2009: {
      title: 'Selective testing for thrombophilia in patients with first venous thrombosis: results from a retrospective family cohort study on absolute thrombotic risk for currently known thrombophilic defects in 2479 relatives',
      label: 'Lijfering et al. · Blood 2009',
      url: 'https://doi.org/10.1182/blood-2008-10-184879',
      type: 'Retrospective family cohort study',
      note: 'Blood 2009;113:5314–5322. Annual incidence of a first VTE in relatives of symptomatic probands by thrombophilia, and cumulative recurrence at 2, 5, and 10 years. Read as abstract.'
    },
    f2Mec2024: {
      title: 'U.S. Medical Eligibility Criteria for Contraceptive Use, 2024',
      label: 'CDC · US MEC 2024',
      url: 'https://www.cdc.gov/mmwr/volumes/73/rr/rr7304a1.htm',
      type: 'US contraception guideline',
      note: 'MMWR Recomm Rep 2024;73(4). Known thrombophilia (factor V Leiden, prothrombin mutation, protein C, protein S, or antithrombin deficiency): copper IUD 1, levonorgestrel IUD 2, implant 2, DMPA 3, progestin-only pill 2, combined hormonal contraception 4. Read in full text through Europe PMC (PMC11315372).'
    },
    f2Wu2005: {
      title: 'Oral contraceptives, hormone replacement therapy, thrombophilias and risk of venous thromboembolism: a systematic review. The TREATS Study',
      label: 'Wu et al. · Thromb Haemost 2005',
      url: 'https://doi.org/10.1160/TH04-11-0759',
      type: 'Systematic review and meta-analysis',
      note: 'Thromb Haemost 2005;94:17–25. Pooled odds ratios for VTE in women with a thrombophilia using oral contraceptives or oral hormone replacement therapy, compared with non-users without the thrombophilia; read in full text.'
    },
    f2Simone2013: {
      title: 'Risk of venous thromboembolism associated with single and combined effects of factor V Leiden, prothrombin 20210A and methylenetetrahydrofolate reductase C677T: a meta-analysis involving over 11,000 cases and 21,000 controls',
      label: 'Simone et al. · Eur J Epidemiol 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3935237/',
      type: 'Individual-data meta-analysis',
      note: 'Eur J Epidemiol 2013;28:621–647. Odds ratios for a first VTE in heterozygous and homozygous carriers of factor V Leiden and prothrombin 20210A and in double heterozygotes, from 31 databases. Prothrombin analysis: 9,134 cases and 17,606 controls, OR 2.80 (2.25–3.48); men 2.91, women 2.88; homozygous 6.74 (2.19–20.72). Results and Table 3 read through the PMC BioC full text; the abstract repeats 2.79 for homozygotes in error.'
    },
    f2Segal2009: {
      title: 'Predictive value of factor V Leiden and prothrombin G20210A in adults with venous thromboembolism and in family members of those with a mutation: a systematic review',
      label: 'Segal et al. · JAMA 2009',
      url: 'https://doi.org/10.1001/jama.2009.853',
      type: 'Systematic review',
      note: 'JAMA 2009;301:2472–2485. Odds ratios for recurrent VTE in carriers and for VTE in carrier relatives. Read as abstract.'
    },
    f2Genereviews: {
      title: 'Prothrombin Thrombophilia',
      label: 'GeneReviews · Prothrombin thrombophilia',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1148/',
      type: 'Clinical reference',
      note: 'Kujovich JL. Two- to fivefold relative risk of DVT in heterozygotes, modest effect on recurrence, air travel, no long-term anticoagulation for heterozygosity alone, review before surgery or pregnancy, estrogen avoidance after VTE or with two copies, no consensus on pregnancy management, inheritance. Read as the Europe PMC summary.'
    },
    f2Clingen105: {
      title: 'ClinGen Actionability Adult Summary Report: Factor V Leiden thrombophilia, homozygous (includes compound heterozygous factor V Leiden and prothrombin G20210A)',
      label: 'ClinGen · Actionability AC105',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC105',
      type: 'Actionability curation',
      note: 'Compound heterozygote frequency, relative odds in compound heterozygous relatives, contraceptive OR 17–110, transdermal versus oral hormone therapy, no prophylaxis for pregnancy loss in inherited thrombophilia. Read through the ClinGen API.'
    },
    f2ClingenValidity: {
      title: 'ClinGen gene-disease validity: F2 and thrombophilia due to thrombin defect',
      label: 'ClinGen · F2 thrombophilia validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_6389b3a3-ef86-4588-9be8-eb79dcb8d3cd-2020-06-24T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, gain of function; c.*97G>A increases prothrombin synthesis and other variants cause resistance to antithrombin; approved June 24, 2020.'
    },
    f2ClingenValidityDef: {
      title: 'ClinGen gene-disease validity: F2 and congenital prothrombin deficiency',
      label: 'ClinGen · F2 prothrombin deficiency validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_6ba9c4b9-9984-4d31-a9ae-bf638838f201-2020-06-24T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal recessive congenital prothrombin deficiency; approved June 24, 2020. Supports routing loss-of-function variants away from this page.'
    }
  }
};
