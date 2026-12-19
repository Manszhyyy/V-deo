// «QAZAQ» anime edit — fictional Kazakh heroes drawn in a gritty martial-arts anime style (generated with FLUX.1-schnell),
// cut like the author's favourite alpha-edit: a muffled open, flash cuts, drift and shake, a hard zoom on the drop; cold blue-grey grade, grain, bloom.
// Our own phonk (cowbell riff, distorted 808) is synthesized in mix.py.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
// ---------------------------------------------------------------- the reference's own structure, frame by frame:
// 0–5.33 s: one group shot, the camera slowly drifting along the faces; 5.33: a hard cut (the drop) to a big close-up;
// then slow dissolves (double exposure) from portrait to portrait; an almost black-and-white, cold blue-grey look.
const BPM = 135, BT = 60 / BPM, DROP = 12 * BT;   // 5.33 s, as in the reference
const XF = .45;   // dissolve length
// [image, length in seconds]; the first is the group, then the portraits after the drop
const HAVE = n => true; let SEQ = [['a1', 1.3], ['a5', 1.8], ['a2', 1.6], ['a4', 1.6], ['a3', 2.6]];   // the reference's lengths after the drop; nobody twice
const OK = await Promise.all(['a1', 'a2', 'a3', 'a4', 'a5'].map(n => new Promise(r => { const im = new Image(); im.onload = () => r(n); im.onerror = () => r(null); im.src = `ath/${n}.png`; })));
SEQ = SEQ.filter(([n]) => OK.includes(n));   // a picture that is not ready yet is left out, never replaced by a repeat
const SH = [{ img: 'group', t0: 0, t1: DROP }]; { let t = DROP; for (const [img, d] of SEQ) { SH.push({ img, t0: t, t1: t + d }); t += d; } }
const DUR = +(SH[SH.length - 1].t1 + .2).toFixed(2);
const IDS = ['a1', 'a2', 'a3', 'a4', 'a5']; const IMG = {};
const loads = IDS.map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `ath/${n}.png`; }));
const pick = n => IMG[n] || IMG[n === 'a1' ? 'a5' : IDS.find(k => IMG[k])];
const FOC = { a1: [.5, .3], a2: [.6, .42], a3: [.5, .3], a4: [.5, .28], a5: [.45, .3] };   // where the face is (x, y as a share of the picture)
// ---------------------------------------------------------------- drawing
const LOOK = 'grayscale(.82) sepia(.12) hue-rotate(185deg) saturate(1.4) contrast(1.28) brightness(.98)';   // grey with a cold blue cast
function face(n, cx, cy, h, a = 1) {   // draw a picture so that its face sits at (cx, cy), picture height h
  const im = pick(n); if (!im || a <= 0) return; const [fx, fy] = FOC[n] || [.5, .3], w = h * im.width / im.height;
  g.save(); g.globalAlpha = a; g.filter = LOOK; g.drawImage(im, cx - fx * w, cy - fy * h, w, h); g.filter = 'none'; g.restore(); }
// the group: each face cut into a tall strip with soft sides, then the strips overlap in one row
const STRIP = {}; function makeStrips() { for (const n of IDS) { const im = pick(n), [fx, fy] = FOC[n] || [.5, .3]; if (!im) continue; const c = document.createElement('canvas'); c.width = 620; c.height = 1500; const q = c.getContext('2d');
    const h = 1500 * 1.25, w = h * im.width / im.height; q.filter = LOOK; q.drawImage(im, 310 - fx * w, 560 - fy * h, w, h); q.filter = 'none';
    q.globalCompositeOperation = 'destination-in'; const m = q.createLinearGradient(0, 0, 620, 0); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(.22, '#000'); m.addColorStop(.78, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = m; q.fillRect(0, 0, 620, 1500);
    const mv = q.createLinearGradient(0, 0, 0, 1500); mv.addColorStop(0, 'rgba(0,0,0,0)'); mv.addColorStop(.12, '#000'); mv.addColorStop(.8, '#000'); mv.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = mv; q.fillRect(0, 0, 620, 1500); STRIP[n] = c; } }
function groupShot(t) {   // the row of faces; the camera drifts along it to the right and a little in (as in the reference)
  const u = t / DROP, z = 1.0 + .08 * u, row = ['a3', 'a2', 'a5', 'a4', 'a1'].filter(n => OK.includes(n)), gap = 430, pan = lerp(0, gap * 2.2, eio(u));
  g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960);
  row.forEach((n, i) => { const c = STRIP[n]; if (!c) return; const k = [.95, 1.05, .9, 1.0, 1.1][i], x = 120 + i * gap - pan, y = 960 + (i % 2 ? 60 : -40);
    g.drawImage(c, x - 310 * k, y - 750 * k, 620 * k, 1500 * k); });
  g.restore(); }
function portrait(s, t, a = 1) { const u = clamp((t - s.t0) / (s.t1 - s.t0 + XF), 0, 1); face(s.img, 540, 760 - 30 * u, 2050 * (1.02 + .06 * u), a); }
function grade(t) {
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(60,90,140,.6)'; g.fillRect(0, 0, W, H); g.restore();
  const vg = g.createRadialGradient(W / 2, H * .42, H * .22, W / 2, H / 2, H * .72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(2,4,8,.85)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .12; g.filter = 'blur(26px)'; g.drawImage(cv, 0, 0); g.filter = 'none'; g.restore();   // soft glow
  g.save(); g.globalAlpha = .07; for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? '#fff' : '#000'; g.fillRect(hash(i + Math.floor(t * 24) * 13) * W, hash(i * 7 + Math.floor(t * 24)) * H, 2, 2); } g.restore(); }
function render(t) {
  t = clamp(t, 0, DUR - .01); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#04060a'; g.fillRect(0, 0, W, H);
  if (t < DROP) groupShot(t);
  else { const i = SH.findIndex((x, k) => k > 0 && t >= x.t0 && t < x.t1), k = i < 0 ? SH.length - 1 : i, s = SH[k], nx = SH[k + 1];
    portrait(s, t, 1);
    if (nx && t > s.t1 - XF) portrait(nx, t, (t - (s.t1 - XF)) / XF);   // double-exposure dissolve into the next face
  }
  grade(t);
  if (t > DUR - .45) { g.fillStyle = `rgba(0,0,0,${(t - (DUR - .45)) / .45})`; g.fillRect(0, 0, W, H); }
}
await Promise.all(loads); makeStrips();
window.render = render; window.DUR = DUR;
window.EV = [{ t: 0, type: 'beat', bpm: BPM, drop: +DROP.toFixed(3), cuts: SH.map(s => +s.t0.toFixed(3)), final: +(DUR - .2).toFixed(3) }];
window.SUBS_CUES = [];
render(+(QS.get('t') ?? 6)); window.READY = true;
