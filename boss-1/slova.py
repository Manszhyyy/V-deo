from faster_whisper import WhisperModel
import json
m=WhisperModel('medium',device='cpu',compute_type='int8',cpu_threads=2); s,_=m.transcribe('out/golos.wav',language='ru',beam_size=1,word_timestamps=True); w=[[x.word.strip(),round(x.start,2),round(x.end,2)] for q in s for x in q.words]; json.dump(w,open('out/w.json','w'),ensure_ascii=False); print(' '.join(f'{a}[{b}]' for a,b,c in w))
