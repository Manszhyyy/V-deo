PY=/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python
rec() { o=$1; s=$2; t=$3; shift 3; for r in 1 2; do for m in "$@"; do [ -s vo/$o.wav ] && return; timeout 55 $PY ../fizruk-1/tools/ru.py $m vo/$o.wav "$s" "$t" 2>&1 | tail -1 | cut -c1-110; done; sleep 6; done; }
