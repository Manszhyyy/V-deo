# build oshibki-1/main.js: head (timing, imports) + 2D UI kit + bot/terminal/shots/captions/end screen
D=$(cd "$(dirname "$0")/.." && pwd)
cat "$D/src2d/head.js" "$D/src2d/kit2d.js" "$D/src2d/scenes.js" > "$D/main.js" && echo "main.js $(wc -l < "$D/main.js") lines"
