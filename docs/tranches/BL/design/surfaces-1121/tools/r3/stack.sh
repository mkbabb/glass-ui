#!/bin/bash
# stack.sh: the cure with the other 11.2.1 lanes' current cure.patch, in both orders, on one
# fresh archive of release/11.2.0. Prints each lane's sha256 and every apply's result.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
T=$L/trees/stack3
"$L/tools/mktree.sh" release/11.2.0 stack3 > /dev/null
test -d "$T/src" || exit 1
LANES="reduced-1121 menus-1121 sheets-1121 controls-1121"
for l in $LANES demo-site; do echo "$l $(shasum -a 256 $D/$l/cure.patch | cut -c1-8)"; done
echo "surfaces-1121 $(shasum -a 256 $L/cure.patch | cut -c1-8)"
reset() { git -C "$T" reset -q --hard && git -C "$T" clean -qfd; }
echo "-- others first, then this cure"
for l in $LANES; do git -C "$T" apply "$D/$l/cure.patch" && echo "applied $l" || echo "FAILED $l"; done
git -C "$T" apply --check "$L/cure.patch" && echo "cure applies" || echo "cure FAILS"
git -C "$T" apply "$L/cure.patch" 2>/dev/null; git -C "$T" apply --check "$D/demo-site/cure.patch" && echo "demo-site applies after all five" || echo "demo-site FAILS after all five"
reset
echo "-- this cure first, then the others one at a time"
for l in $LANES; do git -C "$T" apply "$L/cure.patch"; git -C "$T" apply --check "$D/$l/cure.patch" && echo "$l applies over the cure" || echo "$l FAILS over the cure"; reset; done
echo "-- this cure first, then all four in turn"
git -C "$T" apply "$L/cure.patch"
for l in $LANES; do git -C "$T" apply "$D/$l/cure.patch" && echo "applied $l" || echo "FAILED $l"; done
reset
