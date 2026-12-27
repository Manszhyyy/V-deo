#!/bin/sh
# «Математическая рулетка» → ruletka-1.mp4 (1080×1920, 30 к/с).
# Голос (один раз, ключ Gemini подставляет окружение): python3 tools/tts.py; python3 tools/cut.py (отрезки SPANS сверить по паузам)
set -e; cd "$(dirname "$0")"
python3 timeline.py
node tools/render/video.mjs . --size 1080x1920 --fps 30 --workers 4 --out out/v.mp4
ffmpeg -v error -y -i out/mix.wav -af highpass=f=28,loudnorm=I=-14:TP=-1.2:LRA=11 -ar 48000 out/mixn.wav
ffmpeg -v error -y -i out/v.mp4 -i out/mixn.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart ruletka-1.mp4; echo ГОТОВО
