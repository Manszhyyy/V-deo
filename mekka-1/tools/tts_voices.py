"""Gemini TTS. Narrator lines (voice n) in one request → vo/all_n.wav; each character line in its own request → vo/raw/<id>.wav. Key from the environment only."""
import base64, io, json, os, sys, time, urllib.request
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VO = os.path.join(HERE, 'vo'); MODEL = 'gemini-3.8-flash-tts'
V = {'n': ('Charon', ''), 'a': ('Charon', 'Скажи тихо, слабым голосом старого больного деда, с любовью, медленно: '), 'f': ('Puck', 'Скажи насмешливо, со смехом, как подросток другу: '),
     't': ('Fenrir', 'Скажи громко и добродушно, как дальнобойщик из окна кабины: '), 'p': ('Algieba', 'Скажи тихо, хрипло и тяжело, с паузой после первого слова: ')}
def tts(text, voice):
    body = {'contents': [{'parts': [{'text': text}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice}}}}}
    for k in range(6):
        try:
            r = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': os.environ.get('GEMINI_API_KEY', 'dummy')})
            d = json.load(urllib.request.urlopen(r, timeout=180)); raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
            return sf.read(io.BytesIO(raw), dtype='float32') if raw[:4] == b'RIFF' else (np.frombuffer(raw, '<i2').astype(np.float32) / 32768, 24000)
        except Exception as e: print('retry', k, str(e)[:90], flush=True); time.sleep(25)
    sys.exit('tts failed')
LN = json.load(open(os.path.join(VO, 'lines.json'), encoding='utf-8'))
x, sr = tts('\n\n...\n\n'.join(l['text'] for l in LN if l['voice'] == 'n'), 'Charon'); sf.write(os.path.join(VO, 'all.wav'), x, sr); print('narrator', len(x) / sr, flush=True)
for l in LN:
    if l['voice'] == 'n': continue
    v, st = V[l['voice']]; x, sr = tts(st + l['text'].strip('«».') , v); sf.write(os.path.join(VO, 'raw', l['id'] + '.wav'), x, sr); print(l['id'], len(x) / sr, flush=True)
