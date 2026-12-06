# build svoi-dengi-1/main.js (2D version): head (timing, imports) + 2D phone UI kit + shots/overlays/captions/choice
D=$(cd "$(dirname "$0")/.." && pwd)
cat "$D/src2d/head.js" "$D/src2d/kit2d.js" "$D/src2d/scenes.js" > "$D/main.js" && echo "main.js $(wc -l < "$D/main.js") lines"
