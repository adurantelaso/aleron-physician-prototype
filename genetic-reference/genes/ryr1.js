
export default {
  symbol: 'RYR1',
  meta: {
    full: 'Ryanodine receptor 1',
    sub: 'Malignant hyperthermia susceptibility',
    tags: 'Anesthesia Malignant hyperthermia Muscle Rhabdomyolysis'
  },
  genotype: 'Heterozygous MH-causative variant',
  summary: 'An MH-causative RYR1 variant predisposes to a potentially fatal hypermetabolic crisis with volatile anesthetics or succinylcholine. Avoiding both prevents it, and safe alternatives are widely available.',
  table: {
    caption: 'Malignant hyperthermia and muscle risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk (%)' } ],
    rows: [
      {
        id: 'mh-exposed',
        name: 'MH reaction in carriers given trigger agents',
        women: { risk: '29.7%' },
        men: { risk: '50%' }
      },
      {
        id: 'mh-per-anesthetic',
        name: 'MH reaction per trigger anesthetic',
        women: { risk: '19%' },
        men: { risk: '31%' }
      },
      {
        id: 'death-treated',
        name: 'Death in an MH reaction, current care',
        women: { risk: '1.4–9.5%' },
        men: { risk: '1.4–9.5%' }
      },
      {
        id: 'death-untreated',
        name: 'Death in an MH reaction, no dantrolene',
        women: { risk: '≈80%' },
        men: { risk: '≈80%' }
      },
      {
        id: 'exertional',
        name: 'Exertional rhabdomyolysis or heat illness',
        women: { risk: 'Not established', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      },
      {
        id: 'muscle',
        name: 'Myalgia, cramps, or raised CK',
        women: { risk: 'Not established', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      }
    ],
    note: "Reaction risks come from MH families: every reaction counted was the index case's, and the 136 exposed carrier relatives (243 trigger anesthetics) had none recorded. For a carrier found by panel testing the risk is lower and not established (no documented reaction in 68 exposed screening-detected carriers). Death and muscle rows pool both sexes; no sex-specific estimate exists. The 1.4–9.5% range spans two registry periods, not a confidence interval; US national inpatient data are higher (6.5–16.9% by year, 2000–2005). † Preliminary."
  },
  riskDetails: {
    notes: [
      "Families were found through a member who reacted, and only the index cases' reactions were counted. In a screening cohort, 68 of 152 carriers had received trigger agents and none had a documented reaction."
    ],
    sections: [
      {
        title: 'MH reaction in carriers given trigger agents',
        rows: [
          {
            label: 'Women',
            text: '29.7% (30 of 101) of exposed carriers, after a median of 1 trigger anesthetic; exposures to date, not lifetime. Both sexes 40.6% (95% CI 34.3–47.3%); 229 carriers of nine EMHG variants in 93 MH families.'
          },
          {
            label: 'Men',
            text: '50% (62 of 124), with similar exposure. OR 2.37 (95% CI 1.36–4.12) for men against women among carriers. 74.8% of 286 North American registry reactions occurred in males.'
          },
          {
            label: 'Study design',
            text: "Every reaction counted was the index case's; the 136 exposed carrier relatives (243 trigger anesthetics) had none recorded. These figures describe MH families, not a carrier found by panel testing, whose risk is lower and not established (no documented reaction in 68 exposed screening-detected carriers)."
          },
          {
            label: 'Variant-specific',
            text: '25% (7 of 28, p.Arg2454His) to 62.5% (5 of 8, p.Arg614Leu), both sexes, not significantly different. UK registry modelling: up to 125-fold variation in MH risk across 28 recurrent variants.'
          }
        ],
        sources: [ 'ryr1Penetrance', 'ryr1Cpic', 'ryr1Complications', 'ryr1UkEpi', 'ryr1Geisinger' ]
      },
      {
        title: 'MH reaction per trigger anesthetic',
        rows: [
          {
            label: 'Women',
            text: "19% (30 reactions in 160 exposures; 0.19 ± 0.12, mean ± SD). Sexes pooled: 25% (95% CI 21–30%); only index cases' reactions were counted, and exposed carrier relatives had none recorded. Overall, MH reactions occur in about 1 in 10,000 to 1 in 250,000 anesthetics (0.0004–0.01%). Of those who reacted, 79.6% did so at the first trigger anesthetic, 17.2% at the second, 3.2% later; 77 of 152 registry patients reported at least 2 earlier uneventful general anesthetics. UK index cases (people who went on to react, not screened carriers): 0.46 per anesthetic (95% CI 0.42–0.50). A prior uneventful anesthetic does not exclude susceptibility."
          },
          {
            label: 'Men',
            text: "31% (62 reactions in 197 exposures; 0.31 ± 0.09, mean ± SD). Sexes pooled: 25% (95% CI 21–30%); only index cases' reactions were counted, and exposed carrier relatives had none recorded. Overall, MH reactions occur in about 1 in 10,000 to 1 in 250,000 anesthetics (0.0004–0.01%). Of those who reacted, 79.6% did so at the first trigger anesthetic, 17.2% at the second, 3.2% later; 77 of 152 registry patients reported at least 2 earlier uneventful general anesthetics. UK index cases (people who went on to react, not screened carriers): 0.46 per anesthetic (95% CI 0.42–0.50). A prior uneventful anesthetic does not exclude susceptibility."
          }
        ],
        sources: [ 'ryr1Penetrance', 'ryr1Complications', 'ryr1UkEpi' ]
      },
      {
        title: 'Death in an MH reaction, current care',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: North American registry: 1.4% (4 of 291) fatal in 1987–2006, with 2.7% cardiac arrest; 9.5% (8 of 84) in 2007–2012 (relative risk 6.9, 95% CI 1.7–28). Absent or skin-only temperature monitoring was associated with death. US in-hospital mortality 6.5–16.9% by year, 2000–2005; CPIC: 12% for a fulminant reaction. Nonfatal complications 34.8% (63 of 181).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: North American registry: 1.4% (4 of 291) fatal in 1987–2006, with 2.7% cardiac arrest; 9.5% (8 of 84) in 2007–2012 (relative risk 6.9, 95% CI 1.7–28). Absent or skin-only temperature monitoring was associated with death. US in-hospital mortality 6.5–16.9% by year, 2000–2005; CPIC: 12% for a fulminant reaction. Nonfatal complications 34.8% (63 of 181).'
          }
        ],
        sources: [ 'ryr1Deaths2008', 'ryr1Deaths2014', 'ryr1Nis', 'ryr1Complications', 'ryr1Cpic' ]
      },
      {
        title: 'Death in an MH reaction, no dantrolene',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Can exceed 80% without prompt dantrolene; about 80% in the early era, falling to 1.4% after dantrolene (1979) and modern monitoring. Historical case series; no CI.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Can exceed 80% without prompt dantrolene; about 80% in the early era, falling to 1.4% after dantrolene (1979) and modern monitoring. Historical case series; no CI.'
          }
        ],
        sources: [ 'mh', 'ryr1Review' ]
      },
      {
        title: 'Exertional rhabdomyolysis or heat illness',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Insufficient evidence to estimate carrier risk. MH-associated RYR1 variants are estimated in 20–30% of heat- or exercise-induced rhabdomyolysis; heterozygous variants were found in 14 of 39 families with unexplained rhabdomyolysis or exertional myalgia (5 of 9 previously linked to MH), and in exertional heat illness survivors. These are proportions among people with rhabdomyolysis, not risks for a carrier. Some MHS individuals may develop MH with exercise or heat.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Insufficient evidence to estimate carrier risk. MH-associated RYR1 variants are estimated in 20–30% of heat- or exercise-induced rhabdomyolysis; heterozygous variants were found in 14 of 39 families with unexplained rhabdomyolysis or exertional myalgia (5 of 9 previously linked to MH), and in exertional heat illness survivors. These are proportions among people with rhabdomyolysis, not risks for a carrier. Some MHS individuals may develop MH with exercise or heat.'
          }
        ],
        sources: [ 'ryr1MhausHeat', 'ryr1Rhabdo', 'ryr1Fiszer', 'mh' ]
      },
      {
        title: 'Myalgia, cramps, or raised CK',
        rows: [
          {
            label: 'Women',
            text: 'Not established in unselected carriers. In 40 Dutch patients with RYR1-related MHS or exertional rhabdomyolysis, cramps, myalgia, exertional myalgia, and weakness exceeded 80 controls (P < 0.001 each); resting CK raised in 19 of 40 (47.5%; median 232 IU/L); sexes pooled. Late-onset proximal weakness was seen only in men (3 of 40, all over 45 years).'
          },
          {
            label: 'Men',
            text: 'Not established in unselected carriers. In 40 Dutch patients with RYR1-related MHS or exertional rhabdomyolysis, cramps, myalgia, exertional myalgia, and weakness exceeded 80 controls (P < 0.001 each); resting CK raised in 19 of 40 (47.5%; median 232 IU/L); sexes pooled. 3 of 40 (7.5%), all men over 45 years, had late-onset proximal weakness.'
          },
          {
            label: 'Statins',
            text: 'Some MH variants, including c.1840C>T p.(Arg614Cys), may increase statin rhabdomyolysis risk; 4 of 12 statin users with a pathogenic or likely pathogenic RYR1 or CACNA1S variant had statin-associated muscle symptoms. Small or indirect evidence; no rate established.'
          }
        ],
        sources: [ 'ryr1Neuromuscular', 'ryr1Cpic', 'ryr1Statin' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Flag the record and alert every anesthetist; anesthesiology sets the plan.',
      summary: 'Total intravenous, regional, and local anesthesia are safe.',
      steps: [
        {
          title: 'Record and brief the patient',
          decision: 'The patient should be able to state the finding anywhere.',
          actions: [
            [
              'Variant on the EMHG pathogenic or likely pathogenic list',
              'Regard as MH susceptible; no contracture test needed. Add a prominent alert: avoid volatile anesthetics and succinylcholine.',
              [ 'ryr1Cpic', 'ryr1EmhgTesting', 'ryr1EmhgVariants', 'ryr1Review' ]
            ],
            [
              'Not on the EMHG list, or a VUS',
              'A laboratory-classified pathogenic variant not yet curated by EMHG counts as increased risk until an MH unit reviews it; contracture testing may be needed. A VUS alone does not establish susceptibility; ask the MH unit whether precautions apply meanwhile.',
              [ 'ryr1EmhgTesting', 'ryr1Cpic', 'acmg' ]
            ],
            [
              'All patients',
              'Recommend medical alert identification. The patient states the result before any surgery, endoscopy, dental sedation, or emergency care.',
              [ 'mh', 'ryr1MhausHeat' ]
            ],
            [
              'Before sedation or anesthesia',
              'Send the result to the anesthetist, dentist, or proceduralist. All local anesthetics are safe.',
              [ 'ryr1Cpic', 'ryr1MhausAgents' ]
            ],
            [
              'Exercise and heat',
              'No sport restriction without a prior exertional rhabdomyolysis or heat illness. Take care with strenuous exertion in high heat; stop and seek care for severe cramps, muscle pain, dark urine, or overheating. Teach coaches of adolescents too.',
              [ 'mh', 'ryr1MhausHeat' ]
            ],
            [
              'Statin indicated',
              'No statin restriction. A pretreatment CK helps interpretation (raised at rest in about half of one clinic cohort); ask about muscle symptoms and check CK if they occur.',
              [ 'ryr1Cpic', 'ryr1Statin', 'ryr1Neuromuscular' ]
            ]
          ]
        },
        {
          title: 'Have anesthesiology set the plan',
          decision: 'Confirm a plan exists before any elective procedure.',
          actions: [
            [
              'Elective procedure',
              'Refer for pre-anesthesia assessment. Expected: total intravenous or regional anesthesia; no volatile agent or succinylcholine (only in extraordinary circumstances); a workstation cleared of volatile agent, for example with activated charcoal filters. Nitrous oxide, intravenous induction agents, opioids, and nondepolarizing relaxants are safe.',
              [ 'ryr1Cpic', 'ryr1EmhgPeriop', 'ryr1MhausAgents' ]
            ],
            [
              'Facility',
              'Dantrolene available wherever volatile agents or succinylcholine are used; no prophylactic dantrolene. With trigger-free anesthesia, standard monitoring and recovery; outpatient anesthesia is acceptable.',
              [ 'ryr1Dantrolene', 'ryr1EmhgPeriop' ]
            ],
            [
              'General anesthesia over 30 minutes',
              'Monitor core temperature; absent or skin-only monitoring was associated with MH deaths.',
              [ 'mh', 'ryr1Deaths2014' ]
            ],
            [
              'Pregnancy',
              'Obstetric anesthesia consultation before delivery: continuous epidural in labor, neuraxial anesthesia for cesarean, total intravenous anesthesia on a prepared machine if general anesthesia is needed.',
              [ 'mh', 'ryr1Cpic' ]
            ],
            [
              'Emergency or prehospital analgesia',
              'Avoid inhaled methoxyflurane (Penthrox), an MH trigger.',
              [ 'ryr1Penthrox' ]
            ]
          ]
        },
        {
          title: 'Test relatives; refer muscle events',
          decision: 'Contracture testing settles relatives the gene test cannot clear.',
          actions: [
            [
              'First-degree relatives, including children',
              'Refer to genetics or an MH unit for counseling and familial variant testing; each child has a 50% chance. Reactions peak in the young (median age 12 years in one study), so test children too.',
              [ 'mh', 'ryr1Cpic', 'ryr1Penetrance' ]
            ],
            [
              'Relative positive',
              'Regard as MH susceptible; apply this plan.',
              [ 'ryr1EmhgTesting', 'ryr1Cpic' ]
            ],
            [
              'Relative negative',
              'Not fully cleared: about 5% show genetic-contracture discordance. Refer for contracture testing (IVCT in Europe, CHCT in North America) or broader panel testing before trigger agents are considered safe.',
              [ 'ryr1EmhgTesting', 'mh', 'ryr1Cpic' ]
            ],
            [
              'Exertional rhabdomyolysis, heat stroke, or persistent CK elevation',
              'Refer to neuromuscular medicine or the MH unit. Concerning: CK above 5 times the upper limit of normal after 2 weeks of rest, peak CK above 100,000 U/L, muscle function not recovered after 1 week, or kidney injury not recovered within 2 weeks.',
              [ 'ryr1MhausHeat', 'ryr1EmhgTesting' ]
            ],
            [
              'Progressive or late-onset weakness',
              'Refer to neuromuscular medicine; late-onset proximal weakness occurs with RYR1-related MHS, so far reported in older men.',
              [ 'ryr1Neuromuscular' ]
            ],
            [
              'Planning a pregnancy',
              'Discuss 50% transmission; prenatal and preimplantation testing are possible.',
              [ 'mh' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Flag the record and alert every anesthetist; anesthesiology sets the plan.',
      summary: 'Total intravenous, regional, and local anesthesia are safe.',
      steps: [
        {
          title: 'Record and brief the patient',
          decision: 'The patient should be able to state the finding anywhere.',
          actions: [
            [
              'Variant on the EMHG pathogenic or likely pathogenic list',
              'Regard as MH susceptible; no contracture test needed. Add a prominent alert: avoid volatile anesthetics and succinylcholine.',
              [ 'ryr1Cpic', 'ryr1EmhgTesting', 'ryr1EmhgVariants', 'ryr1Review' ]
            ],
            [
              'Not on the EMHG list, or a VUS',
              'A laboratory-classified pathogenic variant not yet curated by EMHG counts as increased risk until an MH unit reviews it; contracture testing may be needed. A VUS alone does not establish susceptibility; ask the MH unit whether precautions apply meanwhile.',
              [ 'ryr1EmhgTesting', 'ryr1Cpic', 'acmg' ]
            ],
            [
              'All patients',
              'Recommend medical alert identification. The patient states the result before any surgery, endoscopy, dental sedation, or emergency care.',
              [ 'mh', 'ryr1MhausHeat' ]
            ],
            [
              'Before sedation or anesthesia',
              'Send the result to the anesthetist, dentist, or proceduralist. All local anesthetics are safe.',
              [ 'ryr1Cpic', 'ryr1MhausAgents' ]
            ],
            [
              'Exercise and heat',
              'No sport restriction without a prior exertional rhabdomyolysis or heat illness. Take care with strenuous exertion in high heat; stop and seek care for severe cramps, muscle pain, dark urine, or overheating. Teach coaches of adolescents too.',
              [ 'mh', 'ryr1MhausHeat' ]
            ],
            [
              'Statin indicated',
              'No statin restriction. A pretreatment CK helps interpretation (raised at rest in about half of one clinic cohort); ask about muscle symptoms and check CK if they occur.',
              [ 'ryr1Cpic', 'ryr1Statin', 'ryr1Neuromuscular' ]
            ]
          ]
        },
        {
          title: 'Have anesthesiology set the plan',
          decision: 'Confirm a plan exists before any elective procedure.',
          actions: [
            [
              'Elective procedure',
              'Refer for pre-anesthesia assessment. Expected: total intravenous or regional anesthesia; no volatile agent or succinylcholine (only in extraordinary circumstances); a workstation cleared of volatile agent, for example with activated charcoal filters. Nitrous oxide, intravenous induction agents, opioids, and nondepolarizing relaxants are safe.',
              [ 'ryr1Cpic', 'ryr1EmhgPeriop', 'ryr1MhausAgents' ]
            ],
            [
              'Facility',
              'Dantrolene available wherever volatile agents or succinylcholine are used; no prophylactic dantrolene. With trigger-free anesthesia, standard monitoring and recovery; outpatient anesthesia is acceptable.',
              [ 'ryr1Dantrolene', 'ryr1EmhgPeriop' ]
            ],
            [
              'General anesthesia over 30 minutes',
              'Monitor core temperature; absent or skin-only monitoring was associated with MH deaths.',
              [ 'mh', 'ryr1Deaths2014' ]
            ],
            [
              'Partner pregnant',
              'The fetus has a 50% chance of MHS; her anesthetist should use non-triggering agents for general anesthesia.',
              [ 'ryr1Cpic' ]
            ],
            [
              'Emergency or prehospital analgesia',
              'Avoid inhaled methoxyflurane (Penthrox), an MH trigger.',
              [ 'ryr1Penthrox' ]
            ]
          ]
        },
        {
          title: 'Test relatives; refer muscle events',
          decision: 'Contracture testing settles relatives the gene test cannot clear.',
          actions: [
            [
              'First-degree relatives, including children',
              'Refer to genetics or an MH unit for counseling and familial variant testing; each child has a 50% chance. Reactions peak in the young (median age 12 years in one study), so test children too.',
              [ 'mh', 'ryr1Cpic', 'ryr1Penetrance' ]
            ],
            [
              'Relative positive',
              'Regard as MH susceptible; apply this plan.',
              [ 'ryr1EmhgTesting', 'ryr1Cpic' ]
            ],
            [
              'Relative negative',
              'Not fully cleared: about 5% show genetic-contracture discordance. Refer for contracture testing (IVCT in Europe, CHCT in North America) or broader panel testing before trigger agents are considered safe.',
              [ 'ryr1EmhgTesting', 'mh', 'ryr1Cpic' ]
            ],
            [
              'Exertional rhabdomyolysis, heat stroke, or persistent CK elevation',
              'Refer to neuromuscular medicine or the MH unit. Concerning: CK above 5 times the upper limit of normal after 2 weeks of rest, peak CK above 100,000 U/L, muscle function not recovered after 1 week, or kidney injury not recovered within 2 weeks.',
              [ 'ryr1MhausHeat', 'ryr1EmhgTesting' ]
            ],
            [
              'Progressive or late-onset weakness',
              'Refer to neuromuscular medicine; late-onset proximal weakness occurs in older men with RYR1-related MHS.',
              [ 'ryr1Neuromuscular' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Discuss 50% transmission; prenatal and preimplantation testing are possible.',
              [ 'mh' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No surveillance schedule for an asymptomatic carrier; assess exertional rhabdomyolysis, heat illness, and muscle symptoms when they occur.',
    sources: [ 'ryr1Cpic', 'ryr1MhausHeat' ]
  },
  otherGuidance: {
    title: 'Other guidance',
    items: [
      {
        name: 'After exertional rhabdomyolysis or heat illness',
        text: 'Restrict activity by personal experience, with an MH expert, neurologist, or sports medicine physician.',
        sources: [ 'ryr1MhausHeat', 'mh' ]
      },
      {
        name: 'Cardiac surgery and drug interactions',
        text: 'Avoid aggressive rewarming on cardiopulmonary bypass. Never give calcium channel blockers with dantrolene (life-threatening hyperkalemia); use 5-HT3 antagonist antiemetics with caution.',
        sources: [ 'mh' ]
      }
    ]
  },
  closingNote: 'After a prior MH reaction, positive contracture test, or muscle weakness, coordinate with the MH unit or neuromuscular team holding the diagnosis.',
  details: [
    {
      title: 'Severity',
      text: 'Hypercapnia, tachycardia, rigidity, acidosis, hyperkalemia with arrhythmia, rhabdomyolysis, and hyperthermia, usually in the operating room but sometimes early after surgery. Masseter rigidity is often the first sign after succinylcholine.',
      sources: [ 'mh', 'ryr1Cpic', 'ryr1Deaths2008', 'ryr1Deaths2014', 'ryr1Complications' ]
    },
    {
      title: 'Association evidence',
      text: 'RYR1 variants are found in 60–70% of MHS. EMHG lists 84 pathogenic or likely pathogenic RYR1 variants (October 2026), against 48 reviewed by CPIC in 2019. The trait (about 1 in 2,000 to 1 in 3,000 people) is far more common than reactions because many carriers are never exposed and penetrance is incomplete and variant-dependent. Individual reactions cannot be predicted, so precautions do not depend on these estimates.',
      sources: [ 'mh', 'ryr1EmhgVariants', 'ryr1Cpic', 'ryr1Penetrance', 'ryr1UkEpi', 'ryr1Geisinger' ]
    },
    {
      title: 'Treatment if a reaction occurs',
      text: 'Stop triggers, hyperventilate with 100% oxygen, and give dantrolene 2–2.5 mg/kg IV by actual body weight every 10 minutes until PaCO2 is below 6 kPa with normal ventilation and core temperature is falling; an adult may need about 1,200 mg. Stop cooling below 38.5 °C. Monitor at least 24 hours and refer to an MH unit. MHAUS hotline (North America): 800-644-9737.',
      sources: [ 'ryr1EmhgCrisis', 'mh', 'ryr1MhausAgents' ]
    },
    {
      title: 'Age',
      text: 'Median age at reaction 12 years in one family study; reactions in older patients were recognized later and graded more severe. Risk may be higher with anesthesia in childhood (unpublished observations).',
      sources: [ 'ryr1Review', 'ryr1Complications', 'ryr1Penetrance', 'ryr1Cpic' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. Two RYR1 variants usually cause a recessive congenital myopathy (multiminicore disease, recessive central core disease, centronuclear myopathy, or congenital fiber-type disproportion), presenting in infancy or childhood with hypotonia, proximal and facial weakness, ptosis, ophthalmoplegia, scapular winging, and sometimes respiratory involvement. These are usually loss-of-function, unlike MHS variants, though a few do both; homozygous p.Arg614Cys produced a stronger contracture response. Refer to neuromuscular medicine, treat as MH susceptible, and plan anesthesia with EMHG guidance for inherited myopathies. Whether a parent carrying one recessive myopathy variant is MH susceptible needs MH unit review.',
    sources: [ 'ryr1Emqn', 'ryr1Cpic', 'ryr1RecessiveFeatures', 'ryr1Homozygous', 'ryr1EmhgMyopathy' ]
  },
  notes: [
    'The plan follows CPIC 2019 (read in full), the EMHG 2021 perioperative and 2020 dantrolene guidelines (abstracts read), EMHG web guidance on testing and crisis management (read), and MHAUS recommendations (read). GeneReviews NBK1146 (Riazi et al., revised August 2025) was read as its published summary through Europe PMC because NCBI Bookshelf showed a bot check; the full chapter was not read. The EMHG 2025 investigation guideline and the EMHG 2026 myopathy guideline were read as abstracts only; the 2025 revision introduces an MH genotype designation and an adapted variant-curation system that this page has not checked step by step.',
    'Reaction risks come from MH families ascertained through a person who reacted, and a genotype-first cohort found no documented reaction among 68 exposed carriers. The true risk for a carrier found by screening is lower and not established, but precautions are the same because a reaction cannot be predicted.',
    'Guidance is consistent across EMHG, CPIC, and MHAUS on avoiding trigger agents. Contracture testing differs by region (IVCT in Europe, CHCT in North America), and the EMHG variant list (84 RYR1 variants in October 2026) is broader than the 48 reviewed by CPIC in 2019. EMHG and the ClinGen variant curation expert panel can classify the same variant differently.',
    'Figures are proportions over exposures to date or per reaction, not remaining lifetime risk. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'mh',
    'ryr1Cpic',
    'ryr1EmhgInvestigation2025',
    'ryr1EmhgPeriop',
    'ryr1EmhgTesting',
    'ryr1EmhgNews',
    'ryr1MhausHeat'
  ],
  sources: {
    ryr1Cpic: {
      title: 'Clinical Pharmacogenetics Implementation Consortium (CPIC) guideline for the use of potent volatile anesthetic agents and succinylcholine in the context of RYR1 or CACNA1S genotypes',
      label: 'CPIC · RYR1/CACNA1S 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6513720/',
      type: 'Pharmacogenetic guideline',
      note: 'Carriers of an EMHG-listed variant are MH susceptible; volatile agents and succinylcholine are relatively contraindicated (strong recommendation). Covers safe alternatives, cascade testing, pregnancy, statin evidence, and biallelic genotypes.'
    },
    ryr1Penetrance: {
      title: 'An assessment of penetrance and clinical expression of malignant hyperthermia in individuals carrying diagnostic ryanodine receptor 1 gene mutations',
      label: 'Ibarra Moreno et al. · Anesthesiology 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9912949/',
      type: 'Multicenter family case-control study',
      note: '229 carriers of nine EMHG-listed variants in 93 European and Canadian MH families: penetrance 40.6% overall, 50% in men, 29.7% in women; per-exposure probability 0.25. Ascertained through probands.'
    },
    ryr1Geisinger: {
      title: 'Evaluation of malignant hyperthermia features in patients with pathogenic or likely pathogenic RYR1 variants disclosed through a population genomic screening program',
      label: 'Yu et al. · Anesthesiology 2024',
      url: 'https://doi.org/10.1097/ALN.0000000000004786',
      type: 'Genotype-first cohort',
      note: '152 MyCode participants with an actionable RYR1 variant; 68 had trigger exposure and none had a documented MH reaction or dantrolene treatment. Abstract read.'
    },
    ryr1UkEpi: {
      title: 'Epidemiology of malignant hyperthermia in the UK from 1988 to 2025: implications for prevalence, mode of inheritance, relative risk associated with RYR1 genotypes, and in vitro contracture test phenotyping',
      label: 'Aboelsaod et al. · BJA 2026',
      url: 'https://doi.org/10.1016/j.bja.2026.08.048',
      type: 'Registry and modelling study',
      note: 'Per-anesthetic probability of 0.46 in index cases; risk varied up to 125-fold among 28 recurrent RYR1 variants; supports a threshold inheritance model. Abstract read; per-variant results not read.'
    },
    ryr1Deaths2008: {
      title: 'Cardiac arrests and deaths associated with malignant hyperthermia in North America from 1987 to 2006',
      label: 'Larach et al. · Anesthesiology 2008',
      url: 'https://doi.org/10.1097/ALN.0b013e318167aee2',
      type: 'Registry study',
      note: 'North American MH Registry: 4 of 291 reactions (1.4%) fatal, 8 (2.7%) cardiac arrests. Abstract read.'
    },
    ryr1Deaths2014: {
      title: 'Malignant hyperthermia deaths related to inadequate temperature monitoring, 2007–2012',
      label: 'Larach et al. · Anesth Analg 2014',
      url: 'https://doi.org/10.1213/ANE.0000000000000421',
      type: 'Registry study',
      note: '8 of 84 reactions (9.5%) fatal; absent or skin temperature monitoring associated with death. Abstract read.'
    },
    ryr1Nis: {
      title: 'Trends and outcomes of malignant hyperthermia in the United States, 2000 to 2005',
      label: 'Rosero et al. · Anesthesiology 2009',
      url: 'https://doi.org/10.1097/ALN.0b013e318190bb08',
      type: 'National inpatient database study',
      note: 'In-hospital MH mortality of 6.5% to 16.9% by year. Abstract read.'
    },
    ryr1Complications: {
      title: 'Clinical presentation, treatment, and complications of malignant hyperthermia in North America from 1987 to 2006',
      label: 'Larach et al. · Anesth Analg 2010',
      url: 'https://doi.org/10.1213/ane.0b013e3181c6b9b2',
      type: 'Registry study',
      note: '74.8% of 286 reactions in young males; 77 of 152 had at least 2 prior uneventful anesthetics; nonfatal complications in 34.8%. Abstract read.'
    },
    ryr1Review: {
      title: 'Malignant hyperthermia: a review',
      label: 'Rosenberg et al. · Orphanet J Rare Dis 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4524368/',
      type: 'Narrative review',
      note: 'Reactions about twice as common in males; mortality fell from about 80% to 1.4% after dantrolene; record labeling and alerts as prevention.'
    },
    ryr1EmhgTesting: {
      title: 'Testing for MH susceptibility',
      label: 'EMHG · Investigation guidance (web)',
      url: 'https://www.emhg.org/testing-for-mh',
      type: 'European guideline (web text)',
      note: 'EMHG web version of the investigation guidance linked to the 2015 guideline. Carriers of a familial MH variant are regarded as MHS; non-carrier relatives are not fully risk-free and may need IVCT; lists referral indications including exertional rhabdomyolysis and heat stroke.'
    },
    ryr1EmhgInvestigation2025: {
      title: 'European Malignant Hyperthermia Group 2025 guidelines for the investigation of malignant hyperthermia susceptibility',
      label: 'Rüffert et al. · BJA 2026',
      url: 'https://doi.org/10.1016/j.bja.2025.11.006',
      type: 'European guideline',
      note: 'Introduces the MH genotype designation and an adapted EMHG variant-curation system; revises referral criteria. Abstract read; full text not accessed.'
    },
    ryr1EmhgVariants: {
      title: '(Likely) pathogenic MH mutations',
      label: 'EMHG · Variant list',
      url: 'https://www.emhg.org/diagnostic-mutations',
      type: 'Curated variant list',
      note: '84 RYR1 variants classified pathogenic or likely pathogenic when checked in October 2026, plus 2 CACNA1S diagnostic variants. Updated periodically.'
    },
    ryr1EmhgNews: {
      title: 'New variants: update to the EMHG list of (likely) pathogenic variants',
      label: 'EMHG · Variant list update 2026',
      url: 'https://www.emhg.org/news/2026/3/25/new-variants',
      type: 'Curated variant list update',
      note: 'March 2026 update adding and reclassifying RYR1 variants; shows one variant classified pathogenic by EMHG and likely pathogenic by the ClinGen expert panel.'
    },
    ryr1EmhgPeriop: {
      title: 'Consensus guidelines on perioperative management of malignant hyperthermia suspected or susceptible patients from the European Malignant Hyperthermia Group',
      label: 'Rüffert et al. · BJA 2021',
      url: 'https://doi.org/10.1016/j.bja.2020.09.029',
      type: 'European guideline',
      note: 'Trigger-free anesthesia; no prophylactic dantrolene; otherwise standard monitoring and recovery care; outpatient anesthesia acceptable; workstation preparation and charcoal filters. Abstract read.'
    },
    ryr1Dantrolene: {
      title: 'Availability of dantrolene for the management of malignant hyperthermia crises: European Malignant Hyperthermia Group guidelines',
      label: 'Glahn et al. · BJA 2020',
      url: 'https://doi.org/10.1016/j.bja.2020.04.089',
      type: 'European guideline',
      note: 'Dantrolene should be available wherever volatile agents or succinylcholine are used. Abstract read.'
    },
    ryr1EmhgCrisis: {
      title: 'Recognising and managing a malignant hyperthermia crisis (v2024)',
      label: 'EMHG · Crisis guideline 2024',
      url: 'https://www.emhg.org/recommendations-1/2024/11/4/recognising-and-managing-a-malignant-hyperthermia-crisis-v2024',
      type: 'European guideline',
      note: 'Dantrolene 2–2.5 mg/kg IV repeated every 10 minutes; about 1,200 mg may be needed for an adult; at least 24 hours of monitoring; referral to an MH unit.'
    },
    ryr1Penthrox: {
      title: 'Use of Penthrox (methoxyflurane)',
      label: 'EMHG · Methoxyflurane 2025',
      url: 'https://www.emhg.org/recommendations-1/2025/1/6/use-of-penthrox-methoxyflurane',
      type: 'European recommendation',
      note: 'Avoid methoxyflurane analgesia in MH-susceptible people and offer alternatives.'
    },
    ryr1MhausAgents: {
      title: 'Safe and unsafe anesthetics',
      label: 'MHAUS · Anesthetic agents',
      url: 'https://www.mhaus.org/healthcare-professionals/be-prepared/safe-and-unsafe-anesthetics/',
      type: 'Professional resource',
      note: 'Triggers are the volatile agents and succinylcholine; all local anesthetics, nitrous oxide, intravenous agents, opioids, and nondepolarizing relaxants are listed as safe. Gives the 24-hour MH hotline.'
    },
    ryr1MhausHeat: {
      title: 'Relationship between MH susceptibility and heat or exercise related rhabdomyolysis',
      label: 'MHAUS · Heat and exercise 2017',
      url: 'https://www.mhaus.org/healthcare-professionals/mhaus-recommendations/relationship-between-mh-susceptibility-and-heat-or-exercise-related-rhabdomyolysis/',
      type: 'Professional consensus statement',
      note: 'Insufficient evidence to estimate exertional risk; no activity restriction without a prior event; carry identification; MH-associated RYR1 variants in an estimated 20–30% of heat- or exercise-induced rhabdomyolysis; lists higher-risk features.'
    },
    ryr1Rhabdo: {
      title: 'Mutations in RYR1 are a common cause of exertional myalgia and rhabdomyolysis',
      label: 'Dlamini et al. · Neuromuscul Disord 2013',
      url: 'https://doi.org/10.1016/j.nmd.2013.03.008',
      type: 'Case series',
      note: 'Heterozygous RYR1 variants in 14 of 39 families with unexplained rhabdomyolysis or exertional myalgia; 5 variants previously linked to MH. Abstract read.'
    },
    ryr1Fiszer: {
      title: 'Next-generation sequencing of RYR1 and CACNA1S in malignant hyperthermia and exertional heat illness',
      label: 'Fiszer et al. · Anesthesiology 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4472733/',
      type: 'Sequencing cohort',
      note: 'RYR1 variants, including MH-associated variants, found in a cohort of 28 exertional heat illness survivors. Abstract read.'
    },
    ryr1Neuromuscular: {
      title: 'Neuromuscular symptoms in patients with RYR1-related malignant hyperthermia and rhabdomyolysis',
      label: 'van den Bersselaar et al. · Brain Commun 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9897183/',
      type: 'Cross-sectional study',
      note: '40 patients versus 80 controls: more cramps and myalgia; resting CK raised in 47.5%; late-onset proximal weakness in 3 men older than 45 years. Selected clinic cohort.'
    },
    ryr1Statin: {
      title: 'Incidence of statin-associated muscle symptoms in patients taking statins with RYR1 or CACNA1S variants',
      label: 'Petry et al. · Per Med 2024',
      url: 'https://doi.org/10.1080/17410541.2024.2342223',
      type: 'Genomic screening cohort',
      note: 'Statin-associated muscle symptoms in 4 of 12 statin users with a pathogenic or likely pathogenic RYR1 or CACNA1S variant. Abstract read.'
    },
    ryr1Emqn: {
      title: 'EMQN best practice guidelines for genetic testing and reporting in RYR1-related disorders',
      label: 'Robinson et al. · Eur J Hum Genet 2026',
      url: 'https://doi.org/10.1038/s41431-026-02121-x',
      type: 'Laboratory practice guideline',
      note: 'Gain-of-function variants cause MHS; dominant-negative and loss-of-function variants cause dominant and recessive myopathies; a subset combines MHS with myopathy or exertional rhabdomyolysis. Abstract read.'
    },
    ryr1RecessiveFeatures: {
      title: 'Correlation of phenotype with genotype and protein structure in RYR1-related disorders',
      label: 'Todd et al. · J Neurol 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6182665/',
      type: 'Clinical cohort',
      note: 'Recessive cases more often had facial weakness, neonatal hypotonia, ophthalmoplegia, ptosis, and scapular winging, and greater motor impairment. Abstract read.'
    },
    ryr1Homozygous: {
      title: 'Homozygous and compound heterozygous RYR1 mutations: new findings on prevalence and penetrance of malignant hyperthermia',
      label: 'Wolak et al. · Anaesthesist 2014',
      url: 'https://doi.org/10.1007/s00101-014-2351-6',
      type: 'Case series',
      note: 'Two patients with two MH-associated alleles (including homozygous c.1840C>T) had stronger contracture responses. English abstract of a German article read.'
    },
    ryr1EmhgMyopathy: {
      title: 'Consensus guideline from the European Malignant Hyperthermia Group on perioperative management of patients with an inherited primary disorder of skeletal muscle',
      label: 'Snoeck et al. · BJA 2026',
      url: 'https://doi.org/10.1016/j.bja.2026.06.011',
      type: 'European guideline',
      note: 'Perioperative recommendations for congenital, metabolic, and mitochondrial myopathies, dystrophies, myotonias, and periodic paralyses. Abstract read.'
    }
  }
};
