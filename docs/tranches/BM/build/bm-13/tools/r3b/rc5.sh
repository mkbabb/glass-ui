#!/usr/bin/env bash
# rc5.sh: on trees b5 and c5 (release/11.2.0 24cb192d1, rc.5 and its ratchet rebind): the
# library build, npm pack --dry-run, and on c5 the field and surface suites. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
O="$L/readings/r3b"
for t in b5 c5; do
  T="$L/trees/$t"; test -d "$T" || { echo "no tree $T"; exit 2; }
  cd "$T" || exit 2
  node node_modules/vite/bin/vite.js build > "$O/build-$t.txt" 2>&1; echo "rc=$?" >> "$O/build-$t.txt"
  npm pack --dry-run --ignore-scripts --json > "$O/pack-$t.json" 2> "$O/pack-$t.err"
  echo "$t: build $(tail -1 "$O/build-$t.txt")"
done
cd "$L/trees/c5" || exit 2
node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=verbose tests/components/fourier-field tests/public-surface.spec.ts > "$O/field-c5.txt" 2>&1
echo "rc=$?" >> "$O/field-c5.txt"
grep -E 'Test Files|Tests |rc=' "$O/field-c5.txt"
