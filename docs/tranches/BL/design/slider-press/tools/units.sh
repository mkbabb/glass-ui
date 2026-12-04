#!/usr/bin/env bash
# units.sh <phase>: the slider press row's unit readings, each vitest run under the guard.
#   red    the cure's press-ink test on the base (b172fbfed): it must fail
#   cure   the slider's unit files and the stylesheet tests that read slider/styles.css
#   browser  the two slider browser tests (Chromium), on the cure
#   suite  the whole unit suite on the cure
# Checkouts only as git -C <tree>, after the path check. Writes readings/u-*.txt.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
T=$D/trees/r1
R=$D/readings
G=$HOME/.claude/guard/guarded
PI=tests/components/ui/slider/press-ink.test.ts
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
UNITS="tests/components/ui/slider tests/components/slider.contract.test.ts tests/components/slider.range-end-ring.test.ts tests/components/slider.stream.test.ts tests/styles/slider-cursor-affordance.test.ts tests/styles/slider-thumb-bg.test.ts tests/styles/glass-subtlety.test.ts tests/styles/no-overshoot-past-panel.test.ts tests/styles/typed-track-seam.test.ts tests/components/a11y/coarse-target.test.ts tests/components/a11y/focus-visible.test.ts tests/gates/orphan-css-partial.test.ts"
line() { grep -E '^ +(Test Files|Tests) ' "$1" | sed 's/^ *//' | tr '\n' ' '; echo; }
cd "$T"
case $1 in
  red)
    git -C "$T" checkout -q base
    git -C "$T" show "cure:$PI" > "$T/$PI"
    "$G" --light --timeout 10 -- npx vitest run --maxWorkers=2 "$PI" > "$R/u-red-base.txt" 2>&1 || true
    rm -f "$T/$PI"
    git -C "$T" checkout -q cure
    [ -z "$(git -C "$T" status --porcelain)" ] || { echo "left dirty: $T"; exit 4; }
    echo "press-ink on base: $(line "$R/u-red-base.txt")" ;;
  cure)
    git -C "$T" checkout -q cure
    # shellcheck disable=SC2086
    "$G" --timeout 20 -- npx vitest run --maxWorkers=2 $UNITS > "$R/u-cure-slider.txt" 2>&1 || true
    echo "slider units on cure: $(line "$R/u-cure-slider.txt")" ;;
  browser)
    git -C "$T" checkout -q cure
    "$G" --timeout 15 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2 tests/components/liquid-fill.tint-tween.browser.test.ts tests/components/slider.size-tokens.browser.test.ts > "$R/u-cure-browser.txt" 2>&1 || true
    echo "browser units on cure: $(line "$R/u-cure-browser.txt")" ;;
  suite)
    git -C "$T" checkout -q cure
    "$G" --timeout 45 -- npx vitest run --maxWorkers=2 > "$R/u-cure-suite.txt" 2>&1 || true
    echo "suite on cure: $(line "$R/u-cure-suite.txt")" ;;
  *) echo "unknown phase $1"; exit 2 ;;
esac
