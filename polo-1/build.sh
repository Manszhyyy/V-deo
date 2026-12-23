#!/bin/sh
# sh build.sh UPLOADS WORK  → polo-1.mp4 (четыре части параллельно)
set -e; PY=${PY:-/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python}; cd "$(dirname "$0")"
[ -f "$2/h.mp4" ] || $PY build.py prep "$1" "$2" x
for i in 0 1 2 3; do PART=$i/4 $PY build.py render "$1" "$2" x & done; wait
for i in 0 1 2 3; do echo "file '$2/part$i.mp4'"; done > "$2/list.txt"; ffmpeg -v error -y -f concat -safe 0 -i "$2/list.txt" -c copy -movflags +faststart polo-1.mp4
