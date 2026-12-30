"""main.js = инструменты и мальчик из zvezda-2 + lyudi.js + sceny.js"""
import re
z = open('../zvezda-2/main.js').read(); m = open('../pusto-1/sceny.js').read(); cut = lambda s, a, b: s[s.index(a):s.index(b, s.index(a))]
o = z[:z.index('// ---------------------------------------------------------------- Звездоед')].replace('«Звездоед против Громобоя»: свой 2D-мультик на canvas', 'Собрано sborka.py. «В этом городе платят отжиманиями»')
ty = cut(z, '// ---------------------------------------------------------------- ты:', '// ---------------------------------------------------------------- колесо')
g = cut(ty, "  sh('#e8b48c', () => el(-142, -28", ' }); }\n')   # голова мальчика отдельно, для отжиманий
o += ty + "function golKid(x, y, s, r, { t = 0, emo = 'ok', look = [0, 0] } = {}) { at(x, y, s, r, () => {\n" + g + ' }); }\n' + open('lyudi.js').read() + '\n' + open('sceny.js').read().replace('/*SUBS*/', cut(m, 'function subs(t, n)', 'const LM = () =>'))
o = re.sub(r"if \(!c \|\| \(n === 'gas'.*?\)\) return;", "if (!c) return;", o, count=1); o = re.sub(r"\{ sin: t > wd.*?\}\[n\]", "MESTO[n]", o, count=1)
open('main.js', 'w').write(o)
