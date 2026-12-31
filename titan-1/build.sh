#!/bin/sh
# проба «Титаник» → titan1.mp4 (картинка героя: img/geroi.jpg, части: prep.py)
set -e; H=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; cd "$H"; mkdir -p out; $LIB/.venv/bin/python zvuk.py
(cd "$LIB"; node core/render/video.mjs "$H" --size 1080x1920 --fps 30 --workers 4 --out "$H/out/v.mp4")
ffmpeg -v error -y -i out/v.mp4 -i out/mix.wav -map 0:v -map 1:a -af "loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart titan1.mp4; echo ГОТОВО
