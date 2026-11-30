
export default {
  symbol: 'PCSK9',
  meta: {
    full: 'proprotein convertase subtilisin/kexin type 9',
    sub: 'Familial hypercholesterolemia',
    tags: 'Lipid Cholesterol LDL Coronary artery disease FH autosomal dominant hypercholesterolemia gain-of-function loss-of-function hypocholesterolemia PCSK9 inhibitor alirocumab evolocumab inclisiran'
  },
  genotype: 'Heterozygous gain-of-function variant',
  summary: 'A gain-of-function PCSK9 variant raises LDL cholesterol from birth and causes early coronary disease, much as LDLR-related FH does. A loss-of-function variant lowers LDL cholesterol, protects against coronary disease, and must never prompt treatment.',
  table: {
    caption: 'Coronary artery disease risk',
    rowHeader: 'Carriers',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'risk', label: 'Untreated coronary event risk (%)' },
      { key: 'series', label: 'Coronary disease in a clinical series (%)' },
      { key: 'odds', label: 'Odds ratio (OR)' }
    ],
    rows: [
      {
        id: 'cad-gof',
        name: 'PCSK9 gain-of-function variant',
        women: { risk: 'Not established', series: '33%', odds: 'Not established' },
        men: { risk: 'Not established', series: '33%', odds: 'Not established' }
      },
      {
        id: 'cad-pooled',
        name: 'Any FH variant (pooled genes)',
        women: { risk: 'Not established', series: 'Not established', odds: '3.8' },
        men: { risk: 'Not established', series: 'Not established', odds: '3.8' }
      },
      {
        id: 'cad-pooled-ldl190',
        name: 'FH variant with LDL-C ≥190 mg/dL (pooled genes)',
        women: { risk: 'Not available', series: 'Not established', odds: '22.3' },
        men: { risk: 'Not available', series: 'Not established', odds: '22.3' }
      }
    ],
    note: 'Gain-of-function variants only; a loss-of-function variant lowers LDL-C and none of these risks apply. Clinical series: carriers with coronary disease at one time point, not a lifetime risk. Pooled rows are mostly LDLR and APOB, with one PCSK9 carrier among 164. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'No PCSK9-specific OR or age-specific untreated risk is published. Pooled ORs include 1 PCSK9 carrier of 164 (LDLR 86%, APOB 13%); both sexes are pooled.'
    ],
    sections: [
      {
        title: 'Coronary artery disease, PCSK9 gain-of-function variant',
        rows: [
          {
            label: 'Women',
            text: '33% of 164 heterozygous carriers (sexes pooled: 83 men, 81 women) of 16 gain-of-function variants had coronary artery disease, mean onset age 49.4 years (SD 13.8); 44% had any cardiovascular disease. Cross-sectional, clinically identified, mostly treated carriers; no CI applies.'
          },
          {
            label: 'Men',
            text: '33% of 164 heterozygous carriers (sexes pooled: 83 men, 81 women) of 16 gain-of-function variants had coronary artery disease, mean onset age 49.4 years (SD 13.8); 44% had any cardiovascular disease. Cross-sectional, clinically identified, mostly treated carriers; no CI applies.'
          },
          {
            label: 'LDL-C',
            text: 'Mean untreated LDL-C higher than in age- and sex-matched LDLR (2,126) or APOB (470) carriers from the Dutch FH registry. Most severe: p.Asp374Tyr and p.Ser127Arg. Comparatively mild: p.Glu32Lys, p.Arg215His, and p.Ser465Leu, with wide variation within a variant. p.Asp374His: very severe phenotype with premature coronary disease in every affected adult (four Portuguese patients).'
          }
        ],
        sources: [ 'pcsk9Hopkins', 'pcsk9Bourbon' ]
      },
      {
        title: 'Coronary artery disease, any FH variant (pooled genes)',
        rows: [
          {
            label: 'Women',
            text: 'OR 3.8 (95% CI 2.6–5.4; sexes pooled) against noncarriers, adjusted for sex, cohort, and ancestry, not LDL-C. One of 164 carriers had a PCSK9 variant.'
          },
          {
            label: 'Men',
            text: 'OR 3.8 (95% CI 2.6–5.4; sexes pooled) against noncarriers, adjusted for sex, cohort, and ancestry, not LDL-C. One of 164 carriers had a PCSK9 variant.'
          }
        ],
        sources: [ 'pcsk9Khera' ]
      },
      {
        title: 'Coronary artery disease, FH variant with LDL-C ≥190 mg/dL (pooled genes)',
        rows: [
          {
            label: 'Women',
            text: 'OR 22.3 (95% CI 10.7–53.2; sexes pooled) against noncarriers with LDL-C below 130 mg/dL; noncarriers with LDL-C ≥190 mg/dL OR 6.0 (95% CI 5.2–6.9). Adjusted for measured LDL-C, carriers OR 4.2 (95% CI 1.9–10.4). Pre-statin clinical FH families, mostly LDLR: about 30% of women had a coronary event by age 60 years.'
          },
          {
            label: 'Men',
            text: 'OR 22.3 (95% CI 10.7–53.2; sexes pooled) against noncarriers with LDL-C below 130 mg/dL; noncarriers with LDL-C ≥190 mg/dL OR 6.0 (95% CI 5.2–6.9). Adjusted for measured LDL-C, carriers OR 4.2 (95% CI 1.9–10.4). Pre-statin clinical FH families, mostly LDLR: about 50% of men had a coronary event by age 50 years.'
          }
        ],
        sources: [ 'pcsk9Khera', 'pcsk9Actionability' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm gain-of-function before treating; treat FH here, refer discordant findings.',
      summary: 'Treat as FH only when the variant is gain-of-function and LDL-C fits.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'PCSK9 variants raise or lower LDL-C depending on their effect.',
          actions: [
            [
              'Gain-of-function missense, such as p.Asp374Tyr, p.Ser127Arg, or p.Phe216Leu',
              'FH-type variant. Confirm the report names FH (autosomal dominant hypercholesterolemia type 3), then check the lipid profile.',
              [ 'pcsk9Bourbon', 'pcsk9Hopkins', 'fh' ]
            ],
            [
              'Truncating or known loss-of-function variant, such as p.Tyr142Ter or p.Cys679Ter',
              'Not FH; it lowers LDL-C and coronary risk. Do not start a statin or any LDL-lowering drug for this result.',
              [ 'pcsk9ClingenSpec', 'pcsk9Cohen', 'pcsk9Bourbon' ]
            ],
            [
              'Missense with no stated effect, or no condition named',
              'Ask the laboratory which condition it was classified for and on what functional evidence. Loss of function is not an FH mechanism, so ClinGen draft criteria exclude the null-variant criterion and rely on functional studies.',
              [ 'pcsk9ClingenSpec', 'pcsk9Bourbon' ]
            ]
          ]
        },
        {
          title: 'Check the lipid profile fits',
          decision: 'A mismatch means review, not treating the genotype.',
          actions: [
            [
              'Before treatment',
              'Obtain an untreated lipid profile, ideally fasting, on two occasions, after excluding secondary causes. If already treated, find the pre-treatment LDL-C.',
              [ 'pcsk9Ias' ]
            ],
            [
              'LDL-C raised',
              'Fits FH: typically above 190 mg/dL (4.9 mmol/L) in adults and 160 mg/dL in children. Treat as FH.',
              [ 'fh', 'pcsk9Hopkins' ]
            ],
            [
              'LDL-C normal with a gain-of-function report',
              'Repeat the profile, confirm the classification with the laboratory, keep in lipid follow-up, and decide treatment with a lipid specialist. Some variants are mild.',
              [ 'pcsk9Hopkins', 'pcsk9ClingenSpec' ]
            ],
            [
              'LDL-C low for age',
              'Fits loss of function, not FH, whatever the report says. Do not start LDL-lowering treatment; refer to clinical genetics.',
              [ 'pcsk9Cohen', 'pcsk9Bourbon' ]
            ],
            [
              'Once in adulthood',
              'Measure lipoprotein(a). ACC/AHA 2026: 50 mg/dL (125 nmol/L) or higher is risk-enhancing and 100 mg/dL (250 nmol/L) or higher roughly doubles risk. ESC/EAS 2019: 180 mg/dL (430 nmol/L) or higher carries lifetime risk similar to heterozygous FH. A high value supports more intensive LDL-C lowering.',
              [ 'pcsk9Acc2026', 'pcsk9AccCentral', 'pcsk9Esc2019' ]
            ],
            [
              'Risk estimation',
              'Do not use PREVENT, Pooled Cohort Equations, or SCORE2; they underestimate FH risk.',
              [ 'pcsk9Acc2026', 'pcsk9Ias' ]
            ]
          ]
        },
        {
          title: 'Treat confirmed FH',
          decision: 'Recheck LDL-C after each change; review at least yearly.',
          actions: [
            [
              'Adults, at diagnosis',
              'Start a maximally tolerated high-intensity statin (atorvastatin or rosuvastatin) for at least 50% LDL-C reduction; check ALT/AST, CK, glucose, and creatinine first. Most carriers need added therapy to reach goal.',
              [ 'pcsk9Actionability', 'pcsk9Ias', 'pcsk9Hopkins' ]
            ],
            [
              'Goal without ASCVD',
              'LDL-C below 70 mg/dL and non-HDL-C below 100 mg/dL (US 2026). ESC/EAS 2019: at least 50% reduction and below 70 mg/dL (1.8 mmol/L) without another major risk factor; with another major risk factor, FH is very high risk and the goal is below 55 mg/dL (1.4 mmol/L). IAS 2023 accepts below 100 mg/dL (2.5 mmol/L) only without ASCVD or another major risk factor; the US goal of below 70 mg/dL applies here.',
              [ 'pcsk9Acc2026', 'pcsk9AccAuthors', 'pcsk9Esc2019', 'pcsk9Ias' ]
            ],
            [
              'Goal with ASCVD',
              'LDL-C below 55 mg/dL (1.4 mmol/L) and non-HDL-C below 85 mg/dL, with at least 50% reduction.',
              [ 'pcsk9Acc2026', 'pcsk9Esc2019' ]
            ],
            [
              'Above goal on a maximally tolerated statin',
              'Add ezetimibe or a PCSK9 antibody (alirocumab or evolocumab), either as initial nonstatin therapy in FH, or both. Bempedoic acid is a further add-on.',
              [ 'pcsk9Ecdp2022', 'pcsk9Acc2026', 'pcsk9Esc2025' ]
            ],
            [
              'Choosing a PCSK9 antibody',
              'Effective in this genotype: alirocumab lowered LDL-C 73% at 8 weeks in 13 gain-of-function carriers on background therapy, and 12 of 13 reached below 70 mg/dL; 58% at week 80.',
              [ 'pcsk9Hopkins', 'pcsk9HopkinsOle' ]
            ],
            [
              'PCSK9 antibody not tolerated or injection not possible',
              'Use inclisiran instead of, not with, a PCSK9 antibody; reasonable when LDL-C stays at 100 mg/dL or higher (US 2026). No gain-of-function-specific inclisiran data.',
              [ 'pcsk9Ecdp2022', 'pcsk9Acc2026' ]
            ],
            [
              'At least yearly',
              'Review lipids, adherence, side effects, symptoms, and family history; reinforce no smoking, low saturated fat, activity, and blood pressure and glucose control.',
              [ 'pcsk9Actionability', 'pcsk9Ias' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Variant type and lipid profile disagree',
              'Refer to clinical genetics or a lipid specialist to review the classification and look for a variant in another FH gene.',
              [ 'pcsk9ClingenSpec', 'pcsk9Bourbon' ]
            ],
            [
              'Above goal despite combination therapy, or side effects prevent treatment',
              'Refer to a lipid specialist, including for lipoprotein apheresis.',
              [ 'fhReferral', 'pcsk9Nla2026', 'pcsk9Ecdp2022' ]
            ],
            [
              'Coronary disease, premature coronary disease in the family, or two or more other risk factors',
              'Refer for specialist assessment as very high risk.',
              [ 'pcsk9Actionability' ]
            ],
            [
              'Untreated LDL-C above 400 mg/dL (10 mmol/L), xanthomas before age 10 years, or both parents affected',
              'Suspect two affected copies and refer to a specialist FH centre.',
              [ 'pcsk9Ias', 'pcsk9Hofh' ]
            ]
          ]
        },
        {
          title: 'Test the family; plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting it; carriers still need LDL-C measured.',
          actions: [
            [
              'Parents, siblings, and adult children',
              'Offer variant testing with genetic counseling and a lipid profile, then extend to second- and third-degree relatives. Without genetic testing, use age- and sex-specific LDL-C thresholds, not the Dutch Lipid Clinic Network score.',
              [ 'pcsk9Ias', 'fh' ]
            ],
            [
              'Children of a carrier',
              'Offer variant testing early and re-offer if declined; otherwise check LDL-C from age 2 years (US 2026) or 5 years (IAS). Refer an affected child to a pediatric lipid specialist. IAS: offer a statin from age 8–10 years when LDL-C stays above 190 mg/dL (4.9 mmol/L), consider it above 160 mg/dL (4.0 mmol/L) with other risk factors, and aim below 135 mg/dL (3.5 mmol/L) or about 50% reduction.',
              [ 'pcsk9Ias', 'pcsk9Acc2026', 'fh' ]
            ],
            [
              'Partner also carries an FH variant',
              'Each child has a 1 in 4 chance of two variants and severe FH. Offer preconception counseling and discuss prenatal or preimplantation testing.',
              [ 'fh', 'pcsk9Ias' ]
            ],
            [
              'Planning pregnancy',
              'Discuss contraception before starting a statin. Stop statins and other systemically absorbed lipid-lowering drugs, including PCSK9 antibodies, ideally 3 months before conception, through pregnancy and breastfeeding; a bile acid sequestrant such as colesevelam can be used. If pregnancy occurs on treatment, stop it; fetal harm is unlikely.',
              [ 'pcsk9Ias', 'fh', 'pcsk9Esc2019', 'pcsk9AccScan' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm gain-of-function before treating; treat FH here, refer discordant findings.',
      summary: 'Treat as FH only when the variant is gain-of-function and LDL-C fits.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'PCSK9 variants raise or lower LDL-C depending on their effect.',
          actions: [
            [
              'Gain-of-function missense, such as p.Asp374Tyr, p.Ser127Arg, or p.Phe216Leu',
              'FH-type variant. Confirm the report names FH (autosomal dominant hypercholesterolemia type 3), then check the lipid profile.',
              [ 'pcsk9Bourbon', 'pcsk9Hopkins', 'fh' ]
            ],
            [
              'Truncating or known loss-of-function variant, such as p.Tyr142Ter or p.Cys679Ter',
              'Not FH; it lowers LDL-C and coronary risk. Do not start a statin or any LDL-lowering drug for this result.',
              [ 'pcsk9ClingenSpec', 'pcsk9Cohen', 'pcsk9Bourbon' ]
            ],
            [
              'Missense with no stated effect, or no condition named',
              'Ask the laboratory which condition it was classified for and on what functional evidence. Loss of function is not an FH mechanism, so ClinGen draft criteria exclude the null-variant criterion and rely on functional studies.',
              [ 'pcsk9ClingenSpec', 'pcsk9Bourbon' ]
            ]
          ]
        },
        {
          title: 'Check the lipid profile fits',
          decision: 'A mismatch means review, not treating the genotype.',
          actions: [
            [
              'Before treatment',
              'Obtain an untreated lipid profile, ideally fasting, on two occasions, after excluding secondary causes. If already treated, find the pre-treatment LDL-C.',
              [ 'pcsk9Ias' ]
            ],
            [
              'LDL-C raised',
              'Fits FH: typically above 190 mg/dL (4.9 mmol/L) in adults and 160 mg/dL in children. Treat as FH.',
              [ 'fh', 'pcsk9Hopkins' ]
            ],
            [
              'LDL-C normal with a gain-of-function report',
              'Repeat the profile, confirm the classification with the laboratory, keep in lipid follow-up, and decide treatment with a lipid specialist. Some variants are mild.',
              [ 'pcsk9Hopkins', 'pcsk9ClingenSpec' ]
            ],
            [
              'LDL-C low for age',
              'Fits loss of function, not FH, whatever the report says. Do not start LDL-lowering treatment; refer to clinical genetics.',
              [ 'pcsk9Cohen', 'pcsk9Bourbon' ]
            ],
            [
              'Once in adulthood',
              'Measure lipoprotein(a). ACC/AHA 2026: 50 mg/dL (125 nmol/L) or higher is risk-enhancing and 100 mg/dL (250 nmol/L) or higher roughly doubles risk. ESC/EAS 2019: 180 mg/dL (430 nmol/L) or higher carries lifetime risk similar to heterozygous FH. A high value supports more intensive LDL-C lowering.',
              [ 'pcsk9Acc2026', 'pcsk9AccCentral', 'pcsk9Esc2019' ]
            ],
            [
              'Risk estimation',
              'Do not use PREVENT, Pooled Cohort Equations, or SCORE2; they underestimate FH risk.',
              [ 'pcsk9Acc2026', 'pcsk9Ias' ]
            ]
          ]
        },
        {
          title: 'Treat confirmed FH',
          decision: 'Recheck LDL-C after each change; review at least yearly.',
          actions: [
            [
              'Adults, at diagnosis',
              'Start a maximally tolerated high-intensity statin (atorvastatin or rosuvastatin) for at least 50% LDL-C reduction; check ALT/AST, CK, glucose, and creatinine first. Most carriers need added therapy to reach goal.',
              [ 'pcsk9Actionability', 'pcsk9Ias', 'pcsk9Hopkins' ]
            ],
            [
              'Goal without ASCVD',
              'LDL-C below 70 mg/dL and non-HDL-C below 100 mg/dL (US 2026). ESC/EAS 2019: at least 50% reduction and below 70 mg/dL (1.8 mmol/L) without another major risk factor; with another major risk factor, FH is very high risk and the goal is below 55 mg/dL (1.4 mmol/L). IAS 2023 accepts below 100 mg/dL (2.5 mmol/L) only without ASCVD or another major risk factor; the US goal of below 70 mg/dL applies here.',
              [ 'pcsk9Acc2026', 'pcsk9AccAuthors', 'pcsk9Esc2019', 'pcsk9Ias' ]
            ],
            [
              'Goal with ASCVD',
              'LDL-C below 55 mg/dL (1.4 mmol/L) and non-HDL-C below 85 mg/dL, with at least 50% reduction.',
              [ 'pcsk9Acc2026', 'pcsk9Esc2019' ]
            ],
            [
              'Above goal on a maximally tolerated statin',
              'Add ezetimibe or a PCSK9 antibody (alirocumab or evolocumab), either as initial nonstatin therapy in FH, or both. Bempedoic acid is a further add-on.',
              [ 'pcsk9Ecdp2022', 'pcsk9Acc2026', 'pcsk9Esc2025' ]
            ],
            [
              'Choosing a PCSK9 antibody',
              'Effective in this genotype: alirocumab lowered LDL-C 73% at 8 weeks in 13 gain-of-function carriers on background therapy, and 12 of 13 reached below 70 mg/dL; 58% at week 80.',
              [ 'pcsk9Hopkins', 'pcsk9HopkinsOle' ]
            ],
            [
              'PCSK9 antibody not tolerated or injection not possible',
              'Use inclisiran instead of, not with, a PCSK9 antibody; reasonable when LDL-C stays at 100 mg/dL or higher (US 2026). No gain-of-function-specific inclisiran data.',
              [ 'pcsk9Ecdp2022', 'pcsk9Acc2026' ]
            ],
            [
              'At least yearly',
              'Review lipids, adherence, side effects, symptoms, and family history; reinforce no smoking, low saturated fat, activity, and blood pressure and glucose control.',
              [ 'pcsk9Actionability', 'pcsk9Ias' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Variant type and lipid profile disagree',
              'Refer to clinical genetics or a lipid specialist to review the classification and look for a variant in another FH gene.',
              [ 'pcsk9ClingenSpec', 'pcsk9Bourbon' ]
            ],
            [
              'Above goal despite combination therapy, or side effects prevent treatment',
              'Refer to a lipid specialist, including for lipoprotein apheresis.',
              [ 'fhReferral', 'pcsk9Nla2026', 'pcsk9Ecdp2022' ]
            ],
            [
              'Coronary disease, premature coronary disease in the family, or two or more other risk factors',
              'Refer for specialist assessment as very high risk.',
              [ 'pcsk9Actionability' ]
            ],
            [
              'Untreated LDL-C above 400 mg/dL (10 mmol/L), xanthomas before age 10 years, or both parents affected',
              'Suspect two affected copies and refer to a specialist FH centre.',
              [ 'pcsk9Ias', 'pcsk9Hofh' ]
            ]
          ]
        },
        {
          title: 'Test the family; plan a pregnancy with a partner',
          decision: 'Each child has a 50% chance of inheriting it; carriers still need LDL-C measured.',
          actions: [
            [
              'Parents, siblings, and adult children',
              'Offer variant testing with genetic counseling and a lipid profile, then extend to second- and third-degree relatives. Without genetic testing, use age- and sex-specific LDL-C thresholds, not the Dutch Lipid Clinic Network score.',
              [ 'pcsk9Ias', 'fh' ]
            ],
            [
              'Children of a carrier',
              'Offer variant testing early and re-offer if declined; otherwise check LDL-C from age 2 years (US 2026) or 5 years (IAS). Refer an affected child to a pediatric lipid specialist. IAS: offer a statin from age 8–10 years when LDL-C stays above 190 mg/dL (4.9 mmol/L), consider it above 160 mg/dL (4.0 mmol/L) with other risk factors, and aim below 135 mg/dL (3.5 mmol/L) or about 50% reduction.',
              [ 'pcsk9Ias', 'pcsk9Acc2026', 'fh' ]
            ],
            [
              'Partner also carries an FH variant',
              'Each child has a 1 in 4 chance of two variants and severe FH. Offer preconception counseling and discuss prenatal or preimplantation testing.',
              [ 'fh', 'pcsk9Ias' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No routine imaging schedule in heterozygous FH. In asymptomatic adults, coronary calcium scoring, CT coronary angiography, or carotid ultrasound may be considered to document plaque and guide intensity (IAS, weak recommendation); plaque on imaging sets the IAS goal at below 70 mg/dL (1.8 mmol/L). Not in children. Systematic coronary, carotid, aortic valve, and stress assessment is for homozygous FH.',
    sources: [ 'pcsk9Ias' ]
  },
  otherGuidance: {
    title: 'If the variant is loss-of-function',
    items: [
      {
        name: 'Lipid-lowering treatment',
        text: 'None for this finding; treat any high LDL-C under standard guidance. Over 15 years, Black carriers of nonsense variants had 28% lower LDL-C and 88% lower coronary heart disease (HR 0.11, 95% CI 0.02–0.81); white carriers of a common missense variant had 15% lower LDL-C and 47% lower (HR 0.50, 95% CI 0.32–0.79).',
        sources: [ 'pcsk9Cohen' ]
      },
      {
        name: 'Classification',
        text: 'Loss of PCSK9 function is not a mechanism for FH, so a loss-of-function variant cannot establish FH. If a report calls one pathogenic, confirm with the laboratory which condition it was classified for.',
        sources: [ 'pcsk9ClingenSpec', 'pcsk9Bourbon' ]
      },
      {
        name: 'Family',
        text: 'No FH cascade testing. A person with two loss-of-function variants was healthy and fertile with LDL-C of 14 mg/dL.',
        sources: [ 'pcsk9Zhao', 'fh' ]
      }
    ]
  },
  closingNote: 'With established ASCVD, coordinate the LDL-C goal and therapy with cardiology.',
  details: [
    {
      title: 'Mechanism',
      text: 'More PCSK9 activity means fewer LDL receptors and higher LDL-C. Variants alter processing (p.Ser127Arg), resist inactivation (p.Arg218Ser, p.Phe216Leu), or bind the receptor more tightly (p.Asp374Tyr). Many are private; p.Ser127Arg is 67% of gain-of-function variants in France (founder effect).',
      sources: [ 'pcsk9Bourbon', 'pcsk9Hopkins' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: gene-disease validity Definitive (2018); heterozygous FH actionability Definitive in adults (AC057). PCSK9 is the least common dominant FH gene. Few PCSK9 variants are pathogenic in ClinVar, and some are truncating variants that do not cause FH.',
      sources: [ 'pcsk9Clingen', 'pcsk9Actionability', 'pcsk9Khera', 'pcsk9Bourbon' ]
    },
    {
      title: 'Severity and treatment response',
      text: 'Phenotype varies by variant and within families; xanthomas are about as frequent as in other FH. Statins often do not reach goal. Alirocumab lowered LDL-C 62.5% at 2 weeks, sustained over 3 years, and more in gain-of-function carriers (73.1%) than APOB carriers (55.3%).',
      sources: [ 'pcsk9Hopkins', 'pcsk9HopkinsOle', 'pcsk9HopkinsPk' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Two gain-of-function variants, or one with an LDLR or APOB variant, define homozygous FH; look for untreated LDL-C above 400 mg/dL (10 mmol/L) and xanthomas before age 10 years. Refer to a specialist FH centre and treat from diagnosis, ideally by age 2 years: high-intensity statin and ezetimibe, a PCSK9 inhibitor if it adds at least 15% LDL-C reduction, apheresis from age 3 years and by 8 years if goals are unmet, and evinacumab or lomitapide for persistently high LDL-C. Two loss-of-function variants cause very low LDL-C without known disease; no treatment or surveillance.',
    sources: [ 'pcsk9Hofh', 'pcsk9Ias', 'pcsk9Actionability', 'pcsk9Zhao' ]
  },
  notes: [
    'Read the variant before the gene. Only gain-of-function PCSK9 variants cause FH; loss-of-function variants lower LDL-C and coronary risk. Confirm the condition the laboratory classified the variant for, and confirm that the lipid profile agrees, before acting.',
    'LDL-C goals and add-on therapy follow the 2026 ACC/AHA/multisociety dyslipidemia guideline (March 2026), which replaced the 2018 AHA/ACC cholesterol guideline; the superseded guideline used LDL-C of 100 mg/dL or higher on a statin as the trigger to add ezetimibe and then consider a PCSK9 inhibitor. The 2026 guideline text was behind a publisher bot check; recommendations were taken from the UIC Drug Information Group summary (re-read for this page), the ACC journal scan, Guideline Central, and an interview with writing-committee members. The 2022 ACC nonstatin pathway was read through the ACC Ten Points to Remember summary, not the full document.',
    'International guidance differs. ESC/EAS 2019 goals are unchanged by the 2025 focused update; IAS 2023 accepts below 100 mg/dL (2.5 mmol/L) without ASCVD or another major risk factor. ESC/EAS and IAS work in mmol/L; values are given in both units where they do.',
    'Read secondhand or in part: the IAS 2023 guidance through its official slide summary; GeneReviews FH (revised January 2025) as its Europe PMC summary, because NCBI Bookshelf showed a bot check; the 2026 NLA FH consensus, Cohen 2006, Zhao 2006, and the alirocumab extension and pharmacokinetic papers as abstracts; and the ClinGen PCSK9 criteria as a 2025 conference abstract. Hopkins et al. was read in full through Europe PMC, but its tables were images, so mean LDL-C values by group were not extracted.',
    'PCSK9-specific risk data are sparse: one clinically ascertained series and pooled estimates dominated by LDLR. This page assumes a pathogenic or likely pathogenic gain-of-function variant; a variant of uncertain significance does not establish FH. Figures are cumulative or cross-sectional, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'pcsk9ClingenSpec',
    'pcsk9Acc2026',
    'pcsk9AccScan',
    'pcsk9Aha2018',
    'pcsk9Ecdp2022',
    'pcsk9Esc2025',
    'pcsk9Ias',
    'pcsk9Nla2026',
    'pcsk9Hopkins',
    'fh',
    'acmg'
  ],
  sources: {
    pcsk9Hopkins: {
      title: 'Characterization of autosomal dominant hypercholesterolemia caused by PCSK9 gain of function mutations and its specific treatment with alirocumab, a PCSK9 monoclonal antibody',
      label: 'Hopkins et al. · Circ Cardiovasc Genet 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5098466/',
      type: 'Multinational observational series and randomized placebo-phase trial',
      note: 'Read in full through Europe PMC (tables were images). 164 heterozygous carriers of 16 gain-of-function variants: CAD 33%, mean onset 49.4 years; CVD 44%; higher untreated LDL-C than matched LDLR and APOB carriers; p.Asp374Tyr and p.Ser127Arg most severe. Trial in 13 carriers: alirocumab lowered LDL-C 62.5% at 2 weeks and 73% at 8 weeks; 12 of 13 below 70 mg/dL. Sponsored by Regeneron and Sanofi.'
    },
    pcsk9HopkinsOle: {
      title: 'Efficacy and safety of alirocumab in patients with autosomal dominant hypercholesterolemia associated with PCSK9 gain-of-function or APOB loss-of-function mutations',
      label: 'Hopkins et al. · Am J Cardiol 2020',
      url: 'https://doi.org/10.1016/j.amjcard.2019.12.028',
      type: 'Open-label extension of a phase 2 trial',
      note: 'Abstract read. 15 PCSK9 gain-of-function carriers on alirocumab 150 mg every 2 weeks for up to 3 years; LDL-C 58.0% below baseline at week 80; no discontinuations for adverse events.'
    },
    pcsk9HopkinsPk: {
      title: 'Pharmacokinetic and pharmacodynamic assessment of alirocumab in patients with familial hypercholesterolemia associated with PCSK9 gain-of-function or APOB loss-of-function mutations',
      label: 'Hopkins et al. · J Clin Lipidol 2019',
      url: 'https://doi.org/10.1016/j.jacl.2019.10.007',
      type: 'Secondary analysis of a phase 2 trial',
      note: 'Abstract read. LDL-C reduction 73.1% in 17 PCSK9 gain-of-function carriers against 55.3% in 6 APOB carriers.'
    },
    pcsk9Cohen: {
      title: 'Sequence variations in PCSK9, low LDL, and protection against coronary heart disease',
      label: 'Cohen et al. · NEJM 2006',
      url: 'https://doi.org/10.1056/NEJMoa054013',
      type: 'Prospective cohort study (ARIC)',
      note: 'Abstract read. Black participants with nonsense variants (2.6%): LDL-C 28% lower, CHD hazard ratio 0.11 (0.02–0.81). White participants with a loss-of-function variant (3.2%): LDL-C 15% lower, hazard ratio 0.50 (0.32–0.79). 15-year follow-up.'
    },
    pcsk9Zhao: {
      title: 'Molecular characterization of loss-of-function mutations in PCSK9 and identification of a compound heterozygote',
      label: 'Zhao et al. · Am J Hum Genet 2006',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1559532/',
      type: 'Functional and case study',
      note: 'Abstract read. A healthy, fertile compound heterozygote for two inactivating PCSK9 variants had no detectable circulating PCSK9 and LDL-C of 14 mg/dL.'
    },
    pcsk9Bourbon: {
      title: 'The spectrum of genetic causes of familial hypercholesterolemia phenotype',
      label: 'Bourbon et al. · Curr Atheroscler Rep 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13332989/',
      type: 'Narrative review',
      note: 'Gain-of-function mechanisms and named variants (p.Ser127Arg, p.Phe216Leu, p.Asp374Tyr, p.Asp374His); p.Ser127Arg 67% of French gain-of-function variants; p.Tyr142Ter and p.Cys679Ter cause low cholesterol; only 18 ClinVar PCSK9 variants pathogenic or likely pathogenic, two of them truncating and not FH-causing.'
    },
    pcsk9ClingenSpec: {
      title: 'Development of gene-specific ACMG/AMP guidelines for the interpretation of APOB and PCSK9 variants in familial hypercholesterolemia',
      label: 'ClinGen FH VCEP · PCSK9 criteria 2025',
      url: 'https://repositorio.insa.pt/entities/publication/4cde91f4-3aaa-48e8-94a6-351aa427841a',
      type: 'Conference abstract · EAS 2025',
      note: 'Chora et al. Loss-of-function PCSK9 variants are not a mechanism for FH, so the null-variant criterion (PVS1) does not apply; functional study criteria are specified for each gene. Pending ClinGen approval at the time.'
    },
    pcsk9Clingen: {
      title: 'PCSK9 gene-disease validity and actionability',
      label: 'ClinGen · PCSK9',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:20001',
      type: 'Curation database',
      note: 'Hypercholesterolemia, autosomal dominant, 3: Definitive (General GCEP, November 2018). Actionability: heterozygous FH Definitive (adult) and Strong (pediatric); homozygous FH Strong (AC065).'
    },
    pcsk9Khera: {
      title: 'Diagnostic yield and clinical utility of sequencing familial hypercholesterolemia genes in patients with severe hypercholesterolemia',
      label: 'Khera et al. · JACC 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5405769/',
      type: 'Case-control and cohort sequencing study',
      note: 'Pooled LDLR (141), APOB (22), and PCSK9 (1) carriers. CAD ORs 3.8 (2.6–5.4) for any carrier and 22.3 (10.7–53.2) for carriers with LDL-C ≥190 mg/dL; no PCSK9-specific estimate.'
    },
    pcsk9Actionability: {
      title: 'Heterozygous familial hypercholesterolemia: adult actionability summary (AC057)',
      label: 'ClinGen · FH actionability',
      url: 'https://actionability.clinicalgenome.org/redmine/projects/actionability_release/genboree_ac/ui/stg2SummaryRpt?doc=AC057',
      type: 'Evidence summary',
      note: 'Covers LDLR, APOB, and PCSK9. Untreated risk from pre-statin clinically selected families (50% of men by age 50 years, 30% of women by age 60 years), statin aims and baseline labs, very-high-risk referral, and annual review. Read through the existing LDLR reference record, not re-read.'
    },
    pcsk9Acc2026: {
      title: 'What are key updates from the 2026 ACC/AHA multisociety guideline on dyslipidemia management?',
      label: 'UIC Drug Information · 2026 ACC/AHA summary',
      url: 'https://dig.pharmacy.uic.edu/faqs/2026-2/may-2026-faqs/what-are-key-updates-from-the-2026-acc-aha-aacvpr-abc-acpm-ada-ags-apha-aspc-nla-pcna-guideline-on-dyslipidemia-management/',
      type: 'Secondary summary of US guideline',
      note: 'Summarizes the 2026 ACC/AHA/multisociety dyslipidemia guideline (Blumenthal et al., March 2026). FH goals LDL-C below 70 mg/dL and non-HDL-C below 100 mg/dL, below 55 and 85 mg/dL with ASCVD; ezetimibe, PCSK9 antibody, or bempedoic acid when above goal; inclisiran as an alternative when LDL-C stays ≥100 mg/dL; Lp(a) thresholds; pediatric screening from age 2 years with FH in the family; no general risk calculators in FH.'
    },
    pcsk9AccScan: {
      title: 'ACC, AHA release new clinical guideline for managing dyslipidemia',
      label: 'ACC · 2026 guideline release',
      url: 'https://www.acc.org/latest-in-cardiology/journal-scans/2026/03/13/15/20/acc-aha-release-new-clinical-guideline-for-managing-dyslipidemia',
      type: 'Publisher summary',
      note: 'Defer most lipid-lowering therapy during conception, pregnancy, and lactation; Lp(a) once in adulthood. Read through the existing LDLR reference record.'
    },
    pcsk9AccCentral: {
      title: '2026 ACC/AHA dyslipidemia guideline spotlight',
      label: 'Guideline Central · 2026 summary',
      url: 'https://www.guidelinecentral.com/insights/mar-2026-accaha-dyslipidemia-guideline-spotlight/',
      type: 'Secondary summary of US guideline',
      note: 'Lp(a) 125 nmol/L (50 mg/dL) or higher is risk-enhancing; 250 nmol/L (100 mg/dL) or higher about a 2-fold risk.'
    },
    pcsk9AccAuthors: {
      title: 'Understanding the 2026 dyslipidemia guidelines: new recommendations on FH and high triglycerides',
      label: 'HCPLive · Guideline authors interview',
      url: 'https://www.hcplive.com/view/understanding-the-2026-dyslipidemia-guidelines-new-recommendations-on-fh-and-high-trigs',
      type: 'Interview with writing-committee members',
      note: 'Heterozygous FH goal below 70 mg/dL, below 55 mg/dL with ASCVD.'
    },
    pcsk9Aha2018: {
      title: '2018 AHA/ACC multisociety guideline on the management of blood cholesterol',
      label: 'AHA/ACC · 2018 guideline (superseded)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7403606/',
      type: 'US professional guideline, superseded',
      note: 'LDL-C ≥190 mg/dL: high-intensity statin without risk calculation; add ezetimibe if LDL-C stays ≥100 mg/dL; a PCSK9 inhibitor may be considered after that. Replaced by the 2026 guideline.'
    },
    pcsk9Ecdp2022: {
      title: '2022 ACC expert consensus decision pathway on the role of nonstatin therapies for LDL-cholesterol lowering in the management of atherosclerotic cardiovascular disease risk',
      label: 'ACC · Nonstatin ECDP 2022',
      url: 'https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2022/08/25/13/13/2022-acc-ecdp-on-nonstatin',
      type: 'US expert consensus decision pathway',
      note: 'Lloyd-Jones et al., JACC 2022;80:1366–1418, read through the ACC Ten Points to Remember summary. In FH with inadequate lowering on a maximally tolerated statin, a PCSK9 antibody or ezetimibe is initial nonstatin therapy, and two agents may be added together; bempedoic acid next; inclisiran in place of a PCSK9 antibody for poor adherence, side effects, or inability to self-inject; apheresis by a lipid specialist; evinacumab and lomitapide limited to homozygous FH.'
    },
    pcsk9Esc2019: {
      title: '2019 ESC/EAS guidelines for the management of dyslipidaemias',
      label: 'ESC/EAS · Dyslipidaemias 2019',
      url: 'https://academic.oup.com/eurheartj/article/41/1/111/5556353',
      type: 'European professional guideline',
      note: 'FH risk categories and goals (<1.8 mmol/L, <70 mg/dL; <1.4 mmol/L, <55 mg/dL), Lp(a) ≥180 mg/dL (≥430 nmol/L), and no lipid-lowering drugs when pregnancy is planned, in pregnancy, or breastfeeding. Read through the existing LDLR reference record; the HeFH recommendation table is an image.'
    },
    pcsk9Esc2025: {
      title: 'What is new in the 2025 focused update of the 2019 ESC/EAS guidelines for the management of dyslipidaemias',
      label: 'ESC · 2025 focused update summary',
      url: 'https://www.escardio.org/Councils/Council-for-Cardiology-Practice-(CCP)/Cardiopractice/what-is-new-in-the-2025-focused-update-of-the-2019-esc-eas-guidelines-for-the-m',
      type: 'Professional society summary',
      note: 'Goals unchanged from 2019; ezetimibe, PCSK9 antibody, or bempedoic acid when goals are not met on a statin. The focused update text itself was not read.'
    },
    pcsk9Ias: {
      title: 'International Atherosclerosis Society guidance for implementing best practice in the care of familial hypercholesterolaemia',
      label: 'IAS · FH guidance 2023',
      url: 'https://athero.org/wp-content/uploads/2023/12/IAS-FH-Slide-Summary-Dec-2023.pdf',
      type: 'International consensus guidance',
      note: 'Watts et al., Nat Rev Cardiol 2023, read through the official IAS slide summary. Testing covers LDLR, APOB, PCSK9, and LDLRAP1; cascade testing from first-degree relatives outward, children at the earliest opportunity; pediatric statin from age 8–10 years; stop statins ideally 3 months before conception; homozygous FH definition and treatment sequence.'
    },
    pcsk9Nla2026: {
      title: 'Update on familial hypercholesterolemia: an expert clinical consensus from the National Lipid Association',
      label: 'NLA · FH consensus 2026',
      url: 'https://www.lipid.org/nla/update-familial-hypercholesterolemia-expert-clinical-consensus-national-lipid-association',
      type: 'US expert consensus',
      note: 'Abstract only, read through the existing LDLR reference record: stepwise therapy, cascade and universal pediatric screening, and lipoprotein apheresis for heterozygous and homozygous FH.'
    },
    pcsk9Hofh: {
      title: '2023 update on European Atherosclerosis Society consensus statement on homozygous familial hypercholesterolaemia',
      label: 'EAS · HoFH consensus 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10314327/',
      type: 'European consensus statement',
      note: 'Untreated LDL-C >10 mmol/L (about 400 mg/dL) suggests HoFH; statin and ezetimibe at diagnosis, PCSK9-directed therapy continued if it adds more than 15% reduction; apheresis in children ideally by age 3 years and no later than 8.'
    }
  }
};
