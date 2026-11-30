// SMAD4 (juvenile polyposis with hereditary hemorrhagic telangiectasia overlap; aortopathy), heterozygous.
// Built to the ATM content standard, modeled on mlh1.js. Gene-specific lifetime risks are not published; the
// table pairs juvenile polyposis-wide lifetime estimates with gene-specific observed proportions. Sexes are pooled.
// Specific gain-of-function missense variants cause Myhre syndrome instead, so variant type is checked first.
export default {
  symbol: 'SMAD4',
  genotype: 'Heterozygous loss-of-function variant',
  meta: {
    full: 'SMAD family member 4',
    sub: 'Juvenile polyposis with HHT',
    tags: 'juvenile polyposis JPS hereditary hemorrhagic telangiectasia HHT JP-HHT arteriovenous malformation pulmonary AVM epistaxis gastric polyposis gastric cancer colorectal aortopathy aortic root dilation Myhre syndrome MADH4 DPC4'
  },
  summary: 'Juvenile polyposis, often with heavy gastric polyposis and gastric cancer, plus hereditary hemorrhagic telangiectasia features in most carriers, including silent lung and brain vascular malformations. Aortic root dilation occurs in a minority; specific missense variants cause Myhre syndrome instead.',
  table: {
    caption: 'Cancer and vascular risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'risk', label: 'Lifetime risk, juvenile polyposis overall (%)' },
      { key: 'observed', label: 'Observed in SMAD4 carriers (%)' }
    ],
    rows: [
      {
        id: 'any',
        name: 'Any cancer',
        women: { risk: 'Not available', observed: '20.5% (26 cancers in 127)' },
        men: { risk: 'Not available', observed: '20.5% (26 cancers in 127)' }
      },
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk: '38.7% lifetime; 68% by age 60 years', observed: '11.8%' },
        men: { risk: '38.7% lifetime; 68% by age 60 years', observed: '11.8%' }
      },
      {
        id: 'gastric',
        name: 'Gastric cancer',
        women: { risk: '30%', observed: '5.5%' },
        men: { risk: '30%', observed: '5.5%' }
      },
      {
        id: 'hht',
        name: 'Any HHT feature',
        women: { risk: 'Not established', observed: '76%' },
        men: { risk: 'Not established', observed: '76%' }
      },
      {
        id: 'pavm',
        name: 'Pulmonary AVM',
        women: { risk: 'Not established', observed: '53%' },
        men: { risk: 'Not established', observed: '53%' }
      },
      {
        id: 'liver-vm',
        name: 'Liver AVM',
        women: { risk: 'Not established', observed: '38%' },
        men: { risk: 'Not established', observed: '38%' }
      },
      {
        id: 'brain-vm',
        name: 'Brain AVM',
        women: { risk: 'Not established', observed: '4%' },
        men: { risk: 'Not established', observed: '4%' }
      },
      {
        id: 'aorta',
        name: 'Thoracic aortopathy',
        women: { risk: 'Not established', observed: '9–38%' },
        men: { risk: 'Not established', observed: '9–38%' }
      }
    ],
    note: 'Lifetime risk: juvenile polyposis cohorts, not split by gene; NCCN via FORCE gives 10% gastric and up to 50% colorectal for SMAD4 (see Evidence). Observed: crude share of carriers examined, not lifetime risk; ranges span series. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Small retrospective series: 127 carriers for cancer; 34 genotype-ascertained carriers and 16 with echocardiograms for vascular and aortic findings. Not every carrier was screened, so vascular findings are probably undercounted.'
    ],
    sections: [
      {
        title: 'Any cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 26 cancers among 127 SMAD4 carriers (20.5%) in a European clinic series; 58% colorectal, 27% gastric. Median age at cancer diagnosis 41 years across both juvenile polyposis genes (colorectal 38 years, gastric 44 years). US registry: 4 of 27 over a median 11 years. Lifetime gastrointestinal cancer in juvenile polyposis overall: 9–50%, or 9–68% in the Japanese guideline.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 26 cancers among 127 SMAD4 carriers (20.5%) in a European clinic series; 58% colorectal, 27% gastric. Median age at cancer diagnosis 41 years across both juvenile polyposis genes (colorectal 38 years, gastric 44 years). US registry: 4 of 27 over a median 11 years. Lifetime gastrointestinal cancer in juvenile polyposis overall: 9–50%, or 9–68% in the Japanese guideline.'
          }
        ],
        sources: [ 'smad4Blatter', 'smad4Aytac', 'smad4Japan' ]
      },
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Lifetime 38.7% in a juvenile polyposis registry (relative risk 34.0, 95% CI 14.4–65.7; mean age at diagnosis 43.9 years); 17–22% by age 35 years and 68% by 60 years in juvenile polyposis (Japanese guideline); up to 50% for SMAD4 in NCCN as summarized by FORCE, against 4% in the general population. Observed: 15 of 127 (11.8%); 3 of 34 (9%), at ages 22, 30, and 38 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Lifetime 38.7% in a juvenile polyposis registry (relative risk 34.0, 95% CI 14.4–65.7; mean age at diagnosis 43.9 years); 17–22% by age 35 years and 68% by 60 years in juvenile polyposis (Japanese guideline); up to 50% for SMAD4 in NCCN as summarized by FORCE, against 4% in the general population. Observed: 15 of 127 (11.8%); 3 of 34 (9%), at ages 22, 30, and 38 years.'
          }
        ],
        sources: [ 'smad4Brosens', 'smad4Japan', 'smad4ForceBlog', 'smad4Blatter', 'smad4Wain' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Lifetime 10% for SMAD4 in NCCN as summarized by FORCE, higher with gastric polyps, against less than 1%; 30% for juvenile polyposis, mostly SMAD4, in the Japanese guideline. Observed: 7 of 127 (5.5%) at a median age of 44 years, none in BMPR1A carriers; an undercount, since 7 with massive polyposis had gastrectomy at a median age of 49.5 years. Gastric polyps in 68% of carriers, extensive in 48%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Lifetime 10% for SMAD4 in NCCN as summarized by FORCE, higher with gastric polyps, against less than 1%; 30% for juvenile polyposis, mostly SMAD4, in the Japanese guideline. Observed: 7 of 127 (5.5%) at a median age of 44 years, none in BMPR1A carriers; an undercount, since 7 with massive polyposis had gastrectomy at a median age of 49.5 years. Gastric polyps in 68% of carriers, extensive in 48%.'
          }
        ],
        sources: [ 'smad4ForceBlog', 'smad4Japan', 'smad4Blatter', 'smad4Wain' ]
      },
      {
        title: 'Any HHT feature',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 76% of 34 genotype-ascertained carriers (epistaxis 61%, mucocutaneous telangiectasia 48%); 71–81% in two series cited by the Japanese guideline and about 90% in earlier work cited by Blatter 2020. Lower without systematic screening: in the European clinic series, 13 of 41 SMAD4 index patients with anemia (32%) had HHT symptoms, and epistaxis, telangiectasia, and AVM were recorded in 24%, 21%, and 14% of 71 SMAD4 index patients. A FORCE patient summary gives about 22%, without a source; it is not a lifetime risk estimate. None in BMPR1A carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 76% of 34 genotype-ascertained carriers (epistaxis 61%, mucocutaneous telangiectasia 48%); 71–81% in two series cited by the Japanese guideline and about 90% in earlier work cited by Blatter 2020. Lower without systematic screening: in the European clinic series, 13 of 41 SMAD4 index patients with anemia (32%) had HHT symptoms, and epistaxis, telangiectasia, and AVM were recorded in 24%, 21%, and 14% of 71 SMAD4 index patients. A FORCE patient summary gives about 22%, without a source; it is not a lifetime risk estimate. None in BMPR1A carriers.'
          }
        ],
        sources: [ 'smad4Wain', 'smad4Japan', 'smad4Blatter', 'smad4ForceBlog' ]
      },
      {
        title: 'Pulmonary AVM',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 9 of 17 imaged (53%); intrapulmonary shunt on bubble echocardiography in 14 of 23 (61%).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 9 of 17 imaged (53%); intrapulmonary shunt on bubble echocardiography in 14 of 23 (61%).'
          }
        ],
        sources: [ 'smad4Wain', 'smad4HhtGuidelines' ]
      },
      {
        title: 'Liver AVM',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 6 of 16 examined (38%).' },
          { label: 'Men', text: 'Sexes pooled: 6 of 16 examined (38%).' }
        ],
        sources: [ 'smad4Wain' ]
      },
      {
        title: 'Brain AVM',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 1 of 26 examined (4%); one carrier (3%) had a brain aneurysm.'
          },
          { label: 'Men', text: 'Sexes pooled: 1 of 26 examined (4%); one carrier (3%) had a brain aneurysm.' }
        ],
        sources: [ 'smad4Wain' ]
      },
      {
        title: 'Thoracic aortopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Aortic dilation or aneurysm in 6 of 16 carriers with echocardiograms (38%), none with other HHT genes. Elsewhere: enlarged root in 3 of 34 (9%), aortic or mitral insufficiency in 2 (6%), fatal dissection in 1 (3%). European series: aortic aneurysm only in SMAD4 carriers, 2 of 127 clinical and 1 of 249 literature cases.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Aortic dilation or aneurysm in 6 of 16 carriers with echocardiograms (38%), none with other HHT genes. Elsewhere: enlarged root in 3 of 34 (9%), aortic or mitral insufficiency in 2 (6%), fatal dissection in 1 (3%). European series: aortic aneurysm only in SMAD4 carriers, 2 of 127 clinical and 1 of 249 literature cases.'
          }
        ],
        sources: [ 'smad4Heald', 'smad4Wain', 'smad4Blatter' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm variant type; screen HHT and aorta here; refer endoscopy and malformations.',
      summary: 'Baseline vascular and aortic studies now; colonoscopy and upper endoscopy kept current.',
      steps: [
        {
          title: 'Confirm variant type; start screening',
          decision: 'Specific missense changes cause Myhre syndrome; for loss of function, the HHT center interprets findings.',
          actions: [
            [
              'Missense at isoleucine 500 or arginine 496, such as p.Ile500Val, p.Ile500Thr, or p.Arg496Cys',
              'Myhre syndrome: refer to clinical genetics; this plan does not apply as written.',
              [ 'smad4Myhre', 'smad4Clingen' ]
            ],
            [
              'Truncating, splice, deletion, or other loss-of-function variant',
              'Juvenile polyposis with HHT overlap: follow this plan.',
              [ 'smad4Clingen', 'smad4Blatter' ]
            ],
            [
              'At diagnosis',
              'Transthoracic agitated saline contrast echocardiography for pulmonary AVMs, with aortic root and ascending aorta measurements in the same study. US MSTF 2022 advises HHT evaluation at diagnosis, including pulmonary and brain AVM screening.',
              [ 'smad4HhtGuidelines', 'smad4Mstf', 'smad4Wain', 'smad4Heald' ]
            ],
            [
              'At diagnosis',
              'Brain MRI with pre- and post-contrast and blood-sensitive sequences for vascular malformations.',
              [ 'smad4HhtGuidelines', 'smad4Mstf' ]
            ],
            [
              'At diagnosis and with any bleeding',
              'Hemoglobin and iron studies including ferritin in all adults, regardless of symptoms. Oral iron first; intravenous iron if oral iron fails, is not absorbed or tolerated, or anemia is severe.',
              [ 'smad4HhtGuidelines' ]
            ],
            [
              'Adults',
              'Offer liver vascular malformation screening through the HHT center. Avoid liver biopsy.',
              [ 'smad4HhtGuidelines' ]
            ]
          ]
        },
        {
          title: 'Keep endoscopy on schedule',
          decision: 'Record the last procedures, polyp burden, and next due date; gastroenterology sets intervals.',
          actions: [
            [
              'Age 12–15 years onward, or now if older',
              'Colonoscopy every 1–3 years by polyp number, size, and pathology (US MSTF 2022; Japanese guideline; NCCN via FORCE).',
              [ 'smad4Mstf', 'smad4Japan', 'smad4ForceBlog', 'smad4Blatter' ]
            ],
            [
              'Age 12–15 years onward, or now if older',
              'Upper endoscopy every 1–3 years by findings (US MSTF 2022; Japanese guideline). NCCN via FORCE: a baseline before 18 years, repeated every 2–3 years if polyps are found, otherwise resumed at 18 years. Blatter 2020 proposes starting at 18 years for SMAD4.',
              [ 'smad4Mstf', 'smad4Japan', 'smad4ForceBlog', 'smad4Blatter' ]
            ],
            [
              'Polyp larger than 5 mm',
              'Endoscopic removal to prevent bleeding, intussusception, and cancer.',
              [ 'smad4Japan' ]
            ],
            [
              'Gastrointestinal bleeding or unexplained anemia',
              'Upper endoscopy and colonoscopy, then video capsule endoscopy if unexplained.',
              [ 'smad4HhtGuidelines', 'smad4Blatter' ]
            ]
          ]
        },
        {
          title: 'Route findings to specialists',
          decision: 'Specialist teams treat malformations, aortic disease, and advanced gastric polyposis.',
          actions: [
            [
              'Pulmonary AVM confirmed',
              'Transcatheter embolization at the HHT center when indicated, then lifelong follow-up of treated and untreated pulmonary AVMs to detect growth or reperfusion (Faughnan 2020, I5).',
              [ 'smad4HhtGuidelines' ]
            ],
            [
              'Documented pulmonary AVM, treated or untreated',
              'For life, including after embolization: antibiotic prophylaxis before dental and other procedures with bacteremia risk, extra care to keep air out of every intravenous line (air filter where available), and no scuba diving (Faughnan 2020, I4).',
              [ 'smad4HhtGuidelines', 'smad4GeneReviews' ]
            ],
            [
              'Pulmonary AVM not yet excluded by screening',
              'Antibiotic prophylaxis before dental and other procedures with bacteremia risk until screening excludes a pulmonary AVM (expert consensus). Scuba diving only after a bubble study within the last 5 years shows no right-to-left shunt (GeneReviews).',
              [ 'smad4Dtsch', 'smad4GeneReviews' ]
            ],
            [ 'Brain vascular malformation', 'Refer to a neurovascular center.', [ 'smad4HhtGuidelines' ] ],
            [
              'Aortic root or ascending aorta dilated',
              'Refer to cardiology. Routine aortic imaging is advised, but no SMAD4-specific interval exists.',
              [ 'smad4Heald', 'smad4Japan', 'smad4Wain' ]
            ],
            [
              'Massive gastric polyposis with dysplasia, a stomach that cannot be surveyed safely, refractory anemia, or low albumin',
              'Refer to a multidisciplinary team to discuss risk-reducing gastrectomy.',
              [ 'smad4Blatter', 'smad4Japan' ]
            ],
            [
              'Colorectal cancer or polyps too numerous to remove endoscopically',
              'Refer to colorectal surgery; subtotal colectomy keeping the rectum is usually preferred prophylactically.',
              [ 'smad4Blatter' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'HHT is not an absolute contraindication to antithrombotic therapy.',
          actions: [
            [
              'Anticoagulant or antiplatelet indicated',
              'Prescribe, weighing bleeding risk. Avoid dual antiplatelet and antiplatelet-plus-anticoagulant combinations where possible.',
              [ 'smad4HhtGuidelines' ]
            ],
            [
              'Pregnancy',
              'Rescreen for pulmonary AVMs if not recent (agitated saline echocardiography or low-dose non-contrast chest CT); manage at a tertiary center if a pulmonary AVM or brain malformation is untreated. Do not withhold epidural anesthesia for HHT.',
              [ 'smad4HhtGuidelines' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance. NCCN as summarized by FORCE advises testing infants within the first 6 months of life; pediatric HHT teams screen children for pulmonary and brain malformations at diagnosis. Relatives who test negative follow population screening.',
              [ 'smad4ForceBlog', 'smad4HhtGuidelines', 'smad4Japan' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm variant type; screen HHT and aorta here; refer endoscopy and malformations.',
      summary: 'Baseline vascular and aortic studies now; colonoscopy and upper endoscopy kept current.',
      steps: [
        {
          title: 'Confirm variant type; start screening',
          decision: 'Specific missense changes cause Myhre syndrome; for loss of function, the HHT center interprets findings.',
          actions: [
            [
              'Missense at isoleucine 500 or arginine 496, such as p.Ile500Val, p.Ile500Thr, or p.Arg496Cys',
              'Myhre syndrome: refer to clinical genetics; this plan does not apply as written.',
              [ 'smad4Myhre', 'smad4Clingen' ]
            ],
            [
              'Truncating, splice, deletion, or other loss-of-function variant',
              'Juvenile polyposis with HHT overlap: follow this plan.',
              [ 'smad4Clingen', 'smad4Blatter' ]
            ],
            [
              'At diagnosis',
              'Transthoracic agitated saline contrast echocardiography for pulmonary AVMs, with aortic root and ascending aorta measurements in the same study. US MSTF 2022 advises HHT evaluation at diagnosis, including pulmonary and brain AVM screening.',
              [ 'smad4HhtGuidelines', 'smad4Mstf', 'smad4Wain', 'smad4Heald' ]
            ],
            [
              'At diagnosis',
              'Brain MRI with pre- and post-contrast and blood-sensitive sequences for vascular malformations.',
              [ 'smad4HhtGuidelines', 'smad4Mstf' ]
            ],
            [
              'At diagnosis and with any bleeding',
              'Hemoglobin and iron studies including ferritin in all adults, regardless of symptoms. Oral iron first; intravenous iron if oral iron fails, is not absorbed or tolerated, or anemia is severe.',
              [ 'smad4HhtGuidelines' ]
            ],
            [
              'Adults',
              'Offer liver vascular malformation screening through the HHT center. Avoid liver biopsy.',
              [ 'smad4HhtGuidelines' ]
            ]
          ]
        },
        {
          title: 'Keep endoscopy on schedule',
          decision: 'Record the last procedures, polyp burden, and next due date; gastroenterology sets intervals.',
          actions: [
            [
              'Age 12–15 years onward, or now if older',
              'Colonoscopy every 1–3 years by polyp number, size, and pathology (US MSTF 2022; Japanese guideline; NCCN via FORCE).',
              [ 'smad4Mstf', 'smad4Japan', 'smad4ForceBlog', 'smad4Blatter' ]
            ],
            [
              'Age 12–15 years onward, or now if older',
              'Upper endoscopy every 1–3 years by findings (US MSTF 2022; Japanese guideline). NCCN via FORCE: a baseline before 18 years, repeated every 2–3 years if polyps are found, otherwise resumed at 18 years. Blatter 2020 proposes starting at 18 years for SMAD4.',
              [ 'smad4Mstf', 'smad4Japan', 'smad4ForceBlog', 'smad4Blatter' ]
            ],
            [
              'Polyp larger than 5 mm',
              'Endoscopic removal to prevent bleeding, intussusception, and cancer.',
              [ 'smad4Japan' ]
            ],
            [
              'Gastrointestinal bleeding or unexplained anemia',
              'Upper endoscopy and colonoscopy, then video capsule endoscopy if unexplained.',
              [ 'smad4HhtGuidelines', 'smad4Blatter' ]
            ]
          ]
        },
        {
          title: 'Route findings to specialists',
          decision: 'Specialist teams treat malformations, aortic disease, and advanced gastric polyposis.',
          actions: [
            [
              'Pulmonary AVM confirmed',
              'Transcatheter embolization at the HHT center when indicated, then lifelong follow-up of treated and untreated pulmonary AVMs to detect growth or reperfusion (Faughnan 2020, I5).',
              [ 'smad4HhtGuidelines' ]
            ],
            [
              'Documented pulmonary AVM, treated or untreated',
              'For life, including after embolization: antibiotic prophylaxis before dental and other procedures with bacteremia risk, extra care to keep air out of every intravenous line (air filter where available), and no scuba diving (Faughnan 2020, I4).',
              [ 'smad4HhtGuidelines', 'smad4GeneReviews' ]
            ],
            [
              'Pulmonary AVM not yet excluded by screening',
              'Antibiotic prophylaxis before dental and other procedures with bacteremia risk until screening excludes a pulmonary AVM (expert consensus). Scuba diving only after a bubble study within the last 5 years shows no right-to-left shunt (GeneReviews).',
              [ 'smad4Dtsch', 'smad4GeneReviews' ]
            ],
            [ 'Brain vascular malformation', 'Refer to a neurovascular center.', [ 'smad4HhtGuidelines' ] ],
            [
              'Aortic root or ascending aorta dilated',
              'Refer to cardiology. Routine aortic imaging is advised, but no SMAD4-specific interval exists.',
              [ 'smad4Heald', 'smad4Japan', 'smad4Wain' ]
            ],
            [
              'Massive gastric polyposis with dysplasia, a stomach that cannot be surveyed safely, refractory anemia, or low albumin',
              'Refer to a multidisciplinary team to discuss risk-reducing gastrectomy.',
              [ 'smad4Blatter', 'smad4Japan' ]
            ],
            [
              'Colorectal cancer or polyps too numerous to remove endoscopically',
              'Refer to colorectal surgery; subtotal colectomy keeping the rectum is usually preferred prophylactically.',
              [ 'smad4Blatter' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'HHT is not an absolute contraindication to antithrombotic therapy.',
          actions: [
            [
              'Anticoagulant or antiplatelet indicated',
              'Prescribe, weighing bleeding risk. Avoid dual antiplatelet and antiplatelet-plus-anticoagulant combinations where possible.',
              [ 'smad4HhtGuidelines' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to first-degree relatives; each child has a 50% chance. NCCN as summarized by FORCE advises testing infants within the first 6 months of life; pediatric HHT teams screen children for pulmonary and brain malformations at diagnosis. Relatives who test negative follow population screening.',
              [ 'smad4ForceBlog', 'smad4HhtGuidelines', 'smad4Japan' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Small bowel and pancreatic cancers are rare in juvenile polyposis and have no screening; evaluate symptoms promptly.',
    sources: [ 'smad4Japan', 'smad4ForceBlog' ]
  },
  otherGuidance: null,
  closingNote: 'After a gastrointestinal cancer, HHT and aortic follow-up continue alongside the treating team.',
  details: [
    {
      title: 'Severity',
      text: 'Anemia in 58% of SMAD4 index patients against 26% with BMPR1A. Gastric polyposis can be massive and lead to gastrectomy. Pulmonary AVMs and aortic disease are usually silent until a complication; one carrier in a 34-patient series died of aortic dissection.',
      sources: [ 'smad4Blatter', 'smad4Wain' ]
    },
    {
      title: 'Myhre syndrome',
      text: 'A gain-of-function disorder, usually de novo and recognized in childhood: short stature, developmental delay, deafness, limited joint movement, congenital heart defects (58% in one series), and pulmonary hypertension or stenosis of airways, bowel, or vessels. Neoplasia has been reported. It needs specialist care.',
      sources: [ 'smad4Myhre', 'smad4Clingen' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for juvenile polyposis/HHT (2023) and Myhre syndrome (2025); pulmonary arterial hypertension Disputed. ClinGen adult actionability: Moderate for HHT (2022) and for juvenile polyposis (2022). Aortopathy is not curated and rests on small series.',
      sources: [ 'smad4Clingen', 'smad4Heald', 'smad4Wain' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic SMAD4 condition is described. Refer to clinical genetics to confirm the genotype.',
    sources: [ 'smad4Clingen' ]
  },
  notes: [
    'No gene-specific cumulative risk exists for SMAD4. The lifetime cancer column is juvenile polyposis overall; the observed column is gene-specific but crude, and vascular findings depend on whether carriers were screened.',
    'The gastrointestinal schedule follows Blatter 2020 (which cites the 2019 ESPGHAN pediatric position paper), the 2020 Japanese guideline, and FORCE’s summary of NCCN for SMAD4 (July 10, 2026), which names no NCCN version; the primary NCCN document was not accessed. HHT screening follows the International HHT Guidelines recommendation table (first and second editions); the 2020 Annals of Internal Medicine text was not accessed. The GeneReviews juvenile polyposis and HHT chapters were not read in full because NCBI Bookshelf showed a bot check (the HHT chapter summary was read through Europe PMC for pulmonary AVM precautions; Geisthoff 2024 supports prophylaxis until a pulmonary AVM is excluded), the 2019 ESGE guideline was behind a bot check, and the 2022 US Multi-Society Task Force recommendations were read from the AGA summary of key recommendations, not the full text.',
    'The International HHT Guidelines table read here gives no adult rescreening interval after a negative pulmonary AVM screen (follow-up of known pulmonary AVMs is long term), and no guideline sets an interval for aortic imaging in SMAD4 carriers; both need specialist judgment. Pediatric care is outside this adult page. Figures are cumulative, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'smad4Blatter', 'smad4Japan', 'smad4ForceBlog', 'smad4Mstf', 'smad4HhtGuidelines' ],
  sources: {
    smad4Blatter: {
      title: 'Disease expression in juvenile polyposis syndrome: a retrospective survey on a cohort of 221 European patients and comparison with a literature-derived cohort of 473 SMAD4/BMPR1A pathogenic variant carriers',
      label: 'Blatter et al. · Genet Med 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7462743/',
      type: 'Retrospective multicenter cohort with management proposals',
      note: '127 SMAD4 and 94 BMPR1A carriers. SMAD4: anemia 58%, HHT symptoms 32% of index patients, gastric polyps, colorectal cancer 11.8%, gastric cancer 5.5%. Table 5 proposes colonoscopy from age 12–15 years and upper endoscopy from age 18 years, each every 1–3 years, and HHT specialist referral. HHT symptoms in 32% (13 of 41) of SMAD4 index patients with anemia; overall median age at cancer 41 years (colorectal 38, gastric 44); 26 cancers in 127 SMAD4 carriers.'
    },
    smad4Mstf: {
      title: 'Diagnosis and management of cancer risk in the gastrointestinal hamartomatous polyposis syndromes: recommendations from the US Multi-Society Task Force on Colorectal Cancer',
      label: 'Boland et al. · Gastroenterology 2022',
      url: 'https://gastro.org/clinical-guidance/diagnosis-and-management-of-cancer-risk-for-gastrointestinal-hamartomatous-polyposis-syndromes/',
      type: 'US professional guideline',
      note: 'doi 10.1053/j.gastro.2022.02.021. Read from the AGA summary of key recommendations: colonoscopy and upper endoscopy from age 12–15 years, or earlier if symptomatic, every 1–3 years by polyp burden (Rec 10); SMAD4 carriers evaluated for HHT at diagnosis, including screening for and management of cerebral and pulmonary AVMs (Rec 11).'
    },
    smad4Wain: {
      title: 'Appreciating the broad clinical features of SMAD4 mutation carriers: a multicenter chart review',
      label: 'Wain et al. · Genet Med 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4125531/',
      type: 'Multicenter chart review',
      note: '34 carriers from 20 families identified by genotype. Any HHT feature 76%; pulmonary AVM 53% of those imaged; liver AVM 38%; brain AVM 4%; enlarged aortic root 9%; one fatal aortic dissection; colorectal cancer 9%.'
    },
    smad4Heald: {
      title: 'Prevalence of thoracic aortopathy in patients with juvenile polyposis syndrome-hereditary hemorrhagic telangiectasia due to SMAD4',
      label: 'Heald et al. · Am J Med Genet A 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25931195/',
      type: 'Single-center chart review',
      note: 'Abstract read. Aortopathy in 6 of 16 SMAD4 carriers (38%) and in no carrier of other HHT genes; authors advise considering routine aortic imaging.'
    },
    smad4Japan: {
      title: 'Clinical guidelines for diagnosis and management of juvenile polyposis syndrome in children and adults: secondary publication',
      label: 'Matsumoto et al. · J Anus Rectum Colon 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10129355/',
      type: 'National guideline (Japan)',
      note: 'Endoscopy from age 12–15 years, every 1–3 years; colorectal cancer 17–22% by age 35 years and 68% by 60 years; gastric cancer 30%; removal of polyps larger than 5 mm; gastrectomy considered for gastric polyposis with refractory anemia or low albumin; SMAD4 genetic testing and periodic cardiovascular examination weakly recommended; HHT in 71–81% of SMAD4 juvenile polyposis.'
    },
    smad4ForceBlog: {
      title: 'Risk management: information for people with an inherited SMAD4 mutation',
      label: 'FORCE · SMAD4 summary 2026',
      url: 'https://www.facingourrisk.org/blog/information-for-people-with-an-inherited-smad4-mutation',
      type: 'Patient summary of NCCN',
      note: 'Published July 10, 2026; cites NCCN without a version. Colon cancer up to 50% and stomach cancer 10% lifetime; colonoscopy from age 12–15 years; upper endoscopy baseline before 18 years, repeated every 2–3 years if polyps, otherwise resumed at 18 years and every 1–3 years; HHT about 22% lifetime; test infants in SMAD4 families within 6 months.'
    },
    smad4HhtGuidelines: {
      title: 'International HHT guidelines: table of recommendations',
      label: 'International HHT Guidelines · Recommendations',
      url: 'https://hhtguidelines.org/table/',
      type: 'International clinical guideline',
      note: 'First (2011) and Second (2020) International HHT Guidelines. Contrast echocardiography for pulmonary AVMs and brain MRI in adults; iron deficiency and anemia testing for all adults; liver vascular malformation screening offered; colonoscopy for SMAD4-HHT in the bleeding workup; antithrombotic, pregnancy, and pediatric recommendations.'
    },
    smad4GeneReviews: {
      title: 'Hereditary Hemorrhagic Telangiectasia',
      label: 'GeneReviews · HHT · 2026',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1351/',
      type: 'Clinical reference · Revision February 19, 2026',
      note: 'Summary read through Europe PMC (PMID 20301525); full text not accessed. Covers SMAD4-related HHT. With pulmonary shunting, antibiotic prophylaxis for dental and non-sterile invasive procedures and care to prevent air in intravenous lines, including an air filter when available; avoid scuba diving unless contrast echocardiography within the last 5 years was negative for a right-to-left shunt.'
    },
    smad4Dtsch: {
      title: "Hereditary hemorrhagic telangiectasia (Osler's disease): systemic, interdisciplinary, relatively common, and often missed",
      label: 'Geisthoff et al. · Dtsch Arztebl Int 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11661474/',
      type: 'Review',
      note: 'Full text read on PMC. If pulmonary malformations cannot be ruled out, antibiotic prophylaxis is recommended before procedures that can cause bacteremia (expert consensus); until a pulmonary AVM is excluded, prophylactic antibiotics for every intervention with bacteremia potential, analogous to endocarditis prevention (level of evidence III).'
    },
    smad4Aytac: {
      title: 'Genotype-defined cancer risk in juvenile polyposis syndrome',
      label: 'Aytac et al. · Br J Surg 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25389115/',
      type: 'Registry case series',
      note: 'Abstract read. 27 SMAD4 and 8 BMPR1A carriers; more gastric polyposis with SMAD4; cancer only in SMAD4 carriers.'
    },
    smad4Brosens: {
      title: 'Risk of colorectal cancer in juvenile polyposis',
      label: 'Brosens et al. · Gut 2007',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1994351/',
      type: 'Registry cohort',
      note: 'Abstract read. Colorectal cancer relative risk 34.0, cumulative lifetime risk 38.7%; genotype not separated.'
    },
    smad4Myhre: {
      title: 'Natural history of Myhre syndrome',
      label: 'Yang et al. · Orphanet J Rare Dis 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9338657/',
      type: 'Case series',
      note: '12 patients with de novo SMAD4 variants at Ile500 or Arg496; congenital heart defects 58%; pulmonary hypertension and stenoses; reviews reported neoplasia.'
    },
    smad4Clingen: {
      title: 'ClinGen gene-disease validity: SMAD4',
      label: 'ClinGen · SMAD4',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:6770',
      type: 'Expert curation',
      note: 'Juvenile polyposis/hereditary hemorrhagic telangiectasia syndrome: Definitive (April 18, 2023). Myhre syndrome: Definitive (October 29, 2025). Pulmonary arterial hypertension: Disputed (November 21, 2022). Adult actionability: HHT Moderate (August 26, 2022); juvenile polyposis Moderate (October 17, 2022).'
    }
  }
};
