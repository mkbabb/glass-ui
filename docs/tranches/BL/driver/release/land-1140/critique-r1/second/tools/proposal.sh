#!/bin/bash
# proposal.sh: the earlier critic's trial (critique-r1/critic-trial.patch) with this critic's two
# unit witnesses (second/witness.patch), as one patch on the head (critique-r1/critic-r1.patch),
# then the type check of sources and tests and the unit files those three parts touch, on
# trees/c-head. The tree is left on land, clean.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
C=$L/trees/c-head
K=$L/critique-r1
S=$K/second
R=$S/readings
[ -d "$C/.git" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
[ -z "$(git -C "$C" status --porcelain --untracked-files=no)" ]
back() { git -C "$C" checkout -q -- . ; git -C "$C" checkout -q land; }
trap back EXIT
git -C "$C" checkout -q land
git -C "$C" apply "$K/critic-trial.patch"
git -C "$C" apply "$S/witness.patch"
git -C "$C" diff > "$K/critic-r1.patch"
echo "critic-r1.patch $(shasum -a 256 "$K/critic-r1.patch" | cut -c1-16) $(git -C "$C" diff --stat | tail -1)"
bash "$K/tools/overlay.sh" on
cd "$C"
set +e
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit > "$R/proposal-typecheck.txt" 2>&1; echo "src=$?" >> "$R/proposal-typecheck.txt"
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json >> "$R/proposal-typecheck.txt" 2>&1; echo "tests=$?" >> "$R/proposal-typecheck.txt"
git -C "$C" checkout -q -- tsconfig.json
node node_modules/vitest/vitest.mjs run --config "$K/tools/vitest.unit.config.mts" --maxWorkers=2 --reporter=dot tests/components/deck/snap-travel.test.ts tests/composables/motion/playSpring.test.ts tests/components/ui/slider/expand.test.ts > "$R/proposal-unit.txt" 2>&1; echo "rc=$?" >> "$R/proposal-unit.txt"
set -e
tail -3 "$R/proposal-typecheck.txt"; grep -E "Test Files|Tests |rc=" "$R/proposal-unit.txt"
