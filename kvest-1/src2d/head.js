// «Квест» · серия 1 (стиль «Одной фразы»: человечек из person.js). Пятеро одноклассников на квесте «Последний пациент» в день рождения Дани.
// Голос из колонки: «Выйдет только один». Макс пропадает. Алина просит не бросать её, а Даня почему-то улыбается (в рюкзаке у него белая маска). Колонка: «Выбери, кто пропадёт следующим: Алина или Тимур».
// Все люди и квест выдуманные. Без крови: люди просто пропадают в темноте.
import { person, head, LOOKS } from './src2d/person.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length]
const BEATS = [['v1', 'hook', 3.0], ['v2', 'party', 4.6], ['v3', 'cast', 4.6], ['v4', 'speaker', 1.5], ['v5', 'voice', 2.4], ['v6', 'laugh', 2.0], ['v7', 'zero', 1.8], ['v8', 'check', 2.7], ['v9', 'gone', 2.8], ['v12', 'sleeve', 2.2], ['v13', 'smile', 2.9], ['v14', 'behind', 2.8], ['v15', 'rule', 7.8], ['v10', 'choice', 6.5]];
const RED = { v1: ['не', 'все.'], v2: ['захлопнулась.'], v3: ['алина.', 'тимур.', 'макс,', 'арман.'], v7: ['обнулился.'], v9: ['погас.', 'не', 'было.'], v13: ['улыбался.'], v14: ['ожила:'], v15: ['алина', 'тимур.', 'сам.'] };
const NOCAP = new Set(['v5']);
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'n']));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD, dly = 0] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(dly + d + .2, minD || 0); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .08 + dly, text: TEXT[id], who: SPK[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
