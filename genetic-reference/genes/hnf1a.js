// HNF1A, one affected copy (HNF1A-MODY, formerly MODY3). Physician task ownership is a proposed workflow, not adopted referral policy.
// Penetrance depends on how the carrier was found: near-complete in referred families, about a third to a half by age 40 years in unselected cohorts.
export default {
  symbol: 'HNF1A',
  meta: {
    full: 'HNF1 homeobox A',
    sub: 'Monogenic diabetes (MODY)',
    tags: 'MODY MODY3 HNF1A-MODY maturity-onset diabetes of the young monogenic diabetes sulfonylurea gliclazide glycosuria renal glucose threshold hsCRP C-reactive protein liver adenoma hepatocellular adenomatosis statin pregnancy'
  },
  genotype: 'Heterozygous',
  summary: 'HNF1A-MODY is diabetes from a progressive insulin-secretion defect, usually starting in adolescence or early adulthood in referred families but far less often in carriers without a family history. It is unusually sensitive to low-dose sulfonylurea.',
  table: {
    caption: 'Diabetes and liver risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'referred', label: 'Referred families (%)' }, { key: 'unsel', label: 'Unselected carriers (%)' } ],
    rows: [
      {
        id: 'diabetes-40',
        name: 'Diabetes by age 40 years',
        women: { referred: '86–98%', unsel: '32–49%' },
        men: { referred: '86–98%', unsel: '32–49%' }
      },
      {
        id: 'diabetes-55',
        name: 'Diabetes by age 55 years',
        women: { referred: '96%', unsel: 'Not established' },
        men: { referred: '96%', unsel: 'Not established' }
      },
      {
        id: 'adenoma',
        name: 'Liver adenomatosis found on screening',
        women: { referred: '6.5%', unsel: 'Not established' },
        men: { referred: '6.5%', unsel: 'Not established' }
      },
      {
        id: 'cv-death',
        name: 'Cardiovascular death',
        women: { referred: 'Not established (raised: HR 2.3)', unsel: 'Not established' },
        men: { referred: 'Not established (raised: HR 2.3)', unsel: 'Not established' }
      }
    ],
    note: 'Referred: found through diabetes in themselves or a relative. Unselected: population cohorts (36 carriers). All rows pool both sexes; no sex-specific estimate is published.'
  },
  riskDetails: {
    notes: [
      'Unselected estimates rest on 14 carriers in Geisinger (US) and 22 in UK Biobank, with wide CIs; healthier UK Biobank volunteers may lower its figure. Hazard ratios were raised in every setting (4–16 against non-carriers), while absolute risk differed widely, in line with each cohort’s background diabetes rate.'
    ],
    sections: [
      {
        title: 'Diabetes by age 40 years',
        rows: [
          {
            label: 'Referred families',
            text: '98% (95% CI 97–99%) of 661 probands and 86% (83–89%) of 622 carrier relatives; HR 11 (95% CI 8–15) against non-carrier relatives. Onset usually in adolescence or early adulthood, generally before age 35 years.'
          },
          {
            label: 'Unselected carriers',
            text: '49% (95% CI 25–78%) of 14 carriers in Geisinger and 32% (17–55%) of 22 carriers in UK Biobank. Overall cohort diabetes prevalence (all ages, not by age 40 years) was 24% and 6%; HR against non-carriers 4 (2–8) and 16 (9–28).'
          },
          {
            label: 'Variant effects',
            text: 'Missense variants in exons 1–6 are diagnosed about 8–12 years earlier than those in exons 8–10. In utero exposure to maternal diabetes brings onset about 12 years earlier.'
          }
        ],
        sources: [ 'hnf1aMirshahi', 'hnf1aIspad', 'hnf1aClingenAc' ]
      },
      {
        title: 'Diabetes by age 55 years',
        rows: [
          { label: 'Referred families', text: 'About 96%; about 63% by age 25 years and 79% by age 35 years.' },
          { label: 'Unselected carriers', text: 'Not established beyond age 40 years.' }
        ],
        sources: [ 'hnf1aIspad', 'hnf1aClingenAc' ]
      },
      {
        title: 'Liver adenomatosis found on screening',
        rows: [
          {
            label: 'Referred families',
            text: '9 of 137 HNF1A-MODY patients (6.5%) from 74 French families on screening ultrasound, confirmed by CT, MRI, or histology. Across the series, 25% presented with intra-abdominal or intratumoral bleeding, 37.5% had surgery first, and 30% progressed. Liver tests were near normal, so blood tests do not detect it. A proportion found at one screening, not a lifetime risk.'
          },
          { label: 'Unselected carriers', text: 'Not established.' }
        ],
        sources: [ 'hnf1aHaddouche', 'hnf1aEasl' ]
      },
      {
        title: 'Cardiovascular death',
        rows: [
          {
            label: 'Referred families',
            text: '39 British families (153 carriers, 241 non-carrier relatives): cardiovascular death HR 2.3 (95% CI 1.3–4.2) and all-cause HR 1.9 (1.2–2.9), adjusted for sex and smoking. ClinGen reports a cardiovascular death HR of 2.6 (1.5–4.4) without stating the model. Cardiovascular disease caused 66% of carrier deaths versus 43% in relatives. No absolute risk; statin use not recorded.'
          },
          { label: 'Unselected carriers', text: 'Not established.' }
        ],
        sources: [ 'hnf1aSteele', 'hnf1aClingenAc' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Screen glucose here; refer diabetes to monogenic specialists, adenomas to hepatology.',
      summary: 'When diabetes appears, start a low-dose sulfonylurea through a specialist.',
      steps: [
        {
          title: 'Check glycemia now and yearly',
          decision: 'Post-meal glucose and glycosuria rise before fasting glucose.',
          actions: [
            [
              'At result',
              'Check HbA1c and fasting plasma glucose. Diabetes: HbA1c 6.5% (48 mmol/mol) or higher, or fasting glucose 126 mg/dL (7.0 mmol/L) or higher, confirmed on repeat. Prediabetes: HbA1c 5.7–6.4% or fasting glucose 100–125 mg/dL.',
              [ 'hnf1aAda', 'hnf1aClingenAc' ]
            ],
            [
              'Normal fasting glucose with high-normal HbA1c, or symptoms',
              'Order a 75 g oral glucose tolerance test; a 2-hour glucose more than 90 mg/dL (5 mmol/L) above fasting is typical of early HNF1A diabetes.',
              [ 'hnf1aAda', 'hnf1aIspad' ]
            ],
            [
              'Glycosuria with normal blood glucose',
              'Expected from the low renal threshold; it can precede hyperglycemia. Diagnose and monitor with blood, not urine.',
              [ 'hnf1aIspad', 'hnf1aAda' ]
            ],
            [
              'No diabetes',
              'Repeat yearly. Without a family history penetrance is lower and intensive monitoring is questioned; yearly HbA1c remains a low-burden default.',
              [ 'hnf1aClingenAc', 'hnf1aMirshahi' ]
            ],
            [
              'hsCRP measured',
              'It runs low in HNF1A diabetes (median 0.3 mg/L against 1.40 mg/L in type 2); do not count it as cardiovascular reassurance.',
              [ 'hnf1aMcdonald' ]
            ]
          ]
        },
        {
          title: 'Start low-dose sulfonylurea via specialist',
          decision: 'Refer at diagnosis, even with an existing type 1 or type 2 label.',
          actions: [
            [
              'Diabetes present',
              'Refer to a monogenic diabetes specialist or clinical genetics unit for treatment and counseling (ADA Grade E).',
              [ 'hnf1aAda', 'hnf1aClingenAc' ]
            ],
            [
              'First-line drug',
              'Low-dose sulfonylurea, about one quarter of the usual adult starting dose; gliclazide 20–40 mg/day has served as maintenance for decades. In a crossover trial gliclazide lowered fasting glucose 5.2-fold more than metformin (4.7 against 0.9 mmol/L).',
              [ 'hnf1aIspad', 'hnf1aAda', 'hnf1aPearson' ]
            ],
            [
              'Early mild hyperglycemia',
              'Diet alone may suffice at first, but high-carbohydrate meals cause marked post-meal rises; most need medication as control worsens.',
              [ 'hnf1aIspad' ]
            ],
            [
              'Already on insulin',
              'The specialist trials a sulfonylurea and withdraws insulin under supervision. In one Irish MODY clinic, 80% of sulfonylurea-treated patients remained insulin-independent at 84 months, with HbA1c falling from 6.6% to 5.9% on sulfonylurea alone; this is not a switch-success rate.',
              [ 'hnf1aBacon', 'hnf1aIspad' ]
            ],
            [
              'Hypoglycemia on sulfonylurea',
              'Lower the dose, or switch to a slow-release sulfonylurea or a mealtime meglitinide.',
              [ 'hnf1aIspad', 'hnf1aClingenAc' ]
            ],
            [
              'Control declines, often with weight gain',
              'Add a GLP-1 receptor agonist or insulin.',
              [ 'hnf1aClingenAc', 'hnf1aIspad' ]
            ]
          ]
        },
        {
          title: 'Prevent complications, plan pregnancy',
          decision: 'Do not discount risk for the favorable lipid profile.',
          actions: [
            [
              'Diabetes present, by age 40 years',
              'Start a statin regardless of lipid levels; carriers have excess cardiovascular death.',
              [ 'hnf1aClingenAc', 'hnf1aSteele' ]
            ],
            [
              'Diabetes present',
              'Screen for retinopathy, nephropathy, and neuropathy on the usual schedule; complications track glycemic control.',
              [ 'hnf1aIspad', 'hnf1aClingenAc' ]
            ],
            [
              'Planning pregnancy on a sulfonylurea',
              'Glibenclamide crosses the placenta. With the specialist, switch to insulin before conception, or continue glibenclamide through the first trimester and switch in the second. Arrange obstetric diabetes care.',
              [ 'hnf1aShepherd', 'hnf1aClingenAc' ]
            ]
          ]
        },
        {
          title: 'Image the liver, test relatives',
          decision: 'Adenomas cause no symptoms or abnormal liver tests until they bleed.',
          actions: [
            [
              'Once, at diagnosis',
              'Consider a baseline liver ultrasound; systematic family screening has been advised. No guideline or repeat interval is established.',
              [ 'hnf1aHaddouche' ]
            ],
            [
              'Adenoma found',
              'Refer to hepatology or a benign liver tumour team for contrast MRI. EASL: stop estrogen-containing contraception, control weight, repeat MRI at 6 months, and resect lesions 5 cm or larger or growing.',
              [ 'hnf1aEasl' ]
            ],
            [
              'Known adenoma with sudden abdominal pain or falling hemoglobin',
              'Send for emergency assessment of hemorrhage.',
              [ 'hnf1aHaddouche', 'hnf1aEasl' ]
            ],
            [
              'Relatives',
              'Each first-degree relative has a 50% chance. Offer targeted testing with counseling, especially to those labeled type 1 or type 2, whose treatment may change.',
              [ 'hnf1aIspad', 'hnf1aAda' ]
            ],
            [ 'Carrier children', 'Yearly glucose screening from age 10 years.', [ 'hnf1aClingenAc' ] ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Screen glucose here; refer diabetes to monogenic specialists, adenomas to hepatology.',
      summary: 'When diabetes appears, start a low-dose sulfonylurea through a specialist.',
      steps: [
        {
          title: 'Check glycemia now and yearly',
          decision: 'Post-meal glucose and glycosuria rise before fasting glucose.',
          actions: [
            [
              'At result',
              'Check HbA1c and fasting plasma glucose. Diabetes: HbA1c 6.5% (48 mmol/mol) or higher, or fasting glucose 126 mg/dL (7.0 mmol/L) or higher, confirmed on repeat. Prediabetes: HbA1c 5.7–6.4% or fasting glucose 100–125 mg/dL.',
              [ 'hnf1aAda', 'hnf1aClingenAc' ]
            ],
            [
              'Normal fasting glucose with high-normal HbA1c, or symptoms',
              'Order a 75 g oral glucose tolerance test; a 2-hour glucose more than 90 mg/dL (5 mmol/L) above fasting is typical of early HNF1A diabetes.',
              [ 'hnf1aAda', 'hnf1aIspad' ]
            ],
            [
              'Glycosuria with normal blood glucose',
              'Expected from the low renal threshold; it can precede hyperglycemia. Diagnose and monitor with blood, not urine.',
              [ 'hnf1aIspad', 'hnf1aAda' ]
            ],
            [
              'No diabetes',
              'Repeat yearly. Without a family history penetrance is lower and intensive monitoring is questioned; yearly HbA1c remains a low-burden default.',
              [ 'hnf1aClingenAc', 'hnf1aMirshahi' ]
            ],
            [
              'hsCRP measured',
              'It runs low in HNF1A diabetes (median 0.3 mg/L against 1.40 mg/L in type 2); do not count it as cardiovascular reassurance.',
              [ 'hnf1aMcdonald' ]
            ]
          ]
        },
        {
          title: 'Start low-dose sulfonylurea via specialist',
          decision: 'Refer at diagnosis, even with an existing type 1 or type 2 label.',
          actions: [
            [
              'Diabetes present',
              'Refer to a monogenic diabetes specialist or clinical genetics unit for treatment and counseling (ADA Grade E).',
              [ 'hnf1aAda', 'hnf1aClingenAc' ]
            ],
            [
              'First-line drug',
              'Low-dose sulfonylurea, about one quarter of the usual adult starting dose; gliclazide 20–40 mg/day has served as maintenance for decades. In a crossover trial gliclazide lowered fasting glucose 5.2-fold more than metformin (4.7 against 0.9 mmol/L).',
              [ 'hnf1aIspad', 'hnf1aAda', 'hnf1aPearson' ]
            ],
            [
              'Early mild hyperglycemia',
              'Diet alone may suffice at first, but high-carbohydrate meals cause marked post-meal rises; most need medication as control worsens.',
              [ 'hnf1aIspad' ]
            ],
            [
              'Already on insulin',
              'The specialist trials a sulfonylurea and withdraws insulin under supervision. In one Irish MODY clinic, 80% of sulfonylurea-treated patients remained insulin-independent at 84 months, with HbA1c falling from 6.6% to 5.9% on sulfonylurea alone; this is not a switch-success rate.',
              [ 'hnf1aBacon', 'hnf1aIspad' ]
            ],
            [
              'Hypoglycemia on sulfonylurea',
              'Lower the dose, or switch to a slow-release sulfonylurea or a mealtime meglitinide.',
              [ 'hnf1aIspad', 'hnf1aClingenAc' ]
            ],
            [
              'Control declines, often with weight gain',
              'Add a GLP-1 receptor agonist or insulin.',
              [ 'hnf1aClingenAc', 'hnf1aIspad' ]
            ]
          ]
        },
        {
          title: 'Prevent complications',
          decision: 'Do not discount risk for the favorable lipid profile.',
          actions: [
            [
              'Diabetes present, by age 40 years',
              'Start a statin regardless of lipid levels; carriers have excess cardiovascular death.',
              [ 'hnf1aClingenAc', 'hnf1aSteele' ]
            ],
            [
              'Diabetes present',
              'Screen for retinopathy, nephropathy, and neuropathy on the usual schedule; complications track glycemic control.',
              [ 'hnf1aIspad', 'hnf1aClingenAc' ]
            ]
          ]
        },
        {
          title: 'Image the liver, test relatives',
          decision: 'Adenomas cause no symptoms or abnormal liver tests until they bleed.',
          actions: [
            [
              'Once, at diagnosis',
              'Consider a baseline liver ultrasound; systematic family screening has been advised. No guideline or repeat interval is established.',
              [ 'hnf1aHaddouche' ]
            ],
            [
              'Adenoma found',
              'Refer to hepatology or a benign liver tumour team for contrast MRI. EASL: resect regardless of size.',
              [ 'hnf1aEasl' ]
            ],
            [
              'Known adenoma with sudden abdominal pain or falling hemoglobin',
              'Send for emergency assessment of hemorrhage.',
              [ 'hnf1aHaddouche', 'hnf1aEasl' ]
            ],
            [
              'Relatives',
              'Each first-degree relative has a 50% chance. Offer targeted testing with counseling, especially to those labeled type 1 or type 2, whose treatment may change.',
              [ 'hnf1aIspad', 'hnf1aAda' ]
            ],
            [ 'Carrier children', 'Yearly glucose screening from age 10 years.', [ 'hnf1aClingenAc' ] ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No HNF1A-specific cardiovascular or microvascular screening beyond standard diabetes care.',
    sources: [ 'hnf1aClingenAc' ]
  },
  otherGuidance: null,
  closingNote: 'If a diabetes team treats the patient, confirm the genetic diagnosis is recorded and treatment reflects sulfonylurea sensitivity.',
  details: [
    {
      title: 'Severity',
      text: 'Often misclassified as type 1 or type 2 diabetes and treated with insulin. Carriers die of cardiovascular disease more often and younger than unaffected relatives.',
      sources: [ 'hnf1aIspad', 'hnf1aClingenAc', 'hnf1aSteele' ]
    },
    {
      title: 'What treatment changes',
      text: 'The beta-cell defect lies upstream of the sulfonylurea receptor. In a dedicated clinic most patients kept good control on sulfonylurea alone for years; retinopathy was less common than in matched type 1 diabetes (13.6% against 50%).',
      sources: [ 'hnf1aPearson', 'hnf1aBacon' ]
    },
    {
      title: 'Liver adenomas',
      text: 'HNF1A-inactivated adenomas are 30–40% of hepatocellular adenomas, usually from two somatic HNF1A hits; germline variants occur in adenomatosis with MODY. Typically steatotic on MRI. No progression in 14 pregnancies.',
      sources: [ 'hnf1aEasl', 'hnf1aHaddouche' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive, autosomal dominant (October 2018); adult actionability Strong. Common low-effect HNF1A variants that modestly raise type 2 diabetes risk are not reported.',
      sources: [ 'hnf1aClingen', 'hnf1aClingenAc' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No condition from two inherited HNF1A variants is established; HNF1A-MODY is curated as autosomal dominant only. Manage as for one copy with a monogenic diabetes centre.',
    sources: [ 'hnf1aClingen' ]
  },
  notes: [
    'Guidance follows ISPAD 2022 (Greeley et al.) for features and treatment, the ADA Standards of Care 2023 Section 2 for diagnostic thresholds and the monogenic diabetes recommendations, and the ClinGen adult actionability summary for MODY1 and MODY3 (version 2.0.2, literature to December 2022) for surveillance from age 10 years and a statin by age 40 years. ISPAD and ADA were read in part (the HNF1A and HNF1B sections, recommendations 2.23–2.25, and the diagnostic tables).',
    'Read secondhand: the GeneReviews MODY overview (Naylor et al.) through the ClinGen summary, because NCBI Bookshelf showed a bot check and the Europe PMC copy did not load. The 63%, 79%, and 96% penetrance figures were read through ISPAD and ClinGen. Pearson 2003, Steele 2010, Bacon 2016, McDonald 2011, Haddouche 2020, and Shepherd 2017 were read as abstracts. The EASL benign liver tumour guideline was read in full for the adenoma section.',
    'Liver ultrasound for carriers rests on one screening series and its authors’ advice, not a guideline. Penetrance in unselected carriers rests on 36 people. No sex-specific risk is published. Figures are cumulative, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'hnf1aIspad', 'hnf1aAda', 'hnf1aClingenAc', 'hnf1aGeneReviews', 'hnf1aMirshahi', 'hnf1aEasl' ],
  sources: {
    hnf1aIspad: {
      title: 'ISPAD Clinical Practice Consensus Guidelines 2022: The diagnosis and management of monogenic diabetes in children and adolescents',
      label: 'ISPAD · Monogenic diabetes 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10107883/',
      type: 'International consensus guideline',
      note: 'Greeley et al., Pediatr Diabetes 2022;23:1188–1211. HNF1A: onset in adolescence or early adulthood, low renal threshold glycosuria, 2-hour OGTT rise above 5 mmol/L, penetrance about 63% by 25, 79% by 35, and 96% by 55 years, earlier onset with exon 1–6 variants and maternal diabetes in utero; sulfonylurea at one quarter of the adult starting dose, gliclazide 20–40 mg/day, meglitinide or slow-release sulfonylurea for hypoglycemia, GLP-1 receptor agonist trial; cascade testing. Read in part.'
    },
    hnf1aAda: {
      title: '2. Classification and Diagnosis of Diabetes: Standards of Care in Diabetes 2023',
      label: 'ADA · Standards of Care 2023, Section 2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9810477/',
      type: 'US professional guideline',
      note: 'Diabetes Care 2023;46(Suppl 1):S19–S40. Diagnostic thresholds for diabetes and prediabetes; MODY testing (2.24, Grade A) and specialist consultation (2.25, Grade E); HNF1A features (low renal threshold, 2-hour rise above 90 mg/dL) and low-dose sulfonylurea as first line; genetic counseling and identification of affected relatives.'
    },
    hnf1aClingenAc: {
      title: 'Maturity-onset diabetes of the young type 1 and type 3: adult actionability summary report',
      label: 'ClinGen · Actionability AC075',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC075',
      type: 'Curation database',
      note: 'Version 2.0.2, literature to December 2022; HNF1A Strong actionability (10ND). Penetrance by setting (Mirshahi 2022), liver adenomatosis 6.5%, cardiovascular death, specialist referral, low-dose sulfonylurea with meglitinide or GLP-1 receptor agonist add-on, statin by age 40 years, annual screening from age 10 years, sulfonylurea placental transfer.'
    },
    hnf1aClingen: {
      title: 'HNF1A gene-disease validity and actionability',
      label: 'ClinGen · HNF1A',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:11621',
      type: 'Curation database',
      note: 'Monogenic diabetes, autosomal dominant: Definitive (Monogenic Diabetes GCEP, October 5, 2018). Adult and pediatric actionability Strong.'
    },
    hnf1aGeneReviews: {
      title: 'Maturity-Onset Diabetes of the Young Overview',
      label: 'GeneReviews · MODY overview',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK500456/',
      type: 'Clinical reference',
      note: 'Naylor R, Knight Johnson A, del Gaudio D. Source of the surveillance and statin recommendations summarized by ClinGen. Not read directly: NCBI Bookshelf showed a bot check.'
    },
    hnf1aMirshahi: {
      title: 'Reduced penetrance of MODY-associated HNF1A/HNF4A variants but not GCK variants in clinically unselected cohorts',
      label: 'Mirshahi et al. · AJHG 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9674944/',
      type: 'Multi-cohort penetrance study',
      note: 'Diabetes by age 40 years in HNF1A carriers: probands 98% (97–99%), relatives 86% (83–89%), Geisinger 49% (25–78%, n = 14), UK Biobank 32% (17–55%, n = 22); hazard ratios 11, 4, and 16. Read in full.'
    },
    hnf1aPearson: {
      title: 'Genetic cause of hyperglycaemia and response to treatment in diabetes',
      label: 'Pearson et al. · Lancet 2003',
      url: 'https://doi.org/10.1016/S0140-6736(03)14571-0',
      type: 'Randomised crossover trial',
      note: 'Abstract read. 36 patients; HNF1A diabetes had a 5.2-fold greater fall in fasting glucose with gliclazide than metformin (4.7 against 0.9 mmol/L) and a 3.9-fold greater response than type 2 diabetes.'
    },
    hnf1aBacon: {
      title: 'Successful maintenance on sulphonylurea therapy and low diabetes complication rates in a HNF1A-MODY cohort',
      label: 'Bacon et al. · Diabet Med 2016',
      url: 'https://doi.org/10.1111/dme.12992',
      type: 'Clinic cohort study',
      note: 'Abstract read. One Irish clinic, 60 patients; 80% of sulfonylurea-treated patients insulin-independent at 84 months; HbA1c 6.6% to 5.9%; retinopathy 13.6% against 50% in matched type 1 diabetes.'
    },
    hnf1aMcdonald: {
      title: 'High-sensitivity CRP discriminates HNF1A-MODY from other subtypes of diabetes',
      label: 'McDonald et al. · Diabetes Care 2011',
      url: 'https://doi.org/10.2337/dc11-0323',
      type: 'Case-comparison study',
      note: 'Abstract read. 750 patients; hsCRP median 0.3 mg/L in HNF1A-MODY against 1.40 mg/L in type 2 diabetes; below 0.75 mg/L gave 79% sensitivity and 70% specificity.'
    },
    hnf1aSteele: {
      title: 'Increased all-cause and cardiovascular mortality in monogenic diabetes as a result of mutations in the HNF1A gene',
      label: 'Steele et al. · Diabet Med 2010',
      url: 'https://doi.org/10.1111/j.1464-5491.2009.02913.x',
      type: 'Family cohort study',
      note: 'Abstract read. 153 carriers and 241 relatives in 39 families; cardiovascular death HR 2.3 (1.3–4.2), all-cause HR 1.9 (1.2–2.9); authors advise early statin therapy despite favorable lipids.'
    },
    hnf1aHaddouche: {
      title: 'Liver adenomatosis in patients with hepatocyte nuclear factor-1 alpha maturity onset diabetes of the young (HNF1A-MODY): clinical, radiological and pathological characteristics in a French series',
      label: 'Haddouche et al. · J Diabetes 2020',
      url: 'https://doi.org/10.1111/1753-0407.12959',
      type: 'Multicentre screening series',
      note: 'Abstract read. Ultrasound screening of 137 carriers from 74 families found adenomatosis in 9 (6.5%); bleeding at diagnosis in 25%, surgery in 37.5%, progression in 30%; no progression in 14 pregnancies; authors recommend systematic screening.'
    },
    hnf1aEasl: {
      title: 'EASL Clinical Practice Guidelines on the management of benign liver tumours',
      label: 'EASL · Benign liver tumours 2016',
      url: 'https://doi.org/10.1016/j.jhep.2016.04.001',
      type: 'European clinical practice guideline',
      note: 'J Hepatol 2016;65:386–398. HNF1A-inactivated adenomas 30–40% of adenomas, germline variants in adenomatosis with MODY3; MRI subtyping; resection in men regardless of size; in women stop oral contraceptives, weight loss, MRI at 6 months, resect 5 cm or larger or growing; bleeding management. Adenoma section read in full.'
    },
    hnf1aShepherd: {
      title: 'Management of sulfonylurea-treated monogenic diabetes in pregnancy: implications of placental glibenclamide transfer',
      label: 'Shepherd et al. · Diabet Med 2017',
      url: 'https://doi.org/10.1111/dme.13388',
      type: 'Expert review with recommendations',
      note: 'Abstract read. Women with HNF1A-MODY on a sulfonylurea either transfer to insulin before conception or continue glibenclamide in the first trimester and transfer to insulin in the second.'
    }
  }
};
