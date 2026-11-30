// WT1 (WT1 disorder: Wilms tumor predisposition, glomerulopathy, gonadal dysgenesis), heterozygous.
// Built to the ATM content standard. Most features begin in childhood; published figures are frequencies among
// reported individuals, not age-specific risks, so the table pairs frequency with typical onset.
export default {
  symbol: 'WT1',
  genotype: 'Heterozygous',
  meta: {
    full: 'WT1 transcription factor',
    sub: 'WT1 disorder',
    tags: 'Wilms tumor nephroblastoma Denys-Drash Frasier Meacham steroid-resistant nephrotic syndrome FSGS diffuse mesangial sclerosis proteinuria kidney failure 46,XY disorder of sex development gonadal dysgenesis gonadoblastoma CAKUT'
  },
  summary: 'A WT1 variant causes WT1 disorder, a childhood-onset continuum of steroid-resistant kidney disease, Wilms tumor, and disorders of testicular development. DNA-binding missense and intron 9 splice variants cause the kidney disease and testicular development spectrum; truncating or loss-of-function variants mainly confer Wilms tumor risk, with later and less frequent kidney disease. In adults the issues are lifelong kidney monitoring, gonadal tumor risk with 46,XY gonadal dysgenesis, pregnancy, and a 50% chance of passing it to each child.',
  table: {
    caption: 'Clinical features',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'freq', label: 'Frequency in WT1 disorder (%)' }, { key: 'onset', label: 'Typical onset' } ],
    rows: [
      {
        id: 'proteinuria',
        name: 'Persistent proteinuria',
        women: { freq: 'More than 95%', onset: 'Childhood; later with intron 9 splice variants' },
        men: { freq: 'More than 95%', onset: 'Childhood; later with intron 9 splice variants' }
      },
      {
        id: 'srns',
        name: 'Steroid-resistant nephrotic syndrome',
        women: { freq: 'About 80%', onset: 'Childhood; about 15% in the first 3 months' },
        men: { freq: 'About 80%', onset: 'Childhood; about 15% in the first 3 months' }
      },
      {
        id: 'kidney-failure',
        name: 'Kidney failure',
        women: { freq: 'Not established', onset: 'Age 2.5–10 years to adolescence, by variant' },
        men: { freq: 'Not established', onset: 'Age 2.5–10 years to adolescence, by variant' }
      },
      {
        id: 'wilms',
        name: 'Wilms tumor',
        women: { freq: '38–60%', onset: 'Median 1.3–1.6 years' },
        men: { freq: '38–60%', onset: 'Median 1.3–1.6 years' }
      },
      {
        id: 'dsd',
        name: '46,XY disorder of sex development',
        women: { freq: '63–79%', onset: 'Congenital' },
        men: { freq: '63–79%', onset: 'Congenital' }
      },
      {
        id: 'gonadal-insufficiency',
        name: 'Early gonadal insufficiency',
        women: { freq: 'Not established', onset: 'Puberty to adulthood' },
        men: { freq: 'Not established', onset: 'Puberty to adulthood' }
      },
      {
        id: 'gonadoblastoma',
        name: 'Gonadoblastoma',
        women: { freq: 'About 5%', onset: 'Not established' },
        men: { freq: 'About 5%', onset: 'Not established' }
      },
      {
        id: 'cakut',
        name: 'Kidney and urinary tract malformations',
        women: { freq: '10–11%', onset: 'Congenital' },
        men: { freq: '10–11%', onset: 'Congenital' }
      }
    ],
    note: 'Among reported individuals, mostly children found through disease; not lifetime risk for a panel-found carrier. All rows pool both sexes; the 46,XY row counts 46,XY individuals only, whatever their phenotypic sex.'
  },
  riskDetails: {
    notes: [
      'Fewer than 500 individuals are reported, so figures overstate risk for an incidentally found adult. Penetrance is about 90% by the end of puberty; some heterozygous parents have no features.'
    ],
    sections: [
      {
        title: 'Kidney disease',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: congenital nephrotic syndrome in about 15%. Kidney failure: about half of DNA-binding missense carriers by age 2.5 years; about 10 years for other exon 8–9 missense; usually adolescence for intron 9 donor splice variants. Wilms survivors: end-stage kidney disease 74% within 20 years of unilateral Wilms tumor in Denys-Drash syndrome, against 0.6% without a syndrome or genitourinary anomaly; late, often from adolescence, with genitourinary anomalies.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: congenital nephrotic syndrome in about 15%. Kidney failure: about half of DNA-binding missense carriers by age 2.5 years; about 10 years for other exon 8–9 missense; usually adolescence for intron 9 donor splice variants. Wilms survivors: end-stage kidney disease 74% within 20 years of unilateral Wilms tumor in Denys-Drash syndrome, against 0.6% without a syndrome or genitourinary anomaly; late, often from adolescence, with genitourinary anomalies.'
          }
        ],
        sources: [ 'wt1Gr', 'wt1Breslow' ]
      },
      {
        title: 'Wilms tumor',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: median diagnosis 1.3–1.6 years (range 0–4.5 years), against about 3 years without a WT1 variant. About one tumor per 9 years at risk with an exonic variant. Bilateral in more than 50% with truncating variants and under 15% otherwise (OR 18.4). Intron 9 splice variants: 3% or less. Truncating variants: Wilms tumor in 78% of a small subgroup, in a cohort of 61 patients ascertained through steroid-resistant nephrotic syndrome (38% across all variant types). Penetrance uncertain because of prophylactic nephrectomy.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: median diagnosis 1.3–1.6 years (range 0–4.5 years), against about 3 years without a WT1 variant. About one tumor per 9 years at risk with an exonic variant. Bilateral in more than 50% with truncating variants and under 15% otherwise (OR 18.4). Intron 9 splice variants: 3% or less. Truncating variants: Wilms tumor in 78% of a small subgroup, in a cohort of 61 patients ascertained through steroid-resistant nephrotic syndrome (38% across all variant types). Penetrance uncertain because of prophylactic nephrectomy.'
          }
        ],
        sources: [ 'wt1Gr', 'wt1Lipska' ]
      },
      {
        title: '46,XY disorder of sex development',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: complete gonadal dysgenesis in 18–33%, possibly with a female phenotype. 46,XX: two with complete gonadal dysgenesis and seven with testicular or ovotesticular development reported.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: complete gonadal dysgenesis in 18–33%, possibly with a female phenotype. 46,XX: two with complete gonadal dysgenesis and seven with testicular or ovotesticular development reported.'
          }
        ],
        sources: [ 'wt1Gr' ]
      },
      {
        title: 'Early gonadal insufficiency',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 67% by age 12.6 years and 83% by 16.2 years; most adults, of variable severity. Spontaneous puberty in about 94% of 46,XX and 60% of 46,XY individuals.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 67% by age 12.6 years and 83% by 16.2 years; most adults, of variable severity. Spontaneous puberty in about 94% of 46,XX and 60% of 46,XY individuals.'
          }
        ],
        sources: [ 'wt1Gr' ]
      },
      {
        title: 'Gonadoblastoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: about one gonadal tumor per 30 years at risk with 46,XY disorder of testicular development, highest with intron 9 splice variants and 46,XY complete gonadal dysgenesis. Reported only with a disorder of testicular development.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: about one gonadal tumor per 30 years at risk with 46,XY disorder of testicular development, highest with intron 9 splice variants and 46,XY complete gonadal dysgenesis. Reported only with a disorder of testicular development.'
          }
        ],
        sources: [ 'wt1Gr' ]
      },
      {
        title: 'Kidney and urinary tract malformations',
        rows: [ { label: 'Women', text: 'Sexes pooled: 10–11%.' }, { label: 'Men', text: 'Sexes pooled: 10–11%.' } ],
        sources: [ 'wt1Gr' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Monitor kidneys and blood pressure here; refer kidney, gonadal, and reproductive decisions.',
      summary: 'Most adults are childhood survivors or parents of an affected child.',
      steps: [
        {
          title: 'Establish the phenotype and variant',
          decision: 'Present features and variant class set adult management.',
          actions: [
            [
              'First visit',
              'Record past Wilms tumor and treatment, kidney disease, dialysis or transplant, gonadal history, and puberty. Ask genetics to place the variant: exon 8–9 DNA-binding missense causes early kidney failure; intron 9 donor splice variants cause slower kidney disease and the highest gonadoblastoma risk; truncating or loss-of-function variants mainly confer Wilms tumor risk (ClinGen Wilms tumor type 1), with later and less frequent kidney disease.',
              [ 'wt1Gr', 'wt1ClinGen', 'wt1Lipska' ]
            ],
            [
              'Karyotype not known',
              'Order a karyotype, especially with primary amenorrhea, absent puberty, or infertility; a 46,XY result with retained gonads needs referral for gonadectomy.',
              [ 'wt1Gr' ]
            ],
            [
              'No features (for example a parent found by family testing)',
              'Check urine protein and kidney function to exclude glomerulopathy, then monitor as below.',
              [ 'wt1Gr' ]
            ],
            [
              '11p13 deletion including PAX6',
              'WAGR syndrome, managed separately; refer to genetics.',
              [ 'wt1Gr' ]
            ]
          ]
        },
        {
          title: 'Monitor kidney and gonadal function for life',
          decision: 'No adult guideline; yearly proteinuria follows the pediatric schedule after age 10 years. Refer at the first abnormal result.',
          actions: [
            [
              'Every year',
              'Urine protein (protein-to-creatinine or albumin-to-creatinine ratio) and blood pressure.',
              [ 'wt1Gr' ]
            ],
            [ 'At least every 2 years', 'Serum creatinine with eGFR.', [ 'wt1Gr' ] ],
            [ 'Wilms tumor survivor', 'Continue indefinitely.', [ 'wt1Breslow' ] ],
            [
              'Every year after puberty',
              'Assess gonadal function (menses and libido; LH, FSH, and estradiol), since early gonadal insufficiency affects most adults. Discuss fertility early and refer to reproductive medicine for preservation options.',
              [ 'wt1Gr' ]
            ]
          ]
        },
        {
          title: 'Refer specialist decisions',
          decision: 'Nephrology, endocrinology, and gynecology or urology decide.',
          actions: [
            [
              'Proteinuria, falling eGFR, or hypertension',
              'Refer to nephrology. The nephrotic syndrome is steroid-resistant: avoid immunosuppressants; RAAS inhibition may be considered.',
              [ 'wt1Gr' ]
            ],
            [
              'End-stage kidney disease',
              'Transplant teams consider prophylactic bilateral native nephrectomy. Post-transplant lymphoproliferative disorder occurred in 7–17%.',
              [ 'wt1Gr' ]
            ],
            [
              '46,XY with retained gonads, or gonadal dysgenesis',
              'Refer to endocrinology with urology or gynecology; gonadectomy is advised for gonadoblastoma risk, timing without consensus.',
              [ 'wt1Gr' ]
            ],
            [ 'Low sex hormone symptoms or infertility', 'Refer to endocrinology.', [ 'wt1Gr' ] ],
            [
              'Pregnancy',
              'Refer promptly to a perinatal center with kidney expertise; kidney disease may progress in pregnancy.',
              [ 'wt1Gr' ]
            ]
          ]
        },
        {
          title: 'Plan for children; test relatives',
          decision: 'Wilms tumor surveillance must start at birth.',
          actions: [
            [
              'Planning a pregnancy',
              'Refer to genetics; prenatal and preimplantation testing are available.',
              [ 'wt1Gr' ]
            ],
            [
              'Carrier child',
              'Pediatric cancer-predisposition team: kidney ultrasound every 3 months from birth to the seventh birthday, and urine protein every 6 months to age 10 years, then yearly.',
              [ 'wt1Kalish2024', 'wt1Gr' ]
            ],
            [
              'Other relatives',
              'Clarify the status of at-risk relatives, including those without symptoms.',
              [ 'wt1Gr' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Monitor kidneys and blood pressure here; refer kidney, gonadal, and reproductive decisions.',
      summary: 'Most adults are childhood survivors or parents of an affected child.',
      steps: [
        {
          title: 'Establish the phenotype and variant',
          decision: 'Present features and variant class set adult management.',
          actions: [
            [
              'First visit',
              'Record past Wilms tumor and treatment, kidney disease, dialysis or transplant, gonadal history, and puberty. Ask genetics to place the variant: exon 8–9 DNA-binding missense causes early kidney failure; intron 9 donor splice variants cause slower kidney disease and the highest gonadoblastoma risk; truncating or loss-of-function variants mainly confer Wilms tumor risk (ClinGen Wilms tumor type 1), with later and less frequent kidney disease.',
              [ 'wt1Gr', 'wt1ClinGen', 'wt1Lipska' ]
            ],
            [
              'Karyotype not known',
              'Order a karyotype, especially with absent puberty or infertility; a 46,XY result with retained gonads needs referral for gonadectomy.',
              [ 'wt1Gr' ]
            ],
            [
              'No features (for example a parent found by family testing)',
              'Check urine protein and kidney function to exclude glomerulopathy, then monitor as below.',
              [ 'wt1Gr' ]
            ],
            [
              '11p13 deletion including PAX6',
              'WAGR syndrome, managed separately; refer to genetics.',
              [ 'wt1Gr' ]
            ]
          ]
        },
        {
          title: 'Monitor kidney and gonadal function for life',
          decision: 'No adult guideline; yearly proteinuria follows the pediatric schedule after age 10 years. Refer at the first abnormal result.',
          actions: [
            [
              'Every year',
              'Urine protein (protein-to-creatinine or albumin-to-creatinine ratio) and blood pressure.',
              [ 'wt1Gr' ]
            ],
            [ 'At least every 2 years', 'Serum creatinine with eGFR.', [ 'wt1Gr' ] ],
            [ 'Wilms tumor survivor', 'Continue indefinitely.', [ 'wt1Breslow' ] ],
            [
              'Every year after puberty',
              'Assess gonadal function (libido and erectile function; LH, FSH, and testosterone), since early gonadal insufficiency affects most adults. Discuss fertility early and refer to reproductive medicine for preservation options.',
              [ 'wt1Gr' ]
            ]
          ]
        },
        {
          title: 'Refer specialist decisions',
          decision: 'Nephrology, endocrinology, and gynecology or urology decide.',
          actions: [
            [
              'Proteinuria, falling eGFR, or hypertension',
              'Refer to nephrology. The nephrotic syndrome is steroid-resistant: avoid immunosuppressants; RAAS inhibition may be considered.',
              [ 'wt1Gr' ]
            ],
            [
              'End-stage kidney disease',
              'Transplant teams consider prophylactic bilateral native nephrectomy. Post-transplant lymphoproliferative disorder occurred in 7–17%.',
              [ 'wt1Gr' ]
            ],
            [
              '46,XY with retained gonads, or gonadal dysgenesis',
              'Refer to endocrinology with urology or gynecology; gonadectomy is advised for gonadoblastoma risk, timing without consensus.',
              [ 'wt1Gr' ]
            ],
            [ 'Low sex hormone symptoms or infertility', 'Refer to endocrinology.', [ 'wt1Gr' ] ]
          ]
        },
        {
          title: 'Plan for children; test relatives',
          decision: 'Wilms tumor surveillance must start at birth.',
          actions: [
            [
              'Planning a pregnancy with a partner',
              'Refer to genetics; prenatal and preimplantation testing are available.',
              [ 'wt1Gr' ]
            ],
            [
              'Carrier child',
              'Pediatric cancer-predisposition team: kidney ultrasound every 3 months from birth to the seventh birthday, and urine protein every 6 months to age 10 years, then yearly.',
              [ 'wt1Kalish2024', 'wt1Gr' ]
            ],
            [
              'Other relatives',
              'Clarify the status of at-risk relatives, including those without symptoms.',
              [ 'wt1Gr' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Adults have no Wilms tumor screening; ultrasound surveillance ends at age 7 years, and no adult Wilms data exist.',
    sources: [ 'wt1Gr', 'wt1Kalish2024' ]
  },
  otherGuidance: null,
  closingNote: 'For Wilms tumor survivors, coordinate with a long-term follow-up clinic for treatment late effects.',
  details: [
    {
      title: 'Severity',
      text: 'Kidney disease drives long-term health. Survival after Wilms tumor does not differ significantly from Wilms tumor without a known cause.',
      sources: [ 'wt1Gr' ]
    },
    {
      title: 'Kidney disease management',
      text: 'Kidney biopsy is no longer first-tier once the variant is known. Transplant generally requires a weight of about 10 kg and at least a year after Wilms treatment.',
      sources: [ 'wt1Gr' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen curates two entities, both definitive: Denys-Drash syndrome (lumping Frasier and Meacham syndromes and nephrotic syndrome type 4; dominant-negative missense and intron 9 splice variants) and Wilms tumor type 1 (loss-of-function variants). GeneReviews treats Denys-Drash, Frasier, and Meacham syndromes as points on one continuum, no longer separate diagnoses.',
      sources: [ 'wt1ClinGen', 'wt1Gr' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No inherited biallelic WT1 condition is established; loss of the second copy within Wilms tumors is a tumor event. Refer an unexpected biallelic report to clinical genetics; this plan does not apply.',
    sources: [ 'wt1Gr' ]
  },
  notes: [
    'Figures are frequencies among reported individuals, most identified in childhood through disease, not cumulative or remaining risk for an adult found on a panel. A frequency that is not established is not a zero risk.',
    'Monitoring follows GeneReviews Table 5 (May 2025 update), whose schedule is written for children; carrying the yearly proteinuria and 2-yearly kidney function checks into adulthood is our extrapolation, not a published adult guideline. Childhood Wilms surveillance follows the 2024 AACR update (Kalish et al.), read through PMC, which keeps the 2017 interval for WT1 disorder. No adult WT1 guideline from a professional society was found.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'wt1Gr', 'wt1Kalish2024' ],
  sources: {
    wt1Gr: {
      title: 'WT1 disorder',
      label: 'GeneReviews · WT1 disorder',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK556455/',
      type: 'Clinical reference · May 2025 update',
      note: 'Lipska-Ziętkiewicz. Frequencies of glomerulopathy, Wilms tumor, disorders of sex development, gonadoblastoma, and CAKUT; genotype-phenotype; Table 5 surveillance including yearly early gonadal insufficiency surveillance after puberty; avoid immunosuppressants; gonadectomy; transplant and nephrectomy; pregnancy; genetic counseling. Read through the NCBI /sites/ path; frequencies re-checked October 2026.'
    },
    wt1Kalish2024: {
      title: 'Update on surveillance for Wilms tumor and hepatoblastoma in Beckwith-Wiedemann syndrome and other predisposition syndromes',
      label: 'Kalish et al. · Clin Cancer Res 2024 (AACR)',
      url: 'https://doi.org/10.1158/1078-0432.CCR-24-2100',
      type: 'International consensus (AACR Pediatric Cancer Working Group)',
      note: 'Read through PMC (PMC11611621). Updates the 2017 AACR statement. WT1-related disorders: Wilms tumor risk 38–43%; ultrasound every 3 months from recognition through age 7 years; gonadal tumor risk highest with splice variants.'
    },
    wt1ClinGen: {
      title: 'WT1 gene-disease validity curations',
      label: 'ClinGen · WT1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:12796',
      type: 'Curated gene resource',
      note: 'Hereditary Cancer GCEP: Denys-Drash syndrome, definitive (July 27, 2021), lumping Frasier, Meacham, and nephrotic syndrome type 4 with a postulated dominant-negative mechanism (exon 8–9 missense, intron 9 donor splice); Wilms tumor type 1, definitive (July 30, 2020), loss-of-function variants, split for different mechanism and phenotype.'
    },
    wt1Lipska: {
      title: 'Genotype-phenotype associations in WT1 glomerulopathy',
      label: 'Lipska et al. · Kidney Int 2014',
      url: 'https://doi.org/10.1038/ki.2013.519',
      type: 'Case cohort',
      note: 'Abstract read (PMID 24402088). 61 WT1 patients ascertained through steroid-resistant nephrotic syndrome: Wilms tumor 38%, gonadoblastoma 5%, urogenital abnormality or sex reversal 52%; truncating variants Wilms tumor 78% with late-onset nephrotic syndrome; intron 9 (KTS) median kidney failure age 13.6 years.'
    },
    wt1Breslow: {
      title: 'End stage renal disease in patients with Wilms tumor: results from the National Wilms Tumor Study Group and the United States Renal Data System',
      label: 'Breslow et al. · J Urol 2005',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1483840/',
      type: 'Survivor cohort with registry linkage',
      note: 'Abstract read. 5,910 Wilms tumor patients; end-stage kidney disease 20 years after unilateral Wilms tumor: 74% with Denys-Drash syndrome, 36% with WAGR, 7% with male genitourinary anomalies, 0.6% otherwise; late onset in WAGR and genitourinary anomalies.'
    }
  }
};
