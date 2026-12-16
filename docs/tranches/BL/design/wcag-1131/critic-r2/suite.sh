#!/usr/bin/env bash
# suite.sh: the whole unit suite and the source type check on tree c1 at the cure.
# Run INSIDE a guarded run (heavy).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/c1; C=$D/critic-r2; L=$C/logs
[ -d "$T/.git" ] || exit 1
git -C "$T" apply --check -R "$D/cure.patch"
echo "$(date '+%F %T') vitest run --maxWorkers=2 (cure)" >> "$L/runs.log"
(cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default) > "$L/unit.cure.full.txt" 2>&1 || true
echo "$(date '+%F %T') vitest done: $(grep -E '^ +Tests ' "$L/unit.cure.full.txt" | tail -1)" >> "$L/runs.log"
echo "$(date '+%F %T') vue-tsc -p tsconfig.src.json (cure)" >> "$L/runs.log"
(cd "$T" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json) > "$L/tsc.src.cure.txt" 2>&1 && echo "tsc rc=0" >> "$L/tsc.src.cure.txt" || echo "tsc rc=$?" >> "$L/tsc.src.cure.txt"
echo "$(date '+%F %T') tsc: $(tail -1 "$L/tsc.src.cure.txt")" >> "$L/runs.log"
