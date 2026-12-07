#!/bin/bash
# units-race.sh: the race row's unit file, green with the row (land3's race commit) and red
# with 63f2dc716's guard and capsule stylesheet put back under the row's test file. Runs in
# the scratch tree under guarded --light; logs in readings/units/.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3
G=/Users/mkbabb/.claude/guard/guarded
test -d "$S/.git"
mkdir -p "$R/readings/units"
cd "$S"
T=tests/components/custom/dock/GlassDock.click-integrity.test.ts
F="src/components/dock/composables/useDockClickIntegrity.ts src/components/dock/styles/capsule.css"
$G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $T > "$R/readings/units/race-green.log" 2>&1 || true
git -C "$S" checkout land2r3 -- $F
$G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $T > "$R/readings/units/race-red.log" 2>&1 || true
git -C "$S" checkout HEAD -- $F
git -C "$S" status --short -- src tests
