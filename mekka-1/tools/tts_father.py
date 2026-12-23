import sys, os; sys.argv = ['x']
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tts_voices.py')).read().split("LN = json")[0]
exec(src.replace('__file__', repr(os.path.abspath(__file__))))
x, sr = tts('Садись… Дед умирает.', 'Algieba'); sf.write(os.path.join(VO, 'raw', 'v18.wav'), x, sr); print('v18', len(x) / sr)
