
export default {
  symbol: 'FLCN',
  meta: {
    full: 'folliculin',
    sub: 'Birt-Hogg-Dubé syndrome',
    tags: 'Birt-Hogg-Dube BHD syndrome kidney renal tumors chromophobe oncocytoma hybrid oncocytic lung cysts pneumothorax fibrofolliculoma trichodiscoma skin colon polyps diving flying anesthesia'
  },
  genotype: 'Heterozygous',
  summary: 'FLCN variants cause Birt-Hogg-Dubé syndrome: lung cysts with frequent spontaneous pneumothorax, benign facial papules, and often multiple, usually slow-growing kidney tumors. Kidney risk is lower in population-detected carriers, but every carrier gets lifelong kidney imaging.',
  table: {
    caption: 'Kidney, lung, and skin risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'risk', label: 'Risk by age 70 (%)' },
      { key: 'odds', label: 'OR, clinically affected versus unaffected relatives (2002)' }
    ],
    rows: [
      {
        id: 'renal',
        name: 'Kidney tumors',
        women: { risk: '21%', odds: '6.9' },
        men: { risk: '19%', odds: '6.9' }
      },
      {
        id: 'lung',
        name: 'Lung cysts or pneumothorax',
        women: { risk: '82%', odds: 'Not established' },
        men: { risk: '87%', odds: 'Not established' }
      },
      {
        id: 'pneumothorax',
        name: 'Spontaneous pneumothorax',
        women: { risk: 'Not established', odds: '50.3' },
        men: { risk: 'Not established', odds: '50.3' }
      },
      {
        id: 'skin',
        name: 'Fibrofolliculomas and related skin lesions',
        women: { risk: '78%', odds: 'Not established' },
        men: { risk: '87%', odds: 'Not established' }
      },
      {
        id: 'polyps',
        name: 'Colon polyps',
        women: { risk: '32%', odds: 'Not established', preliminary: true },
        men: { risk: '21%', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'Clinic families. ORs are from a 2002 family study of 98 clinically affected members and 112 unaffected relatives, age-adjusted, sexes pooled; they do not compare genotype carriers with non-carriers. Kidney risk is much lower in population-detected carriers. † Disputed.'
  },
  riskDetails: {
    notes: [
      'In population-detected carriers, kidney cancer to age 65 years was 1% (95% CI 0–2.8%) in UK Biobank versus 32.1% (18.6–43.4%) in a UK clinic series; pneumothorax was similar (28.4% versus 37.3%).',
      'In a US health system, 68.6% of 35 carriers had a feature, mostly cystic lung disease, and 11.4% were diagnosed. Loss-of-function variants occur in about 1 in 2,710–4,190 people.'
    ],
    sections: [
      {
        title: 'Kidney tumors',
        rows: [
          {
            label: 'Women',
            text: '21% by age 70 years (95% CI 13–32%; 204 clinic families). OR 6.9 (95% CI 1.5–31.6) for 98 clinically affected family members versus 112 unaffected relatives, age-adjusted, sexes pooled. Genotype-first health-system OR, carriers versus non-carriers: 4.94 (95% CI 0.55–19.37; 35 carriers, one with kidney cancer), not significant. Clinic series: 15–30% by age 70 years; median diagnosis 46 years, rare before 20 years, up to 83 years. Often bilateral or multifocal; mostly hybrid oncocytic/chromophobe and chromophobe, also clear cell and oncocytoma. No genotype-phenotype correlation; pneumothorax-only families still carry kidney risk.'
          },
          {
            label: 'Men',
            text: '19% by age 70 years (95% CI 12–31%; 204 clinic families). OR 6.9 (95% CI 1.5–31.6) for 98 clinically affected family members versus 112 unaffected relatives, age-adjusted, sexes pooled. Genotype-first health-system OR, carriers versus non-carriers: 4.94 (95% CI 0.55–19.37; 35 carriers, one with kidney cancer), not significant. Clinic series: 15–30% by age 70 years; median diagnosis 46 years, rare before 20 years, up to 83 years. Often bilateral or multifocal; mostly hybrid oncocytic/chromophobe and chromophobe, also clear cell and oncocytoma. No genotype-phenotype correlation; pneumothorax-only families still carry kidney risk.'
          }
        ],
        sources: [ 'flcnPenetrance', 'flcnZbar', 'flcnPopulation', 'flcnGeisinger', 'flcnErn' ]
      },
      {
        title: 'Lung cysts or pneumothorax',
        rows: [
          {
            label: 'Women',
            text: '82% by age 70 years (95% CI 73–88%). Cysts are basal, usually silent, and rarely impair lung function; about a third of people with cysts never have a pneumothorax.'
          },
          {
            label: 'Men',
            text: '87% by age 70 years (95% CI 80–92%). Cysts are basal, usually silent, and rarely impair lung function; about a third of people with cysts never have a pneumothorax.'
          }
        ],
        sources: [ 'flcnPenetrance', 'flcnErn' ]
      },
      {
        title: 'Spontaneous pneumothorax',
        rows: [
          {
            label: 'Women',
            text: 'Lifetime 24–48%; median first episode about 34 years (range 7–78 years); often recurrent. OR 50.3 (95% CI 6.4–392) for clinically affected versus unaffected relatives, sexes pooled; genotype-first health-system OR, carriers versus non-carriers, 15.63 (95% CI 5.96–35.69; 35 carriers). About 0.63% per flight and 0.33% per dive.'
          },
          {
            label: 'Men',
            text: 'Lifetime 24–48%; median first episode about 34 years (range 7–78 years); often recurrent. OR 50.3 (95% CI 6.4–392) for clinically affected versus unaffected relatives, sexes pooled; genotype-first health-system OR, carriers versus non-carriers, 15.63 (95% CI 5.96–35.69; 35 carriers). About 0.63% per flight and 0.33% per dive.'
          }
        ],
        sources: [ 'flcnZbar', 'flcnErn', 'flcnPopulation', 'flcnGeisinger' ]
      },
      {
        title: 'Fibrofolliculomas and related skin lesions',
        rows: [
          {
            label: 'Women',
            text: '78% by age 70 years (95% CI 67–85%). Benign papules on the face, neck, and upper trunk from the second to fourth decades; women have fewer and smaller lesions.'
          },
          {
            label: 'Men',
            text: '87% by age 70 years (95% CI 78–93%). Benign papules on the face, neck, and upper trunk from the second to fourth decades; men have more and larger lesions than women.'
          }
        ],
        sources: [ 'flcnPenetrance', 'flcnErn', 'flcnClinGen' ]
      },
      {
        title: 'Colon polyps',
        rows: [
          {
            label: 'Women',
            text: '32% by age 70 years (95% CI 16–53%; 29 informative families). Disputed: a 2002 family study found no excess; a 2025 Swedish cohort reported colorectal cancer HR 5.44 (95% CI 2.74–10.81), with low absolute risk. The European guideline considers colorectal risk unproven.'
          },
          {
            label: 'Men',
            text: '21% by age 70 years (95% CI 8–45%; 29 informative families). Disputed: a 2002 family study found no excess; a 2025 Swedish cohort reported colorectal cancer HR 5.44 (95% CI 2.74–10.81), with low absolute risk. The European guideline considers colorectal risk unproven.'
          }
        ],
        sources: [ 'flcnPenetrance', 'flcnZbar', 'flcnSweden', 'flcnErn' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run lifelong kidney imaging and pneumothorax counseling here; refer tumors and procedures.',
      summary: 'Kidney tumors occur into the ninth decade, so imaging is lifelong.',
      steps: [
        {
          title: 'Order kidney imaging for life',
          decision: 'Choose one interval and document it.',
          actions: [
            [
              'Age 20 years onward',
              'Contrast abdominal MRI every 1–2 years, preferably yearly (European guideline 2024); ultrasound only if MRI is unavailable or unsuitable.',
              [ 'flcnErn' ]
            ],
            [
              'US alternative',
              'NCCN: MRI or CT every 3 years. GeneReviews: yearly MRI.',
              [ 'flcnClinGen', 'flcnNccn', 'flcnGeneReviews' ]
            ],
            [ 'Planning pregnancy', 'Kidney imaging before conception.', [ 'flcnClinGen' ] ],
            [
              'Kidney tumor found',
              'Shorten the interval to measure growth; refer to urology.',
              [ 'flcnErn' ]
            ]
          ]
        },
        {
          title: 'Set up lung safety',
          decision: 'Counsel once and give written instructions.',
          actions: [
            [
              'At diagnosis (adults)',
              'One baseline low-dose high-resolution chest CT; repeat only for symptoms. No lung ultrasound, and no routine lung function tests without symptoms.',
              [ 'flcnErn' ]
            ],
            [ 'Every visit', 'Advise not smoking.', [ 'flcnErn', 'flcnGeneReviews' ] ],
            [ 'Sudden chest pain or breathlessness', 'Same-day chest imaging.', [ 'flcnClinGen' ] ],
            [
              'Before general anesthesia',
              'Alert anesthesia: preoperative pulmonary assessment, regional anesthesia where possible, low ventilation pressures, and readiness for tension pneumothorax.',
              [ 'flcnAnesthesia', 'flcnClinGen' ]
            ],
            [
              'Commercial flights',
              'Generally safe; do not fly with unexplained chest pain or breathlessness.',
              [ 'flcnErn' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist decisions',
          decision: 'Kidney tumors below 3 cm are usually watched; urology may intervene earlier for rapid growth, aggressive histology, or a family history of aggressive kidney cancer.',
          actions: [
            [
              'Kidney tumor 3 cm or larger',
              'Urology for nephron-sparing surgery; percutaneous thermal ablation is an alternative.',
              [ 'flcnErn', 'flcnGeneReviews' ]
            ],
            [
              'Scuba diving, pilot work, or unpressurized flight',
              'Respiratory medicine advice from the chest CT and pneumothorax history.',
              [ 'flcnErn' ]
            ],
            [ 'Recurrent pneumothorax', 'Thoracic surgery for pleurodesis or similar.', [ 'flcnErn' ] ],
            [
              'Dermatology, once at diagnosis',
              'Skin assessment; laser or surgery for facial lesions on request, though lesions recur.',
              [ 'flcnErn' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Relatives who test negative need no surveillance.',
          actions: [
            [
              'First-degree adult relatives',
              'Predictive testing; each child has a 50% chance of inheriting it. Defer to age 18 years unless it changes management, such as diving plans.',
              [ 'flcnErn', 'flcnGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run lifelong kidney imaging and pneumothorax counseling here; refer tumors and procedures.',
      summary: 'Kidney tumors occur into the ninth decade, so imaging is lifelong.',
      steps: [
        {
          title: 'Order kidney imaging for life',
          decision: 'Choose one interval and document it.',
          actions: [
            [
              'Age 20 years onward',
              'Contrast abdominal MRI every 1–2 years, preferably yearly (European guideline 2024); ultrasound only if MRI is unavailable or unsuitable.',
              [ 'flcnErn' ]
            ],
            [
              'US alternative',
              'NCCN: MRI or CT every 3 years. GeneReviews: yearly MRI.',
              [ 'flcnClinGen', 'flcnNccn', 'flcnGeneReviews' ]
            ],
            [
              'Kidney tumor found',
              'Shorten the interval to measure growth; refer to urology.',
              [ 'flcnErn' ]
            ]
          ]
        },
        {
          title: 'Set up lung safety',
          decision: 'Counsel once and give written instructions.',
          actions: [
            [
              'At diagnosis (adults)',
              'One baseline low-dose high-resolution chest CT; repeat only for symptoms. No lung ultrasound, and no routine lung function tests without symptoms.',
              [ 'flcnErn' ]
            ],
            [ 'Every visit', 'Advise not smoking.', [ 'flcnErn', 'flcnGeneReviews' ] ],
            [ 'Sudden chest pain or breathlessness', 'Same-day chest imaging.', [ 'flcnClinGen' ] ],
            [
              'Before general anesthesia',
              'Alert anesthesia: preoperative pulmonary assessment, regional anesthesia where possible, low ventilation pressures, and readiness for tension pneumothorax.',
              [ 'flcnAnesthesia', 'flcnClinGen' ]
            ],
            [
              'Commercial flights',
              'Generally safe; do not fly with unexplained chest pain or breathlessness.',
              [ 'flcnErn' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist decisions',
          decision: 'Kidney tumors below 3 cm are usually watched; urology may intervene earlier for rapid growth, aggressive histology, or a family history of aggressive kidney cancer.',
          actions: [
            [
              'Kidney tumor 3 cm or larger',
              'Urology for nephron-sparing surgery; percutaneous thermal ablation is an alternative.',
              [ 'flcnErn', 'flcnGeneReviews' ]
            ],
            [
              'Scuba diving, pilot work, or unpressurized flight',
              'Respiratory medicine advice from the chest CT and pneumothorax history.',
              [ 'flcnErn' ]
            ],
            [ 'Recurrent pneumothorax', 'Thoracic surgery for pleurodesis or similar.', [ 'flcnErn' ] ],
            [
              'Dermatology, once at diagnosis',
              'Skin assessment; laser or surgery for facial lesions on request, though lesions recur.',
              [ 'flcnErn' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Relatives who test negative need no surveillance.',
          actions: [
            [
              'First-degree adult relatives',
              'Predictive testing; each child has a 50% chance of inheriting it. Defer to age 18 years unless it changes management, such as diving plans.',
              [ 'flcnErn', 'flcnGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Colorectal, thyroid, and salivary cancers and melanoma have no BHD-specific screening under the European guideline; use population or family-history screening.',
    sources: [ 'flcnErn' ]
  },
  otherGuidance: {
    title: 'Other guidance',
    items: [
      {
        name: 'Colon polyps and colorectal cancer',
        text: 'One guideline advises colonoscopy from age 40 years, earlier with a family history; the European guideline uses population schedules. A 2025 Swedish register cohort of 353 carriers reported higher colorectal cancer incidence (HR 5.44, 95% CI 2.74–10.81; 3% versus 0.5%), not yet reflected in guidance.',
        sources: [ 'flcnErn', 'flcnClinGen', 'flcnSweden' ]
      },
      {
        name: 'Melanoma',
        text: 'Not routine under the European guideline; another suggests a full skin examination every 6–12 months. Swedish cohort HR 2.67 (95% CI 1.17–6.07), possibly from dermatology contact.',
        sources: [ 'flcnErn', 'flcnClinGen', 'flcnSweden' ]
      },
      {
        name: 'Parotid tumors',
        text: 'Oncocytic parotid tumors are reported; ask about parotid symptoms yearly.',
        sources: [ 'flcnClinGen' ]
      }
    ]
  },
  closingNote: 'After kidney cancer, coordinate this plan with urology.',
  details: [
    {
      title: 'Severity',
      text: 'Kidney tumors rarely metastasize below 3 cm, but metastatic disease occurs, mainly with clear cell histology. Pneumothorax is the most frequent acute problem and often recurs. Skin lesions are benign but can affect quality of life.',
      sources: [ 'flcnErn', 'flcnClinGen' ]
    },
    {
      title: 'Evidence for surveillance',
      text: 'Guidance rests on case series and Delphi consensus; evidence is low. Annual MRI may exceed what an incidentally found carrier needs, but no lighter schedule has been tested.',
      sources: [ 'flcnErn', 'flcnPopulation' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Pneumothorax is treated as in the general population, with surgery considered after recurrence.',
      sources: [ 'flcnErn', 'flcnGeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic germline FLCN condition is established in humans; the second copy is lost only within tumors. Refer a report of two FLCN variants to clinical genetics. Meanwhile follow the plan above; genetics confirms whether the variants are on the same or different copies.',
    sources: [ 'flcnErn' ]
  },
  notes: [
    'The schedule follows the 2024 ERN GENTURIS guideline, the current international BHD consensus. US positions (MRI or CT every 3 years from 20 years) come from NCCN Kidney Cancer as summarized by ClinGen and a 2025 review; the primary NCCN document was not accessed. GeneReviews (updated December 2024) was read through its Europe PMC summary because the NCBI chapter was behind a bot check.',
    'Age-70 risks and odds ratios come from families ascertained through clinics. Carriers found by population sequencing appear to have much lower kidney risk and similar pneumothorax risk; prospective data for incidentally found carriers do not exist yet.',
    'Figures are cumulative risks, not remaining risk at the patient’s current age. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'flcnErn', 'flcnClinGen', 'flcnNccn', 'flcnGeneReviews', 'flcnPopulation' ],
  sources: {
    flcnErn: {
      title: 'ERN GENTURIS clinical practice guidelines for the diagnosis, surveillance and management of people with Birt-Hogg-Dubé syndrome',
      label: 'Geilswijk et al. · Eur J Hum Genet 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11607457/',
      type: 'European clinical guideline (Delphi consensus)',
      note: 'Kidney MRI every 1–2 years from 20 years for life, baseline chest CT, pneumothorax and travel advice, 3 cm rule, no other tumor surveillance.'
    },
    flcnPenetrance: {
      title: 'Update of penetrance estimates in Birt-Hogg-Dubé syndrome',
      label: 'Bruinsma et al. · J Med Genet 2023',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36849229/',
      type: 'Segregation analysis of 204 families',
      note: 'Sex-specific risks to age 70 years for kidney tumors, lung involvement, skin lesions, and colon polyps.'
    },
    flcnZbar: {
      title: 'Risk of renal and colonic neoplasms and spontaneous pneumothorax in the Birt-Hogg-Dubé syndrome',
      label: 'Zbar et al. · Cancer Epidemiol Biomarkers Prev 2002',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11927500/',
      type: 'Family cohort',
      note: 'Age-adjusted odds ratios: kidney tumor 6.9 (95% CI 1.5–31.6), pneumothorax 50.3 (95% CI 6.4–392); no colonic excess.'
    },
    flcnPopulation: {
      title: 'Inherited predisposition to pneumothorax: estimating the frequency of Birt-Hogg-Dubé syndrome from genomics and population cohorts',
      label: 'Yngvadottir et al. · Thorax 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12322431/',
      type: 'Population genomic cohorts',
      note: 'Carrier frequency and risks to age 65 years in UK Biobank versus a clinic series.'
    },
    flcnGeisinger: {
      title: 'Frequency of truncating FLCN variants and Birt-Hogg-Dubé-associated phenotypes in a health care system population',
      label: 'Savatt et al. · Genet Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9703446/',
      type: 'Health-system genomic cohort',
      note: 'Phenotype frequencies and odds ratios in 35 carriers found by exome sequencing; ORs read through a summarizing tool.'
    },
    flcnSweden: {
      title: 'Risk of malignant melanoma and colorectal cancer in Birt-Hogg-Dubé syndrome: a matched cohort study',
      label: 'Skarin Nordenvall et al. · Br J Cancer 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12820364/',
      type: 'Register-based matched cohort',
      note: 'Hazard ratios for colorectal cancer and melanoma in 353 Swedish carriers; not odds ratios.'
    },
    flcnClinGen: {
      title: 'Birt-Hogg-Dubé syndrome: adult actionability report AC041',
      label: 'ClinGen Actionability · AC041 2024',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC041',
      type: 'Evidence summary citing NCCN and GeneReviews',
      note: 'US schedule (MRI or CT every 3 years from 20 years), anesthesia precautions, pre-pregnancy imaging, and differing colon and skin advice.'
    },
    flcnNccn: {
      title: 'Genetic testing and counselling for hereditary renal carcinoma: what do clinicians need to know?',
      label: 'Re et al. · Eur Urol Open Sci 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12630327/',
      type: 'Review',
      note: 'Table 1 reproduces the NCCN Kidney Cancer v3.2025 schedule: abdominal MRI (preferred) or CT every 3 years from 20 years for BHD.'
    },
    flcnGeneReviews: {
      title: 'Birt-Hogg-Dubé syndrome',
      label: 'GeneReviews · BHD 2024',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1522/',
      type: 'Clinical reference · updated December 2024',
      note: 'Annual abdominal MRI from 20 years, avoidance of smoking and high ambient pressure, 3 cm threshold. Read through the Europe PMC summary.'
    },
    flcnAnesthesia: {
      title: 'Anaesthesia recommendations for Birt-Hogg-Dubé syndrome',
      label: 'OrphanAnesthesia · BHD',
      url: 'https://www.orphananesthesia.eu/en/rare-diseases/published-guidelines/birt-hogg-dube-syndrome/1702-birt-hogg-dube-syndrome-2/file.html',
      type: 'Anesthesia guidance (read through ClinGen AC041)',
      note: 'Preoperative pulmonary assessment, regional anesthesia preference, low ventilation pressures, tension pneumothorax readiness.'
    }
  }
};
