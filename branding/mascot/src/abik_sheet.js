// «Абик» — the channel's mascot: a teenager who can appear as a cameo in any series (the big-head style of «Призрак» / «Генерал Максим»).
// Look: dark messy hair with a yellow streak, a two-tone hoodie (back half red = А, front half blue = Б), white headphones round the neck, a yellow «?» pin, one red and one blue sneaker.
//@@CFG
const EP = { title: 'АБИК', next: '' };
const BEATS = [['v1', 'sheet', 3], ['v10', 'choice']];
const CH = [['А', '', '#ff4a4a'], ['Б', '', '#4ad0ff']];
const RED = {};
//@@SCENES
const ABIK = { kit: 'hoodie', col: '#1c1f2e', split: ['#e8343e', '#2a8ff0'], neckPhones: true, pin: true, pants: '#2a2f45', skin: '#e8b48c', face: { hair: '#1a1210', streak: '#ffd23a', style: 'spiky', eye: '#3a2414' } };
const ABIK_SHOES = (o) => o;   // the sneakers are drawn per leg below
function abikFig(x, y, s, o = {}) { fig(x, y, s, { ...ABIK, shoes: '#2a8ff0', shoes2: '#e8343e', ...o }); }
function bgSheet(w, h) { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#140e2a'); gr.addColorStop(1, '#07131f'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.save(); g.globalAlpha = .15; g.strokeStyle = '#4a5aa8'; g.lineWidth = 2; for (let x = 0; x < w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.restore();
  glowAt(w * .2, h * .6, w * .35, 'rgba(232,52,62,.18)'); glowAt(w * .8, h * .4, w * .35, 'rgba(42,143,240,.18)'); }
function label(t, x, y, sz, col = 'rgba(255,255,255,.75)', al = 'center') { g.save(); g.font = `${sz > 40 ? 900 : 700} ${sz}px Rubik`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(t, x, y); g.restore(); }
function panel(x, y, w, h, draw, title) { g.save(); g.beginPath(); g.roundRect(x, y, w, h, 18); g.clip(); draw(); g.restore(); g.save(); g.lineWidth = 5; g.strokeStyle = '#fff'; g.beginPath(); g.roundRect(x, y, w, h, 18); g.stroke(); g.restore(); label(title, x + w / 2, y + h + 26, 22); }
function headOnly(x, y, s, o) { g.save(); g.translate(x, y); g.scale(s, s); headR({ ...ABIK, ...o, face: { ...ABIK.face, ...(o.face || {}) } }); g.restore(); }
function scene(t) {
  if (t < 1) {   // the character sheet
    bgSheet(W, H); label('АБИК', 70, 92, 96, '#fff', 'left'); label('талисман канала · появляется в любом сериале', 74, 160, 32, '#ffd23a', 'left');
    abikFig(330, 1000, 1.05, { pose: { ...POSE.stand(), fa: [2.5, .35] }, mouth: 'smile', brow: .2, t: 0 });
    label('ПОЗЫ', 860, 250, 28); [[POSE.stand(), 1, 'стоит'], [POSE.walk(1.2), -1, 'идёт'], [POSE.point(), 1, 'показывает'], [POSE.run(.6), 1, 'бежит']].forEach(([p, d, lb], i) => { const x = 690 + i * 178; abikFig(x, 640, .44, { pose: p, dir: d, mouth: i === 3 ? 'grim' : 'calm', t: 0 }); label(lb, x, 678, 21); });
    label('ЭМОЦИИ', 1530, 250, 28); [['smile', .2, 'open', 'радость'], ['calm', -.2, 'open', 'спокоен'], ['shout', .8, 'wide', 'шок'], ['grim', -1, 'open', 'злость'], ['pain', .9, 'open', 'грусть'], ['smirk', -.4, 'open', 'хитрый']].forEach(([m, b, e, lb], i) => { const x = 1390 + (i % 3) * 185, y = 370 + Math.floor(i / 3) * 230; headOnly(x, y, .7, { mouth: m, brow: b, eyes: e }); label(lb, x, y + 100, 21); });
    label('ГДЕ ПОЯВЛЯЕТСЯ', 700, 760, 26, 'rgba(255,255,255,.75)', 'left');
    panel(700, 790, 250, 170, () => { g.save(); g.translate(700, 790); g.scale(250 / 1920, 250 / 1920 * 1.0); colosseum(0, true); g.restore(); abikFig(825, 950, .2, { mouth: 'smile', t: 0 }); }, 'Колизей');
    panel(980, 790, 250, 170, () => { g.fillStyle = '#0c0e16'; g.fillRect(980, 790, 250, 170); glowAt(1150, 860, 120, 'rgba(60,120,255,.5)'); g.fillStyle = '#1a2848'; g.fillRect(1120, 830, 80, 60); abikFig(1060, 950, .2, { pose: POSE.sit(), mouth: 'smirk', t: 0 }); }, 'комната хакера');
    panel(1260, 790, 250, 170, () => { g.fillStyle = '#4a5466'; g.fillRect(1260, 790, 250, 170); g.fillStyle = '#1e2a4a'; g.fillRect(1260, 920, 250, 40); g.fillStyle = '#2a2a30'; g.fillRect(1440, 800, 34, 90); abikFig(1360, 950, .2, { pose: POSE.guard(), mouth: 'grim', t: 0 }); }, 'зал бокса');
    label('ЦВЕТА', 1560, 760, 26, 'rgba(255,255,255,.75)', 'left'); [['#e8343e', 'А'], ['#2a8ff0', 'Б'], ['#ffd23a', 'прядь, ?'], ['#f4f4f8', 'наушники']].forEach(([c, lb], i) => { const x = 1560 + i * 82; g.fillStyle = c; g.beginPath(); g.roundRect(x, 795, 66, 66, 12); g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke(); label(lb, x + 33, 885, 18); });
    label('ПРАВИЛА: худи — задняя половина красная (А), передняя синяя (Б) · жёлтая прядь и значок «?» · белые наушники на шее · появляется на 1–3 секунды в толпе, в классе, на улице', 70, 1045, 21, 'rgba(255,255,255,.6)', 'left');
  } else {   // the avatar (a 1080×1080 square in the middle of the frame)
    bgSheet(W, H); g.save(); g.beginPath(); g.arc(960, 540, 540, 0, TAU); g.clip(); bgSheet(W, H); abikFig(960, 1640, 2.1, { pose: { ...POSE.stand(), fa: [2.5, .35] }, mouth: 'smile', brow: .2, t: 0 }); g.restore(); }
}
const CAPY = t => 5;
function clock(t) {}
function choice2(t) {}
function epEvents() { return []; }
