import soundfile as sf, numpy as np, subprocess, glob
from faster_whisper import WhisperModel
from PIL import Image, ImageDraw, ImageFont
m = WhisperModel('small', compute_type='int8', cpu_threads=4); SR = 24000; F = next(f for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] + glob.glob('/usr/share/fonts/**/*Bold*.ttf', recursive=True) if glob.glob(f)); parts = []; lst = []; FR = ['5.4', '1.5', '26.9', '36.5', '45.6']
for i, (n, name) in enumerate((('s2', 'быстрый, уверенный'), ('s3', 'живой парень'), ('s1', 'низкий, страшный'), ('s4', 'молодой, лёгкий'), ('s5', 'девушка'))):
    x, _ = sf.read(f'golosa/{n}.wav'); s, _ = m.transcribe(f'golosa/{n}.wav', language='ru', word_timestamps=True); W = [q for z in s for q in z.words]; t = next(q.start for q in W if q.word.strip().lower().startswith('твой')); e = np.array([np.sqrt((x[k:k + 240] ** 2).mean()) for k in range(0, len(x) - 239, 240)]); q = e < .015 * e.max(); a = int(t * 100)
    if t > 1:   # начало после инструкции: ближайшая тишина перед словом
        while a > 0 and not q[max(0, a - 6):a].all(): a -= 1
    else: a = 0
    x = x[a * 240:]; e = e[a:]; q = q[a:]; out = []; k = last = 0
    while k < len(q):
        if q[k]:
            j = k
            while j < len(q) and q[j]: j += 1
            if (j - k) * .01 > .6: out.append(x[last:k * 240 + int(.28 * SR)]); last = j * 240 - int(.28 * SR)
            k = j
        else: k += 1
    out.append(x[last:]); x = np.concatenate(out + [np.zeros(int(.35 * SR))]); x = x / np.sqrt((x[np.abs(x) > .02] ** 2).mean()) * .22; x = np.tanh(x); parts.append(x); im = Image.open(f'out/fr/t_{FR[i]}.jpg').convert('RGB'); im = Image.blend(im, Image.new('RGB', im.size, (10, 8, 20)), .28); d = ImageDraw.Draw(im); d.rounded_rectangle((60, 1560, 1020, 1800), 50, fill='#17131f', outline='#ffd84a', width=10); d.text((190, 1680), str(i + 1), font=ImageFont.truetype(F, 190), fill='#ffd84a', anchor='mm'); d.text((640, 1680), name, font=ImageFont.truetype(F, 54), fill='#fff', anchor='mm'); im.save(f'out/g{i}.jpg'); lst.append(f"file 'g{i}.jpg'\nduration {len(x) / SR:.3f}"); print(i + 1, name, round(len(x) / SR, 1))
sf.write('out/g.wav', np.concatenate(parts), SR); open('out/g.txt', 'w').write('\n'.join(lst) + "\nfile 'g4.jpg'\n")
subprocess.run('cd out && ffmpeg -v error -y -f concat -safe 0 -i g.txt -i g.wav -r 25 -c:v libx264 -preset veryfast -crf 24 -pix_fmt yuv420p -af "alimiter=limit=0.7:attack=5:release=80:level=disabled" -c:a aac -b:a 160k -ar 48000 -shortest -movflags +faststart ../golosa2.mp4', shell=True, check=True)
