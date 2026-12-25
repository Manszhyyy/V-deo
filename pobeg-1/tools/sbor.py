import soundfile as sf, numpy as np, subprocess, cv2
from faster_whisper import WhisperModel
from PIL import Image, ImageDraw, ImageFont
import glob
m = WhisperModel('small', compute_type='int8', cpu_threads=4); SR = 24000; F = next(f for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] + glob.glob('/usr/share/fonts/**/*Bold*.ttf', recursive=True) if glob.glob(f)); bg = Image.open('out/k.jpg').convert('RGB'); w4 = bg.width // 4; parts = []; lst = []
for i, (n, name) in enumerate((('a', 'низкий, спокойный'), ('b', 'хриплый'), ('j', 'молодой, живой'), ('i', 'обычный парень'), ('l', 'женский'))):
    x, _ = sf.read(f'golosa/{n}.wav'); s, _ = m.transcribe(f'golosa/{n}.wav', language='ru', word_timestamps=True); W = [q for z in s for q in z.words]; t = next(q.start for q in W if q.word.strip().lower().startswith('начальник')); x = x[:int((t - .12) * SR)]
    e = np.array([np.sqrt((x[k:k + 240] ** 2).mean()) for k in range(0, len(x) - 239, 240)]); q = e < .012 * e.max(); out = []; k = last = 0
    while k < len(q):
        if q[k]:
            j = k
            while j < len(q) and q[j]: j += 1
            if (j - k) * .01 > .45: out.append(x[last:k * 240 + int(.22 * SR)]); last = j * 240 - int(.22 * SR)
            k = j
        else: k += 1
    out.append(x[last:]); x = np.concatenate(out + [np.zeros(int(.5 * SR))]); x = x / np.sqrt((x[np.abs(x) > .02] ** 2).mean()) * .13; x = np.tanh(x * 1.1); parts.append(x)
    im = bg.crop((w4 * (i % 4), 0, w4 * (i % 4) + w4, bg.height)).resize((1080, 1920)); im = Image.blend(im, Image.new('RGB', im.size, (10, 8, 20)), .55); d = ImageDraw.Draw(im); d.text((540, 760), str(i + 1), font=ImageFont.truetype(F, 620), fill='#ffd84a', anchor='mm', stroke_width=16, stroke_fill='#17131f'); d.text((540, 1180), name, font=ImageFont.truetype(F, 74), fill='#fff', anchor='mm', stroke_width=8, stroke_fill='#17131f'); im.save(f'out/g{i}.jpg'); lst.append(f"file 'g{i}.jpg'\nduration {len(x) / SR:.3f}"); print(i + 1, name, round(len(x) / SR, 1))
sf.write('out/g.wav', np.concatenate(parts), SR); open('out/g.txt', 'w').write('\n'.join(lst) + "\nfile 'g4.jpg'\n")
subprocess.run('cd out && ffmpeg -v error -y -f concat -safe 0 -i g.txt -i g.wav -r 25 -c:v libx264 -preset veryfast -crf 24 -pix_fmt yuv420p -c:a aac -b:a 160k -ar 48000 -shortest -movflags +faststart golosa.mp4', shell=True, check=True)
