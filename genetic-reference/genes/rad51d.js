// RAD51D record in the reference format. Shared keys cited here and defined in data.js: breastDiagnosis, cancerPrognosis, acmg.
export default {
  symbol: 'RAD51D',
  meta: {
    full: 'RAD51 paralog D',
    sub: 'Moderate-risk ovarian and breast cancer',
    tags: 'ovarian fallopian tube peritoneal breast cancer triple-negative ER-negative risk-reducing salpingo-oophorectomy'
  },
  genotype: 'Heterozygous',
  summary: 'RAD51D raises ovarian and fallopian tube cancer risk, mostly after age 50 years, and moderately raises breast cancer risk, mainly ER-negative and triple-negative.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'ovarian',
        name: 'Ovarian / fallopian tube cancer',
        women: { risk: '13%', odds: '6.94' },
        men: null
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '20%', odds: '1.80' },
        men: { risk: 'Not established', odds: 'Not established' }
      }
    ],
    note: 'Risks rise substantially with family history.'
  },
  riskDetails: {
    notes: [
      'Age-80 risks from 6,690 families, only 60 with RAD51D variants (92 carriers; wide CIs), UK incidence for women born 1950–1959, not adjusted for competing mortality. CanRisk uses truncating-variant risks and may overstate missense risk.'
    ],
    sections: [
      {
        title: 'Ovarian / fallopian tube cancer',
        rows: [
          {
            label: 'Women',
            text: '13% by age 80 years (95% CI 7–23%); about 0.8% by 50 years; about 36% with a mother and sister diagnosed at 50 years. Relative risk 7.60 (95% CI 5.61–10.30). Lifetime 10–20% (NCCN). Population 0.81% by 80 years; 1.1% lifetime. OR 6.94 (95% CI 5.10–9.44; 94 carriers in 22,787 cases, 72 in 120,688 gnomAD controls); adjusted for major population (European and East Asian) 7.60 (95% CI 5.29–10.93), a different study and measure from the relative risk above.'
          }
        ],
        sources: [ 'rad51dYang', 'rad51dEviq', 'rad51dForceRisk', 'rad51dSuszynska', 'rad51dUk' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '20% by age 80 years (95% CI 14–28%); about 44% with two affected first-degree relatives. Relative risk 1.83 (95% CI 1.24–2.72). About 20% lifetime (NCCN). Population 11.3% by 80 years; 12.5% lifetime. Truncating OR 1.80 (95% CI 1.11–2.93; BCAC, 51 case and 25 control carriers), higher for ER-negative disease; rare missense 1.05 (95% CI 0.86–1.27). CARRIERS: 1.72 (95% CI 0.88–3.51), not significant; ER-negative 3.93 (95% CI 1.40–10.29), ER-positive 1.61 (95% CI 0.71–3.70).'
          },
          {
            label: 'Men',
            text: 'Not established; ACMG finds evidence insufficient beyond ovarian and female breast cancer.'
          }
        ],
        sources: [ 'rad51dYang', 'rad51dEviq', 'rad51dForceRisk', 'rad51dBcac', 'rad51dCarriers', 'rad51dAcmg' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate breast screening here; refer for risk-reducing surgery planning.',
      summary: 'Remove tubes and ovaries around ages 45–50 years.',
      steps: [
        {
          title: 'Schedule breast screening',
          decision: 'Start earlier if a relative was diagnosed young.',
          actions: [
            [
              'Age 25 years onward',
              'Breast awareness and clinical breast examination every 6–12 months.',
              [ 'rad51dForce' ]
            ],
            [
              'Age 40 years onward, or earlier by family history',
              'Annual mammography; discuss annual MRI, which matters more because triple-negative cancers can be missed on mammography.',
              [ 'rad51dForce', 'rad51dAcmg', 'rad51dEviq' ]
            ],
            [ 'Age 75 years', 'Decide whether to continue, stop, or change screening.', [ 'rad51dForce' ] ],
            [
              'Any age',
              'Teach ovarian cancer symptoms: persistent pelvic or abdominal pain, bloating, early fullness, or urinary change. No CA-125 or transvaginal ultrasound screening; neither improves survival.',
              [ 'rad51dEviq', 'rad51dAcmg', 'rad51dForce' ]
            ]
          ]
        },
        {
          title: 'Set the prevention plan',
          decision: 'Confirm timing of any existing plan rather than re-referring.',
          actions: [
            [
              'Gynecologic oncology, ages 45–50 years',
              'Risk-reducing salpingo-oophorectomy at 45–50 years after childbearing, earlier with early-onset ovarian cancer in the family; survival benefit is shown for BRCA, not yet studied for RAD51D. Request peritoneal washings and SEE-FIM pathology. Salpingectomy with delayed oophorectomy: eviQ and ACMG only in a trial; NCCN lists it as an investigational option before age 50 years, with oophorectomy later at the recommended age. Hysterectomy at the same operation is individual.',
              [ 'rad51dForce', 'rad51dEviq', 'rad51dAcmg' ]
            ],
            [
              'Premenopausal surgery',
              'Plan hormone therapy before surgery, weighing breast risk; add a progestogen if the uterus remains.',
              [ 'rad51dEviq' ]
            ],
            [
              'High-risk breast clinic',
              'Individualized risk, the MRI decision, and risk-reducing medication (benefit unproven in carriers, possibly smaller for ER-negative cancer). Mastectomy only if individualized risk is high.',
              [ 'rad51dEviq', 'rad51dAcmg', 'rad51dForce' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers',
          decision: 'Refer on the finding.',
          actions: [
            [ 'Breast symptom or abnormal imaging', 'Diagnostic breast assessment.', [ 'breastDiagnosis' ] ],
            [
              'Persistent pelvic or abdominal symptoms',
              'Evaluate promptly and refer to gynecology.',
              [ 'rad51dForce', 'rad51dAcmg' ]
            ],
            [
              'Cancer genetics',
              'Offer predictive testing to adult relatives; each child has a 50% chance, and childhood testing is not routine. No recessive disease, so no partner testing.',
              [ 'rad51dAcmg', 'rad51dEviq' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Keep population screening current; refer relatives for testing.',
      summary: 'The result matters mainly for female relatives.',
      steps: [
        {
          title: 'Keep population screening current',
          decision: 'RAD51D alone does not change the schedule.',
          actions: [
            [
              'Adults',
              'Population prostate, colorectal, and lung screening, adjusted for family history.',
              [ 'rad51dForce', 'rad51dAcmg' ]
            ]
          ]
        },
        {
          title: 'Arrange testing of relatives',
          decision: 'Female carriers need the breast and ovarian plan.',
          actions: [
            [
              'Cancer genetics',
              'Offer predictive testing to adult relatives; each child has a 50% chance, and childhood testing is not routine. No recessive disease, so no partner testing.',
              [ 'rad51dAcmg', 'rad51dEviq' ]
            ]
          ]
        },
        {
          title: 'Assess breast findings',
          decision: 'Male breast risk is not established.',
          actions: [ [ 'Breast or nipple change', 'Diagnostic assessment.', [ 'breastDiagnosis', 'rad51dAcmg' ] ] ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No RAD51D-specific screening for prostate, pancreatic, colorectal, or other cancers.',
    sources: [ 'rad51dForce', 'rad51dAcmg' ]
  },
  otherGuidance: null,
  closingNote: 'After a prior cancer, coordinate with oncology; contralateral risk-reducing mastectomy is not routine.',
  details: [
    {
      title: 'Severity',
      text: 'Carrier breast cancers are more often triple-negative, with lower mammographic sensitivity and more interval cancers.',
      sources: [ 'rad51dAcmg', 'rad51dEviq', 'cancerPrognosis' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for cancer predisposition (autosomal dominant, August 2024). Evidence for prostate and other cancers is insufficient.',
      sources: [ 'rad51dClinGen', 'rad51dBcac', 'rad51dCarriers', 'rad51dAcmg' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'No RAD51D-targeted treatment is established; HRD-negative ovarian cancers did not benefit from olaparib plus bevacizumab. Olaparib is labeled for RAD51D in metastatic castration-resistant prostate cancer after enzalutamide or abiraterone.',
      sources: [ 'rad51dAcmg', 'rad51dOlaparib' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No recessive RAD51D condition is described. Refer to clinical genetics.',
    sources: [ 'rad51dAcmg', 'rad51dClinGen' ]
  },
  notes: [
    'Breast screening and ovarian surgical timing follow NCCN version 1.2027 as summarized by FORCE (updated September 27, 2026), with eviQ 4117 v1 (approved June 5, 2026) and the 2025 ACMG practice resource. The primary NCCN document was not accessed. No GeneReviews chapter specific to RAD51D was located.',
    'International guidance differs and is not combined into this plan. eviQ sets breast imaging by individualized risk: under age 40 years, annual MRI only when 10-year risk exceeds 5%; at moderate risk, mammography plus ultrasound, annual at 40–50 years and every two years after 50; MRI with mammography at high risk (lifetime 30% or more), where risk-reducing mastectomy may be considered. The UK consensus offers annual mammography from age 40 years and MRI only at very high risk (40% or more), and considers risk-reducing salpingo-oophorectomy at 50 years; ACMG also favors surgery close to menopause.',
    'Ovarian ORs come from a pooled analysis against gnomAD controls; the age-80 estimates come from a separate family-based study of 6,690 families, only 60 with RAD51D variants (92 carriers; wide CIs). ACMG Table 1 lists RAD51D ovarian RR 7.5, inconsistent with its text and Yang (7.60); this record uses Yang et al.',
    'Figures are cumulative risk estimates, not remaining risk at the patient’s current age. An unestablished estimate does not mean zero risk.',
    'Guidance assumes a confirmed pathogenic or likely pathogenic variant. A variant of uncertain significance does not receive these risks or this plan.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'rad51dForce', 'rad51dEviq', 'rad51dAcmg', 'rad51dUk', 'rad51dYang', 'acmg' ],
  sources: {
    rad51dForce: {
      title: 'RAD51D: screening and prevention',
      label: 'FORCE · RAD51D risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/rad51d/risk-management',
      type: 'Advocacy summary of NCCN version 1.2027 · updated September 27, 2026',
      note: 'Secondhand NCCN summary: breast awareness and clinical breast exam every 6–12 months from age 25 years; annual mammography and discussion of annual MRI from age 40 years; RRSO at 45–50 years, survival benefit not yet studied in RAD51D; no ovarian screening; population screening for other cancers.'
    },
    rad51dForceRisk: {
      title: 'RAD51D: cancer risk',
      label: 'FORCE · RAD51D cancer risk',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/rad51d/cancer-risk',
      type: 'Advocacy summary of NCCN version 1.2027 · updated September 25, 2026',
      note: 'Breast cancer about 20% lifetime against 12.5%; ovarian cancer 10–20% against 1.1%.'
    },
    rad51dEviq: {
      title: 'RAD51C or RAD51D: risk management (female)',
      label: 'eviQ 4117 v1 · RAD51C/RAD51D management',
      url: 'https://www.eviq.org.au/cancer-genetics/adult/risk-management/4117-rad51c-or-rad51d-risk-management-female',
      type: 'Australian clinical guideline · approved June 5, 2026',
      note: 'Risks to age 80 years: breast 20% (14–28%), ovarian 13% (7–23%), against 11.3% and 0.81%. Risk-based breast imaging; RRSO discussed around 45 years; no ovarian screening; MHT and risk-reducing medication considerations; family testing.'
    },
    rad51dAcmg: {
      title: 'Management of individuals with heterozygous germline pathogenic variants in RAD51C, RAD51D, and BRIP1: a clinical practice resource of the ACMG',
      label: 'Ngeow et al. (ACMG) · Genet Med 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12862869/',
      type: 'Clinical practice resource',
      note: 'RRSO close to menopause; no ovarian screening; individualized breast surveillance with MRI where appropriate; risk-reducing mastectomy not routinely offered; RAD51D not linked to recessive disease; insufficient evidence for targeted treatment.'
    },
    rad51dUk: {
      title: 'UK consensus recommendations for clinical management of cancer risk for women with germline pathogenic variants in cancer predisposition genes: RAD51C, RAD51D, BRIP1 and PALB2',
      label: 'Hanson et al. · J Med Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10176381/',
      type: 'Consensus guideline',
      note: 'Risk-tiered breast surveillance; risk-reducing mastectomy discussed at lifetime risk of 30% or more; RRSO considered at 50 years with lifetime ovarian risk of at least 5%; ovarian risk to age 50 years about 0.8%.'
    },
    rad51dYang: {
      title: 'Ovarian and breast cancer risks associated with pathogenic variants in RAD51C and RAD51D',
      label: 'Yang et al. · JNCI 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7735771/',
      type: 'Family-based segregation analysis',
      note: '6,690 families, 60 with RAD51D variants (92 carriers); UK incidence for women born 1950–1959. RAD51D: ovarian relative risk 7.60 (5.61–10.30), 13% (7–23%) by age 80 years; breast relative risk 1.83 (1.24–2.72), 20% (14–28%) by age 80 years; family-history scenarios. No subtype analysis.'
    },
    rad51dSuszynska: {
      title: 'BRIP1, RAD51C, and RAD51D mutations are associated with high susceptibility to ovarian cancer: mutation prevalence and precise risk estimates based on a pooled analysis of ~30,000 cases',
      label: 'Suszynska et al. · J Ovarian Res 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7196220/',
      type: 'Pooled case-control analysis',
      note: 'RAD51D: 42 studies (of 63 in the whole analysis), 94 of 22,787 cases against 72 of 120,688 gnomAD controls; ovarian OR 6.94 (95% CI 5.10–9.44); adjusted for major population (European and East Asian) 7.60 (5.29–10.93).'
    },
    rad51dBcac: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Dorling et al. (BCAC) · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Case-control study',
      note: 'Population-based studies: RAD51D protein-truncating variants OR 1.80 (95% CI 1.11–2.93); rare missense OR 1.05 (0.86–1.27); higher OR for estrogen-receptor-negative disease.'
    },
    rad51dCarriers: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. (CARRIERS) · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8127622/',
      type: 'Population-based case-control study',
      note: 'RAD51D OR 1.72 (95% CI 0.88–3.51) overall; estrogen-receptor-negative 3.93 (1.40–10.29); estrogen-receptor-positive 1.61 (0.71–3.70).'
    },
    rad51dClinGen: {
      title: 'RAD51D gene-disease validity',
      label: 'ClinGen · RAD51D',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:9823',
      type: 'Expert curation',
      note: 'RAD51D-related cancer predisposition: Definitive, autosomal dominant (August 29, 2024). No other curation.'
    },
    rad51dOlaparib: {
      title: 'Lynparza (olaparib) prescribing information',
      label: 'FDA · Olaparib label, revised July 2025',
      url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/208558s031lbl.pdf',
      type: 'Drug label',
      note: 'Indication for germline or somatic homologous recombination repair gene-mutated metastatic castration-resistant prostate cancer; RAD51D is in the listed gene set.'
    }
  }
};
