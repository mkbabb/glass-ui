#!/usr/bin/env bash
# units.sh <tree> <out>: the files this round's two changed files and the frame clock touch, one
# vitest file per guarded light run (happy-dom, --maxWorkers=2), then vue-tsc over the sources.
set -u
TREE="$(cd "$1" && pwd)"
OUT="$2"
G="$HOME/.claude/guard/guarded"
export GIT_CEILING_DIRECTORIES="$(dirname "$TREE")"
: > "$OUT"
for f in \
  tests/styles/spring-authority.test.ts \
  tests/styles/route-motion.test.ts \
  tests/styles/glass-subtlety.test.ts \
  tests/components/custom/dock/useDockSpring.frame-cap.test.ts \
  tests/components/sortable-list/battery.test.ts \
  tests/composables/useViewTransition.test.ts \
  tests/composables/motion/exit-clock.test.ts \
  tests/design/drive-tokens.test.ts; do
  [ -f "$TREE/$f" ] || { echo "== $f (not in this tree)" >> "$OUT"; continue; }
  echo "== $f" >> "$OUT"
  (cd "$TREE" && "$G" --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$f" 2>&1) \
    | grep -E 'Test Files|Tests |FAIL|Error' | head -8 >> "$OUT"
done
echo "== vue-tsc --noEmit -p tsconfig.src.json" >> "$OUT"
(cd "$TREE" && "$G" --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1) | tail -5 >> "$OUT"
echo "vue-tsc exit: ${PIPESTATUS[0]}" >> "$OUT"
