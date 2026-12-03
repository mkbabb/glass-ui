#!/usr/bin/env bash
# unit-wheel.sh: the wheel unit file (two workers) with its shadow-root cell, at cure0 (the walk
# up parentElement; the new test file written in for the run and put back after) and at the
# cure, then the sheet's unit folder at the cure. Ends on cure, clean.
#   tools/seat.sh guarded --light -- tools/amend/unit-wheel.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; F="tests/components/sheet/sheet-wheel.test.ts"
trap 't "$P" checkout -q -- "$F" 2>/dev/null || true; t "$P" checkout -q cure' EXIT
[ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
t "$P" checkout -q cure0
t "$P" show "cure:$F" > "$P/$F"
(cd "$P" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$F") > "$SR/readings/wheel-shadow-unit-cure0.log" 2>&1 || true
t "$P" checkout -q -- "$F"
t "$P" checkout -q cure
(cd "$P" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet) > "$SR/readings/wheel-shadow-unit-cure.log" 2>&1 || true
for f in cure0 cure; do echo "$f: $(grep -E '^ +(Test Files|Tests) ' "$SR/readings/wheel-shadow-unit-$f.log" | tr -s ' ' | tr '\n' ';')"; done
