#!/bin/sh
# Compress raw GLBs for the web: meshopt geometry + WebP textures.
set -e
cd "$(dirname "$0")"
for f in raw/*.glb; do
  n=$(basename "$f")
  npx gltf-transform optimize "$f" "../public/models/$n" \
    --compress meshopt --texture-compress webp --texture-size 1024 \
    --simplify false --flatten false --join-named false --palette false --instance false >/dev/null
done
ls -la ../public/models
