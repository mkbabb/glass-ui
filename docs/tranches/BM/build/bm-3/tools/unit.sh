#!/usr/bin/env bash
# unit.sh <ref> <out-stem> [config]: check out <ref> in the lane's one tree (git -C, the tree's
# own root), run the whole unit suite on two workers (the tree's own vitest config, or
# [config], such as tools/vitest.cure.config.mts, which resolves keyframes.js 6.6.1), and
# write readings/<out-stem>.txt and a JSON report. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
T="$L/trees/t"
test -d "$T/.git" || { echo "no tree $T"; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root"; exit 2; }
git -C "$T" checkout -q "$1" || exit 2
cd "$T" || exit 2
CFG=()
[ -n "${3:-}" ] && CFG=(--config "$3")
node node_modules/vitest/vitest.mjs run "${CFG[@]}" --maxWorkers=2 --reporter=dot --reporter=json --outputFile="$L/readings/$2.json" > "$L/readings/$2.txt" 2>&1
echo "rc=$?" >> "$L/readings/$2.txt"
tail -6 "$L/readings/$2.txt"
