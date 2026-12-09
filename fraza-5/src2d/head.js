// «Одна фраза» №5 — «how my messages to Claude change»: day 1 a polite essay, day 30 a short ask, day 60 three words, day 100 /cafe (a skill),
// day 365 he just stares and Claude already does it; the end: Claude asks «ещё один?», the guy says «ага» in his sleep.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'd1', 5.0], ['v2', 'd30', 3.2], ['v3', 'd60', 2.0], ['v4', 'd100', 1.2], ['v5', 'd100b', 3.3], ['v6', 'd365', 3.0, 1.5], ['v7', 'sleep', 1.5], ['v8', 'sleep2', 3.8, .2]];
const RED = { v5: ['скилл:', 'внутри.'], v6: ['делаю.'], v7: ['ещё', 'один?'], v8: ['ага…'] };
const NOCAP = new Set(['v1', 'v2', 'v3', 'v4']);   // the guy's typed messages are already on screen in the bubble
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'b']));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD, dly = 0] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(dly + d + .25, minD || 0); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .08 + dly, text: TEXT[id], who: SPK[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
