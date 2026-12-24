#!/bin/bash
# page.sh <lane> <label>: that lane's witness page over the tree as it stands.
set -uo pipefail
L=$(cd "$(dirname "$0")/.." && pwd); T=$L/trees/t; G=$HOME/.claude/guard/guarded; l=$1; n=$2; W=$L/w/$l; B=$T/node_modules/.bin/vite
case $l in
  upkeep) (cd "$W/witness/app" && PKG="$W/trees/pkg-$n" OUT="$W/trees/out-$n/w" $G --light -- "$B" build --logLevel warn) && bash "$W/witness/ssr/build.sh" "$W/trees/t" "$n" ;;
  a11y) (cd "$W/witness/app" && NODE_PATH=$T/node_modules OUT="$W/trees/out-$n/w" $G --timeout 15 -- "$B" build --config vite.config.ts --logLevel warn) ;;
  parts) (cd "$W/witness/app" && PKG=$n OUT="$W/trees/w-$n" $G --timeout 15 -- "$B" build --config vite.config.ts --logLevel warn); ln -sfn "../../a11y/trees/out-$n/demo" "$W/trees/demo-$n" ;;
  material) $G -- node "$W/witness/build.mjs" "$T" "$n" ;;
  defaults) mkdir -p "$T/witness" && cp "$W"/harness/app/* "$W/harness/vite.scenes.config.ts" "$T/witness/" && (cd "$T" && OUT="$W/trees/out/$n" $G --timeout 15 -- "$B" build --config witness/vite.scenes.config.ts) && touch "$W/trees/out/$n/READY"; rm -r "$T/witness" ;;
  cures) (cd "$W/app" && OUT="$W/trees/out-$n" $G --light -- "$B" build --logLevel warn) ;;
  tile) mkdir -p "$T/demo/__tile" && cp "$W"/tools/harness/* "$T/demo/__tile/"; (cd "$T" && $G --timeout 15 -- node node_modules/vite/bin/vite.js build --config "$W/tools/vite.tile.config.mts" --outDir "$W/trees/dist-$n" --emptyOutDir --logLevel warn); rm "$T"/demo/__tile/*; rmdir "$T/demo/__tile" ;;
esac > "$L/readings/$l/page-$n.log" 2>&1; rc=$?; grep -q "Build failed\|error during build" "$L/readings/$l/page-$n.log" && rc=1; echo "$l page $n exit $rc $(date +%H:%M:%S)"
