// TGFB3 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
// Generated from the shared Loeys-Dietz build; shared guideline sources are re-keyed with the gene prefix.
export default {
  symbol: 'TGFB3',
  meta: {
    full: 'Transforming growth factor beta 3',
    sub: 'Loeys-Dietz syndrome type 5',
    tags: 'Loeys-Dietz LDS LDS5 Aorta Aortic aneurysm dissection Arterial tortuosity Mitral valve HTAD Connective tissue Arrhythmogenic right ventricular cardiomyopathy ARVC'
  },
  genotype: 'Heterozygous',
  summary: 'TGFB3 variants cause Loeys-Dietz syndrome type 5: Marfan- and LDS-like skeletal features with a later, less penetrant aortic course than other LDS genes. About 3 in 10 carriers have aortic dilation, dissections mostly in mid-adult life (earliest at 30 years in published cohorts), and the surgical threshold is 5.0 cm, as in Marfan syndrome.',
  table: {
    caption: 'Aortic, arterial, and heart risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [ { key: 'seen', label: 'Frequency in cohort (%)' }, { key: 'odds', label: 'Odds ratio (OR)' } ],
    rows: [
      {
        id: 'dilation',
        name: 'Aortic dilation (Z-score above 2)',
        women: { seen: '29%', odds: 'Not established' },
        men: { seen: '29%', odds: 'Not established' }
      },
      {
        id: 'dissection',
        name: 'Aortic dissection',
        women: { seen: '6%', odds: 'Not established' },
        men: { seen: '6%', odds: 'Not established' }
      },
      {
        id: 'arterial',
        name: 'Aneurysm of other arteries',
        women: { seen: '6%', odds: 'Not established' },
        men: { seen: '6%', odds: 'Not established' }
      },
      {
        id: 'tortuosity',
        name: 'Arterial tortuosity',
        women: { seen: '25%', odds: 'Not established' },
        men: { seen: '25%', odds: 'Not established' }
      },
      {
        id: 'mitral',
        name: 'Mitral valve prolapse',
        women: { seen: '21%', odds: 'Not established' },
        men: { seen: '21%', odds: 'Not established' }
      },
      {
        id: 'arvc',
        name: 'Arrhythmogenic right ventricular cardiomyopathy',
        women: { seen: 'Not established', odds: 'Not established', preliminary: true },
        men: { seen: 'Not established', odds: 'Not established', preliminary: true }
      }
    ],
    note: '34 carriers in a specialist consortium (median age 42 years) at last follow-up. All rows pool both sexes. † Limited evidence.'
  },
  riskDetails: {
    notes: [ 'Index families had more dissections than later consortium cohorts, as expected from ascertainment.' ],
    sections: [
      {
        title: 'Aortic dilation',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10 of 34 (29%) with Z-score above 2, including 25% of children; 68% free of aortic disease. Dutch-French cohort (32 carriers): root dilation 29%, any aortic disease 35%. Belgian founder variant p.Asp263His: 4 of 27 (15%) with significant aortic involvement.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10 of 34 (29%) with Z-score above 2, including 25% of children; 68% free of aortic disease. Dutch-French cohort (32 carriers): root dilation 29%, any aortic disease 35%. Belgian founder variant p.Asp263His: 4 of 27 (15%) with significant aortic involvement.'
          }
        ],
        sources: [ 'tgfb3Lim', 'tgfb3Marsili', 'tgfb3Perik' ]
      },
      {
        title: 'Aortic dissection',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 2 of 34 (6%), both type A at 55–60 years; one later type B. No prophylactic surgery or deaths. Dutch-French cohort: 2 (6%), distal, at 50 and 52 years. 43-patient index family series: 4 type A (median 51 years), 6 type B (median 44.5 years, range 30–57 years), none at small aortic size. Earliest in these cohorts: type A at 31 years (Belgian founder variant) and type B at 30 years (index series).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 2 of 34 (6%), both type A at 55–60 years; one later type B. No prophylactic surgery or deaths. Dutch-French cohort: 2 (6%), distal, at 50 and 52 years. 43-patient index family series: 4 type A (median 51 years), 6 type B (median 44.5 years, range 30–57 years), none at small aortic size. Earliest in these cohorts: type A at 31 years (Belgian founder variant) and type B at 30 years (index series).'
          },
          {
            label: 'Diameter',
            text: 'ACC/AHA: limited data have not suggested higher dissection risk at smaller sizes, hence the 5.0 cm threshold. Family dissection or rapid growth brings referral forward (see Act on thresholds and symptoms).'
          }
        ],
        sources: [ 'tgfb3Lim', 'tgfb3Marsili', 'tgfb3BertoliAvella', 'tgfb3Perik', 'tgfb3AccLds' ]
      },
      {
        title: 'Aneurysm of other arteries',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 2 of 34 (6%). Family series: iliac and subclavian aneurysms in 2; one death from cerebral aneurysm dissection at 55 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 2 of 34 (6%). Family series: iliac and subclavian aneurysms in 2; one death from cerebral aneurysm dissection at 55 years.'
          }
        ],
        sources: [ 'tgfb3Lim', 'tgfb3BertoliAvella' ]
      },
      {
        title: 'Arterial tortuosity',
        rows: [
          { label: 'Women', text: 'Sexes pooled: 25% of 34.' },
          { label: 'Men', text: 'Sexes pooled: 25% of 34.' }
        ],
        sources: [ 'tgfb3Lim' ]
      },
      {
        title: 'Mitral valve prolapse',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 21% of 34; mitral valve disease in 32% of the Dutch-French cohort; chordal rupture needing surgery in the family series.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 21% of 34; mitral valve disease in 32% of the Dutch-French cohort; chordal rupture needing surgery in the family series.'
          }
        ],
        sources: [ 'tgfb3Lim', 'tgfb3Marsili', 'tgfb3BertoliAvella' ]
      },
      {
        title: 'Arrhythmogenic right ventricular cardiomyopathy',
        rows: [
          {
            label: 'Women',
            text: 'ClinGen: Limited. The association rests on untranslated-region (regulatory) variants in one family and one unrelated patient; it is not established for the coding variants that cause LDS.'
          },
          {
            label: 'Men',
            text: 'ClinGen: Limited. The association rests on untranslated-region (regulatory) variants in one family and one unrelated patient; it is not established for the coding variants that cause LDS.'
          }
        ],
        sources: [ 'tgfb3ClinGen', 'tgfb3Beffagna' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate imaging and drug safety here; refer surgery and pregnancy planning.',
      summary: 'Specialists own diagnosis, medication, surgical timing, and pregnancy planning.',
      steps: [
        {
          title: 'Schedule aortic and arterial imaging',
          decision: 'Record root and ascending diameters in cm with Z-scores.',
          actions: [
            [
              'At result',
              'Echocardiogram of aortic root, ascending aorta, and valves; repeat at 6 months, then yearly while stable (class 1; ESC 2024: every 6–12 months).',
              [ 'tgfb3AccLds', 'tgfb3EscLds' ]
            ],
            [
              'At result',
              'One head-to-pelvis MRI or CT angiogram of the aorta and branches (class 1).',
              [ 'tgfb3AccLds', 'tgfb3EscLds', 'tgfb3GeneReviews' ]
            ],
            [
              'No disease beyond root and ascending aorta',
              'Chest-to-pelvis MRI or CT every 2 years, sooner with distal events in the family; cerebral MRI or CT angiography every 2–3 years (class 2a). ESC 2024: head to pelvis every 1–3 years.',
              [ 'tgfb3AccLds', 'tgfb3EscLds', 'tgfb3GeneReviews' ]
            ],
            [
              'Any segment or branch dilated or dissected',
              'Image that segment yearly by MRI or CT (class 1).',
              [ 'tgfb3AccLds' ]
            ],
            [
              'Root or ascending above 4.2 cm, growing 0.3 cm per year or more',
              'Image more often than yearly (ESC 2024).',
              [ 'tgfb3EscLds' ]
            ]
          ]
        },
        {
          title: 'Lower aortic stress',
          decision: 'Flag drug cautions for every prescriber.',
          actions: [
            [
              'Aneurysm with blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); beta-blocker reasonable, ARB as adjunct (class 2a).',
              [ 'tgfb3AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Observational HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days.',
              [ 'tgfb3EscHtad', 'tgfb3FdaFq', 'tgfb3Pasternak', 'tgfb3AccLifestyle' ]
            ],
            [
              'Other medicines',
              'Avoid routine decongestants, other cardiovascular stimulants, and triptans (expert opinion).',
              [ 'tgfb3GeneReviews', 'tgfb3Primer' ]
            ],
            [
              'Exercise',
              'No contact or competitive sports, heavy lifting, or exertion to exhaustion (class 1 once aortic disease is significant). Encourage 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (class 2a).',
              [ 'tgfb3AccLifestyle', 'tgfb3GeneReviews', 'tgfb3Primer' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'tgfb3AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis and medication',
          decision: 'Continue the specialist plan here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and counsel (class 1). With aortic enlargement, type A dissection, or compatible features, this is LDS; without, keep full surveillance, since aortic disease often appears late. A variant of uncertain significance does not start this pathway.',
              [ 'tgfb3AccFamily', 'tgfb3GeneReviews' ]
            ],
            [
              'Aortic cardiology, ideally an HTAD center',
              'Beta-blocker, ARB, or both at maximally tolerated doses is reasonable (class 2a, expert opinion); treating carriers without enlargement is their call. Check heart rate, blood pressure, and adherence here.',
              [ 'tgfb3AccLds', 'tgfb3EscHtad', 'tgfb3Primer' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask at every review; refer before conception.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing), preconception echocardiography with MRI or CT of the rest of the aorta, and cardiology and maternal-fetal medicine counseling (class 1 each). Anesthesia reviews cervical spine and dural ectasia.',
              [ 'tgfb3AccPregnancy', 'tgfb3EscHtad', 'tgfb3GeneReviews', 'tgfb3Primer' ]
            ],
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Surgery before pregnancy is reasonable (class 2a).',
              [ 'tgfb3AccPregnancy' ]
            ],
            [
              'Able to conceive and taking an ARB',
              'Discuss contraception and plan a switch to a beta-blocker before conception (ARBs contraindicated in pregnancy); continue the beta-blocker through pregnancy and postpartum (class 1).',
              [ 'tgfb3AccPregnancy', 'tgfb3Primer' ]
            ],
            [
              'Pregnant',
              'High-risk care; deliver where emergency aortic surgery is available (class 2a). Echocardiogram each trimester and postpartum; MRI without gadolinium, not CT (class 1). Vaginal delivery below 4.0 cm (class 1); cesarean reasonable at 4.5 cm or larger (class 2a), considered at 4.0–4.5 cm (class 2b). Dissection risk lasts up to 12 weeks postpartum.',
              [ 'tgfb3AccPregnancy' ]
            ],
            [
              'Counseling on risk',
              'Limited TGFB3 data; no pregnancy-related deaths among 32 Dutch-French carriers. From LDS and Marfan experience: low dissection risk below 4.0 cm, higher above 4.5 cm.',
              [ 'tgfb3AccPregnancy', 'tgfb3Marsili' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Root or ascending aorta 5.0 cm or larger',
              'Refer to an experienced aortic surgeon; replacing root and whole ascending aorta may be considered (class 2b; ESC 2024: 5.0 cm).',
              [ 'tgfb3AccLds', 'tgfb3EscLds', 'tgfb3Lim' ]
            ],
            [
              '4.5–4.9 cm, or smaller with family dissection or rapid growth',
              'Discuss timing with the aortic team; 7 consortium adults at 4.1–4.9 cm were followed without surgery.',
              [ 'tgfb3AccLds', 'tgfb3Lim' ]
            ],
            [ 'Root growth above 0.5 cm per year', 'Early surgical consultation.', [ 'tgfb3Primer' ] ],
            [
              'Arch, descending, or abdominal aneurysm',
              'Refer to the aortic team; no TGFB3-specific threshold. Descending and abdominal dissection and rupture occurred in the index family.',
              [ 'tgfb3AccLds', 'tgfb3BertoliAvella' ]
            ],
            [
              'Intracranial or branch-artery aneurysm',
              'Refer to neurovascular or vascular surgery. No LDS-specific repair threshold exists; size, growth, and symptoms guide treatment.',
              [ 'tgfb3Primer', 'tgfb3AccLds' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this in advance (untreated ascending dissection: 1–2% mortality per hour).',
              [ 'tgfb3AccDissection' ]
            ],
            [
              'Sudden severe headache',
              'Emergency evaluation for intracranial hemorrhage.',
              [ 'tgfb3BertoliAvella' ]
            ],
            [
              'First-degree relatives',
              'Offer familial-variant testing at any age (class 1); carriers start imaging even without findings. Each child has a 50% chance. Test both parents, even if unaffected: TGFB3 disease is usually inherited with low, variable penetrance (4 of 27 carriers of one founder variant had significant aortic involvement), so a parent may carry the variant without findings. About 75% of LDS probands overall have a de novo variant.',
              [ 'tgfb3AccFamily', 'tgfb3EscHtad', 'tgfb3GeneReviews', 'tgfb3Marsili', 'tgfb3Perik' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate imaging and drug safety here; refer findings to aortic cardiology.',
      summary: 'Specialists own diagnosis, medication, and surgical timing.',
      steps: [
        {
          title: 'Schedule aortic and arterial imaging',
          decision: 'Record root and ascending diameters in cm with Z-scores.',
          actions: [
            [
              'At result',
              'Echocardiogram of aortic root, ascending aorta, and valves; repeat at 6 months, then yearly while stable (class 1; ESC 2024: every 6–12 months).',
              [ 'tgfb3AccLds', 'tgfb3EscLds' ]
            ],
            [
              'At result',
              'One head-to-pelvis MRI or CT angiogram of the aorta and branches (class 1).',
              [ 'tgfb3AccLds', 'tgfb3EscLds', 'tgfb3GeneReviews' ]
            ],
            [
              'No disease beyond root and ascending aorta',
              'Chest-to-pelvis MRI or CT every 2 years, sooner with distal events in the family; cerebral MRI or CT angiography every 2–3 years (class 2a). ESC 2024: head to pelvis every 1–3 years.',
              [ 'tgfb3AccLds', 'tgfb3EscLds', 'tgfb3GeneReviews' ]
            ],
            [
              'Any segment or branch dilated or dissected',
              'Image that segment yearly by MRI or CT (class 1).',
              [ 'tgfb3AccLds' ]
            ],
            [
              'Root or ascending above 4.2 cm, growing 0.3 cm per year or more',
              'Image more often than yearly (ESC 2024).',
              [ 'tgfb3EscLds' ]
            ]
          ]
        },
        {
          title: 'Lower aortic stress',
          decision: 'Flag drug cautions for every prescriber.',
          actions: [
            [
              'Aneurysm with blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); beta-blocker reasonable, ARB as adjunct (class 2a).',
              [ 'tgfb3AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Observational HR 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days.',
              [ 'tgfb3EscHtad', 'tgfb3FdaFq', 'tgfb3Pasternak', 'tgfb3AccLifestyle' ]
            ],
            [
              'Other medicines',
              'Avoid routine decongestants, other cardiovascular stimulants, and triptans (expert opinion).',
              [ 'tgfb3GeneReviews', 'tgfb3Primer' ]
            ],
            [
              'Exercise',
              'No contact or competitive sports, heavy lifting, or exertion to exhaustion (class 1 once aortic disease is significant). Encourage 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (class 2a).',
              [ 'tgfb3AccLifestyle', 'tgfb3GeneReviews', 'tgfb3Primer' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'tgfb3AccLifestyle' ] ]
          ]
        },
        {
          title: 'Refer for diagnosis and medication',
          decision: 'Continue the specialist plan here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm classification and counsel (class 1). With aortic enlargement, type A dissection, or compatible features, this is LDS; without, keep full surveillance, since aortic disease often appears late. A variant of uncertain significance does not start this pathway.',
              [ 'tgfb3AccFamily', 'tgfb3GeneReviews' ]
            ],
            [
              'Aortic cardiology, ideally an HTAD center',
              'Beta-blocker, ARB, or both at maximally tolerated doses is reasonable (class 2a, expert opinion); treating carriers without enlargement is their call. Check heart rate, blood pressure, and adherence here.',
              [ 'tgfb3AccLds', 'tgfb3EscHtad', 'tgfb3Primer' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Root or ascending aorta 5.0 cm or larger',
              'Refer to an experienced aortic surgeon; replacing root and whole ascending aorta may be considered (class 2b; ESC 2024: 5.0 cm).',
              [ 'tgfb3AccLds', 'tgfb3EscLds', 'tgfb3Lim' ]
            ],
            [
              '4.5–4.9 cm, or smaller with family dissection or rapid growth',
              'Discuss timing with the aortic team; 7 consortium adults at 4.1–4.9 cm were followed without surgery.',
              [ 'tgfb3AccLds', 'tgfb3Lim' ]
            ],
            [ 'Root growth above 0.5 cm per year', 'Early surgical consultation.', [ 'tgfb3Primer' ] ],
            [
              'Arch, descending, or abdominal aneurysm',
              'Refer to the aortic team; no TGFB3-specific threshold. Descending and abdominal dissection and rupture occurred in the index family.',
              [ 'tgfb3AccLds', 'tgfb3BertoliAvella' ]
            ],
            [
              'Intracranial or branch-artery aneurysm',
              'Refer to neurovascular or vascular surgery. No LDS-specific repair threshold exists; size, growth, and symptoms guide treatment.',
              [ 'tgfb3Primer', 'tgfb3AccLds' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this in advance (untreated ascending dissection: 1–2% mortality per hour).',
              [ 'tgfb3AccDissection' ]
            ],
            [
              'Sudden severe headache',
              'Emergency evaluation for intracranial hemorrhage.',
              [ 'tgfb3BertoliAvella' ]
            ],
            [
              'First-degree relatives',
              'Offer familial-variant testing at any age (class 1); carriers start imaging even without findings. Each child has a 50% chance. Test both parents, even if unaffected: TGFB3 disease is usually inherited with low, variable penetrance (4 of 27 carriers of one founder variant had significant aortic involvement), so a parent may carry the variant without findings. About 75% of LDS probands overall have a de novo variant.',
              [ 'tgfb3AccFamily', 'tgfb3EscHtad', 'tgfb3GeneReviews', 'tgfb3Marsili', 'tgfb3Perik' ]
            ],
            [
              'Planning a pregnancy with a partner',
              'Refer for genetic counseling (50% transmission; prenatal and preimplantation testing).',
              [ 'tgfb3EscHtad', 'tgfb3GeneReviews' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'No adult screening schedule for skeletal, cervical spine, or palate features (review at each visit) or for arrhythmogenic right ventricular cardiomyopathy.',
    sources: [ 'tgfb3GeneReviews', 'tgfb3ClinGen' ]
  },
  otherGuidance: {
    title: 'Other TGFB3-related care',
    items: [
      {
        name: 'Skeletal and craniofacial features',
        text: 'High-arched palate (65%), arachnodactyly (63%), pectus deformity (57%), joint hypermobility (52%); also cleft palate, bifid uvula, cervical spine instability, and club foot. Check the cervical spine before elective anesthesia when symptoms or known instability suggest it.',
        sources: [ 'tgfb3Marsili', 'tgfb3BertoliAvella', 'tgfb3GeneReviews' ]
      },
      {
        name: 'Arrhythmogenic right ventricular cardiomyopathy',
        text: 'No screening for this gene alone. Refer to cardiology for unexplained ventricular arrhythmia, syncope, or right ventricular abnormality on echocardiography.',
        sources: [ 'tgfb3ClinGen' ]
      }
    ]
  },
  closingNote: 'After root replacement or dissection, image the rest of the aorta and branches for life; replace the whole ascending aorta at root surgery, since distal dissection can follow root-only repair.',
  details: [
    {
      title: 'Severity',
      text: 'No deaths in the consortium cohort and none from cardiovascular or pregnancy causes in the Dutch-French cohort. In the index family series, median age at death was 56 years (range 40–80 years), from descending or abdominal dissection and rupture and one cerebral aneurysm dissection.',
      sources: [ 'tgfb3Lim', 'tgfb3Marsili', 'tgfb3BertoliAvella' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen rated familial thoracic aortic aneurysm Limited in 2016, before most cohorts were published. ClinGen actionability, ACC/AHA, ESC, and GeneReviews treat TGFB3 as an LDS gene with its own threshold.',
      sources: [ 'tgfb3ClinGen', 'tgfb3Renard', 'tgfb3AccLds' ]
    },
    {
      title: 'Treatment if the aorta enlarges',
      text: 'Valve-sparing replacement of the root and whole ascending aorta at an experienced center; open repair preferred over endovascular for thoracoabdominal aneurysm.',
      sources: [ 'tgfb3AccLds' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Very rare. One homozygous patient was more severely affected than heterozygous relatives, and a child with a homozygous exon 2–7 deletion had severe LDS with Marfan-like features. No established pathway: refer to clinical genetics and an aortic center, apply at least the surveillance above, and offer testing along both parental lines.',
    sources: [ 'tgfb3Marsili', 'tgfb3Megarbane' ]
  },
  notes: [
    'Imaging, medication, surgical thresholds, pregnancy, family, and activity guidance follow the 2022 ACC/AHA aortic disease guideline, read in its PMC copy with the class and level of each recommendation recorded. The 2024 ESC guideline was read in its published version from the University of Geneva open archive; its LDS recommendations and Figure 42 thresholds agree with ACC/AHA on diameters but differ on intervals (echocardiography every 6–12 months; head-to-pelvis imaging every 1–3 years) and add a graded fluoroquinolone caution. GeneReviews (Loeys and Dietz; revision September 12, 2024) was read as its published summary through Europe PMC; the NCBI full text was behind a bot check, so gene-level frequencies come from the primary studies.',
    'The largest TGFB3 cohort (Montalcino Aortic Consortium, 2025) was read only as an abstract. TGFB3 was not among the genes in the 2025 biobank OR study, so the table has no OR. The arrhythmogenic cardiomyopathy association rests on a limited ClinGen classification.',
    'Figures are cumulative frequencies or point estimates in the cited cohorts, not remaining risk at the patient’s current age. Registry figures come from specialist centers and overstate what a screening result in an unaffected adult predicts. Fluoroquinolone avoidance rests on general-population observational studies and drug labeling, not on a study in LDS.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'tgfb3AccLds', 'tgfb3EscLds', 'tgfb3GeneReviews', 'tgfb3Lim', 'tgfb3ClinGen' ],
  sources: {
    tgfb3AccLds: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: Loeys-Dietz syndrome',
      label: 'ACC/AHA 2022 · Section 6.1.2.3',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Read in the PMC copy with class and level. TTE at baseline, at 6 months, then yearly if stable (1, C-EO); yearly MRI or CT of any dilated or dissected segment (1, C-EO); baseline head-to-pelvis MRI or CT (1, C-LD); chest-to-pelvis MRI or CT every 2 years without distal or branch disease (2a, C-EO); cerebral MRI or CT every 2–3 years if the first screen is clear (2a, C-EO); beta-blocker, ARB, or both at maximally tolerated doses (2a, C-EO; no trials in LDS); gene-informed root threshold (1, C-LD). Table 11 for TGFB3: surgery at 5.0 cm or more (2b, C-EO), with family history, age, and growth also informing the threshold; limited data have not suggested dissection at smaller sizes. Supportive text: cerebral aneurysms in 10–18% of LDS; replace the whole ascending aorta at root surgery.'
    },
    tgfb3AccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing and family screening',
      label: 'ACC/AHA 2022 · Section 6.1.2.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Genetic counseling and gene-informed management for a pathogenic or likely pathogenic HTAD variant (1, B-NR); cascade testing of at-risk relatives, with aortic imaging for carriers (1, B-NR); a variant of uncertain significance should not guide management.'
    },
    tgfb3AccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Preconception genetic counseling, aortic imaging, and dissection-risk counseling (1, C-LD); multidisciplinary care and delivery where emergency aortic repair is available (2a, C-EO); beta-blocker through pregnancy and postpartum (1, C-EO); TTE each trimester and several weeks postpartum (1, C-LD); MRI without gadolinium over CT (1, C-LD); vaginal delivery below 4.0 cm (1, C-EO), cesarean reasonable at 4.5 cm or more (2a, C-EO), cesarean may be considered at 4.0–4.5 cm in HTAD (2b, C-EO). TGFB2 or TGFB3 with a diameter of 4.5 cm or more: surgery before pregnancy is reasonable (2a, C-EO). Limited data exist on pregnancy with TGFB3 variants. ARBs and ACE inhibitors are contraindicated in pregnancy. Most pregnancy dissections occur in the third trimester or up to 12 weeks postpartum.'
    },
    tgfb3AccLifestyle: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: blood pressure, smoking, physical activity, and evidence gaps',
      label: 'ACC/AHA 2022 · Sections 6.4.1, 10, 12.2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Thoracic aortic aneurysm: treat average blood pressure of 130/80 mm Hg or higher (1, B-NR); beta-blocker reasonable (2a, C-LD) with an ARB as adjunct (2a, C-EO); smoking cessation (1, C-LD). Significant aortic disease: avoid intense isometric exercise, burst exertion, and collision sports (1, C-EO); 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (2a, C-LD). Fluoroquinolone risk appears only as an evidence gap, with no graded recommendation.'
    },
    tgfb3AccDissection: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: aortic dissection definition and presentation',
      label: 'ACC/AHA 2022 · Sections 2.4.1, 7.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Untreated symptomatic ascending dissection carries early mortality of 1–2% per hour; the usual presentation is abrupt, severe, sharp or stabbing chest or back pain, sometimes abdominal.'
    },
    tgfb3EscLds: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: Loeys-Dietz syndrome',
      label: 'ESC 2024 · Section 10.1.4.1',
      url: 'https://archive-ouverte.unige.ch/unige:181164',
      type: 'European professional guideline',
      note: 'Published version read from the University of Geneva open archive (Eur Heart J 2024;45:3538–3700). TTE at baseline and every 6–12 months (I, C), more often above 42 mm (4.2 cm) with growth of 3 mm (0.3 cm) per year or more; baseline head-to-pelvis CMR or CT, then CMR, CT, or duplex every 1–3 years (I, C); root replacement should be considered above 45 mm (4.5 cm) (IIa, C); gene- and risk-adjusted thresholds may be considered (IIb, C). High-risk features: specific variants (TGFBR2 p.Arg528His or p.Arg528Cys), women with TGFBR2 variants and small body size, severe extra-aortic features, family history of dissection, growth of 3 mm per year or more. Figure 42: TGFB3, consider surgery at 50 mm (5.0 cm).'
    },
    tgfb3EscHtad: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: heritable thoracic aortic disease and aneurysm medical care',
      label: 'ESC 2024 · Sections 9.2.4, 10.1',
      url: 'https://archive-ouverte.unige.ch/unige:181164',
      type: 'European professional guideline',
      note: 'Evaluation of known or suspected HTAD in an experienced center (I, C); individualized, shared-decision management (I, C); cascade testing of at-risk relatives irrespective of age (I, C); preconception genetic counseling for couples in which a partner has or is at risk of HTAD (I, C). Fluoroquinolones are generally discouraged in aortic aneurysm and may be considered only for a compelling indication without reasonable alternative (IIb, B).'
    },
    tgfb3GeneReviews: {
      title: 'Loeys-Dietz syndrome',
      label: 'GeneReviews · Loeys-Dietz syndrome summary',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK1133/',
      type: 'Clinical reference · Revision September 12, 2024',
      note: 'Summary read through Europe PMC (PMID 20301312); the NCBI full text was behind a bot check and was not read. Supports diagnosis (variant plus root enlargement, type A dissection, or compatible features), yearly echocardiography and whole-arterial-tree MRA or CTA at least every other year, agents and activities to avoid, review of skeletal, allergic, and hernia features at each visit, high-risk pregnancy with uterine rupture risk, testing relatives of any age, and that about 75% of probands have a de novo variant.'
    },
    tgfb3Primer: {
      title: 'Loeys-Dietz syndrome: a primer for diagnosis and management',
      label: 'MacCarrick et al. · Genet Med 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4131122/',
      type: 'Expert review and management guidance',
      note: 'Full text read. Avoid stimulants and vasoconstrictors; avoid contact or competitive sports, isometric exercise, and exertion to exhaustion; early surgical consultation for root growth above 0.5 cm per year; cerebral hemorrhage among the main causes of death in LDS types 1 and 2; cervical spine instability in 51% of LDS types 1 and 2; pregnancy as high risk (4 dissections and 2 uterine ruptures among 12 women in the first series); stop ARBs before pregnancy and continue a beta-blocker. Its 4.0 cm adult surgical threshold predates the 2022 guideline.'
    },
    tgfb3FdaFq: {
      title: 'FDA: fluoroquinolones boost risk of aortic ruptures, tears',
      label: 'AAFP News · FDA safety communication 2019',
      url: 'https://www.aafp.org/news/health-of-the-public/20190109fluoroquinolones.html',
      type: 'Report of a US regulatory safety communication',
      note: 'Read as the AAFP report of the December 2018 FDA Drug Safety Communication; the FDA page itself did not load. Avoid fluoroquinolones, unless no other treatment is available, in patients with peripheral atherosclerotic vascular disease, hypertension, genetic conditions such as Marfan or Ehlers-Danlos syndrome, and elderly patients. LDS is not named.'
    },
    tgfb3Pasternak: {
      title: 'Fluoroquinolone use and risk of aortic aneurysm and dissection: nationwide cohort study',
      label: 'Pasternak et al. · BMJ 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5842359/',
      type: 'Propensity-matched cohort study',
      note: 'Abstract read. Swedish general population: hazard ratio 1.66 (95% CI 1.12–2.46) for aneurysm or dissection within 60 days versus amoxicillin, mainly aneurysm; 82 extra cases per million treatment episodes. Not an LDS population.'
    },
    tgfb3ClinGen: {
      title: 'TGFB3 gene curation summary',
      label: 'ClinGen · TGFB3',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:11769',
      type: 'Curated gene resource',
      note: 'Limited for familial thoracic aortic aneurysm and aortic dissection (HTAD GCEP, December 22, 2016) and limited for arrhythmogenic right ventricular cardiomyopathy (ARVC GCEP, August 16, 2019). Strong actionability for LDS in adults.'
    },
    tgfb3Renard: {
      title: 'Clinical validity of genes for heritable thoracic aortic aneurysm and dissection',
      label: 'Renard et al. · JACC 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6378369/',
      type: 'ClinGen HTAD expert curation',
      note: 'Full text read. TGFB3 was one of 7 recently reported genes whose limited or moderate score reflected few publications rather than weak clinical data; the panel did not assign a final category.'
    },
    tgfb3Lim: {
      title: 'Aortic and arterial manifestations and clinical features in TGFB3-related heritable thoracic aortic disease: results from the Montalcino Aortic Consortium',
      label: 'Lim et al. · J Med Genet 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/39653386/',
      type: 'International specialist cohort',
      note: 'Abstract read. 34 carriers, median age 42 years: aortic dilation 29%, dissection 6% (two type A at 55–60 years), extra-aortic aneurysm 6%, tortuosity 25%, mitral prolapse 21%; 7 adults followed with roots of 4.1–4.9 cm; no prophylactic surgery or deaths; supports a larger surgical threshold than for TGFBR1 or TGFBR2.'
    },
    tgfb3Marsili: {
      title: 'Phenotypic spectrum of TGFB3 disease-causing variants in a Dutch-French cohort and first report of a homozygous patient',
      label: 'Marsili et al. · Clin Genet 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31898322/',
      type: 'Multicenter cross-sectional cohort',
      note: 'Abstract read. 32 carriers from 17 families: root dilation 29%, mitral valve disease 32%, distal dissection in 2 at 50 and 52 years, aortic disease 35%; systemic features common; no cardiovascular or pregnancy deaths; a more severe homozygous patient.'
    },
    tgfb3BertoliAvella: {
      title: 'Mutations in a TGF-beta ligand, TGFB3, cause syndromic aortic aneurysms and dissections',
      label: 'Bertoli-Avella et al. · JACC 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4380321/',
      type: 'Family linkage and sequencing study',
      note: 'Full text read. 43 patients from 11 families: 4 type A and 6 type B dissections, median ages 51 and 44.5 years; descending and abdominal dissection and rupture in the index family; one death from cerebral aneurysm dissection; no dissection at small aortic size or young age.'
    },
    tgfb3Beffagna: {
      title: 'Regulatory mutations in transforming growth factor-beta3 gene cause arrhythmogenic right ventricular cardiomyopathy type 1',
      label: 'Beffagna et al. · Cardiovasc Res 2005',
      url: 'https://doi.org/10.1016/j.cardiores.2004.10.005',
      type: 'Family linkage and variant study',
      note: "Abstract read. A 5' UTR variant (c.-36G>A) segregating with ARVC in one 38-member ARVD1 family and a 3' UTR variant (c.1723C>T) in one of 30 unrelated ARVC patients; both increased expression twofold in vitro."
    },
    tgfb3Perik: {
      title: 'Variable clinical expression of a Belgian TGFB3 founder variant suggests the presence of a genetic modifier',
      label: 'Perik et al. · Front Genet 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10500191/',
      type: 'Founder variant family study',
      note: 'Abstract read. 27 carriers of p.Asp263His in 5 families; significant aortic involvement in 4 (15%), including type A dissection at 31 years.'
    },
    tgfb3Megarbane: {
      title: 'Homozygous deletion of exons 2–7 within TGFB3 gene in a child with severe Loeys-Dietz syndrome and Marfan-like features',
      label: 'Mégarbané et al. · Am J Med Genet A 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32022420/',
      type: 'Case report',
      note: 'Title and listing read. A child with a homozygous TGFB3 deletion and severe LDS with Marfan-like features.'
    }
  }
};
