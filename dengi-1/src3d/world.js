// «Лёгкие деньги» — the 3D toy world: snowy panel-block district, garages, a school class, a bedroom, a kitchen, a night street.
// Stylized miniature look: soft shapes, rich colours, round white-headed characters with dot eyes. All procedural (no downloaded models).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const TAU = Math.PI * 2;
const hsh = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ------------------------------------------------------------------ helpers
export function cvTex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); draw(q, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  t.userData.canvas = c; return t;
}
const MATS = {};
export const M = (col, o = {}) => { const k = JSON.stringify([col, o]); if (o.map || o.emissiveMap) return new THREE.MeshStandardMaterial({ color: col, roughness: o.r ?? .7, metalness: o.m ?? 0, ...o.x, ...(o.map ? { map: o.map } : {}), ...(o.emissiveMap ? { emissiveMap: o.emissiveMap } : {}) });
  return MATS[k] || (MATS[k] = new THREE.MeshStandardMaterial({ color: col, roughness: o.r ?? .7, metalness: o.m ?? 0, ...o.x })); };
export const EM = (col, k = 1) => new THREE.MeshStandardMaterial({ color: '#000', emissive: col, emissiveIntensity: k, roughness: 1 });
export function mesh(geo, mat, p, parent, o = {}) {
  const m = new THREE.Mesh(geo, mat); if (p) m.position.set(p[0], p[1], p[2]); if (o.rot) m.rotation.set(o.rot[0], o.rot[1], o.rot[2]); if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]);
  m.castShadow = o.cast ?? true; m.receiveShadow = o.recv ?? true; parent.add(m); return m;
}
export const box = (w, h, d, mat, p, parent, o) => mesh(new THREE.BoxGeometry(w, h, d), mat, p, parent, o);
export const rbox = (w, h, d, r, mat, p, parent, o) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3)), mat, p, parent, o);
export const cyl = (r1, r2, h, mat, p, parent, o = {}) => mesh(new THREE.CylinderGeometry(r1, r2, h, o.seg || 20), mat, p, parent, o);
export const sph = (r, mat, p, parent, o = {}) => mesh(new THREE.SphereGeometry(r, o.seg || 28, o.seg ? o.seg / 2 : 18), mat, p, parent, o);
const cap = (r, len, mat, p, parent, o) => mesh(new THREE.CapsuleGeometry(r, len, 6, 16), mat, p, parent, o);
const grp = (parent, p = [0, 0, 0], rotY = 0) => { const g = new THREE.Group(); g.position.set(p[0], p[1], p[2]); g.rotation.y = rotY; parent.add(g); return g; };

// ------------------------------------------------------------------ textures
const SNOW = cvTex(512, 512, (q, w, h) => { q.fillStyle = '#eef3fb'; q.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const x = hsh(i) * w, y = hsh(i + 9) * h, r = 1 + hsh(i + 3) * 5; q.fillStyle = `rgba(${170 + hsh(i + 5) * 60},${190 + hsh(i + 6) * 50},235,${.08 + hsh(i + 7) * .12})`; q.beginPath(); q.arc(x, y, r, 0, TAU); q.fill(); } }, [8, 8]);
const snowMat = M('#ffffff', { r: .9, map: SNOW });
function facadeTex(floors, bays, seed, lit = .3, night = false) {
  return cvTex(bays * 64, floors * 64, (q, w, h) => {
    q.fillStyle = '#e9e1d6'; q.fillRect(0, 0, w, h);
    for (let f = 0; f < floors; f++) for (let b = 0; b < bays; b++) {   // panels with seams, a window in each, some lit warm
      const x = b * 64, y = f * 64; q.fillStyle = (b + f) % 3 ? '#e4dbcf' : '#ddd3c6'; q.fillRect(x + 1, y + 1, 62, 62);
      q.strokeStyle = 'rgba(120,100,90,.35)'; q.lineWidth = 2; q.strokeRect(x + 1, y + 1, 62, 62);
      const on = hsh(seed * 31 + f * 7 + b * 13) < lit; q.fillStyle = on ? (hsh(f + b * 3 + seed) < .5 ? '#ffcf7a' : '#ffe2a8') : (night ? '#1c2440' : '#5d7da8');
      q.fillRect(x + 14, y + 12, 36, 38); q.fillStyle = 'rgba(255,255,255,.75)'; q.fillRect(x + 31, y + 12, 3, 38); q.fillRect(x + 14, y + 28, 36, 3);
      q.fillStyle = 'rgba(90,70,60,.6)'; q.fillRect(x + 12, y + 50, 40, 4);
    }
    const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(60,40,30,.18)'); q.fillStyle = gr; q.fillRect(0, 0, w, h);
  });
}
const GARAGE = ['#3f8f8c', '#2f6f9a', '#8a4a3a', '#5a7a4a', '#3a7aa0', '#9a6a3a'];
function garageTex(col, seed) {
  return cvTex(256, 256, (q, w, h) => {
    q.fillStyle = col; q.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 10) { q.fillStyle = 'rgba(0,0,0,.12)'; q.fillRect(x, 0, 3, h); q.fillStyle = 'rgba(255,255,255,.07)'; q.fillRect(x + 4, 0, 2, h); }
    q.strokeStyle = 'rgba(0,0,0,.4)'; q.lineWidth = 4; q.strokeRect(24, 30, w - 48, h - 30); q.beginPath(); q.moveTo(w / 2, 30); q.lineTo(w / 2, h); q.stroke();
    for (let i = 0; i < 14; i++) { const x = hsh(seed + i) * w, y = 60 + hsh(seed + i * 3) * (h - 60), r = 6 + hsh(seed + i * 5) * 22; const gr = q.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(150,70,30,.7)'); gr.addColorStop(1, 'rgba(150,70,30,0)'); q.fillStyle = gr; q.fillRect(x - r, y - r, 2 * r, 2 * r); }
    q.fillStyle = 'rgba(120,60,30,.55)'; q.fillRect(0, h - 18, w, 18);
  });
}
const BIRCH = cvTex(64, 256, (q, w, h) => { q.fillStyle = '#f2efe8'; q.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { q.fillStyle = '#222'; q.fillRect(hsh(i) * w - 6, hsh(i + 4) * h, 6 + hsh(i + 2) * 22, 2 + hsh(i + 7) * 4); } });
const WOOD = cvTex(256, 256, (q, w, h) => { q.fillStyle = '#b07a4e'; q.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { q.fillStyle = y % 64 ? '#a8714a' : '#b9835a'; q.fillRect(0, y, w, 30); q.fillStyle = 'rgba(60,30,10,.35)'; q.fillRect(0, y + 30, w, 2); } for (let i = 0; i < 60; i++) { q.strokeStyle = 'rgba(80,40,20,.15)'; q.beginPath(); const y = hsh(i) * h; q.moveTo(0, y); q.bezierCurveTo(w * .3, y + 4, w * .6, y - 4, w, y + 2); q.stroke(); } }, [4, 4]);

// ------------------------------------------------------------------ characters: round white ball head, dot eyes, simple body
const HEAD = '#f6f2ec';
function faceDraw(q, w, h, e) {
  q.fillStyle = HEAD; q.fillRect(0, 0, w, h);
  const cx = w * .25, cy = h * .5, ex = 33, ey = cy - 4, INKC = '#1b1820';
  const eye = (x, sy) => { q.fillStyle = INKC; q.beginPath(); q.ellipse(x, ey, 12, 16 * sy, 0, 0, TAU); q.fill(); if (sy > .3) { q.fillStyle = '#fff'; q.beginPath(); q.arc(x + 4, ey - 6 * sy, 4.2, 0, TAU); q.fill(); } };
  const big = e === 'shock' || e === 'scared' ? 1.25 : 1, shut = e === 'happy' ? .2 : e === 'tired' ? .45 : 1;
  if (e === 'happy') { q.strokeStyle = INKC; q.lineWidth = 5; q.lineCap = 'round'; for (const s of [-1, 1]) { q.beginPath(); q.arc(cx + s * ex, ey + 4, 9, Math.PI * 1.1, Math.PI * 1.9); q.stroke(); } }
  else for (const s of [-1, 1]) { q.save(); q.translate(cx + s * ex, ey); q.scale(big, big); q.translate(-(cx + s * ex), -ey); eye(cx + s * ex, shut); q.restore(); }
  q.strokeStyle = INKC; q.lineWidth = 6; q.lineCap = 'round';
  const brow = { neutral: [0, 0], worry: [-.35, 4], scared: [-.45, 8], shock: [0, 12], sad: [-.4, 2], tired: [.15, 0], happy: [0, 6], angry: [.45, -2], smirk: [-.1, 3] }[e] || [0, 0];
  for (const s of [-1, 1]) { q.save(); q.translate(cx + s * ex, ey - 30 - brow[1]); q.rotate(-s * brow[0]); q.beginPath(); q.moveTo(-12, 0); q.lineTo(12, 0); q.stroke(); q.restore(); }
  q.fillStyle = 'rgba(255,120,130,.35)'; for (const s of [-1, 1]) { q.beginPath(); q.ellipse(cx + s * 46, cy + 14, 10, 6, 0, 0, TAU); q.fill(); }
  const my = cy + 30; q.lineWidth = 4.5;
  if (e === 'happy' || e === 'smirk') { q.beginPath(); q.arc(cx, my - 8, 12, Math.PI * .2, Math.PI * .8); q.stroke(); }
  else if (e === 'shock' || e === 'scared') { q.fillStyle = '#3a1a22'; q.beginPath(); q.ellipse(cx, my, e === 'shock' ? 9 : 7, e === 'shock' ? 12 : 8, 0, 0, TAU); q.fill(); }
  else if (e === 'sad' || e === 'worry' || e === 'tired') { q.beginPath(); q.arc(cx, my + 10, 10, Math.PI * 1.2, Math.PI * 1.8); q.stroke(); }
  else { q.beginPath(); q.moveTo(cx - 8, my); q.lineTo(cx + 8, my); q.stroke(); }
}
export function person(o = {}) {
  const root = new THREE.Group(), S = o.scale || 1; root.scale.setScalar(S);
  const body = M(o.body || '#2a2a30', { r: .85 }), pants = M(o.pants || '#3b4f72', { r: .9 }), skin = M(HEAD, { r: .55 });
  const hips = grp(root, [0, .62, 0]);
  const torso = grp(hips, [0, 0, 0]);
  cap(o.fem ? .16 : .17, .26, body, [0, .26, 0], torso, { s: [1, 1, .82] });
  if (o.hood) mesh(new THREE.TorusGeometry(.12, .05, 10, 20), body, [0, .49, -.06], torso, { rot: [1.25, 0, 0] });
  if (o.skirt) cyl(.15, .24, .3, M(o.skirt), [0, -.05, 0], torso);
  const head = grp(torso, [0, .66, 0]);
  const fc = document.createElement('canvas'); fc.width = 512; fc.height = 256; const ftex = new THREE.CanvasTexture(fc); ftex.colorSpace = THREE.SRGBColorSpace; ftex.anisotropy = 8;
  const headM = new THREE.MeshStandardMaterial({ map: ftex, roughness: .5 });
  sph(.2, headM, [0, 0, 0], head, { seg: 40 }); cyl(.05, .06, .08, skin, [0, -.2, 0], head);
  let cur = ''; const setFace = e => { if (e === cur) return; cur = e; faceDraw(fc.getContext('2d'), 512, 256, e); ftex.needsUpdate = true; }; setFace(o.face || 'neutral');
  const HC = M(o.hair || '#1b1b22', { r: .8 });
  const capGeo = (r, tl) => new THREE.SphereGeometry(r, 32, 16, 0, TAU, 0, tl);
  if (o.style === 'cap') { mesh(capGeo(.208, 1.25), M(o.capCol || '#c23b3b'), [0, .01, 0], head); mesh(new THREE.CylinderGeometry(.14, .14, .015, 24, 1, false, -Math.PI / 2 - .9, 1.8), M(o.capCol || '#c23b3b'), [0, .07, .12], head); }
  else if (o.style !== 'bald') {
    const hc = mesh(capGeo(.212, o.style === 'long' || o.style === 'bun' ? 1.5 : 1.15), HC, [0, .005, -.01], head); hc.rotation.x = -.35;
    if (o.style === 'messy') for (let i = 0; i < 7; i++) { const a = -1 + i * .33; mesh(new THREE.ConeGeometry(.05, .1, 8), HC, [Math.sin(a) * .14, .15 + Math.cos(a * 2) * .015, .09 + Math.cos(a) * .03], head, { rot: [1.5 + hsh(i) * .3, 0, -a * .6] }); }
    if (o.style === 'bun') sph(.09, HC, [0, .16, -.14], head);
    if (o.style === 'long') { mesh(new THREE.CylinderGeometry(.2, .22, .34, 24, 1, true, Math.PI * .6, Math.PI * .8), HC, [0, -.14, -.02], head, { rot: [0, Math.PI, 0] }); }
  }
  if (o.glasses) for (const s of [-1, 1]) mesh(new THREE.TorusGeometry(.045, .008, 6, 16), M('#222'), [s * .07, .0, .19], head);
  const legs = [-1, 1].map(s => { const hip = grp(hips, [s * .085, 0, 0]); cap(.072, .2, pants, [0, -.15, 0], hip); const knee = grp(hip, [0, -.3, 0]); cap(.066, .18, pants, [0, -.13, 0], knee);
    const shoe = rbox(.13, .085, .22, .035, M(o.shoe || '#f3f3f0', { r: .6 }), [0, -.29, .035], knee);
    if (o.tape) { rbox(.14, .07, .05, .012, M('#b4bac2', { r: .25, m: .35 }), [0, -.29, .1], knee); rbox(.14, .07, .03, .01, M('#a2a8b0', { r: .25, m: .35 }), [0, -.29, .055], knee, { rot: [0, 0, .25] }); }
    return { hip, knee, shoe }; });
  const arms = [-1, 1].map(s => { const sh = grp(torso, [s * .2, .42, 0]); cap(.058, .14, body, [0, -.11, 0], sh); const el = grp(sh, [0, -.23, 0]); cap(.054, .12, body, [0, -.09, 0], el);
    const hand = grp(el, [0, -.21, 0]); sph(.062, skin, [0, 0, 0], hand); return { sh, el, hand }; });
  const P = { root, hips, torso, head, legs, arms, setFace, S };
  P.pose = (p = {}) => pose(P, p); P.pose({}); return P;
}
// p: walk (phase, radians), amp, sit, seat, squat (0..1), armL/armR = [forward raise, outward splay, elbow bend forward], lean (+ = forward), yaw/pitch/roll (head), twist, bob
function pose(P, p) {
  const { hips, torso, head, legs, arms } = P; let hy = .62, lean = p.lean || 0;
  const LA = (p.armL || [0, .12, .15]).slice(), RA = (p.armR || [0, .12, .15]).slice();
  let fw = [0, 0], kn = [0, 0];   // hip forward angle, knee bend (per leg)
  if (p.walk != null) { const a = p.amp ?? 1, ph = p.walk; fw = [Math.sin(ph) * .5 * a, -Math.sin(ph) * .5 * a]; kn = [Math.max(0, -Math.cos(ph)) * .8 * a + .1 * a, Math.max(0, Math.cos(ph)) * .8 * a + .1 * a]; hy += (Math.abs(Math.cos(ph)) - 1) * .02 * a;
    if (!p.armL) LA[0] = -Math.sin(ph) * .5 * a; if (!p.armR) RA[0] = Math.sin(ph) * .5 * a; }
  if (p.sit) { hy = p.seat ?? .46; fw = [1.55, 1.55]; kn = [1.55, 1.55]; }
  if (p.squat) { const k = p.squat; hy = lerp(.62, .3, k); fw = [1.9 * k, 1.6 * k]; kn = [2.4 * k, 2.1 * k]; lean += .4 * k; }
  if (p.legs) { fw = p.legs[0]; kn = p.legs[1]; }
  hips.position.y = hy + (p.bob || 0); torso.rotation.set(lean, p.twist || 0, p.side || 0);
  legs.forEach((l, i) => { l.hip.rotation.set(-fw[i], 0, p.sit ? (i ? -.06 : .06) : 0); l.knee.rotation.x = kn[i]; });
  [LA, RA].forEach((a, i) => { arms[i].sh.rotation.set(-a[0], 0, (i ? 1 : -1) * a[1], 'XZY'); arms[i].el.rotation.x = -(a[2] ?? 0); });
  head.rotation.set(p.pitch || 0, p.yaw || 0, p.roll || 0);
}
const lerp = (a, b, k) => a + (b - a) * k;

// ------------------------------------------------------------------ props
export function phoneProp(parent, glow = '#bfe0ff') {
  const g = grp(parent); rbox(.08, .16, .012, .012, M('#16161a', { r: .3, m: .3 }), [0, 0, 0], g);
  const sc = cvTex(256, 512, (q, w, h) => { const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a4a6a'); gr.addColorStop(1, '#10202e'); q.fillStyle = gr; q.fillRect(0, 0, w, h); q.fillStyle = '#1f2c3a'; for (let i = 0; i < 4; i++) { q.beginPath(); q.roundRect(20 + (i % 2) * 60, 120 + i * 90, 160, 60, 20); q.fill(); } });
  const scr = mesh(new THREE.PlaneGeometry(.07, .148), new THREE.MeshStandardMaterial({ map: sc, emissive: '#fff', emissiveMap: sc, emissiveIntensity: 1.4 }), [0, 0, .0065], g, { cast: false });
  return { g, scr, tex: sc };
}
export function packetProp(parent, s = 1) {   // the tiny red bundle wrapped in tape (no labels, no contents shown)
  const g = grp(parent); g.scale.setScalar(s);
  rbox(.07, .035, .05, .014, M('#d4202a', { r: .35, x: { emissive: '#400', emissiveIntensity: .4 } }), [0, 0, 0], g);
  for (const z of [-.012, .012]) rbox(.074, .037, .008, .004, M('#b8b0a0', { r: .5 }), [0, 0, z], g);
  return g;
}
export function passportProp(parent) {   // an open booklet, fictional data page drawn by the caller's canvas
  const g = grp(parent);
  const page = cvTex(360, 250, (q, w, h) => { q.fillStyle = '#e8efe6'; q.fillRect(0, 0, w, h); q.strokeStyle = 'rgba(80,140,120,.25)'; for (let i = 0; i < 30; i++) { q.beginPath(); q.arc(w / 2, h / 2, 20 + i * 8, 0, TAU); q.stroke(); }
    q.fillStyle = '#c9d6e6'; q.fillRect(18, 50, 90, 120); q.fillStyle = HEAD; q.beginPath(); q.arc(63, 100, 26, 0, TAU); q.fill(); q.fillStyle = '#1b1b22'; q.beginPath(); q.arc(63, 92, 27, Math.PI, TAU); q.fill(); q.fillStyle = '#2a2a30'; q.fillRect(33, 128, 60, 42);
    q.fillStyle = '#1a2a3a'; q.font = '700 18px Inter'; q.fillText('ТЕМИРОВ', 124, 70); q.fillText('АРМАН', 124, 98); q.font = '500 15px Inter'; q.fillText('12.03.2010', 124, 126); q.fillText('ҚАЗАҚСТАН', 124, 150);
    q.font = '600 13px monospace'; q.fillText('P<KAZTEMIROV<<ARMAN<<<<<<<<<<<<<<<<', 14, 205); q.fillText('N0000000<0KAZ1003127M3001017<<<<<<', 14, 228); });
  rbox(.2, .14, .006, .004, M('#244a6a', { r: .6 }), [-.1, 0, -.004], g, { rot: [0, .25, 0] });
  mesh(new THREE.PlaneGeometry(.19, .132), new THREE.MeshStandardMaterial({ map: page, roughness: .6 }), [.0, 0, .002], g, { cast: false });
  rbox(.2, .14, .004, .002, M('#244a6a', { r: .6 }), [0, 0, -.002], g);
  return g;
}
export function carProp(parent, p, rotY = 0) {
  const g = grp(parent, p, rotY), paint = M('#101216', { r: .25, m: .6 }), glass = M('#05070c', { r: .08, m: .9 });
  rbox(1.8, .55, 4.2, .2, paint, [0, .55, 0], g); rbox(1.6, .5, 2.2, .22, glass, [0, 1.02, -.2], g); rbox(1.62, .08, 2.25, .04, paint, [0, 1.28, -.2], g);
  for (const sx of [-1, 1]) for (const sz of [-1.35, 1.35]) { cyl(.36, .36, .26, M('#0a0a0a', { r: .9 }), [sx * .82, .36, sz], g, { rot: [0, 0, Math.PI / 2] }); cyl(.2, .2, .27, M('#555', { m: .8, r: .3 }), [sx * .83, .36, sz], g, { rot: [0, 0, Math.PI / 2] }); }
  const hl = []; for (const sx of [-.6, .6]) { hl.push(rbox(.36, .12, .06, .03, EM('#fff2d0', 3), [sx, .65, 2.1], g, { cast: false })); rbox(.34, .1, .05, .02, EM('#ff1a1a', 1.5), [sx, .7, -2.1], g, { cast: false }); }
  rbox(.4, .14, .02, .01, M('#e8e8e8'), [0, .42, 2.11], g);
  const beam = new THREE.SpotLight('#fff0d0', 0, 14, .5, .5, 1.2); beam.position.set(0, .7, 2.2); beam.target.position.set(0, 0, 9); g.add(beam, beam.target);
  return { g, hl, beam };
}
function birch(parent, p, h = 6, seed = 1) {
  const g = grp(parent, p); const mat = M('#ffffff', { r: .8, map: BIRCH });
  cyl(.11, .16, h, mat, [0, h / 2, 0], g, { seg: 14 });
  for (let i = 0; i < 9; i++) { const y = h * (.45 + i * .06), a = hsh(seed + i) * TAU, L = 1.2 + hsh(seed + i * 2) * 1.4; const b = cyl(.02, .05, L, M('#3a2e2a', { r: .9 }), [Math.cos(a) * L * .35, y + L * .3, Math.sin(a) * L * .35], g, { seg: 6 }); b.rotation.set(Math.sin(a) * .9, 0, -Math.cos(a) * .9);
    sph(.13, snowMat, [Math.cos(a) * L * .55, y + L * .5, Math.sin(a) * L * .55], g, { s: [1.4, .35, 1.4], seg: 10 }); }
  return g;
}
function lamp(parent, p, k = 6, col = '#ffc27a') {
  const g = grp(parent, p); cyl(.06, .08, 4.2, M('#3b4048', { m: .5, r: .4 }), [0, 2.1, 0], g, { seg: 10 }); rbox(.5, .1, .25, .04, M('#3b4048', { m: .5 }), [.2, 4.2, 0], g); box(.36, .03, .18, EM(col, 3), [.25, 4.14, 0], g, { cast: false });
  const L = new THREE.SpotLight(col, k * 6, 16, 1.0, .6, 1.4); L.position.set(.25, 4.0, 0); L.target.position.set(.4, 0, 0); g.add(L, L.target);
  const pool = mesh(new THREE.CircleGeometry(2.2, 32), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .16, depthWrite: false }), [.3, .03, 0], g, { rot: [-Math.PI / 2, 0, 0], cast: false, recv: false }); return g;
}
function bench(parent, p, rotY = 0) { const g = grp(parent, p, rotY); for (let i = 0; i < 3; i++) box(1.6, .05, .12, M('#7a4a2e'), [0, .45, -.15 + i * .15], g); for (let i = 0; i < 2; i++) box(1.6, .1, .04, M('#7a4a2e'), [0, .7 + i * .14, -.25], g); for (const x of [-.7, .7]) box(.06, .45, .4, M('#2a2a2e', { m: .5 }), [x, .22, 0], g); box(1.62, .06, .45, snowMat, [0, .5, 0], g); }
export function panelBlock(parent, p, floors = 9, bays = 10, rotY = 0, seed = 1, lit = .3, night = false) {
  const g = grp(parent, p, rotY), Wd = bays * 1.6, Hd = floors * 1.4, D = 6;
  const ft = facadeTex(floors, bays, seed, lit, night), side = M('#e4dbcf', { r: .9 });
  const fm = new THREE.MeshStandardMaterial({ map: ft, roughness: .85, emissive: '#fff', emissiveMap: ft, emissiveIntensity: night ? .55 : .05 });
  box(Wd, Hd, D, [side, side, M('#8a8580'), side, fm, side], [0, Hd / 2, 0], g);
  box(Wd + .2, .25, D + .2, M('#6a6460'), [0, Hd + .12, 0], g); box(Wd, .2, D, snowMat, [0, Hd + .3, 0], g);
  for (let b = 1; b < bays; b += 3) { box(1.4, 2.4, .1, M('#4a3a30'), [-Wd / 2 + b * 1.6 + .8, 1.2, D / 2 + .05], g); box(2, .15, 1.2, M('#bdb6aa'), [-Wd / 2 + b * 1.6 + .8, 2.7, D / 2 + .6], g); box(2, .1, 1.2, snowMat, [-Wd / 2 + b * 1.6 + .8, 2.82, D / 2 + .6], g);
    box(.25, .12, .08, EM('#ffd9a0', 2), [-Wd / 2 + b * 1.6 + .8, 2.55, D / 2 + .12], g, { cast: false }); }
  return g;
}
function snowGround(parent, w, d, p = [0, 0, 0]) {
  const geo = new THREE.PlaneGeometry(w, d, 48, 48); const pa = geo.attributes.position;
  for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, (Math.sin(x * .7 + y * .3) * .04 + Math.sin(x * 2.3 - y * 1.7) * .02)); }
  geo.computeVertexNormals(); const m = mesh(geo, snowMat, p, parent, { rot: [-Math.PI / 2, 0, 0], cast: false }); return m;
}
function drift(parent, p, s) { sph(1, snowMat, p, parent, { s, seg: 16, cast: false }); }
function footprints(parent, x0, z0, x1, z1, n = 14) {
  const mat = new THREE.MeshStandardMaterial({ color: '#b9c6dc', roughness: 1, transparent: true, opacity: .7 });
  for (let i = 0; i < n; i++) { const k = i / n, x = lerp(x0, x1, k) + (i % 2 ? .12 : -.12), z = lerp(z0, z1, k); mesh(new THREE.CircleGeometry(.07, 10), mat, [x, .02, z], parent, { rot: [-Math.PI / 2, 0, 0], s: [1, 1.7, 1], cast: false }); }
}

// ------------------------------------------------------------------ the sets (each in its own corner of the world; one visible at a time)
export function buildWorld(scene) {
  const SETS = {};
  // ===== YARD: snowy courtyard between panel blocks, a birch, a bench, the entrance, the black car (night or dusk)
  { const g = grp(scene, [0, 0, 0]); SETS.yard = g;
    snowGround(g, 120, 120);
    panelBlock(g, [0, 0, -16], 9, 12, 0, 3, .45, true); panelBlock(g, [-19, 0, 2], 9, 10, Math.PI / 2, 5, .35, true); panelBlock(g, [20, 0, 4], 9, 10, -Math.PI / 2, 7, .3, true);
    panelBlock(g, [0, 0, 26], 9, 12, Math.PI, 9, .3, true);
    birch(g, [-3.2, 0, -2], 7, 3); birch(g, [6, 0, 5], 6.2, 8); birch(g, [-8, 0, 7], 6.6, 12);
    bench(g, [-1.4, 0, -1.2], .2); lamp(g, [7.5, 0, -6.5], 4); lamp(g, [-9, 0, -4], 4); lamp(g, [8, 0, 10], 4);
    const car = carProp(g, [2.6, 0, -5.2], Math.PI - .12); g.userData.car = car;
    for (let i = 0; i < 8; i++) drift(g, [-14 + hsh(i) * 28, 0, -10 + hsh(i + 4) * 20], [1 + hsh(i + 1) * 2, .25 + hsh(i + 2) * .3, .8 + hsh(i + 3) * 1.5]);
    footprints(g, -1, 9, -3, -1.4, 20); footprints(g, 1.5, -12.2, 2.3, 3, 18);
    for (let i = 0; i < 4; i++) carProp(g, [-12 + i * 3.2, 0, 14], 0).g.children.forEach(c => { if (c.material === M('#101216', { r: .25, m: .6 })) c.material = M(['#8a2a2a', '#3a5a8a', '#c8c8c0', '#4a6a4a'][i], { r: .3, m: .5 }); });
  }
  // ===== GARAGES: a snowy lane between rows of rusty garages at dusk, panel blocks behind
  { const g = grp(scene, [300, 0, 0]); SETS.garages = g;
    snowGround(g, 140, 140);
    for (let row = 0; row < 2; row++) for (let i = 0; i < 12; i++) { const x = row ? 4.2 : -4.2, z = -i * 3.4, col = GARAGE[(i * 3 + row * 5) % GARAGE.length];
      const gg = grp(g, [x, 0, z], row ? -Math.PI / 2 : Math.PI / 2); const t = garageTex(col, i * 7 + row);
      box(3.3, 2.5, 6, [M(col, { r: .6, m: .3 }), M(col, { r: .6, m: .3 }), M('#555'), M('#555'), new THREE.MeshStandardMaterial({ map: t, roughness: .55, metalness: .35 }), M(col)], [0, 1.25, -3], gg);
      box(3.5, .12, 6.3, M('#6a5a50', { m: .3 }), [0, 2.56, -3], gg); box(3.4, .22, 6.2, snowMat, [0, 2.72, -3], gg); drift(gg, [0, 0, .5], [1.4, .25, .7]); }
    panelBlock(g, [0, 0, -56], 9, 14, 0, 11, .4, false); panelBlock(g, [-24, 0, -40], 9, 10, Math.PI / 2, 13, .4, false); panelBlock(g, [24, 0, -44], 9, 10, -Math.PI / 2, 15, .4, false);
    footprints(g, 0, 4, -.3, -30, 40); lamp(g, [-2.6, 0, -18], 5);
    const pk = packetProp(g, 1.1); pk.position.set(-2.55, .07, -10.5); pk.rotation.y = .4; g.userData.packet = pk;
    birch(g, [10, 0, -6], 6, 21); birch(g, [-11, 0, -14], 6.5, 27);
  }
  // ===== STREET: a night avenue with passers-by, lamps, shop windows, a police car with lights far away
  { const g = grp(scene, [600, 0, 0]); SETS.street = g;
    snowGround(g, 160, 160); box(9, .05, 200, M('#3a3e48', { r: .9 }), [4.5, .02, -60], g, { cast: false }); box(4, .14, 200, M('#a8acb4', { r: .9 }), [-1.8, .07, -60], g, { cast: false });
    for (let i = 0; i < 12; i++) box(.2, .01, 2, EM('#ddd', .4), [4.5, .05, -i * 6], g, { cast: false });
    for (let i = 0; i < 5; i++) panelBlock(g, [-8, 0, -i * 22], 7, 12, Math.PI / 2, 17 + i, .5, true);
    for (let i = 0; i < 4; i++) { box(.1, 2.2, 3.2, EM(['#ffcf8a', '#9ad8ff', '#ffb0c8', '#c8ff9a'][i], .9), [-4.9, 1.3, -6 - i * 9], g, { cast: false }); }
    for (let i = 0; i < 8; i++) lamp(g, [.3, 0, -i * 10], 7);
    const pc = carProp(g, [6.5, 0, -40], 0); pc.g.children[0].material = M('#e8ecf0', { r: .3, m: .3 }); const bar = grp(pc.g, [0, 1.38, -.2]); const red = rbox(.5, .1, .2, .04, EM('#ff2030', 3), [-.28, 0, 0], bar), blue = rbox(.5, .1, .2, .04, EM('#2a6aff', 3), [.28, 0, 0], bar);
    rbox(1.82, .12, 3.4, .04, M('#2a5ad8'), [0, .7, 0], pc.g); const pr = new THREE.PointLight('#ff2030', 0, 18, 1.5); pr.position.set(-1, 2.5, -40); const pb = new THREE.PointLight('#2a6aff', 0, 18, 1.5); pb.position.set(7, 2.5, -40); g.add(pr, pb);
    g.userData.police = { red, blue, pr, pb };
    const cols = ['#3a3a48', '#5a2a2a', '#2a4a5a', '#4a3a2a', '#2a2a2a', '#5a4a6a', '#6a5a3a', '#2a3a4a'];
    g.userData.walkers = []; for (let i = 0; i < 16; i++) { const p = person({ body: cols[i % 8], pants: '#2a2a32', style: ['short', 'cap', 'bun', 'long', 'short', 'bald'][i % 6], hair: ['#2a1a12', '#1b1b22', '#5a3a26'][i % 3], capCol: '#3a3a3a', fem: i % 6 === 2 || i % 6 === 3, face: i % 4 ? 'neutral' : 'tired' });
      p.root.position.set(-2.8 + hsh(i) * 2.2, 0, -hsh(i + 5) * 70); g.add(p.root); g.userData.walkers.push({ p, x: p.root.position.x, z0: p.root.position.z, sp: (i % 2 ? 1 : -1) * (1.1 + hsh(i + 2) * .4), ph: hsh(i + 9) * 6 }); }
  }
  // ===== BEDROOM (night): a cut-away box room
  { const g = grp(scene, [0, 0, 300]); SETS.room = g;
    const wall = M('#5a6a9a', { r: .9 }), wall2 = M('#4d5b88', { r: .9 });
    box(5, .1, 4, M('#ffffff', { map: WOOD, r: .6 }), [0, -.05, 0], g, { cast: false }); box(5, 3, .1, wall, [0, 1.5, -2], g); box(.1, 3, 4, wall2, [-2.5, 1.5, 0], g); box(.1, 3, 4, wall2, [2.5, 1.5, 0], g, { cast: false });
    // window in the back wall with the snowy night outside
    const win = cvTex(256, 256, (q, w, h) => { const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0e1838'); gr.addColorStop(1, '#2a3a6a'); q.fillStyle = gr; q.fillRect(0, 0, w, h); q.fillStyle = '#f4f2e0'; q.beginPath(); q.arc(190, 60, 22, 0, TAU); q.fill();
      for (let i = 0; i < 6; i++) { q.fillStyle = '#1a2240'; q.fillRect(i * 46, 150 - hsh(i) * 50, 40, 200); for (let k = 0; k < 8; k++) if (hsh(i * 9 + k) < .35) { q.fillStyle = '#ffcf7a'; q.fillRect(i * 46 + 6 + (k % 3) * 11, 160 - hsh(i) * 50 + Math.floor(k / 3) * 16, 6, 8); } } q.fillStyle = '#e8eef8'; q.fillRect(0, 236, w, 20); });
    box(1.6, 1.3, .04, new THREE.MeshStandardMaterial({ map: win, emissive: '#fff', emissiveMap: win, emissiveIntensity: .8 }), [.6, 1.75, -1.96], g, { cast: false });
    for (const [w, h, x, y] of [[1.7, .08, .6, 2.42], [1.7, .08, .6, 1.08], [.08, 1.4, -.22, 1.75], [.08, 1.4, 1.42, 1.75], [1.6, .05, .6, 1.75], [.05, 1.3, .6, 1.75]]) box(w, h, .1, M('#f0ece4'), [x, y, -1.93], g);
    box(1.9, .06, .3, M('#f0ece4'), [.6, 1.04, -1.85], g);
    for (const sx of [-1, 1]) box(.5, 2.1, .06, M('#2c3a62', { r: 1 }), [.6 + sx * 1.05, 1.65, -1.86], g);
    // bed along the left wall
    box(1.05, .3, 2.1, M('#6e4b3b'), [-1.9, .15, -.85], g); rbox(1, .2, 2, .08, M('#e8e4dc', { r: .9 }), [-1.9, .4, -.85], g); rbox(1.04, .12, 1.0, .06, M('#3a6a8a', { r: .95 }), [-1.9, .55, -.15], g); rbox(1.0, .08, .3, .04, M('#3a6a8a', { r: .95 }), [-1.75, .6, -.7], g, { rot: [0, .2, .1] }); rbox(.7, .14, .4, .07, M('#f4f0e8', { r: .9 }), [-1.9, .58, -1.6], g); box(1.05, .7, .08, M('#6e4b3b'), [-1.9, .5, -1.92], g);
    // poster, desk with a lamp, shelf, rug, school bag
    const post = cvTex(128, 180, (q, w, h) => { q.fillStyle = '#1a1a2a'; q.fillRect(0, 0, w, h); q.fillStyle = '#ff5a3a'; q.beginPath(); q.arc(64, 70, 34, 0, TAU); q.fill(); q.fillStyle = '#ffd23a'; q.fillRect(14, 130, 100, 14); q.fillRect(30, 150, 68, 8); });
    box(.6, .85, .02, new THREE.MeshStandardMaterial({ map: post }), [-1.2, 1.9, -1.94], g, { cast: false });
    box(1.1, .06, .6, M('#c8a070'), [1.8, .75, -1.6], g); for (const x of [1.3, 2.3]) box(.06, .75, .55, M('#a88050'), [x, .37, -1.6], g); cyl(.08, .1, .04, M('#333'), [2.1, .8, -1.7], g); cyl(.012, .012, .35, M('#333'), [2.1, .98, -1.7], g);
    sph(.09, EM('#ffcf8a', 2), [2.1, 1.16, -1.66], g, { cast: false }); const dl = new THREE.PointLight('#ffb070', 2.2, 5, 1.6); dl.position.set(2.1, 1.1, -1.5); g.add(dl); g.userData.desk = dl;
    mesh(new THREE.CircleGeometry(.9, 32), M('#8a3a4a', { r: 1 }), [0, .01, .4], g, { rot: [-Math.PI / 2, 0, 0], cast: false, s: [1.3, 1, 1] });
    rbox(.35, .4, .2, .06, M('#2a5a4a'), [1.2, .2, -1.7], g); box(.9, .04, .25, M('#c8a070'), [-1.2, 1.25, -1.88], g); for (let i = 0; i < 6; i++) box(.06, .22, .17, M(['#c23b3b', '#2a6ab8', '#e8c040', '#3a8a5a'][i % 4]), [-1.55 + i * .08, 1.38, -1.88], g);
  }
  // ===== KITCHEN (night): table, lamp, fridge, stove, window; mum counting bills
  { const g = grp(scene, [300, 0, 300]); SETS.kitchen = g;
    const tile = cvTex(256, 256, (q, w, h) => { q.fillStyle = '#d8e4dc'; q.fillRect(0, 0, w, h); q.strokeStyle = '#b8c8bc'; q.lineWidth = 3; for (let i = 0; i <= 8; i++) { q.beginPath(); q.moveTo(i * 32, 0); q.lineTo(i * 32, h); q.moveTo(0, i * 32); q.lineTo(w, i * 32); q.stroke(); } }, [3, 2]);
    box(5, .1, 4, M('#9a7a5a', { r: .8 }), [0, -.05, 0], g, { cast: false }); box(5, 3, .1, M('#e8d8b0', { r: .9 }), [0, 1.5, -2], g); box(.1, 3, 4, M('#dcc8a0'), [-2.5, 1.5, 0], g);
    box(3, 1, .02, new THREE.MeshStandardMaterial({ map: tile }), [.8, 1.4, -1.94], g, { cast: false });
    box(3, .9, .6, M('#f0ece0'), [.8, .45, -1.65], g); box(3.02, .05, .62, M('#8a6a4a'), [.8, .92, -1.65], g); box(3, .7, .35, M('#f0ece0'), [.8, 2.3, -1.8], g);
    rbox(.7, 1.8, .65, .08, M('#f4f4f0', { r: .4 }), [-1.9, .9, -1.6], g); cyl(.15, .15, .12, M('#c8402a', { r: .4 }), [.3, 1.0, -1.6], g);
    rbox(1.3, .06, .85, .02, M('#e8e0d0'), [0, .78, .1], g); for (const [x, z] of [[-.55, -.3], [.55, -.3], [-.55, .5], [.55, .5]]) box(.05, .76, .05, M('#8a6a4a'), [x, .38, z + .0], g);
    box(.5, .05, .5, M('#8a6a4a'), [0, .46, -.55], g); box(.5, .5, .05, M('#8a6a4a'), [0, .72, -.78], g); for (const [x, z] of [[-.2, -.35], [.2, -.35], [-.2, -.75], [.2, -.75]]) box(.04, .46, .04, M('#6a4a3a'), [x, .23, z], g);
    cyl(.004, .004, 1.2, M('#222'), [0, 2.4, .1], g); const shade = mesh(new THREE.ConeGeometry(.25, .2, 24, 1, true), M('#c8602a', { x: { side: THREE.DoubleSide } }), [0, 1.75, .1], g); sph(.06, EM('#ffd9a0', 3), [0, 1.66, .1], g, { cast: false });
    const fill = new THREE.PointLight('#ffb880', 1.2, 5, 1.5); fill.position.set(1.2, 1.3, 1.4); g.add(fill); const kl = new THREE.PointLight('#ffc888', 3.5, 6, 1.5); kl.position.set(0, 1.55, .1); kl.castShadow = true; kl.shadow.mapSize.set(512, 512); g.add(kl);
    for (let i = 0; i < 7; i++) box(.15, .002, .07, M(i % 2 ? '#7ac08a' : '#e89aa8', { r: .9 }), [-.2 + hsh(i) * .4, .815 + i * .002, -.05 + hsh(i + 3) * .2], g, { rot: [0, hsh(i + 5) * 2, 0], cast: false });
    box(.1, .002, .14, M('#ffffff'), [.3, .815, .3], g, { cast: false }); cyl(.05, .04, .1, M('#f0f0f0'), [.4, .86, -.1], g);
    const kw = cvTex(128, 128, (q, w, h) => { q.fillStyle = '#0c1430'; q.fillRect(0, 0, w, h); for (let i = 0; i < 20; i++) if (hsh(i) < .4) { q.fillStyle = '#ffcf7a'; q.fillRect((i % 5) * 26 + 4, Math.floor(i / 5) * 30 + 6, 10, 12); } });
    box(.04, 1.1, 1.2, new THREE.MeshStandardMaterial({ map: kw, emissive: '#fff', emissiveMap: kw, emissiveIntensity: .6 }), [-2.44, 1.6, .2], g, { cast: false });
    const mum = person({ body: '#7a5a8a', pants: '#3a3a4a', style: 'bun', hair: '#3a2a22', fem: true, face: 'tired', skirt: '#4a3a5a' }); mum.root.position.set(0, 0, -.52); mum.root.rotation.y = 0; g.add(mum.root);
    mum.pose({ sit: true, seat: .44, armL: [.9, .15, .9], armR: [.95, .15, .8], lean: .25, pitch: .45 }); g.userData.mum = mum;
  }
  // ===== CLASS (day): desks, a green board, classmates showing off new phones
  { const g = grp(scene, [-300, 0, 300]); SETS.class = g;
    box(10, .1, 10, M('#c89a6a', { map: WOOD, r: .7 }), [0, -.05, 0], g, { cast: false }); box(10, 3.2, .1, M('#e8e0c8'), [0, 1.6, -4], g); box(.1, 3.2, 10, M('#dcd4bc'), [-5, 1.6, 0], g);
    box(4, 1.3, .06, M('#2e5a44', { r: .95 }), [0, 1.7, -3.94], g); box(4.1, .06, .12, M('#c8a070'), [0, 1.02, -3.9], g);
    for (let i = 0; i < 3; i++) { box(.06, 1.8, 1.5, EM('#cfe8ff', 1.4), [4.95, 1.7, -2.6 + i * 2.6], g, { cast: false }); }
    const sun = new THREE.DirectionalLight('#fff4e0', 2.2); sun.position.set(12, 8, 2); sun.target.position.set(0, 0, 0); g.add(sun, sun.target); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 }); g.userData.sun = sun;
    const kids = []; const KC = [['#e8e8e8', '#2a3a5a'], ['#f0f0f0', '#3a2a2a'], ['#ffffff', '#2a2a3a'], ['#eaeaea', '#26324a'], ['#f2f2f2', '#2f2f3a'], ['#e6e6e6', '#34283a']];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
      const x = c ? 1.3 : -1.3, z = -1.8 + r * 1.5; box(1.3, .05, .55, M('#d8b888'), [x, .74, z], g); for (const sx of [-.6, .6]) box(.04, .72, .5, M('#5a6a7a', { m: .4 }), [x + sx, .36, z], g);
      for (const sx of [-.32, .32]) { box(.4, .04, .38, M('#c8a070'), [x + sx, .44, z + .5], g); box(.4, .4, .04, M('#c8a070'), [x + sx, .66, z + .7], g); }
      if (r === 2 && c === 0) continue;   // Арман's place (he sits there alone, with nothing to show)
      for (const [si, sx] of [[0, -.32], [1, .32]]) { const i = r * 4 + c * 2 + si, [shirt, vest] = KC[i % 6];
        const k = person({ body: shirt, pants: '#26283a', style: ['short', 'long', 'messy', 'bun', 'cap', 'long'][i % 6], hair: ['#1b1b22', '#3a2416', '#2a1a12', '#5a3a26'][i % 4], fem: i % 6 === 1 || i % 6 === 3 || i % 6 === 5, face: i % 3 ? 'happy' : 'smirk', capCol: '#2a6ab8', glasses: i === 5 });
        k.root.position.set(x + sx, 0, z + .48); k.root.rotation.y = Math.PI; g.add(k.root); cap(.165, .2, M(vest), [0, .25, .015], k.torso, { s: [1.04, 1, .86] });
        k.pose({ sit: true, seat: .46, armL: [.7, .2, 1.1], armR: [.9, .1, 1.0], pitch: .25, yaw: si ? -.3 : .3 }); const ph = phoneProp(k.arms[1].hand); ph.g.position.set(-.02, -.05, .05); ph.g.rotation.set(-1.2, 0, 0); kids.push({ k, ph }); }
    }
    const arm = person({ body: '#26262c', pants: '#3b4f72', style: 'messy', hood: true, tape: true, face: 'sad' }); arm.root.position.set(-1.62, 0, 1.2 + .48); arm.root.rotation.y = Math.PI; g.add(arm.root);
    arm.pose({ sit: true, seat: .46, armL: [.4, .15, 1.0], armR: [.4, .15, 1.0], pitch: .35 }); g.userData.arman = arm; g.userData.kids = kids;
  }
  return SETS;
}
export { snowMat, lamp, birch, bench, snowGround, footprints, drift, grp };
