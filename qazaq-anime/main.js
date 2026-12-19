// «QAZAQ» anime edit — fictional Kazakh heroes drawn in a gritty martial-arts anime style (generated with FLUX.1-schnell),
// cut like the author's favourite alpha-edit: a muffled open, flash cuts, drift and shake, a hard zoom on the drop; cold blue-grey grade, grain, bloom.
// Our own phonk (cowbell riff, distorted 808) is synthesized in mix.py.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1920, H = 1080, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
// ---------------------------------------------------------------- the reference's own structure (horizontal 16:9, as the reference):
// 0–5.33 s: one group drawing, the camera slowly drifting along the faces; 5.33: a hard cut (the drop) to a big close-up (Шавкат);
// then slow dissolves (double exposure) from face to face; an almost black-and-white, cold blue-grey look.
const BPM = 135, BT = 60 / BPM, DROP = 12 * BT;   // 5.33 s, as in the reference
const XF = .45;   // dissolve length
const tryImg = src => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });
const IMG = {}; for (const n of ['group', 'a1', 'a2', 'a3', 'a4', 'a5']) IMG[n] = (await tryImg(`ath2/${n}.png`)) || (n === 'group' ? null : await tryImg(`ath/${n}.png`));
let SEQ = [['a1', 1.3], ['a5', 1.8], ['a2', 1.6], ['a4', 1.6], ['a3', 2.6]].filter(([n]) => IMG[n]);   // the reference's lengths; nobody twice, nothing replaced
const SH = [{ img: 'group', t0: 0, t1: DROP }]; { let t = DROP; for (const [img, d] of SEQ) { SH.push({ img, t0: t, t1: t + d }); t += d; } }
const DUR = +(SH[SH.length - 1].t1 + .2).toFixed(2);
const FOC = { a1: [.5, .3], a2: [.58, .42], a3: [.5, .3], a4: [.5, .28], a5: [.45, .3] };   // where the face is in each picture
const LOOK = 'grayscale(.82) sepia(.12) hue-rotate(185deg) saturate(1.4) contrast(1.22) brightness(1)';
function draw(im, cx, cy, h, fx, fy, a = 1) { if (!im || a <= 0) return; const w = h * im.width / im.height; g.save(); g.globalAlpha = a; g.filter = LOOK; g.drawImage(im, cx - fx * w, cy - fy * h, w, h); g.filter = 'none'; g.restore(); }
function groupShot(t) {   // one drawing of everyone; the camera drifts right along the row and a little in
  const u = t / DROP, im = IMG.group;
  if (im) { const h = H * (1.25 + .08 * u), w = h * im.width / im.height, x = -lerp(0, Math.max(0, w - W), eio(u)); g.save(); g.filter = LOOK; g.drawImage(im, x, (H - h) / 2 - 40, w, h); g.filter = 'none'; g.restore(); return; }
  const row = ['a3', 'a2', 'a1', 'a5', 'a4'].filter(n => IMG[n]), gap = 560, pan = lerp(0, gap * 1.6, eio(u));   // no group drawing yet: the faces in a row
  row.forEach((n, i) => { const [fx, fy] = FOC[n], x = 300 + i * gap - pan; draw(IMG[n], x, 470 + (i % 2) * 40, 1300 * (1 + .06 * u), fx, fy);
    const fd = g.createLinearGradient(x + 170, 0, x + 330, 0); fd.addColorStop(0, 'rgba(4,6,10,0)'); fd.addColorStop(1, 'rgba(4,6,10,.9)'); g.fillStyle = fd; g.fillRect(x + 170, 0, 160, H); }); }
function portrait(s, t, a = 1) { const u = clamp((t - s.t0) / (s.t1 - s.t0 + XF), 0, 1), [fx, fy] = FOC[s.img]; draw(IMG[s.img], W * .5, H * .42 - 20 * u, H * 2.0 * (1.02 + .06 * u), fx, fy, a); }
function grade(t) {
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(60,90,140,.6)'; g.fillRect(0, 0, W, H); g.restore();
  const vg = g.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H / 2, W * .62); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(2,4,8,.85)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .12; g.filter = 'blur(26px)'; g.drawImage(cv, 0, 0); g.filter = 'none'; g.restore();
  g.save(); g.globalAlpha = .07; for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? '#fff' : '#000'; g.fillRect(hash(i + Math.floor(t * 24) * 13) * W, hash(i * 7 + Math.floor(t * 24)) * H, 2, 2); } g.restore(); }
function render(t) {
  t = clamp(t, 0, DUR - .01); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#04060a'; g.fillRect(0, 0, W, H);
  if (t < DROP) groupShot(t);
  else { const i = SH.findIndex((x, k) => k > 0 && t >= x.t0 && t < x.t1), k = i < 0 ? SH.length - 1 : i, s = SH[k], nx = SH[k + 1];
    portrait(s, t, 1); if (nx && t > s.t1 - XF) portrait(nx, t, (t - (s.t1 - XF)) / XF); }
  grade(t);
  if (t > DUR - .45) { g.fillStyle = `rgba(0,0,0,${(t - (DUR - .45)) / .45})`; g.fillRect(0, 0, W, H); }
}
window.render = render; window.DUR = DUR;
window.EV = [{ t: 0, type: 'beat', bpm: BPM, drop: +DROP.toFixed(3), cuts: SH.map(s => +s.t0.toFixed(3)), final: +(DUR - .2).toFixed(3) }];
window.SUBS_CUES = [];
render(+(QS.get('t') ?? 6)); window.READY = true;
