#!/bin/bash
# light.sh <tree> <tag> -- <cmd...>: one light run in a tree through the guard, logged to readings/c2/<tag>.log.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
T=$L/trees/$1
TAG=$2
shift 3
test -d "$T"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
cd "$T"
~/.claude/guard/guarded --light --timeout 15 -- "$@" > "$L/readings/c2/$TAG.log" 2>&1 || echo "exit $?" >> "$L/readings/c2/$TAG.log"
grep -E "Test Files|Tests |error TS|exit [0-9]|FAIL|REFUSED" "$L/readings/c2/$TAG.log" | head -30 || true
