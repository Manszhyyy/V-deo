#!/bin/sh
# «Рулетка сломалась»: колбы, гибрид Сильбон-Рой → hybrid-1.mp4 (1080×1920, 30 к/с). Голоса один раз: tools/tts.py (см. историю), потом python3 cut_vo.py
set -e; cd "$(dirname "$0")"; cat head.js base.js scenes.js > main.js; python3 timeline.py
node tools/video.mjs . --size 1080x1920 --fps 30 --workers 4 --out out/v.mp4
ffmpeg -v error -y -i out/mix.wav -af highpass=f=28,loudnorm=I=-14:TP=-1.2:LRA=11 -ar 48000 out/mixn.wav
ffmpeg -v error -y -i out/v.mp4 -i out/mixn.wav -map 0:v -map 1:a -c:v libx264 -preset fast -crf 21 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart hybrid-1.mp4; echo ГОТОВО
