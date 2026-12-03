#!/usr/bin/env bash
# amend-inroot.sh: run under tools/seat.sh. The shadow-root unit cell back to its first form
# (wheel-inroot.py), on `wheel` and on `cure`, each amended in place (the test file only);
# regenerates rows/g-hf-scroll-1.patch and cure.patch; ends on cure, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"
[ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean"; exit 9; }
# `cure`'s wheel row is cure~1; the test file is the wheel row's alone, so amending the tip
# (row mb08) with it would mix rows: rebuild the cure on a new wheel row instead.
ROW_HS3=$(t "$P" rev-parse cure~2); ROW_MB08=$(t "$P" rev-parse cure)
t "$P" checkout -q wheel
python3 -I "$SR/tools/amend/wheel-inroot.py" "$P"
t "$P" add -A; t "$P" commit -q --amend --no-edit
t "$P" checkout -q -B cure "$ROW_HS3"
t "$P" diff base wheel | t "$P" apply --index -
t "$P" commit -q -m "row wheel"
t "$P" cherry-pick "$ROW_MB08" > /dev/null
echo "wheel $(t "$P" rev-parse --short wheel), cure $(t "$P" rev-parse --short cure)"
t "$P" diff --stat cure0 cure
t "$P" diff base wheel > "$SR/rows/g-hf-scroll-1.patch"
t "$P" diff base cure > "$SR/cure.patch"
shasum -a 256 "$SR/rows/g-hf-scroll-1.patch" "$SR/cure.patch"; wc -c "$SR/rows/g-hf-scroll-1.patch" "$SR/cure.patch"
echo "branch $(t "$P" rev-parse --abbrev-ref HEAD); status: $(t "$P" status --porcelain | wc -l | tr -d ' ') changed"
