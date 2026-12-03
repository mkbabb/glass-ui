#!/usr/bin/env bash
# unit-r2.sh <tree name under trees/>: the dock's unit suites, the full unit suite (both --maxWorkers=2) and vue-tsc on
# the three configs, on one tree; logs to readings/{unit-dock,unit-full,vue-tsc}-<tree>.log. Call it under the guard.
set -uo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
NAME="$1"; TREE="$HERE/trees/$NAME"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
cd "$TREE" || exit 2
npx vitest run --maxWorkers=2 tests/components/custom/dock > "$HERE/readings/unit-dock-$NAME.log" 2>&1
echo "exit $?" >> "$HERE/readings/unit-dock-$NAME.log"
npx vitest run --maxWorkers=2 > "$HERE/readings/unit-full-$NAME.log" 2>&1
echo "exit $?" >> "$HERE/readings/unit-full-$NAME.log"
: > "$HERE/readings/vue-tsc-$NAME.log"
for cfg in tsconfig.src.json tsconfig.json tsconfig.test.json; do
    echo "## vue-tsc --noEmit -p $cfg ($NAME)" >> "$HERE/readings/vue-tsc-$NAME.log"
    npx vue-tsc --noEmit -p "$cfg" >> "$HERE/readings/vue-tsc-$NAME.log" 2>&1
    echo "exit $?" >> "$HERE/readings/vue-tsc-$NAME.log"
done
