#!/usr/bin/env bash
# edges.sh <tree>...: copy k4-edges.test.ts into each tree's dock tests, run it with two
# workers to readings/critic-r4/unit-edges-<tree>.log, then remove the copy. Run under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
for N in "$@"; do
  T=$L/trees/$N
  test -d "$T/src"; test -L "$T/node_modules"
  D=$T/tests/components/custom/dock
  cp "$L/tools/critic-r4/k4-edges.test.ts" "$D/k4-edges.test.ts"
  (cd "$T" && node node_modules/vitest/vitest.mjs run tests/components/custom/dock/k4-edges.test.ts --maxWorkers=2 --reporter=verbose > "$L/readings/critic-r4/unit-edges-$N.log" 2>&1) || true
  rm -f "$D/k4-edges.test.ts"
  echo "== $N"; sed 's/\x1b\[[0-9;]*m//g' "$L/readings/critic-r4/unit-edges-$N.log" | rg '^\s+(✓|×)|Tests ' || true
done
