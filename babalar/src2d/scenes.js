// ---------------------------------------------------------------- «Бабалар»: one picture per shot, 4:3 frame across the width on black,
// a caption that stays on top, cuts on the bars of the reference beat (bar ≈ 1.285 s), a slow push-in inside the frame.
const SHOT = [   // t0, picture, focus x (0..1) for the 4:3 crop
  [0, 1, .55], [2.87, 2, .45], [5.43, 3, .5], [8.01, 4, .45], [10.58, 5, .5],
  [13.14, 6, .5], [15.71, 8, .5], [17.00, 9, .5], [18.29, 7, .4], [20.85, 10, .5],
];
const DUR = 24.3, BOX = { y: 555, w: 1080, h: 810 };
const TOP = ['Егер бабаларымыз', '2026 жылы өмір сүрсе…'], END = ['Біз — солардың', 'ұрпағымыз'];
const IMG = {}; const loads = SHOT.map(([, n]) => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `img/${String(n).padStart(2, '0')}.png`; }));
function shot(k, t) {
  const [t0, n, fx] = SHOT[k], t1 = SHOT[k + 1] ? SHOT[k + 1][0] : DUR, im = IMG[n]; if (!im) return;
  const z = 1 + .06 * clamp((t - t0) / (t1 - t0), 0, 1);   // slow push-in
  let sw = im.width, sh = sw * BOX.h / BOX.w; if (sh > im.height) { sh = im.height; sw = sh * BOX.w / BOX.h; }
  sw /= z; sh /= z; const sx = (im.width - sw) * fx, sy = (im.height - sh) * .5;
  g.filter = 'contrast(1.06) saturate(.95)'; g.drawImage(im, sx, sy, sw, sh, 0, BOX.y, BOX.w, BOX.h); g.filter = 'none'; }
function lines(L, y, size, col2, a = 1) {
  g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${size}px Inter`;
  L.forEach((s, i) => { g.fillStyle = i ? col2 : '#fff'; let f = size; while (g.measureText(s).width > 1000 && f > 20) { f -= 2; g.font = `800 ${f}px Inter`; } g.fillText(s, W / 2, y + i * size * 1.3); g.font = `800 ${size}px Inter`; });
  g.restore(); }
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); t = Math.min(t, DUR - .01);
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  let k = 0; SHOT.forEach((s, j) => { if (t >= s[0] - .01) k = j; });
  shot(k, t);
  lines(TOP, 405, 56, '#ffcf4a');
  if (k === SHOT.length - 1) lines(END, 1480, 60, '#ffcf4a', clamp((t - SHOT[k][0] - .6) / .3, 0, 1));
}
await Promise.all(loads); await document.fonts.load('800 56px Inter');
window.render = render; window.DUR = DUR; window.EV = [];
window.SUBS_CUES = [{ t0: 0, t1: DUR, text: TOP.join(' ') }];
render(+(QS.get('t') ?? 1)); window.READY = true;
