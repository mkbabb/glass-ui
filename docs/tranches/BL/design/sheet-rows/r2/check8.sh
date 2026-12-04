#!/usr/bin/env bash
# r2/check8.sh: cure8's typecheck (src, then the test project) and the sheet and dialog unit
# folders on two workers, on trees/sr checked out at cure8, then back to cure7 (the WebKit holds'
# home; src is the same). It yields to a WebKit hold: it marks itself busy only while no hold is
# marked, as r2/chain7c.sh does. Logs: r2/readings/tsc-cure8.log, unit-sheet-dialog-cure8.log.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; R="$SR/r2/readings"; G="$HOME/.claude/guard/guarded"
BUSY="$R/.chromium-busy"; WK="$R/.webkit-busy"
while :; do touch "$BUSY"; [ -e "$WK" ] || break; rm -f "$BUSY"; sleep 10; done
trap 'rm -f "$BUSY"; t "$P" checkout -q cure7' EXIT
echo "$(date +%T) start check8" >> "$R/chain.log"
[ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
t "$P" checkout -q cure8
( cd "$P" && "$G" --light --timeout 15 -- bash -c 'node node_modules/vue-tsc/bin/vue-tsc.js --noEmit; echo "src exit $?"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json; echo "test exit $?"' ) > "$R/tsc-cure8.log" 2>&1 || true
( cd "$P" && "$G" --timeout 20 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog ) > "$R/unit-sheet-dialog-cure8.log" 2>&1 || true
echo "$(date +%T) end check8: $(grep -E 'exit' "$R/tsc-cure8.log" | tr '\n' ' ')$(grep -E '^ +(Test Files|Tests) ' "$R/unit-sheet-dialog-cure8.log" | tr -s ' ' | tr '\n' ';')" >> "$R/chain.log"
