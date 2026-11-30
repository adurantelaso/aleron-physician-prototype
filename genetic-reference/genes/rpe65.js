// RPE65, biallelic (autosomal recessive RPE65-related retinal degeneration: Leber congenital amaurosis 2, early-onset severe retinal dystrophy, retinitis pigmentosa 20).
// One copy is a carrier state, except the dominant p.Asp477Gly variant; both covered in "If one copy is affected".
// Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'RPE65',
  meta: {
    full: 'retinoid isomerohydrolase RPE65',
    sub: 'Inherited retinal dystrophy',
    tags: 'RPE65 Leber congenital amaurosis LCA2 early-onset severe retinal dystrophy EOSRD retinitis pigmentosa RP20 inherited retinal disease night blindness nyctalopia visual field loss legal blindness gene therapy voretigene neparvovec Luxturna retina low vision p.Asp477Gly dominant carrier'
  },
  genotype: 'Biallelic',
  summary: 'Biallelic RPE65 variants cause a retinal dystrophy that starts in infancy or childhood with night blindness and reaches legal blindness, usually by early adulthood. Refer early to an inherited retinal disease specialist to assess eligibility for voretigene neparvovec.',
  table: {
    caption: 'Vision loss',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'age', label: 'Median age reached (years)' },
      { key: 'freq', label: 'Frequency in affected patients (%)' }
    ],
    rows: [
      {
        id: 'legal-blindness',
        name: 'Legal blindness (US criteria)',
        women: { age: 'About half by 18–20', freq: 'Not established' },
        men: { age: 'About half by 18–20', freq: 'Not established' }
      },
      {
        id: 'low-vision',
        name: 'Low vision by visual acuity',
        women: { age: '33.8', freq: 'Not established' },
        men: { age: '33.8', freq: 'Not established' }
      },
      {
        id: 'blindness',
        name: 'Blindness by visual acuity',
        women: { age: '41.4', freq: 'Not established' },
        men: { age: '41.4', freq: 'Not established' }
      },
      {
        id: 'night',
        name: 'Reported poor night vision',
        women: { age: 'Not established', freq: '54.3%' },
        men: { age: 'Not established', freq: '54.3%' }
      },
      {
        id: 'photophobia',
        name: 'Photophobia',
        women: { age: 'Not established', freq: '88.6%' },
        men: { age: 'Not established', freq: '88.6%' }
      },
      {
        id: 'nystagmus',
        name: 'Nystagmus',
        women: { age: 'Not established', freq: '78.6%' },
        men: { age: 'Not established', freq: '78.6%' }
      },
      {
        id: 'lens',
        name: 'Cataract or other lens opacity',
        women: { age: 'Not established', freq: '20.0%' },
        men: { age: 'Not established', freq: '20.0%' }
      },
      {
        id: 'erg',
        name: 'Undetectable electroretinogram',
        women: { age: 'Not established', freq: '76.5%' },
        men: { age: 'Not established', freq: '76.5%' }
      }
    ],
    note: 'Legal blindness: age by which about half are affected (GeneReviews, LCA; Chung 2019, 70 patients). Low vision and blindness: median ages in 43 Italian patients (Testa 2022). Frequencies at last record from the 70-patient chart review (Chung 2019), except ERG from 34 Italian patients (Testa 2022). All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Near-fully penetrant. No consistent genotype-phenotype correlation, though patients without loss-of-function variants had better acuity in one cohort.'
    ],
    sections: [
      {
        title: 'Legal blindness (US criteria)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: LCA: 50% legally blind (acuity 20/200 or worse, or fields under 20 degrees) by age 20 years, all by the fourth decade. Early-onset severe retinal dystrophy: many by the fourth decade. Juvenile RP: by age 40–50 years. In 70 patients, more than half by age 18 years and all from age 32 years. The table shows 18–20 years because the two sources give the age by which half are affected rather than a computed median.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: LCA: 50% legally blind (acuity 20/200 or worse, or fields under 20 degrees) by age 20 years, all by the fourth decade. Early-onset severe retinal dystrophy: many by the fourth decade. Juvenile RP: by age 40–50 years. In 70 patients, more than half by age 18 years and all from age 32 years. The table shows 18–20 years because the two sources give the age by which half are affected rather than a computed median.'
          }
        ],
        sources: [ 'rpe65GeneReviews', 'rpe65Chung', 'rpe65ClingenAc' ]
      },
      {
        title: 'Low vision and blindness by visual acuity',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 43 Italian patients (mean age 27.8 years, SD 19.7): median 33.8 years to low vision and 41.4 years to blindness by best-corrected acuity; mean acuity 2.0 logMAR (SD 1.0); central foveal thickness fell about 0.6% a year. In 70 patients, acuity was poor but fairly stable in the first decade, fell from about age 15–20 years and faster after 20; across patients, each additional year of age was associated with about 25 (III4e) to 37 (V4e) fewer sum total degrees of Goldmann field per eye.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 43 Italian patients (mean age 27.8 years, SD 19.7): median 33.8 years to low vision and 41.4 years to blindness by best-corrected acuity; mean acuity 2.0 logMAR (SD 1.0); central foveal thickness fell about 0.6% a year. In 70 patients, acuity was poor but fairly stable in the first decade, fell from about age 15–20 years and faster after 20; across patients, each additional year of age was associated with about 25 (III4e) to 37 (V4e) fewer sum total degrees of Goldmann field per eye.'
          }
        ],
        sources: [ 'rpe65Testa', 'rpe65Chung', 'rpe65ClingenAc' ]
      },
      {
        title: 'Symptoms',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 70 patients: poor night vision 54.3% (first reported at mean 12.0 years, range 2–43, likely lagging onset), photophobia 88.6% (mean 17.3 years), nystagmus 78.6%. Night blindness in LCA is present from infancy. Early mid-peripheral field loss is rarely noticed.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 70 patients: poor night vision 54.3% (first reported at mean 12.0 years, range 2–43, likely lagging onset), photophobia 88.6% (mean 17.3 years), nystagmus 78.6%. Night blindness in LCA is present from infancy. Early mid-peripheral field loss is rarely noticed.'
          }
        ],
        sources: [ 'rpe65ClingenAc', 'rpe65Chung', 'rpe65GeneReviews' ]
      },
      {
        title: 'Cataract or other lens opacity',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 14 of 70 (20.0%), 11 bilateral, first noted at mean age about 26 years. About half of people with RP of any cause eventually need cataract surgery.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 14 of 70 (20.0%), 11 bilateral, first noted at mean age about 26 years. About half of people with RP of any cause eventually need cataract surgery.'
          }
        ],
        sources: [ 'rpe65ClingenAc', 'rpe65Chung' ]
      },
      {
        title: 'Undetectable electroretinogram',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 26 of 34 Italian patients with ERG data (76.5%); reduced or undetectable at all ages.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 26 of 34 Italian patients with ERG data (76.5%); reduced or undetectable at all ages.'
          }
        ],
        sources: [ 'rpe65Testa', 'rpe65ClingenAc' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Refer for diagnosis and gene therapy; coordinate low vision and family testing.',
      summary: 'Viable retina declines with age, so refer promptly.',
      steps: [
        {
          title: 'Confirm the genotype and refer',
          decision: 'Do not wait for symptoms to worsen.',
          actions: [
            [
              'Before any referral or treatment',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the guidance in "If one copy is affected". Gene therapy requires confirmed biallelic disease.',
              [ 'rpe65Luxturna', 'rpe65GeneReviews' ]
            ],
            [
              'p.Asp477Gly alone',
              'Dominant form; see "If one copy is affected".',
              [ 'rpe65Clingen', 'rpe65Hull' ]
            ],
            [
              'At result',
              'Refer to an inherited retinal disease specialist for acuity, perimetry, OCT, fundus autofluorescence, and full-field ERG.',
              [ 'rpe65Aao', 'rpe65ClingenAc' ]
            ],
            [
              'At result',
              'Ask about night vision, bumping into things, glare, and reading; early field loss often goes unnoticed.',
              [ 'rpe65ClingenAc' ]
            ]
          ]
        },
        {
          title: 'Decide on gene therapy',
          decision: 'The retina specialist judges viable retina; a specialist gene therapy centre treats.',
          actions: [
            [
              'Viable retina, age 12 months or older',
              'Voretigene neparvovec: one-time subretinal injection, 1.5 × 10¹¹ vector genomes per eye, eyes on separate days at least 6 days apart. Not under 12 months; GeneReviews: 12 months to 65 years. The phase 3 trial enrolled age 3 years or older with acuity 20/60 or worse or fields under 20 degrees.',
              [ 'rpe65Luxturna', 'rpe65GeneReviews', 'rpe65Russell' ]
            ],
            [
              'Expected benefit',
              'At 1 year, mobility improved two or more light levels in 52% against 10% of controls; 65% navigated at 1 lux against none. Light sensitivity improved, acuity did not; benefit lasted 2 years.',
              [ 'rpe65Luxturna', 'rpe65Russell' ]
            ],
            [
              'Around surgery',
              'Oral prednisone 1 mg/kg/day (maximum 40 mg/day) for 7 days from 3 days before each eye, then a 10-day taper; manage its effect on glucose, blood pressure, and other conditions. No air travel or scuba diving until the intraocular air bubble resolves.',
              [ 'rpe65Luxturna' ]
            ],
            [
              'After treatment',
              'Treating team watches for endophthalmitis, raised intraocular pressure (15%), cataract (20%), retinal tears, macular hole, and chorioretinal atrophy.',
              [ 'rpe65Luxturna' ]
            ],
            [
              'Not eligible or declines',
              'Ask the specialist about clinical trials; genetic testing determines eligibility.',
              [ 'rpe65Aao' ]
            ]
          ]
        },
        {
          title: 'Keep eye and low vision care',
          decision: 'Confirm each review happens.',
          actions: [
            [
              'Yearly to every 2 years',
              'Retina review with perimetry, dilated examination, and OCT for cataract and cystoid macular edema (ClinGen: yearly perimetry and dilated examination; AAO: every 1–2 years); sooner for cystoid macular edema or cataract.',
              [ 'rpe65Aao', 'rpe65ClingenAc' ]
            ],
            [
              'Baseline, then every 1–2 years',
              'Low vision evaluation with mobility training and rehabilitation.',
              [ 'rpe65Aao', 'rpe65GeneReviews' ]
            ],
            [
              'Driving',
              'Confirm local vision standards by formal visual field testing, usually kinetic perimetry.',
              [ 'rpe65Aao' ]
            ],
            [
              'All patients',
              'Advise against high-dose vitamin E and smoking. A balanced diet meeting reference intakes suffices; consider DHA/EPA up to 500 mg/day and lutein up to 10 mg/day if intake is low. UV-blocking sunglasses and avoiding bright light are reasonable (animal evidence only). Discourage repeated eye pressing or poking, especially in children.',
              [ 'rpe65ClingenAc', 'rpe65GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Recessive: each sibling has a 1 in 4 chance of the same genotype.',
          actions: [
            [
              'Siblings, including young children',
              'Offer counseling and testing for both familial variants so affected siblings are evaluated while retina is viable.',
              [ 'rpe65GeneReviews', 'rpe65Aao' ]
            ],
            [
              'Children and partner',
              'Every child carries one variant. Offer the partner carrier testing, especially if related; if the partner is a carrier, each child has a 1 in 2 chance of disease.',
              [ 'rpe65GeneReviews', 'rpe65Aao' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Refer for diagnosis and gene therapy; coordinate low vision and family testing.',
      summary: 'Viable retina declines with age, so refer promptly.',
      steps: [
        {
          title: 'Confirm the genotype and refer',
          decision: 'Do not wait for symptoms to worsen.',
          actions: [
            [
              'Before any referral or treatment',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the guidance in "If one copy is affected". Gene therapy requires confirmed biallelic disease.',
              [ 'rpe65Luxturna', 'rpe65GeneReviews' ]
            ],
            [
              'p.Asp477Gly alone',
              'Dominant form; see "If one copy is affected".',
              [ 'rpe65Clingen', 'rpe65Hull' ]
            ],
            [
              'At result',
              'Refer to an inherited retinal disease specialist for acuity, perimetry, OCT, fundus autofluorescence, and full-field ERG.',
              [ 'rpe65Aao', 'rpe65ClingenAc' ]
            ],
            [
              'At result',
              'Ask about night vision, bumping into things, glare, and reading; early field loss often goes unnoticed.',
              [ 'rpe65ClingenAc' ]
            ]
          ]
        },
        {
          title: 'Decide on gene therapy',
          decision: 'The retina specialist judges viable retina; a specialist gene therapy centre treats.',
          actions: [
            [
              'Viable retina, age 12 months or older',
              'Voretigene neparvovec: one-time subretinal injection, 1.5 × 10¹¹ vector genomes per eye, eyes on separate days at least 6 days apart. Not under 12 months; GeneReviews: 12 months to 65 years. The phase 3 trial enrolled age 3 years or older with acuity 20/60 or worse or fields under 20 degrees.',
              [ 'rpe65Luxturna', 'rpe65GeneReviews', 'rpe65Russell' ]
            ],
            [
              'Expected benefit',
              'At 1 year, mobility improved two or more light levels in 52% against 10% of controls; 65% navigated at 1 lux against none. Light sensitivity improved, acuity did not; benefit lasted 2 years.',
              [ 'rpe65Luxturna', 'rpe65Russell' ]
            ],
            [
              'Around surgery',
              'Oral prednisone 1 mg/kg/day (maximum 40 mg/day) for 7 days from 3 days before each eye, then a 10-day taper; manage its effect on glucose, blood pressure, and other conditions. No air travel or scuba diving until the intraocular air bubble resolves.',
              [ 'rpe65Luxturna' ]
            ],
            [
              'After treatment',
              'Treating team watches for endophthalmitis, raised intraocular pressure (15%), cataract (20%), retinal tears, macular hole, and chorioretinal atrophy.',
              [ 'rpe65Luxturna' ]
            ],
            [
              'Not eligible or declines',
              'Ask the specialist about clinical trials; genetic testing determines eligibility.',
              [ 'rpe65Aao' ]
            ]
          ]
        },
        {
          title: 'Keep eye and low vision care',
          decision: 'Confirm each review happens.',
          actions: [
            [
              'Yearly to every 2 years',
              'Retina review with perimetry, dilated examination, and OCT for cataract and cystoid macular edema (ClinGen: yearly perimetry and dilated examination; AAO: every 1–2 years); sooner for cystoid macular edema or cataract.',
              [ 'rpe65Aao', 'rpe65ClingenAc' ]
            ],
            [
              'Baseline, then every 1–2 years',
              'Low vision evaluation with mobility training and rehabilitation.',
              [ 'rpe65Aao', 'rpe65GeneReviews' ]
            ],
            [
              'Driving',
              'Confirm local vision standards by formal visual field testing, usually kinetic perimetry.',
              [ 'rpe65Aao' ]
            ],
            [
              'All patients',
              'Advise against high-dose vitamin E and smoking. A balanced diet meeting reference intakes suffices; consider DHA/EPA up to 500 mg/day and lutein up to 10 mg/day if intake is low. UV-blocking sunglasses and avoiding bright light are reasonable (animal evidence only). Discourage repeated eye pressing or poking, especially in children.',
              [ 'rpe65ClingenAc', 'rpe65GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Recessive: each sibling has a 1 in 4 chance of the same genotype.',
          actions: [
            [
              'Siblings, including young children',
              'Offer counseling and testing for both familial variants so affected siblings are evaluated while retina is viable.',
              [ 'rpe65GeneReviews', 'rpe65Aao' ]
            ],
            [
              'Children and partner',
              'Every child carries one variant. Offer the partner carrier testing, especially if related; if the partner is a carrier, each child has a 1 in 2 chance of disease.',
              [ 'rpe65GeneReviews', 'rpe65Aao' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'If a retina specialist already follows the patient, confirm gene therapy eligibility was assessed and low vision services are in place.',
  details: [
    {
      title: 'Severity',
      text: 'Three overlapping phenotypes: LCA with signs in the first year of life; early-onset severe retinal dystrophy with night blindness in early childhood; juvenile RP from late childhood or adolescence, with central vision into early adulthood. Many reach no light perception by mid-adulthood. Some women with milder disease report unrecovered vision loss in pregnancy, without objective data.',
      sources: [ 'rpe65GeneReviews', 'rpe65ClingenAc' ]
    },
    {
      title: 'What treatment changes',
      text: 'Voretigene neparvovec supplies working RPE65 to surviving retinal pigment epithelium; it improves dim-light function but cannot restore lost retina. FDA approval 2017, EMA 2018.',
      sources: [ 'rpe65Luxturna', 'rpe65Russell', 'rpe65Aao', 'rpe65Chung' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: recessive retinopathy Definitive (May 2022), dominant Strong (February 2022); adult actionability Strong.',
      sources: [ 'rpe65Clingen', 'rpe65ClingenAc' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'One variant is a carrier state with no expected retinal disease; if a partner also carries one, each child has a 1 in 4 chance of disease. Exception: p.Asp477Gly causes dominant disease with adult-onset night blindness and central vision loss, severe by the fifth to eighth decades, with choroideremia-like atrophy; penetrance is incomplete (one carrier had good vision at 80 years). Arrange a dilated retinal examination; voretigene neparvovec is licensed only for biallelic disease.',
    sources: [ 'rpe65Hull', 'rpe65Bowne', 'rpe65Clingen', 'rpe65Luxturna' ]
  },
  notes: [
    'Treatment follows the US voretigene neparvovec label (revised May 2022), read for indication, dosing, warnings, adverse reactions, pediatric use, and trial results; eye care follows the AAO clinical statement on assessment of inherited retinal degenerations (October 2022), read in full. No 2016 AAO statement was found; the 2022 statement is the current version. The ClinGen adult actionability report (version 1.1.0, literature to February 2019) supplied surveillance and circumstances to avoid.',
    'Read secondhand or in part: GeneReviews Autosomal Recessive RPE65-Related Retinal Degeneration (Koritala and Pennesi) as its Europe PMC abstract, because NCBI Bookshelf showed a bot check; Chung 2019 frequencies through the ClinGen summary; Russell 2017, Testa 2022, Hull 2016, and Bowne 2011 as abstracts. The upper age of 65 years for gene therapy comes from GeneReviews; the US label sets no upper age.',
    'An adult with biallelic RPE65 variants and normal vision would be unusual; if vision and retinal examination are normal, ask the specialist and the laboratory to re-review phase and variant classification. Frequencies come from referred patients.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'rpe65Luxturna', 'rpe65Aao', 'rpe65ClingenAc', 'rpe65GeneReviews', 'rpe65Chung' ],
  sources: {
    rpe65Luxturna: {
      title: 'LUXTURNA (voretigene neparvovec-rzyl) intraocular suspension for subretinal injection: prescribing information',
      label: 'FDA label · Luxturna (revised 2022)',
      url: 'https://www.gene.com/download/pdf/luxturna_prescribing.pdf',
      type: 'Drug label',
      note: 'Indicated for confirmed biallelic RPE65 mutation-associated retinal dystrophy with viable retinal cells as judged by the treating physician; 1.5 × 10¹¹ vg per eye, eyes at least 6 days apart; prednisone 1 mg/kg/day (maximum 40 mg) for 7 days then taper; not recommended under 12 months; cataract 20% and raised IOP 15% of 41 subjects; no air travel or diving with an air bubble; mobility score change of 2 or more in 52% against 10%; acuity unchanged.'
    },
    rpe65Russell: {
      title: 'Efficacy and safety of voretigene neparvovec (AAV2-hRPE65v2) in patients with RPE65-mediated inherited retinal dystrophy: a randomised, controlled, open-label, phase 3 trial',
      label: 'Russell et al. · Lancet 2017',
      url: 'https://doi.org/10.1016/S0140-6736(17)31868-8',
      type: 'Randomised controlled trial',
      note: 'Abstract read. 31 participants aged 3 years or older with acuity 20/60 or worse or fields under 20 degrees and sufficient viable retina; mean mobility change 1.8 against 0.2 light levels; 65% passed at 1 lux against none.'
    },
    rpe65Aao: {
      title: 'Guidelines on clinical assessment of patients with inherited retinal degenerations',
      label: 'AAO · Clinical statement 2022',
      url: 'https://www.aao.org/clinical-statement/guidelines-on-clinical-assessment-of-patients-with',
      type: 'Professional clinical statement',
      note: 'Duncan et al., October 2022. Baseline acuity, imaging, perimetry, and ERG; follow-up every 1–2 years; cystoid macular edema and cataract; low vision evaluation at baseline and every 1–2 years; genetic testing required for RPE65 gene therapy eligibility and trials; genetic counseling and testing of at-risk relatives; kinetic perimetry for driving licensing.'
    },
    rpe65GeneReviews: {
      title: 'Autosomal Recessive RPE65-Related Retinal Degeneration',
      label: 'GeneReviews · RPE65',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK549574/',
      type: 'Clinical reference',
      note: 'Koritala and Pennesi. Read as Europe PMC abstract. LCA, EOSRD, and juvenile RP phenotypes; 50% legally blind by age 20 years and all by the fourth decade in LCA; gene therapy from 12 months to 65 years; diet to reference intakes with DHA/EPA up to 500 mg/day and lutein up to 10 mg/day if needed; low vision services; testing of at-risk siblings.'
    },
    rpe65Chung: {
      title: 'The natural history of inherited retinal dystrophy due to biallelic mutations in the RPE65 gene',
      label: 'Chung et al. · Am J Ophthalmol 2019',
      url: 'https://doi.org/10.1016/j.ajo.2018.09.024',
      type: 'Multicentre retrospective chart review',
      note: 'Abstract read; frequencies through ClinGen. 70 patients; acuity and fields decline with age, accelerating after 20; no genotype-phenotype correlation; legal blindness in more than half by 18 and all from 32 years; night vision complaints 54.3%, photophobia 88.6%, nystagmus 78.6%, lens opacity 20.0%.'
    },
    rpe65Testa: {
      title: 'RPE65-associated retinopathies in the Italian population: a longitudinal natural history study',
      label: 'Testa et al. · IOVS 2022',
      url: 'https://doi.org/10.1167/iovs.63.2.13',
      type: 'Multicentre retrospective cohort',
      note: 'Abstract read. 43 patients; median age 33.8 years to low vision and 41.4 years to blindness by acuity; undetectable ERG in 76.5%; better acuity without loss-of-function variants.'
    },
    rpe65ClingenAc: {
      title: 'Biallelic RPE65 mutation-associated retinal dystrophy: adult actionability summary report',
      label: 'ClinGen · Actionability AC012',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC012',
      type: 'Curation database',
      note: 'Version 1.1.0, literature to February 2019; Strong actionability (10NN). Natural history and frequencies from Chung 2019; annual perimetry and dilated examination; avoid high-dose vitamin E, smoking, eye pressing, and bright light; late presentation; gene therapy adverse events.'
    },
    rpe65Clingen: {
      title: 'RPE65 gene-disease validity and actionability',
      label: 'ClinGen · RPE65',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:10294',
      type: 'Curation database',
      note: 'Recessive RPE65-related retinopathy: Definitive (Retina GCEP, May 24, 2022). Dominant RPE65-related retinopathy: Strong (February 7, 2022). Adult actionability Strong (2019).'
    },
    rpe65Hull: {
      title: 'The clinical features of retinal disease due to a dominant mutation in RPE65',
      label: 'Hull et al. · Mol Vis 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4901053/',
      type: 'Family case series',
      note: 'Abstract read. Two families heterozygous for p.Asp477Gly: adult-onset night blindness and central visual disturbance progressing to severe loss by the fifth to eighth decades, choroideremia-like atrophy; one carrier unaffected at 80 years.'
    },
    rpe65Bowne: {
      title: 'A dominant mutation in RPE65 identified by whole-exome sequencing causes retinitis pigmentosa with choroidal involvement',
      label: 'Bowne et al. · Eur J Hum Genet 2011',
      url: 'https://doi.org/10.1038/ejhg.2011.86',
      type: 'Family linkage study',
      note: 'Abstract read. p.Asp477Gly segregated with dominant RP in two Irish families (combined LOD 5.3), the first dominant RPE65 variant.'
    }
  }
};
