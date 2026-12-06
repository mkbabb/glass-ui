#!/usr/bin/env bash
# build.sh <tree>...: library build, demo dist build, npm pack --dry-run, in each trees/<tree>,
# to readings/critic-r3/. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
O="$L/readings/critic-r3"
for name in "$@"; do
  T="$L/trees/$name"
  test -d "$T" || { echo "no tree $T"; exit 2; }
  cd "$T" || exit 2
  node node_modules/vite/bin/vite.js build > "$O/build-$name.txt" 2>&1; echo "rc=$?" >> "$O/build-$name.txt"
  node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts > "$O/demo-build-$name.txt" 2>&1; echo "rc=$?" >> "$O/demo-build-$name.txt"
  npm pack --dry-run --ignore-scripts --json > "$O/pack-$name.json" 2> "$O/pack-$name.err"
  echo "$name: lib $(tail -1 "$O/build-$name.txt") demo $(tail -1 "$O/demo-build-$name.txt")"
done
