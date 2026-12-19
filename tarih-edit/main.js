// «Тарих» edit — Kazakh history in the formula of the author's favourite edits: a quiet open, then a drop into a fast cut;
// archive portraits (sepia, white polaroid frames) against colour today; real quotes of Alash (public domain) in Kazakh with an English line under.
// Our own ethno-drill beat (kobyz drone, dombra riff, 808) is synthesized in mix.py. No synthetic voice.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
// ---------------------------------------------------------------- timing: a quiet open, then the drop; every shot is a whole number of beats
const BPM = 140, BEAT = 60 / BPM, DROP = 6 * BEAT;
const GOLD = '#f2c14e', SKY = '#4fc3ff', SUBC = 'rgba(255,255,255,.72)';
// [shot, beats]
const PLAN = [['khans', 4], ['kabanbay', 1], ['bogenbay', 1], ['raiymbek', 2], ['steppe', 2], ['bokeikhan', 8], ['baitursynuly', 8], ['dulatuly', 5], ['alash', 3], ['eagle', 2], ['flag', 3], ['grid', 4], ['end', 6]];
let CUR = { t0: 0, t1: 1 };
const SH = []; { let t = DROP; for (const [n, b] of PLAN) { SH.push({ n, t0: t, t1: t + b * BEAT }); t += b * BEAT; } }
const DUR = +(SH[SH.length - 1].t1 + .3).toFixed(2);
const IMG = {}; const NAMES = ['kerey', 'zhanibek', 'kabanbay', 'bogenbay', 'raiymbek', 'bokeikhan', 'baitursynuly', 'dulatuly', 'alash', 'eagle', 'flag', 'horses'];
const loads = NAMES.map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `img/${n}.jpg`; }));
// ---------------------------------------------------------------- drawing
function T(s, x, y, size, col = '#fff', a = 1, wt = 900, it = false) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.font = `${it ? 'italic ' : ''}${wt} ${size}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col;
  s.split('\n').forEach((l, i, arr) => { let f = size; while (g.measureText(l).width > 980 && f > 24) { f -= 2; g.font = `${it ? 'italic ' : ''}${wt} ${f}px Inter`; } g.fillText(l, x, y + (i - (arr.length - 1) / 2) * size * 1.18); g.font = `${it ? 'italic ' : ''}${wt} ${size}px Inter`; }); g.restore(); }
const app = (t, at, d = .12) => clamp((t - at) / d, 0, 1);
function polaroid(n, cx, cy, w, h, t, at, rot = 0, sepia = false) {   // a white-framed print; pops in on its beat
  const im = IMG[n], a = app(t, at, .14); if (!im || a <= 0) return; const push = 1 + .06 * clamp((t - CUR.t0) / (CUR.t1 - CUR.t0), 0, 1), k = (1.18 - .18 * eo(a)) * push;   // zoom-punch in, then a slow push
  g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(k, k); g.globalAlpha = a;
  const pad = 16, bot = 54; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.shadowOffsetY = 14; g.fillStyle = '#f6f1e7'; g.fillRect(-w / 2 - pad, -h / 2 - pad, w + 2 * pad, h + pad + bot); g.shadowColor = 'transparent';
  let sw = im.width, sh = sw * h / w; if (sh > im.height) { sh = im.height; sw = sh * w / h; }   // cover-crop, centred a little high (faces)
  g.filter = (a < 1 ? `blur(${(1 - a) * 6}px) ` : '') + (sepia ? 'sepia(.55) contrast(1.08) brightness(.98)' : 'sepia(.28) saturate(.92) contrast(1.1) brightness(.96)');   // one warm film look for old and new
  g.drawImage(im, (im.width - sw) / 2, (im.height - sh) * .3, sw, sh, -w / 2, -h / 2, w, h); g.filter = 'none'; g.restore(); }
function header(top, sub, t, at, y = 250, col = GOLD) { const a = app(t, at, .15); T(top, 540, y, 96, col, a); if (sub) T(sub, 540, y + 82, 40, SUBC, a, 600, true); }
function quote(kz, en, who, t, at, y = 1420) { const a = app(t, at, .2); T(kz, 540, y, 56, '#fff', a, 800); T(en, 540, y + 150, 36, SUBC, app(t, at + .25, .2), 500, true); if (who) T('— ' + who, 540, y + 225, 38, GOLD, app(t, at + .4, .2), 700); }
function grain(t) { const vg = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.save(); g.globalAlpha = .1; for (let i = 0; i < 240; i++) { const x = hash(i + Math.floor(t * 24) * 7) * W, y = hash(i * 3 + Math.floor(t * 24)) * H; g.fillStyle = i % 2 ? '#fff' : '#000'; g.fillRect(x, y, 3, 3); } g.restore(); }
function render(t) {
  t = clamp(t, 0, DUR - .01); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#060606'; g.fillRect(0, 0, W, H);
  if (t < DROP) {   // the quiet open: a batyr's face out of the dark, the camera slowly pushing in
    const im = IMG.kabanbay; if (im) { const z = 1.05 + .12 * eio(t / DROP), w = W * z, h = w * im.height / im.width; g.save(); g.filter = 'sepia(.6) contrast(1.15) brightness(.55)'; g.globalAlpha = Math.min(1, .35 + t / 1.2); g.drawImage(im, (W - w) / 2, (H - h) / 2 - 60, w, h); g.filter = 'none'; g.restore();
      const sh = g.createLinearGradient(0, 0, 0, H); sh.addColorStop(0, 'rgba(0,0,0,.65)'); sh.addColorStop(.5, 'rgba(0,0,0,.25)'); sh.addColorStop(1, 'rgba(0,0,0,.8)'); g.fillStyle = sh; g.fillRect(0, 0, W, H); }
    T('Олар үшін', 540, 1300, 92, '#fff', app(t, .15, .25)); T('біз бармыз.', 540, 1415, 92, GOLD, app(t, .9, .25)); T('We exist because of them', 540, 1530, 38, SUBC, app(t, 1.5, .3), 500, true);
    grain(t); return; }
  const s = SH.find(x => t >= x.t0 && t < x.t1) || SH[SH.length - 1], t0 = s.t0, B = k => t0 + k * BEAT; CUR = s;
  switch (s.n) {
    case 'khans': header('1465', 'The Kazakh Khanate', t, t0); polaroid('kerey', 300, 900, 400, 520, t, B(0), -.03, true); polaroid('zhanibek', 780, 930, 400, 520, t, B(1), .03, true);
      T('КЕРЕЙ ХАН', 300, 1250, 40, '#fff', app(t, B(0))); T('ЖӘНІБЕК ХАН', 780, 1280, 40, '#fff', app(t, B(1))); T('ҚАЗАҚ ХАНДЫҒЫ', 540, 1480, 72, '#fff', app(t, B(2), .15)); break;
    case 'kabanbay': case 'bogenbay': case 'raiymbek': header('БАТЫРЛАР', 'The warriors', t, SH.find(x => x.n === 'kabanbay').t0, 250, '#fff');
      polaroid(s.n, 540, 900, 600, 760, t, t0, { kabanbay: -.025, bogenbay: .02, raiymbek: -.01 }[s.n], true);
      T({ kabanbay: 'ҚАБАНБАЙ БАТЫР', bogenbay: 'БӨГЕНБАЙ БАТЫР', raiymbek: 'РАЙЫМБЕК БАТЫР' }[s.n], 540, 1400, 66, GOLD, 1); break;
    case 'steppe': polaroid('horses', 540, 930, 900, 900, t, t0, .015); header('ҰЛЫ ДАЛА', 'The Great Steppe', t, t0, 300, '#fff'); break;
    case 'bokeikhan': header('АЛАШ', 'Alash, 1917', t, t0, 230, '#fff'); polaroid('bokeikhan', 540, 820, 560, 700, t, t0, -.02, true);
      quote('«Ұлтқа қызмет ету —\nбілімнен емес, мінезден»', '“To serve the nation takes not knowledge, but character”', 'Әлихан Бөкейхан', t, B(.5)); break;
    case 'baitursynuly': header('АЛАШ', 'Alash, 1917', t, SH.find(x => x.n === 'bokeikhan').t0, 230, '#fff'); polaroid('baitursynuly', 540, 820, 560, 700, t, t0, .02, true);
      quote('«Сөзі жоғалған жұрттың\nөзі де жоғалады»', '“A people who lose their language lose themselves”', 'Ахмет Байтұрсынұлы', t, B(.5)); break;
    case 'dulatuly': polaroid('dulatuly', 540, 820, 560, 700, t, t0, -.015, true); T('«ОЯН, ҚАЗАҚ!»', 540, 1400, 104, GOLD, app(t, B(1), .1)); T('Wake up, Kazakh! — Міржақып Дулатұлы, 1909', 540, 1520, 36, SUBC, app(t, B(1.5)), 500, true); break;
    case 'alash': polaroid('alash', 540, 900, 940, 700, t, t0, .01, true); T('АЛАШ ОРДА', 540, 1400, 96, '#fff', app(t, B(1))); T('1917 — 1920', 540, 1500, 50, GOLD, app(t, B(1.5))); break;
    case 'eagle': polaroid('eagle', 540, 900, 760, 1000, t, t0, -.01); break;
    case 'flag': polaroid('flag', 540, 860, 820, 1000, t, t0, .012); T('1991', 540, 1490, 120, SKY, app(t, B(1), .1)); T('ТӘУЕЛСІЗДІК · Independence', 540, 1600, 44, '#fff', app(t, B(1.5)), 700); break;
    case 'grid': { const F = ['kerey', 'kabanbay', 'zhanibek', 'bogenbay', 'flag', 'raiymbek', 'bokeikhan', 'dulatuly', 'baitursynuly'];
      F.forEach((n, i) => { const c = i % 3, r = Math.floor(i / 3); polaroid(n, 200 + c * 340, 560 + r * 410, 290, 340, t, t0 + i * BEAT * .44, (hash(i) - .5) * .08, n !== 'flag'); });
      break; }
    case 'end': T('«Мен жастарға', 540, 840, 96, '#fff', app(t, t0 + .1, .25)); T('сенемін!»', 540, 955, 96, GOLD, app(t, t0 + .6, .25));
      T('— Мағжан Жұмабаев', 540, 1080, 44, SUBC, app(t, t0 + 1.2, .3), 700); T('“I believe in the youth.”', 540, 1150, 38, SUBC, app(t, t0 + 1.5, .3), 500, true);
      T('Тарихыңды біл. 🇰🇿', 540, 1330, 52, SKY, app(t, t0 + 2.0, .3), 800); break;
  }
  // a white flash on the drop and a softer one on every cut
  const dc = t - DROP; if (dc >= 0 && dc < .2) { g.fillStyle = `rgba(255,255,255,${.7 * (1 - dc / .2)})`; g.fillRect(0, 0, W, H); }
  else { const lt = t - t0; if (lt < .08) { g.fillStyle = `rgba(255,255,255,${.18 * (1 - lt / .08)})`; g.fillRect(0, 0, W, H); } }
  grain(t);
}
await Promise.all(loads); await document.fonts.load('900 96px Inter');
window.render = render; window.DUR = DUR;
window.EV = [{ t: 0, type: 'beat', bpm: BPM, drop: +DROP.toFixed(3), cuts: SH.map(s => +s.t0.toFixed(3)), end: +SH[SH.length - 1].t0.toFixed(3) }];
window.SUBS_CUES = [];
render(+(QS.get('t') ?? 3)); window.READY = true;
