// BTD record for the Aleron genetic reference (Invitae test 16001). Recessive page: describes the biallelic genotype;
// carriers are covered under "If one copy is affected". Serum enzyme activity, not genotype alone, sets profound versus partial.
export default {
  symbol: 'BTD',
  meta: {
    full: 'Biotinidase',
    sub: 'Biotinidase deficiency',
    tags: 'biotinidase deficiency profound partial biotin multiple carboxylase deficiency seizures hearing loss optic atrophy optic neuropathy myelopathy neuropathy alopecia rash newborn screening D444H p.Asp444His biotin immunoassay interference troponin'
  },
  genotype: 'Biallelic',
  summary: 'Biallelic BTD variants impair biotin recycling. Profound deficiency (below 10% of mean normal activity) can cause neurologic, hearing, vision, and skin disease, partial (10–30%) usually only under stress; lifelong oral biotin prevents symptoms, but existing hearing, vision, and nerve damage often persists.',
  table: {
    caption: 'Untreated biotinidase deficiency',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'profound', label: 'Profound deficiency, symptomatic children (%)' },
      { key: 'partial', label: 'Partial deficiency (%)' }
    ],
    rows: [
      {
        id: 'hearing',
        name: 'Sensorineural hearing loss',
        women: { profound: '76%', partial: 'Not established' },
        men: { profound: '76%', partial: 'Not established' }
      },
      {
        id: 'seizures',
        name: 'Seizures',
        women: { profound: 'More than 70%', partial: 'Not established' },
        men: { profound: 'More than 70%', partial: 'Not established' }
      },
      {
        id: 'hypotonia',
        name: 'Hypotonia',
        women: { profound: 'More than 70%', partial: 'Not established' },
        men: { profound: 'More than 70%', partial: 'Not established' }
      },
      {
        id: 'skin',
        name: 'Skin rash or alopecia',
        women: { profound: 'More than 70%', partial: 'Not established' },
        men: { profound: 'More than 70%', partial: 'Not established' }
      },
      {
        id: 'ataxia',
        name: 'Ataxia or developmental delay',
        women: { profound: 'About 50%', partial: 'Not established' },
        men: { profound: 'About 50%', partial: 'Not established' }
      },
      {
        id: 'vision',
        name: 'Optic atrophy or other visual problems',
        women: { profound: 'About 50%', partial: 'Not established' },
        men: { profound: 'About 50%', partial: 'Not established' }
      },
      {
        id: 'coma',
        name: 'Death in metabolic coma',
        women: { profound: '13%', partial: 'Not established' },
        men: { profound: '13%', partial: 'Not established' }
      },
      {
        id: 'adult',
        name: 'Myelopathy, neuropathy, or optic neuropathy in adults',
        women: { profound: 'Not established', partial: 'Not established' },
        men: { profound: 'Not established', partial: 'Not established' }
      },
      {
        id: 'symptoms-genotype-first',
        name: 'Any symptoms in an adult found by genetic testing',
        women: { profound: 'Not established', partial: 'Not established' },
        men: { profound: 'Not established', partial: 'Not established' }
      }
    ],
    note: 'Untreated children who presented with symptoms; no penetrance estimate exists for an adult found by panel testing, and asymptomatic untreated adults with profound deficiency are reported. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'ClinGen rates the adult finding of limited actionability: penetrance in unselected adults and benefit of biotin in undiagnosed asymptomatic adults are poorly documented.',
      'Genotype predicts category only roughly; measure the enzyme.'
    ],
    sections: [
      {
        title: 'Sensorineural hearing loss',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 76%; usually does not improve with biotin. Of 44 treated from early infancy, one with symptoms before biotin needed hearing aids and three had unilateral loss not needing aids.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 76%; usually does not improve with biotin. Of 44 treated from early infancy, one with symptoms before biotin needed hearing aids and three had unilateral loss not needing aids.'
          }
        ],
        sources: [ 'btdClinGenAct', 'btdGeneReviews' ]
      },
      {
        title: 'Seizures',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: More than 70%; seizures and metabolic abnormalities resolve quickly with biotin. Symptoms usually begin at 3–6 months (range 1 week to 10 years). Partial deficiency: mild symptoms limited to stress.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: More than 70%; seizures and metabolic abnormalities resolve quickly with biotin. Symptoms usually begin at 3–6 months (range 1 week to 10 years). Partial deficiency: mild symptoms limited to stress.'
          }
        ],
        sources: [ 'btdClinGenAct', 'btdGeneReviews' ]
      },
      {
        title: 'Hypotonia',
        rows: [
          { label: 'Women', text: 'Sexes pooled: More than 70%.' },
          { label: 'Men', text: 'Sexes pooled: More than 70%.' }
        ],
        sources: [ 'btdClinGenAct' ]
      },
      {
        title: 'Skin rash or alopecia',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: More than 70%; eczematous rash, alopecia, and candidiasis. Hair regrows over weeks to months on biotin.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: More than 70%; eczematous rash, alopecia, and candidiasis. Hair regrows over weeks to months on biotin.'
          }
        ],
        sources: [ 'btdClinGenAct', 'btdGeneReviews' ]
      },
      {
        title: 'Ataxia or developmental delay',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 50%. Delay present before treatment may not fully reverse.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 50%. Delay present before treatment may not fully reverse.'
          }
        ],
        sources: [ 'btdClinGenAct', 'btdGeneReviews' ]
      },
      {
        title: 'Optic atrophy or other visual problems',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 50%, with conjunctivitis. Optic atrophy often resists biotin, especially after long delay.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 50%, with conjunctivitis. Optic atrophy often resists biotin, especially after long delay.'
          }
        ],
        sources: [ 'btdClinGenAct', 'btdGeneReviews' ]
      },
      {
        title: 'Death in metabolic coma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 4 of 31 untreated symptomatic children (13%). Not reported in partial deficiency.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 4 of 31 untreated symptomatic children (13%). Not reported in partial deficiency.'
          }
        ],
        sources: [ 'btdClinGenAct' ]
      },
      {
        title: 'Myelopathy, neuropathy, or optic neuropathy in adults',
        rows: [
          {
            label: 'Women',
            text: "Sexes pooled: Case reports: untreated adolescents and adults with profound deficiency present with myelopathy, limb weakness or neuropathy, and optic neuropathy, often first diagnosed as multiple sclerosis or neuromyelitis optica. Most improve with biotin; long-standing deficits may not (in one family, a brother's 20-year neuropathy and 10-year vision loss improved within 6 months of biotin, while an older brother's neuropathy, present since age 4 years, did not improve after 16 months)."
          },
          {
            label: 'Men',
            text: "Sexes pooled: Case reports: untreated adolescents and adults with profound deficiency present with myelopathy, limb weakness or neuropathy, and optic neuropathy, often first diagnosed as multiple sclerosis or neuromyelitis optica. Most improve with biotin; long-standing deficits may not (in one family, a brother's 20-year neuropathy and 10-year vision loss improved within 6 months of biotin, while an older brother's neuropathy, present since age 4 years, did not improve after 16 months)."
          }
        ],
        sources: [ 'btdGeneReviews', 'btdKellom', 'btdClinGenAct' ]
      },
      {
        title: 'Any symptoms in an adult found by genetic testing',
        rows: [
          {
            label: 'Women',
            text: 'Not established. Several untreated adults with profound deficiency, and enzyme-deficient siblings of affected children, never had symptoms. Partial deficiency is largely asymptomatic, with symptoms possible during illness, fever, or fasting.'
          },
          {
            label: 'Men',
            text: 'Not established. Several untreated adults with profound deficiency, and enzyme-deficient siblings of affected children, never had symptoms. Partial deficiency is largely asymptomatic, with symptoms possible during illness, fever, or fasting.'
          }
        ],
        sources: [ 'btdClinGenAct', 'btdGeneReviews' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm enzyme level, start biotin, track eye and hearing checks; refer metabolic.',
      summary: 'Confirm the enzyme level, start lifelong biotin, warn every laboratory, and test siblings.',
      steps: [
        {
          title: 'Confirm the enzyme level',
          decision: 'The category sets dose and follow-up interval.',
          actions: [
            [
              'Before any treatment or family steps',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, this is a carrier result; use the single-copy guidance.',
              [ 'btdGeneReviews', 'btdKellom' ]
            ],
            [
              'At result',
              'Measure serum biotinidase activity (inexpensive): below 10% of mean normal is profound, 10–30% partial.',
              [ 'btdGeneReviews', 'btdKellom' ]
            ],
            [
              'p.Asp444His (D444H) on the report',
              'Ask whether D444H is on the same chromosome as p.Ala171Thr. Alone opposite a profound allele it usually gives partial deficiency; c.[511G>A;1330G>C] behaves as profound. D444H on both chromosomes (homozygous) usually gives about 50% of mean normal activity; that is not biotinidase deficiency, and no biotin is needed if measured activity is above 30%. Let measured activity decide.',
              [ 'btdKellom', 'btdItaly', 'btdSwango' ]
            ],
            [
              'Activity above 30% of mean normal',
              'Not biotinidase deficiency; resolve the discordance with the laboratory or a metabolic specialist before treating or reassuring.',
              [ 'btdGeneReviews' ]
            ],
            [
              'First visit',
              'Ask about seizures, balance, leg numbness or weakness, vision or hearing loss, rash, hair loss, and recurrent fungal infection.',
              [ 'btdClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Start lifelong biotin',
          decision: 'No known toxicity; prescribe here once the category is confirmed.',
          actions: [
            [
              'Profound deficiency',
              'Oral free biotin 5–10 mg/day for life, including asymptomatic adults.',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'Partial deficiency',
              'Oral free biotin 2.5–10 mg/day for life (GeneReviews). No consensus on treating partial deficiency; 1–10 mg/day is typical (ClinGen).',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'All patients',
              'Free biotin, not a protein-bound form. Avoid raw eggs (avidin binds biotin); cooked eggs are fine.',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'Symptoms return on treatment',
              'Check adherence and order urine organic acids. Stopping biotin has caused symptoms within weeks to months, including distal weakness that only partly recovered.',
              [ 'btdGeneReviews', 'btdClinGenAct', 'btdNoncompliant' ]
            ]
          ]
        },
        {
          title: 'Warn laboratories about biotin',
          decision: 'Flag biotin use prominently in the chart.',
          actions: [
            [
              'Any immunoassay, especially troponin',
              'Milligram biotin doses can falsely raise or lower biotin-streptavidin assays; a falsely low troponin preceded one reported death. Tell the laboratory, and suspect interference when results do not fit.',
              [ 'btdFdaTroponin', 'btdFdaBiotin' ]
            ],
            [
              'Before elective testing',
              'Whether pausing biotin for some hours prevents interference is unknown (FDA). Ask which assays are susceptible rather than stopping routinely.',
              [ 'btdFdaTroponin', 'btdFdaBiotin' ]
            ]
          ]
        },
        {
          title: 'Track eye, hearing, metabolic follow-up',
          decision: 'The metabolic specialist owns dose decisions.',
          actions: [
            [
              'At diagnosis',
              'Refer to a metabolic specialist or clinical geneticist; arrange ophthalmology and audiology.',
              [ 'btdClinGenAct', 'btdGeneReviews' ]
            ],
            [
              'Profound deficiency',
              'Ophthalmology, audiology, and metabolic review yearly.',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'Partial deficiency',
              'Ophthalmology, audiology, and metabolic review every 2 years.',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'Hearing loss or optic atrophy',
              'Refer for hearing aids or cochlear implant evaluation and subspecialty ophthalmology; these usually persist despite biotin.',
              [ 'btdGeneReviews' ]
            ],
            [
              'Neuropathy, myelopathy, or vision loss',
              'Refer to neurology and confirm adherence; adult neurologic disease can improve on biotin if treated early; long-standing deficits may persist.',
              [ 'btdKellom', 'btdGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Untreated siblings can be asymptomatic until damage occurs.',
          actions: [
            [
              'Siblings',
              'Each full sibling has a 25% chance. Test every sibling, even without symptoms, by enzyme activity or familial variants so biotin starts in time.',
              [ 'btdGeneReviews', 'btdKellom' ]
            ],
            [
              'Children and partner',
              'Every child inherits one variant. Offer partner carrier testing (carrier frequency about 1 in 120). A newborn with a known affected sibling takes biotin from birth until testing is complete.',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'Pregnancy',
              'Continue biotin; women with profound deficiency on biotin have had normal pregnancies and children.',
              [ 'btdGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm enzyme level, start biotin, track eye and hearing checks; refer metabolic.',
      summary: 'Confirm the enzyme level, start lifelong biotin, warn every laboratory, and test siblings.',
      steps: [
        {
          title: 'Confirm the enzyme level',
          decision: 'The category sets dose and follow-up interval.',
          actions: [
            [
              'Before any treatment or family steps',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, this is a carrier result; use the single-copy guidance.',
              [ 'btdGeneReviews', 'btdKellom' ]
            ],
            [
              'At result',
              'Measure serum biotinidase activity (inexpensive): below 10% of mean normal is profound, 10–30% partial.',
              [ 'btdGeneReviews', 'btdKellom' ]
            ],
            [
              'p.Asp444His (D444H) on the report',
              'Ask whether D444H is on the same chromosome as p.Ala171Thr. Alone opposite a profound allele it usually gives partial deficiency; c.[511G>A;1330G>C] behaves as profound. D444H on both chromosomes (homozygous) usually gives about 50% of mean normal activity; that is not biotinidase deficiency, and no biotin is needed if measured activity is above 30%. Let measured activity decide.',
              [ 'btdKellom', 'btdItaly', 'btdSwango' ]
            ],
            [
              'Activity above 30% of mean normal',
              'Not biotinidase deficiency; resolve the discordance with the laboratory or a metabolic specialist before treating or reassuring.',
              [ 'btdGeneReviews' ]
            ],
            [
              'First visit',
              'Ask about seizures, balance, leg numbness or weakness, vision or hearing loss, rash, hair loss, and recurrent fungal infection.',
              [ 'btdClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Start lifelong biotin',
          decision: 'No known toxicity; prescribe here once the category is confirmed.',
          actions: [
            [
              'Profound deficiency',
              'Oral free biotin 5–10 mg/day for life, including asymptomatic adults.',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'Partial deficiency',
              'Oral free biotin 2.5–10 mg/day for life (GeneReviews). No consensus on treating partial deficiency; 1–10 mg/day is typical (ClinGen).',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'All patients',
              'Free biotin, not a protein-bound form. Avoid raw eggs (avidin binds biotin); cooked eggs are fine.',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'Symptoms return on treatment',
              'Check adherence and order urine organic acids. Stopping biotin has caused symptoms within weeks to months, including distal weakness that only partly recovered.',
              [ 'btdGeneReviews', 'btdClinGenAct', 'btdNoncompliant' ]
            ]
          ]
        },
        {
          title: 'Warn laboratories about biotin',
          decision: 'Flag biotin use prominently in the chart.',
          actions: [
            [
              'Any immunoassay, especially troponin',
              'Milligram biotin doses can falsely raise or lower biotin-streptavidin assays; a falsely low troponin preceded one reported death. Tell the laboratory, and suspect interference when results do not fit.',
              [ 'btdFdaTroponin', 'btdFdaBiotin' ]
            ],
            [
              'Before elective testing',
              'Whether pausing biotin for some hours prevents interference is unknown (FDA). Ask which assays are susceptible rather than stopping routinely.',
              [ 'btdFdaTroponin', 'btdFdaBiotin' ]
            ]
          ]
        },
        {
          title: 'Track eye, hearing, metabolic follow-up',
          decision: 'The metabolic specialist owns dose decisions.',
          actions: [
            [
              'At diagnosis',
              'Refer to a metabolic specialist or clinical geneticist; arrange ophthalmology and audiology.',
              [ 'btdClinGenAct', 'btdGeneReviews' ]
            ],
            [
              'Profound deficiency',
              'Ophthalmology, audiology, and metabolic review yearly.',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'Partial deficiency',
              'Ophthalmology, audiology, and metabolic review every 2 years.',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ],
            [
              'Hearing loss or optic atrophy',
              'Refer for hearing aids or cochlear implant evaluation and subspecialty ophthalmology; these usually persist despite biotin.',
              [ 'btdGeneReviews' ]
            ],
            [
              'Neuropathy, myelopathy, or vision loss',
              'Refer to neurology and confirm adherence; adult neurologic disease can improve on biotin if treated early; long-standing deficits may persist.',
              [ 'btdKellom', 'btdGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Untreated siblings can be asymptomatic until damage occurs.',
          actions: [
            [
              'Siblings',
              'Each full sibling has a 25% chance. Test every sibling, even without symptoms, by enzyme activity or familial variants so biotin starts in time.',
              [ 'btdGeneReviews', 'btdKellom' ]
            ],
            [
              'Children and partner',
              'Every child inherits one variant. Offer partner carrier testing (carrier frequency about 1 in 120). A newborn with a known affected sibling takes biotin from birth until testing is complete.',
              [ 'btdGeneReviews', 'btdClinGenAct' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: null,
  details: [
    {
      title: 'Outcome with treatment',
      text: 'Of 44 adolescents and adults treated from infancy after newborn screening, none reported major vision problems and 70% were in college or graduate school.',
      sources: [ 'btdClinGenAct', 'btdGeneReviews' ]
    },
    {
      title: 'Why adults may be undiagnosed',
      text: 'US newborn screening detects virtually all profound and partial deficiency, but programs began at different dates, so many adults were never screened.',
      sources: [ 'btdClinGenAct', 'btdKellom' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for autosomal recessive biotinidase deficiency (2020); moderate for Leigh syndrome (2021), treated as biotinidase deficiency. Adult actionability 6DC (limited); pediatric definitive.',
      sources: [ 'btdClinGen', 'btdClinGenAct' ]
    },
    {
      title: 'Enzyme activity in early childhood',
      text: 'Activity can rise through early childhood, mainly with D444H; re-measuring at 12 months is suggested. Relevance to adult categories is not established.',
      sources: [ 'btdEmilia' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'Carriers (about 1 in 120) have no deficiency and need no treatment or monitoring. If the partner is also a carrier, each child has a 25% chance of biotinidase deficiency, which newborn screening detects and biotin treats. One case report describes a symptomatic child with one identified variant and about 25% activity; a second, undetected variant is a plausible explanation. This does not change carrier management.',
    sources: [ 'btdGeneReviews', 'btdClinGenAct', 'btdNepal' ]
  },
  notes: [
    'Frequencies describe untreated symptomatic children, not adults found by panel testing, and are not risks by age. There is no genotype-first penetrance estimate.',
    'Treatment doses, follow-up intervals, and family testing follow GeneReviews Biotinidase Deficiency (Wolf, revised February 19, 2026), read as its published summary through Europe PMC because the NCBI Bookshelf full text sat behind a bot check, cross-checked against the ClinGen adult actionability report AC098. The ACMG newborn screening ACT sheet was not read. Biotin interference guidance cites the FDA troponin interference page (content current as of June 21, 2022, read October 2026), which confirms continued reports of falsely low troponin; the reported death, 100 mg supplements, and the unknown effect of pausing biotin are from the TCTMD report of the November 5, 2019 FDA update.',
    'GeneReviews and ClinGen differ slightly on the partial-deficiency dose (2.5–10 mg/day versus 1–10 mg/day) and on the profound dose (5–10 mg/day versus 5–20 mg/day); GeneReviews governs the doses shown. ClinGen notes no consensus on treating partial deficiency.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'btdGeneReviews', 'btdClinGenAct', 'btdFdaTroponin', 'btdFdaBiotin' ],
  sources: {
    btdGeneReviews: {
      title: 'Biotinidase Deficiency (GeneReviews)',
      label: 'GeneReviews · Biotinidase deficiency 2026',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1322/',
      type: 'Clinical reference',
      note: 'Wolf; revised February 19, 2026. Summary read through Europe PMC (PMID 20301497): profound below 10% and partial 10–30% of mean normal activity; biotin 5–10 mg/day (profound) and 2.5–10 mg/day (partial) for life; metabolic, eye, and hearing review yearly (profound) or every 2 years (partial); urine organic acids if symptoms return; avoid raw eggs; adult myelopathy and optic neuropathy; sibling testing; pregnancy. Full text behind an NCBI bot check.'
    },
    btdClinGenAct: {
      title: 'Biotinidase deficiency: adult actionability summary report (AC098)',
      label: 'ClinGen · Biotinidase actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC098',
      type: 'Evidence summary',
      note: 'Version 1.2.5, literature search 31 May 2022. Limited actionability for adults (score 6DC). Frequencies in untreated symptomatic children, asymptomatic untreated adults, carrier frequency 1 in 120, biotin effectiveness and dosing, surveillance intervals, raw egg avoidance, newborn screening outcomes.'
    },
    btdKellom: {
      title: 'Biotinidase deficiency is a rare, potentially treatable cause of peripheral neuropathy with or without optic neuropathy in adults',
      label: 'Kellom et al. · Mol Genet Metab Rep 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7750409/',
      type: 'Case report',
      note: 'Read in full. Two adult brothers with profound deficiency; c.[511G>A;1330G>C] (p.[Ala171Thr;Asp444His]) described as a common profound allele; enzyme confirmation after exome sequencing; discordant response to biotin; family testing.'
    },
    btdItaly: {
      title: 'High incidence of partial biotinidase deficiency in the first 3 years of a regional newborn screening program in Italy',
      label: 'Abruzzo screening · Int J Environ Res Public Health 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9265859/',
      type: 'Newborn screening cohort',
      note: 'Abstract read. All infants with confirmed partial deficiency carried D444H in compound heterozygosity with a profound allele; none had symptoms.'
    },
    btdEmilia: {
      title: 'Enzymatic evolution and longitudinal recovery in biotinidase deficiency: genotypic and clinical insights from the follow-up of a newborn-screened cohort in Emilia-Romagna, Italy',
      label: 'Emilia-Romagna cohort · Metabolites 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12471456/',
      type: 'Newborn screening cohort',
      note: 'Abstract read. 31 children (30 partial, 1 profound); activity rose through age 60 months, mainly with D444H; re-evaluation suggested at 12 months.'
    },
    btdNepal: {
      title: 'Beyond the homozygous paradigm: symptomatic partial biotinidase deficiency in a heterozygous child, first case report from Nepal',
      label: 'Case report · BMC Pediatr 2025',
      url: 'https://doi.org/10.1186/s12887-025-05822-2',
      type: 'Case report',
      note: 'Abstract read. A child with one identified BTD variant and about 25% of mean normal activity improved on biotin.'
    },
    btdFdaTroponin: {
      title: 'Biotin interference with troponin lab tests: assays subject to biotin interference',
      label: 'FDA · Biotin interference with troponin tests',
      url: 'https://www.fda.gov/medical-devices/in-vitro-diagnostics/biotin-interference-troponin-lab-tests-assays-subject-biotin-interference',
      type: 'Regulatory safety information · content current as of June 21, 2022',
      note: 'Read October 2026. FDA continues to receive adverse event reports of biotin interference causing falsely low troponin results; lists troponin assays subject to interference; links the updated safety communication UPDATE: The FDA Warns that Biotin May Interfere with Lab Tests.'
    },
    btdFdaBiotin: {
      title: 'FDA reminds clinicians about biotin interference with troponin tests',
      label: 'TCTMD · FDA biotin reminder 2019',
      url: 'https://www.tctmd.com/news/fda-reminds-clinicians-about-biotin-interference-troponin-tests',
      type: 'Regulatory safety communication (secondary report)',
      note: 'Report of the FDA update of November 5, 2019, to its 2017 safety communication: biotin can cause falsely high or low results; falsely low troponin and a reported death; supplements up to 100 mg per pill; insufficient information on whether stopping biotin for some hours prevents interference. Secondary news report kept alongside the FDA page.'
    },
    btdNoncompliant: {
      title: 'Severe distal motor involvement in a non-compliant adult with biotinidase deficiency: the necessity of life-long biotin therapy',
      label: 'Case report · Front Neurol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7649240/',
      type: 'Case report',
      note: 'Abstract read. A young adult treated from newborn screening developed progressive distal weakness 6 months after stopping biotin; strength only partly recovered 16 months after restarting.'
    },
    btdSwango: {
      title: 'Partial biotinidase deficiency is usually due to the D444H mutation in the biotinidase gene',
      label: 'Swango et al. · Hum Genet 1998',
      url: 'https://pubmed.ncbi.nlm.nih.gov/9654207/',
      type: 'Genotype study',
      note: 'Abstract read through Europe PMC. D444H yields about 48% of normal enzyme activity for that allele; 18 of 19 individuals with partial deficiency carried D444H in one allele, usually opposite a profound allele; population allele frequency about 0.039.'
    },
    btdClinGen: {
      title: 'ClinGen gene-disease validity: BTD',
      label: 'ClinGen · BTD validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_847f7f2b-575f-4a90-bf02-179d464e4841-2020-02-10T180000.000Z',
      type: 'Gene curation',
      note: 'Definitive for biotinidase deficiency, autosomal recessive (Hearing Loss GCEP, February 10, 2020); moderate for Leigh syndrome (Mitochondrial Diseases GCEP, June 14, 2021). Checked October 2026.'
    }
  }
};
