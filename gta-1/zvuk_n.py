"""Звук начала: свои удары и гул. python zvuk_n.py"""
import json, os
json.dump(dict(dur=9.0, shots=[], vo=[], w={}, ticks=[]), open('out/tl.json', 'w'))
_s = open('../krut-1/mix.py').read(); _d = os.path.dirname(os.path.abspath(__file__)); __file__ = os.path.join(_d, '..', 'krut-1', 'mix.py'); exec(_s[:_s.index("S_ = TL['shots']")])
bed(drone, 0, 9., .12, .3, .1, f=39); bed(wind, 0, 9., .07, .3, .1); add(boom(1.8, 130, 28), .05, .9); add(whoosh(.4), 2.1, .4); add(boom(1.4, 110, 30), 2.3, .8); add(rustle(.4), 2.35, .5)
for t in (4.0, 5.3): add(boom(1.3, 150, 34), t, 1.); add(metal(.7, 900, 7), t, .22); add(whoosh(.25), t - .2, .35)
add(boom(1.9, 100, 26), 6.6, 1.1); add(sting(2.2, (208, 220, 294)), 6.65, .30); [add(heart(), 6.8 + i * (.46 - .02 * i), .55 + .05 * i) for i in range(5)]; add(sweep(90, 900, 1.2, 1) * np.linspace(0, 1, int(1.2 * SR)) ** 2, 7.75, .22); add(whoosh(1.1, 200, 5000, False), 7.85, .5)
M_ = np.tanh((X * .62 + D) * 1.1); sf.write('out/nach.wav', M_.T, SR)
