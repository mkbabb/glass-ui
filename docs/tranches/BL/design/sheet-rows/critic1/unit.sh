#!/usr/bin/env bash
# unit.sh "<label> ...": the sheet's unit files (tests/components/sheet and the dialog scrim
# files) on trees/critic1 at each branch, two workers. Logs: critic1/readings/unit-<label>.log.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic1/lib.sh"
trap 't "$T" checkout -q base' EXIT
for LABEL in $1; do
    [ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    t "$T" checkout -q "$LABEL"
    LOG="$C1/readings/unit-$LABEL.log"
    STATUS=0
    (cd "$T" && npx vitest run tests/components/sheet tests/components/dialog --maxWorkers=2 --reporter=dot) > "$LOG" 2>&1 || STATUS=$?
    echo "$LABEL exit $STATUS: $(grep -E 'Test Files|Tests ' "$LOG" | tr -s ' ' | tr '\n' ';')"
done
