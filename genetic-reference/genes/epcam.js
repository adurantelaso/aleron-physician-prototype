// EPCAM 3' deletion (Lynch syndrome through MSH2 silencing), heterozygous. Built to the MLH1 structure.
// PLSD has no EPCAM data, so the risk measure is cumulative risk by age 70 years from Kempers et al. 2011.
export default {
  symbol: 'EPCAM',
  meta: {
    full: 'epithelial cell adhesion molecule',
    sub: 'Lynch syndrome',
    tags: 'Lynch EPCAM deletion MSH2 silencing Colorectal Endometrial Duodenal Pancreatic Congenital tufting enteropathy'
  },
  genotype: 'Heterozygous 3′ deletion',
  summary: 'A deletion removing the 3′ end of EPCAM silences MSH2 and causes Lynch syndrome. Colorectal risk is about 75% by age 70 years; endometrial risk is lower than with MSH2 unless the deletion reaches close to or into MSH2.',
  table: {
    caption: 'Cancer risk',
    rowHeader: 'Cancer',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'risk', label: 'Risk by age 70 years (%)' } ],
    rows: [
      { id: 'colorectal', name: 'Colorectal cancer', women: { risk: '74%' }, men: { risk: '75%' } },
      { id: 'endometrial', name: 'Endometrial cancer', women: { risk: '12%' }, men: null },
      { id: 'ovarian', name: 'Ovarian cancer', women: { risk: 'Not established' }, men: null },
      {
        id: 'gastric',
        name: 'Gastric cancer',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'small-bowel',
        name: 'Small bowel cancer, including duodenum',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'pancreatic',
        name: 'Pancreatic cancer',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'kidney-ureter',
        name: 'Kidney and ureter cancer',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'bladder',
        name: 'Bladder cancer',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      { id: 'prostate', name: 'Prostate cancer', women: null, men: { risk: 'Not established' } },
      {
        id: 'biliary',
        name: 'Biliary tract cancer',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'brain',
        name: 'Brain tumor',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      },
      {
        id: 'sebaceous',
        name: 'Sebaceous skin tumors',
        women: { risk: 'Not established' },
        men: { risk: 'Not established' }
      }
    ],
    note: 'Deletions confined to EPCAM, 41 mostly clinic-ascertained families; not comparable with age-75 figures on other Lynch pages. Deletions into MSH2: see the MSH2 page.'
  },
  riskDetails: {
    notes: [
      'One cohort: 194 carriers in 41 families, index patients included (likely overestimating risk), 74% of women from three families. Figures below for deletions involving MSH2 are lifetime, with no age horizon.'
    ],
    sections: [
      {
        title: 'Colorectal cancer',
        rows: [
          {
            label: 'Women',
            text: '74% by age 70 years (95% CI 56–92%); mean age at diagnosis 42 years. Dutch population: 2.5% to age 70 years, both sexes. Sexes pooled: 75% (95% CI 65–85%), against 69% for combined EPCAM-MSH2 deletions, 77% MSH2, 79% MLH1, and 50% MSH6. No difference by deletion position (78% and 66%). NCCN: 75% not involving MSH2; 33–52% involving MSH2.'
          },
          {
            label: 'Men',
            text: '75% by age 70 years (95% CI 63–87%); mean age at diagnosis 43 years. Sexes pooled: 75% (95% CI 65–85%), against 69% for combined EPCAM-MSH2 deletions, 77% MSH2, 79% MLH1, and 50% MSH6. No difference by deletion position (78% and 66%). NCCN: 75% not involving MSH2; 33–52% involving MSH2.'
          }
        ],
        sources: [ 'epcamKempers', 'epcamForceRisk', 'lynch' ]
      },
      {
        title: 'Endometrial cancer',
        rows: [
          {
            label: 'Women',
            text: '12% by age 70 years (95% CI 0–27%; 3 cancers in 87 women), against 51% MSH2, 55% combined EPCAM-MSH2 deletions, and 1.6% in the Dutch population. All 3 occurred in families whose deletions ended within 2.5 kb of MSH2 (13 women). Deletions extending to within 5.5 kb of MSH2: 31% (95% CI 0–65%, 30 women); deletions ending at least 10 kb upstream: no endometrial cancers. Deletions into MSH2 carry extracolonic risks comparable to MSH2 variants. NCCN: 12–25% not involving MSH2; 21–57% involving MSH2.'
          }
        ],
        sources: [ 'epcamKempers', 'lynch', 'epcamForceRisk' ]
      },
      {
        title: 'Ovarian cancer',
        rows: [ { label: 'Women', text: 'Involving MSH2: 8–38%. Confined to EPCAM: unclear.' } ],
        sources: [ 'epcamForceRisk' ]
      },
      {
        title: 'Gastric cancer',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Involving MSH2: 0.2–9%. Confined to EPCAM: unclear.' },
          { label: 'Men', text: 'Sexes pooled: Involving MSH2: 0.2–9%. Confined to EPCAM: unclear.' }
        ],
        sources: [ 'epcamForceRisk' ]
      },
      {
        title: 'Small bowel cancer, including duodenum',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 3 duodenal cancers in 194 deletion carriers, none in the mismatch repair gene carriers studied; unconfirmed. Involving MSH2: 1.1–10%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 3 duodenal cancers in 194 deletion carriers, none in the mismatch repair gene carriers studied; unconfirmed. Involving MSH2: 1.1–10%.'
          }
        ],
        sources: [ 'epcamKempers', 'epcamForceRisk' ]
      },
      {
        title: 'Pancreatic cancer',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 4 pancreatic cancers in 194 deletion carriers against one in mismatch repair gene carriers; unconfirmed. Involving MSH2: 2–5%.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 4 pancreatic cancers in 194 deletion carriers against one in mismatch repair gene carriers; unconfirmed. Involving MSH2: 2–5%.'
          }
        ],
        sources: [ 'epcamKempers', 'epcamForceRisk' ]
      },
      {
        title: 'Kidney and ureter cancer',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Involving MSH2: 2.2–28%. Confined to EPCAM: unclear.' },
          { label: 'Men', text: 'Sexes pooled: Involving MSH2: 2.2–28%. Confined to EPCAM: unclear.' }
        ],
        sources: [ 'epcamForceRisk' ]
      },
      {
        title: 'Bladder cancer',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Involving MSH2: 4.4–12.8%. Confined to EPCAM: unclear.' },
          { label: 'Men', text: 'Sexes pooled: Involving MSH2: 4.4–12.8%. Confined to EPCAM: unclear.' }
        ],
        sources: [ 'epcamForceRisk' ]
      },
      {
        title: 'Prostate cancer',
        rows: [ { label: 'Men', text: 'Involving MSH2: up to 24%. Confined to EPCAM: unclear.' } ],
        sources: [ 'epcamForceRisk' ]
      },
      {
        title: 'Biliary tract cancer',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Involving MSH2: up to 1.7%.' },
          { label: 'Men', text: 'Sexes pooled: Involving MSH2: up to 1.7%.' }
        ],
        sources: [ 'epcamForceRisk' ]
      },
      {
        title: 'Brain tumor',
        rows: [
          { label: 'Women', text: 'Sexes pooled: Involving MSH2: 2.5–7.7%.' },
          { label: 'Men', text: 'Sexes pooled: Involving MSH2: 2.5–7.7%.' }
        ],
        sources: [ 'epcamForceRisk' ]
      },
      {
        title: 'Sebaceous skin tumors',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Unknown. In Lynch syndrome, sebaceous neoplasms arise most often with MSH2.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Unknown. In Lynch syndrome, sebaceous neoplasms arise most often with MSH2.'
          }
        ],
        sources: [ 'epcamForceRisk', 'lynch' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Confirm deletion extent; coordinate endoscopy and aspirin here; refer gynecologic surgery.',
      summary: 'Gynecologic prevention depends on whether the deletion reaches MSH2.',
      steps: [
        {
          title: 'Confirm what the deletion covers',
          decision: 'The plan depends on whether the deletion reaches MSH2.',
          actions: [
            [
              'At result review, with cancer genetics',
              'Confirm the deletion removes the last exon (3′ end); only these cause Lynch syndrome. A duplication or a deletion sparing the last exon needs genetics review first.',
              [ 'epcamGrLab', 'epcamInvitae' ]
            ],
            [
              'Deletion extends into MSH2',
              'Use the MSH2 page; risks match MSH2 variants.',
              [ 'epcamForceRisk', 'lynch' ]
            ],
            [
              'Deletion confined to EPCAM',
              'Follow this plan. Ask the laboratory where the deletion ends relative to the MSH2 promoter; all endometrial cancers occurred with deletions ending within 2.5 kb, and the gynecologic step treats within about 5.5 kb as close.',
              [ 'epcamKempers' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy and endoscopy on schedule',
          decision: 'Colorectal risk matches MLH1 and MSH2, and so does the schedule.',
          actions: [
            [
              'Age 20–25 years, or 2–5 years before the earliest family colorectal cancer if before age 25 years',
              'Colonoscopy every 1–2 years; if past the start age, arrange the first now.',
              [ 'epcamGrSurveillance', 'epcamForce' ]
            ],
            [
              'Age over 40 years, or prior colorectal cancer or adenoma',
              'Favor the yearly end of the interval.',
              [ 'epcamForce' ]
            ],
            [
              'Age 30–40 years',
              'Upper endoscopy including the duodenum, with random gastric biopsies for H. pylori, autoimmune gastritis, and intestinal metaplasia; repeat every 2–4 years by findings, family gastric cancer, and Asian ancestry.',
              [ 'epcamGrSurveillance', 'epcamForce' ]
            ],
            [
              'H. pylori found, or no upper endoscopy planned',
              'Treat; without endoscopy, test noninvasively.',
              [ 'epcamForce', 'lynch' ]
            ],
            [
              'No colorectal neoplasia',
              'No prophylactic colectomy; colonoscopy with polypectomy is the prevention.',
              [ 'lynch' ]
            ]
          ]
        },
        {
          title: 'Discuss aspirin and modifiable risk',
          decision: 'Bleeding risk and preference set the dose.',
          actions: [
            [
              'Any adult age, no contraindication',
              'Discuss daily aspirin. CAPP2: 600 mg daily for about 2 years lowered colorectal cancer over 10 years (HR 0.65, 95% CI 0.43–0.97). CaPP3: 100 mg similar with fewer bleeds; non-inferiority not shown. No EPCAM-specific data.',
              [ 'epcamForce', 'epcamCapp2', 'epcamCapp3' ]
            ],
            [ 'Every visit', 'No smoking; healthy weight, activity, and limited alcohol.', [ 'lynch' ] ]
          ]
        },
        {
          title: 'Teach gynecologic warning symptoms',
          decision: 'Routine imaging has not been shown to reduce deaths.',
          actions: [
            [
              'At least yearly',
              'Ask about abnormal or postmenopausal bleeding, pelvic or abdominal pain, bloating, early satiety, or urinary urgency; biopsy or evaluate promptly.',
              [ 'epcamGrSurveillance', 'epcamForce' ]
            ],
            [
              'Age 30–35 years onward, while surgery is deferred',
              'Endometrial biopsy every 1–2 years is an option; benefit unproven. No transvaginal ultrasound or CA-125 for ovarian screening.',
              [ 'epcamForce', 'epcamGrSurveillance' ]
            ],
            [
              'Contraception needed',
              'Oral contraceptives or a progestin IUD may lower endometrial and ovarian risk (limited evidence).',
              [ 'epcamForce' ]
            ]
          ]
        },
        {
          title: 'Match gynecologic surgery to the deletion',
          decision: 'For deletions confined to EPCAM, surgery is an option, not a default.',
          actions: [
            [
              'Deletion involves MSH2, ends within about 5.5 kb of the MSH2 promoter, or breakpoint not available from the laboratory',
              'Refer to gynecologic oncology to discuss hysterectomy with salpingectomy from about age 40 years or once childbearing is complete, and oophorectomy after childbearing. The 5.5 kb cut-off is not validated: endometrial cancers occurred only with deletions ending within 2.5 kb, and the cohort authors state the exact criteria remain to be defined.',
              [ 'epcamForce', 'epcamKempers' ]
            ],
            [
              'Deletion confined to EPCAM, ending more than about 5.5 kb from the MSH2 promoter',
              'Discuss hysterectomy as an option; in the cohort, the lower-risk group ended 10 kb or more upstream. Endometrial risk was 12% by age 70 years; NCCN makes no specific recommendation, and the cohort authors suggested gynecologic surveillance and surgery could be omitted. Ovarian risk is not established.',
              [ 'epcamKempers', 'epcamForce', 'epcamForceRisk' ]
            ],
            [
              'Premenopausal oophorectomy',
              'Estrogen-only hormone therapy, preferably transdermal, until about age 51 years.',
              [ 'epcamManchester' ]
            ],
            [
              'Colorectal surgery planned or colonoscopy overdue',
              'Combine procedures when feasible; update colonoscopy at gynecologic surgery.',
              [ 'epcamManchester', 'epcamForce' ]
            ]
          ]
        },
        {
          title: 'Make conditional referrals; test relatives',
          decision: 'Each needs a trigger; the result alone does not justify them.',
          actions: [
            [
              'First- or second-degree relative with pancreatic cancer, same side',
              'High-risk pancreatic program: annual MRI/MRCP and/or endoscopic ultrasound from age 50 years, or 10 years before the earliest family diagnosis. Otherwise no pancreatic screening.',
              [ 'epcamGrSurveillance', 'epcamForce', 'epcamKempers' ]
            ],
            [
              'Relative with bladder, ureter, or kidney cancer',
              'Discuss annual urinalysis from age 30–35 years, cytology optional; no mortality benefit shown.',
              [ 'epcamGrSurveillance', 'epcamForce', 'epcamForceRisk' ]
            ],
            [
              'Iron-deficiency anemia, GI bleeding, or unexplained abdominal pain',
              'Capsule endoscopy and/or small bowel enterography; no screening without symptoms.',
              [ 'epcamGrSurveillance' ]
            ],
            [
              'Sebaceous adenoma, sebaceous carcinoma, or keratoacanthoma',
              'Refer to dermatology; discuss a skin examination every 1–2 years.',
              [ 'epcamForce', 'lynch' ]
            ],
            [
              'Cancer genetics',
              'Offer first-degree relatives deletion/duplication testing (sequencing misses it); each child has a 50% chance, and siblings are at risk even without parental cancer. Predictive testing usually waits until age 18 years unless family cancers began very young. Negative relatives follow population screening. If a partner also carries an EPCAM deletion or MSH2 variant, refer both for reproductive counseling.',
              [ 'lynch', 'epcamGrLab' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Confirm deletion extent; coordinate endoscopy and aspirin here; refer on family history.',
      summary: 'Colorectal surveillance matches MSH2 from age 20–25 years.',
      steps: [
        {
          title: 'Confirm what the deletion covers',
          decision: 'The plan depends on whether the deletion reaches MSH2.',
          actions: [
            [
              'At result review, with cancer genetics',
              'Confirm the deletion removes the last exon (3′ end); only these cause Lynch syndrome. A duplication or a deletion sparing the last exon needs genetics review first.',
              [ 'epcamGrLab', 'epcamInvitae' ]
            ],
            [
              'Deletion extends into MSH2',
              'Use the MSH2 page; risks match MSH2 variants.',
              [ 'epcamForceRisk', 'lynch' ]
            ],
            [
              'Deletion confined to EPCAM',
              'Follow this plan. Ask the laboratory where the deletion ends relative to the MSH2 promoter; all endometrial cancers occurred with deletions ending within 2.5 kb, and the gynecologic step treats within about 5.5 kb as close.',
              [ 'epcamKempers' ]
            ]
          ]
        },
        {
          title: 'Keep colonoscopy and endoscopy on schedule',
          decision: 'Colorectal risk matches MLH1 and MSH2, and so does the schedule.',
          actions: [
            [
              'Age 20–25 years, or 2–5 years before the earliest family colorectal cancer if before age 25 years',
              'Colonoscopy every 1–2 years; if past the start age, arrange the first now.',
              [ 'epcamGrSurveillance', 'epcamForce' ]
            ],
            [ 'Any age', 'Favor the yearly end of the interval.', [ 'epcamForce' ] ],
            [
              'Age 30–40 years',
              'Upper endoscopy including the duodenum, with random gastric biopsies for H. pylori, autoimmune gastritis, and intestinal metaplasia; repeat every 2–4 years by findings, family gastric cancer, and Asian ancestry.',
              [ 'epcamGrSurveillance', 'epcamForce' ]
            ],
            [
              'H. pylori found, or no upper endoscopy planned',
              'Treat; without endoscopy, test noninvasively.',
              [ 'epcamForce', 'lynch' ]
            ],
            [
              'No colorectal neoplasia',
              'No prophylactic colectomy; colonoscopy with polypectomy is the prevention.',
              [ 'lynch' ]
            ]
          ]
        },
        {
          title: 'Discuss aspirin and modifiable risk',
          decision: 'Bleeding risk and preference set the dose.',
          actions: [
            [
              'Any adult age, no contraindication',
              'Discuss daily aspirin. CAPP2: 600 mg daily for about 2 years lowered colorectal cancer over 10 years (HR 0.65, 95% CI 0.43–0.97). CaPP3: 100 mg similar with fewer bleeds; non-inferiority not shown. No EPCAM-specific data.',
              [ 'epcamForce', 'epcamCapp2', 'epcamCapp3' ]
            ],
            [ 'Every visit', 'No smoking; healthy weight, activity, and limited alcohol.', [ 'lynch' ] ]
          ]
        },
        {
          title: 'Make conditional referrals; test relatives',
          decision: 'Each needs a trigger or patient choice; the result alone does not justify them.',
          actions: [
            [
              'Prostate screening, from age 40 years',
              'NCCN lists a PSA discussion from age 40 years, based on deletions involving MSH2; for deletions confined to EPCAM, prostate risk is unknown.',
              [ 'epcamForce', 'epcamForceRisk' ]
            ],
            [
              'First- or second-degree relative with pancreatic cancer, same side',
              'High-risk pancreatic program: annual MRI/MRCP and/or endoscopic ultrasound from age 50 years, or 10 years before the earliest family diagnosis. Otherwise no pancreatic screening.',
              [ 'epcamGrSurveillance', 'epcamForce', 'epcamKempers' ]
            ],
            [
              'Relative with bladder, ureter, or kidney cancer',
              'Discuss annual urinalysis from age 30–35 years, cytology optional; no mortality benefit shown.',
              [ 'epcamGrSurveillance', 'epcamForce', 'epcamForceRisk' ]
            ],
            [
              'Iron-deficiency anemia, GI bleeding, or unexplained abdominal pain',
              'Capsule endoscopy and/or small bowel enterography; no screening without symptoms.',
              [ 'epcamGrSurveillance' ]
            ],
            [
              'Sebaceous adenoma, sebaceous carcinoma, or keratoacanthoma',
              'Refer to dermatology; discuss a skin examination every 1–2 years.',
              [ 'epcamForce', 'lynch' ]
            ],
            [
              'Cancer genetics',
              'Offer first-degree relatives deletion/duplication testing (sequencing misses it); each child has a 50% chance, and siblings are at risk even without parental cancer. Predictive testing usually waits until age 18 years unless family cancers began very young. Negative relatives follow population screening. If a partner also carries an EPCAM deletion or MSH2 variant, refer both for reproductive counseling.',
              [ 'lynch', 'epcamGrLab' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Biliary tract, brain, and breast cancers: population screening adjusted for family history; evaluate symptoms promptly.',
    sources: [ 'epcamGrSurveillance', 'epcamForce' ]
  },
  otherGuidance: {
    title: 'Other cancer guidance',
    items: [
      {
        name: 'Kidney, ureter, and bladder cancer',
        text: 'NCCN limits the screening discussion to carriers with a relative with urothelial cancer; GeneReviews lists annual urinalysis for all Lynch carriers.',
        sources: [ 'epcamForce', 'epcamForceRisk', 'epcamGrSurveillance' ]
      }
    ]
  },
  closingNote: 'After a Lynch-associated cancer, coordinate with the treating team; colorectal risk resembles MSH2, where extended colectomy is considered for a first colon cancer, but no EPCAM-specific surgical guidance exists.',
  details: [
    {
      title: 'Mechanism',
      text: 'EPCAM is not a mismatch repair gene. Losing its last exons removes the transcription stop signal, so transcription runs into MSH2 and silences it by promoter methylation. Silencing occurs only where EPCAM is expressed, high in colon and lower in endometrium, which explains MSH2-level colorectal and lower endometrial risk.',
      sources: [ 'epcamGrLab', 'epcamTutlewska', 'epcamKempers' ]
    },
    {
      title: 'Frequency',
      text: 'About 1–3% of Lynch families and up to 10% of MSH2-inactivating changes, with founder deletions in the Netherlands, Spain, Italy, and elsewhere.',
      sources: [ 'epcamTutlewska', 'lynch' ]
    },
    {
      title: 'Association evidence',
      text: 'No unselected-population or prospective estimates exist. The deletion-extent effect on endometrial risk rests on 3 cancers.',
      sources: [ 'epcamKempers', 'lynch' ]
    },
    {
      title: 'Treatment if cancer develops',
      text: 'Tumors show MSH2 promoter hypermethylation and behave as MSH2-deficient. Metastatic or unresectable mismatch repair-deficient tumors are candidates for immune checkpoint inhibitors.',
      sources: [ 'epcamTutlewska', 'lynch' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy plan on this page. Biallelic loss-of-function EPCAM variants cause congenital tufting enteropathy, a recessive infant disease with severe chronic diarrhea; these variants usually spare the 3′ stop signal and are not detected by this panel. Whether two 3′ deletions cause constitutional mismatch repair deficiency is unknown. Refer to clinical genetics; the adult plan does not apply.',
    sources: [ 'lynch', 'epcamTutlewska', 'epcamInvitae' ]
  },
  notes: [
    'Risk figures are cumulative risk to age 70 years from one family-based cohort, not PLSD cumulative incidence to age 75 years as on the MLH1, MSH2, MSH6, and PMS2 pages. They are cumulative to age 70 years, not remaining risk at the patient’s current age. No online calculator covers EPCAM.',
    'The screening schedule follows NCCN Version 1.2026 (Colorectal, Endometrial, and Gastric) and Version 1.2027 (Breast, Ovarian, Pancreatic, and Prostate) as summarized in GeneReviews Table 8 (September 2026 update) and by FORCE; the primary NCCN document was not accessed. NCCN, via FORCE, bases its EPCAM recommendations on deletions involving MSH2 and has no specific recommendations for deletions confined to EPCAM. NCCN lifetime ranges in the details are from FORCE, and their age horizon was not verified.',
    'EHTG/ESCP (2021) and the Manchester consensus give gene-specific advice for MLH1, MSH2, MSH6, and PMS2 but none specific to EPCAM. ESMO and ESGO guidance were not accessed for this page.',
    'Exact deletion boundaries, family history, prior cancer, prior surgery, and organs present change management. A risk that is not established is not a zero risk.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'epcamKempers', 'epcamGrSurveillance', 'epcamForce', 'epcamForceRisk', 'epcamManchester' ],
  sources: {
    epcamKempers: {
      title: 'Risk of colorectal and endometrial cancers in EPCAM deletion-positive Lynch syndrome: a cohort study',
      label: 'Kempers et al. · Lancet Oncol 2011',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3670774/',
      type: 'Family-based cohort',
      note: '194 EPCAM deletion carriers in 41 families. Colorectal cancer by age 70 years 75% (95% CI 65–85%; men 75%, women 74%); endometrial cancer 12% (95% CI 0–27%), confined to deletions ending near MSH2; 3 duodenal and 4 pancreatic cancers observed.'
    },
    epcamGrSurveillance: {
      title: 'Lynch syndrome: recommended surveillance',
      label: 'GeneReviews · Table 8',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1211/table/hnpcc.T.lynch_syndrome_recommended_surve/?report=objectonly',
      type: 'Clinical reference · Table 8',
      note: 'US recommendations summarized from NCCN Version 1.2026; primary NCCN text was not independently accessed. EPCAM is grouped with MLH1 and MSH2: colonoscopy every 1–2 years from age 20–25 years; upper endoscopy every 2–4 years from age 30–40 years.'
    },
    epcamGrLab: {
      title: 'Lynch syndrome: molecular genetic testing and gene-specific laboratory considerations',
      label: 'GeneReviews · Tables 1 and 9',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1211/',
      type: 'Clinical reference · September 2026',
      note: 'Only large deletions including the last exon of EPCAM cause Lynch syndrome; they silence MSH2 by hypermethylation; EPCAM sequencing without deletion analysis is not appropriate for diagnosis. Read through the NCBI /sites/ path.'
    },
    epcamTutlewska: {
      title: 'Germline deletions in the EPCAM gene as a cause of Lynch syndrome: literature review',
      label: 'Tutlewska et al. · Hered Cancer Clin Pract 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3765447/',
      type: 'Literature review',
      note: 'Mechanism by transcriptional read-through with tissue-specific MSH2 silencing; deletions explain 1–2.8% of Lynch families and up to 10% of MSH2-inactivating changes; other EPCAM alterations cause recessive congenital tufting enteropathy.'
    },
    epcamForce: {
      title: 'EPCAM: screening and prevention',
      label: 'FORCE · EPCAM risk management',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/epcam/risk-management',
      type: 'Patient summary of NCCN',
      note: 'Secondhand summary of NCCN Version 1.2026 and Version 1.2027 for EPCAM, based on deletions involving MSH2: colonoscopy every 1–2 years from age 20–25 years, upper endoscopy every 2–4 years from age 30–40 years, aspirin, gynecologic options, PSA discussion from age 40 years; no specific recommendations for deletions not involving MSH2. Page updated September 22, 2026.'
    },
    epcamForceRisk: {
      title: 'EPCAM: cancer risks',
      label: 'FORCE · EPCAM cancer risks',
      url: 'https://www.facingourrisk.org/info/hereditary-cancer-and-genetic-testing/hereditary-cancer-genes-and-risk/genes-by-name/epcam/cancer-risk',
      type: 'Patient summary of NCCN',
      note: 'NCCN risks for EPCAM deletions involving MSH2 (same as MSH2) and for deletions not involving MSH2 (colorectal 75%, endometrial 12–25%; other cancers unclear), labeled lifetime. Page updated September 22, 2026.'
    },
    epcamInvitae: {
      title: 'Invitae Comprehensive Genetic Risk Panel, test 16001',
      label: 'Invitae · Test 16001 catalog',
      url: 'https://www.invitae.com/providers/test-catalog/test-16001',
      type: 'Laboratory test catalog',
      note: 'EPCAM assay note: sequencing analysis is not offered for this gene; deletion/duplication analysis only.'
    },
    epcamManchester: {
      title: 'The Manchester International Consensus Group recommendations for the management of gynecological cancers in Lynch syndrome',
      label: 'Crosbie et al. · Genet Med 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6774998/',
      type: 'International consensus',
      note: 'Estrogen-only HRT to about age 51 years after premenopausal oophorectomy; combine colorectal and gynecologic surgery when possible. No EPCAM-specific recommendation.'
    },
    epcamCapp2: {
      title: 'Cancer prevention with aspirin in hereditary colorectal cancer (Lynch syndrome), 10-year follow-up and registry-based 20-year data in the CAPP2 study',
      label: 'Burn et al. · Lancet 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7294238/',
      type: 'Randomized controlled trial',
      note: '861 carriers; 600 mg aspirin daily for about 2 years; colorectal cancer HR 0.65 (95% CI 0.43–0.97) by intention to treat.'
    },
    epcamCapp3: {
      title: 'Aspirin for cancer prevention in individuals with Lynch syndrome: first results from the CaPP3 multicentre, randomised, double-blind, non-inferiority trial',
      label: 'Burn et al. · Lancet Gastroenterol Hepatol 2026',
      url: 'https://doi.org/10.1016/S2468-1253(26)00114-7',
      type: 'Randomized dose trial',
      note: 'Abstract read via Europe PMC. 1,866 participants; 100 mg against 600 mg daily, HR 0.97 (95% CI 0.67–1.42) for Lynch cancers by intention to treat; serious bleeding 0 versus 11 participants; formal non-inferiority not concluded.'
    }
  }
};
