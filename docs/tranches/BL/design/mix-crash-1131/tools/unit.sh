#!/usr/bin/env bash
# unit.sh <label>: in the tree as it stands, the source typecheck, the library build (the
# dev-warnings gate reads dist), and the unit tests the row touches or sits beside, two
# workers. Run INSIDE a guarded run.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/t
L=$D/logs
label="$1"
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
cd "$T" || exit 1
echo "$(date '+%F %T') unit $label start" >> "$L/runs.log"
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit --project tsconfig.src.json > "$L/unit.$label.tsc.txt" 2>&1
echo "tsc rc=$?" >> "$L/unit.$label.tsc.txt"
node node_modules/vite/bin/vite.js build --logLevel warn > "$L/unit.$label.build.txt" 2>&1
echo "build rc=$? dist $(du -sh dist 2>/dev/null | cut -f1)" >> "$L/unit.$label.build.txt"
node node_modules/vitest/vitest.mjs run tests/components/custom/dock tests/gates/dev-warnings.test.ts \
  tests/docs/consumer-prose.test.ts tests/styles/color-mix-endpoints.test.ts tests/styles/dock-static-edge.test.ts \
  --maxWorkers=2 > "$L/unit.$label.vitest.txt" 2>&1
echo "vitest rc=$?" >> "$L/unit.$label.vitest.txt"
echo "$(date '+%F %T') unit $label done: $(tail -1 "$L/unit.$label.tsc.txt"), $(tail -1 "$L/unit.$label.build.txt"), $(grep -E '^\s+Tests ' "$L/unit.$label.vitest.txt" | tr -s ' ')" >> "$L/runs.log"
