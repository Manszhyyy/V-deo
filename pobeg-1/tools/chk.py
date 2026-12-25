import glob, soundfile as sf, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel('small', compute_type='int8', cpu_threads=4)
for f in sorted(glob.glob('golosa/?.wav')):
    x, sr = sf.read(f); s, _ = m.transcribe(f, language='ru', initial_prompt='Беги. К утру сам вернёшься.'); t = ' '.join(q.text.strip() for q in s); e = np.array([np.sqrt((x[i:i + 480] ** 2).mean()) for i in range(0, len(x) - 480, 480)]); on = e > .06 * e.max(); F = []
    for k in np.nonzero(on)[0][::3]:
        z = x[k * 480:k * 480 + 960] * np.hanning(960) if k * 480 + 960 < len(x) else None
        if z is None: continue
        a = np.correlate(z, z, 'full')[959:]; q = np.argmax(a[60:340]) + 60
        if a[q] > .5 * a[0]: F.append(24000 / q)
    print(f[7:8], round(len(x) / sr, 1), 'с, высота', round(float(np.median(F))), 'размах', round(float(np.std(12 * np.log2(np.array(F) / np.median(F)))), 1), 'паузы', round(float(1 - on.mean()), 2), '|', t)
