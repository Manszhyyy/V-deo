// «Путь наверх 2: Война» · Серия 1 — season 2 opener of the flat 2D sports-drama short about a fictional fighter (no real people, no real organisations).
// Three years after the season-1 finale. You come home: dark, silent; your son's small gloves on the floor. Nobody answers. Blue lights; two covered stretchers
// (one small) — nothing is shown. On the hall mirror in red: «Чемпионы не уходят. Их уносят» — the message from three years ago. The detective: no evidence.
// You know who: Палач. In his gym he smiles: «Соболезную, чемпион…». Your plated hand aches. He leans in: a cage fight without rules, win and he tells the truth.
// «That night the champion died». At dawn an unknown caller: «I saw who came into your house. Come alone». Choice А: the fight / Б: the witness.
//@@CFG
const EP = { title: 'ПУТЬ НАВЕРХ 2 · СЕРИЯ 1', next: 'Серия 2 — по вашему выбору' };
const BEATS = [['v1', 'door', 4.0], ['v2', 'gloves', 4.6], ['v3', 'call', 3.3], ['v4', 'lights', 4.8], ['v5', 'small', 3.6], ['v6', 'mirror', 5.0], ['v7', 'past', 5.4], ['v8', 'detective', 3.8],
  ['v9', 'palach', 4.4], ['v11', 'gym', 3.3], ['v12', 'taunt', 3.7], ['v13', 'fist', 3.3], ['v14', 'face', 6.3], ['v15', 'war', 5.1], ['v16', 'phone', 5.0], ['v10', 'choice']];
const CH = [['А', 'Бой без правил с Палачом', '#ff4a4a'], ['Б', 'Ехать к свидетелю одному', '#4ad0ff']];
const RED = { v1: ['слишком', 'тихо.'], v2: ['перчатки', 'сына.'], v3: ['не', 'отвечает.'], v4: ['синие', 'огни.'], v5: ['маленькие.'], v6: ['уносят».'], v7: ['Три', 'года'], v8: ['Улик', 'нет».'],
  v9: ['Палач.'], v11: ['улыбается.'], v12: ['тихо».'], v13: ['болью.'], v14: ['Без', 'правил.'], v15: ['чемпион', 'умер.'], v16: ['один».'] };
//@@SCENES
