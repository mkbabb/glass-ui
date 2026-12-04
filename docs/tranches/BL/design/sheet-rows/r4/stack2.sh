#!/usr/bin/env bash
# stack2.sh: branch st2 (the head with the surfaces lane's patches as they stand now, in their
# order) and mb4s2 (st2 with rows/mb-08.over-surfaces.patch, plain), then the sheet and dialog
# units on mb4s2. The tree ends on mb4, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
trap 't "$T" checkout -q mb4' EXIT
date '+%F %T'
t "$T" checkout -q -B st2 rel
for r in 85 67 65 71 68 203 167 218 86; do
  p="$SU/r$r.patch"; echo "r$r $(shasum -a 256 "$p" | cut -c1-16) $(stat -f %Sm -t %H:%M "$p")"
  t "$T" apply "$p"; t "$T" add -A; t "$T" commit -q -m "surfaces r$r"
done
t "$T" checkout -q -B mb4s2 st2
t "$T" apply "$SR/rows/mb-08.over-surfaces.patch"; t "$T" add -A; t "$T" commit -q -m "mb-08 over the surfaces stack, plain"
echo "st2 tree $(t "$T" rev-parse 'st2^{tree}')  mb4s2 tree $(t "$T" rev-parse 'mb4s2^{tree}')"
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog 2>&1 | grep -E '×|FAIL|Tests |Test Files' | head -20
