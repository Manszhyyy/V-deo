#!/bin/sh
# «Дракула против Франкенштейна» → kosmar.mp4 (1080x1920, 30 к/с). Голос один раз: TTS_MODEL=gemini-3.8-flash-tts VOICE=Algenib STYLE=«…» (инструкцию читает вслух, её отрезает cut_vo.py) OUT=all_l GEMINI_API_KEY=dummy $PY tools/tts.py all; $PY cut_vo.py
set -e
HERE=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; PY=$LIB/.venv/bin/python; cd "$HERE"; $PY timeline.py; $PY mix.py out/mix.wav
ffmpeg -v error -y -i out/mix.wav -af highpass=f=28,lowpass=f=17500,volume=${VOL:--0.3}dB,alimiter=limit=0.63:attack=5:release=80:level=disabled -ar 48000 out/mixn.wav
[ -n "$NOVIDEO" ] || (cd "$LIB"; node core/render/video.mjs "$HERE" --size 1080x1920 --fps 30 --workers 4 --out "$HERE/out/v.mp4")
ffmpeg -v error -y -i out/v.mp4 -i out/mixn.wav -map 0:v -map 1:a -r 30 -c:v libx264 -preset fast -crf 22 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart kosmar.mp4; echo ГОТОВО
