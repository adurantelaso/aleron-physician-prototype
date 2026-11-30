
export default {
  symbol: 'PTCH1',
  meta: {
    full: 'patched 1',
    sub: 'Gorlin syndrome',
    tags: 'PTCH1 Gorlin syndrome Gorlin-Goltz nevoid basal cell carcinoma syndrome NBCCS basal cell naevus syndrome BCNS basal cell carcinoma skin cancer odontogenic keratocyst jaw cyst ovarian fibroma cardiac fibroma medulloblastoma meningioma palmar plantar pits falx calcification macrocephaly radiation sensitivity hedgehog'
  },
  genotype: 'Heterozygous',
  summary: 'PTCH1 causes Gorlin syndrome: multiple basal cell carcinomas in most carriers by age 50 years, jaw keratocysts from the teens, and ovarian fibromas in some women. Life expectancy is near normal; radiation multiplies skin cancers.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Proportion affected (%)' } ],
    rows: [
      {
        id: 'bcc',
        name: 'Basal cell carcinoma',
        women: { risk: '76.5% by age 50 years (clinical Gorlin cohort)' },
        men: { risk: '80% by age 50 years (clinical Gorlin cohort)' }
      },
      {
        id: 'okc',
        name: 'Odontogenic keratocyst of the jaw',
        women: { risk: '44–100%' },
        men: { risk: '44–100%' }
      },
      {
        id: 'ovarian-fibroma',
        name: 'Ovarian fibroma',
        women: { risk: '6% in PTCH1 carriers (4 of 68); 6–60% across clinical series' },
        men: null
      },
      { id: 'cardiac-fibroma', name: 'Cardiac fibroma', women: { risk: '1–5%' }, men: { risk: '1–5%' } },
      {
        id: 'medulloblastoma',
        name: 'Medulloblastoma, early childhood',
        women: { risk: 'Under 2%' },
        men: { risk: 'Under 2%' }
      },
      {
        id: 'meningioma',
        name: 'Meningioma',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      }
    ],
    note: 'Basal cell carcinoma is cumulative by age 50 years in a clinical Gorlin cohort (202 patients, white European; 61% of those tested had PTCH1); a panel-found carrier without features is likely below these figures. Other values are frequency ranges across published series, with no age horizon. Odontogenic keratocyst, cardiac fibroma, and medulloblastoma rows pool both sexes. No odds ratios are published.'
  },
  riskDetails: {
    notes: [
      'Most data come from clinically diagnosed patients, 50–85% of whom carry PTCH1; birth incidence (1 in 15,000–19,000) exceeds diagnosed prevalence (1 in 31,000–57,000), so a carrier found by panel may be milder. Basal cell carcinoma is less frequent with darker skin: only 40% of African American patients with the syndrome develop one, as cited in the Manchester cohort review (Jones 2011).'
    ],
    sections: [
      {
        title: 'Basal cell carcinoma',
        rows: [
          {
            label: 'Women',
            text: '76.5% by age 50 years, 12% by age 20 years, in women in a clinical Gorlin cohort (202 patients, 62 families, all but one white European, diagnosed clinically or by mutation). No sex difference (HR 0.92, P = .625). PTCH1 found in 96 of 158 tested (61%); carriers with an identified variant had basal cell carcinoma in 12% by age 20 years and 34.5% by age 30 years, similar to those without one (P = .616; sexes pooled), with no variant-carrier figure reported at 50 years. A panel-found carrier without features is likely below the cohort figures. Median age at first about 33 years, as early as 2 years; some have more than 100. Metastasis under 0.1%, but local destruction can be severe. Radiotherapy triggers many tumors in the field.'
          },
          {
            label: 'Men',
            text: '80% by age 50 years, 13.7% by age 20 years, in men in a clinical Gorlin cohort (202 patients, 62 families, all but one white European, diagnosed clinically or by mutation). No sex difference (HR 0.92, P = .625). PTCH1 found in 96 of 158 tested (61%); carriers with an identified variant had basal cell carcinoma in 12% by age 20 years and 34.5% by age 30 years, similar to those without one (P = .616; sexes pooled), with no variant-carrier figure reported at 50 years. A panel-found carrier without features is likely below the cohort figures. Median age at first about 33 years, as early as 2 years; some have more than 100. Metastasis under 0.1%, but local destruction can be severe. Radiotherapy triggers many tumors in the field.'
          }
        ],
        sources: [ 'ptch1Jones', 'ptch1Siope', 'ptch1Actionability', 'ptch1Verkouteren' ]
      },
      {
        title: 'Odontogenic keratocyst of the jaw',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 44–100% across series; 44–92% in the 2022 guideline. Usually from the teens, sometimes early childhood, rarely after age 30 years. Recurrence after removal 15.4–50%, at a mean of 32 months. Untreated cysts displace teeth and can fracture the jaw. Not seen with SUFU.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 44–100% across series; 44–92% in the 2022 guideline. Usually from the teens, sometimes early childhood, rarely after age 30 years. Recurrence after removal 15.4–50%, at a mean of 32 months. Untreated cysts displace teeth and can fracture the jaw. Not seen with SUFU.'
          }
        ],
        sources: [ 'ptch1Actionability', 'ptch1Verkouteren', 'ptch1GeneReviews', 'ptch1Siope' ]
      },
      {
        title: 'Ovarian fibroma',
        rows: [
          {
            label: 'Women',
            text: '6% in women with PTCH1 (4 of 68, Manchester cohort; SIOPE: probably around 5%). 6–60% across clinical series, the upper end from series with systematic imaging; about 20% (GeneReviews). Ages 16–45 years; usually asymptomatic, rarely torsion, usually no effect on fertility, though calcified fibromas may affect ovarian function.'
          }
        ],
        sources: [ 'ptch1Actionability', 'ptch1Siope', 'ptch1GeneReviews', 'ptch1Verkouteren' ]
      },
      {
        title: 'Cardiac fibroma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 1–5%; about 2% (GeneReviews). Usually from infancy (mean onset 0–1 month), diagnosed up to age 60 years. Outflow obstruction, conduction delay, arrhythmia, or heart failure.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 1–5%; about 2% (GeneReviews). Usually from infancy (mean onset 0–1 month), diagnosed up to age 60 years. Outflow obstruction, conduction delay, arrhythmia, or heart failure.'
          }
        ],
        sources: [ 'ptch1Actionability', 'ptch1GeneReviews', 'ptch1Verkouteren' ]
      },
      {
        title: 'Medulloblastoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Under 2%, against about 33% with SUFU; peak at age 1–2 years, past for an adult. 10 of 929 children with medulloblastoma (1.1%) carried PTCH1.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Under 2%, against about 33% with SUFU; peak at age 1–2 years, past for an adult. 10 of 929 children with medulloblastoma (1.1%) carried PTCH1.'
          }
        ],
        sources: [ 'ptch1GeneReviews', 'ptch1Siope', 'ptch1Foulkes' ]
      },
      {
        title: 'Meningioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established. 2 of 126 PTCH1 carriers, against 4 of 9 SUFU carriers; 0.8–5% in large series. Also follows cranial radiotherapy. Sarcoma and thyroid carcinoma reported without established risk.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established. 2 of 126 PTCH1 carriers, against 4 of 9 SUFU carriers; 0.8–5% in large series. Also follows cranial radiotherapy. Sarcoma and thyroid carcinoma reported without established risk.'
          }
        ],
        sources: [ 'ptch1Siope' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate yearly review here; refer skin, jaw, and pelvic findings.',
      summary: 'Dermatology every 3–6 months for most adults, strict sun protection, minimal radiation.',
      steps: [
        {
          title: 'Run the yearly review',
          decision: 'Check each specialist schedule is kept.',
          actions: [
            [
              'Every visit',
              'Sun protection: avoid direct sun, cover with long sleeves, high collars, and hats, and use sunscreen (weak evidence, advised by every guideline).',
              [ 'ptch1Verkouteren', 'ptch1Actionability', 'ptch1GeneReviews' ]
            ],
            [
              'At diagnosis, in the chart',
              'Flag radiation sensitivity: no radiotherapy when alternatives exist; use X-rays and CT sparingly and prefer MRI or ultrasound. Do not image only to count diagnostic features.',
              [ 'ptch1Verkouteren', 'ptch1Actionability', 'ptch1GeneReviews' ]
            ],
            [
              'At diagnosis',
              'Baseline echocardiogram and eye examination, including intraocular pressure where possible. No baseline brain MRI for an adult.',
              [ 'ptch1Verkouteren', 'ptch1Actionability' ]
            ],
            [
              'Every year',
              'Screen for psychological distress, given repeated procedures and disfigurement, and offer support. Consider a nutritional assessment including vitamin D.',
              [ 'ptch1Verkouteren', 'ptch1Actionability', 'ptch1Bree' ]
            ]
          ]
        },
        {
          title: 'Refer for skin surveillance',
          decision: 'The interval shortens once basal cell carcinomas appear.',
          actions: [
            [
              'Before the first basal cell carcinoma',
              'Dermatologist full-body examination every 12 months, including non-sun-exposed skin.',
              [ 'ptch1Actionability', 'ptch1Verkouteren', 'ptch1Siope' ]
            ],
            [
              'After the first, and most adults',
              'Every 3–6 months, by how often new tumors appear.',
              [ 'ptch1Actionability', 'ptch1Verkouteren' ]
            ],
            [
              'Basal cell carcinoma',
              'Complete removal preserving function and appearance; Mohs surgery on the face. Hedgehog inhibitors such as vismodegib for multiple tumors, limited by side effects; tumors recur after stopping.',
              [ 'ptch1Verkouteren', 'ptch1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer jaw care to dentistry',
          decision: 'Keratocysts come mainly in the teens and twenties.',
          actions: [
            [
              'At diagnosis, especially before age 30 years',
              'Panoramic radiograph or MRI of the jaws (2022 guideline), then follow the dentist-led or SIOPE schedule below.',
              [ 'ptch1Verkouteren', 'ptch1Siope' ]
            ],
            [
              'Adults, routine',
              'Regular dental care. 2022 guideline: dentist after age 22 years, panoramic radiograph or MRI only for pain or unexplained tooth movement. SIOPE: panoramic radiograph every 2 years without cysts, every 3 years from age 30 years. Prefer MRI.',
              [ 'ptch1Verkouteren', 'ptch1Siope', 'ptch1Actionability' ]
            ],
            [
              'After a keratocyst',
              'Yearly panoramic radiograph or MRI with oral and maxillofacial surgery; cysts usually need excision and recur often.',
              [ 'ptch1Verkouteren', 'ptch1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Arrange pelvic imaging',
          decision: 'Guidelines disagree on routine ultrasound; pelvic pain needs prompt imaging.',
          actions: [
            [
              'Age 18 years, or at diagnosis if never done',
              'One pelvic ultrasound (SIOPE, AACR, GeneReviews); repeat only for symptoms or an abnormal first scan. The 2022 guideline images only for symptoms. Three-yearly scans are a SIOPE recommendation for SUFU, not PTCH1.',
              [ 'ptch1Siope', 'ptch1Foulkes', 'ptch1GeneReviews', 'ptch1Verkouteren' ]
            ],
            [
              'Abdominal pain or menstrual irregularity',
              'Prompt pelvic ultrasound; sudden pain suggests torsion.',
              [ 'ptch1Actionability', 'ptch1Verkouteren' ]
            ],
            [
              'Ovarian fibroma',
              'Refer to gynecology. No surgery without symptoms, as it can reduce fertility; if needed and she wants children, minimally invasive.',
              [ 'ptch1Verkouteren' ]
            ]
          ]
        },
        {
          title: 'Image other organs for symptoms',
          decision: 'No routine adult brain or heart surveillance.',
          actions: [
            [
              'Cardiac symptoms',
              'Repeat echocardiogram for a late cardiac fibroma.',
              [ 'ptch1Verkouteren', 'ptch1Actionability' ]
            ],
            [ 'New neurologic symptoms', 'Brain MRI.', [ 'ptch1Siope', 'ptch1Verkouteren' ] ]
          ]
        },
        {
          title: 'Test the family, children first',
          decision: 'Each child has a 50% chance; surveillance starts in infancy.',
          actions: [
            [
              'Children, including newborns',
              'Test early. A carrier child needs an echocardiogram ideally in the first 6 months, developmental and neurologic checks without routine MRI, dental review from about age 2 years, panoramic radiographs from about age 8 years, and dermatology from age 10 years, with sun protection and radiation avoidance throughout.',
              [ 'ptch1Siope', 'ptch1Actionability', 'ptch1GeneReviews', 'ptch1Foulkes' ]
            ],
            [
              'Parents and siblings',
              'Cascade testing with counseling; 70–80% of people with Gorlin syndrome have an affected parent.',
              [ 'ptch1GeneReviews' ]
            ],
            [
              'Planning a family',
              'Offer counseling about prenatal and preimplantation testing.',
              [ 'ptch1GeneReviews', 'ptch1Verkouteren' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate yearly review here; refer skin and jaw findings.',
      summary: 'Dermatology every 3–6 months for most adults, strict sun protection, minimal radiation.',
      steps: [
        {
          title: 'Run the yearly review',
          decision: 'Check each specialist schedule is kept.',
          actions: [
            [
              'Every visit',
              'Sun protection: avoid direct sun, cover with long sleeves, high collars, and hats, and use sunscreen (weak evidence, advised by every guideline).',
              [ 'ptch1Verkouteren', 'ptch1Actionability', 'ptch1GeneReviews' ]
            ],
            [
              'At diagnosis, in the chart',
              'Flag radiation sensitivity: no radiotherapy when alternatives exist; use X-rays and CT sparingly and prefer MRI or ultrasound. Do not image only to count diagnostic features.',
              [ 'ptch1Verkouteren', 'ptch1Actionability', 'ptch1GeneReviews' ]
            ],
            [
              'At diagnosis',
              'Baseline echocardiogram and eye examination, including intraocular pressure where possible. No baseline brain MRI for an adult.',
              [ 'ptch1Verkouteren', 'ptch1Actionability' ]
            ],
            [
              'Every year',
              'Screen for psychological distress, and offer support. Consider a nutritional assessment including vitamin D.',
              [ 'ptch1Verkouteren', 'ptch1Actionability', 'ptch1Bree' ]
            ]
          ]
        },
        {
          title: 'Refer for skin surveillance',
          decision: 'The interval shortens once basal cell carcinomas appear.',
          actions: [
            [
              'Before the first basal cell carcinoma',
              'Dermatologist full-body examination every 12 months, including non-sun-exposed skin.',
              [ 'ptch1Actionability', 'ptch1Verkouteren', 'ptch1Siope' ]
            ],
            [
              'After the first, and most adults',
              'Every 3–6 months, by how often new tumors appear.',
              [ 'ptch1Actionability', 'ptch1Verkouteren' ]
            ],
            [
              'Basal cell carcinoma',
              'Complete removal preserving function and appearance; Mohs surgery on the face. Hedgehog inhibitors such as vismodegib for multiple tumors, limited by side effects; tumors recur after stopping.',
              [ 'ptch1Verkouteren', 'ptch1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer jaw care to dentistry',
          decision: 'Keratocysts come mainly in the teens and twenties.',
          actions: [
            [
              'At diagnosis, especially before age 30 years',
              'Panoramic radiograph or MRI of the jaws (2022 guideline), then follow the dentist-led or SIOPE schedule below.',
              [ 'ptch1Verkouteren', 'ptch1Siope' ]
            ],
            [
              'Adults, routine',
              'Regular dental care. 2022 guideline: dentist after age 22 years, panoramic radiograph or MRI only for pain or unexplained tooth movement. SIOPE: panoramic radiograph every 2 years without cysts, every 3 years from age 30 years. Prefer MRI.',
              [ 'ptch1Verkouteren', 'ptch1Siope', 'ptch1Actionability' ]
            ],
            [
              'After a keratocyst',
              'Yearly panoramic radiograph or MRI with oral and maxillofacial surgery; cysts usually need excision and recur often.',
              [ 'ptch1Verkouteren', 'ptch1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Image other organs for symptoms',
          decision: 'No routine adult brain or heart surveillance.',
          actions: [
            [
              'Cardiac symptoms',
              'Repeat echocardiogram for a late cardiac fibroma.',
              [ 'ptch1Verkouteren', 'ptch1Actionability' ]
            ],
            [ 'New neurologic symptoms', 'Brain MRI.', [ 'ptch1Siope', 'ptch1Verkouteren' ] ]
          ]
        },
        {
          title: 'Test the family, children first',
          decision: 'Each child has a 50% chance; surveillance starts in infancy.',
          actions: [
            [
              'Children, including newborns',
              'Test early. A carrier child needs an echocardiogram ideally in the first 6 months, developmental and neurologic checks without routine MRI, dental review from about age 2 years, panoramic radiographs from about age 8 years, and dermatology from age 10 years, with sun protection and radiation avoidance throughout.',
              [ 'ptch1Siope', 'ptch1Actionability', 'ptch1GeneReviews', 'ptch1Foulkes' ]
            ],
            [
              'Parents and siblings',
              'Cascade testing with counseling; 70–80% of people with Gorlin syndrome have an affected parent.',
              [ 'ptch1GeneReviews' ]
            ],
            [
              'Planning a family',
              'Offer counseling about prenatal and preimplantation testing.',
              [ 'ptch1GeneReviews', 'ptch1Verkouteren' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No screening for meningioma, sarcoma, or thyroid carcinoma; no routine brain MRI at any age.',
    sources: [ 'ptch1Siope', 'ptch1Verkouteren', 'ptch1Foulkes' ]
  },
  otherGuidance: null,
  closingNote: 'If cancer treatment is ever needed, tell the oncologist about the syndrome so radiation-sparing options are considered.',
  details: [
    {
      title: 'Severity',
      text: 'Life expectancy is near average. The burden is the cosmetic and functional cost of treating many basal cell carcinomas and jaw keratocysts. Irradiated medulloblastoma survivors can develop more than 1,000 basal cell carcinomas in the field.',
      sources: [ 'ptch1GeneReviews', 'ptch1Actionability', 'ptch1Foulkes' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive, autosomal dominant (June 2018). Holoprosencephaly: Limited (July 2025), no adult action. Adult actionability is limited; evidence that surveillance improves outcomes is thin.',
      sources: [ 'ptch1Clingen', 'ptch1ClingenHpe', 'ptch1Actionability' ]
    },
    {
      title: 'Genotype and phenotype',
      text: 'Missense variants may mean later diagnosis and fewer tumors, though one cohort found variant type did not predict basal cell carcinoma burden. 9q22.3 deletions including PTCH1 add developmental features and Wilms tumor.',
      sources: [ 'ptch1Actionability', 'ptch1Jones', 'ptch1Siope' ]
    },
    {
      title: 'Other features',
      text: 'Falx calcification (90% by age 30 years), palmar and plantar pits, bifid ribs and other skeletal anomalies, macrocephaly, and milia need no treatment.',
      sources: [ 'ptch1GeneReviews', 'ptch1Verkouteren' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic PTCH1 condition is described; refer two variants to clinical genetics.',
    sources: [ 'ptch1GeneReviews' ]
  },
  notes: [
    'The schedule draws on the 2022 British Journal of Dermatology guideline (Verkouteren et al., GRADE-based), the 2021 SIOPE host genome working group recommendations (Guerrini-Rousseau et al.), the 2017 AACR childhood surveillance statement (Foulkes et al.), and ClinGen adult actionability report AC087 (version 2.0.0, literature search November 2022), all read in full text or full report. The 2011 Bree consensus was read as its abstract, with its recommendations taken from AC087. GeneReviews (Evans) was read as its Europe PMC abstract, record dated February 2024, because NCBI Bookshelf showed a bot check.',
    'Guidelines differ on adult jaw imaging and on routine pelvic ultrasound; the plan states each position rather than choosing one. AC087 merges SIOPE’s three-yearly SUFU pelvic schedule into its summary; SIOPE Table 5 and AACR give one scan at age 18 years for PTCH1. No NCCN schedule specific to the syndrome was reviewed; AC087 cites NCCN 2022 for skin surveillance and radiation avoidance.',
    'The basal cell carcinoma figures come from a clinically diagnosed white European cohort in which 61% of those tested had an identified variant; they may overstate risk for a carrier found on a panel and are not remaining risk at the patient’s current age. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'ptch1Verkouteren',
    'ptch1Siope',
    'ptch1Foulkes',
    'ptch1Actionability',
    'ptch1Bree',
    'ptch1GeneReviews',
    'ptch1Jones'
  ],
  sources: {
    ptch1GeneReviews: {
      title: 'Nevoid basal cell carcinoma syndrome',
      label: 'GeneReviews · NBCCS',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1151/',
      type: 'Clinical reference',
      note: 'Evans. Read as the Europe PMC abstract (record dated February 2024). Cardiac fibroma about 2%, ovarian fibroma about 20%, medulloblastoma under 2% with PTCH1 and 33% with SUFU, falx calcification 90% by age 30 years, normal life expectancy; yearly skin exam, panoramic radiograph every 12–18 months from age 8 years, ovarian ultrasound at age 18 years; avoid radiotherapy, limit radiographs and sun; test at-risk relatives; 70–80% inherited.'
    },
    ptch1Actionability: {
      title: 'Nevoid basal cell carcinoma syndrome: adult actionability summary (AC087)',
      label: 'ClinGen · NBCCS actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC087',
      type: 'Evidence summary',
      note: 'Version 2.0.0, literature search November 2022; limited actionability. Feature frequencies (keratocyst 44–100%, ovarian fibroma 6–60%, cardiac fibroma 1–5%); skin exam every 12 months from age 10 years, every 3–6 months after first BCC and in adults; differing jaw and pelvic schedules; radiation avoidance; nutritional assessment including vitamin D in one guideline; missense variants milder.'
    },
    ptch1Siope: {
      title: 'Current recommendations for cancer surveillance in Gorlin syndrome: a report from the SIOPE host genome working group (SIOPE HGWG)',
      label: 'Guerrini-Rousseau et al. · Fam Cancer 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8484213/',
      type: 'European consensus surveillance',
      note: 'PTCH1-specific schedule: skin from age 10 years, dental exam from about age 2 years and panoramic radiograph from about age 8 years, every 2 years without cysts and every 3 years from age 30 years, pelvic ultrasound at age 18 years, echocardiogram in infancy, no routine brain MRI or meningioma screening; meningioma 2 of 126 PTCH1 carriers; ovarian fibroma 4 of 68 PTCH1 women; medulloblastoma series.'
    },
    ptch1Verkouteren: {
      title: 'A guideline for the clinical management of basal cell naevus syndrome (Gorlin-Goltz syndrome)',
      label: 'Verkouteren et al. · Br J Dermatol 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9298899/',
      type: 'Clinical guideline (AGREE II, GRADE)',
      note: 'Skin exam yearly until first BCC, then every 3–6 months; sun protection every visit; radiotherapy relatively contraindicated; hedgehog inhibitors for multiple BCCs; jaw imaging every 2 years to age 22 years then symptom-driven; pelvic ultrasound only for symptoms; echocardiogram at diagnosis; no baseline brain MRI for an adult diagnosis; psychological support; keratocyst recurrence 15.4–50%.'
    },
    ptch1Foulkes: {
      title: 'Cancer surveillance in Gorlin syndrome and rhabdoid tumor predisposition syndrome',
      label: 'Foulkes et al. · Clin Cancer Res 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7309678/',
      type: 'AACR childhood surveillance statement',
      note: 'Skin screening from age 10 years, echocardiogram in infancy, jaw radiograph every 12–18 months from age 8 years, ovarian ultrasound by age 18 years, no routine brain MRI for PTCH1; medulloblastoma under 2% with PTCH1; more than 1,000 BCCs in radiation fields after medulloblastoma treatment.'
    },
    ptch1Bree: {
      title: 'Consensus statement from the first international colloquium on basal cell nevus syndrome (BCNS)',
      label: 'Bree et al. · Am J Med Genet A 2011',
      url: 'https://doi.org/10.1002/ajmg.a.34128',
      type: 'International expert consensus',
      note: 'Abstract read; recommendations taken from ClinGen AC087, including yearly adult nutritional assessment with vitamin D and psychological support.'
    },
    ptch1Jones: {
      title: 'Basal cell carcinomas in Gorlin syndrome: a review of 202 patients',
      label: 'Jones et al. · J Skin Cancer 2011',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2998699/',
      type: 'Cohort study',
      note: '202 patients from 62 families: cumulative BCC 76.5% of women and 80% of men by age 50 years, 12% and 13.7% by age 20 years; no sex difference; variant found in 96 of 158 tested; variant type did not predict burden; all but one family white European. Its introduction cites BCC in only 40% of African American patients with Gorlin syndrome.'
    },
    ptch1Clingen: {
      title: 'PTCH1 and nevoid basal cell carcinoma syndrome: gene-disease validity',
      label: 'ClinGen · PTCH1 gene validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_2a3f55f5-e39b-4571-a41f-e46ddb8e298d-2018-06-04T170000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant, Hereditary Cancer GCEP, June 4, 2018 (checked in the ClinGen download, October 2026).'
    },
    ptch1ClingenHpe: {
      title: 'PTCH1 and holoprosencephaly: gene-disease validity',
      label: 'ClinGen · PTCH1 holoprosencephaly',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_1fd97223-a4c4-4869-a282-d6ca40d51e56-2025-07-09T040000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Limited, autosomal dominant, Intellectual Disability and Autism GCEP, July 9, 2025.'
    }
  }
};
