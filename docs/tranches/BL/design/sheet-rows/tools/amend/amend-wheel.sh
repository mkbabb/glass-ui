#!/usr/bin/env bash
# amend-wheel.sh: run under tools/seat.sh. The wheel row's walk follows the composed path
# (wheel-path.py). Amends `wheel`, keeps the cure as it was as `cure0`, rebuilds `cure` as
# hs3's row, the new wheel row and mb08's row, regenerates rows/g-hf-scroll-1.patch and
# cure.patch, and checks the tree ends on `cure`, clean. Log: readings/amend-wheel.log
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"
[ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean"; exit 9; }
OLD_CURE=$(t "$P" rev-parse cure); OLD_WHEEL=$(t "$P" rev-parse wheel)
ROW_HS3=$(t "$P" rev-parse cure~2); ROW_MB08=$(t "$P" rev-parse cure)
echo "old cure $OLD_CURE (hs3 row $ROW_HS3, mb08 row $ROW_MB08), old wheel $OLD_WHEEL"
t "$P" branch -f cure0 "$OLD_CURE"
t "$P" checkout -q wheel
python3 -I "$SR/tools/amend/wheel-path.py" "$P"
t "$P" add -A
t "$P" commit -q --amend --no-edit
t "$P" checkout -q -B cure "$ROW_HS3"
t "$P" diff base wheel | t "$P" apply --index -
t "$P" commit -q -m "row wheel"
t "$P" cherry-pick "$ROW_MB08" > /dev/null
echo "new wheel $(t "$P" rev-parse --short wheel), new cure $(t "$P" rev-parse --short cure)"
echo "== cure0 to cure (only the walk and its unit cell)"
t "$P" diff --stat cure0 cure
t "$P" diff base wheel > "$SR/rows/g-hf-scroll-1.patch"
t "$P" diff base cure > "$SR/cure.patch"
shasum -a 256 "$SR/rows/g-hf-scroll-1.patch" "$SR/cure.patch"
wc -c "$SR/rows/g-hf-scroll-1.patch" "$SR/cure.patch"
echo "branch $(t "$P" rev-parse --abbrev-ref HEAD); status: $(t "$P" status --porcelain | wc -l | tr -d ' ') changed"
