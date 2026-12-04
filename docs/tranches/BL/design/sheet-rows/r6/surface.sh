#!/usr/bin/env bash
# surface.sh: public-surface.spec.ts with a built dist/, on mb8 (the dist bytes.sh left) and on
# rel4 (built here by bytes.sh, which also reads the head's packed figure). heavy8.sh ran the
# spec with no dist/, where its seven dist arms fail alike on both. Ends on mb8, clean, with
# no dist/.
#   guarded --timeout 20 -- bash r6/surface.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6/lib.sh"
spec() {
  echo "== $(date +%T) public-surface on $(t "$T" rev-parse --abbrev-ref HEAD) ($(t "$T" rev-parse --short 'HEAD^{tree}'))"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/public-surface.spec.ts 2>&1 | grep -E "×|FAIL|Test Files|Tests |AssertionError" | tail -30 ) || true
}
[ "$(t "$T" rev-parse --abbrev-ref HEAD)" = mb8 ] || { echo "refused: $T is not on mb8" >&2; exit 9; }
[ -f "$T/dist/index.js" ] || [ -d "$T/dist" ] || { echo "refused: no dist/ on mb8" >&2; exit 9; }
spec
bash "$R6/bytes.sh" rel4
t "$T" checkout -q rel4
spec
t "$T" checkout -q -f mb8
rm -rf "$T/dist"
t "$T" status --short | head -3
echo "== $(date +%T) done"
