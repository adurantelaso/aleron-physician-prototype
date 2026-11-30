// G6PD record for the Aleron genetic reference (Invitae test 16001). X-linked page:
// hemizygous men and heterozygous women have separate risk columns and plans.
// Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'G6PD',
  meta: {
    full: 'Glucose-6-phosphate dehydrogenase',
    sub: 'G6PD deficiency',
    tags: 'G6PD deficiency favism hemolytic anemia hemolysis oxidant drugs rasburicase pegloticase primaquine tafenoquine dapsone methylene blue pharmacogenomics CPIC HbA1c X-linked neonatal jaundice'
  },
  genotype: 'X-linked · Hemizygous men, heterozygous women',
  summary: 'Deficient G6PD variants cause hemolysis after oxidant drugs, fava beans, or infection, and make HbA1c read falsely low. Men are deficient; heterozygous women range from deficient to normal and need a quantitative activity test.',
  table: {
    caption: 'Hemolysis and laboratory risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency (%)' } ],
    rows: [
      {
        id: 'phenotype',
        name: 'G6PD-deficient phenotype',
        women: { freq: 'Not established' },
        men: { freq: '100%' }
      },
      {
        id: 'primaquine',
        name: 'Clinically significant hemolysis on 14-day primaquine',
        women: { freq: '13%', preliminary: true },
        men: { freq: 'Not established' }
      },
      {
        id: 'acute',
        name: 'Acute hemolysis after other drugs, fava beans, or infection',
        women: { freq: 'Not established' },
        men: { freq: 'Not established' }
      },
      {
        id: 'cnsha',
        name: 'Chronic hemolytic anemia (class A variants)',
        women: { freq: 'Not established' },
        men: { freq: 'Not established' }
      },
      {
        id: 'hba1c',
        name: 'Diabetes missed by HbA1c screening',
        women: { freq: 'Not established' },
        men: { freq: 'Not established' }
      }
    ],
    note: 'Hemolysis needs a trigger, so lifetime risks are not published. Primaquine figure: heterozygous women with a normal spot test. HbA1c row: no per-carrier estimate; one study detected none of 17 deficient people with abnormal glucose tolerance (Evidence). † Preliminary: 2 of 16, G6PD Mahidol, one trial.'
  },
  riskDetails: {
    notes: [
      'Severity depends on the trigger, the dose, the variant, and in women the share of deficient red cells.'
    ],
    sections: [
      {
        title: 'G6PD-deficient phenotype',
        rows: [
          {
            label: 'Women',
            text: 'Not established from genotype; mosaic activity ranges from nearly 0% to nearly 100% of normal. Of 1928 Indonesian women screened, 183 of 251 genotyped heterozygotes (73%) had 30–70% activity and 18 below 30%; only women below 80% were genotyped, so low activity is overstated.'
          },
          {
            label: 'Men',
            text: 'CPIC: deficient with any class II or III (WHO class B) allele; deficient with chronic hemolytic anemia with class I (class A). Mean residual activity 1.9–33% of normal across 16 common variants; most below 30%.'
          }
        ],
        sources: [ 'g6pdCpic', 'g6pdWho', 'g6pdSumba', 'g6pdLuzzatto2023' ]
      },
      {
        title: 'Clinically significant hemolysis on 14-day primaquine',
        rows: [
          {
            label: 'Women',
            text: 'Heterozygous women (G6PD Mahidol) with a normal spot test: fractional hematocrit fall above 25% in 2 of 16 (13%) on 0.5 mg/kg daily for 14 days and 9 of 17 (53%) on 1 mg/kg daily for 7 days; 2 on the higher dose needed transfusion. Mean maximum fall 15.5% on the 14-day dose versus 11.7% with normal genotype. At 40–60% activity, tafenoquine 300 mg lowered hemoglobin by 2.65–2.95 g/dL, similar to primaquine 15 mg daily for 14 days; hemolysis was smaller at higher activity.'
          },
          {
            label: 'Men',
            text: 'Not established; deficient men are excluded from trials. Standard-dose primaquine is CPIC high risk; the FDA label contraindicates it in severe deficiency.'
          }
        ],
        sources: [ 'g6pdChu', 'g6pdTafenoquineHet', 'g6pdCpic', 'g6pdFdaPrimaquine' ]
      },
      {
        title: 'Acute hemolysis after other drugs, fava beans, or infection',
        rows: [
          {
            label: 'Women',
            text: 'Not established. Reported after fava beans, dapsone, and 8-aminoquinolines, rising as activity falls.'
          },
          {
            label: 'Men',
            text: 'Not established. Rasburicase hemolysis began within 2–4 days; pegloticase has caused life-threatening hemolysis and methemoglobinemia. Favism can be fatal, mostly in children. Infection alone can trigger hemolysis.'
          }
        ],
        sources: [ 'g6pdCpic', 'g6pdHetReview', 'g6pdFdaRasburicase', 'g6pdFdaPegloticase' ]
      },
      {
        title: 'Chronic hemolytic anemia (class A variants)',
        rows: [
          {
            label: 'Women',
            text: 'Not established; two class A alleles in a woman have essentially never been seen.'
          },
          {
            label: 'Men',
            text: 'Not established. Class A variants (median activity below 20%, chronic hemolysis) are rare; ClinGen curates this anemia separately.'
          }
        ],
        sources: [ 'g6pdCpic', 'g6pdWho', 'g6pdClinGen' ]
      },
      {
        title: 'Diabetes missed by HbA1c screening',
        rows: [
          {
            label: 'Women',
            text: 'c.202G>A lowered HbA1c by 0.68 percentage points (95% CI 0.38–0.97) in homozygous African American women; no heterozygote estimate. In US-resident sub-Saharan Africans, HbA1c was about 0.9 percentage points lower with deficiency and detected none of 17 cases of abnormal glucose tolerance.'
          },
          {
            label: 'Men',
            text: 'c.202G>A lowered HbA1c by 0.81 percentage points (95% CI 0.66–0.96) in hemizygous men; HbA1c screening may miss about 2% of African American adults with type 2 diabetes. East Asian variants (Canton, Kaiping): 0.76–1.12 percentage points lower in men.'
          }
        ],
        sources: [ 'g6pdWheeler', 'g6pdAfricansInAmerica', 'g6pdAsianHba1c' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Measure G6PD activity and block high-risk drugs here; refer hemolysis to hematology.',
      summary: 'Genotype cannot tell whether she is deficient.',
      steps: [
        {
          title: 'Measure activity quantitatively',
          decision: 'The result sets her drug safety.',
          actions: [
            [
              'At result',
              'Quantitative red-cell G6PD activity assay; CPIC classes heterozygous women as variable.',
              [ 'g6pdCpic', 'g6pdWho' ]
            ],
            [
              'Normal spot test',
              'Do not rely on it: spot tests flag only activity below about 30–40% of normal, and heterozygotes with normal spot tests have hemolyzed on primaquine.',
              [ 'g6pdChu', 'g6pdSumba' ]
            ],
            [
              'Recent hemolysis, transfusion, or anemia',
              'Defer or repeat the test; results are unreliable.',
              [ 'g6pdCpic', 'g6pdFdaPrimaquine' ]
            ],
            [
              'Until the result is known',
              'Treat as deficient for drug choices; tafenoquine is contraindicated when status is unknown.',
              [ 'g6pdCpic', 'g6pdFdaTafenoquine' ]
            ],
            [ 'Deficient range', 'Follow the men’s drug plan (steps 2–4).', [ 'g6pdCpic' ] ],
            [
              'Intermediate activity',
              'CPIC sets no cutoff. Tafenoquine needs at least 70% of normal; decide other high-risk drugs with the prescriber or hematology, as intermediate heterozygotes have hemolyzed.',
              [ 'g6pdCpic', 'g6pdTafenoquineHet', 'g6pdChu' ]
            ]
          ]
        },
        {
          title: 'Keep high-risk drugs out',
          decision: 'Record G6PD status and activity for every prescriber.',
          actions: [
            [
              'Activity unknown or deficient',
              'Avoid rasburicase, pegloticase, dapsone, standard-dose primaquine, tafenoquine, methylene blue, and toluidine blue. Use nitrofurantoin with caution and monitor for anemia.',
              [ 'g6pdCpic' ]
            ],
            [
              'Low-risk drugs',
              'Do not withhold aspirin up to 1 g/day, chloroquine, hydroxychloroquine, sulfamethoxazole, vitamin C, or vitamin K at standard doses solely because of G6PD status; monitor more closely during infection or when combining several medium- or low-risk drugs.',
              [ 'g6pdCpic' ]
            ],
            [
              'Pregnant or breastfeeding',
              'No primaquine in pregnancy; avoid tafenoquine, as the fetus may be deficient. Neither while breastfeeding unless the infant’s G6PD status is normal.',
              [ 'g6pdFdaPrimaquine', 'g6pdFdaTafenoquine' ]
            ]
          ]
        },
        {
          title: 'Teach triggers; treat hemolysis urgently',
          decision: 'Give trigger and symptom advice at the first visit.',
          actions: [
            [
              'Activity deficient or unknown',
              'Avoid fava beans. Seek care for dark urine, jaundice, or sudden weakness after a new drug, fava beans, or infection.',
              [ 'g6pdCpic' ]
            ],
            [
              'Dark urine, jaundice, or falling hemoglobin',
              'Stop any suspect drug; check full blood count, reticulocytes, bilirubin, and haptoglobin; send to emergency care or hematology for monitoring and transfusion if severe.',
              [ 'g6pdCpic', 'g6pdFdaMethyleneBlue', 'g6pdFdaRasburicase' ]
            ]
          ]
        },
        {
          title: 'Plan for children; test relatives',
          decision: 'Raise reproductive implications at the first visit.',
          actions: [
            [
              'Pregnancy',
              'Each son has a 50% chance of being deficient, each daughter of being heterozygous. Tell obstetrics and pediatrics: deficient newborns have more neonatal hyperbilirubinemia.',
              [ 'g6pdCpic', 'g6pdClinGen' ]
            ],
            [
              'Mother, sisters, and daughters',
              'Familial variant testing; heterozygotes also need an activity test.',
              [ 'g6pdCpic', 'g6pdClinGen' ]
            ],
            [
              'Brothers and sons',
              'Testing; a man with the variant is deficient (men’s plan).',
              [ 'g6pdCpic', 'g6pdClinGen' ]
            ]
          ]
        },
        {
          title: 'Read HbA1c with caution',
          decision: 'Applies when her activity is deficient.',
          actions: [
            [
              'Diabetes screening or diagnosis',
              'Use plasma glucose, not HbA1c (ADA 2026, recommendation 2.4).',
              [ 'g6pdAda' ]
            ],
            [
              'Known diabetes',
              'Judge control by direct glucose alongside HbA1c, which can read low.',
              [ 'g6pdWheeler', 'g6pdAda' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Record the deficiency and block high-risk drugs here; refer hemolysis to hematology.',
      summary: 'Genotype alone makes him deficient; no activity test is needed.',
      steps: [
        {
          title: 'Record deficiency and variant class',
          decision: 'Flag it for every prescriber.',
          actions: [
            [
              'At result',
              'Record G6PD deficiency in the problem list and drug-alert fields.',
              [ 'g6pdCpic' ]
            ],
            [
              'At result',
              'Note the WHO class: class B causes hemolysis only after a trigger; rare class A causes chronic hemolytic anemia.',
              [ 'g6pdWho', 'g6pdLuzzatto2023' ]
            ],
            [
              'Anemia, jaundice, or raised reticulocytes without a trigger',
              'Suspect class A; refer to hematology.',
              [ 'g6pdWho', 'g6pdCpic' ]
            ]
          ]
        },
        {
          title: 'Keep high-risk drugs out',
          decision: 'Check every new prescription against the CPIC list; warn specialists first.',
          actions: [
            [
              'Every prescription',
              'Avoid rasburicase, pegloticase, dapsone, standard-dose primaquine, tafenoquine, methylene blue, and toluidine blue. Use nitrofurantoin and medium-dose primaquine with caution and monitor for anemia.',
              [ 'g6pdCpic' ]
            ],
            [
              'Tumor lysis risk or refractory gout',
              'Rasburicase and pegloticase carry boxed warnings and are contraindicated; tell oncology or rheumatology first.',
              [ 'g6pdFdaRasburicase', 'g6pdFdaPegloticase' ]
            ],
            [
              'Methemoglobinemia',
              'Methylene blue is contraindicated and may not work; alert emergency and anesthesia teams through the drug-alert record.',
              [ 'g6pdFdaMethyleneBlue', 'g6pdCpic' ]
            ],
            [
              'Malaria travel or P. vivax treatment',
              'Tafenoquine is contraindicated. Primaquine is contraindicated in severe deficiency; otherwise a travel or infectious disease specialist weighs it, with hemoglobin checks at days 3 and 8.',
              [ 'g6pdFdaTafenoquine', 'g6pdFdaPrimaquine', 'g6pdCpic' ]
            ],
            [
              'Dermatitis herpetiformis or leprosy',
              'Avoid dapsone if possible: dose-related hemolysis is greater, and it falsely lowers HbA1c.',
              [ 'g6pdFdaDapsone', 'g6pdCpic' ]
            ],
            [
              'Low-risk drugs',
              'Do not withhold aspirin up to 1 g/day, chloroquine, hydroxychloroquine, sulfamethoxazole, vitamin C, or vitamin K at standard doses solely because of G6PD status; monitor more closely during infection or when combining several medium- or low-risk drugs.',
              [ 'g6pdCpic' ]
            ]
          ]
        },
        {
          title: 'Teach triggers; treat hemolysis urgently',
          decision: 'Give trigger and symptom advice at the first visit.',
          actions: [
            [
              'Every patient',
              'Avoid fava beans. Seek care for dark urine, jaundice, or sudden weakness after a new drug, fava beans, or infection.',
              [ 'g6pdCpic' ]
            ],
            [
              'Dark urine, jaundice, or falling hemoglobin',
              'Stop any suspect drug; check full blood count, reticulocytes, bilirubin, and haptoglobin; send to emergency care or hematology for monitoring and transfusion if severe.',
              [ 'g6pdCpic', 'g6pdFdaMethyleneBlue', 'g6pdFdaRasburicase' ]
            ]
          ]
        },
        {
          title: 'Diagnose diabetes by glucose',
          decision: 'HbA1c reads low.',
          actions: [
            [
              'Diabetes screening or diagnosis',
              'Fasting glucose or oral glucose tolerance test, not HbA1c (ADA 2026, recommendation 2.4).',
              [ 'g6pdAda', 'g6pdWheeler' ]
            ],
            [
              'Known diabetes',
              'Judge control by direct glucose alongside HbA1c.',
              [ 'g6pdWheeler', 'g6pdAda' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Start with daughters and the maternal line.',
          actions: [
            [
              'Daughters',
              'Every daughter is heterozygous and needs an activity test before any high-risk drug. Sons do not inherit it.',
              [ 'g6pdCpic', 'g6pdClinGen' ]
            ],
            [
              'Mother, sisters, and maternal relatives',
              'Familial variant testing; heterozygous women need an activity test.',
              [ 'g6pdCpic', 'g6pdClinGen' ]
            ],
            [
              'Brothers and maternal male relatives',
              'Testing; a man with the variant is deficient.',
              [ 'g6pdCpic', 'g6pdClinGen' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Class B variants need no routine laboratory surveillance; test on symptoms or before a planned high-risk drug.',
    sources: [ 'g6pdWho', 'g6pdCpic' ]
  },
  otherGuidance: {
    title: 'Other condition guidance',
    items: [
      {
        name: 'Chronic nonspherocytic hemolytic anemia',
        text: 'Class A: avoid high- and medium-risk drugs; use low-risk drugs with close monitoring. Hematology manages the anemia.',
        sources: [ 'g6pdCpic', 'g6pdWho' ]
      },
      {
        name: 'Neonatal hyperbilirubinemia',
        text: 'Some high-prevalence regions screen all newborns. Newborn G6PD activity is higher than adult activity and can mask deficiency.',
        sources: [ 'g6pdCpic' ]
      }
    ]
  },
  closingNote: 'If hematology already follows a class A variant or past hemolysis, coordinate the drug-alert record with them.',
  details: [
    {
      title: 'Severity',
      text: 'Most deficient people are well without a trigger. Acute hemolysis can need transfusion, and favism can be fatal, mostly in children.',
      sources: [ 'g6pdChu', 'g6pdCpic' ]
    },
    {
      title: 'Population',
      text: 'Almost 5% of the world’s population is G6PD deficient, 30% or more in some malaria-endemic groups. About 11% of Black people in the US carry c.202G>A (A−).',
      sources: [ 'g6pdCpic', 'g6pdAda' ]
    },
    {
      title: 'Variant classification',
      text: 'WHO 2022: class A (median activity below 20%, chronic hemolysis), class B (below 45%, acute hemolysis with triggers and neonatal jaundice; former classes II and III), class C (above 60%, no hemolysis), class U (uncertain). Classes describe variants, not people. CPIC still uses classes I–IV.',
      sources: [ 'g6pdWho', 'g6pdCpic' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for X-linked G6PD deficiency without chronic hemolysis (2023).',
      sources: [ 'g6pdClinGen' ]
    }
  ],
  otherGenotype: {
    title: 'If a woman has two affected copies',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite X chromosomes (in trans) by parental testing or laboratory phasing; alternatively, measure quantitative G6PD activity. Until confirmed, restrict drugs as deficient. If they are on the same X chromosome, she is heterozygous: use the women’s plan, including the activity test. If homozygous or confirmed in trans, she is deficient like an affected man and follows the men’s plan; every son is deficient and every daughter is at least heterozygous.',
    sources: [ 'g6pdCpic', 'g6pdWheeler' ]
  },
  notes: [
    'Drug recommendations follow the CPIC guideline for G6PD (Gammal et al., 2023), read in full on PMC, and current FDA labels for rasburicase, pegloticase, primaquine, tafenoquine (Krintafel and Arakoda), dapsone tablets, and methylene blue (ProvayBlue), read on DailyMed. Variant classes follow the 2022 WHO revision as published by Luzzatto et al. (2024). No GeneReviews chapter covers G6PD deficiency.',
    'CPIC defines no activity cutoff for an intermediate result in a heterozygous woman; the 70% threshold applies to tafenoquine only. Labels differ in strength: rasburicase, pegloticase, tafenoquine, and methylene blue are contraindicated in deficiency, primaquine only in severe deficiency, and dapsone carries a caution. Primary studies other than CPIC were read as abstracts or through targeted reading.',
    'Invitae test 16001 sequences G6PD (NM_001042351.2) with deletion and duplication analysis and reports only pathogenic and likely pathogenic variants; it does not measure enzyme activity. Figures are proportions in the cited studies, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'g6pdCpic',
    'g6pdWho',
    'g6pdFdaRasburicase',
    'g6pdFdaPegloticase',
    'g6pdFdaPrimaquine',
    'g6pdFdaTafenoquine',
    'g6pdFdaDapsone',
    'g6pdFdaMethyleneBlue',
    'g6pdPanel'
  ],
  sources: {
    g6pdCpic: {
      title: 'Expanded Clinical Pharmacogenetics Implementation Consortium (CPIC) guideline for medication use in the context of G6PD genotype',
      label: 'CPIC · G6PD 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10281211/',
      type: 'Pharmacogenomic guideline',
      note: 'Gammal et al., Clin Pharmacol Ther 2023. Read in full. Genotype-to-phenotype rules (men deficient by genotype; heterozygous women variable, activity test required); high-risk drugs (rasburicase, pegloticase, dapsone, standard-dose primaquine, tafenoquine, methylene blue, toluidine blue); medium risk (nitrofurantoin, medium-dose primaquine); low-to-no risk list; tafenoquine safety at 70% activity or more; activity tests unreliable after hemolysis or transfusion; favism; infection; prevalence near 5%.'
    },
    g6pdWho: {
      title: 'New WHO classification of genetic variants causing G6PD deficiency',
      label: 'Luzzatto et al. · Bull World Health Organ 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11276151/',
      type: 'WHO classification',
      note: 'Classes A, B, C, and U endorsed by the WHO Malaria Policy Advisory Group in March 2022; classes II and III merged into B; heterozygous mosaicism from nearly 0% to nearly 100% deficient cells.'
    },
    g6pdLuzzatto2023: {
      title: 'Genetic variants causing G6PD deficiency: clinical and biochemical data support new WHO classification',
      label: 'Luzzatto et al. · Br J Haematol 2023',
      url: 'https://pubmed.ncbi.nlm.nih.gov/37415281/',
      type: 'Literature review with pooled data',
      note: 'Abstract read. 2291 males: mean residual activity of 16 common variants 1.9–33%; most deficient males below 30%; chronic hemolytic variants all rare.'
    },
    g6pdClinGen: {
      title: 'ClinGen gene-disease validity: G6PD and G6PD deficiency',
      label: 'ClinGen · G6PD validity (definitive)',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_153ae203-3ae5-4cb3-bbf8-d72467700d8c-2023-06-23T160000.000Z',
      type: 'Gene curation',
      note: 'Definitive, X-linked, General Inborn Errors of Metabolism GCEP, June 23, 2023; covers deficiency without chronic nonspherocytic hemolytic anemia, which is curated separately.'
    },
    g6pdSumba: {
      title: 'Genotypes and phenotypes of G6PD deficiency among Indonesian females across diagnostic thresholds of G6PD activity guiding safe primaquine therapy of latent malaria',
      label: 'PLoS Negl Trop Dis 2021 · Sumba women',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8318249/',
      type: 'Cross-sectional population study',
      note: '1928 women: of 251 genotyped heterozygotes, 18 below 30% and 183 at 30–70% of normal; only women below 80% genotyped; qualitative screening may misclassify about 1 in 10 women as normal.'
    },
    g6pdChu: {
      title: 'Haemolysis in G6PD heterozygous females treated with primaquine for Plasmodium vivax malaria: a nested cohort in a trial of radical curative regimens',
      label: 'Chu et al. · PLoS Med 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5295665/',
      type: 'Nested cohort in a randomized trial',
      note: 'Heterozygous women with a normal spot test: hematocrit fall above 25% in 2 of 16 on 0.5 mg/kg for 14 days and 9 of 17 on 1 mg/kg for 7 days; 2 transfusions on the higher dose.'
    },
    g6pdTafenoquineHet: {
      title: 'Hemolytic potential of tafenoquine in female volunteers heterozygous for G6PD deficiency (G6PD Mahidol variant) versus G6PD-normal volunteers',
      label: 'Rueangweerayut et al. · Am J Trop Med Hyg 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5590573/',
      type: 'Dose-escalation study',
      note: 'Abstract read. Heterozygous women with 40–60% activity: hemoglobin fell 2.65–2.95 g/dL on tafenoquine 300 mg and 1.25–3.0 g/dL on primaquine 15 mg daily for 14 days; less hemolysis at higher activity.'
    },
    g6pdHetReview: {
      title: 'Primaquine-induced haemolysis in females heterozygous for G6PD deficiency',
      label: 'Malar J 2018 · Heterozygous females',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5833093/',
      type: 'Review',
      note: 'Abstract read. Hemolysis in heterozygous women documented after fava beans, dapsone, and 8-aminoquinolines; need for quantitative point-of-care testing.'
    },
    g6pdWheeler: {
      title: 'Impact of common genetic determinants of hemoglobin A1c on type 2 diabetes risk and diagnosis in ancestrally diverse populations: a transethnic genome-wide meta-analysis',
      label: 'Wheeler et al. · PLoS Med 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5595282/',
      type: 'Genome-wide meta-analysis',
      note: 'Abstract read. G6PD c.202G>A lowers HbA1c by 0.81 percentage points per allele in hemizygous men and 0.68 in homozygous women; about 2% of African American adults with type 2 diabetes may be missed by HbA1c; recommends direct glucose measurement.'
    },
    g6pdAfricansInAmerica: {
      title: 'HbA1c underperforms in identifying abnormal glucose tolerance in the presence of G6PD deficiency: insight from the Africans in America study',
      label: 'PLoS One 2026 · Africans in America',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12829870/',
      type: 'Cross-sectional study',
      note: 'Abstract read. HbA1c about 0.9 percentage points lower with G6PD deficiency; sensitivity 0% (0 of 17) for abnormal glucose tolerance in deficient participants.'
    },
    g6pdAsianHba1c: {
      title: 'Association of G6PD variants with hemoglobin A1c and impact on diabetes diagnosis in East Asian individuals',
      label: 'BMJ Open Diabetes Res Care 2020 · East Asian',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7103857/',
      type: 'Genetic association meta-analysis',
      note: 'Abstract read. G6PD Canton lowers HbA1c by 0.76 and Kaiping by 1.12 percentage points in men, independent of glucose.'
    },
    g6pdAda: {
      title: 'Diagnosis and Classification of Diabetes: Standards of Care in Diabetes 2026 (Section 2)',
      label: 'ADA · Standards of Care 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12690183/',
      type: 'US clinical guideline',
      note: 'Recommendation 2.4: in G6PD deficiency and other conditions altering red cell turnover, use plasma glucose criteria to diagnose diabetes; c.202G>A carried by about 11% of Black individuals in the US.'
    },
    g6pdFdaRasburicase: {
      title: 'Elitek (rasburicase) prescribing information',
      label: 'FDA label · Rasburicase',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ae10bc4-6b65-402f-9db5-2d7753054922',
      type: 'FDA drug label',
      note: 'Boxed warning and contraindication in G6PD deficiency; screen higher-risk patients before starting; severe hemolysis within 2–4 days; discontinue and give transfusion support. DailyMed version August 2026.'
    },
    g6pdFdaPegloticase: {
      title: 'Krystexxa (pegloticase) prescribing information',
      label: 'FDA label · Pegloticase',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6e566303-d93a-4130-b764-25749829aa95',
      type: 'FDA drug label',
      note: 'Boxed warning for G6PD deficiency-associated hemolysis and methemoglobinemia; contraindicated in G6PD deficiency; screen patients at risk. DailyMed version July 2026.'
    },
    g6pdFdaPrimaquine: {
      title: 'Primaquine phosphate tablets prescribing information',
      label: 'FDA label · Primaquine',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=09531382-2e06-4164-a7e1-169a1488788a',
      type: 'FDA drug label',
      note: 'G6PD testing required before use; contraindicated in severe deficiency, pregnancy, and breastfeeding of a deficient or untested infant; mild to moderate deficiency needs risk-benefit assessment with hemoglobin checks at days 3 and 8; postpone testing in severe anemia. DailyMed version September 2026.'
    },
    g6pdFdaTafenoquine: {
      title: 'Krintafel and Arakoda (tafenoquine) prescribing information',
      label: 'FDA labels · Tafenoquine',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5cf989d5-36f5-4561-a30b-9fcb9deb6b6a',
      type: 'FDA drug label',
      note: 'G6PD testing required before prescribing; contraindicated in G6PD deficiency or unknown status and in breastfeeding of a deficient or untested infant; not recommended in pregnancy. Krintafel July 2026; Arakoda (setid 299e49d8-470f-4779-a010-4a1ee0e0c6cd) January 2025.'
    },
    g6pdFdaDapsone: {
      title: 'Dapsone tablets prescribing information',
      label: 'FDA label · Dapsone',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=839d7440-ba0e-4c56-b648-d374b155cf03',
      type: 'FDA drug label',
      note: 'Dose-related hemolysis is greater in G6PD deficiency; give with caution; falsely reduced HbA1c. DailyMed version July 2026.'
    },
    g6pdFdaMethyleneBlue: {
      title: 'ProvayBlue (methylene blue) prescribing information',
      label: 'FDA label · Methylene blue',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4f6848e5-35ed-4046-b13c-3032b5ba3232',
      type: 'FDA drug label',
      note: 'Contraindicated in G6PD deficiency (severe hemolysis and anemia); may be ineffective; hemolysis shows Heinz bodies, raised indirect bilirubin, and low haptoglobin. DailyMed version June 2025.'
    },
    g6pdPanel: {
      title: 'Invitae Comprehensive Genetic Risk Panel, test 16001: gene roster and assay limits',
      label: 'Invitae · Test 16001',
      url: 'https://www.invitae.com/providers/test-catalog/test-16001',
      type: 'Laboratory test catalog',
      note: 'G6PD transcript NM_001042351.2, full sequencing and deletion/duplication analysis, no listed limits; only pathogenic and likely pathogenic variants reported. Captured October 22, 2026.'
    }
  }
};
