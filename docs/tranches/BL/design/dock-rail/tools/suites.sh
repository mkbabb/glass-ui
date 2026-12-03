#!/usr/bin/env bash
# suites.sh <tree-dir> <label>: the tree's type-checks (src and test configs) and its whole
# unit suite (vitest, two workers), each to readings/suites/<label>.*; never stops on a
# failure, so every reading is taken.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
OUT="$HERE/../readings/suites"
mkdir -p "$OUT"
cd "$TREE" || exit 1
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$OUT/$2.tsc-src.txt" 2>&1; echo "tsc-src rc=$?" > "$OUT/$2.rc"
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$OUT/$2.tsc-test.txt" 2>&1; echo "tsc-test rc=$?" >> "$OUT/$2.rc"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$OUT/$2.vitest.json" > "$OUT/$2.vitest.txt" 2>&1; echo "vitest rc=$?" >> "$OUT/$2.rc"
cat "$OUT/$2.rc"
