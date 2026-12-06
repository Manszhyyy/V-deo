// «Лёгкие деньги» · Серия 2 (viewers chose А) — Арман blocks the «Куратор», snaps the SIM card and throws it away. Two quiet days… then the Куратор finds the new number,
// knows his school and his mum, demands a made-up «debt» — and calls his mum. Cautionary story; no how-to details; fictional people only; no real brands.
// Picture: flat illustrated 2D (natural proportions, big expressive eyes, clean outline), a moving camera with parallax; phone screens float over the scene as cards.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const EP = { title: 'ЛЁГКИЕ ДЕНЬГИ · СЕРИЯ 2', next: 'Серия 3 — по вашему выбору' };
const BEATS = [['v1', 'block', 5.0], ['v2', 'sim', 4.4], ['v3', 'newnum', 3.3], ['v4', 'calm', 3.6], ['v5', 'school', 4.3], ['v6', 'msg', 5.4], ['v7', 'smart', 3.9], ['v8', 'knows', 4.5],
  ['v9', 'debt', 4.2], ['v11', 'none', 3.6], ['v12', 'call', 4.8], ['v13', 'look', 4.1], ['v14', 'who', 3.0], ['v15', 'hide', 4.2], ['v10', 'choice']];
const CH = [['А', 'Рассказать маме и пойти в полицию', '#ff4a4a'], ['Б', 'Соврать маме и найти деньги самому', '#4ad0ff']];
const RED = { v1: ['заблокировал', 'куратора.'], v2: ['сломал', 'выкинул'], v3: ['новая', 'жизнь.'], v4: ['исчезла.', 'тихо.'], v5: ['смеялся'], v6: ['чёрный', 'кот.'], v8: ['школу.', 'маму.'],
  v11: ['двух.'], v12: ['незнакомый', 'номер.'], v13: ['посмотрела'], v15: ['мало.', 'спрячешься.'] };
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
