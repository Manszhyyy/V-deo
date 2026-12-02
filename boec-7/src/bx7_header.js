// «Путь наверх» · Серия 7 — a flat 2D sports-drama short about a fictional fighter (no real people; organisations named only, no logos).
// The viewers chose А: the title fight with Палач. Eight weeks of camp with the old coach; at the weigh-in Палач whispers he will hit the plates;
// round 1 he hits only the right hand, round 2 a hook — down; the count, the coach's voice «Двумя, сынок!», up at seven; round 3 jab, cross, hook, uppercut — knockout, the new champion.
// Палач demands a rematch; the doctor warns one more hit on that hand and the plates won't hold. Choice: retire as the champion or one more time.
//@@CFG
const EP = { title: 'ПУТЬ НАВЕРХ · СЕРИЯ 7', next: 'Серия 8 — по вашему выбору' };
const BEATS = [['v1', 'recap'], ['v2', 'camp', 5.4], ['v3', 'weighin', 4.6], ['v18', 'faceoff', 2.2], ['v4', 'whisper'], ['v5', 'walkout', 5.4], ['v17', 'enter', 4.8], ['v6', 'r1', 5.0], ['v7', 'down', 5.0], ['v8', 'count', 4.9], ['v19', 'wait', 3.4], ['v9', 'getup', 2.6], ['v11', 'r3', 5.2], ['v12', 'ko', 5.0], ['v13', 'champ', 4.2], ['v14', 'belt'], ['v15', 'rematch'], ['v16', 'offer'], ['v10', 'choice']];
const CH = [['А', 'Завершить карьеру чемпионом', '#ff4a4a'], ['Б', 'Ещё раз — реванш', '#4ad0ff']];
const RED = { v1: ['палачом.'], v2: ['восемь', 'недель'], v4: ['пластины.'], v5: ['двадцать', 'тысяч'], v17: ['пояс', 'рефери.'], v6: ['правой', 'руке.'], v7: ['на', 'полу.'], v9: ['встаёшь.'], v11: ['рука', 'держит.'], v12: ['падает'], v13: ['нокаут!', 'чемпион'], v14: ['пояс.'], v15: ['реванш!»'], v16: ['пластины', 'не', 'выдержат.'] };
//@@SCENES
