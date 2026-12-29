#!/usr/bin/env bash
# pickup9.sh: the newest merge order's build, read whole: units over the lanes ahead without and with this lane, then the 72 cells in Chromium.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; T=$S/trees/t; cd "$S"
[ -z "$(git -C "$T" status --porcelain)" ]
for b in ahead9 onahead9; do
    git -C "$T" checkout -q "$b"; rm -f trees/vt.json
    echo "$(date +%H:%M) units $b: $(bash tools/unit.sh "$S/readings/r3-unit-$b.txt")" >> readings/r3.log
done
git -C "$T" checkout -q master
for p in parts own marks theme open twelve; do tools/round3.sh chromium ahead-9 $p; done
echo "$(date +%H:%M) ahead-9 chromium done" >> readings/r3.log
