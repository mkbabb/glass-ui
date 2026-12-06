#!/usr/bin/env bash
# three.sh: the branch `three` in trees/s1 is rel with the wheel, armed-press and motion-off
# scrim rows; writes cure-without-d15.patch (rel to three) and rows/d15-handover-stacked.patch
# (three to the cure: the hand-over over the other three), checks each, and ends on rel, clean.
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/lib.sh
T=$TREES/s1
g() { t "$T" -c user.name=lane -c user.email=lane@local "$@"; }
[ -z "$(g status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
g checkout -q -B three rel
for b in wheel armed offscrim; do g cherry-pick "$b" >/dev/null; done
g diff --no-color rel three -- src tests > "$REC/cure-without-d15.patch"
g diff --no-color three cure -- src tests > "$REC/rows/d15-handover-stacked.patch"
g checkout -q rel
g apply --check "$REC/cure-without-d15.patch" && echo "cure-without-d15.patch applies on rel"
g checkout -q three
g apply --check "$REC/rows/d15-handover-stacked.patch" && echo "d15-handover-stacked.patch applies over the three"
g checkout -q rel
echo "three's tree $(g rev-parse --short=12 'three^{tree}')"
g status --short | head -3
