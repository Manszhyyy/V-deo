# build dolg-1/main.js: header + figures (the big-head style) + places + helpers (from «Призрак») + «Долг» lib + scenes
S=/tmp/claude-0/s/804718467678/scratchpad; mkdir -p $S; C=/home/user/V-deo/dolg-1/src; M=/home/user/V-deo/dolg-1/main.js
cat $C/dolg_header.js $C/hk_figs.js $C/hk_chibi.js $C/hk_places.js $C/hk2_lib.js $C/dolg_lib.js $C/dolg_scenes.js > $S/dolg.js && python3 /home/user/V-deo/.claude/skills/neiro-vybor-series/scripts/asm2d.py $S/dolg.js /home/user/V-deo/dolg-1 >/dev/null 2>&1
sed -i "s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t); if (t >= T.choice) choice2(t); else captions(t);/; s/Math.min(1, (W - 110) \/ tot)/Math.min(1, (W - 260) \/ tot)/" $M
grep -c "choice2(t); else captions" $M; grep -c "W - 260" $M
