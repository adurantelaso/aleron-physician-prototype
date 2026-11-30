// What can be ordered behind the order search, by kind: the laboratory tests a commercial
// laboratory offers that adult preventive and primary care orders, the imaging studies, the
// diagnostic tests and the specialties a referral goes to. Names only. Where two names mean
// one thing, the entry carries the other as `also`, so a search by either finds it. The
// order catalog's common choices (ordering.js) are among them, under the same names.

const entries = (list) => Object.freeze(list.map((item) => Object.freeze(typeof item === 'string' ? { what: item, also: [] } : { what: item[0], also: item.slice(1) })));

export const LAB_TESTS = entries([
  ['Lipid panel and ApoB', 'Cholesterol', 'LDL', 'Apolipoprotein B'], ['Lipoprotein(a)', 'Lp(a)'], ['HbA1c', 'A1c', 'Hemoglobin A1c', 'Glycated hemoglobin'],
  ['Comprehensive metabolic panel', 'CMP'], ['Renal function panel, UACR', 'Urine albumin-creatinine ratio', 'Microalbumin'], ['TSH and free T4', 'Thyroid function'],
  ['High-sensitivity CRP', 'hs-CRP', 'C-reactive protein'], ['Complete blood count', 'CBC'], ['Iron studies and ferritin', 'Ferritin', 'TIBC'], ['PSA, total and free', 'Prostate-specific antigen'],
  ['Cystatin C with eGFR', 'Cystatin C'], ['Fasting insulin and glucose', 'HOMA-IR'], ['Urinalysis', 'UA'], ['Thyroid peroxidase antibodies', 'TPO antibodies', 'Anti-TPO'],
  ['Vitamin D, 25-hydroxy', '25-OH vitamin D'], ['Vitamin B12 and folate', 'Cobalamin'], ['Celiac serology (tTG-IgA, total IgA)', 'Tissue transglutaminase'], ['Fecal immunochemical test (FIT)', 'FIT'],
  ['Lipid panel', 'Cholesterol', 'LDL'], ['Apolipoprotein B', 'ApoB'], ['LDL cholesterol, direct', 'Direct LDL'], ['LDL particle number (NMR)', 'NMR LipoProfile', 'LDL-P'],
  ['Basic metabolic panel', 'BMP'], ['Hepatic function panel', 'Liver function tests', 'LFTs'], ['Glucose, fasting', 'Fasting glucose', 'FPG'], ['Glucose tolerance test, 2 hours', 'OGTT'],
  ['Insulin, fasting'], ['C-peptide'], ['Fructosamine'], ['Uric acid', 'Urate'], ['Magnesium'], ['Phosphorus'], ['Calcium, ionized'],
  ['Creatinine with eGFR', 'eGFR'], ['Urine albumin-creatinine ratio', 'UACR', 'Microalbumin'], ['Urine protein-creatinine ratio', 'UPCR'], ['Urine culture'],
  ['TSH', 'Thyroid-stimulating hormone'], ['Free T4', 'Thyroxine'], ['Free T3', 'Triiodothyronine'], ['Thyroglobulin antibodies'],
  ['Ferritin'], ['Iron and total iron-binding capacity', 'TIBC'], ['Reticulocyte count'], ['Vitamin B12', 'Cobalamin'], ['Folate, serum'], ['Methylmalonic acid', 'MMA'], ['Homocysteine'],
  ['Hemoglobin electrophoresis'], ['Prothrombin time with INR', 'PT/INR'], ['Partial thromboplastin time', 'PTT'], ['Erythrocyte sedimentation rate', 'ESR', 'Sed rate'],
  ['NT-proBNP', 'BNP'], ['Troponin, high-sensitivity'], ['Creatine kinase', 'CK'], ['Lipase'], ['Amylase'], ['Gamma-glutamyl transferase', 'GGT'],
  ['Hepatitis C antibody', 'HCV'], ['Hepatitis B surface antigen', 'HBsAg'], ['Hepatitis B surface antibody'], ['Hepatitis A antibody'], ['HIV-1/2 antigen and antibody', 'HIV screen'],
  ['Syphilis screen', 'RPR', 'Treponemal antibody'], ['Chlamydia and gonorrhea, NAAT', 'STI screen'], ['Measles, mumps and rubella immunity', 'MMR titers'], ['Varicella antibody'],
  ['Testosterone, total and free', 'Testosterone'], ['Sex hormone-binding globulin', 'SHBG'], ['Estradiol'], ['Follicle-stimulating hormone', 'FSH'], ['Luteinizing hormone', 'LH'],
  ['Prolactin'], ['DHEA sulfate', 'DHEA-S'], ['Cortisol, morning', 'AM cortisol'], ['Parathyroid hormone', 'PTH'], ['Insulin-like growth factor 1', 'IGF-1'],
  ['Antinuclear antibodies', 'ANA'], ['Rheumatoid factor', 'RF'], ['Cyclic citrullinated peptide antibodies', 'Anti-CCP'], ['Omega-3 index'], ['Hemoglobin A1c with estimated average glucose', 'eAG'],
  ['Stool occult blood', 'gFOBT'], ['Multitarget stool DNA test', 'Cologuard'], ['Hepatitis B core antibody'], ['Zinc'], ['Pregnancy test, serum hCG', 'hCG']
]);

export const IMAGING_STUDIES = entries([
  ['Coronary artery calcium score (CT)', 'CAC', 'Calcium score', 'Agatston'], ['Coronary CT angiography', 'CCTA', 'CTA coronary'], ['Low-dose chest CT, lung cancer screening', 'LDCT', 'Lung screening'],
  ['Carotid ultrasound', 'Carotid duplex', 'Carotid IMT'], ['Echocardiogram', 'Echo', 'TTE'], ['Bone density scan (DEXA)', 'DXA', 'Bone densitometry'], ['DEXA body composition', 'DXA body composition'],
  ['Abdominal ultrasound', 'Liver ultrasound'], ['Prostate MRI, multiparametric', 'mpMRI'], ['Abdominal aortic ultrasound', 'AAA screening'], ['Thyroid ultrasound'], ['Renal ultrasound', 'Kidney ultrasound'],
  ['Pelvic ultrasound'], ['Transvaginal ultrasound'], ['Scrotal ultrasound', 'Testicular ultrasound'], ['Breast ultrasound'], ['Screening mammogram', 'Mammography'], ['Diagnostic mammogram'],
  ['Breast MRI'], ['Chest X-ray', 'CXR'], ['Chest CT'], ['Abdomen and pelvis CT', 'CT abdomen'], ['CT colonography', 'Virtual colonoscopy'], ['Liver elastography', 'FibroScan', 'Shear wave elastography'],
  ['MRI brain'], ['MRI lumbar spine'], ['MRI knee'], ['X-ray, knee'], ['X-ray, lumbar spine'], ['Venous duplex ultrasound, legs', 'DVT ultrasound'], ['Arterial duplex ultrasound, legs'],
  ['Cardiac MRI'], ['Whole-body MRI']
]);

export const DIAGNOSTIC_TESTS = entries([
  ['12-lead ECG', 'EKG', 'Electrocardiogram'], ['Exercise stress test', 'Treadmill test'], ['Cardiopulmonary exercise test', 'CPET', 'VO2max test'],
  ['Home sleep apnea test', 'HSAT', 'Sleep study'], ['Ambulatory heart monitor, 14 days', 'Holter', 'Zio patch', 'Event monitor'], ['Ambulatory blood pressure monitor, 24 hours', 'ABPM'],
  ['Stress echocardiogram', 'Stress echo'], ['Nuclear stress test', 'Myocardial perfusion imaging', 'SPECT'], ['Ankle-brachial index', 'ABI'], ['Spirometry', 'Pulmonary function test', 'PFT'],
  ['Full pulmonary function tests', 'Lung volumes', 'DLCO'], ['In-laboratory sleep study', 'Polysomnography', 'PSG'], ['Ambulatory heart monitor, 48 hours', 'Holter'],
  ['Continuous glucose monitor, 14 days', 'CGM'], ['Resting metabolic rate', 'RMR', 'Indirect calorimetry'], ['Audiogram', 'Hearing test']
]);

export const SPECIALTIES = entries([
  ['Cardiology', 'Heart'], ['Sleep medicine', 'Sleep'], ['Endocrinology', 'Diabetes', 'Thyroid'], ['Nephrology', 'Kidney'], ['Urology'], ['Gastroenterology', 'GI', 'Colonoscopy'],
  ['Genetic counseling', 'Genetics'], ['Registered dietitian', 'Nutrition', 'Dietitian'], ['Lipid clinic', 'Preventive cardiology'], ['Electrophysiology', 'Arrhythmia'],
  ['Vascular surgery'], ['Pulmonology', 'Lung'], ['Hepatology', 'Liver'], ['Rheumatology'], ['Hematology'], ['Oncology', 'Cancer'], ['Breast surgery', 'High-risk breast clinic'],
  ['Dermatology', 'Skin'], ['Neurology'], ['Psychiatry'], ['Psychology', 'Therapy'], ['Behavioral sleep medicine', 'CBT-I'], ['Obstetrics and gynecology', 'OB/GYN', 'Gynecology'],
  ['Orthopedics'], ['Sports medicine'], ['Physical therapy', 'PT'], ['Ophthalmology', 'Eye'], ['Optometry'], ['Otolaryngology', 'ENT'], ['Allergy and immunology', 'Allergy'],
  ['Bariatric surgery', 'Weight loss surgery'], ['Obesity medicine', 'Weight management'], ['Exercise physiology'], ['Dentistry', 'Dental']
]);
