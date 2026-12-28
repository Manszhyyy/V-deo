# рассказчик: молодой, быстрый (проба 6), и жители хором
. ./rec.sh
T=$($PY -c "import json; print('\n\n...\n\n'.join(l['text'] for l in json.load(open('vo/lines.json'))))")
rec raw 'Прочитай по-русски как рассказчик страшного ролика: молодой мужской голос, живо, быстро, интригующе, к концу всё тише и напряжённее:' "$T" "gemini-2.5-flash-preview-tts Puck" "gemini-3.1-flash-tts-preview Puck" &
rec raw_zh 'Скажи по-русски неестественно радостным, слишком приветливым женским голосом, как кукла:' 'Привет, сосед! Выходи к нам!' "gemini-3.1-flash-tts-preview Laomedeia" "gemini-2.5-flash-preview-tts Laomedeia" & wait; echo КОНЕЦ
