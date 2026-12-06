#!/bin/bash
# run.sh <tree> <project> <port> <tag> [grep]: the lane's cells (round 1 and 2) and the round 1
# critic's cells in one project, through the guard. Logs to readings/r2/<tag>.log. GREPV, if
# set, leaves out the cells it matches.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
TREE=$LANE/trees/$1
PROJECT=$2
PORT=$3
TAG=$4
GREP=${5:-}
OUT=$LANE/readings/r2
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$TREE/tests-visual/surfaces1121" "$OUT" "$LANE/cache/vite-$1"
cp "$LANE/tools/harness/s1.ts" "$LANE/tools/harness/s1.spec.ts" "$LANE/tools/critic-r1/c1.ts" "$LANE/tools/critic-r1/c1.spec.ts" "$LANE/tools/r2/r2.ts" "$LANE/tools/r2/r2.spec.ts" "$TREE/tests-visual/surfaces1121/"
for p in s1 c1 r2; do sed "s/sheet-harness.ts/$p.ts/" "$TREE/tests-visual/release-11-1-1/sheet-harness.html" > "$TREE/tests-visual/surfaces1121/$p.html"; done
cp "$LANE/tools/harness/s1.config.ts" "$TREE/tests-visual/s1.config.ts"
cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$TREE/.rel-vite.config.ts"
cd "$TREE"
export GLASS_REL_VITE_CACHE="$LANE/cache/vite-$1"
export GLASS_UI_DEMO_PORT=$PORT
EX=()
case "$PROJECT" in webkit*) EX=(--exclusive webkit) ;; esac
ARGS=(npx playwright test -c tests-visual/s1.config.ts --project="$PROJECT" --workers=1)
if [ -n "$GREP" ]; then ARGS+=(-g "$GREP"); fi
if [ -n "${GREPV:-}" ]; then ARGS+=(--grep-invert "$GREPV"); fi
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 25 -- "${ARGS[@]}" > "$OUT/$TAG.log" 2>&1 || echo "exit $?" >> "$OUT/$TAG.log"
grep -E "^(S1|C1|R2) |passed|failed|flaky|skipped|exit [0-9]|REFUSED|refused" "$OUT/$TAG.log" | tail -80 || true
