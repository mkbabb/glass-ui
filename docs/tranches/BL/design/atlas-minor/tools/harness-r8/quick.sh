#!/usr/bin/env bash
# quick.sh <tree> <log-tag> [suite...] (round 8 build seat): vue-tsc over tsconfig.src.json and
# the named suites (vitest, two workers) in one tree. Run under the guard.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
D="$ITEM/trees/$1"; TAG="$2"; shift 2
L="$ITEM/tools/logs-r8"
[ -d "$D/.git" ] || { echo "no tree $D" >&2; exit 2; }
cd "$D" && node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json --noEmit > "$L/$TAG-types.log" 2>&1
echo "types $TAG rc=$?"
cd "$D" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" > "$L/$TAG-suites.log" 2>&1
echo "suites $TAG rc=$? $(grep -E '^\s+Tests ' "$L/$TAG-suites.log" | tail -1 | tr -s ' ')"
