// Реклама-пример «Пенка», 3D-версия: a vertical 22 s café ad made as 3D motion design (three.js) with a 2D overlay for captions and tags.
// Shots: an alarm clock at dawn → the café front at sunrise → a hero latte (heart forms, steam, beans) and croissants → a phone with the −20% coupon → the end card.
// Everything is built here from code (no photos, no outside models). Fictional business.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920, QS = new URLSearchParams(location.search), SS = +(QS.get('ssaa') || 1);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), ss = x => x * x * (3 - 2 * x), eo = x => 1 - Math.pow(1 - x, 3), lerp = (a, b, k) => a + (b - a) * k;
const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
await document.fonts.load('900 80px Rubik'); await document.fonts.load('700 40px Rubik');
// ---------------------------------------------------------------- timing (same beats as the 2D version: one shot per line)
const BEATS = [['v1', 'alarm', 3.2], ['v2', 'street', 3.4], ['v3', 'cafe', 5.0], ['v4', 'kassa', 4.8], ['v10', 'choice', 0]];
const BT = {}, VO = []; { let tc = .25; for (const [id, shot, minD] of BEATS) { const d = DURS[id] ?? 3, t0 = tc, t1 = t0 + Math.max(d + .35, minD); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .1 }); tc = t1; } }
const DUR = +(BT.choice.t0 + (DURS.v10 ?? 4) + 1.6).toFixed(2); BT.choice.t1 = DUR;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
// ---------------------------------------------------------------- renderer + overlay
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(SS); renderer.setSize(W, H); renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const ov = document.getElementById('ov'); ov.width = W * SS; ov.height = H * SS; ov.style.width = W + 'px'; ov.style.height = H + 'px'; const g = ov.getContext('2d'); g.scale(SS, SS);
const pmrem = new THREE.PMREMGenerator(renderer), ENV = pmrem.fromScene(new RoomEnvironment(), .04).texture;
// ---------------------------------------------------------------- textures drawn on canvases
function canvasTex(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } t.userData = { c, x, draw }; return t; }
function gradTex(stops) { return canvasTex(4, 512, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); stops.forEach(([o, c]) => gr.addColorStop(o, c)); x.fillStyle = gr; x.fillRect(0, 0, w, h); }); }
const WOOD = canvasTex(1024, 1024, (x, w, h) => { x.fillStyle = '#6a3e22'; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const y = hash(i) * h, a = .05 + hash(i * 3) * .12; x.strokeStyle = hash(i * 7) > .5 ? `rgba(30,14,6,${a})` : `rgba(190,120,70,${a})`; x.lineWidth = 1 + hash(i * 5) * 5; x.beginPath(); for (let k = 0; k <= 20; k++) { const xx = k / 20 * w; x.lineTo(xx, y + Math.sin(k * .7 + i) * 6 + Math.sin(k * .21 + i * 2) * 14); } x.stroke(); }
  for (let i = 0; i < 6; i++) { const y = i * h / 6; x.fillStyle = 'rgba(20,8,2,.35)'; x.fillRect(0, y, w, 3); } }, [2, 2]);
const DARKWOOD = canvasTex(1024, 1024, (x, w, h) => { x.drawImage(WOOD.userData.c, 0, 0); x.fillStyle = 'rgba(20,10,6,.55)'; x.fillRect(0, 0, w, h); }, [2, 2]);
function latteDraw(x, w, h, k) { x.clearRect(0, 0, w, h); const gr = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, '#c8925a'); gr.addColorStop(.75, '#a46a38'); gr.addColorStop(.93, '#7a4520'); gr.addColorStop(1, '#5a2e12'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(240,220,190,${.04 + hash(i) * .05})`; x.beginPath(); x.arc(w / 2 + (hash(i * 3) - .5) * w * .7, h / 2 + (hash(i * 5) - .5) * h * .7, 4 + hash(i * 7) * 14, 0, 7); x.fill(); }
  if (k > 0) { x.save(); x.translate(w / 2, h * .54); x.scale(k, k); x.shadowColor = 'rgba(250,240,225,.9)'; x.shadowBlur = 18; x.fillStyle = '#f6ead8'; x.beginPath(); x.moveTo(0, 150); x.bezierCurveTo(-260, -20, -170, -230, 0, -110); x.bezierCurveTo(170, -230, 260, -20, 0, 150); x.fill();
    x.shadowBlur = 0; x.strokeStyle = 'rgba(200,150,100,.6)'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, -150); x.lineTo(0, 170); x.stroke(); x.restore(); } }
const LATTE = canvasTex(512, 512, (x, w, h) => latteDraw(x, w, h, 0));
const SOFT = canvasTex(128, 128, (x, w, h) => { const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.5, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
const BEANTEX = canvasTex(256, 128, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a1e10'); gr.addColorStop(.5, '#5a3018'); gr.addColorStop(1, '#2a140a'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = '#140804'; for (const u of [.25, .75]) x.fillRect(u * w - 3, 0, 6, h); });
const FLAKY = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#d8922e'; x.fillRect(0, 0, w, h); for (let i = 0; i < 120; i++) { x.strokeStyle = hash(i) > .5 ? 'rgba(255,220,140,.35)' : 'rgba(140,70,10,.3)'; x.lineWidth = 1 + hash(i * 3) * 3; const y = hash(i * 5) * h; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w * .3, y + 10, w * .6, y - 10, w, y); x.stroke(); } });
function dialDraw(x, w, h) { x.fillStyle = '#fbf8f0'; x.beginPath(); x.arc(w / 2, h / 2, w / 2, 0, 7); x.fill(); x.fillStyle = '#1a1a1a'; x.font = '900 70px Rubik'; x.textAlign = 'center'; x.textBaseline = 'middle'; [['12', 0], ['3', 1], ['6', 2], ['9', 3]].forEach(([n, i]) => { const a = i * Math.PI / 2; x.fillText(n, w / 2 + Math.sin(a) * w * .36, h / 2 - Math.cos(a) * h * .36); });
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r0 = i % 5 ? .45 : .42; x.strokeStyle = '#333'; x.lineWidth = i % 5 ? 2 : 5; x.beginPath(); x.moveTo(w / 2 + Math.sin(a) * w * r0, h / 2 - Math.cos(a) * h * r0); x.lineTo(w / 2 + Math.sin(a) * w * .48, h / 2 - Math.cos(a) * h * .48); x.stroke(); }
  const hand = (a, l, lw, c) => { x.strokeStyle = c; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(w / 2, h / 2); x.lineTo(w / 2 + Math.sin(a) * l, h / 2 - Math.cos(a) * l); x.stroke(); };
  hand((6.5 / 12) * Math.PI * 2, w * .24, 14, '#1a1a1a'); hand(Math.PI, w * .36, 9, '#1a1a1a'); hand(Math.PI * .1, w * .38, 4, '#d8322a'); x.fillStyle = '#d8322a'; x.beginPath(); x.arc(w / 2, h / 2, 14, 0, 7); x.fill(); }
const DIAL = canvasTex(512, 512, dialDraw);
const SIGNTEX = canvasTex(1024, 300, (x, w, h) => { x.fillStyle = '#4a2a18'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f0c890'; x.lineWidth = 10; x.strokeRect(14, 14, w - 28, h - 28); x.font = '900 190px Rubik'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = '#ffb050'; x.shadowBlur = 30; x.fillStyle = '#ffe2b0'; x.fillText('ПЕНКА', w / 2 + 70, h / 2 + 10);
  x.shadowBlur = 0; x.fillStyle = '#ffe2b0'; x.beginPath(); x.ellipse(170, 150, 70, 58, 0, 0, 7); x.fill(); x.fillStyle = '#4a2a18'; x.beginPath(); x.ellipse(170, 128, 58, 20, 0, 0, 7); x.fill(); });
const AWNING = canvasTex(512, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f4e6cc' : '#b8382a'; x.fillRect(i * w / 8, 0, w / 8, h); } });
const SHOPWIN = canvasTex(512, 512, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffcf80'); gr.addColorStop(1, '#ff9a40'); x.fillStyle = gr; x.fillRect(0, 0, w, h); for (let i = 0; i < 3; i++) { x.fillStyle = 'rgba(255,240,200,.9)'; x.beginPath(); x.ellipse(90 + i * 165, 60, 46, 24, 0, 0, 7); x.fill(); }
  x.fillStyle = 'rgba(90,40,10,.55)'; x.fillRect(0, 330, w, 30); for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(80,36,10,.5)'; x.beginPath(); x.ellipse(70 + i * 125, 310, 40, 50, 0, 0, 7); x.fill(); x.fillRect(40 + i * 125, 300, 60, 40); } x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.moveTo(40, 0); x.lineTo(180, 0); x.lineTo(60, h); x.lineTo(0, h); x.fill(); });
function couponDraw(x, w, h) { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ff9a3a'); gr.addColorStop(1, '#ff5a2a'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '900 64px Rubik'; x.fillText('КУПОН', w / 2, 170); x.font = '900 165px Rubik'; x.fillText('−20%', w / 2, 430); x.font = '900 58px Rubik'; x.fillText('НА ПЕРВЫЙ', w / 2, 610); x.fillText('КОФЕ', w / 2, 680);
  x.fillStyle = '#fff'; x.beginPath(); x.roundRect(w / 2 - 170, 800, 340, 100, 50); x.fill(); x.fillStyle = '#ff5a2a'; x.font = '900 56px Rubik'; x.fillText('ПЕНКА', w / 2, 852); x.setLineDash([16, 14]); x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 5; x.strokeRect(30, 40, w - 60, h - 80); }
const COUPON = canvasTex(500, 1000, couponDraw);
// ---------------------------------------------------------------- models
const ceramic = new THREE.MeshPhysicalMaterial({ color: '#f6f2ea', roughness: .22, clearcoat: 1, clearcoatRoughness: .08, side: THREE.DoubleSide });
function cupModel() { const gp = new THREE.Group();
  const prof = [[0, 0], [.34, 0], [.38, .02], [.42, .08], [.5, .32], [.56, .6], [.585, .68], [.57, .69], [.535, .62], [.47, .32], [.39, .1], [.3, .07], [0, .07]].map(([a, b]) => new THREE.Vector2(a, b));
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 96), ceramic); body.position.y = .045; body.castShadow = body.receiveShadow = true; gp.add(body);
  const h = new THREE.Mesh(new THREE.TorusGeometry(.16, .045, 20, 48, Math.PI * 1.25), ceramic); h.position.set(.55, .425, 0); h.rotation.z = -Math.PI * .62; h.castShadow = true; gp.add(h);
  const cof = new THREE.Mesh(new THREE.CircleGeometry(.545, 96), new THREE.MeshPhysicalMaterial({ map: LATTE, roughness: .35, clearcoat: .4 })); cof.rotation.x = -Math.PI / 2; cof.position.y = .655; gp.add(cof);
  const sau = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.7, 0], [.86, .03], [.95, .08], [.93, .095], [.82, .06], [.45, .04], [0, .04]].map(([a, b]) => new THREE.Vector2(a, b)), 96), ceramic); sau.position.y = .002; sau.castShadow = sau.receiveShadow = true; gp.add(sau);
  return gp; }
function steamModel(n = 7) { const gp = new THREE.Group(); for (let i = 0; i < n; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: SOFT, transparent: true, depthWrite: false, opacity: 0, color: '#ffffff' })); sp.userData.seed = i; gp.add(sp); } gp.userData.update = (t, a = 1) => {
  gp.children.forEach((sp, i) => { const k = (t * .28 + i / gp.children.length) % 1; sp.position.set(Math.sin(t * 1.3 + i * 2) * .12 * k + (hash(i) - .5) * .2, .75 + k * 1.3, Math.cos(t + i) * .08 * k); const sc = .16 + k * .5; sp.scale.set(sc, sc * 1.5, 1); sp.material.opacity = a * .3 * Math.sin(Math.PI * k); }); }; return gp; }
const beanGeo = new THREE.SphereGeometry(1, 24, 16), beanMat = new THREE.MeshStandardMaterial({ map: BEANTEX, roughness: .38, metalness: 0 });
function bean(s = 1) { const m = new THREE.Mesh(beanGeo, beanMat); m.scale.set(.075 * s, .05 * s, .1 * s); m.castShadow = true; return m; }
function croissantModel() { const pts = []; for (let i = 0; i <= 40; i++) { const a = (i / 40 - .5) * 2.3; pts.push(new THREE.Vector3(Math.sin(a) * .42, 0, .42 - Math.cos(a) * .42)); }
  const curve = new THREE.CatmullRomCurve3(pts), TS = 96, RS = 28, geo = new THREE.TubeGeometry(curve, TS, 1, RS, false), pos = geo.attributes.position, col = [], v = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i <= TS; i++) { const k = i / TS, rad = .03 + .17 * Math.pow(Math.sin(Math.PI * k), .9) * (1 + .1 * Math.abs(Math.sin(k * Math.PI * 7))); curve.getPointAt(k, c);
    for (let j = 0; j <= RS; j++) { const n = i * (RS + 1) + j; v.fromBufferAttribute(pos, n).sub(c); const top = v.y > 0 ? 1 : .55; v.multiplyScalar(rad); v.y *= top * .9; v.add(c); v.y += rad * .5; pos.setXYZ(n, v.x, v.y, v.z);
      const ridge = Math.abs(Math.sin(k * Math.PI * 7)), shade = .62 + .38 * ridge * (v.y > rad * .5 ? 1 : .6); col.push(.62 * shade + .04, .3 * shade + .02, .06 * shade); } }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .45, clearcoat: .35, clearcoatRoughness: .4 })); m.castShadow = m.receiveShadow = true; const gp = new THREE.Group(); m.position.z = -.2; gp.add(m); return gp; }
function plateModel(r = .7) { const m = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [r * .8, 0], [r, .04], [r * 1.05, .07], [r * 1.02, .08], [r * .85, .045], [0, .03]].map(([a, b]) => new THREE.Vector2(a, b)), 96), ceramic); m.receiveShadow = m.castShadow = true; return m; }
function alarmModel() { const gp = new THREE.Group(), red = new THREE.MeshPhysicalMaterial({ color: '#d02a22', metalness: .55, roughness: .28, clearcoat: 1 }), chrome = new THREE.MeshStandardMaterial({ color: '#dddddd', metalness: 1, roughness: .18 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .3, 64), red); body.rotation.x = Math.PI / 2; body.castShadow = true; gp.add(body);
  const face = new THREE.Mesh(new THREE.CircleGeometry(.44, 64), new THREE.MeshStandardMaterial({ map: DIAL, roughness: .4 })); face.position.z = .152; gp.add(face);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.46, .035, 16, 64), chrome); ring.position.z = .155; gp.add(ring);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(.45, 64), new THREE.MeshPhysicalMaterial({ transparent: true, opacity: .12, roughness: 0, clearcoat: 1, color: '#ffffff' })); glass.position.z = .17; gp.add(glass);
  const bells = []; for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), chrome); b.position.set(sx * .3, .52, 0); b.rotation.z = -sx * .45; b.castShadow = true; gp.add(b); bells.push(b); }
  const hammer = new THREE.Mesh(new THREE.BoxGeometry(.05, .2, .05), chrome); hammer.position.set(0, .6, 0); gp.add(hammer);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.22, .03, 12, 32, Math.PI), chrome); handle.position.set(0, .55, 0); gp.add(handle);
  for (const sx of [-1, 1]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.04, .06, .22, 16), chrome); l.position.set(sx * .3, -.52, 0); l.rotation.z = sx * .4; l.castShadow = true; gp.add(l); }
  gp.userData.hammer = hammer; return gp; }
function phoneModel() { const gp = new THREE.Group(); const body = new THREE.Mesh(new RoundedBoxGeometry(.78, 1.56, .08, 6, .1), new THREE.MeshPhysicalMaterial({ color: '#16161a', roughness: .25, metalness: .4, clearcoat: 1 })); body.castShadow = true; gp.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.7, 1.44), new THREE.MeshBasicMaterial({ map: COUPON, toneMapped: false })); scr.position.z = .041; gp.add(scr);
  const cam = new THREE.Mesh(new THREE.CircleGeometry(.025, 24), new THREE.MeshBasicMaterial({ color: '#000' })); cam.position.set(0, .68, .043); gp.add(cam); return gp; }
function table(tex = WOOD, w = 8, d = 8) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tex, roughness: .55 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m; }
function lights(sc, { key = '#fff1dc', ki = 2.6, kp = [3, 5, 4], hemi = ['#ffe8cc', '#3a2418', .6], env = .9, sh = 3 } = {}) {
  sc.environment = ENV; sc.environmentIntensity = env; sc.add(new THREE.HemisphereLight(hemi[0], hemi[1], hemi[2]));
  const d = new THREE.DirectionalLight(key, ki); d.position.set(...kp); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -.0002; d.shadow.normalBias = .02; d.shadow.radius = 6; Object.assign(d.shadow.camera, { left: -sh, right: sh, top: sh, bottom: -sh, near: .5, far: 30 }); sc.add(d); return d; }
// ---------------------------------------------------------------- scenes
const cam = new THREE.PerspectiveCamera(30, W / H, .05, 200);
const S = {};
{ // alarm: cold dawn, a red alarm clock on a nightstand, a crumpled blanket behind
  const sc = new THREE.Scene(); sc.background = gradTex([[0, '#0e1a30'], [.6, '#24395a'], [1, '#0a1220']]); lights(sc, { key: '#bcd4ff', ki: 2.2, kp: [-3, 4, 3], hemi: ['#9ab8ff', '#101820', .45], env: .5 });
  const top = table(WOOD, 4, 3); sc.add(top); const al = alarmModel(); al.position.set(0, .64, 0); sc.add(al);
  const blanket = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.MeshStandardMaterial({ color: '#4a6aa0', roughness: .95 })); blanket.scale.set(2.4, .6, 1); blanket.position.set(.6, .2, -2.4); sc.add(blanket);
  const pillow = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.MeshStandardMaterial({ color: '#e8eef8', roughness: .9 })); pillow.scale.set(.9, .35, .6); pillow.position.set(-1.4, .3, -2.6); sc.add(pillow);
  const winLight = new THREE.SpotLight('#9ec4ff', 30, 12, .5, .8); winLight.position.set(-4, 4, 2); winLight.target = al; sc.add(winLight);
  S.alarm = { sc, upd: (t, u, dt) => { const ring = dt < 2.3 ? 1 : 0; al.rotation.z = Math.sin(t * 55) * .06 * ring; al.position.x = Math.sin(t * 43) * .015 * ring; al.userData.hammer.rotation.z = Math.sin(t * 70) * .6 * ring;
    cam.position.set(lerp(-1.2, .6, ss(u)), lerp(1.9, 1.5, u), lerp(6.8, 5.4, ss(u))); cam.lookAt(0, .75, 0); } };
}
{ // street: the café front at sunrise; the camera glides to the door
  const sc = new THREE.Scene(); sc.background = gradTex([[0, '#6a8ac8'], [.55, '#f0b890'], [1, '#ffd8a8']]); lights(sc, { key: '#ffd2a0', ki: 3.0, kp: [-6, 3, 6], hemi: ['#cfe0ff', '#6a4a3a', .8], env: .6, sh: 6 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshStandardMaterial({ color: '#8a8a90', roughness: .9 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; sc.add(ground);
  const curb = new THREE.Mesh(new THREE.BoxGeometry(30, .15, .4), new THREE.MeshStandardMaterial({ color: '#c8c8cc', roughness: .8 })); curb.position.set(0, .075, 3); curb.receiveShadow = true; sc.add(curb);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(9, 7, .4), new THREE.MeshStandardMaterial({ color: '#e6d8c4', roughness: .85 })); wall.position.set(0, 3.5, -.2); wall.receiveShadow = true; sc.add(wall);
  const base = new THREE.Mesh(new THREE.BoxGeometry(9, .6, .5), new THREE.MeshStandardMaterial({ color: '#3a2a22', roughness: .7 })); base.position.set(0, .3, 0); sc.add(base);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), new THREE.MeshBasicMaterial({ map: SHOPWIN, toneMapped: false })); win.position.set(-1.6, 2.1, .02); sc.add(win);
  const frm = new THREE.MeshStandardMaterial({ color: '#2a1c14', roughness: .5 }); for (const [x, y, w, h] of [[-1.6, .85, 3.4, .12], [-1.6, 3.35, 3.4, .12], [-3.25, 2.1, .12, 2.6], [.05, 2.1, .12, 2.6], [-1.6, 2.1, .08, 2.4]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .14), frm); b.position.set(x, y, .06); b.castShadow = true; sc.add(b); }
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.9, .1), new THREE.MeshStandardMaterial({ map: WOOD, roughness: .5 })); door.position.set(1.7, 1.45, .03); door.castShadow = true; sc.add(door);
  const dglass = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), new THREE.MeshBasicMaterial({ color: '#ffc070', toneMapped: false })); dglass.position.set(1.7, 2.0, .09); sc.add(dglass);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(.06, 16, 12), new THREE.MeshStandardMaterial({ color: '#d8b060', metalness: 1, roughness: .2 })); knob.position.set(2.25, 1.4, .12); sc.add(knob);
  const aw = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.1), new THREE.MeshStandardMaterial({ map: AWNING, roughness: .8, side: THREE.DoubleSide })); aw.position.set(0, 3.95, .55); aw.rotation.x = -.95; aw.castShadow = true; sc.add(aw);
  const sign = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.05, .16), [frm, frm, frm, frm, new THREE.MeshBasicMaterial({ map: SIGNTEX, toneMapped: false }), frm]); sign.position.set(0, 5.0, .1); sign.castShadow = true; sc.add(sign);
  const glow = new THREE.PointLight('#ffb060', 6, 6, 1.5); glow.position.set(-1.2, 2, 1.2); sc.add(glow);
  for (const x of [-3.9, 3.0]) { const pot = new THREE.Mesh(new THREE.CylinderGeometry(.32, .26, .6, 24), new THREE.MeshStandardMaterial({ color: '#c8643a', roughness: .7 })); pot.position.set(x, .3, .7); pot.castShadow = true; sc.add(pot);
    for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(.24, 16, 12), new THREE.MeshStandardMaterial({ color: i % 2 ? '#3a7a3a' : '#4a8a40', roughness: .8 })); l.position.set(x + (hash(i) - .5) * .4, .75 + hash(i * 3) * .4, .7 + (hash(i * 5) - .5) * .3); l.castShadow = true; sc.add(l); } }
  const st = steamModel(5); st.position.set(-.5, 3.9, .7); st.scale.setScalar(.8); sc.add(st);
  S.street = { sc, upd: (t, u) => { st.userData.update(t, .6); const k = ss(u); cam.position.set(lerp(-2.0, 1.4, k), lerp(2.6, 2.0, k), lerp(26, 13, k)); cam.lookAt(lerp(-.2, .8, k), lerp(3.3, 2.7, k), 0); } };
}
{ // cafe: the hero latte on a wooden table, the heart forms; croissants on a plate; beans tumble in
  const sc = new THREE.Scene(); sc.background = gradTex([[0, '#2a1810'], [.5, '#5a3420'], [1, '#1a0e08']]); lights(sc, { key: '#ffe4c0', ki: 2.8, kp: [-2.5, 4, 2.5], hemi: ['#ffd8b0', '#2a1408', .5], env: .8 });
  const rim = new THREE.DirectionalLight('#ffb070', 2.2); rim.position.set(3, 2, -3); sc.add(rim);
  sc.add(table()); const c = cupModel(); sc.add(c); const st = steamModel(8); sc.add(st);
  const pl = plateModel(.75); pl.position.set(1.7, 0, -.4); sc.add(pl); const cr1 = croissantModel(); cr1.position.set(1.6, .06, -.55); cr1.rotation.y = .4; sc.add(cr1); const cr2 = croissantModel(); cr2.position.set(1.85, .12, -.2); cr2.rotation.y = -.9; cr2.scale.setScalar(.85); sc.add(cr2);
  const st2 = steamModel(5); st2.position.set(1.7, -.3, -.4); sc.add(st2);
  const beans = []; for (let i = 0; i < 18; i++) { const b = bean(1); b.userData = { x: (hash(i) - .5) * 2.8, z: (hash(i * 3) - .5) * 1.8 + .3, d: hash(i * 7) * .8, r: hash(i * 11) * 6 }; sc.add(b); beans.push(b); }
  S.cafe = { sc, upd: (t, u, dt) => { const hk = ss(seg(t, WT('v3', 3) - .3, WT('v3', 3) + .9)); if (LATTE.userData.k !== hk) { latteDraw(LATTE.userData.x, 512, 512, hk); LATTE.needsUpdate = true; LATTE.userData.k = hk; }
    st.userData.update(t, 1); st2.userData.update(t + 3, ss(seg(t, WT('v3', 8) - .2, WT('v3', 8) + .5)) * .9);
    beans.forEach((b, i) => { const ft = seg(dt, .2 + b.userData.d, .9 + b.userData.d), y = lerp(3, .05, ft * ft); b.position.set(b.userData.x, ft >= 1 ? .05 : y, b.userData.z); b.rotation.set(b.userData.r + (1 - ft) * 6, b.userData.r * 2, (1 - ft) * 4); b.visible = ft > 0; });
    const pan = ss(seg(t, WT('v3', 8) - .4, WT('v3', 8) + .5)), orb = lerp(-.25, .15, u);
    const cx = lerp(0, 1.7, pan), cz = lerp(0, -.4, pan), r = lerp(6.4, 5.6, pan); cam.position.set(cx + Math.sin(orb) * r, lerp(3.4, 3.0, pan), cz + Math.cos(orb) * r); cam.lookAt(cx, lerp(.35, .15, pan), cz); } };
}
{ // kassa: the phone with the coupon turns to camera over the counter; a cup waits behind
  const sc = new THREE.Scene(); sc.background = gradTex([[0, '#3a2014'], [.6, '#8a5030'], [1, '#2a160c']]); lights(sc, { key: '#ffe0b8', ki: 2.5, kp: [-2, 4, 3], hemi: ['#ffd8b0', '#2a1408', .55], env: .9 });
  const rim = new THREE.DirectionalLight('#ff9a50', 2.0); rim.position.set(3, 2, -2); sc.add(rim);
  sc.add(table()); const c = cupModel(); c.position.set(1.0, 0, -1.0); c.scale.setScalar(.8); sc.add(c); const st = steamModel(6); st.position.copy(c.position); st.scale.setScalar(.8); sc.add(st);
  const ph = phoneModel(); sc.add(ph); for (let i = 0; i < 9; i++) { const b = bean(1); b.position.set((i % 2 ? 1 : -1) * (.75 + hash(i + 40) * .9), .05, (hash(i + 50) - .5) * 2.4); b.rotation.set(hash(i) * 6, hash(i * 2) * 6, 0); sc.add(b); }
  S.kassa = { sc, upd: (t, u, dt) => { st.userData.update(t, .8); const k = eo(seg(dt, 0, .9)), pop = Math.sin(Math.PI * seg(t, WT('v4', 10) - .1, WT('v4', 10) + .3)) * .08;
    ph.position.set(lerp(-2.4, -.1, k), .045 + pop * .3, lerp(.5, -.1, k)); ph.rotation.set(-Math.PI / 2, 0, lerp(1.1, .12, k)); ph.scale.setScalar(1 + pop);
    cam.position.set(lerp(.3, 0, u), lerp(5.6, 5.0, ss(u)), lerp(2.6, 2.2, ss(u))); cam.lookAt(0, 0, .05); } };
}
{ // end card: the cup on dark wood, beans around, slow orbit; text drawn on the overlay
  const sc = new THREE.Scene(); sc.background = gradTex([[0, '#1e110a'], [.5, '#4a2a18'], [1, '#140a06']]); lights(sc, { key: '#ffe0b8', ki: 3.0, kp: [-2, 5, 2], hemi: ['#ffd8b0', '#1a0c06', .4], env: .7 });
  const rim = new THREE.DirectionalLight('#ffa060', 2.6); rim.position.set(2.5, 1.5, -3); sc.add(rim);
  sc.add(table(DARKWOOD)); const c = cupModel(); sc.add(c); const st = steamModel(8); sc.add(st);
  for (let i = 0; i < 26; i++) { const b = bean(1); const a = hash(i) * 6.28, r = 1.1 + hash(i * 3) * 1.4; b.position.set(Math.cos(a) * r, .05, Math.sin(a) * r); b.rotation.set(hash(i * 5) * 6, hash(i * 7) * 6, 0); sc.add(b); }
  const cr = croissantModel(); cr.position.set(-1.5, 0, .9); cr.rotation.y = 1.2; cr.scale.setScalar(.9); sc.add(cr);
  S.choice = { sc, upd: (t, u) => { if (LATTE.userData.k !== 1) { latteDraw(LATTE.userData.x, 512, 512, 1); LATTE.needsUpdate = true; LATTE.userData.k = 1; } st.userData.update(t, 1); const a = lerp(.5, -.1, u);
    cam.position.set(Math.sin(a) * 6.6, 3.4, Math.cos(a) * 6.6); cam.lookAt(0, 1.55, 0); } };
}
// ---------------------------------------------------------------- overlay: captions, tags, battery, end card, vignette
function txt(s, x, y, sz, col, wt = 900, stroke = 0, al = 'center') { g.font = `${wt} ${sz}px Rubik`; g.textAlign = al; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (stroke) { g.lineWidth = stroke; g.strokeStyle = 'rgba(0,0,0,.9)'; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); }
function tag(s, x, y, col, a, sz = 60, rot = -.05) { if (a <= 0) return; const k = Math.min(1, a); g.save(); g.globalAlpha = k; g.translate(x, y); g.rotate(rot); const sc = .5 + .5 * eo(k) + .12 * Math.sin(k * Math.PI); g.scale(sc, sc); g.font = `900 ${sz}px Rubik`; const w = g.measureText(s).width + 70;
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 30; g.shadowOffsetY = 10; g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, -sz * .85, w, sz * 1.7, 24); g.fill(); g.shadowColor = 'transparent'; txt(s, 0, 4, sz, '#fff'); g.restore(); }
function battery(x, y, k, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 24; g.fillStyle = 'rgba(14,14,20,.85)'; g.beginPath(); g.roundRect(x - 150, y - 60, 280, 120, 24); g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 7; g.strokeStyle = '#fff'; g.beginPath(); g.roundRect(x - 150, y - 60, 280, 120, 24); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x + 134, y - 26, 26, 52, 8); g.fill();
  const col = k < .2 ? '#ff3b3b' : k < .6 ? '#ffd23a' : '#3ad46a'; g.fillStyle = col; if (k > .01) { g.beginPath(); g.roundRect(x - 136, y - 46, 252 * k, 92, 14); g.fill(); } else if (Math.sin(NOW * 10) > 0) { g.beginPath(); g.roundRect(x - 136, y - 46, 20, 92, 6); g.fill(); }
  txt('СИЛЫ ' + Math.round(k * 100) + '%', x, y + 112, 48, '#fff', 900, 12); g.restore(); }
function captions(t) { const v = [...VO].reverse().find(v => t >= v.t - .05); if (!v || v.id === 'v10') return; const ws = WORDS[v.id] || [], end = v.t + (DURS[v.id] ?? 2) + .25; if (t > end) return;
  const chunks = []; let cur = []; ws.forEach((w, i) => { cur.push(i); const len = cur.reduce((s, j) => s + ws[j][0].length + 1, 0); if (len > 15 || /[.,!?:—]$/.test(w[0]) || cur.length >= 3) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let wi = 0; ws.forEach((w, i) => { if (t >= v.t + w[1]) wi = i; }); const ch = chunks.find(c => c.includes(wi)) || chunks[0]; if (!ch) return; const c0 = v.t + ws[ch[0]][1], pk = eo(seg(t, c0, c0 + .14));
  g.save(); g.translate(515, 1340); g.scale(.85 + .15 * pk, .85 + .15 * pk); g.font = '900 82px Rubik'; const parts = ch.map(j => ws[j][0].toUpperCase().replace(/[«»]/g, '')), sp = 24, wsz = parts.map(p => g.measureText(p).width), tot = wsz.reduce((a, b) => a + b, 0) + sp * (parts.length - 1);
  const k = Math.min(1, 900 / tot); g.scale(k, k); let x = -tot / 2; parts.forEach((p, n) => { const on = ch[n] === wi; txt(p, x + wsz[n] / 2, 0, 82, on ? '#ffd23a' : '#ffffff', 900, 16); x += wsz[n] + sp; }); g.restore(); }
function endCard(t) { const t0 = BT.choice.t0, a1 = eo(seg(t, WT('v10', 0) - .1, WT('v10', 0) + .35)), a2 = eo(seg(t, WT('v10', 2) - .1, WT('v10', 2) + .35)), a3 = seg(t, WT('v10', 4) - .1, WT('v10', 4) + .3);
  g.save(); g.globalAlpha = a1; txt('КОФЕЙНЯ', 515, 330, 54, '#ffd8a0', 900, 10); g.translate(515, 460); g.scale(.85 + .15 * a1, .85 + .15 * a1); g.shadowColor = 'rgba(255,170,80,.6)'; g.shadowBlur = 40; txt('ПЕНКА', 0, 0, 190, '#fff1dc', 900, 20); g.restore();
  g.save(); g.globalAlpha = a2; txt('Заряжает с первого глотка!', 515, 600, 50, '#ffffff', 700, 10); g.restore(); tag('−20% НА ПЕРВЫЙ КОФЕ', 515, 740, '#e8443c', a3, 54, -.03); }
function vignette(a = .5) { const gr = g.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .5, H * .78); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
let NOW = 0;
function render(t) { NOW = t; const s = shotAt(t), b = BT[s], u = seg(t, b.t0, b.t1), dt = t - b.t0; S[s].upd(t, u, dt); renderer.render(S[s].sc, cam);
  g.clearRect(0, 0, W, H); vignette(.45);
  if (s === 'alarm') battery(540, 470, 0, ss(seg(t, WT('v1', 3) - .5, WT('v1', 3) - .2)));
  if (s === 'cafe') { tag('3 МИН', 330, 470, '#ff8a3a', seg(t, WT('v3', 5) - .15, WT('v3', 5) + .2)); tag('ИЗ ПЕЧИ', 720, 520, '#c84a3a', seg(t, WT('v3', 10) - .15, WT('v3', 10) + .2), 56, .05); }
  if (s === 'kassa') { battery(540, 250, ss(seg(t, WT('v4', 10) + .5, b.t1)), ss(seg(t, WT('v4', 10) + .5, WT('v4', 10) + .8))); }
  if (s === 'choice') endCard(t); else captions(t);
  const cuts = BEATS.slice(1).map(([, n]) => BT[n].t0), fl = Math.max(0, ...cuts.map(c => 1 - Math.abs(t - c) / .12)); if (fl > 0) { g.fillStyle = `rgba(255,245,230,${fl * .55})`; g.fillRect(0, 0, W, H); }
  g.globalAlpha = 1; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${.025 * hash(i + Math.floor(t * 30) * 7)})`; g.fillRect(hash(i * 3 + Math.floor(t * 30)) * W, hash(i * 5 + Math.floor(t * 30)) * H, 2, 2); } }
function events() { const ev = [], at = (n, o = 0) => BT[n].t0 + o;
  ev.push({ t: at('alarm', .05), type: 'alarm', d: 2.1 }); for (const [, n] of BEATS.slice(1)) ev.push({ t: at(n), type: 'whoosh' });
  ev.push({ t: at('street', .1), type: 'beat', d: DUR - at('street') - .3, bpm: 112 });
  for (const [id, wi] of [['v3', 5], ['v3', 10], ['v4', 10]]) ev.push({ t: WT(id, wi) - .1, type: 'pop' }); ev.push({ t: WT('v10', 4) - .1, type: 'pop' });
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id })); for (const [, n] of BEATS) ev.push({ t: BT[n].t0, type: 'cue', name: n });
  return ev.sort((a, b) => a.t - b.t); }
window.render = render; window.DUR = DUR; window.EV = events();
window.SUBS_CUES = VO.filter(v => v.id !== 'v10').map(v => ({ t0: v.t, t1: v.t + (DURS[v.id] ?? 2), text: (LINES.find(l => l.id === v.id) || {}).text }));
render(+(QS.get('t') ?? 8)); window.READY = true;
