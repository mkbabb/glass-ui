#!/usr/bin/env bash
# chain-units.sh: round 6's unit phases and type checks, one after another, each under the
# guard and the seat lock (record/r6/.seat.lock), so no two of this seat's heavy runs overlap.
# A refusal or stop ends the chain and is logged.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
G=~/.claude/guard/guarded
L=$D/record/r6/.seat.lock
LOG=$D/record/r6/units.log
cd "$D"
step() { echo "$(date '+%F %T') $*" >> "$LOG"; }
for phase in red head 1120 1112 1112p own; do
  step "units $phase: start"
  if $G --timeout 30 -- lockf -k "$L" "$D/tools/r6/units.sh" "$phase" >> "$LOG" 2>&1; then
    step "units $phase: done"
  else
    step "units $phase: stopped (exit $?)"; exit 1
  fi
done
for t in "r6-20:rows6:r6-20" "r2-12:rows6:r6-12" "r2-12:rows6p:r6-12p"; do
  IFS=: read -r tree br label <<< "$t"; T=$D/trees/$tree
  [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { step "refused $T"; exit 9; }
  [ -z "$(git -C "$T" status --porcelain)" ] || { step "refused: $T is not clean"; exit 9; }
  git -C "$T" checkout -q "$br"
  $G --light --timeout 15 -- lockf -k "$L" "$D/tools/r6/tsc.sh" "$T" "$label" >> "$LOG" 2>&1 || { step "tsc $label: stopped"; exit 1; }
done
git -C "$D/trees/r2-12" checkout -q rows6
step "chain done"
