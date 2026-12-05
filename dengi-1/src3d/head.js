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
