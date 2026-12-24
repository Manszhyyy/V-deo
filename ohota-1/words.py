"""Время слов для субтитров: python words.py → vo/words.json"""
import json, re, sys; from faster_whisper import WhisperModel
m = WhisperModel('small', compute_type='int8'); L = json.load(open('vo/lines.json')); O = {}
for l in L:
    s, _ = m.transcribe(f"vo/{l['id']}.wav", language='ru', word_timestamps=True, initial_prompt='Жезтырнак, Леший, палатка.'); w = [float(q.start) for x in s for q in x.words if re.search(r'\w', q.word)]; t = l['text'].split(); D = json.load(open('vo/dur.json'))[l['id']]
    if len(w) != len(t): c = [0]; [c.append(c[-1] + len(q) + 1.5) for q in t]; w = [q / c[-1] * D * .95 for q in c[:-1]]; print(l['id'], '~ по длине')
    O[l['id']] = [[a, round(b, 2)] for a, b in zip(t, w)]
json.dump(O, open('vo/words.json', 'w'), ensure_ascii=False)
