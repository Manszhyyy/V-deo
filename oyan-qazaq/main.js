// «Оян, қазақ!» edit — a comment that says "I'm forgetting Kazakh, Russian is easier", then the drop: the Alash poets answer.
// Our own layout: a typed comment (a made-up user, no real person), then full-bleed archive portraits (public domain) graded warm,
// big orange lines appearing with the voice, punches on the beat. Voice: kk-KZ neural TTS (male for the poems, female for the comment).
// Lines: М. Дулатұлы «Оян, қазақ!» (1909), А. Байтұрсынұлы, М. Жұмабаев «Мен жастарға сенемін» — all public domain.
import { clamp, eio, eo, hash } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
// ---------------------------------------------------------------- timing
const BPM = 140, BEAT = 60 / BPM, DROP = 7.75, C1 = .35;   // c1: the comment voice
const VO = { c1: 6.77, v1: 2.81, v2: 2.01, v3: 2.37, v4: 1.16, v5: 1.27, v6: 1.27, v7: 1.33 };
// [shot, beats, image, [[voice, beat offset]]]
const PLAN = [['dulat', 12, 'dulatuly', [['v1', .15], ['v2', 7.2]]], ['bait', 8, 'baitursynuly', [['v3', .25]]],
  ['lion', 4, 'kabanbay', [['v4', .1]]], ['tiger', 4, 'bogenbay', [['v5', .1]]], ['eagle', 4, 'eagle', [['v6', .1]]],
  ['youth', 8, 'flag', [['v7', .6]]], ['end', 8, 'steppe', []]];
const SH = []; { let t = DROP; for (const [n, b, im, vo] of PLAN) { SH.push({ n, t0: t, t1: t + b * BEAT, im, vo: vo.map(([v, k]) => [v, t + k * BEAT]) }); t += b * BEAT; } }
const DUR = +(SH[SH.length - 1].t1 + .2).toFixed(2);
const VAT = Object.fromEntries([['c1', C1], ...SH.flatMap(s => s.vo)]);   // voice -> start time
const IMG = {}; const NAMES = [...new Set(SH.map(s => s.im)), 'alash'];
const loads = NAMES.map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `img/${n}.jpg`; }));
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
  if (lt < .1) { cover(IMG[s.im], z, ox - 14, oy, GRADE + ' hue-rotate(-30deg)', .5); cover(IMG[s.im], z, ox + 14, oy, GRADE + ' hue-rotate(40deg)', .5); }   // a split on the cut
  else cover(IMG[s.im], z, ox, oy, GRADE);
  const i = SH.indexOf(s); if (i > 0 && lt < .35) cover(IMG[SH[i - 1].im], 1.14 + .05 * lt, 0, 0, GRADE, .55 * (1 - lt / .35));
  const sd = g.createLinearGradient(0, H * .45, 0, H); sd.addColorStop(0, 'rgba(0,0,0,0)'); sd.addColorStop(1, 'rgba(0,0,0,.72)'); g.fillStyle = sd; g.fillRect(0, 0, W, H); }
const who = (s, t, at) => T(s, 540, 1690, 38, CREAM, app(t, at, .25) * .9, 700);
// ---------------------------------------------------------------- the intro: a comment being typed
const CMT = 'Мен қазақ тілін ұмытып бара жатырмын. Маған орысша сөйлеген ыңғайлы. Сендерге бәрібір болу керек...';
function wrap(s, maxW) { const out = []; let cur = ''; for (const w of s.split(' ')) { const tr = cur ? cur + ' ' + w : w; if (g.measureText(tr).width > maxW && cur) { out.push(cur); cur = w; } else cur = tr; } if (cur) out.push(cur); return out; }
function intro(t) {
  g.fillStyle = '#0d0d0f'; g.fillRect(0, 0, W, H);
  const ghost = clamp((t - 4.2) / 2.5, 0, 1); if (ghost > 0) cover(IMG.dulatuly, 1.25 + .05 * t, 0, 0, GRADE + ' blur(3px)', .14 * ghost);   // the poet is already watching
  const end = C1 + VO.c1, crack = clamp((t - end - .05) / .35, 0, 1), sh = crack > 0 ? 10 + 30 * crack : 0;
  g.save(); g.translate(540 + (hash(Math.floor(t * 40)) - .5) * sh, 900 + (hash(Math.floor(t * 40) + 3) - .5) * sh); const k = 1.3 + .05 * eio(clamp(t / end, 0, 1)); g.scale(k, k);
  const a = app(t, .05, .3); g.globalAlpha = a;
  g.font = '600 50px Inter'; const n = Math.round(CMT.length * clamp((t - C1) / (VO.c1 * .82), 0, 1)), lines = wrap(CMT.slice(0, n), 740), hh = 230 + Math.max(1, lines.length) * 66;
  g.fillStyle = '#1e1e22'; g.beginPath(); g.roundRect(-480, -hh / 2, 960, hh, 36); g.fill();
  g.fillStyle = '#6b5cff'; g.beginPath(); g.arc(-395, -hh / 2 + 85, 42, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '800 40px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A', -395, -hh / 2 + 87);
  g.textAlign = 'left'; g.fillStyle = '#9a9aa3'; g.font = '600 36px Inter'; g.fillText('aru_____07 · 2 сағ', -330, -hh / 2 + 70);
  g.fillStyle = '#f2f2f5'; g.font = '600 50px Inter'; lines.forEach((l, i) => g.fillText(l + (i === lines.length - 1 && n < CMT.length && Math.floor(t * 3) % 2 ? '|' : ''), -330, -hh / 2 + 150 + i * 66));
  g.fillStyle = '#9a9aa3'; g.font = '600 34px Inter'; g.fillText('Жауап беру', -330, hh / 2 - 50); g.textAlign = 'right'; g.fillText('♡ 12,4K', 440, hh / 2 - 50);
  g.restore();
  if (crack > 0) {   // the screen cracks and goes red
    g.save(); g.strokeStyle = `rgba(255,255,255,${.85 * crack})`; g.lineWidth = 4; const cx = 560, cy = 880;
    for (let i = 0; i < 9; i++) { let x = cx, y = cy; g.beginPath(); g.moveTo(x, y); const ang = i / 9 * 6.28 + hash(i) * .5; for (let j = 0; j < 6; j++) { const L = 90 * crack * (1 + hash(i * 7 + j)); x += Math.cos(ang + (hash(i + j * 3) - .5) * .9) * L; y += Math.sin(ang + (hash(i * 2 + j) - .5) * .9) * L; g.lineTo(x, y); } g.stroke(); }
    g.restore(); g.fillStyle = `rgba(200,20,10,${.35 * crack})`; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 7; i++) { const y = hash(i + Math.floor(t * 20)) * H, h = 20 + 80 * hash(i * 5 + Math.floor(t * 20)); g.drawImage(cv, 0, y, W, h, (hash(i * 9 + Math.floor(t * 20)) - .5) * 160 * crack, y, W, h); }   // slices
  }
  if (t > DROP - .3) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  grain(t);
}
// ---------------------------------------------------------------- the edit
function render(t) {
  t = clamp(t, 0, DUR - .01); g.setTransform(1, 0, 0, 1, 0, 0);
  if (t < DROP) return intro(t);
  const s = SH.find(x => t >= x.t0 && t < x.t1) || SH[SH.length - 1], V = n => VAT[n], B = k => s.t0 + k * BEAT;
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); portrait(s, t); leak(t);
  switch (s.n) {
    case 'dulat': slam('КӨЗІҢДІ АШ,', 1080, 110, OR, t, V('v1') + .05); slam('ОЯН, ҚАЗАҚ!', 1210, 150, RED, t, V('v1') + .62); slam('көтер басты', 1330, 84, OR, t, V('v1') + 1.75);
      slam('өткізбей қараңғыда', 1450, 74, CREAM, t, V('v2')); slam('бекер жасты', 1545, 74, CREAM, t, V('v2') + 1.05); who('— Міржақып Дулатұлы, 1909', t, V('v1') + 2.2); break;
    case 'bait': slam('СӨЗІ ЖОҒАЛҒАН', 1160, 112, OR, t, V('v3')); slam('ЖҰРТТЫҢ', 1290, 112, OR, t, V('v3') + .6); slam('ӨЗІ ДЕ', 1430, 140, RED, t, V('v3') + 1.15); slam('ЖОҒАЛАДЫ', 1565, 140, RED, t, V('v3') + 1.55);
      who('— Ахмет Байтұрсынұлы', t, V('v3') + 2.1); break;
    case 'lion': slam('АРЫСТАНДАЙ', 1300, 128, OR, t, V('v4')); slam('айбатты', 1430, 96, CREAM, t, V('v4') + .55); break;
    case 'tiger': slam('ЖОЛБАРЫСТАЙ', 1300, 124, OR, t, V('v5')); slam('қайратты', 1430, 96, CREAM, t, V('v5') + .6); break;
    case 'eagle': slam('ҚЫРАНДАЙ', 1300, 136, OR, t, V('v6')); slam('күшті қанатты', 1430, 92, CREAM, t, V('v6') + .5); break;
    case 'youth': slam('МЕН', 1080, 130, '#fff', t, V('v7')); slam('ЖАСТАРҒА', 1220, 150, OR, t, V('v7') + .3); slam('СЕНЕМІН!', 1380, 170, RED, t, V('v7') + .7);
      who('— Мағжан Жұмабаев', t, V('v7') + 1.4); break;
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
window.EV = [{ t: 0, type: 'beat', bpm: BPM, drop: DROP, cuts: SH.map(s => +s.t0.toFixed(3)), end: +SH[SH.length - 1].t0.toFixed(3), vo: VAT, crack: +(C1 + VO.c1 + .05).toFixed(3) }];
window.SUBS_CUES = [];
render(+(QS.get('t') ?? 3)); window.READY = true;
