// «Одна фраза» №1 · 3D — the same episode as fraza-1, as a 3D toy room (three.js): the guy at his desk, a laptop, the Claude Code mascot beside it.
// Voice, words, timing and the beat are the 2D episode's. 2D canvas on top (#ov) carries the captions, the hook text and the tags.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makePost } from '/core/three/post.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const BEATS = [['v1', 'hook', 2.6], ['v2', 'cc', 2], ['v3', 'ask', 1.0], ['v4', 'ctx', 5], ['v5', 'clear', 2.4], ['v6', 'model', 2.6], ['v7', 'doubt', 1.5], ['v8', 'back', 2], ['v9', 'where', 1.3], ['v10', 'wait', 3.2]];
const RED = { v1: ['лимит', 'кончился!'], v2: ['весь', 'вчерашний'], v4: ['весь', 'разговор', 'быстрее', 'лимит.'], v5: ['/clear.'], v6: ['/model', 'полегче.'], v7: ['просто?'], v8: ['дольше.'], v9: ['молчал?'], v10: ['давай', 'ещё».'] };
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
const talkOf = (t, who) => { for (const v of VO) if (v.who === who && t >= v.t && t < v.t + (DURS[v.id] ?? 2)) return .5 + .5 * Math.abs(Math.sin((t - v.t) * 13)) * (.6 + .4 * Math.sin((t - v.t) * 5.3)); return 0; };
