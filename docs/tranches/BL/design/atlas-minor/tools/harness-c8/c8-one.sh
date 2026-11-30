#!/usr/bin/env bash
# c8-one.sh <tree> <tag> <suite> (round 8 critic): one unit file in one tree, vitest with two workers, for
# a `guarded --light` call. Writes logs-c8/<tag>.log and prints one line.
set -uo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
D="$I/trees/$1"; L="$I/tools/logs-c8"
[ -d "$D/.git" ] || { echo "no tree $D" >&2; exit 2; }
cd "$D" || exit 2
node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$3" > "$L/$2.log" 2>&1
echo "$1 $3 rc=$? $(grep -E '^\s+Tests ' "$L/$2.log" | tail -1 | tr -s ' ')"
