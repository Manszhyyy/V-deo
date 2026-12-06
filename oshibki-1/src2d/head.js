// «Ошибки в Claude Code» №1 — a morning tips short (vertical 1080×1920): the guy and Бит, his little helper bot, go through five beginner mistakes.
// Picture: the flat 2D story kit from «Лёгкие деньги» (src2d/); the tips come up on a terminal card. Two voices: the guy (Puck) and Бит (Kore).
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const EP = { title: 'ОШИБКИ В CLAUDE CODE · №1' };
// [line, shot, min length] — each shot carries one line; the last line ('v10') is read over the end screen
const BEATS = [['v1', 'hook', 2.6], ['v2', 'bot', 2.8], ['v3', 'e1', 3], ['v4', 'e1fix', 3], ['v5', 'e1r', 2.6], ['v6', 'e2', 4], ['v7', 'e2r', 1.6], ['v8', 'e2b', 1.3],
  ['v9', 'e3', 3], ['v11', 'e3fix', 3], ['v12', 'e4', 4], ['v13', 'e4r', 2.2], ['v14', 'e5', 4], ['v15', 'e5fix', 3], ['v16', 'e5r', 2.2], ['v17', 'know', 1.9], ['v10', 'end']];
const RED = { v1: ['сломал!'], v2: ['пять', 'ошибок.'], v3: ['первая:', 'claude.md.'], v4: ['/init'], v5: ['зря?'], v6: ['вторая:', 'проверить.'], v7: ['мысли'], v8: ['файлы.'],
  v9: ['третья:', 'хуже.'], v11: ['/clear.', '/compact,'], v12: ['четвёртая:', 'shift+tab'], v13: ['план,'], v14: ['опасная:', 'украдут.'], v15: ['.env', '.gitignore.'], v16: ['ключ'], v17: ['знаю.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'b']));
const BT = {}, VO = []; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = id ? (DURS[id] ?? 3) : 0, t0 = tc, t1 = t0 + Math.max(id ? d + .3 : 0, minD || 0); BT[shot] = { t0, t1 }; if (id) VO.push({ id, t: t0 + .1, text: TEXT[id], who: SPK[id] }); tc = t1; } }
const T = { end: BT.end.t0 };
const V10D = DURS.v10 ?? 5;
const DUR = +(BT.end.t0 + V10D + 2.6).toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
