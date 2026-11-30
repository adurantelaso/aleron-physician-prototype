// COL5A1 record for the Aleron 163-gene reference. Heterozygous page (classical Ehlers-Danlos syndrome).
// Shared plan steps are defined once so the women's and men's plans stay identical
// except for the pregnancy step.
export default {
  symbol: 'COL5A1',
  meta: {
    full: 'Collagen type V alpha 1 chain',
    sub: 'Classical Ehlers-Danlos syndrome',
    tags: 'Classical EDS Ehlers-Danlos skin hyperextensibility atrophic scarring joint hypermobility bruising aortic root mitral valve prolapse arterial dissection connective tissue'
  },
  genotype: 'Heterozygous',
  summary: 'Classical Ehlers-Danlos syndrome: fragile, stretchy skin with wide atrophic scars, easy bruising, and loose joints. Aortic root dilation is uncommon and mild; arterial dissection or rupture is rare but reported almost only with COL5A1.',
  table: {
    caption: 'Skin, joint, and cardiovascular features',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'cohort', label: 'Frequency, confirmed cEDS cohort (%)' },
      { key: 'other', label: 'Frequency, other cohorts and reviews (%)' }
    ],
    rows: [
      {
        id: 'scarring',
        name: 'Widened atrophic scarring',
        women: { cohort: '92%', other: '96%' },
        men: { cohort: '92%', other: '96%' }
      },
      {
        id: 'hyperextensibility',
        name: 'Skin hyperextensibility',
        women: { cohort: '80%', other: '95%' },
        men: { cohort: '80%', other: '95%' }
      },
      {
        id: 'bruising',
        name: 'Easy bruising',
        women: { cohort: '87%', other: '60%' },
        men: { cohort: '87%', other: '60%' }
      },
      {
        id: 'hypermobility',
        name: 'Generalized joint hypermobility',
        women: { cohort: '59%', other: '77%' },
        men: { cohort: '59%', other: '77%' }
      },
      {
        id: 'dislocation',
        name: 'Joint subluxation or dislocation',
        women: { cohort: 'Not established', other: '63%' },
        men: { cohort: 'Not established', other: '63%' }
      },
      {
        id: 'mvp',
        name: 'Mitral valve prolapse',
        women: { cohort: '42%', other: 'Not established' },
        men: { cohort: '42%', other: 'Not established' }
      },
      {
        id: 'aortic-root',
        name: 'Aortic root dilation',
        women: { cohort: '1 of 39 adults', other: '6–33%' },
        men: { cohort: '5 of 27 adults', other: '6–33%' }
      },
      {
        id: 'arterial',
        name: 'Arterial dissection, aneurysm, or rupture',
        women: { cohort: 'Not established', other: '4.5%', preliminary: true },
        men: { cohort: 'Not established', other: '4.5%', preliminary: true }
      }
    ],
    note: 'All rows pool both sexes except the confirmed-cohort aortic root cells, which are by sex. Confirmed cohort: 75 patients, one Italian center, genes pooled (mostly COL5A1). Other: published case summaries, echocardiogram series, and referral cohorts, all clinic-ascertained; see Evidence. † Rare, variant-dependent; 4.5% is one UK series of 154.'
  },
  riskDetails: {
    notes: [
      'Presumed fully penetrant, with variable severity. COL5A1 is 81–84% of confirmed cases. Cohorts are clinic-ascertained and pool genes; panel-found carriers may be milder. No published OR.'
    ],
    sections: [
      {
        title: 'Widened atrophic scarring',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 92% of 75 confirmed patients; 96% of 171 published patients. Hyperextensibility with atrophic scarring together: 78.7%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 92% of 75 confirmed patients; 96% of 171 published patients. Hyperextensibility with atrophic scarring together: 78.7%.'
          }
        ],
        sources: [ 'col5a1Ritelli', 'col5a1ClinGenAction' ]
      },
      {
        title: 'Skin hyperextensibility',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 80% of 75 confirmed; 94.5% of 171 published. Skin fragility 89.3% and 67.4%; soft doughy skin 78.7% and 81%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 80% of 75 confirmed; 94.5% of 171 published. Skin fragility 89.3% and 67.4%; soft doughy skin 78.7% and 81%.'
          }
        ],
        sources: [ 'col5a1Ritelli', 'col5a1ClinGenAction' ]
      },
      {
        title: 'Easy bruising',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 86.7% of 75 confirmed; 59.7% of 171 published. Gum bleeding or recurrent nosebleeds 41.3%, with normal coagulation studies.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 86.7% of 75 confirmed; 59.7% of 171 published. Gum bleeding or recurrent nosebleeds 41.3%, with normal coagulation studies.'
          }
        ],
        sources: [ 'col5a1Ritelli', 'col5a1ClinGenAction' ]
      },
      {
        title: 'Generalized joint hypermobility',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Beighton 5 or more in 58.7% of 75 confirmed, with no correlation with age or sex; 77% of 171 published.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Beighton 5 or more in 58.7% of 75 confirmed, with no correlation with age or sex; 77% of 171 published.'
          }
        ],
        sources: [ 'col5a1Ritelli', 'col5a1ClinGenAction' ]
      },
      {
        title: 'Joint subluxation or dislocation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled, confirmed cohort: dislocations 34.1% of adults versus 3.2% of children; sprains 59.1% versus 25.8%; any joint-instability complication 93.3%. 62.8% of 171 published.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled, confirmed cohort: dislocations 34.1% of adults versus 3.2% of children; sprains 59.1% versus 25.8%; any joint-instability complication 93.3%. 62.8% of 171 published.'
          }
        ],
        sources: [ 'col5a1Ritelli', 'col5a1ClinGenAction' ]
      },
      {
        title: 'Mitral valve prolapse',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 42.4% of the confirmed cohort (56.4% of adults, 22.2% of children); mild regurgitation, none needed surgery. 6.0% of 252 with hypermobile or classical EDS combined.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 42.4% of the confirmed cohort (56.4% of adults, 22.2% of children); mild regurgitation, none needed surgery. 6.0% of 252 with hypermobile or classical EDS combined.'
          }
        ],
        sources: [ 'col5a1Ritelli', 'col5a1Atzinger', 'col5a1ClinGenAction' ]
      },
      {
        title: 'Aortic root dilation',
        rows: [
          {
            label: 'Women',
            text: '1 of 39 adult women in the confirmed cohort, against 5 of 27 men; non-progressive. Sexes pooled: 9.1% of the confirmed cohort, adults only; 3 of 50 (6%) on screening echocardiography, median age 16 years, no rupture or root replacement. 14 of 42 (33%) clinically diagnosed, more than 2 SD above norms. Dilation before age 14 years mostly resolved later (252 patients).'
          },
          {
            label: 'Men',
            text: '5 of 27 adult men in the confirmed cohort, against 1 of 39 women; non-progressive. Sexes pooled: 9.1% of the confirmed cohort, adults only; 3 of 50 (6%) on screening echocardiography, median age 16 years, no rupture or root replacement. 14 of 42 (33%) clinically diagnosed, more than 2 SD above norms. Dilation before age 14 years mostly resolved later (252 patients).'
          }
        ],
        sources: [ 'col5a1Ritelli', 'col5a1ClinGenAction', 'col5a1Wenstrup', 'col5a1Atzinger' ]
      },
      {
        title: 'Arterial dissection, aneurysm, or rupture',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 1.4% vascular complications (type not specified; COL5A1 and COL5A2 pooled) in 145 Belgian referral probands with type V collagen defects. 7 of 154 (4.5%) UK patients, all COL5A1 (2 of uncertain significance); 2 abdominal aortic aneurysms. None in the 75-patient cohort. Published cases (biased upward): 12 of 110 with COL5A1 or COL5A2, dissection in 6 and aneurysm in 3, all COL5A1; 3 adults died of rupture, mean age 35 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 1.4% vascular complications (type not specified; COL5A1 and COL5A2 pooled) in 145 Belgian referral probands with type V collagen defects. 7 of 154 (4.5%) UK patients, all COL5A1 (2 of uncertain significance); 2 abdominal aortic aneurysms. None in the 75-patient cohort. Published cases (biased upward): 12 of 110 with COL5A1 or COL5A2, dissection in 6 and aneurysm in 3, all COL5A1; 3 adults died of rupture, mean age 35 years.'
          },
          {
            label: 'By variant type',
            text: 'p.(Gly514Ser): 4 unrelated people with dissections and fibromuscular dysplasia. Higher risk with C-terminal glycine substitutions is debated.'
          }
        ],
        sources: [ 'col5a1Colman', 'col5a1Angwin', 'col5a1Ritelli', 'col5a1Dhondt', 'col5a1Richer' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate echocardiogram, wound precautions, activity here; refer joints, pregnancy.',
      summary: 'Specialists handle the diagnosis, joint care, and pregnancy.',
      steps: [
        {
          title: 'Confirm the diagnosis and variant',
          decision: 'One recurrent variant carries arterial risk.',
          actions: [
            [
              'Clinical genetics',
              'Confirm the major criteria: skin hyperextensibility with atrophic scarring, and generalized joint hypermobility.',
              [ 'col5a1Malfait', 'col5a1Ritelli', 'col5a1ClinGenGene', 'col5a1Bowen' ]
            ],
            [
              'c.1540G>A, p.(Gly514Ser)',
              'Linked to arterial aneurysm, dissection, tortuosity, and multifocal fibromuscular dysplasia. Refer to vascular medicine; discuss head-to-pelvis arterial imaging (no guideline interval).',
              [ 'col5a1Richer' ]
            ],
            [
              'Uncertain significance, or another condition named',
              'Do not start this pathway; ask clinical genetics what the classification rests on.',
              [ 'acmg', 'col5a1Angwin' ]
            ]
          ]
        },
        {
          title: 'Order baseline echocardiogram and checks',
          decision: 'Repeat imaging only if the first study is abnormal.',
          actions: [
            [
              'At result',
              'Echocardiogram with aortic root diameter in cm and Z-score, and valves.',
              [ 'col5a1ClinGenAction', 'col5a1GeneReviews' ]
            ],
            [
              'Adult, normal first echocardiogram',
              'No routine repeat; dilation rarely progresses.',
              [ 'col5a1ClinGenAction', 'col5a1Ritelli' ]
            ],
            [
              'Aortic root dilation or mitral valve prolapse',
              'Echocardiogram every year with cardiology review.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ],
            [
              'Severe bruising or prolonged bleeding',
              'Check clotting studies before attributing it to EDS.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ],
            [ 'Adults', 'Consider DEXA bone density (expert recommendation).', [ 'col5a1ClinGenAction' ] ]
          ]
        },
        {
          title: 'Protect skin; plan every procedure',
          decision: 'Record precautions where every clinician will see them.',
          actions: [
            [
              'Laceration or surgical wound',
              'Tension-free two-layer closure; skin sutures in about twice as long; tape adjacent skin. High-tension or cosmetic wounds: an EDS-experienced surgeon.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ],
            [
              'Surgery or anesthesia',
              'Pad and position carefully, remove tape gently, avoid tourniquets and central or arterial lines where possible (expert recommendation).',
              [ 'col5a1ClinGenAction' ]
            ],
            [
              'Easy bruising or bleeding',
              'Vitamin C may reduce bruising. Plan desmopressin with hematology before dental or surgical procedures.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ],
            [
              'Skin care',
              'Protective padding, limited sun, no scar "vanishing" products (may worsen atrophic scarring).',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Protect joints; refer for joint care',
          decision: 'Refer when instability or pain limits function.',
          actions: [
            [
              'Exercise counseling',
              'Avoid contact sports and heavy joint strain or overextension; encourage low-impact strengthening such as swimming.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ],
            [
              'Recurrent sprains, dislocations, or joint pain',
              'Physical therapy, orthopedics, or rheumatology for strengthening, braces, and aids; anti-inflammatory drugs for pain.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy with obstetrics',
          decision: 'Refer to obstetrics early in any pregnancy.',
          actions: [
            [
              'Considering pregnancy',
              'Genetic counseling: 50% transmission; prenatal and preimplantation testing available.',
              [ 'col5a1GeneReviews' ]
            ],
            [
              'Pregnant',
              'Multidisciplinary obstetric, genetics, and cardiology care; repeat echocardiogram in pregnancy if the aortic root is dilated; physiotherapy for pelvic instability. Watch for cervical insufficiency (consider cervical length imaging at 16–20 weeks), preterm labor, and growth restriction. Plan for perineal tearing and postpartum hemorrhage: experienced repair; consider prompt episiotomy, prophylactic desmopressin, tranexamic acid, and postpartum oxytocin (expert recommendations).',
              [ 'col5a1ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Sudden severe chest, back, abdominal, or limb pain',
              'Emergency evaluation for arterial dissection or rupture.',
              [ 'col5a1Dhondt', 'col5a1Angwin' ]
            ],
            [
              'Personal or family history of arterial dissection, aneurysm, or rupture',
              'Refer to vascular medicine for noninvasive head-to-pelvis imaging.',
              [ 'col5a1Angwin', 'col5a1Ritelli' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives; each child has a 50% chance of inheriting it. About half of cases are new.',
              [ 'col5a1GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate echocardiogram, wound precautions, activity here; refer joint care.',
      summary: 'Specialists handle the diagnosis and joint care.',
      steps: [
        {
          title: 'Confirm the diagnosis and variant',
          decision: 'One recurrent variant carries arterial risk.',
          actions: [
            [
              'Clinical genetics',
              'Confirm the major criteria: skin hyperextensibility with atrophic scarring, and generalized joint hypermobility.',
              [ 'col5a1Malfait', 'col5a1Ritelli', 'col5a1ClinGenGene', 'col5a1Bowen' ]
            ],
            [
              'c.1540G>A, p.(Gly514Ser)',
              'Linked to arterial aneurysm, dissection, tortuosity, and multifocal fibromuscular dysplasia. Refer to vascular medicine; discuss head-to-pelvis arterial imaging (no guideline interval).',
              [ 'col5a1Richer' ]
            ],
            [
              'Uncertain significance, or another condition named',
              'Do not start this pathway; ask clinical genetics what the classification rests on.',
              [ 'acmg', 'col5a1Angwin' ]
            ]
          ]
        },
        {
          title: 'Order baseline echocardiogram and checks',
          decision: 'Repeat imaging only if the first study is abnormal.',
          actions: [
            [
              'At result',
              'Echocardiogram with aortic root diameter in cm and Z-score, and valves.',
              [ 'col5a1ClinGenAction', 'col5a1GeneReviews' ]
            ],
            [
              'Adult, normal first echocardiogram',
              'No routine repeat; dilation rarely progresses.',
              [ 'col5a1ClinGenAction', 'col5a1Ritelli' ]
            ],
            [
              'Aortic root dilation or mitral valve prolapse',
              'Echocardiogram every year with cardiology review.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ],
            [
              'Severe bruising or prolonged bleeding',
              'Check clotting studies before attributing it to EDS.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ],
            [ 'Adults', 'Consider DEXA bone density (expert recommendation).', [ 'col5a1ClinGenAction' ] ]
          ]
        },
        {
          title: 'Protect skin; plan every procedure',
          decision: 'Record precautions where every clinician will see them.',
          actions: [
            [
              'Laceration or surgical wound',
              'Tension-free two-layer closure; skin sutures in about twice as long; tape adjacent skin. High-tension or cosmetic wounds: an EDS-experienced surgeon.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ],
            [
              'Surgery or anesthesia',
              'Pad and position carefully, remove tape gently, avoid tourniquets and central or arterial lines where possible (expert recommendation).',
              [ 'col5a1ClinGenAction' ]
            ],
            [
              'Easy bruising or bleeding',
              'Vitamin C may reduce bruising. Plan desmopressin with hematology before dental or surgical procedures.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ],
            [
              'Skin care',
              'Protective padding, limited sun, no scar "vanishing" products (may worsen atrophic scarring).',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Protect joints; refer for joint care',
          decision: 'Refer when instability or pain limits function.',
          actions: [
            [
              'Exercise counseling',
              'Avoid contact sports and heavy joint strain or overextension; encourage low-impact strengthening such as swimming.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ],
            [
              'Recurrent sprains, dislocations, or joint pain',
              'Physical therapy, orthopedics, or rheumatology for strengthening, braces, and aids; anti-inflammatory drugs for pain.',
              [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Sudden severe chest, back, abdominal, or limb pain',
              'Emergency evaluation for arterial dissection or rupture.',
              [ 'col5a1Dhondt', 'col5a1Angwin' ]
            ],
            [
              'Personal or family history of arterial dissection, aneurysm, or rupture',
              'Refer to vascular medicine for noninvasive head-to-pelvis imaging.',
              [ 'col5a1Angwin', 'col5a1Ritelli' ]
            ],
            [
              'Clinical genetics',
              'Test first-degree relatives; each child has a 50% chance of inheriting it. About half of cases are new.',
              [ 'col5a1GeneReviews' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Genetic counseling: 50% transmission; prenatal and preimplantation testing available.',
              [ 'col5a1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Hernias, scoliosis, pes planus, chronic pain, and gastrointestinal symptoms have no screening schedule; ask at routine visits.',
    sources: [ 'col5a1ClinGenAction', 'col5a1GeneReviews' ]
  },
  otherGuidance: {
    title: 'Other COL5A1-related care',
    items: [
      {
        name: 'Precautionary arterial imaging',
        text: 'One center suggests brain, chest, and abdominal MRI at diagnosis in adults, then duplex ultrasound every 4–5 years if normal. Single-center opinion.',
        sources: [ 'col5a1Ritelli' ]
      },
      {
        name: 'Children',
        text: 'Physiotherapy for low muscle tone or delayed motor development; padding or shin guards. After a normal first echocardiogram, follow the pediatric cardiologist’s schedule.',
        sources: [ 'col5a1GeneReviews', 'col5a1ClinGenAction' ]
      }
    ]
  },
  closingNote: null,
  details: [
    {
      title: 'Severity',
      text: 'Mostly skin and joint morbidity; life expectancy unaffected except for rare arterial rupture. ClinGen severity 2 of 3.',
      sources: [ 'col5a1ClinGenAction' ]
    },
    {
      title: 'Diagnosis',
      text: 'Minimal criteria for suspicion: hyperextensibility with atrophic scarring plus either generalized joint hypermobility or 3 minor criteria. Both major criteria were met by 49% in one Italian cohort and 85.6% in a Belgian referral cohort; a confirmed carrier may not look classic.',
      sources: [ 'col5a1Malfait', 'col5a1Ritelli', 'col5a1Colman', 'col5a1Bowen' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive (autosomal dominant, 2021), haploinsufficiency sufficient; actionability moderate (2025), effectiveness evidence poor.',
      sources: [ 'col5a1ClinGenGene', 'col5a1ClinGenAction' ]
    },
    {
      title: 'Variant type',
      text: 'Mostly null alleles; collagenous-domain missense variants and exon deletions also occur. No genotype-phenotype correlation beyond the arterial associations. Cardiovascular findings are treated in the standard way.',
      sources: [ 'col5a1Ritelli', 'col5a1ClinGenGene', 'col5a1GeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the heterozygous plan above. Rare and not well defined. A boy homozygous for p.Gly530Ser had mild classical EDS; his heterozygous parents were clinically mild or unaffected (soft skin in the mother) with ultrastructural collagen changes. Recessive classical EDS from variants in an alternatively spliced exon is reported. Refer to clinical genetics, use at least the plan above, and test both parental lines.',
    sources: [ 'col5a1Giunta', 'col5a1Recessive' ]
  },
  notes: [
    'Management follows GeneReviews (Malfait, Symoens, Syx; revision February 1, 2024), read as its published summary through Europe PMC because the NCBI full text was behind a bot check, and the ClinGen adult actionability report for classical EDS (literature to February 2025), which supplied the echocardiogram, procedure, pregnancy, and avoidance guidance. Nearly all of this guidance is expert opinion. The 2017 classification and the 2017 classical EDS review (Bowen) were read as abstracts only.',
    'No US or European cardiology guideline gives classical EDS-specific recommendations; the 2022 ACC/AHA aortic guideline does not address it. Arterial surveillance advice for COL5A1 comes from case series and single-center opinion.',
    'Figures are point frequencies in clinic cohorts and published case summaries, not lifetime or remaining risk, and pool COL5A1 with COL5A2 except where stated.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'col5a1GeneReviews', 'col5a1ClinGenAction', 'col5a1Malfait', 'col5a1Bowen' ],
  sources: {
    col5a1GeneReviews: {
      title: 'Classic Ehlers-Danlos syndrome',
      label: 'GeneReviews · Classic EDS summary',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1244/',
      type: 'Clinical reference · Revision February 2024',
      note: 'Summary read through Europe PMC (PMID 20301422); full text not accessed. Supports two-layer tension-free closure with prolonged suture time and taping, protective padding, physiotherapy and bracing, vitamin C for bruising, desmopressin for bleeding time, clotting studies for severe bruising, yearly echocardiogram if aortic dilation or mitral prolapse, avoiding heavy joint-strain sports, 50% transmission and about 50% de novo.'
    },
    col5a1ClinGenAction: {
      title: 'Classic Ehlers-Danlos syndrome: adult actionability summary report',
      label: 'ClinGen Actionability · AC089',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC089',
      type: 'Curated actionability review · Literature to February 2025',
      note: 'Moderate actionability. Baseline echocardiogram with no repeat after a normal adult study, DEXA, wound care, vitamin C, desmopressin, surgical and anesthesia precautions, sports and sun avoidance, pregnancy care (cervical length at 16–20 weeks, desmopressin, tranexamic acid, oxytocin); feature frequencies in 171 published patients (from Doolan 2023), 3 of 50 with aortic dilation (GeneReviews 2007), COL5A1 about 81% of cases.'
    },
    col5a1ClinGenGene: {
      title: 'COL5A1 gene curation summary',
      label: 'ClinGen · COL5A1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:2209',
      type: 'Curated gene resource',
      note: 'Definitive for Ehlers-Danlos syndrome, classic type (AD, General GCEP, 2021); haploinsufficiency score 3; moderate adult and pediatric actionability (2025).'
    },
    col5a1Malfait: {
      title: 'The 2017 international classification of the Ehlers-Danlos syndromes',
      label: 'Malfait et al. · Am J Med Genet C 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28306229/',
      type: 'International classification',
      note: 'Abstract read. 13 subtypes with clinical criteria; definite diagnosis of every subtype except hypermobile EDS relies on molecular confirmation. Criteria details as restated in Ritelli 2020.'
    },
    col5a1Bowen: {
      title: 'Ehlers-Danlos syndrome, classical type',
      label: 'Bowen et al. · Am J Med Genet C 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28192633/',
      type: 'International consortium review',
      note: 'Abstract read only; the publisher full text could not be accessed. Type V collagen defects cause classical EDS; diagnosis should be confirmed, preferably by genetic testing.'
    },
    col5a1Ritelli: {
      title: 'Multisystemic manifestations in a cohort of 75 classical Ehlers-Danlos syndrome patients: natural history and nosological perspectives',
      label: 'Ritelli et al. · Orphanet J Rare Dis 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7393722/',
      type: 'Single-center cohort of confirmed patients',
      note: '75 molecularly confirmed patients (COL5A1, COL5A2, and COL1A1 pooled): feature frequencies by age and sex, mitral prolapse 42.4%, non-progressive aortic root dilation 9.1% (5 of 27 men, 1 of 39 women), no large-artery rupture; authors suggest precautionary arterial MRI in adults.'
    },
    col5a1Colman: {
      title: 'Clinical and molecular characteristics of 168 probands and 65 relatives with a clinical presentation of classical Ehlers-Danlos syndrome',
      label: 'Colman et al. · Hum Mutat 2021',
      url: 'https://pubmed.ncbi.nlm.nih.gov/34265140/',
      type: 'Referral cohort',
      note: 'Abstract read. Type V collagen defects in 145 probands, 83.5% COL5A1 and 16.5% COL5A2; 85.6% met both major criteria; vascular complications in 1.4% (type not specified).'
    },
    col5a1Angwin: {
      title: 'Arterial complications in classical Ehlers-Danlos syndrome: a case series',
      label: 'Angwin et al. · J Med Genet 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32467296/',
      type: 'National service case series',
      note: 'Abstract read. 7 of 154 UK patients (4.5%) had arterial complications, all with COL5A1 variants (2 of uncertain significance); 2 abdominal aortic aneurysms.'
    },
    col5a1Dhondt: {
      title: 'Vascular phenotypes in nonvascular subtypes of the Ehlers-Danlos syndrome: a systematic review',
      label: 'D’hondt et al. · Genet Med 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5993673/',
      type: 'Systematic review of published cases',
      note: 'Classical EDS with COL5A1 or COL5A2: vascular complications in 12 of 110, arterial dissection 6 and aneurysm 3, all COL5A1; 3 adult deaths from arterial rupture, mean age 35 years. Case reports dominate, so frequencies are biased upward.'
    },
    col5a1Wenstrup: {
      title: 'Prevalence of aortic root dilation in the Ehlers-Danlos syndrome',
      label: 'Wenstrup et al. · Genet Med 2002',
      url: 'https://pubmed.ncbi.nlm.nih.gov/12180144/',
      type: 'Clinic echocardiography series',
      note: 'Abstract read. Aortic root more than 2 SD above norms in 14 of 42 with clinically diagnosed classical EDS; not molecularly confirmed.'
    },
    col5a1Atzinger: {
      title: 'Cross-sectional and longitudinal assessment of aortic root dilation and valvular anomalies in hypermobile and classic Ehlers-Danlos syndrome',
      label: 'Atzinger et al. · J Pediatr 2011',
      url: 'https://pubmed.ncbi.nlm.nih.gov/21193204/',
      type: 'Clinic echocardiography series',
      note: 'Abstract read. 252 patients with hypermobile or classic EDS combined: mitral prolapse 6.0%; dilation before 14 years usually not present later.'
    },
    col5a1Richer: {
      title: 'A novel recurrent COL5A1 genetic variant is associated with a dysplasia-associated arterial disease exhibiting dissections and fibromuscular dysplasia',
      label: 'Richer et al. · Arterioscler Thromb Vasc Biol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7953329/',
      type: 'Case series and exome study',
      note: 'Abstract read. c.1540G>A p.(Gly514Ser) in 4 probands with aneurysms, dissections, and multifocal fibromuscular dysplasia; rare COL5A1 variants associated with dissection in fibromuscular dysplasia.'
    },
    col5a1Giunta: {
      title: 'Homozygous Gly530Ser substitution in COL5A1 causes mild classical Ehlers-Danlos syndrome',
      label: 'Giunta et al. · Am J Med Genet 2002',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11992482/',
      type: 'Case report',
      note: 'Abstract read. Homozygous child with mild classical EDS; heterozygous mother had soft skin, father normal skin; both parents had moderate ultrastructural fibril changes.'
    },
    col5a1Recessive: {
      title: 'The alternatively spliced exon of COL5A1 is mutated in autosomal recessive classical Ehlers-Danlos syndrome',
      label: 'Alzahrani et al. · Clin Genet 2018',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29250776/',
      type: 'Letter',
      note: 'Title and record read; no abstract available. Reports recessive classical EDS from variants in an alternatively spliced exon.'
    }
  }
};
