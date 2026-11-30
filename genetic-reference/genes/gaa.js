// GAA record for the Aleron genetic reference (Invitae test 16001). Recessive page: describes the biallelic genotype
// (late-onset Pompe disease in an adult); carriers are covered under "If one copy is affected".
export default {
  symbol: 'GAA',
  meta: {
    full: 'Alpha glucosidase',
    sub: 'Pompe disease',
    tags: 'Pompe disease glycogen storage disease type II acid maltase deficiency late-onset LOPD proximal myopathy limb-girdle weakness diaphragm respiratory insufficiency hyperCKemia enzyme replacement alglucosidase avalglucosidase cipaglucosidase c.-32-13T>G IVS1 lysosomal'
  },
  genotype: 'Biallelic',
  summary: 'Biallelic GAA variants cause Pompe disease. An adult most likely has or will develop the late-onset form: progressive proximal, trunk, and diaphragm weakness leading to wheelchair use, ventilation, and earlier death, slowed by enzyme replacement started at the first objective sign.',
  table: {
    caption: 'Late-onset Pompe disease features',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Frequency in diagnosed adults (%)' },
      { key: 'age', label: 'Age at event (years)' }
    ],
    rows: [
      {
        id: 'weakness',
        name: 'Progressive proximal limb weakness',
        women: { freq: '93–95%', age: 'Mean 27–35 at first symptoms' },
        men: { freq: '93–95%', age: 'Mean 27–35 at first symptoms' }
      },
      {
        id: 'fvc',
        name: 'Reduced forced vital capacity',
        women: { freq: '60%', age: 'Not established' },
        men: { freq: '60%', age: 'Not established' }
      },
      {
        id: 'ventilation',
        name: 'Respiratory support',
        women: { freq: '40%', age: 'Not established' },
        men: { freq: '40%', age: 'Not established' }
      },
      {
        id: 'wheelchair',
        name: 'Wheelchair use',
        women: { freq: '38%', age: 'Not established' },
        men: { freq: '38%', age: 'Not established' }
      },
      {
        id: 'arrhythmia',
        name: 'Supraventricular or ventricular tachyarrhythmia',
        women: { freq: '29%', age: 'Not established' },
        men: { freq: '29%', age: 'Not established' }
      },
      {
        id: 'dysphagia',
        name: 'Dysphagia',
        women: { freq: '25%', age: 'Not established' },
        men: { freq: '25%', age: 'Not established' }
      },
      {
        id: 'bone',
        name: 'Low bone mineral density',
        women: { freq: '67%', age: 'Not established' },
        men: { freq: '67%', age: 'Not established' }
      },
      {
        id: 'intracranial',
        name: 'Intracranial arterial abnormalities',
        women: { freq: '62%', age: 'Not established', preliminary: true },
        men: { freq: '62%', age: 'Not established', preliminary: true }
      },
      {
        id: 'death',
        name: 'Death without enzyme replacement',
        women: { freq: 'Not established', age: 'Median 55 among 23 who died' },
        men: { freq: 'Not established', age: 'Median 55 among 23 who died' }
      }
    ],
    note: 'Clinically diagnosed adults, mostly symptomatic; not people found by panel testing. All rows pool both sexes; Evidence notes that men have a higher risk of severe respiratory insufficiency. Respiratory support and wheelchair use at median age 48 years in 268 untreated adults. Death: median age among the 23 of those 268 who died before enzyme replacement; median survival was 27 years after diagnosis. † One small imaging series (21 patients).'
  },
  riskDetails: {
    notes: [
      'No penetrance estimate exists for genotype-first adults. Most adults carry c.-32-13T>G with a null variant; two null variants cause the infantile form, so confirm such a result with the laboratory.'
    ],
    sections: [
      {
        title: 'Progressive proximal limb weakness',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 93–95% of diagnosed patients; presenting complaint in 93%, usually after myalgia and cramps. Fatigue and poor endurance 50–76%, muscle pain 46%. Mean onset 27–35 years, possible into the seventh decade; diagnosis lags 7–10 years (median age 38 years). Untreated, wheelchair probability rises about 13% a year after diagnosis. CK usually raised, can be normal.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 93–95% of diagnosed patients; presenting complaint in 93%, usually after myalgia and cramps. Fatigue and poor endurance 50–76%, muscle pain 46%. Mean onset 27–35 years, possible into the seventh decade; diagnosis lags 7–10 years (median age 38 years). Untreated, wheelchair probability rises about 13% a year after diagnosis. CK usually raised, can be normal.'
          }
        ],
        sources: [ 'gaaClinGenAct', 'gaaGeneReviews', 'gaaCupler' ]
      },
      {
        title: 'Reduced forced vital capacity',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Mild reduction in 60%, moderate in 30–40%. FVC falls about 1.5% a year after diagnosis; ventilation likelihood rises about 8% a year. In one cohort about 65% had reduced upright FVC; the rest showed diaphragm weakness only as a supine FVC fall or reduced inspiratory and expiratory pressures. A supine fall of 10% or more suggests diaphragm weakness; 30% or more, severe weakness. Weakness severity and disease duration predict severe respiratory insufficiency, and men are at higher risk than women. Respiratory failure is the leading cause of death.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Mild reduction in 60%, moderate in 30–40%. FVC falls about 1.5% a year after diagnosis; ventilation likelihood rises about 8% a year. In one cohort about 65% had reduced upright FVC; the rest showed diaphragm weakness only as a supine FVC fall or reduced inspiratory and expiratory pressures. A supine fall of 10% or more suggests diaphragm weakness; 30% or more, severe weakness. Male sex, weakness severity, and disease duration predict severe respiratory insufficiency. Respiratory failure is the leading cause of death.'
          }
        ],
        sources: [ 'gaaClinGenAct', 'gaaCupler' ]
      },
      {
        title: 'Respiratory support',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 107 of 268 untreated adults (40%) used partial or full-time, invasive or non-invasive respiratory support at study entry (cohort 53% women; median age 48 years, median disease duration 9 years). Cross-sectional, not a risk by age.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 107 of 268 untreated adults (40%) used partial or full-time, invasive or non-invasive respiratory support at study entry (cohort 53% women; median age 48 years, median disease duration 9 years). Cross-sectional, not a risk by age.'
          }
        ],
        sources: [ 'gaaGungor' ]
      },
      {
        title: 'Wheelchair use',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 102 of 268 (38%); 68 (25%) also used respiratory support. Five-year survival 95% with neither, 74% with both.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 102 of 268 (38%); 68 (25%) also used respiratory support. Five-year survival 95% with neither, 74% with both.'
          }
        ],
        sources: [ 'gaaGungor' ]
      },
      {
        title: 'Supraventricular or ventricular tachyarrhythmia',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 29%. Cardiomyopathy is characteristic of the infantile form; heart involvement in adults is usually rare.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 29%. Cardiomyopathy is characteristic of the infantile form; heart involvement in adults is usually rare.'
          }
        ],
        sources: [ 'gaaClinGenAct', 'gaaCupler' ]
      },
      {
        title: 'Dysphagia',
        rows: [ { label: 'Women', text: 'Sexes pooled: 25%.' }, { label: 'Men', text: 'Sexes pooled: 25%.' } ],
        sources: [ 'gaaClinGenAct' ]
      },
      {
        title: 'Low bone mineral density',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 67% of tested patients had a z-score of -1 or lower, across infantile and late-onset disease.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 67% of tested patients had a z-score of -1 or lower, across infantile and late-onset disease.'
          }
        ],
        sources: [ 'gaaCupler', 'gaaClinGenAct' ]
      },
      {
        title: 'Intracranial arterial abnormalities †',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 21 Italian patients on CT angiography: abnormalities in 13 (62%); vertebrobasilar dolichoectasia 10 (47%), unruptured aneurysm 2 (9.5%), basilar fenestration 1. No matched controls. Aneurysm rupture and brainstem compression are reported causes of death. Some adults have ascending thoracic aorta dilatation.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 21 Italian patients on CT angiography: abnormalities in 13 (62%); vertebrobasilar dolichoectasia 10 (47%), unruptured aneurysm 2 (9.5%), basilar fenestration 1. No matched controls. Aneurysm rupture and brainstem compression are reported causes of death. Some adults have ascending thoracic aorta dilatation.'
          }
        ],
        sources: [ 'gaaMontagnese', 'gaaGeneReviews', 'gaaClinGenAct' ]
      },
      {
        title: 'Death without enzyme replacement',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Median age at death 55 years (range 23–77) among 23 untreated adults who died. Median survival after diagnosis about 27 years: 95% at 5 years, 83% at 10, 65% at 20, 40% at 30. Dutch subgroup mortality exceeded the age- and sex-matched population. Observational meta-analysis: about five-fold lower mortality with enzyme replacement.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Median age at death 55 years (range 23–77) among 23 untreated adults who died. Median survival after diagnosis about 27 years: 95% at 5 years, 83% at 10, 65% at 20, 40% at 30. Dutch subgroup mortality exceeded the age- and sex-matched population. Observational meta-analysis: about five-fold lower mortality with enzyme replacement.'
          }
        ],
        sources: [ 'gaaGungor', 'gaaClinGenAct' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm diagnosis and baseline here; refer to a Pompe center for treatment.',
      summary: 'Refer even without symptoms; treatment starts at the first objective sign.',
      steps: [
        {
          title: 'Confirm the result; set baseline',
          decision: 'Order at the first visit; weakness or abnormal spirometry does not wait for the specialist.',
          actions: [
            [
              'Two different GAA variants',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing (other relatives or long-read phasing if parents are unavailable), before labeling Pompe disease or counseling relatives. If they are on the same copy, or leukocyte or lymphocyte GAA activity is in the carrier range, use the single-copy guidance below.',
              [ 'gaaGeneReviews' ]
            ],
            [
              'At result',
              'Confirm GAA enzyme deficiency in leukocytes or lymphocytes if not already done. Note both variants: most adults carry c.-32-13T>G with a null variant. Pseudodeficiency alleles such as c.1726G>A (p.Gly576Ser), common in Asian populations, lower measured activity without glycogen storage; interpret enzyme with genotype.',
              [ 'gaaGeneReviews', 'gaaNino', 'gaaPseudo' ]
            ],
            [
              'At result',
              'CK, ALT, AST, LDH, and urine glucotetrasaccharide (Hex4) as the surveillance baseline. CK is usually raised but can be normal.',
              [ 'gaaGeneReviews', 'gaaClinGenAct' ]
            ],
            [
              'At result',
              'Spirometry upright and supine; a supine fall of 10% or more suggests diaphragm weakness even with normal upright FVC. Ask about orthopnea, morning headache, daytime sleepiness, and recurrent chest infections.',
              [ 'gaaCupler', 'gaaClinGenAct' ]
            ],
            [
              'At result',
              'ECG, 24-hour ambulatory ECG, echocardiogram including ascending aorta diameter, audiology, and DEXA; screen bone density regardless of age or mobility.',
              [ 'gaaClinGenAct', 'gaaCupler', 'gaaGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer to a Pompe center',
          decision: 'The center owns monitoring and enzyme replacement decisions; carry its plan forward.',
          actions: [
            [
              'At result, with or without symptoms',
              'Neuromuscular or metabolic center experienced in Pompe disease: manual muscle testing, 6-minute walk, timed tests, nerve conduction and EMG.',
              [ 'gaaClinGenAct', 'gaaCupler' ]
            ],
            [
              'No symptoms or objective signs',
              'Examine every 6 months for the first year, then every 6–12 months: MRC testing, 6-minute walk, timed tests, FVC sitting and supine. No enzyme replacement without symptoms or signs.',
              [ 'gaaClinGenAct', 'gaaCupler', 'gaaVanDerPloeg' ]
            ],
            [
              'Proximal weakness, or reduced upright or supine FVC',
              'The center starts enzyme replacement: alglucosidase alfa or avalglucosidase alfa; cipaglucosidase alfa plus miglustat for adults of at least 40 kg not improving on current treatment. Infusions every 2 weeks; targets set before starting, reviewed at 1 year.',
              [ 'gaaGeneReviews', 'gaaCupler', 'gaaVanDerPloeg' ]
            ],
            [
              'On enzyme replacement',
              'Infusions need on-site medical support for anaphylaxis and infusion reactions. Antibody monitoring per center; one guideline checks IgG every 3 months for 2 years, then yearly.',
              [ 'gaaCupler', 'gaaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Keep up surveillance',
          decision: 'Pulmonology with neuromuscular experience decides on ventilation; the Pompe center may adjust intervals.',
          actions: [
            [
              'All patients',
              'Pneumococcal and influenza vaccination; treat chest infections early and aggressively.',
              [ 'gaaCupler', 'gaaClinGenAct' ]
            ],
            [
              'Every 6–12 months',
              'Pulmonary function and gas exchange, FVC upright and supine, and sleep history.',
              [ 'gaaClinGenAct', 'gaaCupler' ]
            ],
            [
              'Abnormal FVC, sleep symptoms, or supine fall of 10% or more',
              'Neuromuscular pulmonology for polysomnography. Without a sleep study, consider bilevel ventilation at arterial PCO2 45 mm Hg or more, supine FVC below 50% predicted, negative inspiratory force weaker than 60 cm H2O, or nocturnal saturation below 88% for 5 minutes.',
              [ 'gaaCupler' ]
            ],
            [
              'Yearly',
              'ECG, echocardiogram including ascending aorta diameter, and audiology.',
              [ 'gaaGeneReviews', 'gaaClinGenAct' ]
            ],
            [
              'At least every 5 years',
              'MR cerebral angiography for progressive dilation of cerebral arteries (expert opinion, no outcome data).',
              [ 'gaaGeneReviews', 'gaaMontagnese' ]
            ],
            [
              'Yearly',
              'DEXA. Adequate calcium, vitamin D, and protein; treat low bone density as in other neuromuscular disease, with endocrine evaluation, fall-risk assessment, and walking aids.',
              [ 'gaaCupler', 'gaaGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Counsel on anesthesia, medicines, exercise',
          decision: 'Record the advice in the chart.',
          actions: [
            [
              'Planned surgery or sedation',
              'General anesthesia only by a team familiar with Pompe disease, grouping procedures under one anesthetic with respiratory monitoring; avoid intubation where possible. Deaths have occurred.',
              [ 'gaaClinGenAct', 'gaaGeneReviews' ]
            ],
            [
              'Medicines',
              'Use muscle relaxants and CNS depressants with care; avoid sympathomimetic cough and cold remedies; weigh steroids (weakness, osteopenia) and loop diuretics. Avoid dehydration and fluid overload.',
              [ 'gaaClinGenAct' ]
            ],
            [
              'Exercise',
              'Submaximal aerobic exercise with a physical therapist after cardiology and pulmonology review. Avoid strenuous and eccentric exercise, overwork weakness, and disuse.',
              [ 'gaaCupler', 'gaaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'Offer family testing at the first visit.',
          actions: [
            [
              'Palpitations, syncope, or abnormal ECG',
              '24-hour ambulatory ECG; refer to cardiology.',
              [ 'gaaClinGenAct', 'gaaGeneReviews' ]
            ],
            [
              'New severe headache or neurologic symptoms',
              'Urgent brain imaging with angiography for aneurysm or dolichoectasia.',
              [ 'gaaGeneReviews', 'gaaMontagnese' ]
            ],
            [
              'Swallowing difficulty or weight loss',
              'Videofluoroscopic swallow study and dietitian review.',
              [ 'gaaCupler', 'gaaGeneReviews' ]
            ],
            [
              'Planning pregnancy',
              'Maternal-fetal medicine for respiratory and cardiac surveillance. Enzyme replacement can continue in pregnancy and lactation; cesarean under local rather than general anesthesia is advised.',
              [ 'gaaClinGenAct', 'gaaGeneReviews' ]
            ],
            [
              'Siblings, once the variants are confirmed in trans',
              'Each full sibling has a 25% chance of the same genotype; test all siblings for both variants, as adult onset can be silent for years.',
              [ 'gaaGeneReviews' ]
            ],
            [
              'Children and partner, once the variants are confirmed in trans',
              'Every child is at least a carrier. Offer partner carrier testing; carrier frequency about 1 in 77–100.',
              [ 'gaaGeneReviews', 'gaaClinGenAct' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm diagnosis and baseline here; refer to a Pompe center for treatment.',
      summary: 'Refer even without symptoms; treatment starts at the first objective sign.',
      steps: [
        {
          title: 'Confirm the result; set baseline',
          decision: 'Order at the first visit; weakness or abnormal spirometry does not wait for the specialist.',
          actions: [
            [
              'Two different GAA variants',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing (other relatives or long-read phasing if parents are unavailable), before labeling Pompe disease or counseling relatives. If they are on the same copy, or leukocyte or lymphocyte GAA activity is in the carrier range, use the single-copy guidance below.',
              [ 'gaaGeneReviews' ]
            ],
            [
              'At result',
              'Confirm GAA enzyme deficiency in leukocytes or lymphocytes if not already done. Note both variants: most adults carry c.-32-13T>G with a null variant. Pseudodeficiency alleles such as c.1726G>A (p.Gly576Ser), common in Asian populations, lower measured activity without glycogen storage; interpret enzyme with genotype.',
              [ 'gaaGeneReviews', 'gaaNino', 'gaaPseudo' ]
            ],
            [
              'At result',
              'CK, ALT, AST, LDH, and urine glucotetrasaccharide (Hex4) as the surveillance baseline. CK is usually raised but can be normal.',
              [ 'gaaGeneReviews', 'gaaClinGenAct' ]
            ],
            [
              'At result',
              'Spirometry upright and supine; a supine fall of 10% or more suggests diaphragm weakness even with normal upright FVC. Ask about orthopnea, morning headache, daytime sleepiness, and recurrent chest infections.',
              [ 'gaaCupler', 'gaaClinGenAct' ]
            ],
            [
              'At result',
              'ECG, 24-hour ambulatory ECG, echocardiogram including ascending aorta diameter, audiology, and DEXA; screen bone density regardless of age or mobility.',
              [ 'gaaClinGenAct', 'gaaCupler', 'gaaGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer to a Pompe center',
          decision: 'The center owns monitoring and enzyme replacement decisions; carry its plan forward.',
          actions: [
            [
              'At result, with or without symptoms',
              'Neuromuscular or metabolic center experienced in Pompe disease: manual muscle testing, 6-minute walk, timed tests, nerve conduction and EMG.',
              [ 'gaaClinGenAct', 'gaaCupler' ]
            ],
            [
              'No symptoms or objective signs',
              'Examine every 6 months for the first year, then every 6–12 months: MRC testing, 6-minute walk, timed tests, FVC sitting and supine. No enzyme replacement without symptoms or signs.',
              [ 'gaaClinGenAct', 'gaaCupler', 'gaaVanDerPloeg' ]
            ],
            [
              'Proximal weakness, or reduced upright or supine FVC',
              'The center starts enzyme replacement: alglucosidase alfa or avalglucosidase alfa; cipaglucosidase alfa plus miglustat for adults of at least 40 kg not improving on current treatment. Infusions every 2 weeks; targets set before starting, reviewed at 1 year.',
              [ 'gaaGeneReviews', 'gaaCupler', 'gaaVanDerPloeg' ]
            ],
            [
              'On enzyme replacement',
              'Infusions need on-site medical support for anaphylaxis and infusion reactions. Antibody monitoring per center; one guideline checks IgG every 3 months for 2 years, then yearly.',
              [ 'gaaCupler', 'gaaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Keep up surveillance',
          decision: 'Pulmonology with neuromuscular experience decides on ventilation; the Pompe center may adjust intervals.',
          actions: [
            [
              'All patients',
              'Pneumococcal and influenza vaccination; treat chest infections early and aggressively.',
              [ 'gaaCupler', 'gaaClinGenAct' ]
            ],
            [
              'Every 6–12 months',
              'Pulmonary function and gas exchange, FVC upright and supine, and sleep history.',
              [ 'gaaClinGenAct', 'gaaCupler' ]
            ],
            [
              'Abnormal FVC, sleep symptoms, or supine fall of 10% or more',
              'Neuromuscular pulmonology for polysomnography. Without a sleep study, consider bilevel ventilation at arterial PCO2 45 mm Hg or more, supine FVC below 50% predicted, negative inspiratory force weaker than 60 cm H2O, or nocturnal saturation below 88% for 5 minutes.',
              [ 'gaaCupler' ]
            ],
            [
              'Yearly',
              'ECG, echocardiogram including ascending aorta diameter, and audiology.',
              [ 'gaaGeneReviews', 'gaaClinGenAct' ]
            ],
            [
              'At least every 5 years',
              'MR cerebral angiography for progressive dilation of cerebral arteries (expert opinion, no outcome data).',
              [ 'gaaGeneReviews', 'gaaMontagnese' ]
            ],
            [
              'Yearly',
              'DEXA. Adequate calcium, vitamin D, and protein; treat low bone density as in other neuromuscular disease, with endocrine evaluation, fall-risk assessment, and walking aids.',
              [ 'gaaCupler', 'gaaGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Counsel on anesthesia, medicines, exercise',
          decision: 'Record the advice in the chart.',
          actions: [
            [
              'Planned surgery or sedation',
              'General anesthesia only by a team familiar with Pompe disease, grouping procedures under one anesthetic with respiratory monitoring; avoid intubation where possible. Deaths have occurred.',
              [ 'gaaClinGenAct', 'gaaGeneReviews' ]
            ],
            [
              'Medicines',
              'Use muscle relaxants and CNS depressants with care; avoid sympathomimetic cough and cold remedies; weigh steroids (weakness, osteopenia) and loop diuretics. Avoid dehydration and fluid overload.',
              [ 'gaaClinGenAct' ]
            ],
            [
              'Exercise',
              'Submaximal aerobic exercise with a physical therapist after cardiology and pulmonology review. Avoid strenuous and eccentric exercise, overwork weakness, and disuse.',
              [ 'gaaCupler', 'gaaClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'Offer family testing at the first visit.',
          actions: [
            [
              'Palpitations, syncope, or abnormal ECG',
              '24-hour ambulatory ECG; refer to cardiology.',
              [ 'gaaClinGenAct', 'gaaGeneReviews' ]
            ],
            [
              'New severe headache or neurologic symptoms',
              'Urgent brain imaging with angiography for aneurysm or dolichoectasia.',
              [ 'gaaGeneReviews', 'gaaMontagnese' ]
            ],
            [
              'Swallowing difficulty or weight loss',
              'Videofluoroscopic swallow study and dietitian review.',
              [ 'gaaCupler', 'gaaGeneReviews' ]
            ],
            [
              'Siblings, once the variants are confirmed in trans',
              'Each full sibling has a 25% chance of the same genotype; test all siblings for both variants, as adult onset can be silent for years.',
              [ 'gaaGeneReviews' ]
            ],
            [
              'Children and partner, once the variants are confirmed in trans',
              'Every child is at least a carrier. Offer partner carrier testing; carrier frequency about 1 in 77–100.',
              [ 'gaaGeneReviews', 'gaaClinGenAct' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'If a neuromuscular center already manages the patient, coordinate one plan rather than repeating the workup.',
  details: [
    {
      title: 'Severity',
      text: 'Late-onset disease is progressive; respiratory failure is the main cause of death. The infantile form, with cardiomyopathy and death by age 2 years untreated, does not arise in an adult.',
      sources: [ 'gaaClinGenAct', 'gaaGungor' ]
    },
    {
      title: 'What treatment changes',
      text: 'In the one randomized trial (90 patients, ages 10–70 years), alglucosidase alfa improved 6-minute walk distance and stabilized upright FVC over 78 weeks, without a measured quality-of-life gain. No study has tested treatment without symptoms or signs.',
      sources: [ 'gaaClinGenAct', 'gaaVanDerPloeg' ]
    },
    {
      title: 'The common splice variant',
      text: 'c.-32-13T>G (IVS1-13T>G) disturbs exon 2 splicing but leaves some normal enzyme. It is in 86% (253 of 294) of childhood- and adult-onset patients, common in European and Latin American ancestry (allele frequency up to 0.8%), and absent in East Asian ancestry. With a null variant it gives the typical adult course; two copies are uncommon and span isolated raised CK to respiratory insufficiency.',
      sources: [ 'gaaNino', 'gaaMusumeci' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for glycogen storage disease II, autosomal recessive (2019); adult actionability moderate (9CA), given variable presentation and uncertain benefit of early treatment.',
      sources: [ 'gaaClinGen', 'gaaClinGenAct' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'Carriers (about 1 in 77–100) do not develop Pompe disease and need no monitoring; intermediate enzyme activity does not indicate disease. If the partner is also a carrier, each child has a 25% chance of Pompe disease, and two severe variants cause the infantile form; offer partner testing before pregnancy. The biallelic risks and plan on this page do not apply.',
    sources: [ 'gaaGeneReviews', 'gaaClinGenAct' ]
  },
  notes: [
    "Frequencies describe clinically diagnosed adults, not people found by panel testing, and are proportions at a point in the disease course, not remaining risk at the patient's current age. No genotype-first penetrance estimate exists.",
    'The monitoring and treatment thresholds follow the AANEM consensus (Cupler et al., 2012), read in full, the European Pompe Consortium criteria for starting and stopping treatment (van der Ploeg et al., 2017), read as abstract and as summarized by ClinGen, and the ClinGen adult actionability report AC090 (version 1.2.6). The 2025 GeneReviews revision (Sperry et al.) was read as its published summary because the NCBI Bookshelf full text sat behind a bot check; its surveillance intervals (yearly echocardiography with aortic assessment, ECG, and audiology; MR angiography at least every 5 years) are taken from that summary and could not be checked against the full chapter. Drug labels were not read; treatment options are as summarized in GeneReviews.',
    'International guidance differs on monitoring intervals for people without symptoms (every 6 months versus every 6–12 months after the first year) and on antibody monitoring; these are left to the treating center.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'gaaClinGenAct', 'gaaCupler', 'gaaVanDerPloeg', 'gaaGeneReviews' ],
  sources: {
    gaaGeneReviews: {
      title: 'Pompe Disease (GeneReviews)',
      label: 'GeneReviews · Pompe disease 2025',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1261/',
      type: 'Clinical reference',
      note: 'Sperry, Leslie, Berry, and Pena; revised August 21, 2025. Summary read through Europe PMC (PMID 20301438): enzyme and molecular diagnosis, treatment options (alglucosidase alfa, avalglucosidase alfa, cipaglucosidase alfa with miglustat), laboratory surveillance (CK, liver tests, urine Hex4), yearly DXA, PFTs, echocardiography with aortic assessment, ECG and audiology, MR angiography at least every 5 years, anesthesia caution, sibling testing, pregnancy. Full text behind an NCBI bot check.'
    },
    gaaClinGenAct: {
      title: 'Glycogen storage disease 2: adult actionability summary report (AC090)',
      label: 'ClinGen · Pompe actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC090',
      type: 'Evidence summary',
      note: 'Version 1.2.6, literature search May 12, 2023; moderate actionability. Late-onset feature frequencies, natural history, baseline evaluations, presymptomatic review every 6 months then every 6–12 months, yearly DEXA, vaccination, anesthesia, medication and exercise cautions, pregnancy, carrier frequency 1 in 77–100.'
    },
    gaaCupler: {
      title: 'Consensus treatment recommendations for late-onset Pompe disease',
      label: 'AANEM consensus · Cupler et al. 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3534745/',
      type: 'Expert consensus',
      note: 'Muscle Nerve 2012;45:319–333; read in full. Upright and supine FVC (10% supine fall suggests diaphragm weakness), presymptomatic review every 6 months, ERT at onset of weakness or reduced FVC, 1-year reassessment, antibody monitoring, bilevel ventilation thresholds, DEXA for all, vaccination, exercise advice.'
    },
    gaaVanDerPloeg: {
      title: 'European consensus for starting and stopping enzyme replacement therapy in adult patients with Pompe disease: a 10-year experience',
      label: 'European Pompe Consortium · 2017',
      url: 'https://doi.org/10.1111/ene.13285',
      type: 'Expert consensus',
      note: 'Eur J Neurol 2017;24:768–e31. Abstract read, with details from the ClinGen summary: start and stop criteria for adults, no evidence for treatment of presymptomatic patients, ERT in pregnancy.'
    },
    gaaGungor: {
      title: 'Survival and associated factors in 268 adults with Pompe disease prior to treatment with enzyme replacement therapy',
      label: 'Güngör et al. · Orphanet J Rare Dis 2011',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3135500/',
      type: 'Prospective cohort study',
      note: 'Read in full. 268 untreated adults: wheelchair use 38% and respiratory support 40% at median age 48 years; median survival 27 years after diagnosis; median age at death 55 years; 5-year survival 95% versus 74% by disability.'
    },
    gaaNino: {
      title: 'Extension of the Pompe mutation database by linking disease-associated variants to clinical severity',
      label: 'Niño et al. · Hum Mutat 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6851659/',
      type: 'Variant database study',
      note: 'Read in full. c.-32-13T>G in 86% (253 of 294) of childhood- and adult-onset patients; allele frequency up to 0.8% in European ancestry; absent in Asian ancestry; typical adult genotype is one null plus one milder allele.'
    },
    gaaMusumeci: {
      title: 'Homozygosity for the common GAA gene splice site mutation c.-32-13T>G in Pompe disease is associated with the classical adult phenotypical spectrum',
      label: 'Musumeci et al. · Neuromuscul Disord 2015',
      url: 'https://doi.org/10.1016/j.nmd.2015.07.002',
      type: 'Case series',
      note: 'Abstract read. Six adults homozygous for c.-32-13T>G: onset at 12–55 years, five with proximal and axial weakness and moderate respiratory insufficiency, one with raised CK only.'
    },
    gaaMontagnese: {
      title: 'Intracranial arterial abnormalities in patients with late onset Pompe disease (LOPD)',
      label: 'Montagnese et al. · J Inherit Metab Dis 2016',
      url: 'https://doi.org/10.1007/s10545-015-9913-x',
      type: 'Imaging case series',
      note: 'Abstract read. CT angiography in 21 patients: abnormalities in 62%, dolichoectasia 47%, unruptured aneurysm 9.5%.'
    },
    gaaPseudo: {
      title: 'Enzyme activities of alpha-glucosidase in Japanese neonates with pseudodeficiency alleles',
      label: 'Japanese neonates · Mol Genet Metab Rep 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5503834/',
      type: 'Laboratory study',
      note: 'Read in full. Homozygous c.1726G>A (p.Gly576Ser) pseudodeficiency, well known in Asian countries, gives about 20% of control enzyme activity on screening without glycogen accumulation.'
    },
    gaaClinGen: {
      title: 'ClinGen gene-disease validity: GAA and glycogen storage disease II',
      label: 'ClinGen · GAA validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_0554320e-6a8f-4c39-be7f-99959a8341ee-2019-01-23T170000.000Z',
      type: 'Gene curation',
      note: 'Definitive, autosomal recessive; General Gene Curation Expert Panel, January 23, 2019. Checked October 2026.'
    }
  }
};
