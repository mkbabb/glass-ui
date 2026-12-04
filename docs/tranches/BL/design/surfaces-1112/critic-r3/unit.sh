#!/bin/bash
# unit.sh <tree> <tag> <test path in the tree>...: vitest in a tree through the guard, logged to readings/c3/<tag>.log.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
T=$L/trees/$1
TAG=$2
shift 2
test -d "$T"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
cd "$T"
~/.claude/guard/guarded --light --timeout 15 -- npx vitest run "$@" --maxWorkers=2 > "$L/readings/c3/$TAG.log" 2>&1 || echo "exit $?" >> "$L/readings/c3/$TAG.log"
grep -E "Tests |Test Files|exit [0-9]|REFUSED" "$L/readings/c3/$TAG.log" | head -10 || true
