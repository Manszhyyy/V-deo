"""main.js = инструменты и мальчик (zvezda-2) + змеи для Медузы (mif-2) + герои и лаборатория (mif-3) + sceny.js"""
z = open('../zvezda-2/main.js').read(); g = open('../mif-2/geroi.js').read(); d = open('../mif-3/dekor.js').read(); b = open('../mif-3/bogi.js').read(); cut = lambda s, a, b: s[s.index(a):s.index(b, s.index(a))]
o = z[:z.index('// ---------------------------------------------------------------- Звездоед')].replace('«Звездоед против Громобоя»: свой 2D-мультик на canvas', 'Собрано sborka.py. «Пустая банка», страшная рулетка по мифам')
o += cut(z, '// ---------------------------------------------------------------- ты:', '// ---------------------------------------------------------------- колесо') + cut(g, 'const ZMC', 'function tifon(') + cut(b, 'const telo', 'function banki') + cut(d, 'const truba', '// карточка Тифона') + open('legendy.js').read() + '\n' + open('sceny.js').read()
open('main.js', 'w').write(o)
