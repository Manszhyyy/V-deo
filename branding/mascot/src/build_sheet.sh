# render the mascot sheet and the avatar with the series 2D engine (the big-head figures from haker-1)
S=/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad; D=/home/user/V-deo/branding/mascot; H=/home/user/V-deo/haker-1/src
cat $D/src/abik_sheet.js $H/hk_figs.js $H/hk_chibi.js $H/hk_places.js > $S/abik.js && python3 /home/user/V-deo/.claude/skills/neiro-vybor-series/scripts/asm2d.py $S/abik.js $D/kit >/dev/null 2>&1
sed -i "s/^const W = 1080, H = 1920,/const W = 1920, H = 1080,/; s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t);/" $D/kit/main.js
cd /home/user/lemomo-ai/lemo-opuscar && rm -rf $S/abik_out && node core/render/still.mjs $D/kit 0.5 1.5 --size 1920x1080 --out $S/abik_out 2>&1 | grep -i error
ffmpeg -v error -y -i $S/abik_out/t_0.5.jpg -q:v 2 $D/abik_sheet.jpg && ffmpeg -v error -y -i $S/abik_out/t_1.5.jpg -vf "crop=1080:1080:420:0,scale=1024:1024" $D/abik_avatar.png && ls -la $D/abik_sheet.jpg $D/abik_avatar.png
