#!/usr/bin/env bash
# unit.sh <tree> <out-stem>: the fourier-field suites, the public surface (with the manifest
# and lock agreement), and the gates, two workers, in trees/<tree>, to readings/<out-stem>.txt;
# then the test typecheck. Run under guarded; dist/ built first (the smoke test self-imports it).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
T="$L/trees/$1"; OUT="$L/readings/r3b/$2.txt"
test -d "$T" || { echo "no tree $T"; exit 2; }
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
  tests/components/fourier-field tests/public-surface.spec.ts tests/gates > "$OUT" 2>&1
rc=$?; echo "rc=$rc" >> "$OUT"
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$OUT.typecheck" 2>&1
echo "rc=$?" >> "$OUT.typecheck"
tail -8 "$OUT"; tail -3 "$OUT.typecheck"
