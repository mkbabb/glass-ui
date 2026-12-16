#!/usr/bin/env bash
# unit.sh <ref> <out-stem> <files...>: vitest on trees/crit3 at <ref>, two workers, into
# critique-r3/readings/unit-<out-stem>.txt. Run under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
L="$(cd "$HERE/../.." && pwd)"
T="$L/trees/crit3"
[ -d "$T/.git" ] || exit 2
REF="$1"; OUT="$2"; shift 2
git -C "$T" checkout -q "$REF"
cd "$T" && node node_modules/vitest/vitest.mjs run --config "$HERE/vitest.stack.mts" --maxWorkers=2 "$@" > "$L/critique-r3/readings/unit-$OUT.txt" 2>&1 || true
git -C "$T" checkout -q cure
tail -6 "$L/critique-r3/readings/unit-$OUT.txt"
