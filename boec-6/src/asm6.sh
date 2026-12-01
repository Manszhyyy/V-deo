# build boec-6/main.js: header + the series helpers (episodes 4–5) + the episode-6 scenes; the safe-zone choice screen and narrower subtitles
S=/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad; C=/home/user/V-deo/boec-6/src; M=/home/user/V-deo/boec-6/main.js
cat $C/bx6_header.js $C/bx_helpers.js $C/bx4_funcs.js $C/bx5_pre.js $C/bx5_lib.js $C/bx6_scenes.js > $S/bx6.js && python3 /home/user/V-deo/.claude/skills/neiro-vybor-series/scripts/asm2d.py $S/bx6.js /home/user/V-deo/boec-6 >/dev/null 2>&1
sed -i "s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t); if (t >= T.choice) choice2(t); else captions(t);/; s/Math.min(1, (W - 110) \/ tot)/Math.min(1, (W - 260) \/ tot)/" $M
grep -c "choice2(t); else captions" $M; grep -c "W - 260" $M
