"""Temporary narration via Pollinations (voice ru-RU-Grant) until a Gemini key is set: vo/raw/<id>.mp3 -> vo/<id>.wav (24 kHz, pitch k).
Usage: python tools/tts_pollinations.py [k] [ids...]"""
import json, os, subprocess, sys, time, urllib.request
K = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0; only = set(sys.argv[2:])
L = json.load(open('vo/lines.json')); os.makedirs('vo/raw', exist_ok=True)
for l in L:
    if only and l['id'] not in only: continue
    raw = f"vo/raw/{l['id']}.mp3"
    if not os.path.exists(raw):
        body = json.dumps({'model': 'microsoft/mai-voice-2.1', 'voice': 'ru-RU-Grant', 'input': l['text'].replace('«', '').replace('»', '')}).encode()
        for k in range(4):
            try:
                r = urllib.request.urlopen(urllib.request.Request('https://gen.pollinations.ai/v1/audio/speech', body, {'Content-Type': 'application/json'}), timeout=120)
                open(raw, 'wb').write(r.read()); break
            except Exception as e: print('retry', l['id'], e); time.sleep(5 * (k + 1))
    af = f"silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,aresample=48000,asetrate=48000*{K},aresample=24000"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ac', '1', f"vo/{l['id']}.wav"], check=True); print(l['id'], 'ok')
