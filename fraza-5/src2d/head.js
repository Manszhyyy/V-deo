// «Одна фраза» №5 — skills: day 1 the guy explains his video rules to Claude, day 47 he is a wreck repeating the same; the mascot: «there are skills».
// A game screen: skill cards drop into slots and the mascot gears up; /my-video → done; «сделай скилл» → level up. Joke: «a skill for me?» — «Держи. Сделать домашку».
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'day1', 4.8], ['v2', 'day47', 5.3], ['v3', 'cc', 2.2], ['v4', 'ask', 1.2], ['v5', 'rpg', 5.5], ['v6', 'go', 3.4], ['v7', 'cant', 1.8], ['v8', 'self', 3.5], ['v9', 'me', 2.1], ['v10', 'hw', 4.4]];
const RED = { v1: ['charon,', 'субтитры'], v2: ['charon…'], v3: ['скиллы?'], v4: ['чего?'], v5: ['прокачка', 'навсегда.'], v6: ['/my-video', 'готово.'], v8: ['сделай', 'скилл».', 'прокачаю.'], v9: ['скилл'], v10: ['сделать', 'домашку».'] };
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
