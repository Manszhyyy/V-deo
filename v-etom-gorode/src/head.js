// «В этом городе…» · серия 1 — «Платят танцами»: a blocky 3D toy city (three.js). Voice: Gemini TTS Charon. Dances are keyed to our own
// chiptune versions of old public-domain tunes (Mozart's Rondo alla Turca, Grieg's Mountain King, the folk song Korobeiniki), synthesized in mix.py.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makePost } from '/core/three/post.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
// [voice line, shot, dance gap after the line]: the voice speaks, then it stops and the music plays loud while they dance (the trend format)
const BEATS = [['v1', 'hook', 2.6], ['v2', 'baba', 2.8], ['v3', 'mayor', 2.8], ['v4', 'me', 1.3], ['v5', 'fail', 1.5], ['v6', 'vac', 3.6],
  ['v7', 'paid', 1.1], ['v8', 'mont', 1.6], ['v9', 'night', 2.6], ['v10', 'house', 1.1], ['v11', 'owner', 1.5], ['v12', 'mop', 1.2], ['v13', 'ab', 1.6]];
const BT = {}, VO = [], WIN = {}; let END = 0; { let tc = 0;
  for (const [id, shot, gap] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, ve = t0 + .1 + d + .08, t1 = ve + gap; BT[shot] = { t0, t1 }; WIN[shot] = { a: ve, b: t1 }; VO.push({ id, t: t0 + .1, text: TEXT[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
