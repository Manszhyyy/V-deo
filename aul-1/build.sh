#!/bin/sh
# Богатый аул: монтаж из видео Gemini, родное качество 720x1280 24fps + родной звук.
# Запуск: sh build.sh <V0> <V1> <V2>
set -e
V0=$1; V1=$2; V2=$3
# файл  начало  длина
set -- \
 "$V0 0.4 5.4"   \
 "$V0 20.2 5.6"  \
 "$V0 11.0 4.4"  \
 "$V2 30.2 3.0"  \
 "$V2 36.2 3.6"  \
 "$V0 31.2 5.2"  \
 "$V1 31.1 3.0"  \
 "$V1 37.6 3.3"
F=""; IN=""; C=""; n=0
for s in "$@"; do set -- $s
  IN="$IN -ss $2 -t $3 -i $1"
  e=$(echo "$3 - 0.06" | bc)
  F="$F[$n:v]setpts=PTS-STARTPTS,format=yuv420p[v$n];[$n:a]asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st=$e:d=0.06[a$n];"
  C="$C[v$n][a$n]"; n=$((n+1)); done
ffmpeg -v error -y $IN -filter_complex "$F${C}concat=n=$n:v=1:a=1[v][a]" -map "[v]" -map "[a]" \
  -c:v libx264 -crf 14 -preset slow -r 24 -c:a aac -b:a 192k -movflags +faststart aul-1.mp4
