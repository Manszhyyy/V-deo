#!/bin/sh
# 1) python odezhda.py; 2) python film.py (Blender bpy, RX=576 RY=1024 SM=8, около часа) → out/fr; 3) sh build.sh → boss1.mp4
set -e; cd "$(dirname "$0")"; PY=${PY:-/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python}; $PY zvuk.py & for k in 0 1 2 3; do $PY montaj.py $k 4 & done; wait
for k in 0 1 2 3; do echo "file c$k.mp4"; done > out/c.txt
ffmpeg -v error -y -f concat -safe 0 -i out/c.txt -i out/mix.wav -map 0:v -map 1:a -af "loudnorm=I=-14:TP=-1.5:LRA=9" -ar 48000 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart boss1.mp4; echo ГОТОВО
