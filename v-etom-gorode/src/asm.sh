# build main.js: head (timing, imports) + the 3D city, cast, shots, captions
D=$(cd "$(dirname "$0")/.." && pwd)
cat "$D/src/head.js" "$D/src/scene.js" > "$D/main.js" && echo "main.js $(wc -l < "$D/main.js") lines"
