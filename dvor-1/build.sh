#!/bin/sh
# sh build.sh → dvor1.mp4 (18 с). Рисунок: ../dva-d/stil.js, ../dva-d/dvor.js, sceny.js
set -e; cd "$(dirname "$0")"; PY=${PY:-/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python}; $PY zvuk.py & node render.cjs video; wait
ffmpeg -v error -y -i out/v.mp4 -i out/mix.wav -map 0:v -map 1:a -af "loudnorm=I=-14:TP=-1.5:LRA=9" -ar 48000 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart dvor1.mp4; echo ГОТОВО
# полная версия: python golos.py; python slova.py vo/full.wav; python sub.py; sh full.sh
