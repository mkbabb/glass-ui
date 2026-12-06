#!/bin/bash
# build.sh <base|cure|...>: the demo's dist build in a critic tree, through the guard, with a private Vite cache.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site
TREE=$LANE/trees/critic-r1/$1
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$LANE/cache/critic-r1/vite-$1" "$LANE/readings/critic-r1"
cp "$LANE/tools/r1/demo-dist.config.ts" "$TREE/.demo-dist.config.ts"
cd "$TREE"
export GLASS_REL_VITE_CACHE="$LANE/cache/critic-r1/vite-$1"
~/.claude/guard/guarded --timeout 20 -- npx vite build --config .demo-dist.config.ts > "$LANE/readings/critic-r1/build-$1.log" 2>&1 || echo "exit $?" >> "$LANE/readings/critic-r1/build-$1.log"
grep -v '^\[guarded\] WARNING' "$LANE/readings/critic-r1/build-$1.log" | tail -3
