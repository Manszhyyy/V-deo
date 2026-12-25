#!/bin/sh
# «Кто на тебя охотится?» · серия 2 → ohota-2.mp4 (1080x1920, 30 к/с). Один раз: лепка — for n in pos aid zeus thor med mino anub drac dad kid; do $PY geroi.py out/hero PYLIB $n; done; голос: TTS_MODEL=… OUT=all_l $PY tools/tts.py all; $PY cut_vo.py
# Рулетка рисуется отдельно от истории: она в 5 раз тяжелее, так все 4 процесса заняты поровну.
set -e
HERE=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; PY=$LIB/.venv/bin/python; cd "$HERE"; $PY timeline.py; $PY mix.py out/mix.wav
ffmpeg -v error -y -i out/mix.wav -af highpass=f=28,lowpass=f=17500,volume=-1.5dB,alimiter=limit=0.63:attack=5:release=80:level=disabled -ar 48000 out/mixn.wav
CUT=$($PY -c "import json;print([s['a'] for s in json.load(open('out/tl.json'))['shots'] if s['n']=='boat'][0])"); REST=$($PY -c "import json;print(round(json.load(open('out/tl.json'))['dur']-$CUT,4))")
cd "$LIB"; node core/render/video.mjs "$HERE" --size 1080x1920 --fps 30 --workers 4 --q "from=0.00001&dur=$CUT" --out "$HERE/out/a.mp4"; node core/render/video.mjs "$HERE" --size 1080x1920 --fps 30 --workers 4 --q "from=${CUT}001&dur=$REST" --out "$HERE/out/b.mp4"
cd "$HERE"; ffmpeg -v error -y -i out/a.mp4 -i out/b.mp4 -i out/mixn.wav -filter_complex "[0:v][1:v]concat=n=2:v=1[v]" -map "[v]" -map 2:a -r 30 -c:v libx264 -preset fast -crf 19 -maxrate 10M -bufsize 20M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ohota-2.mp4; echo ГОТОВО
