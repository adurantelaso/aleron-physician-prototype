// PALB2 record in the reference format. NCCN content is taken secondhand from FORCE (NCCN v1.2027). No GeneReviews
// PALB2 chapter was used; NCBI Bookshelf and PMC showed bot checks on October 22, 2026.
export default {
  symbol: 'PALB2',
  meta: {
    full: 'Partner and localizer of BRCA2',
    sub: 'Hereditary breast cancer',
    tags: 'PALB2 FANCN breast ovarian pancreatic male breast prostate Fanconi anemia hereditary breast and ovarian cancer'
  },
  genotype: 'Heterozygous',
  summary: 'A PALB2 variant confers high breast cancer risk in women, at the lower end of BRCA2, and raises ovarian, pancreatic, and male breast cancer risk. Management follows BRCA, with later ovarian surgery.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '53% (family study); about 32% to age 85 years in a US population study', odds: '3.83' },
        men: { risk: '1%', odds: '6.6' }
      },
      { id: 'ovarian', name: 'Ovarian cancer', women: { risk: '5%', odds: '2.60' }, men: null },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: '2.2%', odds: '2.33 ‡' },
        men: { risk: '2.8%', odds: '2.33 ‡' }
      },
      {
        id: 'prostate',
        name: 'Prostate cancer',
        women: null,
        men: { risk: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'Risks from truncating variants. Female breast risk: 53% comes from 524 families ascertained through cancer; about 32% comes from the population-based CARRIERS study (US non-Hispanic White women). A carrier found on a screening panel without a family history may be nearer the lower figure; an individualized estimate (for example CanRisk/BOADICEA) should guide mastectomy discussions. ‡ Sexes pooled; not significant after multiple-testing correction; gnomAD reference controls. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Age-80 risks come from 524 families in 21 countries, truncating variants only. Risk rises steeply with family history. Absolute risks and ORs come from different studies; an OR is not a lifetime probability. Population figures are eviQ (AIHW), not matched non-carriers.'
    ],
    sections: [
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '53% by age 80 years (95% CI 44–63%); 52% (95% CI 42–62%) when the mother was unaffected at 50 years and the maternal grandmother at 70 years; 76% (95% CI 69–83%) with two affected first-degree relatives. RR 7.18 (95% CI 5.82–8.85), falling from 13.10 at age 25 years to 4.69 at age 75 years. Population: 11.3% by age 80 years. OR 3.83 (95% CI 2.68–5.63), US population-based, adjusted; ER-negative 9.22 (95% CI 5.63–15.25), ER-positive 3.13 (95% CI 2.02–4.96). BCAC truncating OR 5.02 (95% CI 3.73–6.76). Lifetime 32–53% (NCCN); about 32% by age 85 years (CARRIERS).'
          },
          {
            label: 'Men',
            text: '1% by age 80 years (95% CI 0.2–5%); 0.9% (95% CI 0.2–4.9%) for men born 1950–1959. RR 7.34 (95% CI 1.28–42.18). Population: 0.12% by age 80 years. OR 6.6 (95% CI 1.7–21.1), 3 carriers among 421 White men with breast cancer against ExAC non-Finnish European controls, so the estimate is uncertain.'
          }
        ],
        sources: [ 'palb2Yang', 'palb2Carriers', 'palb2Bcac', 'palb2Eviq', 'palb2ForceRisk', 'palb2MaleBreast' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: '5% by age 80 years (95% CI 2–10%); 16% (95% CI 8–28%) when mother and sister both had ovarian cancer at age 50 years. RR 2.91 (95% CI 1.40–6.04). Population: 0.81% by age 80 years. OR 2.60 (95% CI 1.45–4.64) invasive epithelial, 3.01 (95% CI 1.59–5.68) high-grade serous; meta-analysis, European ancestry. No known endometrial risk.'
          }
        ],
        sources: [ 'palb2Yang', 'palb2Eviq', 'palb2Ovarian', 'palb2Force' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: '2.2% by age 80 years (95% CI 1.2–4.2%), born 1950–1959; 2–3% overall. Population: 1.2% by age 80 years, both sexes. RR 2.37 (95% CI 1.24–4.50; sexes pooled). OR 2.33 (95% CI 1.23–4.01; sexes pooled), US case-control, 2,999 patients against gnomAD controls; not significant after Bonferroni correction (adjusted P = .09).'
          },
          {
            label: 'Men',
            text: '2.8% by age 80 years (95% CI 1.5–5.3%), born 1950–1959. Population: 1.2% by age 80 years, both sexes. RR 2.37 (95% CI 1.24–4.50; sexes pooled). OR 2.33 (95% CI 1.23–4.01; sexes pooled), US case-control, 2,999 patients against gnomAD controls; not significant after Bonferroni correction (adjusted P = .09).'
          }
        ],
        sources: [ 'palb2Yang', 'palb2Eviq', 'palb2Pancreas' ]
      },
      {
        title: 'Prostate cancer',
        rows: [
          {
            label: 'Men',
            text: 'Not established. RR 0.42 (95% CI 0.21–0.84), possibly from under-reporting in families. NCCN: growing evidence of increased risk; eviQ: increased but not well quantified. Population: 18.2% by age 80 years.'
          }
        ],
        sources: [ 'palb2Yang', 'palb2ForceRisk', 'palb2Eviq' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate breast imaging here; refer for preventive surgery and pancreatic decisions.',
      summary: 'Track the breast schedule; refer on triggers.',
      steps: [
        {
          title: 'Schedule breast surveillance',
          decision: 'Start earlier when a relative was diagnosed young.',
          actions: [
            [
              'Age 25 years onward',
              'Breast awareness and clinical breast examination every 6–12 months.',
              [ 'palb2Force' ]
            ],
            [
              'Age 30 years onward',
              'Annual breast MRI and mammography. eviQ: MRI alone before 40 years, MRI plus mammography at 40–60 years.',
              [ 'palb2Force', 'palb2Eviq', 'palb2Acmg' ]
            ],
            [
              'Pregnancy',
              'No MRI or mammography (eviQ); use ultrasound and clinical examination.',
              [ 'palb2Eviq' ]
            ],
            [ 'Age 75 years', 'Discuss whether to continue, change, or stop screening.', [ 'palb2Force' ] ]
          ]
        },
        {
          title: 'Arrange the prevention consultations',
          decision: 'If a plan exists, confirm its timing instead of re-referring.',
          actions: [
            [
              'High-risk breast clinic or breast surgeon',
              'Discuss risk-reducing mastectomy by personalized risk. If none is planned within 3 years, discuss tamoxifen before menopause; raloxifene, an aromatase inhibitor, or tamoxifen after.',
              [ 'palb2Acmg', 'palb2Eviq', 'palb2Force', 'brcaRisk' ]
            ],
            [
              'Gynecologic oncology, age 45–50 years',
              'Discuss risk-reducing salpingo-oophorectomy: NCCN at 45–50 years; eviQ after 50 years, earlier if a relative had ovarian or fallopian tube cancer before 55 years; ACMG rarely before 50 years. No CA-125 or transvaginal ultrasound screening. Oral contraceptives lower ovarian cancer risk. Salpingectomy with delayed oophorectomy is an option under study; discuss with gynecologic oncology. PALB2 is not known to raise endometrial cancer risk, so hysterectomy is not indicated for the variant; it is optional at RRSO for other reasons.',
              [ 'palb2Force', 'palb2Eviq', 'palb2Acmg' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Breast symptom or abnormal imaging',
              'Arrange diagnostic breast assessment.',
              [ 'breastDiagnosis' ]
            ],
            [
              'Persistent pelvic or abdominal pain, bloating, early fullness, or urinary change',
              'Evaluate promptly; ovarian screening is ineffective.',
              [ 'palb2Force' ]
            ],
            [
              'Pancreatic cancer in a first- or second-degree relative',
              'From age 50 years, or earlier per the youngest affected relative, discuss surveillance and refer to a high-risk pancreatic program; if surveillance is chosen, the program arranges annual MRCP and/or endoscopic ultrasound, ideally in a trial. NCCN (as summarized by FORCE) and eviQ do not recommend surveillance without an affected relative. Advise against smoking, obesity, and excess alcohol.',
              [ 'palb2Force', 'palb2Eviq', 'palb2Acmg' ]
            ],
            [
              'Stomach cancer risk',
              'Discuss H. pylori testing and treatment (possible interaction). No stomach screening.',
              [ 'palb2Force', 'palb2ForceRisk' ]
            ],
            [
              'Cancer genetics',
              'Confirm the exact variant (risks are from truncating variants; a pathogenic missense variant has less certain risk). Test adult relatives; each child has a 50% chance of inheriting it. If both partners carry PALB2 variants, each child has a 25% risk of Fanconi anemia; offer partner testing before pregnancy.',
              [ 'palb2Eviq', 'palb2Fancn', 'fa' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate breast examination and prostate screening here; refer abnormal findings.',
      summary: 'Agree the breast and PSA plan and track results.',
      steps: [
        {
          title: 'Agree the screening plan',
          decision: 'Start mammography earlier per the youngest male breast cancer in the family.',
          actions: [
            [
              'Any age',
              'Breast awareness; assess a lump or nipple change promptly.',
              [ 'palb2Force', 'palb2Eviq' ]
            ],
            [ 'Age 35 years onward', 'Annual clinical breast examination.', [ 'palb2Force' ] ],
            [ 'Age 50 years', 'Discuss annual mammography.', [ 'palb2Force' ] ],
            [
              'Age 40 years onward',
              'Discuss prostate screening; if chosen, annual PSA. eviQ finds no evidence for surveillance but would consider annual PSA from 50 years. The PALB2 prostate association is unsettled.',
              [ 'palb2Force', 'palb2Eviq' ]
            ]
          ]
        },
        {
          title: 'Decide on pancreatic surveillance',
          decision: 'Check the family history first.',
          actions: [
            [
              'Pancreatic cancer in a first- or second-degree relative',
              'From age 50 years, or earlier per the youngest affected relative, discuss surveillance and refer to a high-risk pancreatic program; if surveillance is chosen, the program arranges annual MRCP and/or endoscopic ultrasound, ideally in a trial. NCCN (as summarized by FORCE) and eviQ do not recommend surveillance without an affected relative. Advise against smoking, obesity, and excess alcohol.',
              [ 'palb2Force', 'palb2Eviq', 'palb2Acmg' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [ 'Breast or chest finding', 'Refer for diagnostic breast assessment.', [ 'breastDiagnosis' ] ],
            [
              'Stomach cancer risk',
              'Discuss H. pylori testing and treatment (possible interaction). No stomach screening.',
              [ 'palb2Force', 'palb2ForceRisk' ]
            ],
            [
              'Cancer genetics',
              'Confirm the exact variant (risks are from truncating variants; a pathogenic missense variant has less certain risk). Test adult relatives; each child has a 50% chance of inheriting it. If both partners carry PALB2 variants, each child has a 25% risk of Fanconi anemia; offer partner testing before pregnancy.',
              [ 'palb2Eviq', 'palb2Fancn', 'fa' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Colorectal, cervical, lung, and other cancers have no PALB2-specific screening; use population guidance and family history.',
    sources: [ 'palb2Force', 'palb2Yang' ]
  },
  otherGuidance: null,
  closingNote: 'After cancer, coordinate with oncology; second breast cancer risk is 5–8% within 10 years.',
  details: [
    {
      title: 'Severity',
      text: 'PALB2 breast cancers are more often ER-negative. Prognosis depends on cancer type, stage, and treatment. No effective ovarian screening exists, so ovarian prevention rests on surgery.',
      sources: [ 'palb2Carriers', 'cancerPrognosis', 'palb2Force' ]
    },
    {
      title: 'Association evidence',
      text: 'Breast, ovarian, and pancreatic associations are established; ACMG calls ovarian risk likely increased. The pancreatic OR did not survive multiple-testing correction, but the family-based RR supports it. No colorectal increase (RR 0.97).',
      sources: [ 'palb2Pancreas', 'palb2Yang', 'palb2Acmg' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Treat as for BRCA1/2, including trials. Olaparib and talazoparib are FDA-approved for PALB2 metastatic castration-resistant prostate cancer; other PARP inhibitor approvals are BRCA-only, though experts suggest similar use. After breast cancer, some carriers choose bilateral mastectomy.',
      sources: [ 'palb2Acmg', 'palb2ForceTreatment' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Biallelic PALB2 variants cause Fanconi anemia complementation group N (FANCN), with very high early-childhood cancer risk, as with biallelic BRCA2. Confirm with clinical genetics and refer to a pediatric Fanconi anemia team. The heterozygous plan does not apply.',
    sources: [ 'palb2Fancn', 'fa', 'palb2Eviq' ]
  },
  notes: [
    'US screening follows NCCN Genetic/Familial High-Risk Assessment: Breast, Ovarian, Pancreatic, and Prostate v1.2027 as summarized secondhand by FORCE (updated September 25, 2026); the primary NCCN document was not accessed. The ACMG PALB2 practice resource (2021) was read as an abstract only. eviQ 1609 v10 (reviewed November 5, 2025) was read directly.',
    'International guidance differs. eviQ starts MRI at 30 years without mammography before 40 years, advises considering RRSO after 50 years rather than at 45–50 years, restricts pancreatic surveillance to carriers with an affected relative and preferably a trial, and finds no evidence for prostate surveillance. These are not combined into the US plan.',
    'Pancreatic sex-specific risks are for people born 1950–1959; other birth cohorts differ. Population comparisons come from eviQ (AIHW), not confirmed non-carrier controls.',
    'Guidance assumes a confirmed disease-causing variant; Yang et al. included only truncating variants, so risks for a rare pathogenic missense variant are less certain. A variant of uncertain significance does not receive these risks or this plan. Figures are cumulative risk estimates, not remaining risk at the patient’s current age. An unestablished lifetime risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'palb2Force', 'palb2Eviq', 'palb2Acmg', 'palb2Yang', 'acmg' ],
  sources: {
    palb2Yang: {
      title: 'Cancer risks associated with germline PALB2 pathogenic variants: an international study of 524 families',
      label: 'Yang et al. · J Clin Oncol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7049229/',
      type: 'Family-based penetrance study',
      note: 'Risks to age 80 years: female breast 53% (44–63%), ovarian 5% (2–10%), pancreatic 2.2% women and 2.8% men (1950–1959 cohort), male breast 1% (0.2–5%); RRs 7.18, 2.91, 2.37, 7.34; prostate RR 0.42; colorectal 0.97.'
    },
    palb2Carriers: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8127622/',
      type: 'Population-based case-control study',
      note: 'CARRIERS: PALB2 female breast OR 3.83 (95% CI 2.68–5.63), 148 of 32,247 cases and 38 of 32,544 controls; ER-positive 3.13, ER-negative 9.22; lifetime risk about 32% by age 85 years.'
    },
    palb2Bcac: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Dorling et al. · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'BCAC case-control study',
      note: 'PALB2 truncating-variant breast OR 5.02 (3.73–6.76); higher OR for ER-negative disease.'
    },
    palb2Ovarian: {
      title: 'Population-based targeted sequencing of 54 candidate genes identifies PALB2 as a susceptibility gene for high-grade serous ovarian cancer',
      label: 'Song et al. · J Med Genet 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8086250/',
      type: 'Case-control meta-analysis',
      note: 'Combined data: PALB2 OR 2.60 (1.45–4.64) for invasive epithelial ovarian cancer and 3.01 (1.59–5.68) for high-grade serous cancer.'
    },
    palb2Pancreas: {
      title: 'Association between inherited germline mutations and pancreatic cancer',
      label: 'Hu et al. · JAMA 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6092184/',
      type: 'Case-control study',
      note: 'PALB2 pancreatic OR 2.33 (1.23–4.01); 12 of 2,999 cases; not significant after Bonferroni correction; gnomAD reference controls.'
    },
    palb2MaleBreast: {
      title: 'Male breast cancer in a multi-gene panel testing cohort: insights and unexpected results',
      label: 'Pritzlaff et al. · Breast Cancer Res Treat 2017',
      url: 'https://doi.org/10.1007/s10549-016-4085-4',
      type: 'Clinical testing cohort',
      note: 'Full text (PMC5241330): 715 men with breast cancer; PALB2 OR 6.6 (95% CI 1.7–21.1, p = 0.013) in 421 Caucasian cases against 26,911 ExAC non-Finnish European controls excluding TCGA; authors call the estimate uncertain due to small numbers.'
    },
    palb2Acmg: {
      title: 'Management of individuals with germline variants in PALB2: a clinical practice resource of the American College of Medical Genetics and Genomics (ACMG)',
      label: 'Tischkowitz et al. · ACMG PALB2 2021',
      url: 'https://doi.org/10.1038/s41436-021-01151-8',
      type: 'Clinical practice resource',
      note: 'Abstract read: breast surveillance as for BRCA1/2; mastectomy guided by personalized risk; pancreatic surveillance ideally in a trial; RRSO rarely before 50 years; treat like BRCA1/2 carriers.'
    },
    palb2Force: {
      title: 'PALB2: screening and prevention',
      label: 'FORCE · PALB2 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/palb2/risk-management',
      type: 'Advocacy summary of NCCN v1.2027 · updated September 25, 2026',
      note: 'Secondhand NCCN: clinical breast exam from 25 years; annual MRI and mammogram from 30 years; RRSO discussion at 45–50 years; male clinical breast exam from 35 years and mammogram discussion from 50 years; PSA discussion from 40 years; pancreatic surveillance from 50 years with an affected first- or second-degree relative; H. pylori discussion.'
    },
    palb2ForceRisk: {
      title: 'PALB2: cancer risk',
      label: 'FORCE · PALB2 cancer risk',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/palb2/cancer-risk',
      type: 'Advocacy summary of NCCN v1.2027 · updated September 24, 2026',
      note: 'Lifetime risks: female breast 32–53%, male breast 0.9%, ovarian 3–5%, pancreatic 2–5%; prostate possibly increased; possible gastric risk with H. pylori; second breast cancer 5–8% in 10 years.'
    },
    palb2ForceTreatment: {
      title: 'PALB2: cancer treatment',
      label: 'FORCE · PALB2 treatment',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/palb2/cancer-treatment',
      type: 'Advocacy summary · updated September 25, 2026',
      note: 'PARP inhibitor approvals for PALB2 in metastatic castration-resistant prostate cancer; BRCA-only approvals elsewhere; surgical choices after breast cancer.'
    },
    palb2Eviq: {
      title: 'PALB2: risk management',
      label: 'eviQ 1609 v10 · PALB2 management',
      url: 'https://www.eviq.org.au/cancer-genetics/adult/risk-management/1609-palb2-risk-management',
      type: 'Australian clinical guideline · updated February 23, 2026',
      note: 'Risks to age 80 years against AIHW population figures; MRI from 30 years, MRI plus mammography at 40–60 years; RRSO considered after 50 years; pancreatic surveillance from 50 years with an affected relative; PSA from 50 years could be considered; biallelic variants cause Fanconi anaemia and are excluded.'
    },
    palb2Fancn: {
      title: 'Biallelic mutations in PALB2 cause Fanconi anemia subtype FA-N and predispose to childhood cancer',
      label: 'Reid et al. · Nat Genet 2007',
      url: 'https://doi.org/10.1038/ng1947',
      type: 'Case series',
      note: 'Abstract read: PALB2 mutations in seven families with Fanconi anemia and early childhood cancer; defines FA-N.'
    }
  }
};
