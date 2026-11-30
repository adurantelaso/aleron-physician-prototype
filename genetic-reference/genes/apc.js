// APC, heterozygous. Three different conditions depending on the variant: familial adenomatous polyposis (FAP,
// classic or attenuated), GAPPS (promoter 1B variants), and the low-penetrance I1307K founder allele.
// Lifetime risks are NCCN estimates as summarized by FORCE; the primary NCCN document was not accessed.
export default {
  symbol: 'APC',
  genotype: 'Heterozygous',
  meta: {
    full: 'APC regulator of WNT signaling pathway',
    sub: 'Familial adenomatous polyposis',
    tags: 'FAP attenuated AFAP adenomatous polyposis colorectal cancer colectomy duodenal ampullary Spigelman desmoid thyroid hepatoblastoma medulloblastoma GAPPS gastric polyposis promoter 1B I1307K Ashkenazi'
  },
  summary: 'Truncating APC variants cause familial adenomatous polyposis: colorectal cancer is close to certain without colectomy in classic FAP and about 70% in attenuated FAP, with duodenal, thyroid, and desmoid risks that persist after colectomy. Promoter 1B variants instead cause gastric polyposis and cancer (GAPPS), and I1307K modestly raises colorectal risk in Ashkenazi Jewish ancestry.',
  table: {
    caption: 'Cancer and tumor risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Lifetime risk (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'crc-classic',
        name: 'Colorectal cancer, classic FAP, without colectomy',
        women: { risk: 'Close to 100%', odds: 'Not established' },
        men: { risk: 'Close to 100%', odds: 'Not established' }
      },
      {
        id: 'crc-attenuated',
        name: 'Colorectal cancer, attenuated FAP, without colectomy',
        women: { risk: '70%', odds: 'Not established' },
        men: { risk: '70%', odds: 'Not established' }
      },
      {
        id: 'duodenal',
        name: 'Duodenal or periampullary cancer',
        women: { risk: '<1–10%', odds: 'Not established' },
        men: { risk: '<1–10%', odds: 'Not established' }
      },
      {
        id: 'gastric-fap',
        name: 'Gastric cancer, FAP',
        women: { risk: '0.1–7.1%', odds: 'Not established' },
        men: { risk: '0.1–7.1%', odds: 'Not established' }
      },
      {
        id: 'small-bowel',
        name: 'Small bowel cancer beyond the duodenum',
        women: { risk: '<1%', odds: 'Not established' },
        men: { risk: '<1%', odds: 'Not established' }
      },
      {
        id: 'thyroid',
        name: 'Thyroid cancer, mostly papillary',
        women: { risk: '1.2–12%', odds: 'Not established' },
        men: { risk: '1.2–12%', odds: 'Not established' }
      },
      {
        id: 'desmoid',
        name: 'Intra-abdominal desmoid tumor',
        women: { risk: '10–24%', odds: 'Not established' },
        men: { risk: '10–24%', odds: 'Not established' }
      },
      {
        id: 'cns',
        name: 'Brain tumor, mostly medulloblastoma',
        women: { risk: '1%', odds: 'Not established' },
        men: { risk: '1%', odds: 'Not established' }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: '<2%', odds: 'Not established', preliminary: true },
        men: { risk: '<2%', odds: 'Not established', preliminary: true }
      },
      {
        id: 'hepatoblastoma',
        name: 'Hepatoblastoma, in carrier children',
        women: { risk: '0.4–2.5%', odds: 'Not established' },
        men: { risk: '0.4–2.5%', odds: 'Not established' }
      },
      {
        id: 'gastric-gapps',
        name: 'Gastric cancer, promoter 1B variant (GAPPS)',
        women: { risk: '30%', odds: 'Not established' },
        men: { risk: '30%', odds: 'Not established' }
      },
      {
        id: 'crc-i1307k',
        name: 'Colorectal cancer, I1307K, Ashkenazi Jewish ancestry',
        women: { risk: '5–10%', odds: '1.68' },
        men: { risk: '5–10%', odds: '1.68' }
      }
    ],
    note: 'Lifetime risk to age 80 years. FAP rows apply only to FAP-causing variants. All rows pool both sexes; thyroid cancer in FAP occurs mainly in women. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'FAP risks come from affected families and assume no colectomy; they describe people diagnosed with polyposis, not incidental panel findings.'
    ],
    sections: [
      {
        title: 'Colorectal cancer, classic FAP, without colectomy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Close to 100% without colectomy, against about 4% in the population; median age at diagnosis 39 years. Polyps begin at an average 16 years (range 7–36 years), 95% by age 35 years; mean age at untreated colorectal cancer 39 years (range 34–43 years). EHTG/ESCP: virtually 100% by age 60 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Close to 100% without colectomy, against about 4% in the population; median age at diagnosis 39 years. Polyps begin at an average 16 years (range 7–36 years), 95% by age 35 years; mean age at untreated colorectal cancer 39 years (range 34–43 years). EHTG/ESCP: virtually 100% by age 60 years.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcGeneReviews', 'apcEhtg' ]
      },
      {
        title: 'Colorectal cancer, attenuated FAP, without colectomy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 70% lifetime; mean age at diagnosis 50–55 years; average about 30 polyps, more often proximal. In about a third, polyps stay few enough for polypectomy alone. Linked to variants before codon 157, beyond codon 1595, or in the alternatively spliced part of exon 9 (codons 312–412). Polyp history, not genotype alone, sets risk.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 70% lifetime; mean age at diagnosis 50–55 years; average about 30 polyps, more often proximal. In about a third, polyps stay few enough for polypectomy alone. Linked to variants before codon 157, beyond codon 1595, or in the alternatively spliced part of exon 9 (codons 312–412). Polyp history, not genotype alone, sets risk.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcGeneReviews', 'apcEhtg' ]
      },
      {
        title: 'Rectal or pouch cancer after colectomy',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: After ileorectal anastomosis: 2.5% at 20 years (median age 46–48 years); proctectomy rate about 0% with fewer than 5 rectal adenomas, 13% with 5–20, 54% with 20 or more. After ileal pouch-anal anastomosis: 1–3%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: After ileorectal anastomosis: 2.5% at 20 years (median age 46–48 years); proctectomy rate about 0% with fewer than 5 rectal adenomas, 13% with 5–20, 54% with 20 or more. After ileal pouch-anal anastomosis: 1–3%.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcEhtg' ]
      },
      {
        title: 'Duodenal or periampullary cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: <1–10% lifetime; median age 50–52 years. By Spigelman stage: up to 30% at IV, 13% at III, 12% at II, below 5% at 0–I. Strongest risk factors: stage IV, high-grade dysplasia, adenomas over 10 mm, older age. No APC variant predicts papillary cancer.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: <1–10% lifetime; median age 50–52 years. By Spigelman stage: up to 30% at IV, 13% at III, 12% at II, below 5% at 0–I. Strongest risk factors: stage IV, high-grade dysplasia, adenomas over 10 mm, older age. No APC variant predicts papillary cancer.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcEhtg' ]
      },
      {
        title: 'Gastric cancer, FAP',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 0.1–7.1% lifetime against 0.8%; median age 52–57 years. Fundic gland polyposis can progress to cancer; EHTG/ESCP judges the risk unquantifiable.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 0.1–7.1% lifetime against 0.8%; median age 52–57 years. Fundic gland polyposis can progress to cancer; EHTG/ESCP judges the risk unquantifiable.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcEhtg' ]
      },
      {
        title: 'Small bowel cancer beyond the duodenum',
        rows: [
          { label: 'Women', text: 'Sexes pooled: <1% lifetime against 0.3%; median age 43 years.' },
          { label: 'Men', text: 'Sexes pooled: <1% lifetime against 0.3%; median age 43 years.' }
        ],
        sources: [ 'apcForceRisk' ]
      },
      {
        title: 'Thyroid cancer, mostly papillary',
        rows: [
          {
            label: 'Women',
            text: '1.2–12% lifetime against 1.2% (sexes pooled); age 26–44 years. EHTG/ESCP: 1.5–12%; higher in women, with FAP diagnosis before age 33 years, and with baseline or new nodules. Cribriform-morular papillary carcinoma in a woman under 35 years should prompt consideration of FAP.'
          },
          {
            label: 'Men',
            text: '1.2–12% lifetime against 1.2% (sexes pooled); age 26–44 years. EHTG/ESCP: 1.5–12%; lower in men than in women, and higher with FAP diagnosis before age 33 years and with baseline or new nodules.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcEhtg' ]
      },
      {
        title: 'Intra-abdominal desmoid tumor',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10–24% lifetime, more with 3′ variants; age 31–33 years. Locally aggressive without metastasis, a leading cause of morbidity after colectomy, and can make a pouch impossible. Abdominal surgery is a trigger.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10–24% lifetime, more with 3′ variants; age 31–33 years. Locally aggressive without metastasis, a leading cause of morbidity after colectomy, and can make a pouch impossible. Abdominal surgery is a trigger.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcEhtg', 'apcGeneReviews' ]
      },
      {
        title: 'Brain tumor, mostly medulloblastoma',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 1% lifetime against 0.6%; median age 18 years. EHTG/ESCP: evidence insufficient for a lifetime risk.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 1% lifetime against 0.6%; median age 18 years. EHTG/ESCP: evidence insufficient for a lifetime risk.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcEhtg' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: EHTG/ESCP: lifetime risk appears below 2%. NCCN does not address it for APC.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: EHTG/ESCP: lifetime risk appears below 2%. NCCN does not address it for APC.'
          }
        ],
        sources: [ 'apcEhtg', 'apcForceRisk' ]
      },
      {
        title: 'Hepatoblastoma, in carrier children',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Carrier children: 0.4–2.5%, typically at age 18–33 months. EHTG/ESCP: about 2%, highest at age 1–4 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Carrier children: 0.4–2.5%, typically at age 18–33 months. EHTG/ESCP: about 2%, highest at age 1–4 years.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcEhtg' ]
      },
      {
        title: 'Gastric cancer, promoter 1B variant (GAPPS)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 30% lifetime against 0.8%. EHTG/ESCP: 12–25%, onset at age 22–75 years, from case and family series; true risk may be lower (ascertainment bias). Low-grade dysplasia as early as age 10 years. Polyposis spares the antrum and lesser curvature; most families have no duodenal or colonic polyposis. Colorectal risk may be raised but is unproven. Not all panels test promoter 1B.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 30% lifetime against 0.8%. EHTG/ESCP: 12–25%, onset at age 22–75 years, from case and family series; true risk may be lower (ascertainment bias). Low-grade dysplasia as early as age 10 years. Polyposis spares the antrum and lesser curvature; most families have no duodenal or colonic polyposis. Colorectal risk may be raised but is unproven. Not all panels test promoter 1B.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcEhtg', 'apcGeneReviews' ]
      },
      {
        title: 'Colorectal cancer, I1307K, Ashkenazi Jewish ancestry',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 5–10% lifetime, slightly above the population. OR 1.68 (95% CI 1.50–1.87; 19 studies): 11.5% of 4,940 Ashkenazi Jewish colorectal cancer patients versus 7.2% of 12,945 controls; study-adjusted OR 1.78 (95% CI 1.54–2.06). Mean age at diagnosis 60–70 years, no earlier than non-carriers. Non-Ashkenazi Jewish people: OR 1.35 (95% CI 0.57–3.19), not significant. UK Biobank: no association (Ashkenazi OR 0.71, 95% CI 0.17–2.95; non-Ashkenazi white participants OR 1.05, 95% CI 0.50–2.22; underpowered). No polyposis; good data on other cancers are lacking.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 5–10% lifetime, slightly above the population. OR 1.68 (95% CI 1.50–1.87; 19 studies): 11.5% of 4,940 Ashkenazi Jewish colorectal cancer patients versus 7.2% of 12,945 controls; study-adjusted OR 1.78 (95% CI 1.54–2.06). Mean age at diagnosis 60–70 years, no earlier than non-carriers. Non-Ashkenazi Jewish people: OR 1.35 (95% CI 0.57–3.19), not significant. UK Biobank: no association (Ashkenazi OR 0.71, 95% CI 0.17–2.95; non-Ashkenazi white participants OR 1.05, 95% CI 0.50–2.22; underpowered). No polyposis; good data on other cancers are lacking.'
          }
        ],
        sources: [ 'apcForceRisk', 'apcInsight', 'apcUkbI1307k' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm variant type; for FAP, track surveillance here, refer surgery and endoscopy.',
      summary: 'FAP needs lifelong polyposis-center care, GAPPS gastric surveillance, and I1307K only earlier or more frequent colonoscopy.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Three APC variant classes lead to three different plans.',
          actions: [
            [
              'Truncating or other FAP-causing coding variant',
              'FAP. Judge classic versus attenuated by polyp history, not genotype alone, and follow the steps below.',
              [ 'apcGeneReviews', 'apcEhtg', 'apcClingen' ]
            ],
            [
              'Promoter 1B variant (GAPPS)',
              'Not FAP; the FAP steps do not apply. Refer to polyposis-center gastroenterology for yearly upper endoscopy under anesthesia with polyp biopsies from age 15 years and baseline colonoscopy at age 25 years, then by findings and family history. Refer to a gastric surgeon to discuss risk-reducing gastrectomy from age 30 years (NCCN); EHTG/ESCP: its graded statements advise gastrectomy for high-grade dysplasia or progressive polyposis, and its text suggests prophylactic total gastrectomy may be considered from age 30–35 years or 5 years before the youngest family gastric cancer, with colonoscopy from age 18 years, repeated every 3 years if adenomas or serrated lesions are found.',
              [ 'apcForceManagement', 'apcEhtg', 'apcClingen' ]
            ],
            [
              'c.3920T>A, p.Ile1307Lys (I1307K)',
              'Not FAP; the FAP steps do not apply. Colonoscopy every 5 years from age 40 years (NCCN); with a first-degree relative diagnosed before age 40 years, start 10 years before that diagnosis. InSiGHT: every 5 years from age 45–50 years for Ashkenazi Jewish carriers, national screening for others. Two copies follow the same plan.',
              [ 'apcForceManagement', 'apcInsight' ]
            ],
            [
              'Report unclear, or polyposis without a detected variant',
              'Ask the laboratory which condition the variant was classified for. APC mosaicism explains 20–50% of unexplained polyposis and may need adenoma tissue testing.',
              [ 'apcEhtg' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy on schedule (FAP)',
          decision: 'Track start age, interval, findings, and next due date; a polyposis-center gastroenterologist performs it.',
          actions: [
            [
              'Classic FAP, age 10–15 years onward',
              'Colonoscopy yearly (NCCN; EHTG/ESCP from age 12 years). Past the start age with an intact colon: arrange it now.',
              [ 'apcForceManagement', 'apcEhtg', 'apcGeneReviews' ]
            ],
            [
              'Attenuated FAP',
              'From about age 18 years (EHTG/ESCP: no later than 18–20 years): colonoscopy yearly (NCCN); GeneReviews: every 1–2 years.',
              [ 'apcForceManagement', 'apcEhtg', 'apcGeneReviews' ]
            ],
            [
              'Codon 1309 variant, 100 or more adenomas, polyps 10 mm or larger, rapid growth, or symptoms',
              'Repeat within 1 year or sooner. A 2-year interval suits only 0–20 adenomas of 1–2 mm without symptoms.',
              [ 'apcEhtg' ]
            ],
            [
              'Rectal bleeding, anemia, or change in bowel habit',
              'Colonoscopy promptly, whatever the schedule.',
              [ 'apcEhtg' ]
            ],
            [
              'Chemoprevention question',
              'No sulindac or other NSAID to delay surgery outside a specialist plan or trial. NCCN lists sulindac for discussion; EHTG/ESCP found no evidence it lowers cancer or delays colectomy.',
              [ 'apcEhtg', 'apcForceManagement', 'apcGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Order thyroid ultrasound; review symptoms',
          decision: 'Refer abnormal findings to the relevant specialist.',
          actions: [
            [
              'Late teens onward (FAP)',
              'Thyroid ultrasound every 2–5 years, more often with family thyroid cancer (NCCN). EHTG/ESCP: from age 16 years, every 2–3 years after a normal baseline. GeneReviews: yearly. Refer nodules to endocrinology.',
              [ 'apcForceManagement', 'apcEhtg', 'apcGeneReviews' ]
            ],
            [
              'Every visit (FAP)',
              'Ask about abdominal pain or mass and headache or neurologic symptoms; examine the abdomen. Image unexplained symptoms promptly; no routine brain imaging, and no routine desmoid imaging unless a desmoid is known.',
              [ 'apcForceManagement', 'apcGeneReviews', 'apcEhtg' ]
            ],
            [
              'Contraception',
              'Estrogen-containing contraception is associated with lower colorectal cancer risk in FAP.',
              [ 'apcEhtg' ]
            ]
          ]
        },
        {
          title: 'Refer for colectomy; track surveillance',
          decision: 'A polyposis-center colorectal surgeon decides timing and operation; keep post-surgical endoscopy current for life.',
          actions: [
            [
              'Cancer suspected, severe symptoms, 1,000 or more polyps, or high-grade dysplasia',
              'Prompt colectomy.',
              [ 'apcEhtg', 'apcGeneReviews' ]
            ],
            [
              'Polyps over 10 mm, 100–1,000 polyps, or a clear rise in polyp number',
              'Plan colectomy. Otherwise timing follows polyp burden and preference; no fixed age.',
              [ 'apcEhtg', 'apcForceManagement', 'apcGeneReviews' ]
            ],
            [
              'Choice of operation',
              'Pouch (ileal pouch-anal anastomosis) with 20 or more rectal adenomas, about 500 or more colonic adenomas, or a codon 1250–1450 variant; ileorectal anastomosis with 5 or fewer rectal adenomas and under 500 colonic adenomas. Single-stage surgery limits desmoid risk. GeneReviews advises against a pouch before childbearing where avoidable.',
              [ 'apcEhtg', 'apcGeneReviews' ]
            ],
            [
              'After ileorectal anastomosis',
              'Rectal endoscopy 6 months after surgery, then every 6–12 months (US: ASGE 2020), and never more than 2 years apart (EHTG/ESCP, individualized); remove all polyps over 5 mm.',
              [ 'apcEhtg', 'apcAsgeReview' ]
            ],
            [
              'After a pouch',
              'Pouch endoscopy yearly from 12 months after surgery, into the proximal small bowel.',
              [ 'apcEhtg', 'apcForceManagement' ]
            ]
          ]
        },
        {
          title: 'Refer for upper endoscopy',
          decision: 'Duodenal cancer is the main cause of cancer death after colectomy; gastroenterology stages and sets the interval.',
          actions: [
            [
              'Age 20–25 years, or before colectomy (FAP)',
              'Upper endoscopy with full view of the ampulla (side-viewing or cap-assisted scope). EHTG/ESCP: after age 18 years, no later than 30 years.',
              [ 'apcForceManagement', 'apcGeneReviews', 'apcEhtg' ]
            ],
            [
              'Each upper endoscopy',
              'Interval follows the most advanced site: Spigelman stage and papilla for the duodenum; adenoma number, size, and histology for the stomach. Remove gastric adenomas over 5 mm and duodenal lesions over 10 mm endoscopically.',
              [ 'apcEhtg' ]
            ],
            [
              'Suspected polyps in the small bowel beyond the duodenum',
              'Capsule endoscopy or enteroscopy may be considered case by case (NCCN).',
              [ 'apcForceManagement' ]
            ],
            [
              'Spigelman stage IV, or stage II–III not manageable endoscopically',
              'Discuss endoscopic downstaging or prophylactic duodenal surgery; capsule small bowel examination before surgery.',
              [ 'apcEhtg' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'An APC result alone does not justify these.',
          actions: [
            [
              'Abdominal mass, pain, or bowel obstruction after surgery',
              'Cross-sectional imaging; refer to a desmoid or sarcoma team. Treat rapidly enlarging or life-threatening desmoids; watch others. Surgery is not first-line.',
              [ 'apcEhtg', 'apcForceManagement' ]
            ],
            [
              'Known abdominal desmoid',
              'Surveillance imaging on the desmoid team’s schedule; NCCN notes known desmoids may warrant regular imaging.',
              [ 'apcForceManagement' ]
            ],
            [
              'Adrenal mass',
              'Evaluate as any incidentaloma; refer to endocrinology. Adrenal masses are 2–3 times more common in FAP; cancer is rare.',
              [ 'apcEhtg' ]
            ],
            [
              'Planning pregnancy, or a carrier child under age 5 years',
              'Hepatoblastoma screening for a carrier child: liver examination, abdominal ultrasound, and alpha-fetoprotein every 3–6 months until age 5 years (NCCN). EHTG/ESCP found no survival benefit; if done, every 6–12 months from birth.',
              [ 'apcForceManagement', 'apcEhtg' ]
            ],
            [
              'First-degree relatives',
              'Offer familial variant testing; each child has a 50% chance. For FAP, test children by about age 10–12 years, before colonoscopy, or earlier for hepatoblastoma screening. Relatives who test negative need no polyposis surveillance. 15–30% of FAP variants are de novo, so a negative family history does not exclude parents or siblings.',
              [ 'apcGeneReviews', 'apcEhtg', 'apcForceManagement' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm variant type; for FAP, track surveillance here, refer surgery and endoscopy.',
      summary: 'FAP needs lifelong polyposis-center care, GAPPS gastric surveillance, and I1307K only earlier or more frequent colonoscopy.',
      steps: [
        {
          title: 'Confirm the variant type',
          decision: 'Three APC variant classes lead to three different plans.',
          actions: [
            [
              'Truncating or other FAP-causing coding variant',
              'FAP. Judge classic versus attenuated by polyp history, not genotype alone, and follow the steps below.',
              [ 'apcGeneReviews', 'apcEhtg', 'apcClingen' ]
            ],
            [
              'Promoter 1B variant (GAPPS)',
              'Not FAP; the FAP steps do not apply. Refer to polyposis-center gastroenterology for yearly upper endoscopy under anesthesia with polyp biopsies from age 15 years and baseline colonoscopy at age 25 years, then by findings and family history. Refer to a gastric surgeon to discuss risk-reducing gastrectomy from age 30 years (NCCN); EHTG/ESCP: its graded statements advise gastrectomy for high-grade dysplasia or progressive polyposis, and its text suggests prophylactic total gastrectomy may be considered from age 30–35 years or 5 years before the youngest family gastric cancer, with colonoscopy from age 18 years, repeated every 3 years if adenomas or serrated lesions are found.',
              [ 'apcForceManagement', 'apcEhtg', 'apcClingen' ]
            ],
            [
              'c.3920T>A, p.Ile1307Lys (I1307K)',
              'Not FAP; the FAP steps do not apply. Colonoscopy every 5 years from age 40 years (NCCN); with a first-degree relative diagnosed before age 40 years, start 10 years before that diagnosis. InSiGHT: every 5 years from age 45–50 years for Ashkenazi Jewish carriers, national screening for others. Two copies follow the same plan.',
              [ 'apcForceManagement', 'apcInsight' ]
            ],
            [
              'Report unclear, or polyposis without a detected variant',
              'Ask the laboratory which condition the variant was classified for. APC mosaicism explains 20–50% of unexplained polyposis and may need adenoma tissue testing.',
              [ 'apcEhtg' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy on schedule (FAP)',
          decision: 'Track start age, interval, findings, and next due date; a polyposis-center gastroenterologist performs it.',
          actions: [
            [
              'Classic FAP, age 10–15 years onward',
              'Colonoscopy yearly (NCCN; EHTG/ESCP from age 12 years). Past the start age with an intact colon: arrange it now.',
              [ 'apcForceManagement', 'apcEhtg', 'apcGeneReviews' ]
            ],
            [
              'Attenuated FAP',
              'From about age 18 years (EHTG/ESCP: no later than 18–20 years): colonoscopy yearly (NCCN); GeneReviews: every 1–2 years.',
              [ 'apcForceManagement', 'apcEhtg', 'apcGeneReviews' ]
            ],
            [
              'Codon 1309 variant, 100 or more adenomas, polyps 10 mm or larger, rapid growth, or symptoms',
              'Repeat within 1 year or sooner. A 2-year interval suits only 0–20 adenomas of 1–2 mm without symptoms.',
              [ 'apcEhtg' ]
            ],
            [
              'Rectal bleeding, anemia, or change in bowel habit',
              'Colonoscopy promptly, whatever the schedule.',
              [ 'apcEhtg' ]
            ],
            [
              'Chemoprevention question',
              'No sulindac or other NSAID to delay surgery outside a specialist plan or trial. NCCN lists sulindac for discussion; EHTG/ESCP found no evidence it lowers cancer or delays colectomy.',
              [ 'apcEhtg', 'apcForceManagement', 'apcGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Order thyroid ultrasound; review symptoms',
          decision: 'Refer abnormal findings to the relevant specialist.',
          actions: [
            [
              'Late teens onward (FAP)',
              'Thyroid ultrasound every 2–5 years, more often with family thyroid cancer (NCCN). EHTG/ESCP: from adulthood, every 2–3 years after a normal baseline. GeneReviews: yearly. Refer nodules to endocrinology.',
              [ 'apcForceManagement', 'apcEhtg', 'apcGeneReviews' ]
            ],
            [
              'Every visit (FAP)',
              'Ask about abdominal pain or mass and headache or neurologic symptoms; examine the abdomen. Image unexplained symptoms promptly; no routine brain imaging, and no routine desmoid imaging unless a desmoid is known.',
              [ 'apcForceManagement', 'apcGeneReviews', 'apcEhtg' ]
            ]
          ]
        },
        {
          title: 'Refer for colectomy; track surveillance',
          decision: 'A polyposis-center colorectal surgeon decides timing and operation; keep post-surgical endoscopy current for life.',
          actions: [
            [
              'Cancer suspected, severe symptoms, 1,000 or more polyps, or high-grade dysplasia',
              'Prompt colectomy.',
              [ 'apcEhtg', 'apcGeneReviews' ]
            ],
            [
              'Polyps over 10 mm, 100–1,000 polyps, or a clear rise in polyp number',
              'Plan colectomy. Otherwise timing follows polyp burden and preference; no fixed age.',
              [ 'apcEhtg', 'apcForceManagement', 'apcGeneReviews' ]
            ],
            [
              'Choice of operation',
              'Pouch (ileal pouch-anal anastomosis) with 20 or more rectal adenomas, about 500 or more colonic adenomas, or a codon 1250–1450 variant; ileorectal anastomosis with 5 or fewer rectal adenomas and under 500 colonic adenomas. Single-stage surgery limits desmoid risk.',
              [ 'apcEhtg', 'apcGeneReviews' ]
            ],
            [
              'After ileorectal anastomosis',
              'Rectal endoscopy 6 months after surgery, then every 6–12 months (US: ASGE 2020), and never more than 2 years apart (EHTG/ESCP, individualized); remove all polyps over 5 mm.',
              [ 'apcEhtg', 'apcAsgeReview' ]
            ],
            [
              'After a pouch',
              'Pouch endoscopy yearly from 12 months after surgery, into the proximal small bowel.',
              [ 'apcEhtg', 'apcForceManagement' ]
            ]
          ]
        },
        {
          title: 'Refer for upper endoscopy',
          decision: 'Duodenal cancer is the main cause of cancer death after colectomy; gastroenterology stages and sets the interval.',
          actions: [
            [
              'Age 20–25 years, or before colectomy (FAP)',
              'Upper endoscopy with full view of the ampulla (side-viewing or cap-assisted scope). EHTG/ESCP: after age 18 years, no later than 30 years.',
              [ 'apcForceManagement', 'apcGeneReviews', 'apcEhtg' ]
            ],
            [
              'Each upper endoscopy',
              'Interval follows the most advanced site: Spigelman stage and papilla for the duodenum; adenoma number, size, and histology for the stomach. Remove gastric adenomas over 5 mm and duodenal lesions over 10 mm endoscopically.',
              [ 'apcEhtg' ]
            ],
            [
              'Suspected polyps in the small bowel beyond the duodenum',
              'Capsule endoscopy or enteroscopy may be considered case by case (NCCN).',
              [ 'apcForceManagement' ]
            ],
            [
              'Spigelman stage IV, or stage II–III not manageable endoscopically',
              'Discuss endoscopic downstaging or prophylactic duodenal surgery; capsule small bowel examination before surgery.',
              [ 'apcEhtg' ]
            ]
          ]
        },
        {
          title: 'Act on triggers; test relatives',
          decision: 'An APC result alone does not justify these.',
          actions: [
            [
              'Abdominal mass, pain, or bowel obstruction after surgery',
              'Cross-sectional imaging; refer to a desmoid or sarcoma team. Treat rapidly enlarging or life-threatening desmoids; watch others. Surgery is not first-line.',
              [ 'apcEhtg', 'apcForceManagement' ]
            ],
            [
              'Known abdominal desmoid',
              'Surveillance imaging on the desmoid team’s schedule; NCCN notes known desmoids may warrant regular imaging.',
              [ 'apcForceManagement' ]
            ],
            [
              'Adrenal mass',
              'Evaluate as any incidentaloma; refer to endocrinology. Adrenal masses are 2–3 times more common in FAP; cancer is rare.',
              [ 'apcEhtg' ]
            ],
            [
              'Planning a pregnancy with a partner, or a carrier child under age 5 years',
              'Hepatoblastoma screening for a carrier child: liver examination, abdominal ultrasound, and alpha-fetoprotein every 3–6 months until age 5 years (NCCN). EHTG/ESCP found no survival benefit; if done, every 6–12 months from birth.',
              [ 'apcForceManagement', 'apcEhtg' ]
            ],
            [
              'First-degree relatives',
              'Offer familial variant testing; each child has a 50% chance. For FAP, test children by about age 10–12 years, before colonoscopy, or earlier for hepatoblastoma screening. Relatives who test negative need no polyposis surveillance. 15–30% of FAP variants are de novo, so a negative family history does not exclude parents or siblings.',
              [ 'apcGeneReviews', 'apcEhtg', 'apcForceManagement' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Pancreatic, gynecologic, and brain tumors have no FAP-specific screening; evaluate symptoms promptly. Gynecologic screening follows the general population.',
    sources: [ 'apcEhtg', 'apcForceManagement' ]
  },
  otherGuidance: {
    title: 'Other manifestations',
    items: [
      {
        name: 'Osteomas, dental anomalies, epidermoid cysts, CHRPE',
        text: 'Common benign features; can be the first sign of FAP. No screening; osteomas may be removed for appearance.',
        sources: [ 'apcGeneReviews', 'apcEhtg' ]
      },
      {
        name: 'Fundic gland polyps',
        text: 'Common. Removal has not been shown to reduce gastric cancer; large or symptomatic polyps may be removed after expert review.',
        sources: [ 'apcEhtg' ]
      }
    ]
  },
  closingNote: 'After colorectal or duodenal cancer, coordinate with the polyposis center and oncology: FAP surgery usually means total colectomy or proctocolectomy, not segmental resection, and surveillance of remaining sites continues.',
  details: [
    {
      title: 'Severity',
      text: 'With surveillance and timely colectomy, colorectal cancer is largely preventable; duodenal cancer and desmoids become the leading causes of death.',
      sources: [ 'apcGeneReviews', 'apcEhtg' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for classic or attenuated FAP and, separately, for GAPPS (June 20, 2022). InSiGHT: I1307K pathogenic, low penetrance, with risk shown only in Ashkenazi Jewish carriers.',
      sources: [ 'apcClingen', 'apcInsight' ]
    },
    {
      title: 'Genotype and phenotype',
      text: 'Position predicts phenotype only roughly: codon 1309 marks a severe phenotype, codons 1250–1464 carry the highest rectal cancer risk after rectum-sparing surgery, 5′ and exon 9 variants are often attenuated, and 3′ variants carry more desmoid risk. Management follows the observed polyp burden.',
      sources: [ 'apcEhtg', 'apcForceRisk' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Endoscopic resection handles most duodenal and gastric adenomas; pancreaticoduodenectomy for suspected duodenal cancer. Desmoids are usually watched or treated medically, with surgery for complications.',
      sources: [ 'apcEhtg', 'apcGeneReviews' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Two FAP-causing variants: no separate syndrome described; refer to clinical genetics. Two I1307K copies (about 0.14% of Ashkenazi Jewish people): too few homozygotes (13) to show higher risk; same colonoscopy plan as one copy.',
    sources: [ 'apcInsight' ]
  },
  notes: [
    'Lifetime risks are NCCN figures as summarized by FORCE (APC pages updated July 20 and 23, 2026, citing NCCN Genetic/Familial High-Risk Assessment: Colorectal, Endometrial, Esophageal, and Gastric, Version 1.2026). The primary NCCN document was not accessed. FORCE cites no NCCN version for its I1307K section; the NCCN I1307K schedule (colonoscopy every 5 years from age 40 years) was cross-checked against the InSiGHT 2023 statement, which quotes NCCN Version 2.2022.',
    'GeneReviews (Yen et al., revised May 12, 2022) was read only as its Europe PMC summary because NCBI Bookshelf and Europe PMC book pages showed a bot check; its detailed risk and surveillance tables were not read. EHTG/ESCP 2024 was read in full through Europe PMC.',
    'International guidance differs. EHTG/ESCP starts colonoscopy at age 12 years rather than 10–15 years, starts upper endoscopy between age 18 and 30 years, starts thyroid ultrasound at age 16 years in women and in adulthood in men, does not recommend chemoprevention outside trials, suggests GAPPS gastrectomy may be considered from age 30–35 years (or 5 years before the youngest family gastric cancer) and colonoscopy from age 18 years rather than 25 years, and questions the benefit of hepatoblastoma screening. After ileorectal anastomosis, EHTG/ESCP sets a ceiling of 2 years between rectal examinations, while ASGE 2020 uses 6 months after surgery, then every 6–12 months. InSiGHT starts I1307K colonoscopy at age 45–50 years and limits the higher-risk plan to Ashkenazi Jewish carriers.',
    'Figures are lifetime estimates from affected families, not remaining risk at the patient’s current age, and not estimates for people found incidentally. Prior colectomy, polyp burden, and family history change management. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'apcForceRisk', 'apcForceManagement', 'apcGeneReviews', 'apcEhtg', 'apcInsight' ],
  sources: {
    apcGeneReviews: {
      title: 'APC-Associated Polyposis Conditions',
      label: 'GeneReviews · Yen et al. 2022',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1345/',
      type: 'Clinical reference',
      note: 'Revised May 12, 2022. Read as the Europe PMC summary (PMID 20301519): classic FAP polyp onset at mean age 16 years, 95% with polyps by age 35 years, mean colorectal cancer age 39 years untreated; attenuated FAP 70% lifetime risk; colonoscopy every 1–2 years from age 10–15 years (classic) or late adolescence (attenuated); upper endoscopy by age 20–25 years; yearly thyroid ultrasound and abdominal examination; colectomy indications; avoid a pouch before childbearing; 75–80% have an affected parent.'
    },
    apcEhtg: {
      title: 'Updated European guidelines for clinical management of familial adenomatous polyposis (FAP), MUTYH-associated polyposis (MAP), gastric adenocarcinoma, proximal polyposis of the stomach (GAPPS) and other rare adenomatous polyposis syndromes: a joint EHTG-ESCP revision',
      label: 'Zaffaroni et al. · Br J Surg 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11081080/',
      type: 'European professional guideline',
      note: 'Br J Surg 2024;111:znae070. Statements LGI.1–16 (colonoscopy from age 12 years, intervals, surgical indications, pouch versus ileorectal anastomosis, post-surgical surveillance), UGI.1–19 (upper endoscopy from age 18–30 years, Spigelman-based duodenal risk), desmoids, thyroid (1.5–12%, ultrasound from age 16 years in women), pancreas (<2%), hepatoblastoma (about 2%), chemoprevention, GAPPS (12–25%, individualized gastrectomy; text suggests gastrectomy from age 30–35 years or 5 years before the youngest family gastric cancer and colonoscopy from age 18 years, every 3 years if lesions are found). LGI.12A: rectal examination after ileorectal anastomosis should not exceed 2 years. Read in full through Europe PMC.'
    },
    apcForceRisk: {
      title: 'APC: cancer risks',
      label: 'FORCE · APC cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/apc/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Colorectal, Endometrial, Esophageal, and Gastric Version 1.2026; updated July 20, 2026. Lifetime risks to age 80 years for FAP and attenuated FAP, GAPPS gastric risk 30%, and I1307K colorectal risk about 5–10% (no NCCN version cited for I1307K).'
    },
    apcForceManagement: {
      title: 'APC: options for managing cancer risk',
      label: 'FORCE · APC risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/apc/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Version 1.2026; updated July 23, 2026. FAP: yearly colonoscopy from age 10–15 years (attenuated from age 18 years), upper endoscopy from age 20–25 years, thyroid ultrasound every 2–5 years from late teens, hepatoblastoma screening every 3–6 months to age 5 years, post-colectomy endoscopy. GAPPS: yearly upper endoscopy from age 15 years, baseline colonoscopy at age 25 years, gastrectomy discussion from age 30 years. I1307K: colonoscopy every 5 years from age 40 years.'
    },
    apcInsight: {
      title: 'Position statement of the International Society for Gastrointestinal Hereditary Tumours (InSiGHT) on APC I1307K and cancer risk',
      label: 'Valle et al. · J Med Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10646901/',
      type: 'International position statement with meta-analysis',
      note: 'Ashkenazi Jewish colorectal cancer OR 1.68 (95% CI 1.50–1.87) across 19 studies; no significant association in non-Ashkenazi Jewish people (16 of 651 cases versus 20 of 1,097 controls, OR 1.35, 95% CI 0.57–3.19); classification as pathogenic, low penetrance; colonoscopy every 5 years from age 45–50 years for Ashkenazi carriers; homozygotes managed as heterozygotes; quotes NCCN Version 2.2022 (from age 40 years, every 5 years).'
    },
    apcUkbI1307k: {
      title: 'APC I1307K and clinical management: insights from UK Biobank association analysis of colorectal and other cancer risks in Ashkenazi and non-Ashkenazi whites',
      label: 'Allen et al. · J Med Genet 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12703324/',
      type: 'Population cohort association study',
      note: 'Abstract read. 466,315 participants; I1307K in 7.1% of Ashkenazi Jewish participants; colorectal cancer OR 0.71 (95% CI 0.17–2.95) in Ashkenazi and 1.05 (95% CI 0.50–2.22) in non-Ashkenazi white participants; underpowered.'
    },
    apcAsgeReview: {
      title: 'Familial adenomatous polyposis: non-surgical management of large bowel disease: endoscopic and chemoprevention strategies',
      label: 'Daca-Álvarez et al. · Fam Cancer 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12127233/',
      type: 'Review with guideline comparison',
      note: 'Full text read through PMC. Tabulates post-colectomy surveillance by guideline: ASGE 2020 (Yang et al.) after ileorectal anastomosis 6 months after surgery, then every 6–12 months; after a pouch 12 months, then every 1–2 years; ESGE 2019 every 1–2 years; British 2020 every 1–3 years. ASGE primary text not read; NCCN interval not confirmed because the FORCE summary gives none.'
    },
    apcClingen: {
      title: 'ClinGen gene-disease validity: APC',
      label: 'ClinGen · APC',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:583',
      type: 'Expert curation',
      note: 'Hereditary Cancer GCEP: Definitive for classic or attenuated FAP (autosomal dominant) and Definitive for gastric adenocarcinoma and proximal polyposis of the stomach (autosomal dominant), both June 20, 2022.'
    }
  }
};
