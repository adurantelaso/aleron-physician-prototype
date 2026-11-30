
export default {
  symbol: 'BAP1',
  meta: {
    full: 'BRCA1 associated deubiquitinase 1',
    sub: 'BAP1 tumor predisposition',
    tags: 'BAP1 tumor predisposition syndrome uveal melanoma eye mesothelioma pleura peritoneum cutaneous melanoma skin atypical Spitz BIMT renal cell carcinoma kidney basal cell carcinoma meningioma asbestos'
  },
  genotype: 'Heterozygous',
  summary: 'A BAP1 variant predisposes to uveal melanoma, mesothelioma, cutaneous melanoma, clear cell kidney cancer, and benign BAP1-inactivated skin tumors, usually at younger ages. Lifetime risks are not established; family-based figures probably overstate risk for a panel finding.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'carriers', label: 'Seen in carrier relatives (%)' },
      { key: 'onset', label: 'Median age at diagnosis (years)' }
    ],
    rows: [
      {
        id: 'uveal',
        name: 'Uveal (eye) melanoma',
        women: { carriers: '15.9%', onset: '53 years' },
        men: { carriers: '15.9%', onset: '53 years' }
      },
      {
        id: 'mesothelioma',
        name: 'Mesothelioma, pleural or peritoneal',
        women: { carriers: '16.9%', onset: '55 years' },
        men: { carriers: '16.9%', onset: '55 years' }
      },
      {
        id: 'melanoma',
        name: 'Cutaneous melanoma',
        women: { carriers: '12.0%', onset: '39 years' },
        men: { carriers: '12.0%', onset: '39 years' }
      },
      {
        id: 'renal',
        name: 'Kidney cancer, usually clear cell',
        women: { carriers: '4.9%', onset: '50 years' },
        men: { carriers: '4.9%', onset: '50 years' }
      },
      {
        id: 'nmsc',
        name: 'Nonmelanoma skin cancer, mostly basal cell',
        women: { carriers: '8.2%', onset: '44 years' },
        men: { carriers: '8.2%', onset: '44 years' }
      },
      {
        id: 'bimt',
        name: 'BAP1-inactivated melanocytic tumors (benign)',
        women: { carriers: 'Not available', onset: 'Not established' },
        men: { carriers: 'Not available', onset: 'Not established' }
      },
      {
        id: 'meningioma',
        name: 'Meningioma',
        women: { carriers: '2.2%', onset: 'Not established', preliminary: true },
        men: { carriers: '2.2%', onset: 'Not established', preliminary: true }
      }
    ],
    note: 'Non-proband relatives with truncating variants, any age; not lifetime risk and likely overestimates. All rows pool both sexes. † Outside the core tumor spectrum.'
  },
  riskDetails: {
    notes: [
      'No population penetrance, lifetime risk, or OR exists. In 181 families, 82.5% of non-proband truncating carriers had at least one tumor; the European guideline quotes up to 85% overall and 20–25% each for mesothelioma, uveal melanoma, and cutaneous melanoma, likely overestimates. Missense variants were rarer, with later onset for most tumors.',
      'Population lifetime risk: cutaneous melanoma 2.2%, kidney cancer 1.6%, mesothelioma 0.04%, uveal melanoma about 0.02%.'
    ],
    sections: [
      {
        title: 'Uveal (eye) melanoma',
        rows: [
          {
            label: 'Women',
            text: '29 of 183 non-proband truncating carriers (15.9%; sexes pooled); 51 of 141 probands (36.2%). Median age 53 years (IQR 44–60) truncating, 58 years (IQR 45–69) missense. Literature review: 54 of 174 reported carriers (31%). Usually the aggressive class 2 type, with higher metastatic risk.'
          },
          {
            label: 'Men',
            text: '29 of 183 non-proband truncating carriers (15.9%; sexes pooled); 51 of 141 probands (36.2%). Median age 53 years (IQR 44–60) truncating, 58 years (IQR 45–69) missense. Literature review: 54 of 174 reported carriers (31%). Usually the aggressive class 2 type, with higher metastatic risk.'
          }
        ],
        sources: [ 'bap1Walpole', 'bap1Guideline', 'bap1GeneReviews', 'bap1ClinGen' ]
      },
      {
        title: 'Mesothelioma, pleural or peritoneal',
        rows: [
          {
            label: 'Women',
            text: '31 of 183 non-proband carriers (16.9%; sexes pooled); 35 of 141 probands (24.8%). Median age 55 years (IQR 48–61) truncating, 69 years (IQR 66–75) missense. European guideline: lifetime 15–25%, likely overestimated. Asbestos appears to add risk.'
          },
          {
            label: 'Men',
            text: '31 of 183 non-proband carriers (16.9%; sexes pooled); 35 of 141 probands (24.8%). Median age 55 years (IQR 48–61) truncating, 69 years (IQR 66–75) missense. European guideline: lifetime 15–25%, likely overestimated. Asbestos appears to add risk.'
          }
        ],
        sources: [ 'bap1Walpole', 'bap1Guideline', 'bap1GeneReviews', 'bap1ClinGen' ]
      },
      {
        title: 'Cutaneous melanoma',
        rows: [
          {
            label: 'Women',
            text: '22 of 183 non-proband carriers (12.0%; sexes pooled); 33 of 141 probands (23.4%). Median age 39 years (IQR 29–53) truncating, 57 years (IQR 40–69) missense.'
          },
          {
            label: 'Men',
            text: '22 of 183 non-proband carriers (12.0%; sexes pooled); 33 of 141 probands (23.4%). Median age 39 years (IQR 29–53) truncating, 57 years (IQR 40–69) missense.'
          }
        ],
        sources: [ 'bap1Walpole', 'bap1Guideline' ]
      },
      {
        title: 'Kidney cancer',
        rows: [
          {
            label: 'Women',
            text: '9 of 183 non-proband carriers (4.9%; sexes pooled); 8 of 141 probands (5.7%). Median age 50 years (IQR 40–57) truncating, 56 years (IQR 42–67) missense; range 32–80 years, about 10 years earlier than sporadic. Usually clear cell; some multifocal or bilateral.'
          },
          {
            label: 'Men',
            text: '9 of 183 non-proband carriers (4.9%; sexes pooled); 8 of 141 probands (5.7%). Median age 50 years (IQR 40–57) truncating, 56 years (IQR 42–67) missense; range 32–80 years, about 10 years earlier than sporadic. Usually clear cell; some multifocal or bilateral.'
          }
        ],
        sources: [ 'bap1Walpole', 'bap1Guideline', 'bap1GeneReviews' ]
      },
      {
        title: 'Nonmelanoma skin cancer, mostly basal cell',
        rows: [
          {
            label: 'Women',
            text: '15 of 183 non-proband carriers (8.2%; sexes pooled); median age 44 years (IQR 39–51), truncating. Basal cell carcinoma in 11 of 174 reported carriers (6.3%).'
          },
          {
            label: 'Men',
            text: '15 of 183 non-proband carriers (8.2%; sexes pooled); median age 44 years (IQR 39–51), truncating. Basal cell carcinoma in 11 of 174 reported carriers (6.3%).'
          }
        ],
        sources: [ 'bap1Walpole', 'bap1ClinGen' ]
      },
      {
        title: 'BAP1-inactivated melanocytic tumors (benign)',
        rows: [
          {
            label: 'Women',
            text: 'Up to 72% of examined carriers (31 of 43; sexes pooled). Skin-colored to reddish-brown papules, formerly atypical Spitz tumors; low risk of becoming melanoma; an early clue to the syndrome.'
          },
          {
            label: 'Men',
            text: 'Up to 72% of examined carriers (31 of 43; sexes pooled). Skin-colored to reddish-brown papules, formerly atypical Spitz tumors; low risk of becoming melanoma; an early clue to the syndrome.'
          }
        ],
        sources: [ 'bap1Guideline', 'bap1ClinGen' ]
      },
      {
        title: 'Meningioma',
        rows: [
          {
            label: 'Women',
            text: '4 of 183 non-proband carriers (2.2%; sexes pooled); 12 of 141 probands (8.5%). In the BAP1 spectrum but not the core phenotype. Age not reported.'
          },
          {
            label: 'Men',
            text: '4 of 183 non-proband carriers (2.2%; sexes pooled); 12 of 141 probands (8.5%). In the BAP1 spectrum but not the core phenotype. Age not reported.'
          }
        ],
        sources: [ 'bap1Walpole', 'bap1Guideline' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate surveillance and kidney imaging here; refer eye and skin examinations.',
      summary: 'Start eye and skin examinations now, kidney imaging from age 30 years, and exposure counseling. The European guideline keeps mesothelioma screening to research; the GeneReviews (US) alternating schedule also images chest and abdomen.',
      steps: [
        {
          title: 'Order kidney imaging from age 30 years',
          decision: 'Choose one schedule and document it.',
          actions: [
            [
              'Age 30 years onward',
              'Annual abdominal MRI (European guideline); renal ultrasound only if MRI is unavailable, with MRI to follow any lesion.',
              [ 'bap1Guideline' ]
            ],
            [
              'US alternative',
              'GeneReviews: one study every year, alternating abdominal and chest ultrasound with abdominal and chest MRI (each every 2 years); this also images pleura and peritoneum. NCCN Kidney Cancer: one abdominal MRI or CT every 2 years.',
              [ 'bap1GeneReviews', 'bap1Nccn' ]
            ],
            [
              'Each annual visit from age 30 years',
              'Ask about chest pain, cough, breathlessness, abdominal swelling, or pain; image promptly if present.',
              [ 'bap1GeneReviews', 'bap1ClinGen' ]
            ],
            [
              'At diagnosis and yearly',
              'Counsel avoiding asbestos (including home renovation and natural erionite or tremolite), smoking, arc welding, and unnecessary sun; advise sunscreen and protective clothing.',
              [ 'bap1GeneReviews', 'bap1Guideline', 'bap1ClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer for eye and skin examinations',
          decision: 'Confirm each one happened and record the next date.',
          actions: [
            [
              'Ocular oncology, now and yearly',
              'Dilated eye examination by an ocular oncologist or ophthalmologist experienced in uveal melanoma. European guideline starts at 16–18 years; GeneReviews at 11–18 years or puberty.',
              [ 'bap1Guideline', 'bap1GeneReviews' ]
            ],
            [
              'Dermatology, now and yearly',
              'Full-body skin examination with photography from 18–20 years. Excise BAP1-inactivated lesions only if growing, changing, or uncertain.',
              [ 'bap1Guideline', 'bap1GeneReviews' ]
            ],
            [
              'Uveal melanoma diagnosed',
              'Ocular oncology manages it as high risk, with metastatic surveillance such as liver imaging every 3–6 months.',
              [ 'bap1ClinGen', 'bap1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Act on findings; test family',
          decision: 'Most further steps depend on a finding or a relative.',
          actions: [
            [
              'Mesothelioma screening',
              'European guideline: no study shows benefit from early detection; offer screening only within research.',
              [ 'bap1Guideline' ]
            ],
            [
              'Mesothelioma imaging, US alternative',
              'GeneReviews instead includes the chest and abdominal ultrasound alternating with MRI every 2 years from 30 years, which images pleura and peritoneum. Under either approach, do not order routine chest radiographs or CT, to limit radiation.',
              [ 'bap1GeneReviews' ]
            ],
            [
              'Renal mass on imaging',
              'Refer to urology; standard treatment, with an MRI follow-up schedule replacing routine imaging.',
              [ 'bap1ClinGen', 'bap1Guideline' ]
            ],
            [
              'Cancer genetics',
              'Confirm the variant and offer predictive testing to adult relatives (from age 16–18 years for young relatives); each child has a 50% chance of inheriting it.',
              [ 'bap1Guideline', 'bap1GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate surveillance and kidney imaging here; refer eye and skin examinations.',
      summary: 'Start eye and skin examinations now, kidney imaging from age 30 years, and exposure counseling. The European guideline keeps mesothelioma screening to research; the GeneReviews (US) alternating schedule also images chest and abdomen.',
      steps: [
        {
          title: 'Order kidney imaging from age 30 years',
          decision: 'Choose one schedule and document it.',
          actions: [
            [
              'Age 30 years onward',
              'Annual abdominal MRI (European guideline); renal ultrasound only if MRI is unavailable, with MRI to follow any lesion.',
              [ 'bap1Guideline' ]
            ],
            [
              'US alternative',
              'GeneReviews: one study every year, alternating abdominal and chest ultrasound with abdominal and chest MRI (each every 2 years); this also images pleura and peritoneum. NCCN Kidney Cancer: one abdominal MRI or CT every 2 years.',
              [ 'bap1GeneReviews', 'bap1Nccn' ]
            ],
            [
              'Each annual visit from age 30 years',
              'Ask about chest pain, cough, breathlessness, abdominal swelling, or pain; image promptly if present.',
              [ 'bap1GeneReviews', 'bap1ClinGen' ]
            ],
            [
              'At diagnosis and yearly',
              'Counsel avoiding asbestos (including home renovation and natural erionite or tremolite), smoking, arc welding, and unnecessary sun; advise sunscreen and protective clothing.',
              [ 'bap1GeneReviews', 'bap1Guideline', 'bap1ClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer for eye and skin examinations',
          decision: 'Confirm each one happened and record the next date.',
          actions: [
            [
              'Ocular oncology, now and yearly',
              'Dilated eye examination by an ocular oncologist or ophthalmologist experienced in uveal melanoma. European guideline starts at 16–18 years; GeneReviews at 11–18 years or puberty.',
              [ 'bap1Guideline', 'bap1GeneReviews' ]
            ],
            [
              'Dermatology, now and yearly',
              'Full-body skin examination with photography from 18–20 years. Excise BAP1-inactivated lesions only if growing, changing, or uncertain.',
              [ 'bap1Guideline', 'bap1GeneReviews' ]
            ],
            [
              'Uveal melanoma diagnosed',
              'Ocular oncology manages it as high risk, with metastatic surveillance such as liver imaging every 3–6 months.',
              [ 'bap1ClinGen', 'bap1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Act on findings; test family',
          decision: 'Most further steps depend on a finding or a relative.',
          actions: [
            [
              'Mesothelioma screening',
              'European guideline: no study shows benefit from early detection; offer screening only within research.',
              [ 'bap1Guideline' ]
            ],
            [
              'Mesothelioma imaging, US alternative',
              'GeneReviews instead includes the chest and abdominal ultrasound alternating with MRI every 2 years from 30 years, which images pleura and peritoneum. Under either approach, do not order routine chest radiographs or CT, to limit radiation.',
              [ 'bap1GeneReviews' ]
            ],
            [
              'Renal mass on imaging',
              'Refer to urology; standard treatment, with an MRI follow-up schedule replacing routine imaging.',
              [ 'bap1ClinGen', 'bap1Guideline' ]
            ],
            [
              'Cancer genetics',
              'Confirm the variant and offer predictive testing to adult relatives (from age 16–18 years for young relatives); each child has a 50% chance of inheriting it.',
              [ 'bap1Guideline', 'bap1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Meningioma, cholangiocarcinoma, liver, breast, and lung cancer have no BAP1-specific screening; the European guideline does not currently count breast or lung cancer as part of the syndrome. Use population screening and symptoms.',
    sources: [ 'bap1Guideline' ]
  },
  otherGuidance: null,
  closingNote: 'After BAP1-related cancer, coordinate this plan with oncology.',
  details: [
    {
      title: 'Severity',
      text: 'Mesothelioma median survival is 9–12 months in the general population; BAP1-related cases may do better and respond better to platinum chemotherapy.',
      sources: [ 'bap1GeneReviews', 'bap1Guideline', 'bap1ClinGen' ]
    },
    {
      title: 'Evidence for surveillance',
      text: 'All recommendations are expert consensus (Delphi, 34 specialists): renal imaging graded weak, eye and skin moderate.',
      sources: [ 'bap1Guideline' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Kidney cancer, cutaneous melanoma, and basal cell carcinoma: standard treatment. Uveal melanoma: manage as a high-risk (class 2 or monosomy 3) tumor. Mesothelioma is best managed by an oncologist familiar with BAP1 disease. BAP1 meningiomas are usually higher grade (atypical) and are treated accordingly.',
      sources: [ 'bap1GeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic BAP1 condition is established. Rare de novo missense variants cause a separate childhood neurodevelopmental syndrome; the tumor risks and plan do not derive from it.',
    sources: [ 'bap1Kury', 'bap1GeneReviews' ]
  },
  notes: [
    'The schedule follows the 2023 European (CanGene-CanVar, ERN GENTURIS-linked) guideline because it is the most recent dedicated BAP1 guideline. US positions come from the GeneReviews summary (updated December 2024; read through its Europe PMC summary because the NCBI chapter was behind a bot check) and from the NCCN Kidney Cancer v3.2025 renal schedule as tabulated in a 2025 review; the primary NCCN document was not accessed.',
    'Frequencies are from cancer-ascertained families and are not lifetime risks. Some tumor and age figures were read from the Walpole et al. tables through a summarizing tool and cross-checked against the European guideline; a reviewer should confirm them against the source tables.',
    'ClinGen AC139 (released 2022, literature search 2017) recommended annual abdominal ultrasound and abdominal MRI every 2 years, and says evaluation of peritoneum and pleura can be considered on that MRI (confirmed in the AC139 API text, October 2026). GeneReviews alternates chest and abdominal ultrasound with chest and abdominal MRI every 2 years from 30 years. The 2023 European guideline instead restricts mesothelioma screening to research. These approaches are presented side by side, not combined.',
    'Figures are cumulative frequencies, not remaining risk at the patient’s current age. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'bap1Guideline', 'bap1GeneReviews', 'bap1Nccn', 'bap1ClinGen', 'bap1Walpole' ],
  sources: {
    bap1GeneReviews: {
      title: 'BAP1 tumor predisposition syndrome',
      label: 'GeneReviews · BAP1-TPDS 2024',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK390611/',
      type: 'Clinical reference · updated December 2024',
      note: 'Tumor spectrum, US surveillance (eye from 11–18 years, skin from 18 years, renal and mesothelioma review from 30 years), and agents to avoid. Read through the Europe PMC summary.'
    },
    bap1Guideline: {
      title: 'Clinical practice guidelines for the diagnosis and surveillance of BAP1 tumour predisposition syndrome',
      label: 'Lalloo et al. · Eur J Hum Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10620132/',
      type: 'European clinical guideline (Delphi consensus)',
      note: 'Core phenotype, annual renal MRI from 30 years, annual eye examination from 16–18 years, annual dermatology from 18–20 years, mesothelioma screening only in research.'
    },
    bap1Walpole: {
      title: 'Comprehensive study of the clinical phenotype of germline BAP1 variant-carrying families worldwide',
      label: 'Walpole et al. · JNCI 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6292796/',
      type: 'International family collation (181 families)',
      note: 'Tumor frequencies in probands and non-proband carriers and median ages by variant type; no penetrance calculated.'
    },
    bap1ClinGen: {
      title: 'BAP1 tumor predisposition syndrome: adult actionability report AC139',
      label: 'ClinGen Actionability · AC139 (released 2022, literature 2017, under revision)',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC139',
      type: 'Evidence summary',
      note: 'Frequencies in 174 reported carriers, exposure advice, and a US-style surveillance summary.'
    },
    bap1Nccn: {
      title: 'Genetic testing and counselling for hereditary renal carcinoma: what do clinicians need to know?',
      label: 'Re et al. · Eur Urol Open Sci 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12630327/',
      type: 'Review',
      note: 'Table 1 reproduces the NCCN Kidney Cancer v3.2025 schedule: abdominal MRI or CT every 2 years from 30 years for BAP1.'
    },
    bap1Kury: {
      title: 'Rare germline heterozygous missense variants in BAP1 cause a syndromic neurodevelopmental disorder',
      label: 'Küry et al. · Am J Hum Genet 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8874225/',
      type: 'Case series with functional studies',
      note: 'De novo missense BAP1 variants causing a neurodevelopmental syndrome, distinct from tumor predisposition.'
    }
  }
};
