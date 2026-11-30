// MUTYH, biallelic (MUTYH-associated polyposis, MAP). Heterozygous carriers are covered in "If one copy is affected".
// No odds ratios are published for biallelic MUTYH; the table shows two absolute-risk horizons instead.
export default {
  symbol: 'MUTYH',
  genotype: 'Biallelic',
  meta: {
    full: 'mutY DNA glycosylase',
    sub: 'MUTYH-associated polyposis',
    tags: 'MAP MUTYH-associated polyposis adenomatous polyposis attenuated colorectal cancer colectomy duodenal adenoma base excision repair autosomal recessive carrier monoallelic heterozygote'
  },
  summary: 'Biallelic MUTYH variants cause MUTYH-associated polyposis: colorectal cancer risk is about 72–75% by age 70 years, sometimes with few or no polyps. Duodenal adenomas are common; other cancer links are weaker and carry no screening schedule.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk70', label: 'Risk by age 70 years (%)' }, { key: 'life', label: 'Lifetime risk (%)' } ],
    rows: [
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk70: '71.7%', life: '70–90%' },
        men: { risk70: '75.4%', life: '70–90%' }
      },
      {
        id: 'duodenal-adenoma',
        name: 'Duodenal adenomas',
        women: { risk70: 'Not established', life: '17–34% (polyposis)' },
        men: { risk70: 'Not established', life: '17–34% (polyposis)' }
      },
      {
        id: 'duodenal',
        name: 'Duodenal or periampullary cancer',
        women: { risk70: 'Not available', life: '1.5–4%' },
        men: { risk70: 'Not available', life: '1.5–4%' }
      },
      {
        id: 'extraintestinal',
        name: 'Any cancer outside the digestive tract',
        women: { risk70: 'Not available', life: '38% (about 2 times the population)' },
        men: { risk70: 'Not available', life: '38% (about 2 times the population)' }
      },
      {
        id: 'gastric',
        name: 'Gastric cancer',
        women: { risk70: 'Not established', life: 'Not established', preliminary: true },
        men: { risk70: 'Not established', life: 'Not established', preliminary: true }
      },
      {
        id: 'ovarian',
        name: 'Ovarian cancer',
        women: { risk70: 'Not established', life: 'Not established', preliminary: true },
        men: null
      },
      {
        id: 'bladder',
        name: 'Bladder cancer',
        women: { risk70: 'Not established', life: 'Not established', preliminary: true },
        men: { risk70: 'Not established', life: 'Not established', preliminary: true }
      },
      {
        id: 'skin',
        name: 'Skin cancer, including sebaceous tumors',
        women: { risk70: 'Not established', life: 'Not established', preliminary: true },
        men: { risk70: 'Not established', life: 'Not established', preliminary: true }
      },
      {
        id: 'endometrial',
        name: 'Endometrial cancer',
        women: { risk70: 'Not established', life: 'Not established', preliminary: true },
        men: null
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk70: 'Not established', life: 'Not established', preliminary: true },
        men: { risk70: 'Not established', life: 'Not established', preliminary: true }
      },
      {
        id: 'thyroid',
        name: 'Thyroid cancer',
        women: { risk70: 'Not established', life: 'Not established', preliminary: true },
        men: { risk70: 'Not established', life: 'Not established', preliminary: true }
      }
    ],
    note: 'Risk by age 70 years is from family-based modeling (colorectal). Lifetime risk is the NCCN estimate to age 80 years (colorectal without colectomy) or registry estimates. All values except colorectal risk by age 70 years pool both sexes. Evidence gives duodenal adenoma prevalence at first endoscopy by sex. † Preliminary or disputed.'
  },
  riskDetails: {
    notes: [
      'Extracolonic estimates come mostly from one registry of 276 carriers; EHTG/ESCP calls the evidence weak and mostly controversial.'
    ],
    sections: [
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: '71.7% by age 70 years (95% CI 44.5–92.1%) against 2.1% in the population; HR 129 (95% CI 43.7–380). By-age-70 figures model an estimated 56 carriers among relatives of colorectal cancer cases, irrespective of family history. Sexes pooled: lifetime 70–90% without colectomy against 4.1% (NCCN). EHTG/ESCP: about 50.5% lifetime (43–63% by age 60 years) in clinic series largely under surveillance; 80–90% without surveillance. Mean age at diagnosis about 48 years, earliest 22 years. 77.4% have fewer than 100 adenomas; 13.9% in one series had cancer with no adenomas. Proximal 52%, rectal 26%. Metachronous cancer in 10 of 35 after segmental resection against 2 of 47 after total colectomy.'
          },
          {
            label: 'Men',
            text: '75.4% by age 70 years (95% CI 41.2–96.6%) against 2.9%; HR 108 (95% CI 25.9–454). Sex difference not significant. By-age-70 figures model an estimated 56 carriers among relatives of colorectal cancer cases, irrespective of family history. Sexes pooled: lifetime 70–90% without colectomy against 4.1% (NCCN). EHTG/ESCP: about 50.5% lifetime (43–63% by age 60 years) in clinic series largely under surveillance; 80–90% without surveillance. Mean age at diagnosis about 48 years, earliest 22 years. 77.4% have fewer than 100 adenomas; 13.9% in one series had cancer with no adenomas. Proximal 52%, rectal 26%. Metachronous cancer in 10 of 35 after segmental resection against 2 of 47 after total colectomy.'
          }
        ],
        sources: [ 'mutyhWin', 'mutyhForceRisk', 'mutyhEhtg', 'mutyhGeneReviews' ]
      },
      {
        title: 'Duodenal adenomas',
        rows: [
          {
            label: 'Women',
            text: 'At first endoscopy: 13.2% of women. Sexes pooled: any adenoma at endoscopy in one clinic series: prevalence 18.2% (8 of 44) by age 40 years and 38.5% (15 of 39) among people endoscoped by age 70 years; counts any adenoma, so higher than and not comparable with the NCCN polyposis range. Lifetime 17–34% (NCCN; duodenal polyposis); EHTG/ESCP 20–35% against 65–90% in FAP. 37.8% progressed in Spigelman stage during follow-up.'
          },
          {
            label: 'Men',
            text: 'At first endoscopy: 15.7% of men. Sexes pooled: any adenoma at endoscopy in one clinic series: prevalence 18.2% (8 of 44) by age 40 years and 38.5% (15 of 39) among people endoscoped by age 70 years; counts any adenoma, so higher than and not comparable with the NCCN polyposis range. Lifetime 17–34% (NCCN; duodenal polyposis); EHTG/ESCP 20–35% against 65–90% in FAP. 37.8% progressed in Spigelman stage during follow-up.'
          }
        ],
        sources: [ 'mutyhEhtg', 'mutyhForceRisk', 'mutyhVogt' ]
      },
      {
        title: 'Duodenal or periampullary cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Lifetime 4%, SIR 129 (95% CI 16–466). EHTG/ESCP calls 4% unreliable and estimates 1.5% (range 1–2.17%) from 8 cases; mean age 66.2 years, youngest 47 years. Cancers arose without advanced polyposis; 3 of 4 in one study within 12 months of a previous endoscopy.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Lifetime 4%, SIR 129 (95% CI 16–466). EHTG/ESCP calls 4% unreliable and estimates 1.5% (range 1–2.17%) from 8 cases; mean age 66.2 years, youngest 47 years. Cancers arose without advanced polyposis; 3 of 4 in one study within 12 months of a previous endoscopy.'
          }
        ],
        sources: [ 'mutyhForceRisk', 'mutyhVogt', 'mutyhEhtg' ]
      },
      {
        title: 'Any cancer outside the digestive tract',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Lifetime 38%; SIR 1.9 (95% CI 1.4–2.5). 35 of 276 carriers (13%) had at least one; median onset 51–61 years for the main types.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Lifetime 38%; SIR 1.9 (95% CI 1.4–2.5). 35 of 276 carriers (13%) had at least one; median onset 51–61 years for the main types.'
          }
        ],
        sources: [ 'mutyhVogt', 'mutyhEhtg' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 3 cancers among 150 carriers with upper endoscopy; SIR 4.2 (95% CI 0.9–12), not significant. Gastric lesions in 11%, mostly fundic gland polyps.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 3 cancers among 150 carriers with upper endoscopy; SIR 4.2 (95% CI 0.9–12), not significant. Gastric lesions in 11%, mostly fundic gland polyps.'
          }
        ],
        sources: [ 'mutyhEhtg', 'mutyhForceRisk' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [ { label: 'Women', text: 'SIR 5.7. ClinGen: Disputed (December 20, 2023).' } ],
        sources: [ 'mutyhVogt', 'mutyhClingen', 'mutyhGeneReviews' ]
      },
      {
        title: 'Bladder cancer',
        rows: [
          { label: 'Women', text: 'Sexes pooled: SIR 7.2. Not curated by ClinGen.' },
          { label: 'Men', text: 'Sexes pooled: SIR 7.2. Not curated by ClinGen.' }
        ],
        sources: [ 'mutyhVogt', 'mutyhGeneReviews', 'mutyhEhtg' ]
      },
      {
        title: 'Skin cancer, including sebaceous tumors',
        rows: [
          { label: 'Women', text: 'Sexes pooled: SIR 2.8; sebaceous gland tumors in 5 carriers.' },
          { label: 'Men', text: 'Sexes pooled: SIR 2.8; sebaceous gland tumors in 5 carriers.' }
        ],
        sources: [ 'mutyhVogt', 'mutyhGeneReviews' ]
      },
      {
        title: 'Endometrial cancer',
        rows: [ { label: 'Women', text: 'Some evidence of increased risk, not conclusive. No estimate.' } ],
        sources: [ 'mutyhGeneReviews', 'mutyhEhtg' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          { label: 'Women', text: 'Non-significant trend. ClinGen: Disputed (December 21, 2023).' },
          { label: 'Men', text: 'No estimate.' }
        ],
        sources: [ 'mutyhVogt', 'mutyhClingen', 'mutyhForceManagement' ]
      },
      {
        title: 'Thyroid cancer',
        rows: [
          { label: 'Women', text: 'Thyroid nodules reported; possible, unproven risk. No estimate.' },
          { label: 'Men', text: 'Thyroid nodules reported; possible, unproven risk. No estimate.' }
        ],
        sources: [ 'mutyhGeneReviews', 'mutyhForceRisk' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Schedule endoscopies and yearly examination here; refer colectomy to a polyposis center.',
      summary: 'No extracolonic screening is proven.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'One MUTYH variant is far more common than two; this plan is for two.',
          actions: [
            [
              'One variant',
              'Screen as for non-carriers by age and family history (see If one copy is affected).',
              [ 'mutyhForceManagement', 'mutyhThompson' ]
            ],
            [
              'Two variants',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing, unless already established. If they are on the same copy, use the single-copy guidance. Then follow this plan.',
              [ 'mutyhGeneReviews', 'mutyhEhtg' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Already past the start age: arrange colonoscopy now.',
          actions: [
            [
              'Age 25–30 years, or earlier by family history',
              'High-quality colonoscopy with polypectomy every 1–2 years. EHTG/ESCP starts at age 18 years, exceptionally earlier.',
              [ 'mutyhForceManagement', 'mutyhGeneReviews', 'mutyhEhtg' ]
            ],
            [
              'Polyps present, surgery not chosen',
              'Favor yearly colonoscopy; cancer develops within 5 years in 5–9% under surveillance.',
              [ 'mutyhEhtg' ]
            ],
            [
              'Few or no polyps',
              'Keep the schedule; cancer can occur with fewer than 10 adenomas or none.',
              [ 'mutyhEhtg', 'mutyhForceRisk' ]
            ]
          ]
        },
        {
          title: 'Hold a yearly examination',
          decision: 'Reconcile the schedule, symptoms, and population screening.',
          actions: [
            [
              'Age 25–30 years onward',
              'Yearly physical examination. Optional: yearly thyroid ultrasound and skin examination (GeneReviews); EHTG/ESCP recommends no extraintestinal surveillance.',
              [ 'mutyhForceManagement', 'mutyhGeneReviews', 'mutyhEhtg' ]
            ],
            [
              'Breast, cervical, and lung screening',
              'Population guidelines adjusted for family history. No added ovarian, bladder, or breast screening for MUTYH.',
              [ 'mutyhForceManagement', 'mutyhEhtg', 'mutyhGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for the surgery decision',
          decision: 'Endoscopic control is preferred while feasible.',
          actions: [
            [
              'Polyps no longer controllable endoscopically, or colorectal cancer',
              'Refer for colectomy with ileorectal anastomosis first; proctocolectomy with a pouch if dense rectal polyposis cannot be managed endoscopically.',
              [ 'mutyhEhtg', 'mutyhForceManagement', 'mutyhGeneReviews' ]
            ],
            [
              'Colorectal cancer',
              'Total colectomy generally preferred to segmental resection.',
              [ 'mutyhEhtg' ]
            ],
            [ 'No polyps or cancer', 'No prophylactic colectomy.', [ 'mutyhEhtg' ] ],
            [
              'After colectomy',
              'Endoscopy of the remaining rectum at least yearly (NCCN); EHTG/ESCP allows every 1–2 years, individualized. Pouch surveillance continues after proctocolectomy.',
              [ 'mutyhForceManagement', 'mutyhEhtg' ]
            ]
          ]
        },
        {
          title: 'Refer for upper endoscopy',
          decision: 'Gastroenterology sets the interval.',
          actions: [
            [
              'Age 30–35 years',
              'Baseline upper endoscopy with full view of the ampulla, typically with a side-viewing scope. EHTG/ESCP starts at age 35 years.',
              [ 'mutyhForceManagement', 'mutyhGeneReviews', 'mutyhEhtg' ]
            ],
            [
              'After the baseline',
              'GeneReviews: every 3 months to 4 years by findings; EHTG/ESCP: at most every 3 years, removing duodenal polyps regardless of size. Spigelman stage does not reliably predict duodenal cancer in MAP.',
              [ 'mutyhGeneReviews', 'mutyhEhtg' ]
            ]
          ]
        },
        {
          title: 'Test relatives, plan for children',
          decision: 'Siblings carry the main risk.',
          actions: [
            [
              'Siblings',
              'Test for both familial variants: 25% chance of two copies, 50% one, 25% neither.',
              [ 'mutyhGeneReviews', 'mutyhEhtg' ]
            ],
            [
              'Children or reproductive partner',
              'Every child inherits one variant. Offer the partner full MUTYH testing. If the partner is untested, the chance of a biallelic child is about 1% in many populations; consider testing children.',
              [ 'mutyhEhtg', 'mutyhGeneReviews' ]
            ],
            [
              'Relatives with one copy',
              'See “If one copy is affected”.',
              [ 'mutyhForceManagement', 'mutyhWin' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Schedule endoscopies and yearly examination here; refer colectomy to a polyposis center.',
      summary: 'No extracolonic screening is proven.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'One MUTYH variant is far more common than two; this plan is for two.',
          actions: [
            [
              'One variant',
              'Screen as for non-carriers by age and family history (see If one copy is affected).',
              [ 'mutyhForceManagement', 'mutyhThompson' ]
            ],
            [
              'Two variants',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing, unless already established. If they are on the same copy, use the single-copy guidance. Then follow this plan.',
              [ 'mutyhGeneReviews', 'mutyhEhtg' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Already past the start age: arrange colonoscopy now.',
          actions: [
            [
              'Age 25–30 years, or earlier by family history',
              'High-quality colonoscopy with polypectomy every 1–2 years. EHTG/ESCP starts at age 18 years, exceptionally earlier.',
              [ 'mutyhForceManagement', 'mutyhGeneReviews', 'mutyhEhtg' ]
            ],
            [
              'Polyps present, surgery not chosen',
              'Favor yearly colonoscopy; cancer develops within 5 years in 5–9% under surveillance.',
              [ 'mutyhEhtg' ]
            ],
            [
              'Few or no polyps',
              'Keep the schedule; cancer can occur with fewer than 10 adenomas or none.',
              [ 'mutyhEhtg', 'mutyhForceRisk' ]
            ]
          ]
        },
        {
          title: 'Hold a yearly examination',
          decision: 'Reconcile the schedule, symptoms, and population screening.',
          actions: [
            [
              'Age 25–30 years onward',
              'Yearly physical examination. Optional: yearly thyroid ultrasound and skin examination (GeneReviews); EHTG/ESCP recommends no extraintestinal surveillance.',
              [ 'mutyhForceManagement', 'mutyhGeneReviews', 'mutyhEhtg' ]
            ],
            [
              'Lung and prostate screening',
              'Population guidelines adjusted for family history. No added bladder or breast screening for MUTYH.',
              [ 'mutyhForceManagement', 'mutyhEhtg', 'mutyhGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for the surgery decision',
          decision: 'Endoscopic control is preferred while feasible.',
          actions: [
            [
              'Polyps no longer controllable endoscopically, or colorectal cancer',
              'Refer for colectomy with ileorectal anastomosis first; proctocolectomy with a pouch if dense rectal polyposis cannot be managed endoscopically.',
              [ 'mutyhEhtg', 'mutyhForceManagement', 'mutyhGeneReviews' ]
            ],
            [
              'Colorectal cancer',
              'Total colectomy generally preferred to segmental resection.',
              [ 'mutyhEhtg' ]
            ],
            [ 'No polyps or cancer', 'No prophylactic colectomy.', [ 'mutyhEhtg' ] ],
            [
              'After colectomy',
              'Endoscopy of the remaining rectum at least yearly (NCCN); EHTG/ESCP allows every 1–2 years, individualized. Pouch surveillance continues after proctocolectomy.',
              [ 'mutyhForceManagement', 'mutyhEhtg' ]
            ]
          ]
        },
        {
          title: 'Refer for upper endoscopy',
          decision: 'Gastroenterology sets the interval.',
          actions: [
            [
              'Age 30–35 years',
              'Baseline upper endoscopy with full view of the ampulla, typically with a side-viewing scope. EHTG/ESCP starts at age 35 years.',
              [ 'mutyhForceManagement', 'mutyhGeneReviews', 'mutyhEhtg' ]
            ],
            [
              'After the baseline',
              'GeneReviews: every 3 months to 4 years by findings; EHTG/ESCP: at most every 3 years, removing duodenal polyps regardless of size. Spigelman stage does not reliably predict duodenal cancer in MAP.',
              [ 'mutyhGeneReviews', 'mutyhEhtg' ]
            ]
          ]
        },
        {
          title: 'Test relatives, plan for children',
          decision: 'Siblings carry the main risk.',
          actions: [
            [
              'Siblings',
              'Test for both familial variants: 25% chance of two copies, 50% one, 25% neither.',
              [ 'mutyhGeneReviews', 'mutyhEhtg' ]
            ],
            [
              'Children or reproductive partner',
              'Every child inherits one variant. Offer the partner full MUTYH testing. If the partner is untested, the chance of a biallelic child is about 1% in many populations; consider testing children.',
              [ 'mutyhEhtg', 'mutyhGeneReviews' ]
            ],
            [
              'Relatives with one copy',
              'See “If one copy is affected”.',
              [ 'mutyhForceManagement', 'mutyhWin' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Ovarian, bladder, skin, endometrial, breast, thyroid, and gastric cancers: no MUTYH-specific screening; population screening adjusted for family history.',
    sources: [ 'mutyhEhtg', 'mutyhForceManagement' ]
  },
  otherGuidance: null,
  closingNote: 'After colorectal cancer, surveillance of the remaining rectum and duodenum continues.',
  details: [
    {
      title: 'Severity',
      text: 'About half of patients present with colorectal cancer. Survival after colorectal cancer is better in MAP than in matched patients without MAP. Cancers occurred within 5 years under surveillance in 11% after a first cancer.',
      sources: [ 'mutyhEhtg', 'cancerPrognosis' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for familial adenomatous polyposis 2 (recessive, June 20, 2022). Biallelic MUTYH explains about 7% of adenomatous polyposis and 0.7% of colorectal cancers.',
      sources: [ 'mutyhClingen', 'mutyhEhtg' ]
    },
    {
      title: 'Polyp types',
      text: 'Serrated, hyperplastic, sessile serrated, and mixed polyps also occur; a serrated-predominant colon does not exclude MAP.',
      sources: [ 'mutyhGeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'Does not cause polyposis; carried by about 1–2% of people. Family-based study of 2,332 carriers: colorectal risk by age 70 years 7.2% in men (95% CI 4.6–11.3%) and 5.6% in women (95% CI 3.6–8.8%), about 2.5 times the population; 12.5% and 10% with a first-degree relative diagnosed by age 50 years. Panel case-control study: no significant association with colorectal (OR 1.2, 95% CI 0.99–1.5), breast (OR 1.1, 95% CI 0.96–1.3), or endometrial cancer (OR 0.98, 95% CI 0.70–1.3); ClinGen: colorectal Disputed, breast Refuted. Screen as for non-carriers by age and family history, more intensively only for a first-degree relative with colorectal cancer. Offer the partner testing when planning children.',
    sources: [ 'mutyhWin', 'mutyhThompson', 'mutyhClingen', 'mutyhForceManagement', 'mutyhGeneReviews', 'mutyhPatel' ]
  },
  notes: [
    'Colorectal risk by age 70 years is from Win et al. (2014), modeled on relatives of colorectal cancer cases; lifetime 70–90% is NCCN via FORCE (MUTYH pages updated July 21 and 24, 2026, citing NCCN Genetic/Familial High-Risk Assessment: Colorectal, Endometrial, Esophageal, and Gastric, Version 1.2026). The primary NCCN document was not accessed, and FORCE did not state a colonoscopy interval; the 1–2 year interval is from GeneReviews and EHTG/ESCP.',
    'GeneReviews (Nielsen et al., revised May 27, 2021) was read only as its Europe PMC summary because NCBI Bookshelf showed a bot check. Vogt et al. (2009) was read as an abstract, with additional figures from EHTG/ESCP. EHTG/ESCP 2024 was read in full through Europe PMC.',
    'International guidance differs. EHTG/ESCP starts colonoscopy at age 18 years rather than 25–30 years, starts upper endoscopy at age 35 years with a maximum 3-year interval, rejects Spigelman-based intervals for MAP, and recommends no extraintestinal surveillance, whereas GeneReviews suggests considering thyroid and skin examinations.',
    'Figures are cumulative, not remaining risk at the patient’s current age. Prior colectomy, polyp burden, and family history change management. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'mutyhWin', 'mutyhForceRisk', 'mutyhForceManagement', 'mutyhGeneReviews', 'mutyhVogt', 'mutyhEhtg' ],
  sources: {
    mutyhGeneReviews: {
      title: 'MUTYH Polyposis',
      label: 'GeneReviews · Nielsen et al. 2021',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK107219/',
      type: 'Clinical reference',
      note: 'Revised May 27, 2021. Read as the Europe PMC summary (PMID 23035301): colonoscopy every 1–2 years from age 25–30 years; upper endoscopy with side-viewing duodenoscopy every 3 months to 4 years from age 30–35 years; consider yearly physical examination, thyroid ultrasound, and skin examination; heterozygotes screened by family history; serrated and mixed polyps occur.'
    },
    mutyhEhtg: {
      title: 'Updated European guidelines for clinical management of familial adenomatous polyposis (FAP), MUTYH-associated polyposis (MAP), gastric adenocarcinoma, proximal polyposis of the stomach (GAPPS) and other rare adenomatous polyposis syndromes: a joint EHTG-ESCP revision',
      label: 'Zaffaroni et al. · Br J Surg 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11081080/',
      type: 'European professional guideline',
      note: 'Br J Surg 2024;111:znae070. MAP statements LGM.1–6 (colonoscopy from age 18 years every 1–2 years, colectomy with ileorectal anastomosis first, no prophylactic surgery without polyps), UGM.1–3 (upper endoscopy from age 35 years, interval no more than 3 years, polypectomy regardless of size), EIM.1 (no extraintestinal surveillance); duodenal and gastric data; family testing. Read in full through Europe PMC.'
    },
    mutyhForceRisk: {
      title: 'MUTYH: cancer risks',
      label: 'FORCE · MUTYH cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/mutyh/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Version 1.2026; updated July 21, 2026. MAP lifetime risks to age 80 years: colorectal cancer without colectomy 70–90% (population 4.1%), duodenal polyposis 17–34%, duodenal or periampullary cancer 4%, fundic gland polyps 11%; other cancers possible but unproven; heterozygote risk not established.'
    },
    mutyhForceManagement: {
      title: 'MUTYH: options for managing cancer risk',
      label: 'FORCE · MUTYH risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/mutyh/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Version 1.2026; updated July 24, 2026. MAP: yearly physical examination and colonoscopy from age 25–30 years, baseline upper endoscopy at age 30–35 years, colectomy with ileorectal anastomosis for cancer or high polyp burden with yearly endoscopy of the remaining bowel, population screening for other cancers. One copy: screening as for non-carriers.'
    },
    mutyhWin: {
      title: 'Risk of colorectal cancer for carriers of mutations in MUTYH, with and without a family history of cancer',
      label: 'Win et al. · Gastroenterology 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3992182/',
      type: 'Family-based cohort analysis',
      note: '9,504 relatives of 264 colorectal cancer cases with a MUTYH variant. Biallelic risk by age 70 years 75.4% (men) and 71.7% (women); monoallelic 7.2% and 5.6%, or 12.5% and 10% with a first-degree relative diagnosed by age 50 years; hazard ratios versus the population.'
    },
    mutyhVogt: {
      title: 'Expanded extracolonic tumor spectrum in MUTYH-associated polyposis',
      label: 'Vogt et al. · Gastroenterology 2009',
      url: 'https://doi.org/10.1053/j.gastro.2009.08.052',
      type: 'Registry cohort study',
      note: 'Abstract read. 276 biallelic carriers from 181 families: duodenal polyposis 17%, duodenal cancer SIR 129 and lifetime risk 4%, extraintestinal cancer SIR 1.9 and lifetime risk 38%; ovarian, bladder, and skin cancer SIRs 5.7, 7.2, and 2.8; sebaceous tumors in 5; no desmoids.'
    },
    mutyhThompson: {
      title: 'Monoallelic MUTYH pathogenic variants ascertained via multi-gene hereditary cancer panels are not associated with colorectal, endometrial, or breast cancer',
      label: 'Thompson et al. · Fam Cancer 2022',
      url: 'https://doi.org/10.1007/s10689-021-00285-7',
      type: 'Case-control study',
      note: 'Abstract read. European-ancestry panel-tested cases against gnomAD controls: colorectal OR 1.2 (95% CI 0.99–1.5), breast OR 1.1 (95% CI 0.96–1.3), endometrial OR 0.98 (95% CI 0.70–1.3); carrier frequency 1–2%.'
    },
    mutyhPatel: {
      title: 'Risk of colorectal adenomas and cancer in monoallelic carriers of MUTYH pathogenic variants: a single-centre experience',
      label: 'Patel et al. · Int J Colorectal Dis 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8426294/',
      type: 'Registry cohort study',
      note: 'Abstract read. 125 monoallelic carriers under colonoscopy at St Mark’s: adenomas by age 70 years in 20.8%, all low-grade; no colorectal cancers observed.'
    },
    mutyhClingen: {
      title: 'ClinGen gene-disease validity: MUTYH',
      label: 'ClinGen · MUTYH',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:7527',
      type: 'Expert curation',
      note: 'Hereditary Cancer GCEP: Definitive for familial adenomatous polyposis 2 (autosomal recessive, June 20, 2022); Disputed for colorectal cancer (autosomal dominant, March 24, 2023); Refuted for breast cancer (autosomal dominant) and Disputed (autosomal recessive), December 21, 2023; Disputed for ovarian cancer in both modes, December 20, 2023.'
    }
  }
};
