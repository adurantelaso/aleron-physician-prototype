// HJV, biallelic (juvenile hemochromatosis type 2A, hemojuvelin deficiency).
// One copy is a carrier state; covered in "If one copy is affected".
// Juvenile hemochromatosis is ultra-rare: every figure comes from published case reports.
export default {
  symbol: 'HJV',
  meta: {
    full: 'hemojuvelin BMP co-receptor',
    sub: 'Juvenile hemochromatosis',
    tags: 'Iron overload Hemochromatosis Juvenile hemochromatosis type 2A HFE2 hemojuvelin hepcidin ferritin transferrin saturation phlebotomy chelation cardiomyopathy heart failure arrhythmia hypogonadism hypogonadotropic amenorrhea diabetes cirrhosis liver fibrosis liver cancer arthropathy autosomal recessive carrier'
  },
  genotype: 'Biallelic',
  summary: 'Too little hepcidin lets iron load fast and early, before age 30 years in most reported patients, often with hypogonadism and cardiomyopathy; heart failure is the main cause of death. Phlebotomy started before organ damage prevents most complications.',
  table: {
    caption: 'Iron overload and organ involvement',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'cases', label: 'Reported in published biallelic cases (%)' } ],
    rows: [
      {
        id: 'onset',
        name: 'Onset at or before age 30 years',
        women: { cases: '75.2%' },
        men: { cases: '75.2%' }
      },
      { id: 'hypogonadism', name: 'Hypogonadism', women: { cases: '59.8%' }, men: { cases: '59.8%' } },
      { id: 'fibrosis', name: 'Liver fibrosis', women: { cases: '36.8%' }, men: { cases: '36.8%' } },
      { id: 'cardiomyopathy', name: 'Cardiomyopathy', women: { cases: '34.2%' }, men: { cases: '34.2%' } },
      {
        id: 'diabetes',
        name: 'Glucose intolerance or diabetes',
        women: { cases: '30.8%' },
        men: { cases: '30.8%' }
      },
      { id: 'arthropathy', name: 'Arthropathy', women: { cases: '27.4%' }, men: { cases: '27.4%' } },
      { id: 'cirrhosis', name: 'Cirrhosis', women: { cases: '23.9%' }, men: { cases: '23.9%' } },
      {
        id: 'liver-cancer',
        name: 'Primary liver cancer',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'death',
        name: 'Death during reported follow-up',
        women: { cases: '12.5%' },
        men: { cases: '12.5%' }
      }
    ],
    note: '117 published biallelic cases (2019 review); death among 40 with outcome data. Skewed to severe disease, so not penetrance. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [
      'Systematic review of 132 people with HJV variants, 117 biallelic (89 homozygous); findings may be underreported, and no CIs or sex-specific figures are published. Biallelic cases: median age 25 years at diagnosis (IQR 20–32) and 21.5 years at presentation (IQR 18–28); median ferritin 3542 µg/L (IQR 2270–5293); median transferrin saturation 94% (IQR 90–100%); 52.1% men; 83.8% European ancestry.'
    ],
    sections: [
      {
        title: 'Onset at or before age 30 years',
        rows: [
          {
            label: 'Women',
            text: '75.2% (88 of 117; sexes pooled). Early in 91.3% of homozygotes with exon 2–3 variants and 66.0% with exon 4 variants. Later-onset, milder disease is reported, mainly from Asia and Europe.'
          },
          {
            label: 'Men',
            text: '75.2% (88 of 117; sexes pooled). Early in 91.3% of homozygotes with exon 2–3 variants and 66.0% with exon 4 variants. Later-onset, milder disease is reported, mainly from Asia and Europe.'
          }
        ],
        sources: [ 'hjvKong', 'hjvEasl', 'hjvBioiron' ]
      },
      {
        title: 'Hypogonadism',
        rows: [
          {
            label: 'Women',
            text: '59.8% (70 of 117; sexes pooled), usually hypogonadotropic. Among probands: European ancestry 71.1% (59 of 83) versus East Asian 30.8% (4 of 13); early-onset 75.0% (54 of 72) versus late-onset 36.0% (9 of 25); missense 72.6% versus nonsense 35.7%.'
          },
          {
            label: 'Men',
            text: '59.8% (70 of 117; sexes pooled), usually hypogonadotropic. Among probands: European ancestry 71.1% (59 of 83) versus East Asian 30.8% (4 of 13); early-onset 75.0% (54 of 72) versus late-onset 36.0% (9 of 25); missense 72.6% versus nonsense 35.7%.'
          }
        ],
        sources: [ 'hjvKong', 'hjvEasl' ]
      },
      {
        title: 'Liver fibrosis',
        rows: [
          {
            label: 'Women',
            text: '36.8% (43 of 117; sexes pooled). Liver iron deposition 63.2%; abnormal liver tests 33.3%; 53.0% biopsied.'
          },
          {
            label: 'Men',
            text: '36.8% (43 of 117; sexes pooled). Liver iron deposition 63.2%; abnormal liver tests 33.3%; 53.0% biopsied.'
          }
        ],
        sources: [ 'hjvKong' ]
      },
      {
        title: 'Cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: '34.2% (40 of 117; sexes pooled). Among probands: European ancestry 34.9% (29 of 83), East Asian 53.8% (7 of 13; not significant). Early diastolic dysfunction, possibly asymptomatic, may progress to dilated cardiomyopathy; heart block often needs a pacemaker; untreated, heart failure before age 30 years can lead to death or heart transplantation. Myocardial iron can precede dysfunction.'
          },
          {
            label: 'Men',
            text: '34.2% (40 of 117; sexes pooled). Among probands: European ancestry 34.9% (29 of 83), East Asian 53.8% (7 of 13; not significant). Early diastolic dysfunction, possibly asymptomatic, may progress to dilated cardiomyopathy; heart block often needs a pacemaker; untreated, heart failure before age 30 years can lead to death or heart transplantation. Myocardial iron can precede dysfunction.'
          }
        ],
        sources: [ 'hjvKong', 'hjvEasl' ]
      },
      {
        title: 'Glucose intolerance or diabetes',
        rows: [
          { label: 'Women', text: '30.8% (36 of 117; sexes pooled).' },
          { label: 'Men', text: '30.8% (36 of 117; sexes pooled).' }
        ],
        sources: [ 'hjvKong' ]
      },
      {
        title: 'Arthropathy',
        rows: [
          {
            label: 'Women',
            text: '27.4% (32 of 117; sexes pooled). Among probands: European ancestry 32.5% (27 of 83), East Asian none (0 of 13). The one outcome more common in HFE than in juvenile disease.'
          },
          {
            label: 'Men',
            text: '27.4% (32 of 117; sexes pooled). Among probands: European ancestry 32.5% (27 of 83), East Asian none (0 of 13). The one outcome more common in HFE than in juvenile disease.'
          }
        ],
        sources: [ 'hjvKong', 'hjvSandhu' ]
      },
      {
        title: 'Cirrhosis',
        rows: [
          { label: 'Women', text: '23.9% (28 of 117; sexes pooled).' },
          { label: 'Men', text: '23.9% (28 of 117; sexes pooled).' }
        ],
        sources: [ 'hjvKong' ]
      },
      {
        title: 'Primary liver cancer',
        rows: [
          { label: 'Women', text: 'Hepatocellular carcinoma reported occasionally; no frequency published.' },
          { label: 'Men', text: 'Hepatocellular carcinoma reported occasionally; no frequency published.' }
        ],
        sources: [ 'hjvGeneReviews' ]
      },
      {
        title: 'Death during reported follow-up',
        rows: [
          {
            label: 'Women',
            text: '12.5% (5 of 40 with outcome data; missing for 77; sexes pooled): three from heart failure and two from sepsis, all with prior cardiomyopathy. Heart disease is the main cause of death.'
          },
          {
            label: 'Men',
            text: '12.5% (5 of 40 with outcome data; missing for 77; sexes pooled): three from heart failure and two from sepsis, all with prior cardiomyopathy. Heart disease is the main cause of death.'
          }
        ],
        sources: [ 'hjvKong', 'hjvGeneReviews' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run iron studies and phlebotomy here; refer cardiac, endocrine, and iron-specialist review.',
      summary: 'Investigate the heart and pituitary at diagnosis even without symptoms.',
      steps: [
        {
          title: 'Establish iron status now',
          decision: 'At any age; treatment follows the measured iron phenotype, not the genotype.',
          actions: [
            [
              'Two variants reported',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance below.',
              [ 'hjvGeneReviews', 'acmg' ]
            ],
            [
              'At diagnosis',
              'Check morning transferrin saturation (%), serum ferritin (µg/L), full blood count, ALT, and AST. Do not measure hepcidin.',
              [ 'hjvEasl', 'hjvGeneReviews' ]
            ],
            [
              'Transferrin saturation above 45% and ferritin above 200 µg/L',
              'Confirm and grade overload with liver MRI iron quantification (R2* or T2*). Confirmed overload is enough to start phlebotomy.',
              [ 'hjvEasl', 'hjvBioiron', 'hjvApasl' ]
            ],
            [
              'Iron studies normal',
              'No phlebotomy. Repeat transferrin saturation and ferritin yearly; later-onset, milder disease is reported.',
              [ 'hjvGeneReviews', 'hjvEasl' ]
            ],
            [
              'Raised ferritin with normal transferrin saturation, or alcohol excess, fatty liver, or inflammation',
              'Address the cofactor and confirm iron loading by MRI first.',
              [ 'hjvEasl' ]
            ],
            [
              'Confirmed iron overload',
              'Discuss with an iron-disorders specialist, who also confirms the variant interpretation.',
              [ 'hjvEasl', 'hjvApasl' ]
            ]
          ]
        },
        {
          title: 'Run phlebotomy to target, lifelong',
          decision: 'Order through a blood centre; track hemoglobin and ferritin against target.',
          actions: [
            [
              'Overload confirmed, no severe cardiac disease',
              'Remove one unit (400–500 mL, about 200–250 mg iron) weekly, or every 2 weeks for tolerance. Reduce frequency if hemoglobin is below 12 g/dL; pause below 11 g/dL.',
              [ 'hjvEasl', 'hjvGeneReviews', 'ironReferral' ]
            ],
            [
              'Induction',
              'Check ferritin every 4 sessions until below 200 µg/L, then every 1–2 sessions. Stop at ferritin about 50 µg/L, not lower.',
              [ 'hjvEasl', 'hjvGeneReviews' ]
            ],
            [
              'Maintenance',
              'Keep ferritin at 50–100 µg/L; check ferritin and transferrin saturation every 6 months for life (GeneReviews: every 6–12 months), and ALT and AST every 6–12 months.',
              [ 'hjvEasl', 'hjvGeneReviews' ]
            ],
            [
              'All patients',
              'No iron or vitamin C supplements, alcohol, or raw shellfish or marine fish; keep wounds out of seawater (Vibrio vulnificus).',
              [ 'hjvGeneReviews', 'hjvEasl' ]
            ]
          ]
        },
        {
          title: 'Refer for cardiac evaluation',
          decision: 'Involvement can precede symptoms; do not delay iron removal for it.',
          actions: [
            [
              'At diagnosis',
              'Arrange ECG, Holter ECG, echocardiography, and cardiac MRI with myocardial iron quantification (T2* or R2*); refer to cardiology.',
              [ 'hjvEasl' ]
            ],
            [
              'Heart failure, arrhythmia, heart block, or myocardial iron',
              'Refer also to hematology or an iron-disorders centre for intensive iron removal, which can prevent, improve, or reverse iron cardiomyopathy.',
              [ 'hjvEasl', 'ironReferral', 'hjvGeneReviews' ]
            ],
            [
              'Follow-up',
              'Cardiology sets repeat imaging; Holter ECG for arrhythmia.',
              [ 'hjvEasl', 'hjvGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Escalate iron removal when needed',
          decision: 'Chelation is prescribed only by experienced clinicians.',
          actions: [
            [
              'Severe disease, life-threatening cardiac iron, phlebotomy not tolerated, anemia, or poor venous access',
              'Refer to hematology or an iron-disorders centre. Erythrocytapheresis may be needed in severe disease, especially during induction. Chelation (deferoxamine, or off-label deferasirox or deferiprone) is used alone, combined, or sequenced with phlebotomy; deferiprone plus deferoxamine has been described for cardiac iron.',
              [ 'hjvEasl', 'ironReferral', 'hjvGeneReviews' ]
            ],
            [
              'On chelation',
              'With deferasirox: liver and kidney function monthly; hearing and eye review at baseline and yearly. Do not use deferasirox with advanced liver disease. With deferiprone: absolute neutrophil count before starting, then weekly for the first 6 months, every 2 weeks for the next 6 months, and every 2–4 weeks after 1 year (agranulocytosis risk); interrupt if the count falls below 1.5 × 10⁹/L or infection develops. The prescribing centre manages this.',
              [ 'hjvEasl', 'hjvFerriprox' ]
            ]
          ]
        },
        {
          title: 'Refer for endocrine evaluation',
          decision: 'Endocrinology owns hormone replacement and fertility.',
          actions: [
            [
              'At diagnosis and every 12 months',
              'Check LH, FSH, estradiol, vitamin D, and calcium; thyroid, adrenal, and parathyroid function if symptoms suggest.',
              [ 'hjvGeneReviews', 'hjvEasl' ]
            ],
            [
              'Low gonadotropins and sex hormones, delayed puberty, amenorrhea, or low libido',
              'Refer to endocrinology for hormone replacement (cyclical estrogen and progesterone) and early fertility planning, including oocyte cryopreservation.',
              [ 'hjvGeneReviews', 'hjvEasl', 'hjvReproduction' ]
            ],
            [
              'Every 6–12 months',
              'Fasting glucose and HbA1c (%); treat diabetes by standard care.',
              [ 'hjvGeneReviews' ]
            ],
            [ 'Every 24 months', 'DXA bone density, sooner as needed.', [ 'hjvGeneReviews' ] ]
          ]
        },
        {
          title: 'Stage the liver',
          decision: 'Fibrosis stage decides liver cancer surveillance, which hepatology owns.',
          actions: [
            [
              'At diagnosis',
              'Assess fibrosis non-invasively, usually by transient elastography; stiffness of 6.4 kPa or less rules out advanced fibrosis.',
              [ 'hjvEasl' ]
            ],
            [
              'Ferritin above 1000 µg/L, raised ALT or AST, hepatomegaly, or stiffness above 6.4 kPa',
              'Refer to hepatology to stage fibrosis and exclude cirrhosis.',
              [ 'ironReferral', 'hjvEasl' ]
            ],
            [
              'Cirrhosis',
              'Liver ultrasound every 6 months, with or without alpha-fetoprotein, continuing after iron depletion.',
              [ 'hjvEasl', 'hjvGeneReviews', 'ironReferral' ]
            ],
            [
              'Advanced fibrosis (F3)',
              'The same 6-monthly surveillance is suggested; hepatology decides.',
              [ 'hjvEasl', 'hjvGeneReviews' ]
            ],
            [
              'Maintenance without cirrhosis',
              'Abdominal ultrasound and elastography every 12–24 months.',
              [ 'hjvGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy and test relatives',
          decision: 'Test siblings early; treatment before organ damage prevents most complications.',
          actions: [
            [
              'Planning pregnancy',
              'Arrange preconception review with maternal-fetal medicine, endocrinology, and cardiology. Avoid iron deficiency before conception. Avoid chelation in pregnancy where possible: stop deferiprone before conception (fetal harm in animal studies; effective contraception during treatment and for at least 6 months after the last dose), and plan any iron removal in pregnancy with the iron-disorders centre and maternal-fetal medicine.',
              [ 'hjvGeneReviews', 'hjvEasl', 'hjvFerriprox' ]
            ],
            [
              'Joint pain',
              'Treat arthropathy with analgesics and NSAIDs; it responds unreliably to phlebotomy.',
              [ 'hjvGeneReviews', 'hjvEasl' ]
            ],
            [
              'Siblings',
              'Each full sibling has a 25% chance. Offer targeted HJV testing with transferrin saturation and ferritin early. GeneReviews includes younger siblings, with yearly iron studies from early childhood if affected; EASL addresses adult first-degree relatives.',
              [ 'hjvGeneReviews', 'hjvEasl' ]
            ],
            [
              'Partner and children',
              'Children are carriers. Offer partner carrier testing before pregnancy: if the partner carries an HJV variant, each child has a 50% chance of being affected.',
              [ 'hjvGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Run iron studies and phlebotomy here; refer cardiac, endocrine, and iron-specialist review.',
      summary: 'Investigate the heart and pituitary at diagnosis even without symptoms.',
      steps: [
        {
          title: 'Establish iron status now',
          decision: 'At any age; treatment follows the measured iron phenotype, not the genotype.',
          actions: [
            [
              'Two variants reported',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance below.',
              [ 'hjvGeneReviews', 'acmg' ]
            ],
            [
              'At diagnosis',
              'Check morning transferrin saturation (%), serum ferritin (µg/L), full blood count, ALT, and AST. Do not measure hepcidin.',
              [ 'hjvEasl', 'hjvGeneReviews' ]
            ],
            [
              'Transferrin saturation above 45% and ferritin above 300 µg/L',
              'Confirm and grade overload with liver MRI iron quantification (R2* or T2*). Confirmed overload is enough to start phlebotomy.',
              [ 'hjvEasl', 'hjvBioiron', 'hjvApasl' ]
            ],
            [
              'Iron studies normal',
              'No phlebotomy. Repeat transferrin saturation and ferritin yearly; later-onset, milder disease is reported.',
              [ 'hjvGeneReviews', 'hjvEasl' ]
            ],
            [
              'Raised ferritin with normal transferrin saturation, or alcohol excess, fatty liver, or inflammation',
              'Address the cofactor and confirm iron loading by MRI first.',
              [ 'hjvEasl' ]
            ],
            [
              'Confirmed iron overload',
              'Discuss with an iron-disorders specialist, who also confirms the variant interpretation.',
              [ 'hjvEasl', 'hjvApasl' ]
            ]
          ]
        },
        {
          title: 'Run phlebotomy to target, lifelong',
          decision: 'Order through a blood centre; track hemoglobin and ferritin against target.',
          actions: [
            [
              'Overload confirmed, no severe cardiac disease',
              'Remove one unit (400–500 mL, about 200–250 mg iron) weekly, or every 2 weeks for tolerance. Reduce frequency if hemoglobin is below 12 g/dL; pause below 11 g/dL.',
              [ 'hjvEasl', 'hjvGeneReviews', 'ironReferral' ]
            ],
            [
              'Induction',
              'Check ferritin every 4 sessions until below 200 µg/L, then every 1–2 sessions. Stop at ferritin about 50 µg/L, not lower.',
              [ 'hjvEasl', 'hjvGeneReviews' ]
            ],
            [
              'Maintenance',
              'Keep ferritin at 50–100 µg/L; check ferritin and transferrin saturation every 6 months for life (GeneReviews: every 6–12 months), and ALT and AST every 6–12 months.',
              [ 'hjvEasl', 'hjvGeneReviews' ]
            ],
            [
              'All patients',
              'No iron or vitamin C supplements, alcohol, or raw shellfish or marine fish; keep wounds out of seawater (Vibrio vulnificus).',
              [ 'hjvGeneReviews', 'hjvEasl' ]
            ]
          ]
        },
        {
          title: 'Refer for cardiac evaluation',
          decision: 'Involvement can precede symptoms; do not delay iron removal for it.',
          actions: [
            [
              'At diagnosis',
              'Arrange ECG, Holter ECG, echocardiography, and cardiac MRI with myocardial iron quantification (T2* or R2*); refer to cardiology.',
              [ 'hjvEasl' ]
            ],
            [
              'Heart failure, arrhythmia, heart block, or myocardial iron',
              'Refer also to hematology or an iron-disorders centre for intensive iron removal, which can prevent, improve, or reverse iron cardiomyopathy.',
              [ 'hjvEasl', 'ironReferral', 'hjvGeneReviews' ]
            ],
            [
              'Follow-up',
              'Cardiology sets repeat imaging; Holter ECG for arrhythmia.',
              [ 'hjvEasl', 'hjvGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Escalate iron removal when needed',
          decision: 'Chelation is prescribed only by experienced clinicians.',
          actions: [
            [
              'Severe disease, life-threatening cardiac iron, phlebotomy not tolerated, anemia, or poor venous access',
              'Refer to hematology or an iron-disorders centre. Erythrocytapheresis may be needed in severe disease, especially during induction. Chelation (deferoxamine, or off-label deferasirox or deferiprone) is used alone, combined, or sequenced with phlebotomy; deferiprone plus deferoxamine has been described for cardiac iron.',
              [ 'hjvEasl', 'ironReferral', 'hjvGeneReviews' ]
            ],
            [
              'On chelation',
              'With deferasirox: liver and kidney function monthly; hearing and eye review at baseline and yearly. Do not use deferasirox with advanced liver disease. With deferiprone: absolute neutrophil count before starting, then weekly for the first 6 months, every 2 weeks for the next 6 months, and every 2–4 weeks after 1 year (agranulocytosis risk); interrupt if the count falls below 1.5 × 10⁹/L or infection develops. The prescribing centre manages this.',
              [ 'hjvEasl', 'hjvFerriprox' ]
            ]
          ]
        },
        {
          title: 'Refer for endocrine evaluation',
          decision: 'Endocrinology owns hormone replacement and fertility.',
          actions: [
            [
              'At diagnosis and every 12 months',
              'Check LH, FSH, testosterone, vitamin D, and calcium; thyroid, adrenal, and parathyroid function if symptoms suggest.',
              [ 'hjvGeneReviews', 'hjvEasl' ]
            ],
            [
              'Low gonadotropins and sex hormones, delayed puberty, erectile dysfunction, or low libido',
              'Refer to endocrinology for hormone replacement (testosterone) and early fertility planning, including sperm cryopreservation.',
              [ 'hjvGeneReviews', 'hjvEasl', 'hjvReproduction' ]
            ],
            [
              'Every 6–12 months',
              'Fasting glucose and HbA1c (%); treat diabetes by standard care.',
              [ 'hjvGeneReviews' ]
            ],
            [ 'Every 24 months', 'DXA bone density, sooner as needed.', [ 'hjvGeneReviews' ] ]
          ]
        },
        {
          title: 'Stage the liver',
          decision: 'Fibrosis stage decides liver cancer surveillance, which hepatology owns.',
          actions: [
            [
              'At diagnosis',
              'Assess fibrosis non-invasively, usually by transient elastography; stiffness of 6.4 kPa or less rules out advanced fibrosis.',
              [ 'hjvEasl' ]
            ],
            [
              'Ferritin above 1000 µg/L, raised ALT or AST, hepatomegaly, or stiffness above 6.4 kPa',
              'Refer to hepatology to stage fibrosis and exclude cirrhosis.',
              [ 'ironReferral', 'hjvEasl' ]
            ],
            [
              'Cirrhosis',
              'Liver ultrasound every 6 months, with or without alpha-fetoprotein, continuing after iron depletion.',
              [ 'hjvEasl', 'hjvGeneReviews', 'ironReferral' ]
            ],
            [
              'Advanced fibrosis (F3)',
              'The same 6-monthly surveillance is suggested; hepatology decides.',
              [ 'hjvEasl', 'hjvGeneReviews' ]
            ],
            [
              'Maintenance without cirrhosis',
              'Abdominal ultrasound and elastography every 12–24 months.',
              [ 'hjvGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Test partner and relatives',
          decision: 'Test siblings early; treatment before organ damage prevents most complications.',
          actions: [
            [
              'Joint pain',
              'Treat arthropathy with analgesics and NSAIDs; it responds unreliably to phlebotomy.',
              [ 'hjvGeneReviews', 'hjvEasl' ]
            ],
            [
              'Siblings',
              'Each full sibling has a 25% chance. Offer targeted HJV testing with transferrin saturation and ferritin early. GeneReviews includes younger siblings, with yearly iron studies from early childhood if affected; EASL addresses adult first-degree relatives.',
              [ 'hjvGeneReviews', 'hjvEasl' ]
            ],
            [
              'Partner and children',
              'Children are carriers. Offer partner carrier testing before pregnancy: if the partner carries an HJV variant, each child has a 50% chance of being affected.',
              [ 'hjvGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: null,
  closingNote: 'If an iron or cardiology centre already treats the patient, confirm ferritin target, cardiac iron, and liver stage, and keep one plan.',
  details: [
    {
      title: 'What treatment changes',
      text: 'Early phlebotomy to iron depletion sharply reduces morbidity and mortality. Established hypogonadism usually needs lifelong hormone replacement.',
      sources: [ 'hjvGeneReviews', 'hjvEasl' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive, autosomal recessive (July 2025). Classed as non-HFE hemochromatosis with HAMP, TFR2, and gain-of-function SLC40A1.',
      sources: [ 'hjvClingen', 'hjvBioiron' ]
    },
    {
      title: 'Variant and ancestry effects',
      text: 'p.Gly320Val is the most common variant (45 unrelated probands, all European ancestry). Later-onset, milder disease treated by phlebotomy alone suggests modifiers or less damaging variants; genotype alone does not set the pace.',
      sources: [ 'hjvKong', 'hjvEasl' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'A carrier state; this plan does not apply and no guideline recommends monitoring or treatment. Iron overload is rare: 15 published single-variant cases (median ferritin 444 µg/L), 10 with a variant in another iron gene, suggesting digenic disease, which needs strict proof of pathogenicity. Check iron studies under usual care; refer to an iron-disorders specialist if transferrin saturation and ferritin are raised or the patient also carries HFE C282Y. If a partner also carries an HJV variant, each child has a 25% chance of juvenile hemochromatosis; offer partner carrier testing when planning a pregnancy.',
    sources: [ 'hjvKong', 'hjvBioiron', 'hjvEasl', 'hjvGeneReviews' ]
  },
  notes: [
    'Table figures are shares of published case reports, the only data that exist for this condition. They are biased toward severe disease, do not describe a cohort followed from birth, and are not remaining risk at the patient’s current age. An unestablished figure does not mean zero risk.',
    'Guidance follows EASL 2022 for diagnosis, cardiac evaluation, phlebotomy targets, chelation, and liver staging, with GeneReviews (HAMP- and HJV-Related Hemochromatosis, revised December 2025) for endocrine, bone, and pregnancy surveillance and BSH 2018 for the hepatology referral threshold. They differ: BSH aims for ferritin of 20–30 µg/L during induction and below 50 µg/L in maintenance; GeneReviews checks ferritin every 4–8 sessions during induction; EASL addresses testing of adult first-degree relatives while GeneReviews tests siblings as early as possible. APASL 2023 recommends HFE and non-HFE gene testing for anyone with iron overload before age 30 years.',
    'Read secondhand or in part: GeneReviews was read as its Europe PMC summary because NCBI Bookshelf showed a bot check. Sandhu et al. (2018) was read as the abstract only. Kong et al. (2019), BIOIRON (2022), and APASL (2023) were read in full text as served by PMC, which truncated the end of each article; the EASL guideline was read in full and BSH 2018 as the published PDF. ACG 2019 was not used: it addresses HFE disease and says little about juvenile forms.',
    'Data come mostly from patients of European ancestry; East Asian patients may differ in phenotype.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'hjvKong', 'hjvEasl', 'hjvGeneReviews', 'ironReferral', 'hjvApasl', 'hjvSandhu' ],
  sources: {
    hjvEasl: {
      title: 'EASL Clinical Practice Guidelines on haemochromatosis',
      label: 'EASL · Haemochromatosis 2022',
      url: 'https://easl.eu/wp-content/uploads/2022/06/PIIS01688278220021121.pdf',
      type: 'European clinical practice guideline',
      note: 'J Hepatol 2022;77:479–502. Juvenile forms: cardiomyopathy and pituitary hypogonadism, heart failure before age 30 years if untreated, cardiac investigation with myocardial iron MRI for all patients (strong), phlebotomy as treatment of choice with chelation when manifestations are severe; phlebotomy targets of 50 µg/L (induction) and 50–100 µg/L (maintenance); fibrosis staging and liver cancer surveillance; testing of adult first-degree relatives.'
    },
    hjvGeneReviews: {
      title: 'HAMP- and HJV-Related Hemochromatosis',
      label: 'GeneReviews · Mariani, Bertola, Piperno 2025',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1170/',
      type: 'Clinical reference',
      note: 'Onset in the first to third decades, equal sex distribution, cardiac disease as the main cause of death; phlebotomy to ferritin about 50 µg/L, chelation when phlebotomy is contraindicated or iron overload is severe; endocrine, bone, liver, and cardiac surveillance intervals; agents to avoid; sibling evaluation and pregnancy management. Read as the Europe PMC summary.'
    },
    hjvKong: {
      title: 'Genotypic and phenotypic spectra of hemojuvelin mutations in primary hemochromatosis patients: a systematic review',
      label: 'Kong et al. · Orphanet J Rare Dis 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6615163/',
      type: 'Systematic review of case reports',
      note: '132 published HJV cases (117 biallelic): frequencies of each complication, age at diagnosis, iron indices, ancestry and genotype effects, and single-variant cases.'
    },
    hjvSandhu: {
      title: 'Phenotypic analysis of hemochromatosis subtypes reveals variations in severity of iron overload and clinical disease',
      label: 'Sandhu et al. · Blood 2018',
      url: 'https://doi.org/10.1182/blood-2018-02-830562',
      type: 'Systematic review of case reports',
      note: '156 non-HFE cases compared with 984 HFE C282Y homozygotes: HJV and HAMP disease earliest and most severe, with cardiomyopathy and hypogonadism prevalent; arthropathy more common in HFE disease. Read as abstract.'
    },
    hjvBioiron: {
      title: 'Hemochromatosis classification: update and recommendations by the BIOIRON Society',
      label: 'Girelli et al. · Blood 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11022970/',
      type: 'International consensus',
      note: 'Classifies HJV disease as non-HFE hemochromatosis; onset often before age 30 years with cardiac and endocrine involvement; a non-HFE diagnosis with MRI-confirmed overload is enough to start phlebotomy outside specialist centres; criteria for digenic inheritance.'
    },
    hjvApasl: {
      title: 'Clinical practice guidelines on hemochromatosis: Asian Pacific Association for the Study of the Liver',
      label: 'APASL · Hemochromatosis 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10224841/',
      type: 'Asia-Pacific clinical practice guideline',
      note: 'Hepatol Int 2023. Iron overload before age 30 years should prompt HFE and non-HFE gene testing; unexplained proven iron overload should be evaluated by a specialist in iron disorders (both strong).'
    },
    hjvReproduction: {
      title: 'Iron overload disorders in adults: a comprehensive review of gonadal function, reproductive, and sexual health',
      label: 'Hum Reprod Update · 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13538717/',
      type: 'Narrative review',
      note: 'Hormone testing for hypogonadism in iron overload, timely puberty induction, and early sperm or oocyte cryopreservation; general iron overload guidance rather than HJV-specific.'
    },
    hjvFerriprox: {
      title: 'FERRIPROX (deferiprone) prescribing information',
      label: 'FDA label · Ferriprox 2026',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=946718ff-df43-1baa-74d1-e5bcfbe8ad86',
      type: 'Drug label',
      note: 'Revised January 2026. Boxed warning for agranulocytosis and neutropenia; ANC weekly for 6 months, every 2 weeks for the next 6 months, then every 2–4 weeks; interrupt below 1.5 × 10⁹/L; can cause fetal harm, with contraception during treatment and for at least 6 months after the last dose.'
    },
    hjvClingen: {
      title: 'ClinGen gene-disease validity: HJV and hemochromatosis type 2A',
      label: 'ClinGen · Definitive AR 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_75f1b8de-7c82-4cb1-923a-8fb8827c8b15-2025-07-11T070000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal recessive, General Inborn Errors of Metabolism Gene Curation Expert Panel, July 11, 2025.'
    }
  }
};
