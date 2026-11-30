/* ATM: absolute risks and calculated probability comparisons; study ORs remain in Evidence. */
export default {
  symbol: 'ATM',
  meta: {
    full: 'ATM serine/threonine kinase',
    sub: 'Hereditary cancer predisposition',
    tags: 'Breast Pancreatic Prostate Gastric Stomach Ovarian Colorectal Melanoma Ataxia-telangiectasia'
  },
  genotype: 'Heterozygous',
  summary: 'ATM variants raise breast, pancreatic, and prostate cancer risk. Breast risk is usually moderate; some variants, notably c.7271T>G, carry higher risk.',
  table: {
    caption: 'Cancer risk',
    inlineReferences: true,
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Absolute risk (%)' }, { key: 'relative', label: 'Relative risk (×)*' } ],
    rows: [
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '21–24%', horizon: 'Lifetime estimate', relative: '1.7–1.9×', citations: { risk: ['atmForceRisk'], relative: ['atmForceRisk'] } },
        men: { risk: 'Not established', relative: 'Not established' }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: '9.5%', horizon: 'By age 80', relative: '6.2×', citations: { risk: ['atmPancreas'], relative: ['atmPancreas'] } },
        men: { risk: '9.5%', horizon: 'By age 80', relative: '6.2×', citations: { risk: ['atmPancreas'], relative: ['atmPancreas'] } }
      },
      { id: 'prostate', name: 'Prostate cancer', women: null, men: { risk: 'Not established', relative: 'Not established' } },
      {
        id: 'gastric',
        name: 'Stomach cancer',
        women: { risk: 'Not established', relative: 'Not established' },
        men: { risk: 'Not established', relative: 'Not established' }
      },
      {
        id: 'ovarian',
        name: 'Ovarian cancer',
        women: { risk: '2–3%', horizon: 'Lifetime estimate', relative: '1.8–2.7×', citations: { risk: ['atmForceRisk'], relative: ['atmForceRisk'] } },
        men: null
      },
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk: '5–10%', horizon: 'Lifetime estimate', relative: '1.3–2.5×', citations: { risk: ['atmForceRisk'], relative: ['atmForceRisk'] } },
        men: { risk: '5–10%', horizon: 'Lifetime estimate', relative: '1.3–2.5×', citations: { risk: ['atmForceRisk'], relative: ['atmForceRisk'] } }
      },
      {
        id: 'melanoma',
        name: 'Melanoma',
        women: { risk: 'Not established', relative: 'Not established' },
        men: { risk: 'Not established', relative: 'Not established' }
      }
    ],
    note: 'All risks are estimates. *Relative risks are calculated from published absolute-risk estimates.'
  },
  riskDetails: {
    heading: 'About these estimates',
    notes: [],
    sections: [
      {
        title: 'How the comparisons are calculated',
        rows: [{ text: 'Carrier probability divided by comparison probability over the same period. The lifetime comparisons use general-population baselines from the NCCN summary, not confirmed non-carrier controls. The ratios are rounded comparisons, not adjusted study effects; the summary does not specify a terminal age.' }],
        sources: ['atmForceRisk']
      },
      {
        title: 'Who the pancreatic estimate represents',
        rows: [{ text: 'The study used 130 pancreatic-cancer families, mostly of European ancestry. Women and men share the pooled estimate. Its 95% confidence interval is 5–14% by age 80. The multiplier uses the same study’s carrier and non-carrier probabilities at that age; it may not represent an unselected screening population.' }],
        sources: ['atmPancreas']
      },
      {
        title: 'When the exact variant matters',
        rows: [{ text: 'c.7271T>G carries higher breast and prostate risks than typical ATM variants. The table’s general ATM estimates should not be substituted for a variant-specific assessment.' }],
        sources: ['atm7271']
      },
      {
        title: 'What “not established” means',
        rows: [{ text: 'Male breast, ovarian, colorectal, and melanoma associations are less settled. An association may be reported even when a comparable absolute probability is unavailable. “Not established” does not mean no increased risk. Study odds ratios are not interchangeable with probability ratios.' }],
        sources: ['atmAssociations', 'atm']
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate breast screening here; refer for pancreatic surveillance.',
      summary: 'Check the exact variant; high-risk variants change the plan.',
      steps: [
        {
          title: 'Schedule breast screening',
          decision: 'Adjust for family history and prior surgery; record the next study and who follows up.',
          actions: [
            [
              'Age 25 years onward',
              'Breast awareness and clinical breast examination every 6–12 months (NCCN).',
              [ 'atmForceManage' ]
            ],
            [ 'Age 30–35 years onward', 'Discuss annual breast MRI.', [ 'atmScreening' ] ],
            [ 'Age 40 years onward', 'Annual mammography; continue MRI when indicated.', [ 'atmScreening' ] ],
            [ 'Age 75 years', 'Decide with the patient whether to continue screening.', [ 'atmForceManage' ] ],
            [
              'c.7271T>G or another high-risk variant',
              'Refer to a high-risk breast or genetics clinic for individualized prevention. c.7271T>G: annual MRI from age 30 years (eviQ); standard ATM risk models may underestimate risk. eviQ also advises considering bilateral risk-reducing mastectomy for c.7271T>G; CanRisk is validated only for truncating ATM variants.',
              [ 'atmEviq' ]
            ]
          ]
        },
        {
          title: 'Refer for pancreatic surveillance',
          decision: 'Discuss benefits and limitations before imaging.',
          actions: [
            [
              'Age 50 years, or 10 years before the youngest family diagnosis if earlier',
              'Refer to a high-risk pancreatic program; family history is not required (US). If chosen, the specialist arranges annual MRCP, endoscopic ultrasound, or both.',
              [ 'atmScreening' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'Preventive surgery is individualized, not automatic.',
          actions: [
            [
              'Risk-reduction consultation',
              'Discuss preventive medication and, with high individualized breast risk, surgical consultation. No routine ovarian removal for ATM alone; family history warrants specialist assessment.',
              [ 'atmAcmg', 'atm' ]
            ],
            [ 'Breast symptom or abnormal imaging', 'Diagnostic breast assessment.', [ 'breastDiagnosis' ] ],
            [
              'Cancer genetics',
              'Confirm the exact variant; test adult relatives at risk. Each child has a 50% chance of inheriting it. If both parents carry an ATM variant, discuss ataxia-telangiectasia risk.',
              [ 'atmEviq', 'ataxia' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Discuss prostate screening here; refer for pancreatic surveillance.',
      summary: 'Agree a PSA plan and track results.',
      steps: [
        {
          title: 'Agree the prostate screening plan',
          decision: 'Share the decision: benefits, false positives, and downstream tests.',
          actions: [
            [
              'Age 40 years onward',
              'Discuss annual PSA (US schedule). Confirm abnormal results; refer to urology as indicated.',
              [ 'atmScreening', 'atmAcmg' ]
            ],
            [
              'c.7271T>G',
              'Genetics review of the higher variant-specific prostate risk; the generic ATM estimate does not apply.',
              [ 'atm7271' ]
            ]
          ]
        },
        {
          title: 'Refer for pancreatic surveillance',
          decision: 'Discuss benefits and limitations before imaging.',
          actions: [
            [
              'Age 50 years, or 10 years before the youngest family diagnosis if earlier',
              'Refer to a high-risk pancreatic program; family history is not required (US). If chosen, the specialist arranges annual MRCP, endoscopic ultrasound, or both.',
              [ 'atmScreening' ]
            ]
          ]
        },
        {
          title: 'Act on findings; test family',
          decision: 'Use symptoms and family history.',
          actions: [
            [
              'Breast or nipple change',
              'Diagnostic assessment; the women’s MRI and mammography schedule does not apply.',
              [ 'breastDiagnosis', 'atmScreening' ]
            ],
            [
              'Cancer genetics',
              'Confirm the exact variant; test adult relatives at risk. Each child has a 50% chance of inheriting it. If both parents carry an ATM variant, discuss ataxia-telangiectasia risk.',
              [ 'atmEviq', 'ataxia' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Stomach, ovarian, and colorectal cancer and melanoma have no ATM-specific schedule; use population recommendations and family history. Routine ovarian screening (ultrasound, CA-125) is not recommended.',
    sources: [ 'atmScreening', 'atmForceManage' ]
  },
  otherGuidance: null,
  closingNote: 'With prior cancer, coordinate this plan with oncology.',
  details: [
    { title: 'Severity', text: 'Breast tumors are more often estrogen receptor-positive.', sources: [ 'atm' ] },
    {
      title: 'Association evidence',
      text: 'Female breast OR: population-based CARRIERS study. Other ORs: a cohort referred for hereditary cancer testing, adjusted for age, ancestry, and personal and family history. Stomach cancer OR 5.50 in a Japanese case-control study (10,426 cases, 38,153 controls). Ovarian, colorectal, melanoma, and male breast associations are less settled.',
      sources: [ 'atmBreastAssociation', 'atmAssociations', 'atmUsui', 'atm' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Heterozygosity alone is not a reason to avoid radiotherapy.',
      sources: [ 'atmAcmg', 'atmEviq' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. Biallelic variants (homozygous or compound heterozygous) can cause ataxia-telangiectasia; the plan above does not apply. Confirm with clinical genetics and refer to an experienced multidisciplinary team for neurologic, immune, pulmonary, and cancer assessment. Radiation sensitivity requires specialist imaging and treatment planning.',
    sources: [ 'ataxia' ]
  },
  notes: [
    'Breast, ovarian, and colorectal absolute risks are NCCN lifetime estimates (v1.2027 and v1.2026) read through the FORCE summary, not GeneReviews; population comparisons are approximate, not confirmed non-carrier controls. Pancreatic penetrance comes from pancreatic-cancer families and may not represent an unselected screening population. The breast range of 21–24% summarizes estimates, not a confidence interval.',
    'Screening here follows the US recommendations summarized in GeneReviews Table 4 (NCCN version 3.2026), with breast awareness, clinical breast examination, age-75 review, and the ovarian screening statement from the FORCE summary of NCCN v1.2027; the primary NCCN document was not independently accessed. A stomach OR of 4.27 previously shown could not be traced to a study and was removed. Review recommendations against the current guideline before clinical adoption.',
    'International guidance differs: eviQ uses individualized breast-risk thresholds, focuses pancreatic surveillance on carriers with pancreatic family history, and notes no proven benefit from prostate surveillance. These approaches are not combined into the US schedule.',
    'Figures are cumulative risk estimates, not remaining risk at the patient’s current age. Family history, exact variant, prior cancer, surgery, and organs present affect management. An unestablished lifetime risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'atmScreening', 'atmEviq', 'atmAcmg' ],
  sources: {
    atm: {
      title: 'ATM-related cancer predisposition',
      label: 'GeneReviews · ATM',
      url: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK623002/',
      type: 'Clinical reference · June 2026',
      note: 'Risk estimates, inheritance, and genotype-specific interpretation.'
    },
    atmBreastAssociation: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8127622/',
      type: 'Population-based case-control study',
      note: 'CARRIERS: female breast-cancer odds ratio for ATM variants, 1.82 (95% CI 1.46–2.27).'
    },
    atmAssociations: {
      title: 'Germline ATM variants and risks for multiple cancers',
      label: 'Hall et al. · 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8026745/',
      type: 'Clinical testing cohort',
      note: 'Adjusted odds ratios from 627,742 people referred for hereditary cancer testing; not lifetime penetrance estimates.'
    },
    atmScreening: {
      title: 'ATM-related cancer predisposition: recommended surveillance',
      label: 'GeneReviews · ATM surveillance',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK623002/table/atm-cpd.T.atmrelated_cancer_predispositi_3/?report=objectonly',
      type: 'Clinical reference · Table 4',
      note: 'US recommendations summarized from NCCN version 3.2026; primary NCCN text was not independently accessed.'
    },
    atmEviq: {
      title: 'ATM (monoallelic pathogenic variants): risk management',
      label: 'eviQ 1610 v11 · ATM management',
      url: 'https://www.eviq.org.au/cancer-genetics/adult/risk-management/1610-atm-monoallelic-pathogenic-variants-risk',
      type: 'Australian clinical guideline',
      note: 'Risk stratification, prevention, and international differences in surveillance.'
    },
    atmAcmg: {
      title: 'Management of individuals with heterozygous germline pathogenic variants in ATM',
      label: 'ACMG · ATM practice resource 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/39636577/',
      type: 'Clinical practice resource',
      note: 'Individualized risk assessment and management of ATM heterozygotes.'
    },
    atmPancreas: {
      title: 'Risk of pancreatic cancer among individuals with pathogenic variants in the ATM gene',
      label: 'Hsu et al. · JAMA Oncology 2021',
      url: 'https://jamanetwork.com/journals/jamaoncology/fullarticle/2783767',
      type: 'Family-based penetrance study',
      note: '130 pancreatic cancer families, predominantly European ancestry; pooled-sex estimate.'
    },
    atm7271: {
      title: 'Associations between ATM c.7271T>G and cancer risk',
      label: 'Mukhtar et al. · J Med Genet 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12418526/',
      type: 'UK Biobank and BCAC study',
      note: 'Variant-specific breast and prostate risk; not applicable to all ATM variants.'
    },
    atmForceRisk: {
      title: 'ATM: cancer risk',
      label: 'FORCE · NCCN v1.2027 ATM risk summary',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/atm/cancer-risk',
      type: 'Patient-advocacy summary of US guideline',
      note: 'Lifetime risks citing NCCN Breast/Ovarian/Pancreatic/Prostate v1.2027 and Colorectal/Endometrial/Esophageal/Gastric v1.2026: breast 21–24% (population 12.5%), ovarian 2–3% (1.1%), colorectal 5–10% (4%; more research needed), pancreatic 5–10% (1.7%).'
    },
    atmForceManage: {
      title: 'ATM: risk management',
      label: 'FORCE · NCCN v1.2027 ATM management summary',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/atm/risk-management',
      type: 'Patient-advocacy summary of US guideline',
      note: 'Breast awareness and clinical breast examination every 6–12 months from age 25 years; discuss MRI at 30–35 years; mammography from 40 years; discuss continuing at 75 years; TVUS and CA-125 ovarian screening not recommended.'
    },
    atmUsui: {
      title: 'Helicobacter pylori, homologous-recombination genes, and gastric cancer',
      label: 'Usui et al. · NEJM 2023',
      url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2211807',
      type: 'Case-control study',
      note: 'BioBank Japan, 10,426 gastric cancer cases and 38,153 controls; ATM OR 5.50. Confirmed through the ASCO Post summary; confidence interval not seen.'
    },
    ataxia: {
      title: 'Ataxia-telangiectasia',
      label: 'GeneReviews · Ataxia-telangiectasia',
      url: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK26468/',
      type: 'Clinical reference · September 2026',
      note: 'Biallelic ATM disease requires a distinct multidisciplinary pathway.'
    }
  }
};
