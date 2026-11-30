// JUP record for the Aleron genetic reference. Heterozygous page: the common panel result.
// Naxos disease (two affected copies) sits in otherGenotype. The first step separates a recessive carrier
// result from a variant classified for dominant ARVC, because surveillance differs.
export default {
  symbol: 'JUP',
  meta: {
    full: 'Junction plakoglobin',
    sub: 'Naxos disease and ARVC',
    tags: 'JUP plakoglobin Naxos disease arrhythmogenic right ventricular cardiomyopathy ARVC ARVD12 palmoplantar keratoderma woolly hair desmosome carrier recessive heart skin'
  },
  genotype: 'Heterozygous',
  summary: 'One affected JUP copy is usually a carrier state for Naxos disease, a recessive ARVC with woolly hair and palmoplantar keratoderma; Naxos-variant carriers did not develop significant heart disease. Dominant JUP ARVC is reported in very few families, so the plan depends on which condition the variant was classified for.',
  table: {
    caption: 'Cardiac findings with one affected copy',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'naxos', label: 'Carriers of a Naxos variant (%)' },
      { key: 'dominant', label: 'Carriers of a dominant ARVC variant (%)' }
    ],
    rows: [
      {
        id: 'minor-changes',
        name: 'Minor ECG or echocardiographic changes',
        women: { naxos: '20%', dominant: 'Not established' },
        men: { naxos: '20%', dominant: 'Not established' }
      },
      {
        id: 'arvc',
        name: 'Clinically significant ARVC',
        women: { naxos: '0%', dominant: 'Not established' },
        men: { naxos: '0%', dominant: 'Not established' }
      }
    ],
    note: 'Naxos: 40 heterozygous relatives in 12 Greek families followed 1–16 years. Dominant ARVC: single families, no penetrance estimate. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [ 'A single JUP variant on a screening panel most likely reflects the Naxos carrier state.' ],
    sections: [
      {
        title: 'Minor ECG or echocardiographic changes',
        rows: [
          {
            label: 'Naxos-variant carriers',
            text: '8 of 40 (20%) on yearly ECG, Holter, and echocardiography over 1–16 years (median 7 years); all carried the same founder deletion.'
          },
          {
            label: 'Dominant-variant carriers',
            text: 'Not established. The first dominant variant, p.Ser39_Lys40insSer, was reported in one German family with ARVC and normal skin and hair; no carrier series exists.'
          }
        ],
        sources: [ 'jupProtonotarios', 'jupAsimaki', 'jupWilde' ]
      },
      {
        title: 'Clinically significant ARVC',
        rows: [
          {
            label: 'Naxos-variant carriers',
            text: '0 of 40 during follow-up; all 26 homozygous adults in the same families met ARVC criteria.'
          },
          {
            label: 'Dominant-variant carriers',
            text: 'Not established. A ClinGen-framework reappraisal rated JUP definitive for ARVC without separating dominant from recessive evidence, and the live ClinGen database holds no JUP validity record. The 2022 expert consensus calls pathogenic JUP variants outside Naxos disease anecdotal.'
          }
        ],
        sources: [ 'jupProtonotarios', 'jupJames', 'jupClinGen', 'jupWilde' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the classification and run cardiac surveillance here; refer genetics and cardiology.',
      summary: 'Naxos carriers need family and reproductive counseling; dominant-variant carriers need ARVC carrier surveillance.',
      steps: [
        {
          title: 'Confirm the classification',
          decision: 'Read the condition and inheritance on the report; they decide everything after.',
          actions: [
            [
              'Naxos disease or recessive ARVC, or the Naxos founder deletion',
              'Carrier result; one copy did not cause significant heart disease. Implications are mainly for partners, children, and relatives.',
              [ 'jupProtonotarios', 'jupEsc2023' ]
            ],
            [
              'Dominant ARVC (ARVD12), or a variant such as p.Ser39_Lys40insSer',
              'Treat as an ARVC gene carrier. Ask clinical genetics to review the evidence: dominant JUP variants are anecdotal outside Naxos disease.',
              [ 'jupAsimaki', 'jupWilde', 'jupJames' ]
            ],
            [
              'Report lists both dominant ARVC and Naxos disease, or does not say',
              'Use the dominant pathway (baseline ECG, Holter, echocardiogram, cardiac MRI) while clinical genetics reviews the variant; step down to the carrier pathway if it is a recognised Naxos-type allele. A variant found on a screening panel, outside a family with cardiomyopathy, likely has lower penetrance, and ESC 2023 finds the benefits and harms of surveillance for such findings not yet established.',
              [ 'jupWilde', 'jupJames', 'jupEsc2023' ]
            ],
            [
              'A second JUP variant, woolly hair, or palmoplantar keratoderma',
              'Possible Naxos disease: refer to an inherited cardiac disease clinic now. With a second variant, first confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use this single-copy plan.',
              [ 'jupEsc2023', 'jupProtonotarios' ]
            ]
          ]
        },
        {
          title: 'Order the baseline cardiac evaluation',
          decision: 'Read results against the classification.',
          actions: [
            [
              'Dominant or unclear classification',
              '12-lead ECG, 24-hour Holter with a PVC count, echocardiogram, and cardiac MRI.',
              [ 'jupEsc2023', 'jupActionability' ]
            ],
            [
              'Naxos carrier',
              'No periodic surveillance; heterozygous carriers of a clearly recessive cardiomyopathy can be discharged. Minor ECG or echocardiographic changes occurred in 20% without progression.',
              [ 'jupEsc2023', 'jupProtonotarios' ]
            ],
            [
              'What to look for',
              'Right precordial T-wave inversion (V1–V3), right ventricular wall motion abnormalities, and frequent ventricular ectopy best identified affected members of JUP and PKP2 families.',
              [ 'jupAntoniades' ]
            ]
          ]
        },
        {
          title: 'Repeat evaluation if dominant',
          decision: 'Naxos carriers skip this step.',
          actions: [
            [
              'Dominant or unclear classification, baseline normal',
              'ECG, 24-hour Holter, and echocardiogram every 1–2 years (ESC 2023); a 2026 expert review gives every 1–3 years from age 10–12 years.',
              [ 'jupEsc2023', 'jupGasperetti', 'jupActionability' ]
            ],
            [
              'New palpitations, presyncope, or a new abnormal test',
              'Bring the review forward and send the result to electrophysiology.',
              [ 'jupEsc2023' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise and medicines',
          decision: 'At the first visit, by classification.',
          actions: [
            [
              'Dominant or unclear classification, phenotype-negative',
              'Avoiding high-intensity exercise and competitive sport may be considered (class IIb); mild to moderate activity up to 150 minutes a week is considered safe.',
              [ 'jupEsc2023', 'jupEsc2022' ]
            ],
            [
              'ARVC diagnosed',
              'Moderate- and high-intensity exercise, including competitive sport, is not recommended (class III, level B).',
              [ 'jupEsc2023' ]
            ],
            [
              'Naxos carrier',
              'Guideline exercise limits do not address recessive carriers, who did not develop disease in follow-up.',
              [ 'jupEsc2023', 'jupProtonotarios' ]
            ],
            [
              'Medicines',
              'No beta-blocker or antiarrhythmic drug for the genotype alone.',
              [ 'jupActionability' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist review',
          decision: 'Specialists confirm the classification and own ICD decisions.',
          actions: [
            [
              'Dominant or unclear classification: inherited cardiac disease clinic',
              'Review the variant evidence, assess against ARVC criteria (a variant alone is not a diagnosis), and set surveillance. No prophylactic ICD in healthy gene carriers.',
              [ 'jupActionability', 'jupJames' ]
            ],
            [
              'ARVC diagnosed: electrophysiology',
              'ICD decisions use high-risk features (arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, inducible sustained VT) and the 2019 ARVC risk calculator (both class IIa, level B), which performs best in PKP2 carriers. Beta-blockers with ventricular ectopy, NSVT, or VT (class I, level C).',
              [ 'jupEsc2023' ]
            ],
            [
              'Clinical genetics',
              'Counseling, partner testing, and cascade testing of relatives.',
              [ 'jupEsc2023' ]
            ]
          ]
        },
        {
          title: 'Act on triggers, test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope, sustained palpitations, or cardiac arrest',
              'Emergency or same-day assessment. An ICD is recommended after cardiac arrest or haemodynamically unstable ventricular arrhythmia in ARVC (class I, level A).',
              [ 'jupEsc2023' ]
            ],
            [
              'Naxos carrier planning a pregnancy',
              'Offer partner JUP testing; if both carry a Naxos-type variant, each child has a 25% chance of Naxos disease. Refer for counseling on reproductive testing options (class IIa, level C).',
              [ 'jupProtonotarios', 'jupEsc2023' ]
            ],
            [
              'Dominant classification: first-degree relatives',
              'Offer cascade testing with counseling to adults (class I, level B) and children (class IIa, level B); each child has a 50% chance. Relatives who test negative with no phenotype can be discharged (class I, level C).',
              [ 'jupEsc2023' ]
            ],
            [
              'Naxos carrier: relatives',
              'Relatives may be carriers; testing matters mainly for reproduction and for any relative with skin, hair, or cardiac signs.',
              [ 'jupProtonotarios' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the classification and run cardiac surveillance here; refer genetics and cardiology.',
      summary: 'Naxos carriers need family and reproductive counseling; dominant-variant carriers need ARVC carrier surveillance.',
      steps: [
        {
          title: 'Confirm the classification',
          decision: 'Read the condition and inheritance on the report; they decide everything after.',
          actions: [
            [
              'Naxos disease or recessive ARVC, or the Naxos founder deletion',
              'Carrier result; one copy did not cause significant heart disease. Implications are mainly for partners, children, and relatives.',
              [ 'jupProtonotarios', 'jupEsc2023' ]
            ],
            [
              'Dominant ARVC (ARVD12), or a variant such as p.Ser39_Lys40insSer',
              'Treat as an ARVC gene carrier. Ask clinical genetics to review the evidence: dominant JUP variants are anecdotal outside Naxos disease.',
              [ 'jupAsimaki', 'jupWilde', 'jupJames' ]
            ],
            [
              'Report lists both dominant ARVC and Naxos disease, or does not say',
              'Use the dominant pathway (baseline ECG, Holter, echocardiogram, cardiac MRI) while clinical genetics reviews the variant; step down to the carrier pathway if it is a recognised Naxos-type allele. A variant found on a screening panel, outside a family with cardiomyopathy, likely has lower penetrance, and ESC 2023 finds the benefits and harms of surveillance for such findings not yet established.',
              [ 'jupWilde', 'jupJames', 'jupEsc2023' ]
            ],
            [
              'A second JUP variant, woolly hair, or palmoplantar keratoderma',
              'Possible Naxos disease: refer to an inherited cardiac disease clinic now. With a second variant, first confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use this single-copy plan.',
              [ 'jupEsc2023', 'jupProtonotarios' ]
            ]
          ]
        },
        {
          title: 'Order the baseline cardiac evaluation',
          decision: 'Read results against the classification.',
          actions: [
            [
              'Dominant or unclear classification',
              '12-lead ECG, 24-hour Holter with a PVC count, echocardiogram, and cardiac MRI.',
              [ 'jupEsc2023', 'jupActionability' ]
            ],
            [
              'Naxos carrier',
              'No periodic surveillance; heterozygous carriers of a clearly recessive cardiomyopathy can be discharged. Minor ECG or echocardiographic changes occurred in 20% without progression.',
              [ 'jupEsc2023', 'jupProtonotarios' ]
            ],
            [
              'What to look for',
              'Right precordial T-wave inversion (V1–V3), right ventricular wall motion abnormalities, and frequent ventricular ectopy best identified affected members of JUP and PKP2 families.',
              [ 'jupAntoniades' ]
            ]
          ]
        },
        {
          title: 'Repeat evaluation if dominant',
          decision: 'Naxos carriers skip this step.',
          actions: [
            [
              'Dominant or unclear classification, baseline normal',
              'ECG, 24-hour Holter, and echocardiogram every 1–2 years (ESC 2023); a 2026 expert review gives every 1–3 years from age 10–12 years.',
              [ 'jupEsc2023', 'jupGasperetti', 'jupActionability' ]
            ],
            [
              'New palpitations, presyncope, or a new abnormal test',
              'Bring the review forward and send the result to electrophysiology.',
              [ 'jupEsc2023' ]
            ]
          ]
        },
        {
          title: 'Advise on exercise and medicines',
          decision: 'At the first visit, by classification.',
          actions: [
            [
              'Dominant or unclear classification, phenotype-negative',
              'Avoiding high-intensity exercise and competitive sport may be considered (class IIb); mild to moderate activity up to 150 minutes a week is considered safe.',
              [ 'jupEsc2023', 'jupEsc2022' ]
            ],
            [
              'ARVC diagnosed',
              'Moderate- and high-intensity exercise, including competitive sport, is not recommended (class III, level B).',
              [ 'jupEsc2023' ]
            ],
            [
              'Naxos carrier',
              'Guideline exercise limits do not address recessive carriers, who did not develop disease in follow-up.',
              [ 'jupEsc2023', 'jupProtonotarios' ]
            ],
            [
              'Medicines',
              'No beta-blocker or antiarrhythmic drug for the genotype alone.',
              [ 'jupActionability' ]
            ]
          ]
        },
        {
          title: 'Refer for specialist review',
          decision: 'Specialists confirm the classification and own ICD decisions.',
          actions: [
            [
              'Dominant or unclear classification: inherited cardiac disease clinic',
              'Review the variant evidence, assess against ARVC criteria (a variant alone is not a diagnosis), and set surveillance. No prophylactic ICD in healthy gene carriers.',
              [ 'jupActionability', 'jupJames' ]
            ],
            [
              'ARVC diagnosed: electrophysiology',
              'ICD decisions use high-risk features (arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, inducible sustained VT) and the 2019 ARVC risk calculator (both class IIa, level B), which performs best in PKP2 carriers. Beta-blockers with ventricular ectopy, NSVT, or VT (class I, level C).',
              [ 'jupEsc2023' ]
            ],
            [
              'Clinical genetics',
              'Counseling, partner testing, and cascade testing of relatives.',
              [ 'jupEsc2023' ]
            ]
          ]
        },
        {
          title: 'Act on triggers, test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope, sustained palpitations, or cardiac arrest',
              'Emergency or same-day assessment. An ICD is recommended after cardiac arrest or haemodynamically unstable ventricular arrhythmia in ARVC (class I, level A).',
              [ 'jupEsc2023' ]
            ],
            [
              'Naxos carrier planning a pregnancy with a partner',
              'Offer partner JUP testing; if both carry a Naxos-type variant, each child has a 25% chance of Naxos disease. Refer for counseling on reproductive testing options (class IIa, level C).',
              [ 'jupProtonotarios', 'jupEsc2023' ]
            ],
            [
              'Dominant classification: first-degree relatives',
              'Offer cascade testing with counseling to adults (class I, level B) and children (class IIa, level B); each child has a 50% chance. Relatives who test negative with no phenotype can be discharged (class I, level C).',
              [ 'jupEsc2023' ]
            ],
            [
              'Naxos carrier: relatives',
              'Relatives may be carriers; testing matters mainly for reproduction and for any relative with skin, hair, or cardiac signs.',
              [ 'jupProtonotarios' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'With ARVC or an ICD, align recall dates and exercise advice with the electrophysiology team.',
  details: [
    {
      title: 'Association evidence',
      text: 'Naxos disease was the first ARVC linked to a desmosomal gene. A ClinGen-framework reappraisal (James 2021) rated JUP definitive for ARVC among 26 genes without separating dominant from recessive inheritance; the live ClinGen database holds no JUP validity record. ClinGen adult actionability for ARVD12 is moderate and pediatric strong (2020). JUP is a first-tier ARVC gene.',
      sources: [ 'jupJames', 'jupClinGen', 'jupWilde' ]
    },
    {
      title: 'Skin and hair clues',
      text: 'Palmoplantar keratoderma with woolly hair points to Naxos disease (JUP) or Carvajal syndrome (DSP). Palmoplantar keratosis is also listed among ARVC skin features.',
      sources: [ 'jupEsc2023', 'jupEsc2022' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan. With two confirmed copies this is Naxos disease and the carrier plan does not apply. In 12 Greek families all 26 homozygous adults met ARVC criteria, the youngest by age 13 years, with woolly hair and palmoplantar keratoderma: ECG abnormalities 92%, ventricular arrhythmias 92%, right ventricular structural change in all, left ventricular involvement 27%. Over about 10 years 62% progressed, 46% had arrhythmic events, and 27% developed heart failure; annual disease-related mortality was 3% and sudden death 2.3%. Manage with full ARVC care at an inherited cardiac disease centre: exercise restriction, beta-blockers once arrhythmias appear, and ICD decisions on risk features. A homozygous nonsense variant with complete plakoglobin loss caused lethal congenital skin fragility (epidermolysis bullosa) without apparent heart disease. Offer siblings counseling and testing.',
    sources: [ 'jupProtonotarios', 'jupAntoniades', 'jupEsc2023', 'jupPigors' ]
  },
  notes: [
    'This page describes one affected copy because that is the usual panel result. Naxos disease, the established JUP condition, needs two copies and is covered in the two-copy section. Dominant JUP ARVC rests on few families; the plan treats a variant classified that way as an ARVC carrier result while asking genetics to review the evidence.',
    'Guideline content follows the 2023 ESC cardiomyopathy guideline and the 2022 ESC ventricular arrhythmia guideline, both read in full as publisher PDFs. The 2019 HRS expert consensus on arrhythmogenic cardiomyopathy and the GeneReviews ARVC overview sat behind bot checks and were not read. Naxos family studies were read as abstracts.',
    'Carrier figures come from one Greek founder variant and 40 relatives; they may not describe every Naxos-type allele. Figures are observed during follow-up, not lifetime or remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'jupEsc2023', 'jupEsc2022', 'jupProtonotarios', 'jupWilde' ],
  sources: {
    jupEsc2023: {
      title: '2023 ESC Guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Read in full (PDF). Section 6.11.1: heterozygous carriers of clear recessive cardiomyopathy could be discharged from periodic evaluation. Section 7.4.2: relatives at risk of ARVC evaluated every 1–2 years with ECG, echo, and Holter, CMR at baseline. Recommendation Tables 31 (ARVC exercise IIb C and III B), 29 (ICD in ARVC: I A after arrest, high-risk features and 2019 calculator IIa B), 28 (beta-blocker I C), 8 (cascade testing I B adults, IIa B children; reproductive testing discussion IIa C), 14 (discharge of noncarrier relatives). Table 6: palmoplantar keratoderma and woolly hair suggest Naxos and Carvajal syndromes.'
    },
    jupEsc2022: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death',
      label: 'ESC 2022 · Ventricular arrhythmia guideline',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Read in full (PDF). Avoidance of high-intensity exercise may be considered in ARVC variant carriers without phenotype (IIb); palmoplantar keratosis as an ARVC skin feature.'
    },
    jupGasperetti: {
      title: 'Arrhythmogenic right ventricular cardiomyopathy',
      label: 'Gasperetti et al. · Eur Heart J 2026',
      url: 'https://academic.oup.com/eurheartj/advance-article/doi/10.1093/eurheartj/ehag297/8702771',
      type: 'Expert review',
      note: 'Partly read. First-degree relatives of arrhythmogenic cardiomyopathy patients screened with ECG, Holter, and imaging from age 10–12 years every 1–3 years; recessive JUP variants cause Naxos syndrome with woolly hair and palmoplantar keratoderma.'
    },
    jupProtonotarios: {
      title: 'Genotype-phenotype assessment in autosomal recessive arrhythmogenic right ventricular cardiomyopathy (Naxos disease) caused by a deletion in plakoglobin',
      label: 'Protonotarios et al. · J Am Coll Cardiol 2001',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11691526/',
      type: 'Family cohort',
      note: 'Abstract read. 12 families, yearly ECG, Holter, and echo for 1–16 years: all 26 homozygous adults met ARVC criteria (youngest 13 years), with progression, arrhythmic events, heart failure, and annual sudden death 2.3%; 8 of 40 heterozygotes had minor changes and none developed significant disease.'
    },
    jupAntoniades: {
      title: 'Arrhythmogenic right ventricular cardiomyopathy caused by deletions in plakophilin-2 and plakoglobin (Naxos disease) in families from Greece and Cyprus: genotype-phenotype relations, diagnostic features and prognosis',
      label: 'Antoniades et al. · Eur Heart J 2006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16893920/',
      type: 'Family cohort',
      note: 'Abstract read. All 26 homozygous JUP carriers met ARVC criteria; phenotype similar to dominant PKP2 ARVC; right precordial T-wave inversion, RV wall motion abnormalities, and frequent ectopy identified carriers.'
    },
    jupAsimaki: {
      title: 'A novel dominant mutation in plakoglobin causes arrhythmogenic right ventricular cardiomyopathy',
      label: 'Asimaki et al. · Am J Hum Genet 2007',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2265660/',
      type: 'Family report',
      note: 'Abstract read. First dominant JUP variant, p.Ser39_Lys40insSer, in one German family with ARVC and no skin or hair abnormalities.'
    },
    jupPigors: {
      title: 'Lack of plakoglobin leads to lethal congenital epidermolysis bullosa: a novel clinico-genetic entity',
      label: 'Pigors et al. · Hum Mol Genet 2011',
      url: 'https://pubmed.ncbi.nlm.nih.gov/21320868/',
      type: 'Case report',
      note: 'Abstract read. Homozygous p.Gln539Ter with complete loss of plakoglobin: lethal congenital skin fragility without apparent cardiac dysfunction.'
    },
    jupWilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'JUP a first-tier ARVC gene, under 1% of ARVC (higher in Naxos); pathogenic JUP variants outside Naxos disease are anecdotal.'
    },
    jupJames: {
      title: 'International evidence based reappraisal of genes associated with arrhythmogenic right ventricular cardiomyopathy using the Clinical Genome Resource framework',
      label: 'James et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205996/',
      type: 'ClinGen gene curation',
      note: 'JUP definitive for ARVC; Naxos disease is autosomal recessive; only P/LP variants in definitive or moderate genes give a major diagnostic criterion.'
    },
    jupClinGen: {
      title: 'JUP gene curation summary',
      label: 'ClinGen · JUP',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:6207',
      type: 'Curated gene resource',
      note: 'No gene-disease validity or dosage curation recorded (checked October 2026); adult actionability moderate and pediatric strong for arrhythmogenic right ventricular dysplasia 12 (March 2020).'
    },
    jupActionability: {
      title: 'Arrhythmogenic right ventricular cardiomyopathy: adult actionability report AC039',
      label: 'ClinGen Actionability · ARVC AC039',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC039',
      type: 'Curated actionability report',
      note: 'Read through the ClinGen actionability data service. Serial screening of clinically unaffected carriers; a variant alone is not an ARVC diagnosis; prophylactic ICD and antiarrhythmic drugs not recommended in healthy gene carriers; restriction from competitive sport may be considered.'
    }
  }
};
