PY=/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python
rec() { o=$1; s=$2; t=$3; shift 3; for r in 1 2; do for m in "$@"; do [ -s vo/$o.wav ] && return; timeout 55 $PY ../fizruk-1/tools/ru.py $m vo/$o.wav "$s" "$t" 2>&1 | tail -1 | cut -c1-110; done; sleep 6; done; }
T=$($PY -c "import json; print('\n\n...\n\n'.join(l['text'] for l in json.load(open('vo/lines.json'))))")
rec raw 'Скажи по-русски, низким страшным голосом рассказчика, коротко и напряжённо:' "$T" "gemini-3.8-flash-tts Algenib" "gemini-2.5-flash-preview-tts Algenib" &
rec raw_ar1 'Скажи по-русски, медленно, глубоким жутким голосом древнего бога войны:' 'Я слышу… твоё сердце…' "gemini-2.5-flash-preview-tts Charon" "gemini-3.1-flash-tts-preview Charon" &
rec raw_ar2 'Скажи по-русски, яростно и громко, рычащим голосом бога войны:' 'Ты слабее меня!' "gemini-3.1-flash-tts-preview Charon" "gemini-2.5-flash-preview-tts Charon" &
rec raw_af1 'Скажи по-русски, спокойным властным женским голосом, негромко, с угрозой:' 'Отойди от него, брат.' "gemini-2.5-flash-preview-tts Gacrux" "gemini-3.1-flash-tts-preview Gacrux" &
rec raw_af2 'Скажи по-русски, спокойным уверенным женским голосом, с лёгкой усмешкой:' 'Слабее. Но умнее.' "gemini-3.1-flash-tts-preview Gacrux" "gemini-2.5-flash-preview-tts Gacrux" & wait; echo КОНЕЦ
