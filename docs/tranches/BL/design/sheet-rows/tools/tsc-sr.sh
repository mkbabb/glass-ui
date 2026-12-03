#!/usr/bin/env bash
# tsc-sr.sh: the typecheck (src, then the test project) on trees/sr at the cure, under the
# seat's lock, guarded --light. Log: readings/tsc-cure.log (the earlier read is kept as
# tsc-cure.first.log).
#   tools/seat.sh tools/tsc-sr.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; R="$SR/readings"
[ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
t "$P" checkout -q cure
[ -f "$R/tsc-cure.first.log" ] || mv "$R/tsc-cure.log" "$R/tsc-cure.first.log"
( cd "$P" && ~/.claude/guard/guarded --light --timeout 15 -- bash -c 'node node_modules/vue-tsc/bin/vue-tsc.js --noEmit; echo "src exit $?"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json; echo "test exit $?"' 2>&1 | { grep -v 'ZONE\|kernel zone' || true; } ) > "$R/tsc-cure.log" || true
cat "$R/tsc-cure.log"
