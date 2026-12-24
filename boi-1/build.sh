#!/bin/sh
# Апа против аты: 1080x1920, 30 к/с → apa-ata.mp4.  Люди: people.py, textures.py, crowd.py → out/ppl (модели MakeHuman: PyPI anny + npm makehuman-data, в репозиторий не кладём). Сверка с боем: ?cam=orig, --size 1280x720
set -e
HERE=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; export LIB; mkdir -p "$HERE/out"; cd "$LIB"
node core/render/video.mjs "$HERE" --size 1080x1920 --fps 30 --workers "${WORKERS:-4}" --q ssaa="${SSAA:-1}" --out "$HERE/out/video.mp4"
.venv/bin/python "$HERE/mix.py" "$HERE/out/mix.wav"
ffmpeg -v error -y -i "$HERE/out/mix.wav" -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 "$HERE/out/mixn.wav"
ffmpeg -v error -y -i "$HERE/out/video.mp4" -i "$HERE/out/mixn.wav" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$HERE/apa-ata.mp4"
