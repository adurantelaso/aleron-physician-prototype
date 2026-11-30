// GREM1 (hereditary mixed polyposis syndrome), heterozygous upstream duplication.
// The panel reports only the promoter-region (SCG5-GREM1) duplication. Built to the ATM content standard, modeled on MLH1 and APOB.
export default {
  symbol: 'GREM1',
  genotype: 'Heterozygous upstream duplication',
  meta: {
    full: 'gremlin 1, DAN family BMP antagonist',
    sub: 'Hereditary mixed polyposis',
    tags: 'HMPS Mixed polyposis Polyps Adenomas Serrated Juvenile Colorectal cancer Ashkenazi SCG5 Duplication'
  },
  summary: 'A duplication upstream of GREM1, most often the 40 kb Ashkenazi Jewish founder duplication, causes hereditary mixed polyposis: adenomatous, serrated, hyperplastic, and atypical juvenile colon polyps with increased colorectal cancer risk of unmeasured size.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'polyps',
        name: 'Mixed colorectal polyposis',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'extracolonic',
        name: 'Extracolonic tumors',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'Data come from a small number of families; all rows pool both sexes, with no figures by sex. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'The duplication raises GREM1 expression in colonic epithelium, reducing BMP signaling, the pathway disrupted in juvenile polyposis. Penetrance is unmeasured; most published carriers are Ashkenazi Jewish families found through clinics.'
    ],
    sections: [
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Increased, magnitude unknown; no OR published. Colorectal carcinoma in a high proportion of affected relatives in the original families. Metastatic colon cancer at age 21 years in one Ashkenazi family. Rapid progression of some polyps to advanced adenomas in 4 families, one meeting Lynch syndrome criteria. Danish guideline: risk unknown.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Increased, magnitude unknown; no OR published. Colorectal carcinoma in a high proportion of affected relatives in the original families. Metastatic colon cancer at age 21 years in one Ashkenazi family. Rapid progression of some polyps to advanced adenomas in 4 families, one meeting Lynch syndrome criteria. Danish guideline: risk unknown.'
          }
        ],
        sources: [ 'grem1Jaeger', 'grem1Ziai', 'grem1Lieberman', 'grem1Danish' ]
      },
      {
        title: 'Mixed colorectal polyposis',
        rows: [
          {
            label: 'Women',
            text: 'One 18-member Ashkenazi family: polyps in all 10 carriers (1–40, mean 14.1; sexes pooled), multiple polyps in every carrier over age 20 years; noncarriers averaged 0.6. Tubular, tubulovillous, hyperplastic, and serrated adenomas, with atypical juvenile polyps in some families. Onset from adolescence; average age at detection 28 years in a 2026 review, about 40 years in older descriptions. Number and onset vary widely between families.'
          },
          {
            label: 'Men',
            text: 'One 18-member Ashkenazi family: polyps in all 10 carriers (1–40, mean 14.1; sexes pooled), multiple polyps in every carrier over age 20 years; noncarriers averaged 0.6. Tubular, tubulovillous, hyperplastic, and serrated adenomas, with atypical juvenile polyps in some families. Onset from adolescence; average age at detection 28 years in a 2026 review, about 40 years in older descriptions. Number and onset vary widely between families.'
          }
        ],
        sources: [ 'grem1Ziai', 'grem1Lieberman', 'grem1Review2026', 'grem1Pdq' ]
      },
      {
        title: 'Extracolonic tumors',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Uncertain. Extracolonic tumors and cancers reported in several carriers, too few to show causation. None on genetic, skin, and eye examination in one family; a 2026 review lists no known extracolonic manifestations.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Uncertain. Extracolonic tumors and cancers reported in several carriers, too few to show causation. None on genetic, skin, and eye examination in one family; a 2026 review lists no known extracolonic manifestations.'
          }
        ],
        sources: [ 'grem1Lieberman', 'grem1Pdq', 'grem1Ziai', 'grem1Review2026' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate colonoscopy here; refer polyp management to gastroenterology and surgery.',
      summary: 'No screening beyond colonoscopy is established.',
      steps: [
        {
          title: 'Confirm the finding',
          decision: 'Onset varies widely; take the family history.',
          actions: [
            [
              'Duplication upstream of GREM1 spanning the 3′ end of SCG5',
              'This plan applies.',
              [ 'grem1Jaeger', 'grem1Danish', 'grem1Clingen' ]
            ],
            [
              'No personal or family polyps or colorectal cancer',
              'The plan still applies; in one large family every carrier over age 20 years had multiple polyps.',
              [ 'grem1Ziai', 'grem1Pdq' ]
            ],
            [
              'Youngest family colorectal cancer or advanced adenoma',
              'Record the age; it sets when relatives start colonoscopy.',
              [ 'grem1Ziai', 'grem1Force' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Track start age, interval, last findings, and next due date.',
          actions: [
            [
              'Age 25–30 years, or earlier by family history',
              'Arrange high-quality colonoscopy; if past the start age, arrange it now. After a cancer at 21 years in one family, a baseline by age 18 years or 5 years before the earliest family diagnosis has been suggested; agree younger relatives’ start age with gastroenterology.',
              [ 'grem1Force', 'grem1Pdq', 'grem1Ziai', 'grem1Lieberman' ]
            ],
            [ 'No polyps', 'Repeat every 2–3 years.', [ 'grem1Force', 'grem1Pdq' ] ],
            [
              'Polyps',
              'Repeat every 1–2 years, interval set by gastroenterology from polyp number, size, and histology. Some polyps progress quickly to advanced adenomas.',
              [ 'grem1Force', 'grem1Pdq', 'grem1Lieberman' ]
            ]
          ]
        },
        {
          title: 'Refer for surgery on a trigger',
          decision: 'Most carriers are managed by colonoscopy with polypectomy.',
          actions: [
            [
              'Polyps unmanageable endoscopically',
              'Refer to colorectal surgery for risk-reducing surgery.',
              [ 'grem1Force', 'grem1Ziai' ]
            ],
            [
              'No polyps, or polyps controlled endoscopically',
              'Prophylactic colectomy is not routinely needed: NCCN reserves surgery for polyps unmanageable endoscopically, and Ziai et al. compare the course with attenuated FAP, usually managed by surveillance.',
              [ 'grem1Ziai', 'grem1Force' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Each child has a 50% chance of inheriting it.',
          actions: [
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives, then cascade, with a test that detects the duplication; sequencing panels and exome can miss it. Relatives who test negative follow population screening.',
              [ 'grem1Ziai', 'grem1Pdq' ]
            ],
            [
              'Untested Ashkenazi Jewish relatives with polyps or colorectal cancer',
              'Ask genetics to include the GREM1 duplication; Ziai et al. recommend it as standard in Ashkenazi families with mixed polyposis.',
              [ 'grem1Ziai', 'grem1Ashkenazi' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate colonoscopy here; refer polyp management to gastroenterology and surgery.',
      summary: 'No screening beyond colonoscopy is established.',
      steps: [
        {
          title: 'Confirm the finding',
          decision: 'Onset varies widely; take the family history.',
          actions: [
            [
              'Duplication upstream of GREM1 spanning the 3′ end of SCG5',
              'This plan applies.',
              [ 'grem1Jaeger', 'grem1Danish', 'grem1Clingen' ]
            ],
            [
              'No personal or family polyps or colorectal cancer',
              'The plan still applies; in one large family every carrier over age 20 years had multiple polyps.',
              [ 'grem1Ziai', 'grem1Pdq' ]
            ],
            [
              'Youngest family colorectal cancer or advanced adenoma',
              'Record the age; it sets when relatives start colonoscopy.',
              [ 'grem1Ziai', 'grem1Force' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Track start age, interval, last findings, and next due date.',
          actions: [
            [
              'Age 25–30 years, or earlier by family history',
              'Arrange high-quality colonoscopy; if past the start age, arrange it now. After a cancer at 21 years in one family, a baseline by age 18 years or 5 years before the earliest family diagnosis has been suggested; agree younger relatives’ start age with gastroenterology.',
              [ 'grem1Force', 'grem1Pdq', 'grem1Ziai', 'grem1Lieberman' ]
            ],
            [ 'No polyps', 'Repeat every 2–3 years.', [ 'grem1Force', 'grem1Pdq' ] ],
            [
              'Polyps',
              'Repeat every 1–2 years, interval set by gastroenterology from polyp number, size, and histology. Some polyps progress quickly to advanced adenomas.',
              [ 'grem1Force', 'grem1Pdq', 'grem1Lieberman' ]
            ]
          ]
        },
        {
          title: 'Refer for surgery on a trigger',
          decision: 'Most carriers are managed by colonoscopy with polypectomy.',
          actions: [
            [
              'Polyps unmanageable endoscopically',
              'Refer to colorectal surgery for risk-reducing surgery.',
              [ 'grem1Force', 'grem1Ziai' ]
            ],
            [
              'No polyps, or polyps controlled endoscopically',
              'Prophylactic colectomy is not routinely needed: NCCN reserves surgery for polyps unmanageable endoscopically, and Ziai et al. compare the course with attenuated FAP, usually managed by surveillance.',
              [ 'grem1Ziai', 'grem1Force' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Each child has a 50% chance of inheriting it.',
          actions: [
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives, then cascade, with a test that detects the duplication; sequencing panels and exome can miss it. Relatives who test negative follow population screening.',
              [ 'grem1Ziai', 'grem1Pdq' ]
            ],
            [
              'Untested Ashkenazi Jewish relatives with polyps or colorectal cancer',
              'Ask genetics to include the GREM1 duplication; Ziai et al. recommend it as standard in Ashkenazi families with mixed polyposis.',
              [ 'grem1Ziai', 'grem1Ashkenazi' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No upper endoscopy or extracolonic screening is established; polyps have been confined to the colon and rectum in most reports. Evaluate symptoms promptly.',
    sources: [ 'grem1Force', 'grem1Pdq', 'grem1Review2026' ]
  },
  otherGuidance: null,
  closingNote: 'After colorectal cancer, coordinate with the treating team; surveillance of the remaining colon and rectum continues.',
  details: [
    {
      title: 'Severity',
      text: 'Highly variable: a few polyps in middle age in some carriers, polyps from adolescence and colorectal cancer in the early 20s in others. Typically fewer than 15 polyps in a 2026 review; other summaries give up to about 80–100.',
      sources: [ 'grem1Ziai', 'grem1Lieberman', 'grem1Review2026' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive (2022). The duplication segregated with polyps in the original families and later Ashkenazi kindreds.',
      sources: [ 'grem1Clingen', 'grem1Jaeger', 'grem1Ziai' ]
    },
    {
      title: 'Population',
      text: 'Ashkenazi Jewish founder variant: found in 2 of 438 Ashkenazi Jews with adenomas or colorectal cancer at colonoscopy and 0 of 327 screened regardless of findings. A negative test that did not target the duplication does not exclude it.',
      sources: [ 'grem1Ashkenazi', 'grem1Ziai' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No condition from two GREM1 duplications is described; ClinGen curates only the dominant syndrome. Manage as above and refer to clinical genetics.',
    sources: [ 'grem1Clingen' ]
  },
  notes: [
    'No published penetrance or odds ratio exists for the GREM1 duplication. Statements about risk come from family reports and small series, mostly Ashkenazi Jewish families found through clinics, and may overstate or understate risk for a carrier found on a panel.',
    'The colonoscopy schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, and Gastric) as summarized by FORCE (page updated July 16, 2026) and NCI PDQ (citing Version 3.2024); the primary NCCN document was not accessed. The 2022 US Multi-Society Task Force recommendations on hamartomatous polyposis were not accessed. No GeneReviews chapter on hereditary mixed polyposis was found.',
    'Other guidance differs on timing. Ziai et al. suggest a baseline colonoscopy by age 18 years or 5 years before the earliest family diagnosis; a 2026 endoscopy review states that the best start age and interval are undefined. The 2024 EHTG/ESCP adenomatous polyposis guideline does not cover GREM1.',
    'A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'grem1Force', 'grem1Pdq', 'grem1Ziai', 'grem1Review2026', 'grem1Lieberman' ],
  sources: {
    grem1Force: {
      title: 'Colorectal cancer screening by gene',
      label: 'FORCE · Colorectal screening',
      url: 'https://www.facingourrisk.org/info/risk-management-and-treatment/screening-and-risk-reduction/by-cancer-type/colorectal/screening',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Colorectal, Endometrial, and Gastric Version 1.2026 for GREM1: colonoscopy from age 25–30 years, earlier based on family history, every 2–3 years without polyps and every 1–2 years with polyps; consider surgery for unmanageable polyps. Page updated July 16, 2026.'
    },
    grem1Pdq: {
      title: 'Genetics of Colorectal Cancer (PDQ), health professional version',
      label: 'NCI PDQ · Colorectal genetics · 2025',
      url: 'https://www.cancer.gov/types/colorectal/hp/colorectal-genetics-pdq',
      type: 'Clinical reference',
      note: 'Updated March 21, 2025. Hereditary mixed polyposis section: NCCN Version 3.2024 colonoscopy schedule, no evidence-based management strategy, variable phenotype, extracolonic cancers in several carriers without proof of causation.'
    },
    grem1Jaeger: {
      title: 'Hereditary mixed polyposis syndrome is caused by a 40-kb upstream duplication that leads to increased and ectopic expression of the BMP antagonist GREM1',
      label: 'Jaeger et al. · Nat Genet 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4594751/',
      type: 'Genetic discovery study',
      note: 'Abstract read. Duplication spanning the 3′ end of SCG5 and the GREM1 upstream region; increased epithelial GREM1 expression; colorectal carcinoma in a high proportion of affected individuals.'
    },
    grem1Ziai: {
      title: 'Defining the polyposis/colorectal cancer phenotype associated with the Ashkenazi GREM1 duplication: counselling and management recommendations',
      label: 'Ziai et al. · Genet Res 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6865171/',
      type: 'Family study',
      note: 'One Ashkenazi family: polyps in all 10 carriers, colon cancer at age 21 years, no extracolonic findings; suggests baseline colonoscopy by age 18 years or 5 years before the earliest onset; notes exome analysis can miss the duplication.'
    },
    grem1Lieberman: {
      title: 'Features of patients with hereditary mixed polyposis syndrome caused by duplication of GREM1 and implications for screening and surveillance',
      label: 'Lieberman et al. · Gastroenterology 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28242209/',
      type: 'Family series',
      note: 'Abstract read. Four Ashkenazi families: extracolonic tumors, polyp onset in adolescence, rapid progression of some polyps to advanced adenomas; one family met Lynch syndrome criteria.'
    },
    grem1Danish: {
      title: 'Danish guidelines for management of non-APC-associated hereditary polyposis syndromes',
      label: 'Jelsig et al. · Hered Cancer Clin Pract 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8499431/',
      type: 'National guideline',
      note: 'Defines GREM1-associated mixed polyposis as a heterozygous duplication upstream of GREM1; colorectal cancer risk listed as unknown.'
    },
    grem1Review2026: {
      title: 'The other colonic polyposis syndromes: evolving insights and guidance for endoscopists',
      label: 'Int J Colorectal Dis · 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13553667/',
      type: 'Narrative review',
      note: 'Hereditary mixed polyposis: usually fewer than 15 mixed polyps, average detection age 28 years, no known extracolonic manifestations; optimal colonoscopy start and interval undefined.'
    },
    grem1Ashkenazi: {
      title: 'Founder pathogenic variants in colorectal neoplasia susceptibility genes in Ashkenazi Jews undergoing colonoscopy',
      label: 'BJC Rep · 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11523938/',
      type: 'Community case series',
      note: 'GREM1 duplication in 2 of 438 Ashkenazi Jews with colorectal neoplasia and 0 of 327 screened regardless of findings.'
    },
    grem1Clingen: {
      title: 'GREM1: hereditary mixed polyposis syndrome',
      label: 'ClinGen gene-disease validity · 2022',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_9e702a1e-b700-4364-bf4b-9ad0d05af89f-2022-06-20T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Hereditary Cancer Gene Curation Expert Panel, June 20, 2022.'
    }
  }
};
