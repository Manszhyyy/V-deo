// «Путь наверх» · Серия 6 — a flat 2D sports-drama short about a fictional fighter (no real people; organisations named only, no logos).
// The viewers chose А: surgery. Two plates in the hand, six months out; Палач takes the title shot and knocks the champion out, then mocks the hero;
// the comments, the weak hand, the first coach from the basement comes back, rehab, the right hand holds — and a choice: the title fight with Палач or a million from another league.
//@@CFG
const EP = { title: 'ПУТЬ НАВЕРХ · СЕРИЯ 6', next: 'Серия 7 — по вашему выбору' };
const BEATS = [['v1', 'recap'], ['v2', 'surgery', 5.8], ['v3', 'doctor'], ['v4', 'tvroom'], ['v5', 'tvko', 6.2], ['v15', 'champ', 3.4], ['v16', 'taunt'], ['v6', 'comments', 5.0], ['v7', 'cast', 4.4], ['v8', 'weak'], ['v9', 'door'], ['v11', 'gloves'], ['v12', 'rehab', 6.6], ['v13', 'strong', 5.2], ['v14', 'call'], ['v17', 'league'], ['v10', 'choice']];
const CH = [['А', 'Бой за пояс с Палачом', '#ff4a4a'], ['Б', 'Миллион, но уйти из UFC', '#4ad0ff']];
const RED = { v1: ['операция.'], v2: ['пластины.'], v3: ['потерять', 'руку».'], v4: ['больничной', 'палате.'], v5: ['палач.', 'нокаут.'], v15: ['камеру.'], v6: ['испугался».'], v7: ['не', 'знаешь,'], v8: ['мячик.'], v9: ['тренер'], v11: ['двумя».'], v12: ['тысяча'], v13: ['держит.'], v14: ['палач'], v17: ['миллион.', 'не', 'вернёшься.'] };
//@@SCENES
