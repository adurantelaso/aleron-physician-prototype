
export default {
  symbol: 'LZTR1',
  meta: {
    full: 'leucine zipper like post translational regulator 1',
    sub: 'Schwannomatosis and Noonan syndrome',
    tags: 'LZTR1 schwannomatosis schwannoma vestibular schwannoma neuropathic pain nerve sheath tumor Noonan syndrome RASopathy pulmonary valve stenosis hypertrophic cardiomyopathy recessive carrier'
  },
  genotype: 'Heterozygous',
  summary: 'Most LZTR1 results are loss-of-function variants that predispose to schwannomatosis, benign nerve sheath tumors that can cause chronic pain, but a carrier with no personal or family history has well under a 1% chance of disease. A minority of variants cause dominant Noonan syndrome, and loss-of-function carriers also carry recessive Noonan syndrome.',
  table: {
    caption: 'Tumor and syndrome risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk (%)' } ],
    rows: [
      {
        id: 'swn-incidental',
        name: 'Schwannomatosis, no personal or family history',
        women: { risk: '<1%' },
        men: { risk: '<1%' }
      },
      {
        id: 'swn-family',
        name: 'Schwannomatosis, family with schwannomatosis',
        women: { risk: '40–50%', preliminary: true },
        men: { risk: '40–50%', preliminary: true }
      },
      {
        id: 'vs',
        name: 'Unilateral vestibular schwannoma, in LZTR1-related schwannomatosis',
        women: { risk: '≈10%' },
        men: { risk: '≈10%' }
      },
      {
        id: 'noonan',
        name: 'Noonan syndrome, dominant-acting variant',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      }
    ],
    note: 'Lifetime risk for carriers in the first two rows; frequency among diagnosed patients in the third. All rows pool both sexes. † Rough expert estimate.'
  },
  riskDetails: {
    notes: [
      'Loss-of-function LZTR1 variants occur in about 1 in 310 people (gnomAD), while schwannomatosis affects about 1 in 69,000 births and LZTR1 explains roughly 27–30% of it, so most carriers found by testing never develop a schwannoma.'
    ],
    sections: [
      {
        title: 'Schwannomatosis, carrier with no personal or family history',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Likely well below 1%, from population variant frequency against disease incidence. The variant is incidental and does not establish LZTR1-related schwannomatosis.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Likely well below 1%, from population variant frequency against disease incidence. The variant is incidental and does not establish LZTR1-related schwannomatosis.'
          }
        ],
        sources: [ 'lztr1Ern', 'lztr1Perrino' ]
      },
      {
        title: 'Schwannomatosis, carrier in a family with schwannomatosis',
        rows: [
          {
            label: 'Women',
            text: 'Not established; possibly 40–50% (sexes pooled). Onset usually in the second to fourth decade, with localized or diffuse pain or a painless mass. LZTR1-related schwannomatosis occurs in about 1 in 527,000 live births; about 30% of cases without a family history are de novo.'
          },
          {
            label: 'Men',
            text: 'Not established; possibly 40–50% (sexes pooled). Onset usually in the second to fourth decade, with localized or diffuse pain or a painless mass. LZTR1-related schwannomatosis occurs in about 1 in 527,000 live births; about 30% of cases without a family history are de novo.'
          }
        ],
        sources: [ 'lztr1Ern', 'lztr1GeneReviewsSwn', 'lztr1Perrino' ]
      },
      {
        title: 'Unilateral vestibular schwannoma, in LZTR1-related schwannomatosis',
        rows: [
          {
            label: 'Women',
            text: 'About 10% (sexes pooled). A one-sided vestibular schwannoma does not exclude the diagnosis; bilateral tumors point to NF2-related schwannomatosis.'
          },
          {
            label: 'Men',
            text: 'About 10% (sexes pooled). A one-sided vestibular schwannoma does not exclude the diagnosis; bilateral tumors point to NF2-related schwannomatosis.'
          }
        ],
        sources: [ 'lztr1Ern', 'lztr1Perrino' ]
      },
      {
        title: 'Noonan syndrome, dominant-acting variant',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: LZTR1 causes about 8% of Noonan syndrome, through specific variants rather than ordinary loss-of-function alleles. In Noonan syndrome overall: congenital heart disease 50–80%, pulmonary valve stenosis 20–50%, hypertrophic cardiomyopathy 20–30%; pulmonary valve stenosis is the most common LZTR1 lesion. Risk for an adult carrier without features is not established.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: LZTR1 causes about 8% of Noonan syndrome, through specific variants rather than ordinary loss-of-function alleles. In Noonan syndrome overall: congenital heart disease 50–80%, pulmonary valve stenosis 20–50%, hypertrophic cardiomyopathy 20–30%; pulmonary valve stenosis is the most common LZTR1 lesion. Risk for an adult carrier without features is not established.'
          }
        ],
        sources: [ 'lztr1Perrino', 'lztr1Noonan', 'lztr1Jaouadi' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Review history and symptoms here; refer imaging only on indication.',
      summary: 'No MRI without a personal history, family history, or symptoms.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'The variant decides schwannomatosis, dominant Noonan syndrome, or recessive carrier status.',
          actions: [
            [
              'Loss-of-function variant reported for schwannomatosis',
              'Schwannomatosis predisposition and recessive Noonan carrier status; follow this plan.',
              [ 'lztr1Perrino', 'lztr1Johnston' ]
            ],
            [
              'Variant reported for dominant Noonan syndrome',
              'Use the Noonan step below and refer to clinical genetics.',
              [ 'lztr1Noonan', 'lztr1Perrino' ]
            ],
            [
              'Condition not named',
              'Ask the laboratory which condition the variant was classified for.',
              [ 'lztr1Perrino', 'lztr1Noonan' ]
            ]
          ]
        },
        {
          title: 'Take the imaging history',
          decision: 'History and symptoms, not the gene alone, justify MRI.',
          actions: [
            [
              'No schwannoma, no family history of schwannomas, and no symptoms',
              'No MRI; the risk is likely well below 1%. Explain that the result is not a diagnosis of schwannomatosis.',
              [ 'lztr1Ern', 'lztr1Perrino', 'lztr1Criteria' ]
            ],
            [
              'A schwannoma, a relative with schwannomatosis, or unexplained nerve pain or a mass',
              'Refer to a schwannomatosis or neurofibromatosis service for baseline imaging.',
              [ 'lztr1Ern', 'lztr1Perrino' ]
            ]
          ]
        },
        {
          title: 'Review symptoms every year',
          decision: 'New pain, a lump, numbness, or hearing change moves a carrier into imaging.',
          actions: [
            [
              'Every year',
              'Ask about localized or diffuse pain, new lumps, numbness, weakness, hearing loss, or tinnitus; examine as indicated.',
              [ 'lztr1Ern', 'lztr1GeneReviewsSwn' ]
            ],
            [ 'Localized pain or a focal deficit', 'Localized MRI with slices under 3 mm.', [ 'lztr1Ern' ] ],
            [
              'Neuropathic pain',
              'Tricyclic antidepressant or gabapentinoid first; then an SSRI or another antiseizure drug. No long-term opioids.',
              [ 'lztr1Ern' ]
            ]
          ]
        },
        {
          title: 'Image on the schwannomatosis schedule',
          decision: 'Only for a carrier with a schwannoma, an affected relative, or symptoms. Use MRI, not PET or CT.',
          actions: [
            [
              'Baseline, at diagnosis or age 10 years, whichever is later',
              'Brain MRI with slices of 3 mm or less, ideally 1 mm, through the internal auditory canals, plus spine and whole-body MRI.',
              [ 'lztr1Ern', 'lztr1Perrino' ]
            ],
            [
              'Relative with schwannomatosis, baseline clear',
              'Brain MRI with internal auditory canals every 3 years, alternating spine and whole-body MRI every 3 years alongside it (AACR 2025), with the yearly symptom review; GeneReviews uses every 2–3 years; ERN GENTURIS images molecularly confirmed relatives from age 12–14 years. Image sooner for new symptoms.',
              [ 'lztr1Perrino', 'lztr1GeneReviewsSwn', 'lztr1Ern' ]
            ],
            [
              'Tumors present',
              'Repeat MRI every 2–3 years unless symptoms change; at 12 months with a brain tumor.',
              [ 'lztr1Ern', 'lztr1GeneReviewsSwn', 'lztr1Perrino' ]
            ],
            [
              'Every year once diagnosed',
              'Pain history, neurologic examination, a quality-of-life measure, and assessment of anxiety and depression.',
              [ 'lztr1Ern', 'lztr1GeneReviewsSwn' ]
            ],
            [
              'Painful schwannoma not controlled by medication',
              'Refer to a surgeon experienced in nerve sheath tumors; early resection when possible without deficit.',
              [ 'lztr1Ern', 'lztr1Perrino' ]
            ]
          ]
        },
        {
          title: 'Avoid radiotherapy where possible',
          decision: 'Radiation likely raises the risk of malignant change.',
          actions: [
            [
              'Any schwannoma treatment plan',
              'Radiotherapy only for a growing tumor that cannot be treated otherwise.',
              [ 'lztr1Ern', 'lztr1GeneReviewsSwn' ]
            ]
          ]
        },
        {
          title: 'Check the heart in Noonan syndrome',
          decision: 'Adults need periodic cardiac review and bleeding precautions.',
          actions: [
            [
              'At diagnosis',
              'Examine for Noonan features and obtain an ECG and echocardiogram; refer to cardiology for structural disease or hypertrophic cardiomyopathy.',
              [ 'lztr1Noonan', 'lztr1Jaouadi' ]
            ],
            [
              'Adults, ongoing',
              'Cardiac evaluation at least every 5 years, or as clinically indicated.',
              [ 'lztr1Noonan' ]
            ],
            [
              'Before any surgery, or with a bleeding history',
              'Take a bleeding history, check a CBC with differential, and consider coagulation factor testing. Avoid aspirin.',
              [ 'lztr1Noonan' ]
            ],
            [
              'Pregnancy',
              'Refer to an adult congenital heart program, and to hematology with a bleeding history.',
              [ 'lztr1Noonan' ]
            ]
          ]
        },
        {
          title: 'Counsel relatives and partners',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Relatives with schwannomas, nerve pain, or a mass',
              'Offer testing for the familial variant with genetic counseling.',
              [ 'lztr1Ern', 'lztr1GeneReviewsSwn' ]
            ],
            [
              'Asymptomatic relatives',
              'Testing is possible, but a positive result without history or symptoms does not lead to imaging; explain the reduced penetrance first.',
              [ 'lztr1Ern' ]
            ],
            [
              'Planning pregnancy',
              'Offer the partner LZTR1 testing. If both carry a pathogenic variant, each pregnancy has a 25% chance of recessive Noonan syndrome; offer prenatal and preimplantation testing.',
              [ 'lztr1Noonan', 'lztr1Johnston', 'lztr1Ern' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Review history and symptoms here; refer imaging only on indication.',
      summary: 'No MRI without a personal history, family history, or symptoms.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'The variant decides schwannomatosis, dominant Noonan syndrome, or recessive carrier status.',
          actions: [
            [
              'Loss-of-function variant reported for schwannomatosis',
              'Schwannomatosis predisposition and recessive Noonan carrier status; follow this plan.',
              [ 'lztr1Perrino', 'lztr1Johnston' ]
            ],
            [
              'Variant reported for dominant Noonan syndrome',
              'Use the Noonan step below and refer to clinical genetics.',
              [ 'lztr1Noonan', 'lztr1Perrino' ]
            ],
            [
              'Condition not named',
              'Ask the laboratory which condition the variant was classified for.',
              [ 'lztr1Perrino', 'lztr1Noonan' ]
            ]
          ]
        },
        {
          title: 'Take the imaging history',
          decision: 'History and symptoms, not the gene alone, justify MRI.',
          actions: [
            [
              'No schwannoma, no family history of schwannomas, and no symptoms',
              'No MRI; the risk is likely well below 1%. Explain that the result is not a diagnosis of schwannomatosis.',
              [ 'lztr1Ern', 'lztr1Perrino', 'lztr1Criteria' ]
            ],
            [
              'A schwannoma, a relative with schwannomatosis, or unexplained nerve pain or a mass',
              'Refer to a schwannomatosis or neurofibromatosis service for baseline imaging.',
              [ 'lztr1Ern', 'lztr1Perrino' ]
            ]
          ]
        },
        {
          title: 'Review symptoms every year',
          decision: 'New pain, a lump, numbness, or hearing change moves a carrier into imaging.',
          actions: [
            [
              'Every year',
              'Ask about localized or diffuse pain, new lumps, numbness, weakness, hearing loss, or tinnitus; examine as indicated.',
              [ 'lztr1Ern', 'lztr1GeneReviewsSwn' ]
            ],
            [ 'Localized pain or a focal deficit', 'Localized MRI with slices under 3 mm.', [ 'lztr1Ern' ] ],
            [
              'Neuropathic pain',
              'Tricyclic antidepressant or gabapentinoid first; then an SSRI or another antiseizure drug. No long-term opioids.',
              [ 'lztr1Ern' ]
            ]
          ]
        },
        {
          title: 'Image on the schwannomatosis schedule',
          decision: 'Only for a carrier with a schwannoma, an affected relative, or symptoms. Use MRI, not PET or CT.',
          actions: [
            [
              'Baseline, at diagnosis or age 10 years, whichever is later',
              'Brain MRI with slices of 3 mm or less, ideally 1 mm, through the internal auditory canals, plus spine and whole-body MRI.',
              [ 'lztr1Ern', 'lztr1Perrino' ]
            ],
            [
              'Relative with schwannomatosis, baseline clear',
              'Brain MRI with internal auditory canals every 3 years, alternating spine and whole-body MRI every 3 years alongside it (AACR 2025), with the yearly symptom review; GeneReviews uses every 2–3 years; ERN GENTURIS images molecularly confirmed relatives from age 12–14 years. Image sooner for new symptoms.',
              [ 'lztr1Perrino', 'lztr1GeneReviewsSwn', 'lztr1Ern' ]
            ],
            [
              'Tumors present',
              'Repeat MRI every 2–3 years unless symptoms change; at 12 months with a brain tumor.',
              [ 'lztr1Ern', 'lztr1GeneReviewsSwn', 'lztr1Perrino' ]
            ],
            [
              'Every year once diagnosed',
              'Pain history, neurologic examination, a quality-of-life measure, and assessment of anxiety and depression.',
              [ 'lztr1Ern', 'lztr1GeneReviewsSwn' ]
            ],
            [
              'Painful schwannoma not controlled by medication',
              'Refer to a surgeon experienced in nerve sheath tumors; early resection when possible without deficit.',
              [ 'lztr1Ern', 'lztr1Perrino' ]
            ]
          ]
        },
        {
          title: 'Avoid radiotherapy where possible',
          decision: 'Radiation likely raises the risk of malignant change.',
          actions: [
            [
              'Any schwannoma treatment plan',
              'Radiotherapy only for a growing tumor that cannot be treated otherwise.',
              [ 'lztr1Ern', 'lztr1GeneReviewsSwn' ]
            ]
          ]
        },
        {
          title: 'Check the heart in Noonan syndrome',
          decision: 'Adults need periodic cardiac review and bleeding precautions.',
          actions: [
            [
              'At diagnosis',
              'Examine for Noonan features and obtain an ECG and echocardiogram; refer to cardiology for structural disease or hypertrophic cardiomyopathy.',
              [ 'lztr1Noonan', 'lztr1Jaouadi' ]
            ],
            [
              'Adults, ongoing',
              'Cardiac evaluation at least every 5 years, or as clinically indicated.',
              [ 'lztr1Noonan' ]
            ],
            [
              'Before any surgery, or with a bleeding history',
              'Take a bleeding history, check a CBC with differential, and consider coagulation factor testing. Avoid aspirin.',
              [ 'lztr1Noonan' ]
            ]
          ]
        },
        {
          title: 'Counsel relatives and partners',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Relatives with schwannomas, nerve pain, or a mass',
              'Offer testing for the familial variant with genetic counseling.',
              [ 'lztr1Ern', 'lztr1GeneReviewsSwn' ]
            ],
            [
              'Asymptomatic relatives',
              'Testing is possible, but a positive result without history or symptoms does not lead to imaging; explain the reduced penetrance first.',
              [ 'lztr1Ern' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Offer the partner LZTR1 testing. If both carry a pathogenic variant, each pregnancy has a 25% chance of recessive Noonan syndrome; offer prenatal and preimplantation testing.',
              [ 'lztr1Noonan', 'lztr1Johnston', 'lztr1Ern' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No meningioma or malignant nerve sheath tumor screening; neither has been reported with LZTR1.',
    sources: [ 'lztr1Perrino' ]
  },
  otherGuidance: null,
  closingNote: 'With established schwannomatosis or Noonan syndrome, coordinate imaging, pain, and cardiac care with the specialist clinic.',
  details: [
    {
      title: 'Severity',
      text: 'Schwannomas are benign; the main burden is chronic neuropathic pain, sometimes disabling and linked to anxiety and depression.',
      sources: [ 'lztr1GeneReviewsSwn', 'lztr1Perrino' ]
    },
    {
      title: 'Diagnosis',
      text: 'Under the 2022 international criteria, diagnosis requires a germline variant plus at least one pathologically confirmed schwannoma or hybrid nerve sheath tumor, or a shared LZTR1 variant in two tumors.',
      sources: [ 'lztr1Criteria', 'lztr1Perrino' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Multimodal pain management with a pain specialist or neurologist, mental health support as needed, and surgery for uncontrolled localized pain or a neurologic deficit.',
      sources: [ 'lztr1GeneReviewsSwn', 'lztr1Ern' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-variant plan on this page. Two affected copies cause recessive Noonan syndrome, ranging from mild to lethal, with hypertrophic cardiomyopathy more often than in the dominant form. Carrier parents are usually unaffected or mildly affected. The schwannomatosis figures and plan on this page do not describe recessive Noonan syndrome. Refer to clinical genetics and cardiology.',
    sources: [ 'lztr1Johnston', 'lztr1Noonan', 'lztr1Jaouadi' ]
  },
  notes: [
    'The schwannomatosis plan follows the ERN GENTURIS guideline (Evans et al., 2022), read in full, and the 2025 AACR schwannomatosis update (Perrino et al.), which agree that an incidental carrier without history or symptoms should not be imaged. GeneReviews schedules imaging every 2–3 years from age 12 years for people with LZTR1-related schwannomatosis; this page applies that schedule only once the history gate is met. Diagnostic criteria follow Plotkin et al. 2022, read through the Children’s Tumor Foundation summary.',
    'Read secondhand or in part: GeneReviews LZTR1- and SMARCB1-related schwannomatosis and GeneReviews Noonan syndrome as Europe PMC abstracts because NCBI Bookshelf showed a bot check; Johnston 2018 and Jaouadi 2026 as abstracts. Noonan heart-defect frequencies are for Noonan syndrome overall, not LZTR1 alone.',
    'The 40–50% family penetrance is the guideline’s rough estimate, not a measured figure. Figures are not remaining risk at the patient’s current age, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'lztr1Ern',
    'lztr1Perrino',
    'lztr1GeneReviewsSwn',
    'lztr1Criteria',
    'lztr1Noonan',
    'lztr1Johnston',
    'lztr1Jaouadi'
  ],
  sources: {
    lztr1Ern: {
      title: 'ERN GENTURIS clinical practice guidelines for the diagnosis, treatment, management and surveillance of people with schwannomatosis',
      label: 'ERN GENTURIS · Evans et al. 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9259735/',
      type: 'European clinical guideline',
      note: 'Incidental LZTR1 carriers without history or symptoms should not have MRI, risk likely well below 1%; loss-of-function frequency about 1 in 310; penetrance perhaps 40–50%; vestibular schwannoma in about 10%; baseline thin-slice brain, spine, and whole-body MRI; repeat every 2–3 years; annual pain, neurologic, and psychological review; pain drugs; radiotherapy only when unavoidable; 50% transmission.'
    },
    lztr1Perrino: {
      title: 'Update on cancer and central nervous system tumor surveillance in pediatric NF2-, SMARCB1-, and LZTR1-related schwannomatosis',
      label: 'AACR · Perrino et al. 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12002630/',
      type: 'Consensus surveillance update',
      note: 'Incidental LZTR1 carriers should not undergo surveillance imaging (risk below 1%); variant alone not diagnostic; incidence about 1 in 527,000 births; baseline at diagnosis or age 10 years, whichever is later; then brain MRI with internal auditory canals every 3 years from age 13 years or 3 years after baseline, spine MRI and whole-body MRI alternating every 3 years, annual neurologic and pain examination; no meningioma or MPNST reported with LZTR1; LZTR1 about 8% of Noonan syndrome; loss-of-function variants contribute to recessive Noonan syndrome.'
    },
    lztr1GeneReviewsSwn: {
      title: 'LZTR1- and SMARCB1-related schwannomatosis',
      label: 'GeneReviews · Schwannomatosis',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK487394/',
      type: 'Clinical reference',
      note: 'Dhamija, Plotkin, Gomes, Babovic-Vuksanovic. Read as the Europe PMC abstract. Presentation in the second to fourth decade with pain or a mass; annual neurologic and pain assessment; MRI every 2–3 years from age 12 years with fine cuts through the internal auditory canals for LZTR1; avoid radiation; about 30% of simplex LZTR1 cases de novo.'
    },
    lztr1Criteria: {
      title: 'Updated diagnostic criteria and nomenclature for neurofibromatosis type 2 and schwannomatosis: an international consensus recommendation',
      label: 'Plotkin et al. · Genet Med 2022',
      url: 'https://doi.org/10.1016/j.gim.2022.05.007',
      type: 'International diagnostic criteria',
      note: 'Read through the Children’s Tumor Foundation 2022 criteria summary. LZTR1-related schwannomatosis requires at least one pathologically confirmed schwannoma or hybrid nerve sheath tumor plus a germline variant, or a shared variant in two tumors; reduced penetrance.'
    },
    lztr1Noonan: {
      title: 'Noonan syndrome',
      label: 'GeneReviews · Noonan syndrome',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1124/',
      type: 'Clinical reference',
      note: 'Roberts. Read as the Europe PMC abstract. LZTR1 causes dominant or recessive Noonan syndrome; heart-defect frequencies; adult cardiac evaluation at least every 5 years; bleeding assessment before surgery; avoid aspirin; pregnancy referral; 25% recurrence when both parents carry an LZTR1 variant.'
    },
    lztr1Johnston: {
      title: 'Autosomal recessive Noonan syndrome associated with biallelic LZTR1 variants',
      label: 'Johnston et al. · Genet Med 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6105555/',
      type: 'Family study',
      note: 'Abstract read. Twelve families, 23 affected children with biallelic LZTR1 variants including loss-of-function alleles; phenotype from mild to lethal; heterozygous parents clinically unaffected.'
    },
    lztr1Jaouadi: {
      title: 'The evaluation of molecular genetics and clinical manifestations in patients with LZTR1-associated Noonan syndrome',
      label: 'Jaouadi et al. · Am J Med Genet A 2026',
      url: 'https://doi.org/10.1002/ajmg.a.70297',
      type: 'Retrospective cohort and literature review',
      note: 'Abstract read. 21 new and 100 published patients; pulmonary valve stenosis the most common cardiac lesion; hypertrophic cardiomyopathy more prominent in recessive disease.'
    }
  }
};
