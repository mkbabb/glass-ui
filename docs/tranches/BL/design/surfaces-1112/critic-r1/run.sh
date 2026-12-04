#!/bin/bash
# run.sh <tree> <project> <port> <tag> [grep]: the seat's cells and the critic's, one project, through the guard.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
TREE=$LANE/trees/$1
PROJECT=$2
PORT=$3
TAG=$4
GREP=${5:-}
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$TREE/tests-visual/surfaces" "$TREE/tests-visual/critic" "$LANE/readings/c1" "$LANE/cache/vite-$1"
tpl="$TREE/tests-visual/release-11-1-1/sheet-harness.html"
for page in ha-sheet shadow-modal sheet-tap reads; do
    cp "$LANE/harness/$page.ts" "$LANE/harness/$page.spec.ts" "$TREE/tests-visual/surfaces/"
    sed "s/sheet-harness.ts/$page.ts/" "$tpl" > "$TREE/tests-visual/surfaces/$page.html"
done
cp "$LANE/critic-r1/c1.ts" "$LANE/critic-r1/c1.spec.ts" "$TREE/tests-visual/critic/"
sed "s/sheet-harness.ts/c1.ts/" "$tpl" > "$TREE/tests-visual/critic/c1.html"
cp "$LANE/harness/ha-sheet.ts" "$TREE/tests-visual/critic/ha-sheet.ts"
sed "s/sheet-harness.ts/ha-sheet.ts/" "$tpl" > "$TREE/tests-visual/critic/ha-sheet.html"
cp "$LANE/critic-r1/c1.config.ts" "$TREE/tests-visual/c1.config.ts"
cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$TREE/.rel-vite.config.ts"
cd "$TREE"
export GLASS_REL_VITE_CACHE="$LANE/cache/vite-$1"
export GLASS_UI_DEMO_PORT=$PORT
EX=()
case "$PROJECT" in webkit*) EX=(--exclusive webkit) ;; esac
ARGS=(npx playwright test -c tests-visual/c1.config.ts --project="$PROJECT" --workers=1 --reporter=line)
if [ -n "$GREP" ]; then ARGS+=(-g "$GREP"); fi
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 20 -- "${ARGS[@]}" > "$LANE/readings/c1/$TAG.log" 2>&1 || echo "exit $?" >> "$LANE/readings/c1/$TAG.log"
grep -E "passed|failed|flaky|exit [0-9]|REFUSED|refused" "$LANE/readings/c1/$TAG.log" | tail -6 || true
