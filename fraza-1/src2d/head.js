// «Одна фраза» №1 — a morning short (vertical 1080×1920, ~30 s): the guy talks to Claude Code, drawn as a talking terminal window with a pixel face.
// One phrase per episode. This one: "first write a test that catches the bug, then fix it". No call-to-action at the end: it ends on a joke.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 2.3], ['v2', 'cc', 2], ['v3', 'ask', 1.0], ['v4', 'phrase', 4.6], ['v5', 'red', 2], ['v6', 'green', 2], ['v7', 'doubt', 1.6], ['v8', 'back', 2], ['v9', 'where', 1.4], ['v10', 'wait', 2.4]];
const RED = { v1: ['третий', 'раз!'], v2: ['вслепую.', 'фразу.'], v4: ['тест,', 'баг.', 'исправь».'], v5: ['красный', 'пойман.'], v6: ['зелёный.'], v7: ['не', 'вернётся?'], v8: ['раньше,'], v9: ['два', 'дня'], v10: ['спросишь.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'b']));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(d + .25, minD || 0); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .08, text: TEXT[id], who: SPK[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
