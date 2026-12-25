"""Озвучка с явным русским языком: python tools/ru.py МОДЕЛЬ ГОЛОС ВЫХОД.wav «инструкция» «текст»"""
import base64, io, json, sys, urllib.request, numpy as np, soundfile as sf
M, V, O, S, T = sys.argv[1:6]
b = {'contents': [{'parts': [{'text': (S + '\n\n' if S else '') + T}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'languageCode': 'ru-RU', 'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': V}}}}}
r = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent', json.dumps(b).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': 'dummy'})
try: d = json.load(urllib.request.urlopen(r, timeout=70))
except urllib.error.HTTPError as e: print(V, M, e.code, e.read()[:160].decode('utf8', 'ignore').replace('\n', ' ')); sys.exit(1)
raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data']); x, sr = sf.read(io.BytesIO(raw)) if raw[:4] == b'RIFF' else (np.frombuffer(raw, '<i2') / 32768, 24000); sf.write(O, x, sr); print(V, M, 'ok', round(len(x) / sr, 1))
