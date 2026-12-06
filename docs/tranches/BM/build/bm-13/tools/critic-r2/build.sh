#!/usr/bin/env bash
# build.sh <tree>...: library build, then demo dist build, logged to readings/critic-r2/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
for name in "$@"; do
  T="$L/trees/$name"; O="$L/readings/critic-r2"
  test -d "$T" || { echo "no tree $T"; exit 2; }
  cd "$T" || exit 2
  node node_modules/vite/bin/vite.js build > "$O/build-$name.txt" 2>&1; echo "rc=$?" >> "$O/build-$name.txt"
  node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts > "$O/demo-build-$name.txt" 2>&1; echo "rc=$?" >> "$O/demo-build-$name.txt"
  echo "$name: $(tail -1 "$O/build-$name.txt") $(tail -1 "$O/demo-build-$name.txt")"
done
