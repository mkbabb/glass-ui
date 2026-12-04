#!/usr/bin/env bash
# tc.sh <label>: the package's typecheck (vue-tsc, the source project and the test project) on
# trees/critic2 at <label>; the tree ends on base. Log: critic2/readings/tc-<label>.log
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2/lib.sh"
L="$1"; LOG="$C2/readings/tc-$L.log"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: not clean" >&2; exit 9; }
trap 't "$T" checkout -q base' EXIT
t "$T" checkout -q "$L"
( cd "$T" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json ) > "$LOG" 2>&1 && echo "tc $L: clean" || echo "tc $L: exit $? ($(grep -c 'error TS' "$LOG") errors)"
