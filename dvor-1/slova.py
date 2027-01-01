import sys,json
from faster_whisper import WhisperModel
m=WhisperModel('medium',device='cpu',compute_type='int8',cpu_threads=4)
for f in sys.argv[1:]:
    s,_=m.transcribe(f,language='ru',beam_size=1,word_timestamps=True); w=[[x.word.strip(),round(x.start,2),round(x.end,2)] for q in s for x in q.words]; json.dump(w,open(f.replace('vo/','out/').replace('.wav','.json'),'w'),ensure_ascii=False); print(f,' '.join(f'{a}[{b}-{c}]' for a,b,c in w))
