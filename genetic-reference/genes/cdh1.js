// CDH1 (hereditary diffuse gastric cancer and lobular breast cancer), heterozygous.
// Built to the ATM content standard, modeled on mlh1.js. Risk measure is cumulative incidence by age 80 years.
export default {
  symbol: 'CDH1',
  genotype: 'Heterozygous',
  meta: {
    full: 'cadherin 1',
    sub: 'Hereditary diffuse gastric cancer',
    tags: 'CDH1 E-cadherin hereditary diffuse gastric cancer HDGC signet ring cell gastric stomach lobular breast cancer HLBC prophylactic total gastrectomy'
  },
  summary: 'Hereditary diffuse gastric and lobular breast cancer: gastric cancer of any stage 13–42% and advanced gastric cancer 7–10% by age 80 years, lowest in the least selected families, and lobular-predominant breast cancer 37–55% in women. Risk is higher when relatives have had gastric cancer.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 80 (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'gastric',
        name: 'Gastric cancer, any stage',
        women: { risk: '13–33%', odds: 'Not established' },
        men: { risk: '19–42%', odds: 'Not established' }
      },
      {
        id: 'gastric-advanced',
        name: 'Gastric cancer, stage II–IV',
        women: { risk: '6.5%', odds: 'Not established' },
        men: { risk: '10.3%', odds: 'Not established' }
      },
      {
        id: 'breast',
        name: 'Breast cancer (mostly lobular)',
        women: { risk: '37–55%', odds: 'Not established (CARRIERS 2.50, BCAC 0.86)' },
        men: { risk: 'Not established', odds: 'Not established' }
      },
      {
        id: 'colorectal',
        name: 'Colorectal cancer',
        women: { risk: '4%', odds: 'Not established', preliminary: true },
        men: { risk: '7%', odds: 'Not established', preliminary: true }
      }
    ],
    note: 'Any-stage gastric range: lower bound Ryan 2024 (213 families, 883 carriers, corrected for ascertainment, counting occult stage IA found at prophylactic gastrectomy); upper bound Roberts 2019 (41 pedigrees from clinically ascertained families). Pedigree-based any-stage figures did not separate occult stage IA foci found at prophylactic gastrectomy; Ryan 2024 separates them. Breast range spans recent studies. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Risk falls with less selected ascertainment: highest in families meeting gastric cancer criteria, lower in panel-detected carriers.'
    ],
    sections: [
      {
        title: 'Gastric cancer, any stage',
        rows: [
          {
            label: 'Women',
            text: 'By age 80 years: Roberts 2019, 41 pedigrees from 75 clinically ascertained families: 33% (95% CI 21–43%); Hansford 2015, families meeting HDGC criteria: 56% (95% CI 44–69%); Ryan 2024, 213 families with ascertainment correction, including occult stage IA found at gastrectomy: 12.6% (no CI reported). Roberts by family gastric cancers: 3 or more 47% (95% CI 29–60%); 2 or fewer 24% (95% CI 12–36%). NCCN: 25–33% lifetime, against less than 1% in the population. Xicola 2019: 37.2% by age 80 years, sex not specified (penetrance from 38 of 113 families with pedigrees; families identified by panel or clinic testing regardless of criteria); mean age at diagnosis 47 years. BioBank Japan case-control study (10,426 cases, 38,153 controls; East Asian, sexes pooled): CDH1 associated with gastric cancer; odds ratio published but not shown here.'
          },
          {
            label: 'Men',
            text: 'By age 80 years: Roberts 2019: 42% (95% CI 30–56%); Hansford 2015, HDGC-criteria families: 70% (95% CI 59–80%); Ryan 2024, including occult stage IA: 19.1% (no CI reported). Roberts by family gastric cancers: 3 or more 64% (95% CI 43–87%); 2 or fewer 27% (95% CI 15–41%). NCCN: 37–42%. Xicola 2019: 37.2% by age 80 years, sex not specified (penetrance from 38 of 113 families with pedigrees; families identified by panel or clinic testing regardless of criteria); mean age at diagnosis 47 years. BioBank Japan case-control study (10,426 cases, 38,153 controls; East Asian, sexes pooled): CDH1 associated with gastric cancer; odds ratio published but not shown here.'
          }
        ],
        sources: [ 'cdh1Roberts', 'cdh1Hansford', 'cdh1Ryan', 'cdh1Xicola', 'cdh1ForceRisk', 'cdh1Usui' ]
      },
      {
        title: 'Gastric cancer, stage II–IV',
        rows: [
          {
            label: 'Women',
            text: 'By age 80 years: 6.5% (95% CI 3.8–15.1%), Ryan 2024, 213 families, 883 carriers. Counting occult stage IA found at gastrectomy roughly doubles it (see any stage). NCCN: 7%. Stage IA signet ring cell foci in 88–100% of risk-reducing gastrectomies in asymptomatic carriers, judged clinically unimportant. Carriers without a gastric cancer family history may consider surveillance instead of gastrectomy; not yet validated.'
          },
          {
            label: 'Men',
            text: 'By age 80 years: 10.3% (95% CI 6.0–23.6%), Ryan 2024. NCCN: 10%. Stage IA signet ring cell foci in 88–100% of risk-reducing gastrectomies in asymptomatic carriers, judged clinically unimportant. Carriers without a gastric cancer family history may consider surveillance instead of gastrectomy; not yet validated.'
          }
        ],
        sources: [ 'cdh1Ryan', 'cdh1ForceRisk' ]
      },
      {
        title: 'Breast cancer',
        rows: [
          {
            label: 'Women',
            text: 'By age 80 years: Ryan 2024 36.8% (95% CI 25.7–62.9%); Xicola 2019 42.9%; Hansford 2015 42% (95% CI 23–68%); Roberts 2019 55% (95% CI 39–68%). Mean age at diagnosis 54 years in Xicola; typically lobular. CARRIERS: OR 2.50 (95% CI 1.01–7.07, P=0.06), 17 carriers among 32,247 cases; ER-positive OR 3.37 (95% CI 1.24–10.72). BCAC: protein-truncating OR 0.86 (95% CI 0.37–1.98), 11 cases and 12 controls; no overall association. NCCN: 37–55% lifetime, against 12.5%.'
          },
          { label: 'Men', text: 'No estimate.' }
        ],
        sources: [
          'cdh1Ryan',
          'cdh1Xicola',
          'cdh1Hansford',
          'cdh1Roberts',
          'cdh1Carriers',
          'cdh1Bcac',
          'cdh1ForceRisk'
        ]
      },
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: 'By age 80 years: 4% (95% CI 0–11%). Insufficient evidence for extra screening.'
          },
          {
            label: 'Men',
            text: 'By age 80 years: 7% (95% CI 0–17%). Insufficient evidence for extra screening.'
          }
        ],
        sources: [ 'cdh1Roberts', 'cdh1Igclc', 'cdh1ForceRisk' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Breast screening and post-gastrectomy care here; gastric decision at an expert center.',
      summary: 'If the stomach is removed, nutrition follow-up is lifelong here.',
      steps: [
        {
          title: 'Coordinate high-risk breast screening',
          decision: 'MRI is key; lobular cancer is hard to see on mammography.',
          actions: [
            [
              'Age 25 years, or earlier if a relative had breast cancer younger',
              'Breast awareness and clinical breast examination every 6–12 months.',
              [ 'cdh1Force' ]
            ],
            [
              'Age 30 years onward, or earlier for family history',
              'Yearly contrast breast MRI and yearly mammogram (NCCN). IGCLC: MRI from 30 years, mammography from 40 years, considered from 35 years case by case; the age to stop MRI is not clear, and continuing beyond 50 years may help.',
              [ 'cdh1Force', 'cdh1Igclc' ]
            ],
            [
              'Patient asks about surgery or medication',
              'Risk-reducing mastectomy lowers risk by about 90% without proven survival benefit; IGCLC does not usually advise it before 30 or after 60 years. Endocrine prevention lowers risk by about 50% in high-risk women, with no lobular-specific trial, and may be less reliable after gastrectomy.',
              [ 'cdh1Force', 'cdh1Igclc' ]
            ],
            [ 'Breast symptom or abnormal imaging', 'Diagnostic breast evaluation.', [ 'breastDiagnosis' ] ]
          ]
        },
        {
          title: 'Manage nutrition after total gastrectomy',
          decision: 'Lifelong, here, with a dietitian and the surgical team.',
          actions: [
            [
              'After total gastrectomy, lifelong',
              'High-potency multivitamin with correctly dosed vitamin B12, iron (intravenous for iron-deficiency anemia), calcium citrate in divided doses 4–5 hours apart from iron, and vitamin D. Monitor vitamins A, D, E, and K and watch for iron-deficiency anemia.',
              [ 'cdh1Igclc' ]
            ],
            [
              'After total gastrectomy',
              'Baseline bone density scan, repeated every 2–5 years. Encourage weight-bearing exercise; intravenous bisphosphonates preferred for osteoporosis.',
              [ 'cdh1Igclc' ]
            ],
            [
              'Sudden abdominal pain after gastrectomy',
              'Urgent surgical assessment for late internal hernia.',
              [ 'cdh1Igclc' ]
            ]
          ]
        },
        {
          title: 'Refer the gastric decision',
          decision: 'Gastrectomy or endoscopic surveillance, decided with a CDH1-experienced team on family history, age, findings, and preference.',
          actions: [
            [
              'Stage IB or higher gastric cancer, persistent unexplained symptoms (weight loss, early satiety, anemia, abdominal pain), or high-risk endoscopic findings',
              'Total gastrectomy is recommended.',
              [ 'cdh1Force' ]
            ],
            [
              'Family with confirmed hereditary diffuse gastric cancer',
              'Discuss prophylactic total gastrectomy regardless of endoscopic findings, ideally at 20–30 years, not usually after 70 years, at a center with published outcomes.',
              [ 'cdh1Igclc' ]
            ],
            [
              'No family history of gastric cancer',
              'Endoscopic surveillance is a reasonable alternative while gastrectomy is still considered; risk is lower in these carriers.',
              [ 'cdh1Igclc', 'cdh1Ryan', 'cdh1Force' ]
            ],
            [
              'Surveillance chosen or gastrectomy deferred',
              'Upper endoscopy under anesthesia every 6–12 months (NCCN) or yearly (IGCLC) at an expert center: targeted biopsies plus 28–30 random biopsies across cardia, fundus, body, transition zone, and antrum. Probably not useful beyond 70 years.',
              [ 'cdh1Force', 'cdh1Igclc' ]
            ],
            [
              'Any upper endoscopy, or no endoscopy planned',
              'Test for H. pylori and treat if positive.',
              [ 'cdh1Force', 'cdh1Igclc' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers, test relatives',
          decision: 'The CDH1 result alone does not justify these.',
          actions: [
            [
              'Colorectal screening',
              'Population screening, earlier only if family history warrants; evidence is insufficient for extra screening.',
              [ 'cdh1Igclc', 'cdh1Force' ]
            ],
            [
              'Pregnancy planned after gastrectomy',
              'Wait at least 6–12 months after surgery for weight and nutrition to stabilize; involve obstetrics and maternal medicine. Use contraception that does not depend on absorption, such as an IUD, not the oral pill.',
              [ 'cdh1Igclc' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to all first-degree relatives (50% transmission). Test children from the legal age of consent (generally 16–18 years), earlier only if early-onset gastric cancer is in the family; the expert team sets the age to start endoscopy. Noncarriers follow population screening for their own history. Discuss prenatal and preimplantation genetic diagnosis with carriers planning a family.',
              [ 'cdh1Igclc', 'cdh1Clingen', 'cdh1Force' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'H. pylori testing and post-gastrectomy care here; gastric decision at an expert center.',
      summary: 'If the stomach is removed, nutrition follow-up is lifelong here.',
      steps: [
        {
          title: 'Manage nutrition after total gastrectomy',
          decision: 'Lifelong, here, with a dietitian and the surgical team.',
          actions: [
            [
              'After total gastrectomy, lifelong',
              'High-potency multivitamin with correctly dosed vitamin B12, iron (intravenous for iron-deficiency anemia), calcium citrate in divided doses 4–5 hours apart from iron, and vitamin D. Monitor vitamins A, D, E, and K and watch for iron-deficiency anemia.',
              [ 'cdh1Igclc' ]
            ],
            [
              'After total gastrectomy',
              'Baseline bone density scan, repeated every 2–5 years. Encourage weight-bearing exercise; intravenous bisphosphonates preferred for osteoporosis.',
              [ 'cdh1Igclc' ]
            ],
            [
              'Sudden abdominal pain after gastrectomy',
              'Urgent surgical assessment for late internal hernia.',
              [ 'cdh1Igclc' ]
            ]
          ]
        },
        {
          title: 'Refer the gastric decision',
          decision: 'Gastrectomy or endoscopic surveillance, decided with a CDH1-experienced team on family history, age, findings, and preference.',
          actions: [
            [
              'Stage IB or higher gastric cancer, persistent unexplained symptoms (weight loss, early satiety, anemia, abdominal pain), or high-risk endoscopic findings',
              'Total gastrectomy is recommended.',
              [ 'cdh1Force' ]
            ],
            [
              'Family with confirmed hereditary diffuse gastric cancer',
              'Discuss prophylactic total gastrectomy regardless of endoscopic findings, ideally at 20–30 years, not usually after 70 years, at a center with published outcomes.',
              [ 'cdh1Igclc' ]
            ],
            [
              'No family history of gastric cancer',
              'Endoscopic surveillance is a reasonable alternative while gastrectomy is still considered; risk is lower in these carriers.',
              [ 'cdh1Igclc', 'cdh1Ryan', 'cdh1Force' ]
            ],
            [
              'Surveillance chosen or gastrectomy deferred',
              'Upper endoscopy under anesthesia every 6–12 months (NCCN) or yearly (IGCLC) at an expert center: targeted biopsies plus 28–30 random biopsies across cardia, fundus, body, transition zone, and antrum. Probably not useful beyond 70 years.',
              [ 'cdh1Force', 'cdh1Igclc' ]
            ],
            [
              'Any upper endoscopy, or no endoscopy planned',
              'Test for H. pylori and treat if positive.',
              [ 'cdh1Force', 'cdh1Igclc' ]
            ]
          ]
        },
        {
          title: 'Refer on triggers, test relatives',
          decision: 'The CDH1 result alone does not justify these.',
          actions: [
            [
              'Colorectal screening',
              'Population screening, earlier only if family history warrants; evidence is insufficient for extra screening.',
              [ 'cdh1Igclc', 'cdh1Force' ]
            ],
            [
              'Cancer genetics',
              'Offer testing to all first-degree relatives (50% transmission). Test children from the legal age of consent (generally 16–18 years), earlier only if early-onset gastric cancer is in the family; the expert team sets the age to start endoscopy. Noncarriers follow population screening for their own history. Discuss prenatal and preimplantation genetic diagnosis with carriers planning a family.',
              [ 'cdh1Igclc', 'cdh1Clingen', 'cdh1Force' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No CDH1-specific screening for colorectal, ovarian, prostate, or other cancers; use population screening adjusted for family history. No relationship with familial ovarian cancer.',
    sources: [ 'cdh1Force', 'cdh1Igclc', 'cdh1Clingen' ]
  },
  otherGuidance: null,
  closingNote: 'After a gastric or breast cancer, coordinate with the treating team; the other organ still needs its own plan.',
  details: [
    {
      title: 'Severity',
      text: 'Experts disagree on how well endoscopy detects early diffuse gastric cancer, hence random biopsies and gastrectomy. The stage IA foci in most gastrectomy specimens are of uncertain significance. CDH1 predicts susceptibility, not stage or prognosis.',
      sources: [ 'cdh1Ryan', 'cdh1Igclc', 'cancerPrognosis' ]
    },
    {
      title: 'Costs of gastrectomy',
      text: 'Removes most gastric cancer risk but affects eating, weight, vitamin and mineral levels, and bone, with lifelong follow-up. Limit to centers that publish outcomes and manage complications well.',
      sources: [ 'cdh1Force', 'cdh1Igclc' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive. A carrier without a gastric cancer family history likely sits at the lower end of risk; exact variant and family history change management.',
      sources: [ 'cdh1Clingen', 'cdh1Roberts', 'cdh1Xicola', 'cdh1Ryan' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic CDH1 condition is described; the syndrome is autosomal dominant. Refer two reported variants to clinical genetics to confirm the genotype.',
    sources: [ 'cdh1Clingen' ]
  },
  notes: [
    'Risk figures are cumulative to age 80 years, not remaining risk at the patient’s current age. Ranges span studies rather than a confidence interval.',
    'The US schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, Esophageal, and Gastric) and the Breast, Ovarian, Pancreatic, and Prostate guideline that FORCE labels Version 1.2027, as summarized by FORCE (page updated September 21, 2026); the primary NCCN documents were not accessed. The GeneReviews chapter was not read because NCBI Bookshelf showed a bot check. NCCN lifetime ranges in the details are from FORCE, and their age horizon was not verified.',
    'International guidance differs. The 2020 IGCLC guideline (Blair et al.) still advises carriers from families with hereditary diffuse gastric cancer to consider prophylactic gastrectomy regardless of endoscopic findings and uses yearly endoscopy; current NCCN, as summarized by FORCE, presents gastrectomy and endoscopy every 6–12 months as options unless trigger findings are present. IGCLC starts mammography at age 40 years, against age 30 years in NCCN via FORCE.',
    'Xicola 2019 was read as an abstract only, and the BioBank Japan gastric study (Usui 2023) as an abstract only. Exact variant, family history of gastric cancer, prior surgery, and organs present change management. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'cdh1Force', 'cdh1ForceRisk', 'cdh1Igclc', 'cdh1Ryan', 'cdh1Xicola', 'cdh1Usui' ],
  sources: {
    cdh1Force: {
      title: 'CDH1: options for managing cancer risk',
      label: 'FORCE · CDH1 risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/cdh1/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Version 1.2026 (Colorectal, Endometrial, Esophageal, and Gastric) and the Breast, Ovarian, Pancreatic, and Prostate guideline labeled Version 1.2027. Gastrectomy recommended for stage IB or higher cancer, persistent symptoms, or high-risk findings; otherwise shared decision between gastrectomy and endoscopy every 6–12 months; H. pylori testing with endoscopy; breast MRI and mammogram yearly from age 30 years. Page updated September 21, 2026.'
    },
    cdh1ForceRisk: {
      title: 'CDH1: cancer risks',
      label: 'FORCE · CDH1 cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/cdh1/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'NCCN lifetime ranges with no age horizon stated, citing NCCN and Ryan 2024. Lists other cancer risks as unclear. Page updated September 21, 2026.'
    },
    cdh1Igclc: {
      title: 'Hereditary diffuse gastric cancer: updated clinical practice guidelines',
      label: 'Blair et al. (IGCLC) · Lancet Oncol 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7116190/',
      type: 'International consensus guideline',
      note: 'Prophylactic total gastrectomy for carriers from HDGC families, ideally age 20–30 years; yearly endoscopy with 28–30 random biopsies for those declining; surveillance offered to carriers without family history of gastric cancer; breast MRI from age 30 years and mammography from age 40 years; post-gastrectomy nutrition, bone, and pregnancy care; no extra colorectal screening.'
    },
    cdh1Ryan: {
      title: 'Germline CDH1 variants and lifetime cancer risk',
      label: 'Ryan et al. · JAMA 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11372503/',
      type: 'Retrospective family cohort with ascertainment correction',
      note: '213 families, 883 carriers. By age 80 years: advanced (stage II–IV) gastric cancer 10.3% in men and 6.5% in women; counting occult stage IA cancers found at risk-reducing gastrectomy, 19.1% and 12.6% (eTable 2, no CI in text); breast cancer 36.8% in women. Full text read.'
    },
    cdh1Roberts: {
      title: 'Comparison of CDH1 penetrance estimates in clinically ascertained families vs families ascertained for multiple gastric cancers',
      label: 'Roberts et al. · JAMA Oncol 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6604087/',
      type: 'Family-based penetrance study',
      note: '75 families, 238 carriers; penetrance from 41 complete pedigrees. By age 80 years: gastric 42% men and 33% women; breast 55%; colorectal 7% men and 4% women.'
    },
    cdh1Hansford: {
      title: 'Hereditary diffuse gastric cancer syndrome: CDH1 mutations and beyond',
      label: 'Hansford et al. · JAMA Oncol 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26182300/',
      type: 'Family-based penetrance study',
      note: 'Abstract read. 75 families meeting HDGC criteria; by age 80 years gastric cancer 70% in men and 56% in women, breast cancer 42%.'
    },
    cdh1Xicola: {
      title: 'Clinical features and cancer risk in families with pathogenic CDH1 variants irrespective of clinical criteria',
      label: 'Xicola et al. · J Med Genet 2019',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31296550/',
      type: 'Family-based penetrance study',
      note: 'Abstract read. 113 probands from panel testing and an academic program; by age 80 years gastric cancer 37.2% and breast cancer 42.9%; 36% of families had breast but no gastric cancer. The abstract gives the 37.2% gastric figure without a sex; NCCN’s 37–42% (men) and 25–33% (women) ranges suggest it may be the men’s figure with a women’s figure near 25%, but the full text was behind a bot check on October 23, 2026, so neither is placed by sex.'
    },
    cdh1Carriers: {
      title: 'A population-based study of genes previously implicated in breast cancer',
      label: 'Hu et al. (CARRIERS) · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8127622/',
      type: 'Population-based case-control study',
      note: 'CDH1: 17 of 32,247 cases and 6 of 32,544 controls; OR 2.50 (95% CI 1.01–7.07), P=0.06; ER-positive OR 3.37.'
    },
    cdh1Bcac: {
      title: 'Breast cancer risk genes: association analysis in more than 113,000 women',
      label: 'Breast Cancer Association Consortium · NEJM 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611105/',
      type: 'Population-based case-control study',
      note: 'CDH1 protein-truncating variants: OR 0.86 (95% CI 0.37–1.98) in population-based studies; lobular cancer not analyzed separately in the figures read.'
    },
    cdh1Usui: {
      title: 'Helicobacter pylori, homologous-recombination genes, and gastric cancer',
      label: 'Usui et al. · NEJM 2023',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36988593/',
      type: 'Case-control study',
      note: 'Abstract read. 10,426 gastric cancer cases and 38,153 controls in BioBank Japan; CDH1 among nine genes associated with gastric cancer; OR value not read.'
    },
    cdh1Clingen: {
      title: 'ClinGen gene-disease validity: CDH1',
      label: 'ClinGen · CDH1',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:1748',
      type: 'Expert curation',
      note: 'CDH1-related diffuse gastric and lobular breast cancer syndrome, autosomal dominant: Definitive (March 22, 2024). Familial ovarian cancer: No Known Disease Relationship (2017).'
    }
  }
};
