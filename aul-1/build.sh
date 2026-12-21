#!/bin/sh
# Богатый аул: монтаж из видео Gemini, родное качество 720x1280 24fps + родной звук.
# Склейки точно по кадрам (24 к/с), звук режется там же, без провалов.
# Запуск: sh build.sh <V0> <V1> <V2>
set -e
V0=$1; V1=$2; V2=$3
# файл  первый_кадр  число_кадров
set -- \
 "$V0 10 130"   \
 "$V0 485 134"  \
 "$V0 264 106"  \
 "$V2 725 72"   \
 "$V2 869 86"   \
 "$V0 749 125"  \
 "$V1 745 238"
F=""; IN=""; C=""; n=0
for s in "$@"; do set -- $s
  IN="$IN -i $1"
  a=$(awk "BEGIN{printf \"%.6f\", $2/24}"); b=$(awk "BEGIN{printf \"%.6f\", ($2+$3)/24}"); e=$(awk "BEGIN{printf \"%.6f\", $3/24-0.006}")
  F="$F[$n:v]trim=start_frame=$2:end_frame=$(($2+$3)),setpts=PTS-STARTPTS,format=yuv420p[v$n];[$n:a]atrim=$a:$b,asetpts=PTS-STARTPTS,afade=t=in:d=0.004,afade=t=out:st=$e:d=0.006[a$n];"
  C="$C[v$n][a$n]"; n=$((n+1)); done
ffmpeg -v error -y $IN -filter_complex "$F${C}concat=n=$n:v=1:a=1[v][a]" -map "[v]" -map "[a]" \
  -c:v libx264 -crf 14 -preset slow -r 24 -g 24 -c:a aac -b:a 192k -movflags +faststart aul-1.mp4
