
export default {
  symbol: 'SMARCA4',
  meta: {
    full: 'SWI/SNF related BAF chromatin remodeling complex subunit ATPase 4',
    sub: 'Rhabdoid tumor predisposition 2',
    tags: 'SMARCA4 BRG1 rhabdoid tumor predisposition syndrome RTPS2 small cell carcinoma of the ovary hypercalcemic type SCCOHT ovarian cancer oophorectomy atypical teratoid rhabdoid tumor Coffin-Siris'
  },
  genotype: 'Heterozygous loss-of-function variant',
  summary: 'A truncating or deleting variant gives women a high risk of small cell carcinoma of the ovary, hypercalcemic type (SCCOHT), an aggressive cancer of young women, and infant carriers a risk of rhabdoid tumors. Men carry no ovarian risk but pass the variant on.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Lifetime risk (%)' } ],
    rows: [
      {
        id: 'sccoht',
        name: 'Small cell carcinoma of the ovary, hypercalcemic type',
        women: { risk: '62% (implied 95% CI about 8–86%)', preliminary: true },
        men: null
      },
      {
        id: 'rhabdoid',
        name: 'Rhabdoid tumors, infancy and early childhood',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'uterine-sarcoma',
        name: 'SMARCA4-deficient uterine sarcoma',
        women: { risk: 'Not established', preliminary: true },
        men: null
      }
    ],
    note: 'SCCOHT: a single population estimate inferred from missing female carriers in UK Biobank (8 women, 18 men, enrolled at 40–69 years), not observed in follow-up; a 2023 conference abstract gives 20–30%. Rhabdoid risk applies to infants. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Most familial variants come from parents who never had cancer. SCCOHT has not been seen after age 60 years, or rhabdoid tumors after about 4 years of age.'
    ],
    sections: [
      {
        title: 'Small cell carcinoma of the ovary, hypercalcemic type',
        rows: [
          {
            label: 'Women',
            text: 'About 62%, inferred from missing female carriers in UK Biobank (survival to enrollment at ages 40–69 years): 8 of 210,182 women against 18 of 179,210 men (male-to-female OR 2.64, 95% CI 1.09–7.02). The implied 95% CI is about 8–86%, derived from the published OR interval; the authors report none. It assumes no other early, female-specific SMARCA4 disease. Another estimate, 20–30% for loss-of-function carriers, comes from a 2023 conference abstract (cited by PDQ). Neither figure comes from following unaffected carriers forward. Mean age at diagnosis 24 years (range 7 months to 56 years); hypercalcemia in about 60%. Long-term survival about 33% for stage I and 10–20% overall (PDQ: about 51% stage I, 24% stages II–IV). About 40% of patients carry a germline variant.'
          }
        ],
        sources: [ 'smarca4Wade', 'smarca4Pdq', 'smarca4Tischkowitz', 'smarca4Actionability' ]
      },
      {
        title: 'Rhabdoid tumors, infancy and early childhood',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Lower penetrance than SMARCB1; in 7 informative families, no member of the preceding generation was affected. None after 46 months of age. SMARCA4 accounts for about 5–15% of rhabdoid tumor predisposition.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Lower penetrance than SMARCB1; in 7 informative families, no member of the preceding generation was affected. None after 46 months of age. SMARCA4 accounts for about 5–15% of rhabdoid tumor predisposition.'
          }
        ],
        sources: [ 'smarca4Actionability', 'smarca4Tischkowitz', 'smarca4Aacr2017' ]
      },
      {
        title: 'SMARCA4-deficient uterine sarcoma',
        rows: [
          {
            label: 'Women',
            text: 'Rare and aggressive, in young women; 2 of 17 patients (12%) carried a germline variant.'
          }
        ],
        sources: [ 'smarca4Pdq' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Refer every adult woman to discuss risk-reducing salpingo-oophorectomy; coordinate interim ultrasound here.',
      summary: 'Ultrasound every 6 months bridges to surgery but is unproven.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Missense variants mostly cause Coffin-Siris syndrome.',
          actions: [
            [
              'Nonsense, frameshift, splice, or whole-exon deletion',
              'Rhabdoid tumor predisposition 2: this plan applies.',
              [ 'smarca4Pdq', 'smarca4Actionability' ]
            ],
            [
              'Missense or in-frame variant',
              'Ask the laboratory which condition it was classified for; refer to clinical genetics. ClinGen gives no surveillance recommendation for missense carriers, but missense variants have been found in SCCOHT, so variant type alone is not a reliable guide.',
              [ 'smarca4Actionability', 'smarca4Aacr2017' ]
            ],
            [
              'Report names Coffin-Siris syndrome',
              'A developmental disorder, usually de novo, without known rhabdoid tumor risk; manage through clinical genetics.',
              [ 'smarca4Pdq' ]
            ]
          ]
        },
        {
          title: 'Refer for risk-reducing surgery',
          decision: 'Removing both ovaries and tubes is the only prevention; refer every adult woman now for that discussion. With SCCOHT in the family it is recommended; after an incidental finding it is a shared decision.',
          actions: [
            [
              'SCCOHT in the family',
              'Refer to gynecologic oncology and clinical genetics; the SCCOHT consortium recommends risk-reducing salpingo-oophorectomy.',
              [ 'smarca4Tischkowitz', 'smarca4Wade' ]
            ],
            [
              'Incidental finding, no personal or family SCCOHT',
              'Refer for a shared decision. The consortium urges extreme caution; ClinGen finds evidence insufficient to mandate surgery on genotype alone.',
              [ 'smarca4Tischkowitz', 'smarca4Actionability' ]
            ],
            [
              'Timing',
              'After puberty (AACR 2017, ClinGen), early adulthood (Wade 2025), or after family planning (GeneReviews). Individualize by family history, age, and reproductive plans.',
              [ 'smarca4Aacr2017', 'smarca4Actionability', 'smarca4Wade', 'smarca4GeneReviews' ]
            ],
            [
              'Before surgery',
              'Discuss surgical menopause and estrogen replacement. Refer to reproductive endocrinology for fertility preservation (oocyte cryopreservation, preimplantation testing), which is uncertain because SCCOHT may arise from germ cells.',
              [ 'smarca4Tischkowitz', 'smarca4Pdq' ]
            ]
          ]
        },
        {
          title: 'Offer interim pelvic ultrasound',
          decision: 'A bridge to surgery, not an alternative; not shown to prevent SCCOHT death.',
          actions: [
            [
              'From diagnosis until surgery',
              'Abdominal and pelvic ultrasound every 6 months.',
              [ 'smarca4Aacr2024', 'smarca4GeneReviews', 'smarca4Actionability' ]
            ],
            [
              'When offering it',
              'Ultrasound is not validated in carriers, and the SCCOHT consortium does not recommend surveillance.',
              [ 'smarca4Tischkowitz', 'smarca4Pdq' ]
            ],
            [
              'Age 60 years and over',
              'Reconsider surveillance; SCCOHT has not been reported after 60 years.',
              [ 'smarca4Actionability', 'smarca4Aacr2017' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms the same week',
          decision: 'SCCOHT grows fast.',
          actions: [
            [
              'Abdominal or pelvic pain, distension, or a palpable mass',
              'Urgent pelvic ultrasound and gynecologic oncology referral.',
              [ 'smarca4Tischkowitz' ]
            ],
            [ 'Unexplained hypercalcemia', 'Image the pelvis.', [ 'smarca4Tischkowitz' ] ]
          ]
        },
        {
          title: 'Limit DNA-damaging exposures',
          decision: 'Advised in rhabdoid tumor predisposition.',
          actions: [ [ 'Ongoing', 'Counsel against tobacco and excess UV exposure.', [ 'smarca4Actionability' ] ] ]
        },
        {
          title: 'Test the family',
          decision: 'Female relatives face the ovarian risk; infants face rhabdoid tumor risk.',
          actions: [
            [
              'Sisters, mother, and adult daughters',
              'Offer familial variant testing with genetic counseling.',
              [ 'smarca4Tischkowitz', 'smarca4GeneReviews' ]
            ],
            [
              'Infants and young children of a carrier',
              'Test early; carriers under 5 years need rhabdoid tumor surveillance through pediatric oncology, and girls continue abdominal and pelvic ultrasound every 6 months after 5 years.',
              [ 'smarca4Aacr2024', 'smarca4GeneReviews', 'smarca4Pdq' ]
            ],
            [
              'Planning pregnancy',
              'Each child has a 50% chance; offer counseling on prenatal and preimplantation testing.',
              [ 'smarca4GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'No screening for him; arrange testing of children and female relatives.',
      summary: 'The finding matters for daughters, sisters, and infants who inherit it.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Cancer risk attaches to truncating variants and deletions.',
          actions: [
            [
              'Nonsense, frameshift, splice, or whole-exon deletion',
              'Rhabdoid tumor predisposition 2: this plan applies.',
              [ 'smarca4Pdq', 'smarca4Actionability' ]
            ],
            [
              'Missense or in-frame variant, or Coffin-Siris syndrome named',
              'Ask the laboratory which condition it was classified for; refer to clinical genetics.',
              [ 'smarca4Actionability', 'smarca4Pdq' ]
            ]
          ]
        },
        {
          title: 'Explain the result for him',
          decision: 'No adult cancer screening is recommended for male carriers.',
          actions: [
            [
              'At disclosure',
              'No SCCOHT risk, and his rhabdoid tumor risk window has passed. Counsel against tobacco and excess UV exposure.',
              [ 'smarca4Tischkowitz', 'smarca4Actionability' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each daughter has a 50% chance of inheriting the ovarian risk.',
          actions: [
            [
              'Daughters, sisters, and mother',
              'Offer familial variant testing with genetic counseling; female carriers follow the women’s plan.',
              [ 'smarca4Tischkowitz', 'smarca4GeneReviews' ]
            ],
            [
              'Infants and young children',
              'Offer early testing; carriers under 5 years need rhabdoid tumor surveillance through pediatric oncology.',
              [ 'smarca4Aacr2024', 'smarca4Pdq' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Offer counseling on prenatal and preimplantation testing.',
              [ 'smarca4GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Thoracic SMARCA4-deficient undifferentiated tumors occur mainly in male smokers, are not germline-linked, and need no lung screening. Neuroblastoma is reported in carrier children; no routine screening.',
    sources: [ 'smarca4Pdq', 'smarca4Aacr2024' ]
  },
  otherGuidance: null,
  closingNote: 'After an SCCOHT diagnosis, care belongs with gynecologic oncology.',
  details: [
    {
      title: 'Severity',
      text: 'Rhabdoid tumors in infancy have 5-year survival of about 10–30%.',
      sources: [ 'smarca4Tischkowitz', 'smarca4Actionability' ]
    },
    {
      title: 'Association evidence',
      text: 'More than 95% of SCCOHT tumors carry SMARCA4 inactivation. ClinGen rates actionability limited because the benefit of surveillance and surgery is unproven.',
      sources: [ 'smarca4Tischkowitz', 'smarca4Pdq', 'smarca4Actionability' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic condition is described. SCCOHT and rhabdoid tumors arise when the second copy is lost in the tumor.',
    sources: [ 'smarca4GeneReviews', 'smarca4Tischkowitz' ]
  },
  notes: [
    'No single guideline governs adult SMARCA4 carriers. This page combines the 2020 International SCCOHT Consortium recommendations (Tischkowitz et al.), the AACR 2017 statement and its 2024 brain tumor update, the ClinGen adult actionability report AC1024, the NCI PDQ summary (March 2025), and GeneReviews (Nemes et al., 2022). They disagree on surgery timing and on whether ultrasound is worth offering; the plan shows both positions.',
    'Read secondhand or in part: GeneReviews as its Europe PMC abstract because NCBI Bookshelf showed a bot check; Wade 2025 as its abstract; the 20–30% penetrance figure from a 2023 conference abstract cited by PDQ; the NCCN position on SMARCA4 oophorectomy only as cited by ClinGen AC1024, since nccn.org needs a login.',
    'Penetrance comes from small, selected families and one indirect population estimate. Figures are lifetime estimates, not remaining risk at the patient’s current age; risk effectively ends near age 60 years. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'smarca4Tischkowitz',
    'smarca4Aacr2017',
    'smarca4Aacr2024',
    'smarca4Actionability',
    'smarca4Pdq',
    'smarca4GeneReviews',
    'smarca4Wade'
  ],
  sources: {
    smarca4GeneReviews: {
      title: 'Rhabdoid tumor predisposition syndrome',
      label: 'GeneReviews · RTPS',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK469816/',
      type: 'Clinical reference · May 2022',
      note: 'Nemes et al. Read as the Europe PMC abstract. Risk-reducing salpingo-oophorectomy may be discussed after family planning in SMARCA4 carriers; abdominal and pelvic ultrasound every 6 months for SCCOHT risk; childhood surveillance schedule; 50% transmission; incomplete SMARCA4 penetrance.'
    },
    smarca4Actionability: {
      title: 'Rhabdoid tumor predisposition syndrome: adult actionability summary (AC1024)',
      label: 'ClinGen · RTPS actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC1024',
      type: 'Evidence summary',
      note: 'Literature search March 2021. SMARCA4 limited actionability. Consider oophorectomy after puberty, individualized; evidence insufficient to mandate it on genotype alone; abdominal ultrasound every 6 months may be justified; no surveillance for missense variants; SCCOHT not seen after 60 years; median SCCOHT onset 24 years, survival about 33%; limit tobacco and UV.'
    },
    smarca4Aacr2017: {
      title: 'Cancer surveillance in Gorlin syndrome and rhabdoid tumor predisposition syndrome',
      label: 'AACR · Foulkes et al. 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7309678/',
      type: 'Consensus surveillance statement',
      note: 'Oophorectomy to be considered after puberty, individualized; abdominal ultrasound every 6 months possibly justified; screening may change after 60 years; mutation type not a reliable guide to SMARCA4 risk; lower rhabdoid penetrance than SMARCB1.'
    },
    smarca4Aacr2024: {
      title: 'Update on cancer predisposition syndromes and surveillance guidelines for childhood brain tumors',
      label: 'AACR · Hansford et al. 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11147702/',
      type: 'Consensus surveillance update',
      note: 'Rhabdoid tumor surveillance from birth to 5 years; for female SMARCA4 carriers, abdominal and pelvic ultrasound every 6 months after age 5 years; discussion of risk-reducing salpingo-oophorectomy without set timing; no routine neuroblastoma screening.'
    },
    smarca4Tischkowitz: {
      title: 'Small-cell carcinoma of the ovary, hypercalcemic type: genetics, new treatment targets, and current management guidelines',
      label: 'SCCOHT Consortium · Tischkowitz et al. 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7415570/',
      type: 'Consensus management review',
      note: 'Risk-reducing salpingo-oophorectomy recommended for unaffected adult carriers with a positive family history, with extreme caution for incidental findings; surveillance not recommended as unproven; counseling on menopause and fertility; mean age 23.9 years; about 60% hypercalcemia; about 33% stage I survival; 43% germline in one series; male carriers do not develop SCCOHT.'
    },
    smarca4Wade: {
      title: 'Using cancer phenotype sex-specificity to enable unbiased penetrance estimation of SMARCA4 pathogenic variants for SCCOHT',
      label: 'Wade et al. · Genet Med 2025',
      url: 'https://doi.org/10.1016/j.gim.2024.101287',
      type: 'Population cohort analysis',
      note: 'Abstract read (Europe PMC). UK Biobank carriers 8 of 210,182 women and 18 of 179,210 men; male-to-female OR 2.64 (95% CI 1.09–7.02), implying 62% penetrance for SCCOHT, given no other female-specific early morbid SMARCA4 disease; supports oophorectomy in early adulthood. Penetrance = 1 − 1/OR, so the OR interval implies about 8% to 86%; no penetrance interval is reported.'
    },
    smarca4Pdq: {
      title: 'Rhabdoid tumor predisposition syndrome type 2 (PDQ), health professional version',
      label: 'NCI PDQ · RTPS2 2025',
      url: 'https://www.cancer.gov/publications/pdq/information-summaries/genetics/rtps2-hp-pdq',
      type: 'Evidence summary · March 2025',
      note: 'Loss-of-function variants cause RTPS2, missense variants Coffin-Siris syndrome; about 40% of SCCOHT germline; stage-specific survival; 20–30% penetrance abstract (Weyandt 2023); ultrasound not validated; fertility preservation uncertain; uterine sarcoma and thoracic tumors; male and child testing.'
    }
  }
};
