#!/bin/sh
# текстуры всего оружия и скинов → $T/*.png, *.json (4 процесса); потом python tekstury.py $T
cd "$(dirname "$0")"; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}; T=${T:-/tmp/claude-0/s/804718467678/scratchpad/zap}; mkdir -p $T; rm -f $T/ok
$B zapech.py $T ritm:neon,lava luch:galaxy,toxic shtorm:toxic jet:neon twin:chrome scrap > out/z0.log 2>&1 &
$B zapech.py $T fury:gold,frost shmel:frost,graf prism:galaxy rock:gold hush whisper > out/z1.log 2>&1 &
$B zapech.py $T nozh:lava,galaxy lynx:lava ghost:frost grom:chrome brick:chrome stump mammoth > out/z2.log 2>&1 &
$B zapech.py $T iskra:gold,graf buzz:toxic hive:lava swift:neon snap > out/z3.log 2>&1 &
wait; echo ok > $T/ok
