// «Қазағым, елім» — a fast edit: the phrase on a dark open, then the drop: champions of Kazakhstan in short clips the author sent
// (boxing, MMA, esports), our own archive portraits, the flag and the steppe. Cuts land on the beat (140 BPM), every cut punches in, flashes and shakes.
import { clamp, eo, eio, hash } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
const BPM = 140, BEAT = 60 / BPM, DROP = 1.9, VO_AT = .3, FPS = 30;
// [kind, name, beats]: kind 'clip' plays frames from out/f/<name>/, 'img' shows img/<name>.jpg
const PLAN = [['clip', 'ggg', 3], ['img', 'flag', 1], ['clip', 'shav', 4], ['clip', 'fans', 3], ['clip', 'mol1', 3], ['clip', 'mol2', 3], ['clip', 'mol3', 2],
  ['img', 'kabanbay', 1], ['img', 'raiymbek', 1], ['img', 'dulatuly', 1], ['img', 'eagle', 1], ['end', 'steppe', 7]];
const CLIPN = { ggg: 45, shav: 60, fans: 48, mol1: 48, mol2: 48, mol3: 48 };
const SH = []; { let t = DROP; for (const [kind, name, b] of PLAN) { SH.push({ kind, name, t0: t, t1: t + b * BEAT }); t += b * BEAT; } }
const DUR = +(SH[SH.length - 1].t1 + .3).toFixed(2);
const IMG = {}, FR = {}, loads = [];
const ld = (src, put) => loads.push(new Promise(r => { const im = new Image(); im.onload = () => { put(im); r(); }; im.onerror = r; im.src = src; }));
for (const n of ['flag', 'steppe', 'eagle', 'kabanbay', 'raiymbek', 'dulatuly', 'ryskulbekov']) ld(`img/${n}.jpg`, im => IMG[n] = im);
for (const [n, c] of Object.entries(CLIPN)) { FR[n] = []; for (let i = 0; i < c; i++) ld(`out/f/${n}/${String(i + 1).padStart(3, '0')}.jpg`, im => FR[n][i] = im); }
const app = (t, at, d = .12) => clamp((t - at) / d, 0, 1);
function cover(im, z, ox = 0, oy = 0, filt = '', a = 1, fy = .4) { if (!im) return; const s = Math.max(W / im.width, H / im.height) * z, w = im.width * s, h = im.height * s; g.save(); g.globalAlpha = a; g.filter = filt; g.drawImage(im, (W - w) / 2 + ox, (H - h) * fy + oy, w, h); g.filter = 'none'; g.restore(); }
function T(s, x, y, size, col, a = 1, sc = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(sc, sc); g.font = `900 ${size}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .14; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); }
function grain(t) { const vg = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.save(); g.globalAlpha = .08; for (let i = 0; i < 220; i++) { g.fillStyle = i % 2 ? '#fff' : '#000'; g.fillRect(hash(i + Math.floor(t * 24) * 7) * W, hash(i * 3 + Math.floor(t * 24)) * H, 3, 3); } g.restore(); }
const GRADE = 'contrast(1.15) saturate(1.15) brightness(1.02)', OLD = 'sepia(.7) contrast(1.2) brightness(.9)';
function render(t) {
  t = clamp(t, 0, DUR - .01); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < DROP) {   // the open: a hero of 1986 out of the dark, the phrase in two halves
    cover(IMG.ryskulbekov, 1.15 + .12 * eio(t / DROP), 0, 0, OLD + ' brightness(.6) contrast(1.1)', clamp(t / .4, 0, 1));
    const sh = g.createLinearGradient(0, 0, 0, H); sh.addColorStop(0, 'rgba(0,0,0,.5)'); sh.addColorStop(.5, 'rgba(0,0,0,.1)'); sh.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = sh; g.fillRect(0, 0, W, H);
    const a1 = app(t, VO_AT, .15), a2 = app(t, VO_AT + .9, .15); T('ҚАЗАҒЫМ', 540, 600, 150, '#35b8ff', a1, 1 + .3 * (1 - eo(a1))); T('ЕЛІМ', 540, 1360, 170, '#ffd23a', a2, 1 + .3 * (1 - eo(a2)));
    if (t > DROP - .12) { g.fillStyle = `rgba(255,255,255,${(t - (DROP - .12)) / .12})`; g.fillRect(0, 0, W, H); }
    grain(t); return; }
  const s = SH.find(x => t >= x.t0 && t < x.t1) || SH[SH.length - 1], lt = t - s.t0, bt = (t - DROP) / BEAT, bf = bt - Math.floor(bt);
  const punch = 1 + .14 * Math.exp(-lt * 7) + .025 * Math.exp(-bf * 6), sh = lt < .2 ? (1 - lt / .2) * 26 : 0, ox = (hash(Math.floor(t * 30)) - .5) * sh, oy = (hash(Math.floor(t * 30) + 5) - .5) * sh;
  let im = null, filt = GRADE; if (s.kind === 'clip') { const fr = FR[s.name]; im = fr[clamp(Math.floor(lt * FPS), 0, fr.length - 1)] || fr.find(Boolean); } else { im = IMG[s.name]; if (['kabanbay', 'raiymbek', 'dulatuly'].includes(s.name)) filt = OLD; }
  const z = s.kind === 'end' ? 1.05 + .08 * eio(clamp(lt / (s.t1 - s.t0), 0, 1)) : punch;
  if (lt < .09) { cover(im, z, ox - 18, oy, filt + ' hue-rotate(-40deg)', .55); cover(im, z, ox + 18, oy, filt + ' hue-rotate(60deg)', .55); } else cover(im, z, ox, oy, filt);
  if (s.kind === 'end') { const a = app(t, s.t0 + .2, .25); T('ҚАЗАҚСТАН', 540, 860, 140, '#35b8ff', a, 1 + .25 * (1 - eo(a))); T('елім — менің мақтанышым', 540, 1010, 54, '#fff', app(t, s.t0 + 1, .3)); }
  if (lt < .08) { g.fillStyle = `rgba(255,255,255,${.55 * (1 - lt / .08)})`; g.fillRect(0, 0, W, H); }
  if (t > DUR - .6) { g.fillStyle = `rgba(0,0,0,${clamp((t - (DUR - .6)) / .5, 0, 1)})`; g.fillRect(0, 0, W, H); }
  grain(t);
}
await Promise.all(loads); await document.fonts.load('900 96px Inter');
window.render = render; window.DUR = DUR;
window.EV = [{ t: 0, type: 'beat', bpm: BPM, drop: DROP, vo: VO_AT, cuts: SH.map(s => +s.t0.toFixed(3)), end: +SH[SH.length - 1].t0.toFixed(3) }];
window.SUBS_CUES = [];
render(+(QS.get('t') ?? 3)); window.READY = true;
