# build boec-9/main.js: header + the series helpers + the season-2 episode-1 scenes; the safe-zone choice screen and narrower subtitles
S=/tmp/claude-0/s/804718467678/scratchpad; C=/home/user/V-deo/boec-9/src; M=/home/user/V-deo/boec-9/main.js
cat $C/bx9_header.js $C/bx_helpers.js $C/bx4_funcs.js $C/bx5_pre.js $C/bx5_lib.js $C/bx9_scenes.js > $S/bx9.js && python3 /home/user/V-deo/.claude/skills/neiro-vybor-series/scripts/asm2d.py $S/bx9.js /home/user/V-deo/boec-9
sed -i "s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t); if (t >= T.choice) choice2(t); else captions(t);/; s/Math.min(1, (W - 110) \/ tot)/Math.min(1, (W - 260) \/ tot)/" $M
grep -c "choice2(t); else captions" $M; grep -c "W - 260" $M; node --check $M && echo SYNTAX_OK
