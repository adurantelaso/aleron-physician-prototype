// Shared presentation for the 163-gene reference. Original gene records remain the evidence source.
// Reviewed mappings separate carrier probabilities from patient frequencies and comparative measures.
import { sources as originalSources, genes, references as originalReferences } from './data.js?v=atm-estimate-footnote-1';
export { genes };
export const sources = {...originalSources, acmg:{...originalSources.acmg, url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4544753/'}};
const presentation = {
  "ABCD1": {
    "table": {
      "caption": "Neurologic and adrenal risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "myelopathy",
          "name": "Myelopathy (adrenomyeloneuropathy)",
          "women": {
            "risk": "63%",
            "relative": "Not established",
            "horizon": "At assessment · carrier cohort",
            "citations": {
              "risk": [
                "abcd1EngelenWomen"
              ]
            }
          },
          "men": {
            "risk": "94.7%",
            "relative": "Not established",
            "horizon": "Among carriers older than 50",
            "citations": {
              "risk": [
                "abcd1Myelopathy"
              ]
            }
          }
        },
        {
          "id": "neuropathy",
          "name": "Peripheral neuropathy",
          "women": {
            "risk": "57%",
            "relative": "Not established",
            "horizon": "At assessment · carrier cohort",
            "citations": {
              "risk": [
                "abcd1EngelenWomen"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "adrenal",
          "name": "Primary adrenal insufficiency",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "80%",
            "relative": "Not established",
            "horizon": "Lifetime estimate · clinical cohort",
            "citations": {
              "risk": [
                "abcd1Huffnagel"
              ]
            }
          }
        },
        {
          "id": "cerebral",
          "name": "Cerebral adrenoleukodystrophy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cerebral-amn",
          "name": "Cerebral disease after myelopathy",
          "women": null,
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The age or assessment context under each number applies to that estimate. Family and clinical cohorts can overestimate risk for a person found by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "ACTA2": {
    "table": {
      "caption": "Aortic and vascular risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "aortic-event",
          "name": "Aortic dissection or aneurysm repair",
          "women": {
            "risk": "76%",
            "relative": "Not established",
            "horizon": "By age 85 · family study",
            "citations": {
              "risk": [
                "acta2Regalado2015"
              ]
            }
          },
          "men": {
            "risk": "76%",
            "relative": "Not established",
            "horizon": "By age 85 · family study",
            "citations": {
              "risk": [
                "acta2Regalado2015"
              ]
            }
          }
        },
        {
          "id": "type-a",
          "name": "Type A aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "type-b",
          "name": "Type B aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "small-diameter",
          "name": "Type A dissection below 5.0 cm",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pregnancy",
          "name": "Pregnancy-associated aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "cad",
          "name": "Premature coronary artery disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "stroke",
          "name": "Premature ischemic stroke or moyamoya-like disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arg179",
          "name": "Aortic event with p.Arg179 (smooth muscle dysfunction syndrome)",
          "women": {
            "risk": "100%",
            "relative": "Not established",
            "horizon": "By age 25 · family study",
            "citations": {
              "risk": [
                "acta2Smds"
              ]
            }
          },
          "men": {
            "risk": "100%",
            "relative": "Not established",
            "horizon": "By age 25 · family study",
            "citations": {
              "risk": [
                "acta2Smds"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "ACTC1": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lvnc",
          "name": "Left ventricular noncompaction",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "asd",
          "name": "Atrial septal defect",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death or cardiac arrest",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "ACTN2": {
    "table": {
      "caption": "Cardiac and muscle risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lvnc",
          "name": "Left ventricular noncompaction",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "rcm",
          "name": "Restrictive cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "acm",
          "name": "Left-dominant arrhythmogenic cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "atrial",
          "name": "Atrial arrhythmia and conduction disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ventricular",
          "name": "Ventricular arrhythmia or cardiac arrest",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "skeletal",
          "name": "Skeletal myopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "ACVRL1": {
    "table": {
      "caption": "Bleeding, vascular malformation, and pulmonary hypertension frequency",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "epistaxis",
          "name": "Recurrent nosebleeds",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "telangiectasia",
          "name": "Mucocutaneous telangiectasia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver",
          "name": "Liver vascular malformation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gi",
          "name": "GI vascular malformation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pavm",
          "name": "Pulmonary AVM",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "brain",
          "name": "Brain vascular malformation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "spinal",
          "name": "Spinal AVM",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pah",
          "name": "Pulmonary arterial hypertension",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "APC": {
    "table": {
      "caption": "Cancer and tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "crc-classic",
          "name": "Colorectal cancer, classic FAP, without colectomy",
          "women": {
            "risk": "Nearly 100%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "Nearly 100%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        },
        {
          "id": "crc-attenuated",
          "name": "Colorectal cancer, attenuated FAP, without colectomy",
          "women": {
            "risk": "70%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "70%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        },
        {
          "id": "duodenal",
          "name": "Duodenal or periampullary cancer",
          "women": {
            "risk": "<1–10%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "<1–10%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        },
        {
          "id": "gastric-fap",
          "name": "Gastric cancer, FAP",
          "women": {
            "risk": "0.1–7.1%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "0.1–7.1%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        },
        {
          "id": "small-bowel",
          "name": "Small bowel cancer beyond the duodenum",
          "women": {
            "risk": "<1%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "<1%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        },
        {
          "id": "thyroid",
          "name": "Thyroid cancer, mostly papillary",
          "women": {
            "risk": "1.2–12%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "1.2–12%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        },
        {
          "id": "desmoid",
          "name": "Intra-abdominal desmoid tumor",
          "women": {
            "risk": "10–24%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "10–24%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        },
        {
          "id": "cns",
          "name": "Brain tumor, mostly medulloblastoma",
          "women": {
            "risk": "1%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "1%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "<2%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "apcEhtg"
              ]
            }
          },
          "men": {
            "risk": "<2%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "apcEhtg"
              ]
            }
          }
        },
        {
          "id": "hepatoblastoma",
          "name": "Hepatoblastoma, in carrier children",
          "women": {
            "risk": "0.4–2.5%",
            "relative": "Not established",
            "horizon": "Childhood estimate",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "0.4–2.5%",
            "relative": "Not established",
            "horizon": "Childhood estimate",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        },
        {
          "id": "gastric-gapps",
          "name": "Gastric cancer, promoter 1B variant (GAPPS)",
          "women": {
            "risk": "30%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "30%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        },
        {
          "id": "crc-i1307k",
          "name": "Colorectal cancer, I1307K, Ashkenazi Jewish ancestry",
          "women": {
            "risk": "5–10%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          },
          "men": {
            "risk": "5–10%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "apcForceRisk"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "APOB": {
    "table": {
      "caption": "Coronary heart disease risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ihd-r3527q",
          "name": "Ischemic heart disease, p.Arg3527Gln",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cad-pooled",
          "name": "Coronary artery disease, any FH variant (pooled genes)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cad-pooled-ldl190",
          "name": "Coronary artery disease, FH variant with LDL-C ≥190 mg/dL (pooled genes)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "ATM": {
    "table": {
      "caption": "Cancer risk",
      "inlineReferences": true,
      "rowHeader": "Cancer",
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "21–24%",
            "horizon": "Lifetime estimate",
            "relative": "1.7–1.9×",
            "citations": {
              "risk": [
                "atmForceRisk"
              ],
              "relative": [
                "atmForceRisk"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "9.5%",
            "horizon": "By age 80",
            "relative": "6.2×",
            "citations": {
              "risk": [
                "atmPancreas"
              ],
              "relative": [
                "atmPancreas"
              ]
            }
          },
          "men": {
            "risk": "9.5%",
            "horizon": "By age 80",
            "relative": "6.2×",
            "citations": {
              "risk": [
                "atmPancreas"
              ],
              "relative": [
                "atmPancreas"
              ]
            }
          }
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gastric",
          "name": "Stomach cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "2–3%",
            "horizon": "Lifetime estimate",
            "relative": "1.8–2.7×",
            "citations": {
              "risk": [
                "atmForceRisk"
              ],
              "relative": [
                "atmForceRisk"
              ]
            }
          },
          "men": null
        },
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "5–10%",
            "horizon": "Lifetime estimate",
            "relative": "1.3–2.5×",
            "citations": {
              "risk": [
                "atmForceRisk"
              ],
              "relative": [
                "atmForceRisk"
              ]
            }
          },
          "men": {
            "risk": "5–10%",
            "horizon": "Lifetime estimate",
            "relative": "1.3–2.5×",
            "citations": {
              "risk": [
                "atmForceRisk"
              ],
              "relative": [
                "atmForceRisk"
              ]
            }
          }
        },
        {
          "id": "melanoma",
          "name": "Melanoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "How the comparisons are calculated",
          "rows": [
            {
              "text": "Carrier probability divided by comparison probability over the same period. The lifetime comparisons use general-population baselines from the NCCN summary, not confirmed non-carrier controls. The ratios are rounded comparisons, not adjusted study effects; the summary does not specify a terminal age."
            }
          ],
          "sources": [
            "atmForceRisk"
          ]
        },
        {
          "title": "Who the pancreatic estimate represents",
          "rows": [
            {
              "text": "The study used 130 pancreatic-cancer families, mostly of European ancestry. Women and men share the pooled estimate. Its 95% confidence interval is 5–14% by age 80. The multiplier uses the same study’s carrier and non-carrier probabilities at that age; it may not represent an unselected screening population."
            }
          ],
          "sources": [
            "atmPancreas"
          ]
        },
        {
          "title": "When the exact variant matters",
          "rows": [
            {
              "text": "c.7271T>G carries higher breast and prostate risks than typical ATM variants. The table’s general ATM estimates should not be substituted for a variant-specific assessment."
            }
          ],
          "sources": [
            "atm7271"
          ]
        },
        {
          "title": "What “not established” means",
          "rows": [
            {
              "text": "Male breast, ovarian, colorectal, and melanoma associations are less settled. An association may be reported even when a comparable absolute probability is unavailable. “Not established” does not mean no increased risk. Study odds ratios are not interchangeable with probability ratios."
            }
          ],
          "sources": [
            "atmAssociations",
            "atm"
          ]
        }
      ]
    },
    "review": "Approved ATM reference"
  },
  "ATP7B": {
    "table": {
      "caption": "Wilson disease presentation",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hepatic",
          "name": "Liver disease as the first presentation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "neuro",
          "name": "Neurologic disease as the first presentation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "psych",
          "name": "Psychiatric disturbance as the first presentation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "alf",
          "name": "Acute liver failure, among liver presentations",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "kf-neuro",
          "name": "Kayser-Fleischer rings with neurologic disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "kf-hepatic",
          "name": "Kayser-Fleischer rings with liver disease only",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hcc",
          "name": "Hepatocellular carcinoma, among liver presentations",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "AXIN2": {
    "table": {
      "caption": "Cancer and related risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "colorectal",
          "name": "Colorectal polyposis or colorectal cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "oligodontia",
          "name": "Oligodontia (six or more missing permanent teeth)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "upper-gi",
          "name": "Small bowel or ampullary cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "breast-ovarian",
          "name": "Breast and ovarian cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "other",
          "name": "Skin and other cancers",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "BAG3": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "composite",
          "name": "Death, transplant, LVAD, or sustained ventricular arrhythmia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hf-events",
          "name": "Transplant, LVAD, or heart failure death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arrhythmia",
          "name": "Serious ventricular arrhythmia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mfm",
          "name": "Myofibrillar myopathy (p.Pro209Leu only)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "BAP1": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "uveal",
          "name": "Uveal (eye) melanoma",
          "women": {
            "risk": "15.9%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          },
          "men": {
            "risk": "15.9%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          }
        },
        {
          "id": "mesothelioma",
          "name": "Mesothelioma, pleural or peritoneal",
          "women": {
            "risk": "16.9%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          },
          "men": {
            "risk": "16.9%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          }
        },
        {
          "id": "melanoma",
          "name": "Cutaneous melanoma",
          "women": {
            "risk": "12.0%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          },
          "men": {
            "risk": "12.0%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          }
        },
        {
          "id": "renal",
          "name": "Kidney cancer, usually clear cell",
          "women": {
            "risk": "4.9%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          },
          "men": {
            "risk": "4.9%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          }
        },
        {
          "id": "nmsc",
          "name": "Nonmelanoma skin cancer, mostly basal cell",
          "women": {
            "risk": "8.2%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          },
          "men": {
            "risk": "8.2%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          }
        },
        {
          "id": "bimt",
          "name": "BAP1-inactivated melanocytic tumors (benign)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "meningioma",
          "name": "Meningioma",
          "women": {
            "risk": "2.2%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          },
          "men": {
            "risk": "2.2%",
            "relative": "Not established",
            "horizon": "At assessment · null-variant families",
            "citations": {
              "risk": [
                "bap1Walpole"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        },
        {
          "title": "Variant class",
          "rows": [
            {
              "text": "These observed frequencies are for non-proband carriers from families with null variants. They should not be assumed to be lifetime penetrance or to apply unchanged to every BAP1 missense variant."
            }
          ],
          "sources": [
            "bap1Walpole"
          ]
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "carriers"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "BARD1": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "17–30%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "bard1ForceRisk"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer (association disputed)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "BMPR1A": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any",
          "name": "Any cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "colorectal"
      ],
      "unmapped": []
    }
  },
  "BMPR2": {
    "table": {
      "caption": "Pulmonary arterial hypertension risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "pah",
          "name": "Pulmonary arterial hypertension",
          "women": {
            "risk": "42%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "bmpr2Larkin"
              ]
            }
          },
          "men": {
            "risk": "14%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "bmpr2Larkin"
              ]
            }
          }
        },
        {
          "id": "chd",
          "name": "Congenital heart disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "BRCA1": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "72%",
            "relative": "6.4×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "brcaPenetrance"
              ],
              "relative": [
                "brcaPenetrance",
                "femaleBrca"
              ]
            }
          },
          "men": {
            "risk": "0.4%",
            "relative": "3.3×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "maleBrca"
              ],
              "relative": [
                "maleBrca"
              ]
            }
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian / fallopian tube / peritoneal cancer",
          "women": {
            "risk": "44%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "brcaPenetrance"
              ]
            }
          },
          "men": null
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "21%",
            "relative": "1.5×",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "maleBrca"
              ],
              "relative": [
                "maleBrca"
              ]
            }
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "2–3%",
            "relative": "1.8–2.7×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "femaleBrca"
              ],
              "relative": [
                "femaleBrca",
                "maleBrca"
              ]
            }
          },
          "men": {
            "risk": "2–3%",
            "relative": "1.4–2.1×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "maleBrca"
              ],
              "relative": [
                "femaleBrca",
                "maleBrca"
              ]
            }
          }
        },
        {
          "id": "uterine",
          "name": "Uterine cancer",
          "women": {
            "risk": "3.4%",
            "relative": "2.0×",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "femaleBrca"
              ],
              "relative": [
                "femaleBrca"
              ]
            }
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Comparison basis",
          "rows": [
            {
              "text": "The comparison is with the general Australian population, not a cohort confirmed to be non-carriers. These are descriptive probability comparisons, not adjusted study effects. Breast cancer (women): 72% divided by 11.3% (by age 80). Breast cancer (men): 0.4% divided by 0.12% (by age 80). Prostate cancer (men): 21% divided by 13.9% (by age 75). Pancreatic cancer (women): 2–3% divided by 1.1% (by age 80). Pancreatic cancer (men): 2–3% divided by 1.4% (by age 80). Uterine cancer (women): 3.4% divided by 1.7% (by age 75)."
            }
          ],
          "sources": [
            "brcaPenetrance",
            "femaleBrca",
            "maleBrca"
          ]
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "BRCA2": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "69%",
            "relative": "6.1×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "brcaPenetrance"
              ],
              "relative": [
                "brcaPenetrance",
                "femaleBrca"
              ]
            }
          },
          "men": {
            "risk": "3.8%",
            "relative": "31.7×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "maleBrca"
              ],
              "relative": [
                "maleBrca"
              ]
            }
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian / fallopian tube / peritoneal cancer",
          "women": {
            "risk": "17%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "brcaPenetrance"
              ]
            }
          },
          "men": null
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "26.9%",
            "relative": "1.5×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "maleBrca"
              ],
              "relative": [
                "maleBrca"
              ]
            }
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "3–4%",
            "relative": "2.7–3.6×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "femaleBrca"
              ],
              "relative": [
                "femaleBrca",
                "maleBrca"
              ]
            }
          },
          "men": {
            "risk": "3–4%",
            "relative": "2.1–2.9×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "maleBrca"
              ],
              "relative": [
                "femaleBrca",
                "maleBrca"
              ]
            }
          }
        },
        {
          "id": "uterine",
          "name": "Uterine cancer",
          "women": {
            "risk": "2.0%",
            "relative": "1.2×",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "femaleBrca"
              ],
              "relative": [
                "femaleBrca"
              ]
            }
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Comparison basis",
          "rows": [
            {
              "text": "The comparison is with the general Australian population, not a cohort confirmed to be non-carriers. These are descriptive probability comparisons, not adjusted study effects. Breast cancer (women): 69% divided by 11.3% (by age 80). Breast cancer (men): 3.8% divided by 0.12% (by age 80). Prostate cancer (men): 26.9% divided by 18.2% (by age 80). Pancreatic cancer (women): 3–4% divided by 1.1% (by age 80). Pancreatic cancer (men): 3–4% divided by 1.4% (by age 80). Uterine cancer (women): 2.0% divided by 1.7% (by age 75)."
            }
          ],
          "sources": [
            "brcaPenetrance",
            "femaleBrca",
            "maleBrca"
          ]
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "BRIP1": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ovarian",
          "name": "Ovarian / fallopian tube / peritoneal cancer",
          "women": {
            "risk": "5.8%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "brip1Ramus"
              ]
            }
          },
          "men": null
        },
        {
          "id": "breast",
          "name": "Breast cancer (association refuted)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "BTD": {
    "table": {
      "caption": "Untreated biotinidase deficiency",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hearing",
          "name": "Sensorineural hearing loss",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "seizures",
          "name": "Seizures",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hypotonia",
          "name": "Hypotonia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "skin",
          "name": "Skin rash or alopecia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ataxia",
          "name": "Ataxia or developmental delay",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "vision",
          "name": "Optic atrophy or other visual problems",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "coma",
          "name": "Death in metabolic coma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "adult",
          "name": "Myelopathy, neuropathy, or optic neuropathy in adults",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "symptoms-genotype-first",
          "name": "Any symptoms in an adult found by genetic testing",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CACNA1C": {
    "table": {
      "caption": "Arrhythmia and multisystem risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "lqt",
          "name": "Long QT syndrome diagnosed",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "sudden-death",
          "name": "Sudden death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "chd",
          "name": "Congenital heart defect",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hypoglycemia",
          "name": "Hypoglycemia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "anesthesia",
          "name": "Abnormal response to anesthesia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "seizures",
          "name": "Seizure disorder",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CACNA1S": {
    "table": {
      "caption": "Malignant hyperthermia and periodic paralysis risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "mh-exposed",
          "name": "MH reaction in carriers of an MH variant given trigger agents",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mh-death",
          "name": "Historical death rate in an untreated MH reaction (all genotypes)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hypopp",
          "name": "Periodic paralysis attacks in carriers of a periodic paralysis variant",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "myopathy",
          "name": "Permanent proximal weakness in periodic paralysis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mh-in-hypopp",
          "name": "MH reaction in carriers of a periodic paralysis variant",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "mh-death",
        "hypopp"
      ],
      "unmapped": []
    }
  },
  "CALM1": {
    "table": {
      "caption": "Arrhythmic and associated risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any-event",
          "name": "Any cardiac event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mae",
          "name": "Major arrhythmic event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lqts",
          "name": "Long QT syndrome phenotype",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cpvt",
          "name": "CPVT phenotype",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ivf",
          "name": "Idiopathic ventricular fibrillation phenotype",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "structural",
          "name": "Cardiomyopathy or congenital heart defect",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "neuro",
          "name": "Primary neurodevelopmental or neurological features",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CALM2": {
    "table": {
      "caption": "Arrhythmia risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any-event",
          "name": "Any arrhythmic cardiac event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mae",
          "name": "Major arrhythmic event (cardiac arrest, sudden death, or appropriate ICD shock)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lqts",
          "name": "Long QT syndrome phenotype",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cpvt",
          "name": "CPVT phenotype",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ivf",
          "name": "Idiopathic ventricular fibrillation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "structural",
          "name": "Cardiomyopathy or congenital heart defect",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "neuro",
          "name": "Primary neurological or neurodevelopmental features",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CALM3": {
    "table": {
      "caption": "Arrhythmia risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any-event",
          "name": "Any arrhythmic cardiac event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mae",
          "name": "Major arrhythmic event (cardiac arrest, sudden death, or appropriate ICD shock)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lqts",
          "name": "Long QT syndrome phenotype",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cpvt",
          "name": "CPVT phenotype",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ivf",
          "name": "Idiopathic ventricular fibrillation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "structural",
          "name": "Cardiomyopathy or congenital heart defect",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "neuro",
          "name": "Primary neurological or neurodevelopmental features",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CASQ2": {
    "table": {
      "caption": "Arrhythmic risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ectopy",
          "name": "Exercise- or adrenaline-induced ventricular ectopy (CPVT phenotype)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pvt",
          "name": "Polymorphic or bidirectional ventricular tachycardia on testing",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "syncope",
          "name": "Cardiac syncope",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "aca",
          "name": "Aborted cardiac arrest",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CAV1": {
    "table": {
      "caption": "Pulmonary arterial hypertension risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "pah",
          "name": "Pulmonary arterial hypertension",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lipodystrophy",
          "name": "Partial lipodystrophy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CAV3": {
    "table": {
      "caption": "Muscle and heart findings",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ck",
          "name": "Raised CK",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "exercise",
          "name": "Exercise intolerance",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "rippling",
          "name": "Rippling muscle signs",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "aid",
          "name": "Weakness needing a walking aid",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "rhabdo",
          "name": "Rhabdomyolysis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "respiratory",
          "name": "Respiratory impairment",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lqts",
          "name": "Long QT syndrome (LQT9)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mh",
          "name": "Malignant hyperthermia reaction",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CDC73": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any",
          "name": "Any CDC73-related manifestation",
          "women": {
            "risk": "65%",
            "relative": "Not established",
            "horizon": "By age 50",
            "citations": {
              "risk": [
                "cdc73VanDerTuin"
              ]
            }
          },
          "men": {
            "risk": "65%",
            "relative": "Not established",
            "horizon": "By age 50",
            "citations": {
              "risk": [
                "cdc73VanDerTuin"
              ]
            }
          }
        },
        {
          "id": "phpt",
          "name": "Primary hyperparathyroidism",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "carcinoma",
          "name": "Parathyroid carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "jaw",
          "name": "Ossifying fibroma of the jaw",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "kidney",
          "name": "Kidney lesions (cysts, hamartoma, Wilms tumor)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "uterine",
          "name": "Uterine tumors, benign and malignant",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CDH1": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "gastric",
          "name": "Gastric cancer, any stage",
          "women": {
            "risk": "13–33%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "cdh1Roberts",
                "cdh1Ryan"
              ]
            }
          },
          "men": {
            "risk": "19–42%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "cdh1Roberts",
                "cdh1Ryan"
              ]
            }
          }
        },
        {
          "id": "gastric-advanced",
          "name": "Gastric cancer, stage II–IV",
          "women": {
            "risk": "6.5%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "cdh1Ryan"
              ]
            }
          },
          "men": {
            "risk": "10.3%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "cdh1Ryan"
              ]
            }
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer (mostly lobular)",
          "women": {
            "risk": "37–55%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "cdh1Ryan",
                "cdh1Roberts"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "4%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "cdh1Roberts"
              ]
            }
          },
          "men": {
            "risk": "7%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "cdh1Roberts"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CDK4": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "melanoma",
          "name": "Cutaneous melanoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CDKN1B": {
    "table": {
      "caption": "Endocrine tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "phpt",
          "name": "Primary hyperparathyroidism",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pituitary",
          "name": "Pituitary adenoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pnet",
          "name": "Pancreatic neuroendocrine tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "thyroid",
          "name": "Papillary thyroid carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "adrenal",
          "name": "Adrenal tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "thymic",
          "name": "Thymic tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ginet",
          "name": "Gastrointestinal neuroendocrine tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CDKN2A": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "melanoma",
          "name": "Cutaneous melanoma",
          "women": {
            "risk": "28%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "cdkn2aBegg"
              ]
            }
          },
          "men": {
            "risk": "28%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "cdkn2aBegg"
              ]
            }
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "58%",
            "relative": "Not established",
            "horizon": "By age 80 · family study",
            "citations": {
              "risk": [
                "cdkn2aMcwilliams"
              ]
            }
          },
          "men": {
            "risk": "58%",
            "relative": "Not established",
            "horizon": "By age 80 · family study",
            "citations": {
              "risk": [
                "cdkn2aMcwilliams"
              ]
            }
          }
        },
        {
          "id": "oral-pharynx",
          "name": "Lip, mouth, and pharynx cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "respiratory",
          "name": "Lung and other respiratory cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "neural",
          "name": "Nervous system tumors (astrocytoma, nerve sheath tumors)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        },
        {
          "title": "Pancreatic estimate",
          "rows": [
            {
              "text": "The 58% estimate comes from relatives of only nine carriers identified through pancreatic cancer cases; its 95% confidence interval is 8–86%. It is not a precise population-screening prediction."
            }
          ],
          "sources": [
            "cdkn2aMcwilliams"
          ]
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CHEK2": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "25%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "chek2Acmg"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "kidney",
          "name": "Kidney cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "thyroid",
          "name": "Thyroid cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "COL3A1": {
    "table": {
      "caption": "Arterial, bowel, and pregnancy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "first-complication",
          "name": "First major complication (arterial, bowel, or organ rupture)",
          "women": {
            "risk": ">80%",
            "relative": "Not established",
            "horizon": "By age 40 · clinical cohort",
            "citations": {
              "risk": [
                "col3a1Pepin2000"
              ]
            }
          },
          "men": {
            "risk": ">80%",
            "relative": "Not established",
            "horizon": "By age 40 · clinical cohort",
            "citations": {
              "risk": [
                "col3a1Pepin2000"
              ]
            }
          }
        },
        {
          "id": "arterial-lesion",
          "name": "Arterial aneurysm, dissection, or rupture, any site",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "aortic-iliac",
          "name": "Aortic, iliac, or visceral artery disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cervical",
          "name": "Cervical or other supra-aortic artery lesion",
          "women": {
            "risk": "42%",
            "relative": "Not established",
            "horizon": "By age 40 · clinical cohort",
            "citations": {
              "risk": [
                "col3a1Cervical"
              ]
            }
          },
          "men": {
            "risk": "42%",
            "relative": "Not established",
            "horizon": "By age 40 · clinical cohort",
            "citations": {
              "risk": [
                "col3a1Cervical"
              ]
            }
          }
        },
        {
          "id": "colon",
          "name": "Colonic perforation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lung",
          "name": "Pneumothorax, hemothorax, or hemoptysis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pregnancy-death",
          "name": "Pregnancy-related death, per delivery",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "uterine",
          "name": "Uterine rupture, per delivery",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "death",
          "name": "Death from any cause",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "COL5A1": {
    "table": {
      "caption": "Skin, joint, and cardiovascular features",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "scarring",
          "name": "Widened atrophic scarring",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hyperextensibility",
          "name": "Skin hyperextensibility",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "bruising",
          "name": "Easy bruising",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hypermobility",
          "name": "Generalized joint hypermobility",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dislocation",
          "name": "Joint subluxation or dislocation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mvp",
          "name": "Mitral valve prolapse",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "aortic-root",
          "name": "Aortic root dilation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arterial",
          "name": "Arterial dissection, aneurysm, or rupture",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "COL5A2": {
    "table": {
      "caption": "Skin, joint, and cardiovascular features",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "scarring",
          "name": "Widened atrophic scarring",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hyperextensibility",
          "name": "Skin hyperextensibility",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "bruising",
          "name": "Easy bruising",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hypermobility",
          "name": "Generalized joint hypermobility",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dislocation",
          "name": "Joint subluxation or dislocation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mvp",
          "name": "Mitral valve prolapse",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "aortic-root",
          "name": "Aortic root dilation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arterial",
          "name": "Arterial dissection, aneurysm, or rupture",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CRYAB": {
    "table": {
      "caption": "Muscle, heart, eye, and nerve risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "mfm",
          "name": "Myofibrillar myopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "rcm",
          "name": "Restrictive cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cataract",
          "name": "Cataract, pediatric onset",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "neuropathy",
          "name": "Axonal sensorimotor neuropathy (CMT2)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "CSRP3": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "38%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "csrp3Topriceanu"
              ]
            }
          },
          "men": {
            "risk": "38%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "csrp3Topriceanu"
              ]
            }
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy (ClinGen Limited)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "pen"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "DES": {
    "table": {
      "caption": "Cardiac and muscle risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any-cardiac",
          "name": "Any cardiac involvement (cardiomyopathy or major cardiac event)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cardiomyopathy",
          "name": "Cardiomyopathy, any type",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "conduction",
          "name": "Conduction disease (mostly AV block needing a device)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "heart-failure",
          "name": "Heart failure event (hospitalization, LVAD or transplant, or death)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "sustained-va",
          "name": "Sustained ventricular arrhythmia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "atrial-fibrillation",
          "name": "Atrial fibrillation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "skeletal",
          "name": "Skeletal muscle involvement",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "DICER1": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any-neoplasm",
          "name": "Any DICER1-related tumor, benign or malignant",
          "women": {
            "risk": "26.5%",
            "relative": "Not established",
            "horizon": "By age 50",
            "citations": {
              "risk": [
                "dicer1Stewart"
              ]
            }
          },
          "men": {
            "risk": "10.2%",
            "relative": "Not established",
            "horizon": "By age 50",
            "citations": {
              "risk": [
                "dicer1Stewart"
              ]
            }
          }
        },
        {
          "id": "goiter",
          "name": "Multinodular goiter or thyroidectomy",
          "women": {
            "risk": "75%",
            "relative": "9.4×",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "dicer1Khan"
              ],
              "relative": [
                "dicer1Khan"
              ]
            }
          },
          "men": {
            "risk": "17%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "dicer1Khan"
              ]
            }
          }
        },
        {
          "id": "thyroid-cancer",
          "name": "Differentiated thyroid cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ovarian-scst",
          "name": "Ovarian Sertoli-Leydig cell and other sex cord-stromal tumors",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "cervical-erms",
          "name": "Embryonal rhabdomyosarcoma of the cervix",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "lung",
          "name": "Lung cysts and pleuropulmonary blastoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "childhood-other",
          "name": "Other childhood tumors: kidney, eye, pituitary, pineal, nasal",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Comparison basis",
          "rows": [
            {
              "text": "The comparison is with non-carrier family controls in the same study. These are descriptive probability comparisons, not adjusted study effects. Multinodular goiter or thyroidectomy (women): 75% divided by 8% (by age 40)."
            }
          ],
          "sources": [
            "dicer1Khan"
          ]
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "DMD": {
    "table": {
      "caption": "Cardiac and muscle risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "cardiomyopathy",
          "name": "Cardiac involvement",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lv-dilation",
          "name": "Left ventricular dilation without cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "fibrosis",
          "name": "Myocardial fibrosis on cardiac MRI",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "weakness",
          "name": "Skeletal muscle weakness",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ambulation",
          "name": "Loss of independent walking",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "DSC2": {
    "table": {
      "caption": "Arrhythmogenic cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "acm-dsc2",
          "name": "Arrhythmogenic cardiomyopathy, DSC2 single copy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arvc-pooled-rel",
          "name": "Definite ARVC, any ARVC gene (pooled)",
          "women": {
            "risk": "2%",
            "relative": "Not established",
            "horizon": "At assessment · carriers",
            "citations": {
              "risk": [
                "dsc2Carruth"
              ]
            }
          },
          "men": {
            "risk": "2%",
            "relative": "Not established",
            "horizon": "At assessment · carriers",
            "citations": {
              "risk": [
                "dsc2Carruth"
              ]
            }
          }
        },
        {
          "id": "va-pooled-rel",
          "name": "Sustained ventricular arrhythmia, any ARVC gene (pooled)",
          "women": {
            "risk": "11%",
            "relative": "Not established",
            "horizon": "At assessment · carriers",
            "citations": {
              "risk": [
                "dsc2Groeneweg"
              ]
            }
          },
          "men": {
            "risk": "11%",
            "relative": "Not established",
            "horizon": "At assessment · carriers",
            "citations": {
              "risk": [
                "dsc2Groeneweg"
              ]
            }
          }
        },
        {
          "id": "va-pooled",
          "name": "Ventricular arrhythmia diagnosis, any ARVC gene (pooled)",
          "women": {
            "risk": "1.7%",
            "relative": "Not established",
            "horizon": "At assessment · ARVC genes pooled",
            "citations": {
              "risk": [
                "dsc2Bourfiss"
              ]
            }
          },
          "men": {
            "risk": "1.7%",
            "relative": "Not established",
            "horizon": "At assessment · ARVC genes pooled",
            "citations": {
              "risk": [
                "dsc2Bourfiss"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "unsel",
        "rel"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "DSG2": {
    "table": {
      "caption": "Arrhythmogenic cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "acm",
          "name": "Arrhythmogenic cardiomyopathy phenotype",
          "women": {
            "risk": "42%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "dsg2Pinci"
              ]
            }
          },
          "men": {
            "risk": "42%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "dsg2Pinci"
              ]
            }
          }
        },
        {
          "id": "sustained-va",
          "name": "Sustained ventricular arrhythmia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lv",
          "name": "Left ventricular involvement",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "va-pooled",
          "name": "Ventricular arrhythmia diagnosis, any ARVC gene (pooled)",
          "women": {
            "risk": "1.7%",
            "relative": "Not established",
            "horizon": "At assessment · ARVC genes pooled",
            "citations": {
              "risk": [
                "dsg2Bourfiss"
              ]
            }
          },
          "men": {
            "risk": "1.7%",
            "relative": "Not established",
            "horizon": "At assessment · ARVC genes pooled",
            "citations": {
              "risk": [
                "dsg2Bourfiss"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "unsel",
        "rel"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "DSP": {
    "table": {
      "caption": "Arrhythmogenic cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any-cm",
          "name": "Any DSP cardiomyopathy (ARVC, dilated, or non-dilated LV)",
          "women": {
            "risk": "6.8%",
            "relative": "Not established",
            "horizon": "At assessment · population carriers",
            "citations": {
              "risk": [
                "dspGurumoorthi"
              ]
            }
          },
          "men": {
            "risk": "6.8%",
            "relative": "Not established",
            "horizon": "At assessment · population carriers",
            "citations": {
              "risk": [
                "dspGurumoorthi"
              ]
            }
          }
        },
        {
          "id": "definite-arvc",
          "name": "Definite ARVC (2010 Task Force Criteria)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "sustained-va",
          "name": "Sustained ventricular arrhythmia or sudden cardiac death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "injury",
          "name": "Myocarditis-like myocardial injury episode",
          "women": {
            "risk": "4.5%",
            "relative": "Not established",
            "horizon": "At assessment · population carriers",
            "citations": {
              "risk": [
                "dspGurumoorthi"
              ]
            }
          },
          "men": {
            "risk": "4.5%",
            "relative": "Not established",
            "horizon": "At assessment · population carriers",
            "citations": {
              "risk": [
                "dspGurumoorthi"
              ]
            }
          }
        },
        {
          "id": "hf",
          "name": "Heart failure hospitalization",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "va-pooled",
          "name": "Ventricular arrhythmia diagnosis, any ARVC gene (pooled)",
          "women": {
            "risk": "1.7%",
            "relative": "Not established",
            "horizon": "At assessment · ARVC genes pooled",
            "citations": {
              "risk": [
                "dspBourfiss"
              ]
            }
          },
          "men": {
            "risk": "1.7%",
            "relative": "Not established",
            "horizon": "At assessment · ARVC genes pooled",
            "citations": {
              "risk": [
                "dspBourfiss"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "unsel"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "EGFR": {
    "table": {
      "caption": "Lung cancer risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "lung",
          "name": "Lung cancer, activating variant carriers",
          "women": {
            "risk": "52%",
            "relative": "Not established",
            "horizon": "By age 60 · ascertained families",
            "citations": {
              "risk": [
                "egfrOxnard"
              ]
            }
          },
          "men": {
            "risk": "52%",
            "relative": "Not established",
            "horizon": "By age 60 · ascertained families",
            "citations": {
              "risk": [
                "egfrOxnard"
              ]
            }
          }
        },
        {
          "id": "lung-never",
          "name": "Lung cancer, never smokers",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lung-ever",
          "name": "Lung cancer, ever smokers",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "EMD": {
    "table": {
      "caption": "Cardiac and muscle risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any-cardiac",
          "name": "Any cardiac disease",
          "women": {
            "risk": "43%",
            "relative": "Not established",
            "horizon": "At last follow-up · carrier relatives",
            "citations": {
              "risk": [
                "emdCannie"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "af",
          "name": "Atrial fibrillation or flutter",
          "women": {
            "risk": "24%",
            "relative": "Not established",
            "horizon": "At last follow-up · carrier relatives",
            "citations": {
              "risk": [
                "emdCannie"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "conduction",
          "name": "Conduction disease needing pacing",
          "women": {
            "risk": "10%",
            "relative": "Not established",
            "horizon": "At last follow-up · carrier relatives",
            "citations": {
              "risk": [
                "emdCannie"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lvsd",
          "name": "Left ventricular systolic dysfunction",
          "women": {
            "risk": "14%",
            "relative": "Not established",
            "horizon": "At last follow-up · carrier relatives",
            "citations": {
              "risk": [
                "emdCannie"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mva",
          "name": "Malignant ventricular arrhythmia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "eshf",
          "name": "End-stage heart failure",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "stroke",
          "name": "Stroke",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "neuromuscular",
          "name": "Contractures or muscle weakness",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The age or assessment context under each number applies to that estimate. Family and clinical cohorts can overestimate risk for a person found by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "ENG": {
    "table": {
      "caption": "Bleeding and vascular malformation frequency",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "epistaxis",
          "name": "Recurrent nosebleeds",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "telangiectasia",
          "name": "Mucocutaneous telangiectasia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pavm",
          "name": "Pulmonary AVM",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "brain",
          "name": "Brain vascular malformation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver",
          "name": "Liver vascular malformation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gi",
          "name": "GI vascular malformation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "spinal",
          "name": "Spinal AVM",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pah",
          "name": "Pulmonary arterial hypertension",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "EPCAM": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "74%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "epcamKempers"
              ]
            }
          },
          "men": {
            "risk": "75%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "epcamKempers"
              ]
            }
          }
        },
        {
          "id": "endometrial",
          "name": "Endometrial cancer",
          "women": {
            "risk": "12%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "epcamKempers"
              ]
            }
          },
          "men": null
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "small-bowel",
          "name": "Small bowel cancer, including duodenum",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "kidney-ureter",
          "name": "Kidney and ureter cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "bladder",
          "name": "Bladder cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "biliary",
          "name": "Biliary tract cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "brain",
          "name": "Brain tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "sebaceous",
          "name": "Sebaceous skin tumors",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "F11": {
    "table": {
      "caption": "Bleeding risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "bleeding",
          "name": "Bleeding tendency on history",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "surgery",
          "name": "Excessive bleeding after surgery",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hmb",
          "name": "Heavy menstrual bleeding",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "pph",
          "name": "Postpartum hemorrhage",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "cvd",
          "name": "Cardiovascular events (lower risk)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "vte",
          "name": "Venous thromboembolism (lower risk)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "F2": {
    "table": {
      "caption": "Venous thromboembolism risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "first-vte",
          "name": "First VTE, per year",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "recurrence",
          "name": "Recurrent VTE after a first VTE, per year off anticoagulation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pregnancy-fh",
          "name": "Pregnancy-associated VTE, per pregnancy, family history of VTE",
          "women": {
            "risk": "1.0%",
            "relative": "2.0×",
            "horizon": "Per pregnancy",
            "citations": {
              "risk": [
                "f2Croles2017"
              ],
              "relative": [
                "f2Croles2017"
              ]
            }
          },
          "men": null
        },
        {
          "id": "pregnancy-nofh",
          "name": "Pregnancy-associated VTE, per pregnancy, no family history",
          "women": {
            "risk": "0.8%",
            "relative": "8.0×",
            "horizon": "Per pregnancy",
            "citations": {
              "risk": [
                "f2Croles2017"
              ],
              "relative": [
                "f2Croles2017"
              ]
            }
          },
          "men": null
        },
        {
          "id": "coc",
          "name": "VTE during combined oral contraceptive use, per year",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "hrt",
          "name": "VTE during oral menopausal hormone therapy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Comparison basis",
          "rows": [
            {
              "text": "The comparison is with non-carriers in the corresponding family-study or non-family-study group of the meta-analysis. These are descriptive probability comparisons, not adjusted study effects. Pregnancy-associated VTE, per pregnancy, family history of VTE (women): 1.0% divided by 0.5% (per pregnancy). Pregnancy-associated VTE, per pregnancy, no family history (women): 0.8% divided by 0.1% (per pregnancy)."
            }
          ],
          "sources": [
            "f2Croles2017"
          ]
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "first-vte",
        "recurrence",
        "coc"
      ],
      "unmapped": []
    }
  },
  "F5": {
    "table": {
      "caption": "Venous thromboembolism risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "first-vte",
          "name": "First VTE, per year",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "recurrence",
          "name": "Recurrent VTE after a first VTE, per year off anticoagulation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pregnancy-fh",
          "name": "Pregnancy-associated VTE, per pregnancy, family history of VTE",
          "women": {
            "risk": "2.4%",
            "relative": "4.8×",
            "horizon": "Per pregnancy",
            "citations": {
              "risk": [
                "f5Croles2017"
              ],
              "relative": [
                "f5Croles2017"
              ]
            }
          },
          "men": null
        },
        {
          "id": "pregnancy-nofh",
          "name": "Pregnancy-associated VTE, per pregnancy, no family history",
          "women": {
            "risk": "0.4%",
            "relative": "4.0×",
            "horizon": "Per pregnancy",
            "citations": {
              "risk": [
                "f5Croles2017"
              ],
              "relative": [
                "f5Croles2017"
              ]
            }
          },
          "men": null
        },
        {
          "id": "coc",
          "name": "VTE during combined oral contraceptive use, per year",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "hrt",
          "name": "VTE during oral menopausal hormone therapy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Comparison basis",
          "rows": [
            {
              "text": "The comparison is with non-carriers in the corresponding family-study or non-family-study group of the meta-analysis. These are descriptive probability comparisons, not adjusted study effects. Pregnancy-associated VTE, per pregnancy, family history of VTE (women): 2.4% divided by 0.5% (per pregnancy). Pregnancy-associated VTE, per pregnancy, no family history (women): 0.4% divided by 0.1% (per pregnancy)."
            }
          ],
          "sources": [
            "f5Croles2017"
          ]
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "first-vte",
        "recurrence",
        "coc"
      ],
      "unmapped": []
    }
  },
  "F9": {
    "table": {
      "caption": "Bleeding risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "low-fix",
          "name": "Hemophilia B (factor IX below 40 IU/dL)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pph-primary",
          "name": "Primary postpartum hemorrhage",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "pph-secondary",
          "name": "Secondary postpartum hemorrhage",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "hmb",
          "name": "Heavy menstrual bleeding",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "joint",
          "name": "Joint bleeding",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "inhibitor",
          "name": "Factor IX inhibitor after treatment",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "thrombosis",
          "name": "Venous thrombosis with factor IX Padua",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "FBN1": {
    "table": {
      "caption": "Aortic, valve, and eye risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "aortic-dilation",
          "name": "Aortic root or ascending aorta dilation",
          "women": {
            "risk": "96%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "fbn1Detaint"
              ]
            }
          },
          "men": {
            "risk": "96%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "fbn1Detaint"
              ]
            }
          }
        },
        {
          "id": "aortic-event",
          "name": "Aortic dissection or preventive aortic surgery",
          "women": {
            "risk": "74%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "fbn1Detaint"
              ]
            }
          },
          "men": {
            "risk": "74%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "fbn1Detaint"
              ]
            }
          }
        },
        {
          "id": "ascending-dissection",
          "name": "Ascending aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ectopia-lentis",
          "name": "Ectopia lentis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mitral-prolapse",
          "name": "Mitral valve prolapse",
          "women": {
            "risk": "77%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "fbn1Detaint"
              ]
            }
          },
          "men": {
            "risk": "77%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "fbn1Detaint"
              ]
            }
          }
        },
        {
          "id": "dural-ectasia",
          "name": "Dural ectasia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "retinal-detachment",
          "name": "Retinal detachment",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "FH": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "rcc",
          "name": "Kidney cancer (FH-deficient renal cell carcinoma)",
          "women": {
            "risk": "7.3%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "fhKaiser"
              ]
            }
          },
          "men": {
            "risk": "7.3%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "fhKaiser"
              ]
            }
          }
        },
        {
          "id": "uterine",
          "name": "Uterine leiomyomas (fibroids)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "cutaneous",
          "name": "Cutaneous leiomyomas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ppgl",
          "name": "Pheochromocytoma or paraganglioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "FHL1": {
    "table": {
      "caption": "Cardiac and muscle findings",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any-cardiac",
          "name": "Any cardiac abnormality",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lvh",
          "name": "Left ventricular hypertrophy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "af",
          "name": "Atrial fibrillation or flutter",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "va",
          "name": "Ventricular tachycardia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "conduction",
          "name": "Conduction disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "transplant",
          "name": "Heart transplantation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "muscle",
          "name": "Skeletal muscle involvement",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "FLCN": {
    "table": {
      "caption": "Kidney, lung, and skin risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "renal",
          "name": "Kidney tumors",
          "women": {
            "risk": "21%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "flcnPenetrance"
              ]
            }
          },
          "men": {
            "risk": "19%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "flcnPenetrance"
              ]
            }
          }
        },
        {
          "id": "lung",
          "name": "Lung cysts or pneumothorax",
          "women": {
            "risk": "82%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "flcnPenetrance"
              ]
            }
          },
          "men": {
            "risk": "87%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "flcnPenetrance"
              ]
            }
          }
        },
        {
          "id": "pneumothorax",
          "name": "Spontaneous pneumothorax",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "skin",
          "name": "Fibrofolliculomas and related skin lesions",
          "women": {
            "risk": "78%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "flcnPenetrance"
              ]
            }
          },
          "men": {
            "risk": "87%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "flcnPenetrance"
              ]
            }
          }
        },
        {
          "id": "polyps",
          "name": "Colon polyps",
          "women": {
            "risk": "32%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "flcnPenetrance"
              ]
            }
          },
          "men": {
            "risk": "21%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "flcnPenetrance"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "FLNC": {
    "table": {
      "caption": "Cardiac and muscle risk by variant type",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "tv-cardiomyopathy",
          "name": "Truncating: dilated or arrhythmogenic left ventricular cardiomyopathy",
          "women": {
            "risk": ">97%",
            "relative": "Not established",
            "horizon": "Among carriers older than 40 · families",
            "citations": {
              "risk": [
                "flncOrtizGenga"
              ]
            }
          },
          "men": {
            "risk": ">97%",
            "relative": "Not established",
            "horizon": "Among carriers older than 40 · families",
            "citations": {
              "risk": [
                "flncOrtizGenga"
              ]
            }
          }
        },
        {
          "id": "tv-scd-all",
          "name": "Truncating: sudden death or major ventricular arrhythmia, all carriers",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "tv-scd-negative",
          "name": "Truncating: sudden death or major ventricular arrhythmia, phenotype-negative carriers",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ms-hcm",
          "name": "Missense or in-frame: hypertrophic cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ms-rcm",
          "name": "Missense or in-frame: restrictive cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mfm",
          "name": "Myofibrillar myopathy (skeletal muscle)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The age or assessment context under each number applies to that estimate. Family and clinical cohorts can overestimate risk for a person found by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "G6PD": {
    "table": {
      "caption": "Hemolysis and laboratory risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "phenotype",
          "name": "G6PD-deficient phenotype",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "primaquine",
          "name": "Clinically significant hemolysis on 14-day primaquine",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "acute",
          "name": "Acute hemolysis after other drugs, fava beans, or infection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cnsha",
          "name": "Chronic hemolytic anemia (class A variants)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hba1c",
          "name": "Diabetes missed by HbA1c screening",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "GAA": {
    "table": {
      "caption": "Late-onset Pompe disease features",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "weakness",
          "name": "Progressive proximal limb weakness",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "fvc",
          "name": "Reduced forced vital capacity",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ventilation",
          "name": "Respiratory support",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "wheelchair",
          "name": "Wheelchair use",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arrhythmia",
          "name": "Supraventricular or ventricular tachyarrhythmia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dysphagia",
          "name": "Dysphagia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "bone",
          "name": "Low bone mineral density",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "intracranial",
          "name": "Intracranial arterial abnormalities",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "death",
          "name": "Death without enzyme replacement",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "GCH1": {
    "table": {
      "caption": "Movement disorder risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "drd",
          "name": "Dopa-responsive dystonia",
          "women": {
            "risk": "87–100%",
            "relative": "Not established",
            "horizon": "At assessment · family carriers",
            "citations": {
              "risk": [
                "gch1GeneReviews"
              ]
            }
          },
          "men": {
            "risk": "35–55%",
            "relative": "Not established",
            "horizon": "At assessment · family carriers",
            "citations": {
              "risk": [
                "gch1GeneReviews"
              ]
            }
          }
        },
        {
          "id": "pd",
          "name": "Parkinson disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "psychiatric",
          "name": "Depression, anxiety, or other psychiatric disorder",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "GDF2": {
    "table": {
      "caption": "Pulmonary hypertension and vascular findings",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "pah",
          "name": "Pulmonary arterial hypertension",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "epistaxis",
          "name": "Recurrent nosebleeds",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "telangiectasia",
          "name": "Telangiectasia or capillary lesions",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pavm",
          "name": "Pulmonary AVM",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "brain-liver",
          "name": "Brain or liver vascular malformation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "GLA": {
    "table": {
      "caption": "Fabry disease features",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "pain",
          "name": "Neuropathic pain",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "proteinuria",
          "name": "Proteinuria",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "renal",
          "name": "Kidney disease progression",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "eskd",
          "name": "Kidney failure (dialysis or transplant)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lvh",
          "name": "Left ventricular hypertrophy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cardiac-event",
          "name": "Cardiovascular event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "n215s",
          "name": "Severe cardiac event, p.Asn215Ser variant",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "stroke",
          "name": "Stroke or TIA",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gi",
          "name": "Gastrointestinal symptoms",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "microalbuminuria",
          "name": "Microalbuminuria in genotype-first adults",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "GREM1": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "polyps",
          "name": "Mixed colorectal polyposis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "extracolonic",
          "name": "Extracolonic tumors",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "HAMP": {
    "table": {
      "caption": "Iron overload and organ involvement",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "onset",
          "name": "Onset at or before age 30 years",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hypogonadism",
          "name": "Hypogonadism",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cardiomyopathy",
          "name": "Cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "diabetes",
          "name": "Glucose intolerance or diabetes",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver",
          "name": "Liver fibrosis or cirrhosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver-cancer",
          "name": "Primary liver cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "HCN4": {
    "table": {
      "caption": "Sinus node and associated cardiac risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "sss",
          "name": "Sick sinus syndrome or sinus bradycardia (diagnosis)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pacemaker",
          "name": "Pacemaker implantation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "af",
          "name": "Atrial fibrillation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lvnc",
          "name": "Left ventricular noncompaction",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "aorta",
          "name": "Ascending aortic dilation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "HFE": {
    "table": {
      "caption": "Iron overload risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "biochemical",
          "name": "Biochemical iron overload",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "iron-disease",
          "name": "Iron overload-related disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "diagnosed",
          "name": "Diagnosed hemochromatosis",
          "women": {
            "risk": "40.5%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ]
            }
          },
          "men": {
            "risk": "56.4%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ]
            }
          }
        },
        {
          "id": "fibrosis",
          "name": "Liver fibrosis or cirrhosis",
          "women": {
            "risk": "1.9%",
            "relative": "2.4×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ],
              "relative": [
                "hfeLucas"
              ]
            }
          },
          "men": {
            "risk": "7.7%",
            "relative": "5.9×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ],
              "relative": [
                "hfeLucas"
              ]
            }
          }
        },
        {
          "id": "liver-cancer",
          "name": "Primary liver cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "5.5%",
            "relative": "6.9×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ],
              "relative": [
                "hfeLucas"
              ]
            }
          }
        },
        {
          "id": "osteoarthritis",
          "name": "Osteoarthritis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "joint-replacement",
          "name": "Joint replacement",
          "women": {
            "risk": "23.2%",
            "relative": "1.1×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ],
              "relative": [
                "hfeLucas"
              ]
            }
          },
          "men": {
            "risk": "27.9%",
            "relative": "1.6×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ],
              "relative": [
                "hfeLucas"
              ]
            }
          }
        },
        {
          "id": "osteoporosis",
          "name": "Osteoporosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "diabetes",
          "name": "Diabetes",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "23.5%",
            "relative": "1.2×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ],
              "relative": [
                "hfeLucas"
              ]
            }
          }
        },
        {
          "id": "death",
          "name": "Death from any cause",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "33.1%",
            "relative": "1.3×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ],
              "relative": [
                "hfeLucas"
              ]
            }
          }
        },
        {
          "id": "brain",
          "name": "Dementia, delirium, or Parkinson’s disease",
          "women": {
            "risk": "8.6%",
            "relative": "1.2×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ],
              "relative": [
                "hfeLucas"
              ]
            }
          },
          "men": {
            "risk": "16.4%",
            "relative": "1.6×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hfeLucas"
              ],
              "relative": [
                "hfeLucas"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Comparison basis",
          "rows": [
            {
              "text": "The comparison is with UK Biobank participants without the common HFE p.C282Y and p.H63D variants. These are descriptive probability comparisons, not adjusted study effects. Liver fibrosis or cirrhosis (women): 1.9% divided by 0.8% (by age 80). Liver fibrosis or cirrhosis (men): 7.7% divided by 1.3% (by age 80). Primary liver cancer (men): 5.5% divided by 0.8% (by age 80). Joint replacement (women): 23.2% divided by 21.1% (by age 80). Joint replacement (men): 27.9% divided by 17.1% (by age 80). Diabetes (men): 23.5% divided by 19.1% (by age 80). Death from any cause (men): 33.1% divided by 25.4% (by age 80). Dementia, delirium, or Parkinson’s disease (women): 8.6% divided by 7.4% (by age 80). Dementia, delirium, or Parkinson’s disease (men): 16.4% divided by 10% (by age 80)."
            }
          ],
          "sources": [
            "hfeLucas"
          ]
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "HJV": {
    "table": {
      "caption": "Iron overload and organ involvement",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "onset",
          "name": "Onset at or before age 30 years",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hypogonadism",
          "name": "Hypogonadism",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "fibrosis",
          "name": "Liver fibrosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cardiomyopathy",
          "name": "Cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "diabetes",
          "name": "Glucose intolerance or diabetes",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arthropathy",
          "name": "Arthropathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cirrhosis",
          "name": "Cirrhosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver-cancer",
          "name": "Primary liver cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "death",
          "name": "Death during reported follow-up",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "HMBS": {
    "table": {
      "caption": "Porphyria attack and long-term risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "attack-population",
          "name": "Acute attack, carriers in the general population",
          "women": {
            "risk": "0.5–1%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "hmbsLenglet"
              ]
            }
          },
          "men": {
            "risk": "0.5–1%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "hmbsLenglet"
              ]
            }
          }
        },
        {
          "id": "attack-family",
          "name": "Acute symptoms, carriers in families with AIP",
          "women": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "hmbsBaumann"
              ]
            }
          },
          "men": {
            "risk": "17%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "hmbsBaumann"
              ]
            }
          }
        },
        {
          "id": "liver-cancer",
          "name": "Primary liver cancer, diagnosed AIP",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver-cancer-latent",
          "name": "Primary liver cancer, urine PBG never raised",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ckd",
          "name": "Chronic kidney disease, diagnosed AIP",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hypertension",
          "name": "Hypertension, diagnosed AIP",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "kidney-cancer",
          "name": "Kidney cancer, diagnosed acute hepatic porphyria",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "liver-cancer",
        "ckd",
        "hypertension",
        "kidney-cancer"
      ],
      "unmapped": []
    }
  },
  "HNF1A": {
    "table": {
      "caption": "Diabetes and liver risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "diabetes-40",
          "name": "Diabetes by age 40 years",
          "women": {
            "risk": "32–49%",
            "relative": "Not established",
            "horizon": "By age 40 · unselected carriers",
            "citations": {
              "risk": [
                "hnf1aMirshahi"
              ]
            }
          },
          "men": {
            "risk": "32–49%",
            "relative": "Not established",
            "horizon": "By age 40 · unselected carriers",
            "citations": {
              "risk": [
                "hnf1aMirshahi"
              ]
            }
          }
        },
        {
          "id": "diabetes-55",
          "name": "Diabetes by age 55 years",
          "women": {
            "risk": "96%",
            "relative": "Not established",
            "horizon": "By age 55 · family study",
            "citations": {
              "risk": [
                "hnf1aIspad"
              ]
            }
          },
          "men": {
            "risk": "96%",
            "relative": "Not established",
            "horizon": "By age 55 · family study",
            "citations": {
              "risk": [
                "hnf1aIspad"
              ]
            }
          }
        },
        {
          "id": "adenoma",
          "name": "Liver adenomatosis found on screening",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cv-death",
          "name": "Cardiovascular death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "unsel",
        "referred"
      ],
      "excludedRows": [
        "adenoma"
      ],
      "unmapped": []
    }
  },
  "HNF1B": {
    "table": {
      "caption": "Kidney, metabolic, and other risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "kidney-structure",
          "name": "Kidney structural abnormality (cysts, dysplasia, small or single kidney)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ckd",
          "name": "Chronic kidney disease stage 3–4",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "kidney-failure",
          "name": "Kidney failure",
          "women": {
            "risk": "10%",
            "relative": "Not established",
            "horizon": "At assessment · deletion carriers",
            "citations": {
              "risk": [
                "hnf1bCannon"
              ]
            }
          },
          "men": {
            "risk": "10%",
            "relative": "Not established",
            "horizon": "At assessment · deletion carriers",
            "citations": {
              "risk": [
                "hnf1bCannon"
              ]
            }
          }
        },
        {
          "id": "diabetes",
          "name": "Diabetes",
          "women": {
            "risk": "60%",
            "relative": "Not established",
            "horizon": "At assessment · deletion carriers",
            "citations": {
              "risk": [
                "hnf1bCannon"
              ]
            }
          },
          "men": {
            "risk": "60%",
            "relative": "Not established",
            "horizon": "At assessment · deletion carriers",
            "citations": {
              "risk": [
                "hnf1bCannon"
              ]
            }
          }
        },
        {
          "id": "magnesium",
          "name": "Hypomagnesemia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "exocrine",
          "name": "Exocrine pancreatic dysfunction",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver",
          "name": "Abnormal liver tests",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "genital-women",
          "name": "Genital tract malformation in women (uterus, vagina)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "genital-men",
          "name": "Genital tract malformation in men (epididymis, vas deferens)",
          "women": null,
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "neuro",
          "name": "Neurodevelopmental disorder (17q12 whole-gene deletion only)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "unsel"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "HOXB13": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "33–60%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "hoxb13Karlsson",
                "hoxb13MacInnis"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "JUP": {
    "table": {
      "caption": "Cardiac findings with one affected copy",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "minor-changes",
          "name": "Minor ECG or echocardiographic changes",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arvc",
          "name": "Clinically significant ARVC",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "KCNE1": {
    "table": {
      "caption": "QT and arrhythmia risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "qtc",
          "name": "QTc above 460 ms on first ECG",
          "women": {
            "risk": "20.7%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "kcne1Roberts"
              ]
            }
          },
          "men": {
            "risk": "20.7%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "kcne1Roberts"
              ]
            }
          }
        },
        {
          "id": "event",
          "name": "Definite arrhythmic event",
          "women": {
            "risk": "1.4%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "kcne1Roberts"
              ]
            }
          },
          "men": {
            "risk": "1.4%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "kcne1Roberts"
              ]
            }
          }
        },
        {
          "id": "dilqts",
          "name": "Drug-induced torsades de pointes (p.Asp85Asn only)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "KCNH2": {
    "table": {
      "caption": "Arrhythmia risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "first-event",
          "name": "First cardiac event (syncope, cardiac arrest, or sudden death)",
          "women": {
            "risk": "46%",
            "relative": "Not established",
            "horizon": "By age 40 · before therapy",
            "citations": {
              "risk": [
                "kcnh2Priori"
              ]
            }
          },
          "men": {
            "risk": "46%",
            "relative": "Not established",
            "horizon": "By age 40 · before therapy",
            "citations": {
              "risk": [
                "kcnh2Priori"
              ]
            }
          }
        },
        {
          "id": "arrest",
          "name": "Cardiac arrest or sudden death",
          "women": {
            "risk": "26%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "kcnh2Migdalovich"
              ]
            }
          },
          "men": {
            "risk": "14%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "kcnh2Migdalovich"
              ]
            }
          }
        },
        {
          "id": "arrest-normal-qtc",
          "name": "Cardiac arrest or sudden death, QTc 440 ms or less (KCNQ1, KCNH2, and SCN5A pooled) (LQT1–3 pooled)",
          "women": {
            "risk": "4%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "kcnh2Goldenberg"
              ]
            }
          },
          "men": {
            "risk": "4%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "kcnh2Goldenberg"
              ]
            }
          }
        },
        {
          "id": "postpartum",
          "name": "Cardiac event after childbirth",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "KCNJ2": {
    "table": {
      "caption": "Arrhythmia and muscle risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "lae",
          "name": "Life-threatening arrhythmic event",
          "women": {
            "risk": "7.9%",
            "relative": "Not established",
            "horizon": "5-year follow-up · carriers",
            "citations": {
              "risk": [
                "kcnj2Mazzanti"
              ]
            }
          },
          "men": {
            "risk": "7.9%",
            "relative": "Not established",
            "horizon": "5-year follow-up · carriers",
            "citations": {
              "risk": [
                "kcnj2Mazzanti"
              ]
            }
          }
        },
        {
          "id": "arrest",
          "name": "Cardiac arrest, index patients",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "syncope",
          "name": "Syncope",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "va",
          "name": "Ventricular arrhythmia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "tu",
          "name": "Characteristic T–U wave pattern on ECG",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "paralysis",
          "name": "Periodic paralysis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dysmorphic",
          "name": "Dysmorphic features",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "sqts",
          "name": "Short QT syndrome (gain-of-function variants only)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "KCNQ1": {
    "table": {
      "caption": "Arrhythmia risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "first-event",
          "name": "First cardiac event (syncope, cardiac arrest, or sudden death)",
          "women": {
            "risk": "30%",
            "relative": "Not established",
            "horizon": "By age 40 · before therapy",
            "citations": {
              "risk": [
                "kcnq1Priori"
              ]
            }
          },
          "men": {
            "risk": "30%",
            "relative": "Not established",
            "horizon": "By age 40 · before therapy",
            "citations": {
              "risk": [
                "kcnq1Priori"
              ]
            }
          }
        },
        {
          "id": "arrest",
          "name": "Cardiac arrest or sudden death",
          "women": {
            "risk": "10%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "kcnq1Priori"
              ]
            }
          },
          "men": {
            "risk": "10%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "kcnq1Priori"
              ]
            }
          }
        },
        {
          "id": "arrest-normal-qtc",
          "name": "Cardiac arrest or sudden death, QTc 440 ms or less (LQT1–3 pooled)",
          "women": {
            "risk": "4%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "kcnq1Goldenberg"
              ]
            }
          },
          "men": {
            "risk": "4%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "kcnq1Goldenberg"
              ]
            }
          }
        },
        {
          "id": "qt-drug",
          "name": "Cardiac arrest on a QT-prolonging drug, before beta-blockers",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "KIT": {
    "table": {
      "caption": "Tumor and feature frequency",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "gist",
          "name": "Gastrointestinal stromal tumor, any",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "multifocal",
          "name": "Multifocal GIST at diagnosis, among patients with GIST",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pigment",
          "name": "Skin hyperpigmentation, lentigines, or nevi",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dysphagia",
          "name": "Dysphagia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mastocytosis",
          "name": "Systemic mastocytosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cutaneous-mast",
          "name": "Urticaria pigmentosa or cutaneous mastocytosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "LAMP2": {
    "table": {
      "caption": "Cardiac and extracardiac risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy pattern",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy pattern",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "conduction",
          "name": "Conduction abnormalities",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "preexcitation",
          "name": "Pre-excitation pattern",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hf-admission",
          "name": "First heart failure hospitalization",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "icd",
          "name": "ICD implantation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pacemaker",
          "name": "Pacemaker implantation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "transplant",
          "name": "Heart transplantation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "composite",
          "name": "Death, heart transplant, or assist device",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "death",
          "name": "Death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "myopathy",
          "name": "Skeletal myopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cognitive",
          "name": "Cognitive problems",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "eye",
          "name": "Eye abnormalities",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "LDLR": {
    "table": {
      "caption": "Coronary artery disease risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "cad-any",
          "name": "Coronary artery disease, any LDL-C",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cad-ldl190",
          "name": "Coronary artery disease, LDL-C ≥190 mg/dL",
          "women": {
            "risk": "30%",
            "relative": "Not established",
            "horizon": "By age 60 · untreated clinical FH",
            "citations": {
              "risk": [
                "ldlrActionability"
              ]
            }
          },
          "men": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "By age 50 · untreated clinical FH",
            "citations": {
              "risk": [
                "ldlrActionability"
              ]
            }
          }
        },
        {
          "id": "cad-ldl130",
          "name": "Coronary artery disease, LDL-C <130 mg/dL",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "LDLRAP1": {
    "table": {
      "caption": "Cardiovascular outcomes on treatment",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ascvd",
          "name": "Atherosclerotic cardiovascular disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "avs",
          "name": "Aortic valve stenosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "stroke",
          "name": "Stroke",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "LMNA": {
    "table": {
      "caption": "Cardiac, metabolic, and muscle risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "av-block",
          "name": "AV block or conduction disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "atrial",
          "name": "Atrial fibrillation or other atrial arrhythmia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "sustained-va",
          "name": "Sustained ventricular arrhythmia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lv-dysfunction",
          "name": "LV systolic dysfunction (LVEF 50% or less)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "end-stage-hf",
          "name": "End-stage heart failure",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lipodystrophy",
          "name": "Familial partial lipodystrophy type 2",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "muscular-dystrophy",
          "name": "Emery-Dreifuss or limb-girdle muscular dystrophy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "LZTR1": {
    "table": {
      "caption": "Tumor and syndrome risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "swn-incidental",
          "name": "Schwannomatosis, no personal or family history",
          "women": {
            "risk": "<1%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "lztr1Ern"
              ]
            }
          },
          "men": {
            "risk": "<1%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "lztr1Ern"
              ]
            }
          }
        },
        {
          "id": "swn-family",
          "name": "Schwannomatosis, family with schwannomatosis",
          "women": {
            "risk": "40–50%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "lztr1Ern"
              ]
            }
          },
          "men": {
            "risk": "40–50%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "lztr1Ern"
              ]
            }
          }
        },
        {
          "id": "vs",
          "name": "Unilateral vestibular schwannoma, in LZTR1-related schwannomatosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "noonan",
          "name": "Noonan syndrome, dominant-acting variant",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "vs"
      ],
      "unmapped": []
    }
  },
  "MAX": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ppgl",
          "name": "Pheochromocytoma or paraganglioma (any)",
          "women": {
            "risk": "73%",
            "relative": "Not established",
            "horizon": "By age 40 · family study",
            "citations": {
              "risk": [
                "maxBausch"
              ]
            }
          },
          "men": {
            "risk": "73%",
            "relative": "Not established",
            "horizon": "By age 40 · family study",
            "citations": {
              "risk": [
                "maxBausch"
              ]
            }
          }
        },
        {
          "id": "bilateral",
          "name": "Bilateral pheochromocytoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "extra-adrenal",
          "name": "Chest or abdominal paraganglioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MEFV": {
    "table": {
      "caption": "Inflammatory and amyloid risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "abdominal",
          "name": "Abdominal attacks (peritonitis)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "joint",
          "name": "Joint attacks (arthritis)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pleural",
          "name": "Chest attacks (pleuritis)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "skin",
          "name": "Erysipelas-like erythema",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "amyloid",
          "name": "Renal AA amyloidosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "proteinuria-on",
          "name": "Amyloid proteinuria within 11 years, colchicine taken regularly",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "proteinuria-off",
          "name": "Amyloid proteinuria within 9 years, colchicine not taken regularly",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MEN1": {
    "table": {
      "caption": "Endocrine tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "phpt",
          "name": "Primary hyperparathyroidism",
          "women": {
            "risk": "95–100%",
            "relative": "Not established",
            "horizon": "By age 50",
            "citations": {
              "risk": [
                "men1Actionability"
              ]
            }
          },
          "men": {
            "risk": "95–100%",
            "relative": "Not established",
            "horizon": "By age 50",
            "citations": {
              "risk": [
                "men1Actionability"
              ]
            }
          }
        },
        {
          "id": "nfpnet",
          "name": "Nonfunctioning pancreatic neuroendocrine tumor",
          "women": {
            "risk": "80%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "men1Brandi"
              ]
            }
          },
          "men": {
            "risk": "80%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "men1Brandi"
              ]
            }
          }
        },
        {
          "id": "gastrinoma",
          "name": "Gastrinoma (Zollinger-Ellison syndrome)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "insulinoma",
          "name": "Insulinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pituitary",
          "name": "Pituitary adenoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "adrenal",
          "name": "Adrenocortical tumor",
          "women": {
            "risk": "40%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "men1Brandi"
              ]
            }
          },
          "men": {
            "risk": "40%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "men1Brandi"
              ]
            }
          }
        },
        {
          "id": "thymic",
          "name": "Thymic neuroendocrine tumor (mostly men)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "bronchial",
          "name": "Bronchopulmonary neuroendocrine tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gastric",
          "name": "Gastric neuroendocrine tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MET": {
    "table": {
      "caption": "Kidney cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "prcc",
          "name": "Papillary renal cell carcinoma, type 1",
          "women": {
            "risk": "90%",
            "relative": "Not established",
            "horizon": "By age 80 · family study",
            "citations": {
              "risk": [
                "metClinGen"
              ]
            }
          },
          "men": {
            "risk": "90%",
            "relative": "Not established",
            "horizon": "By age 80 · family study",
            "citations": {
              "risk": [
                "metClinGen"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MITF": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "melanoma",
          "name": "Cutaneous melanoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "renal",
          "name": "Renal cell carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ppgl",
          "name": "Pheochromocytoma and paraganglioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MLH1": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "48.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "56.0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          }
        },
        {
          "id": "endometrial",
          "name": "Endometrial cancer",
          "women": {
            "risk": "37.2%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": null
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "8.0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": null
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "4.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "8.9%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          }
        },
        {
          "id": "small-bowel",
          "name": "Small bowel cancer",
          "women": {
            "risk": "4.5%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "8.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "3.7%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "3.1%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          }
        },
        {
          "id": "biliary",
          "name": "Biliary tract cancer",
          "women": {
            "risk": "1.5%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "4.0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          }
        },
        {
          "id": "kidney-ureter",
          "name": "Kidney and ureter cancer",
          "women": {
            "risk": "2.9%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "4.5%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          }
        },
        {
          "id": "bladder",
          "name": "Bladder cancer",
          "women": {
            "risk": "4.8%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "5.6%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          }
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "15.6%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          }
        },
        {
          "id": "brain",
          "name": "Brain tumor",
          "women": {
            "risk": "1.4%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "0.6%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          }
        },
        {
          "id": "sebaceous",
          "name": "Sebaceous skin tumors",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "12.4%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "mlh1Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        },
        {
          "title": "Study population",
          "rows": [
            {
              "text": "These cumulative incidences are from age 25 to 75 in carriers receiving surveillance, including colonoscopy. They are not untreated risks, and organ-specific risks cannot be added together."
            }
          ],
          "sources": [
            "mlh1Plsd2023"
          ]
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MSH2": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "42.6%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "55.8%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "endometrial",
          "name": "Endometrial cancer",
          "women": {
            "risk": "44.1%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": null
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "13.4%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": null
        },
        {
          "id": "kidney-ureter",
          "name": "Kidney and ureter cancer",
          "women": {
            "risk": "19.5%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "15.8%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "bladder",
          "name": "Bladder cancer",
          "women": {
            "risk": "9.4%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "13.1%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "24.0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "4.0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "8.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "small-bowel",
          "name": "Small bowel cancer",
          "women": {
            "risk": "3.7%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "7.0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "3.5%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "3.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "biliary",
          "name": "Biliary tract cancer",
          "women": {
            "risk": "2.4%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "4.6%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "brain",
          "name": "Brain tumor",
          "women": {
            "risk": "2.2%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "6.6%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "sebaceous",
          "name": "Sebaceous skin tumors",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "15.5%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        },
        {
          "title": "Study population",
          "rows": [
            {
              "text": "These cumulative incidences are from age 25 to 75 in carriers receiving surveillance, including colonoscopy. They are not untreated risks, and organ-specific risks cannot be added together."
            }
          ],
          "sources": [
            "msh2Plsd2023"
          ]
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MSH3": {
    "table": {
      "caption": "Polyposis and cancer risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "polyposis",
          "name": "Colorectal adenomatous polyposis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "duodenal",
          "name": "Duodenal adenomas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "brain",
          "name": "Brain tumor (astrocytoma)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MSH6": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "17.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "16.4%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          }
        },
        {
          "id": "endometrial",
          "name": "Endometrial cancer",
          "women": {
            "risk": "45.7%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": null
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "6.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": null
        },
        {
          "id": "kidney-ureter",
          "name": "Kidney and ureter cancer",
          "women": {
            "risk": "3.9%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "3.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          }
        },
        {
          "id": "bladder",
          "name": "Bladder cancer",
          "women": {
            "risk": "2.6%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "9.0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          }
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "0.7%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "0.7%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          }
        },
        {
          "id": "small-bowel",
          "name": "Small bowel cancer",
          "women": {
            "risk": "0.6%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "2.8%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "2.2%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "1.2%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          }
        },
        {
          "id": "biliary",
          "name": "Biliary tract cancer",
          "women": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          }
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "7.0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          }
        },
        {
          "id": "brain",
          "name": "Brain tumor",
          "women": {
            "risk": "1.2%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "0.8%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          }
        },
        {
          "id": "sebaceous",
          "name": "Sebaceous skin tumors",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "15.1%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "msh6Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        },
        {
          "title": "Zero estimates",
          "rows": [
            {
              "text": "A displayed 0% reflects no observed events in that cohort at the stated age; it does not establish that the condition cannot occur."
            }
          ],
          "sources": []
        },
        {
          "title": "Study population",
          "rows": [
            {
              "text": "These cumulative incidences are from age 25 to 75 in carriers receiving surveillance, including colonoscopy. They are not untreated risks, and organ-specific risks cannot be added together."
            }
          ],
          "sources": [
            "msh6Plsd2023"
          ]
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MUTYH": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "71.7%",
            "relative": "34.1×",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "mutyhWin"
              ],
              "relative": [
                "mutyhWin"
              ]
            }
          },
          "men": {
            "risk": "75.4%",
            "relative": "26.0×",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "mutyhWin"
              ],
              "relative": [
                "mutyhWin"
              ]
            }
          }
        },
        {
          "id": "duodenal-adenoma",
          "name": "Duodenal adenomas",
          "women": {
            "risk": "17–34%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "mutyhForceRisk"
              ]
            }
          },
          "men": {
            "risk": "17–34%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "mutyhForceRisk"
              ]
            }
          }
        },
        {
          "id": "duodenal",
          "name": "Duodenal or periampullary cancer",
          "women": {
            "risk": "1.5–4%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "mutyhForceRisk",
                "mutyhVogt",
                "mutyhEhtg"
              ]
            }
          },
          "men": {
            "risk": "1.5–4%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "mutyhForceRisk",
                "mutyhVogt",
                "mutyhEhtg"
              ]
            }
          }
        },
        {
          "id": "extraintestinal",
          "name": "Any cancer outside the digestive tract",
          "women": {
            "risk": "38%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "mutyhVogt"
              ]
            }
          },
          "men": {
            "risk": "38%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "mutyhVogt"
              ]
            }
          }
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "bladder",
          "name": "Bladder cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "skin",
          "name": "Skin cancer, including sebaceous tumors",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "endometrial",
          "name": "Endometrial cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "thyroid",
          "name": "Thyroid cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Comparison basis",
          "rows": [
            {
              "text": "The comparison is with the general population estimates in the study, not people individually confirmed to be non-carriers. These are descriptive probability comparisons, not adjusted study effects. Colorectal cancer (women): 71.7% divided by 2.1% (by age 70). Colorectal cancer (men): 75.4% divided by 2.9% (by age 70)."
            }
          ],
          "sources": [
            "mutyhWin",
            "mutyhForceRisk",
            "mutyhEhtg",
            "mutyhGeneReviews"
          ]
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MYBPC3": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "43%",
            "relative": "Not established",
            "horizon": "15-year follow-up · carriers",
            "citations": {
              "risk": [
                "mybpc3Lorenzini"
              ]
            }
          },
          "men": {
            "risk": "43%",
            "relative": "Not established",
            "horizon": "15-year follow-up · carriers",
            "citations": {
              "risk": [
                "mybpc3Lorenzini"
              ]
            }
          }
        },
        {
          "id": "cm-hf",
          "name": "Cardiomyopathy or heart failure diagnosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mace",
          "name": "Death or major cardiac event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd-pre",
          "name": "Sudden cardiac death before hypertrophy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "family",
        "population"
      ],
      "excludedRows": [
        "cm-hf",
        "mace",
        "scd-pre"
      ],
      "unmapped": []
    }
  },
  "MYH11": {
    "table": {
      "caption": "Aortic and congenital heart risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "dissection",
          "name": "Aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "repair",
          "name": "Prophylactic aortic aneurysm repair",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pda",
          "name": "Patent ductus arteriosus",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MYH7": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "66%",
            "relative": "Not established",
            "horizon": "15-year follow-up · carriers",
            "citations": {
              "risk": [
                "myh7Lorenzini"
              ]
            }
          },
          "men": {
            "risk": "66%",
            "relative": "Not established",
            "horizon": "15-year follow-up · carriers",
            "citations": {
              "risk": [
                "myh7Lorenzini"
              ]
            }
          }
        },
        {
          "id": "cm-hf",
          "name": "Cardiomyopathy or heart failure diagnosis",
          "women": {
            "risk": "4.3%",
            "relative": "Not established",
            "horizon": "At assessment · population carriers",
            "citations": {
              "risk": [
                "myh7Bourfiss"
              ]
            }
          },
          "men": {
            "risk": "4.3%",
            "relative": "Not established",
            "horizon": "At assessment · population carriers",
            "citations": {
              "risk": [
                "myh7Bourfiss"
              ]
            }
          }
        },
        {
          "id": "mace",
          "name": "Death or major cardiac event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd-pre",
          "name": "Sudden cardiac death before hypertrophy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "family",
        "population"
      ],
      "excludedRows": [
        "mace",
        "scd-pre"
      ],
      "unmapped": []
    }
  },
  "MYL2": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "65%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "myl2Topriceanu"
              ]
            }
          },
          "men": {
            "risk": "65%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "myl2Topriceanu"
              ]
            }
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death or cardiac arrest",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "family"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MYL3": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "32%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "myl3Topriceanu"
              ]
            }
          },
          "men": {
            "risk": "32%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "myl3Topriceanu"
              ]
            }
          }
        },
        {
          "id": "arvc",
          "name": "Arrhythmogenic right ventricular cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death or cardiac arrest",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "family"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "MYLK": {
    "table": {
      "caption": "Aortic risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "aortic-event",
          "name": "Aortic dissection or aneurysm repair",
          "women": {
            "risk": "89%",
            "relative": "Not established",
            "horizon": "By age 84 · family study",
            "citations": {
              "risk": [
                "mylkWallace"
              ]
            }
          },
          "men": {
            "risk": "89%",
            "relative": "Not established",
            "horizon": "By age 84 · family study",
            "citations": {
              "risk": [
                "mylkWallace"
              ]
            }
          }
        },
        {
          "id": "type-a",
          "name": "Type A aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "type-b",
          "name": "Type B aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "elective-repair",
          "name": "Elective aneurysm repair as first event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pregnancy",
          "name": "Pregnancy-associated aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "NF1": {
    "table": {
      "caption": "Tumor and vascular risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any-cancer",
          "name": "Any cancer",
          "women": {
            "risk": "59.6%",
            "relative": "1.9×",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf1Uusitalo2016"
              ],
              "relative": [
                "nf1Uusitalo2016",
                "nf1Ern"
              ]
            }
          },
          "men": {
            "risk": "59.6%",
            "relative": "1.9×",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf1Uusitalo2016"
              ],
              "relative": [
                "nf1Uusitalo2016",
                "nf1Ern"
              ]
            }
          }
        },
        {
          "id": "mpnst",
          "name": "Malignant peripheral nerve sheath tumor (MPNST)",
          "women": {
            "risk": "8–16%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf1Ern"
              ]
            }
          },
          "men": {
            "risk": "8–16%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf1Ern"
              ]
            }
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "18.0%",
            "relative": "1.9×",
            "horizon": "By age 85",
            "citations": {
              "risk": [
                "nf1UusitaloBreast"
              ],
              "relative": [
                "nf1UusitaloBreast"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "plexiform",
          "name": "Plexiform neurofibromas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cutaneous",
          "name": "Cutaneous neurofibromas",
          "women": {
            "risk": ">95%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf1Ern"
              ]
            }
          },
          "men": {
            "risk": ">95%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf1Ern"
              ]
            }
          }
        },
        {
          "id": "pheo",
          "name": "Pheochromocytoma or paraganglioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gist",
          "name": "Gastrointestinal stromal tumor (GIST)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "opg",
          "name": "Optic pathway glioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "glioma",
          "name": "Other brain glioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ras",
          "name": "Renal artery stenosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Comparison basis",
          "rows": [
            {
              "text": "The comparison is with the general Finnish population, not people individually confirmed to be non-carriers. These are descriptive probability comparisons, not adjusted study effects. Any cancer (women): 59.6% divided by 30.8% (lifetime estimate). Any cancer (men): 59.6% divided by 30.8% (lifetime estimate). Breast cancer (women): 18.0% divided by 9.7% (by age 85)."
            }
          ],
          "sources": [
            "nf1Uusitalo2016",
            "nf1UusitaloBreast"
          ]
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "NF2": {
    "table": {
      "caption": "Tumor and other risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "vs",
          "name": "Bilateral vestibular schwannomas",
          "women": {
            "risk": "87–95%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          },
          "men": {
            "risk": "87–95%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          }
        },
        {
          "id": "cranial",
          "name": "Other cranial nerve schwannomas",
          "women": {
            "risk": "24–51%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          },
          "men": {
            "risk": "24–51%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          }
        },
        {
          "id": "meningioma",
          "name": "Intracranial meningiomas",
          "women": {
            "risk": "45–58%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          },
          "men": {
            "risk": "45–58%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          }
        },
        {
          "id": "spinal",
          "name": "Spinal tumors, any",
          "women": {
            "risk": "63–90%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          },
          "men": {
            "risk": "63–90%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          }
        },
        {
          "id": "intramedullary",
          "name": "Intramedullary spinal tumors, mainly ependymoma",
          "women": {
            "risk": "18–53%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          },
          "men": {
            "risk": "18–53%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          }
        },
        {
          "id": "skin",
          "name": "Skin tumors",
          "women": {
            "risk": "59–68%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          },
          "men": {
            "risk": "59–68%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          }
        },
        {
          "id": "cataract",
          "name": "Cataract",
          "women": {
            "risk": "60–81%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          },
          "men": {
            "risk": "60–81%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          }
        },
        {
          "id": "retinal",
          "name": "Retinal hamartoma",
          "women": {
            "risk": "6–22%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          },
          "men": {
            "risk": "6–22%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          }
        },
        {
          "id": "neuropathy",
          "name": "Peripheral neuropathy",
          "women": {
            "risk": "≤66%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          },
          "men": {
            "risk": "≤66%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "nf2Eviq"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "NTHL1": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "adenomas",
          "name": "Colorectal adenomas or polyposis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "duodenal",
          "name": "Duodenal adenomas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "extracolonic",
          "name": "Any cancer outside the colon",
          "women": {
            "risk": "35–78%",
            "relative": "Not established",
            "horizon": "By age 60 · 95% confidence interval",
            "citations": {
              "risk": [
                "nthl1Grolleman"
              ]
            }
          },
          "men": {
            "risk": "35–78%",
            "relative": "Not established",
            "horizon": "By age 60 · 95% confidence interval",
            "citations": {
              "risk": [
                "nthl1Grolleman"
              ]
            }
          }
        },
        {
          "id": "endometrial",
          "name": "Endometrial cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "bladder",
          "name": "Bladder cancer (urothelial)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "brain",
          "name": "Meningioma and other brain tumors",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "skin",
          "name": "Basal cell carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "head-neck",
          "name": "Head and neck squamous cell carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hematologic",
          "name": "Hematologic cancers",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Confidence interval",
          "rows": [
            {
              "text": "The 35–78% bounds are a 95% confidence interval, not two point estimates. The original paper also reports wider uncertainty after correcting for ascertainment (6–56%); this small family series is not a precise prediction for an individual."
            }
          ],
          "sources": [
            "nthl1Grolleman"
          ]
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    },
    "studyDetails": {
      "notes": [
        "47 biallelic carriers from 32 families, mostly from polyposis or cancer clinics. The 35–78% confidence interval rests on 29 carriers from 17 families."
      ],
      "sections": [
        {
          "title": "Colorectal adenomas or polyposis",
          "rows": [
            {
              "label": "Women",
              "text": "All but three carriers with colonoscopy had adenomas (93%; sexes pooled). Polyps can be adenomatous, hyperplastic, or sessile serrated."
            },
            {
              "label": "Men",
              "text": "All but three carriers with colonoscopy had adenomas (93%; sexes pooled). Polyps can be adenomatous, hyperplastic, or sessile serrated."
            }
          ],
          "sources": [
            "nthl1Beck",
            "nthl1GeneReviews"
          ]
        },
        {
          "title": "Colorectal cancer",
          "rows": [
            {
              "label": "Women",
              "text": "23 of 47 (49%; sexes pooled), mean age 55 years (31–73 years). Elevated without a precise estimate (NCCN as summarized by a testing laboratory, Myriad), against 2.8% to age 80 years in the general population."
            },
            {
              "label": "Men",
              "text": "23 of 47 (49%; sexes pooled), mean age 55 years (31–73 years). Elevated without a precise estimate (NCCN as summarized by a testing laboratory, Myriad), against 2.8% to age 80 years in the general population."
            }
          ],
          "sources": [
            "nthl1Beck",
            "nthl1Myriad"
          ]
        },
        {
          "title": "Breast cancer",
          "rows": [
            {
              "label": "Women",
              "text": "12 of 22 women (55%), mean age 49 years (36–63 years); 60% in another series. General population about 10.8% to age 80 years."
            }
          ],
          "sources": [
            "nthl1Beck",
            "nthl1Grolleman",
            "nthl1Myriad"
          ]
        },
        {
          "title": "Duodenal adenomas",
          "rows": [
            {
              "label": "Women",
              "text": "3 of 47 (6%; sexes pooled) had duodenal adenomatosis."
            },
            {
              "label": "Men",
              "text": "3 of 47 (6%; sexes pooled) had duodenal adenomatosis."
            }
          ],
          "sources": [
            "nthl1Beck",
            "nthl1GeneReviews"
          ]
        },
        {
          "title": "Any cancer outside the colon",
          "rows": [
            {
              "label": "Women",
              "text": "95% confidence interval 35–78% by age 60 years (6–56% after ascertainment correction). 26 of 29 carriers (sexes pooled) developed at least one cancer, 16 more than one, across 14 tissues. The NTHL1 mutational signature was in 13 of 14 tumors from 7 organs."
            },
            {
              "label": "Men",
              "text": "95% confidence interval 35–78% by age 60 years (6–56% after ascertainment correction). 26 of 29 carriers (sexes pooled) developed at least one cancer, 16 more than one, across 14 tissues. The NTHL1 mutational signature was in 13 of 14 tumors from 7 organs."
            }
          ],
          "sources": [
            "nthl1GeneReviews",
            "nthl1Grolleman"
          ]
        },
        {
          "title": "Endometrial cancer",
          "rows": [
            {
              "label": "Women",
              "text": "Reported; possibly elevated. No frequency estimate."
            }
          ],
          "sources": [
            "nthl1GeneReviews",
            "nthl1Ehtg",
            "nthl1Myriad"
          ]
        },
        {
          "title": "Bladder cancer (urothelial)",
          "rows": [
            {
              "label": "Women",
              "text": "Reported; no frequency estimate."
            },
            {
              "label": "Men",
              "text": "Reported; no frequency estimate."
            }
          ],
          "sources": [
            "nthl1GeneReviews",
            "nthl1Ehtg"
          ]
        },
        {
          "title": "Meningioma and other brain tumors",
          "rows": [
            {
              "label": "Women",
              "text": "Meningiomas and unspecified brain tumors reported; no frequency estimate."
            },
            {
              "label": "Men",
              "text": "Meningiomas and unspecified brain tumors reported; no frequency estimate."
            }
          ],
          "sources": [
            "nthl1GeneReviews",
            "nthl1Ehtg"
          ]
        },
        {
          "title": "Basal cell carcinoma",
          "rows": [
            {
              "label": "Women",
              "text": "Reported; no frequency estimate."
            },
            {
              "label": "Men",
              "text": "Reported; no frequency estimate."
            }
          ],
          "sources": [
            "nthl1GeneReviews",
            "nthl1Ehtg"
          ]
        },
        {
          "title": "Head and neck squamous cell carcinoma",
          "rows": [
            {
              "label": "Women",
              "text": "Reported; no frequency estimate."
            },
            {
              "label": "Men",
              "text": "Reported; no frequency estimate."
            }
          ],
          "sources": [
            "nthl1GeneReviews",
            "nthl1Ehtg"
          ]
        },
        {
          "title": "Hematologic cancers",
          "rows": [
            {
              "label": "Women",
              "text": "Reported; no frequency estimate."
            },
            {
              "label": "Men",
              "text": "Reported; no frequency estimate."
            }
          ],
          "sources": [
            "nthl1GeneReviews",
            "nthl1Ehtg"
          ]
        }
      ]
    },
    "summary": "NTHL1 tumor syndrome causes colorectal polyposis and increases cancer risk across several organs, especially colorectal and breast cancer. Published risk estimates are based on small cohorts.",
    "tableNote": "47 reported carriers, ascertained through disease, so their frequencies may overestimate risk for carriers found by screening. The 35–78% bounds are a 95% confidence interval from 29 carriers. Breast findings are from 22 women; other observations pool both sexes."
  },
  "OTC": {
    "table": {
      "caption": "Hyperammonemia risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "encephalopathy",
          "name": "Hyperammonemic encephalopathy, family cohorts",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "late-ha",
          "name": "Hyperammonemia later in life after an asymptomatic start",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "neuropsych",
          "name": "Mood, sleep, or other neuropsychiatric conditions without crises",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "adult-death",
          "name": "Death after an adult-onset presentation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pregnancy-known",
          "name": "Severe hyperammonemia in pregnancy or postpartum, diagnosis known beforehand",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "pregnancy-unknown",
          "name": "Maternal death, first diagnosed in pregnancy or postpartum",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "neonatal",
          "name": "Neonatal hyperammonemic crisis in an affected child, by the child’s sex",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "PALB2": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "53%",
            "relative": "4.7×",
            "horizon": "By age 80 · family study",
            "citations": {
              "risk": [
                "palb2Yang"
              ],
              "relative": [
                "palb2Yang",
                "palb2Eviq"
              ]
            }
          },
          "men": {
            "risk": "1%",
            "relative": "8.3×",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "palb2Yang"
              ],
              "relative": [
                "palb2Yang",
                "palb2Eviq"
              ]
            }
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "5%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "palb2Yang"
              ]
            }
          },
          "men": null
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "2.2%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "palb2Yang"
              ]
            }
          },
          "men": {
            "risk": "2.8%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "palb2Yang"
              ]
            }
          }
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Comparison basis",
          "rows": [
            {
              "text": "The comparison is with the general Australian population, not a cohort confirmed to be non-carriers. These are descriptive probability comparisons, not adjusted study effects. Breast cancer (women): 53% divided by 11.3% (by age 80 · family study). Breast cancer (men): 1% divided by 0.12% (by age 80)."
            }
          ],
          "sources": [
            "palb2Yang",
            "palb2Eviq"
          ]
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "PCSK9": {
    "table": {
      "caption": "Coronary artery disease risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "cad-gof",
          "name": "PCSK9 gain-of-function variant",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cad-pooled",
          "name": "Any FH variant (pooled genes)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cad-pooled-ldl190",
          "name": "FH variant with LDL-C ≥190 mg/dL (pooled genes)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "PDGFRA": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "gist",
          "name": "Gastrointestinal stromal tumor, usually gastric",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ifp",
          "name": "Inflammatory fibroid polyps",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "fibrous",
          "name": "Gastrointestinal fibrous tumors and lipomas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "chd",
          "name": "Congenital heart disease",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "PKP2": {
    "table": {
      "caption": "Arrhythmogenic cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "definite-arvc",
          "name": "Definite ARVC (2010 Task Force Criteria)",
          "women": {
            "risk": "58%",
            "relative": "Not established",
            "horizon": "At last follow-up · carrier relatives",
            "citations": {
              "risk": [
                "pkp2Muller"
              ]
            }
          },
          "men": {
            "risk": "58%",
            "relative": "Not established",
            "horizon": "At last follow-up · carrier relatives",
            "citations": {
              "risk": [
                "pkp2Muller"
              ]
            }
          }
        },
        {
          "id": "arvc-records",
          "name": "Features consistent with ARVC in health records (truncating variants; not Task Force Criteria)",
          "women": {
            "risk": "1.6%",
            "relative": "Not established",
            "horizon": "At assessment · carriers",
            "citations": {
              "risk": [
                "pkp2Hylind"
              ]
            }
          },
          "men": {
            "risk": "1.6%",
            "relative": "Not established",
            "horizon": "At assessment · carriers",
            "citations": {
              "risk": [
                "pkp2Hylind"
              ]
            }
          }
        },
        {
          "id": "sustained-va",
          "name": "Sustained ventricular arrhythmia or sudden cardiac death",
          "women": {
            "risk": "12%",
            "relative": "Not established",
            "horizon": "At assessment · carriers",
            "citations": {
              "risk": [
                "pkp2Muller"
              ]
            }
          },
          "men": {
            "risk": "12%",
            "relative": "Not established",
            "horizon": "At assessment · carriers",
            "citations": {
              "risk": [
                "pkp2Muller"
              ]
            }
          }
        },
        {
          "id": "va-pooled",
          "name": "Ventricular arrhythmia diagnosis, any ARVC gene (pooled)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "af",
          "name": "Atrial fibrillation",
          "women": {
            "risk": "7.9%",
            "relative": "Not established",
            "horizon": "At assessment · carriers",
            "citations": {
              "risk": [
                "pkp2Hylind"
              ]
            }
          },
          "men": {
            "risk": "7.9%",
            "relative": "Not established",
            "horizon": "At assessment · carriers",
            "citations": {
              "risk": [
                "pkp2Hylind"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "unsel",
        "rel"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "PLN": {
    "table": {
      "caption": "Cardiac risk with p.Arg14del",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "major",
          "name": "Major event: malignant ventricular arrhythmia or heart failure",
          "women": {
            "risk": "43%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "plnPenetrance"
              ]
            }
          },
          "men": {
            "risk": "43%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "plnPenetrance"
              ]
            }
          }
        },
        {
          "id": "mva",
          "name": "Malignant ventricular arrhythmia, including sudden death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hf",
          "name": "Heart failure event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arvc",
          "name": "ARVC by 2010 Task Force criteria",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "risk-feature",
          "name": "Any cardiac risk feature",
          "women": {
            "risk": "84%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "plnPenetrance"
              ]
            }
          },
          "men": {
            "risk": "84%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "plnPenetrance"
              ]
            }
          }
        },
        {
          "id": "low-voltage",
          "name": "Low-voltage ECG",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "PMS2": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "8.5%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "32.8%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "endometrial",
          "name": "Endometrial cancer",
          "women": {
            "risk": "21.2%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": null
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "2.5%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": null
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "2.7%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "small-bowel",
          "name": "Small bowel cancer",
          "women": {
            "risk": "2.1%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "3.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "kidney-ureter",
          "name": "Kidney and ureter cancer",
          "women": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "5.1%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "bladder",
          "name": "Bladder cancer",
          "women": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "biliary",
          "name": "Biliary tract cancer",
          "women": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "3.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "brain",
          "name": "Brain tumor",
          "women": {
            "risk": "7.3%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "0%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "12.4%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "pms2Plsd2023"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        },
        {
          "title": "Zero estimates",
          "rows": [
            {
              "text": "A displayed 0% reflects no observed events in that cohort at the stated age; it does not establish that the condition cannot occur."
            }
          ],
          "sources": []
        },
        {
          "title": "Study population",
          "rows": [
            {
              "text": "These cumulative incidences are from age 25 to 75 in carriers receiving surveillance, including colonoscopy. They are not untreated risks, and organ-specific risks cannot be added together."
            }
          ],
          "sources": [
            "pms2Plsd2023"
          ]
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "POLD1": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "pold1Palles"
              ]
            }
          },
          "men": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "pold1Palles"
              ]
            }
          }
        },
        {
          "id": "adenomas",
          "name": "Colorectal adenomas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "endometrial",
          "name": "Endometrial cancer",
          "women": {
            "risk": "75%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "pold1Palles"
              ]
            }
          },
          "men": null
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "duodenal",
          "name": "Duodenal adenoma or cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "brain",
          "name": "Brain tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    },
    "studyDetails": {
      "notes": [
        "27 carriers (17 women), mostly found through cancer or polyposis; curve values have no confidence intervals."
      ],
      "sections": [
        {
          "title": "Colorectal cancer",
          "rows": [
            {
              "label": "Women",
              "text": "About 50% by age 70 years (sexes pooled), lower than POLE (p = 0.027). 12 of 27 (44%), median age 41 years; none had prior adenoma removal and 5 had no reported adenomas. Across POLE and POLD1, men had higher risk than women (p = 0.0096)."
            },
            {
              "label": "Men",
              "text": "About 50% by age 70 years (sexes pooled), lower than POLE (p = 0.027). 12 of 27 (44%), median age 41 years; none had prior adenoma removal and 5 had no reported adenomas. Across POLE and POLD1, men had higher risk than women (p = 0.0096)."
            },
            {
              "label": "Other estimates",
              "text": "9 families, 69 relatives, mean age at colorectal cancer 39.7 years. Segregation analysis: 63% (95% CI 15–99%) in men and 52% (11–99%) in women by age 70 years, as corrected by the authors; earlier figures of 90% and 82% were withdrawn as errors. HR 87.2 (95% CI 15.3–495), a segregation-analysis hazard ratio against population incidence, not an OR, and not restated after the correction. Lifetime colon cancer above 20%, against 4% in the population."
            }
          ],
          "sources": [
            "pold1Palles",
            "pold1Buchanan",
            "pold1ForceBlog"
          ]
        },
        {
          "title": "Colorectal adenomas",
          "rows": [
            {
              "label": "Women",
              "text": "18 of 27 (67%; sexes pooled), median age 43 years; 23 of 27 had adenomas, cancer, or both. 2–70 polyps (median 13), mostly tubular or tubulovillous; hyperplastic polyps in five."
            },
            {
              "label": "Men",
              "text": "18 of 27 (67%; sexes pooled), median age 43 years; 23 of 27 had adenomas, cancer, or both. 2–70 polyps (median 13), mostly tubular or tubulovillous; hyperplastic polyps in five."
            }
          ],
          "sources": [
            "pold1Palles"
          ]
        },
        {
          "title": "Endometrial cancer",
          "rows": [
            {
              "label": "Women",
              "text": "About 75% by age 70 years, higher than POLE (p = 0.018). 9 of 17 (53%), median age 52 years; three before age 50 years, none before 45 years. eviQ: above 10% by age 75 years for POLE and POLD1 together, against 1.5%."
            }
          ],
          "sources": [
            "pold1Palles",
            "pold1Ambry",
            "pold1Eviq"
          ]
        },
        {
          "title": "Breast cancer",
          "rows": [
            {
              "label": "Women",
              "text": "About 30% by age 60 years; 4 of 17 (24%), median age 62 years (range 52–65 years). Above the general population but unproven, and short of UK moderate-risk screening criteria. Limited evidence."
            },
            {
              "label": "Men",
              "text": "None reported."
            }
          ],
          "sources": [
            "pold1Palles",
            "pold1Ambry"
          ]
        },
        {
          "title": "Duodenal adenoma or cancer",
          "rows": [
            {
              "label": "Women",
              "text": "No duodenal cancer reported. 2 of 27 (7.4%; sexes pooled) had duodenal adenomas, median age 55 years, both with colorectal disease; not significantly different from POLE."
            },
            {
              "label": "Men",
              "text": "No duodenal cancer reported. 2 of 27 (7.4%; sexes pooled) had duodenal adenomas, median age 55 years, both with colorectal disease; not significantly different from POLE."
            }
          ],
          "sources": [
            "pold1Palles",
            "pold1Ambry"
          ]
        },
        {
          "title": "Ovarian cancer",
          "rows": [
            {
              "label": "Women",
              "text": "None among 17 women, against 5 of 43 with POLE (not significant). eviQ: limited evidence of increase."
            }
          ],
          "sources": [
            "pold1Palles",
            "pold1Eviq"
          ]
        },
        {
          "title": "Brain tumor",
          "rows": [
            {
              "label": "Women",
              "text": "One of 27 (sexes pooled), from an original p.Ser478Asn family: two astrocytomas at age 26 years. Limited evidence; eviQ notes a trend in both genes."
            },
            {
              "label": "Men",
              "text": "One of 27 (sexes pooled), from an original p.Ser478Asn family: two astrocytomas at age 26 years. Limited evidence; eviQ notes a trend in both genes."
            }
          ],
          "sources": [
            "pold1Palles",
            "pold1Ambry",
            "pold1Eviq"
          ]
        }
      ]
    }
  },
  "POLE": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "74–90%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "polePalles",
                "poleBuchanan"
              ]
            }
          },
          "men": {
            "risk": "74–90%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "polePalles",
                "poleBuchanan"
              ]
            }
          }
        },
        {
          "id": "adenomas",
          "name": "Colorectal adenomas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "duodenal",
          "name": "Duodenal cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "endometrial",
          "name": "Endometrial cancer",
          "women": {
            "risk": "25%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "polePalles"
              ]
            }
          },
          "men": null
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "brain",
          "name": "Brain tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "POT1": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "melanoma",
          "name": "Cutaneous melanoma",
          "women": {
            "risk": "3.3–5%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "pot1Uk"
              ]
            }
          },
          "men": {
            "risk": "3.3–5%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "pot1Uk"
              ]
            }
          }
        },
        {
          "id": "angiosarcoma",
          "name": "Angiosarcoma, mainly cardiac",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "sarcoma",
          "name": "Sarcoma, any type",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cll",
          "name": "Chronic lymphocytic leukemia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "glioma",
          "name": "Glioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "thyroid",
          "name": "Papillary thyroid cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "angiosarcoma",
        "cll"
      ],
      "unmapped": []
    }
  },
  "PRKAG2": {
    "table": {
      "caption": "Cardiac findings and events",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any",
          "name": "Any feature of PRKAG2 syndrome",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lvh",
          "name": "Left ventricular hypertrophy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "preexcitation",
          "name": "Ventricular pre-excitation or prior pathway ablation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "af",
          "name": "Atrial fibrillation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pacemaker",
          "name": "Permanent pacemaker",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hf",
          "name": "Heart failure admission",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death or resuscitated arrest",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "transplant",
          "name": "Heart transplant",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "death",
          "name": "Death, any cause",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "PRKAR1A": {
    "table": {
      "caption": "Tumor and feature frequency",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "cardiac-myxoma",
          "name": "Cardiac myxoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ppnad",
          "name": "PPNAD, adrenal Cushing syndrome",
          "women": {
            "risk": ">70%",
            "relative": "Not established",
            "horizon": "By age 40 · family carriers",
            "citations": {
              "risk": [
                "prkar1aBertherat"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "acromegaly",
          "name": "Acromegaly",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "thyroid",
          "name": "Thyroid tumors, mostly follicular adenomas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "thyroid-cancer",
          "name": "Thyroid carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lccsct",
          "name": "Large-cell calcifying Sertoli cell tumor of the testis",
          "women": null,
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian cysts and tumors",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "breast-myxoma",
          "name": "Breast myxoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "pms",
          "name": "Psammomatous melanotic schwannoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "skin-myxoma",
          "name": "Skin myxoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lentigines",
          "name": "Lentigines",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "other-cancer",
          "name": "Pancreatic and other cancers",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The age or assessment context under each number applies to that estimate. Family and clinical cohorts can overestimate risk for a person found by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "PRKG1": {
    "table": {
      "caption": "Aortic risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "aortic-event",
          "name": "First aortic dissection or elective aortic surgery",
          "women": {
            "risk": "86%",
            "relative": "Not established",
            "horizon": "By age 65 · family study",
            "citations": {
              "risk": [
                "prkg1Askari"
              ]
            }
          },
          "men": {
            "risk": "86%",
            "relative": "Not established",
            "horizon": "By age 65 · family study",
            "citations": {
              "risk": [
                "prkg1Askari"
              ]
            }
          }
        },
        {
          "id": "dissection",
          "name": "Aortic dissection, type A or B",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "type-a",
          "name": "Type A aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "type-b",
          "name": "Type B aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "root",
          "name": "Aortic root enlargement without dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "PROC": {
    "table": {
      "caption": "Venous thromboembolism risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "first-vte",
          "name": "First VTE, per year",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "recurrence",
          "name": "Recurrent VTE after a first VTE, per year off anticoagulation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pregnancy-all",
          "name": "Pregnancy-associated VTE, all pregnancies",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "pregnancy-fh",
          "name": "Pregnancy-associated VTE, per pregnancy, family history of VTE",
          "women": {
            "risk": "7.8%",
            "relative": "Not established",
            "horizon": "Per pregnancy",
            "citations": {
              "risk": [
                "procCroles2017"
              ]
            }
          },
          "men": null
        },
        {
          "id": "pregnancy-nofh",
          "name": "Pregnancy-associated VTE, per pregnancy, no family history",
          "women": {
            "risk": "0.7%",
            "relative": "Not established",
            "horizon": "Per pregnancy",
            "citations": {
              "risk": [
                "procClingen135"
              ]
            }
          },
          "men": null
        },
        {
          "id": "coc",
          "name": "VTE during combined oral contraceptive use, per year",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "hrt",
          "name": "VTE during menopausal hormone therapy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "first-vte",
        "recurrence",
        "coc"
      ],
      "unmapped": []
    }
  },
  "PROS1": {
    "table": {
      "caption": "Venous thromboembolism risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "first-vte",
          "name": "First VTE, per year",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "recurrence",
          "name": "Recurrent VTE after a first VTE, per year off anticoagulation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pregnancy-fh",
          "name": "Pregnancy-associated VTE, per pregnancy, family history of VTE",
          "women": {
            "risk": "4.8%",
            "relative": "Not established",
            "horizon": "Per pregnancy",
            "citations": {
              "risk": [
                "pros1Croles2017"
              ]
            }
          },
          "men": null
        },
        {
          "id": "pregnancy-nofh",
          "name": "Pregnancy-associated VTE, per pregnancy, no family history",
          "women": {
            "risk": "0.5%",
            "relative": "Not established",
            "horizon": "Per pregnancy",
            "citations": {
              "risk": [
                "pros1Clingen137"
              ]
            }
          },
          "men": null
        },
        {
          "id": "coc",
          "name": "VTE during combined oral contraceptive use, per year",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "hrt",
          "name": "VTE during menopausal hormone therapy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "first-vte",
        "recurrence",
        "coc"
      ],
      "unmapped": []
    }
  },
  "PTCH1": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "bcc",
          "name": "Basal cell carcinoma",
          "women": {
            "risk": "34.5%",
            "relative": "Not established",
            "horizon": "By age 30 · carriers",
            "citations": {
              "risk": [
                "ptch1Jones"
              ]
            }
          },
          "men": {
            "risk": "34.5%",
            "relative": "Not established",
            "horizon": "By age 30 · carriers",
            "citations": {
              "risk": [
                "ptch1Jones"
              ]
            }
          }
        },
        {
          "id": "okc",
          "name": "Odontogenic keratocyst of the jaw",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ovarian-fibroma",
          "name": "Ovarian fibroma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "cardiac-fibroma",
          "name": "Cardiac fibroma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "medulloblastoma",
          "name": "Medulloblastoma, early childhood",
          "women": {
            "risk": "<2%",
            "relative": "Not established",
            "horizon": "Childhood estimate",
            "citations": {
              "risk": [
                "ptch1Siope"
              ]
            }
          },
          "men": {
            "risk": "<2%",
            "relative": "Not established",
            "horizon": "Childhood estimate",
            "citations": {
              "risk": [
                "ptch1Siope"
              ]
            }
          }
        },
        {
          "id": "meningioma",
          "name": "Meningioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "okc",
        "ovarian-fibroma",
        "cardiac-fibroma"
      ],
      "unmapped": []
    }
  },
  "PTEN": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "91%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "ptenYehia"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "endometrial",
          "name": "Endometrial cancer",
          "women": {
            "risk": "48%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "ptenYehia"
              ]
            }
          },
          "men": null
        },
        {
          "id": "thyroid",
          "name": "Thyroid cancer",
          "women": {
            "risk": "33%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "ptenYehia"
              ]
            }
          },
          "men": {
            "risk": "33%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "ptenYehia"
              ]
            }
          }
        },
        {
          "id": "kidney",
          "name": "Kidney cancer",
          "women": {
            "risk": "30%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "ptenYehia"
              ]
            }
          },
          "men": {
            "risk": "30%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "ptenYehia"
              ]
            }
          }
        },
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "17%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "ptenYehia"
              ]
            }
          },
          "men": {
            "risk": "17%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "ptenYehia"
              ]
            }
          }
        },
        {
          "id": "polyposis",
          "name": "Colon polyposis (20 or more polyps)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "melanoma",
          "name": "Melanoma",
          "women": {
            "risk": "5%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "ptenYehia"
              ]
            }
          },
          "men": {
            "risk": "5%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "ptenYehia"
              ]
            }
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "sarcoma",
          "name": "Soft tissue sarcoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "RAD51C": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ovarian",
          "name": "Ovarian / fallopian tube cancer",
          "women": {
            "risk": "11%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "rad51cYang"
              ]
            }
          },
          "men": null
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "21%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "rad51cYang"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "RAD51D": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ovarian",
          "name": "Ovarian / fallopian tube cancer",
          "women": {
            "risk": "13%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "rad51dYang"
              ]
            }
          },
          "men": null
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "20%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "rad51dYang"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "RB1": {
    "table": {
      "caption": "Second cancer risk after heritable retinoblastoma",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any",
          "name": "Any second cancer",
          "women": {
            "risk": "33.1%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          },
          "men": {
            "risk": "33.1%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          }
        },
        {
          "id": "soft-tissue-sarcoma",
          "name": "Soft tissue sarcoma",
          "women": {
            "risk": "15.1%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          },
          "men": {
            "risk": "15.1%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          }
        },
        {
          "id": "bone-sarcoma",
          "name": "Bone sarcoma",
          "women": {
            "risk": "9.0%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          },
          "men": {
            "risk": "9.0%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          }
        },
        {
          "id": "melanoma",
          "name": "Melanoma",
          "women": {
            "risk": "5.5%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          },
          "men": {
            "risk": "5.5%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "3.8%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "nasal",
          "name": "Nasal cavity and sinus cancer",
          "women": {
            "risk": "1.8%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          },
          "men": {
            "risk": "1.8%",
            "relative": "Not established",
            "horizon": "50 years after retinoblastoma",
            "citations": {
              "risk": [
                "rb1Schonfeld"
              ]
            }
          }
        },
        {
          "id": "uterine-lms",
          "name": "Uterine leiomyosarcoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "brain",
          "name": "Brain tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pineoblastoma",
          "name": "Pineoblastoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "oral",
          "name": "Oral cavity and pharynx cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lung",
          "name": "Lung cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "RBM20": {
    "table": {
      "caption": "Cardiomyopathy and arrhythmia risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "66%",
            "relative": "Not established",
            "horizon": "At assessment · five familial variants",
            "citations": {
              "risk": [
                "rbm20Hey"
              ]
            }
          },
          "men": {
            "risk": "66%",
            "relative": "Not established",
            "horizon": "At assessment · five familial variants",
            "citations": {
              "risk": [
                "rbm20Hey"
              ]
            }
          }
        },
        {
          "id": "mva",
          "name": "Malignant ventricular arrhythmia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "eshf",
          "name": "End-stage heart failure",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "family"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "RET": {
    "table": {
      "caption": "Endocrine tumor risk by ATA category",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "mtc-hst",
          "name": "Medullary thyroid carcinoma, highest risk (M918T)",
          "women": {
            "risk": ">95%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman",
                "retGeneReviews"
              ]
            }
          },
          "men": {
            "risk": ">95%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman",
                "retGeneReviews"
              ]
            }
          }
        },
        {
          "id": "mtc-h",
          "name": "Medullary thyroid carcinoma, high risk (C634, A883F)",
          "women": {
            "risk": ">95%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWasserman",
                "retWells",
                "retActionability"
              ]
            }
          },
          "men": {
            "risk": ">95%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWasserman",
                "retWells",
                "retActionability"
              ]
            }
          }
        },
        {
          "id": "mtc-mod",
          "name": "Medullary thyroid carcinoma, moderate risk",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pheo-hst",
          "name": "Pheochromocytoma, highest risk",
          "women": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman"
              ]
            }
          },
          "men": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman"
              ]
            }
          }
        },
        {
          "id": "pheo-634",
          "name": "Pheochromocytoma, codon 634",
          "women": {
            "risk": "88%",
            "relative": "Not established",
            "horizon": "By age 77",
            "citations": {
              "risk": [
                "retWells",
                "retActionability"
              ]
            }
          },
          "men": {
            "risk": "88%",
            "relative": "Not established",
            "horizon": "By age 77",
            "citations": {
              "risk": [
                "retWells",
                "retActionability"
              ]
            }
          }
        },
        {
          "id": "pheo-mod",
          "name": "Pheochromocytoma, moderate risk",
          "women": {
            "risk": "10–50%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman",
                "retActionability"
              ]
            }
          },
          "men": {
            "risk": "10–50%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman",
                "retActionability"
              ]
            }
          }
        },
        {
          "id": "hpth-634",
          "name": "Primary hyperparathyroidism, codon 634",
          "women": {
            "risk": "20–30%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman",
                "retActionability"
              ]
            }
          },
          "men": {
            "risk": "20–30%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman",
                "retActionability"
              ]
            }
          }
        },
        {
          "id": "hpth-ex10",
          "name": "Primary hyperparathyroidism, codons 609, 611, 618, 620",
          "women": {
            "risk": "2–12%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman"
              ]
            }
          },
          "men": {
            "risk": "2–12%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman"
              ]
            }
          }
        },
        {
          "id": "hscr",
          "name": "Hirschsprung disease, MEN2A",
          "women": {
            "risk": "7%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman"
              ]
            }
          },
          "men": {
            "risk": "7%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "retWells",
                "retWasserman"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "RPE65": {
    "table": {
      "caption": "Vision loss",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "legal-blindness",
          "name": "Legal blindness (US criteria)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "low-vision",
          "name": "Low vision by visual acuity",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "blindness",
          "name": "Blindness by visual acuity",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "night",
          "name": "Reported poor night vision",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "photophobia",
          "name": "Photophobia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "nystagmus",
          "name": "Nystagmus",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lens",
          "name": "Cataract or other lens opacity",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "erg",
          "name": "Undetectable electroretinogram",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "RYR1": {
    "table": {
      "caption": "Malignant hyperthermia and muscle risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "mh-exposed",
          "name": "MH reaction in carriers given trigger agents",
          "women": {
            "risk": "29.7%",
            "relative": "Not established",
            "horizon": "After trigger exposure · MH families",
            "citations": {
              "risk": [
                "ryr1Penetrance"
              ]
            }
          },
          "men": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "After trigger exposure · MH families",
            "citations": {
              "risk": [
                "ryr1Penetrance"
              ]
            }
          }
        },
        {
          "id": "mh-per-anesthetic",
          "name": "MH reaction per trigger anesthetic",
          "women": {
            "risk": "19%",
            "relative": "Not established",
            "horizon": "Per trigger anesthetic · MH families",
            "citations": {
              "risk": [
                "ryr1Penetrance"
              ]
            }
          },
          "men": {
            "risk": "31%",
            "relative": "Not established",
            "horizon": "Per trigger anesthetic · MH families",
            "citations": {
              "risk": [
                "ryr1Penetrance"
              ]
            }
          }
        },
        {
          "id": "death-treated",
          "name": "Death in an MH reaction, current care",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "death-untreated",
          "name": "Death in an MH reaction, no dantrolene",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "exertional",
          "name": "Exertional rhabdomyolysis or heat illness",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "muscle",
          "name": "Myalgia, cramps, or raised CK",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "death-treated",
        "death-untreated"
      ],
      "unmapped": []
    }
  },
  "RYR2": {
    "table": {
      "caption": "Arrhythmic risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "cpvt-phenotype",
          "name": "CPVT phenotype on first evaluation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "syncope",
          "name": "Unexplained syncope",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ltae",
          "name": "Life-threatening arrhythmic event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "crds",
          "name": "Calcium release deficiency syndrome (loss-of-function variants)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SCN5A": {
    "table": {
      "caption": "Arrhythmia and heart muscle risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "lqt3-first-event",
          "name": "LQT3: first cardiac event (syncope, cardiac arrest, or sudden death)",
          "women": {
            "risk": "42%",
            "relative": "Not established",
            "horizon": "By age 40 · before therapy",
            "citations": {
              "risk": [
                "scn5aPriori"
              ]
            }
          },
          "men": {
            "risk": "42%",
            "relative": "Not established",
            "horizon": "By age 40 · before therapy",
            "citations": {
              "risk": [
                "scn5aPriori"
              ]
            }
          }
        },
        {
          "id": "lqt3-arrest",
          "name": "LQT3: cardiac arrest or sudden death",
          "women": {
            "risk": "16%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "scn5aPriori"
              ]
            }
          },
          "men": {
            "risk": "16%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "scn5aPriori"
              ]
            }
          }
        },
        {
          "id": "lqt3-normal-qtc",
          "name": "LQT3: cardiac arrest or sudden death with QTc 440 ms or less (KCNQ1, KCNH2, and SCN5A pooled) (LQT1–3 pooled)",
          "women": {
            "risk": "4%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "scn5aGoldenberg"
              ]
            }
          },
          "men": {
            "risk": "4%",
            "relative": "Not established",
            "horizon": "By age 40",
            "citations": {
              "risk": [
                "scn5aGoldenberg"
              ]
            }
          }
        },
        {
          "id": "brugada",
          "name": "Brugada syndrome: major arrhythmic event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "conduction",
          "name": "Progressive conduction disease or sinus node dysfunction",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SDHA": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ppgl",
          "name": "Paraganglioma or pheochromocytoma",
          "women": {
            "risk": "10%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "sdhaVanDerTuin"
              ]
            }
          },
          "men": {
            "risk": "10%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "sdhaVanDerTuin"
              ]
            }
          }
        },
        {
          "id": "gist",
          "name": "Gastrointestinal stromal tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "renal",
          "name": "Renal cell carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SDHAF2": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ppgl-paternal",
          "name": "Paraganglioma or pheochromocytoma, variant inherited from the father",
          "women": {
            "risk": "87.5%",
            "relative": "Not established",
            "horizon": "At last follow-up · family carriers",
            "citations": {
              "risk": [
                "sdhaf2Spain"
              ]
            }
          },
          "men": {
            "risk": "87.5%",
            "relative": "Not established",
            "horizon": "At last follow-up · family carriers",
            "citations": {
              "risk": [
                "sdhaf2Spain"
              ]
            }
          }
        },
        {
          "id": "ppgl-maternal",
          "name": "Paraganglioma or pheochromocytoma, variant inherited from the mother",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hn-pgl",
          "name": "Head and neck paraganglioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "thoracoabdominal-pgl",
          "name": "Chest or abdominal paraganglioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pheo",
          "name": "Pheochromocytoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SDHB": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ppgl",
          "name": "Paraganglioma or pheochromocytoma",
          "women": {
            "risk": "35%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "sdhbDavidoff"
              ]
            }
          },
          "men": {
            "risk": "35%",
            "relative": "Not established",
            "horizon": "By age 80",
            "citations": {
              "risk": [
                "sdhbDavidoff"
              ]
            }
          }
        },
        {
          "id": "metastatic",
          "name": "Metastatic paraganglioma or pheochromocytoma",
          "women": {
            "risk": "4.2%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "sdhbAndrews"
              ]
            }
          },
          "men": {
            "risk": "4.2%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "sdhbAndrews"
              ]
            }
          }
        },
        {
          "id": "renal",
          "name": "Renal cell carcinoma",
          "women": {
            "risk": "4.2%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "sdhbAndrews"
              ]
            }
          },
          "men": {
            "risk": "4.2%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "sdhbAndrews"
              ]
            }
          }
        },
        {
          "id": "gist",
          "name": "Gastrointestinal stromal tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "thyroid",
          "name": "Thyroid tumor",
          "women": {
            "risk": "1.5%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "sdhbAndrews"
              ]
            }
          },
          "men": {
            "risk": "1.5%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "sdhbAndrews"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SDHC": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ppgl",
          "name": "Paraganglioma or pheochromocytoma",
          "women": {
            "risk": "25%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "sdhcAndrews"
              ]
            }
          },
          "men": {
            "risk": "25%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "sdhcAndrews"
              ]
            }
          }
        },
        {
          "id": "renal",
          "name": "Renal cell carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gist",
          "name": "Gastrointestinal stromal tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SDHD": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ppglPaternal",
          "name": "Paraganglioma or pheochromocytoma, inherited from the father",
          "women": {
            "risk": "43%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "sdhdAndrews"
              ]
            }
          },
          "men": {
            "risk": "43%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "sdhdAndrews"
              ]
            }
          }
        },
        {
          "id": "ppglMaternal",
          "name": "Paraganglioma or pheochromocytoma, inherited from the mother",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "renal",
          "name": "Renal cell carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gist",
          "name": "Gastrointestinal stromal tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SERPINA1": {
    "table": {
      "caption": "Lung and liver risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "copd",
          "name": "COPD",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "emphysema",
          "name": "Emphysema",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "bronchiectasis",
          "name": "Bronchiectasis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "fibrosis",
          "name": "Significant liver fibrosis (F2 or worse)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "advanced-fibrosis",
          "name": "Advanced liver fibrosis (F3–F4)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cirrhosis",
          "name": "Cirrhosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver-cancer",
          "name": "Primary liver cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "panniculitis",
          "name": "Necrotizing panniculitis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "vasculitis",
          "name": "Granulomatosis with polyangiitis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SERPINC1": {
    "table": {
      "caption": "Venous thromboembolism risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "first-vte",
          "name": "First VTE, per year",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "recurrence",
          "name": "Recurrent VTE after a first VTE, per year off anticoagulation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pregnancy-fh",
          "name": "Pregnancy-associated VTE, per pregnancy, family history of VTE",
          "women": {
            "risk": "16.6%",
            "relative": "Not established",
            "horizon": "Per pregnancy",
            "citations": {
              "risk": [
                "serpinc1Croles2017"
              ]
            }
          },
          "men": null
        },
        {
          "id": "pregnancy-nofh",
          "name": "Pregnancy-associated VTE, per pregnancy, no family history",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "coc",
          "name": "VTE during combined oral contraceptive use, per year",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "hrt",
          "name": "VTE during menopausal hormone therapy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "first-vte",
        "recurrence",
        "coc",
        "pregnancy-nofh"
      ],
      "unmapped": []
    }
  },
  "SGCD": {
    "table": {
      "caption": "Muscle, heart, and breathing outcomes",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "weakness",
          "name": "Muscle weakness",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "wheelchair",
          "name": "Loss of independent walking",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cardiac",
          "name": "Cardiomyopathy or rhythm abnormality",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ventilation",
          "name": "Respiratory failure needing ventilation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SLC40A1": {
    "table": {
      "caption": "Iron overload and organ involvement",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "fd-phenotype",
          "name": "Ferroportin disease phenotype (transferrin saturation 45% or below)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ferritin",
          "name": "Raised ferritin",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "fibrosis",
          "name": "Significant fibrosis or cirrhosis on biopsy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cirrhosis",
          "name": "Cirrhosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "diabetes",
          "name": "Diabetes",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver-cancer",
          "name": "Primary liver cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "anemia",
          "name": "Anemia during phlebotomy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SMAD3": {
    "table": {
      "caption": "Aortic, arterial, and joint risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "taad",
          "name": "Thoracic aortic aneurysm or dissection, any diagnosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "aortic-event",
          "name": "Aortic dissection or aortic aneurysm surgery",
          "women": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "By age 54",
            "citations": {
              "risk": [
                "smad3Hostetler"
              ]
            }
          },
          "men": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "By age 54",
            "citations": {
              "risk": [
                "smad3Hostetler"
              ]
            }
          }
        },
        {
          "id": "root",
          "name": "Aortic root aneurysm",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arterial",
          "name": "Aneurysm of other thoracic or abdominal arteries",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cerebrovascular",
          "name": "Cerebrovascular abnormality, of 16 imaged",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "osteoarthritis",
          "name": "Early-onset osteoarthritis or osteochondritis dissecans",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SMAD4": {
    "table": {
      "caption": "Cancer and vascular risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any",
          "name": "Any cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "10%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "smad4ForceBlog"
              ]
            }
          },
          "men": {
            "risk": "10%",
            "relative": "Not established",
            "horizon": "Lifetime estimate",
            "citations": {
              "risk": [
                "smad4ForceBlog"
              ]
            }
          }
        },
        {
          "id": "hht",
          "name": "Any HHT feature",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pavm",
          "name": "Pulmonary AVM",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver-vm",
          "name": "Liver AVM",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "brain-vm",
          "name": "Brain AVM",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "aorta",
          "name": "Thoracic aortopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Gastric cancer estimate",
          "rows": [
            {
              "text": "The table uses the SMAD4-specific guideline summary. The 30% estimate in the Japanese guideline is for juvenile polyposis overall and is retained in Study details."
            }
          ],
          "sources": [
            "smad4ForceBlog",
            "smad4Japan"
          ]
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "colorectal"
      ],
      "unmapped": []
    }
  },
  "SMAD9": {
    "table": {
      "caption": "Pulmonary arterial hypertension risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "pah",
          "name": "Pulmonary arterial hypertension",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "SMARCA4": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "sccoht",
          "name": "Small cell carcinoma of the ovary, hypercalcemic type",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "rhabdoid",
          "name": "Rhabdoid tumors, infancy and early childhood",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "uterine-sarcoma",
          "name": "SMARCA4-deficient uterine sarcoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "sccoht"
      ],
      "unmapped": []
    }
  },
  "SMARCB1": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "schwannomas",
          "name": "Schwannomatosis: multiple schwannomas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "meningioma",
          "name": "Meningioma, in SMARCB1-related schwannomatosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mpnst",
          "name": "Malignant peripheral nerve sheath tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "rhabdoid",
          "name": "Rhabdoid tumors, infancy and early childhood",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "meningioma"
      ],
      "unmapped": []
    }
  },
  "STK11": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "all",
          "name": "All cancers",
          "women": {
            "risk": "37–85%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf",
                "stk11Hearle"
              ]
            }
          },
          "men": {
            "risk": "18–85%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf",
                "stk11Hearle"
              ]
            }
          }
        },
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "14.5–45%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf",
                "stk11Hearle"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gi",
          "name": "Any gastrointestinal cancer",
          "women": {
            "risk": "51–57%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Hearle",
                "stk11VanLier"
              ]
            }
          },
          "men": {
            "risk": "51–57%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Hearle",
                "stk11VanLier"
              ]
            }
          }
        },
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "4.7%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf"
              ]
            }
          },
          "men": {
            "risk": "4.7%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf"
              ]
            }
          }
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "29%",
            "relative": "Not established",
            "horizon": "By age 64",
            "citations": {
              "risk": [
                "stk11Giardiello"
              ]
            }
          },
          "men": {
            "risk": "29%",
            "relative": "Not established",
            "horizon": "By age 64",
            "citations": {
              "risk": [
                "stk11Giardiello"
              ]
            }
          }
        },
        {
          "id": "small-bowel",
          "name": "Small bowel cancer",
          "women": {
            "risk": "1.7%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf"
              ]
            }
          },
          "men": {
            "risk": "1.7%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf"
              ]
            }
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "4.5–26%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf",
                "stk11Korsse"
              ]
            }
          },
          "men": {
            "risk": "4.5–26%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf",
                "stk11Korsse"
              ]
            }
          }
        },
        {
          "id": "lung",
          "name": "Lung cancer",
          "women": {
            "risk": "7–17%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Lung"
              ]
            }
          },
          "men": {
            "risk": "7–17%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Lung"
              ]
            }
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "1.4%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf"
              ]
            }
          },
          "men": null
        },
        {
          "id": "cervical",
          "name": "Cervical adenocarcinoma",
          "women": {
            "risk": "7.7%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "stk11Predidf"
              ]
            }
          },
          "men": null
        },
        {
          "id": "uterine",
          "name": "Uterine cancer",
          "women": {
            "risk": "9%",
            "relative": "Not established",
            "horizon": "By age 64",
            "citations": {
              "risk": [
                "stk11Giardiello"
              ]
            }
          },
          "men": null
        },
        {
          "id": "testicular",
          "name": "Sertoli cell testicular tumors",
          "women": null,
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TCAP": {
    "table": {
      "caption": "Muscle, heart, and breathing risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "weakness",
          "name": "Progressive limb-girdle weakness",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "walking-aids",
          "name": "Need for walking aids",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cardiac",
          "name": "Cardiac involvement",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "respiratory",
          "name": "Respiratory involvement",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TFR2": {
    "table": {
      "caption": "Iron overload and organ involvement",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "biochemical",
          "name": "Biochemical iron overload",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver",
          "name": "Liver fibrosis or cirrhosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arthropathy",
          "name": "Arthropathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "diabetes",
          "name": "Diabetes",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hypogonadism",
          "name": "Hypogonadism",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cardiomyopathy",
          "name": "Cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "liver-cancer",
          "name": "Primary liver cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TGFB2": {
    "table": {
      "caption": "Aortic and arterial risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "taad",
          "name": "Thoracic aortic aneurysm or dissection, any diagnosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "root",
          "name": "Aortic root aneurysm",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dissection",
          "name": "Aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cerebrovascular",
          "name": "Cerebrovascular disease (intracranial aneurysm or hemorrhage)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mitral",
          "name": "Mitral valve prolapse",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TGFB3": {
    "table": {
      "caption": "Aortic, arterial, and heart risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "dilation",
          "name": "Aortic dilation (Z-score above 2)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dissection",
          "name": "Aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arterial",
          "name": "Aneurysm of other arteries",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "tortuosity",
          "name": "Arterial tortuosity",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mitral",
          "name": "Mitral valve prolapse",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arvc",
          "name": "Arrhythmogenic right ventricular cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TGFBR1": {
    "table": {
      "caption": "Aortic and arterial risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "taad",
          "name": "Thoracic aortic aneurysm or dissection, any diagnosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "aortic-event",
          "name": "Aortic dissection or preventive aortic surgery",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dissection",
          "name": "Aortic dissection, type A or B",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "type-a",
          "name": "Type A aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arterial",
          "name": "Extra-aortic arterial event (repair, dissection, or rupture)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "intracranial",
          "name": "Intracranial aneurysm",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pregnancy",
          "name": "Aortic dissection in pregnancy, per pregnancy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        },
        {
          "id": "msse",
          "name": "Multiple self-healing squamous epithelioma (loss-of-function variants)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TGFBR2": {
    "table": {
      "caption": "Aortic and arterial risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "taad",
          "name": "Thoracic aortic aneurysm or dissection, any diagnosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "type-a",
          "name": "Type A aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "type-b",
          "name": "Type B aortic dissection",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "arterial",
          "name": "Extra-aortic arterial event (repair, dissection, or rupture)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "intracranial",
          "name": "Intracranial aneurysm",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "chd",
          "name": "Congenital heart defect (bicuspid valve, septal defect, patent ductus)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TMEM127": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "ppgl",
          "name": "Pheochromocytoma or paraganglioma (any)",
          "women": {
            "risk": "41%",
            "relative": "Not established",
            "horizon": "By age 40 · family study",
            "citations": {
              "risk": [
                "tmem127Bausch"
              ]
            }
          },
          "men": {
            "risk": "41%",
            "relative": "Not established",
            "horizon": "By age 40 · family study",
            "citations": {
              "risk": [
                "tmem127Bausch"
              ]
            }
          }
        },
        {
          "id": "bilateral",
          "name": "Pheochromocytoma in both adrenal glands",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pgl",
          "name": "Paraganglioma, including head and neck",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "rcc",
          "name": "Kidney cancer (renal cell carcinoma)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TMEM43": {
    "table": {
      "caption": "Cardiac risk with p.Ser358Leu",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "clinical",
          "name": "Any clinical cardiac feature",
          "women": {
            "risk": "67%",
            "relative": "Not established",
            "horizon": "By age 50",
            "citations": {
              "risk": [
                "tmem43Merner"
              ]
            }
          },
          "men": {
            "risk": "89%",
            "relative": "Not established",
            "horizon": "By age 50",
            "citations": {
              "risk": [
                "tmem43Merner"
              ]
            }
          }
        },
        {
          "id": "death",
          "name": "Death without an ICD",
          "women": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "By age 71 · historical cohort",
            "citations": {
              "risk": [
                "tmem43Hodgkinson2005"
              ]
            }
          },
          "men": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "By age 39 · historical cohort",
            "citations": {
              "risk": [
                "tmem43Hodgkinson2005"
              ]
            }
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lv-enlargement",
          "name": "Left ventricular enlargement",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ectopy",
          "name": "Frequent ventricular ectopy (200 or more PVCs per 24 h)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "heart-failure",
          "name": "Heart failure",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TNNC1": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TNNI3": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "60%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "tnni3Topriceanu"
              ]
            }
          },
          "men": {
            "risk": "60%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "tnni3Topriceanu"
              ]
            }
          }
        },
        {
          "id": "cm-hf",
          "name": "Cardiomyopathy or heart failure diagnosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mace",
          "name": "Death or major cardiac event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd-pre",
          "name": "Sudden cardiac death before hypertrophy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "family",
        "population"
      ],
      "excludedRows": [
        "cm-hf",
        "mace",
        "scd-pre"
      ],
      "unmapped": []
    }
  },
  "TNNT2": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "15-year follow-up · carriers",
            "citations": {
              "risk": [
                "tnnt2Lorenzini"
              ]
            }
          },
          "men": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "15-year follow-up · carriers",
            "citations": {
              "risk": [
                "tnnt2Lorenzini"
              ]
            }
          }
        },
        {
          "id": "cm-hf",
          "name": "Cardiomyopathy or heart failure diagnosis",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "mace",
          "name": "Death or major cardiac event",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd-pre",
          "name": "Sudden cardiac death before hypertrophy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "family",
        "population"
      ],
      "excludedRows": [
        "cm-hf",
        "mace",
        "scd-pre"
      ],
      "unmapped": []
    }
  },
  "TP53": {
    "table": {
      "caption": "Cancer risk",
      "rowHeader": "Cancer",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "breast",
          "name": "Breast cancer",
          "women": {
            "risk": "71%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "tp53Fortuno"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "soft-tissue-sarcoma",
          "name": "Soft tissue sarcoma",
          "women": {
            "risk": "15%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "tp53Mai"
              ]
            }
          },
          "men": {
            "risk": "22%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "tp53Mai"
              ]
            }
          }
        },
        {
          "id": "bone-sarcoma",
          "name": "Bone sarcoma (osteosarcoma)",
          "women": {
            "risk": "5%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "tp53Mai"
              ]
            }
          },
          "men": {
            "risk": "11%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "tp53Mai"
              ]
            }
          }
        },
        {
          "id": "brain",
          "name": "Brain tumor",
          "women": {
            "risk": "6%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "tp53Mai"
              ]
            }
          },
          "men": {
            "risk": "19%",
            "relative": "Not established",
            "horizon": "By age 70",
            "citations": {
              "risk": [
                "tp53Mai"
              ]
            }
          }
        },
        {
          "id": "adrenocortical",
          "name": "Adrenocortical carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "leukemia",
          "name": "Leukemia",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "2%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "tp53Fortuno"
              ]
            }
          }
        },
        {
          "id": "prostate",
          "name": "Prostate cancer",
          "women": null,
          "men": {
            "risk": "22%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "tp53Fortuno"
              ]
            }
          }
        },
        {
          "id": "colorectal",
          "name": "Colorectal cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "12%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "tp53Fortuno"
              ]
            }
          }
        },
        {
          "id": "lung",
          "name": "Lung cancer",
          "women": {
            "risk": "7%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "tp53Fortuno"
              ]
            }
          },
          "men": {
            "risk": "9%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "tp53Fortuno"
              ]
            }
          }
        },
        {
          "id": "melanoma",
          "name": "Melanoma",
          "women": {
            "risk": "8%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "tp53Fortuno"
              ]
            }
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ovarian",
          "name": "Ovarian cancer",
          "women": {
            "risk": "6%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "tp53Fortuno"
              ]
            }
          },
          "men": null
        },
        {
          "id": "gastric",
          "name": "Gastric cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "4%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "tp53Fortuno"
              ]
            }
          }
        },
        {
          "id": "pancreatic",
          "name": "Pancreatic cancer",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "4%",
            "relative": "Not established",
            "horizon": "By age 60",
            "citations": {
              "risk": [
                "tp53Fortuno"
              ]
            }
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TPM1": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy",
          "women": {
            "risk": "49%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "tpm1Topriceanu"
              ]
            }
          },
          "men": {
            "risk": "49%",
            "relative": "Not established",
            "horizon": "At assessment · carrier relatives",
            "citations": {
              "risk": [
                "tpm1Topriceanu"
              ]
            }
          }
        },
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lvnc",
          "name": "Left ventricular noncompaction",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "scd",
          "name": "Sudden cardiac death or cardiac arrest",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "family"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TRDN": {
    "table": {
      "caption": "Arrhythmic and muscle features",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "arrest",
          "name": "Cardiac arrest as first presentation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "syncope",
          "name": "Syncope as first presentation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "twi",
          "name": "Precordial T-wave inversion",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "qt",
          "name": "Transient QT prolongation above 480 ms",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ectopy",
          "name": "Ventricular ectopy on exercise testing",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "breakthrough",
          "name": "Recurrent cardiac events despite treatment",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "myopathy",
          "name": "Mild skeletal myopathy or proximal weakness",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TSC1": {
    "table": {
      "caption": "Tuberous sclerosis manifestations",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "aml",
          "name": "Renal angiomyolipoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "renal-cysts",
          "name": "Multiple renal cysts",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "rcc",
          "name": "Renal cell carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lam",
          "name": "Lymphangioleiomyomatosis (LAM)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "epilepsy",
          "name": "Epilepsy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "intellectual",
          "name": "Intellectual disability",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "autism",
          "name": "Autism spectrum disorder",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "sega",
          "name": "Subependymal giant cell astrocytoma (SEGA)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "angiofibroma",
          "name": "Facial angiofibromas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "retinal",
          "name": "Retinal astrocytic hamartomas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TSC2": {
    "table": {
      "caption": "Tuberous sclerosis manifestations",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "aml",
          "name": "Renal angiomyolipoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "renal-cysts",
          "name": "Multiple renal cysts",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "rcc",
          "name": "Renal cell carcinoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "lam",
          "name": "Lymphangioleiomyomatosis (LAM)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "epilepsy",
          "name": "Epilepsy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "intellectual",
          "name": "Intellectual disability",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "autism",
          "name": "Autism spectrum disorder",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "sega",
          "name": "Subependymal giant cell astrocytoma (SEGA)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "angiofibroma",
          "name": "Facial angiofibromas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "retinal",
          "name": "Retinal astrocytic hamartomas",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TTN": {
    "table": {
      "caption": "Cardiomyopathy and rhythm risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "dcm",
          "name": "Dilated cardiomyopathy",
          "women": {
            "risk": "9.8%",
            "relative": "Not established",
            "horizon": "At assessment · population carriers",
            "citations": {
              "risk": [
                "ttnMcGurk"
              ]
            }
          },
          "men": {
            "risk": "9.8%",
            "relative": "Not established",
            "horizon": "At assessment · population carriers",
            "citations": {
              "risk": [
                "ttnMcGurk"
              ]
            }
          }
        },
        {
          "id": "low-ef",
          "name": "Reduced LVEF without heart failure",
          "women": {
            "risk": "18.5%",
            "relative": "Not established",
            "horizon": "At assessment · population carriers",
            "citations": {
              "risk": [
                "ttnPirruccello"
              ]
            }
          },
          "men": {
            "risk": "18.5%",
            "relative": "Not established",
            "horizon": "At assessment · population carriers",
            "citations": {
              "risk": [
                "ttnPirruccello"
              ]
            }
          }
        },
        {
          "id": "heart-failure",
          "name": "Heart failure",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "af",
          "name": "Atrial fibrillation",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "ppcm",
          "name": "Peripartum cardiomyopathy",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": null
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "unselected"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "TTR": {
    "table": {
      "caption": "Amyloidosis risk by variant",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "v122i-hf",
          "name": "V122I, heart failure prevalence, hospital biobank, age 50 years or older",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "v122i-hf75",
          "name": "V122I, heart failure by age 75",
          "women": {
            "risk": "16.7%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "ttrParker"
              ]
            }
          },
          "men": {
            "risk": "16.7%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "ttrParker"
              ]
            }
          }
        },
        {
          "id": "v122i-any75",
          "name": "V122I, any amyloid-type diagnosis by age 75",
          "women": {
            "risk": "37.4%",
            "relative": "2.7×",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "ttrParker"
              ],
              "relative": [
                "ttrParker"
              ]
            }
          },
          "men": {
            "risk": "37.4%",
            "relative": "2.7×",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "ttrParker"
              ],
              "relative": [
                "ttrParker"
              ]
            }
          }
        },
        {
          "id": "v122i-pn",
          "name": "V122I, polyneuropathy by age 75",
          "women": {
            "risk": "7.9%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "ttrParker"
              ]
            }
          },
          "men": {
            "risk": "7.9%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "ttrParker"
              ]
            }
          }
        },
        {
          "id": "v122i-cts",
          "name": "V122I, carpal tunnel syndrome by age 75",
          "women": {
            "risk": "13.2%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "ttrParker"
              ]
            }
          },
          "men": {
            "risk": "13.2%",
            "relative": "Not established",
            "horizon": "By age 75",
            "citations": {
              "risk": [
                "ttrParker"
              ]
            }
          }
        },
        {
          "id": "v122i-overt",
          "name": "V122I, overt cardiomyopathy on echocardiography after 65",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "v30m-pt",
          "name": "V30M, disease by age 70, Portuguese families",
          "women": {
            "risk": "91%",
            "relative": "Not established",
            "horizon": "By age 70 · family study",
            "citations": {
              "risk": [
                "ttrClinGenAct"
              ]
            }
          },
          "men": {
            "risk": "91%",
            "relative": "Not established",
            "horizon": "By age 70 · family study",
            "citations": {
              "risk": [
                "ttrClinGenAct"
              ]
            }
          }
        },
        {
          "id": "v30m-fr",
          "name": "V30M, disease by age 70, French families",
          "women": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "By age 70 · French families",
            "citations": {
              "risk": [
                "ttrClinGenAct"
              ]
            }
          },
          "men": {
            "risk": "50%",
            "relative": "Not established",
            "horizon": "By age 70 · French families",
            "citations": {
              "risk": [
                "ttrClinGenAct"
              ]
            }
          }
        },
        {
          "id": "v30m-se",
          "name": "V30M, disease by age 70, Swedish families",
          "women": {
            "risk": "36%",
            "relative": "Not established",
            "horizon": "By age 70 · Swedish families",
            "citations": {
              "risk": [
                "ttrClinGenAct"
              ]
            }
          },
          "men": {
            "risk": "36%",
            "relative": "Not established",
            "horizon": "By age 70 · Swedish families",
            "citations": {
              "risk": [
                "ttrClinGenAct"
              ]
            }
          }
        },
        {
          "id": "cardiac-symptomatic",
          "name": "Mixed variants, cardiac disease if symptomatic",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Comparison basis",
          "rows": [
            {
              "text": "The comparison is with UK Biobank participants of African ancestry without the V122I variant in the same study. These are descriptive probability comparisons, not adjusted study effects. V122I, any amyloid-type diagnosis by age 75 (women): 37.4% divided by 13.8% (by age 75). V122I, any amyloid-type diagnosis by age 75 (men): 37.4% divided by 13.8% (by age 75)."
            }
          ],
          "sources": [
            "ttrParker"
          ]
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [
        "v122i-hf",
        "v122i-overt",
        "cardiac-symptomatic"
      ],
      "unmapped": []
    }
  },
  "VCL": {
    "table": {
      "caption": "Cardiomyopathy risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "dcm-lof",
          "name": "Dilated cardiomyopathy, loss-of-function variant",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dcm-missense",
          "name": "Dilated cardiomyopathy, missense variant",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "hcm",
          "name": "Hypertrophic cardiomyopathy (ClinGen Disputed)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Evidence limits",
          "rows": [
            {
              "text": "Some associations or estimates are less established. The underlying study detail identifies the limited, disputed, or unconfirmed findings. An estimate does not by itself determine screening or referral."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "VHL": {
    "table": {
      "caption": "Tumor risk",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "any",
          "name": "Any VHL manifestation",
          "women": {
            "risk": "87%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "vhlBinderupPenetrance"
              ]
            }
          },
          "men": {
            "risk": "87%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "vhlBinderupPenetrance"
              ]
            }
          }
        },
        {
          "id": "cerebellar-hb",
          "name": "Cerebellar hemangioblastoma",
          "women": {
            "risk": "84%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "vhlMaher1990"
              ]
            }
          },
          "men": {
            "risk": "84%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "vhlMaher1990"
              ]
            }
          }
        },
        {
          "id": "cns-hb",
          "name": "CNS hemangioblastoma, any site (brain and spinal cord)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "retinal-hb",
          "name": "Retinal hemangioblastoma",
          "women": {
            "risk": "70%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "vhlMaher1990"
              ]
            }
          },
          "men": {
            "risk": "70%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "vhlMaher1990"
              ]
            }
          }
        },
        {
          "id": "rcc",
          "name": "Kidney cancer (clear cell renal cell carcinoma)",
          "women": {
            "risk": "69%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "vhlMaher1990"
              ]
            }
          },
          "men": {
            "risk": "69%",
            "relative": "Not established",
            "horizon": "By age 60 · clinical cohort",
            "citations": {
              "risk": [
                "vhlMaher1990"
              ]
            }
          }
        },
        {
          "id": "ppgl",
          "name": "Pheochromocytoma or paraganglioma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pnet",
          "name": "Pancreatic neuroendocrine tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "pancreatic-cyst",
          "name": "Pancreatic cyst or serous cystadenoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "elst",
          "name": "Endolymphatic sac tumor (inner ear)",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Reading the estimates",
          "rows": [
            {
              "text": "The period or age beneath each value belongs to that estimate. Values measured in carrier relatives or clinical cohorts may differ from those in people identified by population screening."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  },
  "WT1": {
    "table": {
      "caption": "Clinical features",
      "rowHeader": "Condition",
      "inlineReferences": true,
      "groups": [
        "women",
        "men"
      ],
      "measures": [
        {
          "key": "risk",
          "label": "Absolute risk (%)"
        },
        {
          "key": "relative",
          "label": "Relative risk (×)*"
        }
      ],
      "rows": [
        {
          "id": "proteinuria",
          "name": "Persistent proteinuria",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "srns",
          "name": "Steroid-resistant nephrotic syndrome",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "kidney-failure",
          "name": "Kidney failure",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "wilms",
          "name": "Wilms tumor",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "dsd",
          "name": "46,XY disorder of sex development",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gonadal-insufficiency",
          "name": "Early gonadal insufficiency",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "gonadoblastoma",
          "name": "Gonadoblastoma",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        },
        {
          "id": "cakut",
          "name": "Kidney and urinary tract malformations",
          "women": {
            "risk": "Not established",
            "relative": "Not established"
          },
          "men": {
            "risk": "Not established",
            "relative": "Not established"
          }
        }
      ],
      "note": "All risks are estimates. *Relative risks are calculated from published absolute-risk estimates."
    },
    "riskDetails": {
      "heading": "About these estimates",
      "notes": [],
      "sections": [
        {
          "title": "Why the table has no percentage estimate",
          "rows": [
            {
              "text": "The curated sources do not establish a comparable carrier-risk percentage for these outcomes. Frequencies among diagnosed patients, ages at diagnosis, and case reports remain in Study details; they are not presented as the chance that a carrier will develop a condition."
            }
          ],
          "sources": []
        },
        {
          "title": "Relative risk",
          "rows": [
            {
              "text": "A comparable probability ratio is not established in this reference. Odds ratios, hazard ratios, standardized incidence ratios, and rates per year are different measures; they remain identified as such in Study details."
            }
          ],
          "sources": []
        },
        {
          "title": "Women and men",
          "rows": [
            {
              "text": "Where the source does not provide separate estimates by sex, the pooled estimate is repeated in both columns. The genotype and any variant restrictions remain part of the estimate."
            }
          ],
          "sources": []
        }
      ]
    },
    "retainStudyDetails": true,
    "review": {
      "eligibleMeasures": [
        "risk50",
        "risk80",
        "system70",
        "byAge",
        "risk70",
        "risk60",
        "risk64",
        "by70",
        "by60",
        "by40",
        "cum",
        "penetrance",
        "pen",
        "risk",
        "lifetime",
        "life"
      ],
      "excludedRows": [],
      "unmapped": []
    }
  }
};
export const references = Object.fromEntries(Object.entries(originalReferences).map(([symbol, record]) => {
 const view = presentation[symbol];
 if (!view) throw new Error('Missing reviewed reference format: '+symbol);
 const originalDetail=view.studyDetails||(view.retainStudyDetails?record.riskDetails:null);
 const studyDetails=originalDetail?{...originalDetail,notes:[view.tableNote||record.table.note,...originalDetail.notes].filter(Boolean).map(note=>note.replaceAll('†',''))}:null;
 return [symbol, {...record, summary:view.summary||record.summary, table:view.table, riskDetails:view.riskDetails,
  studyDetails,
  plans:record.plans.all?{women:record.plans.all,men:record.plans.all}:record.plans}];
}));
