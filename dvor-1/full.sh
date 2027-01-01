#!/bin/sh
# sh full.sh → dvor1-full.mp4 (70 с)
set -e; cd "$(dirname "$0")"; PY=${PY:-/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python}; $PY zvukf.py & FULL=1 D=70 OUT=out/vf.mp4 node render.cjs video; wait
ffmpeg -v error -y -i out/vf.mp4 -i out/mixf.wav -map 0:v -map 1:a -af "loudnorm=I=-14:TP=-1.5:LRA=9" -ar 48000 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart dvor1-full.mp4; echo ГОТОВО
