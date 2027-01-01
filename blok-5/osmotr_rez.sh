#!/bin/sh
# out/osmotr.mp4 → три отдельных ролика
cd "$(dirname "$0")"; r() { ffmpeg -v error -y -ss $2 -i out/osmotr.mp4 -t $3 -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -af "loudnorm=I=-16:TP=-1.5,afade=t=out:st=$(echo "$3-0.08" | bc):d=0.08" -ar 48000 -c:a aac -movflags +faststart out/$1.mp4; }
r osmotr_VOLT 0 3.5 & r osmotr_RAPTOR 3.5 3.79 & r osmotr_FANG 7.292 3.79 & wait
