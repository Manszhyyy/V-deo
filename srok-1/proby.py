"""Кастинг голосов: по несколько вариантов фразы, Whisper (слова) + Gemini на слух (оценка). python proby.py → vo2/*.wav, out/kasting.json"""
import os, sys, json, base64, subprocess, time, urllib.request; from concurrent.futures import ThreadPoolExecutor as T
Y = 'Act this line for a funny fast Russian cartoon. Young goofy guy, high energy, real emotion, natural spoken Russian, never reading aloud.'; U = 'Act this line for a funny fast Russian cartoon. Cheerful young woman in love, playful, lively, natural spoken Russian, never reading aloud.'; K = 'Act this line for a funny fast Russian cartoon. Sly gangster villain, raspy, mocking, enjoying himself, normal speed, natural spoken Russian, never reading aloud.'
L = dict(y1=(Y + ' Starts puzzled, then screams in panic.', 'Так... годен... ТРИ ДНЯ?!', ('Fenrir', 'Puck')), t1=(U + ' Curious teasing.', 'Милый, а что это у тебя там написано?', ('Zephyr', 'Aoede')), y2=(Y + ' Caught lying, blurts it out too quickly, nervous giggle.', 'А? Ничего! Пять лет! Как у тебя!', ('Fenrir', 'Puck')), t2=(U + ' Overjoyed, almost squealing.', 'Пять лет?! Значит, мы всегда будем вместе!', ('Zephyr', 'Aoede')), k1=(K, 'Пять лет, говоришь? Хе-хе... А я всё прочитал!', ('Algieba', 'Algenib')))
J = [(n, v, *L[n][:2]) for i in (0, 1) for n in L for v in (L[n][2][i],)]
def g(a):
    i, (n, v, st, tx) = a; f = f'vo2/{n}_{v}.wav'; time.sleep((i % 5) * 1.5 + (i // 5) * 32)
    for m in ('gemini-3.1-flash-tts-preview', 'gemini-3.8-flash-tts', 'gemini-2.5-pro-preview-tts', 'gemini-2.5-flash-preview-tts'):
        if os.path.exists(f): break
        subprocess.run([sys.executable, '../fizruk-1/tools/ru.py', m, v, f, '', f'[{st}] {tx}'], env={**os.environ, 'GEMINI_API_KEY': 'dummy'}, capture_output=True); os.path.exists(f) and open(f + '.txt', 'w').write(m)
    return f
def och(f):
    if not os.path.exists(f): return None
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-b:a', '64k', '-f', 'mp3', '-'], capture_output=True).stdout; q = 'Это реплика героя смешного русского мультика. Оцени строго от 1 до 10: igra (живая актёрская игра, не робот и не чтение с листа), chetko (чисто ли звучит русский, нет ли акцента). minus: главный недостаток коротко. Только JSON.'
    d = json.dumps({'contents': [{'parts': [{'inline_data': {'mime_type': 'audio/mp3', 'data': base64.b64encode(b).decode()}}, {'text': q}]}], 'generationConfig': {'responseMimeType': 'application/json'}}).encode()
    for M in ('gemini-3.8-flash', 'gemini-3.7-flash', 'gemini-3.6-flash'):
        try: return json.loads(json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent', d, {'Content-Type': 'application/json', 'x-goog-api-key': 'dummy'}), timeout=40))['candidates'][0]['content']['parts'][0]['text'])
        except Exception as e: r = str(e)
    return r
with T(10) as p: F = list(p.map(g, enumerate(J))); O = list(p.map(och, F))
from faster_whisper import WhisperModel; import soundfile as sf; m = WhisperModel('small', compute_type='int8')
for f, o in sorted(zip(F, O)):
    if not os.path.exists(f): print(f, 'не записался'); continue
    s, _ = m.transcribe(f, language='ru'); x, sr = sf.read(f); print(f[4:-4], open(f + '.txt').read()[7:16], round(len(x) / sr, 1), '|', ' '.join(q.text.strip() for q in s), '|', json.dumps(o, ensure_ascii=False)[:190])
