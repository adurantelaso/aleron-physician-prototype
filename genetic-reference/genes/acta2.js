// ACTA2 record for the Aleron 163-gene reference. Heterozygous page. Generated from shared HTAD guideline text so the four smooth muscle gene records stay consistent.
export default {
  symbol: 'ACTA2',
  meta: {
    full: 'Actin alpha 2, smooth muscle',
    sub: 'Heritable thoracic aortic disease',
    tags: 'Aorta Aortic aneurysm dissection HTAD FTAAD Coronary artery disease Stroke Moyamoya Smooth muscle dysfunction syndrome'
  },
  genotype: 'Heterozygous',
  summary: 'ACTA2 variants cause nonsyndromic thoracic aortic aneurysm and dissection, often presenting as a type A or type B dissection rather than a known aneurysm; some variants also cause premature coronary disease and stroke. Risk varies sharply by variant, and penetrance is incomplete.',
  table: {
    caption: 'Aortic and vascular risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'cum', label: 'Cumulative risk by stated age (%)' },
      { key: 'freq', label: 'Frequency in carrier series (%)' },
      { key: 'age', label: 'Median age at event (years)' }
    ],
    rows: [
      {
        id: 'aortic-event',
        name: 'Aortic dissection or aneurysm repair',
        women: { cum: '76% by 85 years', freq: '38%', age: '35' },
        men: { cum: '76% by 85 years', freq: '56%', age: '33' }
      },
      {
        id: 'type-a',
        name: 'Type A aortic dissection',
        women: { cum: 'Not available', freq: '26%', age: '36' },
        men: { cum: 'Not available', freq: '26%', age: '36' }
      },
      {
        id: 'type-b',
        name: 'Type B aortic dissection',
        women: { cum: 'Not available', freq: '10%', age: '27' },
        men: { cum: 'Not available', freq: '10%', age: '27' }
      },
      {
        id: 'small-diameter',
        name: 'Type A dissection below 5.0 cm',
        women: { cum: 'Not available', freq: '33%', age: 'Not available' },
        men: { cum: 'Not available', freq: '33%', age: 'Not available' }
      },
      {
        id: 'pregnancy',
        name: 'Pregnancy-associated aortic dissection',
        women: { cum: 'Not available', freq: '6%', age: 'Not available' },
        men: null
      },
      {
        id: 'cad',
        name: 'Premature coronary artery disease',
        women: { cum: 'Not available', freq: '20%', age: 'Not available', preliminary: true },
        men: { cum: 'Not available', freq: '20%', age: 'Not available', preliminary: true }
      },
      {
        id: 'stroke',
        name: 'Premature ischemic stroke or moyamoya-like disease',
        women: { cum: 'Not available', freq: '12%', age: 'Not available', preliminary: true },
        men: { cum: 'Not available', freq: '12%', age: 'Not available', preliminary: true }
      },
      {
        id: 'arg179',
        name: 'Aortic event with p.Arg179 (smooth muscle dysfunction syndrome)',
        women: { cum: '100% by 25 years', freq: '36%', age: '14' },
        men: { cum: '100% by 25 years', freq: '36%', age: '14' }
      }
    ],
    note: 'Family series. Aortic dissection or aneurysm repair gives frequency and median age by sex; its cumulative risk and all other rows except pregnancy pool both sexes. Type A below 5.0 cm: share of measured dissections. Pregnancy: share of pregnancies. † Preliminary.'
  },
  riskDetails: {
    notes: [
      'Families were mostly ascertained after an aortic event (84% of probands), so these risks overstate those of a carrier found by screening.'
    ],
    sections: [
      {
        title: 'Aortic dissection or aneurysm repair',
        rows: [
          {
            label: 'Women',
            text: '38% (50 of 131) had a first aortic event, median age 35 years. Sexes pooled: 48% (132 of 277; 81 families, 41 variants) had a first aortic event, median age 34.5 years (IQR 24–45); 88% were dissections. Cumulative risk 76% by age 85 years (95% CI 64–86%). Of carriers without an event, 17% had a known ascending aneurysm, against 80% with FBN1. First events carried 25% mortality (33 of 132), median age 36 years.'
          },
          {
            label: 'Men',
            text: '56% (82 of 146) had a first aortic event, median age 33 years. Sexes pooled: 48% (132 of 277; 81 families, 41 variants) had a first aortic event, median age 34.5 years (IQR 24–45); 88% were dissections. Cumulative risk 76% by age 85 years (95% CI 64–86%). Of carriers without an event, 17% had a known ascending aneurysm, against 80% with FBN1. First events carried 25% mortality (33 of 132), median age 36 years.'
          },
          {
            label: 'By variant',
            text: 'Hazard ratios against other ACTA2 variants. p.Arg179: 100% by age 25 years (adjusted HR 27.9, 95% CI 11.9–65.4). p.Arg258: 90% (95% CI 68–99%) by age 63 years (unadjusted HR 2.05, 1.17–3.58). p.Arg185Gln: 57% (15–99%) by age 77 years (adjusted HR 0.36, 0.18–0.69). p.Arg118Gln: adjusted HR 0.71 (0.55–0.92). Some variants cause childhood-onset events. In a 2022 consortium of 1,028 HTAD carriers, type A dissection was more frequent than elective surgery for ACTA2, MYLK, and PRKG1.'
          }
        ],
        sources: [ 'acta2Regalado2015', 'acta2Mac', 'acta2Actionability' ]
      },
      {
        title: 'Type A aortic dissection',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 26% (71 of 277), median age 36 years (IQR 26–45); 54% of first events. 25% (18 of 71) died before or around surgery. The type A and B split did not differ by sex (p = 0.96).'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 26% (71 of 277), median age 36 years (IQR 26–45); 54% of first events. 25% (18 of 71) died before or around surgery. The type A and B split did not differ by sex (p = 0.96).'
          }
        ],
        sources: [ 'acta2Regalado2015', 'acta2Mac' ]
      },
      {
        title: 'Type B aortic dissection',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 10% (28 of 277), median age 27 years (IQR 18–41); none had known aortic disease beforehand. 9 acute cases needed urgent surgery for visceral or limb ischemia or rupture. More than twice as common as with FBN1 or TGFBR2.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 10% (28 of 277), median age 27 years (IQR 18–41); none had known aortic disease beforehand. 9 acute cases needed urgent surgery for visceral or limb ischemia or rupture. More than twice as common as with FBN1 or TGFBR2.'
          }
        ],
        sources: [ 'acta2Regalado2015', 'acta2Mac' ]
      },
      {
        title: 'Type A dissection below 5.0 cm',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 33% (8 of 24 measured; all 24: 3.8–9.5 cm, median 5.75 cm), at ages 27–60 years; 3 of the 8 peripartum. ACC/AHA: can occur below 4.5 cm.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 33% (8 of 24 measured; all 24: 3.8–9.5 cm, median 5.75 cm), at ages 27–60 years; 3 of the 8 peripartum. ACC/AHA: can occur below 4.5 cm.'
          }
        ],
        sources: [ 'acta2Regalado2015', 'acta2AccHtad' ]
      },
      {
        title: 'Pregnancy-associated aortic dissection',
        rows: [
          {
            label: 'Women',
            text: '6% of delivered pregnancies (8 of 137; 53 women): 4 in the third trimester at 28–37 weeks, 4 at 6–14 days postpartum; mean age 34.5 years. 6 were type A, 3 fatal; 3 type A at 3.8–4.7 cm. Pregnancy accounted for 20% of dissections in women (8 of 39), against 0.6% in the population. 5 of the 8 had hypertension.'
          }
        ],
        sources: [ 'acta2Pregnancy', 'acta2AccPregnancy' ]
      },
      {
        title: 'Premature coronary artery disease',
        rows: [
          {
            label: 'Women',
            text: '20% (26 of 127; 20 families; sexes pooled), premature meaning before age 60 years in women, against 0 of 104 non-carrier relatives (coronary disease or stroke). Penetrance 30% at ages 40–60 years (linkage model). p.Arg118Gln and p.Arg149Cys: 30% (18 of 60) versus 12% (8 of 67) for other variants, OR 3.1 (95% CI 1.16–9.15).'
          },
          {
            label: 'Men',
            text: '20% (26 of 127; 20 families; sexes pooled), premature meaning before age 55 years in men, against 0 of 104 non-carrier relatives (coronary disease or stroke). Penetrance 30% at ages 40–60 years (linkage model). p.Arg118Gln and p.Arg149Cys: 30% (18 of 60) versus 12% (8 of 67) for other variants, OR 3.1 (95% CI 1.16–9.15).'
          },
          {
            label: 'Evidence',
            text: 'Preliminary: one family-based study; no ClinGen curation. ACTA2 variants in 1 of 216 unselected patients with premature coronary disease.'
          }
        ],
        sources: [ 'acta2Guo2009', 'acta2AccHtad' ]
      },
      {
        title: 'Premature ischemic stroke or moyamoya-like disease',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: 12% (15 of 127); penetrance 15% at ages 40–60 years. p.Arg258Cys or p.Arg258His (three families): 7 of 14 had strokes at ages 5–46 years, 5 moyamoya; OR 6.51 (95% CI 1.71–24.72) versus other variants. p.Arg212Gln and p.Arg39His: moyamoya or stroke before age 20 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: 12% (15 of 127); penetrance 15% at ages 40–60 years. p.Arg258Cys or p.Arg258His (three families): 7 of 14 had strokes at ages 5–46 years, 5 moyamoya; OR 6.51 (95% CI 1.71–24.72) versus other variants. p.Arg212Gln and p.Arg39His: moyamoya or stroke before age 20 years.'
          },
          {
            label: 'Evidence',
            text: 'Preliminary: family-based; no ACTA2 variant in 271 unselected young stroke patients.'
          }
        ],
        sources: [ 'acta2Guo2009', 'acta2AccHtad' ]
      },
      {
        title: 'Aortic event with p.Arg179 (smooth muscle dysfunction syndrome)',
        rows: [
          {
            label: 'Women',
            text: 'Sexes pooled: Multisystem syndrome recognized in infancy: all 33 patients had congenital mydriasis and a patent ductus arteriosus or aortopulmonary window. 36% (12 of 33; cohort median age 12 years) had aortic repair or dissection, at a median age of 14 years; fully penetrant by 25 years. Small-vessel disease 95%, intracranial stenosis 77%, ischemic stroke 27%. 9 of 33 died at ages 0.5–32 years.'
          },
          {
            label: 'Men',
            text: 'Sexes pooled: Multisystem syndrome recognized in infancy: all 33 patients had congenital mydriasis and a patent ductus arteriosus or aortopulmonary window. 36% (12 of 33; cohort median age 12 years) had aortic repair or dissection, at a median age of 14 years; fully penetrant by 25 years. Small-vessel disease 95%, intracranial stenosis 77%, ischemic stroke 27%. 9 of 33 died at ages 0.5–32 years.'
          }
        ],
        sources: [ 'acta2Smds', 'acta2Regalado2015', 'acta2ClinGen' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Coordinate imaging and risk control here; refer by variant and for pregnancy.',
      summary: 'Specialists own variant review, drugs, surgical timing, cerebrovascular screening, and pregnancy.',
      steps: [
        {
          title: 'Schedule whole-aorta imaging',
          decision: 'Measure the root, sinotubular junction, mid-ascending aorta, and arch in cm on every study; ACTA2 aneurysms often extend into the arch.',
          actions: [
            [
              'At result',
              'Transthoracic echocardiogram of the root, ascending aorta, and valve. CT or MRI of the whole aorta: ESC at baseline; ACC/AHA when the ascending aorta is poorly seen.',
              [ 'acta2AccHtad', 'acta2Esc', 'acta2Regalado2015' ]
            ],
            [
              'Aorta normal or stable',
              'Echocardiogram yearly (ESC class I). ACC/AHA allows less often by variant, age, and family history.',
              [ 'acta2AccHtad', 'acta2Esc' ]
            ],
            [ 'Every 3–5 years', 'CT or MRI of the aorta (ESC class I).', [ 'acta2Esc' ] ],
            [
              'New dilation of any segment',
              'Reimage in 6–12 months, then every 6–24 months by size (class 2a). Include a dilated arch or descending aorta at every visit.',
              [ 'acta2AccSurveillance', 'acta2AccHtad' ]
            ]
          ]
        },
        {
          title: 'Remove avoidable aortic stressors',
          decision: 'Record drug cautions where every prescriber sees them.',
          actions: [
            [
              'Blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); beta-blocker first (class 2a), ARB as add-on (class 2a).',
              [ 'acta2AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Evidence is observational and conflicting.',
              [ 'acta2EscMedical', 'acta2Levofloxacin' ]
            ],
            [
              'Exercise counseling',
              '30–60 minutes of mild to moderate aerobic activity at least 3–4 days a week once blood pressure is controlled (class 2a). Avoid intense isometric exercise, heavy lifting or straining with breath-holding, burst exertion, and collision sports (class 1).',
              [ 'acta2AccLifestyle' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'acta2AccLifestyle' ] ]
          ]
        },
        {
          title: 'Screen occlusive disease by variant',
          decision: 'Control risk factors here; neurology or cardiology screens specific variants.',
          actions: [
            [
              'At result',
              'Treat blood pressure, LDL cholesterol, smoking, and diabetes to standard targets; ask about angina, TIA, and stroke symptoms at each visit.',
              [ 'acta2AccHtad', 'acta2Guo2009', 'acta2Actionability' ]
            ],
            [
              'p.Arg258, p.Arg212Gln, p.Arg39His, or p.Arg179',
              'Refer to neurology for brain MRI with head and neck MRA; these variants are linked to stroke before age 20 years and moyamoya-like disease. Neurology sets the interval. ACC/AHA: screen carriers of these variants (narrative, no class); European consensus (VASCERN 2019): no routine cerebral vessel imaging without symptoms. Decide with neurology.',
              [ 'acta2AccHtad', 'acta2Guo2009', 'acta2Smds', 'acta2Vascern' ]
            ],
            [
              'p.Arg118Gln, p.Arg149Cys, or angina at any age',
              'Refer to cardiology for coronary evaluation (OR 3.1 versus other ACTA2 variants). ACC/AHA names no test or interval; VASCERN limits coronary imaging to symptoms or planned aortic surgery.',
              [ 'acta2Guo2009', 'acta2AccHtad', 'acta2Vascern' ]
            ],
            [ 'Before elective aortic surgery', 'Coronary imaging (VASCERN consensus).', [ 'acta2Vascern' ] ]
          ]
        },
        {
          title: 'Refer for variant, drug, surgery plans',
          decision: 'Specialists set the plan; track it here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm the classification and record the exact amino acid change, since risk depends on it. Genetic counseling (class 1). A variant of uncertain significance does not start this pathway.',
              [ 'acta2AccFamily', 'acta2Regalado2015', 'acta2Esc' ]
            ],
            [
              'Cardiology with aortic expertise',
              'Agree imaging cadence and individualized drug therapy at an HTAD-experienced center (ESC class I); no drug has been tested in ACTA2 carriers. Continue it here; check heart rate, blood pressure, and adherence.',
              [ 'acta2AccHtad', 'acta2Esc', 'acta2Regalado2015' ]
            ],
            [
              'Aortic surgery, once any segment is dilated',
              'Agree the individual threshold early. 30% of type A repairs and 3 of 10 elective repairs also replaced part or all of the arch.',
              [ 'acta2Regalado2015', 'acta2AccHtad' ]
            ]
          ]
        },
        {
          title: 'Plan pregnancy before conception',
          decision: 'Ask at each review; refer before conception.',
          actions: [
            [
              'Considering pregnancy',
              'Refer for genetic counseling (50% transmission), preconception aortic imaging, and dissection-risk counseling with cardiology and maternal-fetal medicine (class 1).',
              [ 'acta2AccPregnancy', 'acta2Esc' ]
            ],
            [
              'Prior aortic dissection',
              'Advise against pregnancy (VASCERN consensus). If pregnant, plan cesarean delivery (ACC/AHA class 1).',
              [ 'acta2Vascern', 'acta2AccPregnancy' ]
            ],
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Surgery before pregnancy (class 1).',
              [ 'acta2AccPregnancy' ]
            ],
            [
              'Root or ascending aorta 4.0–4.4 cm',
              'Surgery before pregnancy may be considered (class 2b) by variant, family history, and growth rate.',
              [ 'acta2AccPregnancy' ]
            ],
            [
              'Taking an ARB or ACE inhibitor',
              'Switch to a beta-blocker before conception; continue it through pregnancy and postpartum unless contraindicated (class 1).',
              [ 'acta2AccPregnancy' ]
            ],
            [
              'Pregnant',
              'Echocardiogram each trimester and several weeks postpartum (class 1), more often by diameter and growth; MRI without gadolinium for the rest of the aorta (class 1); treat hypertension (class 1). Deliver with a multidisciplinary team where emergency aortic surgery is available: vaginal below 4.0 cm (class 1); cesarean reasonable at 4.5 cm or larger (class 2a), considered at 4.0–4.5 cm (class 2b). Risk extends to 12 weeks postpartum.',
              [ 'acta2AccPregnancy' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer to an experienced aortic surgical team for prophylactic root and ascending replacement (ACC/AHA class 2a; ESC class IIa).',
              [ 'acta2AccHtad', 'acta2Esc' ]
            ],
            [
              'Root or ascending aorta 4.2 cm or larger with a risk feature',
              'Refer now; surgery may be considered (class 2b) with a family history of type A dissection at little or no enlargement, growth of 0.3 cm per year or more, or valve disease needing surgery. Earlier surgery may also be considered for these features or at the patient’s request.',
              [ 'acta2AccHtad', 'acta2Esc', 'acta2Regalado2015' ]
            ],
            [
              'Arch or descending aneurysm',
              'Refer for a repair decision; descending repair may be considered below 5.5 cm (class 2b).',
              [ 'acta2AccSurveillance' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this at the first visit. It can present as limb or bowel ischemia, syncope, or stroke. Untreated mortality can reach 1–2% per hour.',
              [ 'acta2AccDissection', 'acta2Regalado2015' ]
            ],
            [
              'First-degree relatives',
              'Offer familial variant testing at any age (class 1); carriers start echocardiography. Each child has a 50% chance of inheriting it. Penetrance is incomplete: a normal aorta does not exclude the variant. p.Arg179 is almost always de novo.',
              [ 'acta2AccFamily', 'acta2Esc', 'acta2Regalado2015', 'acta2Smds' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Coordinate imaging and risk control here; refer to specialists by variant.',
      summary: 'Specialists own variant review, drugs, surgical timing, and cerebrovascular screening.',
      steps: [
        {
          title: 'Schedule whole-aorta imaging',
          decision: 'Measure the root, sinotubular junction, mid-ascending aorta, and arch in cm on every study; ACTA2 aneurysms often extend into the arch.',
          actions: [
            [
              'At result',
              'Transthoracic echocardiogram of the root, ascending aorta, and valve. CT or MRI of the whole aorta: ESC at baseline; ACC/AHA when the ascending aorta is poorly seen.',
              [ 'acta2AccHtad', 'acta2Esc', 'acta2Regalado2015' ]
            ],
            [
              'Aorta normal or stable',
              'Echocardiogram yearly (ESC class I). ACC/AHA allows less often by variant, age, and family history.',
              [ 'acta2AccHtad', 'acta2Esc' ]
            ],
            [ 'Every 3–5 years', 'CT or MRI of the aorta (ESC class I).', [ 'acta2Esc' ] ],
            [
              'New dilation of any segment',
              'Reimage in 6–12 months, then every 6–24 months by size (class 2a). Include a dilated arch or descending aorta at every visit.',
              [ 'acta2AccSurveillance', 'acta2AccHtad' ]
            ]
          ]
        },
        {
          title: 'Remove avoidable aortic stressors',
          decision: 'Record drug cautions where every prescriber sees them.',
          actions: [
            [
              'Blood pressure 130/80 mm Hg or higher',
              'Treat to below 130/80 mm Hg (class 1); beta-blocker first (class 2a), ARB as add-on (class 2a).',
              [ 'acta2AccLifestyle' ]
            ],
            [
              'Any antibiotic',
              'With aortic aneurysm: use fluoroquinolones only for a compelling indication without a reasonable alternative (ESC 2024, class 2b). Without aneurysm: prefer alternatives, but do not withhold when clinically necessary. Evidence is observational and conflicting.',
              [ 'acta2EscMedical', 'acta2Levofloxacin' ]
            ],
            [
              'Exercise counseling',
              '30–60 minutes of mild to moderate aerobic activity at least 3–4 days a week once blood pressure is controlled (class 2a). Avoid intense isometric exercise, heavy lifting or straining with breath-holding, burst exertion, and collision sports (class 1).',
              [ 'acta2AccLifestyle' ]
            ],
            [ 'Current smoker', 'Support cessation (class 1).', [ 'acta2AccLifestyle' ] ]
          ]
        },
        {
          title: 'Screen occlusive disease by variant',
          decision: 'Control risk factors here; neurology or cardiology screens specific variants.',
          actions: [
            [
              'At result',
              'Treat blood pressure, LDL cholesterol, smoking, and diabetes to standard targets; ask about angina, TIA, and stroke symptoms at each visit.',
              [ 'acta2AccHtad', 'acta2Guo2009', 'acta2Actionability' ]
            ],
            [
              'p.Arg258, p.Arg212Gln, p.Arg39His, or p.Arg179',
              'Refer to neurology for brain MRI with head and neck MRA; these variants are linked to stroke before age 20 years and moyamoya-like disease. Neurology sets the interval. ACC/AHA: screen carriers of these variants (narrative, no class); European consensus (VASCERN 2019): no routine cerebral vessel imaging without symptoms. Decide with neurology.',
              [ 'acta2AccHtad', 'acta2Guo2009', 'acta2Smds', 'acta2Vascern' ]
            ],
            [
              'p.Arg118Gln, p.Arg149Cys, or angina at any age',
              'Refer to cardiology for coronary evaluation (OR 3.1 versus other ACTA2 variants). ACC/AHA names no test or interval; VASCERN limits coronary imaging to symptoms or planned aortic surgery.',
              [ 'acta2Guo2009', 'acta2AccHtad', 'acta2Vascern' ]
            ],
            [ 'Before elective aortic surgery', 'Coronary imaging (VASCERN consensus).', [ 'acta2Vascern' ] ]
          ]
        },
        {
          title: 'Refer for variant, drug, surgery plans',
          decision: 'Specialists set the plan; track it here.',
          actions: [
            [
              'Clinical genetics',
              'Confirm the classification and record the exact amino acid change, since risk depends on it. Genetic counseling (class 1). A variant of uncertain significance does not start this pathway.',
              [ 'acta2AccFamily', 'acta2Regalado2015', 'acta2Esc' ]
            ],
            [
              'Cardiology with aortic expertise',
              'Agree imaging cadence and individualized drug therapy at an HTAD-experienced center (ESC class I); no drug has been tested in ACTA2 carriers. Continue it here; check heart rate, blood pressure, and adherence.',
              [ 'acta2AccHtad', 'acta2Esc', 'acta2Regalado2015' ]
            ],
            [
              'Aortic surgery, once any segment is dilated',
              'Agree the individual threshold early. 30% of type A repairs and 3 of 10 elective repairs also replaced part or all of the arch.',
              [ 'acta2Regalado2015', 'acta2AccHtad' ]
            ]
          ]
        },
        {
          title: 'Act on thresholds and symptoms',
          decision: 'Refer at the trigger, not the next routine visit.',
          actions: [
            [
              'Root or ascending aorta 4.5 cm or larger',
              'Refer to an experienced aortic surgical team for prophylactic root and ascending replacement (ACC/AHA class 2a; ESC class IIa).',
              [ 'acta2AccHtad', 'acta2Esc' ]
            ],
            [
              'Root or ascending aorta 4.2 cm or larger with a risk feature',
              'Refer now; surgery may be considered (class 2b) with a family history of type A dissection at little or no enlargement, growth of 0.3 cm per year or more, or valve disease needing surgery. Earlier surgery may also be considered for these features or at the patient’s request.',
              [ 'acta2AccHtad', 'acta2Esc', 'acta2Regalado2015' ]
            ],
            [
              'Arch or descending aneurysm',
              'Refer for a repair decision; descending repair may be considered below 5.5 cm (class 2b).',
              [ 'acta2AccSurveillance' ]
            ],
            [
              'Abrupt severe chest, back, or abdominal pain',
              'Emergency evaluation for acute aortic syndrome; teach this at the first visit. It can present as limb or bowel ischemia, syncope, or stroke. Untreated mortality can reach 1–2% per hour.',
              [ 'acta2AccDissection', 'acta2Regalado2015' ]
            ],
            [
              'First-degree relatives',
              'Offer familial variant testing at any age (class 1); carriers start echocardiography. Each child has a 50% chance of inheriting it. Penetrance is incomplete: a normal aorta does not exclude the variant. p.Arg179 is almost always de novo.',
              [ 'acta2AccFamily', 'acta2Esc', 'acta2Regalado2015', 'acta2Smds' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: {
    text: 'Bicuspid aortic valve (more common with ACTA2) and livedo reticularis: no separate schedule; the valve is reviewed on each echocardiogram. Iris flocculi: one ophthalmology examination at diagnosis (VASCERN; can wait until a young child can comply), then on symptoms. Mitral valve prolapse is not increased (3%).',
    sources: [ 'acta2AccHtad', 'acta2Regalado2015', 'acta2Vascern' ]
  },
  otherGuidance: {
    title: 'Other ACTA2-related care',
    items: [
      {
        name: 'Smooth muscle dysfunction syndrome (p.Arg179)',
        text: 'Care at a multidisciplinary center: echocardiogram every 6–12 months, chest and abdominal MRA yearly from age 10 years, baseline brain MRI and head and neck MRA, neurology every 6–12 months, ophthalmology yearly. Start antihypertensives at low doses because of hypotension and cerebral vasculopathy. Pregnancy needs prior cardiology and high-risk obstetric review. Expert recommendations from 33 patients.',
        sources: [ 'acta2Smds', 'acta2ClinGen' ],
        populations: [ 'women' ]
      },
      {
        name: 'Smooth muscle dysfunction syndrome (p.Arg179)',
        text: 'Care at a multidisciplinary center: echocardiogram every 6–12 months, chest and abdominal MRA yearly from age 10 years, baseline brain MRI and head and neck MRA, neurology every 6–12 months, ophthalmology yearly. Start antihypertensives at low doses because of hypotension and cerebral vasculopathy. Expert recommendations from 33 patients.',
        sources: [ 'acta2Smds', 'acta2ClinGen' ],
        populations: [ 'men' ]
      },
      {
        name: 'Occlusive vascular disease',
        text: 'Treat coronary disease as usual; lesions were smooth muscle-rich with less lipid. Prefer MRI over CT (radiation is a moyamoya risk factor). Neurovascular specialists decide revascularization; postoperative stroke was more frequent with p.Arg179 than in typical moyamoya.',
        sources: [ 'acta2Guo2009', 'acta2Smds' ]
      }
    ]
  },
  closingNote: 'After repair or dissection, image the remaining aorta for life on the aortic team’s schedule.',
  details: [
    {
      title: 'Association evidence',
      text: 'ClinGen: definitive for HTAD (Renard 2018) and for multisystemic smooth muscle dysfunction syndrome (2025). ACTA2 causes 12–21% of familial nonsyndromic HTAD and about 2.5% of nonfamilial thoracic aortic disease. ClinGen Actionability AC134 covers ACTA2.',
      sources: [ 'acta2Renard', 'acta2ClinGen', 'acta2Regalado2015', 'acta2Guo2009', 'acta2Actionability' ]
    },
    {
      title: 'Variant type',
      text: 'Nearly all pathogenic ACTA2 variants are missense. Residue-level risk estimates come from small groups; review the exact variant with genetics.',
      sources: [ 'acta2Renard', 'acta2Regalado2015', 'acta2Guo2009' ]
    },
    {
      title: 'Treatment if the aorta enlarges',
      text: 'Prophylactic root and ascending replacement, often with part of the arch, by an experienced team. In one series, no deaths followed 16 elective repairs; diameters at repair were 4.2–6.5 cm (10 with records).',
      sources: [ 'acta2Regalado2015', 'acta2AccHtad' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Almost unreported: one 12-year-old girl homozygous for p.Trp88Arg had a patent ductus arteriosus and a thoracoabdominal aneurysm after a chronic descending dissection. No separate pathway; the plan above does not apply. Refer to clinical genetics and an aortic center, and test both parental lines.',
    sources: [ 'acta2Regalado2015' ]
  },
  notes: [
    'The schedule, surgical thresholds, pregnancy, family, and activity guidance follow the 2022 ACC/AHA aortic disease guideline, read in its PMC copy with class and level recorded; the ACTA2 imaging and drug statements in its Section 6.1.2.6 are narrative, without a class. The 2024 ESC guideline was read in its publisher PDF; it gives ACTA2 its own recommendation table (Table 67).',
    'The GeneReviews HTAD overview was not read because NCBI Bookshelf showed a bot check; figures it supplies reach this record only through ClinGen Actionability AC134. The 2022 Montalcino Aortic Consortium study was read as its abstract only. Cerebrovascular and coronary screening has no guideline-set test or interval; the European VASCERN ACTA2 consensus (van de Laar 2019, read in full through PMC) advises against routine cerebral vessel imaging and limits coronary imaging to symptoms or planned aortic surgery.',
    'All figures come from families ascertained through an affected member and overstate what a screening result in an unaffected adult predicts. Figures are cumulative or point estimates in the cited cohorts, not remaining risk at the patient’s current age. Fluoroquinolone avoidance rests on general-population observational data and labeling.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'acta2AccHtad', 'acta2Esc', 'acta2Actionability', 'acta2Mac' ],
  sources: {
    acta2AccHtad: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pathogenic variants in ACTA2, PRKG1, MYH11, MYLK, and LOX',
      label: 'ACC/AHA 2022 · Section 6.1.2.6, Table 13',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Narrative recommendations without a class: baseline TTE (CT or MRI if the ascending aorta is not seen), yearly surveillance if stable, imaging of the arch and descending aorta if they dilate, beta-blocker to lessen aortic stress, and coronary and cerebrovascular screening for specific ACTA2 variants; type A dissection can occur below 4.5 cm. Table 13 for ACTA2: surgery at 4.5 cm or more without risk factors (2a, C-LD) and 4.2 cm or more with risk factors (2b, C-EO). Table 7 lists premature coronary disease, moyamoya-like disease, livedo reticularis, and iris flocculi; Section 6.1.3 notes more bicuspid aortic valve with ACTA2.'
    },
    acta2AccFamily: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: HTAD genetic testing, family screening, and nonsyndromic HTAD without a known gene',
      label: 'ACC/AHA 2022 · Sections 6.1.2.1, 6.1.2.1.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Genetic counseling and management informed by the specific gene and variant (1, B-NR); cascade testing of at-risk relatives, with aortic imaging for carriers (1, B-NR); a variant of uncertain significance should not guide management; record aortic diameters at dissection to inform relatives (1, C-EO). Table 9 lists family history of dissection below 5.0 cm, unexplained sudden death before age 50 years, and rapid growth as high-risk features.'
    },
    acta2AccPregnancy: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: pregnancy in patients with aortopathy',
      label: 'ACC/AHA 2022 · Section 8, Table 34',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'For nonsyndromic HTAD: preconception genetic counseling, aortic imaging, and dissection-risk counseling (1, C-LD); treatment of hypertension (1, C-LD); beta-blocker in pregnancy and postpartum (1, C-EO); TTE each trimester and several weeks postpartum (1, C-LD); MRI without gadolinium (1, C-LD); surgery before pregnancy at 4.5 cm or more (1, C-EO), considered at 4.0–4.4 cm (2b, C-EO); Table 34 footnote on pregnancy dissection at small diameters with ACTA2 and MYLK; delivery mode by diameter (1 and 2a, C-EO; 2b at 4.0–4.5 cm in HTAD); cesarean delivery with a history of chronic aortic dissection (1, C-EO); ARBs and ACE inhibitors contraindicated in pregnancy.'
    },
    acta2AccLifestyle: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: blood pressure, smoking, and physical activity',
      label: 'ACC/AHA 2022 · Sections 6.4.1.1, 6.4.1.3, 10',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'In thoracic aneurysm: antihypertensive treatment at an average of 130/80 mm Hg or higher (1, B-NR), beta-blocker to reach targets (2a, C-LD), ARB as an adjunct (2a, C-EO); smoking cessation (1, C-LD). Avoid intense isometric exercise, burst exertion, and collision sports (1, C-EO); 30–60 minutes of mild to moderate aerobic activity 3–4 days a week once blood pressure is controlled (2a, C-LD).'
    },
    acta2AccSurveillance: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: surveillance of thoracic aortic dilation and descending aneurysm repair',
      label: 'ACC/AHA 2022 · Sections 6.4.3.1, 6.5.3.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'With a dilated thoracic aorta, repeat imaging in 6–12 months, then every 6–24 months if stable (2a, C-LD). Descending aneurysm repair at 5.5 cm (1, B-NR), considered below 5.5 cm with rupture risk factors, which include HTAD (2b, B-NR).'
    },
    acta2AccDissection: {
      title: '2022 ACC/AHA guideline for the diagnosis and management of aortic disease: presentation of acute aortic syndromes',
      label: 'ACC/AHA 2022 · Section 7.1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/',
      type: 'US professional guideline',
      note: 'Abrupt severe chest, back, or abdominal pain; Table 22 signs of branch malperfusion; mortality as high as 1–2% per hour without prompt treatment.'
    },
    acta2Esc: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: heritable thoracic aortic disease',
      label: 'ESC 2024 · Section 10, Tables 55, 56, 67, Figure 41',
      url: 'https://academic.oup.com/eurheartj/article/45/36/3538/7738955',
      type: 'European professional guideline',
      note: 'Read in the publisher PDF. Individualized medical management with shared decision-making (I, C) at a center experienced in HTAD (I, C); cascade testing irrespective of age (I, C); management guided by gene and variant (IIa, B); preconception genetic counseling for couples with HTAD (I, C). For ACTA2: yearly TTE (I, C), CT or MRI every 3–5 years (I, C), surgery considered at 45 mm or lower with risk factors (IIa, C). Figure 41 applies the same schedule to "ACTA2/SMC genes" without naming MYH11, MYLK, or PRKG1.'
    },
    acta2EscMedical: {
      title: '2024 ESC guidelines for the management of peripheral arterial and aortic diseases: medical treatment of aortic aneurysm',
      label: 'ESC 2024 · Recommendation Table 37',
      url: 'https://academic.oup.com/eurheartj/article/45/36/3538/7738955',
      type: 'European professional guideline',
      note: 'Fluoroquinolones are generally discouraged in aortic aneurysm and may be considered with a compelling indication and no reasonable alternative (IIb, B); the text notes conflicting observational evidence. Section 9.2.4 text: cautious use should not be discouraged when there is a clinical indication; do not withhold it in aortic disease when clinically necessary.'
    },
    acta2Levofloxacin: {
      title: 'Levofloxacin prescribing information: aortic aneurysm and dissection',
      label: 'FDA label · Levofloxacin section 5.9',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b8defac4-9deb-433b-928e-0ef4ee0123a2',
      type: 'US drug labeling',
      note: 'More aneurysm and dissection within 2 months of fluoroquinolone use in epidemiologic studies; in patients at greater risk of aneurysm, reserve for when no alternative antibacterial exists.'
    },
    acta2ClinGen: {
      title: 'ACTA2 gene curation summary',
      label: 'ClinGen · ACTA2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:130',
      type: 'Curated gene resource',
      note: 'Definitive gene-disease validity for multisystemic smooth muscle dysfunction syndrome (Hereditary Cardiovascular Disease expert panel, January 24, 2025). No ACTA2 record for familial thoracic aortic aneurysm and dissection appeared in the October 2026 ClinGen download; the 2018 HTAD curation classified it definitive.'
    },
    acta2Renard: {
      title: 'Clinical validity of genes for heritable thoracic aortic aneurysm and dissection',
      label: 'Renard et al. · J Am Coll Cardiol 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6378369/',
      type: 'ClinGen expert curation',
      note: 'Full text read. ClinGen HTAD working group classification of 53 genes; ACTA2, MYH11, and MYLK in the definitive and strong group (MYLK moved from moderate to strong on expert review), PRKG1 strong; Table 2 gives the pathogenic variant type for each gene.'
    },
    acta2Actionability: {
      title: 'Familial thoracic aortic aneurysms and dissections: adult actionability report',
      label: 'ClinGen Actionability · AC134',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC134',
      type: 'Curated actionability report',
      note: 'ClinGen Actionability report AC134 (familial thoracic aortic aneurysms and dissections, adult), read in its structured form. Its gene-level penetrance figures are taken from the GeneReviews HTAD overview (2016 update), so they are secondhand here.'
    },
    acta2Mac: {
      title: 'Comparative risks of initial aortic events associated with genetic thoracic aortic disease',
      label: 'Regalado et al. · J Am Coll Cardiol 2022',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36007983/',
      type: 'International consortium cohort',
      note: 'Abstract read; the full text and figures were behind bot checks and were not read. 1,028 probands and relatives with variants in 7 HTAD genes (Montalcino Aortic Consortium). Aortic event risk differed among ACTA2, MYLK, and PRKG1; type A dissection exceeded elective surgery for all three; type B dissection was more frequent with ACTA2 and PRKG1; specific ACTA2 variants carried childhood-onset risk.'
    },
    acta2Regalado2015: {
      title: 'Aortic disease presentation and outcome associated with ACTA2 mutations',
      label: 'Regalado et al. · Circ Cardiovasc Genet 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4601641/',
      type: 'Multicenter family series',
      note: 'Full text read. 277 carriers in 81 families: event frequency, type A and type B ages, cumulative risk 76% by age 85 years, variant-specific risk and hazard ratios, diameters at dissection, sex distribution, mortality, mitral prolapse 3%, and surveillance of the whole thoracic aorta.'
    },
    acta2Guo2009: {
      title: 'Mutations in smooth muscle alpha-actin (ACTA2) cause coronary artery disease, stroke, and Moyamoya disease, along with thoracic aortic disease',
      label: 'Guo et al. · Am J Hum Genet 2009',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2680995/',
      type: 'Family linkage and association study',
      note: 'Full text read. 127 carriers in 20 families: premature coronary disease 26, stroke 15; penetrance at 40–60 years of 48% for aortic disease, 30% for coronary disease, 15% for stroke; variant-specific odds ratios within ACTA2; advice to monitor carriers for coronary and cerebrovascular disease.'
    },
    acta2Pregnancy: {
      title: 'Acute aortic dissections with pregnancy in women with ACTA2 mutations',
      label: 'Regalado et al. · Am J Med Genet A 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4012224/',
      type: 'Family series',
      note: 'Full text read. 53 women, 137 pregnancies: 8 dissections (6% of pregnancies), timing, type, diameters 3.8–4.7 cm in 3, and 20% of dissections in women related to pregnancy.'
    },
    acta2Vascern: {
      title: 'European reference network for rare vascular diseases (VASCERN) consensus statement for the screening and management of patients with pathogenic ACTA2 variants',
      label: 'van de Laar et al. · Orphanet J Rare Dis 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6868850/',
      type: 'European expert consensus',
      note: 'Orphanet J Rare Dis 2019;14:264; cited by ESC 2024. Full text read. No systematic cerebral vessel imaging; image cerebral vessels on symptoms; coronary imaging only with ischemic symptoms or before elective aortic surgery; ophthalmology for iris flocculi at diagnosis and on symptoms; women with prior aortic dissection advised not to become pregnant.'
    },
    acta2Smds: {
      title: 'Clinical history and management recommendations of the smooth muscle dysfunction syndrome due to ACTA2 arginine 179 alterations',
      label: 'Regalado et al. · Genet Med 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6034999/',
      type: 'Case series with expert recommendations',
      note: 'Full text read. 33 patients with p.Arg179 variants: features, aortic and cerebrovascular outcomes, de novo origin, and a surveillance and management schedule.'
    }
  }
};
