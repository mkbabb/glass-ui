#!/bin/bash
# run5.sh <tree> <project> <port> <tag> [grep]: round 4's cells (r5), the seat's earlier ones (r2, r3,
# r4, ha-sheet, sheet-tap) and the round 2 and 3 critics' (critic-r2, critic-r3), one project,
# through the guard. Logs to readings/r5/<tag>.log.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
TREE=$LANE/trees/$1
PROJECT=$2
PORT=$3
TAG=$4
GREP=${5:-}
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$TREE/tests-visual/surfaces" "$TREE/tests-visual/critic2" "$TREE/tests-visual/critic3" "$LANE/readings/r5" "$LANE/cache/vite-$1"
tpl="$TREE/tests-visual/release-11-1-1/sheet-harness.html"
for page in ha-sheet sheet-tap r2 r3; do
    cp "$LANE/harness/$page.ts" "$LANE/harness/$page.spec.ts" "$TREE/tests-visual/surfaces/"
    sed "s/sheet-harness.ts/$page.ts/" "$tpl" > "$TREE/tests-visual/surfaces/$page.html"
done
cp "$LANE/harness/r4/r4.ts" "$LANE/harness/r4/r4.spec.ts" "$LANE/harness/r5/r5.ts" "$LANE/harness/r5/r5.spec.ts" "$TREE/tests-visual/surfaces/"
sed 's/sheet-harness.ts/r4.ts/; s/initial-scale=1"/initial-scale=1, viewport-fit=cover"/' "$tpl" > "$TREE/tests-visual/surfaces/r4.html"
sed 's/sheet-harness.ts/r5.ts/' "$tpl" > "$TREE/tests-visual/surfaces/r5.html"
cp "$LANE/critic-r2/c2.ts" "$LANE/critic-r2/c2.spec.ts" "$LANE/critic-r2/c2.html" "$TREE/tests-visual/critic2/"
cp "$LANE/critic-r3/c3.ts" "$LANE/critic-r3/c3.spec.ts" "$LANE/critic-r3/c3.html" "$TREE/tests-visual/critic3/"
cp "$LANE/harness/r5/r5.config.ts" "$TREE/tests-visual/r5.config.ts"
cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$TREE/.rel-vite.config.ts"
cd "$TREE"
export GLASS_REL_VITE_CACHE="$LANE/cache/vite-$1"
export GLASS_UI_DEMO_PORT=$PORT
EX=()
case "$PROJECT" in webkit*) EX=(--exclusive webkit) ;; esac
ARGS=(lockf -k "$LANE/cache/.seat-$1.lock" npx playwright test -c tests-visual/r5.config.ts --project="$PROJECT" --workers=1 --reporter=line)
if [ -n "$GREP" ]; then ARGS+=(-g "$GREP"); fi
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 25 -- "${ARGS[@]}" > "$LANE/readings/r5/$TAG.log" 2>&1 || echo "exit $?" >> "$LANE/readings/r5/$TAG.log"
grep -E "passed|failed|flaky|skipped|exit [0-9]|REFUSED|refused" "$LANE/readings/r5/$TAG.log" | tail -6 || true
