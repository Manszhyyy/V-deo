# build ad-1/main.js: header + figures (big-head style) + café scenes + the end card (drawn instead of the choice screen)
S=/tmp/claude-0/-home-user-V-deo/87f5476b-6273-5e3d-bd9a-3ed6fe15779f/scratchpad; C=/home/user/V-deo/ad-1/src; M=/home/user/V-deo/ad-1/main.js
cat $C/ad_header.js $C/hk_figs.js $C/hk_chibi.js $C/hk_places.js $C/ad_scenes.js > $S/ad.js && python3 /home/user/V-deo/.claude/skills/neiro-vybor-series/scripts/asm2d.py $S/ad.js /home/user/V-deo/ad-1 >/dev/null 2>&1
sed -i "s/clock(t); if (t >= T.choice) choice(t); else captions(t);/clock(t); if (t >= T.choice) choice2(t); else captions(t);/; s/Math.min(1, (W - 110) \/ tot)/Math.min(1, (W - 260) \/ tot)/; s/(DURS.v10 ?? 4.5) + 3.4)/(DURS.v10 ?? 4.5) + 1.6)/" $M
grep -c "choice2(t); else captions" $M; grep -c "W - 260" $M; grep -c "+ 1.6)" $M
