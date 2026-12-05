#!/usr/bin/env bash
# matrix.sh <chromium|webkit>...: the round-3 reads, one guarded run after another (never two
# at once): per engine, light with full motion and dark with Reduce Motion over the base (r3b0),
# round 2's cure re-cut (r3x: panellong and menupick only) and the cure (r3), then a minute
# inside (d60000) on the base and the cure. To readings/r3/<engine>-<tag>.json.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/r3/engine.sh
CELLS=sweep,d4800,rest,focus,escape,outside,kbreturn,clickleave,panellong,menupick,menunohold,railsim
TREES="r3b0,r3x#panellong+menupick,r3"
for G in "$@"; do
    $E "$G" lf "$TREES" "$CELLS" light full
    $E "$G" dr "$TREES" "$CELLS" dark reduce
    $E "$G" minute r3b0,r3 d60000 light full
done
echo MATRIXDONE
