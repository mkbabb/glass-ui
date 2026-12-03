#!/usr/bin/env bash
# chain-suites.sh: after the WebKit chain ends, the whole unit suites (type-checks, vitest at two
# workers) on the cure and on the release it is cut over, each through the guard and this seat's
# mutex.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r6
G="$HOME/.claude/guard/guarded"
until grep -q '^rc=[0-9]* [0-9:]*$' "$R/chain-webkit.log" 2>/dev/null; do sleep 15; done
{
    "$G" --timeout 30 -- bash "$L/tools/r6/seat.sh" bash "$L/tools/suites.sh" "$L/trees/b6-cure" r6-cure; echo "cure rc=$?"
    "$G" --timeout 30 -- bash "$L/tools/r6/seat.sh" bash "$L/tools/suites.sh" "$L/trees/b6-base" r6-base; echo "base rc=$?"
} >> "$R/chain-suites.log" 2>&1
echo "$(date +%H:%M:%S) done" >> "$R/chain-suites.log"
