#!/usr/bin/env bash
# unit.sh <tree> <out-stem>: the happy-dom suites over what the patch touches (menu,
# popover, dialog, sheet, select, the overlay helpers, the gates), two workers, in
# trees/<tree>, to readings/<out-stem>.txt. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
T="$L/trees/$1"; OUT="$L/readings/$2.txt"
test -d "$T" || { echo "no tree $T"; exit 2; }
[ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
  tests/components/_shared tests/components/menu tests/components/custom/menu \
  tests/components/custom/overlay tests/components/dialog tests/components/sheet \
  tests/components/select tests/components/popover.contract.test.ts tests/components/a11y \
  tests/components/expandable-container \
  tests/components/custom/dock/GlassDock.seat-floats-portal.test.ts \
  tests/components/custom/dock/GlassDock.collapse-closes-overlays.test.ts \
  tests/gates tests/styles/glass-subtlety.test.ts > "$OUT" 2>&1
rc=$?; echo "rc=$rc" >> "$OUT"; tail -8 "$OUT"
