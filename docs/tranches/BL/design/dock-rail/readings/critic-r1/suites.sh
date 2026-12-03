#!/usr/bin/env bash
# suites.sh <tree-dir> <label>: type-checks and the whole unit suite (two workers) of one tree.
set -u
OUT=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail/readings/critic-r1
TREE="$1"; LABEL="$2"
cd "$TREE" || exit 1
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$OUT/$LABEL.tsc-src.txt" 2>&1; echo "tsc-src rc=$?" > "$OUT/$LABEL.rc"
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$OUT/$LABEL.tsc-test.txt" 2>&1; echo "tsc-test rc=$?" >> "$OUT/$LABEL.rc"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$OUT/$LABEL.vitest.json" > "$OUT/$LABEL.vitest.txt" 2>&1; echo "vitest rc=$?" >> "$OUT/$LABEL.rc"
cat "$OUT/$LABEL.rc"
