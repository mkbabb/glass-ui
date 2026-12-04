#!/usr/bin/env bash
# builds.sh <tree>... (round 9): builds each tree's witness page (build-tree.sh), one after the
# other, for one guarded call. Writes logs-r9/build-<tree>.log and prints one line per tree.
set -uo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
H="$I/tools/harness-r9"; L="$I/tools/logs-r9"
for t in "$@"; do
    [ -d "$I/trees/$t/.git" ] || { echo "no tree $t"; continue; }
    s=$(date +%s)
    "$H/build-tree.sh" "$I/trees/$t" > "$L/build-$t.log" 2>&1
    echo "$(date +%T) built $t rc=$? in $(( $(date +%s) - s ))s"
done
