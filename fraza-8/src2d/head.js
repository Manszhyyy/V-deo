// «Одна фраза» №8 — the guy asked to change the button colour; Claude Code changed the colour… and the font, the menu, the background, the name, and rewrote it all.
// The one phrase: «Меняй только это. Остальное не трогай». Ends on «Вы абсолютно правы! Вернул всё как было. Даже старую ошибку».
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 2.8], ['v2', 'cc', 3.4], ['v3', 'ask', 1.2], ['v4', 'explain', 3.6], ['v5', 'phrase', 3.0], ['v6', 'fix', 3.2], ['v7', 'doubt', 1.5], ['v8', 'back', 1.8], ['v9', 'where', 1.4], ['v10', 'wait', 3.6]];
const RED = { v1: ['кнопки!', 'сайт?!'], v2: ['всё', 'заново.'], v4: ['нельзя.'], v5: ['только', 'трогай».'], v6: ['одну'], v8: ['твоим.'], v10: ['ошибку.'] };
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
