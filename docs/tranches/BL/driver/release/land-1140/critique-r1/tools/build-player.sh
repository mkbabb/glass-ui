#!/usr/bin/env bash
# build-player.sh <ref> <label>: the settle player and the motion tokens from the tree at
# <ref> into trees/player/player-<label>.{js,css}; the tree is left back on `land`. Run under
# the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/c-head
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
git -C "$T" checkout -q "$1"
trap 'git -C "$T" checkout -q land' EXIT
cd "$T" && LABEL="$2" node node_modules/vite/bin/vite.js build --config "$L/critique-r1/tools/player/vite.config.mts"
ls -la "$L/trees/player/" | grep "player-$2"
