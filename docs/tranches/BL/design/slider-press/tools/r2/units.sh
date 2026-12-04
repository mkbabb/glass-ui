#!/usr/bin/env bash
# units.sh <phase>: the round 2 unit readings on trees/r2, each vitest run under the guard.
#   slider   the slider's unit files and the stylesheet tests that read slider/styles.css, on
#            the cure and on the base (the base without press-ink.test.ts)
#   browser  the two slider browser tests (Chromium), on the cure
#   tsc      the test typecheck (tsconfig.test.json) on the base and the cure
# Checkouts only as git -C <tree>, after the path check. Writes readings/r2/u-*.txt.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
T=$D/trees/r2
R=$D/readings/r2
G=$HOME/.claude/guard/guarded
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
UNITS="tests/components/ui/slider tests/components/slider.contract.test.ts tests/components/slider.range-end-ring.test.ts tests/components/slider.stream.test.ts tests/styles/slider-cursor-affordance.test.ts tests/styles/slider-thumb-bg.test.ts tests/styles/glass-subtlety.test.ts tests/styles/no-overshoot-past-panel.test.ts tests/styles/typed-track-seam.test.ts tests/components/a11y/coarse-target.test.ts tests/components/a11y/focus-visible.test.ts tests/gates/orphan-css-partial.test.ts"
line() { grep -E '^ +(Test Files|Tests) ' "$1" | sed 's/^ *//' | tr '\n' ' '; echo; }
cd "$T"
case $1 in
  slider)
    git -C "$T" checkout -q cure
    # shellcheck disable=SC2086
    "$G" --timeout 20 -- npx vitest run --maxWorkers=2 $UNITS > "$R/u-cure-slider.txt" 2>&1 || true
    echo "slider units on cure: $(line "$R/u-cure-slider.txt")"
    git -C "$T" checkout -q base
    # shellcheck disable=SC2086
    "$G" --timeout 20 -- npx vitest run --maxWorkers=2 $UNITS > "$R/u-base-slider.txt" 2>&1 || true
    git -C "$T" checkout -q cure
    echo "slider units on base: $(line "$R/u-base-slider.txt")" ;;
  browser)
    git -C "$T" checkout -q cure
    "$G" --timeout 15 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2 tests/components/liquid-fill.tint-tween.browser.test.ts tests/components/slider.size-tokens.browser.test.ts > "$R/u-cure-browser.txt" 2>&1 || true
    echo "browser units on cure: $(line "$R/u-cure-browser.txt")" ;;
  tsc)
    for leg in base cure; do
      git -C "$T" checkout -q "$leg"
      "$G" --light --timeout 15 -- npx vue-tsc --noEmit -p tsconfig.test.json > "$R/tsc-test-$leg.txt" 2>&1 || true
      echo "tsc test $leg: $(grep -c 'error TS' "$R/tsc-test-$leg.txt") errors"
      "$G" --light --timeout 15 -- npx vue-tsc --noEmit -p tsconfig.json > "$R/tsc-src-$leg.txt" 2>&1 || true
      echo "tsc src $leg: $(grep -c 'error TS' "$R/tsc-src-$leg.txt") errors"
    done
    git -C "$T" checkout -q cure ;;
  *) echo "unknown phase $1"; exit 2 ;;
esac
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "left dirty: $T"; exit 4; }
