// ---------------------------------------------------------------- the edit — the same layout and cut times as the author's reference edit
// (boxes measured from it, in its 576×1024 coordinates; ×1.875 to 1080×1920), with the author's own photos and our own words.
const RED = '#ff3b3b', BLUE = '#3fb4ff', DARK = '#fff', K = 1080 / 576;
const B = (img, x, y, w, h, colour = 1, at = 0) => ({ img, x, y, w, h, colour, at });
const T = (s, x, y, size, o = {}) => ({ s, x, y, size, ...o });   // o: col, at, align ('c' | 'l' | 'r'), font
const SEG = [
  { t0: 0, clip: [10, 355, 556, 313], txt: [T('QAZAQSTANDA', 10, 318, 50, { col: BLUE, at: .06, align: 'l' }), T('birinshi', 10, 706, 40, { col: BLUE, at: .7, align: 'l' }), T('orynda', 152, 706, 40, { col: BLUE, at: 1.0, align: 'l' }),
      T('QAZAQ', 10, 748, 40, { col: BLUE, at: 1.4, align: 'l' }), T('tyru', 140, 748, 40, { col: BLUE, at: 1.96, align: 'l' }), T('kerek.', 222, 748, 40, { col: BLUE, at: 2.34, align: 'l' })] },
  { t0: 2.88, full: 16 },
  { t0: 3.35, full: 6 },
  { t0: 4.59, full: 5 },
  { t0: 5.83, full: 4 },
  { t0: 7.07, full: 2 },
  { t0: 8.31, full: 1 },
  { t0: 9.55, full: 12 },
  { t0: 10.79, full: 13 },
  { t0: 12.03, full: 3 },
  { t0: 13.27, full: 14 },
  { t0: 14.51, full: 7 },
  { t0: 15.75, full: 8 },
  { t0: 16.99, full: 11 },
  { t0: 18.23, full: 9 },
  { t0: 19.47, full: 15 },
  { t0: 20.28, txt: [T('Özge tildin bärin bil,', 288, 465, 32, { col: '#fff' }), T('öz tilindi qurmette!', 288, 515, 32, { col: BLUE })] },
  { t0: 22.55, black: true, txt: [T('Täuelsizdik küni', 288, 485, 36, { col: '#fff' }), T('qutty bolsyn!', 288, 537, 36, { col: '#5fc0ff' })] },
];
const DUR = 27.86;
const CLIP = []; const clipLoads = Array.from({ length: 60 }, (_, i) => new Promise(r => { const im = new Image(); im.onload = () => { CLIP[i] = im; r(); }; im.onerror = r; im.src = `clip/${String(i + 1).padStart(3, '0')}.jpg`; }));
const IMG = {}; const loads = [...new Set(SEG.flatMap(s => s.full ? [s.full] : (s.box || []).map(b => b.img)))].map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `imgfull/${String(n).padStart(2, '0')}.jpg`; }));
const FOC = { 16: .82, 6: .3, 14: .5, 9: .4, 10: .55, 5: .3, 13: .5, 12: .3 };
let NOWT = 0, SEG0 = 0;
const SEGEND = t0 => { const i = SEG.findIndex(s => s.t0 === t0); return SEG[i + 1] ? SEG[i + 1].t0 : DUR; };
function photo(b) {   // the camera travels across the photo (like a video): a portrait photo pans top→bottom in a wide frame, a wide one left→right; slow push-in; a punch on the cut
  const im = IMG[b.img]; if (!im) return; const x0 = b.x * K, y0 = b.y * K, w0 = b.w * K, h0 = b.h * K, start = Math.max(SEG0, b.at), life = Math.max(.4, SEGEND(SEG0) - start), age = NOWT - start;
  const u = .5, z = 1.0, fl = b.colour ? 'saturate(1.25) contrast(1.08)' : 'grayscale(1) contrast(1.25) brightness(.9)';
  let sw = im.width / z, sh = sw * h0 / w0; if (sh > im.height / z) { sh = im.height / z; sw = sh * w0 / h0; }
  const F = { 5: .3, 14: .55, 12: .3, 6: .35, 10: .55, 16: .85, 9: .45, 13: .5, 2: .6, 7: .3, 8: .5, 11: .55, 15: .45, 1: .6, 3: .5, 4: .5 }[b.img] ?? .5, dir = 1, m = 0;
  const px = (im.width - sw) * clamp(.5 + m * .6, 0, 1), py = (im.height - sh) * clamp(F + m * .3, 0, 1);   // travel around the main part of the photo
  g.save(); g.beginPath(); g.rect(x0, y0, w0, h0); g.clip(); g.filter = fl; g.drawImage(im, px, py, sw, sh, x0, y0, w0, h0); g.filter = 'none'; g.restore(); }
function full(n) {   // one picture per beat: the whole width of the photo, centred on black (cropped top/bottom only if it is taller than the screen)
  const im = IMG[n]; if (!im) return; const h = Math.min(H, W * im.height / im.width), sh = h * im.width / W, sy = (im.height - sh) * .5;
  g.filter = n === 3 ? 'grayscale(1) contrast(1.2)' : 'saturate(1.2) contrast(1.06)'; g.drawImage(im, 0, sy, im.width, sh, 0, (H - h) / 2, W, h); g.filter = 'none'; }
function text(o, t) { if (t < (o.at ?? -1) - .02 || (o.until && t >= o.until - .02)) return; g.save(); const sz = o.size * K;
  if (o.font === 'thin') { g.font = `500 ${sz}px Rubik`; } else { g.font = `900 ${sz}px Rubik`; }
  const SX = o.font === 'wide' ? 1.25 : o.font === 'thin' ? 1 : .72; g.fillStyle = o.col || DARK; g.textBaseline = 'middle'; const tw = g.measureText(o.s).width * SX;
  const x = o.x * K, ax = o.align === 'l' ? x : o.align === 'r' ? x - tw : x - tw / 2; g.translate(ax, o.y * K); g.scale(SX, 1); g.fillText(o.s, 0, 0); g.restore(); }
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); t = Math.min(t, DUR - .01);
  let k = 0; SEG.forEach((s, j) => { if (t >= s.t0 - .01) k = j; }); const s = SEG[k];
  g.fillStyle = '#050505'; g.fillRect(0, 0, W, H); NOWT = t; SEG0 = s.t0;
  const hit = 0; if (false) g.translate((hash(Math.floor(t * 60)) - .5) * 18 * hit, (hash(Math.floor(t * 60) + 7) - .5) * 18 * hit);
  if (s.clip) { const f = CLIP[Math.min(CLIP.length - 1, Math.floor(t * 24))]; const [x, y, w, h] = s.clip; if (f) g.drawImage(f, x * K, y * K, w * K, h * K); }
  if (s.full) full(s.full);
  for (const b of s.box || []) if (t >= b.at - .01) photo(b);
  for (const o of s.txt || []) text(o, t);
  g.setTransform(1, 0, 0, 1, 0, 0); if (k > 0 && hit > .5) { g.fillStyle = `rgba(255,255,255,${(hit - .5) * .5})`; g.fillRect(0, 0, W, H); }
}
await Promise.all([...loads, ...clipLoads]); await document.fonts.load('900 96px Rubik'); await document.fonts.load('500 40px Rubik');
window.render = render; window.DUR = DUR; window.EV = [];
window.SUBS_CUES = [{ t0: 0, t1: 2.8, text: 'Қазақстанда бірінші орында қазақ тұру керек.' }];
render(+(QS.get('t') ?? 5)); window.READY = true;
