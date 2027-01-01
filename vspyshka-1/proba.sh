#!/bin/sh
# дневной снимок → фото с дыркой → пробные кадры: sh proba.sh 30 (номера кадров плана a)
set -e; cd "$(dirname "$0")"; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}; PY=${PY:-/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python}
(cd ../boss-1; NT=4 $B ../vspyshka-1/komnata.py den > ../vspyshka-1/out/den.log 2>&1); $PY snimok.py; cd ../boss-1; RX=576 RY=1024 SM=10 NT=4 $B ../vspyshka-1/komnata.py a $1 2>&1 | grep -E "^a |Error"; echo ГОТОВО
