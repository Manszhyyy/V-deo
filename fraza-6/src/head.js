// «Одна фраза» №6 · 3D — the free sprite-stacking skill: 4 pixel views -> a carved voxel volume -> slices stacked like a cake -> a spinning fake-3D sprite.
// A snowy night station built in three.js (stone arch tunnel, rails, a red carriage, lanterns, pines, falling snow); 2D paper-cutout cast cards in the 3D world.
// New Year version: a festive car with a fir tree on the roof, a decorated station (big tree, garlands, wreaths, presents), heavy snowfall; ends on a wide pull-back.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { makePost } from '/core/three/post.js';
import { person } from './src/person.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 3.9], ['v2', 'repo', 5.3], ['v3', 'views', 3.2], ['v4', 'carve', 6.3], ['v5', 'spin', 4.8], [null, 'fin', 3.4]];
const RED = { v1: ['четыре', '3d.'], v2: ['бесплатный', 'stacking.'], v3: ['сверху,', 'сбоку,', 'спереди', 'сзади.'], v4: ['совпадают', 'торт.'], v5: ['стопкой', '3d'], v6: ['меня'], v7: ['квадратный.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'b']));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD, dly = 0] of BEATS) { const d = id ? DURS[id] ?? 2 : 0, t0 = tc, t1 = t0 + Math.max(id ? dly + d + .25 : 0, minD || 0); BT[shot] = { t0, t1 }; if (id) VO.push({ id, t: t0 + .08 + dly, text: TEXT[id], who: SPK[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
