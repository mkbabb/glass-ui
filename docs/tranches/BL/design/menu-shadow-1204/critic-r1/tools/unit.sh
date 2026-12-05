#!/usr/bin/env bash
# unit.sh <tree> <out-stem>: the happy-dom suites over the surfaces the patch touches,
# two workers, to critic-r1/readings/<out-stem>.txt. Run under guarded. Critic round 1.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
T="$L/trees/$1"; OUT="$L/critic-r1/readings/$2.txt"
test -d "$T" || { echo "no tree $T"; exit 2; }
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
  tests/components/_shared tests/components/menu tests/components/custom/menu \
  tests/components/custom/overlay tests/components/dialog tests/components/sheet \
  tests/components/select tests/components/popover.contract.test.ts \
  tests/components/custom/dock/GlassDock.seat-floats-portal.test.ts \
  tests/components/custom/dock/GlassDock.collapse-closes-overlays.test.ts > "$OUT" 2>&1
rc=$?; echo "rc=$rc" >> "$OUT"; grep -E 'Test Files|Tests ' "$OUT"
