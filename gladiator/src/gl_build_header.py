# builds the series header (EP, BEATS, CH, RED, CHT) for the gladiator film from vo/lines.json and vo/dur.json
import json
D = '/home/user/V-deo/gladiator'; L = json.load(open(f'{D}/vo/lines.json')); dur = json.load(open(f'{D}/vo/dur.json'))
ACTION = {'net': 1.2, 'win1': 1.4, 'beast': .8, 'friends': 1.0, 'mino': .9, 'under': 1.1, 'victory': 1.6, 'gate': .8, 'drop': .8, 'colpro': .6, 'title': 1.2, 'montage': .4, 'rudis': .6}
CHAP = [('Фракия. Маленькая', 'ГЛАВА I · ФРАКИЯ'), ('Неделя в клетке', 'ГЛАВА II · РЫНОК'), ('Школа гладиаторов. Высокие', 'ГЛАВА III · ШКОЛА'), ('Через полгода', 'ГЛАВА IV · ПЕРВЫЙ БОЙ'),
        ('Марцелл недоволен', 'ГЛАВА V · ЗВЕРЬ'), ('Однажды ночью в камеру', 'ГЛАВА VI · ПОБЕГ'), ('Слава о Фракийце', 'ГЛАВА VII · СЛАВА'), ('И вот однажды в школу', 'ГЛАВА VIII · ПИСЬМО'),
        ('Но ночью перед дорогой', 'ГЛАВА IX · ПРЕДАТЕЛЬСТВО'), ('Дорога в Рим', 'ГЛАВА X · КОЛИЗЕЙ'), ('Двое против одного', 'ГЛАВА XI · МИНОТАВР'), ('Император смотрит на Ариса', 'ГЛАВА XII · СВОБОДА'), ('Через месяц двое', 'ЭПИЛОГ')]
beats = []; cht = {}
for i, l in enumerate(L):
    shot = 'choice' if l['id'] == 'v10' else f"{l['shot']}_{i}"
    extra = ACTION.get(l['shot'], 0); md = round(dur.get(l['id'], 3) + .35 + extra, 2) if extra else None
    beats.append([l['id'], shot] + ([md] if md else []))
    for pre, ttl in CHAP:
        if l['text'].startswith(pre): cht[i] = ttl
hdr = '''// «Гладиатор из Фракии» — an original 2D film (16:9) about a fictional Thracian slave who becomes a legend of the arena. No real people, no film characters.
//@@CFG
const EP = { title: 'ГЛАДИАТОР ИЗ ФРАКИИ', next: '' };
const BEATS = ''' + json.dumps(beats, ensure_ascii=False) + ''';
const CH = [['А', '', '#ff4a4a'], ['Б', '', '#4ad0ff']];
const RED = {};
const CHT = ''' + json.dumps(cht, ensure_ascii=False) + ''';
//@@SCENES
'''
open('/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad/gl_header.js', 'w').write(hdr); print(len(beats), 'beats;', len(cht), 'chapters')
