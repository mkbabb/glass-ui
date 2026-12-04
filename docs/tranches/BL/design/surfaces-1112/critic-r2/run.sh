#!/bin/bash
# run.sh <tree> <project> <port> <tag> [grep]: the round 2 critic's cells and the seat's r3 cells,
# one project, through the guard. Logs to readings/c2/<tag>.log.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
TREE=$LANE/trees/$1
PROJECT=$2
PORT=$3
TAG=$4
GREP=${5:-}
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$TREE/tests-visual/surfaces" "$TREE/tests-visual/critic2" "$LANE/readings/c2" "$LANE/cache/vite-$1"
tpl="$TREE/tests-visual/release-11-1-1/sheet-harness.html"
cp "$LANE/harness/r3.ts" "$LANE/harness/r3.spec.ts" "$TREE/tests-visual/surfaces/"
sed "s/sheet-harness.ts/r3.ts/" "$tpl" > "$TREE/tests-visual/surfaces/r3.html"
cp "$LANE/critic-r2/c2.ts" "$LANE/critic-r2/c2.spec.ts" "$LANE/critic-r2/c2.html" "$TREE/tests-visual/critic2/"
cp "$LANE/critic-r2/c2.config.ts" "$TREE/tests-visual/c2.config.ts"
cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$TREE/.rel-vite.config.ts"
cd "$TREE"
export GLASS_REL_VITE_CACHE="$LANE/cache/vite-$1"
export GLASS_UI_DEMO_PORT=$PORT
EX=()
case "$PROJECT" in webkit*) EX=(--exclusive webkit) ;; esac
ARGS=(lockf -k "$LANE/cache/.critic2.lock" npx playwright test -c tests-visual/c2.config.ts --project="$PROJECT" --workers=1 --reporter=line)
if [ -n "$GREP" ]; then ARGS+=(-g "$GREP"); fi
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 25 -- "${ARGS[@]}" > "$LANE/readings/c2/$TAG.log" 2>&1 || echo "exit $?" >> "$LANE/readings/c2/$TAG.log"
grep -E "passed|failed|flaky|skipped|exit [0-9]|REFUSED|refused" "$LANE/readings/c2/$TAG.log" | tail -6 || true
