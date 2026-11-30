// GCH1 heterozygote record. Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'GCH1',
  meta: {
    full: 'GTP cyclohydrolase 1',
    sub: 'Dopa-responsive dystonia',
    tags: 'Dystonia Segawa disease Dopa-responsive dystonia Parkinson disease Parkinsonism Levodopa Movement disorder Tetrahydrobiopterin BH4 deficiency Hyperphenylalaninemia'
  },
  genotype: 'Heterozygous',
  summary: 'GCH1 variants lower dopamine synthesis and cause dopa-responsive dystonia in most women and about half of men, usually from childhood, with foot dystonia that worsens toward evening. Low-dose levodopa gives a dramatic, lasting response; rare variants are associated with adult Parkinson disease.',
  table: {
    caption: 'Movement disorder risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Penetrance (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'drd',
        name: 'Dopa-responsive dystonia',
        women: { risk: '87–100%', odds: 'Not established' },
        men: { risk: '35–55%', odds: 'Not established' }
      },
      {
        id: 'pd',
        name: 'Parkinson disease',
        women: { risk: 'Not established', odds: '7.5', preliminary: true },
        men: { risk: 'Not established', odds: '7.5', preliminary: true }
      },
      {
        id: 'psychiatric',
        name: 'Depression, anxiety, or other psychiatric disorder',
        women: { risk: 'Not established', odds: 'Not established', preliminary: true },
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'Penetrance in families found through an affected member, no age horizon stated; age curves are in Evidence. Parkinson OR: exome cases versus controls, sexes pooled. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Families were found through an affected member, so panel-detected penetrance may be lower. Median onset is 8 years in women and 19 years in men (range 0–68 years; 11% after age 40 years), so an asymptomatic adult has passed most of the risk window.'
    ],
    sections: [
      {
        title: 'Dopa-responsive dystonia',
        rows: [
          {
            label: 'Women',
            text: '87–100% in family studies. Including 151 asymptomatic carriers: 25% symptomatic by age 5 years, 75% by 15, 85% by 30. Median onset 8 years. No CI. Affected women outnumber men 1.3:1 to 8.3:1. Prevalence 2.96 per million in Serbia. Average diagnostic delay about 10 years; 8% were first misdiagnosed, most often as cerebral palsy or an orthopedic condition. Large deletions were linked to higher penetrance in one Taiwanese series; otherwise no consistent genotype-phenotype correlation.'
          },
          {
            label: 'Men',
            text: '35–55% in family studies. 25% symptomatic by age 6 years, 53% by 30, 75% by 52. Median onset 19 years. Prevalence 2.96 per million in Serbia. Average diagnostic delay about 10 years; 8% were first misdiagnosed, most often as cerebral palsy or an orthopedic condition. Large deletions were linked to higher penetrance in one Taiwanese series; otherwise no consistent genotype-phenotype correlation.'
          }
        ],
        sources: [ 'gch1ClingenAc', 'gch1GeneReviews', 'gch1Weissbach', 'gch1Opladen' ]
      },
      {
        title: 'Parkinson disease †',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10 of 1318 cases (0.75%) versus 6 of 5935 controls (0.1%): OR 7.5 (95% CI 2.4–25.3); against separate control sets 12.4 (1.7–541.1) and 6.5 (2.0–24.5). Cases were enriched for early-onset and familial disease, and 7 of 11 variants were of uncertain significance, so the OR may not apply to a carrier of a known pathogenic DRD variant; no guideline recognizes the association. Mean onset 43.2 years (range 17–61). Dopamine transporter imaging was abnormal in all parkinsonian members of four DRD families, indicating nigrostriatal degeneration. No absolute risk published.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10 of 1318 cases (0.75%) versus 6 of 5935 controls (0.1%): OR 7.5 (95% CI 2.4–25.3); against separate control sets 12.4 (1.7–541.1) and 6.5 (2.0–24.5). Cases were enriched for early-onset and familial disease, and 7 of 11 variants were of uncertain significance, so the OR may not apply to a carrier of a known pathogenic DRD variant; no guideline recognizes the association. Mean onset 43.2 years (range 17–61). Dopamine transporter imaging was abnormal in all parkinsonian members of four DRD families, indicating nigrostriatal degeneration. No absolute risk published.'
          }
        ],
        sources: [ 'gch1Mencacci', 'gch1Opladen' ]
      },
      {
        title: 'Depression, anxiety, or other psychiatric disorder †',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 10% of patients with dominant GTP cyclohydrolase deficiency; no control group.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 10% of patients with dominant GTP cyclohydrolase deficiency; no control group.'
          }
        ],
        sources: [ 'gch1Opladen' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Examine for dystonia and flag dopamine blockers here; refer to movement-disorder neurology.',
      summary: 'Nothing starts before symptoms; levodopa, once started, is never interrupted.',
      steps: [
        {
          title: 'Examine now; flag the record',
          decision: 'Teach the warning signs at the first visit.',
          actions: [
            [
              'At result',
              'Examine for foot or leg dystonia (inward turning when walking), gait change, evening worsening with improvement after sleep, postural hand tremor, slowness, brisk leg reflexes, and parkinsonism. Ask about these in children and siblings.',
              [ 'gch1GeneReviews', 'gch1ClingenAc', 'gch1Opladen' ]
            ],
            [
              'No signs',
              'No reviewed guideline recommends levodopa before symptoms; testing cannot predict whether or when symptoms appear. Offer one baseline movement-disorder neurology examination and clinical genetics counseling, then ask about warning signs at each routine visit (at least yearly).',
              [ 'gch1GeneReviews', 'gch1ClingenAc' ]
            ],
            [
              'All carriers',
              'Record alert: avoid central dopamine antagonists used as antiemetics or antipsychotics, including metoclopramide, and trimethoprim-sulfamethoxazole.',
              [ 'gch1ClingenAc', 'gch1Opladen' ]
            ],
            [
              'Surgery on levodopa',
              'Continue levodopa without interruption; resume oral treatment as soon as possible. No anesthetic needs avoiding, except succinylcholine in a patient immobilized by severe dystonia (hyperkalemia, rhabdomyolysis).',
              [ 'gch1ClingenAc', 'gch1Opladen' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and levodopa',
          decision: 'Keep the drug alert and refills aligned with neurology.',
          actions: [
            [
              'Dystonia, gait change, tremor, or parkinsonism',
              'Movement-disorder neurology for a levodopa trial: levodopa with a decarboxylase inhibitor (4:1), starting low (adults 50 mg 1–3 times daily) and titrating slowly. Benefit begins within days; most reach complete or near-complete control below 300–400 mg/day.',
              [ 'gch1GeneReviews', 'gch1ClingenAc', 'gch1Opladen' ]
            ],
            [
              'On levodopa',
              'Early dyskinesia usually settles with dose reduction; long-term motor fluctuations are not expected. Do not stop levodopa abruptly.',
              [ 'gch1GeneReviews', 'gch1ClingenAc' ]
            ],
            [
              'Diagnosed and treated',
              'Neurology at least yearly for life (iNTD; GeneReviews: several visits a year). Specialists choose second-line options (dopamine agonists, MAO-B inhibitors, anticholinergics, botulinum toxin for focal dystonia); 5-hydroxytryptophan has no guideline recommendation in this dominant form (insufficient evidence).',
              [ 'gch1Opladen', 'gch1GeneReviews', 'gch1ClingenAc' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers; test relatives',
          decision: 'Children and siblings benefit most from testing.',
          actions: [
            [
              'Adult-onset parkinsonism',
              'Movement-disorder neurology: it may be degenerative Parkinson disease, and carriers with Parkinson disease developed motor complications on levodopa.',
              [ 'gch1Mencacci', 'gch1Opladen' ]
            ],
            [
              'Psychiatric symptoms',
              'Treat as usual without dopamine-blocking antipsychotics or antiemetics; refer to psychiatry if an antipsychotic is needed.',
              [ 'gch1Opladen' ]
            ],
            [
              'Pregnancy on treatment',
              'Multidisciplinary supervision during and after pregnancy, with neurology adjusting levodopa; levodopa was continued without adverse effects in most of 20 reported pregnancies.',
              [ 'gch1ClingenAc', 'gch1Opladen' ]
            ],
            [
              'Children and siblings',
              'Genetics for counseling and targeted testing; each child has a 50% chance of carrying it. Childhood disease is often mistaken for cerebral palsy or an orthopedic problem; treatment from onset avoids years of disability.',
              [ 'gch1GeneReviews', 'gch1ClingenAc' ]
            ],
            [
              'Planning a pregnancy',
              'Each child has a 50% chance of inheriting the variant. If the partners are related, or the partner has a personal or family history of dystonia or infantile neurometabolic disease, offer partner GCH1 testing: if both carry a variant, each pregnancy has a 25% chance of recessive GTP cyclohydrolase deficiency. Prenatal testing uses the familial variants.',
              [ 'gch1Opladen', 'gch1ClingenValidity' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Examine for dystonia and flag dopamine blockers here; refer to movement-disorder neurology.',
      summary: 'Nothing starts before symptoms; levodopa, once started, is never interrupted.',
      steps: [
        {
          title: 'Examine now; flag the record',
          decision: 'Teach the warning signs at the first visit.',
          actions: [
            [
              'At result',
              'Examine for foot or leg dystonia (inward turning when walking), gait change, evening worsening with improvement after sleep, postural hand tremor, slowness, brisk leg reflexes, and parkinsonism. Ask about these in children and siblings.',
              [ 'gch1GeneReviews', 'gch1ClingenAc', 'gch1Opladen' ]
            ],
            [
              'No signs',
              'No reviewed guideline recommends levodopa before symptoms; testing cannot predict whether or when symptoms appear. Offer one baseline movement-disorder neurology examination and clinical genetics counseling, then ask about warning signs at each routine visit (at least yearly).',
              [ 'gch1GeneReviews', 'gch1ClingenAc' ]
            ],
            [
              'All carriers',
              'Record alert: avoid central dopamine antagonists used as antiemetics or antipsychotics, including metoclopramide, and trimethoprim-sulfamethoxazole.',
              [ 'gch1ClingenAc', 'gch1Opladen' ]
            ],
            [
              'Surgery on levodopa',
              'Continue levodopa without interruption; resume oral treatment as soon as possible. No anesthetic needs avoiding, except succinylcholine in a patient immobilized by severe dystonia (hyperkalemia, rhabdomyolysis).',
              [ 'gch1ClingenAc', 'gch1Opladen' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and levodopa',
          decision: 'Keep the drug alert and refills aligned with neurology.',
          actions: [
            [
              'Dystonia, gait change, tremor, or parkinsonism',
              'Movement-disorder neurology for a levodopa trial: levodopa with a decarboxylase inhibitor (4:1), starting low (adults 50 mg 1–3 times daily) and titrating slowly. Benefit begins within days; most reach complete or near-complete control below 300–400 mg/day.',
              [ 'gch1GeneReviews', 'gch1ClingenAc', 'gch1Opladen' ]
            ],
            [
              'On levodopa',
              'Early dyskinesia usually settles with dose reduction; long-term motor fluctuations are not expected. Do not stop levodopa abruptly.',
              [ 'gch1GeneReviews', 'gch1ClingenAc' ]
            ],
            [
              'Diagnosed and treated',
              'Neurology at least yearly for life (iNTD; GeneReviews: several visits a year). Specialists choose second-line options (dopamine agonists, MAO-B inhibitors, anticholinergics, botulinum toxin for focal dystonia); 5-hydroxytryptophan has no guideline recommendation in this dominant form (insufficient evidence).',
              [ 'gch1Opladen', 'gch1GeneReviews', 'gch1ClingenAc' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers; test relatives',
          decision: 'Children and siblings benefit most from testing.',
          actions: [
            [
              'Adult-onset parkinsonism',
              'Movement-disorder neurology: it may be degenerative Parkinson disease, and carriers with Parkinson disease developed motor complications on levodopa.',
              [ 'gch1Mencacci', 'gch1Opladen' ]
            ],
            [
              'Psychiatric symptoms',
              'Treat as usual without dopamine-blocking antipsychotics or antiemetics; refer to psychiatry if an antipsychotic is needed.',
              [ 'gch1Opladen' ]
            ],
            [
              'Children and siblings',
              'Genetics for counseling and targeted testing; each child has a 50% chance of carrying it. Childhood disease is often mistaken for cerebral palsy or an orthopedic problem; treatment from onset avoids years of disability.',
              [ 'gch1GeneReviews', 'gch1ClingenAc' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Each child has a 50% chance of inheriting the variant. If the partners are related, or the partner has a personal or family history of dystonia or infantile neurometabolic disease, offer partner GCH1 testing: if both carry a variant, each pregnancy has a 25% chance of recessive GTP cyclohydrolase deficiency. Prenatal testing uses the familial variants.',
              [ 'gch1Opladen', 'gch1ClingenValidity' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Parkinson disease and psychiatric disorders have no GCH1-specific screening; evaluate symptoms when they occur.',
    sources: [ 'gch1Opladen', 'gch1Mencacci' ]
  },
  otherGuidance: null,
  closingNote: 'If neurology already treats the patient, confirm the levodopa regimen and coordinate one plan.',
  details: [
    {
      title: 'Severity',
      text: 'Untreated childhood-onset disease progresses to generalized dystonia; after age 20 years parkinsonism predominates, and progression is nearly stable by the fourth decade. Life expectancy is not reduced. ClinGen scores severity as modest morbidity; cognition, sensation, and coordination are generally spared.',
      sources: [ 'gch1ClingenAc', 'gch1Opladen', 'gch1GeneReviews' ]
    },
    {
      title: 'What treatment changes',
      text: 'Benefit in 403 of 406 treated people in one review and 87% of 488 in another; residual dystonia (20%) and parkinsonism (11%) in 352. Response is sustained even after decades untreated, but earlier treatment works better across BH4 deficiencies.',
      sources: [ 'gch1ClingenAc', 'gch1Opladen' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive (2020); actionability of specialist surveillance to guide levodopa strong (2025). Sanger sequencing finds a variant in only 50–60% of typical cases; deletions need MLPA or similar testing.',
      sources: [ 'gch1ClingenValidity', 'gch1ClingenAc', 'gch1Opladen' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the plan above. Either way the dominant plan above applies as a minimum; refer to movement-disorder or metabolic neurology. Biallelic disease is usually recessive GTP cyclohydrolase I deficiency, an infantile neurometabolic disorder with hyperphenylalaninemia usually found by newborn screening (days 2–14; some cases lack hyperphenylalaninemia), with hypotonia and developmental delay, treated by specialists with sapropterin, levodopa with a decarboxylase inhibitor (about 10 mg/kg/day), and 5-hydroxytryptophan. An adult with confirmed trans variants needs specialist assessment for an attenuated form.',
    sources: [ 'gch1Opladen', 'gch1ClingenValidity' ]
  },
  notes: [
    'The plan follows the iNTD consensus guideline for BH4 deficiencies (Opladen et al. 2020; read in full) and the ClinGen adult actionability report AC128 (version 2.0.0, read). GeneReviews (Furukawa; NBK1508) was read as its published summary through Europe PMC because NCBI Bookshelf showed a bot check. The sex-specific penetrance figures and the MDSGene age-related figures were read as reported by ClinGen; the original family studies and the MDSGene review were not read.',
    'Penetrance figures come from families ascertained through an affected member. A carrier found by panel testing, especially an adult without symptoms, likely has a lower remaining risk, and no genotype-first estimate exists. One 2004 family study is reported to show no sex difference; it was not reviewed.',
    'Guidance differs on follow-up frequency after diagnosis: iNTD recommends at least yearly specialist review, and GeneReviews several visits a year. The Parkinson disease association rests on one exome study and is not reflected in any guideline.',
    'An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'gch1Opladen', 'gch1ClingenAc', 'gch1GeneReviews', 'gch1Weissbach', 'gch1Mencacci' ],
  sources: {
    gch1Opladen: {
      title: 'Consensus guideline for the diagnosis and treatment of tetrahydrobiopterin (BH4) deficiencies',
      label: 'iNTD · Opladen et al. 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7251883/',
      type: 'International consensus guideline',
      note: 'Orphanet J Rare Dis 2020;15:126. Clinical features and onset of dominant and recessive GTP cyclohydrolase deficiency; levodopa dosing; drugs to avoid (central dopamine antagonists, metoclopramide, trimethoprim-sulfamethoxazole); standard anesthesia; pregnancy supervision; at least yearly specialist follow-up; no 5-HTP recommendation for the dominant form (insufficient evidence); SSRIs conditionally recommended for psychiatric symptoms in the dominant form; psychiatric disorders in about 10%.'
    },
    gch1ClingenAc: {
      title: 'GCH1-associated dopa-responsive dystonia: adult actionability summary report AC128',
      label: 'ClinGen · Actionability AC128',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC128',
      type: 'Actionability curation',
      note: 'Version 2.0.0, literature search January 2025. Strong actionability. Penetrance 87–100% in women and 35–55% in men; age-related penetrance from MDSGene; onset median 8 years (women) and 19 years (men); levodopa response; surveillance; anesthesia (continue levodopa, avoid succinylcholine if immobilized); drugs to avoid; pregnancy.'
    },
    gch1ClingenValidity: {
      title: 'GCH1 gene-disease validity curation',
      label: 'ClinGen · GCH1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:4193',
      type: 'Gene curation',
      note: 'GTP cyclohydrolase I deficiency, semidominant: Definitive (Aminoacidopathy GCEP, December 2020), covering the dominant and recessive forms.'
    },
    gch1GeneReviews: {
      title: 'GTP cyclohydrolase 1-deficient dopa-responsive dystonia',
      label: 'GeneReviews · GTPCH1-deficient DRD',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1508/',
      type: 'Clinical reference',
      note: 'Furukawa. Clinical features; adult levodopa start 50 mg 1–3 times daily, maximum benefit generally below 300–400 mg/day; specialist examination several times yearly; do not discontinue levodopa; testing at-risk relatives; testing cannot predict onset. Summary read through Europe PMC.'
    },
    gch1Weissbach: {
      title: 'Relationship of genotype, phenotype, and treatment in dopa-responsive dystonia: MDSGene review',
      label: 'Weissbach et al. · Mov Disord 2022 (online 2021); PMID 34908184',
      url: 'https://doi.org/10.1002/mds.28874',
      type: 'Systematic review',
      note: '734 patients and 151 asymptomatic GCH1 carriers; age-related penetrance by sex, onset, levodopa response, and misdiagnosis. Not read directly; figures taken from ClinGen AC128.'
    },
    gch1Mencacci: {
      title: 'Parkinson’s disease in GTP cyclohydrolase 1 mutation carriers',
      label: 'Mencacci et al. · Brain 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4132650/',
      type: 'Case-control exome study and family series',
      note: 'GCH1 variants in 0.75% of 1318 Parkinson disease cases versus 0.1% of 5935 controls (OR 7.5, 95% CI 2.4–25.3); abnormal dopamine transporter imaging in parkinsonian DRD family members; motor complications on levodopa in carriers with Parkinson disease.'
    }
  }
};
