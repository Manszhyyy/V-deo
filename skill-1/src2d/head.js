// «Скилл недели» №1 — motion graphics (black, orange accents, UI cards, big titles): a free MIT skill set from GitHub
// (youtube-agent-skill) turns Claude into a YouTube producer: channel audit, titles, retention, what works in the niche.
// Ends with the comment-bait «Пиши КАНАЛ — пришлю скилл и инструкцию» (the author answers with the GitHub link).
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 3.0], ['v2', 'free', 3.2], ['v3', 'install', 3.0], ['v4', 'audit', 4.6], ['v5', 'title', 4.8], ['v6', 'retain', 4.4], ['v7', 'viral', 4.0], ['v8', 'cta', 5.2]];
const RED = { v1: ['youtube-канал.'], v2: ['бесплатный'], v3: ['«установи».'], v4: ['исправить'], v5: ['название'], v6: ['секунде'], v7: ['залетает'], v8: ['канал»'] };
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
