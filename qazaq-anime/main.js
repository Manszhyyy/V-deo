// «QAZAQ» anime edit — fictional Kazakh heroes drawn in a gritty martial-arts anime style (generated with FLUX.1-schnell),
// cut like the author's favourite alpha-edit: a muffled open, flash cuts, drift and shake, a hard zoom on the drop; cold blue-grey grade, grain, bloom.
// Our own phonk (cowbell riff, distorted 808) is synthesized in mix.py.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
// ---------------------------------------------------------------- timing (155 BPM): a muffled open, a first hit, a build, the drop at beat 16
const BPM = 155, BT = 60 / BPM, DROP = 16 * BT;
// [image, beats, move]: move = zin (slow zoom in), zout, drift, shake, punch (hard zoom + shake + blur), slide, fadeover, pulse
// athletes (a1 Шавкат, a2 Головкин, a3, a4, a5 — the author's photos redrawn in anime by FLUX Kontext) first; drawn heroes fill in if one is missing
const PLAN = [['a1', 3, 'zin'], ['a3', 2, 'drift'], ['a2', 2, 'shake'], ['a5', 3, 'zout'], ['a4', 3, 'drift'], ['a2', 2, 'zin'], ['a3', 1, 'zin'],
  ['a1', 2, 'punch'], ['a5', 2, 'slide'], ['a4', 2, 'fadeover'], ['a2', 2, 'pulse'], ['a3', 2, 'pulse'], ['a5', 2, 'drift'],
  ['a4', 1, 'punch'], ['a2', 1, 'punch'], ['a3', 1, 'punch'], ['a1', 5, 'final']];
const SH = []; { let t = 0; for (const [img, b, mv] of PLAN) { SH.push({ img, mv, t0: t, t1: t + b * BT }); t += b * BT; } }
const DUR = +(SH[SH.length - 1].t1 + .4).toFixed(2);
const IMG = {}; const IDS = [...new Set(PLAN.map(p => p[0]))];
const loads = IDS.map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = n.startsWith('a') ? `ath/${n}.png` : `img/${n}.png`; }));
const pick = n => IMG[n] || IMG[n === 'a1' ? 'a5' : IDS.find(k => IMG[k])];   // a missing picture falls back to one we have
// ---------------------------------------------------------------- drawing
function cover(im, z, dx = 0, dy = 0, blur = 0, a = 1) { if (!im) return; const w = W * z, h = w * im.height / im.width, hh = Math.max(h, H * z), ww = hh * im.width / im.height;
  g.save(); g.globalAlpha = a; g.filter = `${blur > .3 ? `blur(${blur}px) ` : ''}saturate(.72) contrast(1.18) brightness(1.02)`; g.drawImage(im, (W - ww) / 2 + dx, (H - hh) / 2 + dy, ww, hh); g.filter = 'none'; g.restore(); }
const kickAt = t => { const ph = (t / BT) % 1; return Math.exp(-ph * 7); };   // 1 on each beat, fading
function shot(s, t) {
  const u = clamp((t - s.t0) / (s.t1 - s.t0), 0, 1), lt = t - s.t0, im = pick(s.img); let z = 1.06, dx = 0, dy = 0, blur = 0;
  const shake = (k) => { dx += (hash(Math.floor(t * 40)) - .5) * 40 * k; dy += (hash(Math.floor(t * 40) + 9) - .5) * 40 * k; };
  switch (s.mv) {
    case 'zin': z = 1.04 + .1 * eio(u); break;
    case 'zout': z = 1.2 - .14 * eo(u); break;
    case 'drift': z = 1.1; dx = lerp(-40, 40, u); dy = Math.sin(u * 3) * 14; break;
    case 'shake': z = 1.1; shake(.5 + .5 * kickAt(t)); break;
    case 'punch': z = 1.5 - .4 * eo(clamp(lt / .25, 0, 1)) + .04 * u; blur = 10 * (1 - clamp(lt / .18, 0, 1)); shake(1.2 * Math.exp(-lt * 6) + .3 * kickAt(t)); break;
    case 'slide': z = 1.1; dx = lt < .18 ? (1 - eo(lt / .18)) * W * .8 : 0; blur = lt < .18 ? 14 * (1 - lt / .18) : 0; break;
    case 'pulse': z = 1.08 + .05 * kickAt(t); break;
    case 'fadeover': z = 1.08 + .04 * u; break;
    case 'final': z = 1.35 - .25 * eo(clamp(lt / .5, 0, 1)) + .03 * u; shake(.8 * Math.exp(-lt * 5)); break;
  }
  if (s.mv === 'fadeover') { const prev = SH[SH.indexOf(s) - 1]; cover(pick(prev.img), 1.12, 0, 0, 0, 1); cover(im, z, dx, dy, blur, clamp(lt / .3, 0, 1)); }
  else cover(im, z, dx, dy, blur);
}
function grade(t) {
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(40,80,140,.55)'; g.fillRect(0, 0, W, H); g.restore();   // cold blue-grey
  const vg = g.createRadialGradient(W / 2, H * .45, H * .25, W / 2, H / 2, H * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.65)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.save(); g.globalAlpha = .09; for (let i = 0; i < 300; i++) { g.fillStyle = i % 2 ? '#fff' : '#000'; g.fillRect(hash(i + Math.floor(t * 24) * 13) * W, hash(i * 7 + Math.floor(t * 24)) * H, 3, 3); } g.restore(); }
function bloom() { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .18; g.filter = 'blur(24px) brightness(1.2)'; g.drawImage(cv, 0, 0); g.filter = 'none'; g.restore(); }
function title(t, s) { const lt = t - s.t0; if (lt < .35) return; const a = clamp((lt - .35) / .12, 0, 1), k = 1.6 - .6 * eo(a);
  g.save(); g.translate(W / 2, H * .78); g.scale(k, k); g.globalAlpha = a; g.font = '900 220px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 14; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText('QAZAQ', 0, 0); g.fillStyle = '#fff'; g.fillText('QAZAQ', 0, 0); g.restore(); }
function render(t) {
  t = clamp(t, 0, DUR - .01); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const s = SH.find(x => t >= x.t0 && t < x.t1) || SH[SH.length - 1]; shot(s, t);
  if (t < BT * 3) { g.fillStyle = `rgba(0,0,0,${.55 * (1 - t / (BT * 3))})`; g.fillRect(0, 0, W, H); }   // the muffled open is darker
  bloom(); grade(t);
  if (s.mv === 'final') title(t, s);
  const lt = t - s.t0, big = Math.abs(s.t0 - DROP) < .01 || s.mv === 'final', fl = big ? .9 : (s.t0 > 0 ? .45 : 0);
  if (lt < .1 && fl) { g.fillStyle = `rgba(255,255,255,${fl * (1 - lt / .1)})`; g.fillRect(0, 0, W, H); }
  if (t > DUR - .5) { g.fillStyle = `rgba(0,0,0,${(t - (DUR - .5)) / .5})`; g.fillRect(0, 0, W, H); }
}
await Promise.all(loads); await document.fonts.load('900 220px Inter');
window.render = render; window.DUR = DUR;
window.EV = [{ t: 0, type: 'beat', bpm: BPM, drop: +DROP.toFixed(3), cuts: SH.map(s => +s.t0.toFixed(3)), final: +SH[SH.length - 1].t0.toFixed(3) }];
window.SUBS_CUES = [];
render(+(QS.get('t') ?? 6.5)); window.READY = true;
