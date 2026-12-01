import sys
# asm2d.py SERIES.js OUTDIR : the series file (header //@@CFG config //@@SCENES scenes, clock, CAPY, epEvents) + the shared 2D kit from zvonok-1
src_s, out = sys.argv[1], sys.argv[2]
z = open('/home/user/V-deo/zvonok-1/main.js').read()
cut = lambda a, b: z[z.index(a):z.index(b)]
top = cut("import {", "const EP ="); engine = cut("const W = 1080", "// ---------------------------------------------------------------- the drawing kit")
kit = cut("// ---------------------------------------------------------------- the drawing kit", "function callScreen")
handf = z[z.index("function hand("):z.index("\n", z.index("function hand(")) + 1]; flat = z[z.index("const WALL = "):z.index("\n", z.index("const WALL = ")) + 1]
hud = cut("// ---------------------------------------------------------------- HUD", "function clock(") + cut("function words(", "function events()")
tail = z[z.index("function events()"):]
R = [("  if (mom) { P(E(0, -112, 46, 40), MOMHAIR);", "  const MH = o.hc || MOMHAIR; if (o.pig) { P(E(-118, 22, 30, 40), MH); P(E(118, 22, 30, 40), MH); }\n  if (mom || o.girl) { if (mom && !o.girl) P(E(0, -112, 46, 40), MH);"),
     ("[70, 150], [112, 120, 104, 20]]), MOMHAIR); }", "[70, 150], [112, 120, 104, 20]]), MH); }"),
     ("  g.fillStyle = 'rgba(232,104,104,.38)';", "  if (o.faceless) { if (o.smile > 0) { g.save(); g.beginPath(); g.rect(-60, 30, 120 * o.smile, 60); g.clip(); line([[-50, 48], [0, 72, 50, 48]], 5, '#3a2a2a'); g.restore(); } }\n  else {\n  g.fillStyle = 'rgba(232,104,104,.38)';"),
     ("  // hair\n  if (mom)", "  if (o.glasses) { P(E(-38, -6, 40, 38), null, 6); P(E(38, -6, 40, 38), null, 6); line([[-2, -8], [2, -8]], 6); }\n  }\n  // hair\n  if (mom || o.girl)"),
     ("[-60, -66, -96, -20]]), MOMHAIR);", "[-60, -66, -96, -20]]), MH);"),
     ("[175, 420]]), ROBE);", "[175, 420]]), o.robe || ROBE);"), ("[170, 420]]), ROBE);", "[170, 420]]), o.robe || ROBE);"),
     ("[175, 420]]), o.hood || HOOD);\n  P(E(0, 104, 78, 26), '#245a4c', 6);", "[175, 420]]), o.hood || HOOD);\n  P(E(0, 104, 78, 26), o.neck || '#245a4c', 6);")]
for a, b in R:
    if a in kit: kit = kit.replace(a, b)
    else: print('skip', a[:40])
CUTE = [("if (mom || o.girl) { if (mom && !o.girl)", "if ((mom || o.girl) && !o.cute) { if (mom && !o.girl)"),
  ("g.fillStyle = 'rgba(232,104,104,.38)';", "g.fillStyle = o.cute ? 'rgba(255,110,130,.55)' : 'rgba(232,104,104,.38)';"),
  ("rx = creep ? 34 : 31, ry = (creep ? 40 : 35)", "rx = creep || o.cute ? 35 : 31, ry = (creep ? 40 : o.cute ? 39 : 35)"),
  ("if (creep) P(E(ex, ey, rx, ry), null, 6, '#8a1a1a'); }", "if (creep) P(E(ex, ey, rx, ry), null, 6, '#8a1a1a'); }\n    if (o.cute && bl <= .85) for (let i = 0; i < 3; i++) line([[ex + sx * (20 + i * 7), ey - ry + 8 + i * 7], [ex + sx * (30 + i * 9), ey - ry - 2 + i * 9]], 5);"),
  ("const bw = o.brow ?? 0; line([[ex + sx * 26, ey - 46 + bw * 4], [ex - sx * 24, ey - 48 - bw * 16]], 7);", "const bw = o.brow ?? 0; if (o.cute) line([[ex + sx * 18, ey - 56 + bw * 3], [ex - sx * 14, ey - 58 - bw * 10]], 4); else line([[ex + sx * 26, ey - 46 + bw * 4], [ex - sx * 24, ey - 48 - bw * 16]], 7);"),
  ("  line([[-8, 26], [0, 34, 8, 26]], 5);", "  if (o.cute) P(E(0, 30, 6, 4.5), '#e0907a', 0); else line([[-8, 26], [0, 34, 8, 26]], 5);"),
  ("P(E(0, 64, 12 * (o.open || 1), 15 * (o.open || 1)), '#5a1e26', 6);", "P(E(0, 62, 12 * (o.open || 1) * (o.cute ? .7 : 1), 15 * (o.open || 1) * (o.cute ? .7 : 1)), '#5a1e26', o.cute ? 5 : 6);"),
  ("else if (m === 'smile') line([[-26, 56], [0, 76, 26, 56]], 6);", "else if (m === 'smile') o.cute ? line([[-17, 58], [0, 70, 17, 58]], 5) : line([[-26, 56], [0, 76, 26, 56]], 6);"),
  ("if (m === 'flat') line([[-18, 62], [18, 62]], 6);", "if (m === 'flat') o.cute ? line([[-12, 60], [0, 66, 12, 60]], 5) : line([[-18, 62], [18, 62]], 6);"),
  ("  // hair\n  if (mom || o.girl) {", "  // hair\n  if (o.cute) { P(L([[-106, 30], [-120, -118, 0, -128], [120, -118, 106, 30], [98, -50], [74, -62], [50, -54], [25, -62], [0, -54], [-25, -62], [-50, -54], [-74, -62], [-98, -50]]), MH);\n    if (o.pig) for (const sx of [-1, 1]) { P(L([[sx * 104, -40], [sx * 140, -70], [sx * 146, -26]]), '#ff6a9a', 5); P(L([[sx * 104, -40], [sx * 74, -76], [sx * 66, -34]]), '#ff6a9a', 5); P(E(sx * 104, -40, 10, 10), '#ff4a86', 5); } }\n  else if (mom || o.girl) {")]
CUTE.append(("  if (o.sweat) P(L([[84, -40]", "  if (o.mole) P(E(56, 28, 6, 6), '#4a2a1e', 0);\n  if (o.sweat) P(L([[84, -40]"))
CUTE.append(("line([[24, 120], [30, 200]], 5);\n  g.restore(); head(x, y, s, o);", "line([[24, 120], [30, 200]], 5);\n  if (o.phones) { line([[-78, 150], [0, 196, 78, 150]], 12, '#222'); P(E(-84, 146, 30, 36), '#e8443c', 6); P(E(84, 146, 30, 36), '#e8443c', 6); }\n  g.restore(); head(x, y, s, o);"))
CUTE.append(("  else P(L([[-107, 14], [-122, -112, 0, -128]", "  else if (!o.bald) P(L([[-107, 14], [-122, -112, 0, -128]"))
CUTE.append(("  P(E(0, 0, 100, 106), skin);\n", "  P(E(0, 0, 100, 106), skin);\n  if (o.beard) P(L([[-98, 10], [-96, 110, 0, 132], [96, 110, 98, 10], [60, 60], [0, 92, -60, 60]]), o.beard);\n"))
CUTE.append(("  if (o.mole) P(E(56, 28, 6, 6), '#4a2a1e', 0);", "  if (o.mole) P(E(56, 28, 6, 6), '#4a2a1e', 0);\n  if (o.must) P(L([[-40, 50], [0, 38, 40, 50], [0, 58, -40, 50]]), o.must, 5);\n  if (o.cap) { P(L([[-108, -20], [-112, -120, 0, -130], [112, -120, 108, -20]]), o.cap); P(L([[-110, -26], [150, -40], [150, -10], [-110, -6]]), o.cap); }"))
CUTE.append(("  P(E(0, 0, 100, 106), skin);\n  if (o.beard)", "  if (o.square) P(R(-104, -100, 208, 214, 56), skin); else P(E(0, 0, 100, 106), skin);\n  if (o.beard)"))
CUTE.append(("(creep ? 40 : o.cute ? 39 : 35) * (1 - .92 * bl)", "(creep ? 40 : o.cute ? 39 : 35) * (o.mean ? .5 : 1) * (1 - .92 * bl)"))
CUTE.append(("else line([[ex + sx * 26, ey - 46 + bw * 4], [ex - sx * 24, ey - 48 - bw * 16]], 7);", "else line([[ex + sx * 26, ey - 46 + bw * 4 + (o.mean ? 22 : 0)], [ex - sx * 24, ey - 48 - bw * 16 + (o.mean ? 22 : 0)]], o.mean ? 13 : 7);"))
CUTE.append(("  if (o.mole) P(E(56, 28, 6, 6), '#4a2a1e', 0);", "  if (o.mole) P(E(56, 28, 6, 6), '#4a2a1e', 0);\n  if (o.scar) line([[-74, -58], [-34, 14]], 6, '#9a4a44');"))
CUTE.append(("  else if (!o.bald) P(L([[-107, 14]", "  else if (o.mohawk) P(R(-28, -150, 56, 118, 22), o.mohawk);\n  else if (!o.bald) P(L([[-107, 14]"))
CUTE.append(("  P(E(-99, 10, 17, 24), skin, 6); P(E(99, 10, 17, 24), skin, 6);\n  if (o.square)", "  if (!(o.turn < -.3)) P(E(-99, 10, 17, 24), skin, 6); if (!(o.turn > .3)) P(E(99, 10, 17, 24), skin, 6);\n  if (o.square)"))
CUTE.append(("    const ex = sx * 38, ey = -6,", "    const ex = sx * 38 * (1 - .2 * Math.abs(o.turn || 0)) + (o.turn || 0) * 32, ey = -6,"))
CUTE.append(("  // nose\n", "  g.save(); g.translate((o.turn || 0) * 44, 0);\n  // nose\n"))
CUTE.append(("  if (o.glasses) { P(E(-38, -6, 40, 38)", "  g.restore();\n  if (o.glasses) { P(E(-38, -6, 40, 38)"))
CUTE.append(("P(E(0, 104, 78, 26), o.neck || '#245a4c', 6); line([[-24, 120], [-30, 200]], 5); line([[24, 120], [30, 200]], 5);", "if (!o.bare) { P(E(0, 104, 78, 26), o.neck || '#245a4c', 6); line([[-24, 120], [-30, 200]], 5); line([[24, 120], [30, 200]], 5); } else { line([[-70, 190], [0, 214, 70, 190]], 4); line([[0, 214], [0, 300]], 3); }"))
for a_, b_ in CUTE:
    assert a_ in kit, a_[:50]; kit = kit.replace(a_, b_)
hud = hud.replace('g.translate(W / 2, H * .63);', 'g.translate(W / 2, H * CAPY(t));').replace('if (g.measureText(tr).width > w - 240 && c)', 'if (g.measureText(tr.toUpperCase()).width > w - 240 && c)')
s = open(src_s).read(); hdr, rest = s.split('//@@CFG'); cfg, scenes = rest.split('//@@SCENES')
ev_tail = tail.replace(tail[tail.index("function events() {"):tail.index("  ev.push({ t: VO10().t")], "function events() {\n  const ev = epEvents();\n")
open(out + '/main.js', 'w').write(hdr + top + cfg + engine + kit + handf + flat + scenes + hud + ev_tail)
