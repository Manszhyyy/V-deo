# build kvest-1/main.js: head (timing, imports) + 2D kit + scenes
D=$(cd "$(dirname "$0")/.." && pwd)
cat "$D/src2d/head.js" "$D/src2d/kit2d.js" "$D/src2d/scenes.js" > "$D/main.js" && echo "main.js $(wc -l < "$D/main.js") lines"
