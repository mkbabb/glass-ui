#!/bin/bash
# Critic, round 4: the nine files from bl/dock/wi8, and git apply --check of each row in order.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
R=/Users/mkbabb/Programming/glass-ui
T=$D/trees/c4-wi8
test ! -e "$T"; mkdir -p "$T"
echo "wi8 head $(git -C $R rev-parse --short bl/dock/wi8)"
for f in src/components/_shared/overlay/sheet-width.ts src/components/dock/GlassDock.vue src/components/dock/composables/useDockRun.ts src/components/select/SelectContent.vue tests-visual/release-10-1-2.spec.ts tests-visual/release-10-1-2/harness.ts tests-visual/release-10-1-3.spec.ts tests-visual/release-10-1-3/harness.ts tests-visual/release-11-1-1.spec.ts; do
  mkdir -p "$T/$(dirname $f)"; git -C $R show bl/dock/wi8:$f > "$T/$f"
done
git -C "$T" init -q; git -C "$T" add -A; git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm wi8
for r in 1-touch-swipe-on-a-long-run 2-the-open-owns-its-drop 3-a-resting-run-keeps-its-seat 4-the-phone-selects-firm-plate; do
  if git -C "$T" apply --check "$D/rows/$r.patch" 2>/dev/null; then echo "$r: check ok"; git -C "$T" apply "$D/rows/$r.patch"; else echo "$r: FAILS"; git -C "$T" apply --check "$D/rows/$r.patch" 2>&1 | head -2; fi
done
