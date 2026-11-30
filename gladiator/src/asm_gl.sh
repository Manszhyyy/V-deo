# assemble gladiator/main.js: the 16:9 canvas, subtitles for every line (the last one too), the end card instead of the choice
S=/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad; M=/home/user/V-deo/gladiator/main.js
cd $S && python3 gl_build_header.py && cat gl_header.js gl_chars.js gl_places.js gl_scenes.js > gl.js && python3 asm2d.py gl.js /home/user/V-deo/gladiator >/dev/null 2>&1
sed -i "s/^const W = 1080, H = 1920,/const W = 1920, H = 1080,/; s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t); captions(t); if (t >= T.choice) choice2(t);/; s/VO.find(v => v.id !== 'v10' \&\& t >= span(v)\[0\]/VO.find(v => t >= span(v)[0]/; s/VO.filter(v => v.id !== 'v10')/VO.filter(v => true)/" $M
sed -i "s/const FS = 96;/const FS = 64;/" $M; grep -c "const W = 1920" $M; grep -c "choice2(t);" $M
