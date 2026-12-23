# build mekka-1/main.js: header + helpers + lib + choice + scenes on the shared 2D kit
C=$(cd "$(dirname "$0")" && pwd); M=$C/../main.js; X=$(mktemp)
cat $C/mk_header.js $C/mk_help.js $C/mk_lib.js $C/mk_choice.js $C/mk_scenes.js > $X && python3 $C/../../.claude/skills/neiro-vybor-series/scripts/asm2d.py $X $C/.. > /dev/null
sed -i "s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t); if (t >= T.choice) choice2(t); else captions(t);/; s/Math.min(1, (W - 110) \/ tot)/Math.min(1, (W - 260) \/ tot)/" $M
python3 $C/face_patch.py $M
grep -c "choice2(t); else captions" $M; grep -c "W - 260" $M; node --check --input-type=module < $M && echo syntax ok
