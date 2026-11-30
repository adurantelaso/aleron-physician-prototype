// HAMP, biallelic (juvenile hemochromatosis type 2B, hepcidin deficiency).
// One copy is a carrier state; covered in "If one copy is affected".
// HAMP disease is the rarest hemochromatosis form: no HAMP-specific frequencies are available from the sources read.
export default {
  symbol: 'HAMP',
  meta: {
    full: 'hepcidin antimicrobial peptide',
    sub: 'Juvenile hemochromatosis',
    tags: 'Iron overload Hemochromatosis Juvenile hemochromatosis type 2B hepcidin ferritin transferrin saturation phlebotomy chelation cardiomyopathy heart failure arrhythmia hypogonadism hypogonadotropic amenorrhea diabetes cirrhosis liver fibrosis liver cancer autosomal recessive carrier digenic'
  },
  genotype: 'Biallelic',
  summary: 'Little or no hepcidin means iron loads fast and early, typically from the first to third decades, with hypogonadism and cardiomyopathy as leading complications and heart disease as the main cause of death. Phlebotomy started before organ damage prevents most complications.',
  table: {
    caption: 'Iron overload and organ involvement',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'cases', label: 'Reported in published biallelic cases (%)' } ],
    rows: [
      {
        id: 'onset',
        name: 'Onset at or before age 30 years',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'hypogonadism',
        name: 'Hypogonadism',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'cardiomyopathy',
        name: 'Cardiomyopathy',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'diabetes',
        name: 'Glucose intolerance or diabetes',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'liver',
        name: 'Liver fibrosis or cirrhosis',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      },
      {
        id: 'liver-cancer',
        name: 'Primary liver cancer',
        women: { cases: 'Not established' },
        men: { cases: 'Not established' }
      }
    ],
    note: 'No HAMP-specific frequency was found in the sources reviewed; a pooled review of published cases describes HAMP and HJV disease as clinically very similar. Rows are the outcomes guidelines describe. All rows pool both sexes; the sexes are affected equally.'
  },
  riskDetails: {
    notes: [
      'Described in very few families. A pooled analysis of published cases, including 11 HAMP cases as counted by EASL 2022, found HAMP and HJV disease phenotypically very similar and the most severe forms, with cardiomyopathy and hypogonadism particularly prevalent.'
    ],
    sections: [
      {
        title: 'Onset at or before age 30 years',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Often before age 30 years, overlapping later ages.' },
          { label: 'Men', text: 'Sexes pooled: Often before age 30 years, overlapping later ages.' }
        ],
        sources: [ 'hampGeneReviews', 'hampBioiron' ]
      },
      {
        title: 'Hypogonadism',
        rows: [
          {
            label: 'Women',
            text: 'Hypogonadotropic hypogonadism is one of the two most prevalent manifestations of HJV and HAMP disease.'
          },
          {
            label: 'Men',
            text: 'Hypogonadotropic hypogonadism is one of the two most prevalent manifestations of HJV and HAMP disease.'
          }
        ],
        sources: [ 'hampEasl', 'hampSandhu', 'hampGeneReviews' ]
      },
      {
        title: 'Cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Particularly prevalent. Untreated, heart failure can develop before age 30 years and lead to death or heart transplantation; heart block can occur without heart failure; myocardial iron can precede dysfunction. Heart disease is the main cause of death.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Particularly prevalent. Untreated, heart failure can develop before age 30 years and lead to death or heart transplantation; heart block can occur without heart failure; myocardial iron can precede dysfunction. Heart disease is the main cause of death.'
          }
        ],
        sources: [ 'hampEasl', 'hampGeneReviews' ]
      },
      {
        title: 'Glucose intolerance or diabetes',
        rows: [ { label: 'Women', text: 'A prominent feature.' }, { label: 'Men', text: 'A prominent feature.' } ],
        sources: [ 'hampGeneReviews' ]
      },
      {
        title: 'Liver fibrosis or cirrhosis',
        rows: [ { label: 'Women', text: 'A prominent feature.' }, { label: 'Men', text: 'A prominent feature.' } ],
        sources: [ 'hampGeneReviews' ]
      },
      {
        title: 'Primary liver cancer',
        rows: [
          { label: 'Women', text: 'Hepatocellular carcinoma reported occasionally in HAMP and HJV disease.' },
          { label: 'Men', text: 'Hepatocellular carcinoma reported occasionally in HAMP and HJV disease.' }
        ],
        sources: [ 'hampGeneReviews' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Run iron studies and phlebotomy here; refer cardiac, endocrine, and iron-specialist review.',
      summary: 'Investigate the heart and pituitary at diagnosis even without symptoms.',
      steps: [
        {
          title: 'Confirm both copies are affected',
          decision: 'Settle the genotype before applying this plan.',
          actions: [
            [
              'At result',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the one-copy guidance; iron studies still follow usual care.',
              [ 'hampGeneReviews', 'hampBioiron' ]
            ]
          ]
        },
        {
          title: 'Establish iron status now',
          decision: 'At any age; treatment follows the measured iron phenotype, not the genotype.',
          actions: [
            [
              'At diagnosis',
              'Check morning transferrin saturation (%), serum ferritin (µg/L), full blood count, ALT, and AST. Do not measure hepcidin.',
              [ 'hampEasl', 'hampGeneReviews' ]
            ],
            [
              'Transferrin saturation above 45% and ferritin above 200 µg/L',
              'Confirm and grade overload with liver MRI iron quantification (R2* or T2*). Confirmed overload is enough to start phlebotomy.',
              [ 'hampEasl', 'hampBioiron', 'hampApasl' ]
            ],
            [
              'Iron studies normal',
              'No phlebotomy. Repeat transferrin saturation and ferritin yearly.',
              [ 'hampGeneReviews' ]
            ],
            [
              'Raised ferritin with normal transferrin saturation, or alcohol excess, fatty liver, or inflammation',
              'Address the cofactor and confirm iron loading by MRI first.',
              [ 'hampEasl' ]
            ],
            [
              'Confirmed iron overload',
              'Discuss with an iron-disorders specialist, who also confirms the variant interpretation.',
              [ 'hampEasl', 'hampApasl' ]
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
              [ 'hampEasl', 'hampGeneReviews', 'ironReferral' ]
            ],
            [
              'Induction',
              'Check ferritin every 4 sessions until below 200 µg/L, then every 1–2 sessions. Stop at ferritin about 50 µg/L, not lower.',
              [ 'hampEasl', 'hampGeneReviews' ]
            ],
            [
              'Maintenance',
              'Keep ferritin at 50–100 µg/L; check ferritin and transferrin saturation every 6 months for life (GeneReviews: every 6–12 months), and ALT and AST every 6–12 months.',
              [ 'hampEasl', 'hampGeneReviews' ]
            ],
            [
              'All patients',
              'No iron or vitamin C supplements, alcohol, or raw shellfish or marine fish; keep wounds out of seawater (Vibrio vulnificus).',
              [ 'hampGeneReviews', 'hampEasl' ]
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
              [ 'hampEasl' ]
            ],
            [
              'Heart failure, arrhythmia, heart block, or myocardial iron',
              'Refer also to hematology or an iron-disorders centre for intensive iron removal, which can prevent, improve, or reverse iron cardiomyopathy.',
              [ 'hampEasl', 'ironReferral', 'hampGeneReviews' ]
            ],
            [
              'Follow-up',
              'Cardiology sets repeat imaging; Holter ECG for arrhythmia.',
              [ 'hampEasl', 'hampGeneReviews' ]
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
              [ 'hampEasl', 'ironReferral', 'hampGeneReviews' ]
            ],
            [
              'On chelation',
              'With deferasirox: liver and kidney function monthly; hearing and eye review at baseline and yearly. Do not use deferasirox with advanced liver disease. With deferiprone: absolute neutrophil count before starting, then weekly for the first 6 months, every 2 weeks for the next 6 months, and every 2–4 weeks after 1 year (agranulocytosis risk); interrupt if the count falls below 1.5 × 10⁹/L or infection develops. The prescribing centre manages this.',
              [ 'hampEasl', 'hampFerriprox' ]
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
              [ 'hampGeneReviews', 'hampEasl' ]
            ],
            [
              'Low gonadotropins and sex hormones, delayed puberty, amenorrhea, or low libido',
              'Refer to endocrinology for hormone replacement (cyclical estrogen and progesterone) and early fertility planning, including oocyte cryopreservation.',
              [ 'hampGeneReviews', 'hampEasl', 'hampReproduction' ]
            ],
            [
              'Every 6–12 months',
              'Fasting glucose and HbA1c (%); treat diabetes by standard care.',
              [ 'hampGeneReviews' ]
            ],
            [ 'Every 24 months', 'DXA bone density, sooner as needed.', [ 'hampGeneReviews' ] ]
          ]
        },
        {
          title: 'Stage the liver',
          decision: 'Fibrosis stage decides liver cancer surveillance, which hepatology owns.',
          actions: [
            [
              'At diagnosis',
              'Assess fibrosis non-invasively, usually by transient elastography; stiffness of 6.4 kPa or less rules out advanced fibrosis.',
              [ 'hampEasl' ]
            ],
            [
              'Ferritin above 1000 µg/L, raised ALT or AST, hepatomegaly, or stiffness above 6.4 kPa',
              'Refer to hepatology to stage fibrosis and exclude cirrhosis.',
              [ 'ironReferral', 'hampEasl' ]
            ],
            [
              'Cirrhosis',
              'Liver ultrasound every 6 months, with or without alpha-fetoprotein, continuing after iron depletion.',
              [ 'hampEasl', 'hampGeneReviews', 'ironReferral' ]
            ],
            [
              'Advanced fibrosis (F3)',
              'The same 6-monthly surveillance is suggested; hepatology decides.',
              [ 'hampEasl', 'hampGeneReviews' ]
            ],
            [
              'Maintenance without cirrhosis',
              'Abdominal ultrasound and elastography every 12–24 months.',
              [ 'hampGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy and test relatives',
          decision: 'Test siblings early; treatment before organ damage prevents most complications.',
          actions: [
            [
              'Planning pregnancy',
              'Arrange preconception review with maternal-fetal medicine, endocrinology, and cardiology. Avoid iron deficiency before conception. Avoid chelation in pregnancy; stop oral chelators before conception and plan iron removal with the iron-disorders centre and maternal-fetal medicine.',
              [ 'hampGeneReviews', 'hampEasl', 'hampFerriprox' ]
            ],
            [
              'Joint pain',
              'Treat arthropathy with analgesics and NSAIDs; it responds unreliably to phlebotomy.',
              [ 'hampGeneReviews', 'hampEasl' ]
            ],
            [
              'Siblings',
              'Each full sibling has a 25% chance. Offer targeted HAMP testing with transferrin saturation and ferritin early. GeneReviews includes younger siblings, with yearly iron studies from early childhood if affected; EASL addresses adult first-degree relatives.',
              [ 'hampGeneReviews', 'hampEasl' ]
            ],
            [
              'Partner and children',
              'Children are carriers. Offer partner carrier testing before pregnancy: if the partner carries a HAMP variant, each child has a 50% chance of being affected.',
              [ 'hampGeneReviews' ]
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
          title: 'Confirm both copies are affected',
          decision: 'Settle the genotype before applying this plan.',
          actions: [
            [
              'At result',
              'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the one-copy guidance; iron studies still follow usual care.',
              [ 'hampGeneReviews', 'hampBioiron' ]
            ]
          ]
        },
        {
          title: 'Establish iron status now',
          decision: 'At any age; treatment follows the measured iron phenotype, not the genotype.',
          actions: [
            [
              'At diagnosis',
              'Check morning transferrin saturation (%), serum ferritin (µg/L), full blood count, ALT, and AST. Do not measure hepcidin.',
              [ 'hampEasl', 'hampGeneReviews' ]
            ],
            [
              'Transferrin saturation above 45% and ferritin above 300 µg/L',
              'Confirm and grade overload with liver MRI iron quantification (R2* or T2*). Confirmed overload is enough to start phlebotomy.',
              [ 'hampEasl', 'hampBioiron', 'hampApasl' ]
            ],
            [
              'Iron studies normal',
              'No phlebotomy. Repeat transferrin saturation and ferritin yearly.',
              [ 'hampGeneReviews' ]
            ],
            [
              'Raised ferritin with normal transferrin saturation, or alcohol excess, fatty liver, or inflammation',
              'Address the cofactor and confirm iron loading by MRI first.',
              [ 'hampEasl' ]
            ],
            [
              'Confirmed iron overload',
              'Discuss with an iron-disorders specialist, who also confirms the variant interpretation.',
              [ 'hampEasl', 'hampApasl' ]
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
              [ 'hampEasl', 'hampGeneReviews', 'ironReferral' ]
            ],
            [
              'Induction',
              'Check ferritin every 4 sessions until below 200 µg/L, then every 1–2 sessions. Stop at ferritin about 50 µg/L, not lower.',
              [ 'hampEasl', 'hampGeneReviews' ]
            ],
            [
              'Maintenance',
              'Keep ferritin at 50–100 µg/L; check ferritin and transferrin saturation every 6 months for life (GeneReviews: every 6–12 months), and ALT and AST every 6–12 months.',
              [ 'hampEasl', 'hampGeneReviews' ]
            ],
            [
              'All patients',
              'No iron or vitamin C supplements, alcohol, or raw shellfish or marine fish; keep wounds out of seawater (Vibrio vulnificus).',
              [ 'hampGeneReviews', 'hampEasl' ]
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
              [ 'hampEasl' ]
            ],
            [
              'Heart failure, arrhythmia, heart block, or myocardial iron',
              'Refer also to hematology or an iron-disorders centre for intensive iron removal, which can prevent, improve, or reverse iron cardiomyopathy.',
              [ 'hampEasl', 'ironReferral', 'hampGeneReviews' ]
            ],
            [
              'Follow-up',
              'Cardiology sets repeat imaging; Holter ECG for arrhythmia.',
              [ 'hampEasl', 'hampGeneReviews' ]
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
              [ 'hampEasl', 'ironReferral', 'hampGeneReviews' ]
            ],
            [
              'On chelation',
              'With deferasirox: liver and kidney function monthly; hearing and eye review at baseline and yearly. Do not use deferasirox with advanced liver disease. With deferiprone: absolute neutrophil count before starting, then weekly for the first 6 months, every 2 weeks for the next 6 months, and every 2–4 weeks after 1 year (agranulocytosis risk); interrupt if the count falls below 1.5 × 10⁹/L or infection develops. The prescribing centre manages this.',
              [ 'hampEasl', 'hampFerriprox' ]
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
              [ 'hampGeneReviews', 'hampEasl' ]
            ],
            [
              'Low gonadotropins and sex hormones, delayed puberty, erectile dysfunction, or low libido',
              'Refer to endocrinology for hormone replacement (testosterone) and early fertility planning, including sperm cryopreservation.',
              [ 'hampGeneReviews', 'hampEasl', 'hampReproduction' ]
            ],
            [
              'Every 6–12 months',
              'Fasting glucose and HbA1c (%); treat diabetes by standard care.',
              [ 'hampGeneReviews' ]
            ],
            [ 'Every 24 months', 'DXA bone density, sooner as needed.', [ 'hampGeneReviews' ] ]
          ]
        },
        {
          title: 'Stage the liver',
          decision: 'Fibrosis stage decides liver cancer surveillance, which hepatology owns.',
          actions: [
            [
              'At diagnosis',
              'Assess fibrosis non-invasively, usually by transient elastography; stiffness of 6.4 kPa or less rules out advanced fibrosis.',
              [ 'hampEasl' ]
            ],
            [
              'Ferritin above 1000 µg/L, raised ALT or AST, hepatomegaly, or stiffness above 6.4 kPa',
              'Refer to hepatology to stage fibrosis and exclude cirrhosis.',
              [ 'ironReferral', 'hampEasl' ]
            ],
            [
              'Cirrhosis',
              'Liver ultrasound every 6 months, with or without alpha-fetoprotein, continuing after iron depletion.',
              [ 'hampEasl', 'hampGeneReviews', 'ironReferral' ]
            ],
            [
              'Advanced fibrosis (F3)',
              'The same 6-monthly surveillance is suggested; hepatology decides.',
              [ 'hampEasl', 'hampGeneReviews' ]
            ],
            [
              'Maintenance without cirrhosis',
              'Abdominal ultrasound and elastography every 12–24 months.',
              [ 'hampGeneReviews' ]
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
              [ 'hampGeneReviews', 'hampEasl' ]
            ],
            [
              'Siblings',
              'Each full sibling has a 25% chance. Offer targeted HAMP testing with transferrin saturation and ferritin early. GeneReviews includes younger siblings, with yearly iron studies from early childhood if affected; EASL addresses adult first-degree relatives.',
              [ 'hampGeneReviews', 'hampEasl' ]
            ],
            [
              'Partner and children',
              'Children are carriers. Offer partner carrier testing before pregnancy: if the partner carries a HAMP variant, each child has a 50% chance of being affected.',
              [ 'hampGeneReviews' ]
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
      sources: [ 'hampGeneReviews', 'hampEasl' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive, autosomal recessive (October 2025). Classed as non-HFE hemochromatosis with HJV, TFR2, and gain-of-function SLC40A1; rarer than HJV disease.',
      sources: [ 'hampClingen', 'hampBioiron', 'ironReferral' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'A carrier state; this plan does not apply and no guideline recommends monitoring or treatment. Digenic hemochromatosis, such as HFE C282Y with one HAMP, HJV, or TFR2 variant, is recognized but needs strict proof of pathogenicity. Check iron studies under usual care; refer to an iron-disorders specialist if transferrin saturation and ferritin are raised or the patient also carries C282Y. If a partner also carries a HAMP variant, each child has a 25% chance of juvenile hemochromatosis; offer partner carrier testing when planning a pregnancy.',
    sources: [ 'hampBioiron', 'hampEasl', 'hampGeneReviews' ]
  },
  notes: [
    'No HAMP-specific frequency of any outcome was available in the sources read, so every table cell says Not established. That reflects missing data, not low risk: the guidelines treat HAMP and HJV disease as the most severe forms.',
    'Guidance follows EASL 2022 for diagnosis, cardiac evaluation, phlebotomy targets, chelation, and liver staging, with GeneReviews (HAMP- and HJV-Related Hemochromatosis, revised December 2025) for endocrine, bone, and pregnancy surveillance and BSH 2018 for the hepatology referral threshold. They differ: BSH aims for ferritin of 20–30 µg/L during induction and below 50 µg/L in maintenance; GeneReviews checks ferritin every 4–8 sessions during induction; EASL addresses testing of adult first-degree relatives while GeneReviews tests siblings as early as possible. APASL 2023 recommends HFE and non-HFE gene testing for anyone with iron overload before age 30 years.',
    'Read secondhand or in part: GeneReviews was read as its Europe PMC summary because NCBI Bookshelf showed a bot check. Sandhu et al. (2018) was read as the abstract only. BIOIRON (2022) and APASL (2023) were read in full text as served by PMC, which truncated the end of each article; the EASL guideline was read in full and BSH 2018 as the published PDF. ACG 2019 was not used: it addresses HFE disease and says little about juvenile forms.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'hampEasl', 'hampGeneReviews', 'ironReferral', 'hampApasl', 'hampSandhu' ],
  sources: {
    hampEasl: {
      title: 'EASL Clinical Practice Guidelines on haemochromatosis',
      label: 'EASL · Haemochromatosis 2022',
      url: 'https://easl.eu/wp-content/uploads/2022/06/PIIS01688278220021121.pdf',
      type: 'European clinical practice guideline',
      note: 'J Hepatol 2022;77:479–502. Cardiomyopathy and pituitary hypogonadism particularly prevalent in HJV and HAMP disease, heart failure before age 30 years if untreated, cardiac investigation with myocardial iron MRI for all juvenile patients (strong), phlebotomy as treatment of choice with chelation when manifestations are severe; phlebotomy targets of 50 µg/L (induction) and 50–100 µg/L (maintenance); fibrosis staging and liver cancer surveillance; testing of adult first-degree relatives.'
    },
    hampGeneReviews: {
      title: 'HAMP- and HJV-Related Hemochromatosis',
      label: 'GeneReviews · Mariani, Bertola, Piperno 2025',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1170/',
      type: 'Clinical reference',
      note: 'Onset in the first to third decades, equal sex distribution, cardiac disease as the main cause of death; phlebotomy to ferritin about 50 µg/L, chelation when phlebotomy is contraindicated or iron overload is severe; endocrine, bone, liver, and cardiac surveillance intervals; agents to avoid; sibling evaluation and pregnancy management. Read as the Europe PMC summary.'
    },
    hampSandhu: {
      title: 'Phenotypic analysis of hemochromatosis subtypes reveals variations in severity of iron overload and clinical disease',
      label: 'Sandhu et al. · Blood 2018',
      url: 'https://doi.org/10.1182/blood-2018-02-830562',
      type: 'Systematic review of case reports',
      note: '156 non-HFE cases (HJV, HAMP, or TFR2; the count of 11 HAMP cases comes from EASL 2022, not the abstract) compared with 984 HFE C282Y homozygotes: HAMP and HJV disease very similar, earliest and most severe, with cardiomyopathy and hypogonadism prevalent. Read as abstract.'
    },
    hampBioiron: {
      title: 'Hemochromatosis classification: update and recommendations by the BIOIRON Society',
      label: 'Girelli et al. · Blood 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11022970/',
      type: 'International consensus',
      note: 'Classifies HAMP disease as non-HFE hemochromatosis; onset often before age 30 years with cardiac and endocrine involvement; a non-HFE diagnosis with MRI-confirmed overload is enough to start phlebotomy outside specialist centres; criteria for digenic inheritance.'
    },
    hampApasl: {
      title: 'Clinical practice guidelines on hemochromatosis: Asian Pacific Association for the Study of the Liver',
      label: 'APASL · Hemochromatosis 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10224841/',
      type: 'Asia-Pacific clinical practice guideline',
      note: 'Hepatol Int 2023. Iron overload before age 30 years should prompt HFE and non-HFE gene testing; unexplained proven iron overload should be evaluated by a specialist in iron disorders (both strong).'
    },
    hampReproduction: {
      title: 'Iron overload disorders in adults: a comprehensive review of gonadal function, reproductive, and sexual health',
      label: 'Hum Reprod Update · 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13538717/',
      type: 'Narrative review',
      note: 'Hormone testing for hypogonadism in iron overload, timely puberty induction, and early sperm or oocyte cryopreservation; general iron overload guidance rather than HAMP-specific.'
    },
    hampFerriprox: {
      title: 'FERRIPROX (deferiprone) tablets: prescribing information',
      label: 'FDA label · Ferriprox 2026',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=946718ff-df43-1baa-74d1-e5bcfbe8ad86',
      type: 'Drug label',
      note: 'Chiesi USA, revised January 2026. Boxed warning for agranulocytosis and neutropenia (measure ANC before starting and monitor regularly); section 2.1 schedule: ANC weekly for the first 6 months, every 2 weeks for the next 6 months, then every 2–4 weeks after 1 year; interrupt below 1.5 × 10⁹/L or with infection. Can cause fetal harm based on animal data.'
    },
    hampClingen: {
      title: 'ClinGen gene-disease validity: HAMP and hemochromatosis type 2B',
      label: 'ClinGen · Definitive AR 2025',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_9b814eee-9d88-4a9b-88bf-3e9b4e6613b1-2025-10-10T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal recessive, General Inborn Errors of Metabolism Gene Curation Expert Panel, October 10, 2025.'
    }
  }
};
