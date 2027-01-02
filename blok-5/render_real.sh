#!/bin/sh
# картинки реалистичного оружия и скинов → out/r_*.png (3 процесса)
cd "$(dirname "$0")"; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}
L="${*:-iskra hush jet snap twin brick rock shmel whisper hive buzz grom stump shtorm mammoth ritm ghost prism luch swift fury scrap lynx nozh boom flash fog fire trick zap5 ritm:neon fury:gold luch:galaxy iskra:graf shmel:frost nozh:lava buzz:toxic ritm:lava grom:chrome prism:galaxy jet:neon lynx:lava rock:gold shtorm:toxic fury:frost ghost:frost hive:lava iskra:gold luch:toxic swift:neon brick:chrome nozh:galaxy twin:chrome shmel:graf}"
i=0; for n in $L; do k=$((i%3)); eval "P$k=\"\$P$k $n\""; i=$((i+1)); done
for k in 0 1 2; do eval "Q=\$P$k"; [ -n "$Q" ] && PR=${PR:-.8} SM=${SM:-26} $B real.py $Q > out/rr$k.log 2>&1 & done; wait; echo ok > out/r_ok
