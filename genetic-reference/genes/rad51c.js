// RAD51C record in the reference format. Shared keys cited here and defined in data.js: breastDiagnosis, cancerPrognosis, fa, acmg.
export default {
  symbol: 'RAD51C',
  meta: {
    full: 'RAD51 paralog C',
    sub: 'Moderate-risk ovarian and breast cancer',
    tags: 'ovarian fallopian tube peritoneal breast cancer triple-negative ER-negative risk-reducing salpingo-oophorectomy Fanconi anemia FANCO'
  },
  genotype: 'Heterozygous',
  summary: 'RAD51C raises ovarian and fallopian tube cancer risk, mostly after age 50 years, and moderately raises breast cancer risk, mainly ER-negative and triple-negative.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'ovarian',
        name: 'Ovarian / fallopian tube cancer',
        women: { risk: '11%', odds: '5.59' },
        men: null
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '21%', odds: '1.93' },
        men: { risk: 'Not established', odds: 'Not established' }
      }
    ],
    note: 'Risks rise substantially with family history.'
  },
  riskDetails: {
    notes: [
      'Age-80 risks from 6,178 families, 125 with RAD51C variants (215 carriers), UK incidence for women born 1950–1959, not adjusted for competing mortality. CanRisk uses truncating-variant risks and may overstate missense risk.'
    ],
    sections: [
      {
        title: 'Ovarian / fallopian tube cancer',
        rows: [
          {
            label: 'Women',
            text: '11% by age 80 years (95% CI 6–21%); about 1% by 50 years; about 32% with a mother and sister diagnosed at 50 years. Relative risk 7.55 (95% CI 5.60–10.19). Lifetime 10–15% (NCCN). Population 0.81% by 80 years; 1.1% lifetime. OR 5.59 (95% CI 4.42–7.07; 149 carriers in 23,802 cases, 130 in 115,475 gnomAD controls); adjusted for major population (European and East Asian) 5.04 (95% CI 3.85–6.59).'
          }
        ],
        sources: [ 'rad51cYang', 'rad51cEviq', 'rad51cForceRisk', 'rad51cSuszynska', 'rad51cUk' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '21% by age 80 years (95% CI 15–29%); about 46% with two affected first-degree relatives. Relative risk 1.99 (95% CI 1.39–2.85). About 20% lifetime (NCCN). Population 11.3% by 80 years; 12.5% lifetime. Truncating OR 1.93 (95% CI 1.20–3.11; BCAC, 54 case and 26 control carriers), higher for ER-negative disease; rare missense 0.93 (95% CI 0.76–1.14). CARRIERS: 1.20 (95% CI 0.75–1.93), not significant; ER-negative 2.19 (95% CI 0.97–4.49), ER-positive 0.83 (95% CI 0.44–1.54).'
          },
          {
            label: 'Men',
            text: 'Not established; ACMG finds evidence insufficient beyond ovarian and female breast cancer.'
          }
        ],
        sources: [ 'rad51cYang', 'rad51cEviq', 'rad51cForceRisk', 'rad51cBcac', 'rad51cCarriers', 'rad51cAcmg' ]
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
              [ 'rad51cForce' ]
            ],
            [
              'Age 40 years onward, or earlier by family history',
              'Annual mammography; discuss annual MRI, which matters more because triple-negative cancers can be missed on mammography.',
              [ 'rad51cForce', 'rad51cAcmg', 'rad51cEviq' ]
            ],
            [ 'Age 75 years', 'Decide whether to continue, stop, or change screening.', [ 'rad51cForce' ] ],
            [
              'Any age',
              'Teach ovarian cancer symptoms: persistent pelvic or abdominal pain, bloating, early fullness, or urinary change. No CA-125 or transvaginal ultrasound screening; neither improves survival.',
              [ 'rad51cEviq', 'rad51cAcmg', 'rad51cForce' ]
            ]
          ]
        },
        {
          title: 'Set the prevention plan',
          decision: 'Confirm timing of any existing plan rather than re-referring.',
          actions: [
            [
              'Gynecologic oncology, ages 45–50 years',
              'Risk-reducing salpingo-oophorectomy at 45–50 years after childbearing, earlier with early-onset ovarian cancer in the family. Request peritoneal washings and SEE-FIM pathology. Salpingectomy with delayed oophorectomy: eviQ and ACMG only in a trial; NCCN lists it as an investigational option before age 50 years, with oophorectomy later at the recommended age. Hysterectomy at the same operation is individual.',
              [ 'rad51cForce', 'rad51cEviq', 'rad51cAcmg' ]
            ],
            [
              'Premenopausal surgery',
              'Plan hormone therapy before surgery, weighing breast risk; add a progestogen if the uterus remains.',
              [ 'rad51cEviq' ]
            ],
            [
              'High-risk breast clinic',
              'Individualized risk, the MRI decision, and risk-reducing medication (benefit unproven in carriers, possibly smaller for ER-negative cancer). Mastectomy only if individualized risk is high.',
              [ 'rad51cEviq', 'rad51cAcmg', 'rad51cForce' ]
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
              [ 'rad51cForce', 'rad51cAcmg' ]
            ],
            [
              'Cancer genetics',
              'Offer predictive testing to adult relatives; each child has a 50% chance, and childhood testing is not routine. Before or during pregnancy, partner testing may be offered (carrier frequency about 1 in 1,600; chance of an affected child about 1 in 6,400 without partner testing); if both carry a variant, discuss preimplantation or prenatal testing for Fanconi anemia.',
              [ 'rad51cAcmg', 'rad51cClinGen' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Keep population screening current; refer for family and reproductive testing.',
      summary: 'The result matters for female relatives and family planning.',
      steps: [
        {
          title: 'Keep population screening current',
          decision: 'RAD51C alone does not change the schedule.',
          actions: [
            [
              'Adults',
              'Population prostate, colorectal, and lung screening, adjusted for family history.',
              [ 'rad51cForce', 'rad51cAcmg' ]
            ]
          ]
        },
        {
          title: 'Arrange family testing',
          decision: 'Partner testing matters when a pregnancy is planned or under way.',
          actions: [
            [
              'Cancer genetics',
              'Offer predictive testing to adult relatives; each child has a 50% chance, and childhood testing is not routine. When planning a pregnancy with a partner or during her pregnancy, testing of the partner may be offered (carrier frequency about 1 in 1,600; chance of an affected child about 1 in 6,400 without partner testing); if both carry a variant, discuss preimplantation or prenatal testing for Fanconi anemia.',
              [ 'rad51cAcmg', 'rad51cClinGen' ]
            ]
          ]
        },
        {
          title: 'Assess breast findings',
          decision: 'Male breast risk is not established.',
          actions: [ [ 'Breast or nipple change', 'Diagnostic assessment.', [ 'breastDiagnosis', 'rad51cAcmg' ] ] ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No RAD51C-specific screening for prostate, pancreatic, colorectal, or other cancers.',
    sources: [ 'rad51cForce', 'rad51cAcmg' ]
  },
  otherGuidance: null,
  closingNote: 'After a prior cancer, coordinate with oncology; contralateral risk-reducing mastectomy is not routine.',
  details: [
    {
      title: 'Severity',
      text: 'Carrier breast cancers are more often triple-negative, with lower mammographic sensitivity and more interval cancers.',
      sources: [ 'rad51cAcmg', 'rad51cEviq', 'cancerPrognosis' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for cancer predisposition (autosomal dominant, August 2024). Evidence for prostate and other cancers is insufficient.',
      sources: [ 'rad51cClinGen', 'rad51cBcac', 'rad51cCarriers', 'rad51cAcmg' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'No RAD51C-targeted treatment is established; HRD-negative ovarian cancers did not benefit from olaparib plus bevacizumab. Olaparib is labeled for RAD51C in metastatic castration-resistant prostate cancer after enzalutamide or abiraterone.',
      sources: [ 'rad51cAcmg', 'rad51cOlaparib' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan on this page. Biallelic RAD51C is reported to cause Fanconi anemia group O, under 1% of Fanconi anemia (ClinGen: Limited, autosomal recessive). Refer to clinical genetics and a Fanconi anemia team.',
    sources: [ 'rad51cClinGen', 'rad51cAcmg', 'fa' ]
  },
  notes: [
    'Breast screening and ovarian surgical timing follow NCCN version 1.2027 as summarized by FORCE (updated September 25, 2026), with eviQ 4117 v1 (approved June 5, 2026) and the 2025 ACMG practice resource. The primary NCCN document was not accessed. No GeneReviews chapter specific to RAD51C was located.',
    'International guidance differs and is not combined into this plan. eviQ sets breast imaging by individualized risk: under age 40 years, annual MRI only when 10-year risk exceeds 5%; at moderate risk, mammography plus ultrasound, annual at 40–50 years and every two years after 50; MRI with mammography at high risk (lifetime 30% or more), where risk-reducing mastectomy may be considered. The UK consensus offers annual mammography from age 40 years and MRI only at very high risk (40% or more), and considers risk-reducing salpingo-oophorectomy at 50 years; ACMG also favors surgery close to menopause.',
    'Ovarian ORs come from a pooled analysis against gnomAD controls; the age-80 estimates come from a separate family-based study. ACMG Table 1 lists RAD51D ovarian RR 7.5, inconsistent with its text and Yang (7.60); its RAD51C entry (7.6) matches Yang’s 7.55. This record uses Yang et al.',
    'Figures are cumulative risk estimates, not remaining risk at the patient’s current age. An unestablished estimate does not mean zero risk.',
    'Guidance assumes a confirmed pathogenic or likely pathogenic variant. A variant of uncertain significance does not receive these risks or this plan.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'rad51cForce', 'rad51cEviq', 'rad51cAcmg', 'rad51cUk', 'rad51cYang', 'acmg' ],
  sources: {
    rad51cForce: {
      title: 'RAD51C: screening and prevention',
      label: 'FORCE · RAD51C risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/rad51c/risk-management',
      type: 'Advocacy summary of NCCN version 1.2027 · updated September 25, 2026',
      note: 'Secondhand NCCN summary: breast awareness and clinical breast exam every 6–12 months from age 25 years; annual mammography and discussion of annual MRI from age 40 years; risk-reducing mastectomy an option to discuss by family history; RRSO at 45–50 years; no ovarian screening; population screening for other cancers.'
    },
    rad51cForceRisk: {
      title: 'RAD51C: cancer risk',
      label: 'FORCE · RAD51C cancer risk',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/rad51c/cancer-risk',
      type: 'Advocacy summary of NCCN version 1.2027 · updated September 25, 2026',
      note: 'Breast cancer about 20% lifetime against 12.5%; ovarian cancer 10–15% against 1.1%.'
    },
    rad51cEviq: {
      title: 'RAD51C or RAD51D: risk management (female)',
      label: 'eviQ 4117 v1 · RAD51C/RAD51D management',
      url: 'https://www.eviq.org.au/cancer-genetics/adult/risk-management/4117-rad51c-or-rad51d-risk-management-female',
      type: 'Australian clinical guideline · approved June 5, 2026',
      note: 'Risks to age 80 years: breast 21% (15–29%), ovarian 11% (6–21%), against 11.3% and 0.81%. Risk-based breast imaging; RRSO discussed around 45 years; no ovarian screening; MHT and risk-reducing medication considerations; family testing.'
    },
    rad51cAcmg: {
      title: 'Management of individuals with heterozygous germline pathogenic variants in RAD51C, RAD51D, and BRIP1: a clinical practice resource of the ACMG',
      label: 'Ngeow et al. (ACMG) · Genet Med 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12862869/',
      type: 'Clinical practice resource',
      note: 'RRSO close to menopause; no ovarian screening; individualized breast surveillance with MRI where appropriate; risk-reducing mastectomy not routinely offered; Fanconi anemia O and partner testing; insufficient evidence for targeted treatment.'
    },
    rad51cUk: {
      title: 'UK consensus recommendations for clinical management of cancer risk for women with germline pathogenic variants in cancer predisposition genes: RAD51C, RAD51D, BRIP1 and PALB2',
      label: 'Hanson et al. · J Med Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10176381/',
      type: 'Consensus guideline',
      note: 'Risk-tiered breast surveillance; risk-reducing mastectomy discussed at lifetime risk of 30% or more; RRSO considered at 50 years with lifetime ovarian risk of at least 5%; ovarian risk to age 50 years about 1%.'
    },
    rad51cYang: {
      title: 'Ovarian and breast cancer risks associated with pathogenic variants in RAD51C and RAD51D',
      label: 'Yang et al. · JNCI 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7735771/',
      type: 'Family-based segregation analysis',
      note: '6,178 families, 125 with RAD51C variants (215 carriers); UK incidence for women born 1950–1959. RAD51C: ovarian relative risk 7.55 (5.60–10.19), 11% (6–21%) by age 80 years; breast relative risk 1.99 (1.39–2.85), 21% (15–29%) by age 80 years; family-history scenarios. No subtype analysis.'
    },
    rad51cSuszynska: {
      title: 'BRIP1, RAD51C, and RAD51D mutations are associated with high susceptibility to ovarian cancer: mutation prevalence and precise risk estimates based on a pooled analysis of ~30,000 cases',
      label: 'Suszynska et al. · J Ovarian Res 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7196220/',
      type: 'Pooled case-control analysis',
      note: 'RAD51C: 53 studies (of 63 in the whole analysis), 149 of 23,802 cases against 130 of 115,475 gnomAD controls; ovarian OR 5.59 (95% CI 4.42–7.07); adjusted for major population (European and East Asian) 5.04 (3.85–6.59).'
    },
    rad51cBcac: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Dorling et al. (BCAC) · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Case-control study',
      note: 'Population-based studies: RAD51C protein-truncating variants OR 1.93 (95% CI 1.20–3.11); rare missense OR 0.93 (0.76–1.14); higher OR for estrogen-receptor-negative disease.'
    },
    rad51cCarriers: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. (CARRIERS) · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8127622/',
      type: 'Population-based case-control study',
      note: 'RAD51C OR 1.20 (95% CI 0.75–1.93) overall; estrogen-receptor-negative 2.19 (0.97–4.49); estrogen-receptor-positive 0.83 (0.44–1.54).'
    },
    rad51cClinGen: {
      title: 'RAD51C gene-disease validity',
      label: 'ClinGen · RAD51C',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:9820',
      type: 'Expert curation',
      note: 'RAD51C-related cancer predisposition: Definitive, autosomal dominant (August 29, 2024). Fanconi anemia complementation group O: Limited, autosomal recessive (December 20, 2023).'
    },
    rad51cOlaparib: {
      title: 'Lynparza (olaparib) prescribing information',
      label: 'FDA · Olaparib label, revised July 2025',
      url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/208558s031lbl.pdf',
      type: 'Drug label',
      note: 'Indication for germline or somatic homologous recombination repair gene-mutated metastatic castration-resistant prostate cancer; RAD51C is in the listed gene set.'
    }
  }
};
