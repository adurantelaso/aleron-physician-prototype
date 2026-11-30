// VCL record for the Aleron genetic reference (Invitae 16001 panel). Heterozygous page.
export default {
  symbol: 'VCL',
  meta: {
    full: 'Vinculin',
    sub: 'Dilated cardiomyopathy',
    tags: 'Cardiomyopathy DCM Dilated Metavinculin Vinculin Heart failure Pediatric cardiomyopathy Loss of function HCM disputed'
  },
  genotype: 'Heterozygous',
  summary: 'Loss-of-function VCL variants raise dilated cardiomyopathy risk, mostly with childhood onset, but penetrance is low and one variant is often insufficient alone. Evidence for missense variants is weak, and the hypertrophic cardiomyopathy link is disputed.',
  table: {
    caption: 'Cardiomyopathy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'pen', label: 'Penetrance (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'dcm-lof',
        name: 'Dilated cardiomyopathy, loss-of-function variant',
        women: { pen: 'Not established', odds: '9.01', preliminary: true },
        men: { pen: 'Not established', odds: '9.01', preliminary: true }
      },
      {
        id: 'dcm-missense',
        name: 'Dilated cardiomyopathy, missense variant',
        women: { pen: 'Not established', odds: 'Not established' },
        men: { pen: 'Not established', odds: 'Not established' }
      },
      {
        id: 'hcm',
        name: 'Hypertrophic cardiomyopathy (ClinGen Disputed)',
        women: { pen: 'Not established', odds: 'Not established' },
        men: { pen: 'Not established', odds: 'Not established' }
      }
    ],
    note: 'OR: enrichment in DCM probands from diagnostic testing against gnomAD. All rows pool both sexes. † Few events: 13 DCM carriers.'
  },
  riskDetails: {
    notes: [
      'Evidence comes from referral cohorts enriched for familial and early-onset DCM; no unselected carrier has been followed forward.'
    ],
    sections: [
      {
        title: 'Dilated cardiomyopathy, loss-of-function variant',
        rows: [
          {
            label: 'Women',
            text: 'OR 9.01 (95% CI 4.93–16.45; sexes pooled): 13 of 3,118 DCM probands against 58 of 125,297 in gnomAD; across all 18,135 people tested for cardiomyopathy, 30 carriers (OR 3.57, 95% CI 2.30–5.55). 89.5% (17 of 19) of carriers with DCM had onset before age 20 years, about half in infancy. Referral cohort: truncating variants in 0.8% of DCM patients against 0.03% of ExAC (P = 2.5×10⁻⁵); no enrichment in unselected adult DCM; all 5 carriers with known onset under 18 years.'
          },
          {
            label: 'Men',
            text: 'OR 9.01 (95% CI 4.93–16.45; sexes pooled): 13 of 3,118 DCM probands against 58 of 125,297 in gnomAD; across all 18,135 people tested for cardiomyopathy, 30 carriers (OR 3.57, 95% CI 2.30–5.55). 89.5% (17 of 19) of carriers with DCM had onset before age 20 years, about half in infancy. Referral cohort: truncating variants in 0.8% of DCM patients against 0.03% of ExAC (P = 2.5×10⁻⁵); no enrichment in unselected adult DCM; all 5 carriers with known onset under 18 years.'
          },
          {
            label: 'Penetrance',
            text: 'Not established; in families the variant alone was insufficient to cause cardiomyopathy.'
          }
        ],
        sources: [ 'vclHawley', 'vclMazzarotto', 'vclClingenDcm' ]
      },
      {
        title: 'Dilated cardiomyopathy, missense variant',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Not established; ClinGen scored only one recurrent missense variant (3 unrelated probands). Metavinculin-region p.Arg975Trp is reported in both DCM and HCM.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Not established; ClinGen scored only one recurrent missense variant (3 unrelated probands). Metavinculin-region p.Arg975Trp is reported in both DCM and HCM.'
          }
        ],
        sources: [ 'vclClingenDcm', 'vclClingenHcm' ]
      },
      {
        title: 'Hypertrophic cardiomyopathy (ClinGen Disputed)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Downgraded to disputed in May 2023: the two original HCM missense variants are too common in gnomAD to cause disease.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Downgraded to disputed in May 2023: the two original HCM missense variants are too common in gnomAD to cause disease.'
          }
        ],
        sources: [ 'vclClingenHcm' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the variant type and screen the heart here; refer changes to cardiology.',
      summary: 'Most VCL disease appears in children, so screen them.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'The evidence depends on whether the variant removes the protein.',
          actions: [
            [
              'Nonsense, frameshift, or canonical splice variant',
              'The class with case-control DCM evidence. Counsel that risk is raised but penetrance is low.',
              [ 'vclHawley', 'vclMazzarotto', 'vclClingenDcm' ]
            ],
            [
              'Pathogenic or likely pathogenic missense or in-frame variant',
              'Ask the laboratory what supports the classification (segregation, recurrence, functional data) and about reclassification; still complete baseline screening.',
              [ 'vclClingenDcm', 'vclHrs2022' ]
            ],
            [
              'Report names hypertrophic cardiomyopathy',
              'Ask which condition the variant was classified for; do not treat it as an HCM diagnosis.',
              [ 'vclClingenHcm' ]
            ]
          ]
        },
        {
          title: 'Order the baseline heart evaluation',
          decision: 'A normal adult study is reassuring but does not end follow-up.',
          actions: [
            [
              'At result',
              '12-lead ECG and transthoracic echocardiogram with LV end-diastolic dimension and LVEF in %.',
              [ 'vclDcmFamily', 'vclClingenDcm' ]
            ],
            [
              'At result',
              'Take a three-generation history of cardiomyopathy, childhood or adult heart failure, transplant, and sudden or unexplained death at 50 years or younger.',
              [ 'vclDcmFamily' ]
            ],
            [
              'At result (baseline), or inconclusive echocardiogram',
              'Consider contrast-enhanced cardiac MRI to detect early disease (ESC 2023, class IIa).',
              [ 'vclEscComment', 'vclDcmFamily' ]
            ],
            [
              'Breathlessness, reduced exercise tolerance, palpitations, or syncope',
              'Repeat ECG and echocardiogram and refer to cardiology now.',
              [ 'vclDcmFamily' ]
            ]
          ]
        },
        {
          title: 'Schedule repeat screening',
          decision: 'No VCL-specific interval exists; record the next due date.',
          actions: [
            [
              'Adult with normal studies',
              'ECG and echocardiogram about every 3 years; yearly under age 40 years, with ECG or structural findings, sudden death or severe heart failure in the family, or within 5 years of a relative’s age at presentation.',
              [ 'vclDcmFamily' ]
            ],
            [
              'Exercise and lifestyle',
              'No exercise restriction (that covers LMNA, TMEM43, and FLNC). Advise avoiding excessive alcohol.',
              [ 'vclDcmFamily', 'vclEscComment' ]
            ],
            [
              'Planning pregnancy or pregnant',
              'Before conception, offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025). Arrange cardiac evaluation during pregnancy and after delivery; DCM has developed in pregnancy in some DCM-gene carriers.',
              [ 'vclEscPregnancy2025', 'vclDcmFamily' ]
            ],
            [
              'No phenotype',
              'Do not start preventive heart-failure therapy; no benefit is shown.',
              [ 'vclEsc2023' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and treatment',
          decision: 'Carry the cardiology plan forward here.',
          actions: [
            [
              'At result',
              'Refer to inherited cardiomyopathy cardiology and genetic counseling.',
              [ 'vclHrs2022', 'vclDcmFamily' ]
            ],
            [
              'LV dilation or reduced LVEF',
              'Refer to heart failure cardiology for guideline-directed therapy and defibrillator evaluation; VCL is not a high-risk genotype for a defibrillator above LVEF 35%.',
              [ 'vclEscComment', 'vclDcmFamily' ]
            ],
            [
              'Infant or child with DCM',
              'Pediatric cardiology manages it. In 6 infants, LV function normalized in 5 by a median age of 2.7 years on heart-failure medication; 1 needed transplantation.',
              [ 'vclZahavich' ]
            ]
          ]
        },
        {
          title: 'Test relatives, children first',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Children of a carrier',
              'Offer testing through pediatric cardiology and genetics, with ECG and echocardiogram for carriers; start age and interval by shared decision.',
              [ 'vclDcmFamily', 'vclHawley' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer testing with counseling and a baseline ECG and echocardiogram; explain the variant alone is often insufficient. Relatives who test negative need no ongoing screening.',
              [ 'vclHrs2022', 'vclDcmFamily', 'vclHawley' ]
            ],
            [
              'Missense variant with weak support',
              'Screen first-degree relatives clinically; defer predictive testing until genetics advises on the classification.',
              [ 'vclDcmFamily', 'vclClingenDcm' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the variant type and screen the heart here; refer changes to cardiology.',
      summary: 'Most VCL disease appears in children, so screen them.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'The evidence depends on whether the variant removes the protein.',
          actions: [
            [
              'Nonsense, frameshift, or canonical splice variant',
              'The class with case-control DCM evidence. Counsel that risk is raised but penetrance is low.',
              [ 'vclHawley', 'vclMazzarotto', 'vclClingenDcm' ]
            ],
            [
              'Pathogenic or likely pathogenic missense or in-frame variant',
              'Ask the laboratory what supports the classification (segregation, recurrence, functional data) and about reclassification; still complete baseline screening.',
              [ 'vclClingenDcm', 'vclHrs2022' ]
            ],
            [
              'Report names hypertrophic cardiomyopathy',
              'Ask which condition the variant was classified for; do not treat it as an HCM diagnosis.',
              [ 'vclClingenHcm' ]
            ]
          ]
        },
        {
          title: 'Order the baseline heart evaluation',
          decision: 'A normal adult study is reassuring but does not end follow-up.',
          actions: [
            [
              'At result',
              '12-lead ECG and transthoracic echocardiogram with LV end-diastolic dimension and LVEF in %.',
              [ 'vclDcmFamily', 'vclClingenDcm' ]
            ],
            [
              'At result',
              'Take a three-generation history of cardiomyopathy, childhood or adult heart failure, transplant, and sudden or unexplained death at 50 years or younger.',
              [ 'vclDcmFamily' ]
            ],
            [
              'At result (baseline), or inconclusive echocardiogram',
              'Consider contrast-enhanced cardiac MRI to detect early disease (ESC 2023, class IIa).',
              [ 'vclEscComment', 'vclDcmFamily' ]
            ],
            [
              'Breathlessness, reduced exercise tolerance, palpitations, or syncope',
              'Repeat ECG and echocardiogram and refer to cardiology now.',
              [ 'vclDcmFamily' ]
            ]
          ]
        },
        {
          title: 'Schedule repeat screening',
          decision: 'No VCL-specific interval exists; record the next due date.',
          actions: [
            [
              'Adult with normal studies',
              'ECG and echocardiogram about every 3 years; yearly under age 40 years, with ECG or structural findings, sudden death or severe heart failure in the family, or within 5 years of a relative’s age at presentation.',
              [ 'vclDcmFamily' ]
            ],
            [
              'Exercise and lifestyle',
              'No exercise restriction (that covers LMNA, TMEM43, and FLNC). Advise avoiding excessive alcohol.',
              [ 'vclDcmFamily', 'vclEscComment' ]
            ],
            [
              'No phenotype',
              'Do not start preventive heart-failure therapy; no benefit is shown.',
              [ 'vclEsc2023' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and treatment',
          decision: 'Carry the cardiology plan forward here.',
          actions: [
            [
              'At result',
              'Refer to inherited cardiomyopathy cardiology and genetic counseling.',
              [ 'vclHrs2022', 'vclDcmFamily' ]
            ],
            [
              'LV dilation or reduced LVEF',
              'Refer to heart failure cardiology for guideline-directed therapy and defibrillator evaluation; VCL is not a high-risk genotype for a defibrillator above LVEF 35%.',
              [ 'vclEscComment', 'vclDcmFamily' ]
            ],
            [
              'Infant or child with DCM',
              'Pediatric cardiology manages it. In 6 infants, LV function normalized in 5 by a median age of 2.7 years on heart-failure medication; 1 needed transplantation.',
              [ 'vclZahavich' ]
            ]
          ]
        },
        {
          title: 'Test relatives, children first',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Children of a carrier',
              'Offer testing through pediatric cardiology and genetics, with ECG and echocardiogram for carriers; start age and interval by shared decision.',
              [ 'vclDcmFamily', 'vclHawley' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer testing with counseling and a baseline ECG and echocardiogram; explain the variant alone is often insufficient. Relatives who test negative need no ongoing screening.',
              [ 'vclHrs2022', 'vclDcmFamily', 'vclHawley' ]
            ],
            [
              'Missense variant with weak support',
              'Screen first-degree relatives clinically; defer predictive testing until genetics advises on the classification.',
              [ 'vclDcmFamily', 'vclClingenDcm' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Hypertrophic cardiomyopathy has no VCL-specific screening; the surveillance echocardiogram would show hypertrophy.',
    sources: [ 'vclClingenHcm' ]
  },
  otherGuidance: null,
  closingNote: 'If DCM is diagnosed, the heart failure team sets the schedule and therapy.',
  details: [
    {
      title: 'Severity',
      text: 'Mostly a disease of infancy and childhood; infant DCM often recovered on medication. Adult-onset risk with a normal heart is not established.',
      sources: [ 'vclHawley', 'vclZahavich' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: strong for dominant DCM (upgraded from moderate, August 2024), needing more experimental evidence for definitive; HCM disputed (May 2023). Moderate-evidence gene for first-tier DCM testing (HRS/EHRA 2022).',
      sources: [ 'vclClingenDcm', 'vclClingenHcm', 'vclHrs2022' ]
    },
    {
      title: 'Vinculin and metavinculin',
      text: 'Metavinculin, the longer form including exon 19, is expressed in heart and smooth muscle. Early DCM reports involved metavinculin-specific variants; stronger recent evidence is for whole-gene loss of function.',
      sources: [ 'vclClingenDcm', 'vclClingenHcm' ]
    },
    {
      title: 'If DCM develops',
      text: 'Heart failure guidelines apply; defibrillator decisions follow LVEF and clinical risk.',
      sources: [ 'vclEscComment', 'vclDcmFamily' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic VCL condition is established. A second variant in VCL or another cardiomyopathy gene may change risk, unquantified. Refer to clinical genetics and a cardiomyopathy center, and test both parental lines.',
    sources: [ 'vclHawley', 'vclClingenDcm' ]
  },
  notes: [
    'No guideline is written for VCL. Screening and family guidance follow the 2025 ESC clinical consensus statement on the care of DCM families, read in full through Europe PMC, which applies the 2023 ESC cardiomyopathy guideline. That guideline was read only in part (the publisher page truncates and its recommendation tables are images); its MRI, defibrillator, and exercise points come from a Revista Española de Cardiología commentary and the consensus. GeneReviews DCM overview sat behind an NCBI bot check; only its summary was read.',
    'The odds ratio and pediatric-onset share come from the Hawley et al. full text (Table 1 and results, PMC7714388); 2 of the 32 probands were excluded from the all-phenotype comparison, which counts 30. The infant recovery series was also read as an abstract. All evidence is from referral or diagnostic-laboratory cohorts, which overstate risk for a carrier found by panel testing.',
    'This page assumes a pathogenic or likely pathogenic VCL variant; a variant of uncertain significance does not establish VCL cardiomyopathy. Figures are point estimates in selected cohorts, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'vclDcmFamily', 'vclEsc2023', 'vclEscComment', 'vclGeneReviewsDcm', 'vclHawley', 'vclZahavich' ],
  sources: {
    vclClingenDcm: {
      title: 'VCL and dilated cardiomyopathy 1W: gene-disease validity curation',
      label: 'ClinGen · VCL DCM, Strong',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_2d46699a-5f8c-460d-9233-bec4e2ecf560-2026-03-04T170000.000Z',
      type: 'Expert panel curation',
      note: 'DCM GCEP: Strong (from Moderate; approved August 9, 2024; listed March 2026). Case-level evidence mostly from loss-of-function variants; enrichment of truncating variants in two large cohorts; isolated missense variants not scored; knockout mice develop progressive LV dilation.'
    },
    vclClingenHcm: {
      title: 'VCL and hypertrophic cardiomyopathy: gene-disease validity curation',
      label: 'ClinGen · VCL HCM, Disputed 2023',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_27365fd2-1203-4e2b-8830-3277e965d8bc-2023-05-10T160000.000Z',
      type: 'Expert panel curation',
      note: 'Hereditary Cardiovascular Disease GCEP, May 10, 2023: Disputed (from Limited). Two originally reported missense variants exceed the gnomAD frequency cutoff; p.Arg975Trp seen in both HCM and DCM; metavinculin expressed only in smooth and cardiac muscle.'
    },
    vclHawley: {
      title: 'An assessment of the role of vinculin loss of function variants in inherited cardiomyopathy',
      label: 'Hawley et al. · Hum Mutat 2020',
      url: 'https://doi.org/10.1002/humu.24061',
      type: 'Multilaboratory case series and family study',
      note: 'Full text read (PMC7714388). 32 probands with VCL loss-of-function variants; Table 1: 13 of 3,118 DCM probands versus 58 of 125,297 gnomAD individuals, OR 9.01 (95% CI 4.93–16.45); 30 of 18,135 referred probands, OR 3.57 (95% CI 2.30–5.55); onset before 20 years in 89.5% (17) of DCM probands, infantile in 52.6% (10), and in 68.8% (22) of all probands; heterozygous loss of function insufficient alone but contributes to risk; lower penetrance.'
    },
    vclMazzarotto: {
      title: 'Reevaluating the genetic contribution of monogenic dilated cardiomyopathy',
      label: 'Mazzarotto et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7004454/',
      type: 'Case-control burden study',
      note: 'Read through Europe PMC; the results table is an image. Truncating VCL variants in 0.8% of a DCM referral cohort versus 0.03% of ExAC (P = 2.5×10⁻⁵), not in an unselected adult cohort; all 5 carriers with known onset were under 18 years.'
    },
    vclZahavich: {
      title: 'Heart failure with recovered ejection fraction in patients with vinculin loss-of-function variants',
      label: 'Zahavich et al. · J Cardiovasc Transl Res 2023',
      url: 'https://doi.org/10.1007/s12265-023-10421-6',
      type: 'Case series',
      note: 'Abstract read. Six infants with DCM and VCL loss-of-function variants, median age at diagnosis 2 months, median LVEF 24%; 5 normalized LV function by a median age of 2.7 years; 1 transplant.'
    },
    vclDcmFamily: {
      title: 'Clinical care of family members of patients with dilated cardiomyopathy: a clinical consensus statement of the ESC Heart Failure Association and others',
      label: 'ESC HFA consensus · DCM families 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12614981/',
      type: 'European clinical consensus statement',
      note: 'Verdonschot et al., Eur Heart J 2025. Read in full through Europe PMC. Baseline ECG and imaging for first-degree relatives; yearly versus 3-yearly follow-up of genotype-positive relatives by age, findings, genotype, family presentation, and age of onset (Table 5); high-risk arrhythmic genes; exercise restriction only for LMNA, TMEM43, FLNC; avoid excessive alcohol; pregnancy evaluation; shared decision-making on pediatric screening.'
    },
    vclHrs2022: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'EHRA/HRS · Genetic testing consensus 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Wilde et al., Europace 2022;24:1307. Read through Europe PMC. VCL among moderate-evidence genes that may be included in first-tier DCM testing; cascade testing of relatives with release of noncarriers; a VUS should not be used for cascade testing.'
    },
    vclEscComment: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · ESC 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Secondary summary of European guideline',
      note: 'CMR in genotype-positive, phenotype-negative relatives (IIa B); ICD above LVEF 35% for high-risk genotypes (FLNC, RBM20, LMNA, PLN, DSP, TMEM43); low-to-moderate exercise (I C).'
    },
    vclEscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above.'
    },
    vclEsc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC · Cardiomyopathies 2023',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Arbelo et al., Eur Heart J 2023;44:3503. Read in part; recommendation tables are images and the page text truncates. Section 6.10.2.1: no evidence for preventive heart-failure therapy in non-affected carriers.'
    },
    vclGeneReviewsDcm: {
      title: 'Dilated cardiomyopathy overview',
      label: 'GeneReviews · DCM overview',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1309/',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC (PMID 20301486); full text behind an NCBI bot check and not read.'
    }
  }
};
