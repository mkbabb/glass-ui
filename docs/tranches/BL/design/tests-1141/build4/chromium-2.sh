#!/bin/bash
# Chromium legs after WebKit call 2, each its own guarded call under the seat lock: the base
# src, the plants, v11.3.1's keyboard readings, the gate and row 4's phone cells on it.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
W="a capture keeps a scrolled run|a resize keeps a run|a run keeps its|after Escape a hover|after a clickless, cancel-less|a focus after a clickless touch press"
ALL=chromium-headless-new,coarse-touch,chromium-headless-new-dark-reduce,coarse-touch-dark-reduce
g() { ~/.claude/guard/guarded --cpu-cores 0 --timeout 30 -- /opt/homebrew/bin/flock $D/build4/seat.lock "$@" || echo "exit $?"; }
g $D/build4/leg.sh b4-base base chromium - $ALL "$W|b4"
g $D/build4/plants.sh chromium - chromium-headless-new,coarse-touch p2e-hand-off-back p2c-drop-reads-as-leave p3g-no-land-rest
g $D/build4/leg.sh b4-1131 v1131 chromium - chromium-headless-new,coarse-touch "b4a"
echo "== head $(date +%T): $(git -C /Users/mkbabb/Programming/glass-ui rev-parse --short release/11.4.0)"
g $D/build4/leg.sh b4-gate gate chromium - $ALL "$W"
g $D/build4/r4leg.sh b4-gate r4gate chromium-phone
# The dock's unit tests and browser tests on the cure; the whole typecheck on the gate.
C=$D/trees/b4-cure
test -d "$C"
~/.claude/guard/guarded --timeout 15 -- /opt/homebrew/bin/flock $D/build4/seat.lock bash -c "cd '$C' && npx vitest run tests/components/custom/dock tests/components/dock tests/components/ui/slider/dock-hold-contract.test.ts tests/components/ui/slider/dock-rest.test.ts --maxWorkers=2" > $D/build4/logs/vitest-dock.cure.txt 2>&1 || echo "vitest exit $?"
for f in run-centre run-press dock-host; do
  ~/.claude/guard/guarded --timeout 15 --cpu-cores 0 -- /opt/homebrew/bin/flock $D/build4/seat.lock bash -c "cd '$C' && npx vitest run --config vitest.browser.config.ts tests/components/custom/dock/$f.browser.test.ts --maxWorkers=2" >> $D/build4/logs/vitest-dock-browser.cure.txt 2>&1 || echo "browser $f exit $?"
done
~/.claude/guard/guarded --light -- bash -c "cd '$D/trees/b4-gate' && npx vue-tsc --noEmit -p tsconfig.src.json && echo 'src typecheck passes' && npx vue-tsc --noEmit && echo 'whole typecheck passes'" > $D/build4/logs/tsc.gate.txt 2>&1 || echo "tsc exit $?"
echo "== chromium-2 done $(date +%T)"
