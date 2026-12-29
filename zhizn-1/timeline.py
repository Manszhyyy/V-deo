"""Время кадров → out/tl.json. Музыка 120 уд/мин: склейки кратны 0.5 с"""
import json, sys
S = [('igr', 2.5), ('bard', 2.5), ('ekr', 2.5), ('lico', 2), ('udal', 2.5), ('kor', 2.5), ('okno', 3), ('mus', 3), ('pak', 1.5), ('pol', 2.5), ('sten', 2.5), ('uyut', 3), ('otj', 3), ('beg', 2), ('uch', 2), ('tel', 4), ('dver', 2), ('dp', 2.5), ('fin', 4)]
t = 0; o = []
for n, d in S: o.append(dict(n=n, a=t, b=t + d)); t += d
json.dump(dict(dur=t, shots=o), open('out/tl.json', 'w')); print(t, [(x['n'], x['a']) for x in o])
