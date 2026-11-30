
export default {
  symbol: 'EGFR',
  meta: {
    full: 'epidermal growth factor receptor',
    sub: 'Hereditary lung adenocarcinoma',
    tags: 'lung cancer adenocarcinoma NSCLC T790M never smoker lung nodules low-dose CT neonatal inflammatory skin bowel disease'
  },
  genotype: 'Heterozygous activating variant',
  summary: 'A germline activating EGFR variant, principally p.Thr790Met (T790M), causes inherited lung adenocarcinoma, including in never smokers. Loss-of-function variants do not carry this risk.',
  table: {
    caption: 'Lung cancer risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 60 years (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'lung',
        name: 'Lung cancer, activating variant carriers',
        women: { risk: '52%', odds: '25.18' },
        men: { risk: '52%', odds: '25.18' }
      },
      {
        id: 'lung-never',
        name: 'Lung cancer, never smokers',
        women: { risk: 'Not established', odds: '61.7' },
        men: { risk: 'Not established', odds: '61.7' }
      },
      {
        id: 'lung-ever',
        name: 'Lung cancer, ever smokers',
        women: { risk: 'Not established', odds: '10.59' },
        men: { risk: 'Not established', odds: '10.59' }
      }
    ],
    note: 'Risk by age 60 years: germline EGFR carriers in INHERIT families (65 evaluable carriers), mostly p.Thr790Met with one p.Arg776His kindred included; families found through affected relatives, so it likely overstates risk for a carrier found by panel testing. Odds ratios: p.Thr790Met only, against noncarriers in a population case-control study. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Family studies enroll families with affected relatives; the population study gives odds ratios but no lifetime risk. Risk by age 80 years is not established. All figures pool both sexes.'
    ],
    sections: [
      {
        title: 'Lung cancer, activating variant carriers',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: INHERIT families (germline EGFR carriers, mostly p.Thr790Met, one p.Arg776His kindred included): 34 of 65 evaluable confirmed or obligate carriers (52%) by age 60 years, 15 of 70 (21%) by age 50 years, 50 of 91 (55%) overall; crude proportions, not population penetrance. 23andMe case-control, p.Thr790Met only (3,372,531 people of European ancestry, 9,799 with lung cancer): OR 25.18 (95% CI 13.5–46.78); smoking alone OR 3.79 (95% CI 3.61–3.97). Carrier frequency 1 in 15,850.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: INHERIT families (germline EGFR carriers, mostly p.Thr790Met, one p.Arg776His kindred included): 34 of 65 evaluable confirmed or obligate carriers (52%) by age 60 years, 15 of 70 (21%) by age 50 years, 50 of 91 (55%) overall; crude proportions, not population penetrance. 23andMe case-control, p.Thr790Met only (3,372,531 people of European ancestry, 9,799 with lung cancer): OR 25.18 (95% CI 13.5–46.78); smoking alone OR 3.79 (95% CI 3.61–3.97). Carrier frequency 1 in 15,850.'
          }
        ],
        sources: [ 'egfrOxnard', 'egfrHealio', 'egfrAscoPost', 'egfrLopiccolo' ]
      },
      {
        title: 'Lung cancer, never smokers',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 61.7 (95% CI 28.9–131.73). INHERIT: 25 of 42 affected carriers (60%) never smoked. 2014 family study: preliminary risk 31% for never-smoking carriers, no age horizon stated.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 61.7 (95% CI 28.9–131.73). INHERIT: 25 of 42 affected carriers (60%) never smoked. 2014 family study: preliminary risk 31% for never-smoking carriers, no age horizon stated.'
          }
        ],
        sources: [ 'egfrHealio', 'egfrOxnard', 'egfrGazdar' ]
      },
      {
        title: 'Lung cancer, ever smokers',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: OR 10.59 (95% CI 2.39–47.08). The lower OR reflects the higher baseline risk of smoking noncarriers, not protection.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: OR 10.59 (95% CI 2.39–47.08). The lower OR reflects the higher baseline risk of smoking noncarriers, not protection.'
          }
        ],
        sources: [ 'egfrHealio' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant; manage exposures here; refer CT screening decisions.',
      summary: 'No guideline sets a CT screening schedule for carriers.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only activating variants predispose to lung cancer.',
          actions: [
            [
              'p.Thr790Met (c.2369C>T)',
              'Established variant with multiple families and functional evidence; the table and plan apply.',
              [ 'egfrClingen', 'egfrOxnard' ]
            ],
            [
              'p.Val843Ile, p.Arg776His, or another rare activating missense variant',
              'Limited evidence (ClinGen scores p.Arg776His low, though one highly penetrant family is described). The 23andMe odds ratios do not apply; the INHERIT family figures include one p.Arg776His kindred but rest mainly on p.Thr790Met. Review with clinical genetics before using the plan.',
              [ 'egfrClingen', 'egfrOxnard', 'egfrZhang' ]
            ],
            [
              'Truncating or other loss-of-function variant',
              'No lung cancer predisposition and no known personal risk from one copy. Do not order CT screening for this result; see reproductive relevance below.',
              [ 'egfrClingen', 'egfrCampbell' ]
            ],
            [
              'Condition unclear on the report',
              'Ask the laboratory which condition the variant was classified for.',
              [ 'egfrClingen', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Reduce exposures; apply standard screening',
          decision: 'Smoking adds its own risk on top of the variant.',
          actions: [
            [ 'Any tobacco use', 'Support complete cessation.', [ 'egfrHealio', 'egfrUspstf' ] ],
            [
              'At disclosure',
              'Recommend a home radon test and mitigation at 4 pCi/L (150 Bq/m³) or higher; radon is the leading cause of lung cancer in never smokers.',
              [ 'egfrEpa' ]
            ],
            [
              'Age 50–80 years, 20 pack-years or more, smoking now or quit within 15 years',
              'Annual low-dose CT under USPSTF criteria. Most never-smoking carriers do not qualify; go to the next step.',
              [ 'egfrUspstf', 'egfrHealio' ]
            ]
          ]
        },
        {
          title: 'Refer the CT screening decision',
          decision: 'No guideline sets a start age or interval.',
          actions: [
            [
              'Adult carrier, any smoking history',
              'Refer to a thoracic oncology or high-risk lung screening program for a baseline low-dose chest CT; INHERIT investigators favor one to document nodules, found in 9 of 15 unaffected carriers imaged, one aged 28 years.',
              [ 'egfrOxnard', 'egfrZhang' ]
            ],
            [
              'After the baseline CT',
              'The program sets the interval and manages nodules, often multifocal. No prospective data support a schedule or show benefit; prefer a registry or research study.',
              [ 'egfrZhang', 'egfrOxnard' ]
            ],
            [
              'CT outside USPSTF criteria',
              'Discuss uncertain benefit, false positives, and possible insurance costs.',
              [ 'egfrZhang' ]
            ],
            [
              'Unaffected carrier',
              'No preventive EGFR tyrosine kinase inhibitor outside a trial.',
              [ 'egfrZhang' ]
            ]
          ]
        },
        {
          title: 'Coordinate cancer care; test family',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Lung cancer diagnosed',
              'Ensure tumor genotyping and tell oncology the germline result, so T790M is not mistaken for acquired resistance. Treatment follows tumor drivers and stage; osimertinib was well tolerated in INHERIT.',
              [ 'egfrZhang', 'egfrOxnard' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer familial variant testing with counseling; penetrance is uncertain and carrier screening is not standardized.',
              [ 'egfrZhang', 'egfrOxnard' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant; manage exposures here; refer CT screening decisions.',
      summary: 'No guideline sets a CT screening schedule for carriers.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Only activating variants predispose to lung cancer.',
          actions: [
            [
              'p.Thr790Met (c.2369C>T)',
              'Established variant with multiple families and functional evidence; the table and plan apply.',
              [ 'egfrClingen', 'egfrOxnard' ]
            ],
            [
              'p.Val843Ile, p.Arg776His, or another rare activating missense variant',
              'Limited evidence (ClinGen scores p.Arg776His low, though one highly penetrant family is described). The 23andMe odds ratios do not apply; the INHERIT family figures include one p.Arg776His kindred but rest mainly on p.Thr790Met. Review with clinical genetics before using the plan.',
              [ 'egfrClingen', 'egfrOxnard', 'egfrZhang' ]
            ],
            [
              'Truncating or other loss-of-function variant',
              'No lung cancer predisposition and no known personal risk from one copy. Do not order CT screening for this result; see reproductive relevance below.',
              [ 'egfrClingen', 'egfrCampbell' ]
            ],
            [
              'Condition unclear on the report',
              'Ask the laboratory which condition the variant was classified for.',
              [ 'egfrClingen', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Reduce exposures; apply standard screening',
          decision: 'Smoking adds its own risk on top of the variant.',
          actions: [
            [ 'Any tobacco use', 'Support complete cessation.', [ 'egfrHealio', 'egfrUspstf' ] ],
            [
              'At disclosure',
              'Recommend a home radon test and mitigation at 4 pCi/L (150 Bq/m³) or higher; radon is the leading cause of lung cancer in never smokers.',
              [ 'egfrEpa' ]
            ],
            [
              'Age 50–80 years, 20 pack-years or more, smoking now or quit within 15 years',
              'Annual low-dose CT under USPSTF criteria. Most never-smoking carriers do not qualify; go to the next step.',
              [ 'egfrUspstf', 'egfrHealio' ]
            ]
          ]
        },
        {
          title: 'Refer the CT screening decision',
          decision: 'No guideline sets a start age or interval.',
          actions: [
            [
              'Adult carrier, any smoking history',
              'Refer to a thoracic oncology or high-risk lung screening program for a baseline low-dose chest CT; INHERIT investigators favor one to document nodules, found in 9 of 15 unaffected carriers imaged, one aged 28 years.',
              [ 'egfrOxnard', 'egfrZhang' ]
            ],
            [
              'After the baseline CT',
              'The program sets the interval and manages nodules, often multifocal. No prospective data support a schedule or show benefit; prefer a registry or research study.',
              [ 'egfrZhang', 'egfrOxnard' ]
            ],
            [
              'CT outside USPSTF criteria',
              'Discuss uncertain benefit, false positives, and possible insurance costs.',
              [ 'egfrZhang' ]
            ],
            [
              'Unaffected carrier',
              'No preventive EGFR tyrosine kinase inhibitor outside a trial.',
              [ 'egfrZhang' ]
            ]
          ]
        },
        {
          title: 'Coordinate cancer care; test family',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Lung cancer diagnosed',
              'Ensure tumor genotyping and tell oncology the germline result, so T790M is not mistaken for acquired resistance. Treatment follows tumor drivers and stage; osimertinib was well tolerated in INHERIT.',
              [ 'egfrZhang', 'egfrOxnard' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer familial variant testing with counseling; penetrance is uncertain and carrier screening is not standardized.',
              [ 'egfrZhang', 'egfrOxnard' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No screening for other cancers: no association with 17 other common cancers.',
    sources: [ 'egfrHealio', 'egfrAscoPost' ]
  },
  otherGuidance: null,
  closingNote: 'After lung cancer, coordinate imaging and screening with the treating thoracic oncologist.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for autosomal dominant non-small cell lung cancer (July 2020), gain-of-function mechanism. Strongest for p.Thr790Met; p.Val843Ile and p.Arg776His rest on limited data.',
      sources: [ 'egfrClingen' ]
    },
    {
      title: 'Tumor and imaging features',
      text: '35 of 37 carrier lung cancers (95%) had an additional somatic EGFR driver. Nodules can appear in the third decade and stay stable for years. Of 46 tumors with T790M at diagnosis, before any EGFR inhibitor, 24 (52%) were germline.',
      sources: [ 'egfrOxnard' ]
    },
    {
      title: 'Frequency and founder effect',
      text: 'About 1 in 15,850 overall and 1 in 2,078 in parts of Southern Appalachia, from a founder about 200–225 years ago; INHERIT estimated a shared haplotype at 223–279 years, enriched in the Southeast US.',
      sources: [ 'egfrHealio', 'egfrAscoPost', 'egfrOxnard' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance on this page. Two loss-of-function variants cause neonatal inflammatory skin and bowel disease 2: skin, bowel, and lung inflammation, recurrent infections, and early death; the first reported child was homozygous and his heterozygous mother unaffected. If both partners carry one, each child has a 1 in 4 chance; offer preconception counseling. No data exist for two activating variants; refer to clinical genetics.',
    sources: [ 'egfrCampbell' ]
  },
  notes: [
    'No guideline defines screening for germline EGFR carriers. The CT recommendation comes from the INHERIT investigators and a 2026 review; standard USPSTF eligibility is smoking-based. NCCN non-small cell lung cancer guidance on germline testing when T790M is found before treatment was read only as quoted in that review, because nccn.org requires a login.',
    'Read secondhand or in part: LoPiccolo et al. (Science 2026) through Healio and ASCO Post coverage, not the paper itself; Gazdar 2014 as an abstract. INHERIT (J Clin Oncol 2023), the ClinGen curation, Campbell 2014, and the 2026 Cancers review were read directly. A National Cancer Institute research CT protocol (annual CT from age 45 years) named in the earlier action library could not be verified and is not used.',
    'Penetrance is uncertain: family-based figures are inflated by ascertainment and population figures give odds, not lifetime risk. Figures are cumulative, not remaining risk at the patient’s current age. This page assumes a pathogenic or likely pathogenic activating variant; a variant of uncertain significance does not establish risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'egfrOxnard',
    'egfrZhang',
    'egfrUspstf',
    'egfrLopiccolo',
    'egfrHealio',
    'egfrAscoPost',
    'egfrGazdar',
    'egfrClingen',
    'acmg'
  ],
  sources: {
    egfrClingen: {
      title: 'EGFR and non-small cell lung carcinoma: gene-disease validity',
      label: 'ClinGen · EGFR lung cancer Definitive 2020',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_49342c73-96d7-45ba-9c90-d2d5e5710636-2020-07-30T202207.418Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Hereditary Cancer Gene Curation Expert Panel, July 30, 2020. Gain-of-function mechanism; strongest for p.Thr790Met; limited support for p.Val843Ile; p.Arg776His scored low.'
    },
    egfrOxnard: {
      title: 'Germline EGFR mutations and familial lung cancer',
      label: 'Oxnard et al. (INHERIT) · J Clin Oncol 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12153668/',
      type: 'Prospective family cohort',
      note: 'Full text read. 91 carriers from 39 kindreds: 55% affected, 21% by 50 years, 52% by 60 years; 60% of affected never smoked; 95% of tumors with a somatic EGFR driver; nodules in 9 of 15 unaffected carriers imaged; favors an initial screening CT; osimertinib well tolerated; ascertainment limits.'
    },
    egfrLopiccolo: {
      title: 'Germline EGFR T790M mutation and lung cancer risk',
      label: 'LoPiccolo et al. · Science 2026',
      url: 'https://doi.org/10.1126/science.aec0473',
      type: 'Population case-control study',
      note: 'Not read directly; numbers taken from Healio and ASCO Post coverage. 23andMe research cohort of more than 3.3 million people; no precise lifetime risk.'
    },
    egfrHealio: {
      title: 'EGFR mutation increases lung cancer risk 25-fold overall, 60-fold among never smokers',
      label: 'Healio · LoPiccolo coverage 2026',
      url: 'https://www.healio.com/news/hematology-oncology/20260922/egfr-mutation-increases-lung-cancer-risk-25fold-overall-60fold-among-never-smokers',
      type: 'Medical news report of primary study',
      note: 'ORs 25.18 (13.5–46.78) overall, 61.7 (28.9–131.73) in never smokers, 10.59 (2.39–47.08) in ever smokers; smoking OR 3.79; 1 in 15,850 carriers, 1 in 2,078 in parts of Southern Appalachia; no association with 17 other cancers; USPSTF criteria summarized.'
    },
    egfrAscoPost: {
      title: 'Germline EGFR T790M associated with significant lung cancer risk',
      label: 'ASCO Post · LoPiccolo coverage 2026',
      url: 'https://ascopost.com/news/september-2026/germline-egfr-t790m-associated-with-significant-lung-cancer-risk/',
      type: 'Medical news report of primary study',
      note: 'OR 25.18; no association with other cancers or noncancerous lung conditions; Southern Appalachian founder about 200–225 years ago; screening benefit still to be confirmed.'
    },
    egfrGazdar: {
      title: 'Hereditary lung cancer syndrome targets never smokers with germline EGFR gene T790M mutations',
      label: 'Gazdar et al. · J Thorac Oncol 2014',
      url: 'https://doi.org/10.1097/JTO.0000000000000130',
      type: 'Family study and literature review',
      note: 'Abstract read. Germline T790M in about 1% of NSCLC cases and fewer than 1 in 7,500 people without lung cancer; never smokers overrepresented; preliminary 31% lung cancer risk in never-smoking carriers.'
    },
    egfrZhang: {
      title: 'Prevalence and clinical implications of somatic and germline EGFR mutations in patients with non-small-cell lung cancer',
      label: 'Zhang et al. · Cancers 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13463859/',
      type: 'Narrative review',
      note: 'Read in part. Pre-treatment T790M as the main trigger for germline testing, citing NCCN; no guideline for carrier CT start age, interval, or nodule management; surveillance best in registries; counseling on uncertain penetrance and insurance; cascade testing; therapy follows tumor drivers; no preventive TKI outside trials.'
    },
    egfrUspstf: {
      title: 'Lung cancer: screening',
      label: 'USPSTF · Lung cancer screening 2021',
      url: 'https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/lung-cancer-screening',
      type: 'US preventive guideline',
      note: 'Grade B, March 9, 2021: annual low-dose CT for adults aged 50–80 years with 20 pack-years who smoke now or quit within 15 years.'
    },
    egfrEpa: {
      title: 'Health risk of radon',
      label: 'US EPA · Radon health risk',
      url: 'https://www.epa.gov/radon/health-risk-radon',
      type: 'Government public health reference',
      note: 'Radon is the leading cause of lung cancer in never smokers and second overall; act at 4 pCi/L (150 Bq/m³) or higher.'
    },
    egfrCampbell: {
      title: 'Epithelial inflammation resulting from an inherited loss-of-function mutation in EGFR',
      label: 'Campbell et al. · J Invest Dermatol 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4090136/',
      type: 'Case report with functional study',
      note: 'Full text read. Homozygous loss-of-function EGFR variant (p.Gly428Asp) with neonatal skin, bowel, and lung inflammation, infections, and death at 2.5 years; heterozygous mother without described features; recessive inheritance.'
    }
  }
};
