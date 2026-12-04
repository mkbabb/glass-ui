#!/usr/bin/env bash
# build-all.sh: the round-6 critic's six demo builds (build.sh, one export at a time, each
# export and Vite cache removed after), and links to the earlier critics' builds of the
# 11.1.2 head and of round 5's cures. Run under the guard.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
B=$D/record/critic-r6/tools/build.sh
T=$D/trees
"$B" "$T/crit6-20" app5 base:h20k cure:x20k
"$B" "$T/crit6-20" app4 base:h20d cure:x20d
"$B" "$T/crit6-12" app5 cure:x12k
"$B" "$T/crit6-12" app4 cure:x12d
cd "$T/crit6-dist"
ln -sfn ../crit5-dist/b12k b12k
ln -sfn ../crit4-dist/b12d b12d
ln -sfn ../crit5-dist/c20k c20k
ln -sfn ../crit5-dist/c12k c12k
ln -sfn ../crit5-dist/c20d c20d
ln -sfn ../crit5-dist/c12d c12d
for l in h20k x20k h20d x20d x12k x12d b12k b12d c20k c12k c20d c12d; do echo "$l: $(cat $l/REF.txt)"; done
