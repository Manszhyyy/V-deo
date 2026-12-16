// ---------------------------------------------------------------- the edit (times = seconds of the sound)
const RED = '#e3262b', BLUE = '#1592e6', GOLDT = '#d9a21a', DARK = '#111';
const S = (t0, boxes, head = [], sub = [], o = {}) => ({ t0, boxes, head, sub, ...o });
const SEG = [
  S(0, [[16, 0, 0]], [['QAZAQSTANDA', .06, BLUE]], [['birinshi', .7, BLUE], ['orynda', 1.0, BLUE], ['QAZAQ', 1.4, BLUE], ['tyru', 1.96, BLUE], ['kerek.', 2.34, BLUE]]),
  S(2.50, [[1, 2.5, 0], [4, 2.81, 0], [5, 4.28, 0]], [['OYAN,', 2.5], ['QAZAQ!', 4.28, RED]]),
  S(4.74, [[6, 4.74, 1], [14, 5.33, 1], [16, 5.84, 1], [9, 6.38, 1], [10, 6.76, 1], [11, 7.22, 1]], [['QAZAQSTAN', 4.74, BLUE]], [], { singles: true }),
  S(7.68, [[3, 7.68, 0]], [['KÖZINDI', 7.68], ['ASH,', 7.68], ['OYAN', 7.68, RED], ['QAZAQ,', 7.68, RED], ['KÖTER', 7.68], ['BASYNDY!', 7.68]], [['16', 8.34, BLUE], ['16.12', 9.23, BLUE], ['16.12.1991', 9.69, BLUE]], { replace: true, small: true }),
  S(10.16, [[5, 10.16, 1]], [['RUH', 10.16, RED]]),
  S(11.70, [[3, 11.70, 0]], [['ALASH', 11.70, DARK]], [['ORDA', 12.32, DARK]], { alash: true }),
  S(14.18, [[8, 14.18, 1], [7, 14.64, 1], [2, 15.11, 1]], [['ULY', 14.18], ['DALA', 14.64, BLUE]]),
  S(16.65, [[3, 16.65, 0, 'Ultqa qyzmet'], [1, 17.12, 0, 'Bilimnen emes'], [5, 17.58, 0, 'Minezden.']], [['— Älihan Bökeihan', 18.1, '#555']], [], { quote: true, small: true }),
  S(19.13, [[15, 19.13, 1], [12, 19.59, 1], [13, 20.05, 1]], [['DÄSTÜR', 19.59], ['ÖNER', 20.05, BLUE]], [], { singles: true, lastHead: true }),
  S(21.60, [[6, 21.60, 1], [14, 21.84, 1], [16, 22.24, 1], [9, 22.43, 1]], [['35', 21.60, GOLDT], ['JYL', 21.84, DARK]], [], { singles: true }),
  S(24.09, [[6, 24.09, 1], [14, 24.55, 1], [11, 25.02, 1]], [['TÄUELSIZ', 24.09, BLUE], ['EL', 24.55, BLUE]]),
  S(25.38, [[16, 25.38, 1]], [['QAZAQSTANDA', 25.38, BLUE]], [['birinshi', 26.05, BLUE], ['orynda', 26.3, BLUE], ['QAZAQ', 26.6, BLUE], ['tyru', 26.95, BLUE], ['kerek.', 27.15, BLUE]]),
];
const DUR = 27.86, BLACK = 27.45;
const CLIP = []; const clipLoads = Array.from({ length: 60 }, (_, i) => new Promise(r => { const im = new Image(); im.onload = () => { CLIP[i] = im; r(); }; im.onerror = r; im.src = `clip/${String(i + 1).padStart(3, '0')}.jpg`; }));
const IMG = {}; const loads = [...new Set(SEG.flatMap(s => s.boxes.map(b => b[0])))].map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `img/${String(n).padStart(2, '0')}.jpg`; }));
const FOC = { 16: .88, 6: .3, 14: .5, 9: .4, 10: .55, 5: .3, 13: .5, 12: .3 };
function box(n, x, y, w, h, colour, age) { const im = IMG[n]; if (!im) return; const z = 1 + .05 * clamp(age / 2.5, 0, 1), sw = im.width / z, sh = Math.min(im.height, sw * h / w), sx = (im.width - sw) / 2, sy = (im.height - sh) * (FOC[n] ?? .42);
  g.save(); g.filter = colour ? 'saturate(1.12) contrast(1.05)' : 'grayscale(1) contrast(1.25) brightness(.85)'; g.drawImage(im, sx, sy, sw, sh, x, y, w, h); g.filter = 'none'; g.restore(); }
const LAY = { 1: [[70, 690, 940, 620]], 3: [[190, 560, 700, 394], [190, 1000, 700, 394], [190, 1440, 700, 394]] };
function textRow(list, t, y, size, o = {}) {   // condensed bold words; layout is fixed from the whole list, each word appears at its time
  let shown = list.filter(w => t >= w[1] - .02); if (o.replace && shown.length) shown = [shown[shown.length - 1]]; if (!shown.length) return;
  const items = o.replace ? shown : list; g.save(); const SX = .74; g.font = `900 ${size}px Rubik`; const sp = size * .24, maxW = 940 / SX;
  const lines = [[]]; let lw = 0; for (const w of items) { const ww = g.measureText(w[0]).width; if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += ww + sp; }
  g.textBaseline = 'middle'; lines.forEach((ln, li) => { const tw = ln.reduce((a, w) => a + g.measureText(w[0]).width + sp, -sp); let x = (W / SX - tw) / 2;
    for (const w of ln) { const ww = g.measureText(w[0]).width; if (shown.includes(w)) { g.save(); g.scale(SX, 1); g.fillStyle = w[2] || DARK; g.fillText(w[0], x, y + li * size * 1.05); g.restore(); } x += ww + sp; } });
  g.restore(); }
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); t = Math.min(t, DUR - .01);
  if (t >= BLACK) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#ccc'; g.font = '700 30px Rubik'; g.textAlign = 'center'; g.fillText('Täuelsizdik küni qutty bolsyn!', W / 2, 960); g.textAlign = 'left'; return; }
  g.fillStyle = '#f7f7f5'; g.fillRect(0, 0, W, H);
  let k = 0; SEG.forEach((s, j) => { if (t >= s.t0 - .02) k = j; }); const s = SEG[k];
  const vis = s.boxes.filter(b => t >= b[1] - .02), b = vis[vis.length - 1];
  const nx = (() => { const i = s.boxes.indexOf(b), n2 = s.boxes[i + 1]; return n2 ? n2[1] : (SEG[k + 1] ? SEG[k + 1].t0 : BLACK); })();
  if (b) { const age = t - b[1], life = Math.max(.3, nx - b[1]), sc = .3 + .7 * eio(clamp(age / life, 0, 1)),   // grows from 30% to 100% over its whole time on screen
    BW = 860, BH = 800, w = BW * sc, h = BH * sc, x = (W - w) / 2, y = 985 - h / 2;   // grows from small to big
    if (k === 0) { const f = CLIP[Math.min(CLIP.length - 1, Math.floor(t * 24))]; if (f) { const fh = 612 * (BW / 1096) * sc, fw = BW * sc; g.save(); g.filter = 'contrast(1.1)'; g.drawImage(f, (W - fw) / 2, 985 - fh / 2, fw, fh); g.filter = 'none'; g.restore(); } }
    else box(b[0], x, y, w, h, b[2], age);
    if (b[3]) { g.save(); g.font = '900 72px Rubik'; g.scale(.8, 1); g.fillStyle = '#111'; g.textAlign = 'center'; g.fillText(b[3], W / 2 / .8, 1500); g.restore(); } }
  const L1 = s.singles || s.boxes.length === 1 ? LAY[1][0] : LAY[3][0];
  if (s.alash) { textRow(s.head, t, 360, 120); textRow(s.sub, t, 1500, 120); }
  else { textRow(s.head, t, s.small ? 300 : 360, s.small ? 64 : 120); textRow(s.sub, t, 1500, s.replace ? 120 : 88, { replace: s.replace }); }
  grain(t, .03);
  const d = t - s.t0; if (k > 0 && d >= 0 && d < .05) { g.fillStyle = 'rgba(0,0,0,.9)'; g.fillRect(0, 0, W, H); }   // a one-frame black blink on each new part
}
await Promise.all([...loads, ...clipLoads]); await document.fonts.load('900 96px Rubik');
window.render = render; window.DUR = DUR; window.EV = [];
window.SUBS_CUES = [{ t0: 0, t1: 2.6, text: 'Қазақстанда бірінші орында қазақ тұру керек.' }, { t0: 25.38, t1: 27.4, text: 'Қазақстанда бірінші орында қазақ тұру керек.' }];
render(+(QS.get('t') ?? 5)); window.READY = true;
