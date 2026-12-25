"""Озвучка. Просим только сам текст: длинную роль голос читает вслух. GEMINI_API_KEY=dummy, ключ подставляет прокси.
python tools/tts.py all → vo/all.wav (Charon); python tools/tts.py ИМЯ ГОЛОС «текст» → vo/ИМЯ.wav"""
import base64, json, os, sys, urllib.request, numpy as np, soundfile as sf
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = 'gemini-3.8-flash-tts'
def say(text, voice, out):
    b = {'contents': [{'parts': [{'text': text}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice}}}}}
    r = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent', json.dumps(b).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': os.environ.get('GEMINI_API_KEY', 'dummy')})
    d = json.load(urllib.request.urlopen(r, timeout=100)); x = np.frombuffer(base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data']), '<i2') / 32768; sf.write(f'{D}/vo/{out}.wav', x, 24000); print(out, round(len(x) / 24000, 1))
if sys.argv[1] == 'all': say('\n\n'.join(l.get('speak', l['text']) for l in json.load(open(f'{D}/vo/lines.json')) if l['id'] not in ('v01', 'v03')), 'Charon', 'all')
else: say(sys.argv[3], sys.argv[2], sys.argv[1])
