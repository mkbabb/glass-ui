#!/usr/bin/env bash
# t1112.sh <out-prefix>: release/11.1.2's head over the ports lane's 11.1.x order (the
# "ports 64a" commit of trees/b1112p), with the nine fix rows and the 127d test in
# LANDING's 11.1.x order; then the rows' shipped tests and npm run typecheck (both
# configs). Every git command names the tree's own root, checked first. Run under the
# guard.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees/b1112p
out=${1:?out prefix}
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T" >&2; exit 9; }
head=$(git -C "$T" log --format=%H --grep='^ports 64a' -1)
[ -n "$head" ]
git -C "$T" reset -q --hard "$head"
git -C "$T" clean -q -fd -e node_modules -e .rel-vite.config.ts
for p in 121 209 124 127c 127b 127a 127d 127d-test 126 126b; do git -C "$T" apply "$D/row-$p.patch"; done
git -C "$T" status --short | wc -l
W=tests/composables/glass/webgl
B=tests/components/custom/blob
( cd "$T" && node node_modules/vitest/vitest.mjs run $B/blob-fission-jitter.test.ts $W/pausedPaint.test.ts tests/composables/glass/webgpu/useWebGPUCanvas.test.ts $W/restorePaint.test.ts $W/fieldClock.test.ts $W/revealHold.test.ts $B/blob-palette-ease.test.ts $B/blob-palette-pause.test.ts $B/blob-surface.test.ts $B/blob-fission-count.test.ts tests/components/fourier-field/fourier-enter.test.ts --maxWorkers=2 > "$out-tests.txt" 2>&1 ) || true
grep -E 'Test Files|Tests  ' "$out-tests.txt"
( cd "$T" && { echo "== src"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit 2>&1 | tail -20; echo "== tests"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json 2>&1 | grep -E 'error TS' | sort | uniq; } > "$out-typecheck.txt" 2>&1 ) || true
cat "$out-typecheck.txt"
