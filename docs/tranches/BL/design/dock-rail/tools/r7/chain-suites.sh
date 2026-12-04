#!/usr/bin/env bash
# chain-suites.sh: the whole unit suites (type-checks, vitest at two workers, tools/suites.sh) on
# the cure, on the release it is cut over, and on atlas's line with the two ports, each its own
# guarded run, one after another; then the failing names compared (tools/r4/suite-diff.mjs),
# the line's against round 5's run of the line without the ports (readings/suites/o29-base).
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r7
S=$L/readings/suites
G="$HOME/.claude/guard/guarded"
for x in "b7-cure r7-cure" "b7-base r7-base" "b7-o29 r7-o29-ports"; do
    set -- $x
    echo "$(date +%T) suites $1"
    "$G" --timeout 40 -- bash "$L/tools/suites.sh" "$L/trees/$1" "$2"; echo "$2 rc=$?"
done
{
    echo "== the release (a) against the cure (b)"; node "$L/tools/r4/suite-diff.mjs" "$S/r7-base.vitest.json" "$S/r7-cure.vitest.json"
    echo "== atlas's line without the ports (a, round 5's run) against with this round's ports (b)"; node "$L/tools/r4/suite-diff.mjs" "$S/o29-base.vitest.json" "$S/r7-o29-ports.vitest.json"
} > "$R/suite-diff.txt" 2>&1
echo "$(date +%T) done"
