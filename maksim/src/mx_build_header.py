# builds the header (EP, BEATS, CH, RED, CHT) for «Генерал Максим» from vo/lines.json and vo/dur.json
import json, sys
D = '/home/user/V-deo/maksim'; L = json.load(open(f'{D}/vo/lines.json')); dur = json.load(open(f'{D}/vo/dur.json'))
ACTION = {'pro': .5, 'title': 1.2, 'charge': 1.0, 'wall': 1.0, 'duel': .7, 'giant': .9, 'victory': .8, 'cup': .7, 'dead': .8, 'escape': 1.0, 'five': 1.0, 'silent': .5, 'montage': .4,
          'shields': .9, 'crowd': .8, 'chant': .5, 'colfight': .9, 'final': .6, 'turn': 1.0, 'stop': .5, 'sea': .8, 'ride': .4, 'burnt': .6, 'faint': .8}
CHAP = [('Сто восьмидесятый год', 'I · ГЕРМАНИЯ'), ('В шатре на холме', 'II · ИМПЕРАТОР'), ('В тот же вечер в лагерь', 'III · СЫН'), ('Утром Максима вызывают', 'IV · ПРЕДАТЕЛЬСТВО'),
        ('Рассвет. Четыре', 'V · ПОБЕГ'), ('Через две недели', 'VI · ДОМ'), ('Его покупает Тавр', 'VII · ШКОЛА'), ('Первый бой. Маленькая', 'VIII · ПЕРВАЯ КРОВЬ'),
        ('Однажды Тавр приходит', 'IX · РИМ'), ('Коммод спускается', 'X · ВСТРЕЧА'), ('Ночью к решётке', 'XI · ЛОВУШКА'), ('Коммод в ярости', 'XII · ПОСЛЕДНИЙ БОЙ'), ('Максим поворачивается', 'ЭПИЛОГ')]
beats = []; cht = {}
for i, l in enumerate(L):
    shot = 'choice' if l['id'] == 'v10' else f"{l['shot']}_{i}"
    extra = ACTION.get(l['shot'], 0); md = round(dur.get(l['id'], 3) + .85 + extra, 2)
    beats.append([l['id'], shot] + ([md] if md else []))
    for pre, ttl in CHAP:
        if l['text'].startswith(pre): cht[i] = ttl
hdr = '''// «Генерал Максим» — an original 2D film (16:9). Marcus Aurelius and Commodus are real historical figures; the hero, the story and all lines are original.
//@@CFG
const EP = { title: 'ГЕНЕРАЛ МАКСИМ', next: '' };
const BEATS = ''' + json.dumps(beats, ensure_ascii=False) + ''';
const CH = [['А', '', '#ff4a4a'], ['Б', '', '#4ad0ff']];
const RED = {};
const CHT = ''' + json.dumps(cht, ensure_ascii=False) + ''';
//@@SCENES
'''
open(sys.argv[1], 'w').write(hdr); print(len(beats), 'beats;', len(cht), 'chapters')
