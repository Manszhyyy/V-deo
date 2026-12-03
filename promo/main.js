// «Как делается мультик» — 15 s vertical promo for the channel: a laptop in a dark room, an editor builds an episode (script → voices → frames → done), then the phone with the finished episode.
const W = 1080, H = 1920, DUR = 15, cv = document.getElementById('c'), g = cv.getContext('2d');
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), ss = x => x * x * (3 - 2 * x), eo = x => 1 - Math.pow(1 - x, 3), lerp = (a, b, k) => a + (b - a) * k;
const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const img = n => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = 'img/' + n + '.jpg'; });
const FR = await Promise.all(['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8'].map(img)), PH = await Promise.all(['p2', 'p3'].map(img));
await document.fonts.load('900 40px Rubik'); await document.fonts.load('700 40px Rubik');
// a vertical (9:16) episode frame inside the 16:9 preview: blurred copy behind, the sharp frame in the middle
function vert(im, x, y, w, h) { if (!im) return; g.save(); g.filter = 'blur(10px) brightness(.45)'; g.drawImage(im, 0, im.height * .3, im.width, im.width * h / w, x - 10, y - 10, w + 20, h + 20); g.restore(); const fw = h * 9 / 16; g.drawImage(im, x + (w - fw) / 2, y, fw, h); }
const kadr = n => { const a = n % 100, b = n % 10; return a > 10 && a < 20 ? 'КАДРОВ' : b === 1 ? 'КАДР' : b > 1 && b < 5 ? 'КАДРА' : 'КАДРОВ'; };
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function txt(s, x, y, sz, col, wt = 900, al = 'center', ls = 0) { g.font = `${wt} ${sz}px Rubik`; g.textAlign = al; g.textBaseline = 'middle'; g.letterSpacing = ls + 'px'; g.fillStyle = col; g.fillText(s, x, y); g.letterSpacing = '0px'; }
function txtO(s, x, y, sz, col, a = 1) { g.save(); g.globalAlpha *= a; g.font = `900 ${sz}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = sz * .18; g.strokeStyle = '#000'; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
const STAGES = [[0, 'СЦЕНАРИЙ', '#ffd23a'], [3.2, 'ГОЛОСА', '#4ad0ff'], [6.2, 'КАДРЫ', '#ff5a8a'], [10, 'ГОТОВО', '#5aff8a']];
const stageAt = t => { let k = 0; STAGES.forEach((s, i) => { if (t >= s[0]) k = i; }); return k; };
const SCRIPT = ['Три часа ночи.', 'Ты пишешь последнюю строчку кода', 'и жмёшь Enter.', 'На экране загорается:', '«Доступ разрешён».', ''];
const COLS = ['#ff6a9a', '#5ae08a', '#ffb43a', '#4aa8ff', '#ffe04a', '#b07aff'];
// clips on the timeline: [track, x0, w, appearTime]
const CLIPS = []; { let id = 0; for (let tr = 0; tr < 6; tr++) { let x = 0; while (x < 1) { const w = .05 + hash(id * 3 + tr) * .12; CLIPS.push([tr, x, Math.min(w, 1 - x), .4 + (x * 9) + tr * .35 + hash(id) * .5]); x += w + .01 + hash(id * 7) * .03; id++; } } }
// ---------------------------------------------------------------- the laptop screen (local coords 1000 × 640)
function screen(t) {
  const st = stageAt(t); g.fillStyle = '#1b1c22'; g.fillRect(0, 0, 1000, 640); g.fillStyle = '#26272f'; g.fillRect(0, 0, 1000, 26);
  for (const [i, c] of [[0, '#ff5f57'], [1, '#febc2e'], [2, '#28c840']]) { g.fillStyle = c; g.beginPath(); g.arc(16 + i * 18, 13, 5, 0, 7); g.fill(); }
  txt('серия.proj', 500, 14, 12, '#9a9aa8', 700);
  // left panel: project files, the current stage glows
  g.fillStyle = '#212229'; g.fillRect(0, 26, 210, 360); const files = ['script.py', 'lines.json', 'vo/charon.wav', 'vo/hero.wav', 'scenes.js', 'figs.js', 'places.js', 'mix.py', 'build.sh', 'episode.mp4'];
  files.forEach((f, i) => { const on = [[0, 1], [2, 3], [4, 5, 6], [8, 9]][st].includes(i); if (on) { g.fillStyle = 'rgba(255,210,58,.16)'; g.fillRect(4, 40 + i * 30, 202, 26); } txt(f, 16, 53 + i * 30, 13, on ? '#ffd23a' : '#8a8a96', 700, 'left'); });
  // preview
  g.fillStyle = '#0c0c10'; g.fillRect(230, 40, 540, 330); const px = 240, py = 50, pw = 520, pht = 292;
  g.save(); g.beginPath(); g.rect(px, py, pw, pht); g.clip(); g.fillStyle = '#101018'; g.fillRect(px, py, pw, pht);
  if (st === 0) { const n = (t - .3) * 26; let left = n; SCRIPT.forEach((l, i) => { const k = clamp(Math.floor(left), 0, l.length); if (k > 0) txt(l.slice(0, k), px + 24, py + 36 + i * 40, 20, i === 3 || i === 4 ? '#5aff8a' : '#e8e8f0', 700, 'left'); left -= l.length + 4; if (left < 0 && k < l.length && k > 0 && (t * 3) % 1 < .6) { g.font = '700 20px Rubik'; const w = g.measureText(l.slice(0, k)).width; g.fillStyle = '#ffd23a'; g.fillRect(px + 26 + w, py + 24 + i * 40, 3, 24); } }); }
  else if (st === 1) { const k = seg(t, 3.3, 6.0); txt('ГОЛОС: CHARON', px + pw / 2, py + 40, 22, '#4ad0ff', 900, 'center', 4); for (let i = 0; i < 120; i++) { const x = px + 20 + i * 4, on = i / 120 < k, a = (Math.abs(Math.sin(i * .37) * Math.sin(i * .11 + 1)) * .8 + .1 * hash(i)) * 90; g.fillStyle = on ? '#4ad0ff' : '#2a3040'; g.fillRect(x, py + 170 - a, 3, a * 2); } g.fillStyle = '#fff'; g.fillRect(px + 20 + k * 480, py + 70, 2, 200); }
  else if (st === 2) { const i = Math.floor((t - 6.2) / .42) % FR.length, fr = FR[i]; vert(fr, px, py, pw, pht); const fl = 1 - seg((t - 6.2) % .42, 0, .12); if (fl > 0) { g.fillStyle = `rgba(255,255,255,${fl * .25})`; g.fillRect(px, py, pw, pht); } }
  else { vert(FR[0], px, py, pw, pht); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(px, py, pw, pht); const k = eo(seg(t, 10, 10.4)); g.save(); g.translate(px + pw / 2, py + pht / 2); g.scale(k, k); g.fillStyle = '#5aff8a'; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.lineWidth = 12; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#0c2a14'; g.beginPath(); g.moveTo(-22, 2); g.lineTo(-6, 18); g.lineTo(24, -16); g.stroke(); g.restore(); }
  g.restore(); const tc = Math.max(0, t - .3) * 24 | 0; txt(`00:${String((tc / 24 | 0) % 60).padStart(2, '0')}:${String(tc % 24).padStart(2, '0')}`, 250, 383, 12, '#c8c8d0', 700, 'left');
  // right panel: scopes that wiggle
  g.fillStyle = '#212229'; g.fillRect(790, 26, 210, 360); for (let c = 0; c < 3; c++) { g.strokeStyle = ['#ff5a5a', '#5aff8a', '#4aa8ff'][c]; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = 806 + i * 4.5, y = 120 + c * 6 - Math.sin(i * .3 + t * 2 + c) * 26 - Math.sin(i * .11 + c) * 18; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  for (let i = 0; i < 6; i++) { g.fillStyle = '#2c2d36'; rr(806, 200 + i * 28, 178, 16, 8); g.fill(); g.fillStyle = COLS[i]; rr(806, 200 + i * 28, 40 + 138 * (.5 + .5 * Math.sin(t * 1.3 + i * 1.7)), 16, 8); g.fill(); }
  // timeline
  g.fillStyle = '#17181d'; g.fillRect(0, 396, 1000, 244); for (let tr = 0; tr < 6; tr++) { g.fillStyle = tr % 2 ? '#1c1d23' : '#1f2026'; g.fillRect(0, 410 + tr * 36, 1000, 34); txt(tr < 3 ? 'V' + (3 - tr) : 'A' + (tr - 2), 12, 427 + tr * 36, 12, '#6a6a76', 700, 'left'); }
  for (const [tr, x0, w, ta] of CLIPS) { const k = eo(seg(t, ta, ta + .25)); if (k <= 0) continue; const x = 40 + x0 * 950, y = 413 + tr * 36; g.save(); g.globalAlpha = k; rr(x, y + (1 - k) * 14, w * 950 * k, 28, 6); g.fillStyle = COLS[(tr * 2 + (x0 * 10 | 0)) % 6]; g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 4, y + 18 + (1 - k) * 14, w * 950 * k - 8, 3); g.restore(); }
  const ph = 40 + clamp((t - .3) / 9.6, 0, 1) * 950; g.fillStyle = '#ff3a3a'; g.fillRect(ph - 1, 400, 3, 240); g.beginPath(); g.moveTo(ph - 8, 398); g.lineTo(ph + 9, 398); g.lineTo(ph + .5, 410); g.fill();
}
// ---------------------------------------------------------------- the room
function room(t) { g.fillStyle = '#050507'; g.fillRect(0, 0, W, H); const gr = g.createRadialGradient(540, 820, 50, 540, 820, 900); gr.addColorStop(0, 'rgba(70,80,120,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // keyboard deck in perspective with glowing keys
  g.save(); g.fillStyle = '#0d0d11'; g.beginPath(); g.moveTo(40, 1180); g.lineTo(1040, 1120); g.lineTo(1080, 1560); g.lineTo(0, 1640); g.closePath(); g.fill();
  for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) { const u = c / 13, v = r / 5, x0 = lerp(lerp(90, 1000, u), lerp(60, 1040, u), v), y0 = lerp(lerp(1200, 1150, u), lerp(1520, 1450, u), v), w = 58 + v * 8, h = 40 + v * 10; g.fillStyle = '#16161c'; rr(x0, y0, w, h, 6); g.fill(); g.fillStyle = `rgba(160,170,220,${.05 + .05 * hash(r * 13 + c)})`; g.fillRect(x0 + 6, y0 + h - 4, w - 12, 2); }
  g.restore(); }
function laptop(t) { const a = ss(seg(t, 0, .8)); g.save(); g.globalAlpha = a; g.translate(540, 780); g.transform(1, -.06, .03, 1, 0, 0); g.scale(.98 + .02 * Math.sin(t * .4), .98 + .02 * Math.sin(t * .4));
  g.fillStyle = '#2a2b30'; rr(-520, -340, 1040, 690, 26); g.fill(); g.fillStyle = '#000'; rr(-505, -326, 1010, 662, 16); g.fill(); g.save(); g.translate(-500, -320); g.beginPath(); g.rect(0, 0, 1000, 640); g.clip(); screen(t); g.restore();
  const gl = g.createLinearGradient(-500, -320, 500, 320); gl.addColorStop(0, 'rgba(255,255,255,.07)'); gl.addColorStop(.4, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(-500, -320, 1000, 640); g.restore();
  // light spill on the desk
  g.save(); g.globalAlpha = .35 * a; const sp = g.createRadialGradient(540, 1160, 20, 540, 1160, 520); sp.addColorStop(0, 'rgba(140,160,255,.5)'); sp.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sp; g.fillRect(0, 1000, W, 600); g.restore(); }
function phone(t) { const k = eo(seg(t, 10.2, 10.8)) - ss(seg(t, 12.5, 12.9)); if (k <= 0) return; const y = lerp(2300, 1080, k), x = 540; g.save(); g.translate(x, y); g.rotate(.06 * (1 - k) - .03);
  g.save(); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 60; g.fillStyle = '#18181c'; rr(-215, -430, 430, 860, 56); g.fill(); g.restore(); g.fillStyle = '#000'; rr(-200, -415, 400, 830, 44); g.fill();
  g.save(); rr(-200, -415, 400, 830, 44); g.clip(); const im = PH[t < 11.6 ? 0 : 1]; if (im) { const sw = im.height * 400 / 830; g.drawImage(im, (im.width - sw) / 2, 0, sw, im.height, -200, -415, 400, 830); } g.restore(); g.fillStyle = '#000'; rr(-60, -400, 120, 26, 13); g.fill();
  if (t > 11.6) { const p = .5 + .5 * Math.sin(t * 10); txtO('ПИШИ А ИЛИ Б', 0, 300, 40, `rgb(255,${200 + 55 * p | 0},80)`); } g.restore(); }
// ---------------------------------------------------------------- captions (all inside the TikTok safe zone)
function captions(t) {
  if (t < 12.6) { const a = ss(seg(t, .2, .7)); txtO('ИИ + 1 ЧЕЛОВЕК = МУЛЬТИК', 520, 230, 50, '#fff', a); txtO('КАК Я ДЕЛАЮ СЕРИИ', 520, 300, 34, '#ffd23a', a); }
  const st = stageAt(t), [t0, name, col] = STAGES[st]; if (t < 12.6 && !(st === 3 && t > 10.2)) { const k = eo(seg(t, t0, t0 + .35)), x = lerp(-300, 520, k); g.save(); g.globalAlpha = 1 - seg(t, (STAGES[st + 1] || [12.6])[0] - .2, (STAGES[st + 1] || [12.6])[0]); g.fillStyle = col; rr(x - 250, 1225, 500, 110, 55); g.fill(); txt(`${st + 1}. ${name}`, x, 1282, 58, '#111', 900); g.restore();
    const sub = ['ИИ пишет историю', 'ИИ озвучивает героев', 'код рисует каждый кадр', ''][st]; if (sub) txtO(sub, 520, 1400, 40, '#fff', k); }
  if (st === 2) { const n = Math.floor(ss(seg(t, 6.3, 9.8)) * 1832); txtO(n.toLocaleString('ru-RU') + ' ' + kadr(n), 520, 1470, 52, '#ff5a8a', seg(t, 6.3, 6.6)); }
  if (t >= 12.6) { const a = ss(seg(t, 12.7, 13.2)); g.fillStyle = `rgba(0,0,0,${.75 * a})`; g.fillRect(0, 0, W, H); const k = eo(seg(t, 12.8, 13.3));
    g.save(); g.translate(520, 800); g.scale(k, k); txtO('НОВАЯ СЕРИЯ —', 0, 0, 70, '#ffd23a'); txtO('ПО ВАШЕМУ ВЫБОРУ', 0, 86, 70, '#ffd23a'); g.restore();
    const b = seg(t, 13.6, 13.9), p = 1 + .04 * Math.sin(t * 9); g.save(); g.globalAlpha = b; g.translate(520, 1150); g.scale(p, p); g.fillStyle = '#ff2a2a'; rr(-230, -55, 460, 110, 55); g.fill(); txt('ПОДПИШИСЬ', 0, 3, 54, '#fff'); g.restore(); }
}
window.DUR = DUR;
window.render = t => { g.setTransform(1, 0, 0, 1, 0, 0); room(t); laptop(t); phone(t); captions(t); const v = g.createRadialGradient(540, 960, 600, 540, 960, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H); };
// sound events for the mix: a pop for every clip, typing clicks, whooshes on each stage, ticks while frames fly
const EV = []; CLIPS.forEach(c => { if (c[3] < 10) EV.push({ t: c[3], type: 'pop' }); }); for (let x = .3; x < 3; x += .07) EV.push({ t: x, type: 'click' });
STAGES.forEach(s => EV.push({ t: Math.max(.05, s[0]), type: 'whoosh' })); EV.push({ t: 10.2, type: 'whoosh' }, { t: 12.6, type: 'whoosh' }, { t: 13.6, type: 'ding' }); for (let x = 6.2; x < 10; x += .42) EV.push({ t: x, type: 'tick' });
window.EV = EV; window.render(0); window.READY = true;
