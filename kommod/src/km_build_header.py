# builds the header (EP, BEATS, CH, RED, CHT) for «Коммод» from vo/lines.json and vo/dur.json
import json, sys
D = '/home/user/V-deo/kommod'; L = json.load(open(f'{D}/vo/lines.json')); dur = json.load(open(f'{D}/vo/dur.json'))
ACTION = {'pro': .6, 'pro2': .6, 'title': 1.4, 'twin2': .5, 'dead': .9, 'tunnel': .8, 'grab': 1.0, 'head': .8, 'herc': .6, 'names': 1.0, 'consuls': 1.0, 'bears': .6, 'ostrich': .6, 'beasts': .8, 'gladfight': .8, 'win': .6, 'pay': .6, 'chant': .6, 'ohead': .7, 'bath': .9, 'end31': 1.2, 'statues': .6, 'auction': .8, 'legacy': .6, 'film': .4}
CHAP = [('За тридцать лет', 'I · СЫН ФИЛОСОФА'), ('Тем временем на севере', 'II · ВОЙНА'), ('Коммоду восемнадцать', 'III · ИМПЕРАТОР'), ('Не всем во дворце', 'IV · ЗАГОВОР'), ('Сам Коммод почти не правит', 'V · ФАВОРИТЫ'), ('И тогда император решает', 'VI · ГЕРКУЛЕС'), ('Но больше всего Коммод любит', 'VII · АРЕНА'), ('В конце года', 'VIII · ПЛАН'), ('Тридцать первое декабря', 'IX · ПОСЛЕДНЯЯ НОЧЬ'), ('Утром сенаторы', 'X · ПОСЛЕ')]
beats = []; cht = {}
for i, l in enumerate(L):
    shot = 'choice' if l['id'] == 'v10' else f"{l['shot']}_{i}"
    extra = ACTION.get(l['shot'], 0); md = round(dur.get(l['id'], 3) + .85 + extra, 2)
    beats.append([l['id'], shot] + ([md] if md else []))
    for pre, ttl in CHAP:
        if l['text'].startswith(pre): cht[i] = ttl
hdr = '''// «Коммод» — a 2D documentary film (16:9) on the real history of emperor Commodus (Cassius Dio, Herodian, Historia Augusta). The look and all narration lines are our own.
//@@CFG
const EP = { title: 'КОММОД', next: '' };
const BEATS = ''' + json.dumps(beats, ensure_ascii=False) + ''';
const CH = [['А', '', '#ff4a4a'], ['Б', '', '#4ad0ff']];
const RED = {};
const CHT = ''' + json.dumps(cht, ensure_ascii=False) + ''';
//@@SCENES
'''
open(sys.argv[1], 'w').write(hdr); print(len(beats), 'beats;', len(cht), 'chapters')
