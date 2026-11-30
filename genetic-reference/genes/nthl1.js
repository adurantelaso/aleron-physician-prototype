// NTHL1, biallelic (NTHL1 tumor syndrome). Heterozygous carriers are covered in "If one copy is affected".
// Fewer than 50 biallelic carriers are published; no age-specific risk or odds ratio exists for any single cancer.
export default {
  symbol: 'NTHL1',
  meta: {
    full: 'nth like DNA glycosylase 1',
    sub: 'NTHL1 tumor syndrome',
    tags: 'NTHL1 tumor syndrome NTHL1-associated polyposis adenomatous serrated polyposis colorectal cancer breast cancer endometrial meningioma base excision repair autosomal recessive multi-tumor'
  },
  genotype: 'Biallelic',
  summary: 'NTHL1 tumor syndrome causes colorectal polyposis and cancer, frequent breast cancer in women, and a broad range of other cancers, with extracolonic cancer at 35–78% by age 60 years. Fewer than 50 carriers are described, so every estimate is uncertain.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'series', label: 'Affected in published carriers (%)' },
      { key: 'risk60', label: 'Risk by age 60 (%)' }
    ],
    rows: [
      {
        id: 'adenomas',
        name: 'Colorectal adenomas or polyposis',
        women: { series: '93%', risk60: 'Not established' },
        men: { series: '93%', risk60: 'Not established' }
      },
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { series: '49%', risk60: 'Not established' },
        men: { series: '49%', risk60: 'Not established' }
      },
      { id: 'breast', name: 'Breast cancer', women: { series: '55%', risk60: 'Not established' }, men: null },
      {
        id: 'duodenal',
        name: 'Duodenal adenomas',
        women: { series: '6%', risk60: 'Not established' },
        men: { series: '6%', risk60: 'Not established' }
      },
      {
        id: 'extracolonic',
        name: 'Any cancer outside the colon',
        women: { series: 'Not available', risk60: '35–78%' },
        men: { series: 'Not available', risk60: '35–78%' }
      },
      {
        id: 'endometrial',
        name: 'Endometrial cancer',
        women: { series: 'Not established', risk60: 'Not established', preliminary: true },
        men: null
      },
      {
        id: 'bladder',
        name: 'Bladder cancer (urothelial)',
        women: { series: 'Not established', risk60: 'Not established', preliminary: true },
        men: { series: 'Not established', risk60: 'Not established', preliminary: true }
      },
      {
        id: 'brain',
        name: 'Meningioma and other brain tumors',
        women: { series: 'Not established', risk60: 'Not established', preliminary: true },
        men: { series: 'Not established', risk60: 'Not established', preliminary: true }
      },
      {
        id: 'skin',
        name: 'Basal cell carcinoma',
        women: { series: 'Not established', risk60: 'Not established', preliminary: true },
        men: { series: 'Not established', risk60: 'Not established', preliminary: true }
      },
      {
        id: 'head-neck',
        name: 'Head and neck squamous cell carcinoma',
        women: { series: 'Not established', risk60: 'Not established', preliminary: true },
        men: { series: 'Not established', risk60: 'Not established', preliminary: true }
      },
      {
        id: 'hematologic',
        name: 'Hematologic cancers',
        women: { series: 'Not established', risk60: 'Not established', preliminary: true },
        men: { series: 'Not established', risk60: 'Not established', preliminary: true }
      }
    ],
    note: '47 reported carriers, found through disease, so shares overstate risk. The 35–78% estimate rests on 29 carriers. Breast is from 22 women; other rows pool both sexes. † Reported; frequency unknown.'
  },
  riskDetails: {
    notes: [
      '47 biallelic carriers from 32 families, mostly from polyposis or cancer clinics. The 35–78% estimate rests on 29 carriers from 17 families.'
    ],
    sections: [
      {
        title: 'Colorectal adenomas or polyposis',
        rows: [
          {
            label: 'Women',
            text: 'All but three carriers with colonoscopy had adenomas (93%; sexes pooled). Polyps can be adenomatous, hyperplastic, or sessile serrated.'
          },
          {
            label: 'Men',
            text: 'All but three carriers with colonoscopy had adenomas (93%; sexes pooled). Polyps can be adenomatous, hyperplastic, or sessile serrated.'
          }
        ],
        sources: [ 'nthl1Beck', 'nthl1GeneReviews' ]
      },
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: '23 of 47 (49%; sexes pooled), mean age 55 years (31–73 years). Elevated without a precise estimate (NCCN as summarized by a testing laboratory, Myriad), against 2.8% to age 80 years in the general population.'
          },
          {
            label: 'Men',
            text: '23 of 47 (49%; sexes pooled), mean age 55 years (31–73 years). Elevated without a precise estimate (NCCN as summarized by a testing laboratory, Myriad), against 2.8% to age 80 years in the general population.'
          }
        ],
        sources: [ 'nthl1Beck', 'nthl1Myriad' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '12 of 22 women (55%), mean age 49 years (36–63 years); 60% in another series. General population about 10.8% to age 80 years.'
          }
        ],
        sources: [ 'nthl1Beck', 'nthl1Grolleman', 'nthl1Myriad' ]
      },
      {
        title: 'Duodenal adenomas',
        rows: [
          { label: 'Women', text: '3 of 47 (6%; sexes pooled) had duodenal adenomatosis.' },
          { label: 'Men', text: '3 of 47 (6%; sexes pooled) had duodenal adenomatosis.' }
        ],
        sources: [ 'nthl1Beck', 'nthl1GeneReviews' ]
      },
      {
        title: 'Any cancer outside the colon',
        rows: [
          {
            label: 'Women',
            text: '35–78% by age 60 years. 26 of 29 carriers (sexes pooled) developed at least one cancer, 16 more than one, across 14 tissues. The NTHL1 mutational signature was in 13 of 14 tumors from 7 organs.'
          },
          {
            label: 'Men',
            text: '35–78% by age 60 years. 26 of 29 carriers (sexes pooled) developed at least one cancer, 16 more than one, across 14 tissues. The NTHL1 mutational signature was in 13 of 14 tumors from 7 organs.'
          }
        ],
        sources: [ 'nthl1GeneReviews', 'nthl1Grolleman' ]
      },
      {
        title: 'Endometrial cancer',
        rows: [ { label: 'Women', text: 'Reported; possibly elevated. No frequency estimate.' } ],
        sources: [ 'nthl1GeneReviews', 'nthl1Ehtg', 'nthl1Myriad' ]
      },
      {
        title: 'Bladder cancer (urothelial)',
        rows: [
          { label: 'Women', text: 'Reported; no frequency estimate.' },
          { label: 'Men', text: 'Reported; no frequency estimate.' }
        ],
        sources: [ 'nthl1GeneReviews', 'nthl1Ehtg' ]
      },
      {
        title: 'Meningioma and other brain tumors',
        rows: [
          { label: 'Women', text: 'Meningiomas and unspecified brain tumors reported; no frequency estimate.' },
          { label: 'Men', text: 'Meningiomas and unspecified brain tumors reported; no frequency estimate.' }
        ],
        sources: [ 'nthl1GeneReviews', 'nthl1Ehtg' ]
      },
      {
        title: 'Basal cell carcinoma',
        rows: [
          { label: 'Women', text: 'Reported; no frequency estimate.' },
          { label: 'Men', text: 'Reported; no frequency estimate.' }
        ],
        sources: [ 'nthl1GeneReviews', 'nthl1Ehtg' ]
      },
      {
        title: 'Head and neck squamous cell carcinoma',
        rows: [
          { label: 'Women', text: 'Reported; no frequency estimate.' },
          { label: 'Men', text: 'Reported; no frequency estimate.' }
        ],
        sources: [ 'nthl1GeneReviews', 'nthl1Ehtg' ]
      },
      {
        title: 'Hematologic cancers',
        rows: [
          { label: 'Women', text: 'Reported; no frequency estimate.' },
          { label: 'Men', text: 'Reported; no frequency estimate.' }
        ],
        sources: [ 'nthl1GeneReviews', 'nthl1Ehtg' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate breast, colon, duodenal, and brain imaging here; refer surgery to polyposis center.',
      summary: 'Endometrial surveillance from age 40 years is optional.',
      steps: [
        {
          title: 'Confirm two variants before starting',
          decision: 'This plan applies only when both copies are affected.',
          actions: [
            [
              'At result',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If the phase is unknown, refer to cancer genetics before starting this plan. If they are on the same copy, use the single-copy guidance.',
              [ 'nthl1GeneReviews', 'nthl1Elsayed' ]
            ]
          ]
        },
        {
          title: 'Coordinate breast screening',
          decision: 'NCCN, as summarized by a testing laboratory, has no NTHL1-specific breast schedule; document the one chosen.',
          actions: [
            [ 'Age 30–60 years', 'Annual breast MRI (GeneReviews).', [ 'nthl1GeneReviews' ] ],
            [
              'Age 40–50 years, then 50–75 years',
              'Annual mammography from 40 to 50 years, then every 2 years to 75 years (GeneReviews).',
              [ 'nthl1GeneReviews' ]
            ],
            [
              'Applying NCCN instead',
              'Individualized screening, earlier or more often than the general population (NCCN as summarized by a testing laboratory, Myriad). In the US, a woman judged at high risk usually has annual mammography beyond 50 years; set the schedule with breast specialists using family history and a risk model.',
              [ 'nthl1Myriad' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy and endoscopy scheduled',
          decision: 'We track interval, findings, and due date; gastroenterology performs them.',
          actions: [
            [
              'Age 18–20 years onward',
              'Colonoscopy with polypectomy every 2 years (GeneReviews); EHTG/ESCP from age 18 years every 1–2 years; NCCN, as summarized by a testing laboratory (Myriad), from 25–30 years every 2–3 years unless findings call for sooner. Past the start age, arrange it now.',
              [ 'nthl1GeneReviews', 'nthl1Ehtg', 'nthl1Myriad' ]
            ],
            [
              'Age 25 years onward',
              'Upper endoscopy at least every 5 years for duodenal polyps.',
              [ 'nthl1GeneReviews' ]
            ],
            [
              'Polyps too many or too large to control endoscopically',
              'Refer to a polyposis center colorectal surgeon for subtotal colectomy or proctocolectomy, chosen by polyp features and location.',
              [ 'nthl1GeneReviews', 'nthl1Myriad' ]
            ]
          ]
        },
        {
          title: 'Order a baseline brain MRI',
          decision: 'One baseline scan for meningioma, then imaging only for symptoms.',
          actions: [
            [ 'At diagnosis', 'Brain MRI for meningioma.', [ 'nthl1GeneReviews' ] ],
            [
              'Headache, seizure, or focal neurologic symptoms',
              'Repeat brain imaging promptly.',
              [ 'nthl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Teach bleeding symptoms; offer endometrial surveillance',
          decision: 'Surveillance is optional and unproven; prompt biopsy for symptoms is the floor.',
          actions: [
            [
              'At least yearly',
              'Ask about abnormal, intermenstrual, or postmenopausal bleeding; arrange prompt endometrial biopsy for any.',
              [ 'nthl1Myriad', 'nthl1GeneReviews' ]
            ],
            [
              'Age 40–60 years',
              'Offer transvaginal ultrasound and endometrial biopsy every 2 years by local practice (GeneReviews); NCCN, as summarized by a testing laboratory (Myriad), suggests considering transvaginal ultrasound after menopause. Refer to gynecology if chosen.',
              [ 'nthl1GeneReviews', 'nthl1Myriad' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers; test relatives',
          decision: 'The result alone does not justify these referrals.',
          actions: [
            [
              'Visible or unexplained microscopic hematuria',
              'Refer to urology; bladder cancer is reported. No urinary screening.',
              [ 'nthl1GeneReviews' ]
            ],
            [
              'New or changing skin lesion',
              'Refer to dermatology; basal cell carcinoma is reported.',
              [ 'nthl1GeneReviews' ]
            ],
            [
              'Cancer genetics',
              'Offer siblings testing for both variants (25% chance of two copies). A child is affected only if the other parent is a carrier; carrier frequency is about 1 in 300, so the chance is under 1 in 600, higher if the parents are related, when partner testing should be considered.',
              [ 'nthl1GeneReviews', 'nthl1Ehtg' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate colon, duodenal, and brain imaging here; refer surgery to polyposis center.',
      summary: 'Colonoscopy from 18–20 years, upper endoscopy from 25 years, one brain MRI.',
      steps: [
        {
          title: 'Confirm two variants before starting',
          decision: 'This plan applies only when both copies are affected.',
          actions: [
            [
              'At result',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If the phase is unknown, refer to cancer genetics before starting this plan. If they are on the same copy, use the single-copy guidance.',
              [ 'nthl1GeneReviews', 'nthl1Elsayed' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy and endoscopy scheduled',
          decision: 'We track interval, findings, and due date; gastroenterology performs them.',
          actions: [
            [
              'Age 18–20 years onward',
              'Colonoscopy with polypectomy every 2 years (GeneReviews); EHTG/ESCP from age 18 years every 1–2 years; NCCN, as summarized by a testing laboratory (Myriad), from 25–30 years every 2–3 years unless findings call for sooner. Past the start age, arrange it now.',
              [ 'nthl1GeneReviews', 'nthl1Ehtg', 'nthl1Myriad' ]
            ],
            [
              'Age 25 years onward',
              'Upper endoscopy at least every 5 years for duodenal polyps.',
              [ 'nthl1GeneReviews' ]
            ],
            [
              'Polyps too many or too large to control endoscopically',
              'Refer to a polyposis center colorectal surgeon for subtotal colectomy or proctocolectomy, chosen by polyp features and location.',
              [ 'nthl1GeneReviews', 'nthl1Myriad' ]
            ]
          ]
        },
        {
          title: 'Order a baseline brain MRI',
          decision: 'One baseline scan for meningioma, then imaging only for symptoms.',
          actions: [
            [ 'At diagnosis', 'Brain MRI for meningioma.', [ 'nthl1GeneReviews' ] ],
            [
              'Headache, seizure, or focal neurologic symptoms',
              'Repeat brain imaging promptly.',
              [ 'nthl1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers; test relatives',
          decision: 'The result alone does not justify these referrals.',
          actions: [
            [
              'Visible or unexplained microscopic hematuria',
              'Refer to urology; bladder cancer is reported. No urinary screening.',
              [ 'nthl1GeneReviews' ]
            ],
            [
              'New or changing skin lesion, or persistent mouth or throat lesion',
              'Refer to dermatology or ear, nose, and throat; basal cell and head and neck cancers are reported.',
              [ 'nthl1GeneReviews' ]
            ],
            [
              'Cancer genetics',
              'Offer siblings testing for both variants (25% chance of two copies). A child is affected only if the other parent is a carrier; carrier frequency is about 1 in 300, so the chance is under 1 in 600, higher if the parents are related, when partner testing should be considered.',
              [ 'nthl1GeneReviews', 'nthl1Ehtg' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Bladder, skin, head and neck, and hematologic cancers have no screening; evaluate symptoms promptly.',
    sources: [ 'nthl1GeneReviews', 'nthl1Ehtg' ]
  },
  otherGuidance: null,
  closingNote: 'After cancer, colon, breast, and duodenal surveillance continues alongside treatment.',
  details: [
    {
      title: 'Severity',
      text: 'Many carriers develop more than one cancer (16 of 29); early-onset colorectal and breast cancers are frequent. The result predicts susceptibility, not stage or prognosis.',
      sources: [ 'nthl1Grolleman', 'nthl1Beck', 'cancerPrognosis' ]
    },
    {
      title: 'Association evidence',
      text: 'Definitive for NTHL1-deficiency tumor predisposition (autosomal recessive). The broader spectrum rests on fewer than 50 carriers and a characteristic tumor signature. About five times rarer than MUTYH-associated polyposis.',
      sources: [ 'nthl1Clingen', 'nthl1Grolleman', 'nthl1Beck', 'nthl1Weren' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Large or dysplastic duodenal polyps are removed endoscopically.',
      sources: [ 'nthl1GeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'One variant does not cause the syndrome; this plan does not apply. p.Gln90* is carried by about 0.28% of people. In 5,942 cases with polyposis or colorectal cancer, carrier frequency matched controls and tumors lacked a second hit or the signature; a small colorectal risk, as with single MUTYH variants, cannot be ruled out. Breast and colorectal cancers reported in single-copy carriers were mostly in affected families. Screen as for the general population, adjusted for family history.',
    sources: [ 'nthl1Elsayed', 'nthl1Beck', 'nthl1Myriad' ]
  },
  notes: [
    'The surveillance schedule follows GeneReviews (de Voer et al., revised March 20, 2025), read only as its Europe PMC summary because NCBI Bookshelf showed a bot check. NCCN guidance was read secondhand through a testing laboratory summary (Myriad, updated September 15, 2026) that cites NCCN Colorectal, Endometrial, Esophageal, and Gastric Version 1.2026 but does not footnote its management items clearly; FORCE has no NTHL1 page. The primary NCCN document was not accessed.',
    'International guidance differs. NCCN, as summarized, starts colonoscopy at age 25–30 years and has no specific breast schedule; GeneReviews starts colonoscopy at age 18–20 years and recommends breast MRI from age 30 years; EHTG/ESCP applies the MUTYH schedule from age 18 years and makes no extraintestinal recommendation.',
    'Grolleman et al. (2019) and Beck et al. (2022) were read as abstracts. Proportions in the table are from ascertained patients and overstate risk for a carrier found on a panel. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'nthl1GeneReviews', 'nthl1Myriad', 'nthl1Ehtg', 'nthl1Grolleman', 'nthl1Beck' ],
  sources: {
    nthl1GeneReviews: {
      title: 'NTHL1 Tumor Syndrome',
      label: 'GeneReviews · de Voer et al. 2025',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK555473/',
      type: 'Clinical reference',
      note: 'Revised March 20, 2025. Read as the Europe PMC summary (PMID 32239880): extracolonic cancer 35–78% by age 60 years; colonoscopy every 2 years from age 18–20 years; breast MRI yearly at age 30–60 years; mammography yearly at age 40–50 years then every 2 years to age 75 years; optional transvaginal ultrasound and endometrial biopsy every 2 years at age 40–60 years; upper endoscopy at least every 5 years from age 25 years; brain MRI for meningioma at diagnosis; sibling testing.'
    },
    nthl1Ehtg: {
      title: 'Updated European guidelines for clinical management of familial adenomatous polyposis (FAP), MUTYH-associated polyposis (MAP), gastric adenocarcinoma, proximal polyposis of the stomach (GAPPS) and other rare adenomatous polyposis syndromes: a joint EHTG-ESCP revision',
      label: 'Zaffaroni et al. · Br J Surg 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11081080/',
      type: 'European professional guideline',
      note: 'Br J Surg 2024;111:znae070. Rare polyposis genes follow the MUTYH schedule from age 18 years; Table 11 lists NTHL1 extraintestinal cancers (breast, endometrial, brain, hematologic, urinary tract, head and neck, skin); sibling testing; carrier rate about 1 in 300. Read in full through Europe PMC.'
    },
    nthl1Myriad: {
      title: 'NTHL1 biallelic: cancer risk and management',
      label: 'Myriad · NTHL1 gene result',
      url: 'https://myriad.com/gene-results/NTHL1/2/',
      type: 'Laboratory summary of NCCN',
      note: 'Updated September 15, 2026; cites NCCN Colorectal, Endometrial, Esophageal, and Gastric Version 1.2026 (June 16) but its management footnote is missing from the reference list. Colonoscopy from age 25–30 years every 2–3 years; no specific breast guideline; endometrial symptom education and optional transvaginal ultrasound after menopause; general-population risks to age 80 years. The single-copy page (myriad.com/gene-results/NTHL1/1/) states that one variant is not believed to raise cancer risk and that no management guidelines exist.'
    },
    nthl1Grolleman: {
      title: 'Mutational signature analysis reveals NTHL1 deficiency to cause a multi-tumor phenotype',
      label: 'Grolleman et al. · Cancer Cell 2019',
      url: 'https://doi.org/10.1016/j.ccell.2018.12.011',
      type: 'Case series with tumor sequencing',
      note: 'Abstract read. 29 biallelic carriers from 17 families; 26 developed cancer (16 more than one) in 14 tissues; breast cancer in 60% of women; NTHL1 signature in 13 of 14 tumors.'
    },
    nthl1Beck: {
      title: 'Intestinal and extraintestinal neoplasms in patients with NTHL1 tumor syndrome: a systematic review',
      label: 'Beck et al. · Fam Cancer 2022',
      url: 'https://doi.org/10.1007/s10689-022-00291-3',
      type: 'Systematic review',
      note: 'Abstract read. 47 biallelic carriers from 32 families: colorectal cancer 49% (mean age 55 years), breast cancer in 55% of 22 women (mean age 49 years), colonic adenomas in 93% of those examined, duodenal adenomatosis 6%; 158 heterozygous carriers also described.'
    },
    nthl1Elsayed: {
      title: 'Monoallelic NTHL1 loss-of-function variants and risk of polyposis and colorectal cancer',
      label: 'Elsayed et al. · Gastroenterology 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7899696/',
      type: 'Case-control study',
      note: 'Single-copy loss-of-function carriers in 0.32% of 3,439 cases against 0.41% of 1,207 population controls; p.Gln90* frequency similar to gnomAD; no second hit or NTHL1 signature in 13 carrier tumors; a small risk not excluded.'
    },
    nthl1Weren: {
      title: 'NTHL1 and MUTYH polyposis syndromes: two sides of the same coin?',
      label: 'Weren et al. · J Pathol 2018',
      url: 'https://doi.org/10.1002/path.5002',
      type: 'Review',
      note: 'Abstract read. From population carrier frequencies, NTHL1 tumor syndrome is estimated to be about five times less frequent than MUTYH-associated polyposis; its tumor spectrum is broader.'
    },
    nthl1Clingen: {
      title: 'ClinGen gene-disease validity: NTHL1',
      label: 'ClinGen · NTHL1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:8028',
      type: 'Expert curation',
      note: 'Hereditary Cancer GCEP: Definitive for NTHL1-deficiency tumor predisposition syndrome (autosomal recessive), December 30, 2022.'
    }
  }
};
