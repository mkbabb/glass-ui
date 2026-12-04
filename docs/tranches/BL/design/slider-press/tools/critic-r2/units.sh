#!/usr/bin/env bash
# units.sh: the critic's round 2 unit readings on trees/critic-r2, each vitest run under the
# guard. Checkouts only as git -C <tree>, after the path check; the tree is left on cure.
#   1  press-ink.test.ts on the base (the cure's file over b172fbfed's source)
#   2  press-ink.test.ts and the colour-mix gate on the cure; the gate on the critic's alt
#   3  the slider's unit files on the cure and the base (the round 2 seat's list)
#   4  the two slider browser tests on the cure (Chromium)
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
T=$D/trees/critic-r2
R=$D/readings/critic-r2
G=$HOME/.claude/guard/guarded
PI=tests/components/ui/slider/press-ink.test.ts
GATE=tests/styles/color-mix-endpoints.test.ts
SLIDER=(tests/components/ui/slider tests/components/slider.contract.test.ts tests/components/slider.range-end-ring.test.ts tests/components/slider.stream.test.ts tests/styles/slider-cursor-affordance.test.ts tests/styles/slider-thumb-bg.test.ts tests/styles/glass-subtlety.test.ts tests/styles/no-overshoot-past-panel.test.ts tests/styles/typed-track-seam.test.ts tests/components/a11y/coarse-target.test.ts tests/components/a11y/focus-visible.test.ts tests/gates/orphan-css-partial.test.ts "$GATE")
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
line() { grep -E '^ +(Test Files|Tests) ' "$1" | sed 's/^ *//' | tr '\n' ' '; echo; }
for f in "${SLIDER[@]}"; do [ -e "$T/$f" ] || echo "missing on cure: $f"; done
cd "$T"
trap 'rm -f "$T/$PI.base-copy"; git -C "$T" checkout -q -- . 2>/dev/null || true; git -C "$T" checkout -q cure' EXIT
# 1
git -C "$T" checkout -q base
git -C "$T" show "cure:$PI" > "$T/$PI"
"$G" --light --timeout 10 -- npx vitest run --maxWorkers=2 "$PI" > "$R/u-press-ink-base.txt" 2>&1 || true
rm -f "$T/$PI"
echo "press-ink on base: $(line "$R/u-press-ink-base.txt")"
# 3, base half
"$G" --timeout 15 -- npx vitest run --maxWorkers=2 "${SLIDER[@]}" > "$R/u-base-slider.txt" 2>&1 || true
echo "slider files on base: $(line "$R/u-base-slider.txt")"
# 2 and 3, cure
git -C "$T" checkout -q cure
"$G" --light --timeout 10 -- npx vitest run --maxWorkers=2 "$PI" "$GATE" > "$R/u-press-ink-cure.txt" 2>&1 || true
echo "press-ink and gate on cure: $(line "$R/u-press-ink-cure.txt")"
"$G" --timeout 15 -- npx vitest run --maxWorkers=2 "${SLIDER[@]}" > "$R/u-cure-slider.txt" 2>&1 || true
echo "slider files on cure: $(line "$R/u-cure-slider.txt")"
# 4
"$G" --timeout 15 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2 tests/components/liquid-fill.tint-tween.browser.test.ts tests/components/slider.size-tokens.browser.test.ts > "$R/u-cure-browser.txt" 2>&1 || true
echo "the two slider browser tests on cure: $(line "$R/u-cure-browser.txt")"
# 2, alt
git -C "$T" checkout -q alt
"$G" --light --timeout 10 -- npx vitest run --maxWorkers=2 "$GATE" > "$R/u-gate-alt.txt" 2>&1 || true
echo "gate on alt: $(line "$R/u-gate-alt.txt")"
git -C "$T" checkout -q cure
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "left dirty: $T"; exit 4; }
