#!/usr/bin/env bash
# The Slider's browser unit files on the round-4 cure (branch cure4), one engine per run:
# chromium reads all four; webkit reads the two that take GLASS_BROWSER. One file at a time.
# Usage: guarded --timeout 20 -- bash units-browser.sh chromium
#        guarded --exclusive webkit --timeout 20 -- bash units-browser.sh webkit
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5
T="$LANE/trees/v1130"
engine="$1"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --abbrev-ref HEAD)" = cure4 ] || { echo "tree not on cure4" >&2; exit 3; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "tree not clean" >&2; exit 3; }
files=(tests/components/slider.touch-target.browser.test.ts tests/components/_shared/shadow-root.browser.test.ts)
[ "$engine" = chromium ] && files+=(tests/components/slider.size-tokens.browser.test.ts tests/components/liquid-fill.tint-tween.browser.test.ts)
out="$LANE/witness/results/units-browser-$engine.log"
: > "$out"
cd "$T"
for f in "${files[@]}"; do
    echo "== $f ($engine)" | tee -a "$out"
    GLASS_BROWSER="$engine" ./node_modules/.bin/vitest run --config vitest.browser.config.ts --no-file-parallelism "$f" >> "$out" 2>&1 || echo "FAILED $f" | tee -a "$out"
    grep -E "^ +Tests " "$out" | tail -1
done
