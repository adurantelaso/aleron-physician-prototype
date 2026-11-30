// SLC40A1, heterozygous (ferroportin disease and SLC40A1-related hemochromatosis; former hemochromatosis type 4A and 4B).
// The variant's functional class decides which disorder applies, so the plan starts by confirming it.
// No dedicated guideline exists for ferroportin disease; its management rests on expert review and registry data.
export default {
  symbol: 'SLC40A1',
  meta: {
    full: 'solute carrier family 40 member 1',
    sub: 'Ferroportin disease',
    tags: 'Iron overload Ferroportin disease ferroportin hemochromatosis type 4 4A 4B SLC40A1-related hemochromatosis hyperferritinemia ferritin transferrin saturation macrophage spleen iron MRI phlebotomy anemia liver fibrosis cirrhosis autosomal dominant hepcidin resistance'
  },
  genotype: 'Heterozygous loss- or gain-of-function variant',
  summary: 'Loss-of-function variants cause ferroportin disease: high ferritin with normal or low transferrin saturation, macrophage and spleen iron, usually mild organ damage, and anemia with standard phlebotomy. Gain-of-function variants cause SLC40A1-related hemochromatosis, which behaves and is treated like HFE hemochromatosis.',
  table: {
    caption: 'Iron overload and organ involvement',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'cases', label: 'Reported in published cases (%)' } ],
    rows: [
      {
        id: 'fd-phenotype',
        name: 'Ferroportin disease phenotype (transferrin saturation 45% or below)',
        women: { cases: '65.5%' },
        men: { cases: '65.5%' }
      },
      { id: 'ferritin', name: 'Raised ferritin', women: { cases: '86%' }, men: { cases: '86%' } },
      {
        id: 'fibrosis',
        name: 'Significant fibrosis or cirrhosis on biopsy',
        women: { cases: '13%' },
        men: { cases: '13%' }
      },
      { id: 'cirrhosis', name: 'Cirrhosis', women: { cases: '2.3%' }, men: { cases: '2.3%' } },
      {
        id: 'diabetes',
        name: 'Diabetes',
        women: { cases: '4.5%', preliminary: true },
        men: { cases: '4.5%', preliminary: true }
      },
      {
        id: 'liver-cancer',
        name: 'Primary liver cancer',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'anemia',
        name: 'Anemia during phlebotomy',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      }
    ],
    note: "Share of published patients, not penetrance. Phenotype: 2026 registry series; other rows: 176 published cases; fibrosis row: 53 biopsied, a selected subgroup. All rows pool both sexes; raised ferritin is judged against each sex's own limit (Evidence). † Coexisting; causation not shown."
  },
  riskDetails: {
    notes: [
      'Registry series: 95 registry and 363 literature patients versus 603 HFE patients. Ferroportin disease was diagnosed younger and more often in women; saturation above 45% carried higher fibrosis risk; life expectancy matched HFE patients, and regular phlebotomy (73.2%) was not associated with a difference in life expectancy (observational).',
      'Meta-analysis: 176 patients (43% women), 36 variants, mostly diagnosed in the third to fourth decade.'
    ],
    sections: [
      {
        title: 'Ferroportin disease phenotype',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 65.5% had the ferroportin disease phenotype; the rest had transferrin saturation above 45%. In a 2023 variant database, median saturation was 33% in ferroportin disease (macrophage or mixed liver iron) and 91% in gain-of-function disease (hepatocyte or mixed iron). Genotype explained little of the variation; metal-binding-site variants more often gave high saturation.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 65.5% had the ferroportin disease phenotype; the rest had transferrin saturation above 45%. In a 2023 variant database, median saturation was 33% in ferroportin disease (macrophage or mixed liver iron) and 91% in gain-of-function disease (hepatocyte or mixed iron). Genotype explained little of the variation; metal-binding-site variants more often gave high saturation.'
          }
        ],
        sources: [ 'slc40a1Registry', 'slc40a1Uguen' ]
      },
      {
        title: 'Raised ferritin',
        rows: [
          {
            label: 'Women',
            text: '86% (142 of 166; sexes pooled) had ferritin above the sex-specific limit (200 µg/L for women); ferritin rose with age. Liver iron raised in 30 of 31 measured (mean 310 µmol/g; normal below 25 µmol/g).'
          },
          {
            label: 'Men',
            text: '86% (142 of 166; sexes pooled) had ferritin above the sex-specific limit (300 µg/L for men); ferritin rose with age. Liver iron raised in 30 of 31 measured (mean 310 µmol/g; normal below 25 µmol/g).'
          }
        ],
        sources: [ 'slc40a1Mayr' ]
      },
      {
        title: 'Significant fibrosis or cirrhosis on biopsy',
        rows: [
          {
            label: 'Women',
            text: "Sexes pooled: 13% (7 of 53 biopsied, a selected subgroup) had F2 or worse; the paper's abstract gives 11%, and its 2011 correction does not resolve the difference. These patients were older (mean 53.3 versus 36.2 years); fibrosis correlated with age rather than liver iron or ferritin, and coexisting liver conditions (steatosis, diabetes, alcohol, or viral hepatitis) were associated. 2023 database: 10 of 16 loss-of-function patients with fibrosis had high transferrin saturation."
          },
          {
            label: 'Men',
            text: "Sexes pooled: 13% (7 of 53 biopsied, a selected subgroup) had F2 or worse; the paper's abstract gives 11%, and its 2011 correction does not resolve the difference. These patients were older (mean 53.3 versus 36.2 years); fibrosis correlated with age rather than liver iron or ferritin, and coexisting liver conditions (steatosis, diabetes, alcohol, or viral hepatitis) were associated. 2023 database: 10 of 16 loss-of-function patients with fibrosis had high transferrin saturation."
          }
        ],
        sources: [ 'slc40a1Mayr', 'slc40a1Uguen' ]
      },
      {
        title: 'Cirrhosis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 2.3% (4 of 176); three carried high-saturation variants (p.Asn144His in two, p.Cys326Ser in one).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 2.3% (4 of 176); three carried high-saturation variants (p.Asn144His in two, p.Cys326Ser in one).'
          }
        ],
        sources: [ 'slc40a1Mayr' ]
      },
      {
        title: 'Diabetes †',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 4.5% (8 of 176), recorded with steatosis, obesity, and viral hepatitis; not attributed to iron.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 4.5% (8 of 176), recorded with steatosis, obesity, and viral hepatitis; not attributed to iron.'
          }
        ],
        sources: [ 'slc40a1Mayr' ]
      },
      {
        title: 'Primary liver cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: One reported case in 176: liver cancer in a non-cirrhotic liver in an 83-year-old with occult hepatitis B, after a 20-year phlebotomy program was stopped (original pedigree, 6 members followed for 11–24 years). Surveillance follows the liver stage.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: One reported case in 176: liver cancer in a non-cirrhotic liver in an 83-year-old with occult hepatitis B, after a 20-year phlebotomy program was stopped (original pedigree, 6 members followed for 11–24 years). Surveillance follows the liver stage.'
          }
        ],
        sources: [ 'slc40a1Mayr', 'slc40a1Pietrangelo' ]
      },
      {
        title: 'Anemia during phlebotomy',
        rows: [
          {
            label: 'Women',
            text: 'Anemia develops with phlebotomy while ferritin is still high, and tolerance may be low. Hypochromic anemia is not uncommon in young menstruating women even before treatment.'
          },
          {
            label: 'Men',
            text: 'Anemia develops with phlebotomy while ferritin is still high, and tolerance may be low.'
          }
        ],
        sources: [ 'ironReferral', 'slc40a1Pietrangelo', 'slc40a1Bioiron' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm variant type and phenotype; manage iron here; refer liver triggers.',
      summary: 'Treat ferroportin disease gently to a higher ferritin target; treat gain-of-function disease as HFE hemochromatosis.',
      steps: [
        {
          title: 'Confirm the variant type first',
          decision: 'One gene causes two disorders that need different treatment.',
          actions: [
            [
              'Loss of function, such as p.Val162del, p.Gly80Ser, p.Arg178Gln, or p.Ala77Asp',
              'Expect ferroportin disease with normal or low transferrin saturation; confirm below, then follow step 2.',
              [ 'slc40a1Uguen', 'slc40a1Mayr', 'slc40a1Bioiron' ]
            ],
            [
              'Gain of function (hepcidin resistance), such as p.Asn144His, p.Tyr64Asn, p.Cys326Ser, or p.Tyr501Cys',
              'Expect hemochromatosis with high transferrin saturation; confirm below, then follow step 3.',
              [ 'slc40a1Mayr', 'slc40a1Bioiron', 'slc40a1Pietrangelo' ]
            ],
            [
              'Functional class not stated',
              'Ask the laboratory; decide by transferrin saturation and MRI with an iron-disorders specialist. Some variants reduce both export and hepcidin sensitivity yet cause ferroportin disease.',
              [ 'slc40a1DualFunction', 'slc40a1Registry', 'slc40a1Easl' ]
            ],
            [
              'At diagnosis',
              'Morning transferrin saturation (%), ferritin (µg/L), full blood count, ALT, AST, and abdominal MRI iron quantification of liver and spleen.',
              [ 'slc40a1Easl', 'slc40a1Pietrangelo' ]
            ],
            [
              'Transferrin saturation 45% or below, raised ferritin, and spleen iron on MRI',
              'Ferroportin disease: follow step 2.',
              [ 'slc40a1Registry', 'slc40a1Pietrangelo', 'slc40a1Easl' ]
            ],
            [
              'Transferrin saturation above 45% with liver-predominant iron',
              'Hemochromatosis, with higher fibrosis risk: follow step 3, even if the variant was called loss of function.',
              [ 'slc40a1Registry', 'slc40a1Pietrangelo', 'slc40a1Uguen' ]
            ],
            [
              'Ferritin raised without confirmed overload, or alcohol excess, metabolic liver disease, or inflammation',
              'Address the cofactor first; the variant alone does not prove a high ferritin is ferroportin disease.',
              [ 'slc40a1Mayr', 'slc40a1Uguen' ]
            ]
          ]
        },
        {
          title: 'Treat ferroportin disease gently',
          decision: 'Macrophage iron leaves slowly, so standard phlebotomy causes anemia before ferritin falls; decide with an iron-disorders specialist.',
          actions: [
            [
              'Confirmed iron overload',
              'Decide with an iron-disorders specialist whether to treat. In the EASL registry, regular phlebotomy was not associated with a difference in life expectancy (observational); stopping long-term phlebotomy was followed by fibrosis progression in one pedigree. If treating, monthly or bimonthly sessions for 1–2 years, then every 4–6 months for life.',
              [ 'slc40a1Registry', 'slc40a1Pietrangelo' ]
            ],
            [
              'During phlebotomy',
              'Check hemoglobin before each session and follow transferrin saturation, not only ferritin. Keep hemoglobin at or above the lower limit of normal; space or stop sessions if saturation falls or anemia appears, even with high ferritin.',
              [ 'slc40a1Pietrangelo', 'ironReferral' ]
            ],
            [
              'Target',
              'Ferritin about 100–200 µg/L, not the 50 µg/L hemochromatosis target.',
              [ 'slc40a1Pietrangelo' ]
            ],
            [
              'Young and still menstruating',
              'Check for iron-deficient red cells before starting.',
              [ 'slc40a1Pietrangelo' ]
            ],
            [
              'Phlebotomy not tolerated',
              'Refer to hematology; chelation may suit selected cases, with little published experience.',
              [ 'slc40a1Pietrangelo', 'slc40a1Easl' ]
            ]
          ]
        },
        {
          title: 'Treat gain-of-function disease as hemochromatosis',
          decision: 'It loads the liver and responds to phlebotomy on the HFE schedule.',
          actions: [
            [
              'Iron overload confirmed',
              'Remove 400–500 mL weekly, or every 2 weeks for tolerance. Check hemoglobin before each session: reduce frequency below 12 g/dL, pause below 11 g/dL.',
              [ 'slc40a1Easl', 'slc40a1Pietrangelo', 'ironReferral' ]
            ],
            [
              'During induction',
              'Ferritin every 4 sessions until below 200 µg/L, then every 1–2 sessions. Stop induction at about 50 µg/L, not lower.',
              [ 'slc40a1Easl' ]
            ],
            [
              'At diagnosis',
              'Assess for diabetes (HbA1c, %), joint disease and osteoporosis (bone density), and reproductive or sexual dysfunction.',
              [ 'slc40a1Easl' ]
            ],
            [
              'Severe iron overload',
              'ECG and echocardiogram for arrhythmia and cardiac dysfunction; cardiac MRI iron quantification if there are signs or symptoms of heart disease, without delaying phlebotomy.',
              [ 'slc40a1Easl' ]
            ],
            [
              'Maintenance',
              'Keep ferritin at 50–100 µg/L; check ferritin and transferrin saturation every 6 months for life.',
              [ 'slc40a1Easl' ]
            ],
            [
              'All patients',
              'No iron or vitamin C supplements, low alcohol, and no raw or undercooked seafood. Diet does not replace phlebotomy.',
              [ 'slc40a1Easl' ]
            ],
            [
              'Phlebotomy not tolerated, anemia, or heart failure',
              'Refer to hematology for erythrocytapheresis or chelation.',
              [ 'slc40a1Easl' ]
            ]
          ]
        },
        {
          title: 'Stage the liver',
          decision: 'Fibrosis stage decides liver cancer surveillance, which hepatology owns.',
          actions: [
            [
              'At diagnosis',
              'Transient elastography; 6.4 kPa or less rules out advanced fibrosis.',
              [ 'slc40a1Easl' ]
            ],
            [
              'Ferroportin disease with ferritin above 1000 µg/L',
              'Expert extrapolation, not a guideline rule: in ferroportin disease, fibrosis did not track ferritin. Refer if liver stiffness is above 6.4 kPa or liver tests are abnormal.',
              [ 'slc40a1Mayr', 'slc40a1Pietrangelo' ]
            ],
            [
              'Raised ALT or AST, hepatomegaly, liver stiffness above 6.4 kPa, or gain-of-function disease with ferritin above 1000 µg/L',
              'Refer to hepatology for fibrosis staging and exclusion of cirrhosis.',
              [ 'ironReferral', 'slc40a1Easl', 'slc40a1Registry' ]
            ],
            [
              'Advanced fibrosis (F3) or cirrhosis',
              'Hepatology arranges liver ultrasound every 6 months, with or without alpha-fetoprotein, continuing after iron depletion (EASL 2022: strong for cirrhosis, weak for F3). If fibrosis regresses to F2 or less after treatment, surveillance continues at an interval hepatology sets.',
              [ 'slc40a1Easl', 'ironReferral' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Each first-degree relative has a 50% chance of carrying the variant.',
          actions: [
            [
              'First-degree relatives',
              'Offer targeted testing with transferrin saturation and ferritin to adult parents, siblings, and children.',
              [ 'slc40a1Easl', 'slc40a1Pietrangelo', 'slc40a1Bioiron' ]
            ],
            [
              'Planning pregnancy',
              'Avoid iron deficiency before conception; phlebotomy can usually pause during pregnancy when overload is mild to moderate.',
              [ 'slc40a1Pietrangelo', 'slc40a1Easl' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm variant type and phenotype; manage iron here; refer liver triggers.',
      summary: 'Treat ferroportin disease gently to a higher ferritin target; treat gain-of-function disease as HFE hemochromatosis.',
      steps: [
        {
          title: 'Confirm the variant type first',
          decision: 'One gene causes two disorders that need different treatment.',
          actions: [
            [
              'Loss of function, such as p.Val162del, p.Gly80Ser, p.Arg178Gln, or p.Ala77Asp',
              'Expect ferroportin disease with normal or low transferrin saturation; confirm below, then follow step 2.',
              [ 'slc40a1Uguen', 'slc40a1Mayr', 'slc40a1Bioiron' ]
            ],
            [
              'Gain of function (hepcidin resistance), such as p.Asn144His, p.Tyr64Asn, p.Cys326Ser, or p.Tyr501Cys',
              'Expect hemochromatosis with high transferrin saturation; confirm below, then follow step 3.',
              [ 'slc40a1Mayr', 'slc40a1Bioiron', 'slc40a1Pietrangelo' ]
            ],
            [
              'Functional class not stated',
              'Ask the laboratory; decide by transferrin saturation and MRI with an iron-disorders specialist. Some variants reduce both export and hepcidin sensitivity yet cause ferroportin disease.',
              [ 'slc40a1DualFunction', 'slc40a1Registry', 'slc40a1Easl' ]
            ],
            [
              'At diagnosis',
              'Morning transferrin saturation (%), ferritin (µg/L), full blood count, ALT, AST, and abdominal MRI iron quantification of liver and spleen.',
              [ 'slc40a1Easl', 'slc40a1Pietrangelo' ]
            ],
            [
              'Transferrin saturation 45% or below, raised ferritin, and spleen iron on MRI',
              'Ferroportin disease: follow step 2.',
              [ 'slc40a1Registry', 'slc40a1Pietrangelo', 'slc40a1Easl' ]
            ],
            [
              'Transferrin saturation above 45% with liver-predominant iron',
              'Hemochromatosis, with higher fibrosis risk: follow step 3, even if the variant was called loss of function.',
              [ 'slc40a1Registry', 'slc40a1Pietrangelo', 'slc40a1Uguen' ]
            ],
            [
              'Ferritin raised without confirmed overload, or alcohol excess, metabolic liver disease, or inflammation',
              'Address the cofactor first; the variant alone does not prove a high ferritin is ferroportin disease.',
              [ 'slc40a1Mayr', 'slc40a1Uguen' ]
            ]
          ]
        },
        {
          title: 'Treat ferroportin disease gently',
          decision: 'Macrophage iron leaves slowly, so standard phlebotomy causes anemia before ferritin falls; decide with an iron-disorders specialist.',
          actions: [
            [
              'Confirmed iron overload',
              'Decide with an iron-disorders specialist whether to treat. In the EASL registry, regular phlebotomy was not associated with a difference in life expectancy (observational); stopping long-term phlebotomy was followed by fibrosis progression in one pedigree. If treating, monthly or bimonthly sessions for 1–2 years, then every 4–6 months for life.',
              [ 'slc40a1Registry', 'slc40a1Pietrangelo' ]
            ],
            [
              'During phlebotomy',
              'Check hemoglobin before each session and follow transferrin saturation, not only ferritin. Keep hemoglobin at or above the lower limit of normal; space or stop sessions if saturation falls or anemia appears, even with high ferritin.',
              [ 'slc40a1Pietrangelo', 'ironReferral' ]
            ],
            [
              'Target',
              'Ferritin about 100–200 µg/L, not the 50 µg/L hemochromatosis target.',
              [ 'slc40a1Pietrangelo' ]
            ],
            [
              'Phlebotomy not tolerated',
              'Refer to hematology; chelation may suit selected cases, with little published experience.',
              [ 'slc40a1Pietrangelo', 'slc40a1Easl' ]
            ]
          ]
        },
        {
          title: 'Treat gain-of-function disease as hemochromatosis',
          decision: 'It loads the liver and responds to phlebotomy on the HFE schedule.',
          actions: [
            [
              'Iron overload confirmed',
              'Remove 400–500 mL weekly, or every 2 weeks for tolerance. Check hemoglobin before each session: reduce frequency below 12 g/dL, pause below 11 g/dL.',
              [ 'slc40a1Easl', 'slc40a1Pietrangelo', 'ironReferral' ]
            ],
            [
              'During induction',
              'Ferritin every 4 sessions until below 200 µg/L, then every 1–2 sessions. Stop induction at about 50 µg/L, not lower.',
              [ 'slc40a1Easl' ]
            ],
            [
              'At diagnosis',
              'Assess for diabetes (HbA1c, %), joint disease and osteoporosis (bone density), and reproductive or sexual dysfunction.',
              [ 'slc40a1Easl' ]
            ],
            [
              'Severe iron overload',
              'ECG and echocardiogram for arrhythmia and cardiac dysfunction; cardiac MRI iron quantification if there are signs or symptoms of heart disease, without delaying phlebotomy.',
              [ 'slc40a1Easl' ]
            ],
            [
              'Maintenance',
              'Keep ferritin at 50–100 µg/L; check ferritin and transferrin saturation every 6 months for life.',
              [ 'slc40a1Easl' ]
            ],
            [
              'All patients',
              'No iron or vitamin C supplements, low alcohol, and no raw or undercooked seafood. Diet does not replace phlebotomy.',
              [ 'slc40a1Easl' ]
            ],
            [
              'Phlebotomy not tolerated, anemia, or heart failure',
              'Refer to hematology for erythrocytapheresis or chelation.',
              [ 'slc40a1Easl' ]
            ]
          ]
        },
        {
          title: 'Stage the liver',
          decision: 'Fibrosis stage decides liver cancer surveillance, which hepatology owns.',
          actions: [
            [
              'At diagnosis',
              'Transient elastography; 6.4 kPa or less rules out advanced fibrosis.',
              [ 'slc40a1Easl' ]
            ],
            [
              'Ferroportin disease with ferritin above 1000 µg/L',
              'Expert extrapolation, not a guideline rule: in ferroportin disease, fibrosis did not track ferritin. Refer if liver stiffness is above 6.4 kPa or liver tests are abnormal.',
              [ 'slc40a1Mayr', 'slc40a1Pietrangelo' ]
            ],
            [
              'Raised ALT or AST, hepatomegaly, liver stiffness above 6.4 kPa, or gain-of-function disease with ferritin above 1000 µg/L',
              'Refer to hepatology for fibrosis staging and exclusion of cirrhosis.',
              [ 'ironReferral', 'slc40a1Easl', 'slc40a1Registry' ]
            ],
            [
              'Advanced fibrosis (F3) or cirrhosis',
              'Hepatology arranges liver ultrasound every 6 months, with or without alpha-fetoprotein, continuing after iron depletion (EASL 2022: strong for cirrhosis, weak for F3). If fibrosis regresses to F2 or less after treatment, surveillance continues at an interval hepatology sets.',
              [ 'slc40a1Easl', 'ironReferral' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Each first-degree relative has a 50% chance of carrying the variant.',
          actions: [
            [
              'First-degree relatives',
              'Offer targeted testing with transferrin saturation and ferritin to adult parents, siblings, and children.',
              [ 'slc40a1Easl', 'slc40a1Pietrangelo', 'slc40a1Bioiron' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'If an iron centre already follows the patient, confirm their phenotype, ferritin target, and liver stage, and keep one plan.',
  details: [
    {
      title: 'Severity',
      text: 'Ferroportin disease is usually milder than HFE hemochromatosis. BSH: no significant organ damage; the meta-analysis and registry: fibrosis in a minority, mostly with high saturation, older age, or another liver condition. Gain-of-function disease has more complications.',
      sources: [ 'slc40a1Pietrangelo', 'ironReferral', 'slc40a1Mayr', 'slc40a1Registry', 'slc40a1Uguen' ]
    },
    {
      title: 'Telling the two disorders apart',
      text: 'Ferroportin disease: iron in spleen, liver, and bone marrow macrophages; on MRI, spleen, spine, and liver. Gain-of-function disease: liver-only parenchymal iron with spared macrophages and low or normal spleen iron, like HFE disease.',
      sources: [ 'slc40a1Pietrangelo', 'slc40a1Easl', 'slc40a1Uguen' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for hemochromatosis type 4 (autosomal dominant), as a single entity (2026). BIOIRON (2022) keeps gain-of-function disease within hemochromatosis, excludes ferroportin disease, and drops the 4A and 4B labels. p.Val162del is the variant most consistently linked to iron overload.',
      sources: [ 'slc40a1Clingen', 'slc40a1Bioiron', 'slc40a1Uguen' ]
    },
    {
      title: 'Frequency',
      text: 'Among the commonest causes of genetic hyperferritinemia in all ancestries; predicted carrier rate about 1 in 1373 across both disorders, an estimate driven by two variants common in African populations (p.Asp270Val and p.Arg371Trp) whose link to iron overload is uncertain.',
      sources: [ 'slc40a1Pietrangelo' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No separate pathway is established; published series describe heterozygous patients. Manage two SLC40A1 variants with an iron-disorders specialist, using this plan as a starting point.',
    sources: [ 'slc40a1Clingen', 'slc40a1Uguen' ]
  },
  notes: [
    'Table figures are shares of patients who came to medical attention and were published or registered. They are not penetrance, not risk by a given age, and not remaining risk at the patient’s current age. An unestablished figure does not mean zero risk.',
    'No dedicated guideline covers ferroportin disease. EASL 2022 names it as a differential diagnosis and supports spleen MRI; its management here follows the Pietrangelo review (2017), which is expert opinion, and the EASL registry (2026). Gain-of-function disease follows the EASL 2022 hemochromatosis schedule, and the hepatology referral threshold follows BSH 2018. BSH aims for ferritin of 20–30 µg/L during induction in hemochromatosis; the 100–200 µg/L ferroportin disease target comes from one review and has not been tested in trials.',
    'Read secondhand or in part: the EASL registry paper (2026) and the dual-function study (2024) were read as abstracts. Mayr et al. (2010), Uguen et al. (2023), Pietrangelo (2017), and BIOIRON (2022) were read in full text as served by PMC, which truncated the end of the three longer articles; the 2011 corrigendum to Mayr et al. (PMC5637307) corrects only a missing reference and Tables 3–4 per clinical QA, so the 13% versus 11% fibrosis discrepancy stands. The EASL guideline was read in full and BSH 2018 as the published PDF.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'slc40a1Easl', 'slc40a1Pietrangelo', 'slc40a1Registry', 'slc40a1Mayr', 'ironReferral' ],
  sources: {
    slc40a1Easl: {
      title: 'EASL Clinical Practice Guidelines on haemochromatosis',
      label: 'EASL · Haemochromatosis 2022',
      url: 'https://easl.eu/wp-content/uploads/2022/06/PIIS01688278220021121.pdf',
      type: 'European clinical practice guideline',
      note: 'J Hepatol 2022;77:479–502. Ferroportin disease (heterozygous loss of function) as a differential diagnosis with increased spleen iron; gain-of-function SLC40A1 disease as hemochromatosis; MRI iron quantification; phlebotomy targets of 50 µg/L (induction) and 50–100 µg/L (maintenance); fibrosis staging and liver cancer surveillance; testing of adult first-degree relatives with rare variants; pregnancy.'
    },
    slc40a1Pietrangelo: {
      title: 'Ferroportin disease: pathogenesis, diagnosis and treatment',
      label: 'Pietrangelo · Haematologica 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5709096/',
      type: 'Narrative review',
      note: 'Ferroportin disease phenotype and MRI pattern; gain-of-function disease responds well to phlebotomy; for ferroportin disease, gentler phlebotomy to ferritin 100–200 µg/L with close transferrin saturation and hemoglobin monitoring, maintenance every 4–6 months, chelation in selected cases; 50% risk to first-degree relatives.'
    },
    slc40a1Registry: {
      title: 'Characterization of ferroportin disease and SLC40A1-related hemochromatosis: results from the EASL non-HFE registry',
      label: 'Troppmair et al. · J Hepatol 2026',
      url: 'https://doi.org/10.1016/j.jhep.2025.10.016',
      type: 'Registry and systematic review',
      note: '95 registry and 363 literature patients: 65.5% ferroportin disease phenotype; higher fibrosis risk with transferrin saturation above 45%; life expectancy similar to matched HFE patients and not associated with phlebotomy. Read as abstract.'
    },
    slc40a1Mayr: {
      title: 'Ferroportin disease: a systematic meta-analysis of clinical and molecular findings',
      label: 'Mayr et al. · J Hepatol 2010',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2956830/',
      type: 'Meta-analysis of case reports',
      note: '176 published patients: biochemical penetrance, liver iron, fibrosis, cirrhosis, coexisting conditions, and variants associated with each phenotype; a variant alone does not confirm ferroportin disease.'
    },
    slc40a1Uguen: {
      title: 'The spectra of disease-causing mutations in the ferroportin 1 (SLC40A1) encoding gene and related iron overload phenotypes (hemochromatosis type 4 and ferroportin disease)',
      label: 'Uguen et al. · Hum Mutat 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11919020/',
      type: 'Variant database review',
      note: 'Transferrin saturation and liver iron pattern by functional class, recurrent pathogenic variants (p.Val162del, p.Gly80Ser, p.Arg178Gln), incomplete penetrance, and the caution that most mildly raised ferritin is not iron overload.'
    },
    slc40a1DualFunction: {
      title: 'The dual loss and gain of function of the FPN1 iron exporter results in the ferroportin disease phenotype',
      label: 'Uguen et al. · HGG Adv 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11343060/',
      type: 'Functional and family study',
      note: 'Three variants with both reduced iron export and reduced hepcidin sensitivity produced the ferroportin disease phenotype in 12 people, so functional class is not always binary. Read as abstract.'
    },
    slc40a1Bioiron: {
      title: 'Hemochromatosis classification: update and recommendations by the BIOIRON Society',
      label: 'Girelli et al. · Blood 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11022970/',
      type: 'International consensus',
      note: 'Gain-of-function SLC40A1 disease classed as non-HFE hemochromatosis; ferroportin disease excluded from hemochromatosis, with possibly low tolerance of phlebotomy; dominant inheritance and cascade testing of first-degree relatives.'
    },
    slc40a1Clingen: {
      title: 'ClinGen gene-disease validity: SLC40A1 and hemochromatosis type 4',
      label: 'ClinGen · Definitive AD 2026',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_fc046a6d-4102-413c-bed4-5b876a484586-2026-06-26T190000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, General Inborn Errors of Metabolism Gene Curation Expert Panel, June 26, 2026.'
    }
  }
};
