"""main.js = инструменты и мальчик из zvezda-2 + Тифон и Кратос из mif-2/geroi.js + bogi.js + sceny.js"""
z = open('../zvezda-2/main.js').read(); m = open('../mif-2/sceny.js').read(); cut = lambda s, a, b: s[s.index(a):s.index(b, s.index(a))]
o = z[:z.index('// ---------------------------------------------------------------- Звездоед')].replace('«Звездоед против Громобоя»: свой 2D-мультик на canvas', 'Собрано sborka.py. «Ключ от Тартара», 2D-мультик по древним мифам')
o += cut(z, '// ---------------------------------------------------------------- ты:', '// ---------------------------------------------------------------- колесо') + open('../mif-2/geroi.js').read() + '\n' + open('bogi.js').read() + '\n'
o += cut(m, 'const lab = r', 'function banki') + cut(m, 'const setka2', '// ================================================================ сцены') + open('sceny.js').read()
open('main.js', 'w').write(o)
