#!/usr/bin/env bash
# units.sh: the critic's unit readings on trees/critic-r1, each vitest run under the guard.
# Checkouts only as git -C <tree>, after the path check.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
T=$D/trees/critic-r1
R=$D/readings/critic-r1
G=$HOME/.claude/guard/guarded
PI=tests/components/ui/slider/press-ink.test.ts
TT=tests/components/liquid-fill.tint-tween.browser.test.ts
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
line() { grep -E '^ +(Test Files|Tests) ' "$1" | sed 's/^ *//' | tr '\n' ' '; echo; }
cd "$T"
# 1. the new test on the base
git -C "$T" checkout -q base
git -C "$T" show "cure:$PI" > "$T/$PI"
"$G" --light --timeout 10 -- npx vitest run --maxWorkers=2 "$PI" > "$R/u-press-ink-base.txt" 2>&1 || true
rm -f "$T/$PI"
echo "press-ink on base: $(line "$R/u-press-ink-base.txt")"
# 2. the cure's tint browser test on the base (it must hold there too), Chromium
git -C "$T" show "cure:$TT" > "$T/$TT"
"$G" --timeout 15 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2 "$TT" > "$R/u-tint-curetest-on-base.txt" 2>&1 || true
git -C "$T" checkout -q -- "$TT"
echo "cure tint test on base: $(line "$R/u-tint-curetest-on-base.txt")"
# 3. the cure
git -C "$T" checkout -q cure
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "left dirty: $T"; exit 4; }
"$G" --timeout 20 -- npx vitest run --maxWorkers=2 tests/components/ui/slider tests/components/slider.contract.test.ts tests/components/slider.range-end-ring.test.ts tests/components/slider.stream.test.ts tests/styles tests/components/a11y tests/gates/orphan-css-partial.test.ts tests/docs/consumer-prose.test.ts > "$R/u-cure-units.txt" 2>&1 || true
echo "cure units: $(line "$R/u-cure-units.txt")"
"$G" --timeout 15 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2 > "$R/u-cure-browser.txt" 2>&1 || true
echo "cure browser: $(line "$R/u-cure-browser.txt")"
# 4. the base on the same unit set, for the failure names
git -C "$T" checkout -q base
"$G" --timeout 20 -- npx vitest run --maxWorkers=2 tests/components/ui/slider tests/components/slider.contract.test.ts tests/components/slider.range-end-ring.test.ts tests/components/slider.stream.test.ts tests/styles tests/components/a11y tests/gates/orphan-css-partial.test.ts tests/docs/consumer-prose.test.ts > "$R/u-base-units.txt" 2>&1 || true
echo "base units: $(line "$R/u-base-units.txt")"
git -C "$T" checkout -q cure
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "left dirty: $T"; exit 4; }
