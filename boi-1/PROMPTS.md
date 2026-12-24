# Бои персонажей (движения из настоящего боя)

Gemini отказывается менять видео, где есть известные люди. Поэтому сначала снимаем с боя только движения и рисуем двух безликих манекенов (синий слева, красный справа), и в Gemini загружаем уже их.

## Как сделать манекенов
Рабочая папка (не в репозитории): `fr/%03d.jpg` — кадры боя, до 10 с, без склеек; `kp/` — пустая; модель поз `Xenova/yolov8m-pose` (`onnx/model.onnx`, Hugging Face).
1. `python pose.py model.onnx kp K 4` — четыре процесса, K = 0..3
2. `python track.py` → `track.npz`
3. `python render.py` → `mn/%03d.jpg`, потом ffmpeg в mp4
   Вертикально 1080x1920: `python render.py v 108 190 12` → `mv/` (вырезает стойку между кадрами 108 и 190, плавный переход 12 кадров)

## Промпт: верблюд против барана (побеждает красный)
Мышь с круглыми ушами и волка в спортивном костюме Gemini не пропустил («interests of third-party content providers»): похоже на чужих героев. Слова «animated movie» и героев из мультиков не использовать.
```
Vertical 9:16 video. Use this video of two mannequins as the motion guide. Keep the same movements, timing and camera: the fast punches, the kick, the knockout. Both fighters stay fully in frame. Replace the mannequins with two realistic animals standing upright on two legs, and replace the grey floor with a real place.

BLUE mannequin becomes a ram: thick curly cream wool, big spiral horns, plain dark blue tracksuit, angry look.
RED mannequin becomes a camel: long neck, sleepy half-closed eyes, sandy fur, plain brown knitted sweater, grey trousers, completely calm.

Place: a dusty steppe roadside at sunset, dry grass, an old wooden fence, a few sheep watching from behind it.

Look: photorealistic, natural light, real fur and wool, dust from every step, 35mm film.
Sound: loud heavy punch impacts, wind, sheep bleating at the knockout. No music, no speech.
```

Результат в Gemini (горизонтальный вариант): прошёл без отказа, вышло хорошо; середина была пустая, поэтому сделан вертикальный вариант без неё.
