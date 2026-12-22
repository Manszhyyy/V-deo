#!/bin/sh
# Богатый аул v2: Роллс-Ройс, апа с кумысом, батыр-стример, подсчёт денег, аксакал-трейдер. Музыка — Snoop Dogg из примера.
# Родное качество 720x1280 24fps, склейки точно по кадрам, звук видео не используется (только музыка).
# Запуск: sh build.sh <V0> <V1> <V2> <стример> <трейдер> <пример_с_музыкой>
set -e
V0=$1; V1=$2; V2=$3; ST=$4; TR=$5; MUS=$6
# файл  первый_кадр  число_кадров
set -- \
 "$V0 485 134"  \
 "$V2 725 72"   \
 "$V2 869 86"   \
 "$ST 12 216"   \
 "$V1 745 156"  \
 "$TR 0 240"
F=""; IN=""; C=""; n=0
for s in "$@"; do set -- $s
  IN="$IN -i $1"
  F="$F[$n:v]trim=start_frame=$2:end_frame=$(($2+$3)),setpts=PTS-STARTPTS,format=yuv420p[v$n];"
  C="$C[v$n]"; n=$((n+1)); done
ffmpeg -v error -y $IN -filter_complex "$F${C}concat=n=$n:v=1:a=0[v]" -map "[v]" \
  -c:v libx264 -crf 14 -preset slow -r 24 -g 24 -movflags +faststart base.mp4
# Музыка из примера: в его первых 12 с поверх песни эффекты (скрежет, выстрелы, шины) — берём чистый кусок
# 12.51..22.796 (ровно 4 такта, период 10.286 с) и повторяем его по тактам.
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 base.mp4)
ffmpeg -v error -y -i "$MUS" -vn -af "atrim=12.51:22.796,asetpts=PTS-STARTPTS,afade=t=in:d=0.004,afade=t=out:st=10.28:d=0.006" -ar 48000 -ac 2 loop.wav
ffmpeg -v error -y -i base.mp4 -stream_loop 3 -i loop.wav -filter_complex \
 "[1:a]atrim=0:$D,afade=t=out:st=$(awk "BEGIN{print $D-1.3}"):d=1.3,loudnorm=I=-14:TP=-1.5[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart aul-1.mp4
rm -f loop.wav base.mp4
