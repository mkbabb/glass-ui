#!/usr/bin/env bash
# pickup-units.sh: the whole unit suite over each of the three trees, to readings/r3-unit-<branch>.txt.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; T=$S/trees/t; cd "$S"
[ -z "$(git -C "$T" status --porcelain)" ]
for b in master onahead8 on1150d; do
    git -C "$T" checkout -q "$b"; rm -f trees/vt.json
    echo "$(date +%H:%M) units $b: $(bash tools/unit.sh "$S/readings/r3-unit-$b.txt")" | tee -a readings/r3.log
done
git -C "$T" checkout -q master; echo "$(date +%H:%M) units done" >> readings/r3.log
