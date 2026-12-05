// «Лёгкие деньги» · Серия 1 — 3D toy-world version (vertical 1080×1920). A fictional 16-year-old, Арман, needs money, answers a «courier» ad, sends a selfie with his passport,
// picks up one bundle and gets paid — then the «Куратор» threatens him with his own passport and home. No how-to details; fictional people only; no real brands.
// Picture: a real 3D scene (three.js) with a moving camera, miniature depth of field and round white-headed characters; phone screens float over it as cards.
import * as THREE from 'three';
import { makePost } from './src3d/post.js';
import { buildWorld, person, phoneProp, packetProp, passportProp, carProp, grp } from './src3d/world.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const EP = { title: 'ЛЁГКИЕ ДЕНЬГИ · СЕРИЯ 1', next: 'Серия 2 — по вашему выбору' };
const BEATS = [['', 'hook', 2.4], ['v1', 'intro', 4.9], ['v2', 'shoes', 3.7], ['v3', 'mom', 3.8], ['v4', 'offer', 5.3], ['v5', 'think', 4.7], ['v6', 'curator', 4.4], ['v7', 'passport', 5.5], ['v8', 'mistake', 2.6],
  ['v9', 'garages', 4.5], ['v11', 'bundle', 2.9], ['v12', 'paranoia', 6.8], ['v13', 'paid', 3.2], ['v14', 'easy', 3.9], ['v15', 'threat', 6.2], ['v16', 'noway', 2.4], ['v17', 'window', 3.4], ['v10', 'choice']];
const CH = [['А', 'Рассказать маме и в полицию', '#ff4a4a'], ['Б', 'Выйти на смену', '#4ad0ff']];
const RED = { v1: ['деньги.'], v2: ['скотчем.'], v3: ['двух', 'работах.'], v4: ['пятьдесят', 'тысяч'], v5: ['закладки.'], v6: ['куратор.'], v7: ['селфи', 'паспортом'], v8: ['первая', 'ошибка.'],
  v9: ['свёрток.'], v11: ['тряслись'], v12: ['полицейским.'], v13: ['деньги.'], v14: ['десять', 'адресов».'], v15: ['селфи', 'паспортом.', 'адрес.'], v16: ['уйти', 'нельзя».'], v17: ['тёмными', 'стёклами.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
const BT = {}, VO = []; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = id ? (DURS[id] ?? 3) : 0, t0 = tc, t1 = t0 + Math.max(id ? d + .35 : 0, minD || 0); BT[shot] = { t0, t1 }; if (id) VO.push({ id, t: t0 + .1, text: TEXT[id] }); tc = t1; } }
const T = { choice: BT.choice.t0 };
const DUR = +(BT.choice.t0 + (DURS.v10 ?? 4.5) + 3.4).toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };

// ---------------------------------------------------------------- 3D: renderer, post, world
const SSAA = +(QS.get('ssaa') || 1);
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, W / H, .03, 600);
const post = makePost(renderer, scene, camera, W, H, { ssaa: SSAA, msaa: 4, ao: false });
post.bloom.strength = .35; post.bloom.threshold = .9; post.bloom.radius = .5;
const hemi = new THREE.HemisphereLight('#9ab0e0', '#3a3040', .8); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; scene.add(sun, sun.target);
const phoneLight = new THREE.PointLight('#9fd0ff', 0, 1.6, 1.5); scene.add(phoneLight);
const SETS = buildWorld(scene);
const ORG = { yard: [0, 0, 0], garages: [300, 0, 0], street: [600, 0, 0], room: [0, 0, 300], kitchen: [300, 0, 300], class: [-300, 0, 300] };
const V = (set, x, y, z) => new THREE.Vector3(ORG[set][0] + x, ORG[set][1] + y, ORG[set][2] + z);
const skyTex = (c1, c2, c3) => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const q = c.getContext('2d'); const gr = q.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, c1); gr.addColorStop(.6, c2); gr.addColorStop(1, c3 || c2); q.fillStyle = gr; q.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const LOOKS = {   // per set: sky, fog, hemisphere, key light (relative position), exposure, grade
  yard: { sky: skyTex('#0a1030', '#24305e', '#4a4a7a'), fog: ['#1c2448', 25, 110], hemi: ['#3a4a86', '#181826', .5], sun: ['#9ab8ff', .45, [-8, 30, 10]], exp: 1.05, sat: 1.25 },
  dusk: { sky: skyTex('#3a4a8a', '#e88a6a', '#ffcf9a'), fog: ['#d8a090', 30, 140], hemi: ['#9ab0e8', '#6a5060', .9], sun: ['#ffb070', 2.6, [-30, 14, -10]], exp: 1.0, sat: 1.3 },
  garages: { sky: skyTex('#3a4a8a', '#e88a6a', '#ffcf9a'), fog: ['#c89aa0', 30, 150], hemi: ['#9ab0e8', '#6a5060', .9], sun: ['#ffb070', 2.8, [26, 12, -30]], exp: 1.0, sat: 1.3 },
  street: { sky: skyTex('#060a20', '#1a2048', '#3a3060'), fog: ['#1a1e3a', 20, 90], hemi: ['#4a5aa0', '#201a2a', .45], sun: ['#8aa8ff', .6, [-20, 30, 10]], exp: 1.1, sat: 1.25 },
  room: { sky: null, bg: '#0a0c18', fog: null, hemi: ['#4a5a9a', '#1a1622', .45], sun: ['#7a9aff', 1.1, [2, 5, -8]], exp: 1.15, sat: 1.2 },
  kitchen: { sky: null, bg: '#0c0a10', fog: null, hemi: ['#6a5a6a', '#2a2018', .35], sun: ['#6a80d0', .4, [-6, 4, 2]], exp: 1.1, sat: 1.2 },
  class: { sky: null, bg: '#cfe0f0', fog: null, hemi: ['#e8f0ff', '#8a7060', 1.1], sun: ['#fff0d8', 0, [12, 8, 2]], exp: 1.0, sat: 1.25 },
};
let curSet = '', curLook = '';
function useSet(set, look = set) {
  for (const k in SETS) SETS[k].visible = k === set;
  if (set === curSet && look === curLook) return; curSet = set; curLook = look;
  const L = LOOKS[look]; scene.background = L.sky || new THREE.Color(L.bg); scene.fog = L.fog ? new THREE.Fog(L.fog[0], L.fog[1], L.fog[2]) : null;
  hemi.color.set(L.hemi[0]); hemi.groundColor.set(L.hemi[1]); hemi.intensity = L.hemi[2];
  sun.color.set(L.sun[0]); sun.intensity = L.sun[1]; renderer.toneMappingExposure = L.exp; post.grade.uniforms.sat.value = L.sat;
  sun.userData.rel = L.sun[2];
}
function aimSun(target, span = 14) {   // fit the shadow camera around what the shot looks at
  const r = sun.userData.rel || [10, 20, 10]; sun.position.set(target.x + r[0], target.y + r[1], target.z + r[2]); sun.target.position.copy(target); sun.target.updateMatrixWorld();
  Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 1, far: 120 }); sun.shadow.camera.updateProjectionMatrix();
}

// the hero (one instance moved between the sets) and his props
const ARM = person({ body: '#26262c', pants: '#3b4f72', style: 'messy', hood: true, tape: true, face: 'neutral' });
const PH = phoneProp(ARM.head); PH.g.scale.setScalar(1.35); PH.g.position.set(.03, -.16, .34); PH.g.rotation.set(-.35, Math.PI, 0);   // held in front of the face (follows the head)
const PASS = passportProp(ARM.arms[0].hand); PASS.position.set(.02, -.08, .08); PASS.rotation.set(-1.45, Math.PI, .1); PASS.visible = false;
const PK = packetProp(ARM.arms[0].hand, 1.1); PK.position.set(0, -.07, .02); PK.visible = false;
function place(set, x, y, z, rotY = 0) { SETS[set].add(ARM.root); ARM.root.position.set(x, y, z); ARM.root.rotation.set(0, rotY, 0); }
const MUM2 = person({ body: '#7a5a8a', pants: '#3a3a4a', style: 'bun', hair: '#3a2a22', fem: true, face: 'sad', skirt: '#4a3a5a' }); MUM2.root.visible = false; SETS.kitchen.add(MUM2.root);

const cv = document.getElementById('ov'); let g = cv.getContext('2d');
// 2D phone UI kit (chats, notifications, camera UI, titles) — from the previous «Лёгкие деньги» build; drawn on the overlay canvas `g` (swappable)
const INK = '#1d1519';
function P(fn, fill, lw = 7, stroke = INK) { g.beginPath(); fn(); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = stroke; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } }
const R = (x, y, w, h, r = 0) => () => { if (r) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
const E = (x, y, rx, ry, rot = 0) => () => g.ellipse(x, y, rx, ry, rot, 0, TAU);
const L = (pts, close = true) => () => { g.moveTo(...pts[0]); for (const p of pts.slice(1)) p.length === 4 ? g.quadraticCurveTo(...p) : g.lineTo(...p); if (close) g.closePath(); };
const line = (pts, lw = 6, c = INK) => P(L(pts, false), null, lw, c);
function glowAt(x, y, r, col, a = 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
function beam(pts, col, a) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; P(L(pts), col, 0); g.restore(); }
function shade(a, col = '8,10,30') { g.fillStyle = `rgba(${col},${a})`; g.fillRect(-200, -200, W + 400, H + 400); }
function vignette(a = .55) { const gr = g.createRadialGradient(W / 2, H * .48, H * .25, W / 2, H * .5, H * .75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(4,4,14,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function push(cx, cy, k, dx = 0, dy = 0) { g.translate(cx + dx, cy + dy); g.scale(k, k); g.translate(-cx, -cy); }
const blinkAt = (t, seed = 0) => { const p = (t + hash(seed) * 3) % 3.4; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };
function textC(txt, x, y, size, col = '#fff', wt = 700) { g.font = `${wt} ${size}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, x, y); }
const UI = 'Inter, Rubik, sans-serif';
function ui(txt, x, y, sz, col, wt = 500, al = 'left', ls = 0) { g.save(); g.font = `${wt} ${sz}px ${UI}`; g.textAlign = al; g.textBaseline = 'middle'; g.letterSpacing = ls + 'px'; g.fillStyle = col; g.fillText(txt, x, y); g.restore(); }
function rrf(x, y, w, h, r, col) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = col; g.fill(); }
function handheld(t, a = 1) { g.translate(W / 2, H / 2); g.rotate((Math.sin(t * 1.3) * .5 + Math.sin(t * 3.1) * .2) * .006 * a); g.translate(-W / 2 + (Math.sin(t * 1.7) * 8 + Math.sin(t * 4.3) * 2) * a, -H / 2 + (Math.cos(t * 1.5) * 8 + Math.sin(t * 3.7) * 2) * a); }
function walking(t, a = 1) { g.translate(Math.sin(t * 4.4) * 9 * a, Math.abs(Math.sin(t * 4.4)) * -16 * a); g.translate(W / 2, H / 2); g.rotate(Math.sin(t * 4.4) * .008 * a); g.translate(-W / 2, -H / 2); }
const GRN = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hash(i * 1.618) * 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } x.putImageData(d, 0, 0); return c; })();
function grain(t, a = .1) { const f = Math.floor(t * 24); g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'overlay'; g.translate(-hash(f) * 256, -hash(f + 7) * 256); g.fillStyle = g.createPattern(GRN, 'repeat'); g.fillRect(0, 0, W + 256, H + 256); g.restore(); }
function look(col = 'rgba(30,60,90,.35)', v = .55) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = col; g.fillRect(0, 0, W, H); g.restore(); vignette(v); }
function flash(a, col = '255,255,255') { if (a > 0) { g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); } }
// ---- phone screens, full frame (like a screen recording)
function statusBar(time = '23:47', col = '#fff') { ui(time, 80, 62, 34, col, 600); g.fillStyle = col; for (let i = 0; i < 4; i++) g.fillRect(842 + i * 15, 70 - i * 7, 10, 10 + i * 7); g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.roundRect(918, 48, 58, 28, 8); g.stroke(); g.fillRect(923, 53, 34, 18); g.fillRect(978, 56, 5, 12); }
function avatar(x, y, r, kind) { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); if (kind === 'cat') { g.fillStyle = '#2a2d33'; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.fillStyle = '#050506'; g.beginPath(); g.ellipse(x, y + r * .25, r * .62, r * .55, 0, 0, TAU); g.fill();
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * r * .58, y + r * .05); g.lineTo(x + s * r * .5, y - r * .62); g.lineTo(x + s * r * .12, y - r * .22); g.fill(); } for (const s of [-1, 1]) { g.fillStyle = '#e8c23a'; g.beginPath(); g.ellipse(x + s * r * .24, y + r * .12, r * .13, r * .09, 0, 0, TAU); g.fill(); g.fillStyle = '#000'; g.fillRect(x + s * r * .24 - r * .025, y + r * .04, r * .05, r * .16); g.fillStyle = '#050506'; } }
  else { g.fillStyle = '#5b6b7c'; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.fillStyle = '#c8d2dc'; g.beginPath(); g.arc(x, y - r * .18, r * .34, 0, TAU); g.fill(); g.beginPath(); g.ellipse(x, y + r * .72, r * .62, r * .5, 0, 0, TAU); g.fill(); } g.restore(); }
function chatHead(name, sub, kind) { g.fillStyle = '#0d141c'; g.fillRect(0, 0, W, H); const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#101a24'); bg.addColorStop(1, '#0a1016'); g.fillStyle = bg; g.fillRect(0, 210, W, H);
  g.fillStyle = '#17212b'; g.fillRect(0, 0, W, 210); statusBar(); g.strokeStyle = '#6ab3f3'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(66, 122); g.lineTo(46, 146); g.lineTo(66, 170); g.stroke();
  avatar(160, 146, 44, kind); ui(name, 228, 128, 38, '#fff', 600); ui(sub, 228, 170, 28, '#7d8fa3', 500); }
function inputBar(typed) { g.fillStyle = '#17212b'; g.fillRect(0, H - 170, W, 170); rrf(110, H - 140, 760, 86, 43, '#0f1820'); ui(typed || 'Сообщение', 150, H - 97, 34, typed ? '#fff' : '#61707f', 500);
  g.strokeStyle = '#7d8fa3'; g.lineWidth = 5; g.beginPath(); g.arc(60, H - 97, 18, .6, TAU - .6); g.stroke(); g.fillStyle = '#5aa0e6'; g.beginPath(); g.arc(970, H - 97, 44, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.roundRect(960, H - 122, 20, 36, 10); g.stroke(); g.beginPath(); g.arc(970, H - 98, 20, .2, Math.PI - .2); g.stroke(); }
const BUB_IN = '#1f2c3a', BUB_ME = '#2c5f4d';
function bubble(y, m, a) {   // m = { me, text ('\n' = new line), time, img: (x, y, w, h) => void, ih }
  g.font = `500 38px ${UI}`; const ls = m.text ? m.text.split('\n') : [], tw = Math.max(0, ...ls.map(s => g.measureText(s).width)), iw = m.img ? 520 : 0, ih = m.img ? (m.ih || 600) : 0;
  const w = Math.max(tw + 70, iw + 20, 220), h = (m.img ? ih + 20 : 0) + ls.length * 52 + (ls.length ? 64 : 34), x = m.me ? W - 36 - w : 36; if (a <= 0) return h;
  g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 30); rrf(x, y, w, h, 30, m.me ? BUB_ME : BUB_IN);
  if (m.img) { g.save(); g.beginPath(); g.roundRect(x + 10, y + 10, w - 20, ih, 22); g.clip(); m.img(x + 10, y + 10, w - 20, ih); g.restore(); }
  ls.forEach((s, i) => ui(s, x + 34, y + (m.img ? ih + 20 : 0) + 46 + i * 52, 38, '#fff', 500)); ui((m.time || '23:47') + (m.me ? '  ✓✓' : ''), x + w - 26, y + h - 26, 24, m.me ? '#8fd4b4' : '#7d8fa3', 500, 'right'); g.restore(); return h; }
function typing(y, t) { rrf(36, y, 150, 80, 30, BUB_IN); for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(160,180,200,${.35 + .6 * Math.max(0, Math.sin(t * 7 - i * .9))})`; g.beginPath(); g.arc(80 + i * 32, y + 40, 9, 0, TAU); g.fill(); } }
function chat(dt, t, name, sub, kind, msgs, typed, k = 1) {   // msgs: [appearTime, message]; a typing bubble shows 0.7 s before each incoming one
  g.save(); g.translate(W / 2, H / 2); g.scale(k, k); g.translate(-W / 2, -H / 2); chatHead(name, sub, kind); let y = 250;
  for (const [at, m] of msgs) { const a = eo(seg(dt, at, at + .25)); if (a > 0) y += bubble(y, m, a) + 20; else if (!m.me && dt > at - .7) { typing(y, t); break; } else break; }
  inputBar(typed); g.restore(); glare(); }
function glare() { g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, 'rgba(255,255,255,.05)'); gr.addColorStop(.4, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
// ---- the made-up passport (data page) and the selfie with it; the face is censored with a mosaic, documentary style
function mosaic(x, y, w, h, draw, cell = 26, ctx = g) { const c = document.createElement('canvas'), cw = Math.max(2, Math.round(w / cell)), ch = Math.max(2, Math.round(h / cell)); c.width = cw; c.height = ch; const q = c.getContext('2d'); q.scale(cw / w, ch / h); q.translate(-x, -y); draw(q); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, x, y, w, h); ctx.restore(); }
function passportPage(q, x, y, w, rot, censor = 1) {   // w = width of the data page; fictional data only
  const h = w * .7; q.save(); q.translate(x, y); q.rotate(rot); q.save(); q.shadowColor = 'rgba(0,0,0,.55)'; q.shadowBlur = 30; q.shadowOffsetY = 12; q.fillStyle = '#e9e3d2'; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, w * .03); q.fill(); q.restore();
  const pg = q.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); pg.addColorStop(0, '#efe9da'); pg.addColorStop(.5, '#e2ecf0'); pg.addColorStop(1, '#ebe2d8'); q.fillStyle = pg; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, w * .03); q.fill();
  q.save(); q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, w * .03); q.clip(); q.strokeStyle = 'rgba(90,130,170,.18)'; q.lineWidth = 1.5; for (let i = 0; i < 26; i++) { q.beginPath(); for (let k = 0; k <= 40; k++) { const px = -w / 2 + k * w / 40, py = -h / 2 + i * h / 24 + Math.sin(k * .5 + i * .7) * h * .02; k ? q.lineTo(px, py) : q.moveTo(px, py); } q.stroke(); }
  q.fillStyle = '#2b4f7a'; q.fillRect(-w / 2, -h / 2, w, h * .14); q.restore(); q.fillStyle = '#fff'; q.font = `700 ${w * .05}px ${UI}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('ПАСПОРТ  ·  PASSPORT', 0, -h / 2 + h * .07);
  const fx = -w / 2 + w * .05, fy = -h / 2 + h * .2, fw = w * .27, fh = h * .5; q.fillStyle = '#c9d3da'; q.fillRect(fx, fy, fw, fh);
  if (censor) { const c = document.createElement('canvas'); c.width = 7; c.height = 9; const p = c.getContext('2d'); p.scale(7 / fw, 9 / fh); faceShape(p, fw / 2, fh * .45, fw / 420); q.save(); q.imageSmoothingEnabled = false; q.drawImage(c, fx, fy, fw, fh); q.restore(); }
  q.textAlign = 'left'; const tx = -w / 2 + w * .37, L1 = (lab, val, yy, sz = .062) => { q.fillStyle = '#6f7a86'; q.font = `600 ${w * .028}px ${UI}`; q.fillText(lab, tx, yy); q.fillStyle = '#1b222c'; q.font = `700 ${w * sz}px ${UI}`; q.fillText(val, tx, yy + w * .05); };
  L1('ФАМИЛИЯ / SURNAME', 'ТЕМИРОВ', -h / 2 + h * .24); L1('ИМЯ / NAME', 'АРМАН', -h / 2 + h * .42); L1('ДАТА РОЖДЕНИЯ', '12.03.2010', -h / 2 + h * .6, .05);
  q.fillStyle = '#5c5a52'; q.font = `500 ${w * .032}px monospace`; q.fillText('P<TEMIROV<<ARMAN<<<<<<<<<<<<<<<<<', -w / 2 + w * .05, h / 2 - h * .14); q.fillText('A00000000<0<<<1003120M<<<<<<<<<<', -w / 2 + w * .05, h / 2 - h * .06);
  const hl = q.createLinearGradient(-w / 2, 0, w / 2, 0); hl.addColorStop(.3, 'rgba(255,255,255,0)'); hl.addColorStop(.5, 'rgba(200,255,240,.22)'); hl.addColorStop(.7, 'rgba(255,255,255,0)'); q.fillStyle = hl; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, w * .03); q.fill(); q.restore(); }
// ---- the phone camera: viewfinder + controls
function cameraUI(t, shut, mode = 'ФОТО', thumb) { g.fillStyle = 'rgba(0,0,0,.92)'; g.fillRect(0, 0, W, 190); g.fillRect(0, H - 400, W, 400); statusBar('23:52');
  g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(84, 130); g.lineTo(70, 156); g.lineTo(90, 156); g.lineTo(76, 182); g.stroke();
  ui('ВИДЕО', W / 2 - 150, H - 340, 30, '#bbb', 600, 'center', 2); ui(mode, W / 2, H - 340, 30, '#ffd23a', 700, 'center', 2); ui('ПОРТРЕТ', W / 2 + 170, H - 340, 30, '#bbb', 600, 'center', 2);
  const pr = 1 - .12 * shut; g.strokeStyle = '#fff'; g.lineWidth = 8; g.beginPath(); g.arc(W / 2, H - 190, 74, 0, TAU); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(W / 2, H - 190, 60 * pr, 0, TAU); g.fill();
  rrf(120, H - 240, 100, 100, 18, '#333'); if (thumb) { g.save(); g.beginPath(); g.roundRect(120, H - 240, 100, 100, 18); g.clip(); thumb(120, H - 240, 100, 100); g.restore(); }
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(W - 170, H - 190, 50, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.arc(W - 170, H - 190, 22, .3, Math.PI * 1.6); g.stroke(); }
function focusBox(x, y, r, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = '#ffd23a'; g.lineWidth = 4; g.strokeRect(x - r, y - r, 2 * r, 2 * r); for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { g.beginPath(); g.moveTo(x + dx * r, y + dy * r); g.lineTo(x + dx * (r + 16), y + dy * (r + 16)); g.stroke(); } g.restore(); }
// ---- titles
function lowerThird(a, l1, l2) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = '#e8443c'; g.fillRect(90, 330, 8, 120); ui(l1, 124, 364, 56, '#fff', 700); ui(l2, 124, 424, 34, 'rgba(255,255,255,.75)', 500); g.restore(); }
function bigText(txt, y, sz, col, a, glitch) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.letterSpacing = '4px'; const dx = glitch ? (hash(Math.floor(glitch * 20)) - .5) * 18 : 0;
  g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 30; g.fillStyle = col; g.fillText(txt, W / 2 - 40 + dx, y); if (glitch && dx) { g.globalAlpha = a * .5; g.fillStyle = '#00e0ff'; g.fillText(txt, W / 2 - 46 + dx, y); } g.restore(); }
function stamp(txt, x, y, col, a, sz = 64) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-.06); g.scale(1.5 - .5 * a, 1.5 - .5 * a); g.font = `900 ${sz}px Rubik`; g.letterSpacing = '6px'; const w = g.measureText(txt).width + 60;
  g.strokeStyle = col; g.lineWidth = 8; g.strokeRect(-w / 2, -sz * .75, w, sz * 1.5); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 4); g.restore(); }
function notif(y, app, title, body, a, icon = '#5aa0e6') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * -80); rrf(40, y, W - 80, 170, 40, 'rgba(36,38,46,.86)'); rrf(72, y + 36, 64, 64, 16, icon);
  ui(app, 160, y + 50, 28, '#aab', 500); ui('сейчас', W - 80, y + 50, 26, '#889', 500, 'right'); ui(title, 160, y + 92, 34, '#fff', 600); ui(body, 160, y + 134, 32, '#dde', 500); g.restore(); }
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
// ---------------------------------------------------------------- camera
const _l = new THREE.Vector3(), _p = new THREE.Vector3();
const VV = (a, b, k) => new THREE.Vector3().lerpVectors(a, b, k);
function shoot(p, l, o = {}) {   // o: fov, focus (m), blur (px of blur at twice the focus distance), shake, band, span, sunAt
  const t = o.t || 0, sh = o.shake ?? .4;
  _p.copy(p); _l.copy(l);
  if (sh) { _p.x += (Math.sin(t * 1.7) * .6 + Math.sin(t * 4.3) * .2) * .012 * sh; _p.y += (Math.cos(t * 1.4) * .6 + Math.sin(t * 3.9) * .2) * .012 * sh; _l.x += Math.sin(t * 1.1) * .01 * sh; }
  camera.position.copy(_p); camera.up.set(o.roll ? Math.sin(o.roll) : 0, 1, 0); camera.lookAt(_l); camera.fov = o.fov || 40; camera.updateProjectionMatrix();
  const f = o.focus ?? _p.distanceTo(_l); post.dof.focus = f; post.dof.aper = 2 * f * (o.blur ?? 12); post.dof.maxCoc = 22;
  Object.assign(post.dof.band, { y: o.bandY ?? .5, w: .1, amp: 18, mix: o.band ?? 0, tilt: 0, pow: 1.3 });
  aimSun(o.sunAt || _l, o.span || 10);
}
const walkPh = d => d * TAU / 1.05;   // one full stride cycle per ~1 m
function lie(set, x, y, z) { place(set, x, y, z); ARM.root.rotation.set(-Math.PI / 2, 0, 0); }

// ---------------------------------------------------------------- hero poses
const POSES = {
  phoneBed: { armR: [1.25, .05, 1.0], armL: [1.15, .05, 1.1], pitch: 0 },   // lying on his back, phone held above the face
  sitPhone: { sit: true, seat: .5, armR: [.8, .05, 1.35], armL: [.75, .05, 1.35], pitch: .3, lean: .12 },
  sitThink: { sit: true, seat: .5, armR: [.55, .05, 1.9], armL: [.55, .05, 1.9], pitch: .5, lean: .45 },
  selfie: { sit: true, seat: .5, armR: [1.5, .25, .15], armL: [.35, 1.05, 2.5], pitch: -.05, lean: -.05 },
  window: { armR: [.25, .1, .6], armL: [.9, .3, 1.6], pitch: .3 },
};
function heroPhone(on = 1) { PH.g.visible = on > 0; PH.scr.material.emissiveIntensity = 1.4 * on; }

// ---------------------------------------------------------------- overlays in the reference style: floating phone cards, title tags
const PC = document.createElement('canvas'); PC.width = W; PC.height = H; const PCG = PC.getContext('2d');
function onPhone(fn) { const g0 = g; g = PCG; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.save(); fn(); g.restore(); g = g0; return PC; }
function phoneCard(fn, a, o = {}) {   // a phone floating in front of the 3D scene; its screen is drawn by fn() at full 1080×1920
  if (a <= 0) return; const src = onPhone(fn), sc = o.sc ?? .56, cw = W * sc, ch = H * sc, cx = o.cx ?? 470, top = o.top ?? 215;
  g.save(); g.globalAlpha = Math.min(1, a * 1.4); g.translate(cx, top + ch / 2 + (1 - a) * 160); g.rotate((o.rot ?? -.03) * (1 + (1 - a) * 2)); const k = .9 + .1 * a; g.scale(k, k);
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 60; g.shadowOffsetY = 26; rr(-cw / 2 - 16, -ch / 2 - 16, cw + 32, ch + 32, 70); g.fillStyle = '#0c0c10'; g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.18)'; g.stroke();
  rr(-cw / 2, -ch / 2, cw, ch, 56); g.save(); g.clip(); g.drawImage(src, -cw / 2, -ch / 2, cw, ch);
  const gl = g.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2); gl.addColorStop(0, 'rgba(255,255,255,.10)'); gl.addColorStop(.35, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(-cw / 2, -ch / 2, cw, ch); g.restore();
  rr(-60, -ch / 2 + 14, 120, 30, 15); g.fillStyle = '#000'; g.fill(); g.restore();
}
function tag(label, title, x, y, a, col = '#ffd23a') {   // the navy title panel: small label, big title
  if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x - 30 * (1 - a), y); g.font = '900 64px Rubik'; const tw = g.measureText(title).width; const w = Math.max(tw + 70, 300);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; rr(0, 0, w, 150, 22); g.fillStyle = 'rgba(16,24,46,.94)'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke();
  g.fillStyle = col; for (let i = 0; i < 3; i++) g.fillRect(36 + i * 26, 30, 18, 6); g.font = '600 26px monospace'; g.fillStyle = 'rgba(255,255,255,.75)'; g.textBaseline = 'middle'; g.fillText(label, 36, 58);
  g.font = '900 64px Rubik'; g.fillStyle = '#fff'; g.fillText(title, 34, 108); g.restore();
}
function bigCard(txt, sub, y, col, a, sz = 150) {   // a big number/title on a dark panel (like the «104 ready places» card)
  if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a * 1.3); const k = .8 + .2 * eo(a); g.translate(470, y); g.scale(k, k);
  g.font = `900 ${sz}px Rubik`; const tw = g.measureText(txt).width, w = Math.max(tw + 100, 520), h = sub ? sz + 110 : sz + 60;
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 40; rr(-w / 2, -h / 2, w, h, 28); g.fillStyle = 'rgba(16,24,46,.94)'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.14)'; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, 0, sub ? -28 : 6); if (sub) { g.font = '600 40px Inter'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText(sub, 0, h / 2 - 46); } g.restore();
}
function tint(col, a) { if (a > 0) { g.fillStyle = col.replace('A', a); g.fillRect(0, 0, W, H); } }
function curtains(op) { g.save(); g.filter = 'blur(5px)'; for (const sd of [-1, 1]) { const cw = lerp(560, 120, op), x0 = sd < 0 ? 0 : W - cw; const gr = g.createLinearGradient(x0, 0, x0 + cw, 0); const c1 = 'rgba(28,36,70,.97)', c2 = 'rgba(52,62,104,.95)';
  gr.addColorStop(0, sd < 0 ? c1 : c2); gr.addColorStop(1, sd < 0 ? c2 : c1); g.fillStyle = gr; g.fillRect(x0 - 20, -20, cw + 20, H + 40); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 6; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x0 + i * cw / 5, 0); g.lineTo(x0 + i * cw / 5, H); g.stroke(); } } g.restore(); }
function windowFrame() { g.save(); g.fillStyle = '#14151e'; g.fillRect(0, 0, W, 70); g.fillRect(0, H - 90, W, 90); g.fillRect(0, 0, 46, H); g.fillRect(W - 46, 0, 46, H); g.fillRect(W / 2 - 14, 0, 28, H); g.fillStyle = 'rgba(160,190,255,.06)'; g.fillRect(46, 70, W - 92, H - 160); g.restore(); }

// ---------------------------------------------------------------- chats (the Куратор), the selfie and the cards are drawn once from the 3D world
const CHAT = {
  offer: [[.3, { text: 'Привет 👋' }], [2.1, { text: 'Есть лёгкая работа.\nКурьер.' }], [3.6, { text: 'От 50 000 ₸ в день 💸' }]],
  curator: [[.2, { me: 1, text: 'Здравствуйте, я по работе' }], [1.3, { text: 'Привет. Имена нам не нужны.' }], [2.4, { text: 'Делай, что скажу —\nи будешь при деньгах.' }]],
};
const SNAP = {};
function snap(name, w, h, setup) {   // render one frame of the world (no post) into a canvas, for chat images and the choice cards
  const rt = new THREE.WebGLRenderTarget(w, h, { samples: 4 }); const cam = setup(); cam.aspect = w / h; cam.updateProjectionMatrix();
  renderer.setRenderTarget(rt); renderer.render(scene, cam); const px = new Uint8Array(w * h * 4); renderer.readRenderTargetPixels(rt, 0, 0, w, h, px); renderer.setRenderTarget(null);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'), id = q.createImageData(w, h);
  for (let y = 0; y < h; y++) id.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
  q.putImageData(id, 0, 0); SNAP[name] = c; rt.dispose(); return c;
}
const selfieMsg = (x, y, w, h) => { if (SNAP.selfie) g.drawImage(SNAP.selfie, x, y, w, h); };

// ---------------------------------------------------------------- the shots
function setSelfie() {   // sitting on the bed edge, phone held out in front, the passport next to the face
  place('room', -1.35, 0, -.7, Math.PI / 2); ARM.pose(POSES.selfie); ARM.setFace('worry'); heroPhone(0); PASS.visible = true; PK.visible = false;
  useSet('room'); phoneLight.intensity = .7; ARM.root.updateMatrixWorld(true); phoneLight.position.copy(ARM.root.localToWorld(new THREE.Vector3(0, 1.15, .45)));
}
function selfieCam(c = camera) { ARM.root.updateMatrixWorld(true); const p = ARM.root.localToWorld(new THREE.Vector3(.05, 1.2, 1.15)), l = ARM.root.localToWorld(new THREE.Vector3(-.12, 1.08, 0)); c.position.copy(p); c.up.set(0, 1, 0); c.lookAt(l); return { p, l }; }
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1);
  PASS.visible = false; PK.visible = false; heroPhone(1); phoneLight.intensity = 0; MUM2.root.visible = false; ARM.root.visible = true;
  const SY = SETS.yard.userData, SG = SETS.garages.userData, SS = SETS.street.userData;
  const O = []; // overlay drawers, run after the 3D frame
  switch (s) {
    case 'hook': case 'window': {   // from my window: the black car with tinted windows at my entrance (the episode starts and ends on it)
      const fromWin = s === 'hook' || dt > 1.5;
      if (!fromWin) { place('room', .6, 0, -1.25, Math.PI); ARM.pose(POSES.window); ARM.setFace('scared'); heroPhone(0); useSet('room');
        shoot(VV(V('room', -.2, 1.55, .6), V('room', .3, 1.6, -.4), ss(u * 2)), V('room', .6, 1.6, -2), { t, fov: 42, focus: 2.2, blur: 10 }); }
      else { useSet('yard'); place('yard', 300, 0, 0); const k = s === 'hook' ? eio(u) : eio(seg(dt, 1.5, D));
        shoot(VV(V('yard', 1.2, 8.2, -12.6), V('yard', 2.0, 7.4, -12.5), k), VV(V('yard', 2.7, .2, -3.4), V('yard', 2.6, .4, -4.6), k), { t, fov: 40, blur: 5, band: .4, span: 12 }); }
      const car = SY.car; car.hl.forEach(m => m.material.emissiveIntensity = 5); car.beam.intensity = 40;
      if (s === 'hook') { O.push(() => { windowFrame(); tint('rgba(120,0,10,A)', .12 + .06 * Math.sin(t * 6)); notif(230, 'Сообщения · Куратор', 'Куратор', 'Мама дома? 🙂', eo(seg(dt, .35, .7)), '#2a2d33');
        bigCard('ЗА 3 ДНЯ ДО ЭТОГО', '', 980, '#fff', ss(seg(dt, 1.6, 1.9)), 64); }); }
      else O.push(() => { if (fromWin) { windowFrame(); curtains(ss(seg(dt, 1.5, 2.2))); } });
      break; }
    case 'intro': {   // night, my room seen like a doll's house: the camera sinks from above onto me in bed with the phone
      useSet('room'); lie('room', -1.9, .66, -.3); ARM.pose(POSES.phoneBed); ARM.setFace(dt < 3 ? 'neutral' : 'tired'); phoneLight.intensity = 1.3; phoneLight.position.copy(V('room', -1.9, 1.05, -1.0));
      const k = eio(u), cp = VV(V('room', 1.4, 4.6, 2.6), V('room', -.7, 2.1, .4), k); shoot(cp, VV(V('room', -1.4, .5, -1.4), V('room', -2.0, .9, -1.7), k), { t, fov: 40, blur: 10, focus: cp.distanceTo(V('room', -1.9, .8, -1.4)) });
      O.push(() => { tag('ГЕРОЙ', 'АРМАН, 16 ЛЕТ', 70, 250, ss(seg(dt, .3, .6)) * (1 - ss(seg(dt, 2.6, 2.9))));
        bigText('ЛЁГКИЕ', 860, 150, '#fff', ss(seg(dt, 3.0, 3.25))); bigText('ДЕНЬГИ', 1020, 150, '#ffd23a', ss(seg(dt, 3.15, 3.4))); });
      break; }
    case 'shoes': {   // the class: everyone shows off new phones … then my taped sneakers under the desk
      useSet('class'); ARM.root.visible = false; const A = SETS.class.userData.arman;
      SETS.class.userData.kids.forEach(({ k }, i) => k.head.rotation.y = Math.sin(t * 1.3 + i) * .25);
      if (dt < 1.8) { const k = eio(dt / 1.8); shoot(VV(V('class', 1.9, 1.85, -3.4), V('class', 1.5, 1.6, -2.6), k), V('class', 1.1, .85, -.7), { t, fov: 42, blur: 9 }); }
      else { const k = eio(seg(dt, 1.8, D)); A.setFace('sad'); shoot(VV(V('class', -1.05, .5, .3), V('class', -1.3, .4, .6), k), V('class', -1.62, .12, 1.35), { t, fov: 38, blur: 14 }); }
      O.push(() => { if (dt > 2.1) tag('МОИ КРОССОВКИ', 'СКОТЧ', 70, 250, ss(seg(dt, 2.1, 2.4))); });
      break; }
    case 'mom': {   // mum works two jobs: late at night she counts the bills in the kitchen; I watch from the doorway
      if (dt < 1.5) { useSet('yard'); place('yard', 300, 0, 0); const k = eio(dt / 1.5); shoot(VV(V('yard', -2, 2.2, 6), V('yard', -1, 6.2, 16.5), k), V('yard', 0, 6.8, 22.6), { t, fov: 40, blur: 6 }); }
      else { useSet('kitchen'); place('kitchen', 1.5, 0, 2.1, -2.6); ARM.pose({ pitch: .1, armL: [.1, .1, .3], armR: [.6, .2, 1.2] }); ARM.setFace('sad'); heroPhone(0);
        const k = eio(seg(dt, 1.5, D)); SETS.kitchen.userData.mum.head.rotation.x = .45 + Math.sin(t * 2) * .03;
        shoot(VV(V('kitchen', 2.0, 1.45, 3.2), V('kitchen', 1.45, 1.35, 2.75), k), V('kitchen', 0, 1.0, -.4), { t, fov: 40, blur: 14 });
        O.push(() => tag('МАМА', '2 РАБОТЫ', 70, 250, ss(seg(dt, 1.8, 2.1)))); }
      break; }
    case 'offer': case 'curator': case 'easy': case 'paid': {   // in bed at night, the phone lights up — its screen floats up as a card
      useSet('room'); lie('room', -1.9, .66, -.3); ARM.pose(POSES.phoneBed); phoneLight.intensity = 1.5; phoneLight.position.copy(V('room', -1.9, 1.05, -1.0));
      ARM.setFace({ offer: 'neutral', curator: 'worry', easy: 'smirk', paid: dt < 1 ? 'shock' : 'happy' }[s]);
      const sw = { offer: [1.3, .5], curator: [-.6, .9], easy: [.9, -.6], paid: [0, 1] }[s], k = eio(u);
      shoot(VV(V('room', -1.9 + sw[0], 1.7, -.2 + sw[1] * .3), V('room', -1.9 + sw[0] * .6, 1.45, -.5 + sw[1] * .2), k), V('room', -1.9, .75, -1.25), { t, fov: 40, blur: 16 });
      const a = eo(seg(dt, 0, .45));
      if (s === 'offer') O.push(() => phoneCard(() => chat(dt, t, '+7 7•• ••• •• 18', 'не в контактах', 'num', CHAT.offer, ''), a));
      if (s === 'curator') O.push(() => phoneCard(() => chat(dt, t, 'Куратор', 'был(а) недавно', 'cat', CHAT.curator, ''), a, { rot: .03 }));
      if (s === 'easy') O.push(() => phoneCard(() => chat(dt, t, 'Куратор', 'в сети', 'cat', [[.2, { text: 'Видишь? 😉' }], [.8, { text: 'Лёгкие деньги.' }], [2.2, { text: 'Завтра — 10 адресов.' }]], ''), a, { rot: .02 }));
      if (s === 'paid') O.push(() => { phoneCard(() => { g.fillStyle = '#16202e'; g.fillRect(0, 0, W, H); const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#24345a'); bg.addColorStop(1, '#0c1220'); g.fillStyle = bg; g.fillRect(0, 0, W, H); statusBar('21:14');
          ui('пятница, 5 декабря', W / 2, 330, 38, 'rgba(255,255,255,.85)', 500, 'center'); ui('21:14', W / 2, 480, 220, '#fff', 200, 'center');
          const kk = eo(seg(dt, .3, .65)); notif(700, 'Банк', 'Пополнение карты', '+50 000 ₸  ·  от: неизвестно', kk, '#1f9a5a'); }, a);
        glowAt(470, 900, 600, `rgba(60,255,140,${.12 * eo(seg(dt, .3, .65))})`); });
      break; }
    case 'think': {   // I know what «courier» means. But fifty thousand…
      useSet('room'); place('room', -1.45, 0, -.9, Math.PI / 2); ARM.pose(POSES.sitThink); ARM.setFace('worry'); heroPhone(0); phoneLight.intensity = .5; phoneLight.position.copy(V('room', -1.0, .8, -.9));
      const a0 = lerp(.9, -.4, eio(u)); shoot(V('room', -1.45 + Math.cos(a0) * 2.3, 1.15 + u * .2, -.9 + Math.sin(a0) * 2.3), V('room', -1.4, .85, -.9), { t, fov: 40, blur: 12 });
      O.push(() => { bigCard('50 000 ₸', 'в день', 640, '#3aff8a', ss(seg(dt, .3, .7))); stamp('ЗАКЛАДКИ', 470, 960, '#ff3b3b', ss(seg(dt, 1.3, 1.6)), 80); });
      break; }
    case 'passport': {
      if (dt < 1.7 || dt >= 4.2) { useSet('room'); place('room', -1.35, 0, -.7, Math.PI / 2); ARM.pose(POSES.sitPhone); ARM.setFace('worry'); phoneLight.intensity = 1.2; phoneLight.position.copy(V('room', -.9, 1.1, -.7));
        const k = eio(u); shoot(VV(V('room', .6, 1.35, .6), V('room', .2, 1.25, .1), k), V('room', -1.3, 1.0, -.7), { t, fov: 40, blur: 14 });
        if (dt < 1.7) O.push(() => phoneCard(() => chat(dt + 3, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Делай, что скажу —\nи будешь при деньгах.' }], [3.2, { text: 'Для начала — селфи\nс паспортом в руке.' }], [3.9, { text: 'Для безопасности.' }]], ''), eo(seg(dt, 0, .4))));
        else O.push(() => phoneCard(() => chat(dt - 4.2 + 5, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Для начала — селфи\nс паспортом в руке.' }], [0, { text: 'Для безопасности.' }], [5.1, { me: 1, img: selfieMsg, ih: 640 }]], ''), 1)); }
      else { const d = dt - 1.7, shut = ss(seg(d, 1.5, 1.6)) * (1 - ss(seg(d, 1.6, 1.9))); setSelfie(); const { p, l } = selfieCam(); shoot(p, l, { t, fov: 50, blur: 6, shake: .8 });
        O.push(() => { cameraUI(t, shut, 'ФОТО', d > 1.7 ? selfieMsg : null); flash(shut * .95); }); }
      break; }
    case 'mistake': { useSet('room'); place('room', -1.35, 0, -.7, Math.PI / 2); ARM.pose(POSES.sitPhone); ARM.setFace('scared'); phoneLight.intensity = 1.2; phoneLight.position.copy(V('room', -.9, 1.1, -.7));
      const k = eio(u); shoot(VV(V('room', .2, 1.25, .1), V('room', -.4, 1.15, -.4), k), V('room', -1.3, 1.1, -.7), { t, fov: 40, blur: 16 });
      O.push(() => { phoneCard(() => chat(9, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Для безопасности.' }], [0, { me: 1, img: selfieMsg, ih: 640, time: '23:53' }], [0, { text: 'Принято 👍' }]], ''), 1, { sc: lerp(.56, .6, ss(seg(dt, 0, .5))) });
        tint('rgba(90,0,0,A)', .45 * ss(seg(dt, .5, .9))); bigText('ОШИБКА №1', 1000, 130, '#ff3a3a', ss(seg(dt, .6, .9)), dt % .6 < .1 ? dt : 0); });
      break; }
    case 'garages': {   // the old garages at dusk; the camera walks backwards in front of me, then drops to the red bundle in the snow
      useSet('garages', 'garages'); const z = lerp(-26, -12.2, Math.min(1, dt / 3.4)), walking = dt < 3.4; place('garages', -.6, 0, z, 0);
      ARM.pose(walking ? { walk: walkPh(z + 26), amp: .9, pitch: .15 } : { pitch: .6, armL: [.1, .15, .3] }); ARM.setFace('worry'); heroPhone(0);
      if (dt < 2.9) shoot(V('garages', -.3 + Math.sin(dt * .8) * .2, 1.25, z + 2.6), V('garages', -.6, 1.0, z), { t, fov: 42, blur: 9 });
      else { const k = eio(seg(dt, 2.9, D)); shoot(VV(V('garages', -.3, 1.25, z + 2.6), V('garages', -1.9, .35, -9.4), k), VV(V('garages', -.6, 1.0, z), V('garages', -2.55, .05, -10.5), k), { t, fov: 40, blur: 16 }); }
      O.push(() => notif(220, 'Сообщения · Куратор', 'Куратор', 'Гаражи на окраине. Третий ряд.', ss(seg(dt, .3, .6)) * (1 - ss(seg(dt, 2.8, 3.2))), '#2a2d33'));
      break; }
    case 'bundle': {   // the bundle in my hand: it shakes
      useSet('garages', 'garages'); place('garages', -2.2, 0, -10.0, -.5); SG.packet.visible = false;
      const tr = Math.sin(t * 41) * .06 + Math.sin(t * 27) * .04; ARM.pose({ armL: [1.25 + tr, .1, 1.0 + tr], armR: [.3, .1, .5], pitch: .65 }); PK.visible = true; heroPhone(0); ARM.setFace('scared');
      ARM.root.updateMatrixWorld(true); const hp = ARM.arms[0].hand.getWorldPosition(new THREE.Vector3());
      shoot(hp.clone().add(new THREE.Vector3(.55, .35, .8).applyAxisAngle(new THREE.Vector3(0, 1, 0), -.5 + u * .4)), hp, { t, fov: 32, blur: 18, shake: 1.6 });
      O.push(() => { tint('rgba(0,0,0,A)', .15); });
      break; }
    case 'paranoia': {
      SG.packet.visible = true;
      if (dt < 3.1) {   // the street: every passer-by looks like a policeman, every car follows me
        useSet('street'); const z = -6 - dt * 1.3; place('street', -1.2, 0, z, Math.PI); ARM.pose({ walk: walkPh(dt * 1.3), amp: .9, yaw: Math.sin(dt * 2.4) * .7, pitch: .05 }); ARM.setFace('scared'); heroPhone(0);
        SS.walkers.forEach(w => { const zz = w.z0 + w.sp * (t - b0(s)) * 1.0; w.p.root.position.z = zz; w.p.root.rotation.y = w.sp > 0 ? 0 : Math.PI; w.p.pose({ walk: walkPh(Math.abs(zz)) + w.ph, amp: .8, yaw: Math.sin(t + w.ph) * .4 }); });
        const pol = SS.police, on = Math.floor(t * 6) % 2; pol.red.material.emissiveIntensity = on ? 4 : .3; pol.blue.material.emissiveIntensity = on ? .3 : 4; pol.pr.intensity = on ? 30 : 0; pol.pb.intensity = on ? 0 : 30;
        shoot(V('street', -1.0 + Math.sin(dt) * .2, 1.3, z - 2.4), V('street', -1.2, 1.05, z), { t, fov: 44, blur: 12 });
        O.push(() => tint('rgba(150,0,0,A)', .08 + .08 * (.5 + .5 * Math.sin(t * 8)))); }
      else if (dt < 4.4) {   // into our yard, to the birch
        useSet('yard'); const d = dt - 3.1, k = Math.min(1, d / 1.2), x = lerp(-1.5, -3.0, k), z = lerp(4.5, -1.5, k); place('yard', x, 0, z, Math.PI + .25);
        ARM.pose({ walk: walkPh(k * 6), amp: .9 * (1 - ss(seg(d, 1.0, 1.3))), pitch: .2 }); ARM.setFace('worry'); heroPhone(0);
        shoot(V('yard', x + .5, 1.6, z + 2.4), V('yard', -3.2, .6, -2), { t, fov: 42, blur: 8 }); }
      else if (dt < 5.0) {   // I squat by the birch and leave it in the snow
        useSet('yard'); const d = dt - 4.4; place('yard', -3.0, 0, -1.35, Math.PI + .25); ARM.pose({ squat: ss(seg(d, 0, .3)), armL: [lerp(.2, 1.3, ss(seg(d, 0, .3))), .1, .3], pitch: .5 }); ARM.setFace('scared'); heroPhone(0);
        PK.visible = d < .4; shoot(V('yard', -.5, 1.3, -2.9), V('yard', -3.0, .4, -1.5), { t, fov: 34, blur: 10 }); }
      else {   // … and take a photo of it
        useSet('yard'); const d = dt - 5.0, shut = ss(seg(d, .9, 1.0)) * (1 - ss(seg(d, 1.0, 1.3))); place('yard', -3.0, 0, -1.2, Math.PI + .25); ARM.root.visible = false;
        shoot(V('yard', -2.9, 1.0, -.95), V('yard', -3.0, .05, -1.62), { t, fov: 46, blur: 8, shake: .7 });
        O.push(() => { focusBox(470, 860, lerp(150, 100, ss(seg(d, .2, .5))), seg(d, .15, .3)); cameraUI(t, shut, 'ФОТО', null); flash(shut * .9); }); }
      if (dt >= 4.6) { const dp = SY.drop || (SY.drop = packetProp(SETS.yard, 1.1)); dp.position.set(-3.0, .07, -1.65); dp.rotation.y = .7; dp.visible = true; }
      break; }
    case 'threat': {   // I type «I won't do it any more» … and he sends my own selfie and my address
      useSet('room'); place('room', -1.35, 0, -.7, Math.PI / 2); ARM.pose(POSES.sitPhone); ARM.setFace(dt < 2.4 ? 'worry' : 'scared'); phoneLight.intensity = 1.2; phoneLight.position.copy(V('room', -.9, 1.1, -.7));
      const k = eio(u); shoot(VV(V('room', .6, 1.3, .4), V('room', -.55, 1.2, -.55), k), V('room', -1.3, 1.12, -.7), { t, fov: 40, blur: 18 });
      const typed = dt < 2.0 ? 'Я больше не буду'.slice(0, Math.floor(clamp((dt - .3) * 9, 0, 16))) : '';
      O.push(() => { const sh = dt > 2.4 ? Math.sin(t * 30) * 4 : 0; g.save(); g.translate(sh, 0); phoneCard(() => chat(dt + 10, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Завтра — 10 адресов.' }], [12.4, { text: '', img: selfieMsg, ih: 560 }], [14.2, { text: 'Мкр. Самал, д. 7, подъезд 2, кв. 34.\nМама дома? 🙂' }]], typed), 1); g.restore();
        if (dt > 2.4) tint('rgba(120,0,0,A)', .16 + .08 * Math.sin(t * 8)); });
      break; }
    case 'noway': { useSet('yard'); place('yard', 300, 0, 0); const k = eio(u); shoot(VV(V('yard', 0, 1.5, 6), V('yard', 0, 1.2, 2), k), V('yard', 0, 9, -16), { t, fov: 44, blur: 4 });
      O.push(() => { tint('rgba(70,0,0,A)', .55); vignette(.8); avatar(470, 560, 130, 'cat'); bigText('ТЕПЕРЬ ТЫ С НАМИ.', 860, 78, '#fff', ss(seg(dt, .1, .4))); bigText('УЙТИ НЕЛЬЗЯ.', 980, 100, '#ff3a3a', ss(seg(dt, .7, 1.0)), dt % .7 < .1 ? dt : 0); });
      break; }
    default: { useSet('room'); shoot(V('room', 0, 2, 3), V('room', 0, 1, 0), { t }); }
  }
  return O;
}

// the choice cards and the selfie, rendered once from the world
function makeSnaps() {
  snap('selfie', 540, 720, () => { setSelfie(); const c = camera.clone(); c.fov = 50; selfieCam(c); return c; });
  snap('cardA', 920, 440, () => {   // А: tell mum — the kitchen, mum's hand on mine, blue lights outside
    useSet('kitchen'); place('kitchen', .55, 0, -.25, -Math.PI / 2 - .4); ARM.pose({ sit: true, seat: .46, armL: [.9, .1, .8], armR: [.9, .1, .8], pitch: .2 }); ARM.setFace('sad'); heroPhone(0); PASS.visible = false;
    const c = camera.clone(); c.fov = 34; c.position.copy(V('kitchen', 1.9, 1.5, 2.2)); c.lookAt(V('kitchen', .2, .9, .2)); return c; });
  snap('cardB', 920, 440, () => {   // Б: go out on the «shift» — alone on the night street, the black car behind
    useSet('street'); place('street', -1.2, 0, -14, Math.PI); ARM.pose({ walk: 1.2, amp: .9, pitch: .1 }); ARM.setFace('worry'); heroPhone(0);
    const car = SETS.street.userData.tail || (SETS.street.userData.tail = carProp(SETS.street, [2.2, 0, -6.5], Math.PI)); car.g.visible = true;
    const c = camera.clone(); c.fov = 38; c.position.copy(V('street', 1.6, 2.4, -20)); c.lookAt(V('street', -.2, .8, -10)); return c; });
  if (SETS.street.userData.tail) SETS.street.userData.tail.g.visible = false; curSet = ''; curLook = '';
}
function cardA(t, x, y, w, h) { if (SNAP.cardA) g.drawImage(SNAP.cardA, x, y, w, h - 0); g.fillStyle = `rgba(40,90,255,${.12 + .1 * Math.sin(t * 9)})`; g.fillRect(x, y, w, h); }
function cardB(t, x, y, w, h) { if (SNAP.cardB) g.drawImage(SNAP.cardB, x, y, w, h); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'РАССКАЗАТЬ МАМЕ И В ПОЛИЦИЮ', '#e8443c', cardA], ['Б', 'ВЫЙТИ НА СМЕНУ', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2);
    g.font = `900 ${txt.length > 22 ? 32 : 38}px Rubik`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.textAlign = 'center'; g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}

// ---------------------------------------------------------------- captions in the reference style: 2–3 words, heavy white, the key word yellow
const CAPY = .735;
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(1.4, (DURS[v.id] ?? 2.5) + .35); if (nx) b = Math.min(b, nx.t - .05); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]); let q = false;
  return ws.map(([w, st], i) => { const o = raw[i] || w, open = /«/.test(o), close = /»/.test(o); if (open) q = true; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/«/g, '')) ? '#ffd23a' : q ? '#8fdcff' : '#ffffff'; if (close) q = false; return { w: o.replace(/[«»]/g, ''), st, col }; }); }
function captions(t) {
  const v = VO.find(v => v.id !== 'v10' && t >= span(v)[0] && t < span(v)[1]); if (!v) return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .12, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 2 || /[.,:!?—…]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .1));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 92; g.font = `900 ${FS}px Rubik`;
  const items = ch.map(i => ws[i]), sp = FS * .28, wd = items.map(x => g.measureText(x.w).width), tot = wd.reduce((p, q) => p + q, 0) + sp * (items.length - 1);
  const sc = Math.min(1, (W - 260) / tot) * (.8 + .2 * pop); g.translate(470, H * CAPY); g.scale(sc, sc); let x = -tot / 2;
  items.forEach((it, j) => { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.lineWidth = 16; g.strokeStyle = '#0a0a10'; g.strokeText(it.w, x, 0); g.shadowColor = 'transparent'; g.fillStyle = it.col; g.fillText(it.w, x, 0); x += wd[j] + sp; });
  g.restore();
}
const VO10 = () => VO.find(v => v.id === 'v10');
const OPTB = () => { const w = WORDS.v10 || []; const i = w.findIndex((x, j) => j > 0 && /^Вариант/.test(x[0])); return i > 0 ? w[i][1] : 2.3; };

// ---------------------------------------------------------------- frame
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < T.choice) { const O = shot(t); post.composer.render(); O.forEach(f => { g.save(); f(); g.restore(); }); }
  else { renderer.setRenderTarget(null); renderer.setClearColor('#000'); renderer.clear(); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (t < .25) { g.fillStyle = `rgba(0,0,0,${1 - t / .25})`; g.fillRect(0, 0, W, H); }
  for (const c of CUTS()) { const d = t - c; if (d > -.06 && d < .1) { g.fillStyle = `rgba(255,255,255,${.22 * (1 - Math.abs(d - .02) / .08)})`; g.fillRect(0, 0, W, H); } }   // a white flick on each cut, like a whip-pan
  if (t >= T.choice) choice2(t); else captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = [...BEATS.slice(1).map(([, n]) => b0(n)), b0('shoes') + 1.8, b0('mom') + 1.5, b0('passport') + 1.7, b0('passport') + 4.2, b0('paranoia') + 3.1, b0('paranoia') + 5.0, b0('window') + 1.5]); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('hook', .35), type: 'pop' }, { t: at('hook', .4), type: 'sting' }, { t: at('hook', 1.6), type: 'hit' });
  ev.push({ t: at('intro', 3.0), type: 'sting' }); for (const o of [.3, 2.1, 3.6]) ev.push({ t: at('offer', o), type: 'pop' }); ev.push({ t: at('think', 1.3), type: 'hit' });
  for (const o of [.2, 1.3, 2.4]) ev.push({ t: at('curator', o), type: 'pop' }); ev.push({ t: at('curator', 2.9), type: 'sting' }); ev.push({ t: at('passport', .2), type: 'pop' }); ev.push({ t: at('passport', .9), type: 'pop' }); ev.push({ t: at('passport', 3.2), type: 'click' }); ev.push({ t: at('passport', 4.3), type: 'pop' });
  ev.push({ t: at('mistake', .6), type: 'hit' }); ev.push({ t: at('garages', .3), type: 'pop' }); ev.push({ t: at('garages', 0), type: 'steps', d: 3.4, slow: 1 }); ev.push({ t: at('bundle', 0), type: 'heart', d: b1('paranoia') - b0('bundle') });
  ev.push({ t: at('paranoia', 0), type: 'steps', d: 3.0 }); ev.push({ t: at('paranoia', 3.1), type: 'steps', d: 1.2, slow: 1 }); ev.push({ t: at('paranoia', 5.9), type: 'click' }); ev.push({ t: at('paid', .3), type: 'pop' }); for (const o of [.2, .8, 2.2]) ev.push({ t: at('easy', o), type: 'pop' });
  for (let x = at('threat', .3); x < at('threat', 2.0); x += .11) ev.push({ t: x, type: 'click' }); ev.push({ t: at('threat', 2.4), type: 'sting' }); ev.push({ t: at('threat', 2.5), type: 'heart', d: b1('noway') - at('threat', 2.5) }); ev.push({ t: at('threat', 4.2), type: 'pop' });
  ev.push({ t: at('noway', .8), type: 'hit' }); ev.push({ t: at('window', 1.5), type: 'creak', d: .8 }); ev.push({ t: at('window', 2.0), type: 'sting' });
  for (const c of CUTS()) ev.push({ t: c - .12, type: 'whoosh' });
  return ev;
}
function events() {
  const ev = epEvents();
  ev.push({ t: VO10().t, type: 'pop' }, { t: VO10().t + OPTB(), type: 'pop' });
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [k, v] of Object.entries(BT)) ev.push({ t: v.t0, type: 'cue', name: k });
  return ev.sort((a, b) => a.t - b.t);
}
await document.fonts.load('900 96px Rubik'); await document.fonts.load('700 40px Rubik'); await document.fonts.load('600 40px Inter');
makeSnaps();
window.render = render; window.DUR = DUR; window.EV = events(); window.DBG = { camera, post, SETS, ARM, scene, THREE, shoot, V };
window.SUBS_CUES = VO.filter(v => v.id !== 'v10').map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
render(+(QS.get('t') ?? 5)); window.READY = true;
