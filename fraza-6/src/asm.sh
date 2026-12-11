# build fraza-6/main.js: head (timing, three.js imports) + 2D overlay kit + the 3D winter station, voxel stacks, cast cards, shots, captions
D=$(cd "$(dirname "$0")/.." && pwd)
cat "$D/src/head.js" "$D/src/kit2d.js" "$D/src/scene.js" > "$D/main.js" && echo "main.js $(wc -l < "$D/main.js") lines"
