// ---------------------------------------------------------------- the edit — the same layout and cut times as the author's reference edit
// (boxes measured from it, in its 576×1024 coordinates; ×1.875 to 1080×1920), with the author's own photos and our own words.
const RED = '#e3262b', BLUE = '#1592e6', DARK = '#111', K = 1080 / 576;
const B = (img, x, y, w, h, colour = 1, at = 0) => ({ img, x, y, w, h, colour, at });
const T = (s, x, y, size, o = {}) => ({ s, x, y, size, ...o });   // o: col, at, align ('c' | 'l' | 'r'), font
const SEG = [
  { t0: 0, clip: [10, 355, 556, 313], txt: [T('QAZAQSTANDA', 10, 318, 50, { col: BLUE, at: .06, align: 'l' }), T('birinshi', 10, 706, 40, { col: BLUE, at: .7, align: 'l' }), T('orynda', 152, 706, 40, { col: BLUE, at: 1.0, align: 'l' }),
      T('QAZAQ', 10, 748, 40, { col: BLUE, at: 1.4, align: 'l' }), T('tyru', 140, 748, 40, { col: BLUE, at: 1.96, align: 'l' }), T('kerek.', 222, 748, 40, { col: BLUE, at: 2.34, align: 'l' })] },
  { t0: 2.88, box: [B(1, 8, 263, 560, 498, 0)] },
  { t0: 3.45, box: [B(9, 114, 50, 348, 198), B(6, 40, 298, 496, 428), B(10, 114, 778, 348, 196)], txt: [T('TÄUELSIZ', 288, 273, 34, { col: BLUE }), T('EL', 288, 752, 34, { col: BLUE })] },
  { t0: 4.01, box: [B(16, 40, 146, 496, 209, 0), B(4, 40, 408, 496, 208, 0), B(5, 40, 669, 496, 209, 0)], txt: [T('OYAN', 288, 381, 34, { font: 'wide' }), T('QAZAQ!', 288, 642, 34, { font: 'wide' })] },
  { t0: 5.28, box: [B(14, 32, 193, 512, 289), B(12, 32, 542, 512, 290)], txt: [T('35 JYL', 288, 512, 36)] },
  { t0: 5.88, box: [B(4, 15, 359, 546, 307)] },
  { t0: 6.48, box: [B(12, 108, 76, 359, 238), B(13, 18, 360, 540, 304), B(2, 108, 710, 359, 238)] },
  { t0: 7.41, box: [B(9, 15, 358, 546, 308)] },
  { t0: 7.75, box: [B(10, 16, 359, 543, 306)], txt: [T('ASTANA', 288, 330, 34, { col: BLUE }), T('ELORDA', 288, 700, 34, { col: BLUE, at: 8.3 })] },
  { t0: 9.01, box: [B(8, 116, 425, 344, 167, 1, 9.01), B(7, 116, 650, 344, 167, 1, 9.51), B(11, 116, 200, 344, 167, 1, 9.61)] },
  { t0: 10.21, box: [B(6, 40, 84, 498, 280), B(16, 40, 372, 496, 280), B(14, 40, 658, 496, 281)] },
  { t0: 12.71, box: [B(12, 84, 30, 408, 229), B(13, 84, 271, 408, 229), B(9, 84, 512, 408, 229), B(11, 84, 753, 408, 229)] },
  { t0: 13.35, box: [B(14, 21, 349, 264, 327), B(5, 290, 349, 264, 327)] },
  { t0: 13.91, box: [B(3, 97, 369, 382, 286, 0)], txt: [T('KÖZINDI ASH, OYAN QAZAQ, KÖTER BASYNDY!', 288, 330, 21), T('16', 288, 690, 40, { col: BLUE, at: 14.13, until: 14.38 }),
      T('16.12', 288, 690, 40, { col: BLUE, at: 14.38, until: 14.63 }), T('16.12.1991', 288, 690, 40, { col: BLUE, at: 14.63 })] },
  { t0: 15.15, box: [B(5, 11, 328, 553, 368)] },
  { t0: 16.38, box: [B(13, 24, 248, 528, 527)] },
  { t0: 17.31, box: [B(3, 40, 330, 496, 280, 0)], txt: [T('ALASH', 40, 300, 40, { align: 'l' }), T('ORDA', 536, 650, 40, { align: 'r' })] },
  { t0: 17.61, box: [B(9, 54, 95, 468, 270), B(10, 54, 375, 468, 270), B(11, 54, 655, 468, 270)], txt: [T('ASTANA', 288, 372, 28, { col: '#fff' }), T('ALMATY', 288, 652, 28, { col: '#fff' })] },
  { t0: 18.21, box: [B(6, 8, 355, 560, 317)] },
  { t0: 18.88, box: [B(12, 40, 448, 496, 395)] },
  { t0: 19.48, box: [B(3, 155, 127, 266, 199, 0), B(1, 81, 395, 414, 234, 0), B(5, 160, 700, 256, 192, 0)], txt: [T('Ultqa qyzmet', 288, 345, 22, { font: 'thin' }), T('Bilimnen emes', 288, 650, 22, { font: 'thin' }), T('Minezden.', 288, 915, 22, { font: 'thin' })] },
  { t0: 20.28, txt: [T('Özge tildin bärin bil,', 288, 470, 26, { col: '#222' }), T('öz tilindi qurmette!', 288, 510, 26, { col: BLUE })] },
  { t0: 22.55, black: true, txt: [T('Täuelsizdik küni', 288, 490, 30, { col: '#fff' }), T('qutty bolsyn!', 288, 532, 30, { col: '#5fc0ff' })] },
];
const DUR = 27.86;
const CLIP = []; const clipLoads = Array.from({ length: 60 }, (_, i) => new Promise(r => { const im = new Image(); im.onload = () => { CLIP[i] = im; r(); }; im.onerror = r; im.src = `clip/${String(i + 1).padStart(3, '0')}.jpg`; }));
const IMG = {}; const loads = [...new Set(SEG.flatMap(s => (s.box || []).map(b => b.img)))].map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `imgfull/${String(n).padStart(2, '0')}.jpg`; }));
const FOC = { 16: .82, 6: .3, 14: .5, 9: .4, 10: .55, 5: .3, 13: .5, 12: .3 };
let NOWT = 0, SEG0 = 0;
const SEGEND = t0 => { const i = SEG.findIndex(s => s.t0 === t0); return SEG[i + 1] ? SEG[i + 1].t0 : DUR; };
function photo(b) {   // the camera travels across the photo (like a video): a portrait photo pans top→bottom in a wide frame, a wide one left→right; slow push-in; a punch on the cut
  const im = IMG[b.img]; if (!im) return; const x0 = b.x * K, y0 = b.y * K, w0 = b.w * K, h0 = b.h * K, start = Math.max(SEG0, b.at), life = Math.max(.4, SEGEND(SEG0) - start), age = NOWT - start;
  const u = eio(clamp(age / life, 0, 1)), z = 1.0 + .1 * u + .06 * Math.max(0, 1 - age / .22), fl = b.colour ? 'saturate(1.25) contrast(1.08)' : 'grayscale(1) contrast(1.25) brightness(.9)';
  let sw = im.width / z, sh = sw * h0 / w0; if (sh > im.height / z) { sh = im.height / z; sw = sh * w0 / h0; }
  const F = { 5: .3, 14: .55, 12: .3, 6: .35, 10: .55, 16: .85, 9: .45, 13: .5, 2: .6, 7: .3, 8: .5, 11: .55, 15: .45, 1: .6, 3: .5, 4: .5 }[b.img] ?? .5, dir = b.img % 2 ? 1 : -1, m = (dir > 0 ? u : 1 - u) - .5;
  const px = (im.width - sw) * clamp(.5 + m * .6, 0, 1), py = (im.height - sh) * clamp(F + m * .3, 0, 1);   // travel around the main part of the photo
  g.save(); g.beginPath(); g.rect(x0, y0, w0, h0); g.clip(); g.filter = fl; g.drawImage(im, px, py, sw, sh, x0, y0, w0, h0); g.filter = 'none'; g.restore(); }
function text(o, t) { if (t < (o.at ?? -1) - .02 || (o.until && t >= o.until - .02)) return; g.save(); const sz = o.size * K;
  if (o.font === 'thin') { g.font = `500 ${sz}px Rubik`; } else { g.font = `900 ${sz}px Rubik`; }
  const SX = o.font === 'wide' ? 1.25 : o.font === 'thin' ? 1 : .72; g.fillStyle = o.col || DARK; g.textBaseline = 'middle'; const tw = g.measureText(o.s).width * SX;
  const x = o.x * K, ax = o.align === 'l' ? x : o.align === 'r' ? x - tw : x - tw / 2; g.translate(ax, o.y * K); g.scale(SX, 1); g.fillText(o.s, 0, 0); g.restore(); }
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); t = Math.min(t, DUR - .01);
  let k = 0; SEG.forEach((s, j) => { if (t >= s.t0 - .01) k = j; }); const s = SEG[k];
  g.fillStyle = s.black ? '#000' : '#fafafa'; g.fillRect(0, 0, W, H); NOWT = t; SEG0 = s.t0;
  const hit = Math.max(0, 1 - (t - s.t0) / .18); if (k > 0 && !s.black && hit > 0) g.translate((hash(Math.floor(t * 60)) - .5) * 18 * hit, (hash(Math.floor(t * 60) + 7) - .5) * 18 * hit);
  if (s.clip) { const f = CLIP[Math.min(CLIP.length - 1, Math.floor(t * 24))]; const [x, y, w, h] = s.clip; if (f) g.drawImage(f, x * K, y * K, w * K, h * K); }
  for (const b of s.box || []) if (t >= b.at - .01) photo(b);
  for (const o of s.txt || []) text(o, t);
  g.setTransform(1, 0, 0, 1, 0, 0); if (k > 0 && hit > .5) { g.fillStyle = `rgba(255,255,255,${(hit - .5) * .5})`; g.fillRect(0, 0, W, H); }
}
await Promise.all([...loads, ...clipLoads]); await document.fonts.load('900 96px Rubik'); await document.fonts.load('500 40px Rubik');
window.render = render; window.DUR = DUR; window.EV = [];
window.SUBS_CUES = [{ t0: 0, t1: 2.8, text: 'Қазақстанда бірінші орында қазақ тұру керек.' }];
render(+(QS.get('t') ?? 5)); window.READY = true;
