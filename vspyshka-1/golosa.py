"""Сравнение голосов: что слышно (Whisper), высота, длина и оценка Gemini на слух. python golosa.py файлы…"""
import sys, json, base64, subprocess, urllib.request, numpy as np, soundfile as sf
from concurrent.futures import ThreadPoolExecutor as T; from faster_whisper import WhisperModel
m = WhisperModel('small', compute_type='int8')
def ocen(f):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-b:a', '64k', '-f', 'mp3', '-'], capture_output=True).stdout; q = 'Это закадровый голос героя-криминалиста для мрачного детективного сериала в TikTok, от первого лица, русский язык. Оцени честно от 1 до 10: zhivost (живой человек, не робот и не диктор), mrachnost (напряжение), chetkost (разборчивость, ударения, акцент), cepljaet (удержит ли зрителя). Плюс minus: главный недостаток одной фразой. Только JSON.'
    d = json.dumps({'contents': [{'parts': [{'inline_data': {'mime_type': 'audio/mp3', 'data': base64.b64encode(b).decode()}}, {'text': q}]}], 'generationConfig': {'responseMimeType': 'application/json'}}).encode()
    for M in ('gemini-3.8-flash', 'gemini-3.7-flash', 'gemini-3.6-flash'):
        try: return M + ' ' + json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent', d, {'Content-Type': 'application/json', 'x-goog-api-key': 'dummy'}), timeout=60))['candidates'][0]['content']['parts'][0]['text'].replace('\n', ' ')
        except Exception as e: r = str(e)
    return 'нет оценки: ' + r
F = sys.argv[1:]
with T(6) as p: O = list(p.map(ocen, F))
for f, o in zip(F, O): x, sr = sf.read(f); s, _ = m.transcribe(f, language='ru'); print(f, round(len(x) / sr, 1), 'с |', ' '.join(q.text.strip() for q in s), '\n   ', o)
