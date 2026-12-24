#!/bin/bash
# build.sh <name> [dist|demo|all]: builds trees/tree as it stands into trees/pkg-<name> (the package) and trees/demo-<name> (the demo).
set -e
F=$(cd "$(dirname "$0")/.." && pwd); T=$F/trees/tree; W=${2:-all}
if [ "$W" != demo ]; then
  cd "$T" && ~/.claude/guard/guarded --timeout 20 -- node_modules/.bin/vite build --logLevel warn
  mkdir -p "$F/trees/pkg-$1" && rsync -a --delete "$T/dist/" "$F/trees/pkg-$1/dist/" && cp "$T/package.json" "$F/trees/pkg-$1/"
fi
if [ "$W" != dist ]; then
  cd "$T" && ~/.claude/guard/guarded --timeout 20 -- node_modules/.bin/vite build --config demo/vite.demo-dist.config.ts --outDir "$F/trees/demo-$1" --emptyOutDir --logLevel warn
fi
echo "built $1 $W $(date +%H:%M:%S)"
