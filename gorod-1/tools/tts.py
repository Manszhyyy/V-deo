"""python3 tools/tts.py ВЫХОД.wav «инструкция или пусто» «текст» ГОЛОС МОДЕЛЬ [МОДЕЛЬ2 …] — Gemini TTS, русский; ключ подставляет окружение."""
import base64, io, json, sys, time, urllib.request, numpy as np, soundfile as sf
O, S, T, V, *MS = sys.argv[1:]
for M in MS * 2:
    b = {'contents': [{'parts': [{'text': (S + '\n\n' if S else '') + T}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'languageCode': 'ru-RU', 'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': V}}}}}
    r = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent', json.dumps(b).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': 'dummy'})
    try: d = json.load(urllib.request.urlopen(r, timeout=90))
    except Exception as e: print(O, M, 'ошибка', getattr(e, 'code', e)); time.sleep(8); continue
    raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
    x, sr = sf.read(io.BytesIO(raw)) if raw[:4] == b'RIFF' else (np.frombuffer(raw, '<i2') / 32768, 24000)
    sf.write(O, x, sr); print(O, M, 'ok', round(len(x) / sr, 1)); break
