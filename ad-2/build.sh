#!/bin/sh
# Реклама-пример «Пенка», 3D-версия (vertical 1080×1920, three.js): sh build.sh → ad-2.mp4
set -e
HERE=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; export LIB; PY=${PY:-$LIB/.venv/bin/python}; NAME=ad-2
mkdir -p "$HERE/out"; cd "$LIB"
node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/out/events.json"
"$PY" "$HERE/mix.py"
node core/render/video.mjs "$HERE" --size 1080x1920 --q "ssaa=${SSAA:-1.5}" --fps 30 --workers "${WORKERS:-4}" --out "$HERE/out/video.mp4"
ffmpeg -v error -y -i "$HERE/out/mix.wav" -af "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000" "$HERE/out/mix_lim.wav"
ffmpeg -v error -y -i "$HERE/out/video.mp4" -i "$HERE/out/mix_lim.wav" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$HERE/$NAME.mp4"
echo done
