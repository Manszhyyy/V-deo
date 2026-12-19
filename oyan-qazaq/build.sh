#!/bin/sh
# One command: «Оян, қазақ!» edit (vertical 1080×1920)
#   LIB=/path/to/lemo-opuscar sh build.sh
#   → oyan-qazaq.mp4 (full, the girl clip then the edit), oyan-qazaq-stitch.mp4 (starts on the drop, for a TikTok stitch),
#     oyan-qazaq-bez-muzyki.mp4 (voices only, to put a trending sound under it), poster.jpg
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; export LIB
PY=${PY:-$LIB/.venv/bin/python}
NAME=oyan-qazaq
mkdir -p "$HERE/out"
cd "$LIB"
mkdir -p "$HERE/out/clip" && ffmpeg -v error -y -i "$HERE/clip/girl.mp4" -vf fps=30 -q:v 2 "$HERE/out/clip/%03d.jpg"
node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/out/events.json"
node core/render/video.mjs "$HERE" --size 1080x1920 --q "ssaa=${SSAA:-1.5}" --fps 30 --workers "${WORKERS:-4}" --out "$HERE/out/video.mp4"
DROP=$("$PY" -c "import json;print([e for e in json.load(open('$HERE/out/events.json'))['ev'] if e['type']=='beat'][0]['drop'])")
for V in full nomusic; do
  if [ $V = nomusic ]; then NOMUSIC=1 "$PY" "$HERE/mix.py"; OUT=$NAME-bez-muzyki; else "$PY" "$HERE/mix.py"; OUT=$NAME; fi
  ffmpeg -v error -y -i "$HERE/out/mix.wav" -af "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000" -c:a pcm_s24le "$HERE/out/mix_lim.wav"
  ffmpeg -v error -y -i "$HERE/out/video.mp4" -i "$HERE/out/mix_lim.wav" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 16M -bufsize 32M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$HERE/$OUT.mp4"
done
# the stitch cut: from the drop (TikTok puts the original clip in front of it)
ffmpeg -v error -y -ss "$DROP" -i "$HERE/$NAME.mp4" -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$HERE/$NAME-stitch.mp4"
ffmpeg -v error -y -ss 12.2 -i "$HERE/$NAME.mp4" -frames:v 1 -q:v 3 "$HERE/poster.jpg"
echo done
