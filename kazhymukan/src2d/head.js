// «Семей» — the Semipalatinsk test site: 456 nuclear explosions (1949–1989), people taken out of their houses, sick children, secrecy;
// the people rise in 1989 («Невада — Семей», over a million signatures) and the site is closed on 29.08.1991. Narrator: Gemini TTS Charon.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 5.8], ['v2', 'test', 4.6], ['v3', 'aul', 4.4], ['v4', 'sick', 4.0], ['v5', 'secret', 3.2], ['v6', 'rise', 2.8], ['v7', 'move', 4.8],
  ['v8', 'closed', 4.4], ['v9', 'won', 4.0], ['v10', 'un', 4.8], ['v11', 'end', 4.4]];
const RED = { v1: ['ядерные', 'бомбы.'], v2: ['первый', 'взрыв'], v3: ['не', 'спрашивали.'], v4: ['больными.'], v5: ['тишина.'], v6: ['поднялся.'], v7: ['миллиона'], v8: ['навсегда.'],
  v9: ['без', 'выстрела.'], v10: ['весь', 'мир'], v11: ['семея?'] };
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
