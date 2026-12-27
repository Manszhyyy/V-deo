# вторая запись: новые фразы рассказчика, Афина одним дублем (чтобы голос не менялся), Арес, мальчик
. ./rec.sh
T=$($PY -c "import json; print('\n\n...\n\n'.join(l['text'] for l in json.load(open('vo/lines2.json'))))")
rec raw2 'Скажи по-русски, низким страшным голосом рассказчика, коротко и напряжённо:' "$T" "gemini-3.8-flash-tts Algenib" "gemini-2.5-flash-preview-tts Algenib" &
AF='Отойди от него, брат!

...

Слабее. Но умнее.

...

Дыши. Он слышит только страх.'
rec raw_af 'Прочитай по-русски звонким голосом девочки-подростка, смело и уверенно, с паузами между фразами:' "$AF" "gemini-3.1-flash-tts-preview Leda" "gemini-2.5-flash-preview-tts Leda" &
rec raw_ar0 'Скажи по-русски, яростно и громко, рычащим голосом бога войны:' 'Кто тронул мой меч?!' "gemini-3.1-flash-tts-preview Charon" "gemini-2.5-flash-preview-tts Charon" &
rec raw_ar3 'Скажи по-русски, растерянно и злобно, рычащим голосом бога войны:' 'Где ты?!' "gemini-3.1-flash-tts-preview Charon" "gemini-2.5-flash-preview-tts Charon" &
rec raw_kid2 'Прочитай по-русски живым голосом десятилетнего мальчика, радостно, с облегчением:' 'Получилось!' "gemini-3.1-flash-tts-preview Achird" "gemini-2.5-flash-preview-tts Achird" & wait; echo КОНЕЦ
