
export default {
  symbol: 'HOXB13',
  meta: {
    full: 'homeobox B13',
    sub: 'Hereditary prostate cancer',
    tags: 'prostate cancer G84E X285K PSA early onset hereditary prostate cancer homeobox'
  },
  genotype: 'Heterozygous',
  summary: 'A HOXB13 variant, most often the Northern European founder p.Gly84Glu (G84E), raises prostate cancer risk about three- to fourfold and shifts diagnosis earlier. No other cancer risk, and no risk for women, is established.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [ { id: 'prostate', name: 'Prostate cancer', women: null, men: { risk: '33–60%', odds: '3.5' } } ],
    note: 'Mostly G84E. 33% comes from a Swedish population study; up to 60% from Australian early-onset families. Risk varies by study, birth cohort, and family history. The OR is a case-control estimate, not a lifetime-risk multiplier.'
  },
  riskDetails: {
    notes: [
      'PSA testing raised recorded incidence in later birth cohorts; counsel with age-specific risk tailored to family history and birth cohort rather than an average.'
    ],
    sections: [
      {
        title: 'Prostate cancer',
        rows: [
          {
            label: 'Men',
            text: 'By age 80 years: 33% (95% CI 23–46%) in a Swedish population study against 12% (11–13%) in noncarriers; 48% (36–64%) with a top-quartile 33-variant polygenic score. Australian early-onset families (19 carrier probands): 46% (19–75%) for men born in 1920, 60% (30–85%) for 1950. UK kin-cohort, men born 1960 or later: 53% by age 80 years and 62% (47–76%) by 85 years, against about 15% by 85 years in noncarriers; by 80 years, 50% with no affected father or grandfather and 69% with both; by 85 years, 98% with two relatives diagnosed young. OR 3.5 (95% CI 2.4–5.2) in Stockholm-1 and 3.4 (2.2–5.4) in CAPS; 8.6 (5.1–14.0) for young-onset and 6.6 (3.3–12.0) for hereditary prostate cancer. Meta-analysis of 24,213 cases and 73,631 controls: OR 4.07 (3.05–5.45). Relative risk: pooled case-control 3.43 (2.78–4.23), kin-cohort 3.86 (2.16–6.88); 5.96 (4.01–8.88) for men born 1930 or later against 3.09 (2.03–4.71) earlier.'
          },
          {
            label: 'Other variants',
            text: 'X285K (p.Ter285Lys), West African ancestry only: OR 2.4 (95% CI 1.5–3.9); Gleason 8 or higher OR 4.7, stage T3 or T4 OR 4.5, metastatic disease OR 5.1. G132E in Japan: OR 6.08 (3.39–11.59). No absolute risk for either.'
          }
        ],
        sources: [ 'hoxb13Karlsson', 'hoxb13MacInnis', 'hoxb13Nyberg', 'hoxb13Pdq', 'hoxb13ForceRisk' ]
      }
    ]
  },
  plans: {
    men: {
      disposition: 'Run yearly PSA from age 40 years here; refer abnormal results to urology.',
      summary: 'Decide on screening with the patient after discussing benefits and harms.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Other variants follow the same plan with less certain risk.',
          actions: [
            [
              'p.Gly84Glu (c.251G>A, G84E)',
              'The founder variant behind nearly all estimates; the table applies.',
              [ 'hoxb13Karlsson', 'hoxb13Nyberg' ]
            ],
            [
              'p.Ter285Lys (X285K), West African ancestry',
              'Same plan. Prostate cancer odds are about 2.4-fold, with links to higher-grade and advanced disease.',
              [ 'hoxb13Pdq' ]
            ],
            [
              'Other pathogenic or likely pathogenic variant',
              'Same NCCN screening; present the risk as uncertain.',
              [ 'hoxb13Ambry', 'hoxb13BcCancer' ]
            ]
          ]
        },
        {
          title: 'Start PSA screening at 40',
          decision: 'If he chooses screening, track the PSA trend.',
          actions: [
            [
              'Age 40 years onward',
              'Consider PSA every 12 months (NCCN v2.2026); many experts add a digital rectal examination.',
              [ 'hoxb13Ambry', 'hoxb13Force' ]
            ],
            [
              'Prostate cancer in close relatives, especially young',
              'His risk is likely toward the higher end; keep to yearly testing. BC Cancer starts at 40–45 years or 5–10 years before the youngest family diagnosis, whichever is earlier.',
              [ 'hoxb13Nyberg', 'hoxb13BcCancer' ]
            ],
            [
              'PSA 3 ng/mL or lower, normal examination',
              'Continue. NCCN early detection repeats PSA every 1–2 years in high-risk men in this range; NCCN genetics favors yearly testing for HOXB13 carriers.',
              [ 'hoxb13NccnEd', 'hoxb13Ambry', 'hoxb13Pdq' ]
            ],
            [
              'Age 75 years',
              'Decide whether to continue, space out, or stop. Stopping is allowed at 75 years or older with PSA below 4 ng/mL and a normal examination, or with life expectancy under 10 years.',
              [ 'hoxb13Force', 'hoxb13NccnEd' ]
            ]
          ]
        },
        {
          title: 'Refer abnormal results to urology',
          decision: 'Urology decides on repeat testing, MRI, biomarkers, and biopsy.',
          actions: [
            [
              'PSA above 3 ng/mL, clearly rising PSA, or suspicious examination',
              'Refer to urology. A PSA of 4–10 ng/mL is repeated before workup; a raised PSA with an abnormal examination indicates biopsy.',
              [ 'hoxb13NccnEd' ]
            ],
            [
              'Prostate cancer diagnosed',
              'Share the result with the treating team and name the variant. G84E is not clearly linked to aggressive disease; X285K has been associated with higher grade, advanced stage, and metastatic disease.',
              [ 'hoxb13Darst', 'hoxb13Pdq' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Brothers, sons, and other male relatives',
              'Offer familial variant testing with genetic counseling; male carriers follow this plan from age 40 years.',
              [ 'hoxb13BcCancer', 'hoxb13Ambry' ]
            ],
            [
              'Sisters and daughters',
              'Offer testing; women have no established personal risk but can pass the variant to sons.',
              [ 'hoxb13BcCancer' ]
            ]
          ]
        }
      ]
    },
    women: {
      disposition: 'Keep standard screening here; coordinate testing of male relatives.',
      summary: 'The result matters for her sons and male relatives.',
      steps: [
        {
          title: 'Keep population screening',
          decision: 'Add no screening for HOXB13.',
          actions: [
            [
              'Adults',
              'Follow population breast, cervical, colorectal, and lung screening, adjusted for family history.',
              [ 'hoxb13Force', 'hoxb13BcCancer' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Sons, brothers, father, and other male relatives',
              'Offer familial variant testing with genetic counseling; male carriers should discuss yearly PSA from age 40 years.',
              [ 'hoxb13BcCancer', 'hoxb13Ambry' ]
            ],
            [
              'Daughters and sisters',
              'Offer testing on request; a positive result matters for her sons.',
              [ 'hoxb13BcCancer' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No gene-specific screening for breast, colorectal, or other cancers; a meta-analysis found no breast or colorectal association.',
    sources: [ 'hoxb13Force', 'hoxb13ForceRisk', 'hoxb13Pdq' ]
  },
  otherGuidance: null,
  closingNote: 'After a prostate cancer diagnosis, coordinate follow-up with the treating urologist or oncologist.',
  details: [
    {
      title: 'Age at onset and aggressiveness',
      text: 'G84E concentrates in early-onset and familial prostate cancer. There is no clear association with Gleason score, stage, or survival; a 2023 study of 17,546 men found HOXB13 variants in 1.6% of aggressive and 2.1% of nonaggressive cases (OR 0.87, 95% CI 0.69–1.10).',
      sources: [ 'hoxb13Karlsson', 'hoxb13Pdq', 'hoxb13Darst' ]
    },
    {
      title: 'Frequency and ancestry',
      text: 'G84E is in 1.3% of Swedish population controls and about 1 in 360 UK men, most common in Nordic populations. X285K occurs in men of West African ancestry; G132E has been reported in Japan.',
      sources: [ 'hoxb13Karlsson', 'hoxb13Nyberg', 'hoxb13Pdq' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Two G84E copies are rare, with no separate risk estimate or guidance; the UK model assumed each copy adds risk, which is unmeasured. Use this plan as the minimum and refer to clinical genetics.',
    sources: [ 'hoxb13Nyberg', 'hoxb13Ambry' ]
  },
  notes: [
    'The screening schedule follows NCCN Genetic/Familial High-Risk Assessment: Breast, Ovarian, Pancreatic, and Prostate v2.2026, read secondhand through the Ambry clinician resource (accessed October 2025) and FORCE (updated September 2026), because nccn.org requires a login. An earlier NCCN Prostate Cancer Early Detection version (v2.2023, through NCI PDQ) framed the age-40 start as a shared decision with yearly rather than every-other-year testing. PSA ranges and stopping rules come from the February 2026 NCCN early detection guideline as tabulated by Guideline Central.',
    'International guidance differs: BC Cancer (May 2026) suggests yearly DRE and/or PSA from age 40–45 years, or 5–10 years before the youngest family diagnosis, and notes that the Canadian Urological Association favors individualized shared decision-making.',
    'Read secondhand or in part: Karlsson 2014 as an abstract, and the Shang 2013 meta-analysis and the X285K and G132E studies only through NCI PDQ. MacInnis 2013, Nyberg 2019, and Darst 2023 were read in full text. ClinGen gene-disease validity for HOXB13 was not checked here.',
    'Figures are cumulative from birth, not remaining risk at the patient’s current age, and nearly all describe G84E in men of European ancestry. This page assumes a pathogenic or likely pathogenic variant; a variant of uncertain significance does not establish risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'hoxb13Ambry', 'hoxb13Force', 'hoxb13Pdq', 'hoxb13NccnEd', 'hoxb13BcCancer', 'acmg' ],
  sources: {
    hoxb13Karlsson: {
      title: 'A population-based assessment of germline HOXB13 G84E mutation and prostate cancer risk',
      label: 'Karlsson et al. · Eur Urol 2014',
      url: 'https://doi.org/10.1016/j.eururo.2012.07.027',
      type: 'Population-based case-control study',
      note: 'Abstract read. Swedish CAPS and Stockholm-1 (5,003 cases, 4,693 controls). G84E in 1.3% of controls; OR 3.5 (2.4–5.2) and 3.4 (2.2–5.4); young-onset OR 8.6; hereditary OR 6.6; risk to age 80 years 33% (23–46%) against 12% in noncarriers, 48% with a high polygenic score.'
    },
    hoxb13MacInnis: {
      title: 'Population-based estimate of prostate cancer risk for carriers of the HOXB13 missense mutation G84E',
      label: 'MacInnis et al. · PLoS One 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3574137/',
      type: 'Population-based family study',
      note: 'Full text read. Australian probands diagnosed mostly before age 60 years; penetrance by age 80 years 46% (19–75%) for the 1920 birth cohort to 60% (30–85%) for 1950; hazard ratio 16.4 (2.5–107.2) with wide intervals from 19 carrier probands.'
    },
    hoxb13Nyberg: {
      title: 'Homeobox B13 G84E mutation and prostate cancer risk',
      label: 'Nyberg et al. · Eur Urol 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6470122/',
      type: 'Meta-analysis and kin-cohort study',
      note: 'Full text read. Pooled case-control RR 3.43 (2.78–4.23); kin-cohort RR 3.86 (2.16–6.88), by birth cohort 3.09 and 5.96; absolute risk by age 80 and 85 years by family history (Table 3); UK carrier frequency about 1 in 360; per-allele model.'
    },
    hoxb13Darst: {
      title: 'Germline sequencing analysis to inform clinical gene panel testing for aggressive prostate cancer',
      label: 'Darst et al. · JAMA Oncol 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10881219/',
      type: 'Case-only exome sequencing study',
      note: 'Full text read for HOXB13. Among 9,185 aggressive and 8,361 nonaggressive cases, HOXB13 aggressive vs nonaggressive OR 0.87 (0.69–1.10); metastatic OR 0.81 (0.53–1.22).'
    },
    hoxb13Pdq: {
      title: 'Genetics of Prostate Cancer (PDQ): Health Professional Version',
      label: 'NCI PDQ · Prostate cancer genetics 2025',
      url: 'https://www.cancer.gov/types/prostate/hp/prostate-genetics-pdq',
      type: 'Clinical reference',
      note: 'Updated May 9, 2025. HOXB13 section: meta-analysis OR 4.07 (3.05–5.45, Shang 2013), X285K OR 2.4 (1.5–3.9) with aggressive features, G132E OR 6.08, no clear association with aggressive disease, no breast or colorectal association. Table 7 cites NCCN Early Detection v2.2023: consider shared decision at age 40 years and annual screening.'
    },
    hoxb13Ambry: {
      title: 'Clinician Management Resource for HOXB13',
      label: 'Ambry Genetics · NCCN v2.2026 summary',
      url: 'https://www.ambrygen.com/file/material/view/2685/CMR_UYR_HOXB13_1125_final.pdf',
      type: 'Laboratory summary of US guideline',
      note: 'Reproduces NCCN Genetic/Familial High-Risk Assessment v2.2026 (accessed October 14, 2025): consider PSA screening from age 40 years every 12 months. 50% inheritance to each child; relatives can be tested for the familial variant.'
    },
    hoxb13Force: {
      title: 'Cancer risk management for people with a HOXB13 mutation',
      label: 'FORCE · HOXB13 management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/HOXB13/risk-management',
      type: 'Patient advocacy summary of NCCN',
      note: 'Updated September 23, 2026. Annual PSA beginning by age 40 years; DRE often added; review at age 75 years; MRI only in research; no added screening for other cancers. NCCN version not named.'
    },
    hoxb13ForceRisk: {
      title: 'Cancer risk for people with a HOXB13 mutation',
      label: 'FORCE · HOXB13 cancer risk',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/HOXB13/cancer-risk',
      type: 'Patient advocacy summary',
      note: 'Updated September 23, 2026. Prostate risk 33–60% by age 80 years against 12.8% lifetime; younger age at diagnosis; insufficient evidence for other cancers.'
    },
    hoxb13NccnEd: {
      title: 'Comparing current early detection of prostate cancer guidelines',
      label: 'Guideline Central · NCCN and EAU side by side 2026',
      url: 'https://www.guidelinecentral.com/insights/jun-2026-earlydetectionprostatecancer-guideline-sidebyside/',
      type: 'Secondary summary of US guideline',
      note: 'NCCN Prostate Cancer Early Detection (February 2026): start at 40 years in high-risk men including germline carriers; PSA 3 ng/mL or lower with normal DRE repeated every 1–2 years; PSA 4–10 ng/mL repeated before workup; elevated PSA with abnormal DRE warrants biopsy; may stop at 75 years with PSA below 4 ng/mL and normal DRE.'
    },
    hoxb13BcCancer: {
      title: 'HOXB13 cancer risk and management',
      label: 'BC Cancer Hereditary Cancer Program · 2026',
      url: 'https://www.bccancer.bc.ca/coping-and-support-site/Documents/Hereditary%20Cancer%20Program/HOXB13.pdf',
      type: 'Canadian provincial program guidance',
      note: 'Version May 26, 2026. No known increased cancer risk in women; G84E 33% (23–46%) to age 80 years; consider annual DRE and/or PSA from 40–45 years or 5–10 years before the youngest family diagnosis; 50% inheritance; testing generally from age 19 years in BC.'
    }
  }
};
