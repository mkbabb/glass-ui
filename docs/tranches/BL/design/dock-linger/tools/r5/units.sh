#!/usr/bin/env bash
# units.sh <tree> <log> <rule|dock> (round 5, the round-4 critic's): vitest with two workers in <tree>. "rule" runs the rule
# file alone; "dock" runs the dock folder and the 18 neighbours that mount a dock or import
# its modules (tools/r2/neighbours.txt less drive-tokens, which reads docs/). Run under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
TREE="$1"; LOG="$2"; WHAT="$3"
test -d "$TREE/src"; test -L "$TREE/node_modules"
A=(tests/components/custom/dock/GlassDock.linger.test.ts)
if [ "$WHAT" = dock ]; then
    A=(tests/components/custom/dock)
    while IFS= read -r f; do A+=("$f"); done < <(grep -v drive-tokens "$L/tools/r2/neighbours.txt")
fi
cd "$TREE" && node node_modules/vitest/vitest.mjs run "${A[@]}" --maxWorkers=2 > "$LOG" 2>&1 || true
sed 's/\x1b\[[0-9;]*m//g' "$LOG" | grep -E '^ FAIL|Test Files|Tests |  ×' | head -40
