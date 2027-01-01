#!/bin/sh
# картинки второй части: sh kart.sh
cd "$(dirname "$0")"; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}; PY=${PY:-/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python}; K=../vspyshka-1/komnata.py; L=../vspyshka-1/out; export NT=2
r() { (cd ../boss-1; $B $K "$@" > $L/k_$1.log 2>&1 || echo "ОШИБКА $*"); }
r plat dver okno noch & (r chel0; $PY vyrezka.py; r pol obor obrez) & wait; r ya yam & r ekran ten & wait; grep -hE "готово|Error" out/k_*.log; echo ГОТОВО
