#!/usr/bin/env bash
# full.sh: the whole vitest suite (--maxWorkers=2) on round 4's base and landing trees,
# one guarded run after the other, through tools/critic-r2/full.sh (which excludes the
# copied cells under tests/__bl). A refusal or stop is logged and not retried.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
G=$HOME/.claude/guard/guarded
R=$D/readings/r4
for t in r4base r4next; do
    echo "$t queued $(date '+%H:%M:%S')"
    rc=0
    "$G" --timeout 15 -- bash "$D/tools/critic-r2/full.sh" "$D/trees/$t" "$R/full-$t.txt" || rc=$?
    echo "$t exit $rc at $(date '+%H:%M:%S')"
done
