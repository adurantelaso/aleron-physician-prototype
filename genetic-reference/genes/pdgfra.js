
export default {
  symbol: 'PDGFRA',
  meta: {
    full: 'platelet derived growth factor receptor alpha',
    sub: 'PDGFRA-mutant syndrome',
    tags: 'PDGFRA familial GIST gastrointestinal stromal tumor GIST-plus syndrome PDGFRA-mutant syndrome intestinal neurofibromatosis inflammatory fibroid polyps fibrous tumors large hands early tooth loss gastric intussusception avapritinib D842V congenital heart disease'
  },
  genotype: 'Heterozygous activating variant',
  summary: 'An activating PDGFRA variant causes PDGFRA-mutant (GIST-plus) syndrome: gastric GISTs, inflammatory fibroid polyps of the stomach and small bowel, and other benign gut tumors, with incomplete penetrance. Only a handful of families are published.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Lifetime risk (%)' } ],
    rows: [
      {
        id: 'gist',
        name: 'Gastrointestinal stromal tumor, usually gastric',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'ifp',
        name: 'Inflammatory fibroid polyps',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'fibrous',
        name: 'Gastrointestinal fibrous tumors and lipomas',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'chd',
        name: 'Congenital heart disease',
        women: { risk: 'Not established', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      }
    ],
    note: 'About 6 published families, 12 patients. † Limited evidence.'
  },
  riskDetails: {
    notes: [
      'A 2023 pooled review counted 6 PDGFRA kindreds (12 patients), with germline variants in exon 12 (3 kindreds), exon 18 (2), and exon 14 (1), probably including the 2021 c.1664A>G (p.Tyr555Cys) family, reported as the sixth; one exon 15 patient was reported in 2023. All families ascertained through an affected member.',
      'Penetrance and expressivity vary: one family had polyps in every affected woman and no GIST; at least one obligate male carrier had no reported polyps.'
    ],
    sections: [
      {
        title: 'Gastrointestinal stromal tumor',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. Unlike KIT-related familial GIST, GISTs have been confined to the stomach, without diffuse interstitial cell of Cajal hyperplasia. A 58-year-old woman with an exon 15 variant had a gastric GIST and numerous small-bowel inflammatory fibroid polyps.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. Unlike KIT-related familial GIST, GISTs have been confined to the stomach, without diffuse interstitial cell of Cajal hyperplasia. A 58-year-old woman with an exon 15 variant had a gastric GIST and numerous small-bowel inflammatory fibroid polyps.'
          }
        ],
        sources: [ 'pdgfraRicci', 'pdgfraWang', 'pdgfraYan' ]
      },
      {
        title: 'Inflammatory fibroid polyps',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. Often outnumbered GISTs in one family. With c.1664A>G (p.Tyr555Cys), all four affected relatives were women, all had polyps needing surgery by age 50 years, and one had five episodes of small-bowel intussusception. Benign; the harm is bleeding, obstruction, and intussusception.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. Often outnumbered GISTs in one family. With c.1664A>G (p.Tyr555Cys), all four affected relatives were women, all had polyps needing surgery by age 50 years, and one had five episodes of small-bowel intussusception. Benign; the harm is bleeding, obstruction, and intussusception.'
          }
        ],
        sources: [ 'pdgfraRicci', 'pdgfraHodan', 'pdgfraGeneReviews' ]
      },
      {
        title: 'Gastrointestinal fibrous tumors and lipomas',
        rows: [
          {
            label: 'Women',
            text: 'CD34-positive fibrous tumors, likely variants of inflammatory fibroid polyps, occur in adult carriers. Pooled familial GIST series (KIT and PDGFRA): large hands in 9 of 112 patients, gastrointestinal lipomas in 2, inflammatory fibroid polyps in 2. Early tooth loss is a feature.'
          },
          {
            label: 'Men',
            text: 'CD34-positive fibrous tumors, likely variants of inflammatory fibroid polyps, occur in adult carriers. Pooled familial GIST series (KIT and PDGFRA): large hands in 9 of 112 patients, gastrointestinal lipomas in 2, inflammatory fibroid polyps in 2. Early tooth loss is a feature.'
          }
        ],
        sources: [ 'pdgfraRicci', 'pdgfraYan', 'pdgfraGeneReviews' ]
      },
      {
        title: 'Congenital heart disease',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: ClinGen: Limited (March 2024). Unrelated to activating variants; no adult action.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: ClinGen: Limited (March 2024). Unrelated to activating variants; no adult action.'
          }
        ],
        sources: [ 'pdgfraClingenChd' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant; coordinate yearly review and imaging here; refer tumors.',
      summary: 'Remove inflammatory fibroid polyps before they obstruct.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only activating PDGFRA variants cause this syndrome.',
          actions: [
            [
              'Report names familial GIST, GIST predisposition, or PDGFRA-mutant syndrome',
              'Activating variant, usually in exon 12, 14, or 18; follow this plan.',
              [ 'pdgfraGeneReviews', 'pdgfraWang', 'pdgfraClingen' ]
            ],
            [
              'Truncating variant, or another condition named',
              'Not this syndrome; no GIST association is described for loss-of-function variants in the sources reviewed. Ask the laboratory which condition it was classified for before acting.',
              [ 'pdgfraGeneReviews', 'pdgfraClingenChd' ]
            ],
            [
              'Already treated for GIST',
              'Ask the laboratory to confirm the variant is germline, not tumor-derived.',
              [ 'pdgfraGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Run the yearly review',
          decision: 'Same frame as KIT: yearly examination, imaging from age 18 years, endoscopy as needed.',
          actions: [
            [
              'At least yearly',
              'Ask about abdominal pain, bloating, vomiting or other signs of obstruction or intussusception, rectal bleeding or melena, iron deficiency symptoms, and dysphagia.',
              [ 'pdgfraGeneReviews', 'pdgfraHodan' ]
            ],
            [
              'From age 18 years',
              'Abdominal and pelvic CT with contrast or MRI. The GeneReviews management summary sets no interval; published familial GIST proposals range from every 2–3 years to every 6 months. Start earlier, 2–5 years before the youngest GIST diagnosis in the family, if that is before age 18 years. Set the interval with gastroenterology and a GIST specialist; MRI limits radiation over decades.',
              [ 'pdgfraGeneReviews', 'pdgfraBrodey', 'pdgfraYan' ]
            ],
            [
              'Gastric or small-bowel lesion, or GI bleeding',
              'Arrange upper endoscopy, plus small-bowel evaluation for small-bowel findings, through gastroenterology.',
              [ 'pdgfraGeneReviews', 'pdgfraRicci' ]
            ]
          ]
        },
        {
          title: 'Refer tumors',
          decision: 'Gastric masses carry the oncologic concern; polyps cause obstruction.',
          actions: [
            [
              'Gastric GIST found or suspected',
              'Refer to a multidisciplinary GIST or sarcoma center. Tumor genotyping guides therapy: p.Asp842Val resists imatinib and responds to avapritinib.',
              [ 'pdgfraGeneReviews', 'pdgfraBrodey' ]
            ],
            [
              'Inflammatory fibroid polyp',
              'Refer to gastroenterology for endoscopic polypectomy; surgery for intussusception or polyps beyond endoscopic reach.',
              [ 'pdgfraGeneReviews', 'pdgfraHodan' ]
            ],
            [
              'Early tooth loss',
              'Refer to dentistry, orthodontics, or oral surgery.',
              [ 'pdgfraGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family; plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting it; a healthy older relative may still carry it.',
          actions: [
            [
              'Parents, siblings, and children',
              'Offer testing for the familial variant with genetic counseling.',
              [ 'pdgfraGeneReviews' ]
            ],
            [
              'Pregnancy',
              'Arrange high-risk obstetric care. Imatinib is not recommended in pregnancy, especially the first trimester; avoid avapritinib.',
              [ 'pdgfraGeneReviews' ]
            ],
            [
              'Planning a family',
              'Offer counseling about prenatal and preimplantation testing.',
              [ 'pdgfraGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant; coordinate yearly review and imaging here; refer tumors.',
      summary: 'Remove inflammatory fibroid polyps before they obstruct.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only activating PDGFRA variants cause this syndrome.',
          actions: [
            [
              'Report names familial GIST, GIST predisposition, or PDGFRA-mutant syndrome',
              'Activating variant, usually in exon 12, 14, or 18; follow this plan.',
              [ 'pdgfraGeneReviews', 'pdgfraWang', 'pdgfraClingen' ]
            ],
            [
              'Truncating variant, or another condition named',
              'Not this syndrome; no GIST association is described for loss-of-function variants in the sources reviewed. Ask the laboratory which condition it was classified for before acting.',
              [ 'pdgfraGeneReviews', 'pdgfraClingenChd' ]
            ],
            [
              'Already treated for GIST',
              'Ask the laboratory to confirm the variant is germline, not tumor-derived.',
              [ 'pdgfraGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Run the yearly review',
          decision: 'Same frame as KIT: yearly examination, imaging from age 18 years, endoscopy as needed.',
          actions: [
            [
              'At least yearly',
              'Ask about abdominal pain, bloating, vomiting or other signs of obstruction or intussusception, rectal bleeding or melena, iron deficiency symptoms, and dysphagia.',
              [ 'pdgfraGeneReviews', 'pdgfraHodan' ]
            ],
            [
              'From age 18 years',
              'Abdominal and pelvic CT with contrast or MRI. The GeneReviews management summary sets no interval; published familial GIST proposals range from every 2–3 years to every 6 months. Start earlier, 2–5 years before the youngest GIST diagnosis in the family, if that is before age 18 years. Set the interval with gastroenterology and a GIST specialist; MRI limits radiation over decades.',
              [ 'pdgfraGeneReviews', 'pdgfraBrodey', 'pdgfraYan' ]
            ],
            [
              'Gastric or small-bowel lesion, or GI bleeding',
              'Arrange upper endoscopy, plus small-bowel evaluation for small-bowel findings, through gastroenterology.',
              [ 'pdgfraGeneReviews', 'pdgfraRicci' ]
            ]
          ]
        },
        {
          title: 'Refer tumors',
          decision: 'Gastric masses carry the oncologic concern; polyps cause obstruction.',
          actions: [
            [
              'Gastric GIST found or suspected',
              'Refer to a multidisciplinary GIST or sarcoma center. Tumor genotyping guides therapy: p.Asp842Val resists imatinib and responds to avapritinib.',
              [ 'pdgfraGeneReviews', 'pdgfraBrodey' ]
            ],
            [
              'Inflammatory fibroid polyp',
              'Refer to gastroenterology for endoscopic polypectomy; surgery for intussusception or polyps beyond endoscopic reach.',
              [ 'pdgfraGeneReviews', 'pdgfraHodan' ]
            ],
            [
              'Early tooth loss',
              'Refer to dentistry, orthodontics, or oral surgery.',
              [ 'pdgfraGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family; plan a pregnancy with a partner',
          decision: 'Each child has a 50% chance of inheriting it; a healthy older relative may still carry it.',
          actions: [
            [
              'Parents, siblings, and children',
              'Offer testing for the familial variant with genetic counseling.',
              [ 'pdgfraGeneReviews' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Offer counseling about prenatal and preimplantation testing.',
              [ 'pdgfraGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Large hands, fibrous tumors, lipomas, and the Limited congenital heart disease association have no gene-specific screening.',
    sources: [ 'pdgfraYan', 'pdgfraRicci', 'pdgfraClingenChd' ]
  },
  otherGuidance: null,
  closingNote: 'After GIST treatment, follow the GIST center’s imaging and coordinate this surveillance with oncology.',
  details: [
    {
      title: 'Severity',
      text: 'Polyps are benign but can cause repeated intussusception and surgery. Gastric GISTs are the main malignant concern; no carrier-specific outcome data exist.',
      sources: [ 'pdgfraHodan', 'pdgfraRicci' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: PDGFRA and GIST Definitive (autosomal dominant, January 2020). Intestinal neurofibromatosis and neurofibromatosis 3b are older names for the same syndrome.',
      sources: [ 'pdgfraClingen', 'pdgfraRicci' ]
    },
    {
      title: 'Treatment if GIST develops',
      text: 'Choose the tyrosine kinase inhibitor by variant, as in sporadic PDGFRA GIST: imatinib for imatinib-sensitive variants (most exon 12 and 14 variants); avapritinib for p.Asp842Val and other exon 18 variants that resist imatinib. Tumor genotyping guides the choice.',
      sources: [ 'pdgfraGeneReviews', 'pdgfraBrodey' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic PDGFRA condition is described in the sources reviewed. Refer two variants to clinical genetics; this plan covers one activating variant.',
    sources: [ 'pdgfraGeneReviews' ]
  },
  notes: [
    'Read the condition before the gene. This page applies to activating PDGFRA variants classified for familial GIST or PDGFRA-mutant syndrome. Confirm the classification and that the variant is germline before starting surveillance.',
    'The schedule follows the GeneReviews chapter on primary familial GIST (Fontebasso and Kim, September 29, 2026), which covers KIT and PDGFRA, read as its Europe PMC abstract because NCBI Bookshelf showed a bot check. Imaging intervals come from KIT-dominated familial GIST reviews. NCCN GIST guidance was not reached; secondary summaries describe tumor testing triggers, not carrier surveillance.',
    'Read in abstract only: Ricci 2015, Hodan 2021, and Wang 2023. Evidence is limited to about six families. An unestablished risk does not mean zero risk, and figures are not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'pdgfraGeneReviews', 'pdgfraRicci', 'pdgfraHodan', 'pdgfraWang', 'pdgfraClingen' ],
  sources: {
    pdgfraGeneReviews: {
      title: 'Primary familial gastrointestinal stromal tumors',
      label: 'GeneReviews · Primary familial GIST',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK625142/',
      type: 'Clinical reference · September 2026',
      note: 'Fontebasso and Kim, PMID 42809666, September 29, 2026. Read as the Europe PMC abstract. Heterozygous gain-of-function KIT or PDGFRA variant; inflammatory fibroid polyps; yearly exam, abdominal and pelvic CT or MRI from age 18 years, endoscopy as needed; polypectomy; dental care for early tooth loss in PDGFRA GIST-plus syndrome; imatinib and avapritinib in pregnancy.'
    },
    pdgfraRicci: {
      title: 'PDGFRA-mutant syndrome',
      label: 'Ricci et al. · Mod Pathol 2015',
      url: 'https://doi.org/10.1038/modpathol.2015.56',
      type: 'Kindred study and literature comparison',
      note: 'Abstract read. Germline P653L family; inflammatory fibroid polyps, gastric GISTs, and fibrous tumors in adult carriers; GISTs stomach-restricted without diffuse Cajal cell hyperplasia; proposes the name PDGFRA-mutant syndrome in place of intestinal neurofibromatosis.'
    },
    pdgfraHodan: {
      title: 'Hereditary inflammatory fibroid polyps caused by germline pathogenic variants in PDGFRA: refining PDGFRA-mutation syndrome',
      label: 'Hodan et al. · Cancer Genet 2021',
      url: 'https://doi.org/10.1016/j.cancergen.2021.05.003',
      type: 'Family report',
      note: 'Abstract read. c.1664A>G family: four affected women, all with polyps requiring surgery by age 50 years, one with five intussusceptions, no GIST; an obligate male carrier unaffected; sixth reported PDGFRA family.'
    },
    pdgfraWang: {
      title: 'A rare PDGFRA exon 15 germline mutation identified in a patient with phenotypic manifestations concerning for GIST-plus syndrome',
      label: 'Wang et al. · Int J Surg Pathol 2023',
      url: 'https://doi.org/10.1177/10668969231152588',
      type: 'Case report and review',
      note: 'Abstract read. Germline variants in exons 12, 14, and 18 in reported families; autosomal dominant with incomplete penetrance and variable expressivity; exon 15 p.G680R in a woman with gastric GIST and multiple small-bowel inflammatory fibroid polyps.'
    },
    pdgfraYan: {
      title: 'Diagnosis, treatment, and prognosis of patients with primary familial gastrointestinal stromal tumor: a case report and literature review',
      label: 'Yan et al. · Oncologist 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10712720/',
      type: 'Case report and pooled literature review',
      note: '6 PDGFRA kindreds with 12 patients among 112 pooled familial GIST patients; PDGFRA exon 12 in 3 kindreds, exon 18 in 2, exon 14 in 1; pooled non-tumor features including large hands 9 of 112; recommends starting abdominal imaging at age 20 years or 2–5 years before the youngest diagnosis in the family, with no fixed interval.'
    },
    pdgfraBrodey: {
      title: 'KIT-associated familial GIST syndrome: response to tyrosine kinase inhibitors and implications for risk management',
      label: 'Brodey et al. · Oncologist 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9355806/',
      type: 'Case report and literature review',
      note: 'Familial GIST imaging proposals (CT or MRI every 2–3 years to MRI every 6 months, often from age 18 years); avapritinib effective for PDGFRA p.Asp842Val.'
    },
    pdgfraClingen: {
      title: 'PDGFRA and gastrointestinal stromal tumor: gene-disease validity',
      label: 'ClinGen · PDGFRA gene validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_08bbf13f-bc04-47a7-a3c5-1ec6abfc9190-2020-01-13T195509.878Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Hereditary Cancer GCEP, January 13, 2020 (checked in the ClinGen download, October 2026).'
    },
    pdgfraClingenChd: {
      title: 'PDGFRA and congenital heart disease: gene-disease validity',
      label: 'ClinGen · PDGFRA congenital heart disease',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_f40d874e-0c34-4ff6-8145-4b310a67a033-2024-03-11T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Limited, autosomal dominant, Congenital Heart Disease GCEP, March 11, 2024.'
    }
  }
};
