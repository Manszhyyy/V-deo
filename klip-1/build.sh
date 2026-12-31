#!/bin/sh
# Клип «Феникс» → klip.mp4 (без песни, тихая дорожка: песню автор ставит в приложении)
set -e; H=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}
(cd "$LIB"; node core/render/video.mjs "$H" --size 1080x1920 --fps 30 --workers 4 --out "$H/out/v.mp4")
cd "$H"; ffmpeg -v error -y -i out/v.mp4 -f lavfi -i anullsrc=r=48000:cl=stereo -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 19 -maxrate 9M -bufsize 18M -pix_fmt yuv420p -c:a aac -b:a 96k -shortest -movflags +faststart klip.mp4; echo ГОТОВО
# с песней автора (mp3 в git не лежит): PESNYA=путь.mp3 sh build.sh
[ -z "$PESNYA" ] || ffmpeg -v error -y -i klip.mp4 -i "$PESNYA" -map 0:v -map 1:a:0 -c:v copy -af "afade=t=out:st=28.7:d=0.5,alimiter=limit=0.89:level=disabled" -ar 48000 -c:a aac -b:a 256k -t 29.2 -movflags +faststart klip-pesnya.mp4
