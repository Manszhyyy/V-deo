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
// ================================================================ renderer, post, helpers
const SS = +(QS.get('ssaa') ?? 1.5);
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#bfe6ff');
const camera = new THREE.PerspectiveCamera(38, W / H, .05, 200);
const post = makePost(renderer, scene, camera, W, H, { ssaa: SS, ao: false });
post.bloom.strength = .3; post.bloom.threshold = 1.1; post.bloom.radius = .4;
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? .7, metalness: o.m ?? 0, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, map: o.map ?? null, transparent: !!o.tr });
const GLOW = (c, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: c }); m.color.multiplyScalar(k); return m; };
function box(w, h, d, mat, x = 0, y = 0, z = 0, parent = scene, r = .025) {
  const geo = r > 0 ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3)) : new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); draw(q, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, q, draw }; return t; }
function retex(t, draw) { const { c, q } = t.userData; q.clearRect(0, 0, c.width, c.height); draw(q, c.width, c.height); t.needsUpdate = true; }
const grp = (x = 0, y = 0, z = 0, parent = scene) => { const o = new THREE.Group(); o.position.set(x, y, z); parent.add(o); return o; };

// light: a warm sun + sky fill
const hemi = new THREE.HemisphereLight('#fff6e8', '#8a7a68', 1.25); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff1d6', 2.2); sun.position.set(4, 9, 6); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = -9; sun.shadow.camera.right = 9; sun.shadow.camera.top = 9; sun.shadow.camera.bottom = -9; sun.shadow.bias = -.0004; sun.shadow.radius = 4;
scene.add(sun); scene.add(sun.target);

// ================================================================ characters: blocky people (pivots at hips, shoulders, neck)
const FACE = {};
function faceTex(kind, o = {}) {
  return tex(256, 256, (q, w, h) => {
    q.fillStyle = o.skin; q.fillRect(0, 0, w, h);
    q.fillStyle = 'rgba(255,120,120,.35)'; q.beginPath(); q.ellipse(52, 170, 26, 14, 0, 0, TAU); q.ellipse(204, 170, 26, 14, 0, 0, TAU); q.fill();
    const eye = (x) => {
      if (kind === 'blink' || kind === 'sleep') { q.strokeStyle = '#1b1b22'; q.lineWidth = 9; q.lineCap = 'round'; q.beginPath(); q.moveTo(x - 20, 118); q.quadraticCurveTo(x, kind === 'sleep' ? 128 : 124, x + 20, 118); q.stroke(); return; }
      if (kind === 'happy') { q.strokeStyle = '#1b1b22'; q.lineWidth = 10; q.lineCap = 'round'; q.beginPath(); q.moveTo(x - 20, 124); q.quadraticCurveTo(x, 96, x + 20, 124); q.stroke(); return; }
      const ry = kind === 'wow' ? 30 : 24; q.fillStyle = '#1b1b22'; q.beginPath(); q.ellipse(x, 115, 15, ry, 0, 0, TAU); q.fill();
      q.fillStyle = '#fff'; q.beginPath(); q.arc(x + 5, 105, 6, 0, TAU); q.fill(); };
    eye(84); eye(172);
    q.strokeStyle = '#3a2a22'; q.lineWidth = 8; q.lineCap = 'round';   // brows
    const br = kind === 'sad' ? [[62, 80, 100, 92], [156, 92, 194, 80]] : kind === 'wow' ? [[64, 72, 102, 66], [154, 66, 192, 72]] : [[64, 82, 102, 78], [154, 78, 192, 82]];
    for (const [a, b, c, d] of br) { q.beginPath(); q.moveTo(a, b); q.lineTo(c, d); q.stroke(); }
    if (o.glasses) { q.strokeStyle = '#6b4a2a'; q.lineWidth = 7; q.strokeRect(54, 88, 60, 52); q.strokeRect(142, 88, 60, 52); q.beginPath(); q.moveTo(114, 110); q.lineTo(142, 110); q.stroke(); }
    if (o.stache) { q.fillStyle = '#4a3020'; q.beginPath(); q.ellipse(104, 176, 30, 12, .2, 0, TAU); q.ellipse(152, 176, 30, 12, -.2, 0, TAU); q.fill(); }
    q.fillStyle = '#5a1f1f'; q.strokeStyle = '#3a1616'; q.lineWidth = 7;
    if (kind === 'sad') { q.beginPath(); q.moveTo(100, 206); q.quadraticCurveTo(128, 186, 156, 206); q.stroke(); }
    else if (kind === 'wow' || kind === 'talk') { q.beginPath(); q.ellipse(128, 200, kind === 'wow' ? 16 : 20, kind === 'wow' ? 20 : 13, 0, 0, TAU); q.fill(); }
    else if (kind === 'sleep') { q.beginPath(); q.ellipse(128, 200, 9, 7, 0, 0, TAU); q.fill(); }
    else { q.beginPath(); q.moveTo(96, 190); q.quadraticCurveTo(128, 222, 160, 190); q.closePath(); q.fill(); q.fillStyle = '#fff'; q.fillRect(106, 190, 44, 7); }
  }); }
function person(o) {
  const root = grp(o.x ?? 0, 0, o.z ?? 0); const body = grp(0, 0, 0, root);
  const skinM = M(o.skin), shirtM = M(o.shirt), pantsM = M(o.pants), shoeM = M(o.shoe ?? '#2b2b33');
  const legs = [-.13, .13].map(x => { const hip = grp(x, .82, 0, body); box(.24, .62, .26, pantsM, 0, -.31, 0, hip); box(.25, .18, .32, shoeM, 0, -.72, .03, hip); return hip; });
  const torso = grp(0, .82, 0, body); box(.56, .7, .32, shirtM, 0, .35, 0, torso);
  if (o.apron) box(.44, .55, .02, M(o.apron), 0, .3, .17, torso, .01);
  if (o.sash) { const s = box(.08, .8, .02, M('#e8c33a', { m: .3, r: .4 }), 0, .36, .17, torso, .005); s.rotation.z = .65; }
  if (o.coat) { box(.6, .84, .34, M(o.coat), 0, .28, 0, torso); }
  const arms = [-1, 1].map(s => { const sh = grp(s * .38, .62, 0, torso); box(.2, .58, .24, shirtM, 0, -.25, 0, sh); box(.18, .16, .2, skinM, 0, -.6, 0, sh); return sh; });
  const neck = grp(0, .72, 0, torso); const headM = [skinM, skinM, skinM, skinM, null, skinM];
  const faces = {}; for (const k of ['smile', 'talk', 'blink', 'happy', 'wow', 'sad', 'sleep']) faces[k] = M('#fff', { map: faceTex(k === 'smile' ? 'smile' : k, o) });
  headM[4] = faces.smile; const head = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, .5), headM); head.position.y = .27; head.castShadow = true; neck.add(head);
  if (o.hair) { const hm = M(o.hair); box(.54, .14, .54, hm, 0, .5, -.01, neck, .02); box(.54, .3, .1, hm, 0, .36, -.23, neck, .02); if (o.bun) box(.2, .18, .2, hm, 0, .62, -.12, neck, .05); }
  if (o.tophat) { const hm = M('#1d1d26', { r: .4 }); box(.56, .04, .56, hm, 0, .53, 0, neck, .01); box(.36, .38, .36, hm, 0, .74, 0, neck, .01); box(.37, .06, .37, M('#b22234'), 0, .58, 0, neck, .005); }
  if (o.cap) { const cm = M(o.cap); box(.54, .12, .54, cm, 0, .56, 0, neck, .02); box(.4, .04, .22, cm, 0, .51, .32, neck, .01); }
  if (o.mask) box(.3, .16, .03, M('#a9dcef'), 0, .19, .26, neck, .01);
  return { root, body, legs, torso, arms, neck, head, faces, face: 'smile', o }; }
function setFace(p, k) { if (p.face === k) return; p.head.material[4] = p.faces[k]; p.face = k; }
function resetPose(p) { p.body.position.set(0, 0, 0); p.body.rotation.set(0, 0, 0); for (const l of p.legs) l.rotation.set(0, 0, 0); p.torso.rotation.set(0, 0, 0);
  for (const a of p.arms) a.rotation.set(0, 0, 0); p.neck.rotation.set(0, 0, 0); }
// dances: ph = beats since the tune began (so steps land on the music)
function dance(p, style, ph, t) {
  resetPose(p); const b = ph * Math.PI, s1 = Math.sin(b), c1 = Math.cos(b), bounce = Math.abs(Math.sin(b));
  const [lL, lR] = p.legs, [aL, aR] = p.arms;
  if (style === 'idle') { const br = Math.sin(t * 2.2 + p.o.seed); p.body.position.y = br * .008; aL.rotation.z = -.06 + br * .02; aR.rotation.z = .06 - br * .02; p.neck.rotation.y = Math.sin(t * .7 + p.o.seed) * .12; p.neck.rotation.z = Math.sin(t * .9 + p.o.seed) * .04; }
  else if (style === 'disco') { p.body.position.y = bounce * .07; p.body.rotation.y = s1 * .3; aR.rotation.z = 2.6 + s1 * .3; aR.rotation.x = -.2; aL.rotation.z = -.3 - bounce * .3; lL.rotation.x = -bounce * .3; p.torso.rotation.z = s1 * .12; p.neck.rotation.z = -s1 * .15; }
  else if (style === 'turca') {   // grandma: little hops, arms up in turns, hips sway
    p.body.position.y = bounce * .09; p.torso.rotation.z = s1 * .14; p.neck.rotation.z = -s1 * .2;
    const side = Math.floor(ph) % 2 ? 1 : -1; (side > 0 ? aR : aL).rotation.z = side * (2.4 + bounce * .3); (side > 0 ? aL : aR).rotation.z = -side * .3; (side > 0 ? aL : aR).rotation.x = -.6;
    (side > 0 ? lL : lR).rotation.x = -bounce * .5; p.body.rotation.y = s1 * .25; }
  else if (style === 'cancan') {   // high kicks, hands on hips, hop
    const k = Math.floor(ph) % 2, kick = Math.max(0, Math.sin(b)) ** .7; (k ? lL : lR).rotation.x = -kick * 1.7; p.body.position.y = kick * .1;
    aL.rotation.z = -.9; aL.rotation.x = .2; aR.rotation.z = .9; aR.rotation.x = .2; p.torso.rotation.x = kick * .1; p.neck.rotation.x = -kick * .15; p.body.rotation.y = (k ? 1 : -1) * .18; }
  else if (style === 'stiff') {   // can't dance: robotic, late, wrong
    const q = Math.floor(ph * .5) % 4; aL.rotation.z = [-.2, -1.4, -.2, -1.4][q]; aR.rotation.z = [.2, .2, 1.4, 1.4][q]; p.body.position.y = (q % 2) * .02; p.neck.rotation.z = [0, .1, -.1, 0][q]; lR.rotation.x = q === 3 ? -.25 : 0; }
  else if (style === 'slump') { p.torso.rotation.x = .25; p.neck.rotation.x = .45; aL.rotation.z = -.05; aR.rotation.z = .05; aL.rotation.x = .1; aR.rotation.x = .1; }
  else if (style === 'clap') { const c = (Math.sin(b * 2) + 1) / 2; aL.rotation.x = -1.2; aR.rotation.x = -1.2; aL.rotation.z = .2 + c * .35; aR.rotation.z = -.2 - c * .35; p.body.position.y = bounce * .02; }
  else if (style === 'cheer') { aL.rotation.z = -2.7 + s1 * .2; aR.rotation.z = 2.7 - s1 * .2; p.body.position.y = bounce * .1; }
  else if (style === 'mop') { const m = Math.sin(t * 4); aL.rotation.x = -.9 + m * .25; aR.rotation.x = -.7 + m * .25; aR.rotation.z = .2; aL.rotation.z = -.2; p.torso.rotation.x = .2; p.neck.rotation.x = .25; p.body.position.y = -.02; p.body.rotation.y = m * .08; }
  else if (style === 'sleep') { p.torso.rotation.x = .5; p.neck.rotation.x = .5; aL.rotation.x = -1.1; aR.rotation.x = -1.1; p.body.position.y = Math.sin(t * 1.3) * .006; }
  else if (style === 'point') { aR.rotation.x = -1.5; aR.rotation.z = .1; p.neck.rotation.y = .1; p.body.position.y = Math.sin(t * 2) * .006; }
  else if (style === 'shock') { aL.rotation.z = -.5; aR.rotation.z = .5; aL.rotation.x = -.5; aR.rotation.x = -.5; p.body.position.y = .02; p.neck.rotation.x = -.1; }
}
function faceFor(p, t, k) { const bl = ((t + p.o.seed * 1.7) % 3.1) < .12; setFace(p, bl && k !== 'sleep' ? 'blink' : k); }

// ================================================================ the robot vacuum (the hero of the story)
function vacuum() {
  const root = grp(0, 0, 0); const body = grp(0, 0, 0, root);
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(.42, .44, .16, 40), M('#2c2f38', { r: .35, m: .2 })); shell.position.y = .1; shell.castShadow = true; body.add(shell);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .02, 40), M('#4a4f5c', { r: .25, m: .3 })); top.position.y = .19; body.add(top);
  const bump = new THREE.Mesh(new THREE.CylinderGeometry(.445, .445, .08, 40, 1, true, -1.2, 2.4), M('#a8adb8', { r: .4 })); bump.position.y = .08; body.add(bump);
  const eyesT = tex(256, 128, () => {}); const screen = new THREE.Mesh(new THREE.PlaneGeometry(.34, .17), new THREE.MeshBasicMaterial({ map: eyesT, transparent: true })); screen.rotation.x = -Math.PI / 2; screen.position.set(0, .202, .12); body.add(screen);
  const glasses = grp(0, .215, .12, body); box(.36, .03, .12, M('#111', { r: .2 }), 0, 0, 0, glasses, .01); glasses.visible = false;
  const brush = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .01, 6), M('#d7dbe2')); brush.position.set(.3, .02, .25); body.add(brush);
  return { root, body, eyesT, glasses, brush, mood: '' }; }
function vacEyes(v, mood, t) {
  const blink = ((t + .4) % 2.7) < .1 && mood !== 'cool'; const key = mood + (blink ? 'b' : '');
  if (v.mood === key) return; v.mood = key;
  retex(v.eyesT, (q, w, h) => { q.fillStyle = '#0d1524'; q.beginPath(); q.roundRect(4, 4, w - 8, h - 8, 30); q.fill(); q.shadowColor = '#5ff2ff'; q.shadowBlur = 18; q.strokeStyle = q.fillStyle = '#7ff6ff'; q.lineWidth = 14; q.lineCap = 'round';
    for (const x of [80, 176]) {
      if (blink) { q.beginPath(); q.moveTo(x - 24, 66); q.lineTo(x + 24, 66); q.stroke(); }
      else if (mood === 'happy' || mood === 'cool') { q.beginPath(); q.moveTo(x - 26, 76); q.lineTo(x, 46); q.lineTo(x + 26, 76); q.stroke(); }
      else { q.beginPath(); q.roundRect(x - 16, 36, 32, 56, 14); q.fill(); } } }); }

// ================================================================ the shop (with its prop sets for the montage)
const shop = grp(0, 0, 0);
const floorT = tex(512, 512, (q, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { q.fillStyle = (i + j) % 2 ? '#f3efe6' : '#e2dccd'; q.fillRect(i * 64, j * 64, 64, 64); } });
floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(5, 5);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), M('#fff', { map: floorT, r: .5 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; shop.add(floor);
const wallM = M('#bfe3d4', { r: .9 }); box(16, 5, .3, wallM, 0, 2.5, -4, shop, 0); const sw1 = box(.3, 5, 16, wallM, -6, 2.5, 0, shop, 0); const sw2 = box(.3, 5, 16, wallM, 6, 2.5, 0, shop, 0);
box(16, .3, .32, M('#7cc4a6'), 0, .15, -3.84, shop, 0); box(16, .5, .32, M('#3e9c7a'), 0, 3.6, -3.84, shop, 0);
const PROD = ['#ff6b6b', '#ffd166', '#06d6a0', '#118ab2', '#f78c6b', '#c77dff', '#ff9f1c', '#2ec4b6'];
function shelf(x, z, ry = 0, parent = shop) { const s = grp(x, 0, z, parent); s.rotation.y = ry; const wm = M('#c98b55');
  box(2.4, 2.4, .1, M('#a9713f'), 0, 1.2, -.3, s, 0); for (const y of [.35, .95, 1.55, 2.15]) { box(2.4, .06, .6, wm, 0, y, 0, s, .01);
    for (let i = 0; i < 7; i++) { const c = PROD[Math.floor(hash(x * 7 + y * 13 + i) * PROD.length)], hh = .22 + hash(i + y * 5 + x) * .18; box(.26, hh, .3, M(c, { r: .5 }), -1.05 + i * .35, y + .03 + hh / 2, 0, s, .03); } }
  box(.08, 2.4, .6, wm, -1.2, 1.2, 0, s, 0); box(.08, 2.4, .6, wm, 1.2, 1.2, 0, s, 0); return s; }
shelf(-3.8, -3.5); shelf(-1.3, -3.5); shelf(3.9, -3.5);
// counter + register with a screen
const counter = grp(1.25, 0, -1.75, shop); box(2.2, 1.0, .8, M('#f4a259'), 0, .5, 0, counter); box(2.3, .08, .9, M('#fff8ec'), 0, 1.04, 0, counter, .02);
box(.5, .3, .4, M('#3b3f4a', { r: .4 }), -.5, 1.23, 0, counter); const scrT = tex(512, 256, () => {});
const scr = new THREE.Mesh(new THREE.PlaneGeometry(.62, .31), new THREE.MeshBasicMaterial({ map: scrT })); scr.position.set(-.5, 1.62, .02); counter.add(scr); box(.68, .37, .05, M('#2b2e36'), -.5, 1.62, -.02, counter, .02); box(.06, .25, .06, M('#2b2e36'), -.5, 1.38, -.03, counter, 0);
let scrState = '';
function screenShow(kind, k = 0) { const key = kind + Math.round(k * 20); if (scrState === key) return; scrState = key;
  retex(scrT, (q, w, h) => { q.fillStyle = kind === 'paid' ? '#0c3b22' : kind === 'no' ? '#3b0c12' : '#0d1a33'; q.fillRect(0, 0, w, h); q.textAlign = 'center'; q.textBaseline = 'middle';
    if (kind === 'paid') { q.fillStyle = '#5dff9b'; q.font = '900 64px Inter'; q.fillText('ОПЛАЧЕНО ✓', w / 2, h / 2); }
    else if (kind === 'no') { q.fillStyle = '#ff6b78'; q.font = '900 58px Inter'; q.fillText('НЕ ЗАСЧИТАНО', w / 2, h / 2 - 10); q.font = '700 34px Inter'; q.fillText('0 %', w / 2, h / 2 + 52); }
    else { q.fillStyle = '#9fd3ff'; q.font = '800 40px Inter'; q.fillText('♪ ТАНЦУЙТЕ ♪', w / 2, 70); q.fillStyle = '#1f3157'; q.fillRect(40, 140, w - 80, 56); q.fillStyle = '#4fd1ff'; q.fillRect(40, 140, (w - 80) * k, 56); q.fillStyle = '#fff'; q.font = '800 34px Inter'; q.fillText(Math.round(k * 100) + ' %', w / 2, 168); } }); }
// the payment dance mat (arrows light up on the beat)
const matT = tex(512, 512, () => {}); const mat = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshStandardMaterial({ map: matT, emissive: '#ffffff', emissiveMap: matT, emissiveIntensity: .5, roughness: .4 }));
mat.rotation.x = -Math.PI / 2; mat.position.set(0, .012, 0); mat.receiveShadow = true; shop.add(mat);
let matState = '';
function matShow(lit, paid) { const key = lit + '' + paid; if (matState === key) return; matState = key;
  retex(matT, (q, w, h) => { q.fillStyle = paid ? '#1d6b3f' : '#232a4a'; q.fillRect(0, 0, w, h); q.strokeStyle = paid ? '#7dffb0' : '#ffd23f'; q.lineWidth = 14; q.strokeRect(10, 10, w - 20, h - 20);
    const arr = (cx, cy, rot, on) => { q.save(); q.translate(cx, cy); q.rotate(rot); q.fillStyle = on ? '#fff36b' : '#5b6aa8'; q.beginPath(); q.moveTo(0, -60); q.lineTo(55, 0); q.lineTo(22, 0); q.lineTo(22, 55); q.lineTo(-22, 55); q.lineTo(-22, 0); q.lineTo(-55, 0); q.closePath(); q.fill(); q.restore(); };
    arr(256, 110, 0, lit === 0); arr(402, 256, Math.PI / 2, lit === 1); arr(256, 402, Math.PI, lit === 2); arr(110, 256, -Math.PI / 2, lit === 3);
    q.fillStyle = paid ? '#7dffb0' : '#ffd23f'; q.font = '900 60px Inter'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(paid ? '✓' : '♪', 256, 256); }); }
// bunting + ceiling lamps
for (let i = 0; i < 14; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.16, .32, 3), M(PROD[i % PROD.length])); f.position.set(-5 + i * .78, 3.55 - Math.sin(i / 13 * Math.PI) * .25, .5); f.rotation.x = Math.PI; shop.add(f); }
for (const x of [-3, 0, 3]) { box(1.2, .08, .4, GLOW('#fff7dc', 1.6), x, 4.4, 0, shop, .01); }
const sign = tex(1024, 200, (q, w, h) => { q.fillStyle = '#ff6b6b'; q.beginPath(); q.roundRect(0, 0, w, h, 40); q.fill(); q.fillStyle = '#fff'; q.font = '900 120px Inter'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('МАГАЗИН «ТАКТ»', w / 2, h / 2 + 6); });
const signM = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .7), M('#fff', { map: sign })); signM.position.set(-1.6, 3.1, -3.83); shop.add(signM);
// montage props (shown one at a time)
const props = {};
props.ice = grp(-1.35, 0, -1.0, shop); box(1.6, .9, .8, M('#bde0fe'), 0, .45, 0, props.ice); box(1.6, .12, .8, GLOW('#e8f6ff', 1.3), 0, .95, 0, props.ice);
for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.09, .3, 4), M('#d9a066')); c.position.set(-.5 + i * .33, 1.25, .1); c.rotation.x = Math.PI; props.ice.add(c); box(.18, .16, .18, M(PROD[i]), -.5 + i * .33, 1.45, .1, props.ice, .08); }
props.barber = grp(-1.35, 0, -1.0, shop); box(.9, .5, .9, M('#d64545'), 0, .7, 0, props.barber); box(.9, .9, .15, M('#d64545'), 0, 1.3, -.4, props.barber); box(.2, .5, .2, M('#c9ccd3', { m: .6, r: .3 }), 0, .25, 0, props.barber);
box(1.2, 1.4, .05, M('#d7f1ff', { m: .5, r: .1 }), 0, 1.9, -1.0, props.barber, .02);
const pole = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1, 16), M('#fff', { map: tex(64, 256, (q) => { for (let i = 0; i < 8; i++) { q.fillStyle = i % 2 ? '#e63946' : '#fff'; q.fillRect(0, i * 32, 64, 32); } }) })); pole.position.set(.9, 1.9, -.9); props.barber.add(pole);
props.dent = grp(-1.45, 0, -.6, shop); box(.7, .4, 1.8, M('#7ec8e3'), 0, .75, 0, props.dent); const back = box(.7, 1, .2, M('#7ec8e3'), 0, 1.25, -.8, props.dent); back.rotation.x = -.4; box(.25, .55, .25, M('#dfe7ef'), 0, .3, 0, props.dent);
const lamp = box(.5, .12, .3, GLOW('#ffffff', 1.4), .3, 2.4, .2, props.dent, .04); box(.05, 1.1, .05, M('#cfd6de'), .7, 1.9, .2, props.dent, 0);
props.car = grp(-1.5, 0, -1.3, shop); { const red = M('#e63946', { r: .3, m: .2 }); box(2.4, .55, 1.2, red, 0, .55, 0, props.car, .08); box(1.3, .5, 1.1, red, -.15, 1.05, 0, props.car, .08); box(1.2, .38, 1.12, M('#9fd8ff', { r: .1, m: .3 }), -.15, 1.06, 0, props.car, .04);
  for (const [x, z] of [[-.8, .6], [.8, .6], [-.8, -.6], [.8, -.6]]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .18, 20), M('#1d1d24')); wh.rotation.x = Math.PI / 2; wh.position.set(x, .28, z); props.car.add(wh); }
  box(.12, .12, .3, GLOW('#fff6c4', 1.8), 1.2, .65, .35, props.car, .02); box(.12, .12, .3, GLOW('#fff6c4', 1.8), 1.2, .65, -.35, props.car, .02);
  const bow = box(.9, .12, .12, M('#ffd23f'), 0, 1.36, 0, props.car, .02); box(.3, .3, .1, M('#ffd23f'), 0, 1.45, 0, props.car, .04); props.car.rotation.y = .5; }
for (const k in props) props[k].visible = false;
// disco (night)
const disco = grp(0, 3.7, 0, shop); const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(.35, 1), M('#ddd', { m: 1, r: .15 })); disco.add(ball); box(.02, .5, .02, M('#555'), 0, .4, 0, disco, 0); disco.visible = false;
const spots = ['#ff4fd8', '#4fd1ff', '#ffe14f'].map((c, i) => { const s = new THREE.SpotLight(c, 0, 14, .35, .6, 1); s.position.set(-3 + i * 3, 4.3, 2); s.target.position.set(0, 0, 0); scene.add(s); scene.add(s.target); return s; });

// ================================================================ outdoor: the mansion; indoor: the living room
const yard = grp(60, 0, 0);
const grass = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), M('#6cc24a', { r: .95 })); grass.rotation.x = -Math.PI / 2; grass.receiveShadow = true; yard.add(grass);
box(1.6, .02, 8, M('#e9dcc4'), 0, .011, 3, yard, 0);
const houseM = M('#fff4e2'), roofM = M('#3a6ea5'), colM = M('#ffffff');
box(9, 3.2, 4, houseM, 0, 1.6, -3, yard); box(9.6, .3, 4.6, roofM, 0, 3.3, -3, yard); box(5, 2.2, 3.6, houseM, 0, 4.5, -3.2, yard); box(5.6, .3, 4.2, roofM, 0, 5.7, -3.2, yard);
box(2.4, 2.6, 3, houseM, -3.6, 1.3 + 3.2, -3.3, yard);
for (const x of [-2.6, -1.2, 1.2, 2.6]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.16, .18, 3, 16), colM); c.position.set(x, 1.5, -.85); c.castShadow = true; yard.add(c); }
box(1.3, 2.1, .1, M('#7a4a2a'), 0, 1.05, -.98, yard); for (const x of [-3.6, -2, 2, 3.6]) { box(.9, 1.1, .06, M('#9fd8ff', { r: .1, m: .3 }), x, 2.0, -.97, yard, .02); box(.9, .9, .06, M('#9fd8ff', { r: .1, m: .3 }), x * .7, 4.4, -1.38, yard, .02); }
for (const x of [-6, 6]) for (let z = -4; z < 6; z += 2.2) { const tr = grp(x + hash(z) * .5, 0, z, yard); box(.3, 1, .3, M('#7a5230'), 0, .5, 0, tr); box(1.2, 1.2, 1.2, M('#3f9e3a'), 0, 1.5, 0, tr, .1); box(.8, .8, .8, M('#4cb847'), 0, 2.3, 0, tr, .1); }
const gate = grp(0, 0, 5, yard); for (const x of [-1.5, 1.5]) box(.4, 1.8, .4, M('#d8d2c4'), x, .9, 0, gate); const plateT = tex(1024, 300, (q, w, h) => { q.fillStyle = '#f2c94c'; q.beginPath(); q.roundRect(0, 0, w, h, 30); q.fill(); q.strokeStyle = '#8a6a1a'; q.lineWidth = 14; q.strokeRect(20, 20, w - 40, h - 40); q.fillStyle = '#3b2a08'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = '800 70px Inter'; q.fillText('ВЛАДЕЛЕЦ:', w / 2, 100); q.font = '900 96px Inter'; q.fillText('ПЫЛЕСОС', w / 2, 200); });
const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .5), M('#fff', { map: plateT, r: .4, m: .2 })); plate.position.set(0, 1.35, .22); gate.add(plate);
const room = grp(120, 0, 0);
const rfl = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), M('#c8915a', { r: .6 })); rfl.rotation.x = -Math.PI / 2; rfl.receiveShadow = true; room.add(rfl);
box(14, 5, .3, M('#f6e7c8'), 0, 2.5, -3, room, 0); box(.3, 5, 14, M('#f1dcb4'), -5, 2.5, 0, room, 0);
const sofa = grp(1.2, 0, -2.0, room); box(2.6, .5, 1, M('#5a67d8'), 0, .45, 0, sofa); box(2.6, .8, .3, M('#4c56c0'), 0, .9, -.4, sofa); box(.3, .7, 1, M('#4c56c0'), -1.3, .65, 0, sofa); box(.3, .7, 1, M('#4c56c0'), 1.3, .65, 0, sofa);
box(1.6, 1.1, .1, M('#1d1d24', { r: .2 }), -2.6, 2.1, -2.84, room, .02); box(3, .1, .1, M('#d4a017', { m: .7, r: .3 }), 1.2, 3.0, -2.84, room, 0);
const bucket = grp(-1.2, 0, .3, room); { const bk = new THREE.Mesh(new THREE.CylinderGeometry(.22, .18, .35, 20), M('#3b82f6')); bk.position.y = .18; bk.castShadow = true; bucket.add(bk); }
const mop = grp(0, 0, 0); { box(.04, 1.5, .04, M('#c9a26b'), 0, .75, 0, mop, 0); box(.4, .08, .12, M('#e8e8e8'), 0, .04, 0, mop, .02); }
const drink = grp(0, 0, 0); { const gl = new THREE.Mesh(new THREE.CylinderGeometry(.07, .06, .2, 16), M('#ffb347', { r: .1 })); gl.position.y = .1; drink.add(gl); box(.01, .2, .01, M('#ff4f7b'), .03, .22, 0, drink, 0); }

// ================================================================ cast
const cashier = person({ x: 1.25, z: -2.45, skin: '#f2c9a0', shirt: '#2a9d8f', pants: '#264653', hair: '#3b2a20', cap: '#2a9d8f', apron: '#e9f5f2', seed: 1 });
const guy = person({ skin: '#e8b68a', shirt: '#ff9f1c', pants: '#3d5a80', hair: '#1f1a17', seed: 2 });
const baba = person({ skin: '#f0c9a8', shirt: '#9b5de5', pants: '#6a4c93', hair: '#d9d9d9', bun: true, glasses: true, seed: 3 });
const mayor = person({ skin: '#eab48c', shirt: '#22223b', pants: '#22223b', tophat: true, stache: true, sash: true, seed: 4 });
const me = person({ skin: '#f1c6a0', shirt: '#38b000', pants: '#344e41', hair: '#6b3e1f', seed: 5 });
const barber = person({ x: -1.4, z: -1.8, skin: '#d9a47a', shirt: '#1d3557', pants: '#1d3557', hair: '#111', apron: '#f1faee', seed: 6 });
const dentist = person({ x: -1.2, z: -1.0, skin: '#f2cfae', shirt: '#ffffff', pants: '#cfd8e3', coat: '#ffffff', hair: '#5b3a1e', mask: true, seed: 7 });
const fans = [0, 1, 2].map(i => person({ x: -3.6 + i * .9, z: .4 + (i % 2) * .5, skin: ['#f1c6a0', '#c68c63', '#eab48c'][i], shirt: ['#ef476f', '#118ab2', '#ffd166'][i], pants: '#3a3a4a', hair: ['#2b1b10', '#111', '#8a5a2b'][i], seed: 10 + i }));
const vac = vacuum();
const ALL = [cashier, guy, baba, mayor, me, barber, dentist, ...fans];

// ================================================================ music map (the same table drives mix.py through window.EV)
// dance windows (after each line) get loud music in a trend style; the names are our own beats made in mix.py
const TUNE = { disco: 130, turca: 140, cancan: 126, korob: 145, mont: 126, night: 160, awk: 100, sad: 84, lull: 120 };
const MUS = [['disco', WIN.hook.a, WIN.hook.b], ['turca', WIN.baba.a, WIN.baba.b], ['cancan', WIN.mayor.a, WIN.mayor.b], ['awk', WIN.me.a, WIN.me.b],
  ['korob', WIN.vac.a, WIN.vac.b + .25], ['mont', WIN.mont.a, WIN.mont.b], ['night', WIN.night.a, WIN.night.b + .2], ['sad', WIN.mop.a - .3, WIN.mop.b], ['lull', WIN.ab.a - .5, DUR]];
const musAt = (t) => { for (const [n, a, b] of MUS) if (t >= a && t < b) return { n, ph: (t - a) * TUNE[n] / 60 }; return null; };
const phOf = (n, t) => { const m = MUS.find(x => x[0] === n); return Math.max(0, (t - m[1]) * TUNE[n] / 60); };

// ================================================================ shots: who is where, what they do, the camera
const camP = new THREE.Vector3(), camL = new THREE.Vector3();
function place(p, x, z, ry = 0, vis = true) { p.root.visible = vis; p.root.position.set(x, 0, z); p.root.rotation.y = ry; }
function hideAll() { for (const p of ALL) p.root.visible = false; vac.root.visible = false; for (const k in props) props[k].visible = false; mop.visible = drink.visible = false; disco.visible = false; vac.glasses.visible = false; }
function lightDay(k = 1) { scene.background.set('#bfe6ff'); hemi.intensity = 1.25 * k; sun.intensity = 2.2 * k; for (const s of spots) s.intensity = 0; }
function cam(px, py, pz, lx, ly, lz, u = 0, push = .06) { camP.set(px, py, pz); camL.set(lx, ly, lz); const d = camP.clone().sub(camL).multiplyScalar(-push * eio(clamp(u, 0, 1))); camP.add(d); }
function pay(t, a, dur) { const k = clamp((t - a) / dur, 0, 1); return k; }
function act(t) {
  const s = shotAt(t), u = (t - b0(s)) / (b1(s) - b0(s)), lt = t - b0(s); hideAll(); lightDay();
  shop.visible = s !== 'house' && s !== 'owner' && s !== 'mop' && s !== 'ab'; yard.visible = s === 'house' || s === 'owner'; room.visible = s === 'mop' || s === 'ab';
  place(cashier, 1.25, -2.45, 0); dance(cashier, 'idle', 0, t); faceFor(cashier, t, 'smile'); matShow(-1, false); screenShow('pay', 0);
  const beatLit = (n) => Math.floor(phOf(n, t)) % 4;
  if (s === 'hook') {
    place(guy, 0, 0, .25); const k = pay(t, WIN[s].a, WIN[s].b - WIN[s].a - .35); dance(guy, t < WIN[s].a ? 'idle' : k < 1 ? 'disco' : 'cheer', phOf('disco', t), t); faceFor(guy, t, k < 1 ? 'happy' : 'happy');
    screenShow(k < 1 ? 'pay' : 'paid', k); matShow(k < 1 ? beatLit('disco') : -1, k >= 1); dance(cashier, k < 1 ? 'clap' : 'cheer', phOf('disco', t), t); faceFor(cashier, t, 'happy');
    fans.forEach((f, i) => { place(f, -3.4 + i * .9, .6 + (i % 2) * .5, .6); dance(f, 'idle', 0, t + i); faceFor(f, t, 'smile'); });
    cam(.9, 2.3, 6.6, .45, 1.15, -.9, u, .12); }
  else if (s === 'baba') {
    place(baba, 0, 0, .15); const k = pay(t, WIN[s].a, WIN[s].b - WIN[s].a - .35); dance(baba, t < WIN[s].a ? 'idle' : k < 1 ? 'turca' : 'cheer', phOf('turca', t), t); faceFor(baba, t, k < 1 ? 'happy' : 'happy');
    screenShow(k < 1 ? 'pay' : 'paid', k); matShow(k < 1 ? beatLit('turca') : -1, k >= 1); dance(cashier, 'clap', phOf('turca', t), t); faceFor(cashier, t, 'wow');
    cam(.7, 1.9, 5.2, .5, 1.1, -.8, u, .1); }
  else if (s === 'mayor') {
    props.car.visible = true; place(mayor, .2, .2, -.1); const k = pay(t, WIN[s].a, WIN[s].b - WIN[s].a - .35); dance(mayor, t < WIN[s].a ? 'idle' : k < 1 ? 'cancan' : 'cheer', phOf('cancan', t), t); faceFor(mayor, t, 'happy');
    screenShow(k < 1 ? 'pay' : 'paid', k); matShow(k < 1 ? beatLit('cancan') : -1, k >= 1); dance(cashier, 'clap', phOf('cancan', t), t); faceFor(cashier, t, 'wow');
    fans.forEach((f, i) => { place(f, 1.9 + i * .55, -.4 + i * .5, -1.1); dance(f, 'clap', phOf('cancan', t) + i * .3, t); faceFor(f, t, 'happy'); });
    cam(-.5, 2.0, 6.4, -.3, 1.0, -.8, u, .08); }
  else if (s === 'me') { place(me, 0, 0, 0); dance(me, t < WIN[s].a - .8 ? 'idle' : 'stiff', phOf('awk', t) * 1.6, t); faceFor(me, t, 'wow'); screenShow('pay', clamp(lt * .03, 0, .03)); matShow(Math.floor(lt * 2) % 4, false); faceFor(cashier, t, 'sad'); cam(.5, 1.8, 4.6, .45, 1.1, -.8, u, .1); }
  else if (s === 'fail') { place(me, 0, 0, 0); dance(me, 'slump', 0, t); faceFor(me, t, 'sad'); screenShow('no'); matShow(-1, false); dance(cashier, 'idle', 0, t); faceFor(cashier, t, 'sad');
    cam(.6, 1.75, 2.6, .9, 1.4, -1.6, u, .15); }
  else if (s === 'vac') { place(me, -.95, -1.3, .6); dance(me, 'shock', 0, t); faceFor(me, t, 'wow'); vac.root.visible = true; const a = clamp(lt / Math.min(2.0, WIN.vac.a - b0('vac')), 0, 1);
    vac.root.position.set(lerp(-3.5, 0, eo(a)), 0, lerp(1.5, 0, eo(a))); vac.root.rotation.y = lerp(1.2, 0, eo(a)); vac.body.rotation.set(0, 0, 0); vac.body.position.y = 0; vacEyes(vac, a < 1 ? 'look' : 'happy', t);
    if (t >= WIN.vac.a) { vacDance(phOf('korob', t)); matShow(beatLit('korob'), false); screenShow('pay', clamp((t - WIN.vac.a) / (WIN.vac.b - WIN.vac.a), 0, 1)); }
    faceFor(cashier, t, 'wow'); cam(.3, 1.6, 4.8, .1, .7, -.6, u, .12); }
  else if (s === 'paid') { vac.root.visible = true; vac.root.position.set(0, 0, 0); vac.root.rotation.y = 0; const k = 1;
    vacDance(phOf('korob', Math.min(t, WIN.vac.b + .2)) + Math.max(0, t - WIN.vac.b - .2) * 1.5); vacEyes(vac, 'happy', t); screenShow(k < 1 ? 'pay' : 'paid', k); matShow(k < 1 ? beatLit('korob') : -1, k >= 1);
    place(me, -1.4, -.5, .6); dance(me, k < 1 ? 'shock' : 'cheer', phOf('korob', t), t); faceFor(me, t, k < 1 ? 'wow' : 'happy'); dance(cashier, k < 1 ? 'clap' : 'cheer', phOf('korob', t), t); faceFor(cashier, t, 'happy');
    cam(.2, 1.15, 3.6, .35, .7, -.7, u, .1); }
  else if (s === 'mont') { const ws = WORDS.v8 || [], vt = VO.find(v => v.id === 'v8').t, cuts = [b0(s), ws[10] ? vt + ws[10].s - .1 : b0(s) + 3.5, ws[12] ? vt + ws[12].s - .1 : b0(s) + 5.2, b1(s)];
    const i = t < cuts[1] ? 0 : t < cuts[2] ? 1 : 2, lu = (t - cuts[i]) / (cuts[i + 1] - cuts[i]), key = ['ice', 'barber', 'dent'][i]; props[key].visible = true;
    vac.root.visible = true; vac.root.position.set(0, 0, 0); vac.root.rotation.y = 0; vacDance(t >= WIN.mont.a ? phOf('mont', t) : t * 1.2 + i); vacEyes(vac, 'happy', t); const k = clamp(lu * 1.25, 0, 1); screenShow(k < 1 ? 'pay' : 'paid', k); matShow(k < 1 ? beatLit('korob') : -1, k >= 1);
    place(me, 1.5, -.3, -.5); dance(me, 'cheer', t * 2, t); faceFor(me, t, 'happy');
    if (key === 'barber') { place(barber, -.6, -1.7, .2); dance(barber, 'clap', t * 2, t); faceFor(barber, t, 'wow'); }
    if (key === 'dent') { place(dentist, -.55, -1.3, .3); dance(dentist, 'clap', t * 2, t); faceFor(dentist, t, 'wow'); }
    cam(.3 + i * .1, 1.7, 4.4, -.35, .75, -.8, lu, .1); }
  else if (s === 'night') { lightDay(.18); scene.background.set('#0b0d24'); disco.visible = true; ball.rotation.y = t * 1.2;
    spots.forEach((sp, i) => { sp.intensity = 60; sp.target.position.set(Math.sin(t * 1.5 + i * 2) * 1.5, 0, Math.cos(t * 1.3 + i) * 1.2); });
    vac.root.visible = true; vac.root.position.set(0, 0, 0); vacDance(t >= WIN.night.a ? phOf('night', t) : t * 1.4); vacEyes(vac, 'happy', t); screenShow('pay', clamp(u * .95, 0, 1)); matShow(Math.floor(phOf('night', t)) % 4, false);
    dance(cashier, 'sleep', 0, t); faceFor(cashier, t, 'sleep'); place(me, -1.3, .8, .5); dance(me, 'sleep', 0, t); me.body.position.y = -.25; faceFor(me, t, 'sleep');
    cam(.4, 1.3 + u * .5, 4.2, .3, .7, -.6, u, .1); }
  else if (s === 'house') { vac.root.visible = true; vac.root.position.set(60, 0, 3.2); vac.root.rotation.y = 0; vacDance(t * 2); vacEyes(vac, 'happy', t);
    place(me, 59.0, 3.6, .3); dance(me, 'cheer', t * 2, t); faceFor(me, t, 'happy'); me.root.position.x = 59.0;
    const k = eio(clamp(u * 1.2, 0, 1)); camP.set(60.5 + k * 1.5, 1.2 + k * 3.5, 6 + k * 8); camL.set(60, 1.2 + k * 1.8, 1.5 - k * 2); }
  else if (s === 'owner') { vac.root.visible = true; vac.root.position.set(60.7, 0, 6.3); vac.root.rotation.y = .3; vac.body.rotation.set(0, 0, 0); vac.body.position.y = 0; vacEyes(vac, 'cool', t); vac.glasses.visible = u > .45;
    place(me, 61.5, 6.6, -.6); dance(me, u > .45 ? 'shock' : 'point', 0, t); faceFor(me, t, u > .45 ? 'wow' : 'talk');
    cam(61.2, 1.5, 10.6, 60.1, 1.05, 5.4, u, .1); }
  else if (s === 'mop' || s === 'ab') { mop.visible = true; drink.visible = true; vac.root.visible = true; vac.root.position.set(121.0, .7, -2.0); vac.root.rotation.y = .2; vac.body.rotation.set(-.15, 0, 0); vacEyes(vac, 'cool', t); vac.glasses.visible = true;
    drink.position.set(121.55, .72, -1.75); place(me, 119.3, -.3, .9); dance(me, 'mop', 0, t); faceFor(me, t, 'sad');
    mop.position.set(me.root.position.x + .55 + Math.sin(t * 4) * .2, 0, me.root.position.z + .35); mop.rotation.set(0, .9, .35);
    if (s === 'mop') cam(118.6, 2.0, 4.6, 120.3, .8, -1.2, u, .1); else cam(118.6, 2.2, 5.0, 120.3, .9, -1.2, u, .02); }
  camera.position.copy(camP); camera.lookAt(camL); post.dof.focus = camP.distanceTo(camL); post.dof.aper = .5; post.dof.maxCoc = 10;
  sun.position.set(camL.x + 4, 9, camL.z + 6); sun.target.position.copy(camL);
}
function vacDance(ph) {   // spin, hop on the beat, tilt side to side, little slides
  const b = ph * Math.PI, hop = Math.abs(Math.sin(b)); const bar = Math.floor(ph / 4) % 4;
  vac.body.position.y = hop * .14; vac.body.rotation.set(Math.sin(b) * .12, bar === 2 ? ph * Math.PI * .5 : Math.sin(b * .5) * .5, Math.cos(b) * .18);
  vac.root.position.x += bar === 1 ? Math.sin(b * .5) * .25 : 0; vac.brush.rotation.y = ph * 6; }

// ================================================================ the 2D overlay: captions (word groups), the A/B card
function capt(t) {
  const v = VO.slice().reverse().find(v => t >= v.t); if (!v || t > v.t + (DURS[v.id] ?? 2) + .25) return;
  const ws = WORDS[v.id] || []; let grpw = [];
  if (ws.length) { const rel = t - v.t; let gi = 0; const groups = []; let cur = [];
    for (const w of ws) { cur.push(w); if (cur.length >= 3 || /[.,!?…—]$/.test(w.w)) { groups.push(cur); cur = []; } } if (cur.length) groups.push(cur);
    for (let i = 0; i < groups.length; i++) if (rel >= groups[i][0].s - .05) gi = i; grpw = groups[gi]; }
  else grpw = v.text.split(' ').slice(0, 3).map(w => ({ w }));
  const txt = grpw.map(w => w.w).join(' ').toUpperCase(); g.save(); g.font = '900 78px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  let fs = 78; while (g.measureText(txt).width > 960 && fs > 40) { fs -= 4; g.font = `900 ${fs}px Inter`; }
  g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(txt, W / 2, 1270); g.fillStyle = '#fff'; g.fillText(txt, W / 2, 1270); g.restore(); }
function abCard(t) { const a = clamp((t - b0('ab') - .2) / .4, 0, 1); if (a <= 0) return; g.save(); g.globalAlpha = a;
  g.fillStyle = 'rgba(10,12,30,.55)'; g.fillRect(0, 0, W, H);
  const card = (y, letter, txt, col) => { g.fillStyle = col; g.beginPath(); g.roundRect(90, y, 900, 190, 40); g.fill(); g.fillStyle = '#fff'; g.font = '900 110px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(letter, 200, y + 98);
    g.textAlign = 'left'; g.font = '800 50px Inter'; const ws = txt.split('\n'); ws.forEach((l, i) => g.fillText(l, 290, y + 98 + (i - (ws.length - 1) / 2) * 60)); };
  g.fillStyle = '#fff'; g.font = '900 72px Inter'; g.textAlign = 'center'; g.fillText('КАК ВЕРНУТЬ ДОМ?', W / 2, 520);
  card(620, 'А', 'Научиться\nтанцевать', '#2a9d8f'); card(850, 'Б', 'Выдернуть пылесос\nиз розетки', '#e63946');
  g.font = '800 46px Inter'; g.fillStyle = '#ffd23f'; g.fillText('Пиши в комментах 👇  #нейровыбор', W / 2, 1120); g.restore(); }
function render(t) {
  t = clamp(t, 0, DUR - .01); act(t); post.composer.render();
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (shotAt(t) === 'ab') abCard(t); else capt(t);
}
// events for the mix: voice lines, tunes, payment dings, the sad trombone, the reveal sting
const EV = []; for (const v of VO) EV.push({ t: +v.t.toFixed(3), type: 'vo', id: v.id });
for (const [n, a, b] of MUS) EV.push({ t: +a.toFixed(3), type: 'tune', name: n, d: +(b - a).toFixed(3), bpm: TUNE[n] });
for (const s of ['hook', 'baba', 'mayor']) EV.push({ t: +(WIN[s].b - .35).toFixed(3), type: 'ding' });
EV.push({ t: +(b0('paid') + .02).toFixed(3), type: 'ding' }); { const ws = WORDS.v8 || [], vt = VO.find(v => v.id === 'v8').t, c = [b0('mont'), ws[10] ? vt + ws[10].s - .1 : b0('mont') + 3.5, ws[12] ? vt + ws[12].s - .1 : b0('mont') + 5.2, b1('mont')];
  for (let i = 0; i < 3; i++) EV.push({ t: +(c[i] + (c[i + 1] - c[i]) * .8).toFixed(3), type: 'ding' }); }
EV.push({ t: +(b0('fail') + .1).toFixed(3), type: 'buzz' }, { t: +(b0('fail') + .35).toFixed(3), type: 'trombone' }, { t: +(b0('house') + .3).toFixed(3), type: 'fanfare' }, { t: +(b0('owner') + (b1('owner') - b0('owner')) * .45).toFixed(3), type: 'sting' });
EV.push({ t: +b0('vac').toFixed(3), type: 'roll', d: 2.0 });
await document.fonts.load('900 78px Inter');
window.render = render; window.DUR = DUR; window.EV = EV;
window.SUBS_CUES = VO.map(v => ({ t0: v.t, t1: v.t + (DURS[v.id] ?? 2), text: v.text }));
render(+(QS.get('t') ?? 1)); window.READY = true;
