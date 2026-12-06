#!/usr/bin/env bash
# full.sh <tree>...: the whole unit suite, two workers, with CI's eight docs files present,
# then both typechecks, in trees/<tree>, to readings/critic-r3/. Run under guarded; dist/ built.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
for t in "$@"; do
  T="$L/trees/$t"; OUT="$L/readings/critic-r3/full-$t.txt"
  test -d "$T" || { echo "no tree $T"; exit 2; }
  cd "$T" || exit 2
  node node_modules/vitest/vitest.mjs run --maxWorkers=2 > "$OUT" 2>&1; echo "rc=$?" >> "$OUT"
  node node_modules/vue-tsc/bin/vue-tsc.js --noEmit > "$OUT.tc-root" 2>&1; echo "rc=$?" >> "$OUT.tc-root"
  node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$OUT.tc-test" 2>&1; echo "rc=$?" >> "$OUT.tc-test"
  echo "$t: $(grep -E 'Test Files|Tests ' "$OUT" | tr -s ' ' | tr '\n' ' ') root-tc $(tail -1 "$OUT.tc-root") test-tc $(tail -1 "$OUT.tc-test")"
done
