#!/usr/bin/env bash
# r-chromium2.sh: the keyboard twin, the motion-off sheet on reka 2.10.1, leave-finished on the
# surfaces that leave on the stylesheet, and the over cells at 130 ms, on both trees.
set -uo pipefail
cd "$(dirname "$0")"
STATUS=0
for t in base cure; do
  ./run.sh ../trees/critic-$t 5791 chromium $t edge:kbd lf:offsheet,pop,menu,select,tooltip,toast over:130 || STATUS=$?
done
exit $STATUS
