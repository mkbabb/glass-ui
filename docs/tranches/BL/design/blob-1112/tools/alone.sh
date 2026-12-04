#!/usr/bin/env bash
# alone.sh: each row with only the rows it stacks on, on a clone of trees/base, with the
# test the row ships. Resets the clone to the base between cases (git -C, its own root).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
B=$D/trees/base
T=$D/trees/alone
[ "$(git -C "$B" rev-parse --show-toplevel)" = "$B" ]
[ -e "$T" ] || git clone -q --no-hardlinks "$B" "$T"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
base=$(git -C "$B" rev-parse HEAD)
run() {
    local name=$1 tests=$2; shift 2
    git -C "$T" reset -q --hard "$base"
    git -C "$T" clean -q -fd -e node_modules
    for p in "$@"; do git -C "$T" apply "$D/row-$p.patch"; done
    local out
    out=$(cd "$T" && node node_modules/vitest/vitest.mjs run $tests --maxWorkers=2 2>&1 | grep -E 'Tests ' || true)
    echo "$name (rows $*): $out"
}
run 121 tests/components/custom/blob/blob-fission-jitter.test.ts 121
run 209 tests/composables/glass/webgl/pausedPaint.test.ts 209
run 124 tests/composables/glass/webgl/restorePaint.test.ts 209 124
run 127c tests/composables/glass/webgl/fieldClock.test.ts 209 124 127c
run 127b tests/composables/glass/webgl/revealHold.test.ts 127b
run 127a tests/components/custom/blob/blob-palette-ease.test.ts 127a
run 126b tests/components/custom/blob/blob-fission-count.test.ts 126b
