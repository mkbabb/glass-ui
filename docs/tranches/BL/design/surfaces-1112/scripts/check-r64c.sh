#!/bin/bash
# r64c beside everything: after the nine, after the neighbours (and they after it), and on release/11.1.2.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
X=$L/trees/x2
test "$(git -C "$X" rev-parse --show-toplevel)" = "$X"
reset() { git -C "$X" reset -q --hard HEAD && git -C "$X" clean -qfd -e node_modules; }
ok() { if git -C "$X" apply --check "$1" 2> /dev/null; then echo yes; else echo NO; fi; }
reset
for p in r85 r67 r65 r71 r68 r203 r167 r218 r86; do git -C "$X" apply "$L/$p.patch"; done
echo "r64c after the nine on 88bb811f3: $(ok "$L/r64c.patch")"
for n in "$D/phone-register/cure.patch" "$L/readings/sheet-rows-cure.ded6d08c.patch" "$D/sheet-rows/rows/mb-08.patch" "$D/sheet-rows/rows/g-hs-3.patch" "$D/sheet-rows/rows/g-hf-scroll-1.patch"; do
    reset; git -C "$X" apply "$n"; a=$(ok "$L/r64c.patch")
    reset; git -C "$X" apply "$L/r64c.patch"; b=$(ok "$n")
    echo "$(basename "$n"): r64c after $a, before $b"
done
reset
bash "$L/mktree.sh" release/11.1.2 v1112b > /dev/null
V=$L/trees/v1112b
test "$(git -C "$V" rev-parse --show-toplevel)" = "$V"
if git -C "$V" apply --check "$L/r64c.patch" 2> /dev/null; then echo "r64c on release/11.1.2 (7d760cd54): applies alone"; else echo "r64c on release/11.1.2: does not apply"; fi
