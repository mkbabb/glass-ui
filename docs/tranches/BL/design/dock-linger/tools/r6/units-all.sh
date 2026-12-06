#!/usr/bin/env bash
# units-all.sh: round 6's unit reads, one after another: the rule file on the cure's tree (r6), and
# copied into the base (r6b0) and round 5's cure on this head (r6x); then the dock folder and its
# 18 neighbours on r6 and r6b0. Run under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
U=$L/tools/r6/units.sh
for N in r6b0 r6x; do echo "== rule $N"; bash $U $L/trees/$N $L/readings/r6/unit-rule-$N.log rule; done
for N in r6 r6b0; do echo "== dock $N"; bash $U $L/trees/$N $L/readings/r6/unit-dock-$N.log dock; done
