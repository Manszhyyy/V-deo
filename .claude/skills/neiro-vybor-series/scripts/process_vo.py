# process_vo.py SERIES NARR_DIR CHAR_DIR CHAR_K : the narrator takes from NARR_DIR (pitch k = 126 / median F0, clamped 0.95–1.2, pure resample),
# character takes from CHAR_DIR (adeclip, -4 dB, fixed k) → SERIES/vo/<id>.wav, originals in SERIES/vo/raw/
import sys, os, json, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from f0chk import f0
D, N, C, CK = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
L = json.load(open(f'{D}/vo/lines.json')); nids = [l['id'] for l in L if l.get('voice', 'n') == 'n']
med = float(np.median([f0(*sf.read(f'{N}/vo/{i}.wav')) for i in nids])); k = round(min(1.2, max(.95, 126 / med)), 3); print('narrator F0', round(med), 'k', k)
os.makedirs(f'{D}/vo/raw', exist_ok=True)
for l in L:
    i = l['id']; ch = l.get('voice', 'n') != 'n'; src = f'{C if ch else N}/vo/{i}.wav'
    af = ('adeclip,volume=-4dB,' if ch else '') + 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,' + f'aresample=48000,asetrate=48000*{CK if ch else k},aresample=24000'
    subprocess.run(['cp', src, f'{D}/vo/raw/{i}.wav']); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', af, f'{D}/vo/{i}.wav'], check=True)
print('done', len(L))
