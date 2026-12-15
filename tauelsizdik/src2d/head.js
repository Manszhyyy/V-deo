// «Тәуелсіздік» — a short film for Independence Day (16 December). Arman speaks only Russian; his grandmother asks him in Kazakh
// what tomorrow's holiday is, and he can't answer. At night he reads the history: 1465, 1723, 1917, December 1986, 16.12.1991.
// In the morning he greets her in Kazakh, she hugs him. Ends with a question to the viewers. Narrator: Gemini TTS Charon —
// in Russian before the history, in Kazakh from the history on (Russian translation under the captions). Friends: Achird, Fenrir; Arman: Puck; grandma: Gacrux.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['f1', 'yard', 1.9], ['a0', 'yard_b', 1.9], ['f2', 'yard_c', 1.3], ['v1', 'yard_d', 3.4], ['h1', 'home', 2.2], ['g1', 'ask', 2.7], ['v2', 'shame', 2.5], ['v3', 'night', 2.8],
  ['v4', 'h1465', 6.4], ['v5', 'h1723', 7.0], ['v6', 'h1917', 5.8], ['v7', 'h1986', 4.0], ['v8', 'h1991', 5.6], ['v9', 'morning', 2.0], ['a1', 'say', 2.8], ['v10', 'hug', 3.2], ['v11', 'end', 4.6]];
const RED = { v1: ['по-русски.'], v2: ['стыдно.'], v3: ['историю'], v4: ['хандығы'], v5: ['батырлары'], v6: ['алаш', 'орданы'], v7: ['алаңға'], v8: ['тәуелсіз'], v10: ['бауырына'], v11: ['историю?', 'род.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), TR = Object.fromEntries(LINES.filter(l => l.tr).map(l => [l.id, l.tr])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'n']));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(d + .25, minD || 0); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .08, text: TEXT[id], who: SPK[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
