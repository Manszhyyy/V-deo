#!/bin/sh
# One command: «Қазағым, елім» edit (vertical 1080×1920) on the song from the author's reference (vo/song.m4a)
#   LIB=/path/to/lemo-opuscar sh build.sh  → qazagym.mp4, poster.jpg
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; export LIB
NAME=qazagym
mkdir -p "$HERE/out"
cd "$LIB"
for c in intro ggg shav fans mol1 mol2 mol3 mol4 flag2 gggslow; do mkdir -p "$HERE/out/f/$c"; ffmpeg -v error -y -i "$HERE/clip/$c.mp4" -q:v 2 "$HERE/out/f/$c/%03d.jpg"; done
node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/out/events.json"
node core/render/video.mjs "$HERE" --size 1080x1920 --q "ssaa=${SSAA:-1.5}" --fps 30 --workers "${WORKERS:-4}" --out "$HERE/out/video.mp4"
DUR=$(python3 -c "import json;print(json.load(open('$HERE/out/events.json'))['dur'])")
ffmpeg -v error -y -i "$HERE/vo/song.m4a" -t "$DUR" -af "afade=t=out:st=$(python3 -c "print($DUR-0.9)"):d=0.9,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000" -c:a pcm_s24le "$HERE/out/mix_lim.wav"
ffmpeg -v error -y -i "$HERE/out/video.mp4" -i "$HERE/out/mix_lim.wav" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 16M -bufsize 32M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$HERE/$NAME.mp4"
ffmpeg -v error -y -ss 2.3 -i "$HERE/$NAME.mp4" -frames:v 1 -q:v 3 "$HERE/poster.jpg"
echo done
