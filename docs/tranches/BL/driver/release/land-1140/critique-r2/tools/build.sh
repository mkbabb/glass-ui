#!/usr/bin/env bash
# build.sh <ref> <label>: the critic's round 2 artefacts from trees/c2 at <ref> (cur: the head;
# r1src: the head with the three cures' src reversed): the settle player into
# trees/c2-out/player-<label>.{js,css}, and BM-5's witness page (with the critic's fixtures)
# into trees/c2-out/harness-<label>. The tree is left back on `land`. Run under the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/c2; C=$L/critique-r2/tools
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
git -C "$T" checkout -q "refs/tags/$1"
trap 'git -C "$T" checkout -q land' EXIT
mkdir -p "$L/trees/c2-out"
cd "$T" && LABEL="$2" node node_modules/vite/bin/vite.js build --config "$C/player/vite.config.mts"
cd "$C/bm5" && HARNESS_OUT="$L/trees/c2-out/harness-$2" HARNESS_MINIFY=0 /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config vite.config.mjs
echo "built $1 -> $2 at $(git -C "$T" rev-parse --short HEAD)"
