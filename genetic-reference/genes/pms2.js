// PMS2 (Lynch syndrome), heterozygous. Built to the MLH1 structure.
// Risk measure is cumulative incidence by age 75 years (PLSD 2023 Supplementary Table S6), not age 80.
export default {
  symbol: 'PMS2',
  meta: {
    full: 'PMS1 homolog 2, mismatch repair system component',
    sub: 'Lynch syndrome',
    tags: 'Lynch Colorectal Endometrial Uterine Constitutional mismatch repair deficiency CMMRD'
  },
  genotype: 'Heterozygous',
  summary: 'PMS2 causes the mildest form of Lynch syndrome. Under surveillance, colorectal cancer risk by age 75 years is 32.8% in men and 8.5% in women and endometrial cancer risk is 21.2%; none of either was seen before age 50 years, and other cancers have not been shown to be increased.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 75 (%)' } ],
    rows: [
      { id: 'colorectal', name: 'Colorectal cancer', women: { risk: '8.5%' }, men: { risk: '32.8%' } },
      { id: 'endometrial', name: 'Endometrial cancer', women: { risk: '21.2%' }, men: null },
      { id: 'ovarian', name: 'Ovarian cancer', women: { risk: '2.5%', preliminary: true }, men: null },
      {
        id: 'gastric',
        name: 'Gastric cancer',
        women: { risk: '0%', preliminary: true },
        men: { risk: '2.7%', preliminary: true }
      },
      {
        id: 'small-bowel',
        name: 'Small bowel cancer',
        women: { risk: '2.1%', preliminary: true },
        men: { risk: '3.3%', preliminary: true }
      },
      {
        id: 'kidney-ureter',
        name: 'Kidney and ureter cancer',
        women: { risk: '0%', preliminary: true },
        men: { risk: '5.1%', preliminary: true }
      },
      {
        id: 'bladder',
        name: 'Bladder cancer',
        women: { risk: '0%', preliminary: true },
        men: { risk: '0%', preliminary: true }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: '0%', preliminary: true },
        men: { risk: '0%', preliminary: true }
      },
      {
        id: 'biliary',
        name: 'Biliary tract cancer',
        women: { risk: '0%', preliminary: true },
        men: { risk: '0%', preliminary: true }
      },
      { id: 'prostate', name: 'Prostate cancer', women: null, men: { risk: '3.3%', preliminary: true } },
      {
        id: 'brain',
        name: 'Brain tumor',
        women: { risk: '7.3%', preliminary: true },
        men: { risk: '0%', preliminary: true }
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk: '12.4%', preliminary: true },
        men: { risk: 'Not established', preliminary: true }
      }
    ],
    note: 'Cumulative from age 25 years under colonoscopy surveillance. Few carriers and wide intervals; 0% means none observed. † Increase not demonstrated.'
  },
  riskDetails: {
    notes: [
      'PLSD 2023: 549 PMS2 carriers among 8,500 (310 women, 239 men; 2,848 follow-up years), censored at organ removal. Population comparisons: PLSD risk by age 65 years against worldwide risk to age 64 years.',
      'Most ORs: BioBank Japan, 74,085 cancer patients against 38,297 controls, adjusted, sexes pooled. It and UK Biobank skipped PMS2 exons 10–15 and 11–15 respectively, so may miss carriers.'
    ],
    sections: [
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: '8.5% (95% CI 2.1–31.5%) by age 75 years; none by age 60 years. By age 65 years: colon 3% and rectum 2%, against 0.45% and 0.3%. Median age at diagnosis 66.1 years. UK Biobank: 5.0% by age 70 years (95% CI 2.5–9.9%). OR 3.77 (95% CI 1.68–8.42; 15 carriers among 16,470 cases; sexes pooled), nominally significant only. Lifetime 8.7–20% (NCCN; no age horizon stated). In 284 PMS2 families, mean age at diagnosis 60–63 years; early-onset cases occur. Metachronous risk is negligible or absent.'
          },
          {
            label: 'Men',
            text: '32.8% (95% CI 12.7–68.6%) by age 75 years; 10.5% by age 60 and 70 years, so most risk accrues after age 70 years in this small sample. By age 65 years: colon 9.5% against 0.6%. Median age at diagnosis 71.3 years. UK Biobank: 3.4% by age 70 years (95% CI 1.3–9.0%). OR 3.77 (95% CI 1.68–8.42; 15 carriers among 16,470 cases; sexes pooled), nominally significant only. Lifetime 8.7–20% (NCCN; no age horizon stated). In 284 PMS2 families, mean age at diagnosis 60–63 years; early-onset cases occur. Metachronous risk is negligible or absent.'
          }
        ],
        sources: [ 'pms2Plsd2023', 'pms2GrRisk', 'pms2Ukb', 'pms2Bbj', 'pms2ForceRisk', 'lynch' ]
      },
      {
        title: 'Endometrial cancer',
        rows: [
          {
            label: 'Women',
            text: '21.2% (95% CI 8.5–46.9%) by age 75 years; none by 50 years, 9.9% by 60 years, 12.7% by 70 years. By age 65 years: 13% against 0.6%. Median age at diagnosis 61.2 years. UK Biobank: no excess, 2.6% by age 70 years (95% CI 1.1–6.3%), though 85% of its PMS2 women carried c.137G>T. OR 8.26 (95% CI 1.14–59.56; 2 carriers among 2,286 cases), nominally significant only. Lifetime 13–26% (NCCN).'
          }
        ],
        sources: [ 'pms2Plsd2023', 'pms2GrRisk', 'pms2Ukb', 'pms2Bbj', 'pms2ForceRisk' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: '2.5% (95% CI 0.4–16.3%) by age 75 years, one cancer before age 60 years. By age 65 years: 2.5% against 0.5%. No carriers among 1,715 BioBank Japan cases; US clinical-testing standardized risk ratio 1.48 (95% CI 0.81–2.48), not significant. No PMS2 carrier died of ovarian cancer diagnosed before age 50 years in PLSD. Possibly not increased.'
          }
        ],
        sources: [ 'pms2Plsd2023', 'pms2GrRisk', 'pms2Bbj', 'pms2Ovarian', 'pms2FourLynch', 'pms2ForceRisk' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          {
            label: 'Women',
            text: 'None observed. BioBank Japan OR 2.13 (95% CI 0.83–5.49; 8 carriers among 12,907 cases; sexes pooled), not significant. Possibly not increased.'
          },
          {
            label: 'Men',
            text: '2.7% (95% CI 0.4–17.5%) by age 75 years, one cancer. By age 65 years: 3% against 0.6%. BioBank Japan OR 2.13 (95% CI 0.83–5.49; 8 carriers among 12,907 cases; sexes pooled), not significant. Possibly not increased.'
          }
        ],
        sources: [ 'pms2Plsd2023', 'pms2GrRisk', 'pms2Bbj', 'pms2ForceRisk' ]
      },
      {
        title: 'Small bowel cancer',
        rows: [
          { label: 'Women', text: '2.1% (95% CI 0.3–14.0%) by age 75 years, about one cancer. No OR.' },
          { label: 'Men', text: '3.3% (95% CI 0.5–21.3%) by age 75 years, about one cancer. No OR.' }
        ],
        sources: [ 'pms2Plsd2023' ]
      },
      {
        title: 'Kidney and ureter cancer',
        rows: [
          {
            label: 'Women',
            text: 'None observed. BioBank Japan: no carriers among 56 ureteral cases; renal OR 2.38 (95% CI 0.30–18.78; sexes pooled), not significant.'
          },
          {
            label: 'Men',
            text: '5.1% (95% CI 0.7–30.9%) by age 75 years, one cancer after age 70 years; 0% by 65 years. BioBank Japan: no carriers among 56 ureteral cases; renal OR 2.38 (95% CI 0.30–18.78; sexes pooled), not significant.'
          }
        ],
        sources: [ 'pms2Plsd2023', 'pms2GrRisk', 'pms2Bbj' ]
      },
      {
        title: 'Bladder cancer',
        rows: [
          {
            label: 'Women',
            text: 'PLSD: none observed in women; no carriers among 1,119 BioBank Japan cases (sexes pooled).'
          },
          {
            label: 'Men',
            text: 'PLSD: none observed in men; no carriers among 1,119 BioBank Japan cases (sexes pooled).'
          }
        ],
        sources: [ 'pms2Plsd2023', 'pms2Bbj' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: 'PLSD: none observed in women. OR 0.70 (95% CI 0.12–2.22; 2 carriers among 2,999 US cases against gnomAD; sexes pooled); no carriers among 1,137 BioBank Japan cases (sexes pooled).'
          },
          {
            label: 'Men',
            text: 'PLSD: none observed in men. OR 0.70 (95% CI 0.12–2.22; 2 carriers among 2,999 US cases against gnomAD; sexes pooled); no carriers among 1,137 BioBank Japan cases (sexes pooled).'
          }
        ],
        sources: [ 'pms2Plsd2023', 'pms2PancreasOdds', 'pms2Bbj' ]
      },
      {
        title: 'Biliary tract cancer',
        rows: [
          {
            label: 'Women',
            text: 'PLSD: none observed in women. BioBank Japan OR 3.56 (95% CI 0.45–27.96; 1 carrier among 1,030 cases; sexes pooled), not significant.'
          },
          {
            label: 'Men',
            text: 'PLSD: none observed in men. BioBank Japan OR 3.56 (95% CI 0.45–27.96; 1 carrier among 1,030 cases; sexes pooled), not significant.'
          }
        ],
        sources: [ 'pms2Plsd2023', 'pms2Bbj' ]
      },
      {
        title: 'Prostate cancer',
        rows: [
          {
            label: 'Men',
            text: '3.3% (95% CI 0.5–21.5%) by age 75 years, one cancer. By age 65 years: 3% against 1%. BioBank Japan OR 0.92 (95% CI 0.27–3.13). Population screening applies.'
          }
        ],
        sources: [ 'pms2Plsd2023', 'pms2GrRisk', 'pms2Bbj', 'pms2Force' ]
      },
      {
        title: 'Brain tumor',
        rows: [
          {
            label: 'Women',
            text: '7.3% (95% CI 1.1–41.6%) by age 75 years; one young case, not significantly different from zero.'
          },
          { label: 'Men', text: 'None observed.' }
        ],
        sources: [ 'pms2Plsd2023' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: '12.4% (95% CI 4.0–34.7%) by age 75 years; median age at diagnosis 70.2 years. Not considered part of Lynch syndrome. OR 1.16 (95% CI 0.73–1.85) for protein-truncating variants (BCAC, population-based); BioBank Japan 2.47 (95% CI 0.41–15.02). No excess in UK Biobank.'
          },
          { label: 'Men', text: 'No estimate.' }
        ],
        sources: [ 'pms2Plsd2023', 'pms2BreastOdds', 'pms2Bbj', 'pms2Ukb' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate colonoscopy and aspirin here; refer to gynecology about hysterectomy around 50.',
      summary: 'Other organs follow population screening unless family history points elsewhere.',
      steps: [
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Record the start age, interval, findings, and next due date.',
          actions: [
            [
              'Age 30–35 years, or 2–5 years before the earliest family colorectal cancer if before age 30 years',
              'High-quality colonoscopy with polyp removal every 1–3 years; if past the start age, arrange it now.',
              [ 'pms2GrSurveillance', 'pms2Force' ]
            ],
            [
              'Age over 40 years, or prior colorectal cancer or adenoma',
              'Favor the shorter end of the interval.',
              [ 'pms2Force' ]
            ],
            [
              'Clean examinations, no early-onset colorectal cancer in the family',
              'EHTG/ESCP starts at age 35 years and allows 5-yearly colonoscopy; agree the interval with gastroenterology.',
              [ 'pms2Mallorca' ]
            ],
            [ 'No colorectal neoplasia', 'No prophylactic colectomy.', [ 'lynch', 'pms2Mallorca' ] ]
          ]
        },
        {
          title: 'Discuss aspirin and modifiable risk',
          decision: 'Bleeding risk and preference set the dose.',
          actions: [
            [
              'Adults without contraindication',
              'Discuss daily aspirin for colorectal cancer prevention (NCCN, EHTG/ESCP). CAPP2: 600 mg daily for about 2 years lowered colorectal cancer over 10 years (HR 0.65, 95% CI 0.43–0.97). CaPP3: 100 mg performed similarly to 600 mg with fewer bleeds; non-inferiority not formally shown. EHTG/ESCP: at least 75–100 mg daily. Absolute benefit is smaller at PMS2 risk.',
              [ 'pms2Force', 'pms2Capp2', 'pms2Capp3', 'pms2Mallorca' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, activity, and limited alcohol (mostly observational evidence).',
              [ 'pms2Mallorca', 'lynch' ]
            ],
            [
              'Once, all carriers',
              'Consider a one-time non-invasive H. pylori test (stool antigen or breath test) and treat if positive. Nearly all Lynch guidelines list H. pylori testing: European groups (EHTG, ESGE) without routine endoscopy, NCCN and USMSTF at upper endoscopy. Low cost; benefit unproven and no PMS2-specific evidence.',
              [ 'pms2GastricReview', 'lynch' ]
            ]
          ]
        },
        {
          title: 'Set gynecologic surveillance',
          decision: 'Symptom awareness with prompt biopsy is the floor; routine imaging has not reduced deaths.',
          actions: [
            [
              'At least yearly',
              'Ask about abnormal or postmenopausal bleeding and persistent pelvic or abdominal pain, bloating, early satiety, or urinary urgency; biopsy or evaluate promptly.',
              [ 'pms2GrSurveillance', 'pms2Manchester' ]
            ],
            [
              'Age 30–35 years onward, while surgery is deferred',
              'Endometrial biopsy every 1–2 years is an NCCN option of unproven benefit; the Manchester consensus does not recommend routine invasive surveillance.',
              [ 'pms2Force', 'pms2Plsd2023', 'pms2Manchester' ]
            ],
            [
              'Contraception needed',
              'Oral contraceptives or a progestin IUD may lower endometrial risk (limited evidence).',
              [ 'pms2Force', 'pms2Manchester' ]
            ]
          ]
        },
        {
          title: 'Refer about hysterectomy later',
          decision: 'Evidence for surgery is weaker than for other Lynch genes.',
          actions: [
            [
              'Age 50 years onward, or earlier around childbearing plans',
              'Refer to gynecology to discuss hysterectomy with salpingectomy (NCCN). The Manchester consensus finds the evidence insufficient to strongly recommend it but supports offering it.',
              [ 'pms2Force', 'pms2Manchester', 'pms2Plsd2023', 'pms2Ukb' ]
            ],
            [
              'Ovary removal',
              'No oophorectomy before age 50 years solely for PMS2 (EHTG/PLSD); ovarian risk is not shown to be increased.',
              [ 'pms2FourLynch', 'pms2ForceRisk' ]
            ],
            [
              'Colorectal surgery planned or colonoscopy overdue',
              'Combine procedures when feasible; bring colonoscopy up to date at gynecologic surgery.',
              [ 'pms2Manchester' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'A PMS2 result alone does not justify these.',
          actions: [
            [
              'Gastric or duodenal cancer in the family, or other upper GI risk factors',
              'Refer for upper endoscopy with gastric biopsies for H. pylori; treat H. pylori when found. Otherwise no routine upper endoscopy for PMS2.',
              [ 'pms2GrSurveillance' ]
            ],
            [
              'Pancreatic cancer in a first- or second-degree relative on the same side',
              'Refer to a high-risk pancreatic program to discuss annual MRI/MRCP and/or endoscopic ultrasound from age 50 years, or 10 years before the earliest family diagnosis. NCCN and the CAPS consortium: consider this for Lynch carriers with at least 1 first- or second-degree relative with pancreatic cancer on the same side of the family, ideally in an experienced high-volume center. Otherwise do not screen the pancreas.',
              [ 'pms2GrSurveillance', 'pms2Plsd2023' ]
            ],
            [
              'Relative with bladder, ureter, or kidney cancer',
              'Discuss annual urinalysis from age 30–35 years. PMS2 urinary tract risk is not shown to be increased, and no urinary screening has shown a mortality benefit in Lynch syndrome.',
              [ 'pms2GrSurveillance', 'pms2Mallorca' ]
            ],
            [
              'Iron-deficiency anemia, GI bleeding, or unexplained abdominal pain',
              'Refer for capsule endoscopy and/or small bowel enterography. Do not screen without symptoms.',
              [ 'pms2GrSurveillance' ]
            ],
            [
              'Cancer genetics',
              'Confirm the laboratory separated PMS2 from its pseudogenes. Test first-degree relatives, usually from age 18 years; each child has a 50% chance of inheriting it, and negative relatives follow population screening. PMS2 carriers are common, so ask about a partner’s results before pregnancy: if both carry PMS2 variants, each child has a 25% chance of constitutional mismatch repair deficiency.',
              [ 'lynch', 'pms2Cmmrd', 'pms2Ukb' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate colonoscopy and aspirin here; refer other screening only on family history.',
      summary: 'Other organs, including the prostate, follow population screening.',
      steps: [
        {
          title: 'Keep colonoscopy on schedule',
          decision: 'Record the start age, interval, findings, and next due date.',
          actions: [
            [
              'Age 30–35 years, or 2–5 years before the earliest family colorectal cancer if before age 30 years',
              'High-quality colonoscopy with polyp removal every 1–3 years; if past the start age, arrange it now.',
              [ 'pms2GrSurveillance', 'pms2Force' ]
            ],
            [ 'Any age', 'Favor the shorter end of the interval.', [ 'pms2Force' ] ],
            [
              'Clean examinations, no early-onset colorectal cancer in the family',
              'EHTG/ESCP starts at age 35 years and allows 5-yearly colonoscopy; agree the interval with gastroenterology.',
              [ 'pms2Mallorca' ]
            ],
            [ 'No colorectal neoplasia', 'No prophylactic colectomy.', [ 'lynch', 'pms2Mallorca' ] ]
          ]
        },
        {
          title: 'Discuss aspirin and modifiable risk',
          decision: 'Bleeding risk and preference set the dose.',
          actions: [
            [
              'Adults without contraindication',
              'Discuss daily aspirin for colorectal cancer prevention (NCCN, EHTG/ESCP). CAPP2: 600 mg daily for about 2 years lowered colorectal cancer over 10 years (HR 0.65, 95% CI 0.43–0.97). CaPP3: 100 mg performed similarly to 600 mg with fewer bleeds; non-inferiority not formally shown. EHTG/ESCP: at least 75–100 mg daily. Absolute benefit is smaller at PMS2 risk.',
              [ 'pms2Force', 'pms2Capp2', 'pms2Capp3', 'pms2Mallorca' ]
            ],
            [
              'Every visit',
              'Advise against smoking; support healthy weight, activity, and limited alcohol (mostly observational evidence).',
              [ 'pms2Mallorca', 'lynch' ]
            ],
            [
              'Once, all carriers',
              'Consider a one-time non-invasive H. pylori test (stool antigen or breath test) and treat if positive. Nearly all Lynch guidelines list H. pylori testing: European groups (EHTG, ESGE) without routine endoscopy, NCCN and USMSTF at upper endoscopy. Low cost; benefit unproven and no PMS2-specific evidence.',
              [ 'pms2GastricReview', 'lynch' ]
            ]
          ]
        },
        {
          title: 'Refer on specific triggers',
          decision: 'A PMS2 result alone does not justify these.',
          actions: [
            [
              'Prostate screening',
              'No earlier PSA solely for PMS2; use the population shared decision, earlier if family history warrants.',
              [ 'pms2Force', 'pms2GrSurveillance' ]
            ],
            [
              'Gastric or duodenal cancer in the family, or other upper GI risk factors',
              'Refer for upper endoscopy with gastric biopsies for H. pylori; treat H. pylori when found. Otherwise no routine upper endoscopy for PMS2.',
              [ 'pms2GrSurveillance' ]
            ],
            [
              'Pancreatic cancer in a first- or second-degree relative on the same side',
              'Refer to a high-risk pancreatic program to discuss annual MRI/MRCP and/or endoscopic ultrasound from age 50 years, or 10 years before the earliest family diagnosis. NCCN and the CAPS consortium: consider this for Lynch carriers with at least 1 first- or second-degree relative with pancreatic cancer on the same side of the family, ideally in an experienced high-volume center. Otherwise do not screen the pancreas.',
              [ 'pms2GrSurveillance', 'pms2Plsd2023' ]
            ],
            [
              'Relative with bladder, ureter, or kidney cancer',
              'Discuss annual urinalysis from age 30–35 years. PMS2 urinary tract risk is not shown to be increased, and no urinary screening has shown a mortality benefit in Lynch syndrome.',
              [ 'pms2GrSurveillance', 'pms2Mallorca' ]
            ],
            [
              'Iron-deficiency anemia, GI bleeding, or unexplained abdominal pain',
              'Refer for capsule endoscopy and/or small bowel enterography. Do not screen without symptoms.',
              [ 'pms2GrSurveillance' ]
            ],
            [
              'Cancer genetics',
              'Confirm the laboratory separated PMS2 from its pseudogenes. Test first-degree relatives, usually from age 18 years; each child has a 50% chance of inheriting it, and negative relatives follow population screening. PMS2 carriers are common, so ask about a partner’s results before pregnancy: if both carry PMS2 variants, each child has a 25% chance of constitutional mismatch repair deficiency.',
              [ 'lynch', 'pms2Cmmrd', 'pms2Ukb' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Ovarian, gastric, small bowel, urinary tract, pancreatic, biliary, prostate, brain, and breast cancers have no PMS2-specific screening; use population screening adjusted for family history.',
    sources: [ 'pms2Force', 'pms2GrSurveillance', 'pms2FourLynch' ]
  },
  otherGuidance: null,
  closingNote: 'After colorectal cancer, segmental resection is often reasonable given the low metachronous risk; colonoscopy surveillance continues.',
  details: [
    {
      title: 'Severity',
      text: 'Lowest cancer risk of the Lynch genes; colorectal cancers arise at a median age near the general population (66–71 years). Low colorectal incidence under 50 years may reflect colonoscopy.',
      sources: [ 'lynch', 'pms2FourLynch', 'pms2Plsd2023' ]
    },
    {
      title: 'Association evidence',
      text: 'Estimates depend on ascertainment. PLSD and family studies show raised colorectal and endometrial risk; UK Biobank, with 431 unselected carriers (368 with c.137G>T, p.Ser46Ile), found a smaller colorectal excess and no endometrial excess. c.137G>T may be less penetrant; other variants were too few to tell. That variant makes PMS2 the most common mismatch repair gene in UK Biobank but rare in BioBank Japan.',
      sources: [ 'pms2Ukb', 'pms2Bbj', 'pms2Plsd2023', 'lynch' ]
    },
    {
      title: 'Testing pitfalls',
      text: 'Pseudogenes require methods such as long-range PCR or cDNA analysis. Large rearrangements are 20–50% of pathogenic variants. On this panel, PMS2 has sequencing and deletion/duplication analysis; for exon 7, sequencing covers only the coding sequence plus or minus 10 bp. Test relatives at a laboratory experienced with PMS2.',
      sources: [ 'lynch', 'pms2Invitae' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Metastatic or unresectable mismatch repair-deficient tumors are candidates for immune checkpoint inhibitors.',
      sources: [ 'lynch', 'pms2Mallorca' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Biallelic PMS2 variants cause constitutional mismatch repair deficiency (CMMRD); PMS2 accounts for over 60% of cases. About half develop cancer by age 10 years and 80–90% before 18 years: high-grade brain tumors, hematologic cancers such as T-cell lymphoblastic lymphoma, and Lynch-spectrum cancers. Café-au-lait macules are common. ERN GENTURIS: examination every 6 months, brain MRI every 6 months from age 2 to 20 years, and colonoscopy at least yearly from age 6 years, under a specialist pediatric team. The adult plan does not apply.',
    sources: [ 'pms2Cmmrd', 'lynch' ]
  },
  notes: [
    'Risk figures are PLSD cumulative incidence to age 75 years, the database horizon, not age 80 years. Carriers were followed under colonoscopy surveillance; organ removal ended follow-up for that organ. Figures are cumulative from age 25 years, not remaining risk at the patient’s current age; the PLSD calculator at plsd.eu gives remaining risk by age, sex, and gene.',
    'The screening schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, and Gastric) as summarized in GeneReviews Table 8 (September 2026 update) and by FORCE; the primary NCCN document was not accessed. NCCN, via FORCE, gives PMS2-specific guidance only for colorectal and endometrial cancer and individualizes other organs by family history. GeneReviews lists urinalysis and pancreatic screening for Lynch syndrome generally; this page applies them to PMS2 only with a family history. NCCN lifetime ranges in the details are from FORCE, and their age horizon was not verified.',
    'International guidance differs. EHTG/ESCP (2021) starts colonoscopy at age 35 years and allows 5-yearly colonoscopy for PMS2. The Manchester consensus found the evidence insufficient to strongly recommend risk-reducing gynecologic surgery for PMS2. ESMO and ESGO guidance were not accessed for this page.',
    'PMS2 estimates rest on few carriers and conflict across cohorts; population carriers, especially of c.137G>T, appear to have lower risk than family-clinic carriers. Exact variant, family history, prior cancer, prior surgery, and organs present change management. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'pms2Plsd2023',
    'pms2PlsdTool',
    'pms2GrSurveillance',
    'pms2Force',
    'pms2ForceRisk',
    'pms2Mallorca',
    'pms2Manchester',
    'pms2Ukb'
  ],
  sources: {
    pms2GrRisk: {
      title: 'Lynch syndrome: cancer risks by gene by age 65 years',
      label: 'GeneReviews · Table 3',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1211/table/hnpcc.T.lynch_syndrome_cancer_risks_by_g/?report=objectonly',
      type: 'Clinical reference · September 2026',
      note: 'PMS2 risk by age 65 years from PLSD 2023, set against worldwide general-population risk to age 64 years. Read through the NCBI /sites/ path.'
    },
    pms2GrSurveillance: {
      title: 'Lynch syndrome: recommended surveillance',
      label: 'GeneReviews · Table 8',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1211/table/hnpcc.T.lynch_syndrome_recommended_surve/?report=objectonly',
      type: 'Clinical reference · Table 8',
      note: 'US recommendations summarized from NCCN Version 1.2026; primary NCCN text was not independently accessed. PMS2: colonoscopy every 1–3 years from age 30–35 years; upper GI surveillance individualized by family history and risk factors.'
    },
    pms2Plsd2023: {
      title: 'Mortality by age, gene and gender in carriers of pathogenic mismatch repair gene variants receiving surveillance for early cancer diagnosis and treatment: a report from the Prospective Lynch Syndrome Database',
      label: 'Dominguez-Valentin et al. · EClinicalMedicine 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10166779/',
      type: 'Prospective observational cohort',
      note: 'Supplementary Table S6: PMS2 cumulative incidence by organ, sex, and age to 75 years. Supplementary Table S1: carriers and follow-up. Table 1 footnote: the female brain estimate reflects one young case. Table 3: median age at diagnosis.'
    },
    pms2PlsdTool: {
      title: 'PLSD cancer risk calculator',
      label: 'PLSD · plsd.eu version 5',
      url: 'https://www.plsd.eu/',
      type: 'Online risk tool',
      note: 'Remaining cumulative risk by current age, sex, and gene for carriers under colonoscopy; version 5 corresponds to the 2023 PLSD reports.'
    },
    pms2Ukb: {
      title: 'Estimating cancer risk in carriers of Lynch syndrome variants in UK Biobank',
      label: 'Fummey et al. · J Med Genet 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11420727/',
      type: 'Population-based cohort',
      note: '431 PMS2 carriers among 454,756 participants, 368 with c.137G>T. PMS2 colorectal cancer by age 70 years: 3.4% men, 5.0% women; endometrial 2.6%, not elevated; no breast cancer excess. PMS2 exons 11–15 not analyzed.'
    },
    pms2Bbj: {
      title: 'Pan-cancer prevalence, risk, and clinical and demographic characteristics of Lynch syndrome-associated variants in BioBank Japan',
      label: 'Mizukami et al. · Commun Med 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12700874/',
      type: 'Case-control study',
      note: 'Table 2: PMS2 ORs for eight Lynch-spectrum cancers. Supplementary Table 4 (Supplementary Information PDF, read): renal OR 2.38 (95% CI 0.3–18.78, 1 carrier among 1,404), bladder 0 carriers among 1,119, prostate OR 0.92 (95% CI 0.27–3.13), female breast OR 2.47 (95% CI 0.41–15.02). Logistic regression adjusted for age, sex, and area; 10 PMS2 carriers among 38,297 controls; PMS2 exons 10–15 not sequenced.'
    },
    pms2PancreasOdds: {
      title: 'Association between inherited germline mutations in cancer predisposition genes and risk of pancreatic cancer',
      label: 'Hu et al. · JAMA 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6092184/',
      type: 'Case-control study',
      note: 'PMS2 pancreatic cancer OR 0.70 (95% CI 0.12–2.22), 2 carriers among 2,999 cases against gnomAD reference controls; no association.'
    },
    pms2BreastOdds: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Breast Cancer Association Consortium · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Population-based case-control study',
      note: 'PMS2 protein-truncating variants OR 1.16 (95% CI 0.73–1.85) in population-based studies; no association.'
    },
    pms2Ovarian: {
      title: 'Frequency of mutations in a large series of clinically ascertained ovarian cancer cases tested on multi-gene panels compared to reference controls',
      label: 'Lilyquist et al. · Gynecol Oncol 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5801741/',
      type: 'Clinical testing series',
      note: 'PMS2 standardized risk ratio 1.48 (95% CI 0.81–2.48) against ExAC controls; not an OR; no significant association.'
    },
    pms2Mallorca: {
      title: 'European guidelines from the EHTG and ESCP for Lynch syndrome: an updated third edition of the Mallorca guidelines based on gene and gender',
      label: 'Seppälä et al. · Br J Surg 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10364896/',
      type: 'European professional guideline',
      note: 'PMS2: colonoscopy from age 35 years, 5-yearly surveillance may be considered; segmental resection for a first colon cancer; aspirin at least 75–100 mg daily for all Lynch carriers; no demonstrated benefit from extracolonic surveillance.'
    },
    pms2Manchester: {
      title: 'The Manchester International Consensus Group recommendations for the management of gynecological cancers in Lynch syndrome',
      label: 'Crosbie et al. · Genet Med 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6774998/',
      type: 'International consensus',
      note: 'Evidence insufficient to strongly recommend risk-reducing surgery in PMS2 carriers, though patient representatives asked that it be offered; no routine invasive gynecologic surveillance.'
    },
    pms2Capp2: {
      title: 'Cancer prevention with aspirin in hereditary colorectal cancer (Lynch syndrome), 10-year follow-up and registry-based 20-year data in the CAPP2 study',
      label: 'Burn et al. · Lancet 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7294238/',
      type: 'Randomized controlled trial',
      note: '861 carriers; 600 mg aspirin daily for about 2 years; colorectal cancer HR 0.65 (95% CI 0.43–0.97) by intention to treat.'
    },
    pms2Capp3: {
      title: 'Aspirin for cancer prevention in individuals with Lynch syndrome: first results from the CaPP3 multicentre, randomised, double-blind, non-inferiority trial',
      label: 'Burn et al. · Lancet Gastroenterol Hepatol 2026',
      url: 'https://doi.org/10.1016/S2468-1253(26)00114-7',
      type: 'Randomized dose trial',
      note: 'Abstract read via Europe PMC. 1,866 participants; 100 mg against 600 mg daily, HR 0.97 (95% CI 0.67–1.42) for Lynch cancers by intention to treat; serious bleeding 0 versus 11 participants; formal non-inferiority not concluded.'
    },
    pms2Force: {
      title: 'PMS2: screening and prevention',
      label: 'FORCE · PMS2 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/pms2/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Version 1.2026 (Colorectal, Endometrial, Esophageal, and Gastric) for PMS2: colonoscopy every 1–3 years from age 30–35 years, aspirin discussion, endometrial biopsy discussion from age 30–35 years, hysterectomy with salpingectomy discussion after age 50 years; other cancers by family history and population screening, including prostate. Page updated July 24, 2026.'
    },
    pms2ForceRisk: {
      title: 'PMS2: cancer risks',
      label: 'FORCE · PMS2 cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/pms2/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'NCCN PMS2 risks: colorectal 8.7–20% and endometrial 13–26%, labeled lifetime; risk for other cancers may not be increased. Page updated September 24, 2026.'
    },
    pms2GastricReview: {
      title: 'Managing gastric cancer risk in Lynch syndrome: controversies and recommendations',
      label: 'Boland et al. · Fam Cancer 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8799584/',
      type: 'Review of guidelines',
      note: 'Full text read through Europe PMC. Table 1 (adapted from Kim et al.) lists H. pylori testing in ACG, ASCO, EHTG, ESDO, ESGE, ESMO, NCCN, and USMSTF guidance; the authors note testing is listed in virtually all guidelines but its benefit in Lynch syndrome is unproven.'
    },
    pms2Cmmrd: {
      title: 'ERN GENTURIS guidelines on constitutional mismatch repair deficiency diagnosis, genetic counselling, surveillance, quality of life, and clinical management',
      label: 'Colas et al. · Eur J Hum Genet 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11607302/',
      type: 'European reference network guideline',
      note: 'Biallelic MMR disease: over 60% of CMMRD cases have biallelic PMS2 variants; cancer spectrum, childhood surveillance schedule, and treatment.'
    },
    pms2FourLynch: {
      title: 'Dominantly inherited micro-satellite instable cancer: the four Lynch syndromes. An EHTG, PLSD position statement',
      label: 'Møller et al. · Hered Cancer Clin Pract 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10568908/',
      type: 'Expert position statement',
      note: 'PMS2: slightly increased colorectal and endometrial incidence, rising with age; increased incidence in other organs not demonstrated; no deaths from ovarian cancer diagnosed before age 50 years; oophorectomy before age 50 years solely for prevention considered unwarranted.'
    },
    pms2Invitae: {
      title: 'Invitae Comprehensive Genetic Risk Panel, test 16001',
      label: 'Invitae · Test 16001 catalog',
      url: 'https://www.invitae.com/providers/test-catalog/test-16001',
      type: 'Laboratory test catalog',
      note: `PMS2 assay note, from the catalog page's embedded panel data (captured October 22, 2026; not shown in the page's visible text): "Sequencing analysis for exons 7 includes only cds +/- 10 bp"; sequencing and deletion/duplication analysis offered. The note does not describe methods for the other exons.`
    }
  }
};
