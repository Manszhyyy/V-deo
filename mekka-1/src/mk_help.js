const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
const talkM = (t, on) => on && Math.sin(t * 19) > -.1 ? 'o' : 'flat';
const sayOn = (t, id) => t > VO.find(v => v.id === id).t && t < VEND(id) - .1;
function grad(x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; }
function skyG(c1, c2) { g.fillStyle = grad(0, 0, 0, H, [[0, c1], [1, c2]]); g.fillRect(0, 0, W, H); }
function bigText(txt, y, sz, col, a, x = W / 2) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = sz * .2; g.strokeStyle = INK; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); g.restore(); }
function stampT(txt, y, sz, col, at, t, rot = -.06, x = W / 2) { const a = ss(seg(t, at, at + .12)); if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(1 + .5 * (1 - a), 1 + .5 * (1 - a)); g.translate(-x, -y); bigText(txt, y, sz, col, a, x); g.restore(); }
function shakeAt(t, at, k = 18, d = .35) { const u = (t - at) / d; if (u < 0 || u > 1) return; const s = k * (1 - u); g.translate((hash(Math.floor(t * 60)) - .5) * s, (hash(Math.floor(t * 60) + 7) - .5) * s); }
function shadeC(c, k) { const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * (1 + k)))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
