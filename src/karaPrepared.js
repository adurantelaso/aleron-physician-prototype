// Kara's prepared answers, for the copy published as files (Dec 7). The published copy has no
// service behind it, so Kara cannot be asked anything there; for a demonstration she answers
// from these instead. Each is written from Ethan Park's chart (fixtures/PATIENT_PROFILES.md,
// his case and intake) and his visit (fixtures/mock_visits.json), and says nothing they do not.
// She writes them out as she would a live answer. A question none of them fits gets a plain
// note saying what she can talk through here, never an error; another patient's chart gets one
// saying the demo covers Ethan Park.
//
// It speaks as createChartKara does (karaChart.js): ask, follow and stop, with the same frames.

const ETHAN = 'ethan-park';

// Each topic: the words that bring it up, and her answer. The topic whose words come up most
// wins; on a tie the narrower topics, listed first, come before the broader ones.
const TOPICS = [
  {
    id: 'statin-worry',
    words: /\b(muscle\w*|aches?|nervous|side effects?|wrecked|pill for life|for life|tolerat\w*|intoleran\w*|myalgia)\b/,
    answer: `His worry is common and worth taking seriously, but the numbers are on his side.

- In blinded trials, muscle symptoms are reported almost as often on placebo as on a statin. Most aches that people stop a statin for are not caused by it.
- When they are, a lower dose, another statin or an every-other-day dose usually settles them. Ezetimibe or a PCSK9 inhibitor can carry the rest if needed.
- "A pill for life" is the right frame, just the other way round: his LDLR variant has raised his LDL-C since birth, and the harm builds with the years of exposure. Lowering it at 47 buys more than lowering it at 60.

You told him you would measure, not guess. The eight-week lipid panel and ApoB, and a check-in on how he feels, are that measurement.`
  },
  {
    id: 'supplements',
    words: /\b(red yeast|berberine|supplements?|monacolin|what (?:does|is) he tak\w*)\b/,
    answer: `He takes two supplements, both in his intake and his log:
- Red yeast rice, 1,200 mg once a day with dinner, since April 2026
- Berberine, 500 mg twice a day, since June 2026

Both matter for the plan:
- Red yeast rice holds monacolin K, the same molecule as lovastatin. So his LDL-C of 137 mg/dL is a partly treated number, and his untreated LDL-C is not on record. With an LDLR variant it is likely higher.
- He should stop the red yeast rice when the statin starts, or he is doubling up on a statin of unknown dose.
- Berberine lowers LDL-C and glucose a little, so his HbA1c of 6.0% may be partly treated too. It can also raise levels of drugs cleared by CYP3A4. A statin that is not, such as rosuvastatin or pravastatin, avoids the question.

Neither came up in the visit.`
  },
  {
    id: 'family',
    words: /\b(kids?|child\w*|son|daughter|siblings?|brothers?|sisters?|famil\w*|father|dad|relatives?|cascade|inherit\w*|passed)\b/,
    answer: `His variant (LDLR c.1775G>A, pathogenic) is autosomal dominant, so each of his first-degree relatives has a one-in-two chance of carrying it.

- His two children: testing is worth offering now. A child who carries it is usually started on a statin from about age 8 to 10, so finding out early changes their lives the most.
- His siblings: same chance, and as adults they may already need treatment.
- His parents: one of them most likely passed it on. All that is on record is type 2 diabetes in his father. Ethan said he would ask about his father's cholesterol this weekend.

You promised him a letter he can share. It should name the variant exactly, so each relative's own physician can order a single-site test rather than a full panel.`
  },
  {
    id: 'sleep',
    words: /\b(sleep\w*|snor\w*|apnea|apnoea|oxygen|spo2|desaturat\w*|stop(?:s|ped)? breathing|cpap)\b/,
    answer: `Sleep apnea is probable, and it is the thread through most of what he reports.

What points to it:
- Snoring, with apneas his wife has seen
- Overnight SpO₂ down to 89%, with 8.2 desaturations an hour on his watch
- About 6.4 hours of sleep, waking tired, useless by 2 PM
- Waist 105 cm, BMI 29.4 kg/m², and five drinks from Friday to Sunday

Why it matters here: untreated apnea raises blood pressure and worsens insulin resistance, and it is the most likely cause of his fatigue. His thyroid, testosterone, ferritin and B12 are all normal.

The home sleep study is the right next step. If it confirms moderate or severe apnea, treating it should help his energy, and may help his blood pressure and glucose before any medicine is added.`
  },
  {
    id: 'exertion',
    words: /\b(chest|pain|pressure when|exert\w*|winded|breathless\w*|short(?:ness)? of breath|bike|ride|riding|cycling|vo2|fitness|exercise)\b/,
    answer: `No chest pain or pressure, but he gets winded sooner than he did. He used to ride four mornings a week and this year it has been one at most.

The likeliest explanation is deconditioning on top of poor sleep: his VO₂ max is 28 mL/kg/min, the 25th percentile for his age.

With a lifelong high LDL from his LDLR variant, new breathlessness on exertion still deserves a lower bar than usual. If it persists or worsens once his sleep is treated, an exercise test or a coronary CT angiogram is reasonable. Nothing on record shows yet whether the exposure has done harm to his arteries.

For now, rebuilding to three or four rides a week is the single best thing for his fitness, insulin resistance and blood pressure.`
  },
  {
    id: 'pressure',
    words: /\b(blood pressure|bp|hypertens\w*|142|132|mmhg)\b/,
    answer: `His blood pressure is high out of the office as well as in it:
- In the office: 142/90 mmHg, reported at joining from his last physical
- At home: an average of 132/88 mmHg
- No medicine

The home average is in the stage 1 range, so this is not white-coat hypertension.

The plan from the visit, a week of readings twice a day, will settle the number. Several things on his chart raise it and can be changed: probable sleep apnea, weekend alcohol, and insulin resistance with central weight.

If it is still at or above 130/80 at the eight-week visit, his genetic cholesterol risk argues for starting a medicine rather than waiting longer on lifestyle alone. The ten-year risk score of 3.8% would undersell that.`
  },
  {
    id: 'glucose',
    words: /\b(a1c|hba1c|glucose|sugar|insulin|homa|prediabet\w*|diabet\w*|metabolic|weight|waist|bmi|glp-?1|metformin)\b/,
    answer: `He has prediabetes driven by insulin resistance:
- HbA1c 6.0%
- Fasting glucose 110 mg/dL
- Fasting insulin 15.8 µIU/mL, HOMA-IR 4.3
- Waist 105 cm, BMI 29.4 kg/m²

Three things on his chart feed it:
- His food diary: sweetened coffee and no breakfast on workdays, a heavy lunch, more sweetened coffee near 3 PM, dinner after 8:30 PM and a snack near 10 PM
- Probable sleep apnea and short sleep
- Low fitness, with a VO₂ max at the 25th percentile

Berberine may be holding his numbers down a little, so the true picture could be slightly worse.

A statin nudges HbA1c up slightly, but his cholesterol risk far outweighs that.

Start with meal timing, the sweetened drinks, evening alcohol, treating his sleep and getting back on the bike. Recheck HbA1c in three months. If it is not falling, metformin or a GLP-1 medicine are the options to weigh.`
  },
  {
    id: 'habits',
    words: /\b(alcohol|drinks?|wine|beer|coffee|food|diet|meals?|eat\w*|breakfast|lunch|dinner|snack\w*|lifestyle|diary)\b/,
    answer: `His food diary for November 11 to 17 shows a clear pattern:
- Workdays: sweetened coffee and no breakfast, then a heavy lunch near 1 PM
- More sweetened coffee near 3 PM, just as his energy drops
- Dinner after 8:30 PM most workdays, then a snack near 10 PM
- 5 alcoholic drinks from Friday to Sunday

Each habit lands on something on his chart:
- The late meals and evening alcohol worsen sleep apnea and overnight glucose.
- The sweetened coffee feeds the afternoon crash he is trying to fix.
- The alcohol raises blood pressure.

He wants a plan run like a project, so three concrete changes may land better than general advice:
1. Unsweetened coffee
2. Dinner before 8 PM, with no late snack
3. Alcohol kept to two nights

None of this came up in the visit.`
  },
  {
    id: 'risk',
    words: /\b(risk score|calculator|ten-year|10-year|pooled cohort|prevent score|ascvd|calcium|cac|scan|borderline|lp\(a\)|lpa)\b/,
    answer: `His ten-year risk score is 3.8%. It does not count his LDLR variant, so it understates his risk.

- At the same LDL-C, a pathogenic FH variant carries several times the coronary risk, because of the years of exposure behind the number.
- His LDL-C of 137 mg/dL is also partly treated, by the red yeast rice. His untreated number is not on record.
- This is why his last physician called it borderline. The number alone looks that way.

Do not hold the statin for a calcium scan. The variant is the reason to treat, and a score of zero would not change that call at 47. A scan could still be useful later, to see whether harm has begun, but not as a gate.

His Lp(a) is 42 nmol/L, which is not a second inherited risk on top.`
  },
  {
    id: 'lipids',
    words: /\b(statins?|ldl\w*|apob|cholesterol|lipids?|ldlr|variant|gene\w*|fh|hypercholesterol\w*|rosuvastatin|atorvastatin|ezetimibe|targets?)\b/,
    answer: `He has heterozygous familial hypercholesterolemia: a pathogenic LDLR variant (c.1775G>A). The other 162 genes tested are negative.

His numbers:
- LDL-C 137 mg/dL, ApoB 112 mg/dL
- Triglycerides 155 mg/dL, HDL-C 42 mg/dL

The LDL-C is partly treated, by the red yeast rice he takes.

The plan:
- Start a high-intensity statin now, aiming to lower LDL-C by at least half. The targets set in the visit were LDL-C under 70 mg/dL and ApoB under 80 mg/dL.
- Stop the red yeast rice when the statin starts.
- Recheck lipids and ApoB in eight weeks. Nothing is on order yet to do that.
- If he is not at target on a statin alone, add ezetimibe.

Do not wait on the 3.8% risk score or a calcium scan. The variant is the reason to treat.`
  },
  {
    id: 'visit',
    words: /\b(summar\w*|transcript|this visit|the visit|discussed|decided|agreed|what did (?:we|i|he) (?:say|talk)|left out|not covered)\b/,
    answer: `From the visit, four things were agreed:

1. Start a statin, with lipids and ApoB rechecked in eight weeks. Targets set: LDL-C under 70 mg/dL and ApoB under 80 mg/dL.
2. A home sleep study. He is home most of next week.
3. Home blood pressure twice a day for a week, before the eight-week visit.
4. A letter he can share so his children and siblings are offered testing. He will ask his father about his cholesterol this weekend.

His main worry was the statin: a colleague's muscle aches, and a pill for life. "Measure, not guess" landed with him.

Not covered in the visit, and worth closing:
- His red yeast rice and berberine. He logs both, and the red yeast rice should stop when the statin starts.
- His food diary and the five drinks from Friday to Sunday, which bear on his sleep, blood pressure and glucose.
- A plan for the prediabetes (HbA1c 6.0%) beyond the sleep study.`
  },
  {
    id: 'follow-up',
    words: /\b(follow[- ]?up|eight weeks|8 weeks|recheck|repeat labs?|next steps?|what next|after the visit|monitor\w*)\b/,
    answer: `For the eight-week visit, have these ready:
- Lipid panel and ApoB on the statin. Targets: LDL-C under 70 mg/dL and ApoB under 80 mg/dL. If not at target, add ezetimibe.
- How he feels on the statin, especially any muscle aches, since that was his worry
- His week of home blood pressure readings. If still at or above 130/80, consider a medicine.
- The home sleep study result, and treatment if it confirms apnea
- Whether his children and siblings have been offered testing, and what he learned about his father's cholesterol

HbA1c is better rechecked at three months than at eight weeks. Confirm the red yeast rice was stopped when the statin started.`
  },
  {
    id: 'fatigue',
    words: /\b(fatigue\w*|tired\w*|exhaust\w*|energy|afternoons?|useless|slump|crash|symptoms?|explain)\b/,
    answer: `His fatigue, about six months of it, most likely comes from sleep apnea. Several things make it worse.

The main cause, probable sleep apnea:
- Snoring with apneas his wife has seen
- Overnight SpO₂ down to 89%, with 8.2 desaturations an hour
- Waking tired, useless by 2 PM

What adds to it:
- About 6.4 hours of sleep
- Sweetened coffee with no breakfast, a heavy lunch, then more sweetened coffee near 3 PM, on a background of insulin resistance (HOMA-IR 4.3)
- Late dinners and weekend alcohol
- Low fitness, with a VO₂ max at the 25th percentile

What it is not: his thyroid (TSH 2.1 mIU/L), testosterone (482 ng/dL), ferritin (165 ng/mL) and B12 (465 pg/mL) are all normal. Chasing those would not help.

The home sleep study is the test that answers this.`
  },
  {
    id: 'priorities',
    words: /\b(priorit\w*|most important|biggest|first|top issues?|bottom line|where (?:do|should) (?:i|we) start|overview|this case|this patient|order\w*|plan|manage\w*|treat\w*)\b/,
    answer: `In order:

1. Familial hypercholesterolemia, untreated. A pathogenic LDLR variant at 47, with LDL-C 137 mg/dL and ApoB 112 mg/dL, and that LDL-C is partly treated by red yeast rice.
   - Start a high-intensity statin now and stop the red yeast rice.
   - Recheck lipids and ApoB in eight weeks.
   - The 3.8% risk score does not count the variant.
2. Probable sleep apnea. Witnessed apneas, SpO₂ down to 89% and 8.2 desaturations an hour.
   - Order a home sleep study.
   - It likely explains his fatigue and is feeding his blood pressure and glucose.
3. Hypertension, untreated. Office 142/90 mmHg, home average 132/88 mmHg.
   - Confirm with a week of home readings, then treat.
4. Prediabetes with insulin resistance. HbA1c 6.0%, HOMA-IR 4.3, waist 105 cm.
5. His family. His children and siblings each have a one-in-two chance of carrying the variant. Offer them testing.`
  },
  {
    id: 'patterns',
    words: /\b(cross-cutting|patterns?|connect\w*|tie together|link\w*|common thread|underlying)\b/,
    answer: `Two patterns cut across his chart.

Insulin resistance and sleep, feeding each other
- Probable sleep apnea, short sleep, late meals, sweetened coffee and weekend alcohol all push the same way: higher blood pressure, worse insulin resistance (HbA1c 6.0%, HOMA-IR 4.3), and the afternoon fatigue he is hiding at work.
- One plan touches all of it: treat his sleep, move dinner earlier, cut the sweetened drinks and get him back on the bike.

A risk that looks smaller than it is
- His risk score is 3.8%. His last physical called his cholesterol borderline.
- His LDL-C of 137 mg/dL is partly treated by red yeast rice.
- All three hide a lifelong exposure from his LDLR variant.

A useful frame for him: the variant is the reason to treat his cholesterol, and his habits are the reason his blood pressure, glucose and energy are slipping.`
  },
  {
    id: 'overlooking',
    words: /\b(overlook\w*|blind spots?|miss\w*|forget\w*|forgotten|anything else|what else|caveats?|pitfalls?)\b/,
    answer: `What is easiest to miss in his chart:

- The red yeast rice. It is a low-dose statin, so his LDL-C of 137 mg/dL understates his untreated level. It should stop when the statin starts.
- The berberine. It may be lowering his glucose a little, and it can raise levels of drugs cleared by CYP3A4.
- The risk score. At 3.8% it reassures, but it does not count his LDLR variant. Do not hold treatment for it, or for a calcium scan.
- His family. His children and siblings each have a one-in-two chance of carrying the variant. Children who carry it are usually treated from about age 8 to 10.
- His breathlessness on exertion. Probably deconditioning, but with lifelong high LDL it deserves follow-up if it persists.
- Weekend alcohol. Five drinks from Friday to Sunday, which bears on his sleep, blood pressure and glucose.

And one to avoid: chasing his fatigue through the thyroid, testosterone, iron or B12. All are normal. His sleep is the better lead.`
  }
];

const STARTERS = new Map([
  ['what are the highest-priority clinical issues in this case?', 'priorities'],
  ['what cross-cutting patterns deserve attention?', 'patterns'],
  ["what might explain this patient's reported symptoms?", 'fatigue'],
  ['what am i most likely to be overlooking?', 'overlooking']
]);

const ELSE = `I can talk through Ethan Park's chart and his visit in this demo. Try asking about:
- His LDLR variant and the statin
- His supplements
- His sleep and fatigue
- His blood pressure
- His blood sugar
- Testing his children
- What to look at in eight weeks

Or pick a line in the transcript and ask about it.`;

const QUOTE_ELSE = `That line does not carry much on its own. Tell me what you want to know about it, or ask about:
- His LDLR variant and the statin
- His sleep
- His blood pressure
- His blood sugar
- Testing his children`;

const OTHER_PATIENT = "In this demo I can talk through Ethan Park's chart. Open his chart from your patients, and ask me about him there.";

const QUOTE = /^(.+?) at (\d+:\d{2}): "([^]*)"$/;

// What she says to a message: from the starters, a quoted line of the transcript and what she
// asked of it, or the words of her question.
export function preparedAnswer(text, { patient = ETHAN } = {}) {
  if (patient !== ETHAN) return OTHER_PATIENT;
  const said = String(text ?? '').trim();
  const starter = STARTERS.get(said.toLowerCase().replace(/[’]/g, "'"));
  if (starter) return TOPICS.find((topic) => topic.id === starter).answer;
  const [first, ...rest] = said.split('\n');
  const quoted = QUOTE.exec(first.trim());
  const asked = (quoted ? rest.join('\n') : said).toLowerCase().replace(/[’]/g, "'");
  // The topic whose words come up most; on a tie, the one listed first.
  const fits = (words) => {
    let best = null;
    let most = 0;
    for (const topic of TOPICS) {
      const count = words.match(new RegExp(topic.words.source, 'g'))?.length ?? 0;
      if (count > most) [best, most] = [topic, count];
    }
    return best;
  };
  const topic = fits(asked) ?? (quoted ? fits(quoted[3].toLowerCase().replace(/[’]/g, "'")) : null);
  return topic?.answer ?? (quoted ? QUOTE_ELSE : ELSE);
}

// Who the chart is: the patient's id, among the identifiers the page sends with each message.
function patientOf(identifiers) {
  const named = (Array.isArray(identifiers) ? identifiers : []).map((value) => String(value).trim().toLowerCase());
  return named.includes(ETHAN) || named.includes('ethan park') ? ETHAN : named[0] ?? null;
}

// The answer in the pieces a live one arrives in: a few words at a time.
function pieces(text) {
  return String(text).match(/\S+\s*|\s+/g)?.reduce((out, word, index) => {
    if (index % 3 === 0) out.push(word);
    else out[out.length - 1] += word;
    return out;
  }, []) ?? [];
}

export function createPreparedKara({ readMs = 900, pieceMs = 28, wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms)) } = {}) {
  const stopped = new Set();
  let turns = 0;

  async function ask({ session, identifiers = [], text, onFrame = () => {} } = {}) {
    turns += 1;
    const turn = `prepared-${turns}`;
    stopped.delete(session);
    onFrame({ type: 'turn', turn, seq: 1 });
    await wait(readMs);
    const answer = preparedAnswer(text, { patient: patientOf(identifiers) });
    let written = '';
    let seq = 1;
    for (const piece of pieces(answer)) {
      if (stopped.has(session)) {
        stopped.delete(session);
        const done = { type: 'done', status: 'interrupted', text: written.trim(), sources: [], seq: seq + 1 };
        onFrame(done);
        return done;
      }
      written += piece;
      seq += 1;
      onFrame({ type: 'reply', text: piece, seq });
      if (pieceMs) await wait(pieceMs);
    }
    const done = { type: 'done', status: 'complete', text: written.trim(), sources: [], seq: seq + 1 };
    onFrame(done);
    return done;
  }

  // A turn cut off by a reload is not picked up again: it ends, and she can be asked anew.
  async function follow({ onFrame = () => {} } = {}) {
    const done = { type: 'done', status: 'complete', text: '', sources: [] };
    onFrame(done);
    return done;
  }

  async function stop(session) {
    stopped.add(session);
  }

  return { ask, follow, stop };
}

// On the dashboard (Dec 8): the line under Kara's brief, asked about the day. Her answer is
// built from the same record the service would be given (karaDashboard.js), so the times, names
// and studies are the ones on the page: the visits today, what is waiting, the panel and the
// new research. A question about one patient says what the dashboard holds for them, and that
// their chart has the rest.

const lower = (value) => String(value ?? '').toLowerCase().replace(/[’]/g, "'");

function clock(time) {
  const match = /^(\d{1,2}):(\d{2})/.exec(String(time ?? ''));
  if (!match) return String(time ?? '');
  const hour = Number(match[1]);
  return `${hour % 12 || 12}:${match[2]} ${hour < 12 ? 'AM' : 'PM'}`;
}

function shortDate(iso) {
  const date = new Date(`${iso}T12:00:00Z`);
  return Number.isNaN(date.getTime()) ? String(iso ?? '') : new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(date);
}

function daysSince(iso, today) {
  const ms = Date.parse(`${today}T12:00:00Z`) - Date.parse(`${iso}T12:00:00Z`);
  return Number.isFinite(ms) ? Math.max(0, Math.round(ms / 86400000)) : null;
}

const visitLine = (visit) => `${clock(visit.time)}: ${visit.patient}, ${lower(visit.type)}${visit.held ? ` by ${visit.held}` : ''}${visit.minutes ? `, ${visit.minutes} min` : ''}`;

function waitingLine(item, today) {
  const days = daysSince(item.received, today);
  return `${item.patient}: ${item.item}, since ${shortDate(item.received)}${days ? ` (${days} ${days === 1 ? 'day' : 'days'})` : ''}`;
}

const STANDING = {
  physician_review_pending: 'ready for your review',
  physician_hold: 'on hold',
  awaiting_results: 'waiting on results'
};
const RELEASE = { genetics_counseling_hold: 'until genetic counseling' };

const RESEARCH_WORDS = [
  [/apnea|apnoea|glp|orforglipron|sleep/, /sleep apnea|glp-1/i],
  [/smartwatch|watch|ecg|ekg|ejection|pumping|heart failure/, /smartwatch/i],
  [/lp\(a\)|lpa|lipoprotein|pelacarsen|horizon/, /lipoprotein\(a\)/i],
  [/rapamycin|apoe|alzheimer|brain|dementia/, /rapamycin/i]
];

export function preparedDashboardAnswer(question, record) {
  const asked = lower(question);
  const today = record?.today;
  const visits = (record?.visits ?? []).filter((visit) => visit.date === today && visit.status !== 'cancelled')
    .sort((a, b) => String(a.time).localeCompare(String(b.time)));
  const waiting = [...(record?.waiting_on_physician ?? [])].sort((a, b) => String(a.received).localeCompare(String(b.received)));
  const research = record?.new_research ?? [];
  const names = [...new Set([...(record?.panel ?? []).map((item) => item.patient), ...visits.map((visit) => visit.patient), ...waiting.map((item) => item.patient)])].filter(Boolean);

  // One study, named by what it is about.
  for (const [words, headline] of RESEARCH_WORDS) {
    if (!words.test(asked)) continue;
    const study = research.find((item) => headline.test(item.headline));
    if (study) return `${study.headline}\n\n${study.summary ?? ''}\n\n${study.source}, ${shortDate(study.published)}. The link on the page has the full study.`.replace(/\n\n\n\n/g, '\n\n');
  }
  if (/\b(research|stud(?:y|ies)|trials?|papers?|evidence|new findings?|literature)\b/.test(asked) && research.length) {
    return `${research.length === 1 ? 'One new piece' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six'][research.length] ?? research.length} new pieces`} of research today:\n${research.map((item) => `- ${item.headline} (${item.source}, ${shortDate(item.published)})`).join('\n')}\n\nAsk me about any of them, or open its link on the page.`;
  }

  // One patient: what the dashboard holds for them.
  const named = names.find((name) => asked.includes(lower(name)) || asked.includes(lower(name).split(' ')[0]));
  if (named) {
    const theirVisits = visits.filter((visit) => visit.patient === named);
    const theirWaiting = waiting.filter((item) => item.patient === named);
    const panel = (record?.panel ?? []).find((item) => item.patient === named);
    const parts = [];
    if (theirVisits.length) parts.push(`Today: ${theirVisits.map((visit) => `${lower(visit.type)}${visit.held ? ` by ${visit.held}` : ''} at ${clock(visit.time)}${visit.minutes ? `, ${visit.minutes} min` : ''}`).join('; ')}.`);
    if (theirWaiting.length) parts.push(`Waiting on you:\n${theirWaiting.map((item) => `- ${waitingLine(item, today).replace(`${named}: `, '')}`).join('\n')}`);
    if (panel && STANDING[panel.review]) parts.push(`On your panel: ${STANDING[panel.review]}${RELEASE[panel.release] ? ` ${RELEASE[panel.release]}` : ''}.`);
    if (!parts.length) parts.push(`The dashboard shows nothing today for ${named}.`);
    parts.push(`For the clinical picture, open ${named}'s chart and ask me there.`);
    return parts.join('\n\n');
  }

  // What is waiting on her.
  if (/\b(waiting|inbox|results?|messages?|behind|overdue|outstanding|longest)\b/.test(asked)) {
    if (!waiting.length) return 'Nothing is waiting on you.';
    const oldest = waiting[0];
    return `${waiting.length} items are waiting on you, oldest first:\n${waiting.map((item) => `- ${waitingLine(item, today)}`).join('\n')}\n\n${oldest.patient} has waited longest.`;
  }

  // Her panel.
  if (/\b(panel|patients|caseload)\b/.test(asked) && !/\b(today|visits?|see)\b/.test(asked)) {
    return `Your panel:\n${(record?.panel ?? []).map((item) => `- ${item.patient}: ${STANDING[item.review] ?? 'on the panel'}${RELEASE[item.release] ? ` ${RELEASE[item.release]}` : ''}`).join('\n')}`;
  }

  // The day: what is on the calendar, and where to start.
  if (/\b(today|day|schedule|calendar|visits?|appointments?|first|next|see|start|prioriti\w*|focus|busy|plan)\b/.test(asked)) {
    if (!visits.length) return 'You have no visits left today.';
    const first = visits[0];
    const firstWaiting = waiting.filter((item) => item.patient === first.patient);
    return `${visits.length} ${visits.length === 1 ? 'visit' : 'visits'} today:\n${visits.map((visit) => `- ${visitLine(visit)}`).join('\n')}\n\nFirst up is ${first.patient} at ${clock(first.time)}.${firstWaiting.length ? ` ${firstWaiting.length === 1 ? 'One result is' : `${firstWaiting.length} results are`} waiting for that visit: ${firstWaiting.map((item) => item.item).join('; ')}.` : ''}`;
  }

  return 'On this page I can tell you about today’s visits, what is waiting on you, your panel and the new research. For one patient, open their chart and ask me there.';
}
