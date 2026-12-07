#!/bin/bash
# btests.sh <chromium|webkit> <head|base>: the three browser tests the item-70 rows add, in the
# scratch tree, in one engine. "base" puts the two rows' source files back as 63f2dc716 has them
# (branch land2r3), runs the same tests, and restores them from land3f whatever the result. Run
# under batch.sh's step (the seat lock), WebKit only inside guarded --exclusive webkit.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
E=${1:?engine}; W=${2:?head or base}
[ -d "$S/.git" ] || { echo "no scratch tree"; exit 2; }
[ "$(git -C "$S" branch --show-current)" = land3f ] || { echo "scratch tree not on land3f"; exit 2; }
F="tests/styles/dock-static-nested.browser.test.ts tests/components/slider.touch-target.browser.test.ts tests/components/segmented-tabs.caption-floor.browser.test.ts"
SRC="src/components/dock/styles/adaptive-legibility.css src/components/slider/styles.css src/components/slider/Slider.vue"
restore() { git -C "$S" checkout land3f -- $SRC; git -C "$S" status --short -- src; }
if [ "$W" = base ]; then
  trap restore EXIT
  git -C "$S" checkout land2r3 -- $SRC
  git -C "$S" diff --stat land3f -- src
fi
cd "$S" && GLASS_BROWSER=$E node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts \
  --maxWorkers=2 --reporter=verbose $F
