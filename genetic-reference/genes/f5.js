// F5 factor V Leiden heterozygote record. Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'F5',
  meta: {
    full: 'Coagulation factor V',
    sub: 'Factor V Leiden thrombophilia',
    tags: 'Thrombophilia Factor V Leiden FVL R506Q APC resistance Venous thromboembolism VTE DVT Pulmonary embolism Pregnancy Contraception Estrogen Hormone therapy Factor V deficiency'
  },
  genotype: 'Heterozygous factor V Leiden',
  summary: 'Factor V Leiden (p.Arg534Gln, legacy R506Q) resists activated protein C and raises the odds of a first venous thromboembolism (VTE) about fourfold, yet most carriers never have one. It does not warrant anticoagulation alone, but it rules out estrogen-containing contraception and shapes hormone, surgery, and pregnancy decisions.',
  table: {
    caption: 'Venous thromboembolism risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Absolute risk (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'first-vte',
        name: 'First VTE, per year',
        women: { risk: 'About 0.2% (screened carriers); 0.49% with affected relatives', odds: '4.22' },
        men: { risk: 'About 0.2% (screened carriers); 0.49% with affected relatives', odds: '4.22' }
      },
      {
        id: 'recurrence',
        name: 'Recurrent VTE after a first VTE, per year off anticoagulation',
        women: { risk: 'Not established', odds: '1.56' },
        men: { risk: 'Not established', odds: '1.56' }
      },
      {
        id: 'pregnancy-fh',
        name: 'Pregnancy-associated VTE, per pregnancy, family history of VTE',
        women: { risk: '2.4%', odds: '6.4 (all studies)' },
        men: null
      },
      {
        id: 'pregnancy-nofh',
        name: 'Pregnancy-associated VTE, per pregnancy, no family history',
        women: { risk: '0.4%', odds: '6.4 (all studies)' },
        men: null
      },
      {
        id: 'coc',
        name: 'VTE during combined oral contraceptive use, per year',
        women: { risk: '0.29%', odds: '15.62' },
        men: null
      },
      {
        id: 'hrt',
        name: 'VTE during oral menopausal hormone therapy',
        women: { risk: 'Not established', odds: '13.16' },
        men: null
      }
    ],
    note: 'First-VTE and recurrence rows pool both sexes; Evidence gives first-VTE odds ratios by sex in all carriers. First-VTE rates with affected relatives come from relatives of people with VTE and overstate risk for a carrier found by screening. The pregnancy OR pools all studies; family history was not separated. Hormone ORs: carriers using hormones versus non-carrier non-users.'
  },
  riskDetails: {
    notes: [
      'Annual rates without another label come from relatives of people with VTE and a thrombophilia. Pregnancy figures use 95% credible intervals.'
    ],
    sections: [
      {
        title: 'First VTE, per year',
        rows: [
          {
            label: 'Women',
            text: 'Sex-stratified OR in all carriers, women: 3.82 (95% CI 2.78–5.26), not significantly different from men. Sexes pooled: About 0.2% per year (2 per 1000 person-years) in carriers found by population screening; 0.49% per year (95% CI 0.39–0.60%) in heterozygous relatives of symptomatic probands; lifetime about 10%. OR 4.22 (95% CI 3.35–5.32) versus non-carriers in heterozygous carriers, 31 pooled databases. All carriers: younger than 45 years, OR 5.43; 45 years or older, OR 3.71. The table shows the sexes-pooled heterozygous OR. Carrier versus non-carrier relatives: OR 3.5 (95% CI 2.5–5.0). ASH 2023: relative risk 2.71 (95% CI 2.06–3.56) in relatives with a family history.'
          },
          {
            label: 'Men',
            text: 'Sex-stratified OR in all carriers, men: 5.06 (95% CI 3.89–6.59), not significantly different from women. Sexes pooled: About 0.2% per year (2 per 1000 person-years) in carriers found by population screening; 0.49% per year (95% CI 0.39–0.60%) in heterozygous relatives of symptomatic probands; lifetime about 10%. OR 4.22 (95% CI 3.35–5.32) versus non-carriers in heterozygous carriers, 31 pooled databases. All carriers: younger than 45 years, OR 5.43; 45 years or older, OR 3.71. The table shows the sexes-pooled heterozygous OR. Carrier versus non-carrier relatives: OR 3.5 (95% CI 2.5–5.0). ASH 2023: relative risk 2.71 (95% CI 2.06–3.56) in relatives with a family history.'
          }
        ],
        sources: [ 'f5Lijfering2009', 'f5Clingen106', 'f5Simone2013', 'f5Segal2009', 'f5Ash2023' ]
      },
      {
        title: 'Recurrent VTE after a first VTE',
        rows: [
          {
            label: 'Women',
            text: 'No variant-specific annual rate. Sexes pooled: relatives with factor V Leiden, prothrombin 20210A, or high factor VIII, pooled: cumulative recurrence 7% at 2 years, 11% at 5 years, 25% at 10 years. OR 1.56 (95% CI 1.14–2.12), 13 studies; unprovoked VTE only, 1.17 (95% CI 0.63–2.18). ASH 2023: relative risk 1.36 (95% CI 1.19–1.57). Anticoagulation lowers recurrence by about the same relative amount as in non-carriers.'
          },
          {
            label: 'Men',
            text: 'No variant-specific annual rate. Sexes pooled: relatives with factor V Leiden, prothrombin 20210A, or high factor VIII, pooled: cumulative recurrence 7% at 2 years, 11% at 5 years, 25% at 10 years. OR 1.56 (95% CI 1.14–2.12), 13 studies; unprovoked VTE only, 1.17 (95% CI 0.63–2.18). ASH 2023: relative risk 1.36 (95% CI 1.19–1.57). Anticoagulation lowers recurrence by about the same relative amount as in non-carriers.'
          }
        ],
        sources: [ 'f5Lijfering2009', 'f5Segal2009', 'f5Clingen106', 'f5Ash2023' ]
      },
      {
        title: 'Pregnancy-associated VTE, family history of VTE',
        rows: [
          {
            label: 'Women',
            text: '2.4% per pregnancy (95% credible interval 0.9–4.4%) in family studies (8 studies, 1359 carriers): antepartum 0.4% (0.0–0.9%), postpartum 2.5% (1.2–4.4%); non-carriers 0.5%. Antepartum and postpartum risks are separate estimates and do not sum to the per-pregnancy figure. All studies: 1.1% (0.3–1.9%), 0.4% antepartum and 2.0% postpartum. OR 6.4 (4.0–9.7) versus non-carriers, 27 case-control and cohort studies, family history not separated. ASH 2018 with a family history: 0.50% antepartum, 0.62% postpartum.'
          }
        ],
        sources: [ 'f5Croles2017', 'f5Ash2018' ]
      },
      {
        title: 'Pregnancy-associated VTE, no family history',
        rows: [
          {
            label: 'Women',
            text: '0.4% per pregnancy (95% credible interval 0.0–0.9%), non-family cohorts (9 studies, 1672 carriers), against 0.1% in non-carriers. OR 6.4 (4.0–9.7) across all studies, family history not separated. ASH 2018: antepartum and postpartum each below 1%; ClinGen: 0.5–1.2%.'
          }
        ],
        sources: [ 'f5Croles2017', 'f5Ash2018', 'f5Clingen106' ]
      },
      {
        title: 'VTE during combined oral contraceptive use',
        rows: [
          {
            label: 'Women',
            text: '0.29% per year: 28.5 per 10,000 woman-years in carriers using estrogen-containing contraception against 5.7 per 10,000 in carriers not using it (one study). OR 15.62 (95% CI 8.66–28.15), mostly heterozygous carriers; case-control studies only, 19.43 (95% CI 11.42–33.06). Ischemic stroke OR 11.2 (95% CI 4.2–29) versus non-carrier non-users.'
          }
        ],
        sources: [ 'f5Clingen106', 'f5Wu2005' ]
      },
      {
        title: 'VTE during oral menopausal hormone therapy',
        rows: [
          {
            label: 'Women',
            text: 'OR 13.16 (95% CI 4.28–40.47), 2 studies; 7- to 15-fold higher risk. Transdermal estrogen appears to carry less risk than oral, with or without thrombophilia; no prospective trial confirms its safety in carriers.'
          }
        ],
        sources: [ 'f5Wu2005', 'f5Clingen106' ]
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
              'c.1601G>A (p.Arg534Gln), heterozygous',
              'The plan applies; no confirmatory coagulation testing needed.',
              [ 'f5Genereviews', 'f5ClingenValidity' ]
            ],
            [
              'Homozygous, or prothrombin c.*97G>A also reported',
              'See "If both copies are affected".',
              [ 'f5Clingen105', 'f5Ash2018' ]
            ],
            [
              'Any other pathogenic F5 variant',
              'Not this plan: loss-of-function variants cause recessive congenital factor V deficiency, a bleeding disorder. Ask the laboratory which condition the variant was classified for, take a bleeding history, and refer to hematology.',
              [ 'f5ClingenValidityDef', 'f5ClingenValidity' ]
            ],
            [
              'At diagnosis',
              'Record personal and first- or second-degree family VTE, with ages and circumstances; family history raises pregnancy risk and shapes hormone decisions.',
              [ 'f5Croles2017', 'f5Ash2023' ]
            ],
            [
              'No personal VTE',
              'No long-term prophylactic anticoagulation for this result.',
              [ 'f5Genereviews', 'f5Clingen106' ]
            ]
          ]
        },
        {
          title: 'Choose contraception without estrogen',
          decision: 'US MEC 2024 rates combined hormonal contraception category 4 for any known thrombogenic mutation.',
          actions: [
            [
              'Combined pill, patch, or vaginal ring',
              'Do not prescribe (category 4); help current users switch.',
              [ 'f5Mec2024', 'f5Clingen106' ]
            ],
            [
              'Choosing a method',
              'Copper IUD category 1; levonorgestrel IUD, implant, and progestin-only pill category 2.',
              [ 'f5Mec2024' ]
            ],
            [
              'Depot medroxyprogesterone acetate (DMPA)',
              'Category 3: generally avoid; it carried the highest relative risk among progestin-only methods in one study.',
              [ 'f5Mec2024' ]
            ]
          ]
        },
        {
          title: 'Plan menopausal hormones cautiously',
          decision: 'Offer non-hormonal treatment first.',
          actions: [
            [
              'Considering menopausal hormone therapy',
              'Explain the higher risk (OR 13.16 with oral therapy) and offer non-hormonal options first.',
              [ 'f5Clingen106', 'f5Wu2005' ]
            ],
            [
              'Severe symptoms and she chooses hormones',
              'Avoid oral estrogen; use a transdermal preparation for a short course. Lower transdermal risk is suggested but unproven in carriers.',
              [ 'f5Genereviews', 'f5Clingen106' ]
            ],
            [
              'Prior VTE',
              'Avoid estrogen-containing hormone therapy and contraception.',
              [ 'f5Genereviews', 'f5Clingen106' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy with obstetrics',
          decision: 'One copy alone does not call for prophylaxis; personal VTE, cesarean delivery, and other risk factors can.',
          actions: [
            [
              'Pregnant or planning, no personal VTE, with or without family history',
              'ASH 2018 suggests against antepartum (recommendation 19) and postpartum (recommendations 22 and 23) prophylaxis for this genotype alone. Share the result for standard VTE risk assessment.',
              [ 'f5Ash2018', 'f5Croles2017' ]
            ],
            [
              'Cesarean delivery or other added obstetric risk',
              'Postpartum pharmacological prophylaxis can be considered; obstetrics decides on the full risk profile.',
              [ 'f5Clingen106' ]
            ],
            [
              'Prior VTE, not on long-term anticoagulation',
              'Postpartum anticoagulant prophylaxis is recommended (ASH 2018 recommendation 18, strong), usually LMWH for 6 weeks. Antepartum prophylaxis is recommended if the prior VTE was unprovoked or hormone-associated (recommendation 16, strong), and suggested against if it followed a nonhormonal temporary provoking factor with no other risk factors (recommendation 17). Refer to maternal-fetal medicine and hematology before conception; recurrence in pregnancy may reach 10–20% (ClinGen estimate from pre-2018 guidance).',
              [ 'f5Ash2018', 'f5Clingen106' ]
            ],
            [
              'Pregnancy loss or placental complications',
              'No heparin or aspirin for pregnancy loss on the basis of this result; trials in recurrent loss showed no benefit.',
              [ 'f5Clingen106' ]
            ]
          ]
        },
        {
          title: 'Plan for surgery and hospital stays',
          decision: 'Prophylaxis follows the situation and its other risk factors.',
          actions: [
            [
              'Major surgery, trauma, or hospital admission',
              'Tell the surgical and anesthesia teams about the result and make sure their VTE risk assessment counts the variant; short prophylaxis may prevent a first VTE.',
              [ 'f5Genereviews' ]
            ],
            [
              'Minor transient risk factor, such as immobility, minor injury, or illness',
              'No added prophylaxis for this result alone; decide case by case.',
              [ 'f5Ash2023' ]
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
              [ 'f5Ash2020', 'f5Genereviews' ]
            ],
            [
              'VTE provoked by a nonsurgical major transient risk factor, pregnancy or postpartum, or estrogen contraception',
              'Indefinite anticoagulation suggested with a thrombophilia; hematology weighs bleeding risk.',
              [ 'f5Ash2023' ]
            ],
            [
              'Unprovoked VTE',
              'Indefinite anticoagulation unless bleeding risk is high, whatever the thrombophilia result.',
              [ 'f5Ash2020', 'f5Ash2023' ]
            ],
            [
              'VTE provoked by surgery',
              'Stop after primary treatment; thrombophilia does not extend it.',
              [ 'f5Ash2023' ]
            ]
          ]
        },
        {
          title: 'Decide on testing relatives',
          decision: 'ASH 2023 advises against it: about 5 fewer VTE per 1000 risk episodes in relatives with a family history.',
          actions: [
            [
              'Adult relatives',
              'Inform them; do not test to guide prophylaxis, contraception, or menopausal hormones. A relative may choose testing after counseling. A relative who is tested and found to carry the variant falls under US MEC category 4 for combined hormonal contraception; discuss this before testing.',
              [ 'f5Ash2023', 'f5Genereviews', 'f5Mec2024' ]
            ],
            [
              'Partner also carries factor V Leiden',
              'Each child has a 25% chance of two copies; offer genetic counseling.',
              [ 'f5Genereviews' ]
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
              'c.1601G>A (p.Arg534Gln), heterozygous',
              'The plan applies; no confirmatory coagulation testing needed.',
              [ 'f5Genereviews', 'f5ClingenValidity' ]
            ],
            [
              'Homozygous, or prothrombin c.*97G>A also reported',
              'See "If both copies are affected".',
              [ 'f5Clingen105', 'f5Ash2018' ]
            ],
            [
              'Any other pathogenic F5 variant',
              'Not this plan: loss-of-function variants cause recessive congenital factor V deficiency, a bleeding disorder. Ask the laboratory which condition the variant was classified for, take a bleeding history, and refer to hematology.',
              [ 'f5ClingenValidityDef', 'f5ClingenValidity' ]
            ],
            [
              'At diagnosis',
              'Record personal and first- or second-degree family VTE, with ages and circumstances.',
              [ 'f5Croles2017', 'f5Ash2023' ]
            ],
            [
              'No personal VTE',
              'No long-term prophylactic anticoagulation for this result.',
              [ 'f5Genereviews', 'f5Clingen106' ]
            ]
          ]
        },
        {
          title: 'Plan for surgery and hospital stays',
          decision: 'Prophylaxis follows the situation and its other risk factors.',
          actions: [
            [
              'Major surgery, trauma, or hospital admission',
              'Tell the surgical and anesthesia teams about the result and make sure their VTE risk assessment counts the variant; short prophylaxis may prevent a first VTE.',
              [ 'f5Genereviews' ]
            ],
            [
              'Minor transient risk factor, such as immobility, minor injury, or illness',
              'No added prophylaxis for this result alone; decide case by case.',
              [ 'f5Ash2023' ]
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
              [ 'f5Ash2020', 'f5Genereviews' ]
            ],
            [
              'VTE provoked by a nonsurgical major transient risk factor',
              'Indefinite anticoagulation suggested with a thrombophilia; hematology weighs bleeding risk.',
              [ 'f5Ash2023' ]
            ],
            [
              'Unprovoked VTE',
              'Indefinite anticoagulation unless bleeding risk is high, whatever the thrombophilia result.',
              [ 'f5Ash2020', 'f5Ash2023' ]
            ],
            [
              'VTE provoked by surgery',
              'Stop after primary treatment; thrombophilia does not extend it.',
              [ 'f5Ash2023' ]
            ]
          ]
        },
        {
          title: 'Decide on testing relatives',
          decision: 'ASH 2023 advises against it: about 5 fewer VTE per 1000 risk episodes in relatives with a family history.',
          actions: [
            [
              'Adult relatives',
              'Inform them; do not test to guide prophylaxis, contraception, or menopausal hormones. A relative may choose testing after counseling. A relative who is tested and found to carry the variant falls under US MEC category 4 for combined hormonal contraception; discuss this before testing.',
              [ 'f5Ash2023', 'f5Genereviews', 'f5Mec2024' ]
            ],
            [
              'Partner also carries factor V Leiden',
              'Each child has a 25% chance of two copies; offer genetic counseling.',
              [ 'f5Genereviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No screening, imaging, or laboratory follow-up for an asymptomatic carrier, and no routine thrombophilia testing before risk situations.',
    sources: [ 'f5Clingen106' ]
  },
  otherGuidance: {
    title: 'Other condition guidance',
    items: [
      {
        name: 'Pregnancy loss',
        text: 'Meta-analyses of weak studies report modestly higher odds of pregnancy loss (OR 1.52 and 2.03).',
        sources: [ 'f5Clingen106' ],
        populations: [ 'women' ]
      }
    ]
  },
  closingNote: 'If hematology already manages anticoagulation after a VTE, coordinate hormone and pregnancy decisions with them.',
  details: [
    {
      title: 'Severity',
      text: 'Leg DVT is the most common event. Pulmonary embolism carries most early mortality; about 30% with DVT develop post-thrombotic syndrome. Heterozygosity does not shorten life expectancy.',
      sources: [ 'f5Clingen106' ]
    },
    {
      title: 'Frequency',
      text: 'In the US, about 5.1% of non-Hispanic white, 2.0% of Hispanic white, and 1.2% of African American people are heterozygous. Present in 15–20% of people with a first VTE (ASH 2023 median 17.5%).',
      sources: [ 'f5Clingen106', 'f5Ash2023' ]
    },
    {
      title: 'What raises risk in a carrier',
      text: 'Age, obesity, pregnancy, estrogen, surgery, cancer, travel, family history of VTE, a second copy, or a second thrombophilia. The course varies even within a family.',
      sources: [ 'f5Genereviews', 'f5Clingen106' ]
    },
    {
      title: 'Mechanism',
      text: 'Loss of one of three activated protein C cleavage sites slows factor V inactivation and increases thrombin generation. ClinGen: Definitive for autosomal dominant thrombophilia.',
      sources: [ 'f5ClingenValidity', 'f5Clingen106' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Homozygous: first VTE OR 11.45 (95% CI 6.79–19.29) pooled, OR 18 (95% CI 7.8–40) in relatives, about 15 per 1000 person-years when found by population screening; pregnancy VTE 6.2% per pregnancy (95% credible interval 0.0–18.0%; 6 studies, 58 carriers), 2.8% antepartum and 2.8% postpartum, separate estimates that do not sum to the per-pregnancy figure; OR 35.8 (95% credible interval 0.4–137.8). Compound heterozygous with prothrombin c.*97G>A: first VTE OR 3.42 (95% CI 1.64–7.13) pooled, 6.7 (95% CI 2.9–16) in relatives; 2.5% per pregnancy in family studies (95% credible interval 0.0–9.5%; 3 studies, 199 carriers; OR 21.2, 1.6–89.0); with oral contraceptives, OR 17–110 versus oral contraceptive users without either variant, and OR 7.85 (95% CI 1.65–37.41, two studies) versus non-users without either variant. ASH 2018 suggests antepartum prophylaxis for both genotypes and postpartum prophylaxis regardless of family history (recommendations 21 and 26); postpartum prophylaxis continues for 6 weeks (ASH 2023, ClinGen); avoid estrogen contraception and hormone therapy with or without prior VTE; ASH 2023 suggests testing sisters with a family history to guide pregnancy prophylaxis. Refer to hematology.',
    sources: [
      'f5Simone2013',
      'f5Segal2009',
      'f5Clingen105',
      'f5Croles2017',
      'f5Wu2005',
      'f5Ash2018',
      'f5Ash2023',
      'f5Genereviews'
    ]
  },
  notes: [
    'Absolute risks are rates per year or per pregnancy, not lifetime risks. First-VTE and recurrence rates come from family cohorts and overstate risk for a carrier found on a screening panel; population-screened carriers have about 0.2% per year. Odds ratios are not multipliers of the displayed absolute risks.',
    'Guidance follows ASH 2023 for testing and relatives, ASH 2018 for pregnancy, ASH 2020 for VTE treatment, and US MEC 2024 for contraception. Sources differ: MEC 2024 rates combined hormonal contraception category 4 for any known thrombogenic mutation, while GeneReviews limits avoidance to carriers with prior VTE or two copies and otherwise advises avoiding higher-risk progestins; ASH 2023 advises against testing women before contraception even with a family history. This reference follows MEC once the result is known. ClinGen actionability report AC106 predates ASH 2018 and cites ACCP 2012 and ACOG 2013 guidance.',
    'Read secondhand or in part: GeneReviews (Pastori et al., revised 2024) was read as its Europe PMC summary because NCBI Bookshelf showed a bot check. ACOG Practice Bulletin 197 (2018) was not accessible and is not cited; its pregnancy table was not checked against ASH 2018. ASH 2020 was read through a summarizing fetch rather than direct full text; ASH 2018 recommendations 16–26 and the postpartum duration text were checked in the PMC full text in October 2026. Simone 2013 was checked in full text for the heterozygous, age- and sex-stratified odds ratios; Segal 2009 and Lijfering 2009 were read as abstracts. In Wu 2005 the compound heterozygous contraceptive OR upper bound is 37.41 in the abstract and 37.51 in the results; the abstract figure is shown. The 28.5 per 10,000 contraceptive figure and its comparison group come from the ClinGen summary, not the original study.',
    'Invitae test 16001 lists F5 (NM_000130.4) with sequencing and deletion/duplication analysis, so a pathogenic F5 variant other than factor V Leiden could be reported. This page applies only to factor V Leiden; other variants need laboratory and hematology review.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'f5Lijfering2009', 'f5Croles2017', 'f5Ash2023', 'f5Ash2018', 'f5Mec2024', 'f5Genereviews', 'f5Clingen106' ],
  sources: {
    f5Ash2023: {
      title: 'American Society of Hematology 2023 guidelines for management of venous thromboembolism: thrombophilia testing',
      label: 'ASH · Thrombophilia testing 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10709681/',
      type: 'US clinical guideline',
      note: 'Middeldorp et al., Blood Adv 2023;7:7101–7138. Recommendations 1–23 on testing patients with VTE, relatives, and women considering hormones or pregnancy; Table 3 relative risks of recurrence and Table 4 relative risks of a first VTE by thrombophilia; read in full text.'
    },
    f5Ash2018: {
      title: 'American Society of Hematology 2018 guidelines for management of venous thromboembolism: venous thromboembolism in the context of pregnancy',
      label: 'ASH · VTE in pregnancy 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6258928/',
      type: 'US clinical guideline',
      note: 'Bates et al., Blood Adv 2018;2:3317–3359. Recommendations 16–18 on prophylaxis after prior VTE and 19–26 on antepartum and postpartum prophylaxis by thrombophilia and family history, the panel’s baseline risk estimates, postpartum duration, and LMWH dosing. Recommendations checked in the PMC full text in October 2026.'
    },
    f5Ash2020: {
      title: 'American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of deep vein thrombosis and pulmonary embolism',
      label: 'ASH · VTE treatment 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7556153/',
      type: 'US clinical guideline',
      note: 'Ortel et al., Blood Adv 2020;4:4693–4738. DOACs suggested over VKAs, 3–6 months of primary treatment, indefinite antithrombotic therapy suggested after unprovoked VTE or VTE with a chronic risk factor. Read through a summarizing fetch.'
    },
    f5Croles2017: {
      title: 'Pregnancy, thrombophilia, and the risk of a first venous thrombosis: systematic review and bayesian meta-analysis',
      label: 'Croles et al. · BMJ 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5657463/',
      type: 'Systematic review and meta-analysis',
      note: 'BMJ 2017;359:j4452. Odds ratios (Table 1) and absolute risks per pregnancy, antepartum and postpartum, in family and non-family studies (Table 2), 36 studies; read in full text.'
    },
    f5Lijfering2009: {
      title: 'Selective testing for thrombophilia in patients with first venous thrombosis: results from a retrospective family cohort study on absolute thrombotic risk for currently known thrombophilic defects in 2479 relatives',
      label: 'Lijfering et al. · Blood 2009',
      url: 'https://doi.org/10.1182/blood-2008-10-184879',
      type: 'Retrospective family cohort study',
      note: 'Blood 2009;113:5314–5322. Annual incidence of a first VTE in relatives of symptomatic probands by thrombophilia, and cumulative recurrence at 2, 5, and 10 years. Read as abstract.'
    },
    f5Mec2024: {
      title: 'U.S. Medical Eligibility Criteria for Contraceptive Use, 2024',
      label: 'CDC · US MEC 2024',
      url: 'https://www.cdc.gov/mmwr/volumes/73/rr/rr7304a1.htm',
      type: 'US contraception guideline',
      note: 'MMWR Recomm Rep 2024;73(4). Known thrombophilia (factor V Leiden, prothrombin mutation, protein C, protein S, or antithrombin deficiency): copper IUD 1, levonorgestrel IUD 2, implant 2, DMPA 3, progestin-only pill 2, combined hormonal contraception 4. Read in full text through Europe PMC (PMC11315372).'
    },
    f5Wu2005: {
      title: 'Oral contraceptives, hormone replacement therapy, thrombophilias and risk of venous thromboembolism: a systematic review. The TREATS Study',
      label: 'Wu et al. · Thromb Haemost 2005',
      url: 'https://doi.org/10.1160/TH04-11-0759',
      type: 'Systematic review and meta-analysis',
      note: 'Thromb Haemost 2005;94:17–25. Pooled odds ratios for VTE in women with a thrombophilia using oral contraceptives or oral hormone replacement therapy, compared with non-users without the thrombophilia; read in full text.'
    },
    f5Simone2013: {
      title: 'Risk of venous thromboembolism associated with single and combined effects of factor V Leiden, prothrombin 20210A and methylenetetrahydrofolate reductase C677T: a meta-analysis involving over 11,000 cases and 21,000 controls',
      label: 'Simone et al. · Eur J Epidemiol 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3935237/',
      type: 'Individual-data meta-analysis',
      note: 'Eur J Epidemiol 2013;28:621–647. Odds ratios for a first VTE in heterozygous and homozygous carriers of factor V Leiden and prothrombin 20210A and in double heterozygotes, from 31 databases, with age- and sex-stratified odds ratios for all factor V Leiden carriers (Table 3). Checked in full text.'
    },
    f5Segal2009: {
      title: 'Predictive value of factor V Leiden and prothrombin G20210A in adults with venous thromboembolism and in family members of those with a mutation: a systematic review',
      label: 'Segal et al. · JAMA 2009',
      url: 'https://doi.org/10.1001/jama.2009.853',
      type: 'Systematic review',
      note: 'JAMA 2009;301:2472–2485. Odds ratios for recurrent VTE in carriers and for VTE in carrier relatives. Read as abstract.'
    },
    f5Genereviews: {
      title: 'Factor V Leiden Thrombophilia',
      label: 'GeneReviews · Factor V Leiden 2024',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1368/',
      type: 'Clinical reference',
      note: 'Pastori, Menichelli, Valeriani, Pignatelli; revised 2024. Diagnosis by c.1601G>A, no routine long-term anticoagulation for asymptomatic heterozygotes, short-course prophylaxis in transient risk situations, estrogen avoidance after VTE or with two copies, avoidance of oral hormone therapy, individual decisions on testing relatives, inheritance. Read as the Europe PMC summary.'
    },
    f5Clingen106: {
      title: 'ClinGen Actionability Adult Summary Report: Factor V Leiden thrombophilia, heterozygous',
      label: 'ClinGen · Actionability AC106',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC106',
      type: 'Actionability curation',
      note: 'Prevalence, lifetime risk about 10%, about 2 VTE per 1000 person-years in screened carriers, contraceptive and hormone therapy risks, pregnancy management, cesarean prophylaxis, recurrence odds ratios, pregnancy loss. Read through the ClinGen API.'
    },
    f5Clingen105: {
      title: 'ClinGen Actionability Adult Summary Report: Factor V Leiden thrombophilia, homozygous (includes compound heterozygous factor V Leiden and prothrombin G20210A)',
      label: 'ClinGen · Actionability AC105',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC105',
      type: 'Actionability curation',
      note: 'About 15 VTE per 1000 person-years in screened homozygotes, relative odds in homozygous and compound heterozygous relatives, contraceptive risk in compound heterozygotes, 6 weeks of postpartum prophylaxis, estrogen avoidance. Read through the ClinGen API.'
    },
    f5ClingenValidity: {
      title: 'ClinGen gene-disease validity: F5 and thrombophilia due to activated protein C resistance',
      label: 'ClinGen · F5 thrombophilia validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_ab28e09c-08ff-4149-a536-3cdb9cc4099f-2019-09-30T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, gain of function through resistance to activated protein C; approved September 30, 2019.'
    },
    f5ClingenValidityDef: {
      title: 'ClinGen gene-disease validity: F5 and congenital factor V deficiency',
      label: 'ClinGen · F5 factor V deficiency validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_beaa3af3-7d91-4d53-b081-de0e660c16c6-2020-03-25T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal recessive congenital factor V deficiency; approved March 25, 2020. Supports routing non-Leiden loss-of-function variants away from this page.'
    }
  }
};
