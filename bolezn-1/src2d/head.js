// «Какая болезнь сегодня?» №1 — прозопагнозия: a day of a boy who cannot recognise faces, hour by hour; the faces around him are blank
// or fall apart like a puzzle. The format of the author's reference (a roulette, a day on a clock, effects, treatment, «what's next?»), our own 2D.
// Voice: Gemini TTS Puck. Facts: developmental prosopagnosia ≈2 % of people; no cure — people learn to recognise by voice, gait, hair, clothes.
import { person, head, LOOKS } from './src2d/person.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const BEATS = [['v1', 'roulette', 6.6], ['v2', 'mirror', 0], ['v3', 'mirror2', 0], ['v4', 'kitchen', 0], ['v5', 'class', 0], ['v6', 'class2', 0], ['v7', 'street', 0],
  ['v8', 'fact', 0], ['v9', 'brain', 0], ['v10', 'treat', 0], ['v11', 'night', 0], ['v12', 'next', 3.4]];
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(d + .35, minD); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .15, text: TEXT[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
