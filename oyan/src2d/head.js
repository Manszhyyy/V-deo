// «Oyan, Qazaq!» — a white editorial edit for Independence Day: framed photos on a white page, condensed Latin-Kazakh words appear one by one
// with an emotional voice (Gemini TTS Orus), key words in red/blue; ends on a black screen. Quotes: «Оян, қазақ!» (M. Dulatuly, 1909), Ä. Bökeikhan.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
