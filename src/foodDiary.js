// Describe what the dated entries say. A preference or a cause cannot be inferred from a meal.
export const sweetenedCoffee = text => /\bcoffee\b[^.!?;]*\b(?:[1-9]\d* sugars?|with sugar)\b/i.test(text ?? '') && !/\b(?:no|without|zero) sugar|sugar.free|unsweetened/i.test(text);

function diaryEntries(diary) {
  return (diary?.days ?? []).flatMap(d => (d.entries ?? []).filter(e => e?.text).map(e => ({ ...e, weekday: new Date(`${d.date}T12:00:00Z`).getUTCDay() })));
}

function weekendDrinks(entries) {
  return entries.filter(e => [5, 6, 0].includes(e.weekday)).flatMap(e => [...e.text.matchAll(/\b(\d+) (?:beers?\b|glasses? of (?:red |white )?wine\b)/gi)]).reduce((n, m) => n + Number(m[1]), 0);
}

export function diaryPatterns(diary) {
  const entries = diaryEntries(diary);
  const patterns = [];
  const weekday = entries.filter(e => e.weekday > 0 && e.weekday < 6);
  if (weekday.some(e => e.meal === 'Breakfast' && sweetenedCoffee(e.text) && /nothing to eat/i.test(e.text))) patterns.push('some weekday breakfasts: sweetened coffee without food');
  const lunch = weekday.find(e => e.meal === 'Lunch' && /fries|pizza/i.test(e.text));
  if (lunch) patterns.push(`lunch example: ${lunch.text.replace(/\.$/, '')}`);
  if (entries.some(e => /^1[45]:/.test(e.time) && sweetenedCoffee(e.text))) patterns.push('sweetened coffee near 3 PM');
  if (entries.some(e => e.meal === 'Dinner' && e.time > '20:30')) patterns.push('dinners after 8:30 PM');
  if (entries.some(e => e.meal === 'Snack' && /^22:/.test(e.time))) patterns.push('snacks near 10 PM');
  const drinks = weekendDrinks(entries);
  if (drinks) patterns.push(`${drinks} alcoholic drinks Friday to Sunday`);
  return patterns.length ? patterns.join('; ') : entries.map(e => e.text).join(' ');
}

// Counsel on documented habits, not a presumed pattern from a diagnosis or an empty day.
export function counselingPatterns(diary) {
  const entries = diaryEntries(diary), drinks = weekendDrinks(entries);
  const patterns = [
    entries.some(e=>e.meal==='Breakfast' && /nothing to eat|skipped breakfast/i.test(e.text)) && 'skipped breakfasts',
    entries.some(e=>e.meal==='Dinner' && e.time>'20:30') && 'dinners after 8:30 PM',
    entries.some(e=>e.meal==='Snack' && /^22:/.test(e.time)) && '10 PM snacks',
    entries.some(e=>sweetenedCoffee(e.text)) && 'sweetened coffee',
    drinks && `${drinks} weekend alcoholic ${drinks===1 ? 'drink' : 'drinks'}`
  ].filter(Boolean);
  return new Intl.ListFormat('en-US', {style:'long',type:'conjunction'}).format(patterns);
}
