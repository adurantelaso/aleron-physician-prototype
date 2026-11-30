// POLE (polymerase proofreading-associated polyposis), heterozygous exonuclease-domain missense variant.
// Built to the ATM content standard, modeled on MLH1 and APOB. Risk horizon is age 70 years (Palles 2022 curves).
export default {
  symbol: 'POLE',
  genotype: 'Heterozygous exonuclease-domain missense variant',
  meta: {
    full: 'DNA polymerase epsilon, catalytic subunit',
    sub: 'Polymerase proofreading polyposis',
    tags: 'PPAP Polyposis Adenomas Colorectal cancer Duodenal cancer Endometrial cancer Ovarian cancer Brain tumor Glioblastoma Exonuclease domain FILS IMAGe'
  },
  summary: 'An exonuclease-domain POLE missense variant causes polymerase proofreading-associated polyposis: attenuated polyposis with high colorectal cancer risk, about 74–90% by age 70 years in clinic series and lower in a segregation analysis, and lower but real duodenal, endometrial, ovarian, and brain tumor risks. Truncating variants and variants outside the exonuclease domain do not cause it.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 70 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk: 'About 74–90%‡', odds: 'Not established' },
        men: { risk: 'About 74–90%‡', odds: 'Not established' }
      },
      {
        id: 'adenomas',
        name: 'Colorectal adenomas',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'duodenal',
        name: 'Duodenal cancer',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'endometrial',
        name: 'Endometrial cancer',
        women: { risk: 'About 25%', odds: 'Not established' },
        men: null
      },
      {
        id: 'ovarian',
        name: 'Ovarian cancer',
        women: { risk: 'Not established', odds: 'Not established' },
        men: null
      },
      {
        id: 'brain',
        name: 'Brain tumor',
        women: { risk: 'Not established', odds: 'Not established' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'From curves in 105 carriers, not corrected for screening or surgery, in carriers found mostly through cancer or polyposis; the colorectal curve pools both sexes. ‡ About 90% in that series and 74% in a second clinic series (51 carriers, 10 families); 32–40% in one segregation analysis. A carrier found on a panel without family history may be at lower risk. Other cells: only counts or another age horizon published (see Evidence). † Preliminary.'
  },
  riskDetails: {
    notes: [ '105 carriers, mostly found through cancer or polyposis; curve values have no confidence intervals.' ],
    sections: [
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'About 90% by age 70 years (sexes pooled). 70 of 105 (67%), median age 43–44.5 years. Across POLE and POLD1, 15 carriers had colorectal cancer before age 30 years, the youngest at 14 years, and men had higher risk than women (p = 0.0096). p.Leu424Val did not differ clearly from other variants. About 30% of cancers in both genes arose without adenomas; 4 of 28 tested POLE cancers (14.3%) were microsatellite unstable.'
          },
          {
            label: 'Men',
            text: 'About 90% by age 70 years (sexes pooled). 70 of 105 (67%), median age 43–44.5 years. Across POLE and POLD1, 15 carriers had colorectal cancer before age 30 years, the youngest at 14 years, and men had higher risk than women (p = 0.0096). p.Leu424Val did not differ clearly from other variants. About 30% of cancers in both genes arose without adenomas; 4 of 28 tested POLE cancers (14.3%) were microsatellite unstable.'
          },
          {
            label: 'Other estimates',
            text: 'Mur et al. 2020: 51 carriers from 10 families, 11.1% by age 30, 48.5% by age 50, and 74% (95% CI 51.6–86.1%) by age 70 years, similar by sex. Segregation analysis of 41 families (364 relatives): 40% (95% CI 26–57%) in men and 32% (20–47%) in women by age 70 years, as corrected by the authors; earlier figures of 28% and 21% were withdrawn as errors. p.Leu424Val (19 families): 97% (85–99%) in men and 92% (75–99%) in women, not restated after the correction. HR 12.2 (95% CI 7.35–20.2), a segregation-analysis hazard ratio against population incidence, not an OR, and not restated after the correction. Lifetime colon cancer above 20%, against 4% in the population.'
          }
        ],
        sources: [ 'polePalles', 'polePdq', 'poleBuchanan', 'poleForceBlog' ]
      },
      {
        title: 'Colorectal adenomas',
        rows: [
          {
            label: 'Women',
            text: '78 of 105 (74%; sexes pooled), median age 36 years; 100 of 105 (95%) had adenomas, cancer, or both. 1–100 polyps where counted (median 12), mostly tubular or tubulovillous, some hyperplastic.'
          },
          {
            label: 'Men',
            text: '78 of 105 (74%; sexes pooled), median age 36 years; 100 of 105 (95%) had adenomas, cancer, or both. 1–100 polyps where counted (median 12), mostly tubular or tubulovillous, some hyperplastic.'
          }
        ],
        sources: [ 'polePalles' ]
      },
      {
        title: 'Duodenal cancer',
        rows: [
          {
            label: 'Women',
            text: '10 of 105 (9.5%; sexes pooled), median age 54–55 years; duodenal adenomas in 16 (15%), median age 43 years, two before age 18 years. Adenomas in over 50% of carriers of either gene who had upper endoscopy; many never had one, so the true rate is uncertain. Population risk 0.01–0.04%.'
          },
          {
            label: 'Men',
            text: '10 of 105 (9.5%; sexes pooled), median age 54–55 years; duodenal adenomas in 16 (15%), median age 43 years, two before age 18 years. Adenomas in over 50% of carriers of either gene who had upper endoscopy; many never had one, so the true rate is uncertain. Population risk 0.01–0.04%.'
          }
        ],
        sources: [ 'polePalles', 'poleForceBlog' ]
      },
      {
        title: 'Endometrial cancer',
        rows: [
          {
            label: 'Women',
            text: 'About 25% by age 70 years; 5 of 43 (12%), median age 53 years, one before age 50 years, none before 45 years in either gene. Lower than POLD1 (p = 0.001). eviQ: above 10% by age 75 years for POLE and POLD1 together, against 1.5%.'
          }
        ],
        sources: [ 'polePalles', 'poleEviq' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: '5 of 43 (12%) at ages 33–45 years, one bilateral and two synchronous with endometrial cancer; histology unknown. No cumulative figure. Above general-population risk (NCCN).'
          }
        ],
        sources: [ 'polePalles', 'poleAmbry' ]
      },
      {
        title: 'Brain tumor',
        rows: [
          {
            label: 'Women',
            text: '9 of 105 (9%; sexes pooled), median age 35 years: glioblastomas at ages 30–61 years, an astrocytoma at 15 years, an oligodendroglioma at 30 years. Rare variants give a childhood picture resembling constitutional mismatch repair deficiency. eviQ: increased but not quantified, against 0.5% for all brain cancers by age 75 years.'
          },
          {
            label: 'Men',
            text: '9 of 105 (9%; sexes pooled), median age 35 years: glioblastomas at ages 30–61 years, an astrocytoma at 15 years, an oligodendroglioma at 30 years. Rare variants give a childhood picture resembling constitutional mismatch repair deficiency. eviQ: increased but not quantified, against 0.5% for all brain cancers by age 75 years.'
          }
        ],
        sources: [ 'polePalles', 'poleEhtg', 'poleEviq' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: 'About 20% by age 60 years in 40 women with data; 6 of 43 (14%), median age 49 years. Unproven and short of UK moderate-risk screening criteria. Limited evidence.'
          },
          { label: 'Men', text: 'None reported.' }
        ],
        sources: [ 'polePalles', 'poleAmbry' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate both endoscopies and gynecologic follow-up here; refer for preventive surgery.',
      summary: 'Plan hysterectomy with salpingo-oophorectomy after childbearing.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only exonuclease-domain missense variants cause this polyposis.',
          actions: [
            [
              'Exonuclease-domain missense (amino acids 268–471, exons 9–14), such as p.Leu424Val',
              'This plan applies if the report names polymerase proofreading-associated polyposis or POLE-related polyposis and colorectal cancer syndrome.',
              [ 'polePalles', 'poleDanish', 'poleClingen' ]
            ],
            [
              'Truncating, splice-site, or other loss-of-function variant, or missense outside the exonuclease domain',
              'Not this plan; no evidence links loss-of-function variants to polyposis. Ask the laboratory which condition it was classified for and refer to clinical genetics before starting surveillance.',
              [ 'poleDanish', 'poleEhtg' ]
            ],
            [
              'A variant other than p.Leu424Val, a de novo variant, or childhood cancer in the family',
              'Refer to clinical genetics; these variants can give a more severe picture with childhood cancer, so children who carry it may need surveillance from childhood, tailored case by case (Danish guideline); EHTG/ESCP considers starting 5 years earlier for aggressive or CMMRD-like phenotypes.',
              [ 'poleDanish', 'poleEhtg' ]
            ],
            [
              'Limited classification data, or a family history that does not fit',
              'These variants are hard to classify. Ask the laboratory for its evidence; refer to clinical genetics if history and result disagree.',
              [ 'polePalles', 'polePdq' ]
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
              [ 'poleForce', 'poleAmbry', 'polePalles', 'poleEhtg' ]
            ],
            [
              'No polyps',
              'Repeat every 2–3 years (NCCN); Palles et al. at least every 2 years, eviQ every 2 years. Favor 2 years: about 30% of colorectal cancers arose without adenomas.',
              [ 'poleForce', 'polePalles', 'poleEviq' ]
            ],
            [
              'Polyps found',
              'Repeat every 1–2 years, set by gastroenterology from polyp number, size, and histology.',
              [ 'poleForce', 'poleEviq' ]
            ],
            [
              'Age 25–30 years, or earlier with duodenal cancer in the family',
              'Baseline upper endoscopy of the duodenum and stomach (NCCN), with individualized follow-up; eviQ repeats every 5 years or by polyp load and Spigelman stage.',
              [ 'poleAmbry', 'polePalles', 'poleEviq' ]
            ]
          ]
        },
        {
          title: 'Discuss aspirin and modifiable risk',
          decision: 'Aspirin is extrapolated from Lynch syndrome and untested in POLE.',
          actions: [
            [
              'Adults without contraindication',
              'Discuss low-dose aspirin; eviQ advises considering 100–300 mg daily.',
              [ 'poleEviq' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, exercise, limited alcohol, and sun protection.',
              [ 'poleEviq' ]
            ]
          ]
        },
        {
          title: 'Plan gynecologic care',
          decision: 'Biopsy for bleeding; no routine imaging.',
          actions: [
            [
              'At least yearly',
              'Ask about abnormal uterine or postmenopausal bleeding; biopsy for any. Transvaginal ultrasound after menopause is optional, not sensitive or specific enough to recommend; eviQ finds no evidence for ultrasound or aspiration biopsy surveillance.',
              [ 'poleAmbry', 'poleForceBlog', 'poleEviq' ]
            ],
            [
              'Childbearing complete, or from age 40 years',
              'Refer to gynecology for risk-reducing hysterectomy with bilateral salpingo-oophorectomy, given ovarian cancers at 33–45 years; eviQ offers hysterectomy with or without salpingo-oophorectomy. Expert opinion.',
              [ 'polePalles', 'poleEviq' ]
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
              [ 'poleForce', 'polePalles', 'poleEviq' ]
            ],
            [
              'Duodenal adenoma 1 cm or larger, or advanced Spigelman stage',
              'Gastroenterology considers polypectomy; eviQ considers duodenectomy for Spigelman stage IV. No medication to lower duodenal risk outside a trial.',
              [ 'polePalles', 'poleEviq' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'A POLE result alone does not justify these.',
          actions: [
            [
              'Breast screening discussion',
              'Offer referral to a high-risk breast service for discussion, especially with breast cancer in close relatives or a young diagnosis in the family; the excess is unproven (about 20% by age 60 years in 40 women). Encourage breast awareness.',
              [ 'polePalles' ]
            ],
            [
              'New headache, seizure, or focal neurologic symptom',
              'Arrange prompt brain imaging. No routine brain MRI under US guidance; eviQ suggests considering it annually.',
              [ 'polePalles', 'poleEviq', 'polePdq' ]
            ],
            [
              'Cancer genetics',
              'Test first-degree relatives, then cascade; each child has a 50% chance of inheriting it. Colorectal cancer has occurred at 14 years and some guidelines start colonoscopy at 14–18 years, so agree timing for children with genetics. Relatives who test negative follow population screening.',
              [ 'poleEhtg', 'polePalles', 'poleEviq' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate both endoscopies here; refer for endoscopic therapy or surgery.',
      summary: 'A POLE result alone is not a cancer diagnosis.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only exonuclease-domain missense variants cause this polyposis.',
          actions: [
            [
              'Exonuclease-domain missense (amino acids 268–471, exons 9–14), such as p.Leu424Val',
              'This plan applies if the report names polymerase proofreading-associated polyposis or POLE-related polyposis and colorectal cancer syndrome.',
              [ 'polePalles', 'poleDanish', 'poleClingen' ]
            ],
            [
              'Truncating, splice-site, or other loss-of-function variant, or missense outside the exonuclease domain',
              'Not this plan; no evidence links loss-of-function variants to polyposis. Ask the laboratory which condition it was classified for and refer to clinical genetics before starting surveillance.',
              [ 'poleDanish', 'poleEhtg' ]
            ],
            [
              'A variant other than p.Leu424Val, a de novo variant, or childhood cancer in the family',
              'Refer to clinical genetics; these variants can give a more severe picture with childhood cancer, so children who carry it may need surveillance from childhood, tailored case by case (Danish guideline); EHTG/ESCP considers starting 5 years earlier for aggressive or CMMRD-like phenotypes.',
              [ 'poleDanish', 'poleEhtg' ]
            ],
            [
              'Limited classification data, or a family history that does not fit',
              'These variants are hard to classify. Ask the laboratory for its evidence; refer to clinical genetics if history and result disagree.',
              [ 'polePalles', 'polePdq' ]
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
              [ 'poleForce', 'poleAmbry', 'polePalles', 'poleEhtg' ]
            ],
            [
              'No polyps',
              'Repeat every 2–3 years (NCCN); Palles et al. at least every 2 years, eviQ every 2 years. Favor 2 years: about 30% of colorectal cancers arose without adenomas.',
              [ 'poleForce', 'polePalles', 'poleEviq' ]
            ],
            [
              'Polyps found',
              'Repeat every 1–2 years, set by gastroenterology from polyp number, size, and histology.',
              [ 'poleForce', 'poleEviq' ]
            ],
            [
              'Age 25–30 years, or earlier with duodenal cancer in the family',
              'Baseline upper endoscopy of the duodenum and stomach (NCCN), with individualized follow-up; eviQ repeats every 5 years or by polyp load and Spigelman stage.',
              [ 'poleAmbry', 'polePalles', 'poleEviq' ]
            ]
          ]
        },
        {
          title: 'Discuss aspirin and modifiable risk',
          decision: 'Aspirin is extrapolated from Lynch syndrome and untested in POLE.',
          actions: [
            [
              'Adults without contraindication',
              'Discuss low-dose aspirin; eviQ advises considering 100–300 mg daily.',
              [ 'poleEviq' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, exercise, limited alcohol, and sun protection.',
              [ 'poleEviq' ]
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
              [ 'poleForce', 'polePalles', 'poleEviq' ]
            ],
            [
              'Duodenal adenoma 1 cm or larger, or advanced Spigelman stage',
              'Gastroenterology considers polypectomy; eviQ considers duodenectomy for Spigelman stage IV. No medication to lower duodenal risk outside a trial.',
              [ 'polePalles', 'poleEviq' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'A POLE result alone does not justify these.',
          actions: [
            [
              'New headache, seizure, or focal neurologic symptom',
              'Arrange prompt brain imaging. No routine brain MRI under US guidance; eviQ suggests considering it annually.',
              [ 'polePalles', 'poleEviq', 'polePdq' ]
            ],
            [
              'Cancer genetics',
              'Test first-degree relatives, then cascade; each child has a 50% chance of inheriting it. Colorectal cancer has occurred at 14 years and some guidelines start colonoscopy at 14–18 years, so agree timing for children with genetics. Relatives who test negative follow population screening.',
              [ 'poleEhtg', 'polePalles', 'poleEviq' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Breast, brain, pancreatic, skin, and other reported cancers have no POLE-specific screening under NCCN (eviQ suggests considering annual brain MRI); otherwise use population screening adjusted for family history.',
    sources: [ 'poleAmbry', 'polePdq', 'poleEviq' ]
  },
  otherGuidance: {
    title: 'Other cancer guidance',
    items: [
      {
        name: 'Other reported cancers',
        text: 'Pancreatic, ureter, ampullary, esophageal, and basal cell cancers occurred in a few carriers; melanoma has limited evidence. No screening beyond family history.',
        sources: [ 'polePalles', 'poleAmbry' ],
        populations: [ 'women' ]
      },
      {
        name: 'Other reported cancers',
        text: 'Pancreatic, prostate, ureter, ampullary, esophageal, and basal cell cancers occurred in a few carriers; melanoma has limited evidence. No screening beyond family history.',
        sources: [ 'polePalles', 'poleAmbry' ],
        populations: [ 'men' ]
      }
    ]
  },
  closingNote: 'After colorectal cancer, surgery is individualized; extended (subtotal) resection may be considered because metachronous risk is likely high; surveillance of the remaining bowel, duodenum, and uterus continues.',
  details: [
    {
      title: 'Severity',
      text: 'Most carriers have attenuated polyposis, but a minority have a Lynch-like picture with early cancer and few polyps; polyp count did not predict cancer. 16 carriers across both genes had more than one colorectal cancer; tumors at more than one site occurred in 29% of men and 47% of women with POLE variants.',
      sources: [ 'polePalles' ]
    },
    {
      title: 'Which variants count',
      text: 'Pathogenic variants impair proofreading; p.Leu424Val is the most frequent. A likely pathogenic variant maps to amino acids 268–471, is very rare (allele frequency below 1 in 100,000), affects a conserved residue at or next to an exonuclease motif, is predicted damaging by two or more tools, and spares polymerase function.',
      sources: [ 'polePalles', 'poleDanish', 'poleEhtg' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive (2023). Estimates rest on few families with uneven screening and clinic ascertainment; extracolonic associations are less certain than colorectal.',
      sources: [ 'poleClingen', 'polePalles' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Tumors are often hypermutated (more than 100 variants per megabase) and can respond to immune checkpoint inhibitors regardless of microsatellite status. Subtotal rather than segmental colectomy has been raised because metachronous risk is likely high; there is no firm surgical recommendation.',
      sources: [ 'polePdq', 'poleBuchanan', 'polePalles' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the heterozygous guidance. Biallelic POLE variants that reduce or remove the protein, usually truncating or splice variants, cause recessive developmental syndromes: FILS (facial dysmorphism, immunodeficiency, livedo, short stature) and IMAGe. Refer to pediatric genetics and immunology. Two exonuclease-domain missense variants have no separate guidance; refer to clinical genetics. This plan does not apply.',
    sources: [ 'poleFils', 'poleDanish' ]
  },
  notes: [
    'Risk figures come mainly from Palles et al. 2022, approximate values to age 70 years from cumulative incidence curves with sexes pooled and no correction for screening or surgery, in carriers found mostly through cancer or polyposis. They are cumulative, not remaining risk at the patient’s current age. Carrier counts are given where no curve figure was published. Palles et al. give two median ages for colorectal (43 and 44.5 years) and duodenal cancer (55 and 54 years) in the text and summary table; both are shown as a range.',
    'The colonoscopy schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, and Gastric) as summarized by FORCE (page updated July 16, 2026) and NCI PDQ (citing Version 3.2024). Upper endoscopy and endometrial guidance follow NCCN Version 1.2025 as summarized by Ambry Genetics; the Version 1.2026 wording for these points was not verified, and the primary NCCN document was not accessed. No GeneReviews chapter on polymerase proofreading-associated polyposis was found; the condition appears only in differential-diagnosis tables of other chapters, which were blocked by the NCBI bot check.',
    'International guidance differs. Palles et al. start colonoscopy at age 14 years, at least every 2 years, and upper endoscopy at 25 years. EHTG/ESCP (2024) starts gastrointestinal surveillance at 18 years, 5 years earlier for aggressive family phenotypes, and lists endometrial, breast, ovarian, and brain tumors without schedules. eviQ (Australia, Version 10, February 2026) uses colonoscopy every 2 years and upper endoscopy every 5 years from 25 years, considers aspirin, and suggests considering annual brain MRI.',
    'The breast, brain, and other extracolonic associations rest on small, clinic-ascertained series. Exact variant, family history, prior cancer, and prior surgery change management. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'polePalles', 'poleForce', 'polePdq', 'poleAmbry', 'poleEhtg', 'poleEviq' ],
  sources: {
    polePalles: {
      title: 'The clinical features of polymerase proof-reading associated polyposis (PPAP) and recommendations for patient management',
      label: 'Palles et al. · Fam Cancer 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8964588/',
      type: 'Case series and management recommendations',
      note: '105 POLE carriers with probably pathogenic exonuclease-domain variants. Colorectal cancer about 90% and endometrial cancer about 25% by age 70 years; duodenal, ovarian, brain, and breast counts; colonoscopy from age 14 years at least every 2 years, upper endoscopy from 25 years, discussion of hysterectomy with salpingo-oophorectomy, variant filters.'
    },
    poleEhtg: {
      title: 'Updated European guidelines for clinical management of familial adenomatous polyposis (FAP), MUTYH-associated polyposis (MAP), gastric adenocarcinoma, proximal polyposis of the stomach (GAPPS) and other rare adenomatous polyposis syndromes: a joint EHTG-ESCP revision',
      label: 'Zaffaroni et al. · Br J Surg 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11081080/',
      type: 'European professional guideline',
      note: 'PPAP section: exonuclease-domain testing, gastrointestinal surveillance from age 18 years following MAP (5 years earlier for aggressive or CMMRD-like phenotypes), extra-GI tumor table, testing of all first-degree relatives (OAPS.2B).'
    },
    poleForce: {
      title: 'Colorectal cancer screening by gene',
      label: 'FORCE · Colorectal screening',
      url: 'https://www.facingourrisk.org/info/risk-management-and-treatment/screening-and-risk-reduction/by-cancer-type/colorectal/screening',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Genetic/Familial High-Risk Assessment: Colorectal, Endometrial, and Gastric Version 1.2026 for POLE: colonoscopy from age 25–30 years or 2–5 years before the earliest family onset if under 25, every 2–3 years without polyps and every 1–2 years with polyps; surgery for unmanageable polyps. Page updated July 16, 2026.'
    },
    poleForceBlog: {
      title: 'Information for people with inherited POLD1 and POLE mutations',
      label: 'FORCE · POLD1 and POLE · 2025',
      url: 'https://www.facingourrisk.org/blog/information-for-people-with-inherited-pold1-and-pole-mutations',
      type: 'Patient summary of NCCN',
      note: 'Published June 18, 2025; NCCN version not stated. Lifetime colon cancer risk above 20% against 4%; endometrial symptom evaluation; general-population duodenal risk 0.01–0.04%.'
    },
    poleAmbry: {
      title: 'Clinician management resource for POLE',
      label: 'Ambry Genetics · POLE · 2025',
      url: 'https://www.ambrygen.com/file/material/view/2519/CMR_UYR_Combo_POLE_0725_FINAL.pdf',
      type: 'Laboratory summary of NCCN',
      note: 'Summarizes NCCN Colorectal, Endometrial, and Gastric Version 1.2025 (accessed June 16, 2025): colonoscopy schedule, endometrial symptom evaluation, transvaginal ultrasound at clinician discretion, baseline upper endoscopy at 25–30 years; ovarian, brain, and extracolonic GI cancers above population risk; breast and melanoma limited evidence.'
    },
    polePdq: {
      title: 'Genetics of Colorectal Cancer (PDQ), health professional version',
      label: 'NCI PDQ · Colorectal genetics · 2025',
      url: 'https://www.cancer.gov/types/colorectal/hp/colorectal-genetics-pdq',
      type: 'Clinical reference',
      note: 'Updated March 21, 2025. NCCN Version 3.2024 schedule for POLE; insufficient evidence for extracolonic prevention; Mur et al. 2020 risks (74% by age 70 years); hypermutation and immune checkpoint response; difficulty classifying exonuclease-domain variants.'
    },
    poleEviq: {
      title: 'POLE or POLD1 (polymerase proofreading-associated polyposis): risk management',
      label: 'eviQ · Guideline 1913 · v10 2026',
      url: 'https://www.eviq.org.au/cancer-genetics/adult/risk-management/1913-pole-or-pold1-polymerase-proofreading-polypo',
      type: 'Australian clinical guideline',
      note: 'Version 10, updated February 23, 2026; expert opinion. Colonoscopy every 2 years from age 25 years, aspirin 100–300 mg daily, upper endoscopy every 5 years from 25 years, discussion of risk-reducing hysterectomy with or without salpingo-oophorectomy, consider annual brain MRI; endometrial risk above 10% by age 75 years.'
    },
    poleBuchanan: {
      title: 'Risk of colorectal cancer for carriers of a germ-line mutation in POLE or POLD1',
      label: 'Buchanan et al. · Genet Med 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5943186/',
      type: 'Segregation analysis',
      note: '41 POLE families. The 2018 correction (Genet Med 2018;20(10):1299, PMID 29388942) replaced the abstract figures with 40% (men) and 32% (women) by age 70 years and revised the conclusion toward Lynch-like annual colonoscopy; the Results text was not amended and still shows the withdrawn 28% and 21%. p.Leu424Val 97% and 92% and HR 12.2 appear only in the unamended Results text. Metachronous risk likely increased, raising subtotal colectomy.'
    },
    poleDanish: {
      title: 'Danish guidelines for management of non-APC-associated hereditary polyposis syndromes',
      label: 'Jelsig et al. · Hered Cancer Clin Pract 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8499431/',
      type: 'National guideline',
      note: 'Defines POLE-associated polyposis as an exonuclease-domain (exons 9–14) missense variant; no evidence that loss-of-function variants cause polyposis; biallelic truncating or splice variants cause IMAGe and FILS syndromes.'
    },
    poleClingen: {
      title: 'POLE: POLE-related polyposis and colorectal cancer syndrome',
      label: 'ClinGen gene-disease validity · 2023',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_8b5306f4-0422-42fc-9f67-2d9b263e4e1e-2023-07-05T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Hereditary Cancer Gene Curation Expert Panel, July 5, 2023.'
    },
    poleFils: {
      title: 'Polymerase ε1 mutation in a human syndrome with facial dysmorphism, immunodeficiency, livedo, and short stature ("FILS syndrome")',
      label: 'Pachlopnik Schmid et al. · J Exp Med 2012',
      url: 'https://pubmed.ncbi.nlm.nih.gov/23230001/',
      type: 'Family study',
      note: 'Abstract read. A homozygous splice-altering POLE variant in a consanguineous family caused FILS syndrome with reduced protein expression.'
    }
  }
};
