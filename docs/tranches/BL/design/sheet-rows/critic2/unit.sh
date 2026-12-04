#!/usr/bin/env bash
# unit.sh <label...>: the sheet and dialog unit folders on each branch of trees/critic2, two
# workers; the tree ends on base, clean. Logs: critic2/readings/unit-<label>.log
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2/lib.sh"
trap 't "$T" checkout -q base' EXIT
for label in "$@"; do
    [ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    t "$T" checkout -q "$label"
    ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog ) > "$C2/readings/unit-$label.log" 2>&1 || true
    echo "$label: $(grep -E 'Test Files|Tests ' "$C2/readings/unit-$label.log" | tr -s ' ' | tr '\n' ';')"
done
