PY=/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python
rec() { o=$1; s=$2; t=$3; shift 3; for r in 1 2; do for m in "$@"; do [ -s vo/$o.wav ] && return; timeout 45 $PY ../fizruk-1/tools/ru.py $m vo/$o.wav "$s" "$t" 2>&1 | tail -1 | cut -c1-90; done; sleep 8; done; }
rec raw_kid1 'Прочитай по-русски живым голосом десятилетнего мальчика, испуганный крик о помощи:' 'Дед Мороз, помоги мне!' "gemini-2.5-flash-preview-tts Achird" "gemini-3.1-flash-tts-preview Achird" &
rec raw_kid2 'Прочитай по-русски живым голосом десятилетнего мальчика, радостная догадка:' 'Точно! Фен!' "gemini-3.1-flash-tts-preview Achird" "gemini-2.5-flash-preview-tts Achird" &
rec raw_sneg1 'Прошепчи по-русски, медленно и жутко, как замёрзший призрак:' 'Мне холодно… Пусти меня…' "gemini-2.5-flash-preview-tts Enceladus" "gemini-3.1-flash-tts-preview Enceladus" &
rec raw_sneg2 'Скажи по-русски тихо, нежно и с облегчением:' 'Как тепло… Спасибо…' "gemini-3.1-flash-tts-preview Enceladus" "gemini-2.5-flash-preview-tts Enceladus" & wait; echo КОНЕЦ
