// BRIP1 record in the reference format. Shared keys cited here and defined in data.js: breastDiagnosis, cancerPrognosis, fa, acmg.
export default {
  symbol: 'BRIP1',
  meta: {
    full: 'BRCA1 interacting DNA helicase 1',
    sub: 'Moderate-risk ovarian cancer',
    tags: 'ovarian fallopian tube peritoneal cancer risk-reducing salpingo-oophorectomy Fanconi anemia FANCJ breast refuted'
  },
  genotype: 'Heterozygous',
  summary: 'A BRIP1 variant raises ovarian, fallopian tube, and peritoneal cancer risk, mostly after age 50 years. It does not raise breast cancer risk.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'ovarian',
        name: 'Ovarian / fallopian tube / peritoneal cancer',
        women: { risk: '5.8%', odds: '4.94' },
        men: null
      },
      {
        id: 'breast',
        name: 'Breast cancer (association refuted)',
        women: { risk: 'Not increased', odds: '1.11' },
        men: { risk: 'Not established', odds: 'Not established' }
      }
    ],
    note: 'Truncating variants. The OR (pooled cases against gnomAD controls) and the age-80 risk (Ramus segregation analysis in families) come from different studies and are not derived from each other. The breast OR of 1.11 is a null result.'
  },
  riskDetails: {
    notes: [
      'Risk may vary by variant type, and the ovarian estimate may understate risk because the comparison group included unaffected high-risk women from an ovarian screening trial.'
    ],
    sections: [
      {
        title: 'Ovarian / fallopian tube / peritoneal cancer',
        rows: [
          {
            label: 'Women',
            text: '5.8% by age 80 years (95% CI 3.6–9.1%), segregation analysis; about 1.0% by age 50 years (average CanRisk). Population: 0.81% by age 80 years. Other lifetime estimates: 5–15% against about 1.1% (NCCN); 7–10% (single-centre estimate cited by ACMG). In UK CanRisk modelling of carriers not selected for an ovarian family history, the average risk was about 6% to age 80 years and 47% of carriers fell below 5%; a mother with ovarian cancer raised the average to about 11%. OR 4.94 (95% CI 4.07–6.00), 200 of 22,494 cases against 209 of 115,375 gnomAD controls; ethnicity-adjusted 4.32 (95% CI 3.48–5.37). Segregation relative risk 3.41 (95% CI 2.12–5.54), which underlies the 5.8%. Case-control relative risks of 11.22 (95% CI 3.22–34.10) for invasive epithelial and 14.09 (95% CI 4.04–45.02) for high-grade serous disease have wide CIs and are not used for the absolute risk. Mean age at diagnosis 63.8 years versus 58 years in non-carriers; less common under 60 years (case-case OR 0.39, 95% CI 0.21–0.69).'
          }
        ],
        sources: [
          'brip1Ramus',
          'brip1Eviq',
          'brip1Acmg',
          'brip1Uk',
          'brip1ForceRisk',
          'brip1Suszynska',
          'brip1Lilyquist'
        ]
      },
      {
        title: 'Breast cancer (association refuted)',
        rows: [
          {
            label: 'Women',
            text: 'ClinGen: Refuted (December 21, 2023). BCAC, population-based: truncating OR 1.11 (95% CI 0.80–1.53), P = 0.54, 86 case and 75 control carriers; rare missense OR 0.95 (95% CI 0.86–1.04). No clinically relevant increase.'
          },
          { label: 'Men', text: 'Not established; evidence insufficient for cancers other than ovarian.' }
        ],
        sources: [ 'brip1ClinGen', 'brip1Bcac', 'brip1Eviq', 'brip1Acmg', 'brip1Uk' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Track the ovarian prevention timeline here; refer for risk-reducing surgery.',
      summary: 'Discuss removal of the tubes and ovaries around ages 45–50 years after an individualized ovarian risk assessment.',
      steps: [
        {
          title: 'Match screening to real risk',
          decision: 'BRIP1 does not change breast screening.',
          actions: [
            [
              'Breast',
              'Screen by personal and family history. No breast MRI or risk-reducing breast surgery for BRIP1 alone.',
              [ 'brip1Acmg', 'brip1Uk', 'brip1Eviq' ]
            ],
            [
              'Ovary',
              'Teach symptoms: persistent pelvic or abdominal pain, bloating, early fullness, or urinary change. Do not screen with CA-125 or transvaginal ultrasound; neither improves survival.',
              [ 'brip1Eviq', 'brip1Acmg', 'brip1Force' ]
            ]
          ]
        },
        {
          title: 'Plan risk-reducing salpingo-oophorectomy',
          decision: 'Refer before the planned age; if a plan exists, confirm its date.',
          actions: [
            [
              'Before referral',
              'Estimate lifetime ovarian risk with CanRisk, using family history, parity, oral contraceptive use, and other factors. Without an ovarian family history the risk may fall below 5%. Timing is a shared decision: 45–50 years per NCCN and eviQ; around 50 years per ACMG and the UK consensus, which considers surgery for carriers at 5% or more.',
              [ 'brip1Uk', 'brip1Acmg', 'brip1Force', 'brip1Eviq' ]
            ],
            [
              'Gynecologic oncology, ages 45–50 years',
              'Discuss surgery at 45–50 years, or earlier, guided by the youngest ovarian cancer diagnosis in the family. Request peritoneal washings and SEE-FIM pathology. Salpingectomy with delayed oophorectomy belongs in a trial.',
              [ 'brip1Force', 'brip1Eviq', 'brip1Acmg' ]
            ],
            [
              'Premenopausal surgery',
              'Plan menopausal hormone therapy beforehand; add a progestogen if the uterus remains. Concurrent hysterectomy is optional; endometrial risk is not known to be raised.',
              [ 'brip1Eviq', 'brip1Force' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [
              'Persistent pelvic or abdominal symptoms',
              'Evaluate promptly and refer to gynecology.',
              [ 'brip1Force', 'brip1Acmg' ]
            ],
            [
              'Breast symptom or abnormal imaging',
              'Arrange diagnostic breast assessment.',
              [ 'breastDiagnosis' ]
            ],
            [
              'Cancer genetics',
              'Confirm the variant and offer predictive testing to adult relatives; female carriers need the ovarian plan. Each child has a 50% chance of inheriting it; childhood testing is not routine. Biallelic variants cause Fanconi anemia (FANCJ): partner testing may be offered before or during pregnancy (carrier frequency about 1 in 500), and discuss preimplantation or prenatal testing if both carry a variant.',
              [ 'brip1Acmg', 'brip1ClinGen', 'fa' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Keep population screening current here; refer family and reproductive testing.',
      summary: 'No established risk for men; the result matters for female relatives and family planning.',
      steps: [
        {
          title: 'Keep population screening current',
          decision: 'BRIP1 alone does not change the schedule.',
          actions: [
            [
              'Adult men',
              'Population prostate, colorectal, and lung screening, adjusted for family history.',
              [ 'brip1Force', 'brip1Acmg' ]
            ]
          ]
        },
        {
          title: 'Arrange family and reproductive testing',
          decision: 'Partner testing matters only when a pregnancy is planned or under way.',
          actions: [
            [
              'Cancer genetics',
              'Confirm the variant and offer predictive testing to adult relatives; female carriers need the ovarian plan. Each child has a 50% chance of inheriting it; childhood testing is not routine. Biallelic variants cause Fanconi anemia (FANCJ): partner testing may be offered before or during pregnancy (carrier frequency about 1 in 500), and discuss preimplantation or prenatal testing if both carry a variant.',
              [ 'brip1Acmg', 'brip1ClinGen', 'fa' ]
            ]
          ]
        },
        {
          title: 'Assess new findings',
          decision: 'Act on the finding, not the variant alone.',
          actions: [
            [ 'Breast or nipple change', 'Arrange diagnostic assessment.', [ 'breastDiagnosis', 'brip1Acmg' ] ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Breast, prostate, colorectal, and other cancers have no BRIP1-specific screening; use population guidelines and family history.',
    sources: [ 'brip1Acmg', 'brip1Force', 'brip1Eviq' ]
  },
  otherGuidance: null,
  closingNote: 'After cancer, coordinate this plan with oncology.',
  details: [
    {
      title: 'Severity',
      text: 'No ovarian screening test has shown benefit, so prevention rests on surgery, timed around 45–50 years after an individualized risk assessment because carriers are usually diagnosed after 50 years.',
      sources: [ 'brip1Acmg', 'brip1Uk' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: familial ovarian cancer Definitive (autosomal dominant, December 20, 2023); hereditary breast carcinoma Refuted; Fanconi anemia group J Definitive (autosomal recessive, August 18, 2019). Earlier low-penetrance breast reports were not confirmed. Evidence for prostate, colorectal, and other cancers is insufficient.',
      sources: [ 'brip1ClinGen', 'brip1Bcac', 'brip1Acmg' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'No BRIP1-targeted ovarian treatment; in exploratory PAOLA-1 analysis, HRD-negative ovarian cancers did not benefit from olaparib plus bevacizumab. Olaparib is labeled for BRIP1 in metastatic castration-resistant prostate cancer after enzalutamide or abiraterone. Oncology makes these decisions.',
      sources: [ 'brip1Acmg', 'brip1Olaparib' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Fanconi anemia complementation group J, an autosomal recessive marrow failure and cancer syndrome, about 2% of Fanconi anemia. Confirm with clinical genetics and refer to a Fanconi anemia team; the heterozygous plan does not apply.',
    sources: [ 'brip1ClinGen', 'brip1Acmg', 'fa' ]
  },
  notes: [
    'Ovarian surgical timing follows NCCN version 1.2027 as summarized by FORCE (updated September 21, 2026), eviQ 4118 v1 (approved June 5, 2026), and the 2025 ACMG practice resource. The primary NCCN document was not accessed. No GeneReviews chapter specific to BRIP1 was located.',
    'Guidance differs on timing. NCCN and eviQ consider surgery at 45–50 years; ACMG and the UK consensus favor surgery close to menopause, around 50 years, and the UK group ties it to a lifetime ovarian risk of at least 5%, noting that many carriers without an ovarian family history fall below that. The plan names both timings and makes timing a shared decision after a CanRisk assessment.',
    'The 5.8% age-80 estimate from Ramus et al. was read through eviQ, ACMG, and the UK consensus; only the primary abstract was read because the full text was behind a bot check. The table OR comes from a pooled analysis against gnomAD controls, not a single population-based case-control study.',
    'Figures are cumulative risk estimates, not remaining risk at the patient’s current age. An unestablished estimate does not mean zero risk.',
    'Guidance assumes a confirmed pathogenic or likely pathogenic variant. A variant of uncertain significance does not receive these risks or this plan.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'brip1Force', 'brip1Eviq', 'brip1Acmg', 'brip1Uk', 'brip1Ramus', 'acmg' ],
  sources: {
    brip1Force: {
      title: 'BRIP1: screening and prevention',
      label: 'FORCE · BRIP1 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/brip1/risk-management',
      type: 'Advocacy summary of NCCN version 1.2027 · updated September 21, 2026',
      note: 'Secondhand NCCN summary: risk-reducing salpingo-oophorectomy at 45–50 years or earlier by family history; no effective ovarian screening; hysterectomy optional and BRIP1 not known to raise endometrial risk; population screening for other cancers.'
    },
    brip1ForceRisk: {
      title: 'BRIP1: cancer risk',
      label: 'FORCE · BRIP1 cancer risk',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/brip1/cancer-risk',
      type: 'Advocacy summary of NCCN version 1.2027 · updated September 20, 2026',
      note: 'Ovarian, fallopian tube, or peritoneal cancer lifetime risk 5–15% against about 1.1% in the general population.'
    },
    brip1Eviq: {
      title: 'BRIP1: risk management (female)',
      label: 'eviQ 4118 v1 · BRIP1 management',
      url: 'https://www.eviq.org.au/cancer-genetics/adult/risk-management/4118-brip1-risk-management-female',
      type: 'Australian clinical guideline · approved June 5, 2026',
      note: 'Ovarian risk 5.8% (95% CI 3.6–9.1%) by age 80 years against 0.81%; consider RRSO at 45–50 years; no ovarian screening; no clinically relevant breast risk increase.'
    },
    brip1Acmg: {
      title: 'Management of individuals with heterozygous germline pathogenic variants in RAD51C, RAD51D, and BRIP1: a clinical practice resource of the ACMG',
      label: 'Ngeow et al. (ACMG) · Genet Med 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12862869/',
      type: 'Clinical practice resource',
      note: 'RRSO close to menopause, around 50 years, earlier after individualized assessment; no ovarian screening; BRIP1 not a breast cancer gene; Fanconi anemia J and partner testing; insufficient evidence for targeted treatment.'
    },
    brip1Uk: {
      title: 'UK consensus recommendations for clinical management of cancer risk for women with germline pathogenic variants in cancer predisposition genes: RAD51C, RAD51D, BRIP1 and PALB2',
      label: 'Hanson et al. · J Med Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10176381/',
      type: 'Consensus guideline',
      note: 'BRIP1 not a breast cancer gene; individualized ovarian risk assessment; consider RRSO at 50 years with lifetime ovarian risk of at least 5%; CanRisk average about 6% to age 80 years with 47% of carriers below 5%; mean ovarian cancer age 63.8 years in carriers versus 58 years.'
    },
    brip1Ramus: {
      title: 'Germline mutations in the BRIP1, BARD1, PALB2, and NBN genes in women with ovarian cancer',
      label: 'Ramus et al. · JNCI 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26315354/',
      type: 'Case-control and segregation study',
      note: 'Abstract read: case-control relative risk 11.22 (95% CI 3.22–34.10) for invasive epithelial ovarian cancer and 14.09 (4.04–45.02) for high-grade serous disease; segregation analysis average relative risk 3.41 (2.12–5.54). The 5.8% age-80 estimate was read as cited by eviQ, ACMG, and the UK consensus.'
    },
    brip1Suszynska: {
      title: 'BRIP1, RAD51C, and RAD51D mutations are associated with high susceptibility to ovarian cancer: mutation prevalence and precise risk estimates based on a pooled analysis of ~30,000 cases',
      label: 'Suszynska et al. · J Ovarian Res 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7196220/',
      type: 'Pooled case-control analysis',
      note: 'BRIP1 ovarian OR 4.94 (95% CI 4.07–6.00); ethnicity-adjusted 4.32 (3.48–5.37); cases from 63 studies against gnomAD controls.'
    },
    brip1Lilyquist: {
      title: 'Frequency of mutations in a large series of clinically ascertained ovarian cancer cases tested on multi-gene panels compared to reference controls',
      label: 'Lilyquist et al. · Gynecol Oncol 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5801741/',
      type: 'Clinical testing cohort with public reference data',
      note: 'BRIP1 variants less frequent in cases diagnosed under 60 years than at 60 years or older (case-case OR 0.39, 95% CI 0.21–0.69).'
    },
    brip1Bcac: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Dorling et al. (BCAC) · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Case-control study',
      note: 'Population-based studies: BRIP1 protein-truncating variants OR 1.11 (95% CI 0.80–1.53), P = 0.54; rare missense OR 0.95 (0.86–1.04). No association with breast cancer.'
    },
    brip1ClinGen: {
      title: 'BRIP1 gene-disease validity',
      label: 'ClinGen · BRIP1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:20473',
      type: 'Expert curation',
      note: 'Familial ovarian cancer: Definitive (December 20, 2023). Hereditary breast carcinoma: Refuted (December 21, 2023). Fanconi anemia complementation group J: Definitive, autosomal recessive (August 18, 2019).'
    },
    brip1Olaparib: {
      title: 'Lynparza (olaparib) prescribing information',
      label: 'FDA · Olaparib label, revised July 2025',
      url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/208558s031lbl.pdf',
      type: 'Drug label',
      note: 'Indication for germline or somatic homologous recombination repair gene-mutated metastatic castration-resistant prostate cancer; BRIP1 is in the listed gene set.'
    }
  }
};
