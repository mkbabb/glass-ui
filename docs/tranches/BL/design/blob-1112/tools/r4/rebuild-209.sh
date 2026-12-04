#!/usr/bin/env bash
# rebuild-209.sh: resets trees/r4next to its base and lays the rows down as commits:
# row-209 (round 3's patch with K1's cure and its cells, from the saved files), row-124,
# row-127c; then applies row-127a to the index for its round 4 changes. Every git
# command names the tree's own root, checked first.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees/r4next
S=${1:?saved files dir}
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T" >&2; exit 9; }
base=$(git -C "$T" log --format=%H --grep='^base f9115f69a' -1)
[ -n "$base" ]
git -C "$T" reset -q --hard "$base"
git -C "$T" clean -q -fd -e node_modules -e .rel-vite.config.ts
c() { git -C "$T" -c user.email=seat@local -c user.name=seat commit -q -m "$1"; }
git -C "$T" apply --index "$D/row-209.patch"
cp "$S/useGpuSubstrate.ts" "$T/src/composables/glass/webgpu/useGpuSubstrate.ts"
cp "$S/useWebGPUCanvas.test.ts" "$T/tests/composables/glass/webgpu/useWebGPUCanvas.test.ts"
git -C "$T" add src/composables/glass/webgpu/useGpuSubstrate.ts tests/composables/glass/webgpu/useWebGPUCanvas.test.ts
c row-209
git -C "$T" apply --index "$D/row-124.patch"; c row-124
git -C "$T" apply --index "$D/row-127c.patch"; c row-127c
git -C "$T" apply --index "$D/row-127a.patch"
git -C "$T" log --oneline
git -C "$T" status --short
