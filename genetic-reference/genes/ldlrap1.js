// LDLRAP1, biallelic (autosomal recessive hypercholesterolemia, ARH; familial hypercholesterolemia 4).
// One copy is a carrier state with normal LDL cholesterol; covered in "If one copy is affected".
// ARH is ultra-rare: the largest outcome series has 52 patients, so every figure is uncertain.
export default {
  symbol: 'LDLRAP1',
  meta: {
    full: 'low density lipoprotein receptor adaptor protein 1',
    sub: 'Autosomal recessive hypercholesterolemia',
    tags: 'Lipid Cholesterol LDL ARH Familial hypercholesterolemia FH homozygous FH HoFH autosomal recessive Coronary artery disease aortic stenosis xanthoma apheresis evinacumab lomitapide Sardinia carrier'
  },
  genotype: 'Biallelic',
  summary: 'Two affected LDLRAP1 copies cause autosomal recessive hypercholesterolemia, a form of homozygous FH: untreated LDL cholesterol usually above 400 mg/dL, with early coronary and aortic valve disease. Statins often work better than in LDLR-related homozygous FH.',
  table: {
    caption: 'Cardiovascular outcomes on treatment',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'events', label: 'New cases during a mean 14 years of treatment (%)' },
      { key: 'annual', label: 'Absolute risk per year (%)' }
    ],
    rows: [
      {
        id: 'ascvd',
        name: 'Atherosclerotic cardiovascular disease',
        women: { events: '26.9%', annual: '1.9%' },
        men: { events: '26.9%', annual: '1.9%' }
      },
      {
        id: 'avs',
        name: 'Aortic valve stenosis',
        women: { events: '11.5%', annual: '0.8%' },
        men: { events: '11.5%', annual: '0.8%' }
      },
      {
        id: 'stroke',
        name: 'Stroke',
        women: { events: '0%', annual: 'Not established' },
        men: { events: '0%', annual: 'Not established' }
      }
    ],
    note: '52 treated patients from published cases, followed a mean 14.1 years from a mean age of 31 years; not untreated or lifetime risk. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Case-report patients may be more severe than panel-detected ARH; no CIs, sex-specific figures, or untreated risks exist. Mean LDL-C fell from 571.9 mg/dL (SD 171.7) to a nadir of 164.0 mg/dL (SD 85.1), a 69.6% reduction, and only 23.1% reached below 100 mg/dL, so these rates describe ARH far above goal.'
    ],
    sections: [
      {
        title: 'Atherosclerotic cardiovascular disease',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 26.9% of 52 patients over a mean 14.1 years (SD 7.3), 1.9% per year. Main predictors: age 30 years or older and coronary artery disease at diagnosis.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 26.9% of 52 patients over a mean 14.1 years (SD 7.3), 1.9% per year. Main predictors: age 30 years or older and coronary artery disease at diagnosis.'
          },
          {
            label: 'LDL-C',
            text: 'Untreated: mean 571.9 mg/dL in the 52-patient series; median 464.0 mg/dL in a 9-patient lomitapide series; mean 506.9 mg/dL in 7 children with ARH against 640.0 mg/dL in 32 children with biallelic LDLR variants.'
          }
        ],
        sources: [ 'ldlrap1Derasmo', 'ldlrap1Lomitapide', 'ldlrap1Pediatric' ]
      },
      {
        title: 'Aortic valve stenosis',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 11.5% over the same follow-up, 0.8% per year.' },
          { label: 'Men', text: 'Sexes pooled: 11.5% over the same follow-up, 0.8% per year.' }
        ],
        sources: [ 'ldlrap1Derasmo' ]
      },
      {
        title: 'Stroke',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: None in 52 patients; too few patients to establish low risk.'
          },
          { label: 'Men', text: 'Sexes pooled: None in 52 patients; too few patients to establish low risk.' }
        ],
        sources: [ 'ldlrap1Derasmo' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Refer to an FH centre now; coordinate labs and prevention here.',
      summary: 'Refer now; treat as homozygous FH once two variants are confirmed (homozygous, or on opposite copies) or untreated LDL-C is in the homozygous FH range, above about 400 mg/dL (10 mmol/L).',
      steps: [
        {
          title: 'Confirm the genotype and refer',
          decision: 'Do not wait for a full workup before referring.',
          actions: [
            [
              'Two variants reported',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. Homozygous results need no phasing. If the two variants are on the same copy, this is a carrier result; use "If one copy is affected". Refer while phasing is pending, and treat as homozygous FH meanwhile if untreated LDL-C is above about 400 mg/dL (10 mmol/L).',
              [ 'ldlrap1Hofh', 'fh', 'ldlrap1Ias' ]
            ],
            [
              'Only one variant found',
              'Carrier result; see "If one copy is affected". With very high LDL-C, refer to a lipid specialist or clinical genetics to look for a second variant or a variant in another FH gene.',
              [ 'ldlrap1Ias', 'ldlrap1Sardinia' ]
            ],
            [
              'At diagnosis',
              'Untreated lipid profile, twice if treatment has not started, after excluding secondary causes; above 400 mg/dL (10 mmol/L) fits homozygous FH. If already treated, find the pre-treatment LDL-C.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias' ]
            ],
            [
              'At diagnosis',
              'Refer children and adults to a specialist FH or lipid centre experienced in homozygous FH.',
              [ 'ldlrap1Hofh', 'ldlrap1Ecdp2022', 'fhReferral' ]
            ],
            [
              'Once',
              'Measure lipoprotein(a). EAS 2023: raised Lp(a) tightens the LDL-C goal. US 2026: 50 mg/dL (125 nmol/L) or higher is risk-enhancing.',
              [ 'ldlrap1Hofh', 'ldlrap1Acc2026' ]
            ],
            [
              'Risk estimation',
              'Do not use PREVENT, Pooled Cohort Equations, or SCORE2.',
              [ 'ldlrap1Acc2026' ]
            ]
          ]
        },
        {
          title: 'Co-manage risk factors and monitoring',
          decision: 'The centre sets the regimen; prevention and tracking happen here.',
          actions: [
            [
              'Every visit',
              'Reinforce no smoking, low saturated fat, regular activity, and control of blood pressure, glucose, and weight. Lifestyle does not replace drugs.',
              [ 'ldlrap1Ias' ]
            ],
            [
              'Before a statin and during treatment',
              'Check ALT/AST, CK, glucose, and creatinine first, then follow the centre’s drug safety monitoring, including liver tests on lomitapide.',
              [ 'ldlrap1Ias', 'ldlrap1Lomitapide' ]
            ],
            [
              'After each change and at least yearly',
              'Record LDL-C against the goal and share it with the centre; review adherence, side effects, symptoms, and family testing.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias' ]
            ],
            [
              'Childbearing age',
              'Discuss contraception and pregnancy before and during treatment.',
              [ 'ldlrap1Ias' ]
            ]
          ]
        },
        {
          title: 'Specialist: combination therapy to goal',
          decision: 'Lifelong, from diagnosis and ideally by age 2 years; add LDL receptor-independent options when goals are not met.',
          actions: [
            [
              'Goals',
              'EAS 2023: adults below 70 mg/dL (1.8 mmol/L), or below 55 mg/dL (1.4 mmol/L) with ASCVD or extra risk factors such as raised Lp(a) or diabetes; children below 115 mg/dL (3.0 mmol/L). IAS 2023 accepts below 100 mg/dL (2.5 mmol/L) without ASCVD or major risk factors. Few patients reach goal.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias', 'ldlrap1Derasmo' ]
            ],
            [
              'At diagnosis',
              'High-intensity statin to the maximum tolerated dose, with ezetimibe added within 8 weeks. Children with ARH had a 70.6% LDL-C reduction on treatment in one cohort.',
              [ 'ldlrap1Ias', 'ldlrap1Hofh', 'ldlrap1Pediatric' ]
            ],
            [
              'Above goal on statin and ezetimibe',
              'Trial a PCSK9 inhibitor; continue only if LDL-C falls at least a further 15%. ARH responses range from 19% to 59%, and some patients do not respond.',
              [ 'ldlrap1Ias', 'ldlrap1Hofh', 'ldlrap1Lomitapide', 'ldlrap1Evolocumab' ]
            ],
            [
              'Children above goal on maximal drug therapy',
              'Lipoprotein apheresis, ideally from age 3 years and no later than 8 years; EAS suggests considering it with LDL-C above 300 mg/dL (8 mmol/L), and considering LDL receptor-independent therapies where available with LDL-C above 115 mg/dL (3.0 mmol/L) on statin and ezetimibe.',
              [ 'ldlrap1Ias', 'ldlrap1Hofh' ]
            ],
            [
              'Adults above goal on maximal drug therapy',
              'Lipoprotein apheresis weekly or every 2 weeks where available.',
              [ 'ldlrap1Ias', 'ldlrap1Hofh', 'ldlrap1Ecdp2022' ]
            ],
            [
              'LDL-C still 100 mg/dL or higher on statin, ezetimibe, and PCSK9 antibody, or rapidly progressive ASCVD',
              'Consider evinacumab or lomitapide, which work without the LDL receptor (US 2026 Class IIb; IAS 2023). Evinacumab is licensed from age 12 years (EAS 2023) and FDA-approved from age 5 years. In ARH, lomitapide lowered LDL-C a median 60.4% in 9 patients, and evinacumab 74–82% in two case reports.',
              [
                'ldlrap1Acc2026',
                'ldlrap1AccAuthors',
                'ldlrap1Ias',
                'ldlrap1Hofh',
                'ldlrap1Esc2025',
                'ldlrap1Lomitapide',
                'ldlrap1Evinacumab'
              ]
            ]
          ]
        },
        {
          title: 'Specialist: cardiovascular imaging',
          decision: 'Disease can be silent; confirm each study is booked.',
          actions: [
            [
              'At diagnosis, then yearly',
              'Echocardiogram of the heart and aorta, including aortic valve gradients.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias' ]
            ],
            [
              'At least once after age 3 years',
              'CT coronary angiography, repeated as indicated; carotid ultrasound and exercise testing as the centre directs.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias', 'fh' ]
            ]
          ]
        },
        {
          title: 'Refer symptoms, plan pregnancy',
          decision: 'Refer promptly on each trigger.',
          actions: [
            [
              'Chest pain, exertional breathlessness, syncope, or a new murmur',
              'Prompt cardiology review for coronary and aortic valve disease; tell the FH centre.',
              [ 'ldlrap1Derasmo', 'ldlrap1Ias' ]
            ],
            [
              'Planning pregnancy',
              'Pre-pregnancy cardiovascular evaluation, including aortic valve gradients and, if possible, CT coronary angiography, under shared cardiology, obstetric, and FH centre care.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias' ]
            ],
            [
              'During pregnancy',
              'LDL-C rises 25–50% in the second and third trimesters. Continue or start apheresis weekly or every 2 weeks; if unavailable, a statin with other therapy can restart from the second trimester. Postpone restarting drugs while breastfeeding.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each sibling has a 1 in 4 chance of ARH and a 1 in 2 chance of being a carrier; every child of the patient is a carrier.',
          actions: [
            [
              'Siblings, including young children',
              'Test for both familial variants as early as possible, with counseling and LDL-C; IAS advises testing at the newborn stage or by age 2 years.',
              [ 'fh', 'ldlrap1Ias' ]
            ],
            [
              'Parents',
              'Presumed carriers with normal LDL-C; standard lipid care, no treatment for the carrier result.',
              [ 'fh', 'ldlrap1Hofh', 'ldlrap1Sardinia' ]
            ],
            [
              'Planning a family',
              'Offer the partner LDLRAP1 carrier testing, especially if the partners are related or of Sardinian ancestry (about 1 in 143 are carriers). If the partner is a carrier, each child has a 1 in 2 chance of ARH; discuss prenatal or preimplantation testing.',
              [ 'fh', 'ldlrap1Sardinia', 'ldlrap1Ias' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Refer to an FH centre now; coordinate labs and prevention here.',
      summary: 'Refer now; treat as homozygous FH once two variants are confirmed (homozygous, or on opposite copies) or untreated LDL-C is in the homozygous FH range, above about 400 mg/dL (10 mmol/L).',
      steps: [
        {
          title: 'Confirm the genotype and refer',
          decision: 'Do not wait for a full workup before referring.',
          actions: [
            [
              'Two variants reported',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. Homozygous results need no phasing. If the two variants are on the same copy, this is a carrier result; use "If one copy is affected". Refer while phasing is pending, and treat as homozygous FH meanwhile if untreated LDL-C is above about 400 mg/dL (10 mmol/L).',
              [ 'ldlrap1Hofh', 'fh', 'ldlrap1Ias' ]
            ],
            [
              'Only one variant found',
              'Carrier result; see "If one copy is affected". With very high LDL-C, refer to a lipid specialist or clinical genetics to look for a second variant or a variant in another FH gene.',
              [ 'ldlrap1Ias', 'ldlrap1Sardinia' ]
            ],
            [
              'At diagnosis',
              'Untreated lipid profile, twice if treatment has not started, after excluding secondary causes; above 400 mg/dL (10 mmol/L) fits homozygous FH. If already treated, find the pre-treatment LDL-C.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias' ]
            ],
            [
              'At diagnosis',
              'Refer children and adults to a specialist FH or lipid centre experienced in homozygous FH.',
              [ 'ldlrap1Hofh', 'ldlrap1Ecdp2022', 'fhReferral' ]
            ],
            [
              'Once',
              'Measure lipoprotein(a). EAS 2023: raised Lp(a) tightens the LDL-C goal. US 2026: 50 mg/dL (125 nmol/L) or higher is risk-enhancing.',
              [ 'ldlrap1Hofh', 'ldlrap1Acc2026' ]
            ],
            [
              'Risk estimation',
              'Do not use PREVENT, Pooled Cohort Equations, or SCORE2.',
              [ 'ldlrap1Acc2026' ]
            ]
          ]
        },
        {
          title: 'Co-manage risk factors and monitoring',
          decision: 'The centre sets the regimen; prevention and tracking happen here.',
          actions: [
            [
              'Every visit',
              'Reinforce no smoking, low saturated fat, regular activity, and control of blood pressure, glucose, and weight. Lifestyle does not replace drugs.',
              [ 'ldlrap1Ias' ]
            ],
            [
              'Before a statin and during treatment',
              'Check ALT/AST, CK, glucose, and creatinine first, then follow the centre’s drug safety monitoring, including liver tests on lomitapide.',
              [ 'ldlrap1Ias', 'ldlrap1Lomitapide' ]
            ],
            [
              'After each change and at least yearly',
              'Record LDL-C against the goal and share it with the centre; review adherence, side effects, symptoms, and family testing.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias' ]
            ]
          ]
        },
        {
          title: 'Specialist: combination therapy to goal',
          decision: 'Lifelong, from diagnosis and ideally by age 2 years; add LDL receptor-independent options when goals are not met.',
          actions: [
            [
              'Goals',
              'EAS 2023: adults below 70 mg/dL (1.8 mmol/L), or below 55 mg/dL (1.4 mmol/L) with ASCVD or extra risk factors such as raised Lp(a) or diabetes; children below 115 mg/dL (3.0 mmol/L). IAS 2023 accepts below 100 mg/dL (2.5 mmol/L) without ASCVD or major risk factors. Few patients reach goal.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias', 'ldlrap1Derasmo' ]
            ],
            [
              'At diagnosis',
              'High-intensity statin to the maximum tolerated dose, with ezetimibe added within 8 weeks. Children with ARH had a 70.6% LDL-C reduction on treatment in one cohort.',
              [ 'ldlrap1Ias', 'ldlrap1Hofh', 'ldlrap1Pediatric' ]
            ],
            [
              'Above goal on statin and ezetimibe',
              'Trial a PCSK9 inhibitor; continue only if LDL-C falls at least a further 15%. ARH responses range from 19% to 59%, and some patients do not respond.',
              [ 'ldlrap1Ias', 'ldlrap1Hofh', 'ldlrap1Lomitapide', 'ldlrap1Evolocumab' ]
            ],
            [
              'Children above goal on maximal drug therapy',
              'Lipoprotein apheresis, ideally from age 3 years and no later than 8 years; EAS suggests considering it with LDL-C above 300 mg/dL (8 mmol/L), and considering LDL receptor-independent therapies where available with LDL-C above 115 mg/dL (3.0 mmol/L) on statin and ezetimibe.',
              [ 'ldlrap1Ias', 'ldlrap1Hofh' ]
            ],
            [
              'Adults above goal on maximal drug therapy',
              'Lipoprotein apheresis weekly or every 2 weeks where available.',
              [ 'ldlrap1Ias', 'ldlrap1Hofh', 'ldlrap1Ecdp2022' ]
            ],
            [
              'LDL-C still 100 mg/dL or higher on statin, ezetimibe, and PCSK9 antibody, or rapidly progressive ASCVD',
              'Consider evinacumab or lomitapide, which work without the LDL receptor (US 2026 Class IIb; IAS 2023). Evinacumab is licensed from age 12 years (EAS 2023) and FDA-approved from age 5 years. In ARH, lomitapide lowered LDL-C a median 60.4% in 9 patients, and evinacumab 74–82% in two case reports.',
              [
                'ldlrap1Acc2026',
                'ldlrap1AccAuthors',
                'ldlrap1Ias',
                'ldlrap1Hofh',
                'ldlrap1Esc2025',
                'ldlrap1Lomitapide',
                'ldlrap1Evinacumab'
              ]
            ]
          ]
        },
        {
          title: 'Specialist: cardiovascular imaging',
          decision: 'Disease can be silent; confirm each study is booked.',
          actions: [
            [
              'At diagnosis, then yearly',
              'Echocardiogram of the heart and aorta, including aortic valve gradients.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias' ]
            ],
            [
              'At least once after age 3 years',
              'CT coronary angiography, repeated as indicated; carotid ultrasound and exercise testing as the centre directs.',
              [ 'ldlrap1Hofh', 'ldlrap1Ias', 'fh' ]
            ]
          ]
        },
        {
          title: 'Refer symptoms',
          decision: 'Refer promptly on each trigger.',
          actions: [
            [
              'Chest pain, exertional breathlessness, syncope, or a new murmur',
              'Prompt cardiology review for coronary and aortic valve disease; tell the FH centre.',
              [ 'ldlrap1Derasmo', 'ldlrap1Ias' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each sibling has a 1 in 4 chance of ARH and a 1 in 2 chance of being a carrier; every child of the patient is a carrier.',
          actions: [
            [
              'Siblings, including young children',
              'Test for both familial variants as early as possible, with counseling and LDL-C; IAS advises testing at the newborn stage or by age 2 years.',
              [ 'fh', 'ldlrap1Ias' ]
            ],
            [
              'Parents',
              'Presumed carriers with normal LDL-C; standard lipid care, no treatment for the carrier result.',
              [ 'fh', 'ldlrap1Hofh', 'ldlrap1Sardinia' ]
            ],
            [
              'Planning a family',
              'Offer the partner LDLRAP1 carrier testing, especially if the partners are related or of Sardinian ancestry (about 1 in 143 are carriers). If the partner is a carrier, each child has a 1 in 2 chance of ARH; discuss prenatal or preimplantation testing.',
              [ 'fh', 'ldlrap1Sardinia', 'ldlrap1Ias' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: { text: 'No routine tendon imaging for xanthomas.', sources: [ 'ldlrap1Hofh' ] },
  otherGuidance: null,
  closingNote: 'With established ASCVD or aortic stenosis, the FH centre and cardiology own the LDL-C goal and procedures.',
  details: [
    {
      title: 'Mechanism',
      text: 'LDLRAP1 lets liver cells internalize the bound LDL receptor; without it, hepatic LDL clearance fails. Fibroblasts use another adaptor, so skin-cell receptor assays can look normal. Most patients carry two null variants.',
      sources: [ 'ldlrap1Bourbon' ]
    },
    {
      title: 'Severity',
      text: 'ARH counts as homozygous FH, with a phenotype close to the LDLR form. In one pediatric cohort, children with ARH had lower untreated LDL-C than those with biallelic LDLR variants, fewer xanthomas (42.9% against 62.5%), and no cardiovascular complications, against some in the LDLR group.',
      sources: [ 'ldlrap1Bourbon', 'ldlrap1Derasmo', 'ldlrap1Pediatric' ]
    },
    {
      title: 'Treatment response',
      text: 'Statins with ezetimibe often work, reflecting residual receptor activity, but most patients stay above goal. LDL receptor-independent treatments matter most: 6 patients on lomitapide in the 52-patient series reached an 88.3% reduction.',
      sources: [ 'ldlrap1Derasmo', 'ldlrap1Lomitapide', 'ldlrap1Evinacumab', 'ldlrap1Evolocumab', 'ldlrap1Bourbon' ]
    },
    {
      title: 'Frequency',
      text: 'Ultra-rare outside Sardinia, where a founder effect gives a carrier frequency of about 1 in 143. Biallelic LDLRAP1 accounted for 12 of 404 (3%) in an international homozygous FH registry and 4 of 71 (5.6%) in the Spanish registry.',
      sources: [ 'ldlrap1Sardinia', 'ldlrap1Bourbon' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for familial hypercholesterolemia 4, autosomal recessive (2022). No actionability curation; not on the ACMG secondary findings list.',
      sources: [ 'ldlrap1Clingen', 'ldlrap1Hofh' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'One variant is a carrier state, and the risks and plan on this page do not apply. Carriers have normal LDL-C: in Sardinia, 141 against 137 mg/dL in noncarriers (p = 0.19), with no link to myocardial infarction after adjustment. No lipid-lowering treatment or imaging for the carrier result; use standard lipid screening. Very high LDL-C in a carrier needs a search for a second LDLRAP1 variant or an LDLR, APOB, or PCSK9 variant. Offer partner testing before pregnancy: two carrier parents have a 1 in 4 chance of an affected child in each pregnancy.',
    sources: [ 'ldlrap1Sardinia', 'ldlrap1Hofh', 'ldlrap1Ias', 'fh' ]
  },
  notes: [
    'Treatment follows the 2023 EAS homozygous FH consensus (read in full except its final section and reference list) and the IAS 2023 FH guidance, read through its official slide summary. The 2026 ACC/AHA/multisociety dyslipidemia guideline, which replaced the 2018 AHA/ACC cholesterol guideline, was read through the UIC Drug Information Group summary and an interview with writing-committee members because its full text sat behind a publisher bot check; the 2022 ACC nonstatin pathway through the ACC Ten Points to Remember summary.',
    'Goals differ between sources. EAS 2023 sets below 70 mg/dL (1.8 mmol/L) for adults and below 115 mg/dL (3.0 mmol/L) for children; IAS 2023 accepts below 100 mg/dL (2.5 mmol/L) without ASCVD or major risk factors. Both are extrapolated from expert opinion, not tested in trials. EAS and IAS work in mmol/L; values are given in both units where they do.',
    'ARH-specific data are scarce and secondhand in part: D’Erasmo 2018 (52 patients), the pediatric cohort, the evinacumab report, and the Sardinian carrier study were read as abstracts; the lomitapide subanalysis in full; PCSK9 inhibitor responses in ARH (19–59% in a Spanish series, nonresponse in a homozygous FH trial) were taken from the lomitapide subanalysis and a case report, not the primary papers. GeneReviews FH (revised January 2025) was read as its Europe PMC summary because NCBI Bookshelf showed a bot check.',
    'This page assumes two pathogenic or likely pathogenic LDLRAP1 variants on different copies. A variant of uncertain significance does not establish ARH. Event rates are on-treatment rates from a small, case-report-derived series, not untreated, lifetime, or remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'ldlrap1Hofh',
    'ldlrap1Ias',
    'ldlrap1Acc2026',
    'ldlrap1Aha2018',
    'ldlrap1Ecdp2022',
    'ldlrap1Derasmo',
    'ldlrap1Lomitapide',
    'fh'
  ],
  sources: {
    ldlrap1Derasmo: {
      title: 'Autosomal recessive hypercholesterolemia: long-term cardiovascular outcomes',
      label: 'D’Erasmo et al. · JACC 2018',
      url: 'https://doi.org/10.1016/j.jacc.2017.11.028',
      type: 'Retrospective follow-up of published cases',
      note: 'Abstract read (JACC 2018;71:279–288). 52 patients, mean age 31.1 years, baseline LDL-C 571.9 mg/dL; mean follow-up 14.1 years; nadir LDL-C 164.0 mg/dL (69.6% lower; 88.3% in the 6 patients given lomitapide); 23.1% below 100 mg/dL; incident ASCVD 26.9% (1.9% per year), aortic valve stenosis 11.5% (0.8% per year), no stroke; predictors age ≥30 years and CAD at diagnosis.'
    },
    ldlrap1Lomitapide: {
      title: 'Efficacy of long-term treatment of autosomal recessive hypercholesterolemia with lomitapide: a subanalysis of the Pan-European Lomitapide Study',
      label: 'D’Erasmo et al. · Front Genet 2022',
      url: 'https://doi.org/10.3389/fgene.2022.937750',
      type: 'Retrospective subanalysis',
      note: 'Read in full. 9 patients; untreated LDL-C median 464.0 mg/dL; lomitapide lowered LDL-C by a median 60.4% (best 73.5%); liver enzymes and stiffness monitored. Cites PCSK9 inhibitor responses of 19–59% in a Spanish ARH series and nonresponse of autosomal recessive homozygous FH to evolocumab in TESLA Part B.'
    },
    ldlrap1Evolocumab: {
      title: 'A new variant (c.1A>G) in LDLRAP1 causing autosomal recessive hypercholesterolemia: characterization of the defect and response to PCSK9 inhibition',
      label: 'Atherosclerosis 2019 · ARH case',
      url: 'https://doi.org/10.1016/j.atherosclerosis.2019.01.010',
      type: 'Case report with functional study',
      note: 'Abstract read. ARH patients respond relatively well to statins or statin with ezetimibe; evolocumab lowered LDL-C by a further 39% in this patient, with residual LDL receptor activity in lymphocytes.'
    },
    ldlrap1Evinacumab: {
      title: 'LDL-C target achievement after adding evinacumab in 2 patients with autosomal recessive hypercholesterolemia',
      label: 'J Clin Lipidol 2026 · Evinacumab in ARH',
      url: 'https://doi.org/10.1016/j.jacl.2026.02.007',
      type: 'Case series (2 patients)',
      note: 'Abstract read. Evinacumab lowered time-averaged LDL-C by 82% (549 to 62 mg/dL) in one patient after inadequate response to statins, PCSK9 inhibitors, and lomitapide, and by 73.8% in the other, allowing the PCSK9 inhibitor to stop.'
    },
    ldlrap1Pediatric: {
      title: 'Severe hypercholesterolemia in a pediatric cohort: familial homozygous and autosomal recessive hypercholesterolemia',
      label: 'J Clin Lipidol 2026 · Pediatric HoFH and ARH',
      url: 'https://doi.org/10.1016/j.jacl.2025.12.004',
      type: 'Single-centre retrospective cohort',
      note: 'Abstract read. 39 children with LDL-C above 400 mg/dL: 32 biallelic LDLR, 7 LDLRAP1. Untreated LDL-C 640.0 mg/dL (LDLR) against 506.9 mg/dL (LDLRAP1); treatment reduction 70.6% in LDLRAP1; xanthomas 62.5% against 42.9%; cardiovascular complications only in the LDLR group.'
    },
    ldlrap1Sardinia: {
      title: 'Prevalence and clinical features of heterozygous carriers of autosomal recessive hypercholesterolemia in Sardinia',
      label: 'Atherosclerosis 2009 · ARH carriers in Sardinia',
      url: 'https://doi.org/10.1016/j.atherosclerosis.2009.04.027',
      type: 'Population and family study',
      note: 'Abstract read. 3,410 Sardinians screened; carrier frequency about 1 in 143; LDL-C 141 mg/dL in carriers against 137 mg/dL in noncarriers (p = 0.19); no association with myocardial infarction after adjustment; ARH is truly recessive.'
    },
    ldlrap1Bourbon: {
      title: 'The spectrum of genetic causes of familial hypercholesterolemia phenotype',
      label: 'Bourbon et al. · Curr Atheroscler Rep 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13332989/',
      type: 'Narrative review',
      note: 'ARH phenotype very similar to LDLR-related homozygous FH and counted by EAS as homozygous FH; 12 of 404 in the HICC registry and 4 of 71 in the Spanish registry; Sardinian founder effect; liver-specific adaptor role with normal fibroblast function; most patients carry two null variants; LDL receptor-independent treatment important.'
    },
    ldlrap1Clingen: {
      title: 'LDLRAP1 gene-disease validity',
      label: 'ClinGen · LDLRAP1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:18640',
      type: 'Curation database',
      note: 'Hypercholesterolemia, familial, 4 (autosomal recessive): Definitive (General GCEP, September 2022). No actionability curation; not on ACMG SF v3.2.'
    },
    ldlrap1Hofh: {
      title: '2023 update on European Atherosclerosis Society consensus statement on homozygous familial hypercholesterolaemia',
      label: 'EAS · HoFH consensus 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10314327/',
      type: 'European consensus statement',
      note: 'ARH under 1% of FH; heterozygous parents have normal phenotypes. Untreated LDL-C >10 mmol/L (about 400 mg/dL) suggests HoFH. Goals: adults <1.8 mmol/L (<70 mg/dL), <1.4 mmol/L (<55 mg/dL) with ASCVD or extra risk factors; children <3 mmol/L (<115 mg/dL). Statin plus ezetimibe at diagnosis; PCSK9-directed therapy continued if >15% further reduction; apheresis in children ideally by age 3 and no later than 8 years, considered at LDL-C >8 mmol/L (300 mg/dL); novel therapies in children considered at LDL-C >3 mmol/L (115 mg/dL) if available; ARH is biallelic, either homozygous or compound heterozygous; evinacumab licensed from age 12 years, FDA-approved from 5 years. Echocardiogram at baseline and yearly; CT angiography at least once after age 3. Pregnancy: pre-pregnancy evaluation, LDL-C rises 25–50%, apheresis weekly or fortnightly, statin from second trimester if needed. Tendon imaging not recommended.'
    },
    ldlrap1Ias: {
      title: 'International Atherosclerosis Society guidance for implementing best practice in the care of familial hypercholesterolaemia',
      label: 'IAS · FH guidance 2023',
      url: 'https://athero.org/wp-content/uploads/2023/12/IAS-FH-Slide-Summary-Dec-2023.pdf',
      type: 'International consensus guidance',
      note: 'Watts et al., Nat Rev Cardiol 2023, read through the official IAS slide summary. Testing covers LDLRAP1; FH not excluded when no variant is found despite a strong phenotype; HoFH: treat from diagnosis and ideally by age 2 years, goals <100, <70, and <55 mg/dL by risk, statin then ezetimibe within 8 weeks, PCSK9 inhibitor continued at ≥15% further reduction, apheresis from age 3 and no later than 8 years, lomitapide or evinacumab (2B), imaging as indicated; children at risk of HoFH tested at birth or by age 2 years; pregnancy counseling, imaging, and apheresis.'
    },
    ldlrap1Acc2026: {
      title: 'What are key updates from the 2026 ACC/AHA multisociety guideline on dyslipidemia management?',
      label: 'UIC Drug Information · 2026 ACC/AHA summary',
      url: 'https://dig.pharmacy.uic.edu/faqs/2026-2/may-2026-faqs/what-are-key-updates-from-the-2026-acc-aha-aacvpr-abc-acpm-ada-ags-apha-aspc-nla-pcna-guideline-on-dyslipidemia-management/',
      type: 'Secondary summary of US guideline',
      note: 'Summarizes the 2026 ACC/AHA/multisociety dyslipidemia guideline (Blumenthal et al., March 2026). Homozygous FH with LDL-C ≥100 mg/dL despite statin, ezetimibe, and PCSK9 antibody: evinacumab or lomitapide may be considered. Lp(a) ≥50 mg/dL risk-enhancing; general risk calculators not used in FH. Primary guideline text not accessible.'
    },
    ldlrap1AccAuthors: {
      title: 'Understanding the 2026 dyslipidemia guidelines: new recommendations on FH and high triglycerides',
      label: 'HCPLive · Guideline authors interview',
      url: 'https://www.hcplive.com/view/understanding-the-2026-dyslipidemia-guidelines-new-recommendations-on-fh-and-high-trigs',
      type: 'Interview with writing-committee members',
      note: 'Evinacumab and lomitapide Class IIb for homozygous FH. Read through the existing LDLR reference record.'
    },
    ldlrap1Aha2018: {
      title: '2018 AHA/ACC multisociety guideline on the management of blood cholesterol',
      label: 'AHA/ACC · 2018 guideline (superseded)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7403606/',
      type: 'US professional guideline, superseded',
      note: 'LDL-C ≥190 mg/dL: high-intensity statin, then ezetimibe, then a PCSK9 inhibitor may be considered. Replaced by the 2026 guideline; not re-read for this page.'
    },
    ldlrap1Ecdp2022: {
      title: '2022 ACC expert consensus decision pathway on the role of nonstatin therapies for LDL-cholesterol lowering in the management of atherosclerotic cardiovascular disease risk',
      label: 'ACC · Nonstatin ECDP 2022',
      url: 'https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2022/08/25/13/13/2022-acc-ecdp-on-nonstatin',
      type: 'US expert consensus decision pathway',
      note: 'Read through the ACC Ten Points to Remember summary. In homozygous FH, evinacumab, lomitapide, or LDL apheresis may be considered under a lipid specialist when LDL-C lowering is inadequate; refer to a lipid specialist and dietitian.'
    },
    ldlrap1Esc2025: {
      title: 'What is new in the 2025 focused update of the 2019 ESC/EAS guidelines for the management of dyslipidaemias',
      label: 'ESC · 2025 focused update summary',
      url: 'https://www.escardio.org/Councils/Council-for-Cardiology-Practice-(CCP)/Cardiopractice/what-is-new-in-the-2025-focused-update-of-the-2019-esc-eas-guidelines-for-the-m',
      type: 'Professional society summary',
      note: 'Evinacumab for homozygous FH from age 5 years (IIa B). Read through the existing LDLR reference record; the focused update text itself was not read.'
    }
  }
};
