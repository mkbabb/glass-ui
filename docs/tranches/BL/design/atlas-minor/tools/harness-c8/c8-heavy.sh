#!/usr/bin/env bash
# c8-heavy.sh (round 8 critic): one heavy run, for one guarded slot: the stack's suites on the phone tree
# (with its exit-clock suite), on round 7's source and on the head, then the four served trees built.
#   ~/.claude/guard/guarded --timeout 45 -- c8-heavy.sh
set -uo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor/tools/harness-c8
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
L="$I/tools/logs-c8"
SKIP_TYPES=1 "$H/c8-units.sh" c8-phone phone2
SKIP_TYPES=1 "$H/c8-units.sh" c8-r7 r7
SKIP_TYPES=1 "$H/c8-units.sh" c8-base base
for t in c8-base c8-r7 c8-cure c8-phone; do
    [ -d "$I/trees/$t/.git" ] || { echo "no tree $t"; continue; }
    "$H/build-tree.sh" "$I/trees/$t" > "$L/build-$t.log" 2>&1
    echo "build $t rc=$? $(date +%T)"
done
