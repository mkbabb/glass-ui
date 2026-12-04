#!/bin/bash
# cells.sh <tree name> <project> <port> <tag> [grep]
# Installs the harness into the tree and runs one Playwright project through the guard.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
TREE=$LANE/trees/$1
PROJECT=$2
PORT=$3
TAG=$4
GREP=${5:-}
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$TREE/tests-visual/surfaces" "$LANE/readings" "$LANE/cache/vite-$1"
for page in ha-sheet shadow-modal sheet-tap reads; do
    cp "$LANE/harness/$page.ts" "$LANE/harness/$page.spec.ts" "$TREE/tests-visual/surfaces/"
    sed "s/sheet-harness.ts/$page.ts/; s/sheet harness/$page/" \
        "$TREE/tests-visual/release-11-1-1/sheet-harness.html" > "$TREE/tests-visual/surfaces/$page.html"
done
cp "$LANE/harness/surf.config.ts" "$TREE/tests-visual/surf.config.ts"
cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$TREE/.rel-vite.config.ts"
cd "$TREE"
export GLASS_REL_VITE_CACHE="$LANE/cache/vite-$1"
export GLASS_UI_DEMO_PORT=$PORT
export PI_REPORT="$LANE/readings/$TAG.json"
EX=()
case "$PROJECT" in webkit*) EX=(--exclusive webkit) ;; esac
ARGS=(npx playwright test -c tests-visual/surf.config.ts --project="$PROJECT" --workers=1)
if [ -n "$GREP" ]; then ARGS+=(-g "$GREP"); fi
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 15 -- "${ARGS[@]}" > "$LANE/readings/$TAG.log" 2>&1 || echo "exit $?" >> "$LANE/readings/$TAG.log"
tail -5 "$LANE/readings/$TAG.log"
