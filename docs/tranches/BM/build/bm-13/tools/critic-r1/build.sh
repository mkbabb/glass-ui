#!/usr/bin/env bash
# build.sh <tree> : vite library build then the demo dist build in trees/<tree>, logs to readings/critic-r1/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
T="$L/trees/$1"; O="$L/readings/critic-r1"
test -d "$T" || { echo "no tree $T"; exit 2; }
cd "$T" || exit 2
node node_modules/vite/bin/vite.js build > "$O/build-$1.txt" 2>&1; echo "rc=$?" >> "$O/build-$1.txt"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts > "$O/demo-build-$1.txt" 2>&1; echo "rc=$?" >> "$O/demo-build-$1.txt"
tail -1 "$O/build-$1.txt"; tail -1 "$O/demo-build-$1.txt"
