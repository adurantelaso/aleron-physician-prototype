// TRDN record for the Aleron 163-gene reference. Biallelic page; carriers are covered under "If one copy is affected".
// One plan for women and men; pregnancy is a trigger within the plan.
export default {
  symbol: 'TRDN',
  meta: {
    full: 'Triadin',
    sub: 'Triadin knockout syndrome',
    tags: 'Arrhythmia CPVT Long QT syndrome LQTS Recessive Triadin knockout syndrome TKOS Sudden cardiac death T-wave inversion Skeletal myopathy Carrier'
  },
  genotype: 'Biallelic loss-of-function variants',
  summary: 'Biallelic loss-of-function TRDN variants cause triadin knockout syndrome: exercise-triggered cardiac arrest or syncope, usually in early childhood, with precordial T-wave inversion, transient QT prolongation in about half, and frequent breakthrough events despite treatment.',
  table: {
    caption: 'Arrhythmic and muscle features',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'registry', label: 'Frequency, registry patients (%)' } ],
    rows: [
      {
        id: 'arrest',
        name: 'Cardiac arrest as first presentation',
        women: { registry: '71%' },
        men: { registry: '71%' }
      },
      {
        id: 'syncope',
        name: 'Syncope as first presentation',
        women: { registry: '24%' },
        men: { registry: '24%' }
      },
      { id: 'twi', name: 'Precordial T-wave inversion', women: { registry: '84%' }, men: { registry: '84%' } },
      {
        id: 'qt',
        name: 'Transient QT prolongation above 480 ms',
        women: { registry: '53%' },
        men: { registry: '53%' }
      },
      {
        id: 'ectopy',
        name: 'Ventricular ectopy on exercise testing',
        women: { registry: '89%' },
        men: { registry: '89%' }
      },
      {
        id: 'breakthrough',
        name: 'Recurrent cardiac events despite treatment',
        women: { registry: '74%' },
        men: { registry: '74%' }
      },
      {
        id: 'myopathy',
        name: 'Mild skeletal myopathy or proximal weakness',
        women: { registry: '29%' },
        men: { registry: '29%' }
      }
    ],
    note: 'Registry of 21 patients from 16 families, presenting at an average age of 3 years; later rows use the 19 survivors or 9 tested. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'One registry, ascertained after severe childhood events; fewer than 40 families described by 2026. No lifetime risk, penetrance, or odds ratio exists.'
    ],
    sections: [
      {
        title: 'Cardiac arrest as first presentation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 15 of 21 (71%), average age 3 years. In the first description, all 5 TRDN-null patients had exercise-induced arrest by age 3 years; TRDN variants were found in 5 of 10 genotype-negative LQTS patients aged 10 years or younger and none of 24 older. Up to 77% across published cases.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 15 of 21 (71%), average age 3 years. In the first description, all 5 TRDN-null patients had exercise-induced arrest by age 3 years; TRDN variants were found in 5 of 10 genotype-negative LQTS patients aged 10 years or younger and none of 24 older. Up to 77% across published cases.'
          }
        ],
        sources: [ 'trdnClemens', 'trdnAltmann', 'trdnEhra2026' ]
      },
      {
        title: 'Syncope as first presentation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 5 of 21 (24%); up to 25% across published cases. With arrest, 20 of 21 (95%) presented with a major event.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 5 of 21 (24%); up to 25% across published cases. With arrest, 20 of 21 (95%) presented with a major event.'
          }
        ],
        sources: [ 'trdnClemens', 'trdnEhra2026' ]
      },
      {
        title: 'Precordial T-wave inversion',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 16 of 19 survivors (84%), typically V1 to V4 or beyond; all 5 in the original report.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 16 of 19 survivors (84%), typically V1 to V4 or beyond; all 5 in the original report.'
          }
        ],
        sources: [ 'trdnClemens', 'trdnAltmann', 'trdnWilde' ]
      },
      {
        title: 'Transient QT prolongation above 480 ms',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10 of 19 survivors (53%) at some point; one normal ECG does not exclude it. ClinGen: strong for atypical early-onset recessive LQTS.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10 of 19 survivors (53%) at some point; one normal ECG does not exclude it. ClinGen: strong for atypical early-onset recessive LQTS.'
          }
        ],
        sources: [ 'trdnClemens', 'trdnAdler' ]
      },
      {
        title: 'Ventricular ectopy on exercise testing',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 8 of 9 tested (89%).' },
          { label: 'Men', text: 'Sexes pooled: 8 of 9 tested (89%).' }
        ],
        sources: [ 'trdnClemens' ]
      },
      {
        title: 'Recurrent cardiac events despite treatment',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 14 of 19 survivors (74%); 13 (68%) had a defibrillator. Full-dose beta-blockers are only partially effective.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 14 of 19 survivors (74%); 13 (68%) had a defibrillator. Full-dose beta-blockers are only partially effective.'
          }
        ],
        sources: [ 'trdnClemens', 'trdnEhra2026' ]
      },
      {
        title: 'Mild skeletal myopathy or proximal weakness',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 6 of 21 (29%); weakness ranges from absent to variable.' },
          { label: 'Men', text: 'Sexes pooled: 6 of 21 (29%); weakness ranges from absent to variable.' }
        ],
        sources: [ 'trdnClemens', 'trdnEhra2026' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the genotype, order baseline tests, keep drug cautions; refer treatment to electrophysiology.',
      summary: 'Electrophysiology decides on drugs, flecainide, sympathetic denervation, and defibrillators.',
      steps: [
        {
          title: 'Confirm the genotype',
          decision: 'One variant is a carrier result.',
          actions: [
            [
              'Before any test or treatment',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing; compound heterozygosity is the usual pattern. If they are on the same copy, use the carrier guidance.',
              [ 'trdnWilde', 'trdnGeneReviews', 'acmg' ]
            ],
            [ 'One variant only', 'Carrier result: no heart evaluation or treatment.', [ 'trdnWilde' ] ],
            [
              'Biallelic adult with no cardiac history',
              'Ask genetics to review both classifications and phase before applying the registry figures; nearly all patients presented in early childhood.',
              [ 'trdnClemens', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order baseline tests and drug cautions',
          decision: 'Record QT cautions before anything else is prescribed.',
          actions: [
            [
              'At result',
              '12-lead ECG with QTc and T waves in V1 to V5, 24-hour Holter, symptom-limited exercise test, transthoracic echocardiogram, and clinical genetics referral. Repeat the ECG at later visits; QT prolongation is often transient.',
              [ 'trdnActionability', 'trdnClemens', 'trdnWilde' ]
            ],
            [
              'Every prescription',
              'Avoid QT-prolonging drugs (crediblemeds.org) and digitalis; avoid and correct low potassium and magnesium (class 1).',
              [ 'trdnEscLqts', 'trdnGeneReviews' ]
            ],
            [
              'First visit',
              'Advise avoiding competitive sport, strenuous exercise, and highly stressful environments (class 1 in CPVT); electrophysiology sets the activity plan.',
              [ 'trdnEsc' ]
            ],
            [ 'Muscle weakness', 'Refer to neurology for neuromuscular assessment.', [ 'trdnClemens' ] ]
          ]
        },
        {
          title: 'Refer to electrophysiology for treatment',
          decision: 'Treatment is often only partly effective; check adherence at every visit.',
          actions: [
            [
              'At result',
              'Highest tolerated dose of nadolol or propranolol (class 1 for clinical CPVT and LQTS with QT prolongation; class 2a without phenotype).',
              [ 'trdnEhra2026', 'trdnEsc', 'trdnEscLqts' ]
            ],
            [
              'Second line, or any breakthrough',
              'Add flecainide early: in TRDN disease full-dose beta-blockers are only partly effective (EHRA 2026). ESC 2022: class 2a for breakthrough on a beta-blocker.',
              [ 'trdnEhra2026', 'trdnEsc' ]
            ],
            [
              'Refractory to medical treatment',
              'Consider left cardiac sympathetic denervation (class 2a).',
              [ 'trdnEhra2026', 'trdnEsc' ]
            ],
            [
              'Follow-up',
              'Exercise testing and ECG monitoring at least yearly; EHRA 2026 advises twice yearly for rare CPVT forms, while most expert centers test yearly. Test sooner after dose changes or events, as electrophysiology directs.',
              [ 'trdnEhra2026' ]
            ]
          ]
        },
        {
          title: 'Act on events; test the family',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Syncope with exercise or strong emotion',
              'Urgent electrophysiology review.',
              [ 'trdnEsc', 'trdnClemens' ]
            ],
            [
              'Survived cardiac arrest',
              'Defibrillator with a beta-blocker and flecainide (class 1 in CPVT; defibrillator with beta-blocker class 1 in LQTS).',
              [ 'trdnEsc', 'trdnEscLqts' ]
            ],
            [
              'Arrhythmic syncope or polymorphic or bidirectional VT on the highest tolerated beta-blocker and flecainide',
              'Electrophysiology to consider a defibrillator (class 2a in CPVT) and/or sympathetic denervation.',
              [ 'trdnEsc', 'trdnEhra2026' ]
            ],
            [
              'Pregnancy planned or under way',
              'Continue the beta-blocker through pregnancy and postpartum (ESC 2022, class 1). Before conception, offer pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (mWHO 2.0 class II–III and above; ESC 2025).',
              [ 'trdnEscPregnancy', 'trdnEscPregnancy2025' ]
            ],
            [
              'Siblings',
              'Offer testing for both variants at any age; each full sibling has a 25% chance of being affected.',
              [ 'trdnGeneReviews', 'trdnWilde' ]
            ],
            [
              'Parents and children',
              'Parents are usually carriers, and every child is a carrier; carriers need no cardiac treatment.',
              [ 'trdnWilde', 'trdnGeneReviews' ]
            ],
            [
              'Partner, before a pregnancy',
              'Offer TRDN testing. If the partner carries no TRDN variant, every child is a carrier, not affected. If the partner is a carrier, each child has a 50% chance of being affected; prenatal and preimplantation testing are available.',
              [ 'trdnGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the genotype, order baseline tests, keep drug cautions; refer treatment to electrophysiology.',
      summary: 'Electrophysiology decides on drugs, flecainide, sympathetic denervation, and defibrillators.',
      steps: [
        {
          title: 'Confirm the genotype',
          decision: 'One variant is a carrier result.',
          actions: [
            [
              'Before any test or treatment',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing; compound heterozygosity is the usual pattern. If they are on the same copy, use the carrier guidance.',
              [ 'trdnWilde', 'trdnGeneReviews', 'acmg' ]
            ],
            [ 'One variant only', 'Carrier result: no heart evaluation or treatment.', [ 'trdnWilde' ] ],
            [
              'Biallelic adult with no cardiac history',
              'Ask genetics to review both classifications and phase before applying the registry figures; nearly all patients presented in early childhood.',
              [ 'trdnClemens', 'acmg' ]
            ]
          ]
        },
        {
          title: 'Order baseline tests and drug cautions',
          decision: 'Record QT cautions before anything else is prescribed.',
          actions: [
            [
              'At result',
              '12-lead ECG with QTc and T waves in V1 to V5, 24-hour Holter, symptom-limited exercise test, transthoracic echocardiogram, and clinical genetics referral. Repeat the ECG at later visits; QT prolongation is often transient.',
              [ 'trdnActionability', 'trdnClemens', 'trdnWilde' ]
            ],
            [
              'Every prescription',
              'Avoid QT-prolonging drugs (crediblemeds.org) and digitalis; avoid and correct low potassium and magnesium (class 1).',
              [ 'trdnEscLqts', 'trdnGeneReviews' ]
            ],
            [
              'First visit',
              'Advise avoiding competitive sport, strenuous exercise, and highly stressful environments (class 1 in CPVT); electrophysiology sets the activity plan.',
              [ 'trdnEsc' ]
            ],
            [ 'Muscle weakness', 'Refer to neurology for neuromuscular assessment.', [ 'trdnClemens' ] ]
          ]
        },
        {
          title: 'Refer to electrophysiology for treatment',
          decision: 'Treatment is often only partly effective; check adherence at every visit.',
          actions: [
            [
              'At result',
              'Highest tolerated dose of nadolol or propranolol (class 1 for clinical CPVT and LQTS with QT prolongation; class 2a without phenotype).',
              [ 'trdnEhra2026', 'trdnEsc', 'trdnEscLqts' ]
            ],
            [
              'Second line, or any breakthrough',
              'Add flecainide early: in TRDN disease full-dose beta-blockers are only partly effective (EHRA 2026). ESC 2022: class 2a for breakthrough on a beta-blocker.',
              [ 'trdnEhra2026', 'trdnEsc' ]
            ],
            [
              'Refractory to medical treatment',
              'Consider left cardiac sympathetic denervation (class 2a).',
              [ 'trdnEhra2026', 'trdnEsc' ]
            ],
            [
              'Follow-up',
              'Exercise testing and ECG monitoring at least yearly; EHRA 2026 advises twice yearly for rare CPVT forms, while most expert centers test yearly. Test sooner after dose changes or events, as electrophysiology directs.',
              [ 'trdnEhra2026' ]
            ]
          ]
        },
        {
          title: 'Act on events; test the family',
          decision: 'Refer when the trigger occurs, not at the next routine visit.',
          actions: [
            [
              'Syncope with exercise or strong emotion',
              'Urgent electrophysiology review.',
              [ 'trdnEsc', 'trdnClemens' ]
            ],
            [
              'Survived cardiac arrest',
              'Defibrillator with a beta-blocker and flecainide (class 1 in CPVT; defibrillator with beta-blocker class 1 in LQTS).',
              [ 'trdnEsc', 'trdnEscLqts' ]
            ],
            [
              'Arrhythmic syncope or polymorphic or bidirectional VT on the highest tolerated beta-blocker and flecainide',
              'Electrophysiology to consider a defibrillator (class 2a in CPVT) and/or sympathetic denervation.',
              [ 'trdnEsc', 'trdnEhra2026' ]
            ],
            [
              'Siblings',
              'Offer testing for both variants at any age; each full sibling has a 25% chance of being affected.',
              [ 'trdnGeneReviews', 'trdnWilde' ]
            ],
            [
              'Parents and children',
              'Parents are usually carriers, and every child is a carrier; carriers need no cardiac treatment.',
              [ 'trdnWilde', 'trdnGeneReviews' ]
            ],
            [
              'Partner, before a pregnancy',
              'Offer TRDN testing. If the partner carries no TRDN variant, every child is a carrier, not affected. If the partner is a carrier, each child has a 50% chance of being affected; prenatal and preimplantation testing are available.',
              [ 'trdnGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'After a defibrillator or sympathetic denervation, keep the beta-blocker going; neither replaces drug therapy.',
  details: [
    {
      title: 'Severity',
      text: 'Potentially lethal; recessive CPVT forms are more severe than dominant ones.',
      sources: [ 'trdnClemens', 'trdnWilde' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for recessive CPVT (2021), strong for recessive LQTS (2020); strong actionability in adults and children. TRDN explains about 1–2% of CPVT. ESC 2022 calls it unclear whether TRDN arrhythmia is a distinct entity.',
      sources: [ 'trdnClinGen', 'trdnWalsh', 'trdnAdler', 'trdnActionability', 'trdnEsc' ]
    },
    {
      title: 'Overlap phenotype',
      text: 'Modest QT prolongation with adrenergically triggered ventricular arrhythmia, so it may be labeled LQTS or CPVT; management draws on both.',
      sources: [ 'trdnWilde', 'trdnEhra2026' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'A carrier state: carriers normally have no phenotype and need no treatment or cardiac screening, and no dominant TRDN disease is established. Evaluate symptoms such as exertional syncope as usual. Offer the partner testing before a pregnancy; two carrier parents have a 25% chance of an affected child each pregnancy.',
    sources: [ 'trdnWilde', 'trdnClinGen', 'trdnGeneReviews' ]
  },
  notes: [
    'Recommendation classes follow the 2022 ESC guideline on ventricular arrhythmias and sudden cardiac death, read from the publisher PDF; its CPVT and LQTS recommendations are not TRDN-specific. TRDN-specific advice follows the 2026 EHRA consensus on very rare arrhythmia syndromes, read in full; its strength-of-evidence ratings are symbols that did not extract, so none are quoted. GeneReviews CPVT was read as its published summary through Europe PMC; the NCBI full text was behind a bot check. The registry was read as an abstract.',
    'All figures describe children ascertained after severe events in one small registry, are frequencies to last report rather than age-specific risks, and do not describe remaining risk for an adult.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'trdnEsc', 'trdnEhra2026', 'trdnGeneReviews', 'trdnClemens' ],
  sources: {
    trdnEsc: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: catecholaminergic polymorphic ventricular tachycardia',
      label: 'ESC 2022 · Section 7.2.6, Table 45',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Publisher PDF read. TRDN variants found in atypical catecholaminergic arrhythmia; unclear whether a distinct entity. CPVT: avoid competitive sport, strenuous exercise, and stressful environments (1, C); nonselective beta-blocker (1, C) and for genotype-positive patients without phenotype (2a, C); flecainide (2a, C); LCSD (2a, C); ICD with beta-blocker and flecainide after cardiac arrest (1, C); ICD should be considered for arrhythmogenic syncope or documented bidirectional or polymorphic VT on highest tolerated beta-blocker and flecainide (2a, C).'
    },
    trdnEscLqts: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: long QT syndrome',
      label: 'ESC 2022 · Section 7.2.2, Table 41',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Classes read; levels not reliably extracted from the two-column table. Avoid QT-prolonging drugs and avoid and correct electrolyte abnormalities (class 1); nonselective beta-blocker with documented QT prolongation (class 1) and to be considered with a pathogenic variant and normal QTc (class 2a); ICD with beta-blocker after cardiac arrest (class 1).'
    },
    trdnEscPregnancy: {
      title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: pregnancy',
      label: 'ESC 2022 · Section 8.1, Table 47',
      url: 'https://academic.oup.com/eurheartj/article/43/40/3997/6675633',
      type: 'European professional guideline',
      note: 'Continuation of beta-blockers during pregnancy and postpartum is recommended in LQTS and CPVT (class 1).'
    },
    trdnEscPregnancy2025: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Publisher full text read. Supports pre-pregnancy counselling for women with heart disease and Pregnancy Heart Team involvement for mWHO 2.0 class II–III and above. The beta-blocker continuation class rests on ESC 2022 (trdnEscPregnancy).'
    },
    trdnGeneReviews: {
      title: 'Catecholaminergic polymorphic ventricular tachycardia',
      label: 'GeneReviews · Napolitano et al.',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1289/',
      type: 'Clinical reference',
      note: 'Summary read through Europe PMC (PMID 20301466); full text not accessed. TRDN CPVT is autosomal recessive; 25% recurrence risk for siblings of an affected child when both parents are carriers; carrier testing needs the family variants; prenatal and preimplantation testing; avoid digitalis.'
    },
    trdnWilde: {
      title: 'EHRA/HRS/APHRS/LAHRS expert consensus statement on the state of genetic testing for cardiac diseases',
      label: 'Wilde et al. · Europace 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9435643/',
      type: 'International expert consensus',
      note: 'Full text read. Triadin knockout syndrome: cardiac arrest first in 71%, transient QT prolongation with T-wave inversion; compound heterozygosity common; heterozygous TRDN carriers normally have no phenotype and need no treatment; TRDN can give a CPVT-LQTS overlap; recessive CPVT more severe.'
    },
    trdnClinGen: {
      title: 'TRDN gene curation summary',
      label: 'ClinGen · TRDN',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:12261',
      type: 'Curated gene resource',
      note: 'Definitive for autosomal recessive CPVT (CPVT GCEP, January 2021); strong for autosomal recessive LQTS (LQTS GCEP, April 2020); actionability strong in adult and pediatric contexts; no dominant curation.'
    },
    trdnActionability: {
      title: 'Catecholaminergic polymorphic ventricular tachycardia: adult actionability summary report',
      label: 'ClinGen Actionability · AC042',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC042',
      type: 'Curated actionability report · Literature search March 2021',
      note: 'TRDN strong actionability; TRDN about 1–2% of CPVT; people with pathogenic TRDN variants can have muscle weakness; baseline ECG, Holter, exercise test, echocardiogram or MRI, genetics consultation.'
    },
    trdnWalsh: {
      title: 'Evaluation of gene validity for CPVT and short QT syndrome in sudden arrhythmic death',
      label: 'Walsh et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9009401/',
      type: 'ClinGen gene curation study',
      note: 'Full text read. TRDN definitive for recessive CPVT from biallelic loss-of-function cases and knockout mice; most cases presented in childhood with syncope or cardiac arrest.'
    },
    trdnAdler: {
      title: 'An international, multicentered, evidence-based reappraisal of genes reported to cause congenital long QT syndrome',
      label: 'Adler et al. · Circulation 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7017940/',
      type: 'ClinGen gene curation study',
      note: 'Abstract read. TRDN has strong or definitive evidence for LQTS with atypical features.'
    },
    trdnEhra2026: {
      title: 'Diagnosis and management of very rare primary arrhythmia syndromes in children and adults: a Clinical Consensus Statement of the European Heart Rhythm Association of the ESC',
      label: 'Sarquella-Brugada et al. · Europace 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13522997/',
      type: 'European clinical consensus statement',
      note: 'Full text read; strength-of-evidence symbols not extracted. TRDN: under 40 families described; syncope up to 25% and sudden cardiac arrest up to 77%; variable skeletal weakness; highest tolerated nadolol or propranolol, prompt flecainide (second line, Table 8), LCSD for refractory disease; Table 9 advises twice-yearly exercise testing for rare CPVT forms, while the text notes most expert hospitals test annually.'
    },
    trdnClemens: {
      title: 'International Triadin Knockout Syndrome Registry',
      label: 'Clemens et al. · Circ Genom Precis Med 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30649896/',
      type: 'International registry',
      note: 'Abstract read. 21 patients from 16 families: presentation with cardiac arrest 71% or syncope 24% at an average age of 3 years; T-wave inversion 84% and QTc above 480 ms 53% of 19 survivors; exercise ectopy in 8 of 9; ICD in 68%; breakthrough events in 74%; myopathy in 29%.'
    },
    trdnAltmann: {
      title: 'Homozygous/compound heterozygous triadin mutations associated with autosomal-recessive long-QT syndrome and pediatric sudden cardiac arrest: elucidation of the triadin knockout syndrome',
      label: 'Altmann et al. · Circulation 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25922419/',
      type: 'Discovery cohort',
      note: 'Abstract read. 5 TRDN-null patients with precordial T-wave inversion, persistent or transient QT prolongation, and exercise-induced cardiac arrest by age 3 years; yield 50% in patients 10 years or younger and 0% in older patients.'
    }
  }
};
