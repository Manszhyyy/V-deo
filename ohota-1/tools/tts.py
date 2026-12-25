"""Весь рассказ одним запросом (Gemini TTS, Charon) → vo/all.wav. Ключ не хранится: GEMINI_API_KEY=dummy, подставляет прокси. python tools/tts.py [модель]"""
import base64, io, json, os, sys, urllib.request, numpy as np, soundfile as sf
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = sys.argv[1] if len(sys.argv) > 1 else 'gemini-3.8-flash-tts'
def say(text, voice, out):
    b = {'contents': [{'parts': [{'text': text}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice}}}}}
    r = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent', json.dumps(b).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': os.environ.get('GEMINI_API_KEY', 'dummy')})
    d = json.load(urllib.request.urlopen(r, timeout=100))['candidates'][0]['content']['parts'][0]['inlineData']; raw = base64.b64decode(d['data'])
    x, sr = sf.read(io.BytesIO(raw)) if raw[:4] == b'RIFF' else (np.frombuffer(raw, '<i2') / 32768, 24000)   # это WAV: служебные данные в конце — не звук (был громкий щелчок)
    sf.write(f'{D}/vo/{out}.wav', x, sr); print(out, round(len(x) / 24000, 1))
L = json.load(open(f'{D}/vo/lines.json')); os.makedirs(f'{D}/vo', exist_ok=True); w = sys.argv[2] if len(sys.argv) > 2 else 'all'
if w == 'all': say('Прочитай по-русски как рассказчик страшной истории ночью у костра: низким голосом, напряжённо, чётко, в хорошем темпе, на важных словах сильнее. Имена монстров — громко и с ударом. Между строками короткая пауза. Читай дословно только этот текст:\n\n' + '\n\n'.join(l['text'] for l in L), 'Charon', 'all')
else: say('Скажи по-русски тихо и ласково, но жутко, почти шёпотом, растягивая слова, как чудовище, которое притворяется старшим братом. Дословно:\n\nОткрой… это я…', 'Puck', 'bro')
