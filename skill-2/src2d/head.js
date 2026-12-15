// «Скилл недели» №2 — motion graphics: why sites made by AI all look the same, and the free frontend-design skill
// (Apache 2.0) that makes Claude pick a style first: fonts, colours, mood. Before/after on a coffee shop site, the author's sites.
// Ends with «Пиши САЙТ — пришлю скилл и как поставить».
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 3.0], ['v2', 'boring', 5.0], ['v3', 'free', 4.0], ['v4', 'plan', 4.8], ['v5', 'swap', 3.8], ['v6', 'mine', 3.4], ['v7', 'cta', 5.0]];
const RED = { v1: ['одинаково?'], v2: ['сразу.'], v3: ['бесплатный'], v4: ['стиль'], v5: ['со', 'скиллом.'], v6: ['сайты'], v7: ['сайт»'] };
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
