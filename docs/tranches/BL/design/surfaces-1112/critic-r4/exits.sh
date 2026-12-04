#!/bin/bash
# exits.sh <tree> <project> <port> <tag> <grep>: the release exits spec's cells on one tree and
# project, on a private Vite cache, through the guard. Logs to readings/c4/<tag>.log.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
TREE=$LANE/trees/$1
PROJECT=$2
PORT=$3
TAG=$4
GREP=$5
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache
cp "$P/rel-vite.config.ts" "$TREE/.rel-vite.config.ts"
cp "$P/rel-exits.config.ts" "$TREE/tests-visual/.rel-exits.config.ts"
mkdir -p "$LANE/cache/vite-x$1" "$LANE/readings/c4"
cd "$TREE/tests-visual"
export GLASS_REL_VITE_CACHE="$LANE/cache/vite-x$1" GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT=$PORT GLASS_UI_DEMO_URL="http://localhost:$PORT"
EX=()
case "$PROJECT" in webkit*) EX=(--exclusive webkit) ;; esac
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 40 -- lockf -k "$LANE/cache/.critic4x-$1.lock" npx playwright test -c .rel-exits.config.ts --project="$PROJECT" --workers=1 --retries=0 --reporter=line -g "$GREP" > "$LANE/readings/c4/$TAG.log" 2>&1 || echo "exit $?" >> "$LANE/readings/c4/$TAG.log"
grep -E "passed|failed|flaky|skipped|exit [0-9]|REFUSED|refused" "$LANE/readings/c4/$TAG.log" | tail -6 || true
