# рассказчик Puck и мама, без обработки
. ./rec.sh
T=$($PY -c "import json; print('\n\n...\n\n'.join(l['text'] for l in json.load(open('vo/lines.json'))))")
rec raw 'Прочитай по-русски как рассказчик захватывающего ролика: молодой мужской голос, живо, быстро, интригующе, к концу грустно и тихо:' "$T" "gemini-2.5-flash-preview-tts Puck" "gemini-3.1-flash-tts-preview Puck" &
rec raw_mama 'Скажи по-русски голосом взволнованной мамы, громко зовёт сына издалека, с тревогой и любовью:' 'Сынок! Это же я! Мама!' "gemini-3.1-flash-tts-preview Sulafat" "gemini-2.5-flash-preview-tts Sulafat" & wait; echo КОНЕЦ
