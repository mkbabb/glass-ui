#!/usr/bin/env bash
# unit-sr.sh: the whole unit suite (two workers) on trees/sr at its base branch and at the cure,
# each output kept whole in readings/unit-<branch>.log, ending on the cure branch.
#   guarded --timeout 30 -- tools/seat.sh tools/unit-sr.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"
trap 't "$P" checkout -q cure' EXIT
for b in base cure; do
    [ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
    t "$P" checkout -q "$b"
    (cd "$P" && node node_modules/vitest/vitest.mjs run --maxWorkers=2) > "$SR/readings/unit-$b.log" 2>&1 || true
    echo "$b: $(grep -E '^ +(Test Files|Tests) ' "$SR/readings/unit-$b.log" | tr -s ' ' | tr '\n' ';')"
done
