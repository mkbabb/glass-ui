#!/usr/bin/env bash
# units-r6.sh <ref>...: the slider's unit files and the files that reach the Slider, on two
# workers, at each ref in the lane's tree (tools/unit.sh), into readings/r6-unit-*.txt. The
# tree goes back to `cure4`. Run under the guard.
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140 || exit 2
SL="tests/components/ui/slider tests/components/slider.stream.test.ts tests/components/slider.contract.test.ts tests/components/slider.range-end-ring.test.ts"
RE="tests/components/a11y/coarse-target.test.ts tests/components/a11y/focus-visible.test.ts tests/components/sheet/sheet-detents.test.ts tests/gates/orphan-css-partial.test.ts tests/styles/focus-veil.test.ts tests/styles/slider-cursor-affordance.test.ts tests/styles/slider-thumb-bg.test.ts tests/styles/track-well-fold.test.ts tests/styles/typed-track-seam.test.ts tests/gates/boot-graph.test.ts tests/gates/dev-warnings.test.ts tests/public-surface.spec.ts"
for ref in "$@"; do
  echo "== $ref slider"; bash tools/unit.sh "$ref" "r6-unit-slider-$ref" $SL | grep -E "Test Files|Tests |rc="
  echo "== $ref reach"; bash tools/unit.sh "$ref" "r6-unit-reach-$ref" $RE | grep -E "Test Files|Tests |rc="
done
git -C /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/trees/t checkout -q cure4
