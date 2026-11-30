// GENERATED FILE. Do not edit by hand.
// Source: data/qa/risk_arr_v1_classifier_run.v1.json sha256:9ad270cf3dba9da32bc08ad67f8e71b61278bbdaed164619ee90ae179c9cbbac
// Regenerate: python3 apps/physician/tools/generate_grade_action_evidence.py
// Classified facts only: components, population state, study quality, relationship, cell, gates.
// Effect values live in gradeActionLibrary.js; this file never carries a number to plot.
export const GRADE_ACTION_EVIDENCE = {
  "acarbose_t2dm_prevention": {
    "sourceKey": "metabolic:acarbose_t2dm_prevention",
    "assignedTargetId": "INCIDENT_T2DM",
    "normalizedComponents": [
      "T2DM_DIAGNOSIS"
    ],
    "populationState": {
      "DIABETES_STATE": "NO_DIABETES",
      "GLYCEMIC_PHENOTYPE": "IMPAIRED_GLUCOSE_TOLERANCE"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_atorvastatin_80mg_post_stroke": {
    "sourceKey": "neuro:act_atorvastatin_80mg_post_stroke",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "FATAL_STROKE",
      "NONFATAL_STROKE"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": "SECONDARY_PREVENTION"
    },
    "endpointRelationship": "SUBSET_COMPONENT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M7",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_bp_control_dementia": {
    "sourceKey": "neuro:act_bp_control_dementia",
    "assignedTargetId": "MCI_OR_PROBABLE_DEMENTIA_COMPOSITE",
    "normalizedComponents": [
      "MCI_DIAGNOSIS",
      "PROBABLE_DEMENTIA_DIAGNOSIS"
    ],
    "populationState": {
      "NEURO_BASELINE_STATE": null
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "UNCLASSIFIED",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_cataract_surgery_dementia": {
    "sourceKey": "neuro:act_cataract_surgery_dementia",
    "assignedTargetId": "DEMENTIA_INCIDENCE",
    "normalizedComponents": [
      "DEMENTIA_DIAGNOSIS"
    ],
    "populationState": {
      "NEURO_BASELINE_STATE": "COGNITIVELY_UNIMPAIRED"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "EXCLUDED",
    "matrixCellId": "HARD_STOP_EXCLUDED",
    "matrixConfidence": "NOT_ADMITTED",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "TRANSPORTABLE_WITH_NAMED_LIMITATION"
    }
  },
  "act_cea_symptomatic_severe_stenosis": {
    "sourceKey": "neuro:act_cea_symptomatic_severe_stenosis",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "STROKE_UNSPECIFIED_FATALITY",
      "ALL_CAUSE_DEATH"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": "SECONDARY_PREVENTION"
    },
    "endpointRelationship": "PARTIAL_OVERLAP",
    "studyQualityFinal": "HIGH",
    "matrixCellId": "M4",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "horizon": "EXACT"
    }
  },
  "act_chance_short_course_dapt": {
    "sourceKey": "neuro:act_chance_short_course_dapt",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "STROKE_UNSPECIFIED_FATALITY"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": "SECONDARY_PREVENTION"
    },
    "endpointRelationship": "SUBSET_COMPONENT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M7",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_cognitive_speed_training": {
    "sourceKey": "neuro:act_cognitive_speed_training",
    "assignedTargetId": "DEMENTIA_INCIDENCE",
    "normalizedComponents": [
      "DEMENTIA_DIAGNOSIS"
    ],
    "populationState": {
      "NEURO_BASELINE_STATE": [
        "COGNITIVELY_UNIMPAIRED",
        "MCI"
      ]
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_enalapril_folic_acid_first_stroke": {
    "sourceKey": "neuro:act_enalapril_folic_acid_first_stroke",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "STROKE_UNSPECIFIED_FATALITY"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": "PRIMARY_PREVENTION"
    },
    "endpointRelationship": "SUBSET_COMPONENT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M7",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_finerenone": {
    "sourceKey": "ckd:act_finerenone",
    "assignedTargetId": "KIDNEY_DISEASE_PROGRESSION_FIRST_EVENT",
    "normalizedComponents": [
      "KIDNEY_FAILURE",
      "SUSTAINED_EGFR_DECLINE:>=57%:>=4_WEEKS",
      "RENAL_DEATH"
    ],
    "populationState": "CKD_WITH_ALBUMINURIA; T2DM",
    "endpointRelationship": "SUPERSET_PROXY",
    "studyQualityFinal": "HIGH",
    "matrixCellId": "M2",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_glp1_ckd": {
    "sourceKey": "ckd:act_glp1_ckd",
    "assignedTargetId": "MIXED_KIDNEY_CV_DEATH_FIRST_EVENT",
    "normalizedComponents": [
      "KIDNEY_FAILURE",
      "CHRONIC_KIDNEY_REPLACEMENT_THERAPY",
      "KIDNEY_TRANSPLANT",
      "SUSTAINED_LOW_EGFR:<15_ML_MIN_1.73M2:PERSISTENCE_PER_PROTOCOL",
      "SUSTAINED_EGFR_DECLINE:>=50%:PERSISTENCE_PER_PROTOCOL",
      "DEATH_FROM_KIDNEY_FAILURE",
      "CV_DEATH"
    ],
    "populationState": "CKD_WITH_ALBUMINURIA; T2DM",
    "endpointRelationship": "SUPERSET_PROXY",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M6",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_hearing_intervention_cognitive_decline": {
    "sourceKey": "neuro:act_hearing_intervention_cognitive_decline",
    "assignedTargetId": "CONTINUOUS_COGNITIVE_CHANGE",
    "normalizedComponents": [
      "COGNITIVE_INSTRUMENT_CHANGE"
    ],
    "populationState": {
      "NEURO_BASELINE_STATE": [
        "COGNITIVELY_UNIMPAIRED",
        "MCI"
      ]
    },
    "endpointRelationship": "SOURCE_NATIVE_NON_ARR",
    "studyQualityFinal": "EXCLUDED",
    "matrixCellId": "HARD_STOP_EXCLUDED",
    "matrixConfidence": "NOT_ADMITTED",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_marine_omega3_cognitive_decline": {
    "sourceKey": "neuro:act_marine_omega3_cognitive_decline",
    "assignedTargetId": "CONTINUOUS_COGNITIVE_CHANGE",
    "normalizedComponents": [
      "COGNITIVE_INSTRUMENT_CHANGE"
    ],
    "populationState": {
      "NEURO_BASELINE_STATE": [
        "COGNITIVELY_UNIMPAIRED",
        "MCI",
        "DEMENTIA"
      ]
    },
    "endpointRelationship": "SOURCE_NATIVE_NON_ARR",
    "studyQualityFinal": "LOW",
    "matrixCellId": "SOURCE_NATIVE_EXIT",
    "matrixConfidence": "NOT_APPLICABLE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_mind_diet_cognitive_decline": {
    "sourceKey": "neuro:act_mind_diet_cognitive_decline",
    "assignedTargetId": "CONTINUOUS_COGNITIVE_CHANGE",
    "normalizedComponents": [
      "COGNITIVE_INSTRUMENT_CHANGE"
    ],
    "populationState": {
      "NEURO_BASELINE_STATE": "COGNITIVELY_UNIMPAIRED"
    },
    "endpointRelationship": "SOURCE_NATIVE_NON_ARR",
    "studyQualityFinal": "EXCLUDED",
    "matrixCellId": "HARD_STOP_EXCLUDED",
    "matrixConfidence": "NOT_ADMITTED",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_multidomain_finger": {
    "sourceKey": "neuro:act_multidomain_finger",
    "assignedTargetId": "CONTINUOUS_COGNITIVE_CHANGE",
    "normalizedComponents": [
      "COGNITIVE_INSTRUMENT_CHANGE"
    ],
    "populationState": {
      "NEURO_BASELINE_STATE": [
        "COGNITIVELY_UNIMPAIRED",
        "MCI"
      ]
    },
    "endpointRelationship": "SOURCE_NATIVE_NON_ARR",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "SOURCE_NATIVE_EXIT",
    "matrixConfidence": "NOT_APPLICABLE",
    "gates": {
      "population": "EXACT",
      "intervention": "UNCLASSIFIED",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_physical_activity_dementia": {
    "sourceKey": "neuro:act_physical_activity_dementia",
    "assignedTargetId": "DEMENTIA_INCIDENCE",
    "normalizedComponents": [
      "DEMENTIA_DIAGNOSIS"
    ],
    "populationState": {
      "NEURO_BASELINE_STATE": [
        "COGNITIVELY_UNIMPAIRED",
        "MCI"
      ]
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "EXCLUDED",
    "matrixCellId": "HARD_STOP_EXCLUDED",
    "matrixConfidence": "NOT_ADMITTED",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "TRANSPORTABLE_WITH_NAMED_LIMITATION"
    }
  },
  "act_progress_bp_strategy_recurrent_stroke": {
    "sourceKey": "neuro:act_progress_bp_strategy_recurrent_stroke",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "FATAL_STROKE",
      "NONFATAL_STROKE"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": "SECONDARY_PREVENTION"
    },
    "endpointRelationship": "SUBSET_COMPONENT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M7",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_sglt2i_ckd": {
    "sourceKey": "ckd:act_sglt2i_ckd",
    "assignedTargetId": "KIDNEY_DISEASE_PROGRESSION_FIRST_EVENT",
    "normalizedComponents": [
      "SUSTAINED_EGFR_DECLINE:>=50%:PERSISTENCE_TRIAL_SPECIFIC",
      "SUSTAINED_LOW_EGFR:THRESHOLD_TRIAL_SPECIFIC:PERSISTENCE_TRIAL_SPECIFIC",
      "ESKD",
      "DEATH_FROM_KIDNEY_FAILURE"
    ],
    "populationState": "MIXED_CKD_HF_ASCVD_RISK; WITH_AND_WITHOUT_T2DM",
    "endpointRelationship": "SUPERSET_PROXY",
    "studyQualityFinal": "LOW",
    "matrixCellId": "M10",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "intervention": "UNCLASSIFIED",
      "comparator": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "horizon": "TRANSPORTABLE_WITH_NAMED_LIMITATION"
    }
  },
  "act_statin_ezetimibe_ckd": {
    "sourceKey": "ckd:act_statin_ezetimibe_ckd",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "NONFATAL_MI",
      "CHD_DEATH",
      "NONHEMORRHAGIC_STROKE_FATALITY_UNSPECIFIED",
      "ARTERIAL_REVASCULARIZATION"
    ],
    "populationState": "CKD_MIXED_KRT_AND_NON_KRT; ASCVD_PREVENTION_STATE_PARTLY_SPECIFIED",
    "endpointRelationship": "PARTIAL_OVERLAP",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M8",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_vitamin_d3_cognitive_decline": {
    "sourceKey": "neuro:act_vitamin_d3_cognitive_decline",
    "assignedTargetId": "CONTINUOUS_COGNITIVE_CHANGE",
    "normalizedComponents": [
      "COGNITIVE_INSTRUMENT_CHANGE"
    ],
    "populationState": {
      "NEURO_BASELINE_STATE": [
        "COGNITIVELY_UNIMPAIRED",
        "MCI",
        "DEMENTIA"
      ]
    },
    "endpointRelationship": "SOURCE_NATIVE_NON_ARR",
    "studyQualityFinal": "LOW",
    "matrixCellId": "SOURCE_NATIVE_EXIT",
    "matrixConfidence": "NOT_APPLICABLE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "act_zoster_vaccine_dementia": {
    "sourceKey": "neuro:act_zoster_vaccine_dementia",
    "assignedTargetId": "DEMENTIA_INCIDENCE",
    "normalizedComponents": [
      "DEMENTIA_DIAGNOSIS"
    ],
    "populationState": {
      "NEURO_BASELINE_STATE": [
        "COGNITIVELY_UNIMPAIRED",
        "MCI"
      ]
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "EXCLUDED",
    "matrixCellId": "HARD_STOP_EXCLUDED",
    "matrixConfidence": "NOT_ADMITTED",
    "gates": {
      "population": "EXACT",
      "intervention": "UNCLASSIFIED",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "antihypertensive_rx": {
    "sourceKey": "ckd:antihypertensive_rx",
    "assignedTargetId": "ALL_CAUSE_MORTALITY",
    "normalizedComponents": [
      "ALL_CAUSE_DEATH"
    ],
    "populationState": "SPRINT_CKD_NONDIABETIC_HIGH_CVD_RISK",
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "ascvd_bp_lowering": {
    "sourceKey": "ascvd:ascvd-bp-lowering",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "CV_DEATH",
      "NONFATAL_MI",
      "NONFATAL_STROKE"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": [
        "PRIMARY_PREVENTION"
      ]
    },
    "endpointRelationship": "SUPERSET_PROXY",
    "studyQualityFinal": "LOW",
    "matrixCellId": "M10",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "ascvd_ezetimibe": {
    "sourceKey": "ascvd:ascvd-ezetimibe",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "CV_DEATH",
      "ACUTE_MI",
      "OTHER_ACUTE_CORONARY_SYNDROME",
      "CORONARY_REVASCULARIZATION",
      "OTHER_EXPLICIT_EVENT:STROKE"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": [
        "PRIMARY_PREVENTION",
        "SECONDARY_PREVENTION"
      ]
    },
    "endpointRelationship": "SUPERSET_PROXY",
    "studyQualityFinal": "LOW",
    "matrixCellId": "M10",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "intervention": "EXACT",
      "comparator": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "horizon": "TRANSPORTABLE_WITH_NAMED_LIMITATION"
    }
  },
  "ascvd_mediterranean_diet": {
    "sourceKey": "ascvd:ascvd-mediterranean-diet",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "OTHER_EXPLICIT_EVENT:MYOCARDIAL_INFARCTION",
      "OTHER_EXPLICIT_EVENT:STROKE",
      "CV_DEATH"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": [
        "PRIMARY_PREVENTION"
      ]
    },
    "endpointRelationship": "SUPERSET_PROXY",
    "studyQualityFinal": "LOW",
    "matrixCellId": "M10",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "ascvd_pcsk9_inhibitor": {
    "sourceKey": "ascvd:ascvd-pcsk9-inhibitor",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "CV_DEATH",
      "ACUTE_MI",
      "OTHER_ACUTE_CORONARY_SYNDROME",
      "CORONARY_REVASCULARIZATION",
      "OTHER_EXPLICIT_EVENT:STROKE"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": [
        "SECONDARY_PREVENTION"
      ]
    },
    "endpointRelationship": "SUPERSET_PROXY",
    "studyQualityFinal": "LOW",
    "matrixCellId": "M10",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "intervention": "EXACT",
      "comparator": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "horizon": "TRANSPORTABLE_WITH_NAMED_LIMITATION"
    }
  },
  "ascvd_physical_activity": {
    "sourceKey": "ascvd:ascvd-physical-activity",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "NONFATAL_MI",
      "CHD_DEATH",
      "FATAL_STROKE",
      "NONFATAL_STROKE"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": [
        "PRIMARY_PREVENTION"
      ]
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "EXCLUDED",
    "matrixCellId": "HARD_STOP_EXCLUDED",
    "matrixConfidence": "NOT_ADMITTED",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "ascvd_smoking_cessation": {
    "sourceKey": "ascvd:ascvd-smoking-cessation",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "OTHER_EXPLICIT_EVENT:CORONARY_HEART_DISEASE",
      "OTHER_EXPLICIT_EVENT:STROKE"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": [
        "PRIMARY_PREVENTION"
      ]
    },
    "endpointRelationship": "SUPERSET_PROXY",
    "studyQualityFinal": "EXCLUDED",
    "matrixCellId": "HARD_STOP_EXCLUDED",
    "matrixConfidence": "NOT_ADMITTED",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "ascvd_statin_high_intensity": {
    "sourceKey": "ascvd:ascvd-statin-high-intensity",
    "assignedTargetId": "PREVENT_ASCVD_FIRST_EVENT",
    "normalizedComponents": [
      "CHD_DEATH",
      "NONFATAL_MI",
      "CORONARY_REVASCULARIZATION",
      "OTHER_EXPLICIT_EVENT:STROKE"
    ],
    "populationState": {
      "ASCVD_PREVENTION_STATE": [
        "PRIMARY_PREVENTION",
        "SECONDARY_PREVENTION"
      ]
    },
    "endpointRelationship": "PARTIAL_OVERLAP",
    "studyQualityFinal": "HIGH",
    "matrixCellId": "M4",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "comparator": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "horizon": "TRANSPORTABLE_WITH_NAMED_LIMITATION"
    }
  },
  "breast_anastrozole_ibis_ii_incidence": {
    "sourceKey": "cancer:breast-anastrozole-ibis-ii-incidence",
    "assignedTargetId": "BREAST_CANCER_INCIDENCE",
    "normalizedComponents": [
      "INVASIVE_BREAST_CANCER_DIAGNOSIS",
      "DUCTAL_CARCINOMA_IN_SITU_DIAGNOSIS"
    ],
    "populationState": {
      "CANCER_SITE_STATE": "BREAST_CANCER_FREE"
    },
    "endpointRelationship": "SUPERSET_PROXY",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M6",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "breast_exemestane_map3_invasive_incidence": {
    "sourceKey": "cancer:breast-exemestane-map3-invasive-incidence",
    "assignedTargetId": "BREAST_CANCER_INCIDENCE",
    "normalizedComponents": [
      "INVASIVE_BREAST_CANCER_DIAGNOSIS"
    ],
    "populationState": {
      "CANCER_SITE_STATE": "BREAST_CANCER_FREE"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "breast_tamoxifen_nsabp_p1_invasive_incidence": {
    "sourceKey": "cancer:breast-tamoxifen-nsabp-p1-invasive-incidence",
    "assignedTargetId": "BREAST_CANCER_INCIDENCE",
    "normalizedComponents": [
      "INVASIVE_BREAST_CANCER_DIAGNOSIS"
    ],
    "populationState": {
      "CANCER_SITE_STATE": "BREAST_CANCER_FREE"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "crc_colonoscopy_nordicc_invitation_incidence": {
    "sourceKey": "cancer:crc-colonoscopy-nordicc-invitation-incidence",
    "assignedTargetId": "COLORECTAL_CANCER_INCIDENCE",
    "normalizedComponents": [
      "COLORECTAL_CANCER_DIAGNOSIS"
    ],
    "populationState": {
      "CANCER_SITE_STATE": "COLORECTAL_CANCER_FREE"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "crc_flex_sig_uk_incidence": {
    "sourceKey": "cancer:crc-flex-sig-uk-incidence",
    "assignedTargetId": "COLORECTAL_CANCER_INCIDENCE",
    "normalizedComponents": [
      "COLORECTAL_CANCER_DIAGNOSIS"
    ],
    "populationState": {
      "CANCER_SITE_STATE": "COLORECTAL_CANCER_FREE"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "crc_flex_sig_uk_mortality": {
    "sourceKey": "cancer:crc-flex-sig-uk-mortality",
    "assignedTargetId": "COLORECTAL_CANCER_MORTALITY",
    "normalizedComponents": [
      "COLORECTAL_CANCER_DEATH"
    ],
    "populationState": {
      "CANCER_SITE_STATE": "COLORECTAL_CANCER_FREE"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "TRANSPORTABLE_WITH_NAMED_LIMITATION",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "direct_weight_remission_program": {
    "sourceKey": "metabolic:direct_weight_remission_program",
    "assignedTargetId": "T2DM_REMISSION",
    "normalizedComponents": [
      "T2DM_REMISSION"
    ],
    "populationState": {
      "DIABETES_STATE": "T2DM"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "LOW",
    "matrixCellId": "M9",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "dpp_lifestyle": {
    "sourceKey": "metabolic:dpp_lifestyle",
    "assignedTargetId": "INCIDENT_T2DM",
    "normalizedComponents": [
      "T2DM_DIAGNOSIS"
    ],
    "populationState": {
      "DIABETES_STATE": "NO_DIABETES",
      "GLYCEMIC_PHENOTYPE": "ELEVATED_FASTING_AND_POST_LOAD_GLUCOSE"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "gdm_treatment_perinatal": {
    "sourceKey": "metabolic:gdm_treatment_perinatal",
    "assignedTargetId": "SERIOUS_PERINATAL_COMPOSITE",
    "normalizedComponents": [
      "PERINATAL_DEATH",
      "SHOULDER_DYSTOCIA",
      "NEONATAL_BONE_FRACTURE",
      "NEONATAL_NERVE_PALSY"
    ],
    "populationState": {
      "PREGNANCY_EPISODE": "CURRENT_PREGNANCY_EPISODE",
      "GESTATIONAL_DIABETES": "PRESENT"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "hf_arni": {
    "sourceKey": "hf:hf-arni",
    "assignedTargetId": "ESTABLISHED_HF_CV_DEATH_OR_HF_HOSPITALIZATION_FIRST_EVENT",
    "normalizedComponents": [
      "CV_DEATH",
      "HF_HOSPITALIZATION"
    ],
    "populationState": {
      "HF_STATE": [
        "ESTABLISHED_HFREF"
      ]
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "hf_betablocker": {
    "sourceKey": "hf:hf-betablocker",
    "assignedTargetId": "ALL_CAUSE_MORTALITY",
    "normalizedComponents": [
      "ALL_CAUSE_DEATH"
    ],
    "populationState": {
      "HF_STATE": [
        "ESTABLISHED_HFREF"
      ]
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "hf_loop_diuretic": {
    "sourceKey": "hf:hf-loop-diuretic",
    "assignedTargetId": null,
    "normalizedComponents": [],
    "populationState": {
      "HF_STATE": [
        "ESTABLISHED_HFREF",
        "ESTABLISHED_HFPEF"
      ]
    },
    "endpointRelationship": "UNCLASSIFIED_ENDPOINT",
    "studyQualityFinal": "EXCLUDED",
    "matrixCellId": "HARD_STOP_EXCLUDED",
    "matrixConfidence": "NOT_ADMITTED",
    "gates": {
      "population": "UNCLASSIFIED",
      "intervention": "UNCLASSIFIED",
      "comparator": "UNCLASSIFIED",
      "horizon": "UNCLASSIFIED"
    }
  },
  "hf_mra": {
    "sourceKey": "hf:hf-mra",
    "assignedTargetId": "ESTABLISHED_HF_CV_DEATH_OR_HF_HOSPITALIZATION_FIRST_EVENT",
    "normalizedComponents": [
      "CV_DEATH",
      "HF_HOSPITALIZATION"
    ],
    "populationState": {
      "HF_STATE": [
        "ESTABLISHED_HFREF"
      ]
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "hf_sglt2i": {
    "sourceKey": "hf:hf-sglt2i",
    "assignedTargetId": "ESTABLISHED_HF_CV_DEATH_OR_HF_HOSPITALIZATION_FIRST_EVENT",
    "normalizedComponents": [
      "HF_HOSPITALIZATION",
      "URGENT_HF_VISIT_WITH_IV_THERAPY",
      "CV_DEATH"
    ],
    "populationState": {
      "HF_STATE": [
        "ESTABLISHED_HFREF"
      ]
    },
    "endpointRelationship": "SUPERSET_PROXY",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M6",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "liraglutide_3mg_diabetes_prevention": {
    "sourceKey": "metabolic:liraglutide_3mg_diabetes_prevention",
    "assignedTargetId": "INCIDENT_T2DM",
    "normalizedComponents": [
      "T2DM_DIAGNOSIS"
    ],
    "populationState": {
      "DIABETES_STATE": "NO_DIABETES",
      "GLYCEMIC_PHENOTYPE": "PREDIABETES"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "TRANSPORTABLE_WITH_NAMED_LIMITATION"
    }
  },
  "metabolic_surgery": {
    "sourceKey": "ckd:metabolic_surgery",
    "assignedTargetId": "ALL_CAUSE_MORTALITY",
    "normalizedComponents": [
      "ALL_CAUSE_DEATH"
    ],
    "populationState": "SEVERE_OBESITY_BMI_GE_35; CKD_PHENOTYPE_NOT_SPECIFIED",
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "EXCLUDED",
    "matrixCellId": "HARD_STOP_EXCLUDED",
    "matrixConfidence": "NOT_ADMITTED",
    "gates": {
      "population": "INCOMPATIBLE_BLOCKED",
      "intervention": "UNCLASSIFIED",
      "comparator": "INCOMPATIBLE_BLOCKED",
      "horizon": "EXACT"
    }
  },
  "metformin_prevention": {
    "sourceKey": "metabolic:metformin_prevention",
    "assignedTargetId": "INCIDENT_T2DM",
    "normalizedComponents": [
      "T2DM_DIAGNOSIS"
    ],
    "populationState": {
      "DIABETES_STATE": "NO_DIABETES",
      "GLYCEMIC_PHENOTYPE": "ELEVATED_FASTING_AND_POST_LOAD_GLUCOSE"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "multifactorial_intensive_t2dm": {
    "sourceKey": "metabolic:multifactorial_intensive_t2dm",
    "assignedTargetId": "ALL_CAUSE_MORTALITY",
    "normalizedComponents": [
      "ALL_CAUSE_DEATH"
    ],
    "populationState": {
      "DIABETES_STATE": "T2DM",
      "RENAL_PHENOTYPE": "MICROALBUMINURIA"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "LOW",
    "matrixCellId": "M9",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "TRANSPORTABLE_WITH_NAMED_LIMITATION"
    }
  },
  "orlistat_t2dm_prevention": {
    "sourceKey": "metabolic:orlistat_t2dm_prevention",
    "assignedTargetId": "INCIDENT_T2DM",
    "normalizedComponents": [
      "T2DM_DIAGNOSIS"
    ],
    "populationState": {
      "DIABETES_STATE": "NO_DIABETES",
      "GLYCEMIC_PHENOTYPE": "MIXED_NORMAL_OR_IMPAIRED_GLUCOSE_TOLERANCE"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "pioglitazone_igt_prevention": {
    "sourceKey": "metabolic:pioglitazone_igt_prevention",
    "assignedTargetId": "INCIDENT_T2DM",
    "normalizedComponents": [
      "T2DM_DIAGNOSIS"
    ],
    "populationState": {
      "DIABETES_STATE": "NO_DIABETES",
      "GLYCEMIC_PHENOTYPE": "IMPAIRED_GLUCOSE_TOLERANCE"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "LOW",
    "matrixCellId": "M9",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "semaglutide_2_4mg_weight_management": {
    "sourceKey": "metabolic:semaglutide_2_4mg_weight_management",
    "assignedTargetId": "CONTINUOUS_WEIGHT_CHANGE",
    "normalizedComponents": [
      "WEIGHT_CHANGE"
    ],
    "populationState": {
      "DIABETES_STATE": "NO_DIABETES",
      "WEIGHT_STATE": "OVERWEIGHT_OR_OBESITY"
    },
    "endpointRelationship": "SOURCE_NATIVE_NON_ARR",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "SOURCE_NATIVE_EXIT",
    "matrixConfidence": "NOT_APPLICABLE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "teplizumab_t1d_delay": {
    "sourceKey": "metabolic:teplizumab_t1d_delay",
    "assignedTargetId": "INCIDENT_T1D_STAGE3",
    "normalizedComponents": [
      "T1D_STAGE3_DIAGNOSIS"
    ],
    "populationState": {
      "DIABETES_STATE": "T1D_STAGE2"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "LOW",
    "matrixCellId": "M9",
    "matrixConfidence": "LOW",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  },
  "tirzepatide_obesity_prediabetes_t2dm_prevention": {
    "sourceKey": "metabolic:tirzepatide_obesity_prediabetes_t2dm_prevention",
    "assignedTargetId": "INCIDENT_T2DM",
    "normalizedComponents": [
      "T2DM_DIAGNOSIS"
    ],
    "populationState": {
      "DIABETES_STATE": "NO_DIABETES",
      "GLYCEMIC_PHENOTYPE": "PREDIABETES",
      "WEIGHT_STATE": "OBESITY"
    },
    "endpointRelationship": "DIRECT",
    "studyQualityFinal": "MODERATE",
    "matrixCellId": "M5",
    "matrixConfidence": "MODERATE",
    "gates": {
      "population": "EXACT",
      "intervention": "EXACT",
      "comparator": "EXACT",
      "horizon": "EXACT"
    }
  }
};
