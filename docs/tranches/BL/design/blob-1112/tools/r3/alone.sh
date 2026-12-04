#!/usr/bin/env bash
# alone.sh: each row with only the rows it stacks on, on trees/r3alone (a clone of
# trees/r3base), with the tests the row ships. Resets the clone to the base between
# cases (git -C on its own root, checked first).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees/r3alone
[ -d "$T" ] || bash "$D/tools/r3/tree.sh" r3base r3alone
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T" >&2; exit 9; }
base=$(git -C "$D/trees/r3base" rev-parse HEAD)
run() {
    local name=$1 tests=$2; shift 2
    [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 9
    git -C "$T" reset -q --hard "$base"
    git -C "$T" clean -q -fd -e node_modules
    for p in "$@"; do git -C "$T" apply "$D/row-$p.patch"; done
    local out
    out=$(cd "$T" && node node_modules/vitest/vitest.mjs run $tests --maxWorkers=2 2>&1 | grep -E 'Tests  ' || true)
    echo "$name (rows $*): $out"
}
run 121 tests/components/custom/blob/blob-fission-jitter.test.ts 121
run 209 "tests/composables/glass/webgl/pausedPaint.test.ts tests/composables/glass/webgpu/useWebGPUCanvas.test.ts" 209
run 124 tests/composables/glass/webgl/restorePaint.test.ts 209 124
run 127c tests/composables/glass/webgl/fieldClock.test.ts 209 124 127c
run 127b tests/composables/glass/webgl/revealHold.test.ts 127b
run 127a tests/components/custom/blob/blob-palette-ease.test.ts 127a
run 126b tests/components/custom/blob/blob-fission-count.test.ts 126b
git -C "$T" reset -q --hard "$base"
