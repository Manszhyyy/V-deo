// «Тәуелсіздік» — a short film for Independence Day (16 December). Arman speaks only Russian; his grandmother asks him in Kazakh
// what tomorrow's holiday is, and he can't answer. At night he reads the history: 1465, 1723, 1917, December 1986, 16.12.1991.
// In the morning he greets her in Kazakh, she hugs him. Ends with a question to the viewers. Narrator: Gemini TTS Charon.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'yard', 3.6], ['g1', 'ask', 2.7], ['v2', 'shame', 2.5], ['v3', 'night', 2.8], ['v4', 'h1465', 5.0], ['v5', 'h1723', 5.0], ['v6', 'h1917', 4.8],
  ['v7', 'h1986', 3.2], ['v8', 'h1991', 4.8], ['v9', 'morning', 1.8], ['a1', 'say', 2.8], ['v10', 'hug', 3.0], ['v11', 'end', 4.6]];
const RED = { v1: ['по-русски.'], v2: ['стыдно.'], v3: ['историю'], v4: ['казахское', 'ханство.'], v5: ['батыры', 'плечом'], v6: ['алаш-орду'], v7: ['площадь.'],
  v8: ['независимым.'], a1: ['тәуелсіздік'], v10: ['обняла.'], v11: ['историю?', 'род.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'n']));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(d + .25, minD || 0); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .08, text: TEXT[id], who: SPK[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
