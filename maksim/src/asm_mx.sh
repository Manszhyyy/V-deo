# assemble maksim/main.js: the 16:9 canvas, subtitles for every line, the end card instead of the choice
S=/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad; M=/home/user/V-deo/maksim/main.js; C=/home/user/V-deo/maksim/src
python3 $C/mx_build_header.py $S/mx_header.js && cat $S/mx_header.js $C/mx_figs.js $C/mx_chibi.js $C/mx_places.js $C/mx_scenes.js > $S/mx.js && python3 /home/user/V-deo/.claude/skills/neiro-vybor-series/scripts/asm2d.py $S/mx.js /home/user/V-deo/maksim >/dev/null 2>&1
sed -i "s/^const W = 1080, H = 1920,/const W = 1920, H = 1080,/; s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t); captions(t); if (t >= T.choice) choice2(t);/; s/VO.find(v => v.id !== 'v10' \\&\\& t >= span(v)\\[0\\]/VO.find(v => t >= span(v)[0]/; s/VO.filter(v => v.id !== 'v10')/VO.filter(v => true)/" $M
sed -i "s/const FS = 96;/const FS = 64;/" $M; grep -c "const W = 1920" $M; grep -c "choice2(t);" $M; grep -c "VO.filter(v => true)" $M
