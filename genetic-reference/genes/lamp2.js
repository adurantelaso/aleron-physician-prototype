// LAMP2 record for the Aleron genetic reference (Invitae test 16001). X-linked page:
// hemizygous men and heterozygous women have separate risk columns and plans.
export default {
  symbol: 'LAMP2',
  meta: {
    full: 'Lysosomal associated membrane protein 2',
    sub: 'Danon disease',
    tags: 'Danon disease X-linked hypertrophic cardiomyopathy HCM phenocopy pre-excitation Wolff-Parkinson-White conduction heart failure transplant ICD myopathy cognitive retinopathy carrier women'
  },
  genotype: 'X-linked · Hemizygous men, heterozygous women',
  summary: 'LAMP2 loss causes Danon disease, a severe, highly penetrant cardiomyopathy. Men develop massive hypertrophy with pre-excitation in childhood or adolescence, often with myopathy and learning difficulty, and many need a transplant or die by their twenties; women develop cardiomyopathy one to two decades later, with a similar eventual rate of death, transplant, or assist device.',
  table: {
    caption: 'Cardiac and extracardiac risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'freq', label: 'Frequency in published patients (%)' },
      { key: 'age', label: 'Age at event (years)' }
    ],
    rows: [
      {
        id: 'hcm',
        name: 'Hypertrophic cardiomyopathy pattern',
        women: { freq: '70%', age: 'Not available' },
        men: { freq: '96%', age: 'Not available' }
      },
      {
        id: 'dcm',
        name: 'Dilated cardiomyopathy pattern',
        women: { freq: '29%', age: 'Not available' },
        men: { freq: '4–33%', age: 'Not available' }
      },
      {
        id: 'conduction',
        name: 'Conduction abnormalities',
        women: { freq: '57–80%', age: 'Not available' },
        men: { freq: '58–86%', age: 'Not available' }
      },
      {
        id: 'preexcitation',
        name: 'Pre-excitation pattern',
        women: { freq: '22–35%', age: 'Not available' },
        men: { freq: '48–80%', age: 'Not available' }
      },
      {
        id: 'hf-admission',
        name: 'First heart failure hospitalization',
        women: { freq: 'Not available', age: 'Mean 28' },
        men: { freq: 'Not available', age: 'Mean 18' }
      },
      {
        id: 'icd',
        name: 'ICD implantation',
        women: { freq: '18–38%', age: 'Mean 32' },
        men: { freq: '6–50%', age: 'Mean 23' }
      },
      {
        id: 'pacemaker',
        name: 'Pacemaker implantation',
        women: { freq: '8–17%', age: 'Not available' },
        men: { freq: '10–30%', age: 'Not available' }
      },
      {
        id: 'transplant',
        name: 'Heart transplantation',
        women: { freq: '5–29%', age: 'Mean 32–42' },
        men: { freq: '5–33%', age: 'Mean 14–23' }
      },
      {
        id: 'composite',
        name: 'Death, heart transplant, or assist device',
        women: { freq: '32%', age: 'Median 38' },
        men: { freq: '37%', age: 'Median 21' }
      },
      {
        id: 'death',
        name: 'Death',
        women: { freq: 'Not available', age: 'Mean 37–40' },
        men: { freq: 'Not available', age: 'Mean 19–23' }
      },
      {
        id: 'myopathy',
        name: 'Skeletal myopathy',
        women: { freq: '5–50%', age: 'Not available' },
        men: { freq: '76–100%', age: 'Not available' }
      },
      {
        id: 'cognitive',
        name: 'Cognitive problems',
        women: { freq: '6–47%', age: 'Not available' },
        men: { freq: '46–100%', age: 'Not available' }
      },
      {
        id: 'eye',
        name: 'Eye abnormalities',
        women: { freq: '5–64%', age: 'Not available' },
        men: { freq: '6–69%', age: 'Not available' }
      }
    ],
    note: "Clinically recognized patients. Single figures: review of 146 cases, except first heart failure hospitalization (European registry of 57 patients); ranges: five cohorts (518 patients), not confidence intervals. Women's single HCM and DCM figures are shares of women with cardiomyopathy. Ages among those with the event."
  },
  riskDetails: {
    notes: [
      'Penetrance in men is nearly complete by the second decade; women appear to have high cardiac penetrance with later onset, less well studied.'
    ],
    sections: [
      {
        title: 'Hypertrophic cardiomyopathy pattern',
        rows: [
          {
            label: 'Women',
            text: '70.3% of women with cardiomyopathy in the 146-case review; 29–71% across cohorts; LV hypertrophy in 74% in a European registry.'
          },
          {
            label: 'Men',
            text: '96.2%; 84–96% across cohorts; 73% in the registry. Maximal wall thickness 29–65 mm (mean 44 mm) in 7 young patients followed prospectively.'
          }
        ],
        sources: [ 'lamp2Brambatti', 'lamp2ClinGenAct', 'lamp2Lotan', 'lamp2Maron' ]
      },
      {
        title: 'Dilated cardiomyopathy pattern',
        rows: [
          {
            label: 'Women',
            text: '29.3% of women with cardiomyopathy in the 146-case review; 27–71% across cohorts. LV systolic dysfunction in 59% in the registry (mean LVEF 28%). Women do not appear to pass from a hypertrophic to a dilated phase.'
          },
          {
            label: 'Men',
            text: '4–33% across cohorts; the hypertrophic heart often dilates later. LV systolic dysfunction in 40% in the registry (mean LVEF 34%) and in all 7 young patients by age 14–24 years (mean LVEF 25%).'
          }
        ],
        sources: [ 'lamp2Brambatti', 'lamp2ClinGenAct', 'lamp2Lotan', 'lamp2Maron' ]
      },
      {
        title: 'Conduction abnormalities',
        rows: [
          { label: 'Women', text: '57–80% across cohorts.' },
          {
            label: 'Men',
            text: '58–86% across cohorts. Atrial and ventricular arrhythmias occur; atrial fibrillation and advanced AV block are common.'
          }
        ],
        sources: [ 'lamp2ClinGenAct' ]
      },
      {
        title: 'Pre-excitation pattern',
        rows: [
          { label: 'Women', text: '22–35% across cohorts.' },
          {
            label: 'Men',
            text: '48–80%, the most common ECG finding, often with very high QRS voltages; 6 of 7 young patients at diagnosis.'
          }
        ],
        sources: [ 'lamp2ClinGenAct', 'lamp2Maron' ]
      },
      {
        title: 'First heart failure hospitalization',
        rows: [
          { label: 'Women', text: 'Mean age 28 years (SD 17) in the registry; frequency not reported.' },
          {
            label: 'Men',
            text: 'Mean age 18 years (SD 6), earlier than women (P < .003); arrhythmia and heart failure risk otherwise comparable between sexes.'
          }
        ],
        sources: [ 'lamp2Lotan' ]
      },
      {
        title: 'ICD implantation',
        rows: [
          { label: 'Women', text: '18–38%; mean age 32 years (range 9–54).' },
          {
            label: 'Men',
            text: '6–50%; mean age 23 years (range 9–61). In the European registry (30 men, 27 women), 6 had appropriate ICD therapy for sustained ventricular arrhythmia, equally split by sex.'
          }
        ],
        sources: [ 'lamp2ClinGenAct', 'lamp2Lotan' ]
      },
      {
        title: 'Pacemaker implantation',
        rows: [
          { label: 'Women', text: '8–17% across five cohorts (518 patients).' },
          { label: 'Men', text: '10–30% across the same cohorts; advanced AV block is common.' }
        ],
        sources: [ 'lamp2ClinGenAct' ]
      },
      {
        title: 'Heart transplantation',
        rows: [
          {
            label: 'Women',
            text: '5–29%; mean age 32–42 years. No deaths after transplant or assist device in registry women over a mean 10.6 years.'
          },
          {
            label: 'Men',
            text: '5–33%; mean age 14–23 years. 5 of 8 registry men with a transplant or assist device died within a year. In a 38-patient transplant cohort, 5-year graft survival 87.1% (95% CI 63.6–95.9%), no sex difference.'
          }
        ],
        sources: [ 'lamp2ClinGenAct', 'lamp2Lotan' ]
      },
      {
        title: 'Death, heart transplant, or assist device',
        rows: [
          { label: 'Women', text: '32% of 56 women, median age 38 years.' },
          { label: 'Men', text: '37% of 90 men, median age 21 years (frequency P = .60; age P < .001).' }
        ],
        sources: [ 'lamp2Brambatti' ]
      },
      {
        title: 'Death',
        rows: [
          { label: 'Women', text: 'Mean age 37–40 years (range 14–76).' },
          {
            label: 'Men',
            text: 'Mean age 19–23 years (range 7–47). Heart failure caused 10 of 17 registry deaths; sudden death despite an ICD has occurred.'
          }
        ],
        sources: [ 'lamp2ClinGenAct', 'lamp2Lotan', 'lamp2Maron' ]
      },
      {
        title: 'Skeletal myopathy',
        rows: [
          {
            label: 'Women',
            text: '5–50%; usually mild or absent and not progressive. 73% of women had isolated cardiac disease.'
          },
          {
            label: 'Men',
            text: '76–100%; progressive proximal weakness of the shoulders, neck, and legs. Classic triad of HCM, myopathy, and cognitive impairment in 42%.'
          }
        ],
        sources: [ 'lamp2ClinGenAct', 'lamp2Brambatti' ]
      },
      {
        title: 'Cognitive problems',
        rows: [
          { label: 'Women', text: '6–47%; milder than in men.' },
          {
            label: 'Men',
            text: '46–100%; usually mild learning difficulty or intellectual disability. Most read, work, and live independently.'
          }
        ],
        sources: [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
      },
      {
        title: 'Eye abnormalities',
        rows: [
          { label: 'Women', text: '5–64%; peripheral pigmentary retinopathy.' },
          {
            label: 'Men',
            text: '6–69%; pigmentary retinopathy and cone-rod dystrophy that can impair vision.'
          }
        ],
        sources: [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Track surveillance here; refer to a cardiomyopathy center now.',
      summary: 'Specialist review starts before symptoms.',
      steps: [
        {
          title: 'Refer to a cardiomyopathy center',
          decision: 'Women develop disease later than men but can reach heart failure or transplant.',
          actions: [
            [
              'At result',
              'Cardiomyopathy center with heart failure, transplant, and electrophysiology services: baseline ECG, echocardiogram, BNP, 24-hour Holter or event monitoring, and cardiac MRI for fibrosis and hypertrophy.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'At result',
              'Exercise or cardiopulmonary exercise testing for risk stratification and activity advice.',
              [ 'lamp2ClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Keep the yearly surveillance schedule',
          decision: 'Order labs and track due dates here; the center shortens intervals as disease appears.',
          actions: [
            [
              'At least yearly',
              'Multidisciplinary review with ECG, BNP, troponin, and CK.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'At least yearly, or every 6 months with a dilated left atrium',
              '24-hour Holter or an implantable loop recorder; atrial fibrillation and advanced AV block are common.',
              [ 'lamp2ClinGenAct' ]
            ],
            [
              'Every 1–2 years',
              'Echocardiogram, more often as structure or symptoms change.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'Every 1–3 years',
              'Cardiac MRI to follow fibrosis. GeneReviews advises echocardiography and cardiac MRI at least every 1–2 years; the 2023 consensus repeats cardiac MRI every 2–3 years. The center sets the interval.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer device, ablation, and transplant decisions',
          decision: 'The cardiomyopathy center decides; carry its plan forward here.',
          actions: [
            [
              'Symptomatic arrhythmia, moderate to severe hypertrophy, extensive fibrosis on cardiac MRI, unexplained syncope, or family history of premature sudden death',
              'Strongly consider an ICD; consider a subcutaneous device in young patients who do not need pacing.',
              [ 'lamp2ClinGenAct' ]
            ],
            [
              'Heart failure symptoms or arrhythmia',
              'Treat by HCM and heart failure guidelines: beta-blockers first line; consider renin-angiotensin-aldosterone blockade to limit remodeling.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'Pre-excitation with arrhythmia',
              'Electrophysiology to consider ablation.',
              [ 'lamp2GeneReviews' ]
            ],
            [
              'Progressive symptoms or a significant fall in LVEF',
              'Prompt transplant evaluation; transplant is the only intervention known to change the course, with steroid-sparing immunosuppression considered to limit myopathy. Cardiac review every 3–6 months once involvement is significant.',
              [ 'lamp2ClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Arrange extracardiac baseline and follow-up',
          decision: 'Danon disease is multisystem, especially in men.',
          actions: [
            [ 'At diagnosis, then yearly', 'ALT, AST, and lactate dehydrogenase.', [ 'lamp2ClinGenAct' ] ],
            [
              'At diagnosis',
              'Neuromuscular evaluation, then yearly with muscle symptoms or every 3–4 years without. Physical therapy and light exercise to preserve strength.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'At diagnosis',
              'Retinal examination, then ophthalmology every 3–5 years or sooner for visual symptoms.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'At diagnosis, and with new learning, attention, or memory concerns',
              'Neuropsychological assessment, with educational, psychological, and social support as needed.',
              [ 'lamp2ClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Counsel on what to avoid',
          decision: 'Advise at the first visit and record it in the chart.',
          actions: [
            [
              'Exercise',
              'No strenuous activity or competitive sport: they may speed disease and provoke arrhythmia, or arrhythmic storm with an ICD. Light exercise is encouraged. This follows the 2023 consensus; GeneReviews restricts exertion only with obstruction or symptomatic arrhythmia.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'Medicines and habits',
              'Avoid cardiotoxic medicines, stimulants, smoking, excess alcohol, substance use, and autophagy-activating diets.',
              [ 'lamp2ClinGenAct' ]
            ],
            [
              'On diuretics for heart failure',
              'Avoid dehydration and over-diuresis.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy, test the family',
          decision: 'This result often reveals a family risk no one knew about.',
          actions: [
            [
              'Planning pregnancy',
              'Pre-pregnancy counseling with cardiology, with the Pregnancy Heart Team at moderate or higher risk (mWHO 2.0 class II–III and above); manage by the degree of disease, following the 2025 ESC pregnancy guideline for HCM or DCM.',
              [ 'lamp2GeneReviews', 'lamp2EscPregnancy' ]
            ],
            [
              'Planning pregnancy while on heart failure drugs',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'lamp2EscPregnancy', 'lamp2EscPregnancyReview' ]
            ],
            [
              'Reproductive counseling',
              'Refer to genetic counseling. Each son has a 50% chance of inheriting the variant and being affected; each daughter has a 50% chance of inheriting it and may develop features. Prenatal and preimplantation testing are possible.',
              [ 'lamp2GeneReviews', 'lamp2ClinGenAct' ]
            ],
            [
              'Children, siblings, and mother',
              'Offer testing for the familial variant. Genotype-positive boys start yearly cardiac follow-up in the first year of life, girls around age 6 years. Up to 40% of cases are new in the family and germline mosaicism occurs, so a parent may test negative.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Track surveillance here; refer urgently to a cardiomyopathy center.',
      summary: 'Cardiac penetrance in men is nearly complete by the second decade.',
      steps: [
        {
          title: 'Refer urgently, confirm the result',
          decision: 'An adult man without heart disease is unusual.',
          actions: [
            [
              'At result',
              'Cardiomyopathy center with heart failure, transplant, and electrophysiology services: baseline ECG, echocardiogram, BNP, 24-hour Holter or event monitoring, and cardiac MRI for fibrosis and hypertrophy.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'No cardiac disease found',
              'Confirm the classification with the laboratory or clinical genetics before reassuring; keep full surveillance meanwhile.',
              [ 'lamp2ClinGenAct' ]
            ],
            [
              'At result',
              'Exercise or cardiopulmonary exercise testing for risk stratification and activity advice.',
              [ 'lamp2ClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Keep the yearly surveillance schedule',
          decision: 'Order labs and track due dates here; the center shortens intervals as disease appears.',
          actions: [
            [
              'At least yearly',
              'Multidisciplinary review with ECG, BNP, troponin, and CK.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'At least yearly, or every 6 months with a dilated left atrium',
              '24-hour Holter or an implantable loop recorder; atrial fibrillation and advanced AV block are common.',
              [ 'lamp2ClinGenAct' ]
            ],
            [
              'Every 1–2 years',
              'Echocardiogram, more often as structure or symptoms change.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'Every 1–3 years',
              'Cardiac MRI to follow fibrosis. GeneReviews advises echocardiography and cardiac MRI at least every 1–2 years; the 2023 consensus repeats cardiac MRI every 2–3 years. The center sets the interval.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer device, ablation, and transplant decisions',
          decision: 'The cardiomyopathy center decides; carry its plan forward here.',
          actions: [
            [
              'Symptomatic arrhythmia, moderate to severe hypertrophy, extensive fibrosis on cardiac MRI, unexplained syncope, or family history of premature sudden death',
              'Strongly consider an ICD; consider a subcutaneous device in young patients who do not need pacing.',
              [ 'lamp2ClinGenAct' ]
            ],
            [
              'Heart failure symptoms or arrhythmia',
              'Treat by HCM and heart failure guidelines: beta-blockers first line; consider renin-angiotensin-aldosterone blockade to limit remodeling.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'Pre-excitation with arrhythmia',
              'Electrophysiology to consider ablation.',
              [ 'lamp2GeneReviews' ]
            ],
            [
              'Progressive symptoms or a significant fall in LVEF',
              'Prompt transplant evaluation; transplant is the only intervention known to change the course, with steroid-sparing immunosuppression considered to limit myopathy. Cardiac review every 3–6 months once involvement is significant.',
              [ 'lamp2ClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Arrange extracardiac baseline and follow-up',
          decision: 'Danon disease is multisystem, especially in men.',
          actions: [
            [ 'At diagnosis, then yearly', 'ALT, AST, and lactate dehydrogenase.', [ 'lamp2ClinGenAct' ] ],
            [
              'At diagnosis',
              'Neuromuscular evaluation, then yearly with muscle symptoms or every 3–4 years without. Physical therapy and light exercise to preserve strength.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'At diagnosis',
              'Retinal examination, then ophthalmology every 3–5 years or sooner for visual symptoms.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'At diagnosis, and with new learning, attention, or memory concerns',
              'Neuropsychological assessment, with educational, psychological, and social support as needed.',
              [ 'lamp2ClinGenAct' ]
            ]
          ]
        },
        {
          title: 'Counsel on what to avoid',
          decision: 'Advise at the first visit and record it in the chart.',
          actions: [
            [
              'Exercise',
              'No strenuous activity or competitive sport: they may speed disease and provoke arrhythmia, or arrhythmic storm with an ICD. Light exercise is encouraged. This follows the 2023 consensus; GeneReviews restricts exertion only with obstruction or symptomatic arrhythmia.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ],
            [
              'Medicines and habits',
              'Avoid cardiotoxic medicines, stimulants, smoking, excess alcohol, substance use, and autophagy-activating diets.',
              [ 'lamp2ClinGenAct' ]
            ],
            [
              'On diuretics for heart failure',
              'Avoid dehydration and over-diuresis.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Start with daughters and the maternal line.',
          actions: [
            [
              'Daughters',
              "Every daughter inherits the variant and follows the women's plan, with yearly follow-up from about age 6 years; sons do not inherit it. Offer genetic counseling; prenatal and preimplantation testing are possible.",
              [ 'lamp2GeneReviews', 'lamp2ClinGenAct' ]
            ],
            [
              'Mother, siblings, and maternal relatives',
              'Offer testing for the familial variant. Up to 40% of cases are new in the family and germline mosaicism occurs, so a negative mother does not clear his siblings.',
              [ 'lamp2ClinGenAct', 'lamp2GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'Coordinate every therapy or activity change with the treating cardiomyopathy or transplant center.',
  details: [
    {
      title: 'Severity',
      text: 'Most patients develop symptomatic heart failure. Of 7 young patients followed prospectively, by age 14–24 years 4 died of heart failure, 1 died suddenly despite an ICD, 1 survived cardiac arrest, and 1 received a transplant.',
      sources: [ 'lamp2ClinGenAct', 'lamp2Maron', 'lamp2Lotan' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for Danon disease (2017) and moderately actionable (2023). The 2024 AHA/ACC HCM guideline lists Danon disease among phenocopies where a genetic diagnosis prompts more aggressive management. LAMP2 variants appear in about 1–4% of HCM in reported series.',
      sources: [ 'lamp2ClinGen', 'lamp2ClinGenAct', 'lamp2Aha2024' ]
    },
    {
      title: 'Why women differ',
      text: 'Variable expression in women is attributed to X-inactivation. Some have no detectable features; extracardiac signs are usually absent, so diagnosis can come late, after the heart has dilated and become hypokinetic.',
      sources: [ 'lamp2ClinGenAct' ]
    },
    {
      title: 'Treatment if disease advances',
      text: 'No approved disease-specific therapy. An AAV gene therapy (RP-A501) is in a phase 2 trial in males; ask the cardiomyopathy center about trial eligibility and check clinicaltrials.gov for current status. Post-transplant survival appears similar to other cardiomyopathies overall, though early deaths after transplant or assist device were frequent in men in one registry.',
      sources: [ 'lamp2ClinGenAct', 'lamp2Lotan', 'lamp2Rpa501' ]
    }
  ],
  otherGenotype: {
    title: 'If a woman has two affected copies',
    text: "Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the women's plan. Not described. She would lack a normal copy, like an affected man; use the men's plan under cardiomyopathy center care.",
    sources: [ 'lamp2GeneReviews' ]
  },
  notes: [
    'The surveillance schedule follows the 2023 international Danon disease consensus (Hong et al., JACC 2023), read as summarized in the ClinGen adult actionability report (AC1031) because the journal text was not accessible, together with GeneReviews Danon disease (Taylor and Adler, Europe PMC record dated May 2024), read as its published summary because the NCBI Bookshelf full text sat behind a bot check. ClinGen notes that published guidance is largely expert opinion extrapolated from HCM guidelines.',
    'The 2023 ESC cardiomyopathy guideline could not be opened (publisher bot check); ClinGen cites it alongside the consensus. Cohort ranges and mean ages were read secondhand from the ClinGen summary of Cenacchi et al. (2020).',
    "Figures describe clinically recognized patients, not carriers found by panel testing, and are frequencies or ages among those affected, not remaining risk at the patient's current age.",
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'lamp2ClinGenAct', 'lamp2GeneReviews', 'lamp2Brambatti' ],
  sources: {
    lamp2ClinGenAct: {
      title: 'Danon disease: adult actionability summary report (AC1031)',
      label: 'ClinGen · Danon actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC1031',
      type: 'Evidence summary',
      note: 'Moderate actionability; literature search August 8, 2023. Summarizes the 2023 international consensus (yearly multidisciplinary follow-up; ECG and BNP, troponin, CK at least yearly; Holter yearly or every 6 months with LA dilation; echo every 1–2 years; CMR every 2–3 years; pacemaker 10–30% of males and 8–17% of females; ICD triggers; transplant; liver tests; neuromuscular, neuropsychological, and retinal assessment; avoid strenuous exercise, competitive sport, stimulants, dehydration), five-cohort ranges and ages (Cenacchi 2020), penetrance, de novo rate up to 40%, registry and transplant outcomes.'
    },
    lamp2GeneReviews: {
      title: 'Danon Disease (GeneReviews)',
      label: 'GeneReviews · Danon disease 2024',
      url: 'https://europepmc.org/article/MED/32134616',
      type: 'Clinical reference',
      note: 'Taylor and Adler; Europe PMC record dated May 2024. Summary read: similar management in men and women; ECG at least yearly, echo and CMR at least every 1–2 years; ablation for pre-excitation with arrhythmia; strength, development, and eye surveillance; avoid dehydration and over-diuresis; pregnancy per HCM or DCM guidance; X-linked counseling. Full text behind an NCBI bot check.'
    },
    lamp2Brambatti: {
      title: 'Danon disease: gender differences in presentation and outcomes',
      label: 'Brambatti et al. · Int J Cardiol 2019',
      url: 'https://doi.org/10.1016/j.ijcard.2019.01.020',
      type: 'Systematic review of published cases',
      note: 'Abstract read. 146 patients (90 men, 56 women): women HCM 70.3% or DCM 29.3%, men HCM 96.2%; death, transplant, or VAD 32% of women (median 38 years) and 37% of men (median 21 years); isolated cardiac disease in 73% of women; classic triad in 42% of men.'
    },
    lamp2Lotan: {
      title: 'Clinical profile of cardiac involvement in Danon disease: a multicenter European registry',
      label: 'Lotan et al. · Circ Genom Precis Med 2020',
      url: 'https://doi.org/10.1161/CIRCGEN.120.003117',
      type: 'Multicenter registry',
      note: 'Abstract read, with registry details from the ClinGen summary. 30 men and 27 women: cardiac involvement 96%; LVH 73% of men and 74% of women; LV systolic dysfunction 40% and 59%; first heart failure admission at 18 versus 28 years; heart failure caused 10 of 17 deaths; 8 men and 8 women had transplant or LVAD.'
    },
    lamp2Maron: {
      title: 'Clinical outcome and phenotypic expression in LAMP2 cardiomyopathy',
      label: 'Maron et al. · JAMA 2009',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4106257/',
      type: 'Prospective case series',
      note: 'Abstract read. 7 young patients (6 boys) followed a mean 8.6 years: LV dysfunction (mean EF 25%) by 14–24 years, 4 heart failure deaths, 1 sudden death, 1 aborted arrest, 1 transplant; wall thickness 29–65 mm; pre-excitation in 6.'
    },
    lamp2ClinGen: {
      title: 'ClinGen gene page: LAMP2',
      label: 'ClinGen · LAMP2 curations',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:6501',
      type: 'Gene curation',
      note: 'Gene-disease validity: definitive for Danon disease, X-linked (Hypertrophic Cardiomyopathy GCEP, October 11, 2017). Checked October 22, 2026.'
    },
    lamp2Rpa501: {
      title: 'A gene therapy study of RP-A501 in male patients with Danon disease',
      label: 'ClinicalTrials.gov · NCT06092034',
      url: 'https://clinicaltrials.gov/study/NCT06092034',
      type: 'Clinical trial registration',
      note: 'Phase 2 single-arm AAV9.LAMP2B gene therapy trial in males with Danon disease, listed as recruiting when checked October 2026; enrollment had been paused after a fatal adverse event in 2025 and resumed under a modified protocol. Recheck status before relying on it.'
    },
    lamp2EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'De Backer et al., Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling, Pregnancy Heart Team care for mWHO 2.0 class II–III and above, and stopping ACE inhibitors, ARBs, sacubitril/valsartan, MRAs, and SGLT2 inhibitors before pregnancy as contraindicated (section 6.1.1), with beta-blockers continued under fetal growth monitoring and atenolol not recommended (section 5.2.9). Ivabradine is cited from a guideline commentary.'
    },
    lamp2EscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: ACE inhibitors, ARBs, ARNIs, MRAs, ivabradine, and SGLT2 inhibitors not recommended in pregnancy because of fetal risk (class III, level C). Cited for ivabradine.'
    },
    lamp2Aha2024: {
      title: '2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy',
      label: 'AHA/ACC · HCM guideline 2024',
      url: 'https://doi.org/10.1161/CIR.0000000000001250',
      type: 'US professional guideline',
      note: 'Read from a publisher PDF. Lists Danon disease among HCM phenocopies, LAMP2 among genes to include when a syndromic disorder is suspected, and notes that a genetic diagnosis can prompt more aggressive management of Danon disease.'
    }
  }
};
