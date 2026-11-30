#!/usr/bin/env bash
# one.sh <tree> <log-tag> <suite> (round 8 build seat): one unit file in one tree, vitest with
# two workers, for a `guarded --light` call (a single unit file). `types` as the suite runs
# vue-tsc over tsconfig.src.json instead.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
D="$ITEM/trees/$1"; TAG="$2"; S="$3"
L="$ITEM/tools/logs-r8"
[ -d "$D/.git" ] || { echo "no tree $D" >&2; exit 2; }
if [ "$S" = types ]; then
    cd "$D" && node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json --noEmit > "$L/$TAG.log" 2>&1
    echo "types $1 rc=$?"
    exit 0
fi
cd "$D" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$S" > "$L/$TAG.log" 2>&1
rc=$?
echo "$1 $S rc=$rc $(grep -E '^\s+Tests ' "$L/$TAG.log" | tail -1 | tr -s ' ')"
