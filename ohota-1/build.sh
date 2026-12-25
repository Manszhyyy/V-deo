#!/bin/sh
# «Кто на тебя охотится?» → ohota-1.mp4 (1080x1920, 30 к/с). Сначала один раз: лепка (48 с) и время слов.
#   for n in jez lesh yaga kosh aida vod dau viy boy; do $PY nechist.py out/hero PYLIB $n; done    (PYLIB — папка с scikit-image)
#   голос: GEMINI_API_KEY=dummy $PY tools/tts.py; $PY words.py; $PY timeline.py
set -e
HERE=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; PY=$LIB/.venv/bin/python; cd "$HERE"; $PY timeline.py; $PY mix.py out/mix.wav
ffmpeg -v error -y -i out/mix.wav -af highpass=f=28,lowpass=f=17500,volume=-1.5dB,alimiter=limit=0.63:attack=5:release=80:level=disabled -ar 48000 out/mixn.wav
cd "$LIB"; node core/render/video.mjs "$HERE" --size 1080x1920 --fps 30 --workers "${WORKERS:-4}" --out "$HERE/out/video.mp4"
ffmpeg -v error -y -i "$HERE/out/video.mp4" -i "$HERE/out/mixn.wav" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 19 -maxrate 12M -bufsize 24M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$HERE/ohota-1.mp4"; echo ГОТОВО
