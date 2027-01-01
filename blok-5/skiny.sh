#!/bin/sh
# узоры → отражённые копии для вида от первого лица → кадры → экраны out/o5_otseki.png, out/o5_skiny.png
set -e; cd "$(dirname "$0")"; PY=${PY:-/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python}; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}; $PY skiny.py
$PY -c "import cv2; [cv2.imwrite(f'out/sk_{n}_m.png', cv2.flip(cv2.imread(f'out/sk_{n}.png'), 0 if n == 'tetr' else 1)) for n in ('lava', 'inei', 'tetr', 'ryba')]"
$B pushki.py i; for w in ritm shtorm iskra; do $B pushki.py f $w-lava $w-inei $w-tetr $w-ryba; done; node oruzheinaya.cjs
