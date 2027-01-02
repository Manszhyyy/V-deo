#!/bin/sh
# все подробные модели → igra/modeli.json
cd "$(dirname "$0")"; B=${B:-/tmp/claude-0/s/804718467678/scratchpad/bv/bin/python}; T=${T:-/tmp/claude-0/s/804718467678/scratchpad}
$B vyvoz.py $T/v1.json ritm shtorm hush whisper ghost boom ruka_S_pr ruka_S_lr ruka_S_lp > out/vy1.log 2>&1 &
$B vyvoz.py $T/v2.json iskra luch jet hive prism flash fog ruka_T_pr ruka_T_lr ruka_T_lp > out/vy2.log 2>&1 &
$B vyvoz.py $T/v3.json shmel grom snap twin buzz swift fire trick ruka_S_nz ruka_S_gr boec_S > out/vy3.log 2>&1 &
$B vyvoz.py $T/v4.json brick rock stump mammoth fury scrap lynx zap5 nozh ruka_T_nz ruka_T_gr boec_T > out/vy4.log 2>&1 &
wait; python3 - "$T" <<'P'
import json,sys; d={}
for i in range(1,5): d.update(json.load(open(f'{sys.argv[1]}/v{i}.json')))
json.dump(d,open('igra/modeli.json','w'),separators=(',',':')); print(len(d),'моделей')
P
