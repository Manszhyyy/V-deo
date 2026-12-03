#!/bin/sh
# «Как я делаю мультсериалы с ИИ» — ~1 min vertical explainer: sh build.sh → razbor.mp4
set -e
HERE=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; PY=${PY:-$LIB/.venv/bin/python}; NAME=razbor
mkdir -p "$HERE/out"; cd "$LIB"
node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/out/events.json"
"$PY" "$HERE/mix.py"
node core/render/video.mjs "$HERE" --size 1080x1920 --q "ssaa=${SSAA:-1.5}" --fps 30 --workers "${WORKERS:-4}" --out "$HERE/out/video.mp4"
ffmpeg -v error -y -i "$HERE/out/mix.wav" -af "acompressor=threshold=-24dB:ratio=4:attack=3:release=60:makeup=2,volume=9.9dB,alimiter=limit=0.89:level=false,aresample=48000" "$HERE/out/mix_lim.wav"
ffmpeg -v error -y -i "$HERE/out/video.mp4" -i "$HERE/out/mix_lim.wav" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$HERE/$NAME.mp4"
echo done
