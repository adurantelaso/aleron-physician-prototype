// Prescribing during a visit: the medications a physician can choose from, the diagnoses a
// prescription can be for, and the form that completes one.
//
// In production the medication comes from the record system's drug database and the
// pharmacy from the patient's record. Here the list is the preventive medicines this
// practice prescribes most, each with the strengths it is made in and its usual
// directions, and the pharmacy comes with the schedule's patient details.

import { readSearch, searchCleared, searchFieldHTML, searchMatches, searchState, searchWords } from './searchField.js?v=amd-1';
import { MEDICATION_LIST } from './medicationList.js?v=rxterms-2';
import { ICD10CM } from './diagnosisList.js?v=icd-1';

// Each medication: its generic name, in lowercase as she reads it (ruled Nov 20), its
// strengths, its form and route, usual directions for a strength, and what is usually
// dispensed for a supply. A strength dispensed differently from the rest names its own supply.
export const MEDICATIONS = Object.freeze([
  { id: 'atorvastatin', name: 'atorvastatin', form: 'tablet', route: 'oral', strengths: ['10 mg', '20 mg', '40 mg', '80 mg'], directions: () => 'Take 1 tablet by mouth once daily.', quantity: 90, unit: 'tablets', days: 90 },
  { id: 'rosuvastatin', name: 'rosuvastatin', form: 'tablet', route: 'oral', strengths: ['5 mg', '10 mg', '20 mg', '40 mg'], directions: () => 'Take 1 tablet by mouth once daily.', quantity: 90, unit: 'tablets', days: 90 },
  { id: 'ezetimibe', name: 'ezetimibe', form: 'tablet', route: 'oral', strengths: ['10 mg'], directions: () => 'Take 1 tablet by mouth once daily.', quantity: 90, unit: 'tablets', days: 90 },
  { id: 'icosapent-ethyl', name: 'icosapent ethyl', form: 'capsule', route: 'oral', strengths: ['1 g'], directions: () => 'Take 2 capsules by mouth twice daily with food.', quantity: 360, unit: 'capsules', days: 90 },
  { id: 'semaglutide', name: 'semaglutide', form: 'single-dose pen', route: 'subcutaneous', strengths: ['0.25 mg', '0.5 mg', '1 mg', '1.7 mg', '2.4 mg'], directions: (strength) => `Inject ${strength} under the skin once weekly.`, quantity: 4, unit: 'pens', days: 28 },
  { id: 'tirzepatide', name: 'tirzepatide', form: 'single-dose pen', route: 'subcutaneous', strengths: ['2.5 mg', '5 mg', '7.5 mg', '10 mg', '12.5 mg', '15 mg'], directions: (strength) => `Inject ${strength} under the skin once weekly.`, quantity: 4, unit: 'pens', days: 28 },
  { id: 'metformin-er', name: 'metformin extended-release', form: 'tablet', route: 'oral', strengths: ['500 mg', '750 mg'], directions: () => 'Take 1 tablet by mouth once daily with the evening meal.', quantity: 90, unit: 'tablets', days: 90 },
  { id: 'empagliflozin', name: 'empagliflozin', form: 'tablet', route: 'oral', strengths: ['10 mg', '25 mg'], directions: () => 'Take 1 tablet by mouth once daily in the morning.', quantity: 90, unit: 'tablets', days: 90 },
  { id: 'dapagliflozin', name: 'dapagliflozin', form: 'tablet', route: 'oral', strengths: ['5 mg', '10 mg'], directions: () => 'Take 1 tablet by mouth once daily in the morning.', quantity: 90, unit: 'tablets', days: 90 },
  { id: 'amlodipine', name: 'amlodipine', form: 'tablet', route: 'oral', strengths: ['2.5 mg', '5 mg', '10 mg'], directions: () => 'Take 1 tablet by mouth once daily.', quantity: 90, unit: 'tablets', days: 90 },
  { id: 'chlorthalidone', name: 'chlorthalidone', form: 'tablet', route: 'oral', strengths: ['25 mg', '50 mg'], directions: () => 'Take 1 tablet by mouth once daily in the morning.', quantity: 90, unit: 'tablets', days: 90 },
  { id: 'lisinopril', name: 'lisinopril', form: 'tablet', route: 'oral', strengths: ['2.5 mg', '5 mg', '10 mg', '20 mg', '30 mg', '40 mg'], directions: () => 'Take 1 tablet by mouth once daily.', quantity: 90, unit: 'tablets', days: 90 },
  { id: 'losartan', name: 'losartan', form: 'tablet', route: 'oral', strengths: ['25 mg', '50 mg', '100 mg'], directions: () => 'Take 1 tablet by mouth once daily.', quantity: 90, unit: 'tablets', days: 90 },
  { id: 'varenicline', name: 'varenicline', form: 'tablet', route: 'oral', strengths: ['0.5 mg', '1 mg'], directions: (strength) => (strength === '0.5 mg' ? 'Take 1 tablet by mouth once daily for 3 days, then 1 tablet twice daily for 4 days.' : 'Take 1 tablet by mouth twice daily after eating.'), quantity: 56, unit: 'tablets', days: 28, supply: { '0.5 mg': { quantity: 11, days: 7 } } }
]);

// What an order can be for, by ICD-10-CM code: one list for prescriptions, tests and
// referrals alike, in the groups a physician looks under: a condition the patient has, a
// finding that needs working up, screening with nothing yet found, family history, and a
// genetic result. In production this is the record system's diagnosis search.
export const DIAGNOSIS_GROUPS = Object.freeze([
  ['Conditions', [
    ['E78.01', 'Familial hypercholesterolemia'],
    ['E78.00', 'Pure hypercholesterolemia, unspecified'],
    ['E78.5', 'Hyperlipidemia, unspecified'],
    ['E78.41', 'Elevated Lipoprotein(a)'],
    ['I25.10', 'Atherosclerotic heart disease of native coronary artery without angina pectoris'],
    ['I10', 'Essential (primary) hypertension'],
    ['E11.9', 'Type 2 diabetes mellitus without complications'],
    ['E88.819', 'Insulin resistance, unspecified'],
    ['E66.3', 'Overweight'],
    ['E66.9', 'Obesity, unspecified'],
    ['G47.33', 'Obstructive sleep apnea (adult) (pediatric)'],
    ['N18.30', 'Chronic kidney disease, stage 3 unspecified'],
    ['N18.31', 'Chronic kidney disease, stage 3a'],
    ['N18.32', 'Chronic kidney disease, stage 3b'],
    ['F17.210', 'Nicotine dependence, cigarettes, uncomplicated'],
    ['E61.1', 'Iron deficiency'],
    ['D50.9', 'Iron deficiency anemia, unspecified'],
    ['E55.9', 'Vitamin D deficiency, unspecified'],
    ['E03.9', 'Hypothyroidism, unspecified']
  ]],
  ['Findings', [
    ['R03.0', 'Elevated blood-pressure reading, without diagnosis of hypertension'],
    ['R73.03', 'Prediabetes'],
    ['R94.6', 'Abnormal results of thyroid function studies'],
    ['R94.4', 'Abnormal results of kidney function studies'],
    ['R80.9', 'Proteinuria, unspecified'],
    ['R97.20', 'Elevated prostate specific antigen [PSA]'],
    ['R74.01', 'Elevation of levels of liver transaminase levels'],
    ['R94.31', 'Abnormal electrocardiogram [ECG] [EKG]'],
    ['R00.1', 'Bradycardia, unspecified'],
    ['R00.2', 'Palpitations'],
    ['G47.30', 'Sleep apnea, unspecified'],
    ['R06.83', 'Snoring'],
    ['R53.83', 'Other fatigue']
  ]],
  ['Screening', [
    ['Z00.00', 'Encounter for general adult medical examination without abnormal findings'],
    ['Z13.6', 'Encounter for screening for cardiovascular disorders'],
    ['Z13.220', 'Encounter for screening for lipoid disorders'],
    ['Z13.1', 'Encounter for screening for diabetes mellitus'],
    ['Z13.29', 'Encounter for screening for other suspected endocrine disorder'],
    ['Z13.0', 'Encounter for screening for diseases of the blood and blood-forming organs and certain disorders involving the immune mechanism'],
    ['Z13.820', 'Encounter for screening for osteoporosis'],
    ['Z13.79', 'Encounter for other screening for genetic and chromosomal anomalies'],
    ['Z12.11', 'Encounter for screening for malignant neoplasm of colon'],
    ['Z12.2', 'Encounter for screening for malignant neoplasm of respiratory organs'],
    ['Z12.5', 'Encounter for screening for malignant neoplasm of prostate'],
    ['Z13.89', 'Encounter for screening for other disorder']
  ]],
  ['Family history', [
    ['Z82.49', 'Family history of ischemic heart disease'],
    ['Z83.42', 'Family history of familial hypercholesterolemia'],
    ['Z83.3', 'Family history of diabetes mellitus'],
    ['Z82.62', 'Family history of osteoporosis'],
    ['Z80.0', 'Family history of malignant neoplasm of digestive organs'],
    ['Z80.3', 'Family history of malignant neoplasm of breast'],
    ['Z80.42', 'Family history of malignant neoplasm of prostate']
  ]],
  ['Genetic', [
    ['Z15.01', 'Genetic susceptibility to malignant neoplasm of breast'],
    ['Z15.03', 'Genetic susceptibility to malignant neoplasm of prostate'],
    ['Z15.09', 'Genetic susceptibility to other malignant neoplasm'],
    ['Z71.83', 'Encounter for nonprocreative genetic counseling']
  ]]
].map(([group, items]) => Object.freeze({ group, items: Object.freeze(items.map(([code, label]) => Object.freeze({ code, label }))) })));

// Every diagnosis an order can name: the common choices, then the rest of ICD-10-CM as the
// search holds it (diagnosisList.js), each code once.
const COMMON_DIAGNOSES = DIAGNOSIS_GROUPS.flatMap((entry) => entry.items);
const COMMON_CODES = new Set(COMMON_DIAGNOSES.map((item) => item.code));
export const DIAGNOSES = Object.freeze([...COMMON_DIAGNOSES, ...ICD10CM.filter(([code]) => !COMMON_CODES.has(code)).map(([code, label]) => Object.freeze({ code, label }))]);

// The wider list of medicines behind the search, from RxTerms (medicationList.js): each with
// its brand names and its strengths in each form. One that is not among the common choices
// has no usual directions or supply: she writes them.
const LISTED = new Map(MEDICATION_LIST.map((item) => [item.id, item]));
const COMMON_IDS = new Set(MEDICATIONS.map((item) => item.id));
export const MORE_MEDICATIONS = Object.freeze(MEDICATION_LIST.filter((item) => !COMMON_IDS.has(item.id)).map((item) => Object.freeze({
  id: item.id,
  name: item.name,
  also: item.also,
  forms: item.forms,
  strengths: item.forms.flatMap((form) => form.strengths),
  form: '',
  route: '',
  wider: true
})));

// The form a strength from the wider list is made in ("Oral Pill"), and what is dispensed of
// it, as the quantity says it.
const formOfStrength = (medication, strength) => medication.forms?.find((form) => form.strengths.includes(strength))?.group ?? '';
const UNITS = [[/\bpatch$/i, 'patches'], [/\bcap$/i, 'capsules'], [/\b(tab|tablet)$/i, 'tablets'], [/pen injector\b/i, 'pens'], [/auto-injector\b/i, 'injectors'], [/prefilled syringe\b/i, 'syringes'], [/\b(inhaler|inhal|metered dose|MDI|DPI|puff)\b/i, 'inhalers'], [/\bspray\b/i, 'bottles'], [/\bshampoo\b/i, 'bottles'], [/\binjection\b/i, 'vials'], [/\b(pwdr|granules)\b/i, 'packets'], [/\bfilm$/i, 'films'], [/\bpack$/i, 'packs'], [/\b(gum)$/i, 'pieces'], [/\blozenge$/i, 'lozenges'], [/\b(cream|ointment|gel|lotion|foam)\b/i, 'grams'], [/\b(susp|sol|syrup|solution|elixir|ml)\b/i, 'mL']];
export function unitFor(strength) {
  return UNITS.find(([pattern]) => pattern.test(String(strength ?? '').trim()))?.[1] ?? 'each';
}
// The diagnosis field of every order form: a search over the list, the common choices under
// their groups before she types, each row its code and then its name.
const DIAGNOSIS_ENTRIES = [
  ...DIAGNOSIS_GROUPS.flatMap((entry) => entry.items.map((item) => ({ value: item.code, name: item.label, code: item.code, common: true, group: entry.group }))),
  ...DIAGNOSES.filter((item) => !COMMON_CODES.has(item.code)).map((item) => ({ value: item.code, name: item.label, code: item.code }))
];

export function diagnosisFieldHTML(draft, { esc, scope = 'form', attrs = '' }) {
  const state = searchState(draft, 'diagnosis');
  const query = state?.text ?? '';
  const typed = searchWords(query).length > 0;
  const rows = searchMatches(DIAGNOSIS_ENTRIES, query).map((entry) => ({ value: entry.value, name: entry.name, code: entry.code, group: typed ? null : entry.group }));
  const chosen = draft.diagnosis?.code ? draft.diagnosis : null;
  return searchFieldHTML({ field: 'diagnosis', label: 'Diagnosis', prompt: 'Search diagnoses', chosen: chosen?.code ?? '', shown: chosen ? `${chosen.code} ${chosen.label}` : '', state, rows, typedRows: typed, scope, attrs, esc });
}

// The diagnosis the form names now: the one chosen, none once the field is emptied.
export function readDiagnosis(form, draft) {
  if (searchCleared(form, 'diagnosis')) return null;
  const code = form.querySelector('[name="diagnosis"]')?.value ?? '';
  const diagnosis = DIAGNOSES.find((item) => item.code === code) ?? draft.diagnosis;
  return diagnosis ? { code: diagnosis.code, label: diagnosis.label } : null;
}

// The medication field: a search over the medications, the common ones before she types.
// Each row says the forms it is made in, from RxTerms.
const formsLine = (id) => (LISTED.get(id)?.forms ?? []).map((form) => form.group).join(', ');
const MEDICATION_ENTRIES = [
  ...MEDICATIONS.map((item) => ({ value: item.id, name: item.name, also: LISTED.get(item.id)?.also ?? [], second: formsLine(item.id), common: true })),
  ...MORE_MEDICATIONS.map((item) => ({ value: item.id, name: item.name, also: item.also, second: formsLine(item.id) }))
];

// A prescription a step of care starts (a genetics card's statin, a Plan step's medicine) can
// name the choices that step calls for: a medication at a strength, whose value is the
// medication and the strength and which fills that strength in, or a medication alone (an
// ACE inhibitor or an ARB, the iron the step names), whose strength she chooses. They come
// first before she types, each with the step's note, and the list below does not repeat them.
const STRENGTH_PICK = '|';
function suggestedRows(draft) {
  return (Array.isArray(draft.suggested) ? draft.suggested : []).flatMap(({ id, strength, note }) => {
    const medication = medicationById(id);
    if (!medication) return [];
    if (!strength) return [{ value: medication.id, name: medication.name, second: note ?? '' }];
    return medication.strengths.includes(strength) ? [{ value: `${medication.id}${STRENGTH_PICK}${strength}`, name: `${medication.name} ${strength}`, second: note ?? '' }] : [];
  });
}

function medicationFieldHTML(draft, { esc, scope, allergies = null }) {
  const state = searchState(draft, 'medication_id');
  const query = state?.text ?? '';
  const chosen = medicationById(draft.medication_id);
  const suggested = searchWords(query).length ? [] : suggestedRows(draft);
  const first = new Set(suggested.map((row) => row.value));
  const rows = [...suggested, ...searchMatches(MEDICATION_ENTRIES, query).filter((entry) => !first.has(entry.value)).map((entry) => ({ value: entry.value, name: entry.name, second: entry.second }))];
  const line = allergyLine(allergies, chosen);
  const after = line?.text ? `<p class="rx-allergies${line.flagged ? ' is-flag' : ''}">${esc(line.text)}</p>` : '';
  return searchFieldHTML({ field: 'medication_id', label: 'Medication', prompt: 'Search medications', chosen: chosen?.id ?? '', shown: chosen?.name ?? '', state, rows, typedRows: searchWords(query).length > 0, open: !chosen, scope, attrs: 'data-rx-medication', esc, after });
}

// A generic name is lowercase; a sentence that begins with one capitalizes its first letter.
const sentenceStart = (text) => String(text ?? '').replace(/^\p{Ll}/u, (letter) => letter.toUpperCase());

// The allergies, said once under the medication where she prescribes: the record's allergies
// with their reactions, that none are known, or that the question was not answered. Where
// the medication, by its name or another of its names, is itself a recorded allergen, the
// line says so first, in the advisory colour. Nothing else is checked.
export function allergyLine(allergies, medication) {
  if (!allergies || !medication) return null;
  if (allergies.state !== 'listed') return { text: allergies.words, flagged: false };
  const listed = `Allergies: ${allergies.items.map((item) => (item.reaction ? `${item.allergen}, ${item.reaction}` : item.allergen)).join('; ')}.`;
  const names = [medication.name, ...(medication.also ?? LISTED.get(medication.id)?.also ?? [])].map((name) => searchWords(name).join(' ')).filter(Boolean);
  const hit = allergies.items.find((item) => {
    const allergen = ` ${searchWords(item.allergen).join(' ')} `;
    return names.some((name) => allergen.includes(` ${name} `));
  });
  return hit ? { text: `${sentenceStart(medication.name)} is a recorded allergy. ${listed}`, flagged: true } : { text: listed, flagged: false };
}

// The search state the form holds, kept with the draft so a redraw draws it as it was.
const withSearch = (next, search) => (search ? { ...next, search } : next);

export function medicationById(id) {
  return MEDICATIONS.find((medication) => medication.id === id) ?? MORE_MEDICATIONS.find((medication) => medication.id === id) ?? null;
}

// What is usually dispensed at a strength.
function usualSupply(medication, strength) {
  const own = medication.supply?.[strength];
  return { quantity: own?.quantity ?? medication.quantity, days: own?.days ?? medication.days };
}

// A blank prescription for a medication, at its first strength unless another is named.
export function prescriptionDraft(medicationId, { strength = null, directions = null, source = 'physician', pharmacy = null } = {}) {
  const medication = medicationById(medicationId);
  if (!medication) return { medication_id: '', medication: '', strength: '', directions: '', quantity: '', quantity_unit: '', days_supply: '', refills: 0, diagnosis: null, pharmacy, source };
  const chosen = medication.strengths.includes(strength) ? strength : medication.strengths[0];
  if (medication.wider) {
    return { medication_id: medication.id, medication: medication.name, strength: chosen, form: '', route: formOfStrength(medication, chosen).toLowerCase(), directions: directions || '', quantity: '', quantity_unit: unitFor(chosen), days_supply: '', refills: 0, diagnosis: null, pharmacy, source };
  }
  const supply = usualSupply(medication, chosen);
  return {
    medication_id: medication.id,
    medication: medication.name,
    strength: chosen,
    form: medication.form,
    route: medication.route,
    directions: directions || medication.directions(chosen),
    quantity: supply.quantity,
    quantity_unit: medication.unit,
    days_supply: supply.days,
    refills: 0,
    diagnosis: null,
    pharmacy,
    source
  };
}

// What a prescription says in one line, as a chart lists it.
export function prescriptionLine(item) {
  return `${item.medication} ${item.strength} ${item.form}`.replace(/\s+/g, ' ').trim();
}

export function supplyLine(item) {
  const refills = Number(item.refills) === 1 ? '1 refill' : `${item.refills} refills`;
  return `${item.quantity} ${item.quantity_unit} · ${item.days_supply} days · ${refills}`;
}

const pharmacyKey = (value) => (typeof value === 'string' ? value : value?.name ?? '').trim();

// Where the prescription goes, to be checked before it is signed: the pharmacy on file
// with its address and phone, and the others it could go to instead.
function pharmacyFieldHTML(chosen, { esc, onFile, choices }) {
  const name = pharmacyKey(chosen);
  const known = [onFile, ...choices].filter((item) => pharmacyKey(item));
  const list = known.filter((item, index) => known.findIndex((other) => pharmacyKey(other) === pharmacyKey(item)) === index);
  if (!list.length) return '<p class="empty-state">No pharmacy on file. The prescription is kept for the patient to collect.</p>';
  const fileName = pharmacyKey(onFile);
  const options = `${name ? '' : '<option value="" selected disabled>Choose a pharmacy</option>'}${list.map((item) => {
    const itemName = pharmacyKey(item);
    return `<option value="${esc(itemName)}"${itemName === name ? ' selected' : ''}>${esc(itemName === fileName ? `${itemName}, on file` : itemName)}</option>`;
  }).join('')}`;
  // The address and the phone each take their own line, so neither breaks inside.
  const detail = typeof chosen === 'object' && chosen ? [chosen.address, chosen.phone].filter(Boolean) : [];
  return `<div class="rx-field rx-pharmacy"><span id="rx-pharmacy-label">Pharmacy</span><span class="amd-select-wrap"><select class="amd-select" name="pharmacy" aria-labelledby="rx-pharmacy-label" data-rx-pharmacy>${options}</select></span>${detail.length ? `<div class="rx-pharmacy-detail">${detail.map((line) => `<p>${esc(line)}</p>`).join('')}</div>` : ''}${name && fileName && name !== fileName ? '<p class="rx-pharmacy-detail">Not the pharmacy on file.</p>' : ''}</div>`;
}

// The pharmacy named in the form, with its details, from those it could go to.
export function choosePharmacy(name, { onFile = null, choices = [] } = {}) {
  return [onFile, ...choices].find((item) => item && pharmacyKey(item) === name) ?? null;
}

// The form, completed in the visit's panel. Every field is a control the physician can
// change; the list's usual directions and supply fill in when a medication or strength is
// chosen. Signing sends it.
const STATIN_IDS = new Set(['rosuvastatin', 'atorvastatin', 'pravastatin', 'simvastatin', 'pitavastatin', 'lovastatin']);

export function prescriptionFormView(draft, { esc, problem = '', onFile = null, choices = [], heading = true, documented = '', scope = 'form', allergies = null, conflictingSupplement = null }) {
  const medication = medicationById(draft.medication_id);
  const options = (items, chosen) => items.map(([value, label]) => `<option value="${esc(value)}"${value === chosen ? ' selected' : ''}>${esc(label)}</option>`).join('');
  // A medicine from the wider list names each strength with its form, under the form's
  // group where it is made in more than one.
  const strengths = !medication ? ''
    : !medication.wider ? options(medication.strengths.map((strength) => [strength, `${strength} ${medication.form}`]), draft.strength)
      : medication.forms.length > 1 ? medication.forms.map((form) => `<optgroup label="${esc(form.group)}">${options(form.strengths.map((strength) => [strength, strength]), draft.strength)}</optgroup>`).join('')
        : options(medication.strengths.map((strength) => [strength, strength]), draft.strength);
  return `<form class="rx-form" data-rx-form novalidate>
    ${scope === 'visit' ? '<div class="visit-order-fields">' : ''}
    ${heading ? '<h3>New prescription</h3>' : ''}
    ${medication ? '<div class="rx-pair">' : ''}${medicationFieldHTML(draft, { esc, scope, allergies })}
    ${medication ? `<label class="rx-field"><span>Strength</span><span class="amd-select-wrap"><select class="amd-select" name="strength" data-rx-strength>${strengths}</select></span></label></div>
    <label class="rx-field"><span>Directions</span><textarea class="amd-input" name="directions" rows="2">${esc(draft.directions)}</textarea></label>
    <div class="rx-supply">
      <label class="rx-field"><span>Quantity</span><span class="rx-unit"><input class="amd-input" name="quantity" type="number" inputmode="numeric" min="1" step="1" value="${esc(draft.quantity)}"><small>${esc(draft.quantity_unit)}</small></span></label>
      <label class="rx-field"><span>Days supply</span><input class="amd-input" name="days_supply" type="number" inputmode="numeric" min="1" step="1" value="${esc(draft.days_supply)}"></label>
      <label class="rx-field"><span>Refills</span><input class="amd-input" name="refills" type="number" inputmode="numeric" min="0" max="11" step="1" value="${esc(draft.refills)}"></label>
    </div>
    <div class="rx-pair">${diagnosisFieldHTML(draft, { esc, scope, attrs: 'data-rx-diagnosis' })}
    ${pharmacyFieldHTML(draft.pharmacy, { esc, onFile, choices })}</div>
    ${conflictingSupplement && STATIN_IDS.has(draft.medication_id) ? `<div class="rx-field order-boxes" role="group" aria-label="Supplement reconciliation"><span>Supplement reconciliation</span><label><input class="amd-checkbox" type="checkbox" name="stop_supplement" value="${esc(conflictingSupplement)}"${draft.stop_supplement === false ? '' : ' checked'}><span>${esc(`Stop ${conflictingSupplement} in Supplements`)}</span></label></div>` : ''}` : ''}
    ${documented ? `<p class="rx-meta order-documented">${esc(documented)}</p>` : ''}
    ${scope === 'visit' ? '</div>' : ''}
    ${problem ? `<p class="error-line" role="alert">${esc(problem)}</p>` : ''}
    <div class="rx-actions"><button type="button" class="amd-button" data-variant="tertiary" data-rx-cancel>Cancel</button><button type="submit" class="amd-button" data-variant="primary" data-rx-sign${medication ? '' : ' disabled'}>${draft.pharmacy ? 'Sign and send' : 'Sign'}</button></div>
  </form>`;
}

// The draft as the form now reads it. A new medication or strength brings its usual
// directions and supply, where those fields still hold the usual ones; anything else the
// physician typed is kept.
export function readPrescriptionForm(form, draft, changed = null, pharmacies = {}) {
  const value = (name) => form.querySelector(`[name="${name}"]`)?.value ?? '';
  const search = readSearch(form, draft);
  const diagnosis = readDiagnosis(form, draft);
  // Emptying the medication's field takes the medication off the form.
  if (searchCleared(form, 'medication_id')) return withSearch({ ...prescriptionDraft('', { source: draft.source, pharmacy: draft.pharmacy }), diagnosis }, search);
  // A suggested choice names its strength after the medication ("atorvastatin|40 mg").
  const [medicationId, pickedStrength = null] = String(value('medication_id') || draft.medication_id).split(STRENGTH_PICK);
  if (changed === 'medication_id' && (medicationId !== draft.medication_id || (pickedStrength && pickedStrength !== draft.strength))) {
    const base = prescriptionDraft(medicationId, { strength: pickedStrength, source: draft.source, pharmacy: draft.pharmacy });
    if (draft.stop_supplement_hint && STATIN_IDS.has(medicationId) && base.directions && !/stop /i.test(base.directions)) {
      base.directions = `${base.directions} Stop ${draft.stop_supplement_hint.toLowerCase()} before starting.`;
    }
    return withSearch({ ...base, diagnosis, stop_supplement_hint: draft.stop_supplement_hint, stop_supplement: draft.stop_supplement ?? true }, search);
  }
  const medication = medicationById(medicationId);
  const strength = value('strength') || draft.strength;
  const next = withSearch({
    ...draft,
    pharmacy: value('pharmacy') && value('pharmacy') !== pharmacyKey(draft.pharmacy) ? choosePharmacy(value('pharmacy'), pharmacies) ?? draft.pharmacy : draft.pharmacy,
    strength,
    directions: value('directions'),
    quantity: value('quantity'),
    days_supply: value('days_supply'),
    refills: value('refills'),
    diagnosis,
    ...(form.querySelector('[name="stop_supplement"]') ? { stop_supplement: Boolean(form.querySelector('[name="stop_supplement"]')?.checked) } : {})
  }, search);
  if (changed === 'strength' && medication?.wider && strength !== draft.strength) {
    next.route = formOfStrength(medication, strength).toLowerCase();
    next.quantity_unit = unitFor(strength);
  } else if (changed === 'strength' && medication && strength !== draft.strength) {
    if (next.directions.trim() === medication.directions(draft.strength)) next.directions = medication.directions(strength);
    const was = usualSupply(medication, draft.strength);
    const usual = usualSupply(medication, strength);
    if (Number(next.quantity) === was.quantity && Number(next.days_supply) === was.days) {
      next.quantity = usual.quantity;
      next.days_supply = usual.days;
    }
  }
  return next;
}
