"""main.js = инструменты из zvezda-2 + толпа из boets.js + sceny.js; список картинок берём из img3"""
import re, os, json
z = open('../zvezda-2/main.js').read(); b = open('boets.js').read(); o = z[:z.index('// ---------------------------------------------------------------- Звездоед')].replace('«Звездоед против Громобоя»: свой 2D-мультик на canvas', 'Собрано sborka.py. «Пресс-конференция 5»')
o += "const IMG = {}; await Promise.all(['z1', 'z2', 'z3'].flatMap(k => ['spina', 'rukav', 'kist'].map(p => k + '_' + p)).map(async n => { const i = new Image(); i.src = `img/${n}.png`; await i.decode(); IMG[n] = await createImageBitmap(i); }));\n"
o += b[b.index("for (const k of ['z1', 'z2', 'z3']) { const c"):b.index("const poyasS")] + b[b.index("const ruka = (k, side"):b.index("const golovaB")] + re.search(r"const cam = .*\n", b).group(0) + b[b.index("// толпа спиной"):]
o += "\nconst SPISOK = " + json.dumps(sorted(f[:-4] for f in os.listdir('img3') if f.startswith(('tlo_', 'gol_')) and f.endswith('.png'))) + ";\n" + open('sceny.js').read(); open('main.js', 'w').write(o)
