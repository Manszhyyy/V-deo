import json
T=json.load(open('out/tl.json')); S={s['n']:s for s in T['shots']}
print(*[round(S[n]['a']+f*(S[n]['b']-S[n]['a']),2) for n,fr in (('ostrov',(.3,)),('zaliv',(.3,.85)),('lozhka',(.85,)),('stena',(.3,.62,.92)),('korpus',(.35,.8)),('golova',(.3,.85)),('plashi',(.5,.93)),('data',(.8,)),('krovat',(.2,.65)),('chetvero',(.25,.9)),('krysha',(.35,.7)),('utro',(.6,)),('veslo',(.2,.45,.9)),('delo',(.9,)),('final',(.7,))) for f in fr])
