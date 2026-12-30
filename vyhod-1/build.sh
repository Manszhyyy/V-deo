#!/bin/sh
# «В этом городе платят выходом» → vyhod.mp4 (без музыки). Голос один раз: bash golosa.sh; $PY cut.py
set -e; H=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; PY=$LIB/.venv/bin/python; cd "$H"; $PY timeline.py; python3 sborka.py; $PY mix.py out/mix.wav
ffmpeg -v error -y -i out/mix.wav -af highpass=f=28,lowpass=f=17500,volume=-4.5dB,alimiter=limit=0.63:attack=5:release=80:level=disabled -ar 48000 out/mixn.wav
(cd "$LIB"; node core/render/video.mjs "$H" --size 1080x1920 --fps 30 --workers 4 --out "$H/out/v.mp4")
ffmpeg -v error -y -i out/v.mp4 -i out/mixn.wav -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 20 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart vyhod.mp4; echo ГОТОВО
