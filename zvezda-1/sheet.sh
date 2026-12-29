#!/bin/sh
# лист кадров: sh sheet.sh ВЫХОД.jpg КОЛОНОК t1 t2 …
OUT=$1; N=$2; shift 2; T=$(mktemp -d); H=$(cd "$(dirname "$0")" && pwd); cd ${LIB:-/home/user/lemomo-ai/lemo-opuscar}
i=0; for t in "$@"; do echo "$t" >> $T/l$((i%4)); i=$((i+1)); done
for k in 0 1 2 3; do [ -f $T/l$k ] && (timeout 110 node core/render/still.mjs "$H" $(cat $T/l$k) --q "$Q" --size 1080x1920 --out $T 2>&1 | grep -E "TypeError|pageerror|THREE|ERROR|Cannot|not defined|ReferenceError|SyntaxError|was lost" | head -5) & done; wait
I=""; F=""; n=0; for t in "$@"; do I="$I -i $T/t_$t.jpg"; F="$F[$n]scale=${SW:-300}:-2[a$n];"; n=$((n+1)); done; L=""; for k in $(seq 0 $((n-1))); do L="$L[a$k]"; done; LAY=$(python3 -c "
n,N,w=$n,$N,${SW:-300}; h=round(w*16/9/2)*2; print('|'.join(f'{(i%N)*w}_{(i//N)*h}' for i in range(n)))")
ffmpeg -v error -y $I -filter_complex "$F${L}xstack=inputs=$n:layout=$LAY:fill=black" -frames:v 1 -q:v 3 "$OUT"; rm -r $T
