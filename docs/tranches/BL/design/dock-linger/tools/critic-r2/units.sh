#!/usr/bin/env bash
# units.sh <tree> <log> [extra test files...]: the dock folder, the build's neighbours (less
# drive-tokens, which reads docs/), public-surface.spec.ts, and any extra files; vitest with
# two workers. Run under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
TREE="$1"; LOG="$2"; shift 2
test -d "$TREE/src"
N=()
while IFS= read -r f; do N+=("$f"); done < <(grep -v drive-tokens "$L/tools/r2/neighbours.txt")
cd "$TREE" && node node_modules/vitest/vitest.mjs run tests/components/custom/dock "${N[@]}" tests/public-surface.spec.ts "$@" --maxWorkers=2 > "$LOG" 2>&1 || true
sed 's/\x1b\[[0-9;]*m//g' "$LOG" | grep -E '^ FAIL|Test Files|Tests |✗|×' | head -40
