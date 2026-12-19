#!/bin/sh
# One command: «Одна фраза» №1 (vertical 1080×1920, 2D story animation on canvas; rebuild main.js first with: sh src2d/asm.sh)
#   LIB=/path/to/lemo-opuscar sh build.sh   → fraza-1.mp4, subtitles_ru.srt, poster.jpg
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-/home/user/lemomo-ai/lemo-opuscar}; export LIB
PY=${PY:-$LIB/.venv/bin/python}
NAME=qazaq-anime
mkdir -p "$HERE/out"
cd "$LIB"
node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/out/events.json"
"$PY" "$HERE/mix.py"
node core/render/video.mjs "$HERE" --size 1080x1920 --q "ssaa=${SSAA:-1.5}" --fps 24 --workers "${WORKERS:-4}" --out "$HERE/out/video.mp4"
ffmpeg -v error -y -i "$HERE/out/mix.wav" -af "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000" -c:a pcm_s24le "$HERE/out/mix_lim.wav"
ffmpeg -v error -y -i "$HERE/out/video.mp4" -i "$HERE/out/mix_lim.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$HERE/$NAME.mp4"   # plain mux (mux.sh wants ffmpeg 7)
# film grain makes the mux huge: re-encode to a phone-friendly size (GitHub limit is 100 MB)
ffmpeg -v error -y -i "$HERE/$NAME.mp4" -c:v libx264 -preset slow -crf 18 -maxrate 16M -bufsize 32M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$HERE/$NAME.small.mp4" && mv "$HERE/$NAME.small.mp4" "$HERE/$NAME.mp4"
node -e "
  import('$LIB/core/render/page.mjs').then(async ({ openDemo, closeServer }) => {
    const { browser, page } = await openDemo('$HERE', { w: 1080, h: 1920 });
    require('fs').writeFileSync('$HERE/out/cues.json', JSON.stringify(await page.evaluate(() => window.SUBS_CUES), null, 1));
    await browser.close(); closeServer();
  });"
"$PY" core/render/srt.py "$HERE/out/cues.json" "$HERE/subtitles_ru.srt"
ffmpeg -v error -y -ss 1.5 -i "$HERE/$NAME.mp4" -frames:v 1 -q:v 3 "$HERE/poster.jpg"
echo done
