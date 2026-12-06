#!/bin/bash
# build.sh <tree>: the demo's dist build in a lane tree (trees/<tree>), through the guard, with a private cache.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site
TREE=$LANE/trees/$1
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$LANE/cache/vite-$1" "$LANE/readings/r2"
cp "$LANE/tools/r1/demo-dist.config.ts" "$TREE/.demo-dist.config.ts"
cd "$TREE"
export GLASS_REL_VITE_CACHE="$LANE/cache/vite-$1"
~/.claude/guard/guarded --timeout 20 -- npx vite build --config .demo-dist.config.ts > "$LANE/readings/r2/build-$1.log" 2>&1 || echo "exit $?" >> "$LANE/readings/r2/build-$1.log"
grep -v '^\[guarded\] WARNING' "$LANE/readings/r2/build-$1.log" | tail -4
