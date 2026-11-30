
export default {
  symbol: 'KIT',
  meta: {
    full: 'KIT proto-oncogene, receptor tyrosine kinase',
    sub: 'Primary familial GIST',
    tags: 'KIT familial GIST gastrointestinal stromal tumor multifocal GIST interstitial cell of Cajal hyperplasia mastocytosis urticaria pigmentosa mast cell hyperpigmentation lentigines nevi cafe au lait dysphagia achalasia imatinib avapritinib piebaldism'
  },
  genotype: 'Heterozygous activating variant',
  summary: 'An activating germline KIT variant causes primary familial GIST: usually multiple GISTs from early or mid adulthood, often with skin hyperpigmentation, dysphagia, and sometimes mastocytosis. A KIT variant reported for piebaldism carries no GIST risk.',
  table: {
    caption: 'Tumor and feature frequency',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency in published familial cases (%)' } ],
    rows: [
      {
        id: 'gist',
        name: 'Gastrointestinal stromal tumor, any',
        women: { freq: 'Not established' },
        men: { freq: 'Not established' }
      },
      {
        id: 'multifocal',
        name: 'Multifocal GIST at diagnosis, among patients with GIST',
        women: { freq: '78%' },
        men: { freq: '78%' }
      },
      {
        id: 'pigment',
        name: 'Skin hyperpigmentation, lentigines, or nevi',
        women: { freq: '45%' },
        men: { freq: '45%' }
      },
      { id: 'dysphagia', name: 'Dysphagia', women: { freq: '19%' }, men: { freq: '19%' } },
      { id: 'mastocytosis', name: 'Systemic mastocytosis', women: { freq: '6%' }, men: { freq: '6%' } },
      {
        id: 'cutaneous-mast',
        name: 'Urticaria pigmentosa or cutaneous mastocytosis',
        women: { freq: 'Not established' },
        men: { freq: 'Not established' }
      }
    ],
    note: '112 patients in 56 published familial GIST kindreds (89% KIT, 11% PDGFRA), mostly already diagnosed; not lifetime risks for a carrier. All rows pool both sexes. KIT-only frequencies are not reported; PDGFRA families (12 of 112) lower the hyperpigmentation and dysphagia percentages.'
  },
  riskDetails: {
    notes: [
      'About 50 KIT kindreds are published, all found through an affected relative; penetrance is not quantified. More women were reported (61 of 102), a reporting effect rather than a measured sex difference.'
    ],
    sections: [
      {
        title: 'Gastrointestinal stromal tumor, any',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Median age at diagnosis 41.5 years (102 with age stated), against 65 years for sporadic GIST; 5 at 20 years or younger, 43 at 21–40 years, 40 at 41–60 years, 14 after 60 years. Another review: average (mean) age 48 years for familial GIST, against 60 years for sporadic GIST. Mainly small intestine and stomach. Metastases at diagnosis in 15 of 37 with status stated.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Median age at diagnosis 41.5 years (102 with age stated), against 65 years for sporadic GIST; 5 at 20 years or younger, 43 at 21–40 years, 40 at 41–60 years, 14 after 60 years. Another review: average (mean) age 48 years for familial GIST, against 60 years for sporadic GIST. Mainly small intestine and stomach. Metastases at diagnosis in 15 of 37 with status stated.'
          },
          {
            label: 'Variant location',
            text: 'Of 50 KIT kindreds in one pooled review: exon 11 in 31 (62%), exon 13 in 10 (20%), exon 17 in 5 (10%), exon 9 in 2 (4%), exon 8 in 1 (2%); the exon of one kindred is not given. These are the same hotspots as sporadic GIST. Inhibitor response is thought to follow the exon.'
          }
        ],
        sources: [ 'kitYan', 'kitBrodey', 'kitFornasarig' ]
      },
      {
        title: 'Multifocal GIST at diagnosis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 87 of 112 (78%) multiple, 7 (6%) single, 18 (16%) not reported. Diffuse interstitial cell of Cajal hyperplasia throughout the gut is the background for multiple tumors.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 87 of 112 (78%) multiple, 7 (6%) single, 18 (16%) not reported. Diffuse interstitial cell of Cajal hyperplasia throughout the gut is the background for multiple tumors.'
          }
        ],
        sources: [ 'kitYan', 'kitGeneReviews' ]
      },
      {
        title: 'Skin hyperpigmentation, lentigines, or nevi',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 50 of 112 (45%). Pigmentation of the neck, face, axillae, groin, and perineum from childhood or adolescence, with more nevi, lentigines, and café au lait macules.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 50 of 112 (45%). Pigmentation of the neck, face, axillae, groin, and perineum from childhood or adolescence, with more nevi, lentigines, and café au lait macules.'
          }
        ],
        sources: [ 'kitYan', 'kitGeneReviews' ]
      },
      {
        title: 'Dysphagia',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 21 of 112 (19%), from esophageal dysmotility or achalasia-like disease.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 21 of 112 (19%), from esophageal dysmotility or achalasia-like disease.'
          }
        ],
        sources: [ 'kitYan', 'kitGeneReviews' ]
      },
      {
        title: 'Systemic mastocytosis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 7 of 112 (6%). Some variants, such as exon 9 p.Lys509Ile, occur in families with both mastocytosis and GIST. It changes drug safety, anesthesia, and sting precautions.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 7 of 112 (6%). Some variants, such as exon 9 p.Lys509Ile, occur in families with both mastocytosis and GIST. It changes drug safety, anesthesia, and sting precautions.'
          }
        ],
        sources: [ 'kitYan', 'kitGeneReviews', 'kitFornasarig' ]
      },
      {
        title: 'Urticaria pigmentosa or cutaneous mastocytosis',
        rows: [
          { label: 'Women', text: 'Less common feature; no frequency published.' },
          { label: 'Men', text: 'Less common feature; no frequency published.' }
        ],
        sources: [ 'kitGeneReviews' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant, run surveillance here, refer any GIST.',
      summary: 'Yearly review and abdominal imaging from age 18 years, at an interval set with a GIST specialist.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only activating KIT variants cause GIST.',
          actions: [
            [
              'Familial GIST, GIST predisposition, or mastocytosis',
              'Activating variant; follow this plan.',
              [ 'kitGeneReviews', 'kitClingen' ]
            ],
            [
              'Piebaldism, or congenital white forelock and depigmented patches',
              'Loss-of-signaling variant, not familial GIST. Refer to dermatology or clinical genetics for counseling.',
              [ 'kitPiebaldism' ]
            ],
            [
              'Condition not named, or variant found in someone treated for GIST or mastocytosis',
              'Ask the laboratory which condition it was classified for and whether it is germline rather than tumor-derived.',
              [ 'kitGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Run the yearly review',
          decision: 'At least yearly examination, abdominal imaging from age 18 years, endoscopy as needed.',
          actions: [
            [
              'At least yearly',
              'Ask about abdominal pain, bloating, obstruction, rectal bleeding or melena, dysphagia, and flushing, itching, or urticarial lesions; examine the skin. A new GI symptom outranks the schedule.',
              [ 'kitGeneReviews' ]
            ],
            [
              'From age 18 years',
              'Abdominal and pelvic CT with contrast or MRI. No guideline interval; proposals range from every 2–3 years after a first scan to MRI every 6 months, and MRI limits cumulative radiation. Set the interval with a GIST specialist and the family history.',
              [ 'kitGeneReviews', 'kitBrodey' ]
            ],
            [
              'Youngest family diagnosis before age 20 years',
              'Consider starting imaging 2–5 years before that age.',
              [ 'kitYan' ]
            ],
            [
              'Mastocytosis present',
              'Counsel yearly on triggers: Hymenoptera stings, NSAIDs, opioids, vancomycin, quinolones and some other antibiotics, several anesthetic agents, and extreme temperatures. Flag the chart before procedures and anesthesia.',
              [ 'kitGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer any tumor to a GIST center',
          decision: 'Treatment depends on gene and exon.',
          actions: [
            [
              'GIST found or suspected',
              'Refer to a multidisciplinary GIST or sarcoma center; imatinib or avapritinib is chosen by genotype. Proposed surgical triggers: acute complications, a tumor of 5 cm or more, symptoms, or growth on imatinib.',
              [ 'kitGeneReviews', 'kitYan' ]
            ],
            [
              'Before any tyrosine kinase inhibitor',
              'Ask hematology to evaluate for mast cell disease.',
              [ 'kitBrodey', 'kitYan' ]
            ],
            [
              'Unaffected carrier asking about preventive imatinib',
              'Not outside a specialist discussion. It has been proposed for imatinib-sensitive variants, but there are no long-term toxicity data and animal data raise pregnancy concerns.',
              [ 'kitBrodey', 'kitYan' ]
            ]
          ]
        },
        {
          title: 'Refer other features',
          decision: 'Refer each feature when it appears.',
          actions: [
            [
              'Dysphagia',
              'Gastroenterology for endoscopy and esophageal function studies.',
              [ 'kitGeneReviews' ]
            ],
            [
              'Anaphylaxis, flushing, unexplained hepatosplenomegaly, cytopenia, or urticaria pigmentosa',
              'Hematology or allergy for systemic mastocytosis; skin lesions to dermatology or allergy.',
              [ 'kitGeneReviews', 'kitBrodey' ]
            ]
          ]
        },
        {
          title: 'Test the family, plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Parents, siblings, and children',
              'Offer testing for the familial variant with counseling; carriers start surveillance and noncarriers stop.',
              [ 'kitGeneReviews', 'kitBrodey' ]
            ],
            [
              'Relatives under 18 years',
              'Offer testing at any age, especially when the family has GIST before age 20 years or a child has skin or mast cell features; families may choose to defer until 18 years, when imaging begins.',
              [ 'kitGeneReviews', 'kitYan' ]
            ],
            [
              'Pregnancy',
              'Coordinate high-risk obstetrics, anesthesia, and, with mastocytosis, allergy. Imatinib is not recommended, especially in the first trimester; avoid avapritinib. With mastocytosis, avoid triggers and keep epinephrine available at delivery.',
              [ 'kitGeneReviews' ]
            ],
            [
              'Planning a family',
              'Offer counseling on prenatal and preimplantation testing.',
              [ 'kitGeneReviews', 'kitBrodey' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant, run surveillance here, refer any GIST.',
      summary: 'Yearly review and abdominal imaging from age 18 years, at an interval set with a GIST specialist.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only activating KIT variants cause GIST.',
          actions: [
            [
              'Familial GIST, GIST predisposition, or mastocytosis',
              'Activating variant; follow this plan.',
              [ 'kitGeneReviews', 'kitClingen' ]
            ],
            [
              'Piebaldism, or congenital white forelock and depigmented patches',
              'Loss-of-signaling variant, not familial GIST. Refer to dermatology or clinical genetics for counseling.',
              [ 'kitPiebaldism' ]
            ],
            [
              'Condition not named, or variant found in someone treated for GIST or mastocytosis',
              'Ask the laboratory which condition it was classified for and whether it is germline rather than tumor-derived.',
              [ 'kitGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Run the yearly review',
          decision: 'At least yearly examination, abdominal imaging from age 18 years, endoscopy as needed.',
          actions: [
            [
              'At least yearly',
              'Ask about abdominal pain, bloating, obstruction, rectal bleeding or melena, dysphagia, and flushing, itching, or urticarial lesions; examine the skin. A new GI symptom outranks the schedule.',
              [ 'kitGeneReviews' ]
            ],
            [
              'From age 18 years',
              'Abdominal and pelvic CT with contrast or MRI. No guideline interval; proposals range from every 2–3 years after a first scan to MRI every 6 months, and MRI limits cumulative radiation. Set the interval with a GIST specialist and the family history.',
              [ 'kitGeneReviews', 'kitBrodey' ]
            ],
            [
              'Youngest family diagnosis before age 20 years',
              'Consider starting imaging 2–5 years before that age.',
              [ 'kitYan' ]
            ],
            [
              'Mastocytosis present',
              'Counsel yearly on triggers: Hymenoptera stings, NSAIDs, opioids, vancomycin, quinolones and some other antibiotics, several anesthetic agents, and extreme temperatures. Flag the chart before procedures and anesthesia.',
              [ 'kitGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer any tumor to a GIST center',
          decision: 'Treatment depends on gene and exon.',
          actions: [
            [
              'GIST found or suspected',
              'Refer to a multidisciplinary GIST or sarcoma center; imatinib or avapritinib is chosen by genotype. Proposed surgical triggers: acute complications, a tumor of 5 cm or more, symptoms, or growth on imatinib.',
              [ 'kitGeneReviews', 'kitYan' ]
            ],
            [
              'Before any tyrosine kinase inhibitor',
              'Ask hematology to evaluate for mast cell disease.',
              [ 'kitBrodey', 'kitYan' ]
            ],
            [
              'Unaffected carrier asking about preventive imatinib',
              'Not outside a specialist discussion. It has been proposed for imatinib-sensitive variants, but there are no long-term toxicity data.',
              [ 'kitBrodey', 'kitYan' ]
            ]
          ]
        },
        {
          title: 'Refer other features',
          decision: 'Refer each feature when it appears.',
          actions: [
            [
              'Dysphagia',
              'Gastroenterology for endoscopy and esophageal function studies.',
              [ 'kitGeneReviews' ]
            ],
            [
              'Anaphylaxis, flushing, unexplained hepatosplenomegaly, cytopenia, or urticaria pigmentosa',
              'Hematology or allergy for systemic mastocytosis; skin lesions to dermatology or allergy.',
              [ 'kitGeneReviews', 'kitBrodey' ]
            ]
          ]
        },
        {
          title: 'Test the family, plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Parents, siblings, and children',
              'Offer testing for the familial variant with counseling; carriers start surveillance and noncarriers stop.',
              [ 'kitGeneReviews', 'kitBrodey' ]
            ],
            [
              'Relatives under 18 years',
              'Offer testing at any age, especially when the family has GIST before age 20 years or a child has skin or mast cell features; families may choose to defer until 18 years, when imaging begins.',
              [ 'kitGeneReviews', 'kitYan' ]
            ],
            [
              'Planning a family',
              'Offer counseling on prenatal and preimplantation testing.',
              [ 'kitGeneReviews', 'kitBrodey' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No schedule for pigmentation or nevi beyond the yearly skin examination; endoscopy is symptom-driven.',
    sources: [ 'kitGeneReviews' ]
  },
  otherGuidance: null,
  closingNote: 'After GIST treatment, follow the GIST center’s imaging and coordinate surveillance with the oncologist.',
  details: [
    {
      title: 'Severity',
      text: 'Many familial GISTs behave as low-risk tumors, but metastases occur. A 28-year-old with exon 13 p.Lys642Glu died of progression after stopping imatinib for toxicity; another kindred lost a member to metastatic GIST at age 74 years.',
      sources: [ 'kitYan', 'kitBrodey', 'kitFornasarig' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for GIST (autosomal dominant, January 2020).',
      sources: [ 'kitClingen', 'kitGeneReviews' ]
    },
    {
      title: 'Treatment if GIST develops',
      text: 'Exon 11 variants have shown long imatinib responses; exon 13 p.Asn655Lys was poorly inhibited by most agents in laboratory assays; one exon 18 germline case had primary imatinib resistance. Use long-term inhibitors cautiously in younger patients.',
      sources: [ 'kitBrodey', 'kitFornasarig', 'kitYan' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No two-copy KIT condition is described. Two variants need clinical genetics review.',
    sources: [ 'kitGeneReviews' ]
  },
  notes: [
    'Read the condition before the gene. Activating KIT variants cause familial GIST; KIT variants that reduce signaling cause piebaldism and carry no GIST risk. Confirm what the laboratory classified the variant for, and that it is germline, before starting surveillance.',
    'The schedule follows the GeneReviews chapter on primary familial GIST (Fontebasso and Kim, September 29, 2026), read as its Europe PMC abstract because NCBI Bookshelf showed a bot check; the abstract does not give an imaging interval, so interval proposals come from two literature reviews. NCCN GIST guidance was not reached; secondary summaries describe tumor testing triggers, not carrier surveillance.',
    'Frequencies are pooled from published kindreds, nearly all ascertained through an affected person, and mix KIT and PDGFRA families. They are not lifetime or remaining risk for a carrier at the current age. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'kitGeneReviews', 'kitYan', 'kitBrodey', 'kitPiebaldism', 'kitClingen' ],
  sources: {
    kitGeneReviews: {
      title: 'Primary familial gastrointestinal stromal tumors',
      label: 'GeneReviews · Primary familial GIST',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK625142/',
      type: 'Clinical reference · September 2026',
      note: 'Fontebasso and Kim, PMID 42809666, September 29, 2026. Read as the Europe PMC abstract. Heterozygous gain-of-function KIT or PDGFRA variant; at least yearly exam, abdominal and pelvic CT with contrast or MRI from age 18 years, endoscopy as needed; mast cell trigger list; imatinib not recommended and avapritinib avoided in pregnancy; offer testing to older and younger at-risk relatives.'
    },
    kitYan: {
      title: 'Diagnosis, treatment, and prognosis of patients with primary familial gastrointestinal stromal tumor: a case report and literature review',
      label: 'Yan et al. · Oncologist 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10712720/',
      type: 'Case report and pooled literature review',
      note: '112 patients in 55 kindreds plus one new family (KIT 100, PDGFRA 12): median age at diagnosis 41.5 years, 78% multifocal, hyperpigmentation 45%, dysphagia 19%, systemic mastocytosis 6%; exon distribution; imaging from age 20 years or 2–5 years before the youngest family diagnosis; hematology before imatinib; minors may defer testing. Exon counts (50 KIT kindreds, one exon not given) are in the Discussion text.'
    },
    kitBrodey: {
      title: 'KIT-associated familial GIST syndrome: response to tyrosine kinase inhibitors and implications for risk management',
      label: 'Brodey et al. · Oncologist 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9355806/',
      type: 'Case report and literature review',
      note: 'Average (mean) age at diagnosis 48 years for familial GIST against 60 years for sporadic GIST; surveillance proposals from CT or MRI every 2–3 years to MRI every 6 months, often from age 18 years; hematology review before TKI; preventive imatinib proposed without long-term data; family testing.'
    },
    kitFornasarig: {
      title: 'A novel kindred with familial gastrointestinal stromal tumors caused by a rare KIT germline mutation (N655K): clinico-pathological presentation and TKI sensitivity',
      label: 'Fornasarig et al. · J Pers Med 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7711910/',
      type: 'Kindred report and literature table',
      note: 'Table of 46 KIT and 6 PDGFRA kindreds by exon; N655K poorly sensitive to most TKIs in vitro; no specific surveillance guideline exists.'
    },
    kitPiebaldism: {
      title: 'Novel germline KIT variants in families with severe piebaldism: case series and literature review',
      label: 'Zhang et al. · J Clin Lab Anal 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11252829/',
      type: 'Case series and literature review',
      note: 'Abstract read. Piebaldism, a dominant disorder of congenital white forelock and depigmentation, is most often caused by deleterious KIT variants, with splice and missense variants in the kinase domains acting by a dominant-negative mechanism.'
    },
    kitClingen: {
      title: 'KIT and gastrointestinal stromal tumor: gene-disease validity',
      label: 'ClinGen · KIT gene validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_fa076c63-8ffe-46ff-ba44-255a6fca07e5-2020-01-14T184619.396Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Hereditary Cancer GCEP, January 14, 2020 (checked in the ClinGen download, October 2026).'
    }
  }
};
