#!/usr/bin/env bash
# chain-suites.sh: the whole unit suites (type-checks, vitest at two workers) on the cure and
# on atlas's line with both ports, each through the guard and this seat's mutex.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r5"
T="$(cd "$HERE/../../trees" && pwd)"
G="$HOME/.claude/guard/guarded"
{
    "$G" --timeout 40 -- bash "$HERE/seat.sh" bash "$HERE/../suites.sh" "$T/b5-cure" b5-cure; echo "cure rc=$?"
    "$G" --timeout 40 -- bash "$HERE/seat.sh" bash "$HERE/../suites.sh" "$T/b5-o29" b5-o29-ports; echo "o29 rc=$?"
} >> "$R/chain-suites.log" 2>&1
echo "$(date +%H:%M:%S) done" >> "$R/chain-suites.log"
