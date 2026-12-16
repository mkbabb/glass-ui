#!/usr/bin/env bash
# unit.sh <label>: run INSIDE one guarded run. The tests that read the row's two files and
# glass's own color-mix endpoints gate, on trees/c3's working files, vitest's cache in the tree.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/c3
L=$D/critic-r3/logs
label=${1:?label}
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
cd "$T" || exit 1
node node_modules/vitest/vitest.mjs run --config c3.vitest.config.ts \
  tests/docs/consumer-prose.test.ts tests/styles/dock-name-canon.test.ts tests/styles/color-mix-endpoints.test.ts \
  --maxWorkers=2 > "$L/unit.$label.txt" 2>&1
echo "vitest rc=$?" >> "$L/unit.$label.txt"
echo "$(date '+%F %T') unit $label: $(grep -E '^\s+Tests ' "$L/unit.$label.txt" | tr -s ' ')" >> "$L/runs.log"
