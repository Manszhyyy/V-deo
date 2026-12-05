# build dengi-1/main.js (3D version): head (timing, renderer, world, hero) + 2D phone UI kit + shots/overlays/captions/choice
D=$(cd "$(dirname "$0")/.." && pwd)
cat "$D/src3d/head.js" "$D/src3d/kit2d.js" "$D/src3d/scenes.js" > "$D/main.js" && echo "main.js $(wc -l < "$D/main.js") lines"
