# gl_vo.py : process the narrator chunks and the character takes into gladiator/vo/<id>.wav (pitch per chunk / per voice, silences trimmed), then words + durations
import json, subprocess, sys, glob, os, numpy as np, soundfile as sf
sys.path.insert(0, '/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad'); from f0chk import f0
S = '/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad'; D = '/home/user/V-deo/gladiator'; FF = S + '/bin/ffmpeg'
L = json.load(open(D + '/vo/lines.json')); src = {}; kk = {}
for k in range(7):
    ids = [l['id'] for l in json.load(open(f'{S}/gl/n{k}/vo/lines.json'))]; fs = [np.nanmedian([f0(*sf.read(f'{S}/gl/n{k}/vo/{i}.wav')[::-1][::-1]) for i in ids[:6]])]
    med = float(np.median([f0(*sf.read(f'{S}/gl/n{k}/vo/{i}.wav')) for i in ids])); kv = round(min(1.2, max(.95, 126 / med)), 3)
    for i in ids: src[i] = f'{S}/gl/n{k}/vo/{i}.wav'; kk[i] = kv
    print('chunk', k, 'median F0', round(med), 'k', kv)
KV = {'kas': 1.0, 'mar': .86, 'bre': .8, 'ari': .9, 'emp': .85}
for l in L:
    if l['voice'] != 'n': src[l['id']] = f"{S}/gl/c_{l['voice']}/vo/{l['id']}.wav"; kk[l['id']] = KV[l['voice']]
for l in L:
    i = l['id']; live = l['voice'] != 'n'; af = ('adeclip,volume=-4dB,' if live else '') + 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,' + f'aresample=48000,asetrate=48000*{kk[i]},aresample=24000'
    subprocess.run([FF, '-v', 'error', '-y', '-i', src[i], '-af', af, f'{D}/vo/{i}.wav'], check=True); subprocess.run(['cp', src[i], f'{D}/vo/raw/{i}.wav'])
print('done', len(L))
