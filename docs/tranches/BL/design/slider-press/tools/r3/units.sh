#!/usr/bin/env bash
# units.sh <phase>: the round 3 unit readings on trees/r3, each vitest run under the guard.
#   bite     press-ink.test.ts (the cure's file) on the base, and with the colour-mix gate on
#            the cure
#   slider   the slider's unit files and the stylesheet tests that read slider/styles.css, on
#            the cure and on the base (the base without press-ink.test.ts)
#   browser  the two slider browser tests (Chromium), on the cure and the base
#   tsc      the src and test typechecks on the base and the cure
# Checkouts only as git -C <tree>, after the path check. Writes readings/r3/u-*.txt.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
T=$D/trees/r3
R=$D/readings/r3
G=$HOME/.claude/guard/guarded
PI=tests/components/ui/slider/press-ink.test.ts
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
UNITS="tests/components/ui/slider tests/components/slider.contract.test.ts tests/components/slider.range-end-ring.test.ts tests/components/slider.stream.test.ts tests/styles/slider-cursor-affordance.test.ts tests/styles/slider-thumb-bg.test.ts tests/styles/glass-subtlety.test.ts tests/styles/no-overshoot-past-panel.test.ts tests/styles/typed-track-seam.test.ts tests/styles/color-mix-endpoints.test.ts tests/components/a11y/coarse-target.test.ts tests/components/a11y/focus-visible.test.ts tests/gates/orphan-css-partial.test.ts"
line() { grep -E '^ +(Test Files|Tests) ' "$1" | sed 's/^ *//' | tr '\n' ' '; echo; }
cd "$T"
trap 'rm -f "$T/$PI.base-run" ; git -C "$T" checkout -q cure' EXIT
case $1 in
  bite)
    git -C "$T" checkout -q cure
    "$G" --light --timeout 10 -- npx vitest run --maxWorkers=2 "$PI" tests/styles/color-mix-endpoints.test.ts > "$R/u-press-ink-cure.txt" 2>&1 || true
    echo "press-ink + gate on cure: $(line "$R/u-press-ink-cure.txt")"
    git -C "$T" checkout -q base
    git -C "$T" show "cure:$PI" > "$T/$PI"
    "$G" --light --timeout 10 -- npx vitest run --maxWorkers=2 "$PI" > "$R/u-press-ink-base.txt" 2>&1 || true
    rm -f "$T/$PI"
    echo "press-ink on base: $(line "$R/u-press-ink-base.txt")" ;;
  slider)
    git -C "$T" checkout -q cure
    # shellcheck disable=SC2086
    "$G" --timeout 20 -- npx vitest run --maxWorkers=2 $UNITS > "$R/u-cure-slider.txt" 2>&1 || true
    echo "slider units on cure: $(line "$R/u-cure-slider.txt")"
    git -C "$T" checkout -q base
    # shellcheck disable=SC2086
    "$G" --timeout 20 -- npx vitest run --maxWorkers=2 $UNITS > "$R/u-base-slider.txt" 2>&1 || true
    echo "slider units on base: $(line "$R/u-base-slider.txt")" ;;
  browser)
    for leg in cure base; do
      git -C "$T" checkout -q "$leg"
      "$G" --timeout 15 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2 tests/components/liquid-fill.tint-tween.browser.test.ts tests/components/slider.size-tokens.browser.test.ts > "$R/u-$leg-browser.txt" 2>&1 || true
      echo "browser units on $leg: $(line "$R/u-$leg-browser.txt")"
    done ;;
  tsc)
    for leg in base cure; do
      git -C "$T" checkout -q "$leg"
      "$G" --light --timeout 15 -- npx vue-tsc --noEmit -p tsconfig.test.json > "$R/tsc-test-$leg.txt" 2>&1 || true
      echo "tsc test $leg: $(grep -c 'error TS' "$R/tsc-test-$leg.txt") errors"
      "$G" --light --timeout 15 -- npx vue-tsc --noEmit -p tsconfig.json > "$R/tsc-src-$leg.txt" 2>&1 || true
      echo "tsc src $leg: $(grep -c 'error TS' "$R/tsc-src-$leg.txt") errors"
    done ;;
  *) echo "unknown phase $1"; exit 2 ;;
esac
git -C "$T" checkout -q cure
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "left dirty: $T"; exit 4; }
