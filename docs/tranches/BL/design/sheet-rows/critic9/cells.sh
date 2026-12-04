#!/usr/bin/env bash
# cells.sh: sheet-travel.test.ts on mb9 (the cut), then mb9's file over mb6's source (round 6's
# cut: the red check of the two new cells), then the sheet and dialog folders on mb9 and rel, two
# workers. The tree ends on mb9, clean. A light run.
#   guarded --light -- bash critic9/cells.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic9/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -f mb9; t "$T" status --short | head -3; }
trap finish EXIT
F=tests/components/sheet/sheet-travel.test.ts
V() { ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" 2>&1 ) || true; }
t "$T" checkout -q mb9
echo "== $(date +%T) $F on mb9 ($(t "$T" rev-parse --short HEAD))"
V "$F" | grep -E "×|FAIL|Test Files|Tests |AssertionError" | tail -20
t "$T" checkout -q mb6
t "$T" checkout -q mb9 -- "$F"
echo "== $(date +%T) $F from mb9 over mb6's source ($(t "$T" rev-parse --short mb6))"
V "$F" | grep -E "×|FAIL|Test Files|Tests |AssertionError|toEqual" | tail -24
t "$T" checkout -q -f mb9
for b in mb9 rel; do
  t "$T" checkout -q "$b"
  echo "== $(date +%T) tests/components/sheet tests/components/dialog on $b ($(t "$T" rev-parse --short HEAD))"
  V tests/components/sheet tests/components/dialog | grep -E "×|FAIL|Test Files|Tests " | tail -20
done
echo "== $(date +%T) done"
