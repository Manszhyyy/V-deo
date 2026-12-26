#!/bin/sh
# «Город подписчиков» → gorod.mp4 (1080x1920, 30 к/с). Голос один раз: $PY tools/ru.py gemini-2.5-flash-preview-tts Sadachbia vo/raw.wav «инструкция по-русски» «строки из vo/lines.json через ...»; $PY cut_vo.py 1.06
set -e
HERE=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; PY=$LIB/.venv/bin/python; cd "$HERE"; $PY timeline.py; $PY mix.py out/mix.wav
ffmpeg -v error -y -i out/mix.wav -af highpass=f=28,lowpass=f=17500,volume=${VOL:--1.5}dB,alimiter=limit=0.63:attack=5:release=80:level=disabled -ar 48000 out/mixn.wav
[ -n "$NOVIDEO" ] || (cd "$LIB"; node core/render/video.mjs "$HERE" --size 1080x1920 --fps 30 --workers 4 --out "$HERE/out/v.mp4")
ffmpeg -v error -y -i out/v.mp4 -i out/mixn.wav -map 0:v -map 1:a -r 30 -c:v libx264 -preset fast -crf 22 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart gorod.mp4; echo ГОТОВО
