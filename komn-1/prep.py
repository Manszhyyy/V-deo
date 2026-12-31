"""Время кадров и рты → tl.json, lips.json"""
import json, soundfile as sf, numpy as np
D = json.load(open('vo/dur.json')); A = {'a1': 2.32, 'd1': 26.2, 'u1': 32.0}
sh = [('ruchka', 0, 3.9), ('nazad', 3.9, 4.9), ('d1', 4.9, 6.6), ('d5', 6.6, 8.2), ('d12', 8.2, 9.8), ('d20', 9.8, 11.4), ('d30', 11.4, 13.2), ('pizza', 13.2, 15.9), ('muz', 15.9, 18.9), ('uho', 18.9, 22.2), ('luk', 22.2, 25.4), ('dver', 25.4, 27.6), ('igra', 27.6, 31.2), ('niz', 31.2, 36.0)]
o = dict(dur=36.0, bit=[0], ticks=[], shots=[dict(n=a, a=b, b=c) for a, b, c in sh], vo=[dict(id=k, a=v, b=round(v + D[k], 3), s='x') for k, v in A.items()], w={k: [['х', 0]] for k in A}); L = {}
for k in A:
    x, sr = sf.read(f'vo/{k}.wav'); n = sr // 30; q = np.array([np.sqrt((x[i * n:i * n + int(n * 1.5)] ** 2).mean()) for i in range(len(x) // n)]); L[k] = [round(float(c), 2) for c in np.clip(q / q.max() * 1.1, 0, 1)]
o['lips'] = L; [json.dump(o, open(f, 'w'), ensure_ascii=False) for f in ('tl.json', 'out/tl.json')]; json.dump(L, open('out/lips.json', 'w'))
