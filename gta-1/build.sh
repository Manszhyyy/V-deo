#!/bin/sh
# Начало из картинок (nachalo.py) + клипы из Gemini (montazh.py) + звук → gta.mp4. Нужны рядом zapravka.mp4, trevor.mp4, foto.jpg, shag2/2-geroi.jpg, jason.wav (в git их нет)
set -e
cd "$(dirname "$0")"; PY=${LIB:-/home/user/lemomo-ai/lemo-opuscar}/.venv/bin/python; [ -n "$SKLEIKA" ] || { $PY nachalo.py & $PY montazh.py; wait; $PY zvuk.py out/mix.wav; }
printf "file nachalo_v.mp4\nfile v.mp4\n" > out/l.txt; ffmpeg -v error -y -f concat -safe 0 -i out/l.txt -i out/mix.wav -map 0:v -map 1:a -af "volume=${VOL:-2.5}dB,alimiter=limit=0.63:attack=5:release=80:level=disabled" -ar 48000 -c:v libx264 -preset fast -crf 21 -maxrate 9M -bufsize 18M -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -shortest -movflags +faststart gta.mp4; echo ГОТОВО
