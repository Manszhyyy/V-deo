import sys, numpy as np, soundfile as sf
def f0(x, sr):
    w = int(.04 * sr); h = int(.01 * sr); out = []; e0 = np.sqrt((x ** 2).mean())
    for k in range(0, len(x) - w, h):
        y = x[k:k + w]; 
        if np.sqrt((y ** 2).mean()) < e0 * .7: continue
        y = y - y.mean(); c = np.correlate(y, y, 'full')[w - 1:]; c /= c[0] + 1e-9
        lo, hi = int(sr / 300), int(sr / 65); j = lo + np.argmax(c[lo:hi])
        if c[j] > .5: out.append(sr / j)
    return np.median(out) if out else 0
if __name__ == '__main__':
    from faster_whisper import WhisperModel
    m = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=4)
    for f in sys.argv[1:]:
        x, sr = sf.read(f); x = x.mean(1) if x.ndim > 1 else x
        segs, _ = m.transcribe(f, language='ru'); print(f.split('/')[-1], f'{len(x)/sr:.2f}s F0={f0(x, sr):.0f}', '|', ''.join(s.text for s in segs), flush=True)
