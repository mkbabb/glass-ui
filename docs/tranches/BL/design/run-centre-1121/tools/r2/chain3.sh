#!/usr/bin/env bash
# chain3.sh: round 1's row as rebased on base2 (r2-0) through the same cells, so each blocking
# item reads red on the row it was found on with this probe, in both engines. Each step its own
# guarded call, WebKit under --exclusive webkit.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
R=$L/readings/r2
G=$HOME/.claude/guard/guarded
cd $L || exit 1
echo "$(date '+%F %T') start chromium r2-0" >> $R/chain.log
SCENES=caps,vcaps,narrow,nocur3,fitresize,resize2,vfit TREES=r2-0 $G --timeout 30 -- node tools/r2/probe2.mjs chromium readings/r2/chromium-r2-0.json dark-390-coarse-full,light-360-coarse-full,dark-1440-fine-full > readings/r2/chromium-r2-0.log 2>&1
echo "$(date '+%F %T') end chromium r2-0 exit $?" >> $R/chain.log
echo "$(date '+%F %T') start webkit r2-0" >> $R/chain.log
SCENES=caps,vcaps,narrow,nocur3,fitresize,resize2,vfit TREES=r2-0 $G --exclusive webkit --timeout 30 -- node tools/r2/probe2.mjs webkit readings/r2/webkit-r2-0.json light-390-fine-full,light-360-fine-reduce,dark-1440-fine-full,light-1440-fine-reduce > readings/r2/webkit-r2-0.log 2>&1
echo "$(date '+%F %T') end webkit r2-0 exit $?" >> $R/chain.log
