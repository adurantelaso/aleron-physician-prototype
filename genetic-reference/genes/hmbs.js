// HMBS heterozygote record (acute intermittent porphyria). Physician task ownership is a proposed workflow, not adopted referral policy.
export default {
  symbol: 'HMBS',
  meta: {
    full: 'Hydroxymethylbilane synthase',
    sub: 'Acute intermittent porphyria',
    tags: 'Porphyria Acute hepatic porphyria Porphobilinogen Abdominal pain Neuropathy Hyponatremia Liver cancer Hepatocellular carcinoma Kidney disease Hemin Givosiran'
  },
  genotype: 'Heterozygous',
  summary: 'One HMBS variant halves a liver heme-synthesis enzyme, so drugs, fasting, alcohol, smoking, or progesterone can trigger attacks of severe abdominal pain, neuropathy, and hyponatremia. About 1% of carriers in the general population ever have a potentially life-threatening attack, mostly women aged 15–50 years; active disease brings high liver cancer risk after age 50 years.',
  table: {
    caption: 'Porphyria attack and long-term risk',
    rowHeader: 'Outcome',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk (%)' } ],
    rows: [
      {
        id: 'attack-population',
        name: 'Acute attack, carriers in the general population',
        women: { risk: '0.5–1%' },
        men: { risk: '0.5–1%' }
      },
      {
        id: 'attack-family',
        name: 'Acute symptoms, carriers in families with AIP',
        women: { risk: '50%' },
        men: { risk: '17%' }
      },
      {
        id: 'liver-cancer',
        name: 'Primary liver cancer, diagnosed AIP',
        women: { risk: '7.6%' },
        men: { risk: '7.6%' }
      },
      {
        id: 'liver-cancer-latent',
        name: 'Primary liver cancer, urine PBG never raised',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'ckd',
        name: 'Chronic kidney disease, diagnosed AIP',
        women: { risk: '29%' },
        men: { risk: '29%' }
      },
      { id: 'hypertension', name: 'Hypertension, diagnosed AIP', women: { risk: '43%' }, men: { risk: '43%' } },
      {
        id: 'kidney-cancer',
        name: 'Kidney cancer, diagnosed acute hepatic porphyria',
        women: { risk: '0.8%', preliminary: true },
        men: { risk: '0.8%', preliminary: true }
      }
    ],
    note: 'Proportions over the periods in the details. Diagnosed rows are registry or clinic patients, not screened carriers. All rows except the family row pool both sexes; no sex-specific estimate exists for them, and Evidence gives the share of symptomatic patients who are women. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Penetrance depends on ascertainment: about 1% or fewer in unselected carriers (1 in 650 to 1 in 1785 people carry a variant), 20–50% in families with a symptomatic member; null variants penetrate more. Long-term outcomes come from diagnosed patients in the Swedish register and US Porphyrias Consortium.'
    ],
    sections: [
      {
        title: 'Acute attack, carriers in the general population',
        rows: [
          {
            label: 'Women',
            text: 'About 90% of symptomatic patients are women; attacks are rare before menarche or after menopause. No sex-specific penetrance. Sexes pooled: trait prevalence at least 1 in 1299; penetrance 0.5–1%. Likely pathogenic allele frequency 0.00056 in about 92,000 European alleles, over 100 times symptomatic prevalence: penetrance about 1%. Lifetime estimates from prevalence ratios; no CI.'
          },
          {
            label: 'Men',
            text: 'About 90% of symptomatic patients are women. No sex-specific penetrance. Sexes pooled: trait prevalence at least 1 in 1299; penetrance 0.5–1%. Likely pathogenic allele frequency 0.00056 in about 92,000 European alleles, over 100 times symptomatic prevalence: penetrance about 1%. Lifetime estimates from prevalence ratios; no CI.'
          }
        ],
        sources: [ 'hmbsLenglet', 'hmbsChen', 'hmbsAga' ]
      },
      {
        title: 'Acute symptoms, carriers in families with AIP',
        rows: [
          {
            label: 'Women',
            text: '50% had acute symptoms in Finnish AIP kindreds with at least 9 patients each (216 AIP patients; 23 acute porphyria families in total); 41% had a hospitalized attack. Median age at first symptoms 24 years (range 10–57); risk fell after age 35 years. No CI. Sexes pooled: French AIP families 22.9%; relatives of probands 12.7%. Hospitalized-attack penetrance 10–80% between Finnish families with similar genotypes. Most symptomatic patients have one or a few attacks; 3–8% have recurrent attacks. Dutch AIP pedigrees have had normal overall mortality over the past half-century.'
          },
          {
            label: 'Men',
            text: '17% in the same families. No CI. Sexes pooled: French AIP families 22.9%; relatives of probands 12.7%. Hospitalized-attack penetrance 10–80% between Finnish families with similar genotypes. Most symptomatic patients have one or a few attacks; 3–8% have recurrent attacks. Dutch AIP pedigrees have had normal overall mortality over the past half-century.'
          }
        ],
        sources: [ 'hmbsBaumann', 'hmbsLenglet', 'hmbsClingenAc', 'hmbsNeeleman' ]
      },
      {
        title: 'Primary liver cancer, diagnosed AIP',
        rows: [
          {
            label: 'Women',
            text: '7.6% (81 of 1063; sexes pooled) over a median 19.5 years versus 0.2% of matched controls; adjusted HR 44.5 (95% CI 28.3–70.0); 37.8 (19.6–73.1) with moderately raised PBG, 77.1 (47.2–126.1) with high PBG. Over 50 years with raised PBG or a porphyria admission: about 1.7–2.1% per year. Median age at diagnosis 71 years, none before 50; 81% hepatocellular carcinoma. Sex did not change risk (HR for men 0.7, 0.5–1.2), though 64% of cases were women. A 2022 meta-analysis across porphyria types reported primary liver cancer in 4.8% (HCC 3.3%) of 7381 patients; its methods were disputed.'
          },
          {
            label: 'Men',
            text: '7.6% (81 of 1063; sexes pooled) over a median 19.5 years versus 0.2% of matched controls; adjusted HR 44.5 (95% CI 28.3–70.0); 37.8 (19.6–73.1) with moderately raised PBG, 77.1 (47.2–126.1) with high PBG. Over 50 years with raised PBG or a porphyria admission: about 1.7–2.1% per year. Median age at diagnosis 71 years, none before 50; 81% hepatocellular carcinoma. Sex did not change risk (HR for men 0.7, 0.5–1.2), though 64% of cases were women. A 2022 meta-analysis across porphyria types reported primary liver cancer in 4.8% (HCC 3.3%) of 7381 patients; its methods were disputed.'
          }
        ],
        sources: [ 'hmbsLissing2022', 'hmbsClingenAc', 'hmbsAga', 'hmbsRamai' ]
      },
      {
        title: 'Primary liver cancer, urine PBG never raised',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: none among Swedish patients whose PBG was never raised, a young group (median age 23 years). The NIH consortium finds no evidence of increased risk in latent carriers.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: none among Swedish patients whose PBG was never raised, a young group (median age 23 years). The NIH consortium finds no evidence of increased risk in latent carriers.'
          }
        ],
        sources: [ 'hmbsLissing2022', 'hmbsBalwani' ]
      },
      {
        title: 'Chronic kidney disease, diagnosed AIP',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 29% of 90 US consortium patients. Up to 59% of symptomatic patients in France; reduced eGFR in 68% with recurrent attacks (EXPLORE); chronic renal failure in about 70% with recurrent attacks. Higher than matched controls in Sweden. Latent carriers do not appear at risk. No sex-specific estimate.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 29% of 90 US consortium patients. Up to 59% of symptomatic patients in France; reduced eGFR in 68% with recurrent attacks (EXPLORE); chronic renal failure in about 70% with recurrent attacks. Higher than matched controls in Sweden. Latent carriers do not appear at risk. No sex-specific estimate.'
          }
        ],
        sources: [ 'hmbsAga', 'hmbsClingenAc', 'hmbsLissing2023', 'hmbsBalwani' ]
      },
      {
        title: 'Hypertension, diagnosed AIP',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 43% of 90 US consortium patients; higher than matched controls in Sweden. No excess cardiovascular disease apart from cerebrovascular disease with raised PBG (adjusted HR 1.40, 95% CI 1.06–1.85). Causation uncertain. No sex-specific estimate.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 43% of 90 US consortium patients; higher than matched controls in Sweden. No excess cardiovascular disease apart from cerebrovascular disease with raised PBG (adjusted HR 1.40, 95% CI 1.06–1.85). Causation uncertain. No sex-specific estimate.'
          }
        ],
        sources: [ 'hmbsAga', 'hmbsLissing2023', 'hmbsBalwani' ]
      },
      {
        title: 'Kidney cancer, diagnosed acute hepatic porphyria †',
        rows: [
          {
            label: 'Women',
            text: '0.8% of 1244 Swedish patients (sexes pooled) versus 0.2% of matched controls over a median 19 years; other nonhepatic cancers not increased. Single register finding, not in guidance.'
          },
          {
            label: 'Men',
            text: '0.8% of 1244 Swedish patients (sexes pooled) versus 0.2% of matched controls over a median 19 years; other nonhepatic cancers not increased. Single register finding, not in guidance.'
          }
        ],
        sources: [ 'hmbsLissing2023' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Classify, prevent attacks, and run surveillance here; refer treatment to porphyria specialists.',
      summary: 'Attacks occur mainly in women of reproductive age; plan contraception, pregnancy, and progesterone exposure.',
      steps: [
        {
          title: 'Establish porphyria status now',
          decision: 'History and urine separate latent carriers, high excreters, and past attacks; the category sets follow-up.',
          actions: [
            [
              'At result',
              'Ask about past severe unexplained abdominal pain, dark or reddish urine, hyponatremia, neuropathy, or emergency visits fitting an attack. Send spot urine PBG, ALA, and porphyrins, each normalized to creatinine, with blood count, metabolic panel with eGFR, and liver tests; record blood pressure.',
              [ 'hmbsBalwani', 'hmbsAga', 'hmbsClingenAc' ]
            ],
            [
              'No attacks, urine PBG below 4 times the upper limit of normal',
              'Latent carrier; most never have an attack. IPN 2026 advises no ongoing specialist follow-up or special screening; review with symptoms. The NIH consortium suggests yearly to as-indicated urine ALA and PBG, blood count, and metabolic panel.',
              [ 'hmbsGeneReviews', 'hmbsBalwani', 'hmbsChen', 'hmbsIpn' ]
            ],
            [
              'Urine PBG at least 4 times the upper limit of normal',
              'High excreter: higher risk of attacks, kidney disease, and liver cancer. Refer to a porphyria specialist for ongoing follow-up; review yearly.',
              [ 'hmbsGeneReviews', 'hmbsBalwani', 'hmbsAga', 'hmbsIpn' ]
            ],
            [
              'Any past attack',
              'Refer to a porphyria specialist; follow at least yearly, sooner after any admission.',
              [ 'hmbsBalwani', 'hmbsAga', 'hmbsIpn' ]
            ],
            [
              'All carriers',
              'Refer to a porphyria specialist for at least one visit (education, attack-risk estimate, family testing) and offer genetic counseling; further specialist review follows the category above. Erythrocyte HMBS activity adds nothing once the variant is known.',
              [ 'hmbsClingenAc', 'hmbsGeneReviews', 'hmbsIpn' ]
            ]
          ]
        },
        {
          title: 'Prevent attacks',
          decision: 'Most attacks have a trigger.',
          actions: [
            [
              'Every new drug or supplement',
              'Check it first in the American Porphyria Foundation or EPNET (drugs-porphyria.org) database. Add a record alert; recommend medical alert identification and a wallet card.',
              [ 'hmbsApfDrugs', 'hmbsEpnetDrugs', 'hmbsBalwani', 'hmbsClingenAc' ]
            ],
            [
              'All carriers',
              'Avoid prolonged fasting and crash or very low-calorie diets; lose weight gradually with a dietitian. Avoid smoking and illicit drugs. With an attack in the last 2 years or recurrent attacks, avoid alcohol completely; otherwise keep alcohol moderate and avoid binge drinking. Treat infections promptly.',
              [ 'hmbsAga', 'hmbsBalwani', 'hmbsClingenAc', 'hmbsGeneReviews', 'hmbsIpn' ]
            ],
            [
              'Contraception',
              'Avoid progestin-only methods, including implants and progestin IUDs. Combined pills can provoke attacks; newer low-dose forms may be tolerated. Barrier methods and copper IUDs are safe.',
              [ 'hmbsBalwani', 'hmbsAga' ]
            ],
            [
              'Menopausal hormone therapy or other progesterone',
              'Progesterone can trigger attacks; check the product in the drug database and with the specialist first.',
              [ 'hmbsAga', 'hmbsApfDrugs' ]
            ],
            [
              'Surgery or any procedure with fasting',
              'Inform the anesthetist and porphyria specialist in advance. Give intravenous dextrose while fasting, minimize stress, use only safe-listed agents, and avoid barbiturates and, where possible, day-case anesthesia.',
              [ 'hmbsClingenAc', 'hmbsBalwani' ]
            ]
          ]
        },
        {
          title: 'Act at once on attack symptoms',
          decision: 'Early hemin can prevent lasting nerve damage; give the patient a written emergency plan.',
          actions: [
            [
              'Severe unexplained abdominal pain, vomiting, constipation, tachycardia, hypertension, hyponatremia, weakness, confusion, or dark urine',
              'Send spot urine PBG, ALA, and creatinine the same day. An attack is a PBG-to-creatinine ratio at least 10 times the upper limit of normal plus at least 2 porphyria manifestations for over 24 hours, otherwise unexplained; AGA treats any PBG above 5 times normal with symptoms as acute hepatic porphyria until proved otherwise.',
              [ 'hmbsGeneReviews', 'hmbsAga' ]
            ],
            [
              'Attack needing admission',
              'Send to the emergency department with the plan: stop porphyrinogenic drugs; intravenous dextrose about 300 g/day (not hypotonic, which worsens hyponatremia); intravenous hemin 3–4 mg/kg daily, usually for 4 days, preferably via a high-flow central vein. Treat pain, nausea, hypertension, tachycardia, and electrolytes.',
              [ 'hmbsAga', 'hmbsGeneReviews', 'hmbsClingenAc' ]
            ],
            [
              'Seizures during an attack',
              'Avoid barbiturates, hydantoins, carbamazepine, and valproate; magnesium sulfate, benzodiazepines, and levetiracetam appear safe.',
              [ 'hmbsAga' ]
            ],
            [
              'Mild symptoms, confirmed porphyria',
              'Remove the trigger, take high-carbohydrate food and glucose drinks, and contact the specialist; start hemin at once if neurologic signs appear.',
              [ 'hmbsClingenAc', 'hmbsGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer prophylaxis to a specialist',
          decision: 'Run the agreed monitoring labs here.',
          actions: [
            [
              '4 or more attacks in 12 months within the last 2 years',
              'Address modifiable triggers first. Specialist considers givosiran 2.5 mg/kg subcutaneously monthly, which IPN 2026 prefers, or prophylactic hemin if givosiran is unavailable or unsuitable. Givosiran cut attacks needing hospital care, urgent visits, or home hemin by 70% (95% CI 60–80%) over 6 months.',
              [ 'hmbsAga', 'hmbsGivosiranLabel', 'hmbsClingenAc', 'hmbsIpn' ]
            ],
            [
              'Sporadic attack in the last 2 years with high risk of harm, such as neuropathy from an earlier attack',
              'The specialist may consider givosiran. IPN 2026 does not recommend it for raised PBG without attacks.',
              [ 'hmbsIpn' ]
            ],
            [
              'On givosiran',
              'Liver tests at baseline, monthly for 6 months, then as indicated; creatinine and eGFR more than yearly; homocysteine at baseline and during treatment. Interrupt for severe transaminase rise. Not in pregnancy or when planning one. Raises levels of CYP1A2 and CYP2D6 substrates.',
              [ 'hmbsGivosiranLabel', 'hmbsAga', 'hmbsClingenAc' ]
            ],
            [
              'On prophylactic hemin',
              'Ferritin and iron studies every 3–6 months; venous access problems are common.',
              [ 'hmbsAga', 'hmbsClingenAc' ]
            ],
            [
              'Intractable attacks',
              'Liver transplantation is curative; combined liver-kidney transplant with end-stage kidney disease.',
              [ 'hmbsAga', 'hmbsGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Run liver and kidney surveillance',
          decision: 'Risk follows disease activity; refer abnormal results.',
          actions: [
            [
              'Age 50 years onward, any past attack or urine PBG ever at least 4 times normal',
              'Liver ultrasound every 6 months; refer any lesion to hepatology. Incidence is about 1.7–2.1% per year.',
              [ 'hmbsAga', 'hmbsIpn', 'hmbsLissing2022', 'hmbsBalwani', 'hmbsGeneReviews', 'hmbsClingenAc' ]
            ],
            [
              'Age 50 years onward, latent carrier, urine PBG repeatedly normal',
              'Guidance differs. AGA 2023 and ClinGen: liver ultrasound every 6 months from age 50 years regardless of symptoms; GeneReviews: imaging yearly or twice yearly for all heterozygotes over 50 years. IPN 2026 and the NIH consortium: no liver cancer screening without any attack and with normal urine PBG; Swedish register data place the risk in active disease. Recheck urine PBG, offer surveillance, and decide with the patient; start 6-monthly ultrasound if PBG is ever at least 4 times normal or an attack occurs.',
              [ 'hmbsAga', 'hmbsClingenAc', 'hmbsGeneReviews', 'hmbsIpn', 'hmbsBalwani', 'hmbsLissing2022' ]
            ],
            [
              'Past attack, high excreter, or on treatment',
              'Creatinine, eGFR, liver tests, and blood pressure at least yearly. Treat hypertension to target; refer to nephrology if uncontrolled on first-line treatment or eGFR falls.',
              [ 'hmbsAga', 'hmbsBalwani', 'hmbsClingenAc' ]
            ],
            [
              'Latent carrier',
              'Baseline eGFR and blood pressure; no apparent porphyria kidney risk. ClinGen and AGA suggest yearly liver tests and creatinine with eGFR in acute hepatic porphyria; a low-burden yearly panel is reasonable.',
              [ 'hmbsBalwani', 'hmbsClingenAc', 'hmbsAga' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy, test relatives',
          decision: 'Counsel before conception.',
          actions: [
            [
              'Planning a pregnancy',
              'Preconception counseling with the porphyria specialist: nutrition, rest, drug review, and higher risk of pregnancy-induced hypertension, gestational diabetes, and fetal growth restriction, greater with high lifelong PBG. Stop givosiran before conception; hemin appears safe in pregnancy.',
              [ 'hmbsGeneReviews', 'hmbsClingenAc', 'hmbsAga' ]
            ],
            [
              'Pregnancy and delivery',
              'Exclude obstetric causes before attributing pain or hypertension to porphyria. In labor, avoid prolonged fasting and unsafe drugs such as ergometrine; spinal or epidural bupivacaine is suitable. Do not withhold necessary drugs in an emergency.',
              [ 'hmbsClingenAc' ]
            ],
            [
              'Attacks clustered around menstruation',
              'Refer to the specialist; GnRH agonist suppression has had limited success.',
              [ 'hmbsAga' ]
            ],
            [
              'First-degree relatives',
              'Refer to genetics for targeted testing with genetic counseling; each has a 50% chance, and carriers benefit from trigger avoidance and later surveillance regardless of the patient’s history. Test related living liver donors.',
              [ 'hmbsAga', 'hmbsGeneReviews', 'hmbsBalwani', 'hmbsIpn' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Classify, prevent attacks, and run surveillance here; refer treatment to porphyria specialists.',
      summary: 'Attacks are less common in men; prevention and surveillance still apply.',
      steps: [
        {
          title: 'Establish porphyria status now',
          decision: 'History and urine separate latent carriers, high excreters, and past attacks; the category sets follow-up.',
          actions: [
            [
              'At result',
              'Ask about past severe unexplained abdominal pain, dark or reddish urine, hyponatremia, neuropathy, or emergency visits fitting an attack. Send spot urine PBG, ALA, and porphyrins, each normalized to creatinine, with blood count, metabolic panel with eGFR, and liver tests; record blood pressure.',
              [ 'hmbsBalwani', 'hmbsAga', 'hmbsClingenAc' ]
            ],
            [
              'No attacks, urine PBG below 4 times the upper limit of normal',
              'Latent carrier; most never have an attack. IPN 2026 advises no ongoing specialist follow-up or special screening; review with symptoms. The NIH consortium suggests yearly to as-indicated urine ALA and PBG, blood count, and metabolic panel.',
              [ 'hmbsGeneReviews', 'hmbsBalwani', 'hmbsChen', 'hmbsIpn' ]
            ],
            [
              'Urine PBG at least 4 times the upper limit of normal',
              'High excreter: higher risk of attacks, kidney disease, and liver cancer. Refer to a porphyria specialist for ongoing follow-up; review yearly.',
              [ 'hmbsGeneReviews', 'hmbsBalwani', 'hmbsAga', 'hmbsIpn' ]
            ],
            [
              'Any past attack',
              'Refer to a porphyria specialist; follow at least yearly, sooner after any admission.',
              [ 'hmbsBalwani', 'hmbsAga', 'hmbsIpn' ]
            ],
            [
              'All carriers',
              'Refer to a porphyria specialist for at least one visit (education, attack-risk estimate, family testing) and offer genetic counseling; further specialist review follows the category above. Erythrocyte HMBS activity adds nothing once the variant is known.',
              [ 'hmbsClingenAc', 'hmbsGeneReviews', 'hmbsIpn' ]
            ]
          ]
        },
        {
          title: 'Prevent attacks',
          decision: 'Most attacks have a trigger.',
          actions: [
            [
              'Every new drug or supplement',
              'Check it first in the American Porphyria Foundation or EPNET (drugs-porphyria.org) database. Add a record alert; recommend medical alert identification and a wallet card.',
              [ 'hmbsApfDrugs', 'hmbsEpnetDrugs', 'hmbsBalwani', 'hmbsClingenAc' ]
            ],
            [
              'All carriers',
              'Avoid prolonged fasting and crash or very low-calorie diets; lose weight gradually with a dietitian. Avoid smoking and illicit drugs. With an attack in the last 2 years or recurrent attacks, avoid alcohol completely; otherwise keep alcohol moderate and avoid binge drinking. Treat infections promptly.',
              [ 'hmbsAga', 'hmbsBalwani', 'hmbsClingenAc', 'hmbsGeneReviews', 'hmbsIpn' ]
            ],
            [
              'Surgery or any procedure with fasting',
              'Inform the anesthetist and porphyria specialist in advance. Give intravenous dextrose while fasting, minimize stress, use only safe-listed agents, and avoid barbiturates and, where possible, day-case anesthesia.',
              [ 'hmbsClingenAc', 'hmbsBalwani' ]
            ]
          ]
        },
        {
          title: 'Act at once on attack symptoms',
          decision: 'Early hemin can prevent lasting nerve damage; give the patient a written emergency plan.',
          actions: [
            [
              'Severe unexplained abdominal pain, vomiting, constipation, tachycardia, hypertension, hyponatremia, weakness, confusion, or dark urine',
              'Send spot urine PBG, ALA, and creatinine the same day. An attack is a PBG-to-creatinine ratio at least 10 times the upper limit of normal plus at least 2 porphyria manifestations for over 24 hours, otherwise unexplained; AGA treats any PBG above 5 times normal with symptoms as acute hepatic porphyria until proved otherwise.',
              [ 'hmbsGeneReviews', 'hmbsAga' ]
            ],
            [
              'Attack needing admission',
              'Send to the emergency department with the plan: stop porphyrinogenic drugs; intravenous dextrose about 300 g/day (not hypotonic, which worsens hyponatremia); intravenous hemin 3–4 mg/kg daily, usually for 4 days, preferably via a high-flow central vein. Treat pain, nausea, hypertension, tachycardia, and electrolytes.',
              [ 'hmbsAga', 'hmbsGeneReviews', 'hmbsClingenAc' ]
            ],
            [
              'Seizures during an attack',
              'Avoid barbiturates, hydantoins, carbamazepine, and valproate; magnesium sulfate, benzodiazepines, and levetiracetam appear safe.',
              [ 'hmbsAga' ]
            ],
            [
              'Mild symptoms, confirmed porphyria',
              'Remove the trigger, take high-carbohydrate food and glucose drinks, and contact the specialist; start hemin at once if neurologic signs appear.',
              [ 'hmbsClingenAc', 'hmbsGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer prophylaxis to a specialist',
          decision: 'Run the agreed monitoring labs here.',
          actions: [
            [
              '4 or more attacks in 12 months within the last 2 years',
              'Address modifiable triggers first. Specialist considers givosiran 2.5 mg/kg subcutaneously monthly, which IPN 2026 prefers, or prophylactic hemin if givosiran is unavailable or unsuitable. Givosiran cut attacks needing hospital care, urgent visits, or home hemin by 70% (95% CI 60–80%) over 6 months.',
              [ 'hmbsAga', 'hmbsGivosiranLabel', 'hmbsClingenAc', 'hmbsIpn' ]
            ],
            [
              'Sporadic attack in the last 2 years with high risk of harm, such as neuropathy from an earlier attack',
              'The specialist may consider givosiran. IPN 2026 does not recommend it for raised PBG without attacks.',
              [ 'hmbsIpn' ]
            ],
            [
              'On givosiran',
              'Liver tests at baseline, monthly for 6 months, then as indicated; creatinine and eGFR more than yearly; homocysteine at baseline and during treatment. Interrupt for severe transaminase rise. Raises levels of CYP1A2 and CYP2D6 substrates.',
              [ 'hmbsGivosiranLabel', 'hmbsAga', 'hmbsClingenAc' ]
            ],
            [
              'On prophylactic hemin',
              'Ferritin and iron studies every 3–6 months; venous access problems are common.',
              [ 'hmbsAga', 'hmbsClingenAc' ]
            ],
            [
              'Intractable attacks',
              'Liver transplantation is curative; combined liver-kidney transplant with end-stage kidney disease.',
              [ 'hmbsAga', 'hmbsGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Run liver and kidney surveillance',
          decision: 'Risk follows disease activity; refer abnormal results.',
          actions: [
            [
              'Age 50 years onward, any past attack or urine PBG ever at least 4 times normal',
              'Liver ultrasound every 6 months; refer any lesion to hepatology. Incidence is about 1.7–2.1% per year.',
              [ 'hmbsAga', 'hmbsIpn', 'hmbsLissing2022', 'hmbsBalwani', 'hmbsGeneReviews', 'hmbsClingenAc' ]
            ],
            [
              'Age 50 years onward, latent carrier, urine PBG repeatedly normal',
              'Guidance differs. AGA 2023 and ClinGen: liver ultrasound every 6 months from age 50 years regardless of symptoms; GeneReviews: imaging yearly or twice yearly for all heterozygotes over 50 years. IPN 2026 and the NIH consortium: no liver cancer screening without any attack and with normal urine PBG; Swedish register data place the risk in active disease. Recheck urine PBG, offer surveillance, and decide with the patient; start 6-monthly ultrasound if PBG is ever at least 4 times normal or an attack occurs.',
              [ 'hmbsAga', 'hmbsClingenAc', 'hmbsGeneReviews', 'hmbsIpn', 'hmbsBalwani', 'hmbsLissing2022' ]
            ],
            [
              'Past attack, high excreter, or on treatment',
              'Creatinine, eGFR, liver tests, and blood pressure at least yearly. Treat hypertension to target; refer to nephrology if uncontrolled on first-line treatment or eGFR falls.',
              [ 'hmbsAga', 'hmbsBalwani', 'hmbsClingenAc' ]
            ],
            [
              'Latent carrier',
              'Baseline eGFR and blood pressure; no apparent porphyria kidney risk. ClinGen and AGA suggest yearly liver tests and creatinine with eGFR in acute hepatic porphyria; a low-burden yearly panel is reasonable.',
              [ 'hmbsBalwani', 'hmbsClingenAc', 'hmbsAga' ]
            ]
          ]
        },
        {
          title: 'Test relatives',
          decision: 'Counsel before a pregnancy.',
          actions: [
            [
              'First-degree relatives',
              'Refer to genetics for targeted testing with genetic counseling; each has a 50% chance, and carriers benefit from trigger avoidance and later surveillance regardless of the patient’s history. Test related living liver donors.',
              [ 'hmbsAga', 'hmbsGeneReviews', 'hmbsBalwani', 'hmbsIpn' ]
            ],
            [
              'Partner planning a pregnancy',
              'Each child has a 50% chance of inheriting the variant; prenatal and preimplantation testing are possible.',
              [ 'hmbsGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No carrier screening for chronic neuropathy, pain, or depression after recurrent attacks; assess after past attacks and refer to neurology, pain, or psychiatry.',
    sources: [ 'hmbsBalwani', 'hmbsClingenAc' ]
  },
  otherGuidance: null,
  closingNote: 'If a porphyria center follows the patient, confirm category, prophylaxis, and surveillance, and keep one schedule.',
  details: [
    {
      title: 'Severity',
      text: 'Abdominal pain lacks peritoneal signs. Attacks can bring ileus, seizures, and motor neuropathy progressing to respiratory paralysis; death is now rare, but sudden arrhythmic death occurs. Recovery from a late-treated attack can take weeks to months, and over half with recurrent attacks report chronic neurologic symptoms.',
      sources: [ 'hmbsClingenAc', 'hmbsGeneReviews', 'hmbsAga' ]
    },
    {
      title: 'Triggers',
      text: 'Medications 37%, weight-loss diets 22%, surgery 16%, environmental exposures 7% (US cohort); often none is found. Smoking is associated with frequent attacks (OR 1.62).',
      sources: [ 'hmbsClingenAc', 'hmbsGeneReviews' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive, semidominant (May 2022); adult actionability Strong (2023), with penetrance in unselected populations still uncertain.',
      sources: [ 'hmbsClingenValidity', 'hmbsClingenAc' ]
    },
    {
      title: 'Treatment if attacks recur',
      text: 'Givosiran, an RNAi drug against hepatic ALAS1, cut the 6-month attack rate from a mean 6.5 to 1.9 (rate ratio 0.3, 95% CI 0.2–0.4) and hemin days from 12.8 to 4.7. ALT at least 3 times normal in 15%, renal adverse reactions in 15%, injection-site reactions in 25%.',
      sources: [ 'hmbsGivosiranLabel' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Biallelic (homozygous dominant) AIP is very rare: onset in infancy or early childhood with developmental delay, hypotonia, ataxia, seizures, and progressive leukoencephalopathy, and markedly raised urine ALA and PBG, usually without typical attacks. In 12 cases no therapy modified disease; hemin and liver transplantation gave little benefit, and givosiran helped in one case. Confirm two variants first: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-variant guidance. Refer to metabolic genetics. If both partners carry an HMBS variant, each pregnancy has a 25% chance of a biallelic child.',
    sources: [ 'hmbsAraque', 'hmbsClingenValidity' ]
  },
  notes: [
    'The International Porphyria Network GRADE guideline (Lancet Haematol, May 2026) governs liver cancer surveillance, latent-carrier follow-up, the prophylaxis threshold, and alcohol where it differs from AGA 2023; its full text was paywalled and its repository copy embargoed until 30 October 2026, so its recommendations were read through the United Porphyrias Association summary (porphyria.org/features/sumup16) and should be rechecked against the full text. The plan also follows the AGA 2023 clinical practice update (read in full), the NIH Porphyrias Consortium recommendations (Balwani et al. 2017, read in full), ClinGen actionability report AC095 (read), the GeneReviews AIP summary (Sardh and Barbaro, revised February 2024; read through Europe PMC because NCBI Bookshelf showed a bot check; full chapter not read), and the US givosiran label (revised September 2025, read). AGA statements are best practice advice without formal evidence grading.',
    'Guidance differs on liver cancer surveillance for latent carriers: AGA, ClinGen, and GeneReviews apply it to all carriers or patients over 50, while IPN 2026, the NIH consortium, and the Swedish register data support it for people with past attacks or raised PBG. The consortium text and table also differ on whether latent carriers need yearly labs. These are not merged; the plan names the disagreement.',
    'Penetrance figures differ by more than tenfold depending on ascertainment; the general-population estimate (about 1%) is the most relevant to a carrier found by panel testing without a family history. Long-term complication rates come from diagnosed patients and overstate risk for a latent carrier. The drug databases were confirmed to be online but individual drug entries were not reviewed.',
    'Figures are proportions in the stated group and period, not remaining lifetime risk. An unestablished risk does not mean zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [
    'hmbsIpn',
    'hmbsAga',
    'hmbsBalwani',
    'hmbsClingenAc',
    'hmbsGeneReviews',
    'hmbsGivosiranLabel',
    'hmbsLissing2022',
    'hmbsChen',
    'hmbsLenglet'
  ],
  sources: {
    hmbsAga: {
      title: 'AGA Clinical Practice Update on Diagnosis and Management of Acute Hepatic Porphyrias: Expert Review',
      label: 'AGA · Acute hepatic porphyrias 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10335308/',
      type: 'US clinical practice update',
      note: 'Gastroenterology 2023. Twelve best practice advice statements: spot urine ALA, PBG, and creatinine; genetic confirmation and first-degree relative testing; hemin 3–4 mg/kg daily for attacks needing admission; trigger avoidance including progesterone; prophylactic hemin or givosiran at 4 or more attacks per year; liver tests and givosiran monitoring; liver ultrasound every 6 months from age 50 for all patients with AHP; creatinine and eGFR at least yearly; CKD 29% and hypertension 43% in the US consortium.'
    },
    hmbsBalwani: {
      title: 'Acute hepatic porphyrias: recommendations for evaluation and long-term management',
      label: 'Balwani et al. · Hepatology 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5605422/',
      type: 'Expert consensus recommendations',
      note: 'NIH Porphyrias Consortium. Subgroups (latent, asymptomatic high excreter, sporadic and recurrent attacks); baseline urine ALA, PBG, and porphyrins; follow-up by subgroup; no evidence of excess liver cancer or kidney disease in latent carriers; liver imaging after 50 in symptomatic patients and high excreters; avoid progestin-only contraception; medical alert; drug databases; family testing.'
    },
    hmbsClingenAc: {
      title: 'Acute intermittent porphyria: adult actionability summary report AC095',
      label: 'ClinGen · Actionability AC095',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC095',
      type: 'Actionability curation',
      note: 'Version 2.0.0, literature search September 2023. Strong actionability. Prevalence and penetrance (22.9% in families, 12.7% in relatives, 50% versus 17% by sex in Finland); attack features and triggers; hemin; prophylaxis; diet, alert identification; surgery, pregnancy, and labor; liver cancer, kidney, and blood pressure surveillance; latent carrier evaluation.'
    },
    hmbsClingenValidity: {
      title: 'HMBS gene-disease validity curation',
      label: 'ClinGen · HMBS',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:4982',
      type: 'Gene curation',
      note: 'Acute intermittent porphyria, semidominant: Definitive (General Inborn Errors of Metabolism GCEP, May 2022), covering monoallelic and biallelic disease.'
    },
    hmbsGeneReviews: {
      title: 'Acute intermittent porphyria',
      label: 'GeneReviews · AIP',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1193/',
      type: 'Clinical reference',
      note: 'Sardh and Barbaro. Attack definition (PBG-to-creatinine at least 10 times normal with 2 or more manifestations for more than 24 hours); five carrier categories by PBG and attack history; dextrose, hemin, and givosiran; hepatic imaging yearly or twice yearly for all heterozygotes over 50; alcohol; relative testing; pregnancy risks. Summary read through Europe PMC.'
    },
    hmbsChen: {
      title: 'Acute intermittent porphyria: predicted pathogenicity of HMBS variants indicates extremely low penetrance of the autosomal dominant disease',
      label: 'Chen et al. · Hum Mutat 2016',
      url: 'https://doi.org/10.1002/humu.23067',
      type: 'Population genomic database study',
      note: 'Likely pathogenic HMBS variants at combined allele frequency 0.00056 in about 92,000 European alleles, over 100 times the prevalence of symptomatic heterozygotes; estimated penetrance about 1%. Abstract read.'
    },
    hmbsLenglet: {
      title: 'From a dominant to an oligogenic model of inheritance with environmental modifiers in acute intermittent porphyria',
      label: 'Lenglet et al. · Hum Mol Genet 2018',
      url: 'https://doi.org/10.1093/hmg/ddy030',
      type: 'Family and population study',
      note: '602 French patients and 1968 relatives plus Exome Variant Server data: trait prevalence 1 in 1299; penetrance 22.9% in families and 0.5–1% in the general population; null alleles more severe and more penetrant. Abstract read.'
    },
    hmbsBaumann: {
      title: 'Penetrance and predictive value of genetic screening in acute porphyria',
      label: 'Baumann and Kauppinen · Mol Genet Metab 2020',
      url: 'https://doi.org/10.1016/j.ymgme.2020.02.003',
      type: 'Registry family study',
      note: 'Finnish AIP families with at least 9 patients: penetrance of acute symptoms 35% overall, 50% in women and 17% in men; hospitalized attacks 30% (range 10–80%). Abstract read.'
    },
    hmbsLissing2022: {
      title: 'Risk of primary liver cancer in acute hepatic porphyria patients: a matched cohort study of 1244 individuals',
      label: 'Lissing et al. · J Intern Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9311710/',
      type: 'Registry matched cohort study',
      note: 'Swedish register, median follow-up 19.5 years: primary liver cancer in 81 of 1063 AIP patients (adjusted HR 44.5); risk tied to raised PBG and admissions, not sex or genotype; about 1.7–2.1% per year after 50 with active disease; no cases with PBG never raised or before age 50.'
    },
    hmbsLissing2023: {
      title: 'Risk for incident comorbidities, nonhepatic cancer and mortality in acute hepatic porphyria: a matched cohort study in 1244 individuals',
      label: 'Lissing et al. · J Inherit Metab Dis 2023',
      url: 'https://doi.org/10.1002/jimd.12583',
      type: 'Registry matched cohort study',
      note: 'Higher risk of kidney cancer (0.8% versus 0.2%), hypertension, chronic kidney disease, and mortality; no excess cardiovascular disease except cerebrovascular disease with raised PBG. Abstract read.'
    },
    hmbsNeeleman: {
      title: 'Mortality in pedigrees with acute intermittent porphyria',
      label: 'Neeleman et al. · Life 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9785653/',
      type: 'Pedigree mortality study',
      note: 'Dutch AIP pedigrees 1810–2017: overall standardized mortality ratio 1.01; excess deaths confined to 1915–1964. Abstract read.'
    },
    hmbsGivosiranLabel: {
      title: 'GIVLAARI (givosiran) injection: US prescribing information',
      label: 'FDA label · Givosiran 2025',
      url: 'https://alnylam.com/wp-content/uploads/pdfs/GIVLAARI-Prescribing-Information.pdf',
      type: 'Drug label',
      note: 'Revised September 2025. Adults with acute hepatic porphyria; 2.5 mg/kg subcutaneously monthly; liver tests at baseline and monthly for 6 months; renal monitoring; homocysteine; CYP1A2 and CYP2D6 interactions; ENVISION 70% fewer attacks.'
    },
    hmbsIpn: {
      title: 'Guidelines for the management of acute porphyria: recommendations from the International Porphyria Network',
      label: 'IPN · Acute porphyria 2026',
      url: 'https://doi.org/10.1016/S2352-3026(26)00044-X',
      type: 'International GRADE guideline',
      note: 'Edel, Stein, Sandberg et al. Lancet Haematol 2026;13(5):e338–e350. 15 GRADE recommendations from 34 specialists in 17 countries. At least one specialist visit for all; ongoing follow-up with high urine PBG or an attack in the last 2 years; liver cancer surveillance every 6 months (usually ultrasound) over 50 years after any attack or with PBG at least 4 times normal, not for those never attacked with normal PBG; givosiran preferred for 4 or more attacks in 12 months within the last 2 years, hemin if unavailable; no alcohol with an attack in the last 2 years; avoid smoking; genetic testing of relatives with counseling. Full text paywalled; recommendations read through the United Porphyrias Association summary (https://www.porphyria.org/features/sumup16).'
    },
    hmbsRamai: {
      title: 'Risk of hepatocellular carcinoma in patients with porphyria: a systematic review',
      label: 'Ramai et al. · Cancers 2022',
      url: 'https://doi.org/10.3390/cancers14122947',
      type: 'Systematic review and pooled analysis',
      note: '19 studies, 7381 patients across porphyria types: primary liver cancer 351 (4.8%), HCC 243 (3.3%). Lissing et al. published a critical comment (Cancers 2023, doi 10.3390/cancers15030795). Abstract read.'
    },
    hmbsApfDrugs: {
      title: 'Drug database for acute porphyria',
      label: 'American Porphyria Foundation · Drug database',
      url: 'https://porphyriafoundation.org/drugdatabase/',
      type: 'Drug safety database',
      note: 'Searchable safety classification of drugs for people with acute porphyria; recommended by the NIH consortium and AGA. Site confirmed online; entries not reviewed.'
    },
    hmbsEpnetDrugs: {
      title: 'The drug database for acute porphyria',
      label: 'EPNET · drugs-porphyria.org',
      url: 'https://www.drugs-porphyria.org/',
      type: 'Drug safety database',
      note: 'European Porphyria Network drug safety database; recommended by the NIH consortium and AGA. Site confirmed online; entries not reviewed.'
    },
    hmbsAraque: {
      title: 'Limited benefit of liver transplantation in a boy with biallelic severe deficiency of hydroxymethylbilane synthase and review of prior reported cases',
      label: 'Araque et al. · Mol Genet Metab Rep 2026',
      url: 'https://doi.org/10.1016/j.ymgmr.2026.101334',
      type: 'Case report and review',
      note: 'Biallelic HMBS deficiency: infantile ataxia, hypotonia, seizures, progressive leukoencephalopathy; review of 11 prior cases; no effective disease-modifying therapy. Abstract read; a separate 2026 case report describes givosiran benefit.'
    }
  }
};
