"""Все строки vo/lines.json одним запросом Gemini TTS (Charon) -> vo/all.wav. Ключ подставляет прокси окружения."""
import base64, io, json, sys, urllib.request, numpy as np, soundfile as sf
M = sys.argv[1] if len(sys.argv) > 1 else 'gemini-3.8-flash-tts'
L = json.load(open('vo/lines.json'))
T = '\n\n... ... ...\n\n'.join(x['text'] for x in L)
b = {'contents': [{'parts': [{'text': T}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'languageCode': 'ru-RU', 'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': 'Charon'}}}}}
r = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent', json.dumps(b).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': 'dummy'})
try: d = json.load(urllib.request.urlopen(r, timeout=120))
except urllib.error.HTTPError as e: print(e.code, e.read()[:300].decode('utf8', 'ignore')); sys.exit(1)
raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
x, sr = sf.read(io.BytesIO(raw)) if raw[:4] == b'RIFF' else (np.frombuffer(raw, '<i2') / 32768, 24000)
sf.write('vo/all.wav', x, sr); print('ok', round(len(x) / sr, 1), 's')
