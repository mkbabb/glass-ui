#!/bin/bash
# run.sh <tree> <project> <port> <tag> [grep]: round 3's critic cells beside the lane's round 3
# cells, in one project, through the guard. Logs to readings/critic-r3/<tag>.log.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
TREE=$LANE/trees/$1
PROJECT=$2
PORT=$3
TAG=$4
GREP=${5:-}
OUT=$LANE/readings/critic-r3
test -d "$TREE/src"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$TREE/tests-visual/surfaces1121" "$OUT" "$LANE/cache/vite-$1"
cp "$LANE/tools/r3/r3.ts" "$LANE/tools/r3/r3.spec.ts" "$LANE/tools/critic-r3/c3.ts" "$LANE/tools/critic-r3/c3.spec.ts" "$TREE/tests-visual/surfaces1121/"
sed "s/sheet-harness.ts/r3.ts/" "$TREE/tests-visual/release-11-1-1/sheet-harness.html" > "$TREE/tests-visual/surfaces1121/r3.html"
sed "s/sheet-harness.ts/c3.ts/" "$TREE/tests-visual/release-11-1-1/sheet-harness.html" > "$TREE/tests-visual/surfaces1121/c3.html"
cp "$LANE/tools/harness/s1.config.ts" "$TREE/tests-visual/s1.config.ts"
cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$TREE/.rel-vite.config.ts"
cd "$TREE"
export GLASS_REL_VITE_CACHE="$LANE/cache/vite-$1"
export GLASS_UI_DEMO_PORT=$PORT
EX=()
case "$PROJECT" in webkit*) EX=(--exclusive webkit) ;; esac
ARGS=(npx playwright test -c tests-visual/s1.config.ts --project="$PROJECT" --workers=1)
if [ -n "$GREP" ]; then ARGS+=(-g "$GREP"); fi
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 20 -- "${ARGS[@]}" > "$OUT/$TAG.log" 2>&1 || echo "exit $?" >> "$OUT/$TAG.log"
grep -E "passed|failed|flaky|exit [0-9]|REFUSED|refused" "$OUT/$TAG.log" | tail -4 || true
