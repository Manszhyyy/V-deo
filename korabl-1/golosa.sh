. ./rec.sh
T=$(python3 -c "import json;print('\n\n'.join(l["text"] for l in json.load(open("vo/lines.json"))))")
rec raw 'Ты рассказчик напряжённой истории о выживании, говоришь зрителю на ты. Низкий тёплый голос, живо, с тревогой и быстрым темпом, как будто всё происходит прямо сейчас. Короткие фразы бьют резко. Между абзацами пауза в одну секунду. Прочитай по-русски:' "$T" "gemini-3.8-flash-tts Algenib" "gemini-2.5-flash-preview-tts Algenib" "gemini-3.1-flash-tts-preview Algenib"
