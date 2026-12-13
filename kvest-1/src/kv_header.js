// «Квест» · Серия 1 — five classmates at an escape room for Даня's birthday. «Выйдет только один» from the speaker, the timer drops to zero, the door is locked;
// Ерлан goes to check the corridor and is gone. They split up. Арман finds a walkie-talkie: «Арман… не верь Дане». Даня steps out, smiling: «Пойдём, я нашёл выход».
// Fictional people and a fictional escape room only. No blood: people just vanish in the dark.
//@@CFG
const EP = { title: 'КВЕСТ · СЕРИЯ 1', next: 'Серия 2 — по вашему выбору', ask: 'ЧТО МНЕ ДЕЛАТЬ?' };
const BEATS = [['v1', 'hook', 3.4], ['v2', 'party', 4.2], ['v3', 'cast', 5.0], ['v4', 'host', 5.4], ['v5', 'flick', 2.0], ['v6', 'voice', 2.0], ['v7', 'laugh', 2.0], ['v8', 'zero', 4.8], ['v9', 'check', 3.6], ['v11', 'gone', 2.6], ['v12', 'split', 3.6], ['v13', 'radio', 3.6], ['v14', 'static', 2.2], ['v15', 'danya', 5.0], ['v16', 'doubt', 2.4], ['v10', 'choice']];
const CH = [['А', 'Пойти с Даней', '#ff4a4a'], ['Б', 'Убежать', '#4ad0ff']];
const RED = { v1: ['не', 'все.'], v3: ['темноты.', 'ничего.'], v4: ['шестьдесят', 'минут.'], v8: ['обнулился.', 'заперта.'], v11: ['не', 'было.'], v12: ['сам', 'за', 'себя.'], v13: ['рацию.'], v16: ['врёт?'] };
//@@SCENES
