// POLD1 (polymerase proofreading-associated polyposis), heterozygous exonuclease-domain missense variant.
// Built to the ATM content standard, modeled on MLH1 and APOB; shares guideline sources with POLE. Risk horizon is age 70 years.
export default {
  symbol: 'POLD1',
  genotype: 'Heterozygous exonuclease-domain missense variant',
  meta: {
    full: 'DNA polymerase delta 1, catalytic subunit',
    sub: 'Polymerase proofreading polyposis',
    tags: 'PPAP Polyposis Adenomas Colorectal cancer Endometrial cancer Breast cancer Duodenal Brain tumor Exonuclease domain MDPL Lipodystrophy'
  },
  summary: 'An exonuclease-domain POLD1 missense variant causes polymerase proofreading-associated polyposis: attenuated polyposis with colorectal cancer in about half of carriers by age 70 years and endometrial cancer in about three quarters of women, on small numbers. Other POLD1 variants cause different conditions or none.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 70 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk: 'About 50%', odds: 'Not established' },
        men: { risk: 'About 50%', odds: 'Not established' }
      },
      {
        id: 'adenomas',
        name: 'Colorectal adenomas',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'endometrial',
        name: 'Endometrial cancer',
        women: { risk: 'About 75%', odds: 'Not established' },
        men: null
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      },
      {
        id: 'duodenal',
        name: 'Duodenal adenoma or cancer',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'ovarian',
        name: 'Ovarian cancer',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: null
      },
      {
        id: 'brain',
        name: 'Brain tumor',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'From curves in 27 carriers, not corrected for screening or surgery; imprecise. Colorectal estimates pool both sexes. Adenomas and breast: only counts or another age horizon published (see Evidence). † Preliminary.'
  },
  riskDetails: {
    notes: [
      '27 carriers (17 women), mostly found through cancer or polyposis; curve values have no confidence intervals.'
    ],
    sections: [
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'About 50% by age 70 years (sexes pooled), lower than POLE (p = 0.027). 12 of 27 (44%), median age 41 years; none had prior adenoma removal and 5 had no reported adenomas. Across POLE and POLD1, men had higher risk than women (p = 0.0096).'
          },
          {
            label: 'Men',
            text: 'About 50% by age 70 years (sexes pooled), lower than POLE (p = 0.027). 12 of 27 (44%), median age 41 years; none had prior adenoma removal and 5 had no reported adenomas. Across POLE and POLD1, men had higher risk than women (p = 0.0096).'
          },
          {
            label: 'Other estimates',
            text: '9 families, 69 relatives, mean age at colorectal cancer 39.7 years. Segregation analysis: 63% (95% CI 15–99%) in men and 52% (11–99%) in women by age 70 years, as corrected by the authors; earlier figures of 90% and 82% were withdrawn as errors. HR 87.2 (95% CI 15.3–495), a segregation-analysis hazard ratio against population incidence, not an OR, and not restated after the correction. Lifetime colon cancer above 20%, against 4% in the population.'
          }
        ],
        sources: [ 'pold1Palles', 'pold1Buchanan', 'pold1ForceBlog' ]
      },
      {
        title: 'Colorectal adenomas',
        rows: [
          {
            label: 'Women',
            text: '18 of 27 (67%; sexes pooled), median age 43 years; 23 of 27 had adenomas, cancer, or both. 2–70 polyps (median 13), mostly tubular or tubulovillous; hyperplastic polyps in five.'
          },
          {
            label: 'Men',
            text: '18 of 27 (67%; sexes pooled), median age 43 years; 23 of 27 had adenomas, cancer, or both. 2–70 polyps (median 13), mostly tubular or tubulovillous; hyperplastic polyps in five.'
          }
        ],
        sources: [ 'pold1Palles' ]
      },
      {
        title: 'Endometrial cancer',
        rows: [
          {
            label: 'Women',
            text: 'About 75% by age 70 years, higher than POLE (p = 0.018). 9 of 17 (53%), median age 52 years; three before age 50 years, none before 45 years. eviQ: above 10% by age 75 years for POLE and POLD1 together, against 1.5%.'
          }
        ],
        sources: [ 'pold1Palles', 'pold1Ambry', 'pold1Eviq' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: 'About 30% by age 60 years; 4 of 17 (24%), median age 62 years (range 52–65 years). Above the general population but unproven, and short of UK moderate-risk screening criteria. Limited evidence.'
          },
          { label: 'Men', text: 'None reported.' }
        ],
        sources: [ 'pold1Palles', 'pold1Ambry' ]
      },
      {
        title: 'Duodenal adenoma or cancer',
        rows: [
          {
            label: 'Women',
            text: 'No duodenal cancer reported. 2 of 27 (9%; sexes pooled) had duodenal adenomas, median age 55 years, both with colorectal disease; not significantly different from POLE.'
          },
          {
            label: 'Men',
            text: 'No duodenal cancer reported. 2 of 27 (9%; sexes pooled) had duodenal adenomas, median age 55 years, both with colorectal disease; not significantly different from POLE.'
          }
        ],
        sources: [ 'pold1Palles', 'pold1Ambry' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: 'None among 17 women, against 5 of 43 with POLE (not significant). eviQ: limited evidence of increase.'
          }
        ],
        sources: [ 'pold1Palles', 'pold1Eviq' ]
      },
      {
        title: 'Brain tumor',
        rows: [
          {
            label: 'Women',
            text: 'One of 27 (sexes pooled), from an original p.Ser478Asn family: two astrocytomas at age 26 years. Limited evidence; eviQ notes a trend in both genes.'
          },
          {
            label: 'Men',
            text: 'One of 27 (sexes pooled), from an original p.Ser478Asn family: two astrocytomas at age 26 years. Limited evidence; eviQ notes a trend in both genes.'
          }
        ],
        sources: [ 'pold1Palles', 'pold1Ambry', 'pold1Eviq' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate both endoscopies and gynecologic follow-up here; refer for hysterectomy.',
      summary: 'Endometrial cancer leads in women carriers; plan hysterectomy after childbearing.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only exonuclease-domain missense variants cause polyposis.',
          actions: [
            [
              'Exonuclease-domain missense (amino acids 304–533, exons 6–12), such as p.Ser478Asn or p.Leu474Pro',
              'This plan applies if the report names polymerase proofreading-associated polyposis or POLD1-related polyposis and colorectal cancer.',
              [ 'pold1Palles', 'pold1Danish', 'pold1Clingen' ]
            ],
            [
              'Single-codon in-frame deletion at the polymerase active site, or a report naming MDPL',
              'Not this plan; it indicates MDPL (mandibular hypoplasia, deafness, progeroid features, lipodystrophy). Refer to clinical genetics and endocrinology for metabolic assessment, not polyposis surveillance.',
              [ 'pold1Weedon', 'pold1ClingenMdpl' ]
            ],
            [
              'Truncating, splice-site, or other loss-of-function variant, or missense outside the exonuclease domain',
              'Not this plan; no evidence links loss-of-function variants to polyposis or cancer. Ask the laboratory which condition it was classified for and refer to clinical genetics.',
              [ 'pold1Danish', 'pold1Ehtg' ]
            ]
          ]
        },
        {
          title: 'Keep both endoscopies on schedule',
          decision: 'Record the start age, interval, findings, and next due date.',
          actions: [
            [
              'Age 25–30 years, or 2–5 years before the earliest family colorectal cancer if before 25 years',
              'High-quality colonoscopy (NCCN); if past the start age, arrange it now. Palles et al. start at 14 years and EHTG/ESCP at 18 years; agree the start for adolescents with gastroenterology.',
              [ 'pold1Force', 'pold1Ambry', 'pold1Palles', 'pold1Ehtg' ]
            ],
            [
              'No polyps',
              'Repeat every 2–3 years (NCCN); Palles et al. at least every 2 years, eviQ every 2 years. Favor 2 years: 5 of 12 carriers with colorectal cancer had no reported adenomas.',
              [ 'pold1Force', 'pold1Palles', 'pold1Eviq' ]
            ],
            [
              'Polyps found',
              'Repeat every 1–2 years, set by gastroenterology from polyp number, size, and histology.',
              [ 'pold1Force', 'pold1Eviq' ]
            ],
            [
              'Age 30–35 years, or earlier with duodenal cancer in the family',
              'Baseline upper endoscopy of the duodenum and stomach (NCCN), with individualized follow-up. Palles et al. and eviQ start at 25 years; eviQ repeats every 5 years or by polyp load and Spigelman stage.',
              [ 'pold1Ambry', 'pold1Palles', 'pold1Eviq' ]
            ]
          ]
        },
        {
          title: 'Discuss aspirin and modifiable risk',
          decision: 'Aspirin is extrapolated from Lynch syndrome and untested in POLD1.',
          actions: [
            [
              'Adults without contraindication',
              'Discuss low-dose aspirin; eviQ advises considering 100–300 mg daily. NCCN (laboratory summary, Version 1.2025) does not address aspirin for POLD1.',
              [ 'pold1Eviq', 'pold1Ambry' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, exercise, limited alcohol, and sun protection.',
              [ 'pold1Eviq' ]
            ]
          ]
        },
        {
          title: 'Plan gynecologic care',
          decision: 'Biopsy for bleeding; no routine imaging.',
          actions: [
            [
              'At least yearly',
              'Ask about abnormal uterine or postmenopausal bleeding; biopsy for any. Transvaginal ultrasound after menopause is optional, not sensitive or specific enough to recommend.',
              [ 'pold1Ambry', 'pold1ForceBlog' ]
            ],
            [
              'Age 40 years onward while surgery is deferred',
              'Routine endometrial surveillance is not supported: Palles et al. advise risk-reducing surgery instead, and eviQ finds no evidence for ultrasound or biopsy surveillance; one earlier series (Bellido) proposed it from age 40 years. If surgery is deferred, rely on prompt biopsy for any abnormal bleeding.',
              [ 'pold1Palles', 'pold1Eviq' ]
            ],
            [
              'Childbearing complete, or from age 40 years',
              'Refer to gynecology for risk-reducing hysterectomy, considering bilateral salpingo-oophorectomy; ovarian risk is uncertain, so oophorectomy is individual. Expert opinion.',
              [ 'pold1Palles', 'pold1Eviq' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist decisions',
          decision: 'Each needs a trigger.',
          actions: [
            [
              'Polyps too many to manage by colonoscopy',
              'Refer to colorectal surgery; colectomy with ileorectal or ileo-distal sigmoid anastomosis is usually most appropriate. No prophylactic colectomy while polyps are controlled endoscopically.',
              [ 'pold1Force', 'pold1Palles', 'pold1Eviq' ]
            ],
            [
              'Duodenal adenoma 1 cm or larger, or advanced Spigelman stage',
              'Gastroenterology considers polypectomy; eviQ considers duodenectomy for Spigelman stage IV.',
              [ 'pold1Palles', 'pold1Eviq' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'A POLD1 result alone does not justify these.',
          actions: [
            [
              'Breast screening discussion',
              'Offer high-risk breast service referral, especially with breast cancer in close relatives or a young diagnosis in the family. Encourage breast awareness.',
              [ 'pold1Palles' ]
            ],
            [
              'New headache, seizure, or focal neurologic symptom',
              'Arrange prompt brain imaging. No routine brain MRI under US guidance; eviQ suggests considering it annually.',
              [ 'pold1Palles', 'pold1Eviq', 'pold1Pdq' ]
            ],
            [
              'Cancer genetics',
              'Test first-degree relatives, then cascade; each child has a 50% chance of inheriting it. Some guidelines start colonoscopy at 14–18 years, so agree timing for children with genetics. Relatives who test negative follow population screening.',
              [ 'pold1Ehtg', 'pold1Palles', 'pold1Eviq' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate both endoscopies here; refer for endoscopic therapy or surgery.',
      summary: 'A POLD1 result alone is not a cancer diagnosis.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only exonuclease-domain missense variants cause polyposis.',
          actions: [
            [
              'Exonuclease-domain missense (amino acids 304–533, exons 6–12), such as p.Ser478Asn or p.Leu474Pro',
              'This plan applies if the report names polymerase proofreading-associated polyposis or POLD1-related polyposis and colorectal cancer.',
              [ 'pold1Palles', 'pold1Danish', 'pold1Clingen' ]
            ],
            [
              'Single-codon in-frame deletion at the polymerase active site, or a report naming MDPL',
              'Not this plan. MDPL (mandibular hypoplasia, deafness, progeroid features, lipodystrophy) also causes hypogonadism; refer to clinical genetics and endocrinology for metabolic assessment, not polyposis surveillance.',
              [ 'pold1Weedon', 'pold1ClingenMdpl' ]
            ],
            [
              'Truncating, splice-site, or other loss-of-function variant, or missense outside the exonuclease domain',
              'Not this plan; no evidence links loss-of-function variants to polyposis or cancer. Ask the laboratory which condition it was classified for and refer to clinical genetics.',
              [ 'pold1Danish', 'pold1Ehtg' ]
            ]
          ]
        },
        {
          title: 'Keep both endoscopies on schedule',
          decision: 'Record the start age, interval, findings, and next due date.',
          actions: [
            [
              'Age 25–30 years, or 2–5 years before the earliest family colorectal cancer if before 25 years',
              'High-quality colonoscopy (NCCN); if past the start age, arrange it now. Palles et al. start at 14 years and EHTG/ESCP at 18 years; agree the start for adolescents with gastroenterology.',
              [ 'pold1Force', 'pold1Ambry', 'pold1Palles', 'pold1Ehtg' ]
            ],
            [
              'No polyps',
              'Repeat every 2–3 years (NCCN); Palles et al. at least every 2 years, eviQ every 2 years. Favor 2 years: 5 of 12 carriers with colorectal cancer had no reported adenomas.',
              [ 'pold1Force', 'pold1Palles', 'pold1Eviq' ]
            ],
            [
              'Polyps found',
              'Repeat every 1–2 years, set by gastroenterology from polyp number, size, and histology.',
              [ 'pold1Force', 'pold1Eviq' ]
            ],
            [
              'Age 30–35 years, or earlier with duodenal cancer in the family',
              'Baseline upper endoscopy of the duodenum and stomach (NCCN), with individualized follow-up. Palles et al. and eviQ start at 25 years; eviQ repeats every 5 years or by polyp load and Spigelman stage.',
              [ 'pold1Ambry', 'pold1Palles', 'pold1Eviq' ]
            ]
          ]
        },
        {
          title: 'Discuss aspirin and modifiable risk',
          decision: 'Aspirin is extrapolated from Lynch syndrome and untested in POLD1.',
          actions: [
            [
              'Adults without contraindication',
              'Discuss low-dose aspirin; eviQ advises considering 100–300 mg daily. NCCN (laboratory summary, Version 1.2025) does not address aspirin for POLD1.',
              [ 'pold1Eviq', 'pold1Ambry' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, exercise, limited alcohol, and sun protection.',
              [ 'pold1Eviq' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist decisions',
          decision: 'Each needs a trigger.',
          actions: [
            [
              'Polyps too many to manage by colonoscopy',
              'Refer to colorectal surgery; colectomy with ileorectal or ileo-distal sigmoid anastomosis is usually most appropriate. No prophylactic colectomy while polyps are controlled endoscopically.',
              [ 'pold1Force', 'pold1Palles', 'pold1Eviq' ]
            ],
            [
              'Duodenal adenoma 1 cm or larger, or advanced Spigelman stage',
              'Gastroenterology considers polypectomy; eviQ considers duodenectomy for Spigelman stage IV.',
              [ 'pold1Palles', 'pold1Eviq' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'A POLD1 result alone does not justify these.',
          actions: [
            [
              'New headache, seizure, or focal neurologic symptom',
              'Arrange prompt brain imaging. No routine brain MRI under US guidance; eviQ suggests considering it annually.',
              [ 'pold1Palles', 'pold1Eviq', 'pold1Pdq' ]
            ],
            [
              'Cancer genetics',
              'Test first-degree relatives, then cascade; each child has a 50% chance of inheriting it. Some guidelines start colonoscopy at 14–18 years, so agree timing for children with genetics. Relatives who test negative follow population screening.',
              [ 'pold1Ehtg', 'pold1Palles', 'pold1Eviq' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Breast, ovarian, brain, and other reported cancers have no POLD1-specific screening under NCCN (eviQ suggests considering annual brain MRI); otherwise use population screening adjusted for family history.',
    sources: [ 'pold1Ambry', 'pold1Pdq', 'pold1Eviq' ]
  },
  otherGuidance: {
    title: 'Other cancer guidance',
    items: [
      {
        name: 'Other reported cancers',
        text: 'Mesothelioma and basal cell carcinoma occurred in single carriers; no screening beyond family history.',
        sources: [ 'pold1Palles' ]
      }
    ]
  },
  closingNote: 'After colorectal or endometrial cancer, surgery is individualized; surveillance of the remaining bowel, duodenum, and other organs continues.',
  details: [
    {
      title: 'Severity',
      text: 'Most carriers have attenuated polyposis of 10–100 polyps; a minority present like Lynch syndrome, with early cancer and few polyps. Tumors at more than one site: 2 of 10 men, 10 of 17 women.',
      sources: [ 'pold1Palles' ]
    },
    {
      title: 'Which variants count',
      text: 'Pathogenic variants impair proofreading: p.Ser478Asn, p.Leu474Pro, p.Pro327Leu, and p.Asp316 substitutions. A likely pathogenic variant maps to amino acids 304–533, is very rare, affects a conserved residue at or next to an exonuclease motif, is predicted damaging by two or more tools, and spares polymerase function.',
      sources: [ 'pold1Palles', 'pold1Danish', 'pold1Weedon' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive (2023); the MONDO term is now obsolete, which does not change the evidence. Estimates rest on 27 carriers from a handful of families.',
      sources: [ 'pold1Clingen', 'pold1Palles' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Tumors can be hypermutated and respond to immune checkpoint inhibitors regardless of microsatellite status. Colorectal surgery is individualized.',
      sources: [ 'pold1Pdq', 'pold1Palles' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the heterozygous guidance. Biallelic POLD1 variants have been linked to non-severe combined immunodeficiency from polymerase delta deficiency (ClinGen Limited, 2026); refer to immunology and clinical genetics. Two exonuclease-domain variants have no separate guidance. This plan does not apply.',
    sources: [ 'pold1ClingenScid' ]
  },
  notes: [
    'Risk figures come mainly from Palles et al. 2022, approximate values to age 70 years from cumulative incidence curves in 27 POLD1 carriers, not corrected for screening or surgery, in carriers found mostly through cancer or polyposis. They are cumulative, not remaining risk at the patient’s current age, and are imprecise. Carrier counts are given where no curve figure was published.',
    'The colonoscopy schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, and Gastric) as summarized by FORCE (page updated July 16, 2026) and NCI PDQ (citing Version 3.2024). Upper endoscopy and endometrial guidance follow NCCN Version 1.2025 as summarized by Ambry Genetics; the Version 1.2026 wording for these points was not verified, and the primary NCCN document was not accessed. No GeneReviews chapter on polymerase proofreading-associated polyposis was found; the condition appears only in differential-diagnosis tables of other chapters, which were blocked by the NCBI bot check.',
    'International guidance differs. Palles et al. start colonoscopy at age 14 years, at least every 2 years, and upper endoscopy at 25 years. EHTG/ESCP (2024) starts gastrointestinal surveillance at 18 years, 5 years earlier for aggressive family phenotypes. eviQ (Australia, Version 10, February 2026) uses colonoscopy every 2 years and upper endoscopy every 5 years from 25 years, considers aspirin, and suggests considering annual brain MRI. NCCN sets the POLD1 upper endoscopy baseline later than for POLE (30–35 against 25–30 years).',
    'The breast, ovarian, brain, and duodenal associations rest on very few carriers. Exact variant, family history, prior cancer, and prior surgery change management. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'pold1Palles', 'pold1Force', 'pold1Pdq', 'pold1Ambry', 'pold1Ehtg', 'pold1Eviq' ],
  sources: {
    pold1Palles: {
      title: 'The clinical features of polymerase proof-reading associated polyposis (PPAP) and recommendations for patient management',
      label: 'Palles et al. · Fam Cancer 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8964588/',
      type: 'Case series and management recommendations',
      note: '27 POLD1 carriers with probably pathogenic exonuclease-domain variants. Colorectal cancer about 50% and endometrial cancer about 75% by age 70 years; breast about 30% by age 60 years; colonoscopy from age 14 years at least every 2 years, upper endoscopy from 25 years, risk-reducing surgery discussion, breast referral, variant filters.'
    },
    pold1Ehtg: {
      title: 'Updated European guidelines for clinical management of familial adenomatous polyposis (FAP), MUTYH-associated polyposis (MAP), gastric adenocarcinoma, proximal polyposis of the stomach (GAPPS) and other rare adenomatous polyposis syndromes: a joint EHTG-ESCP revision',
      label: 'Zaffaroni et al. · Br J Surg 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11081080/',
      type: 'European professional guideline',
      note: 'PPAP section: exonuclease-domain testing, gastrointestinal surveillance from age 18 years following MAP (5 years earlier for aggressive phenotypes), extra-GI tumor table, testing of all first-degree relatives (OAPS.2B).'
    },
    pold1Force: {
      title: 'Colorectal cancer screening by gene',
      label: 'FORCE · Colorectal screening',
      url: 'https://www.facingourrisk.org/info/risk-management-and-treatment/screening-and-risk-reduction/by-cancer-type/colorectal/screening',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Colorectal, Endometrial, and Gastric Version 1.2026 for POLD1: colonoscopy from age 25–30 years or 2–5 years before the earliest family onset if under 25, every 2–3 years without polyps and every 1–2 years with polyps; surgery for unmanageable polyps. Page updated July 16, 2026.'
    },
    pold1ForceBlog: {
      title: 'Information for people with inherited POLD1 and POLE mutations',
      label: 'FORCE · POLD1 and POLE · 2025',
      url: 'https://www.facingourrisk.org/blog/information-for-people-with-inherited-pold1-and-pole-mutations',
      type: 'Patient summary of NCCN',
      note: 'Published June 18, 2025; NCCN version not stated. Lifetime colon cancer risk above 20% against 4%; endometrial symptom evaluation and biopsy.'
    },
    pold1Ambry: {
      title: 'Clinician management resource for POLD1',
      label: 'Ambry Genetics · POLD1 · 2025',
      url: 'https://www.ambrygen.com/file/material/view/2518/CMR_UYR_Combo_POLD1_0725_FINAL.pdf',
      type: 'Laboratory summary of NCCN',
      note: 'Summarizes NCCN Colorectal, Endometrial, and Gastric Version 1.2025: colonoscopy schedule, endometrial symptom evaluation, transvaginal ultrasound at clinician discretion, baseline upper endoscopy at 30–35 years; colon and endometrial cancer above population risk; breast and brain limited evidence.'
    },
    pold1Pdq: {
      title: 'Genetics of Colorectal Cancer (PDQ), health professional version',
      label: 'NCI PDQ · Colorectal genetics · 2025',
      url: 'https://www.cancer.gov/types/colorectal/hp/colorectal-genetics-pdq',
      type: 'Clinical reference',
      note: 'Updated March 21, 2025. NCCN Version 3.2024 schedule for POLD1; insufficient evidence for extracolonic prevention; hypermutation and immune checkpoint response.'
    },
    pold1Eviq: {
      title: 'POLE or POLD1 (polymerase proofreading-associated polyposis): risk management',
      label: 'eviQ · Guideline 1913 · v10 2026',
      url: 'https://www.eviq.org.au/cancer-genetics/adult/risk-management/1913-pole-or-pold1-polymerase-proofreading-polypo',
      type: 'Australian clinical guideline',
      note: 'Version 10, updated February 23, 2026; expert opinion. Colonoscopy every 2 years from age 25 years, aspirin 100–300 mg daily, upper endoscopy every 5 years from 25 years, risk-reducing hysterectomy discussion, no evidence for endometrial ultrasound or biopsy surveillance, consider annual brain MRI; limited evidence of ovarian risk with POLD1.'
    },
    pold1Buchanan: {
      title: 'Risk of colorectal cancer for carriers of a germ-line mutation in POLE or POLD1',
      label: 'Buchanan et al. · Genet Med 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5943186/',
      type: 'Segregation analysis',
      note: '9 POLD1 families, 69 relatives. The 2018 correction (Genet Med 2018;20(10):1299, PMID 29388942) replaced the abstract figures with 63% (men) and 52% (women) by age 70 years; the Results text was not amended and still shows the withdrawn 90% and 82%. HR 87.2 (95% CI 15.3–495) from the Results text and Table 2.'
    },
    pold1Danish: {
      title: 'Danish guidelines for management of non-APC-associated hereditary polyposis syndromes',
      label: 'Jelsig et al. · Hered Cancer Clin Pract 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8499431/',
      type: 'National guideline',
      note: 'Defines POLD1-associated polyposis as an exonuclease-domain (exons 6–12) missense variant; no evidence that loss-of-function variants cause polyposis or cancer.'
    },
    pold1Clingen: {
      title: 'POLD1: POLD1-related polyposis and colorectal cancer syndrome',
      label: 'ClinGen gene-disease validity · 2023',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_c064a017-9158-4eb5-8ea4-036e53798d2c-2023-07-05T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Hereditary Cancer Gene Curation Expert Panel, July 5, 2023; the MONDO term is now listed as obsolete.'
    },
    pold1ClingenMdpl: {
      title: 'POLD1: mandibular hypoplasia-deafness-progeroid syndrome',
      label: 'ClinGen gene-disease validity · 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_f040fe17-b319-4230-bb3f-8dde1ca5e6e1-2025-01-20T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Monogenic Diabetes Gene Curation Expert Panel, January 20, 2025.'
    },
    pold1ClingenScid: {
      title: 'POLD1: non-severe combined immunodeficiency due to polymerase delta deficiency',
      label: 'ClinGen gene-disease validity · 2026',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_73065a32-62bc-4cde-8131-f8f44c09a74f-2026-02-19T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Limited, autosomal recessive, SCID-CID Gene Curation Expert Panel, February 19, 2026.'
    },
    pold1Weedon: {
      title: 'An in-frame deletion at the polymerase active site of POLD1 causes a multisystem disorder with lipodystrophy',
      label: 'Weedon et al. · Nat Genet 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3785143/',
      type: 'Genetic discovery study',
      note: 'Abstract read. A recurring heterozygous single-codon deletion at the polymerase active site abolishes polymerase activity and causes lipodystrophy, deafness, mandibular hypoplasia, and male hypogonadism.'
    }
  }
};
