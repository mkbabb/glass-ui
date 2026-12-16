#!/usr/bin/env bash
# unit-r3.sh <ref> <out-stem>: the unit files this lane's rows touch (as after-gate.sh lists
# them), at <ref> in the lane's one tree, through unit.sh. Run under the guard.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140
"$L/tools/unit.sh" "$1" "$2" tests/components/custom/tabs tests/components/pager-dots tests/components/tooltip.contract.test.ts tests/composables/motion tests/composables/vReveal.test.ts tests/gates tests/styles tests/components/custom/dock/GlassDock.run-mark-pager.test.ts
