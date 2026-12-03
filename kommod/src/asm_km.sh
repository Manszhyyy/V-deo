# assemble kommod/main.js: the 16:9 canvas, subtitles for every line, the end card instead of the choice
S=/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad; M=/home/user/V-deo/kommod/main.js; C=/home/user/V-deo/kommod/src
python3 $C/km_build_header.py $S/km_header.js && cat $S/km_header.js $C/km_figs.js $C/km_chibi.js $C/km_places.js $C/km_base.js $C/km_scenes.js > $S/km.js && python3 /home/user/V-deo/.claude/skills/neiro-vybor-series/scripts/asm2d.py $S/km.js /home/user/V-deo/kommod >/dev/null 2>&1
sed -i "s/^const W = 1080, H = 1920,/const W = 1920, H = 1080,/; s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t); captions(t); if (t >= T.choice) choice2(t);/; s/VO.find(v => v.id !== 'v10' \\&\\& t >= span(v)\\[0\\]/VO.find(v => t >= span(v)[0]/; s/VO.filter(v => v.id !== 'v10')/VO.filter(v => true)/" $M
sed -i "s/const FS = 96;/const FS = 64;/" $M; grep -c "const W = 1920" $M; grep -c "choice2(t);" $M; grep -c "VO.filter(v => true)" $M
