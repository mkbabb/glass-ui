#!/usr/bin/env bash
# cellrun.sh: sheet-travel.test.ts on mbt (the cut with the critic's two cells) and mbx (the
# same over the critic's sketch), two workers; the tree ends on mb, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic7/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -f mb; t "$T" status --short | head -3; }
trap finish EXIT
for b in mbt mbx; do
  t "$T" checkout -q "$b"
  echo "== $(date +%T) sheet-travel.test.ts on $b ($(t "$T" rev-parse --short HEAD))"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet/sheet-travel.test.ts 2>&1 | grep -E "✓|✗|×|FAIL|Test Files|Tests |AssertionError|Expected|Received|^\s+[-+] " | tail -40 ) || true
done
