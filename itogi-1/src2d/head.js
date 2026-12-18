// «Итоги года» №1 — «Итоги 2026: школьник»: a year-in-review recap of a 14-year-old (Тимур) as bright cards with big numbers,
// the hero acting each card in the 2D story look. Voice: Gemini TTS Puck; an own lo-fi beat; ends with the A/B choice of the next episode.
import { person, head, LOOKS } from './src2d/person.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const BEATS = [['v1', 'hook', 3.0], ['v2', 'phone', 0], ['v3', 'word', 0], ['v4', 'shaurma', 0], ['v5', 'mom', 0], ['v6', 'hw', 0], ['v7', 'money', 0], ['v8', 'meet', 0], ['v9', 'motto', 0], ['v10', 'ab', 7.5]];
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(d + .55, minD); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .3, text: TEXT[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
