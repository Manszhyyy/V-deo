// «Путь наверх» · Серия 7 — a flat 2D sports-drama short about a fictional fighter (no real people; organisations named only, no logos).
// The viewers chose А: the title fight with Палач. Eight weeks of camp with the old coach; at the weigh-in Палач whispers he will hit the plates;
// round 1 he hits only the right hand, round 2 a hook — down; the count, the coach's voice «Двумя, сынок!», up at seven; round 3 jab, cross, hook, uppercut — knockout, the new champion.
// Палач demands a rematch; the UFC boss offers a second belt in the next weight class.
//@@CFG
const EP = { title: 'ПУТЬ НАВЕРХ · СЕРИЯ 7', next: 'Серия 8 — по вашему выбору' };
const BEATS = [['v1', 'recap'], ['v2', 'camp', 5.4], ['v3', 'weighin'], ['v4', 'whisper'], ['v5', 'walkout'], ['v6', 'r1', 5.0], ['v7', 'down', 5.0], ['v8', 'count', 7.4], ['v9', 'getup'], ['v11', 'r3', 5.2], ['v12', 'ko', 5.0], ['v13', 'champ', 4.2], ['v14', 'belt'], ['v15', 'rematch'], ['v16', 'offer'], ['v10', 'choice']];
const CH = [['А', 'Реванш с Палачом', '#ff4a4a'], ['Б', 'Подняться в весе за второй пояс', '#4ad0ff']];
const RED = { v1: ['палачом.'], v2: ['восемь', 'недель'], v4: ['пластины.'], v5: ['двадцать', 'тысяч'], v6: ['правой', 'руке.'], v7: ['на', 'полу.'], v9: ['семь.'], v11: ['рука', 'держит.'], v12: ['падает'], v13: ['нокаут!', 'чемпион'], v14: ['пояс.'], v15: ['реванш!»'], v16: ['второй', 'пояс.'] };
//@@SCENES
