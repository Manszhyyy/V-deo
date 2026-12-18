"""One Gemini TTS request per line (voice Charon) → vo/<id>.wav (24 kHz mono) + vo/dur.json. Key comes from the proxy (GEMINI_API_KEY=dummy).
Run: python tools/tts_lines.py [model] [voice] [ids...]"""
import base64, io, json, os, sys, time, urllib.request, urllib.error
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VO = os.path.join(HERE, 'vo')
MODEL = sys.argv[1] if len(sys.argv) > 1 else 'gemini-3.8-flash-tts'; VOICE = sys.argv[2] if len(sys.argv) > 2 else 'Charon'; ONLY = set(sys.argv[3:])
STYLE = ''   # a style sentence here gets read aloud: keep the line plain
for l in json.load(open(os.path.join(VO, 'lines.json'), encoding='utf-8')):
    if ONLY and l['id'] not in ONLY: continue
    body = {'contents': [{'parts': [{'text': STYLE + l.get('say', l['text'])}]}], 'generationConfig': {'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': VOICE}}}}}
    d = None
    for k in range(12):
        try:
            req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent', data=json.dumps(body).encode(),
                                         headers={'Content-Type': 'application/json', 'x-goog-api-key': os.environ.get('GEMINI_API_KEY', 'dummy')})
            d = json.load(urllib.request.urlopen(req, timeout=180)); break
        except urllib.error.HTTPError as e: print(l['id'], e.code, 'retry', flush=True); time.sleep(15 + 10 * k)
    if d is None: sys.exit(l['id'] + ': no audio')
    raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
    x = np.frombuffer(raw, '<i2').astype(np.float32) / 32768 if raw[:4] != b'RIFF' else sf.read(io.BytesIO(raw), dtype='float32')[0]
    a = np.where(np.abs(x) > .02)[0]; x = x[max(0, a[0] - 600): a[-1] + 2400] if len(a) else x   # trim silence
    sf.write(os.path.join(VO, 'raw' if ONLY else '', l['id'] + '.wav'), x, 24000); print(l['id'], round(len(x) / 24000, 2)); time.sleep(2)
dur = {f[:-4]: round(sf.info(os.path.join(VO, f)).duration, 3) for f in os.listdir(VO) if f.startswith('v') and f.endswith('.wav')}
json.dump(dur, open(os.path.join(VO, 'dur.json'), 'w'), indent=1); print('total', round(sum(dur.values()), 1))
