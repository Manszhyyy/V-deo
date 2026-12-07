// «Одна фраза» №2 — a morning meme short (vertical 1080×1920, ~19 s): «когда Claude просит уточнить мою же задачу».
// Music only, the caption stays on top. Wide: the guy at his laptop → the chat: «Посмотрел макет.» «Сделай красиво.» «А что именно изменить?» →
// over the shoulder: a fan of landscape cards, he pulls the wolf card out from the back → the wolf card lying on the desk, close; fade to dark.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [[null, 'wide', 1.5], [null, 'chat', 2.0], [null, 'pick', 2.6], [null, 'card', 3.6]];   // all silent: a music-only meme
const RED = { v1: ['красиво.'], v2: ['именно'] };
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
