// DSC2 record for the Aleron genetic reference (Invitae test 16001). Heterozygous page.
export default {
  symbol: 'DSC2',
  meta: {
    full: 'Desmocollin 2',
    sub: 'Arrhythmogenic cardiomyopathy',
    tags: 'ARVC ARVD11 arrhythmogenic right ventricular cardiomyopathy arrhythmogenic cardiomyopathy biventricular ventricular tachycardia sudden cardiac death desmosome recessive Hutterite'
  },
  genotype: 'Heterozygous',
  summary: 'An established but uncommon cause of arrhythmogenic cardiomyopathy; single-copy penetrance is not established. Truncating variants are strongly enriched in ARVC cases; founder variants such as p.Gln554* and p.Asp179Gly cause severe biventricular disease mainly with two copies, and single-copy relatives in the p.Asp179Gly families were asymptomatic.',
  table: {
    caption: 'Arrhythmogenic cardiomyopathy risk',
    rowHeader: 'Condition',
    groups: [ 'women', 'men' ],
    measures: [
      { key: 'rel', label: 'Relatives in affected families (%)' },
      { key: 'unsel', label: 'Unselected carriers (%)' },
      { key: 'odds', label: 'Odds ratio (OR)' }
    ],
    rows: [
      {
        id: 'acm-dsc2',
        name: 'Arrhythmogenic cardiomyopathy, DSC2 single copy',
        women: {
          rel: 'Not established',
          unsel: 'Not established',
          odds: 'Truncating 21.5 (etiological fraction 0.95); nontruncating 2.15, not significant (ARVC cases vs reference samples)'
        },
        men: {
          rel: 'Not established',
          unsel: 'Not established',
          odds: 'Truncating 21.5 (etiological fraction 0.95); nontruncating 2.15, not significant (ARVC cases vs reference samples)'
        }
      },
      {
        id: 'arvc-pooled-rel',
        name: 'Definite ARVC, any ARVC gene (pooled)',
        women: { rel: '40%', unsel: '2%', odds: 'Not established' },
        men: { rel: '40%', unsel: '2%', odds: 'Not established' }
      },
      {
        id: 'va-pooled-rel',
        name: 'Sustained ventricular arrhythmia, any ARVC gene (pooled)',
        women: { rel: '11%', unsel: 'Not established', odds: 'Not established' },
        men: { rel: '11%', unsel: 'Not established', odds: 'Not established' }
      },
      {
        id: 'va-pooled',
        name: 'Ventricular arrhythmia diagnosis, any ARVC gene (pooled)',
        women: {
          rel: 'Not available',
          unsel: '1.7% (versus 0.3% in controls)',
          odds: '5.85, all ARVC genes, mostly PKP2 (PKP2 alone 11.90)'
        },
        men: {
          rel: 'Not available',
          unsel: '1.7% (versus 0.3% in controls)',
          odds: '5.85, all ARVC genes, mostly PKP2 (PKP2 alone 11.90)'
        }
      }
    ],
    note: 'Pooled rows are mostly PKP2 and DSP carriers and likely overstate single-copy DSC2 risk. All rows pool both sexes.'
  },
  riskDetails: {
    notes: [ 'An unestablished figure does not mean zero risk.' ],
    sections: [
      {
        title: 'Arrhythmogenic cardiomyopathy, DSC2 single copy',
        rows: [
          {
            label: 'Relatives',
            text: 'Heterozygous relatives in recessive DSC2 families were unaffected: all heterozygous relatives of Italian p.Asp179Gly probands were asymptomatic; the one heterozygous proband, with a second-gene variant, had mild disease without LV involvement. ClinGen: inheritance more consistent with recessive disease in specific populations.'
          },
          {
            label: 'Unselected carriers',
            text: 'UK Biobank: none of 42 DSC2 carriers had a cardiomyopathy or heart failure diagnosis. Geisinger (24 DSC2 carriers): few diagnostic criteria were found in evaluated DSC2 carriers (reported as 2 of 4), all minor; no DSC2 cardiomyopathy. Hutterite p.Gln554*: carrier frequency 9.4% of 1,535 Schmiedeleut Hutterites; disease reported in homozygotes.'
          },
          {
            label: 'Case-control',
            text: 'Truncating DSC2 variants OR 21.5 (etiological fraction 0.95), significant excess in ARVC cases; nontruncating variants OR 2.15 (etiological fraction 0.53), not significant. Cases versus ExAC reference samples, largely western European ancestry (HRS 2019, from Walsh 2017).'
          }
        ],
        sources: [ 'dsc2Lorenzon', 'dsc2James2021', 'dsc2Bourfiss', 'dsc2Carruth', 'dsc2Gerull', 'dsc2Hrs' ]
      },
      {
        title: 'Definite ARVC, any ARVC gene (pooled)',
        rows: [
          {
            label: 'Relatives',
            text: '40% of carrier relatives versus 18% of noncarriers (562 family members, US and Dutch registry); genes mixed, DSC2 share not reported.'
          },
          {
            label: 'Unselected carriers',
            text: 'Geisinger: of 59 desmosomal carriers evaluated, 1 (2%) definite and 3 (5%) borderline, without counting the variant.'
          }
        ],
        sources: [ 'dsc2Groeneweg', 'dsc2Carruth' ]
      },
      {
        title: 'Sustained ventricular arrhythmia, any ARVC gene (pooled)',
        rows: [
          {
            label: 'Relatives',
            text: '11% of carrier relatives versus 1%; cardiac death 2% versus 0%; genes mixed, DSC2 share not reported.'
          },
          { label: 'Unselected carriers', text: 'Not established.' }
        ],
        sources: [ 'dsc2Groeneweg' ]
      },
      {
        title: 'Ventricular arrhythmia diagnosis, any ARVC gene (pooled)',
        rows: [
          {
            label: 'Women',
            text: 'Ventricular arrhythmia in 1.7% of UK Biobank ARVC-gene carriers without cardiomyopathy or heart failure versus 0.3% of genotype-negative controls (sexes pooled): OR 5.85 (95% CI 1.98–14.40). All ARVC genes, mostly PKP2 (53%); PKP2 alone OR 11.90 (95% CI 4.38–27.86). DSC2: 12% of carriers; no DSC2-specific estimate in the main report. Only 1.2% of carriers had a cardiomyopathy or heart failure diagnosis (2 DSP, 1 DES, 1 PKP2).'
          },
          {
            label: 'Men',
            text: 'Ventricular arrhythmia in 1.7% of UK Biobank ARVC-gene carriers without cardiomyopathy or heart failure versus 0.3% of genotype-negative controls (sexes pooled): OR 5.85 (95% CI 1.98–14.40). All ARVC genes, mostly PKP2 (53%); PKP2 alone OR 11.90 (95% CI 4.38–27.86). DSC2: 12% of carriers; no DSC2-specific estimate in the main report. Only 1.2% of carriers had a cardiomyopathy or heart failure diagnosis (2 DSP, 1 DES, 1 PKP2).'
          }
        ],
        sources: [ 'dsc2Bourfiss' ]
      }
    ]
  },
  plans: {
    women: {
      disposition: 'Review the variant; coordinate surveillance and exercise advice here; refer findings and ICDs.',
      summary: 'Keep surveillance until a specialist stops or intensifies it.',
      steps: [
        {
          title: 'Confirm the variant; order baseline',
          decision: 'Some variants are recessive founders whose single-copy carriers were unaffected.',
          actions: [
            [
              'At result',
              'Ask clinical genetics whether the variant was classified for dominant ARVC or is a recessive founder such as p.Gln554* (Hutterite) or p.Asp179Gly (Italian), and whether a second DSC2 or desmosomal variant was found. Truncating variants are strongly enriched in ARVC cases; missense variants as a class are not, and several missense or founder variants act recessively. Complete the baseline regardless.',
              [ 'dsc2Gerull', 'dsc2Lorenzon', 'dsc2James2021', 'dsc2ClinGen', 'dsc2Hrs' ]
            ],
            [
              'At result',
              '3-generation family history (HRS class 1): sudden death, cardiomyopathy, ICDs, consanguinity. Ask about palpitations, presyncope, syncope.',
              [ 'dsc2Hrs', 'dsc2Lorenzon' ]
            ],
            [
              'At result',
              '12-lead ECG, 24-hour Holter with PVC count, and imaging (HRS class 1), preferably contrast cardiac MRI (ESC class 2a).',
              [ 'dsc2Hrs', 'dsc2GuidelineReview', 'dsc2EscCommentary' ]
            ],
            [
              'Found by panel screening, no family history',
              'Do not count the variant as a major diagnostic criterion.',
              [ 'dsc2Carruth' ]
            ]
          ]
        },
        {
          title: 'Give exercise advice',
          decision: 'Exercise dose is the one modifiable risk factor.',
          actions: [
            [
              'Genotype-positive, phenotype-negative',
              'Counsel that competitive or frequent high-intensity endurance exercise is associated with a higher likelihood of ARVC and ventricular arrhythmias (HRS class 1). Avoiding it may be considered (ESC class 2b); restricting competitive sport is class 2a (2015 task force).',
              [ 'dsc2Hrs', 'dsc2GuidelineReview', 'dsc2Itf2015' ]
            ],
            [
              'How much is reasonable',
              'Encourage regular low-to-moderate activity. Relatives exercising below 650 MET-hours per year: 1 met criteria or had sustained arrhythmia, against 50% above it (adjusted OR 0.03, 95% CI 0.003–0.26; 101 carriers, 81% PKP2). Endurance athletes met criteria in 82% versus 35% (87 carriers).',
              [ 'dsc2Wang2020', 'dsc2James2013', 'dsc2GuidelineReview' ]
            ],
            [
              'Found by screening, not through a relative',
              'Lower penetrance; restriction benefit unstudied. Make it a shared decision.',
              [ 'dsc2Hrs' ]
            ],
            [
              'Definite ARVC',
              'No competitive or frequent high-intensity endurance exercise (HRS class 3: harm). ESC 2023 advises against moderate- and high-intensity exercise, including competitive sport (class 3).',
              [ 'dsc2Hrs', 'dsc2GuidelineReview' ]
            ]
          ]
        },
        {
          title: 'Keep surveillance on schedule',
          decision: 'Electrical changes usually precede structural ones.',
          actions: [
            [
              'Phenotype-negative carriers',
              'ECG, ambulatory ECG, and imaging every 1–3 years (HRS class 1; from age 10–12 years in relatives). 2015 task force: every 2–3 years, mostly through young adulthood. ESC: long-term follow-up (class 1).',
              [ 'dsc2Hrs', 'dsc2Itf2015', 'dsc2GuidelineReview' ]
            ],
            [
              'Normal baseline, recessive-acting variant, no family history',
              'Agree the interval with clinical genetics; no guideline releases them. Use the default range until then.',
              [ 'dsc2Lorenzon', 'dsc2Hrs' ]
            ],
            [
              'Imaging choice',
              'Periodic contrast cardiac MRI where available (ESC class 2a); echocardiography between.',
              [ 'dsc2GuidelineReview', 'dsc2EscCommentary', 'dsc2Hrs' ]
            ],
            [
              'Each visit',
              'Compare tracings; ask about palpitations, presyncope, syncope. Refer early for new T-wave inversion, more than 500 PVCs per 24 hours, or nonsustained VT.',
              [ 'dsc2GuidelineReview', 'dsc2TeRiele', 'dsc2Hrs' ]
            ]
          ]
        },
        {
          title: 'Refer diagnosis and ICD decisions',
          decision: 'Carry the specialist plan forward here.',
          actions: [
            [
              'Cardiogenetics, at baseline',
              'Genetic counseling, classification review, and baseline study review in a multidisciplinary cardiac genetics service.',
              [ 'dsc2Hrs' ]
            ],
            [
              'Definite ARVC, by electrophysiology',
              '5-year arrhythmia risk with the ARVC risk calculator (ESC class 2a); not validated for DSC2 and excludes LVEF.',
              [ 'dsc2RiskCalc', 'dsc2RiskGenotype', 'dsc2GuidelineReview' ]
            ],
            [
              'ICD decision, by electrophysiology',
              'Recommended after cardiac arrest or poorly tolerated sustained VT (class 1); reasonable after arrhythmic syncope or tolerated sustained VT (class 2a). HRS primary prevention counts major risk factors (NSVT, inducible VT, LVEF 49% or lower) and minor ones (more than 1,000 PVCs per 24 hours, RV dysfunction, proband status, 2 or more desmosomal variants; male sex, the fifth, does not apply): ICD reasonable with 3 major, 2 major plus 2 minor, or 1 major plus 4 minor (class 2a); may be reasonable with 2 major, 1 major plus 2 minor, or 4 minor (class 2b). ICD recommended with LVEF 35% or lower and NYHA class II–III (class 1), reasonable with NYHA class I (class 2a). ESC: arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, inducible sustained VT (class 2a).',
              [ 'dsc2Hrs', 'dsc2GuidelineReview' ]
            ],
            [
              'Healthy carrier, no phenotype',
              'No prophylactic ICD, beta-blocker, or antiarrhythmic on genotype alone (class 3).',
              [ 'dsc2Itf2015', 'dsc2Hrs' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope, presyncope, or sustained palpitations, especially with exertion',
              'Urgent cardiology or electrophysiology review with ECG and ambulatory monitoring.',
              [ 'dsc2Hrs' ]
            ],
            [
              'New criterion on ECG, Holter, or imaging',
              'Inherited cardiac disease clinic to reassess diagnosis and arrhythmic risk.',
              [ 'dsc2Hrs', 'dsc2TeRiele' ]
            ],
            [
              'Falling LVEF or heart failure symptoms',
              'Standard heart failure therapy; for symptomatic RV dysfunction, ACE inhibitors or ARBs, beta-blockers, aldosterone antagonists, and diuretics are reasonable (class 2a).',
              [ 'dsc2Hrs' ]
            ],
            [
              'Planning pregnancy with ARVC or reduced LVEF',
              'Cardiology pre-pregnancy counseling, with the Pregnancy Heart Team for moderate or higher risk (modified WHO 2.0 class II–III and above). LVEF 30–45% is class III; LVEF below 30% or NYHA class III–IV is class IV, very high risk, decided with the Pregnancy Heart Team (ESC 2025).',
              [ 'dsc2EscPregnancy' ]
            ],
            [
              'Planning pregnancy on heart failure drugs',
              'Stop ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors before conception (contraindicated, ESC 2025); ivabradine is also not recommended. Continue a beta-blocker (not atenolol) with fetal growth monitoring.',
              [ 'dsc2EscPregnancy', 'dsc2EscPregnancyReview' ]
            ],
            [
              'Clinical genetics',
              'Cascade testing of first-degree relatives; each child has a 50% chance of inheriting it. Carriers start evaluation at age 10–12 years; noncarriers with a normal evaluation can be released (class 2b). For a recessive-acting variant, offer the partner carrier testing before pregnancy.',
              [ 'dsc2Hrs', 'dsc2Esc2023' ]
            ]
          ]
        }
      ]
    },
    men: {
      disposition: 'Review the variant; coordinate surveillance and exercise advice here; refer findings and ICDs.',
      summary: 'Keep surveillance until a specialist stops or intensifies it.',
      steps: [
        {
          title: 'Confirm the variant; order baseline',
          decision: 'Some variants are recessive founders whose single-copy carriers were unaffected.',
          actions: [
            [
              'At result',
              'Ask clinical genetics whether the variant was classified for dominant ARVC or is a recessive founder such as p.Gln554* (Hutterite) or p.Asp179Gly (Italian), and whether a second DSC2 or desmosomal variant was found. Truncating variants are strongly enriched in ARVC cases; missense variants as a class are not, and several missense or founder variants act recessively. Complete the baseline regardless.',
              [ 'dsc2Gerull', 'dsc2Lorenzon', 'dsc2James2021', 'dsc2ClinGen', 'dsc2Hrs' ]
            ],
            [
              'At result',
              '3-generation family history (HRS class 1): sudden death, cardiomyopathy, ICDs, consanguinity. Ask about palpitations, presyncope, syncope.',
              [ 'dsc2Hrs', 'dsc2Lorenzon' ]
            ],
            [
              'At result',
              '12-lead ECG, 24-hour Holter with PVC count, and imaging (HRS class 1), preferably contrast cardiac MRI (ESC class 2a).',
              [ 'dsc2Hrs', 'dsc2GuidelineReview', 'dsc2EscCommentary' ]
            ],
            [
              'Found by panel screening, no family history',
              'Do not count the variant as a major diagnostic criterion.',
              [ 'dsc2Carruth' ]
            ]
          ]
        },
        {
          title: 'Give exercise advice',
          decision: 'Exercise dose is the one modifiable risk factor.',
          actions: [
            [
              'Genotype-positive, phenotype-negative',
              'Counsel that competitive or frequent high-intensity endurance exercise is associated with a higher likelihood of ARVC and ventricular arrhythmias (HRS class 1). Avoiding it may be considered (ESC class 2b); restricting competitive sport is class 2a (2015 task force).',
              [ 'dsc2Hrs', 'dsc2GuidelineReview', 'dsc2Itf2015' ]
            ],
            [
              'How much is reasonable',
              'Encourage regular low-to-moderate activity. Relatives exercising below 650 MET-hours per year: 1 met criteria or had sustained arrhythmia, against 50% above it (adjusted OR 0.03, 95% CI 0.003–0.26; 101 carriers, 81% PKP2). Endurance athletes met criteria in 82% versus 35% (87 carriers).',
              [ 'dsc2Wang2020', 'dsc2James2013', 'dsc2GuidelineReview' ]
            ],
            [
              'Found by screening, not through a relative',
              'Lower penetrance; restriction benefit unstudied. Make it a shared decision.',
              [ 'dsc2Hrs' ]
            ],
            [
              'Definite ARVC',
              'No competitive or frequent high-intensity endurance exercise (HRS class 3: harm). ESC 2023 advises against moderate- and high-intensity exercise, including competitive sport (class 3).',
              [ 'dsc2Hrs', 'dsc2GuidelineReview' ]
            ]
          ]
        },
        {
          title: 'Keep surveillance on schedule',
          decision: 'Electrical changes usually precede structural ones.',
          actions: [
            [
              'Phenotype-negative carriers',
              'ECG, ambulatory ECG, and imaging every 1–3 years (HRS class 1; from age 10–12 years in relatives). 2015 task force: every 2–3 years, mostly through young adulthood. ESC: long-term follow-up (class 1).',
              [ 'dsc2Hrs', 'dsc2Itf2015', 'dsc2GuidelineReview' ]
            ],
            [
              'Normal baseline, recessive-acting variant, no family history',
              'Agree the interval with clinical genetics; no guideline releases them. Use the default range until then.',
              [ 'dsc2Lorenzon', 'dsc2Hrs' ]
            ],
            [
              'Imaging choice',
              'Periodic contrast cardiac MRI where available (ESC class 2a); echocardiography between.',
              [ 'dsc2GuidelineReview', 'dsc2EscCommentary', 'dsc2Hrs' ]
            ],
            [
              'Each visit',
              'Compare tracings; ask about palpitations, presyncope, syncope. Refer early for new T-wave inversion, more than 500 PVCs per 24 hours, or nonsustained VT.',
              [ 'dsc2GuidelineReview', 'dsc2TeRiele', 'dsc2Hrs' ]
            ]
          ]
        },
        {
          title: 'Refer diagnosis and ICD decisions',
          decision: 'Carry the specialist plan forward here.',
          actions: [
            [
              'Cardiogenetics, at baseline',
              'Genetic counseling, classification review, and baseline study review in a multidisciplinary cardiac genetics service.',
              [ 'dsc2Hrs' ]
            ],
            [
              'Definite ARVC, by electrophysiology',
              '5-year arrhythmia risk with the ARVC risk calculator (ESC class 2a); not validated for DSC2 and excludes LVEF.',
              [ 'dsc2RiskCalc', 'dsc2RiskGenotype', 'dsc2GuidelineReview' ]
            ],
            [
              'ICD decision, by electrophysiology',
              'Recommended after cardiac arrest or poorly tolerated sustained VT (class 1); reasonable after arrhythmic syncope or tolerated sustained VT (class 2a). HRS primary prevention counts major risk factors (NSVT, inducible VT, LVEF 49% or lower) and minor ones (male sex, which counts for every man, more than 1,000 PVCs per 24 hours, RV dysfunction, proband status, 2 or more desmosomal variants): ICD reasonable with 3 major, 2 major plus 2 minor, or 1 major plus 4 minor (class 2a); may be reasonable with 2 major, 1 major plus 2 minor, or 4 minor (class 2b). ICD recommended with LVEF 35% or lower and NYHA class II–III (class 1), reasonable with NYHA class I (class 2a). ESC: arrhythmic syncope, NSVT, RVEF below 40%, LVEF below 45%, inducible sustained VT (class 2a).',
              [ 'dsc2Hrs', 'dsc2GuidelineReview' ]
            ],
            [
              'Healthy carrier, no phenotype',
              'No prophylactic ICD, beta-blocker, or antiarrhythmic on genotype alone (class 3).',
              [ 'dsc2Itf2015', 'dsc2Hrs' ]
            ]
          ]
        },
        {
          title: 'Act on symptoms; test relatives',
          decision: 'Refer when the trigger occurs.',
          actions: [
            [
              'Syncope, presyncope, or sustained palpitations, especially with exertion',
              'Urgent cardiology or electrophysiology review with ECG and ambulatory monitoring.',
              [ 'dsc2Hrs' ]
            ],
            [
              'New criterion on ECG, Holter, or imaging',
              'Inherited cardiac disease clinic to reassess diagnosis and arrhythmic risk.',
              [ 'dsc2Hrs', 'dsc2TeRiele' ]
            ],
            [
              'Falling LVEF or heart failure symptoms',
              'Standard heart failure therapy; for symptomatic RV dysfunction, ACE inhibitors or ARBs, beta-blockers, aldosterone antagonists, and diuretics are reasonable (class 2a).',
              [ 'dsc2Hrs' ]
            ],
            [
              'Clinical genetics',
              'Cascade testing of first-degree relatives; each child has a 50% chance of inheriting it. Carriers start evaluation at age 10–12 years; noncarriers with a normal evaluation can be released (class 2b). For a recessive-acting variant, offer the partner carrier testing before pregnancy.',
              [ 'dsc2Hrs', 'dsc2Esc2023' ]
            ]
          ]
        }
      ]
    }
  },
  noSchedule: null,
  otherGuidance: {
    title: 'Other DSC2-related care',
    items: [
      {
        name: 'Pregnancy and reproduction',
        text: 'If both partners carry a pathogenic DSC2 variant, each child has a 25% chance of inheriting two copies, which for the reported variants caused early, often severe biventricular disease; refer to clinical genetics before conception. With established ARVC, pregnancy was generally tolerated; events tracked lower LVEF. Plan pregnancy with cardiology (ESC 2025 pregnancy guideline).',
        sources: [ 'dsc2Gerull', 'dsc2Lorenzon', 'dsc2Pregnancy', 'dsc2EscPregnancy' ],
        populations: [ 'women' ]
      },
      {
        name: 'Reproduction',
        text: 'If both partners carry a pathogenic DSC2 variant, each child has a 25% chance of inheriting two copies, which for the reported variants caused early, often severe biventricular disease; refer to clinical genetics before conception.',
        sources: [ 'dsc2Gerull', 'dsc2Lorenzon' ],
        populations: [ 'men' ]
      }
    ]
  },
  closingNote: 'After an ARVC diagnosis or ICD, follow electrophysiology; ESC suggests ECG and echocardiography every 1–2 years, yearly ambulatory monitoring, and CMR every 2–5 years.',
  details: [
    {
      title: 'Severity',
      text: 'No DSC2-specific single-copy outcome. In a mostly DSG2, proband-heavy cohort (17 of 271 DSC2), single-variant carriers met ARVC criteria in 64.8% versus 96.2% with multiple variants; multiple-variant carriers had more end-stage heart failure and malignant arrhythmias.',
      sources: [ 'dsc2Gerull', 'dsc2Lorenzon', 'dsc2Chen' ]
    },
    {
      title: 'Association evidence',
      text: 'ClinGen: Definitive for autosomal dominant ARVC (2018), with recessive-pattern pedigrees in specific populations; no recessive curation. ARVC actionability moderate.',
      sources: [ 'dsc2ClinGen', 'dsc2James2021', 'dsc2ClinGenAction' ]
    },
    {
      title: 'Treatment if disease develops',
      text: 'Beta-blockers are reasonable in ACM without an ICD (class 2a); antiarrhythmics, ablation, and ICDs are specialist decisions.',
      sources: [ 'dsc2Hrs' ]
    }
  ],
  otherGenotype: {
    title: 'If both copies are affected',
    text: 'Confirm two variants: homozygous, or two different variants shown on opposite copies (in trans) by parental testing or laboratory phasing. If they are on the same copy, use the single-copy guidance above. Early-onset, often severe disease with prominent LV involvement: homozygous p.Gln554* with mainly left-sided aneurysms and sudden death (Hutterite); homozygous p.Asp179Gly with severe biventricular disease (4 Italian probands); a homozygous frameshift with mild keratoderma and woolly hair. One homozygous deletion arose by uniparental isodisomy, so a parent need not carry it. The plan above does not describe biallelic carriers: refer to an inherited cardiac disease center; test siblings and both parental lines.',
    sources: [ 'dsc2Gerull', 'dsc2Lorenzon', 'dsc2Simpson', 'dsc2Brodehl' ]
  },
  notes: [
    'Surveillance, exercise, and ICD guidance follow the 2019 HRS expert consensus on arrhythmogenic cardiomyopathy, read in its accepted-manuscript copy with class and level recorded. The 2023 ESC cardiomyopathy guideline was opened, but its recommendation tables did not render as text; classes attributed to it come from a 2025 systematic review of ACM guidelines and a Spanish Society of Cardiology commentary.',
    'The 2022 ESC ventricular arrhythmia guideline could not be read past its device-therapy chapter, and GeneReviews (Arrhythmogenic Right Ventricular Cardiomyopathy Overview, revised May 11, 2023) sat behind a bot check that was not bypassed; neither is cited for any point. DSC2 family reports were read as abstracts.',
    'No DSC2-specific penetrance estimate exists; the pooled figures come mostly from PKP2 and DSP carriers and likely overstate single-copy DSC2 risk. The plan applies the general desmosomal approach because guidelines do not distinguish genes, not because DSC2 single-copy risk is shown to match PKP2.',
    'This reference covers the 163 genes on Invitae test 16001. Clinical review is pending. Assignment of tasks to our physician is a proposed workflow, not an adopted referral policy. Sources checked October 2026.'
  ],
  noteSources: [ 'dsc2Hrs', 'dsc2Esc2023', 'dsc2GuidelineReview', 'dsc2EscCommentary', 'dsc2James2021', 'dsc2Groeneweg' ],
  sources: {
    dsc2Hrs: {
      title: '2019 HRS expert consensus statement on evaluation, risk stratification, and management of arrhythmogenic cardiomyopathy',
      label: 'HRS 2019 · ACM consensus',
      url: 'https://doi.org/10.1016/j.hrthm.2019.05.007',
      type: 'Expert consensus statement',
      note: 'Accepted-manuscript copy read with class and level recorded. Relatives evaluated every 1–3 years from age 10–12 years (1, B-NR) with ECG, ambulatory ECG, and imaging (1, B-NR); exercise testing as an adjunct (2b, C-LD); variant-negative relatives released (2b, C-EO); counsel genotype-positive, phenotype-negative carriers on endurance exercise (1, B-NR); no competitive or frequent high-intensity endurance exercise in ARVC (3: Harm, B-NR); ICD indications and major and minor risk factors; beta-blockers reasonable in ACM without an ICD (2a, C-EO) but not supported in carriers; heart failure therapy; 3-generation family history (1, C-EO).'
    },
    dsc2Esc2023: {
      title: '2023 ESC guidelines for the management of cardiomyopathies',
      label: 'ESC 2023 · Cardiomyopathy guideline',
      url: 'https://academic.oup.com/eurheartj/article/44/37/3503/7246608',
      type: 'European professional guideline',
      note: 'Opened at the publisher; the recommendation tables did not render as text, so classes come from the two secondary sources below. The narrative supports cascade testing at any age, discharge of variant-negative relatives, and long-term surveillance of carriers.'
    },
    dsc2GuidelineReview: {
      title: 'Arrhythmogenic cardiomyopathy diagnosis and management: a systematic review of clinical practice guidelines and recommendations with insights for future research',
      label: 'Systematic guideline review · Eur Heart J QCCO 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12587283/',
      type: 'Systematic review of guidelines',
      note: 'Full text read. Tabulates ESC 2023 with class and level: avoid high-intensity exercise in genotype-positive, phenotype-negative ARVC family members (2b, C); no moderate- or high-intensity exercise in ARVC (3, B); low-to-moderate exercise for all able individuals (1, C); CMR in genotype-positive, phenotype-negative relatives (2a, C); ARVC risk calculator (2a, B); ICD high-risk features (2a, C); ICD at LVEF above 35% with a high-risk genotype (2a, C with added risk factors; 2b, C without), DSP 3–5% annual sudden death rate; ECG and echocardiography every 1–2 years, yearly ambulatory ECG, CMR every 2–5 years in established disease.'
    },
    dsc2EscCommentary: {
      title: 'Comments on the 2023 ESC guidelines for the management of cardiomyopathies',
      label: 'Rev Esp Cardiol · 2023 commentary',
      url: 'https://www.revespcardiol.org/en-comments-on-the-2023-esc-guidelines-for-articulo-S1885585723003341',
      type: 'Guideline commentary',
      note: 'Secondary summary of ESC 2023: sports avoidance retained in ARVC, including healthy carriers; CMR for genotype-positive, phenotype-negative relatives (2a, B); ARVC risk calculator (2a, B), better in PKP2 carriers; DSP and TMEM43 added to high-risk genotypes for ICD at LVEF above 35% (2a, B); flecainide as an alternative to amiodarone (2a, C).'
    },
    dsc2Itf2015: {
      title: 'Treatment of arrhythmogenic right ventricular cardiomyopathy/dysplasia: an international task force consensus statement',
      label: 'Corrado et al. · Eur Heart J 2015',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4670964/',
      type: 'International consensus statement',
      note: 'Healthy gene carriers reassessed every 2–3 years, mostly in adolescence and young adulthood; restriction from competitive sport may be considered in healthy carriers (2a); no prophylactic antiarrhythmic drug, beta-blocker, or ICD in healthy carriers (3); healthy carriers estimated below 1% per year for malignant events.'
    },
    dsc2RiskCalc: {
      title: 'A new prediction model for ventricular arrhythmias in arrhythmogenic right ventricular cardiomyopathy',
      label: 'Cadrin-Tourigny et al. · Eur Heart J 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6568197/',
      type: 'Risk prediction model (arvcrisk.com)',
      note: 'Abstract read. 528 patients with definite ARVC and no prior sustained arrhythmia; 27.7% had sustained arrhythmia over 4.83 years; predictors age, sex, syncope in the prior 6 months, NSVT, 24-hour PVC count, leads with T-wave inversion, and RVEF; optimism-corrected C-index 0.77.'
    },
    dsc2RiskGenotype: {
      title: 'Importance of genotype for risk stratification in arrhythmogenic right ventricular cardiomyopathy using the 2019 ARVC risk calculator',
      label: 'Protonotarios et al. · Eur Heart J 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9392652/',
      type: 'External validation cohort',
      note: 'Abstract read. 554 patients with definite ARVC; annual sustained arrhythmia rate 2.6%; the calculator overestimated risk; discrimination and calibration were best in PKP2 (n=118); RV measures predicted events in PKP2 but not DSP, and LV function the reverse.'
    },
    dsc2Bourfiss: {
      title: 'Prevalence and disease expression of pathogenic and likely pathogenic variants associated with inherited cardiomyopathies in the general population',
      label: 'Bourfiss et al. · Circ Genom Precis Med 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9770140/',
      type: 'Genotype-first biobank study (UK Biobank)',
      note: 'Full text read. 347 ARVC-gene carriers among 200,643 participants (1 in 578; 53% PKP2, 14% DSP, 12% DSC2, 9% DSG2); ventricular arrhythmia 1.7% versus 0.3%, OR 5.85 (95% CI 1.98–14.40) in undiagnosed carriers versus controls; PKP2 alone OR 11.90 (4.38–27.86); gene-stratified results only in supplementary Figure S3; cardiomyopathy or heart failure diagnosis 1.2% (2 DSP, 1 DES, 1 PKP2; no DSC2), not different from controls.'
    },
    dsc2Groeneweg: {
      title: 'Clinical presentation, long-term follow-up, and outcomes of 1001 arrhythmogenic right ventricular dysplasia/cardiomyopathy patients and family members',
      label: 'Groeneweg et al. · Circ Cardiovasc Genet 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25820315/',
      type: 'Transatlantic registry',
      note: 'Abstract read. 562 family members: those with a pathogenic variant met criteria in 40% versus 18%, had sustained arrhythmia in 11% versus 1%, and cardiac death in 2% versus 0%. Probands without an ICD had sudden death in 16% versus 0.6% with one; cardiac mortality 6%, transplantation 4%.'
    },
    dsc2James2013: {
      title: 'Exercise increases age-related penetrance and arrhythmic risk in arrhythmogenic right ventricular dysplasia/cardiomyopathy-associated desmosomal mutation carriers',
      label: 'James et al. · J Am Coll Cardiol 2013',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3809992/',
      type: 'Retrospective carrier cohort',
      note: 'Abstract read. 87 desmosomal carriers: endurance athletes met criteria more often (82% versus 35%); ORs 6.64, 16.7, and 25.3 for the second to top exercise quartiles; all 13 first VT/VF events in follow-up occurred in endurance athletes; reducing exercise lowered risk.'
    },
    dsc2Wang2020: {
      title: 'Exercise restriction is protective for genotype-positive family members of arrhythmogenic right ventricular cardiomyopathy patients',
      label: 'Wang et al. · Europace 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32572458/',
      type: 'Retrospective family cohort',
      note: 'Abstract read. 101 family members with a desmosomal variant (81% PKP2): 44% met criteria and 16% had sustained arrhythmia; exercising below 650 MET-hours per year, the AHA minimum, adjusted OR 0.03 (95% CI 0.003–0.26) for diagnosis or arrhythmia; effect stronger in women.'
    },
    dsc2Carruth: {
      title: 'Clinical findings and diagnostic yield of arrhythmogenic cardiomyopathy through genomic screening of pathogenic or likely pathogenic desmosome gene variants',
      label: 'Carruth et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8284375/',
      type: 'Genotype-first health-system screening (Geisinger MyCode)',
      note: '92 carriers among 64,548 participants (35 DSP, 24 PKP2, 24 DSC2, 9 DSG2; median age 56 years); 59 evaluated; excluding the variant, 1 (2%) definite and 3 (5%) borderline ARVC; 6 left-dominant ACM (5 DSP, 1 DSG2); 2 primary-prevention ICDs, both DSP. The variant should not count as a major criterion in screening.'
    },
    dsc2ClinGen: {
      title: 'DSC2 gene curation summary',
      label: 'ClinGen · DSC2',
      url: 'https://search.clinicalgenome.org/kb/genes/HGNC:3036',
      type: 'Curated gene resource',
      note: 'Gene-disease validity download read October 2026: definitive for autosomal dominant familial isolated arrhythmogenic right ventricular dysplasia (2018). No recessive curation is listed.'
    },
    dsc2ClinGenAction: {
      title: 'Arrhythmogenic right ventricular cardiomyopathy: adult actionability summary report AC039',
      label: 'ClinGen Actionability · AC039',
      url: 'https://actionability.clinicalgenome.org/ac/Adult/ui/stg2SummaryRpt?doc=AC039',
      type: 'Curated actionability report',
      note: 'Moderate actionability for PKP2, DSP, DSG2, DSC2, JUP, and TMEM43 for sudden cardiac death. Summarizes older guidance and family data, including 31% penetrance in PKP2 relatives excluding probands.'
    },
    dsc2James2021: {
      title: 'International evidence based reappraisal of genes associated with arrhythmogenic right ventricular cardiomyopathy using the Clinical Genome Resource framework',
      label: 'James et al. · Circ Genom Precis Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8205996/',
      type: 'ClinGen expert panel curation',
      note: 'Full text read. Six genes definitive for ARVC (PKP2, DSP, DSG2, DSC2, JUP, TMEM43); heterozygous DSP carriers can show subtle skin and hair findings; pedigrees with multiple DSC2 and DSG2 variants and recessive-pattern inheritance in specific populations.'
    },
    dsc2TeRiele: {
      title: 'Yield of serial evaluation in at-risk family members of patients with ARVD/C',
      label: 'te Riele et al. · J Am Coll Cardiol 2014',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4380221/',
      type: 'Family cohort',
      note: 'Abstract read. 117 at-risk relatives (72% carriers, 92% of them PKP2): 37% met 2010 criteria at first evaluation; 30% of reassessed relatives progressed over 4.1 years, almost always electrically first.'
    },
    dsc2Pregnancy: {
      title: 'Effect of pregnancy in arrhythmogenic right ventricular cardiomyopathy',
      label: 'Wu et al. · Am J Cardiol 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31836129/',
      type: 'Retrospective single-country cohort',
      note: 'Abstract read. 224 pregnancies in 120 women with ARVC: 12 cardiac events, including 1 sustained VT and 1 heart failure admission; pregnancy did not affect long-term survival; lower LVEF predicted events. Not genotype-specific.'
    },
    dsc2Gerull: {
      title: 'Homozygous founder mutation in desmocollin-2 (DSC2) causes arrhythmogenic cardiomyopathy in the Hutterite population',
      label: 'Gerull et al. · Circ Cardiovasc Genet 2013',
      url: 'https://pubmed.ncbi.nlm.nih.gov/23863954/',
      type: 'Founder population study',
      note: 'Abstract read. Homozygous p.Gln554* in affected members of two Alberta Hutterite families with early-onset biventricular cardiomyopathy, mainly left-sided aneurysms, and sudden death; carrier frequency 9.4% among 1,535 Schmiedeleut Hutterites.'
    },
    dsc2Lorenzon: {
      title: 'Homozygous desmocollin-2 mutations and arrhythmogenic cardiomyopathy',
      label: 'Lorenzon et al. · Am J Cardiol 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26310507/',
      type: 'Founder variant cohort',
      note: 'Abstract read. p.Asp179Gly in 5 of 94 Italian ACM probands, 4 homozygous with severe biventricular disease and no skin or hair changes; heterozygous family members asymptomatic; the heterozygous proband, with a second-gene variant, had mild disease.'
    },
    dsc2Simpson: {
      title: 'Homozygous mutation of desmocollin-2 in arrhythmogenic right ventricular cardiomyopathy with mild palmoplantar keratoderma and woolly hair',
      label: 'Simpson et al. · Cardiology 2009',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18957847/',
      type: 'Family report',
      note: 'Abstract read. Two siblings in a consanguineous family with ARVC and LV involvement, mild palmoplantar keratoderma, and woolly hair; homozygous DSC2 frameshift.'
    },
    dsc2Brodehl: {
      title: 'A homozygous DSC2 deletion associated with arrhythmogenic cardiomyopathy is caused by uniparental isodisomy',
      label: 'Brodehl et al. · J Mol Cell Cardiol 2020',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32201174/',
      type: 'Case and functional study',
      note: 'Abstract read. Homozygous 4-bp DSC2 deletion from segmental uniparental isodisomy of chromosome 18 in a patient whose myocardium was explanted.'
    },
    dsc2EscPregnancy: {
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      label: 'ESC 2025 · Pregnancy guideline',
      url: 'https://doi.org/10.1093/eurheartj/ehaf193',
      type: 'European professional guideline',
      note: 'Eur Heart J 2025; supersedes ESC 2018. Supports pre-pregnancy counseling for women with heart disease who are considering pregnancy, Pregnancy Heart Team involvement for modified WHO 2.0 class II–III and above, class III for LVEF 30–45% and class IV (very high risk, shared decision with the Pregnancy Heart Team) for LVEF below 30% or NYHA III–IV, ACE inhibitors, ARBs, sacubitril/valsartan, MRAs and SGLT2 inhibitors contraindicated and changed before pregnancy (section 6.1.1), beta-blockers continued with fetal growth monitoring, and atenolol not recommended (section 5.2.9). Does not name ivabradine.'
    },
    dsc2EscPregnancyReview: {
      title: 'ESC guidelines 2025 on cardiovascular disease and pregnancy: considerations and future perspectives',
      label: 'Arbustini et al. · Eur Heart J Suppl 2026',
      url: 'https://europepmc.org/article/PMC/PMC13147266',
      type: 'Guideline commentary',
      note: 'Open-access commentary on ESC 2025: lists ivabradine with ACE inhibitors, ARBs, ARNIs, MRAs and SGLT2 inhibitors as not recommended in pregnancy (III C). Cited for ivabradine, which the guideline text does not name.'
    },
    dsc2Chen: {
      title: 'Natural history and clinical outcomes of patients with DSG2/DSC2 variant-related arrhythmogenic right ventricular cardiomyopathy',
      label: 'Chen et al. · Circulation 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/40123482/',
      type: 'Multinational cohort',
      note: 'Abstract read. 271 carriers (165 probands), 254 with DSG2 variants and 17 DSC2; single-variant carriers diagnosed with ARVC in 64.8% versus 96.2% of multiple-variant carriers (median 42 versus 33 years); LV dysfunction 22.1% versus 44.4%; multiple-variant carriers had more end-stage heart failure and malignant arrhythmias. No DSC2-specific results in the abstract.'
    }
  }
};
