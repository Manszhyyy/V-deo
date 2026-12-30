"""main.js = всё из pusto-1 (инструменты, герои, лаборатория, тень) + новые сцены sceny.js + субтитры из pusto-1"""
import subprocess; subprocess.run(['python3', 'sborka.py'], cwd='../pusto-1', check=True)
p = open('../pusto-1/main.js').read(); a = p.index('const SHM = Object.fromEntries('); b = p.index("function subs(t, n)"); c = p.index("const LM = () =>"); k = p.index("const KEY = {")
o = p[:a].replace('«Пустая банка», страшная рулетка по мифам', '«Пустая банка 2»') + open('sceny.js').read()
o = o.replace('/*SUBS*/', p[p.index('CAPS = [];', k) + 10:b].replace("const col", "const col") + p[b:c])
import re   # субтитры: свои места и паузы вместо кадров первой серии
o = re.sub(r"if \(!c \|\| \(n === 'gas'.*?\)\) return;", "if (!c || (n === 'kol' && t > wd('p2', 3) - .06) || (n === 'lam' && t < wd('p9', 3) - .03)) return;", o, count=1); o = re.sub(r"\{ sin: t > wd.*?\}\[n\]", "{ fon: 1690, nol: 1680, mol: 640, pry: 480, vid: 1640, mal: 1590, cher: 1690 }[n]", o, count=1)
open('main.js', 'w').write(o)
