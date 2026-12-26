#!/bin/sh
# Клипы из Gemini → gta.mp4. Нужны zapravka.mp4 и trevor.mp4 рядом (в git их нет)
set -e
cd "$(dirname "$0")"; PY=${LIB:-/home/user/lemomo-ai/lemo-opuscar}/.venv/bin/python; $PY montazh.py; $PY zvuk.py out/mix.wav
ffmpeg -v error -y -i out/v.mp4 -i out/mix.wav -map 0:v -map 1:a -af "volume=3.1dB,alimiter=limit=0.63:attack=5:release=80:level=disabled" -ar 48000 -c:v libx264 -preset fast -crf 21 -maxrate 9M -bufsize 18M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart gta.mp4; echo ГОТОВО
