// «Одна фраза» №5 — a fresh GitHub project: 20 Claude Code agents test an app on 20 phones at once (personas: iPhone SE in Swedish at the largest text,
// iPad in German, right-to-left Arabic). Facts from its README: 46 bugs in 69 minutes, $4.62 of model usage, free runners. Joke: «my site?» — «already: 50 bugs».
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 3.3], ['v2', 'repo', 5.0], ['v3', 'pers', 6.2], ['v4', 'tap', 5.0], ['v5', 'ask', 1.4], ['v6', 'count', 3.9], ['v7', 'block', 3.1], ['v8', 'cost', 1.4], ['v9', 'price', 4.1], ['v10', 'mysite', 2.7], ['v11', 'burn', 4.4]];
const RED = { v1: ['двадцать', 'ии.'], v2: ['бесплатный', 'claude', 'code,'], v3: ['шведском', 'немецком.', 'налево.'], v4: ['отчёт', 'скриншотами.'], v6: ['сорок', 'шесть', 'шестьдесят', 'девять'], v7: ['не', 'отправлялось.'], v9: ['бесплатные.', 'пяти', 'долларов'], v10: ['сайт'], v11: ['пятьдесят', 'багов.'] };
const NOCAP = new Set();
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
