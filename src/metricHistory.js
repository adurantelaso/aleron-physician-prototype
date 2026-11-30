import { formatClinicalNumber } from './clinicalValueFormat.js?v=physician-ai-care-plan-v1';

const DAY = 86400000;
// Percent attaches to its number; every other unit is spaced.
const withUnit = (text, unit) => unit === '%' ? `${text}%` : `${text} ${unit}`;
const esc = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const time = date => Date.parse(`${date}T00:00:00Z`);
const number = value => Number.isFinite(value) ? new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(value) : 'Unavailable';
// Readings and averages use the portal's unit-aware precision (whole steps, minutes, bpm and ms; one decimal for h, %, events/hr and mL/kg/min).
const valueText = (value, unit) => withUnit(formatClinicalNumber(value, unit), unit);
const dateText = date => new Date(time(date)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export function trailingMean(points, date, days, minReadings = null) {
  const end = time(date), first = time(points[0]?.local_date);
  if (!Number.isFinite(end) || end - first < (days - 1) * DAY) return null;
  const values = points.filter(point => time(point.local_date) > end - days * DAY && time(point.local_date) <= end && Number.isFinite(point.value) && point.eligible !== false);
  const eligibleDays = new Set(values.map(point => point.local_date)).size;
  if (minReadings ? values.length < minReadings : eligibleDays < Math.ceil(days * .7)) return null;
  return { value: values.reduce((sum, point) => sum + point.value, 0) / values.length, count: eligibleDays, readings: values.length };
}
// ±2 SD range for resting heart rate: mean ± 2 SD of the 28 nights ending the day before the latest
// 7-day window (the wearable-summary baseline window), with at least 14 nights.
export function twoSdRange(points, date) {
  const end = time(date) - 7 * DAY;
  if (!Number.isFinite(end)) return null;
  const values = points.filter(point => time(point.local_date) > end - 28 * DAY && time(point.local_date) <= end && Number.isFinite(point.value) && point.eligible !== false).map(point => point.value);
  if (values.length < 14) return null;
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const sd = Math.sqrt(values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (values.length - 1));
  const day = offset => new Date(end - offset * DAY).toISOString().slice(0, 10);
  return { mean, sd, low: mean - 2 * sd, high: mean + 2 * sd, nights: values.length, from: day(27), to: day(0) };
}
export function referenceEvidenceMarkup(spec) {
  const items = spec.items.map(([term, detail]) => `<div><dt>${esc(term)}</dt><dd>${esc(detail)}</dd></div>`).join('');
  return `<strong>${esc(spec.title)}</strong>${items ? `<dl>${items}</dl>` : ''}${spec.note ? `<p>${esc(spec.note)}</p>` : ''}`;
}

// Vitals exposes only fields that explain its displayed comparator. Other chart
// surfaces use the full reference specification, including its interpretation.
const VITALS_REFERENCE_FIELDS = {
  blood_pressure: { title: 'Blood pressure target', terms: [], reference: 'Treatment target for confirmed hypertension' },
  respiratory_rate: { title: 'Adult resting respiratory rate', terms: ['Reference'] },
  sleep_duration: { title: 'Sleep duration guideline', terms: ['Adults 18 to 60', '65 and older'] },
  steps: { title: 'Daily steps by age', terms: ['Under 60', '60 and older'] },
  active_minutes: { title: 'Weekly activity guideline', terms: ['Moderate', 'Vigorous', 'Mix'] },
  overnight_spo2_t90: { title: 'Time below 90% SpO₂', terms: ['Measure', 'Required data'] },
};

export function vitalsReferenceMarkup(key, spec, age = null) {
  const fields = new Map(spec.items);
  const select = terms => terms.filter(term => fields.has(term)).map(term => [term, fields.get(term)]);
  let title = spec.label;
  let source = fields.get('Source');
  let items = [];
  if (spec.label === '±2 SD') {
    title = 'Rolling 28-night average ± 2 SD';
    items = [['Baseline window', 'Ends 7 days before the latest night. Minimum 14 recorded nights.'], ...select(['Nights', 'Range'])];
    source = SD_SOURCE;
  } else if (key === 'overnight_odi') {
    title = 'Oxygen desaturation index';
    items = [['Study threshold', '≥5 events/hr on Galaxy Watch 4, using 3% desaturations'], ['Device desaturation rule', 'Not recorded']];
    source = 'Jung et al., Sleep Health, 2022';
  } else if (key === 'vo2max') {
    const matched = fields.has('Median');
    title = matched ? spec.title : 'VO₂ max age and sex reference';
    items = matched ? select(['Median']) : [['Matched reference', 'Unavailable']];
    source = 'FRIEND treadmill registry, Kaminsky et al., Mayo Clinic Proceedings, 2022, Table 3';
  } else if (VITALS_REFERENCE_FIELDS[key]) {
    const rule = VITALS_REFERENCE_FIELDS[key];
    title = rule.title;
    let terms = rule.terms;
    if (Number.isFinite(age) && key === 'steps') terms = [age < 60 ? 'Under 60' : '60 and older'];
    if (Number.isFinite(age) && key === 'sleep_duration') {
      if (age >= 18 && age <= 60) {
        terms = ['Adults 18 to 60'];
        source = 'AASM and SRS consensus, Watson et al., Sleep, 2015';
      } else if (age >= 65) {
        terms = ['65 and older'];
        source = 'National Sleep Foundation, Hirshkowitz et al., Sleep Health, 2015';
      }
    }
    items = select(terms);
    if (rule.reference) items.push([rule.reference, spec.value]);
  } else if (spec.label === 'No standard') {
    title = 'Overnight oxygen reference';
    items = [['Personal range', 'Unavailable']];
  } else {
    // An unfamiliar comparator can display its recorded value without inheriting narrative.
    items = [['Reference', spec.value || 'Unavailable']];
    source = null;
  }
  if (source) items.push(['Reference source', source]);
  return referenceEvidenceMarkup({ title, items });
}

export function referenceMethodMarkup(spec, vitalsReview = false) {
  if (vitalsReview) {
    const value = spec.label === 'Age and sex median' ? spec.value?.replace(/^≥/, '') : spec.value;
    const basis = spec.label === '±2 SD' ? 'Personal range · ±2 SD' : spec.label;
    return `<span class="vitals-reference-value">${esc(value || 'Unavailable')}</span><span class="vitals-reference-basis">${esc(basis)}</span>`;
  }
  return `<div class="reference-inline${spec.value ? ' has-reference-value' : ''}"><details class="reference-method"><summary class="observation-target-label" aria-label="${esc(spec.label)}: ${esc(spec.ask ?? 'where this reference comes from')}">${esc(spec.label)}<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 7.3v4M8 4.8v.1"/></svg></summary><div class="reference-method-box">${referenceEvidenceMarkup(spec)}</div></details>${spec.value ? `<span>${esc(spec.value)}</span>` : ''}</div>`;
}
// Approximate external HRV comparator kept as context: Fitbit men, RMSSD 0600-0700 h (Natarajan, Lancet Digit Health 2020;2:e650,
// appendix Table S3, rows 45-46 and 50-51), interpolated between ages 45 and 50.
export function hrvPeerRange(age, sex) {
  if (!/^m/i.test(String(sex ?? '')) || age == null || !Number.isFinite(Number(age))) return null;
  const fraction = Math.max(0, Math.min(1, (Number(age) - 45) / 5));
  return { low: 25 - 2 * fraction, median: 34 - 3 * fraction, high: 48 - 6 * fraction };
}
// Sleep-specific population benchmarks: Grosicki et al., AJP Heart 2026,
// doi:10.1152/ajpheart.00738.2025, Table 1 and supplement Table S1.
// HRV bounds are observed P10/P90, not estimated from a normal distribution.
const SLEEP_PEERS = {
  men: { low: [40.6, 32.1, 25.5, 22.7, 22.2, 23.3], median: [68.9, 53.9, 41.4, 35.1, 33.7, 38.6], high: [109.4, 90.8, 70.5, 58.2, 61.8, 85.1], heartRate: [56.2, 57.5, 59.0, 59.5, 59.2, 58.1] },
  women: { low: [37.0, 30.1, 25.4, 24.2, 22.9, 23.2], median: [65.0, 50.1, 40.1, 36.6, 34.7, 35.2], high: [112.7, 89.1, 71.4, 59.7, 56.7, 67.6], heartRate: [60.4, 61.7, 62.0, 61.8, 61.8, 62.3] },
};
export function sleepPopulationReference(key, { age, sex, sleepAverage = false } = {}) {
  const group = /^m/i.test(String(sex ?? '')) ? 'men' : /^f|^w/i.test(String(sex ?? '')) ? 'women' : null;
  const years = Number(age), hrv = key === 'hrv_rmssd';
  if (!hrv && !(['resting_hr', 'overnight_resting_hr'].includes(key) && sleepAverage)) return null;
  if (!group || age == null || !Number.isFinite(years) || years < 20 || years >= 80) return { label: 'Population reference', value: 'Matched reference unavailable', title: 'Sleep population reference', items: [['Coverage', 'Requires recorded age 20–79 years and sex']], note: 'No personal range is substituted for a population reference.' };
  const decade = Math.floor(years / 10) - 2, peers = SLEEP_PEERS[group], band = `${(decade + 2) * 10}–${(decade + 2) * 10 + 9}`;
  return {
    label: 'Age and sex reference',
    value: hrv ? `${Math.round(peers.low[decade])}–${Math.round(peers.high[decade])} ms · middle 80%` : `${Math.round(peers.heartRate[decade])} bpm · average`,
    title: `Sleep reference: ${group} ${band}`,
    items: [
      ['Population', `WHOOP users, ${group} aged ${band} years`],
      ...(hrv ? [['Middle 80%', `${peers.low[decade]}–${peers.high[decade]} ms, 10th–90th percentiles`], ['Median', `${peers.median[decade]} ms`], ['Measure', 'Sleep RMSSD; user averages across 13 weeks']] : [['Average', `${peers.heartRate[decade].toFixed(1)} bpm during sleep`]]),
      ['Source', `Grosicki et al., 2026, ${hrv ? 'supplement Table S1' : 'Table 1'}; doi:10.1152/ajpheart.00738.2025`],
    ],
    note: 'Population benchmark, not a diagnostic cutoff or treatment target. This consumer-device cohort was not restricted to healthy adults. Device and sleep-sampling methods can differ from this patient’s measurements.',
  };
}
export function stepPlateau(age) {
  if (age == null || !Number.isFinite(Number(age))) return null;
  return Number(age) < 60 ? { low: 8000, high: 10000 } : { low: 6000, high: 8000 };
}
// FRIEND registry treadmill VO₂ peak percentiles in mL/kg/min (Kaminsky, Mayo Clin Proc 2022;97:285, Table 3; RER ≥ 1.0).
// Each row is one percentile; its seven values are the decades 20-29 to 80-89.
const FRIEND_TREADMILL = {
  men: {
    10: [28.6, 24.9, 22.1, 18.6, 15.8, 13.6, 12.9], 20: [35.2, 29.8, 26.7, 22.2, 18.5, 15.9, 14.8], 30: [40.0, 33.5, 29.7, 24.5, 20.7, 17.3, 16.1],
    40: [43.6, 37.0, 32.4, 26.9, 22.8, 19.1, 16.6], 50: [46.5, 39.7, 35.3, 29.2, 24.6, 20.6, 17.6], 60: [49.0, 43.4, 37.9, 31.8, 26.5, 22.2, 18.4],
    70: [51.9, 46.4, 40.9, 34.3, 28.7, 23.8, 20.0], 80: [54.5, 50.0, 45.2, 38.3, 32.0, 25.9, 21.4], 90: [58.6, 55.5, 50.8, 43.4, 37.1, 29.4, 22.8],
  },
  women: {
    10: [22.5, 18.6, 17.2, 16.5, 13.4, 12.3, 11.4], 20: [27.2, 21.9, 19.7, 18.5, 15.4, 14.0, 12.6], 30: [30.8, 24.2, 21.8, 20.1, 17.0, 15.2, 13.7],
    40: [34.0, 26.4, 23.9, 21.5, 18.3, 16.2, 14.7], 50: [36.6, 28.3, 25.7, 22.9, 19.6, 17.2, 15.4], 60: [39.0, 31.0, 27.7, 24.6, 20.9, 18.3, 16.0],
    70: [41.8, 33.6, 30.0, 26.3, 22.4, 19.6, 17.3], 80: [44.8, 37.0, 33.0, 28.4, 24.3, 20.8, 18.4], 90: [49.0, 42.1, 37.8, 32.4, 27.3, 22.8, 20.8],
  },
};
// Age- and sex-adjusted VO₂ max norm for the patient's decade; none outside 20 to 89 years or without a recorded sex.
export function fitnessNorm(age, sex) {
  const years = Number(age), group = /^m/i.test(String(sex ?? '')) ? 'men' : /^f|^w/i.test(String(sex ?? '')) ? 'women' : null;
  if (!group || age == null || !Number.isFinite(years) || years < 20 || years >= 90) return null;
  const decade = Math.floor(years / 10) - 2, band = `${(decade + 2) * 10}-${(decade + 2) * 10 + 9}`;
  const percentiles = Object.entries(FRIEND_TREADMILL[group]).map(([percentile, values]) => [Number(percentile), values[decade]]);
  return { group, band, median: FRIEND_TREADMILL[group][50][decade], percentiles };
}
// Where a value sits among the norm's percentiles, read from the table without interpolation.
function fitnessPosition(norm, value) {
  const [first, last] = [norm.percentiles[0], norm.percentiles.at(-1)];
  if (value < first[1]) return `below the ${ordinal(first[0])} percentile`;
  if (value >= last[1]) return `at or above the ${ordinal(last[0])} percentile`;
  const index = norm.percentiles.findLastIndex(([, cut]) => value >= cut);
  return value === norm.percentiles[index][1] ? `at the ${ordinal(norm.percentiles[index][0])} percentile` : `between the ${ordinal(norm.percentiles[index][0])} and ${ordinal(norm.percentiles[index + 1][0])} percentiles`;
}
const SD_KEYS = ['resting_hr', 'overnight_resting_hr', 'hrv_rmssd', 'hrv_sdnn'];
// Every box reads in one order: the reference and its numbers, where this patient sits, then the source. The note says how to read it.
const SD_NOTE = 'The nights end a week before the latest night, so a recent change is compared with the nights before it. The window rolls forward for every date on the chart and needs at least 14 nights.';
const SD_SOURCE = "Calculated from this patient's own nights";
const side = (value, low, high) => value < low ? 'below' : value > high ? 'above' : 'inside';
// A reference that is a limit also says, in a word, where this patient stands against it: the
// table marks the row with it as Labs marks a result. It is judged from the same quantity as
// the reference's own "This patient" line, so the two cannot disagree. A guideline limit
// reads "High" or "Low"; the patient's own usual range reads "Above usual" or "Below usual",
// since leaving one's own range is a change and not a verdict. A benefit band (steps) and a
// median (VO2 max) are not limits and carry no mark. Where the judged quantity is not the
// reading the row shows (an average over days), `flagBasis` names it with its value, so a
// mark beside one night's reading is never read as a verdict on that night.
const usualFlag = where => where === 'below' ? 'Below usual' : where === 'above' ? 'Above usual' : '';
function twoSdSpec(range, unit, { latest = null, sleepAverage = false, context = [], source = SD_SOURCE, note = '' } = {}) {
  const ask = 'how this range is calculated', title = 'Rolling 28-night average ± 2 SD';
  const fullNote = [sleepAverage ? 'Each night is the average heart rate during sleep.' : '', SD_NOTE, note].filter(Boolean).join(' ');
  if (!range) return { label: '±2 SD', value: '', ask, title, items: [['Nights', 'Fewer than 14 of the 28 nights recorded'], ...context, ['Source', source]], note: fullNote };
  const amount = (value, digits = 1) => withUnit(value.toFixed(digits), unit);
  // The arithmetic uses the displayed numbers so it can be checked by hand.
  const mean = Number(range.mean.toFixed(1)), twoSd = 2 * Number(range.sd.toFixed(2));
  const nights = range.nights === 28 ? '28 nights' : `${range.nights} of 28 nights recorded`;
  const patient = latest ? [['This patient', `${valueText(latest.value, unit)} on ${dateText(latest.local_date)}, ${side(latest.value, range.low, range.high)} the range`]] : [];
  return { flag: latest ? usualFlag(side(latest.value, range.low, range.high)) : '', label: '±2 SD', value: `${Math.round(range.low)}-${withUnit(Math.round(range.high), unit)}`, ask, title, items: [['Nights', `${dateText(range.from)} to ${dateText(range.to)}, ${nights}`], ['Average', `${amount(mean)}, each night counted equally`], ['Standard deviation', amount(range.sd, 2)], ['Range', `${mean.toFixed(1)} ± ${amount(twoSd, 2)} = ${(mean - twoSd).toFixed(1)} to ${amount(mean + twoSd)}`], ...context, ...patient, ['Source', source]], note: fullNote };
}
export function observationReferenceSpec(key, { unit = '', points = [], age = null, sex = null, sleepAverage = false, percentile = null, device = '', referenceBasis = 'personal' } = {}) {
  const population = referenceBasis === 'population' ? sleepPopulationReference(key, { age, sex, sleepAverage }) : null;
  if (population) return population;
  if (key === 'hrv_sdnn' && referenceBasis === 'population') return {
    label: 'Population reference', value: 'Matched reference unavailable', title: 'SDNN population reference',
    items: [['Coverage', 'The available sleep HRV percentiles describe RMSSD.']], note: '',
  };
  const valid = points.filter(point => Number.isFinite(point.value)), last = valid.at(-1);
  const week = last ? trailingMean(valid, last.local_date, 7) : null, apple = /apple watch/i.test(device ?? '');
  // The patient line reads the 7-day average when one exists, otherwise the latest value.
  const judged = week ? week.value : last ? last.value : null;
  const judgedBasis = week ? `7-day avg ${valueText(week.value, unit)}` : '';
  const recent = judge => week ? `7-day average ${valueText(week.value, unit)}, ${judge(week.value)}` : last ? `${valueText(last.value, unit)} on ${dateText(last.local_date)}, ${judge(last.value)}` : '';
  if (SD_KEYS.includes(key)) {
    const range = last ? twoSdRange(valid, last.local_date) : null;
    if (key.startsWith('hrv')) {
      const peer = key === 'hrv_rmssd' ? hrvPeerRange(age, sex) : null;
      const context = peer ? [['Population', `men of this age, 25th-75th percentile about ${Math.round(peer.low)}-${withUnit(Math.round(peer.high), unit)}, median about ${withUnit(Math.round(peer.median), unit)} (Fitbit users, RMSSD between 6 and 7 am; approximate; not a clinical limit)`]] : [];
      return twoSdSpec(range, unit, { latest: last, context, source: `${SD_SOURCE}${peer ? '. Population: Natarajan, Lancet Digital Health, 2020; 8.2 million Fitbit users' : ''}`, note: key === 'hrv_rmssd' ? 'RMSSD differs by device and time of night, so compare nights from the same device; the population line is context only.' : 'Apple Watch reports SDNN, which is not comparable with RMSSD, so no population line is shown.' });
    }
    // Personal-baseline heart rate: the spread and method follow the wearable cohort studies that use it.
    const context = [['Typical spread', 'day-to-day SD of resting heart rate averaged 2.9 bpm in men across 92,457 wearable users, so ±2 SD usually spans about ±6 bpm (Quer, PLoS One, 2020)'], ['Method', 'a rise above a personal baseline is the signal used in wearable illness studies (Quer, Nature Medicine, 2021; Alavi, Nature Medicine, 2022)']];
    return twoSdSpec(range, unit, { latest: last, sleepAverage, context, note: sleepAverage ? "Apple Watch's own resting heart rate comes from daytime rest, runs higher, and is not interchangeable." : '' });
  }
  if (key === 'blood_pressure') {
    const home = points.filter(point => Number.isFinite(point.systolic) && Number.isFinite(point.diastolic)), end = home.at(-1)?.local_date;
    const [systolic, diastolic] = end ? ['systolic', 'diastolic'].map(part => trailingMean(home.map(point => ({ ...point, value: point[part] })), end, 30, 3)) : [null, null];
    const patient = systolic && diastolic ? [['This patient', `30-day home average ${Math.round(systolic.value)}/${withUnit(Math.round(diastolic.value), unit)} from ${systolic.readings} readings, ${systolic.value >= 130 || diastolic.value >= 80 ? 'at or above' : 'below'} 130/80 mmHg${systolic.readings < 12 ? '; 12 or more readings are needed' : ''}`]] : [];
    return { flag: systolic && diastolic && (systolic.value >= 130 || diastolic.value >= 80) ? 'High' : '', flagBasis: systolic && diastolic ? `30-day avg ${Math.round(systolic.value)}/${withUnit(Math.round(diastolic.value), unit)}` : '', label: 'Guideline target', value: '<130/80 mmHg', title: 'Blood pressure categories and target', items: [['Normal', '<120 and <80 mmHg'], ['Elevated', '120-129 and <80 mmHg'], ['Stage 1', '130-139 or 80-89 mmHg'], ['Stage 2', '≥140 or ≥90 mmHg'], ['Treatment goal', '<130/80 mmHg once hypertension is confirmed, with encouragement toward systolic <120 mmHg'], ['Home readings', 'home 130/80 mmHg matches office 130/80 mmHg; 2 readings 1 minute apart, morning and evening, for at least 3 days (12 readings), ideally 7 days (28)'], ...patient, ['Source', '2025 AHA/ACC high blood pressure guideline (Jones, Circulation, 2025), Tables 4 and 7 and Figure 4']], note: 'Categories use office readings averaged over at least 2 visits, and the higher category applies when systolic and diastolic differ; one office reading does not classify.' };
  }
  if (key === 'respiratory_rate') return { flag: !last ? '' : last.value < 12 ? 'Low' : last.value > 20 ? 'High' : '', label: 'Adult resting reference', value: '12–20 breaths/min · resting', title: 'Respiratory rate: adult at rest', items: [['Reference', '12–20 breaths/min in an adult at rest'], ['Source', 'MedlinePlus Medical Encyclopedia, Rapid shallow breathing; medlineplus.gov/ency/article/007198.htm']], note: 'General adult resting range, not an age-adjusted sleep-device percentile. Interpret a future measurement with its recorded setting and method.' };
  if (key === 'sleep_duration') {
    const patient = recent(value => value >= 7 ? 'meets the guideline' : 'below the guideline');
    return { flag: judged != null && judged < 7 ? 'Low' : '', flagBasis: judgedBasis, label: 'Guideline target', value: '≥7 h/night', title: 'Adult sleep duration recommendation', items: [['Adults 18 to 60', '7 h/night or more, regularly'], ['65 and older', '7-8 h/night'], ...(patient ? [['This patient', patient]] : []), ['Source', 'AASM and SRS consensus (Watson, Sleep, 2015); 65 and older: National Sleep Foundation (Hirshkowitz, Sleep Health, 2015)']], note: `${apple ? 'Apple Watch estimates sleep from wrist movement and can count quiet wake as sleep; in lab studies its nightly total came within about 10 to 20 min of polysomnography on average.' : 'Wearables estimate sleep from movement, and some add heart rate, so duration is approximate.'} The 7 h line rests mostly on self-reported sleep, which runs longer than measured sleep.` };
  }
  if (key === 'overnight_spo2_t90') return { label: 'Oxygen exposure', value: 'Report min and % of sleep', title: 'Time below 90% SpO₂ (T90)', items: [['Measure', 'Total minutes and percentage of sleep spent below 90% SpO₂'], ['Required data', 'Valid continuous oxygen readings and sleep duration; a nightly minimum alone cannot provide T90'], ['Source', 'Australasian Sleep Association 2024 guidelines for sleep studies in adults; doi:10.1093/sleep/zsae107']], note: 'T90 describes cumulative low-oxygen exposure. No duration has been inferred from the minimum SpO₂ or the ODI.' };
  if (key === 'overnight_spo2_nadir' && referenceBasis === 'population') return { label: 'Nocturnal review threshold', value: '≤88% for ≥5 min', title: 'Low oxygen during sleep: level and duration', items: [['Review threshold', 'SpO₂ ≤88% for at least 5 minutes warrants assessment; a single minimum does not establish this duration'], ['This record', 'The minimum is recorded; time at or below the threshold is not recorded'], ['Awake reference', 'Usually 95–100%; at-home pulse-ox readings ≤92% warrant clinician contact and ≤88% require immediate attention'], ['Source', 'ICSD-3-TR sleep-related hypoxemia criteria; MedlinePlus, Pulse Oximetry (medlineplus.gov/lab-tests/pulse-oximetry/)']], note: 'Confirm signal quality and review recurrence and duration. Awake spot-reading advice should not be applied automatically to an isolated wearable sleep minimum. Oximetry alone does not establish the cause.' };
  if (key === 'overnight_spo2_nadir' && last && referenceBasis !== 'population') {
    const range = twoSdRange(valid, last.local_date);
    if (range) return twoSdSpec(range, unit, { latest: last, context: [['Clinical threshold', 'SpO₂ ≤88% for ≥5 min during sleep defines sleep-related hypoxemia (ICSD-3-TR); a nightly minimum cannot show duration'], ['Healthy sleepers', 'lowest SpO₂ 90.4% ± 3.1% on normal sleep studies (Gries and Brooks, Chest, 1996)']], source: "Calculated from this patient's own nights; no guideline defines a normal overnight minimum", note: 'Wellness wearables are not FDA-reviewed, and even cleared oximeters read within about 3%, so 90% can mean 87% to 93%. Confirm a concerning trend with medical-grade oximetry or a home sleep apnea test.' });
  }
  if (key === 'overnight_spo2_nadir' || key === 'overnight_spo2_mean') return { label: 'No standard', value: referenceBasis === 'population' ? (key === 'overnight_spo2_nadir' ? 'No standard minimum' : 'No standard mean') : '', title: 'No accepted normal for this overnight value', items: [['Clinical threshold', 'SpO₂ ≤88% for ≥5 min during sleep defines sleep-related hypoxemia (ICSD-3-TR)'], ['Source', 'No guideline defines a normal overnight minimum or average']], note: 'Overnight SpO₂ varies with age, altitude and breathing events. The oxygen desaturation index and time spent below 90% say more. Wellness wearables are not FDA-reviewed.' };
  if (key === 'overnight_odi' && referenceBasis === 'population') return { label: 'Definition required', value: 'ODI3/4 unspecified', title: 'Oxygen desaturation index: confirm the rule', items: [['ODI3', 'Drops of at least 3 percentage points from the preceding oxygen baseline per hour'], ['ODI4', 'Drops of at least 4 percentage points from the preceding oxygen baseline per hour'], ['This record', 'The desaturation rule, minimum event duration, artifact handling and sleep-versus-recording-time denominator are not specified'], ['Next step', 'Verify the source definition and signal quality; assess snoring, witnessed pauses and daytime sleepiness. If clinical assessment supports suspected OSA, consider a home sleep apnea test in an uncomplicated adult; use polysomnography when indicated or after a negative, inconclusive or inadequate home test with persistent concern'], ['Source', 'AASM diagnostic testing guideline, 2017; doi:10.5664/jcsm.6506. ODI definitions: hypoxic burden review, 2024, PMCID:PMC11451971']], note: 'ODI is not the apnea-hypopnea index. Do not assign sleep-apnea severity from this value alone. This is assessment guidance, not an order or a diagnosis.' };
  if (key === 'overnight_odi') {
    const patient = recent(value => value >= 5 ? 'at or above the screening cut-off' : 'below the screening cut-off');
    const peers = /^m/i.test(String(sex ?? '')) && Number(age) >= 40 && Number(age) < 60 ? [['Men 40 to 59', '3% ODI median 11.4 events/hr; 4% ODI median 4.7 events/hr (HypnoLaus)']] : [];
    return { flag: judged != null && judged >= 5 ? 'High' : '', flagBasis: judgedBasis, label: 'Screening cut-off', value: '<5 events/hr', title: 'Oxygen desaturation index as a sleep apnea screen', items: [['Below 5 events/hr', 'below the level AASM uses for even mild sleep apnea on the apnea-hypopnea index (AHI)'], ['If this were AHI', 'mild 5 to <15, moderate 15 to 30, severe >30 events/hr'], ['Watch screening', 'a watch ODI ≥5 events/hr found AHI ≥15 events/hr with 90% sensitivity and 64% specificity (Jung, Sleep Health, 2022)'], ...peers, ['Desaturation rule', 'not recorded for this device; a 4% count runs well below a 3% count'], ...(patient ? [['This patient', patient]] : []), ['Source', `AASM AHI severity (Epstein, J Clin Sleep Med, 2009); AASM defines no ODI scale${peers.length ? '. Population: HypnoLaus (Heinzer, Lancet Respir Med, 2015)' : ''}`]], note: 'Severity bands are defined for the AHI on a sleep study; a wearable ODI at or above 5 events/hr is a reason to test, not a diagnosis.' };
  }
  if (key === 'steps') {
    const plateau = stepPlateau(age), patient = plateau ? recent(value => `${side(value, plateau.low, plateau.high)} the band`) : '';
    return { label: 'Benefit plateau', value: plateau ? `${number(plateau.low)}-${number(plateau.high)} steps/day` : '', title: 'Daily steps where the mortality benefit levels off', items: [['Under 60', '8,000-10,000 steps/day'], ['60 and older', '6,000-8,000 steps/day'], ['Other outcomes', 'no plateau for cardiovascular death, cancer, type 2 diabetes or depressive symptoms (Ding, Lancet Public Health, 2025)'], ...(patient ? [['This patient', patient]] : []), ['Source', 'Paluch, Lancet Public Health, 2022; 15 cohorts, 47,471 adults']], note: `Read the 7-day average, not single days. The cohorts mostly wore hip monitors, and consumer step counts can differ from them by 20% or more.${plateau ? '' : ' Age is not recorded, so no band is selected.'}` };
  }
  if (key === 'active_minutes') {
    const days = last ? valid.filter(point => time(point.local_date) > time(last.local_date) - 7 * DAY) : [], total = days.reduce((sum, point) => sum + point.value, 0);
    const distinctDays = new Set(days.map(point => point.local_date)).size;
    const activitySummary = days.length === 7 && distinctDays === 7 ? `7-day total: ${number(total)} min`
      : days.length >= 5 && days.length < 7 && distinctDays === days.length ? `${number(total)} min in ${days.length} recorded days` : '';
    const patient = days.length >= 5 ? [['This patient', `${number(total)} min over the last ${days.length} recorded days, ${total >= 150 ? 'meets the guideline' : 'below the guideline'}`]] : [];
    return { activitySummary, flag: days.length >= 5 && total < 150 ? 'Low' : '', flagBasis: `${number(total)} min in ${days.length} days`, label: 'Guideline target', value: '≥150 min/week', title: 'Weekly physical activity guideline', items: [['Moderate', '150-300 min/week'], ['Vigorous', '75-150 min/week'], ['Mix', '1 min vigorous counts as 2 min moderate'], ...patient, ['Source', 'Physical Activity Guidelines for Americans, 2nd edition (HHS, 2018); WHO 2020 sets the same ranges']], note: `${apple ? 'Apple Watch counts each minute at brisk-walk intensity or above once and does not separate vigorous minutes, so a mostly vigorous week can meet the guideline while this total reads under 150 min/week.' : 'Wearable active minutes approximate moderate-to-vigorous activity, and devices set the threshold differently.'} Strength training is not counted.` };
  }
  if (key === 'vo2max') {
    const norm = fitnessNorm(age, sex);
    const mortality = 'mortality falls with each step up in fitness for age and sex, with no upper limit observed (Mandsager, JAMA Network Open, 2018; 122,007 adults)';
    if (!norm) return { label: 'Age and sex median', value: '≥50th percentile', title: 'Fitness percentile for age and sex', items: [...(percentile == null ? [] : [['This patient', `recorded as the ${ordinal(percentile)} percentile`]]), ['Source', `The 50th percentile is the median for this age and sex; ${mortality}`]], note: 'Age or sex is not recorded, so no age- and sex-adjusted value is shown.' };
    const amount = value => withUnit(value.toFixed(1), unit);
    const patient = last ? [['This patient', `${valueText(last.value, unit)} on ${dateText(last.local_date)}, ${fitnessPosition(norm, last.value)}${percentile == null ? '' : `; the record lists the ${ordinal(percentile)} percentile`}`]] : [];
    const accuracy = apple ? [['Watch accuracy', 'in laboratory studies of mostly young, fit adults, Apple Watch read 4.5 to 6.3 mL/kg/min below measured VO₂ max on average, with single readings from about 20 mL/kg/min below to 11 mL/kg/min above (Caserman, 2024; Lambe, 2025 and 2026)']] : [];
    return { label: 'Age and sex median', value: `≥${amount(norm.median)}`, title: `VO₂ max norms for ${norm.group} ${norm.band}`, items: [['Median', `${amount(norm.median)}, the 50th percentile`], ['Percentiles', `${norm.percentiles.map(([cut, value]) => `${ordinal(cut)} ${value.toFixed(1)}`).join(', ')} mL/kg/min`], ...accuracy, ...patient, ['Source', `FRIEND registry, 16,278 measured treadmill tests in apparently healthy US adults (Kaminsky, Mayo Clinic Proceedings, 2022, Table 3); ${mortality}`]], note: `The norms come from measured treadmill tests, so a watch estimate places the patient only approximately${apple ? '' : ' and can differ from a measured test by several mL/kg/min'}. The median falls with each decade of age, so the reference moves when the patient enters the next decade.` };
  }
  return null;
}
const ordinal = value => { const n = Math.round(Number(value)), tail = n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] ?? 'th'; return `${n}${tail}`; };
export function metricPresentation(key) {
  // Blood pressure draws readings only (no trailing-average line); the row summary keeps a fixed home average.
  if (key === 'respiratory_rate') return { average: true, bars: false, reading: 'Daily reading' };
  if (key === 'blood_pressure') return { average: false, bars: false, reading: 'Home reading', paired: true, summaryWindow: 30, minReadings: 3, references: [130, 80], referenceLegend: 'Target <130/80 mmHg', referenceTitle: '2025 AHA/ACC overall goal; home 130/80 mmHg matches office 130/80 mmHg.' };
  if (SD_KEYS.includes(key)) return { average: true, bars: false, reading: 'Daily reading', sdRange: true };
  if (key === 'overnight_spo2_nadir') return { average: true, bars: false, reading: 'Nightly minimum', sdRange: true };
  if (key === 'overnight_odi') return { average: true, bars: false, reading: 'Nightly value', references: [5], referenceLegend: 'Screening cut-off <5 events/hr', referenceTitle: 'A wearable ODI of 5 events/hr or more is a reason for a sleep study; AASM severity bands are defined for the apnea-hypopnea index.' };
  if (key === 'vo2max') return { average: false, bars: false, reading: 'Estimate', ageNorm: true };
  if (key === 'sleep_duration') return { average: true, bars: false, reading: 'Daily reading', references: [7], referenceLegend: 'Target ≥7 h/night', referenceTitle: 'AASM and SRS recommendation for adults.' };
  if (key === 'steps') return { average: true, bars: true, reading: 'Daily total', plateau: true };
  if (['steps', 'active_minutes'].includes(key)) return { average: true, bars: true, reading: 'Daily total' };
  if (['resting_hr', 'hrv_rmssd', 'hrv_sdnn', 'sleep_duration', 'sleep_efficiency'].includes(key)) return { average: true, bars: false, reading: 'Daily reading' };
  return { average: false, bars: false, reading: 'Recorded observation' };
}
export function officeBloodPressure(row) {
  const [systolic, diastolic] = String(row.value ?? '').split('/').map(Number);
  const date = String(row.observed_at ?? '').slice(0, 10);
  return Number.isFinite(systolic) && Number.isFinite(diastolic) && /^\d{4}-\d{2}-\d{2}$/.test(date) ? [{ local_date: date, systolic, diastolic }] : [];
}
export function latestBloodPressure(home, office = []) {
  const latestHome = home.at(-1), latestOffice = office.at(-1);
  if (latestOffice && (!latestHome || time(latestOffice.local_date) >= time(latestHome.local_date))) return { ...latestOffice, setting: 'office' };
  return latestHome ? { ...latestHome, setting: 'home' } : null;
}
export function metricHistoryMarkup(row, points, panelId, patient = {}) {
  const age = typeof patient.age === 'object' ? patient.age?.value : patient.age;
  const office = row.key === 'blood_pressure' ? officeBloodPressure(row) : undefined;
  const payload = { key: row.key, label: row.label, unit: row.units, points, age, sex: patient.sex, device: typeof row.provenance === 'string' ? row.provenance : undefined, percentile: row.fitness_percentile, snapshot: row.value, preview: row.preview_history, office };
  return `<section class="temporal-history-panel metric-expansion" id="${esc(panelId)}" data-temporal-history-panel="${esc(panelId)}" aria-label="${esc(row.label)} history"><aleron-metric-history data-record="${esc(JSON.stringify(payload))}"></aleron-metric-history></section>`;
}
// Reference boxes float above the table's scroll container: below the label, or above it when space runs out. One opens at a time.
function placeReferenceBox(details) {
  const box = details.querySelector('.reference-method-box');
  if (matchMedia('(max-width: 860px)').matches) { box.style.top = box.style.left = ''; return; }
  const anchor = details.querySelector('summary').getBoundingClientRect(), gap = 6, edge = 8;
  const below = anchor.bottom + gap + box.offsetHeight <= innerHeight - edge;
  box.style.top = `${below ? anchor.bottom + gap : Math.max(edge, anchor.top - gap - box.offsetHeight)}px`;
  box.style.left = `${Math.max(edge, Math.min(anchor.right - box.offsetWidth, innerWidth - box.offsetWidth - edge))}px`;
}
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function' && typeof addEventListener === 'function') {
  document.addEventListener('toggle', event => {
    if (!event.target.matches?.('.reference-method') || !event.target.open) return;
    for (const other of document.querySelectorAll('.reference-method[open]')) if (other !== event.target) other.open = false;
    placeReferenceBox(event.target);
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.defaultPrevented || !event.target.matches?.('[data-patient-data-panel] :is(.temporal-history-toggle, .patient-lab-group-toggle)')) return;
    event.preventDefault();
    if (!event.repeat) event.target.click();
  });
  document.addEventListener('click', event => {
    const row = event.target.closest?.('[data-patient-data-panel] .patient-temporal-row:has(.temporal-history-toggle)');
    if (row && !event.defaultPrevented && !event.target.closest('label,input,button,a,summary,details') && !globalThis.getSelection?.()?.toString()) {
      const toggle = row.querySelector('.temporal-history-toggle');
      toggle?.focus({ preventScroll: true });
      toggle?.click();
    }
    for (const open of document.querySelectorAll('.reference-method[open]')) if (!open.contains(event.target)) open.open = false;
  }, true);
  for (const type of ['scroll', 'resize']) addEventListener(type, () => document.querySelectorAll('.reference-method[open]').forEach(placeReferenceBox), true);
}
const ElementBase = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;
class MetricHistory extends ElementBase {
  connectedCallback() {
    this.portalRecord = JSON.parse(this.dataset.record);
    this.vitalsReview = Boolean(this.closest('[data-vitals-review]'));
    // Synthetic preview histories arrive only from the case data (wearable_preview_history), never from this element.
    const preview = this.portalRecord.preview;
    this.yearExample = Boolean(preview?.year?.[this.portalRecord.key]);
    this.extendedExample = !this.yearExample && Array.isArray(preview?.points);
    this.metric = this.portalRecord.key;
    this.sleepAverage = this.portalRecord.key === 'overnight_resting_hr' || preview?.definition === 'sleep_average';
    this.useRecord();
    this.period = '90'; this.average = 7;
    this.addEventListener('click', event => {
      const button = event.target.closest('[data-metric-kind], [data-metric-period], [data-metric-average]');
      if (!button) return;
      let setting, value;
      if (button.hasAttribute('data-metric-kind')) {
        setting = 'kind'; value = button.dataset.metricKind;
        this.metric = value; this.useRecord();
      } else if (button.hasAttribute('data-metric-average')) {
        setting = 'average'; value = button.dataset.metricAverage;
        this.average = Number(value);
      } else {
        setting = 'period'; value = button.dataset.metricPeriod;
        this.period = value;
      }
      this.paint(true);
      this.querySelector(`[data-metric-${setting}="${value}"]`)?.focus({ preventScroll: true });
    });
    // The readout follows the reading nearest the pointer anywhere over the plot, so no mark needs precise aim.
    this.addEventListener('pointermove', event => { const svg = event.target.closest?.('.metric-history-plot svg'); if (svg) this.showReadout(this.nearestMark(svg, event.clientX)); });
    this.addEventListener('pointerout', event => { if (event.target.closest?.('.metric-history-plot svg') && !event.relatedTarget?.closest?.('.metric-history-plot svg')) this.hideReadout(); });
    this.addEventListener('focusin', event => this.showReadout(event.target.closest?.('[data-readout-value]')));
    this.addEventListener('focusout', () => this.hideReadout());
    this.paint();
    this.resize = new ResizeObserver(() => this.paint()); this.resize.observe(this);
  }
  disconnectedCallback() { this.resize?.disconnect(); }
  nearestMark(svg, clientX) {
    // Chart coordinates, not screen boxes, so the match holds while the panel opens, scrolls or resizes.
    const pointer = new DOMPoint(clientX, 0).matrixTransform(svg.getScreenCTM().inverse()).x;
    if (this.markCenters?.svg !== svg) this.markCenters = { svg, marks: [...svg.querySelectorAll('[tabindex][data-readout-value]')].map(mark => ({ mark, center: mark.hasAttribute('cx') ? +mark.getAttribute('cx') : +mark.getAttribute('x') + +mark.getAttribute('width') / 2 })) };
    let nearest = null;
    for (const entry of this.markCenters.marks) if (!nearest || Math.abs(entry.center - pointer) < Math.abs(nearest.center - pointer)) nearest = entry;
    return nearest?.mark;
  }
  showReadout(mark) {
    if (!mark || mark === this.activeMark) return;
    this.hideReadout();
    this.activeMark = mark;
    const box = this.querySelector('.metric-readout'), plot = box?.parentElement.getBoundingClientRect();
    if (!box) return;
    box.replaceChildren(Object.assign(document.createElement('strong'), { textContent: mark.dataset.readoutValue }), ...mark.dataset.readoutDetail.split('\n').filter(Boolean).map(line => Object.assign(document.createElement('small'), { textContent: line })));
    if (mark.dataset.reading) this.querySelectorAll(`[data-reading="${mark.dataset.reading}"]`).forEach(part => part.classList.add('metric-mark-active'));
    else mark.classList.add('metric-mark-active');
    box.hidden = false;
    const target = mark.dataset.reading ? this.querySelector(`line[data-reading="${mark.dataset.reading}"]`) ?? mark : mark;
    const anchor = target.getBoundingClientRect(), half = box.offsetWidth / 2;
    box.style.left = `${Math.min(Math.max(anchor.left + anchor.width / 2 - plot.left, half), plot.width - half)}px`;
    box.style.top = `${anchor.top - plot.top}px`;
  }
  hideReadout() {
    this.activeMark = null;
    this.querySelectorAll('.metric-mark-active').forEach(part => part.classList.remove('metric-mark-active'));
    const box = this.querySelector('.metric-readout');
    if (box) box.hidden = true;
  }
  // Axis and margin labels are measured in their own font so a long unit never clips; outside a browser an estimate stands in.
  textWidth(text) {
    const context = MetricHistory.measure ??= globalThis.document?.createElement?.('canvas')?.getContext?.('2d') ?? null;
    if (!context) return text.length * 8.3;
    // The labels are drawn in ui-small (14px, regular; .metric-axis), so they are measured in it too.
    const style = getComputedStyle(this);
    context.font = this.labelFont ??= `${style.getPropertyValue('--weight-regular').trim() || '450'} 14px ${style.getPropertyValue('--font-sans').trim() || 'sans-serif'}`;
    return context.measureText(text).width;
  }
  useRecord() {
    this.record = this.yearExample ? { ...this.portalRecord, ...this.portalRecord.preview.year[this.metric] } : this.extendedExample ? { ...this.portalRecord, points: this.portalRecord.preview.points } : this.portalRecord;
    if (this.vitalsReview && this.yearExample) this.record.label = this.portalRecord.label;
  }
  paint(animateSelection = false) {
    const previousPills = animateSelection && !matchMedia('(prefers-reduced-motion: reduce)').matches
      ? [...this.querySelectorAll('.metric-selection')].map(pill => pill.getBoundingClientRect()) : [];
    const record = this.record, points = record.points, presentation = metricPresentation(record.key);
    if (!points.length) return;
    const series = presentation.paired
      ? [['systolic', 'systolic'], ['diastolic', 'diastolic']].map(([key, label]) => ({ key, label, points: points.map(point => ({ ...point, value: point[key] })) }))
      : [{ key: null, label: null, points }];
    const office = presentation.paired ? record.office ?? [] : [];
    // VO₂ max draws the median for the patient's age and sex (FRIEND treadmill norms) as its reference line.
    const norm = presentation.ageNorm ? fitnessNorm(record.age, record.sex) : null;
    const references = presentation.references ?? (norm ? [norm.median] : []);
    const referenceLegend = norm ? `Median for ${norm.group} ${norm.band}` : presentation.referenceLegend;
    let referenceTitle = norm ? `50th percentile of measured treadmill VO₂ max for ${norm.group} ${norm.band} (FRIEND registry, 2022).` : presentation.referenceTitle;
    if (record.key === 'overnight_odi' && this.vitalsReview) {
      referenceTitle = 'Study threshold for Galaxy Watch 4 using 3% desaturations (Jung et al., Sleep Health, 2022).';
    }
    const first = time(points[0].local_date), end = Math.max(time(points.at(-1).local_date), ...office.map(reading => time(reading.local_date)));
    const periods = [{ value: 'all', label: 'All' }, ...[9, 6].map(months => ({ value: `${months}m`, label: `${months} months` })), ...[90, 30, 7].map(days => ({ value: String(days), label: `${days} days` }))];
    let start = first;
    if (this.period.endsWith('m')) {
      const exclusive = new Date(end + DAY), day = exclusive.getUTCDate();
      exclusive.setUTCDate(1); exclusive.setUTCMonth(exclusive.getUTCMonth() - Number(this.period.slice(0, -1)));
      const lastDay = new Date(Date.UTC(exclusive.getUTCFullYear(), exclusive.getUTCMonth() + 1, 0)).getUTCDate();
      exclusive.setUTCDate(Math.min(day, lastDay)); start = exclusive.getTime();
    } else if (this.period !== 'all') start = end - (Number(this.period) - 1) * DAY;
    for (const line of series) line.rows = line.points.filter(point => time(point.local_date) >= start && Number.isFinite(point.value));
    const rows = series.flatMap(line => line.rows);
    const officeRows = office.filter(reading => time(reading.local_date) >= start);
    const slots = [];
    for (let current = start; current <= end; current += DAY) {
      const date = new Date(current).toISOString().slice(0, 10);
      const means = series.map(line => presentation.average ? trailingMean(line.points, date, this.average, presentation.minReadings)?.value ?? null : null);
      slots.push({ date, time: current, mean: means[0], means });
    }
    const plateau = presentation.plateau ? stepPlateau(record.age) : null;
    const ranges = presentation.sdRange ? slots.map(slot => twoSdRange(points, slot.date)) : plateau ? slots.map(() => plateau) : [];
    const latestRange = ranges.at(-1);
    const values = (rows.length ? rows : series.flatMap(line => line.points).filter(point => Number.isFinite(point.value))).map(point => point.value).concat(slots.flatMap(slot => slot.means.filter(mean => mean !== null)), officeRows.flatMap(reading => [reading.systolic, reading.diastolic]), references, ranges.filter(Boolean).flatMap(range => [range.low, range.high]));
    // Axis step follows the spread of the values (1, 2 or 5 times a power of ten, about five ticks), so narrow ranges stay readable.
    const raw = Math.max((Math.max(...values) - (presentation.bars ? 0 : Math.min(...values))) / 5, 0.1), magnitude = 10 ** Math.floor(Math.log10(raw));
    const step = [1, 2, 5, 10].find(multiple => multiple * magnitude >= raw) * magnitude;
    const lo = presentation.bars ? 0 : Math.max(0, Math.floor((Math.min(...values) - step / 2) / step) * step), hi = Math.ceil((Math.max(...values) + step / 2) / step) * step;
    // Every tick carries the decimals its step needs (5.0 h, 5.5 h), so one axis never mixes precisions.
    const tickDigits = Math.max(0, -Math.floor(Math.log10(step) + 1e-9)), tickFormat = new Intl.NumberFormat('en-US', { minimumFractionDigits: tickDigits, maximumFractionDigits: tickDigits });
    const ticks = [];
    for (let index = 0; lo + index * step <= hi + step / 1000; index++) ticks.push({ value: lo + index * step, text: withUnit(tickFormat.format(lo + index * step), record.unit) });
    // Reference lines and band edges are labeled with their values in the right margin. Each margin fits its longest label;
    // the right one is kept even when empty so stacked charts end on the same line.
    const bandLabels = latestRange ? [latestRange.high, latestRange.low].map(value => withUnit(number(Math.round(value)), record.unit)) : [];
    const marginLabels = [...references.map(value => valueText(value, record.unit)), ...bandLabels];
    const W = Math.max(640, this.clientWidth || 900), H = 280, T = 20, B = 34;
    const L = Math.max(68, Math.ceil(Math.max(...ticks.map(tick => this.textWidth(tick.text)))) + 18);
    const R = Math.max(76, Math.ceil(Math.max(0, ...marginLabels.map(label => this.textWidth(label)))) + 16);
    const x = value => L + (value - start + DAY / 2) / (end - start + DAY) * (W - L - R);
    const y = value => T + (hi - value) / (hi - lo) * (H - T - B);
    // Morning and evening readings sit either side of their day so same-day pairs stay distinct when zoomed in.
    const dayWidth = (W - L - R) / ((end - start) / DAY + 1);
    const cx = point => x(time(point.local_date)) + ({ morning: -.22, evening: .22 }[point.time_of_day] ?? 0) * dayWidth;
    let svg = `<title>${esc(record.label)} measurements${presentation.average ? ` and ${this.average}-day trailing mean` : ''}</title><desc>Values in ${esc(record.unit)}. ${presentation.paired ? 'Upper series systolic, lower series diastolic; each vertical line joins the systolic (top) and diastolic (bottom) values of one reading; squares are office readings; horizontal lines at 130 and 80 mmHg mark the target. ' : ''}${presentation.average ? `Means include earlier history and require a full window with ${presentation.minReadings ? `at least ${presentation.minReadings} readings` : '70% eligible days'}.` : 'Individual observations without smoothing.'} Missing values stay missing. ${presentation.sdRange && ranges.some(Boolean) ? 'Shading: mean ±2 SD of the 28 nights ending a week earlier.' : ''}${plateau ? `Shading: daily steps where the mortality benefit levels off for this age, ${number(plateau.low)} to ${number(plateau.high)} steps.` : ''}${references.length && !presentation.paired ? ` Line: ${esc(referenceLegend)}.` : ''}</desc>`;
    // Reference band (±2 SD or step plateau): one shaded band per run of days with a value; its latest edges are labeled with their values.
    let bandEdges = '';
    for (let index = 0; index < slots.length; index++) {
      if (!ranges[index]) continue;
      const run = [];
      while (index < slots.length && ranges[index]) { run.push([x(slots[index].time), ranges[index]]); index++; }
      const band = `M${run.map(([left, range]) => `${left},${y(range.high)}`).join('L')}L${run.reverse().map(([left, range]) => `${left},${y(range.low)}`).join('L')}Z`;
      svg += `<path class="metric-range-band" d="${band}"/>`;
      // Bars would hide the band, so its edges are drawn again above them.
      if (presentation.bars) bandEdges += `<path class="metric-range-edge" d="${band}"/>`;
    }
    if (latestRange) {
      const [top, bottom] = [y(latestRange.high), y(latestRange.low)], gap = Math.max(0, 13 - (bottom - top)) / 2;
      svg += `<text class="metric-reference-label" x="${W - R + 8}" y="${top + 4 - gap}">${esc(bandLabels[0])}</text><text class="metric-reference-label" x="${W - R + 8}" y="${bottom + 4 + gap}">${esc(bandLabels[1])}</text>`;
    }
    for (const tick of ticks) svg += `<line class="metric-grid" x1="${L}" x2="${W - R}" y1="${y(tick.value)}" y2="${y(tick.value)}"/><text class="metric-axis" x="${L - 10}" y="${y(tick.value) + 4}" text-anchor="end">${esc(tick.text)}</text>`;
    // Each reference line is labeled with its value in the right margin, clear of the readings.
    for (const value of references) svg += `<line class="metric-reference" x1="${L}" x2="${W - R}" y1="${y(value)}" y2="${y(value)}"/><text class="metric-reference-label" x="${W - R + 8}" y="${y(value) + 4}">${esc(valueText(value, record.unit))}</text>`;
    const tickCount = end === start ? 1 : 4;
    for (let tick = 0; tick <= tickCount; tick++) {
      const current = start + Math.round((end - start) / DAY * tick / tickCount) * DAY;
      const text = new Date(current).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
      svg += `<text class="metric-axis" x="${x(current)}" y="${H - 9}" text-anchor="middle">${esc(text)}</text>`;
    }
    const meanMark = !presentation.average ? '' : series.map((line, index) => {
      let path = '', active = false;
      for (const slot of slots) {
        if (slot.means[index] === null) { active = false; continue; }
        path += `${active ? 'L' : 'M'}${x(slot.time)},${y(slot.means[index])}`; active = true;
      }
      return `<path class="metric-mean" d="${path}"/>`;
    }).join('');
    if (!presentation.bars) svg += meanMark;
    // Hover and focus readouts read these attributes; detail lines are newline-separated.
    const readout = (value, lines, reading = '') => ` data-readout-value="${esc(value)}" data-readout-detail="${esc(lines.filter(Boolean).join('\n'))}"${reading ? ` data-reading="${reading}"` : ''}`;
    if (presentation.paired) {
      // Clinical observation-chart convention: one vertical line per reading joins systolic (top) and diastolic (bottom).
      for (const [index, point] of points.entries()) {
        if (time(point.local_date) < start || !Number.isFinite(point.systolic) || !Number.isFinite(point.diastolic)) continue;
        const value = `${point.systolic}/${withUnit(point.diastolic, record.unit)}`;
        const when = [dateText(point.local_date), point.time_of_day, 'home'].filter(Boolean).join(' · ');
        const marks = readout(value, [when], `home-${index}`);
        svg += `<line class="metric-pair"${marks} x1="${cx(point)}" x2="${cx(point)}" y1="${y(point.systolic)}" y2="${y(point.diastolic)}"/>`;
        svg += `<circle class="metric-point" cx="${cx(point)}" cy="${y(point.systolic)}" r="3.5" tabindex="0" aria-label="${esc(`${when}: ${value}`)}"${marks}/>`;
        svg += `<circle class="metric-point" cx="${cx(point)}" cy="${y(point.diastolic)}" r="3.5" aria-hidden="true"${marks}/>`;
      }
      for (const [index, reading] of officeRows.entries()) {
        const value = `${reading.systolic}/${withUnit(reading.diastolic, record.unit)}`, when = `${dateText(reading.local_date)} · office`;
        const marks = readout(value, [when], `office-${index}`), left = x(time(reading.local_date));
        svg += `<line class="metric-pair"${marks} x1="${left}" x2="${left}" y1="${y(reading.systolic)}" y2="${y(reading.diastolic)}"/>`;
        svg += `<rect class="metric-office" x="${left - 4}" y="${y(reading.systolic) - 4}" width="8" height="8" tabindex="0" aria-label="${esc(`${when}: ${value}`)}"${marks}/>`;
        svg += `<rect class="metric-office" x="${left - 4}" y="${y(reading.diastolic) - 4}" width="8" height="8" aria-hidden="true"${marks}/>`;
      }
    }
    for (const point of presentation.paired ? [] : rows) {
      const mean = presentation.average ? trailingMean(points, point.local_date, this.average) : null, range = presentation.sdRange ? twoSdRange(points, point.local_date) : null;
      const value = valueText(point.value, record.unit);
      const marks = readout(value, [dateText(point.local_date), mean ? `${this.average}-day mean ${valueText(mean.value, record.unit)}` : '', range ? `±2 SD ${Math.round(range.low)}-${withUnit(Math.round(range.high), record.unit)}` : '', point.eligible === false ? 'Limited sampling, excluded from average' : '']);
      if (presentation.bars) {
        const width = Math.max(1, (W - L - R) / slots.length * .6);
        svg += `<rect class="metric-total${point.eligible === false ? ' metric-total-limited' : ''}" x="${x(time(point.local_date)) - width / 2}" y="${y(point.value)}" width="${width}" height="${y(0) - y(point.value)}" tabindex="0" aria-label="${esc(dateText(point.local_date))}: ${esc(value)}"${marks}/>`;
      } else svg += `<circle class="metric-point${point.eligible === false ? ' metric-point-limited' : ''}" cx="${x(time(point.local_date))}" cy="${y(point.value)}" r="${rows.length > 100 ? 2.5 : 3.5}" tabindex="0" aria-label="${esc(dateText(point.local_date))}: ${esc(value)}"${marks}/>`;
    }
    svg += bandEdges;
    if (presentation.bars) svg += meanMark;
    const hrvMethods = [['hrv_rmssd', 'RMSSD'], ['hrv_sdnn', 'SDNN']].filter(([key]) => this.portalRecord.preview?.year?.[key]);
    const metricControl = hrvMethods.length > 1 && !this.vitalsReview ? `<div class="metric-setting"><span class="metric-setting-label" aria-hidden="true">Metric</span><div class="amd-segmented metric-choices" role="group" aria-label="HRV metric">${hrvMethods.map(([key, label]) => `<button type="button" data-metric-kind="${key}" aria-pressed="${this.metric === key}">${label}</button>`).join('')}</div></div>` : '';
    const averageControl = presentation.average ? `<div class="metric-setting"><span class="metric-setting-label" aria-hidden="true">Trailing average</span><div class="amd-segmented metric-choices" role="group" aria-label="${esc(record.label)} trailing average">${[7, 15, 30].map(days => `<button type="button" data-metric-average="${days}" aria-pressed="${days === this.average}">${days} days</button>`).join('')}</div></div>` : '';
    const warmupDays = !presentation.average ? 0 : Math.max(0, Math.min(slots.length, this.average - 1 - Math.max(0, Math.round((start - first) / DAY))));
    const warmup = warmupDays ? `First ${warmupDays} ${warmupDays === 1 ? 'day' : 'days'} of history: building ${this.average}-day average` : '';
    const coverage = start < first ? `Recorded history begins ${dateText(points[0].local_date)}` : '';
    const historyNote = [coverage, warmup].filter(Boolean).join(' · ');
    this.innerHTML = `<div class="metric-history-controls">${metricControl}<div class="metric-setting"><span class="metric-setting-label" aria-hidden="true">Time range</span><div class="amd-segmented metric-periods metric-choices" role="group" aria-label="${esc(record.label)} time range">${periods.map(period => `<button type="button" data-metric-period="${period.value}" aria-pressed="${this.period === period.value}">${period.label}</button>`).join('')}</div></div>${averageControl}</div><div class="metric-history-plot"><div class="metric-history-legend"><span><i class="${presentation.bars ? 'metric-total-key' : 'metric-dot-key'}"></i>${this.sleepAverage ? 'Nightly average' : presentation.reading}</span>${presentation.average ? `<span title="Trailing arithmetic mean: full elapsed window and at least ${presentation.minReadings ? `${presentation.minReadings} readings` : '70% eligible days'}. Earlier history is included when zoomed."><i class="metric-line-key"></i>${this.average}-day average</span>` : ''}${rows.some(point => point.eligible === false) ? '<span><i class="metric-limited-key"></i>Limited reading</span>' : ''}${officeRows.length ? '<span><i class="metric-office-key"></i>Office reading</span>' : ''}${references.length ? `<span title="${esc(referenceTitle)}"><i class="metric-reference-key"></i>${esc(referenceLegend)}</span>` : ''}${presentation.sdRange && ranges.some(Boolean) ? '<span title="Mean plus or minus 2 SD of the 28 nights ending a week before each date; at least 14 nights."><i class="metric-range-key"></i>±2 SD</span>' : ''}${plateau ? '<span title="Daily steps where the mortality benefit levels off for this age (Paluch, Lancet Public Health, 2022)."><i class="metric-range-key"></i>Benefit plateau</span>' : ''}</div><div class="metric-readout" hidden></div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(record.label)} history in ${esc(record.unit)}">${svg}</svg><div class="metric-history-footer"><small>${esc(historyNote)}</small><small class="metric-history-date">${esc(dateText(slots[0].date))} – ${esc(dateText(slots.at(-1).date))}</small></div></div>`;
    this.positionSelections(previousPills);
    this.syncSummary();
  }
  positionSelections(previousPills) {
    this.querySelectorAll('.metric-choices').forEach((group, index) => {
      const selected = group.querySelector('[aria-pressed="true"]');
      const target = selected.getBoundingClientRect(), frame = group.getBoundingClientRect();
      const left = target.left - frame.left - group.clientLeft;
      const top = target.top - frame.top - group.clientTop;
      const pill = document.createElement('span');
      pill.className = 'metric-selection'; pill.setAttribute('aria-hidden', 'true');
      pill.style.cssText = `width:${target.width}px;height:${target.height}px;transform:translate(${left}px,${top}px)`;
      group.prepend(pill);
      const previous = previousPills[index];
      if (!previous?.width || !target.width) return;
      const fromLeft = previous.left - frame.left - group.clientLeft;
      const fromTop = previous.top - frame.top - group.clientTop;
      if (Math.abs(fromLeft - left) < .5 && Math.abs(previous.width - target.width) < .5 && Math.abs(fromTop - top) < .5) return;
      const style = getComputedStyle(group);
      pill.animate([
        { transform: `translate(${fromLeft}px,${fromTop}px)`, width: `${previous.width}px` },
        { transform: `translate(${left}px,${top}px)`, width: `${target.width}px` },
      ], { duration: parseFloat(style.getPropertyValue('--duration-open')), easing: style.getPropertyValue('--easing-standard').trim() });
    });
  }
  syncSummary() {
    if (metricPresentation(this.record.key).paired) return this.syncPairedSummary();
    const record = this.record, latest = record.points.findLast(point => Number.isFinite(point.value)), presentation = metricPresentation(record.key), mean = presentation.average ? trailingMean(record.points, latest.local_date, this.average) : null;
    const row = this.closest('tr')?.previousElementSibling;
    if (!row?.matches('.patient-temporal-row')) return;
    // A row first rendered as a single observation has no detail line until its history arrives.
    const trend = row.querySelector('.patient-observation-context');
    trend.querySelector('strong').classList.remove('observation-single');
    if (!trend.querySelector('small')) trend.appendChild(document.createElement('small'));
    row.querySelector('.observation-latest-value').textContent = valueText(latest.value, record.unit);
    row.querySelector('.observation-latest-date').textContent = `${dateText(latest.local_date)} · ${record.percentile != null ? `${ordinal(record.percentile)} percentile` : this.sleepAverage ? `asleep${this.extendedExample ? ' · synthetic' : ''}` : (this.yearExample || this.extendedExample) ? 'synthetic' : presentation.reading.toLowerCase()}`;
    row.querySelector('.patient-observation-context strong').textContent = mean ? `${this.average}-day average ${valueText(mean.value, record.unit)}` : `${this.average}-day average unavailable`;
    row.querySelector('.patient-observation-context small').textContent = mean ? `${mean.count} of ${this.average} days ${(this.yearExample || this.extendedExample) ? 'eligible' : 'recorded'}` : 'More recorded days needed';
    const vitalsReview = this.vitalsReview;
    if (presentation.sdRange) {
      const spec = observationReferenceSpec(record.key, { unit: record.unit, points: record.points, age: record.age, sex: record.sex, sleepAverage: this.sleepAverage, referenceBasis: row.closest('table')?.dataset.referenceBasis });
      const referenceCell = row.querySelector('.patient-observation-reference');
      const summary = referenceMethodMarkup(spec, vitalsReview);
      if (referenceCell && referenceCell.dataset.markup !== summary) {
        referenceCell.innerHTML = summary;
        referenceCell.dataset.markup = summary;
      }
      const evidence = this.parentElement?.querySelector('.vitals-reference-details');
      if (evidence) {
        const content = vitalsReferenceMarkup(record.key, spec, record.age);
        if (evidence.dataset.markup !== content) {
          evidence.innerHTML = content;
          evidence.dataset.markup = content;
        }
      }
    }
    if (!presentation.average) {
      row.querySelector('.patient-observation-context strong').textContent = `${record.points.filter(point => Number.isFinite(point.value)).length} ${presentation.reading === 'Estimate' ? 'estimates' : 'observations'}`;
      row.querySelector('.patient-observation-context small').textContent = `${dateText(record.points[0].local_date)} – ${dateText(latest.local_date)}`;
    }
    if (this.yearExample) {
      if (!vitalsReview) row.querySelector('.patient-measure-with-history > span:last-child').textContent = record.label;
      row.querySelector('.temporal-history-toggle').setAttribute('aria-label', `${record.label} history`);
      row.querySelector('.temporal-history-trigger').title = `View ${record.label} history`;
      this.closest('section').setAttribute('aria-label', `${record.label} history`);
      const terms = this.closest('section').querySelectorAll('.observation-metadata > div');
      for (const term of terms) {
        const label = term.querySelector('dt')?.textContent;
        if (label === 'Source') term.querySelector('dd').textContent = record.source || record.device || 'Not recorded';
      }
      return;
    }
    if (!vitalsReview && Number(record.snapshot) !== latest.value && !this.closest('section').querySelector('.metric-snapshot-source')) {
      const entry = document.createElement('div'); entry.className = 'metric-snapshot-source';
      // Apple Watch reports resting heart rate while awake and excludes sleep, so it is a different measure from a sleep average.
      const awakeDevice = this.sleepAverage && /apple watch/i.test(record.device ?? '');
      const label = document.createElement('dt'); label.textContent = awakeDevice ? `${record.device} resting heart rate` : 'Value in the record';
      const value = document.createElement('dd'); value.textContent = `${valueText(Number(record.snapshot), record.unit)} · ${awakeDevice ? 'measured awake, a different measure' : 'its averaging period is not recorded, so it can differ from the daily values'}`;
      entry.append(label, value); this.closest('section').querySelector('.observation-metadata')?.append(entry);
    }
  }
  syncPairedSummary() {
    const record = this.record, latestHome = record.points.at(-1);
    const latest = latestBloodPressure(record.points, record.office);
    const row = this.closest('tr')?.previousElementSibling;
    if (!latestHome || !row?.matches('.patient-temporal-row')) return;
    const { minReadings, summaryWindow } = metricPresentation(record.key);
    const [systolic, diastolic] = ['systolic', 'diastolic'].map(key => trailingMean(record.points.map(point => ({ ...point, value: point[key] })), latestHome.local_date, summaryWindow, minReadings));
    row.querySelector('.observation-latest-value').textContent = `${latest.systolic}/${withUnit(latest.diastolic, record.unit)}`;
    row.querySelector('.observation-latest-date').textContent = `${dateText(latest.local_date)} · ${latest.setting}`;
    // The row names the setting beside its value: it follows the reading now shown, home or office.
    const setting = row.querySelector('.observation-inline-qualifier');
    if (setting) setting.textContent = ` · ${latest.setting}`;
    // The recorded office reading renders as a single observation, so the trend cell may lack its detail line.
    const trend = row.querySelector('.patient-observation-context'), headline = trend.querySelector('strong');
    const detail = trend.querySelector('small') ?? trend.appendChild(document.createElement('small'));
    headline.classList.remove('observation-single');
    headline.textContent = systolic && diastolic ? `${summaryWindow}-day home average ${Math.round(systolic.value)}/${withUnit(Math.round(diastolic.value), record.unit)}` : `${summaryWindow}-day home average unavailable`;
    // 2025 AHA/ACC home protocol (and the 2020 AHA/AMA statement): at least 12 readings over 3 days, ideally 28 over 7 days.
    detail.textContent = systolic ? `${systolic.readings} readings${systolic.readings < 12 ? ' · 12 recommended' : ''}` : `Fewer than ${minReadings} home readings in ${summaryWindow} days`;
    if (!this.extendedExample) return;
    const rowSource = row.querySelector('[data-vitals-row-source]');
    if (rowSource) {
      const source = latest.setting === 'home' ? record.preview.source : rowSource.dataset.vitalsRowSource;
      const label = /^own home cuff(?:,|$)/i.test(source || '') ? 'Home cuff' : source || 'Not recorded';
      rowSource.textContent = label;
    }
    for (const term of this.closest('section').querySelectorAll('.observation-metadata > div')) {
      const label = term.querySelector('dt')?.textContent, value = term.querySelector('dd');
      value.dataset.recorded ??= value.textContent;
      // The row above says the latest reading, a home one; this line is the office reading.
      if (label === 'Latest observation') { term.querySelector('dt').textContent = 'Office reading'; value.textContent = value.dataset.recorded.replace(/ · office$/, ''); }
      if (label === 'Source') value.textContent = `${record.preview.source} · office: ${value.dataset.recorded}`;
      if (label === 'Used by') value.textContent = `${value.dataset.recorded} (office reading) · home readings: not used by the models`;
    }
  }
}
if (typeof customElements !== 'undefined' && !customElements.get('aleron-metric-history')) customElements.define('aleron-metric-history', MetricHistory);
