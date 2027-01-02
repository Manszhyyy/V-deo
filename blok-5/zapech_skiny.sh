#!/bin/sh
# только скины: быстрее, чем zapech.sh
cd "$(dirname "$0")"; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}; export T=${T:-/tmp/claude-0/s/804718467678/scratchpad/zap} SKINY=1; rm -f $T/ok
$B zapech.py $T ritm:lava,neon luch:galaxy,toxic shtorm:toxic > out/z0.log 2>&1 &
$B zapech.py $T fury:gold,frost shmel:frost,graf prism:galaxy swift:neon > out/z1.log 2>&1 &
$B zapech.py $T nozh:lava,galaxy lynx:lava ghost:frost grom:chrome brick:chrome rock:gold > out/z2.log 2>&1 &
$B zapech.py $T iskra:gold,graf buzz:toxic hive:lava jet:neon twin:chrome > out/z3.log 2>&1 &
wait; echo ok > $T/ok
