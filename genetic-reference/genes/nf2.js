/* NF2: NF2-related schwannomatosis, one affected copy. Built October 2026 from GeneReviews, ClinGen AC021, eviQ 1910, the 2025 AACR surveillance update, and the 2022 nomenclature consensus. */
export default {
  symbol: 'NF2',
  meta: {
    full: 'NF2, moesin-ezrin-radixin like (MERLIN) tumor suppressor',
    sub: 'NF2-related schwannomatosis',
    tags: 'NF2 Neurofibromatosis type 2 Schwannomatosis Vestibular schwannoma Acoustic neuroma Hearing loss Meningioma Ependymoma Spinal tumor Cataract Merlin'
  },
  genotype: 'Heterozygous',
  summary: 'NF2 causes NF2-related schwannomatosis (formerly neurofibromatosis type 2): bilateral vestibular schwannomas with progressive hearing loss in nearly all carriers, usually from 18–24 years, plus meningiomas and spinal tumors. The tumors are benign but cause deafness, disability, and early death without specialist care.',
  table: {
    caption: 'Tumor and other risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'lifetime', label: 'Lifetime risk (%)' }, { key: 'seen', label: 'Frequency in NF2 (%)' } ],
    rows: [
      {
        id: 'vs',
        name: 'Bilateral vestibular schwannomas',
        women: { lifetime: '87–95%', seen: '95%' },
        men: { lifetime: '87–95%', seen: '95%' }
      },
      {
        id: 'cranial',
        name: 'Other cranial nerve schwannomas',
        women: { lifetime: '24–51%', seen: 'Not available' },
        men: { lifetime: '24–51%', seen: 'Not available' }
      },
      {
        id: 'meningioma',
        name: 'Intracranial meningiomas',
        women: { lifetime: '45–58%', seen: '50%' },
        men: { lifetime: '45–58%', seen: '50%' }
      },
      {
        id: 'spinal',
        name: 'Spinal tumors, any',
        women: { lifetime: '63–90%', seen: 'Up to 90%' },
        men: { lifetime: '63–90%', seen: 'Up to 90%' }
      },
      {
        id: 'intramedullary',
        name: 'Intramedullary spinal tumors, mainly ependymoma',
        women: { lifetime: '18–53%', seen: '5–33%' },
        men: { lifetime: '18–53%', seen: '5–33%' }
      },
      {
        id: 'skin',
        name: 'Skin tumors',
        women: { lifetime: '59–68%', seen: '70%' },
        men: { lifetime: '59–68%', seen: '70%' }
      },
      {
        id: 'cataract',
        name: 'Cataract',
        women: { lifetime: '60–81%', seen: '27–72%' },
        men: { lifetime: '60–81%', seen: '27–72%' }
      },
      {
        id: 'retinal',
        name: 'Retinal hamartoma',
        women: { lifetime: '6–22%', seen: 'Not available' },
        men: { lifetime: '6–22%', seen: 'Not available' }
      },
      {
        id: 'neuropathy',
        name: 'Peripheral neuropathy',
        women: { lifetime: 'Up to 66%', seen: 'Not available' },
        men: { lifetime: 'Up to 66%', seen: 'Not available' }
      }
    ],
    note: 'Lifetime risk is eviQ’s estimate for germline carriers, mostly clinically diagnosed; eviQ states no age horizon for carriers. Frequency is the share affected in ClinGen AC021 clinic series. No sex difference; all rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Truncating variants in exons 2–13 cause earlier onset and more tumors; exon 1 and exons 14–15 variants are milder. Mosaicism is common in de novo cases (25–50%, up to 60%); a low-level blood variant may mean milder mosaic disease with lower risk to children.'
    ],
    sections: [
      {
        title: 'Bilateral vestibular schwannomas',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 87–95% lifetime (eviQ); present in 95% of adult patients (ClinGen AC021); 88% by age 30 years and 100% lifetime (2025 AACR). Average symptom onset 18–24 years (birth to 70 years). Auditory abnormalities in 90–100% of patients aged 10–72 years, by test.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 87–95% lifetime (eviQ); present in 95% of adult patients (ClinGen AC021); 88% by age 30 years and 100% lifetime (2025 AACR). Average symptom onset 18–24 years (birth to 70 years). Auditory abnormalities in 90–100% of patients aged 10–72 years, by test.'
          }
        ],
        sources: [ 'nf2Eviq', 'nf2ClinGen', 'nf2Perrino', 'nf2GeneReviews' ]
      },
      {
        title: 'Other cranial nerve schwannomas',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 24–51% lifetime (eviQ); about 40% (2025 AACR).' },
          { label: 'Men', text: 'Sexes pooled: 24–51% lifetime (eviQ); about 40% (2025 AACR).' }
        ],
        sources: [ 'nf2Eviq', 'nf2Perrino' ]
      },
      {
        title: 'Intracranial meningiomas',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 45–58% lifetime (eviQ); about 70% (2025 AACR); about half cross-sectionally, lifetime possibly approaching 80% (ClinGen AC021). Predict higher mortality; may be the first tumor in childhood.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 45–58% lifetime (eviQ); about 70% (2025 AACR); about half cross-sectionally, lifetime possibly approaching 80% (ClinGen AC021). Predict higher mortality; may be the first tumor in childhood.'
          }
        ],
        sources: [ 'nf2Eviq', 'nf2Perrino', 'nf2ClinGen' ]
      },
      {
        title: 'Spinal tumors, any',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 63–90% lifetime; extramedullary (schwannomas, meningiomas) 55–90% (eviQ). Up to 90% on imaging, but only about 30% become symptomatic and need surgery (ClinGen AC021).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 63–90% lifetime; extramedullary (schwannomas, meningiomas) 55–90% (eviQ). Up to 90% on imaging, but only about 30% become symptomatic and need surgery (ClinGen AC021).'
          }
        ],
        sources: [ 'nf2Eviq', 'nf2ClinGen' ]
      },
      {
        title: 'Intramedullary spinal tumors, mainly ependymoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 18–53% lifetime (eviQ); ependymoma and astrocytoma in 5–33% (ClinGen AC021); spinal ependymoma about 25% lifetime, prevalence 20–40%, usually non-progressive (2025 AACR).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 18–53% lifetime (eviQ); ependymoma and astrocytoma in 5–33% (ClinGen AC021); spinal ependymoma about 25% lifetime, prevalence 20–40%, usually non-progressive (2025 AACR).'
          }
        ],
        sources: [ 'nf2Eviq', 'nf2ClinGen', 'nf2Perrino' ]
      },
      {
        title: 'Skin tumors',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 59–68% lifetime; subcutaneous 43–48%, plaques 41–48% (eviQ). About 70% affected, 10% with more than 10 (ClinGen AC021).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 59–68% lifetime; subcutaneous 43–48%, plaques 41–48% (eviQ). About 70% affected, 10% with more than 10 (ClinGen AC021).'
          }
        ],
        sources: [ 'nf2Eviq', 'nf2ClinGen' ]
      },
      {
        title: 'Cataract',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 60–81% lifetime (eviQ). Posterior subcapsular 27–72%, cortical wedge 13–41%, mixed 14–33% (ClinGen AC021). Cataract or retinal change in 40% to over 70% of children.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 60–81% lifetime (eviQ). Posterior subcapsular 27–72%, cortical wedge 13–41%, mixed 14–33% (ClinGen AC021). Cataract or retinal change in 40% to over 70% of children.'
          }
        ],
        sources: [ 'nf2Eviq', 'nf2ClinGen' ]
      },
      {
        title: 'Retinal hamartoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 6–22% lifetime; epiretinal membranes 12–40% (eviQ). Combined hamartoma and epiretinal membrane frequency 9–22% (ClinGen AC021).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 6–22% lifetime; epiretinal membranes 12–40% (eviQ). Combined hamartoma and epiretinal membrane frequency 9–22% (ClinGen AC021).'
          }
        ],
        sources: [ 'nf2Eviq', 'nf2ClinGen' ]
      },
      {
        title: 'Peripheral neuropathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Up to 66% lifetime (eviQ). Childhood mononeuropathy, often persistent facial palsy or hand or foot drop; progressive polyneuropathy common in severe adult disease.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Up to 66% lifetime (eviQ). Childhood mononeuropathy, often persistent facial palsy or hand or foot drop; progressive polyneuropathy common in severe adult disease.'
          }
        ],
        sources: [ 'nf2Eviq', 'nf2GeneReviews', 'nf2ClinGen' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate yearly reviews here; refer imaging and tumor decisions to an NF2 center.',
      summary: 'Act quickly on new hearing, balance, or neurologic symptoms.',
      steps: [
        {
          title: 'Start specialty care and baseline imaging',
          decision: 'Refer at the first visit and confirm baseline studies are booked.',
          actions: [
            [
              'At result',
              'Refer to an NF2 specialty center with vestibular schwannoma surgery and hearing rehabilitation; specialty care was linked to lower mortality (relative risk 0.34, 95% CI 0.12–0.98).',
              [ 'nf2ClinGen', 'nf2Eviq' ]
            ],
            [
              'At result, if not done',
              'Brain MRI with contrast including thin-section internal auditory canal sequences, and spine MRI. MRI, not CT.',
              [ 'nf2ClinGen', 'nf2Perrino' ]
            ],
            [
              'At result',
              'Baseline audiology with brainstem auditory evoked responses, ophthalmology, and skin examination.',
              [ 'nf2ClinGen', 'nf2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Keep yearly checks and MRI scheduled',
          decision: 'The center sets MRI intervals once tumors and growth are known.',
          actions: [
            [
              'Every year',
              'Neurologic examination by an NF2-experienced provider.',
              [ 'nf2GeneReviews', 'nf2Eviq' ]
            ],
            [
              'Every year',
              'Audiology: pure-tone thresholds, speech or word recognition, and brainstem auditory evoked responses.',
              [ 'nf2GeneReviews', 'nf2Eviq', 'nf2Perrino' ]
            ],
            [
              'Every year',
              'Ophthalmology for cataract, retinal hamartoma, and epiretinal membrane.',
              [ 'nf2GeneReviews', 'nf2Perrino' ]
            ],
            [
              'Brain MRI',
              'Yearly until at least the fourth decade (GeneReviews); eviQ allows every 3 years from age 20 years with no tumors. Re-image a new vestibular schwannoma at about 6 months, then yearly for 5 years, then less often if stable.',
              [ 'nf2GeneReviews', 'nf2Eviq', 'nf2ClinGen' ]
            ],
            [
              'Spine MRI',
              'Every 3 years (2025 AACR; eviQ from age 20 years when no tumors are present); at least yearly once spinal tumors are found until growth is established, then every 3–5 years.',
              [ 'nf2Perrino', 'nf2ClinGen', 'nf2Eviq' ]
            ],
            [
              'Age 40 years with a confirmed variant',
              'Continue surveillance; stopping at 40 years applies only to untested at-risk relatives without signs. The center may lengthen intervals for long-stable tumors.',
              [ 'nf2Eviq', 'nf2ClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and tumor decisions',
          decision: 'The center decides observation, surgery, radiosurgery, or drugs; we track its plan.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and allele fraction, check for mosaicism, and interpret variant type; diagnosis follows the 2022 consensus criteria.',
              [ 'nf2ClinGen', 'nf2Plotkin', 'nf2GeneReviews' ]
            ],
            [
              'NF2 specialty center',
              'Conservative management where possible to preserve function. Bevacizumab for rapidly growing vestibular schwannomas can stabilize tumors and improve hearing; surgery or radiosurgery case by case.',
              [ 'nf2ClinGen', 'nf2GeneReviews', 'nf2Eviq' ]
            ],
            [
              'Audiology and hearing rehabilitation',
              'Hearing aids early; cochlear implant when the nerve is intact; auditory brainstem implant for partial hearing. Start lipreading and sign language instruction.',
              [ 'nf2ClinGen', 'nf2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test the family',
          decision: 'Each starts with a symptom, procedure, or life event.',
          actions: [
            [
              'New or worsening hearing loss, tinnitus, imbalance, facial weakness, or limb weakness',
              'Bring MRI and specialty review forward.',
              [ 'nf2GeneReviews', 'nf2Eviq' ]
            ],
            [ 'Visual impairment or facial weakness', 'Ophthalmology review.', [ 'nf2ClinGen' ] ],
            [
              'Balance problems',
              'Warn about disorientation under water and drowning risk.',
              [ 'nf2GeneReviews' ]
            ],
            [
              'Planned cranial surgery, or spinal or epidural anesthesia including labor',
              'Cervical spine MRI before cranial surgery; lumbosacral MRI before regional analgesia.',
              [ 'nf2GeneReviews' ]
            ],
            [
              'Any radiotherapy plan',
              'No routine radiotherapy for NF2 tumors; malignant transformation, including MPNST in about 5% after radiation, is reported.',
              [ 'nf2GeneReviews', 'nf2Perrino' ]
            ],
            [
              'Hand or foot drop',
              'Refer to rehabilitation, physical, or occupational therapy.',
              [ 'nf2GeneReviews' ]
            ],
            [
              'Family testing',
              'Each child has a 50% chance of inheriting it, lower if the parent is mosaic. Test at-risk children early in childhood: eye, hearing, and neurologic checks start in infancy (eviQ), and MRI at about 10 years. Prenatal and preimplantation testing are possible.',
              [ 'nf2GeneReviews', 'nf2Perrino', 'nf2Eviq' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate yearly reviews here; refer imaging and tumor decisions to an NF2 center.',
      summary: 'Act quickly on new hearing, balance, or neurologic symptoms.',
      steps: [
        {
          title: 'Start specialty care and baseline imaging',
          decision: 'Refer at the first visit and confirm baseline studies are booked.',
          actions: [
            [
              'At result',
              'Refer to an NF2 specialty center with vestibular schwannoma surgery and hearing rehabilitation; specialty care was linked to lower mortality (relative risk 0.34, 95% CI 0.12–0.98).',
              [ 'nf2ClinGen', 'nf2Eviq' ]
            ],
            [
              'At result, if not done',
              'Brain MRI with contrast including thin-section internal auditory canal sequences, and spine MRI. MRI, not CT.',
              [ 'nf2ClinGen', 'nf2Perrino' ]
            ],
            [
              'At result',
              'Baseline audiology with brainstem auditory evoked responses, ophthalmology, and skin examination.',
              [ 'nf2ClinGen', 'nf2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Keep yearly checks and MRI scheduled',
          decision: 'The center sets MRI intervals once tumors and growth are known.',
          actions: [
            [
              'Every year',
              'Neurologic examination by an NF2-experienced provider.',
              [ 'nf2GeneReviews', 'nf2Eviq' ]
            ],
            [
              'Every year',
              'Audiology: pure-tone thresholds, speech or word recognition, and brainstem auditory evoked responses.',
              [ 'nf2GeneReviews', 'nf2Eviq', 'nf2Perrino' ]
            ],
            [
              'Every year',
              'Ophthalmology for cataract, retinal hamartoma, and epiretinal membrane.',
              [ 'nf2GeneReviews', 'nf2Perrino' ]
            ],
            [
              'Brain MRI',
              'Yearly until at least the fourth decade (GeneReviews); eviQ allows every 3 years from age 20 years with no tumors. Re-image a new vestibular schwannoma at about 6 months, then yearly for 5 years, then less often if stable.',
              [ 'nf2GeneReviews', 'nf2Eviq', 'nf2ClinGen' ]
            ],
            [
              'Spine MRI',
              'Every 3 years (2025 AACR; eviQ from age 20 years when no tumors are present); at least yearly once spinal tumors are found until growth is established, then every 3–5 years.',
              [ 'nf2Perrino', 'nf2ClinGen', 'nf2Eviq' ]
            ],
            [
              'Age 40 years with a confirmed variant',
              'Continue surveillance; stopping at 40 years applies only to untested at-risk relatives without signs. The center may lengthen intervals for long-stable tumors.',
              [ 'nf2Eviq', 'nf2ClinGen' ]
            ]
          ]
        },
        {
          title: 'Refer for diagnosis and tumor decisions',
          decision: 'The center decides observation, surgery, radiosurgery, or drugs; we track its plan.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and allele fraction, check for mosaicism, and interpret variant type; diagnosis follows the 2022 consensus criteria.',
              [ 'nf2ClinGen', 'nf2Plotkin', 'nf2GeneReviews' ]
            ],
            [
              'NF2 specialty center',
              'Conservative management where possible to preserve function. Bevacizumab for rapidly growing vestibular schwannomas can stabilize tumors and improve hearing; surgery or radiosurgery case by case.',
              [ 'nf2ClinGen', 'nf2GeneReviews', 'nf2Eviq' ]
            ],
            [
              'Audiology and hearing rehabilitation',
              'Hearing aids early; cochlear implant when the nerve is intact; auditory brainstem implant for partial hearing. Start lipreading and sign language instruction.',
              [ 'nf2ClinGen', 'nf2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test the family',
          decision: 'Each starts with a symptom, procedure, or life event.',
          actions: [
            [
              'New or worsening hearing loss, tinnitus, imbalance, facial weakness, or limb weakness',
              'Bring MRI and specialty review forward.',
              [ 'nf2GeneReviews', 'nf2Eviq' ]
            ],
            [ 'Visual impairment or facial weakness', 'Ophthalmology review.', [ 'nf2ClinGen' ] ],
            [
              'Balance problems',
              'Warn about disorientation under water and drowning risk.',
              [ 'nf2GeneReviews' ]
            ],
            [
              'Planned cranial surgery, or spinal or epidural anesthesia',
              'Cervical spine MRI before cranial surgery; lumbosacral MRI before regional analgesia.',
              [ 'nf2GeneReviews' ]
            ],
            [
              'Any radiotherapy plan',
              'No routine radiotherapy for NF2 tumors; malignant transformation, including MPNST in about 5% after radiation, is reported.',
              [ 'nf2GeneReviews', 'nf2Perrino' ]
            ],
            [
              'Hand or foot drop',
              'Refer to rehabilitation, physical, or occupational therapy.',
              [ 'nf2GeneReviews' ]
            ],
            [
              'Family testing',
              'Each child has a 50% chance of inheriting it, lower if the parent is mosaic. Test at-risk children early in childhood: eye, hearing, and neurologic checks start in infancy (eviQ), and MRI at about 10 years. Prenatal and preimplantation testing are possible.',
              [ 'nf2GeneReviews', 'nf2Perrino', 'nf2Eviq' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Skin schwannomas need no surveillance; remove when painful or disfiguring.',
    sources: [ 'nf2Eviq', 'nf2GeneReviews' ]
  },
  otherGuidance: null,
  closingNote: 'After any tumor treatment, follow the center’s imaging schedule; surveillance is lifelong.',
  details: [
    {
      title: 'Severity',
      text: 'Historically, average age at death was 36 years; survival after diagnosis 85% at 5 years, 67% at 10 years, 38% at 20 years. With specialty care, survival to age 60 years rose from 10% (diagnosed before 1980) to about 82% (2000–2009). Age at diagnosis is the strongest predictor of mortality.',
      sources: [ 'nf2ClinGen' ]
    },
    {
      title: 'Diagnosis and naming',
      text: 'Renamed NF2-related schwannomatosis in 2022 to avoid confusion with NF1; criteria include molecular testing and mosaicism. Diagnosis: bilateral vestibular schwannomas, an identical NF2 variant in two anatomically distinct tumors, or consensus criteria.',
      sources: [ 'nf2Plotkin', 'nf2GeneReviews' ]
    },
    {
      title: 'Association evidence',
      text: 'Strongly actionable; penetrance close to 100% for a germline variant. Vestibular schwannomas grow faster in younger patients; in one series, 8 of 11 vestibular schwannomas in 7 patients diagnosed after age 70 years showed no significant growth over a mean 8 years.',
      sources: [ 'nf2ClinGen' ]
    },
    {
      title: 'Treatment if tumors develop',
      text: 'Vestibular schwannoma treatment is mainly surgical, with radiosurgery in selected cases; bevacizumab also helps some ependymomas. Treatment balances hearing, tumor size and growth, and preference.',
      sources: [ 'nf2GeneReviews', 'nf2ClinGen' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No separate condition is established. Two NF2 variants, or a variant only at low allele fraction, need clinical genetics review before management changes.',
    sources: [ 'nf2GeneReviews', 'nf2Plotkin' ]
  },
  notes: [
    'The surveillance schedule draws on GeneReviews (Evans, revised April 2023), read as its published summary through Europe PMC because the NCBI full text was behind a bot check; ClinGen AC021 (version 2.0.3, literature search 2021); eviQ 1910 version 6 (2023, marked under review); and the 2025 AACR pediatric surveillance update, which states surveillance is lifelong. An NF2-specific ERN GENTURIS or Evans surveillance consensus from 2022 or later was searched for and not found; the 2022 ERN GENTURIS schwannomatosis guideline covers SMARCB1- and LZTR1-related schwannomatosis, not NF2, and was not used.',
    'Sources differ on adult MRI intervals: yearly brain MRI into the fourth decade (GeneReviews), every 3 years from age 20 years when no tumors are present (eviQ), and yearly brain with 3-yearly spine MRI (AACR). This page lets the specialty center choose within that range.',
    'Lifetime figures are cumulative estimates in clinically diagnosed carriers, not remaining risk at the patient’s current age. An adult found by panel testing without tumors, with a mild variant class or mosaicism, may have lower risk than shown.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'nf2GeneReviews', 'nf2ClinGen', 'nf2Eviq', 'nf2Perrino' ],
  sources: {
    nf2GeneReviews: {
      title: 'NF2-related schwannomatosis',
      label: 'GeneReviews · NF2',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1201/',
      type: 'Clinical reference · revised April 2023',
      note: 'Summary only, read through Europe PMC: onset, diagnosis, annual surveillance, bevacizumab, hearing care, anesthesia precautions, radiation avoidance, and inheritance including mosaicism.'
    },
    nf2ClinGen: {
      title: 'Neurofibromatosis type 2: adult actionability summary report AC021',
      label: 'ClinGen AC021 · v2.0.3',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC021',
      type: 'Clinical actionability report · literature search March 2021',
      note: 'Feature frequencies, genotype severity, survival, specialty-center mortality benefit, and adult MRI intervals.'
    },
    nf2Eviq: {
      title: 'NF2 (Neurofibromatosis type 2) risk management',
      label: 'eviQ 1910 v6 · 2023',
      url: 'https://www.eviq.org.au/cancer-genetics/adult/risk-management/1910-nf2-neurofibromatosis-type-2-risk-managem',
      type: 'Australian clinical guideline · under review',
      note: 'Lifetime risk table, surveillance by age, multidisciplinary care, and anti-angiogenic therapy.'
    },
    nf2Perrino: {
      title: 'Update on cancer and central nervous system tumor surveillance in pediatric NF2-, SMARCB1-, and LZTR1-related schwannomatosis',
      label: 'Perrino et al. · Clin Cancer Res 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12002630/',
      type: 'AACR consensus surveillance update',
      note: 'Annual brain MRI with internal auditory canal sequences, 3-yearly spine MRI, annual audiology and ophthalmology from age 10 years, lifelong surveillance, and post-radiation malignancy risk.'
    },
    nf2Plotkin: {
      title: 'Updated diagnostic criteria and nomenclature for neurofibromatosis type 2 and schwannomatosis: an international consensus recommendation',
      label: 'Plotkin et al. · Genet Med 2022',
      url: 'https://doi.org/10.1016/j.gim.2022.05.007',
      type: 'International consensus (abstract read)',
      note: 'Renames the condition NF2-related schwannomatosis and adds molecular and mosaic criteria.'
    }
  }
};
