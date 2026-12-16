// ---------------------------------------------------------------- the edit — the same layout and cut times as the author's reference edit
// (boxes measured from it, in its 576×1024 coordinates; ×1.875 to 1080×1920), with the author's own photos and our own words.
const RED = '#e3262b', BLUE = '#1592e6', DARK = '#111', K = 1080 / 576;
const GAP = 14, M = 18;
const FULL = [[M, M, 1080 - 2 * M, 1920 - 2 * M]];
const TWO = [[M, M, 1080 - 2 * M, 935], [M, M + 935 + GAP, 1080 - 2 * M, 1920 - 2 * M - 935 - GAP]];
const THREE = (() => { const h = (1920 - 2 * M - 2 * GAP) / 3; return [0, 1, 2].map(i => [M, M + i * (h + GAP), 1080 - 2 * M, h]); })();
const FOUR = (() => { const w = (1080 - 2 * M - GAP) / 2, h = (1920 - 2 * M - GAP) / 2; return [[M, M, w, h], [M + w + GAP, M, w, h], [M, M + h + GAP, w, h], [M + w + GAP, M + h + GAP, w, h]]; })();
const SIDE = (() => { const w = (1080 - 2 * M - GAP) / 2; return [[M, M, w, 1920 - 2 * M], [M + w + GAP, M, w, 1920 - 2 * M]]; })();
const seam = (L, i) => L[i][1] + L[i][3] + GAP / 2;   // the y between two stacked frames
const PL2 = (L, list) => list.map(([img, colour = 1, at = 0], i) => ({ img, colour, at, r: L[i] }));
const T = (s, x, y, size, o = {}) => ({ s, x, y, size, ...o });   // in 1080×1920 px; o: col, at, until, align
const SEG = [
  { t0: 0, clip: TWO[0], box: PL2([null, TWO[1]], [[0], [16, 0]]).slice(1), txt: [T('QAZAQSTANDA', 540, seam(TWO, 0) - 70, 120, { col: '#5fc0ff', at: .06 }),
      T('birinshi orynda', 540, seam(TWO, 0) + 60, 84, { col: '#5fc0ff', at: .7 }), T('QAZAQ tyru kerek.', 540, seam(TWO, 0) + 160, 84, { col: '#fff', at: 1.4 })] },
  { t0: 2.88, box: PL2(FULL, [[1, 0]]) },
  { t0: 3.45, box: PL2(THREE, [[9], [6], [11]]), txt: [T('TÄUELSIZ', 540, seam(THREE, 0), 110, { col: '#5fc0ff' }), T('EL', 540, seam(THREE, 1), 110, { col: '#5fc0ff' })] },
  { t0: 4.01, box: PL2(THREE, [[16, 0], [4, 0], [5, 0]]), txt: [T('OYAN', 540, seam(THREE, 0), 120), T('QAZAQ!', 540, seam(THREE, 1), 120, { col: RED })] },
  { t0: 5.28, box: PL2(TWO, [[14], [12]]), txt: [T('35 JYL', 540, seam(TWO, 0), 130, { col: '#ffcf4a' })] },
  { t0: 5.88, box: PL2(FULL, [[6]]) },
  { t0: 6.48, box: PL2(THREE, [[12], [13], [2]]) },
  { t0: 7.41, box: PL2(FULL, [[9]]) },
  { t0: 7.75, box: PL2(FULL, [[10]]), txt: [T('ASTANA', 540, 300, 140, { col: '#fff' }), T('ELORDA', 540, 1620, 120, { col: '#5fc0ff', at: 8.3 })] },
  { t0: 9.01, box: PL2(THREE, [[11, 1, 9.61], [8, 1, 9.01], [7, 1, 9.51]]) },
  { t0: 10.21, box: PL2(THREE, [[6], [16], [14]]) },
  { t0: 12.71, box: PL2(FOUR, [[12], [13], [9], [11]]) },
  { t0: 13.35, box: PL2(SIDE, [[14], [5]]) },
  { t0: 13.91, box: PL2(TWO, [[3, 0], [5, 0]]), txt: [T('KÖZINDI ASH, OYAN QAZAQ,', 540, seam(TWO, 0) - 40, 70), T('KÖTER BASYNDY!', 540, seam(TWO, 0) + 40, 70, { col: RED }),
      T('16', 540, 1500, 170, { col: '#5fc0ff', at: 14.13, until: 14.38 }), T('16.12', 540, 1500, 170, { col: '#5fc0ff', at: 14.38, until: 14.63 }), T('16.12.1991', 540, 1500, 170, { col: '#5fc0ff', at: 14.63 })] },
  { t0: 15.15, box: PL2(FULL, [[5]]) },
  { t0: 16.38, box: PL2(FULL, [[13]]) },
  { t0: 17.31, box: PL2(TWO, [[3, 0], [1, 0]]), txt: [T('ALASH', 60, 140, 170, { align: 'l' }), T('ORDA', 1020, 1780, 170, { align: 'r', col: RED })] },
  { t0: 17.61, box: PL2(THREE, [[9], [16], [11]]), txt: [T('ASTANA', 540, seam(THREE, 0), 100), T('ALMATY', 540, seam(THREE, 1), 100)] },
  { t0: 18.21, box: PL2(FULL, [[6]]) },
  { t0: 18.88, box: PL2(FULL, [[12]]) },
  { t0: 19.48, box: PL2(THREE, [[3, 0], [1, 0], [5, 0]]), txt: [T('Ultqa qyzmet', 540, THREE[0][1] + THREE[0][3] - 80, 80), T('Bilimnen emes', 540, THREE[1][1] + THREE[1][3] - 80, 80), T('Minezden.', 540, THREE[2][1] + THREE[2][3] - 80, 96, { col: '#5fc0ff' })] },
  { t0: 20.28, box: PL2(FULL, [[15]]), txt: [T('Özge tildin bärin bil,', 540, 880, 96), T('öz tilindi qurmette!', 540, 1000, 96, { col: '#ffcf4a' })] },
  { t0: 22.55, black: true, txt: [T('Täuelsizdik küni', 540, 900, 110, { col: '#fff' }), T('qutty bolsyn!', 540, 1030, 110, { col: '#5fc0ff' })] },
];
const DUR = 27.86;
const CLIP = []; const clipLoads = Array.from({ length: 60 }, (_, i) => new Promise(r => { const im = new Image(); im.onload = () => { CLIP[i] = im; r(); }; im.onerror = r; im.src = `clip/${String(i + 1).padStart(3, '0')}.jpg`; }));
const IMG = {}; const loads = [...new Set(SEG.flatMap(s => (s.box || []).map(b => b.img)).filter(Boolean))].map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `imgfull/${String(n).padStart(2, '0')}.jpg`; }));
let NOWT = 0, SEG0 = 0;
const FOC = { 16: .88, 6: .35, 14: .5, 9: .45, 10: .5, 5: .3, 13: .5, 12: .35, 1: .6, 2: .62, 11: .55, 7: .3, 8: .5, 4: .5, 3: .45, 15: .5 };
function photo(b) { const im = IMG[b.img]; if (!im) return; const [x, y, w, h] = b.r, age = NOWT - Math.max(SEG0, b.at), z = 1.04 + .08 * Math.min(1, age / 2.5) + .06 * Math.max(0, 1 - age / .22);
  let sw = im.width / z, sh = sw * h / w; if (sh > im.height / z) { sh = im.height / z; sw = sh * w / h; }
  const drift = Math.sin(age * .6) * .04, sx = (im.width - sw) * clamp(.5 + drift, 0, 1), sy = (im.height - sh) * clamp((FOC[b.img] ?? .45) - drift * .5, 0, 1);
  g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; g.shadowOffsetY = 10; g.fillStyle = '#000'; g.fillRect(x, y, w, h); g.restore();
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.filter = b.colour ? 'saturate(1.35) contrast(1.12)' : 'grayscale(1) contrast(1.3) brightness(.9)'; g.drawImage(im, sx, sy, sw, sh, x, y, w, h); g.filter = 'none';
  const vg = g.createRadialGradient(x + w / 2, y + h / 2, Math.min(w, h) * .3, x + w / 2, y + h / 2, Math.max(w, h) * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = vg; g.fillRect(x, y, w, h); g.restore(); }
function text(o, t) { if (t < (o.at ?? -1) - .02 || (o.until && t >= o.until - .02)) return; g.save(); const sz = o.size; g.font = `900 ${sz}px Rubik`; const SX = .74;
  const tw = g.measureText(o.s).width * SX, ax = o.align === 'l' ? o.x : o.align === 'r' ? o.x - tw : o.x - tw / 2, pop = 1 + .15 * Math.max(0, 1 - (t - (o.at ?? SEG0)) / .15);
  g.translate(ax + tw / 2, o.y); g.scale(SX * pop, pop); g.translate(-tw / SX / 2, 0); g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = sz * .16; g.strokeStyle = 'rgba(0,0,0,.9)'; g.strokeText(o.s, 0, 0); g.fillStyle = o.col || '#fff'; g.fillText(o.s, 0, 0); g.restore(); }
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); t = Math.min(t, DUR - .01);
  let k = 0; SEG.forEach((s, j) => { if (t >= s.t0 - .01) k = j; }); const s = SEG[k];
  g.fillStyle = s.black ? '#000' : '#fff'; g.fillRect(0, 0, W, H); NOWT = t; SEG0 = s.t0;
  const hit = Math.max(0, 1 - (t - s.t0) / .18); if (k > 0 && !s.black && hit > 0) g.translate((hash(Math.floor(t * 60)) - .5) * 18 * hit, (hash(Math.floor(t * 60) + 7) - .5) * 18 * hit);
  if (s.clip) { const f = CLIP[Math.min(CLIP.length - 1, Math.floor(t * 24))]; const [x, y, w, h] = s.clip; if (f) { const sw = Math.min(f.width, f.height * w / h), sx = (f.width - sw) * .62; g.save(); g.filter = 'contrast(1.15) brightness(1.2) saturate(1.2)'; g.drawImage(f, sx, 0, sw, f.height, x, y, w, h); g.filter = 'none'; g.restore(); } }
  for (const b of s.box || []) if (t >= b.at - .01) photo(b);
  for (const o of s.txt || []) text(o, t);
  g.setTransform(1, 0, 0, 1, 0, 0); if (k > 0 && hit > .5) { g.fillStyle = `rgba(255,255,255,${(hit - .5) * .5})`; g.fillRect(0, 0, W, H); }
}
await Promise.all([...loads, ...clipLoads]); await document.fonts.load('900 96px Rubik'); await document.fonts.load('500 40px Rubik');
window.render = render; window.DUR = DUR; window.EV = [];
window.SUBS_CUES = [{ t0: 0, t1: 2.8, text: 'Қазақстанда бірінші орында қазақ тұру керек.' }];
render(+(QS.get('t') ?? 5)); window.READY = true;
