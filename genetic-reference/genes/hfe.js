// HFE p.Cys282Tyr homozygote record. Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'HFE',
  meta: {
    full: 'Homeostatic iron regulator',
    sub: 'Hemochromatosis',
    tags: 'Iron overload Liver Ferritin Hemochromatosis'
  },
  genotype: 'Homozygous p.Cys282Tyr',
  summary: 'Two C282Y copies let iron accumulate over decades. Most men and about half of women develop raised iron studies; liver disease, liver cancer, and arthropathy follow in a minority, mostly men, and phlebotomy started before cirrhosis or diabetes can prevent them.',
  table: {
    caption: 'Iron overload risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'biochemical',
        name: 'Biochemical iron overload',
        women: { risk: 'Not available', odds: 'Not established' },
        men: { risk: 'Not available', odds: 'Not established' }
      },
      {
        id: 'iron-disease',
        name: 'Iron overload-related disease',
        women: { risk: 'Not available', odds: 'Not established' },
        men: { risk: 'Not available', odds: 'Not established' }
      },
      {
        id: 'diagnosed',
        name: 'Diagnosed hemochromatosis',
        women: { risk: '40.5%', odds: '438.0' },
        men: { risk: '56.4%', odds: '411.1' }
      },
      {
        id: 'fibrosis',
        name: 'Liver fibrosis or cirrhosis',
        women: { risk: '1.9%', odds: 'Not available' },
        men: { risk: '7.7%', odds: 'Not available' }
      },
      {
        id: 'liver-cancer',
        name: 'Primary liver cancer',
        women: { risk: 'Not available', odds: 'Not available' },
        men: { risk: '5.5%', odds: 'Not available' }
      },
      {
        id: 'osteoarthritis',
        name: 'Osteoarthritis',
        women: { risk: 'Not available', odds: '1.33' },
        men: { risk: 'Not available', odds: '2.01' }
      },
      {
        id: 'joint-replacement',
        name: 'Joint replacement',
        women: { risk: '23.2%', odds: 'Not available' },
        men: { risk: '27.9%', odds: 'Not available' }
      },
      {
        id: 'osteoporosis',
        name: 'Osteoporosis',
        women: { risk: 'Not available', odds: 'Not significant' },
        men: { risk: 'Not available', odds: '2.23' }
      },
      {
        id: 'diabetes',
        name: 'Diabetes',
        women: { risk: 'No association', odds: 'No association' },
        men: { risk: '23.5%', odds: '1.53' }
      },
      {
        id: 'death',
        name: 'Death from any cause',
        women: { risk: 'Not available', odds: 'Not available' },
        men: { risk: '33.1%', odds: 'Not available' }
      },
      {
        id: 'brain',
        name: 'Dementia, delirium, or Parkinson’s disease',
        women: { risk: '8.6%', odds: 'Not available', preliminary: true },
        men: { risk: '16.4%', odds: 'Not available', preliminary: true }
      }
    ],
    note: 'UK Biobank, usual care, genotype undisclosed. ORs: diagnoses present at ages 40–70 years versus people without C282Y, adjusted for age, genotyping array, and ancestry. Not available: an estimate exists in another measure or horizon, given in Evidence. Not established: no published estimate. No association or Not significant: a published estimate showed no significant difference. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'UK Biobank risk by age 80 years: 1298 men and 1604 women of European ancestry recruited at 40–70 years and followed a mean 13.3 years through hospital, cancer, and death records; conditions managed outside hospital are probably undercounted.'
    ],
    sections: [
      {
        title: 'Biochemical iron overload',
        rows: [
          {
            label: 'Women',
            text: 'Cross-sectional only. Raised ferritin in 55.4% at baseline (Melbourne cohort, ages 40–69 years). HEIRS primary-care screening: transferrin saturation above range 73%, ferritin above 200 µg/L 57%. Biochemical penetrance about 50%.'
          },
          {
            label: 'Men',
            text: 'Raised ferritin in 81.8% (Melbourne). HEIRS: raised transferrin saturation 84%, ferritin above 300 µg/L 88%. Biochemical penetrance about 75% (ACG) to 80% (BSH).'
          }
        ],
        sources: [ 'hfeEasl', 'hfeAcg', 'ironReferral', 'hfeAllen' ]
      },
      {
        title: 'Iron overload-related disease',
        rows: [
          {
            label: 'Women',
            text: '1.2% (95% CI 0.03–6.5%) of 108 women after a mean 12 years (Melbourne, ages 40–69 years at baseline). Defined as documented iron overload plus cirrhosis, fibrosis, hepatocellular carcinoma, raised aminotransferases, physician-diagnosed symptomatic hemochromatosis, or second and third metacarpophalangeal arthropathy.'
          },
          {
            label: 'Men',
            text: '28.4% (95% CI 18.8–40.2%) of 95 men, same definition. Men with ferritin of 1000 µg/L or more reported more fatigue, arthritis medication use, and past liver disease.'
          }
        ],
        sources: [ 'hfeAllen', 'hfeEasl' ]
      },
      {
        title: 'Diagnosed hemochromatosis',
        rows: [
          {
            label: 'Women',
            text: '40.5% by age 80 years; 3.4% at recruitment. OR 438.0 (95% CI 247.9–773.9); incident HR 427.3 (285.4–639.7). Diagnosis reflects testing as well as iron loading.'
          },
          {
            label: 'Men',
            text: '56.4% by age 80 years; 12.1% at recruitment. OR 411.1 (95% CI 299.0–565.3); incident HR 286.2 (211.0–388.0).'
          }
        ],
        sources: [ 'hfeLucas', 'hfePilling' ]
      },
      {
        title: 'Liver fibrosis or cirrhosis',
        rows: [
          {
            label: 'Women',
            text: '1.9% by age 80 years versus 0.8% without HFE variants; HR 2.56 (95% CI 1.50–4.36). Any liver disease 8.9% versus 6.8%; HR 1.62 (1.27–2.05). Alcohol-related liver disease 1.0% versus 0.3%; HR 3.07 (1.44–6.54). No association with prevalent liver disease.'
          },
          {
            label: 'Men',
            text: '7.7% versus 1.3%; HR 5.36 (95% CI 3.83–7.52). Any liver disease 20.3% versus 8.3%; HR 2.56 (2.10–3.12); prevalent OR 4.30 (2.97–6.18). Untreated lifetime cirrhosis risk approaches 10%, higher with ferritin above 1000 µg/L and about 9-fold with alcohol above 60 g/day. No cirrhosis with ferritin below 1000 µg/L in 350 biopsied asymptomatic homozygotes.'
          }
        ],
        sources: [ 'hfeLucas', 'hfePilling', 'hfeAcg', 'ironReferral' ]
      },
      {
        title: 'Primary liver cancer',
        rows: [
          {
            label: 'Women',
            text: 'No association. 3 cases over a median 8.9 years; HR 2.06 (95% CI 0.66–6.49); 0.4% (0.0–2.7%) by age 75 years versus 0.4%.'
          },
          {
            label: 'Men',
            text: '5.5% (95% CI 3.8–8.0%) by age 80 years versus 0.8%. Incident HR 10.47 (6.56–16.69): 20 cases, 14 hepatocellular carcinoma; 7.2% (3.9–13.1%) by age 75 years in a primary-care subset versus 0.6%. Earlier HR 8.88 (4.79–16.45). Liver cancer death OR 14.01 (7.20–27.28).'
          }
        ],
        sources: [ 'hfeLucas', 'hfeAtkins', 'hfePilling' ]
      },
      {
        title: 'Osteoarthritis',
        rows: [
          {
            label: 'Women',
            text: 'OR 1.33 (95% CI 1.15–1.53); incident HR 1.81 (1.26–2.60) over a mean 7 years. Excess by age 80 years reported without a usable value.'
          },
          {
            label: 'Men',
            text: 'OR 2.01 (95% CI 1.71–2.36); incident HR 1.84 (1.20–2.80). Rheumatoid arthritis OR 2.23 (1.51–3.31).'
          }
        ],
        sources: [ 'hfePilling', 'hfeLucas' ]
      },
      {
        title: 'Joint replacement',
        rows: [
          {
            label: 'Women',
            text: '23.2% by age 80 years versus 21.1% (hip, knee, ankle, or shoulder). Self-reported hip replacement OR 1.90 (95% CI 1.52–2.54).'
          },
          {
            label: 'Men',
            text: '27.9% versus 17.1%; HR 1.74 (95% CI 1.45–2.09), excluding replacements within 5 days of a fracture. Hip replacement OR 2.62 (1.97–3.49).'
          }
        ],
        sources: [ 'hfeLucas', 'hfePilling' ]
      },
      {
        title: 'Osteoporosis',
        rows: [
          {
            label: 'Women',
            text: 'No significant association at ages 40–70 years. Excess osteoporosis by age 80 years reported without a usable value.'
          },
          {
            label: 'Men',
            text: 'OR 2.23 (95% CI 1.49–3.57) at ages 40–70 years; incident HR 2.18 (1.13–4.21), not significant after correction for multiple testing. Excess osteoporosis and fragility fractures by age 80 years reported without a usable value.'
          }
        ],
        sources: [ 'hfePilling', 'hfeLucas' ]
      },
      {
        title: 'Diabetes',
        rows: [
          {
            label: 'Women',
            text: 'No association in UK Biobank: prevalent diabetes 1.9% versus 1.6% without C282Y at ages 40–70 years, and no excess by age 80 years.'
          },
          {
            label: 'Men',
            text: "23.5% by age 80 years versus 19.1% (type 1 or 2). OR 1.53 (95% CI 1.16–1.98); a figure of 1.44 in the paper's discussion matches no reported result. Non-iron factors appear to account for most diabetes even in male homozygotes."
          }
        ],
        sources: [ 'hfeLucas', 'hfePilling', 'hfeAcg' ]
      },
      {
        title: 'Death from any cause',
        rows: [
          {
            label: 'Women',
            text: 'No excess by age 80 years. By age 75 years 11.7% (95% CI 9.1–15.0%) versus 9.0%; HR 1.18 (0.91–1.52), not significant.'
          },
          {
            label: 'Men',
            text: '33.1% (95% CI 28.9–37.8%) by age 80 years versus 25.4%; HR 1.29 (1.12–1.48). Undiagnosed at recruitment: 32.5% (27.9–37.6%); HR 1.22 (1.05–1.43). Liver cancer was the recorded cause of death in 12 homozygous men by 2016 (Pilling) and on 14 male death certificates in a later analysis (Atkins 2020).'
          }
        ],
        sources: [ 'hfeLucas', 'hfeAtkins', 'hfePilling' ]
      },
      {
        title: 'Dementia, delirium, or Parkinson’s disease †',
        rows: [
          {
            label: 'Women',
            text: '8.6% by age 80 years versus 7.4%; HR 1.30 (95% CI 1.01–1.68), driven by delirium (5.9% versus 3.9%; HR 1.50, 1.08–2.08). No association with dementia or Parkinson’s disease alone.'
          },
          {
            label: 'Men',
            text: '16.4% versus 10.0%; HR 1.65 (95% CI 1.31–2.06). Delirium 12.4% versus 5.8% (HR 1.69); non-Alzheimer dementia 6.0% versus 3.0% (HR 2.05); Parkinson’s disease 3.7% versus 2.4% (HR 1.86). Single cohort, hospital-coded outcomes, no guideline recognition; brain iron rarely causes movement disorders.'
          }
        ],
        sources: [ 'hfeLucas', 'hfeAcg' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm iron loading and run phlebotomy here; refer to hepatology on triggers.',
      summary: 'Iron usually loads after menopause; repeat iron studies yearly while normal.',
      steps: [
        {
          title: 'Establish iron status now',
          decision: 'Read ferritin with transferrin saturation, alcohol, liver tests, and inflammation; alone it is not specific.',
          actions: [
            [
              'At diagnosis',
              'Check morning transferrin saturation (%), serum ferritin (µg/L), ALT, AST, and full blood count; record alcohol intake. No fasting needed.',
              [ 'hfeEasl', 'ironReferral', 'hfeAcg' ]
            ],
            [
              'Transferrin saturation above 45% and ferritin above 200 µg/L before menopause (50% and 300 µg/L after)',
              'This establishes hemochromatosis; start phlebotomy.',
              [ 'hfeEasl', 'hfeAcg', 'hfe' ]
            ],
            [
              'Below these thresholds',
              'No phlebotomy. Repeat transferrin saturation, ferritin, and ALT yearly.',
              [ 'ironReferral', 'hfeAcg' ]
            ],
            [
              'Raised ferritin with normal transferrin saturation, or alcohol excess, fatty liver, or inflammation',
              'Address the cofactor before attributing ferritin to iron overload.',
              [ 'hfeEasl', 'hfeAcg' ]
            ],
            [
              'Diagnostic tests',
              'No liver biopsy, MRI, or hepcidin to diagnose hemochromatosis in this genotype.',
              [ 'hfeEasl', 'ironReferral' ]
            ]
          ]
        },
        {
          title: 'Run phlebotomy to target, lifelong',
          decision: 'Order through a blood centre; track hemoglobin and ferritin against target.',
          actions: [
            [
              'Biochemical iron overload confirmed',
              'Remove 400–500 mL weekly, or every 2 weeks for tolerance. Check hemoglobin before each session; reduce frequency if hemoglobin is below 12 g/dL; pause below 11 g/dL.',
              [ 'hfeEasl', 'hfeAcg', 'ironReferral' ]
            ],
            [
              'Induction',
              'Check ferritin monthly (or every 4 sessions), then every 1–2 sessions once below 200 µg/L. Stop at ferritin about 50 µg/L, not lower.',
              [ 'hfeEasl' ]
            ],
            [
              'Maintenance',
              'Keep ferritin at 50–100 µg/L, usually with 2–6 phlebotomies a year; check ferritin and transferrin saturation every 6 months for life. Blood donation can serve as maintenance where accepted, but not with cirrhosis.',
              [ 'hfeEasl', 'ironReferral' ]
            ],
            [
              'All patients',
              'No iron or vitamin C supplements; avoid iron-fortified foods where possible and raw or undercooked shellfish; keep wounds out of seawater (Vibrio vulnificus). EASL: limit red meat. Restrict alcohol during induction, keep it very low with iron overload or liver abnormalities, and avoid it with cirrhosis. Diet does not replace phlebotomy.',
              [ 'hfeEasl', 'hfeAcg' ]
            ],
            [ 'Not immune to hepatitis A or B', 'Vaccinate.', [ 'hfe' ] ]
          ]
        },
        {
          title: 'Stage the liver',
          decision: 'Fibrosis stage at diagnosis decides liver cancer surveillance, which hepatology owns.',
          actions: [
            [
              'At diagnosis of hemochromatosis',
              'Assess fibrosis non-invasively for everyone: FIB-4, and transient elastography where available; stiffness of 6.4 kPa or less rules out advanced fibrosis (EASL). With ferritin below 1000 µg/L, normal ALT and AST, no hepatomegaly, and a reassuring FIB-4 or elastography, hepatology referral is not needed (BSH).',
              [ 'hfeEasl', 'ironReferral' ]
            ],
            [
              'Ferritin above 1000 µg/L, raised ALT or AST, hepatomegaly, or signs of cirrhosis',
              'Refer to hepatology to stage fibrosis, with elastography if not yet done. Biopsy only for high, indeterminate, or discordant results.',
              [ 'hfeEasl', 'ironReferral', 'hfeAcg' ]
            ],
            [
              'Cirrhosis',
              'Liver ultrasound every 6 months, with or without alpha-fetoprotein, continuing after iron depletion. No alcohol.',
              [ 'hfeEasl', 'hfeAcg', 'ironReferral' ]
            ],
            [
              'Advanced fibrosis (F3) without cirrhosis',
              'EASL suggests the same surveillance; ACG suggests against it at F3 or below. Hepatology decides.',
              [ 'hfeEasl', 'hfeAcg' ]
            ]
          ]
        },
        {
          title: 'Refer on other findings, test relatives',
          decision: 'Look for disease outside the liver at diagnosis.',
          actions: [
            [
              'Joint pain, especially second and third metacarpophalangeal joints',
              'Assess for hemochromatosis arthropathy; refer to rheumatology if persistent. Phlebotomy does not reverse established joint disease.',
              [ 'hfeEasl', 'hfeAcg' ]
            ],
            [
              'Amenorrhea, early menopause, diabetes, or osteoporosis',
              'Treat by standard care; refer to endocrinology for suspected hypogonadism. Evidence that phlebotomy improves established diabetes is lacking (EASL), so do not rely on it for glycemic control.',
              [ 'hfeEasl', 'hfeAcg' ]
            ],
            [
              'Severe iron overload, palpitations, breathlessness, or heart failure',
              'Arrange ECG and echocardiography; refer to cardiology for cardiac MRI if either is abnormal. Do not delay iron removal.',
              [ 'hfeEasl' ]
            ],
            [
              'Phlebotomy not tolerated, anemia, or heart failure',
              'Refer to hematology for erythrocytapheresis or chelation. Chelation and proton pump inhibitors are not first-line.',
              [ 'hfeAcg', 'hfeEasl' ]
            ],
            [
              'Planning pregnancy',
              'Check for advanced fibrosis and avoid iron deficiency before conception. Phlebotomy can usually pause in pregnancy with mild to moderate overload.',
              [ 'hfeEasl' ]
            ],
            [
              'Relatives',
              'Offer HFE genotyping with transferrin saturation and ferritin to adult siblings (25% chance each), parents, and adult children. Test the partner first: if the partner has no C282Y, children carry at most one copy and need no testing. Do not test children under 18 years.',
              [ 'hfeEasl', 'hfeAcg', 'ironReferral' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm iron loading and run phlebotomy here; refer to hepatology on triggers.',
      summary: 'Men load earlier and reach organ damage more often, with symptoms usually starting in their 30s and 40s.',
      steps: [
        {
          title: 'Establish iron status now',
          decision: 'Read ferritin with transferrin saturation, alcohol, liver tests, and inflammation; alone it is not specific.',
          actions: [
            [
              'At diagnosis',
              'Check morning transferrin saturation (%), serum ferritin (µg/L), ALT, AST, and full blood count; record alcohol intake. No fasting needed.',
              [ 'hfeEasl', 'ironReferral', 'hfeAcg' ]
            ],
            [
              'Transferrin saturation above 45–50% and ferritin above 300 µg/L',
              'This establishes hemochromatosis; start phlebotomy.',
              [ 'hfeEasl', 'hfeAcg', 'hfe' ]
            ],
            [
              'Below these thresholds',
              'No phlebotomy. Repeat transferrin saturation, ferritin, and ALT yearly.',
              [ 'ironReferral', 'hfeAcg' ]
            ],
            [
              'Raised ferritin with normal transferrin saturation, or alcohol excess, fatty liver, or inflammation',
              'Address the cofactor before attributing ferritin to iron overload.',
              [ 'hfeEasl', 'hfeAcg' ]
            ],
            [
              'Diagnostic tests',
              'No liver biopsy, MRI, or hepcidin to diagnose hemochromatosis in this genotype.',
              [ 'hfeEasl', 'ironReferral' ]
            ]
          ]
        },
        {
          title: 'Run phlebotomy to target, lifelong',
          decision: 'Order through a blood centre; track hemoglobin and ferritin against target.',
          actions: [
            [
              'Biochemical iron overload confirmed',
              'Remove 400–500 mL weekly, or every 2 weeks for tolerance. Check hemoglobin before each session; reduce frequency if hemoglobin is below 12 g/dL; pause below 11 g/dL.',
              [ 'hfeEasl', 'hfeAcg', 'ironReferral' ]
            ],
            [
              'Induction',
              'Check ferritin monthly (or every 4 sessions), then every 1–2 sessions once below 200 µg/L. Stop at ferritin about 50 µg/L, not lower.',
              [ 'hfeEasl' ]
            ],
            [
              'Maintenance',
              'Keep ferritin at 50–100 µg/L, usually with 2–6 phlebotomies a year; check ferritin and transferrin saturation every 6 months for life. Blood donation can serve as maintenance where accepted, but not with cirrhosis.',
              [ 'hfeEasl', 'ironReferral' ]
            ],
            [
              'All patients',
              'No iron or vitamin C supplements; avoid iron-fortified foods where possible and raw or undercooked shellfish; keep wounds out of seawater (Vibrio vulnificus). EASL: limit red meat. Restrict alcohol during induction, keep it very low with iron overload or liver abnormalities, and avoid it with cirrhosis. Diet does not replace phlebotomy.',
              [ 'hfeEasl', 'hfeAcg' ]
            ],
            [ 'Not immune to hepatitis A or B', 'Vaccinate.', [ 'hfe' ] ]
          ]
        },
        {
          title: 'Stage the liver',
          decision: 'Fibrosis stage at diagnosis decides liver cancer surveillance, which hepatology owns.',
          actions: [
            [
              'At diagnosis of hemochromatosis',
              'Assess fibrosis non-invasively for everyone: FIB-4, and transient elastography where available; stiffness of 6.4 kPa or less rules out advanced fibrosis (EASL). With ferritin below 1000 µg/L, normal ALT and AST, no hepatomegaly, and a reassuring FIB-4 or elastography, hepatology referral is not needed (BSH).',
              [ 'hfeEasl', 'ironReferral' ]
            ],
            [
              'Ferritin above 1000 µg/L, raised ALT or AST, hepatomegaly, or signs of cirrhosis',
              'Refer to hepatology to stage fibrosis, with elastography if not yet done. Biopsy only for high, indeterminate, or discordant results.',
              [ 'hfeEasl', 'ironReferral', 'hfeAcg' ]
            ],
            [
              'Cirrhosis',
              'Liver ultrasound every 6 months, with or without alpha-fetoprotein, continuing after iron depletion. No alcohol.',
              [ 'hfeEasl', 'hfeAcg', 'ironReferral' ]
            ],
            [
              'Advanced fibrosis (F3) without cirrhosis',
              'EASL suggests the same surveillance; ACG suggests against it at F3 or below. Hepatology decides.',
              [ 'hfeEasl', 'hfeAcg' ]
            ]
          ]
        },
        {
          title: 'Refer on other findings, test relatives',
          decision: 'Look for disease outside the liver at diagnosis.',
          actions: [
            [
              'Joint pain, especially second and third metacarpophalangeal joints',
              'Assess for hemochromatosis arthropathy; refer to rheumatology if persistent. Phlebotomy does not reverse established joint disease.',
              [ 'hfeEasl', 'hfeAcg' ]
            ],
            [
              'Erectile dysfunction, low libido, diabetes, or osteoporosis',
              'Treat by standard care; refer to endocrinology for suspected hypogonadism. Evidence that phlebotomy improves established diabetes is lacking (EASL), so do not rely on it for glycemic control.',
              [ 'hfeEasl', 'hfeAcg' ]
            ],
            [
              'Severe iron overload, palpitations, breathlessness, or heart failure',
              'Arrange ECG and echocardiography; refer to cardiology for cardiac MRI if either is abnormal. Do not delay iron removal.',
              [ 'hfeEasl' ]
            ],
            [
              'Phlebotomy not tolerated, anemia, or heart failure',
              'Refer to hematology for erythrocytapheresis or chelation. Chelation and proton pump inhibitors are not first-line.',
              [ 'hfeAcg', 'hfeEasl' ]
            ],
            [
              'Relatives',
              'Offer HFE genotyping with transferrin saturation and ferritin to adult siblings (25% chance each), parents, and adult children. Test the partner first: if the partner has no C282Y, children carry at most one copy and need no testing. Do not test children under 18 years.',
              [ 'hfeEasl', 'hfeAcg', 'ironReferral' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No genotype-specific screening for osteoporosis, hypogonadism, cardiomyopathy, or the preliminary dementia association; evaluate at diagnosis and with symptoms, with ECG and echocardiography for severe overload. Consider DXA when hypogonadism, fragility fracture, or other osteoporosis risk factors are present.',
    sources: [ 'hfeEasl', 'hfeLucas', 'hfePilling' ]
  },
  otherGuidance: {
    title: 'Other condition guidance',
    items: [
      {
        name: 'Arthropathy and joint replacement',
        text: 'Treat as other arthritis; phlebotomy may ease pain in some.',
        sources: [ 'hfe', 'hfeAcg' ]
      },
      {
        name: 'Diabetes',
        text: 'Screen at diagnosis and treat diabetes by standard care; evidence that iron depletion improves established diabetes is lacking (EASL), so do not rely on phlebotomy for glycemic control.',
        sources: [ 'hfeEasl', 'hfeAcg' ]
      }
    ]
  },
  closingNote: 'If another clinician treats the iron overload, confirm their ferritin target and liver stage, and keep one plan.',
  details: [
    {
      title: 'Severity',
      text: 'Most homozygotes never develop organ damage. Untreated overload can also cause hypogonadism and, rarely, cardiomyopathy.',
      sources: [ 'hfeEasl', 'hfe' ]
    },
    {
      title: 'What treatment changes',
      text: 'Phlebotomy can improve fatigue and liver tests, and fibrosis regresses in some. Cirrhosis, arthropathy, diabetes, and hypogonadism usually persist; liver cancer can arise years after iron depletion with cirrhosis.',
      sources: [ 'hfeAcg', 'hfeEasl' ]
    },
    {
      title: 'Association evidence',
      text: 'Community cohorts report lower risks than studies of patients’ relatives. In UK Biobank, heavy alcohol added to liver risk in men, and a higher polygenic iron score was associated with more incident disease (HR 1.51, 95% CI 1.09–2.09).',
      sources: [ 'hfePilling', 'hfeAcg' ]
    },
    {
      title: 'Treatment if liver disease develops',
      text: 'Manage cirrhosis as for other causes; consider transplantation for decompensation or hepatocellular carcinoma.',
      sources: [ 'hfe', 'hfeAcg' ]
    }
  ],
  otherGenotype: {
    title: 'If one copy is affected',
    text: 'A C282Y heterozygote (about 14% of UK Biobank) is a carrier without clinically significant iron overload; if iron studies are abnormal, look for another cause and refer unexplained severe loading to evaluate other iron genes. For C282Y with H63D, confirm two variants: shown on opposite copies (in trans) by parental testing or laboratory phasing; if they are on the same copy, use the carrier guidance above. A C282Y/H63D compound heterozygote carries low risk: by age 80 years 5.4% of men and 2.7% of women were diagnosed, with no excess death, liver disease, liver cancer, joint replacement, or diabetes. Check transferrin saturation and ferritin, yearly if minimally raised (BSH); phlebotomy only for overload confirmed by MRI or biopsy after excluding alcohol, metabolic liver disease, and inflammation. No extended family testing for either, though the partner’s genotype matters for children.',
    sources: [ 'hfePilling', 'hfeLucas', 'hfeEasl', 'ironReferral', 'hfeAcg' ]
  },
  notes: [
    'Risk by age 80 is cumulative incidence from UK Biobank under usual care with genotype undisclosed. It includes people who were diagnosed and treated, it is not remaining risk at the patient’s current age, and it is not a lifetime risk from birth. UK Biobank volunteers are healthier than the general population and outcomes come from hospital records, so community-managed disease is likely undercounted. Odds ratios are cross-sectional and are not multipliers of the displayed absolute risk.',
    'Guidance follows EASL 2022 for diagnostic thresholds, fibrosis staging, phlebotomy targets, and liver cancer surveillance, checked against ACG 2019 and BSH 2018. They differ: BSH aims for ferritin of 20–30 µg/L during induction and below 50 µg/L with transferrin saturation below 50% in maintenance; ACG aims for 50–100 µg/L during induction and near 50 µg/L in maintenance; EASL suggests liver cancer surveillance at F3 fibrosis while ACG suggests against it; EASL limits red meat while ACG does not require dietary iron restriction; BSH uses a transferrin saturation threshold of 40% for women; ACG treats women at ferritin above 200 µg/L with transferrin saturation of 45% or more regardless of menopause, while EASL uses 50% and 300 µg/L after menopause. These are not merged into one schedule.',
    'Read secondhand or in part: GeneReviews (Barton and Parker, revised April 2024) was read as its Europe PMC summary because NCBI Bookshelf showed a bot check. Allen et al. (2008) was read as an abstract. The HEIRS and Melbourne baseline ferritin figures were taken from EASL 2022. The Lucas osteoarthritis values and most cumulative-incidence confidence intervals sit in a supplement that could not be opened. A 2023 EASL corrigendum and a 2019 ACG correction notice exist and were not reviewed.',
    'Penetrance data come from people of northern European ancestry, among whom C282Y homozygosity is most common (about 1 in 156 in UK Biobank). An unestablished association does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'hfeLucas', 'hfePilling', 'hfeEasl', 'hfeAcg', 'ironReferral', 'hfe' ],
  sources: {
    hfeEasl: {
      title: 'EASL Clinical Practice Guidelines on haemochromatosis',
      label: 'EASL · Haemochromatosis 2022',
      url: 'https://easl.eu/wp-content/uploads/2022/06/PIIS01688278220021121.pdf',
      type: 'European clinical practice guideline',
      note: 'J Hepatol 2022;77:479–502. Diagnostic thresholds, fibrosis staging (ferritin above 1000 µg/L; elastography below 6.4 kPa rules out advanced fibrosis), phlebotomy targets of 50 µg/L in induction and 50–100 µg/L in maintenance, diet and alcohol advice, liver cancer surveillance every 6 months with cirrhosis, pregnancy, and family testing.'
    },
    hfeAcg: {
      title: 'ACG Clinical Guideline: Hereditary Hemochromatosis',
      label: 'ACG · Hemochromatosis 2019',
      url: 'https://doi.org/10.14309/ajg.0000000000000315',
      type: 'US clinical guideline',
      note: 'Am J Gastroenterol 2019;114:1202–1218. Treatment from ferritin above 300 µg/L (men) or 200 µg/L (women) with transferrin saturation of 45% or more, phlebotomy to ferritin 50–100 µg/L, against routine liver cancer surveillance at F3 or below, against chelation or proton pump inhibitors as first-line treatment, and family screening.'
    },
    hfeLucas: {
      title: 'HFE genotypes, haemochromatosis diagnosis and clinical outcomes at age 80 years: a prospective cohort study in the UK Biobank',
      label: 'Lucas et al. · BMJ Open 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10936495/',
      type: 'Prospective cohort study',
      note: 'Cumulative incidence by age 80 years and sex-specific hazard ratios for 1298 men and 1604 women homozygous for C282Y; mean follow-up 13.3 years; genotype not disclosed to participants.'
    },
    hfePilling: {
      title: 'Common conditions associated with hereditary haemochromatosis genetic variants: cohort study in UK Biobank',
      label: 'Pilling et al. · BMJ 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6334179/',
      type: 'Prospective cohort study',
      note: 'Sex-specific odds ratios for diagnoses present at ages 40–70 years and hazard ratios for incident diagnoses over a mean 7 years; 2890 C282Y homozygotes.'
    },
    hfeAllen: {
      title: 'Iron-overload-related disease in HFE hereditary hemochromatosis',
      label: 'Allen et al. · NEJM 2008',
      url: 'https://doi.org/10.1056/NEJMoa073286',
      type: 'Population cohort study',
      note: 'Melbourne Collaborative Cohort: documented iron overload-related disease in 28.4% of 95 homozygous men and 1.2% of 108 homozygous women. Read as abstract.'
    },
    hfeAtkins: {
      title: 'Association of hemochromatosis HFE p.C282Y homozygosity with hepatic malignancy',
      label: 'Atkins et al. · JAMA 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7686863/',
      type: 'Prospective cohort study',
      note: 'UK Biobank, median 8.9 years: incident primary liver cancer HR 10.47 in homozygous men; no significant association with liver cancer or death in women.'
    }
  }
};
