#!/usr/bin/env bash
# matrix.sh <chromium|webkit>...: the round-4 reads, one guarded run after another (never two
# at once): per engine, light with full motion and dark with Reduce Motion over the base
# (r4b0), round 3's cure (r4x: the new cells only) and the cure (r4). To readings/r4/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/r4/engine.sh
CELLS=sweep,d4800,rest,focus,escape,outside,kbreturn,clickleave,menupick,selpass,selheldpass,dogleg,dogleg24
TREES="r4b0,r4x#selpass+selheldpass+dogleg+dogleg24+kbreturn,r4"
for G in "$@"; do
    $E "$G" lf "$TREES" "$CELLS" light full
    $E "$G" dr "$TREES" "$CELLS" dark reduce
done
echo MATRIXDONE
