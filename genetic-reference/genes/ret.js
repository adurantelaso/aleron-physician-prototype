
export default {
  symbol: 'RET',
  meta: {
    full: 'ret proto-oncogene',
    sub: 'Multiple endocrine neoplasia type 2',
    tags: 'RET MEN2 MEN2A MEN2B FMTC familial medullary thyroid carcinoma calcitonin prophylactic thyroidectomy pheochromocytoma metanephrines hyperparathyroidism parathyroid Hirschsprung lichen amyloidosis ATA risk codon 634 918'
  },
  genotype: 'Heterozygous activating variant',
  summary: 'An activating RET variant causes MEN2: medullary thyroid carcinoma in nearly every carrier, plus pheochromocytoma and, in MEN2A, hyperparathyroidism by codon. The codon sets the ATA risk category and thyroidectomy timing.',
  table: {
    caption: 'Endocrine tumor risk by ATA category',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Lifetime risk (%)' }, { key: 'byAge', label: 'Risk by stated age (%)' } ],
    rows: [
      {
        id: 'mtc-hst',
        name: 'Medullary thyroid carcinoma, highest risk (M918T)',
        women: { risk: 'More than 95%', byAge: 'Not established' },
        men: { risk: 'More than 95%', byAge: 'Not established' }
      },
      {
        id: 'mtc-h',
        name: 'Medullary thyroid carcinoma, high risk (C634, A883F)',
        women: { risk: 'More than 95%', byAge: 'Not established' },
        men: { risk: 'More than 95%', byAge: 'Not established' }
      },
      {
        id: 'mtc-mod',
        name: 'Medullary thyroid carcinoma, moderate risk',
        women: { risk: 'Not established', byAge: 'Not established' },
        men: { risk: 'Not established', byAge: 'Not established' }
      },
      {
        id: 'pheo-hst',
        name: 'Pheochromocytoma, highest risk',
        women: { risk: '50%', byAge: 'Not established' },
        men: { risk: '50%', byAge: 'Not established' }
      },
      {
        id: 'pheo-634',
        name: 'Pheochromocytoma, codon 634',
        women: { risk: 'About 50% (ATA)', byAge: '88% by age 77 years (one study)' },
        men: { risk: 'About 50% (ATA)', byAge: '88% by age 77 years (one study)' }
      },
      {
        id: 'pheo-mod',
        name: 'Pheochromocytoma, moderate risk',
        women: { risk: '10–50%', byAge: 'Not established' },
        men: { risk: '10–50%', byAge: 'Not established' }
      },
      {
        id: 'hpth-634',
        name: 'Primary hyperparathyroidism, codon 634',
        women: { risk: '20–30% (ATA table; up to 30% in ATA text)', byAge: 'Not established' },
        men: { risk: '20–30% (ATA table; up to 30% in ATA text)', byAge: 'Not established' }
      },
      {
        id: 'hpth-ex10',
        name: 'Primary hyperparathyroidism, codons 609, 611, 618, 620',
        women: { risk: '2–12%', byAge: 'Not established' },
        men: { risk: '2–12%', byAge: 'Not established' }
      },
      {
        id: 'hscr',
        name: 'Hirschsprung disease, MEN2A',
        women: { risk: '7%', byAge: 'Not established' },
        men: { risk: '7%', byAge: 'Not established' }
      }
    ],
    note: 'All rows pool both sexes. Hyperparathyroidism does not occur with M918T.'
  },
  riskDetails: {
    notes: [
      '"Not established" for moderate-risk medullary carcinoma means no single lifetime figure fits the category; codon-level timing is below. No odds ratios are published.',
      'Figures come from MEN2 families. A carrier found by panel testing without a family history may have lower or later penetrance, especially with a moderate-risk codon.'
    ],
    sections: [
      {
        title: 'Medullary thyroid carcinoma, highest risk (M918T)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: More than 95%; MEN2B described as 100%. Often in infancy, aggressive, early metastasis. M918T causes about 95% of MEN2B, A883F under 5%. About 50–75% of MEN2B arises de novo (GeneReviews and AACR: 50%; ATA 2015: about 75%), so most patients are diagnosed only once cancer is advanced.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: More than 95%; MEN2B described as 100%. Often in infancy, aggressive, early metastasis. M918T causes about 95% of MEN2B, A883F under 5%. About 50–75% of MEN2B arises de novo (GeneReviews and AACR: 50%; ATA 2015: about 75%), so most patients are diagnosed only once cancer is advanced.'
          }
        ],
        sources: [ 'retWells', 'retWasserman', 'retGeneReviews' ]
      },
      {
        title: 'Medullary thyroid carcinoma, high risk (C634, A883F)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: More than 95%, typically in adolescence or early adulthood; ClinGen, classical MEN2A: 90–100%. Codon 634 is the most common MEN2A codon; A883F is rare and less aggressive than M918T.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: More than 95%, typically in adolescence or early adulthood; ClinGen, classical MEN2A: 90–100%. Codon 634 is the most common MEN2A codon; A883F is rare and less aggressive than M918T.'
          }
        ],
        sources: [ 'retWasserman', 'retWells', 'retActionability' ]
      },
      {
        title: 'Medullary thyroid carcinoma, moderate risk',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: No single lifetime figure; penetrance and onset vary by codon and within families (one study: median time to medullary carcinoma 19 years for codon 620 against 56 years for codon 611, a 7-fold risk difference). Thyroid-only families present in middle age.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: No single lifetime figure; penetrance and onset vary by codon and within families (one study: median time to medullary carcinoma 19 years for codon 620 against 56 years for codon 611, a 7-fold risk difference). Thyroid-only families present in middle age.'
          }
        ],
        sources: [ 'retActionability', 'retWasserman', 'retWells' ]
      },
      {
        title: 'Pheochromocytoma, highest risk',
        rows: [
          { label: 'Women', text: 'Sexes pooled: About 50% in MEN2B.' },
          { label: 'Men', text: 'Sexes pooled: About 50% in MEN2B.' }
        ],
        sources: [ 'retWells', 'retWasserman' ]
      },
      {
        title: 'Pheochromocytoma, codon 634',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 25% by 30 years, 52% by 50 years, 88% by 77 years (one study); ATA tabulates about 50% lifetime. Almost always benign, usually bilateral; contralateral tumor usually within 10 years. Formerly the commonest cause of death in MEN2A. In high-risk carriers, as young as 8 years (ATA).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 25% by 30 years, 52% by 50 years, 88% by 77 years (one study); ATA tabulates about 50% lifetime. Almost always benign, usually bilateral; contralateral tumor usually within 10 years. Formerly the commonest cause of death in MEN2A. In high-risk carriers, as young as 8 years (ATA).'
          }
        ],
        sources: [ 'retWells', 'retActionability' ]
      },
      {
        title: 'Pheochromocytoma, moderate risk',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10–50% by codon; exon 10: 609, 4–26%; 611, 10–25%; 618, 12–23%; 620, 13–24%. Onset usually in the fourth or fifth decade; earliest reported at 19 years (ATA).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10–50% by codon; exon 10: 609, 4–26%; 611, 10–25%; 618, 12–23%; 620, 13–24%. Onset usually in the fourth or fifth decade; earliest reported at 19 years (ATA).'
          }
        ],
        sources: [ 'retWells', 'retWasserman', 'retActionability' ]
      },
      {
        title: 'Primary hyperparathyroidism, codon 634',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 20–30% (ATA table; up to 30% in ATA text); average onset 38 years. Usually mild; one to four glands may be enlarged.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 20–30% (ATA table; up to 30% in ATA text); average onset 38 years. Usually mild; one to four glands may be enlarged.'
          }
        ],
        sources: [ 'retWells', 'retWasserman', 'retActionability' ]
      },
      {
        title: 'Primary hyperparathyroidism, codons 609, 611, 618, 620',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 2–12%. Other moderate-risk codons: about 10% or less.' },
          { label: 'Men', text: 'Sexes pooled: 2–12%. Other moderate-risk codons: about 10% or less.' }
        ],
        sources: [ 'retWells', 'retWasserman' ]
      },
      {
        title: 'Hirschsprung disease, MEN2A',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: About 7% of MEN2A, only codons 609, 611, 618, 620; evident soon after birth, so relevant mainly to a carrier’s children. 2–5% of Hirschsprung disease is MEN2A.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: About 7% of MEN2A, only codons 609, 611, 618, 620; evident soon after birth, so relevant mainly to a carrier’s children. 2–5% of Hirschsprung disease is MEN2A.'
          }
        ],
        sources: [ 'retWells', 'retWasserman' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm the codon and order baseline tests; refer for thyroidectomy timing.',
      summary: 'Get the patient to a tertiary MEN2 team before any operation.',
      steps: [
        {
          title: 'Confirm the codon and ATA category',
          decision: 'Some RET variants do not cause MEN2.',
          actions: [
            [
              'M918T',
              'ATA highest risk (MEN2B). Urgent baseline tests and thyroidectomy referral.',
              [ 'retWells' ]
            ],
            [ 'C634 or A883F', 'ATA high risk.', [ 'retWells' ] ],
            [
              'Other activating MEN2 codon, such as 609, 611, 618, 620, 768, 790, 804, 891',
              'ATA moderate risk.',
              [ 'retWells', 'retWasserman' ]
            ],
            [
              'Loss-of-function variant, or report names Hirschsprung disease',
              'Not MEN2; loss-of-function causes Hirschsprung disease. No thyroid surgery on this result; confirm the condition with the laboratory and refer to clinical genetics.',
              [ 'retWells', 'retGeneReviews' ]
            ],
            [
              'Two RET variants, or a codon not in the ATA table',
              'Refer to clinical genetics before acting.',
              [ 'retWells' ]
            ]
          ]
        },
        {
          title: 'Order baseline tests and screening',
          decision: 'Track every result; forward abnormal values to the MEN2 team.',
          actions: [
            [
              'At diagnosis',
              'Examination, neck ultrasound, basal calcitonin with CEA, albumin-adjusted calcium with PTH, and plasma free or 24-hour urine fractionated metanephrines.',
              [ 'retActionability', 'retWells' ]
            ],
            [
              'Reading calcitonin',
              'Lower in women than in men, very high under age 3 years; other conditions cause false highs and lows. Send discordant results for specialist review.',
              [ 'retWells' ]
            ],
            [
              'Thyroid in place, ATA moderate risk',
              'Yearly calcitonin, neck ultrasound, and examination. Calcitonin is more sensitive than ultrasound; refer a rising value to the surgeon.',
              [ 'retWells', 'retActionability', 'retWasserman' ]
            ],
            [
              'ATA high or highest risk from age 11 years; moderate from 16 years',
              'Yearly plasma free or 24-hour urine fractionated metanephrines. Adrenal CT or MRI only after a positive result.',
              [ 'retWells', 'retGeneReviews', 'retWasserman' ]
            ],
            [
              'ATA high risk from age 11 years; moderate from 16 years',
              'Albumin-adjusted calcium with PTH: yearly for high risk; at least every 2–3 years for moderate risk (GeneReviews: yearly). Not needed for M918T.',
              [ 'retWells', 'retActionability', 'retGeneReviews' ]
            ],
            [
              'After thyroidectomy',
              'TSH 4–6 weeks after surgery; levothyroxine to normal TSH. Calcitonin and CEA at 3 months, every 6 months for 1 year, then yearly; refer any detectable or rising value.',
              [ 'retWells', 'retActionability' ]
            ],
            [
              'Until pheochromocytoma is excluded',
              'Avoid starting a beta-blocker without prior alpha blockade and avoid dopamine D2 antagonists such as metoclopramide; both can precipitate hypertensive crisis.',
              [ 'retGeneReviews' ]
            ],
            [
              'GLP-1 receptor agonist',
              'Do not prescribe semaglutide, liraglutide, dulaglutide, extended-release exenatide, or tirzepatide (all labeled contraindicated in MEN 2). Twice-daily exenatide is the exception.',
              [ 'retFdaSemaglutide', 'retFdaTirzepatide', 'retActionability' ]
            ],
            [
              'Planning pregnancy or pregnant',
              'Exclude pheochromocytoma with metanephrines before conception or early in pregnancy; treat it if found, ideally before the third trimester.',
              [ 'retWells', 'retGeneReviews' ]
            ]
          ]
        },
        {
          title: 'Refer for thyroidectomy by category',
          decision: 'Exclude pheochromocytoma first; an experienced tertiary thyroid surgeon decides the operation.',
          actions: [
            [
              'ATA highest risk, thyroid in place',
              'Refer urgently for thyroidectomy and staging; after the first year of life, cancer is likely present.',
              [ 'retWells', 'retWasserman' ]
            ],
            [
              'ATA high risk, thyroid in place',
              'Refer for thyroidectomy at identification; ATA advises it by age 5 years, earlier if calcitonin rises.',
              [ 'retWells', 'retActionability' ]
            ],
            [
              'ATA moderate risk, rising calcitonin',
              'Refer for thyroidectomy. With normal calcitonin, adults may defer surgery with yearly screening or choose earlier thyroidectomy.',
              [ 'retWells', 'retActionability' ]
            ],
            [
              'Calcitonin above 500 pg/mL, or extensive neck disease with signs of regional or distant spread',
              'Specialist stages with neck, chest, liver, and bone imaging before surgery.',
              [ 'retWells' ]
            ],
            [
              'Medullary carcinoma confirmed',
              'Neck ultrasound, then total thyroidectomy with central neck dissection by the specialist team.',
              [ 'retWells' ]
            ],
            [
              'Positive metanephrines',
              'Endocrine surgeon: adrenal imaging, alpha blockade, and adrenalectomy before any thyroid or parathyroid operation. Adrenal-sparing surgery may be considered; without adrenal function, steroid replacement and crisis education.',
              [ 'retWells', 'retWasserman' ]
            ],
            [
              'Raised calcium with raised or normal PTH',
              'Refer to the endocrine surgeon; only visibly enlarged glands are removed, often at the thyroid operation.',
              [ 'retWells' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting it; informing at-risk relatives is standard of care.',
          actions: [
            [
              'First-degree relatives',
              'Offer genetic counseling and testing for the familial variant; carriers follow this plan by their own ATA category.',
              [ 'retWells', 'retGeneReviews' ]
            ],
            [
              'Children of a carrier',
              'Test as early as possible, at birth with M918T.',
              [ 'retWells', 'retWasserman' ]
            ],
            [
              'Of childbearing age',
              'Offer counseling on preimplantation and prenatal testing, especially with M918T.',
              [ 'retWells', 'retGeneReviews' ]
            ],
            [
              'Patient declines to inform relatives',
              'Discuss again; ATA advises consulting a clinical ethicist on duty to warn.',
              [ 'retWells', 'retGeneReviews' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm the codon and order baseline tests; refer for thyroidectomy timing.',
      summary: 'Get the patient to a tertiary MEN2 team before any operation.',
      steps: [
        {
          title: 'Confirm the codon and ATA category',
          decision: 'Some RET variants do not cause MEN2.',
          actions: [
            [
              'M918T',
              'ATA highest risk (MEN2B). Urgent baseline tests and thyroidectomy referral.',
              [ 'retWells' ]
            ],
            [ 'C634 or A883F', 'ATA high risk.', [ 'retWells' ] ],
            [
              'Other activating MEN2 codon, such as 609, 611, 618, 620, 768, 790, 804, 891',
              'ATA moderate risk.',
              [ 'retWells', 'retWasserman' ]
            ],
            [
              'Loss-of-function variant, or report names Hirschsprung disease',
              'Not MEN2; loss-of-function causes Hirschsprung disease. No thyroid surgery on this result; confirm the condition with the laboratory and refer to clinical genetics.',
              [ 'retWells', 'retGeneReviews' ]
            ],
            [
              'Two RET variants, or a codon not in the ATA table',
              'Refer to clinical genetics before acting.',
              [ 'retWells' ]
            ]
          ]
        },
        {
          title: 'Order baseline tests and screening',
          decision: 'Track every result; forward abnormal values to the MEN2 team.',
          actions: [
            [
              'At diagnosis',
              'Examination, neck ultrasound, basal calcitonin with CEA, albumin-adjusted calcium with PTH, and plasma free or 24-hour urine fractionated metanephrines.',
              [ 'retActionability', 'retWells' ]
            ],
            [
              'Reading calcitonin',
              'Higher in men, very high under age 3 years; other conditions cause false highs and lows. Send discordant results for specialist review.',
              [ 'retWells' ]
            ],
            [
              'Thyroid in place, ATA moderate risk',
              'Yearly calcitonin, neck ultrasound, and examination. Calcitonin is more sensitive than ultrasound; refer a rising value to the surgeon.',
              [ 'retWells', 'retActionability', 'retWasserman' ]
            ],
            [
              'ATA high or highest risk from age 11 years; moderate from 16 years',
              'Yearly plasma free or 24-hour urine fractionated metanephrines. Adrenal CT or MRI only after a positive result.',
              [ 'retWells', 'retGeneReviews', 'retWasserman' ]
            ],
            [
              'ATA high risk from age 11 years; moderate from 16 years',
              'Albumin-adjusted calcium with PTH: yearly for high risk; at least every 2–3 years for moderate risk (GeneReviews: yearly). Not needed for M918T.',
              [ 'retWells', 'retActionability', 'retGeneReviews' ]
            ],
            [
              'After thyroidectomy',
              'TSH 4–6 weeks after surgery; levothyroxine to normal TSH. Calcitonin and CEA at 3 months, every 6 months for 1 year, then yearly; refer any detectable or rising value.',
              [ 'retWells', 'retActionability' ]
            ],
            [
              'Until pheochromocytoma is excluded',
              'Avoid starting a beta-blocker without prior alpha blockade and avoid dopamine D2 antagonists such as metoclopramide; both can precipitate hypertensive crisis.',
              [ 'retGeneReviews' ]
            ],
            [
              'GLP-1 receptor agonist',
              'Do not prescribe semaglutide, liraglutide, dulaglutide, extended-release exenatide, or tirzepatide (all labeled contraindicated in MEN 2). Twice-daily exenatide is the exception.',
              [ 'retFdaSemaglutide', 'retFdaTirzepatide', 'retActionability' ]
            ]
          ]
        },
        {
          title: 'Refer for thyroidectomy by category',
          decision: 'Exclude pheochromocytoma first; an experienced tertiary thyroid surgeon decides the operation.',
          actions: [
            [
              'ATA highest risk, thyroid in place',
              'Refer urgently for thyroidectomy and staging; after the first year of life, cancer is likely present.',
              [ 'retWells', 'retWasserman' ]
            ],
            [
              'ATA high risk, thyroid in place',
              'Refer for thyroidectomy at identification; ATA advises it by age 5 years, earlier if calcitonin rises.',
              [ 'retWells', 'retActionability' ]
            ],
            [
              'ATA moderate risk, rising calcitonin',
              'Refer for thyroidectomy. With normal calcitonin, adults may defer surgery with yearly screening or choose earlier thyroidectomy.',
              [ 'retWells', 'retActionability' ]
            ],
            [
              'Calcitonin above 500 pg/mL, or extensive neck disease with signs of regional or distant spread',
              'Specialist stages with neck, chest, liver, and bone imaging before surgery.',
              [ 'retWells' ]
            ],
            [
              'Medullary carcinoma confirmed',
              'Neck ultrasound, then total thyroidectomy with central neck dissection by the specialist team.',
              [ 'retWells' ]
            ],
            [
              'Positive metanephrines',
              'Endocrine surgeon: adrenal imaging, alpha blockade, and adrenalectomy before any thyroid or parathyroid operation. Adrenal-sparing surgery may be considered; without adrenal function, steroid replacement and crisis education.',
              [ 'retWells', 'retWasserman' ]
            ],
            [
              'Raised calcium with raised or normal PTH',
              'Refer to the endocrine surgeon; only visibly enlarged glands are removed, often at the thyroid operation.',
              [ 'retWells' ]
            ]
          ]
        },
        {
          title: 'Test the family',
          decision: 'Each child has a 50% chance of inheriting it; informing at-risk relatives is standard of care.',
          actions: [
            [
              'First-degree relatives',
              'Offer genetic counseling and testing for the familial variant; carriers follow this plan by their own ATA category.',
              [ 'retWells', 'retGeneReviews' ]
            ],
            [
              'Children of a carrier',
              'Test as early as possible, at birth with M918T.',
              [ 'retWells', 'retWasserman' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Offer counseling on preimplantation and prenatal testing, especially with M918T.',
              [ 'retWells', 'retGeneReviews' ]
            ],
            [
              'Patient declines to inform relatives',
              'Discuss again; ATA advises consulting a clinical ethicist on duty to warn.',
              [ 'retWells', 'retGeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Cutaneous lichen amyloidosis (mostly C634), MEN2B physical features, and adult Hirschsprung disease have no surveillance schedule; manage clinically.',
    sources: [ 'retWells', 'retWasserman' ]
  },
  otherGuidance: {
    title: 'Children who carry the family variant',
    items: [
      {
        name: 'ATA highest risk (M918T)',
        text: 'Thyroidectomy in the first year of life, perhaps the first months, by an experienced surgeon who preserves the parathyroids.',
        sources: [ 'retWells' ]
      },
      {
        name: 'ATA high risk (C634, A883F)',
        text: 'Thyroidectomy at about age 5 years, earlier if calcitonin rises; central neck dissection if calcitonin is above 40 pg/mL or nodes are seen. AACR: yearly ultrasound and calcitonin from age 3 years until surgery.',
        sources: [ 'retWells', 'retWasserman' ]
      },
      {
        name: 'ATA moderate risk',
        text: 'Examination, neck ultrasound, and calcitonin every 6–12 months from about age 5 years; thyroidectomy when calcitonin rises, or at about 5 years if parents prefer.',
        sources: [ 'retWells' ]
      }
    ]
  },
  closingNote: 'After medullary thyroid carcinoma, the treating thyroid cancer team sets follow-up and systemic therapy.',
  details: [
    {
      title: 'Severity',
      text: 'Medullary carcinoma is the leading cause of death in MEN2A, curable mainly by thyroidectomy before spread; most MEN2B is diagnosed too late for cure. Unrecognized pheochromocytoma can cause fatal hypertensive crisis in surgery, pregnancy, or delivery.',
      sources: [ 'retActionability', 'retWells', 'retWasserman' ]
    },
    {
      title: 'Codon-specific features',
      text: 'Cutaneous lichen amyloidosis or regional itch in 36% of codon 634 carriers (one study). MEN2B adds mucosal neuromas of the lips and tongue, intestinal ganglioneuromatosis with constipation, thick everted eyelids, and a marfanoid build.',
      sources: [ 'retWells', 'retGeneReviews' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Total thyroidectomy with central neck dissection when ultrasound shows no spread; no radioiodine. Rising markers without visible disease, or stable low-volume disease with marker doubling times over 2 years, do not warrant systemic therapy; kinase inhibitors are for progressive metastatic disease.',
      sources: [ 'retWells', 'retWasserman' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for MEN2A and MEN2B, autosomal dominant. About 5–9% of MEN2A arises de novo; about 50–75% of MEN2B arises de novo (GeneReviews and AACR: 50%; ATA 2015: about 75%), so most patients are diagnosed only once cancer is advanced.',
      sources: [ 'retClingen2a', 'retClingen2b', 'retGeneReviews', 'retWells', 'retWasserman' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Variants on opposite copies: refer to clinical genetics; manage at least by the higher-risk codon. Tandem variants on one copy (V804M with Y806C, S904C, E805K, or Q781R) cause atypical MEN2B with medullary carcinoma at about 20–30 years, some in thyroid-only families. Do not assume the moderate-risk schedule.',
    sources: [ 'retWells', 'retWasserman' ]
  },
  notes: [
    'The schedule follows the 2015 revised ATA medullary thyroid carcinoma guideline (Wells et al.), read in full; a search found no newer ATA edition. Adult timing for carriers found after childhood comes from ClinGen actionability AC080 (literature search 2019, marked under revision) and the 2017 AACR pediatric recommendations (Wasserman et al.), both read.',
    'Read secondhand or in part: GeneReviews MEN2 (revised August 2023) as the Europe PMC abstract, because NCBI Bookshelf showed a bot check. NCCN neuroendocrine guidance was not accessed. The GLP-1 receptor agonist contraindication was read from the May 2026 Ozempic label and the Mounjaro (tirzepatide) label; liraglutide, dulaglutide, and extended-release exenatide rest on ClinGen AC080 (all GLP-1 receptor agonists except twice-daily exenatide).',
    'Penetrance figures come from MEN2 families. A carrier found by panel testing without a family history may have a moderate-risk variant with lower or later penetrance than these figures suggest, which is why calcitonin, not age alone, sets thyroidectomy timing in that group. Figures are cumulative, not remaining risk at the patient’s current age.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'retWells', 'retActionability', 'retWasserman', 'retGeneReviews', 'retFdaSemaglutide' ],
  sources: {
    retWells: {
      title: 'Revised American Thyroid Association guidelines for the management of medullary thyroid carcinoma',
      label: 'ATA · Medullary thyroid carcinoma 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4490627/',
      type: 'Clinical practice guideline',
      note: 'Wells et al., Thyroid 2015;25:567–610. Read in full. ATA risk categories by codon, pheochromocytoma and hyperparathyroidism penetrance by codon, thyroidectomy timing (recommendations 34–36), screening start ages (37, 42), pregnancy (38), postoperative markers (46), duty to warn (10, 12), loss-of-function variants in Hirschsprung disease, tandem RET variants.'
    },
    retActionability: {
      title: 'RET-associated MEN2A and familial medullary thyroid carcinoma: adult actionability summary (AC080)',
      label: 'ClinGen · MEN2A actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC080',
      type: 'Evidence summary',
      note: 'Version 2.0.2, literature search March 2019, under revision. MTC in 90–100% of classical MEN2A; pheochromocytoma 88% by 77 years for the highest-penetrance variant; adult thyroidectomy timing; calcium every 2–3 years for moderate risk; GLP-1 receptor agonists contraindicated except twice-daily exenatide.'
    },
    retWasserman: {
      title: 'Multiple endocrine neoplasia and hyperparathyroid-jaw tumor syndromes: clinical features, genetics, and surveillance recommendations in childhood',
      label: 'AACR · Wasserman et al. 2017',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5547889/',
      type: 'Expert surveillance recommendations',
      note: 'Clin Cancer Res 2017;23:e123–e132. Read in full. Lifetime MTC risk over 95% for highest and high risk; pheochromocytoma 10–50% for moderate risk; codon 620 against 611 timing; calcitonin more sensitive than ultrasound.'
    },
    retGeneReviews: {
      title: 'Multiple endocrine neoplasia type 2',
      label: 'GeneReviews · MEN2',
      url: 'https://europepmc.org/article/MED/20301434',
      type: 'Clinical reference · August 2023',
      note: 'Eng and Plitt. Read as the Europe PMC abstract. Gain-of-function variants; dopamine D2 antagonists and beta-blockers high risk with pheochromocytoma; de novo in 5–9% of MEN2A and 50% of MEN2B; yearly calcitonin, metanephrines, and calcium; pheochromocytoma screening before pregnancy; testing all at-risk relatives; de novo rates.'
    },
    retFdaSemaglutide: {
      title: 'OZEMPIC (semaglutide) injection: prescribing information',
      label: 'FDA label · Ozempic 2026',
      url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/209637s038lbl.pdf',
      type: 'Drug label',
      note: 'Revised May 2026. Boxed warning for thyroid C-cell tumors; contraindicated with a personal or family history of MTC or in MEN 2.'
    },
    retFdaTirzepatide: {
      title: 'MOUNJARO (tirzepatide) injection: prescribing information',
      label: 'FDA label · Mounjaro 2022',
      url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/215866s000lbl.pdf',
      type: 'Drug label',
      note: 'Original approval label, May 2022. Boxed warning for thyroid C-cell tumors; contraindicated with a personal or family history of MTC or in MEN 2. Zepbound carries the same warning.'
    },
    retClingen2a: {
      title: 'RET and multiple endocrine neoplasia type 2A: gene-disease validity',
      label: 'ClinGen · RET MEN2A validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_c5f3c875-2438-4bfe-b785-b86d7d3e6507-2020-05-14T005952.060Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant (May 2020).'
    },
    retClingen2b: {
      title: 'RET and multiple endocrine neoplasia type 2B: gene-disease validity',
      label: 'ClinGen · RET MEN2B validity',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_5e4425f0-0900-43c3-aac4-5b37554be386-2020-05-14T010345.543Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant (May 2020).'
    }
  }
};
