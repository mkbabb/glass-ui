#!/usr/bin/env bash
# build-r2.sh: round 2's builds, each from the lane's one tree (git -C, its own root).
#   base: the origin cell's bundle (proof/out/origin-base.js) at the v11.3.0 archive;
#   cure: the demo dist (builds/demo-cure), the witness player (proof/out/player-cure.js)
#         and the origin bundle (proof/out/origin-cure.js) at the cure head.
# The tree is left on `cure`. Run under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
T="$L/trees/t"
test -d "$T/.git" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
VITE="$T/node_modules/vite/bin/vite.js"
git -C "$T" checkout -q base
cd "$T" && LABEL=base node "$VITE" build --config "$L/tools/vite.witness.config.mts" > "$L/readings/origin-build-base.txt" 2>&1 || { tail -20 "$L/readings/origin-build-base.txt"; git -C "$T" checkout -q cure; exit 1; }
git -C "$T" checkout -q cure
"$L/tools/demo-build.sh" cure cure ../../tools/vite.demo.cure.config.mts
cd "$T" && node "$VITE" build --config "$L/tools/vite.player.config.mts" > "$L/readings/player-build.txt" 2>&1 || { tail -20 "$L/readings/player-build.txt"; exit 1; }
cd "$T" && LABEL=cure node "$VITE" build --config "$L/tools/vite.witness.config.mts" > "$L/readings/origin-build-cure.txt" 2>&1 || { tail -20 "$L/readings/origin-build-cure.txt"; exit 1; }
git -C "$T" checkout -q cure
ls -la "$L/proof/out/"
echo "tree on $(git -C "$T" branch --show-current) at $(git -C "$T" log -1 --format=%h)"
