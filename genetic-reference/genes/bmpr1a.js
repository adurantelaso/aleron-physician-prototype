// BMPR1A (juvenile polyposis syndrome), heterozygous. Built to the ATM content standard, modeled on mlh1.js.
// Gene-specific lifetime risks are not published; the table pairs juvenile polyposis-wide lifetime estimates
// with crude gene-specific proportions from the largest genotyped series (Blatter 2020). Sexes are pooled.
export default {
  symbol: 'BMPR1A',
  genotype: 'Heterozygous',
  meta: {
    full: 'bone morphogenetic protein receptor type 1A',
    sub: 'Juvenile polyposis syndrome',
    tags: 'juvenile polyposis JPS hamartomatous polyps colorectal cancer gastric polyps ALK3 10q23 deletion PTEN juvenile polyposis of infancy'
  },
  summary: 'A BMPR1A variant causes juvenile polyposis syndrome: hamartomatous colon polyps with raised colorectal cancer risk. Unlike SMAD4, gastric polyps are fewer and smaller, gastric cancer is unreported, and hereditary hemorrhagic telangiectasia is absent.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'risk', label: 'Lifetime risk, juvenile polyposis overall (%)' },
      { key: 'observed', label: 'Observed in BMPR1A carriers (%)' }
    ],
    rows: [
      {
        id: 'any',
        name: 'Any cancer',
        women: { risk: 'Not established', observed: '8.5%' },
        men: { risk: 'Not established', observed: '8.5%' }
      },
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk: '38.7%', observed: '7.4%' },
        men: { risk: '38.7%', observed: '7.4%' }
      },
      {
        id: 'gastric',
        name: 'Gastric cancer',
        women: { risk: 'Not established', observed: '0%' },
        men: { risk: 'Not established', observed: '0%' }
      }
    ],
    note: 'Lifetime risk: juvenile polyposis cohorts that mixed BMPR1A, SMAD4, and gene-negative patients. Juvenile polyposis-wide gastric cancer and gastrointestinal cancer figures come mostly from SMAD4 or mixed cohorts and are in Evidence, not in the table. Observed: crude share of 94 BMPR1A carriers at last report, median age 20s–30s, without age adjustment; not lifetime risk. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'No BMPR1A-specific cumulative risk, sex-specific risk, or OR is published. Observed figures are crude proportions from a retrospective European series of 221 genotyped patients; colorectal relative risk was similar in men and women.'
    ],
    sections: [
      {
        title: 'Any cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Juvenile polyposis overall: lifetime gastrointestinal cancer 9–50% (Blatter 2020) or 9–68% (Japanese guideline); one Japanese report 86.2% all cancers by age 70 years. BMPR1A: 8 of 94 (8.5%), 7 colorectal; median age at cancer 34 years in index patients. US registry: 0 of 8 over a median 11 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Juvenile polyposis overall: lifetime gastrointestinal cancer 9–50% (Blatter 2020) or 9–68% (Japanese guideline); one Japanese report 86.2% all cancers by age 70 years. BMPR1A: 8 of 94 (8.5%), 7 colorectal; median age at cancer 34 years in index patients. US registry: 0 of 8 over a median 11 years.'
          }
        ],
        sources: [ 'bmpr1aBlatter', 'bmpr1aJapan', 'bmpr1aAytac' ]
      },
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Juvenile polyposis registry, genotype not separated: lifetime 38.7%, relative risk 34.0 (95% CI 14.4–65.7), mean age 43.9 years. Japanese guideline: 17–22% by age 35 years, 68% by age 60 years. BMPR1A: 7 of 94 (7.4%), 7 of 8 cancers (87.5%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Juvenile polyposis registry, genotype not separated: lifetime 38.7%, relative risk 34.0 (95% CI 14.4–65.7), mean age 43.9 years. Japanese guideline: 17–22% by age 35 years, 68% by age 60 years. BMPR1A: 7 of 94 (7.4%), 7 of 8 cancers (87.5%).'
          }
        ],
        sources: [ 'bmpr1aBrosens', 'bmpr1aJapan', 'bmpr1aBlatter' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 0 of 94 (European) and 0 of 8 (US) BMPR1A carriers. Gastric polyps in about 18%, usually small. Juvenile polyposis overall: gastric cancer risk about 30%, mean age at onset 58 years, more common with SMAD4 (Japanese guideline); not applied to BMPR1A.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 0 of 94 (European) and 0 of 8 (US) BMPR1A carriers. Gastric polyps in about 18%, usually small. Juvenile polyposis overall: gastric cancer risk about 30%, mean age at onset 58 years, more common with SMAD4 (Japanese guideline); not applied to BMPR1A.'
          }
        ],
        sources: [ 'bmpr1aBlatter', 'bmpr1aAytac', 'bmpr1aJapan' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate endoscopy here; refer polypectomy and surgery to gastroenterology.',
      summary: 'Keep colonoscopy and upper endoscopy current and remove polyps endoscopically; surgery is for disease endoscopy cannot control.',
      steps: [
        {
          title: 'Keep endoscopy on schedule',
          decision: 'Gastroenterology sets each interval from the findings; track the due date.',
          actions: [
            [
              'Age 12–15 years onward, or now if older',
              'Colonoscopy every 1–3 years by number, size, and pathology of polyps.',
              [ 'bmpr1aMstf', 'bmpr1aBlatter', 'bmpr1aJapan' ]
            ],
            [
              'Age 12–15 years onward, or now if older',
              'Upper endoscopy every 1–3 years by polyp burden (US Multi-Society Task Force 2022; Japanese guideline). European proposals defer upper endoscopy to age 25 years, every 3 years, for BMPR1A because gastric cancer has not been reported (Blatter 2020). Gastroenterology chooses and documents the schedule.',
              [ 'bmpr1aMstf', 'bmpr1aJapan', 'bmpr1aBlatter' ]
            ],
            [
              'Polyp larger than 5 mm',
              'Endoscopic removal to prevent bleeding, intussusception, and cancer.',
              [ 'bmpr1aJapan' ]
            ]
          ]
        },
        {
          title: 'Refer for surgery',
          decision: 'Individualized to the polyp pattern.',
          actions: [
            [
              'Colorectal cancer, polyps too numerous for endoscopy, refractory anemia, or low albumin',
              'Refer to colorectal surgery; prophylactic subtotal colectomy keeping the rectum is usually preferred.',
              [ 'bmpr1aBlatter', 'bmpr1aJapan' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers; test relatives',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Unexplained anemia, GI bleeding, or protein loss',
              'Bring endoscopy forward and refer for small bowel evaluation, such as capsule endoscopy. Small bowel surveillance is not routine.',
              [ 'bmpr1aBlatter', 'bmpr1aJapan' ]
            ],
            [
              'Hereditary hemorrhagic telangiectasia',
              'Do not screen for BMPR1A alone; features occurred only with SMAD4, and US guidance targets HHT evaluation to SMAD4 carriers.',
              [ 'bmpr1aBlatter', 'bmpr1aMstf' ]
            ],
            [
              'Large 10q23 deletion',
              'Refer to clinical genetics to check whether PTEN is deleted; contiguous BMPR1A–PTEN deletions cause earlier, more severe disease, including juvenile polyposis of infancy.',
              [ 'bmpr1aBlatter' ]
            ],
            [
              'Cancer genetics',
              'Test all first-degree relatives; each child has a 50% chance. Offer testing to at-risk children before the first endoscopy is due (about 12–15 years). Negative relatives follow population screening.',
              [ 'bmpr1aJapan', 'bmpr1aBlatter', 'bmpr1aMstf' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate endoscopy here; refer polypectomy and surgery to gastroenterology.',
      summary: 'Keep colonoscopy and upper endoscopy current and remove polyps endoscopically; surgery is for disease endoscopy cannot control.',
      steps: [
        {
          title: 'Keep endoscopy on schedule',
          decision: 'Gastroenterology sets each interval from the findings; track the due date.',
          actions: [
            [
              'Age 12–15 years onward, or now if older',
              'Colonoscopy every 1–3 years by number, size, and pathology of polyps.',
              [ 'bmpr1aMstf', 'bmpr1aBlatter', 'bmpr1aJapan' ]
            ],
            [
              'Age 12–15 years onward, or now if older',
              'Upper endoscopy every 1–3 years by polyp burden (US Multi-Society Task Force 2022; Japanese guideline). European proposals defer upper endoscopy to age 25 years, every 3 years, for BMPR1A because gastric cancer has not been reported (Blatter 2020). Gastroenterology chooses and documents the schedule.',
              [ 'bmpr1aMstf', 'bmpr1aJapan', 'bmpr1aBlatter' ]
            ],
            [
              'Polyp larger than 5 mm',
              'Endoscopic removal to prevent bleeding, intussusception, and cancer.',
              [ 'bmpr1aJapan' ]
            ]
          ]
        },
        {
          title: 'Refer for surgery',
          decision: 'Individualized to the polyp pattern.',
          actions: [
            [
              'Colorectal cancer, polyps too numerous for endoscopy, refractory anemia, or low albumin',
              'Refer to colorectal surgery; prophylactic subtotal colectomy keeping the rectum is usually preferred.',
              [ 'bmpr1aBlatter', 'bmpr1aJapan' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers; test relatives',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Unexplained anemia, GI bleeding, or protein loss',
              'Bring endoscopy forward and refer for small bowel evaluation, such as capsule endoscopy. Small bowel surveillance is not routine.',
              [ 'bmpr1aBlatter', 'bmpr1aJapan' ]
            ],
            [
              'Hereditary hemorrhagic telangiectasia',
              'Do not screen for BMPR1A alone; features occurred only with SMAD4, and US guidance targets HHT evaluation to SMAD4 carriers.',
              [ 'bmpr1aBlatter', 'bmpr1aMstf' ]
            ],
            [
              'Large 10q23 deletion',
              'Refer to clinical genetics to check whether PTEN is deleted; contiguous BMPR1A–PTEN deletions cause earlier, more severe disease, including juvenile polyposis of infancy.',
              [ 'bmpr1aBlatter' ]
            ],
            [
              'Cancer genetics',
              'Test all first-degree relatives; each child has a 50% chance. Offer testing to at-risk children before the first endoscopy is due (about 12–15 years). Negative relatives follow population screening.',
              [ 'bmpr1aJapan', 'bmpr1aBlatter', 'bmpr1aMstf' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Small bowel and pancreatic cancers are rare in juvenile polyposis and have no screening; evaluate symptoms promptly.',
    sources: [ 'bmpr1aJapan', 'bmpr1aBlatter' ]
  },
  otherGuidance: null,
  closingNote: 'After colorectal cancer, upper endoscopy and surveillance of remaining colon or rectum continue.',
  details: [
    {
      title: 'Severity',
      text: 'Across juvenile polyposis genotypes in the European series, median age at colonic polyp diagnosis about 18 years, cancer about 20 years later; BMPR1A index patients had cancer at a median 34 years. Most colorectal disease is managed endoscopically.',
      sources: [ 'bmpr1aBlatter' ]
    },
    {
      title: 'Other features',
      text: 'Congenital heart defects, mainly septal, in 8.5% of BMPR1A carriers against 2.4% of SMAD4 carriers; no screening recommended. Pulmonary arterial hypertension link: Disputed (ClinGen).',
      sources: [ 'bmpr1aBlatter', 'bmpr1aClingen' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive. Risk data come from small retrospective series with selection bias; expression varies widely within families. Schedules are expert consensus.',
      sources: [ 'bmpr1aClingen', 'bmpr1aBlatter', 'bmpr1aJapan' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Juvenile polyposis is autosomal dominant; no biallelic condition is described. Refer two reported BMPR1A variants to clinical genetics to confirm the genotype.',
    sources: [ 'bmpr1aClingen' ]
  },
  notes: [
    'No gene-specific cumulative risk exists for BMPR1A. The lifetime column is juvenile polyposis overall and likely overstates gastric and possibly colorectal risk for BMPR1A; the observed column is gene-specific but crude and taken at young ages.',
    'The schedule follows Blatter 2020 (European series with management proposals that cite the 2019 ESPGHAN pediatric position paper) and the 2020 Japanese guideline (secondary publication 2023). The 2022 US Multi-Society Task Force recommendations (read through the Guideline Central summary, October 2026) lead the upper endoscopy schedule: colonoscopy and upper endoscopy from 12–15 years, every 1–3 years, with no BMPR1A exception; the Blatter BMPR1A deferral to 25 years is shown as the European alternative. NCCN juvenile polyposis guidance could not be read: FORCE has no BMPR1A page, and the primary NCCN document was not accessed. The GeneReviews chapter was not read because NCBI Bookshelf showed a bot check, and the 2019 ESGE guideline was behind a bot check.',
    'Pediatric care before age 18 years is managed by pediatric gastroenterology and is outside this adult page. Figures are cumulative, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'bmpr1aBlatter', 'bmpr1aJapan', 'bmpr1aBrosens', 'bmpr1aMstf' ],
  sources: {
    bmpr1aBlatter: {
      title: 'Disease expression in juvenile polyposis syndrome: a retrospective survey on a cohort of 221 European patients and comparison with a literature-derived cohort of 473 SMAD4/BMPR1A pathogenic variant carriers',
      label: 'Blatter et al. · Genet Med 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7462743/',
      type: 'Retrospective multicenter cohort with management proposals',
      note: '94 BMPR1A and 127 SMAD4 carriers from ten European centers. Cancer, gastric polyp, HHT, and heart-defect frequencies by gene; Table 5 proposes colonoscopy from age 12–15 years every 1–3 years and upper endoscopy from age 25 years every 3 years for BMPR1A.'
    },
    bmpr1aBrosens: {
      title: 'Risk of colorectal cancer in juvenile polyposis',
      label: 'Brosens et al. · Gut 2007',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1994351/',
      type: 'Registry cohort',
      note: 'Abstract read. Johns Hopkins juvenile polyposis registry; colorectal cancer relative risk 34.0 (95% CI 14.4–65.7), cumulative lifetime risk 38.7%, mean age at diagnosis 43.9 years; genotype not separated.'
    },
    bmpr1aAytac: {
      title: 'Genotype-defined cancer risk in juvenile polyposis syndrome',
      label: 'Aytac et al. · Br J Surg 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25389115/',
      type: 'Registry case series',
      note: 'Abstract read. 8 BMPR1A and 27 SMAD4 carriers, median follow-up 11 years; no cancer in the BMPR1A group.'
    },
    bmpr1aJapan: {
      title: 'Clinical guidelines for diagnosis and management of juvenile polyposis syndrome in children and adults: secondary publication',
      label: 'Matsumoto et al. · J Anus Rectum Colon 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10129355/',
      type: 'National guideline (Japan)',
      note: 'GRADE-based guideline. Endoscopy from age 12–15 years; upper and lower endoscopy every 1–3 years; removal of polyps larger than 5 mm; surgery for cancer, intussusception, refractory anemia, or low albumin; JPS lifetime GI cancer 9–68% and colorectal 17–22% by age 35 years and 68% by age 60 years.'
    },
    bmpr1aMstf: {
      title: 'Diagnosis and management of cancer risk in the gastrointestinal hamartomatous polyposis syndromes: recommendations from the US Multi-Society Task Force on Colorectal Cancer',
      label: 'Boland et al. (US MSTF) · Am J Gastroenterol 2022',
      url: 'https://doi.org/10.14309/ajg.0000000000001755',
      type: 'US consensus guideline (GRADE)',
      note: 'PMID 35471415. Juvenile polyposis: surveillance of colon and stomach (strong); colonoscopy and upper endoscopy from age 12–15 years, or earlier if symptomatic, repeated every 1–3 years by polyp burden (conditional); HHT evaluation for SMAD4 carriers. Read through the Guideline Central summary.'
    },
    bmpr1aClingen: {
      title: 'ClinGen gene-disease validity: BMPR1A',
      label: 'ClinGen · BMPR1A',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:1076',
      type: 'Expert curation',
      note: 'Juvenile polyposis syndrome, autosomal dominant: Definitive (December 30, 2022). Pulmonary arterial hypertension: Disputed (October 18, 2022).'
    }
  }
};
