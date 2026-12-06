#!/bin/bash
# run.sh <tree> <project> <port> <tag> [grep]: the lane's cells in one project, through the guard.
# Logs to readings/<tag>.log.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
TREE=$LANE/trees/$1
PROJECT=$2
PORT=$3
TAG=$4
GREP=${5:-}
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$TREE/tests-visual/surfaces1121" "$LANE/readings" "$LANE/cache/vite-$1"
cp "$LANE/tools/harness/s1.ts" "$LANE/tools/harness/s1.spec.ts" "$TREE/tests-visual/surfaces1121/"
sed 's/sheet-harness.ts/s1.ts/' "$TREE/tests-visual/release-11-1-1/sheet-harness.html" > "$TREE/tests-visual/surfaces1121/s1.html"
cp "$LANE/tools/harness/s1.config.ts" "$TREE/tests-visual/s1.config.ts"
cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$TREE/.rel-vite.config.ts"
cd "$TREE"
export GLASS_REL_VITE_CACHE="$LANE/cache/vite-$1"
export GLASS_UI_DEMO_PORT=$PORT
EX=()
case "$PROJECT" in webkit*) EX=(--exclusive webkit) ;; esac
ARGS=(npx playwright test -c tests-visual/s1.config.ts --project="$PROJECT" --workers=1)
if [ -n "$GREP" ]; then ARGS+=(-g "$GREP"); fi
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 25 -- "${ARGS[@]}" > "$LANE/readings/$TAG.log" 2>&1 || echo "exit $?" >> "$LANE/readings/$TAG.log"
grep -E "^S1 |passed|failed|flaky|skipped|exit [0-9]|REFUSED|refused" "$LANE/readings/$TAG.log" | tail -30 || true
