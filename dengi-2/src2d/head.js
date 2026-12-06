// «Лёгкие деньги» · Серия 2 (viewers chose А) — Арман blocks the «Куратор» and snaps the SIM, but the car is back at his door: «work, or mum learns everything».
// Back on the «shift», three local guys beat him up and take the backpack; now he «owes» and works for free. Cautionary story; no how-to details; fictional people only.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const EP = { title: 'ЛЁГКИЕ ДЕНЬГИ · СЕРИЯ 2', next: 'Серия 3 — по вашему выбору' };
const BEATS = [['v1', 'block', 5.0], ['v2', 'quiet', 4.2], ['v3', 'car', 3.4], ['v4', 'window', 4.6], ['v5', 'threat', 4.4], ['v6', 'mum', 3.6], ['v7', 'work', 4.7], ['v8', 'three', 3.0],
  ['v9', 'beat', 3.6], ['v11', 'district', 3.5], ['v12', 'took', 2.8], ['v13', 'call', 5.8], ['v14', 'free', 4.4], ['v15', 'now', 3.7], ['v10', 'choice']];
const CH = [['А', 'Найти тех, кто избил', '#ff4a4a'], ['Б', 'Молча отрабатывать долг', '#4ad0ff']];
const RED = { v1: ['заблокировал', 'сломал'], v2: ['кончилось.'], v3: ['машина.'], v4: ['куратор.'], v5: ['живёшь».'], v6: ['мама'], v7: ['десять', 'адресов'], v8: ['трое.'], v9: ['сбили'],
  v11: ['наш', 'район.'], v12: ['всё.', 'рюкзак.'], v13: ['двести', 'тысяч».'], v14: ['бесплатно.'], v15: ['даром.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
const BT = {}, VO = []; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = id ? (DURS[id] ?? 3) : 0, t0 = tc, t1 = t0 + Math.max(id ? d + .35 : 0, minD || 0); BT[shot] = { t0, t1 }; if (id) VO.push({ id, t: t0 + .1, text: TEXT[id] }); tc = t1; } }
const T = { choice: BT.choice.t0 };
const V10D = 2.6;   // the last line is only «Что мне делать?»; the two options are read from the cards
const DUR = +(BT.choice.t0 + V10D + 3.4).toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
