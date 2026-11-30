// OTC record for the Aleron genetic reference (Invitae test 16001). X-linked page:
// hemizygous men and heterozygous women have separate risk columns and plans.
export default {
  symbol: 'OTC',
  meta: {
    full: 'Ornithine transcarbamylase',
    sub: 'Urea cycle disorder',
    tags: 'Ornithine transcarbamylase deficiency OTCD urea cycle disorder hyperammonemia ammonia encephalopathy late-onset postpartum valproate protein intolerance X-linked metabolic women'
  },
  genotype: 'X-linked · Hemizygous men, heterozygous women',
  summary: 'OTC deficiency weakens the urea cycle, so ammonia can rise dangerously with illness, fasting, a large protein load, surgery, childbirth, or drugs such as valproate and corticosteroids. A well adult can still have a fatal hyperammonemic crisis at any age; every patient needs a metabolic specialist and an emergency plan.',
  table: {
    caption: 'Hyperammonemia risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency in published cohorts (%)' } ],
    rows: [
      {
        id: 'encephalopathy',
        name: 'Hyperammonemic encephalopathy, family cohorts',
        women: { freq: '18%' },
        men: { freq: 'Not established' }
      },
      {
        id: 'late-ha',
        name: 'Hyperammonemia later in life after an asymptomatic start',
        women: { freq: 'About 4%' },
        men: { freq: 'Not established' }
      },
      {
        id: 'neuropsych',
        name: 'Mood, sleep, or other neuropsychiatric conditions without crises',
        women: { freq: 'About 38%', preliminary: true },
        men: { freq: 'Not established' }
      },
      {
        id: 'adult-death',
        name: 'Death after an adult-onset presentation',
        women: { freq: '9% (1 of 11)' },
        men: { freq: '9% (1 of 11)' }
      },
      {
        id: 'pregnancy-known',
        name: 'Severe hyperammonemia in pregnancy or postpartum, diagnosis known beforehand',
        women: { freq: '15% (3 of 20)' },
        men: null
      },
      {
        id: 'pregnancy-unknown',
        name: 'Maternal death, first diagnosed in pregnancy or postpartum',
        women: { freq: '31% (5 of 16)' },
        men: null
      },
      {
        id: 'neonatal',
        name: 'Neonatal hyperammonemic crisis in an affected child, by the child’s sex',
        women: { freq: 'Sons 52%; daughters 7%' },
        men: { freq: 'Daughters 7%; sons not at risk' }
      }
    ],
    note: 'Small, selected cohorts. Death after an adult-onset presentation pools both sexes (5 men, 6 women); Evidence gives survival of treated episodes by sex. The neonatal row gives risk for the patient’s affected children by the child’s sex: 52% of affected boys and 7% of heterozygous girls; a man passes the variant to every daughter and no son. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'An adult man found on a panel almost certainly has a partial-deficiency variant; his crisis risk is unknown, as adult figures come from people diagnosed after a crisis. Women’s risk depends on liver X inactivation, from no symptoms to recurrent crises.'
    ],
    sections: [
      {
        title: 'Hyperammonemic encephalopathy, family cohorts',
        rows: [
          {
            label: 'Women',
            text: '11 of 61 heterozygous women (18%) in 17 kindreds had encephalopathic episodes; 9 of the 11 girls died (1986, before current treatment). Lifetime symptomatic illness is commonly cited at about 15–20%; apparently asymptomatic women may carry more risk than assumed.'
          },
          {
            label: 'Men',
            text: 'Not established for panel-found adult men. With classic variants, penetrance is complete and 52% present as newborns. Late-onset presentations occur from infancy through adulthood; any stressor can provoke a crisis.'
          }
        ],
        sources: [ 'otcBatshaw', 'otcSen', 'otcClinGen', 'otcGeneReviews' ]
      },
      {
        title: 'Hyperammonemia later in life after an asymptomatic start',
        rows: [
          {
            label: 'Women',
            text: '5 of 133 women asymptomatic at enrollment (about 4%) later had mild to severe hyperammonemia, ammonia 77–470 µmol/L; at least half needed admission and nitrogen scavengers. Median age at first crisis 50 years. Most (86% and 75% in two subgroups) did not restrict protein.'
          },
          { label: 'Men', text: 'Not established.' }
        ],
        sources: [ 'otcSen' ]
      },
      {
        title: 'Mood, sleep, or other neuropsychiatric conditions without crises †',
        rows: [
          {
            label: 'Women',
            text: 'About 38% of asymptomatic and 33% of later-symptomatic women had mild to severe neuropsychiatric conditions such as mood disorder and sleep problems; median age at first symptom 17 years. Learning difficulty, ADHD, and executive dysfunction occur even in asymptomatic women. No comparison group.'
          },
          {
            label: 'Men',
            text: 'Not established for partial deficiency; developmental and neuropsychological complications are typical across OTC deficiency.'
          }
        ],
        sources: [ 'otcSen', 'otcClinGen', 'otcGeneReviews' ]
      },
      {
        title: 'Death after an adult-onset presentation',
        rows: [
          {
            label: 'Women',
            text: '9% of 11 adult-onset patients (sexes pooled: 5 men, 6 women) in a long-term cohort of 90; late-onset mortality overall about 13%. No sex-specific figures. With intravenous scavengers over 25 years, 88% of female episodes ended in survival, all ages.'
          },
          {
            label: 'Men',
            text: '9% of 11 adult-onset patients (sexes pooled: 5 men, 6 women) in a long-term cohort of 90; late-onset mortality overall about 13%. No sex-specific figures. With intravenous scavengers over 25 years, 71% of male episodes ended in survival, all ages.'
          }
        ],
        sources: [ 'otcClinGen' ]
      },
      {
        title: 'Severe hyperammonemia in pregnancy or postpartum, diagnosis known beforehand',
        rows: [
          {
            label: 'Women',
            text: '20 of 36 maternal cases diagnosed before pregnancy: neurologic or psychiatric presentations 40%, severe hyperammonemia 15%, ICU admission, dialysis, and coma 10%; no deaths.'
          }
        ],
        sources: [ 'otcClinGen' ]
      },
      {
        title: 'Maternal death, first diagnosed in pregnancy or postpartum',
        rows: [
          {
            label: 'Women',
            text: '16 women first diagnosed in pregnancy or postpartum: neurologic or psychiatric presentations 81%, hyperammonemia 75%, ICU and coma 69%, dialysis 47%, maternal death 31% (5 women). Many mild heterozygotes are recognized only after an affected child or a postpartum crisis.'
          }
        ],
        sources: [ 'otcClinGen' ]
      },
      {
        title: 'Neonatal hyperammonemic crisis in an affected child, by the child’s sex',
        rows: [
          {
            label: 'Women',
            text: 'Each child has a 50% chance of inheriting the variant. Affected sons: 52% of hemizygous boys presented as newborns (n = 517); 60% mortality after an early-onset crisis. Affected daughters: 7% of heterozygous girls (n = 434); 43% mortality after a neonatal crisis. Test at-risk newborns immediately after birth.'
          },
          {
            label: 'Men',
            text: 'Every daughter inherits the variant; sons do not. Daughters: 7% of heterozygous girls presented as newborns (n = 434); 43% mortality after a neonatal crisis. Test newborn daughters immediately after birth.'
          }
        ],
        sources: [ 'otcClinGen', 'otcGeneReviews' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Keep the emergency plan and drug cautions here; refer to metabolic care.',
      summary: 'Plan any pregnancy and delivery with the metabolic team, and test sons and relatives.',
      steps: [
        {
          title: 'Refer for metabolic assessment',
          decision: 'The metabolic team decides on diet or nitrogen scavengers.',
          actions: [
            [
              'At result',
              'Refer to a metabolic physician or biochemical geneticist with a specialist dietitian. Ask about protein aversion, episodic vomiting, headache, confusion, or psychiatric episodes, especially after childbirth or illness.',
              [ 'otcGeneReviews', 'otcClinGen', 'otcHaberle' ]
            ],
            [
              'At result, when well',
              'Plasma ammonia and plasma amino acids (glutamine, citrulline) with the referral; the metabolic team may add urine orotic acid or an allopurinol test.',
              [ 'otcGeneReviews', 'otcClinGen' ]
            ],
            [
              'Symptoms or abnormal results',
              'The metabolic team sets a protein prescription without over-restriction and decides on scavengers; ammonia and amino acids about every 6 months when treated.',
              [ 'otcClinGen', 'otcGeneReviews' ]
            ],
            [
              'Learning, attention, or mood concerns',
              'Neurocognitive assessment; problems occur even without crises.',
              [ 'otcClinGen', 'otcSen' ]
            ]
          ]
        },
        {
          title: 'Put an emergency plan in place',
          decision: 'The plan must reach emergency staff before the ammonia result does.',
          actions: [
            [
              'At result',
              'The patient carries a written emergency letter and sick-day regimen from the metabolic team naming the diagnosis, the center to call, and initial treatment.',
              [ 'otcClinGen', 'otcHaberle' ]
            ],
            [
              'Vomiting, lethargy, confusion, unusual behavior, or headache, especially with illness or fasting',
              'Measure plasma ammonia immediately. Meanwhile stop protein, give intravenous 10% glucose, and call the metabolic center; transfer without delay if ammonia is raised. Tertiary treatment first aims to lower ammonia rapidly to 200 µmol/L or below, then to normal; do not wait for the result to call the center.',
              [ 'otcClinGen', 'otcGeneReviews' ]
            ],
            [
              'Planned surgery or anesthesia',
              'Only in a center with metabolic support and a perioperative plan.',
              [ 'otcClinGen' ]
            ]
          ]
        },
        {
          title: 'Avoid triggers',
          decision: 'Put these drug and diet cautions in the chart.',
          actions: [
            [
              'Prescribing',
              'Avoid valproate, systemic corticosteroids, and haloperidol. Use antiemetics with great caution; they can mask a crisis. Prefer ibuprofen to high-dose acetaminophen for fever. Also flag L-asparaginase and cytotoxic chemotherapy; check any new drug with the metabolic team.',
              [ 'otcClinGen', 'otcGeneReviews', 'otcHaberle2012' ]
            ],
            [
              'Diet and stress',
              'Avoid prolonged fasting, very high protein loads (including protein supplements), and unsupervised protein restriction; physical and psychological stress and intercurrent illness also trigger crises.',
              [ 'otcClinGen', 'otcGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy and delivery',
          decision: 'Metabolic team, dietitian, and obstetrics plan before conception.',
          actions: [
            [
              'Planning pregnancy',
              'Refer to the metabolic team and genetic counseling. Symptomatic women adapt their regimen for pregnancy; asymptomatic women still need a plan to avoid catabolism around delivery.',
              [ 'otcGeneReviews', 'otcClinGen' ]
            ],
            [
              'During pregnancy',
              'A metabolic dietitian maintains adequate intake and avoids over-restriction.',
              [ 'otcClinGen' ]
            ],
            [
              'Delivery and postpartum',
              'Elective delivery at 39 weeks when the diagnosis is known; plasma ammonia every 6 hours in labor and for at least 72 hours after. Postpartum carries the highest risk.',
              [ 'otcClinGen', 'otcGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Male relatives and newborns are most at risk.',
          actions: [
            [
              'Sons and daughters',
              'Each child has a 50% chance of inheriting it; affected boys can become critically ill within days of birth. Offer prenatal testing, or test at-risk newborns of either sex as soon after birth as possible, with preventive measures until the result.',
              [ 'otcGeneReviews', 'otcClinGen' ]
            ],
            [
              'Mother, siblings, and maternal relatives',
              'Offer familial variant testing; mild heterozygous women and men with partial deficiency are often undiagnosed.',
              [ 'otcGeneReviews', 'otcClinGen' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Refer urgently to metabolic care; keep the emergency plan and drug cautions here.',
      summary: 'Partial deficiency can cause a fatal crisis at any age.',
      steps: [
        {
          title: 'Refer for metabolic care now',
          decision: 'The metabolic team decides on diet and nitrogen scavengers.',
          actions: [
            [
              'At result',
              'Refer promptly to a metabolic physician or biochemical geneticist with a specialist dietitian. Ask about protein aversion, past vomiting, confusion, or unexplained encephalopathy, and psychiatric history.',
              [ 'otcGeneReviews', 'otcClinGen', 'otcHaberle' ]
            ],
            [
              'At result, when well',
              'Plasma ammonia and plasma amino acids (glutamine, citrulline) with the referral; urine orotic acid of 20 µmol/mmol creatinine or more supports the diagnosis.',
              [ 'otcGeneReviews' ]
            ],
            [
              'Under metabolic care',
              'Ammonia and amino acids about every 6 months, nutritional markers and vitamins yearly, liver tests every 3–6 months when indicated; milder patients may need only yearly visits.',
              [ 'otcClinGen', 'otcGeneReviews' ]
            ],
            [
              'Frequent crises despite treatment',
              'Liver transplantation is the only cure; it does not reverse existing neurologic damage.',
              [ 'otcGeneReviews', 'otcClinGen' ]
            ]
          ]
        },
        {
          title: 'Put an emergency plan in place',
          decision: 'The plan must reach emergency staff before the ammonia result does.',
          actions: [
            [
              'At result',
              'The patient carries a written emergency letter and sick-day regimen from the metabolic team naming the diagnosis, the center to call, and initial treatment.',
              [ 'otcClinGen', 'otcHaberle' ]
            ],
            [
              'Vomiting, lethargy, confusion, unusual behavior, or headache, especially with illness or fasting',
              'Measure plasma ammonia immediately. Meanwhile stop protein, give intravenous 10% glucose, and call the metabolic center; transfer without delay if ammonia is raised. Tertiary treatment first aims to lower ammonia rapidly to 200 µmol/L or below, then to normal; do not wait for the result to call the center.',
              [ 'otcClinGen', 'otcGeneReviews' ]
            ],
            [
              'Planned surgery or anesthesia',
              'Only in a center with metabolic support and a perioperative plan.',
              [ 'otcClinGen' ]
            ]
          ]
        },
        {
          title: 'Avoid triggers',
          decision: 'Put these drug and diet cautions in the chart.',
          actions: [
            [
              'Prescribing',
              'Avoid valproate, systemic corticosteroids, and haloperidol. Use antiemetics with great caution; they can mask a crisis. Prefer ibuprofen to high-dose acetaminophen for fever. Also flag L-asparaginase and cytotoxic chemotherapy; check any new drug with the metabolic team.',
              [ 'otcClinGen', 'otcGeneReviews', 'otcHaberle2012' ]
            ],
            [
              'Diet and stress',
              'Avoid prolonged fasting, very high protein loads (including protein supplements and high-protein diets), and unsupervised protein restriction; physical and psychological stress and intercurrent illness also trigger crises.',
              [ 'otcClinGen', 'otcGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Start with daughters and the maternal line.',
          actions: [
            [
              'Daughters',
              'Every daughter inherits the variant and follows the women’s plan; sons do not. Refer to genetic counseling.',
              [ 'otcGeneReviews' ]
            ],
            [
              'Mother, sisters, and maternal aunts',
              'Offer familial variant testing; carriers need the women’s plan, especially before pregnancy.',
              [ 'otcGeneReviews', 'otcClinGen' ]
            ],
            [
              'Brothers, sisters’ sons, and maternal male relatives',
              'Offer testing now; test at-risk newborn boys as soon after birth as possible.',
              [ 'otcGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No fixed interval for liver or neurocognitive testing in mild adult disease; the metabolic team tests by symptoms.',
    sources: [ 'otcGeneReviews', 'otcClinGen' ]
  },
  otherGuidance: null,
  closingNote: 'If a metabolic team already follows the patient, file their emergency letter and check new prescriptions against their trigger list.',
  details: [
    {
      title: 'Severity',
      text: 'Crises can cause coma, permanent brain injury, or death at any age, even after years without symptoms. With treatment, symptomatic girls had 90% survival over a mean of 7 years, against 18% historically.',
      sources: [ 'otcClinGen' ]
    },
    {
      title: 'Association evidence',
      text: 'Definitive (ClinGen); adult disease strongly actionable in men and women, with a lower likelihood score for women.',
      sources: [ 'otcClinGenValidity', 'otcClinGen' ]
    },
    {
      title: 'Why women differ',
      text: 'Liver cells use either the normal or the variant X chromosome. Many mild women self-restrict protein without a diagnosis.',
      sources: [ 'otcClinGen', 'otcGeneReviews' ]
    },
    {
      title: 'Treatment if a crisis occurs',
      text: 'Tertiary care: stop protein, high-calorie intravenous glucose, intravenous nitrogen scavengers and arginine, and hemodialysis or hemofiltration if ammonia does not fall. Long term: protein prescription with essential amino acids, oral scavengers, and arginine or citrulline.',
      sources: [ 'otcClinGen', 'otcGeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If a woman has two affected copies',
    text: 'Rare: two variants, one variant with a single X chromosome, or very skewed X inactivation can behave like disease in a man. Follow the men’s plan under metabolic direction.',
    sources: [ 'otcClinGen', 'otcGeneReviews' ]
  },
  notes: [
    'The plan follows the ClinGen adult actionability report (AC112, version 2.0.0) and the GeneReviews summary (Lichter-Konecki and colleagues), read through Europe PMC because NCBI Bookshelf showed a bot check. The 2019 urea cycle disorder guideline (Häberle et al., first revision) was read as its abstract only because the publisher page was blocked; its recommendations are reflected here as summarized by ClinGen and GeneReviews.',
    "Women's risk estimates rest on a 1986 kindred study and a 2024 registry analysis of women already enrolled at metabolic centers; neither is a population sample. Men's adult risk after panel detection is not established. The neuropsychiatric row has no control group.",
    "Figures are cohort proportions, not remaining risk at the patient's current age. ClinGen's pregnancy figures come from published case reports, which favor severe outcomes.",
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'otcClinGen', 'otcGeneReviews', 'otcHaberle', 'otcBatshaw', 'otcSen' ],
  sources: {
    otcClinGen: {
      title: 'Ornithine transcarbamylase deficiency: adult actionability summary report (AC112)',
      label: 'ClinGen · OTC deficiency actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC112',
      type: 'Evidence summary',
      note: 'Version 2.0.0; strong actionability in men and women. Neonatal and adult-onset mortality, pregnancy outcomes in 36 published cases, emergency regimen (stop protein, IV 10% glucose, transfer), surveillance of ammonia and amino acids every 6 months, drugs to avoid (valproate, steroids, haloperidol, caution with antiemetics), surgery with metabolic support, delivery planning and peripartum ammonia checks.'
    },
    otcGeneReviews: {
      title: 'Ornithine Transcarbamylase Deficiency (GeneReviews)',
      label: 'GeneReviews · OTC deficiency',
      url: 'https://europepmc.org/article/MED/24006547',
      type: 'Clinical reference',
      note: 'Lichter-Konecki et al. Summary read through Europe PMC because NCBI Bookshelf showed a bot check. Crises at any age with stressors; diagnostic criteria including urine orotic acid of 20 µmol/mmol creatinine or more; acute target ammonia 200 µmol/L or below; surveillance; agents to avoid; test at-risk newborns soon after birth; pregnancy management.'
    },
    otcHaberle: {
      title: 'Suggested guidelines for the diagnosis and management of urea cycle disorders: first revision',
      label: 'Häberle et al. · J Inherit Metab Dis 2019',
      url: 'https://doi.org/10.1002/jimd.12100',
      type: 'European clinical guideline',
      note: 'J Inherit Metab Dis 2019;42:1192–1230. Abstract only (publisher page blocked): trans-European GRADE-based consensus; urea cycle disorders cause neonatal or late-onset hyperammonemia and remain under-recognized. Recommendations used here are as summarized by ClinGen and GeneReviews.'
    },
    otcHaberle2012: {
      title: 'Suggested guidelines for the diagnosis and management of urea cycle disorders',
      label: 'Häberle et al. · Orphanet J Rare Dis 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3488504/',
      type: 'European clinical guideline',
      note: 'Orphanet J Rare Dis 2012;7:32. Table 1 lists triggers of hyperammonemic decompensation, including valproate, L-asparaginase or pegaspargase, chemotherapy, and high-dose glucocorticoids.'
    },
    otcClinGenValidity: {
      title: 'ClinGen gene-disease validity: OTC and ornithine carbamoyltransferase deficiency',
      label: 'ClinGen · OTC validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_132fafbf-bb34-447c-9f6a-65803679eeb8-2019-10-29T181325.783Z',
      type: 'Gene curation',
      note: 'Definitive, X-linked, Aminoacidopathy Gene Curation Expert Panel, October 29, 2019.'
    },
    otcBatshaw: {
      title: 'Risk of serious illness in heterozygotes for ornithine transcarbamylase deficiency',
      label: 'Batshaw et al. · J Pediatr 1986',
      url: 'https://doi.org/10.1016/s0022-3476(86)80989-1',
      type: 'Family cohort study',
      note: 'Abstract read. 17 kindreds: 11 of 61 heterozygous women (18%) had encephalopathic episodes; 9 of the 11 died.'
    },
    otcSen: {
      title: 'Are asymptomatic carriers of OTC deficiency always asymptomatic? A multicentric retrospective study of risk using the UCDC longitudinal study database',
      label: 'Sen et al. · Mol Genet Genomic Med 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11024633/',
      type: 'Registry cohort study',
      note: 'Abstract read. 302 heterozygous women; among 133 asymptomatic at enrollment, about 4% later had hyperammonemia (median age 50 years); about 38% had neuropsychiatric conditions; most did not restrict protein.'
    }
  }
};
