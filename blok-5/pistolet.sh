#!/bin/sh
# после ножа: видео с пистолетом, картинка и иконка
cd "$(dirname "$0")"; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}; PY=${PY:-/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python}
while pgrep -f "nozh.py video" >/dev/null; do sleep 2; done; rm -f out/os/iskra_*
for r in "0 27" "28 55" "56 90"; do NT=2 $B osmotr.py iskra video $r >/dev/null 2>&1 & done; wait
$PY osmotr_sbor.py iskra out/osmotr_VOLT.mp4; $B lico.py iskra-gold | grep ^L_; node lico.cjs iskra-gold; echo PIST
