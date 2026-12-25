"""Звук «Дракула против Франкенштейна»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
import os, subprocess; _d = os.path.dirname(os.path.abspath(__file__)); __file__ = os.path.join(_d, '..', 'voin-1', 'mix.py'); _v = open(__file__).read(); exec(_v[:_v.index('SPIN = dict(')])
def knock(k=1.): return nrm(tone(260 * k, .16, 30, (1, .6, .4, .2)) + .7 * lp(ns(.16), 900) * ex(.16, 45))
def fingers(d): return nrm(sum(np.pad(squeak(.22), (int(q * SR), 0))[:int(d * SR)] if len(squeak(.22)) + int(q * SR) >= int(d * SR) else np.pad(squeak(.22), (int(q * SR), int(d * SR) - int(q * SR) - int(.22 * SR))) for q in (0, d * .3)))
def flap(n=5): return nrm(np.concatenate([np.concatenate([whoosh(.10, 300, 1500), np.zeros(int(.05 * SR))]) for _ in range(n)]))
def bones(): return nrm(crack(7, .45, 650) + .5 * crack(5, .45, 1500))
def bite(): return nrm(crack(5, .25, 900) + .8 * bp(ns(.25), 400, 2600) * ex(.25, 18))
def yuck(d=.6): t = T(d); return nrm(bp(np.sign(np.sin(2 * np.pi * np.cumsum(170 - 60 * t / d + 14 * np.sin(2 * np.pi * 13 * t)) / SR)), 250, 1400) * np.sin(np.pi * t / d) ** .5 * (.6 + .4 * np.sin(2 * np.pi * 26 * t)))
# рулетки: спин, трещины, взрыв колбы
for i, t in enumerate(TL['ticks']): add(tick(), t, .34, .15 * (-1) ** i)
for n, m, f in (('spinH', 'revH', 43), ('spinP', 'revP', 55)): add(whoosh(1.2, 200, 2500, False), A(n), .30); bed(drone, A(n), B(m), .14, .1, .2, f=f); add(crack(6, .4, 1700), A(m, .04), .25); b = A(m, .42); add(whoosh(.35), b - .34, .4); add(boom(1.9, 165, 32), b, 1.); add(glass(1.4), b, .58, .1)
b = A('revH', .42); add(sting(1.4), b, .28); add(growl(1.3, 46), b + .1, .42); add(flap(5), b + .2, .30); b = A('revP', .42); add(roar(1.2), b + .1, .40); add(thud(), b + .5, .8)
bed(drone, A('cardH'), B('cardH'), .13, .2, .3, f=41); add(whoosh(.35), A('cardH'), .3); [add(flap(4), A('cardH', .5 + i * 1.1), .13, (-1) ** i * .4) for i in range(4)]; add(boom(1., 90, 32), w('v03', 6), .4); add(heart(), w('v03', 6) + .45, .4)
add(whoosh(.35), A('cardP'), .3); [add(thud(), A('cardP', .25 + i * .9), .28) for i in range(3)]; add(rope(.3), w('v06', 0) + .1, .18); q = w('v06', 4); add(bloop(700, .12), q + .1, .24); add(whoosh(.2, 900, 5000), q + .3, .26)
v = A('vs'); add(whoosh(.35), v, .5); add(boom(1.7, 160, 34), v + .2, 1.); add(metal(1.3, 1500, 3.6), v + .22, .32); [add(tick(), v + .4 + i * .055, .18) for i in range(int((B('vs') - v - .55) / .055))]
# ночь
a0 = A('night'); bed(wind, a0, A('enter', .3), .09, .5, .2); bed(crickets, a0, A('knock'), .04, .5, .3); bed(drone, a0, A('enter', .3), .09, .8, .2, f=39); [add(nrm(sum(np.sin(2 * np.pi * f * T(1.8)) * np.exp(-T(1.8) * k) for f, k in ((196, 1.8), (392, 2.6), (523, 3.4)))), a0 + .05 + i * .62, .22) for i in range(3)]; add(rustle(.35), w('v08', 1) - .05, .30, .3); add(flap(5), w('v08', 3), .14, -.4)
for k_ in (.10, .30, .50): add(knock(), A('knock', k_), 1.0, .3)
add(sting(.9, (311, 330)), A('knock', .55), .18); q = w('v09', 6); add(boom(1.5, 80, 28), q, .7); add(sweep(700, 180, .9, 3) * np.sin(np.pi * T(.9) / .9), q, .14); [add(scrape(.4), q + .55 + i * .3, .22, .3) for i in range(2)]
q = A('glass', .15); add(boom(1.8, 100, 30), q, .85); add(sting(1.5, (466, 494, 698)), q, .28); add(growl(1.2, 44), q + .2, .30)
for x in np.arange(VO0 := V['drac'], VO0 + 3.0, .62): add(heart(), x, .42)
add(nrm(bp(ns(1.), 500, 2600) * np.sin(np.pi * T(1.)) ** 2), VO0 + 1.0, .12); add(squeak(.35), VO0 + .1, .12, .2); add(squeak(.3), VO0 + 1.6, .12, .2)
q = V['net']; add(whoosh(.25), q - .15, .3); add(boom(.6, 150, 55), q, .3); add(boom(.6, 160, 55), w('net', 1), .3); q = V['v11']; add(tone(1046, .5, 7), q, .16); add(tone(1318, .6, 6), q + .1, .16); q = V['v11'] + .9
while q < B('quiet') + .1: add(thud(), q, .65, .3); add(metal(.7, 520, 6), q, .30, .3); add(tone(880, .5, 8), q + .02, .12); q += .8
# дверь и обман
d0 = A('door'); [add(step(.7), d0 + .08 + i * .18, .5, -.6 + i * .08) for i in range(5)]; bed(lambda d: nrm(np.sin(2 * np.pi * 100 * T(d)) * (.6 + .4 * (np.sin(2 * np.pi * 7 * T(d)) > .7))), d0, B('door'), .015); add(whoosh(.3), V['mama'] - 1.0, .22, -.3); add(bloop(520, .16), V['mama'] - .95, .30, -.3); add(tone(1175, .6, 6), V['mama'] - .8, .10, -.3); [add(knock(1.15), V['mama'] - .40 + i * .14, .55, -.1) for i in range(2)]; add(tone(147, 1.2, 2.5), V['mama'] + 1.2, .24)
[add(tone(f, .5, 6, (1, .3, .1)), A('yell', .15) + i * .13, .13) for i, f in enumerate((784, 988, 1175, 1568))]; q = w('boy', 1); add(whoosh(.3), q - .25, .35); add(boom(.8, 160, 50), q, .4); add(sweep(500, 60, .8, 2) * .8, q + .75, .30)
e = A('enter'); add(creak(.28, 240), e + .02, .40); b = e + .30; add(boom(1.8, 150, 30), b, 1.1); add(metal(.6, 420, 7), b, .4); add(whoosh(.8, 200, 2400, False), b, .5); add(sting(1.4), b + .02, .32); add(growl(1.5, 45), b + .2, .45); [add(flap(5), b + .1 + i * .5, .20, (-1) ** i * .5) for i in range(3)]; bed(drone, b, A('wall', .5), .18, .05, .1, f=43)
for x in np.arange(A('three', .05), B('three'), .455): add(heart(), x, .52)
q = w('v15', 0); add(boom(1.6, 90, 28), q, .85); add(growl(1.1, 48), q + .2, .35)
# стена
q = [x['b'] for x in TL['vo'] if x['id'] == 'v16'][0] + .04; add(crack(8, .4, 500), q - .38, .45, .3); add(boom(2.2, 175, 28), q, 1.15); add(crack(14, .8, 380), q, .85, .2); add(rumble(1.4), q, .55); [add(thud(), q + .35 + r.uniform(0, .9), .30 * r.uniform(.5, 1), r.uniform(-.5, .5)) for _ in range(9)]; add(roar(1.4), q + .45, .55, .3)
q = w('v17', 0) + .1; add(whoosh(.35, 400, 3500), q - .34, .55, -.3); add(bite(), q, .85); add(metal(.4, 1900, 11), q, .28); add(growl(.8, 58), q + .1, .30); q = w('v17', 2) - .12; add(yuck(.7), q, .50); add(squelch(.5), q + .15, .35); [add(bloop(260 + 60 * i, .10), q + .3 + i * .11, .18) for i in range(5)]; q = w('v17', 3); add(boing(.6), q, .30); add(tone(392, .3, 9), q + .5, .16); add(tone(330, .4, 7), q + .68, .16)
h = A('hug'); q = w('v18', 3); add(rustle(.35), q, .32); add(bloop(320, .2), q + .05, .30); q = w('v18', 4); add(bones(), q, .95); add(boom(.9, 120, 44), q, .5); [add(squeak(.22), q + .3 + i * .32, .16) for i in range(3)]; [add(tick(), w('v18', 5) + .1 + i * .16, .22, (-1) ** i * .15) for i in range(int((B('hug') - w('v18', 5) - .15) / .16))]; bed(birds, B('hug') - 1.1, B('ray'), .06, .8, .3); add(pad((294, 440), B('hug') - q), q, .06)
q = w('v19', 1) + .05; add(pad((294, 370, 440, 587, 740), 3.0), q - .2, .22); add(tone(2093, 1.2, 3), q, .16); add(sand(1.7), q + .05, .48); add(hp(ns(1.4), 3000) * np.sin(np.pi * T(1.4) / 1.4) * .5, q + .1, .20); add(sweep(900, 140, 1.2, 1.5) * np.sin(np.pi * T(1.2) / 1.2), q + .1, .16); q = w('v19', 5) - .15; add(rustle(.6), q, .40); add(nrm(sum(tone(f, 1.2, 2.6) for f in (523, 659, 784, 1046))), q, .26); [add(tone(1568 + 200 * i, .3, 9), q + .15 + i * .09, .08, (-1) ** i * .3) for i in range(5)]
k = A('keys'); bed(birds, k, w('v20', 3), .05, .1, .2); add(tick(), k + .12, .7); add(metal(.25, 1600, 18), k + .14, .3); add(creak(.4, 210), k + .2, .24); q = w('v20', 3) - .05
while q < w('v20', 4) + .45: add(coinrain(.4, 9), q, .30, .1); q += .38
q = w('v20', 4) + .5; add(boom(1.8, 100, 28), q, .95); add(sting(1.6, (233, 247, 330)), q, .32); add(heart(), q + .5, .45); add(heart(), q + .95, .45); q = V['kto']; add(heart(), q - .1, .3); add(boom(1.4, 90, 27), B('keys') - .62, .7); add(flap(4), B('keys') - .6, .25, .4)
e = A('end'); add(whoosh(.4), e, .35); add(boom(1., 140, 44), e + .15, .6); add(boom(1., 120, 40), e + .28, .5); [add(tick(), e + 1.2 + i * .30, .20) for i in range(5)]; add(bloop(420, .12), e + .95, .3); add(growl(.9, 50), e + 1.6, .22)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.
    if v_['id'] == 'drac': y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'asetrate={int(SR * .82)},aresample={SR},atempo={1 / .82:.4f}', '-f', 'f32le', '-'], input=x.astype('f4').tobytes(), capture_output=True).stdout, 'f4'); y = y[:len(x)]; x = nrm(.45 * x[:len(y)] + .8 * nrm(y))
    if v_['id'] == 'mama': x = nrm(lp(x, 3400) + .25 * x); g = .85   # из-за двери
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
