"""Звук «Побег из Алькатраса»: голос + своя тихая тревожная музыка и эффекты. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
import os; _d = os.path.dirname(os.path.abspath(__file__)); __file__ = os.path.join(_d, '..', 'voin-1', 'mix.py'); _v = open(__file__).read(); exec(_v[:_v.index('SPIN = dict(')])
def drone(d, f=43): t = T(d); return nrm(sum(np.sin(2 * np.pi * f * m * t * (1 + .002 * i) + i) / (1 + i) for i, m in enumerate((1, 1.006, 1.5, 2.01, 2.99))) * (.8 + .2 * np.sin(2 * np.pi * .23 * t)) + .4 * lp(ns(d), 130))
def heart(): return nrm(np.concatenate([sweep(75, 42, .16, 20) * ex(.16, 16), np.zeros(int(.09 * SR)), .75 * sweep(70, 40, .2, 20) * ex(.2, 15)]))
def creak(d=.7, f=210): t = T(d); return nrm(bp(np.sign(np.sin(2 * np.pi * np.cumsum(f * (1 + .35 * np.sin(np.pi * t / d) + .06 * np.sin(2 * np.pi * 17 * t))) / SR)), 250, 2200) * np.sin(np.pi * t / d) ** .7)
def crickets(d): t = T(d); return nrm(sum(np.sin(2 * np.pi * f * t) * (np.sin(2 * np.pi * p * t + i) > .3) * (np.sin(2 * np.pi * 21 * t) ** 2) for i, (f, p) in enumerate(((4300, .9), (4720, 1.13), (3900, .71)))))
def sea(d, k=1.): n = int(d * .5) + 3; e = np.interp(T(d), np.sort(np.concatenate([[0, d], r.uniform(0, d, n)])), r.uniform(.35, 1, n + 2)); return nrm(lp(ns(d), 480) * e + .35 * bp(ns(d), 700, 3200) * e ** 3 * k)
def braam(f=43, d=2.6): t = T(d); x = sum(np.tanh(2.2 * np.sin(2 * np.pi * f * k * t + .4 * np.sin(2 * np.pi * 5 * t))) / k for k in (1, 1.5, 2, 3)); return nrm(lp(x, 900) * np.minimum(1, t / .06) * np.exp(-t * 1.1) + .3 * lp(ns(d), 300) * np.exp(-t * 1.6))
def end(k): return [x['b'] for x in TL['vo'] if x['id'] == k][0]
def step(k=1.): return nrm(lp(ns(.16), 700 * k) * ex(.16, 34) + .6 * sweep(140 * k, 60, .16, 30) * ex(.16, 24) + .3 * bp(ns(.16), 1500, 4000) * ex(.16, 70))
def scrape(d=.16): return nrm(bp(ns(d), 1800, 6500) * np.sin(np.pi * T(d) / d) ** .6 * (.6 + .4 * np.sin(2 * np.pi * 70 * T(d))) + .25 * metal(d, 1900, 14))
def piano(f, d=3.2): t = T(d); return nrm(sum(np.sin(2 * np.pi * f * k * (1 + .0004 * k * k) * t) * np.exp(-t * (1.0 + .75 * k)) / k ** 1.25 for k in range(1, 8)) * np.minimum(1, t / .004) + .03 * lp(ns(d), 1200) * ex(d, 40))
def strings(fs, d): t = T(d); return nrm(lp(sum(((f * q * t) % 1 - .5) for f in fs for q in (.997, 1, 1.003)), 1100) * np.minimum(1, t / 1.0) * np.minimum(1, (d - t) / 1.0) * (.9 + .1 * np.sin(2 * np.pi * 5.2 * t)))
def horn(d=2.6, f=98): t = T(d); return nrm(lp(sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3, 4)) , 700) * np.minimum(1, t / .3) * np.minimum(1, (d - t) / .8))
# музыка: ре минор, аккорд на 2 такта, фортепиано редкими нотами, низкий пульс
CH = [(73.4, (294, 349, 440)), (58.3, (233, 294, 349)), (87.3, (262, 349, 440)), (65.4, (262, 330, 392))]; ST = .5; tm = 0.; i = 0; M0, M1 = 0., TL['dur']; TIHO = [(S['data']['a'] - .1, S['krovat']['a']), (S['veslo']['a'] + 1.7, S['delo']['a'])]
while tm < M1 - .3:
    ba, ch = CH[(i // 8) % 4]; low = any(a <= tm < b for a, b in TIHO)
    if i % 8 == 0 and not low: d_ = min(4.6, M1 + .4 - tm); add(strings((ba, ba * 1.5, ch[0] / 1, ch[1]), d_), tm, .16, b=D)
    if not low:
        if i % 8 in (0, 3, 5): add(piano((ch * 2)[(i % 8 + i // 8) % 3] * (2 if i % 8 == 5 else 1)), tm, .17, (-1) ** i * .3, b=D)
        if tm > A('lozhka') and tm < A('data') or A('chetvero') < tm < A('veslo') + 1.6: add(tone(ba, .30, 8, (1, .7, .4, .2)), tm, .30 if i % 4 == 0 else .19, b=D); add(bp(ns(.03), 5000, 10000) * ex(.03, 80), tm + ST / 2, .05, b=D)
    i += 1; tm += ST
bed(drone, 0, M1, .15, 1., 1.)
# остров, залив
add(braam(43, 3.0), 0, .75); add(boom(2.0, 120, 24), 0, .9); bed(sea, 0, B('zaliv'), .34, .3, .4); bed(wind, 0, B('zaliv'), .15, .3, .4); add(horn(), .9, .13, -.3); add(boom(1.4, 110, 30), w('v01', 7), .7); add(whoosh(.5, 300, 3000), A('zaliv') - .25, .35); add(sweep(300, 90, .8, 3) * .6, w('v02', 8), .14)
# ложка и стена
add(whoosh(.3, 600, 4000), A('lozhka'), .3); add(metal(1.4, 2600, 3.2), w('v03', 9), .34); add(metal(.9, 3900, 5), w('v03', 9) + .06, .16, .2)
k = 0; z = A('stena') + .1
while z < w('v04', 7) - .1: add(scrape(.15 + .04 * (k % 2)), z, .20, .2); add(crack(3, .25, 1400), z + .08, .10, .1); z += .242; k += 1
z = w('v04', 7) - .05; add(creak(.8, 120), z, .30); add(metal(1.6, 900, 3), z + .7, .30, -.3); add(boom(1.0, 100, 34), z + .75, .6); add(whoosh(1.4, 200, 1400), z + .6, .30); bed(rumble, z + .7, B('stena'), .14, .3, .2)
# обход
def steps(a, b, f, g0, g1, k=.8):
    n = int((b - a) * f); [add(step(k + .06 * (j % 2)), a + j / f, g0 + (g1 - g0) * j / max(1, n), (-1) ** j * .1) for j in range(n)]
add(sting(1.6, (196, 208, 294, 311)), w('v05', 2), .20); steps(A('korpus') + .1, B('korpus'), 6.4 / np.pi, .22, .5); add(metal(.5, 3300, 8), A('korpus') + .8, .07, .4); add(metal(.5, 3700, 8), A('korpus') + 1.8, .07, .4)
# голова, плащи
add(whoosh(.3, 500, 3000), A('golova'), .25); add(boom(1.6, 130, 28), w('v06', 4), .9); add(braam(49, 2.0), w('v06', 4), .35); [add(step(.7 + .3 * j), w('v06', q), .40) for j, q in enumerate((6, 7, 10))]
add(whoosh(.35, 300, 2400), A('plashi'), .3); q = w('v07', 4); [add(bp(ns(.13), 700, 5200) * np.hanning(int(.13 * SR)) * 1.5, q + j * .13, .12, (-1) ** j * .35) for j in range(14)]; add(boom(1.5, 120, 28), w('v07', 8), .8); add(whoosh(.5, 200, 1500, False), w('v07', 8) - .3, .3)
# дата: тишина, сверчки, сердце
add(boom(2.4, 110, 22), V['v08'], 1.0); bed(crickets, A('data'), B('krovat'), .035, .4, .4); bed(wind, A('data'), B('krovat'), .12, .4, .4); add(boom(1.8, 100, 24), w('v08', 5), .8); z = w('v08', 5) + .4
while z < end('v09'): add(heart(), z, .50); z += .92
steps(w('v09', 4) - .1, w('v09', 4) + 2.0, 6.2 / np.pi, .25, .55); add(sting(1.2, (196, 208)), w('v09', 8), .10)
# четверо, застрял
[add(step(.7), w('v10', 3) + j * .1, .30, -.45 + .3 * j) for j in range(4)]; z = w('v10', 7); [add(metal(.35, 700 + 90 * (j % 2), 10), z + j * .185, .30, .3) for j in range(7)]; add(creak(.5, 95), z + .1, .25, .3); add(braam(41, 1.8), w('v10', 9), .55); add(boom(1.6, 120, 24), w('v10', 9), .9)
# крыша, вода
bed(wind, A('krysha'), w('v11', 4), .28, .2, .4); [add(step(1.1), A('krysha') + .1 + j * .14, .16, (-1) ** j * .3) for j in range(13)]; add(splash(1.3, 420), w('v11', 4) + .15, .45); bed(sea, w('v11', 4), B('krysha'), .40, .3, .3); add(horn(3.0, 87), w('v11', 8), .12, .4); add(sweep(260, 40, 1.6, 2) * np.linspace(1, 0, int(1.6 * SR)), w('v11', 8), .25)
# утро
def sir(d): t = T(d); return nrm(np.sin(2 * np.pi * np.cumsum(430 + 190 * np.sin(2 * np.pi * .30 * t - 1.4)) / SR) * np.sin(np.pi * t / d) ** .5)
add(whoosh(.3, 500, 3000), A('utro'), .3); add(lp(sir(3.0), 1500), A('utro') + .2, .10, -.3); bed(sea, A('utro'), B('utro'), .26, .2, .2); bed(rumble, A('utro'), B('utro'), .16, .2, .2); add(boom(1.4, 120, 28), w('v12', 2), .8)
# весло, кошелёк, никого
add(boom(1.2, 130, 34), w('v13', 1), .8); add(nrm(crack(3, .3, 700)), w('v13', 1), .30); add(boom(1.2, 130, 34), w('v13', 3), .8); add(step(.6), w('v13', 3), .4); add(braam(41, 2.4), w('v13', 6), .55); add(boom(2.2, 100, 22), w('v13', 6), 1.0); bed(wind, w('v13', 4), B('veslo'), .22, .3, .2)
# дело
add(whoosh(.3, 500, 2600), A('delo'), .3); z = w('v14', 3); [add(tick(), z + j * 1.1 / 17, .22) for j in range(18)]; z = w('v14', 6); add(boom(1.4, 170, 34), z, 1.2); add(step(.5), z, .9)
# вопрос
bed(sea, A('final'), M1, .32, .4, .6); bed(wind, A('final'), M1, .13, .4, .6); add(splash(.9, 420), w('v15', 1), .22, -.3); add(metal(1.6, 1760, 2.2), w('v15', 3), .10, .3); add(piano(147, 4.), end('v15') + .1, .30); add(boom(2.0, 100, 24), end('v15') + .1, .7)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65))
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(1.1) * ex(1.1, 5.0); ir = bp(ir, 250, 4200); ir /= np.sqrt((ir ** 2).sum()); env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .16) * duck + D * (1 - .38 * env) + vo * .92; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
