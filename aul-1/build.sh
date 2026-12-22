#!/bin/sh
# Богатый аул: монтаж из видео Gemini, родное качество 720x1280 24fps + родной звук.
# Склейки точно по кадрам (24 к/с), звук режется там же, без провалов.
# Запуск: sh build.sh <V0> <V1> <V2> <пример_с_музыкой>
set -e
V0=$1; V1=$2; V2=$3; MUS=$4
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
  -c:v libx264 -crf 14 -preset slow -r 24 -g 24 -c:a aac -b:a 192k -movflags +faststart base.mp4
# Музыка из примера (24.4 с) — склейка в одном такте: 0..22.5 + 1.937.. (период 8 тактов = 20.563 с), под ней родной звук.
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 base.mp4)
ffmpeg -v error -y -i base.mp4 -i "$MUS" -filter_complex \
 "[1:a]atrim=0:22.53,asetpts=PTS-STARTPTS[m1];[1:a]atrim=1.907:24.4,asetpts=PTS-STARTPTS[m2];\
  [m1][m2]acrossfade=d=0.06:c1=tri:c2=tri,atrim=0:$D,afade=t=out:st=$(awk "BEGIN{print $D-1.3}"):d=1.3,volume=0.85[m];\
  [0:a]volume=2.2[o];[m][o]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart aul-1.mp4
rm -f base.mp4
