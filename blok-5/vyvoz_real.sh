#!/bin/sh
# реалистичное оружие (real.py) → igra/modeli.json; бойцы и руки остаются прежними
cd "$(dirname "$0")"; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}; T=${T:-/tmp/claude-0/s/804718467678/scratchpad}
$B vyvoz.py $T/w1.json ritm ghost shtorm iskra hush boom flash > out/vy1.log 2>&1 &
$B vyvoz.py $T/w2.json fury scrap mammoth jet snap fog fire trick > out/vy2.log 2>&1 &
$B vyvoz.py $T/w3.json prism luch lynx twin brick rock nozh > out/vy3.log 2>&1 &
$B vyvoz.py $T/w4.json swift shmel whisper hive buzz grom stump zap5 > out/vy4.log 2>&1 &
wait; python3 - "$T" <<'P'
import json,sys; d=json.load(open('igra/modeli.json'))
for i in range(1,5): d.update(json.load(open(f'{sys.argv[1]}/w{i}.json')))
json.dump(d,open('igra/modeli.json','w'),separators=(',',':')); print(len(d),'моделей')
P
