
export default {
  symbol: 'VHL',
  meta: {
    full: 'von Hippel-Lindau tumor suppressor',
    sub: 'von Hippel-Lindau disease',
    tags: 'von Hippel-Lindau VHL hemangioblastoma retina cerebellum spinal cord renal cell carcinoma kidney pheochromocytoma paraganglioma pancreatic neuroendocrine tumor pNET endolymphatic sac tumor hearing belzutifan erythrocytosis'
  },
  genotype: 'Heterozygous',
  summary: 'A VHL variant causes von Hippel-Lindau disease: lifelong risk of retinal, brain, and spinal hemangioblastomas, clear cell kidney cancer, pheochromocytoma, pancreatic neuroendocrine tumors, and inner ear tumors. Nearly all carriers are affected, often before age 30 years, and organized surveillance reduces harm.',
  table: {
    caption: 'Tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 60 (%)' }, { key: 'freq', label: 'Frequency in VHL cohorts (%)' } ],
    rows: [
      {
        id: 'any',
        name: 'Any VHL manifestation',
        women: { risk: '87%', freq: 'Not established' },
        men: { risk: '87%', freq: 'Not established' }
      },
      {
        id: 'cerebellar-hb',
        name: 'Cerebellar hemangioblastoma',
        women: { risk: '84%', freq: 'Not established' },
        men: { risk: '84%', freq: 'Not established' }
      },
      {
        id: 'cns-hb',
        name: 'CNS hemangioblastoma, any site (brain and spinal cord)',
        women: { risk: 'Not established', freq: '63%' },
        men: { risk: 'Not established', freq: '63%' }
      },
      {
        id: 'retinal-hb',
        name: 'Retinal hemangioblastoma',
        women: { risk: '70%', freq: '51%' },
        men: { risk: '70%', freq: '51%' }
      },
      {
        id: 'rcc',
        name: 'Kidney cancer (clear cell renal cell carcinoma)',
        women: { risk: '69%', freq: '33%' },
        men: { risk: '69%', freq: '33%' }
      },
      {
        id: 'ppgl',
        name: 'Pheochromocytoma or paraganglioma',
        women: { risk: 'Not established', freq: '19.4%' },
        men: { risk: 'Not established', freq: '19.4%' }
      },
      {
        id: 'pnet',
        name: 'Pancreatic neuroendocrine tumor',
        women: { risk: 'Not established', freq: '15%' },
        men: { risk: 'Not established', freq: '15%' }
      },
      {
        id: 'pancreatic-cyst',
        name: 'Pancreatic cyst or serous cystadenoma',
        women: { risk: 'Not established', freq: '38%' },
        men: { risk: 'Not established', freq: '38%' }
      },
      {
        id: 'elst',
        name: 'Endolymphatic sac tumor (inner ear)',
        women: { risk: 'Not established', freq: '3%' },
        men: { risk: 'Not established', freq: '3%' }
      }
    ],
    note: 'Age-60 risks predate modern surveillance; the 84% is cerebellar only, and spinal tumors add to it. Frequency: share of patients with the finding at any age, not lifetime risk. All rows pool both sexes; Evidence notes pancreatic lesions slightly more often in women, without separate figures by sex.'
  },
  riskDetails: {
    notes: [
      'Age-60 risks for hemangioblastoma and kidney cancer come from 152 UK patients (1990), mostly diagnosed after symptoms; frequencies from a meta-analysis of 4,263 patients understate lifetime risk. Men may have more manifestations and faster-growing CNS hemangioblastomas; the surveillance schedule does not differ by sex.'
    ],
    sections: [
      {
        title: 'Any VHL manifestation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 87% by age 60 years (95% CI 80–92%) in 150 Danish patients; 80% (95% CI 69–86%) counting only symptomatic first manifestations. 30% by 20 years, 57% by 30 years; more than 90% by 65 years and nearly 100% by 75 years. Median age at first manifestation 23 years (range 6–73 years).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 87% by age 60 years (95% CI 80–92%) in 150 Danish patients; 80% (95% CI 69–86%) counting only symptomatic first manifestations. 30% by 20 years, 57% by 30 years; more than 90% by 65 years and nearly 100% by 75 years. Median age at first manifestation 23 years (range 6–73 years).'
          }
        ],
        sources: [ 'vhlBinderupPenetrance', 'vhlClingen', 'vhlDanish' ]
      },
      {
        title: 'CNS hemangioblastoma (brain and spinal cord)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 84% by age 60 years is cerebellar; spinal tumors (13%) add to it. Frequency of CNS hemangioblastoma at any site 63% in a meta-analysis. Mean age at cerebellar diagnosis 29 years. Presenting feature in about 40%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 84% by age 60 years is cerebellar; spinal tumors (13%) add to it. Frequency of CNS hemangioblastoma at any site 63% in a meta-analysis. Mean age at cerebellar diagnosis 29 years. Presenting feature in about 40%.'
          }
        ],
        sources: [ 'vhlMaher1990', 'vhlClingen', 'vhlDanish' ]
      },
      {
        title: 'Retinal hemangioblastoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: mean age at diagnosis 25 years; occurs in early childhood. About half multiple or bilateral. Vision loss by age 50 years: 35% of all carriers, 55% with retinal tumors. Missense carriers may have higher retinal risk.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: mean age at diagnosis 25 years; occurs in early childhood. About half multiple or bilateral. Vision loss by age 50 years: 35% of all carriers, 55% with retinal tumors. Missense carriers may have higher retinal risk.'
          }
        ],
        sources: [ 'vhlMaher1990', 'vhlClingen', 'vhlMaher2011', 'vhlDanish' ]
      },
      {
        title: 'Kidney cancer (clear cell renal cell carcinoma)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: lifetime about 70% in types 1 and 2B; renal cysts progress to cancer in about 70% by 60 years. Mean age at diagnosis 37–45 years, rarely before 16 years. About 25% with a tumor over 3 cm develop metastases.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: lifetime about 70% in types 1 and 2B; renal cysts progress to cancer in about 70% by 60 years. Mean age at diagnosis 37–45 years, rarely before 16 years. About 25% with a tumor over 3 cm develop metastases.'
          }
        ],
        sources: [ 'vhlMaher1990', 'vhlClingen', 'vhlMaher2011', 'vhlChahoud', 'vhlDanish' ]
      },
      {
        title: 'Pheochromocytoma or paraganglioma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 19.4% (95% CI 15.9–23.6%) overall; 60.0% in type 2, 84.1% in type 2C. Bilateral in 59.5%. Mean age at diagnosis 28.7 years, from early childhood. Malignancy under 5%. Higher with missense variants.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 19.4% (95% CI 15.9–23.6%) overall; 60.0% in type 2, 84.1% in type 2C. Bilateral in 59.5%. Mean age at diagnosis 28.7 years, from early childhood. Malignancy under 5%. Higher with missense variants.'
          }
        ],
        sources: [ 'vhlCastroTeles', 'vhlClingen', 'vhlMaher2011' ]
      },
      {
        title: 'Pancreatic neuroendocrine tumor',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 15% (211 of 1,442) in a systematic review, 2% of them malignant; 5–29% across series. Median onset 32–38 years. More frequent and more often metastatic with exon 3 variants than exon 1 or 2 (2,330-patient registry).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 15% (211 of 1,442) in a systematic review, 2% of them malignant; 5–29% across series. Median onset 32–38 years. More frequent and more often metastatic with exon 3 variants than exon 1 or 2 (2,330-patient registry).'
          }
        ],
        sources: [ 'vhlClingen' ]
      },
      {
        title: 'Pancreatic cyst or serous cystadenoma',
        rows: [
          {
            label: 'Women',
            text: 'Any pancreatic lesion in about 60% (sexes pooled), slightly more often in women. Cysts are treated only for pancreatitis, bile duct obstruction, or pancreatic insufficiency.'
          },
          {
            label: 'Men',
            text: 'Any pancreatic lesion in about 60% (sexes pooled), slightly less often in men. Cysts are treated only for pancreatitis, bile duct obstruction, or pancreatic insufficiency.'
          }
        ],
        sources: [ 'vhlClingen', 'vhlDanish' ]
      },
      {
        title: 'Endolymphatic sac tumor (inner ear)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: up to 11% when inner ears are imaged. Mean age at diagnosis 22–40 years. Hearing loss, tinnitus, vertigo, aural fullness, or facial weakness, often sudden; often misdiagnosed as Ménière disease.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: up to 11% when inner ears are imaged. Mean age at diagnosis 22–40 years. Hearing loss, tinnitus, vertigo, aural fullness, or facial weakness, often sudden; often misdiagnosed as Ménière disease.'
          }
        ],
        sources: [ 'vhlClingen', 'vhlMaher2011' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run the annual review here; refer imaging review and lesion decisions to a VHL center.',
      summary: 'Brain, spine, and abdominal MRI every 2 years.',
      steps: [
        {
          title: 'Run the annual VHL review',
          decision: 'Record each test date and who follows it up.',
          actions: [
            [
              'Every year',
              'History and examination for neurologic symptoms (headache, ataxia, back pain, weakness), hearing, tinnitus, vertigo, vision, and catecholamine symptoms; blood pressure and pulse.',
              [ 'vhlAlliance', 'vhlDanish' ]
            ],
            [
              'Every year',
              'Plasma free metanephrines (preferred) or 24-hour urine fractionated metanephrines.',
              [ 'vhlAlliance', 'vhlDanish' ]
            ],
            [
              'Every 6–12 months until age 30 years, then yearly',
              'Dilated eye examination by a VHL-experienced ophthalmologist; small retinal tumors treated early by laser rarely cost vision.',
              [ 'vhlAlliance', 'vhlDanish' ]
            ],
            [
              'Before any procedure under anesthesia',
              'Check metanephrines; a pheochromocytoma needs alpha-blockade before surgery.',
              [ 'vhlClingen' ]
            ],
            [
              'Every visit',
              'Advise against tobacco; with adrenal or pancreatic lesions, avoid contact sports.',
              [ 'vhlClingen' ]
            ]
          ]
        },
        {
          title: 'Arrange VHL center imaging',
          decision: 'Use MRI; avoid routine CT without symptoms (radiation) and ultrasound for pancreas or adrenals.',
          actions: [
            [
              'Age 11 years onward, every 2 years',
              'Brain and whole-spine MRI with and without contrast, at least 1.5 T, with thin cuts through the posterior fossa and inner ear.',
              [ 'vhlAlliance', 'vhlDanish' ]
            ],
            [
              'Age 15 years onward, every 2 years',
              'Abdominal MRI with and without contrast covering kidneys, adrenals, and pancreas.',
              [ 'vhlAlliance', 'vhlChahoud', 'vhlDanish', 'vhlClingen' ]
            ],
            [
              'Once at 15–20 years, or now if never done',
              'High-resolution internal auditory canal MRI, added to a neuraxis MRI, for endolymphatic sac tumor.',
              [ 'vhlAlliance' ]
            ],
            [ 'Age 11 years onward, every 2 years', 'Audiogram.', [ 'vhlAlliance', 'vhlDanish' ] ],
            [
              'Kidney lesion found',
              'Under 3 cm: MRI every 3–6 months until growth is established, then less often. 3 cm or larger: refer to a VHL-familiar urologist for nephron-sparing surgery or ablation. Do not apply Bosniak criteria alone.',
              [ 'vhlAlliance', 'vhlChahoud' ]
            ],
            [
              'Hemangioblastoma, pancreatic tumor, or growing lesion',
              'The VHL team sets follow-up: hemangioblastomas treated for symptoms or growth; pancreatic neuroendocrine tumors by size, growth, and variant. Belzutifan is an option for adults with kidney cancer, CNS hemangioblastoma, or pancreatic neuroendocrine tumor not needing immediate surgery.',
              [ 'vhlClingen', 'vhlDanish' ]
            ]
          ]
        },
        {
          title: 'Respond to symptoms, pregnancy, and family',
          decision: 'Symptoms between scans override the schedule.',
          actions: [
            [
              'Planning a pregnancy',
              'Before conception: metanephrines, eye examination, and neuraxis and abdominal MRI. Exclude pheochromocytoma before delivery. During pregnancy, eye examinations every 6–12 months and MRI without contrast if needed; consider a check 2–3 months after delivery.',
              [ 'vhlAlliance', 'vhlClingen' ]
            ],
            [
              'On belzutifan',
              'It is teratogenic and can make hormonal contraceptives ineffective: verify pregnancy status before starting and use effective non-hormonal contraception during treatment and for 1 week after the last dose. Plan any pregnancy with the VHL team. It also causes anemia and hypoxia; the VHL team monitors hemoglobin and oxygen saturation.',
              [ 'vhlBelzutifan' ]
            ],
            [
              'New headache, unsteadiness, back pain, weakness, hearing loss, tinnitus, vertigo, visual change, or episodic palpitations and sweating',
              'Arrange targeted imaging or testing now and inform the VHL team.',
              [ 'vhlClingen', 'vhlDanish' ]
            ],
            [
              'Age 65 years, never any manifestation',
              'VHL Alliance: routine laboratory tests and imaging may stop; yearly examination and eye checks continue. Danish guideline: continue CNS and abdominal imaging while health allows. Decide with the VHL team.',
              [ 'vhlAlliance', 'vhlDanish' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to all first-degree relatives at any age, since eye surveillance starts in infancy; each child has a 50% chance of inheriting it. About 20% of cases are de novo; consider mosaicism when no variant is found in an affected person without family history.',
              [ 'vhlDanish', 'vhlAlliance' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run the annual review here; refer imaging review and lesion decisions to a VHL center.',
      summary: 'Brain, spine, and abdominal MRI every 2 years.',
      steps: [
        {
          title: 'Run the annual VHL review',
          decision: 'Record each test date and who follows it up.',
          actions: [
            [
              'Every year',
              'History and examination for neurologic symptoms (headache, ataxia, back pain, weakness), hearing, tinnitus, vertigo, vision, and catecholamine symptoms; blood pressure and pulse.',
              [ 'vhlAlliance', 'vhlDanish' ]
            ],
            [
              'Every year',
              'Plasma free metanephrines (preferred) or 24-hour urine fractionated metanephrines.',
              [ 'vhlAlliance', 'vhlDanish' ]
            ],
            [
              'Every 6–12 months until age 30 years, then yearly',
              'Dilated eye examination by a VHL-experienced ophthalmologist; small retinal tumors treated early by laser rarely cost vision.',
              [ 'vhlAlliance', 'vhlDanish' ]
            ],
            [
              'Before any procedure under anesthesia',
              'Check metanephrines; a pheochromocytoma needs alpha-blockade before surgery.',
              [ 'vhlClingen' ]
            ],
            [
              'Every visit',
              'Advise against tobacco; with adrenal or pancreatic lesions, avoid contact sports.',
              [ 'vhlClingen' ]
            ]
          ]
        },
        {
          title: 'Arrange VHL center imaging',
          decision: 'Use MRI; avoid routine CT without symptoms (radiation) and ultrasound for pancreas or adrenals.',
          actions: [
            [
              'Age 11 years onward, every 2 years',
              'Brain and whole-spine MRI with and without contrast, at least 1.5 T, with thin cuts through the posterior fossa and inner ear.',
              [ 'vhlAlliance', 'vhlDanish' ]
            ],
            [
              'Age 15 years onward, every 2 years',
              'Abdominal MRI with and without contrast covering kidneys, adrenals, and pancreas.',
              [ 'vhlAlliance', 'vhlChahoud', 'vhlDanish', 'vhlClingen' ]
            ],
            [
              'Once at 15–20 years, or now if never done',
              'High-resolution internal auditory canal MRI, added to a neuraxis MRI, for endolymphatic sac tumor.',
              [ 'vhlAlliance' ]
            ],
            [ 'Age 11 years onward, every 2 years', 'Audiogram.', [ 'vhlAlliance', 'vhlDanish' ] ],
            [
              'Kidney lesion found',
              'Under 3 cm: MRI every 3–6 months until growth is established, then less often. 3 cm or larger: refer to a VHL-familiar urologist for nephron-sparing surgery or ablation. Do not apply Bosniak criteria alone.',
              [ 'vhlAlliance', 'vhlChahoud' ]
            ],
            [
              'Hemangioblastoma, pancreatic tumor, or growing lesion',
              'The VHL team sets follow-up: hemangioblastomas treated for symptoms or growth; pancreatic neuroendocrine tumors by size, growth, and variant. Belzutifan is an option for adults with kidney cancer, CNS hemangioblastoma, or pancreatic neuroendocrine tumor not needing immediate surgery.',
              [ 'vhlClingen', 'vhlDanish' ]
            ]
          ]
        },
        {
          title: 'Respond to symptoms, treatment, and family',
          decision: 'Symptoms between scans override the schedule.',
          actions: [
            [
              'On belzutifan',
              'It is teratogenic: with a female partner, use effective contraception during treatment and for 1 week after the last dose, and plan any pregnancy with the VHL team. It also causes anemia and hypoxia; the VHL team monitors hemoglobin and oxygen saturation.',
              [ 'vhlBelzutifan' ]
            ],
            [
              'New headache, unsteadiness, back pain, weakness, hearing loss, tinnitus, vertigo, visual change, or episodic palpitations and sweating',
              'Arrange targeted imaging or testing now and inform the VHL team.',
              [ 'vhlClingen', 'vhlDanish' ]
            ],
            [
              'Age 65 years, never any manifestation',
              'VHL Alliance: routine laboratory tests and imaging may stop; yearly examination and eye checks continue. Danish guideline: continue CNS and abdominal imaging while health allows. Decide with the VHL team.',
              [ 'vhlAlliance', 'vhlDanish' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to all first-degree relatives at any age, since eye surveillance starts in infancy; each child has a 50% chance of inheriting it. About 20% of cases are de novo; consider mosaicism when no variant is found in an affected person without family history.',
              [ 'vhlDanish', 'vhlAlliance' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Epididymal and broad ligament cystadenomas are not screened and rarely cause problems; bilateral epididymal cystadenomas are nearly diagnostic of VHL and may affect fertility.',
    sources: [ 'vhlAlliance', 'vhlDanish', 'vhlClingen' ]
  },
  otherGuidance: null,
  closingNote: 'After treatment of a VHL tumor, organ-specific follow-up replaces the routine schedule for that organ only.',
  details: [
    {
      title: 'Severity',
      text: 'Hemangioblastomas are benign but cause blindness and neurologic disability; kidney and pancreatic tumors can metastasize. CNS hemangioblastoma (51–68% of deaths) and kidney cancer (28–36%) cause most VHL deaths in two cohorts (143 and 340 patients). Danish carriers born in 2000 have an estimated mean life expectancy of 67 years (men) and 60 years (women), against a median 49 years in the 1990 UK series.',
      sources: [ 'vhlDanish', 'vhlClingen', 'vhlBinderupSurvival', 'vhlMaher1990' ]
    },
    {
      title: 'Genotype and phenotype',
      text: 'Type 1 (often truncating or deletions): hemangioblastoma and kidney cancer, infrequent pheochromocytoma. Type 2 (missense) adds pheochromocytoma: 2A lower and 2B high kidney cancer risk; 2C pheochromocytoma only. Truncating variants had more new tumors (HR 1.85, 95% CI 1.06–3.24), and surveillance lowered death rates in truncating (HR 0.22, 95% CI 0.07–0.69) but not missense carriers in one study. Patterns overlap, so surveillance is not stratified by genotype.',
      sources: [ 'vhlMaher2011', 'vhlBinderupRisk', 'vhlClingen', 'vhlDanish' ]
    },
    {
      title: 'Treatment if a tumor develops',
      text: 'Treatment preserves function across many lifetime interventions: nephron-sparing surgery for kidney tumors near 3 cm, surgery for symptomatic or growing CNS hemangioblastomas, laser for most retinal tumors, and adrenalectomy after alpha-blockade. Belzutifan (HIF-2α inhibitor, FDA 2021) produced responses in kidney (49%), pancreatic (77%), and CNS (30%) lesions in a phase II trial.',
      sources: [ 'vhlClingen', 'vhlDanish', 'vhlMaher2011', 'vhlChahoud' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance. Biallelic VHL variants cause familial erythrocytosis type 2, a red cell disorder; these variants generally carry no added tumor risk, though a few patients have had both conditions. Refer to hematology and clinical genetics; the tumor plan applies only if one variant is tumor-causing.',
    sources: [ 'vhlDanish' ]
  },
  notes: [
    'The adult schedule follows the VHL Alliance Suggested Active Surveillance Guidelines (revised April 24, 2020), read in the source. ClinGen Adult Actionability report AC027 (2022), which also draws on NCCN 2021, was read in full. The GeneReviews chapter on von Hippel-Lindau syndrome could not be accessed (NCBI Bookshelf bot check), and NCCN guidelines need a login.',
    'International guidance differs. The Danish guideline (fourth edition, 2022, endorsed by ERN GENTURIS) starts CNS and abdominal MRI every 2 years at age 15 years, with one baseline CNS MRI at age 10 years, includes the inner ear on every CNS MRI, keeps the eye examination yearly throughout life, and does not set an age to stop. The VHL Alliance starts CNS MRI and audiograms at 11 years and allows routine testing to stop at 65 years in carriers who never had a manifestation. These schedules are not merged here.',
    'Figures are cumulative estimates or cohort frequencies, not remaining risk at the patient’s current age. The age-60 risks predate modern surveillance and treatment. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'vhlAlliance', 'vhlClingen', 'vhlDanish' ],
  sources: {
    vhlAlliance: {
      title: 'VHLA suggested active surveillance guidelines',
      label: 'VHL Alliance · Revised 2020',
      url: 'https://vhl.org/wp-content/uploads/2023/08/VHL-Active-Surveillance-Guidelines-VHL-Alliance.pdf',
      type: 'Patient-organization clinical guideline · April 24, 2020',
      note: 'Age-banded schedule for examination, blood pressure, metanephrines, eye examination, audiogram, CNS and abdominal MRI, internal auditory canal MRI, pregnancy, and stopping at 65 years.'
    },
    vhlDanish: {
      title: 'von Hippel-Lindau disease: updated guideline for diagnosis and surveillance',
      label: 'Binderup et al. · Eur J Med Genet 2022',
      url: 'https://doi.org/10.1016/j.ejmg.2022.104538',
      type: 'Danish national guideline · fourth edition',
      note: 'GRADE-rated surveillance from the Danish cohort, predictive testing of relatives, mosaicism, causes of death, genotype and sex effects, and biallelic erythrocytosis.'
    },
    vhlClingen: {
      title: 'Von Hippel-Lindau syndrome: adult actionability summary report AC027',
      label: 'ClinGen AC027 v2.0.0 · 2022',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC027',
      type: 'Evidence synthesis · Released February 21, 2022',
      note: 'Meta-analysis frequencies, causes of death (CNS hemangioblastoma 51–67.7% and renal cell carcinoma 27.8–36% of deaths in cohorts of 143 and 340), pancreatic tumor data, surveillance evidence by variant type, pregnancy, lifestyle, and belzutifan.'
    },
    vhlChahoud: {
      title: 'Evaluation, diagnosis and surveillance of renal masses in the setting of VHL disease',
      label: 'Chahoud et al. · World J Urol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8101019/',
      type: 'International VHL Surveillance Guidelines Consortium · renal committee',
      note: 'Abdominal MRI every 2 years from age 15 years, active surveillance of masses under 3 cm, nephron-sparing intervention above 3 cm.'
    },
    vhlMaher1990: {
      title: 'Clinical features and natural history of von Hippel-Lindau disease',
      label: 'Maher et al. · Q J Med 1990',
      url: 'https://pubmed.ncbi.nlm.nih.gov/2274658/',
      type: 'Clinical cohort · abstract read',
      note: '152 UK patients: probability by age 60 years of cerebellar hemangioblastoma 0.84, retinal angioma 0.70, renal cell carcinoma 0.69; median survival 49 years.'
    },
    vhlBinderupPenetrance: {
      title: 'Prevalence, birth incidence, and penetrance of von Hippel-Lindau disease (vHL) in Denmark',
      label: 'Binderup et al. · Eur J Hum Genet 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5315510/',
      type: 'National cohort study',
      note: 'Penetrance 87% by age 60 years (95% CI 80–92%) in 150 diagnosed patients.'
    },
    vhlCastroTeles: {
      title: 'Pheochromocytomas and paragangliomas in von Hippel-Lindau disease: not a needle in a haystack',
      label: 'Castro-Teles et al. · Endocr Connect 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8630766/',
      type: 'Systematic review and meta-analysis',
      note: 'Pooled pheochromocytoma or paraganglioma frequency 19.4% in 4,263 patients, by VHL type; bilateral 59.5%.'
    },
    vhlMaher2011: {
      title: 'von Hippel-Lindau disease: a clinical and scientific review',
      label: 'Maher et al. · Eur J Hum Genet 2011',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3110036/',
      type: 'Clinical review',
      note: 'VHL types and genotype, vision loss, kidney cancer lifetime risk and the 3 cm threshold, endolymphatic sac tumor imaging frequency.'
    },
    vhlBinderupRisk: {
      title: 'Risk of new tumors in von Hippel-Lindau patients depends on age and genotype',
      label: 'Binderup et al. · Genet Med 2016',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25834951/',
      type: 'National cohort study · abstract read',
      note: 'New tumor rate highest at 30–34 years; truncating variants hazard ratio 1.85 (95% CI 1.06–3.24).'
    },
    vhlBelzutifan: {
      title: 'WELIREG (belzutifan) prescribing information',
      label: 'FDA label · Belzutifan 2026',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=13e15ee0-d679-4fa9-9430-e2e2170474da',
      type: 'Drug label',
      note: 'Read through DailyMed SPL (effective September 2026). Boxed warning: embryo-fetal toxicity; verify pregnancy status before starting; effective non-hormonal contraception, as it can render some hormonal contraceptives ineffective; females and males with female partners use contraception during treatment and for 1 week after the last dose; anemia and hypoxia warnings with monitoring of hemoglobin and oxygen saturation.'
    },
    vhlBinderupSurvival: {
      title: 'Survival and causes of death in patients with von Hippel-Lindau disease',
      label: 'Binderup et al. · J Med Genet 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27539272/',
      type: 'National cohort study · abstract read',
      note: 'Estimated mean life expectancy 67 years for men and 60 years for women born in 2000; 79% of deaths VHL-related.'
    }
  }
};
