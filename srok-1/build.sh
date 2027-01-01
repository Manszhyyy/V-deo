#!/bin/sh
# «Три дня», проба: golosa.py (голоса) → zvuk.py (подписи, звук) → render.cjs → tri-dnya-proba.mp4
set -e; cd "$(dirname "$0")"; node render.cjs; ffmpeg -v error -y -i out/v.mp4 -i out/mix.wav -map 0:v -map 1:a -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart tri-dnya-proba.mp4; echo ГОТОВО
