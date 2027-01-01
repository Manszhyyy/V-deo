#!/bin/sh
# фон → три видео осмотра → сборка → нарезка → шесть картинок LICO_*
cd "$(dirname "$0")"; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}; PY=${PY:-/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python}; K="grom-chrome ritm-neon iskra-gold shtorm-toxic shmel-graf luch-galaxy"
rm -f out/os/iskra_* out/os/ritm_* out/os/nozh_*; $B lico.py fon && $PY lico_fon.py || exit 1; $B lico.py $K && node lico.cjs $K; echo KARTINKI
for n in iskra ritm nozh; do NT=2 $B osmotr.py $n video > out/v_$n.log 2>&1 & done; wait; $PY osmotr_sbor.py && sh osmotr_rez.sh && echo VSE
