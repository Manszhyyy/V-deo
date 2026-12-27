"""Время всех событий -> timeline.json (его читает main.js) и звук -> out/mix.wav (голос + звуки, без музыки)."""
import json, math, numpy as np, soundfile as sf
SR = 48000; D = json.load(open('vo/dur.json')); N = 7; A = 2 * math.pi / N
SEG = ['Умножение', 'Проценты', 'Степень', 'Корень', 'Дроби', 'Уравнение', 'БОСС']
R = [dict(seg=0, ex=[['7 × 8']], ans='56'), dict(seg=1, ex=[['25% от 80']], ans='20'),
     dict(seg=2, ex=[['3'], ['^', '4']], ans='81'), dict(seg=3, ex=[['√', '144']], ans='12')]
BOSS = dict(seg=6, ex=[['8 ÷ 2 × 4']])
def stop(k, th0, turns):  # угол, при котором центр сегмента k под стрелкой (сверху)
    t = -math.pi / 2 - (k + .5) * A
    while t < th0 + turns * 2 * math.pi: t += 2 * math.pi
    return t
voice, ev, spins = [], [], []; th = -math.pi / 2 - .5 * A; t = 0.3
voice.append(('v0', t)); t += D['v0'] + .25
rounds = []
for i, r in enumerate(R):
    S = t; th1 = stop(r['seg'], th, 3); spins.append(dict(s=S, d=1.7, a=th, b=th1)); th = th1
    land = S + 1.7; voice.append((f't{i+1}', land + .05)); card = land + .25; t0 = card + .45; t1 = t0 + 3
    voice.append((f'a{i+1}', t1 + .05)); ev += [('land', land), ('whoosh', card), *[('tick', t0 + j) for j in range(3)], ('ding', t1)]
    rounds.append(dict(n=i + 1, s=S, land=land, card=card, t0=t0, t1=t1, end=t1 + max(1.0, D[f'a{i+1}'] + .3), seg=r['seg'], ex=r['ex'], ans=r['ans'])); t = rounds[-1]['end']
S = t; th1 = stop(6, th, 5); spins.append(dict(s=S, d=2.4, a=th, b=th1)); land = S + 2.4
voice.append(('v5', land + .15)); card = land + .3 + D['v5']; voice.append(('v6', card + .3)); t0 = card + .3; t1 = t0 + 4
ev += [('glitch', S + 1.6), ('boom', land), ('whoosh', card), *[('tick', t0 + j) for j in range(4)], ('ding2', t1)]
voice.append(('v7', t1 + .2)); end = t1 + .2 + D['v7'] + .9
rounds.append(dict(n=5, s=S, land=land, card=card, t0=t0, t1=t1, end=end, seg=6, ex=BOSS['ex'], ans='?', boss=1))
# щелчки рулетки: каждый раз, когда граница сегмента проходит под стрелкой
def ang(sp, u): return sp['a'] + (sp['b'] - sp['a']) * (1 - (1 - u) ** 3)
for sp in spins:
    last = None
    for k in range(int(sp['d'] * 400)):
        u = k / (sp['d'] * 400); x = (-math.pi / 2 - ang(sp, u)) / A; c = math.floor(x)
        if last is not None and c != last: ev.append(('click', sp['s'] + u * sp['d']))
        last = c
subs = {'v0': 'Математическая рулетка! 3 секунды на каждый пример', 'v5': 'Стоп. Рулетка выбрала БОССА', 'v6': 'Это ловушка. Подумай хорошо', 'v7': 'Пиши ответ в комментариях!'}
TL = dict(dur=round(end, 3), seg=SEG, spins=spins, rounds=rounds, subs=[dict(s=s, e=s + D[v], t=subs[v]) for v, s in voice if v in subs])
json.dump(TL, open('timeline.json', 'w'), ensure_ascii=False); print('длина', round(end, 2), 'с, щелчков', sum(1 for e in ev if e[0] == 'click'))
# ---- звук ----
n = int((end + .5) * SR); mix = np.zeros(n); rng = np.random.default_rng(7); T = lambda d: np.arange(int(d * SR)) / SR
def add(x, at, g=1.0):
    i = int(at * SR); x = x[:max(0, n - i)]; mix[i:i + len(x)] += x * g
def env(d, a, r): t = T(d); return np.minimum(1, t / a) * np.exp(-t / r)
def hp(x): return np.diff(x, prepend=0)
SFX = {
 'click': hp(rng.standard_normal(int(.012 * SR))) * env(.012, .0005, .003) * .5 + np.sin(2 * np.pi * 1900 * T(.012)) * env(.012, .0005, .004) * .25,
 'tick': np.sin(2 * np.pi * 1250 * T(.09)) * env(.09, .001, .018) * .55,
 'ding': (np.sin(2 * np.pi * 1318.5 * T(1.1)) + .6 * np.sin(2 * np.pi * 1975.5 * T(1.1)) + .3 * np.sin(2 * np.pi * 2637 * T(1.1))) * env(1.1, .003, .28) * .22,
 'ding2': (np.sin(2 * np.pi * 659 * T(1.4)) + .5 * np.sin(2 * np.pi * 784 * T(1.4))) * env(1.4, .003, .45) * .25,
 'land': (np.sin(2 * np.pi * 880 * T(.35)) + .5 * np.sin(2 * np.pi * 1320 * T(.35))) * env(.35, .002, .08) * .3,
 'whoosh': np.convolve(rng.standard_normal(int(.35 * SR)), np.ones(30) / 30, 'same') * np.sin(np.pi * T(.35) / .35) ** 2 * .5,
 'boom': np.sin(2 * np.pi * (48 + 40 * np.exp(-T(1.2) / .08)) * T(1.2)) * env(1.2, .002, .35) * .9 + np.convolve(rng.standard_normal(int(1.2 * SR)), np.ones(60) / 60, 'same') * env(1.2, .001, .12) * .8,
 'glitch': np.sign(np.sin(2 * np.pi * 110 * T(.8) * (1 + 3 * T(.8)))) * (rng.random(int(.8 * SR)) > .4) * np.minimum(1, T(.8) / .8) * .06,
}
for name, at in ev: add(SFX[name], at)
for v, at in voice:
    x, sr = sf.read(f'vo/{v}.wav'); x = np.interp(np.arange(0, len(x), sr / SR), np.arange(len(x)), x); add(x, at, .9)
mix /= max(1, np.abs(mix).max() / .9); sf.write('out/mix.wav', mix, SR); print('звук ok')
