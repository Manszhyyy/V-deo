# build haker-1/main.js: header + figures (the big-head style) + places + scenes, with the illustrated choice cards
S=/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad; C=/home/user/V-deo/haker-1/src; M=/home/user/V-deo/haker-1/main.js
cat $C/hk_header.js $C/hk_figs.js $C/hk_chibi.js $C/hk_places.js $C/hk_scenes.js > $S/hk.js && python3 /home/user/V-deo/.claude/skills/neiro-vybor-series/scripts/asm2d.py $S/hk.js /home/user/V-deo/haker-1 >/dev/null 2>&1
sed -i "s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t); if (t >= T.choice) choice2(t); else captions(t);/" $M; sed -i "s/Math.min(1, (W - 110) \/ tot)/Math.min(1, (W - 260) \/ tot)/" $M   # subtitles clear of the right-side buttons
grep -c "choice2(t); else captions" $M; grep -c "W - 260" $M
