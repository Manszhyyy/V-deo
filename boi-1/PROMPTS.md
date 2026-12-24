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

## Вывод после 2 попыток с манекенами
Gemini берёт движения из манекенов очень примерно: удар ногой пропал, в середине стоят, вертикальный кадр обрезал бойцов. Образец (Маша и Медведь) — это тот же бой в двух планах: 6 с общий (камера сбоку на уровне груди, близко, едет за бойцами) и 13 с крупный замедленный нокаут из-за плеча победителя. Поэтому дальше без манекенов: текст с двумя планами.

## Промпт: бабушка против деда, два плана (в Gemini не проверен)
Новый чат, «Создать видео», ничего не прикреплять.
```
A 10-second photorealistic comedy clip that looks exactly like a real live TV broadcast of a professional MMA fight. Two shots with one hard cut. Horizontal 16:9, both fighters always in the middle of the frame.

FIGHTERS (invented people, same faces and clothes in both shots):
GRANDMA, Kazakh, about 70, short, round and heavy, white headscarf tied under the chin, burgundy knitted cardigan, long floral house dress, thick beige wool socks, black galoshes. Stone-cold serious face the whole time.
GRANDPA, Kazakh, about 75, tall and skinny, big grey moustache, flat cap, white sleeveless undershirt, brown trousers pulled up high with suspenders, checked slippers. Cocky grin.

PLACE: a real MMA cage in a dark packed arena, bright white lights from above, plain light-grey canvas, black mesh fence, blurred crowd with phone flashes.

SHOT 1, 0 to 5 seconds, normal speed. TV cameraman inside the cage, side view, Grandpa on the left, Grandma on the right, camera at chest height, only 3 metres away, long lens, slightly shaky handheld, always sliding sideways to follow them. Both are seen in profile from head to feet and fill almost the full height of the frame. They stand within arm's reach of each other and never stop moving: bouncing, feinting, stepping in and out.
0-1s: Grandpa throws a fast jab, Grandma ducks under it.
1-2s: Grandma snaps a hard low kick into his thigh, his leg buckles.
2-3s: they trade quick punches, both heads jerk, the cap slips sideways.
3-5s: Grandpa charges forward with a wild swinging punch, Grandma leans back and starts her left hook.

HARD CUT.

SHOT 2, 5 to 10 seconds, extreme slow motion replay. Tight close-up from the chest up, camera just behind Grandma's shoulder, facing Grandpa, slowly drifting around them. Her fist lands on his cheek: the cheek ripples, lips and moustache fly sideways, eyes cross, the cap flies off, drops of sweat hang in the light. His eyes roll up, he goes limp and slides down out of the bottom of the frame. The camera stays on Grandma: she calmly lowers her hands, fixes her headscarf and turns away.

Heavy realistic body weight, muscles and loose skin react to every hit, motion blur on fast punches.
SOUND: roaring arena, sharp glove impacts, in slow motion one deep booming hit and a long low crowd "ooooh". No music, no commentary.

No blood, no logos, no text on screen, no referee.
```

## Итог по Gemini
Три попытки: бой точно не повторяет ни по манекенам, ни по тексту (в тексте была моя выдуманная комбинация, а не из боя). Для точной копии нужен сервис, который редактирует загруженное видео: картинка первого кадра с героями + видео боя (Kling Omni, Seedance 2.5; платно).

Что на самом деле в бою (8 с): правый достаёт прямым и ныряет под руку; 2.9 с — удар ногой в бедро; 3.5–6.5 с — вытянутой рукой держит дистанцию; 7.2 с — левый бросается с ударами, правый отшагивает и коротким левым в челюсть; левый падает вперёд, лицом вниз. Дальше тот же нокаут крупно и замедленно. Камера сбоку, чуть сверху, уходит вправо за бойцами. Ринг: восьмиугольник, светлый пол, чёрная сетка с мягкими столбами, тёмный зал, люди сразу за сеткой.
