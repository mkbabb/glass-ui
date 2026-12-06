#!/bin/bash
# vitest-full.sh <tree>: the full unit suite in a critic tree, guarded, two workers, no results cache.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site
TREE=$LANE/trees/critic-r1/$1
test -d "$TREE"
cd "$TREE"
~/.claude/guard/guarded --timeout 20 -- npx vitest run --maxWorkers=2 --no-cache > "$LANE/readings/critic-r1/vitest-full-$1.txt" 2>&1 || echo "exit $?" >> "$LANE/readings/critic-r1/vitest-full-$1.txt"
