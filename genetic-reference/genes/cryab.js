// CRYAB record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
export default {
  symbol: 'CRYAB',
  meta: {
    full: 'crystallin alpha B',
    sub: 'Alpha-B crystallinopathy',
    tags: 'CRYAB alpha-B crystallin crystallinopathy myofibrillar myopathy MFM2 cardiomyopathy dilated restrictive hypertrophic cataract congenital cataract axonal neuropathy Charcot-Marie-Tooth CMT2 heart muscle eye'
  },
  genotype: 'Heterozygous',
  summary: 'Myofibrillar myopathy, cardiomyopathy (dilated, restrictive, or hypertrophic), early cataract, or late-onset axonal neuropathy, alone or together, depending on the variant. Evidence is sparse; no gene-specific risk figure exists.',
  table: {
    caption: 'Muscle, heart, eye, and nerve risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Penetrance (%)' } ],
    rows: [
      {
        id: 'mfm',
        name: 'Myofibrillar myopathy',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy',
        women: { risk: 'Not established', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      },
      {
        id: 'rcm',
        name: 'Restrictive cardiomyopathy',
        women: { risk: 'Not established', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      },
      {
        id: 'hcm',
        name: 'Hypertrophic cardiomyopathy',
        women: { risk: 'Not established', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      },
      {
        id: 'cataract',
        name: 'Cataract, pediatric onset',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'neuropathy',
        name: 'Axonal sensorimotor neuropathy (CMT2)',
        women: { risk: 'Not established', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      }
    ],
    note: 'No penetrance, lifetime risk, or odds ratio has been published for any CRYAB outcome. † Single families or case reports.'
  },
  riskDetails: {
    notes: [
      'Myofibrillar myopathy figures across all genes (overt cardiomyopathy 15–30%) do not transfer to CRYAB. Phenotype depends on the variant; the laboratory’s phenotype notes for the specific variant matter most.'
    ],
    sections: [
      {
        title: 'Myofibrillar myopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: p.Gly154Ser: late-onset distal myopathy without cardiac or eye involvement. p.Asp109Ala: isolated myofibrillar myopathy. 2 of 80 patients in a myofibrillar myopathy cohort had CRYAB variants; cohort median onset 42 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: p.Gly154Ser: late-onset distal myopathy without cardiac or eye involvement. p.Asp109Ala: isolated myofibrillar myopathy. 2 of 80 patients in a myofibrillar myopathy cohort had CRYAB variants; cohort median onset 42 years.'
          }
        ],
        sources: [ 'cryabReview', 'cryabWannarong', 'cryabGeneReviews' ]
      },
      {
        title: 'Dilated cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: p.Gly154Ser: mild LV dilatation, moderately reduced ejection fraction, and mildly raised CK at 48 years. p.Arg157His at 71 years, with familial dilated cardiomyopathy and sudden death. p.Asp109His: late-stage disease. Low CRYAB prevalence in a screening study of 200 unrelated probands (no figure reported).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: p.Gly154Ser: mild LV dilatation, moderately reduced ejection fraction, and mildly raised CK at 48 years. p.Arg157His at 71 years, with familial dilated cardiomyopathy and sudden death. p.Asp109His: late-stage disease. Low CRYAB prevalence in a screening study of 200 unrelated probands (no figure reported).'
          }
        ],
        sources: [ 'cryabReview' ]
      },
      {
        title: 'Restrictive cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: p.Asp109Gly with restrictive cardiomyopathy and skeletal myopathy. p.Arg120Gly, the variant most linked to heart disease, with desmin-related cardiomyopathy in a dominant family.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: p.Asp109Gly with restrictive cardiomyopathy and skeletal myopathy. p.Arg120Gly, the variant most linked to heart disease, with desmin-related cardiomyopathy in a dominant family.'
          }
        ],
        sources: [ 'cryabReview' ]
      },
      {
        title: 'Hypertrophic cardiomyopathy',
        rows: [
          { label: 'Women', text: 'Sexes pooled: p.Arg123Trp in concordant monozygotic twins.' },
          { label: 'Men', text: 'Sexes pooled: p.Arg123Trp in concordant monozygotic twins.' }
        ],
        sources: [ 'cryabReview' ]
      },
      {
        title: 'Cataract, pediatric onset',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Definitive for autosomal dominant pediatric cataract (2026 curation, ClinGen methods). Crystallin genes explain about half of inherited non-syndromic pediatric cataract. ESC 2023 lists CRYAB with visual findings as a diagnostic clue.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Definitive for autosomal dominant pediatric cataract (2026 curation, ClinGen methods). Crystallin genes explain about half of inherited non-syndromic pediatric cataract. ESC 2023 lists CRYAB with visual findings as a diagnostic clue.'
          }
        ],
        sources: [ 'cryabCataract', 'cryabCmt', 'cryabEsc2023' ]
      },
      {
        title: 'Axonal sensorimotor neuropathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: p.Arg120Gly in two families: axonal Charcot-Marie-Tooth disease after age 40 years with congenital cataract; some had mild axial and diaphragmatic weakness.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: p.Arg120Gly in two families: axonal Charcot-Marie-Tooth disease after age 40 years with congenital cataract; some had mild axial and diaphragmatic weakness.'
          }
        ],
        sources: [ 'cryabCmt' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate baseline heart, eye, and muscle checks here; refer on findings.',
      summary: 'Repeat cardiac screening on a family-screening schedule.',
      steps: [
        {
          title: 'Confirm the variant phenotype',
          decision: 'Disease tracks the specific variant.',
          actions: [
            [
              'Variant report',
              'Ask the laboratory which phenotypes the variant is reported with. Ask genetics to review a heterozygous truncating result: C-terminal truncating variants that escape decay (for example c.464delCT, p.Gln151Ter) cause dominant myofibrillar myopathy, so follow this plan unless genetics confirms the variant acts only recessively. A variant of uncertain significance does not start this pathway.',
              [ 'cryabGeneReviews', 'cryabReview', 'cryabSelcen', 'acmg' ]
            ],
            [
              'At result',
              '3-generation family history: early cataract, cardiomyopathy, sudden death, pacemakers, distal weakness, neuropathy.',
              [ 'cryabHfsa', 'cryabCmt' ]
            ]
          ]
        },
        {
          title: 'Order and repeat cardiac screening',
          decision: 'No CRYAB-specific interval; borrowed from dilated cardiomyopathy family screening.',
          actions: [
            [
              'At result',
              '12-lead ECG and echocardiogram. Consider baseline cardiac MRI (ESC 2023 IIa for genotype-positive relatives); at minimum when the echocardiogram is equivocal or abnormal (HFSA).',
              [ 'cryabHfsa', 'cryabEscComment' ]
            ],
            [
              'Normal baseline, adults',
              'Repeat ECG and echocardiogram every 2–3 years from age 20 to 50 years, then every 5 years; sooner with symptoms or a new diagnosis in a relative.',
              [ 'cryabHfsa' ]
            ],
            [
              'Palpitations, syncope, breathlessness, or abnormal ECG or echocardiogram',
              'Ambulatory ECG monitoring and cardiology referral.',
              [ 'cryabAan', 'cryabHfsa' ]
            ]
          ]
        },
        {
          title: 'Check eyes, muscle, and nerves',
          decision: 'Ask at each visit; act on the trigger.',
          actions: [
            [
              'At result',
              'Ask about childhood cataract surgery and vision; eye examination if none on record or vision changed.',
              [ 'cryabCataract', 'cryabEsc2023' ]
            ],
            [
              'Distal leg or hand weakness, raised CK, or dysphagia',
              'Check CK; refer to a multidisciplinary neuromuscular clinic.',
              [ 'cryabAan', 'cryabWannarong' ]
            ],
            [
              'Numbness, foot drop, or distal wasting, usually after age 40 years',
              'Nerve conduction studies and neurology referral.',
              [ 'cryabCmt' ]
            ]
          ]
        },
        {
          title: 'Refer when disease is found',
          decision: 'Carry the specialist plan forward here.',
          actions: [
            [
              'Cardiomyopathy or conduction disease',
              'Inherited-cardiomyopathy cardiology for heart failure therapy, rhythm monitoring, and device decisions; long-term follow-up (ESC class I).',
              [ 'cryabEscComment', 'cryabHfsa' ]
            ],
            [
              'Myofibrillar myopathy',
              'Cardiology evaluation even without symptoms, and pulmonary function testing at diagnosis and periodically (AAN Level B).',
              [ 'cryabAan' ]
            ]
          ]
        },
        {
          title: 'Offer family testing',
          decision: 'Each child has a 50% chance of inheriting it.',
          actions: [
            [
              'First-degree relatives',
              'Test with genetic counseling. Carriers follow the same schedule; noncarriers need no gene-based surveillance.',
              [ 'cryabHfsa', 'cryabEscComment' ]
            ],
            [
              'Partner also carries a CRYAB variant',
              'Genetic counseling before pregnancy; biallelic CRYAB variants cause recessive fatal infantile hypertonic myofibrillar myopathy.',
              [ 'cryabGeneReviews', 'cryabFihmm' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate baseline heart, eye, and muscle checks here; refer on findings.',
      summary: 'Repeat cardiac screening on a family-screening schedule.',
      steps: [
        {
          title: 'Confirm the variant phenotype',
          decision: 'Disease tracks the specific variant.',
          actions: [
            [
              'Variant report',
              'Ask the laboratory which phenotypes the variant is reported with. Ask genetics to review a heterozygous truncating result: C-terminal truncating variants that escape decay (for example c.464delCT, p.Gln151Ter) cause dominant myofibrillar myopathy, so follow this plan unless genetics confirms the variant acts only recessively. A variant of uncertain significance does not start this pathway.',
              [ 'cryabGeneReviews', 'cryabReview', 'cryabSelcen', 'acmg' ]
            ],
            [
              'At result',
              '3-generation family history: early cataract, cardiomyopathy, sudden death, pacemakers, distal weakness, neuropathy.',
              [ 'cryabHfsa', 'cryabCmt' ]
            ]
          ]
        },
        {
          title: 'Order and repeat cardiac screening',
          decision: 'No CRYAB-specific interval; borrowed from dilated cardiomyopathy family screening.',
          actions: [
            [
              'At result',
              '12-lead ECG and echocardiogram. Consider baseline cardiac MRI (ESC 2023 IIa for genotype-positive relatives); at minimum when the echocardiogram is equivocal or abnormal (HFSA).',
              [ 'cryabHfsa', 'cryabEscComment' ]
            ],
            [
              'Normal baseline, adults',
              'Repeat ECG and echocardiogram every 2–3 years from age 20 to 50 years, then every 5 years; sooner with symptoms or a new diagnosis in a relative.',
              [ 'cryabHfsa' ]
            ],
            [
              'Palpitations, syncope, breathlessness, or abnormal ECG or echocardiogram',
              'Ambulatory ECG monitoring and cardiology referral.',
              [ 'cryabAan', 'cryabHfsa' ]
            ]
          ]
        },
        {
          title: 'Check eyes, muscle, and nerves',
          decision: 'Ask at each visit; act on the trigger.',
          actions: [
            [
              'At result',
              'Ask about childhood cataract surgery and vision; eye examination if none on record or vision changed.',
              [ 'cryabCataract', 'cryabEsc2023' ]
            ],
            [
              'Distal leg or hand weakness, raised CK, or dysphagia',
              'Check CK; refer to a multidisciplinary neuromuscular clinic.',
              [ 'cryabAan', 'cryabWannarong' ]
            ],
            [
              'Numbness, foot drop, or distal wasting, usually after age 40 years',
              'Nerve conduction studies and neurology referral.',
              [ 'cryabCmt' ]
            ]
          ]
        },
        {
          title: 'Refer when disease is found',
          decision: 'Carry the specialist plan forward here.',
          actions: [
            [
              'Cardiomyopathy or conduction disease',
              'Inherited-cardiomyopathy cardiology for heart failure therapy, rhythm monitoring, and device decisions; long-term follow-up (ESC class I).',
              [ 'cryabEscComment', 'cryabHfsa' ]
            ],
            [
              'Myofibrillar myopathy',
              'Cardiology evaluation even without symptoms, and pulmonary function testing at diagnosis and periodically (AAN Level B).',
              [ 'cryabAan' ]
            ]
          ]
        },
        {
          title: 'Offer family testing',
          decision: 'Each child has a 50% chance of inheriting it.',
          actions: [
            [
              'First-degree relatives',
              'Test with genetic counseling. Carriers follow the same schedule; noncarriers need no gene-based surveillance.',
              [ 'cryabHfsa', 'cryabEscComment' ]
            ],
            [
              'Partner also carries a CRYAB variant',
              'Genetic counseling before pregnancy; biallelic CRYAB variants cause recessive fatal infantile hypertonic myofibrillar myopathy.',
              [ 'cryabGeneReviews', 'cryabFihmm' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No CRYAB-specific surveillance schedule exists for heart, muscle, eyes, or nerves.',
    sources: [ 'cryabHfsa', 'cryabReview' ]
  },
  otherGuidance: null,
  closingNote: null,
  details: [
    {
      title: 'Association evidence',
      text: 'No ClinGen validity curation for cardiomyopathy or myopathy; not on the ACMG secondary findings list. Cardiac and muscle associations rest on families and case reports; variants at codon 109 range from cataract to isolated myopathy to cardiomyopathy.',
      sources: [ 'cryabReview', 'cryabCataract' ]
    },
    {
      title: 'Inheritance',
      text: 'Mostly autosomal dominant, including heterozygous C-terminal truncating variants that act in a dominant-negative way. Biallelic variants that abolish the protein cause recessive fatal infantile hypertonic myofibrillar myopathy.',
      sources: [ 'cryabGeneReviews', 'cryabReview', 'cryabSelcen', 'cryabFihmm' ]
    },
    {
      title: 'If disease develops',
      text: 'Manage by phenotype: heart failure and rhythm care, neuromuscular care with pulmonary function testing, cataract surgery when vision requires it. A pacemaker or ICD for arrhythmia or conduction disease and transplant for progressive cardiomyopathy were advised across myofibrillar myopathy genes (retired GeneReviews, 2012); device and transplant decisions follow current cardiomyopathy guidelines.',
      sources: [ 'cryabGeneReviews', 'cryabAan', 'cryabEscComment' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the plan above. Biallelic loss-of-function CRYAB variants, and rarely biallelic missense or start-loss variants, cause fatal infantile hypertonic myofibrillar myopathy: progressive muscle stiffness and respiratory failure in infancy; about 18 cases reported. The plan above does not cover it. Refer to clinical genetics and a neuromuscular center. Each further child of two carriers has a 1 in 4 chance of being affected.',
    sources: [ 'cryabGeneReviews', 'cryabFihmm' ]
  },
  notes: [
    'No guideline or ClinGen actionability report addresses CRYAB directly. The plan applies general cardiomyopathy family screening (HFSA 2018, ESC 2023) and myofibrillar myopathy care (AAN 2014, retired) to a gene with sparse evidence; the repeat cardiac interval is a proposal, not a CRYAB-specific recommendation.',
    'Read secondhand or in part: the 2023 ESC cardiomyopathy guideline, whose recommendation tables are images, with classes and levels from the Rev Esp Cardiol commentary; the GeneReviews myofibrillar myopathy chapter, retired and last updated in 2012, as an abstract through Europe PMC because NCBI Bookshelf showed a bot check; the 2026 cataract curation and the Mayo Clinic cohort as abstracts. Most CRYAB case details come from a 2024 review rather than each primary report; the dominant C-terminal truncation report (Selcen 2003) and the infantile recessive case (2022) were read as abstracts.',
    'This page assumes a pathogenic or likely pathogenic CRYAB variant. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'cryabHfsa',
    'cryabEsc2023',
    'cryabEscComment',
    'cryabAan',
    'cryabGeneReviews',
    'cryabCataract',
    'cryabWannarong',
    'cryabReview',
    'acmg'
  ],
  sources: {
    cryabReview: {
      title: 'Role of the alpha-B-crystallin protein in cardiomyopathic disease',
      label: 'Int J Mol Sci review · 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10932246/',
      type: 'Narrative review',
      note: 'Case-level CRYAB phenotypes: p.Asp109Gly restrictive cardiomyopathy, p.Asp109Ala isolated myopathy, p.Asp109His dilated cardiomyopathy, p.Arg120Gly desmin-related cardiomyopathy, p.Arg123Trp hypertrophic cardiomyopathy in twins, p.Gly154Ser dilated cardiomyopathy or distal myopathy, p.Arg157His dilated cardiomyopathy. No pooled frequencies.'
    },
    cryabCmt: {
      title: 'Mutations in alpha-B-crystallin cause autosomal dominant axonal Charcot-Marie-Tooth disease with congenital cataracts',
      label: 'Eur J Neurol · 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10872581/',
      type: 'Family case series',
      note: 'Abstract read. p.Arg120Gly in two families with late-onset (after age 40 years) axonal CMT2 and congenital cataract; mild axial and diaphragmatic weakness in some.'
    },
    cryabCataract: {
      title: 'Evaluating gene-disease relationship strength in crystallin genes in association with pediatric cataracts',
      label: 'Ophthalmic Genet · 2026',
      url: 'https://doi.org/10.1080/13816810.2026.2664227',
      type: 'Gene curation study',
      note: 'Abstract read. Using ClinGen protocols, CRYAB scored Definitive for autosomal dominant pediatric cataract once experimental evidence was added; crystallin genes cause about half of inherited non-syndromic pediatric cataract. Not an official ClinGen expert panel curation.'
    },
    cryabWannarong: {
      title: 'Natural history and phenotypic spectrum of myofibrillar myopathies and myopathies associated with MFM-related genes',
      label: 'Wannarong et al. · Neurology 2025',
      url: 'https://doi.org/10.1212/WNL.0000000000214255',
      type: 'Single-center retrospective cohort',
      note: 'Abstract read. 80 patients, 2 with CRYAB; cohort median onset 42.3 years; cardiac and respiratory involvement frequent across genes.'
    },
    cryabGeneReviews: {
      title: 'Myofibrillar myopathy (retired chapter)',
      label: 'GeneReviews · Myofibrillar myopathy 2012',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1499/',
      type: 'Clinical reference, retired',
      note: 'Selcen and Engel, last updated October 2012 and retired. Abstract read through Europe PMC (PMID 20301672). Overt cardiomyopathy 15–30% across MFM genes; autosomal recessive inheritance of CRYAB frameshift variants; pacemaker or ICD for arrhythmia or conduction disease.'
    },
    cryabEsc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC · Cardiomyopathies 2023',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Text read in part; recommendation tables are images. CRYAB appears in the Table 6 row on visual impairment among extracardiac diagnostic clues.'
    },
    cryabEscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · ESC 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Secondary summary of European guideline',
      note: 'CMR in genotype-positive, phenotype-negative relatives (IIa B); long-term follow-up of families with an identified variant (I B); genetic testing when it affects care or family evaluation (I B).'
    },
    cryabHfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'HFSA · Cardiomyopathy genetics 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Table 2 screening intervals for at-risk relatives, including variant carriers: DCM every 2–3 years at 20–50 years and every 5 years after 50; RCM every 3 years at 20–50 and every 5 after 50. Screening by history, examination, ECG, and echocardiography; CMR if echo inadequate; Holter in Table 1.'
    },
    cryabSelcen: {
      title: 'Myofibrillar myopathy caused by novel dominant negative alpha B-crystallin mutations',
      label: 'Selcen and Engel · Ann Neurol 2003',
      url: 'https://pubmed.ncbi.nlm.nih.gov/14681890/',
      type: 'Case report',
      note: 'Abstract read through Europe PMC. Heterozygous C-terminal truncating variants 464delCT and Q151X in two adults with myofibrillar myopathy, one fatal respiratory failure; mutant protein acts dominant-negatively.'
    },
    cryabFihmm: {
      title: 'Case report: Fatal infantile hypertonic myofibrillar myopathy with compound heterozygous mutations in the CRYAB gene',
      label: 'Front Pediatr · 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9884804/',
      type: 'Case report',
      note: 'Abstract read through Europe PMC. Compound heterozygous p.Met1Ile and p.His101Pro from carrier parents; autosomal recessive FIHMM with respiratory failure and death in early childhood; about 18 genetically confirmed cases reported worldwide.'
    },
    cryabAan: {
      title: 'Evidence-based guideline summary: diagnosis and treatment of limb-girdle and distal dystrophies (retired)',
      label: 'AAN/AANEM · LGMD guideline 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4206155/',
      type: 'US professional guideline, retired',
      note: 'Myofibrillar myopathy listed for cardiology referral even without symptoms and as high risk for respiratory failure (Level B); rhythm monitoring for abnormal ECG or echocardiogram or symptoms; multidisciplinary neuromuscular clinic.'
    }
  }
};
