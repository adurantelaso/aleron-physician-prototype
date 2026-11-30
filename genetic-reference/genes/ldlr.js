
export default {
  symbol: 'LDLR',
  meta: {
    full: 'Low density lipoprotein receptor',
    sub: 'Familial hypercholesterolemia',
    tags: 'Lipid Cholesterol Coronary artery disease FH'
  },
  genotype: 'Heterozygous',
  summary: 'An LDLR variant slows LDL clearance, raising LDL cholesterol from birth and bringing coronary disease early. Risk follows the measured LDL-C and variant type, and falls with early, lifelong treatment.',
  table: {
    caption: 'Coronary artery disease risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Untreated coronary event risk (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'cad-any',
        name: 'Coronary artery disease, any LDL-C',
        women: { risk: 'Not established', odds: '3.8' },
        men: { risk: 'Not established', odds: '3.8' }
      },
      {
        id: 'cad-ldl190',
        name: 'Coronary artery disease, LDL-C ≥190 mg/dL',
        women: { risk: '30% by age 60', odds: '22.3' },
        men: { risk: '50% by age 50', odds: '22.3' }
      },
      {
        id: 'cad-ldl130',
        name: 'Coronary artery disease, LDL-C <130 mg/dL',
        women: { risk: 'Not established', odds: '2.2', preliminary: true },
        men: { risk: 'Not established', odds: '2.2', preliminary: true }
      }
    ],
    note: 'Untreated risk: pre-statin families with clinical FH. ORs against noncarriers (LDL-C below 130 mg/dL for stratified rows), pooled across sexes and FH genes. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'ORs come from case-control studies enriched for premature CAD (86% LDLR carriers, 74% men). Untreated risks come from clinically selected families with the full lipid phenotype; panel-detected carriers often have lower LDL-C and likely lower risk.'
    ],
    sections: [
      {
        title: 'Coronary artery disease, any LDL-C',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 3.8 (95% CI 2.6–5.4) against noncarriers, adjusted for sex, cohort, and ancestry but not LDL-C (14,117 participants). LDLR loss-of-function: OR 9.5 (95% CI 3.6–33), LDL-C 116 mg/dL higher; predicted damaging missense: OR 3.5 (95% CI 2.3–5.7), 42 mg/dL higher. Early-onset MI OR 13.0 for LDLR null alleles and 4.2 for null plus strictly defined damaging missense variants combined (no CI reported). Unselected US health system: CAD OR 2.6 (95% CI 2.0–3.5), premature CAD OR 3.7 (95% CI 2.6–5.2).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 3.8 (95% CI 2.6–5.4) against noncarriers, adjusted for sex, cohort, and ancestry but not LDL-C (14,117 participants). LDLR loss-of-function: OR 9.5 (95% CI 3.6–33), LDL-C 116 mg/dL higher; predicted damaging missense: OR 3.5 (95% CI 2.3–5.7), 42 mg/dL higher. Early-onset MI OR 13.0 for LDLR null alleles and 4.2 for null plus strictly defined damaging missense variants combined (no CI reported). Unselected US health system: CAD OR 2.6 (95% CI 2.0–3.5), premature CAD OR 3.7 (95% CI 2.6–5.2).'
          },
          {
            label: 'Typical LDL-C',
            text: 'Clinical FH: LDL-C above 190 mg/dL in adults, above 160 mg/dL in children. Sequenced carriers averaged 190 mg/dL; 45% were at 190 mg/dL or higher and 27% below 130 mg/dL. In a general population study, LDL-C above 4.4 mmol/L (170 mg/dL) best separated carriers of four common FH variants from noncarriers.'
          }
        ],
        sources: [ 'ldlrKhera', 'ldlrDo', 'ldlrActionability', 'fh', 'ldlrCopenhagen' ]
      },
      {
        title: 'Coronary artery disease, LDL-C ≥190 mg/dL',
        rows: [
          {
            label: 'Women',
            text: 'Untreated: about 30% had a fatal or nonfatal coronary event by age 60 years; no CI reported. OR 22.3 (95% CI 10.7–53.2) against noncarriers with LDL-C below 130 mg/dL; sexes pooled. In natural history studies, 25% of women with FH had clinical CVD by age 50 years.'
          },
          {
            label: 'Men',
            text: 'Untreated: about 50% had a fatal or nonfatal coronary event by age 50 years; no CI reported. OR 22.3 (95% CI 10.7–53.2) against noncarriers with LDL-C below 130 mg/dL; sexes pooled. In natural history studies, 50% of men with FH had clinical CVD by age 50 years.'
          },
          {
            label: 'Comparison',
            text: 'Noncarriers with LDL-C 190 mg/dL or higher: OR 6.0 (95% CI 5.2–6.9). Adjusted for LDL-C, carriers OR 4.2 (95% CI 1.9–10.4), noncarriers 1.6 (95% CI 1.3–2.1). At LDL-C 190–220 mg/dL (means 205 and 203 mg/dL), carriers had 17-fold and noncarriers 5-fold CAD odds, consistent with longer cumulative exposure. In natural history studies, the average first coronary event was at age 42 years.'
          }
        ],
        sources: [ 'ldlrKhera', 'ldlrActionability' ]
      },
      {
        title: 'Coronary artery disease, LDL-C <130 mg/dL',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 2.2 against noncarriers in the same range, from the published summary figure; no confidence interval in the main text, and within-stratum differences described as trends. 44 of 164 carriers (27%) were in this range.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 2.2 against noncarriers in the same range, from the published summary figure; no confidence interval in the main text, and within-stratum differences described as trends. 44 of 164 carriers (27%) were in this range.'
          }
        ],
        sources: [ 'ldlrKhera' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Treat LDL cholesterol to goal here; refer when goals or tolerance fail.',
      summary: 'High-intensity statin, add-on therapy to goal, and family testing including children.',
      steps: [
        {
          title: 'Confirm the lipid phenotype',
          decision: 'Use untreated lipids and FH-specific risk, not population risk scores.',
          actions: [
            [
              'At diagnosis',
              'Untreated lipid profile, ideally fasting and twice, after excluding secondary causes. If already treated, find the pre-treatment LDL-C.',
              [ 'ldlrIas' ]
            ],
            [
              'Untreated LDL-C below 130 mg/dL',
              'Repeat the profile and confirm the classification with the laboratory. Carriers in this range still had higher CAD odds; keep lipid follow-up and discuss treatment intensity with a lipid specialist rather than discharging.',
              [ 'ldlrKhera', 'ldlrPenetrance' ]
            ],
            [
              'Once in adulthood',
              'Measure lipoprotein(a). US 2026: 50 mg/dL (125 nmol/L) or higher is risk-enhancing and 100 mg/dL (250 nmol/L) or higher roughly doubles risk. ESC/EAS 2019: 180 mg/dL (430 nmol/L) or higher carries lifetime risk similar to heterozygous FH. A high value supports more intensive LDL-C lowering.',
              [ 'ldlrAcc2026', 'ldlrAccCentral', 'ldlrEsc2019', 'ldlrIas' ]
            ],
            [
              'Risk estimation',
              'Do not use PREVENT, Pooled Cohort Equations, SCORE2, or QRISK3; they underestimate FH risk. FH-specific tools (SAFEHEART, FH Risk Score) and a pre-treatment coronary calcium score may refine risk. Do not use calcium scoring to monitor treatment.',
              [ 'ldlrIas', 'ldlrAcc2026' ]
            ]
          ]
        },
        {
          title: 'Start a high-intensity statin',
          decision: 'Lifelong; record the goal and recheck LDL-C after each change.',
          actions: [
            [
              'Adults, at diagnosis',
              'Maximally tolerated high-intensity statin (atorvastatin or rosuvastatin) for at least a 50% LDL-C reduction. Check ALT/AST, CK, glucose, and creatinine first; check CK again for muscle symptoms.',
              [ 'ldlrActionability', 'ldlrIas', 'ldlrAcc2026' ]
            ],
            [
              'Goal without ASCVD',
              'US 2026: LDL-C below 70 mg/dL and non-HDL-C below 100 mg/dL; use this goal. ESC/EAS 2019: at least 50% reduction and below 70 mg/dL (1.8 mmol/L) without ASCVD or another major risk factor. IAS 2023 accepts below 100 mg/dL (2.5 mmol/L).',
              [ 'ldlrAcc2026', 'ldlrAccAuthors', 'ldlrEsc2019', 'ldlrIas' ]
            ],
            [
              'Goal with ASCVD',
              'LDL-C below 55 mg/dL (1.4 mmol/L) with at least 50% reduction; ESC/EAS 2019 also applies this goal to FH with another major risk factor.',
              [ 'ldlrAcc2026', 'ldlrAccAuthors', 'ldlrEsc2019' ]
            ],
            [
              'Every review',
              'Reinforce no smoking, low saturated fat, regular activity, and control of blood pressure, glucose, and weight. Lifestyle does not replace drugs.',
              [ 'ldlrActionability', 'ldlrIas' ]
            ],
            [
              'At least yearly',
              'Review lipids, adherence, side effects, symptoms, and family history.',
              [ 'ldlrActionability' ]
            ]
          ]
        },
        {
          title: 'Add therapy above goal',
          decision: 'Confirm adherence and dose, then add one agent at a time.',
          actions: [
            [
              'Above goal on a maximally tolerated statin',
              'Add ezetimibe.',
              [ 'ldlrAcc2026', 'ldlrIas', 'ldlrEsc2025' ]
            ],
            [
              'Above goal on statin plus ezetimibe',
              'Add a PCSK9 monoclonal antibody (alirocumab or evolocumab) or bempedoic acid. US 2026: inclisiran is a reasonable alternative to a PCSK9 antibody when LDL-C stays at 100 mg/dL or higher.',
              [ 'ldlrAcc2026', 'ldlrIas', 'ldlrEsc2025' ]
            ],
            [
              'ASCVD with lipoprotein(a) 50 mg/dL or higher, above goal on a statin',
              'Add a PCSK9 monoclonal antibody with proven cardiovascular benefit (US 2026).',
              [ 'ldlrAcc2026' ]
            ],
            [
              'Statin not tolerated',
              'Ezetimibe, bempedoic acid, or a PCSK9 monoclonal antibody, alone or combined. If statin and ezetimibe are both contraindicated, refer to a lipid specialist.',
              [ 'ldlrActionability', 'ldlrIas' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'No referral is automatic for every carrier.',
          actions: [
            [
              'Above goal on tolerated combination therapy, or side effects prevent treatment',
              'Lipid specialist, including assessment for lipoprotein apheresis.',
              [ 'fhReferral', 'ldlrNla2026' ]
            ],
            [
              'Established or suspected coronary disease, premature coronary disease in the family, or two or more other risk factors',
              'Specialist assessment as very high risk; share the LDL-C goal with cardiology.',
              [ 'ldlrActionability' ]
            ],
            [
              'Untreated LDL-C above 400 mg/dL (10 mmol/L), xanthomas before age 10 years, or both parents affected',
              'Suspect two affected copies; refer to a specialist FH centre. The heterozygous plan and risks on this page do not apply.',
              [ 'ldlrIas', 'ldlrHofh' ]
            ]
          ]
        },
        {
          title: 'Test the family, plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Parents, siblings, and adult children',
              'Offer testing for the familial variant with counseling, then extend to second- and third-degree relatives. Without genetic testing, use age- and sex-specific LDL-C thresholds, not the Dutch Lipid Clinic Network score.',
              [ 'ldlrIas', 'fh' ]
            ],
            [
              'Children of a carrier',
              'Offer variant testing early and repeat the offer if declined; otherwise check LDL-C from age 2 years (US 2026) or 5 years (IAS). Affected children see a pediatric lipid specialist. IAS: offer a statin from age 8–10 years when LDL-C stays above 190 mg/dL (4.9 mmol/L), consider it above 160 mg/dL (4.0 mmol/L) with other risk factors, and aim for below 135 mg/dL (3.5 mmol/L) or about a 50% reduction.',
              [ 'ldlrIas', 'ldlrAcc2026', 'ldlrEsc2019', 'fh' ]
            ],
            [
              'Partner also carries an FH variant',
              'Each child has a 1 in 4 chance of two variants and severe FH. Offer preconception counseling, including prenatal or preimplantation testing.',
              [ 'fh', 'ldlrIas' ]
            ],
            [
              'Planning pregnancy',
              'Discuss contraception before starting a statin. Stop statins and other systemically absorbed lipid-lowering drugs, ideally 3 months before conception, through pregnancy and breastfeeding; colesevelam can be used.',
              [ 'ldlrIas', 'fh', 'ldlrEsc2019', 'ldlrAccScan' ]
            ],
            [ 'Pregnant on a statin', 'Stop it; fetal harm is unlikely.', [ 'ldlrIas' ] ],
            [
              'Pregnancy with ASCVD or severe FH',
              'Shared cardiology and obstetric care with pre-pregnancy cardiovascular imaging. Lipoprotein apheresis can continue or start in pregnancy in severe FH, including with lipoprotein(a) 125 nmol/L or higher.',
              [ 'ldlrIas', 'ldlrActionability' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Treat LDL cholesterol to goal here; refer when goals or tolerance fail.',
      summary: 'High-intensity statin, add-on therapy to goal, and family testing including children.',
      steps: [
        {
          title: 'Confirm the lipid phenotype',
          decision: 'Use untreated lipids and FH-specific risk, not population risk scores.',
          actions: [
            [
              'At diagnosis',
              'Untreated lipid profile, ideally fasting and twice, after excluding secondary causes. If already treated, find the pre-treatment LDL-C.',
              [ 'ldlrIas' ]
            ],
            [
              'Untreated LDL-C below 130 mg/dL',
              'Repeat the profile and confirm the classification with the laboratory. Carriers in this range still had higher CAD odds; keep lipid follow-up and discuss treatment intensity with a lipid specialist rather than discharging.',
              [ 'ldlrKhera', 'ldlrPenetrance' ]
            ],
            [
              'Once in adulthood',
              'Measure lipoprotein(a). US 2026: 50 mg/dL (125 nmol/L) or higher is risk-enhancing and 100 mg/dL (250 nmol/L) or higher roughly doubles risk. ESC/EAS 2019: 180 mg/dL (430 nmol/L) or higher carries lifetime risk similar to heterozygous FH. A high value supports more intensive LDL-C lowering.',
              [ 'ldlrAcc2026', 'ldlrAccCentral', 'ldlrEsc2019', 'ldlrIas' ]
            ],
            [
              'Risk estimation',
              'Do not use PREVENT, Pooled Cohort Equations, SCORE2, or QRISK3; they underestimate FH risk. FH-specific tools (SAFEHEART, FH Risk Score) and a pre-treatment coronary calcium score may refine risk. Do not use calcium scoring to monitor treatment.',
              [ 'ldlrIas', 'ldlrAcc2026' ]
            ]
          ]
        },
        {
          title: 'Start a high-intensity statin',
          decision: 'Lifelong; record the goal and recheck LDL-C after each change.',
          actions: [
            [
              'Adults, at diagnosis',
              'Maximally tolerated high-intensity statin (atorvastatin or rosuvastatin) for at least a 50% LDL-C reduction. Check ALT/AST, CK, glucose, and creatinine first; check CK again for muscle symptoms.',
              [ 'ldlrActionability', 'ldlrIas', 'ldlrAcc2026' ]
            ],
            [
              'Goal without ASCVD',
              'US 2026: LDL-C below 70 mg/dL and non-HDL-C below 100 mg/dL; use this goal. ESC/EAS 2019: at least 50% reduction and below 70 mg/dL (1.8 mmol/L) without ASCVD or another major risk factor. IAS 2023 accepts below 100 mg/dL (2.5 mmol/L).',
              [ 'ldlrAcc2026', 'ldlrAccAuthors', 'ldlrEsc2019', 'ldlrIas' ]
            ],
            [
              'Goal with ASCVD',
              'LDL-C below 55 mg/dL (1.4 mmol/L) with at least 50% reduction; ESC/EAS 2019 also applies this goal to FH with another major risk factor.',
              [ 'ldlrAcc2026', 'ldlrAccAuthors', 'ldlrEsc2019' ]
            ],
            [
              'Every review',
              'Reinforce no smoking, low saturated fat, regular activity, and control of blood pressure, glucose, and weight. Lifestyle does not replace drugs.',
              [ 'ldlrActionability', 'ldlrIas' ]
            ],
            [
              'At least yearly',
              'Review lipids, adherence, side effects, symptoms, and family history.',
              [ 'ldlrActionability' ]
            ]
          ]
        },
        {
          title: 'Add therapy above goal',
          decision: 'Confirm adherence and dose, then add one agent at a time.',
          actions: [
            [
              'Above goal on a maximally tolerated statin',
              'Add ezetimibe.',
              [ 'ldlrAcc2026', 'ldlrIas', 'ldlrEsc2025' ]
            ],
            [
              'Above goal on statin plus ezetimibe',
              'Add a PCSK9 monoclonal antibody (alirocumab or evolocumab) or bempedoic acid. US 2026: inclisiran is a reasonable alternative to a PCSK9 antibody when LDL-C stays at 100 mg/dL or higher.',
              [ 'ldlrAcc2026', 'ldlrIas', 'ldlrEsc2025' ]
            ],
            [
              'ASCVD with lipoprotein(a) 50 mg/dL or higher, above goal on a statin',
              'Add a PCSK9 monoclonal antibody with proven cardiovascular benefit (US 2026).',
              [ 'ldlrAcc2026' ]
            ],
            [
              'Statin not tolerated',
              'Ezetimibe, bempedoic acid, or a PCSK9 monoclonal antibody, alone or combined. If statin and ezetimibe are both contraindicated, refer to a lipid specialist.',
              [ 'ldlrActionability', 'ldlrIas' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'No referral is automatic for every carrier.',
          actions: [
            [
              'Above goal on tolerated combination therapy, or side effects prevent treatment',
              'Lipid specialist, including assessment for lipoprotein apheresis.',
              [ 'fhReferral', 'ldlrNla2026' ]
            ],
            [
              'Established or suspected coronary disease, premature coronary disease in the family, or two or more other risk factors',
              'Specialist assessment as very high risk; share the LDL-C goal with cardiology.',
              [ 'ldlrActionability' ]
            ],
            [
              'Untreated LDL-C above 400 mg/dL (10 mmol/L), xanthomas before age 10 years, or both parents affected',
              'Suspect two affected copies; refer to a specialist FH centre. The heterozygous plan and risks on this page do not apply.',
              [ 'ldlrIas', 'ldlrHofh' ]
            ]
          ]
        },
        {
          title: 'Test the family, plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Parents, siblings, and adult children',
              'Offer testing for the familial variant with counseling, then extend to second- and third-degree relatives. Without genetic testing, use age- and sex-specific LDL-C thresholds, not the Dutch Lipid Clinic Network score.',
              [ 'ldlrIas', 'fh' ]
            ],
            [
              'Children of a carrier',
              'Offer variant testing early and repeat the offer if declined; otherwise check LDL-C from age 2 years (US 2026) or 5 years (IAS). Affected children see a pediatric lipid specialist. IAS: offer a statin from age 8–10 years when LDL-C stays above 190 mg/dL (4.9 mmol/L), consider it above 160 mg/dL (4.0 mmol/L) with other risk factors, and aim for below 135 mg/dL (3.5 mmol/L) or about a 50% reduction.',
              [ 'ldlrIas', 'ldlrAcc2026', 'ldlrEsc2019', 'fh' ]
            ],
            [
              'Partner also carries an FH variant',
              'Each child has a 1 in 4 chance of two variants and severe FH. Offer preconception counseling, including prenatal or preimplantation testing.',
              [ 'fh', 'ldlrIas' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No routine echocardiography, carotid ultrasound, or stress testing; in heterozygous FH, imaging is optional and for risk assessment.',
    sources: [ 'ldlrIas' ]
  },
  otherGuidance: null,
  closingNote: 'With established ASCVD, coordinate the LDL-C goal and therapy with cardiology.',
  details: [
    {
      title: 'Severity',
      text: 'In observational cohorts, event rates approached the general population after about 10 years of statin treatment. No FH-specific placebo-controlled statin trial exists.',
      sources: [ 'ldlrActionability' ]
    },
    {
      title: 'Variant type and LDL cholesterol',
      text: 'Null variants (nonsense, frameshift, splice, and large deletions) produce the highest LDL-C and risk. Ask genetics about the exact variant when it changes the expected severity.',
      sources: [ 'ldlrKhera', 'ldlrDo', 'ldlrPenetrance' ]
    },
    {
      title: 'Association evidence',
      text: 'LDLR is the main FH gene (86% of sequenced carriers). One review puts penetrance above 90%, but population sequencing finds many carriers with modest LDL-C: 27% of sequenced carriers were below 130 mg/dL, and ClinGen cites only 73% of LDLR heterozygotes above 130 mg/dL; penetrance depends on how carriers were found.',
      sources: [ 'ldlrKhera', 'ldlrPenetrance', 'ldlrActionability' ]
    },
    {
      title: 'Other vascular disease',
      text: 'Coronary disease dominates; stroke is less common. Calcific aortic valve disease mainly accompanies the severe, usually biallelic, phenotype.',
      sources: [ 'fh' ]
    },
    {
      title: 'If coronary disease develops',
      text: 'The goal tightens to LDL-C below 55 mg/dL (1.4 mmol/L). IAS suggests that extremely high-risk patients, such as after myocardial infarction or with multivessel or polyvascular disease, start a statin, ezetimibe, and PCSK9-targeted therapy together.',
      sources: [ 'ldlrIas', 'ldlrAcc2026', 'ldlrEsc2019' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, two different LDLR variants shown on opposite copies (in trans) by parental testing or laboratory phasing, or a second variant in APOB or PCSK9. If two LDLR variants are on the same copy, use the heterozygous plan. Two affected copies cause homozygous FH, and the heterozygous plan and risks on this page do not apply. Homozygous FH brings untreated LDL-C above 400 mg/dL (10 mmol/L), xanthomas before age 10 years, and coronary, aortic root, and aortic valve disease from childhood, with a first major cardiovascular event at a median age of 31 years. Refer to a specialist FH centre and treat from diagnosis, ideally by age 2 years: high-intensity statin and ezetimibe, a PCSK9 inhibitor unless both alleles are null, lipoprotein apheresis from age 3 years and no later than 8 years when goals are not met, and evinacumab or lomitapide for persistently high LDL-C (ESC/EAS 2025: evinacumab from age 5 years). Biallelic null variants respond least to drugs. Every child inherits one variant, so cascade testing and preconception counseling are essential.',
    sources: [ 'ldlrHofh', 'ldlrIas', 'ldlrEsc2025', 'fh' ]
  },
  notes: [
    'LDL-C goals and add-on therapy follow the 2026 ACC/AHA/multisociety dyslipidemia guideline (March 2026), which replaced the 2018 AHA/ACC cholesterol guideline. Its full text was behind a publisher bot check; recommendations were taken from the ACC journal scan, the UIC Drug Information Group summary, Guideline Central, and an interview with writing-committee members, and need checking against the guideline before clinical adoption. The superseded 2018 guideline used LDL-C of 100 mg/dL or higher on a statin as the trigger to add ezetimibe and then consider a PCSK9 inhibitor.',
    'International guidance differs. ESC/EAS 2019 goals are unchanged by the 2025 focused update and set FH without ASCVD or another major risk factor as high risk (below 70 mg/dL, 1.8 mmol/L). IAS 2023 accepts below 100 mg/dL (2.5 mmol/L) in that group. ESC/EAS and IAS work in mmol/L; values are given in both units where they do. These approaches are shown side by side, not combined.',
    'Read secondhand or in part: the IAS 2023 guidance through its official slide summary; the 2026 NLA FH consensus and GeneReviews FH (revised January 2025) as abstracts, the latter through Europe PMC because NCBI Bookshelf showed a bot check; the ESC/EAS 2019 HeFH recommendation table, which is an image; and NICE CG71, retained from the existing reference without re-reading. Untreated risks come from pre-statin clinically selected families, odds ratios from case-control studies enriched for premature CAD.',
    'This page assumes a pathogenic or likely pathogenic LDLR variant. A variant of uncertain significance does not establish FH. Figures are cumulative risk estimates, not remaining risk at the patient’s current age, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'ldlrAcc2026', 'ldlrAccScan', 'ldlrAha2018', 'ldlrEsc2025', 'ldlrIas', 'ldlrNla2026', 'fh', 'acmg' ],
  sources: {
    ldlrKhera: {
      title: 'Diagnostic yield and clinical utility of sequencing familial hypercholesterolemia genes in patients with severe hypercholesterolemia',
      label: 'Khera et al. · JACC 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5405769/',
      type: 'Case-control and cohort sequencing study',
      note: 'LDLR, APOB, and PCSK9 sequenced in 26,025 participants. CAD ORs: 22.3 (10.7–53.2) for carriers with LDL-C ≥190 mg/dL and 6.0 (5.2–6.9) for noncarriers with LDL-C ≥190 mg/dL, both against noncarriers below 130 mg/dL; 3.8 (2.6–5.4) for any carrier. At LDL-C 190–220 mg/dL the text gives 17-fold against 5-fold. Stratified estimates and their CIs (including OR 2.2 below 130 mg/dL) are in Online Table 6, not reviewed. Pooled genes (86% LDLR) and sexes (74% men); enriched for premature CAD.'
    },
    ldlrDo: {
      title: 'Exome sequencing identifies rare LDLR and APOA5 alleles conferring risk for myocardial infarction',
      label: 'Do et al. · Nature 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4319990/',
      type: 'Case-control exome sequencing study',
      note: 'Early-onset MI (men ≤50 years, women ≤60 years): odds 13.0 for LDLR null alleles (Disruptive set) and 4.2 for the Deleterious (Strict) set, null variants plus missense called damaging by all five algorithms; no confidence intervals reported.'
    },
    ldlrActionability: {
      title: 'Heterozygous familial hypercholesterolemia: adult actionability summary (AC057)',
      label: 'ClinGen · FH actionability',
      url: 'https://actionability.clinicalgenome.org/redmine/projects/actionability_release/genboree_ac/ui/stg2SummaryRpt?doc=AC057',
      type: 'Evidence summary',
      note: 'Covers LDLR, APOB, and PCSK9. Untreated risk (50% of men by age 50 years, 30% of women by age 60 years, from pre-statin clinically selected families, citing GeneReviews), natural history (50% of men and 25% of women with clinical CVD by age 50 years; first coronary event at a mean 42 years), only 73% of LDLR heterozygotes with LDL-C above 130 mg/dL, statin aims, statin intolerance, very-high-risk referral, annual review, and pregnancy shared care. Literature searched through 2018.'
    },
    ldlrAcc2026: {
      title: 'What are key updates from the 2026 ACC/AHA multisociety guideline on dyslipidemia management?',
      label: 'UIC Drug Information · 2026 ACC/AHA summary',
      url: 'https://dig.pharmacy.uic.edu/faqs/2026-2/may-2026-faqs/what-are-key-updates-from-the-2026-acc-aha-aacvpr-abc-acpm-ada-ags-apha-aspc-nla-pcna-guideline-on-dyslipidemia-management/',
      type: 'Secondary summary of US guideline',
      note: 'Summarizes Blumenthal et al., 2026 ACC/AHA/multisociety guideline on the management of dyslipidemia (JACC and Circulation, March 2026). Severe hypercholesterolemia with FH: LDL-C below 70 mg/dL, non-HDL-C below 100 mg/dL; with ASCVD below 55 mg/dL. Nonstatin sequence, inclisiran, Lp(a) thresholds, pediatric screening, no PREVENT in FH. Primary guideline text not accessible.'
    },
    ldlrAccScan: {
      title: 'ACC, AHA release new clinical guideline for managing dyslipidemia',
      label: 'ACC · 2026 guideline release',
      url: 'https://www.acc.org/latest-in-cardiology/journal-scans/2026/03/13/15/20/acc-aha-release-new-clinical-guideline-for-managing-dyslipidemia',
      type: 'Publisher summary',
      note: 'Citation (doi 10.1016/j.jacc.2025.11.016), Lp(a) once in adulthood, early pharmacotherapy for youth with FH, and deferral of most lipid-lowering therapy during conception, pregnancy, and lactation.'
    },
    ldlrAccCentral: {
      title: '2026 ACC/AHA dyslipidemia guideline spotlight',
      label: 'Guideline Central · 2026 summary',
      url: 'https://www.guidelinecentral.com/insights/mar-2026-accaha-dyslipidemia-guideline-spotlight/',
      type: 'Secondary summary of US guideline',
      note: 'Lp(a) at least once; 125 nmol/L (50 mg/dL) or higher is risk-enhancing, 250 nmol/L (100 mg/dL) or higher about a 2-fold risk.'
    },
    ldlrAccAuthors: {
      title: 'Understanding the 2026 dyslipidemia guidelines: new recommendations on FH and high triglycerides',
      label: 'HCPLive · Guideline authors interview',
      url: 'https://www.hcplive.com/view/understanding-the-2026-dyslipidemia-guidelines-new-recommendations-on-fh-and-high-trigs',
      type: 'Interview with writing-committee members',
      note: 'Morris and Navar: heterozygous FH goal below 70 mg/dL, below 55 mg/dL with ASCVD; evinacumab and lomitapide Class IIb for homozygous FH.'
    },
    ldlrAha2018: {
      title: '2018 AHA/ACC multisociety guideline on the management of blood cholesterol',
      label: 'AHA/ACC · 2018 guideline (superseded)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7403606/',
      type: 'US professional guideline, superseded',
      note: 'LDL-C ≥190 mg/dL: high-intensity statin without risk calculation; add ezetimibe if LDL-C stays ≥100 mg/dL; a PCSK9 inhibitor may be considered after that. Lp(a) ≥50 mg/dL or ≥125 nmol/L is risk-enhancing. Replaced by the 2026 guideline; recommendation tables are images and were not read.'
    },
    ldlrEsc2019: {
      title: '2019 ESC/EAS guidelines for the management of dyslipidaemias',
      label: 'ESC/EAS · Dyslipidaemias 2019',
      url: 'https://academic.oup.com/eurheartj/article/41/1/111/5556353',
      type: 'European professional guideline',
      note: 'FH with ASCVD or another major risk factor is very high risk (≥50% reduction, LDL-C <1.4 mmol/L, <55 mg/dL); otherwise high risk (<1.8 mmol/L, <70 mg/dL). Lp(a) once in a lifetime; ≥180 mg/dL (≥430 nmol/L) similar to HeFH risk. Children: target <3.5 mmol/L (<135 mg/dL) after age 10 years. No lipid-lowering drugs when pregnancy is planned, during pregnancy, or breastfeeding. The HeFH recommendation table is an image and was not read.'
    },
    ldlrEsc2025: {
      title: 'What is new in the 2025 focused update of the 2019 ESC/EAS guidelines for the management of dyslipidaemias',
      label: 'ESC · 2025 focused update summary',
      url: 'https://www.escardio.org/Councils/Council-for-Cardiology-Practice-(CCP)/Cardiopractice/what-is-new-in-the-2025-focused-update-of-the-2019-esc-eas-guidelines-for-the-m',
      type: 'Professional society summary',
      note: 'LDL-C goals unchanged from 2019. Ezetimibe, PCSK9 antibody, or bempedoic acid alone or combined when goals are not met on a statin. Lp(a) at least once (IIa B). Evinacumab for homozygous FH from age 5 years (IIa B). The focused update text itself was not read.'
    },
    ldlrIas: {
      title: 'International Atherosclerosis Society guidance for implementing best practice in the care of familial hypercholesterolaemia',
      label: 'IAS · FH guidance 2023',
      url: 'https://athero.org/wp-content/uploads/2023/12/IAS-FH-Slide-Summary-Dec-2023.pdf',
      type: 'International consensus guidance',
      note: 'Watts et al., Nat Rev Cardiol 2023. Read through the official IAS slide summary of recommendations with class and level; the journal text was paywalled. Diagnosis, cascade testing, risk stratification, adult and pediatric goals, pregnancy (stop statins ideally 3 months before conception), and homozygous FH.'
    },
    ldlrNla2026: {
      title: 'Update on familial hypercholesterolemia: an expert clinical consensus from the National Lipid Association',
      label: 'NLA · FH consensus 2026',
      url: 'https://www.lipid.org/nla/update-familial-hypercholesterolemia-expert-clinical-consensus-national-lipid-association',
      type: 'US expert consensus',
      note: 'J Clin Lipidol 2026;20:708–737. Abstract only: universal pediatric screening, systematic cascade screening, stepwise therapy, and lipoprotein apheresis for heterozygous and homozygous FH. Numeric goals were not accessible.'
    },
    ldlrHofh: {
      title: '2023 update on European Atherosclerosis Society consensus statement on homozygous familial hypercholesterolaemia',
      label: 'EAS · HoFH consensus 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10314327/',
      type: 'European consensus statement',
      note: 'Genetic and clinical definitions (untreated LDL-C >10 mmol/L, about 400 mg/dL), registry outcomes, treatment sequence, apheresis by age 3 years and no later than 8, pregnancy, and reverse cascade testing.'
    },
    ldlrPenetrance: {
      title: 'The spectrum of genetic causes of familial hypercholesterolemia phenotype',
      label: 'Bourbon et al. · Curr Atheroscler Rep 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13332989/',
      type: 'Narrative review',
      note: 'Penetrance above 90% for LDLR, about 50–70% for APOB; LDLR null variants give a more severe phenotype than defective variants.'
    },
    ldlrCopenhagen: {
      title: 'Mutations causative of familial hypercholesterolaemia: screening of 98 098 individuals from the Copenhagen General Population Study',
      label: 'Benn et al. · Eur Heart J 2016',
      url: 'https://doi.org/10.1093/eurheartj/ehw028',
      type: 'General population study',
      note: 'Abstract read. Four FH variants (three LDLR, one APOB) genotyped; estimated FH variant prevalence 1 in 217; LDL-C above 4.4 mmol/L best separated carriers from noncarriers.'
    }
  }
};
