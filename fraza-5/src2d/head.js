// «Одна фраза» №5 — skills: the guy explains his video style to Claude every single time; the mascot: «make a skill».
// A SKILL.md in .claude/skills is read on its own when needed; /name calls it; «сделай скилл» makes one. Ends on «level 31».
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 5.8], ['v2', 'cc', 2.2], ['v3', 'ask', 1.6], ['v4', 'skill', 5.4], ['v5', 'use', 5.4], ['v6', 'make', 5.0], ['v7', 'doubt', 2.2], ['v8', 'lvl', 3.4]];
const RED = { v1: ['каждый.', 'раз.'], v2: ['скилл.'], v3: ['скилл?'], v4: ['skills', 'сам'], v5: ['один', '/название.'], v6: ['«сделай', 'скилл»'], v7: ['прокачиваешь?'], v8: ['уровень', 'тридцать', 'один.'] };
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
