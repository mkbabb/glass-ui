#!/usr/bin/env bash
# unit.sh <tree> <log> <test files...>: guarded light vitest in a tree, two workers.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
T="$L/trees/$1"; LOG="$2"; shift 2
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
~/.claude/guard/guarded --light --timeout ${UNIT_MIN:-15} -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $*" > "$LOG" 2>&1
rc=$?
grep -E "Test Files|Tests  |FAIL|✗|×" "$LOG" | grep -v ARMED | head -30
echo "rc=$rc"
