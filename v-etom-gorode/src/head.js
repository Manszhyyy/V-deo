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
// [voice line, shot, minimum shot length]
const BEATS = [['v1', 'hook', 3.6], ['v2', 'baba', 5.2], ['v3', 'mayor', 5.2], ['v4', 'me', 3.0], ['v5', 'fail', 2.6], ['v6', 'vac', 3.4],
  ['v7', 'paid', 4.0], ['v8', 'mont', 6.0], ['v9', 'night', 4.0], ['v10', 'house', 3.4], ['v11', 'owner', 3.2], ['v12', 'mop', 3.6], ['v13', 'ab', 8.0]];
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(d + .35, minD); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .12, text: TEXT[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
