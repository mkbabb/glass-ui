#!/bin/bash
# units.sh: the critic's unit reads in its own tree (trees/c1): the race and Escape unit files
# on the cure, then the cure's test files over the base's source. guarded --light.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/trees/c1
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/critic/r1
G=/Users/mkbabb/.claude/guard/guarded
test -d "$T/.git"
cd "$T"
F="tests/components/custom/dock/GlassDock.click-integrity.test.ts tests/components/_shared/layer-escape.test.ts"
git -C "$T" checkout -q cure
$G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $F > "$R/units-cure.log" 2>&1 || true
git -C "$T" checkout -q base
git -C "$T" checkout cure -- $F
$G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $F > "$R/units-base.log" 2>&1 || true
git -C "$T" checkout base -- tests/components/custom/dock/GlassDock.click-integrity.test.ts
git -C "$T" rm -q --cached tests/components/_shared/layer-escape.test.ts 2>/dev/null || true
rm -f tests/components/_shared/layer-escape.test.ts
git -C "$T" checkout -q cure
git -C "$T" status --short
