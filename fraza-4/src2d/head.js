// «Одна фраза» №4 — a morning short: the guy shows off an AI-looking site (purple gradient, glow, emoji); the mascot: «looks made by AI».
// Tip: the free skill unslop (heydamir/unslop, ~28K stars in a month) finds the AI tells and redesigns the page. Ends on a joke.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 5.6], ['v2', 'cc', 2.4], ['v3', 'ask', 2.4], ['v4', 'skill', 6.2], ['v5', 'audit', 6.2], ['v6', 'fix', 3.6], ['v7', 'doubt', 2.6], ['v8', 'wait', 3.2]];
const RED = { v1: ['фиолетовый', 'градиент,'], v2: ['ии.'], v3: ['ии.'], v4: ['unslop', 'бесплатный'], v5: ['/unslop', 'выдаёт'], v6: ['дизайнер.'], v7: ['переделать?'], v8: ['красивый.'] };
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
