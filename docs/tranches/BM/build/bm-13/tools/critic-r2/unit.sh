#!/usr/bin/env bash
# unit.sh <tree>...: the fourier-field suites, the public surface and the gates (two workers),
# then the test typecheck and the root typecheck, to readings/critic-r2/unit-<tree>.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
for name in "$@"; do
  T="$L/trees/$name"; OUT="$L/readings/critic-r2/unit-$name.txt"
  test -d "$T" || { echo "no tree $T"; exit 2; }
  cd "$T" || exit 2
  node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/fourier-field tests/public-surface.spec.ts tests/gates > "$OUT" 2>&1
  echo "rc=$?" >> "$OUT"
  node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$OUT.typecheck" 2>&1; echo "rc=$?" >> "$OUT.typecheck"
  node node_modules/vue-tsc/bin/vue-tsc.js --noEmit > "$OUT.root-typecheck" 2>&1; echo "rc=$?" >> "$OUT.root-typecheck"
  echo "$name: $(grep -E 'Tests +[0-9]' "$OUT" | tail -1) $(tail -1 "$OUT") tc $(tail -1 "$OUT.typecheck") root $(tail -1 "$OUT.root-typecheck")"
done
