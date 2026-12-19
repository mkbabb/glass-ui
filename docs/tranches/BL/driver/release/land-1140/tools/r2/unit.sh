#!/usr/bin/env bash
# unit.sh: the two unit witnesses of round 2's cures (the deck's double press, the reduced
# fade stopped off the page), on the cures (`land`) and on the head the critic read (r1head)
# with the cures' two test files put in. The tree is left back on `land`, clean. Run under the
# guard (--light).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/t; O=$L/readings/r2/unit.txt
FILES=(tests/components/deck/snap-travel.test.ts tests/composables/motion/playSpring.test.ts)
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
test -z "$(git -C "$T" status --porcelain --untracked-files=no)"
run() { (cd "$T" && node node_modules/vitest/vitest.mjs run --config "$L/tools/vitest.land.config.mts" --maxWorkers=2 "${FILES[@]}" 2>&1 | grep -E "✓|×|Test Files|Tests |AssertionError|FAIL" | grep -vE "^\s+✓" ) >> "$O" || true; }
: > "$O"
echo "== land $(git -C "$T" rev-parse --short HEAD)" >> "$O"; run
trap 'git -C "$T" reset -q --hard; git -C "$T" checkout -q land' EXIT
git -C "$T" checkout -q r1head
git -C "$T" checkout -q land -- "${FILES[@]}"
echo "== r1head $(git -C "$T" rev-parse --short HEAD) with the cures' two test files" >> "$O"; run
cat "$O"
