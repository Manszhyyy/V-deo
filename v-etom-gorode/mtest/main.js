// mocap test: a blocky person driven by a CMU motion-capture clip (boxes hung on the mannequin's bones)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); renderer.setSize(W, H); renderer.shadowMap.enabled = true;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#bfe3d4');
const cam = new THREE.PerspectiveCamera(38, W / H, .05, 100); cam.position.set(0, 1.3, 4.6); cam.lookAt(0, 1.0, 0);
scene.add(new THREE.HemisphereLight('#fff', '#888', 1.4)); const sun = new THREE.DirectionalLight('#fff', 2); sun.position.set(3, 6, 4); sun.castShadow = true; scene.add(sun);
const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ color: '#eee' })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const CLIP = QS.get('clip') || '143_35-macarena-dance';
const gl = await loader.loadAsync(`mocap/${CLIP}.glb`);
const root = gl.scene; scene.add(root); root.updateMatrixWorld(true);
const bones = {}; root.traverse(o => { if (o.isBone) bones[o.name] = o; if (o.isMesh) o.visible = false; });
window.BONES = Object.keys(bones);
// bind-pose height → scale the rig to 1.75 m
const hb = new THREE.Box3(); const tmp = new THREE.Vector3(); for (const b of Object.values(bones)) { b.getWorldPosition(tmp); hb.expandByPoint(tmp); }
const s = 1.75 / (hb.max.y - hb.min.y); root.scale.setScalar(s); root.updateMatrixWorld(true);
const M = c => new THREE.MeshStandardMaterial({ color: c, roughness: .7 });
const SEG = [['pelvis', 'spine_02', .42, .3, '#3d5a80'], ['spine_02', 'neck_01', .5, .3, '#ff9f1c'], ['upperarm_l', 'lowerarm_l', .17, .17, '#ff9f1c'], ['upperarm_r', 'lowerarm_r', .17, .17, '#ff9f1c'],
  ['lowerarm_l', 'hand_l', .15, .15, '#f1c6a0'], ['lowerarm_r', 'hand_r', .15, .15, '#f1c6a0'], ['thigh_l', 'calf_l', .2, .22, '#3d5a80'], ['thigh_r', 'calf_r', .2, .22, '#3d5a80'],
  ['calf_l', 'foot_l', .18, .2, '#3d5a80'], ['calf_r', 'foot_r', .18, .2, '#3d5a80']];
const wp = n => bones[n].getWorldPosition(new THREE.Vector3());
const RIGHT = wp('thigh_r').sub(wp('thigh_l')).normalize(), UP = new THREE.Vector3(0, 1, 0), FWD = new THREE.Vector3().crossVectors(UP, RIGHT).normalize();
root.rotation.y = -Math.atan2(FWD.x, FWD.z); root.updateMatrixWorld(true);
const R2 = wp('thigh_r').sub(wp('thigh_l')).normalize();
function hang(a, b, w, d, col, extra = 0) {
  const A = bones[a], B = bones[b]; if (!A || !B) return;
  const pa = A.getWorldPosition(new THREE.Vector3()), pb = B.getWorldPosition(new THREE.Vector3()); const dir = pb.clone().sub(pa); const len = dir.length() / s + extra; dir.normalize();
  const x = R2.clone().sub(dir.clone().multiplyScalar(R2.dot(dir))); if (x.lengthSq() < 1e-4) x.set(1, 0, 0); x.normalize(); const z = new THREE.Vector3().crossVectors(x, dir);
  const wq = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, dir, z));
  const geo = new THREE.BoxGeometry(w / s, len, d / s); geo.translate(0, len / 2, 0);
  const m = new THREE.Mesh(geo, M(col)); m.castShadow = true;
  const aq = A.getWorldQuaternion(new THREE.Quaternion()); m.quaternion.copy(aq.invert().multiply(wq)); A.add(m); return m; }
for (const [a, b, w, d, c] of SEG) hang(a, b, w, d, c);
{ const A = bones.Head; const g = new THREE.BoxGeometry(.48 / s, .48 / s, .48 / s); g.translate(0, .2 / s, 0); const m = new THREE.Mesh(g, [M('#f1c6a0'), M('#f1c6a0'), M('#f1c6a0'), M('#f1c6a0'), M('#e63946'), M('#2a9d8f')]); const aq = A.getWorldQuaternion(new THREE.Quaternion()).invert(); const rq = root.getWorldQuaternion(new THREE.Quaternion()); m.quaternion.copy(aq.multiply(rq)); A.add(m); }
const mixer = new THREE.AnimationMixer(root); const act = mixer.clipAction(gl.animations[0]); act.play();
// the dancer's facing at the start of the clip → turn the whole rig to face the camera
mixer.setTime(0); root.updateMatrixWorld(true); { const r = wp('thigh_r').sub(wp('thigh_l')).normalize(), f = new THREE.Vector3().crossVectors(UP, r); root.rotation.y += -Math.atan2(f.x, f.z); }
const rootBone = bones.root;
function render(t) { mixer.setTime(t % gl.animations[0].duration); if (rootBone) { rootBone.position.x = 0; rootBone.position.z = 0; } renderer.render(scene, cam); }
window.render = render; window.DUR = 4; window.EV = []; render(+(QS.get('t') ?? 1)); window.READY = true;
