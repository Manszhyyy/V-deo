# Бои персонажей (движения из настоящего боя)

Gemini отказывается менять видео, где есть известные люди. Поэтому сначала снимаем с боя только движения и рисуем двух безликих манекенов (синий слева, красный справа), и в Gemini загружаем уже их.

## Как сделать манекенов
Рабочая папка (не в репозитории): `fr/%03d.jpg` — кадры боя, до 10 с, без склеек; `kp/` — пустая; модель поз `Xenova/yolov8m-pose` (`onnx/model.onnx`, Hugging Face).
1. `python pose.py model.onnx kp K 4` — четыре процесса, K = 0..3
2. `python track.py` → `track.npz`
3. `python render.py` → `mn/%03d.jpg`, потом ffmpeg в mp4

## Промпт: мышь против волка (побеждает красный)
```
Turn this animation of two mannequins into a finished 3D animated movie scene. Keep every movement, timing, punch, kick, step, fall and camera motion exactly as in the video. Only replace the two mannequins with characters and add a location.

BLUE mannequin = a big shaggy grey wolf, yellow tracksuit with black stripes, gold chain, cocky face.
RED mannequin = a grey mouse, huge round ears, long tail, oversized red hoodie, white sneakers, calm bored face.

Location: old courtyard between apartment blocks, asphalt, rusty football goal, laundry on balconies, warm evening light. Pigeons watch from a bench.

Style: high-end 3D animated movie, detailed fur and fabric, expressive faces. The same characters in every frame. Original designs.

AVOID: mannequins, grid floor, humans, text, logos, blood, extra limbs, slow motion, camera cuts.
```
