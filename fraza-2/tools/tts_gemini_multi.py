"""A two-voice dialogue in ONE Gemini TTS request (multi-speaker) → vo/all.wav. Then cut it into lines with align_split.py.
Lines: vo/lines.json, "voice": "h" (the guy) or "b" (Claude Code, the talking terminal). Key from GEMINI_API_KEY.
Run: python tools/tts_gemini_multi.py [model] [hero_voice] [bot_voice]"""
import base64, io, json, os, sys, urllib.request, urllib.error
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VO = os.path.join(HERE, 'vo')
MODEL = sys.argv[1] if len(sys.argv) > 1 else 'gemini-2.5-flash-preview-tts'
HV = sys.argv[2] if len(sys.argv) > 2 else 'Puck'; BV = sys.argv[3] if len(sys.argv) > 3 else 'Kore'
NAME = {'h': 'Парень', 'b': 'Клод'}
L = json.load(open(os.path.join(VO, 'lines.json'), encoding='utf-8'))
text = '\n'.join(f"{NAME[l.get('voice', 'b')]}: {l.get('say', l['text'])}" for l in L)
parts = [{'text': text}] if '2.5' in MODEL else [{'text': l.get('say', l['text']), 'speechMetadata': {'speaker': NAME[l.get('voice', 'b')]}} for l in L]   # newer models: one part per line
body = {'contents': [{'parts': parts}],'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'multiSpeakerVoiceConfig': {'speakerVoiceConfigs': [
    {'speaker': NAME['h'], 'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': HV}}},
    {'speaker': NAME['b'], 'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': BV}}}]}}}}
req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent', data=json.dumps(body).encode(),
                             headers={'Content-Type': 'application/json', 'x-goog-api-key': os.environ['GEMINI_API_KEY']})
try: d = json.load(urllib.request.urlopen(req, timeout=240))
except urllib.error.HTTPError as e: sys.exit(e.read().decode()[:600])
raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
if raw[:4] == b'RIFF': x, sr = sf.read(io.BytesIO(raw), dtype='float32')
else: x, sr = np.frombuffer(raw, '<i2').astype(np.float32) / 32768, 24000
if x.ndim > 1: x = x.mean(1)
sf.write(os.path.join(VO, 'all.wav'), x, sr); print('all.wav', round(len(x) / sr, 2), 's')
