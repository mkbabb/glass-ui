#!/usr/bin/env bash
# units.sh <phase>: the round 3 critic's unit readings on trees/critic-r3, each vitest run
# under the guard. Checkouts only as git -C <tree>, after the path check.
#   bite    press-ink.test.ts (the cure's file) on the base; with the colour-mix gate on the cure
#   suite   the whole unit suite on the cure, then on the base
#   browser the two slider browser tests (Chromium) on the cure
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
T=$D/trees/critic-r3
R=$D/readings/critic-r3
G=$HOME/.claude/guard/guarded
PI=tests/components/ui/slider/press-ink.test.ts
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
line() { grep -E '^ +(Test Files|Tests) ' "$1" | sed 's/^ *//' | tr '\n' ' '; echo; }
cd "$T"
trap 'rm -f "$T/$PI.tmp"; git -C "$T" checkout -q -- . 2>/dev/null; git -C "$T" clean -fdq -e node_modules 2>/dev/null; git -C "$T" checkout -q cure' EXIT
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
  suite)
    for leg in cure base; do
      git -C "$T" checkout -q "$leg"
      "$G" --timeout 25 -- npx vitest run --maxWorkers=2 > "$R/u-suite-$leg.txt" 2>&1 || true
      echo "suite on $leg: $(line "$R/u-suite-$leg.txt")"
    done ;;
  browser)
    git -C "$T" checkout -q cure
    "$G" --timeout 15 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2 tests/components/liquid-fill.tint-tween.browser.test.ts tests/components/slider.size-tokens.browser.test.ts > "$R/u-cure-browser.txt" 2>&1 || true
    echo "browser units on cure: $(line "$R/u-cure-browser.txt")" ;;
  *) echo "unknown phase $1"; exit 2 ;;
esac
