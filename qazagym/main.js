// «Қазағым, елім» — the layout of the author's first edit: a black background, whole pictures (never cropped) one, two or three at a time,
// the next one appears on the beat, plain cuts. The phrase and the song are from the author's reference; the clips and photos are the author's.
import { clamp } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
const BPM = 95.31, BEAT = 60 / BPM, DROP = 1.833, VO_AT = .05, FPS = 30;
const CLIPN = { intro: 59, ggg: 45, shav: 60, fans: 48, mol1: 48, mol2: 48, mol3: 48, mol4: 39, flag2: 33 };
const PHOTOS = ['ggg_belts', 'janibek', 'team', 'lifter', 'olymp_boxer', 'medal_woman', 'hunter', 'warriors', 'woman_hist', 'leopard', 'eagle'];
// layouts: every picture keeps its own shape (nothing is cropped); the frame is sized to the picture and the group is centred on the screen
// a shot = [type, names, beats]: 'one' a single picture, 'col' pictures stacked (each appears on its own beat), 'row' pictures side by side
const PLAN = [['one', ['ggg'], 2], ['col', ['ggg_belts', 'janibek', 'olymp_boxer'], 3], ['one', ['shav'], 3], ['one', ['fans'], 2], ['col', ['team', 'lifter'], 2], ['one', ['mol1'], 2],
  ['row', ['mol2', 'mol3'], 2], ['one', ['mol4'], 1], ['row', ['warriors', 'leopard'], 2], ['col', ['medal_woman', 'hunter', 'woman_hist'], 3], ['one', ['eagle'], 1], ['one', ['flag2'], 3]];
const GAP = 18, MAXW = 1040, MAXH = 1440;
function layout(type, ims) { const ar = ims.map(im => im ? im.width / im.height : 1);
  if (type === 'row') { let h = Math.min(MAXH, (MAXW - GAP * (ims.length - 1)) / ar.reduce((s, a) => s + a, 0)); const tw = ar.reduce((s, a) => s + a * h, 0) + GAP * (ims.length - 1); let x = (W - tw) / 2; return ar.map(a => { const r = [x, (H - h) / 2, a * h, h]; x += a * h + GAP; return r; }); }
  let w = MAXW; const th = () => ar.reduce((s, a) => s + w / a, 0) + GAP * (ims.length - 1); if (th() > MAXH) w *= (MAXH - GAP * (ims.length - 1)) / (th() - GAP * (ims.length - 1)); let y = (H - th()) / 2; return ar.map(a => { const r = [(W - w) / 2, y, w, w / a]; y += w / a + GAP; return r; }); }
const SH = []; { let t = DROP; for (const [type, names, b] of PLAN) { SH.push({ type, names, t0: t, t1: t + b * BEAT }); t += b * BEAT; } }
const DUR = +(SH[SH.length - 1].t1 + .3).toFixed(2);
const IMG = {}, FR = {}, loads = [];
const ld = (src, put) => loads.push(new Promise(r => { const im = new Image(); im.onload = () => { put(im); r(); }; im.onerror = r; im.src = src; }));
for (const n of PHOTOS) ld(`photo/${n}.jpg`, im => IMG[n] = im);
for (const [n, c] of Object.entries(CLIPN)) { FR[n] = []; for (let i = 0; i < c; i++) ld(`out/f/${n}/${String(i + 1).padStart(3, '0')}.jpg`, im => FR[n][i] = im); }
const app = (t, at, d = .12) => clamp((t - at) / d, 0, 1);
const frameOf = (n, age) => FR[n] ? (FR[n][clamp(Math.floor(age * FPS), 0, FR[n].length - 1)] || FR[n].find(Boolean)) : IMG[n];
function boxDraw(im, x, y, w, h, a = 1) { if (!im || a <= 0) return; let sw = im.width, sh = sw * h / w; if (sh > im.height) { sh = im.height; sw = sh * w / h; }   // cover-crop into the frame
  g.save(); g.globalAlpha = a; g.drawImage(im, (im.width - sw) / 2, (im.height - sh) * .35, sw, sh, x, y, w, h); g.restore(); }
function T(s, x, y, size, col, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${size}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
function render(t) {
  t = clamp(t, 0, DUR - .01); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < DROP) {   // the man from the reference says the phrase; the words above and below his frame
    const im = frameOf('intro', t), h = W * im.height / im.width, y0 = (H - h) / 2; boxDraw(im, 0, y0, W, h);
    T('ҚАЗАҒЫМ', 540, y0 - 90, 120, '#35b8ff', app(t, VO_AT, .08)); T('ЕЛІМ', 540, y0 + h + 100, 120, '#35b8ff', app(t, VO_AT + .85, .08)); return; }
  const s = SH.find(x => t >= x.t0 && t < x.t1) || SH[SH.length - 1];
  const R = layout(s.type, s.names.map(n => frameOf(n, 0))); s.names.forEach((n, i) => { const t0 = s.t0 + (s.type === 'one' ? 0 : i * (s.t1 - s.t0) / s.names.length); if (t < t0) return; const [x, y, w, h] = R[i]; boxDraw(frameOf(n, t - t0), x, y, w, h); });
  if (t > DUR - .5) { g.fillStyle = `rgba(0,0,0,${clamp((t - (DUR - .5)) / .4, 0, 1)})`; g.fillRect(0, 0, W, H); }
}
await Promise.all(loads); await document.fonts.load('900 96px Inter');
window.render = render; window.DUR = DUR;
window.EV = [{ t: 0, type: 'beat', bpm: BPM, drop: DROP, vo: VO_AT, cuts: SH.map(s => +s.t0.toFixed(3)), end: +SH[SH.length - 1].t0.toFixed(3) }];
window.SUBS_CUES = [];
render(+(QS.get('t') ?? 3)); window.READY = true;
