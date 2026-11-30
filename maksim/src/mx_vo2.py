# mx_vo2.py : version 2 of the voice track — lines kept from version 1 reuse their processed audio; new lines come from scratchpad/mx/n7 (narrator) and c2_* (characters)
import json, subprocess, sys, glob, os, numpy as np, soundfile as sf
S = '/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad'; sys.path.insert(0, S); from f0chk import f0
D = '/home/user/V-deo/maksim'; FF = S + '/bin/ffmpeg'; M = S + '/mx'; V1 = M + '/vo_v1'
exec(open(D + '/script.py').read().split('if __name__')[0])
L = [{'id': f'l{i + 1:03d}', 'voice': v, 'shot': sh, 'text': tx} for i, (v, sh, tx) in enumerate(S)]; L[-1]['id'] = 'v10'
old = {l['text']: l['id'] for l in json.load(open(V1 + '/lines.json'))}
rec = {}
for d in [M + '/n7'] + glob.glob(M + '/c2_*'):
    for l in json.load(open(d + '/vo/lines.json')): rec[l['text']] = (d, f"{d}/vo/{l['id']}.wav")
ids7 = [f for t, (d, f) in rec.items() if d.endswith('/n7')]; med = float(np.median([f0(*sf.read(f)) for f in ids7])); k7 = round(min(1.2, max(.95, 126 / med)), 3); print('n7 median F0', round(med), 'k', k7)
KV = {'max': .86, 'aur': .9, 'kom': 1.0, 'tav': 1.0, 'hag': .92, 'gai': .86}
for f in glob.glob(D + '/vo/*.wav') + glob.glob(D + '/vo/raw/*.wav'): os.remove(f)
for l in L:
    i = l['id']
    if l['text'] in old: o = old[l['text']]; subprocess.run(['cp', f'{V1}/{o}.wav', f'{D}/vo/{i}.wav']); subprocess.run(['cp', f'{V1}/raw/{o}.wav', f'{D}/vo/raw/{i}.wav']); continue
    d, src = rec[l['text']]; live = l['voice'] != 'n'; k = KV[l['voice']] if live else k7
    af = ('adeclip,volume=-4dB,' if live else '') + 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,' + f'aresample=48000,asetrate=48000*{k},aresample=24000'
    subprocess.run([FF, '-v', 'error', '-y', '-i', src, '-af', af, f'{D}/vo/{i}.wav'], check=True); subprocess.run(['cp', src, f'{D}/vo/raw/{i}.wav'])
json.dump(L, open(D + '/vo/lines.json', 'w'), ensure_ascii=False, indent=1)
w1 = json.load(open(V1 + '/words.json')); w = {}
for l in L: 
    if l['text'] in old: w[l['id']] = w1[old[l['text']]]
json.dump(w, open(M + '/words_keep.json', 'w'), ensure_ascii=False)
print('lines', len(L), 'new', sum(l['text'] not in old for l in L))
