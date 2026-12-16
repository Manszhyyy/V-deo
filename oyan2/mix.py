#!/usr/bin/env python3
"""The sound is the author's reference sound (from 4.62 s of his example), used as is; the edit is cut to its beats."""
import os, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
shutil.copy(os.path.join(HERE, 'snd', 'sound.wav'), os.path.join(HERE, 'out', 'mix.wav')); print('mix.wav = snd/sound.wav')
