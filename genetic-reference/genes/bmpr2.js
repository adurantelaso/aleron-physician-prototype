// BMPR2 record for the Aleron reference (Invitae test 16001). Heterozygous page.
// Shared plan steps are defined once so the women's and men's plans stay identical
// except for the contraception and pregnancy step.
export default {
  symbol: 'BMPR2',
  genotype: 'Heterozygous',
  meta: {
    full: 'bone morphogenetic protein receptor type 2',
    sub: 'Heritable pulmonary arterial hypertension',
    tags: 'heritable pulmonary arterial hypertension HPAH PAH idiopathic pulmonary hypertension BMPR2 lungs right heart failure echocardiography NT-proBNP appetite suppressants fenfluramine methamphetamine dasatinib pregnancy congenital heart disease autosomal dominant'
  },
  summary: 'BMPR2 is the commonest genetic cause of pulmonary arterial hypertension (PAH), with lifetime penetrance about 42% in women and 14% in men in PAH families. Carriers are diagnosed younger and sicker, so yearly multimodal screening aims to find PAH early.',
  table: {
    caption: 'Pulmonary arterial hypertension risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'penetrance', label: 'Lifetime penetrance (%)' },
      { key: 'incidence', label: 'Yearly incidence in screened carriers (%)' }
    ],
    rows: [
      {
        id: 'pah',
        name: 'Pulmonary arterial hypertension',
        women: { penetrance: '42%', incidence: '3.5% per year' },
        men: { penetrance: '14%', incidence: '0.99% per year' }
      },
      {
        id: 'chd',
        name: 'Congenital heart disease',
        women: { penetrance: 'Not established', incidence: 'Not established', preliminary: true },
        men: { penetrance: 'Not established', incidence: 'Not established', preliminary: true }
      }
    ],
    note: 'Penetrance in PAH families, no age horizon; cumulative, not remaining risk at the patient’s current age. Incidence from 55 screened adult carriers: 5 PAH cases (2 at entry catheterization, 3 during follow-up) over 215.6 patient-years; includes prevalent cases, very imprecise. † Limited association.'
  },
  riskDetails: {
    notes: [
      'Families were ascertained through affected relatives; a panel carrier without family history may have lower risk. Penetrance figures are rough sibship estimates. Overall lifetime risk 20% (ESC/ERS) or 20–30% (ClinGen).',
      'The hazard ratios below compare carriers with non-carriers among patients who already have PAH; they are not risks against the general population.'
    ],
    sections: [
      {
        title: 'Pulmonary arterial hypertension',
        rows: [
          {
            label: 'Women',
            text: 'About 42% lifetime (53 registry families, 232 affected among 1,683 at-risk siblings; no CI). Affected women outnumbered men about 3 to 1 (177 and 59). Screened carriers: 3.5% per year (4 cases over 114.4 patient-years, entry cases included); no CI.'
          },
          {
            label: 'Men',
            text: 'About 14% lifetime; screened carriers 0.99% per year (1 case over 101.2 patient-years); no CI.'
          },
          {
            label: 'Screening cohort',
            text: '55 asymptomatic adult carriers (26 men, median age 37 years), 215.6 patient-years over a mean 47 ± 27 months (118.8 of them in the optional long-term phase, 36 carriers). Entry catheterization: mild PAH in 2 (3.6%) and exercise PH in 12 (21.8%), all missed by echocardiography and NT-proBNP. 3 later cases, each with tricuspid regurgitation velocity above 2.8 m/s. 5 cases in all, 2.3% per year counting the entry cases. Screen-detected cases were milder than routine-care index cases (median mean pulmonary artery pressure 29 against 58 mmHg; median PVR 7.3 against 15.4 WU); none died (possible lead-time bias). Amsterdam cohort: 2 of 28 developed PAH over 4 years with normal NT-proBNP and echocardiography.'
          },
          {
            label: 'Age at diagnosis',
            text: 'Carriers 35.4 years (SD 14.8) against 42.0 years (SD 17.8) in non-carriers (1,550 patients with PAH). Registry families: 34.6 ± 14.9 years; about 90% of affected carriers diagnosed by age 55–57 years.'
          },
          {
            label: 'Compared with non-carriers with PAH',
            text: 'Higher mean pulmonary artery pressure (60.5 against 56.4 mmHg) and PVR (16.6 against 12.9 WU), lower cardiac index (2.11 against 2.51 L/min/m²), rarely vasoreactive (3% against 16%). Adjusted HR 1.42 (95% CI 1.15–1.75) for death or lung transplant and 1.27 (95% CI 1.00–1.60) for death, similar by sex, stronger at younger diagnosis.'
          }
        ],
        sources: [ 'bmpr2Larkin', 'bmpr2Esc', 'bmpr2Actionability', 'bmpr2Delphi', 'bmpr2Toth', 'bmpr2Evans' ]
      },
      {
        title: 'Congenital heart disease',
        rows: [
          { label: 'Women', text: 'Sexes pooled: ClinGen: Limited (2023). No risk estimate established.' },
          { label: 'Men', text: 'Sexes pooled: ClinGen: Limited (2023). No risk estimate established.' }
        ],
        sources: [ 'bmpr2ClinGenChd' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate yearly screening and drug cautions here; refer findings and pregnancy.',
      summary: 'Abnormal results, diagnosis, and pregnancy planning go to a pulmonary hypertension center.',
      steps: [
        {
          title: 'Screen for PAH yearly',
          decision: 'No screening strategy is validated, and echocardiography alone misses early PAH.',
          actions: [
            [
              'At result, then every review',
              'Ask about breathlessness on lighter exertion, fatigue, chest pain, palpitations, exertional light-headedness or fainting, and ankle swelling; record WHO functional class. Teach these symptoms; new ones should not wait for the yearly visit.',
              [ 'bmpr2Esc', 'bmpr2Consensus' ]
            ],
            [
              'At result, then every year',
              'Echocardiogram with peak tricuspid regurgitation velocity (m/s) and right-heart signs, NT-proBNP (pg/mL), 12-lead ECG, and pulmonary function with DLCO (% predicted). ESC/ERS: counseling and annual multimodal screening for carriers (class I, level B).',
              [ 'bmpr2Esc', 'bmpr2Consensus', 'bmpr2Delphi' ]
            ],
            [
              'Every review',
              'Compare with the previous year, not only normal limits. Normal echocardiogram and NT-proBNP do not exclude early PAH.',
              [ 'bmpr2Delphi', 'bmpr2Toth' ]
            ],
            [
              'Choosing an algorithm',
              'DETECT is validated only for systemic sclerosis (class I, level B); the best combination and interval for carriers are undefined. In 21 of 54 carriers with a normal ECG, DLCO 70% predicted or higher, and low-probability CPET at baseline, none had PAH (3 had exercise PH); hypothesis-generating.',
              [ 'bmpr2Esc', 'bmpr2Delphi' ]
            ],
            [
              'Sleep apnea or high blood pressure',
              'Treat conditions that can worsen pulmonary hypertension.',
              [ 'bmpr2Actionability' ]
            ]
          ]
        },
        {
          title: 'Record drug and exposure cautions',
          decision: 'Add a chart alert every prescriber will see.',
          actions: [
            [
              'Weight-loss drugs or appetite suppressants',
              'Avoid. Aminorex, fenfluramine, dexfenfluramine, and benfluorex have a definite PAH association.',
              [ 'bmpr2Esc', 'bmpr2Actionability' ]
            ],
            [
              'Stimulants',
              'Advise against methamphetamine (definite association), cocaine, and amphetamines (possible). Weigh prescription amphetamine individually; report new breathlessness.',
              [ 'bmpr2Esc', 'bmpr2Actionability' ]
            ],
            [
              'Cancer or antiviral treatment',
              'Tell the treating team: dasatinib has a definite PAH association; bosutinib, ponatinib, carfilzomib, interferon alfa and beta, and sofosbuvir possible.',
              [ 'bmpr2Esc' ]
            ],
            [
              'Any new prescription or supplement',
              'Check against the complete ESC/ERS 2022 Table 7 list. Other possible associations include alkylating agents (cyclophosphamide, mitomycin C), leflunomide, phenylpropanolamine, L-tryptophan, St John’s wort, and indirubin (Qing-Dai).',
              [ 'bmpr2Esc' ]
            ],
            [
              'High altitude',
              'No carrier data; hypoxia is an anecdotal concern. Report breathlessness at altitude promptly.',
              [ 'bmpr2Actionability' ]
            ]
          ]
        },
        {
          title: 'Refer diagnosis to a PH center',
          decision: 'The PH center decides on catheterization, exercise testing, and treatment; refer at the trigger.',
          actions: [
            [
              'At result',
              'Refer once to agree who runs which part of screening. Consensus places the full annual assessment with a PH expert, with interim NT-proBNP locally.',
              [ 'bmpr2Consensus', 'bmpr2Esc' ]
            ],
            [
              'Tricuspid regurgitation velocity above 2.8 m/s, other echocardiographic PH signs, or rising NT-proBNP',
              'Refer. With a PAH family history, intermediate or high echocardiographic probability goes to further testing, including right heart catheterization when it would change management.',
              [ 'bmpr2Esc' ]
            ],
            [
              'Abnormal ECG, DLCO below 70% predicted, or unexplained low exercise capacity',
              'Refer for cardiopulmonary exercise testing and assessment.',
              [ 'bmpr2Delphi' ]
            ],
            [
              'Rapidly worsening symptoms, fainting on mild exertion, or right heart failure signs',
              'Immediate assessment at a hospital or PH center.',
              [ 'bmpr2Esc' ]
            ],
            [
              'Mild or exercise PH',
              'Keep in PH center follow-up. PAH drugs are unproven below mean pulmonary artery pressure 25 mmHg and PVR 3 WU, or in exercise PH.',
              [ 'bmpr2Esc' ]
            ]
          ]
        },
        {
          title: 'Arrange counseling and family testing',
          decision: 'Relatives who test negative have general-population risk.',
          actions: [
            [
              'At result',
              'Genetic counseling with PAH experience: penetrance, at-risk relatives, reproduction, discrimination, and psychological effects.',
              [ 'bmpr2Esc', 'bmpr2Wsph' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer familial variant testing. Carriers start the same screening; negative relatives need none. Relatives who decline should know the early symptoms. Each child has a 50% chance of inheriting it.',
              [ 'bmpr2Esc', 'bmpr2Consensus' ]
            ],
            [
              'Children of a carrier',
              'Decide predictive testing with genetics by the child’s maturity. No start age for screening carrier children is established.',
              [ 'bmpr2Consensus', 'bmpr2Delphi' ]
            ]
          ]
        },
        {
          title: 'Plan contraception and pregnancy',
          decision: 'Ask at each review; involve the PH center before conception.',
          actions: [
            [
              'Contraception',
              'Discuss options. Estrogen-containing contraception and hormone therapy are an anecdotal concern; many experts prefer an intrauterine device. No consensus.',
              [ 'bmpr2Actionability' ]
            ],
            [
              'Planning pregnancy',
              'Preconception genetic counseling (50% transmission; preimplantation and prenatal testing available) and tell the PH center. Pregnancy is a debated trigger for PAH onset.',
              [ 'bmpr2Esc', 'bmpr2Consensus', 'bmpr2Wsph' ]
            ],
            [
              'Pregnant',
              'PH center and obstetrics agree surveillance through delivery; expert opinion suggests monthly Doppler echocardiography in the second and third trimesters.',
              [ 'bmpr2Delphi' ]
            ],
            [
              'PAH diagnosed',
              'Pregnancy is advised against; maternal mortality is 11–25%. Counsel promptly at an experienced PH center if considering or pregnant.',
              [ 'bmpr2Esc' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate yearly screening and drug cautions here; refer abnormal findings.',
      summary: 'Risk is lower than in women but not low.',
      steps: [
        {
          title: 'Screen for PAH yearly',
          decision: 'No screening strategy is validated, and echocardiography alone misses early PAH.',
          actions: [
            [
              'At result, then every review',
              'Ask about breathlessness on lighter exertion, fatigue, chest pain, palpitations, exertional light-headedness or fainting, and ankle swelling; record WHO functional class. Teach these symptoms; new ones should not wait for the yearly visit.',
              [ 'bmpr2Esc', 'bmpr2Consensus' ]
            ],
            [
              'At result, then every year',
              'Echocardiogram with peak tricuspid regurgitation velocity (m/s) and right-heart signs, NT-proBNP (pg/mL), 12-lead ECG, and pulmonary function with DLCO (% predicted). ESC/ERS: counseling and annual multimodal screening for carriers (class I, level B).',
              [ 'bmpr2Esc', 'bmpr2Consensus', 'bmpr2Delphi' ]
            ],
            [
              'Every review',
              'Compare with the previous year, not only normal limits. Normal echocardiogram and NT-proBNP do not exclude early PAH.',
              [ 'bmpr2Delphi', 'bmpr2Toth' ]
            ],
            [
              'Choosing an algorithm',
              'DETECT is validated only for systemic sclerosis (class I, level B); the best combination and interval for carriers are undefined. In 21 of 54 carriers with a normal ECG, DLCO 70% predicted or higher, and low-probability CPET at baseline, none had PAH (3 had exercise PH); hypothesis-generating.',
              [ 'bmpr2Esc', 'bmpr2Delphi' ]
            ],
            [
              'Sleep apnea or high blood pressure',
              'Treat conditions that can worsen pulmonary hypertension.',
              [ 'bmpr2Actionability' ]
            ]
          ]
        },
        {
          title: 'Record drug and exposure cautions',
          decision: 'Add a chart alert every prescriber will see.',
          actions: [
            [
              'Weight-loss drugs or appetite suppressants',
              'Avoid. Aminorex, fenfluramine, dexfenfluramine, and benfluorex have a definite PAH association.',
              [ 'bmpr2Esc', 'bmpr2Actionability' ]
            ],
            [
              'Stimulants',
              'Advise against methamphetamine (definite association), cocaine, and amphetamines (possible). Weigh prescription amphetamine individually; report new breathlessness.',
              [ 'bmpr2Esc', 'bmpr2Actionability' ]
            ],
            [
              'Cancer or antiviral treatment',
              'Tell the treating team: dasatinib has a definite PAH association; bosutinib, ponatinib, carfilzomib, interferon alfa and beta, and sofosbuvir possible.',
              [ 'bmpr2Esc' ]
            ],
            [
              'Any new prescription or supplement',
              'Check against the complete ESC/ERS 2022 Table 7 list. Other possible associations include alkylating agents (cyclophosphamide, mitomycin C), leflunomide, phenylpropanolamine, L-tryptophan, St John’s wort, and indirubin (Qing-Dai).',
              [ 'bmpr2Esc' ]
            ],
            [
              'High altitude',
              'No carrier data; hypoxia is an anecdotal concern. Report breathlessness at altitude promptly.',
              [ 'bmpr2Actionability' ]
            ]
          ]
        },
        {
          title: 'Refer diagnosis to a PH center',
          decision: 'The PH center decides on catheterization, exercise testing, and treatment; refer at the trigger.',
          actions: [
            [
              'At result',
              'Refer once to agree who runs which part of screening. Consensus places the full annual assessment with a PH expert, with interim NT-proBNP locally.',
              [ 'bmpr2Consensus', 'bmpr2Esc' ]
            ],
            [
              'Tricuspid regurgitation velocity above 2.8 m/s, other echocardiographic PH signs, or rising NT-proBNP',
              'Refer. With a PAH family history, intermediate or high echocardiographic probability goes to further testing, including right heart catheterization when it would change management.',
              [ 'bmpr2Esc' ]
            ],
            [
              'Abnormal ECG, DLCO below 70% predicted, or unexplained low exercise capacity',
              'Refer for cardiopulmonary exercise testing and assessment.',
              [ 'bmpr2Delphi' ]
            ],
            [
              'Rapidly worsening symptoms, fainting on mild exertion, or right heart failure signs',
              'Immediate assessment at a hospital or PH center.',
              [ 'bmpr2Esc' ]
            ],
            [
              'Mild or exercise PH',
              'Keep in PH center follow-up. PAH drugs are unproven below mean pulmonary artery pressure 25 mmHg and PVR 3 WU, or in exercise PH.',
              [ 'bmpr2Esc' ]
            ]
          ]
        },
        {
          title: 'Arrange counseling and family testing',
          decision: 'Relatives who test negative have general-population risk.',
          actions: [
            [
              'At result',
              'Genetic counseling with PAH experience: penetrance, at-risk relatives, reproduction, discrimination, and psychological effects.',
              [ 'bmpr2Esc', 'bmpr2Wsph' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Preconception genetic counseling (50% transmission; preimplantation and prenatal testing available).',
              [ 'bmpr2Esc', 'bmpr2Wsph' ]
            ],
            [
              'Parents, siblings, and adult children',
              'Offer familial variant testing. Carriers start the same screening; negative relatives need none. Relatives who decline should know the early symptoms. Each child has a 50% chance of inheriting it.',
              [ 'bmpr2Esc', 'bmpr2Consensus' ]
            ],
            [
              'Children of a carrier',
              'Decide predictive testing with genetics by the child’s maturity. No start age for screening carrier children is established.',
              [ 'bmpr2Consensus', 'bmpr2Delphi' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No screening for the limited congenital heart disease association.',
    sources: [ 'bmpr2ClinGenChd' ]
  },
  otherGuidance: null,
  closingNote: 'If PAH is diagnosed, the PH center owns treatment; continue family testing, drug cautions, and pregnancy counseling here.',
  details: [
    {
      title: 'Severity',
      text: 'Before PAH-specific therapy, median survival from diagnosis was 2.8 years. Most patients are diagnosed more than 2 years after symptom onset, usually at an advanced stage.',
      sources: [ 'bmpr2Actionability', 'bmpr2Evans', 'bmpr2Esc' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for PAH (2020), one of 12 definitive genes (2024 World Symposium); adult actionability Moderate. Haploinsufficiency with incomplete penetrance; more than 650 variants reported. About 75% of familial PAH.',
      sources: [ 'bmpr2ClinGen', 'bmpr2Welch', 'bmpr2Wsph', 'bmpr2Actionability' ]
    },
    {
      title: 'Treatment if PAH develops',
      text: 'Right heart catheterization at a PH center sets risk-based therapy. Long-term calcium channel blockers seldom apply. PAH drugs improved 6-minute walk distance by 27.9–39.9 m; mortality benefit inconclusive.',
      sources: [ 'bmpr2Esc', 'bmpr2Evans', 'bmpr2Actionability' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'No biallelic BMPR2 condition is established; these figures come from heterozygous carriers. Refer a second reported variant to a PH center and clinical genetics.',
    sources: [ 'bmpr2Welch', 'bmpr2Esc' ]
  },
  notes: [
    'The screening recommendation follows the 2022 ESC/ERS pulmonary hypertension guideline (class I, level B for counselling and annual screening of carriers of PAH-causing variants), read in full from the European Heart Journal version. The guideline says no accepted screening strategy exists. In DELPHI-2, echocardiography and NT-proBNP missed both PAH cases found at entry catheterization (and all 12 exercise PH cases); the 3 later cases had TRV above 2.8 m/s. The multimodal test list follows DELPHI-2 and the 2023 international consensus. US guidance was not reviewed.',
    'Read secondhand or in part: the GeneReviews heritable PAH overview (Geiger et al., revised 2026) was read only as its abstract because NCBI Bookshelf showed a bot check and the Europe PMC copy was blocked; its management section was not checked. The 2024 World Symposium genetics task force paper, the 2023 consensus statement, ClinGen curations, Larkin et al., Evans et al., and DELPHI-2 were read in full or in their main text.',
    'Penetrance comes from families ascertained through affected members and yearly incidence from one 55-person cohort. An unestablished risk does not mean zero risk. This page assumes a pathogenic or likely pathogenic BMPR2 variant; a variant of uncertain significance does not start this pathway.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'bmpr2Esc', 'bmpr2Delphi', 'bmpr2Consensus', 'bmpr2GeneReviews', 'bmpr2Wsph', 'bmpr2Larkin' ],
  sources: {
    bmpr2Esc: {
      title: '2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension',
      label: 'ESC/ERS · Pulmonary hypertension 2022',
      url: 'https://academic.oup.com/eurheartj/article/43/38/3618/6673929',
      type: 'European professional guideline',
      note: 'Humbert et al., Eur Heart J 2022;43:3618–3731. Counselling and annual screening for carriers of PAH-causing variants and first-degree relatives of patients with heritable PAH (class I, level B); multimodal screening; DETECT for systemic sclerosis only; echocardiographic probability (TRV 2.8 m/s); warning signs; drugs and toxins (Table 7); genetic counselling; pregnancy. Read in full.'
    },
    bmpr2Larkin: {
      title: 'Longitudinal analysis casts doubt on the presence of genetic anticipation in heritable pulmonary arterial hypertension',
      label: 'Larkin et al. · Am J Respir Crit Care Med 2012',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3530218/',
      type: 'Family registry study',
      note: '53 BMPR2 families, 249 affected and 106 unaffected carriers. Penetrance about 27% overall, 42% in women, 14% in men (sibship estimate); mean age at diagnosis or death 34.6 ± 14.9 years; about 90% diagnosed by age 55 years.'
    },
    bmpr2Delphi: {
      title: 'Screening for pulmonary arterial hypertension in adults carrying a BMPR2 mutation',
      label: 'Montani et al. (DELPHI-2) · Eur Respir J 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8295506/',
      type: 'Prospective screening cohort',
      note: '55 asymptomatic carriers screened yearly with ECG, lung function with DLCO, 6-minute walk, CPET, echocardiography, and NT-proBNP. Baseline mild PAH 3.6%, exercise PH 21.8%; incidence 2.3% per year (3.5% women, 0.99% men); echocardiography alone missed cases; monthly echocardiography proposed in later pregnancy.'
    },
    bmpr2Evans: {
      title: 'BMPR2 mutations and survival in pulmonary arterial hypertension: an individual participant data meta-analysis',
      label: 'Evans et al. · Lancet Respir Med 2016',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4737700/',
      type: 'Individual participant data meta-analysis',
      note: '1,550 patients with PAH, 448 carriers. Carriers younger at diagnosis (35.4 against 42.0 years), worse haemodynamics, vasoreactive 3% against 16%; death or transplantation HR 1.42 (1.15–1.75), all-cause death HR 1.27 (1.00–1.60).'
    },
    bmpr2Toth: {
      title: 'Deep phenotyping of unaffected carriers of pathogenic BMPR2 variants screened for pulmonary arterial hypertension',
      label: 'Tóth et al. · Eur Respir J 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11447285/',
      type: 'Screening cohort',
      note: '28 unaffected carriers screened yearly with cardiac MRI, echocardiography, CPET, and catheterization; 2 developed PAH over 4 years with normal NT-proBNP and echocardiographic indices at diagnosis. Abstract read.'
    },
    bmpr2Consensus: {
      title: 'Genetic counselling and testing in pulmonary arterial hypertension: a consensus statement on behalf of the International Consortium for Genetic Studies in PAH',
      label: 'Eichstaedt et al. · Eur Respir J 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9947314/',
      type: 'International consensus statement',
      note: 'Healthy carriers screened ideally yearly with history, functional class, examination, ECG, lung function, NT-proBNP, and echocardiography, intervals 6 months to 3 years; NT-proBNP may be checked locally between full assessments; cascade testing; caution in testing minors; pregnancy debated as a trigger.'
    },
    bmpr2Wsph: {
      title: 'Genetics and precision genomics approaches to pulmonary hypertension',
      label: 'Austin et al. (7th WSPH) · Eur Respir J 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11525347/',
      type: 'International task force report',
      note: '12 definitive PAH genes including BMPR2, CAV1, and SMAD9; BMPR2 penetrance 42% in women and 14% in men; genetics expertise for testing relatives and reproductive decisions; reproductive options.'
    },
    bmpr2Welch: {
      title: 'Defining the clinical validity of genes reported to cause pulmonary arterial hypertension',
      label: 'Welch et al. (ClinGen) · Genet Med 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10766870/',
      type: 'Gene-disease validity curation',
      note: 'BMPR2 Definitive, autosomal dominant, haploinsufficiency, incomplete penetrance; more than 650 PAH-associated variants.'
    },
    bmpr2ClinGen: {
      title: 'Gene-disease validity: BMPR2 and pulmonary arterial hypertension',
      label: 'ClinGen · PAH 2020',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_a20ce78b-18ba-436c-877e-a08d092ac7c7-2020-12-07T172318.621Z',
      type: 'Gene-disease validity curation',
      note: 'Definitive, autosomal dominant (Pulmonary Hypertension GCEP, December 2020).'
    },
    bmpr2ClinGenChd: {
      title: 'Gene-disease validity: BMPR2 and congenital heart disease',
      label: 'ClinGen · Congenital heart disease 2023',
      url: 'https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_1b4322da-10a2-46c4-be0c-b5163ab5f401-2023-09-18T160000.000Z',
      type: 'Gene-disease validity curation',
      note: 'Limited, autosomal dominant (Congenital Heart Disease GCEP, September 2023). Classification read from the ClinGen gene page.'
    },
    bmpr2Actionability: {
      title: 'Primary pulmonary hypertension 1 (BMPR2): adult actionability summary (AC146)',
      label: 'ClinGen · BMPR2 actionability',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC146',
      type: 'Evidence summary',
      note: 'Moderate actionability; literature searched 2017, under revision. Penetrance 20–30%, 42% women and 14% men; untreated median survival 2.8 years; annual echocardiography as one option; avoid appetite suppressants (tier 3), cocaine and amphetamines (tier 4), estrogen (tier 3, IUD preferred), high altitude (tier 4); treat sleep apnea and hypertension.'
    },
    bmpr2GeneReviews: {
      title: 'Heritable pulmonary arterial hypertension overview',
      label: 'GeneReviews · Heritable PAH, revised 2026',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1485/',
      type: 'Clinical reference',
      note: 'Geiger, Tinker, Talbert, Phillips, and Austin. Only the abstract was read; NCBI Bookshelf showed a bot check. Covers surveillance of at-risk relatives, not checked here.'
    }
  }
};
