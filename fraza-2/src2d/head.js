// «Одна фраза» №2 — a morning meme short (vertical 1080×1920, ~19 s): «когда Claude просит уточнить мою же задачу».
// «Сделай красиво» → «А что именно изменить?» → the guy shows a wolf card «делай как надо…»; the mascot: «Понял. Делаю как надо» — and makes a garish
// «beautiful» page (rainbow, glitter, blinking text); the guy is shocked, gives in and says exactly what to change → it is done. Tip: write what exactly to change.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'type', 2.4], ['v2', 'reply', 2.6], [null, 'card1', 3.0], ['v3', 'counter', 2.4], [null, 'ugly', 3.2], ['v4', 'give', 2.8], ['v5', 'done', 3.4]];   // null = a silent shot
const RED = { v1: ['красиво.'], v2: ['именно'], v3: ['как', 'надо.'], v4: ['синей', 'больше.'], v5: ['красиво.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'b']));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { if (!id) { BT[shot] = { t0: tc, t1: tc + minD }; tc += minD; continue; } const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(d + .25, minD || 0); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .08, text: TEXT[id], who: SPK[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
