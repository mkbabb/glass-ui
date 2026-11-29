#!/usr/bin/env bash
# batch-webkit.sh: the critic's WebKit runs in sequence inside one guarded --exclusive webkit
# call, one browser at a time: the critic's probe on both trees, its steady cell on the
# prototype tree, then round 2's probe (long, insert) on both trees.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
R="$HERE/readings"
cd "$REC"
node tools/critique3/probe.mjs webkit "$R/probe-webkit.json" c3-base,c3-cure steady,ticker,badge,rest,inframe > "$R/log-probe-webkit.txt" 2>&1; echo "critic exit $?"
node tools/critique3/probe.mjs webkit "$R/probe-webkit-fix.json" c3-fix steady > "$R/log-probe-webkit-fix.txt" 2>&1; echo "fix exit $?"
node tools/round2/probe.mjs webkit "$R/round2-probe-webkit.json" c3-base,c3-cure long,insert > "$R/log-round2-webkit.txt" 2>&1; echo "round2 exit $?"
