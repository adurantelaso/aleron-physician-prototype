// Reference ranges as Quest Diagnostics prints them on an adult's report, for the analytes of
// the Quest Elite Health Profile that carry no clinical target of their own in the chart
// (dashboardApp.js, LAB_DISPLAY_METADATA, holds those: lipids, glucose, HbA1c, eGFR and the
// like). Read from Quest's test directory and Quest-format sample reports on 2026-11-19; each
// value was read on the page, none is from memory. `all` is one range for every adult; `male`
// and `female` where Quest prints them apart; `bands` where the range moves with age:
// [from age, to age, male, female], covering ages 30 to 69. Quest prints no range for the
// differential percentages, so they have none here. Three choices of test, where the panel's
// page does not name the assay: insulin is Insulin, Free (Bioactive); testosterone is the
// mass spectrometry assay; vitamin D is the immunoassay.
export const QUEST_REFERENCE_RANGES = Object.freeze({
  wbc: { all: '3.8-10.8' },
  rbc: { male: '4.20-5.80', female: '3.80-5.10' },
  hemoglobin: { male: '13.2-17.1', female: '11.7-15.5' },
  hematocrit: { male: '38.5-50.0', female: '35.0-45.0' },
  mcv: { all: '80.0-100.0' },
  mch: { all: '27.0-33.0' },
  mchc: { all: '32.0-36.0' },
  rdw: { all: '11.0-15.0' },
  platelets: { all: '140-400' },
  mpv: { all: '7.5-12.5' },
  absolute_neutrophils: { all: '1500-7800' },
  absolute_lymphocytes: { all: '850-3900' },
  absolute_monocytes: { all: '200-950' },
  absolute_eosinophils: { all: '15-500' },
  absolute_basophils: { all: '0-200' },
  bun: { all: '7-25' },
  creatinine: { bands: [[30, 39, '0.60-1.26', '0.50-0.97'], [40, 49, '0.60-1.29', '0.50-0.99'], [50, 59, '0.70-1.30', '0.50-1.03'], [60, 69, '0.70-1.35', '0.50-1.05']] },
  sodium: { all: '135-146' },
  potassium: { all: '3.5-5.3' },
  chloride: { all: '98-110' },
  carbon_dioxide: { all: '20-32' },
  calcium: { bands: [[30, 49, '8.6-10.3', '8.6-10.2'], [50, 69, '8.6-10.3', '8.6-10.4']] },
  total_protein: { all: '6.1-8.1' },
  albumin: { all: '3.6-5.1' },
  globulin: { all: '1.9-3.7' },
  albumin_globulin_ratio: { all: '1.0-2.5' },
  total_bilirubin: { all: '0.2-1.2' },
  alkaline_phosphatase: { bands: [[30, 49, '36-130', '31-125'], [50, 69, '35-144', '37-153']] },
  ast: { bands: [[30, 44, '10-40', '10-30'], [45, 49, '10-40', '10-35'], [50, 69, '10-35', '10-35']] },
  alt: { male: '9-46', female: '6-29' },
  chol_hdl_ratio: { all: '<5.0' },
  cholesterol_hdl_ratio: { all: '<5.0' },
  non_hdl: { all: '<130' },
  non_hdl_cholesterol: { all: '<130' },
  urine_color: { all: 'Yellow' },
  urine_appearance: { all: 'Clear' },
  urine_specific_gravity: { all: '1.001-1.035' },
  urine_ph: { all: '5.0-8.0' },
  urine_glucose: { all: 'Negative' },
  urine_bilirubin: { all: 'Negative' },
  urine_ketones: { all: 'Negative' },
  urine_occult_blood: { all: 'Negative' },
  urine_protein: { all: 'Negative' },
  urine_nitrite: { all: 'Negative' },
  urine_leukocyte_esterase: { all: 'Negative' },
  urine_wbc: { all: '≤5' },
  urine_rbc: { all: '≤2' },
  urine_squamous_epithelial_cells: { all: '≤5' },
  urine_bacteria: { all: 'None seen' },
  urine_hyaline_casts: { all: 'None seen' },
  insulin: { all: '1.5-14.9' },
  free_insulin: { all: '1.5-14.9' },
  insulin_free: { all: '1.5-14.9' },
  fasting_insulin: { all: '1.5-14.9' },
  tsh: { all: '0.40-4.50' },
  free_t4: { all: '0.8-1.8' },
  free_t3: { all: '2.3-4.2' },
  testosterone_total: { male: '250-1100', female: '2-45' },
  vitamin_d_25_oh: { all: '30-100' },
  ferritin: { bands: [[30, 40, '38-380', '16-154'], [41, 59, '38-380', '16-232'], [60, 60, '24-380', '16-232'], [61, 69, '24-380', '16-288']] },
  folate: { all: '>5.4' },
  vitamin_b12: { all: '200-1100' },
  psa: { male: '≤4.00', female: '' },
  // The same analytes under the keys a record may file them by.
  non_hdl_c: { all: '<130' },
  serum_albumin: { all: '3.6-5.1' },
  bicarbonate: { all: '20-32' },
  co2: { all: '20-32' },
});

// The range Quest would print for this analyte for a patient of this sex and age, or '' where
// it prints none, or where the range depends on a sex or an age the chart does not hold.
export function questReference(key, sex = null, age = null) {
  const entry = QUEST_REFERENCE_RANGES[String(key ?? '').toLowerCase()];
  if (!entry) return '';
  if (entry.all) return entry.all;
  const which = /^f|^w/i.test(String(sex ?? '')) ? 'female' : /^m/i.test(String(sex ?? '')) ? 'male' : null;
  if (entry.bands) {
    const years = Number(age);
    const band = Number.isFinite(years) ? entry.bands.find(([from, to]) => years >= from && years <= to) : null;
    if (!band) return '';
    if (band[2] === band[3]) return band[2];
    return which === 'male' ? band[2] : which === 'female' ? band[3] : '';
  }
  return which ? entry[which] ?? '' : '';
}
