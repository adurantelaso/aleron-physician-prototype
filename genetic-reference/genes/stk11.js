// STK11 (Peutz-Jeghers syndrome), heterozygous. Built to the ATM content standard, modeled on mlh1.js.
// Two absolute-risk columns because the published horizons differ: the Giardiello 2000 meta-analysis
// reports risk by age 64 years for every organ; later cohorts report risk by age 70 years for fewer organs.
export default {
  symbol: 'STK11',
  genotype: 'Heterozygous',
  meta: {
    full: 'serine/threonine kinase 11',
    sub: 'Peutz-Jeghers syndrome',
    tags: 'Peutz-Jeghers PJS LKB1 hamartomatous polyposis intussusception small bowel colorectal gastric pancreatic breast lung cervical adenoma malignum ovarian sex cord SCTAT Sertoli testicular mucocutaneous pigmentation'
  },
  summary: 'Peutz-Jeghers syndrome: hamartomatous polyps that can cause small bowel intussusception, and high risks of breast, gastrointestinal, and pancreatic cancer. Published risks vary widely and are probably overestimated by how families were found.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk64', label: 'Risk by age 64 (%)' }, { key: 'risk70', label: 'Risk by age 70 (%)' } ],
    rows: [
      {
        id: 'all',
        name: 'All cancers',
        women: { risk64: '93%', risk70: '37–85%' },
        men: { risk64: '93%', risk70: '18–85%' }
      },
      {
        id: 'breast',
        name: 'Breast cancer',
        women: { risk64: '54%', risk70: '14.5–45%' },
        men: { risk64: 'Not established', risk70: 'Not established' }
      },
      {
        id: 'gi',
        name: 'Any gastrointestinal cancer',
        women: { risk64: 'Not available', risk70: '51–57%' },
        men: { risk64: 'Not available', risk70: '51–57%' }
      },
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk64: '39%', risk70: '4.7%' },
        men: { risk64: '39%', risk70: '4.7%' }
      },
      {
        id: 'gastric',
        name: 'Gastric cancer',
        women: { risk64: '29%', risk70: 'Not available' },
        men: { risk64: '29%', risk70: 'Not available' }
      },
      {
        id: 'small-bowel',
        name: 'Small bowel cancer',
        women: { risk64: '13%', risk70: '1.7%' },
        men: { risk64: '13%', risk70: '1.7%' }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk64: '36%', risk70: '4.5–26%' },
        men: { risk64: '36%', risk70: '4.5–26%' }
      },
      {
        id: 'lung',
        name: 'Lung cancer',
        women: { risk64: 'Not available', risk70: '7–17%' },
        men: { risk64: 'Not available', risk70: '7–17%' }
      },
      { id: 'ovarian', name: 'Ovarian cancer', women: { risk64: '21%', risk70: '1.4%' }, men: null },
      { id: 'cervical', name: 'Cervical adenocarcinoma', women: { risk64: '10%', risk70: '7.7%' }, men: null },
      { id: 'uterine', name: 'Uterine cancer', women: { risk64: '9%', risk70: 'Not available' }, men: null },
      {
        id: 'testicular',
        name: 'Sertoli cell testicular tumors',
        women: null,
        men: { risk64: 'Not established', risk70: 'Not established' }
      }
    ],
    note: 'By age 64: cumulative from age 15 years, 2000 meta-analysis of 210 patients from clinic families. By age 70: the single colorectal, small bowel, ovarian, and cervical values and the low end of the all-cancer, breast, and pancreatic ranges come from a 2026 French cohort corrected for how families were found (161 patients, 54 families; lung 8.1%); other values are earlier clinic cohorts. Values repeated under each sex pool both sexes. Sertoli cell tumors: 9% lifetime, mostly in boys; see Evidence.'
  },
  riskDetails: {
    notes: [
      'Series are small, mostly retrospective, and clinic-based; the 2026 ascertainment-corrected cohort (161 patients) found much lower overall and organ-specific risks. A population breast cancer OR of 1.60 (95% CI 0.48–5.28), from 6 carrier cases, is too imprecise to use.'
    ],
    sections: [
      {
        title: 'All cancers',
        rows: [
          {
            label: 'Women',
            text: 'By age 70 years: 36.8% (95% CI 28.4–51.1%), ascertainment-corrected (Rémond 2026); relative risk 7.4 (95% CI 4.2–12) at age 40 years. In a Dutch clinic cohort (van Lier 2011), HR against the general population 20.40 (95% CI 13.43–30.99). Sexes pooled: by age 64 years, 93% (relative risk 15.2); by age 70 years, 85% (Hearle; 2%, 5%, 17%, 31%, and 60% at ages 20, 30, 40, 50, and 60 years), similar with or without a detected variant, and 76% (van Lier; 20% by age 40 years).'
          },
          {
            label: 'Men',
            text: 'By age 70 years: 18.1% (95% CI 12.1–33.6%), ascertainment-corrected (Rémond 2026); relative risk 14.4 (95% CI 3.2–30.1) at age 40 years. In the Dutch clinic cohort, HR 4.76 (95% CI 2.82–8.04). Sexes pooled: by age 64 years, 93% (relative risk 15.2); by age 70 years, 85% (Hearle; 2%, 5%, 17%, 31%, and 60% at ages 20, 30, 40, 50, and 60 years), similar with or without a detected variant, and 76% (van Lier; 20% by age 40 years).'
          }
        ],
        sources: [ 'stk11Giardiello', 'stk11Hearle', 'stk11VanLier', 'stk11Predidf', 'stk11Ehtg' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: 'By age 64 years: 54% (relative risk 15.2, 95% CI 7.6–27). By age 70 years: 45% in a clinic cohort (Hearle; 8% by 40 years, 31% by 60 years). Across studies: 5–12.7% by 40 years, 11–24% by 50 years, 24–54% by 60–70 years; mean age at diagnosis 37–45 years. NCCN via FORCE: 32–54% lifetime against 12.5%. Ascertainment-corrected (Rémond 2026): 3.3% by 40 years and 14.5% (95% CI 9.2–21.5%) by 70 years; relative risk 3.7 at 40 years and 1.6 at 70 years; the commonest cancer in women in that cohort.'
          },
          { label: 'Men', text: 'One reported case; no estimate.' }
        ],
        sources: [ 'stk11Giardiello', 'stk11Hearle', 'stk11Ehtg', 'stk11ForceRisk', 'stk11Predidf', 'stk11Bcac' ]
      },
      {
        title: 'Any gastrointestinal cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: By age 70 years: 57% (Hearle; gastroesophageal, small bowel, colorectal, and pancreatic; 33% by 60 years) and 51% (van Lier, including biliary; 12% by 40 years).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: By age 70 years: 57% (Hearle; gastroesophageal, small bowel, colorectal, and pancreatic; 33% by 60 years) and 51% (van Lier, including biliary; 12% by 40 years).'
          }
        ],
        sources: [ 'stk11Hearle', 'stk11VanLier', 'stk11Ehtg' ]
      },
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'By age 64 years: 39% (relative risk 84, 95% CI 47–137); NCCN via FORCE lists 39% against 4.1% in the general population. Ascertainment-corrected (Rémond 2026, sexes pooled): 0.8% by 40 years and 4.7% (95% CI 2.4–12.4%) by 70 years; relative risk 7.2 at 40 years and 1.9 at 70 years.'
          },
          {
            label: 'Men',
            text: 'By age 64 years: 39% (relative risk 84, 95% CI 47–137); NCCN via FORCE lists 39% against 4.1% in the general population. Ascertainment-corrected (Rémond 2026, sexes pooled): 0.8% by 40 years and 4.7% (95% CI 2.4–12.4%) by 70 years; relative risk 7.2 at 40 years and 1.9 at 70 years.'
          }
        ],
        sources: [ 'stk11Giardiello', 'stk11Ehtg', 'stk11ForceRisk', 'stk11Predidf' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: By age 64 years: 29% (relative risk 213, 95% CI 96–368), against 0.8% (NCCN via FORCE); 24% by age 70 years in a 2016 Japanese meta-analysis.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: By age 64 years: 29% (relative risk 213, 95% CI 96–368), against 0.8% (NCCN via FORCE); 24% by age 70 years in a 2016 Japanese meta-analysis.'
          }
        ],
        sources: [ 'stk11Giardiello', 'stk11Ehtg', 'stk11ForceRisk' ]
      },
      {
        title: 'Small bowel cancer',
        rows: [
          {
            label: 'Women',
            text: 'By age 64 years: 13% (relative risk 520, 95% CI 220–1,306), against 0.3% (NCCN via FORCE). Ascertainment-corrected (Rémond 2026, sexes pooled): 0.1% by 50 years and 1.7% (95% CI 0.2–3.4%) by 70 years; relative risk 74.3 at age 30 years, the highest of any site; 9 of 10 cancers were duodenal. Malignant change in an individual polyp is uncommon (2.3–4.5% in adults).'
          },
          {
            label: 'Men',
            text: 'By age 64 years: 13% (relative risk 520, 95% CI 220–1,306), against 0.3% (NCCN via FORCE). Ascertainment-corrected (Rémond 2026, sexes pooled): 0.1% by 50 years and 1.7% (95% CI 0.2–3.4%) by 70 years; relative risk 74.3 at age 30 years, the highest of any site; 9 of 10 cancers were duodenal. Malignant change in an individual polyp is uncommon (2.3–4.5% in adults).'
          }
        ],
        sources: [ 'stk11Giardiello', 'stk11Predidf', 'stk11ForceRisk', 'stk11Ehtg' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: 'By age 64 years: 36% (relative risk 132, 95% CI 44–261). By age 70 years in clinic cohorts: 11% (Hearle) and 26% (95% CI 4–47%; relative risk 76; Korsse), pancreatico-biliary 32%. Ascertainment-corrected (Rémond 2026, sexes pooled): 0.3% by 40 years and 4.5% (95% CI 0.8–10%) by 70 years; relative risk 13.5 at 40 years, 11.8 at 50 years, and 5.5 at 70 years; all cancers found on surveillance arose from IPMN. Lifetime: 11–55% (EHTG); 11–36% (NCCN via FORCE) against 1.5%.'
          },
          {
            label: 'Men',
            text: 'By age 64 years: 36% (relative risk 132, 95% CI 44–261). By age 70 years in clinic cohorts: 11% (Hearle) and 26% (95% CI 4–47%; relative risk 76; Korsse), pancreatico-biliary 32%. Ascertainment-corrected (Rémond 2026, sexes pooled): 0.3% by 40 years and 4.5% (95% CI 0.8–10%) by 70 years; relative risk 13.5 at 40 years, 11.8 at 50 years, and 5.5 at 70 years; all cancers found on surveillance arose from IPMN. Lifetime: 11–55% (EHTG); 11–36% (NCCN via FORCE) against 1.5%.'
          }
        ],
        sources: [ 'stk11Giardiello', 'stk11Hearle', 'stk11Korsse', 'stk11Predidf', 'stk11Ehtg', 'stk11ForceRisk' ]
      },
      {
        title: 'Lung cancer',
        rows: [
          {
            label: 'Women',
            text: 'By age 70 years: 7% (240 carriers) and 17% (a larger overlapping series; 13% by 60 years). Relative risk 17.0 (95% CI 5.4–39). Mostly adenocarcinoma, some in never-smokers. Ascertainment-corrected (Rémond 2026, sexes pooled): 1.3% by 40 years and 8.1% (95% CI 4.6–19.6%) by 70 years; relative risk 29.3 at 40 years and 2.2 at 70 years; 3 of the 4 patients with known smoking status smoked. Smoking mostly unrecorded. NCCN via FORCE: 7–17% lifetime against 6%.'
          },
          {
            label: 'Men',
            text: 'By age 70 years: 7% (240 carriers) and 17% (a larger overlapping series; 13% by 60 years). Relative risk 17.0 (95% CI 5.4–39). Mostly adenocarcinoma, some in never-smokers. Ascertainment-corrected (Rémond 2026, sexes pooled): 1.3% by 40 years and 8.1% (95% CI 4.6–19.6%) by 70 years; relative risk 29.3 at 40 years and 2.2 at 70 years; 3 of the 4 patients with known smoking status smoked. Smoking mostly unrecorded. NCCN via FORCE: 7–17% lifetime against 6%.'
          }
        ],
        sources: [ 'stk11Lung', 'stk11Giardiello', 'stk11Predidf', 'stk11ForceRisk' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [
          {
            label: 'Women',
            text: 'By age 64 years: 21% (relative risk 27, 95% CI 7.3–68), tabulated by ACG 2015 as mostly sex cord tumors with annular tubules (SCTAT). Ascertainment-corrected (Rémond 2026): 0.7% by 40 years and 1.4% (95% CI 0.7–1.9%) by 70 years; relative risk 2.0 at 70 years; rare subtypes, one Sertoli-Leydig; SCTAT found at oophorectomy were benign. Epithelial ovarian risk is not clearly raised (ClinGen: no relationship). Gynecologic cancers combined: 18% by age 70 years (Hearle). NCCN via FORCE: sex cord tumors 20% or higher, most benign.'
          }
        ],
        sources: [ 'stk11Giardiello', 'stk11Acg', 'stk11Predidf', 'stk11Clingen', 'stk11Hearle', 'stk11ForceRisk' ]
      },
      {
        title: 'Cervical adenocarcinoma',
        rows: [
          {
            label: 'Women',
            text: 'By age 64 years: 10%, not significant. Especially minimal deviation adenocarcinoma (adenoma malignum); the most frequently reported gynecologic cancer in PJS, not caused by high-risk HPV. Ascertainment-corrected (Rémond 2026): 3.2% by 40 years and 7.7% (95% CI 2.4–17.9%) by 70 years; relative risk 25.8 at 40 years and 13.8 at 70 years. All 7 women with it in that cohort had gastric-type tumors, relapsed, and died of metastatic disease.'
          }
        ],
        sources: [ 'stk11Giardiello', 'stk11Ehtg', 'stk11Predidf' ]
      },
      {
        title: 'Uterine cancer',
        rows: [
          {
            label: 'Women',
            text: 'By age 64 years: 9% (relative risk 16.0, 95% CI 1.9–56); EHTG judges endometrial risk not clearly raised. NCCN via FORCE: 9–10% lifetime against 3.1%.'
          }
        ],
        sources: [ 'stk11Giardiello', 'stk11Ehtg', 'stk11ForceRisk' ]
      },
      {
        title: 'Sertoli cell testicular tumors',
        rows: [
          {
            label: 'Men',
            text: 'Lifetime: 9% against less than 1% (ACG 2015; NCCN via FORCE), with mean age at diagnosis 6–9 years, so an adult man’s remaining risk is low. Mostly benign large-cell calcifying Sertoli cell tumors in boys, often with gynecomastia or other feminizing changes; ACG 2015 cites malignant change in 10–20%. No significant testicular cancer excess in the 2000 meta-analysis.'
          }
        ],
        sources: [ 'stk11Acg', 'stk11ForceRisk', 'stk11Giardiello', 'stk11Force' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate breast imaging and endoscopy here; refer gynecologic and pancreatic surveillance.',
      summary: 'High-risk breast screening starts at age 30 years.',
      steps: [
        {
          title: 'Coordinate high-risk breast screening',
          decision: 'The most common cancer in women with PJS; refer abnormal results.',
          actions: [
            [
              'Age 25 years, or earlier if a relative had breast cancer younger',
              'Breast awareness. EHTG: breast awareness from age 18 years; clinical breast examination every 6–12 months from 25 years.',
              [ 'stk11Force', 'stk11Ehtg' ]
            ],
            [
              'Age 30 years onward, or earlier for family history',
              'Yearly breast MRI with contrast and mammogram, with clinical breast examination every 6–12 months. EHTG allows MRI from age 25–30 years. Reassess at age 75 years.',
              [ 'stk11Force', 'stk11Ehtg' ]
            ],
            [
              'Asks about surgery or medication',
              'Discuss risk-reducing mastectomy and medication such as tamoxifen; neither has PJS evidence. Mastectomy lowers breast risk about 90% without proven survival benefit; EHTG advises against it routinely and asks for multidisciplinary discussion.',
              [ 'stk11Force', 'stk11Ehtg' ]
            ],
            [
              'Breast symptom or abnormal imaging',
              'Arrange diagnostic breast evaluation.',
              [ 'breastDiagnosis' ]
            ]
          ]
        },
        {
          title: 'Keep endoscopy on schedule',
          decision: 'Record the last studies, findings, and due dates; gastroenterology performs them.',
          actions: [
            [
              'Age 18 years onward, or now if older',
              'Colonoscopy, upper endoscopy, and small bowel imaging (capsule, MR or CT enterography) every 2–3 years, or more often by polyps (NCCN via FORCE; US MSTF 2022: small bowel every 2–3 years for life, colonoscopy and upper endoscopy every 2–3 years with polyps, every 3 years without). ESGE and EHTG: every 1–3 years by phenotype, preferring MRI or capsule.',
              [ 'stk11Force', 'stk11Mstf', 'stk11Ehtg' ]
            ],
            [
              'Small bowel polyp 10 mm or larger (US MSTF 2022; ESGE uses 15–20 mm), or any size causing symptoms',
              'Refer for elective device-assisted enteroscopic removal to prevent intussusception and bleeding.',
              [ 'stk11Mstf', 'stk11Ehtg' ]
            ],
            [
              'Bleeding, anemia, or abdominal symptoms between studies',
              'Bring the relevant study forward.',
              [ 'stk11Ehtg' ]
            ]
          ]
        },
        {
          title: 'Refer for expert gynecologic surveillance',
          decision: 'HPV-based screening can miss PJS cervical tumors.',
          actions: [
            [
              'Age 18–20 years onward',
              'Counsel on gynecologic risks, warning symptoms, contraception, and family planning. NCCN adds a yearly pelvic examination, ultrasound, and Pap test.',
              [ 'stk11Force', 'stk11Ehtg' ]
            ],
            [
              'Age 25 years onward (EHTG)',
              'Yearly speculum examination and cervical cytology, even if HPV-negative; bimanual examination and transvaginal ultrasound for a suspected pelvic mass. Do not use CA-125.',
              [ 'stk11Ehtg' ]
            ],
            [ 'Abnormal uterine bleeding', 'Endometrial biopsy.', [ 'stk11Force' ] ],
            [ 'Childbearing complete', 'Discuss hysterectomy with gynecology.', [ 'stk11Force' ] ]
          ]
        },
        {
          title: 'Refer for expert pancreatic surveillance',
          decision: 'Offered regardless of family history; benefit is unproven, so ideally within a study or registry.',
          actions: [
            [
              'Age 30–40 years by guideline, or 10 years before the earliest pancreatic cancer in the family',
              'Yearly MRI/MRCP and/or endoscopic ultrasound at an experienced center. Start ages: NCCN via FORCE 30–35 years; US MSTF 2022 35 years; CAPS 2019 40 years. The ascertainment-corrected cohort found 4.5% by age 70 years, and its authors recommend starting at 40 years. Benefits and harms are not established.',
              [ 'stk11Force', 'stk11Mstf', 'stk11Caps', 'stk11Predidf', 'stk11Ehtg' ]
            ],
            [
              'Solid lesion 10 mm or larger, or a high-risk cyst feature',
              'Multidisciplinary review and possible partial pancreatectomy. No prophylactic pancreatectomy, and no total pancreatectomy for a localized lesion.',
              [ 'stk11Ehtg', 'stk11Caps' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'Small bowel intussusception is a surgical emergency.',
          actions: [
            [
              'Acute severe abdominal pain, vomiting, or suspected bowel obstruction',
              'Send urgently to a surgical unit, preferably one experienced with PJS. If intussusception cannot be ruled out, emergency surgery is recommended.',
              [ 'stk11Ehtg' ]
            ],
            [
              'Every visit',
              'Advise against smoking and teach lung cancer symptoms. No PJS lung screening exists; use population low-dose CT criteria for smokers.',
              [ 'stk11Force', 'stk11Lung' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance. Test children in time to start gastrointestinal surveillance at age 8 years (NCCN via FORCE: 8–10 years). Relatives who test negative follow population screening. Discuss prenatal and preimplantation diagnosis with carriers planning a family.',
              [ 'stk11Ehtg', 'stk11Force' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate endoscopy and testicular checks here; refer pancreatic surveillance.',
      summary: 'Examine the testes yearly and keep gastrointestinal surveillance current.',
      steps: [
        {
          title: 'Examine the testes yearly',
          decision: 'Urology decides imaging and treatment.',
          actions: [
            [
              'Age 18 years onward',
              'Yearly testicular examination; look for feminizing changes such as gynecomastia.',
              [ 'stk11Force' ]
            ],
            [
              'Testicular mass, gynecomastia, or other feminizing change',
              'Refer to urology for a Sertoli cell tumor.',
              [ 'stk11Force', 'stk11ForceRisk' ]
            ]
          ]
        },
        {
          title: 'Keep endoscopy on schedule',
          decision: 'Record the last studies, findings, and due dates; gastroenterology performs them.',
          actions: [
            [
              'Age 18 years onward, or now if older',
              'Colonoscopy, upper endoscopy, and small bowel imaging (capsule, MR or CT enterography) every 2–3 years, or more often by polyps (NCCN via FORCE; US MSTF 2022: small bowel every 2–3 years for life, colonoscopy and upper endoscopy every 2–3 years with polyps, every 3 years without). ESGE and EHTG: every 1–3 years by phenotype, preferring MRI or capsule.',
              [ 'stk11Force', 'stk11Mstf', 'stk11Ehtg' ]
            ],
            [
              'Small bowel polyp 10 mm or larger (US MSTF 2022; ESGE uses 15–20 mm), or any size causing symptoms',
              'Refer for elective device-assisted enteroscopic removal to prevent intussusception and bleeding.',
              [ 'stk11Mstf', 'stk11Ehtg' ]
            ],
            [
              'Bleeding, anemia, or abdominal symptoms between studies',
              'Bring the relevant study forward.',
              [ 'stk11Ehtg' ]
            ]
          ]
        },
        {
          title: 'Refer for expert pancreatic surveillance',
          decision: 'Offered regardless of family history; benefit is unproven, so ideally within a study or registry.',
          actions: [
            [
              'Age 30–40 years by guideline, or 10 years before the earliest pancreatic cancer in the family',
              'Yearly MRI/MRCP and/or endoscopic ultrasound at an experienced center. Start ages: NCCN via FORCE 30–35 years; US MSTF 2022 35 years; CAPS 2019 40 years. The ascertainment-corrected cohort found 4.5% by age 70 years, and its authors recommend starting at 40 years. Benefits and harms are not established.',
              [ 'stk11Force', 'stk11Mstf', 'stk11Caps', 'stk11Predidf', 'stk11Ehtg' ]
            ],
            [
              'Solid lesion 10 mm or larger, or a high-risk cyst feature',
              'Multidisciplinary review and possible partial pancreatectomy. No prophylactic pancreatectomy, and no total pancreatectomy for a localized lesion.',
              [ 'stk11Ehtg', 'stk11Caps' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'Small bowel intussusception is a surgical emergency.',
          actions: [
            [
              'Acute severe abdominal pain, vomiting, or suspected bowel obstruction',
              'Send urgently to a surgical unit, preferably one experienced with PJS. If intussusception cannot be ruled out, emergency surgery is recommended.',
              [ 'stk11Ehtg' ]
            ],
            [
              'Every visit',
              'Advise against smoking and teach lung cancer symptoms. No PJS lung screening exists; use population low-dose CT criteria for smokers.',
              [ 'stk11Force', 'stk11Lung' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance. Test children in time to start gastrointestinal surveillance at age 8 years (NCCN via FORCE: 8–10 years). Relatives who test negative follow population screening. Discuss prenatal and preimplantation diagnosis with carriers planning a family.',
              [ 'stk11Ehtg', 'stk11Force' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Lung, esophageal, and biliary cancers have no PJS-specific screening; evaluate symptoms promptly.',
    sources: [ 'stk11Force', 'stk11Lung' ]
  },
  otherGuidance: null,
  closingNote: 'After a PJS-associated cancer, surveillance of the remaining organs continues alongside the treating team.',
  details: [
    {
      title: 'Severity',
      text: 'In 133 Dutch patients, mortality HR 3.50 (95% CI 2.57–4.75) versus the general population; 42 died at a median age of 45 years, two thirds from cancer. Excess mortality was also found in 2026, especially among young women.',
      sources: [ 'stk11VanLier', 'stk11Predidf' ]
    },
    {
      title: 'Polyps and intussusception',
      text: 'Polyps are mainly in the small bowel. Intussusception risk is about 44% by age 10 years and 50% by 20 years, higher with polyps of 15 mm or more. Up to 40% with laparotomy before age 18 years need another within 5 years.',
      sources: [ 'stk11Ehtg' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive. Surveillance benefit for breast, pancreas, and gynecologic organs is unproven; most schedules are expert consensus.',
      sources: [ 'stk11Clingen', 'stk11Ehtg', 'stk11Predidf' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'PJS is described only with one affected copy. Refer two reported variants to clinical genetics to confirm the genotype; do not assume the risks change.',
    sources: [ 'stk11Ehtg', 'stk11Clingen' ]
  },
  notes: [
    'Risk figures are cumulative to age 64 or 70 years, not remaining risk at the patient’s current age. Ranges span different cohorts rather than a confidence interval; see the details for each estimate.',
    'The US schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, Esophageal, and Gastric) and the Breast, Ovarian, Pancreatic, and Prostate guideline that FORCE labels Version 1.2027, as summarized by FORCE (page updated September 27, 2026); the primary NCCN documents were not accessed. The GeneReviews Peutz-Jeghers chapter was not read because NCBI Bookshelf showed a bot check; its testicular figure was read in the ACG 2015 table it reproduces. The 2022 US Multi-Society Task Force recommendations were read from the AGA summary of key recommendations, not the full text.',
    'International guidance differs. ESGE 2019, read only as quoted and endorsed in the EHTG 2021 guideline, starts baseline endoscopy and small bowel surveillance at age 8 years with a 1–3 year interval. CAPS 2019 starts pancreatic surveillance at age 40 years, against 35 years in US MSTF 2022 and 30–35 years in NCCN via FORCE; the 2026 ascertainment-corrected cohort recommends 40 years. US MSTF 2022 removes small bowel polyps from 10 mm, against 15–20 mm in ESGE. EHTG allows breast MRI from age 25–30 years, does not recommend routine prophylactic mastectomy, and asks that breast, pancreatic, and gynecologic surveillance run within studies or registries.',
    'Pediatric surveillance (gastrointestinal from age 8–10 years, puberty and feminizing-change checks) is managed by pediatric teams and is outside this adult page.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'stk11Force',
    'stk11ForceRisk',
    'stk11Ehtg',
    'stk11Caps',
    'stk11Mstf',
    'stk11Acg',
    'stk11Giardiello',
    'stk11Hearle',
    'stk11Predidf'
  ],
  sources: {
    stk11Force: {
      title: 'STK11: options for managing cancer risk',
      label: 'FORCE · STK11 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/stk11/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Version 1.2026 (Colorectal, Endometrial, Esophageal, and Gastric) and the Breast, Ovarian, Pancreatic, and Prostate guideline labeled Version 1.2027. Breast MRI and mammogram from age 30 years; colonoscopy, upper endoscopy, and small bowel imaging every 2–3 years from age 18 years; pelvic examination, ultrasound, and Pap test yearly from age 18–20 years; pancreatic MRCP/EUS yearly from age 30–35 years; testicular examination yearly from age 18 years. Page updated September 27, 2026.'
    },
    stk11ForceRisk: {
      title: 'STK11: cancer risks',
      label: 'FORCE · STK11 cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/stk11/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'NCCN lifetime risks for STK11 with general-population comparisons; no age horizon stated. Page updated September 27, 2026.'
    },
    stk11Ehtg: {
      title: 'The management of Peutz-Jeghers syndrome: European Hereditary Tumour Group (EHTG) guideline',
      label: 'Wagner et al. · J Clin Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7865862/',
      type: 'European professional guideline',
      note: 'GRADE and Delphi guideline. Endorses ESGE 2019 and ESPGHAN gastrointestinal recommendations and CAPS 2019 pancreatic recommendations; gives breast and gynecologic surveillance, intussusception management, and Table 2 of published cumulative cancer risks.'
    },
    stk11Giardiello: {
      title: 'Very high risk of cancer in familial Peutz-Jeghers syndrome',
      label: 'Giardiello et al. · Gastroenterology 2000',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11113065/',
      type: 'Individual-patient meta-analysis',
      note: '210 patients from 6 publications. Abstract read for relative risks; organ-specific cumulative risks from age 15 to 64 years read as tabulated in EHTG 2021 Table 2.'
    },
    stk11Hearle: {
      title: 'Frequency and spectrum of cancers in the Peutz-Jeghers syndrome',
      label: 'Hearle et al. · Clin Cancer Res 2006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16707622/',
      type: 'Retrospective cohort',
      note: '419 patients, 297 with STK11 variants. Abstract read; risks by age 70 years (gastrointestinal 57%, pancreatic 11%, breast 45%, gynecologic 18%) from EHTG Table 2, and lung risk by age from Shareef 2026.'
    },
    stk11VanLier: {
      title: 'High cancer risk and increased mortality in patients with Peutz-Jeghers syndrome',
      label: 'van Lier et al. · Gut 2011',
      url: 'https://pubmed.ncbi.nlm.nih.gov/21205875/',
      type: 'Cohort study',
      note: 'Abstract read. 133 Dutch patients; cumulative cancer risk 76% by age 70 years (gastrointestinal 51%); mortality HR 3.50.'
    },
    stk11Korsse: {
      title: 'Pancreatic cancer risk in Peutz-Jeghers syndrome patients: a large cohort study and implications for surveillance',
      label: 'Korsse et al. · J Med Genet 2013',
      url: 'https://pubmed.ncbi.nlm.nih.gov/23240097/',
      type: 'Cohort study',
      note: 'Abstract read. 144 Dutch patients; pancreatic cancer 26% (95% CI 4–47%) by age 70 years, relative risk 76.'
    },
    stk11Predidf: {
      title: 'Follow-up, cancer risk and mortality in Peutz-Jeghers syndrome: data from the PRED-IdF network',
      label: 'Rémond et al. · Eur J Hum Genet 2026',
      url: 'https://doi.org/10.1038/s41431-026-02116-8',
      type: 'Cohort study with ascertainment correction',
      note: 'Open-access full text and Table 2 read; the July 2026 correction restores an equal-contribution author note only. 161 patients from 54 families (37 informative), Genotype Restricted Likelihood correction for ascertainment; organ risks sexes pooled except breast and gynecologic. By age 70 years: all cancers 18.1% (men) and 36.8% (women); breast 14.5%; pancreatic 4.5% (95% CI 0.8–10%); colorectal 4.7%; small bowel 1.7%; cervical 7.7%; ovarian 1.4%; lung 8.1%. Authors recommend yearly pancreatic screening from age 40 years.'
    },
    stk11Mstf: {
      title: 'Diagnosis and management of cancer risk in the gastrointestinal hamartomatous polyposis syndromes: recommendations from the US Multi-Society Task Force on Colorectal Cancer',
      label: 'Boland et al. · Gastroenterology 2022',
      url: 'https://gastro.org/clinical-guidance/diagnosis-and-management-of-cancer-risk-for-gastrointestinal-hamartomatous-polyposis-syndromes/',
      type: 'US professional guideline',
      note: 'doi 10.1053/j.gastro.2022.02.021. Read from the AGA summary of key recommendations: baseline small bowel imaging and upper endoscopy at 8–10 years; small bowel every 2–3 years for life; colonoscopy and upper endoscopy every 2–3 years with polyps, every 3 years without; polypectomy of small bowel polyps symptomatic or 10 mm or larger (Rec 6); yearly MRCP or EUS from age 35 years (Rec 7).'
    },
    stk11Acg: {
      title: 'ACG clinical guideline: genetic testing and management of hereditary gastrointestinal cancer syndromes',
      label: 'Syngal et al. · Am J Gastroenterol 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4695986/',
      type: 'US professional guideline',
      note: 'Table 7 cancer risks in PJS: testicular (Sertoli cell tumor) 9% lifetime against less than 1%, mean age at diagnosis 6–9 years; ovarian (mostly SCTAT) 21%. Text: 10–20% of Sertoli cell tumors become malignant. Also reproduced in GeneReviews.'
    },
    stk11Lung: {
      title: 'Peutz-Jeghers syndrome and lung cancer: does the risk meet the threshold for lung cancer screening?',
      label: 'Shareef et al. · Fam Cancer 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13331894/',
      type: 'Structured narrative review',
      note: '17 studies; lung cancer by age 70 years 7% (Lim 2004) and 17% (Hearle 2006); no study has evaluated lung screening in PJS.'
    },
    stk11Caps: {
      title: 'Management of patients with increased risk for familial pancreatic cancer: updated recommendations from the International Cancer of the Pancreas Screening (CAPS) Consortium',
      label: 'Goggins et al. · Gut 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7295005/',
      type: 'International consensus',
      note: 'PJS carriers eligible regardless of family history; surveillance from age 40 years (67.2% vote); EUS and MRI/MRCP; yearly when no abnormality.'
    },
    stk11Bcac: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Breast Cancer Association Consortium · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Population-based case-control study',
      note: 'STK11 protein-truncating variants: OR 1.60 (95% CI 0.48–5.28) in population-based studies, 6 cases and 5 controls.'
    },
    stk11Clingen: {
      title: 'ClinGen gene-disease validity: STK11',
      label: 'ClinGen · STK11',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:11389',
      type: 'Expert curation',
      note: 'Peutz-Jeghers syndrome, autosomal dominant: Definitive (December 20, 2023). Familial ovarian cancer: No Known Disease Relationship (2016).'
    }
  }
};
