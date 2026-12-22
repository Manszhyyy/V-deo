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
# Музыка из примера: в его первых 12 с поверх песни звуки (скрежет, выстрелы, шины) — берём только чистый кусок
# 12.51..22.796 (ровно 4 такта, период 10.286 с) и повторяем его по тактам. Родной звук видео не используется.
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 base.mp4)
ffmpeg -v error -y -i "$MUS" -vn -af "atrim=12.51:22.796,asetpts=PTS-STARTPTS,afade=t=in:d=0.004,afade=t=out:st=10.28:d=0.006" -ar 48000 -ac 2 loop.wav
ffmpeg -v error -y -i base.mp4 -stream_loop 3 -i loop.wav -filter_complex \
 "[1:a]atrim=0:$D,afade=t=out:st=$(awk "BEGIN{print $D-1.3}"):d=1.3,loudnorm=I=-14:TP=-1.5[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart aul-1.mp4
rm -f loop.wav
rm -f base.mp4
