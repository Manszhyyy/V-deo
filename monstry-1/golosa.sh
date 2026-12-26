PY=/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python
rec() { o=$1; s=$2; t=$3; shift 3; for r in 1 2; do for m in "$@"; do [ -s vo/$o.wav ] && return; timeout 55 $PY ../fizruk-1/tools/ru.py $m vo/$o.wav "$s" "$t" 2>&1 | tail -1 | cut -c1-90; done; sleep 6; done; }
T=$($PY -c "import json; print('\n\n...\n\n'.join(l['text'] for l in json.load(open('vo/lines.json'))))")
rec raw 'Скажи по-русски, низким страшным голосом рассказчика, коротко и напряжённо:' "$T" "gemini-3.8-flash-tts Algenib" "gemini-2.5-flash-preview-tts Algenib" &
rec raw_sos1 'Скажи по-русски, сонным недовольным голосом взрослого соседа, которого разбудили:' 'Вы время видели? Одиннадцать вечера!' "gemini-2.5-flash-preview-tts Orus" "gemini-3.1-flash-tts-preview Orus" &
rec raw_sos2 'Скажи по-русски, грозным низким голосом, коротко, по-настоящему злой:' 'Я сказал: тихо!' "gemini-3.1-flash-tts-preview Orus" "gemini-2.5-flash-preview-tts Orus" &
rec raw_sos3 'Скажи по-русски, спокойно, грустно и сонно, со вздохом:' 'Эх… Чай остыл.' "gemini-3.1-flash-tts-preview Orus" "gemini-2.5-flash-preview-tts Orus" &
rec raw_mon 'Скажи по-русски, очень медленно, глубоким жутким голосом древнего чудовища:' 'Я вижу… тебя…' "gemini-2.5-flash-preview-tts Charon" "gemini-3.1-flash-tts-preview Charon" &
rec raw_kid 'Прочитай по-русски живым голосом десятилетнего мальчика, отчаянный крик:' 'Помогите! Кто-нибудь!' "gemini-3.1-flash-tts-preview Achird" "gemini-2.5-flash-preview-tts Achird" & wait; echo КОНЕЦ
