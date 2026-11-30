// TCAP record for the Aleron genetic reference (Invitae test 16001). Biallelic page:
// the established disease (LGMD R7) is recessive; dominant cardiomyopathy links are
// Limited (DCM) or Disputed (HCM) in ClinGen, so one copy is handled as a carrier result.
export default {
  symbol: 'TCAP',
  meta: {
    full: 'titin-cap',
    sub: 'Limb-girdle muscular dystrophy R7',
    tags: 'TCAP telethonin telethoninopathy LGMD R7 LGMD2G limb-girdle muscular dystrophy recessive muscle weakness CK carrier dilated cardiomyopathy hypertrophic cardiomyopathy disputed limited'
  },
  genotype: 'Biallelic',
  summary: 'Biallelic TCAP variants cause limb-girdle muscular dystrophy R7 (LGMD2G): slowly progressive weakness of the hips, thighs, and lower legs, usually beginning in childhood or adolescence. A single variant, the more common panel result, is a carrier finding; the risks and plan on this page do not apply to it.',
  table: {
    caption: 'Muscle, heart, and breathing risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency in reported patients (%)' } ],
    rows: [
      {
        id: 'weakness',
        name: 'Progressive limb-girdle weakness',
        women: { freq: 'Not established' },
        men: { freq: 'Not established' }
      },
      {
        id: 'walking-aids',
        name: 'Need for walking aids',
        women: { freq: 'Not available' },
        men: { freq: 'Not available' }
      },
      {
        id: 'cardiac',
        name: 'Cardiac involvement',
        women: { freq: '0%–50% (0 of 18 to 3 of 6)', preliminary: true },
        men: { freq: '0%–50% (0 of 18 to 3 of 6)', preliminary: true }
      },
      {
        id: 'respiratory',
        name: 'Respiratory involvement',
        women: { freq: '0% (0 of 18)', preliminary: true },
        men: { freq: '0% (0 of 18)', preliminary: true }
      }
    ],
    note: 'All rows pool both sexes. Small series of patients with LGMD R7; not penetrance or lifetime risk. Absence of heart or breathing involvement in 18 patients does not exclude it. † Small series.'
  },
  riskDetails: {
    notes: [
      'Ultra-rare: 119 cases worldwide by 2024, with founder variants in Brazil, Eastern Europe, and Asia. Some biallelic carriers have only a raised CK and few or no symptoms.'
    ],
    sections: [
      {
        title: 'Progressive limb-girdle weakness',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Proximal leg weakness, often with distal lower-leg involvement such as weak ankle dorsiflexion; shoulder-girdle weakness 5–9 years later (Bulgarian series). Onset first to third decade; mean 8.75 years in four Brazilian patients. One Thai family: asymptomatic or minimally symptomatic raised CK.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Proximal leg weakness, often with distal lower-leg involvement such as weak ankle dorsiflexion; shoulder-girdle weakness 5–9 years later (Bulgarian series). Onset first to third decade; mean 8.75 years in four Brazilian patients. One Thai family: asymptomatic or minimally symptomatic raised CK.'
          }
        ],
        sources: [ 'tcapChamova', 'tcapLorenzoni', 'tcapPaprad' ]
      },
      {
        title: 'Need for walking aids',
        rows: [
          {
            label: 'Women',
            text: 'Median 21 years of disease before walking aids (41 Brazilian patients homozygous for p.Gln53*; sexes pooled). Women reached walking aids 13 years later than men.'
          },
          {
            label: 'Men',
            text: 'Median 21 years of disease before walking aids (41 Brazilian patients homozygous for p.Gln53*; sexes pooled). Men reached walking aids 13 years earlier than women.'
          },
          {
            label: 'Frequency',
            text: 'About 60% of 39 Brazilian patients used walking aids at last follow-up (thesis, not peer reviewed).'
          }
        ],
        sources: [ 'tcapGaviraghi', 'tcapGaviraghiThesis' ]
      },
      {
        title: 'Cardiac involvement',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Heart involvement in 3 of 6 affected members of one Brazilian family (Moreira 2000). 0 of 18 Bulgarian patients homozygous for p.Trp25*; 0 of 4 Brazilian patients. AAN 2014 (retired) grouped LGMD2G with the high cardiac-risk recessive subtypes.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Heart involvement in 3 of 6 affected members of one Brazilian family (Moreira 2000). 0 of 18 Bulgarian patients homozygous for p.Trp25*; 0 of 4 Brazilian patients. AAN 2014 (retired) grouped LGMD2G with the high cardiac-risk recessive subtypes.'
          }
        ],
        sources: [ 'tcapMoreira', 'tcapChamova', 'tcapLorenzoni', 'tcapAan' ]
      },
      {
        title: 'Respiratory involvement',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 0 of 18 Bulgarian and 0 of 4 Brazilian patients. CK mildly raised: mean peak 1,176 U/L (range 662–1,710 U/L) in the Brazilian series.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 0 of 18 Bulgarian and 0 of 4 Brazilian patients. CK mildly raised: mean peak 1,176 U/L (range 662–1,710 U/L) in the Brazilian series.'
          }
        ],
        sources: [ 'tcapChamova', 'tcapLorenzoni' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Order baseline CK, heart, and lung tests; refer to neuromuscular clinic.',
      summary: 'The neuromuscular clinic owns diagnosis and long-term care.',
      steps: [
        {
          title: 'Confirm two affected copies',
          decision: 'A single variant does not establish LGMD R7.',
          actions: [
            [
              'Variant report',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance (If one copy is affected). Both must be pathogenic or likely pathogenic; a variant of uncertain significance does not establish the diagnosis.',
              [ 'tcapClingenLgmd', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order baseline tests',
          decision: 'Order at diagnosis even when the patient feels well.',
          actions: [
            [
              'At diagnosis',
              'Check CK, usually only mildly raised. Ask about stairs, running, rising from the floor, foot drop, and shoulder weakness.',
              [ 'tcapLorenzoni', 'tcapPaprad' ]
            ],
            [
              'At diagnosis',
              'Refer to cardiology for ECG and echocardiogram even without symptoms (AAN 2014, Level B). Cardiac involvement is reported in a subset (3 of 6 in one family), although later series found none. The neuromuscular or cardiology team sets any repeat interval.',
              [ 'tcapAan', 'tcapMoreira', 'tcapChamova' ]
            ],
            [ 'At diagnosis or with breathing symptoms', 'Order pulmonary function testing.', [ 'tcapAan' ] ],
            [
              'Abnormal ECG or echocardiogram, palpitations, syncope, or near-syncope',
              'Order rhythm monitoring and refer to cardiology.',
              [ 'tcapAan' ]
            ]
          ]
        },
        {
          title: 'Refer to neuromuscular clinic',
          decision: 'Follow the neuromuscular team’s plan here.',
          actions: [
            [
              'At diagnosis',
              'Refer to a clinic with neuromuscular neurology, physical and occupational therapy, and cardiology and pulmonary input (AAN 2014, Level B).',
              [ 'tcapAan' ]
            ],
            [
              'Progressive weakness',
              'Plan physical therapy, stretching, mobility aids, and weight control with the neuromuscular team.',
              [ 'tcapGeneReviews', 'tcapGaviraghi' ]
            ],
            [
              'Offered an experimental therapy',
              'Use gene therapy, myoblast transplantation, myostatin-neutralizing antibody, or growth hormone only within research studies (AAN 2014, Level R).',
              [ 'tcapAan' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Siblings carry the main family risk; children are carriers.',
          actions: [
            [
              'Full siblings',
              '1 in 4 chance of being affected, 1 in 2 of being a carrier. Offer testing for both familial variants with genetic counseling.',
              [ 'tcapGeneReviews', 'tcapClingenLgmd' ]
            ],
            [
              'Planning pregnancy',
              'Every child inherits one variant. Offer the partner carrier testing; if a carrier, discuss prenatal and preimplantation testing.',
              [ 'tcapGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Order baseline CK, heart, and lung tests; refer to neuromuscular clinic.',
      summary: 'The neuromuscular clinic owns diagnosis and long-term care.',
      steps: [
        {
          title: 'Confirm two affected copies',
          decision: 'A single variant does not establish LGMD R7.',
          actions: [
            [
              'Variant report',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance (If one copy is affected). Both must be pathogenic or likely pathogenic; a variant of uncertain significance does not establish the diagnosis.',
              [ 'tcapClingenLgmd', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order baseline tests',
          decision: 'Order at diagnosis even when the patient feels well.',
          actions: [
            [
              'At diagnosis',
              'Check CK, usually only mildly raised. Ask about stairs, running, rising from the floor, foot drop, and shoulder weakness.',
              [ 'tcapLorenzoni', 'tcapPaprad' ]
            ],
            [
              'At diagnosis',
              'Refer to cardiology for ECG and echocardiogram even without symptoms (AAN 2014, Level B). Cardiac involvement is reported in a subset (3 of 6 in one family), although later series found none. The neuromuscular or cardiology team sets any repeat interval.',
              [ 'tcapAan', 'tcapMoreira', 'tcapChamova' ]
            ],
            [ 'At diagnosis or with breathing symptoms', 'Order pulmonary function testing.', [ 'tcapAan' ] ],
            [
              'Abnormal ECG or echocardiogram, palpitations, syncope, or near-syncope',
              'Order rhythm monitoring and refer to cardiology.',
              [ 'tcapAan' ]
            ]
          ]
        },
        {
          title: 'Refer to neuromuscular clinic',
          decision: 'Follow the neuromuscular team’s plan here.',
          actions: [
            [
              'At diagnosis',
              'Refer to a clinic with neuromuscular neurology, physical and occupational therapy, and cardiology and pulmonary input (AAN 2014, Level B).',
              [ 'tcapAan' ]
            ],
            [
              'Progressive weakness',
              'Plan physical therapy, stretching, mobility aids, and weight control with the neuromuscular team.',
              [ 'tcapGeneReviews', 'tcapGaviraghi' ]
            ],
            [
              'Offered an experimental therapy',
              'Use gene therapy, myoblast transplantation, myostatin-neutralizing antibody, or growth hormone only within research studies (AAN 2014, Level R).',
              [ 'tcapAan' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Siblings carry the main family risk; children are carriers.',
          actions: [
            [
              'Full siblings',
              '1 in 4 chance of being affected, 1 in 2 of being a carrier. Offer testing for both familial variants with genetic counseling.',
              [ 'tcapGeneReviews', 'tcapClingenLgmd' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Every child inherits one variant. Offer the partner carrier testing; if a carrier, discuss prenatal and preimplantation testing.',
              [ 'tcapGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No guideline cardiac or respiratory surveillance interval; repeat testing follows symptoms or an abnormal baseline. Cardiology may repeat ECG and echocardiogram periodically given reported cardiac involvement in a subset; follow their interval.',
    sources: [ 'tcapAan', 'tcapMoreira' ]
  },
  otherGuidance: null,
  closingNote: null,
  details: [
    {
      title: 'Severity',
      text: 'Usually slowly progressive and usually spares breathing; cardiac involvement reported in a subset. Severity varies within and between families; asymmetry occurred in more than 20% of Bulgarian patients.',
      sources: [ 'tcapGaviraghi', 'tcapChamova', 'tcapMoreira' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for autosomal recessive limb-girdle muscular dystrophy (August 14, 2024). Not on the ACMG secondary findings list.',
      sources: [ 'tcapClingenLgmd', 'tcapMoreira' ]
    },
    {
      title: 'Treatment',
      text: 'No disease-modifying treatment. Supportive care: weight control, physical therapy and stretching against contractures, mobility aids, orthopedic care, respiratory support when indicated, and cardiac monitoring as cardiology advises.',
      sources: [ 'tcapGeneReviews', 'tcapAan' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'A carrier of LGMD R7; no muscular dystrophy. ClinGen rates dilated cardiomyopathy Limited (April 18, 2025) and hypertrophic cardiomyopathy Disputed (September 14, 2022), and TCAP is an uncommon cause of cardiomyopathy. Do not start TCAP-specific cardiac surveillance or cascade testing for cardiomyopathy; if relatives have cardiomyopathy, standard family screening applies. Offer the partner carrier testing; 2% of newborns in one Bulgarian region carried p.Trp25*.',
    sources: [ 'tcapClingenDcm', 'tcapClingenHcm', 'tcapAlaei', 'tcapChamova', 'tcapHfsa' ]
  },
  notes: [
    'Zygosity convention: this page describes two affected copies because the only Definitive TCAP disease is recessive. A single heterozygous TCAP variant is handled as a carrier result; the dominant cardiomyopathy curations are Limited and Disputed, so this reference does not treat one copy as a cardiomyopathy risk.',
    'Read secondhand or in part: the AAN/AANEM 2014 limb-girdle and distal dystrophy guideline, now marked retired, through its PMC summary; the GeneReviews limb-girdle muscular dystrophy overview, also retired, as an abstract through Europe PMC because NCBI Bookshelf showed a bot check; the Brazilian, Bulgarian, and Thai series as abstracts. The Brazilian 41-patient cohort abstract did not report cardiac or respiratory findings.',
    'This page assumes two pathogenic or likely pathogenic TCAP variants on different copies. Frequencies are from small series and are not lifetime risk; an unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'tcapClingenLgmd',
    'tcapClingenDcm',
    'tcapClingenHcm',
    'tcapAan',
    'tcapGeneReviews',
    'tcapGaviraghi',
    'tcapChamova',
    'tcapPaprad',
    'acmg'
  ],
  sources: {
    tcapClingenLgmd: {
      title: 'ClinGen gene-disease validity: TCAP and autosomal recessive limb-girdle muscular dystrophy',
      label: 'ClinGen · TCAP LGMD validity 2024',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_f3c6c72e-7c2b-42d4-963b-aeddbbe0e4fc-2024-08-14T190000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal recessive, Muscular Dystrophies and Myopathies GCEP, August 14, 2024 (ClinGen download of October 23, 2026).'
    },
    tcapClingenDcm: {
      title: 'ClinGen gene-disease validity: TCAP and dilated cardiomyopathy',
      label: 'ClinGen · TCAP DCM validity 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_4c8ab9d8-919a-443f-b027-5aec92b273d1-2025-04-18T040000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Limited, autosomal dominant, Dilated Cardiomyopathy GCEP, April 18, 2025.'
    },
    tcapClingenHcm: {
      title: 'ClinGen gene-disease validity: TCAP and hypertrophic cardiomyopathy',
      label: 'ClinGen · TCAP HCM validity 2022',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_c35abc20-c04c-49ec-af02-1bd270b0b50b-2022-09-14T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Disputed, autosomal dominant, Hereditary Cardiovascular Disease GCEP, September 14, 2022.'
    },
    tcapGaviraghi: {
      title: 'Clinical and molecular characterization of limb-girdle muscular dystrophy 2G/R7 in a large cohort of Brazilian patients',
      label: 'Gaviraghi et al. · Clin Genet 2024',
      url: 'https://doi.org/10.1111/cge.14589',
      type: 'Multicenter cohort and literature review',
      note: 'Abstract read. 41 patients homozygous for p.Gln53*; median 21 years of disease before walking aids; women 13 years later than men; 119 cases worldwide with founder effects.'
    },
    tcapGaviraghiThesis: {
      title: 'Características clínicas e genéticas da distrofia muscular de cinturas tipo 2G/R7-teletonina na população brasileira',
      label: 'Gaviraghi · UFRGS thesis 2023',
      url: 'https://lume.ufrgs.br/handle/10183/268208',
      type: 'Thesis, not peer reviewed',
      note: 'Repository abstract read. 39 Brazilian patients homozygous for c.157C>T (p.Gln53*); about 60% needed walking aids, median disease duration 21 years (range 5.2–36.7 years) to that point.'
    },
    tcapChamova: {
      title: 'Limb girdle muscular dystrophy 2G in a religious minority of Bulgarian Muslims homozygous for the c.75G>A, p.Trp25X mutation',
      label: 'Chamova et al. · Neuromuscul Disord 2018',
      url: 'https://doi.org/10.1016/j.nmd.2018.05.005',
      type: 'Family case series',
      note: 'Abstract read. 18 patients from 12 pedigrees; onset first to third decade; respiratory and cardiac function not affected; carrier rate 2% among 100 regional newborns.'
    },
    tcapLorenzoni: {
      title: 'Single-centre experience with autosomal recessive limb-girdle muscular dystrophy: case series and literature review',
      label: 'Lorenzoni et al. · Arq Neuropsiquiatr 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10631857/',
      type: 'Single-center case series',
      note: 'Four LGMD R7 patients: three homozygous for p.Gln53*, one with a single detected variant and telethonin deficiency on biopsy (probable diagnosis). Mean onset 8.75 years, mean peak CK 1,176 U/L, one wheelchair-bound, no cardiac or respiratory involvement.'
    },
    tcapPaprad: {
      title: 'Two distinct phenotypes and a novel mutation in limb-girdle muscular dystrophy R7 telethonin-related patients from Thai neuromuscular center',
      label: 'Paprad et al. · Neurol Sci 2025',
      url: 'https://doi.org/10.1007/s10072-025-08158-y',
      type: 'Case series',
      note: 'Abstract read. Five patients from three families; one family with asymptomatic or minimally symptomatic raised CK, two with classic limb-girdle weakness.'
    },
    tcapAlaei: {
      title: 'TCAP gene is not a common cause of cardiomyopathy in Iranian patients',
      label: 'Alaei et al. · Eur J Med Res 2023',
      url: 'https://doi.org/10.1186/s40001-023-01019-4',
      type: 'Case series and literature review',
      note: 'Abstract read. No pathogenic TCAP variant in 40 HCM and DCM patients; most reported TCAP patients had LGMD2G rather than cardiomyopathy.'
    },
    tcapMoreira: {
      title: 'Limb-girdle muscular dystrophy type 2G is caused by mutations in the gene encoding the sarcomeric protein telethonin',
      label: 'Moreira et al. · Nat Genet 2000',
      url: 'https://doi.org/10.1038/72822',
      type: 'Gene discovery study',
      note: 'Abstract read. Telethonin mutations identified as the cause of LGMD2G in Brazilian families with a relatively mild recessive LGMD. Heart involvement in 3 of 6 affected members of one family, as summarized in OMIM 601954 (read through a public mirror of the NCBI OMIM page because omim.org showed a bot check).'
    },
    tcapAan: {
      title: 'Evidence-based guideline summary: diagnosis and treatment of limb-girdle and distal dystrophies (retired)',
      label: 'AAN/AANEM · LGMD guideline 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4206155/',
      type: 'US professional guideline, retired',
      note: 'Cardiology referral at diagnosis even without symptoms for LGMD2C–K, which includes LGMD2G (Level B); pulmonary function testing at diagnosis or with symptoms; rhythm monitoring for abnormal ECG or echocardiogram or symptoms; multidisciplinary clinic (Level B); experimental therapies only in research (Level R). No cardiac interval set.'
    },
    tcapGeneReviews: {
      title: 'Limb-girdle muscular dystrophy overview (retired chapter)',
      label: 'GeneReviews · LGMD overview',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1408/',
      type: 'Clinical reference, retired',
      note: 'Retired chapter, abstract read through Europe PMC (PMID 20301582). Recessive recurrence risk falls mainly on siblings; supportive management including weight control, physical therapy, mobility aids, orthopedic and respiratory care, and cardiomyopathy monitoring in types with cardiac involvement.'
    },
    tcapHfsa: {
      title: 'Genetic evaluation of cardiomyopathy: a Heart Failure Society of America practice guideline',
      label: 'HFSA · Cardiomyopathy genetics 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903357/',
      type: 'US professional guideline',
      note: 'Family screening of at-risk relatives applies when a relative has cardiomyopathy, including when genetic testing is uninformative (Table 2 footnote); variants of uncertain significance are not useful for predictive testing.'
    }
  }
};
