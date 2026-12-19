// «Оян, қазақ!» edit — the author's choice of opening: a short clip of a girl saying "I'm forgetting Kazakh, Russian is easier"
// (from the reference he sent; its logo, watermark and captions are removed, our own captions on top), then the drop: the Alash poets answer.
// Full-bleed archive portraits (public domain) graded warm, big orange lines landing on the voice's words (Whisper timings), punches on the beat.
// Voice: kk-KZ neural TTS. Lines: М. Дулатұлы «Оян, қазақ!» (1909), А. Байтұрсынұлы, М. Жұмабаев «Мен жастарға сенемін» — public domain.
import { clamp, eio, eo, hash } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
// ---------------------------------------------------------------- timing
const BPM = 140, BEAT = 60 / BPM, CLIP = 10.0, DROP = 10.05, FPS = 30;   // the girl's clip runs 0..CLIP with her own audio
const VO = { v1: 2.81, v2: 2.01, v3: 2.37, v4: 1.16, v5: 1.27, v6: 1.27, v7: 1.33 };
// [shot, beats, image, [[voice, beat offset]]]
const PLAN = [['dulat', 12, 'dulatuly', [['v1', .15], ['v2', 7.2]]], ['bait', 8, 'baitursynuly', [['v3', .25]]],
  ['lion', 4, 'zhumabaev', [['v4', .1]]], ['tiger', 4, 'zhumabaev', [['v5', .1]]], ['eagle', 4, 'zhumabaev', [['v6', .1]]],
  ['youth', 8, 'zhumabaev', [['v7', .6]]], ['end', 8, 'flag', []]];
const SH = []; { let t = DROP; for (const [n, b, im, vo] of PLAN) { SH.push({ n, t0: t, t1: t + b * BEAT, im, vo: vo.map(([v, k]) => [v, t + k * BEAT]) }); t += b * BEAT; } }
const DUR = +(SH[SH.length - 1].t1 + .2).toFixed(2);
const VAT = Object.fromEntries([['girl', 0], ...SH.flatMap(s => s.vo)]);   // voice -> start time
const IMG = {}; const NAMES = [...new Set(SH.map(s => s.im)), 'alash'];
const FR = []; const NF = Math.round(CLIP * FPS);
const loads = [...Array(NF).keys()].map(i => new Promise(r => { const im = new Image(); im.onload = () => { FR[i] = im; r(); }; im.onerror = r; im.src = `out/clip/${String(i + 1).padStart(3, '0')}.jpg`; })).concat(NAMES.map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `img/${n}.jpg`; })));
// ---------------------------------------------------------------- drawing helpers
const OR = '#ff8a1f', RED = '#ff3b2f', CREAM = '#ffe9c7';
function T(s, x, y, size, col = '#fff', a = 1, wt = 900, align = 'center', maxW = 980) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.font = `${wt} ${size}px Inter`; g.textAlign = align; g.textBaseline = 'middle';
  let f = size; while (g.measureText(s).width > maxW && f > 20) { f -= 2; g.font = `${wt} ${f}px Inter`; }
  g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 24; g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
const app = (t, at, d = .12) => clamp((t - at) / d, 0, 1);
// a line that slams in: big -> normal, with a quick blur-in
function slam(s, y, size, col, t, at) { const a = app(t, at, .14); if (a <= 0) return; const k = 1 + .35 * (1 - eo(a)); g.save(); g.translate(540, y); g.scale(k, k); T(s, 0, 0, size, col, a); g.restore(); }
function cover(im, z, ox = 0, oy = 0, filt = '', alpha = 1) {   // full-bleed, centred a little high (faces)
  if (!im) return; const s = Math.max(W / im.width, H / im.height) * z, w = im.width * s, h = im.height * s;
  g.save(); g.globalAlpha = alpha; g.filter = filt; g.drawImage(im, (W - w) / 2 + ox, (H - h) * .38 + oy, w, h); g.filter = 'none'; g.restore(); }
const GRADE = 'sepia(.85) saturate(1.7) hue-rotate(-8deg) contrast(1.18) brightness(.9)';
function grain(t) { const vg = g.createRadialGradient(W / 2, H / 2, H * .28, W / 2, H / 2, H * .72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.save(); g.globalAlpha = .12; for (let i = 0; i < 260; i++) { const x = hash(i + Math.floor(t * 24) * 7) * W, y = hash(i * 3 + Math.floor(t * 24)) * H; g.fillStyle = i % 2 ? '#fff' : '#000'; g.fillRect(x, y, 3, 3); } g.restore(); }
function leak(t) {   // a warm light leak drifting across
  const x = W * (.2 + .6 * (.5 + .5 * Math.sin(t * .7))), y = H * (.25 + .3 * Math.sin(t * .43)); const r = g.createRadialGradient(x, y, 0, x, y, 700);
  r.addColorStop(0, 'rgba(255,140,40,.28)'); r.addColorStop(1, 'rgba(255,140,40,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = r; g.fillRect(0, 0, W, H); g.restore(); }
// a portrait shot: slow push, a punch on every beat, the previous shot dissolving out over it (the overlay look)
function portrait(s, t) { const lt = t - s.t0, p = clamp(lt / (s.t1 - s.t0), 0, 1), bt = (t - DROP) / BEAT, bf = bt - Math.floor(bt);
  const punch = .035 * Math.exp(-bf * 5), z = 1.04 + .1 * eio(p) + punch;
  const sh = lt < .25 ? (1 - lt / .25) * 22 : 0, ox = (hash(Math.floor(t * 30)) - .5) * sh, oy = (hash(Math.floor(t * 30) + 9) - .5) * sh;
  const im = IMG[s.im];
  if (im && im.width / im.height > 1) {   // a wide, small crop: show the whole face across the screen over a blurred copy of itself
    cover(im, 1.1, 0, 0, GRADE + ' blur(22px) brightness(.6)'); const k = W * 1.08 / im.width * z, w = im.width * k, h = im.height * k, x = (W - w) / 2 + ox, y = 780 - h / 2 + oy;
    g.save(); g.filter = GRADE; if (lt < .1) { g.globalAlpha = .5; g.drawImage(im, x - 14, y, w, h); g.drawImage(im, x + 14, y, w, h); } else g.drawImage(im, x, y, w, h); g.filter = 'none';
    const fe = g.createLinearGradient(0, y + h - 220, 0, y + h); fe.addColorStop(0, 'rgba(0,0,0,0)'); fe.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = fe; g.fillRect(0, y + h - 220, W, 220); g.restore(); }
  else if (lt < .1) { cover(im, z, ox - 14, oy, GRADE + ' hue-rotate(-30deg)', .5); cover(im, z, ox + 14, oy, GRADE + ' hue-rotate(40deg)', .5); }   // a split on the cut
  else cover(im, z, ox, oy, GRADE);
  const i = SH.indexOf(s); if (i > 0 && lt < .35) cover(IMG[SH[i - 1].im], 1.14 + .05 * lt, 0, 0, GRADE, .55 * (1 - lt / .35));
  const sd = g.createLinearGradient(0, H * .45, 0, H); sd.addColorStop(0, 'rgba(0,0,0,0)'); sd.addColorStop(1, 'rgba(0,0,0,.72)'); g.fillStyle = sd; g.fillRect(0, 0, W, H); }
const who = (s, t, at) => T(s, 540, 1690, 38, CREAM, app(t, at, .25) * .9, 700);
// ---------------------------------------------------------------- the opening: her clip, our captions (her words, Whisper timings)
const CAP = [[0, 1.06, 'Қазақша сөйлеген'], [1.06, 2.05, 'маған ұнамайды'], [2.08, 3.0, 'мен ұмытып бара жатырмын'], [3.02, 3.56, 'қазақ тілін'], [3.58, 4.3, 'ол рас'],
  [4.34, 5.76, 'маған орысша сөйлеген'], [5.76, 6.9, 'ыңғайлы болса'], [7.0, 7.8, 'сендерге негізі'], [7.8, 8.68, 'бәрібір болу керек'], [8.7, 9.36, 'себебі ол'], [9.36, 10.0, 'менің тілім']];
function capt(s, y, a) { g.save(); g.globalAlpha = a; g.font = '800 66px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = 'rgba(0,0,0,.9)'; g.strokeText(s, 540, y); g.fillStyle = '#fff'; g.fillText(s, 540, y); g.restore(); }
function intro(t) {
  const im = FR[clamp(Math.floor(t * FPS), 0, NF - 1)] || FR.find(Boolean); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (im) { const bw = W, bh = W * im.height / im.width, z = 1 + .05 * eio(clamp(t / CLIP, 0, 1)), by = (H - bh * z) / 2 - 40;
    g.save(); g.filter = 'blur(28px) brightness(.45) saturate(1.2)'; g.drawImage(im, -200, -150, W + 400, H + 300); g.filter = 'none'; g.restore();   // the same frame, blurred, fills the screen
    g.save(); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 50; g.drawImage(im, (W - bw * z) / 2, by, bw * z, bh * z); g.restore();
    const c = CAP.find(([a, b]) => t >= a && t < b); if (c) capt(c[2], by + bh * z - 95, app(t, c[0], .06)); }
  const gl = clamp((t - 9.88) / .17, 0, 1);   // the glitch into the drop
  if (gl > 0) { for (let i = 0; i < 8; i++) { const y = hash(i + Math.floor(t * 40)) * H, h = 30 + 90 * hash(i * 5 + Math.floor(t * 40)); g.drawImage(cv, 0, y, W, h, (hash(i * 9 + Math.floor(t * 40)) - .5) * 220 * gl, y, W, h); }
    g.fillStyle = `rgba(220,30,10,${.35 * gl})`; g.fillRect(0, 0, W, H); }
  if (t >= CLIP) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  grain(t);
}
// ---------------------------------------------------------------- the edit
function render(t) {
  t = clamp(t, 0, DUR - .01); g.setTransform(1, 0, 0, 1, 0, 0);
  if (t < DROP) return intro(t);
  const s = SH.find(x => t >= x.t0 && t < x.t1) || SH[SH.length - 1], V = n => VAT[n], B = k => s.t0 + k * BEAT;
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); portrait(s, t); leak(t);
  switch (s.n) {
    case 'dulat': slam('КӨЗІҢДІ АШ,', 1080, 110, OR, t, V('v1')); slam('ОЯН, ҚАЗАҚ!', 1210, 150, RED, t, V('v1') + 1.0); slam('көтер басты', 1330, 84, OR, t, V('v1') + 2.16);
      slam('өткізбей қараңғыда', 1450, 74, CREAM, t, V('v2')); slam('бекер жасты', 1545, 74, CREAM, t, V('v2') + 1.2); who('— Міржақып Дулатұлы, 1909', t, V('v1') + 2.2); break;
    case 'bait': slam('СӨЗІ ЖОҒАЛҒАН', 1160, 112, OR, t, V('v3')); slam('ЖҰРТТЫҢ', 1290, 112, OR, t, V('v3') + .94); slam('ӨЗІ ДЕ', 1430, 140, RED, t, V('v3') + 1.44); slam('ЖОҒАЛАДЫ', 1565, 140, RED, t, V('v3') + 1.98);
      who('— Ахмет Байтұрсынұлы', t, V('v3') + 2.1); break;
    case 'lion': slam('АРЫСТАНДАЙ', 1300, 128, OR, t, V('v4')); slam('айбатты', 1430, 96, CREAM, t, V('v4') + .66); who('— Мағжан Жұмабаев', t, V('v4') + .3); break;
    case 'tiger': slam('ЖОЛБАРЫСТАЙ', 1300, 124, OR, t, V('v5')); slam('қайратты', 1430, 96, CREAM, t, V('v5') + .72); who('— Мағжан Жұмабаев', t, s.t0 - 1); break;
    case 'eagle': slam('ҚЫРАНДАЙ', 1300, 136, OR, t, V('v6')); slam('күшті қанатты', 1430, 92, CREAM, t, V('v6') + .46); who('— Мағжан Жұмабаев', t, s.t0 - 1); break;
    case 'youth': slam('МЕН', 1080, 130, '#fff', t, V('v7')); slam('ЖАСТАРҒА', 1220, 150, OR, t, V('v7') + .26); slam('СЕНЕМІН!', 1380, 170, RED, t, V('v7') + .9);
      who('— Мағжан Жұмабаев', t, s.t0 - 1); break;
    case 'end': slam('Ана тіліңді', 1060, 104, '#fff', t, B(.1)); slam('ҰМЫТПА.', 1190, 150, OR, t, B(1)); slam('— 🇰🇿 —', 1340, 90, '#fff', t, B(1.8));
      T('Сен ше? Пікірге жаз', 540, 1560, 52, CREAM, app(t, B(2.6), .25), 800); break;
  }
  const dc = t - DROP; if (dc >= 0 && dc < .25) { g.fillStyle = `rgba(255,240,220,${.85 * (1 - dc / .25)})`; g.fillRect(0, 0, W, H); }
  else { const lt = t - s.t0; if (lt < .09) { g.fillStyle = `rgba(255,230,200,${.3 * (1 - lt / .09)})`; g.fillRect(0, 0, W, H); } }
  if (t > DUR - .6) { g.fillStyle = `rgba(0,0,0,${clamp((t - (DUR - .6)) / .5, 0, 1)})`; g.fillRect(0, 0, W, H); }
  grain(t);
}
await Promise.all(loads); await document.fonts.load('900 96px Inter');
window.render = render; window.DUR = DUR;
window.EV = [{ t: 0, type: 'beat', bpm: BPM, drop: DROP, cuts: SH.map(s => +s.t0.toFixed(3)), end: +SH[SH.length - 1].t0.toFixed(3), vo: VAT, clip: CLIP }];
window.SUBS_CUES = [];
render(+(QS.get('t') ?? 3)); window.READY = true;
