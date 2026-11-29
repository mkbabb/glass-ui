#!/usr/bin/env bash
# r-chrome2b.sh: the cells r-chrome2.sh left when its bound stopped it: the detented Sheet's
# leave-finished on the merged tree, and v11.1.1's keyboard picks in dark.
set -uo pipefail
cd "$(dirname "$0")"
T=../../trees
STATUS=0
./run.sh $T/merged 5808 chromium merged lf:dsheet || STATUS=$?
SCHEMES=dark ./run.sh $T/base 5807 chromium base-dark kbdpick || STATUS=$?
exit $STATUS
