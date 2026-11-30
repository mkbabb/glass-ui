#!/usr/bin/env bash
# vitest-r4.sh: on round 4's cure tree, the unit-file list of rounds 2 and 3 (the
# critic's record/critic-r3/tools/vitest-pair.sh), then the two files that read what
# round 4 rewords: press.test.ts (the composable whose comment changed) and
# drive-tokens.test.ts (it reads --glass-btn-press-t and needs v11.1.1's
# docs/design/tunable-anim.md, added for the run and removed after). --maxWorkers=2.
# Run under the guard:  ~/.claude/guard/guarded --timeout 30 -- ./vitest-r4.sh
set -u
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular
OUT=$S/record/r4
T=$S/trees/r4-cure
FILES="tests/styles tests/gates tests/components/button tests/components/dock tests/components/ui/toggle-group tests/components/ui/surface tests/components/select tests/components/select.contract.test.ts tests/components/slider.contract.test.ts tests/components/switch.contract.test.ts tests/components/badge.contract.test.ts tests/components/field/forms-seam.test.ts tests/components/sheet/sheet-graded-edge.test.ts tests/components/custom/configurator/Configurator.material.test.ts"
cd "$T" || exit 2
node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$OUT/vitest-cure.json" $FILES > "$OUT/logs/vitest-cure.log" 2>&1
echo "list rc=$?"
mkdir -p docs/design
git -C /Users/mkbabb/Programming/glass-ui show v11.1.1:docs/design/tunable-anim.md > docs/design/tunable-anim.md
node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$OUT/vitest-extra.json" tests/composables/motion/press.test.ts tests/design/drive-tokens.test.ts > "$OUT/logs/vitest-extra.log" 2>&1
echo "extra rc=$?"
rm -rf docs
