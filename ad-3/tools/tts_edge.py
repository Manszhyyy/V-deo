"""Microsoft neural voice (edge-tts) for each line → <VODIR>/<id>.wav. Run: python tools/tts_edge.py VODIR VOICE [rate]
certifi is pointed at the CA bundle in SSL_CERT_FILE when set (the cloud proxy's root), since edge-tts ignores the env var."""
import asyncio, json, os, subprocess, sys
import certifi
if os.environ.get('SSL_CERT_FILE'): certifi.where = lambda: os.environ['SSL_CERT_FILE']
import edge_tts
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VD = os.path.join(HERE, sys.argv[1]); VOICE = sys.argv[2]; RATE = sys.argv[3] if len(sys.argv) > 3 else '+0%'
FF = os.environ.get('FFMPEG', 'ffmpeg')
async def main():
    for l in json.load(open(os.path.join(VD, 'lines.json'), encoding='utf-8')):
        mp3 = os.path.join(VD, l['id'] + '.mp3'); await edge_tts.Communicate(l.get('say', l['text']).replace('«', '').replace('»', ''), VOICE, rate=RATE).save(mp3)
        subprocess.run([FF, '-v', 'error', '-y', '-i', mp3, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.1', '-ar', '24000', '-ac', '1', os.path.join(VD, l['id'] + '.wav')], check=True); os.remove(mp3); print(l['id'], 'ok')
asyncio.run(main())
