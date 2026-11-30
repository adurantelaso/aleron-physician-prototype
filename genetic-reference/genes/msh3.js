// MSH3, biallelic (MSH3-associated adenomatous polyposis, familial adenomatous polyposis 4).
// Heterozygous MSH3 is not a Lynch syndrome gene; see "If one copy is affected".
// Very few biallelic individuals are published; no risk estimate exists for any outcome.
export default {
  symbol: 'MSH3',
  genotype: 'Biallelic',
  meta: {
    full: 'mutS homolog 3',
    sub: 'MSH3-associated polyposis',
    tags: 'MSH3 familial adenomatous polyposis 4 FAP4 adenomatous polyposis colorectal cancer duodenal adenoma gastric cancer astrocytoma mismatch repair EMAST autosomal recessive'
  },
  summary: 'Biallelic MSH3 variants cause a rare recessive adenomatous polyposis with colorectal and duodenal adenomas. Too few people are described to quantify cancer risk; surveillance borrows from MUTYH.',
  table: {
    caption: 'Polyposis and cancer risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Lifetime risk (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'polyposis',
        name: 'Colorectal adenomatous polyposis',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'duodenal',
        name: 'Duodenal adenomas',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'gastric',
        name: 'Gastric cancer',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      },
      {
        id: 'brain',
        name: 'Brain tumor (astrocytoma)',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'Colorectal cancer: 1 of 4 described; NCCN regards risk as elevated. † Single case; association unconfirmed.'
  },
  riskDetails: {
    notes: [
      'Based on 4 people in 2 families (2 of 102 with unexplained polyposis, plus affected siblings). Tumors show EMAST, not classic Lynch microsatellite instability.'
    ],
    sections: [
      {
        title: 'Colorectal adenomatous polyposis',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: All 4 had colorectal adenomas, at age 32–36 years where reported; more than 40 polyps in one, adenomas throughout the colon in another.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: All 4 had colorectal adenomas, at age 32–36 years where reported; more than 40 polyps in one, adenomas throughout the colon in another.'
          }
        ],
        sources: [ 'msh3Adam', 'msh3Clingen' ]
      },
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Rectal adenocarcinoma in 1 of 4, at age 56 years. NCCN: elevated, no number given; population 2.8% to age 80 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Rectal adenocarcinoma in 1 of 4, at age 56 years. NCCN: elevated, no number given; population 2.8% to age 80 years.'
          }
        ],
        sources: [ 'msh3Adam', 'msh3Myriad' ]
      },
      {
        title: 'Duodenal adenomas',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 3 of 4, at age 42–50 years where reported; one needed excision of large adenomas at 42 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 3 of 4, at age 42–50 years where reported; one needed excision of large adenomas at 42 years.'
          }
        ],
        sources: [ 'msh3Adam' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Signet-ring cell carcinoma in one person at age 59 years.' },
          { label: 'Men', text: 'Sexes pooled: Signet-ring cell carcinoma in one person at age 59 years.' }
        ],
        sources: [ 'msh3Adam', 'msh3Ehtg' ]
      },
      {
        title: 'Brain tumor (astrocytoma)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Grade II astrocytoma in one person at age 26 years. Brain tumors are typical of constitutional mismatch repair deficiency from other genes.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Grade II astrocytoma in one person at age 26 years. Brain tumors are typical of constitutional mismatch repair deficiency from other genes.'
          }
        ],
        sources: [ 'msh3Adam', 'msh3Ehtg' ]
      },
      {
        title: 'Benign thyroid and breast findings',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Benign thyroid adenomas in 2 of 4 (ages 35 and 42 years) and intraductal breast papillomas in 2 of 4; significance unknown. No screening change.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Benign thyroid adenomas in 2 of 4 (ages 35 and 42 years) and intraductal breast papillomas in 2 of 4; significance unknown. No screening change.'
          }
        ],
        sources: [ 'msh3Adam' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Schedule endoscopies here; refer surgery decisions to a polyposis center.',
      summary: 'No proven screening for other cancers.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Most MSH3 results on a panel are a single variant; the schedule below is for two.',
          actions: [
            [
              'One variant',
              'No established polyposis or Lynch risk; screen by age and family history (see If one copy is affected).',
              [ 'msh3Clingen', 'msh3Myriad' ]
            ],
            [
              'Two variants',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance. Start the schedule below only once confirmed.',
              [ 'msh3Adam', 'msh3Ehtg' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Already past the start age: arrange colonoscopy now.',
          actions: [
            [
              'Age 25–30 years onward',
              'Colonoscopy every 2–3 years (NCCN). EHTG/ESCP applies the MUTYH schedule: from age 18 years, every 1–2 years; when polyps are found, use the shorter interval.',
              [ 'msh3Myriad', 'msh3Ehtg' ]
            ],
            [
              'Polyps not controllable endoscopically, or cancer',
              'Refer to a colorectal surgeon at a polyposis center.',
              [ 'msh3Myriad', 'msh3Ehtg' ]
            ]
          ]
        },
        {
          title: 'Refer for upper endoscopy',
          decision: 'Extrapolated from MUTYH; no MSH3 guideline.',
          actions: [
            [
              'Age 35 years onward',
              'Upper endoscopy with view of the duodenum and ampulla, at most every 3 years, interval set by findings.',
              [ 'msh3Ehtg', 'msh3Adam' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms, test relatives',
          decision: 'The result alone does not justify these.',
          actions: [
            [ 'Upper abdominal symptoms, anemia, or weight loss', 'Prompt upper endoscopy.', [ 'msh3Adam' ] ],
            [
              'Headache, seizure, or focal neurologic symptoms',
              'Prompt brain imaging; no brain screening schedule.',
              [ 'msh3Adam', 'msh3Myriad' ]
            ],
            [
              'Cancer genetics',
              'Test siblings for both variants: each has a 25% chance of two copies. Every child inherits one variant; with carrier frequency about 1 in 300, a child’s risk is under 1 in 600 unless the parents are related, when partner testing should be considered.',
              [ 'msh3Ehtg' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Schedule endoscopies here; refer surgery decisions to a polyposis center.',
      summary: 'No proven screening for other cancers.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Most MSH3 results on a panel are a single variant; the schedule below is for two.',
          actions: [
            [
              'One variant',
              'No established polyposis or Lynch risk; screen by age and family history (see If one copy is affected).',
              [ 'msh3Clingen', 'msh3Myriad' ]
            ],
            [
              'Two variants',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance. Start the schedule below only once confirmed.',
              [ 'msh3Adam', 'msh3Ehtg' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Already past the start age: arrange colonoscopy now.',
          actions: [
            [
              'Age 25–30 years onward',
              'Colonoscopy every 2–3 years (NCCN). EHTG/ESCP applies the MUTYH schedule: from age 18 years, every 1–2 years; when polyps are found, use the shorter interval.',
              [ 'msh3Myriad', 'msh3Ehtg' ]
            ],
            [
              'Polyps not controllable endoscopically, or cancer',
              'Refer to a colorectal surgeon at a polyposis center.',
              [ 'msh3Myriad', 'msh3Ehtg' ]
            ]
          ]
        },
        {
          title: 'Refer for upper endoscopy',
          decision: 'Extrapolated from MUTYH; no MSH3 guideline.',
          actions: [
            [
              'Age 35 years onward',
              'Upper endoscopy with view of the duodenum and ampulla, at most every 3 years, interval set by findings.',
              [ 'msh3Ehtg', 'msh3Adam' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms, test relatives',
          decision: 'The result alone does not justify these.',
          actions: [
            [ 'Upper abdominal symptoms, anemia, or weight loss', 'Prompt upper endoscopy.', [ 'msh3Adam' ] ],
            [
              'Headache, seizure, or focal neurologic symptoms',
              'Prompt brain imaging; no brain screening schedule.',
              [ 'msh3Adam', 'msh3Myriad' ]
            ],
            [
              'Cancer genetics',
              'Test siblings for both variants: each has a 25% chance of two copies. Every child inherits one variant; with carrier frequency about 1 in 300, a child’s risk is under 1 in 600 unless the parents are related, when partner testing should be considered.',
              [ 'msh3Ehtg' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Gastric, brain, and other cancers: no MSH3-specific screening; follow population screening.',
    sources: [ 'msh3Myriad', 'msh3Ehtg' ]
  },
  otherGuidance: null,
  closingNote: 'After colorectal cancer, surveillance of the remaining colon and duodenum continues.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for familial adenomatous polyposis 4 (recessive), Disputed for Lynch syndrome (dominant), August 29, 2024. An uncommon cause of adult-onset polyposis. The Lynch schedule (gynecologic surgery, urinary screening) does not apply.',
      sources: [ 'msh3Clingen', 'msh3Ehtg' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'Not shown to cause polyposis; the Lynch syndrome link is disputed (ClinGen), and no management guidelines exist. About 1 in 300 people carry one loss-of-function MSH3 variant. Screen as for the general population, adjusted for family history; partner testing matters only if the partner is a blood relative.',
    sources: [ 'msh3Clingen', 'msh3Myriad', 'msh3Adam', 'msh3Ehtg' ]
  },
  notes: [
    'The colonoscopy schedule follows NCCN Colorectal, Endometrial, Esophageal, and Gastric Version 1.2026 as summarized by a testing laboratory (Myriad, updated September 15, 2026), whose footnote for the schedule is missing from its reference list; FORCE has no MSH3 page. The primary NCCN document was not accessed. The upper endoscopy step extrapolates the EHTG/ESCP 2024 MUTYH schedule, which that guideline extends to rare polyposis genes.',
    'International guidance differs: NCCN, as summarized, starts colonoscopy at age 25–30 years every 2–3 years; EHTG/ESCP starts at age 18 years every 1–2 years. EHTG/ESCP was read in full through Europe PMC; Adam et al. (2016) was read in part through PMC.',
    'All clinical information comes from 4 people in 2 families. A risk that is not established is not a zero risk, and new reports may change this page.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'msh3Myriad', 'msh3Ehtg', 'msh3Adam' ],
  sources: {
    msh3Adam: {
      title: 'Exome sequencing identifies biallelic MSH3 germline mutations as a recessive subtype of colorectal adenomatous polyposis',
      label: 'Adam et al. · Am J Hum Genet 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4974087/',
      type: 'Exome sequencing case series',
      note: 'Two unrelated index cases among 102 with unexplained polyposis, each with an affected sibling: colorectal and duodenal adenomas, rectal cancer at age 56 years, signet-ring gastric cancer at age 59 years, grade II astrocytoma at age 26 years; EMAST and loss of MSH3 protein in tumors; heterozygous loss-of-function allele frequency below 0.2% in population datasets; thyroid adenomas and breast papillomas in both index cases.'
    },
    msh3Ehtg: {
      title: 'Updated European guidelines for clinical management of familial adenomatous polyposis (FAP), MUTYH-associated polyposis (MAP), gastric adenocarcinoma, proximal polyposis of the stomach (GAPPS) and other rare adenomatous polyposis syndromes: a joint EHTG-ESCP revision',
      label: 'Zaffaroni et al. · Br J Surg 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11081080/',
      type: 'European professional guideline',
      note: 'Br J Surg 2024;111:znae070. Rare polyposis genes, including MSH3, follow the MUTYH schedule from age 18 years (colonoscopy every 1–2 years; upper endoscopy from age 35 years at intervals of no more than 3 years); MSH3 extraintestinal data scarce; sibling testing; carrier rate about 1 in 300. Read in full through Europe PMC.'
    },
    msh3Myriad: {
      title: 'MSH3 biallelic: cancer risk and management',
      label: 'Myriad · MSH3 gene result',
      url: 'https://myriad.com/gene-results/MSH3/2/',
      type: 'Laboratory summary of NCCN',
      note: 'Updated September 15, 2026; cites NCCN Colorectal, Endometrial, Esophageal, and Gastric Version 1.2026 (June 16). Colonoscopy from age 25–30 years every 2–3 years; surgical evaluation by cancer and polyp features; colorectal risk elevated without a number (population 2.8% to age 80 years); no guidelines for other cancers. The single-copy page (myriad.com/gene-results/MSH3/1/) states that one variant is not believed to raise cancer risk and that no management guidelines exist.'
    },
    msh3Clingen: {
      title: 'ClinGen gene-disease validity: MSH3',
      label: 'ClinGen · MSH3',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:7326',
      type: 'Expert curation',
      note: 'Hereditary Cancer GCEP: Definitive for familial adenomatous polyposis 4 (autosomal recessive) and Disputed for Lynch syndrome (autosomal dominant), both August 29, 2024.'
    }
  }
};
