// ABCD1 record for the Aleron genetic reference (Invitae test 16001). X-linked page:
// hemizygous men and heterozygous women have separate risk columns and plans.
export default {
  symbol: 'ABCD1',
  meta: {
    full: 'ATP binding cassette subfamily D member 1',
    sub: 'X-linked adrenoleukodystrophy',
    tags: 'Adrenoleukodystrophy X-ALD ALD adrenomyeloneuropathy AMN cerebral ALD adrenal insufficiency Addison myelopathy spastic paraparesis very long-chain fatty acids VLCFA leukodystrophy X-linked women'
  },
  genotype: 'X-linked · Hemizygous men, heterozygous women',
  summary: 'ABCD1 variants damage the spinal cord, the adrenal cortex, and in some men the brain. Men face adrenal insufficiency, near-universal myelopathy, and lifelong risk of cerebral disease treatable only if caught early on MRI; most women develop milder myelopathy after age 40 years.',
  table: {
    caption: 'Neurologic and adrenal risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Frequency in cohorts (%)' },
      { key: 'onset', label: 'Typical age at onset (years)' }
    ],
    rows: [
      {
        id: 'myelopathy',
        name: 'Myelopathy (adrenomyeloneuropathy)',
        women: { freq: '63%', onset: 'Usually after 40 years' },
        men: { freq: '94.7% above age 50', onset: '20s and 30s' }
      },
      {
        id: 'neuropathy',
        name: 'Peripheral neuropathy',
        women: { freq: '57%', onset: 'Not established' },
        men: { freq: 'Not established', onset: 'Not established' }
      },
      {
        id: 'adrenal',
        name: 'Primary adrenal insufficiency',
        women: { freq: 'Under 1%', onset: 'Not established' },
        men: { freq: 'About 80% lifetime', onset: 'Most often in childhood' }
      },
      {
        id: 'cerebral',
        name: 'Cerebral adrenoleukodystrophy',
        women: { freq: 'About 1%', onset: 'Not established' },
        men: { freq: 'About 20% after age 21', onset: 'Any age; peak 4–8 years' }
      },
      {
        id: 'cerebral-amn',
        name: 'Cerebral disease after myelopathy',
        women: null,
        men: { freq: '19–63%', onset: 'About 10 years after myelopathy' }
      }
    ],
    note: "Referral cohorts. Women's figures are cross-sectional and rise with age. Adult men's cerebral risk is the remaining risk after childhood."
  },
  riskDetails: {
    notes: [
      'Cohorts were ascertained through affected relatives or clinics; a person found by panel testing may sit at the milder end. Phenotype cannot be predicted from the variant or family history: childhood cerebral disease and adult myelopathy occur in the same family. In women, the X-inactivation pattern did not predict symptoms.'
    ],
    sections: [
      {
        title: 'Myelopathy (adrenomyeloneuropathy)',
        rows: [
          {
            label: 'Women',
            text: '63% (29 of 46; Dutch cross-sectional cohort); symptomatic share 18% under age 40 years, 88% over 60 years. Over 80% develop it in adulthood (follow-up study); ClinGen: 50–80%. Fecal incontinence 28%, often early. Disability score rose 0.08 points a year over about 8 years.'
          },
          {
            label: 'Men',
            text: '30.8% under age 30 years and 94.7% over 50 years (prospective cohort, 46 men); virtually all eventually. Death or severe disability in 12% within a mean 13 years of adult onset.'
          }
        ],
        sources: [ 'abcd1EngelenWomen', 'abcd1WomenProgression', 'abcd1ClinGen', 'abcd1Myelopathy', 'abcd1GeneReviews' ]
      },
      {
        title: 'Peripheral neuropathy',
        rows: [
          { label: 'Women', text: '57% (26 of 46; Dutch cohort).' },
          {
            label: 'Men',
            text: 'No separate frequency. Common but rarely the presenting feature; look for another cause of isolated neuropathy.'
          }
        ],
        sources: [ 'abcd1EngelenWomen', 'abcd1Engelen' ]
      },
      {
        title: 'Primary adrenal insufficiency',
        rows: [
          {
            label: 'Women',
            text: 'Under 1% (2019 cohort report; ClinGen: rare). Engelen 2022: extremely rare; seek another cause. GeneReviews: risk increases with age.'
          },
          {
            label: 'Men',
            text: 'Lifetime about 80% (159 men); ClinGen: 86%. Cumulative proportion by age band: 46.8% at 0–10 years, 28.6% at 11–40 years, 5.6% after 40 years. About 10% have adrenal insufficiency without neurologic involvement; some develop mineralocorticoid deficiency.'
          }
        ],
        sources: [ 'abcd1Huffnagel', 'abcd1WomenProgression', 'abcd1ClinGen', 'abcd1Engelen', 'abcd1GeneReviews' ]
      },
      {
        title: 'Cerebral adrenoleukodystrophy',
        rows: [
          {
            label: 'Women',
            text: 'About 1% (ClinGen), attributed to skewed X inactivation; GeneReviews: not increased.'
          },
          {
            label: 'Men',
            text: 'About 35–40% at ages 5–12 years, about 5% at 11–21 years, about 20% after age 21 years. In childhood cerebral ALD, most untreated boys become severely disabled within 2–5 years of symptoms and 10–21% arrest spontaneously; in men, arrested lesions can reactivate (five-man case series). For adult-onset cerebral disease after myelopathy, see below. Lifetime share: a 2021 case series states about two-thirds without new data; a 2019 cohort report cites 60%.'
          }
        ],
        sources: [ 'abcd1ClinGen', 'abcd1GeneReviews', 'abcd1Engelen', 'abcd1Relapse', 'abcd1WomenProgression' ]
      },
      {
        title: 'Cerebral disease after myelopathy',
        rows: [
          {
            label: 'Men',
            text: '63% (17 of 27 Dutch men), a mean 10.2 years (SD 6.9) after myelopathy onset; mean survival 3.4 years afterward. Some cases were classified from physician or relative report without MRI, so 63% may be an upper estimate. Earlier series: 19.1% (13 of 68) over 9.5 years. ClinGen: 40–45% of men with AMN.'
          }
        ],
        sources: [ 'abcd1DeBeer', 'abcd1ClinGen' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Follow for myelopathy here; refer symptoms to neurology; test male relatives.',
      summary: 'No routine brain MRI or adrenal screening; testing male relatives matters most.',
      steps: [
        {
          title: 'Counsel and watch for myelopathy',
          decision: 'Do not blame unrelated symptoms on ALD.',
          actions: [
            [
              'At result',
              'Most women develop slowly progressive leg stiffness, gait change, numbness, or bladder and bowel symptoms after age 40 years. Say "woman with ALD", not carrier.',
              [ 'abcd1Engelen', 'abcd1EngelenWomen' ]
            ],
            [
              'Each routine visit',
              'Ask about gait, falls, sensory change, and urinary or fecal urgency or incontinence; examine for spasticity and reflex change.',
              [ 'abcd1Engelen' ]
            ],
            [
              'Do not order routinely',
              'Brain MRI or adrenal screening; clinimetric or electrophysiologic testing outside research.',
              [ 'abcd1Engelen' ]
            ]
          ]
        },
        {
          title: 'Refer when myelopathy appears',
          decision: 'Treatment is supportive.',
          actions: [
            [
              'Gait disorder, spasticity, or sphincter symptoms',
              'Refer to neurology, ideally an ALD center, for yearly follow-up.',
              [ 'abcd1Engelen' ]
            ],
            [
              'Neuropathic pain or spasticity',
              'Pregabalin or gabapentin for pain, baclofen for spasticity; physiotherapy, continence care, or pain services as needed.',
              [ 'abcd1Engelen' ]
            ],
            [
              'Behavioral or cognitive change, or adrenal symptoms',
              'Brain MRI or morning cortisol and ACTH as for any patient; ALD rarely explains these in women.',
              [ 'abcd1Engelen', 'abcd1GeneReviews' ]
            ],
            [
              'Symptoms with a likely pathogenic or previously unreported missense variant',
              'Order plasma C26:0-lysophosphatidylcholine; very long-chain fatty acids are normal in about 15% of women. The consensus counts a new variant as (likely) pathogenic in a symptomatic woman only with elevated biomarkers.',
              [ 'abcd1Engelen' ]
            ]
          ]
        },
        {
          title: 'Plan reproduction; test the family',
          decision: 'Testing male relatives can be lifesaving.',
          actions: [
            [
              'Reproductive counseling',
              "Refer to genetic counseling. Each child has a 50% chance of inheriting it; affected sons carry the men's risks. Preimplantation testing, oocyte donation, and prenatal options exist.",
              [ 'abcd1Engelen', 'abcd1GeneReviews' ]
            ],
            [
              'Sons and brothers',
              "Test now, at any age. Affected boys need adrenal testing (early morning cortisol and ACTH, with renin and electrolytes) from the first 6 months of life, every 3–6 months until age 10 years, then yearly for life; and brain MRI from age 2 years, every 6 months until age 12 years, then yearly. Refer an affected infant son to pediatric endocrinology and neurology at once. Men follow the men's plan.",
              [ 'abcd1Engelen', 'abcd1GeneReviews' ]
            ],
            [
              'Mother, sisters, maternal aunts, and their sons',
              'Offer testing. At least 4% of cases are de novo, so the mother may test negative.',
              [ 'abcd1GeneReviews', 'abcd1Engelen' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Screen adrenals yearly here; refer to an ALD center for MRI surveillance.',
      summary: 'Act at once on new neurologic or cognitive symptoms.',
      steps: [
        {
          title: 'Screen adrenals; treat insufficiency',
          decision: 'Order and track tests here; endocrinology starts replacement.',
          actions: [
            [
              'At result, then yearly for life',
              'Early morning fasting cortisol and ACTH, with plasma renin and serum electrolytes. Consensus: yearly regardless of age; Huffnagel 2019: on-demand testing only after age 40 years.',
              [ 'abcd1Engelen', 'abcd1Huffnagel', 'abcd1ClinGen' ]
            ],
            [
              'Fatigue, weight loss, salt craving, hyperpigmentation, hypotension, or vomiting',
              'Test promptly; missed adrenal insufficiency can be fatal. In crisis, draw a random cortisol and ACTH before the first hydrocortisone dose, then treat without waiting for results.',
              [ 'abcd1Engelen' ]
            ],
            [
              'Low or normal cortisol with high ACTH, or ambiguous results',
              'Refer to endocrinology for glucocorticoid replacement; base mineralocorticoid replacement on renin and electrolytes, not symptoms alone. ACTH stimulation testing only for ambiguous cases.',
              [ 'abcd1Engelen' ]
            ],
            [
              'On glucocorticoid replacement',
              'Endocrinology sets sick-day and surgical stress dosing.',
              [ 'abcd1Engelen' ]
            ]
          ]
        },
        {
          title: 'Arrange MRI surveillance at ALD center',
          decision: 'The center reads scans and decides on transplantation; keep the yearly scan on schedule.',
          actions: [
            [
              'At result',
              'Refer to an ALD center for neurology, endocrinology, and genetic counseling.',
              [ 'abcd1Engelen' ]
            ],
            [
              'At result, before lifelong surveillance',
              'Order plasma C26:0-lysophosphatidylcholine (fasting very long-chain fatty acids if unavailable) to support the result, especially for a likely pathogenic or previously unreported missense variant. The consensus counts a new variant as (likely) pathogenic in a man only with elevated biomarkers; if values are normal, ask the ALD center to review the classification.',
              [ 'abcd1Engelen' ]
            ],
            [
              'Every year',
              'Brain MRI with T1, T2, and FLAIR; gadolinium only for a new or questionable lesion. Continue while transplantation remains an option (age limit set by the transplant center), or longer for prognosis.',
              [ 'abcd1Engelen', 'abcd1ClinGen' ]
            ],
            [
              'New attention, behavior, speech, vision, or coordination problems',
              'Brain MRI as soon as possible, not at the next scheduled scan.',
              [ 'abcd1Engelen' ]
            ],
            [
              'Gadolinium-enhancing lesion',
              'Refer at once to an ALD transplant expert; early allogeneic hematopoietic cell transplantation can halt cerebral disease while neurocognitive impairment is minimal.',
              [ 'abcd1Engelen', 'abcd1ClinGen' ]
            ],
            [
              'Arrested, nonenhancing lesion',
              'Repeat MRI at 3 months, then 6 months, then yearly; arrested lesions can reactivate.',
              [ 'abcd1Engelen', 'abcd1Relapse' ]
            ],
            [
              'All men',
              'Severe head injury is a possible trigger for cerebral disease; contact sports are an informed choice.',
              [ 'abcd1Engelen', 'abcd1GeneReviews' ]
            ],
            [
              'Before neurosurgery, or after coma from adrenal crisis',
              'Inform the ALD center: neurosurgical procedures and coma from adrenal crisis are listed as possible triggers for cerebral disease.',
              [ 'abcd1GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Treat myelopathy supportively',
          decision: 'Neurology follows yearly, ideally at the MRI visit.',
          actions: [
            [
              'Each visit',
              'Ask about and examine for gait change, stiffness, numbness, and bladder, bowel, or erectile symptoms.',
              [ 'abcd1Engelen' ]
            ],
            [
              'Myelopathy present',
              'Pregabalin or gabapentin for pain, baclofen for spasticity; rehabilitation, continence care, and pain services as needed.',
              [ 'abcd1Engelen' ]
            ],
            [
              'Do not offer',
              "Lorenzo's oil; evidence of benefit is insufficient. Transplantation does not appear to help myelopathy or adrenal insufficiency.",
              [ 'abcd1Engelen' ]
            ],
            [
              'Erectile dysfunction, low libido, or other hypogonadism symptoms',
              'Check early morning testosterone, LH, and FSH; refer to endocrinology if low. Do not screen without symptoms; erectile dysfunction may be spinal.',
              [ 'abcd1Engelen' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'At-risk boys need surveillance from early childhood.',
          actions: [
            [
              'Daughters',
              'All inherit the variant; sons do not. Refer to genetic counseling; preimplantation and prenatal options exist.',
              [ 'abcd1GeneReviews', 'abcd1Engelen' ]
            ],
            [
              'Mother, sisters, and maternal aunts',
              'Offer testing; at least 4% of cases are de novo.',
              [ 'abcd1GeneReviews' ]
            ],
            [
              "Brothers, sisters' sons, and maternal male cousins",
              'Test now. Affected boys need adrenal testing (early morning cortisol and ACTH, with renin and electrolytes) from the first 6 months of life, every 3–6 months until age 10 years, then yearly for life; and brain MRI from age 2 years, every 6 months until age 12 years, then yearly. Refer an affected infant to pediatric endocrinology and neurology at once.',
              [ 'abcd1Engelen', 'abcd1GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Bone density, gonadal function, and neuropsychological testing have no routine schedule; evaluate on symptoms.',
    sources: [ 'abcd1Engelen' ]
  },
  otherGuidance: null,
  closingNote: 'If an ALD center already follows the patient, confirm the last MRI and adrenal test dates and keep one schedule.',
  details: [
    {
      title: 'Transplantation outcomes',
      text: 'Boys with cerebral ALD: 5-year survival 78% with transplantation versus 55% without. 14 adults transplanted: estimated survival 57%; demyelination arrested in all 8 survivors, but motor function worsened in most. Elivaldogene autotemcel is FDA approved for boys aged 4–17 years with early active cerebral ALD who lack an available HLA-matched donor (label restricted August 2025 after hematologic malignancy in 10 of 67 treated trial participants); allogeneic transplantation remains the standard treatment.',
      sources: [ 'abcd1ClinGen', 'abcd1FdaGeneTherapy' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for X-linked adrenoleukodystrophy (December 2020); adult ALD actionable. Plasma C26:0-lysophosphatidylcholine is the most sensitive biomarker; very long-chain fatty acids are normal in about 15% of women.',
      sources: [ 'abcd1ClinGenValidity', 'abcd1ClinGen', 'abcd1Engelen' ]
    }
  ],
  otherGenotype: {
    title: 'If a woman has two affected copies',
    text: "Rare, including one variant with a single X chromosome as in Turner syndrome; no separate pathway. Risk likely resembles a man's; refer to an ALD center to decide on adrenal screening and MRI surveillance.",
    sources: [ 'abcd1Engelen', 'abcd1GeneReviews' ]
  },
  notes: [
    'The schedule follows the 2022 international consensus (Engelen et al., Neurology 2022, read in full through Europe PMC), checked against ClinGen AC117 and the GeneReviews summary (Raymond, Moser, and Fatemi), read through Europe PMC because NCBI Bookshelf showed a bot check. The consensus is expert opinion with limited evidence; consensus was defined as more than 80% agreement.',
    'Sources differ on three points: adult adrenal screening (yearly for life in the consensus; on demand after age 40 in Huffnagel 2019), adrenal and cerebral risk in women (extremely rare in the consensus; increased with age for adrenal insufficiency in GeneReviews; about 1% cerebral in ClinGen), and the share of men who develop cerebral disease in adulthood (about 20% after age 21 in ClinGen; 19–63% after myelopathy in Dutch series). The consensus pediatric adrenal interval (every 3–6 months from the first 6 months of life until age 10 years) applies to boys, not adults, and is used here only for at-risk boys.',
    "Cohort figures come from families followed at ALD centers and are not remaining risk at the patient's current age. Studies cited for numbers were read as abstracts except Engelen 2022 and Huffnagel 2019 (Orphanet J Rare Dis). Gene therapy label status checked against the FDA safety communication of August 7, 2025.",
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'abcd1Engelen', 'abcd1ClinGen', 'abcd1GeneReviews', 'abcd1Huffnagel' ],
  sources: {
    abcd1Engelen: {
      title: 'International recommendations for the diagnosis and management of patients with adrenoleukodystrophy: a consensus-based approach',
      label: 'Engelen et al. · Neurology 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9687408/',
      type: 'International consensus recommendations',
      note: "Neurology 2022;99:940–951. Read in full through Europe PMC. Men: yearly brain MRI from age 12 while transplantation is an option; early morning cortisol, ACTH, renin, and electrolytes yearly from age 10 and for life; head injury counseling; yearly myelopathy follow-up once symptomatic; no gonadal screening without symptoms; Lorenzo's oil not supported. Women: no routine MRI or adrenal screening; yearly follow-up once symptomatic."
    },
    abcd1ClinGen: {
      title: 'Adrenoleukodystrophy: adult actionability summary report (AC117)',
      label: 'ClinGen · ALD actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC117',
      type: 'Evidence summary',
      note: "Cerebral risk by age band, adrenal insufficiency in 86% of men, AMN onset and brain involvement, women's AMN-like symptoms in 50–80% and cerebral ALD about 1%, transplant and gene therapy outcomes, head trauma as a possible trigger."
    },
    abcd1GeneReviews: {
      title: 'X-Linked Adrenoleukodystrophy (GeneReviews)',
      label: 'GeneReviews · X-ALD',
      url: 'https://europepmc.org/article/MED/20301491',
      type: 'Clinical reference',
      note: 'Raymond, Moser, Fatemi. Summary read through Europe PMC because NCBI Bookshelf showed a bot check. AMN onset in the 20s and 30s; women at increased risk of AMN and adrenal insufficiency with age; triggers including head injury, adrenal crisis coma, and neurosurgery; at least 4% de novo; evaluate at-risk male relatives.'
    },
    abcd1ClinGenValidity: {
      title: 'ClinGen gene-disease validity: ABCD1 and adrenoleukodystrophy',
      label: 'ClinGen · ABCD1 validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_815e0f84-b530-4fd2-81a9-02e02bf352ee-2020-12-18T050000.000Z',
      type: 'Gene curation',
      note: 'Definitive, X-linked, Peroxisomal Disorders Gene Curation Expert Panel, December 18, 2020.'
    },
    abcd1Huffnagel: {
      title: 'The natural history of adrenal insufficiency in X-linked adrenoleukodystrophy: an international collaboration',
      label: 'Huffnagel et al. · J Clin Endocrinol Metab 2019',
      url: 'https://doi.org/10.1210/jc.2018-01307',
      type: 'Retrospective cohort study',
      note: 'Abstract read. 159 men: lifetime prevalence of adrenal insufficiency about 80%; cumulative proportion 46.8% at 0–10 years, 28.6% at 11–40 years, 5.6% after 40; suggests on-demand testing only after 40. A 2026 correction (doi 10.1210/clinem/dgag386) was not reviewed.'
    },
    abcd1EngelenWomen: {
      title: 'X-linked adrenoleukodystrophy in women: a cross-sectional cohort study',
      label: 'Engelen et al. · Brain 2014',
      url: 'https://doi.org/10.1093/brain/awt361',
      type: 'Cross-sectional cohort study',
      note: 'Abstract read. 46 women: myelopathy 63%, peripheral neuropathy 57%, fecal incontinence 28%; symptomatic share 18% under 40 to 88% over 60; X inactivation did not predict symptoms.'
    },
    abcd1WomenProgression: {
      title: 'Disease progression in women with X-linked adrenoleukodystrophy is slow',
      label: 'Huffnagel et al. · Orphanet J Rare Dis 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6367840/',
      type: 'Cohort follow-up study',
      note: 'Read in full through PMC. More than 80% of women develop spinal cord disease in adulthood; adrenal insufficiency and cerebral disease in under 1% of women; background cites cerebral ALD in 60% of men; disability score rose 0.08 points a year over about 8 years.'
    },
    abcd1FdaGeneTherapy: {
      title: 'FDA approves required labeling changes for increased risk of hematologic malignancy following treatment with Skysona (elivaldogene autotemcel)',
      label: 'FDA · Skysona label change 2025',
      url: 'https://www.fda.gov/vaccines-blood-biologics/fda-approves-required-labeling-changes-increased-risk-hematologic-malignancy-following-treatment',
      type: 'Regulatory safety communication',
      note: 'August 7, 2025. Accelerated approval September 2022 for boys 4–17 years with early active cerebral ALD; indication restricted to patients without an available HLA-matched allogeneic donor; 10 of 67 trial participants (15%) had hematologic malignancy as of July 2025.'
    },
    abcd1Myelopathy: {
      title: 'Progression of myelopathy in males with adrenoleukodystrophy: towards clinical trial readiness',
      label: 'Huffnagel et al. · Brain 2019',
      url: 'https://doi.org/10.1093/brain/awy299',
      type: 'Prospective cohort study',
      note: 'Abstract read. 46 men: myelopathy in 30.8% under 30 years and 94.7% over 50 years.'
    },
    abcd1DeBeer: {
      title: 'Frequent occurrence of cerebral demyelination in adrenomyeloneuropathy',
      label: 'de Beer et al. · Neurology 2014',
      url: 'https://doi.org/10.1212/WNL.0000000000001074',
      type: 'Cohort study',
      note: 'Abstract read. 17 of 27 men with AMN (63%) developed cerebral demyelination a mean 10.2 years after myelopathy onset; mean survival 3.4 years; earlier series 19.1%.'
    },
    abcd1Relapse: {
      title: 'Five men with arresting and relapsing cerebral adrenoleukodystrophy',
      label: 'Carlson et al. · J Neurol 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8025682/',
      type: 'Case series',
      note: 'Abstract read. Spontaneously arrested cerebral lesions reactivated in five men; supports continued MRI vigilance in adult men. States that about two-thirds of men develop cerebral disease at some stage.'
    }
  }
};
