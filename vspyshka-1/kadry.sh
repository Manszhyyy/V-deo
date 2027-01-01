#!/bin/sh
# все 3D-кадры начала: sh kadry.sh
set -e; cd "$(dirname "$0")"; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}; PY=${PY:-/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python}; K=../vspyshka-1/komnata.py; L=../vspyshka-1/out; export NT=2
$PY snimok.py; cd ../boss-1; export RX=576 RY=1024 SM=8
r() { $B $K "$@" > $L/$(echo "$*" | tr ' /' '__').log 2>&1 || echo "ОШИБКА $*"; }
(r c 0/2; r a 0/2; r uliki 1) & (r c 1/2; r a 1/2; r uliki 2; r uliki 3) & wait
ls $L/fr | wc -l; echo ГОТОВО
