#!/bin/bash
# stackcheck.sh: apply orders in a private index of the c2-st repo (base = HEAD~1). No file is touched.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
T=$L/trees/c2-st
test -d "$T" || exit 1
IDX=$(mktemp -d /private/tmp/claude-504/s/988127592248/scratchpad/idx.XXXX)/index
SR=$D/sheet-rows/rows; SL=$D/slider-1112/patches; DR=$D/dock-rail
S=(r85 r67 r65 r71 r68 r203 r167 r218 r86 r64c lf2)
run() { # run <label> <patch...>: apply each in order to a fresh index of the base
  local label=$1; shift
  GIT_INDEX_FILE=$IDX git -C "$T" read-tree HEAD~1
  local out="" p
  for p in "$@"; do
    if GIT_INDEX_FILE=$IDX git -C "$T" apply --cached "$p" 2>/dev/null; then out+=" $(basename $p):ok"
    elif GIT_INDEX_FILE=$IDX git -C "$T" apply --cached -3 "$p" >/dev/null 2>&1 && ! GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u | grep -q .; then out+=" $(basename $p):3way-clean"
    else out+=" $(basename $p):FAILS"; GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u | awk '{print $4}' | sort -u | sed 's/^/    conflict: /'; GIT_INDEX_FILE=$IDX git -C "$T" read-tree HEAD~1 2>/dev/null; break; fi
  done
  echo "$label:$out"
}
SP=(); for s in "${S[@]}"; do SP+=("$L/$s.patch"); done
run "surfaces stack" "${SP[@]}"
run "slider 149, 219, M-15, then surfaces" $SL/149-touch-intent.1120.patch $SL/219-no-carriers-disabled-press.1120.patch $SL/M-15-touch-target.1120.patch "${SP[@]}"
run "surfaces, then slider 149, 219, M-15" "${SP[@]}" $SL/149-touch-intent.1120.patch $SL/219-no-carriers-disabled-press.1120.patch $SL/M-15-touch-target.1120.patch
for s in "${S[@]}"; do run "149 then $s" $SL/149-touch-intent.1120.patch $L/$s.patch; done
run "r203, then mb-08.over-r203" $L/r203.patch $SR/mb-08.over-r203.patch
run "surfaces stack, then mb-08.over-r203" "${SP[@]}" $SR/mb-08.over-r203.patch
run "mb-08, then r203.over-mb-08, then the rest" $SR/mb-08.patch $SR/r203.over-mb-08.patch $L/r85.patch $L/r67.patch $L/r65.patch $L/r71.patch $L/r68.patch $L/r167.patch $L/r218.patch $L/r86.patch $L/r64c.patch $L/lf2.patch
run "surfaces stack, then dock-rail cure, GM-5, GM-12" "${SP[@]}" $DR/cure.patch $DR/rows/GM-5.patch $DR/rows/GM-12.patch
rm -rf "$(dirname $IDX)"
