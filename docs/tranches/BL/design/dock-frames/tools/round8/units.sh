#!/usr/bin/env bash
# units.sh <tree> <out>: round 8's copy of round 7's units (tools/round7/units.sh), one vitest file
# per guarded light run (happy-dom, --maxWorkers=2), then vue-tsc over the library's sources. Round 6's
# files, and the files that read this round's four lines: the sortable list, the view transition's
# pair, the scroll cascade's range, the deck's turn, and the spring tokens' gates; and the three
# files the release head's specular commit (697e7b750) changes beside this patch's lines.
set -u
TREE="$(cd "$1" && pwd)"
OUT="$2"
G="$HOME/.claude/guard/guarded"
export GIT_CEILING_DIRECTORIES="$(dirname "$TREE")"
: > "$OUT"
for f in \
  tests/components/custom/dock/useDockSpring.frame-cap.test.ts \
  tests/composables/motion/exit-clock.test.ts \
  tests/components/sheet/sheet-motion.test.ts \
  tests/components/sheet/sheet-reach.test.ts \
  tests/components/sheet/sheet-detents.test.ts \
  tests/components/sheet/sheet-close-rung.test.ts \
  tests/components/sheet/sheet-gesture.test.ts \
  tests/components/_shared/overlay-outside.test.ts \
  tests/components/_shared/root-scroll-lock.test.ts \
  tests/components/deck/snap-travel.test.ts \
  tests/components/deck/contract.test.ts \
  tests/components/carousel/contract.test.ts \
  tests/components/sortable-list/battery.test.ts \
  tests/composables/useViewTransition.test.ts \
  tests/composables/useRouteTransition.test.ts \
  tests/components/custom/dock/GlassDock.vt-names.test.ts \
  tests/components/custom/dock/GlassDock.motion-parity.test.ts \
  tests/styles/dissolve.test.ts \
  tests/styles/spring-authority.test.ts \
  tests/styles/route-motion.test.ts \
  tests/styles/glass-subtlety.test.ts \
  tests/design/drive-tokens.test.ts \
  tests/components/button/Button.test.ts \
  tests/components/easing.contract.test.ts \
  tests/styles/emitted-utility-vars.test.ts; do
  [ -f "$TREE/$f" ] || { echo "== $f (not in this tree)" >> "$OUT"; continue; }
  echo "== $f" >> "$OUT"
  (cd "$TREE" && "$G" --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$f" 2>&1) \
    | grep -E 'Test Files|Tests |FAIL|Error' | head -8 >> "$OUT"
done
echo "== vue-tsc --noEmit -p tsconfig.src.json" >> "$OUT"
(cd "$TREE" && "$G" --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1) \
  | tail -15 >> "$OUT"
echo "vue-tsc exit: ${PIPESTATUS[0]}" >> "$OUT"
