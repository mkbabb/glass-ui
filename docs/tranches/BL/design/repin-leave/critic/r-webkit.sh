#!/usr/bin/env bash
# r-webkit.sh: the critic's WebKit reads, one server per tree, short suites. Run under
#   guarded --exclusive webkit --timeout 45 -- ./r-webkit.sh
set -uo pipefail
cd "$(dirname "$0")"
STATUS=0
for t in base cure; do
  ./run.sh ../trees/critic-$t 5795 webkit $t \
    edge:clickthru,kbd,focus,move-select,halobox-dsheet \
    tap:select-esc-130,pop-esc-130,pop-above-130 \
    press:130 halo move:move-esc lf:offsheet,dsheet-esc || STATUS=$?
done
exit $STATUS
