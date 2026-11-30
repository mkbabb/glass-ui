#!/usr/bin/env bash
# units.sh <tree> <out>: the shipping stack's unit files, one vitest file per guarded light run
# (happy-dom, --maxWorkers=2), then vue-tsc over the library's sources. The files are the ones
# the stack's lanes touch (this patch's frame-cap file; phone-scroll's exit clock, sheet and
# overlay files; the head's sheet files) and the files of the head's newest commit (the
# carousel and the deck's snap), which this patch's spring tokens reach.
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
  tests/components/carousel/contract.test.ts; do
  echo "== $f" >> "$OUT"
  (cd "$TREE" && "$G" --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$f" 2>&1) \
    | grep -E 'Test Files|Tests |FAIL|Error' | head -8 >> "$OUT"
done
echo "== vue-tsc --noEmit -p tsconfig.src.json" >> "$OUT"
(cd "$TREE" && "$G" --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1) \
  | tail -15 >> "$OUT"
echo "vue-tsc exit: ${PIPESTATUS[0]}" >> "$OUT"
