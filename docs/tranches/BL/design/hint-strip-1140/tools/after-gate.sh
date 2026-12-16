#!/usr/bin/env bash
# after-gate.sh: the unit files this lane's rows touch on the gate, then the two new unit
# files there, verbose. One tree. Run under the guard.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140
F="tests/components/custom/tabs tests/components/pager-dots tests/components/tooltip.contract.test.ts tests/composables/motion tests/composables/vReveal.test.ts tests/gates tests/styles tests/components/custom/dock/GlassDock.run-mark-pager.test.ts"
"$L/tools/unit.sh" gate unit-gate $F
cd "$L/trees/t" || exit 2
node node_modules/vitest/vitest.mjs run --config "$L/tools/vitest.stack.config.mts" --maxWorkers=2 --reporter=verbose tests/components/custom/tabs/useStripOverflow.test.ts tests/composables/motion/useSelectionGroup.reveal.test.ts > "$L/readings/unit-gate-new.txt" 2>&1
echo "rc=$?" >> "$L/readings/unit-gate-new.txt"
git -C "$L/trees/t" checkout -q cure
