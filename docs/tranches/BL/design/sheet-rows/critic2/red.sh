#!/usr/bin/env bash
# red.sh: the cure's sheet-detents.test.ts (G-HS-3's cell) and sheet-wheel.test.ts on the base's
# source, in trees/critic2 on base; the files are put back and the tree left clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2/lib.sh"
[ "$(t "$T" rev-parse --abbrev-ref HEAD)" = base ] || { echo "refused: not on base" >&2; exit 9; }
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: not clean" >&2; exit 9; }
restore() { t "$T" checkout -q base -- tests/components/sheet/sheet-detents.test.ts; rm -f "$T/tests/components/sheet/sheet-wheel.test.ts"; t "$T" status --short | head -3; }
trap restore EXIT
t "$T" show cure:tests/components/sheet/sheet-detents.test.ts > "$T/tests/components/sheet/sheet-detents.test.ts"
t "$T" show cure:tests/components/sheet/sheet-wheel.test.ts > "$T/tests/components/sheet/sheet-wheel.test.ts"
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet/sheet-detents.test.ts tests/components/sheet/sheet-wheel.test.ts ) > "$C2/readings/red-on-base.log" 2>&1 || true
grep -E "✓|×|FAIL|Tests |Test Files" "$C2/readings/red-on-base.log" | grep -v "^ *✓" | head -20
