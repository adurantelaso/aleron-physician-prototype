// KCNE1 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// Dominant LQT5 has Limited ClinGen evidence; the page treats a single variant as a low-penetrance QT risk.
export default {
  symbol: 'KCNE1',
  meta: {
    full: 'Potassium voltage-gated channel subfamily E regulatory subunit 1',
    sub: 'LQT5 and drug-induced long QT',
    tags: 'LQTS LQT5 long QT syndrome drug-induced long QT acquired long QT torsades QTc D85N Jervell Lange-Nielsen JLN2 deafness channelopathy'
  },
  genotype: 'Heterozygous',
  summary: 'One KCNE1 variant is a low-penetrance QT risk, not established long QT syndrome; ClinGen rates dominant LQT5 as Limited. The clearer risks are drug-induced QT prolongation and, with two affected copies, Jervell and Lange-Nielsen syndrome type 2.',
  table: {
    caption: 'QT and arrhythmia risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'pen', label: 'Carriers affected (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'qtc',
        name: 'QTc above 460 ms on first ECG',
        women: { pen: '20.7%', odds: 'Not established' },
        men: { pen: '20.7%', odds: 'Not established' }
      },
      {
        id: 'event',
        name: 'Definite arrhythmic event',
        women: { pen: '1.4%', odds: 'Not established' },
        men: { pen: '1.4%', odds: 'Not established' }
      },
      {
        id: 'dilqts',
        name: 'Drug-induced torsades de pointes (p.Asp85Asn only)',
        women: { pen: 'Not established', odds: '9.0', preliminary: true },
        men: { pen: 'Not established', odds: '9.0', preliminary: true }
      }
    ],
    note: '140 genotype-positive relatives found by family testing; follow-up length not stated. All rows pool both sexes. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Relatives were found through affected probands, so the sample is family-based; no population-based estimate exists. The 32 study variants are 238 times more common in gnomAD (0.238%) than expected LQT5 prevalence (0.001%), consistent with low penetrance.'
    ],
    sections: [
      {
        title: 'QTc above 460 ms on the first ECG',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 20.7% (29 of 140) of relatives. Mean QTc 441.8 ms (SD 30.9 ms) in relatives against 476.9 ms (SD 38.6 ms) in 89 probands. No sex-specific figures.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 20.7% (29 of 140) of relatives. Mean QTc 441.8 ms (SD 30.9 ms) in relatives against 476.9 ms (SD 38.6 ms) in 89 probands. No sex-specific figures.'
          }
        ],
        sources: [ 'kcne1Roberts' ]
      },
      {
        title: 'Definite arrhythmic event',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Appropriate ICD shock, aborted cardiac arrest, or sudden cardiac death: 2 of 140 relatives (1.4%) against 15 of 89 probands (16.9%); adjusted HR, probands against relatives, 11.6 (95% CI 2.6–52.2). Follow-up length not stated.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Appropriate ICD shock, aborted cardiac arrest, or sudden cardiac death: 2 of 140 relatives (1.4%) against 15 of 89 probands (16.9%); adjusted HR, probands against relatives, 11.6 (95% CI 2.6–52.2). Follow-up length not stated.'
          }
        ],
        sources: [ 'kcne1Roberts' ]
      },
      {
        title: 'Drug-induced torsades de pointes',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: p.Asp85Asn (rs1805128) OR 9.0 (95% CI 3.5–22.9); candidate-gene case-control study of 176 European-ancestry patients. Allele in 8.6% of cases, 2.9% of drug-exposed controls without marked QT lengthening, and 1.8% of population controls; validation set 3.5% against 1.4%. Preliminary: one study, weaker validation.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: p.Asp85Asn (rs1805128) OR 9.0 (95% CI 3.5–22.9); candidate-gene case-control study of 176 European-ancestry patients. Allele in 8.6% of cases, 2.9% of drug-exposed controls without marked QT lengthening, and 1.8% of population controls; validation set 3.5% against 1.4%. Preliminary: one study, weaker validation.'
          }
        ],
        sources: [ 'kcne1Kaab', 'kcne1ValidityLqt5', 'kcne1Wilde' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Check the ECG and keep prescriptions QT-safe; refer findings.',
      summary: 'Treat as a low-penetrance QT risk, not confirmed LQTS.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Do not start LQTS treatment on this genotype alone.',
          actions: [
            [
              'p.Asp85Asn (D85N)',
              'Treat as a susceptibility allele for drug-induced QT prolongation.',
              [ 'kcne1Wilde', 'kcne1Kaab' ]
            ],
            [
              'Two KCNE1 variants, or congenital hearing loss',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use this single-copy plan. Check hearing. Two variants confirmed: refer to an inherited arrhythmia center and manage as LQTS; with congenital hearing loss this is Jervell and Lange-Nielsen syndrome type 2. Congenital hearing loss with one variant: still refer to an inherited arrhythmia center to assess for Jervell and Lange-Nielsen syndrome.',
              [ 'kcne1Wilde', 'kcne1Roberts', 'kcne1Jlns', 'kcne1ValidityLqt5' ]
            ],
            [
              'Any other pathogenic or likely pathogenic variant',
              'Assess with an ECG; about 1 in 5 genotype-positive relatives had a QTc above 460 ms.',
              [ 'kcne1Roberts', 'kcne1ValidityLqt5' ]
            ]
          ]
        },
        {
          title: 'Measure the QTc and electrolytes',
          decision: 'The finding, not the genotype, decides referral.',
          actions: [
            [
              'At result',
              'Obtain a 12-lead ECG with the QTc measured by hand (Bazett), repeated on a second ECG. Check potassium, magnesium, and calcium.',
              [ 'kcne1Hrs2013', 'kcne1Balestra' ]
            ],
            [
              'QTc 480 ms or more on repeated ECGs, 460 ms or more with unexplained syncope, or arrhythmic symptoms',
              'Refer to an inherited arrhythmia clinic for Holter and exercise testing. Clinically diagnosed LQTS is managed as LQTS, with a beta-blocker chosen by the clinic.',
              [ 'kcne1Wang', 'kcne1Balestra', 'kcne1Hrs2013' ]
            ],
            [
              'Family history of LQTS or unexplained sudden death, or prior drug-induced torsades',
              'Refer to cardiac genetics. After drug-induced torsades under age 40 years with a QTc off the drug above 450 ms, test KCNQ1, KCNH2, SCN5A, KCNE1, and KCNE2.',
              [ 'kcne1Wilde' ]
            ]
          ]
        },
        {
          title: 'Keep prescriptions QT-safe',
          decision: 'Flag drug-induced QT risk in the chart.',
          actions: [
            [
              'Every new prescription',
              'Check CredibleMeds and prefer a drug without known QT risk.',
              [ 'kcne1CredibleMeds', 'kcne1Wilde' ]
            ],
            [
              'Essential QT-prolonging drug',
              'Obtain an ECG before and after starting. Drug-induced LQTS is a QTc above 500 ms or a rise of 60–70 ms from baseline. If the QTc exceeds 500 ms or rises 60 ms or more, stop or switch the drug, correct potassium and magnesium, and seek cardiology advice.',
              [ 'kcne1Wilde', 'kcne1Drew' ]
            ],
            [
              'Vomiting, diarrhea, or diuretic use',
              'Correct low potassium and magnesium promptly.',
              [ 'kcne1Wilde' ]
            ]
          ]
        },
        {
          title: 'Test the family, plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Relatives who may receive QT-prolonging drugs',
              'Consider testing for the familial variant (expert opinion).',
              [ 'kcne1Wilde' ]
            ],
            [
              'Relatives of a patient with clinical LQTS',
              'Offer a 12-lead ECG and variant-specific testing through the arrhythmia or genetics service.',
              [ 'kcne1Wilde' ]
            ],
            [
              'Partner also carries a pathogenic loss-of-function KCNE1 variant (not p.Asp85Asn)',
              'Each child has a 1 in 4 chance of two affected copies and Jervell and Lange-Nielsen syndrome type 2 with congenital deafness, usually milder than the KCNQ1 form. Offer preconception counseling. p.Asp85Asn is a common drug-susceptibility allele (1.8% of population controls) and does not carry this risk on its own.',
              [ 'kcne1Jlns', 'kcne1Roberts', 'kcne1Kaab' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Check the ECG and keep prescriptions QT-safe; refer findings.',
      summary: 'Treat as a low-penetrance QT risk, not confirmed LQTS.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Do not start LQTS treatment on this genotype alone.',
          actions: [
            [
              'p.Asp85Asn (D85N)',
              'Treat as a susceptibility allele for drug-induced QT prolongation.',
              [ 'kcne1Wilde', 'kcne1Kaab' ]
            ],
            [
              'Two KCNE1 variants, or congenital hearing loss',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use this single-copy plan. Check hearing. Two variants confirmed: refer to an inherited arrhythmia center and manage as LQTS; with congenital hearing loss this is Jervell and Lange-Nielsen syndrome type 2. Congenital hearing loss with one variant: still refer to an inherited arrhythmia center to assess for Jervell and Lange-Nielsen syndrome.',
              [ 'kcne1Wilde', 'kcne1Roberts', 'kcne1Jlns', 'kcne1ValidityLqt5' ]
            ],
            [
              'Any other pathogenic or likely pathogenic variant',
              'Assess with an ECG; about 1 in 5 genotype-positive relatives had a QTc above 460 ms.',
              [ 'kcne1Roberts', 'kcne1ValidityLqt5' ]
            ]
          ]
        },
        {
          title: 'Measure the QTc and electrolytes',
          decision: 'The finding, not the genotype, decides referral.',
          actions: [
            [
              'At result',
              'Obtain a 12-lead ECG with the QTc measured by hand (Bazett), repeated on a second ECG. Check potassium, magnesium, and calcium.',
              [ 'kcne1Hrs2013', 'kcne1Balestra' ]
            ],
            [
              'QTc 480 ms or more on repeated ECGs, 460 ms or more with unexplained syncope, or arrhythmic symptoms',
              'Refer to an inherited arrhythmia clinic for Holter and exercise testing. Clinically diagnosed LQTS is managed as LQTS, with a beta-blocker chosen by the clinic.',
              [ 'kcne1Wang', 'kcne1Balestra', 'kcne1Hrs2013' ]
            ],
            [
              'Family history of LQTS or unexplained sudden death, or prior drug-induced torsades',
              'Refer to cardiac genetics. After drug-induced torsades under age 40 years with a QTc off the drug above 440 ms, test KCNQ1, KCNH2, SCN5A, KCNE1, and KCNE2.',
              [ 'kcne1Wilde' ]
            ]
          ]
        },
        {
          title: 'Keep prescriptions QT-safe',
          decision: 'Flag drug-induced QT risk in the chart.',
          actions: [
            [
              'Every new prescription',
              'Check CredibleMeds and prefer a drug without known QT risk.',
              [ 'kcne1CredibleMeds', 'kcne1Wilde' ]
            ],
            [
              'Essential QT-prolonging drug',
              'Obtain an ECG before and after starting. Drug-induced LQTS is a QTc above 500 ms or a rise of 60–70 ms from baseline. If the QTc exceeds 500 ms or rises 60 ms or more, stop or switch the drug, correct potassium and magnesium, and seek cardiology advice.',
              [ 'kcne1Wilde', 'kcne1Drew' ]
            ],
            [
              'Vomiting, diarrhea, or diuretic use',
              'Correct low potassium and magnesium promptly.',
              [ 'kcne1Wilde' ]
            ]
          ]
        },
        {
          title: 'Test the family, plan pregnancy',
          decision: 'Each child has a 50% chance of inheriting the variant.',
          actions: [
            [
              'Relatives who may receive QT-prolonging drugs',
              'Consider testing for the familial variant (expert opinion).',
              [ 'kcne1Wilde' ]
            ],
            [
              'Relatives of a patient with clinical LQTS',
              'Offer a 12-lead ECG and variant-specific testing through the arrhythmia or genetics service.',
              [ 'kcne1Wilde' ]
            ],
            [
              'Partner also carries a pathogenic loss-of-function KCNE1 variant (not p.Asp85Asn)',
              'Each child has a 1 in 4 chance of two affected copies and Jervell and Lange-Nielsen syndrome type 2 with congenital deafness, usually milder than the KCNQ1 form. Offer preconception counseling. p.Asp85Asn is a common drug-susceptibility allele (1.8% of population controls) and does not carry this risk on its own.',
              [ 'kcne1Jlns', 'kcne1Roberts', 'kcne1Kaab' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No routine Holter, echocardiogram, or repeat-ECG schedule for a single variant with a normal QTc.',
    sources: [ 'kcne1Roberts', 'kcne1ValidityLqt5' ]
  },
  otherGuidance: null,
  closingNote: 'If LQTS is diagnosed, the KCNQ1 and KCNH2 plans guide care and the arrhythmia clinic sets treatment.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen downgraded dominant LQT5 from Moderate to Limited in December 2020, and a 2020 international reappraisal listed KCNE1 among nine genes with limited or disputed LQTS evidence. ClinGen has curated KCNE1 only for dominant LQT5 (Limited); the Definitive Jervell and Lange-Nielsen and Strong acquired-LQTS ratings come from the 2022 consensus. KCNE1 explains under 1% of LQTS.',
      sources: [ 'kcne1ValidityLqt5', 'kcne1Adler', 'kcne1Wilde' ]
    },
    {
      title: 'Severity',
      text: 'Probands, found through symptoms or a long QTc, had a 16.9% event rate; a carrier with either is higher risk.',
      sources: [ 'kcne1Roberts' ]
    },
    {
      title: 'Testing guidance',
      text: 'KCNE1 testing may be performed in high-probability clinical LQTS and should be offered in Jervell and Lange-Nielsen syndrome. Limited-evidence genes should not be tested at intermediate LQTS probability.',
      sources: [ 'kcne1Wilde' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan. Two affected copies cause Jervell and Lange-Nielsen syndrome type 2: congenital sensorineural deafness with QT prolongation. Refer to an inherited arrhythmia center at diagnosis and manage as LQTS. KCNE1 causes under 10% of cases and runs milder than the KCNQ1 form: 2 of 19 (10.5%) had a definite arrhythmic event, not significantly different from heterozygotes (HR 1.7, 95% CI 0.3–10.8). Each further child of two carrier parents has a 1 in 4 chance.',
    sources: [ 'kcne1Roberts', 'kcne1Jlns', 'kcne1Wilde' ]
  },
  notes: [
    'ClinGen’s Limited rating means the gene-disease link is not established for dominant LQTS. This page therefore follows the clinical findings: QT-drug avoidance for everyone with the variant, and LQTS treatment only after a clinical LQTS diagnosis by an arrhythmia clinic. That threshold is a proposed approach drawn from the 2022 genetic testing consensus and the LQT5 cohort, not a guideline schedule for KCNE1 carriers.',
    'Diagnostic thresholds follow the 2022 ESC ventricular arrhythmia guideline (QTc 480 ms or more, or 460 ms with arrhythmic syncope), read through two published reviews because the recommendation tables are images, and the 2013 HRS/EHRA/APHRS consensus (QTc 500 ms or more), read in full. The KCNE1 primary studies were read as abstracts. GeneReviews Long QT Syndrome Overview was not read because of a bot check.',
    'Invitae reports only pathogenic and likely pathogenic variants. Whether p.Asp85Asn appears on a given report depends on the laboratory’s classification; ClinGen scored it as weak evidence and does not call it disease-causing.',
    'Figures are proportions from family-based cohorts, not remaining risk at the patient’s current age, and an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'kcne1ValidityLqt5', 'kcne1Wilde', 'kcne1Roberts', 'kcne1Wang', 'kcne1Balestra', 'kcne1Hrs2013' ],
  sources: {
    kcne1ValidityLqt5: {
      title: 'ClinGen gene-disease validity curation: KCNE1 and long QT syndrome 5',
      label: 'ClinGen · KCNE1 LQT5 curation 2020',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_957550ae-d91c-49e7-be7c-ff5a13faa3ff-2020-12-15T002142.973Z',
      type: 'Gene curation',
      note: 'Evidence summary read. Limited, December 15, 2020, modified from Moderate; strong evidence for acquired LQTS, limited for unprovoked LQTS; homozygous and compound heterozygous cases in Jervell and Lange-Nielsen syndrome with unaffected carrier relatives; p.Asp85Asn scored 0.5 points.'
    },
    kcne1Adler: {
      title: 'An international, multicentered, evidence-based reappraisal of genes reported to cause congenital long QT syndrome',
      label: 'Adler et al. · Circulation 2020',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.119.043132',
      type: 'Gene curation study',
      note: 'Abstract read. KCNE1 was one of nine genes with limited or disputed evidence; such variants should not be used for clinical decisions without new evidence.'
    },
    kcne1Roberts: {
      title: 'An international multicenter evaluation of type 5 long QT syndrome: a low penetrant primary arrhythmic condition',
      label: 'Roberts et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7035205/',
      type: 'Multicenter cohort study',
      note: 'Abstract read. 89 probands and 140 genotype-positive relatives with heterozygous KCNE1 variants, plus 19 with Jervell and Lange-Nielsen syndrome type 2: ECG penetrance 20.7% in relatives; definite arrhythmic events 16.9% of probands vs 1.4% of relatives (HR 11.6); 10.5% in the type 2 syndrome; gnomAD prevalence 238-fold above expected.'
    },
    kcne1Kaab: {
      title: 'A large candidate gene survey identifies the KCNE1 D85N polymorphism as a possible modulator of drug-induced torsades de pointes',
      label: 'Kääb et al. · Circ Cardiovasc Genet 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3288202/',
      type: 'Case-control study',
      note: 'Abstract read. 176 drug-induced torsades cases vs drug-exposed and population controls: p.Asp85Asn OR 9.0 (95% CI 3.5–22.9); allele in 8.6% of cases and 1.8% of population controls.'
    },
    kcne1Wilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Genetic testing consensus 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Europace 2022. Read in full through Europe PMC. KCNE1 gene table entry (under 1% of LQTS; Strong for acquired LQTS; Definitive for JLNS); testing in high-probability LQTS and JLNS; acquired LQTS definition and testing criteria; reporting of p.Asp85Asn; cascade screening when QT drugs may be prescribed; milder KCNE1 JLNS.'
    },
    kcne1Hrs2013: {
      title: 'Executive summary: HRS/EHRA/APHRS expert consensus statement on the diagnosis and management of patients with inherited primary arrhythmia syndromes',
      label: 'HRS/EHRA/APHRS · Inherited arrhythmias 2013',
      url: 'https://academic.oup.com/europace/article/15/10/1389/532177',
      type: 'International expert consensus',
      note: 'Priori et al., Europace 2013. Read in full for LQTS diagnosis (score ≥3.5, pathogenic variant, or QTc ≥500 ms on repeated ECGs; 480–499 ms with unexplained syncope) and class I lifestyle measures.'
    },
    kcne1Wang: {
      title: 'The clinical diagnosis and management of long QT syndrome: insights from the 2022 ESC guidelines',
      label: 'Wang et al. · Rev Cardiovasc Med 2023',
      url: 'https://imrpress.com/journal/RCM/24/6/10.31083/j.rcm2406170/htm',
      type: 'Review reproducing guideline recommendations',
      note: 'Reproduces ESC 2022 LQTS recommendations with classes: diagnosis at QTc ≥480 ms or score >3 (I C); nonselective beta-blockers with QT prolongation (I B).'
    },
    kcne1Balestra: {
      title: 'Congenital long QT syndrome in children and adolescents: a general overview',
      label: 'Balestra et al. · Children 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11119491/',
      type: 'Narrative review',
      note: 'Full text read through Europe PMC. ESC 2022 diagnostic criteria including QTc ≥460 ms with arrhythmic syncope; Bazett measurement; electrolyte correction.'
    },
    kcne1CredibleMeds: {
      title: 'CredibleMeds QTdrugs lists',
      label: 'CredibleMeds · QTdrugs lists',
      url: 'https://crediblemeds.org/',
      type: 'Drug safety database',
      note: 'Maintained lists of QT-prolonging drugs, named by the 2022 genetic testing consensus as the reference for a drug’s intrinsic QT risk. Check the live list for each prescription.'
    },
    kcne1Drew: {
      title: 'Prevention of torsade de pointes in hospital settings: a scientific statement from the American Heart Association and the American College of Cardiology Foundation',
      label: 'Drew et al. · AHA/ACCF 2010',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.109.192704',
      type: 'Scientific statement',
      note: 'Circulation 2010. Read through PMC3056123. QTc above 500 ms or a rise of at least 60 ms from the predrug baseline calls for prompt action: alternative pharmacotherapy, review of interacting drugs, bradyarrhythmia and electrolytes; with signs of impending torsades, discontinue the drug, replace potassium, give magnesium.'
    },
    kcne1Jlns: {
      title: 'The Jervell and Lange-Nielsen syndrome: natural history, molecular basis, and clinical outcome',
      label: 'Schwartz et al. · Circulation 2006',
      url: 'https://doi.org/10.1161/CIRCULATIONAHA.105.592899',
      type: 'Case series',
      note: 'Abstract read. 186 patients; 90.5% of variants in KCNQ1; KCNE1 variants associated with a more benign course.'
    }
  }
};
