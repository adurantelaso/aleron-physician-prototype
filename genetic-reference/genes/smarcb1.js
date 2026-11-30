
export default {
  symbol: 'SMARCB1',
  meta: {
    full: 'SWI/SNF related BAF chromatin remodeling complex subunit B1',
    sub: 'Schwannomatosis and rhabdoid tumors',
    tags: 'SMARCB1 INI1 SNF5 schwannomatosis schwannoma nerve sheath tumor neuropathic pain meningioma malignant peripheral nerve sheath tumor MPNST rhabdoid tumor predisposition syndrome RTPS1 atypical teratoid rhabdoid tumor Coffin-Siris'
  },
  genotype: 'Heterozygous',
  summary: 'Depending on the variant, one SMARCB1 copy causes rhabdoid tumor predisposition, a risk to infants, or schwannomatosis: multiple painful benign nerve sheath tumors, usually after age 30 years, with a small risk of meningioma and malignant change.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Lifetime risk (%)' } ],
    rows: [
      {
        id: 'schwannomas',
        name: 'Schwannomatosis: multiple schwannomas',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'meningioma',
        name: 'Meningioma, in SMARCB1-related schwannomatosis',
        women: { risk: '5%' },
        men: { risk: '5%' }
      },
      {
        id: 'mpnst',
        name: 'Malignant peripheral nerve sheath tumor',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'rhabdoid',
        name: 'Rhabdoid tumors, infancy and early childhood',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      }
    ],
    note: 'All rows pool both sexes. Meningioma: people with SMARCB1-related schwannomatosis, not every carrier.'
  },
  riskDetails: {
    notes: [
      'Schwannomatosis penetrance appears higher than with LZTR1, and loss-of-function variants are much rarer in population databases; prevalence is about 1 in 1.1 million. Rhabdoid tumors have occurred in schwannomatosis families.'
    ],
    sections: [
      {
        title: 'Schwannomatosis: multiple schwannomas',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Dominant with reduced penetrance. Usually diagnosed after age 30 years, presenting in the second to fourth decade with localized or diffuse pain or a painless mass. Schwannomas involve peripheral nerves in about 90% and spinal nerves in about 75% of affected people; vestibular schwannoma is rare, and bilateral vestibular schwannomas point to NF2 instead. Spinal ependymoma is reported. Under 20% have an affected parent.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Dominant with reduced penetrance. Usually diagnosed after age 30 years, presenting in the second to fourth decade with localized or diffuse pain or a painless mass. Schwannomas involve peripheral nerves in about 90% and spinal nerves in about 75% of affected people; vestibular schwannoma is rare, and bilateral vestibular schwannomas point to NF2 instead. Spinal ependymoma is reported. Under 20% have an affected parent.'
          }
        ],
        sources: [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn', 'smarcb1Kehrer', 'smarcb1Perrino' ]
      },
      {
        title: 'Meningioma, in SMARCB1-related schwannomatosis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 5% lifetime, against about 70% in NF2-related schwannomatosis. Among schwannomatosis genes, reported only with SMARCB1.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 5% lifetime, against about 70% in NF2-related schwannomatosis. Among schwannomatosis genes, reported only with SMARCB1.'
          }
        ],
        sources: [ 'smarcb1Perrino', 'smarcb1GeneReviewsSwn', 'smarcb1Ern' ]
      },
      {
        title: 'Malignant peripheral nerve sheath tumor',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Increased but not quantified: four cases in SMARCB1-related schwannomatosis by 2025, some without prior radiation. A risk mainly with SMARCB1 rather than LZTR1.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Increased but not quantified: four cases in SMARCB1-related schwannomatosis by 2025, some without prior radiation. A risk mainly with SMARCB1 rather than LZTR1.'
          }
        ],
        sources: [ 'smarcb1Perrino', 'smarcb1GeneReviewsSwn', 'smarcb1Ern' ]
      },
      {
        title: 'Rhabdoid tumors, infancy and early childhood',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Penetrance may be extremely high in a child who inherits a truncating rhabdoid-type variant. Median onset 20 months, over 70% before 12 months; 5-year survival 10–30%. Most rhabdoid-type variants arise de novo; adult carrier risk is not established.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Penetrance may be extremely high in a child who inherits a truncating rhabdoid-type variant. Median onset 20 months, over 70% before 12 months; 5-year survival 10–30%. Most rhabdoid-type variants arise de novo; adult carrier risk is not established.'
          }
        ],
        sources: [ 'smarcb1GeneReviewsRtps', 'smarcb1Actionability', 'smarcb1Aacr2017' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Hold the yearly pain and neurology review here; refer imaging and tumors.',
      summary: 'MRI through a schwannomatosis service, no radiotherapy, and early testing of infants.',
      steps: [
        {
          title: 'Confirm the variant and condition',
          decision: 'One gene causes infant rhabdoid tumors, adult schwannomatosis, or a developmental syndrome.',
          actions: [
            [
              'Truncating variant in exons 2–9',
              'Rhabdoid type. Adult schwannoma risk still applies; test any infant or young child in the family first.',
              [ 'smarcb1Perrino', 'smarcb1Kehrer', 'smarcb1Aacr2017' ]
            ],
            [
              'Non-truncating variant, or one at the 5′ or 3′ end',
              'Schwannomatosis type: follow this plan.',
              [ 'smarcb1Perrino', 'smarcb1Kehrer' ]
            ],
            [
              'C-terminal missense variant, or a report naming Coffin-Siris syndrome',
              'A developmental disorder, not tumor predisposition; refer to clinical genetics.',
              [ 'smarcb1Kehrer' ]
            ],
            [
              'Condition not stated',
              'Ask the laboratory and refer to clinical genetics before setting a schedule.',
              [ 'smarcb1Aacr2017', 'smarcb1Perrino' ]
            ]
          ]
        },
        {
          title: 'Review pain, neurology, and mood yearly',
          decision: 'Pain is the main burden of schwannomatosis.',
          actions: [
            [
              'Every year',
              'Pain history, full neurologic examination, a quality-of-life measure such as EQ-5D, and anxiety and depression screening.',
              [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn', 'smarcb1Perrino' ]
            ],
            [
              'Neuropathic pain',
              'A tricyclic antidepressant or gabapentinoid first; then an SSRI or another antiseizure drug. No long-term opioids. Refer to a pain specialist when first-line drugs fail.',
              [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn' ]
            ]
          ]
        },
        {
          title: 'Arrange MRI through a schwannomatosis service',
          decision: 'MRI, not PET or CT; the interval depends on the baseline. For a carrier found by panel screening, with no schwannoma or family history, baseline MRI is an extrapolation from ERN GENTURIS; interval imaging after a normal baseline is set with the specialist.',
          actions: [
            [
              'At diagnosis',
              'Brain MRI with thin slices through the internal auditory canals, spine MRI, and whole-body MRI.',
              [ 'smarcb1Ern', 'smarcb1Perrino' ]
            ],
            [
              'Tumors present',
              'MRI every 2–3 years unless symptoms change; at 12 months with a brain tumor. Small asymptomatic limb tumors under 1 cm may need no repeat.',
              [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn' ]
            ],
            [
              'Baseline normal',
              'No fixed interval: GeneReviews and AACR use 2–3 years; ClinGen describes longer intervals for healthy carrier parents. Set it with the specialist.',
              [ 'smarcb1GeneReviewsSwn', 'smarcb1Perrino', 'smarcb1Actionability' ]
            ],
            [
              'Localized pain or focal deficit without a known tumor',
              'Localized MRI with slices under 3 mm.',
              [ 'smarcb1Ern' ]
            ]
          ]
        },
        {
          title: 'Assess changing tumors for malignancy',
          decision: 'Malignant change makes SMARCB1 surveillance stricter than LZTR1.',
          actions: [
            [
              'Rapid growth, new weakness or numbness, or changed pain',
              'Urgent MRI and referral to a sarcoma or nerve sheath tumor center to exclude malignant peripheral nerve sheath tumor; FDG-PET may be added.',
              [ 'smarcb1Ern', 'smarcb1Perrino' ]
            ],
            [
              'Painful schwannoma uncontrolled by medication',
              'Refer to an experienced nerve sheath tumor surgeon for early resection if possible without deficit. Avoid repeat surgery at a site where pain persists.',
              [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn' ]
            ],
            [
              'Meningioma on MRI',
              'Refer to neurosurgery; treat as sporadic meningioma.',
              [ 'smarcb1GeneReviewsSwn' ]
            ]
          ]
        },
        {
          title: 'Avoid radiotherapy and DNA damage',
          decision: 'Radiation likely increases malignant transformation.',
          actions: [
            [
              'Any treatment plan',
              'Avoid radiotherapy unless a growing tumor cannot be treated otherwise; tell oncologists about the variant.',
              [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn', 'smarcb1Perrino' ]
            ],
            [
              'Ongoing',
              'Counsel against tobacco and excess UV exposure; avoid unnecessary CT.',
              [ 'smarcb1Actionability', 'smarcb1Perrino' ]
            ]
          ]
        },
        {
          title: 'Test the family, infants first',
          decision: 'An infant with a rhabdoid-type variant needs surveillance from birth.',
          actions: [
            [
              'Infants and children under 5 years',
              'Test without delay. Carriers need brain and spine MRI every 4–6 weeks to 6 months of age, then every 3 months to 5 years; abdominal and neck ultrasound every 3 months to 5 years, then every 6 months; and yearly whole-body MRI continuing after 5 years (AACR 2024), through pediatric oncology.',
              [ 'smarcb1Aacr2024', 'smarcb1GeneReviewsRtps', 'smarcb1Aacr2017' ]
            ],
            [
              'Older children',
              'Carriers start schwannomatosis imaging by age 10 years.',
              [ 'smarcb1Perrino' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer testing with counseling; each child has a 50% chance. Test young siblings even if parents test negative, because of gonadal mosaicism.',
              [ 'smarcb1Ern', 'smarcb1Aacr2024', 'smarcb1GeneReviewsSwn' ]
            ],
            [
              'Reproductive age',
              'Discuss transmission and prenatal and preimplantation testing.',
              [ 'smarcb1Ern' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Hold the yearly pain and neurology review here; refer imaging and tumors.',
      summary: 'MRI through a schwannomatosis service, no radiotherapy, and early testing of infants.',
      steps: [
        {
          title: 'Confirm the variant and condition',
          decision: 'One gene causes infant rhabdoid tumors, adult schwannomatosis, or a developmental syndrome.',
          actions: [
            [
              'Truncating variant in exons 2–9',
              'Rhabdoid type. Adult schwannoma risk still applies; test any infant or young child in the family first.',
              [ 'smarcb1Perrino', 'smarcb1Kehrer', 'smarcb1Aacr2017' ]
            ],
            [
              'Non-truncating variant, or one at the 5′ or 3′ end',
              'Schwannomatosis type: follow this plan.',
              [ 'smarcb1Perrino', 'smarcb1Kehrer' ]
            ],
            [
              'C-terminal missense variant, or a report naming Coffin-Siris syndrome',
              'A developmental disorder, not tumor predisposition; refer to clinical genetics.',
              [ 'smarcb1Kehrer' ]
            ],
            [
              'Condition not stated',
              'Ask the laboratory and refer to clinical genetics before setting a schedule.',
              [ 'smarcb1Aacr2017', 'smarcb1Perrino' ]
            ]
          ]
        },
        {
          title: 'Review pain, neurology, and mood yearly',
          decision: 'Pain is the main burden of schwannomatosis.',
          actions: [
            [
              'Every year',
              'Pain history, full neurologic examination, a quality-of-life measure such as EQ-5D, and anxiety and depression screening.',
              [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn', 'smarcb1Perrino' ]
            ],
            [
              'Neuropathic pain',
              'A tricyclic antidepressant or gabapentinoid first; then an SSRI or another antiseizure drug. No long-term opioids. Refer to a pain specialist when first-line drugs fail.',
              [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn' ]
            ]
          ]
        },
        {
          title: 'Arrange MRI through a schwannomatosis service',
          decision: 'MRI, not PET or CT; the interval depends on the baseline. For a carrier found by panel screening, with no schwannoma or family history, baseline MRI is an extrapolation from ERN GENTURIS; interval imaging after a normal baseline is set with the specialist.',
          actions: [
            [
              'At diagnosis',
              'Brain MRI with thin slices through the internal auditory canals, spine MRI, and whole-body MRI.',
              [ 'smarcb1Ern', 'smarcb1Perrino' ]
            ],
            [
              'Tumors present',
              'MRI every 2–3 years unless symptoms change; at 12 months with a brain tumor. Small asymptomatic limb tumors under 1 cm may need no repeat.',
              [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn' ]
            ],
            [
              'Baseline normal',
              'No fixed interval: GeneReviews and AACR use 2–3 years; ClinGen describes longer intervals for healthy carrier parents. Set it with the specialist.',
              [ 'smarcb1GeneReviewsSwn', 'smarcb1Perrino', 'smarcb1Actionability' ]
            ],
            [
              'Localized pain or focal deficit without a known tumor',
              'Localized MRI with slices under 3 mm.',
              [ 'smarcb1Ern' ]
            ]
          ]
        },
        {
          title: 'Assess changing tumors for malignancy',
          decision: 'Malignant change makes SMARCB1 surveillance stricter than LZTR1.',
          actions: [
            [
              'Rapid growth, new weakness or numbness, or changed pain',
              'Urgent MRI and referral to a sarcoma or nerve sheath tumor center to exclude malignant peripheral nerve sheath tumor; FDG-PET may be added.',
              [ 'smarcb1Ern', 'smarcb1Perrino' ]
            ],
            [
              'Painful schwannoma uncontrolled by medication',
              'Refer to an experienced nerve sheath tumor surgeon for early resection if possible without deficit. Avoid repeat surgery at a site where pain persists.',
              [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn' ]
            ],
            [
              'Meningioma on MRI',
              'Refer to neurosurgery; treat as sporadic meningioma.',
              [ 'smarcb1GeneReviewsSwn' ]
            ]
          ]
        },
        {
          title: 'Avoid radiotherapy and DNA damage',
          decision: 'Radiation likely increases malignant transformation.',
          actions: [
            [
              'Any treatment plan',
              'Avoid radiotherapy unless a growing tumor cannot be treated otherwise; tell oncologists about the variant.',
              [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn', 'smarcb1Perrino' ]
            ],
            [
              'Ongoing',
              'Counsel against tobacco and excess UV exposure; avoid unnecessary CT.',
              [ 'smarcb1Actionability', 'smarcb1Perrino' ]
            ]
          ]
        },
        {
          title: 'Test the family, infants first',
          decision: 'An infant with a rhabdoid-type variant needs surveillance from birth.',
          actions: [
            [
              'Infants and children under 5 years',
              'Test without delay. Carriers need brain and spine MRI every 4–6 weeks to 6 months of age, then every 3 months to 5 years; abdominal and neck ultrasound every 3 months to 5 years, then every 6 months; and yearly whole-body MRI continuing after 5 years (AACR 2024), through pediatric oncology.',
              [ 'smarcb1Aacr2024', 'smarcb1GeneReviewsRtps', 'smarcb1Aacr2017' ]
            ],
            [
              'Older children',
              'Carriers start schwannomatosis imaging by age 10 years.',
              [ 'smarcb1Perrino' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer testing with counseling; each child has a 50% chance. Test young siblings even if parents test negative, because of gonadal mosaicism.',
              [ 'smarcb1Ern', 'smarcb1Aacr2024', 'smarcb1GeneReviewsSwn' ]
            ],
            [
              'Reproductive age',
              'Discuss transmission and prenatal and preimplantation testing.',
              [ 'smarcb1Ern' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'A variant without a schwannoma does not meet the 2022 schwannomatosis criteria, which need a germline variant plus at least one pathologically confirmed schwannoma or hybrid nerve sheath tumor.',
    sources: [ 'smarcb1Criteria' ]
  },
  otherGuidance: null,
  closingNote: 'With established schwannomatosis, share the imaging plan and pain regimen with the neurofibromatosis clinic.',
  details: [
    {
      title: 'Severity',
      text: 'Schwannomas are benign, but chronic neuropathic pain can be disabling and is linked to anxiety and depression.',
      sources: [ 'smarcb1GeneReviewsSwn', 'smarcb1Ern' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Bevacizumab may be considered in specialist review for multiple rapidly enlarging inoperable tumors.',
      sources: [ 'smarcb1Ern', 'smarcb1GeneReviewsSwn' ]
    },
    {
      title: 'Association evidence',
      text: 'Established in GeneReviews, ERN GENTURIS, and the 2022 criteria. ClinGen actionability judged the adult rhabdoid evidence insufficient to score.',
      sources: [ 'smarcb1GeneReviewsSwn', 'smarcb1Ern', 'smarcb1Criteria', 'smarcb1Actionability' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic condition is described. Tumors arise when the second copy is lost in the tumor; schwannomas also need a separate NF2 change.',
    sources: [ 'smarcb1Kehrer' ]
  },
  notes: [
    'The schwannomatosis plan follows the ERN GENTURIS guideline (Evans et al., 2022), read in full, the 2025 AACR schwannomatosis update (Perrino et al.), and GeneReviews LZTR1- and SMARCB1-related schwannomatosis. Diagnostic criteria follow Plotkin et al. 2022, read through the Children’s Tumor Foundation summary because the journal full text was not accessible. Rhabdoid guidance follows the AACR 2017 statement, its 2024 update, ClinGen AC1024, and GeneReviews RTPS.',
    'GeneReviews chapters were read as Europe PMC abstracts because NCBI Bookshelf showed a bot check. The 2025 Kehrer-Sawatzki review was read as an abstract. No NCCN guidance covers SMARCB1 schwannomatosis.',
    'Interval guidance differs: ERN GENTURIS repeats imaging every 2–3 years when tumors are present; AACR alternates spine and whole-body MRI every 3 years. Neither sets a schedule for an adult carrier with a normal baseline. Figures are not remaining risk at the patient’s current age, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'smarcb1Ern',
    'smarcb1Perrino',
    'smarcb1GeneReviewsSwn',
    'smarcb1Criteria',
    'smarcb1Aacr2017',
    'smarcb1Aacr2024',
    'smarcb1Actionability',
    'smarcb1GeneReviewsRtps',
    'smarcb1Kehrer'
  ],
  sources: {
    smarcb1GeneReviewsSwn: {
      title: 'LZTR1- and SMARCB1-related schwannomatosis',
      label: 'GeneReviews · Schwannomatosis',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK487394/',
      type: 'Clinical reference',
      note: 'Dhamija, Plotkin, Gomes, Babovic-Vuksanovic. Read as the Europe PMC abstract. Presentation in the second to fourth decade; meningiomas only with SMARCB1; malignancy risk especially with SMARCB1; annual neurologic and pain assessment; brain and spine or whole-body MRI every 2–3 years from age 12 years; avoid radiation; fewer than 20% have an affected parent.'
    },
    smarcb1GeneReviewsRtps: {
      title: 'Rhabdoid tumor predisposition syndrome',
      label: 'GeneReviews · RTPS',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK469816/',
      type: 'Clinical reference · May 2022',
      note: 'Nemes et al. Read as the Europe PMC abstract. More than 70% present before 12 months; most SMARCB1 variants de novo; penetrance may be extremely high; childhood surveillance schedule.'
    },
    smarcb1Actionability: {
      title: 'Rhabdoid tumor predisposition syndrome: adult actionability summary (AC1024)',
      label: 'ClinGen · RTPS actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC1024',
      type: 'Evidence summary',
      note: 'SMARCB1 not scored for insufficient adult evidence. Median rhabdoid onset 20 months, 5-year survival 10–30%; healthy carrier parents offered surveillance at longer intervals; limit DNA-damaging exposures.'
    },
    smarcb1Aacr2017: {
      title: 'Cancer surveillance in Gorlin syndrome and rhabdoid tumor predisposition syndrome',
      label: 'AACR · Foulkes et al. 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7309678/',
      type: 'Consensus surveillance statement',
      note: 'Truncating SMARCB1 carriers: brain MRI and abdominal ultrasound every 3 months to age 5 years; no formal adult carrier surveillance; schwannomatosis variants may be hypomorphic; test relatives for the familial variant.'
    },
    smarcb1Aacr2024: {
      title: 'Update on cancer predisposition syndromes and surveillance guidelines for childhood brain tumors',
      label: 'AACR · Hansford et al. 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11147702/',
      type: 'Consensus surveillance update',
      note: 'Table 2, RTPS1 surveillance from birth: neurological examination and brain and spine MRI every 4–6 weeks (not less than every 2–3 months) to 6 months, then every 3 months to 5 years, and every 2–3 years after 10 years; clinical examination and abdominal and neck ultrasound every 3 months under 5 years, every 6 months from 5 years; whole-body MRI every 12 months, continuing after 5 years; other SMARCB1 tumors include cribriform neuroepithelial tumors; include presymptomatic carriers; test young siblings despite negative parents because of gonadal mosaicism.'
    },
    smarcb1Ern: {
      title: 'ERN GENTURIS clinical practice guidelines for the diagnosis, treatment, management and surveillance of people with schwannomatosis',
      label: 'ERN GENTURIS · Evans et al. 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9259735/',
      type: 'European clinical guideline',
      note: 'Baseline brain, spine, and whole-body MRI for SMARCB1; repeat every 2–3 years, at 12 months for brain tumors; exclude malignancy in a changing SMARCB1 tumor; annual pain, neurologic, quality-of-life, and psychological review; neuropathic drugs first line, no chronic opioids; radiotherapy only when unavoidable; 50% transmission.'
    },
    smarcb1Perrino: {
      title: 'Update on cancer and central nervous system tumor surveillance in pediatric NF2-, SMARCB1-, and LZTR1-related schwannomatosis',
      label: 'AACR · Perrino et al. 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12002630/',
      type: 'Consensus surveillance update',
      note: 'Imaging by age 10 years and lifelong; brain MRI every 3 years, spine and whole-body MRI alternating every 3 years; meningioma lifetime risk 5% in SMARCB1-related schwannomatosis; Table 1: schwannomas in peripheral nerves 90% and spinal nerves 75%, vestibular schwannoma rare, spinal ependymoma reported; four MPNST cases; truncating exon 2–9 variants in RTPS1 versus non-truncating 5′ or 3′ variants in schwannomatosis; prevalence about 1 in 1.1 million; avoid routine radiotherapy and CT.'
    },
    smarcb1Criteria: {
      title: 'Updated diagnostic criteria and nomenclature for neurofibromatosis type 2 and schwannomatosis: an international consensus recommendation',
      label: 'Plotkin et al. · Genet Med 2022',
      url: 'https://doi.org/10.1016/j.gim.2022.05.007',
      type: 'International diagnostic criteria',
      note: 'Read through the Children’s Tumor Foundation 2022 criteria summary. SMARCB1-related schwannomatosis requires at least one pathologically confirmed schwannoma or hybrid nerve sheath tumor plus a germline variant, or a shared variant in two tumors; reduced penetrance.'
    },
    smarcb1Kehrer: {
      title: 'SMARCB1-related schwannomatosis and other SMARCB1-associated phenotypes: clinical spectrum and molecular pathogenesis',
      label: 'Kehrer-Sawatzki and Cooper · Fam Cancer 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12343709/',
      type: 'Narrative review',
      note: 'Abstract read. Phenotype set by variant type and location; schwannomatosis usually diagnosed after age 30 years; Coffin-Siris variants cluster in the C-terminal domain; schwannomas need a somatic NF2 change.'
    }
  }
};
