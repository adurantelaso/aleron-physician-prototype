// AXIN2 (oligodontia-colorectal cancer syndrome), heterozygous. Built to the ATM content standard, modeled on MLH1 and APOB.
// No penetrance estimate exists; the only odds ratio compares carrier frequency in referred polyposis or early-onset patients with gnomAD.
export default {
  symbol: 'AXIN2',
  genotype: 'Heterozygous loss-of-function variant',
  meta: {
    full: 'axin 2',
    sub: 'Oligodontia-colorectal cancer syndrome',
    tags: 'Oligodontia Tooth agenesis Ectodermal dysplasia Polyposis Adenomas Colorectal cancer WNT ODCRCS'
  },
  summary: 'Loss-of-function AXIN2 variants cause oligodontia-colorectal cancer syndrome: missing permanent teeth from childhood and, in adults, attenuated adenomatous polyposis with colorectal cancer risk of unmeasured size. About 90 carriers are described, nearly all found through polyposis, cancer, or dental clinics.',
  table: {
    caption: 'Cancer and related risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'colorectal',
        name: 'Colorectal polyposis or colorectal cancer',
        women: { risk: 'Not established', odds: '11.89' },
        men: { risk: 'Not established', odds: '11.89' }
      },
      {
        id: 'oligodontia',
        name: 'Oligodontia (six or more missing permanent teeth)',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'upper-gi',
        name: 'Small bowel or ampullary cancer',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      },
      {
        id: 'breast-ovarian',
        name: 'Breast and ovarian cancer',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: null
      },
      {
        id: 'other',
        name: 'Skin and other cancers',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'OR: carrier frequency in referred polyposis or early colorectal cancer patients versus population controls; not a lifetime-risk multiplier. All rows pool both sexes; Evidence gives the share of carriers with colorectal cancer or polyps by sex from a systematic review. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Carriers were found through oligodontia, polyposis, or early colorectal cancer, so proportions reflect ascertainment, not the risk to a carrier found on a panel. No penetrance study exists.'
    ],
    sections: [
      {
        title: 'Colorectal polyposis or colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'Systematic review: colorectal cancer or polyps in 71% of 34 women with cancer data. Sexes pooled: OR 11.89 (95% CI 5.103–28.93): loss-of-function variants in 8 of 3,322 French patients (0.24%) referred for suspected inherited colorectal cancer or polyposis versus 12 of 59,095 non-Finnish European gnomAD controls (0.020%). The results text and Table 2 print 11.39; the counts and abstract give 11.89. 10 of 11 carriers with colonoscopy had adenomatous polyposis (10 or more adenomas), median age 55 years (range 36–82 years), usually fewer than 100 polyps, often with serrated and hyperplastic polyps; 5 of 15 (33%; the paper prints 30%) developed colorectal cancer, median age 62 years (range 58–82 years). Penetrance uncertain but likely moderate to high (2026 review).'
          },
          {
            label: 'Men',
            text: 'Systematic review: colorectal cancer or polyps in 78% of 29 men with cancer data. Sexes pooled: OR 11.89 (95% CI 5.103–28.93): loss-of-function variants in 8 of 3,322 French patients (0.24%) referred for suspected inherited colorectal cancer or polyposis versus 12 of 59,095 non-Finnish European gnomAD controls (0.020%). The results text and Table 2 print 11.39; the counts and abstract give 11.89. 10 of 11 carriers with colonoscopy had adenomatous polyposis (10 or more adenomas), median age 55 years (range 36–82 years), usually fewer than 100 polyps, often with serrated and hyperplastic polyps; 5 of 15 (33%; the paper prints 30%) developed colorectal cancer, median age 62 years (range 58–82 years). Penetrance uncertain but likely moderate to high (2026 review).'
          }
        ],
        sources: [ 'axin2Leclerc', 'axin2Review', 'axin2Review2026' ]
      },
      {
        title: 'Oligodontia (six or more missing permanent teeth)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: At least 9 of 13 French carriers (69%), with 8 to 23 missing permanent teeth and one anodontia. Nonsense variants averaged 12.9 missing teeth; second premolars were missed most often. Tooth agenesis with cancer was more common than either alone. Sparse hair, sparse eyebrows, and other ectodermal features occur in some families; oligodontia or ectodermal features appear in most families, not all.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: At least 9 of 13 French carriers (69%), with 8 to 23 missing permanent teeth and one anodontia. Nonsense variants averaged 12.9 missing teeth; second premolars were missed most often. Tooth agenesis with cancer was more common than either alone. Sparse hair, sparse eyebrows, and other ectodermal features occur in some families; oligodontia or ectodermal features appear in most families, not all.'
          }
        ],
        sources: [ 'axin2Leclerc', 'axin2Review', 'axin2Ehtg', 'axin2Danish' ]
      },
      {
        title: 'Small bowel or ampullary cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: French series: one small bowel and later cecal carcinoma, one fatal ampullary carcinoma at 53 years, one with five duodenal polyps; no gastric polyposis or cancer. Too few to estimate risk.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: French series: one small bowel and later cecal carcinoma, one fatal ampullary carcinoma at 53 years, one with five duodenal polyps; no gastric polyposis or cancer. Too few to estimate risk.'
          }
        ],
        sources: [ 'axin2Leclerc' ]
      },
      {
        title: 'Breast and ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: 'Systematic review: breast cancer 7%, ovarian cancer or cysts 7%. French series: one endometrioid ovarian cancer, one breast cancer. The link to AXIN2 is unproven.'
          }
        ],
        sources: [ 'axin2Review', 'axin2Leclerc', 'axin2Review2026' ]
      },
      {
        title: 'Skin and other cancers',
        rows: [
          {
            label: 'Women',
            text: 'Skin cancer or tumors in 2% of women, fewer than men; melanoma, keratoacanthoma, neuroblastoma, salivary gland, and head and neck cancers reported. The link to AXIN2 is unproven for all.'
          },
          {
            label: 'Men',
            text: 'Skin cancer or tumors in 10% of men, more than women; melanoma, keratoacanthoma, neuroblastoma, prostate, salivary gland, and head and neck cancers reported. The link to AXIN2 is unproven for all.'
          }
        ],
        sources: [ 'axin2Review', 'axin2Leclerc', 'axin2Review2026' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate colonoscopy here; refer upper endoscopy, surgery, and dental care on triggers.',
      summary: 'No other cancer screening is established for AXIN2.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Cancer-associated AXIN2 variants are loss-of-function; many missense variants cause tooth agenesis alone.',
          actions: [
            [
              'Loss-of-function variant (nonsense, frameshift, canonical splice-site, or start-loss), particularly in the region encoding the SMAD3-binding domain (exons 6–9, most often exon 8)',
              'The plan below applies. Check that the report names oligodontia-colorectal cancer syndrome or AXIN2-associated polyposis.',
              [ 'axin2Leclerc', 'axin2Danish', 'axin2Clingen' ]
            ],
            [
              'Missense variant, or a report naming tooth agenesis only',
              'Mostly isolated tooth agenesis without known cancer predisposition. Ask the laboratory which condition was classified, and refer to clinical genetics before cancer surveillance.',
              [ 'axin2Leclerc', 'axin2Danish' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Track start age, interval, findings, and next due date; gastroenterology performs the procedures.',
          actions: [
            [
              'Age 25–30 years, or earlier by family history',
              'High-quality colonoscopy (NCCN); if past the start age, arrange it now. EHTG/ESCP: from age 18 years, as for MAP.',
              [ 'axin2Force', 'axin2Pdq', 'axin2Ehtg' ]
            ],
            [ 'No polyps found', 'Repeat every 2–3 years.', [ 'axin2Force', 'axin2Pdq' ] ],
            [
              'Polyps found',
              'Repeat every 1–2 years, interval set by gastroenterology. Tell the endoscopist the diagnosis: severe post-polypectomy bleeding was reported in two carriers.',
              [ 'axin2Force', 'axin2Pdq', 'axin2Leclerc' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'No referral is automatic.',
          actions: [
            [
              'Polyp burden too great for colonoscopy',
              'Refer to colorectal surgery to consider risk-reducing surgery.',
              [ 'axin2Force', 'axin2Pdq' ]
            ],
            [
              'When colonoscopy starts',
              'Consider a baseline upper endoscopy, given reported ampullary and small bowel cancers: Leclerc proposes MAP-like surveillance and the 2026 review suggests upper endoscopy every 3 years. NCCN makes no recommendation.',
              [ 'axin2Leclerc', 'axin2Review2026', 'axin2Pdq' ]
            ],
            [
              'Duodenal polyps, family small bowel or ampullary cancer, or gastroenterology advises it',
              'Upper endoscopy. NCCN makes no recommendation; others propose MAP-like surveillance, or every 3 years or more often by findings (2026 review).',
              [ 'axin2Pdq', 'axin2Leclerc', 'axin2Review2026' ]
            ]
          ]
        },
        {
          title: 'Test relatives; address teeth',
          decision: 'Missing teeth are a clue, not a test.',
          actions: [
            [
              'First-degree relatives',
              'Offer familial variant testing, then cascade, regardless of missing teeth; each child has a 50% chance. Relatives who test negative follow population screening.',
              [ 'axin2Ehtg', 'axin2Leclerc', 'axin2Danish' ]
            ],
            [
              'Carrier or at-risk child with missing permanent teeth',
              'Refer to dentistry. Tooth agenesis often appears in childhood, long before bowel findings.',
              [ 'axin2Review', 'axin2Review2026' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate colonoscopy here; refer upper endoscopy, surgery, and dental care on triggers.',
      summary: 'No other cancer screening is established for AXIN2.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Cancer-associated AXIN2 variants are loss-of-function; many missense variants cause tooth agenesis alone.',
          actions: [
            [
              'Loss-of-function variant (nonsense, frameshift, canonical splice-site, or start-loss), particularly in the region encoding the SMAD3-binding domain (exons 6–9, most often exon 8)',
              'The plan below applies. Check that the report names oligodontia-colorectal cancer syndrome or AXIN2-associated polyposis.',
              [ 'axin2Leclerc', 'axin2Danish', 'axin2Clingen' ]
            ],
            [
              'Missense variant, or a report naming tooth agenesis only',
              'Mostly isolated tooth agenesis without known cancer predisposition. Ask the laboratory which condition was classified, and refer to clinical genetics before cancer surveillance.',
              [ 'axin2Leclerc', 'axin2Danish' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Track start age, interval, findings, and next due date; gastroenterology performs the procedures.',
          actions: [
            [
              'Age 25–30 years, or earlier by family history',
              'High-quality colonoscopy (NCCN); if past the start age, arrange it now. EHTG/ESCP: from age 18 years, as for MAP.',
              [ 'axin2Force', 'axin2Pdq', 'axin2Ehtg' ]
            ],
            [ 'No polyps found', 'Repeat every 2–3 years.', [ 'axin2Force', 'axin2Pdq' ] ],
            [
              'Polyps found',
              'Repeat every 1–2 years, interval set by gastroenterology. Tell the endoscopist the diagnosis: severe post-polypectomy bleeding was reported in two carriers.',
              [ 'axin2Force', 'axin2Pdq', 'axin2Leclerc' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'No referral is automatic.',
          actions: [
            [
              'Polyp burden too great for colonoscopy',
              'Refer to colorectal surgery to consider risk-reducing surgery.',
              [ 'axin2Force', 'axin2Pdq' ]
            ],
            [
              'When colonoscopy starts',
              'Consider a baseline upper endoscopy, given reported ampullary and small bowel cancers: Leclerc proposes MAP-like surveillance and the 2026 review suggests upper endoscopy every 3 years. NCCN makes no recommendation.',
              [ 'axin2Leclerc', 'axin2Review2026', 'axin2Pdq' ]
            ],
            [
              'Duodenal polyps, family small bowel or ampullary cancer, or gastroenterology advises it',
              'Upper endoscopy. NCCN makes no recommendation; others propose MAP-like surveillance, or every 3 years or more often by findings (2026 review).',
              [ 'axin2Pdq', 'axin2Leclerc', 'axin2Review2026' ]
            ]
          ]
        },
        {
          title: 'Test relatives; address teeth',
          decision: 'Missing teeth are a clue, not a test.',
          actions: [
            [
              'First-degree relatives',
              'Offer familial variant testing, then cascade, regardless of missing teeth; each child has a 50% chance. Relatives who test negative follow population screening.',
              [ 'axin2Ehtg', 'axin2Leclerc', 'axin2Danish' ]
            ],
            [
              'Carrier or at-risk child with missing permanent teeth',
              'Refer to dentistry. Tooth agenesis often appears in childhood, long before bowel findings.',
              [ 'axin2Review', 'axin2Review2026' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Breast, ovarian, skin, small bowel, ampullary, and other reported cancers have no AXIN2-specific screening (no penetrance data); follow population screening adjusted for family history.',
    sources: [ 'axin2Pdq', 'axin2Leclerc' ]
  },
  otherGuidance: null,
  closingNote: 'After colorectal cancer, surveillance of the remaining colon and rectum continues.',
  details: [
    {
      title: 'Severity',
      text: 'Highly variable, from several hundred adenomas to one. Most carriers have attenuated polyposis (under 100 polyps) after age 35 years, similar to MUTYH-associated polyposis.',
      sources: [ 'axin2Leclerc' ]
    },
    {
      title: 'Which AXIN2 variants count',
      text: 'Mostly frameshift or nonsense changes removing the SMAD3-binding and DIX domains, enriched in the SMAD3-binding region. Most common: p.Arg656* and p.Asn666Glnfs*41.',
      sources: [ 'axin2Leclerc', 'axin2Review' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for oligodontia-cancer predisposition syndrome (2023). First family: Finland, 2004. The clinically recognized syndrome is rare (91 published carriers). Loss-of-function variants occur in about 1 in 5,000 population controls (gnomAD), which suggests penetrance in unselected carriers is lower than in clinic series.',
      sources: [ 'axin2Clingen', 'axin2Leclerc', 'axin2Review' ]
    },
    {
      title: 'Oligodontia as a marker',
      text: 'Oligodontia with colorectal polyposis or cancer strongly suggests AXIN2. Younger carriers in published series often had only a dental finding.',
      sources: [ 'axin2Leclerc', 'axin2Review' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic AXIN2 condition is described; ClinGen curates only the dominant syndrome. Manage as above and refer to clinical genetics.',
    sources: [ 'axin2Clingen' ]
  },
  notes: [
    'No penetrance estimate exists for AXIN2. Proportions on this page come from carriers found through polyposis, cancer, or dental clinics and describe what was seen in them, not the risk to a carrier found on a panel. The odds ratio measures enrichment in referred patients, not lifetime risk.',
    'The colonoscopy schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, and Gastric) as summarized by FORCE (page updated July 16, 2026) and NCI PDQ (citing Version 3.2024); the primary NCCN document was not accessed. No GeneReviews chapter on AXIN2 was found.',
    'International guidance differs on timing. EHTG/ESCP (2024) lists AXIN2 among rare adenomatous polyposis genes, starts surveillance at age 18 years following MAP, and lists only oligodontia and ectodermal dysplasia as extra-gastrointestinal features. Leclerc et al. propose MAP-like surveillance, including the upper tract.',
    'A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'axin2Force', 'axin2Pdq', 'axin2Ehtg', 'axin2Leclerc', 'axin2Review' ],
  sources: {
    axin2Force: {
      title: 'Colorectal cancer screening by gene',
      label: 'FORCE · Colorectal screening',
      url: 'https://www.facingourrisk.org/info/risk-management-and-treatment/screening-and-risk-reduction/by-cancer-type/colorectal/screening',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Colorectal, Endometrial, and Gastric Version 1.2026 for AXIN2: colonoscopy from age 25–30 years, earlier based on family history, every 2–3 years without polyps and every 1–2 years with polyps; consider surgery for unmanageable polyps. Page updated July 16, 2026.'
    },
    axin2Pdq: {
      title: 'Genetics of Colorectal Cancer (PDQ), health professional version',
      label: 'NCI PDQ · Colorectal genetics · 2025',
      url: 'https://www.cancer.gov/types/colorectal/hp/colorectal-genetics-pdq',
      type: 'Clinical reference',
      note: 'Updated March 21, 2025. AXIN2 section: NCCN Version 3.2024 colonoscopy schedule and surgery for unmanageable polyposis; no extracolonic recommendation because penetrance data are lacking.'
    },
    axin2Ehtg: {
      title: 'Updated European guidelines for clinical management of familial adenomatous polyposis (FAP), MUTYH-associated polyposis (MAP), gastric adenocarcinoma, proximal polyposis of the stomach (GAPPS) and other rare adenomatous polyposis syndromes: a joint EHTG-ESCP revision',
      label: 'Zaffaroni et al. · Br J Surg 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11081080/',
      type: 'European professional guideline',
      note: 'AXIN2 included in polyposis panels; extra-GI features listed as ectodermal dysplasia and oligodontia; surveillance for rare syndromes from age 18 years following MAP; testing of all first-degree relatives in dominant syndromes (OAPS.2B).'
    },
    axin2Leclerc: {
      title: 'AXIN2 germline testing in a French cohort validates pathogenic variants as a rare cause of predisposition to colorectal polyposis and cancer',
      label: 'Leclerc et al. · Genes Chromosomes Cancer 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10107344/',
      type: 'Laboratory case series with population comparison',
      note: '15 carriers from 11 families. Loss-of-function variants 0.24% of referred patients against 0.020% of gnomAD controls, OR 11.89 (95% CI 5.103–28.93; printed 11.39 in the results); polyposis in 10 of 11 scoped; colorectal cancer in 5 of 15; tooth agenesis in 9 of 13; proposes MAP-like surveillance.'
    },
    axin2Review: {
      title: 'AXIN2 variants, tooth agenesis, and cancer risk: a systematic review',
      label: 'Ratanasereeprasert et al. · BMC Oral Health 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12584280/',
      type: 'Systematic review of case reports',
      note: '91 patients with 34 AXIN2 variants from 20 studies; nonsense variants average 12.9 missing teeth; among 63 with cancer data, colorectal cancer or polyps in 78% of men and 71% of women, breast 7% and ovarian 7% of women, skin 10% of men.'
    },
    axin2Review2026: {
      title: 'The other colonic polyposis syndromes: evolving insights and guidance for endoscopists',
      label: 'Int J Colorectal Dis · 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13553667/',
      type: 'Narrative review',
      note: 'Oligodontia-colorectal cancer syndrome: prevalence below 1 in 1,000,000, penetrance uncertain but likely moderate to high, oligodontia may precede GI findings, upper endoscopy every 3 years suggested.'
    },
    axin2Danish: {
      title: 'Danish guidelines for management of non-APC-associated hereditary polyposis syndromes',
      label: 'Jelsig et al. · Hered Cancer Clin Pract 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8499431/',
      type: 'National guideline',
      note: 'AXIN2-associated polyposis: heterozygous pathogenic variant, especially in exon 8; adenomas from 0 to more than 100; oligodontia or ectodermal dysplasia in most families; other variants cause oligodontia only.'
    },
    axin2Clingen: {
      title: 'AXIN2: oligodontia-cancer predisposition syndrome',
      label: 'ClinGen gene-disease validity · 2023',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_cb1ae839-6186-44f7-85fe-8642b6c180ba-2023-12-20T180000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Hereditary Cancer Gene Curation Expert Panel, December 20, 2023.'
    }
  }
};
