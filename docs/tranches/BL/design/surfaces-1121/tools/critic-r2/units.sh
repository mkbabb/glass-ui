#!/bin/bash
# units.sh <tree> <tag>: the cure's two new unit files on a tree (copied in from the cure if the
# tree lacks them), through the guard. Logs to readings/critic-r2/units-<tag>.log.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
T=$L/trees/$1
test -d "$T/src"
for f in tests/composables/useKeyboardShortcuts.server.test.ts tests/components/card/card-header-scroll.test.ts; do
  test -f "$T/$f" || cp "$L/trees/critic2-cure/$f" "$T/$f"
done
cp "$L/tools/critic-r2/units.config.ts" "$T/.critic-units.config.ts"
mkdir -p "$L/cache/vitest-$1"
cd "$T"
CRITIC_CACHE="$L/cache/vitest-$1" ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vitest/vitest.mjs run -c .critic-units.config.ts --maxWorkers=2 \
  tests/composables/useKeyboardShortcuts.server.test.ts tests/components/card/card-header-scroll.test.ts > "$L/readings/critic-r2/units-$2.log" 2>&1 || true
grep -E "✓|×|✗|FAIL|Test Files|Tests |REFUSED" "$L/readings/critic-r2/units-$2.log" | sort -u | head -20
