# build main.js: head (timing, imports) + the shots
D=$(cd "$(dirname "$0")/.." && pwd)
cat "$D/src2d/head.js" "$D/src2d/scenes.js" > "$D/main.js" && echo "main.js $(wc -l < "$D/main.js") lines"
