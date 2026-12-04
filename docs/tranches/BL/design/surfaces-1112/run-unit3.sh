#!/bin/bash
# run-unit3.sh <tree name> <tag> <test file in harness/> [dest dir in tests/]
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
TREE=$LANE/trees/$1
TAG=$2
FILE=$3
DEST=${4:-tests/components/dialog}
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$LANE/readings/r3" "$TREE/$DEST"
cp "$LANE/harness/$FILE" "$TREE/$DEST/$FILE"
cd "$TREE"
~/.claude/guard/guarded --light --timeout 10 -- npx vitest run "$DEST/$FILE" --maxWorkers=2 > "$LANE/readings/r3/$TAG.log" 2>&1 || echo "exit $?" >> "$LANE/readings/r3/$TAG.log"
grep -E "✓|×|FAIL|Tests |Test Files|exit [0-9]" "$LANE/readings/r3/$TAG.log" | head -40
