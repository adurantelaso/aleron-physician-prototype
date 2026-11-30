
export default {
  symbol: 'FH',
  meta: {
    full: 'fumarate hydratase',
    sub: 'HLRCC (FH tumor predisposition)',
    tags: 'HLRCC hereditary leiomyomatosis renal cell cancer Reed syndrome FH tumor predisposition kidney renal cell carcinoma papillary type 2 uterine fibroids leiomyoma cutaneous leiomyoma skin pheochromocytoma paraganglioma fumarase deficiency fumaric aciduria'
  },
  genotype: 'Heterozygous HLRCC-type variant',
  summary: 'HLRCC-type FH variants cause skin and uterine leiomyomas and an uncommon, aggressive kidney cancer that needs surgery as soon as it is found. Many panel FH results, including p.Lys477dup, are recessive fumarase deficiency carrier variants without kidney cancer risk.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'system70', label: 'Risk by age 70, health-system cohort (%)' },
      { key: 'clinic75', label: 'Risk by age 75, genetics-clinic cohort (%)' }
    ],
    rows: [
      {
        id: 'rcc',
        name: 'Kidney cancer (FH-deficient renal cell carcinoma)',
        women: { system70: '7.3%', clinic75: '21%' },
        men: { system70: '7.3%', clinic75: '21%' }
      },
      {
        id: 'uterine',
        name: 'Uterine leiomyomas (fibroids)',
        women: { system70: 'Not established', clinic75: '42%' },
        men: null
      },
      {
        id: 'cutaneous',
        name: 'Cutaneous leiomyomas',
        women: { system70: 'Not established', clinic75: '78%' },
        men: { system70: 'Not established', clinic75: '78%' }
      },
      {
        id: 'ppgl',
        name: 'Pheochromocytoma or paraganglioma',
        women: { system70: 'Not established', clinic75: 'Not established', preliminary: true },
        men: { system70: 'Not established', clinic75: 'Not established', preliminary: true }
      }
    ],
    note: 'HLRCC-type variants only. The health-system cohort, mostly panel-tested, is closer to a panel finding. Kidney cancer and cutaneous leiomyoma rows pool both sexes. Evidence gives kidney cancer prevalence by sex in one referred testing cohort, where men had about 2.8 times the prevalence seen in women; sex-specific age-based risks are not established. † Few families, specific variants.'
  },
  riskDetails: {
    notes: [
      'Kidney estimates fell as testing broadened: early clinic series 15–35% lifetime, 2014 consensus 15%, population databases lower still; a panel finding without kidney cancer in the family is likely nearer the lower figures.',
      'In one laboratory, about 61% of pathogenic FH results were recessive fumarase deficiency variants, mostly p.Lys477dup (c.1431_1433dup; about 1 in 283 people tested in that laboratory; gnomAD about 1 in 677 non-Finnish Europeans and 1 in 195 Ashkenazi Jewish people), with no excess kidney cancer.'
    ],
    sections: [
      {
        title: 'Kidney cancer (FH-deficient renal cell carcinoma)',
        rows: [
          {
            label: 'Women',
            text: 'In one referred testing cohort, kidney cancer was present in 10.9% (24 of 220) of female carriers, against 30.5% of male carriers (relative risk ratio for men 2.79, 95% CI 1.70–4.60); kidney cancer was also about 4 times as common in tested men as in tested women whatever the result (relative risk 4.11), so the carrier ratio may partly reflect who was referred. Sex-specific age-based risks are not established. Sexes pooled: 7.3% by age 70 years (95% CI 2.1–15.3%; 111 Kaiser Permanente patients, mostly panel-tested); none before age 28 years. 21% by age 75 years (95% CI 8.2–37.1%; 185 people, 69 UK clinic families). Population-database estimates: 1.7–17.3% lifetime; 3.9–17.3% when restricted to ClinVar and loss-of-function variants. Testing cohort: 17.0% of carriers versus 4.5% of test-negative people (referred population). Median detection age about 40 years; 1–7% before age 20 years. Usually single and unilateral, but metastasize at small size.'
          },
          {
            label: 'Men',
            text: 'In one referred testing cohort, kidney cancer was present in 30.5% (25 of 82) of male carriers, against 10.9% of female carriers, relative risk ratio 2.79 (95% CI 1.70–4.60); kidney cancer was also about 4 times as common in tested men as in tested women whatever the result (relative risk 4.11), so the carrier ratio may partly reflect who was referred. Sex-specific age-based risks are not established. Sexes pooled: 7.3% by age 70 years (95% CI 2.1–15.3%; 111 Kaiser Permanente patients, mostly panel-tested); none before age 28 years. 21% by age 75 years (95% CI 8.2–37.1%; 185 people, 69 UK clinic families). Population-database estimates: 1.7–17.3% lifetime; 3.9–17.3% when restricted to ClinVar and loss-of-function variants. Testing cohort: 17.0% of carriers versus 4.5% of test-negative people (referred population). Median detection age about 40 years; 1–7% before age 20 years. Usually single and unilateral, but metastasize at small size.'
          }
        ],
        sources: [ 'fhKaiser', 'fhForde', 'fhClinGen', 'fhShuch', 'fhLu', 'fhGeneReviews', 'fhMenko' ]
      },
      {
        title: 'Uterine leiomyomas (fibroids)',
        rows: [
          {
            label: 'Women',
            text: '42% by age 75 years (UK clinic cohort); confirmed in 31% of 107 women there and 62–82% in French and US family series. Often numerous and large; mean onset about 30 years; surgery at median 35 years. Health-system cohort: nearly 75% of women tested for unrelated reasons had unrecognized uterine findings.'
          }
        ],
        sources: [ 'fhForde', 'fhClinGen', 'fhKaiser', 'fhGeneReviews' ]
      },
      {
        title: 'Cutaneous leiomyomas',
        rows: [
          {
            label: 'Women',
            text: '78% by age 75 years (sexes pooled); confirmed in 48.6% of 185 at mean age 45.9 years, 46–68% in other family series. Onset in the second to fourth decades; may be painful or sensitive to cold or touch.'
          },
          {
            label: 'Men',
            text: '78% by age 75 years (sexes pooled); confirmed in 48.6% of 185 at mean age 45.9 years, 46–68% in other family series. Onset in the second to fourth decades; may be painful or sensitive to cold or touch.'
          }
        ],
        sources: [ 'fhForde', 'fhClinGen', 'fhGeneReviews' ]
      },
      {
        title: 'Pheochromocytoma or paraganglioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Lifetime risk unknown; reported in few families with specific variants, often without HLRCC features. 4 of 279 health-system carriers had such variants.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Lifetime risk unknown; reported in few families with specific variants, often without HLRCC features. 4 of 279 health-system carriers had such variants.'
          }
        ],
        sources: [ 'fhGeneReviews', 'fhClinGen', 'fhKaiser' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm variant type, order annual kidney MRI; refer gynecology, dermatology, urologic oncology.',
      summary: 'Any suspicious kidney lesion goes straight to surgery.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Read the condition the laboratory names, not just the gene.',
          actions: [
            [
              'Report names HLRCC or FH tumor predisposition',
              'Follow this plan.',
              [ 'fhGeneReviews', 'fhKaiser' ]
            ],
            [
              'Fumarase deficiency only (recessive), such as p.Lys477dup',
              'Carrier only; no HLRCC surveillance. See "If both copies are affected" for reproductive counseling.',
              [ 'fhKaiser', 'fhLu', 'fhDeficiency' ]
            ],
            [
              'PPGL-linked or unclear variant',
              'Ask the laboratory or cancer genetics which condition it was classified for before surveillance.',
              [ 'fhGeneReviews', 'fhKaiser' ]
            ]
          ]
        },
        {
          title: 'Order annual kidney MRI',
          decision: 'Act the same week on any lesion.',
          actions: [
            [
              'Adults, now and yearly',
              'Abdominal MRI with 1–3 mm slices through the kidneys. Avoid ultrasound unless nothing else is available; limit CT.',
              [ 'fhGeneReviews', 'fhClinGen', 'fhNccn' ]
            ],
            [ 'Planning pregnancy', 'Kidney imaging before conception.', [ 'fhClinGen' ] ],
            [ 'Every visit', 'Record blood pressure.', [ 'fhClinGen', 'fhGeneReviews' ] ]
          ]
        },
        {
          title: 'Refer for gynecology, fertility, skin',
          decision: 'Specialists treat; confirm visits happen.',
          actions: [
            [
              'Gynecology, yearly from age 20 years or earlier with symptoms',
              'Pelvic examination, ultrasound as needed; rapid growth may suggest leiomyosarcoma. Send any myomectomy or hysterectomy specimen for histology for atypia or sarcoma.',
              [ 'fhClinGen', 'fhGeneReviews' ]
            ],
            [
              'Wishes to preserve fertility',
              'Refer early to fertility; fibroid surgery can cost fertility.',
              [ 'fhClinGen' ]
            ],
            [
              'Dermatology',
              'Skin examination every 1–2 years (ClinGen: yearly skin examination in children; no adult interval); excision, cryotherapy, or medication for painful leiomyomas.',
              [ 'fhGeneReviews', 'fhClinGen' ]
            ]
          ]
        },
        {
          title: 'Act fast on findings; test family',
          decision: 'Small HLRCC kidney cancers metastasize; do not watch and wait.',
          actions: [
            [
              'Any suspicious kidney lesion',
              'Refer immediately to a urologic oncology surgeon familiar with HLRCC for wide-margin surgery. Do not apply the 3 cm active surveillance rule.',
              [ 'fhMenko', 'fhClinGen', 'fhGeneReviews' ]
            ],
            [
              'PPGL-associated variant, or personal or family paraganglioma',
              'Consider baseline MRI from skull base through pelvis and fractionated plasma metanephrines, with endocrinology; endocrinology sets the follow-up interval.',
              [ 'fhGeneReviews', 'fhClinGen' ]
            ],
            [
              'Cancer genetics',
              'Test relatives; each child has a 50% chance of inheriting it. Guidelines start children’s kidney imaging and testing at 8–10 years; a 2026 cohort found no FH-deficient kidney cancer before age 28 years and questions screening before 18 years, so discuss the child’s start age with genetics. If the partner carries an FH variant, discuss fumarase deficiency risk.',
              [ 'fhMenko', 'fhKaiser', 'fhDeficiency' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm variant type, order annual kidney MRI; refer dermatology and urologic oncology.',
      summary: 'Any suspicious kidney lesion goes straight to surgery.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Read the condition the laboratory names, not just the gene.',
          actions: [
            [
              'Report names HLRCC or FH tumor predisposition',
              'Follow this plan.',
              [ 'fhGeneReviews', 'fhKaiser' ]
            ],
            [
              'Fumarase deficiency only (recessive), such as p.Lys477dup',
              'Carrier only; no HLRCC surveillance. See "If both copies are affected" for reproductive counseling.',
              [ 'fhKaiser', 'fhLu', 'fhDeficiency' ]
            ],
            [
              'PPGL-linked or unclear variant',
              'Ask the laboratory or cancer genetics which condition it was classified for before surveillance.',
              [ 'fhGeneReviews', 'fhKaiser' ]
            ]
          ]
        },
        {
          title: 'Order annual kidney MRI',
          decision: 'Act the same week on any lesion.',
          actions: [
            [
              'Adults, now and yearly',
              'Abdominal MRI with 1–3 mm slices through the kidneys. Avoid ultrasound unless nothing else is available; limit CT.',
              [ 'fhGeneReviews', 'fhClinGen', 'fhNccn' ]
            ],
            [ 'Every visit', 'Record blood pressure.', [ 'fhClinGen', 'fhGeneReviews' ] ]
          ]
        },
        {
          title: 'Refer for skin review',
          decision: 'Confirm dermatology visits happen.',
          actions: [
            [
              'Dermatology',
              'Skin examination every 1–2 years (ClinGen: yearly skin examination in children; no adult interval); excision, cryotherapy, or medication for painful leiomyomas; biopsy changing lesions.',
              [ 'fhGeneReviews', 'fhClinGen' ]
            ]
          ]
        },
        {
          title: 'Act fast on findings; test family',
          decision: 'Small HLRCC kidney cancers metastasize; do not watch and wait.',
          actions: [
            [
              'Any suspicious kidney lesion',
              'Refer immediately to a urologic oncology surgeon familiar with HLRCC for wide-margin surgery. Do not apply the 3 cm active surveillance rule.',
              [ 'fhMenko', 'fhClinGen', 'fhGeneReviews' ]
            ],
            [
              'PPGL-associated variant, or personal or family paraganglioma',
              'Consider baseline MRI from skull base through pelvis and fractionated plasma metanephrines, with endocrinology; endocrinology sets the follow-up interval.',
              [ 'fhGeneReviews', 'fhClinGen' ]
            ],
            [
              'Cancer genetics',
              'Test relatives; each child has a 50% chance of inheriting it. Guidelines start children’s kidney imaging and testing at 8–10 years; a 2026 cohort found no FH-deficient kidney cancer before age 28 years and questions screening before 18 years, so discuss the child’s start age with genetics. If the partner carries an FH variant, discuss fumarase deficiency risk.',
              [ 'fhMenko', 'fhKaiser', 'fhDeficiency' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Cutaneous and uterine leiomyosarcoma have no screening beyond the skin and gynecologic examinations.',
    sources: [ 'fhClinGen', 'fhGeneReviews' ]
  },
  otherGuidance: null,
  closingNote: 'After kidney cancer, coordinate this plan with urologic oncology.',
  details: [
    {
      title: 'Severity',
      text: 'Median survival after symptomatic kidney cancer was 21.0 months; screen-detected stage 1 cancers had much longer survival. Fibroids often cause heavy bleeding and pain and lead to early hysterectomy.',
      sources: [ 'fhForde', 'fhClinGen' ]
    },
    {
      title: 'Evidence for surveillance',
      text: '81 people had 187 surveillance scans; three stage 1 cancers were found. Evidence is observational; schedules are consensus.',
      sources: [ 'fhForde', 'fhMenko' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Total or partial nephrectomy with wide margins by an experienced surgeon. Advanced disease: options include erlotinib plus bevacizumab (off-label, phase 2 data) or cabozantinib plus nivolumab; oncology decides.',
      sources: [ 'fhGeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance for each variant. Whatever the phase, if either variant is an HLRCC-type variant, follow the HLRCC plan above. Classic fumarate hydratase deficiency, a severe neonatal or early infantile encephalopathy with seizures and profound developmental delay, is a childhood diagnosis managed by pediatric metabolic and neurology teams, and an adult panel report of two FH variants should not be assumed to be it. For a carrier of a recessive-only variant such as p.Lys477dup, offer partner testing and genetics referral: if both partners carry a pathogenic FH variant, each pregnancy has a 25% chance of fumarate hydratase deficiency.',
    sources: [ 'fhDeficiency', 'fhKaiser', 'fhLu', 'fhGeneReviews' ]
  },
  notes: [
    'The kidney schedule follows the GeneReviews summary (updated May 2025; read through its Europe PMC summary because the NCBI chapter was behind a bot check), the 2014 international HLRCC consensus, the ClinGen 2023 summary, and NCCN Kidney Cancer v3.2025 as tabulated in a 2025 review (annual abdominal MRI, or CT, from 8–10 years). The primary NCCN document was not accessed.',
    'Kidney cancer risk is uncertain and falling with broader testing; the two columns show a panel-type cohort and a clinic cohort rather than a single figure. Neither applies to recessive-only or PPGL-only variants.',
    'Pediatric start age is unsettled: guidelines start at 8–10 years, while a 2026 health-system study proposes 18 years with earlier screening only in families with young-onset kidney cancer. This reference does not choose between them for children.',
    'Figures are cumulative risks, not remaining risk at the patient’s current age. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'fhGeneReviews', 'fhMenko', 'fhClinGen', 'fhNccn', 'fhKaiser' ],
  sources: {
    fhGeneReviews: {
      title: 'FH tumor predisposition syndrome',
      label: 'GeneReviews · FH-TPS 2025',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1252/',
      type: 'Clinical reference · updated May 2025',
      note: 'Features, annual kidney MRI from 8 years, skin examination every 1–2 years, PPGL surveillance for specific variants, and treatment. Read through the Europe PMC summary.'
    },
    fhMenko: {
      title: 'Hereditary leiomyomatosis and renal cell cancer (HLRCC): renal cancer risk, surveillance and treatment',
      label: 'Menko et al. · Fam Cancer 2014',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25012257/',
      type: 'International consensus',
      note: 'Lifetime kidney cancer risk estimated at 15%; annual MRI and predictive testing from 8–10 years; prompt wide-margin surgery.'
    },
    fhClinGen: {
      title: 'Hereditary leiomyomatosis and renal cell cancer: adult actionability report AC061',
      label: 'ClinGen Actionability · AC061 2023',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC061',
      type: 'Evidence summary citing NCCN, EAU, and GeneReviews',
      note: 'Age-related prevalence in the UK cohort, gynecologic and skin schedules, fertility referral, pre-pregnancy imaging, and immediate surgery.'
    },
    fhForde: {
      title: 'Hereditary leiomyomatosis and renal cell cancer: clinical, molecular, and screening features in a cohort of 185 affected individuals',
      label: 'Forde et al. · Eur Urol Oncol 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31831373/',
      type: 'UK multicenter clinic cohort',
      note: 'Kidney cancer 21% (95% CI 8.2–37.1%); age-75 prevalence figures read through the ClinGen summary.'
    },
    fhKaiser: {
      title: 'Renal cell carcinoma risk among individuals heterozygous for fumarate hydratase variants: further insights into genotype-phenotype correlations',
      label: 'Hoffman et al. · Hered Cancer Clin Pract 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13335062/',
      type: 'Health-system cohort (279 carriers)',
      note: 'Kidney cancer 7.3% by age 70 years for HLRCC-type variants and no excess for recessive-only variants; questions pediatric screening.'
    },
    fhLu: {
      title: 'Fumarate hydratase variant prevalence and manifestations among individuals receiving germline testing',
      label: 'Lu et al. · Cancer 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9170268/',
      type: 'Clinical testing cohort (120,061 records)',
      note: 'Share of FH results that are recessive fumarase deficiency variants, mostly p.Lys477dup (carrier frequency 1/283 in the cohort; gnomAD 1/195 Ashkenazi Jewish and 1/677 non-Finnish European as quoted), kidney cancer prevalence by variant class, and the male versus female relative risk ratio 2.79 in HLRCC-type carriers (RR 4.11 among all tested people). Checked in PMC full text October 2026.'
    },
    fhShuch: {
      title: 'Estimation of the carrier frequency of fumarate hydratase alterations and implications for kidney cancer risk in hereditary leiomyomatosis and renal cancer',
      label: 'Shuch et al. · Cancer 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10316675/',
      type: 'Population database analysis',
      note: 'Carrier frequency about 1 in 1,000 and low lifetime kidney cancer penetrance estimates.'
    },
    fhNccn: {
      title: 'Genetic testing and counselling for hereditary renal carcinoma: what do clinicians need to know?',
      label: 'Re et al. · Eur Urol Open Sci 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12630327/',
      type: 'Review',
      note: 'Table 1 reproduces the NCCN Kidney Cancer v3.2025 schedule: annual abdominal MRI (preferred) or CT from 8–10 years for HLRCC.'
    },
    fhDeficiency: {
      title: 'Fumarate hydratase deficiency',
      label: 'GeneReviews · FH deficiency 2026',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1506/',
      type: 'Clinical reference · updated June 2026',
      note: 'Recessive condition from two affected copies. Read through the Europe PMC summary.'
    }
  }
};
