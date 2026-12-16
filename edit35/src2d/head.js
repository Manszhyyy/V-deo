// «Қазақпын» — a photo edit for Independence Day: black-and-white past (steppe, yurt, Alash, horses, eagle), a hit into colour (flag, mountains, lake),
// fast cuts of today (Astana, Almaty, tradition, dombra, the stadium flag, a flag on a peak), a sunset finale «35 жыл». Voice: Gemini TTS Charon (Kazakh).
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), LINES = await J('vo/lines.json', []);
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
