#!/usr/bin/env bash
# webkit-bound.sh: the WebKit reads of the bounded motion, as one run under the machine's WebKit lock, so the
# lock is taken once: guarded --exclusive webkit --timeout 20 -- bash tools/r2/webkit-bound.sh
# Each probe is one browser, closed in its own finally; the cells that do not touch Command keep their earlier reads.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
cd "$D/tools/r2"
O=$D/readings/r2
run() { local name=$1; shift; echo "$(date +%T) $name"; "$@" > "$O/$name.log" 2>&1 && echo "$name ok" || echo "$name exit $?"; }
run listperf-webkit-400-bound env LABELS=stack,ch1,cure node probe-critic.mjs webkit "$O/listperf-webkit-400-bound.json" light listPerf,listSplit,listCalls
run critic-webkit-light-bound env LABELS=stack,cure node probe-critic.mjs webkit "$O/critic-webkit-light-bound.json" light highlight,midGlide,demoRows,emptyLeave
run listperf-webkit-100-bound env LABELS=stack,ch1,cure ROWS=100 node probe-critic.mjs webkit "$O/listperf-webkit-100-bound.json" light listPerf
run listperf-webkit-400-rm-bound env LABELS=stack,cure RM=1 node probe-critic.mjs webkit "$O/listperf-webkit-400-rm-bound.json" light listPerf,emptyLeave,midGlide
run rows-webkit-cmd-bound node probe-rows.mjs webkit "$O/rows-webkit-cmd-bound.json" stack,cure cmd light
echo "$(date +%T) done"
