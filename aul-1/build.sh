#!/bin/sh
# Богатый аул: монтаж из 4 видео Gemini (без повторов). Запуск: sh build.sh <V0> <V1> <V2>
set -e
V0=$1; V1=$2; V2=$3
# файл  начало  длина   сцена
set -- \
 "$V1 31.1 2.8"  \
 "$V0 0.4 5.4"   \
 "$V0 20.2 5.6"  \
 "$V0 11.0 4.4"  \
 "$V2 30.2 3.0"  \
 "$V2 36.2 3.6"  \
 "$V0 31.2 5.2"  \
 "$V1 37.6 3.3"
F=""; IN=""; n=0
for s in "$@"; do set -- $s
  IN="$IN -ss $2 -t $3 -i $1"
  F="$F[$n:v]scale=1080:1920:flags=lanczos,setsar=1,fps=30,format=yuv420p[v$n];"; n=$((n+1)); done
C=""; i=0; while [ $i -lt $n ]; do C="$C[v$i]"; i=$((i+1)); done
ffmpeg -v error -y $IN -filter_complex "$F${C}concat=n=$n:v=1:a=0[o]" -map "[o]" -c:v libx264 -crf 18 -preset slow -movflags +faststart aul-1.mp4
