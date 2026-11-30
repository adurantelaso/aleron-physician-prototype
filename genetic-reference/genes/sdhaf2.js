
export default {
  symbol: 'SDHAF2',
  meta: {
    full: 'Succinate dehydrogenase complex assembly factor 2',
    sub: 'Hereditary paraganglioma (PGL2)',
    tags: 'paraganglioma pheochromocytoma PPGL head and neck carotid body glomus vagal jugular PGL2 SDHx succinate dehydrogenase metanephrines imprinting paternal'
  },
  genotype: 'Heterozygous',
  summary: 'SDHAF2 predisposes to paragangliomas, mostly multiple and in the head and neck, which rarely secrete catecholamines. Tumors arise almost only after paternal transmission, and data come from very few families.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'risk', label: 'Penetrance at last follow-up (%)' },
      { key: 'meta', label: 'Metastatic disease among affected (%)' }
    ],
    rows: [
      {
        id: 'ppgl-paternal',
        name: 'Paraganglioma or pheochromocytoma, variant inherited from the father',
        women: { risk: '87.5%', meta: '6.1%', preliminary: true },
        men: { risk: '87.5%', meta: '6.1%', preliminary: true }
      },
      {
        id: 'ppgl-maternal',
        name: 'Paraganglioma or pheochromocytoma, variant inherited from the mother',
        women: { risk: 'Not established', meta: 'Not established' },
        men: { risk: 'Not established', meta: 'Not established' }
      },
      {
        id: 'hn-pgl',
        name: 'Head and neck paraganglioma',
        women: { risk: 'Not available', meta: 'Not available' },
        men: { risk: 'Not available', meta: 'Not available' }
      },
      {
        id: 'thoracoabdominal-pgl',
        name: 'Chest or abdominal paraganglioma',
        women: { risk: 'Not available', meta: 'Not available', preliminary: true },
        men: { risk: 'Not available', meta: 'Not available', preliminary: true }
      },
      {
        id: 'pheo',
        name: 'Pheochromocytoma',
        women: { risk: 'Not available', meta: 'Not available', preliminary: true },
        men: { risk: 'Not available', meta: 'Not available', preliminary: true }
      }
    ],
    note: 'Penetrance at last follow-up, not by a fixed age. All rows pool both sexes. † Preliminary: few families or cases.'
  },
  riskDetails: {
    notes: [
      'Almost all data come from one founder variant, p.(Gly78Arg), in Dutch and Spanish families; ClinGen still calls penetrance unknown. Sexes pooled; no odds ratios.'
    ],
    sections: [
      {
        title: 'Paraganglioma or pheochromocytoma, variant inherited from the father',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 56 carriers of p.(Gly78Arg), 7 Spanish families, 2001–2023: 33 (58.9%) developed a tumor, and 87.5% of carriers with paternal transmission; every tumor followed paternal transmission. Mean age at diagnosis 38.6 years (SD 17.2 years), youngest 12 years; multifocal 78.8%; asymptomatic at diagnosis 48.5%; metastatic 2 of 33 (6.1%). ClinGen, from earlier reported families: median age at first tumor 33 years (range 22–47 years); metastatic under 5%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 56 carriers of p.(Gly78Arg), 7 Spanish families, 2001–2023: 33 (58.9%) developed a tumor, and 87.5% of carriers with paternal transmission; every tumor followed paternal transmission. Mean age at diagnosis 38.6 years (SD 17.2 years), youngest 12 years; multifocal 78.8%; asymptomatic at diagnosis 48.5%; metastatic 2 of 33 (6.1%). ClinGen, from earlier reported families: median age at first tumor 33 years (range 22–47 years); metastatic under 5%.'
          }
        ],
        sources: [ 'sdhaf2Spain', 'sdhaf2Clingen' ]
      },
      {
        title: 'Paraganglioma or pheochromocytoma, variant inherited from the mother',
        rows: [
          {
            label: 'Women',
            text: 'Not established. Tumors are rarely reported after maternal transmission of SDHAF2, SDHD, or MAX variants, and none arose in the Spanish series. A carrier woman’s children still have a 50% chance of inheriting it and can be affected once a male carrier passes it on.'
          },
          {
            label: 'Men',
            text: 'Not established. Tumors are rarely reported after maternal transmission of SDHAF2, SDHD, or MAX variants, and none arose in the Spanish series. A carrier man’s children each have a 50% chance of inheriting it, by paternal transmission, which carries the tumor risk in the section above.'
          }
        ],
        sources: [ 'sdhaf2Clingen', 'sdhaf2Spain' ]
      },
      {
        title: 'Head and neck paraganglioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: All but 1 of 33 affected carriers. ClinGen describes about 90% presenting with multiple tumors; 78.8% were multifocal in the Spanish series. Only 4 of 33 (12.1%) had raised normetanephrine or 3-methoxytyramine, so metanephrines alone miss most.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: All but 1 of 33 affected carriers. ClinGen describes about 90% presenting with multiple tumors; 78.8% were multifocal in the Spanish series. Only 4 of 33 (12.1%) had raised normetanephrine or 3-methoxytyramine, so metanephrines alone miss most.'
          }
        ],
        sources: [ 'sdhaf2Spain', 'sdhaf2Clingen' ]
      },
      {
        title: 'Chest or abdominal paraganglioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 11 of 33 affected carriers (33.3%) had mediastinal or abdominal paragangliomas; one with a single mediastinal tumor developed metastases.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 11 of 33 affected carriers (33.3%) had mediastinal or abdominal paragangliomas; one with a single mediastinal tumor developed metastases.'
          }
        ],
        sources: [ 'sdhaf2Spain' ]
      },
      {
        title: 'Pheochromocytoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 2 of 33 affected carriers. No SDHAF2 variants among 315 patients with apparently sporadic paraganglioma or pheochromocytoma; SDHAF2 plays little role in pheochromocytoma.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 2 of 33 affected carriers. No SDHAF2 variants among 315 patients with apparently sporadic paraganglioma or pheochromocytoma; SDHAF2 plays little role in pheochromocytoma.'
          }
        ],
        sources: [ 'sdhaf2Spain', 'sdhaf2Bayley' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate annual checks here; refer imaging and tumors to a paraganglioma center.',
      summary: 'Most SDHAF2 tumors are biochemically silent, so MRI carries the surveillance.',
      steps: [
        {
          title: 'Run the annual check',
          decision: 'Record symptoms, blood pressure, and the next MRI date.',
          actions: [
            [
              'From diagnosis, every year',
              'Blood pressure and symptom review: headaches, sweating, palpitations, pallor, hearing loss, pulsatile tinnitus, hoarseness, difficulty swallowing, or a neck mass.',
              [ 'sdhaf2Clingen' ]
            ],
            [
              'Age 21 years onward, every year',
              'Plasma free or 24-hour urine fractionated metanephrines; a normal result does not exclude a head and neck paraganglioma.',
              [ 'sdhaf2Clingen', 'sdhaf2Spain' ]
            ],
            [ 'Before surgery or anesthesia', 'Check metanephrines first.', [ 'sdhaf2Clingen' ] ],
            [
              'Planning a pregnancy',
              'Complete screening, including imaging, before conception; a secreting tumor in pregnancy raises the risk of pre-eclampsia, cardiac complications, and fetal loss.',
              [ 'sdhaf2Clingen' ]
            ]
          ]
        },
        {
          title: 'Arrange MRI surveillance',
          decision: 'MRI limits lifetime radiation.',
          actions: [
            [
              'Age 21 years onward, every 2 years',
              'Whole-body MRI with dedicated neck MRI in the same session.',
              [ 'sdhaf2Clingen' ]
            ],
            [
              'First adult screen',
              'The specialist may add one functional scan such as PET-CT.',
              [ 'sdhaf2Clingen' ]
            ],
            [
              'Tumor found',
              'Refer to a multidisciplinary paraganglioma team. Surgery is the only cure, by an experienced surgeon at a specialist center; head and neck surgery risks cranial nerve injury, so the team weighs surgery, radiotherapy, and observation.',
              [ 'sdhaf2Clingen', 'sdhaf2Spain' ]
            ]
          ]
        },
        {
          title: 'Handle parent of origin and family',
          decision: 'Parent of origin changes tumor risk, not transmission.',
          actions: [
            [
              'Inherited from the mother',
              'Tumors are rare, but the ClinGen schedule does not exempt maternal inheritance; agree any change with clinical genetics.',
              [ 'sdhaf2Clingen' ]
            ],
            [
              'Age 70 years with no tumor ever',
              'Discuss spacing with the specialist; one SDH guideline, not SDHAF2-specific, screens every 5 years after 70 years and stops at 80 years.',
              [ 'sdhaf2Clingen', 'sdhaf2Amar' ]
            ],
            [
              'Cancer genetics',
              'Test first- and second-degree relatives: a variant can pass silently from a mother to her son, then cause tumors in his children. Each child has a 50% chance of inheriting it.',
              [ 'sdhaf2Muth', 'sdhaf2Clingen' ]
            ],
            [
              'Children who may carry the variant',
              'AC150 starts metanephrines and MRI at 21 years, but a tumor has been diagnosed at 12 years. The Swedish guideline starts surveillance 5 years before the earliest onset in the family, designs it individually under 15 years, and offers predictive testing only to children old enough for surveillance. Agree the timing of testing and screening with clinical genetics.',
              [ 'sdhaf2Muth', 'sdhaf2Spain', 'sdhaf2Clingen' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate annual checks here; refer imaging and tumors to a paraganglioma center.',
      summary: 'Most SDHAF2 tumors are biochemically silent, so MRI carries the surveillance.',
      steps: [
        {
          title: 'Run the annual check',
          decision: 'Record symptoms, blood pressure, and the next MRI date.',
          actions: [
            [
              'From diagnosis, every year',
              'Blood pressure and symptom review: headaches, sweating, palpitations, pallor, hearing loss, pulsatile tinnitus, hoarseness, difficulty swallowing, or a neck mass.',
              [ 'sdhaf2Clingen' ]
            ],
            [
              'Age 21 years onward, every year',
              'Plasma free or 24-hour urine fractionated metanephrines; a normal result does not exclude a head and neck paraganglioma.',
              [ 'sdhaf2Clingen', 'sdhaf2Spain' ]
            ],
            [ 'Before surgery or anesthesia', 'Check metanephrines first.', [ 'sdhaf2Clingen' ] ]
          ]
        },
        {
          title: 'Arrange MRI surveillance',
          decision: 'MRI limits lifetime radiation.',
          actions: [
            [
              'Age 21 years onward, every 2 years',
              'Whole-body MRI with dedicated neck MRI in the same session.',
              [ 'sdhaf2Clingen' ]
            ],
            [
              'First adult screen',
              'The specialist may add one functional scan such as PET-CT.',
              [ 'sdhaf2Clingen' ]
            ],
            [
              'Tumor found',
              'Refer to a multidisciplinary paraganglioma team. Surgery is the only cure, by an experienced surgeon at a specialist center; head and neck surgery risks cranial nerve injury, so the team weighs surgery, radiotherapy, and observation.',
              [ 'sdhaf2Clingen', 'sdhaf2Spain' ]
            ]
          ]
        },
        {
          title: 'Handle parent of origin and family',
          decision: 'Parent of origin changes tumor risk, not transmission.',
          actions: [
            [
              'Inherited from the mother',
              'Tumors are rare, but the ClinGen schedule does not exempt maternal inheritance; agree any change with clinical genetics.',
              [ 'sdhaf2Clingen' ]
            ],
            [
              'Age 70 years with no tumor ever',
              'Discuss spacing with the specialist; one SDH guideline, not SDHAF2-specific, screens every 5 years after 70 years and stops at 80 years.',
              [ 'sdhaf2Clingen', 'sdhaf2Amar' ]
            ],
            [
              'Cancer genetics',
              'Test first- and second-degree relatives: a variant can pass silently from a mother to her son, then cause tumors in his children. Each child has a 50% chance of inheriting it.',
              [ 'sdhaf2Muth', 'sdhaf2Clingen' ]
            ],
            [
              'Children who may carry the variant',
              'AC150 starts metanephrines and MRI at 21 years, but a tumor has been diagnosed at 12 years. The Swedish guideline starts surveillance 5 years before the earliest onset in the family, designs it individually under 15 years, and offers predictive testing only to children old enough for surveillance. Agree the timing of testing and screening with clinical genetics.',
              [ 'sdhaf2Muth', 'sdhaf2Spain', 'sdhaf2Clingen' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No SDHAF2-specific screening for renal cancer, gastrointestinal stromal tumor, or pituitary adenoma; none is shown to be part of SDHAF2 disease.',
    sources: [ 'sdhaf2Clingen' ]
  },
  otherGuidance: null,
  closingNote: 'With an existing paraganglioma, coordinate with the treating endocrine or skull base team.',
  details: [
    {
      title: 'Severity',
      text: 'Head and neck tumors are usually benign and slow-growing but harm by local growth into cranial nerves and the skull base; 45.5% of treated patients had complications, mostly vocal cord paralysis (21.2%) and cranial nerve palsy (18.2%). For metastatic paraganglioma in general, about 50% survive 5 years; no SDHAF2-specific survival data.',
      sources: [ 'sdhaf2Spain', 'sdhaf2Clingen' ]
    },
    {
      title: 'Association evidence',
      text: 'Gene-disease link definitive (ClinGen gene validity, 2021); ClinGen rates surveillance actionability limited, with few reported families; likelihood of disease scored low with poor evidence.',
      sources: [ 'sdhaf2Validity', 'sdhaf2Clingen' ]
    },
    {
      title: 'Treatment if a tumor develops',
      text: 'After removal of a secreting tumor, blood pressure instability and hypoglycemia can occur; severe hypoglycemia in 13%, usually 2–4.5 hours after resection.',
      sources: [ 'sdhaf2Clingen' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan above. No biallelic SDHAF2 condition or pathway is described. Refer to clinical genetics; this page covers one affected copy.',
    sources: [ 'sdhaf2Clingen' ]
  },
  notes: [
    'The surveillance ages and intervals follow ClinGen Adult Actionability report AC150, version 2.0.0 (literature search March 2026), which takes the start ages from the most recent guideline it reviewed (the 2025 AACR pediatric update). That guideline, the NCCN Neuroendocrine and Adrenal Tumors guideline, and the GeneReviews chapter on hereditary paraganglioma-pheochromocytoma were not independently accessed: NCCN needs a login, the 2025 AACR paper was paywalled, and NCBI Bookshelf returned a bot check.',
    'The 2021 international consensus on screening asymptomatic SDHx carriers (Amar et al.) covers SDHA, SDHB, SDHC, and SDHD only; it does not make SDHAF2-specific recommendations. The Swedish guideline (Muth et al., 2019) proposes starting surveillance 5 years before the earliest age of onset in the family; only its abstract was read.',
    'Penetrance comes from very few families carrying one founder variant. Figures are cumulative at last follow-up, not remaining risk at the patient’s current age. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'sdhaf2Clingen', 'sdhaf2Amar', 'sdhaf2Muth' ],
  sources: {
    sdhaf2Clingen: {
      title: 'Hereditary paraganglioma-pheochromocytoma syndromes: adult actionability summary report AC150',
      label: 'ClinGen AC150 v2.0.0 · 2026',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC150',
      type: 'Actionability report · literature search March 2026',
      note: 'SDHAF2 actionability Limited (6DD, tied with SDHA and TMEM127). Gene-specific penetrance, parent-of-origin effect, and surveillance ages and intervals drawn from the most recent guidelines, including the 2025 AACR pediatric update and NCCN.'
    },
    sdhaf2Validity: {
      title: 'SDHAF2 gene-disease validity: hereditary pheochromocytoma-paraganglioma',
      label: 'ClinGen gene validity · SDHAF2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:26034',
      type: 'Curated gene-disease validity',
      note: 'Hereditary Cancer GCEP: autosomal dominant hereditary pheochromocytoma-paraganglioma, Definitive (06/17/2021). The same gene page lists adult and pediatric actionability as Limited (03/05/2026). Read October 2026.'
    },
    sdhaf2Spain: {
      title: 'New insights into the clinical characterization of SDHAF2-related familial paraganglioma syndrome',
      label: 'Fernandez-Pombo et al. · JCEM 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12527445/',
      type: 'Prospective family cohort',
      note: '56 carriers of p.(Gly78Arg) in 7 Spanish families: penetrance, paternal transmission, tumor sites, secretion, metastasis, and treatment complications; mean age at diagnosis 38 years, youngest 12 years; metastatic rate of SDHAF2 tumors still unknown.'
    },
    sdhaf2Bayley: {
      title: 'SDHAF2 mutations in familial and sporadic paraganglioma and phaeochromocytoma',
      label: 'Bayley et al. · Lancet Oncology 2010',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20071235/',
      type: 'Multicentre case series · abstract read',
      note: 'No SDHAF2 variants among 315 apparently sporadic patients; the same founder variant in a second family.'
    },
    sdhaf2Amar: {
      title: 'International consensus on initial screening and follow-up of asymptomatic SDHx mutation carriers',
      label: 'Amar et al. · Nat Rev Endocrinol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205850/',
      type: 'International Delphi consensus',
      note: 'Covers SDHA, SDHB, SDHC, and SDHD only. Source of the age-70 spacing and age-80 stop for carriers who never develop a tumor.'
    },
    sdhaf2Muth: {
      title: 'Genetic testing and surveillance guidelines in hereditary pheochromocytoma and paraganglioma',
      label: 'Muth et al. · J Intern Med 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30536464/',
      type: 'Swedish national guideline · abstract read',
      note: 'Carrier testing of first-degree relatives, and second-degree relatives for imprinted SDHD and SDHAF2; surveillance starting 5 years before the earliest family onset, individually designed under 15 years, with predictive testing only for children eligible for surveillance.'
    }
  }
};
