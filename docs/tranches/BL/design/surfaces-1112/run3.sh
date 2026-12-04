#!/bin/bash
# run3.sh <tree> <project> <port> <tag> [grep]: round 2's second pass: the seat's cells (rounds 1 and 2, r3) and
# the critic's (critic-r1), one project, through the guard. Logs to readings/r3/<tag>.log.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
TREE=$LANE/trees/$1
PROJECT=$2
PORT=$3
TAG=$4
GREP=${5:-}
test -d "$TREE"
test "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE"
mkdir -p "$TREE/tests-visual/surfaces" "$TREE/tests-visual/critic" "$LANE/readings/r3" "$LANE/cache/vite-$1"
tpl="$TREE/tests-visual/release-11-1-1/sheet-harness.html"
for page in ha-sheet shadow-modal sheet-tap reads r2 r3; do
    cp "$LANE/harness/$page.ts" "$LANE/harness/$page.spec.ts" "$TREE/tests-visual/surfaces/"
    sed "s/sheet-harness.ts/$page.ts/" "$tpl" > "$TREE/tests-visual/surfaces/$page.html"
done
cp "$LANE/critic-r1/c1.ts" "$LANE/critic-r1/c1.spec.ts" "$TREE/tests-visual/critic/"
sed "s/sheet-harness.ts/c1.ts/" "$tpl" > "$TREE/tests-visual/critic/c1.html"
cp "$LANE/harness/ha-sheet.ts" "$TREE/tests-visual/critic/ha-sheet.ts"
sed "s/sheet-harness.ts/ha-sheet.ts/" "$tpl" > "$TREE/tests-visual/critic/ha-sheet.html"
cp "$LANE/harness/r2.config.ts" "$TREE/tests-visual/r2.config.ts"
cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$TREE/.rel-vite.config.ts"
cd "$TREE"
export GLASS_REL_VITE_CACHE="$LANE/cache/vite-$1"
export GLASS_UI_DEMO_PORT=$PORT
EX=()
case "$PROJECT" in webkit*) EX=(--exclusive webkit) ;; esac
# One heavy run of this seat at a time: the seat lock is taken inside the guard, after any
# WebKit lock, so a run waiting on the WebKit lock holds nothing of this seat.
ARGS=(lockf -k "$LANE/cache/.seat.lock" npx playwright test -c tests-visual/r2.config.ts --project="$PROJECT" --workers=1 --reporter=line)
if [ -n "$GREP" ]; then ARGS+=(-g "$GREP"); fi
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 25 -- "${ARGS[@]}" > "$LANE/readings/r3/$TAG.log" 2>&1 || echo "exit $?" >> "$LANE/readings/r3/$TAG.log"
grep -E "passed|failed|flaky|exit [0-9]|REFUSED|refused" "$LANE/readings/r3/$TAG.log" | tail -6 || true
