import soundfile as sf, numpy as np
from faster_whisper import WhisperModel
x,sr=sf.read('vo/all_l.wav'); e=np.array([1000*np.sqrt((x[i:i+240]**2).mean()) for i in range(0,len(x)-239,240)])
on=e>3; seg=[]; i=0
while i<len(on):
    if on[i]:
        j=i
        while j<len(on) and on[j:j+45].any(): j+=1
        seg.append((i/100,j/100)); i=j
    else: i+=1
m=WhisperModel('small',compute_type='int8'); 
s,_=m.transcribe('vo/all_l.wav',language='ru',word_timestamps=True)
W=[w for q in s for w in q.words]
for a,b in seg: print(round(a,2),round(b,2),'|',' '.join(w.word.strip() for w in W if a-.2<=(w.start+w.end)/2<b+.2))
