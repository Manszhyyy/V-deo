import sys; from faster_whisper import WhisperModel
import soundfile as sf, numpy as np
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=3)
for n in sys.argv[1:]:
    y,sr=sf.read(f'vo/raw_{n}.wav'); w=int(sr*.02); e=np.sqrt(np.convolve(y**2,np.ones(w)/w,'same'))[::w]; q=e<max(e.max()*.03,.004); P=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if (j-i)*.02>=.28: P.append((round(i*.02,2),round(j*.02,2)))
            i=j
        else: i+=1
    print('==',n,round(len(y)/sr,1),'паузы',P)
    for s in m.transcribe(f'vo/raw_{n}.wav',language='ru',beam_size=3,word_timestamps=True)[0]: print(' '.join(f'{w.word.strip()}[{w.start:.2f}]' for w in s.words))
