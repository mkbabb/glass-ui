#!/bin/bash
# build.sh <name>: builds the witness page and the demo from trees/a (or trees/$TREE) into trees/out-<which>.
set -e
F=$(cd "$(dirname "$0")/.." && pwd); T=$F/trees/${TREE:-a}; export NODE_PATH=$T/node_modules
touch "$F/trees/.building"; trap 'rm -f "$F/trees/.building"' EXIT
cd "$F/witness/app" && OUT="$F/trees/out-$1/w" ~/.claude/guard/guarded --timeout 15 -- "$T/node_modules/.bin/vite" build --config vite.config.ts --logLevel warn
[ "$2" = w ] && exit 0
cd "$T" && ~/.claude/guard/guarded --timeout 20 -- node_modules/.bin/vite build --config demo/vite.demo-dist.config.ts --outDir "$F/trees/out-$1/demo" --logLevel warn
