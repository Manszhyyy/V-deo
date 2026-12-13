# build kvest-1/main.js: header + figures (the big-head style) + places + shared helpers + episode scenes
S=/tmp/claude-0/s/804718467678/scratchpad; C=/home/user/V-deo/kvest-1/src; M=/home/user/V-deo/kvest-1/main.js
cat $C/kv_header.js $C/hk_figs.js $C/hk_chibi.js $C/hk_places.js $C/kv_lib.js $C/kv_scenes.js $C/kv_choice.js > $S/kv.js && python3 /home/user/V-deo/.claude/skills/neiro-vybor-series/scripts/asm2d.py $S/kv.js /home/user/V-deo/kvest-1 >/dev/null 2>&1
sed -i "s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t); if (t >= T.choice) choice2(t); else captions(t);/; s/Math.min(1, (W - 110) \/ tot)/Math.min(1, (W - 260) \/ tot)/" $M
grep -c "choice2(t); else captions" $M; grep -c "W - 260" $M
