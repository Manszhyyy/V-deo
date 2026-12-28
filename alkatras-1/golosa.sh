. ./rec.sh
T=$($PY -c "import json; print('\n\n'.join(l['text'] for l in json.load(open('vo/lines.json'))))")
S='Прочитай по-русски как рассказчик документального детектива: низкий мужской голос, спокойно и уверенно, с напряжением, в хорошем темпе, без долгих пауз:'
rec raw "$S" "$T" "gemini-3.8-flash-tts Algenib" "gemini-3.1-flash-tts-preview Algenib" "gemini-2.5-flash-preview-tts Algenib"; echo КОНЕЦ
