#!/usr/bin/env bash
# full.sh <tree>...: the whole unit suite, two workers, in trees/<tree>, to
# readings/r3b/full-<tree>.txt. Run under guarded; dist/ built first.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
for t in "$@"; do
  T="$L/trees/$t"; OUT="$L/readings/r3b/full-$t.txt"
  test -d "$T" || { echo "no tree $T"; exit 2; }
  cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 > "$OUT" 2>&1
  echo "rc=$?" >> "$OUT"
  grep -E 'Test Files|Tests ' "$OUT"
done
