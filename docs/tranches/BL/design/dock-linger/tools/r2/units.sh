#!/usr/bin/env bash
# units.sh <tree> <log> [dock]: the unit files outside the dock folder that mount a dock
# or import its modules (tools/r2/neighbours.txt, less drive-tokens, which reads docs/,
# left out of the archive), with the dock folder too when the third argument is "dock".
# Run under guarded; vitest with two workers.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
TREE="$1"; LOG="$2"
test -d "$TREE/src"
N=()
while IFS= read -r f; do N+=("$f"); done < <(grep -v drive-tokens "$L/tools/r2/neighbours.txt")
D=()
[ "${3:-}" = "dock" ] && D=(tests/components/custom/dock)
cd "$TREE" && node node_modules/vitest/vitest.mjs run ${D[@]+"${D[@]}"} "${N[@]}" --maxWorkers=2 > "$LOG" 2>&1 || true
sed 's/\x1b\[[0-9;]*m//g' "$LOG" | grep -E '^ FAIL|Test Files|Tests ' | head -20
