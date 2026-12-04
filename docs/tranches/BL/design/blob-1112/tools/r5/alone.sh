#!/usr/bin/env bash
# alone.sh: each round 5 row with only the rows it stacks on, on trees/r5work reset to the
# 11.2.0 head (its base commit), with the tests the row ships. Then the same tree with
# all four rows and the 127d test, in LANDING's order. Every git command names the
# tree's own root, checked first. Run under the guard (--light).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees/r5work
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T" >&2; exit 9; }
base=$(git -C "$T" log --format=%H --grep='^base 49cc730ea' -1)
[ -n "$base" ]
run() {
    local name=$1 tests=$2; shift 2
    [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 9
    git -C "$T" reset -q --hard "$base"
    git -C "$T" clean -q -fd -e node_modules -e .rel-vite.config.ts
    for p in "$@"; do git -C "$T" apply "$D/row-$p.patch"; done
    local out
    out=$(cd "$T" && node node_modules/vitest/vitest.mjs run $tests --maxWorkers=2 2>&1 | grep -E 'Tests  ' || true)
    echo "$name (rows $*): $out"
}
W=tests/composables/glass/webgl
run 209 "$W/pausedPaint.test.ts tests/composables/glass/webgpu/useWebGPUCanvas.test.ts" 209
run 124 "$W/restorePaint.test.ts" 209 124
run 127c "$W/fieldClock.test.ts" 209 124 127c
run 127a "tests/components/custom/blob/blob-palette-ease.test.ts tests/components/custom/blob/blob-palette-pause.test.ts tests/components/custom/blob/blob-surface.test.ts" 209 127a
run 127d-test "tests/components/fourier-field/fourier-enter.test.ts" 127d-test
run all "$W/pausedPaint.test.ts tests/composables/glass/webgpu/useWebGPUCanvas.test.ts $W/restorePaint.test.ts $W/fieldClock.test.ts tests/components/custom/blob/blob-palette-ease.test.ts tests/components/custom/blob/blob-palette-pause.test.ts tests/components/custom/blob/blob-surface.test.ts tests/components/fourier-field/fourier-enter.test.ts" 209 124 127c 127a 127d-test
git -C "$T" reset -q --hard "$base"
git -C "$T" clean -q -fd -e node_modules -e .rel-vite.config.ts
